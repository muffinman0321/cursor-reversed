async function KQc(t, e, n, i, r) {
  const s = t.get(Vr),
    o = t.get(bb),
    a = t.get(kr),
    l = t.get(sr),
    c = t.get(fi).getValue().search,
    u = c.mode;
  let d;
  if (e) d = iut(i, t.get(pp), t.get(mr), t.get(wa), t.get(xR));else {
    const p = PQe(o);
    if (!p) return;
    d = ukI(p.getControl(), r, c);
  }
  const h = s.resolveAll(d.map(p => ({
    resource: p
  }))).then(p => {
    const f = [];
    return p.forEach(g => {
      g.success && g.stat && f.push(g.stat.isDirectory ? g.stat.resource : Dc(g.stat.resource));
    }), mzk(f, a);
  });
  if (u === "view") {
    const p = await zQc(o, !0);
    d && d.length && p && (n ? p.searchInFolders(await h) : p.searchOutsideOfFolders(await h));
    return;
  } else return n ? l.executeCommand(zQs, {
    filesToInclude: (await h).join(", "),
    showIncludesExcludes: !0,
    location: u === "newEditor" ? "new" : "reuse"
  }) : l.executeCommand(zQs, {
    filesToExclude: (await h).join(", "),
    showIncludesExcludes: !0,
    location: u === "newEditor" ? "new" : "reuse"
  });
}
function ukI(t, e, n) {
  return qSI(t, e, n).map(i => l3t(i) ? null : i.resource).filter(i => i !== null);
}
var mLb = "glass.openWorkspaceSearch";
async function fLb(t, e = {}) {
  if (us.getCommand(mLb)) return t.get(sr).executeCommand(mLb, e);
  const n = t.get(fi).getValue().search,
    i = t.get(bb),
    r = t.get(sr),
    s = okI(t.get(mr).activeTextEditorControl),
    o = {};
  if (Object.keys(e).length !== 0) {
    const l = t.get(rme),
      c = t.get(hI),
      u = t.get(kr),
      d = c.getLastActiveWorkspaceRoot(),
      h = d?.scheme === Mt.file || d?.scheme === Mt.vscodeRemote ? d : void 0,
      p = h ? u.getWorkspaceFolder(h) ?? void 0 : void 0;
    for (const f of Object.entries(e)) {
      const g = f[0],
        _ = f[1];
      _ !== void 0 && (o[g] = typeof _ == "string" ? await l.resolveAsync(p, _) : _);
    }
  }
  const a = n.mode;
  if (a === "view") zQc(i, !0).then(l => {
    if (l) {
      l.searchAndReplaceWidget.toggleReplace(typeof o.replace == "string");
      const u = akI(l, o, s);
      l.setSearchParameters(o), typeof o.showIncludesExcludes == "boolean" && l.toggleQueryDetails(!1, o.showIncludesExcludes), l.searchAndReplaceWidget.focus(void 0, u, u);
    }
  });else {
    const l = c => ({
      location: a === "newEditor" ? "new" : "reuse",
      query: c.query,
      filesToInclude: c.filesToInclude,
      filesToExclude: c.filesToExclude,
      matchWholeWord: c.matchWholeWord,
      isCaseSensitive: c.isCaseSensitive,
      isRegexp: c.isRegex,
      useExcludeSettingsAndIgnoreFiles: c.useExcludeSettingsAndIgnoreFiles,
      onlyOpenEditors: c.onlyOpenEditors,
      showIncludesExcludes: !!(c.filesToExclude || c.filesToExclude || !c.useExcludeSettingsAndIgnoreFiles)
    });
    r.executeCommand(zQs, l(o));
  }
}
xv(), jG(), PX(), ex(), E(), qn(), _Jt(), wg(), Vi(), ex(), jl(), ur(), nu(), qt(), M_(), Ve(), f1(), E(), Ve(), M_(), kt(), xv(), PX(), E(), Eo(), Lt(), ur(), _d();
async function dkI(t, e, n) {
  const i = t.get(fi),
    r = t.get(ud),
    s = e.split(/\r?\n/);
  if (s.length === 1) return !0;
  function o(p) {
    return Zo(p) && (p === "auto" || p === "always" || p === "never") ? p : typeof p == "boolean" ? p ? "auto" : "never" : "auto";
  }
  const a = o(i.getValue("terminal.integrated.enableMultiLinePasteWarning"));
  if (a === "never") return !0;
  if (a === "auto") {
    if (n) return !0;
    const p = e.split(/\r?\n/);
    if (p.length === 2 && p[1].trim().length === 0) return !0;
  }
  const l = 3,
    c = 30;
  let u = D(10686, null);
  for (let p = 0; p < Math.min(s.length, l); p++) {
    const f = s[p],
      g = f.length > c ? `${f.slice(0, c)}\u2026` : f;
    u += `
${g}`;
  }
  s.length > l && (u += `
\u2026`);
  const {
    result: d,
    checkboxChecked: h
  } = await r.prompt({
    message: D(10687, null, s.length),
    detail: u,
    type: "warning",
    buttons: [{
      label: D(10688, null),
      run: () => ({
        confirmed: !0,
        singleLine: !1
      })
    }, {
      label: D(10689, null),
      run: () => ({
        confirmed: !0,
        singleLine: !0
      })
    }],
    cancelButton: !0,
    checkbox: {
      label: D(10690, null)
    }
  });
  return d ? (d.confirmed && h && (await i.updateValue("terminal.integrated.enableMultiLinePasteWarning", "never")), d.singleLine ? {
    modifiedText: e.replace(/\r?\n/g, "")
  } : d.confirmed) : !1;
}
qt(), Eyt(), ur(), Ri(), Gs(), jG(), Lt(), Vi(), ex(), Oa(), cye(), Eo();
var MQe = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this._ctx = t, this._clipboardService = e, this._configurationService = n, this._instantiationService = i, this._notificationService = r, this._terminalConfigurationService = s, this._overrideCopySelection = void 0, this._onWillPaste = this._register(new Ze()), this.onWillPaste = this._onWillPaste.event, this._onDidPaste = this._register(new Ze()), this.onDidPaste = this._onDidPaste.event;
  }
  static get(t) {
    return t.getContribution(MQe.ID);
  }
  xtermReady(t) {
    this._xterm = t, this._register(t.onDidRequestCopyAsHtml(e => this.copySelection(!0, e.command))), this._register(t.raw.onSelectionChange(async () => {
      if (this._configurationService.getValue("terminal.integrated.copyOnSelection")) {
        if (this._overrideCopySelection === !1) return;
        this._ctx.instance.hasSelection() && (await this.copySelection());
      }
    }));
  }
  async copySelection(t, e) {
    this._xterm?.copySelection(t, e);
  }
  async paste() {
    await this._paste(await this._clipboardService.readText());
  }
  async pasteSelection() {
    await this._paste(await this._clipboardService.readText("selection"));
  }
  async _paste(t) {
    if (!this._xterm) return;
    let e = t;
    const n = await this._instantiationService.invokeFunction(dkI, e, this._xterm?.raw.modes.bracketedPasteMode);
    n && (typeof n == "object" && (e = n.modifiedText), this._ctx.instance.focus(), this._onWillPaste.fire(e), this._xterm.raw.paste(e), this._onDidPaste.fire(e));
  }
  async handleMouseEvent(t) {
    switch (t.button) {
      case 1:
        {
          if (this._terminalConfigurationService.config.middleClickBehavior === "paste") return this.paste(), {
            handled: !0
          };
          break;
        }
      case 2:
        {
          if (t.shiftKey) return;
          const e = this._terminalConfigurationService.config.rightClickBehavior;
          return e !== "copyPaste" && e !== "paste" ? void 0 : (e === "copyPaste" && this._ctx.instance.hasSelection() ? (await this.copySelection(), this._ctx.instance.clearSelection()) : jte.clipboard.readText ? this.paste() : this._notificationService.info(`This browser doesn't support the clipboard.readText API needed to trigger a paste, try ${vr ? "\u2318" : "Ctrl"}+V instead.`), vr && setTimeout(() => this._ctx.instance.clearSelection(), 0), {
            handled: !0
          });
        }
    }
  }
  overrideCopyOnSelection(t) {
    if (this._overrideCopySelection !== void 0) throw new Error("Cannot set a copy on selection override multiple times");
    return this._overrideCopySelection = t, On(() => this._overrideCopySelection = void 0);
  }
};
MQe.ID = "terminal.clipboard", MQe = Ae([F(1, Wf), F(2, fi), F(3, _n), F(4, $r), F(5, IJ)], MQe), RX(MQe.ID, MQe, !1);
var rNt = ft.or(is.processSupported, is.terminalHasBeenCreated);
ER({
  id: "workbench.action.terminal.copyLastCommand",
  title: xt(10678, "Copy Last Command"),
  precondition: rNt,
  run: async (t, e, n) => {
    const i = n.get(Wf),
      r = t.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    s.command && (await i.writeText(s.command));
  }
}), ER({
  id: "workbench.action.terminal.copyLastCommandOutput",
  title: xt(10679, "Copy Last Command Output"),
  precondition: rNt,
  run: async (t, e, n) => {
    const i = n.get(Wf),
      r = t.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    if (!s?.hasOutput()) return;
    const o = s.getOutput();
    Zo(o) && (await i.writeText(o));
  }
}), ER({
  id: "workbench.action.terminal.copyLastCommandAndLastCommandOutput",
  title: xt(10680, "Copy Last Command and Output"),
  precondition: rNt,
  run: async (t, e, n) => {
    const i = n.get(Wf),
      r = t.capabilities.get(2)?.commands;
    if (!r || r.length === 0) return;
    const s = r[r.length - 1];
    if (!s?.hasOutput()) return;
    const o = s.getOutput();
    Zo(o) && (await i.writeText(`${s.command !== "" ? s.command + `
` : ""}${o}`));
  }
}), jte.clipboard.writeText && (UV({
  id: "workbench.action.terminal.copySelection",
  title: xt(10681, "Copy Selection"),
  precondition: ft.or(is.textSelectedInFocused, ft.and(rNt, is.textSelected)),
  keybinding: [{
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyC,
    mac: {
      primary: dt.CtrlCmd | Xe.KeyC
    },
    weight: 200,
    when: ft.or(ft.and(is.textSelected, is.focus), is.textSelectedInFocused)
  }],
  run: t => t.copySelection()
}), UV({
  id: "workbench.action.terminal.copyAndClearSelection",
  title: xt(10682, "Copy and Clear Selection"),
  precondition: ft.or(is.textSelectedInFocused, ft.and(rNt, is.textSelected)),
  keybinding: [{
    win: {
      primary: dt.CtrlCmd | Xe.KeyC
    },
    weight: 200,
    when: ft.or(ft.and(is.textSelected, is.focus), is.textSelectedInFocused)
  }],
  run: async t => {
    await t.copySelection(), t.clearSelection();
  }
}), UV({
  id: "workbench.action.terminal.copySelectionAsHtml",
  title: xt(10683, "Copy Selection as HTML"),
  f1: !0,
  category: jg.actionCategory,
  precondition: ft.or(is.textSelectedInFocused, ft.and(rNt, is.textSelected)),
  run: t => t.copySelection(!0)
})), jte.clipboard.readText && ER({
  id: "workbench.action.terminal.paste",
  title: xt(10684, "Paste into Active Terminal"),
  precondition: rNt,
  keybinding: [{
    primary: dt.CtrlCmd | Xe.KeyV,
    win: {
      primary: dt.CtrlCmd | Xe.KeyV,
      secondary: [dt.CtrlCmd | dt.Shift | Xe.KeyV]
    },
    linux: {
      primary: dt.CtrlCmd | dt.Shift | Xe.KeyV
    },
    weight: 200,
    when: is.focus
  }],
  run: t => MQe.get(t)?.paste()
}), jte.clipboard.readText && n_ && ER({
  id: "workbench.action.terminal.pasteSelection",
  title: xt(10685, "Paste Selection into Active Terminal"),
  precondition: rNt,
  keybinding: [{
    linux: {
      primary: dt.Shift | Xe.Insert
    },
    weight: 200,
    when: is.focus
  }],
  run: t => MQe.get(t)?.pasteSelection()
}), l2();
var hkI = 419,
  YQc = class extends CRt {
    constructor(t, e, n, i, r, s, o, a, l) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: !0,
        showResultCount: !0,
        initialWidth: hkI,
        enableSash: !0,
        appendCaseSensitiveActionId: "workbench.action.terminal.toggleFindCaseSensitive",
        appendRegexActionId: "workbench.action.terminal.toggleFindRegex",
        appendWholeWordsActionId: "workbench.action.terminal.toggleFindWholeWord",
        previousMatchActionId: "workbench.action.terminal.findPrevious",
        nextMatchActionId: "workbench.action.terminal.findNext",
        closeWidgetActionId: "workbench.action.terminal.hideFind",
        type: "Terminal",
        matchesLimit: 2e4
      }, s, i, o, a), this._instance = t, this._overrideCopyOnSelectionDisposable = this._register(new ei()), this._selectionDisposable = this._register(new ei()), this._register(this.state.onFindReplaceStateChange(() => {
        this.show();
      })), this._findInputFocused = is.findInputFocus.bindTo(i), this._findWidgetFocused = is.findFocus.bindTo(i), this._findWidgetVisible = is.findVisible.bindTo(i);
      const c = this.getDomNode().firstChild;
      c && (this._register(si(c, "mousedown", d => {
        d.stopPropagation();
      })), this._register(si(c, "contextmenu", d => {
        d.stopPropagation();
      })));
      const u = this.getFindInputDomNode();
      this._register(si(u, "contextmenu", d => {
        const h = Qr(u),
          p = new rT(h, d),
          f = OSb(e);
        r.showContextMenu({
          getAnchor: () => p,
          getActions: () => f,
          getActionsContext: () => d.target
        }), d.stopPropagation();
      })), this._register(l.onDidColorThemeChange(() => {
        this.isVisible() && this.find(!0, !0);
      })), this._register(n.onDidChangeConfiguration(d => {
        d.affectsConfiguration("workbench.colorCustomizations") && this.isVisible() && this.find(!0, !0);
      })), this.updateResultCount();
    }
    find(t, e) {
      const n = this._instance.xterm;
      n && (t ? this._findPreviousWithEvent(n, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue(),
        incremental: e
      }) : this._findNextWithEvent(n, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      }));
    }
    reveal() {
      const e = (this._instance.hasSelection() && !this._instance.selection.includes(`
`) ? this._instance.selection : void 0) ?? this.inputValue,
        n = this._instance.xterm;
      n && e && e !== "" && this._findPreviousWithEvent(n, e, {
        incremental: !0,
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      }).then(i => {
        this.updateButtons(i);
      }), this.updateButtons(!1), super.reveal(e), this._findWidgetVisible.set(!0);
    }
    show() {
      const t = this._instance.hasSelection() && !this._instance.selection.includes(`
`) ? this._instance.selection : void 0;
      super.show(t), this._findWidgetVisible.set(!0);
    }
    hide() {
      super.hide(), this._overrideCopyOnSelectionDisposable.clear(), this._findWidgetVisible.reset(), this._instance.focus(!0), this._instance.xterm?.clearSearchDecorations();
    }
    async _getResultCount() {
      return this._instance.xterm?.findResult;
    }
    _onInputChanged() {
      const t = this._instance.xterm;
      return t && this._findPreviousWithEvent(t, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue(),
        incremental: !0
      }).then(e => {
        this.updateButtons(e);
      }), !1;
    }
    _onFocusTrackerFocus() {
      "overrideCopyOnSelection" in this._instance && (this._overrideCopyOnSelectionDisposable.value = MQe.get(this._instance)?.overrideCopyOnSelection(!1)), this._findWidgetFocused.set(!0);
    }
    _onFocusTrackerBlur() {
      this._overrideCopyOnSelectionDisposable.clear(), this._instance.xterm?.clearActiveSearchDecoration(), this._findWidgetFocused.reset();
    }
    _onFindInputFocusTrackerFocus() {
      this._findInputFocused.set(!0);
    }
    _onFindInputFocusTrackerBlur() {
      this._findInputFocused.reset();
    }
    findFirst() {
      const t = this._instance;
      t.hasSelection() && t.clearSelection();
      const e = t.xterm;
      e && this._findPreviousWithEvent(e, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      });
    }
    _registerSelectionChangeListener(t) {
      this._selectionDisposable.value = sn.once(t.onDidChangeSelection)(() => t.clearActiveSearchDecoration());
    }
    async _findNextWithEvent(t, e, n) {
      const i = await t.findNext(e, n);
      return this._registerSelectionChangeListener(t), i;
    }
    async _findPreviousWithEvent(t, e, n) {
      const i = await t.findPrevious(e, n);
      return this._registerSelectionChangeListener(t), i;
    }
  };
