gDt = re([C(0, Z_), C(1, zb), C(2, Tye), C(3, FYt), C(4, Mc), C(5, jh), C(6, ec), C(7, Ko), C(8, zs), C(9, wt)], gDt), ID(), Ff(), Si(), I(), QO(), Ct(), Jt(), we(), Ff();
var R8m = class extends mR {
  constructor(e) {
    super(), this._onDidSelect = this._register(new be()), this.onDidSelect = this._onDidSelect.event, this.items = [], this.buttons = this._register(new fo()), this.hoverDelegate = e.hoverDelegate ?? this._register(PV()), this.domNode = ze(".monaco-custom-radio"), this.domNode.setAttribute("role", "radio"), this.setItems(e.items);
  }
  setItems(e) {
    this.buttons.clearAndDisposeAll(), this.items = e, this.activeItem = this.items.find(t => t.isActive) ?? this.items[0];
    for (let t = 0; t < this.items.length; t++) {
      const n = this.items[t],
        i = new We(),
        r = i.add(new Kx(this.domNode, {
          hoverDelegate: this.hoverDelegate,
          title: n.tooltip,
          supportIcons: !0
        }));
      r.enabled = !n.disabled, i.add(r.onDidClick(() => {
        this.activeItem !== n && (this.activeItem = n, this.updateButtons(), this._onDidSelect.fire(t));
      })), this.buttons.set(r, {
        item: n,
        dispose: () => i.dispose()
      });
    }
    this.updateButtons();
  }
  setActiveItem(e) {
    if (e < 0 || e >= this.items.length) throw new Error("Invalid Index");
    this.activeItem = this.items[e], this.updateButtons();
  }
  setEnabled(e) {
    for (const [t] of this.buttons) t.enabled = e;
  }
  updateButtons() {
    let e = !1;
    for (const [t, {
      item: n
    }] of this.buttons) {
      const i = e;
      e = n === this.activeItem, t.element.classList.toggle("active", e), t.element.classList.toggle("previous-active", i), t.label = n.text;
    }
  }
};
kg(), S$(), ul(), xu(), hi(), ga(), wI(), aT(), tg(), hh(), d0e();
var kjk = Fi("profiles-editor-edit-folder", Oe.edit, k(11488, null)),
  wjk = Fi("profiles-editor-remove-folder", Oe.close, k(11489, null)),
  Cjk = Nt("profiles.sashBorder", Az, k(11490, null)),
  j2a = h0e({
    listActiveSelectionBackground: Fh,
    listActiveSelectionForeground: pd,
    listFocusAndSelectionBackground: Fh,
    listFocusAndSelectionForeground: pd,
    listFocusBackground: Fh,
    listFocusForeground: pd,
    listHoverForeground: pd,
    listHoverBackground: Fh,
    listHoverOutline: Fh,
    listFocusOutline: Fh,
    listInactiveSelectionBackground: Fh,
    listInactiveSelectionForeground: pd,
    listInactiveFocusBackground: Fh,
    listInactiveFocusOutline: Fh,
    treeIndentGuidesStroke: void 0,
    treeInactiveIndentGuidesStroke: void 0,
    tableOddRowsBackgroundColor: Fh
  }),
  Son = class extends jx {
    constructor(e, t, n, i, r, s, o) {
      super(Son.ID, e, t, n), this.quickInputService = i, this.fileDialogService = r, this.contextMenuService = s, this.instantiationService = o, this.newProfileButtonListeners = this._register(new We()), this.modelListeners = this._register(new We()), this.templates = [];
    }
    layout(e, t) {
      if (this.container && this.splitView) {
        const n = e.height - 20;
        this.splitView.layout(this.container?.clientWidth, n), this.splitView.el.style.height = `${n}px`;
      }
    }
    createEditor(e) {
      this.container = Ze(e, ze(".profiles-editor"));
      const t = Ze(this.container, ze(".sidebar-view")),
        n = Ze(t, ze(".sidebar-container")),
        i = Ze(this.container, ze(".contents-view")),
        r = Ze(i, ze(".contents-container"));
      this.profileWidget = this._register(this.instantiationService.createInstance(q2a, r)), this.splitView = new $V(this.container, {
        orientation: Ap.HORIZONTAL,
        proportionalLayout: !0
      }), this.renderSidebar(n), this.splitView.addView({
        onDidChange: It.None,
        element: t,
        minimumSize: 200,
        maximumSize: 350,
        layout: (s, o, a) => {
          if (t.style.width = `${s}px`, a && this.profilesList) {
            const c = a - 40 - 15;
            this.profilesList.getHTMLElement().style.height = `${c}px`, this.profilesList.layout(c, s);
          }
        }
      }, 300, void 0, !0), this.splitView.addView({
        onDidChange: It.None,
        element: i,
        minimumSize: 550,
        maximumSize: Number.POSITIVE_INFINITY,
        layout: (s, o, a) => {
          i.style.width = `${s}px`, a && this.profileWidget?.layout(new Pc(s, a));
        }
      }, _R.Distribute, void 0, !0), this.registerListeners(), this.updateStyles();
    }
    updateStyles() {
      const e = this.theme.getColor(Cjk);
      this.splitView?.style({
        separatorBorder: e
      });
    }
    renderSidebar(e) {
      this.renderNewProfileButton(Ze(e, ze(".new-profile-button")));
      const t = this.instantiationService.createInstance(V2a),
        n = new Tjk();
      this.profilesList = this._register(this.instantiationService.createInstance(WV, "ProfilesList", Ze(e, ze(".profiles-list")), n, [t], {
        multipleSelectionSupport: !1,
        setRowLineHeight: !1,
        horizontalScrolling: !1,
        accessibilityProvider: {
          getAriaLabel(i) {
            return i?.name ?? "";
          },
          getWidgetAriaLabel() {
            return k(11491, null);
          }
        },
        openOnSingleClick: !0,
        identityProvider: {
          getId(i) {
            return i instanceof kP ? i.profile.id : i.name;
          }
        },
        alwaysConsumeMouseWheel: !1
      }));
    }
    renderNewProfileButton(e) {
      const t = this._register(new tHn(e, {
        actions: {
          getActions: () => {
            const n = [];
            return this.templates.length && (n.push(new oN("from.template", k(11492, null), this.getCreateFromTemplateActions())), n.push(new Jc())), n.push(uh({
              id: "importProfile",
              label: k(11493, null),
              run: () => this.importProfile()
            })), n;
          }
        },
        addPrimaryActionToDropdown: !1,
        contextMenuProvider: this.contextMenuService,
        supportIcons: !0,
        ...RI
      }));
      t.label = k(11494, null), this.newProfileButtonListeners.clear(), this.newProfileButtonListeners.add(t.onDidClick(n => this.createNewProfile()));
    }
    getCreateFromTemplateActions() {
      return this.templates.map(e => uh({
        id: `template:${e.url}`,
        label: e.name,
        run: () => this.createNewProfile(Ae.parse(e.url))
      }));
    }
    registerListeners() {
      this.profilesList && (this._register(this.profilesList.onDidChangeSelection(e => {
        const [t] = e.elements;
        t instanceof t3e && this.profileWidget?.render(t);
      })), this._register(this.profilesList.onContextMenu(e => {
        const t = [];
        e.element || t.push(...this.getTreeContextMenuActions()), e.element instanceof t3e && t.push(...e.element.actions[1]), t.length && this.contextMenuService.showContextMenu({
          getAnchor: () => e.anchor,
          getActions: () => t,
          getActionsContext: () => e.element
        });
      })), this._register(this.profilesList.onMouseDblClick(e => {
        e.element || this.createNewProfile();
      })));
    }
    getTreeContextMenuActions() {
      const e = [];
      e.push(uh({
        id: "newProfile",
        label: k(11495, null),
        run: () => this.createNewProfile()
      }));
      const t = this.getCreateFromTemplateActions();
      return t.length && e.push(new oN("from.template", k(11496, null), t)), e.push(new Jc()), e.push(uh({
        id: "importProfile",
        label: k(11497, null),
        run: () => this.importProfile()
      })), e;
    }
    async importProfile() {
      const e = new We(),
        t = e.add(this.quickInputService.createQuickPick()),
        n = i => {
          const r = [];
          i && r.push({
            label: t.value,
            description: k(11498, null)
          }), r.push({
            label: k(11499, null)
          }), t.items = r;
        };
      t.title = k(11500, null), t.placeholder = k(11501, null), t.ignoreFocusOut = !0, e.add(t.onDidChangeValue(n)), n(), t.matchOnLabel = !1, t.matchOnDescription = !1, e.add(t.onDidAccept(async () => {
        t.hide();
        const i = t.selectedItems[0];
        if (!i) return;
        const r = i.label === t.value ? Ae.parse(t.value) : await this.getProfileUriFromFileSystem();
        r && this.createNewProfile(r);
      })), e.add(t.onDidHide(() => e.dispose())), t.show();
    }
    async createNewProfile(e) {
      await this.model?.createNewProfile(e);
    }
    selectProfile(e) {
      const t = this.model?.profiles.findIndex(n => n instanceof kP && n.profile.id === e.id);
      t !== void 0 && t >= 0 && this.profilesList?.setSelection([t]);
    }
    async getProfileUriFromFileSystem() {
      const e = await this.fileDialogService.showOpenDialog({
        canSelectFolders: !1,
        canSelectFiles: !0,
        canSelectMany: !1,
        filters: ucr,
        title: k(11502, null)
      });
      return e ? e[0] : null;
    }
    async setInput(e, t, n, i) {
      await super.setInput(e, t, n, i), this.model = await e.resolve(), this.model.getTemplates().then(r => {
        this.templates = r, this.profileWidget && (this.profileWidget.templates = r);
      }), this.updateProfilesList(), this.modelListeners.clear(), this.modelListeners.add(this.model.onDidChange(r => this.updateProfilesList(r)));
    }
    focus() {
      super.focus(), this.profilesList?.domFocus();
    }
    updateProfilesList(e) {
      if (!this.model) return;
      const t = this.profilesList?.getSelection()?.[0],
        n = t !== void 0 ? this.profilesList?.element(t) : void 0;
      if (this.profilesList?.splice(0, this.profilesList.length, this.model.profiles), e) this.profilesList?.setSelection([this.model.profiles.indexOf(e)]);else if (n) {
        if (!this.model.profiles.includes(n)) {
          const i = this.model.profiles.find(r => r.name === n.name) ?? this.model.profiles[0];
          i && this.profilesList?.setSelection([this.model.profiles.indexOf(i)]);
        }
      } else {
        const i = this.model.profiles.find(r => r.active) ?? this.model.profiles[0];
        i && this.profilesList?.setSelection([this.model.profiles.indexOf(i)]);
      }
    }
  };
