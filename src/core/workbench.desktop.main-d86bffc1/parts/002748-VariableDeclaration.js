var dga = class {
    constructor() {
      this.type = "extensions", this.handle = "extensions", this.label = {
        label: k(13272, null)
      }, this.collapsibleState = RF.Expanded, this.contextValue = "extensions", this.excludedExtensions = new Set();
    }
    async getChildren() {
      const e = (await this.getExtensions()).sort((n, i) => (n.displayName ?? n.identifier.id).localeCompare(i.displayName ?? i.identifier.id)),
        t = this;
      return e.map(n => ({
        ...n,
        handle: n.identifier.id.toLowerCase(),
        parent: this,
        label: {
          label: n.displayName || n.identifier.id
        },
        description: n.applicationScoped ? k(13273, null) : void 0,
        collapsibleState: RF.None,
        checkbox: t.checkbox ? {
          get isChecked() {
            return !t.excludedExtensions.has(n.identifier.id.toLowerCase());
          },
          set isChecked(i) {
            i ? t.excludedExtensions.delete(n.identifier.id.toLowerCase()) : t.excludedExtensions.add(n.identifier.id.toLowerCase());
          },
          tooltip: k(13274, null, n.displayName || n.identifier.id),
          accessibilityInformation: {
            label: k(13275, null, n.displayName || n.identifier.id)
          }
        } : void 0,
        themeIcon: Oe.extensions,
        command: {
          id: "extension.open",
          title: "",
          arguments: [n.identifier.id, void 0, !0]
        }
      }));
    }
    async hasContent() {
      return (await this.getExtensions()).length > 0;
    }
  },
  lzn = class extends dga {
    constructor(e, t) {
      super(), this.profile = e, this.instantiationService = t;
    }
    isFromDefaultProfile() {
      return !this.profile.isDefault && !!this.profile.useDefaultFlags?.extensions;
    }
    getExtensions() {
      return this.instantiationService.createInstance(XOe).getLocalExtensions(this.profile);
    }
    async getContent() {
      return this.instantiationService.createInstance(XOe).getContent(this.profile, [...this.excludedExtensions.values()]);
    }
  };
lzn = re([C(1, wt)], lzn);
var hga = class extends dga {
  constructor(e, t) {
    super(), this.content = e, this.instantiationService = t;
  }
  isFromDefaultProfile() {
    return !1;
  }
  getExtensions() {
    return this.instantiationService.createInstance(XOe).getProfileExtensions(this.content);
  }
  async getContent() {
    const e = this.instantiationService.createInstance(XOe),
      t = await e.getProfileExtensions(this.content);
    return e.toContent(t, [...this.excludedExtensions.values()]);
  }
};
hga = re([C(1, wt)], hga), I(), ut(), nt(), Xn(), Vn(), ul(), x4(), bd();
var Ktn = class {
  constructor(e, t, n) {
    this.storageService = e, this.userDataProfileStorageService = t, this.logService = n;
  }
  async getContent(e) {
    const t = await this.getGlobalState(e);
    return JSON.stringify(t);
  }
  async apply(e, t) {
    const n = JSON.parse(e);
    await this.writeGlobalState(n, t);
  }
  async getGlobalState(e) {
    const t = {},
      n = await this.userDataProfileStorageService.readStorageData(e);
    for (const [i, r] of n) r.value !== void 0 && r.target === 0 && (t[i] = r.value);
    return {
      storage: t
    };
  }
  async writeGlobalState(e, t) {
    const n = Object.keys(e.storage);
    if (n.length) {
      const i = new Map(),
        r = [...this.storageService.keys(-1, 1), ...this.storageService.keys(1, 0), ...this.storageService.keys(1, 1)];
      for (const s of n) r.includes(s) ? this.logService.info(`Importing Profile (${t.name}): Ignoring global state key '${s}' because it is not a profile key.`) : i.set(s, e.storage[s]);
      await this.userDataProfileStorageService.updateStorageData(t, i, 0);
    }
  }
};
Ktn = re([C(0, _n), C(1, U0r), C(2, Gn)], Ktn);
var a_m = class {
    constructor(e, t) {
      this.resource = e, this.uriIdentityService = t, this.type = "globalState", this.handle = "globalState", this.label = {
        label: k(13276, null)
      }, this.collapsibleState = RF.Collapsed;
    }
    async getChildren() {
      return [{
        handle: this.resource.toString(),
        resourceUri: this.resource,
        collapsibleState: RF.None,
        accessibilityInformation: {
          label: this.uriIdentityService.extUri.basename(this.resource)
        },
        parent: this,
        command: {
          id: Bye,
          title: "",
          arguments: [this.resource, void 0, void 0]
        }
      }];
    }
  },
  pga = class extends a_m {
    constructor(e, t, n, i) {
      super(t, n), this.profile = e, this.instantiationService = i;
    }
    async hasContent() {
      const e = await this.instantiationService.createInstance(Ktn).getGlobalState(this.profile);
      return Object.keys(e.storage).length > 0;
    }
    async getContent() {
      return this.instantiationService.createInstance(Ktn).getContent(this.profile);
    }
    isFromDefaultProfile() {
      return !this.profile.isDefault && !!this.profile.useDefaultFlags?.globalState;
    }
  };
