var ece = class extends GW {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
    super(c), this.editorPartsView = t, this.groupsView = n, this.groupsLabel = i, this._index = r, this.instantiationService = o, this.contextKeyService = a, this.keybindingService = l, this.menuService = u, this.contextMenuService = h, this.fileDialogService = p, this.editorService = g, this.filesConfigurationService = f, this.uriIdentityService = v, this.logService = b, this.editorResolverService = y, this.hostService = w, this.dialogService = E, this.fileService = x, this.experimentService = A, this.configurationService = M, this.appLayoutService = D, this.storageService = L, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this._onDidModelChange = this._register(new be()), this.onDidModelChange = this._onDidModelChange.event, this._onDidActiveEditorChange = this._register(new be()), this.onDidActiveEditorChange = this._onDidActiveEditorChange.event, this._onDidOpenEditorFail = this._register(new be()), this.onDidOpenEditorFail = this._onDidOpenEditorFail.event, this._onWillCloseEditor = this._register(new be()), this.onWillCloseEditor = this._onWillCloseEditor.event, this._onDidCloseEditor = this._register(new be()), this.onDidCloseEditor = this._onDidCloseEditor.event, this._onWillMoveEditor = this._register(new be()), this.onWillMoveEditor = this._onWillMoveEditor.event, this._onWillOpenEditor = this._register(new be()), this.onWillOpenEditor = this._onWillOpenEditor.event, this.suppressNextTransientClearOnFocus = !1, this.disposedEditorsWorker = this._register(new GFt(F => this.handleDisposedEditors(F), 0)), this.mapEditorToPendingConfirmation = new Map(), this.containerToolBarMenuDisposable = this._register(new on()), this.whenRestoredPromise = new $p(), this.whenRestored = this.whenRestoredPromise.p, this._disposed = !1, this.element = ze("div"), this._onDidChange = this._register(new v6()), this.onDidChange = this._onDidChange.event, e instanceof ece ? this.model = this._register(e.model.clone()) : Mvr(e) ? this.model = this._register(o.createInstance(sOe, e)) : this.model = this._register(o.createInstance(sOe, void 0)), this.scopedContextKeyService = this._register(this.contextKeyService.createScoped(this.element)), this.element.classList.add(...id(["editor-group-container", this.model.isLocked ? "locked" : void 0])), this.registerContainerListeners(), this.createContainerToolbar(), this.createContainerContextMenu(), this._register(this.instantiationService.createInstance(hen, this.element)), this._register(this.instantiationService.createInstance(zia, this.element, this)), this.progressBar = this._register(new vIe(this.element, p0e)), this.progressBar.hide(), this.scopedInstantiationService = this._register(this.instantiationService.createChild(new wy([Tn, this.scopedContextKeyService], [_2, this._register(new U2p(this.progressBar, this))]))), this.resourceContext = this._register(this.scopedInstantiationService.createInstance(Ru)), this.handleGroupContextKeys(), this.titleContainer = ze(".title"), this.element.appendChild(this.titleContainer), this.titleControl = this._register(this.scopedInstantiationService.createInstance(hra, this.titleContainer, this.editorPartsView, this.groupsView, this, this.model)), this.editorContainer = ze(".editor-container"), this.element.appendChild(this.editorContainer), this.editorPane = this._register(this.scopedInstantiationService.createInstance(Yia, this.element, this.editorContainer, this)), this._onDidChange.input = this.editorPane.onDidChangeSizeConstraints, this.doTrackFocus(), this.updateTitleContainer(), this.updateContainer(), this.updateStyles(), (this.restoreEditors(e, s) ?? Promise.resolve()).finally(() => {
      this.whenRestoredPromise.complete();
    }), this.registerListeners();
  }
  static createNew(e, t, n, i, r, s) {
    return r.createInstance(ece, null, e, t, n, i, s);
  }
  static createFromSerialized(e, t, n, i, r, s, o) {
    return s.createInstance(ece, e, t, n, i, r, o);
  }
  static createCopy(e, t, n, i, r, s, o) {
    return s.createInstance(ece, e, t, n, i, r, o);
  }
  handleGroupContextKeys() {
    const e = this.editorPartsView.bind(WYt, this),
      t = this.editorPartsView.bind(wcr, this),
      n = this.editorPartsView.bind(NBo, this),
      i = this.editorPartsView.bind(DUn, this),
      r = this.editorPartsView.bind(FEe, this),
      s = this.editorPartsView.bind(BBo, this),
      o = this.editorPartsView.bind(Iye, this),
      a = tEt.bindTo(this.scopedContextKeyService),
      c = UBo.bindTo(this.scopedContextKeyService),
      l = $Bo.bindTo(this.scopedContextKeyService),
      u = this.editorPartsView.bind(Uv, this),
      h = this.editorPartsView.bind(FZh, this),
      p = this.editorPartsView.bind(FBo, this),
      g = this.editorPartsView.bind(OBo, this),
      f = this.editorPartsView.bind(Ccr, this),
      v = this.editorPartsView.bind(Ecr, this),
      b = this.editorPartsView.bind(sj, this),
      y = this.editorPartsView.bind(krt, this),
      w = this.editorPartsView.bind(Srt, this),
      E = this.editorPartsView.bind(Tcr, this),
      x = this.editorPartsView.bind(une, this),
      A = this._register(new on()),
      M = () => {
        A.clear(), this.scopedContextKeyService.bufferChangeEvents(() => {
          const L = this.activeEditor,
            O = this.activeEditorPane;
          if (this.resourceContext.set(Cd.getOriginalUri(L, {
            supportSideBySide: Qd.PRIMARY
          })), NZh(y, L, this.editorResolverService), L ? (w.set(L.hasCapability(32)), E.set(L.resource?.scheme === ft.reviewChanges), x.set(L.typeId === wk.ID), e.set(L.isDirty() && !L.isSaving()), A.value = L.onDidChangeDirty(() => {
            e.set(L.isDirty() && !L.isSaving());
          })) : (w.set(!1), E.set(!1), x.set(!1), e.set(!1)), O) {
            u.set(O.getId()), p.set(!O.input.hasCapability(4)), h.set(!!O.input.isReadonly());
            const F = Cd.getOriginalUri(O.input, {
                supportSideBySide: Qd.PRIMARY
              }),
              H = Cd.getOriginalUri(O.input, {
                supportSideBySide: Qd.SECONDARY
              });
            f.set(O.input instanceof rI && !O.input.original.isReadonly() && !!F && (this.fileService.hasProvider(F) || F.scheme === ft.untitled) && !!H && (this.fileService.hasProvider(H) || H.scheme === ft.untitled)), g.set(!!F && this.fileService.hasProvider(F) && !this.fileService.hasCapability(F, 2048));
            const B = O?.getId() === HEi;
            b.set(B), v.set(B);
          } else u.reset(), p.reset(), h.reset(), f.reset(), g.reset();
        });
      },
      D = L => {
        switch (L.kind) {
          case 3:
            o.set(this.isLocked);
            break;
          case 8:
            n.set(this.model.isFirst(this.model.activeEditor)), i.set(this.model.isLast(this.model.activeEditor)), t.set(this.model.activeEditor ? this.model.isPinned(this.model.activeEditor) : !1), r.set(this.model.activeEditor ? this.model.isSticky(this.model.activeEditor) : !1);
            break;
          case 6:
            t.set(this.model.activeEditor ? this.model.isPinned(this.model.activeEditor) : !1), r.set(this.model.activeEditor ? this.model.isSticky(this.model.activeEditor) : !1);
          case 5:
          case 7:
            n.set(this.model.isFirst(this.model.activeEditor)), i.set(this.model.isLast(this.model.activeEditor));
            break;
          case 11:
            L.editor && L.editor === this.model.activeEditor && t.set(this.model.isPinned(this.model.activeEditor));
            break;
          case 13:
            L.editor && L.editor === this.model.activeEditor && r.set(this.model.isSticky(this.model.activeEditor));
            break;
          case 4:
            a.set(this.model.selectedEditors.length > 1), c.set(this.model.selectedEditors.length === 2), l.set(this.model.selectedEditors.every(O => O.resource && (this.fileService.hasProvider(O.resource) || O.resource.scheme === ft.untitled)));
            break;
        }
        s.set(this.count);
      };
    this._register(this.onDidModelChange(L => D(L))), this._register(this.onDidActiveEditorChange(() => M())), M(), D({
      kind: 8
    }), D({
      kind: 3
    });
  }
  registerContainerListeners() {
    this._register(Yt(this.element, On.DBLCLICK, e => {
      this.isEmpty && Xc.stop(e);
    })), this._register(Yt(this.element, On.AUXCLICK, e => {
      this.isEmpty && e.button === 1 && (Xc.stop(e, !0), this.groupsView.removeGroup(this));
    }));
  }
  createContainerToolbar() {
    const e = ze(".editor-group-container-toolbar");
    this.element.appendChild(e);
    const t = this._register(new pm(e, {
        ariaLabel: k(3677, null),
        highlightToggledItems: !0
      })),
      n = this._register(this.menuService.createMenu(Le.EmptyEditorGroup, this.scopedContextKeyService)),
      i = () => {
        this.containerToolBarMenuDisposable.value = en(() => t.clear());
        const r = dN(n.getActions({
          arg: {
            groupId: this.id
          },
          shouldForwardArgs: !0
        }), "navigation");
        for (const s of [...r.primary, ...r.secondary]) {
          const o = this.keybindingService.lookupKeybinding(s.id);
          t.push(s, {
            icon: !0,
            label: !1,
            keybinding: o?.getLabel()
          });
        }
      };
    i(), this._register(n.onDidChange(i));
  }
  createContainerContextMenu() {
    this._register(Yt(this.element, On.CONTEXT_MENU, e => this.onShowContainerContextMenu(e))), this._register(Yt(this.element, sv.Contextmenu, () => this.onShowContainerContextMenu()));
  }
  onShowContainerContextMenu(e) {
    if (!this.isEmpty) return;
    let t = this.element;
    e && (t = new sb(Ii(this.element), e)), this.contextMenuService.showContextMenu({
      menuId: Le.EmptyEditorGroupContext,
      contextKeyService: this.contextKeyService,
      getAnchor: () => t,
      onHide: () => this.focus()
    });
  }
  doTrackFocus() {
    const e = this._register(uw(this.element));
    this._register(e.onDidFocus(() => {
      this.isEmpty && this._onDidFocus.fire();
    }));
    const t = n => {
      let i;
      if (k6(n)) {
        if (n.button !== 0 || Di && n.ctrlKey) return;
        i = n.target;
      } else i = n.initialTarget;
      uue(i, "monaco-action-bar", this.titleContainer) || uue(i, "monaco-breadcrumb-item", this.titleContainer) || setTimeout(() => {
        this.focus();
      });
    };
    this._register(Yt(this.titleContainer, On.MOUSE_DOWN, n => t(n))), this._register(Yt(this.titleContainer, sv.Tap, n => t(n))), this._register(this.editorPane.onDidFocus(() => {
      this._onDidFocus.fire();
    }));
  }
  updateContainer() {
    this.isEmpty ? (this.tryScheduleAutoCloseEmptyGroup(), this.element.classList.add("empty"), this.element.tabIndex = 0, this.element.setAttribute("aria-label", k(3678, null, this.ariaLabel))) : (this.element.classList.remove("empty"), this.element.removeAttribute("tabIndex"), this.element.removeAttribute("aria-label")), this.updateStyles();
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
    const e = this.editors.some(n => n.typeId === sN),
      t = this.element.classList.contains("has-composer-editor");
    this.element.classList.toggle("has-composer-editor", e), t !== e && this.relayout();
  }
  restoreEditors(e, t) {
    if (this.count === 0) return;
    let n;
    e instanceof ece ? n = dJh(e) : n = Object.create(null);
    const i = this.model.activeEditor;
    if (!i) return;
    n.pinned = this.model.isPinned(i), n.sticky = this.model.isSticky(i), n.preserveFocus = !0;
    const r = {
        preserveWindowOrder: !0,
        skipTitleUpdate: !0
      },
      s = mS(),
      o = this.doShowEditor(i, {
        active: !0,
        isNew: !1
      }, n, r).then(() => {
        this.groupsView.activeGroup === this && s && yD(s) && !t?.preserveFocus && this.focus();
      });
    return this.titleControl.openEditors(this.editors), this.updateComposerEditorContainer(), o;
  }
  registerListeners() {
    this._register(this.model.onDidModelChange(e => this.onDidGroupModelChange(e))), this._register(this.groupsView.onDidChangeEditorPartOptions(e => this.onDidChangeEditorPartOptions(e))), this._register(this.groupsView.onDidVisibilityChange(e => this.onDidVisibilityChange(e))), this._register(this.onDidFocus(() => this.onDidGainFocus())), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("cursor.enable_agent_window_ide_unification_setting") && this.tryScheduleAutoCloseEmptyGroup();
    }));
  }
  onDidGroupModelChange(e) {
    switch (this._onDidModelChange.fire(e), e.kind) {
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
    if (e.editor) switch (e.kind) {
      case 5:
        yZo(e) && this.onDidOpenEditor(e.editor, e.editorIndex);
        break;
      case 6:
        K5b(e) && this.handleOnDidCloseEditor(e.editor, e.editorIndex, e.context, e.sticky);
        break;
      case 15:
        this.onWillDisposeEditor(e.editor);
        break;
      case 14:
        this.onDidChangeEditorDirty(e.editor);
        break;
      case 12:
        this.onDidChangeEditorTransient(e.editor);
        break;
      case 9:
        this.onDidChangeEditorLabel(e.editor);
        break;
    }
  }
  onDidOpenEditor(e, t) {
    this.updateContainer();
  }
  handleOnDidCloseEditor(e, t, n, i) {
    this._onWillCloseEditor.fire({
      groupId: this.id,
      editor: e,
      context: n,
      index: t,
      sticky: i
    });
    const r = [e];
    e instanceof wk && r.push(e.primary, e.secondary);
    for (const s of r) this.canDispose(s) && s.dispose();
    this.updateContainer(), this._onDidCloseEditor.fire({
      groupId: this.id,
      editor: e,
      context: n,
      index: t,
      sticky: i
    });
  }
  canDispose(e) {
    for (const t of this.editorPartsView.groups) if (t instanceof ece && t.model.contains(e, {
      strictEquals: !0,
      supportSideBySide: Qd.ANY
    })) return !1;
    return !0;
  }
  onWillDisposeEditor(e) {
    this.disposedEditorsWorker.work(e);
  }
  handleDisposedEditors(e) {
    let t;
    const n = [];
    for (const i of e) {
      const r = this.model.findEditor(i);
      if (!r) continue;
      const s = r[0];
      s.isDisposed() && (this.model.isActive(s) ? t = s : n.push(s));
    }
    for (const i of n) this.doCloseEditor(i, !0);
    t && this.doCloseEditor(t, !0);
  }
  onDidChangeEditorPartOptions(e) {
    this.updateTitleContainer(), this.titleControl.updateOptions(e.oldPartOptions, e.newPartOptions), (e.oldPartOptions.showTabs !== e.newPartOptions.showTabs || e.oldPartOptions.tabHeight !== e.newPartOptions.tabHeight || e.oldPartOptions.showTabs === "multiple" && e.oldPartOptions.pinnedTabsOnSeparateRow !== e.newPartOptions.pinnedTabsOnSeparateRow) && (this.relayout(), this.model.activeEditor && this.titleControl.openEditors(this.model.getEditors(1))), this.updateStyles(), e.oldPartOptions.enablePreview && !e.newPartOptions.enablePreview && this.model.previewEditor && this.pinEditor(this.model.previewEditor), e.oldPartOptions.closeEmptyGroups !== e.newPartOptions.closeEmptyGroups && this.tryScheduleAutoCloseEmptyGroup();
  }
  onDidChangeEditorDirty(e) {
    this.pinEditor(e), this.titleControl.updateEditorDirty(e);
  }
  onDidChangeEditorTransient(e) {
    !this.model.isTransient(e) && !this.groupsView.partOptions.enablePreview && this.pinEditor(e);
  }
  onDidChangeEditorLabel(e) {
    this.titleControl.updateEditorLabel(e);
  }
  onDidChangeEditorSelection() {
    this.titleControl.updateEditorSelections();
  }
  onDidVisibilityChange(e) {
    this.editorPane.setVisible(e);
  }
  onDidGainFocus() {
    this.activeEditor && this.model.setTransient(this.activeEditor, !1);
  }
  get index() {
    return this._index;
  }
  get label() {
    return this.groupsLabel ? k(3679, null, this.groupsLabel, this._index + 1) : k(3680, null, this._index + 1);
  }
  get ariaLabel() {
    return this.groupsLabel ? k(3681, null, this.groupsLabel, this._index + 1) : k(3682, null, this._index + 1);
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
  notifyIndexChanged(e) {
    this._index !== e && (this._index = e, this.model.setIndex(e));
  }
  notifyLabelChanged(e) {
    this.groupsLabel !== e && (this.groupsLabel = e, this.model.setLabel(e));
  }
  setActive(e) {
    this.active = e, !e && this.activeEditor && this.selectedEditors.length > 1 && this.setSelection(this.activeEditor, []), this.element.classList.toggle("active", e), this.element.classList.toggle("inactive", !e), this.titleControl.setActive(e), this.updateStyles(), this.model.setActive(void 0), e || this.tryScheduleAutoCloseEmptyGroup();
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
  isPinned(e) {
    return this.model.isPinned(e);
  }
  isSticky(e) {
    return this.model.isSticky(e);
  }
  isSelected(e) {
    return this.model.isSelected(e);
  }
  isTransient(e) {
    return this.model.isTransient(e);
  }
  isActive(e) {
    return this.model.isActive(e);
  }
  async setSelection(e, t) {
    this.isActive(e) ? this.model.setSelection(e, t) : await this.openEditor(e, {
      activation: YU.ACTIVATE
    }, {
      inactiveSelection: t
    });
  }
  contains(e, t) {
    return this.model.contains(e, t);
  }
  getEditors(e, t) {
    return this.model.getEditors(e, t);
  }
  findEditors(e, t) {
    const n = this.uriIdentityService.asCanonicalUri(e);
    return this.getEditors(1).filter(i => {
      if (i.resource && xc(i.resource, n)) return !0;
      if (t?.supportSideBySide === Qd.PRIMARY || t?.supportSideBySide === Qd.ANY) {
        const r = Cd.getCanonicalUri(i, {
          supportSideBySide: Qd.PRIMARY
        });
        if (r && xc(r, n)) return !0;
      }
      if (t?.supportSideBySide === Qd.SECONDARY || t?.supportSideBySide === Qd.ANY) {
        const r = Cd.getCanonicalUri(i, {
          supportSideBySide: Qd.SECONDARY
        });
        if (r && xc(r, n)) return !0;
      }
      return !1;
    });
  }
  getEditorByIndex(e) {
    return this.model.getEditorByIndex(e);
  }
  getIndexOfEditor(e) {
    return this.model.indexOf(e);
  }
  isFirst(e) {
    return this.model.isFirst(e);
  }
  isLast(e) {
    return this.model.isLast(e);
  }
  focus() {
    this.activeEditorPane ? this.activeEditorPane.focus() : this.element.focus(), this._onDidFocus.fire();
  }
  pinEditor(e = this.activeEditor || void 0) {
    if (e && !this.model.isPinned(e)) {
      const t = this.model.pin(e);
      t && this.titleControl.pinEditor(t);
    }
  }
  stickEditor(e = this.activeEditor || void 0) {
    this.doStickEditor(e, !0);
  }
  unstickEditor(e = this.activeEditor || void 0) {
    this.doStickEditor(e, !1);
  }
  doStickEditor(e, t) {
    if (e && this.model.isSticky(e) !== t) {
      const n = this.getIndexOfEditor(e),
        i = t ? this.model.stick(e) : this.model.unstick(e);
      if (!i) return;
      const r = this.getIndexOfEditor(i);
      r !== n && this.titleControl.moveEditor(i, n, r, !0), t ? this.titleControl.stickEditor(i) : this.titleControl.unstickEditor(i);
    }
  }
  async openEditor(e, t, n) {
    return this.doOpenEditor(e, t, {
      ...n,
      supportSideBySide: Qd.BOTH
    });
  }
  async doOpenEditor(e, t, n) {
    if (!e || e.isDisposed()) return;
    this._onWillOpenEditor.fire({
      editor: e,
      groupId: this.id
    });
    const i = t?.sticky || !this.groupsView.partOptions.enablePreview && !t?.transient || e.isDirty() || (t?.pinned ?? typeof t?.index == "number") || typeof t?.index == "number" && this.model.isSticky(t.index) || e.hasCapability(512),
      r = {
        index: t ? t.index : void 0,
        pinned: i,
        sticky: t?.sticky || typeof t?.index == "number" && this.model.isSticky(t.index),
        transient: !!t?.transient,
        inactiveSelection: n?.inactiveSelection,
        active: this.count === 0 || !t || !t.inactive,
        supportSideBySide: n?.supportSideBySide
      };
    !r.active && !r.pinned && this.model.activeEditor && !this.model.isPinned(this.model.activeEditor) && (r.active = !0);
    let s = !1,
      o = !1;
    if (t?.silentOpen ? (s = !1, o = !1) : t?.activation === YU.ACTIVATE ? s = !0 : t?.activation === YU.RESTORE ? o = !0 : t?.activation === YU.PRESERVE ? (s = !1, o = !1) : r.active && (s = !t || !t.preserveFocus, o = !s), typeof r.index == "number") {
      const u = this.model.indexOf(e);
      u !== -1 && u !== r.index && this.doMoveEditorInsideGroup(e, r);
    }
    const {
      editor: a,
      isNew: c
    } = this.model.openEditor(e, r);
    c && this.count === 1 && this.editorPartsView.groups.length > 1 && a.editorId && this.groupsView.partOptions.autoLockGroups?.has(a.editorId) && this.lock(!0);
    const l = this.doShowEditor(a, {
      active: !!r.active,
      isNew: c
    }, t, n);
    return s ? this.groupsView.activateGroup(this) : o && this.groupsView.restoreGroup(this), l;
  }
  doShowEditor(e, t, n, i) {
    let r;
    return t.active ? r = (async () => {
      const {
        pane: s,
        changed: o,
        cancelled: a,
        error: c
      } = await this.editorPane.openEditor(e, n, i, {
        newInGroup: t.isNew
      });
      if (!a) return o && this._onDidActiveEditorChange.fire({
        editor: e
      }), c && this._onDidOpenEditorFail.fire(e), !s && this.activeEditor === e && this.doCloseEditor(e, n?.preserveFocus, {
        fromError: !0
      }), s;
    })() : r = Promise.resolve(void 0), i?.skipTitleUpdate || this.titleControl.openEditor(e, i), r;
  }
  async openEditors(e) {
    const t = id(e).filter(({
        editor: o
      }) => !o.isDisposed()),
      n = t.at(0);
    if (!n) return;
    const i = {
      supportSideBySide: Qd.BOTH
    };
    await this.doOpenEditor(n.editor, n.options, i);
    const r = t.slice(1),
      s = this.getIndexOfEditor(n.editor) + 1;
    return await Lm.settled(r.map(({
      editor: o,
      options: a
    }, c) => this.doOpenEditor(o, {
      ...a,
      inactive: !0,
      pinned: !0,
      index: s + c
    }, {
      ...i,
      skipTitleUpdate: !0
    }))), this.titleControl.openEditors(r.map(({
      editor: o
    }) => o)), this.editorPane.activeEditorPane ?? void 0;
  }
  moveEditors(e, t) {
    const n = {
      skipTitleUpdate: this !== t
    };
    let i = !1;
    const r = new Set();
    for (const {
      editor: s,
      options: o
    } of e) this.moveEditor(s, t, o, n) ? r.add(s) : i = !0;
    return n.skipTitleUpdate && (t.titleControl.openEditors(Array.from(r)), this.titleControl.closeEditors(Array.from(r))), !i;
  }
  moveEditor(e, t, n, i) {
    return this === t ? (this.doMoveEditorInsideGroup(e, n), !0) : this.doMoveOrCopyEditorAcrossGroups(e, t, n, {
      ...i,
      keepCopy: !1
    });
  }
  doMoveEditorInsideGroup(e, t) {
    const n = t ? t.index : void 0;
    if (typeof n != "number") return;
    const i = this.model.indexOf(e),
      r = this.model.getEditorByIndex(i);
    if (r) {
      if (i !== n) {
        const s = this.model.stickyCount;
        this.model.moveEditor(r, n), this.model.pin(r), this.titleControl.moveEditor(r, i, n, s !== this.model.stickyCount), this.titleControl.pinEditor(r);
      }
      t?.sticky && this.stickEditor(r);
    }
  }
  doMoveOrCopyEditorAcrossGroups(e, t, n, i) {
    const r = i?.keepCopy;
    if (!r || e.hasCapability(8)) {
      const o = e.canMove(this.id, t.id);
      if (typeof o == "string") return this.dialogService.error(o, k(3683, null)), !1;
    }
    const s = dJh(this, e, {
      ...n,
      pinned: !0,
      sticky: n?.sticky ?? (!r && this.model.isSticky(e))
    });
    return r || this._onWillMoveEditor.fire({
      groupId: this.id,
      editor: e,
      target: t.id
    }), t.doOpenEditor(r ? e.copy() : e, s, i), r || this.doCloseEditor(e, !0, {
      ...i,
      context: qV.MOVE
    }), !0;
  }
  copyEditors(e, t) {
    const n = {
      skipTitleUpdate: this !== t
    };
    for (const {
      editor: i,
      options: r
    } of e) this.copyEditor(i, t, r, n);
    if (n.skipTitleUpdate) {
      const i = e.map(({
        editor: r
      }) => r);
      t.titleControl.openEditors(i);
    }
  }
  copyEditor(e, t, n, i) {
    this === t ? this.doMoveEditorInsideGroup(e, n) : this.doMoveOrCopyEditorAcrossGroups(e, t, n, {
      ...i,
      keepCopy: !0
    });
  }
  async closeEditor(e = this.activeEditor || void 0, t) {
    return this.doCloseEditorWithConfirmationHandling(e, t);
  }
  async doCloseEditorWithConfirmationHandling(e = this.activeEditor || void 0, t, n) {
    return !e || (await this.handleCloseConfirmation([e])) ? !1 : (this.doCloseEditor(e, t?.preserveFocus, n), !0);
  }
  doCloseEditor(e, t = this.groupsView.activeGroup !== this, n) {
    n?.skipTitleUpdate || this.titleControl.beforeCloseEditor(e), this.model.isActive(e) ? this.doCloseActiveEditor(t, n) : this.doCloseInactiveEditor(e, n), n?.skipTitleUpdate || this.titleControl.closeEditor(e);
  }
  doCloseActiveEditor(e = this.groupsView.activeGroup !== this, t) {
    const n = this.activeEditor,
      i = !e && this.shouldRestoreFocus(this.element),
      r = this.groupsView.partOptions.closeEmptyGroups;
    if (r && this.active && this.count === 1) {
      const a = this.groupsView.getGroups(1)[1];
      a && (i ? a.focus() : this.groupsView.activateGroup(a, !0));
    }
    n && this.model.closeEditor(n, t?.context);
    const s = this.model.activeEditor;
    if (s) {
      let o;
      e && this.groupsView.activeGroup !== this && (o = YU.PRESERVE);
      const a = {
          preserveFocus: e,
          activation: o,
          ignoreError: t?.fromError
        },
        c = {
          preserveWindowOrder: !0
        };
      this.doOpenEditor(s, a, c).then(() => {
        b3t(Ii(this.element), () => {
          i && this.focus();
        });
      });
    } else n && this.editorPane.closeEditor(n), i && !r && this.focus(), this._onDidActiveEditorChange.fire({
      editor: void 0
    }), r && this.groupsView.removeGroup(this, e);
  }
  shouldRestoreFocus(e) {
    const t = mS();
    return t === e.ownerDocument.body ? !0 : lw(t, e);
  }
  doCloseInactiveEditor(e, t) {
    this.model.closeEditor(e, t?.context);
  }
  async handleCloseConfirmation(e, t = !1) {
    if (!e.length) return !1;
    const n = e.shift();
    let i = this.mapEditorToPendingConfirmation.get(n);
    i || (t ? (n.revert(this.id), i = Promise.resolve(!1)) : (i = this.doHandleCloseConfirmation(n), this.mapEditorToPendingConfirmation.set(n, i)));
    let r;
    try {
      r = await i;
    } finally {
      this.mapEditorToPendingConfirmation.delete(n);
    }
    return r || this.handleCloseConfirmation(e);
  }
  async doHandleCloseConfirmation(e, t, n = !1) {
    if (!this.shouldConfirmClose(e) || e instanceof wk && this.model.contains(e.primary) || this.editorPartsView.groups.some(o => {
      if (o === this) return !1;
      const a = o;
      return !!(a.contains(e, {
        supportSideBySide: Qd.BOTH
      }) || e instanceof wk && a.contains(e.primary));
    })) return !1;
    let i = 2,
      r = 1,
      s = !1;
    if (!e.hasCapability(4) && !t?.skipAutoSave && !e.closeHandler && (this.filesConfigurationService.getAutoSaveMode(e).mode === 3 ? (s = !0, i = 0, r = 3) : rb && (Ho || ff) && this.filesConfigurationService.getAutoSaveMode(e).mode === 4 && (s = !0, i = 0, r = 4)), !s) if ((!this.activeEditor || !this.activeEditor.matches(e)) && (await this.doOpenEditor(e)), await this.hostService.focus(Ii(this.element)), typeof e.closeHandler?.confirm == "function") i = await e.closeHandler.confirm([{
      editor: e,
      groupId: this.id
    }]);else {
      let o;
      e instanceof wk ? o = e.primary.getName() : o = e.getName(), i = await this.fileDialogService.showSaveConfirm([o]);
    }
    if (!e.closeHandler && !this.shouldConfirmClose(e)) return i === 2;
    switch (i) {
      case 0:
        return !(await e.save(this.id, {
          reason: r
        })) && s ? this.doHandleCloseConfirmation(e, {
          skipAutoSave: !0
        }) : e.isDirty();
      case 1:
        try {
          return await e.revert(this.id), e.isDirty();
        } catch (o) {
          return this.logService.error(o), await e.revert(this.id, {
            soft: !0
          }), e.isDirty();
        }
      case 2:
        return !0;
    }
  }
  shouldConfirmClose(e) {
    return e.closeHandler ? e.closeHandler.showConfirm() : e.isDirty() && !e.isSaving();
  }
  async closeEditors(e, t) {
    if (this.isEmpty) return !0;
    const n = this.doGetEditorsToClose(e);
    return (await this.handleCloseConfirmation(n.slice(0))) ? !1 : (this.doCloseEditors(n, t), !0);
  }
  doGetEditorsToClose(e) {
    if (Array.isArray(e)) return e;
    const t = e,
      n = typeof t.direction == "number";
    let i = this.model.getEditors(n ? 1 : 0, t);
    return t.savedOnly ? i = i.filter(r => !r.isDirty() || r.isSaving()) : n && t.except ? i = t.direction === 0 ? i.slice(0, this.model.indexOf(t.except, i)) : i.slice(this.model.indexOf(t.except, i) + 1) : t.except && (i = i.filter(r => t.except && !r.matches(t.except))), i;
  }
  doCloseEditors(e, t) {
    let n = !1;
    for (const i of e) this.isActive(i) ? n = !0 : this.doCloseInactiveEditor(i);
    n && this.doCloseActiveEditor(t?.preserveFocus), e.length && this.titleControl.closeEditors(e);
  }
  async closeAllEditors(e, t = !1) {
    if (this.isEmpty) return this.groupsView.partOptions.closeEmptyGroups && this.groupsView.removeGroup(this), !0;
    let n = this.model.getEditors(0, e);
    return e?.excludeConfirming && (n = n.filter(r => !this.shouldConfirmClose(r))), (await this.handleCloseConfirmation(n, t)) ? !1 : (this.doCloseAllEditors(e), !0);
  }
  doCloseAllEditors(e) {
    let t = this.model.getEditors(1, e);
    e?.excludeConfirming && (t = t.filter(i => !this.shouldConfirmClose(i)));
    const n = [];
    for (const i of t) this.isActive(i) || this.doCloseInactiveEditor(i), n.push(i);
    this.activeEditor && n.includes(this.activeEditor) && this.doCloseActiveEditor(), n.length && this.titleControl.closeEditors(n);
  }
  async replaceEditors(e) {
    let t;
    const n = [];
    for (let {
      editor: i,
      replacement: r,
      forceReplaceDirty: s,
      options: o
    } of e) {
      const a = this.getIndexOfEditor(i);
      if (a >= 0) {
        const c = this.isActive(i);
        o ? o.index = a : o = {
          index: a
        }, o.inactive = !c, o.pinned = o.pinned ?? !0;
        const l = {
          editor: i,
          replacement: r,
          forceReplaceDirty: s,
          options: o
        };
        c ? t = l : n.push(l);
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
        context: qV.REPLACE
      }), a = !0) : a = await this.doCloseEditorWithConfirmationHandling(i, {
        preserveFocus: !0
      }, {
        context: qV.REPLACE
      }), !a) return;
    }
    if (t) {
      const i = this.doOpenEditor(t.replacement, t.options);
      t.editor.matches(t.replacement) || (t.forceReplaceDirty ? this.doCloseEditor(t.editor, !0, {
        context: qV.REPLACE
      }) : await this.doCloseEditorWithConfirmationHandling(t.editor, {
        preserveFocus: !0
      }, {
        context: qV.REPLACE
      })), await i;
    }
  }
  get isLocked() {
    return this.model.isLocked;
  }
  lock(e) {
    this.model.lock(e);
  }
  createEditorActions(e) {
    let t = {
        primary: [],
        secondary: []
      },
      n;
    const i = this.activeEditorPane;
    if (i instanceof jx) {
      const r = i.scopedContextKeyService ?? this.scopedContextKeyService,
        s = e.add(this.menuService.createMenu(Le.EditorTitle, r, {
          emitEventsForSubmenuChanges: !0,
          eventDebounceDelay: 0
        }));
      n = s.onDidChange;
      const o = (a, c) => c === "navigation" && a.actions.length <= 1;
      t = dN(s.getActions({
        arg: this.resourceContext.get(),
        shouldForwardArgs: !0
      }), "navigation", o);
    } else {
      const r = e.add(new be());
      n = r.event, e.add(this.onDidActiveEditorChange(() => r.fire()));
    }
    return {
      actions: t,
      onDidChange: n
    };
  }
  updateStyles() {
    const e = this.isEmpty;
    e ? this.element.style.backgroundColor = this.getColor(Gip) || "" : this.element.style.backgroundColor = "";
    const t = this.getColor(qip) || this.getColor(hc);
    !e && t ? (this.titleContainer.classList.add("title-border-bottom"), this.titleContainer.style.setProperty("--title-border-bottom-color", t)) : (this.titleContainer.classList.remove("title-border-bottom"), this.titleContainer.style.removeProperty("--title-border-bottom-color"));
    const {
      showTabs: n
    } = this.groupsView.partOptions;
    this.titleContainer.style.backgroundColor = this.getColor(n === "multiple" ? D6o : Vip) || "", this.editorContainer && (this.editorContainer.style.backgroundColor = this.getColor(Fh) || "");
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
    if (this.groupsView.groupOnlyContainsComposerEditors && this.groupsView.groupOnlyContainsComposerEditors(this)) return hWt;
  }
  get preferredHeight() {}
  get proportionalLayout() {
    return this.lastLayout ? !(this.lastLayout.width === this.minimumWidth || this.lastLayout.height === this.minimumHeight) : !0;
  }
  layout(e, t, n, i) {
    this.lastLayout = {
      width: e,
      height: t,
      top: n,
      left: i
    }, this.element.classList.toggle("max-height-478px", t <= 478);
    const r = this.titleControl.layout({
      container: new Pc(e, t),
      available: new Pc(e, t - this.editorPane.minimumHeight)
    });
    this.progressBar.getContainer().style.top = `${Math.max(this.titleHeight.offset - 2, 0)}px`;
    const s = Math.max(0, t - r.height);
    this.editorContainer.style.height = `${s}px`, this.editorPane.layout({
      width: e,
      height: s,
      top: n + r.height,
      left: i
    });
  }
  relayout() {
    if (this.lastLayout) {
      const {
        width: e,
        height: t,
        top: n,
        left: i
      } = this.lastLayout;
      this.layout(e, t, n, i);
    }
  }
  setBoundarySashes(e) {
    this.editorPane.setBoundarySashes(e);
  }
  toJSON() {
    return this.model.serialize();
  }
  dispose() {
    this._disposed = !0, this._onWillDispose.fire(), super.dispose();
  }
};
ece = re([C(6, wt), C(7, Tn), C(8, Gr), C(9, Yr), C(10, hu), C(11, Jo), C(12, Uf), C(13, hn), C(14, Zw), C(15, xa), C(16, Gn), C(17, Vx), C(18, ec), C(19, Mc), C(20, Mi), C(21, zr), C(22, qt), C(23, d9), C(24, _n)], ece);