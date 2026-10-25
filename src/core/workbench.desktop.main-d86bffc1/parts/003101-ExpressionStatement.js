WPa = re([C(0, R1t)], WPa), yn.as(Mu.Workbench).registerWorkbenchContribution(WPa, 4), I(), ut(), pr(), _h(), I(), ut(), Si(), ni(), dn(), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.collapse",
      title: k(8420, null),
      f1: !1,
      icon: Oe.collapseAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.equals("view", xj.Id), Wwa.isEqualTo(!1))
      }
    });
  }
  runInView(t, n) {
    n.collapseAll();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.expand",
      title: k(8421, null),
      f1: !1,
      icon: Oe.expandAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.equals("view", xj.Id), Wwa.isEqualTo(!0))
      }
    });
  }
  runInView(t, n) {
    n.expandAll();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.followCursor",
      title: k(8422, null),
      f1: !1,
      toggled: zIm,
      menu: {
        id: Le.ViewTitle,
        group: "config",
        order: 1,
        when: he.equals("view", xj.Id)
      }
    });
  }
  runInView(t, n) {
    n.outlineViewState.followCursor = !n.outlineViewState.followCursor;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.filterOnType",
      title: k(8423, null),
      f1: !1,
      toggled: KIm,
      menu: {
        id: Le.ViewTitle,
        group: "config",
        order: 2,
        when: he.equals("view", xj.Id)
      }
    });
  }
  runInView(t, n) {
    n.outlineViewState.filterOnType = !n.outlineViewState.filterOnType;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.sortByPosition",
      title: k(8424, null),
      f1: !1,
      toggled: vEr.isEqualTo(0),
      menu: {
        id: Le.ViewTitle,
        group: "sort",
        order: 1,
        when: he.equals("view", xj.Id)
      }
    });
  }
  runInView(t, n) {
    n.outlineViewState.sortBy = 0;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.sortByName",
      title: k(8425, null),
      f1: !1,
      toggled: vEr.isEqualTo(1),
      menu: {
        id: Le.ViewTitle,
        group: "sort",
        order: 2,
        when: he.equals("view", xj.Id)
      }
    });
  }
  runInView(t, n) {
    n.outlineViewState.sortBy = 1;
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: xj.Id,
      id: "outline.sortByKind",
      title: k(8426, null),
      f1: !1,
      toggled: vEr.isEqualTo(2),
      menu: {
        id: Le.ViewTitle,
        group: "sort",
        order: 3,
        when: he.equals("view", xj.Id)
      }
    });
  }
  runInView(t, n) {
    n.outlineViewState.sortBy = 2;
  }
}), yn.as(gu.Configuration).registerConfiguration({
  id: "outline",
  order: 117,
  title: k(8384, null),
  type: "object",
  properties: {
    "outline.icons": {
      description: k(8385, null),
      type: "boolean",
      default: !0
    },
    "outline.collapseItems": {
      description: k(8386, null),
      type: "string",
      scope: 6,
      enum: ["alwaysCollapse", "alwaysExpand"],
      enumDescriptions: [k(8387, null), k(8388, null)],
      default: "alwaysExpand"
    },
    "outline.problems.enabled": {
      markdownDescription: k(8389, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.problems.colors": {
      markdownDescription: k(8390, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.problems.badges": {
      markdownDescription: k(8391, null, "`#problems.visibility#`"),
      type: "boolean",
      default: !0
    },
    "outline.showFiles": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: k(8392, null)
    },
    "outline.showModules": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: k(8393, null)
    },
    "outline.showNamespaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8394, null)
    },
    "outline.showPackages": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8395, null)
    },
    "outline.showClasses": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8396, null)
    },
    "outline.showMethods": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8397, null)
    },
    "outline.showProperties": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8398, null)
    },
    "outline.showFields": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8399, null)
    },
    "outline.showConstructors": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8400, null)
    },
    "outline.showEnums": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8401, null)
    },
    "outline.showInterfaces": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8402, null)
    },
    "outline.showFunctions": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8403, null)
    },
    "outline.showVariables": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8404, null)
    },
    "outline.showConstants": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8405, null)
    },
    "outline.showStrings": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8406, null)
    },
    "outline.showNumbers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8407, null)
    },
    "outline.showBooleans": {
      type: "boolean",
      scope: 6,
      default: !0,
      markdownDescription: k(8408, null)
    },
    "outline.showArrays": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8409, null)
    },
    "outline.showObjects": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8410, null)
    },
    "outline.showKeys": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8411, null)
    },
    "outline.showNull": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8412, null)
    },
    "outline.showEnumMembers": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8413, null)
    },
    "outline.showStructs": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8414, null)
    },
    "outline.showEvents": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8415, null)
    },
    "outline.showOperators": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8416, null)
    },
    "outline.showTypeParameters": {
      type: "boolean",
      default: !0,
      scope: 6,
      markdownDescription: k(8417, null)
    }
  }
}), I(), Si(), ut(), wm(), pr(), hh(), bd(), I(), Jt(), gn(), we(), lc(), ut(), Sn(), dn(), ka(), nt(), ao(), Em(), Vn(), us(), $i(), Ui(), bd(), lo(), I(), Ct();
var fDk = class {
  constructor() {
    this._followCursor = !1, this._filterOnType = !0, this._sortBy = 0, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
  }
  dispose() {
    this._onDidChange.dispose();
  }
  set followCursor(e) {
    e !== this._followCursor && (this._followCursor = e, this._onDidChange.fire({
      followCursor: !0
    }));
  }
  get followCursor() {
    return this._followCursor;
  }
  get filterOnType() {
    return this._filterOnType;
  }
  set filterOnType(e) {
    e !== this._filterOnType && (this._filterOnType = e, this._onDidChange.fire({
      filterOnType: !0
    }));
  }
  set sortBy(e) {
    e !== this._sortBy && (this._sortBy = e, this._onDidChange.fire({
      sortBy: !0
    }));
  }
  get sortBy() {
    return this._sortBy;
  }
  persist(e) {
    e.store("outline/state", JSON.stringify({
      followCursor: this.followCursor,
      sortBy: this.sortBy,
      filterOnType: this.filterOnType
    }), 1, 1);
  }
  restore(e) {
    const t = e.get("outline/state", 1);
    if (!t) return;
    let n;
    try {
      n = JSON.parse(t);
    } catch {
      return;
    }
    this.followCursor = n.followCursor, this.sortBy = n.sortBy ?? 0, typeof n.filterOnType == "boolean" && (this.filterOnType = n.filterOnType);
  }
};
xzt(), Nc(), Lr(), Ct(), Bue(), rf(), yu();
var vDk = class {
    constructor(e, t) {
      this._comparator = e, this.order = t;
    }
    compare(e, t) {
      return this.order === 2 ? this._comparator.compareByType(e, t) : this.order === 1 ? this._comparator.compareByName(e, t) : this._comparator.compareByPosition(e, t);
    }
  },
  BAr = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(e, a, l, o, c, i, n, u, h, p), this._outlineService = t, this._instantiationService = n, this._storageService = r, this._editorService = s, this._disposables = new We(), this._editorControlDisposables = new We(), this._editorPaneDisposables = new We(), this._outlineViewState = new fDk(), this._editorListener = new on(), this._treeStates = new ug(10), this._editorControlChangePromise = Promise.resolve(), this._outlineViewState.restore(this._storageService), this._disposables.add(this._outlineViewState), c.bufferChangeEvents(() => {
        this._ctxFollowsCursor = zIm.bindTo(c), this._ctxFilterOnType = KIm.bindTo(c), this._ctxSortMode = vEr.bindTo(c), this._ctxAllCollapsed = Wwa.bindTo(c);
      });
      const g = () => {
        this._ctxFollowsCursor.set(this._outlineViewState.followCursor), this._ctxFilterOnType.set(this._outlineViewState.filterOnType), this._ctxSortMode.set(this._outlineViewState.sortBy);
      };
      g(), this._disposables.add(this._outlineViewState.onDidChange(g));
    }
    dispose() {
      this._disposables.dispose(), this._editorPaneDisposables.dispose(), this._editorControlDisposables.dispose(), this._editorListener.dispose(), super.dispose();
    }
    focus() {
      this._editorControlChangePromise.then(() => {
        super.focus(), this._tree?.domFocus();
      });
    }
    renderBody(e) {
      super.renderBody(e), this._domNode = e, e.classList.add("outline-pane");
      const t = ze(".outline-progress");
      this._message = ze(".outline-message"), this._progressBar = new vIe(t, p0e), this._treeContainer = ze(".outline-tree"), Ze(e, t, this._message, this._treeContainer), this._disposables.add(this.onDidChangeBodyVisibility(n => {
        if (!n) this._editorListener.clear(), this._editorPaneDisposables.clear(), this._editorControlDisposables.clear();else if (!this._editorListener.value) {
          const i = It.any(this._editorService.onDidActiveEditorChange, this._outlineService.onDidChange);
          this._editorListener.value = i(() => this._handleEditorChanged(this._editorService.activeEditorPane)), this._handleEditorChanged(this._editorService.activeEditorPane);
        }
      }));
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this._tree?.layout(e, t), this._treeDimensions = new Pc(t, e);
    }
    collapseAll() {
      this._tree?.collapseAll();
    }
    expandAll() {
      this._tree?.expandAll();
    }
    get outlineViewState() {
      return this._outlineViewState;
    }
    _showMessage(e) {
      this._domNode.classList.add("message"), this._progressBar.stop().hide(), this._message.textContent !== e && (this._message.textContent = e);
    }
    _captureViewState(e) {
      if (this._tree) {
        const t = this._tree.getInput();
        if (e || (e = t?.uri), t && e) return this._treeStates.set(`${t.outlineKind}/${e}`, this._tree.getViewState()), !0;
      }
      return !1;
    }
    _handleEditorChanged(e) {
      this._editorPaneDisposables.clear(), e && this._editorPaneDisposables.add(e.onDidChangeControl(() => {
        this._editorControlChangePromise = this._handleEditorControlChanged(e);
      })), this._editorControlChangePromise = this._handleEditorControlChanged(e);
    }
    async _handleEditorControlChanged(e) {
      const t = Cd.getOriginalUri(e?.input),
        n = this._captureViewState();
      if (this._editorControlDisposables.clear(), !e || !this._outlineService.canCreateOutline(e) || !t) return this._showMessage(k(8427, null));
      let i;
      n || (i = new IE(() => {
        this._showMessage(k(8428, null, _o(t)));
      }, 100)), this._progressBar.infinite().show(500);
      const r = new So();
      this._editorControlDisposables.add(en(() => r.dispose(!0)));
      const s = await this._outlineService.createOutline(e, 1, r.token);
      if (i?.dispose(), !s) return;
      if (r.token.isCancellationRequested) {
        s?.dispose();
        return;
      }
      this._editorControlDisposables.add(s), this._progressBar.stop().hide();
      const o = new vDk(s.config.comparator, this._outlineViewState.sortBy),
        a = this._instantiationService.createInstance(k9t, "OutlinePane", this._treeContainer, s.config.delegate, s.config.renderers, s.config.treeDataSource, {
          ...s.config.options,
          sorter: o,
          expandOnDoubleClick: !1,
          expandOnlyOnTwistieClick: !0,
          multipleSelectionSupport: !1,
          hideTwistiesOfChildlessElements: !0,
          defaultFindMode: this._outlineViewState.filterOnType ? D6.Filter : D6.Highlight,
          overrideStyles: this.getLocationBasedColors().listOverrideStyles
        });
      Znk.bindTo(a.contextKeyService);
      const c = () => {
        if (s.isEmpty) this._showMessage(k(8429, null, _o(t))), this._captureViewState(t), a.setInput(void 0);else if (a.getInput()) this._domNode.classList.remove("message"), a.updateChildren();else {
          this._domNode.classList.remove("message");
          const g = this._treeStates.get(`${s.outlineKind}/${s.uri}`);
          a.setInput(s, g && hps.lift(g));
        }
      };
      c(), this._editorControlDisposables.add(s.onDidChange(c)), a.findMode = this._outlineViewState.filterOnType ? D6.Filter : D6.Highlight, this._editorControlDisposables.add(this.viewDescriptorService.onDidChangeLocation(({
        views: g
      }) => {
        g.some(f => f.id === this.id) && a.updateOptions({
          overrideStyles: this.getLocationBasedColors().listOverrideStyles
        });
      })), this._editorControlDisposables.add(a.onDidChangeFindMode(g => this._outlineViewState.filterOnType = g === D6.Filter));
      let l = 0;
      this._editorControlDisposables.add(a.onDidOpen(async g => {
        const f = ++l,
          v = g.browserEvent?.type === "dblclick";
        !v && (await $l(150), f !== l) || (await s.reveal(g.element, g.editorOptions, g.sideBySide, v));
      }));
      const u = () => {
        if (!this._outlineViewState.followCursor || !s.activeElement) return;
        let g = s.activeElement;
        for (; g;) {
          if (a.getRelativeTop(g) === null && a.reveal(g, .5), a.getRelativeTop(g) !== null) {
            a.setFocus([g]), a.setSelection([g]);
            break;
          }
          g = a.getParentElement(g);
        }
      };
      u(), this._editorControlDisposables.add(s.onDidChange(u)), this._editorControlDisposables.add(this._outlineViewState.onDidChange(g => {
        this._outlineViewState.persist(this._storageService), g.filterOnType && (a.findMode = this._outlineViewState.filterOnType ? D6.Filter : D6.Highlight), g.followCursor && u(), g.sortBy && (o.order = this._outlineViewState.sortBy, a.resort());
      }));
      let h;
      this._editorControlDisposables.add(a.onDidChangeFindPattern(g => {
        a.findMode !== D6.Highlight && (!h && g ? (h = a.getViewState(), a.expandAll()) : !g && h && (a.setInput(a.getInput(), h), h = void 0));
      }));
      const p = () => {
        this._ctxAllCollapsed.set(a.getNode(null).children.every(g => !g.collapsible || g.collapsed));
      };
      this._editorControlDisposables.add(a.onDidChangeCollapseState(p)), this._editorControlDisposables.add(a.onDidChangeModel(p)), p(), a.layout(this._treeDimensions?.height, this._treeDimensions?.width), this._tree = a, this._editorControlDisposables.add(en(() => {
        a.dispose(), this._tree = void 0;
      }));
    }
  };
