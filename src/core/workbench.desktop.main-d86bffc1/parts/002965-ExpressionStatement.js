o0a.ID = E9.ID, yn.as(Bh.EditorFactory).registerEditorSerializer(o0a.ID, o0a), un(mot, n9b, 1), un(TZo, t9b, 1), Ye(class extends vt {
  constructor() {
    super({
      id: "_interactive.open",
      title: De(7396, "Open Interactive Window"),
      f1: !1,
      category: JGe,
      metadata: {
        description: k(7386, null),
        args: [{
          name: "showOptions",
          description: "Show Options",
          schema: {
            type: "object",
            properties: {
              viewColumn: {
                type: "number",
                default: -1
              },
              preserveFocus: {
                type: "boolean",
                default: !0
              }
            }
          }
        }, {
          name: "resource",
          description: "Interactive resource Uri",
          isOptional: !0
        }, {
          name: "controllerId",
          description: "Notebook controller Id",
          isOptional: !0
        }, {
          name: "title",
          description: "Notebook editor title",
          isOptional: !0
        }]
      }
    });
  }
  async run(e, t, n, i, r) {
    const s = e.get(hn),
      o = e.get(ys),
      a = e.get(mot),
      c = e.get(ZF),
      l = e.get(Gn),
      u = e.get(qt),
      h = eHe(o, u, typeof t == "number" ? t : t?.viewColumn),
      p = {
        activation: YU.PRESERVE,
        preserveFocus: typeof t != "number" ? t?.preserveFocus ?? !1 : !1
      };
    if (n && o1(n) === ".interactive") {
      l.debug("Open interactive window from resource:", n.toString());
      const x = Ae.revive(n),
        A = s.findEditors(x).filter(M => M.editor instanceof E9 && M.editor.resource?.toString() === x.toString());
      if (A.length) {
        l.debug("Find existing interactive window:", n.toString());
        const M = A[0].editor,
          D = A[0].groupId,
          O = (await s.openEditor(M, p, D))?.getControl();
        return {
          notebookUri: M.resource,
          inputUri: M.inputResource,
          notebookEditorId: O?.notebookEditor?.getId()
        };
      }
    }
    const g = new Set();
    s.getEditors(1).forEach(x => {
      x.editor.resource && g.add(x.editor.resource.toString());
    });
    let f,
      v,
      b = 1;
    do f = Ae.from({
      scheme: ft.untitled,
      path: `/Interactive-${b}.interactive`
    }), v = Ae.from({
      scheme: ft.vscodeInteractiveInput,
      path: `/InteractiveInput-${b}`
    }), b++; while (g.has(f.toString()));
    if (E9.setName(f, r), l.debug("Open new interactive window:", f.toString(), v.toString()), i) {
      const A = c.getMatchingKernel({
        uri: f,
        notebookType: "interactive"
      }).all.find(M => M.id === i);
      A && c.preselectKernelForNotebook(A, {
        uri: f,
        notebookType: "interactive"
      });
    }
    a.clearHistory(f);
    const y = {
        resource: f,
        options: p
      },
      E = (await s.openEditor(y, h))?.getControl();
    return l.debug("New interactive window opened. Notebook editor id", E?.notebookEditor?.getId()), {
      notebookUri: f,
      inputUri: v,
      notebookEditorId: E?.notebookEditor?.getId()
    };
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.execute",
      title: De(7397, "Execute Code"),
      category: JGe,
      keybinding: [{
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.interactive")),
        primary: Me.CtrlCmd | ve.Enter,
        weight: v7
      }, {
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.interactive"), he.equals("config.interactiveWindow.executeWithShiftEnter", !0)),
        primary: Me.Shift | ve.Enter,
        weight: v7
      }, {
        when: he.and(eK, he.equals("activeEditor", "workbench.editor.interactive"), he.equals("config.interactiveWindow.executeWithShiftEnter", !1)),
        primary: ve.Enter,
        weight: v7
      }],
      menu: [{
        id: Le.InteractiveInputExecute
      }],
      icon: Lnn,
      f1: !1,
      metadata: {
        description: "Execute the Contents of the Input Box",
        args: [{
          name: "resource",
          description: "Interactive resource Uri",
          isOptional: !0
        }]
      }
    });
  }
  async run(e, t) {
    const n = e.get(hn),
      i = e.get(wL),
      r = e.get(mot),
      s = e.get(LH);
    let o;
    if (t) {
      const a = Ae.revive(t),
        c = n.findEditors(a);
      for (const l of c) if (l.editor.typeId === E9.ID) {
        o = (await n.openEditor(l.editor, l.groupId))?.getControl();
        break;
      }
    } else o = n.activeEditorPane?.getControl();
    if (o && _ce(o) && o.notebookEditor) {
      const a = o.notebookEditor.textModel,
        c = o.activeCodeEditor?.getModel(),
        u = o.notebookEditor.activeKernel?.supportedLanguages[0] ?? ky;
      if (a && c && o.activeCodeEditor) {
        const h = a.length,
          p = c.getValue();
        if (S5(p)) return;
        r.replaceLast(a.uri, p), r.addToHistory(a.uri, ""), c.setValue("");
        const g = o.notebookEditor.notebookOptions.getDisplayOptions().interactiveWindowCollapseCodeCells === "fromEditor" ? {
          inputCollapsed: !1,
          outputCollapsed: !1
        } : void 0;
        await i.apply([new Ype(a.uri, {
          editType: 1,
          index: h,
          count: 0,
          cells: [{
            cellKind: eu.Code,
            mime: void 0,
            language: u,
            source: p,
            outputs: [],
            metadata: {},
            collapseState: g
          }]
        })]);
        const f = {
          start: h,
          end: h + 1
        };
        o.notebookEditor.revealCellRangeInView(f), await o.notebookEditor.executeNotebookCells(o.notebookEditor.getCellsInRange({
          start: h,
          end: h + 1
        }));
        const v = s.getNotebookEditor(o.notebookEditor.getId());
        v && (v.setSelections([f]), v.setFocus(f));
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.input.clear",
      title: De(7398, "Clear the interactive window input editor contents"),
      category: JGe,
      f1: !1
    });
  }
  async run(e) {
    const n = e.get(hn).activeEditorPane?.getControl();
    if (n && _ce(n) && n.notebookEditor) {
      const i = n.notebookEditor.textModel,
        r = n.activeCodeEditor,
        s = r?.getModel()?.getFullModelRange();
      i && r && s && r.executeEdits("", [Iv.replace(s, null)]);
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.history.previous",
      title: De(7399, "Previous value in history"),
      category: JGe,
      f1: !1,
      keybinding: {
        when: he.and(wct.notEqualsTo("bottom"), wct.notEqualsTo("none"), Um.Visible.toNegated()),
        primary: ve.UpArrow,
        weight: 200
      },
      precondition: he.and(eK, dv.negate())
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = e.get(mot),
      i = t.activeEditorPane?.getControl();
    if (i && _ce(i) && i.notebookEditor) {
      const r = i.notebookEditor.textModel,
        s = i.activeCodeEditor?.getModel();
      if (r && s) {
        const o = n.getPreviousValue(r.uri);
        o && s.setValue(o);
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.history.next",
      title: De(7400, "Next value in history"),
      category: JGe,
      f1: !1,
      keybinding: {
        when: he.and(wct.notEqualsTo("top"), wct.notEqualsTo("none"), Um.Visible.toNegated()),
        primary: ve.DownArrow,
        weight: 200
      },
      precondition: he.and(eK, dv.negate())
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = e.get(mot),
      i = t.activeEditorPane?.getControl();
    if (i && _ce(i) && i.notebookEditor) {
      const r = i.notebookEditor.textModel,
        s = i.activeCodeEditor?.getModel();
      if (r && s) {
        const o = n.getNextValue(r.uri);
        o !== null && s.setValue(o);
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.scrollToTop",
      title: k(7387, null),
      keybinding: {
        when: he.equals("activeEditor", "workbench.editor.interactive"),
        primary: Me.CtrlCmd | ve.Home,
        mac: {
          primary: Me.CtrlCmd | ve.UpArrow
        },
        weight: 200
      },
      category: JGe
    });
  }
  async run(e) {
    const n = e.get(hn).activeEditorPane?.getControl();
    if (n && _ce(n) && n.notebookEditor) {
      if (n.notebookEditor.getLength() === 0) return;
      n.notebookEditor.revealCellRangeInView({
        start: 0,
        end: 1
      });
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.scrollToBottom",
      title: k(7388, null),
      keybinding: {
        when: he.equals("activeEditor", "workbench.editor.interactive"),
        primary: Me.CtrlCmd | ve.End,
        mac: {
          primary: Me.CtrlCmd | ve.DownArrow
        },
        weight: 200
      },
      category: JGe
    });
  }
  async run(e) {
    const n = e.get(hn).activeEditorPane?.getControl();
    if (n && _ce(n) && n.notebookEditor) {
      if (n.notebookEditor.getLength() === 0) return;
      const i = n.notebookEditor.getLength();
      n.notebookEditor.revealCellRangeInView({
        start: i - 1,
        end: i
      });
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.input.focus",
      title: De(7401, "Focus Input Editor"),
      category: JGe,
      menu: {
        id: Le.CommandPalette,
        when: w1m
      },
      keybinding: {
        when: he.and(eK, dv),
        weight: 205,
        primary: Me.CtrlCmd | ve.DownArrow
      }
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = t.activeEditorPane?.getControl();
    if (n && _ce(n) && n.notebookEditor) t.activeEditorPane?.focus();else {
      const i = t.getEditors(0),
        r = ba.find(i, s => s.editor.typeId === E9.ID);
      if (r) {
        const s = r.editor,
          o = r.groupId,
          c = (await t.openEditor(s, o))?.getControl();
        c && _ce(c) && c.notebookEditor && t.activeEditorPane?.focus();
      }
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "interactive.history.focus",
      title: De(7402, "Focus History"),
      category: JGe,
      menu: {
        id: Le.CommandPalette,
        when: he.equals("activeEditor", "workbench.editor.interactive")
      },
      keybinding: [{
        when: he.and(wct.notEqualsTo("bottom"), wct.notEqualsTo("none")),
        weight: 205,
        primary: Me.CtrlCmd | ve.UpArrow
      }, {
        when: he.or(xve, Ips),
        weight: 200,
        primary: Me.CtrlCmd | ve.UpArrow
      }],
      precondition: he.and(eK, dv.negate())
    });
  }
  async run(e) {
    const n = e.get(hn).activeEditorPane?.getControl();
    n && _ce(n) && n.notebookEditor && n.notebookEditor.focus();
  }
}), Nt("interactive.activeCodeBorder", {
  dark: Ebn(f0e, f0e, "#007acc"),
  light: Ebn(f0e, f0e, "#007acc"),
  hcDark: hc,
  hcLight: hc
}, k(7389, null)), Nt("interactive.inactiveCodeBorder", {
  dark: Ebn(WW, WW, "#37373D"),
  light: Ebn(WW, WW, "#E4E6F1"),
  hcDark: Az,
  hcLight: Az
}, k(7390, null)), yn.as(gu.Configuration).registerConfiguration({
  id: "interactiveWindow",
  order: 100,
  type: "object",
  properties: {
    [_Fe.interactiveWindowAlwaysScrollOnNewCell]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7391, null)
    },
    [Kr.InteractiveWindowPromptToSave]: {
      type: "boolean",
      default: !1,
      markdownDescription: k(7392, null)
    },
    [_Fe.executeWithShiftEnter]: {
      type: "boolean",
      default: !1,
      markdownDescription: k(7393, null),
      tags: ["replExecute"]
    },
    [_Fe.showExecutionHint]: {
      type: "boolean",
      default: !0,
      markdownDescription: k(7394, null),
      tags: ["replExecute"]
    }
  }
}), I(), Ct(), Hr(), we(), lc(), f2(), Ui(), Ls(), Ir(), Qt(), jT(), ut(), ni(), Sn(), dn(), wm(), nt(), ob(), pr(), W0(), ms(), Nc(), qx(), $i(), mc(), Op(), I(), Jt(), cw(), gS(), p5t(), gn(), Si(), dw(), Ct(), fkn(), Hr(), we(), Ls(), Ar(), Qt(), Dv(), Cc(), kd(), KP(), d1(), rr(), wd(), Vp(), Ih(), Gl(), L_(), ut(), QT(), mm(), ni(), Lp(), Sn(), dn(), ka(), X1e(), yu(), nt(), XC(), ao(), Em(), Xn(), lo(), Vn(), oc(), us(), bd(), $i(), Op(), I(), ut(), Hr(), Jt(), jg(), vXe(), Sn(), wi(), Ar(), oc(), ka(), di(), we(), OE(), ao(), rf(), Ff(), yu(), dn();
var IAm = ze,
  Iin = class extends YP {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(e, t, n), this.context = e, this.debugService = i, this.configurationService = r, this.commandService = s, this.contextService = o, this.keybindingService = c, this.hoverService = l, this.contextKeyService = u, this.debugOptions = [], this.selected = 0, this.providers = [], this._renderListeners = this._register(new We()), this.selectBox = this._register(new g6e([], -1, a, m0e, {
        ariaLabel: k(5603, null)
      })), this.selectBox.setFocusable(!1), this.registerListeners();
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("launch") && this.updateOptions();
      })), this._register(this.debugService.getConfigurationManager().onDidSelectConfiguration(() => {
        this.updateOptions();
      }));
    }
    render(e) {
      this._renderListeners.clear(), this.container = e, e.classList.add("start-debug-action-item"), this.start = Ze(e, IAm(Ft.asCSSSelector(UTm)));
      const t = this.keybindingService.lookupKeybinding(this.action.id)?.getLabel(),
        n = t ? ` (${t})` : "",
        i = this.action.label + n;
      this._register(this.hoverService.setupManagedHover(dh("mouse"), this.start, i)), this.start.setAttribute("role", "button"), this._setAriaLabel(i), this._renderListeners.add(Yt(this.start, On.CLICK, () => {
        this.start.blur(), this.debugService.state !== 1 && this.actionRunner.run(this.action, this.context);
      })), this._renderListeners.add(Yt(this.start, On.MOUSE_DOWN, a => {
        this.action.enabled && a.button === 0 && this.start.classList.add("active");
      })), this._renderListeners.add(Yt(this.start, On.MOUSE_UP, () => {
        this.start.classList.remove("active");
      })), this._renderListeners.add(Yt(this.start, On.MOUSE_OUT, () => {
        this.start.classList.remove("active");
      })), this._renderListeners.add(Yt(this.start, On.KEY_DOWN, a => {
        const c = new Cu(a);
        c.equals(ve.RightArrow) && (this.start.tabIndex = -1, this.selectBox.focus(), c.stopPropagation());
      })), this._renderListeners.add(this.selectBox.onDidSelect(async a => {
        const c = this.debugOptions[a.index];
        (c.handler ? await c.handler() : !1) ? this.selected = a.index : this.selectBox.select(this.selected);
      }));
      const r = IAm(".configuration");
      this.selectBox.render(Ze(e, r)), this._renderListeners.add(Yt(r, On.KEY_DOWN, a => {
        const c = new Cu(a);
        c.equals(ve.LeftArrow) && (this.selectBox.setFocusable(!1), this.start.tabIndex = 0, this.start.focus(), c.stopPropagation(), c.preventDefault());
      })), this.container.style.border = `1px solid ${Ps(EYe)}`, r.style.borderLeft = `1px solid ${Ps(EYe)}`, this.container.style.backgroundColor = Ps(ift);
      const s = this.debugService.getConfigurationManager(),
        o = () => s.getDynamicProviders().then(a => {
          a.length !== this.providers.length && (this.providers = a, this.updateOptions());
        });
      this._renderListeners.add(s.onDidChangeConfigurationProviders(o)), o(), this.updateOptions();
    }
    setActionContext(e) {
      this.context = e;
    }
    isEnabled() {
      return !0;
    }
    focus(e) {
      e ? this.selectBox.focus() : (this.start.tabIndex = 0, this.start.focus());
    }
    blur() {
      this.start.tabIndex = -1, this.selectBox.blur(), this.container.blur();
    }
    setFocusable(e) {
      e ? this.start.tabIndex = 0 : (this.start.tabIndex = -1, this.selectBox.setFocusable(!1));
    }
    updateOptions() {
      this.selected = 0, this.debugOptions = [];
      const e = this.debugService.getConfigurationManager(),
        t = this.contextService.getWorkbenchState() === 3;
      let n;
      const i = [];
      e.getAllConfigurations().forEach(({
        launch: r,
        name: s,
        presentation: o
      }) => {
        n !== o?.group && (n = o?.group, this.debugOptions.length && (this.debugOptions.push({
          label: Iin.SEPARATOR,
          handler: () => Promise.resolve(!1)
        }), i.push(this.debugOptions.length - 1))), s === e.selectedConfiguration.name && r === e.selectedConfiguration.launch && (this.selected = this.debugOptions.length);
        const a = t ? `${s} (${r.name})` : s;
        this.debugOptions.push({
          label: a,
          handler: async () => (await e.selectConfiguration(r, s), !0)
        });
      }), e.getRecentDynamicConfigurations().slice(0, 3).forEach(({
        name: r,
        type: s
      }) => {
        s === e.selectedConfiguration.type && e.selectedConfiguration.name === r && (this.selected = this.debugOptions.length), this.debugOptions.push({
          label: r,
          handler: async () => (await e.selectConfiguration(void 0, r, void 0, {
            type: s
          }), !0)
        });
      }), this.debugOptions.length === 0 && this.debugOptions.push({
        label: k(5604, null),
        handler: async () => !1
      }), this.debugOptions.push({
        label: Iin.SEPARATOR,
        handler: () => Promise.resolve(!1)
      }), i.push(this.debugOptions.length - 1), this.providers.forEach(r => {
        this.debugOptions.push({
          label: `${r.label}...`,
          handler: async () => {
            const s = await r.pick();
            return s ? (await e.selectConfiguration(s.launch, s.config.name, s.config, {
              type: r.type
            }), !0) : !1;
          }
        });
      }), e.getLaunches().filter(r => !r.hidden).forEach(r => {
        const s = t ? k(5605, null, r.name) : k(5606, null);
        this.debugOptions.push({
          label: s,
          handler: async () => (await this.commandService.executeCommand(oEr, r.uri.toString()), !1)
        });
      }), this.selectBox.setOptions(this.debugOptions.map((r, s) => ({
        text: r.label,
        isDisabled: i.indexOf(s) !== -1
      })), this.selected);
    }
    _setAriaLabel(e) {
      let t = e,
        n;
      this.configurationService.getValue("accessibility.verbosity.debug") && (n = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp", this.contextKeyService)?.getLabel() ?? void 0), n ? t = k(5607, null, t, n) : t = k(5608, null, t), this.start.ariaLabel = t;
    }
  };
