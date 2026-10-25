var bEk = 419,
  CMa = class extends kst {
    constructor(e, t, n, i, r, s, o, a, c) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: !0,
        showResultCount: !0,
        initialWidth: bEk,
        enableSash: !0,
        appendCaseSensitiveActionId: "workbench.action.terminal.toggleFindCaseSensitive",
        appendRegexActionId: "workbench.action.terminal.toggleFindRegex",
        appendWholeWordsActionId: "workbench.action.terminal.toggleFindWholeWord",
        previousMatchActionId: "workbench.action.terminal.findPrevious",
        nextMatchActionId: "workbench.action.terminal.findNext",
        closeWidgetActionId: "workbench.action.terminal.hideFind",
        type: "Terminal",
        matchesLimit: 2e4
      }, s, i, o, a), this._instance = e, this._overrideCopyOnSelectionDisposable = this._register(new on()), this._selectionDisposable = this._register(new on()), this._register(this.state.onFindReplaceStateChange(() => {
        this.show();
      })), this._findInputFocused = Or.findInputFocus.bindTo(i), this._findWidgetFocused = Or.findFocus.bindTo(i), this._findWidgetVisible = Or.findVisible.bindTo(i);
      const l = this.getDomNode().firstChild;
      l && (this._register(Yt(l, "mousedown", h => {
        h.stopPropagation();
      })), this._register(Yt(l, "contextmenu", h => {
        h.stopPropagation();
      })));
      const u = this.getFindInputDomNode();
      this._register(Yt(u, "contextmenu", h => {
        const p = Ii(u),
          g = new sb(p, h),
          f = $Gp(t);
        r.showContextMenu({
          getAnchor: () => g,
          getActions: () => f,
          getActionsContext: () => h.target
        }), h.stopPropagation();
      })), this._register(c.onDidColorThemeChange(() => {
        this.isVisible() && this.find(!0, !0);
      })), this._register(n.onDidChangeConfiguration(h => {
        h.affectsConfiguration("workbench.colorCustomizations") && this.isVisible() && this.find(!0, !0);
      })), this.updateResultCount();
    }
    find(e, t) {
      const n = this._instance.xterm;
      n && (e ? this._findPreviousWithEvent(n, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue(),
        incremental: t
      }) : this._findNextWithEvent(n, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      }));
    }
    reveal() {
      const t = (this._instance.hasSelection() && !this._instance.selection.includes(`
`) ? this._instance.selection : void 0) ?? this.inputValue,
        n = this._instance.xterm;
      n && t && t !== "" && this._findPreviousWithEvent(n, t, {
        incremental: !0,
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      }).then(i => {
        this.updateButtons(i);
      }), this.updateButtons(!1), super.reveal(t), this._findWidgetVisible.set(!0);
    }
    show() {
      const e = this._instance.hasSelection() && !this._instance.selection.includes(`
`) ? this._instance.selection : void 0;
      super.show(e), this._findWidgetVisible.set(!0);
    }
    hide() {
      super.hide(), this._overrideCopyOnSelectionDisposable.clear(), this._findWidgetVisible.reset(), this._instance.focus(!0), this._instance.xterm?.clearSearchDecorations();
    }
    async _getResultCount() {
      return this._instance.xterm?.findResult;
    }
    _onInputChanged() {
      const e = this._instance.xterm;
      return e && this._findPreviousWithEvent(e, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue(),
        incremental: !0
      }).then(t => {
        this.updateButtons(t);
      }), !1;
    }
    _onFocusTrackerFocus() {
      "overrideCopyOnSelection" in this._instance && (this._overrideCopyOnSelectionDisposable.value = LFe.get(this._instance)?.overrideCopyOnSelection(!1)), this._findWidgetFocused.set(!0);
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
      const e = this._instance;
      e.hasSelection() && e.clearSelection();
      const t = e.xterm;
      t && this._findPreviousWithEvent(t, this.inputValue, {
        regex: this._getRegexValue(),
        wholeWord: this._getWholeWordValue(),
        caseSensitive: this._getCaseSensitiveValue()
      });
    }
    _registerSelectionChangeListener(e) {
      this._selectionDisposable.value = It.once(e.onDidChangeSelection)(() => e.clearActiveSearchDecoration());
    }
    async _findNextWithEvent(e, t, n) {
      const i = await e.findNext(t, n);
      return this._registerSelectionChangeListener(e), i;
    }
    async _findPreviousWithEvent(e, t, n) {
      const i = await e.findPrevious(t, n);
      return this._registerSelectionChangeListener(e), i;
    }
  };