pga = re([C(2, xa), C(3, wt)], pga), I(), Fo(), Ct(), we(), Ui(), LCe(), Wi();
var c_m = class {
    constructor(e) {
      this.type = GP.File, this.ctime = Date.now(), this.mtime = Date.now(), this.size = 0, this.name = e;
    }
  },
  uzn = class {
    constructor(e) {
      this.type = GP.Directory, this.ctime = Date.now(), this.mtime = Date.now(), this.size = 0, this.name = e, this.entries = new Map();
    }
  },
  mga = class extends Ee {
    constructor() {
      super(...arguments), this.memoryFdCounter = 0, this.fdMemory = new Map(), this._onDidChangeCapabilities = this._register(new be()), this.onDidChangeCapabilities = this._onDidChangeCapabilities.event, this._capabilities = 1026, this.root = new uzn(""), this._onDidChangeFile = this._register(new be()), this.onDidChangeFile = this._onDidChangeFile.event, this._bufferedChanges = [];
    }
    get capabilities() {
      return this._capabilities;
    }
    setReadOnly(e) {
      const t = !!(this._capabilities & 2048);
      e !== t && (this._capabilities = e ? 3074 : 1026, this._onDidChangeCapabilities.fire());
    }
    async stat(e) {
      return this._lookup(e, !1);
    }
    async readdir(e) {
      const t = this._lookupAsDirectory(e, !1),
        n = [];
      return t.entries.forEach((i, r) => n.push([r, i.type])), n;
    }
    async readFile(e) {
      const t = this._lookupAsFile(e, !1).data;
      if (t) return t;
      throw WP("file not found", xb.FileNotFound);
    }
    readFileStream(e) {
      const t = this._lookupAsFile(e, !1).data,
        n = t9e(i => Ai.concat(i.map(r => Ai.wrap(r))).buffer);
      return n.end(t), n;
    }
    async writeFile(e, t, n) {
      const i = _o(e),
        r = this._lookupParentDirectory(e);
      let s = r.entries.get(i);
      if (s instanceof uzn) throw WP("file is directory", xb.FileIsADirectory);
      if (!s && !n.create) throw WP("file not found", xb.FileNotFound);
      if (s && n.create && !n.overwrite) throw WP("file exists already", xb.FileExists);
      s || (s = new c_m(i), r.entries.set(i, s), this._fireSoon({
        type: 1,
        resource: e
      })), s.mtime = Date.now(), s.size = t.byteLength, s.data = t, this._fireSoon({
        type: 0,
        resource: e
      });
    }
    open(e, t) {
      const n = this._lookupAsFile(e, !1).data;
      if (n) {
        const i = this.memoryFdCounter++;
        return this.fdMemory.set(i, n), Promise.resolve(i);
      }
      throw WP("file not found", xb.FileNotFound);
    }
    close(e) {
      return this.fdMemory.delete(e), Promise.resolve();
    }
    read(e, t, n, i, r) {
      const s = this.fdMemory.get(e);
      if (!s) throw WP("No file with that descriptor open", xb.Unavailable);
      const o = Ai.wrap(s).slice(t, t + r);
      return n.set(o.buffer, i), Promise.resolve(o.byteLength);
    }
    write(e, t, n, i, r) {
      const s = this.fdMemory.get(e);
      if (!s) throw WP("No file with that descriptor open", xb.Unavailable);
      const o = Ai.wrap(n).slice(i, i + r);
      return s.set(o.buffer, t), Promise.resolve(o.byteLength);
    }
    async rename(e, t, n) {
      if (!n.overwrite && this._lookup(t, !0)) throw WP("file exists already", xb.FileExists);
      const i = this._lookup(e, !1),
        r = this._lookupParentDirectory(e),
        s = this._lookupParentDirectory(t),
        o = _o(t);
      r.entries.delete(i.name), i.name = o, s.entries.set(o, i), this._fireSoon({
        type: 2,
        resource: e
      }, {
        type: 1,
        resource: t
      });
    }
    async delete(e, t) {
      const n = fl(e),
        i = _o(e),
        r = this._lookupAsDirectory(n, !1);
      r.entries.has(i) && (r.entries.delete(i), r.mtime = Date.now(), r.size -= 1, this._fireSoon({
        type: 0,
        resource: n
      }, {
        resource: e,
        type: 2
      }));
    }
    async mkdir(e) {
      if (this._lookup(e, !0)) throw WP("file exists already", xb.FileExists);
      const t = _o(e),
        n = fl(e),
        i = this._lookupAsDirectory(n, !1),
        r = new uzn(t);
      i.entries.set(r.name, r), i.mtime = Date.now(), i.size += 1, this._fireSoon({
        type: 0,
        resource: n
      }, {
        type: 1,
        resource: e
      });
    }
    _lookup(e, t) {
      const n = e.path.split("/");
      let i = this.root;
      for (const r of n) {
        if (!r) continue;
        let s;
        if (i instanceof uzn && (s = i.entries.get(r)), !s) {
          if (t) return;
          throw WP("file not found", xb.FileNotFound);
        }
        i = s;
      }
      return i;
    }
    _lookupAsDirectory(e, t) {
      const n = this._lookup(e, t);
      if (n instanceof uzn) return n;
      throw WP("file not a directory", xb.FileNotADirectory);
    }
    _lookupAsFile(e, t) {
      const n = this._lookup(e, t);
      if (n instanceof c_m) return n;
      throw WP("file is a directory", xb.FileIsADirectory);
    }
    _lookupParentDirectory(e) {
      const t = fl(e);
      return this._lookupAsDirectory(t, !1);
    }
    watch(e, t) {
      return Ee.None;
    }
    _fireSoon(...e) {
      this._bufferedChanges.push(...e), this._fireSoonHandle && clearTimeout(this._fireSoonHandle), this._fireSoonHandle = setTimeout(() => {
        this._onDidChangeFile.fire(this._bufferedChanges), this._bufferedChanges.length = 0;
      }, 5);
    }
    dispose() {
      super.dispose(), this.fdMemory.clear();
    }
  };
