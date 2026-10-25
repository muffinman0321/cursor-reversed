var ena = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._parentEditor = e, this.owner = t, this.parentResourceUri = n, this.container = i, this._options = r, this._commentThread = s, this._pendingEdits = o, this._scopedInstatiationService = a, this._parentCommentThreadWidget = c, this.commentService = l, this.openerService = u, this.languageService = h, this._commentElements = [], this._focusedComment = void 0, this._onDidResize = this._register(new be()), this.onDidResize = this._onDidResize.event, this._commentDisposable = new fo(), this._register(Yt(i, On.FOCUS_IN, p => {
      this.commentService.setActiveEditingCommentThread(this._commentThread);
    })), this._markdownRenderer = new b2(this._options, this.languageService, this.openerService);
  }
  get length() {
    return this._commentThread.comments ? this._commentThread.comments.length : 0;
  }
  get activeComment() {
    return this._commentElements.filter(e => e.isEditing)[0];
  }
  focus(e) {
    if (e !== void 0) {
      const t = this._commentElements.find(n => n.comment.uniqueIdInThread === e);
      if (t) {
        t.focus();
        return;
      }
    }
    this._commentsElement.focus();
  }
  hasCommentsInEditMode() {
    return this._commentElements.some(e => e.isEditing);
  }
  ensureFocusIntoNewEditingComment() {
    this._commentElements.length === 1 && this._commentElements[0].isEditing && this._commentElements[0].setFocus(!0);
  }
  async display() {
    if (this._commentsElement = Ze(this.container, ze("div.comments-container")), this._commentsElement.setAttribute("role", "presentation"), this._commentsElement.tabIndex = 0, this._updateAriaLabel(), this._register(Yt(this._commentsElement, On.KEY_DOWN, e => {
      const t = new Cu(e);
      if ((t.equals(ve.UpArrow) || t.equals(ve.DownArrow)) && (!this._focusedComment || !this._commentElements[this._focusedComment].isEditing)) {
        const n = i => {
          if (this._focusedComment === void 0 && i >= 0) return 0;
          if (this._focusedComment === void 0 && i < 0) return this._commentElements.length - 1;
          const r = this._focusedComment + i;
          return Math.min(Math.max(0, r), this._commentElements.length - 1);
        };
        this._setFocusedComment(t.equals(ve.UpArrow) ? n(-1) : n(1));
      }
    })), this._commentDisposable.clearAndDisposeAll(), this._commentElements = [], this._commentThread.comments) for (const e of this._commentThread.comments) {
      const t = this.createNewCommentNode(e);
      this._commentElements.push(t), this._commentsElement.appendChild(t.domNode), e.mode === PBt.Editing && (await t.switchToEditMode());
    }
    this._register(EU.observe(this.container, this._store, {
      attributes: !0,
      childList: !0,
      characterData: !0,
      subtree: !0
    })(() => this._refresh()));
  }
  _refresh() {
    const e = wV(this.container);
    this._onDidResize.fire(e);
  }
  getDimensions() {
    return wV(this.container);
  }
  layout(e) {
    this._commentElements.forEach(t => {
      t.layout(e);
    });
  }
  getPendingEdits() {
    const e = {};
    return this._commentElements.forEach(t => {
      if (t.isEditing) {
        const n = t.getPendingEdit();
        n && (e[t.comment.uniqueIdInThread] = n);
      }
    }), e;
  }
  getCommentCoords(e) {
    const t = this._commentElements.filter(n => n.comment.uniqueIdInThread === e);
    if (t && t.length) {
      const n = Nk(this._commentElements[0].domNode),
        i = Nk(t[0].domNode);
      return {
        thread: n,
        comment: i
      };
    }
  }
  async updateCommentThread(e, t) {
    const n = this._commentElements.length,
      i = e.comments ? e.comments.length : 0,
      r = [],
      s = [];
    for (let u = 0; u < n; u++) {
      const h = this._commentElements[u].comment,
        p = e.comments ? e.comments.filter(g => g.uniqueIdInThread === h.uniqueIdInThread) : [];
      p.length ? this._commentElements[u].update(p[0]) : (s.push(u), r.push(this._commentElements[u]));
    }
    for (let u = r.length - 1; u >= 0; u--) {
      const h = r[u];
      this._commentDisposable.deleteAndDispose(h), this._commentElements.splice(s[u], 1), h.domNode.remove();
    }
    let o = null;
    const a = [],
      c = [],
      l = [];
    for (let u = i - 1; u >= 0; u--) {
      const h = e.comments[u],
        p = this._commentElements.filter(g => g.comment.uniqueIdInThread === h.uniqueIdInThread);
      if (p.length) o = p[0].domNode, a.unshift(p[0]);else {
        const g = this.createNewCommentNode(h);
        a.unshift(g), o ? (this._commentsElement.insertBefore(g.domNode, o), o = g.domNode) : (this._commentsElement.appendChild(g.domNode), o = g.domNode), h.mode === PBt.Editing && (l.push(g.switchToEditMode()), c.push(g));
      }
    }
    if (this._commentThread = e, this._commentElements = a, await Promise.all(l), c.length) {
      const u = this._commentElements.indexOf(c[c.length - 1]);
      this._focusedComment = u;
    }
    this._updateAriaLabel(), t || this._setFocusedComment(this._focusedComment);
  }
  _updateAriaLabel() {
    this._commentThread.isDocumentCommentThread() ? this._commentThread.range ? this._commentsElement.ariaLabel = k(5213, null, this._commentThread.comments?.length, this._commentThread.range.startLineNumber, this._commentThread.range.endLineNumber, this._commentThread.label) : this._commentsElement.ariaLabel = k(5214, null, this._commentThread.comments?.length, this._commentThread.label) : this._commentsElement.ariaLabel = k(5215, null, this._commentThread.comments?.length, this._commentThread.label);
  }
  _setFocusedComment(e) {
    this._focusedComment !== void 0 && this._commentElements[this._focusedComment]?.setFocus(!1), this._commentElements.length === 0 || e === void 0 ? this._focusedComment = void 0 : (this._focusedComment = Math.min(e, this._commentElements.length - 1), this._commentElements[this._focusedComment].setFocus(!0));
  }
  createNewCommentNode(e) {
    const t = this._scopedInstatiationService.createInstance(Jta, this._parentEditor, this._commentThread, e, this._pendingEdits ? this._pendingEdits[e.uniqueIdInThread] : void 0, this.owner, this.parentResourceUri, this._parentCommentThreadWidget, this._markdownRenderer),
      n = new We();
    return n.add(t.onDidClick(i => this._setFocusedComment(this._commentElements.findIndex(r => r.comment.uniqueIdInThread === i.comment.uniqueIdInThread)))), n.add(t), this._commentDisposable.set(t, n), t;
  }
  dispose() {
    super.dispose(), this._commentDisposable.dispose();
  }
};
ena = re([C(9, yQ), C(10, zs), C(11, gc)], ena), I(), Jt(), tg(), zo(), Si(), we(), Ls(), ut(), mm(), dn(), nt(), hh(), Ar(), ka(), UF(), ow();
var TAy = Fi("review-comment-collapse", Oe.chevronUp, k(5216, null)),
  oGp = "expand-review-action " + Ft.asClassName(TAy),
  EAy = "expand-review-action " + Ft.asClassName(Oe.trashcan);
