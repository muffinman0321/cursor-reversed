function OIm(e) {
  const t = e.get(Gn),
    n = e.get(hn),
    i = zv(n.activeEditorPane);
  if (!i) {
    XGe(t, "[Revive Webview] No notebook editor found for active editor pane, bypass");
    return;
  }
  if (!i.hasEditorFocus()) {
    XGe(t, "[Revive Webview] Notebook editor is not focused, bypass");
    return;
  }
  if (!i.hasWebviewFocus()) {
    XGe(t, "[Revive Webview] Notebook editor backlayer webview is not focused, bypass");
    return;
  }
  const r = i.getViewModel();
  if (!(r && r.viewCells.every(s => !s.outputIsFocused && !s.outputIsHovered))) return {
    editor: i,
    loggerService: t
  };
}
function onk(e) {
  const t = OIm(e);
  if (!t) return;
  const n = t.editor.getInnerWebview();
  return XGe(t.loggerService, "[Revive Webview] Notebook editor backlayer webview is focused"), n;
}
function KYn(e, t) {
  const n = onk(e);
  return n ? (t(n), !0) : !1;
}
function ank(e, t) {
  const n = OIm(e);
  return n ? t(n.editor) : !1;
}
var YYn = 105;
T9e.addImplementation(YYn, "notebook-webview", e => KYn(e, t => t.undo())), E9e.addImplementation(YYn, "notebook-webview", e => KYn(e, t => t.redo())), Vst?.addImplementation(YYn, "notebook-webview", e => KYn(e, t => t.copy())), z2e?.addImplementation(YYn, "notebook-webview", e => KYn(e, t => t.paste())), jst?.addImplementation(YYn, "notebook-webview", e => KYn(e, t => t.cut()));
function FIm(e, t, n) {
  if (!e.hasModel()) return !1;
  const i = e.textModel;
  if (e.isReadOnly) return !1;
  const r = {
    kind: s_.Index,
    focus: e.getFocus(),
    selections: e.getSelections()
  };
  if (t) {
    const s = e.getCellIndex(t),
      o = typeof s == "number" ? s + 1 : 0;
    i.applyEdits([{
      editType: 1,
      index: o,
      count: 0,
      cells: n.items.map(a => LRt(a))
    }], !0, r, () => ({
      kind: s_.Index,
      focus: {
        start: o,
        end: o + 1
      },
      selections: [{
        start: o,
        end: o + n.items.length
      }]
    }), void 0, !0);
  } else {
    if (e.getLength() !== 0) return !1;
    i.applyEdits([{
      editType: 1,
      index: 0,
      count: 0,
      cells: n.items.map(s => LRt(s))
    }], !0, r, () => ({
      kind: s_.Index,
      focus: {
        start: 0,
        end: 1
      },
      selections: [{
        start: 1,
        end: n.items.length + 1
      }]
    }), void 0, !0);
  }
  return !0;
}
function BIm(e, t, n) {
  if (!t.hasModel()) return !1;
  if (t.hasOutputTextSelection()) return Ii(t.getDomNode()).document.execCommand("copy"), !0;
  const i = e.get(Fu),
    r = e.get(P_),
    s = t.getSelections();
  if (n) {
    const c = t.getCellIndex(n);
    if (!s.find(u => u.start <= c && c < u.end)) return i.writeText(n.getText()), r.setToCopy([n.model], !0), !0;
  }
  const o = yUn(t, t.getSelections()),
    a = eBo(t, o);
  return a.length ? (i.writeText(a.map(c => c.getText()).join(`
`)), r.setToCopy(a.map(c => c.model), !0), !0) : !1;
}
function UIm(e, t, n) {
  if (!t.hasModel() || t.isReadOnly) return !1;
  const i = t.textModel,
    r = e.get(Fu),
    s = e.get(P_),
    o = t.getSelections();
  if (n) {
    const f = t.getCellIndex(n);
    if (!o.find(b => b.start <= f && f < b.end)) {
      r.writeText(n.getText());
      const b = t.getFocus(),
        y = b.end <= f ? b : {
          start: b.start - 1,
          end: b.end - 1
        },
        w = o.map(E => E.end <= f ? E : {
          start: E.start - 1,
          end: E.end - 1
        });
      return i.applyEdits([{
        editType: 1,
        index: f,
        count: 1,
        cells: []
      }], !0, {
        kind: s_.Index,
        focus: t.getFocus(),
        selections: o
      }, () => ({
        kind: s_.Index,
        focus: y,
        selections: w
      }), void 0, !0), s.setToCopy([n.model], !1), !0;
    }
  }
  const a = t.getFocus();
  if (!o.find(f => f.start <= a.start && a.end <= f.end)) {
    const f = t.cellAt(a.start);
    r.writeText(f.getText());
    const v = a.end === t.getLength() ? {
        start: a.start - 1,
        end: a.end - 1
      } : a,
      b = o.map(y => y.end <= a.start ? y : {
        start: y.start - 1,
        end: y.end - 1
      });
    return i.applyEdits([{
      editType: 1,
      index: a.start,
      count: 1,
      cells: []
    }], !0, {
      kind: s_.Index,
      focus: t.getFocus(),
      selections: o
    }, () => ({
      kind: s_.Index,
      focus: v,
      selections: b
    }), void 0, !0), s.setToCopy([f.model], !1), !0;
  }
  const l = yUn(t, t.getSelections()),
    u = eBo(t, l);
  if (!u.length) return !1;
  r.writeText(u.map(f => f.getText()).join(`
`));
  const h = l.map(f => ({
      editType: 1,
      index: f.start,
      count: f.end - f.start,
      cells: []
    })),
    p = l[0].start,
    g = p < i.cells.length - 1 ? p : Math.max(i.cells.length - 2, 0);
  return i.applyEdits(h, !0, {
    kind: s_.Index,
    focus: t.getFocus(),
    selections: l
  }, () => ({
    kind: s_.Index,
    focus: {
      start: g,
      end: g + 1
    },
    selections: [{
      start: g,
      end: g + 1
    }]
  }), void 0, !0), s.setToCopy(u.map(f => f.model), !1), !0;
}
var XYn = class extends Ee {
  constructor(e) {
    super(), this._editorService = e;
    const t = 105;
    Vst && this._register(Vst.addImplementation(t, "notebook-clipboard", n => this.runCopyAction(n))), z2e && this._register(z2e.addImplementation(t, "notebook-clipboard", n => this.runPasteAction(n))), jst && this._register(jst.addImplementation(t, "notebook-clipboard", n => this.runCutAction(n)));
  }
  _getContext() {
    const e = zv(this._editorService.activeEditorPane),
      t = e?.getActiveCell();
    return {
      editor: e,
      activeCell: t
    };
  }
  _focusInsideEmebedMonaco(e) {
    const t = Ii(e.getDomNode()).getSelection();
    if (t?.rangeCount !== 1) return !1;
    const n = t.getRangeAt(0);
    if (n.startContainer === n.endContainer && n.endOffset - n.startOffset === 0) return !1;
    let i = n.commonAncestorContainer;
    const r = e.getDomNode();
    if (!r.contains(i)) return !1;
    for (; i && i !== r;) {
      if (i.classList && i.classList.contains("monaco-editor")) return !0;
      i = i.parentNode;
    }
    return !1;
  }
  runCopyAction(e) {
    const t = e.get(Gn),
      n = mS();
    if (cu(n) && (C5(n) || n.isContentEditable)) return XGe(t, "[NotebookEditor] focus is on input or textarea element, bypass"), !1;
    const {
      editor: i
    } = this._getContext();
    return i ? lw(n, i.getDomNode()) ? this._focusInsideEmebedMonaco(i) ? (XGe(t, "[NotebookEditor] focus is on embed monaco editor, bypass"), !1) : (XGe(t, "[NotebookEditor] run copy actions on notebook model"), BIm(e, i, void 0)) : (XGe(t, "[NotebookEditor] focus is outside of the notebook editor, bypass"), !1) : (XGe(t, "[NotebookEditor] no active notebook editor, bypass"), !1);
  }
  runPasteAction(e) {
    const t = mS();
    if (t && (C5(t) || t.isContentEditable)) return !1;
    const i = e.get(P_).getToCopy();
    if (!i) return !1;
    const {
      editor: r,
      activeCell: s
    } = this._getContext();
    return !r || !lw(t, r.getDomNode()) || !r.hasEditorFocus() || this._focusInsideEmebedMonaco(r) ? !1 : FIm(r, s, i);
  }
  runCutAction(e) {
    const t = mS();
    if (t && (C5(t) || t.isContentEditable)) return !1;
    const {
      editor: n
    } = this._getContext();
    return n ? UIm(e, n, void 0) : !1;
  }
};
XYn.ID = "workbench.contrib.notebookClipboard", XYn = re([C(0, hn)], XYn), ls(XYn.ID, XYn, ds.BlockRestore);
var cnk = "notebook.cell.copy",
  lnk = "notebook.cell.cut",
  unk = "notebook.cell.paste",
  dnk = "notebook.cell.pasteAbove";
