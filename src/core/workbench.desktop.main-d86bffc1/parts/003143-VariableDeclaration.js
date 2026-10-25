var J2a = class extends fDt {
  constructor(e, t, n, i) {
    super(), this.labelService = e, this.uriIdentityService = t, this.fileDialogService = n, this.instantiationService = i, this.templateId = "workspaces", this._onDidChangeContentHeight = this._register(new be()), this.onDidChangeContentHeight = this._onDidChangeContentHeight.event, this._onDidChangeSelection = this._register(new be()), this.onDidChangeSelection = this._onDidChangeSelection.event;
  }
  renderTemplate(e) {
    const t = new We(),
      n = t.add(new We());
    let i;
    const r = Ze(e, ze(".profile-row-container"));
    Ze(r, ze(".profile-label-element", void 0, k(11540, null)));
    const s = Ze(r, ze(".profile-description-element")),
      o = Ze(r, ze(".profile-associations-table")),
      a = this.workspacesTable = t.add(this.instantiationService.createInstance(C6e, "ProfileEditor-AssociationsTable", o, new class {
        constructor() {
          this.headerRowHeight = 30;
        }
        getHeight() {
          return 24;
        }
      }(), [{
        label: "",
        tooltip: "",
        weight: 1,
        minimumWidth: 30,
        maximumWidth: 30,
        templateId: D8m.TEMPLATE_ID,
        project(g) {
          return g;
        }
      }, {
        label: k(11541, null),
        tooltip: "",
        weight: 2,
        templateId: Ton.TEMPLATE_ID,
        project(g) {
          return g;
        }
      }, {
        label: k(11542, null),
        tooltip: "",
        weight: 7,
        templateId: Eon.TEMPLATE_ID,
        project(g) {
          return g;
        }
      }, {
        label: "",
        tooltip: "",
        weight: 1,
        minimumWidth: 84,
        maximumWidth: 84,
        templateId: Ion.TEMPLATE_ID,
        project(g) {
          return g;
        }
      }], [new D8m(), this.instantiationService.createInstance(Ton), this.instantiationService.createInstance(Eon), this.instantiationService.createInstance(Ion)], {
        horizontalScrolling: !1,
        alwaysConsumeMouseWheel: !1,
        openOnSingleClick: !1,
        multipleSelectionSupport: !1,
        accessibilityProvider: {
          getAriaLabel: g => {
            const f = P8m(this.labelService, g.workspace);
            return f === void 0 || f.length === 0 ? k(11543, null, this.labelService.getUriLabel(g.workspace)) : k(11544, null, this.labelService.getUriLabel(g.workspace), f);
          },
          getWidgetAriaLabel: () => k(11545, null)
        },
        identityProvider: {
          getId(g) {
            return g.workspace.toString();
          }
        }
      }));
    this.workspacesTable.style(j2a), t.add(en(() => this.workspacesTable = void 0)), t.add(this.workspacesTable.onDidChangeSelection(g => {
      i && this._onDidChangeSelection.fire({
        element: i,
        selected: !!g.elements.length
      });
    }));
    const c = Ze(r, ze(".profile-workspaces-button-container")),
      l = t.add(new EIt(c)),
      u = this._register(l.addButton({
        title: k(11546, null),
        ...RI
      }));
    u.label = k(11547, null), t.add(u.onDidClick(async () => {
      const g = await this.fileDialogService.showOpenDialog({
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !0,
        openLabel: k(11548, null),
        title: k(11549, null)
      });
      g && i?.root instanceof kP && i.root.updateWorkspaces(g, []);
    })), t.add(a.onDidOpen(g => {
      g?.element && g.element.profileElement.openWorkspace(g.element.workspace);
    }));
    const h = () => {
        i?.root instanceof kP && i.root.workspaces?.length ? (s.textContent = k(11550, null), o.classList.remove("hide"), a.splice(0, a.length, i.root.workspaces.map(g => ({
          workspace: g,
          profileElement: i.root
        })).sort((g, f) => this.uriIdentityService.extUri.compare(g.workspace, f.workspace))), this.layout()) : (s.textContent = k(11551, null), o.classList.add("hide"));
      },
      p = this;
    return {
      set element(g) {
        i = g, g.root instanceof kP && h(), n.add(i.root.onDidChange(f => {
          i && f.workspaces && (h(), p._onDidChangeContentHeight.fire(i));
        }));
      },
      disposables: t,
      elementDisposables: new We()
    };
  }
  layout() {
    this.workspacesTable && this.workspacesTable.layout(this.workspacesTable.length * 24 + 30, void 0);
  }
  clearSelection() {
    this.workspacesTable && (this.workspacesTable.setSelection([]), this.workspacesTable.setFocus([]));
  }
};
J2a = re([C(0, pc), C(1, xa), C(2, Uf), C(3, wt)], J2a);
var kon = class extends qRr {
  constructor(e) {
    super(), this.instantiationService = e, this.templateId = kon.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, ze(".profile-tree-item-container.existing-profile-resource-type-container")),
      i = Ze(n, ze(".profile-resource-type-label")),
      r = t.add(new R8m({
        items: []
      }));
    Ze(Ze(n, ze(".profile-resource-options-container")), r.domNode);
    const s = Ze(n, ze(".profile-resource-actions-container")),
      o = t.add(this.instantiationService.createInstance(MI, s, {
        hoverDelegate: t.add(PV()),
        highlightToggledItems: !0
      }));
    return {
      label: i,
      radio: r,
      actionBar: o,
      disposables: t,
      elementDisposables: t.add(new We())
    };
  }
  renderElement({
    element: e
  }, t, n, i) {
    n.elementDisposables.clear();
    const {
      element: r,
      root: s
    } = e;
    if (!(s instanceof kP)) throw new Error("ExistingProfileResourceTreeRenderer can only render existing profile element");
    if (ns(r) || !A8m(r)) throw new Error("Invalid profile resource element");
    const o = () => {
        n.radio.setItems([{
          text: k(11552, null),
          tooltip: k(11553, null, a),
          isActive: s.getFlag(r.resourceType)
        }, {
          text: s.name,
          tooltip: k(11554, null, a, s.name),
          isActive: !s.getFlag(r.resourceType)
        }]);
      },
      a = this.getResourceTypeTitle(r.resourceType);
    n.label.textContent = a, s instanceof kP && s.profile.isDefault ? n.radio.domNode.classList.add("hide") : (n.radio.domNode.classList.remove("hide"), o(), n.elementDisposables.add(s.onDidChange(l => {
      l.name && o();
    })), n.elementDisposables.add(n.radio.onDidSelect(l => s.setFlag(r.resourceType, l === 0))));
    const c = [];
    r.openAction && c.push(r.openAction), r.actions?.primary && c.push(...r.actions.primary), n.actionBar.setActions(c);
  }
};
kon.TEMPLATE_ID = "ExistingProfileResourceTemplate", kon = re([C(0, wt)], kon);
var won = class extends qRr {
  constructor(e, t) {
    super(), this.userDataProfilesService = e, this.instantiationService = t, this.templateId = won.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, ze(".profile-tree-item-container.new-profile-resource-type-container")),
      i = Ze(n, ze(".profile-resource-type-label-container")),
      r = Ze(i, ze("span.profile-resource-type-label")),
      s = t.add(new R8m({
        items: []
      }));
    Ze(Ze(n, ze(".profile-resource-options-container")), s.domNode);
    const o = Ze(n, ze(".profile-resource-actions-container")),
      a = t.add(this.instantiationService.createInstance(MI, o, {
        hoverDelegate: t.add(PV()),
        highlightToggledItems: !0
      }));
    return {
      label: r,
      radio: s,
      actionBar: a,
      disposables: t,
      elementDisposables: t.add(new We())
    };
  }
  renderElement({
    element: e
  }, t, n, i) {
    n.elementDisposables.clear();
    const {
      element: r,
      root: s
    } = e;
    if (!(s instanceof gK)) throw new Error("NewProfileResourceTreeRenderer can only render new profile element");
    if (ns(r) || !A8m(r)) throw new Error("Invalid profile resource element");
    const o = this.getResourceTypeTitle(r.resourceType);
    n.label.textContent = o;
    const a = () => {
      const l = [{
          text: k(11555, null),
          tooltip: k(11556, null, o)
        }, {
          text: k(11557, null),
          tooltip: k(11558, null, o)
        }],
        u = s.getCopyFromName(),
        h = u === this.userDataProfilesService.defaultProfile.name ? k(11559, null, u) : u;
      s.copyFrom && h ? (n.radio.setItems([{
        text: h,
        tooltip: h ? k(11560, null, o, h) : k(11561, null)
      }, ...l]), n.radio.setActiveItem(s.getCopyFlag(r.resourceType) ? 0 : s.getFlag(r.resourceType) ? 1 : 2)) : (n.radio.setItems(l), n.radio.setActiveItem(s.getFlag(r.resourceType) ? 0 : 1));
    };
    s.copyFrom ? n.elementDisposables.add(n.radio.onDidSelect(l => {
      s.setFlag(r.resourceType, l === 1), s.setCopyFlag(r.resourceType, l === 0);
    })) : n.elementDisposables.add(n.radio.onDidSelect(l => {
      s.setFlag(r.resourceType, l === 0);
    })), a(), n.radio.setEnabled(!s.disabled && !s.previewProfile), n.elementDisposables.add(s.onDidChange(l => {
      (l.disabled || l.preview) && n.radio.setEnabled(!s.disabled && !s.previewProfile), (l.copyFrom || l.copyFromInfo) && a();
    }));
    const c = [];
    r.openAction && c.push(r.openAction), r.actions?.primary && c.push(...r.actions.primary), n.actionBar.setActions(c);
  }
};
won.TEMPLATE_ID = "NewProfileResourceTemplate", won = re([C(0, zb), C(1, wt)], won);
var Con = class extends qRr {
  constructor(e) {
    super(), this.instantiationService = e, this.templateId = Con.TEMPLATE_ID, this.labels = e.createInstance(CH, UEt), this.hoverDelegate = this._register(e.createInstance(Lue, "mouse", void 0, {}));
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, ze(".profile-tree-item-container.profile-resource-child-container")),
      i = t.add(new h9t("", !1, K5t));
    Ze(n, i.domNode);
    const r = t.add(this.labels.create(n, {
        hoverDelegate: this.hoverDelegate
      })),
      s = Ze(n, ze(".profile-resource-actions-container")),
      o = t.add(this.instantiationService.createInstance(MI, s, {
        hoverDelegate: t.add(PV()),
        highlightToggledItems: !0
      }));
    return {
      checkbox: i,
      resourceLabel: r,
      actionBar: o,
      disposables: t,
      elementDisposables: t.add(new We())
    };
  }
  renderElement({
    element: e
  }, t, n, i) {
    n.elementDisposables.clear();
    const {
      element: r
    } = e;
    if (ns(r) || !Sjk(r)) throw new Error("Invalid profile resource element");
    r.checkbox ? (n.checkbox.domNode.setAttribute("tabindex", "0"), n.checkbox.domNode.classList.remove("hide"), n.checkbox.checked = r.checkbox.isChecked, n.checkbox.domNode.ariaLabel = r.checkbox.accessibilityInformation?.label ?? "", r.checkbox.accessibilityInformation?.role && (n.checkbox.domNode.role = r.checkbox.accessibilityInformation.role)) : (n.checkbox.domNode.removeAttribute("tabindex"), n.checkbox.domNode.classList.add("hide")), n.resourceLabel.setResource({
      name: r.resource ? _o(r.resource) : r.label,
      description: r.description,
      resource: r.resource
    }, {
      forceLabel: !0,
      icon: r.icon,
      hideIcon: !r.resource && !r.icon
    });
    const s = [];
    r.openAction && s.push(r.openAction), r.actions?.primary && s.push(...r.actions.primary), n.actionBar.setActions(s);
  }
};
Con.TEMPLATE_ID = "ProfileResourceChildTreeItemTemplate", Con = re([C(0, wt)], Con);
var M8m = class Bng {
  constructor() {
    this.templateId = Bng.TEMPLATE_ID;
  }
  renderTemplate(t) {
    return {};
  }
  renderElement(t, n, i, r) {}
  disposeTemplate() {}
};
M8m.TEMPLATE_ID = "empty";
var D8m = M8m,
  Ton = class {
    constructor(e, t) {
      this.uriIdentityService = e, this.labelService = t, this.templateId = Ton.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = new We(),
        n = t.add(new We()),
        i = e.appendChild(ze(".host")),
        r = i.appendChild(ze("div.host-label")),
        s = i.appendChild(ze("div.button-bar"));
      return {
        element: i,
        hostContainer: r,
        buttonBarContainer: s,
        disposables: t,
        renderDisposables: n
      };
    }
    renderElement(e, t, n, i) {
      n.renderDisposables.clear(), n.renderDisposables.add({
        dispose: () => {
          Hd(n.buttonBarContainer);
        }
      }), n.hostContainer.innerText = P8m(this.labelService, e.workspace), n.element.classList.toggle("current-workspace", this.uriIdentityService.extUri.isEqual(e.workspace, e.profileElement.getCurrentWorkspace())), n.hostContainer.style.display = "", n.buttonBarContainer.style.display = "none";
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  };
Ton.TEMPLATE_ID = "host", Ton = re([C(0, xa), C(1, pc)], Ton);
var Eon = class {
  constructor(e, t) {
    this.uriIdentityService = e, this.hoverService = t, this.templateId = Eon.TEMPLATE_ID, this.hoverDelegate = dh("mouse");
  }
  renderTemplate(e) {
    const t = new We(),
      n = e.appendChild(ze(".path")),
      i = n.appendChild(ze("div.path-label")),
      r = t.add(this.hoverService.setupManagedHover(this.hoverDelegate, i, "")),
      s = t.add(new We());
    return {
      element: n,
      pathLabel: i,
      pathHover: r,
      disposables: t,
      renderDisposables: s
    };
  }
  renderElement(e, t, n, i) {
    n.renderDisposables.clear();
    const r = this.formatPath(e.workspace);
    n.pathLabel.innerText = r, n.element.classList.toggle("current-workspace", this.uriIdentityService.extUri.isEqual(e.workspace, e.profileElement.getCurrentWorkspace())), n.pathHover.update(r);
  }
  disposeTemplate(e) {
    e.disposables.dispose(), e.renderDisposables.dispose();
  }
  formatPath(e) {
    if (e.scheme === ft.file) return Aq(e.fsPath);
    if (e.path.startsWith(su.sep)) {
      const t = e.path.substring(1);
      if (igt(t, !0)) return Aq(rw.normalize(t), !0);
    }
    return e.path;
  }
};
Eon.TEMPLATE_ID = "path", Eon = re([C(0, xa), C(1, _a)], Eon);
var zRr = class extends dr {
  constructor(e, t) {
    super("changeProfile", "", Ft.asClassName(kjk)), this.item = e, this.userDataProfilesService = t, this.tooltip = k(11562, null);
  }
  getSwitchProfileActions() {
    return this.userDataProfilesService.profiles.filter(e => !e.isTransient).sort((e, t) => e.isDefault ? -1 : t.isDefault ? 1 : e.name.localeCompare(t.name)).map(e => ({
      id: `switchProfileTo${e.id}`,
      label: e.name,
      class: void 0,
      enabled: !0,
      checked: e.id === this.item.profileElement.profile.id,
      tooltip: "",
      run: () => {
        e.id !== this.item.profileElement.profile.id && this.userDataProfilesService.updateProfile(e, {
          workspaces: [...(e.workspaces ?? []), this.item.workspace]
        });
      }
    }));
  }
};
zRr = re([C(1, zb)], zRr);
var Ion = class {
  constructor(e, t, n, i) {
    this.userDataProfilesService = e, this.userDataProfileManagementService = t, this.contextMenuService = n, this.uriIdentityService = i, this.templateId = Ion.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = e.appendChild(ze(".profile-workspaces-actions-container")),
      i = t.add(PV());
    return {
      actionBar: t.add(new pm(n, {
        hoverDelegate: i,
        actionViewItemProvider: s => {
          if (s instanceof zRr) return new BV(s, {
            getActions: () => s.getSwitchProfileActions()
          }, this.contextMenuService, {
            classNames: s.class,
            hoverDelegate: i
          });
        }
      })),
      disposables: t
    };
  }
  renderElement(e, t, n, i) {
    n.actionBar.clear();
    const r = [];
    r.push(this.createOpenAction(e)), r.push(new zRr(e, this.userDataProfilesService)), r.push(this.createDeleteAction(e)), n.actionBar.push(r, {
      icon: !0
    });
  }
  createOpenAction(e) {
    return {
      label: "",
      class: Ft.asClassName(Oe.window),
      enabled: !this.uriIdentityService.extUri.isEqual(e.workspace, e.profileElement.getCurrentWorkspace()),
      id: "openWorkspace",
      tooltip: k(11563, null),
      run: () => e.profileElement.openWorkspace(e.workspace)
    };
  }
  createDeleteAction(e) {
    return {
      label: "",
      class: Ft.asClassName(wjk),
      enabled: this.userDataProfileManagementService.getDefaultProfileToUse().id !== e.profileElement.profile.id,
      id: "deleteTrustedUri",
      tooltip: k(11564, null),
      run: () => e.profileElement.updateWorkspaces([], [e.workspace])
    };
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
};
Ion.TEMPLATE_ID = "actions", Ion = re([C(0, zb), C(1, Tye), C(2, Jo), C(3, xa)], Ion);
function P8m(e, t) {
  return t.authority ? e.getHostLabel(t.scheme, t.authority) : k(11565, null);
}
var n3e = class extends p0 {
  constructor(e) {
    super(), this.instantiationService = e, this.resource = void 0, this._dirty = !1, this.model = gDt.getInstance(this.instantiationService), this._register(this.model.onDidChange(t => this.dirty = this.model.profiles.some(n => n instanceof gK)));
  }
  get dirty() {
    return this._dirty;
  }
  set dirty(e) {
    this._dirty !== e && (this._dirty = e, this._onDidChangeDirty.fire());
  }
  get typeId() {
    return n3e.ID;
  }
  getName() {
    return k(11566, null);
  }
  getIcon() {
    return cZh;
  }
  async resolve() {
    return await this.model.resolve(), this.model;
  }
  isDirty() {
    return this.dirty;
  }
  async save() {
    return await this.model.saveNewProfile(), this;
  }
  async revert() {
    this.model.revert();
  }
  matches(e) {
    return e instanceof n3e;
  }
  dispose() {
    for (const e of this.model.profiles) e instanceof kP && e.reset();
    super.dispose();
  }
};
n3e.ID = "workbench.input.userDataProfiles", n3e = re([C(0, wt)], n3e);
var Rjk = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return "";
  }
  deserialize(e) {
    return e.createInstance(n3e);
  }
};
wm(), Gc(), nt(), Ul(), Obe(), $Z();
var eOa = new Le("OpenProfile"),
  KRr = new Le("Profiles"),
  aei = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.userDataProfileService = e, this.userDataProfilesService = t, this.userDataProfileManagementService = n, this.editorGroupsService = r, this.instantiationService = s, this.lifecycleService = o, this.urlService = a, this.profilesDisposable = this._register(new on()), this.currentProfileContext = dcr.bindTo(i), this.isCurrentProfileTransientContext = lZh.bindTo(i), this.currentProfileContext.set(this.userDataProfileService.currentProfile.id), this.isCurrentProfileTransientContext.set(!!this.userDataProfileService.currentProfile.isTransient), this._register(this.userDataProfileService.onDidChangeCurrentProfile(l => {
        this.currentProfileContext.set(this.userDataProfileService.currentProfile.id), this.isCurrentProfileTransientContext.set(!!this.userDataProfileService.currentProfile.isTransient);
      })), this.hasProfilesContext = c2e.bindTo(i), this.hasProfilesContext.set(this.userDataProfilesService.profiles.length > 1), this._register(this.userDataProfilesService.onDidChangeProfiles(l => this.hasProfilesContext.set(this.userDataProfilesService.profiles.length > 1))), this.registerEditor(), this.registerActions(), this._register(this.urlService.registerHandler(this)), Fl && o.when(4).then(() => t.cleanUp()), c.options?.profileToPreview && o.when(3).then(() => this.handleURL(Ae.revive(c.options.profileToPreview)));
    }
    async handleURL(e) {
      if (bBo(e)) {
        const t = await this.openProfilesEditor();
        if (t) return t.createNewProfile(e), !0;
      }
      return !1;
    }
    async openProfilesEditor() {
      return await this.editorGroupsService.activeGroup.openEditor(new n3e(this.instantiationService));
    }
    registerEditor() {
      yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Son, Son.ID, k(11462, null)), [new uc(n3e)]), yn.as(Bh.EditorFactory).registerEditorSerializer(n3e.ID, Rjk);
    }
    registerActions() {
      this.registerProfileSubMenu(), this._register(this.registerManageProfilesAction()), this._register(this.registerSwitchProfileAction()), this.registerOpenProfileSubMenu(), this.registerNewWindowWithProfileAction(), this.registerProfilesActions(), this._register(this.userDataProfilesService.onDidChangeProfiles(() => this.registerProfilesActions())), this._register(this.registerExportCurrentProfileAction()), this.registerCreateFromCurrentProfileAction(), this.registerNewProfileAction(), this.registerDeleteProfileAction(), this.registerHelpAction();
    }
    registerProfileSubMenu() {
      const e = () => k(11463, null, this.userDataProfileService.currentProfile.name);
      Fn.appendMenuItem(Le.GlobalActivity, {
        get title() {
          return e();
        },
        submenu: KRr,
        group: "2_configuration",
        order: 1,
        when: c2e
      }), Fn.appendMenuItem(Le.MenubarPreferencesMenu, {
        get title() {
          return e();
        },
        submenu: KRr,
        group: "2_configuration",
        order: 1,
        when: c2e
      });
    }
    registerOpenProfileSubMenu() {
      Fn.appendMenuItem(Le.MenubarFileMenu, {
        title: k(11464, null),
        submenu: eOa,
        group: "1_new",
        order: 4
      });
    }
    registerProfilesActions() {
      this.profilesDisposable.value = new We();
      for (const e of this.userDataProfilesService.profiles) e.isTransient || (this.profilesDisposable.value.add(this.registerProfileEntryAction(e)), this.profilesDisposable.value.add(this.registerNewWindowAction(e)));
    }
    registerProfileEntryAction(e) {
      const t = this;
      return Ye(class extends vt {
        constructor() {
          super({
            id: `workbench.profiles.actions.profileEntry.${e.id}`,
            title: e.name,
            metadata: {
              description: De(11472, "Switch to {0} profile", e.name)
            },
            toggled: he.equals(dcr.key, e.id),
            menu: [{
              id: KRr,
              group: "0_profiles"
            }]
          });
        }
        async run(i) {
          if (t.userDataProfileService.currentProfile.id !== e.id) return t.userDataProfileManagementService.switchProfile(e);
        }
      });
    }
    registerNewWindowWithProfileAction() {
      return Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.newWindowWithProfile",
            title: De(11473, "New Window with Profile..."),
            category: a2e,
            precondition: c2e,
            f1: !0
          });
        }
        async run(t) {
          const n = t.get(Vs),
            i = t.get(zb),
            r = t.get(ec),
            s = await n.pick(i.profiles.map(o => ({
              label: o.name,
              profile: o
            })), {
              title: k(11465, null),
              placeHolder: k(11466, null),
              canPickMany: !1
            });
          if (s) return r.openWindow({
            remoteAuthority: null,
            forceProfile: s.profile.name
          });
        }
      });
    }
    registerNewWindowAction(e) {
      const t = new We(),
        n = `workbench.action.openProfile.${e.name.replace("/s+/", "_")}`;
      return t.add(Ye(class extends vt {
        constructor() {
          super({
            id: n,
            title: De(11474, "{0}", e.name),
            metadata: {
              description: De(11475, "Open New Window with {0} Profile", e.name)
            },
            menu: {
              id: eOa,
              group: "0_profiles",
              when: c2e
            }
          });
        }
        run(r) {
          return r.get(ec).openWindow({
            remoteAuthority: null,
            forceProfile: e.name
          });
        }
      })), t.add(Fn.appendMenuItem(Le.CommandPalette, {
        command: {
          id: n,
          category: a2e,
          title: De(11476, "Open {0} Profile", e.name),
          precondition: c2e
        }
      })), t;
    }
    registerSwitchProfileAction() {
      const e = this;
      return Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.switchProfile",
            title: De(11477, "Switch Profile..."),
            category: a2e,
            f1: !0
          });
        }
        async run(n) {
          const i = n.get(Vs),
            r = [];
          for (const o of e.userDataProfilesService.profiles) r.push({
            id: o.id,
            label: o.id === e.userDataProfileService.currentProfile.id ? `$(check) ${o.name}` : o.name,
            profile: o
          });
          const s = await i.pick(r.sort((o, a) => o.profile.name.localeCompare(a.profile.name)), {
            placeHolder: k(11467, null)
          });
          s && (await e.userDataProfileManagementService.switchProfile(s.profile));
        }
      });
    }
    registerManageProfilesAction() {
      const e = new We();
      return e.add(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.manageProfiles",
            title: {
              ...De(11478, "Profiles"),
              mnemonicTitle: k(11468, null)
            },
            menu: [{
              id: Le.GlobalActivity,
              group: "2_configuration",
              order: 1,
              when: c2e.negate()
            }, {
              id: Le.MenubarPreferencesMenu,
              group: "2_configuration",
              order: 1,
              when: c2e.negate()
            }, {
              id: KRr,
              group: "1_manage",
              order: 1
            }]
          });
        }
        run(n) {
          const i = n.get(ys),
            r = n.get(wt);
          return i.activeGroup.openEditor(new n3e(r));
        }
      })), e.add(Fn.appendMenuItem(Le.CommandPalette, {
        command: {
          id: "workbench.profiles.actions.manageProfiles",
          category: Kn.Preferences,
          title: De(11479, "Open Profiles (UI)")
        }
      })), e;
    }
    registerExportCurrentProfileAction() {
      const e = this,
        t = new We(),
        n = "workbench.profiles.actions.exportProfile";
      return t.add(Ye(class extends vt {
        constructor() {
          super({
            id: n,
            title: De(11480, "Export Profile..."),
            category: a2e,
            f1: !0
          });
        }
        async run() {
          (await e.openProfilesEditor())?.selectProfile(e.userDataProfileService.currentProfile);
        }
      })), t.add(Fn.appendMenuItem(Le.MenubarShare, {
        command: {
          id: n,
          title: De(11481, "Export Profile ({0})...", e.userDataProfileService.currentProfile.name)
        }
      })), t;
    }
    registerCreateFromCurrentProfileAction() {
      const e = this;
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.createFromCurrentProfile",
            title: De(11482, "Save Current Profile As..."),
            category: a2e,
            f1: !0
          });
        }
        async run() {
          (await e.openProfilesEditor())?.createNewProfile(e.userDataProfileService.currentProfile);
        }
      }));
    }
    registerNewProfileAction() {
      const e = this;
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.createProfile",
            title: De(11483, "New Profile..."),
            category: a2e,
            f1: !0,
            menu: [{
              id: eOa,
              group: "1_manage_profiles",
              order: 1
            }]
          });
        }
        async run(n) {
          return (await e.openProfilesEditor())?.createNewProfile();
        }
      }));
    }
    registerDeleteProfileAction() {
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.deleteProfile",
            title: De(11484, "Delete Profile..."),
            category: a2e,
            f1: !0,
            precondition: c2e
          });
        }
        async run(t) {
          const n = t.get(Vs),
            i = t.get(Z_),
            r = t.get(zb),
            s = t.get(Tye),
            o = t.get(pi),
            a = r.profiles.filter(c => !c.isDefault && !c.isTransient);
          if (a.length) {
            const c = await n.pick(a.map(l => ({
              label: l.name,
              description: l.id === i.currentProfile.id ? k(11469, null) : void 0,
              profile: l
            })), {
              title: k(11470, null),
              placeHolder: k(11471, null),
              canPickMany: !0
            });
            if (c) try {
              await Promise.all(c.map(l => s.removeProfile(l.profile)));
            } catch (l) {
              o.error(l);
            }
          }
        }
      }));
    }
    registerHelpAction() {
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.profiles.actions.help",
            title: SBo,
            category: Kn.Help,
            menu: [{
              id: Le.CommandPalette
            }]
          });
        }
        run(t) {
          return t.get(zs).open(Ae.parse("https://aka.ms/vscode-profiles-help"));
        }
      }));
    }
  };