function tna(e) {
  return !!e && e.length > 0;
}
var nna = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._delegate = t, this._commentMenus = n, this._commentThread = i, this._contextKeyService = r, this._instantiationService = s, this._contextMenuService = o, this._headElement = ze(".head"), e.appendChild(this._headElement), this._register(en(() => this._headElement.remove())), this._fillHead();
  }
  _fillHead() {
    const e = Ze(this._headElement, ze(".review-title"));
    this._headingLabel = Ze(e, ze("span.filename")), this.createThreadLabel();
    const t = Ze(this._headElement, ze(".review-actions"));
    this._actionbarWidget = new pm(t, {
      actionViewItemProvider: ED.bind(void 0, this._instantiationService)
    }), this._register(this._actionbarWidget);
    const n = tna(this._commentThread.comments) ? oGp : EAy;
    if (this._collapseAction = new dr("workbench.action.hideComment", k(5217, null), n, !0, () => this._delegate.collapse()), !tna(this._commentThread.comments)) {
      const r = this._register(new on());
      r.value = this._commentThread.onDidChangeComments(() => {
        tna(this._commentThread.comments) && (this._collapseAction.class = oGp, r.clear());
      });
    }
    const i = this._commentMenus.getCommentThreadTitleActions(this._contextKeyService);
    this._register(i), this.setActionBarActions(i), this._register(i), this._register(i.onDidChange(r => {
      this.setActionBarActions(i);
    })), this._register(Yt(this._headElement, On.CONTEXT_MENU, r => this.onContextMenu(r))), this._actionbarWidget.context = this._commentThread;
  }
  setActionBarActions(e) {
    const t = e.getActions({
      shouldForwardArgs: !0
    }).reduce((n, [, i]) => [...n, ...i], []);
    this._actionbarWidget.clear(), this._actionbarWidget.push([...t, this._collapseAction], {
      label: !1,
      icon: !0
    });
  }
  updateCommentThread(e) {
    this._commentThread = e, this._actionbarWidget.context = this._commentThread, this.createThreadLabel();
  }
  createThreadLabel() {
    let e;
    e = this._commentThread.label, e === void 0 && (this._commentThread.comments && this._commentThread.comments.length || (e = k(5218, null))), e && (this._headingLabel.textContent = uY(e), this._headingLabel.setAttribute("aria-label", e));
  }
  updateHeight(e) {
    this._headElement.style.height = `${e}px`, this._headElement.style.lineHeight = this._headElement.style.height;
  }
  onContextMenu(e) {
    const t = this._commentMenus.getCommentThreadTitleContextActions(this._contextKeyService);
    if (!t.length) return;
    const n = new sb(Ii(this._headElement), e);
    this._contextMenuActionRunner || (this._contextMenuActionRunner = this._register(new fA())), this._contextMenuService.showContextMenu({
      getAnchor: () => n,
      getActions: () => t,
      actionRunner: this._contextMenuActionRunner,
      getActionsContext: () => ({
        commentControlHandle: this._commentThread.controllerHandle,
        commentThreadHandle: this._commentThread.commentThreadHandle,
        $mid: G0.CommentThread
      })
    });
  }
};
nna = re([C(4, Tn), C(5, wt), C(6, Jo)], nna), I(), Jt(), we(), UF(), ao(), ka();
var ina = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._commentThread = t, this._contextKeyService = n, this._commentMenus = i, this._actionRunDelegate = r, this._keybindingService = s, this._contextMenuService = o, this._container = Ze(e, ze(".comment-additional-actions")), Ze(this._container, ze(".section-separator")), this._buttonBar = Ze(this._container, ze(".button-bar")), this._createAdditionalActions(this._buttonBar);
  }
  _showMenu() {
    this._container?.classList.remove("hidden");
  }
  _hideMenu() {
    this._container?.classList.add("hidden");
  }
  _enableDisableMenu(e) {
    const t = e.getActions({
      shouldForwardArgs: !0
    });
    for (const n of t) {
      const [, i] = n;
      for (const r of i) {
        if (r.enabled) {
          this._showMenu();
          return;
        }
        for (const s of r.actions ?? []) if (s.enabled) {
          this._showMenu();
          return;
        }
      }
    }
    this._hideMenu();
  }
  _createAdditionalActions(e) {
    const t = this._commentMenus.getCommentThreadAdditionalActions(this._contextKeyService);
    this._register(t), this._register(t.onDidChange(() => {
      this._commentFormActions.setActions(t, !0), this._enableDisableMenu(t);
    })), this._commentFormActions = new FGn(this._keybindingService, this._contextKeyService, this._contextMenuService, e, async n => {
      this._actionRunDelegate?.(), n.run({
        thread: this._commentThread,
        $mid: G0.CommentThreadInstance
      });
    }, 4, !0), this._register(this._commentFormActions), this._commentFormActions.setActions(t, !0), this._enableDisableMenu(t);
  }
};
ina = re([C(5, Yr), C(6, Jo)], ina), oc(), My(), rr(), I(), Vp(), UU(), ut(), oc();
var rna = Nt("commentsView.resolvedIcon", {
    dark: Nss,
    light: Nss,
    hcDark: hc,
    hcLight: hc
  }, k(5087, null)),
  sna = Nt("commentsView.unresolvedIcon", {
    dark: sBt,
    light: sBt,
    hcDark: hc,
    hcLight: hc
  }, k(5088, null));
