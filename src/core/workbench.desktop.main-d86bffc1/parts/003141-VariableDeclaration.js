var vjk = class extends vt {
    constructor() {
      super({
        id: "_manageAccountPreferencesForExtension",
        title: De(4810, "Manage Extension Account Preferences"),
        category: De(4811, "Accounts"),
        f1: !1
      });
    }
    run(e, t, n) {
      return e.get(wt).createInstance(W2a).run(t, n);
    }
  },
  W2a = class {
    constructor(e, t, n, i, r, s, o) {
      this._authenticationService = e, this._quickInputService = t, this._dialogService = n, this._authenticationUsageService = i, this._authenticationExtensionsService = r, this._extensionService = s, this._logService = o;
    }
    async run(e, t) {
      if (!e) return;
      const n = await this._extensionService.getExtension(e);
      if (!n) throw new Error(`No extension with id ${e}`);
      const i = new Array(),
        r = new Map();
      if (t) i.push(t), r.set(t, await this._authenticationService.getAccounts(t));else for (const p of this._authenticationService.getProviderIds()) {
        if (p.startsWith(dBo)) continue;
        const g = await this._authenticationService.getAccounts(p);
        for (const f of g) if (this._authenticationUsageService.readAccountUsages(p, f.label).find(b => Bu.equals(b.extensionId, e))) {
          i.push(p), r.set(p, g);
          break;
        }
      }
      let s = i[0];
      if (i.length > 1 && (s = (await this._quickInputService.pick(i.map(g => ({
        label: this._authenticationService.getProvider(g).label,
        id: g
      })), {
        placeHolder: k(4802, null),
        title: k(4803, null)
      }))?.id), !s) {
        await this._dialogService.info(k(4804, null));
        return;
      }
      const o = this._authenticationExtensionsService.getAccountPreference(e, s),
        a = r.get(s),
        c = this._getItems(a, s, o),
        l = this._authenticationService.getProvider(s);
      if (l.supportsMultipleAccounts) {
        const p = a.flatMap(g => this._authenticationUsageService.readAccountUsages(s, g.label).find(f => Bu.equals(f.extensionId, e))).filter(g => !!g).sort((g, f) => f.lastUsed - g.lastUsed)?.[0]?.scopes;
        p && (c.push({
          type: "separator"
        }), c.push({
          providerId: s,
          scopes: p,
          label: k(4805, null)
        }));
      }
      const u = new We(),
        h = this._createQuickPick(u, e, n.displayName ?? n.name, l.label);
      if (c.length === 0) {
        u.add(this._handleNoAccounts(h));
        return;
      }
      h.items = c, h.show();
    }
    _createQuickPick(e, t, n, i) {
      const r = e.add(this._quickInputService.createQuickPick({
        useSeparators: !0
      }));
      return e.add(r.onDidHide(() => {
        e.dispose();
      })), r.placeholder = k(4806, null, n, i), r.title = k(4807, null, n), r.sortByLabel = !1, e.add(r.onDidAccept(async () => {
        r.hide(), await this._accept(t, r.selectedItems);
      })), r;
    }
    _getItems(e, t, n) {
      return e.map(i => n === i.label ? {
        label: i.label,
        account: i,
        providerId: t,
        description: k(4808, null),
        picked: !0
      } : {
        label: i.label,
        account: i,
        providerId: t
      });
    }
    _handleNoAccounts(e) {
      return e.validationMessage = k(4809, null), e.buttons = [this._quickInputService.backButton], e.show(), It.filter(e.onDidTriggerButton, t => t === this._quickInputService.backButton)(() => this.run());
    }
    async _accept(e, t) {
      for (const n of t) {
        let i;
        if (n.account) i = n.account;else try {
          i = (await this._authenticationService.createSession(n.providerId, n.scopes)).account;
        } catch (o) {
          this._logService.error(o);
          continue;
        }
        const r = n.providerId;
        this._authenticationExtensionsService.getAccountPreference(e, r) !== i.label && this._authenticationExtensionsService.updateAccountPreference(e, r, i);
      }
    }
  };
