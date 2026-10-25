function AIk() {
  return {
    id: "Git Push Set Upstream",
    type: "internal",
    commandLineMatcher: h3m,
    outputMatcher: {
      lineMatcher: wIk,
      anchor: "bottom",
      offset: 0,
      length: 8
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const t = e.outputMatch,
        n = "git push --set-upstream origin ${group:branchName}";
      if (!t) return;
      const i = t.regexMatch.groups;
      if (!i) return;
      const r = [];
      let s = n;
      for (const [o, a] of Object.entries(i)) {
        const c = `\${group:${o}}`;
        if (!n.includes(c)) return [];
        s = s.replaceAll(c, () => a);
      }
      if (s) return r.push({
        type: AB.TerminalCommand,
        id: "Git Push Set Upstream",
        terminalCommand: s,
        shouldExecute: !0,
        source: "builtin"
      }), r;
    }
  };
}
function RIk() {
  return {
    id: "Git Create Pr",
    type: "internal",
    commandLineMatcher: h3m,
    outputMatcher: {
      lineMatcher: CIk,
      anchor: "bottom",
      offset: 4,
      length: 12
    },
    commandExitResult: "success",
    getQuickFixes: e => {
      const t = e?.outputMatch?.regexMatch?.groups?.link?.trimEnd();
      return t ? {
        id: "Git Create Pr",
        label: k(10808, null, t),
        enabled: !0,
        type: AB.Opener,
        uri: Ae.parse(t),
        source: "builtin"
      } : void 0;
    }
  };
}
function MIk() {
  return {
    id: "Pwsh General Error",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: p3m,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const t = e.outputMatch?.regexMatch.input?.split(`
`);
      if (!t) return;
      let n = 0,
        i = !1;
      for (; n < t.length; n++) if (t[n].match(p3m)) {
        i = !0;
        break;
      }
      if (!i) return;
      const r = t[n + 1].match(/The most similar commands are: (?<values>.+)./)?.groups?.values?.split(", ");
      if (!r) return;
      const s = [];
      for (const o of r) s.push({
        id: "Pwsh General Error",
        type: AB.TerminalCommand,
        terminalCommand: o,
        source: "builtin"
      });
      return s;
    }
  };
}
function DIk() {
  return {
    id: "Unix Command Not Found",
    type: "internal",
    commandLineMatcher: /.+/,
    outputMatcher: {
      lineMatcher: m3m,
      anchor: "bottom",
      offset: 0,
      length: 10
    },
    commandExitResult: "error",
    getQuickFixes: e => {
      const t = e.outputMatch?.regexMatch.input?.split(`
`);
      if (!t) return;
      let n = 0,
        i = !1;
      for (; n < t.length; n++) if (t[n].match(m3m)) {
        i = !0;
        break;
      }
      if (!i) return;
      const r = [];
      let s = !1;
      for (; n < t.length; n++) {
        const o = t[n].trim();
        if (o.length === 0) break;
        const a = o.match(/You also have .+ installed, you can run '(?<command>.+)' instead./)?.groups?.command;
        if (a) {
          r.push({
            id: "Pwsh Unix Command Not Found Error",
            type: AB.TerminalCommand,
            terminalCommand: a,
            source: "builtin"
          }), s = !1;
          continue;
        }
        if (o.match(/Command '.+' not found, but can be installed with:/)) {
          s = !0;
          continue;
        }
        s && r.push({
          id: "Pwsh Unix Command Not Found Error",
          type: AB.TerminalCommand,
          terminalCommand: o.trim(),
          source: "builtin"
        });
      }
      return r;
    }
  };
}
I(), Ct(), we(), ut(), mc();
var PIk = class extends Ee {
    constructor() {
      super(), this._selectors = new Map(), this._providers = new Map(), this._pendingProviders = new Map(), this._onDidRegisterProvider = this._register(new be()), this.onDidRegisterProvider = this._onDidRegisterProvider.event, this._onDidRegisterCommandSelector = this._register(new be()), this.onDidRegisterCommandSelector = this._onDidRegisterCommandSelector.event, this._onDidUnregisterProvider = this._register(new be()), this.onDidUnregisterProvider = this._onDidUnregisterProvider.event, this.extensionQuickFixes = new Promise(e => {
        this._register(LIk.setHandler(t => {
          e(t.filter(n => MNe(n.description, "terminalQuickFixProvider")).map(n => n.value ? n.value.map(i => ({
            ...i,
            extensionIdentifier: n.description.identifier.value
          })) : []).flat());
        }));
      }), this.extensionQuickFixes.then(e => {
        for (const t of e) this.registerCommandSelector(t);
      });
    }
    get providers() {
      return this._providers;
    }
    get commandSelectors() {
      return this._selectors.values();
    }
    registerCommandSelector(e) {
      this._selectors.set(e.id, e), this._onDidRegisterCommandSelector.fire(e);
      const t = this._pendingProviders.get(e.id);
      t && (this._pendingProviders.delete(e.id), this._providers.set(e.id, t), this._onDidRegisterProvider.fire({
        selector: e,
        provider: t
      }));
    }
    registerQuickFixProvider(e, t) {
      let n = !1;
      return this.extensionQuickFixes.then(() => {
        if (n) return;
        const i = this._selectors.get(e);
        i ? (this._providers.set(e, t), this._onDidRegisterProvider.fire({
          selector: i,
          provider: t
        })) : this._pendingProviders.set(e, t);
      }), en(() => {
        n = !0, this._providers.delete(e), this._pendingProviders.delete(e);
        const i = this._selectors.get(e);
        i && (this._selectors.delete(e), this._onDidUnregisterProvider.fire(i.id));
      });
    }
  },
  LIk = Iw.registerExtensionPoint({
    extensionPoint: "terminalQuickFixes",
    defaultExtensionKind: ["workspace"],
    activationEventsGenerator: function* (e) {
      for (const t of e ?? []) yield `onTerminalQuickFixRequest:${t.id}`;
    },
    jsonSchema: {
      description: k(10809, null),
      type: "array",
      items: {
        type: "object",
        additionalProperties: !1,
        required: ["id", "commandLineMatcher", "outputMatcher", "commandExitResult"],
        defaultSnippets: [{
          body: {
            id: "$1",
            commandLineMatcher: "$2",
            outputMatcher: "$3",
            exitStatus: "$4"
          }
        }],
        properties: {
          id: {
            description: k(10810, null),
            type: "string"
          },
          commandLineMatcher: {
            description: k(10811, null),
            type: "string"
          },
          outputMatcher: {
            markdownDescription: k(10812, null),
            type: "object",
            required: ["lineMatcher", "anchor", "offset", "length"],
            properties: {
              lineMatcher: {
                description: "A regular expression or string to test the command line against",
                type: "string"
              },
              anchor: {
                description: "Where the search should begin in the buffer",
                enum: ["top", "bottom"]
              },
              offset: {
                description: "The number of lines vertically from the anchor in the buffer to start matching against",
                type: "number"
              },
              length: {
                description: "The number of rows to match against, this should be as small as possible for performance reasons",
                type: "number"
              }
            }
          },
          commandExitResult: {
            description: k(10813, null),
            enum: ["success", "error"],
            enumDescriptions: ["The command exited with an exit code of zero.", "The command exited with a non-zero exit code."]
          },
          kind: {
            description: k(10814, null, '`"fix"`'),
            enum: ["default", "explain"],
            enumDescriptions: ["A high confidence quick fix.", "An explanation of the problem."]
          }
        }
      }
    }
  });