YQc = Ae([F(1, Wf), F(2, fi), F(3, Dr), F(4, Og), F(5, XN), F(6, iv), F(7, Nl), F(8, Ul)], YQc), E(), Ve(), Lt(), ex(), ds();
var pkI = class {
    constructor() {
      this.priority = 105, this.name = "terminal-find", this.type = "help", this.when = is.findFocus;
    }
    getProvider(t) {
      const e = t.get(sr);
      return new mkI(e);
    }
  },
  mkI = class extends at {
    constructor(t) {
      super(), this._commandService = t, this.id = "terminal-find-help", this.verbositySettingKey = "accessibility.verbosity.find", this.options = {
        type: "help"
      };
    }
    onClose() {
      setTimeout(() => {
        this._commandService.executeCommand("workbench.action.terminal.focusFind");
      }, 200);
    }
    provideContent() {
      const t = [];
      return t.push(D(10723, null)), t.push(D(10724, null)), t.push(""), t.push(D(10725, null)), t.push(D(10726, null)), t.push(""), t.push(D(10727, null)), t.push(D(10728, null)), t.push(""), t.push(D(10729, null)), t.push(D(10730, null)), t.push(D(10731, null)), t.push(D(10732, null)), t.push(D(10733, null)), t.push(""), t.push(D(10734, null)), t.push(D(10735, null)), t.push(D(10736, null)), t.push(D(10737, null)), t.push(""), t.push(D(10738, null)), t.push(""), t.push(D(10739, null)), t.push(D(10740, null)), t.push(D(10741, null)), t.push(""), t.push(D(10742, null)), t.push(""), t.push(D(10743, null)), t.push(D(10744, null)), t.push(D(10745, null)), t.push(D(10746, null)), t.push(""), t.push(D(10747, null, "<keybinding:workbench.action.openSettings>")), t.push(D(10748, null)), t.push(D(10749, null)), t.push(""), t.push(D(10750, null)), t.push(D(10751, null)), t.join(`
`);
    }
  },
  L7 = class extends at {
    static get(t) {
      return t.getContribution(L7.ID);
    }
    get findWidget() {
      return this._findWidget.value;
    }
    constructor(t, e, n) {
      super(), this._findWidget = new A1(() => {
        const i = e.createInstance(YQc, t.instance);
        if (i.focusTracker.onDidFocus(() => {
          L7.activeFindWidget = this, t.instance.forceScrollbarVisibility(), tfl(t.instance) || n.setActiveInstance(t.instance);
        }), i.focusTracker.onDidBlur(() => {
          L7.activeFindWidget = void 0, t.instance.resetScrollbarVisibility();
        }), !t.instance.domElement) throw new Error("FindWidget expected terminal DOM to be initialized");
        return t.instance.domElement?.appendChild(i.getDomNode()), this._lastLayoutDimensions && i.layout(this._lastLayoutDimensions.width), i;
      });
    }
    layout(t, e) {
      this._lastLayoutDimensions = e, this._findWidget.rawValue?.layout(e.width);
    }
    xtermReady(t) {
      this._register(t.onDidChangeFindResults(() => this._findWidget.rawValue?.updateResultCount()));
    }
    dispose() {
      L7.activeFindWidget === this && (L7.activeFindWidget = void 0), super.dispose(), this._findWidget.rawValue?.dispose();
    }
  };
