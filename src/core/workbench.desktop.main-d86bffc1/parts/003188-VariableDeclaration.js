var L3a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(), this.jsonEditingService = e, this.contextService = t, this.configurationService = n, this.notificationService = i, this.commandService = r, this.fileService = s, this.textFileService = o, this.workspacesService = a, this.environmentService = c, this.fileDialogService = l, this.dialogService = u, this.hostService = h, this.uriIdentityService = p, this.workspaceTrustManagementService = g, this.userDataProfilesService = f, this.userDataProfileService = v;
  }
  async pickNewWorkspacePath() {
    const e = [ft.file];
    this.environmentService.remoteAuthority && e.unshift(ft.vscodeRemote);
    let t = await this.fileDialogService.showSaveDialog({
      saveLabel: k(13516, null),
      title: k(13517, null),
      filters: Bjc,
      defaultUri: Zr(await this.fileDialogService.defaultWorkspacePath(), this.getNewWorkspaceName()),
      availableFileSystems: e
    });
    if (t) return mBt(t) || (t = t.with({
      path: `${t.path}.${vee}`
    })), t;
  }
  getNewWorkspaceName() {
    const e = this.getCurrentWorkspaceIdentifier()?.configPath;
    if (e && cwi(e, this.environmentService)) return _o(e);
    const t = this.contextService.getWorkspace().folders.at(0);
    return t ? `${_o(t.uri)}.${vee}` : `workspace.${vee}`;
  }
  async updateFolders(e, t, n, i) {
    const r = this.contextService.getWorkspace().folders;
    let s = [];
    typeof t == "number" && (s = r.slice(e, e + t).map(l => l.uri));
    let o = [];
    Array.isArray(n) && (o = n.map(l => ({
      uri: ZKe(l.uri),
      name: l.name
    })));
    const a = s.length > 0,
      c = o.length > 0;
    if (!(!c && !a)) return c && !a ? this.doAddFolders(o, e, i) : a && !c ? this.removeFolders(s) : this.includesSingleFolderWorkspace(s) ? this.createAndEnterWorkspace(o) : this.contextService.getWorkbenchState() !== 3 ? this.doAddFolders(o, e, i) : this.doUpdateFolders(o, s, e, i);
  }
  async doUpdateFolders(e, t, n, i = !1) {
    try {
      await this.contextService.updateFolders(e, t, n);
    } catch (r) {
      if (i) throw r;
      this.handleWorkspaceConfigurationEditingError(r);
    }
  }
  addFolders(e, t = !1) {
    const n = e.map(i => ({
      uri: ZKe(i.uri),
      name: i.name
    }));
    return this.doAddFolders(n, void 0, t);
  }
  async doAddFolders(e, t, n = !1) {
    const i = this.contextService.getWorkbenchState(),
      r = this.environmentService.remoteAuthority;
    if (r && (e = e.filter(s => s.uri.scheme !== ft.file && (s.uri.scheme !== ft.vscodeRemote || ogt(s.uri.authority, r)))), i !== 3) {
      let s = this.contextService.getWorkspace().folders.map(o => ({
        uri: o.uri
      }));
      return s.splice(typeof t == "number" ? t : s.length, 0, ...e), s = eg(s, o => this.uriIdentityService.extUri.getComparisonKey(o.uri)), i === 1 && s.length === 0 || i === 2 && s.length === 1 ? void 0 : this.createAndEnterWorkspace(s);
    }
    try {
      await this.contextService.addFolders(e, t);
    } catch (s) {
      if (n) throw s;
      this.handleWorkspaceConfigurationEditingError(s);
    }
  }
  async removeFolders(e, t = !1) {
    if (this.includesSingleFolderWorkspace(e)) return this.createAndEnterWorkspace([]);
    try {
      await this.contextService.removeFolders(e);
    } catch (n) {
      if (t) throw n;
      this.handleWorkspaceConfigurationEditingError(n);
    }
  }
  includesSingleFolderWorkspace(e) {
    if (this.contextService.getWorkbenchState() === 2) {
      const t = this.contextService.getWorkspace().folders[0];
      return e.some(n => this.uriIdentityService.extUri.isEqual(n, t.uri));
    }
    return !1;
  }
  async createAndEnterWorkspace(e, t) {
    if (t && !(await this.isValidTargetWorkspacePath(t))) return;
    const n = this.environmentService.remoteAuthority,
      i = await this.workspacesService.createUntitledWorkspace(e, n);
    if (t) try {
      await this.saveWorkspaceAs(i, t);
    } finally {
      await this.workspacesService.deleteUntitledWorkspace(i);
    } else t = i.configPath, this.userDataProfileService.currentProfile.isDefault || (await this.userDataProfilesService.setProfileForWorkspace(i, this.userDataProfileService.currentProfile));
    return this.enterWorkspace(t);
  }
  async saveAndEnterWorkspace(e) {
    const t = this.getCurrentWorkspaceIdentifier();
    if (t) {
      if (xc(t.configPath, e)) return this.saveWorkspace(t);
      if (await this.isValidTargetWorkspacePath(e)) return await this.saveWorkspaceAs(t, e), this.enterWorkspace(e);
    }
  }
  async isValidTargetWorkspacePath(e) {
    return !0;
  }
  async saveWorkspaceAs(e, t) {
    const n = e.configPath;
    if (!VCe(t, this.environmentService) && !this.userDataProfileService.currentProfile.isDefault) {
      const a = await this.workspacesService.getWorkspaceIdentifier(t);
      await this.userDataProfilesService.setProfileForWorkspace(a, this.userDataProfileService.currentProfile);
    }
    if (this.uriIdentityService.extUri.isEqual(n, t)) return;
    const r = VCe(n, this.environmentService),
      s = await this.fileService.readFile(n),
      o = USo(s.value.toString(), n, r, t, this.uriIdentityService.extUri);
    await this.textFileService.create([{
      resource: t,
      value: o,
      options: {
        overwrite: !0
      }
    }]), await this.trustWorkspaceConfiguration(t);
  }
  async saveWorkspace(e) {
    const t = e.configPath,
      n = this.textFileService.files.get(t);
    if (n) {
      await n.save({
        force: !0,
        reason: 1
      });
      return;
    }
    if (await this.fileService.exists(t)) return;
    const s = USo(JSON.stringify({
      folders: []
    }, null, "	"), t, !1, t, this.uriIdentityService.extUri);
    await this.textFileService.create([{
      resource: t,
      value: s
    }]);
  }
  handleWorkspaceConfigurationEditingError(e) {
    switch (e.code) {
      case 0:
        this.onInvalidWorkspaceConfigurationFileError();
        break;
      default:
        this.notificationService.error(e.message);
    }
  }
  onInvalidWorkspaceConfigurationFileError() {
    const e = k(13518, null);
    this.askToOpenWorkspaceConfigurationFile(e);
  }
  askToOpenWorkspaceConfigurationFile(e) {
    this.notificationService.prompt(_i.Error, e, [{
      label: k(13519, null),
      run: () => this.commandService.executeCommand("workbench.action.openWorkspaceConfigFile")
    }]);
  }
  async doEnterWorkspace(e) {
    if (this.environmentService.extensionTestsLocationURI) throw new Error("Entering a new workspace is not possible in tests.");
    const t = await this.workspacesService.getWorkspaceIdentifier(e);
    return this.contextService.getWorkbenchState() === 2 && (await this.migrateWorkspaceSettings(t)), await this.configurationService.initialize(t), this.workspacesService.enterWorkspace(e);
  }
  migrateWorkspaceSettings(e) {
    return this.doCopyWorkspaceSettings(e, t => t.scope === 4);
  }
  copyWorkspaceSettings(e, t) {
    return this.doCopyWorkspaceSettings(e, void 0, t);
  }
  doCopyWorkspaceSettings(e, t, n) {
    const i = yn.as(gu.Configuration).getConfigurationProperties(),
      r = {};
    for (const s of this.configurationService.keys().workspace) if (i[s]) {
      if (t && !t(i[s])) continue;
      r[s] = this.configurationService.inspect(s).workspaceValue;
    }
    for (const [s, o] of Object.entries(n?.overrides || {})) r[s] = o;
    return this.jsonEditingService.write(e.configPath, [{
      path: ["settings"],
      value: r
    }], !0);
  }
  async trustWorkspaceConfiguration(e) {
    this.contextService.getWorkbenchState() !== 1 && this.workspaceTrustManagementService.isWorkspaceTrusted() && (await this.workspaceTrustManagementService.setUrisTrust([e], !0));
  }
  getCurrentWorkspaceIdentifier() {
    const e = fS(this.contextService.getWorkspace());
    if (mk(e)) return e;
  }
};
L3a = re([C(0, KZ), C(1, ei), C(2, Une), C(3, pi), C(4, Wn), C(5, Mi), C(6, tm), C(7, JD), C(8, nr), C(9, Uf), C(10, Mc), C(11, ec), C(12, xa), C(13, oE), C(14, zb), C(15, Z_)], L3a), qn(), I(), Ui(), Qt(), br(), bu(), gn(), Wi(), lc(), LCe(), Fo(), we(), Xn(), hi(), t_(), Ir(), jXt();
var QJk = class Kng {
    constructor(t, n) {
      this.backupRoot = t, this.fileService = n, this.cache = new $c();
    }
    static async create(t, n) {
      const i = new Kng(t, n);
      return await i.resolve(), i;
    }
    async resolve() {
      try {
        const t = await this.fileService.resolve(this.backupRoot);
        t.children && (await Lm.settled(t.children.filter(n => n.isDirectory).map(async n => {
          const i = await this.fileService.resolve(n.resource);
          if (i.children) for (const r of i.children) r.isDirectory || this.add(r.resource);
        })));
      } catch {}
    }
    add(t, n = 0, i) {
      this.cache.set(t, {
        versionId: n,
        meta: lu(i)
      });
    }
    update(t, n) {
      const i = this.cache.get(t);
      i && (i.meta = lu(n));
    }
    count() {
      return this.cache.size;
    }
    has(t, n, i) {
      const r = this.cache.get(t);
      return !(!r || typeof n == "number" && n !== r.versionId || i && !Wd(i, r.meta));
    }
    get() {
      return Array.from(this.cache.keys());
    }
    remove(t) {
      this.cache.delete(t);
    }
    clear() {
      this.cache.clear();
    }
  },
  BMr = class extends Ee {
    constructor(e, t, n) {
      super(), this.fileService = t, this.logService = n, this.impl = this._register(this.initialize(e));
    }
    initialize(e) {
      return e ? new QQ(e, this.fileService, this.logService) : new GHm();
    }
    reinitialize(e) {
      this.impl instanceof QQ && (e ? this.impl.initialize(e) : this.impl = new GHm());
    }
    hasBackups() {
      return this.impl.hasBackups();
    }
    hasBackupSync(e, t, n) {
      return this.impl.hasBackupSync(e, t, n);
    }
    backup(e, t, n, i, r) {
      return this.impl.backup(e, t, n, i, r);
    }
    discardBackup(e, t) {
      return this.impl.discardBackup(e, t);
    }
    discardBackups(e) {
      return this.impl.discardBackups(e);
    }
    getBackups() {
      return this.impl.getBackups();
    }
    resolve(e) {
      return this.impl.resolve(e);
    }
    toBackupResource(e) {
      return this.impl.toBackupResource(e);
    }
    joinBackups() {
      return this.impl.joinBackups();
    }
  };
