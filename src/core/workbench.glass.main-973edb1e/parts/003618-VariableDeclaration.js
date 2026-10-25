var seu = class {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    this._editor = t, this._languageFeaturesService = i, this._codeEditorService = r, this._outlineModelService = s, this._configurationService = o, this._markerDecorationsService = a, this._disposables = new Pt(), this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._outlineDisposables = new Pt(), this.outlineKind = "documentSymbols", this._breadcrumbsDataSource = new reu(t, l);
    const u = new rII(),
      d = [new sII(), c.createInstance(ieu, !0, e)],
      h = {
        getChildren: b => b instanceof U8 || b instanceof ine ? b.children.values() : b === this && this._outlineModel ? this._outlineModel.children.values() : []
      },
      p = new oII(),
      f = l.getValue(t.getModel()?.uri, "outline.collapseItems"),
      g = {
        collapseByDefault: e === 2 || e === 1 && f === "alwaysCollapse",
        expandOnlyOnTwistieClick: !0,
        multipleSelectionSupport: !1,
        identityProvider: new nII(),
        keyboardNavigationLabelProvider: new eII(),
        accessibilityProvider: new tII(D(4978, null)),
        filter: e === 1 ? c.createInstance(bon, "outline") : e === 2 ? c.createInstance(bon, "breadcrumbs") : void 0,
        dnd: c.createInstance(neu)
      };
    this.config = {
      breadcrumbsDataSource: this._breadcrumbsDataSource,
      delegate: u,
      renderers: d,
      treeDataSource: h,
      comparator: p,
      options: g,
      quickPickDataSource: {
        getQuickPickElements: () => {
          throw new Error("not implemented");
        }
      }
    }, this._disposables.add(i.documentSymbolProvider.onDidChange(b => this._createOutline())), this._disposables.add(this._editor.onDidChangeModel(b => this._createOutline())), this._disposables.add(this._editor.onDidChangeModelLanguage(b => this._createOutline()));
    const _ = new ZE();
    this._disposables.add(_), this._disposables.add(this._editor.onDidChangeModelContent(b => {
      const y = this._editor.getModel();
      if (y) {
        const S = s.getDebounceValue(y);
        _.cancelAndSet(() => this._createOutline(b), S);
      }
    })), this._disposables.add(this._editor.onDidDispose(() => this._outlineDisposables.clear())), this._createOutline().finally(() => n.open());
  }
  get activeElement() {
    const t = this._editor.getPosition();
    if (!(!t || !this._outlineModel)) return this._outlineModel.getItemEnclosingPosition(t);
  }
  dispose() {
    this._disposables.dispose(), this._outlineDisposables.dispose();
  }
  get isEmpty() {
    return !this._outlineModel || IRe.empty(this._outlineModel);
  }
  get uri() {
    return this._outlineModel?.uri;
  }
  async reveal(t, e, n, i) {
    const r = dSt.get(t);
    !r || !(t instanceof U8) || (await this._codeEditorService.openCodeEditor({
      resource: r.uri,
      options: {
        ...e,
        selection: i ? t.symbol.range : zt.collapseToStart(t.symbol.selectionRange),
        selectionRevealType: 3
      }
    }, this._editor, n));
  }
  preview(t) {
    if (!(t instanceof U8)) return at.None;
    const {
      symbol: e
    } = t;
    this._editor.revealRangeInCenterIfOutsideViewport(e.range, 0);
    const n = this._editor.createDecorationsCollection([{
      range: e.range,
      options: {
        description: "document-symbols-outline-range-highlight",
        className: "rangeHighlight",
        isWholeLine: !0
      }
    }]);
    return On(() => n.clear());
  }
  captureViewState() {
    const t = this._editor.saveViewState();
    return On(() => {
      t && this._editor.restoreViewState(t);
    });
  }
  async _createOutline(t) {
    if (this._outlineDisposables.clear(), t || this._setOutlineModel(void 0), !this._editor.hasModel()) return;
    const e = this._editor.getModel();
    if (!this._languageFeaturesService.documentSymbolProvider.has(e)) return;
    const n = new Al(),
      i = e.getVersionId(),
      r = new ZE();
    this._outlineDisposables.add(r), this._outlineDisposables.add(On(() => n.dispose(!0)));
    try {
      const s = await this._outlineModelService.getOrCreate(e, n.token);
      if (n.token.isCancellationRequested) return;
      if (IRe.empty(s) || !this._editor.hasModel()) {
        this._setOutlineModel(s);
        return;
      }
      if (t && this._outlineModel && e.getLineCount() >= 25) {
        const o = IRe.size(s),
          a = e.getValueLength(),
          l = o / a,
          c = IRe.size(this._outlineModel),
          u = a - t.changes.reduce((h, p) => h + p.rangeLength, 0),
          d = c / u;
        if ((l <= d * .5 || l >= d * 1.5) && !(await QE(pd(2e3).then(() => !0), n.token, !1))) return;
      }
      this._applyMarkersToOutline(s), this._outlineDisposables.add(this._markerDecorationsService.onDidChangeMarker(o => {
        Xc(s.uri, o.uri) && (this._applyMarkersToOutline(s), this._onDidChange.fire({}));
      })), this._outlineDisposables.add(this._configurationService.onDidChangeConfiguration(o => {
        if (o.affectsConfiguration("outline.problems.enabled") || o.affectsConfiguration("problems.visibility")) {
          const a = this._configurationService.getValue("problems.visibility"),
            l = this._configurationService.getValue("outline.problems.enabled");
          !a || !l ? s.updateMarker([]) : this._applyMarkersToOutline(s), this._onDidChange.fire({});
        }
        o.affectsConfiguration("outline") && this._onDidChange.fire({}), o.affectsConfiguration("breadcrumbs") && this._editor.hasModel() && (this._breadcrumbsDataSource.update(s, this._editor.getPosition()), this._onDidChange.fire({}));
      })), this._outlineDisposables.add(this._configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration("outline.icons") && this._onDidChange.fire({}), o.affectsConfiguration("outline") && this._onDidChange.fire({});
      })), this._outlineDisposables.add(this._editor.onDidChangeCursorPosition(o => {
        r.cancelAndSet(() => {
          !e.isDisposed() && i === e.getVersionId() && this._editor.hasModel() && (this._breadcrumbsDataSource.update(s, this._editor.getPosition()), this._onDidChange.fire({
            affectOnlyActiveElement: !0
          }));
        }, 150);
      })), this._setOutlineModel(s);
    } catch (s) {
      this._setOutlineModel(void 0), Sr(s);
    }
  }
  _applyMarkersToOutline(t) {
    const e = this._configurationService.getValue("problems.visibility"),
      n = this._configurationService.getValue("outline.problems.enabled");
    if (!t || !e || !n) return;
    const i = [];
    for (const [r, s] of this._markerDecorationsService.getLiveMarkers(t.uri)) (s.severity === Qu.Error || s.severity === Qu.Warning) && i.push({
      ...r,
      severity: s.severity
    });
    t.updateMarker(i);
  }
  _setOutlineModel(t) {
    const e = this._editor.getPosition();
    !e || !t ? (this._outlineModel = void 0, this._breadcrumbsDataSource.clear()) : (this._outlineModel?.merge(t) || (this._outlineModel = t), this._breadcrumbsDataSource.update(t, e)), this._onDidChange.fire({});
  }
};
seu = Ae([F(3, Dd), F(4, Xu), F(5, P0e), F(6, fi), F(7, H_n), F(8, ew), F(9, _n)], seu);
var oeu = class {
  constructor(t) {
    const e = t.registerOutlineCreator(this);
    this.dispose = () => e.dispose();
  }
  matches(t) {
    const e = t.getControl();
    return Z1(e) || Gj(e);
  }
  async createOutline(t, e, n) {
    const i = t.getControl();
    let r;
    if (Z1(i) ? r = i : Gj(i) && (r = i.getModifiedEditor()), !r) return;
    const s = new b8(),
      o = r.invokeWithinContext(a => a.get(_n).createInstance(seu, r, e, s));
    return await s.wait(), o;
  }
};
oeu = Ae([F(0, dAi)], oeu), Ui.as(gf.Workbench).registerWorkbenchContribution(oeu, 4), E(), Lt(), To(), Jf(), E(), Lt(), vs(), ss(), Vi(), E(), Vi();
var uue;
(t => {
  t.Id = "outline";
})(uue || (uue = {}));
var aII = new pn("outlineFollowsCursor", !1),
  lII = new pn("outlineFiltersOnType", !1),
  aeu = new pn("outlineSortMode", 0),
  C5b = new pn("outlineAllCollapsed", !1),
  lzR = new pn("outlineFocused", !0);
Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.collapse",
      title: D(8420, null),
      f1: !1,
      icon: yt.collapseAll,
      menu: {
        id: Nt.ViewTitle,
        group: "navigation",
        when: ft.and(ft.equals("view", uue.Id), C5b.isEqualTo(!1))
      }
    });
  }
  runInView(e, n) {
    n.collapseAll();
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.expand",
      title: D(8421, null),
      f1: !1,
      icon: yt.expandAll,
      menu: {
        id: Nt.ViewTitle,
        group: "navigation",
        when: ft.and(ft.equals("view", uue.Id), C5b.isEqualTo(!0))
      }
    });
  }
  runInView(e, n) {
    n.expandAll();
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.followCursor",
      title: D(8422, null),
      f1: !1,
      toggled: aII,
      menu: {
        id: Nt.ViewTitle,
        group: "config",
        order: 1,
        when: ft.equals("view", uue.Id)
      }
    });
  }
  runInView(e, n) {
    n.outlineViewState.followCursor = !n.outlineViewState.followCursor;
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.filterOnType",
      title: D(8423, null),
      f1: !1,
      toggled: lII,
      menu: {
        id: Nt.ViewTitle,
        group: "config",
        order: 2,
        when: ft.equals("view", uue.Id)
      }
    });
  }
  runInView(e, n) {
    n.outlineViewState.filterOnType = !n.outlineViewState.filterOnType;
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.sortByPosition",
      title: D(8424, null),
      f1: !1,
      toggled: aeu.isEqualTo(0),
      menu: {
        id: Nt.ViewTitle,
        group: "sort",
        order: 1,
        when: ft.equals("view", uue.Id)
      }
    });
  }
  runInView(e, n) {
    n.outlineViewState.sortBy = 0;
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.sortByName",
      title: D(8425, null),
      f1: !1,
      toggled: aeu.isEqualTo(1),
      menu: {
        id: Nt.ViewTitle,
        group: "sort",
        order: 2,
        when: ft.equals("view", uue.Id)
      }
    });
  }
  runInView(e, n) {
    n.outlineViewState.sortBy = 1;
  }
}), Ht(class extends Upt {
  constructor() {
    super({
      viewId: uue.Id,
      id: "outline.sortByKind",
      title: D(8426, null),
      f1: !1,
      toggled: aeu.isEqualTo(2),
      menu: {
        id: Nt.ViewTitle,
        group: "sort",
        order: 3,
        when: ft.equals("view", uue.Id)
      }
    });
  }
  runInView(e, n) {
    n.outlineViewState.sortBy = 2;
  }
}), Ui.as(_p.Configuration).registerConfiguration({
  id: "outline",
  order: 117,
  title: D(8384, null),
  type: "object",
  properties: {
    "outline.icons": {
      description: D(8385, null),
      type: "boolean",
      default: !0
    },
    "outline.collapseItems": {
      description: D(8386, null),
      type: "string",
      scope: 6,
      enum: ["alwaysCollapse", "alwaysExpand"],
      enumDescriptions: [D(8387, null), D(8388, null)],
      default: "alwaysExpand"
    },
    "outline.problems.enabled": {
      markdownDescription: D(8389, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.problems.colors": {
      markdownDescription: D(8390, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.problems.badges": {
      markdownDescription: D(8391, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.showFiles": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: D(8392, null)
    },
    "outline.showModules": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: D(8393, null)
    },
    "outline.showNamespaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8394, null)
    },
    "outline.showPackages": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8395, null)
    },
    "outline.showClasses": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8396, null)
    },
    "outline.showMethods": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8397, null)
    },
    "outline.showProperties": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8398, null)
    },
    "outline.showFields": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8399, null)
    },
    "outline.showConstructors": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8400, null)
    },
    "outline.showEnums": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8401, null)
    },
    "outline.showInterfaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8402, null)
    },
    "outline.showFunctions": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8403, null)
    },
    "outline.showVariables": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8404, null)
    },
    "outline.showConstants": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8405, null)
    },
    "outline.showStrings": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8406, null)
    },
    "outline.showNumbers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8407, null)
    },
    "outline.showBooleans": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: D(8408, null)
    },
    "outline.showArrays": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8409, null)
    },
    "outline.showObjects": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8410, null)
    },
    "outline.showKeys": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8411, null)
    },
    "outline.showNull": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8412, null)
    },
    "outline.showEnumMembers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8413, null)
    },
    "outline.showStructs": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8414, null)
    },
    "outline.showEvents": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8415, null)
    },
    "outline.showOperators": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8416, null)
    },
    "outline.showTypeParameters": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: D(8417, null)
    }
  }
}), MTt(), E(), ba(), Lt(), ss(), ur(), Jf(), Vi(), A_(), ym(), Gs(), Gu(), Hm(), To(), r5(), kAi();
var T5b = "cursor.debug.timeoutPrevention",
  M$n = Ui.as(_p.Configuration);
