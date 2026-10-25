var _sn = class extends xX {
  constructor(t, e, n, i) {
    super(t, e, n, i), this.inputDisposable = this._register(new ei());
  }
  createEditor(t) {
    this.container = wi(".monaco-editor-pane-placeholder", {
      tabIndex: 0
    }), this.container.style.outline = "none", this.scrollbar = this._register(new f0e(this.container, {
      horizontal: oO.Auto,
      vertical: oO.Auto
    })), t.appendChild(this.scrollbar.getDomNode());
  }
  async setInput(t, e, n, i) {
    await super.setInput(t, e, n, i), !i.isCancellationRequested && (this.inputDisposable.value = await this.renderInput(t, e));
  }
  async renderInput(t, e) {
    const [n, i] = wke(this.container, this.scrollbar);
    ay(n);
    const r = new Pt(),
      {
        icon: s,
        label: o,
        actions: a
      } = await this.getContents(t, e, r),
      l = Bpn(o, _sn.PLACEHOLDER_LABEL_MAX_LENGTH),
      c = n.appendChild(wi(".editor-placeholder-icon-container")),
      u = r.add(new GGE(c));
    u.text = s;
    const d = n.appendChild(wi(".editor-placeholder-label-container")),
      h = wi("span");
    if (h.textContent = l, d.appendChild(h), n.setAttribute("aria-label", `${tTl(t, void 0, this.group, void 0)}, ${l}`), a.length) {
      const p = n.appendChild(wi(".editor-placeholder-buttons-container")),
        f = r.add(new aPr(p));
      for (let g = 0; g < a.length; g++) {
        const _ = r.add(f.addButton({
          ...X1t,
          secondary: g !== 0
        }));
        _.label = a[g].label, r.add(_.onDidClick(b => {
          b && Md.stop(b, !0), a[g].run();
        }));
      }
    }
    return i.scanDomNode(), r;
  }
  clearInput() {
    this.container && ay(this.container), this.inputDisposable.clear(), super.clearInput();
  }
  layout(t) {
    const [e, n] = wke(this.container, this.scrollbar);
    Qoi(e, t.width, t.height), n.scanDomNode(), e.classList.toggle("max-height-200px", t.height <= 200);
  }
  focus() {
    super.focus(), this.container?.focus();
  }
  dispose() {
    this.container?.remove(), super.dispose();
  }
};
_sn.PLACEHOLDER_LABEL_MAX_LENGTH = 1024, _sn = Ae([F(2, Ul), F(3, yi)], _sn);
var C8e = class extends _sn {
  constructor(t, e, n, i, r) {
    super(C8e.ID, t, e, r), this.commandService = n, this.workspaceService = i;
  }
  getTitle() {
    return C8e.LABEL;
  }
  async getContents() {
    return {
      icon: "$(workspace-untrusted)",
      label: Kl(_w(this.workspaceService.getWorkspace())) ? D(3699, null) : D(3700, null),
      actions: [{
        label: D(3701, null),
        run: () => this.commandService.executeCommand("workbench.trust.manage")
      }]
    };
  }
};
C8e.ID = "workbench.editors.workspaceTrustRequiredEditor", C8e.LABEL = D(3698, null), C8e.DESCRIPTOR = YD.create(C8e, C8e.ID, C8e.LABEL), C8e = Ae([F(1, Ul), F(2, sr), F(3, kr), F(4, yi)], C8e);
var hQe = class extends _sn {
  constructor(t, e, n, i, r) {
    super(hQe.ID, t, e, n), this.fileService = i, this.dialogService = r;
  }
  async getContents(t, e, n) {
    const i = t.resource,
      r = e.error,
      s = r?.fileOperationResult === 1;
    let o;
    s ? o = D(3703, null) : Dui(r) && r.forceMessage ? o = r.message : r ? o = D(3704, null) : o = D(3705, null);
    let a = "$(error)";
    Dui(r) && (r.forceSeverity === Wa.Info ? a = "$(info)" : r.forceSeverity === Wa.Warning && (a = "$(warning)"));
    let l;
    return Dui(r) && r.actions.length > 0 ? l = r.actions.map(c => ({
      label: c.label,
      run: () => {
        const u = c.run();
        u instanceof Promise && u.catch(d => this.dialogService.error(Gg(d)));
      }
    })) : l = [{
      label: D(3706, null),
      run: () => this.group.openEditor(t, {
        ...e,
        source: pO.USER
      })
    }], s && i && this.fileService.hasProvider(i) && n.add(this.fileService.onDidFilesChange(c => {
      c.contains(i, 1, 0) && this.group.openEditor(t, e);
    })), {
      icon: a,
      label: o,
      actions: l ?? []
    };
  }
};
hQe.ID = "workbench.editors.errorEditor", hQe.LABEL = D(3702, null), hQe.DESCRIPTOR = YD.create(hQe, hQe.ID, hQe.LABEL), hQe = Ae([F(1, Ul), F(2, yi), F(3, Vr), F(4, ud)], hQe);
var $pt = class extends _sn {
  constructor(t, e, n, i, r) {
    super(t, e, i, r), this.callbacks = n, this._onDidChangeMetadata = this._register(new Ze()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this._onDidOpenInPlace = this._register(new Ze()), this.onDidOpenInPlace = this._onDidOpenInPlace.event;
  }
  getTitle() {
    return this.input ? this.input.getName() : D(3294, null);
  }
  async getContents(t, e) {
    const n = await t.resolve();
    if (!(n instanceof lVi)) throw new Error("Unable to open file as binary");
    const i = n.getSize();
    return this.handleMetadataChanged(typeof i == "number" ? _A.formatSize(i) : ""), {
      icon: "$(warning)",
      label: D(3295, null),
      actions: [{
        label: D(3296, null),
        run: async () => {
          await this.callbacks.openInternal(t, e), this._onDidOpenInPlace.fire();
        }
      }]
    };
  }
  handleMetadataChanged(t) {
    this.metadata = t, this._onDidChangeMetadata.fire();
  }
  getMetadata() {
    return this.metadata;
  }
};
$pt = Ae([F(4, yi)], $pt), er(), ur(), mT(), Nd(), $o();
var x3t = class extends L$ {
  constructor(t, e, n, i, r, s, o, a) {
    super(t, e, n, i, r, s, o, a);
  }
  getMetadata() {
    const t = this.getPrimaryEditorPane(),
      e = this.getSecondaryEditorPane();
    if (t instanceof $pt && e instanceof $pt) return D(3293, null, e.getMetadata(), t.getMetadata());
  }
};
x3t.ID = Kna, x3t = Ae([F(1, _n), F(2, Ul), F(3, yi), F(4, fi), F(5, ew), F(6, mr), F(7, wa)], x3t), E(), Lt(), qn(), Da(), Rr(), Eo(), Sn(), gu(), Ri(), NXt(), cd(), Ve(), $o(), fs(), kt(), Vp(), Js(), wy(), ds(), By(), y_(), mDi(), mT(), ur(), sp(), A0(), Yi(), jM(), Gu(), NB(), Xn(), qt(), fL(), oT(), OV(), hxt(), Vi(), ss(), Oa(), t8t(), Nd(), GIr();
var qGE = class {
    constructor(t, e) {
      this.primary = t, this.secondary = e;
    }
    getEncoding() {
      return this.primary.getEncoding();
    }
    async setEncoding(t, e) {
      await x_.settled([this.primary, this.secondary].map(n => n.setEncoding(t, e)));
    }
  },
  zGE = class {
    constructor(t, e) {
      this.primary = t, this.secondary = e;
    }
    setLanguageId(t, e) {
      [this.primary, this.secondary].forEach(n => n.setLanguageId(t, e));
    }
  };
function cVi(t) {
  if (t instanceof BV) return t;
  if (t instanceof pC) {
    const n = cVi(t.primary),
      i = cVi(t.secondary);
    return n && i ? new qGE(n, i) : n;
  }
  const e = t;
  return ppd(e.setEncoding, e.getEncoding) ? e : null;
}
function YKs(t) {
  if (t instanceof BV) return t;
  if (t instanceof pC) {
    const n = YKs(t.primary),
      i = YKs(t.secondary);
    return n && i ? new zGE(n, i) : n;
  }
  const e = t;
  return typeof e.setLanguageId == "function" ? e : null;
}
var VGE = class {
    constructor() {
      this.indentation = !1, this.selectionStatus = !1, this.languageId = !1, this.languageStatus = !1, this.encoding = !1, this.EOL = !1, this.tabFocusMode = !1, this.inputMode = !1, this.columnSelectionMode = !1, this.metadata = !1;
    }
    combine(t) {
      this.indentation = this.indentation || t.indentation, this.selectionStatus = this.selectionStatus || t.selectionStatus, this.languageId = this.languageId || t.languageId, this.languageStatus = this.languageStatus || t.languageStatus, this.encoding = this.encoding || t.encoding, this.EOL = this.EOL || t.EOL, this.tabFocusMode = this.tabFocusMode || t.tabFocusMode, this.inputMode = this.inputMode || t.inputMode, this.columnSelectionMode = this.columnSelectionMode || t.columnSelectionMode, this.metadata = this.metadata || t.metadata;
    }
    hasChanges() {
      return this.indentation || this.selectionStatus || this.languageId || this.languageStatus || this.encoding || this.EOL || this.tabFocusMode || this.inputMode || this.columnSelectionMode || this.metadata;
    }
  },
  KGE = class {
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
    update(t) {
      const e = new VGE();
      switch (t.type) {
        case "selectionStatus":
          this._selectionStatus !== t.selectionStatus && (this._selectionStatus = t.selectionStatus, e.selectionStatus = !0);
          break;
        case "indentation":
          this._indentation !== t.indentation && (this._indentation = t.indentation, e.indentation = !0);
          break;
        case "languageId":
          this._languageId !== t.languageId && (this._languageId = t.languageId, e.languageId = !0);
          break;
        case "encoding":
          this._encoding !== t.encoding && (this._encoding = t.encoding, e.encoding = !0);
          break;
        case "EOL":
          this._EOL !== t.EOL && (this._EOL = t.EOL, e.EOL = !0);
          break;
        case "tabFocusMode":
          this._tabFocusMode !== t.tabFocusMode && (this._tabFocusMode = t.tabFocusMode, e.tabFocusMode = !0);
          break;
        case "inputMode":
          this._inputMode !== t.inputMode && (this._inputMode = t.inputMode, e.inputMode = !0);
          break;
        case "columnSelectionMode":
          this._columnSelectionMode !== t.columnSelectionMode && (this._columnSelectionMode = t.columnSelectionMode, e.columnSelectionMode = !0);
          break;
        case "metadata":
          this._metadata !== t.metadata && (this._metadata = t.metadata, e.metadata = !0);
          break;
      }
      return e;
    }
  },
  Ojc = class extends at {
    constructor(t) {
      super(), this.configurationService = t, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      const e = t.getValue("editor.tabFocusMode") === !0;
      oRe.setTabFocusMode(e);
    }
    registerListeners() {
      this._register(oRe.onDidChangeTabFocus(t => this._onDidChange.fire(t))), this._register(this.configurationService.onDidChangeConfiguration(t => {
        if (t.affectsConfiguration("editor.tabFocusMode")) {
          const e = this.configurationService.getValue("editor.tabFocusMode") === !0;
          oRe.setTabFocusMode(e), this._onDidChange.fire(e);
        }
      }));
    }
  };
Ojc = Ae([F(0, fi)], Ojc);
var YGE = class extends at {
    constructor() {
      super(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, Uyt.setInputMode("insert"), this._register(Uyt.onDidChangeInputMode(t => this._onDidChange.fire(t)));
    }
  },
  XGE = D(3712, null),
  QGE = D(3713, null),
  ZGE = D(3714, null),
  JGE = D(3715, null),
  E0b = D(3716, null),
  I0b = D(3717, null),
  Fjc = class extends at {
    constructor(t, e, n, i, r, s, o, a) {
      super(), this.targetWindowId = t, this.editorService = e, this.quickInputService = n, this.languageService = i, this.textFileService = r, this.statusbarService = s, this.configurationService = a, this.tabFocusModeElement = this._register(new ei()), this.inputModeElement = this._register(new ei()), this.columnSelectionModeElement = this._register(new ei()), this.indentationElement = this._register(new ei()), this.selectionElement = this._register(new ei()), this.encodingElement = this._register(new ei()), this.eolElement = this._register(new ei()), this.languageElement = this._register(new ei()), this.metadataElement = this._register(new ei()), this.state = new KGE(), this.toRender = void 0, this.activeEditorListeners = this._register(new Pt()), this.delayedRender = this._register(new ei()), this.currentMarkerStatus = this._register(o.createInstance(Bjc)), this.tabFocusMode = this._register(o.createInstance(Ojc)), this.inputMode = this._register(o.createInstance(YGE)), this.registerCommands(), this.registerListeners();
    }
    registerListeners() {
      this._register(this.editorService.onDidActiveEditorChange(() => this.updateStatusBar())), this._register(this.textFileService.untitled.onDidChangeEncoding(t => this.onResourceEncodingChange(t.resource))), this._register(this.textFileService.files.onDidChangeEncoding(t => this.onResourceEncodingChange(t.resource))), this._register(sn.runAndSubscribe(this.tabFocusMode.onDidChange, t => {
        t !== void 0 ? this.onTabFocusModeChange(t) : this.onTabFocusModeChange(this.configurationService.getValue("editor.tabFocusMode"));
      })), this._register(sn.runAndSubscribe(this.inputMode.onDidChange, t => this.onInputModeChange(t ?? "insert")));
    }
    registerCommands() {
      this._register(us.registerCommand({
        id: `changeEditorIndentation${this.targetWindowId}`,
        handler: () => this.showIndentationPicker()
      }));
    }
    async showIndentationPicker() {
      const t = hO(this.editorService.activeTextEditorControl);
      if (!t) return this.quickInputService.pick([{
        label: D(3718, null)
      }]);
      if (this.editorService.activeEditor?.isReadonly()) return this.quickInputService.pick([{
        label: D(3719, null)
      }]);
      const e = [Pd(t.getAction(yhb.ID)), Pd(t.getAction(_hb.ID)), Pd(t.getAction(khb.ID)), Pd(t.getAction(Chb.ID)), Pd(t.getAction(mhb.ID)), Pd(t.getAction(ghb.ID)), Pd(t.getAction(Nhb.ID))].map(i => ({
        id: i.id,
        label: i.label,
        detail: Eke.isDefaultVariant() || i.label === i.alias ? void 0 : i.alias,
        run: () => {
          t.focus(), i.run();
        }
      }));
      return e.splice(3, 0, {
        type: "separator",
        label: D(3720, null)
      }), e.unshift({
        type: "separator",
        label: D(3721, null)
      }), (await this.quickInputService.pick(e, {
        placeHolder: D(3722, null),
        matchOnDetail: !0
      }))?.run();
    }
    updateTabFocusModeElement(t) {
      if (t) {
        if (!this.tabFocusModeElement.value) {
          const e = D(3723, null);
          this.tabFocusModeElement.value = this.statusbarService.addEntry({
            name: D(3724, null),
            text: e,
            ariaLabel: e,
            tooltip: D(3725, null),
            command: "editor.action.toggleTabFocusMode",
            kind: "prominent"
          }, "status.editor.tabFocusMode", 1, 100.7);
        }
      } else this.tabFocusModeElement.clear();
    }
    updateInputModeElement(t) {
      if (t === "overtype") {
        if (!this.inputModeElement.value) {
          const e = D(3726, null),
            n = D(3727, null);
          this.inputModeElement.value = this.statusbarService.addEntry({
            name: n,
            text: e,
            ariaLabel: e,
            tooltip: n,
            command: "editor.action.toggleOvertypeInsertMode",
            kind: "prominent"
          }, "status.editor.inputMode", 1, 100.6);
        }
      } else this.inputModeElement.clear();
    }
    updateColumnSelectionModeElement(t) {
      if (t) {
        if (!this.columnSelectionModeElement.value) {
          const e = D(3728, null);
          this.columnSelectionModeElement.value = this.statusbarService.addEntry({
            name: D(3729, null),
            text: e,
            ariaLabel: e,
            tooltip: D(3730, null),
            command: "editor.action.toggleColumnSelection",
            kind: "prominent"
          }, "status.editor.columnSelectionMode", 1, 100.8);
        }
      } else this.columnSelectionModeElement.clear();
    }
    updateSelectionElement(t) {
      if (!t) {
        this.selectionElement.clear();
        return;
      }
      if (hO(this.editorService.activeTextEditorControl)?.getModel()?.uri?.scheme === Mt.vscodeNotebookCell) {
        this.selectionElement.clear();
        return;
      }
      const n = {
        name: D(3731, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3732, null),
        command: "workbench.action.gotoLine"
      };
      this.updateElement(this.selectionElement, n, "status.editor.selection", 1, 100.5);
    }
    updateIndentationElement(t) {
      if (!t) {
        this.indentationElement.clear();
        return;
      }
      if (hO(this.editorService.activeTextEditorControl)?.getModel()?.uri?.scheme === Mt.vscodeNotebookCell) {
        this.indentationElement.clear();
        return;
      }
      const n = {
        name: D(3733, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3734, null),
        command: `changeEditorIndentation${this.targetWindowId}`
      };
      this.updateElement(this.indentationElement, n, "status.editor.indentation", 1, 100.4);
    }
    updateEncodingElement(t) {
      if (!t) {
        this.encodingElement.clear();
        return;
      }
      const e = {
        name: D(3735, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3736, null),
        command: "workbench.action.editor.changeEncoding"
      };
      this.updateElement(this.encodingElement, e, "status.editor.encoding", 1, 100.3);
    }
    updateEOLElement(t) {
      if (!t) {
        this.eolElement.clear();
        return;
      }
      const e = {
        name: D(3737, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3738, null),
        command: "workbench.action.editor.changeEOL"
      };
      this.updateElement(this.eolElement, e, "status.editor.eol", 1, 100.2);
    }
    updateLanguageIdElement(t) {
      if (!t) {
        this.languageElement.clear();
        return;
      }
      const e = {
        name: D(3739, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3740, null),
        command: "workbench.action.editor.changeLanguageMode"
      };
      this.updateElement(this.languageElement, e, "status.editor.mode", 1, 100.1);
    }
    updateMetadataElement(t) {
      if (!t) {
        this.metadataElement.clear();
        return;
      }
      const e = {
        name: D(3741, null),
        text: t,
        ariaLabel: t,
        tooltip: D(3742, null)
      };
      this.updateElement(this.metadataElement, e, "status.editor.info", 1, 100);
    }
    updateElement(t, e, n, i, r) {
      t.value ? t.value.update(e) : t.value = this.statusbarService.addEntry(e, n, i, r);
    }
    updateState(t) {
      const e = this.state.update(t);
      e.hasChanges() && (this.toRender ? this.toRender.combine(e) : (this.toRender = e, this.delayedRender.value = _7t(the(this.targetWindowId, !0).window, () => {
        this.delayedRender.clear();
        const n = this.toRender;
        this.toRender = void 0, n && this.doRenderNow();
      })));
    }
    doRenderNow() {
      this.updateTabFocusModeElement(!!this.state.tabFocusMode), this.updateInputModeElement(this.state.inputMode), this.updateColumnSelectionModeElement(!!this.state.columnSelectionMode), this.updateIndentationElement(this.state.indentation), this.updateSelectionElement(this.state.selectionStatus), this.updateEncodingElement(this.state.encoding), this.updateEOLElement(this.state.EOL ? this.state.EOL === `\r
` ? I0b : E0b : void 0), this.updateLanguageIdElement(this.state.languageId), this.updateMetadataElement(this.state.metadata);
    }
    getSelectionLabel(t) {
      if (!(!t || !t.selections)) {
        if (t.selections.length === 1) return t.charactersSelected ? gY(XGE, t.selections[0].positionLineNumber, t.selections[0].positionColumn, t.charactersSelected) : gY(QGE, t.selections[0].positionLineNumber, t.selections[0].positionColumn);
        if (t.charactersSelected) return gY(ZGE, t.selections.length, t.charactersSelected);
        if (t.selections.length > 0) return gY(JGE, t.selections.length);
      }
    }
    updateStatusBar() {
      const t = this.editorService.activeEditor,
        e = this.editorService.activeEditorPane,
        n = e ? hO(e.getControl()) ?? void 0 : void 0;
      if (this.onColumnSelectionModeChange(n), this.onSelectionChange(n), this.onLanguageChange(n, t), this.onEOLChange(n), this.onEncodingChange(e, n), this.onIndentationChange(n), this.onMetadataChange(e), this.currentMarkerStatus.update(n), this.activeEditorListeners.clear(), e && this.activeEditorListeners.add(e.onDidChangeControl(() => {
        this.updateStatusBar();
      })), n) this.activeEditorListeners.add(n.onDidChangeConfiguration(i => {
        i.hasChanged(22) && this.onColumnSelectionModeChange(n);
      })), this.activeEditorListeners.add(sn.defer(n.onDidChangeCursorPosition)(() => {
        this.onSelectionChange(n), this.currentMarkerStatus.update(n);
      })), this.activeEditorListeners.add(n.onDidChangeModelLanguage(() => {
        this.onLanguageChange(n, t);
      })), this.activeEditorListeners.add(sn.accumulate(n.onDidChangeModelContent)(i => {
        this.onEOLChange(n), this.currentMarkerStatus.update(n);
        const r = n.getSelections();
        if (r) {
          for (const s of i) for (const o of s.changes) if (r.some(a => zt.areIntersecting(a, o.range))) {
            this.onSelectionChange(n);
            break;
          }
        }
      })), this.activeEditorListeners.add(n.onDidChangeModelOptions(() => {
        this.onIndentationChange(n);
      }));else if (e instanceof $pt || e instanceof x3t) {
        const i = [];
        if (e instanceof x3t) {
          const r = e.getPrimaryEditorPane();
          r instanceof $pt && i.push(r);
          const s = e.getSecondaryEditorPane();
          s instanceof $pt && i.push(s);
        } else i.push(e);
        for (const r of i) this.activeEditorListeners.add(r.onDidChangeMetadata(() => {
          this.onMetadataChange(e);
        })), this.activeEditorListeners.add(r.onDidOpenInPlace(() => {
          this.updateStatusBar();
        }));
      }
    }
    onLanguageChange(t, e) {
      const n = {
        type: "languageId",
        languageId: void 0
      };
      if (t && e && YKs(e)) {
        const i = t.getModel();
        if (i) {
          const r = i.getLanguageId();
          n.languageId = this.languageService.getLanguageName(r) ?? void 0;
        }
      }
      this.updateState(n);
    }
    onIndentationChange(t) {
      const e = {
        type: "indentation",
        indentation: void 0
      };
      if (t) {
        const n = t.getModel();
        if (n) {
          const i = n.getOptions();
          e.indentation = i.insertSpaces ? i.tabSize === i.indentSize ? D(3743, null, i.indentSize) : D(3744, null, i.indentSize, i.tabSize) : D(3745, null, i.tabSize);
        }
      }
      this.updateState(e);
    }
    onMetadataChange(t) {
      const e = {
        type: "metadata",
        metadata: void 0
      };
      (t instanceof $pt || t instanceof x3t) && (e.metadata = t.getMetadata()), this.updateState(e);
    }
    onColumnSelectionModeChange(t) {
      const e = {
        type: "columnSelectionMode",
        columnSelectionMode: !1
      };
      t?.getOption(22) && (e.columnSelectionMode = !0), this.updateState(e);
    }
    onSelectionChange(t) {
      const e = Object.create(null);
      if (t) {
        e.selections = t.getSelections() || [], e.charactersSelected = 0;
        const n = t.getModel();
        if (n) for (const i of e.selections) typeof e.charactersSelected != "number" && (e.charactersSelected = 0), e.charactersSelected += n.getCharacterCountInRange(i);
        if (e.selections.length === 1) {
          const i = t.getPosition(),
            r = new _u(e.selections[0].selectionStartLineNumber, e.selections[0].selectionStartColumn, e.selections[0].positionLineNumber, i ? t.getStatusbarColumn(i) : e.selections[0].positionColumn);
          e.selections[0] = r;
        }
      }
      this.updateState({
        type: "selectionStatus",
        selectionStatus: this.getSelectionLabel(e)
      });
    }
    onEOLChange(t) {
      const e = {
        type: "EOL",
        EOL: void 0
      };
      if (t && !t.getOption(96)) {
        const n = t.getModel();
        n && (e.EOL = n.getEOL());
      }
      this.updateState(e);
    }
    onEncodingChange(t, e) {
      if (t && !this.isActiveEditor(t)) return;
      const n = {
        type: "encoding",
        encoding: void 0
      };
      if (t && e?.hasModel()) {
        const i = t.input ? cVi(t.input) : null;
        if (i) {
          const r = i.getEncoding(),
            s = typeof r == "string" ? jJ[r] : void 0;
          s ? n.encoding = s.labelShort : n.encoding = r;
        }
      }
      this.updateState(n);
    }
    onResourceEncodingChange(t) {
      const e = this.editorService.activeEditorPane;
      if (e) {
        const n = $m.getCanonicalUri(e.input, {
          supportSideBySide: Mm.PRIMARY
        });
        if (n && Xc(n, t)) {
          const i = hO(e.getControl()) ?? void 0;
          return this.onEncodingChange(e, i);
        }
      }
    }
    onTabFocusModeChange(t) {
      const e = {
        type: "tabFocusMode",
        tabFocusMode: t
      };
      this.updateState(e);
    }
    onInputModeChange(t) {
      const e = {
        type: "inputMode",
        inputMode: t
      };
      this.updateState(e);
    }
    isActiveEditor(t) {
      const e = this.editorService.activeEditorPane;
      return !!e && e === t;
    }
  };
Fjc = Ae([F(1, mr), F(2, Pl), F(3, Dh), F(4, lv), F(5, zD), F(6, _n), F(7, fi)], Fjc);
var uVi = class extends at {
  constructor(t) {
    super(), this.editorGroupService = t;
    for (const e of t.parts) this.createEditorStatus(e);
    this._register(t.onDidCreateAuxiliaryEditorPart(e => this.createEditorStatus(e)));
  }
  createEditorStatus(t) {
    const e = new Pt();
    sn.once(t.onWillDispose)(() => e.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(t);
    e.add(n.createInstance(Fjc, t.windowId));
  }
};
uVi.ID = "workbench.contrib.editorStatus", uVi = Ae([F(0, wa)], uVi);
var Bjc = class extends at {
  constructor(t, e, n) {
    super(), this.statusbarService = t, this.markerService = e, this.configurationService = n, this.editor = void 0, this.markers = [], this.currentMarker = null, this.statusBarEntryAccessor = this._register(new ei()), this._register(e.onMarkerChanged(i => this.onMarkerChanged(i))), this._register(sn.filter(n.onDidChangeConfiguration, i => i.affectsConfiguration("problems.showCurrentInStatus"))(() => this.updateStatus()));
  }
  update(t) {
    this.editor = t, this.updateMarkers(), this.updateStatus();
  }
  updateStatus() {
    const t = this.currentMarker;
    if (this.currentMarker = this.getMarker(), this.hasToUpdateStatus(t, this.currentMarker)) if (this.currentMarker) {
      const e = C0(this.currentMarker.message)[0],
        n = `${this.getType(this.currentMarker)} ${e}`;
      this.statusBarEntryAccessor.value ? this.statusBarEntryAccessor.value.update({
        name: D(3747, null),
        text: n,
        ariaLabel: n
      }) : this.statusBarEntryAccessor.value = this.statusbarService.addEntry({
        name: D(3746, null),
        text: n,
        ariaLabel: n
      }, "statusbar.currentProblem", 0);
    } else this.statusBarEntryAccessor.clear();
  }
  hasToUpdateStatus(t, e) {
    return !e || !t ? !0 : M8t.makeKey(t) !== M8t.makeKey(e);
  }
  getType(t) {
    switch (t.severity) {
      case Qu.Error:
        return "$(error)";
      case Qu.Warning:
        return "$(warning)";
      case Qu.Info:
        return "$(info)";
    }
    return "";
  }
  getMarker() {
    if (!this.configurationService.getValue("problems.showCurrentInStatus") || !this.editor || !this.editor.getModel()) return null;
    const e = this.editor.getPosition();
    return e && this.markers.find(n => zt.containsPosition(n, e)) || null;
  }
  onMarkerChanged(t) {
    if (!this.editor) return;
    const e = this.editor.getModel();
    e && (e && !t.some(n => Xc(e.uri, n)) || this.updateMarkers());
  }
  updateMarkers() {
    if (!this.editor) return;
    const t = this.editor.getModel();
    t && (t ? (this.markers = this.markerService.read({
      resource: t.uri,
      severities: Qu.Error | Qu.Warning | Qu.Info
    }), this.markers.sort(this.compareMarker)) : this.markers = [], this.updateStatus());
  }
  compareMarker(t, e) {
    let n = cZ(t.resource.toString(), e.resource.toString());
    return n === 0 && (n = Qu.compare(t.severity, e.severity)), n === 0 && (n = zt.compareRangesUsingStarts(t, e)), n;
  }
};
Bjc = Ae([F(0, zD), F(1, q3), F(2, fi)], Bjc);
var dVi = class extends rl {
  constructor(t, e, n) {
    super(dVi.ID, D(3748, null, t)), this.fileExtension = t, this.commandService = e, this.enabled = n.isEnabled();
  }
  async run() {
    await this.commandService.executeCommand("workbench.extensions.action.showExtensionsForLanguage", this.fileExtension);
  }
};
dVi.ID = "workbench.action.showLanguageExtensions", dVi = Ae([F(1, sr), F(2, $D)], dVi);
var x0b = class d_u extends ln {
  constructor() {
    super({
      id: d_u.ID,
      title: xt(3773, "Change Language Mode"),
      f1: !0,
      keybinding: {
        weight: 200,
        primary: Xl(wf, Xe.KeyM),
        mac: {
          primary: Xl(ag, Xe.KeyM)
        }
      },
      precondition: ft.not("notebookEditorFocused"),
      metadata: {
        description: D(3749, null),
        args: [{
          name: D(3750, null),
          constraint: e => typeof e == "string"
        }]
      }
    });
  }
  async run(e, n) {
    const i = e.get(Pl),
      r = e.get(mr),
      s = e.get(Dh),
      o = e.get(RVe),
      a = e.get(lv),
      l = e.get(xy),
      c = e.get(_n),
      u = e.get(fi),
      d = hO(r.activeTextEditorControl);
    if (!d) {
      await i.pick([{
        label: D(3751, null)
      }]);
      return;
    }
    const h = d.getModel(),
      p = $m.getOriginalUri(r.activeEditor, {
        supportSideBySide: Mm.PRIMARY
      });
    let f, g;
    h && (g = h.getLanguageId(), f = s.getLanguageName(g) ?? void 0);
    let _ = !!p;
    p?.scheme === Mt.untitled && !a.untitled.get(p)?.hasAssociatedFilePath && (_ = !1);
    const y = s.getSortedRegisteredLanguageNames().map(({
      languageName: P,
      languageId: M
    }) => {
      const N = s.getExtensions(M).join(" ");
      let O;
      return f === P ? O = D(3752, null, M) : O = D(3753, null, M), {
        label: P,
        meta: N,
        iconClasses: qUa(M),
        description: O
      };
    });
    y.unshift({
      type: "separator",
      label: D(3754, null)
    });
    let S, k, w;
    if (_ && p) {
      const P = n2(p) || Ta(p);
      w = c.createInstance(dVi, P), w.enabled && y.unshift(w), k = {
        label: D(3755, null, f)
      }, y.unshift(k), S = {
        label: D(3756, null, P)
      }, y.unshift(S);
    }
    const T = {
      label: D(3757, null)
    };
    y.unshift(T);
    const I = typeof n == "string" ? {
      label: n
    } : await i.pick(y, {
      placeHolder: D(3758, null),
      matchOnDescription: !0
    });
    if (!I) return;
    if (I === w) {
      w.run();
      return;
    }
    if (I === S) {
      p && this.configureFileAssociation(p, s, i, u);
      return;
    }
    if (I === k) {
      l.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: `[${g ?? null}]`,
          edit: !0
        }
      });
      return;
    }
    const A = r.activeEditor;
    if (A) {
      const P = YKs(A);
      if (P) {
        let M;
        if (I === T) {
          if (h) {
            const N = $m.getOriginalUri(A, {
              supportSideBySide: Mm.PRIMARY
            });
            if (N) {
              let O = s.guessLanguageIdByFilepathOrFirstLine(N, h.getLineContent(1)) ?? void 0;
              (!O || O === "unknown") && (O = await o.detectLanguage(N)), O && (M = s.createById(O));
            }
          }
        } else {
          const N = s.getLanguageIdByLanguageName(I.label);
          M = s.createById(N);
        }
        typeof M < "u" && P.setLanguageId(M.languageId, d_u.ID);
      }
      d.focus();
    }
  }
  configureFileAssociation(e, n, i, r) {
    const s = n2(e),
      o = Ta(e),
      a = n.guessLanguageIdByFilepathOrFirstLine(st.file(o)),
      c = n.getSortedRegisteredLanguageNames().map(({
        languageName: u,
        languageId: d
      }) => ({
        id: d,
        label: u,
        iconClasses: qUa(d),
        description: d === a ? D(3759, null) : void 0
      }));
    setTimeout(async () => {
      const u = await i.pick(c, {
        placeHolder: D(3760, null, s || o)
      });
      if (u) {
        const d = r.inspect(Tmn);
        let h;
        s && o[0] !== "." ? h = `*${s}` : h = o;
        let p = 2;
        d.workspaceValue && d.workspaceValue[h] && (p = 5);
        const f = Zh(p === 5 ? d.workspaceValue : d.userValue) || Object.create(null);
        f[h] = u.id, r.updateValue(Tmn, f, p);
      }
    }, 50);
  }
};
x0b.ID = "workbench.action.editor.changeLanguageMode";
var eqE = x0b,
  tqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.editor.changeEOL",
        title: xt(3774, "Change End of Line Sequence"),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(Pl),
        i = hO(e.activeTextEditorControl);
      if (!i) {
        await n.pick([{
          label: D(3761, null)
        }]);
        return;
      }
      if (e.activeEditor?.isReadonly()) {
        await n.pick([{
          label: D(3762, null)
        }]);
        return;
      }
      let r = i.getModel();
      const s = [{
          label: E0b,
          eol: 0
        }, {
          label: I0b,
          eol: 1
        }],
        o = r?.getEOL() === `
` ? 0 : 1,
        a = await n.pick(s, {
          placeHolder: D(3763, null),
          activeItem: s[o]
        });
      if (a) {
        const l = hO(e.activeTextEditorControl);
        l?.hasModel() && !e.activeEditor?.isReadonly() && (r = l.getModel(), r.pushStackElement(), r.pushEOL(a.eol), r.pushStackElement());
      }
      i.focus();
    }
  },
  nqE = class extends ln {
    constructor() {
      super({
        id: "workbench.action.editor.changeEncoding",
        title: xt(3775, "Change File Encoding"),
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(mr),
        n = t.get(Pl),
        i = t.get(Vr),
        r = t.get(lv),
        s = t.get(ew),
        o = hO(e.activeTextEditorControl);
      if (!o) {
        await n.pick([{
          label: D(3764, null)
        }]);
        return;
      }
      const a = e.activeEditorPane;
      if (!a) {
        await n.pick([{
          label: D(3765, null)
        }]);
        return;
      }
      const l = cVi(a.input);
      if (!l) {
        await n.pick([{
          label: D(3766, null)
        }]);
        return;
      }
      const c = {
          label: D(3767, null)
        },
        u = {
          label: D(3768, null)
        };
      if (!Eke.isDefaultVariant()) {
        const T = "Save with Encoding";
        T !== c.label && (c.detail = T);
        const I = "Reopen with Encoding";
        I !== u.label && (u.detail = I);
      }
      let d;
      if (l instanceof BV ? d = c : a.input.isReadonly() ? d = u : d = await n.pick([u, c], {
        placeHolder: D(3769, null),
        matchOnDetail: !0
      }), !d) return;
      await pd(50);
      const h = $m.getOriginalUri(a.input, {
        supportSideBySide: Mm.PRIMARY
      });
      if (!h || !i.hasProvider(h) && h.scheme !== Mt.untitled) return;
      let p;
      i.hasProvider(h) && (p = (await r.readStream(h, {
        autoGuessEncoding: !0,
        candidateGuessEncodings: s.getValue(h, "files.candidateGuessEncodings")
      })).encoding);
      const f = d === u,
        g = s.getValue(h, "files.encoding");
      let _, b;
      const y = Object.keys(jJ).sort((T, I) => T === g ? -1 : I === g ? 1 : jJ[T].order - jJ[I].order).filter(T => T === p && p !== g ? !1 : !f || !jJ[T].encodeOnly).map((T, I) => (T === l.getEncoding() ? _ = I : jJ[T].alias === l.getEncoding() && (b = I), {
          id: T,
          label: jJ[T].labelLong,
          description: T
        })),
        S = y.slice();
      p && g !== p && jJ[p] && (y.unshift({
        type: "separator"
      }), y.unshift({
        id: p,
        label: jJ[p].labelLong,
        description: D(3770, null)
      }));
      const k = await n.pick(y, {
        placeHolder: D(f ? 3771 : 3772, null),
        activeItem: S[typeof _ == "number" ? _ : typeof b == "number" ? b : -1]
      });
      if (!k || !e.activeEditorPane) return;
      const w = cVi(e.activeEditorPane.input);
      typeof k.id < "u" && w && (await w.setEncoding(k.id, f ? 1 : 0)), o.focus();
    }
  };