CMa = re([C(1, Fu), C(2, qt), C(3, Tn), C(4, Jo), C(5, Mv), C(6, _a), C(7, Yr), C(8, Gr)], CMa), I(), we(), ut(), jI(), wi();
var yEk = class {
    constructor() {
      this.priority = 105, this.name = "terminal-find", this.type = "help", this.when = Or.findFocus;
    }
    getProvider(e) {
      const t = e.get(Wn);
      return new SEk(t);
    }
  },
  SEk = class extends Ee {
    constructor(e) {
      super(), this._commandService = e, this.id = "terminal-find-help", this.verbositySettingKey = "accessibility.verbosity.find", this.options = {
        type: "help"
      };
    }
    onClose() {
      setTimeout(() => {
        this._commandService.executeCommand("workbench.action.terminal.focusFind");
      }, 200);
    }
    provideContent() {
      const e = [];
      return e.push(k(10723, null)), e.push(k(10724, null)), e.push(""), e.push(k(10725, null)), e.push(k(10726, null)), e.push(""), e.push(k(10727, null)), e.push(k(10728, null)), e.push(""), e.push(k(10729, null)), e.push(k(10730, null)), e.push(k(10731, null)), e.push(k(10732, null)), e.push(k(10733, null)), e.push(""), e.push(k(10734, null)), e.push(k(10735, null)), e.push(k(10736, null)), e.push(k(10737, null)), e.push(""), e.push(k(10738, null)), e.push(""), e.push(k(10739, null)), e.push(k(10740, null)), e.push(k(10741, null)), e.push(""), e.push(k(10742, null)), e.push(""), e.push(k(10743, null)), e.push(k(10744, null)), e.push(k(10745, null)), e.push(k(10746, null)), e.push(""), e.push(k(10747, null, "<keybinding:workbench.action.openSettings>")), e.push(k(10748, null)), e.push(k(10749, null)), e.push(""), e.push(k(10750, null)), e.push(k(10751, null)), e.join(`
`);
    }
  },
  n3 = class extends Ee {
    static get(e) {
      return e.getContribution(n3.ID);
    }
    get findWidget() {
      return this._findWidget.value;
    }
    constructor(e, t, n) {
      super(), this._findWidget = new zf(() => {
        const i = t.createInstance(CMa, e.instance);
        if (i.focusTracker.onDidFocus(() => {
          n3.activeFindWidget = this, e.instance.forceScrollbarVisibility(), CRo(e.instance) || n.setActiveInstance(e.instance);
        }), i.focusTracker.onDidBlur(() => {
          n3.activeFindWidget = void 0, e.instance.resetScrollbarVisibility();
        }), !e.instance.domElement) throw new Error("FindWidget expected terminal DOM to be initialized");
        return e.instance.domElement?.appendChild(i.getDomNode()), this._lastLayoutDimensions && i.layout(this._lastLayoutDimensions.width), i;
      });
    }
    layout(e, t) {
      this._lastLayoutDimensions = t, this._findWidget.rawValue?.layout(t.width);
    }
    xtermReady(e) {
      this._register(e.onDidChangeFindResults(() => this._findWidget.rawValue?.updateResultCount()));
    }
    dispose() {
      n3.activeFindWidget === this && (n3.activeFindWidget = void 0), super.dispose(), this._findWidget.rawValue?.dispose();
    }
  };