M$n.registerConfiguration({
  id: "cpp",
  title: "Cursor Tab",
  properties: {
    [sat]: {
      type: "array",
      items: {
        type: "string"
      },
      default: ["markdown", "plaintext"],
      description: "Disable Cursor Tab for these languages"
    },
    [Rni]: {
      type: "boolean",
      default: !1,
      description: "Enable partial accepts for Cursor Tab, using the editor.action.inlineSuggest.acceptNextWord keybinding"
    }
  }
}), M$n.registerConfiguration({
  id: "terminal",
  title: "Terminal",
  properties: {
    [r4o]: {
      type: "boolean",
      default: s4o,
      description: "Use preview box for terminal cmd-k. If turned off, responses are streamed directly into the shell."
    },
    [o4o]: {
      type: "boolean",
      default: !0,
      description: "AI-based Terminal Completion Detection. "
    }
  }
}), M$n.registerConfiguration({
  id: "editor",
  title: "Editor",
  properties: {
    [JOe]: {
      type: "boolean",
      default: xni,
      description: "Use themed background colors for inline diffs"
    },
    [Tfn]: {
      type: "boolean",
      default: Ani,
      description: "Enable performance protection for inline diffs. When enabled, inline diff decorations will be suppressed if there are too many changes to prevent editor unresponsiveness."
    }
  }
}), M$n.registerConfiguration({
  id: "general",
  title: D(4753, null),
  properties: {
    [mml]: {
      title: D(4754, null),
      type: "string",
      default: "",
      scope: 1,
      description: D(4755, null),
      policy: {
        name: "AgentRemoteWorkspaceAuthorities",
        minimumVersion: "1.99",
        description: D(4756, null)
      }
    },
    [dxn]: {
      title: D(4757, null),
      type: "boolean",
      default: !1,
      description: "Disable HTTP/2 for all requests, and use HTTP/1.1 instead. This increases resource utilization and latency, but is useful if you're behind a corporate proxy that blocks HTTP/2.",
      policy: {
        name: "NetworkDisableHttp2",
        minimumVersion: "1.99",
        description: D(4758, null)
      }
    },
    "cursor.debug.timeoutPrevention": {
      title: D(4759, null),
      type: "string",
      enum: ["local_only", "always", "never"],
      enumDescriptions: ["Prevent timeouts on localhost only (default)", "Always prevent timeouts (for debugging non-local backends)", "Never prevent timeouts (normal operation)"],
      default: "local_only",
      description: 'Prevent "Connection failed" errors when paused at breakpoints during debugging. This works by disabling HTTP/2 keepalive pings.'
    },
    [rJa]: {
      title: "Disable HTTP/1.1 SSE",
      type: "boolean",
      default: !1,
      description: "Disable HTTP/1.1 SSE for agent chat. This increases resource utilization and latency, but is useful if you're behind a corporate proxy that does not support HTTP/1.1 SSE streaming responses."
    },
    [$Xm]: {
      type: "string",
      enum: ["enabled", "disabled", "default"],
      default: "default",
      description: "Index your git history to help Cursor understand which files are related to each other. Code and commit messages are stored locally, but metadata about commits (SHAs, number of changes, and encrypted file names) are stored on the server."
    },
    [ATd]: {
      type: "boolean",
      default: !1,
      description: "Show notification toasts in the same location as the chat"
    },
    [qTd]: {
      type: "boolean",
      default: !1,
      description: "Show markdown hover participant actions"
    },
    [R0r]: {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: "Global list of files to always ignore in Cursor features, across all workspaces. Uses glob patterns. These patterns have the same effect as adding them to a .cursorignore file in every workspace."
    },
    [J9t]: {
      title: D(4760, null),
      type: "boolean",
      default: !0,
      description: "Automatically index repositories locally to speed up Grep searches. Reload the window after changing this setting.",
      scope: 1,
      policy: {
        name: "IndexRepositoriesForInstantGrep",
        minimumVersion: "1.99",
        description: D(4761, null)
      }
    },
    [fEd]: {
      type: "boolean",
      default: !1,
      description: "Enable hover-expanded state for the Cloud Agents sidebar. When disabled, the sidebar will not expand on hover and will be completely hidden when collapsed."
    },
    [P0r]: {
      type: "number",
      default: 6,
      minimum: 1,
      description: "Interval in hours for periodic worktree cleanup. Default is 6 hours.",
      scope: 2
    },
    [jni]: {
      type: "number",
      default: X9t,
      minimum: 0,
      description: "Maximum number of local Agent Window workspaces that can run language servers.",
      scope: 1
    },
    [$ni]: {
      type: "number",
      default: X9t,
      minimum: 0,
      description: "Maximum number of remote Agent Window workspaces that can run language servers.",
      scope: 1
    },
    [M0r]: {
      type: "number",
      default: 25,
      description: "Maximum number of Cursor-managed worktrees to keep across all workspaces. Older worktrees are removed first. Default is 25.",
      scope: 2
    },
    [D0r]: {
      type: "number",
      default: 50,
      minimum: 0,
      description: "Maximum total size in GB for the Cursor worktrees directory across all workspaces. Set to 0 to disable this limit.",
      scope: 2
    },
    [w4o]: {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: "List of action IDs to always show in the editor title bar. These actions will be pinned and visible regardless of the default visibility settings."
    },
    [_tt]: {
      type: "boolean",
      default: !1,
      description: 'When enabled, your email address will be partially masked in the settings UI to protect your privacy (e.g., "j***@example.com").'
    },
    [Uni]: {
      type: "boolean",
      default: !1,
      description: "When enabled, translucent surfaces and vibrancy effects are replaced with opaque backgrounds for improved readability."
    },
    [Efn]: {
      type: "boolean",
      default: !0,
      description: "When enabled, uses grayscale antialiasing for thinner, crisper text that matches native macOS rendering."
    },
    [A0r]: {
      type: "boolean",
      default: !1,
      description: "Show notifications for less urgent issues. Errors and informational notifications are always shown."
    }
  }
});
var cII = ["queue", "stop-and-send", "steer", "send"],
  uII = "queue",
  dII = ["interrupt", "steer"],
  hII = "interrupt";