Son.ID = "workbench.editor.userDataProfiles", Son = re([C(1, Gr), C(2, _n), C(3, Vs), C(4, Uf), C(5, Jo), C(6, wt)], Son);
var Tjk = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId() {
      return "profileListElement";
    }
  },
  V2a = class {
    constructor(e) {
      this.instantiationService = e, this.templateId = "profileListElement";
    }
    renderTemplate(e) {
      const t = new We(),
        n = new We();
      e.classList.add("profile-list-item");
      const i = Ze(e, ze(".profile-list-item-icon")),
        r = Ze(e, ze(".profile-list-item-label")),
        s = Ze(e, ze(`span${Ft.asCSSSelector(Oe.circleFilled)}`)),
        o = Ze(e, ze(".profile-list-item-description"));
      Ze(o, ze(`span${Ft.asCSSSelector(Oe.check)}`), ze("span", void 0, k(11503, null)));
      const a = Ze(e, ze(".profile-tree-item-actions-container")),
        c = t.add(this.instantiationService.createInstance(MI, a, {
          hoverDelegate: t.add(PV()),
          highlightToggledItems: !0
        }));
      return {
        label: r,
        icon: i,
        dirty: s,
        description: o,
        actionBar: c,
        disposables: t,
        elementDisposables: n
      };
    }
    renderElement(e, t, n, i) {
      n.elementDisposables.clear(), n.label.textContent = e.name, n.label.classList.toggle("new-profile", e instanceof gK), n.icon.className = Ft.asClassName(e.icon ? Ft.fromId(e.icon) : JAt), n.dirty.classList.toggle("hide", !(e instanceof gK)), n.description.classList.toggle("hide", !e.active), n.elementDisposables.add(e.onDidChange(o => {
        o.name && (n.label.textContent = e.name), o.icon && (e.icon ? n.icon.className = Ft.asClassName(Ft.fromId(e.icon)) : n.icon.className = "hide"), o.active && n.description.classList.toggle("hide", !e.active);
      }));
      const r = () => n.actionBar.setActions(e.actions[0].filter(o => o.enabled), e.actions[1].filter(o => o.enabled));
      r();
      const s = [];
      for (const o of e.actions.flat()) o instanceof dr && s.push(o.onDidChange);
      n.elementDisposables.add(It.any(...s)(o => {
        o.enabled !== void 0 && r();
      }));
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.disposables.dispose(), e.elementDisposables.dispose();
    }
  };