n3.ID = "terminal.find", n3 = re([C(1, wt), C(2, Af)], n3), T4(n3.ID, n3, !0), z8({
  id: "workbench.action.terminal.focusFind",
  title: De(10715, "Focus Find"),
  keybinding: {
    primary: Me.CtrlCmd | ve.KeyF,
    when: he.or(Or.findFocus, Or.focusInAny),
    weight: 200
  },
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    (n3.activeFindWidget || n3.get(n))?.findWidget.reveal();
  }
}), z8({
  id: "workbench.action.terminal.hideFind",
  title: De(10716, "Hide Find"),
  keybinding: {
    primary: ve.Escape,
    secondary: [Me.Shift | ve.Escape],
    when: he.and(Or.focusInAny, Or.findVisible),
    weight: 200
  },
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    (n3.activeFindWidget || n3.get(n))?.findWidget.hide();
  }
}), z8({
  id: "workbench.action.terminal.toggleFindRegex",
  title: De(10717, "Toggle Find Using Regex"),
  keybinding: {
    primary: Me.Alt | ve.KeyR,
    mac: {
      primary: Me.CtrlCmd | Me.Alt | ve.KeyR
    },
    when: Or.findVisible,
    weight: 200
  },
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    const r = (n3.activeFindWidget || n3.get(n))?.findWidget.state;
    r?.change({
      isRegex: !r.isRegex
    }, !1);
  }
}), z8({
  id: "workbench.action.terminal.toggleFindWholeWord",
  title: De(10718, "Toggle Find Using Whole Word"),
  keybinding: {
    primary: Me.Alt | ve.KeyW,
    mac: {
      primary: Me.CtrlCmd | Me.Alt | ve.KeyW
    },
    when: Or.findVisible,
    weight: 200
  },
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    const r = (n3.activeFindWidget || n3.get(n))?.findWidget.state;
    r?.change({
      wholeWord: !r.wholeWord
    }, !1);
  }
}), z8({
  id: "workbench.action.terminal.toggleFindCaseSensitive",
  title: De(10719, "Toggle Find Using Case Sensitive"),
  keybinding: {
    primary: Me.Alt | ve.KeyC,
    mac: {
      primary: Me.CtrlCmd | Me.Alt | ve.KeyC
    },
    when: Or.findVisible,
    weight: 200
  },
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    const r = (n3.activeFindWidget || n3.get(n))?.findWidget.state;
    r?.change({
      matchCase: !r.matchCase
    }, !1);
  }
}), z8({
  id: "workbench.action.terminal.findNext",
  title: De(10720, "Find Next"),
  keybinding: [{
    primary: ve.F3,
    mac: {
      primary: Me.CtrlCmd | ve.KeyG,
      secondary: [ve.F3]
    },
    when: he.or(Or.focusInAny, Or.findFocus),
    weight: 200
  }, {
    primary: Me.Shift | ve.Enter,
    when: Or.findInputFocus,
    weight: 200
  }],
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    const r = (n3.activeFindWidget || n3.get(n))?.findWidget;
    r && (r.show(), r.find(!1));
  }
}), z8({
  id: "workbench.action.terminal.findPrevious",
  title: De(10721, "Find Previous"),
  keybinding: [{
    primary: Me.Shift | ve.F3,
    mac: {
      primary: Me.CtrlCmd | Me.Shift | ve.KeyG,
      secondary: [Me.Shift | ve.F3]
    },
    when: he.or(Or.focusInAny, Or.findFocus),
    weight: 200
  }, {
    primary: ve.Enter,
    when: Or.findInputFocus,
    weight: 200
  }],
  precondition: he.or(Or.processSupported, Or.terminalHasBeenCreated),
  run: (e, t, n) => {
    const r = (n3.activeFindWidget || n3.get(n))?.findWidget;
    r && (r.show(), r.find(!0));
  }
}), eC({
  id: "workbench.action.terminal.searchWorkspace",
  title: De(10722, "Search Workspace"),
  keybinding: [{
    primary: Me.CtrlCmd | Me.Shift | ve.KeyF,
    when: he.and(Or.processSupported, Or.focus, Or.textSelected),
    weight: 250
  }],
  run: (e, t, n) => zNm(n, {
    query: e.selection
  })
}), TB.register(new yEk()), I(), Jt(), we(), ut(), Sn(), oc(), HP(), My(), E4(), yXh(), K8n();
var ysn = class extends Ee {
  constructor(e, t) {
    super(), this._ctx = e, this._configurationService = t, this._activeCommandGuide = this._register(new on());
  }
  static get(e) {
    return e.getContribution(ysn.ID);
  }
  xtermOpen(e) {
    this._xterm = e, this._refreshActivatedState(), this._register(this._configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration("terminal.integrated.shellIntegration.showCommandGuide") && this._refreshActivatedState();
    }));
  }
  _refreshActivatedState() {
    const e = this._xterm;
    if (!e) return;
    const t = this._configurationService.getValue(_Xh).showCommandGuide;
    if (!!this._activeCommandGuide.value !== t) if (!t) this._activeCommandGuide.clear();else {
      const n = e.raw.element.querySelector(".xterm-screen"),
        i = e.raw.element.querySelector(".xterm-viewport");
      this._activeCommandGuide.value = T_(Yt(n, "mousemove", r => this._tryShowHighlight(n, e, r)), Yt(i, "mousemove", r => this._tryShowHighlight(n, e, r)), Yt(e.raw.element, "mouseleave", () => e.markTracker.showCommandGuide(void 0)), e.raw.onData(() => e.markTracker.showCommandGuide(void 0)), en(() => e.markTracker.showCommandGuide(void 0)));
    }
  }
  _tryShowHighlight(e, t, n) {
    const i = e.getBoundingClientRect();
    if (!i) return;
    const r = Math.floor((n.clientY - i.top) / (i.height / t.raw.rows)),
      s = this._ctx.instance.capabilities.get(2)?.getCommandForLine(t.raw.buffer.active.viewportY + r);
    s && _He(s) ? t.markTracker.showCommandGuide(s) : t.markTracker.showCommandGuide(void 0);
  }
};
ysn.ID = "terminal.commandGuide", ysn = re([C(1, qt)], ysn), T4(ysn.ID, ysn, !1);
var BDC = Nt("terminalCommandGuide.foreground", {
  dark: pa(WW, 1),
  light: pa(WW, 1),
  hcDark: Az,
  hcLight: Az
}, k(10691, null));
I(), Hr(), we(), hi(), ut(), Hp(), ni(), dn(), nt(), Tw(), Id(), npe(), wB(), E4(), fT(), jI(), I(), we(), lc(), hi(), ga(), qn(), PW(), Ir(), Qt(), Sn(), Wi(), nt(), Vn(), Mp();
var TMa = void 0;
function EMa(e) {
  return TMa || (TMa = e.get(wt).createInstance(rAr, "dirs")), TMa;
}
var IMa = void 0;
function iAr(e) {
  return IMa || (IMa = e.get(wt).createInstance(rAr, "commands")), IMa;
}
var rAr = class extends Ee {
  constructor(e, t, n) {
    super(), this._storageDataKey = e, this._configurationService = t, this._storageService = n, this._timestamp = 0, this._isReady = !1, this._isStale = !0, this._entries = new ug(this._getHistoryLimit()), this._register(this._configurationService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("terminal.integrated.shellIntegration.history") && (this._entries.limit = this._getHistoryLimit());
    })), this._register(this._storageService.onDidChangeValue(-1, this._getTimestampStorageKey(), this._store)(() => {
      this._isStale || (this._isStale = this._storageService.getNumber(this._getTimestampStorageKey(), -1, 0) !== this._timestamp);
    }));
  }
  get entries() {
    return this._ensureUpToDate(), this._entries.entries();
  }
  add(e, t) {
    this._ensureUpToDate(), this._entries.set(e, t), this._saveState();
  }
  remove(e) {
    this._ensureUpToDate(), this._entries.delete(e), this._saveState();
  }
  clear() {
    this._ensureUpToDate(), this._entries.clear(), this._saveState();
  }
  _ensureUpToDate() {
    this._isReady || (this._loadState(), this._isReady = !0), this._isStale && (this._entries.clear(), this._loadState(), this._isStale = !1);
  }
  _loadState() {
    this._timestamp = this._storageService.getNumber(this._getTimestampStorageKey(), -1, 0);
    const e = this._loadPersistedState();
    if (e) for (const t of e.entries) this._entries.set(t.key, t.value);
  }
  _loadPersistedState() {
    const e = this._storageService.get(this._getEntriesStorageKey(), -1);
    if (e === void 0 || e.length === 0) return;
    let t;
    try {
      t = JSON.parse(e);
    } catch {
      return;
    }
    return t;
  }
  _saveState() {
    const e = {
      entries: []
    };
    this._entries.forEach((t, n) => e.entries.push({
      key: n,
      value: t
    })), this._storageService.store(this._getEntriesStorageKey(), JSON.stringify(e), -1, 1), this._timestamp = Date.now(), this._storageService.store(this._getTimestampStorageKey(), this._timestamp, -1, 1);
  }
  _getHistoryLimit() {
    const e = this._configurationService.getValue("terminal.integrated.shellIntegration.history");
    return R0(e) ? e : 100;
  }
  _getTimestampStorageKey() {
    return `terminal.history.timestamp.${this._storageDataKey}`;
  }
  _getEntriesStorageKey() {
    return `terminal.history.entries.${this._storageDataKey}`;
  }
};
rAr = re([C(1, qt), C(2, _n)], rAr);
var sAr = new Map();
async function kEk(e, t) {
  const n = sAr.get(t);
  if (n === null) return;
  if (n !== void 0) return n;
  let i;
  switch (t) {
    case "bash":
      i = await CEk(e);
      break;
    case "pwsh":
      i = await IEk(e);
      break;
    case "zsh":
      i = await TEk(e);
      break;
    case "fish":
      i = await xEk(e);
      break;
    case "python":
      i = await EEk(e);
      break;
    default:
      return;
  }
  if (i === void 0) {
    sAr.set(t, null);
    return;
  }
  return sAr.set(t, i), i;
}
function wEk() {
  sAr.clear();
}
async function CEk(e) {
  const t = e.get(Mi),
    n = e.get(Jd),
    i = await n.getEnvironment();
  if (i?.os === Wl.Windows || !i && Ho) return;
  const r = "~/.bash_history",
    s = i?.userHome?.fsPath ?? oR.HOME,
    o = await PQn(s, ".bash_history", !1, t, n);
  if (o === void 0) return;
  const a = o.content.split(`
`),
    c = new Set();
  let l, u, h;
  for (let p = 0; p < a.length; p++) {
    l = a[p], u === void 0 ? u = l : u += `
${l}`;
    for (let g = 0; g < l.length; g++) h ? l[g] === h && (h = void 0) : l[g].match(/['"]/) && (h = l[g]);
    h === void 0 && (u.length > 0 && c.add(u.trim()), u = void 0);
  }
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(c.values())
  };
}
async function TEk(e) {
  const t = e.get(Mi),
    n = e.get(Jd),
    i = await n.getEnvironment();
  if (i?.os === Wl.Windows || !i && Ho) return;
  const r = "~/.zsh_history",
    s = i?.userHome?.fsPath ?? oR.HOME,
    o = await PQn(s, ".zsh_history", !1, t, n);
  if (o === void 0) return;
  const a = /^:\s\d+:\d+;/.test(o.content),
    c = o.content.split(a ? /\:\s\d+\:\d+;/ : /(?<!\\)\n/),
    l = new Set();
  for (let u = 0; u < c.length; u++) {
    const h = c[u].replace(/\\\n/g, `
`).trim();
    h.length > 0 && l.add(h);
  }
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(l.values())
  };
}
async function EEk(e) {
  const t = e.get(Mi),
    n = e.get(Jd),
    i = await n.getEnvironment(),
    r = "~/.python_history",
    s = i?.userHome?.fsPath ?? oR.HOME,
    o = await PQn(s, ".python_history", !1, t, n);
  if (o === void 0) return;
  const a = MEk(o.content.split(`
`));
  return {
    sourceLabel: r,
    sourceResource: o.resource,
    commands: Array.from(a.values())
  };
}
async function IEk(e) {
  const t = e.get(Mi),
    n = e.get(Jd);
  let i, r;
  const s = await n.getEnvironment(),
    o = s?.os === Wl.Windows || !s && Ho;
  let a;
  o ? (i = oR.APPDATA, r = "Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt", a = "$APPDATA\\Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt") : (i = s?.userHome?.fsPath ?? oR.HOME, r = ".local/share/powershell/PSReadline/ConsoleHost_history.txt", a = `~/${r}`);
  const c = await PQn(i, r, o, t, n);
  if (c === void 0) return;
  const l = c.content.split(`
`),
    u = new Set();
  let h, p, g;
  for (let f = 0; f < l.length; f++) {
    if (h = l[f], p === void 0 ? p = h : p += `
${h}`, !h.endsWith("`")) {
      const v = p.trim();
      v.length > 0 && u.add(v), p = void 0;
      continue;
    }
    for (let v = 0; v < h.length; v++) g ? h[v] === g && (g = void 0) : h[v].match(/`/) && (g = h[v]);
    if (g) p = p.replace(/`$/, ""), g = void 0;else {
      const v = p.trim();
      v.length > 0 && u.add(v), p = void 0;
    }
  }
  return {
    sourceLabel: a,
    sourceResource: c.resource,
    commands: Array.from(u.values())
  };
}
async function xEk(e) {
  const t = e.get(Mi),
    n = e.get(Jd),
    i = await n.getEnvironment();
  if (i?.os === Wl.Windows || !i && Ho) return;
  const r = oR.XDG_DATA_HOME;
  let s, o, a;
  r ? (a = "$XDG_DATA_HOME/fish/fish_history", s = oR.XDG_DATA_HOME, o = "fish/fish_history") : (a = "~/.local/share/fish/fish_history", s = i?.userHome?.fsPath ?? oR.HOME, o = ".local/share/fish/fish_history");
  const c = await PQn(s, o, !1, t, n);
  if (c === void 0) return;
  const l = new Set(),
    u = c.content.split(`
`).filter(h => h.startsWith("- cmd:")).map(h => h.substring(6).trimStart());
  for (let h = 0; h < u.length; h++) {
    const p = AEk(u[h]).trim();
    p.length > 0 && l.add(p);
  }
  return {
    sourceLabel: a,
    sourceResource: c.resource,
    commands: Array.from(l.values())
  };
}
function AEk(e) {
  return REk(/(^|[^\\])((?:\\\\)*)(\\n)/g, e, `$1$2
`);
}
function REk(e, t, n) {
  let i,
    r = t;
  for (;;) if (i = r, r = r.replace(e, n), r === i) return r;
}
async function PQn(e, t, n, i, r) {
  if (!e) return;
  const s = r.getConnection(),
    o = !!s?.remoteAuthority,
    a = Ae.from({
      scheme: o ? ft.vscodeRemote : ft.file,
      authority: o ? s.remoteAuthority : void 0,
      path: Ae.file(Lw(e, t)).path
    });
  let c;
  try {
    c = await i.readFile(a);
  } catch (l) {
    if (l instanceof qT && l.fileOperationResult === 1) return;
    throw l;
  }
  if (c !== void 0) return {
    resource: a,
    content: c.value.toString()
  };
}
function MEk(e) {
  const t = new Set();
  for (let n = 0; n < e.length; n++) {
    const i = e[n].trim();
    i.length > 0 && t.add(i);
  }
  return t;
}
I(), $U(), qn(), Gl(), jl(), ut(), nt(), tc(), V8n(), oc(), Ar(), ZXt(), Mpe(), Qt(), C6(), $i(), I(), Si(), ut(), Ar(), we();
var KFm = Ft.asClassName(Oe.pin),
  xMa = Ft.asClassName(Oe.pinned),
  YFm = [KFm, xMa];