L7.ID = "terminal.find", L7 = Ae([F(1, _n), F(2, uy)], L7), RX(L7.ID, L7, !0), UV({
  id: "workbench.action.terminal.focusFind",
  title: xt(10715, "Focus Find"),
  keybinding: {
    primary: dt.CtrlCmd | Xe.KeyF,
    when: ft.or(is.findFocus, is.focusInAny),
    weight: 200
  },
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    (L7.activeFindWidget || L7.get(n))?.findWidget.reveal();
  }
}), UV({
  id: "workbench.action.terminal.hideFind",
  title: xt(10716, "Hide Find"),
  keybinding: {
    primary: Xe.Escape,
    secondary: [dt.Shift | Xe.Escape],
    when: ft.and(is.focusInAny, is.findVisible),
    weight: 200
  },
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    (L7.activeFindWidget || L7.get(n))?.findWidget.hide();
  }
}), UV({
  id: "workbench.action.terminal.toggleFindRegex",
  title: xt(10717, "Toggle Find Using Regex"),
  keybinding: {
    primary: dt.Alt | Xe.KeyR,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyR
    },
    when: is.findVisible,
    weight: 200
  },
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    const r = (L7.activeFindWidget || L7.get(n))?.findWidget.state;
    r?.change({
      isRegex: !r.isRegex
    }, !1);
  }
}), UV({
  id: "workbench.action.terminal.toggleFindWholeWord",
  title: xt(10718, "Toggle Find Using Whole Word"),
  keybinding: {
    primary: dt.Alt | Xe.KeyW,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyW
    },
    when: is.findVisible,
    weight: 200
  },
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    const r = (L7.activeFindWidget || L7.get(n))?.findWidget.state;
    r?.change({
      wholeWord: !r.wholeWord
    }, !1);
  }
}), UV({
  id: "workbench.action.terminal.toggleFindCaseSensitive",
  title: xt(10719, "Toggle Find Using Case Sensitive"),
  keybinding: {
    primary: dt.Alt | Xe.KeyC,
    mac: {
      primary: dt.CtrlCmd | dt.Alt | Xe.KeyC
    },
    when: is.findVisible,
    weight: 200
  },
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    const r = (L7.activeFindWidget || L7.get(n))?.findWidget.state;
    r?.change({
      matchCase: !r.matchCase
    }, !1);
  }
}), UV({
  id: "workbench.action.terminal.findNext",
  title: xt(10720, "Find Next"),
  keybinding: [{
    primary: Xe.F3,
    mac: {
      primary: dt.CtrlCmd | Xe.KeyG,
      secondary: [Xe.F3]
    },
    when: ft.or(is.focusInAny, is.findFocus),
    weight: 200
  }, {
    primary: dt.Shift | Xe.Enter,
    when: is.findInputFocus,
    weight: 200
  }],
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    const r = (L7.activeFindWidget || L7.get(n))?.findWidget;
    r && (r.show(), r.find(!1));
  }
}), UV({
  id: "workbench.action.terminal.findPrevious",
  title: xt(10721, "Find Previous"),
  keybinding: [{
    primary: dt.Shift | Xe.F3,
    mac: {
      primary: dt.CtrlCmd | dt.Shift | Xe.KeyG,
      secondary: [dt.Shift | Xe.F3]
    },
    when: ft.or(is.focusInAny, is.findFocus),
    weight: 200
  }, {
    primary: Xe.Enter,
    when: is.findInputFocus,
    weight: 200
  }],
  precondition: ft.or(is.processSupported, is.terminalHasBeenCreated),
  run: (t, e, n) => {
    const r = (L7.activeFindWidget || L7.get(n))?.findWidget;
    r && (r.show(), r.find(!0));
  }
}), ER({
  id: "workbench.action.terminal.searchWorkspace",
  title: xt(10722, "Search Workspace"),
  keybinding: [{
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyF,
    when: ft.and(is.processSupported, is.focus, is.textSelected),
    weight: 250
  }],
  run: (t, e, n) => fLb(n, {
    query: t.selection
  })
}), h8e.register(new pkI()), E(), qn(), Ve(), Lt(), ur(), Ip(), iB(), L2(), PX(), SGf(), RDi();
var o$n = class extends at {
  constructor(t, e) {
    super(), this._ctx = t, this._configurationService = e, this._activeCommandGuide = this._register(new ei());
  }
  static get(t) {
    return t.getContribution(o$n.ID);
  }
  xtermOpen(t) {
    this._xterm = t, this._refreshActivatedState(), this._register(this._configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("terminal.integrated.shellIntegration.showCommandGuide") && this._refreshActivatedState();
    }));
  }
  _refreshActivatedState() {
    const t = this._xterm;
    if (!t) return;
    const e = this._configurationService.getValue(bGf).showCommandGuide;
    if (!!this._activeCommandGuide.value !== e) if (!e) this._activeCommandGuide.clear();else {
      const n = t.raw.element.querySelector(".xterm-screen"),
        i = t.raw.element.querySelector(".xterm-viewport");
      this._activeCommandGuide.value = bS(si(n, "mousemove", r => this._tryShowHighlight(n, t, r)), si(i, "mousemove", r => this._tryShowHighlight(n, t, r)), si(t.raw.element, "mouseleave", () => t.markTracker.showCommandGuide(void 0)), t.raw.onData(() => t.markTracker.showCommandGuide(void 0)), On(() => t.markTracker.showCommandGuide(void 0)));
    }
  }
  _tryShowHighlight(t, e, n) {
    const i = t.getBoundingClientRect();
    if (!i) return;
    const r = Math.floor((n.clientY - i.top) / (i.height / e.raw.rows)),
      s = this._ctx.instance.capabilities.get(2)?.getCommandForLine(e.raw.buffer.active.viewportY + r);
    s && wct(s) ? e.markTracker.showCommandGuide(s) : e.markTracker.showCommandGuide(void 0);
  }
};
o$n.ID = "terminal.commandGuide", o$n = Ae([F(1, fi)], o$n), RX(o$n.ID, o$n, !1);
var RqR = bn("terminalCommandGuide.foreground", {
  dark: lu(h_n, 1),
  light: lu(h_n, 1),
  hcDark: k9e,
  hcLight: k9e
}, D(10691, null));
E(), Oa(), Ve(), Yi(), Lt(), Cy(), ss(), Vi(), kt(), UC(), ug(), xze(), jG(), PX(), wR(), ex(), E(), Ve(), hu(), Yi(), Gl(), Ri(), mY(), Eo(), Sn(), ur(), fs(), kt(), er(), If();
var XQc = void 0;
function QQc(t) {
  return XQc || (XQc = t.get(_n).createInstance(KQs, "dirs")), XQc;
}
var ZQc = void 0;
function VQs(t) {
  return ZQc || (ZQc = t.get(_n).createInstance(KQs, "commands")), ZQc;
}
var KQs = class extends at {
  constructor(t, e, n) {
    super(), this._storageDataKey = t, this._configurationService = e, this._storageService = n, this._timestamp = 0, this._isReady = !1, this._isStale = !0, this._entries = new Mv(this._getHistoryLimit()), this._register(this._configurationService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("terminal.integrated.shellIntegration.history") && (this._entries.limit = this._getHistoryLimit());
    })), this._register(this._storageService.onDidChangeValue(-1, this._getTimestampStorageKey(), this._store)(() => {
      this._isStale || (this._isStale = this._storageService.getNumber(this._getTimestampStorageKey(), -1, 0) !== this._timestamp);
    }));
  }
  get entries() {
    return this._ensureUpToDate(), this._entries.entries();
  }
  add(t, e) {
    this._ensureUpToDate(), this._entries.set(t, e), this._saveState();
  }
  remove(t) {
    this._ensureUpToDate(), this._entries.delete(t), this._saveState();
  }
  clear() {
    this._ensureUpToDate(), this._entries.clear(), this._saveState();
  }
  _ensureUpToDate() {
    this._isReady || (this._loadState(), this._isReady = !0), this._isStale && (this._entries.clear(), this._loadState(), this._isStale = !1);
  }
  _loadState() {
    this._timestamp = this._storageService.getNumber(this._getTimestampStorageKey(), -1, 0);
    const t = this._loadPersistedState();
    if (t) for (const e of t.entries) this._entries.set(e.key, e.value);
  }
  _loadPersistedState() {
    const t = this._storageService.get(this._getEntriesStorageKey(), -1);
    if (t === void 0 || t.length === 0) return;
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      return;
    }
    return e;
  }
  _saveState() {
    const t = {
      entries: []
    };
    this._entries.forEach((e, n) => t.entries.push({
      key: n,
      value: e
    })), this._storageService.store(this._getEntriesStorageKey(), JSON.stringify(t), -1, 1), this._timestamp = Date.now(), this._storageService.store(this._getTimestampStorageKey(), this._timestamp, -1, 1);
  }
  _getHistoryLimit() {
    const t = this._configurationService.getValue("terminal.integrated.shellIntegration.history");
    return ZR(t) ? t : 100;
  }
  _getTimestampStorageKey() {
    return `terminal.history.timestamp.${this._storageDataKey}`;
  }
  _getEntriesStorageKey() {
    return `terminal.history.entries.${this._storageDataKey}`;
  }
};
KQs = Ae([F(1, fi), F(2, yi)], KQs);
var YQs = new Map();
async function fkI(t, e) {
  const n = YQs.get(e);
  if (n === null) return;
  if (n !== void 0) return n;
  let i;
  switch (e) {
    case "bash":
      i = await vkI(t);
      break;
    case "pwsh":
      i = await ykI(t);
      break;
    case "zsh":
      i = await _kI(t);
      break;
    case "fish":
      i = await SkI(t);
      break;
    case "python":
      i = await bkI(t);
      break;
    default:
      return;
  }
  if (i === void 0) {
    YQs.set(e, null);
    return;
  }
  return YQs.set(e, i), i;
}
function gkI() {
  YQs.clear();
}
async function vkI(t) {
  const e = t.get(Vr),
    n = t.get(Fh),
    i = await n.getEnvironment();
  if (i?.os === Ju.Windows || !i && La) return;
  const r = "~/.bash_history",
    s = i?.userHome?.fsPath ?? dD.HOME,
    o = await TXi(s, ".bash_history", !1, e, n);
  if (o === void 0) return;
  const a = o.content.split(`
`),
    l = new Set();
  let c, u, d;
  for (let h = 0; h < a.length; h++) {
    c = a[h], u === void 0 ? u = c : u += `
${c}`;
    for (let p = 0; p < c.length; p++) d ? c[p] === d && (d = void 0) : c[p].match(/['"]/) && (d = c[p]);
    d === void 0 && (u.length > 0 && l.add(u.trim()), u = void 0);
  }
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(l.values())
  };
}
async function _kI(t) {
  const e = t.get(Vr),
    n = t.get(Fh),
    i = await n.getEnvironment();
  if (i?.os === Ju.Windows || !i && La) return;
  const r = "~/.zsh_history",
    s = i?.userHome?.fsPath ?? dD.HOME,
    o = await TXi(s, ".zsh_history", !1, e, n);
  if (o === void 0) return;
  const a = /^:\s\d+:\d+;/.test(o.content),
    l = o.content.split(a ? /\:\s\d+\:\d+;/ : /(?<!\\)\n/),
    c = new Set();
  for (let u = 0; u < l.length; u++) {
    const d = l[u].replace(/\\\n/g, `
`).trim();
    d.length > 0 && c.add(d);
  }
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(c.values())
  };
}
async function bkI(t) {
  const e = t.get(Vr),
    n = t.get(Fh),
    i = await n.getEnvironment(),
    r = "~/.python_history",
    s = i?.userHome?.fsPath ?? dD.HOME,
    o = await TXi(s, ".python_history", !1, e, n);
  if (o === void 0) return;
  const a = CkI(o.content.split(`
`));
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(a.values())
  };
}
async function ykI(t) {
  const e = t.get(Vr),
    n = t.get(Fh);
  let i, r;
  const s = await n.getEnvironment(),
    o = s?.os === Ju.Windows || !s && La;
  let a;
  o ? (i = dD.APPDATA, r = "Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt", a = "$APPDATA\\Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt") : (i = s?.userHome?.fsPath ?? dD.HOME, r = ".local/share/powershell/PSReadline/ConsoleHost_history.txt", a = `~/${r}`);
  const l = await TXi(i, r, o, e, n);
  if (l === void 0) return;
  const c = l.content.split(`
`),
    u = new Set();
  let d, h, p;
  for (let f = 0; f < c.length; f++) {
    if (d = c[f], h === void 0 ? h = d : h += `
${d}`, !d.endsWith("`")) {
      const g = h.trim();
      g.length > 0 && u.add(g), h = void 0;
      continue;
    }
    for (let g = 0; g < d.length; g++) p ? d[g] === p && (p = void 0) : d[g].match(/`/) && (p = d[g]);
    if (p) h = h.replace(/`$/, ""), p = void 0;else {
      const g = h.trim();
      g.length > 0 && u.add(g), h = void 0;
    }
  }
  return {
    sourceLabel: a,
    sourceResource: l.resource,
    commands: Array.from(u.values())
  };
}
async function SkI(t) {
  const e = t.get(Vr),
    n = t.get(Fh),
    i = await n.getEnvironment();
  if (i?.os === Ju.Windows || !i && La) return;
  const r = dD.XDG_DATA_HOME;
  let s, o, a;
  r ? (a = "$XDG_DATA_HOME/fish/fish_history", s = dD.XDG_DATA_HOME, o = "fish/fish_history") : (a = "~/.local/share/fish/fish_history", s = i?.userHome?.fsPath ?? dD.HOME, o = ".local/share/fish/fish_history");
  const l = await TXi(s, o, !1, e, n);
  if (l === void 0) return;
  const c = new Set(),
    u = l.content.split(`
`).filter(d => d.startsWith("- cmd:")).map(d => d.substring(6).trimStart());
  for (let d = 0; d < u.length; d++) {
    const h = kkI(u[d]).trim();
    h.length > 0 && c.add(h);
  }
  return {
    sourceLabel: a,
    sourceResource: l.resource,
    commands: Array.from(c.values())
  };
}
function kkI(t) {
  return wkI(/(^|[^\\])((?:\\\\)*)(\\n)/g, t, `$1$2
`);
}
function wkI(t, e, n) {
  let i,
    r = e;
  for (;;) if (i = r, r = r.replace(t, n), r === i) return r;
}
async function TXi(t, e, n, i, r) {
  if (!t) return;
  const s = r.getConnection(),
    o = !!s?.remoteAuthority,
    a = st.from({
      scheme: o ? Mt.vscodeRemote : Mt.file,
      authority: o ? s.remoteAuthority : void 0,
      path: st.file(MT(t, e)).path
    });
  let l;
  try {
    l = await i.readFile(a);
  } catch (c) {
    if (c instanceof vA && c.fileOperationResult === 1) return;
    throw c;
  }
  if (l !== void 0) return {
    resource: a,
    content: l.value.toString()
  };
}
function CkI(t) {
  const e = new Set();
  for (let n = 0; n < t.length; n++) {
    const i = t[n].trim();
    i.length > 0 && e.add(i);
  }
  return e;
}
E(), N6e(), Ri(), Ep(), Pm(), Lt(), kt(), Gu(), IDi(), Ip(), na(), kDi(), cye(), Sn(), xY(), $o(), E(), vs(), Lt(), na(), Ve();
var gLb = ni.asClassName(yt.pin),
  JQc = ni.asClassName(yt.pinned),
  vLb = [gLb, JQc];