W2a = re([C(0, Cz), C(1, Vs), C(2, Mc), C(3, Eot), C(4, Kar), C(5, Ua), C(6, Gn)], W2a), Xn(), m9();
function x8m(e) {
  return e === "stable" || e === "prerelease" || e === "dev" || e === "dogfood";
}
var _jk = xi.registerCommand("workbench.getCodeExchangeProxyEndpoints", function (e, t) {
    return e.get(fH).options?.codeExchangeProxyEndpoints;
  }),
  bjk = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.authentication;
    }
    render(e) {
      const t = e.contributes?.authentication || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(4828, null), k(4829, null)],
        i = t.sort((r, s) => r.label.localeCompare(s.label)).map(r => [r.label, r.id]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  },
  yjk = yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
    id: "authentication",
    label: k(4830, null),
    access: {
      canToggle: !1
    },
    renderer: new uc(bjk)
  }),
  sei = class extends Ee {
    constructor(e) {
      super(), this._authenticationService = e, this._placeholderMenuItem = this._register(new on()), this._placeholderMenuItem.value = Fn.appendMenuItem(Le.AccountsContext, {
        command: {
          id: "noAuthenticationProviders",
          title: k(4831, null),
          precondition: he.false()
        }
      }), this._register(_jk), this._register(yjk), e.getProviderIds().length && this._clearPlaceholderMenuItem(), this._registerHandlers(), this._registerActions();
    }
    _registerHandlers() {
      this._register(this._authenticationService.onDidRegisterAuthenticationProvider(e => {
        this._clearPlaceholderMenuItem();
      })), this._register(this._authenticationService.onDidUnregisterAuthenticationProvider(e => {
        this._authenticationService.getProviderIds().length || (this._placeholderMenuItem.value = Fn.appendMenuItem(Le.AccountsContext, {
          command: {
            id: "noAuthenticationProviders",
            title: k(4832, null),
            precondition: he.false()
          }
        }));
      }));
    }
    _registerActions() {
      this._register(Ye(gjk)), this._register(Ye(fjk)), this._register(Ye(vjk));
    }
    _clearPlaceholderMenuItem() {
      this._placeholderMenuItem.clear();
    }
  };
