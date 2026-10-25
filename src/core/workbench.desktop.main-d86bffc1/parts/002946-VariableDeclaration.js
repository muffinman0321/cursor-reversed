var aCa = class extends c9t {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(e, {
      showFrame: !0,
      showArrow: !1,
      frameWidth: 1,
      isAccessible: !0
    }), this.lineNumber = t, this.column = n, this.contextViewService = r, this.debugService = s, this.themeService = o, this.instantiationService = a, this.modelService = c, this.codeEditorService = l, this._configurationService = u, this.languageFeaturesService = h, this.keybindingService = p, this.labelService = g, this.textModelService = f, this.hoverService = v, this.conditionInput = "", this.hitCountInput = "", this.logMessageInput = "", this.store = new We();
    const b = this.editor.getModel();
    if (b) {
      const y = b.uri,
        w = this.debugService.getModel().getBreakpoints({
          lineNumber: this.lineNumber,
          column: this.column,
          uri: y
        });
      this.breakpoint = w.length ? w[0] : void 0;
    }
    i === void 0 ? this.breakpoint && !this.breakpoint.condition && !this.breakpoint.hitCondition && this.breakpoint.logMessage ? this.context = 2 : this.breakpoint && !this.breakpoint.condition && this.breakpoint.hitCondition ? this.context = 1 : this.breakpoint && this.breakpoint.triggeredBy ? this.context = 3 : this.context = 0 : this.context = i, this.store.add(this.debugService.getModel().onDidChangeBreakpoints(y => {
      this.breakpoint && y && y.removed && y.removed.indexOf(this.breakpoint) >= 0 && this.dispose();
    })), this.codeEditorService.registerDecorationType("breakpoint-widget", QIm, {}), this.create();
  }
  get placeholder() {
    const e = this.keybindingService.lookupKeybinding(exm.ID)?.getLabel() || "Enter",
      t = this.keybindingService.lookupKeybinding(nxm.ID)?.getLabel() || "Escape";
    switch (this.context) {
      case 2:
        return k(5513, null, e, t);
      case 1:
        return k(5514, null, e, t);
      default:
        return k(5515, null, e, t);
    }
  }
  getInputValue(e) {
    switch (this.context) {
      case 2:
        return e && e.logMessage ? e.logMessage : this.logMessageInput;
      case 1:
        return e && e.hitCondition ? e.hitCondition : this.hitCountInput;
      default:
        return e && e.condition ? e.condition : this.conditionInput;
    }
  }
  rememberInput() {
    if (this.context !== 3) {
      const e = this.input.getModel().getValue();
      switch (this.context) {
        case 2:
          this.logMessageInput = e;
          break;
        case 1:
          this.hitCountInput = e;
          break;
        default:
          this.conditionInput = e;
      }
    }
  }
  setInputMode() {
    if (this.editor.hasModel()) {
      const e = this.context === 2 ? ky : this.editor.getModel().getLanguageId();
      this.input.getModel().setLanguage(e);
    }
  }
  show(e) {
    const t = this.input.getModel().getLineCount();
    super.show(e, t + 1);
  }
  fitHeightToContent() {
    const e = this.input.getModel().getLineCount();
    this._relayout(e + 1);
  }
  _fillContainer(e) {
    this.setCssClass("breakpoint-widget");
    const t = this.store.add(new g6e([{
      text: k(5516, null)
    }, {
      text: k(5517, null)
    }, {
      text: k(5518, null)
    }, {
      text: k(5519, null)
    }], this.context, this.contextViewService, m0e, {
      ariaLabel: k(5520, null)
    }));
    this.selectContainer = yin(".breakpoint-select-container"), t.render(Ze(e, this.selectContainer)), t.onDidSelect(n => {
      this.rememberInput(), this.context = n.index, this.updateContextInput();
    }), this.createModesInput(e), this.inputContainer = yin(".inputContainer"), this.store.add(this.hoverService.setupManagedHover(dh("mouse"), this.inputContainer, this.placeholder)), this.createBreakpointInput(Ze(e, this.inputContainer)), this.input.getModel().setValue(this.getInputValue(this.breakpoint)), this.store.add(this.input.getModel().onDidChangeContent(() => {
      this.fitHeightToContent();
    })), this.input.setPosition({
      lineNumber: 1,
      column: this.input.getModel().getLineMaxColumn(1)
    }), this.createTriggerBreakpointInput(e), this.updateContextInput(), setTimeout(() => this.focusInput(), 150);
  }
  createModesInput(e) {
    const t = this.debugService.getModel().getBreakpointModes("source");
    if (t.length <= 1) return;
    const n = this.selectModeBox = new g6e([{
      text: k(5521, null),
      isDisabled: !0
    }, ...t.map(s => ({
      text: s.label,
      description: s.description
    }))], t.findIndex(s => s.mode === this.breakpoint?.mode) + 1, this.contextViewService, m0e);
    this.store.add(n), this.store.add(n.onDidSelect(s => {
      this.modeInput = t[s.index - 1];
    }));
    const i = yin(".select-mode-container"),
      r = yin(".select-box-container");
    Ze(i, r), n.render(r), Ze(e, i);
  }
  createTriggerBreakpointInput(e) {
    const t = this.debugService.getModel().getBreakpoints().filter(a => a !== this.breakpoint && !a.logMessage),
      n = [{
        text: k(5522, null),
        isDisabled: !0
      }, ...t.map(a => ({
        text: `${this.labelService.getUriLabel(a.uri, {
          relative: !0
        })}: ${a.lineNumber}`,
        description: k(5523, null)
      }))],
      i = t.findIndex(a => this.breakpoint?.triggeredBy === a.getId());
    for (const [a, c] of t.entries()) this.textModelService.createModelReference(c.uri).then(l => {
      try {
        n[a + 1].description = l.object.textEditorModel.getLineContent(c.lineNumber).trim();
      } finally {
        l.dispose();
      }
    }).catch(() => {
      n[a + 1].description = k(5524, null);
    });
    const r = this.selectBreakpointBox = new g6e(n, i + 1, this.contextViewService, m0e, {
      ariaLabel: k(5525, null)
    });
    r.onDidSelect(a => {
      a.index === 0 ? this.triggeredByBreakpointInput = void 0 : this.triggeredByBreakpointInput = t[a.index - 1];
    }), this.store.add(r), this.selectBreakpointContainer = yin(".select-breakpoint-container"), this.store.add(Yt(this.selectBreakpointContainer, On.KEY_DOWN, a => {
      new Cu(a).equals(ve.Escape) && this.close(!1);
    }));
    const s = yin(".select-box-container");
    Ze(this.selectBreakpointContainer, s), r.render(s), Ze(e, this.selectBreakpointContainer);
    const o = new Kx(this.selectBreakpointContainer, RI);
    o.label = k(5526, null), this.store.add(o.onDidClick(() => this.close(!0))), this.store.add(o);
  }
  updateContextInput() {
    if (this.context === 3) this.inputContainer.hidden = !0, this.selectBreakpointContainer.hidden = !1;else {
      this.inputContainer.hidden = !1, this.selectBreakpointContainer.hidden = !0, this.setInputMode();
      const e = this.getInputValue(this.breakpoint);
      this.input.getModel().setValue(e), this.focusInput();
    }
  }
  _doLayout(e, t) {
    this.heightInPx = e, this.input.layout({
      height: e,
      width: t - 113
    }), this.centerInputVertically();
  }
  _onWidth(e) {
    typeof this.heightInPx == "number" && this._doLayout(this.heightInPx, e);
  }
  createBreakpointInput(e) {
    const t = this.instantiationService.createChild(new wy([oCa, this]));
    this.store.add(t);
    const n = this.createEditorOptions(),
      i = r0m();
    this.input = t.createInstance(Ow, e, n, i), oWp.bindTo(this.input.contextKeyService).set(!0);
    const r = this.modelService.createModel("", null, Ae.parse(`${fSe}:${this.editor.getId()}:breakpointinput`), !0);
    this.editor.hasModel() && r.setLanguage(this.editor.getModel().getLanguageId()), this.input.setModel(r), this.setInputMode(), this.store.add(r);
    const s = () => {
      const a = this.input.getModel().getValue() ? [] : Aik(this.themeService.getColorTheme(), this.placeholder);
      this.input.setDecorationsByType("breakpoint-widget", QIm, a);
    };
    this.input.getModel().onDidChangeContent(() => s()), this.themeService.onDidColorThemeChange(() => s()), this.store.add(this.languageFeaturesService.completionProvider.register({
      scheme: fSe,
      hasAccessToAllModels: !0
    }, {
      _debugDisplayName: "breakpointWidget",
      provideCompletionItems: (o, a, c, l) => {
        let u;
        const h = this.editor.getModel();
        return h && (this.context === 0 || this.context === 2 && xik(this.input)) ? u = Bgr(this.languageFeaturesService.completionProvider, h, new Yn(this.lineNumber, 1), new Ogr(void 0, new Set().add(27)), c, l).then(p => {
          let g = 0;
          if (this.context === 0) g = a.column - 1;else {
            const f = this.input.getModel().getValue();
            for (; a.column - 2 - g >= 0 && f[a.column - 2 - g] !== "{" && f[a.column - 2 - g] !== " ";) g++;
          }
          return {
            suggestions: p.items.map(f => (f.completion.range = _t.fromPositions(a.delta(0, -g), a), f.completion))
          };
        }) : u = Promise.resolve({
          suggestions: []
        }), u;
      }
    })), this.store.add(this._configurationService.onDidChangeConfiguration(o => {
      (o.affectsConfiguration("editor.fontSize") || o.affectsConfiguration("editor.lineHeight")) && (this.input.updateOptions(this.createEditorOptions()), this.centerInputVertically());
    }));
  }
  createEditorOptions() {
    const e = this._configurationService.getValue("editor"),
      t = TRt(this._configurationService);
    return t.fontSize = e.fontSize, t.fontFamily = e.fontFamily, t.lineHeight = e.lineHeight, t.fontLigatures = e.fontLigatures, t.ariaLabel = this.placeholder, t;
  }
  centerInputVertically() {
    if (this.container && typeof this.heightInPx == "number") {
      const e = this.input.getOption(68),
        t = this.input.getModel().getLineCount(),
        n = (this.heightInPx - t * e) / 2;
      this.inputContainer.style.marginTop = n + "px";
    }
  }
  close(e) {
    if (e) {
      let t, n, i, r, s, o;
      if (this.rememberInput(), (this.conditionInput || this.context === 0) && (t = this.conditionInput), (this.hitCountInput || this.context === 1) && (n = this.hitCountInput), (this.logMessageInput || this.context === 2) && (i = this.logMessageInput), this.selectModeBox && (s = this.modeInput?.mode, o = this.modeInput?.label), this.context === 3 && (t = void 0, n = void 0, i = void 0, r = this.triggeredByBreakpointInput?.getId()), this.breakpoint) {
        const a = new Map();
        a.set(this.breakpoint.getId(), {
          condition: t,
          hitCondition: n,
          logMessage: i,
          triggeredBy: r,
          mode: s,
          modeLabel: o
        }), this.debugService.updateBreakpoints(this.breakpoint.originalUri, a, !1).then(void 0, Vr);
      } else {
        const a = this.editor.getModel();
        a && this.debugService.addBreakpoints(a.uri, [{
          lineNumber: this.lineNumber,
          column: this.column,
          enabled: !0,
          condition: t,
          hitCondition: n,
          logMessage: i,
          triggeredBy: r,
          mode: s,
          modeLabel: o
        }]);
      }
    }
    this.dispose();
  }
  focusInput() {
    this.context === 3 ? this.selectBreakpointBox.focus() : this.input.focus();
  }
  dispose() {
    super.dispose(), this.input.dispose(), Oo(this.store), setTimeout(() => this.editor.focus(), 0);
  }
};
aCa = re([C(4, Mv), C(5, nu), C(6, Gr), C(7, wt), C(8, yc), C(9, ic), C(10, qt), C(11, sl), C(12, Yr), C(13, pc), C(14, wc), C(15, _a)], aCa);
var JIm = class Mtg extends h2 {
  constructor() {
    super({
      id: Mtg.ID,
      precondition: pta,
      kbOpts: {
        kbExpr: oWp,
        primary: ve.Enter,
        weight: 100
      }
    });
  }
  runEditorCommand(t, n) {
    t.get(oCa).close(!0);
  }
};
JIm.ID = "breakpointWidget.action.acceptInput";
var exm = JIm,
  txm = class Dtg extends h2 {
    constructor() {
      super({
        id: Dtg.ID,
        precondition: pta,
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: ve.Escape,
          secondary: [Me.Shift | ve.Escape],
          weight: 100
        }
      });
    }
    runEditorCommand(t, n, i) {
      const r = n.getContribution(Not);
      if (r) return r.closeBreakpointWidget();
      t.get(oCa).close(!1);
    }
  };
