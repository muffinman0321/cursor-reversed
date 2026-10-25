var Ome = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(e, r, s, a, l, n, i, u, t, h), this.contextService = o, this.labelService = c, this._disposed = !1, this._register(this.contextService.onDidChangeWorkbenchState(() => this.refreshTitle())), this._register(this.labelService.onDidChangeFormatters(() => this.refreshTitle()));
  }
  shouldShowWelcome() {
    return !0;
  }
  renderBody(e) {
    super.renderBody(e), this._register(new BW(e, {
      onDrop: t => {
        e.style.backgroundColor = "", this.instantiationService.createInstance(qIt, {
          allowWorkspaceOpen: !Fl || EMe(this.contextService.getWorkspace())
        }).handleDrop(t, Ii(e));
      },
      onDragEnter: () => {
        const t = this.themeService.getColorTheme().getColor(aos);
        e.style.backgroundColor = t ? t.toString() : "";
      },
      onDragEnd: () => {
        e.style.backgroundColor = "";
      },
      onDragLeave: () => {
        e.style.backgroundColor = "";
      },
      onDragOver: t => {
        t.dataTransfer && (t.dataTransfer.dropEffect = "copy");
      }
    })), this.refreshTitle();
  }
  refreshTitle() {
    this._disposed || (this.contextService.getWorkbenchState() === 3 ? this.updateTitle(Ome.NAME.value) : this.updateTitle(this.title));
  }
  dispose() {
    this._disposed = !0, super.dispose();
  }
};
Ome.ID = "workbench.explorer.emptyView", Ome.NAME = De(7285, "No Folder Opened"), Ome = re([C(1, Gr), C(2, ah), C(3, wt), C(4, Yr), C(5, Jo), C(6, ei), C(7, qt), C(8, pc), C(9, Tn), C(10, zs), C(11, _a)], Ome), I(), ut(), gn(), zo(), Jt(), ka(), nt(), Gc(), Sn(), ao(), Nc(), UA(), dn(), us(), oc(), Em(), m6e(), TH(), tg(), ap(), we(), ni(), Id(), pN(), BY(), dw(), gXe(), gL(), aE(), bd(), lo(), I$(), Fnt(), Si(), Hr(), wi(), hi(), Ui(), ro(), yu(), Wi();
var sxr = ze,
  Dj = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(e, o, i, s, a, n, t, g, c, u), this.editorGroupService = r, this.telemetryService = l, this.workingCopyService = h, this.filesConfigurationService = p, this.fileService = f, this.needsRefresh = !1, this.elements = [], this.blockFocusActiveEditorTracking = !1, this.bodyListeners = this._register(new We()), this.structuralRefreshDelay = 0, this.sortOrder = s.getValue("explorer.openEditors.sortOrder"), this.registerUpdateEvents(), this._register(this.configurationService.onDidChangeConfiguration(v => this.onConfigurationChange(v))), this._register(this.workingCopyService.onDidChangeDirty(v => this.updateDirtyIndicator(v)));
    }
    registerUpdateEvents() {
      const e = () => {
          if (!this.isBodyVisible() || !this.list) {
            this.needsRefresh = !0;
            return;
          }
          this.listRefreshScheduler?.schedule(this.structuralRefreshDelay);
        },
        t = this._register(new fo()),
        n = i => {
          const r = i.onDidModelChange(s => {
            if (this.listRefreshScheduler?.isScheduled()) return;
            if (!this.isBodyVisible() || !this.list) {
              this.needsRefresh = !0;
              return;
            }
            const o = this.getIndex(i, s.editor);
            switch (s.kind) {
              case 8:
                this.focusActiveEditor();
                break;
              case 1:
              case 2:
                o >= 0 && this.list.splice(o, 1, [i]);
                break;
              case 14:
              case 13:
              case 10:
              case 11:
              case 9:
                this.list.splice(o, 1, [new HN(s.editor, i)]), this.focusActiveEditor();
                break;
              case 5:
              case 7:
              case 6:
                e();
                break;
            }
          });
          t.set(i.id, r);
        };
      this.editorGroupService.groups.forEach(i => n(i)), this._register(this.editorGroupService.onDidAddGroup(i => {
        n(i), e();
      })), this._register(this.editorGroupService.onDidMoveGroup(() => e())), this._register(this.editorGroupService.onDidChangeActiveGroup(() => this.focusActiveEditor())), this._register(this.editorGroupService.onDidRemoveGroup(i => {
        t.deleteAndDispose(i.id), e();
      }));
    }
    renderHeaderTitle(e) {
      super.renderHeaderTitle(e, this.title);
      const t = Ze(e, sxr(".open-editors-dirty-count-container"));
      this.dirtyCountElement = Ze(t, sxr(".dirty-count.monaco-count-badge.long")), this.dirtyCountElement.style.backgroundColor = Ps(rse), this.dirtyCountElement.style.color = Ps(kMe), this.dirtyCountElement.style.border = `1px solid ${Ps(hc)}`, this.updateDirtyIndicator();
    }
    renderBody(e) {
      super.renderBody(e), this.bodyListeners.clear(), e.classList.add("open-editors"), e.classList.add("show-file-icons");
      const t = new pEa();
      this.list && this.list.dispose(), this.listLabels && this.listLabels.clear(), this.dnd = new LLm(this.sortOrder, this.instantiationService, this.editorGroupService), this.listLabels = this.instantiationService.createInstance(CH, {
        onDidChangeVisibility: this.onDidChangeBodyVisibility
      }), this.list = this.instantiationService.createInstance(WV, "OpenEditors", e, t, [new MLm(this.keybindingService, this.instantiationService), new PLm(this.listLabels, this.instantiationService, this.keybindingService, this.configurationService)], {
        identityProvider: {
          getId: r => r instanceof HN ? r.getId() : r.id.toString()
        },
        dnd: this.dnd,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles,
        accessibilityProvider: new eyk()
      }), this._register(this.list), this._register(this.listLabels);
      let n = [];
      this.listRefreshScheduler = this._register(new sc(() => {
        if (!this.list) return;
        n = Oo(n);
        const r = this.list.length,
          s = this.getElements();
        this.list.splice(0, this.list.length, s), this.focusActiveEditor(), r !== this.list.length && this.updateSize(), this.needsRefresh = !1, (this.sortOrder === "alphabetical" || this.sortOrder === "fullPath") && s.forEach(o => {
          o instanceof HN && n.push(o.editor.onDidChangeLabel(() => this.listRefreshScheduler?.schedule()));
        });
      }, this.structuralRefreshDelay)), this.updateSize(), this.handleContextKeys(), this._register(this.list.onContextMenu(r => this.onListContextMenu(r))), this._register(this.list.onMouseMiddleClick(r => {
        if (r && r.element instanceof HN) {
          if (Bgs(r.element.group, r.element.editor, Jwn.MOUSE, this.editorGroupService.partOptions)) return;
          r.element.group.closeEditor(r.element.editor, {
            preserveFocus: !0
          });
        }
      })), this.bodyListeners.add(this.list.onDidOpen(r => {
        const s = r.element;
        if (s) {
          if (s instanceof HN) {
            if (k6(r.browserEvent) && r.browserEvent.button === 1) return;
            this.withActiveEditorFocusTrackingDisabled(() => {
              this.openEditor(s, {
                preserveFocus: r.editorOptions.preserveFocus,
                pinned: r.editorOptions.pinned,
                sideBySide: r.sideBySide
              });
            });
          } else this.withActiveEditorFocusTrackingDisabled(() => {
            this.editorGroupService.activateGroup(s), r.editorOptions.preserveFocus || s.focus();
          });
        } else return;
      })), this.listRefreshScheduler.schedule(0), this.bodyListeners.add(this.onDidChangeBodyVisibility(r => {
        r && this.needsRefresh && this.listRefreshScheduler?.schedule(0);
      }));
      const i = this.viewDescriptorService.getViewContainerModel(this.viewDescriptorService.getViewContainerByViewId(this.id));
      this.bodyListeners.add(i.onDidChangeAllViewDescriptors(() => {
        this.updateSize();
      }));
    }
    handleContextKeys() {
      if (!this.list) return;
      Urp.bindTo(this.list.contextKeyService), Dur.bindTo(this.list.contextKeyService);
      const e = kAt.bindTo(this.contextKeyService),
        t = Ykr.bindTo(this.contextKeyService),
        n = Waa.bindTo(this.contextKeyService),
        i = cnm.bindTo(this.contextKeyService),
        r = this.instantiationService.createInstance(Ru);
      this._register(r), this._register(this.list.onDidChangeFocus(s => {
        r.reset(), e.reset(), t.reset(), n.reset();
        const o = s.elements.length ? s.elements[0] : void 0;
        if (o instanceof HN) {
          const a = o.getResource();
          t.set(o.editor.isDirty() && !o.editor.isSaving()), n.set(!!o.editor.isReadonly()), r.set(a ?? null);
        } else o && e.set(!0);
      })), this._register(this.list.onDidChangeSelection(s => {
        const o = s.elements.every(a => {
          if (a instanceof HN) {
            const c = a.getResource();
            return c && (c.scheme === ft.untitled || this.fileService.hasProvider(c));
          }
          return !1;
        });
        i.set(o);
      }));
    }
    focus() {
      super.focus(), this.list?.domFocus();
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.list?.layout(e, t);
    }
    get showGroups() {
      return this.editorGroupService.groups.length > 1;
    }
    getElements() {
      return this.elements = [], this.editorGroupService.getGroups(2).forEach(e => {
        this.showGroups && this.elements.push(e);
        let t = e.editors.map(n => new HN(n, e));
        this.sortOrder === "alphabetical" ? t = t.sort((n, i) => HSo(n.editor.getName(), i.editor.getName())) : this.sortOrder === "fullPath" && (t = t.sort((n, i) => {
          const r = n.editor.resource,
            s = i.editor.resource;
          if (r === void 0 && s === void 0) return HSo(n.editor.getName(), i.editor.getName());
          if (r === void 0) return -1;
          if (s === void 0) return 1;
          {
            const o = r.scheme,
              a = s.scheme;
            return o !== ft.file && a !== ft.file ? Wfe.compare(r, s) : o !== ft.file ? -1 : a !== ft.file ? 1 : Wfe.compare(r, s);
          }
        })), this.elements.push(...t);
      }), this.elements;
    }
    getIndex(e, t) {
      return t ? this.elements.findIndex(n => n instanceof HN && n.editor === t && n.group.id === e.id) : this.elements.findIndex(n => !(n instanceof HN) && n.id === e.id);
    }
    openEditor(e, t) {
      e && (t.sideBySide && t.preserveFocus || this.editorGroupService.activateGroup(e.group), (t.sideBySide ? this.editorGroupService.sideGroup : e.group).openEditor(e.editor, t));
    }
    onListContextMenu(e) {
      if (!e.element) return;
      const t = e.element;
      this.contextMenuService.showContextMenu({
        menuId: Le.OpenEditorsContext,
        menuActionOptions: {
          shouldForwardArgs: !0,
          arg: t instanceof HN ? Cd.getOriginalUri(t.editor) : {}
        },
        contextKeyService: this.list?.contextKeyService,
        getAnchor: () => e.anchor,
        getActionsContext: () => t instanceof HN ? {
          groupId: t.groupId,
          editorIndex: t.group.getIndexOfEditor(t.editor)
        } : {
          groupId: t.id
        }
      });
    }
    withActiveEditorFocusTrackingDisabled(e) {
      this.blockFocusActiveEditorTracking = !0;
      try {
        e();
      } finally {
        this.blockFocusActiveEditorTracking = !1;
      }
    }
    focusActiveEditor() {
      if (!(!this.list || this.blockFocusActiveEditorTracking)) {
        if (this.list.length && this.editorGroupService.activeGroup) {
          const e = this.getIndex(this.editorGroupService.activeGroup, this.editorGroupService.activeGroup.activeEditor);
          if (e >= 0) {
            try {
              this.list.setFocus([e]), this.list.setSelection([e]), this.list.reveal(e);
            } catch {}
            return;
          }
        }
        this.list.setFocus([]), this.list.setSelection([]);
      }
    }
    onConfigurationChange(e) {
      e.affectsConfiguration("explorer.openEditors") && this.updateSize(), (e.affectsConfiguration("explorer.decorations") || e.affectsConfiguration("explorer.openEditors.sortOrder")) && (this.sortOrder = this.configurationService.getValue("explorer.openEditors.sortOrder"), this.dnd && (this.dnd.sortOrder = this.sortOrder), this.listRefreshScheduler?.schedule());
    }
    updateSize() {
      this.minimumBodySize = this.orientation === Ap.VERTICAL ? this.getMinExpandedBodySize() : 170, this.maximumBodySize = this.orientation === Ap.VERTICAL ? this.getMaxExpandedBodySize() : Number.POSITIVE_INFINITY;
    }
    updateDirtyIndicator(e) {
      if (e && e.isDirty() && !(e.capabilities & 2) && this.filesConfigurationService.hasShortAutoSaveDelay(e.resource)) return;
      const t = this.workingCopyService.dirtyCount;
      t === 0 ? this.dirtyCountElement.classList.add("hidden") : (this.dirtyCountElement.textContent = k(7314, null, t), this.dirtyCountElement.classList.remove("hidden"));
    }
    get elementCount() {
      return this.editorGroupService.groups.map(e => e.count).reduce((e, t) => e + t, this.showGroups ? this.editorGroupService.groups.length : 0);
    }
    getMaxExpandedBodySize() {
      let e = this.configurationService.getValue("explorer.openEditors.minVisible");
      return typeof e != "number" && (e = Dj.DEFAULT_MIN_VISIBLE_OPEN_EDITORS), this.viewDescriptorService.getViewContainerModel(this.viewDescriptorService.getViewContainerByViewId(this.id)).visibleViewDescriptors.length <= 1 ? Number.POSITIVE_INFINITY : Math.max(this.elementCount, e) * pEa.ITEM_HEIGHT;
    }
    getMinExpandedBodySize() {
      let e = this.configurationService.getValue("explorer.openEditors.visible");
      return typeof e != "number" && (e = Dj.DEFAULT_VISIBLE_OPEN_EDITORS), this.computeMinExpandedBodySize(e);
    }
    computeMinExpandedBodySize(e = Dj.DEFAULT_VISIBLE_OPEN_EDITORS) {
      return Math.min(Math.max(e, 1), this.elementCount) * pEa.ITEM_HEIGHT;
    }
    setStructuralRefreshDelay(e) {
      this.structuralRefreshDelay = e;
    }
    getOptimalWidth() {
      if (!this.list) return super.getOptimalWidth();
      const e = this.list.getHTMLElement(),
        t = [].slice.call(e.querySelectorAll(".open-editor > a"));
      return hrs(e, t);
    }
  };