V2a = re([C(0, wt)], V2a);
var q2a = class extends Ee {
  constructor(e, t, n) {
    super(), this.editorProgressService = t, this.instantiationService = n, this._profileElement = this._register(new on()), this.layoutParticipants = [];
    const i = Ze(e, ze(".profile-header")),
      r = Ze(i, ze(".profile-title-container"));
    this.profileTitle = Ze(r, ze(""));
    const s = Ze(e, ze(".profile-body")),
      o = new Ejk(),
      a = this._register(this.instantiationService.createInstance(Q2a)),
      c = this._register(this.instantiationService.createInstance(J2a));
    this.layoutParticipants.push(c), this.copyFromProfileRenderer = this._register(this.instantiationService.createInstance(Z2a)), this.profileTreeContainer = Ze(s, ze(".profile-tree")), this.profileTree = this._register(this.instantiationService.createInstance(qU, "ProfileEditor-Tree", this.profileTreeContainer, o, [this._register(this.instantiationService.createInstance(K2a)), this._register(this.instantiationService.createInstance(Y2a)), this._register(this.instantiationService.createInstance(X2a)), this._register(this.instantiationService.createInstance(Ajk)), this.copyFromProfileRenderer, a, c], this.instantiationService.createInstance(Ijk), {
      multipleSelectionSupport: !1,
      horizontalScrolling: !1,
      accessibilityProvider: {
        getAriaLabel(l) {
          return l?.element ?? "";
        },
        getWidgetAriaLabel() {
          return "";
        }
      },
      identityProvider: {
        getId(l) {
          return l.element;
        }
      },
      expandOnlyOnTwistieClick: !0,
      renderIndentGuides: gvt.None,
      enableStickyScroll: !1,
      openOnSingleClick: !1,
      setRowLineHeight: !1,
      supportDynamicHeights: !0,
      alwaysConsumeMouseWheel: !1
    })), this.profileTree.style(j2a), this._register(a.onDidChangeContentHeight(l => this.profileTree.updateElementHeight(l, void 0))), this._register(c.onDidChangeContentHeight(l => this.profileTree.updateElementHeight(l, void 0))), this._register(a.onDidChangeSelection(l => {
      l.selected && (this.profileTree.setFocus([]), this.profileTree.setSelection([]));
    })), this._register(this.profileTree.onDidChangeContentHeight(l => {
      this.dimension && this.layout(this.dimension);
    })), this._register(this.profileTree.onDidChangeSelection(l => {
      l.elements.length && a.clearSelection();
    })), this.buttonContainer = Ze(s, ze(".profile-row-container.profile-button-container"));
  }
  set templates(e) {
    this.copyFromProfileRenderer.setTemplates(e), this.profileTree.rerender();
  }
  layout(e) {
    this.dimension = e;
    const t = this.profileTree.contentHeight,
      n = Math.min(t, e.height - (this._profileElement.value?.element instanceof gK ? 116 : 54));
    this.profileTreeContainer.style.height = `${n}px`, this.profileTree.layout(n, e.width);
    for (const i of this.layoutParticipants) i.layout();
  }
  render(e) {
    if (this._profileElement.value?.element === e) return;
    this._profileElement.value?.element instanceof kP && this._profileElement.value.element.reset(), this.profileTree.setInput(e);
    const t = new We();
    this._profileElement.value = {
      element: e,
      dispose: () => t.dispose()
    }, this.profileTitle.textContent = e.name, t.add(e.onDidChange(r => {
      r.name && (this.profileTitle.textContent = e.name);
    }));
    const [n, i] = e.titleButtons;
    if (n?.length || i?.length) {
      if (this.buttonContainer.classList.remove("hide"), i?.length) for (const r of i) {
        const s = t.add(new Kx(this.buttonContainer, {
          ...RI,
          secondary: !0
        }));
        s.label = r.label, s.enabled = r.enabled, t.add(s.onDidClick(() => this.editorProgressService.showWhile(r.run()))), t.add(r.onDidChange(o => {
          dm(o.enabled) || (s.enabled = r.enabled), dm(o.label) || (s.label = r.label);
        }));
      }
      if (n?.length) for (const r of n) {
        const s = t.add(new Kx(this.buttonContainer, {
          ...RI
        }));
        s.label = r.label, s.enabled = r.enabled, t.add(s.onDidClick(() => this.editorProgressService.showWhile(r.run()))), t.add(r.onDidChange(o => {
          dm(o.enabled) || (s.enabled = r.enabled), dm(o.label) || (s.label = r.label);
        })), t.add(e.onDidChange(o => {
          o.message && (s.setTitle(e.message ?? r.label), s.element.classList.toggle("error", !!e.message));
        }));
      }
    } else this.buttonContainer.classList.add("hide");
    e instanceof gK && this.profileTree.focusFirst(), this.dimension && this.layout(this.dimension);
  }
};
q2a = re([C(1, _2), C(2, wt)], q2a);
var Ejk = class extends F0i {
    getTemplateId({
      element: e
    }) {
      return e;
    }
    hasDynamicHeight({
      element: e
    }) {
      return e === "contents" || e === "workspaces";
    }
    estimateHeight({
      element: e,
      root: t
    }) {
      switch (e) {
        case "name":
          return 72;
        case "icon":
          return 68;
        case "copyFrom":
          return 90;
        case "useForCurrent":
        case "useAsDefault":
          return 68;
        case "contents":
          return 258;
        case "workspaces":
          return (t.workspaces ? t.workspaces.length * 24 + 30 : 0) + 112;
      }
    }
  },
  Ijk = class {
    hasChildren(e) {
      return e instanceof t3e;
    }
    async getChildren(e) {
      if (e instanceof t3e) {
        const t = [];
        return e instanceof gK ? (t.push({
          element: "name",
          root: e
        }), t.push({
          element: "icon",
          root: e
        }), t.push({
          element: "copyFrom",
          root: e
        }), t.push({
          element: "contents",
          root: e
        })) : e instanceof kP && (t.push({
          element: "name",
          root: e
        }), t.push({
          element: "icon",
          root: e
        }), t.push({
          element: "useAsDefault",
          root: e
        }), t.push({
          element: "contents",
          root: e
        }), t.push({
          element: "workspaces",
          root: e
        })), t;
      }
      return [];
    }
  },
  xjk = class {
    getTemplateId(e) {
      return e.element.resourceType ? e.root instanceof gK ? won.TEMPLATE_ID : kon.TEMPLATE_ID : Con.TEMPLATE_ID;
    }
    getHeight(e) {
      return 24;
    }
  },
  z2a = class {
    constructor(e) {
      this.editorProgressService = e;
    }
    hasChildren(e) {
      if (e instanceof t3e) return !0;
      if (e.element.resourceType) {
        if (e.element.resourceType !== "extensions" && e.element.resourceType !== "snippets") return !1;
        if (e.root instanceof gK) {
          const t = e.element.resourceType;
          if (e.root.getFlag(t)) return !0;
          if (!e.root.hasResource(t) || e.root.copyFrom === void 0 || !e.root.getCopyFlag(t)) return !1;
        }
        return !0;
      }
      return !1;
    }
    async getChildren(e) {
      if (e instanceof t3e) return (await e.getChildren()).map(n => ({
        element: n,
        root: e
      }));
      if (e.element.resourceType) {
        const t = this.editorProgressService.show(!0, 500);
        try {
          return (await e.root.getChildren(e.element.resourceType)).map(i => ({
            element: i,
            root: e.root
          }));
        } finally {
          t.done();
        }
      }
      return [];
    }
  };