un(IQo, PIk, 1);
var qMt = class extends We {
  constructor(e, t) {
    super(), this._ctx = e, this._instantiationService = t, this._quickFixMenuItems = this.add(new on());
  }
  static get(e) {
    return e.getContribution(qMt.ID);
  }
  get addon() {
    return this._addon;
  }
  xtermReady(e) {
    this._addon = this._instantiationService.createInstance(zMa, void 0, this._ctx.instance.capabilities), e.raw.loadAddon(this._addon), this.add(this._addon.onDidRequestRerunCommand(t => this._ctx.instance.runCommand(t.command, t.shouldExecute || !1))), this.add(this._addon.onDidUpdateQuickFixes(t => {
      this._quickFixMenuItems.value = t.actions ? e.decorationAddon.registerMenuItems(t.command, t.actions) : void 0;
    }));
    for (const t of [IIk(), EIk(), xIk((n, i) => this._ctx.instance.freePortKillProcess(n, i)), TIk(), AIk(), RIk(), DIk(), MIk()]) this._addon.registerCommandFinishedListener(t);
  }
};
qMt.ID = "quickFix", qMt = re([C(1, wt)], qMt), T4(qMt.ID, qMt), eC({
  id: "workbench.action.terminal.showQuickFixes",
  title: De(10806, "Show Terminal Quick Fixes"),
  precondition: Or.focus,
  keybinding: {
    primary: Me.CtrlCmd | ve.Period,
    weight: 200
  },
  run: e => qMt.get(e)?.addon?.showMenu()
}), I(), we(), E4(), gn(), I(), Jt(), gn(), we();
var NIk = class extends Ee {
    constructor(e, t) {
      super(), this._container = e, this._resizeOverlayHideTimeout = this._register(new on()), this._register(t.raw.onResize(n => this._handleDimensionsChanged(n))), this._register(en(() => {
        this._resizeOverlay?.remove(), this._resizeOverlay = void 0;
      }));
    }
    _handleDimensionsChanged(e) {
      const t = this._container;
      if (!t || !t.isConnected) return;
      const n = this._ensureResizeOverlay(t);
      n.textContent = `${e.cols} x ${e.rows}`, n.classList.add("visible"), this._resizeOverlayHideTimeout.value = nl(() => {
        this._resizeOverlay?.classList.remove("visible");
      }, 500);
    }
    _ensureResizeOverlay(e) {
      return this._resizeOverlay ? e.contains(this._resizeOverlay) || e.appendChild(this._resizeOverlay) : (this._resizeOverlay = ze(".terminal-resize-overlay"), this._resizeOverlay.setAttribute("role", "status"), this._resizeOverlay.setAttribute("aria-live", "polite"), e.appendChild(this._resizeOverlay)), this._resizeOverlay;
    }
  },
  YMa = class extends Ee {
    constructor(e) {
      super(), this._ctx = e, this._overlay = this._register(new on());
    }
    xtermOpen(e) {
      this._ctx.processManager.ptyProcessReady.then(() => {
        $l(1e3).then(() => {
          this._store.isDisposed || (this._overlay.value = new NIk(this._ctx.instance.domElement, e));
        });
      });
    }
  };
