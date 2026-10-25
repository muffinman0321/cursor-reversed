var MHc = class {
    constructor() {
      this.type = "extensions", this.handle = "extensions", this.label = {
        label: D(13272, null)
      }, this.collapsibleState = VB.Expanded, this.contextValue = "extensions", this.excludedExtensions = new Set();
    }
    async getChildren() {
      const t = (await this.getExtensions()).sort((n, i) => (n.displayName ?? n.identifier.id).localeCompare(i.displayName ?? i.identifier.id)),
        e = this;
      return t.map(n => ({
        ...n,
        handle: n.identifier.id.toLowerCase(),
        parent: this,
        label: {
          label: n.displayName || n.identifier.id
        },
        description: n.applicationScoped ? D(13273, null) : void 0,
        collapsibleState: VB.None,
        checkbox: e.checkbox ? {
          get isChecked() {
            return !e.excludedExtensions.has(n.identifier.id.toLowerCase());
          },
          set isChecked(i) {
            i ? e.excludedExtensions.delete(n.identifier.id.toLowerCase()) : e.excludedExtensions.add(n.identifier.id.toLowerCase());
          },
          tooltip: D(13274, null, n.displayName || n.identifier.id),
          accessibilityInformation: {
            label: D(13275, null, n.displayName || n.identifier.id)
          }
        } : void 0,
        themeIcon: yt.extensions,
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
  DHc = class extends MHc {
    constructor(t, e) {
      super(), this.profile = t, this.instantiationService = e;
    }
    isFromDefaultProfile() {
      return !this.profile.isDefault && !!this.profile.useDefaultFlags?.extensions;
    }
    getExtensions() {
      return this.instantiationService.createInstance(_Qe).getLocalExtensions(this.profile);
    }
    async getContent() {
      return this.instantiationService.createInstance(_Qe).getContent(this.profile, [...this.excludedExtensions.values()]);
    }
  };
DHc = Ae([F(1, _n)], DHc);
var _Tb = class extends MHc {
  constructor(t, e) {
    super(), this.content = t, this.instantiationService = e;
  }
  isFromDefaultProfile() {
    return !1;
  }
  getExtensions() {
    return this.instantiationService.createInstance(_Qe).getProfileExtensions(this.content);
  }
  async getContent() {
    const t = this.instantiationService.createInstance(_Qe),
      e = await t.getProfileExtensions(this.content);
    return t.toContent(e, [...this.excludedExtensions.values()]);
  }
};
_Tb = Ae([F(1, _n)], _Tb), E(), Lt(), kt(), Xi(), er(), zp(), $J(), dk();
var KUn = class {
  constructor(t, e, n) {
    this.storageService = t, this.userDataProfileStorageService = e, this.logService = n;
  }
  async getContent(t) {
    const e = await this.getGlobalState(t);
    return JSON.stringify(e);
  }
  async apply(t, e) {
    const n = JSON.parse(t);
    await this.writeGlobalState(n, e);
  }
  async getGlobalState(t) {
    const e = {},
      n = await this.userDataProfileStorageService.readStorageData(t);
    for (const [i, r] of n) r.value !== void 0 && r.target === 0 && (e[i] = r.value);
    return {
      storage: e
    };
  }
  async writeGlobalState(t, e) {
    const n = Object.keys(t.storage);
    if (n.length) {
      const i = new Map(),
        r = [...this.storageService.keys(-1, 1), ...this.storageService.keys(1, 0), ...this.storageService.keys(1, 1)];
      for (const s of n) r.includes(s) ? this.logService.info(`Importing Profile (${e.name}): Ignoring global state key '${s}' because it is not a profile key.`) : i.set(s, t.storage[s]);
      await this.userDataProfileStorageService.updateStorageData(e, i, 0);
    }
  }
};
KUn = Ae([F(0, yi), F(1, HYs), F(2, Ni)], KUn);
var bTb = class {
    constructor(t, e) {
      this.resource = t, this.uriIdentityService = e, this.type = "globalState", this.handle = "globalState", this.label = {
        label: D(13276, null)
      }, this.collapsibleState = VB.Collapsed;
    }
    async getChildren() {
      return [{
        handle: this.resource.toString(),
        resourceUri: this.resource,
        collapsibleState: VB.None,
        accessibilityInformation: {
          label: this.uriIdentityService.extUri.basename(this.resource)
        },
        parent: this,
        command: {
          id: yct,
          title: "",
          arguments: [this.resource, void 0, void 0]
        }
      }];
    }
  },
  NHc = class extends bTb {
    constructor(t, e, n, i) {
      super(e, n), this.profile = t, this.instantiationService = i;
    }
    async hasContent() {
      const t = await this.instantiationService.createInstance(KUn).getGlobalState(this.profile);
      return Object.keys(t.storage).length > 0;
    }
    async getContent() {
      return this.instantiationService.createInstance(KUn).getContent(this.profile);
    }
    isFromDefaultProfile() {
      return !this.profile.isDefault && !!this.profile.useDefaultFlags?.globalState;
    }
  };
NHc = Ae([F(2, rh), F(3, _n)], NHc), E(), za(), qt(), Ve(), Rr(), FOe(), fs();
var yTb = class {
    constructor(t) {
      this.type = R6.File, this.ctime = Date.now(), this.mtime = Date.now(), this.size = 0, this.name = t;
    }
  },
  DVi = class {
    constructor(t) {
      this.type = R6.Directory, this.ctime = Date.now(), this.mtime = Date.now(), this.size = 0, this.name = t, this.entries = new Map();
    }
  },
  STb = class extends at {
    constructor() {
      super(...arguments), this.memoryFdCounter = 0, this.fdMemory = new Map(), this._onDidChangeCapabilities = this._register(new Ze()), this.onDidChangeCapabilities = this._onDidChangeCapabilities.event, this._capabilities = 1026, this.root = new DVi(""), this._onDidChangeFile = this._register(new Ze()), this.onDidChangeFile = this._onDidChangeFile.event, this._bufferedChanges = [];
    }
    get capabilities() {
      return this._capabilities;
    }
    setReadOnly(t) {
      const e = !!(this._capabilities & 2048);
      t !== e && (this._capabilities = t ? 3074 : 1026, this._onDidChangeCapabilities.fire());
    }
    async stat(t) {
      return this._lookup(t, !1);
    }
    async readdir(t) {
      const e = this._lookupAsDirectory(t, !1),
        n = [];
      return e.entries.forEach((i, r) => n.push([r, i.type])), n;
    }
    async readFile(t) {
      const e = this._lookupAsFile(t, !1).data;
      if (e) return e;
      throw cW("file not found", sk.FileNotFound);
    }
    readFileStream(t) {
      const e = this._lookupAsFile(t, !1).data,
        n = Qet(i => Ar.concat(i.map(r => Ar.wrap(r))).buffer);
      return n.end(e), n;
    }
    async writeFile(t, e, n) {
      const i = Ta(t),
        r = this._lookupParentDirectory(t);
      let s = r.entries.get(i);
      if (s instanceof DVi) throw cW("file is directory", sk.FileIsADirectory);
      if (!s && !n.create) throw cW("file not found", sk.FileNotFound);
      if (s && n.create && !n.overwrite) throw cW("file exists already", sk.FileExists);
      s || (s = new yTb(i), r.entries.set(i, s), this._fireSoon({
        type: 1,
        resource: t
      })), s.mtime = Date.now(), s.size = e.byteLength, s.data = e, this._fireSoon({
        type: 0,
        resource: t
      });
    }
    open(t, e) {
      const n = this._lookupAsFile(t, !1).data;
      if (n) {
        const i = this.memoryFdCounter++;
        return this.fdMemory.set(i, n), Promise.resolve(i);
      }
      throw cW("file not found", sk.FileNotFound);
    }
    close(t) {
      return this.fdMemory.delete(t), Promise.resolve();
    }
    read(t, e, n, i, r) {
      const s = this.fdMemory.get(t);
      if (!s) throw cW("No file with that descriptor open", sk.Unavailable);
      const o = Ar.wrap(s).slice(e, e + r);
      return n.set(o.buffer, i), Promise.resolve(o.byteLength);
    }
    write(t, e, n, i, r) {
      const s = this.fdMemory.get(t);
      if (!s) throw cW("No file with that descriptor open", sk.Unavailable);
      const o = Ar.wrap(n).slice(i, i + r);
      return s.set(o.buffer, e), Promise.resolve(o.byteLength);
    }
    async rename(t, e, n) {
      if (!n.overwrite && this._lookup(e, !0)) throw cW("file exists already", sk.FileExists);
      const i = this._lookup(t, !1),
        r = this._lookupParentDirectory(t),
        s = this._lookupParentDirectory(e),
        o = Ta(e);
      r.entries.delete(i.name), i.name = o, s.entries.set(o, i), this._fireSoon({
        type: 2,
        resource: t
      }, {
        type: 1,
        resource: e
      });
    }
    async delete(t, e) {
      const n = Dc(t),
        i = Ta(t),
        r = this._lookupAsDirectory(n, !1);
      r.entries.has(i) && (r.entries.delete(i), r.mtime = Date.now(), r.size -= 1, this._fireSoon({
        type: 0,
        resource: n
      }, {
        resource: t,
        type: 2
      }));
    }
    async mkdir(t) {
      if (this._lookup(t, !0)) throw cW("file exists already", sk.FileExists);
      const e = Ta(t),
        n = Dc(t),
        i = this._lookupAsDirectory(n, !1),
        r = new DVi(e);
      i.entries.set(r.name, r), i.mtime = Date.now(), i.size += 1, this._fireSoon({
        type: 0,
        resource: n
      }, {
        type: 1,
        resource: t
      });
    }
    _lookup(t, e) {
      const n = t.path.split("/");
      let i = this.root;
      for (const r of n) {
        if (!r) continue;
        let s;
        if (i instanceof DVi && (s = i.entries.get(r)), !s) {
          if (e) return;
          throw cW("file not found", sk.FileNotFound);
        }
        i = s;
      }
      return i;
    }
    _lookupAsDirectory(t, e) {
      const n = this._lookup(t, e);
      if (n instanceof DVi) return n;
      throw cW("file not a directory", sk.FileNotADirectory);
    }
    _lookupAsFile(t, e) {
      const n = this._lookup(t, e);
      if (n instanceof yTb) return n;
      throw cW("file is a directory", sk.FileIsADirectory);
    }
    _lookupParentDirectory(t) {
      const e = Dc(t);
      return this._lookupAsDirectory(e, !1);
    }
    watch(t, e) {
      return at.None;
    }
    _fireSoon(...t) {
      this._bufferedChanges.push(...t), this._fireSoonHandle && clearTimeout(this._fireSoonHandle), this._fireSoonHandle = setTimeout(() => {
        this._onDidChangeFile.fire(this._bufferedChanges), this._bufferedChanges.length = 0;
      }, 5);
    }
    dispose() {
      super.dispose(), this.fdMemory.clear();
    }
  };
kc(), sb(), id(), Gu(), za(), Rr(), Da(), Yi(), fo(), rb(), M_(), au(), Eo(), Xn(), bi(), Xi();
function jXE(t) {
  const e = t;
  return !!(e && typeof e == "object" && e.name && typeof e.name == "string" && (Dv(e.icon) || typeof e.icon == "string") && (Dv(e.settings) || typeof e.settings == "string") && (Dv(e.globalState) || typeof e.globalState == "string") && (Dv(e.extensions) || typeof e.extensions == "string"));
}
var LHc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(), this.instantiationService = t, this.userDataProfileService = e, this.userDataProfileManagementService = n, this.userDataProfilesService = i, this.extensionService = r, this.quickInputService = s, this.progressService = o, this.dialogService = a, this.clipboardService = l, this.openerService = c, this.requestService = u, this.productService = d, this.uriIdentityService = h, this.logService = p, this.profileContentHandlers = new Map(), this._register(this.registerProfileContentHandler(Mt.file, this.fileUserDataProfileContentHandler = t.createInstance(OHc)));
  }
  registerProfileContentHandler(t, e) {
    if (this.profileContentHandlers.has(t)) throw new Error(`Profile content handler with id '${t}' already registered.`);
    return this.profileContentHandlers.set(t, e), On(() => this.unregisterProfileContentHandler(t));
  }
  unregisterProfileContentHandler(t) {
    this.profileContentHandlers.delete(t);
  }
  async createFromProfile(t, e, n) {
    const i = new Pt();
    let r;
    i.add(n.onCancellationRequested(() => r.cancel()));
    let s;
    return this.progressService.withProgress({
      location: 15,
      delay: 500,
      sticky: !0,
      cancellable: !0
    }, async o => {
      const a = l => o.report({
        message: D(13282, null, l)
      });
      r = XE(async l => {
        const u = await i.add(this.instantiationService.createInstance(NVi, t, {
          ...e?.resourceTypeFlags,
          extensions: !1
        })).getProfileTemplate(e.name ?? t.name, e?.icon);
        s = await this.getProfileToImport({
          ...u,
          name: e.name ?? u.name
        }, !!e.transient, e), s && (l.isCancellationRequested || (await this.applyProfileTemplate(u, s, e, a, l)));
      });
      try {
        await r, s && (e?.resourceTypeFlags?.extensions ?? !0) && (a(D(13283, null)), await this.instantiationService.createInstance(_Qe).copy(t, s, !1));
      } catch (l) {
        s && (await this.userDataProfilesService.removeProfile(s), s = void 0), Ra(l) || (this.logService.error("Create Profile: failed while creating from existing profile", l), await this.dialogService.error(D(13284, null, t.name), sg(l)));
      }
      return s;
    }, () => r.cancel()).finally(() => i.dispose());
  }
  async createProfileFromTemplate(t, e, n) {
    const i = new Pt();
    let r;
    i.add(n.onCancellationRequested(() => r.cancel()));
    let s;
    return this.progressService.withProgress({
      location: 15,
      delay: 500,
      sticky: !0,
      cancellable: !0
    }, async o => {
      const a = l => o.report({
        message: D(13285, null, l)
      });
      r = XE(async l => {
        s = await this.getProfileToImport({
          ...t,
          name: e.name ?? t.name
        }, !!e.transient, e), s && (l.isCancellationRequested || (await this.applyProfileTemplate(t, s, e, a, l)));
      });
      try {
        await r;
      } catch (l) {
        s && l instanceof vQe ? await this.dialogService.warn(l.hasAppliedExtensions ? D(13286, null, s.name) : D(13287, null, s.name), sg(l)) : s && l instanceof PHc ? await this.dialogService.warn(D(13288, null, s.name), sg(l)) : s && (await this.userDataProfilesService.removeProfile(s), s = void 0), !Ra(l) && !(l instanceof vQe) && !(l instanceof PHc) && (this.logService.error("Create Profile: failed while applying imported profile template", l), await this.dialogService.error(D(13289, null), sg(l)));
      }
      return s;
    }, () => r.cancel()).finally(() => i.dispose());
  }
  async applyProfileTemplate(t, e, n, i, r) {
    t.settings && (n.resourceTypeFlags?.settings ?? !0) && !e.useDefaultFlags?.settings && (i(D(13290, null)), await this.instantiationService.createInstance(Psn).apply(t.settings, e)), !r.isCancellationRequested && (t.keybindings && (n.resourceTypeFlags?.keybindings ?? !0) && !e.useDefaultFlags?.keybindings && (i(D(13291, null)), await this.instantiationService.createInstance(Msn).apply(t.keybindings, e)), !r.isCancellationRequested && (t.tasks && (n.resourceTypeFlags?.tasks ?? !0) && !e.useDefaultFlags?.tasks && (i(D(13292, null)), await this.instantiationService.createInstance(Dsn).apply(t.tasks, e)), !r.isCancellationRequested && (t.snippets && (n.resourceTypeFlags?.snippets ?? !0) && !e.useDefaultFlags?.snippets && (i(D(13293, null)), await this.instantiationService.createInstance(G3t).apply(t.snippets, e)), !r.isCancellationRequested && (t.globalState && !e.useDefaultFlags?.globalState && (i(D(13294, null)), await this.instantiationService.createInstance(KUn).apply(t.globalState, e)), !r.isCancellationRequested && t.extensions && (n.resourceTypeFlags?.extensions ?? !0) && !e.useDefaultFlags?.extensions && (i(D(13295, null)), await this.instantiationService.createInstance(_Qe).apply(t.extensions, e, i, r))))));
  }
  async exportProfile(t, e) {
    const n = new Pt();
    try {
      const i = n.add(this.instantiationService.createInstance(NVi, t, e));
      await this.doExportProfile(i, 15);
    } finally {
      n.dispose();
    }
  }
  async createTroubleshootProfile() {
    const t = this.instantiationService.createInstance(NVi, this.userDataProfileService.currentProfile, void 0);
    try {
      const e = await t.getProfileTemplate(D(13296, null), void 0);
      await this.progressService.withProgress({
        location: 15,
        delay: 1e3,
        sticky: !0
      }, async n => {
        const i = s => n.report({
            message: D(13297, null, s)
          }),
          r = await this.doCreateProfile(e, !0, !1, {
            useDefaultFlags: this.userDataProfileService.currentProfile.useDefaultFlags
          }, i);
        r && (i(D(13298, null)), await this.instantiationService.createInstance(_Qe).copy(this.userDataProfileService.currentProfile, r, !0), i(D(13299, null)), await this.userDataProfileManagementService.switchProfile(r));
      });
    } finally {
      t.dispose();
    }
  }
  async doExportProfile(t, e) {
    const n = await t.getProfileToExport();
    if (!n) return;
    const i = new Pt();
    try {
      await this.progressService.withProgress({
        location: e,
        title: D(13300, null, lqf.value)
      }, async r => {
        const s = await this.pickProfileContentHandler(n.name);
        if (!s) return;
        const o = this.profileContentHandlers.get(s);
        if (!o) return;
        const a = await o.saveProfile(n.name.replace("/", "-"), JSON.stringify(n), Qs.None);
        if (!a) return;
        const l = D(13301, null, n.name);
        if (o.extensionId) {
          const c = [],
            u = this.productService.webUrl ? `${this.productService.webUrl}/${jPi}/${s}/${a.id}` : x_0(`/${s}/${a.id}`, this.productService).toString();
          c.push({
            label: D(13302, null),
            run: () => this.clipboardService.writeText(u)
          }), this.productService.webUrl ? c.push({
            label: D(13303, null),
            run: async () => {
              await this.openerService.open(u);
            }
          }) : c.push({
            label: D(13304, null, o.name),
            run: async () => {
              await this.openerService.open(a.link.toString());
            }
          }), await this.dialogService.prompt({
            type: Wa.Info,
            message: l,
            buttons: c,
            cancelButton: D(13305, null)
          });
        } else await this.dialogService.info(l);
      });
    } finally {
      i.dispose();
    }
  }
  async resolveProfileTemplate(t, e) {
    const n = await this.resolveProfileContent(t);
    if (n === null) return null;
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      throw new Error(D(13306, null));
    }
    if (!jXE(i)) throw new Error(D(13307, null));
    return e?.name && (i.name = e.name), e?.icon && (i.icon = e.icon), e?.resourceTypeFlags?.settings === !1 && (i.settings = void 0), e?.resourceTypeFlags?.keybindings === !1 && (i.keybindings = void 0), e?.resourceTypeFlags?.snippets === !1 && (i.snippets = void 0), e?.resourceTypeFlags?.tasks === !1 && (i.tasks = void 0), e?.resourceTypeFlags?.globalState === !1 && (i.globalState = void 0), e?.resourceTypeFlags?.extensions === !1 && (i.extensions = void 0), i;
  }
  async doCreateProfile(t, e, n, i, r) {
    const s = await this.getProfileToImport(t, e, i);
    if (s) return t.settings && !s.useDefaultFlags?.settings && (r(D(13308, null)), await this.instantiationService.createInstance(Psn).apply(t.settings, s)), t.keybindings && !s.useDefaultFlags?.keybindings && (r(D(13309, null)), await this.instantiationService.createInstance(Msn).apply(t.keybindings, s)), t.tasks && !s.useDefaultFlags?.tasks && (r(D(13310, null)), await this.instantiationService.createInstance(Dsn).apply(t.tasks, s)), t.snippets && !s.useDefaultFlags?.snippets && (r(D(13311, null)), await this.instantiationService.createInstance(G3t).apply(t.snippets, s)), t.globalState && !s.useDefaultFlags?.globalState && (r(D(13312, null)), await this.instantiationService.createInstance(KUn).apply(t.globalState, s)), t.extensions && n && !s.useDefaultFlags?.extensions && (r(D(13313, null)), await this.instantiationService.createInstance(_Qe).apply(t.extensions, s)), s;
  }
  async resolveProfileContent(t) {
    if (await this.fileUserDataProfileContentHandler.canHandle(t)) return this.fileUserDataProfileContentHandler.readProfile(t, Qs.None);
    if (A_0(t)) {
      let n, i;
      t.authority === jPi ? (i = this.uriIdentityService.extUri.basename(t), n = this.uriIdentityService.extUri.basename(this.uriIdentityService.extUri.dirname(t))) : (n = t.authority.substring(Zwl.length), i = st.parse(t.path.substring(1))), await this.extensionService.activateByEvent(`onProfile:${n}`);
      const r = this.profileContentHandlers.get(n);
      if (r) return r.readProfile(i, Qs.None);
    }
    await this.extensionService.activateByEvent("onProfile");
    for (const n of this.profileContentHandlers.values()) {
      const i = await n.readProfile(t, Qs.None);
      if (i !== null) return i;
    }
    const e = await this.requestService.request({
      type: "GET",
      url: t.toString(!0)
    }, Qs.None);
    if (e.res.statusCode === 200) return await $Vs(e);
    {
      const n = await $Vs(e);
      throw new Error(`Failed to get profile from URL: ${t.toString()}. Status code: ${e.res.statusCode}. Message: ${n}`);
    }
  }
  async pickProfileContentHandler(t) {
    if (await this.extensionService.activateByEvent("onProfile"), this.profileContentHandlers.size === 1) return this.profileContentHandlers.keys().next().value;
    const e = [];
    for (const [i, r] of this.profileContentHandlers) e.push({
      id: i,
      label: r.name,
      description: r.description
    });
    return (await this.quickInputService.pick(e.reverse(), {
      title: D(13314, null, t),
      hideInput: !0
    }))?.id;
  }
  async getProfileToImport(t, e, n) {
    const i = t.name,
      r = this.userDataProfilesService.profiles.find(s => s.name === i);
    if (r) {
      if (e) return this.userDataProfilesService.createNamedProfile(`${i} ${this.getProfileNameIndex(i)}`, {
        ...n,
        transient: e
      });
      const {
        confirmed: s
      } = await this.dialogService.confirm({
        type: Wa.Info,
        message: D(13315, null, i),
        primaryButton: D(13316, null)
      });
      return s ? r.isDefault ? r : this.userDataProfilesService.updateProfile(r, n) : void 0;
    } else return this.userDataProfilesService.createNamedProfile(i, {
      ...n,
      transient: e
    });
  }
  getProfileNameIndex(t) {
    const e = new RegExp(`${NI(t)}\\s(\\d+)`);
    let n = 0;
    for (const i of this.userDataProfilesService.profiles) {
      const r = e.exec(i.name),
        s = r ? parseInt(r[1]) : 0;
      n = s > n ? s : n;
    }
    return n + 1;
  }
};
LHc = Ae([F(0, _n), F(1, O0), F(2, _gs), F(3, dP), F(4, nd), F(5, Pl), F(6, HS), F(7, ud), F(8, Wf), F(9, oc), F(10, D1e), F(11, _c), F(12, rh), F(13, Ni)], LHc);
var OHc = class {
  constructor(t, e, n, i, r) {
    this.fileDialogService = t, this.uriIdentityService = e, this.fileService = n, this.productService = i, this.textFileService = r, this.name = D(13317, null), this.description = D(13318, null);
  }
  async saveProfile(t, e, n) {
    const i = await this.fileDialogService.showSaveDialog({
      title: D(13319, null),
      filters: eCl,
      defaultUri: this.uriIdentityService.extUri.joinPath(await this.fileDialogService.defaultFilePath(), `${t}.${Jwl}`)
    });
    return i ? (await this.textFileService.create([{
      resource: i,
      value: e,
      options: {
        overwrite: !0
      }
    }]), {
      link: i,
      id: i.toString()
    }) : null;
  }
  async canHandle(t) {
    return t.scheme !== Mt.http && t.scheme !== Mt.https && t.scheme !== this.productService.urlProtocol && (await this.fileService.canHandleResource(t));
  }
  async readProfile(t, e) {
    return (await this.canHandle(t)) ? (await this.fileService.readFile(t, void 0, e)).value.toString() : null;
  }
  async selectProfile() {
    const t = await this.fileDialogService.showOpenDialog({
      canSelectFolders: !1,
      canSelectFiles: !0,
      canSelectMany: !1,
      filters: eCl,
      title: D(13320, null)
    });
    return t ? t[0] : null;
  }
};
OHc = Ae([F(0, Zy), F(1, rh), F(2, Vr), F(3, _c), F(4, lv)], OHc);
var YUn = "userdataprofileexport",
  kTb = "userdataprofileexportpreview",
  FHc = class extends at {
    constructor(t) {
      super(), this.quickInputService = t, this._onDidChangeRoots = this._register(new Ze()), this.onDidChangeRoots = this._onDidChangeRoots.event, this.roots = [];
    }
    async getChildren(t) {
      if (t) {
        const e = await t.getChildren();
        if (e) for (const n of e) n.parent.checkbox && n.checkbox && (n.checkbox.isChecked = n.parent.checkbox.isChecked && n.checkbox.isChecked);
        return e;
      } else return this.rootsPromise = void 0, this._onDidChangeRoots.fire(), this.getRoots();
    }
    getRoots() {
      return this.rootsPromise || (this.rootsPromise = (async () => {
        this.roots = await this.fetchRoots();
        for (const t of this.roots) {
          const e = cO(t.label.label) ? t.label.label.value : t.label.label;
          t.checkbox = {
            isChecked: !t.isFromDefaultProfile(),
            tooltip: D(13321, null, e),
            accessibilityInformation: {
              label: D(13322, null, e)
            }
          }, t.isFromDefaultProfile() && (t.description = D(13323, null));
        }
        return this.roots;
      })()), this.rootsPromise;
    }
    isEnabled(t) {
      return t !== void 0 ? this.roots.some(e => e.type === t && this.isSelected(e)) : this.roots.some(e => this.isSelected(e));
    }
    async getProfileTemplate(t, e) {
      const n = await this.getRoots();
      let i, r, s, o, a, l;
      for (const c of n) this.isSelected(c) && (c instanceof BYs ? i = await c.getContent() : c instanceof UYs ? r = await c.getContent() : c instanceof $Ys ? s = await c.getContent() : c instanceof jYs ? o = await c.getContent() : c instanceof MHc ? a = await c.getContent() : c instanceof bTb && (l = await c.getContent()));
      return {
        name: t,
        icon: e,
        settings: i,
        keybindings: r,
        tasks: s,
        snippets: o,
        extensions: a,
        globalState: l
      };
    }
    isSelected(t) {
      return t.checkbox ? t.checkbox.isChecked || !!t.children?.some(e => e.checkbox?.isChecked) : !0;
    }
  };
FHc = Ae([F(0, Pl)], FHc);
var NVi = class extends FHc {
  constructor(t, e, n, i, r) {
    super(n), this.profile = t, this.exportFlags = e, this.fileService = i, this.instantiationService = r, this.disposables = this._register(new Pt());
  }
  async fetchRoots() {
    this.disposables.clear(), this.disposables.add(this.fileService.registerProvider(YUn, this._register(new STb())));
    const t = this._register(new STb());
    this.disposables.add(this.fileService.registerProvider(kTb, t));
    const e = [],
      n = this.createExportPreviewProfile(this.profile);
    if (this.exportFlags?.settings ?? !0) {
      const i = this.instantiationService.createInstance(Psn),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(BYs, n);
      (await s.hasContent()) && e.push(s);
    }
    if (this.exportFlags?.keybindings ?? !0) {
      const i = this.instantiationService.createInstance(Msn),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(UYs, n);
      (await s.hasContent()) && e.push(s);
    }
    if (this.exportFlags?.snippets ?? !0) {
      const i = this.instantiationService.createInstance(G3t),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance(jYs, n);
      (await s.hasContent()) && e.push(s);
    }
    if (this.exportFlags?.tasks ?? !0) {
      const i = this.instantiationService.createInstance(Dsn),
        r = await i.getContent(this.profile);
      await i.apply(r, n);
      const s = this.instantiationService.createInstance($Ys, n);
      (await s.hasContent()) && e.push(s);
    }
    if (this.exportFlags?.globalState ?? !0) {
      const i = js(n.globalStorageHome, "globalState.json").with({
          scheme: kTb
        }),
        r = this.instantiationService.createInstance(NHc, n, i),
        s = await r.getContent();
      s && (await this.fileService.writeFile(i, Ar.fromString(JSON.stringify(JSON.parse(s), null, "	"))), e.push(r));
    }
    if (this.exportFlags?.extensions ?? !0) {
      const i = this.instantiationService.createInstance(DHc, n);
      (await i.hasContent()) && e.push(i);
    }
    return t.setReadOnly(!0), e;
  }
  createExportPreviewProfile(t) {
    return {
      id: t.id,
      name: t.name,
      location: t.location,
      isDefault: t.isDefault,
      icon: t.icon,
      globalStorageHome: t.globalStorageHome,
      settingsResource: t.settingsResource.with({
        scheme: YUn
      }),
      keybindingsResource: t.keybindingsResource.with({
        scheme: YUn
      }),
      tasksResource: t.tasksResource.with({
        scheme: YUn
      }),
      snippetsHome: t.snippetsHome.with({
        scheme: YUn
      }),
      promptsHome: t.promptsHome.with({
        scheme: YUn
      }),
      extensionsResource: t.extensionsResource,
      cacheHome: t.cacheHome,
      useDefaultFlags: t.useDefaultFlags,
      isTransient: t.isTransient
    };
  }
  async getProfileToExport() {
    let t = this.profile.name;
    return this.profile.isDefault && (t = await this.quickInputService.input({
      placeHolder: D(13324, null),
      title: D(13325, null),
      async validateInput(e) {
        if (!e.trim()) return D(13326, null);
      }
    }), !t) ? null : super.getProfileTemplate(t, this.profile.icon);
  }
};
NVi = Ae([F(2, Pl), F(3, Vr), F(4, _n)], NVi), Cn(bgs, LHc, 1), E(), fo(), bi(), Ve(), sp(), Lt(), ur(), _d(), Un(), Xi(), au(), zp(), s2(), wr(), r5(), ao(), id(), bd(), Rw();
var BHc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
    super(), this.userDataProfilesService = t, this.userDataProfileService = e, this.hostService = n, this.dialogService = i, this.workspaceContextService = r, this.extensionService = s, this.environmentService = o, this.productService = a, this.requestService = l, this.configurationService = c, this.uriIdentityService = u, this.logService = d, this._register(e.onDidChangeCurrentProfile(h => this.onDidChangeCurrentProfile(h))), this._register(t.onDidChangeProfiles(h => {
      if (h.removed.some(f => f.id === this.userDataProfileService.currentProfile.id)) {
        const f = this.getProfileToUseForCurrentWorkspace();
        this.switchProfile(f), this.changeCurrentProfile(f, D(13327, null));
        return;
      }
      const p = h.updated.find(f => this.userDataProfileService.currentProfile.id === f.id);
      if (p) {
        const f = this.getProfileToUseForCurrentWorkspace();
        f?.id !== p.id ? (this.switchProfile(f), this.changeCurrentProfile(f, D(13328, null))) : this.changeCurrentProfile(p, D(13329, null));
      }
    }));
  }
  async onDidChangeCurrentProfile(t) {
    t.previous.isTransient && (await this.userDataProfilesService.cleanUpTransientProfiles());
  }
  getWorkspaceUri() {
    const t = this.workspaceContextService.getWorkspace();
    return t.configuration ?? t.folders[0]?.uri;
  }
  getProfileToUseForCurrentWorkspace() {
    const t = this.getWorkspaceUri();
    if (t) {
      const e = this.userDataProfilesService.profiles.find(n => n.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, t)));
      if (e) return e;
    } else {
      const e = this.userDataProfilesService.profiles.find(n => n.id === this.userDataProfileService.currentProfile.id);
      if (e) return e;
    }
    return this.getDefaultProfileToUse();
  }
  getDefaultProfileToUse() {
    const t = this.configurationService.getValue(yKt);
    if (t) {
      const e = this.userDataProfilesService.profiles.find(n => n.name === t);
      if (e) return e;
    }
    return this.userDataProfilesService.defaultProfile;
  }
  async createProfile(t, e) {
    return this.userDataProfilesService.createNamedProfile(t, e);
  }
  async createAndEnterProfile(t, e) {
    const n = await this.userDataProfilesService.createNamedProfile(t, e, _w(this.workspaceContextService.getWorkspace()));
    return await this.changeCurrentProfile(n), n;
  }
  async createAndEnterTransientProfile() {
    const t = await this.userDataProfilesService.createTransientProfile(_w(this.workspaceContextService.getWorkspace()));
    return await this.changeCurrentProfile(t), t;
  }
  async updateProfile(t, e) {
    if (!this.userDataProfilesService.profiles.some(i => i.id === t.id)) throw new Error(`Profile ${t.name} does not exist`);
    if (t.isDefault) throw new Error(D(13330, null));
    return await this.userDataProfilesService.updateProfile(t, e);
  }
  async removeProfile(t) {
    if (!this.userDataProfilesService.profiles.some(e => e.id === t.id)) throw new Error(`Profile ${t.name} does not exist`);
    if (t.isDefault) throw new Error(D(13331, null));
    await this.userDataProfilesService.removeProfile(t);
  }
  async switchProfile(t) {
    if (!this.userDataProfilesService.profiles.some(i => i.id === t.id)) throw new Error(`Profile ${t.name} does not exist`);
    if (this.userDataProfileService.currentProfile.id === t.id) return;
    const e = this.getWorkspaceUri();
    if (e && t.workspaces?.some(i => this.uriIdentityService.extUri.isEqual(i, e))) return;
    const n = _w(this.workspaceContextService.getWorkspace());
    await this.userDataProfilesService.setProfileForWorkspace(n, t), bA(n) && (await this.changeCurrentProfile(t));
  }
  async getBuiltinProfileTemplates() {
    if (this.productService.profileTemplatesUrl) try {
      const t = await this.requestService.request({
        type: "GET",
        url: this.productService.profileTemplatesUrl
      }, Qs.None);
      if (t.res.statusCode === 200) return (await m3t(t)) || [];
      this.logService.error("Could not get profile templates.", t.res.statusCode);
    } catch (t) {
      this.logService.error(t);
    }
    return [];
  }
  async changeCurrentProfile(t, e) {
    const n = !!this.environmentService.remoteAuthority,
      i = this.userDataProfileService.currentProfile.id !== t.id || !Jh(this.userDataProfileService.currentProfile.useDefaultFlags, t.useDefaultFlags);
    if (i && !n && !(await this.extensionService.stopExtensionHosts(D(13332, null)))) throw this.userDataProfilesService.profiles.some(r => r.id === this.userDataProfileService.currentProfile.id) && (await this.userDataProfilesService.setProfileForWorkspace(_w(this.workspaceContextService.getWorkspace()), this.userDataProfileService.currentProfile)), new Mc();
    if (await this.userDataProfileService.updateCurrentProfile(t), i) if (n) {
      const {
        confirmed: r
      } = await this.dialogService.confirm({
        message: e ?? D(13333, null),
        primaryButton: D(13334, null)
      });
      r && (await this.hostService.reload());
    } else await this.extensionService.startExtensionHosts();
  }
};
BHc = Ae([F(0, dP), F(1, O0), F(2, Ec), F(3, ud), F(4, kr), F(5, nd), F(6, cs), F(7, _c), F(8, D1e), F(9, fi), F(10, rh), F(11, Ni)], BHc), Cn(_gs, BHc, 0), E(), Ve(), Un(), kt(), s2(), If(), er(), Xi(), Rw(), ho(), ao(), E(), qt(), Ve(), s2(), E(), za(), Sn();
var $XE = new class {
  transformIncoming(t) {
    return t;
  }
  transformOutgoing(t) {
    return t;
  }
  transformOutgoingURI(t) {
    return t;
  }
  transformOutgoingScheme(t) {
    return t;
  }
}();
function UHc(t, e, n, i) {
  if (!t || i > 200) return null;
  if (typeof t == "object") {
    if (t.$mid === 1) return n ? st.revive(e.transformIncoming(t)) : e.transformIncoming(t);
    if (t instanceof Ar) return null;
    for (const r in t) if (Object.hasOwnProperty.call(t, r)) {
      const s = UHc(t[r], e, n, i + 1);
      s !== null && (t[r] = s);
    }
  }
  return null;
}
function LVi(t, e) {
  const n = UHc(t, e, !1, 0);
  return n === null ? t : n;
}
function HXE(t, e) {
  const n = UHc(t, e, !0, 0);
  return n === null ? t : n;
}