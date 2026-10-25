Fn.appendMenuItem(ySe, {
  submenu: PAa,
  title: k(5206, null),
  group: "2_sort",
  icon: Oe.history,
  when: he.equals("view", HA)
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${HA}.toggleSortByUpdatedAt`,
      title: k(5207, null),
      category: k(5208, null),
      icon: Oe.history,
      viewId: HA,
      toggled: {
        condition: he.equals(Fta.key, "updatedAtDescending"),
        title: k(5209, null)
      },
      menu: {
        id: PAa,
        group: "navigation",
        order: 1,
        isHiddenByDefault: !1
      }
    });
  }
  async runInView(e, t) {
    t.filters.sortBy = "updatedAtDescending";
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: `workbench.actions.${HA}.toggleSortByResource`,
      title: k(5210, null),
      category: k(5211, null),
      icon: Oe.history,
      viewId: HA,
      toggled: {
        condition: he.equals(Fta.key, "resourceAscending"),
        title: k(5212, null)
      },
      menu: {
        id: PAa,
        group: "navigation",
        order: 0,
        isHiddenByDefault: !1
      }
    });
  }
  async runInView(e, t) {
    t.filters.sortBy = "resourceAscending";
  }
}), I(), ut(), Jt(), we(), Ui(), nt(), us(), $i(), TH(), bd(), Sn(), dn(), ka(), ao(), lo(), ul(), Iz(), Vn(), Vp(), yu(), I(), Si(), Hr(), Cc(), ut(), ni(), dn(), npe(), kd();
var LAa = {
    id: Le.AccessibleView,
    group: "navigation",
    when: fL
  },
  dQn = {
    id: Le.CommandPalette,
    group: "",
    order: 1
  },
  V0k = class extends vt {
    constructor() {
      super({
        id: "editor.action.accessibleViewNext",
        precondition: he.and(fL, Pzt),
        keybinding: {
          primary: Me.Alt | ve.BracketRight,
          weight: 200
        },
        menu: [dQn, {
          ...LAa,
          when: he.and(fL, Pzt)
        }],
        icon: Oe.arrowDown,
        title: k(4704, null)
      });
    }
    run(e) {
      e.get(t7).next();
    }
  };
Ye(V0k);
var q0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibleViewPrevious",
      precondition: he.and(fL, Pzt),
      keybinding: {
        primary: Me.Alt | ve.BracketLeft,
        weight: 200
      },
      icon: Oe.arrowUp,
      menu: [dQn, {
        ...LAa,
        when: he.and(fL, Pzt)
      }],
      title: k(4705, null)
    });
  }
  run(e) {
    e.get(t7).previous();
  }
};
Ye(q0k);
var z0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibleViewGoToSymbol",
      precondition: he.and(he.or(fL, tae), anr),
      keybinding: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyO,
        secondary: [Me.CtrlCmd | Me.Shift | ve.Period],
        weight: 210
      },
      icon: Oe.symbolMisc,
      menu: [dQn, {
        ...LAa,
        when: he.and(he.or(fL, tae), anr)
      }],
      title: k(4706, null)
    });
  }
  run(e) {
    e.get(t7).goToSymbol();
  }
};
Ye(z0k);
function UOm(e) {
  return e.register(), e;
}
var Lxr = UOm(new C9e({
    id: "editor.action.accessibilityHelp",
    precondition: void 0,
    kbOpts: {
      primary: Me.Alt | ve.F1,
      weight: 200,
      linux: {
        primary: Me.Alt | Me.Shift | ve.F1,
        secondary: [Me.Alt | ve.F1]
      },
      kbExpr: tae.toNegated()
    },
    menuOpts: [{
      menuId: Le.CommandPalette,
      group: "",
      title: k(4707, null),
      order: 1
    }]
  })),
  Nxr = UOm(new C9e({
    id: "editor.action.accessibleView",
    precondition: void 0,
    kbOpts: {
      primary: Me.Alt | ve.F2,
      weight: 200,
      linux: {
        primary: Me.Alt | Me.Shift | ve.F2,
        secondary: [Me.Alt | ve.F2]
      }
    },
    menuOpts: [{
      menuId: Le.CommandPalette,
      group: "",
      title: k(4708, null),
      order: 1
    }]
  })),
  K0k = class extends vt {
    constructor() {
      super({
        id: "editor.action.accessibleViewDisableHint",
        precondition: he.and(he.or(fL, tae), onr),
        keybinding: {
          primary: Me.Alt | ve.F6,
          weight: 200
        },
        icon: Oe.bellSlash,
        menu: [dQn, {
          id: Le.AccessibleView,
          group: "navigation",
          when: he.and(he.or(fL, tae), onr)
        }],
        title: k(4709, null)
      });
    }
    run(e) {
      e.get(t7).disableHint();
    }
  };
Ye(K0k);
var Y0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpConfigureKeybindings",
      precondition: he.and(tae, cnr),
      icon: Oe.recordKeys,
      keybinding: {
        primary: Me.Alt | ve.KeyK,
        weight: 200
      },
      menu: [{
        id: Le.AccessibleView,
        group: "navigation",
        order: 3,
        when: cnr
      }],
      title: k(4710, null)
    });
  }
  async run(e) {
    await e.get(t7).configureKeybindings(!0);
  }
};
Ye(Y0k);
var X0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpConfigureAssignedKeybindings",
      precondition: he.and(tae, lnr),
      icon: Oe.recordKeys,
      keybinding: {
        primary: Me.Alt | ve.KeyA,
        weight: 200
      },
      menu: [{
        id: Le.AccessibleView,
        group: "navigation",
        order: 4,
        when: lnr
      }],
      title: k(4711, null)
    });
  }
  async run(e) {
    await e.get(t7).configureKeybindings(!1);
  }
};
Ye(X0k);
var Z0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibilityHelpOpenHelpLink",
      precondition: he.and(tae),
      keybinding: {
        primary: Me.Alt | ve.KeyH,
        weight: 200
      },
      title: k(4712, null)
    });
  }
  run(e) {
    e.get(t7).openHelpLink();
  }
};
Ye(Z0k);
var Q0k = class extends vt {
  constructor() {
    super({
      id: "editor.action.accessibleViewAcceptInlineCompletion",
      precondition: he.and(fL, he.equals(c9.key, "inlineCompletions")),
      keybinding: {
        primary: Me.CtrlCmd | ve.Slash,
        mac: {
          primary: Me.WinCtrl | ve.Slash
        },
        weight: 200
      },
      icon: Oe.check,
      menu: [dQn, {
        id: Le.AccessibleView,
        group: "navigation",
        order: 0,
        when: he.and(fL, he.equals(c9.key, "inlineCompletions"))
      }],
      title: k(4713, null)
    });
  }
  async run(e) {
    const t = e.get(ic),
      n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
    if (!n) return;
    const i = F1.get(n)?.model.get(),
      r = i?.state.get();
    !i || !r || (await i.accept(n), i.stop(), n.focus());
  }
};
Ye(Q0k), Tu(), Dv();
var NAa = new Mt("commentsView.hasComments", !1),
  OAa = new Mt("commentsView.someCommentsExpanded", !1),
  $Om = new Mt("commentsView.commentFocused", !1),
  J0k = "commentsViewState";
function e1k(e) {
  const t = [];
  for (const n of e.resourceCommentThreads) {
    const i = [];
    for (const r of n.commentThreads) Dta(r.thread) && i.push({
      element: r
    });
    i.length > 0 && t.push({
      element: n,
      children: i
    });
  }
  return t;
}
var FAa = class extends ten {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    const v = new b9(J0k, g),
      b = v.getMemento(1, 1);
    super({
      ...e,
      filterOptions: {
        placeholder: k(5183, null),
        ariaLabel: k(5184, null),
        history: b.filterHistory || [],
        text: b.filter || "",
        focusContextKey: Ota.key
      }
    }, a, o, r, s, n, t, c, l, h), this.editorService = i, this.commentService = u, this.uriIdentityService = p, this.pathService = f, this.totalComments = 0, this.currentHeight = 0, this.currentWidth = 0, this.bodyListeners = this._register(new We()), this.cachedFilterStats = void 0, this.onDidChangeVisibility = this.onDidChangeBodyVisibility, this.hasCommentsContextKey = NAa.bindTo(s), this.someCommentsExpandedContextKey = OAa.bindTo(s), this.commentsFocusedContextKey = $Om.bindTo(s), this.stateMemento = v, this.viewState = b, this.filters = this._register(new zxy({
      showResolved: this.viewState.showResolved !== !1,
      showUnresolved: this.viewState.showUnresolved !== !1,
      sortBy: this.viewState.sortBy ?? "resourceAscending"
    }, this.contextKeyService)), this.filter = new j0k(new yje(this.filterWidget.getFilterText(), this.filters.showResolved, this.filters.showUnresolved)), this._register(this.filters.onDidChange(y => {
      (y.showResolved || y.showUnresolved) && this.updateFilter(), y.sortBy && this.refresh();
    })), this._register(this.filterWidget.onDidChangeFilterText(() => this.updateFilter()));
  }
  get focusedCommentNode() {
    const e = this.tree?.getFocus();
    if (e?.length === 1 && e[0] instanceof _Se) return e[0];
  }
  get focusedCommentInfo() {
    if (this.focusedCommentNode) return this.getScreenReaderInfoForNode(this.focusedCommentNode);
  }
  focusNextNode() {
    if (!this.tree) return;
    const e = this.tree.getFocus()?.[0];
    if (!e) return;
    let t = this.tree.navigate(e).next();
    for (; t && !(t instanceof _Se);) t = this.tree.navigate(t).next();
    t && this.tree.setFocus([t]);
  }
  focusPreviousNode() {
    if (!this.tree) return;
    const e = this.tree.getFocus()?.[0];
    if (!e) return;
    let t = this.tree.navigate(e).previous();
    for (; t && !(t instanceof _Se);) t = this.tree.navigate(t).previous();
    t && this.tree.setFocus([t]);
  }
  saveState() {
    this.viewState.filter = this.filterWidget.getFilterText(), this.viewState.filterHistory = this.filterWidget.getHistory(), this.viewState.showResolved = this.filters.showResolved, this.viewState.showUnresolved = this.filters.showUnresolved, this.viewState.sortBy = this.filters.sortBy, this.stateMemento.saveMemento(), super.saveState();
  }
  render() {
    super.render(), this._register(Hot({
      name: "commentsView",
      focusNotifiers: [this, this.filterWidget],
      focusNextWidget: () => {
        this.filterWidget.hasFocus() && this.focus();
      },
      focusPreviousWidget: () => {
        this.filterWidget.hasFocus() || this.focusFilter();
      }
    }));
  }
  focusFilter() {
    this.filterWidget.focus();
  }
  clearFilterText() {
    this.filterWidget.setFilterText("");
  }
  getFilterStats() {
    return this.cachedFilterStats || (this.cachedFilterStats = {
      total: this.totalComments,
      filtered: this.tree?.getVisibleItemCount() ?? 0
    }), this.cachedFilterStats;
  }
  updateFilter() {
    this.filter.options = new yje(this.filterWidget.getFilterText(), this.filters.showResolved, this.filters.showUnresolved), this.tree?.filterComments(), this.cachedFilterStats = void 0;
    const {
      total: e,
      filtered: t
    } = this.getFilterStats();
    this.filterWidget.updateBadge(e === t || e === 0 ? void 0 : k(5185, null, t, e)), this.filterWidget.checkMoreFilters(!this.filters.showResolved || !this.filters.showUnresolved);
  }
  renderBody(e) {
    super.renderBody(e), this.bodyListeners.clear(), e.classList.add("comments-panel");
    const t = Ze(e, ze(".comments-panel-container"));
    this.treeContainer = Ze(t, ze(".tree-container")), this.treeContainer.classList.add("file-icon-themable-tree", "show-file-icons"), this.cachedFilterStats = void 0, this.createTree(), this.createMessageBox(t), this.bodyListeners.add(this.commentService.onDidSetAllCommentThreads(this.onAllCommentsChanged, this)), this.bodyListeners.add(this.commentService.onDidUpdateCommentThreads(this.onCommentsUpdated, this)), this.bodyListeners.add(this.commentService.onDidDeleteDataProvider(this.onDataProviderDeleted, this)), this.bodyListeners.add(this.onDidChangeBodyVisibility(n => {
      n && this.refresh();
    })), this.renderComments();
  }
  focus() {
    super.focus();
    const e = this.tree?.getHTMLElement();
    e && yD(e) || (!this.commentService.commentsModel.hasCommentThreads() && this.messageBoxContainer ? this.messageBoxContainer.focus() : this.tree && this.tree.domFocus());
  }
  renderComments() {
    this.treeContainer.classList.toggle("hidden", !this.commentService.commentsModel.hasCommentThreads()), this.renderMessage(), this.tree?.setChildren(null, e1k(this.commentService.commentsModel));
  }
  collapseAll() {
    this.tree && (this.tree.collapseAll(), this.tree.setSelection([]), this.tree.setFocus([]), this.tree.domFocus(), this.tree.focusFirst());
  }
  expandAll() {
    this.tree && (this.tree.expandAll(), this.tree.setSelection([]), this.tree.setFocus([]), this.tree.domFocus(), this.tree.focusFirst());
  }
  get hasRendered() {
    return !!this.tree;
  }
  layoutBodyContent(e = this.currentHeight, t = this.currentWidth) {
    this.messageBoxContainer && (this.messageBoxContainer.style.height = `${e}px`), this.tree?.layout(e, t), this.currentHeight = e, this.currentWidth = t;
  }
  createMessageBox(e) {
    this.messageBoxContainer = Ze(e, ze(".message-box-container")), this.messageBoxContainer.setAttribute("tabIndex", "0");
  }
  renderMessage() {
    this.messageBoxContainer.textContent = this.commentService.commentsModel.getMessage(), this.messageBoxContainer.classList.toggle("hidden", this.commentService.commentsModel.hasCommentThreads());
  }
  makeCommentLocationLabel(e, t) {
    const n = _o(e);
    return t ? t.startLineNumber === t.endLineNumber ? k(5187, null, t.startLineNumber, t.startColumn, n) : k(5188, null, t.startLineNumber, t.endLineNumber, n) : k(5186, null, n);
  }
  makeScreenReaderLabelInfo(e, t) {
    const n = e.comment.userName,
      i = this.makeCommentLocationLabel(e.resource, e.range),
      r = this.getReplyCountAsString(e, t),
      s = typeof e.comment.body == "string" ? e.comment.body : e.comment.body.value;
    return {
      userName: n,
      locationLabel: i,
      replyCountLabel: r,
      bodyLabel: s
    };
  }
  getScreenReaderInfoForNode(e, t) {
    let n = "";
    if (t && this.configurationService.getValue("accessibility.verbosity.comments")) {
      const c = this.keybindingService.lookupKeybinding(Nxr.id)?.getAriaLabel();
      n = c ? k(5189, null, c) : k(5190, null);
    }
    const i = this.getRepliesAsString(e, t),
      r = this.editorService.findEditors(e.resource),
      s = this.editorService.activeEditorPane?.getControl();
    let o;
    e.range && r?.length && Wp(s) && (o = s.getModel()?.getValueInRange(e.range), o && (o = `
Corresponding code: 
` + o)), o || (o = "");
    const a = this.makeScreenReaderLabelInfo(e, t);
    return e.threadRelevance === zwi.Outdated ? k(5191, null, a.userName, a.bodyLabel, a.locationLabel, a.replyCountLabel, o) + i + n : k(5192, null, a.userName, a.bodyLabel, a.locationLabel, a.replyCountLabel, o) + i + n;
  }
  getRepliesAsString(e, t) {
    return !e.replies.length || t ? "" : `
` + e.replies.map(n => k(5193, null, n.comment.userName, typeof n.comment.body == "string" ? n.comment.body : n.comment.body.value)).join(`
`);
  }
  getReplyCountAsString(e, t) {
    return e.replies.length && !t ? k(5194, null, e.replies.length) : "";
  }
  createTree() {
    this.treeLabels = this._register(this.instantiationService.createInstance(CH, this)), this.tree = this._register(this.instantiationService.createInstance(DAa, this.treeLabels, this.treeContainer, {
      overrideStyles: this.getLocationBasedColors().listOverrideStyles,
      selectionNavigation: !0,
      filter: this.filter,
      sorter: {
        compare: (e, t) => {
          if (e instanceof OGn || t instanceof OGn) return 0;
          if (this.filters.sortBy === "updatedAtDescending") return e.lastUpdatedAt > t.lastUpdatedAt ? -1 : 1;
          if (this.filters.sortBy === "resourceAscending") {
            if (e instanceof Yae && t instanceof Yae) {
              const n = this.pathService.defaultUriScheme;
              return e.resource.scheme !== t.resource.scheme && (e.resource.scheme === n || t.resource.scheme === n) ? t.resource.scheme === n ? 1 : -1 : e.resource.toString() > t.resource.toString() ? 1 : -1;
            } else if (e instanceof _Se && t instanceof _Se && e.thread.range && t.thread.range) return e.thread.range?.startLineNumber > t.thread.range?.startLineNumber ? 1 : -1;
          }
          return 0;
        }
      },
      keyboardNavigationLabelProvider: {
        getKeyboardNavigationLabel: e => {}
      },
      accessibilityProvider: {
        getAriaLabel: e => e instanceof OGn ? k(5195, null) : e instanceof Yae ? k(5196, null, _o(e.resource), e.resource.fsPath) : e instanceof _Se ? this.getScreenReaderInfoForNode(e, !0) : "",
        getWidgetAriaLabel() {
          return Nta.value;
        }
      }
    })), this._register(this.tree.onDidOpen(e => {
      this.openFile(e.element, e.editorOptions.pinned, e.editorOptions.preserveFocus, e.sideBySide);
    })), this._register(this.tree.onDidChangeModel(() => {
      this.updateSomeCommentsExpanded();
    })), this._register(this.tree.onDidChangeCollapseState(() => {
      this.updateSomeCommentsExpanded();
    })), this._register(this.tree.onDidFocus(() => this.commentsFocusedContextKey.set(!0))), this._register(this.tree.onDidBlur(() => this.commentsFocusedContextKey.set(!1)));
  }
  openFile(e, t, n, i) {
    if (!e || !(e instanceof Yae || e instanceof _Se)) return;
    const r = e instanceof Yae ? e.commentThreads[0].thread : e.thread,
      s = e instanceof Yae ? e.commentThreads[0].comment : void 0;
    return cyr(this.commentService, this.editorService, this.uriIdentityService, r, s, !1, t, n, i);
  }
  async refresh() {
    if (this.tree && this.isVisible() && (this.hasCommentsContextKey.set(this.commentService.commentsModel.hasCommentThreads()), this.cachedFilterStats = void 0, this.renderComments(), this.tree.getSelection().length === 0 && this.commentService.commentsModel.hasCommentThreads())) {
      const e = this.commentService.commentsModel.resourceCommentThreads[0].commentThreads[0];
      e && (this.tree.setFocus([e]), this.tree.setSelection([e]));
    }
  }
  onAllCommentsChanged(e) {
    this.cachedFilterStats = void 0, this.totalComments += e.commentThreads.length;
    let t = 0;
    for (const n of e.commentThreads) n.state === qW.Unresolved && t++;
    this.refresh();
  }
  onCommentsUpdated(e) {
    this.cachedFilterStats = void 0, this.totalComments += e.added.length, this.totalComments -= e.removed.length;
    let t = 0;
    for (const n of this.commentService.commentsModel.resourceCommentThreads) for (const i of n.commentThreads) i.threadState === qW.Unresolved && t++;
    this.refresh();
  }
  onDataProviderDeleted(e) {
    this.cachedFilterStats = void 0, this.totalComments = 0, this.refresh();
  }
  updateSomeCommentsExpanded() {
    this.someCommentsExpandedContextKey.set(this.isSomeCommentsExpanded());
  }
  areAllCommentsExpanded() {
    if (!this.tree) return !1;
    const e = this.tree.navigate();
    for (; e.next();) if (this.tree.isCollapsed(e.current())) return !1;
    return !0;
  }
  isSomeCommentsExpanded() {
    if (!this.tree) return !1;
    const e = this.tree.navigate();
    for (; e.next();) if (!this.tree.isCollapsed(e.current())) return !0;
    return !1;
  }
};
FAa = re([C(1, wt), C(2, ah), C(3, hn), C(4, qt), C(5, Tn), C(6, Jo), C(7, Yr), C(8, zs), C(9, Gr), C(10, yQ), C(11, _a), C(12, xa), C(13, _n), C(14, ql)], FAa);
var HOm = Fi("comments-view-icon", Oe.commentDiscussion, k(5127, null));
Kxy(() => {
  const e = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: HA,
    title: Nta,
    ctorDescriptor: new uc(s7, [HA, {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    storageId: H0k,
    hideIfEmpty: !0,
    icon: HOm,
    order: 10
  }, 1);
  yn.as(Am.ViewsRegistry).registerViews([{
    id: HA,
    name: Nta,
    canToggleVisibility: !1,
    ctorDescriptor: new uc(FAa),
    canMoveView: !0,
    containerIcon: HOm,
    focusCommand: {
      id: "workbench.action.focusCommentsPanel"
    }
  }], e);
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: HA,
      id: "comments.collapse",
      title: k(5128, null),
      f1: !1,
      icon: Oe.collapseAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.and(he.equals("view", HA), NAa), OAa),
        order: 100
      }
    });
  }
  runInView(t, n) {
    n.collapseAll();
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      viewId: HA,
      id: "comments.expand",
      title: k(5129, null),
      f1: !1,
      icon: Oe.expandAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.and(he.equals("view", HA), NAa), he.not(OAa.key)),
        order: 100
      }
    });
  }
  runInView(t, n) {
    n.expandAll();
  }
});
var t1k = class extends Ee {
    constructor() {
      super(), this.priority = 90, this.name = "comment", this.when = $Om, this.type = "view";
    }
    getProvider(e) {
      const t = e.get(Tn),
        n = e.get(Oc),
        i = e.get(hu),
        r = n.getActiveViewWithId(HA),
        s = r?.focusedCommentNode;
      if (!r || !s) return;
      const o = this._register(new Pxr(i));
      return o.setContextKeyService(t), new n1k(r, s, o);
    }
  },
  n1k = class extends Ee {
    constructor(e, t, n) {
      super(), this._commentsView = e, this._focusedCommentNode = t, this._menus = n, this.id = "comments", this.verbositySettingKey = "accessibility.verbosity.comments", this.options = {
        type: "view"
      }, this.actions = [...this._menus.getResourceContextActions(this._focusedCommentNode)].filter(i => i.enabled).map(i => ({
        ...i,
        run: () => {
          this._commentsView.focus(), i.run({
            thread: this._focusedCommentNode.thread,
            $mid: G0.CommentThread,
            commentControlHandle: this._focusedCommentNode.controllerHandle,
            commentThreadHandle: this._focusedCommentNode.threadHandle
          });
        }
      }));
    }
    provideContent() {
      const e = this._commentsView.focusedCommentNode,
        t = this._commentsView.focusedCommentInfo?.toString();
      if (!e || !t) throw new Error("Comment tree is focused but no comment is selected");
      return t;
    }
    onClose() {
      this._commentsView.focus();
    }
    provideNextContent() {
      return this._commentsView.focusNextNode(), this.provideContent();
    }
    providePreviousContent() {
      return this._commentsView.focusPreviousNode(), this.provideContent();
    }
  },
  BAa = class extends Ee {
    constructor(e, t) {
      super(), this._commentService = e, this.activityService = t, this.activity = this._register(new on()), this.totalUnresolved = 0, this._register(this._commentService.onDidSetAllCommentThreads(this.onAllCommentsChanged, this)), this._register(this._commentService.onDidUpdateCommentThreads(this.onCommentsUpdated, this));
    }
    onAllCommentsChanged(e) {
      let t = 0;
      for (const n of e.commentThreads) n.state === qW.Unresolved && t++;
      this.updateBadge(t);
    }
    onCommentsUpdated() {
      let e = 0;
      for (const t of this._commentService.commentsModel.resourceCommentThreads) for (const n of t.commentThreads) n.threadState === qW.Unresolved && e++;
      this.updateBadge(e);
    }
    updateBadge(e) {
      if (e === this.totalUnresolved) return;
      this.totalUnresolved = e;
      const t = k(5130, null, this.totalUnresolved);
      this.activity.value = this.activityService.showViewActivity(HA, {
        badge: new SQ(this.totalUnresolved, () => t)
      });
    }
  };
BAa = re([C(0, yQ), C(1, MB)], BAa), yn.as(Mu.Workbench).registerWorkbenchContribution(BAa, 4), TB.register(new t1k()), I(), Mn(), un(yQ, Lta, 1), I(), Qt(), ut(), ni(), wi(), tc(), pr(), Obe(), ms(), I(), we(), lo(), $Z();
var hQn = class extends Ee {
  constructor(e, t) {
    super(), t.options?.resolveExternalUri && this._register(e.registerExternalUriResolver({
      resolveExternalUri: async n => ({
        resolved: await t.options.resolveExternalUri(n),
        dispose: () => {}
      })
    }));
  }
};
hQn.ID = "workbench.contrib.externalUriResolver", hQn = re([C(0, zs), C(1, fH)], hQn), $6n(), I(), Ct(), YE(), Wi(), Vn(), Fo(), $6n(), Ir(), nt();
var i1k = "trustedDomains",
  r1k = {
    type: GP.File,
    ctime: Date.now(),
    mtime: Date.now(),
    size: 0
  },
  WOm = `// Links matching one or more entries in the list below can be opened without link protection.
// The following examples show what entries can look like:
// - "https://microsoft.com": Matches this specific domain using https
// - "https://microsoft.com:8080": Matches this specific domain on this port using https
// - "https://microsoft.com:*": Matches this specific domain on any port using https
// - "https://microsoft.com/foo": Matches https://microsoft.com/foo and https://microsoft.com/foo/bar,
//   but not https://microsoft.com/foobar or https://microsoft.com/bar
// - "https://*.microsoft.com": Match all domains ending in "microsoft.com" using https
// - "microsoft.com": Match this specific domain using either http or https
// - "*.microsoft.com": Match all domains ending in "microsoft.com" using either http or https
// - "http://192.168.0.1: Matches this specific IP using http
// - "http://192.168.0.*: Matches all IP's with this prefix using http
// - "*": Match all domains using either http or https
//
`,
  GOm = `//
// You can use the "Manage Trusted Domains" command to open this file.
// Save this file to apply the trusted domains rules.
`,
  s1k = `[
	// "https://microsoft.com"
]`;
function o1k(e, t, n) {
  let i = WOm;
  return e.length > 0 ? (i += `// By default, VS Code trusts "localhost" as well as the following domains:
`, e.forEach(r => {
    i += `// - "${r}"
`;
  })) : i += `// By default, VS Code trusts "localhost".
`, i += GOm, i += n ? `
// Currently configuring trust for ${n}
` : "", t.length === 0 ? i += s1k : i += JSON.stringify(t, null, 2), i;
}
var pQn = class {
  constructor(e, t, n) {
    this.fileService = e, this.storageService = t, this.instantiationService = n, this.capabilities = 2, this.onDidChangeCapabilities = It.None, this.onDidChangeFile = It.None, this.fileService.registerProvider(i1k, this);
  }
  stat(e) {
    return Promise.resolve(r1k);
  }
  async readFile(e) {
    let t = this.storageService.get(Vir, -1);
    const n = e.fragment,
      {
        defaultTrustedDomains: i,
        trustedDomains: r
      } = await this.instantiationService.invokeFunction(RD_);
    return (!t || t.indexOf(WOm) === -1 || t.indexOf(GOm) === -1 || t.indexOf(n ?? "") === -1 || [...i, ...r].some(o => !al(t).includes(o))) && (t = o1k(i, r, n)), Ai.fromString(t).buffer;
  }
  writeFile(e, t, n) {
    try {
      const i = Ai.wrap(t).toString(),
        r = jk(i);
      this.storageService.store(Vir, i, -1, 0), this.storageService.store(jNe, JSON.stringify(r) || "", -1, 0);
    } catch {}
    return Promise.resolve();
  }
  watch(e, t) {
    return {
      dispose() {}
    };
  }
  mkdir(e) {
    return Promise.resolve(void 0);
  }
  readdir(e) {
    return Promise.resolve(void 0);
  }
  delete(e, t) {
    return Promise.resolve(void 0);
  }
  rename(e, t, n) {
    return Promise.resolve(void 0);
  }
};
pQn.ID = "workbench.contrib.trustedDomainsFileSystemProvider", pQn = re([C(0, Mi), C(1, _n), C(2, wt)], pQn), I(), hi(), we(), Zp(), Qt(), ut(), Lp(), Sn(), jc(), nt(), lo(), Xa(), tc(), sd(), Vn(), ap(), OC(), $6n(), $i(), jr();
var UAa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this._openerService = e, this._storageService = t, this._dialogService = n, this._productService = i, this._quickInputService = r, this._editorService = s, this._clipboardService = o, this._telemetryService = a, this._instantiationService = c, this._configurationService = l, this._workspaceTrustService = u, this._trustedDomainService = h, this._workbenchEnvironmentService = p, this.useSimpleTrustAction = !1, this._register(this._openerService.registerValidator({
      shouldOpen: (g, f) => this.validateLink(g, f)
    }));
  }
  async validateLink(e, t) {
    if (!FP(e, ft.http) && !FP(e, ft.https) || t?.fromWorkspace && this._workspaceTrustService.isWorkspaceTrusted() && !this._configurationService.getValue("workbench.trustedDomains.promptInTrustedWorkspace")) return !0;
    const n = e;
    let i;
    if (typeof e == "string" ? i = Ae.parse(e) : i = e, this._trustedDomainService.isValid(i)) return !0;
    {
      const {
        scheme: r,
        authority: s,
        path: o,
        query: a,
        fragment: c
      } = i;
      let l = `${r}://${s}${o}`;
      const u = `${a ? "?" + a : ""}${c ? "#" + c : ""}`,
        h = Math.max(0, 60 - l.length),
        p = Math.min(Math.max(5, h), u.length);
      p === u.length ? l += u : l += u.charAt(0) + "..." + u.substring(u.length - p + 1);
      const {
        result: g
      } = await this._dialogService.prompt({
        type: Ws.Info,
        message: k(11454, null, this._productService.nameShort),
        detail: typeof n == "string" ? n : l,
        showOverHiddenWindowInWindow: t?.fromUserGesture === !0 || void 0,
        buttons: [{
          label: k(11455, null),
          run: async () => !(await this._openValidatedGlassBrowserLink(i, t))
        }, {
          label: k(11456, null),
          run: () => (this._clipboardService.writeText(typeof n == "string" ? n : i.toString(!0)), !1)
        }, this._buildTrustButton(r, s, i)],
        cancelButton: {
          run: () => !1
        }
      });
      return g;
    }
  }
  async _openValidatedGlassBrowserLink(e, t) {
    return t?.openExternal === !0 || !this._workbenchEnvironmentService.isGlass || !ph(this._storageService, "glassOpenWebLinksInBrowser") ? !1 : this._openerService.open(e, {
      ...t,
      skipValidation: !0
    });
  }
  _buildTrustButton(e, t, n) {
    return this.useSimpleTrustAction ? {
      label: k(11457, null),
      run: () => (v3h(this._storageService, `${e}://${t}`), !0)
    } : {
      label: k(11458, null),
      run: async () => {
        const {
            trustedDomains: i
          } = this._instantiationService.invokeFunction(jir),
          r = `${e}://${t}`,
          s = await AD_(i, r, n, this._quickInputService, this._storageService, this._editorService, this._telemetryService);
        return !!(s.indexOf("*") !== -1 || H5p(n, s));
      }
    };
  }
};
UAa = re([C(0, zs), C(1, _n), C(2, Mc), C(3, Ko), C(4, Vs), C(5, hn), C(6, Fu), C(7, jh), C(8, wt), C(9, qt), C(10, oE), C(11, BQo), C(12, nr)], UAa), Uu(), _h(), Ux(), Mn();
var a1k = class extends vt {
  constructor() {
    super({
      id: "workbench.action.url.openUrl",
      title: De(11461, "Open URL"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Vs),
      n = e.get(Hoe);
    return t.input({
      prompt: k(11459, null)
    }).then(i => {
      if (i) {
        const r = Ae.parse(i);
        n.open(r, {
          originalUrl: i
        });
      }
    });
  }
};
Ye(a1k), xi.registerCommand(qir), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: qir.id,
    title: qir.description.description
  }
}), yn.as(Mu.Workbench).registerWorkbenchContribution(UAa, 3, {
  disableInGlass: !0
}), ls(pQn.ID, pQn, ds.BlockRestore), ls(hQn.ID, hQn, ds.BlockRestore);
var c1k = yn.as(gu.Configuration);
c1k.registerConfiguration({
  ...lz,
  properties: {
    "workbench.trustedDomains.promptInTrustedWorkspace": {
      scope: 1,
      type: "boolean",
      default: !1,
      description: k(11460, null)
    }
  }
}), un(BQo, UQo, 1), I(), we(), ut(), ni(), wm(), Mn(), pr(), W0(), ms(), Nc(), Gc(), I(), Hr(), wd(), ut(), ni(), dn(), Uu(), $i();
var Oxr = he.and(he.equals("activeEditor", oWe.ID), mn.focus.toNegated()),
  $Aa = class g7a extends vt {
    constructor() {
      super({
        id: g7a.ID,
        title: g7a.LABEL,
        keybinding: {
          when: he.and(Oxr, XFp),
          primary: Me.CtrlCmd | ve.KeyF,
          weight: 100
        }
      });
    }
    run(t) {
      Fxr(t)?.showFind();
    }
  };
