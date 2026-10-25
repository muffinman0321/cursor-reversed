var $Ia = class extends KMe {
  constructor(e, t, n, i, r, s) {
    super(e, {
      isResizeable: !0,
      frameWidth: 1,
      keepEditorSelection: !0,
      className: "dirty-diff"
    }, i), this.model = t, this.themeService = n, this.menuService = r, this.contextKeyService = s, this._index = 0, this._provider = "", this.height = void 0, this._disposables.add(n.onDidColorThemeChange(this._applyTheme, this)), this._applyTheme(n.getColorTheme()), ba.isEmpty(this.model.originalTextModels) || (s = s.createOverlay([["originalResourceScheme", ba.first(this.model.originalTextModels)?.uri.scheme], ["originalResourceSchemes", ba.map(this.model.originalTextModels, o => o.uri.scheme)]])), this.create(), e.hasModel() ? this.title = _o(e.getModel().uri) : this.title = "", this.setTitle(this.title);
  }
  get provider() {
    return this._provider;
  }
  get index() {
    return this._index;
  }
  get visibleRange() {
    const e = this.diffEditor.getModifiedEditor().getVisibleRanges();
    return e.length >= 0 ? e[0] : void 0;
  }
  showChange(e, t = !0) {
    const n = this.model.changes[e],
      i = n.change;
    if (this._index = e, this.contextKeyService.createKey("originalResourceScheme", this.model.changes[e].original.scheme), this.updateActions(), this._provider = n.label, this.change = i, ba.isEmpty(this.model.originalTextModels)) return;
    It.once(this.diffEditor.onDidUpdateDiff)(() => setTimeout(() => this.revealChange(i), 0));
    const s = this.model.getDiffEditorModel(n.original);
    if (!s) return;
    this.diffEditor.setModel(s), this.dropdown?.setSelection(n.label);
    const o = new Yn(hZo(i), 1),
      a = this.editor.getOption(68),
      c = this.editor.getLayoutInfo().height,
      l = Math.floor(c / a),
      u = Math.min(B5b(i) + 8, Math.floor(l / 3));
    this.renderTitle(n.label);
    const h = dZo(i),
      p = F5b(this.themeService.getColorTheme(), h);
    this.style({
      frameColor: p,
      arrowColor: p
    });
    const g = [];
    let f = e;
    for (const v of this.model.changes) v.label === this.model.changes[this._index].label && (g.push(v.change), n === v && (f = g.length - 1));
    this._actionbarWidget.context = [s.modified.uri, g, f], t && (this.show(o, u), this.editor.setPosition(o), this.editor.focus());
  }
  renderTitle(e) {
    const t = this.model.quickDiffChanges.get(e),
      n = t.indexOf(this._index);
    let i;
    this.shouldUseDropdown() ? (i = this.model.changes.length > 1 ? k(9148, null, n + 1, t.length) : k(9149, null, n + 1, t.length), this.dropdownContainer.style.display = "inherit") : (i = this.model.changes.length > 1 ? k(9146, null, e, n + 1, t.length) : k(9147, null, e, n + 1, t.length), this.dropdownContainer.style.display = "none"), this.setTitle(this.title, i);
  }
  switchQuickDiff(e) {
    const t = e?.provider;
    if (t === this.model.changes[this._index].label) return;
    let n = this._index < this.model.changes.length - 1 ? this._index + 1 : 0;
    for (let s = n; s !== this._index; s < this.model.changes.length - 1 ? s++ : s = 0) if (this.model.changes[s].label === t) {
      n = s;
      break;
    }
    let i = this._index > 0 ? this._index - 1 : this.model.changes.length - 1;
    for (let s = i; s !== this._index; s >= 0 ? s-- : s = this.model.changes.length - 1) if (this.model.changes[s].label === t) {
      i = s;
      break;
    }
    const r = Math.abs(this.model.changes[n].change.modifiedEndLineNumber - this.model.changes[this._index].change.modifiedEndLineNumber) < Math.abs(this.model.changes[i].change.modifiedEndLineNumber - this.model.changes[this._index].change.modifiedEndLineNumber) ? n : i;
    this.showChange(r, !1);
  }
  shouldUseDropdown() {
    const e = this.model.quickDiffs.filter(n => n.visible);
    return this.model.getQuickDiffResults().filter(n => e.some(i => i.label === n.label)).filter(n => n.changes.length > 0).length > 1;
  }
  updateActions() {
    if (!this._actionbarWidget) return;
    const e = this.instantiationService.createInstance(qZn, this.editor, new g2m(this.editor), Ft.asClassName(Xel)),
      t = this.instantiationService.createInstance(qZn, this.editor, new f2m(this.editor), Ft.asClassName(Zel));
    this._disposables.add(e), this._disposables.add(t), this.menu && this.menu.dispose(), this.menu = this.menuService.createMenu(Le.SCMChangeContext, this.contextKeyService);
    const n = HY(this.menu.getActions({
      shouldForwardArgs: !0
    }));
    this._actionbarWidget.clear(), this._actionbarWidget.push(n.reverse(), {
      label: !1,
      icon: !0
    }), this._actionbarWidget.push([t, e], {
      label: !1,
      icon: !0
    }), this._actionbarWidget.push(this._disposables.add(new dr("peekview.close", k(9150, null), Ft.asClassName(Oe.close), !0, () => this.dispose())), {
      label: !1,
      icon: !0
    });
  }
  _fillHead(e) {
    super._fillHead(e, !0);
    const t = this.model.quickDiffs.filter(n => n.visible);
    this.dropdownContainer = BCe(this._titleElement, ze(".dropdown")), this.dropdown = this.instantiationService.createInstance(BIa, new Rkk(n => this.switchQuickDiff(n)), t.map(n => n.label), this.model.changes[this._index].label), this.dropdown.render(this.dropdownContainer), this.updateActions();
  }
  _getActionBarOptions() {
    const e = new Mkk();
    return this._disposables.add(e), this._disposables.add(e.onDidRun(t => {
      !(t.action instanceof qZn) && !t.error && this.dispose();
    })), {
      ...super._getActionBarOptions(),
      actionRunner: e
    };
  }
  _fillBody(e) {
    const t = {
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
    this.diffEditor = this.instantiationService.createInstance(hMt, e, t, {}, this.editor), this._disposables.add(this.diffEditor);
  }
  _onWidth(e) {
    typeof this.height > "u" || this.diffEditor.layout({
      height: this.height,
      width: e
    });
  }
  _doLayoutBody(e, t) {
    super._doLayoutBody(e, t), this.diffEditor.layout({
      height: e,
      width: t
    }), typeof this.height > "u" && this.change && this.revealChange(this.change), this.height = e;
  }
  revealChange(e) {
    let t, n;
    e.modifiedEndLineNumber === 0 ? (t = e.modifiedStartLineNumber, n = e.modifiedStartLineNumber + 1) : e.originalEndLineNumber > 0 ? (t = e.modifiedStartLineNumber - 1, n = e.modifiedEndLineNumber + 1) : (t = e.modifiedStartLineNumber, n = e.modifiedEndLineNumber), this.diffEditor.revealLinesInCenter(t, n, 1);
  }
  _applyTheme(e) {
    const t = e.getColor(f0e) || Ri.transparent;
    this.style({
      arrowColor: t,
      frameColor: t,
      headerBackgroundColor: e.getColor(DXe) || Ri.transparent,
      primaryHeadingColor: e.getColor(PXe),
      secondaryHeadingColor: e.getColor(LXe)
    });
  }
  revealRange(e) {
    this.editor.revealLineInCenterIfOutsideViewport(e.endLineNumber, 0);
  }
  hasFocus() {
    return this.diffEditor.hasTextFocus();
  }
  dispose() {
    super.dispose(), this.menu?.dispose();
  }
};
$Ia = re([C(2, Gr), C(3, wt), C(4, hu), C(5, Tn)], $Ia);
var mje = class extends Ee {
  constructor(e, t, n, i, r) {
    if (super(), this.editor = e, this.configurationService = n, this.quickDiffModelService = i, this.instantiationService = r, this.model = null, this.widget = null, this.session = this._register(new on()), this.mouseDownInfo = null, this.enabled = !1, this.gutterActionDisposables = new We(), this.enabled = !t.getContextKeyValue("isInDiffEditor"), this.stylesheet = pS(void 0, void 0, this._store), this.enabled) {
      this.isQuickDiffVisible = m2m.bindTo(t), this._register(e.onDidChangeModel(() => this.close()));
      const s = It.filter(n.onDidChangeConfiguration, o => o.affectsConfiguration("scm.diffDecorationsGutterAction"));
      this._register(s(this.onDidChangeGutterAction, this)), this.onDidChangeGutterAction();
    }
  }
  static get(e) {
    return e.getContribution(mje.ID);
  }
  onDidChangeGutterAction() {
    const e = this.configurationService.getValue("scm.diffDecorationsGutterAction");
    this.gutterActionDisposables.clear(), e === "diff" ? (this.gutterActionDisposables.add(this.editor.onMouseDown(t => this.onEditorMouseDown(t))), this.gutterActionDisposables.add(this.editor.onMouseUp(t => this.onEditorMouseUp(t))), this.stylesheet.textContent = `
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
  next(e) {
    if (!this.assertWidget() || !this.widget || !this.model) return;
    let t;
    if (this.editor.hasModel() && (typeof e == "number" || !this.widget.provider)) t = this.model.findNextClosestChange(typeof e == "number" ? e : this.editor.getPosition().lineNumber, !0, this.widget.provider);else {
      const n = this.model.quickDiffChanges.get(this.widget.provider) ?? this.model.quickDiffChanges.values().next().value,
        i = n.findIndex(r => r === this.widget.index);
      t = n[vgt(i + 1, n.length)];
    }
    this.widget.showChange(t);
  }
  previous(e) {
    if (!this.assertWidget() || !this.widget || !this.model) return;
    let t;
    if (this.editor.hasModel() && typeof e == "number") t = this.model.findPreviousClosestChange(typeof e == "number" ? e : this.editor.getPosition().lineNumber, !0, this.widget.provider);else {
      const n = this.model.quickDiffChanges.get(this.widget.provider) ?? this.model.quickDiffChanges.values().next().value,
        i = n.findIndex(r => r === this.widget.index);
      t = n[vgt(i - 1, n.length)];
    }
    this.widget.showChange(t);
  }
  close() {
    this.session.clear();
  }
  assertWidget() {
    if (!this.enabled) return !1;
    if (this.widget) return !this.model || this.model.changes.length === 0 ? (this.close(), !1) : !0;
    const e = this.editor.getModel();
    if (!e) return !1;
    const t = this.quickDiffModelService.createQuickDiffModelReference(e.uri);
    if (!t) return !1;
    if (t.object.changes.length === 0) return t.dispose(), !1;
    this.model = t.object, this.widget = this.instantiationService.createInstance($Ia, this.editor, this.model), this.isQuickDiffVisible.set(!0);
    const n = new We();
    return n.add(It.once(this.widget.onDidClose)(this.close, this)), It.chain(this.model.onDidChange, r => r.filter(s => s.diff.length > 0).map(s => s.diff))(this.onDidModelChange, this, n), n.add(t), n.add(this.widget), n.add(en(() => {
      this.model = null, this.widget = null, this.isQuickDiffVisible.set(!1), this.editor.focus();
    })), this.session.value = n, !0;
  }
  onDidModelChange(e) {
    if (!(!this.model || !this.widget || this.widget.hasFocus())) {
      for (const t of e) if (t.start <= this.widget.index) {
        this.next();
        return;
      }
      this.refresh();
    }
  }
  onEditorMouseDown(e) {
    this.mouseDownInfo = null;
    const t = e.target.range;
    if (!t || !e.event.leftButton || e.target.type !== 4 || !e.target.element || e.target.element.className.indexOf("dirty-diff-glyph") < 0) return;
    const n = e.target.detail,
      i = e.target.element.offsetLeft,
      r = n.offsetX - i;
    r < -3 || r > 3 || (this.mouseDownInfo = {
      lineNumber: t.startLineNumber
    });
  }
  onEditorMouseUp(e) {
    if (!this.mouseDownInfo) return;
    const {
      lineNumber: t
    } = this.mouseDownInfo;
    this.mouseDownInfo = null;
    const n = e.target.range;
    if (!n || n.startLineNumber !== t || e.target.type !== 4) return;
    const i = this.editor.getModel();
    if (!i) return;
    const r = this.quickDiffModelService.createQuickDiffModelReference(i.uri);
    if (r) try {
      const s = r.object.changes.findIndex(o => U5b(t, o.change));
      if (s < 0) return;
      s === this.widget?.index ? this.close() : this.next(t);
    } finally {
      r.dispose();
    }
  }
  dispose() {
    this.close(), this.gutterActionDisposables.dispose(), super.dispose();
  }
};
mje.ID = "editor.contrib.quickdiff", mje = re([C(1, Tn), C(2, qt), C(3, txt), C(4, wt)], mje);
var g2m = class extends Ka {
  constructor(e) {
    super({
      id: "editor.action.dirtydiff.previous",
      label: De(9153, "Show Previous Change"),
      precondition: sj.toNegated(),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Shift | Me.Alt | ve.F3,
        weight: 100
      }
    }), this.outerEditor = e;
  }
  run(e) {
    const t = this.outerEditor ?? zZn(e);
    if (!t) return;
    const n = mje.get(t);
    n && n.canNavigate() && n.previous();
  }
};
vo(g2m);
var f2m = class extends Ka {
  constructor(e) {
    super({
      id: "editor.action.dirtydiff.next",
      label: De(9154, "Show Next Change"),
      precondition: sj.toNegated(),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Alt | ve.F3,
        weight: 100
      }
    }), this.outerEditor = e;
  }
  run(e) {
    const t = this.outerEditor ?? zZn(e);
    if (!t) return;
    const n = mje.get(t);
    n && n.canNavigate() && n.next();
  }
};
vo(f2m);
var Dkk = class extends Ka {
  constructor() {
    super({
      id: "workbench.action.editor.previousChange",
      label: De(9155, "Go to Previous Change"),
      precondition: he.and(sj.toNegated(), IIa.notEqualsTo(0)),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Shift | Me.Alt | ve.F5,
        weight: 100
      }
    });
  }
  async run(e) {
    const t = zZn(e),
      n = e.get(P0),
      i = e.get(Cm),
      r = e.get(ic),
      s = e.get(txt);
    if (!t || !t.hasModel()) return;
    const o = s.createQuickDiffModelReference(t.getModel().uri);
    try {
      if (!o || o.object.changes.length === 0) return;
      const a = t.getPosition().lineNumber,
        c = o.object.findPreviousClosestChange(a, !1),
        l = o.object.changes[c];
      await _2m(l.change, n), v2m(l.change, t, i, r);
    } finally {
      o?.dispose();
    }
  }
};
vo(Dkk);
var Pkk = class extends Ka {
  constructor() {
    super({
      id: "workbench.action.editor.nextChange",
      label: De(9156, "Go to Next Change"),
      precondition: he.and(sj.toNegated(), IIa.notEqualsTo(0)),
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Alt | ve.F5,
        weight: 100
      }
    });
  }
  async run(e) {
    const t = e.get(P0),
      n = zZn(e),
      i = e.get(Cm),
      r = e.get(ic),
      s = e.get(txt);
    if (!n || !n.hasModel()) return;
    const o = s.createQuickDiffModelReference(n.getModel().uri);
    try {
      if (!o || o.object.changes.length === 0) return;
      const a = n.getPosition().lineNumber,
        c = o.object.findNextClosestChange(a, !1),
        l = o.object.changes[c].change;
      await _2m(l, t), v2m(l, n, i, r);
    } finally {
      o?.dispose();
    }
  }
};
vo(Pkk), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "7_change_nav",
  command: {
    id: "editor.action.dirtydiff.next",
    title: k(9151, null)
  },
  order: 1
}), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "7_change_nav",
  command: {
    id: "editor.action.dirtydiff.previous",
    title: k(9152, null)
  },
  order: 2
}), rs.registerCommandAndKeybindingRule({
  id: "closeQuickDiff",
  weight: 150,
  primary: ve.Escape,
  secondary: [Me.Shift | ve.Escape],
  when: he.and(m2m),
  handler: e => {
    const t = zZn(e);
    if (!t) return;
    const n = mje.get(t);
    n && n.close();
  }
});
function v2m(e, t, n, i) {
  const r = new Yn(e.modifiedStartLineNumber, 1);
  t.setPosition(r), t.revealPositionInCenter(r), n.isScreenReaderOptimized() && (t.setSelection({
    startLineNumber: e.modifiedStartLineNumber,
    startColumn: 0,
    endLineNumber: e.modifiedStartLineNumber,
    endColumn: Number.MAX_VALUE
  }), i.getActiveCodeEditor()?.writeScreenReaderContent("diff-navigation"));
}
async function _2m(e, t) {
  switch (dZo(e)) {
    case ext.Add:
      t.playSignal(Of.diffLineInserted, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
    case ext.Delete:
      t.playSignal(Of.diffLineDeleted, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
    case ext.Modify:
      t.playSignal(Of.diffLineModified, {
        allowManyInParallel: !0,
        source: "quickDiffDecoration"
      });
      break;
  }
}
function zZn(e) {
  const t = e.get(ic).listDiffEditors();
  for (const n of t) if (n.hasTextFocus() && n instanceof hMt) return n.getParentEditor();
  return Khs(e);
}
Cc(), Id(), I(), we(), ut(), wi(), dn(), Id(), Op(), cE();
var Lkk = class {
    constructor() {
      this.name = "scm", this.type = "help", this.priority = 100, this.when = he.or(he.and(he.equals("activeViewlet", "workbench.view.scm"), BEe), he.equals(bT.key, BRo), he.equals(bT.key, LF), he.equals(bT.key, c$e));
    }
    getProvider(e) {
      const t = e.get(Wn),
        n = e.get(O8),
        i = e.get(Oc);
      return new HIa(t, n, i);
    }
  },
  HIa = class extends Ee {
    constructor(e, t, n) {
      super(), this._commandService = e, this._scmViewService = t, this._viewsService = n, this.id = "scm", this.verbositySettingKey = "accessibility.verbosity.sourceControl", this.options = {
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
      const e = [];
      if (this._scmViewService.visibleRepositories.length > 1) {
        const n = this._scmViewService.visibleRepositories.map(i => i.provider.name).join(", ");
        e.push(k(9241, null, n));
      }
      const t = this._scmViewService.focusedRepository;
      if (t) {
        e.push(k(9242, null, t.provider.name));
        const n = t.provider.historyProvider.get()?.historyItemRef.get();
        n && e.push(k(9243, null, n.name)), t.input.visible && t.input.enabled && t.input.value !== "" && e.push(k(9244, null, t.input.value));
        const i = t.provider.actionButton.get();
        if (i) {
          const s = i.command.tooltip ?? i.command.title,
            o = i.enabled ? k(9245, null) : k(9246, null);
          e.push(k(9247, null, s, o));
        }
        const r = [];
        for (const s of t.provider.groups) r.push(`${s.label} (${s.resources.length} resource(s))`);
        t.provider.groups.map(s => s.label).join(", "), e.push(k(9248, null, r.join(", ")));
      }
      return e.push(k(9249, null)), e.push(k(9250, null)), e.push(k(9251, null)), e.push(k(9252, null)), e.push(k(9253, null)), e.push(k(9254, null)), e.push(k(9255, null)), e.push(k(9256, null)), e.push(k(9257, null)), e.push(k(9258, null)), e.push(k(9259, null)), e.push(k(9260, null)), e.push(k(9261, null)), e.push(k(9262, null)), e.push(k(9263, null)), e.push(k(9264, null)), e.join(`
`);
    }
  };
HIa = re([C(0, Wn), C(1, O8), C(2, Oc)], HIa), wd(), I(), wi(), nt(), tr(), yZ(), di(), Op(), bd(), Ks(), sd(), Vn(), H2(), ea(), Tp(), ul(), FUn(), Xn();
var Nkk = "editor_review_cta_uses_review_bugbot",
  Okk = "review-bugbot",
  Fkk = "review-bugbot/SKILL.md";
function WIa(e, t, n) {
  e.increment({
    stat: "bug_bot.editor_review_cta_route",
    tags: {
      transition: t,
      reason: n
    }
  });
}
xi.registerCommand("cursor.runEditorBugbot", async (e, t, n) => {
  const i = e.get(wt),
    r = e.get(pi),
    s = e.get(oH),
    o = e.get(ei),
    a = e.get(Oc),
    c = e.get(ah),
    l = e.get(iP),
    u = e.get(_n),
    h = i.invokeFunction(w => w.get(zr)),
    p = i.invokeFunction(w => w.get(Yo)),
    g = ph(u, "autoRunBugbotOnCommit") ?? !1;
  if (h.checkFeatureGate("bugbot_autorun_killswitch", {
    disableExposureLog: !1
  }) || !g) return;
  const v = {
      instantiationService: i,
      notificationService: r,
      everythingProviderService: s,
      workspaceContextService: o,
      viewsService: a,
      viewDescriptorService: c,
      cursorIgnoreService: l,
      storageService: u,
      analyticsService: p
    },
    b = i.invokeFunction(w => w.get(ESe));
  b.getSnapshot()?.isRunning && (b.cancel(), b.clear()), p.trackEvent("bug_bot.run_ide_bug_finder", {
    entrypoint: "auto-run-on-commit"
  }), await iAt(v, {
    where: {
      location: "repo",
      rootUri: t,
      source: {
        kind: "branch",
        headRef: n
      }
    },
    inBackgroundSubsidized: !0
  });
}), xi.registerCommand("cursor.openBugbotPane", async e => {
  const t = e.get(wt),
    n = t.invokeFunction(r => r.get(Yo)),
    i = {
      instantiationService: t,
      notificationService: e.get(pi),
      everythingProviderService: e.get(oH),
      workspaceContextService: e.get(ei),
      viewsService: e.get(Oc),
      viewDescriptorService: e.get(ah),
      cursorIgnoreService: e.get(iP),
      storageService: e.get(_n),
      analyticsService: n
    };
  await Rjn(i);
}), xi.registerCommand("cursor.reviewBugbotFromAd", async (e, t) => {
  const n = e.get(wt),
    i = n.invokeFunction(w => w.get(Yo)),
    r = n.invokeFunction(w => w.get(yp)),
    s = e.get(ei),
    o = e.get(pi),
    a = e.get(Gn),
    c = w => {
      i.trackEvent("bug_bot.review_cta_bail", {
        reason: w
      });
    },
    l = s.getWorkspace(),
    u = l.folders;
  if (u.length === 0) {
    c("no_workspace_folder"), o.info("Open a folder to run Bugbot review.");
    return;
  }
  const h = NFy(t),
    p = Hra({
      target: h,
      currentWorkspaceId: l.id,
      folders: u,
      extUri: e.get(xa).extUri
    });
  if (p.kind === "unresolved") {
    c(p.reason), o.info("Open the repository you just committed in to run Bugbot review, or open the Bugbot pane manually.");
    return;
  }
  const g = {
      everythingProviderService: e.get(oH),
      viewsService: e.get(Oc),
      viewDescriptorService: e.get(ah),
      cursorIgnoreService: e.get(iP),
      storageService: e.get(_n)
    },
    v = n.invokeFunction(w => w.get(zr)).checkFeatureGate(Nkk, {
      disableExposureLog: !1
    });
  let b;
  if (v) {
    let w = "unavailable";
    try {
      if (await e.get(YYt).openComposerWithSkillMention({
        skillId: Okk,
        skillFilename: Fkk,
        initialPrompt: `Review changes in the repository at ${JSON.stringify(ySr(p.rootUri))}.`,
        logPrefix: "reviewBugbotFromAd",
        autoSubmit: !0,
        requireBuiltinSkill: !0,
        onUnavailable: x => {
          w = x;
        }
      })) {
        i.trackEvent("bug_bot.review_cta_managed_started"), WIa(r, "managed_started", "none");
        return;
      }
    } catch (E) {
      w = "error", a.error("[reviewBugbotFromAd] managed review handoff failed", E);
    }
    i.trackEvent("bug_bot.review_cta_managed_fallback", {
      reason: w
    }), WIa(r, "managed_fallback", w), b = w;
  }
  const y = {
    instantiationService: n,
    notificationService: o,
    everythingProviderService: g.everythingProviderService,
    workspaceContextService: s,
    viewsService: g.viewsService,
    viewDescriptorService: g.viewDescriptorService,
    cursorIgnoreService: g.cursorIgnoreService,
    storageService: g.storageService,
    analyticsService: i
  };
  b !== void 0 && WIa(r, "control_fallback_started", b), i.trackEvent("bug_bot.run_ide_bug_finder", {
    entrypoint: "in_app_ad"
  }), await Rjn(y), await iAt(y, {
    where: {
      location: "repo",
      rootUri: p.rootUri,
      source: {
        kind: "singleCommit",
        commit: "HEAD"
      }
    },
    inBackgroundSubsidized: !1
  });
}), xi.registerCommand("cursor.enableAutoReviewOnCommit", e => {
  const t = e.get(_n),
    i = e.get(wt).invokeFunction(r => r.get(Yo));
  Lv(t, "autoRunBugbotOnCommit", !0), i.trackEvent("bug_bot.autorun_on_commit_toggled", {
    enabled: !0,
    source: "in_app_ad"
  });
}), Vn(), xo(), V2(), tr(), yZ(), di(), bd(), H2(), ea(), bMe.registerLanguage({
  id: "scminput",
  extensions: [],
  aliases: [],
  mimetypes: ["text/x-scm-input"]
}), yn.as(Mu.Workbench).registerWorkbenchContribution(xIa, 3), vp(mje.ID, mje, 1), yn.as(Mu.Workbench).registerWorkbenchContribution(AIa, 3, {
  disableInGlass: !0
}), yn.as(Mu.Workbench).registerWorkbenchContribution(RIa, 3), ls(VZn.ID, VZn, ds.AfterRestored), yn.as(gu.Configuration).registerConfiguration({
  id: "scm",
  order: 5,
  title: k(9157, null),
  type: "object",
  scope: 5,
  properties: {
    "scm.diffDecorations": {
      type: "string",
      enum: ["all", "gutter", "overview", "minimap", "none"],
      enumDescriptions: [k(9158, null), k(9159, null), k(9160, null), k(9161, null), k(9162, null)],
      default: "all",
      description: k(9163, null)
    },
    "scm.diffDecorationsGutterWidth": {
      type: "number",
      enum: [1, 2, 3, 4, 5],
      default: 3,
      description: k(9164, null)
    },
    "scm.diffDecorationsGutterVisibility": {
      type: "string",
      enum: ["always", "hover"],
      enumDescriptions: [k(9165, null), k(9166, null)],
      description: k(9167, null),
      default: "always"
    },
    "scm.diffDecorationsGutterAction": {
      type: "string",
      enum: ["diff", "none"],
      enumDescriptions: [k(9168, null), k(9169, null)],
      description: k(9170, null),
      default: "diff"
    },
    "scm.diffDecorationsGutterPattern": {
      type: "object",
      description: k(9171, null),
      additionalProperties: !1,
      properties: {
        added: {
          type: "boolean",
          description: k(9172, null)
        },
        modified: {
          type: "boolean",
          description: k(9173, null)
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
      enumDescriptions: [k(9174, null), k(9175, null), k(9176, null)],
      description: k(9177, null),
      default: "false"
    },
    "scm.alwaysShowActions": {
      type: "boolean",
      description: k(9178, null),
      default: !1
    },
    "scm.countBadge": {
      type: "string",
      enum: ["all", "focused", "off"],
      enumDescriptions: [k(9179, null), k(9180, null), k(9181, null)],
      description: k(9182, null),
      default: "all"
    },
    "scm.providerCountBadge": {
      type: "string",
      enum: ["hidden", "auto", "visible"],
      enumDescriptions: [k(9183, null), k(9184, null), k(9185, null)],
      markdownDescription: k(9186, null, "`#scm.alwaysShowRepositories#`"),
      default: "hidden"
    },
    "scm.defaultViewMode": {
      type: "string",
      enum: ["tree", "list"],
      enumDescriptions: [k(9187, null), k(9188, null)],
      description: k(9189, null),
      default: "list"
    },
    "scm.defaultViewSortKey": {
      type: "string",
      enum: ["name", "path", "status"],
      enumDescriptions: [k(9190, null), k(9191, null), k(9192, null)],
      description: k(9193, null),
      default: "path"
    },
    "scm.autoReveal": {
      type: "boolean",
      description: k(9194, null),
      default: !0
    },
    "scm.inputFontFamily": {
      type: "string",
      markdownDescription: k(9195, null),
      default: "default"
    },
    "scm.inputFontSize": {
      type: "number",
      markdownDescription: k(9196, null),
      default: 13
    },
    "scm.inputMaxLineCount": {
      type: "number",
      markdownDescription: k(9197, null),
      minimum: 1,
      maximum: 50,
      default: 10
    },
    "scm.inputMinLineCount": {
      type: "number",
      markdownDescription: k(9198, null),
      minimum: 1,
      maximum: 50,
      default: 1
    },
    "scm.alwaysShowRepositories": {
      type: "boolean",
      markdownDescription: k(9199, null),
      default: !1
    },
    "scm.maxRenderedResources": {
      type: "number",
      markdownDescription: k(9200, null),
      minimum: 0,
      default: 5e3
    },
    "scm.repositories.sortOrder": {
      type: "string",
      enum: ["discovery time", "name", "path"],
      enumDescriptions: [k(9201, null), k(9202, null), k(9203, null)],
      description: k(9204, null),
      default: "discovery time"
    },
    "scm.repositories.visible": {
      type: "number",
      description: k(9205, null),
      default: 10
    },
    "scm.showActionButton": {
      type: "boolean",
      markdownDescription: k(9206, null),
      default: !0
    },
    "scm.showInputActionButton": {
      type: "boolean",
      markdownDescription: k(9207, null),
      default: !0
    },
    "scm.workingSets.enabled": {
      type: "boolean",
      description: k(9208, null),
      default: !1
    },
    "scm.workingSets.default": {
      type: "string",
      enum: ["empty", "current"],
      enumDescriptions: [k(9209, null), k(9210, null)],
      description: k(9211, null),
      default: "current"
    },
    "scm.compactFolders": {
      type: "boolean",
      description: k(9212, null),
      default: !0
    },
    "scm.graph.pageOnScroll": {
      type: "boolean",
      description: k(9213, null),
      default: !0
    },
    "scm.graph.pageSize": {
      type: "number",
      description: k(9214, null),
      minimum: 1,
      maximum: 1e3,
      default: 50
    },
    "scm.graph.badges": {
      type: "string",
      enum: ["all", "filter"],
      enumDescriptions: [k(9215, null), k(9216, null)],
      description: k(9217, null),
      default: "filter"
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "scm.acceptInput",
  metadata: {
    description: k(9218, null),
    args: []
  },
  weight: 200,
  when: he.has("scmRepository"),
  primary: Me.CtrlCmd | ve.Enter,
  handler: e => {
    const i = e.get(Tn).getContext(mS()).getValue("scmRepository");
    if (!i) return Promise.resolve(null);
    const s = e.get(H0).getRepository(i);
    if (!s?.provider.acceptInputCommand) return Promise.resolve(null);
    const o = s.provider.acceptInputCommand.id,
      a = s.provider.acceptInputCommand.arguments;
    return e.get(Wn).executeCommand(o, ...(a || []));
  }
}), rs.registerCommandAndKeybindingRule({
  id: "scm.clearInput",
  weight: 200,
  when: he.and(he.has("scmRepository"), Um.Visible.toNegated(), mn.hasNonEmptySelection.toNegated()),
  primary: ve.Escape,
  handler: async e => {
    const t = e.get(H0),
      r = e.get(Tn).getContext(mS()).getValue("scmRepository");
    (r ? t.getRepository(r) : void 0)?.input.setValue("", !0);
  }
});
var b2m = {
    description: {
      description: k(9219, null),
      args: []
    },
    weight: 200,
    handler: e => {
      const t = e.get(Tn),
        n = e.get(H0),
        r = t.getContext(mS()).getValue("scmRepository");
      (r ? n.getRepository(r) : void 0)?.input.showNextHistoryValue();
    }
  },
  y2m = {
    description: {
      description: k(9220, null),
      args: []
    },
    weight: 200,
    handler: e => {
      const t = e.get(Tn),
        n = e.get(H0),
        r = t.getContext(mS()).getValue("scmRepository");
      (r ? n.getRepository(r) : void 0)?.input.showPreviousHistoryValue();
    }
  };
rs.registerCommandAndKeybindingRule({
  ...b2m,
  id: "scm.viewNextCommit",
  when: he.and(he.has("scmRepository"), he.has("scmInputIsInLastPosition"), Um.Visible.toNegated()),
  primary: ve.DownArrow
}), rs.registerCommandAndKeybindingRule({
  ...y2m,
  id: "scm.viewPreviousCommit",
  when: he.and(he.has("scmRepository"), he.has("scmInputIsInFirstPosition"), Um.Visible.toNegated()),
  primary: ve.UpArrow
}), rs.registerCommandAndKeybindingRule({
  ...b2m,
  id: "scm.forceViewNextCommit",
  when: he.has("scmRepository"),
  primary: Me.Alt | ve.DownArrow
}), rs.registerCommandAndKeybindingRule({
  ...y2m,
  id: "scm.forceViewPreviousCommit",
  when: he.has("scmRepository"),
  primary: Me.Alt | ve.UpArrow
}), xi.registerCommand("scm.openInIntegratedTerminal", async (e, ...t) => {
  if (!t || t.length === 0) return;
  const n = e.get(Wn),
    i = e.get(fu);
  let r = t.length === 1 ? t[0] : void 0;
  if (!r) {
    const s = i.lastFocusedList,
      o = s?.getHTMLElement();
    if (s instanceof WV && o && yD(o)) {
      const [a] = s.getFocus(),
        c = s.element(a);
      n7(c) && (r = c.provider);
    }
  }
  r?.rootUri && (await n.executeCommand("openInIntegratedTerminal", r.rootUri));
}), xi.registerCommand("scm.openInTerminal", async (e, t) => {
  if (!t || !t.rootUri) return;
  await e.get(Wn).executeCommand("openInTerminal", t.rootUri);
}), xi.registerCommand("scm.setActiveProvider", async e => {
  const t = e.get(wt),
    n = e.get(O8),
    i = k(9221, null),
    r = k(9222, null),
    o = await t.createInstance(OIa, i, r).pickRepository();
  if (o?.repository) {
    const a = o.repository !== "auto" ? o.repository : void 0;
    n.pinActiveRepository(a);
  }
}), Fn.appendMenuItem(Le.SCMSourceControl, {
  group: "100_end",
  command: {
    id: "scm.openInTerminal",
    title: k(9223, null)
  },
  when: he.and(d2e.isEqualTo(""), he.equals("scmProviderHasRootUri", !0), he.or(he.equals("config.terminal.sourceControlRepositoriesKind", "external"), he.equals("config.terminal.sourceControlRepositoriesKind", "both")))
}), Fn.appendMenuItem(Le.SCMSourceControl, {
  group: "100_end",
  command: {
    id: "scm.openInIntegratedTerminal",
    title: k(9224, null)
  },
  when: he.and(he.equals("scmProviderHasRootUri", !0), he.or(he.equals("config.terminal.sourceControlRepositoriesKind", "integrated"), he.equals("config.terminal.sourceControlRepositoriesKind", "both")))
});
var Bkk = class extends vt {
  constructor() {
    super({
      id: "workbench.scm.action.openBugbotSettings",
      title: De(9225, "Agent Review Settings"),
      icon: Oe.settingsGear,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.regex("view", new RegExp(`^${iat}`)),
        order: 100
      }
    });
  }
  run(e) {
    e.get(Wn).executeCommand(cR, "git-prs", Zir);
  }
};
Ye(Bkk);
var Ukk = class extends vt {
  constructor() {
    super({
      id: "workbench.scm.action.triggerAgentReview",
      title: De(9226, "Start Agent Review"),
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(wt),
      n = e.get(pi),
      i = e.get(oH),
      r = e.get(ei),
      s = e.get(Oc),
      o = e.get(ah),
      a = e.get(iP),
      c = e.get(_n),
      l = t.invokeFunction(h => h.get(Yo)),
      u = {
        instantiationService: t,
        notificationService: n,
        everythingProviderService: i,
        workspaceContextService: r,
        viewsService: s,
        viewDescriptorService: o,
        cursorIgnoreService: a,
        storageService: c,
        analyticsService: l
      };
    l.trackEvent("bug_bot.run_ide_bug_finder", {
      entrypoint: "command-palette"
    }), await Rjn(u), await iAt(u, {
      where: {
        location: "allWorkspaces",
        source: {
          kind: "workingTree"
        }
      }
    });
  }
};
Ye(Ukk), un(H0, DIa, 1), un(gWn, FIa, 1), un(txt, mZo, 1), TB.register(new Lkk()), I(), Si(), Hr(), we(), ut(), dn(), wm(), ob(), pr(), hh(), ms(), bd(), Op(), I(), ut(), dn();
var $ct = {
    IsEnabled: new Mt("isWorkspaceTrustEnabled", !1, k(11892, null)),
    IsTrusted: new Mt("isWorkspaceTrusted", !1, k(11893, null))
  },
  Hct = "workbench.trust.manage";
cE(), I(), Sn(), dn(), ka(), ao(), us(), bd(), nt(), lo(), yu(), UY(), ut(), we(), I(), Ve(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ct(), wI(), Ar(), Qt(), dB(), cae(), ho(), qEe(), Jw(), bL(), kEt(), I(), ti();