lo(), bp(), mc(), tc(), Fo(), Ui(), Ls(), hi(), Lr(), Zp(), Lp(), Xa(), Ir(), gn(), ii(), Xn();
function jBS(e) {
  const t = e;
  return !!(t && typeof t == "object" && t.name && typeof t.name == "string" && (dm(t.icon) || typeof t.icon == "string") && (dm(t.settings) || typeof t.settings == "string") && (dm(t.globalState) || typeof t.globalState == "string") && (dm(t.extensions) || typeof t.extensions == "string"));
}
var gga = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.instantiationService = e, this.userDataProfileService = t, this.userDataProfileManagementService = n, this.userDataProfilesService = i, this.extensionService = r, this.quickInputService = s, this.progressService = o, this.dialogService = a, this.clipboardService = c, this.openerService = l, this.requestService = u, this.productService = h, this.uriIdentityService = p, this.logService = g, this.profileContentHandlers = new Map(), this._register(this.registerProfileContentHandler(ft.file, this.fileUserDataProfileContentHandler = e.createInstance(fga)));
  }
  registerProfileContentHandler(e, t) {
    if (this.profileContentHandlers.has(e)) throw new Error(`Profile content handler with id '${e}' already registered.`);
    return this.profileContentHandlers.set(e, t), en(() => this.unregisterProfileContentHandler(e));
  }
  unregisterProfileContentHandler(e) {
    this.profileContentHandlers.delete(e);
  }
  async createFromProfile(e, t, n) {
    const i = new We();
    let r;
    i.add(n.onCancellationRequested(() => r.cancel()));
    let s;
    return this.progressService.withProgress({
      location: 15,
      delay: 500,
      sticky: !0,
      cancellable: !0
    }, async o => {
      const a = c => o.report({
        message: k(13282, null, c)
      });
      r = Vb(async c => {
        const u = await i.add(this.instantiationService.createInstance(dzn, e, {
          ...t?.resourceTypeFlags,
          extensions: !1
        })).getProfileTemplate(t.name ?? e.name, t?.icon);
        s = await this.getProfileToImport({
          ...u,
          name: t.name ?? u.name
        }, !!t.transient, t), s && (c.isCancellationRequested || (await this.applyProfileTemplate(u, s, t, a, c)));
      });
      try {
        await r, s && (t?.resourceTypeFlags?.extensions ?? !0) && (a(k(13283, null)), await this.instantiationService.createInstance(XOe).copy(e, s, !1));
      } catch (c) {
        s && (await this.userDataProfilesService.removeProfile(s), s = void 0), Ia(c) || (this.logService.error("Create Profile: failed while creating from existing profile", c), await this.dialogService.error(k(13284, null, e.name), Wm(c)));
      }
      return s;
    }, () => r.cancel()).finally(() => i.dispose());
  }
  async createProfileFromTemplate(e, t, n) {
    const i = new We();
    let r;
    i.add(n.onCancellationRequested(() => r.cancel()));
    let s;
    return this.progressService.withProgress({
      location: 15,
      delay: 500,
      sticky: !0,
      cancellable: !0
    }, async o => {
      const a = c => o.report({
        message: k(13285, null, c)
      });
      r = Vb(async c => {
        s = await this.getProfileToImport({
          ...e,
          name: t.name ?? e.name
        }, !!t.transient, t), s && (c.isCancellationRequested || (await this.applyProfileTemplate(e, s, t, a, c)));
      });
      try {
        await r;
      } catch (c) {
        s && c instanceof YOe ? await this.dialogService.warn(c.hasAppliedExtensions ? k(13286, null, s.name) : k(13287, null, s.name), Wm(c)) : s && c instanceof uga ? await this.dialogService.warn(k(13288, null, s.name), Wm(c)) : s && (await this.userDataProfilesService.removeProfile(s), s = void 0), !Ia(c) && !(c instanceof YOe) && !(c instanceof uga) && (this.logService.error("Create Profile: failed while applying imported profile template", c), await this.dialogService.error(k(13289, null), Wm(c)));
      }
      return s;
    }, () => r.cancel()).finally(() => i.dispose());
  }
  async applyProfileTemplate(e, t, n, i, r) {
    e.settings && (n.resourceTypeFlags?.settings ?? !0) && !t.useDefaultFlags?.settings && (i(k(13290, null)), await this.instantiationService.createInstance(Kat).apply(e.settings, t)), !r.isCancellationRequested && (e.keybindings && (n.resourceTypeFlags?.keybindings ?? !0) && !t.useDefaultFlags?.keybindings && (i(k(13291, null)), await this.instantiationService.createInstance(Yat).apply(e.keybindings, t)), !r.isCancellationRequested && (e.tasks && (n.resourceTypeFlags?.tasks ?? !0) && !t.useDefaultFlags?.tasks && (i(k(13292, null)), await this.instantiationService.createInstance(Xat).apply(e.tasks, t)), !r.isCancellationRequested && (e.snippets && (n.resourceTypeFlags?.snippets ?? !0) && !t.useDefaultFlags?.snippets && (i(k(13293, null)), await this.instantiationService.createInstance(yGe).apply(e.snippets, t)), !r.isCancellationRequested && (e.globalState && !t.useDefaultFlags?.globalState && (i(k(13294, null)), await this.instantiationService.createInstance(Ktn).apply(e.globalState, t)), !r.isCancellationRequested && e.extensions && (n.resourceTypeFlags?.extensions ?? !0) && !t.useDefaultFlags?.extensions && (i(k(13295, null)), await this.instantiationService.createInstance(XOe).apply(e.extensions, t, i, r))))));
  }
  async exportProfile(e, t) {
    const n = new We();
    try {
      const i = n.add(this.instantiationService.createInstance(dzn, e, t));
      await this.doExportProfile(i, 15);
    } finally {
      n.dispose();
    }
  }
  async createTroubleshootProfile() {
    const e = this.instantiationService.createInstance(dzn, this.userDataProfileService.currentProfile, void 0);
    try {
      const t = await e.getProfileTemplate(k(13296, null), void 0);
      await this.progressService.withProgress({
        location: 15,
        delay: 1e3,
        sticky: !0
      }, async n => {
        const i = s => n.report({
            message: k(13297, null, s)
          }),
          r = await this.doCreateProfile(t, !0, !1, {
            useDefaultFlags: this.userDataProfileService.currentProfile.useDefaultFlags
          }, i);
        r && (i(k(13298, null)), await this.instantiationService.createInstance(XOe).copy(this.userDataProfileService.currentProfile, r, !0), i(k(13299, null)), await this.userDataProfileManagementService.switchProfile(r));
      });
    } finally {
      e.dispose();
    }
  }
  async doExportProfile(e, t) {
    const n = await e.getProfileToExport();
    if (!n) return;
    const i = new We();
    try {
      await this.progressService.withProgress({
        location: t,
        title: k(13300, null, a2e.value)
      }, async r => {
        const s = await this.pickProfileContentHandler(n.name);
        if (!s) return;
        const o = this.profileContentHandlers.get(s);
        if (!o) return;
        const a = await o.saveProfile(n.name.replace("/", "-"), JSON.stringify(n), ur.None);
        if (!a) return;
        const c = k(13301, null, n.name);
        if (o.extensionId) {
          const l = [],
            u = this.productService.webUrl ? `${this.productService.webUrl}/${IUn}/${s}/${a.id}` : Q7_(`/${s}/${a.id}`, this.productService).toString();
          l.push({
            label: k(13302, null),
            run: () => this.clipboardService.writeText(u)
          }), this.productService.webUrl ? l.push({
            label: k(13303, null),
            run: async () => {
              await this.openerService.open(u);
            }
          }) : l.push({
            label: k(13304, null, o.name),
            run: async () => {
              await this.openerService.open(a.link.toString());
            }
          }), await this.dialogService.prompt({
            type: Ws.Info,
            message: c,
            buttons: l,
            cancelButton: k(13305, null)
          });
        } else await this.dialogService.info(c);
      });
    } finally {
      i.dispose();
    }
  }
  async resolveProfileTemplate(e, t) {
    const n = await this.resolveProfileContent(e);
    if (n === null) return null;
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      throw new Error(k(13306, null));
    }
    if (!jBS(i)) throw new Error(k(13307, null));
    return t?.name && (i.name = t.name), t?.icon && (i.icon = t.icon), t?.resourceTypeFlags?.settings === !1 && (i.settings = void 0), t?.resourceTypeFlags?.keybindings === !1 && (i.keybindings = void 0), t?.resourceTypeFlags?.snippets === !1 && (i.snippets = void 0), t?.resourceTypeFlags?.tasks === !1 && (i.tasks = void 0), t?.resourceTypeFlags?.globalState === !1 && (i.globalState = void 0), t?.resourceTypeFlags?.extensions === !1 && (i.extensions = void 0), i;
  }
  async doCreateProfile(e, t, n, i, r) {
    const s = await this.getProfileToImport(e, t, i);
    if (s) return e.settings && !s.useDefaultFlags?.settings && (r(k(13308, null)), await this.instantiationService.createInstance(Kat).apply(e.settings, s)), e.keybindings && !s.useDefaultFlags?.keybindings && (r(k(13309, null)), await this.instantiationService.createInstance(Yat).apply(e.keybindings, s)), e.tasks && !s.useDefaultFlags?.tasks && (r(k(13310, null)), await this.instantiationService.createInstance(Xat).apply(e.tasks, s)), e.snippets && !s.useDefaultFlags?.snippets && (r(k(13311, null)), await this.instantiationService.createInstance(yGe).apply(e.snippets, s)), e.globalState && !s.useDefaultFlags?.globalState && (r(k(13312, null)), await this.instantiationService.createInstance(Ktn).apply(e.globalState, s)), e.extensions && n && !s.useDefaultFlags?.extensions && (r(k(13313, null)), await this.instantiationService.createInstance(XOe).apply(e.extensions, s)), s;
  }
  async resolveProfileContent(e) {
    if (await this.fileUserDataProfileContentHandler.canHandle(e)) return this.fileUserDataProfileContentHandler.readProfile(e, ur.None);
    if (bBo(e)) {
      let n, i;
      e.authority === IUn ? (i = this.uriIdentityService.extUri.basename(e), n = this.uriIdentityService.extUri.basename(this.uriIdentityService.extUri.dirname(e))) : (n = e.authority.substring(yBo.length), i = Ae.parse(e.path.substring(1))), await this.extensionService.activateByEvent(`onProfile:${n}`);
      const r = this.profileContentHandlers.get(n);
      if (r) return r.readProfile(i, ur.None);
    }
    await this.extensionService.activateByEvent("onProfile");
    for (const n of this.profileContentHandlers.values()) {
      const i = await n.readProfile(e, ur.None);
      if (i !== null) return i;
    }
    const t = await this.requestService.request({
      type: "GET",
      url: e.toString(!0)
    }, ur.None);
    if (t.res.statusCode === 200) return await T_r(t);
    {
      const n = await T_r(t);
      throw new Error(`Failed to get profile from URL: ${e.toString()}. Status code: ${t.res.statusCode}. Message: ${n}`);
    }
  }
  async pickProfileContentHandler(e) {
    if (await this.extensionService.activateByEvent("onProfile"), this.profileContentHandlers.size === 1) return this.profileContentHandlers.keys().next().value;
    const t = [];
    for (const [i, r] of this.profileContentHandlers) t.push({
      id: i,
      label: r.name,
      description: r.description
    });
    return (await this.quickInputService.pick(t.reverse(), {
      title: k(13314, null, e),
      hideInput: !0
    }))?.id;
  }
  async getProfileToImport(e, t, n) {
    const i = e.name,
      r = this.userDataProfilesService.profiles.find(s => s.name === i);
    if (r) {
      if (t) return this.userDataProfilesService.createNamedProfile(`${i} ${this.getProfileNameIndex(i)}`, {
        ...n,
        transient: t
      });
      const {
        confirmed: s
      } = await this.dialogService.confirm({
        type: Ws.Info,
        message: k(13315, null, i),
        primaryButton: k(13316, null)
      });
      return s ? r.isDefault ? r : this.userDataProfilesService.updateProfile(r, n) : void 0;
    } else return this.userDataProfilesService.createNamedProfile(i, {
      ...n,
      transient: t
    });
  }
  getProfileNameIndex(e) {
    const t = new RegExp(`${KC(e)}\\s(\\d+)`);
    let n = 0;
    for (const i of this.userDataProfilesService.profiles) {
      const r = t.exec(i.name),
        s = r ? parseInt(r[1]) : 0;
      n = s > n ? s : n;
    }
    return n + 1;
  }
};
gga = re([C(0, wt), C(1, Z_), C(2, Tye), C(3, zb), C(4, Ua), C(5, Vs), C(6, Om), C(7, Mc), C(8, Fu), C(9, zs), C(10, Gae), C(11, Ko), C(12, xa), C(13, Gn)], gga);
var fga = class {
  constructor(e, t, n, i, r) {
    this.fileDialogService = e, this.uriIdentityService = t, this.fileService = n, this.productService = i, this.textFileService = r, this.name = k(13317, null), this.description = k(13318, null);
  }
  async saveProfile(e, t, n) {
    const i = await this.fileDialogService.showSaveDialog({
      title: k(13319, null),
      filters: ucr,
      defaultUri: this.uriIdentityService.extUri.joinPath(await this.fileDialogService.defaultFilePath(), `${e}.${kBo}`)
    });
    return i ? (await this.textFileService.create([{
      resource: i,
      value: t,
      options: {
        overwrite: !0
      }
    }]), {
      link: i,
      id: i.toString()
    }) : null;
  }
  async canHandle(e) {
    return e.scheme !== ft.http && e.scheme !== ft.https && e.scheme !== this.productService.urlProtocol && (await this.fileService.canHandleResource(e));
  }
  async readProfile(e, t) {
    return (await this.canHandle(e)) ? (await this.fileService.readFile(e, void 0, t)).value.toString() : null;
  }
  async selectProfile() {
    const e = await this.fileDialogService.showOpenDialog({
      canSelectFolders: !1,
      canSelectFiles: !0,
      canSelectMany: !1,
      filters: ucr,
      title: k(13320, null)
    });
    return e ? e[0] : null;
  }
};
fga = re([C(0, Uf), C(1, xa), C(2, Mi), C(3, Ko), C(4, tm)], fga);
var Ytn = "userdataprofileexport",
  l_m = "userdataprofileexportpreview",
  vga = class extends Ee {
    constructor(e) {
      super(), this.quickInputService = e, this._onDidChangeRoots = this._register(new be()), this.onDidChangeRoots = this._onDidChangeRoots.event, this.roots = [];
    }
    async getChildren(e) {
      if (e) {
        const t = await e.getChildren();
        if (t) for (const n of t) n.parent.checkbox && n.checkbox && (n.checkbox.isChecked = n.parent.checkbox.isChecked && n.checkbox.isChecked);
        return t;
      } else return this.rootsPromise = void 0, this._onDidChangeRoots.fire(), this.getRoots();
    }
    getRoots() {
      return this.rootsPromise || (this.rootsPromise = (async () => {
        this.roots = await this.fetchRoots();
        for (const e of this.roots) {
          const t = JT(e.label.label) ? e.label.label.value : e.label.label;
          e.checkbox = {
            isChecked: !e.isFromDefaultProfile(),
            tooltip: k(13321, null, t),
            accessibilityInformation: {
              label: k(13322, null, t)
            }
          }, e.isFromDefaultProfile() && (e.description = k(13323, null));
        }
        return this.roots;
      })()), this.rootsPromise;
    }
    isEnabled(e) {
      return e !== void 0 ? this.roots.some(t => t.type === e && this.isSelected(t)) : this.roots.some(t => this.isSelected(t));
    }
    async getProfileTemplate(e, t) {
      const n = await this.getRoots();
      let i, r, s, o, a, c;
      for (const l of n) this.isSelected(l) && (l instanceof szn ? i = await l.getContent() : l instanceof ozn ? r = await l.getContent() : l instanceof czn ? s = await l.getContent() : l instanceof azn ? o = await l.getContent() : l instanceof dga ? a = await l.getContent() : l instanceof a_m && (c = await l.getContent()));
      return {
        name: e,
        icon: t,
        settings: i,
        keybindings: r,
        tasks: s,
        snippets: o,
        extensions: a,
        globalState: c
      };
    }
    isSelected(e) {
      return e.checkbox ? e.checkbox.isChecked || !!e.children?.some(t => t.checkbox?.isChecked) : !0;
    }
  };