function XFm(e, t, n, i) {
  const r = n.items;
  let s = ZFm(t, n, e, void 0, i);
  const o = new We();
  return o.add(n.onDidTriggerItemButton(async a => {
    a.button.iconClass && YFm.includes(a.button.iconClass) && (n.items = r, s = ZFm(t, n, e, a.item, i), n.items = n.value ? r : s);
  })), o.add(n.onDidChangeValue(async a => {
    n.items === s && a ? n.items = r : n.items === r && !a && (n.items = s);
  })), n.items = n.value ? r : s, n.show(), o;
}
function ZFm(e, t, n, i, r) {
  const s = [];
  let o;
  i ? o = PEk(e, i, n) : o = JFm(e, n), o.length && s.push({
    type: "separator",
    label: k(2212, null)
  });
  const a = new Set();
  for (const c of o) {
    const l = t.items.find(u => DEk(u, c));
    if (l) {
      const u = LQn(l),
        h = {
          ...l
        };
      (!r || !a.has(u)) && (a.add(u), QFm(h, !1), s.push(h));
    }
  }
  for (const c of t.items) QFm(c, !0), s.push(c);
  return s;
}
function LQn(e) {
  return e.type === "separator" || e.type === "section" ? "" : e.id || `${e.label}${e.description}${e.detail}}`;
}
function QFm(e, t) {
  if (e.type === "separator") return;
  const n = e.buttons?.filter(i => i.iconClass && !YFm.includes(i.iconClass)) ?? [];
  n.unshift({
    iconClass: t ? KFm : xMa,
    tooltip: k(t ? 2213 : 2214, null),
    alwaysVisible: !1
  }), e.buttons = n;
}
function DEk(e, t) {
  return LQn(e) === LQn(t);
}
function PEk(e, t, n) {
  const i = t.buttons?.find(s => s.iconClass === xMa);
  let r = JFm(e, n);
  return i ? r = r.filter(s => LQn(s) !== LQn(t)) : r.push(t), n.store(e, JSON.stringify(r), 1, 1), r;
}
function JFm(e, t) {
  const n = t.get(e, 1);
  return n ? JSON.parse(n) : [];
}
Vn(), we(), lc(), Ui(), Tu(), Ir();
async function oAr(e, t, n, i, r, s) {
  if (!t.xterm) return;
  const o = e.get(t7),
    a = e.get(hn),
    c = e.get(wt),
    l = e.get(Vs),
    u = e.get(_n),
    h = e.get(ql),
    p = `terminal.pinnedRecentCommands.${t.shellType}`;
  let g,
    f = [];
  const v = new Set(),
    b = {
      iconClass: Ft.asClassName(Psp),
      tooltip: k(10756, null)
    },
    y = {
      iconClass: Ft.asClassName(Lsp),
      tooltip: k(10757, null),
      alwaysVisible: !1
    },
    w = [];
  if (i === "command") {
    let H = function (Z) {
      return Z.replace(/\r?\n/g, "\u23CE").replace(/\s\s\s+/g, "\u22EF");
    };
    var E = H;
    g = k(Di ? 10758 : 10759, null);
    const B = t.capabilities.get(2),
      G = B?.commands,
      j = B?.executingCommand;
    if (j && v.add(j), G && G.length > 0) for (let Z = G.length - 1; Z >= 0; Z--) {
      const X = G[Z],
        K = X.command.trim();
      if (K.length === 0 || v.has(K)) continue;
      let Q = lz_(X.cwd, t.userHome, t.os === Wl.Windows ? "\\" : "/");
      X.exitCode && (X.exitCode === -1 ? Q += " failed" : Q += ` exitCode: ${X.exitCode}`), Q = Q.trim();
      const te = [y],
        ee = f.length > 0 ? f[f.length - 1] : void 0;
      if (ee?.type !== "separator" && ee?.label === K) {
        ee.id = X.timestamp.toString(), ee.description = Q;
        continue;
      }
      f.push({
        label: H(K),
        rawLabel: K,
        description: Q,
        id: X.timestamp.toString(),
        command: X,
        buttons: X.hasOutput() ? te : void 0
      }), v.add(K);
    }
    j && f.unshift({
      label: H(j),
      rawLabel: j,
      description: B.cwd
    }), f.length > 0 && f.unshift({
      type: "separator",
      buttons: [],
      label: Bm.currentSessionCategory
    });
    const q = c.invokeFunction(iAr),
      z = [];
    for (const [Z, X] of q.entries) !v.has(Z) && X.shellType === t.shellType && (z.unshift({
      label: H(Z),
      rawLabel: Z,
      buttons: [b]
    }), v.add(Z));
    z.length > 0 && f.push({
      type: "separator",
      buttons: [],
      label: Bm.previousSessionCategory
    }, ...z);
    const Y = await c.invokeFunction(kEk, t.shellType);
    if (Y !== void 0) {
      const Z = [];
      for (const X of Y.commands) v.has(X) || Z.unshift({
        label: H(X),
        rawLabel: X
      });
      if (Z.length > 0) {
        const X = {
          iconClass: Ft.asClassName(Osp),
          tooltip: k(10760, null),
          alwaysVisible: !1,
          resource: Y.sourceResource
        };
        w.push(X), f.push({
          type: "separator",
          buttons: [X],
          label: k(10761, null, t.shellType),
          description: Y.sourceLabel
        }, ...Z);
      }
    }
  } else {
    g = k(Di ? 10762 : 10763, null);
    const H = t.os === Wl.Windows ? Wfe : Sl,
      B = new UO(z => H.getComparisonKey(z)),
      G = t.capabilities.get(0)?.cwds || [];
    if (G && G.length > 0) {
      for (const z of G) {
        const Y = Ae.file(z);
        B.has(Y) || (B.add(Y), f.push({
          label: await t.getUriLabelForShell(Y),
          rawLabel: z
        }));
      }
      f = f.reverse(), f.unshift({
        type: "separator",
        label: Bm.currentSessionCategory
      });
    }
    const j = c.invokeFunction(EMa),
      q = [];
    for (const [z, Y] of j.entries) if (Y === null || Y.remoteAuthority === t.remoteAuthority) {
      const Z = Y?.remoteAuthority ? await h.fileURI(z) : Ae.file(z);
      B.has(Z) || (B.add(Z), q.unshift({
        label: await t.getUriLabelForShell(Z),
        rawLabel: z,
        buttons: [b]
      }));
    }
    q.length > 0 && f.push({
      type: "separator",
      label: Bm.previousSessionCategory
    }, ...q);
  }
  if (f.length === 0) return;
  const x = new We(),
    A = x.add(new z3({
      title: "Fuzzy search",
      icon: Nsp,
      isChecked: r === "fuzzy",
      inputActiveOptionBorder: Ps(tft),
      inputActiveOptionForeground: Ps(nft),
      inputActiveOptionBackground: Ps(TYe)
    }));
  x.add(A.onChange(() => {
    c.invokeFunction(oAr, t, n, i, A.checked ? "fuzzy" : "contiguous", D.value);
  }));
  const M = x.add(c.createInstance(Ssn)),
    D = x.add(l.createQuickPick({
      useSeparators: !0
    })),
    L = f;
  D.items = [...L], D.sortByLabel = !1, D.placeholder = g, D.matchOnLabelMode = r || "contiguous", D.toggles = [A], x.add(D.onDidTriggerItemButton(async H => {
    if (H.button === b) i === "command" ? c.invokeFunction(iAr)?.remove(H.item.label) : c.invokeFunction(EMa)?.remove(H.item.rawLabel);else if (H.button === y) {
      const B = H.item.command,
        G = B?.getOutput();
      if (G && B?.command) {
        const j = await M.provideTextContent(Ae.from({
          scheme: Ssn.scheme,
          path: `${B.command}... ${E5(B.timestamp, !0)}`,
          fragment: G,
          query: `terminal-output-${B.timestamp}-${t.instanceId}`
        }));
        j && (await a.openEditor({
          resource: j.uri
        }));
      }
    }
    await c.invokeFunction(oAr, t, n, i, r, s);
  })), x.add(D.onDidTriggerSeparatorButton(async H => {
    const B = w.find(G => H.button === G)?.resource;
    B && (await a.openEditor({
      resource: B
    }));
  })), x.add(D.onDidChangeValue(async H => {
    H || (await c.invokeFunction(oAr, t, n, i, r, H));
  }));
  let O = !1;
  function F() {
    O = !1, t.xterm?.markTracker.restoreScrollState(), t.xterm?.markTracker.clear();
  }
  return x.add(D.onDidChangeActive(async () => {
    const H = t.xterm;
    if (!H) return;
    const [B] = D.activeItems;
    if (!B) return;
    function G(j) {
      return up(j) && "rawLabel" in j;
    }
    if (G(B) && B.command && B.command.marker) {
      O || (H.markTracker.saveScrollState(), O = !0);
      const j = B.command.getPromptRowCount(),
        q = B.command.getCommandRowCount();
      H.markTracker.revealRange({
        start: {
          x: 1,
          y: B.command.marker.line - (j - 1) + 1
        },
        end: {
          x: t.cols,
          y: B.command.marker.line + (q - 1) + 1
        }
      });
    } else F();
  })), x.add(D.onDidAccept(async () => {
    const H = D.activeItems[0];
    let B;
    i === "cwd" ? B = `cd ${await t.preparePathForShell(H.rawLabel)}` : B = H.rawLabel, D.hide(), O = !1, t.xterm?.markTracker.clear(), t.scrollToBottom(), t.runCommand(B, !D.keyMods.alt), D.keyMods.alt && t.focus();
  })), x.add(D.onDidHide(() => F())), s && (D.value = s), new Promise(H => {
    n.set(!0), x.add(XFm(u, p, D, !0)), x.add(D.onDidHide(() => {
      n.set(!1), o.showLastProvider("terminal"), H(), x.dispose();
    }));
  });
}
var Ssn = class extends Ee {
  constructor(e, t) {
    super(), this._modelService = t, this._register(e.registerTextModelContentProvider(Ssn.scheme, this));
  }
  async provideTextContent(e) {
    const t = this._modelService.getModel(e);
    return t && !t.isDisposed() ? t : this._modelService.createModel(e.fragment, null, e, !1);
  }
};
Ssn.scheme = "TERMINAL_OUTPUT", Ssn = re([C(0, wc), C(1, yc)], Ssn);
var elt = class extends Ee {
  constructor(e, t, n) {
    super(), this._ctx = e, this._instantiationService = n, this._terminalInRunCommandPicker = Or.inTerminalRunCommandPicker.bindTo(t);
    const i = this._register(new fo());
    this._register(e.instance.capabilities.onDidAddCapability(r => {
      switch (i.deleteAndDispose(r.id), r.id) {
        case 0:
          {
            const s = new We();
            s.add(r.capability.onDidChangeCwd(o => {
              this._instantiationService.invokeFunction(EMa)?.add(o, {
                remoteAuthority: e.instance.remoteAuthority
              });
            })), i.set(r.id, s);
            break;
          }
        case 2:
          {
            const s = new We();
            s.add(r.capability.onCommandFinished(o => {
              o.command.trim().length > 0 && this._instantiationService.invokeFunction(iAr)?.add(o.command, {
                shellType: e.instance.shellType
              });
            })), i.set(r.id, s);
            break;
          }
      }
    })), this._register(e.instance.capabilities.onDidRemoveCapability(r => {
      i.deleteAndDispose(r.id);
    }));
  }
  static get(e) {
    return e.getContribution(elt.ID);
  }
  async runRecent(e, t, n) {
    return this._instantiationService.invokeFunction(oAr, this._ctx.instance, this._terminalInRunCommandPicker, e, t, n);
  }
};
elt.ID = "terminal.history", elt = re([C(1, Tn), C(2, wt)], elt), T4(elt.ID, elt);
async function e3m(e, t) {
  let n = e.service.activeInstance,
    i = !1;
  if (n || (n = await e.service.getActiveOrCreateInstance(), i = !0, await e.service.revealActiveTerminal()), i && t && !n.shellType) {
    const r = new We(),
      s = await new Promise(o => {
        r.add(n.onDidChangeShellType(() => o(!1))), r.add(n.onDisposed(() => o(!0)));
      });
    if (r.dispose(), s) return;
  }
  if (!(!n.xterm && (await n.focusWhenReady(), n.isDisposed || !n.xterm))) return n;
}
var AMa = he.or(Or.processSupported, Or.terminalHasBeenCreated);
Yg({
  id: "workbench.action.terminal.clearPreviousSessionHistory",
  title: De(10752, "Clear Previous Session History"),
  precondition: AMa,
  run: async (e, t) => {
    iAr(t).clear(), wEk();
  }
}), Yg({
  id: "workbench.action.terminal.goToRecentDirectory",
  title: De(10753, "Go to Recent Directory..."),
  metadata: {
    description: De(10754, "Goes to a recent folder")
  },
  precondition: AMa,
  keybinding: {
    primary: Me.CtrlCmd | ve.KeyG,
    when: Or.focus,
    weight: 200
  },
  menu: [{
    id: Le.ViewTitle,
    group: "shellIntegration",
    order: 0,
    when: he.equals("view", O1),
    isHiddenByDefault: !0
  }, ...[Le.EditorTitle].map(e => ({
    id: e,
    group: "1_shellIntegration",
    order: 0,
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    isHiddenByDefault: !0
  }))],
  run: async e => {
    const t = await e3m(e, !1);
    if (!t) return;
    const n = elt.get(t);
    n && (await n.runRecent("cwd"), t?.target === Mf.Editor ? await e.editorService.revealActiveEditor() : await e.groupService.showPanel(!1));
  }
}), Yg({
  id: "workbench.action.terminal.runRecentCommand",
  title: De(10755, "Run Recent Command..."),
  precondition: AMa,
  keybinding: [{
    primary: Me.CtrlCmd | ve.KeyR,
    when: he.and(AE, he.or(Or.focus, he.and(fL, c9.isEqualTo("terminal")))),
    weight: 200
  }, {
    primary: Me.CtrlCmd | Me.Alt | ve.KeyR,
    mac: {
      primary: Me.WinCtrl | Me.Alt | ve.KeyR
    },
    when: he.and(Or.focus, AE.negate()),
    weight: 200
  }],
  menu: [{
    id: Le.ViewTitle,
    group: "shellIntegration",
    order: 1,
    when: he.equals("view", O1),
    isHiddenByDefault: !0
  }, ...[Le.EditorTitle].map(e => ({
    id: e,
    group: "1_shellIntegration",
    order: 1,
    when: Ru.Scheme.isEqualTo(ft.vscodeTerminal),
    isHiddenByDefault: !0
  }))],
  run: async e => {
    const t = await e3m(e, !0);
    if (!t) return;
    const n = elt.get(t);
    n && (await n.runRecent("command"), t?.target === Mf.Editor ? await e.editorService.revealActiveEditor() : await e.groupService.showPanel(!1));
  }
}), I(), Hr(), ut(), dn(), Mn(), npe(), wB(), E4(), jI(), Mpe(), I(), Ct(), we(), nt(), rg(), fT(), I(), Jt(), kg(), we(), qn(), Qt(), ut(), Sn(), nt(), B2(), I(), I(), qn(), ga();
function WMt(e, t, n, i) {
  const r = {
    start: {
      x: n.startColumn,
      y: n.startLineNumber + i
    },
    end: {
      x: n.endColumn - 1,
      y: n.endLineNumber + i
    }
  };
  let s = 0;
  const o = Math.ceil(n.startColumn / t);
  for (let l = 0; l < Math.min(o); l++) {
    const u = Math.min(t, n.startColumn - 1 - l * t);
    let h = 0;
    const p = e[l];
    if (!p) break;
    for (let g = 0; g < Math.min(t, u + h); g++) {
      const f = p.getCell(g);
      if (!f) break;
      f.getWidth() === 2 && h++;
      const b = f.getChars();
      b.length > 1 && (h -= b.length - 1);
    }
    s += h;
  }
  let a = 0;
  const c = Math.ceil(n.endColumn / t);
  for (let l = Math.max(0, o - 1); l < c; l++) {
    const u = l === o - 1 ? (n.startColumn - 1 + s) % t : 0,
      h = Math.min(t, n.endColumn + s - l * t);
    let p = 0;
    const g = e[l];
    if (!g) break;
    for (let f = u; f < Math.min(t, h + p); f++) {
      const v = g.getCell(f);
      if (!v) break;
      const b = v.getWidth(),
        y = v.getChars();
      b === 2 && p++, f === t - 1 && y === "" && p++, y.length > 1 && (p -= y.length - 1);
    }
    a += p;
  }
  for (r.start.x += s, r.end.x += s + a; r.start.x > t;) r.start.x -= t, r.start.y++;
  for (; r.end.x > t;) r.end.x -= t, r.end.y++;
  return r;
}
function t3m(e, t) {
  return {
    start: {
      x: e.start.x - 1,
      y: e.start.y - t - 1
    },
    end: {
      x: e.end.x - 1,
      y: e.end.y - t - 1
    }
  };
}
function GMt(e, t, n, i, r = !0) {
  const s = Math.max(2048, i * 2);
  n = Math.min(n, t + s);
  let o = "";
  for (let a = t; a <= n; a++) {
    const c = e.getLine(a);
    c && (o += c.translateToString(r, 0, i));
  }
  return o;
}