Dj.DEFAULT_VISIBLE_OPEN_EDITORS = 9, Dj.DEFAULT_MIN_VISIBLE_OPEN_EDITORS = 0, Dj.ID = "workbench.explorer.openEditorsView", Dj.NAME = De(7317, "Open Editors"), Dj = re([C(1, wt), C(2, ah), C(3, Jo), C(4, ys), C(5, qt), C(6, Yr), C(7, Tn), C(8, Gr), C(9, jh), C(10, _a), C(11, VM), C(12, Zw), C(13, zs), C(14, Mi)], Dj);
var Jbk = class extends fA {
    async run(e) {
      if (this.editor) return super.run(e, {
        groupId: this.editor.groupId,
        editorIndex: this.editor.group.getIndexOfEditor(this.editor.editor)
      });
    }
  },
  ALm = class nng {
    getHeight(t) {
      return nng.ITEM_HEIGHT;
    }
    getTemplateId(t) {
      return t instanceof HN ? PLm.ID : MLm.ID;
    }
  };
ALm.ITEM_HEIGHT = 22;
var pEa = ALm,
  RLm = class ing {
    constructor(t, n) {
      this.keybindingService = t, this.instantiationService = n;
    }
    get templateId() {
      return ing.ID;
    }
    renderTemplate(t) {
      const n = Object.create(null);
      n.root = Ze(t, sxr(".editor-group")), n.name = Ze(n.root, sxr("span.name")), n.actionBar = new pm(t);
      const i = this.instantiationService.createInstance(wZn, wZn.ID, wZn.LABEL),
        r = this.keybindingService.lookupKeybinding(i.id);
      n.actionBar.push(i, {
        icon: !0,
        label: !1,
        keybinding: r ? r.getLabel() : void 0
      });
      const s = this.instantiationService.createInstance(RMt, RMt.ID, RMt.LABEL),
        o = this.keybindingService.lookupKeybinding(s.id);
      return n.actionBar.push(s, {
        icon: !0,
        label: !1,
        keybinding: o ? o.getLabel() : void 0
      }), n;
    }
    renderElement(t, n, i) {
      i.editorGroup = t, i.name.textContent = t.label, i.actionBar.context = {
        groupId: t.id
      };
    }
    disposeTemplate(t) {
      t.actionBar.dispose();
    }
  };