function _Lb(t, e, n, i) {
  const r = n.items;
  let s = bLb(e, n, t, void 0, i);
  const o = new Pt();
  return o.add(n.onDidTriggerItemButton(async a => {
    a.button.iconClass && vLb.includes(a.button.iconClass) && (n.items = r, s = bLb(e, n, t, a.item, i), n.items = n.value ? r : s);
  })), o.add(n.onDidChangeValue(async a => {
    n.items === s && a ? n.items = r : n.items === r && !a && (n.items = s);
  })), n.items = n.value ? r : s, n.show(), o;
}
function bLb(t, e, n, i, r) {
  const s = [];
  let o;
  i ? o = EkI(t, i, n) : o = SLb(t, n), o.length && s.push({
    type: "separator",
    label: D(2212, null)
  });
  const a = new Set();
  for (const l of o) {
    const c = e.items.find(u => TkI(u, l));
    if (c) {
      const u = EXi(c),
        d = {
          ...c
        };
      (!r || !a.has(u)) && (a.add(u), yLb(d, !1), s.push(d));
    }
  }
  for (const l of e.items) yLb(l, !0), s.push(l);
  return s;
}
function EXi(t) {
  return t.type === "separator" || t.type === "section" ? "" : t.id || `${t.label}${t.description}${t.detail}}`;
}
function yLb(t, e) {
  if (t.type === "separator") return;
  const n = t.buttons?.filter(i => i.iconClass && !vLb.includes(i.iconClass)) ?? [];
  n.unshift({
    iconClass: e ? gLb : JQc,
    tooltip: D(e ? 2213 : 2214, null),
    alwaysVisible: !1
  }), t.buttons = n;
}
function TkI(t, e) {
  return EXi(t) === EXi(e);
}
function EkI(t, e, n) {
  const i = e.buttons?.find(s => s.iconClass === JQc);
  let r = SLb(t, n);
  return i ? r = r.filter(s => EXi(s) !== EXi(e)) : r.push(e), n.store(t, JSON.stringify(r), 1, 1), r;
}
function SLb(t, e) {
  const n = e.get(t, 1);
  return n ? JSON.parse(n) : [];
}
er(), Ve(), hu(), Rr(), sh(), Eo();