Nt("editorCommentsWidget.replyInputBackground", DXe, k(5089, null));
var IAy = Nt("editorCommentsWidget.resolvedBorder", {
    dark: rna,
    light: rna,
    hcDark: hc,
    hcLight: hc
  }, k(5090, null)),
  ona = Nt("editorCommentsWidget.unresolvedBorder", {
    dark: sna,
    light: sna,
    hcDark: hc,
    hcLight: hc
  }, k(5091, null)),
  g_C = Nt("editorCommentsWidget.rangeBackground", pa(ona, .1), k(5092, null)),
  f_C = Nt("editorCommentsWidget.rangeActiveBackground", pa(ona, .1), k(5093, null)),
  xAy = new Map([[qW.Unresolved, ona], [qW.Resolved, IAy]]),
  AAy = new Map([[qW.Unresolved, sna], [qW.Resolved, rna]]),
  aGp = "--comment-thread-state-color",
  cGp = "--comment-view-thread-state-color",
  lGp = "--comment-thread-state-background-color";
function uGp(e, t, n) {
  const i = e !== void 0 ? n.get(e) : void 0;
  return i !== void 0 ? t.getColor(i) : void 0;
}
function RAy(e, t) {
  return uGp(e, t, xAy);
}
function MAy(e, t) {
  return uGp(e, t, AAy);
}
I(), Hr(), dn(), ob(), Em(), we(), ms(), Xn(), Sn();
function DAy(e, t, n) {
  const i = new Set();
  return T_(...e.map((r, s) => T_(r.onDidFocus(() => {
    n?.(s, "focus"), i.size || t(!0), i.add(s);
  }), r.onDidBlur(() => {
    n?.(s, "blur"), i.delete(s), i.size || t(!1);
  }))));
}
var ana = new Mt("navigableContainerFocused", !1),
  bOe = class {
    constructor(e, t, n) {
      this.logService = t, this.configurationService = n, this.containers = new Set(), this.focused = ana.bindTo(e), bOe.INSTANCE = this;
    }
    dispose() {
      this.containers.clear(), this.focused.reset(), bOe.INSTANCE = void 0;
    }
    get debugEnabled() {
      return this.configurationService.getValue("workbench.navigibleContainer.enableDebug");
    }
    log(e, ...t) {
      this.debugEnabled && this.logService.debug(e, ...t);
    }
    static register(e) {
      const t = this.INSTANCE;
      return t ? (t.containers.add(e), t.log("NavigableContainerManager.register", e.name), T_(DAy(e.focusNotifiers, n => {
        n ? (t.log("NavigableContainerManager.focus", e.name), t.focused.set(!0), t.lastContainer = e) : (t.log("NavigableContainerManager.blur", e.name, t.lastContainer?.name), t.lastContainer === e && (t.focused.set(!1), t.lastContainer = void 0));
      }, (n, i) => {
        t.log("NavigableContainerManager.partFocusChange", e.name, n, i);
      }), en(() => {
        t.containers.delete(e), t.log("NavigableContainerManager.unregister", e.name, t.lastContainer?.name), t.lastContainer === e && (t.focused.set(!1), t.lastContainer = void 0);
      }))) : Ee.None;
    }
    static getActive() {
      return this.INSTANCE?.lastContainer;
    }
  };