RLm.ID = "editorgroup";
var MLm = RLm,
  DLm = class rng {
    constructor(t, n, i, r) {
      this.labels = t, this.instantiationService = n, this.keybindingService = i, this.configurationService = r, this.closeEditorAction = this.instantiationService.createInstance(Qxt, Qxt.ID, Qxt.LABEL), this.unpinEditorAction = this.instantiationService.createInstance(EOe, EOe.ID, EOe.LABEL);
    }
    get templateId() {
      return rng.ID;
    }
    renderTemplate(t) {
      const n = Object.create(null);
      return n.container = t, n.actionRunner = new Jbk(), n.actionBar = new pm(t, {
        actionRunner: n.actionRunner
      }), n.root = this.labels.create(t), n;
    }
    renderElement(t, n, i) {
      const r = t.editor;
      i.actionRunner.editor = t, i.container.classList.toggle("dirty", r.isDirty() && !r.isSaving()), i.container.classList.toggle("sticky", t.isSticky()), i.root.setResource({
        resource: Cd.getOriginalUri(r, {
          supportSideBySide: Qd.BOTH
        }),
        name: r.getName(),
        description: r.getDescription(1)
      }, {
        italic: t.isPreview(),
        extraClasses: ["open-editor"].concat(t.editor.getLabelExtraClasses()),
        fileDecorations: this.configurationService.getValue().explorer.decorations,
        title: r.getTitle(2),
        icon: r.getIcon()
      });
      const s = t.isSticky() ? this.unpinEditorAction : this.closeEditorAction;
      i.actionBar.hasAction(s) || (i.actionBar.isEmpty() || i.actionBar.clear(), i.actionBar.push(s, {
        icon: !0,
        label: !1,
        keybinding: this.keybindingService.lookupKeybinding(s.id)?.getLabel()
      }));
    }
    disposeTemplate(t) {
      t.actionBar.dispose(), t.root.dispose(), t.actionRunner.dispose();
    }
  };