Iin.SEPARATOR = "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500", Iin = re([C(3, nu), C(4, qt), C(5, Wn), C(6, ei), C(7, Mv), C(8, Yr), C(9, _a), C(10, Tn)], Iin);
var AXn = class extends MSn {
  constructor(e, t, n, i, r) {
    super(null, e, [], -1, i, m0e, {
      ariaLabel: k(5609, null)
    }), this.debugService = n, this.configurationService = r, this._register(this.debugService.getViewModel().onDidFocusSession(() => {
      const c = this.getSelectedSession();
      if (c) {
        const l = this.getSessions().indexOf(c);
        this.select(l);
      }
    }));
    const s = this._register(new We()),
      o = c => {
        const l = s.add(new We());
        l.add(c.onDidChangeName(() => this.update())), l.add(c.onDidEndAdapter(() => s.delete(l)));
      };
    this._register(this.debugService.onDidNewSession(c => {
      o(c), this.update();
    })), this.getSessions().forEach(o), this._register(this.debugService.onDidEndSession(() => this.update()));
    const a = t ? this.mapFocusedSessionToSelected(t) : void 0;
    this.update(a);
  }
  getActionContext(e, t) {
    return this.getSessions()[t];
  }
  update(e) {
    e || (e = this.getSelectedSession());
    const t = this.getSessions(),
      n = t.map(i => {
        const r = i.getLabel();
        return i.parentSession ? `\xA0\xA0${r}` : r;
      });
    this.setOptions(n.map(i => ({
      text: i
    })), e ? t.indexOf(e) : void 0);
  }
  getSelectedSession() {
    const e = this.debugService.getViewModel().focusedSession;
    return e ? this.mapFocusedSessionToSelected(e) : void 0;
  }
  getSessions() {
    const e = this.configurationService.getValue("debug").showSubSessionsInToolBar,
      t = this.debugService.getModel().getSessions();
    return e ? t : t.filter(n => !n.parentSession);
  }
  mapFocusedSessionToSelected(e) {
    const t = this.configurationService.getValue("debug").showSubSessionsInToolBar;
    for (; e.parentSession && !t;) e = e.parentSession;
    return e;
  }
};
AXn = re([C(2, nu), C(3, Mv), C(4, qt)], AXn), I(), Ky(), ZD(), GU();
var xAm = class Y8a {
  constructor() {
    this._parsedQueries = [];
  }
  set filterQuery(t) {
    if (this._parsedQueries = [], t = t.trim(), t && t !== "") {
      const n = A0t(t, ",").map(i => i.trim()).filter(i => !!i.length);
      for (const i of n) i.startsWith("\\") ? this._parsedQueries.push({
        type: "include",
        query: i.slice(1)
      }) : i.startsWith("!") ? this._parsedQueries.push({
        type: "exclude",
        query: i.slice(1)
      }) : this._parsedQueries.push({
        type: "include",
        query: i
      });
    }
  }
  filter(t, n) {
    if (t instanceof iEr || t instanceof YRt || t instanceof Yx) return bR.Visible;
    let i = !1,
      r = !1;
    const s = t.toString(!0);
    for (const {
      type: o,
      query: a
    } of this._parsedQueries) {
      if (o === "exclude" && Y8a.matchQuery(a, s)) return !1;
      o === "include" && (i = !0, Y8a.matchQuery(a, s) && (r = !0));
    }
    return i ? r : typeof n < "u" ? n : bR.Visible;
  }
};
xAm.matchQuery = kee;
var _ak = xAm;
I(), Jt(), QMe(), Pve(), Ff(), m6e(), Ky(), we(), ga(), Zp(), Ar(), ut(), ka(), yu(), nt(), xu(), rf(), $i();
var xme = ze,
  AAm = class Otg {
    get templateId() {
      return Otg.ID;
    }
    renderTemplate(t) {
      Ze(t, xme("span.arrow" + Ft.asCSSSelector(qQS)));
      const n = Ze(t, xme(".expression"));
      return {
        label: new nT(n)
      };
    }
    renderElement(t, n, i) {
      const r = t.element;
      i.label.set(r.value, LE(t.filterData));
    }
    disposeTemplate(t) {
      t.label.dispose();
    }
  };