YMa.ID = "terminal.resizeDimensionsOverlay", T4(YMa.ID, YMa), I(), Hr(), hi(), qn(), Ir(), ut(), Hp(), dn(), ob(), tc(), di(), tj(), L8(), rg(), wB(), jI(), Mpe();
function OIk(e) {
  return ns(e) ? e : void 0;
}
var g3m = async (e, t) => {
  const n = e.get(Vs),
    i = e.get(_z),
    r = e.get(ei),
    s = e.get(h0),
    a = e.get(Af).activeInstance;
  if (a) {
    let l = function (f) {
      return up(f) && "text" in f;
    };
    var c = l;
    let u = l(t) ? OIk(t.text) : void 0;
    if (!u) {
      if (u = await n.input({
        value: "",
        placeHolder: "Enter sequence to send (supports \\n, \\r, \\xAB)",
        prompt: k(10815, null)
      }), !u) return;
      let f = u.replace(/\\n/g, `
`).replace(/\\r/g, "\r");
      for (;;) {
        const v = f.match(/\\x([0-9a-fA-F]{2})/);
        if (v === null || v.index === void 0 || v.length < 2) break;
        f = f.slice(0, v.index) + String.fromCharCode(parseInt(v[1], 16)) + f.slice(v.index + 4);
      }
      u = f;
    }
    const h = s.getLastActiveWorkspaceRoot(a.isRemote ? ft.vscodeRemote : ft.file),
      p = h ? r.getWorkspaceFolder(h) ?? void 0 : void 0,
      g = await i.resolveAsync(p, u);
    a.sendText(g, !1);
  }
};
Yg({
  id: "workbench.action.terminal.sendSequence",
  title: Bm.sendSequence,
  f1: !1,
  metadata: {
    description: Bm.sendSequence.value,
    args: [{
      name: "args",
      schema: {
        type: "object",
        required: ["text"],
        properties: {
          text: {
            description: k(10816, null),
            type: "string"
          }
        }
      }
    }]
  },
  run: (e, t, n) => g3m(t, n)
});
function P9(e, t) {
  rs.registerCommandAndKeybindingRule({
    id: "workbench.action.terminal.sendSequence",
    weight: 200,
    when: t.when || Or.focus,
    primary: t.primary,
    mac: t.mac,
    linux: t.linux,
    win: t.win,
    handler: g3m,
    args: {
      text: e
    }
  });
}
Ho && P9("", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), AE.negate()),
  primary: Me.CtrlCmd | ve.KeyV
}), P9("\x1B[24~a", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), Or.terminalShellIntegrationEnabled, he.equals("config.terminal.integrated.enableWin32InputMode", !1), AE.negate()),
  primary: Me.CtrlCmd | ve.Space,
  mac: {
    primary: Me.WinCtrl | ve.Space
  }
}), P9("\x1B[24~b", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), Or.terminalShellIntegrationEnabled, he.equals("config.terminal.integrated.enableWin32InputMode", !1), AE.negate()),
  primary: Me.Alt | ve.Space
}), P9("\x1B[24~c", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), Or.terminalShellIntegrationEnabled, he.equals("config.terminal.integrated.enableWin32InputMode", !1), AE.negate()),
  primary: Me.Shift | ve.Enter
}), P9("\x1B[24~d", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), Or.terminalShellIntegrationEnabled, he.equals("config.terminal.integrated.enableWin32InputMode", !1), AE.negate()),
  mac: {
    primary: Me.Shift | Me.CtrlCmd | ve.RightArrow
  }
}), P9("\x1B[1;2H", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), he.equals("config.terminal.integrated.enableWin32InputMode", !1)),
  mac: {
    primary: Me.Shift | Me.CtrlCmd | ve.LeftArrow
  }
}), P9("\x1B[1;5A", {
  when: he.and(Or.focus),
  primary: Me.Alt | ve.UpArrow
}), P9("\x1B[1;5B", {
  when: he.and(Or.focus),
  primary: Me.Alt | ve.DownArrow
}), P9("\x1B" + (Di ? "f" : "[1;5C"), {
  when: he.and(Or.focus),
  primary: Me.Alt | ve.RightArrow
}), P9("\x1B" + (Di ? "b" : "[1;5D"), {
  when: he.and(Or.focus),
  primary: Me.Alt | ve.LeftArrow
}), P9("", {
  when: he.and(Or.focus, AE),
  primary: Me.CtrlCmd | Me.Alt | ve.KeyR,
  mac: {
    primary: Me.WinCtrl | Me.Alt | ve.KeyR
  }
}), P9("\x07", {
  when: Or.focus,
  primary: Me.CtrlCmd | Me.Alt | ve.KeyG,
  mac: {
    primary: Me.WinCtrl | Me.Alt | ve.KeyG
  }
}), tN && P9("", {
  when: he.and(Or.focus),
  primary: Me.WinCtrl | ve.KeyC
}), P9("", {
  primary: Me.CtrlCmd | ve.Backspace,
  mac: {
    primary: Me.Alt | ve.Backspace
  }
}), Ho && P9("\b", {
  when: he.and(Or.focus, he.equals("terminalShellType", "cmd")),
  primary: Me.CtrlCmd | ve.Backspace
}), P9("\x1Bd", {
  primary: Me.CtrlCmd | ve.Delete,
  mac: {
    primary: Me.Alt | ve.Delete
  }
}), P9("", {
  mac: {
    primary: Me.CtrlCmd | ve.Backspace
  }
}), P9("", {
  mac: {
    primary: Me.CtrlCmd | ve.LeftArrow
  }
}), P9("", {
  mac: {
    primary: Me.CtrlCmd | ve.RightArrow
  }
}), P9("\0", {
  primary: Me.CtrlCmd | Me.Shift | ve.Digit2,
  mac: {
    primary: Me.WinCtrl | Me.Shift | ve.Digit2
  }
}), P9("", {
  primary: Me.CtrlCmd | Me.Shift | ve.Digit6,
  mac: {
    primary: Me.WinCtrl | Me.Shift | ve.Digit6
  }
}), I(), Jt(), gn(), Ct(), Hr(), we(), qn(), ut(), Sn(), dn(), nt(), Tw(), wB(), E4(), jI(), $ar(), Mn(), I(), Jt(), Ct(), we(), ga(), Ls(), Sn(), nt(), Vn(), rf(), oc(), $ar(), I(), br(), jy(), Ky();
var f3m = class {
    constructor(e, t) {
      this.leadingLineContent = e, this.characterCountDelta = t;
    }
  },
  FIk = class {
    constructor(e, t, n) {
      this._items = e, this._lineContext = t, this._rawCompareFn = n, this._refilterKind = 1, this._fuzzyScoreOptions = {
        ...w5t.default,
        firstMatchCanBeWeak: !0
      }, this._options = {};
    }
    get items() {
      return this._ensureCachedState(), this._filteredItems;
    }
    get stats() {
      return this._ensureCachedState(), this._stats;
    }
    get lineContext() {
      return this._lineContext;
    }
    set lineContext(e) {
      (this._lineContext.leadingLineContent !== e.leadingLineContent || this._lineContext.characterCountDelta !== e.characterCountDelta) && (this._refilterKind = this._lineContext.characterCountDelta < e.characterCountDelta && this._filteredItems ? 2 : 1, this._lineContext = e);
    }
    forceRefilterAll() {
      this._refilterKind = 1;
    }
    _ensureCachedState() {
      this._refilterKind !== 0 && this._createCachedState();
    }
    _createCachedState() {
      const e = [],
        {
          leadingLineContent: t,
          characterCountDelta: n
        } = this._lineContext;
      let i = "",
        r = "";
      const s = this._refilterKind === 1 ? this._items : this._filteredItems,
        o = [],
        a = !this._options.filterGraceful || s.length > 2e3 ? l6e : oJc;
      for (let c = 0; c < s.length; c++) {
        const l = s[c];
        if (l.isInvalid) continue;
        const u = l.completion.replacementLength,
          h = u + n;
        if (i.length !== h && (i = h === 0 ? "" : t.slice(-h), r = i.toLowerCase()), l.word = i, h === 0) l.score = LV.Default;else {
          let p = 0;
          for (; p < u;) {
            const g = i.charCodeAt(p);
            if (g === Cn.Space || g === Cn.Tab) p += 1;else break;
          }
          if (p >= h) l.score = LV.Default;else {
            const g = a(i, r, p, l.textLabel, l.labelLow, 0, this._fuzzyScoreOptions);
            if (!g && i !== "") continue;
            l.score = g || LV.Default;
          }
        }
        l.idx = c, o.push(l), e.push(l.textLabel.length);
      }
      this._filteredItems = o.sort(this._rawCompareFn?.bind(void 0, t)), this._refilterKind = 0, this._stats = {
        pLabelLen: e.length ? Vbi(e.length - .85, e, (c, l) => c - l) : 0
      };
    }
  };