sei.ID = "workbench.contrib.authentication", sei = re([C(0, Cz)], sei);
var oei = class {
  constructor(e) {
    this._authenticationUsageService = e, this._initializeExtensionUsageCache();
  }
  async _initializeExtensionUsageCache() {
    await this._authenticationUsageService.initializeExtensionUsageCache();
  }
};
oei.ID = "workbench.contrib.authenticationUsage", oei = re([C(0, Eot)], oei);
var e3e = class extends Ee {
  constructor(e, t, n) {
    super(), this._logService = e, this._configurationService = t, this._storageService = n, this._migrateLegacyReleaseTrack().catch(i => {
      this._logService.error("Glass early preview: failed to migrate legacy release track", i);
    });
  }
  async _migrateLegacyReleaseTrack() {
    const e = this._storageService.get(e3e.STORAGE_KEY_PREVIOUS_RELEASE_TRACK, -1);
    if (e === void 0) return;
    const t = this._configurationService.getValue("update.releaseTrack") ?? "stable";
    if (t === "dev" && x8m(e) && e !== "dev") {
      const n = e === "prerelease" ? "dev" : e;
      n !== t && (this._logService.info(`Glass early preview: restoring release track="${n}"`), await this._configurationService.updateValue("update.releaseTrack", n));
    } else x8m(e) || this._logService.warn(`Glass early preview: ignoring invalid stored release track="${e}"`);
    this._storageService.remove(cBh, -1), this._storageService.remove(e3e.STORAGE_KEY_PREVIOUS_RELEASE_TRACK, -1), this._storageService.remove(e3e.STORAGE_KEY_RELEASE_TRACK_FROZEN, -1);
  }
};
e3e.ID = "workbench.contrib.glassEarlyPreview", e3e.STORAGE_KEY_PREVIOUS_RELEASE_TRACK = "cursor.glass.previousReleaseTrack", e3e.STORAGE_KEY_RELEASE_TRACK_FROZEN = "cursor.glass.releaseTrackFrozen", e3e = re([C(0, Gn), C(1, qt), C(2, _n)], e3e), ls(sei.ID, sei, ds.AfterRestored), ls(oei.ID, oei, ds.Eventually), ls(e3e.ID, e3e, ds.Eventually), I(), ms(), I(), we(), qn(), ut(), ni(), dn(), SC(), Nd(), py(), tc(), tr(), Qt(), Uu(), lo(), pr(), W0(), Nc(), I(), Jt(), zo(), Ct(), Ar(), ut(), ka(), nt(), Vn(), us(), SC(), BA(), Bx(), py(), I$(), rf(), oc(), My(), Em(), m6e(), we(), sG(), $U(), hop(), jg(), Hr(), yu(), Rb(), vXe(), Qt(), bp(), Ir(), Ui(), Bue(), TH(), jc(), tc(), I(), zo(), Ct(), Ar(), kg(), ut(), nt(), ap(), SC(), py(), we(), Qt(), br(), bu(), YEe(), Si(), jc(), Wi(), eo(), gn(), Ul(), Lr(), x4(), $i(), wi(), Sn(), Ux(), lc(), ii(), qn(), Xa(), lo(), di(), ul(), Ir(), ES(), Xw();
function A8m(e) {
  return e.resourceType !== void 0;
}
function Sjk(e) {
  return e.label !== void 0;
}
var t3e = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.userDataProfileManagementService = s, this.userDataProfilesService = o, this.commandService = a, this.workspaceContextService = c, this.hostService = l, this.uriIdentityService = u, this.fileService = h, this.extensionManagementService = p, this.instantiationService = g, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.saveScheduler = this._register(new sc(() => this.doSave(), 500)), this._name = "", this._active = !1, this._disabled = !1, this._name = e, this._icon = t, this._flags = n, this._workspaces = i, this._active = r, this._register(this.onDidChange(f => {
      f.message || this.validate(), this.save();
    })), this._register(this.extensionManagementService.onProfileAwareDidInstallExtensions(f => {
      const v = this.getProfileToWatch();
      v && f.some(b => !b.error && (b.applicationScoped || this.uriIdentityService.extUri.isEqual(b.profileLocation, v.extensionsResource))) && this._onDidChange.fire({
        extensions: !0
      });
    })), this._register(this.extensionManagementService.onProfileAwareDidUninstallExtension(f => {
      const v = this.getProfileToWatch();
      v && !f.error && (f.applicationScoped || this.uriIdentityService.extUri.isEqual(f.profileLocation, v.extensionsResource)) && this._onDidChange.fire({
        extensions: !0
      });
    })), this._register(this.extensionManagementService.onProfileAwareDidUpdateExtensionMetadata(f => {
      const v = this.getProfileToWatch();
      (v && f.local.isApplicationScoped || this.uriIdentityService.extUri.isEqual(f.profileLocation, v?.extensionsResource)) && this._onDidChange.fire({
        extensions: !0
      });
    }));
  }
  get name() {
    return this._name;
  }
  set name(e) {
    e = e.trim(), this._name !== e && (this._name = e, this._onDidChange.fire({
      name: !0
    }));
  }
  get icon() {
    return this._icon;
  }
  set icon(e) {
    this._icon !== e && (this._icon = e, this._onDidChange.fire({
      icon: !0
    }));
  }
  get workspaces() {
    return this._workspaces;
  }
  set workspaces(e) {
    nh(this._workspaces, e, (t, n) => t.toString() === n.toString()) || (this._workspaces = e, this._onDidChange.fire({
      workspaces: !0
    }));
  }
  get flags() {
    return this._flags;
  }
  set flags(e) {
    Wd(this._flags, e) || (this._flags = e, this._onDidChange.fire({
      flags: !0
    }));
  }
  get active() {
    return this._active;
  }
  set active(e) {
    this._active !== e && (this._active = e, this._onDidChange.fire({
      active: !0
    }));
  }
  get message() {
    return this._message;
  }
  set message(e) {
    this._message !== e && (this._message = e, this._onDidChange.fire({
      message: !0
    }));
  }
  get disabled() {
    return this._disabled;
  }
  set disabled(e) {
    this._disabled !== e && (this._disabled = e, this._onDidChange.fire({
      disabled: !0
    }));
  }
  getFlag(e) {
    return this.flags?.[e] ?? !1;
  }
  setFlag(e, t) {
    const n = this.flags ? {
      ...this.flags
    } : {};
    t ? n[e] = !0 : delete n[e], this.flags = n;
  }
  validate() {
    if (!this.name) {
      this.message = k(11567, null);
      return;
    }
    if (this.shouldValidateName() && this.name !== this.getInitialName() && this.userDataProfilesService.profiles.some(e => e.name === this.name)) {
      this.message = k(11568, null, this.name);
      return;
    }
    if (this.flags && this.flags.settings && this.flags.keybindings && this.flags.tasks && this.flags.snippets && this.flags.extensions) {
      this.message = k(11569, null);
      return;
    }
    this.message = void 0;
  }
  async getChildren(e) {
    if (e === void 0) {
      const t = ["settings", "keybindings", "tasks", "snippets", "extensions"];
      return Promise.all(t.map(async n => {
        const i = n === "settings" || n === "keybindings" || n === "tasks" ? await this.getChildrenForResourceType(n) : [];
        return {
          handle: n,
          checkbox: void 0,
          resourceType: n,
          openAction: i.length ? uh({
            id: "_open",
            label: k(11570, null),
            class: Ft.asClassName(Oe.goToFile),
            run: () => i[0]?.openAction?.run()
          }) : void 0
        };
      }));
    }
    return this.getChildrenForResourceType(e);
  }
  async getChildrenForResourceType(e) {
    return [];
  }
  async getChildrenFromProfile(e, t) {
    e = this.getFlag(t) ? this.userDataProfilesService.defaultProfile : e;
    let n = [];
    switch (t) {
      case "settings":
        n = await this.instantiationService.createInstance(szn, e).getChildren();
        break;
      case "keybindings":
        n = await this.instantiationService.createInstance(ozn, e).getChildren();
        break;
      case "snippets":
        n = (await this.instantiationService.createInstance(azn, e).getChildren()) ?? [];
        break;
      case "tasks":
        n = await this.instantiationService.createInstance(czn, e).getChildren();
        break;
      case "extensions":
        n = await this.instantiationService.createInstance(lzn, e).getChildren();
        break;
    }
    return n.map(i => this.toUserDataProfileResourceChildElement(i));
  }
  toUserDataProfileResourceChildElement(e, t, n) {
    return {
      handle: e.handle,
      checkbox: e.checkbox,
      label: e.label ? JT(e.label.label) ? e.label.label.value : e.label.label : "",
      description: ns(e.description) ? e.description : void 0,
      resource: Ae.revive(e.resourceUri),
      icon: e.themeIcon,
      openAction: uh({
        id: "_openChild",
        label: k(11571, null),
        class: Ft.asClassName(Oe.goToFile),
        run: async () => {
          e.parent.type === "extensions" ? await this.commandService.executeCommand("extension.open", e.handle, void 0, !0, void 0, !0) : e.resourceUri && (await this.commandService.executeCommand(Bye, e.resourceUri, [cb], void 0));
        }
      }),
      actions: {
        primary: t,
        contextMenu: n
      }
    };
  }
  getInitialName() {
    return "";
  }
  shouldValidateName() {
    return !0;
  }
  getCurrentWorkspace() {
    const e = this.workspaceContextService.getWorkspace();
    return e.configuration ?? e.folders[0]?.uri;
  }
  openWorkspace(e) {
    this.uriIdentityService.extUri.extname(e) === ove ? this.hostService.openWindow([{
      workspaceUri: e
    }], {
      forceNewWindow: !0
    }) : this.hostService.openWindow([{
      folderUri: e
    }], {
      forceNewWindow: !0
    });
  }
  save() {
    this.saveScheduler.schedule();
  }
  hasUnsavedChanges(e) {
    return this.name !== e.name || this.icon !== e.icon || !Wd(this.flags ?? {}, e.useDefaultFlags ?? {}) || !nh(this.workspaces ?? [], e.workspaces ?? [], (t, n) => t.toString() === n.toString());
  }
  async saveProfile(e) {
    if (!this.hasUnsavedChanges(e) || (this.validate(), this.message)) return;
    const t = this.flags ? this.flags.settings && this.flags.keybindings && this.flags.tasks && this.flags.globalState && this.flags.extensions ? void 0 : this.flags : void 0;
    return await this.userDataProfileManagementService.updateProfile(e, {
      name: this.name,
      icon: this.icon,
      useDefaultFlags: e.useDefaultFlags && !t ? {} : t,
      workspaces: this.workspaces
    });
  }
};
t3e = re([C(5, Tye), C(6, zb), C(7, Wn), C(8, ei), C(9, ec), C(10, xa), C(11, Mi), C(12, aP), C(13, wt)], t3e);
var kP = class extends t3e {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(e.name, e.icon, e.useDefaultFlags, e.workspaces, i.currentProfile.id === e.id, s, o, a, c, l, u, h, p, g), this._profile = e, this.titleButtons = t, this.actions = n, this.userDataProfileService = i, this.configurationService = r, this._isNewWindowProfile = !1, this._isNewWindowProfile = this.configurationService.getValue(nye) === this.profile.name, this._register(r.onDidChangeConfiguration(f => {
      f.affectsConfiguration(nye) && (this.isNewWindowProfile = this.configurationService.getValue(nye) === this.profile.name);
    })), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => this.active = this.userDataProfileService.currentProfile.id === this.profile.id)), this._register(this.userDataProfilesService.onDidChangeProfiles(({
      updated: f
    }) => {
      const v = f.find(b => b.id === this.profile.id);
      v && (this._profile = v, this.reset(), this._onDidChange.fire({
        profile: !0
      }));
    })), this._register(h.watch(this.profile.snippetsHome)), this._register(h.onDidFilesChange(f => {
      f.affects(this.profile.snippetsHome) && this._onDidChange.fire({
        snippets: !0
      });
    }));
  }
  get profile() {
    return this._profile;
  }
  getProfileToWatch() {
    return this.profile;
  }
  reset() {
    this.name = this._profile.name, this.icon = this._profile.icon, this.flags = this._profile.useDefaultFlags, this.workspaces = this._profile.workspaces;
  }
  updateWorkspaces(e, t) {
    const n = new UO(this.workspaces ?? []);
    for (const i of e) n.add(i);
    for (const i of t) n.delete(i);
    this.workspaces = [...n.values()];
  }
  async toggleNewWindowProfile() {
    this._isNewWindowProfile ? await this.configurationService.updateValue(nye, null) : await this.configurationService.updateValue(nye, this.profile.name);
  }
  get isNewWindowProfile() {
    return this._isNewWindowProfile;
  }
  set isNewWindowProfile(e) {
    this._isNewWindowProfile !== e && (this._isNewWindowProfile = e, this._onDidChange.fire({
      newWindowProfile: !0
    }));
  }
  async toggleCurrentWindowProfile() {
    this.userDataProfileService.currentProfile.id === this.profile.id ? await this.userDataProfileManagementService.switchProfile(this.userDataProfilesService.defaultProfile) : await this.userDataProfileManagementService.switchProfile(this.profile);
  }
  async doSave() {
    await this.saveProfile(this.profile);
  }
  async getChildrenForResourceType(e) {
    return e === "extensions" ? (await this.instantiationService.createInstance(lzn, this.profile).getChildren()).map(n => this.toUserDataProfileResourceChildElement(n, void 0, [{
      id: "applyToAllProfiles",
      label: k(11572, null),
      checked: n.applicationScoped,
      enabled: !0,
      class: "",
      tooltip: "",
      run: async () => {
        const r = (await this.extensionManagementService.getInstalled(void 0, this.profile.extensionsResource)).find(s => Ao(s.identifier, n.identifier));
        r && (await this.extensionManagementService.toggleAppliationScope(r, this.profile.extensionsResource));
      }
    }])) : this.getChildrenFromProfile(this.profile, e);
  }
  getInitialName() {
    return this.profile.name;
  }
};
kP = re([C(3, Z_), C(4, qt), C(5, Tye), C(6, zb), C(7, Wn), C(8, ei), C(9, ec), C(10, xa), C(11, Mi), C(12, aP), C(13, wt)], kP);
var G2a = "userdataprofiletemplatepreview",
  gK = class extends t3e {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(e, void 0, void 0, void 0, !1, s, o, a, c, l, u, h, p, g), this.titleButtons = n, this.actions = i, this.userDataProfileImportExportService = r, this._copyFromTemplates = new $c(), this.template = null, this.previewProfileWatchDisposables = this._register(new We()), this.defaultName = e, this._copyFrom = t, this._copyFlags = this.getCopyFlagsFrom(t), this.initialize(), this._register(this.fileService.registerProvider(G2a, this._register(new mga()))), this._register(en(() => {
        this.previewProfile && this.userDataProfilesService.removeProfile(this.previewProfile);
      }));
    }
    get copyFromTemplates() {
      return this._copyFromTemplates;
    }
    get copyFrom() {
      return this._copyFrom;
    }
    set copyFrom(e) {
      this._copyFrom !== e && (this._copyFrom = e, this._onDidChange.fire({
        copyFrom: !0
      }), this.flags = void 0, this.copyFlags = this.getCopyFlagsFrom(e), e instanceof Ae && (this.templatePromise?.cancel(), this.templatePromise = void 0), this.initialize());
    }
    get copyFlags() {
      return this._copyFlags;
    }
    set copyFlags(e) {
      Wd(this._copyFlags, e) || (this._copyFlags = e, this._onDidChange.fire({
        copyFlags: !0
      }));
    }
    get previewProfile() {
      return this._previewProfile;
    }
    set previewProfile(e) {
      this._previewProfile !== e && (this._previewProfile = e, this._onDidChange.fire({
        preview: !0
      }), this.previewProfileWatchDisposables.clear(), this._previewProfile && (this.previewProfileWatchDisposables.add(this.fileService.watch(this._previewProfile.snippetsHome)), this.previewProfileWatchDisposables.add(this.fileService.onDidFilesChange(t => {
        this._previewProfile && t.affects(this._previewProfile.snippetsHome) && this._onDidChange.fire({
          snippets: !0
        });
      }))));
    }
    getProfileToWatch() {
      return this.previewProfile;
    }
    getCopyFlagsFrom(e) {
      return e ? {
        settings: !0,
        keybindings: !0,
        snippets: !0,
        tasks: !0,
        extensions: !0
      } : void 0;
    }
    async initialize() {
      this.disabled = !0;
      try {
        if (this.copyFrom instanceof Ae) {
          await this.resolveTemplate(this.copyFrom), this.template && (this.copyFromTemplates.set(this.copyFrom, this.template.name), this.defaultName === this.name && (this.name = this.defaultName = this.template.name ?? ""), this.defaultIcon === this.icon && (this.icon = this.defaultIcon = this.template.icon), this.setCopyFlag("settings", !!this.template.settings), this.setCopyFlag("keybindings", !!this.template.keybindings), this.setCopyFlag("tasks", !!this.template.tasks), this.setCopyFlag("snippets", !!this.template.snippets), this.setCopyFlag("extensions", !!this.template.extensions), this._onDidChange.fire({
            copyFromInfo: !0
          }));
          return;
        }
        if (AYe(this.copyFrom)) {
          this.defaultName === this.name && (this.name = this.defaultName = k(11573, null, this.copyFrom.name)), this.defaultIcon === this.icon && (this.icon = this.defaultIcon = this.copyFrom.icon), this.setCopyFlag("settings", !0), this.setCopyFlag("keybindings", !0), this.setCopyFlag("tasks", !0), this.setCopyFlag("snippets", !0), this.setCopyFlag("extensions", !0), this._onDidChange.fire({
            copyFromInfo: !0
          });
          return;
        }
        this.defaultName === this.name && (this.name = this.defaultName = k(11574, null)), this.defaultIcon === this.icon && (this.icon = this.defaultIcon = void 0), this.setCopyFlag("settings", !1), this.setCopyFlag("keybindings", !1), this.setCopyFlag("tasks", !1), this.setCopyFlag("snippets", !1), this.setCopyFlag("extensions", !1), this._onDidChange.fire({
          copyFromInfo: !0
        });
      } finally {
        this.disabled = !1;
      }
    }
    async resolveTemplate(e) {
      return this.templatePromise || (this.templatePromise = Vb(async t => {
        const n = await this.userDataProfileImportExportService.resolveProfileTemplate(e);
        t.isCancellationRequested || (this.template = n);
      })), await this.templatePromise, this.template;
    }
    hasResource(e) {
      if (this.template) switch (e) {
        case "settings":
          return !!this.template.settings;
        case "keybindings":
          return !!this.template.keybindings;
        case "snippets":
          return !!this.template.snippets;
        case "tasks":
          return !!this.template.tasks;
        case "extensions":
          return !!this.template.extensions;
      }
      return !0;
    }
    getCopyFlag(e) {
      return this.copyFlags?.[e] ?? !1;
    }
    setCopyFlag(e, t) {
      const n = this.copyFlags ? {
        ...this.copyFlags
      } : {};
      n[e] = t, this.copyFlags = n;
    }
    getCopyFromName() {
      if (AYe(this.copyFrom)) return this.copyFrom.name;
      if (this.copyFrom instanceof Ae) return this.copyFromTemplates.get(this.copyFrom);
    }
    async getChildrenForResourceType(e) {
      return this.getFlag(e) ? this.getChildrenFromProfile(this.userDataProfilesService.defaultProfile, e) : this.getCopyFlag(e) ? this.previewProfile ? this.getChildrenFromProfile(this.previewProfile, e) : this.copyFrom instanceof Ae ? (await this.resolveTemplate(this.copyFrom), this.template ? this.getChildrenFromProfileTemplate(this.template, e) : []) : this.copyFrom ? this.getChildrenFromProfile(this.copyFrom, e) : [] : [];
    }
    async getChildrenFromProfileTemplate(e, t) {
      const n = Ae.from({
          scheme: G2a,
          path: `/root/profiles/${e.name}`
        }),
        i = Ae.from({
          scheme: G2a,
          path: `/root/cache/${e.name}`
        }),
        r = gBt(zn(), this.name, n, i);
      switch (t) {
        case "settings":
          return e.settings ? (await this.instantiationService.createInstance(Kat).apply(e.settings, r), this.getChildrenFromProfile(r, t)) : [];
        case "keybindings":
          return e.keybindings ? (await this.instantiationService.createInstance(Yat).apply(e.keybindings, r), this.getChildrenFromProfile(r, t)) : [];
        case "snippets":
          return e.snippets ? (await this.instantiationService.createInstance(yGe).apply(e.snippets, r), this.getChildrenFromProfile(r, t)) : [];
        case "tasks":
          return e.tasks ? (await this.instantiationService.createInstance(Xat).apply(e.tasks, r), this.getChildrenFromProfile(r, t)) : [];
        case "extensions":
          return e.extensions ? (await this.instantiationService.createInstance(hga, e.extensions).getChildren()).map(o => this.toUserDataProfileResourceChildElement(o)) : [];
      }
      return [];
    }
    shouldValidateName() {
      return !this.copyFrom;
    }
    getInitialName() {
      return this.previewProfile?.name ?? "";
    }
    async doSave() {
      if (this.previewProfile) {
        const e = await this.saveProfile(this.previewProfile);
        e && (this.previewProfile = e);
      }
    }
  };