M$n.registerConfiguration({
  id: "composer",
  title: "Composer",
  properties: {
    [GTd]: {
      type: "boolean",
      default: !1,
      description: "Enable Cmd+P / Ctrl+P shortcut for file picker in Composer"
    },
    ...(Rl.developmentTooling ? {
      [VTd]: {
        type: "string",
        default: "",
        description: "Model to use for subagent tasks"
      }
    } : {}),
    [zTd]: {
      type: "boolean",
      default: !0,
      description: "Automatically save files in normal composers"
    },
    [vtt]: {
      type: "boolean",
      default: !1,
      description: "Play a sound when a chat response is completed"
    },
    [Q9t]: {
      type: "string",
      default: "",
      description: "Path to a custom sound file (mp3, wav, ogg) to play when Agent finishes responding. Leave empty to use the default sound."
    },
    [Pni]: {
      type: "boolean",
      default: S0r,
      description: "Wrap long lines in Agent chat code blocks."
    },
    [dW]: {
      type: "string",
      enum: [...cII],
      default: uII,
      description: "Adjust the default behavior of sending a message while Agent is streaming"
    },
    [xAe]: {
      type: "string",
      enum: [...dII],
      default: hII,
      description: "Choose the default behavior of messages sent manually from the queue while Agent is streaming"
    },
    [mEd]: {
      type: "boolean",
      default: !1,
      description: "Include commits with files results"
    },
    [N0r]: {
      type: "number",
      default: 1,
      enum: [...j0r],
      description: "Controls the text size scale (relative to base 12px) of AI chat messages."
    },
    [P4o]: {
      type: "string",
      enum: [...pEd],
      enumItemLabels: [D(4762, null), D(4763, null), D(4764, null), D(4765, null), D(4766, null)],
      default: Gni,
      description: "Text size scale for the markdown plan editor. `default` matches Agent chat text size (`cursor.composer.textSizeScale`). Other values fix the scale (0.85\u20131.3)."
    },
    [L0r]: {
      type: "string",
      enum: [Ifn, Wni, Hni],
      enumItemLabels: [D(4767, null), D(4768, null), D(4769, null)],
      default: B0r,
      description: "Controls how shell and edit-file tool calls are displayed and grouped in Glass Agent conversations."
    },
    [O0r]: {
      type: "string",
      enum: [Ifn, Wni, Hni],
      enumItemLabels: [D(4770, null), D(4771, null), D(4772, null)],
      default: U0r,
      description: "Controls how shell and edit-file tool calls are displayed and grouped in Editor Agent conversations."
    },
    [e6e]: {
      type: "number",
      default: 840,
      minimum: 1,
      description: "Controls the maximum width in pixels of chat content."
    },
    [xfn]: {
      type: "string",
      enum: ["auto", "always", "never"],
      default: "auto",
      description: "When to display the usage summary at the bottom of the chat pane: automatically when approaching limits, always, or never."
    },
    [$0r]: {
      type: "boolean",
      default: !0,
      description: "Show rotating tips on the empty screen."
    }
  }
}), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: KTd,
  migrateFn: () => ({
    value: void 0
  })
}]), M$n.registerConfiguration({
  id: "cursor",
  title: "Cursor",
  properties: {
    "cursor.rpcFileLogger.enabled": {
      type: "boolean",
      default: !1,
      description: "Enable logging of extension host RPC messages to JSON files viewable in Perfetto. Requires restart."
    },
    "cursor.rpcFileLogger.folder": {
      type: "string",
      default: "",
      description: "Optional folder for RPC trace files. Defaults to logs/exthost."
    }
  }
});
var pII = class extends ln {
  constructor() {
    super({
      id: "cursor.configureDebugTimeout",
      title: {
        value: "Configure: Debug Timeout Prevention",
        original: "Configure: Debug Timeout Prevention"
      },
      f1: !0,
      precondition: ft.or(ch, Sm)
    });
  }
  async run(t) {
    const e = t.get(fi),
      n = t.get($r),
      i = t.get(Pl),
      r = e.getValue(T5b) ?? "local_only",
      s = [{
        label: "Local Only",
        value: "local_only",
        description: r === "local_only" ? "(current) Prevent timeouts on localhost only" : "Prevent timeouts on localhost only"
      }, {
        label: "Always",
        value: "always",
        description: r === "always" ? "(current) Always prevent timeouts" : "Always prevent timeouts"
      }, {
        label: "Never",
        value: "never",
        description: r === "never" ? "(current) Normal operation" : "Normal operation"
      }],
      o = await i.pick(s, {
        placeHolder: "Select debug timeout prevention mode",
        matchOnDescription: !0
      });
    if (!o) return;
    await e.updateValue(T5b, o.value);
    const a = {
      local_only: "Timeout prevention enabled for localhost. Restart required.",
      always: "Timeout prevention enabled everywhere. Restart required.",
      never: "Timeout prevention disabled. Restart required."
    };
    n.info(a[o.value]);
  }
};
Ht(pII), E(), ba(), Ve(), ur(), Xi(), er(), sa();
var mII = [[dW, "steer"], [xAe, "steer"]],
  E5b = "cursor.newInstallSteerDefault.seedState",
  cQi = class extends at {
    constructor(t, e, n) {
      super();
      const i = e.get(E5b, -1);
      if (i === "done" || i === void 0 && !e.isNew(-1)) return;
      I5b(e, "pending");
      const r = [];
      for (const [s, o] of mII) {
        const a = t.inspect(s);
        a.policyValue !== void 0 || a.applicationValue !== void 0 || a.userValue !== void 0 || a.userLocalValue !== void 0 || a.userRemoteValue !== void 0 || r.push(t.updateValue(s, o, 2));
      }
      Promise.all(r).then(() => I5b(e, "done"), s => n.warn("[NewInstallSteerDefault] Failed to seed Steer; retrying next launch:", s));
    }
  };