DLm.ID = "openeditor";
var PLm = DLm,
  LLm = class {
    constructor(e, t, n) {
      this.instantiationService = t, this.editorGroupService = n, this._sortOrder = e;
    }
    set sortOrder(e) {
      this._sortOrder = e;
    }
    get dropHandler() {
      return this.instantiationService.createInstance(qIt, {
        allowWorkspaceOpen: !1
      });
    }
    getDragURI(e) {
      if (e instanceof HN) {
        const t = e.getResource();
        if (t) return t.toString();
      }
      return null;
    }
    getDragLabel(e) {
      if (e.length > 1) return String(e.length);
      const t = e[0];
      return t instanceof HN ? t.editor.getName() : t.label;
    }
    onDragStart(e, t) {
      const n = e.elements,
        i = [];
      if (n) for (const r of n) r instanceof HN && i.push(r);
      i.length && this.instantiationService.invokeFunction(eWe, i, t);
    }
    onDragOver(e, t, n, i, r) {
      if (e instanceof L5t && !EXe(r, CM.FILES, T$.FILES)) return !1;
      if (this._sortOrder !== "editorOrder") return e instanceof vve ? !1 : {
        accept: !0,
        effect: {
          type: WMe.Move
        },
        feedback: [-1]
      };
      let s;
      switch (i) {
        case G3.TOP:
        case G3.CENTER_TOP:
          s = n === 0 && t instanceof ece ? Aue.After : Aue.Before;
          break;
        case G3.CENTER_BOTTOM:
        case G3.BOTTOM:
          s = Aue.After;
          break;
      }
      return {
        accept: !0,
        effect: {
          type: WMe.Move,
          position: s
        },
        feedback: [n]
      };
    }
    drop(e, t, n, i, r) {
      let s = t instanceof HN ? t.group : t || this.editorGroupService.groups[this.editorGroupService.count - 1],
        o = t instanceof HN ? t.group.getIndexOfEditor(t.editor) : 0;
      switch (i) {
        case G3.TOP:
        case G3.CENTER_TOP:
          t instanceof ece && s.index !== 0 && (s = this.editorGroupService.groups[s.index - 1], o = s.count);
          break;
        case G3.BOTTOM:
        case G3.CENTER_BOTTOM:
          t instanceof HN && o++;
          break;
      }
      if (e instanceof vve) {
        for (const a of e.elements) {
          const c = a.group.getIndexOfEditor(a.editor);
          a.group === s && c < o && o--, a.group.moveEditor(a.editor, s, {
            index: o,
            preserveFocus: !0
          }), o++;
        }
        this.editorGroupService.activateGroup(s);
      } else this.dropHandler.handleDrop(r, rn, () => s, () => s.focus(), {
        index: o
      });
    }
    dispose() {}
  };