AAm.ID = "replEvaluationInput";
var RAm = AAm,
  xin = class {
    constructor(e, t) {
      this.expressionRenderer = e, this.instaService = t;
    }
    get templateId() {
      return xin.ID;
    }
    renderTemplate(e) {
      e.classList.add("group");
      const t = Ze(e, xme(".output.expression.value-and-source")),
        n = Ze(t, xme("span.label")),
        i = this.instaService.createInstance($Er, t);
      return {
        label: n,
        source: i
      };
    }
    renderElement(e, t, n) {
      n.elementDisposable?.dispose();
      const i = e.element;
      Hd(n.label), n.elementDisposable = this.expressionRenderer.renderValue(n.label, i.name, {
        wasANSI: !0,
        session: e.element.session
      }), n.source.setSource(i.sourceData);
    }
    disposeTemplate(e) {
      e.elementDisposable?.dispose(), e.source.dispose();
    }
  };
xin.ID = "replGroup", xin = re([C(1, wt)], xin);
var MAm = class Ftg {
  constructor(t) {
    this.expressionRenderer = t;
  }
  get templateId() {
    return Ftg.ID;
  }
  renderTemplate(t) {
    const n = Ze(t, xme(".evaluation-result.expression"));
    return {
      value: Ze(n, xme("span.value")),
      elementStore: new We()
    };
  }
  renderElement(t, n, i) {
    i.elementStore.clear();
    const r = t.element;
    i.elementStore.add(this.expressionRenderer.renderValue(i.value, r, {
      colorize: !0,
      hover: !1,
      session: t.element.getSession()
    }));
  }
  disposeTemplate(t) {
    t.elementStore.dispose();
  }
};
MAm.ID = "replEvaluationResult";
var DAm = MAm,
  Ain = class {
    constructor(e, t) {
      this.expressionRenderer = e, this.instaService = t;
    }
    get templateId() {
      return Ain.ID;
    }
    renderTemplate(e) {
      const t = Object.create(null);
      e.classList.add("output");
      const n = Ze(e, xme(".output.expression.value-and-source"));
      return t.container = e, t.countContainer = Ze(n, xme(".count-badge-wrapper")), t.count = new $ue(t.countContainer, {}, kve), t.value = Ze(n, xme("span.value.label")), t.source = this.instaService.createInstance($Er, n), t.elementDisposable = new We(), t;
    }
    renderElement({
      element: e
    }, t, n) {
      n.elementDisposable.clear(), this.setElementCount(e, n), n.elementDisposable.add(e.onDidChangeCount(() => this.setElementCount(e, n))), Hd(n.value), n.value.className = "value";
      const i = e.expression?.valueLocationReference;
      n.elementDisposable.add(this.expressionRenderer.renderValue(n.value, e.value, {
        wasANSI: !0,
        session: e.session,
        locationReference: i,
        hover: !1
      })), n.value.classList.add(e.severity === Ws.Warning ? "warn" : e.severity === Ws.Error ? "error" : e.severity === Ws.Ignore ? "ignore" : "info"), n.source.setSource(e.sourceData), n.getReplElementSource = () => e.sourceData;
    }
    setElementCount(e, t) {
      e.count >= 2 ? (t.count.setCount(e.count), t.countContainer.hidden = !1) : t.countContainer.hidden = !0;
    }
    disposeTemplate(e) {
      e.source.dispose(), e.elementDisposable.dispose(), e.count.dispose();
    }
    disposeElement(e, t, n) {
      n.elementDisposable.clear();
    }
  };