aei.ID = "workbench.contrib.userDataProfiles", aei = re([C(0, Z_), C(1, zb), C(2, Tye), C(3, Tn), C(4, ys), C(5, wt), C(6, Ed), C(7, Hoe), C(8, fH)], aei), I(), ut(), Uu(), ni(), SC(), py();
var tOa = class M7a extends vt {
  constructor() {
    super({
      id: M7a.ID,
      title: M7a.TITLE,
      category: a2e,
      f1: !0
    });
  }
  async run(t) {
    return t.get(Tye).createAndEnterTransientProfile();
  }
};
tOa.ID = "workbench.profiles.actions.createTemporaryProfile", tOa.TITLE = De(11485, "Create a Temporary Profile");
var Mjk = tOa;
Ye(Mjk), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.profiles.actions.cleanupProfiles",
      title: De(11486, "Cleanup Profiles"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    return t.get(zb).cleanUp();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.profiles.actions.resetWorkspaces",
      title: De(11487, "Reset Workspace Profiles Associations"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    return t.get(zb).resetWorkspaces();
  }
}), ls(aei.ID, aei, ds.BlockRestore), I(), _h(), pr(), ms(), I(), Ct(), we(), Ih(), ut(), _h(), ao(), pr();
var Djk = e => ({
    type: "string",
    enum: ["always", "explicit", "never", !0, !1],
    enumDescriptions: [k(4928, null), k(4929, null), k(4930, null), k(4931, null), k(4932, null)],
    default: "explicit",
    description: e
  }),
  Pjk = e => ({
    type: ["string", "boolean"],
    enum: ["explicit", "never", !0, !1],
    enumDescriptions: [k(4933, null), k(4934, null), k(4935, null), k(4936, null)],
    default: "explicit",
    description: e
  }),
  nOa = {
    oneOf: [{
      type: "object",
      additionalProperties: {
        type: "string"
      }
    }, {
      type: "array",
      items: {
        type: "string"
      }
    }],
    markdownDescription: k(4937, null, "`#files.autoSave#`"),
    type: ["object", "array"],
    additionalProperties: {
      type: "string",
      enum: ["always", "explicit", "never", !0, !1]
    },
    default: {},
    scope: 6
  },
  L8m = Object.freeze({
    ...lIe,
    properties: {
      "editor.codeActionsOnSave": nOa
    }
  }),
  iOa = {
    oneOf: [{
      type: "object",
      additionalProperties: {
        type: "string"
      }
    }, {
      type: "array",
      items: {
        type: "string"
      }
    }],
    markdownDescription: k(4938, null, "`#files.autoSave#`"),
    type: "object",
    additionalProperties: {
      type: ["string", "boolean"],
      enum: ["explicit", "never", !0, !1]
    },
    default: {}
  },
  Ljk = Object.freeze({
    ...lIe,
    properties: {
      "notebook.codeActionsOnSave": iOa
    }
  }),
  rOa = class extends Ee {
    constructor(e, t) {
      super(), this.languageFeatures = t, this._onDidChangeSchemaContributions = this._register(new be()), this._allProvidedCodeActionKinds = [], this._register(It.runAndSubscribe(It.debounce(t.codeActionProvider.onDidChange, () => {}, 1e3), () => {
        this._allProvidedCodeActionKinds = this.getAllProvidedCodeActionKinds(), this.updateConfigurationSchema(this._allProvidedCodeActionKinds), this._onDidChangeSchemaContributions.fire();
      })), this._register(e.registerSchemaContribution({
        getSchemaAdditions: () => this.getKeybindingSchemaAdditions(),
        onDidChange: this._onDidChangeSchemaContributions.event
      }));
    }
    getAllProvidedCodeActionKinds() {
      const e = new Map();
      for (const t of this.languageFeatures.codeActionProvider.allNoModel()) for (const n of t.providedCodeActionKinds ?? []) e.set(n, new Ck(n));
      return Array.from(e.values());
    }
    updateConfigurationSchema(e) {
      const t = {
          ...nOa.properties
        },
        n = {
          ...iOa.properties
        };
      for (const i of e) lv.Source.contains(i) && !t[i.value] && (t[i.value] = Djk(k(4939, null, i.value)), n[i.value] = Pjk(k(4940, null, i.value)));
      nOa.properties = t, iOa.properties = n, yn.as(gu.Configuration).notifyConfigurationSchemaUpdated(L8m);
    }
    getKeybindingSchemaAdditions() {
      const e = (n, i) => ({
          if: {
            required: ["command"],
            properties: {
              command: {
                const: n
              }
            }
          },
          then: {
            properties: {
              args: {
                required: ["kind"],
                properties: {
                  kind: {
                    anyOf: [{
                      enum: Array.from(i)
                    }, {
                      type: "string"
                    }]
                  }
                }
              }
            }
          }
        }),
        t = n => {
          const i = new Set();
          for (const r of this._allProvidedCodeActionKinds) n.contains(r) && i.add(r.value);
          return Array.from(i);
        };
      return [e(mqo, t(Ck.Empty)), e(fqo, t(lv.Refactor)), e(vqo, t(lv.Source))];
    }
  };
rOa = re([C(0, Yr), C(1, sl)], rOa), yn.as(gu.Configuration).registerConfiguration(L8m), yn.as(gu.Configuration).registerConfiguration(Ljk), yn.as(Mu.Workbench).registerWorkbenchContribution(rOa, 4), I(), ut(), Mn(), pr(), I(), Ct(), we(), Xn(), Op(), Sn(), dn();