re([Po], LLm.prototype, "dropHandler", null);
var eyk = class {
    getWidgetAriaLabel() {
      return k(7315, null);
    }
    getAriaLabel(e) {
      return e instanceof HN ? `${e.editor.getName()}, ${e.editor.getDescription()}` : e.ariaLabel;
    }
  },
  tyk = "workbench.action.toggleEditorGroupLayout";
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.toggleEditorGroupLayout",
      title: De(7318, "Toggle Vertical/Horizontal Editor Layout"),
      f1: !0,
      keybinding: {
        primary: Me.Shift | Me.Alt | ve.Digit0,
        mac: {
          primary: Me.CtrlCmd | Me.Alt | ve.Digit0
        },
        weight: 200
      },
      icon: Oe.editorLayout,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.and(he.equals("view", Dj.ID), oj),
        order: 10
      }
    });
  }
  async run(e) {
    const t = e.get(ys),
      n = t.orientation === 1 ? 0 : 1;
    t.setGroupOrientation(n), t.activeGroup.focus();
  }
}), Fn.appendMenuItem(Le.MenubarLayoutMenu, {
  group: "5_flip",
  command: {
    id: tyk,
    title: {
      ...De(7319, "Flip Layout"),
      mnemonicTitle: k(7316, null)
    }
  },
  order: 1
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.files.saveAll",
      title: mZy,
      f1: !0,
      icon: Oe.saveAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", Dj.ID),
        order: 20
      }
    });
  }
  async run(e) {
    await e.get(Wn).executeCommand(Haa);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "openEditors.closeAll",
      title: Pia.LABEL,
      f1: !1,
      icon: Oe.closeAll,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", Dj.ID),
        order: 30
      }
    });
  }
  async run(e) {
    const t = e.get(wt),
      n = new Pia();
    await t.invokeFunction(i => n.run(i));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "openEditors.newUntitledFile",
      title: De(7320, "New Untitled Text File"),
      f1: !1,
      icon: Oe.newFile,
      menu: {
        id: Le.ViewTitle,
        group: "navigation",
        when: he.equals("view", Dj.ID),
        order: 5
      }
    });
  }
  async run(e) {
    await e.get(Wn).executeCommand(wAt);
  }
}), Vn(), nt(), mc(), di(), dn(), us(), bd(), ka(), we(), ms(), ep(), Hr(), pr(), bp(), wm(), Id(), sf(), qn(), Si(), hh(), wi(), ob(), Em(), $i(), Gx(), Op(), Jt(), Xn();
var mEa = Fi("explorer-view-icon", Oe.files, k(7271, null)),
  nyk = Fi("open-editors-view-icon", Oe.book, k(7272, null)),
  CZn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.workspaceContextService = e, this.configurationService = t, this.instantiationService = s, i.withProgress({
        location: 1
      }, () => e.getCompleteWorkspace()).finally(() => {
        this.registerViews(), this._register(e.onDidChangeWorkbenchState(() => this.registerViews())), this._register(e.onDidChangeWorkspaceFolders(() => this.registerViews()));
      });
    }
    registerViews() {
      Vl("code/willRegisterExplorerViews");
      const e = Nct.getViews(TZn),
        t = [],
        n = [],
        i = this.createOpenEditorsViewDescriptor();
      e.some(c => c.id === i.id) || t.push(i);
      const r = this.createExplorerViewDescriptor(),
        s = e.find(c => c.id === r.id),
        o = this.createEmptyViewDescriptor(),
        a = e.find(c => c.id === o.id);
      this.workspaceContextService.getWorkbenchState() === 1 || this.workspaceContextService.getWorkspace().folders.length === 0 ? (s && n.push(s), a || t.push(o)) : (a && n.push(a), s || t.push(r)), n.length && Nct.deregisterViews(n, TZn), t.length && Nct.registerViews(t, TZn), Vl("code/didRegisterExplorerViews");
    }
    createOpenEditorsViewDescriptor() {
      return {
        id: Dj.ID,
        name: Dj.NAME,
        ctorDescriptor: new uc(Dj),
        containerIcon: nyk,
        order: 0,
        canToggleVisibility: !0,
        canMoveView: !0,
        collapsed: !1,
        hideByDefault: !0,
        focusCommand: {
          id: "workbench.files.action.focusOpenEditorsView",
          keybindings: {
            primary: Js(Pd, ve.KeyE),
            mac: {
              primary: Js(Th, ve.KeyE)
            }
          }
        }
      };
    }
    createEmptyViewDescriptor() {
      return {
        id: Ome.ID,
        name: Ome.NAME,
        containerIcon: mEa,
        ctorDescriptor: new uc(Ome),
        order: 1,
        canToggleVisibility: !0,
        focusCommand: {
          id: "workbench.explorer.fileView.focus"
        }
      };
    }
    createExplorerViewDescriptor() {
      return {
        id: kH,
        name: De(7282, "Folders"),
        containerIcon: mEa,
        ctorDescriptor: new uc(dje),
        order: 1,
        canMoveView: !0,
        canToggleVisibility: !1,
        focusCommand: {
          id: "workbench.explorer.fileView.focus"
        }
      };
    }
  };
