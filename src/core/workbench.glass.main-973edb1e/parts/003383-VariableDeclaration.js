var K3e = class extends eRe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
    super(l), this.editorPartsView = e, this.groupsView = n, this.groupsLabel = i, this._index = r, this.instantiationService = o, this.contextKeyService = a, this.keybindingService = c, this.menuService = u, this.contextMenuService = d, this.fileDialogService = h, this.editorService = p, this.filesConfigurationService = f, this.uriIdentityService = g, this.logService = _, this.editorResolverService = b, this.hostService = y, this.dialogService = S, this.fileService = k, this.experimentService = w, this.configurationService = T, this.appLayoutService = I, this.storageService = A, this._onDidFocus = this._register(new Ze()), this.onDidFocus = this._onDidFocus.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this._onDidModelChange = this._register(new Ze()), this.onDidModelChange = this._onDidModelChange.event, this._onDidActiveEditorChange = this._register(new Ze()), this.onDidActiveEditorChange = this._onDidActiveEditorChange.event, this._onDidOpenEditorFail = this._register(new Ze()), this.onDidOpenEditorFail = this._onDidOpenEditorFail.event, this._onWillCloseEditor = this._register(new Ze()), this.onWillCloseEditor = this._onWillCloseEditor.event, this._onDidCloseEditor = this._register(new Ze()), this.onDidCloseEditor = this._onDidCloseEditor.event, this._onWillMoveEditor = this._register(new Ze()), this.onWillMoveEditor = this._onWillMoveEditor.event, this._onWillOpenEditor = this._register(new Ze()), this.onWillOpenEditor = this._onWillOpenEditor.event, this.suppressNextTransientClearOnFocus = !1, this.disposedEditorsWorker = this._register(new Xpn(M => this.handleDisposedEditors(M), 0)), this.mapEditorToPendingConfirmation = new Map(), this.containerToolBarMenuDisposable = this._register(new ei()), this.whenRestoredPromise = new df(), this.whenRestored = this.whenRestoredPromise.p, this._disposed = !1, this.element = wi("div"), this._onDidChange = this._register(new hY()), this.onDidChange = this._onDidChange.event, t instanceof K3e ? this.model = this._register(t.model.clone()) : Qzs(t) ? this.model = this._register(o.createInstance(tQe, t)) : this.model = this._register(o.createInstance(tQe, void 0)), this.scopedContextKeyService = this._register(this.contextKeyService.createScoped(this.element)), this.element.classList.add(...xm(["editor-group-container", this.model.isLocked ? "locked" : void 0])), this.registerContainerListeners(), this.createContainerToolbar(), this.createContainerContextMenu(), this._register(this.instantiationService.createInstance(NUn, this.element)), this._register(this.instantiationService.createInstance(Zjc, this.element, this)), this.progressBar = this._register(new yXt(this.element, Rbn)), this.progressBar.hide(), this.scopedInstantiationService = this._register(this.instantiationService.createChild(new EW([Dr, this.scopedContextKeyService], [Jte, this._register(new AIl(this.progressBar, this))]))), this.resourceContext = this._register(this.scopedInstantiationService.createInstance(Ih)), this.handleGroupContextKeys(), this.titleContainer = wi(".title"), this.element.appendChild(this.titleContainer), this.titleControl = this._register(this.scopedInstantiationService.createInstance(b$c, this.titleContainer, this.editorPartsView, this.groupsView, this, this.model)), this.editorContainer = wi(".editor-container"), this.element.appendChild(this.editorContainer), this.editorPane = this._register(this.scopedInstantiationService.createInstance(e$c, this.element, this.editorContainer, this)), this._onDidChange.input = this.editorPane.onDidChangeSizeConstraints, this.doTrackFocus(), this.updateTitleContainer(), this.updateContainer(), this.updateStyles(), (this.restoreEditors(t, s) ?? Promise.resolve()).finally(() => {
      this.whenRestoredPromise.complete();
    }), this.registerListeners();
  }
  static createNew(t, e, n, i, r, s) {
    return r.createInstance(K3e, null, t, e, n, i, s);
  }
  static createFromSerialized(t, e, n, i, r, s, o) {
    return s.createInstance(K3e, t, e, n, i, r, o);
  }
  static createCopy(t, e, n, i, r, s, o) {
    return s.createInstance(K3e, t, e, n, i, r, o);
  }
  handleGroupContextKeys() {
    const t = this.editorPartsView.bind(KPn, this),
      e = this.editorPartsView.bind(xgs, this),
      n = this.editorPartsView.bind(hCl, this),
      i = this.editorPartsView.bind(YPi, this),
      r = this.editorPartsView.bind(r9e, this),
      s = this.editorPartsView.bind(fCl, this),
      o = this.editorPartsView.bind(kMe, this),
      a = QYt.bindTo(this.scopedContextKeyService),
      l = gCl.bindTo(this.scopedContextKeyService),
      c = vCl.bindTo(this.scopedContextKeyService),
      u = this.editorPartsView.bind(X4, this),
      d = this.editorPartsView.bind(Lqf, this),
      h = this.editorPartsView.bind(mCl, this),
      p = this.editorPartsView.bind(pCl, this),
      f = this.editorPartsView.bind(Ags, this),
      g = this.editorPartsView.bind(Pgs, this),
      _ = this.editorPartsView.bind(FJ, this),
      b = this.editorPartsView.bind(LIt, this),
      y = this.editorPartsView.bind(NIt, this),
      S = this.editorPartsView.bind(Rgs, this),
      k = this.editorPartsView.bind(ame, this),
      w = this._register(new ei()),
      T = () => {
        w.clear(), this.scopedContextKeyService.bufferChangeEvents(() => {
          const A = this.activeEditor,
            P = this.activeEditorPane;
          if (this.resourceContext.set($m.getOriginalUri(A, {
            supportSideBySide: Mm.PRIMARY
          })), Dqf(b, A, this.editorResolverService), A ? (y.set(A.hasCapability(32)), S.set(A.resource?.scheme === Mt.reviewChanges), k.set(A.typeId === pC.ID), t.set(A.isDirty() && !A.isSaving()), w.value = A.onDidChangeDirty(() => {
            t.set(A.isDirty() && !A.isSaving());
          })) : (y.set(!1), S.set(!1), k.set(!1), t.set(!1)), P) {
            u.set(P.getId()), h.set(!P.input.hasCapability(4)), d.set(!!P.input.isReadonly());
            const M = $m.getOriginalUri(P.input, {
                supportSideBySide: Mm.PRIMARY
              }),
              N = $m.getOriginalUri(P.input, {
                supportSideBySide: Mm.SECONDARY
              });
            f.set(P.input instanceof DP && !P.input.original.isReadonly() && !!M && (this.fileService.hasProvider(M) || M.scheme === Mt.untitled) && !!N && (this.fileService.hasProvider(N) || N.scheme === Mt.untitled)), p.set(!!M && this.fileService.hasProvider(M) && !this.fileService.hasCapability(M, 2048));
            const O = P?.getId() === gMr;
            _.set(O), g.set(O);
          } else u.reset(), h.reset(), d.reset(), f.reset(), p.reset();
        });
      },
      I = A => {
        switch (A.kind) {
          case 3:
            o.set(this.isLocked);
            break;
          case 8:
            n.set(this.model.isFirst(this.model.activeEditor)), i.set(this.model.isLast(this.model.activeEditor)), e.set(this.model.activeEditor ? this.model.isPinned(this.model.activeEditor) : !1), r.set(this.model.activeEditor ? this.model.isSticky(this.model.activeEditor) : !1);
            break;
          case 6:
            e.set(this.model.activeEditor ? this.model.isPinned(this.model.activeEditor) : !1), r.set(this.model.activeEditor ? this.model.isSticky(this.model.activeEditor) : !1);
          case 5:
          case 7:
            n.set(this.model.isFirst(this.model.activeEditor)), i.set(this.model.isLast(this.model.activeEditor));
            break;
          case 11:
            A.editor && A.editor === this.model.activeEditor && e.set(this.model.isPinned(this.model.activeEditor));
            break;
          case 13:
            A.editor && A.editor === this.model.activeEditor && r.set(this.model.isSticky(this.model.activeEditor));
            break;
          case 4:
            a.set(this.model.selectedEditors.length > 1), l.set(this.model.selectedEditors.length === 2), c.set(this.model.selectedEditors.every(P => P.resource && (this.fileService.hasProvider(P.resource) || P.resource.scheme === Mt.untitled)));
            break;
        }
        s.set(this.count);
      };
    this._register(this.onDidModelChange(A => I(A))), this._register(this.onDidActiveEditorChange(() => T())), T(), I({
      kind: 8
    }), I({
      kind: 3
    });
  }
  registerContainerListeners() {
    this._register(si(this.element, Mr.DBLCLICK, t => {
      this.isEmpty && Md.stop(t);
    })), this._register(si(this.element, Mr.AUXCLICK, t => {
      this.isEmpty && t.button === 1 && (Md.stop(t, !0), this.groupsView.removeGroup(this));
    }));
  }
  createContainerToolbar() {
    const t = wi(".editor-group-container-toolbar");
    this.element.appendChild(t);
    const e = this._register(new cR(t, {
        ariaLabel: D(3677, null),
        highlightToggledItems: !0
      })),
      n = this._register(this.menuService.createMenu(Nt.EmptyEditorGroup, this.scopedContextKeyService)),
      i = () => {
        this.containerToolBarMenuDisposable.value = On(() => e.clear());
        const r = znt(n.getActions({
          arg: {
            groupId: this.id
          },
          shouldForwardArgs: !0
        }), "navigation");
        for (const s of [...r.primary, ...r.secondary]) {
          const o = this.keybindingService.lookupKeybinding(s.id);
          e.push(s, {
            icon: !0,
            label: !1,
            keybinding: o?.getLabel()
          });
        }
      };
    i(), this._register(n.onDidChange(i));
  }
  createContainerContextMenu() {
    this._register(si(this.element, Mr.CONTEXT_MENU, t => this.onShowContainerContextMenu(t))), this._register(si(this.element, m1.Contextmenu, () => this.onShowContainerContextMenu()));
  }
  onShowContainerContextMenu(t) {
    if (!this.isEmpty) return;
    let e = this.element;
    t && (e = new rT(Qr(this.element), t)), this.contextMenuService.showContextMenu({
      menuId: Nt.EmptyEditorGroupContext,
      contextKeyService: this.contextKeyService,
      getAnchor: () => e,
      onHide: () => this.focus()
    });
  }
  doTrackFocus() {
    const t = this._register(U3(this.element));
    this._register(t.onDidFocus(() => {
      this.isEmpty && this._onDidFocus.fire();
    }));
    const e = n => {
      let i;
      if (Wte(n)) {
        if (n.button !== 0 || vr && n.ctrlKey) return;
        i = n.target;
      } else i = n.initialTarget;
      Bvn(i, "monaco-action-bar", this.titleContainer) || Bvn(i, "monaco-breadcrumb-item", this.titleContainer) || setTimeout(() => {
        this.focus();
      });
    };
    this._register(si(this.titleContainer, Mr.MOUSE_DOWN, n => e(n))), this._register(si(this.titleContainer, m1.Tap, n => e(n))), this._register(this.editorPane.onDidFocus(() => {
      this._onDidFocus.fire();
    }));
  }
  updateContainer() {
    this.isEmpty ? (this.tryScheduleAutoCloseEmptyGroup(), this.element.classList.add("empty"), this.element.tabIndex = 0, this.element.setAttribute("aria-label", D(3678, null, this.ariaLabel))) : (this.element.classList.remove("empty"), this.element.removeAttribute("tabIndex"), this.element.removeAttribute("aria-label")), this.updateStyles();
  }
  shouldAutoCloseEmptyGroup() {
    return !(!this.isEmpty || this.active || this.groupsView.groups.length <= 1 || !this.groupsView.partOptions.closeEmptyGroups || !this.model.hasHadEditors);
  }
  tryScheduleAutoCloseEmptyGroup() {
    return this.shouldAutoCloseEmptyGroup() ? (Promise.resolve().then(() => {
      this.disposed || !this.shouldAutoCloseEmptyGroup() || this.groupsView.removeGroup(this);
    }), !0) : !1;
  }
  updateTitleContainer() {
    this.titleContainer.classList.toggle("tabs", this.groupsView.partOptions.showTabs === "multiple"), this.titleContainer.classList.toggle("show-file-icons", this.groupsView.partOptions.showIcons);
  }
  updateComposerEditorContainer() {
    const t = this.editors.some(n => n.typeId === iF),
      e = this.element.classList.contains("has-composer-editor");
    this.element.classList.toggle("has-composer-editor", t), e !== t && this.relayout();
  }
  restoreEditors(t, e) {
    if (this.count === 0) return;
    let n;
    t instanceof K3e ? n = _Vf(t) : n = Object.create(null);
    const i = this.model.activeEditor;
    if (!i) return;
    n.pinned = this.model.isPinned(i), n.sticky = this.model.isSticky(i), n.preserveFocus = !0;
    const r = {
        preserveWindowOrder: !0,
        skipTitleUpdate: !0
      },
      s = Y0(),
      o = this.doShowEditor(i, {
        active: !0,
        isNew: !1
      }, n, r).then(() => {
        this.groupsView.activeGroup === this && s && Hte(s) && !e?.preserveFocus && this.focus();
      });
    return this.titleControl.openEditors(this.editors), this.updateComposerEditorContainer(), o;
  }
  registerListeners() {
    this._register(this.model.onDidModelChange(t => this.onDidGroupModelChange(t))), this._register(this.groupsView.onDidChangeEditorPartOptions(t => this.onDidChangeEditorPartOptions(t))), this._register(this.groupsView.onDidVisibilityChange(t => this.onDidVisibilityChange(t))), this._register(this.onDidFocus(() => this.onDidGainFocus())), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration("cursor.enable_agent_window_ide_unification_setting") && this.tryScheduleAutoCloseEmptyGroup();
    }));
  }
  onDidGroupModelChange(t) {
    switch (this._onDidModelChange.fire(t), t.kind) {
      case 3:
        this.element.classList.toggle("locked", this.isLocked);
        break;
      case 4:
        this.onDidChangeEditorSelection();
        break;
      case 5:
      case 6:
      case 7:
        this.updateComposerEditorContainer();
        break;
    }
    if (t.editor) switch (t.kind) {
      case 5:
        t7c(t) && this.onDidOpenEditor(t.editor, t.editorIndex);
        break;
      case 6:
        VkE(t) && this.handleOnDidCloseEditor(t.editor, t.editorIndex, t.context, t.sticky);
        break;
      case 15:
        this.onWillDisposeEditor(t.editor);
        break;
      case 14:
        this.onDidChangeEditorDirty(t.editor);
        break;
      case 12:
        this.onDidChangeEditorTransient(t.editor);
        break;
      case 9:
        this.onDidChangeEditorLabel(t.editor);
        break;
    }
  }
  onDidOpenEditor(t, e) {
    this.updateContainer();
  }
  handleOnDidCloseEditor(t, e, n, i) {
    this._onWillCloseEditor.fire({
      groupId: this.id,
      editor: t,
      context: n,
      index: e,
      sticky: i
    });
    const r = [t];
    t instanceof pC && r.push(t.primary, t.secondary);
    for (const s of r) this.canDispose(s) && s.dispose();
    this.updateContainer(), this._onDidCloseEditor.fire({
      groupId: this.id,
      editor: t,
      context: n,
      index: e,
      sticky: i
    });
  }
  canDispose(t) {
    for (const e of this.editorPartsView.groups) if (e instanceof K3e && e.model.contains(t, {
      strictEquals: !0,
      supportSideBySide: Mm.ANY
    })) return !1;
    return !0;
  }
  onWillDisposeEditor(t) {
    this.disposedEditorsWorker.work(t);
  }
  handleDisposedEditors(t) {
    let e;
    const n = [];
    for (const i of t) {
      const r = this.model.findEditor(i);
      if (!r) continue;
      const s = r[0];
      s.isDisposed() && (this.model.isActive(s) ? e = s : n.push(s));
    }
    for (const i of n) this.doCloseEditor(i, !0);
    e && this.doCloseEditor(e, !0);
  }
  onDidChangeEditorPartOptions(t) {
    this.updateTitleContainer(), this.titleControl.updateOptions(t.oldPartOptions, t.newPartOptions), (t.oldPartOptions.showTabs !== t.newPartOptions.showTabs || t.oldPartOptions.tabHeight !== t.newPartOptions.tabHeight || t.oldPartOptions.showTabs === "multiple" && t.oldPartOptions.pinnedTabsOnSeparateRow !== t.newPartOptions.pinnedTabsOnSeparateRow) && (this.relayout(), this.model.activeEditor && this.titleControl.openEditors(this.model.getEditors(1))), this.updateStyles(), t.oldPartOptions.enablePreview && !t.newPartOptions.enablePreview && this.model.previewEditor && this.pinEditor(this.model.previewEditor), t.oldPartOptions.closeEmptyGroups !== t.newPartOptions.closeEmptyGroups && this.tryScheduleAutoCloseEmptyGroup();
  }
  onDidChangeEditorDirty(t) {
    this.pinEditor(t), this.titleControl.updateEditorDirty(t);
  }
  onDidChangeEditorTransient(t) {
    !this.model.isTransient(t) && !this.groupsView.partOptions.enablePreview && this.pinEditor(t);
  }
  onDidChangeEditorLabel(t) {
    this.titleControl.updateEditorLabel(t);
  }
  onDidChangeEditorSelection() {
    this.titleControl.updateEditorSelections();
  }
  onDidVisibilityChange(t) {
    this.editorPane.setVisible(t);
  }
  onDidGainFocus() {
    this.activeEditor && this.model.setTransient(this.activeEditor, !1);
  }
  get index() {
    return this._index;
  }
  get label() {
    return this.groupsLabel ? D(3679, null, this.groupsLabel, this._index + 1) : D(3680, null, this._index + 1);
  }
  get ariaLabel() {
    return this.groupsLabel ? D(3681, null, this.groupsLabel, this._index + 1) : D(3682, null, this._index + 1);
  }
  get disposed() {
    return this._disposed;
  }
  get isEmpty() {
    return this.count === 0;
  }
  get titleHeight() {
    return this.titleControl.getHeight();
  }
  get leftActionsContainer() {
    return this.titleControl.leftActionsContainer;
  }
  get layoutActionsContainer() {
    return this.titleControl.layoutActionsContainer;
  }
  notifyIndexChanged(t) {
    this._index !== t && (this._index = t, this.model.setIndex(t));
  }
  notifyLabelChanged(t) {
    this.groupsLabel !== t && (this.groupsLabel = t, this.model.setLabel(t));
  }
  setActive(t) {
    this.active = t, !t && this.activeEditor && this.selectedEditors.length > 1 && this.setSelection(this.activeEditor, []), this.element.classList.toggle("active", t), this.element.classList.toggle("inactive", !t), this.titleControl.setActive(t), this.updateStyles(), this.model.setActive(void 0), t || this.tryScheduleAutoCloseEmptyGroup();
  }
  get id() {
    return this.model.id;
  }
  get windowId() {
    return this.groupsView.windowId;
  }
  get editors() {
    return this.model.getEditors(1);
  }
  get count() {
    return this.model.count;
  }
  get stickyCount() {
    return this.model.stickyCount;
  }
  get activeEditorPane() {
    return this.editorPane ? this.editorPane.activeEditorPane ?? void 0 : void 0;
  }
  get activeEditor() {
    return this.model.activeEditor;
  }
  get selectedEditors() {
    return this.model.selectedEditors;
  }
  get previewEditor() {
    return this.model.previewEditor;
  }
  isPinned(t) {
    return this.model.isPinned(t);
  }
  isSticky(t) {
    return this.model.isSticky(t);
  }
  isSelected(t) {
    return this.model.isSelected(t);
  }
  isTransient(t) {
    return this.model.isTransient(t);
  }
  isActive(t) {
    return this.model.isActive(t);
  }
  async setSelection(t, e) {
    this.isActive(t) ? this.model.setSelection(t, e) : await this.openEditor(t, {
      activation: MZ.ACTIVATE
    }, {
      inactiveSelection: e
    });
  }
  contains(t, e) {
    return this.model.contains(t, e);
  }
  getEditors(t, e) {
    return this.model.getEditors(t, e);
  }
  findEditors(t, e) {
    const n = this.uriIdentityService.asCanonicalUri(t);
    return this.getEditors(1).filter(i => {
      if (i.resource && Xc(i.resource, n)) return !0;
      if (e?.supportSideBySide === Mm.PRIMARY || e?.supportSideBySide === Mm.ANY) {
        const r = $m.getCanonicalUri(i, {
          supportSideBySide: Mm.PRIMARY
        });
        if (r && Xc(r, n)) return !0;
      }
      if (e?.supportSideBySide === Mm.SECONDARY || e?.supportSideBySide === Mm.ANY) {
        const r = $m.getCanonicalUri(i, {
          supportSideBySide: Mm.SECONDARY
        });
        if (r && Xc(r, n)) return !0;
      }
      return !1;
    });
  }
  getEditorByIndex(t) {
    return this.model.getEditorByIndex(t);
  }
  getIndexOfEditor(t) {
    return this.model.indexOf(t);
  }
  isFirst(t) {
    return this.model.isFirst(t);
  }
  isLast(t) {
    return this.model.isLast(t);
  }
  focus() {
    this.activeEditorPane ? this.activeEditorPane.focus() : this.element.focus(), this._onDidFocus.fire();
  }
  pinEditor(t = this.activeEditor || void 0) {
    if (t && !this.model.isPinned(t)) {
      const e = this.model.pin(t);
      e && this.titleControl.pinEditor(e);
    }
  }
  stickEditor(t = this.activeEditor || void 0) {
    this.doStickEditor(t, !0);
  }
  unstickEditor(t = this.activeEditor || void 0) {
    this.doStickEditor(t, !1);
  }
  doStickEditor(t, e) {
    if (t && this.model.isSticky(t) !== e) {
      const n = this.getIndexOfEditor(t),
        i = e ? this.model.stick(t) : this.model.unstick(t);
      if (!i) return;
      const r = this.getIndexOfEditor(i);
      r !== n && this.titleControl.moveEditor(i, n, r, !0), e ? this.titleControl.stickEditor(i) : this.titleControl.unstickEditor(i);
    }
  }
  async openEditor(t, e, n) {
    return this.doOpenEditor(t, e, {
      ...n,
      supportSideBySide: Mm.BOTH
    });
  }
  async doOpenEditor(t, e, n) {
    if (!t || t.isDisposed()) return;
    this._onWillOpenEditor.fire({
      editor: t,
      groupId: this.id
    });
    const i = e?.sticky || !this.groupsView.partOptions.enablePreview && !e?.transient || t.isDirty() || (e?.pinned ?? typeof e?.index == "number") || typeof e?.index == "number" && this.model.isSticky(e.index) || t.hasCapability(512),
      r = {
        index: e ? e.index : void 0,
        pinned: i,
        sticky: e?.sticky || typeof e?.index == "number" && this.model.isSticky(e.index),
        transient: !!e?.transient,
        inactiveSelection: n?.inactiveSelection,
        active: this.count === 0 || !e || !e.inactive,
        supportSideBySide: n?.supportSideBySide
      };
    !r.active && !r.pinned && this.model.activeEditor && !this.model.isPinned(this.model.activeEditor) && (r.active = !0);
    let s = !1,
      o = !1;
    if (e?.silentOpen ? (s = !1, o = !1) : e?.activation === MZ.ACTIVATE ? s = !0 : e?.activation === MZ.RESTORE ? o = !0 : e?.activation === MZ.PRESERVE ? (s = !1, o = !1) : r.active && (s = !e || !e.preserveFocus, o = !s), typeof r.index == "number") {
      const u = this.model.indexOf(t);
      u !== -1 && u !== r.index && this.doMoveEditorInsideGroup(t, r);
    }
    const {
      editor: a,
      isNew: l
    } = this.model.openEditor(t, r);
    l && this.count === 1 && this.editorPartsView.groups.length > 1 && a.editorId && this.groupsView.partOptions.autoLockGroups?.has(a.editorId) && this.lock(!0);
    const c = this.doShowEditor(a, {
      active: !!r.active,
      isNew: l
    }, e, n);
    return s ? this.groupsView.activateGroup(this) : o && this.groupsView.restoreGroup(this), c;
  }
  doShowEditor(t, e, n, i) {
    let r;
    return e.active ? r = (async () => {
      const {
        pane: s,
        changed: o,
        cancelled: a,
        error: l
      } = await this.editorPane.openEditor(t, n, i, {
        newInGroup: e.isNew
      });
      if (!a) return o && this._onDidActiveEditorChange.fire({
        editor: t
      }), l && this._onDidOpenEditorFail.fire(t), !s && this.activeEditor === t && this.doCloseEditor(t, n?.preserveFocus, {
        fromError: !0
      }), s;
    })() : r = Promise.resolve(void 0), i?.skipTitleUpdate || this.titleControl.openEditor(t, i), r;
  }
  async openEditors(t) {
    const e = xm(t).filter(({
        editor: o
      }) => !o.isDisposed()),
      n = e.at(0);
    if (!n) return;
    const i = {
      supportSideBySide: Mm.BOTH
    };
    await this.doOpenEditor(n.editor, n.options, i);
    const r = e.slice(1),
      s = this.getIndexOfEditor(n.editor) + 1;
    return await x_.settled(r.map(({
      editor: o,
      options: a
    }, l) => this.doOpenEditor(o, {
      ...a,
      inactive: !0,
      pinned: !0,
      index: s + l
    }, {
      ...i,
      skipTitleUpdate: !0
    }))), this.titleControl.openEditors(r.map(({
      editor: o
    }) => o)), this.editorPane.activeEditorPane ?? void 0;
  }
  moveEditors(t, e) {
    const n = {
      skipTitleUpdate: this !== e
    };
    let i = !1;
    const r = new Set();
    for (const {
      editor: s,
      options: o
    } of t) this.moveEditor(s, e, o, n) ? r.add(s) : i = !0;
    return n.skipTitleUpdate && (e.titleControl.openEditors(Array.from(r)), this.titleControl.closeEditors(Array.from(r))), !i;
  }
  moveEditor(t, e, n, i) {
    return this === e ? (this.doMoveEditorInsideGroup(t, n), !0) : this.doMoveOrCopyEditorAcrossGroups(t, e, n, {
      ...i,
      keepCopy: !1
    });
  }
  doMoveEditorInsideGroup(t, e) {
    const n = e ? e.index : void 0;
    if (typeof n != "number") return;
    const i = this.model.indexOf(t),
      r = this.model.getEditorByIndex(i);
    if (r) {
      if (i !== n) {
        const s = this.model.stickyCount;
        this.model.moveEditor(r, n), this.model.pin(r), this.titleControl.moveEditor(r, i, n, s !== this.model.stickyCount), this.titleControl.pinEditor(r);
      }
      e?.sticky && this.stickEditor(r);
    }
  }
  doMoveOrCopyEditorAcrossGroups(t, e, n, i) {
    const r = i?.keepCopy;
    if (!r || t.hasCapability(8)) {
      const o = t.canMove(this.id, e.id);
      if (typeof o == "string") return this.dialogService.error(o, D(3683, null)), !1;
    }
    const s = _Vf(this, t, {
      ...n,
      pinned: !0,
      sticky: n?.sticky ?? (!r && this.model.isSticky(t))
    });
    return r || this._onWillMoveEditor.fire({
      groupId: this.id,
      editor: t,
      target: e.id
    }), e.doOpenEditor(r ? t.copy() : t, s, i), r || this.doCloseEditor(t, !0, {
      ...i,
      context: one.MOVE
    }), !0;
  }
  copyEditors(t, e) {
    const n = {
      skipTitleUpdate: this !== e
    };
    for (const {
      editor: i,
      options: r
    } of t) this.copyEditor(i, e, r, n);
    if (n.skipTitleUpdate) {
      const i = t.map(({
        editor: r
      }) => r);
      e.titleControl.openEditors(i);
    }
  }
  copyEditor(t, e, n, i) {
    this === e ? this.doMoveEditorInsideGroup(t, n) : this.doMoveOrCopyEditorAcrossGroups(t, e, n, {
      ...i,
      keepCopy: !0
    });
  }
  async closeEditor(t = this.activeEditor || void 0, e) {
    return this.doCloseEditorWithConfirmationHandling(t, e);
  }
  async doCloseEditorWithConfirmationHandling(t = this.activeEditor || void 0, e, n) {
    return !t || (await this.handleCloseConfirmation([t])) ? !1 : (this.doCloseEditor(t, e?.preserveFocus, n), !0);
  }
  doCloseEditor(t, e = this.groupsView.activeGroup !== this, n) {
    n?.skipTitleUpdate || this.titleControl.beforeCloseEditor(t), this.model.isActive(t) ? this.doCloseActiveEditor(e, n) : this.doCloseInactiveEditor(t, n), n?.skipTitleUpdate || this.titleControl.closeEditor(t);
  }
  doCloseActiveEditor(t = this.groupsView.activeGroup !== this, e) {
    const n = this.activeEditor,
      i = !t && this.shouldRestoreFocus(this.element),
      r = this.groupsView.partOptions.closeEmptyGroups;
    if (r && this.active && this.count === 1) {
      const a = this.groupsView.getGroups(1)[1];
      a && (i ? a.focus() : this.groupsView.activateGroup(a, !0));
    }
    n && this.model.closeEditor(n, e?.context);
    const s = this.model.activeEditor;
    if (s) {
      let o;
      t && this.groupsView.activeGroup !== this && (o = MZ.PRESERVE);
      const a = {
          preserveFocus: t,
          activation: o,
          ignoreError: e?.fromError
        },
        l = {
          preserveWindowOrder: !0
        };
      this.doOpenEditor(s, a, l).then(() => {
        xXd(Qr(this.element), () => {
          i && this.focus();
        });
      });
    } else n && this.editorPane.closeEditor(n), i && !r && this.focus(), this._onDidActiveEditorChange.fire({
      editor: void 0
    }), r && this.groupsView.removeGroup(this, t);
  }
  shouldRestoreFocus(t) {
    const e = Y0();
    return e === t.ownerDocument.body ? !0 : iI(e, t);
  }
  doCloseInactiveEditor(t, e) {
    this.model.closeEditor(t, e?.context);
  }
  async handleCloseConfirmation(t, e = !1) {
    if (!t.length) return !1;
    const n = t.shift();
    let i = this.mapEditorToPendingConfirmation.get(n);
    i || (e ? (n.revert(this.id), i = Promise.resolve(!1)) : (i = this.doHandleCloseConfirmation(n), this.mapEditorToPendingConfirmation.set(n, i)));
    let r;
    try {
      r = await i;
    } finally {
      this.mapEditorToPendingConfirmation.delete(n);
    }
    return r || this.handleCloseConfirmation(t);
  }
  async doHandleCloseConfirmation(t, e, n = !1) {
    if (!this.shouldConfirmClose(t) || t instanceof pC && this.model.contains(t.primary) || this.editorPartsView.groups.some(o => {
      if (o === this) return !1;
      const a = o;
      return !!(a.contains(t, {
        supportSideBySide: Mm.BOTH
      }) || t instanceof pC && a.contains(t.primary));
    })) return !1;
    let i = 2,
      r = 1,
      s = !1;
    if (!t.hasCapability(4) && !e?.skipAutoSave && !t.closeHandler && (this.filesConfigurationService.getAutoSaveMode(t).mode === 3 ? (s = !0, i = 0, r = 3) : vw && (La || n_) && this.filesConfigurationService.getAutoSaveMode(t).mode === 4 && (s = !0, i = 0, r = 4)), !s) if ((!this.activeEditor || !this.activeEditor.matches(t)) && (await this.doOpenEditor(t)), await this.hostService.focus(Qr(this.element)), typeof t.closeHandler?.confirm == "function") i = await t.closeHandler.confirm([{
      editor: t,
      groupId: this.id
    }]);else {
      let o;
      t instanceof pC ? o = t.primary.getName() : o = t.getName(), i = await this.fileDialogService.showSaveConfirm([o]);
    }
    if (!t.closeHandler && !this.shouldConfirmClose(t)) return i === 2;
    switch (i) {
      case 0:
        return !(await t.save(this.id, {
          reason: r
        })) && s ? this.doHandleCloseConfirmation(t, {
          skipAutoSave: !0
        }) : t.isDirty();
      case 1:
        try {
          return await t.revert(this.id), t.isDirty();
        } catch (o) {
          return this.logService.error(o), await t.revert(this.id, {
            soft: !0
          }), t.isDirty();
        }
      case 2:
        return !0;
    }
  }
  shouldConfirmClose(t) {
    return t.closeHandler ? t.closeHandler.showConfirm() : t.isDirty() && !t.isSaving();
  }
  async closeEditors(t, e) {
    if (this.isEmpty) return !0;
    const n = this.doGetEditorsToClose(t);
    return (await this.handleCloseConfirmation(n.slice(0))) ? !1 : (this.doCloseEditors(n, e), !0);
  }
  doGetEditorsToClose(t) {
    if (Array.isArray(t)) return t;
    const e = t,
      n = typeof e.direction == "number";
    let i = this.model.getEditors(n ? 1 : 0, e);
    return e.savedOnly ? i = i.filter(r => !r.isDirty() || r.isSaving()) : n && e.except ? i = e.direction === 0 ? i.slice(0, this.model.indexOf(e.except, i)) : i.slice(this.model.indexOf(e.except, i) + 1) : e.except && (i = i.filter(r => e.except && !r.matches(e.except))), i;
  }
  doCloseEditors(t, e) {
    let n = !1;
    for (const i of t) this.isActive(i) ? n = !0 : this.doCloseInactiveEditor(i);
    n && this.doCloseActiveEditor(e?.preserveFocus), t.length && this.titleControl.closeEditors(t);
  }
  async closeAllEditors(t, e = !1) {
    if (this.isEmpty) return this.groupsView.partOptions.closeEmptyGroups && this.groupsView.removeGroup(this), !0;
    let n = this.model.getEditors(0, t);
    return t?.excludeConfirming && (n = n.filter(r => !this.shouldConfirmClose(r))), (await this.handleCloseConfirmation(n, e)) ? !1 : (this.doCloseAllEditors(t), !0);
  }
  doCloseAllEditors(t) {
    let e = this.model.getEditors(1, t);
    t?.excludeConfirming && (e = e.filter(i => !this.shouldConfirmClose(i)));
    const n = [];
    for (const i of e) this.isActive(i) || this.doCloseInactiveEditor(i), n.push(i);
    this.activeEditor && n.includes(this.activeEditor) && this.doCloseActiveEditor(), n.length && this.titleControl.closeEditors(n);
  }
  async replaceEditors(t) {
    let e;
    const n = [];
    for (let {
      editor: i,
      replacement: r,
      forceReplaceDirty: s,
      options: o
    } of t) {
      const a = this.getIndexOfEditor(i);
      if (a >= 0) {
        const l = this.isActive(i);
        o ? o.index = a : o = {
          index: a
        }, o.inactive = !l, o.pinned = o.pinned ?? !0;
        const c = {
          editor: i,
          replacement: r,
          forceReplaceDirty: s,
          options: o
        };
        l ? e = c : n.push(c);
      }
    }
    for (const {
      editor: i,
      replacement: r,
      forceReplaceDirty: s,
      options: o
    } of n) if (await this.doOpenEditor(r, o), !i.matches(r)) {
      let a = !1;
      if (s ? (this.doCloseEditor(i, !0, {
        context: one.REPLACE
      }), a = !0) : a = await this.doCloseEditorWithConfirmationHandling(i, {
        preserveFocus: !0
      }, {
        context: one.REPLACE
      }), !a) return;
    }
    if (e) {
      const i = this.doOpenEditor(e.replacement, e.options);
      e.editor.matches(e.replacement) || (e.forceReplaceDirty ? this.doCloseEditor(e.editor, !0, {
        context: one.REPLACE
      }) : await this.doCloseEditorWithConfirmationHandling(e.editor, {
        preserveFocus: !0
      }, {
        context: one.REPLACE
      })), await i;
    }
  }
  get isLocked() {
    return this.model.isLocked;
  }
  lock(t) {
    this.model.lock(t);
  }
  createEditorActions(t) {
    let e = {
        primary: [],
        secondary: []
      },
      n;
    const i = this.activeEditorPane;
    if (i instanceof xX) {
      const r = i.scopedContextKeyService ?? this.scopedContextKeyService,
        s = t.add(this.menuService.createMenu(Nt.EditorTitle, r, {
          emitEventsForSubmenuChanges: !0,
          eventDebounceDelay: 0
        }));
      n = s.onDidChange;
      const o = (a, l) => l === "navigation" && a.actions.length <= 1;
      e = znt(s.getActions({
        arg: this.resourceContext.get(),
        shouldForwardArgs: !0
      }), "navigation", o);
    } else {
      const r = t.add(new Ze());
      n = r.event, t.add(this.onDidActiveEditorChange(() => r.fire()));
    }
    return {
      actions: e,
      onDidChange: n
    };
  }
  updateStyles() {
    const t = this.isEmpty;
    t ? this.element.style.backgroundColor = this.getColor(Utg) || "" : this.element.style.backgroundColor = "";
    const e = this.getColor(Htg) || this.getColor(Id);
    !t && e ? (this.titleContainer.classList.add("title-border-bottom"), this.titleContainer.style.setProperty("--title-border-bottom-color", e)) : (this.titleContainer.classList.remove("title-border-bottom"), this.titleContainer.style.removeProperty("--title-border-bottom-color"));
    const {
      showTabs: n
    } = this.groupsView.partOptions;
    this.titleContainer.style.backgroundColor = this.getColor(n === "multiple" ? xxl : $tg) || "", this.editorContainer && (this.editorContainer.style.backgroundColor = this.getColor(Jk) || "");
  }
  get minimumWidth() {
    return this.editorPane.minimumWidth;
  }
  get minimumHeight() {
    return this.editorPane.minimumHeight;
  }
  get maximumWidth() {
    return this.editorPane.maximumWidth;
  }
  get maximumHeight() {
    return this.editorPane.maximumHeight;
  }
  get preferredWidth() {
    if (this.groupsView.groupOnlyContainsComposerEditors && this.groupsView.groupOnlyContainsComposerEditors(this)) return oEn;
  }
  get preferredHeight() {}
  get proportionalLayout() {
    return this.lastLayout ? !(this.lastLayout.width === this.minimumWidth || this.lastLayout.height === this.minimumHeight) : !0;
  }
  layout(t, e, n, i) {
    this.lastLayout = {
      width: t,
      height: e,
      top: n,
      left: i
    }, this.element.classList.toggle("max-height-478px", e <= 478);
    const r = this.titleControl.layout({
      container: new ed(t, e),
      available: new ed(t, e - this.editorPane.minimumHeight)
    });
    this.progressBar.getContainer().style.top = `${Math.max(this.titleHeight.offset - 2, 0)}px`;
    const s = Math.max(0, e - r.height);
    this.editorContainer.style.height = `${s}px`, this.editorPane.layout({
      width: t,
      height: s,
      top: n + r.height,
      left: i
    });
  }
  relayout() {
    if (this.lastLayout) {
      const {
        width: t,
        height: e,
        top: n,
        left: i
      } = this.lastLayout;
      this.layout(t, e, n, i);
    }
  }
  setBoundarySashes(t) {
    this.editorPane.setBoundarySashes(t);
  }
  toJSON() {
    return this.model.serialize();
  }
  dispose() {
    this._disposed = !0, this._onWillDispose.fire(), super.dispose();
  }
};
K3e = Ae([F(6, _n), F(7, Dr), F(8, Ul), F(9, Nl), F(10, Db), F(11, Og), F(12, Zy), F(13, mr), F(14, gT), F(15, rh), F(16, Ni), F(17, NF), F(18, Ec), F(19, ud), F(20, Vr), F(21, Pr), F(22, fi), F(23, EG), F(24, yi)], K3e);