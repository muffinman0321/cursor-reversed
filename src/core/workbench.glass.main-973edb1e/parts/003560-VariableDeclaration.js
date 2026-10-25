var xXc = class extends Znt {
  constructor(t, e, n, i, r, s) {
    super(t, {
      isResizeable: !0,
      frameWidth: 1,
      keepEditorSelection: !0,
      className: "dirty-diff"
    }, i), this.model = e, this.themeService = n, this.menuService = r, this.contextKeyService = s, this._index = 0, this._provider = "", this.height = void 0, this._disposables.add(n.onDidColorThemeChange(this._applyTheme, this)), this._applyTheme(n.getColorTheme()), ip.isEmpty(this.model.originalTextModels) || (s = s.createOverlay([["originalResourceScheme", ip.first(this.model.originalTextModels)?.uri.scheme], ["originalResourceSchemes", ip.map(this.model.originalTextModels, o => o.uri.scheme)]])), this.create(), t.hasModel() ? this.title = Ta(t.getModel().uri) : this.title = "", this.setTitle(this.title);
  }
  get provider() {
    return this._provider;
  }
  get index() {
    return this._index;
  }
  get visibleRange() {
    const t = this.diffEditor.getModifiedEditor().getVisibleRanges();
    return t.length >= 0 ? t[0] : void 0;
  }
  showChange(t, e = !0) {
    const n = this.model.changes[t],
      i = n.change;
    if (this._index = t, this.contextKeyService.createKey("originalResourceScheme", this.model.changes[t].original.scheme), this.updateActions(), this._provider = n.label, this.change = i, ip.isEmpty(this.model.originalTextModels)) return;
    sn.once(this.diffEditor.onDidUpdateDiff)(() => setTimeout(() => this.revealChange(i), 0));
    const s = this.model.getDiffEditorModel(n.original);
    if (!s) return;
    this.diffEditor.setModel(s), this.dropdown?.setSelection(n.label);
    const o = new rr(v2l(i), 1),
      a = this.editor.getOption(68),
      l = this.editor.getLayoutInfo().height,
      c = Math.floor(l / a),
      u = Math.min(KA0(i) + 8, Math.floor(c / 3));
    this.renderTitle(n.label);
    const d = g2l(i),
      h = VA0(this.themeService.getColorTheme(), d);
    this.style({
      frameColor: h,
      arrowColor: h
    });
    const p = [];
    let f = t;
    for (const g of this.model.changes) g.label === this.model.changes[this._index].label && (p.push(g.change), n === g && (f = p.length - 1));
    this._actionbarWidget.context = [s.modified.uri, p, f], e && (this.show(o, u), this.editor.setPosition(o), this.editor.focus());
  }
  renderTitle(t) {
    const e = this.model.quickDiffChanges.get(t),
      n = e.indexOf(this._index);
    let i;
    this.shouldUseDropdown() ? (i = this.model.changes.length > 1 ? D(9148, null, n + 1, e.length) : D(9149, null, n + 1, e.length), this.dropdownContainer.style.display = "inherit") : (i = this.model.changes.length > 1 ? D(9146, null, t, n + 1, e.length) : D(9147, null, t, n + 1, e.length), this.dropdownContainer.style.display = "none"), this.setTitle(this.title, i);
  }
  switchQuickDiff(t) {
    const e = t?.provider;
    if (e === this.model.changes[this._index].label) return;
    let n = this._index < this.model.changes.length - 1 ? this._index + 1 : 0;
    for (let s = n; s !== this._index; s < this.model.changes.length - 1 ? s++ : s = 0) if (this.model.changes[s].label === e) {
      n = s;
      break;
    }
    let i = this._index > 0 ? this._index - 1 : this.model.changes.length - 1;
    for (let s = i; s !== this._index; s >= 0 ? s-- : s = this.model.changes.length - 1) if (this.model.changes[s].label === e) {
      i = s;
      break;
    }
    const r = Math.abs(this.model.changes[n].change.modifiedEndLineNumber - this.model.changes[this._index].change.modifiedEndLineNumber) < Math.abs(this.model.changes[i].change.modifiedEndLineNumber - this.model.changes[this._index].change.modifiedEndLineNumber) ? n : i;
    this.showChange(r, !1);
  }
  shouldUseDropdown() {
    const t = this.model.quickDiffs.filter(n => n.visible);
    return this.model.getQuickDiffResults().filter(n => t.some(i => i.label === n.label)).filter(n => n.changes.length > 0).length > 1;
  }
  updateActions() {
    if (!this._actionbarWidget) return;
    const t = this.instantiationService.createInstance(rXi, this.editor, new TNb(this.editor), ni.asClassName(luh)),
      e = this.instantiationService.createInstance(rXi, this.editor, new ENb(this.editor), ni.asClassName(cuh));
    this._disposables.add(t), this._disposables.add(e), this.menu && this.menu.dispose(), this.menu = this.menuService.createMenu(Nt.SCMChangeContext, this.contextKeyService);
    const n = Vnt(this.menu.getActions({
      shouldForwardArgs: !0
    }));
    this._actionbarWidget.clear(), this._actionbarWidget.push(n.reverse(), {
      label: !1,
      icon: !0
    }), this._actionbarWidget.push([e, t], {
      label: !1,
      icon: !0
    }), this._actionbarWidget.push(this._disposables.add(new rl("peekview.close", D(9150, null), ni.asClassName(yt.close), !0, () => this.dispose())), {
      label: !1,
      icon: !0
    });
  }
  _fillHead(t) {
    super._fillHead(t, !0);
    const e = this.model.quickDiffs.filter(n => n.visible);
    this.dropdownContainer = eHe(this._titleElement, wi(".dropdown")), this.dropdown = this.instantiationService.createInstance(EXc, new wyI(n => this.switchQuickDiff(n)), e.map(n => n.label), this.model.changes[this._index].label), this.dropdown.render(this.dropdownContainer), this.updateActions();
  }
  _getActionBarOptions() {
    const t = new CyI();
    return this._disposables.add(t), this._disposables.add(t.onDidRun(e => {
      !(e.action instanceof rXi) && !e.error && this.dispose();
    })), {
      ...super._getActionBarOptions(),
      actionRunner: t
    };
  }
  _fillBody(t) {
    const e = {
      scrollBeyondLastLine: !0,
      scrollbar: {
        verticalScrollbarSize: 14,
        horizontal: "auto",
        useShadows: !0,
        verticalHasArrows: !1,
        horizontalHasArrows: !1
      },
      overviewRulerLanes: 2,
      fixedOverflowWidgets: !0,
      minimap: {
        enabled: !1
      },
      renderSideBySide: !1,
      readOnly: !1,
      renderIndicators: !1,
      diffAlgorithm: "advanced",
      ignoreTrimWhitespace: !1,
      stickyScroll: {
        enabled: !1
      }
    };
    this.diffEditor = this.instantiationService.createInstance(iXi, t, e, {}, this.editor), this._disposables.add(this.diffEditor);
  }
  _onWidth(t) {
    typeof this.height > "u" || this.diffEditor.layout({
      height: this.height,
      width: t
    });
  }
  _doLayoutBody(t, e) {
    super._doLayoutBody(t, e), this.diffEditor.layout({
      height: t,
      width: e
    }), typeof this.height > "u" && this.change && this.revealChange(this.change), this.height = t;
  }
  revealChange(t) {
    let e, n;
    t.modifiedEndLineNumber === 0 ? (e = t.modifiedStartLineNumber, n = t.modifiedStartLineNumber + 1) : t.originalEndLineNumber > 0 ? (e = t.modifiedStartLineNumber - 1, n = t.modifiedEndLineNumber + 1) : (e = t.modifiedStartLineNumber, n = t.modifiedEndLineNumber), this.diffEditor.revealLinesInCenter(e, n, 1);
  }
  _applyTheme(t) {
    const e = t.getColor(Ybn) || hs.transparent;
    this.style({
      arrowColor: e,
      frameColor: e,
      headerBackgroundColor: t.getColor(L8t) || hs.transparent,
      primaryHeadingColor: t.getColor(O8t),
      secondaryHeadingColor: t.getColor(F8t)
    });
  }
  revealRange(t) {
    this.editor.revealLineInCenterIfOutsideViewport(t.endLineNumber, 0);
  }
  hasFocus() {
    return this.diffEditor.hasTextFocus();
  }
  dispose() {
    super.dispose(), this.menu?.dispose();
  }
};
xXc = Ae([F(2, Ul), F(3, _n), F(4, Db), F(5, Dr)], xXc);
var pmt = class extends at {
  constructor(t, e, n, i, r) {
    if (super(), this.editor = t, this.configurationService = n, this.quickDiffModelService = i, this.instantiationService = r, this.model = null, this.widget = null, this.session = this._register(new ei()), this.mouseDownInfo = null, this.enabled = !1, this.gutterActionDisposables = new Pt(), this.enabled = !e.getContextKeyValue("isInDiffEditor"), this.stylesheet = mP(void 0, void 0, this._store), this.enabled) {
      this.isQuickDiffVisible = CNb.bindTo(e), this._register(t.onDidChangeModel(() => this.close()));
      const s = sn.filter(n.onDidChangeConfiguration, o => o.affectsConfiguration("scm.diffDecorationsGutterAction"));
      this._register(s(this.onDidChangeGutterAction, this)), this.onDidChangeGutterAction();
    }
  }
  static get(t) {
    return t.getContribution(pmt.ID);
  }
  onDidChangeGutterAction() {
    const t = this.configurationService.getValue("scm.diffDecorationsGutterAction");
    this.gutterActionDisposables.clear(), t === "diff" ? (this.gutterActionDisposables.add(this.editor.onMouseDown(e => this.onEditorMouseDown(e))), this.gutterActionDisposables.add(this.editor.onMouseUp(e => this.onEditorMouseUp(e))), this.stylesheet.textContent = `
				.monaco-editor .dirty-diff-glyph {
					cursor: pointer;
				}

				.monaco-editor .margin-view-overlays .dirty-diff-glyph:hover::before {
					height: 100%;
					width: 6px;
					left: -6px;
				}

				.monaco-editor .margin-view-overlays .dirty-diff-deleted:hover::after {
					bottom: 0;
					border-top-width: 0;
					border-bottom-width: 0;
				}
			`) : this.stylesheet.textContent = "";
  }
  canNavigate() {
    return !this.widget || this.widget?.index === -1 || !!this.model && this.model.changes.length > 1;
  }
  refresh() {
    this.widget?.showChange(this.widget.index, !1);
  }
  next(t) {
    if (!this.assertWidget() || !this.widget || !this.model) return;
    let e;
    if (this.editor.hasModel() && (typeof t == "number" || !this.widget.provider)) e = this.model.findNextClosestChange(typeof t == "number" ? t : this.editor.getPosition().lineNumber, !0, this.widget.provider);else {
      const n = this.model.quickDiffChanges.get(this.widget.provider) ?? this.model.quickDiffChanges.values().next().value,
        i = n.findIndex(r => r === this.widget.index);
      e = n[bVo(i + 1, n.length)];
    }
    this.widget.showChange(e);
  }
  previous(t) {
    if (!this.assertWidget() || !this.widget || !this.model) return;
    let e;
    if (this.editor.hasModel() && typeof t == "number") e = this.model.findPreviousClosestChange(typeof t == "number" ? t : this.editor.getPosition().lineNumber, !0, this.widget.provider);else {
      const n = this.model.quickDiffChanges.get(this.widget.provider) ?? this.model.quickDiffChanges.values().next().value,
        i = n.findIndex(r => r === this.widget.index);
      e = n[bVo(i - 1, n.length)];
    }
    this.widget.showChange(e);
  }
  close() {
    this.session.clear();
  }
  assertWidget() {
    if (!this.enabled) return !1;
    if (this.widget) return !this.model || this.model.changes.length === 0 ? (this.close(), !1) : !0;
    const t = this.editor.getModel();
    if (!t) return !1;
    const e = this.quickDiffModelService.createQuickDiffModelReference(t.uri);
    if (!e) return !1;
    if (e.object.changes.length === 0) return e.dispose(), !1;
    this.model = e.object, this.widget = this.instantiationService.createInstance(xXc, this.editor, this.model), this.isQuickDiffVisible.set(!0);
    const n = new Pt();
    return n.add(sn.once(this.widget.onDidClose)(this.close, this)), sn.chain(this.model.onDidChange, r => r.filter(s => s.diff.length > 0).map(s => s.diff))(this.onDidModelChange, this, n), n.add(e), n.add(this.widget), n.add(On(() => {
      this.model = null, this.widget = null, this.isQuickDiffVisible.set(!1), this.editor.focus();
    })), this.session.value = n, !0;
  }
  onDidModelChange(t) {
    if (!(!this.model || !this.widget || this.widget.hasFocus())) {
      for (const e of t) if (e.start <= this.widget.index) {
        this.next();
        return;
      }
      this.refresh();
    }
  }
  onEditorMouseDown(t) {
    this.mouseDownInfo = null;
    const e = t.target.range;
    if (!e || !t.event.leftButton || t.target.type !== 4 || !t.target.element || t.target.element.className.indexOf("dirty-diff-glyph") < 0) return;
    const n = t.target.detail,
      i = t.target.element.offsetLeft,
      r = n.offsetX - i;
    r < -3 || r > 3 || (this.mouseDownInfo = {
      lineNumber: e.startLineNumber
    });
  }
  onEditorMouseUp(t) {
    if (!this.mouseDownInfo) return;
    const {
      lineNumber: e
    } = this.mouseDownInfo;
    this.mouseDownInfo = null;
    const n = t.target.range;
    if (!n || n.startLineNumber !== e || t.target.type !== 4) return;
    const i = this.editor.getModel();
    if (!i) return;
    const r = this.quickDiffModelService.createQuickDiffModelReference(i.uri);
    if (r) try {
      const s = r.object.changes.findIndex(o => YA0(e, o.change));
      if (s < 0) return;
      s === this.widget?.index ? this.close() : this.next(e);
    } finally {
      r.dispose();
    }
  }
  dispose() {
    this.close(), this.gutterActionDisposables.dispose(), super.dispose();
  }
};
pmt.ID = "editor.contrib.quickdiff", pmt = Ae([F(1, Dr), F(2, fi), F(3, Mct), F(4, _n)], pmt);
var TNb = class extends xu {
  constructor(t) {
    super({
      id: "editor.action.dirtydiff.previous",
      label: xt(9153, "Show Previous Change"),
      precondition: FJ.toNegated(),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Shift | dt.Alt | Xe.F3,
        weight: 100
      }
    }), this.outerEditor = t;
  }
  run(t) {
    const e = this.outerEditor ?? sXi(t);
    if (!e) return;
    const n = pmt.get(e);
    n && n.canNavigate() && n.previous();
  }
};
Il(TNb);
var ENb = class extends xu {
  constructor(t) {
    super({
      id: "editor.action.dirtydiff.next",
      label: xt(9154, "Show Next Change"),
      precondition: FJ.toNegated(),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Alt | Xe.F3,
        weight: 100
      }
    }), this.outerEditor = t;
  }
  run(t) {
    const e = this.outerEditor ?? sXi(t);
    if (!e) return;
    const n = pmt.get(e);
    n && n.canNavigate() && n.next();
  }
};
Il(ENb);
var TyI = class extends xu {
  constructor() {
    super({
      id: "workbench.action.editor.previousChange",
      label: xt(9155, "Go to Previous Change"),
      precondition: ft.and(FJ.toNegated(), zMs.notEqualsTo(0)),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Shift | dt.Alt | Xe.F5,
        weight: 100
      }
    });
  }
  async run(t) {
    const e = sXi(t),
      n = t.get(Fx),
      i = t.get(Q1),
      r = t.get(Xu),
      s = t.get(Mct);
    if (!e || !e.hasModel()) return;
    const o = s.createQuickDiffModelReference(e.getModel().uri);
    try {
      if (!o || o.object.changes.length === 0) return;
      const a = e.getPosition().lineNumber,
        l = o.object.findPreviousClosestChange(a, !1),
        c = o.object.changes[l];
      await xNb(c.change, n), INb(c.change, e, i, r);
    } finally {
      o?.dispose();
    }
  }
};
Il(TyI);
var EyI = class extends xu {
  constructor() {
    super({
      id: "workbench.action.editor.nextChange",
      label: xt(9156, "Go to Next Change"),
      precondition: ft.and(FJ.toNegated(), zMs.notEqualsTo(0)),
      kbOpts: {
        kbExpr: ui.editorTextFocus,
        primary: dt.Alt | Xe.F5,
        weight: 100
      }
    });
  }
  async run(t) {
    const e = t.get(Fx),
      n = sXi(t),
      i = t.get(Q1),
      r = t.get(Xu),
      s = t.get(Mct);
    if (!n || !n.hasModel()) return;
    const o = s.createQuickDiffModelReference(n.getModel().uri);
    try {
      if (!o || o.object.changes.length === 0) return;
      const a = n.getPosition().lineNumber,
        l = o.object.findNextClosestChange(a, !1),
        c = o.object.changes[l].change;
      await xNb(c, e), INb(c, n, i, r);
    } finally {
      o?.dispose();
    }
  }
};
Il(EyI), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "7_change_nav",
  command: {
    id: "editor.action.dirtydiff.next",
    title: D(9151, null)
  },
  order: 1
}), Gi.appendMenuItem(Nt.MenubarGoMenu, {
  group: "7_change_nav",
  command: {
    id: "editor.action.dirtydiff.previous",
    title: D(9152, null)
  },
  order: 2
}), Ga.registerCommandAndKeybindingRule({
  id: "closeQuickDiff",
  weight: 150,
  primary: Xe.Escape,
  secondary: [dt.Shift | Xe.Escape],
  when: ft.and(CNb),
  handler: t => {
    const e = sXi(t);
    if (!e) return;
    const n = pmt.get(e);
    n && n.close();
  }
});
function INb(t, e, n, i) {
  const r = new rr(t.modifiedStartLineNumber, 1);
  e.setPosition(r), e.revealPositionInCenter(r), n.isScreenReaderOptimized() && (e.setSelection({
    startLineNumber: t.modifiedStartLineNumber,
    startColumn: 0,
    endLineNumber: t.modifiedStartLineNumber,
    endColumn: Number.MAX_VALUE
  }), i.getActiveCodeEditor()?.writeScreenReaderContent("diff-navigation"));
}
async function xNb(t, e) {
  switch (g2l(t)) {
    case Vxt.Add:
      e.playSignal(Nb.diffLineInserted, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
    case Vxt.Delete:
      e.playSignal(Nb.diffLineDeleted, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
    case Vxt.Modify:
      e.playSignal(Nb.diffLineModified, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
  }
}
function sXi(t) {
  const e = t.get(Xu).listDiffEditors();
  for (const n of e) if (n.hasTextFocus() && n instanceof iXi) return n.getParentEditor();
  return Hta(t);
}
Fd(), ug(), E(), Ve(), Lt(), ds(), Vi(), ug(), YT(), gL();
var IyI = class {
    constructor() {
      this.name = "scm", this.type = "help", this.priority = 100, this.when = ft.or(ft.and(ft.equals("activeViewlet", "workbench.view.scm"), gVe), ft.equals(s7.key, Ixf), ft.equals(s7.key, Sfl), ft.equals(s7.key, xxf));
    }
    getProvider(t) {
      const e = t.get(sr),
        n = t.get(XPe),
        i = t.get(bb);
      return new AXc(e, n, i);
    }
  },
  AXc = class extends at {
    constructor(t, e, n) {
      super(), this._commandService = t, this._scmViewService = e, this._viewsService = n, this.id = "scm", this.verbositySettingKey = "accessibility.verbosity.sourceControl", this.options = {
        type: "help"
      }, this._focusedView = this._viewsService.getFocusedViewName();
    }
    onClose() {
      switch (this._focusedView) {
        case "Source Control":
          this._commandService.executeCommand("workbench.scm");
          break;
        case "Source Control Repositories":
          this._commandService.executeCommand("workbench.scm.repositories");
          break;
        case "Source Control Graph":
          this._commandService.executeCommand("workbench.scm.history");
          break;
        default:
          this._commandService.executeCommand("workbench.view.scm");
      }
    }
    provideContent() {
      const t = [];
      if (this._scmViewService.visibleRepositories.length > 1) {
        const n = this._scmViewService.visibleRepositories.map(i => i.provider.name).join(", ");
        t.push(D(9241, null, n));
      }
      const e = this._scmViewService.focusedRepository;
      if (e) {
        t.push(D(9242, null, e.provider.name));
        const n = e.provider.historyProvider.get()?.historyItemRef.get();
        n && t.push(D(9243, null, n.name)), e.input.visible && e.input.enabled && e.input.value !== "" && t.push(D(9244, null, e.input.value));
        const i = e.provider.actionButton.get();
        if (i) {
          const s = i.command.tooltip ?? i.command.title,
            o = i.enabled ? D(9245, null) : D(9246, null);
          t.push(D(9247, null, s, o));
        }
        const r = [];
        for (const s of e.provider.groups) r.push(`${s.label} (${s.resources.length} resource(s))`);
        e.provider.groups.map(s => s.label).join(", "), t.push(D(9248, null, r.join(", ")));
      }
      return t.push(D(9249, null)), t.push(D(9250, null)), t.push(D(9251, null)), t.push(D(9252, null)), t.push(D(9253, null)), t.push(D(9254, null)), t.push(D(9255, null)), t.push(D(9256, null)), t.push(D(9257, null)), t.push(D(9258, null)), t.push(D(9259, null)), t.push(D(9260, null)), t.push(D(9261, null)), t.push(D(9262, null)), t.push(D(9263, null)), t.push(D(9264, null)), t.join(`
`);
    }
  };
AXc = Ae([F(0, sr), F(1, XPe), F(2, bb)], AXc), hf(), cMg(), E(), ds(), kt(), Gs(), Kae(), wr(), YT(), dk(), C3n(), bs(), uAt(), wu(), er(), x2(), Ss(), rp(), zp(), uOl(), JPi(), Xi();
var xyI = "editor_review_cta_uses_review_bugbot",
  AyI = "review-bugbot",
  RyI = "review-bugbot/SKILL.md";
function RXc(t, e, n) {
  t.increment({
    stat: "bug_bot.editor_review_cta_route",
    tags: {
      transition: e,
      reason: n
    }
  });
}
us.registerCommand("cursor.runEditorBugbot", async (t, e, n) => {
  const i = t.get(_n),
    r = t.get($r),
    s = t.get(vX),
    o = t.get(kr),
    a = t.get(bb),
    l = t.get(KS),
    c = t.get(NE),
    u = t.get(yi),
    d = i.invokeFunction(y => y.get(Pr)),
    h = i.invokeFunction(y => y.get(Zr)),
    p = Lh(u, "autoRunBugbotOnCommit") ?? !1;
  if (d.checkFeatureGate("bugbot_autorun_killswitch", {
    disableExposureLog: !1
  }) || !p) return;
  const g = {
      instantiationService: i,
      notificationService: r,
      everythingProviderService: s,
      workspaceContextService: o,
      viewsService: a,
      viewDescriptorService: l,
      cursorIgnoreService: c,
      storageService: u,
      analyticsService: h
    },
    _ = i.invokeFunction(y => y.get(iKe));
  _.getSnapshot()?.isRunning && (_.cancel(), _.clear()), h.trackEvent("bug_bot.run_ide_bug_finder", {
    entrypoint: "auto-run-on-commit"
  }), await w3n(g, {
    where: {
      location: "repo",
      rootUri: e,
      source: {
        kind: "branch",
        headRef: n
      }
    },
    inBackgroundSubsidized: !0
  });
}), us.registerCommand("cursor.openBugbotPane", async t => {
  const e = t.get(_n),
    n = e.invokeFunction(r => r.get(Zr)),
    i = {
      instantiationService: e,
      notificationService: t.get($r),
      everythingProviderService: t.get(vX),
      workspaceContextService: t.get(kr),
      viewsService: t.get(bb),
      viewDescriptorService: t.get(KS),
      cursorIgnoreService: t.get(NE),
      storageService: t.get(yi),
      analyticsService: n
    };
  await GNi(i);
}), us.registerCommand("cursor.reviewBugbotFromAd", async (t, e) => {
  const n = t.get(_n),
    i = n.invokeFunction(y => y.get(Zr)),
    r = n.invokeFunction(y => y.get(Mh)),
    s = t.get(kr),
    o = t.get($r),
    a = t.get(Ni),
    l = y => {
      i.trackEvent("bug_bot.review_cta_bail", {
        reason: y
      });
    },
    c = s.getWorkspace(),
    u = c.folders;
  if (u.length === 0) {
    l("no_workspace_folder"), o.info("Open a folder to run Bugbot review.");
    return;
  }
  const d = fP0(e),
    h = cOl({
      target: d,
      currentWorkspaceId: c.id,
      folders: u,
      extUri: t.get(rh).extUri
    });
  if (h.kind === "unresolved") {
    l(h.reason), o.info("Open the repository you just committed in to run Bugbot review, or open the Bugbot pane manually.");
    return;
  }
  const p = {
      everythingProviderService: t.get(vX),
      viewsService: t.get(bb),
      viewDescriptorService: t.get(KS),
      cursorIgnoreService: t.get(NE),
      storageService: t.get(yi)
    },
    g = n.invokeFunction(y => y.get(Pr)).checkFeatureGate(xyI, {
      disableExposureLog: !1
    });
  let _;
  if (g) {
    let y = "unavailable";
    try {
      if (await t.get(eMn).openComposerWithSkillMention({
        skillId: AyI,
        skillFilename: RyI,
        initialPrompt: `Review changes in the repository at ${JSON.stringify(Eks(h.rootUri))}.`,
        logPrefix: "reviewBugbotFromAd",
        autoSubmit: !0,
        requireBuiltinSkill: !0,
        onUnavailable: k => {
          y = k;
        }
      })) {
        i.trackEvent("bug_bot.review_cta_managed_started"), RXc(r, "managed_started", "none");
        return;
      }
    } catch (S) {
      y = "error", a.error("[reviewBugbotFromAd] managed review handoff failed", S);
    }
    i.trackEvent("bug_bot.review_cta_managed_fallback", {
      reason: y
    }), RXc(r, "managed_fallback", y), _ = y;
  }
  const b = {
    instantiationService: n,
    notificationService: o,
    everythingProviderService: p.everythingProviderService,
    workspaceContextService: s,
    viewsService: p.viewsService,
    viewDescriptorService: p.viewDescriptorService,
    cursorIgnoreService: p.cursorIgnoreService,
    storageService: p.storageService,
    analyticsService: i
  };
  _ !== void 0 && RXc(r, "control_fallback_started", _), i.trackEvent("bug_bot.run_ide_bug_finder", {
    entrypoint: "in_app_ad"
  }), await GNi(b), await w3n(b, {
    where: {
      location: "repo",
      rootUri: h.rootUri,
      source: {
        kind: "singleCommit",
        commit: "HEAD"
      }
    },
    inBackgroundSubsidized: !1
  });
}), us.registerCommand("cursor.enableAutoReviewOnCommit", t => {
  const e = t.get(yi),
    i = t.get(_n).invokeFunction(r => r.get(Zr));
  gg(e, "autoRunBugbotOnCommit", !0), i.trackEvent("bug_bot.autorun_on_commit_toggled", {
    enabled: !0,
    source: "in_app_ad"
  });
}), er(), ba(), UO(), C3n(), Gs(), Kae(), wr(), dk(), x2(), Ss(), rHe.registerLanguage({
  id: "scminput",
  extensions: [],
  aliases: [],
  mimetypes: ["text/x-scm-input"]
}), Ui.as(gf.Workbench).registerWorkbenchContribution(VMs, 3), nv(pmt.ID, pmt, 1), Ui.as(gf.Workbench).registerWorkbenchContribution(gXc, 3, {
  disableInGlass: !0
}), Ui.as(gf.Workbench).registerWorkbenchContribution(vXc, 3), Wo(nXi.ID, nXi, Ho.AfterRestored), Ui.as(_p.Configuration).registerConfiguration({
  id: "scm",
  order: 5,
  title: D(9157, null),
  type: "object",
  scope: 5,
  properties: {
    "scm.diffDecorations": {
      type: "string",
      enum: ["all", "gutter", "overview", "minimap", "none"],
      enumDescriptions: [D(9158, null), D(9159, null), D(9160, null), D(9161, null), D(9162, null)],
      default: "all",
      description: D(9163, null)
    },
    "scm.diffDecorationsGutterWidth": {
      type: "number",
      enum: [1, 2, 3, 4, 5],
      default: 3,
      description: D(9164, null)
    },
    "scm.diffDecorationsGutterVisibility": {
      type: "string",
      enum: ["always", "hover"],
      enumDescriptions: [D(9165, null), D(9166, null)],
      description: D(9167, null),
      default: "always"
    },
    "scm.diffDecorationsGutterAction": {
      type: "string",
      enum: ["diff", "none"],
      enumDescriptions: [D(9168, null), D(9169, null)],
      description: D(9170, null),
      default: "diff"
    },
    "scm.diffDecorationsGutterPattern": {
      type: "object",
      description: D(9171, null),
      additionalProperties: !1,
      properties: {
        added: {
          type: "boolean",
          description: D(9172, null)
        },
        modified: {
          type: "boolean",
          description: D(9173, null)
        }
      },
      default: {
        added: !1,
        modified: !0
      }
    },
    "scm.diffDecorationsIgnoreTrimWhitespace": {
      type: "string",
      enum: ["true", "false", "inherit"],
      enumDescriptions: [D(9174, null), D(9175, null), D(9176, null)],
      description: D(9177, null),
      default: "false"
    },
    "scm.alwaysShowActions": {
      type: "boolean",
      description: D(9178, null),
      default: !1
    },
    "scm.countBadge": {
      type: "string",
      enum: ["all", "focused", "off"],
      enumDescriptions: [D(9179, null), D(9180, null), D(9181, null)],
      description: D(9182, null),
      default: "all"
    },
    "scm.providerCountBadge": {
      type: "string",
      enum: ["hidden", "auto", "visible"],
      enumDescriptions: [D(9183, null), D(9184, null), D(9185, null)],
      markdownDescription: D(9186, null, "`#scm.alwaysShowRepositories#`"),
      default: "hidden"
    },
    "scm.defaultViewMode": {
      type: "string",
      enum: ["tree", "list"],
      enumDescriptions: [D(9187, null), D(9188, null)],
      description: D(9189, null),
      default: "list"
    },
    "scm.defaultViewSortKey": {
      type: "string",
      enum: ["name", "path", "status"],
      enumDescriptions: [D(9190, null), D(9191, null), D(9192, null)],
      description: D(9193, null),
      default: "path"
    },
    "scm.autoReveal": {
      type: "boolean",
      description: D(9194, null),
      default: !0
    },
    "scm.inputFontFamily": {
      type: "string",
      markdownDescription: D(9195, null),
      default: "default"
    },
    "scm.inputFontSize": {
      type: "number",
      markdownDescription: D(9196, null),
      default: 13
    },
    "scm.inputMaxLineCount": {
      type: "number",
      markdownDescription: D(9197, null),
      minimum: 1,
      maximum: 50,
      default: 10
    },
    "scm.inputMinLineCount": {
      type: "number",
      markdownDescription: D(9198, null),
      minimum: 1,
      maximum: 50,
      default: 1
    },
    "scm.alwaysShowRepositories": {
      type: "boolean",
      markdownDescription: D(9199, null),
      default: !1
    },
    "scm.maxRenderedResources": {
      type: "number",
      markdownDescription: D(9200, null),
      minimum: 0,
      default: 5e3
    },
    "scm.repositories.sortOrder": {
      type: "string",
      enum: ["discovery time", "name", "path"],
      enumDescriptions: [D(9201, null), D(9202, null), D(9203, null)],
      description: D(9204, null),
      default: "discovery time"
    },
    "scm.repositories.visible": {
      type: "number",
      description: D(9205, null),
      default: 10
    },
    "scm.showActionButton": {
      type: "boolean",
      markdownDescription: D(9206, null),
      default: !0
    },
    "scm.showInputActionButton": {
      type: "boolean",
      markdownDescription: D(9207, null),
      default: !0
    },
    "scm.workingSets.enabled": {
      type: "boolean",
      description: D(9208, null),
      default: !1
    },
    "scm.workingSets.default": {
      type: "string",
      enum: ["empty", "current"],
      enumDescriptions: [D(9209, null), D(9210, null)],
      description: D(9211, null),
      default: "current"
    },
    "scm.compactFolders": {
      type: "boolean",
      description: D(9212, null),
      default: !0
    },
    "scm.graph.pageOnScroll": {
      type: "boolean",
      description: D(9213, null),
      default: !0
    },
    "scm.graph.pageSize": {
      type: "number",
      description: D(9214, null),
      minimum: 1,
      maximum: 1e3,
      default: 50
    },
    "scm.graph.badges": {
      type: "string",
      enum: ["all", "filter"],
      enumDescriptions: [D(9215, null), D(9216, null)],
      description: D(9217, null),
      default: "filter"
    }
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "scm.acceptInput",
  metadata: {
    description: D(9218, null),
    args: []
  },
  weight: 200,
  when: ft.has("scmRepository"),
  primary: dt.CtrlCmd | Xe.Enter,
  handler: t => {
    const i = t.get(Dr).getContext(Y0()).getValue("scmRepository");
    if (!i) return Promise.resolve(null);
    const s = t.get(OC).getRepository(i);
    if (!s?.provider.acceptInputCommand) return Promise.resolve(null);
    const o = s.provider.acceptInputCommand.id,
      a = s.provider.acceptInputCommand.arguments;
    return t.get(sr).executeCommand(o, ...(a || []));
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "scm.clearInput",
  weight: 200,
  when: ft.and(ft.has("scmRepository"), Yv.Visible.toNegated(), ui.hasNonEmptySelection.toNegated()),
  primary: Xe.Escape,
  handler: async t => {
    const e = t.get(OC),
      r = t.get(Dr).getContext(Y0()).getValue("scmRepository");
    (r ? e.getRepository(r) : void 0)?.input.setValue("", !0);
  }
});
var ANb = {
    description: {
      description: D(9219, null),
      args: []
    },
    weight: 200,
    handler: t => {
      const e = t.get(Dr),
        n = t.get(OC),
        r = e.getContext(Y0()).getValue("scmRepository");
      (r ? n.getRepository(r) : void 0)?.input.showNextHistoryValue();
    }
  },
  RNb = {
    description: {
      description: D(9220, null),
      args: []
    },
    weight: 200,
    handler: t => {
      const e = t.get(Dr),
        n = t.get(OC),
        r = e.getContext(Y0()).getValue("scmRepository");
      (r ? n.getRepository(r) : void 0)?.input.showPreviousHistoryValue();
    }
  };
Ga.registerCommandAndKeybindingRule({
  ...ANb,
  id: "scm.viewNextCommit",
  when: ft.and(ft.has("scmRepository"), ft.has("scmInputIsInLastPosition"), Yv.Visible.toNegated()),
  primary: Xe.DownArrow
}), Ga.registerCommandAndKeybindingRule({
  ...RNb,
  id: "scm.viewPreviousCommit",
  when: ft.and(ft.has("scmRepository"), ft.has("scmInputIsInFirstPosition"), Yv.Visible.toNegated()),
  primary: Xe.UpArrow
}), Ga.registerCommandAndKeybindingRule({
  ...ANb,
  id: "scm.forceViewNextCommit",
  when: ft.has("scmRepository"),
  primary: dt.Alt | Xe.DownArrow
}), Ga.registerCommandAndKeybindingRule({
  ...RNb,
  id: "scm.forceViewPreviousCommit",
  when: ft.has("scmRepository"),
  primary: dt.Alt | Xe.UpArrow
}), us.registerCommand("scm.openInIntegratedTerminal", async (t, ...e) => {
  if (!e || e.length === 0) return;
  const n = t.get(sr),
    i = t.get(pp);
  let r = e.length === 1 ? e[0] : void 0;
  if (!r) {
    const s = i.lastFocusedList,
      o = s?.getHTMLElement();
    if (s instanceof nit && o && Hte(o)) {
      const [a] = s.getFocus(),
        l = s.element(a);
      owE(l) && (r = l.provider);
    }
  }
  r?.rootUri && (await n.executeCommand("openInIntegratedTerminal", r.rootUri));
}), us.registerCommand("scm.openInTerminal", async (t, e) => {
  if (!e || !e.rootUri) return;
  await t.get(sr).executeCommand("openInTerminal", e.rootUri);
}), us.registerCommand("scm.setActiveProvider", async t => {
  const e = t.get(_n),
    n = t.get(XPe),
    i = D(9221, null),
    r = D(9222, null),
    o = await e.createInstance(wXc, i, r).pickRepository();
  if (o?.repository) {
    const a = o.repository !== "auto" ? o.repository : void 0;
    n.pinActiveRepository(a);
  }
}), Gi.appendMenuItem(Nt.SCMSourceControl, {
  group: "100_end",
  command: {
    id: "scm.openInTerminal",
    title: D(9223, null)
  },
  when: ft.and(XYt.isEqualTo(""), ft.equals("scmProviderHasRootUri", !0), ft.or(ft.equals("config.terminal.sourceControlRepositoriesKind", "external"), ft.equals("config.terminal.sourceControlRepositoriesKind", "both")))
}), Gi.appendMenuItem(Nt.SCMSourceControl, {
  group: "100_end",
  command: {
    id: "scm.openInIntegratedTerminal",
    title: D(9224, null)
  },
  when: ft.and(ft.equals("scmProviderHasRootUri", !0), ft.or(ft.equals("config.terminal.sourceControlRepositoriesKind", "integrated"), ft.equals("config.terminal.sourceControlRepositoriesKind", "both")))
});
var PyI = class extends ln {
  constructor() {
    super({
      id: "workbench.scm.action.openBugbotSettings",
      title: xt(9225, "Agent Review Settings"),
      icon: yt.settingsGear,
      menu: {
        id: Nt.ViewTitle,
        group: "navigation",
        when: ft.regex("view", new RegExp(`^${WNi}`)),
        order: 100
      }
    });
  }
  run(t) {
    t.get(sr).executeCommand(hP, "git-prs", Hds);
  }
};
Ht(PyI);
var MyI = class extends ln {
  constructor() {
    super({
      id: "workbench.scm.action.triggerAgentReview",
      title: xt(9226, "Start Agent Review"),
      f1: !0
    });
  }
  async run(t) {
    const e = t.get(_n),
      n = t.get($r),
      i = t.get(vX),
      r = t.get(kr),
      s = t.get(bb),
      o = t.get(KS),
      a = t.get(NE),
      l = t.get(yi),
      c = e.invokeFunction(d => d.get(Zr)),
      u = {
        instantiationService: e,
        notificationService: n,
        everythingProviderService: i,
        workspaceContextService: r,
        viewsService: s,
        viewDescriptorService: o,
        cursorIgnoreService: a,
        storageService: l,
        analyticsService: c
      };
    c.trackEvent("bug_bot.run_ide_bug_finder", {
      entrypoint: "command-palette"
    }), await GNi(u), await w3n(u, {
      where: {
        location: "allWorkspaces",
        source: {
          kind: "workingTree"
        }
      }
    });
  }
};
Ht(MyI), Cn(OC, bXc, 1), Cn(ODn, TXc, 1), Cn(Mct, $1s, 1), h8e.register(new IyI()), E(), sa(), Ve(), wr(), Xi(), ds(), Yi(), ba();