BAr.Id = "outline", BAr = re([C(1, R1t), C(2, wt), C(3, ah), C(4, _n), C(5, hn), C(6, qt), C(7, Yr), C(8, Tn), C(9, Jo), C(10, zs), C(11, Gr), C(12, _a)], BAr);
var _Dk = Fi("outline-view-icon", Oe.symbolClass, k(8418, null));
yn.as(Am.ViewsRegistry).registerViews([{
  id: xj.Id,
  name: De(8419, "Outline"),
  containerIcon: _Dk,
  ctorDescriptor: new uc(BAr),
  canToggleVisibility: !0,
  canMoveView: !0,
  hideByDefault: !1,
  collapsed: !0,
  order: 2,
  weight: 30,
  focusCommand: {
    id: "outline.focus"
  }
}], TZn), I(), xo(), ut(), ni(), Sn(), _h(), dn(), sf(), hm(), tr(), tc(), qp(), pr(), Ux(), F9n();
var H5m = "cursor.debug.timeoutPrevention",
  Vsn = yn.as(gu.Configuration);
Vsn.registerConfiguration({
  id: "cpp",
  title: "Cursor Tab",
  properties: {
    [a7e]: {
      type: "array",
      items: {
        type: "string"
      },
      default: ["markdown", "plaintext"],
      description: "Disable Cursor Tab for these languages"
    },
    [E_n]: {
      type: "boolean",
      default: !1,
      description: "Enable partial accepts for Cursor Tab, using the editor.action.inlineSuggest.acceptNextWord keybinding"
    }
  }
}), Vsn.registerConfiguration({
  id: "terminal",
  title: "Terminal",
  properties: {
    [T_n]: {
      type: "boolean",
      default: lSi,
      description: "Use preview box for terminal cmd-k. If turned off, responses are streamed directly into the shell."
    },
    [ais]: {
      type: "boolean",
      default: !0,
      description: "AI-based Terminal Completion Detection. "
    }
  }
}), Vsn.registerConfiguration({
  id: "editor",
  title: "Editor",
  properties: {
    [lMe]: {
      type: "boolean",
      default: w_n,
      description: "Use themed background colors for inline diffs"
    },
    [o3t]: {
      type: "boolean",
      default: C_n,
      description: "Enable performance protection for inline diffs. When enabled, inline diff decorations will be suppressed if there are too many changes to prevent editor unresponsiveness."
    }
  }
}), Vsn.registerConfiguration({
  id: "general",
  title: k(4753, null),
  properties: {
    [jAo]: {
      title: k(4754, null),
      type: "string",
      default: "",
      scope: 1,
      description: k(4755, null),
      policy: {
        name: "AgentRemoteWorkspaceAuthorities",
        minimumVersion: "1.99",
        description: k(4756, null)
      }
    },
    [lVt]: {
      title: k(4757, null),
      type: "boolean",
      default: !1,
      description: "Disable HTTP/2 for all requests, and use HTTP/1.1 instead. This increases resource utilization and latency, but is useful if you're behind a corporate proxy that blocks HTTP/2.",
      policy: {
        name: "NetworkDisableHttp2",
        minimumVersion: "1.99",
        description: k(4758, null)
      }
    },
    "cursor.debug.timeoutPrevention": {
      title: k(4759, null),
      type: "string",
      enum: ["local_only", "always", "never"],
      enumDescriptions: ["Prevent timeouts on localhost only (default)", "Always prevent timeouts (for debugging non-local backends)", "Never prevent timeouts (normal operation)"],
      default: "local_only",
      description: 'Prevent "Connection failed" errors when paused at breakpoints during debugging. This works by disabling HTTP/2 keepalive pings.'
    },
    [tfo]: {
      title: "Disable HTTP/1.1 SSE",
      type: "boolean",
      default: !1,
      description: "Disable HTTP/1.1 SSE for agent chat. This increases resource utilization and latency, but is useful if you're behind a corporate proxy that does not support HTTP/1.1 SSE streaming responses."
    },
    [seh]: {
      type: "string",
      enum: ["enabled", "disabled", "default"],
      default: "default",
      description: "Index your git history to help Cursor understand which files are related to each other. Code and commit messages are stored locally, but metadata about commits (SHAs, number of changes, and encrypted file names) are stored on the server."
    },
    [f8c]: {
      type: "boolean",
      default: !1,
      description: "Show notification toasts in the same location as the chat"
    },
    [x8c]: {
      type: "boolean",
      default: !1,
      description: "Show markdown hover participant actions"
    },
    [bSi]: {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: "Global list of files to always ignore in Cursor features, across all workspaces. Uses glob patterns. These patterns have the same effect as adding them to a .cursorignore file in every workspace."
    },
    [wgt]: {
      title: k(4760, null),
      type: "boolean",
      default: !0,
      description: "Automatically index repositories locally to speed up Grep searches. Reload the window after changing this setting.",
      scope: 1,
      policy: {
        name: "IndexRepositoriesForInstantGrep",
        minimumVersion: "1.99",
        description: k(4761, null)
      }
    },
    [e7c]: {
      type: "boolean",
      default: !1,
      description: "Enable hover-expanded state for the Cloud Agents sidebar. When disabled, the sidebar will not expand on hover and will be completely hidden when collapsed."
    },
    [ySi]: {
      type: "number",
      default: 6,
      minimum: 1,
      description: "Interval in hours for periodic worktree cleanup. Default is 6 hours.",
      scope: 2
    },
    [Iis]: {
      type: "number",
      default: v_n,
      minimum: 0,
      description: "Maximum number of local Agent Window workspaces that can run language servers.",
      scope: 1
    },
    [xis]: {
      type: "number",
      default: v_n,
      minimum: 0,
      description: "Maximum number of remote Agent Window workspaces that can run language servers.",
      scope: 1
    },
    [SSi]: {
      type: "number",
      default: 25,
      description: "Maximum number of Cursor-managed worktrees to keep across all workspaces. Older worktrees are removed first. Default is 25.",
      scope: 2
    },
    [kSi]: {
      type: "number",
      default: 50,
      minimum: 0,
      description: "Maximum total size in GB for the Cursor worktrees directory across all workspaces. Set to 0 to disable this limit.",
      scope: 2
    },
    [Eis]: {
      type: "array",
      items: {
        type: "string"
      },
      default: [],
      description: "List of action IDs to always show in the editor title bar. These actions will be pinned and visible regardless of the default visibility settings."
    },
    [kgt]: {
      type: "boolean",
      default: !1,
      description: 'When enabled, your email address will be partially masked in the settings UI to protect your privacy (e.g., "j***@example.com").'
    },
    [q8c]: {
      type: "boolean",
      default: !1,
      description: "When enabled, translucent surfaces and vibrancy effects are replaced with opaque backgrounds for improved readability."
    },
    [z8c]: {
      type: "boolean",
      default: !0,
      description: "When enabled, uses grayscale antialiasing for thinner, crisper text that matches native macOS rendering."
    },
    [Tis]: {
      type: "boolean",
      default: !1,
      description: "Show notifications for less urgent issues. Errors and informational notifications are always shown."
    }
  }
});
var bDk = ["queue", "stop-and-send", "steer", "send"],
  yDk = "queue",
  SDk = ["interrupt", "steer"],
  kDk = "interrupt";