I(), Jt(), NV(), okn(), I(), Jt(), Cse(), Si(), Ct(), Ky(), we(), Ar(), us(), Gl(), El(), VD(), Qt(), Wi();
function v3m(e) {
  return `simple-suggest-aria-id-${e}`;
}
var XMa = class {
  constructor(e, t, n, i, r) {
    this._getFontInfo = e, this._onDidFontConfigurationChange = t, this._themeService = n, this._modelService = i, this._languageService = r, this._onDidToggleDetails = new be(), this.onDidToggleDetails = this._onDidToggleDetails.event, this._disposables = new We(), this.templateId = "suggestion";
  }
  dispose() {
    this._onDidToggleDetails.dispose(), this._disposables.dispose();
  }
  renderTemplate(e) {
    const t = new We(),
      n = e;
    n.classList.add("show-file-icons");
    const i = Ze(e, ze(".icon")),
      r = Ze(i, ze("span.colorspan")),
      s = Ze(e, ze(".contents")),
      o = Ze(s, ze(".main")),
      a = Ze(o, ze(".icon-label.codicon")),
      c = Ze(o, ze("span.left")),
      l = Ze(o, ze("span.right")),
      u = new oG(c, {
        supportHighlights: !0,
        supportIcons: !0
      });
    t.add(u);
    const h = Ze(c, ze("span.signature-label")),
      p = Ze(c, ze("span.qualifier-label")),
      g = Ze(l, ze("span.details-label")),
      f = () => {
        const {
            fontFamily: b,
            fontSize: y,
            lineHeight: w,
            fontWeight: E,
            letterSpacing: x
          } = this._getFontInfo(),
          A = `${y}px`,
          M = `${w}px`,
          D = `${x}px`;
        n.style.fontSize = A, n.style.fontWeight = E, n.style.letterSpacing = D, o.style.fontFamily = b, o.style.fontFeatureSettings = "", o.style.lineHeight = M, i.style.height = M, i.style.width = M;
      };
    return f(), this._disposables.add(this._onDidFontConfigurationChange(() => f())), {
      root: n,
      left: c,
      right: l,
      icon: i,
      colorspan: r,
      iconLabel: u,
      iconContainer: a,
      parametersLabel: h,
      qualifierLabel: p,
      detailsLabel: g,
      disposables: t
    };
  }
  renderElement(e, t, n) {
    const {
      completion: i
    } = e;
    n.root.id = v3m(t), n.colorspan.style.backgroundColor = "";
    const r = {
      labelEscapeNewLines: !0,
      matches: LE(e.score)
    };
    if (i.kindLabel === "File" && this._themeService.getFileIconTheme().hasFileIcons) {
      n.icon.className = "icon hide", n.iconContainer.className = "icon hide";
      const s = w1(this._modelService, this._languageService, Ae.from({
          scheme: "fake",
          path: e.textLabel
        }), Mg.FILE),
        o = w1(this._modelService, this._languageService, Ae.from({
          scheme: "fake",
          path: i.detail
        }), Mg.FILE);
      r.extraClasses = s.length > o.length ? s : o;
    } else i.kindLabel === "Folder" && this._themeService.getFileIconTheme().hasFolderIcons ? (n.icon.className = "icon hide", n.iconContainer.className = "icon hide", r.extraClasses = [w1(this._modelService, this._languageService, Ae.from({
      scheme: "fake",
      path: e.textLabel
    }), Mg.FOLDER), w1(this._modelService, this._languageService, Ae.from({
      scheme: "fake",
      path: i.detail
    }), Mg.FOLDER)].flat()) : (n.icon.className = "icon hide", n.iconContainer.className = "", n.iconContainer.classList.add("suggest-icon", ...Ft.asClassNameArray(i.icon || Oe.symbolText)));
    n.iconLabel.setLabel(e.textLabel, void 0, r), typeof i.label == "string" ? (n.parametersLabel.textContent = "", n.detailsLabel.textContent = ZMa(i.detail || ""), n.root.classList.add("string-label")) : (n.parametersLabel.textContent = ZMa(i.label.detail || ""), n.detailsLabel.textContent = ZMa(i.label.description || ""), n.root.classList.remove("string-label")), Jg(n.detailsLabel), n.right.classList.remove("can-expand-details");
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
};
XMa = re([C(2, Gr), C(3, yc), C(4, gc)], XMa);
function ZMa(e) {
  return e.replace(/\r\n|\r|\n/g, "");
}
gn(), Ct(), we(), mA(), ut(), nt(), Sn(), Vn(), I(), Jt(), kx(), Si(), Ar(), Ct(), we(), okn(), ut(), kg(), P5(), nt();
function _3m(e) {
  return !!e && !!(e.completion.documentation || e.completion.detail && e.completion.detail !== e.completion.label);
}
var BIk = "suggest-details",
  QMa = class {
    constructor(e, t, n, i) {
      this._getFontInfo = e, this._getAdvancedExplainModeDetails = n, this._onDidClose = new be(), this.onDidClose = this._onDidClose.event, this._onDidChangeContents = new be(), this.onDidChangeContents = this._onDidChangeContents.event, this._disposables = new We(), this._renderDisposeable = this._disposables.add(new We()), this._borderWidth = 1, this._size = new Pc(330, 0), this.domNode = ze(".suggest-details"), this.domNode.classList.add("no-docs"), this._markdownRenderer = i.createInstance(b2, {}), this._body = ze(".body"), this._scrollbar = new JO(this._body, {
        alwaysConsumeMouseWheel: !0
      }), Ze(this.domNode, this._scrollbar.getDomNode()), this._disposables.add(this._scrollbar), this._header = Ze(this._body, ze(".header")), this._close = Ze(this._header, ze("span" + Ft.asCSSSelector(Oe.close))), this._close.title = k(13019, null), this._close.role = "button", this._close.tabIndex = -1, this._type = Ze(this._header, ze("p.type")), this._docs = Ze(this._body, ze("p.docs")), this._configureFont(), this._disposables.add(t(() => this._configureFont()));
    }
    _configureFont() {
      const e = this._getFontInfo(),
        t = e.fontFamily,
        n = e.fontSize,
        i = e.lineHeight,
        r = e.fontWeight,
        s = `${n}px`,
        o = `${i}px`;
      this.domNode.style.fontSize = s, this.domNode.style.lineHeight = `${i / n}`, this.domNode.style.fontWeight = r, this._type.style.fontFamily = t, this._close.style.height = o, this._close.style.width = o;
    }
    dispose() {
      this._disposables.dispose(), this._onDidClose.dispose(), this._onDidChangeContents.dispose();
    }
    getLayoutInfo() {
      const e = this._getFontInfo().lineHeight,
        t = this._borderWidth,
        n = t * 2;
      return {
        lineHeight: e,
        borderWidth: t,
        borderHeight: n,
        verticalPadding: 22,
        horizontalPadding: 14
      };
    }
    renderLoading() {
      this._type.textContent = k(13020, null), this._docs.textContent = "", this.domNode.classList.remove("no-docs", "no-type"), this.layout(this.size.width, this.getLayoutInfo().lineHeight * 2), this._onDidChangeContents.fire(this);
    }
    renderItem(e, t) {
      this._renderDisposeable.clear();
      let {
          detail: n,
          documentation: i
        } = e.completion,
        r = "";
      if (t) {
        if (r += `score: ${e.score[0]}
`, r += `prefix: ${e.word ?? "(no prefix)"}
`, r += `replacementIndex: ${e.completion.replacementIndex}
`, r += `replacementLength: ${e.completion.replacementLength}
`, r += `index: ${e.idx}
`, this._getAdvancedExplainModeDetails) {
          const s = this._getAdvancedExplainModeDetails();
          s && (r += `${s}
`);
        }
        n = `Provider: ${e.completion.provider}`, i = new Lc().appendCodeblock("empty", r);
      }
      if (!t && !_3m(e)) {
        this.clearContents();
        return;
      }
      if (this.domNode.classList.remove("no-docs", "no-type"), n) {
        const s = n.length > 1e5 ? `${n.substr(0, 1e5)}\u2026` : n;
        this._type.textContent = s, this._type.title = s, Jg(this._type), this._type.classList.toggle("auto-wrap", !/\r?\n^\s+/gmi.test(s));
      } else Hd(this._type), this._type.title = "", xp(this._type), this.domNode.classList.add("no-type");
      if (Hd(this._docs), typeof i == "string") this._docs.classList.remove("markdown-docs"), this._docs.textContent = i;else if (i) {
        this._docs.classList.add("markdown-docs"), Hd(this._docs);
        const s = this._markdownRenderer.render(i, {
          asyncRenderCallback: () => {
            this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight), this._onDidChangeContents.fire(this);
          }
        });
        this._docs.appendChild(s.element), this._renderDisposeable.add(s);
      }
      this.domNode.classList.toggle("detail-and-doc", !!n && !!i), this.domNode.style.userSelect = "text", this.domNode.tabIndex = -1, this._close.onmousedown = s => {
        s.preventDefault(), s.stopPropagation();
      }, this._close.onclick = s => {
        s.preventDefault(), s.stopPropagation(), this._onDidClose.fire();
      }, this._body.scrollTop = 0, this.layout(this._size.width, this._type.clientHeight + this._docs.clientHeight + this.getLayoutInfo().verticalPadding), this._onDidChangeContents.fire(this);
    }
    clearContents() {
      this.domNode.classList.add("no-docs"), this._type.textContent = "", this._docs.textContent = "";
    }
    get isEmpty() {
      return this.domNode.classList.contains("no-docs");
    }
    get size() {
      return this._size;
    }
    layout(e, t) {
      const n = new Pc(e, t);
      Pc.equals(n, this._size) || (this._size = n, y3t(this.domNode, e, t)), this._scrollbar.scanDomNode();
    }
    scrollDown(e = 8) {
      this._body.scrollTop += e;
    }
    scrollUp(e = 8) {
      this._body.scrollTop -= e;
    }
    scrollTop() {
      this._body.scrollTop = 0;
    }
    scrollBottom() {
      this._body.scrollTop = this._body.scrollHeight;
    }
    pageDown() {
      this.scrollDown(80);
    }
    pageUp() {
      this.scrollUp(80);
    }
    set borderWidth(e) {
      this._borderWidth = e;
    }
    get borderWidth() {
      return this._borderWidth;
    }
    focus() {
      this.domNode.focus();
    }
  };