Ye(class extends JR {
  constructor() {
    super({
      id: cnk,
      title: k(7897, null),
      menu: {
        id: Le.NotebookCellTitle,
        when: dv,
        group: "1_copy",
        order: 2
      },
      keybinding: rb ? void 0 : {
        primary: Me.CtrlCmd | ve.KeyC,
        win: {
          primary: Me.CtrlCmd | ve.KeyC,
          secondary: [Me.CtrlCmd | ve.Insert]
        },
        when: he.and(dv, he.not(QP)),
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    BIm(e, t.notebookEditor, t.cell);
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: lnk,
      title: k(7898, null),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx, eie),
        group: "1_copy",
        order: 1
      },
      keybinding: rb ? void 0 : {
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | ve.KeyX,
        win: {
          primary: Me.CtrlCmd | ve.KeyX,
          secondary: [Me.Shift | ve.Delete]
        },
        weight: 200
      }
    });
  }
  async runWithContext(e, t) {
    UIm(e, t.notebookEditor, t.cell);
  }
}), Ye(class extends Y4 {
  constructor() {
    super({
      id: unk,
      title: k(7899, null),
      menu: {
        id: Le.NotebookCellTitle,
        when: he.and(dv, Zx),
        group: "1_copy",
        order: 3
      },
      keybinding: rb ? void 0 : {
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | ve.KeyV,
        win: {
          primary: Me.CtrlCmd | ve.KeyV,
          secondary: [Me.Shift | ve.Insert]
        },
        linux: {
          primary: Me.CtrlCmd | ve.KeyV,
          secondary: [Me.Shift | ve.Insert]
        },
        weight: 100
      }
    });
  }
  async runWithContext(e, t) {
    const i = e.get(P_).getToCopy();
    !t.notebookEditor.hasModel() || t.notebookEditor.isReadOnly || i && FIm(t.notebookEditor, t.cell, i);
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: dnk,
      title: k(7900, null),
      keybinding: {
        when: he.and(dv, he.not(QP)),
        primary: Me.CtrlCmd | Me.Shift | ve.KeyV,
        weight: v7
      }
    });
  }
  async runWithContext(e, t) {
    const i = e.get(P_).getToCopy(),
      r = t.notebookEditor,
      s = r.textModel;
    if (r.isReadOnly || !i) return;
    const o = {
        kind: s_.Index,
        focus: r.getFocus(),
        selections: r.getSelections()
      },
      a = t.notebookEditor.getCellIndex(t.cell),
      c = a;
    s.applyEdits([{
      editType: 1,
      index: a,
      count: 0,
      cells: i.items.map(l => LRt(l))
    }], !0, o, () => ({
      kind: s_.Index,
      focus: {
        start: c,
        end: c + 1
      },
      selections: [{
        start: c,
        end: c + i.items.length
      }]
    }), void 0, !0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleNotebookClipboardLog",
      title: De(7902, "Toggle Notebook Clipboard Troubleshooting"),
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    snk(), mEr && e.get(Wn).executeCommand(pyr);
  }
}), Ye(class extends JR {
  constructor() {
    super({
      id: "notebook.cell.output.selectAll",
      title: k(7901, null),
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyA,
        when: he.and(dv, OGe),
        weight: rZS
      }
    });
  }
  async runWithContext(e, t) {
    ank(e, n => {
      if (!n.hasEditorFocus()) return !1;
      if (n.hasEditorFocus() && !n.hasWebviewFocus()) return !0;
      const i = n.getActiveCell();
      return !i || !i.outputIsFocused || !n.hasWebviewFocus() || (i.inputInOutputIsFocused ? n.selectInputContents(i) : n.selectOutputContent(i)), !0;
    });
  }
}), I(), Hr(), hi(), Ui(), kd(), wd(), $Wt(), ut(), ni(), dn(), I(), Jt(), gS(), Hr(), zC(), we(), Ls(), a8e(), RHi(), FHi(), ut(), Sn(), dn(), ka(), yu(), nt(), I(), ut(), Jt(), tg(), d0e(), z1i(), UY(), $U(), QO(), zo(), gn(), Si(), Ct(), Hr(), we(), qn(), Ar(), RHi(), FHi(), w5u(), mm(), Sn(), dn(), ka(), X1e(), yu(), nt(), rf(), oc(), hh(), us(), I(), Ct(), we(), dd();
var $Im = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._markupInput = !0, this._markupPreview = !0, this._codeInput = !0, this._codeOutput = !0, this._findScope = {
      findScopeType: Pte.None
    }, this._markupInput = e, this._markupPreview = t, this._codeInput = n, this._codeOutput = i, this._findScope = r, this._initialMarkupInput = e, this._initialMarkupPreview = t, this._initialCodeInput = n, this._initialCodeOutput = i;
  }
  get markupInput() {
    return this._markupInput;
  }
  set markupInput(e) {
    this._markupInput !== e && (this._markupInput = e, this._onDidChange.fire({
      markupInput: e
    }));
  }
  get markupPreview() {
    return this._markupPreview;
  }
  set markupPreview(e) {
    this._markupPreview !== e && (this._markupPreview = e, this._onDidChange.fire({
      markupPreview: e
    }));
  }
  get codeInput() {
    return this._codeInput;
  }
  set codeInput(e) {
    this._codeInput !== e && (this._codeInput = e, this._onDidChange.fire({
      codeInput: e
    }));
  }
  get codeOutput() {
    return this._codeOutput;
  }
  set codeOutput(e) {
    this._codeOutput !== e && (this._codeOutput = e, this._onDidChange.fire({
      codeOutput: e
    }));
  }
  get findScope() {
    return this._findScope;
  }
  set findScope(e) {
    this._findScope !== e && (this._findScope = e, this._onDidChange.fire({
      findScope: !0
    }));
  }
  isModified() {
    return this._markupInput !== this._initialMarkupInput || this._markupPreview !== this._initialMarkupPreview || this._codeInput !== this._initialCodeInput || this._codeOutput !== this._initialCodeOutput;
  }
  update(e) {
    this._markupInput = e.markupInput, this._markupPreview = e.markupPreview, this._codeInput = e.codeInput, this._codeOutput = e.codeOutput, this._findScope = e.findScope;
  }
};
dd();
var hnk = k(7915, null),
  pnk = k(7916, null),
  mnk = k(7917, null),
  gnk = k(7918, null),
  fnk = k(7919, null),
  vnk = k(7920, null),
  _nk = k(7921, null),
  bnk = k(7922, null),
  ynk = k(7923, null),
  Snk = k(7924, null),
  knk = k(7925, null),
  nAC = Fi("find-filter", Oe.filter, k(7926, null)),
  wnk = k(7927, null),
  Cnk = k(7928, null),
  Tnk = k(7929, null),
  Enk = k(7930, null),
  Ink = k(7931, null),
  fin = 419,
  HIm = 4,
  Ewa = class extends BV {
    constructor(e, t, n, i, r) {
      super(t, {
        getActions: () => this.getActions()
      }, r, {
        ...n,
        actionRunner: i,
        classNames: t.class,
        anchorAlignmentProvider: () => i7.RIGHT
      }), this.filters = e;
    }
    render(e) {
      super.render(e), this.updateChecked();
    }
    getActions() {
      const e = {
          checked: this.filters.markupInput,
          class: void 0,
          enabled: !0,
          id: "findInMarkdownInput",
          label: Cnk,
          run: async () => {
            this.filters.markupInput = !this.filters.markupInput;
          },
          tooltip: ""
        },
        t = {
          checked: this.filters.markupPreview,
          class: void 0,
          enabled: !0,
          id: "findInMarkdownInput",
          label: Tnk,
          run: async () => {
            this.filters.markupPreview = !this.filters.markupPreview;
          },
          tooltip: ""
        },
        n = {
          checked: this.filters.codeInput,
          class: void 0,
          enabled: !0,
          id: "findInCodeInput",
          label: Enk,
          run: async () => {
            this.filters.codeInput = !this.filters.codeInput;
          },
          tooltip: ""
        },
        i = {
          checked: this.filters.codeOutput,
          class: void 0,
          enabled: !0,
          id: "findInCodeOutput",
          label: Ink,
          run: async () => {
            this.filters.codeOutput = !this.filters.codeOutput;
          },
          tooltip: "",
          dispose: () => null
        };
      return Its ? [e, n] : [e, t, new Jc(), n, i];
    }
    updateChecked() {
      this.element.classList.toggle("checked", this._action.checked);
    }
  };