bOe.ID = "workbench.contrib.navigableContainerManager", bOe = re([C(0, Tn), C(1, Gn), C(2, qt)], bOe);
function Hot(e) {
  return bOe.register(e);
}
ls(bOe.ID, bOe, ds.BlockStartup), rs.registerCommandAndKeybindingRule({
  id: "widgetNavigation.focusPrevious",
  weight: 200,
  when: he.and(ana, he.or(QC?.negate(), Aps)),
  primary: Me.CtrlCmd | ve.UpArrow,
  handler: () => {
    bOe.getActive()?.focusPreviousWidget();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "widgetNavigation.focusNext",
  weight: 200,
  when: he.and(ana, he.or(QC?.negate(), Rps)),
  primary: Me.CtrlCmd | ve.DownArrow,
  handler: () => {
    bOe.getActive()?.focusNextWidget();
  }
}), Sn(), ut(), ao(), Dv();
var ayr = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(), this.container = e, this._parentEditor = t, this._owner = n, this._parentResourceUri = i, this._contextKeyService = r, this._scopedInstantiationService = s, this._commentThread = o, this._pendingComment = a, this._pendingEdits = c, this._markdownOptions = l, this._commentOptions = u, this._containerDelegate = h, this.commentService = p, this.configurationService = g, this._keybindingService = f, this._commentThreadDisposables = this._register(new on()), this._onDidResize = this._register(new be()), this.onDidResize = this._onDidResize.event, this._threadIsEmpty = zI.commentThreadIsEmpty.bindTo(this._contextKeyService), this._threadIsEmpty.set(!o.comments || !o.comments.length), this._focusedContextKey = zI.commentFocused.bindTo(this._contextKeyService), this._commentMenus = this.commentService.getCommentMenus(this._owner), this._register(this._header = this._scopedInstantiationService.createInstance(nna, e, {
      collapse: this._containerDelegate.collapse.bind(this)
    }, this._commentMenus, this._commentThread)), this._header.updateCommentThread(this._commentThread);
    const v = ze(".body");
    e.appendChild(v), this._register(en(() => v.remove()));
    const b = this._register(uw(v));
    this._register(Hot({
      name: "commentThreadWidget",
      focusNotifiers: [b],
      focusNextWidget: () => {
        this._commentReply?.isCommentEditorFocused() || this._commentReply?.expandReplyAreaAndFocusCommentEditor();
      },
      focusPreviousWidget: () => {
        this._commentReply?.isCommentEditorFocused() && this._commentThread.comments?.length && this._body.focus();
      }
    })), this._register(b.onDidFocus(() => this._focusedContextKey.set(!0))), this._register(b.onDidBlur(() => this._focusedContextKey.reset())), this._register(this.configurationService.onDidChangeConfiguration(E => {
      E.affectsConfiguration("accessibility.verbosity.comments") && this._setAriaLabel();
    })), this._body = this._scopedInstantiationService.createInstance(ena, this._parentEditor, this._owner, this._parentResourceUri, v, this._markdownOptions, this._commentThread, this._pendingEdits, this._scopedInstantiationService, this), this._register(this._body), this._setAriaLabel(), this._styleElement = pS(this.container), this._commentThreadContextValue = zI.commentThreadContext.bindTo(this._contextKeyService), this._commentThreadContextValue.set(o.contextValue);
    const y = zI.commentControllerContext.bindTo(this._contextKeyService),
      w = this.commentService.getCommentController(this._owner);
    w?.contextValue && y.set(w.contextValue), this.currentThreadListeners();
  }
  get commentThread() {
    return this._commentThread;
  }
  get hasUnsubmittedComments() {
    return !!this._commentReply?.commentEditor.getValue() || this._body.hasCommentsInEditMode();
  }
  _setAriaLabel() {
    let e = k(5219, null),
      t;
    const n = this.configurationService.getValue("accessibility.verbosity.comments");
    n && (t = this._keybindingService.lookupKeybinding("editor.action.accessibilityHelp", this._contextKeyService)?.getLabel() ?? void 0), t ? e = k(5220, null, e, t) : n && (e = k(5221, null, e)), this._body.container.ariaLabel = e;
  }
  updateCurrentThread(e, t) {
    e || t ? this.commentService.setCurrentCommentThread(this.commentThread) : this.commentService.setCurrentCommentThread(void 0);
  }
  currentThreadListeners() {
    let e = !1,
      t = !1;
    this._register(Yt(this.container, On.MOUSE_ENTER, n => {
      n.toElement === this.container && (e = !0, this.updateCurrentThread(e, t));
    }, !0)), this._register(Yt(this.container, On.MOUSE_LEAVE, n => {
      n.fromElement === this.container && (e = !1, this.updateCurrentThread(e, t));
    }, !0)), this._register(Yt(this.container, On.FOCUS_IN, () => {
      t = !0, this.updateCurrentThread(e, t);
    }, !0)), this._register(Yt(this.container, On.FOCUS_OUT, () => {
      t = !1, this.updateCurrentThread(e, t);
    }, !0));
  }
  async updateCommentThread(e) {
    const t = this._commentThread.collapsibleState === PU.Expanded && this._commentThreadState === qW.Unresolved && e.state === qW.Resolved;
    this._commentThreadState = e.state, this._commentThread = e, this._commentThreadDisposables.clear(), this._bindCommentThreadListeners(), await this._body.updateCommentThread(e, this._commentReply?.isCommentEditorFocused() ?? !1), this._threadIsEmpty.set(!this._body.length), this._header.updateCommentThread(e), this._commentReply?.updateCommentThread(e), this._commentThread.contextValue ? this._commentThreadContextValue.set(this._commentThread.contextValue) : this._commentThreadContextValue.reset(), t && this.configurationService.getValue(NGn).collapseOnResolve && this.collapse();
  }
  async display(e, t) {
    const n = Math.max(23, Math.ceil(e * 1.2));
    this._header.updateHeight(n), await this._body.display(), this._commentThread.canReply && this._createCommentForm(t), this._createAdditionalActions(), this._register(this._body.onDidResize(i => {
      this._refresh(i);
    })), this._commentThread.canReply && this._commentReply && this._commentReply.focusIfNeeded(), this._bindCommentThreadListeners();
  }
  _refresh(e) {
    this._body.layout(), this._onDidResize.fire(e);
  }
  dispose() {
    super.dispose(), this.updateCurrentThread(!1, !1);
  }
  _bindCommentThreadListeners() {
    const e = new We();
    this._commentThreadDisposables.value = e, e.add(this._commentThread.onDidChangeCanReply(() => {
      this._commentReply ? this._commentReply.updateCanReply() : this._commentThread.canReply && this._createCommentForm(!1);
    })), e.add(this._commentThread.onDidChangeComments(async t => {
      await this.updateCommentThread(this._commentThread);
    })), e.add(this._commentThread.onDidChangeLabel(t => {
      this._header.createThreadLabel();
    }));
  }
  _createCommentForm(e) {
    this._commentReply = this._scopedInstantiationService.createInstance(Kta, this._owner, this._body.container, this._parentEditor, this._commentThread, this._scopedInstantiationService, this._contextKeyService, this._commentMenus, this._commentOptions, this._pendingComment, this, e, this._containerDelegate.actionRunner), this._register(this._commentReply);
  }
  _createAdditionalActions() {
    this._additionalActions = this._scopedInstantiationService.createInstance(ina, this._body.container, this._commentThread, this._contextKeyService, this._commentMenus, this._containerDelegate.actionRunner), this._register(this._additionalActions);
  }
  getCommentCoords(e) {
    return this._body.getCommentCoords(e);
  }
  getPendingEdits() {
    return this._body.getPendingEdits();
  }
  getPendingComment() {
    if (this._commentReply) return this._commentReply.getPendingComment();
  }
  setPendingComment(e) {
    this._pendingComment = e, this._commentReply?.setPendingComment(e);
  }
  getDimensions() {
    return this._body.getDimensions();
  }
  layout(e) {
    this._body.layout(e), e !== void 0 && this._commentReply?.layout(e);
  }
  ensureFocusIntoNewEditingComment() {
    this._body.ensureFocusIntoNewEditingComment();
  }
  focusCommentEditor() {
    this._commentReply?.expandReplyAreaAndFocusCommentEditor();
  }
  focus(e) {
    this._body.focus(e);
  }
  async submitComment() {
    const e = this._body.activeComment;
    if (e) return e.submitComment();
    if ((this._commentReply?.getPendingComment()?.body.length ?? 0) > 0) return this._commentReply?.submitComment();
  }
  async collapse() {
    (await this._containerDelegate.collapse()) && _t.isIRange(this.commentThread.range) && Wp(this._parentEditor) && this._parentEditor.setSelection(this.commentThread.range);
  }
  applyTheme(e, t) {
    const n = [];
    n.push(`.monaco-editor .review-widget > .body { border-top: 1px solid var(${aGp}) }`), n.push(`.monaco-editor .review-widget > .head { background-color: var(${lGp}) }`);
    const i = e.getColor(ise);
    i && n.push(`.review-widget .body .comment-body a { color: ${i} }`);
    const r = e.getColor(Fss);
    r && n.push(`.review-widget .body .comment-body a:hover, a:active { color: ${r} }`);
    const s = e.getColor(cN);
    s && (n.push(`.review-widget .body .comment-body a:focus { outline: 1px solid ${s}; }`), n.push(`.review-widget .body .monaco-editor.focused { outline: 1px solid ${s}; }`));
    const o = e.getColor(FWc);
    o && n.push(`.review-widget .body .review-comment blockquote { background: ${o}; }`);
    const a = e.getColor(BWc);
    a && n.push(`.review-widget .body .review-comment blockquote { border-color: ${a}; }`);
    const c = e.getColor(Az);
    c && n.push(`.review-widget .body .review-comment .review-comment-contents .comment-reactions .action-item a.action-label { border-color: ${c}; }`);
    const l = e.getColor(hc);
    l && (n.push(`.review-widget .body .comment-form .review-thread-reply-button { outline-color: ${l}; }`), n.push(`.review-widget .body .monaco-editor { outline: 1px solid ${l}; }`));
    const u = e.getColor(Qss);
    u && n.push(`.review-widget .validation-error { border: 1px solid ${u}; }`);
    const h = e.getColor(Xss);
    h && n.push(`.review-widget .validation-error { background: ${h}; }`);
    const p = e.getColor(Zss);
    p && n.push(`.review-widget .body .comment-form .validation-error { color: ${p}; }`);
    const g = "--comment-thread-editor-font-family",
      f = "--comment-thread-editor-font-size",
      v = "--comment-thread-editor-font-weight";
    this.container?.style.setProperty(g, t.fontFamily), this.container?.style.setProperty(f, `${t.fontSize}px`), this.container?.style.setProperty(v, t.fontWeight), n.push(`.review-widget .body code {
			font-family: var(${g});
			font-weight: var(${v});
		}`), this._styleElement.textContent = n.join(`
`), this._commentReply?.setCommentEditorDecorations();
  }
};
ayr = re([C(12, yQ), C(13, qt), C(14, Yr)], ayr), UU(), Sn(), jft(), Zp(), ut(), jc();
function dGp(e, t) {
  return RAy(e, t) ?? t.getColor(f0e);
}
var Bxt = (e => (e[e.None = 0] = "None", e[e.Widget = 1] = "Widget", e[e.Editor = 2] = "Editor", e))(Bxt || {});
function PAy(e) {
  const t = e.target.range;
  if (!t || !e.event.leftButton || e.target.type !== 4) return null;
  const n = e.target.detail;
  return n.offsetX - n.glyphMarginWidth - n.lineNumbersWidth - n.glyphMarginLeft > 20 ? null : {
    lineNumber: t.startLineNumber
  };
}
function LAy(e, t) {
  if (!e) return null;
  const {
    lineNumber: n
  } = e;
  return t.target.range ? n : null;
}