Vsn.registerConfiguration({
  id: "composer",
  title: "Composer",
  properties: {
    [I8c]: {
      type: "boolean",
      default: !1,
      description: "Enable Cmd+P / Ctrl+P shortcut for file picker in Composer"
    },
    ...(Dc.developmentTooling ? {
      [R8c]: {
        type: "string",
        default: "",
        description: "Model to use for subagent tasks"
      }
    } : {}),
    [A8c]: {
      type: "boolean",
      default: !0,
      description: "Automatically save files in normal composers"
    },
    [l9e]: {
      type: "boolean",
      default: !1,
      description: "Play a sound when a chat response is completed"
    },
    [ygt]: {
      type: "string",
      default: "",
      description: "Path to a custom sound file (mp3, wav, ogg) to play when Agent finishes responding. Leave empty to use the default sound."
    },
    [uSi]: {
      type: "boolean",
      default: dSi,
      description: "Wrap long lines in Agent chat code blocks."
    },
    [Qre]: {
      type: "string",
      enum: [...bDk],
      default: yDk,
      description: "Adjust the default behavior of sending a message while Agent is streaming"
    },
    [uMe]: {
      type: "string",
      enum: [...SDk],
      default: kDk,
      description: "Choose the default behavior of messages sent manually from the queue while Agent is streaming"
    },
    [J8c]: {
      type: "boolean",
      default: !1,
      description: "Include commits with files results"
    },
    [wSi]: {
      type: "number",
      default: 1,
      enum: [...ESi],
      description: "Controls the text size scale (relative to base 12px) of AI chat messages."
    },
    [Ois]: {
      type: "string",
      enum: [...Q8c],
      enumItemLabels: [k(4762, null), k(4763, null), k(4764, null), k(4765, null), k(4766, null)],
      default: F_n,
      description: "Text size scale for the markdown plan editor. `default` matches Agent chat text size (`cursor.composer.textSizeScale`). Other values fix the scale (0.85\u20131.3)."
    },
    [Fis]: {
      type: "string",
      enum: [a3t, O_n, N_n],
      enumItemLabels: [k(4767, null), k(4768, null), k(4769, null)],
      default: Bis,
      description: "Controls how shell and edit-file tool calls are displayed and grouped in Glass Agent conversations."
    },
    [CSi]: {
      type: "string",
      enum: [a3t, O_n, N_n],
      enumItemLabels: [k(4770, null), k(4771, null), k(4772, null)],
      default: TSi,
      description: "Controls how shell and edit-file tool calls are displayed and grouped in Editor Agent conversations."
    },
    [sYe]: {
      type: "number",
      default: 840,
      minimum: 1,
      description: "Controls the maximum width in pixels of chat content."
    },
    [ISi]: {
      type: "string",
      enum: ["auto", "always", "never"],
      default: "auto",
      description: "When to display the usage summary at the bottom of the chat pane: automatically when approaching limits, always, or never."
    },
    [Uis]: {
      type: "boolean",
      default: !0,
      description: "Show rotating tips on the empty screen."
    }
  }
}), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: M8c,
  migrateFn: () => ({
    value: void 0
  })
}]), Vsn.registerConfiguration({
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
var wDk = class extends vt {
  constructor() {
    super({
      id: "cursor.configureDebugTimeout",
      title: {
        value: "Configure: Debug Timeout Prevention",
        original: "Configure: Debug Timeout Prevention"
      },
      f1: !0,
      precondition: he.or(wg, sy)
    });
  }
  async run(e) {
    const t = e.get(qt),
      n = e.get(pi),
      i = e.get(Vs),
      r = t.getValue(H5m) ?? "local_only",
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
    await t.updateValue(H5m, o.value);
    const a = {
      local_only: "Timeout prevention enabled for localhost. Restart required.",
      always: "Timeout prevention enabled everywhere. Restart required.",
      never: "Timeout prevention disabled. Restart required."
    };
    n.info(a[o.value]);
  }
};
Ye(wDk), I(), xo(), we(), Sn(), Xn(), Vn(), ms();
var CDk = [[Qre, "steer"], [uMe, "steer"]],
  W5m = "cursor.newInstallSteerDefault.seedState",
  _Jn = class extends Ee {
    constructor(e, t, n) {
      super();
      const i = t.get(W5m, -1);
      if (i === "done" || i === void 0 && !t.isNew(-1)) return;
      G5m(t, "pending");
      const r = [];
      for (const [s, o] of CDk) {
        const a = e.inspect(s);
        a.policyValue !== void 0 || a.applicationValue !== void 0 || a.userValue !== void 0 || a.userLocalValue !== void 0 || a.userRemoteValue !== void 0 || r.push(e.updateValue(s, o, 2));
      }
      Promise.all(r).then(() => G5m(t, "done"), s => n.warn("[NewInstallSteerDefault] Failed to seed Steer; retrying next launch:", s));
    }
  };
_Jn.ID = "workbench.contrib.cursor.newInstallSteerDefault", _Jn = re([C(0, qt), C(1, _n), C(2, Gn)], _Jn);
function G5m(e, t) {
  e.store(W5m, t, -1, 1);
}
ls(_Jn.ID, _Jn, ds.AfterRestored), I(), Mn(), we(), nt(), I(), Ve(), _0(), I(), Ve(), Ve(), Ve(), Ve(), ti(), ga(), CC(), ho(), SH();
var TDk = Et("<div><div><span>Output:"),
  EDk = Et("<div><span>Input:"),
  IDk = Et("<div><div><span></span><div><span></span></div></div><div><div><span><span>ttft:</span> <!>ms</span><span><span>server ttft:</span> <!>ms</span><span><span>total:</span> <!>ms</span></div><div><span>requestId:</span> "),
  xDk = Et("<div>");
function ADk(e) {
  const t = fD(e).toLowerCase();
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
  }[t] || "plaintext";
}