Ain.ID = "outputReplElement", Ain = re([C(1, wt)], Ain);
var Rin = class extends sin {
  constructor(e, t, n, i) {
    super(t, n, i), this.expressionRenderer = e;
  }
  get templateId() {
    return Rin.ID;
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.elementDisposable.clear(), super.renderExpressionElement(i instanceof nEr ? i.expression : i, e, n);
  }
  renderExpression(e, t, n) {
    const i = e instanceof nEr;
    if (i || !e.name) {
      t.label.set("");
      const r = i ? e.expression : e;
      t.elementDisposable.add(this.expressionRenderer.renderValue(t.value, r, {
        colorize: !0,
        hover: !1,
        session: e.getSession()
      })), t.expression.classList.remove("nested-variable");
    } else t.elementDisposable.add(this.expressionRenderer.renderVariable(t, e, {
      showChanged: !0,
      highlights: n
    })), t.expression.classList.toggle("nested-variable", a0a(e));
  }
  getInputBoxOptions(e) {}
};
Rin.ID = "replVariable", Rin = re([C(1, nu), C(2, Mv), C(3, _a)], Rin);
var PAm = class Btg {
  constructor(t) {
    this.expressionRenderer = t;
  }
  get templateId() {
    return Btg.ID;
  }
  renderTemplate(t) {
    t.classList.add("output");
    const n = Ze(t, xme(".output.expression")),
      i = Ze(n, xme("span.name")),
      r = new nT(i),
      s = Ze(n, xme("span.value"));
    return {
      container: t,
      expression: n,
      name: i,
      label: r,
      value: s,
      elementStore: new We()
    };
  }
  renderElement(t, n, i) {
    i.elementStore.clear();
    const r = t.element;
    i.label.set(r.name ? `${r.name}:` : "", LE(t.filterData)), r.name ? i.name.textContent = `${r.name}:` : i.name.textContent = "", i.elementStore.add(this.expressionRenderer.renderValue(i.value, r.value, {
      hover: !1,
      session: t.element.getSession()
    }));
  }
  disposeTemplate(t) {
    t.elementStore.dispose(), t.label.dispose();
  }
};
PAm.ID = "rawObject";
var LAm = PAm;
function a0a(e) {
  return e instanceof Yx && (e.parent instanceof YRt || e.parent instanceof Yx);
}
var bak = class extends F0i {
  constructor(e, t) {
    super(), this.configurationService = e, this.replOptions = t;
  }
  getHeight(e) {
    return this.configurationService.getValue("debug").console.wordWrap ? super.getHeight(e) : this.estimateHeight(e, !0);
  }
  estimateHeight(e, t = !1) {
    const n = this.replOptions.replConfiguration.lineHeight,
      i = s => s.match(/\n/g)?.length ?? 0;
    if ((s => typeof s.value == "string")(e) && !a0a(e)) {
      const s = e.value,
        o = i(s) + (t ? 0 : Math.floor(s.length / 70)) + (e instanceof gct ? 0 : 1);
      return Math.max(o, 1) * n;
    }
    return n;
  }
  getTemplateId(e) {
    return e instanceof Yx || e instanceof nEr ? Rin.ID : e instanceof YRt ? DAm.ID : e instanceof iEr ? RAm.ID : e instanceof gct ? Ain.ID : e instanceof rin ? xin.ID : LAm.ID;
  }
  hasDynamicHeight(e) {
    return a0a(e) ? !1 : e.toString().length > 0;
  }
};
function NAm(e) {
  return typeof e.getReplElements == "function";
}
var yak = class {
    hasChildren(e) {
      return NAm(e) ? !0 : !!e.hasChildren;
    }
    getChildren(e) {
      return NAm(e) ? Promise.resolve(e.getReplElements()) : Promise.resolve(e.getChildren());
    }
  },
  Sak = class {
    getWidgetAriaLabel() {
      return k(5925, null);
    }
    getAriaLabel(e) {
      return e instanceof Yx ? k(5926, null, e.name, e.value) : e instanceof gct || e instanceof iEr || e instanceof YRt ? e.value + (e instanceof gct && e.count > 1 ? k(5927, null, e.count) : "") : e instanceof Yek ? k(5928, null, e.name, e.value) : e instanceof rin ? k(5929, null, e.name) : "";
    }
  },
  $Er = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.hoverService = n, this.labelService = i, this.el = Ze(e, xme(".source")), this._register(Yt(this.el, "click", r => {
        r.preventDefault(), r.stopPropagation(), this.source && this.source.source.openInEditor(t, {
          startLineNumber: this.source.lineNumber,
          startColumn: this.source.column,
          endLineNumber: this.source.lineNumber,
          endColumn: this.source.column
        });
      }));
    }
    setSource(e) {
      this.source = e, this.el.textContent = e ? `${du(e.source.name)}:${e.lineNumber}` : "", this.hover ??= this._register(this.hoverService.setupManagedHover(dh("mouse"), this.el, "")), this.hover.update(e ? `${this.labelService.getUriLabel(e.source.uri)}:${e.lineNumber}` : "");
    }
  };
$Er = re([C(1, hn), C(2, _a), C(3, pc)], $Er);
var HEr = ze,
  c0a = "debug.repl.history",
  l0a = "debug.repl.filterHistory",
  u0a = "debug.repl.filterValue",
  OAm = "replinputdecoration";
function Min(e) {
  e.scrollTop = e.scrollHeight - e.renderHeight;
}