txm.ID = "closeBreakpointWidget";
var nxm = txm;
Hc(new exm()), Hc(new nxm());
var Rik = ze,
  Mik = {
    description: "breakpoint-helper-decoration",
    glyphMarginClassName: Ft.asClassName(USa),
    glyphMargin: {
      position: MU.Right
    },
    glyphMarginHoverMessage: new Lc().appendText(k(5404, null)),
    stickiness: 1
  };
function Dik(e, t, n, i, r, s) {
  const o = [];
  return n.forEach(a => {
    if (a.lineNumber > t.getLineCount()) return;
    const c = n.some(h => h !== a && h.lineNumber === a.lineNumber),
      l = t.getLineFirstNonWhitespaceColumn(a.lineNumber),
      u = t.validateRange(a.column ? new _t(a.lineNumber, a.column, a.lineNumber, a.column + 1) : new _t(a.lineNumber, l, a.lineNumber, l + 1));
    o.push({
      options: Pik(e, t, a, i, r, s, c),
      range: u
    });
  }), o;
}
function Pik(e, t, n, i, r, s, o) {
  const a = e.get(nu),
    c = e.get(gc),
    l = e.get(pc),
    {
      icon: u,
      message: h,
      showAdapterUnverifiedMessage: p
    } = KGe(i, r, n, l, a.getModel());
  let g, f;
  if (p) {
    let y;
    f = a.getModel().getSessions().map(w => {
      const E = a.getAdapterManager().getDebugger(w.configuration.type),
        x = E?.strings?.[wta.UnverifiedBreakpoints];
      if (x) return y || (y = c.guessLanguageIdByFilepathOrFirstLine(n.uri) ?? void 0), y && E.interestedInLanguage(y) ? x : void 0;
    }).find(w => !!w);
  }
  if (h) {
    if (g = new Lc(void 0, {
      isTrusted: !0,
      supportThemeIcons: !0
    }), n.condition || n.hitCondition) {
      const y = t.getLanguageId();
      g.appendCodeblock(y, h), f && g.appendMarkdown("$(warning) " + f);
    } else g.appendText(h), f && g.appendMarkdown(`

$(warning) ` + f);
  } else f && (g = new Lc(void 0, {
    isTrusted: !0,
    supportThemeIcons: !0
  }).appendMarkdown(f));
  let v = null;
  s && (v = {
    color: jS(uCa),
    position: ME.Left
  });
  const b = n.column && (o || n.column > t.getLineFirstNonWhitespaceColumn(n.lineNumber));
  return {
    description: "breakpoint-decoration",
    glyphMargin: {
      position: MU.Right
    },
    glyphMarginClassName: Ft.asClassName(u),
    glyphMarginHoverMessage: g,
    stickiness: 1,
    before: b ? {
      content: qKe,
      inlineClassName: "debug-breakpoint-placeholder",
      inlineClassNameAffectsLetterSpacing: !0
    } : void 0,
    overviewRuler: v,
    zIndex: 9999
  };
}
async function Lik(e, t, n) {
  return n.capabilities.supportsBreakpointLocationsRequest ? await Promise.all(eg(t, i => i).map(async i => {
    try {
      return {
        lineNumber: i,
        positions: await n.breakpointsLocations(e.uri, i)
      };
    } catch {
      return {
        lineNumber: i,
        positions: []
      };
    }
  })) : [];
}
function Nik(e, t, n) {
  const i = [];
  for (const {
    positions: r,
    lineNumber: s
  } of n) {
    if (r.length === 0) continue;
    const o = e.getLineFirstNonWhitespaceColumn(s),
      a = e.getLineLastNonWhitespaceColumn(s);
    r.forEach(c => {
      const l = new _t(c.lineNumber, c.column, c.lineNumber, c.column + 1);
      if (c.column <= o && !t.some(h => h.range.startColumn > o && h.range.startLineNumber === c.lineNumber) || c.column > a) return;
      const u = t.find(h => h.range.equalsRange(l));
      u && u.inlineWidget || i.push({
        range: l,
        options: {
          description: "breakpoint-placeholder-decoration",
          stickiness: 1,
          before: u ? void 0 : {
            content: qKe,
            inlineClassName: "debug-breakpoint-placeholder",
            inlineClassNameAffectsLetterSpacing: !0
          }
        },
        breakpoint: u ? u.breakpoint : void 0
      });
    });
  }
  return i;
}
var cCa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editor = e, this.debugService = t, this.contextMenuService = n, this.instantiationService = i, this.dialogService = s, this.configurationService = o, this.labelService = a, this.breakpointHintDecoration = null, this.ignoreDecorationsChangedEvent = !1, this.ignoreBreakpointsChangeEvent = !1, this.breakpointDecorations = [], this.candidateDecorations = [], this.breakpointWidgetVisible = pta.bindTo(r), this.setDecorationsScheduler = new sc(() => this.setDecorations(), 30), this.setDecorationsScheduler.schedule(), this.registerListeners();
  }
  getContextMenuActionsAtPosition(e, t) {
    if (!this.debugService.getAdapterManager().hasEnabledDebuggers()) return [];
    if (!this.debugService.canSetBreakpointsIn(t)) return [];
    const n = this.debugService.getModel().getBreakpoints({
      lineNumber: e,
      uri: t.uri
    });
    return this.getContextMenuActions(n, t.uri, e);
  }
  registerListeners() {
    this._register(this.editor.onMouseDown(async e => {
      if (!this.debugService.getAdapterManager().hasEnabledDebuggers()) return;
      const t = this.editor.getModel();
      if (!e.target.position || !t || e.target.type !== 2 || e.target.detail.isAfterLines || !this.marginFreeFromNonDebugDecorations(e.target.position.lineNumber) && !e.target.element?.className.includes("breakpoint")) return;
      const n = this.debugService.canSetBreakpointsIn(t),
        i = e.target.position.lineNumber,
        r = t.uri;
      if (!(e.event.rightButton || Di && e.event.leftButton && e.event.ctrlKey)) {
        const s = this.debugService.getModel().getBreakpoints({
          uri: r,
          lineNumber: i
        });
        if (s.length) {
          const o = e.event.shiftKey,
            a = s.some(c => c.enabled);
          if (o) s.forEach(c => this.debugService.enableOrDisableBreakpoints(!a, c));else if (!ff && s.some(c => !!c.condition || !!c.logMessage || !!c.hitCondition || !!c.triggeredBy)) {
            const c = s.every(p => !!p.logMessage),
              l = k(c ? 5405 : 5406, null),
              u = k(5407, null, l.toLowerCase(), k(c ? 5408 : 5409, null)),
              h = k(5410, null, l.toLowerCase(), k(c ? 5411 : 5412, null));
            await this.dialogService.prompt({
              type: Ws.Info,
              message: a ? h : u,
              buttons: [{
                label: k(5413, null, l),
                run: () => s.forEach(p => this.debugService.removeBreakpoints(p.getId()))
              }, {
                label: k(5414, null, k(a ? 5415 : 5416, null), l),
                run: () => s.forEach(p => this.debugService.enableOrDisableBreakpoints(!a, p))
              }],
              cancelButton: !0
            });
          } else a ? s.forEach(c => this.debugService.removeBreakpoints(c.getId())) : s.forEach(c => this.debugService.enableOrDisableBreakpoints(!a, c));
        } else if (n) if (e.event.middleButton) {
          const o = this.configurationService.getValue("debug").gutterMiddleClickAction;
          if (o !== "none") {
            let a;
            switch (o) {
              case "logpoint":
                a = 2;
                break;
              case "conditionalBreakpoint":
                a = 0;
                break;
              case "triggeredBreakpoint":
                a = 3;
            }
            this.showBreakpointWidget(i, void 0, a);
          }
        } else this.debugService.addBreakpoints(r, [{
          lineNumber: i
        }]);
      }
    })), l$.pointerEvents && rue || (this._register(this.editor.onMouseMove(e => {
      if (!this.debugService.getAdapterManager().hasEnabledDebuggers()) return;
      let t = -1;
      const n = this.editor.getModel();
      n && e.target.position && (e.target.type === 2 || e.target.type === 3) && this.debugService.canSetBreakpointsIn(n) && this.marginFreeFromNonDebugDecorations(e.target.position.lineNumber) && (e.target.detail.isAfterLines || (t = e.target.position.lineNumber)), this.ensureBreakpointHintDecoration(t);
    })), this._register(this.editor.onMouseLeave(() => {
      this.ensureBreakpointHintDecoration(-1);
    }))), this._register(this.editor.onDidChangeModel(async () => {
      this.closeBreakpointWidget(), await this.setDecorations();
    })), this._register(this.debugService.getModel().onDidChangeBreakpoints(() => {
      !this.ignoreBreakpointsChangeEvent && !this.setDecorationsScheduler.isScheduled() && this.setDecorationsScheduler.schedule();
    })), this._register(this.debugService.onDidChangeState(() => {
      this.setDecorationsScheduler.isScheduled() || this.setDecorationsScheduler.schedule();
    })), this._register(this.editor.onDidChangeModelDecorations(() => this.onModelDecorationsChanged())), this._register(this.configurationService.onDidChangeConfiguration(async e => {
      (e.affectsConfiguration("debug.showBreakpointsInOverviewRuler") || e.affectsConfiguration("debug.showInlineBreakpointCandidates")) && (await this.setDecorations());
    }));
  }
  getContextMenuActions(e, t, n, i) {
    const r = [];
    if (e.length === 1) {
      const s = e[0].logMessage ? k(5417, null) : k(5418, null);
      r.push(new dr("debug.removeBreakpoint", k(5419, null, s), void 0, !0, async () => {
        await this.debugService.removeBreakpoints(e[0].getId());
      })), r.push(new dr("workbench.debug.action.editBreakpointAction", k(5420, null, s), void 0, !0, () => Promise.resolve(this.showBreakpointWidget(e[0].lineNumber, e[0].column)))), r.push(new dr("workbench.debug.viewlet.action.toggleBreakpoint", e[0].enabled ? k(5421, null, s) : k(5422, null, s), void 0, !0, () => this.debugService.enableOrDisableBreakpoints(!e[0].enabled, e[0])));
    } else if (e.length > 1) {
      const s = e.slice().sort((o, a) => o.column && a.column ? o.column - a.column : 1);
      r.push(new oN("debug.removeBreakpoints", k(5423, null), s.map(o => new dr("removeInlineBreakpoint", o.column ? k(5424, null, o.column) : k(5425, null), void 0, !0, () => this.debugService.removeBreakpoints(o.getId()))))), r.push(new oN("debug.editBreakpoints", k(5426, null), s.map(o => new dr("editBreakpoint", o.column ? k(5427, null, o.column) : k(5428, null), void 0, !0, () => Promise.resolve(this.showBreakpointWidget(o.lineNumber, o.column)))))), r.push(new oN("debug.enableDisableBreakpoints", k(5429, null), s.map(o => new dr(o.enabled ? "disableColumnBreakpoint" : "enableColumnBreakpoint", o.enabled ? o.column ? k(5430, null, o.column) : k(5431, null) : o.column ? k(5432, null, o.column) : k(5433, null), void 0, !0, () => this.debugService.enableOrDisableBreakpoints(!o.enabled, o)))));
    } else r.push(new dr("addBreakpoint", k(5434, null), void 0, !0, () => this.debugService.addBreakpoints(t, [{
      lineNumber: n,
      column: i
    }]))), r.push(new dr("addConditionalBreakpoint", k(5435, null), void 0, !0, () => Promise.resolve(this.showBreakpointWidget(n, i, 0)))), r.push(new dr("addLogPoint", k(5436, null), void 0, !0, () => Promise.resolve(this.showBreakpointWidget(n, i, 2)))), r.push(new dr("addTriggeredBreakpoint", k(5437, null), void 0, !0, () => Promise.resolve(this.showBreakpointWidget(n, i, 3))));
    return this.debugService.state === 2 && (r.push(new Jc()), r.push(new dr("runToLine", k(5438, null), void 0, !0, () => this.debugService.runTo(t, n).catch(Vr)))), r;
  }
  marginFreeFromNonDebugDecorations(e) {
    const t = this.editor.getLineDecorations(e);
    if (t) for (const {
      options: n
    } of t) {
      const i = n.glyphMarginClassName;
      if (!i) continue;
      if (!(i.includes("codicon-") || i.startsWith("coverage-deco-")) || i.includes("codicon-testing-") || i.includes("codicon-merge-") || i.includes("codicon-arrow-") || i.includes("codicon-loading") || i.includes("codicon-fold") || i.includes("codicon-gutter-lightbulb") || i.includes("codicon-lightbulb-sparkle")) return !1;
    }
    return !0;
  }
  ensureBreakpointHintDecoration(e) {
    this.editor.changeDecorations(t => {
      this.breakpointHintDecoration && (t.removeDecoration(this.breakpointHintDecoration), this.breakpointHintDecoration = null), e !== -1 && (this.breakpointHintDecoration = t.addDecoration({
        startLineNumber: e,
        startColumn: 1,
        endLineNumber: e,
        endColumn: 1
      }, Mik));
    });
  }
  async setDecorations() {
    if (!this.editor.hasModel()) return;
    const e = (l, u) => {
        const h = Nik(n, this.breakpointDecorations, u),
          p = l.deltaDecorations(this.candidateDecorations.map(g => g.decorationId), h);
        this.candidateDecorations.forEach(g => {
          g.inlineWidget.dispose();
        }), this.candidateDecorations = p.map((g, f) => {
          const v = h[f],
            b = v.breakpoint ? KGe(this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), v.breakpoint, this.labelService, this.debugService.getModel()).icon : HGe.disabled,
            y = () => this.getContextMenuActions(v.breakpoint ? [v.breakpoint] : [], t.getModel().uri, v.range.startLineNumber, v.range.startColumn),
            w = new lCa(t, g, Ft.asClassName(b), v.breakpoint, this.debugService, this.contextMenuService, y);
          return {
            decorationId: g,
            inlineWidget: w
          };
        });
      },
      t = this.editor,
      n = t.getModel(),
      i = this.debugService.getModel().getBreakpoints({
        uri: n.uri
      }),
      r = this.configurationService.getValue("debug"),
      s = this.instantiationService.invokeFunction(l => Dik(l, n, i, this.debugService.state, this.debugService.getModel().areBreakpointsActivated(), r.showBreakpointsInOverviewRuler)),
      o = this.debugService.getViewModel().focusedSession,
      a = r.showInlineBreakpointCandidates && o ? Lik(this.editor.getModel(), s.map(l => l.range.startLineNumber), o) : Promise.resolve([]),
      c = await Promise.race([a, $l(500).then(() => {})]);
    c === void 0 && a.then(l => t.changeDecorations(u => e(u, l)));
    try {
      this.ignoreDecorationsChangedEvent = !0, t.changeDecorations(l => {
        const u = l.deltaDecorations(this.breakpointDecorations.map(h => h.decorationId), s);
        this.breakpointDecorations.forEach(h => {
          h.inlineWidget?.dispose();
        }), this.breakpointDecorations = u.map((h, p) => {
          let g;
          const f = i[p];
          if (s[p].options.before) {
            const v = () => this.getContextMenuActions([f], t.getModel().uri, f.lineNumber, f.column);
            g = new lCa(t, h, s[p].options.glyphMarginClassName, f, this.debugService, this.contextMenuService, v);
          }
          return {
            decorationId: h,
            breakpoint: f,
            range: s[p].range,
            inlineWidget: g
          };
        }), c && e(l, c);
      });
    } finally {
      this.ignoreDecorationsChangedEvent = !1;
    }
    for (const l of this.breakpointDecorations) l.inlineWidget && this.editor.layoutContentWidget(l.inlineWidget);
  }
  async onModelDecorationsChanged() {
    if (this.breakpointDecorations.length === 0 || this.ignoreDecorationsChangedEvent || !this.editor.hasModel()) return;
    let e = !1;
    const t = this.editor.getModel();
    if (this.breakpointDecorations.forEach(i => {
      if (e) return;
      const r = t.getDecorationRange(i.decorationId);
      r && !i.range.equalsRange(r) && (e = !0, i.range = r);
    }), !e) return;
    const n = new Map();
    for (let i = 0, r = this.breakpointDecorations.length; i < r; i++) {
      const s = this.breakpointDecorations[i],
        o = t.getDecorationRange(s.decorationId);
      o && s.breakpoint && n.set(s.breakpoint.getId(), {
        lineNumber: o.startLineNumber,
        column: s.breakpoint.column ? o.startColumn : void 0
      });
    }
    try {
      this.ignoreBreakpointsChangeEvent = !0, await this.debugService.updateBreakpoints(t.uri, n, !0);
    } finally {
      this.ignoreBreakpointsChangeEvent = !1;
    }
  }
  showBreakpointWidget(e, t, n) {
    this.breakpointWidget?.dispose(), this.breakpointWidget = this.instantiationService.createInstance(aCa, this.editor, e, t, n), this.breakpointWidget.show({
      lineNumber: e,
      column: 1
    }), this.breakpointWidgetVisible.set(!0);
  }
  closeBreakpointWidget() {
    this.breakpointWidget && (this.breakpointWidget.dispose(), this.breakpointWidget = void 0, this.breakpointWidgetVisible.reset(), this.editor.focus());
  }
  dispose() {
    this.breakpointWidget?.dispose(), this.editor.removeDecorations(this.breakpointDecorations.map(e => e.decorationId)), super.dispose();
  }
};
cCa = re([C(1, nu), C(2, Jo), C(3, wt), C(4, Tn), C(5, Mc), C(6, qt), C(7, pc)], cCa), sCa.registerGutterActionsGenerator(({
  lineNumber: e,
  editor: t,
  accessor: n
}, i) => {
  const r = t.getModel(),
    s = n.get(nu);
  if (!r || !s.getAdapterManager().hasEnabledDebuggers() || !s.canSetBreakpointsIn(r)) return;
  const o = t.getContribution(Not);
  if (!o) return;
  const a = o.getContextMenuActionsAtPosition(e, r);
  for (const c of a) i.push(c, "2_debug");
});
var lCa = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.editor = e, this.decorationId = t, this.breakpoint = i, this.debugService = r, this.contextMenuService = s, this.getContextMenuActions = o, this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this.range = this.editor.getModel().getDecorationRange(t), this._register(this.editor.onDidChangeModelDecorations(() => {
      const c = this.editor.getModel().getDecorationRange(this.decorationId);
      this.range && !this.range.equalsRange(c) && (this.range = c, this.editor.layoutContentWidget(this));
    })), this.create(n), this.editor.addContentWidget(this), this.editor.layoutContentWidget(this);
  }
  create(e) {
    this.domNode = Rik(".inline-breakpoint-widget"), e && this.domNode.classList.add(...e.split(" ")), this._register(Yt(this.domNode, On.CLICK, async n => {
      switch (this.breakpoint?.enabled) {
        case void 0:
          await this.debugService.addBreakpoints(this.editor.getModel().uri, [{
            lineNumber: this.range.startLineNumber,
            column: this.range.startColumn
          }]);
          break;
        case !0:
          await this.debugService.removeBreakpoints(this.breakpoint.getId());
          break;
        case !1:
          this.debugService.enableOrDisableBreakpoints(!0, this.breakpoint);
          break;
      }
    })), this._register(Yt(this.domNode, On.CONTEXT_MENU, n => {
      const i = new sb(Ii(this.domNode), n),
        r = this.getContextMenuActions();
      this.contextMenuService.showContextMenu({
        getAnchor: () => i,
        getActions: () => r,
        getActionsContext: () => this.breakpoint,
        onHide: () => Jes(r)
      });
    }));
    const t = () => {
      const n = this.editor.getOption(68);
      this.domNode.style.height = `${n}px`, this.domNode.style.width = `${Math.ceil(.8 * n)}px`, this.domNode.style.marginLeft = "4px";
    };
    t(), this._register(this.editor.onDidChangeConfiguration(n => {
      (n.hasChanged(54) || n.hasChanged(68)) && t();
    }));
  }
  getId() {
    return zn();
  }
  getDomNode() {
    return this.domNode;
  }
  getPosition() {
    return this.range ? (this.domNode.classList.toggle("line-start", this.range.startColumn === 1), {
      position: {
        lineNumber: this.range.startLineNumber,
        column: this.range.startColumn - 1
      },
      preference: [0]
    }) : null;
  }
  dispose() {
    this.editor.removeContentWidget(this), super.dispose();
  }
};
re([Po], lCa.prototype, "getId", null), yx((e, t) => {
  const n = ".monaco-editor .glyph-margin-widgets, .monaco-workbench .debug-breakpoints, .monaco-workbench .disassembly-view, .monaco-editor .contentWidgets",
    i = e.getColor(uCa);
  i && (t.addRule(`${n} {
			${$Sa.map(c => `${Ft.asCSSSelector(c.regular)}`).join(`,
		`)},
			${Ft.asCSSSelector(BTm)},
			${Ft.asCSSSelector(USa)}:not([class*='codicon-debug-breakpoint']):not([class*='codicon-debug-stackframe']),
			${Ft.asCSSSelector(HGe.regular)}${Ft.asCSSSelector(TTr)}::after,
			${Ft.asCSSSelector(HGe.regular)}${Ft.asCSSSelector(CTr)}::after {
				color: ${i} !important;
			}
		}`), t.addRule(`${n} {
			${Ft.asCSSSelector(HGe.pending)} {
				color: ${i} !important;
				font-size: 12px !important;
			}
		}`));
  const r = e.getColor(Oik);
  r && t.addRule(`${n} {
			${$Sa.map(c => Ft.asCSSSelector(c.disabled)).join(`,
		`)} {
				color: ${r};
			}
		}`);
  const s = e.getColor(Fik);
  s && t.addRule(`${n} {
			${$Sa.map(c => Ft.asCSSSelector(c.unverified)).join(`,
		`)} {
				color: ${s};
			}
		}`);
  const o = e.getColor(Bik);
  o && t.addRule(`
		.monaco-editor .debug-top-stack-frame-column {
			color: ${o} !important;
		}
		${n} {
			${Ft.asCSSSelector(CTr)} {
				color: ${o} !important;
			}
		}
		`);
  const a = e.getColor(Uik);
  a && t.addRule(`${n} {
			${Ft.asCSSSelector(TTr)} {
				color: ${a} !important;
			}
		}`);
});
var uCa = Nt("debugIcon.breakpointForeground", "#E51400", k(5439, null)),
  Oik = Nt("debugIcon.breakpointDisabledForeground", "#848484", k(5440, null)),
  Fik = Nt("debugIcon.breakpointUnverifiedForeground", "#848484", k(5441, null)),
  Bik = Nt("debugIcon.breakpointCurrentStackframeForeground", {
    dark: "#FFCC00",
    light: "#BE8700",
    hcDark: "#FFCC00",
    hcLight: "#BE8700"
  }, k(5442, null)),
  Uik = Nt("debugIcon.breakpointStackframeForeground", "#89D185", k(5443, null));