QMa = re([C(3, wt)], QMa);
var UIk = class {
  constructor(e, t) {
    this.widget = e, this._container = t, this._disposables = new We(), this._added = !1, this._resizable = this._disposables.add(new n9t()), this._resizable.domNode.classList.add("suggest-details-container"), this._resizable.domNode.appendChild(e.domNode), this._resizable.enableSashes(!1, !0, !0, !1);
    let n,
      i,
      r = 0,
      s = 0;
    this._disposables.add(this._resizable.onDidWillResize(() => {
      n = this._topLeft, i = this._resizable.size;
    })), this._disposables.add(this._resizable.onDidResize(o => {
      if (n && i) {
        this.widget.layout(o.dimension.width, o.dimension.height);
        let a = !1;
        o.west && (s = i.width - o.dimension.width, a = !0), o.north && (r = i.height - o.dimension.height, a = !0), a && this._applyTopLeft({
          top: n.top + r,
          left: n.left + s
        });
      }
      o.done && (n = void 0, i = void 0, r = 0, s = 0, this._userSize = o.dimension);
    })), this._disposables.add(this.widget.onDidChangeContents(() => {
      this._anchorBox && this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size);
    }));
  }
  dispose() {
    this.widget.dispose(), this._disposables.dispose(), this.hide();
  }
  getId() {
    return "suggest.details";
  }
  getDomNode() {
    return this._resizable.domNode;
  }
  show() {
    this._added || (this._container.appendChild(this._resizable.domNode), this._added = !0);
  }
  hide(e = !1) {
    this._resizable.clearSashHoverState(), this._added && (this._container.removeChild(this._resizable.domNode), this._added = !1, this._anchorBox = void 0), e && (this._userSize = void 0, this.widget.clearContents());
  }
  placeAtAnchor(e) {
    const t = e.getBoundingClientRect();
    this._anchorBox = t, this.widget.layout(this._resizable.size.width, this._resizable.size.height), this._placeAtAnchor(this._anchorBox, this._userSize ?? this.widget.size);
  }
  _placeAtAnchor(e, t) {
    const n = wV(this.getDomNode().ownerDocument.body),
      i = this.widget.getLayoutInfo(),
      r = new Pc(220, 2 * i.lineHeight),
      s = e.top,
      o = (function () {
        const E = n.width - (e.left + e.width + i.borderWidth + i.horizontalPadding),
          x = -i.borderWidth + e.left + e.width,
          A = new Pc(E, n.height - e.top - i.borderHeight - i.verticalPadding),
          M = A.with(void 0, e.top + e.height - i.borderHeight - i.verticalPadding);
        return {
          top: s,
          left: x,
          fit: E - t.width,
          maxSizeTop: A,
          maxSizeBottom: M,
          minSize: r.with(Math.min(E, r.width))
        };
      })(),
      a = (function () {
        const E = e.left - i.borderWidth - i.horizontalPadding,
          x = Math.max(i.horizontalPadding, e.left - t.width - i.borderWidth),
          A = new Pc(E, n.height - e.top - i.borderHeight - i.verticalPadding),
          M = A.with(void 0, e.top + e.height - i.borderHeight - i.verticalPadding);
        return {
          top: s,
          left: x,
          fit: E - t.width,
          maxSizeTop: A,
          maxSizeBottom: M,
          minSize: r.with(Math.min(E, r.width))
        };
      })(),
      c = (function () {
        const E = e.left,
          x = -i.borderWidth + e.top + e.height,
          A = new Pc(e.width - i.borderHeight, n.height - e.top - e.height - i.verticalPadding);
        return {
          top: x,
          left: E,
          fit: A.height - t.height,
          maxSizeBottom: A,
          maxSizeTop: A,
          minSize: r.with(A.width)
        };
      })(),
      l = [o, a, c],
      u = l.find(E => E.fit >= 0) ?? l.sort((E, x) => x.fit - E.fit)[0],
      h = e.top + e.height - i.borderHeight;
    let p,
      g = t.height;
    const f = Math.max(u.maxSizeTop.height, u.maxSizeBottom.height);
    g > f && (g = f);
    let v;
    g <= u.maxSizeTop.height ? (p = !0, v = u.maxSizeTop) : (p = !1, v = u.maxSizeBottom);
    let {
      top: b,
      left: y
    } = u;
    !p && g > e.height && (b = h - g);
    const w = this._container;
    if (w) {
      const E = w.getBoundingClientRect();
      b -= E.top, y -= E.left;
    }
    this._applyTopLeft({
      left: y,
      top: b
    }), this._resizable.enableSashes(!p, u === o, p, u !== o), this._resizable.minSize = u.minSize, this._resizable.maxSize = v, this._resizable.layout(g, Math.min(v.width, t.width)), this.widget.layout(this._resizable.size.width, this._resizable.size.height);
  }
  _applyTopLeft(e) {
    this._topLeft = e, this._resizable.domNode.style.top = `${e.top}px`, this._resizable.domNode.style.left = `${e.left}px`, this._resizable.domNode.style.position = "absolute";
  }
};
dn(), Ls(), gS();