gK = re([C(4, FYt), C(5, Tye), C(6, zb), C(7, Wn), C(8, ei), C(9, ec), C(10, xa), C(11, Mi), C(12, aP), C(13, wt)], gK);
var gDt = class extends xpe {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.userDataProfileService = e, this.userDataProfilesService = t, this.userDataProfileManagementService = n, this.userDataProfileImportExportService = i, this.dialogService = r, this.telemetryService = s, this.hostService = o, this.productService = a, this.openerService = c, this.instantiationService = l, this._profiles = [], this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
    for (const u of t.profiles) u.isTransient || this._profiles.push(this.createProfileElement(u));
    this._register(en(() => this._profiles.splice(0, this._profiles.length).map(([, u]) => u.dispose()))), this._register(t.onDidChangeProfiles(u => this.onDidChangeProfiles(u)));
  }
  static getInstance(e) {
    return gDt.INSTANCE || (gDt.INSTANCE = e.createInstance(gDt)), gDt.INSTANCE;
  }
  get profiles() {
    return this._profiles.map(([e]) => e).sort((e, t) => e instanceof gK ? 1 : t instanceof gK || e instanceof kP && e.profile.isDefault ? -1 : t instanceof kP && t.profile.isDefault ? 1 : e.name.localeCompare(t.name));
  }
  onDidChangeProfiles(e) {
    let t = !1;
    for (const n of e.added) !n.isTransient && n.name !== this.newProfileElement?.name && (t = !0, this._profiles.push(this.createProfileElement(n)));
    for (const n of e.removed) {
      n.id === this.newProfileElement?.previewProfile?.id && (this.newProfileElement.previewProfile = void 0);
      const i = this._profiles.findIndex(([r]) => r instanceof kP && r.profile.id === n.id);
      i !== -1 && (t = !0, this._profiles.splice(i, 1).map(([, r]) => r.dispose()));
    }
    t && this._onDidChange.fire(void 0);
  }
  getTemplates() {
    return this.templates || (this.templates = this.userDataProfileManagementService.getBuiltinProfileTemplates()), this.templates;
  }
  createProfileElement(e) {
    const t = new We(),
      n = t.add(new dr("userDataProfile.activate", k(11575, null), Ft.asClassName(Oe.check), !0, () => this.userDataProfileManagementService.switchProfile(l.profile))),
      i = t.add(new dr("userDataProfile.copyFromProfile", k(11576, null), Ft.asClassName(Oe.copy), !0, () => this.createNewProfile(l.profile))),
      r = t.add(new dr("userDataProfile.export", k(11577, null), Ft.asClassName(Oe.export), !0, () => this.userDataProfileImportExportService.exportProfile(e))),
      s = t.add(new dr("userDataProfile.delete", k(11578, null), Ft.asClassName(Oe.trash), !0, () => this.removeProfile(l.profile))),
      o = t.add(new dr("userDataProfile.newWindow", k(11579, null), Ft.asClassName(Oe.emptyWindow), !0, () => this.openWindow(l.profile))),
      a = [];
    a.push(n), a.push(o);
    const c = [];
    c.push(i), c.push(r), e.isDefault || (c.push(new Jc()), c.push(s));
    const l = t.add(this.instantiationService.createInstance(kP, e, [[], []], [a, c]));
    return n.enabled = this.userDataProfileService.currentProfile.id !== l.profile.id, t.add(this.userDataProfileService.onDidChangeCurrentProfile(() => n.enabled = this.userDataProfileService.currentProfile.id !== l.profile.id)), [l, t];
  }
  async createNewProfile(e) {
    if (this.newProfileElement) {
      if (!(await this.dialogService.confirm({
        type: "info",
        message: k(11580, null),
        primaryButton: k(11581, null),
        cancelButton: k(11582, null)
      })).confirmed) return;
      this.revert();
    }
    if (e instanceof Ae) try {
      await this.userDataProfileImportExportService.resolveProfileTemplate(e);
    } catch (t) {
      this.dialogService.error(Wm(t));
      return;
    }
    if (!this.newProfileElement) {
      const t = new We(),
        n = new So();
      t.add(en(() => n.dispose(!0)));
      const i = [],
        r = [],
        s = t.add(new dr("userDataProfile.create", k(11583, null), void 0, !0, () => this.saveNewProfile(!1, n.token)));
      i.push(s), Fl && e instanceof Ae && bBo(e) && i.push(t.add(new dr("userDataProfile.createInDesktop", k(11584, null, this.productService.nameLong), void 0, !0, () => this.openerService.open(e, {
        openExternal: !0
      }))));
      const o = t.add(new dr("userDataProfile.cancel", k(11585, null), Ft.asClassName(Oe.trash), !0, () => this.discardNewProfile()));
      r.push(o);
      const a = t.add(new dr("userDataProfile.preview", k(11586, null), Ft.asClassName(Oe.openPreview), !0, () => this.previewNewProfile(n.token)));
      r.push(a);
      const c = t.add(new dr("userDataProfile.export", k(11587, null), Ft.asClassName(Oe.export), AYe(e), () => this.exportNewProfile(n.token)));
      this.newProfileElement = t.add(this.instantiationService.createInstance(gK, e ? "" : k(11588, null), e, [i, r], [[o], [c]]));
      const l = () => {
        s.enabled && (this.newProfileElement?.copyFrom && this.userDataProfilesService.profiles.some(u => !u.isTransient && u.name === this.newProfileElement?.name) ? s.label = k(11589, null) : s.label = k(11590, null));
      };
      l(), t.add(this.newProfileElement.onDidChange(u => {
        (u.preview || u.disabled || u.message) && (s.enabled = !this.newProfileElement?.disabled && !this.newProfileElement?.message, a.enabled = !this.newProfileElement?.previewProfile && !this.newProfileElement?.disabled && !this.newProfileElement?.message), (u.name || u.copyFrom) && (l(), c.enabled = AYe(this.newProfileElement?.copyFrom));
      })), t.add(this.userDataProfilesService.onDidChangeProfiles(u => {
        l(), this.newProfileElement?.validate();
      })), this._profiles.push([this.newProfileElement, t]), this._onDidChange.fire(this.newProfileElement);
    }
    return this.newProfileElement;
  }
  revert() {
    this.removeNewProfile(), this._onDidChange.fire(void 0);
  }
  removeNewProfile() {
    if (this.newProfileElement) {
      const e = this._profiles.findIndex(([t]) => t === this.newProfileElement);
      e !== -1 && this._profiles.splice(e, 1).map(([, t]) => t.dispose()), this.newProfileElement = void 0;
    }
  }
  async previewNewProfile(e) {
    if (!this.newProfileElement || this.newProfileElement.previewProfile) return;
    const t = await this.saveNewProfile(!0, e);
    t && (this.newProfileElement.previewProfile = t, Fl ? await this.userDataProfileManagementService.switchProfile(t) : await this.openWindow(t));
  }
  async exportNewProfile(e) {
    if (!this.newProfileElement || !AYe(this.newProfileElement.copyFrom)) return;
    const t = gBt(zn(), this.newProfileElement.name, this.newProfileElement.copyFrom.location, this.newProfileElement.copyFrom.cacheHome, {
      icon: this.newProfileElement.icon,
      useDefaultFlags: this.newProfileElement.flags
    }, this.userDataProfilesService.defaultProfile);
    await this.userDataProfileImportExportService.exportProfile(t, this.newProfileElement.copyFlags);
  }
  async saveNewProfile(e, t) {
    if (!this.newProfileElement || (this.newProfileElement.validate(), this.newProfileElement.message)) return;
    this.newProfileElement.disabled = !0;
    let n;
    try {
      if (this.newProfileElement.previewProfile) e || (n = await this.userDataProfileManagementService.updateProfile(this.newProfileElement.previewProfile, {
        transient: !1
      }));else {
        const {
            flags: i,
            icon: r,
            name: s,
            copyFrom: o
          } = this.newProfileElement,
          a = i ? i.settings && i.keybindings && i.tasks && i.globalState && i.extensions ? void 0 : i : void 0;
        if (o instanceof Ae) {
          const c = await this.newProfileElement.resolveTemplate(o);
          c && (n = await this.userDataProfileImportExportService.createProfileFromTemplate(c, {
            name: s,
            useDefaultFlags: a,
            icon: r,
            resourceTypeFlags: this.newProfileElement.copyFlags,
            transient: e
          }, t ?? ur.None));
        } else AYe(o) ? n = await this.userDataProfileImportExportService.createFromProfile(o, {
          name: s,
          useDefaultFlags: a,
          icon: r,
          resourceTypeFlags: this.newProfileElement.copyFlags,
          transient: e
        }, t ?? ur.None) : n = await this.userDataProfileManagementService.createProfile(s, {
          useDefaultFlags: a,
          icon: r,
          transient: e
        });
      }
    } finally {
      this.newProfileElement && (this.newProfileElement.disabled = !1);
    }
    if (t?.isCancellationRequested) {
      if (n) try {
        await this.userDataProfileManagementService.removeProfile(n);
      } catch {}
      return;
    }
    if (n && !n.isTransient && this.newProfileElement) {
      this.removeNewProfile();
      const i = this._profiles.find(([r]) => r.name === n.name);
      i ? this._onDidChange.fire(i[0]) : this.onDidChangeProfiles({
        added: [n],
        removed: [],
        updated: [],
        all: this.userDataProfilesService.profiles
      });
    }
    return n;
  }
  async discardNewProfile() {
    if (this.newProfileElement) {
      if (this.newProfileElement.previewProfile) {
        await this.userDataProfileManagementService.removeProfile(this.newProfileElement.previewProfile);
        return;
      }
      this.removeNewProfile(), this._onDidChange.fire(void 0);
    }
  }
  async removeProfile(e) {
    (await this.dialogService.confirm({
      type: "info",
      message: k(11591, null, e.name),
      primaryButton: k(11592, null),
      cancelButton: k(11593, null)
    })).confirmed && (await this.userDataProfileManagementService.removeProfile(e));
  }
  async openWindow(e) {
    await this.hostService.openWindow({
      forceProfile: e.name
    });
  }
};