BMr = re([C(1, Mi), C(2, Gn)], BMr);
var QQ = class extends Ee {
  constructor(e, t, n) {
    super(), this.backupWorkspaceHome = e, this.fileService = t, this.logService = n, this.ioOperationQueues = this._register(new n_n()), this.model = void 0, this.initialize(e);
  }
  initialize(e) {
    this.backupWorkspaceHome = e, this.ready = this.doInitialize();
  }
  async doInitialize() {
    return this.model = await QJk.create(this.backupWorkspaceHome, this.fileService), this.model;
  }
  async hasBackups() {
    const e = await this.ready;
    return await this.joinBackups(), e.count() > 0;
  }
  hasBackupSync(e, t, n) {
    if (!this.model) return !1;
    const i = this.toBackupResource(e);
    return this.model.has(i, t, n);
  }
  async backup(e, t, n, i, r) {
    const s = await this.ready;
    if (r?.isCancellationRequested) return;
    const o = this.toBackupResource(e);
    if (!s.has(o, n, i)) return this.ioOperationQueues.queueFor(o, async () => {
      if (r?.isCancellationRequested || s.has(o, n, i)) return;
      let a = this.createPreamble(e, i);
      a.length >= QQ.PREAMBLE_MAX_LENGTH && (a = this.createPreamble(e));
      const c = Ai.fromString(a);
      let l;
      NFt(t) ? l = U4c(c, t) : t ? l = SUg(c, t) : l = Ai.concat([c, Ai.fromString("")]), await this.fileService.writeFile(o, l), s.add(o, n, i);
    });
  }
  createPreamble(e, t) {
    return `${e.resource.toString()}${QQ.PREAMBLE_META_SEPARATOR}${JSON.stringify({
      ...t,
      typeId: e.typeId
    })}${QQ.PREAMBLE_END_MARKER}`;
  }
  async discardBackups(e) {
    const t = await this.ready,
      n = e?.except;
    if (Array.isArray(n) && n.length > 0) {
      const i = new $c();
      for (const r of n) i.set(this.toBackupResource(r), !0);
      await Lm.settled(t.get().map(async r => {
        i.has(r) || (await this.doDiscardBackup(r));
      }));
    } else await this.deleteIgnoreFileNotFound(this.backupWorkspaceHome), t.clear();
  }
  discardBackup(e, t) {
    const n = this.toBackupResource(e);
    return this.doDiscardBackup(n, t);
  }
  async doDiscardBackup(e, t) {
    const n = await this.ready;
    if (!t?.isCancellationRequested) return this.ioOperationQueues.queueFor(e, async () => {
      t?.isCancellationRequested || (await this.deleteIgnoreFileNotFound(e), n.remove(e));
    });
  }
  async deleteIgnoreFileNotFound(e) {
    try {
      await this.fileService.del(e, {
        recursive: !0
      });
    } catch (t) {
      if (t.fileOperationResult !== 1) throw t;
    }
  }
  async getBackups() {
    const e = await this.ready;
    await this.joinBackups();
    const t = await Promise.all(e.get().map(n => this.resolveIdentifier(n, e)));
    return id(t);
  }
  async resolveIdentifier(e, t) {
    let n;
    return await this.ioOperationQueues.queueFor(e, async () => {
      if (!t.has(e)) return;
      const i = await this.readToMatchingString(e, QQ.PREAMBLE_END_MARKER, QQ.PREAMBLE_MAX_LENGTH);
      if (!i) return;
      const r = i.indexOf(QQ.PREAMBLE_META_SEPARATOR);
      let s, o;
      r > 0 ? (s = i.substring(0, r), o = i.substr(r + 1)) : (s = i, o = void 0);
      const {
        typeId: a,
        meta: c
      } = this.parsePreambleMeta(o);
      t.update(e, c), n = {
        typeId: a ?? Yrt,
        resource: Ae.parse(s)
      };
    }), n;
  }
  async readToMatchingString(e, t, n) {
    const i = (await this.fileService.readFile(e, {
        length: n
      })).value.toString(),
      r = i.indexOf(t);
    if (r >= 0) return i.substr(0, r);
  }
  async resolve(e) {
    const t = this.toBackupResource(e),
      n = await this.ready;
    let i;
    return await this.ioOperationQueues.queueFor(t, async () => {
      if (!n.has(t)) return;
      const r = await this.fileService.readFileStream(t),
        s = await D4c(r.value, 1),
        o = Ai.concat(s.buffer),
        a = o.buffer.indexOf(QQ.PREAMBLE_END_MARKER_CHARCODE);
      if (a === -1) {
        this.logService.trace(`Backup: Could not find meta end marker in ${t}. The file is probably corrupt (filesize: ${r.size}).`);
        return;
      }
      const c = o.slice(0, a).toString();
      let l;
      const u = c.indexOf(QQ.PREAMBLE_META_SEPARATOR);
      u !== -1 && (l = this.parsePreambleMeta(c.substr(u + 1)).meta), n.update(t, l);
      const h = o.slice(a + 1);
      let p;
      s.ended ? p = nMe(h) : p = U4c(h, s.stream), i = {
        value: p,
        meta: l
      };
    }), i;
  }
  parsePreambleMeta(e) {
    let t, n;
    if (e) try {
      n = JSON.parse(e), t = n?.typeId, typeof n?.typeId == "string" && (delete n.typeId, Ofe(n) && (n = void 0));
    } catch {}
    return {
      typeId: t,
      meta: n
    };
  }
  toBackupResource(e) {
    return Zr(this.backupWorkspaceHome, e.resource.scheme, jHm(e));
  }
  joinBackups() {
    return this.ioOperationQueues.whenDrained();
  }
};
QQ.PREAMBLE_END_MARKER = `
`, QQ.PREAMBLE_END_MARKER_CHARCODE = 10, QQ.PREAMBLE_META_SEPARATOR = " ", QQ.PREAMBLE_MAX_LENGTH = 1e4, QQ = re([C(1, Mi), C(2, Gn)], QQ);
var GHm = class extends Ee {
  constructor() {
    super(), this.backups = new $c();
  }
  async hasBackups() {
    return this.backups.size > 0;
  }
  hasBackupSync(e, t) {
    const n = this.toBackupResource(e);
    return this.backups.has(n);
  }
  async backup(e, t, n, i, r) {
    const s = this.toBackupResource(e);
    this.backups.set(s, {
      typeId: e.typeId,
      content: t instanceof Ai ? t : t ? NFt(t) ? await b6(t) : B4c(t) : Ai.fromString(""),
      meta: i
    });
  }
  async resolve(e) {
    const t = this.toBackupResource(e),
      n = this.backups.get(t);
    if (n) return {
      value: nMe(n.content),
      meta: n.meta
    };
  }
  async getBackups() {
    return Array.from(this.backups.entries()).map(([e, t]) => ({
      typeId: t.typeId,
      resource: e
    }));
  }
  async discardBackup(e) {
    this.backups.delete(this.toBackupResource(e));
  }
  async discardBackups(e) {
    const t = e?.except;
    if (Array.isArray(t) && t.length > 0) {
      const n = new $c();
      for (const i of t) n.set(this.toBackupResource(i), !0);
      for (const i of await this.getBackups()) n.has(this.toBackupResource(i)) || (await this.discardBackup(i));
    } else this.backups.clear();
  }
  toBackupResource(e) {
    return Ae.from({
      scheme: ft.inMemory,
      path: jHm(e)
    });
  }
  async joinBackups() {}
};
function jHm(e) {
  let t;
  if (e.typeId.length > 0) {
    const n = VHm(e.typeId);
    e.resource.path ? t = Zr(e.resource, n) : t = e.resource.with({
      path: n
    });
  } else t = e.resource;
  return JJk(t);
}
function JJk(e) {
  const t = e.scheme === ft.file || e.scheme === ft.untitled ? e.fsPath : e.toString();
  return VHm(t);
}
function VHm(e) {
  return vC(e).toString(16);
}
ul(), OC(), SC(), py();
var N3a = class extends L3a {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
    super(e, t, i, a, c, l, u, h, p, g, f, y, w, E, x, A), this.nativeHostService = n, this.storageService = r, this.extensionService = s, this.workingCopyBackupService = o, this.lifecycleService = v, this.labelService = b, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onBeforeShutdown(e => {
      const t = this.saveUntitledBeforeShutdown(e.reason);
      e.veto(t, "veto.untitledWorkspace");
    }));
  }
  async saveUntitledBeforeShutdown(e) {
    if (e !== 4 && e !== 1) return !1;
    const t = this.getCurrentWorkspaceIdentifier();
    if (!t || !VCe(t.configPath, this.environmentService) || this.environmentService.isGlass) return !1;
    const n = await this.nativeHostService.getWindowCount();
    if (e === 1 && !Di && n === 1) return !1;
    if (!(this.configurationService.getValue("window.confirmSaveUntitledWorkspace") !== !1)) return await this.workspacesService.deleteUntitledWorkspace(t), !1;
    let r = !1;
    const {
      result: s,
      checkboxChecked: o
    } = await this.dialogService.prompt({
      type: _i.Warning,
      message: k(13522, null),
      detail: k(13523, null),
      buttons: [{
        label: k(13524, null),
        run: async () => {
          const a = await this.pickNewWorkspacePath();
          if (!a || !mBt(a)) return !0;
          try {
            await this.saveWorkspaceAs(t, a);
            const c = await this.workspacesService.getWorkspaceIdentifier(a);
            await this.workspacesService.addRecentlyOpened([{
              label: this.labelService.getWorkspaceLabel(c, {
                verbose: 2
              }),
              workspace: c,
              remoteAuthority: this.environmentService.remoteAuthority
            }]), await this.workspacesService.deleteUntitledWorkspace(t);
          } catch {}
          return !1;
        }
      }, {
        label: k(13525, null),
        run: async () => (await this.workspacesService.deleteUntitledWorkspace(t), !1)
      }],
      cancelButton: {
        run: () => (r = !0, !0)
      },
      checkbox: {
        label: k(13526, null)
      }
    });
    return !r && o && (await this.configurationService.updateValue("window.confirmSaveUntitledWorkspace", !1, 2)), s;
  }
  async isValidTargetWorkspacePath(e) {
    return (await this.nativeHostService.getWindows({
      includeAuxiliaryWindows: !1
    })).some(n => mk(n.workspace) && this.uriIdentityService.extUri.isEqual(n.workspace.configPath, e)) ? (await this.dialogService.info(k(13527, null, _o(e)), k(13528, null)), !1) : !0;
  }
  async enterWorkspace(e) {
    if (!(await this.extensionService.stopExtensionHosts(k(13529, null)))) return;
    const n = await this.doEnterWorkspace(e);
    if (n && (await this.storageService.switch(n.workspace, !0), this.workingCopyBackupService instanceof BMr)) {
      const i = n.backupPath ? Ae.file(n.backupPath).with({
        scheme: this.environmentService.userRoamingDataHome.scheme
      }) : void 0;
      this.workingCopyBackupService.reinitialize(i);
    }
    this.environmentService.remoteAuthority ? this.hostService.reload() : this.extensionService.startExtensionHosts();
  }
};
N3a = re([C(0, KZ), C(1, ei), C(2, yd), C(3, Une), C(4, _n), C(5, Ua), C(6, wH), C(7, pi), C(8, Wn), C(9, Mi), C(10, tm), C(11, JD), C(12, yv), C(13, Uf), C(14, Mc), C(15, Ed), C(16, pc), C(17, ec), C(18, xa), C(19, oE), C(20, zb), C(21, Z_)], N3a), un(bae, N3a, 1), I(), Sn(), wi(), di(), $i(), tc(), tj(), Mn(), I(), gn(), Ag(), lc(), hi(), Ir(), Dv(), ut(), Nc(), tj(), TTt(), I(), aT(), ga(), qn(), PW(), Ir(), ut(), tj(), TTt();
var eew = class {
    constructor(e, t, n, i) {
      this._contributedVariables = new Map(), this.resolvableVariables = new Set(pUh), this._context = e, this._labelService = t, this._userHomePromise = n, i && (this._envVariablesPromise = i.then(r => this.prepareEnv(r)));
    }
    prepareEnv(e) {
      if (Ho) {
        const t = Object.create(null);
        return Object.keys(e).forEach(n => {
          t[n.toLowerCase()] = e[n];
        }), t;
      }
      return e;
    }
    async resolveWithEnvironment(e, t, n) {
      const i = fye.parse(n),
        r = {
          env: this.prepareEnv(e),
          userHome: void 0
        };
      for (const s of i.unresolved()) {
        const o = await this.evaluateSingleVariable(r, s, t?.uri);
        o !== void 0 && i.resolve(s, o);
      }
      return i.toObject();
    }
    async resolveAsync(e, t) {
      const n = fye.parse(t),
        i = {
          env: await this._envVariablesPromise,
          userHome: await this._userHomePromise
        };
      for (const r of n.unresolved()) {
        const s = await this.evaluateSingleVariable(i, r, e?.uri);
        s !== void 0 && n.resolve(r, s);
      }
      return n.toObject();
    }
    resolveWithInteractionReplace(e, t) {
      throw new Error("resolveWithInteractionReplace not implemented.");
    }
    resolveWithInteraction(e, t) {
      throw new Error("resolveWithInteraction not implemented.");
    }
    contributeVariable(e, t) {
      if (this._contributedVariables.has(e)) throw new Error("Variable " + e + " is contributed twice.");
      this.resolvableVariables.add(e), this._contributedVariables.set(e, t);
    }
    fsPath(e) {
      return this._labelService ? this._labelService.getUriLabel(e, {
        noPrefix: !0
      }) : e.fsPath;
    }
    async evaluateSingleVariable(e, t, n, i) {
      const {
          name: r,
          arg: s
        } = t,
        o = l => {
          const u = this._context.getFilePath();
          if (u) return Aq(u);
          throw new f9(l, k(12325, null, t.id));
        },
        a = l => {
          const u = o(l);
          if (this._context.getWorkspaceFolderPathForFile) {
            const h = this._context.getWorkspaceFolderPathForFile();
            if (h) return Aq(h);
          }
          throw new f9(l, k(12326, null, t.id, du(u)));
        },
        c = l => {
          if (s) {
            const u = this._context.getFolderUri(s);
            if (u) return u;
            throw new f9(l, k(12327, null, l, s));
          }
          if (n) return n;
          throw this._context.getWorkspaceFolderCount() > 1 ? new f9(l, k(12328, null, l)) : new f9(l, k(12329, null, l));
        };
      switch (r) {
        case "env":
          if (s) {
            if (e.env) {
              const l = e.env[Ho ? s.toLowerCase() : s];
              if (ns(l)) return l;
            }
            return "";
          }
          throw new f9(N1.Env, k(12330, null, t.id));
        case "config":
          if (s) {
            const l = this._context.getConfigurationValue(n, s);
            if (wf(l)) throw new f9(N1.Config, k(12331, null, t.id, s));
            if (up(l)) throw new f9(N1.Config, k(12332, null, t.id, s));
            return l;
          }
          throw new f9(N1.Config, k(12333, null, t.id));
        case "command":
          return this.resolveFromMap(N1.Command, t.id, s, i, "command");
        case "input":
          return this.resolveFromMap(N1.Input, t.id, s, i, "input");
        case "extensionInstallFolder":
          if (s) {
            const l = await this._context.getExtension(s);
            if (!l) throw new f9(N1.ExtensionInstallFolder, k(12334, null, t.id, s));
            return this.fsPath(l.extensionLocation);
          }
          throw new f9(N1.ExtensionInstallFolder, k(12335, null, t.id));
        default:
          switch (r) {
            case "workspaceRoot":
            case "workspaceFolder":
              {
                const l = c(N1.WorkspaceFolder);
                return l ? Aq(this.fsPath(l)) : void 0;
              }
            case "cwd":
              {
                if (!n && !s) return AFt();
                const l = c(N1.Cwd);
                return l ? Aq(this.fsPath(l)) : void 0;
              }
            case "workspaceRootFolderName":
            case "workspaceFolderBasename":
              {
                const l = c(N1.WorkspaceFolderBasename);
                return l ? Aq(du(this.fsPath(l))) : void 0;
              }
            case "userHome":
              if (e.userHome) return e.userHome;
              throw new f9(N1.UserHome, k(12336, null, t.id));
            case "lineNumber":
              {
                const l = this._context.getLineNumber();
                if (l) return l;
                throw new f9(N1.LineNumber, k(12337, null, t.id));
              }
            case "columnNumber":
              {
                const l = this._context.getColumnNumber();
                if (l) return l;
                throw new Error(k(12338, null, t.id));
              }
            case "selectedText":
              {
                const l = this._context.getSelectedText();
                if (l) return l;
                throw new f9(N1.SelectedText, k(12339, null, t.id));
              }
            case "file":
              return o(N1.File);
            case "fileWorkspaceFolder":
              return a(N1.FileWorkspaceFolder);
            case "fileWorkspaceFolderBasename":
              return du(a(N1.FileWorkspaceFolderBasename));
            case "relativeFile":
              return n || s ? Z5e(this.fsPath(c(N1.RelativeFile)), o(N1.RelativeFile)) : o(N1.RelativeFile);
            case "relativeFileDirname":
              {
                const l = WO(o(N1.RelativeFileDirname));
                if (n || s) {
                  const u = Z5e(this.fsPath(c(N1.RelativeFileDirname)), l);
                  return u.length === 0 ? "." : u;
                }
                return l;
              }
            case "fileDirname":
              return WO(o(N1.FileDirname));
            case "fileExtname":
              return fD(o(N1.FileExtname));
            case "fileBasename":
              return du(o(N1.FileBasename));
            case "fileBasenameNoExtension":
              {
                const l = du(o(N1.FileBasenameNoExtension));
                return l.slice(0, l.length - fD(l).length);
              }
            case "fileDirnameBasename":
              return du(WO(o(N1.FileDirnameBasename)));
            case "execPath":
              {
                const l = this._context.getExecPath();
                return l || t.id;
              }
            case "execInstallFolder":
              {
                const l = this._context.getAppRoot();
                return l || t.id;
              }
            case "pathSeparator":
            case "/":
              return hS;
            default:
              try {
                return this.resolveFromMap(N1.Unknown, t.id, s, i, void 0);
              } catch {
                return t.id;
              }
          }
      }
    }
    resolveFromMap(e, t, n, i, r) {
      if (n && i) {
        const s = r === void 0 ? i[n] : i[r + ":" + n];
        if (typeof s == "string") return s;
        throw new f9(e, k(12340, null, t));
      }
      return t;
    }
  },
  qHm = "configResolveInputLru",
  tew = 5,
  zHm = class extends eew {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super({
        getFolderUri: h => {
          const p = s.getWorkspace().folders.filter(g => g.name === h).pop();
          return p ? p.uri : void 0;
        },
        getWorkspaceFolderCount: () => s.getWorkspace().folders.length,
        getConfigurationValue: (h, p) => i.getValue(p, h ? {
          resource: h
        } : {}),
        getAppRoot: () => e.getAppRoot(),
        getExecPath: () => e.getExecPath(),
        getFilePath: () => {
          const h = Cd.getOriginalUri(n.activeEditor, {
            supportSideBySide: Qd.PRIMARY,
            filterByScheme: [ft.file, ft.vscodeUserData, this.pathService.defaultUriScheme]
          });
          if (h) return this.labelService.getUriLabel(h, {
            noPrefix: !0
          });
        },
        getWorkspaceFolderPathForFile: () => {
          const h = Cd.getOriginalUri(n.activeEditor, {
            supportSideBySide: Qd.PRIMARY,
            filterByScheme: [ft.file, ft.vscodeUserData, this.pathService.defaultUriScheme]
          });
          if (!h) return;
          const p = s.getWorkspaceFolder(h);
          if (p) return this.labelService.getUriLabel(p.uri, {
            noPrefix: !0
          });
        },
        getSelectedText: () => {
          const h = n.activeTextEditorControl;
          let p = null;
          if (Wp(h)) p = h;else if (XP(h)) {
            const v = h.getOriginalEditor(),
              b = h.getModifiedEditor();
            p = v.hasWidgetFocus() ? v : b;
          }
          const g = p?.getModel(),
            f = p?.getSelection();
          if (g && f) return g.getValueInRange(f);
        },
        getLineNumber: () => {
          const h = n.activeTextEditorControl;
          if (Wp(h)) {
            const p = h.getSelection();
            if (p) {
              const g = p.positionLineNumber;
              return String(g);
            }
          }
        },
        getColumnNumber: () => {
          const h = n.activeTextEditorControl;
          if (Wp(h)) {
            const p = h.getSelection();
            if (p) {
              const g = p.positionColumn;
              return String(g);
            }
          }
        },
        getExtension: h => l.getExtension(h)
      }, a, c.userHome().then(h => h.path), t), this.configurationService = i, this.commandService = r, this.workspaceContextService = s, this.quickInputService = o, this.labelService = a, this.pathService = c, this.storageService = u, this.userInputAccessQueue = new qre(), this.resolvableVariables.add("command"), this.resolvableVariables.add("input");
    }
    async resolveWithInteractionReplace(e, t, n, i, r) {
      t = await this.resolveAsync(e, t);
      const s = fye.parse(t);
      return await this.resolveWithInteraction(e, s, n, i, r), s.toObject();
    }
    async resolveWithInteraction(e, t, n, i, r) {
      const s = fye.parse(t);
      for (const o of s.unresolved()) {
        let a;
        if (o.name === "command") {
          const c = (i ? i[o.arg] : void 0) || o.arg,
            l = await this.commandService.executeCommand(c, s.toObject());
          if (!wf(l)) {
            if (typeof l != "string") throw new f9(N1.Command, k(12301, null, c));
            a = {
              value: l
            };
          }
        } else if (o.name === "input") a = await this.showUserInput(n, o.arg, await this.resolveInputs(e, n, r), i);else if (this._contributedVariables.has(o.inner)) a = {
          value: await this._contributedVariables.get(o.inner)()
        };else continue;
        if (a === void 0) return;
        s.resolve(o, a);
      }
      return new Map(ba.map(s.resolved(), ([o, a]) => [o.inner, a.value]));
    }
    async resolveInputs(e, t, n) {
      if (this.workspaceContextService.getWorkbenchState() === 1 || !t) return;
      let i;
      const r = e ? {
          resource: e.uri
        } : {},
        s = this.configurationService.inspect(t, r);
      if (s) switch (n) {
        case 8:
          i = s.memoryValue?.inputs;
          break;
        case 7:
          i = s.defaultValue?.inputs;
          break;
        case 2:
          i = s.userValue?.inputs;
          break;
        case 3:
          i = s.userLocalValue?.inputs;
          break;
        case 4:
          i = s.userRemoteValue?.inputs;
          break;
        case 1:
          i = s.applicationValue?.inputs;
          break;
        case 5:
          i = s.workspaceValue?.inputs;
          break;
        case 6:
        default:
          i = s.workspaceFolderValue?.inputs;
          break;
      }
      return i ??= this.configurationService.getValue(t, r)?.inputs, i;
    }
    readInputLru() {
      const e = this.storageService.get(qHm, 1),
        t = new ug(tew);
      try {
        e && t.fromJSON(JSON.parse(e));
      } catch {}
      return t;
    }
    storeInputLru(e) {
      this.storageService.store(qHm, JSON.stringify(e.toJSON()), 1, 1);
    }
    async showUserInput(e, t, n, i) {
      if (!n) throw new f9(N1.Input, k(12302, null, t, "inputs"));
      const r = n.filter(s => s.id === t).pop();
      if (r) {
        const s = l => {
            throw new f9(N1.Input, k(12303, null, t, r.type, l));
          },
          o = this.readInputLru(),
          a = `${e}.${t}`,
          c = o.get(a);
        switch (r.type) {
          case "promptString":
            {
              ns(r.description) || s("description");
              const l = {
                prompt: r.description,
                ignoreFocusLost: !0,
                value: i?.[`input:${t}`] ?? c ?? r.default
              };
              return r.password && (l.password = r.password), this.userInputAccessQueue.queue(() => this.quickInputService.input(l)).then(u => (typeof u == "string" && this.storeInputLru(o.set(a, u)), u !== void 0 ? {
                value: u,
                input: r
              } : void 0));
            }
          case "pickString":
            {
              if (ns(r.description) || s("description"), Array.isArray(r.options)) for (const h of r.options) !ns(h) && !ns(h.value) && s("value");else s("options");
              const l = new Array();
              for (const h of r.options) {
                const p = ns(h) ? h : h.value,
                  g = ns(h) ? void 0 : h.label,
                  f = {
                    label: g ? `${g}: ${p}` : p,
                    value: p
                  },
                  v = i?.[`input:${t}`] ?? c ?? r.default;
                p === r.default ? (f.description = k(12304, null), l.unshift(f)) : p === v ? l.unshift(f) : l.push(f);
              }
              const u = {
                placeHolder: r.description,
                matchOnDetail: !0,
                ignoreFocusLost: !0
              };
              return this.userInputAccessQueue.queue(() => this.quickInputService.pick(l, u, void 0)).then(h => {
                if (h) {
                  const p = h.value;
                  return this.storeInputLru(o.set(a, p)), {
                    value: p,
                    input: r
                  };
                }
              });
            }
          case "command":
            return ns(r.command) || s("command"), this.userInputAccessQueue.queue(() => this.commandService.executeCommand(r.command, r.args)).then(l => {
              if (typeof l == "string" || wf(l)) return {
                value: l,
                input: r
              };
              throw new f9(N1.Input, k(12305, null, t, r.command));
            });
          default:
            throw new f9(N1.Input, k(12306, null, t));
        }
      }
      throw new f9(N1.Input, k(12307, null, t));
    }
  };
zHm.INPUT_OR_COMMAND_VARIABLES_PATTERN = /\${((input|command):(.*?))}/g, xu(), OTt(), Tu(), mc(), Vn();
var O3a = class extends zHm {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super({
      getAppRoot: () => t.appRoot,
      getExecPath: () => t.execPath
    }, a.getShellEnv(), e, n, i, r, s, o, c, l, u);
  }
};
O3a = re([C(0, hn), C(1, yv), C(2, qt), C(3, Wn), C(4, ei), C(5, Vs), C(6, pc), C(7, rrt), C(8, ql), C(9, Ua), C(10, _n)], O3a), un(_z, O3a, 1), I(), Hp(), qn(), dn(), Sn(), I(), Jt(), gS(), ro(), Ct(), we(), Hp(), Sn(), dn(), DI();