Ewa = re([C(4, Jo)], Ewa);
var WIm = class extends Ee {
    constructor(e, t, n, i, r = wnk) {
      super(), this.filters = e, this.contextMenuService = t, this.instantiationService = n, this._actionbar = null, this._toggleStyles = i.toggleStyles, this._filtersAction = this._register(new dr("notebookFindFilterAction", r, "notebook-filters " + Ft.asClassName(REm))), this._filtersAction.checked = !1, this._filterButtonContainer = ze(".find-filter-button"), this._filterButtonContainer.classList.add("monaco-custom-toggle"), this.createFilters(this._filterButtonContainer);
    }
    get container() {
      return this._filterButtonContainer;
    }
    width() {
      return 22;
    }
    enable() {
      this.container.setAttribute("aria-disabled", String(!1));
    }
    disable() {
      this.container.setAttribute("aria-disabled", String(!0));
    }
    set visible(e) {
      this._filterButtonContainer.style.display = e ? "" : "none";
    }
    get visible() {
      return this._filterButtonContainer.style.display !== "none";
    }
    applyStyles(e) {
      const t = this._toggleStyles;
      this._filterButtonContainer.style.border = "1px solid transparent", this._filterButtonContainer.style.borderRadius = "3px", this._filterButtonContainer.style.borderColor = e && t.inputActiveOptionBorder || "", this._filterButtonContainer.style.color = e && t.inputActiveOptionForeground || "inherit", this._filterButtonContainer.style.backgroundColor = e && t.inputActiveOptionBackground || "";
    }
    createFilters(e) {
      this._actionbar = this._register(new pm(e, {
        actionViewItemProvider: (t, n) => {
          if (t.id === this._filtersAction.id) return this.instantiationService.createInstance(Ewa, this.filters, t, n, this._register(new fA()));
        }
      })), this._actionbar.push(this._filtersAction, {
        icon: !0,
        label: !1
      });
    }
  },
  xnk = class extends g9t {
    constructor(e, t, n, i, r, s, o) {
      super(r, s, o), this.filters = e, this.contextMenuService = n, this.instantiationService = i, this._filterChecked = !1, this._register(MWt(t, this.inputBox)), this._findFilter = this._register(new WIm(e, n, i, o)), this.inputBox.paddingRight = (this.caseSensitive?.width() ?? 0) + (this.wholeWords?.width() ?? 0) + (this.regex?.width() ?? 0) + this._findFilter.width(), this.controls.appendChild(this._findFilter.container);
    }
    setEnabled(e) {
      super.setEnabled(e), e && !this._filterChecked ? this.regex?.enable() : this.regex?.disable();
    }
    updateFilterState(e) {
      this._filterChecked = e, this.regex && (this._filterChecked ? (this.regex.disable(), this.regex.domNode.tabIndex = -1, this.regex.domNode.classList.toggle("disabled", !0)) : (this.regex.enable(), this.regex.domNode.tabIndex = 0, this.regex.domNode.classList.toggle("disabled", !1))), this._findFilter.applyStyles(this._filterChecked);
    }
    getCellToolbarActions(e) {
      return dN(e.getActions({
        shouldForwardArgs: !0
      }), t => /^inline/.test(t));
    }
  },
  Iwa = class extends mR {
    constructor(e, t, n, i, r, s, o = new ELn(), a) {
      super(), this._contextViewService = e, this._configurationService = n, this.contextMenuService = i, this.instantiationService = r, this._state = o, this._notebookEditor = a, this._resizeOriginalWidth = fin, this._isVisible = !1, this._isReplaceVisible = !1, this.foundMatch = !1, this.cellSelectionDecorationIds = [], this.textSelectionDecorationIds = [], this._register(this._state);
      const c = this._configurationService.getValue(Kr.findFilters) ?? {
        markupSource: !0,
        markupPreview: !0,
        codeSource: !0,
        codeOutput: !0
      };
      this._filters = new $Im(c.markupSource, c.markupPreview, c.codeSource, c.codeOutput, {
        findScopeType: Pte.None
      }), this._state.change({
        filters: this._filters
      }, !1), this._filters.onDidChange(() => {
        this._state.change({
          filters: this._filters
        }, !1);
      }), this._domNode = document.createElement("div"), this._domNode.classList.add("simple-fr-find-part-wrapper"), this._register(It.runAndSubscribe(this._configurationService.onDidChangeConfiguration, p => {
        (!p || p.affectsConfiguration(Kr.globalToolbar)) && (this._notebookEditor.notebookOptions.getLayoutConfiguration().globalToolbar ? this._domNode.style.top = "26px" : this._domNode.style.top = "0px");
      })), this._register(this._state.onFindReplaceStateChange(p => this._onStateChanged(p))), this._scopedContextKeyService = t.createScoped(this._domNode);
      const l = ze(".find-replace-progress");
      this._progressBar = new vIe(l, p0e), this._domNode.appendChild(l);
      const u = t.getContextKeyValue("notebookType") === "interactive";
      this._toggleReplaceBtn = this._register(new iZ({
        label: _nk,
        className: "codicon toggle left",
        onTrigger: u ? () => {} : () => {
          this._isReplaceVisible = !this._isReplaceVisible, this._state.change({
            isReplaceRevealed: this._isReplaceVisible
          }, !1), this._updateReplaceViewDisplay();
        }
      }, s)), this._toggleReplaceBtn.setEnabled(!u), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible), this._domNode.appendChild(this._toggleReplaceBtn.domNode), this._innerFindDomNode = document.createElement("div"), this._innerFindDomNode.classList.add("simple-fr-find-part"), this._findInput = this._register(new xnk(this._filters, this._scopedContextKeyService, this.contextMenuService, this.instantiationService, null, this._contextViewService, {
        label: hnk,
        placeholder: pnk,
        validation: p => {
          if (p.length === 0 || !this._findInput.getRegex()) return null;
          try {
            return new RegExp(p), null;
          } catch (g) {
            return this.foundMatch = !1, this.updateButtons(this.foundMatch), {
              content: g.message
            };
          }
        },
        flexibleWidth: !0,
        showCommonFindToggles: !0,
        inputBoxStyles: uN,
        toggleStyles: C$
      })), this._updateHistoryDelayer = new bg(500), this.oninput(this._findInput.domNode, p => {
        this.foundMatch = this.onInputChanged(), this.updateButtons(this.foundMatch), this._delayedUpdateHistory();
      }), this._register(this._findInput.inputBox.onDidChange(() => {
        this._state.change({
          searchString: this._findInput.getValue()
        }, !0);
      })), this._findInput.setRegex(!!this._state.isRegex), this._findInput.setCaseSensitive(!!this._state.matchCase), this._findInput.setWholeWords(!!this._state.wholeWord), this._register(this._findInput.onDidOptionChange(() => {
        this._state.change({
          isRegex: this._findInput.getRegex(),
          wholeWord: this._findInput.getWholeWords(),
          matchCase: this._findInput.getCaseSensitive()
        }, !0);
      })), this._register(this._state.onFindReplaceStateChange(() => {
        this._findInput.setRegex(this._state.isRegex), this._findInput.setWholeWords(this._state.wholeWord), this._findInput.setCaseSensitive(this._state.matchCase), this._replaceInput.setPreserveCase(this._state.preserveCase);
      })), this._matchesCount = document.createElement("div"), this._matchesCount.className = "matchesCount", this._updateMatchesCount(), this.prevBtn = this._register(new iZ({
        label: mnk,
        icon: PHi,
        onTrigger: () => {
          this.find(!0);
        }
      }, s)), this.nextBtn = this._register(new iZ({
        label: gnk,
        icon: LHi,
        onTrigger: () => {
          this.find(!1);
        }
      }, s)), this.inSelectionToggle = this._register(new z3({
        icon: CXs,
        title: fnk,
        isChecked: !1,
        inputActiveOptionBackground: Ps(TYe),
        inputActiveOptionBorder: Ps(tft),
        inputActiveOptionForeground: Ps(nft)
      })), this.inSelectionToggle.domNode.style.display = "inline", this.inSelectionToggle.onChange(() => {
        if (this.inSelectionToggle.checked) {
          const g = this._notebookEditor.getSelections(),
            f = this._notebookEditor.getSelectionViewModels()[0].getSelections();
          g.length > 1 || g.some(v => v.end - v.start > 1) ? (this._filters.findScope = {
            findScopeType: Pte.Cells,
            selectedCellRanges: g
          }, this.setCellSelectionDecorations()) : f.length > 1 || f.some(v => v.endLineNumber - v.startLineNumber >= 1) ? (this._filters.findScope = {
            findScopeType: Pte.Text,
            selectedCellRanges: g,
            selectedTextRanges: f
          }, this.setTextSelectionDecorations(f, this._notebookEditor.getSelectionViewModels()[0])) : (this._filters.findScope = {
            findScopeType: Pte.Cells,
            selectedCellRanges: g
          }, this.setCellSelectionDecorations());
        } else this._filters.findScope = {
          findScopeType: Pte.None
        }, this.clearCellSelectionDecorations(), this.clearTextSelectionDecorations();
      });
      const h = this._register(new iZ({
        label: vnk,
        icon: f6e,
        onTrigger: () => {
          this.hide();
        }
      }, s));
      this._innerFindDomNode.appendChild(this._findInput.domNode), this._innerFindDomNode.appendChild(this._matchesCount), this._innerFindDomNode.appendChild(this.prevBtn.domNode), this._innerFindDomNode.appendChild(this.nextBtn.domNode), this._innerFindDomNode.appendChild(this.inSelectionToggle.domNode), this._innerFindDomNode.appendChild(h.domNode), this._domNode.appendChild(this._innerFindDomNode), this.onkeyup(this._innerFindDomNode, p => {
        if (p.equals(ve.Escape)) {
          this.hide(), p.preventDefault();
          return;
        }
      }), this._focusTracker = this._register(uw(this._domNode)), this._register(this._focusTracker.onDidFocus(this.onFocusTrackerFocus.bind(this))), this._register(this._focusTracker.onDidBlur(this.onFocusTrackerBlur.bind(this))), this._findInputFocusTracker = this._register(uw(this._findInput.domNode)), this._register(this._findInputFocusTracker.onDidFocus(this.onFindInputFocusTrackerFocus.bind(this))), this._register(this._findInputFocusTracker.onDidBlur(this.onFindInputFocusTrackerBlur.bind(this))), this._register(Yt(this._innerFindDomNode, "click", p => {
        p.stopPropagation();
      })), this._innerReplaceDomNode = document.createElement("div"), this._innerReplaceDomNode.classList.add("simple-fr-replace-part"), this._replaceInput = this._register(new NWt(null, void 0, {
        label: bnk,
        placeholder: ynk,
        history: new Set([]),
        inputBoxStyles: uN,
        toggleStyles: C$
      }, t, !1)), this._innerReplaceDomNode.appendChild(this._replaceInput.domNode), this._replaceInputFocusTracker = this._register(uw(this._replaceInput.domNode)), this._register(this._replaceInputFocusTracker.onDidFocus(this.onReplaceInputFocusTrackerFocus.bind(this))), this._register(this._replaceInputFocusTracker.onDidBlur(this.onReplaceInputFocusTrackerBlur.bind(this))), this._register(this._replaceInput.inputBox.onDidChange(() => {
        this._state.change({
          replaceString: this._replaceInput.getValue()
        }, !0);
      })), this._domNode.appendChild(this._innerReplaceDomNode), this._updateReplaceViewDisplay(), this._replaceBtn = this._register(new iZ({
        label: Snk,
        icon: TXs,
        onTrigger: () => {
          this.replaceOne();
        }
      }, s)), this._replaceAllBtn = this._register(new iZ({
        label: knk,
        icon: EXs,
        onTrigger: () => {
          this.replaceAll();
        }
      }, s)), this._innerReplaceDomNode.appendChild(this._replaceBtn.domNode), this._innerReplaceDomNode.appendChild(this._replaceAllBtn.domNode), this._resizeSash = this._register(new bve(this._domNode, {
        getVerticalSashLeft: () => 0
      }, {
        orientation: Ap.VERTICAL,
        size: 2
      })), this._register(this._resizeSash.onDidStart(() => {
        this._resizeOriginalWidth = this._getDomWidth();
      })), this._register(this._resizeSash.onDidChange(p => {
        let g = this._resizeOriginalWidth + p.startX - p.currentX;
        g < fin && (g = fin);
        const f = this._getMaxWidth();
        g > f && (g = f), this._domNode.style.width = `${g}px`, this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode)), this._findInput.inputBox.layout();
      })), this._register(this._resizeSash.onDidReset(() => {
        const p = this._getDomWidth();
        let g = fin;
        p <= fin && (g = this._getMaxWidth()), this._domNode.style.width = `${g}px`, this._isReplaceVisible && (this._replaceInput.width = $P(this._findInput.domNode)), this._findInput.inputBox.layout();
      }));
    }
    _getMaxWidth() {
      return this._notebookEditor.getLayoutInfo().width - 64;
    }
    _getDomWidth() {
      return $P(this._domNode) - HIm * 2;
    }
    getCellToolbarActions(e) {
      return dN(e.getActions({
        shouldForwardArgs: !0
      }), t => /^inline/.test(t));
    }
    get inputValue() {
      return this._findInput.getValue();
    }
    get replaceValue() {
      return this._replaceInput.getValue();
    }
    get replacePattern() {
      return this._state.isRegex ? y5u(this.replaceValue) : kLn.fromStaticValue(this.replaceValue);
    }
    get focusTracker() {
      return this._focusTracker;
    }
    get isVisible() {
      return this._isVisible;
    }
    _onStateChanged(e) {
      this._updateButtons(), this._updateMatchesCount();
    }
    _updateButtons() {
      this._findInput.setEnabled(this._isVisible), this._replaceInput.setEnabled(this._isVisible && this._isReplaceVisible);
      const e = this._state.searchString.length > 0;
      this._replaceBtn.setEnabled(this._isVisible && this._isReplaceVisible && e), this._replaceAllBtn.setEnabled(this._isVisible && this._isReplaceVisible && e), this._domNode.classList.toggle("replaceToggled", this._isReplaceVisible), this._toggleReplaceBtn.setExpanded(this._isReplaceVisible), this.foundMatch = this._state.matchesCount > 0, this.updateButtons(this.foundMatch);
    }
    setCellSelectionDecorations() {
      const e = [];
      this._notebookEditor.getSelectionViewModels().forEach(n => {
        e.push(n.handle);
      });
      const t = [];
      for (const n of e) t.push({
        handle: n,
        options: {
          className: "nb-multiCellHighlight",
          outputClassName: "nb-multiCellHighlight"
        }
      });
      this.cellSelectionDecorationIds = this._notebookEditor.deltaCellDecorations([], t);
    }
    clearCellSelectionDecorations() {
      this._notebookEditor.deltaCellDecorations(this.cellSelectionDecorationIds, []);
    }
    setTextSelectionDecorations(e, t) {
      this._notebookEditor.changeModelDecorations(n => {
        const i = [];
        for (const r of e) i.push({
          ownerId: t.handle,
          decorations: [{
            range: r,
            options: {
              description: "text search range for notebook search scope",
              isWholeLine: !0,
              className: "nb-findScope"
            }
          }]
        });
        this.textSelectionDecorationIds = n.deltaDecorations([], i);
      });
    }
    clearTextSelectionDecorations() {
      this._notebookEditor.changeModelDecorations(e => {
        e.deltaDecorations(this.textSelectionDecorationIds, []);
      });
    }
    _updateMatchesCount() {}
    dispose() {
      super.dispose(), this._domNode.remove();
    }
    getDomNode() {
      return this._domNode;
    }
    reveal(e) {
      if (e && this._findInput.setValue(e), this._isVisible) {
        this._findInput.select();
        return;
      }
      this._isVisible = !0, this.updateButtons(this.foundMatch), setTimeout(() => {
        this._domNode.classList.add("visible", "visible-transition"), this._domNode.setAttribute("aria-hidden", "false"), this._findInput.select();
      }, 0);
    }
    focus() {
      this._findInput.focus();
    }
    show(e, t) {
      e && this._findInput.setValue(e), this._isVisible = !0, setTimeout(() => {
        this._domNode.classList.add("visible", "visible-transition"), this._domNode.setAttribute("aria-hidden", "false"), (t?.focus ?? !0) && this.focus();
      }, 0);
    }
    showWithReplace(e, t) {
      e && this._findInput.setValue(e), t && this._replaceInput.setValue(t), this._isVisible = !0, this._isReplaceVisible = !0, this._state.change({
        isReplaceRevealed: this._isReplaceVisible
      }, !1), this._updateReplaceViewDisplay(), setTimeout(() => {
        this._domNode.classList.add("visible", "visible-transition"), this._domNode.setAttribute("aria-hidden", "false"), this._updateButtons(), this._replaceInput.focus();
      }, 0);
    }
    _updateReplaceViewDisplay() {
      this._isReplaceVisible ? this._innerReplaceDomNode.style.display = "flex" : this._innerReplaceDomNode.style.display = "none", this._replaceInput.width = $P(this._findInput.domNode);
    }
    hide() {
      this._isVisible && (this.inSelectionToggle.checked = !1, this._notebookEditor.deltaCellDecorations(this.cellSelectionDecorationIds, []), this._notebookEditor.changeModelDecorations(e => {
        e.deltaDecorations(this.textSelectionDecorationIds, []);
      }), this._domNode.classList.remove("visible-transition"), this._domNode.setAttribute("aria-hidden", "true"), setTimeout(() => {
        this._isVisible = !1, this.updateButtons(this.foundMatch), this._domNode.classList.remove("visible");
      }, 200));
    }
    _delayedUpdateHistory() {
      this._updateHistoryDelayer.trigger(this._updateHistory.bind(this));
    }
    _updateHistory() {
      this._findInput.inputBox.addToHistory();
    }
    _getRegexValue() {
      return this._findInput.getRegex();
    }
    _getWholeWordValue() {
      return this._findInput.getWholeWords();
    }
    _getCaseSensitiveValue() {
      return this._findInput.getCaseSensitive();
    }
    updateButtons(e) {
      const t = this.inputValue.length > 0;
      this.prevBtn.setEnabled(this._isVisible && t && e), this.nextBtn.setEnabled(this._isVisible && t && e);
    }
  };
Iwa = re([C(0, Mv), C(1, Tn), C(2, qt), C(3, Jo), C(4, wt), C(5, _a)], Iwa), yx((e, t) => {
  t.addRule(`
	.notebook-editor {
		--notebook-find-width: ${fin}px;
		--notebook-find-horizontal-padding: ${HIm}px;
	}
	`);
}), Kg();
var ZYn = "find-hide-transition",
  vin = "find-show-transition",
  xwa = 69,
  Awa = 200,
  JSe = class extends Ee {
    constructor(e, t) {
      super(), this.notebookEditor = e, this.instantiationService = t, this._widget = new zf(() => this._register(this.instantiationService.createInstance(Rwa, this.notebookEditor)));
    }
    get widget() {
      return this._widget.value;
    }
    show(e, t) {
      return this._widget.value.show(e, t);
    }
    hide() {
      this._widget.rawValue?.hide();
    }
    replace(e) {
      return this._widget.value.replace(e);
    }
  };
JSe.id = "workbench.notebook.find", JSe = re([C(1, wt)], JSe);