cQi.ID = "workbench.contrib.cursor.newInstallSteerDefault", cQi = Ae([F(0, fi), F(1, yi), F(2, Ni)], cQi);
function I5b(t, e) {
  t.store(E5b, e, -1, 1);
}
Wo(cQi.ID, cQi, Ho.AfterRestored), E(), Un(), Ve(), kt(), E(), ut(), nx(), E(), ut(), ut(), ut(), ut(), _i(), Gl(), LC(), Vo(), XD(), XMv(), sxt();
var fII = Ct("<div><div><span>Output:"),
  gII = Ct("<div><span>Input:"),
  vII = Ct("<div><div><span></span><div><span></span></div></div><div><div><span><span>ttft:</span> <!>ms</span><span><span>server ttft:</span> <!>ms</span><span><span>total:</span> <!>ms</span></div><div><span>requestId:</span> "),
  _II = Ct("<div>");
function bII(t) {
  const e = ZL(t).toLowerCase();
  return {
    ".ts": "typescript",
    ".tsx": "typescriptreact",
    ".js": "javascript",
    ".jsx": "javascriptreact",
    ".py": "python",
    ".cpp": "cpp",
    ".c": "c",
    ".h": "cpp",
    ".hpp": "cpp",
    ".cs": "csharp",
    ".java": "java",
    ".go": "go",
    ".rs": "rust",
    ".rb": "ruby",
    ".php": "php",
    ".swift": "swift",
    ".kt": "kotlin",
    ".scala": "scala",
    ".dart": "dart",
    ".r": "r",
    ".sh": "shell",
    ".bash": "shell",
    ".zsh": "shell",
    ".fish": "shell",
    ".ps1": "powershell",
    ".psm1": "powershell",
    ".sql": "sql",
    ".vue": "vue",
    ".html": "html",
    ".css": "css",
    ".scss": "scss",
    ".less": "less",
    ".json": "json",
    ".xml": "xml",
    ".yaml": "yaml",
    ".yml": "yaml",
    ".md": "markdown",
    ".lua": "lua",
    ".m": "objective-c",
    ".mm": "objective-c",
    ".f90": "fortran",
    ".f95": "fortran",
    ".f03": "fortran",
    ".f08": "fortran",
    ".jl": "julia",
    ".ex": "elixir",
    ".exs": "elixir",
    ".elm": "elm",
    ".fs": "fsharp",
    ".fsx": "fsharp",
    ".pl": "perl",
    ".pm": "perl",
    ".hs": "haskell",
    ".lhs": "haskell",
    ".clj": "clojure",
    ".cljs": "clojure",
    ".erl": "erlang",
    ".hrl": "erlang"
  }[e] || "plaintext";
}
function yII(t) {
  const e = as(),
    n = vt(() => t.item);
  return Ie(Bt, {
    get when() {
      return Kr(() => !!(n() && n().cppReportEvent))() && n();
    },
    children: i => Ie(o2, {
      get children() {
        return Ie(Up, {
          get when() {
            return i().cppReportEvent;
          },
          children: r => {
            const s = r();
            return (() => {
              var o = _II();
              return o.style.setProperty("background", "var(--vscode-editor-background)"), o.style.setProperty("border", "1px solid var(--vscode-widget-border)"), o.style.setProperty("border-radius", "10px"), o.style.setProperty("box-shadow", "0 0 8px 2px var(--vscode-widget-shadow)"), o.style.setProperty("z-index", "1000"), o.style.setProperty("width", "100%"), o.style.setProperty("box-sizing", "border-box"), o.style.setProperty("font-family", "var(--monaco-monospace-font)"), o.style.setProperty("font-size", "12px"), o.style.setProperty("overflow", "hidden"), o.style.setProperty("cursor", "not-allowed"), o.style.setProperty("height", "100%"), je(o, Ie(gI, {
                scrollingDirection: "vertical",
                style: {
                  height: "100%"
                },
                get children() {
                  var a = vII(),
                    l = a.firstChild,
                    c = l.firstChild,
                    u = c.nextSibling,
                    d = u.firstChild,
                    h = l.nextSibling,
                    p = h.firstChild,
                    f = p.firstChild,
                    g = f.firstChild,
                    _ = g.nextSibling,
                    b = _.nextSibling,
                    y = b.nextSibling,
                    S = f.nextSibling,
                    k = S.firstChild,
                    w = k.nextSibling,
                    T = w.nextSibling,
                    I = T.nextSibling,
                    A = S.nextSibling,
                    P = A.firstChild,
                    M = P.nextSibling,
                    N = M.nextSibling,
                    O = N.nextSibling,
                    U = p.nextSibling,
                    j = U.firstChild,
                    $ = j.nextSibling;
                  return a.style.setProperty("padding", "6px"), a.style.setProperty("display", "flex"), a.style.setProperty("flex-direction", "column"), a.style.setProperty("gap", "8px"), l.style.setProperty("display", "flex"), l.style.setProperty("justify-content", "space-between"), l.style.setProperty("align-items", "center"), c.style.setProperty("color", "var(--vscode-textLink-foreground)"), je(c, () => s.modelName), u.style.setProperty("display", "flex"), u.style.setProperty("gap", "12px"), u.style.setProperty("align-items", "center"), d.style.setProperty("opacity", "0.7"), je(d, () => _ns(s.timestamp)), h.style.setProperty("display", "flex"), h.style.setProperty("flex-direction", "column"), h.style.setProperty("gap", "4px"), p.style.setProperty("display", "flex"), p.style.setProperty("gap", "16px"), p.style.setProperty("font-size", "12px"), p.style.setProperty("font-family", "var(--monaco-monospace-font)"), p.style.setProperty("opacity", "0.8"), g.style.setProperty("opacity", "0.7"), je(f, () => s.metrics.timeToFirstToken.toFixed(0), b), k.style.setProperty("opacity", "0.7"), je(S, () => s.metrics.serverTimeToFirstToken.toFixed(0), T), P.style.setProperty("opacity", "0.7"), je(A, () => s.metrics.totalTime.toFixed(0), N), j.style.setProperty("opacity", "0.7"), je(U, () => s.requestId, null), je(a, Ie(Bt, {
                    get when() {
                      return s.debugInfo?.modelOutput;
                    },
                    get children() {
                      var H = fII(),
                        W = H.firstChild,
                        z = W.firstChild;
                      return H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "4px"), H.style.setProperty("pointer-events", "none"), W.style.setProperty("font-size", "12px"), z.style.setProperty("color", "var(--vscode-textLink-foreground)"), je(H, Ie(KMv, {
                        get text() {
                          return s.debugInfo.modelOutput ?? "";
                        },
                        get language() {
                          return bII(s.relativeWorkspacePath);
                        },
                        get nonReactiveEditorOptions() {
                          return {
                            ...Ole.getEditorOptions(e.configurationService),
                            readOnly: !0,
                            scrollbar: {
                              vertical: "hidden",
                              horizontal: "hidden",
                              handleMouseWheel: !1
                            },
                            hover: {
                              enabled: !1
                            },
                            minimap: {
                              enabled: !1
                            },
                            lineNumbers: "off"
                          };
                        }
                      }), null), H;
                    }
                  }), null), je(a, Ie(Bt, {
                    get when() {
                      return s.debugInfo?.modelInput;
                    },
                    get children() {
                      var H = gII(),
                        W = H.firstChild;
                      return H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "4px"), H.style.setProperty("font-size", "12px"), H.style.setProperty("white-space", "pre-wrap"), H.style.setProperty("line-height", "14px"), W.style.setProperty("color", "var(--vscode-textLink-foreground)"), je(H, () => s.debugInfo.modelInput, null), H;
                    }
                  }), null), a;
                }
              })), o;
            })();
          }
        });
      }
    })
  });
}
function SII(t, e, n) {
  return mC(() => Ie(yII, {
    item: n
  }), t, e);
}
var leu = class extends at {
  constructor(t) {
    super(), this.instantiationService = t;
  }
  renderPreviewBox(t, e) {
    return SII(t, this.instantiationService, e);
  }
};
leu = Ae([F(0, _n)], leu), Cn(OTb, leu, 0), E(), E(), Oa(), ss(), NA();