$Aa.ID = "editor.action.webvieweditor.showFind", $Aa.LABEL = k(11604, null);
var l1k = $Aa,
  HAa = class f7a extends vt {
    constructor() {
      super({
        id: f7a.ID,
        title: f7a.LABEL,
        keybinding: {
          when: he.and(Oxr, YFp),
          primary: ve.Escape,
          weight: 100
        }
      });
    }
    run(t) {
      Fxr(t)?.hideFind();
    }
  };
HAa.ID = "editor.action.webvieweditor.hideFind", HAa.LABEL = k(11605, null);
var u1k = HAa,
  WAa = class v7a extends vt {
    constructor() {
      super({
        id: v7a.ID,
        title: v7a.LABEL,
        keybinding: {
          when: he.and(Oxr, hWn),
          primary: ve.Enter,
          weight: 100
        }
      });
    }
    run(t) {
      Fxr(t)?.runFindAction(!1);
    }
  };
WAa.ID = "editor.action.webvieweditor.findNext", WAa.LABEL = k(11606, null);
var d1k = WAa,
  GAa = class _7a extends vt {
    constructor() {
      super({
        id: _7a.ID,
        title: _7a.LABEL,
        keybinding: {
          when: he.and(Oxr, hWn),
          primary: Me.Shift | ve.Enter,
          weight: 100
        }
      });
    }
    run(t) {
      Fxr(t)?.runFindAction(!0);
    }
  };