CZn.ID = "workbench.contrib.explorerViewletViews", CZn = re([C(0, ei), C(1, qt), C(2, Tn), C(3, Om), C(4, Wn), C(5, wt)], CZn);
var gEa = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(lj, {
      mergeViewWithContainerWhenSingleView: !0
    }, r, i, e, a, c, o, n, t, l, u), this.viewletVisibleContextKey = Mur.bindTo(s), this._register(this.contextService.onDidChangeWorkspaceName(h => this.updateTitleArea()));
  }
  create(e) {
    super.create(e), e.classList.add("explorer-viewlet");
  }
  createView(e, t) {
    return e.id === kH ? this.instantiationService.createInstance(dje, {
      ...t,
      delegate: {
        willOpenElement: n => {
          if (!k6(n)) return;
          const i = this.getOpenEditorsView();
          if (i) {
            let r = 0;
            this.configurationService.getValue().workbench?.editor?.enablePreview && (r = 250), i.setStructuralRefreshDelay(r);
          }
        },
        didOpenElement: n => {
          if (!k6(n)) return;
          this.getOpenEditorsView()?.setStructuralRefreshDelay(0);
        }
      }
    }) : super.createView(e, t);
  }
  getExplorerView() {
    return this.getView(kH);
  }
  getOpenEditorsView() {
    return this.getView(Dj.ID);
  }
  setVisible(e) {
    this.viewletVisibleContextKey.set(e), super.setVisible(e);
  }
  focus() {
    const e = this.getView(kH);
    e && this.panes.every(t => !t.isExpanded()) && e.setExpanded(!0), e?.isExpanded() ? e.focus() : super.focus();
  }
};
gEa = re([C(0, Vc), C(1, ei), C(2, _n), C(3, qt), C(4, wt), C(5, Tn), C(6, Gr), C(7, Jo), C(8, Ua), C(9, ah), C(10, Gn)], gEa);
var iyk = yn.as(Am.ViewContainersRegistry),
  TZn = iyk.registerViewContainer({
    id: lj,
    title: De(7283, "Explorer"),
    ctorDescriptor: new uc(gEa),
    storageId: "workbench.explorer.views.state",
    icon: mEa,
    alwaysUseContainerInfo: !0,
    hideIfEmpty: !0,
    order: 0,
    openCommandActionDescriptor: {
      id: lj,
      title: De(7284, "Explorer"),
      mnemonicTitle: k(7273, null),
      keybindings: {
        primary: Me.CtrlCmd | Me.Shift | ve.KeyE
      },
      order: 0
    }
  }, 0, {
    isDefault: !0
  }),
  fEa = k(7274, null),
  ryk = k(7275, null),
  syk = k(7276, null),
  oyk = `[${fEa}](command:${Yna.ID})`,
  ayk = `[${ryk}](command:${Yna.ID})`,
  vEa = `[${fEa}](command:${Di ? zxt.ID : ZJt.ID})`,
  cyk = `[${fEa}](command:${Lyr.ID})`,
  lyk = `[${syk}](command:${qxt.ID})`,
  Nct = yn.as(Am.ViewsRegistry);