z2a = re([C(0, _2)], z2a);
var qRr = class extends Ee {
    getResourceTypeTitle(e) {
      switch (e) {
        case "settings":
          return k(11504, null);
        case "keybindings":
          return k(11505, null);
        case "snippets":
          return k(11506, null);
        case "tasks":
          return k(11507, null);
        case "extensions":
          return k(11508, null);
      }
      return "";
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  },
  fDt = class extends qRr {
    renderElement({
      element: e
    }, t, n, i) {
      n.elementDisposables.clear(), n.element = e;
    }
  },
  K2a = class extends fDt {
    constructor(e, t) {
      super(), this.userDataProfilesService = e, this.contextViewService = t, this.templateId = "name";
    }
    renderTemplate(e) {
      const t = new We(),
        n = t.add(new We());
      let i;
      const r = Ze(e, ze(".profile-row-container"));
      Ze(r, ze(".profile-label-element", void 0, k(11509, null)));
      const s = t.add(new L5(r, this.contextViewService, {
        inputBoxStyles: wXe({
          inputBorder: ERt
        }),
        ariaLabel: k(11510, null),
        placeholder: k(11511, null),
        validationOptions: {
          validation: c => {
            if (!c) return {
              content: k(11512, null),
              type: ZP.WARNING
            };
            if (i?.root.disabled || !i?.root.shouldValidateName()) return null;
            const l = i?.root.getInitialName();
            return c = c.trim(), l !== c && this.userDataProfilesService.profiles.some(u => !u.isTransient && u.name === c) ? {
              content: k(11513, null, c),
              type: ZP.WARNING
            } : null;
          }
        }
      }));
      s.onDidChange(c => {
        i && c && (i.root.name = c);
      });
      const o = t.add(uw(s.inputElement));
      t.add(o.onDidBlur(() => {
        i && !s.value && (s.value = i.root.name);
      }));
      const a = c => {
        s.value = c.root.name, s.validate();
        const l = c.root instanceof kP && c.root.profile.isDefault;
        c.root.disabled || l ? s.disable() : s.enable(), l ? s.setTooltip(k(11514, null)) : s.setTooltip(k(11515, null));
      };
      return {
        set element(c) {
          i = c, a(i), n.add(i.root.onDidChange(l => {
            (l.name || l.disabled) && a(c), l.profile && s.validate();
          }));
        },
        disposables: t,
        elementDisposables: n
      };
    }
  };
K2a = re([C(0, zb), C(1, Mv)], K2a);
var Y2a = class extends fDt {
  constructor(e, t) {
    super(), this.instantiationService = e, this.hoverService = t, this.templateId = "icon", this.hoverDelegate = dh("element");
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(new We());
    let i;
    const r = Ze(e, ze(".profile-row-container"));
    Ze(r, ze(".profile-label-element", void 0, k(11516, null)));
    const s = Ze(r, ze(".profile-icon-container")),
      o = Ze(s, ze(`${Ft.asCSSSelector(JAt)}`, {
        tabindex: "0",
        role: "button",
        "aria-label": k(11517, null)
      })),
      a = t.add(this.hoverService.setupManagedHover(this.hoverDelegate, o, "")),
      c = t.add(this.instantiationService.createInstance($ye, {
        icons: R2S,
        inputBoxStyles: uN
      }));
    let l;
    const u = () => {
      i?.root instanceof kP && i.root.profile.isDefault || i?.root.disabled || i?.root instanceof kP && i.root.profile.isDefault || (c.clearInput(), l = this.hoverService.showInstantHover({
        content: c.domNode,
        target: o,
        position: {
          hoverPosition: Al.BELOW
        },
        persistence: {
          sticky: !0
        },
        appearance: {
          showPointer: !0
        }
      }, !0), l && (c.layout(new Pc(486, 292)), c.focus()));
    };
    t.add(Yt(o, On.CLICK, p => {
      Xc.stop(p, !0), u();
    })), t.add(Yt(o, On.KEY_DOWN, p => {
      const g = new Cu(p);
      (g.equals(ve.Enter) || g.equals(ve.Space)) && (Xc.stop(g, !0), u());
    })), t.add(Yt(c.domNode, On.KEY_DOWN, p => {
      const g = new Cu(p);
      g.equals(ve.Escape) && (Xc.stop(g, !0), l?.dispose(), o.focus());
    })), t.add(c.onDidSelect(p => {
      l?.dispose(), o.focus(), i && (i.root.icon = p.id);
    })), Ze(s, ze(".profile-description-element", void 0, k(11518, null)));
    const h = p => {
      p?.root instanceof kP && p.root.profile.isDefault ? (s.classList.add("disabled"), a.update(k(11519, null))) : (a.update(k(11520, null)), s.classList.remove("disabled")), p.root.icon ? o.className = Ft.asClassName(Ft.fromId(p.root.icon)) : o.className = Ft.asClassName(Ft.fromId(JAt.id));
    };
    return {
      set element(p) {
        i = p, h(i), n.add(i.root.onDidChange(g => {
          g.icon && h(p);
        }));
      },
      disposables: t,
      elementDisposables: n
    };
  }
};
Y2a = re([C(0, wt), C(1, _a)], Y2a);
var X2a = class extends fDt {
  constructor(e) {
    super(), this.userDataProfileService = e, this.templateId = "useForCurrent";
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(new We());
    let i;
    const r = Ze(e, ze(".profile-row-container"));
    Ze(r, ze(".profile-label-element", void 0, k(11521, null)));
    const s = Ze(r, ze(".profile-use-for-current-container")),
      o = k(11522, null),
      a = t.add(new h9t(o, !1, K5t));
    Ze(s, a.domNode);
    const c = Ze(s, ze(".profile-description-element", void 0, o));
    t.add(a.onChange(() => {
      i?.root instanceof kP && i.root.toggleCurrentWindowProfile();
    })), t.add(Yt(c, On.CLICK, () => {
      i?.root instanceof kP && i.root.toggleCurrentWindowProfile();
    }));
    const l = h => {
        a.checked = h.root instanceof kP && this.userDataProfileService.currentProfile.id === h.root.profile.id, a.checked && this.userDataProfileService.currentProfile.isDefault ? a.disable() : a.enable();
      },
      u = this;
    return {
      set element(h) {
        i = h, l(i), n.add(u.userDataProfileService.onDidChangeCurrentProfile(p => {
          l(h);
        }));
      },
      disposables: t,
      elementDisposables: n
    };
  }
};
X2a = re([C(0, Z_)], X2a);
var Ajk = class extends fDt {
    constructor() {
      super(...arguments), this.templateId = "useAsDefault";
    }
    renderTemplate(e) {
      const t = new We(),
        n = t.add(new We());
      let i;
      const r = Ze(e, ze(".profile-row-container"));
      Ze(r, ze(".profile-label-element", void 0, k(11523, null)));
      const s = Ze(r, ze(".profile-use-as-default-container")),
        o = k(11524, null),
        a = t.add(new h9t(o, !1, K5t));
      Ze(s, a.domNode);
      const c = Ze(s, ze(".profile-description-element", void 0, o));
      t.add(a.onChange(() => {
        i?.root instanceof kP && i.root.toggleNewWindowProfile();
      })), t.add(Yt(c, On.CLICK, () => {
        i?.root instanceof kP && i.root.toggleNewWindowProfile();
      }));
      const l = u => {
        a.checked = u.root instanceof kP && u.root.isNewWindowProfile;
      };
      return {
        set element(u) {
          i = u, l(i), n.add(i.root.onDidChange(h => {
            h.newWindowProfile && l(u);
          }));
        },
        disposables: t,
        elementDisposables: n
      };
    }
  },
  Z2a = class extends fDt {
    constructor(e, t, n, i) {
      super(), this.userDataProfilesService = e, this.instantiationService = t, this.uriIdentityService = n, this.contextViewService = i, this.templateId = "copyFrom", this.templates = [];
    }
    renderTemplate(e) {
      const t = new We(),
        n = t.add(new We());
      let i;
      const r = Ze(e, ze(".profile-row-container.profile-copy-from-container"));
      Ze(r, ze(".profile-label-element", void 0, k(11525, null))), Ze(r, ze(".profile-description-element", void 0, k(11526, null)));
      const s = t.add(this.instantiationService.createInstance(g6e, [], 0, this.contextViewService, m0e, {
        useCustomDrawn: !0,
        ariaLabel: k(11527, null)
      }));
      s.render(Ze(r, ze(".profile-select-container")));
      const o = (c, l) => {
          s.setOptions(l);
          const u = c.copyFrom instanceof Ae ? c.copyFrom.toString() : c.copyFrom?.id,
            h = u ? l.findIndex(p => p.id === u) : 0;
          s.select(h);
        },
        a = this;
      return {
        set element(c) {
          if (i = c, i.root instanceof gK) {
            const l = i.root;
            let u = a.getCopyFromOptions(l);
            o(l, u), s.setEnabled(!l.previewProfile && !l.disabled), n.add(i.root.onDidChange(h => {
              (h.copyFrom || h.copyFromInfo) && (u = a.getCopyFromOptions(l), o(l, u)), (h.preview || h.disabled) && s.setEnabled(!l.previewProfile && !l.disabled);
            })), n.add(s.onDidSelect(h => {
              l.copyFrom = u[h.index].source;
            }));
          }
        },
        disposables: t,
        elementDisposables: n
      };
    }
    setTemplates(e) {
      this.templates = e;
    }
    getCopyFromOptions(e) {
      const t = {
          text: "\u2500\u2500\u2500\u2500\u2500\u2500",
          isDisabled: !0
        },
        n = [];
      n.push({
        text: k(11528, null)
      });
      for (const [i, r] of e.copyFromTemplates) this.templates.some(s => this.uriIdentityService.extUri.isEqual(Ae.parse(s.url), i)) || n.push({
        text: `${r} (${_o(i)})`,
        id: i.toString(),
        source: i
      });
      if (this.templates.length) {
        n.push({
          ...t,
          decoratorRight: k(11529, null)
        });
        for (const i of this.templates) n.push({
          text: i.name,
          id: i.url,
          source: Ae.parse(i.url)
        });
      }
      n.push({
        ...t,
        decoratorRight: k(11530, null)
      });
      for (const i of this.userDataProfilesService.profiles) i.isTransient || n.push({
        text: i.name,
        id: i.id,
        source: i
      });
      return n;
    }
  };
Z2a = re([C(0, zb), C(1, wt), C(2, xa), C(3, Mv)], Z2a);
var Q2a = class extends fDt {
  constructor(e, t, n) {
    super(), this.userDataProfilesService = e, this.contextMenuService = t, this.instantiationService = n, this.templateId = "contents", this._onDidChangeContentHeight = this._register(new be()), this.onDidChangeContentHeight = this._onDidChangeContentHeight.event, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event;
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(new We());
    let i;
    const r = Ze(e, ze(".profile-row-container"));
    Ze(r, ze(".profile-label-element", void 0, k(11531, null)));
    const s = Ze(r, ze(".profile-description-element")),
      o = Ze(r, ze(".profile-content-tree-header")),
      a = ze(".options-header", void 0, ze("span", void 0, k(11532, null)));
    Ze(o, ze(""), ze("", void 0, k(11533, null)), a, ze(""));
    const c = new xjk(),
      l = this.profilesContentTree = t.add(this.instantiationService.createInstance(qU, "ProfileEditor-ContentsTree", Ze(r, ze(".profile-content-tree.file-icon-themable-tree.show-file-icons")), c, [this.instantiationService.createInstance(kon), this.instantiationService.createInstance(won), this.instantiationService.createInstance(Con)], this.instantiationService.createInstance(z2a), {
        multipleSelectionSupport: !1,
        horizontalScrolling: !1,
        accessibilityProvider: {
          getAriaLabel(p) {
            return (p?.element).resourceType ? (p?.element).resourceType : (p?.element).label ? (p?.element).label : "";
          },
          getWidgetAriaLabel() {
            return "";
          }
        },
        identityProvider: {
          getId(p) {
            return p?.element.handle ? p.element.handle : "";
          }
        },
        expandOnlyOnTwistieClick: !0,
        renderIndentGuides: gvt.None,
        enableStickyScroll: !1,
        openOnSingleClick: !1,
        alwaysConsumeMouseWheel: !1
      }));
    this.profilesContentTree.style(j2a), t.add(en(() => this.profilesContentTree = void 0)), t.add(this.profilesContentTree.onDidChangeContentHeight(p => {
      this.profilesContentTree?.layout(p), i && this._onDidChangeContentHeight.fire(i);
    })), t.add(this.profilesContentTree.onDidChangeSelection(p => {
      i && this._onDidChangeSelection.fire({
        element: i,
        selected: !!p.elements.length
      });
    })), t.add(this.profilesContentTree.onDidOpen(async p => {
      p.browserEvent && p.element?.element.openAction && (await p.element.element.openAction.run());
    })), t.add(this.profilesContentTree.onContextMenu(async p => {
      p.element?.element.actions?.contextMenu?.length && this.contextMenuService.showContextMenu({
        getAnchor: () => p.anchor,
        getActions: () => p.element?.element?.actions?.contextMenu ?? [],
        getActionsContext: () => p.element
      });
    }));
    const u = p => {
        Hd(s);
        const g = new Lc();
        if (p.root instanceof kP && p.root.profile.isDefault) g.appendMarkdown(k(11534, null));else if (g.appendMarkdown(k(11535, null)), p.root instanceof gK) {
          const f = p.root.getCopyFromName(),
            v = f === this.userDataProfilesService.defaultProfile.name ? k(11536, null, f) : f;
          v && g.appendMarkdown(k(11537, null, v, f)), g.appendMarkdown(k(11538, null)).appendMarkdown(k(11539, null));
        }
        Ze(s, n.add(a0e(g)).element);
      },
      h = this;
    return {
      set element(p) {
        i = p, u(p), p.root instanceof gK ? o.classList.remove("default-profile") : p.root instanceof kP && o.classList.toggle("default-profile", p.root.profile.isDefault), l.setInput(i.root), n.add(i.root.onDidChange(g => {
          (g.copyFrom || g.copyFlags || g.flags || g.extensions || g.snippets || g.preview) && l.updateChildren(p.root), g.copyFromInfo && (u(p), h._onDidChangeContentHeight.fire(p));
        }));
      },
      disposables: t,
      elementDisposables: new We()
    };
  }
  clearSelection() {
    this.profilesContentTree && (this.profilesContentTree.setSelection([]), this.profilesContentTree.setFocus([]));
  }
};
Q2a = re([C(0, zb), C(1, Jo), C(2, wt)], Q2a);