I(), br(), Ct(), we(), aN(), rr(), Ab(), ut(), Xn(), oc(), us(), Ar(), ul();
var wEr = Nt("editor.stackFrameHighlightBackground", {
    dark: "#ffff0033",
    light: "#ffff6673",
    hcDark: "#ffff0033",
    hcLight: "#ffff6673"
  }, k(5527, null)),
  CEr = Nt("editor.focusedStackFrameHighlightBackground", {
    dark: "#7abd7a4d",
    light: "#cee7ce73",
    hcDark: "#7abd7a4d",
    hcLight: "#cee7ce73"
  }, k(5528, null)),
  TEr = 1,
  $ik = {
    description: "top-stack-frame-margin",
    glyphMarginClassName: Ft.asClassName(CTr),
    glyphMargin: {
      position: MU.Right
    },
    zIndex: 9999,
    stickiness: TEr,
    overviewRuler: {
      position: ME.Full,
      color: jS(wEr)
    }
  },
  Hik = {
    description: "focused-stack-frame-margin",
    glyphMarginClassName: Ft.asClassName(TTr),
    glyphMargin: {
      position: MU.Right
    },
    zIndex: 9999,
    stickiness: TEr,
    overviewRuler: {
      position: ME.Full,
      color: jS(CEr)
    }
  },
  ixm = {
    description: "top-stack-frame-decoration",
    isWholeLine: !0,
    className: "debug-top-stack-frame-line",
    stickiness: TEr
  },
  Wik = {
    description: "focused-stack-frame-decoration",
    isWholeLine: !0,
    className: "debug-focused-stack-frame-line",
    stickiness: TEr
  },
  rxm = e => ({
    description: "top-stack-frame-inline-decoration",
    before: {
      content: "\uEB8B",
      inlineClassName: e ? "debug-top-stack-frame-column start-of-line" : "debug-top-stack-frame-column",
      inlineClassNameAffectsLetterSpacing: !0
    }
  });
function Gik(e, t, n) {
  const i = [],
    r = new _t(e.range.startLineNumber, e.range.startColumn, e.range.startLineNumber, Sy.MAX_SAFE_SMALL_INTEGER),
    s = new _t(e.range.startLineNumber, e.range.startColumn, e.range.startLineNumber, e.range.startColumn + 1),
    o = e.thread.getTopStackFrame();
  return e.getId() === o?.getId() ? (t && i.push({
    options: $ik,
    range: s
  }), i.push({
    options: ixm,
    range: r
  }), e.range.startColumn > 1 && i.push({
    options: rxm(n),
    range: r
  })) : (t && i.push({
    options: Hik,
    range: s
  }), i.push({
    options: Wik,
    range: r
  })), i;
}