Nct.registerViewWelcomeContent(Ome.ID, {
  content: k(7277, null, oyk),
  when: he.and(Ry.isEqualTo("workspace"), u2e),
  group: $be.Open,
  order: 1
}), Nct.registerViewWelcomeContent(Ome.ID, {
  content: k(7278, null, cyk, lyk),
  when: he.and(Ry.isEqualTo("workspace"), u2e.toNegated()),
  group: $be.Open,
  order: 1
}), Nct.registerViewWelcomeContent(Ome.ID, {
  content: k(7279, null, vEa),
  when: he.and(Ry.notEqualsTo("workspace"), d2e.notEqualsTo(""), HV.toNegated()),
  group: $be.Open,
  order: 1
}), Nct.registerViewWelcomeContent(Ome.ID, {
  content: k(7280, null, vEa, ayk),
  when: he.and(he.has("editorIsOpen"), he.or(he.and(Ry.notEqualsTo("workspace"), d2e.isEqualTo("")), he.and(Ry.notEqualsTo("workspace"), HV))),
  group: $be.Open,
  order: 1
}), Nct.registerViewWelcomeContent(Ome.ID, {
  content: k(7281, null, vEa),
  when: he.and(he.has("editorIsOpen")?.negate(), he.or(he.and(Ry.notEqualsTo("workspace"), d2e.isEqualTo("")), he.and(Ry.notEqualsTo("workspace"), HV))),
  group: $be.Open,
  order: 1
}), ls(CZn.ID, CZn, ds.BlockStartup), xi.registerCommand({
  id: Vkr,
  handler: async (e, t) => {
    const n = e.get(Oc),
      i = e.get(ei),
      r = e.get(tk),
      s = e.get(hn),
      o = e.get(fu),
      a = fen(t, s, o);
    if (a && i.isInsideWorkspace(a)) {
      const c = await n.openView(kH, !1);
      if (c) {
        const l = c.autoReveal;
        c.autoReveal = !1, c.setExpanded(!0), await r.select(a, "force"), c.focus(), c.autoReveal = l;
      }
    } else {
      const c = n.getViewWithId(Dj.ID);
      c && (c.setExpanded(!0), c.focus());
    }
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 210,
  when: he.and(iQ, WXt, Pur.negate()),
  primary: ve.LeftArrow,
  id: fZy,
  handler: e => {
    const n = e.get(UC).getActivePaneComposite(0);
    if (n?.getId() !== lj) return;
    n.getViewPaneContainer().getExplorerView().previousCompressedStat();
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 210,
  when: he.and(iQ, WXt, Lur.negate()),
  primary: ve.RightArrow,
  id: vZy,
  handler: e => {
    const n = e.get(UC).getActivePaneComposite(0);
    if (n?.getId() !== lj) return;
    n.getViewPaneContainer().getExplorerView().nextCompressedStat();
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 210,
  when: he.and(iQ, WXt, Pur.negate()),
  primary: ve.Home,
  id: _Zy,
  handler: e => {
    const n = e.get(UC).getActivePaneComposite(0);
    if (n?.getId() !== lj) return;
    n.getViewPaneContainer().getExplorerView().firstCompressedStat();
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 210,
  when: he.and(iQ, WXt, Lur.negate()),
  primary: ve.End,
  id: bZy,
  handler: e => {
    const n = e.get(UC).getActivePaneComposite(0);
    if (n?.getId() !== lj) return;
    n.getViewPaneContainer().getExplorerView().lastCompressedStat();
  }
}), I(), ut(), ni(), Hr(), I(), ut(), Nc(), j8(), AF(), Ul(), nt(), di(), UA(), Lp(), GS(), wi(), dn(), Wi(), ob(), Hr(), qn(), jl(), l2e(), zXt(), hi(), tr(), wd(), $i(), Gc(), xu(), Ui(), we(), tf(), kd(), E$(), Dg(), ul(), ii(), zo(), xD(), t_(), Sn(), jc(), Em();
var uyk = (e, t, n) => {
    if (Array.isArray(t)) {
      const i = e.get(ec),
        r = e.get(rv);
      t = t.map(s => nQi(s) && s.workspaceUri.scheme === ft.untitled ? {
        workspaceUri: Zr(r.untitledWorkspacesHome, s.workspaceUri.path, Ujc)
      } : s), i.openWindow(t, n);
    }
  },
  dyk = (e, t) => {
    e.get(ec).openWindow(t);
  };
rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: Hrp,
  primary: Me.CtrlCmd | ve.Enter,
  mac: {
    primary: Me.WinCtrl | ve.Enter
  },
  id: Jtm,
  handler: async (e, t) => {
    const n = e.get(hn),
      i = e.get(Mi),
      r = e.get(tk),
      s = LWe(t, e.get(fu), n, e.get(ys), r);
    if (s.length) {
      const o = s.filter(h => h.scheme === ft.untitled),
        a = s.filter(h => h.scheme !== ft.untitled),
        u = (await Promise.all(a.map(async h => {
          const p = r.findClosest(h);
          return p || (await i.stat(h));
        }))).filter(h => !h.isDirectory).map(h => ({
          resource: h.resource,
          options: {
            pinned: !0
          }
        })).concat(...o.map(h => ({
          resource: h,
          options: {
            pinned: !0
          }
        })));
      await n.openEditors(u, cb);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  weight: 210,
  when: he.and(iQ, lP.toNegated()),
  primary: ve.Enter,
  mac: {
    primary: Me.CtrlCmd | ve.DownArrow
  },
  id: "explorer.openAndPassFocus",
  handler: async (e, t) => {
    const n = e.get(hn),
      r = e.get(tk).getContext(!0);
    r.length && (await n.openEditors(r.map(s => ({
      resource: s.resource,
      options: {
        preserveFocus: !1,
        pinned: !0
      }
    }))));
  }
});
var _Ea = "showModifications",
  Oct = [];
rs.registerCommandAndKeybindingRule({
  id: Uaa,
  when: void 0,
  weight: 200,
  primary: Js(Pd, ve.KeyD),
  mac: {
    primary: Js(Th, ve.KeyD)
  },
  handler: async (e, t) => {
    const n = e.get(wt),
      i = e.get(wc),
      r = e.get(hn),
      s = e.get(Mi),
      o = e.get(fu);
    let a = !1;
    if (Oct.length === 0) {
      a = !0;
      const l = n.createInstance(I2e);
      Oct.push(l), Oct.push(i.registerTextModelContentProvider(_Ea, l));
    }
    const c = fen(t, r, o);
    if (c && s.hasProvider(c)) {
      const l = _o(c),
        u = k(7111, null, l, l);
      try {
        await I2e.open(c, _Ea, u, r, {
          pinned: !0
        }), a && Oct.push(r.onDidVisibleEditorsChange(() => {
          r.editors.some(h => !!Cd.getCanonicalUri(h, {
            supportSideBySide: Qd.SECONDARY,
            filterByScheme: _Ea
          })) || (Oct = Oo(Oct));
        }));
      } catch {
        Oct = Oo(Oct);
      }
    }
  }
});
var bEa, yEa;
xi.registerCommand({
  id: tnm,
  handler: (e, t) => {
    bEa = fen(t, e.get(hn), e.get(fu)), yEa || (yEa = Gaa.bindTo(e.get(Tn))), yEa.set(!0);
  }
}), xi.registerCommand({
  id: nnm,
  handler: async (e, t) => {
    const n = e.get(hn),
      i = LWe(t, e.get(fu), n, e.get(ys), e.get(tk));
    return i.length === 2 ? n.openEditor({
      original: {
        resource: i[0]
      },
      modified: {
        resource: i[1]
      },
      options: {
        pinned: !0
      }
    }) : !0;
  }
}), xi.registerCommand({
  id: inm,
  handler: (e, t) => {
    const n = e.get(hn),
      i = fen(t, n, e.get(fu));
    bEa && i && n.openEditor({
      original: {
        resource: bEa
      },
      modified: {
        resource: i
      },
      options: {
        pinned: !0
      }
    });
  }
});
async function SEa(e, t, n, i, r) {
  if (e.length) {
    const s = Ho ? `\r
` : `
`;
    let o;
    const a = t ? "explorer.copyRelativePathSeparator" : "explorer.copyPathSeparator",
      c = r.getValue(a);
    (c === "/" || c === "\\") && (o = c);
    const l = e.map(u => i.getUriLabel(u, {
      relative: t,
      noPrefix: !0,
      separator: o
    })).join(s);
    await n.writeText(l);
  }
}
var NLm = async (e, t) => {
  const n = LWe(t, e.get(fu), e.get(hn), e.get(ys), e.get(tk));
  await SEa(n, !1, e.get(Fu), e.get(pc), e.get(qt));
};
rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: mn.focus.toNegated(),
  primary: Me.CtrlCmd | Me.Alt | ve.KeyC,
  win: {
    primary: Me.Shift | Me.Alt | ve.KeyC
  },
  id: zen,
  handler: NLm
}), rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: mn.focus,
  primary: Js(Pd, Me.CtrlCmd | Me.Alt | ve.KeyC),
  mac: {
    primary: Js(Th, Me.CtrlCmd | Me.Alt | ve.KeyC)
  },
  win: {
    primary: Me.Shift | Me.Alt | ve.KeyC
  },
  id: zen,
  handler: NLm
});
var OLm = async (e, t) => {
  const n = LWe(t, e.get(fu), e.get(hn), e.get(ys), e.get(tk));
  await SEa(n, !0, e.get(Fu), e.get(pc), e.get(qt));
};