vga = re([C(0, Vs)], vga);
var dzn = class extends vga {
  constructor(e, t, n, i, r) {
    super(n), this.profile = e, this.exportFlags = t, this.fileService = i, this.instantiationService = r, this.disposables = this._register(new We());
  }
  async fetchRoots() {
    this.disposables.clear(), this.disposables.add(this.fileService.registerProvider(Ytn, this._register(new mga())));
    const e = this._register(new mga());
    this.disposables.add(this.fileService.registerProvider(l_m, e));
    const t = [],
      n = this.createExportPreviewProfile(this.profile);
    if (this.exportFlags?.settings ?? !0) {
      const i = this.instantiationService.createInstance(Kat),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(szn, n);
      (await s.hasContent()) && t.push(s);
    }
    if (this.exportFlags?.keybindings ?? !0) {
      const i = this.instantiationService.createInstance(Yat),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(ozn, n);
      (await s.hasContent()) && t.push(s);
    }
    if (this.exportFlags?.snippets ?? !0) {
      const i = this.instantiationService.createInstance(yGe),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(azn, n);
      (await s.hasContent()) && t.push(s);
    }
    if (this.exportFlags?.tasks ?? !0) {
      const i = this.instantiationService.createInstance(Xat),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(czn, n);
      (await s.hasContent()) && t.push(s);
    }
    if (this.exportFlags?.globalState ?? !0) {
      const i = Zr(n.globalStorageHome, "globalState.json").with({
          scheme: l_m
        }),
        r = this.instantiationService.createInstance(pga, n, i),
        s = await r.getContent();
      s && (await this.fileService.writeFile(i, Ai.fromString(JSON.stringify(JSON.parse(s), null, "	"))), t.push(r));
    }
    if (this.exportFlags?.extensions ?? !0) {
      const i = this.instantiationService.createInstance(lzn, n);
      (await i.hasContent()) && t.push(i);
    }
    return e.setReadOnly(!0), t;
  }
  createExportPreviewProfile(e) {
    return {
      id: e.id,
      name: e.name,
      location: e.location,
      isDefault: e.isDefault,
      icon: e.icon,
      globalStorageHome: e.globalStorageHome,
      settingsResource: e.settingsResource.with({
        scheme: Ytn
      }),
      keybindingsResource: e.keybindingsResource.with({
        scheme: Ytn
      }),
      tasksResource: e.tasksResource.with({
        scheme: Ytn
      }),
      snippetsHome: e.snippetsHome.with({
        scheme: Ytn
      }),
      promptsHome: e.promptsHome.with({
        scheme: Ytn
      }),
      extensionsResource: e.extensionsResource,
      cacheHome: e.cacheHome,
      useDefaultFlags: e.useDefaultFlags,
      isTransient: e.isTransient
    };
  }
  async getProfileToExport() {
    let e = this.profile.name;
    return this.profile.isDefault && (e = await this.quickInputService.input({
      placeHolder: k(13324, null),
      title: k(13325, null),
      async validateInput(t) {
        if (!t.trim()) return k(13326, null);
      }
    }), !e) ? null : super.getProfileTemplate(e, this.profile.icon);
  }
};
dzn = re([C(2, Vs), C(3, Mi), C(4, wt)], dzn), un(FYt, gga, 1), I(), Lr(), ii(), we(), bu(), ut(), Sn(), jc(), Mn(), Xn(), Xa(), ul(), SC(), di(), Ux(), jr(), mc(), Ul(), py();
var _ga = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this.userDataProfilesService = e, this.userDataProfileService = t, this.hostService = n, this.dialogService = i, this.workspaceContextService = r, this.extensionService = s, this.environmentService = o, this.productService = a, this.requestService = c, this.configurationService = l, this.uriIdentityService = u, this.logService = h, this._register(t.onDidChangeCurrentProfile(p => this.onDidChangeCurrentProfile(p))), this._register(e.onDidChangeProfiles(p => {
      if (p.removed.some(f => f.id === this.userDataProfileService.currentProfile.id)) {
        const f = this.getProfileToUseForCurrentWorkspace();
        this.switchProfile(f), this.changeCurrentProfile(f, k(13327, null));
        return;
      }
      const g = p.updated.find(f => this.userDataProfileService.currentProfile.id === f.id);
      if (g) {
        const f = this.getProfileToUseForCurrentWorkspace();
        f?.id !== g.id ? (this.switchProfile(f), this.changeCurrentProfile(f, k(13328, null))) : this.changeCurrentProfile(g, k(13329, null));
      }
    }));
  }
  async onDidChangeCurrentProfile(e) {
    e.previous.isTransient && (await this.userDataProfilesService.cleanUpTransientProfiles());
  }
  getWorkspaceUri() {
    const e = this.workspaceContextService.getWorkspace();
    return e.configuration ?? e.folders[0]?.uri;
  }
  getProfileToUseForCurrentWorkspace() {
    const e = this.getWorkspaceUri();
    if (e) {
      const t = this.userDataProfilesService.profiles.find(n => n.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, e)));
      if (t) return t;
    } else {
      const t = this.userDataProfilesService.profiles.find(n => n.id === this.userDataProfileService.currentProfile.id);
      if (t) return t;
    }
    return this.getDefaultProfileToUse();
  }
  getDefaultProfileToUse() {
    const e = this.configurationService.getValue(nye);
    if (e) {
      const t = this.userDataProfilesService.profiles.find(n => n.name === e);
      if (t) return t;
    }
    return this.userDataProfilesService.defaultProfile;
  }
  async createProfile(e, t) {
    return this.userDataProfilesService.createNamedProfile(e, t);
  }
  async createAndEnterProfile(e, t) {
    const n = await this.userDataProfilesService.createNamedProfile(e, t, fS(this.workspaceContextService.getWorkspace()));
    return await this.changeCurrentProfile(n), n;
  }
  async createAndEnterTransientProfile() {
    const e = await this.userDataProfilesService.createTransientProfile(fS(this.workspaceContextService.getWorkspace()));
    return await this.changeCurrentProfile(e), e;
  }
  async updateProfile(e, t) {
    if (!this.userDataProfilesService.profiles.some(i => i.id === e.id)) throw new Error(`Profile ${e.name} does not exist`);
    if (e.isDefault) throw new Error(k(13330, null));
    return await this.userDataProfilesService.updateProfile(e, t);
  }
  async removeProfile(e) {
    if (!this.userDataProfilesService.profiles.some(t => t.id === e.id)) throw new Error(`Profile ${e.name} does not exist`);
    if (e.isDefault) throw new Error(k(13331, null));
    await this.userDataProfilesService.removeProfile(e);
  }
  async switchProfile(e) {
    if (!this.userDataProfilesService.profiles.some(i => i.id === e.id)) throw new Error(`Profile ${e.name} does not exist`);
    if (this.userDataProfileService.currentProfile.id === e.id) return;
    const t = this.getWorkspaceUri();
    if (t && e.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, t))) return;
    const n = fS(this.workspaceContextService.getWorkspace());
    await this.userDataProfilesService.setProfileForWorkspace(n, e), fee(n) && (await this.changeCurrentProfile(e));
  }
  async getBuiltinProfileTemplates() {
    if (this.productService.profileTemplatesUrl) try {
      const e = await this.requestService.request({
        type: "GET",
        url: this.productService.profileTemplatesUrl
      }, ur.None);
      if (e.res.statusCode === 200) return (await bot(e)) || [];
      this.logService.error("Could not get profile templates.", e.res.statusCode);
    } catch (e) {
      this.logService.error(e);
    }
    return [];
  }
  async changeCurrentProfile(e, t) {
    const n = !!this.environmentService.remoteAuthority,
      i = this.userDataProfileService.currentProfile.id !== e.id || !Wd(this.userDataProfileService.currentProfile.useDefaultFlags, e.useDefaultFlags);
    if (i && !n && !(await this.extensionService.stopExtensionHosts(k(13332, null)))) throw this.userDataProfilesService.profiles.some(r => r.id === this.userDataProfileService.currentProfile.id) && (await this.userDataProfilesService.setProfileForWorkspace(fS(this.workspaceContextService.getWorkspace()), this.userDataProfileService.currentProfile)), new Ml();
    if (await this.userDataProfileService.updateCurrentProfile(e), i) if (n) {
      const {
        confirmed: r
      } = await this.dialogService.confirm({
        message: t ?? k(13333, null),
        primaryButton: k(13334, null)
      });
      r && (await this.hostService.reload());
    } else await this.extensionService.startExtensionHosts();
  }
};
_ga = re([C(0, zb), C(1, Z_), C(2, ec), C(3, Mc), C(4, ei), C(5, Ua), C(6, nr), C(7, Ko), C(8, Gae), C(9, qt), C(10, xa), C(11, Gn)], _ga), un(Tye, _ga, 0), I(), we(), Mn(), nt(), SC(), Mp(), Vn(), Xn(), py(), br(), jr(), I(), Ct(), we(), SC(), I(), Fo(), Qt();
var VBS = new class {
  transformIncoming(e) {
    return e;
  }
  transformOutgoing(e) {
    return e;
  }
  transformOutgoingURI(e) {
    return e;
  }
  transformOutgoingScheme(e) {
    return e;
  }
}();
function bga(e, t, n, i) {
  if (!e || i > 200) return null;
  if (typeof e == "object") {
    if (e.$mid === 1) return n ? Ae.revive(t.transformIncoming(e)) : t.transformIncoming(e);
    if (e instanceof Ai) return null;
    for (const r in e) if (Object.hasOwnProperty.call(e, r)) {
      const s = bga(e[r], t, n, i + 1);
      s !== null && (e[r] = s);
    }
  }
  return null;
}
function hzn(e, t) {
  const n = bga(e, t, !1, 0);
  return n === null ? e : n;
}
function qBS(e, t) {
  const n = bga(e, t, !0, 0);
  return n === null ? e : n;
}