GAa.ID = "editor.action.webvieweditor.findPrevious", GAa.LABEL = k(11607, null);
var h1k = GAa,
  jAa = class b7a extends vt {
    constructor() {
      super({
        id: b7a.ID,
        title: b7a.LABEL,
        category: Kn.Developer,
        menu: [{
          id: Le.CommandPalette
        }]
      });
    }
    async run(t) {
      const n = t.get(Hae);
      for (const i of n.webviews) i.reload();
    }
  };
jAa.ID = "workbench.action.webview.reloadWebviewAction", jAa.LABEL = De(11608, "Reload Webviews");
var p1k = jAa;
function Fxr(e) {
  const n = e.get(hn).activeEditor;
  return n instanceof VF ? n.webview : void 0;
}
I(), Qt(), V_(), Ar();
var asn = class {
  constructor(e) {
    this._webviewWorkbenchService = e;
  }
  canSerialize(e) {
    return this._webviewWorkbenchService.shouldPersist(e);
  }
  serialize(e) {
    if (!this.canSerialize(e)) return;
    const t = this.toJson(e);
    try {
      return JSON.stringify(t);
    } catch {
      return;
    }
  }
  deserialize(e, t) {
    const n = this.fromJson(JSON.parse(t));
    return this._webviewWorkbenchService.openRevivedWebview({
      webviewInitInfo: {
        providedViewType: n.providedId,
        origin: n.origin,
        title: n.title,
        options: n.webviewOptions,
        contentOptions: n.contentOptions,
        extension: n.extension
      },
      viewType: n.viewType,
      title: n.title,
      iconPath: n.iconPath,
      state: n.state,
      group: n.group
    });
  }
  fromJson(e) {
    return {
      ...e,
      extension: jOm(e.extensionId, e.extensionLocation),
      iconPath: VOm(e.iconPath),
      state: m1k(e.state),
      webviewOptions: e.options,
      contentOptions: qOm(e.options)
    };
  }
  toJson(e) {
    return {
      origin: e.webview.origin,
      viewType: e.viewType,
      providedId: e.providedId,
      title: e.getName(),
      options: {
        ...e.webview.options,
        ...e.webview.contentOptions
      },
      extensionLocation: e.extension?.location,
      extensionId: e.extension?.id.value,
      state: e.webview.state,
      iconPath: e.iconPath ? Ft.isThemeIcon(e.iconPath) ? e.iconPath : {
        light: e.iconPath.light,
        dark: e.iconPath.dark
      } : void 0,
      group: e.group
    };
  }
};
asn.ID = VF.typeId, asn = re([C(0, nxt)], asn);
function jOm(e, t) {
  if (!e) return;
  const n = Bxr(t);
  if (n) return {
    id: new Bu(e),
    location: n
  };
}
function VOm(e) {
  if (!e) return;
  if (Ft.isThemeIcon(e)) return e;
  const t = Bxr(e.light),
    n = Bxr(e.dark);
  return t && n ? {
    light: t,
    dark: n
  } : void 0;
}
function Bxr(e) {
  if (e) try {
    return typeof e == "string" ? Ae.parse(e) : Ae.from(e);
  } catch {
    return;
  }
}
function m1k(e) {
  return typeof e == "string" ? e : void 0;
}
function MDC(e) {
  return e;
}
function qOm(e) {
  return {
    ...e,
    forwardUntrustedKeypressEvents: e.forwardUntrustedKeypressEvents ?? !0,
    localResourceRoots: e.localResourceRoots?.map(t => Bxr(t))
  };
}
$i(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(oWe, oWe.ID, k(11610, null)), [new uc(VF)]);
var mQn = class extends Ee {
  constructor(e, t) {
    super(), this.editorGroupService = t, this._register(e.onWillOpenEditor(n => {
      const i = t.getGroup(n.groupId);
      i && this.onEditorOpening(n.editor, i);
    }));
  }
  onEditorOpening(e, t) {
    if (!(e instanceof VF) || e.typeId !== VF.typeId || t.contains(e)) return;
    let n;
    const i = this.editorGroupService.groups;
    for (const r of i) if (r.contains(e)) {
      n = r;
      break;
    }
    n && n.closeEditor(e);
  }
};