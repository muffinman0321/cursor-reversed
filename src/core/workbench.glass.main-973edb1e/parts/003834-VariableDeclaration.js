var Thu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(), this.jsonEditingService = t, this.contextService = e, this.configurationService = n, this.notificationService = i, this.commandService = r, this.fileService = s, this.textFileService = o, this.workspacesService = a, this.environmentService = l, this.fileDialogService = c, this.dialogService = u, this.hostService = d, this.uriIdentityService = h, this.workspaceTrustManagementService = p, this.userDataProfilesService = f, this.userDataProfileService = g;
  }
  async pickNewWorkspacePath() {
    const t = [Mt.file];
    this.environmentService.remoteAuthority && t.unshift(Mt.vscodeRemote);
    let e = await this.fileDialogService.showSaveDialog({
      saveLabel: D(13516, null),
      title: D(13517, null),
      filters: K3o,
      defaultUri: js(await this.fileDialogService.defaultWorkspacePath(), this.getNewWorkspaceName()),
      availableFileSystems: t
    });
    if (e) return x9t(e) || (e = e.with({
      path: `${e.path}.${jde}`
    })), e;
  }
  getNewWorkspaceName() {
    const t = this.getCurrentWorkspaceIdentifier()?.configPath;
    if (t && sti(t, this.environmentService)) return Ta(t);
    const e = this.contextService.getWorkspace().folders.at(0);
    return e ? `${Ta(e.uri)}.${jde}` : `workspace.${jde}`;
  }
  async updateFolders(t, e, n, i) {
    const r = this.contextService.getWorkspace().folders;
    let s = [];
    typeof e == "number" && (s = r.slice(t, t + e).map(c => c.uri));
    let o = [];
    Array.isArray(n) && (o = n.map(c => ({
      uri: abt(c.uri),
      name: c.name
    })));
    const a = s.length > 0,
      l = o.length > 0;
    if (!(!l && !a)) return l && !a ? this.doAddFolders(o, t, i) : a && !l ? this.removeFolders(s) : this.includesSingleFolderWorkspace(s) ? this.createAndEnterWorkspace(o) : this.contextService.getWorkbenchState() !== 3 ? this.doAddFolders(o, t, i) : this.doUpdateFolders(o, s, t, i);
  }
  async doUpdateFolders(t, e, n, i = !1) {
    try {
      await this.contextService.updateFolders(t, e, n);
    } catch (r) {
      if (i) throw r;
      this.handleWorkspaceConfigurationEditingError(r);
    }
  }
  addFolders(t, e = !1) {
    const n = t.map(i => ({
      uri: abt(i.uri),
      name: i.name
    }));
    return this.doAddFolders(n, void 0, e);
  }
  async doAddFolders(t, e, n = !1) {
    const i = this.contextService.getWorkbenchState(),
      r = this.environmentService.remoteAuthority;
    if (r && (t = t.filter(s => s.uri.scheme !== Mt.file && (s.uri.scheme !== Mt.vscodeRemote || obt(s.uri.authority, r)))), i !== 3) {
      let s = this.contextService.getWorkspace().folders.map(o => ({
        uri: o.uri
      }));
      return s.splice(typeof e == "number" ? e : s.length, 0, ...t), s = Tk(s, o => this.uriIdentityService.extUri.getComparisonKey(o.uri)), i === 1 && s.length === 0 || i === 2 && s.length === 1 ? void 0 : this.createAndEnterWorkspace(s);
    }
    try {
      await this.contextService.addFolders(t, e);
    } catch (s) {
      if (n) throw s;
      this.handleWorkspaceConfigurationEditingError(s);
    }
  }
  async removeFolders(t, e = !1) {
    if (this.includesSingleFolderWorkspace(t)) return this.createAndEnterWorkspace([]);
    try {
      await this.contextService.removeFolders(t);
    } catch (n) {
      if (e) throw n;
      this.handleWorkspaceConfigurationEditingError(n);
    }
  }
  includesSingleFolderWorkspace(t) {
    if (this.contextService.getWorkbenchState() === 2) {
      const e = this.contextService.getWorkspace().folders[0];
      return t.some(n => this.uriIdentityService.extUri.isEqual(n, e.uri));
    }
    return !1;
  }
  async createAndEnterWorkspace(t, e) {
    if (e && !(await this.isValidTargetWorkspacePath(e))) return;
    const n = this.environmentService.remoteAuthority,
      i = await this.workspacesService.createUntitledWorkspace(t, n);
    if (e) try {
      await this.saveWorkspaceAs(i, e);
    } finally {
      await this.workspacesService.deleteUntitledWorkspace(i);
    } else e = i.configPath, this.userDataProfileService.currentProfile.isDefault || (await this.userDataProfilesService.setProfileForWorkspace(i, this.userDataProfileService.currentProfile));
    return this.enterWorkspace(e);
  }
  async saveAndEnterWorkspace(t) {
    const e = this.getCurrentWorkspaceIdentifier();
    if (e) {
      if (Xc(e.configPath, t)) return this.saveWorkspace(e);
      if (await this.isValidTargetWorkspacePath(t)) return await this.saveWorkspaceAs(e, t), this.enterWorkspace(t);
    }
  }
  async isValidTargetWorkspacePath(t) {
    return !0;
  }
  async saveWorkspaceAs(t, e) {
    const n = t.configPath;
    if (!f$e(e, this.environmentService) && !this.userDataProfileService.currentProfile.isDefault) {
      const a = await this.workspacesService.getWorkspaceIdentifier(e);
      await this.userDataProfilesService.setProfileForWorkspace(a, this.userDataProfileService.currentProfile);
    }
    if (this.uriIdentityService.extUri.isEqual(n, e)) return;
    const r = f$e(n, this.environmentService),
      s = await this.fileService.readFile(n),
      o = Dil(s.value.toString(), n, r, e, this.uriIdentityService.extUri);
    await this.textFileService.create([{
      resource: e,
      value: o,
      options: {
        overwrite: !0
      }
    }]), await this.trustWorkspaceConfiguration(e);
  }
  async saveWorkspace(t) {
    const e = t.configPath,
      n = this.textFileService.files.get(e);
    if (n) {
      await n.save({
        force: !0,
        reason: 1
      });
      return;
    }
    if (await this.fileService.exists(e)) return;
    const s = Dil(JSON.stringify({
      folders: []
    }, null, "	"), e, !1, e, this.uriIdentityService.extUri);
    await this.textFileService.create([{
      resource: e,
      value: s
    }]);
  }
  handleWorkspaceConfigurationEditingError(t) {
    switch (t.code) {
      case 0:
        this.onInvalidWorkspaceConfigurationFileError();
        break;
      default:
        this.notificationService.error(t.message);
    }
  }
  onInvalidWorkspaceConfigurationFileError() {
    const t = D(13518, null);
    this.askToOpenWorkspaceConfigurationFile(t);
  }
  askToOpenWorkspaceConfigurationFile(t) {
    this.notificationService.prompt(ii.Error, t, [{
      label: D(13519, null),
      run: () => this.commandService.executeCommand("workbench.action.openWorkspaceConfigFile")
    }]);
  }
  async doEnterWorkspace(t) {
    if (this.environmentService.extensionTestsLocationURI) throw new Error("Entering a new workspace is not possible in tests.");
    const e = await this.workspacesService.getWorkspaceIdentifier(t);
    return this.contextService.getWorkbenchState() === 2 && (await this.migrateWorkspaceSettings(e)), await this.configurationService.initialize(e), this.workspacesService.enterWorkspace(t);
  }
  migrateWorkspaceSettings(t) {
    return this.doCopyWorkspaceSettings(t, e => e.scope === 4);
  }
  copyWorkspaceSettings(t, e) {
    return this.doCopyWorkspaceSettings(t, void 0, e);
  }
  doCopyWorkspaceSettings(t, e, n) {
    const i = Ui.as(_p.Configuration).getConfigurationProperties(),
      r = {};
    for (const s of this.configurationService.keys().workspace) if (i[s]) {
      if (e && !e(i[s])) continue;
      r[s] = this.configurationService.inspect(s).workspaceValue;
    }
    for (const [s, o] of Object.entries(n?.overrides || {})) r[s] = o;
    return this.jsonEditingService.write(t.configPath, [{
      path: ["settings"],
      value: r
    }], !0);
  }
  async trustWorkspaceConfiguration(t) {
    this.contextService.getWorkbenchState() !== 1 && this.workspaceTrustManagementService.isWorkspaceTrusted() && (await this.workspaceTrustManagementService.setUrisTrust([t], !0));
  }
  getCurrentWorkspaceIdentifier() {
    const t = _w(this.contextService.getWorkspace());
    if (Eh(t)) return t;
  }
};
Thu = Ae([F(0, aTe), F(1, kr), F(2, Fpt), F(3, $r), F(4, sr), F(5, Vr), F(6, lv), F(7, sN), F(8, cs), F(9, Zy), F(10, ud), F(11, Ec), F(12, rh), F(13, NM), F(14, dP), F(15, O0)], Thu), Ri(), E(), Rr(), Sn(), ho(), sp(), Xn(), fs(), hu(), FOe(), za(), Ve(), Xi(), Yi(), yy(), Eo(), nDn();
var L7x = class Rgy {
    constructor(e, n) {
      this.backupRoot = e, this.fileService = n, this.cache = new od();
    }
    static async create(e, n) {
      const i = new Rgy(e, n);
      return await i.resolve(), i;
    }
    async resolve() {
      try {
        const e = await this.fileService.resolve(this.backupRoot);
        e.children && (await x_.settled(e.children.filter(n => n.isDirectory).map(async n => {
          const i = await this.fileService.resolve(n.resource);
          if (i.children) for (const r of i.children) r.isDirectory || this.add(r.resource);
        })));
      } catch {}
    }
    add(e, n = 0, i) {
      this.cache.set(e, {
        versionId: n,
        meta: Zh(i)
      });
    }
    update(e, n) {
      const i = this.cache.get(e);
      i && (i.meta = Zh(n));
    }
    count() {
      return this.cache.size;
    }
    has(e, n, i) {
      const r = this.cache.get(e);
      return !(!r || typeof n == "number" && n !== r.versionId || i && !Jh(i, r.meta));
    }
    get() {
      return Array.from(this.cache.keys());
    }
    remove(e) {
      this.cache.delete(e);
    }
    clear() {
      this.cache.clear();
    }
  },
  Gio = class extends at {
    constructor(t, e, n) {
      super(), this.fileService = e, this.logService = n, this.impl = this._register(this.initialize(t));
    }
    initialize(t) {
      return t ? new bue(t, this.fileService, this.logService) : new Miy();
    }
    reinitialize(t) {
      this.impl instanceof bue && (t ? this.impl.initialize(t) : this.impl = new Miy());
    }
    hasBackups() {
      return this.impl.hasBackups();
    }
    hasBackupSync(t, e, n) {
      return this.impl.hasBackupSync(t, e, n);
    }
    backup(t, e, n, i, r) {
      return this.impl.backup(t, e, n, i, r);
    }
    discardBackup(t, e) {
      return this.impl.discardBackup(t, e);
    }
    discardBackups(t) {
      return this.impl.discardBackups(t);
    }
    getBackups() {
      return this.impl.getBackups();
    }
    resolve(t) {
      return this.impl.resolve(t);
    }
    toBackupResource(t) {
      return this.impl.toBackupResource(t);
    }
    joinBackups() {
      return this.impl.joinBackups();
    }
  };
Gio = Ae([F(1, Vr), F(2, Ni)], Gio);
var bue = class extends at {
  constructor(t, e, n) {
    super(), this.backupWorkspaceHome = t, this.fileService = e, this.logService = n, this.ioOperationQueues = this._register(new Rei()), this.model = void 0, this.initialize(t);
  }
  initialize(t) {
    this.backupWorkspaceHome = t, this.ready = this.doInitialize();
  }
  async doInitialize() {
    return this.model = await L7x.create(this.backupWorkspaceHome, this.fileService), this.model;
  }
  async hasBackups() {
    const t = await this.ready;
    return await this.joinBackups(), t.count() > 0;
  }
  hasBackupSync(t, e, n) {
    if (!this.model) return !1;
    const i = this.toBackupResource(t);
    return this.model.has(i, e, n);
  }
  async backup(t, e, n, i, r) {
    const s = await this.ready;
    if (r?.isCancellationRequested) return;
    const o = this.toBackupResource(t);
    if (!s.has(o, n, i)) return this.ioOperationQueues.queueFor(o, async () => {
      if (r?.isCancellationRequested || s.has(o, n, i)) return;
      let a = this.createPreamble(t, i);
      a.length >= bue.PREAMBLE_MAX_LENGTH && (a = this.createPreamble(t));
      const l = Ar.fromString(a);
      let c;
      Hpn(e) ? c = Hmd(l, e) : e ? c = qXy(l, e) : c = Ar.concat([l, Ar.fromString("")]), await this.fileService.writeFile(o, c), s.add(o, n, i);
    });
  }
  createPreamble(t, e) {
    return `${t.resource.toString()}${bue.PREAMBLE_META_SEPARATOR}${JSON.stringify({
      ...e,
      typeId: t.typeId
    })}${bue.PREAMBLE_END_MARKER}`;
  }
  async discardBackups(t) {
    const e = await this.ready,
      n = t?.except;
    if (Array.isArray(n) && n.length > 0) {
      const i = new od();
      for (const r of n) i.set(this.toBackupResource(r), !0);
      await x_.settled(e.get().map(async r => {
        i.has(r) || (await this.doDiscardBackup(r));
      }));
    } else await this.deleteIgnoreFileNotFound(this.backupWorkspaceHome), e.clear();
  }
  discardBackup(t, e) {
    const n = this.toBackupResource(t);
    return this.doDiscardBackup(n, e);
  }
  async doDiscardBackup(t, e) {
    const n = await this.ready;
    if (!e?.isCancellationRequested) return this.ioOperationQueues.queueFor(t, async () => {
      e?.isCancellationRequested || (await this.deleteIgnoreFileNotFound(t), n.remove(t));
    });
  }
  async deleteIgnoreFileNotFound(t) {
    try {
      await this.fileService.del(t, {
        recursive: !0
      });
    } catch (e) {
      if (e.fileOperationResult !== 1) throw e;
    }
  }
  async getBackups() {
    const t = await this.ready;
    await this.joinBackups();
    const e = await Promise.all(t.get().map(n => this.resolveIdentifier(n, t)));
    return xm(e);
  }
  async resolveIdentifier(t, e) {
    let n;
    return await this.ioOperationQueues.queueFor(t, async () => {
      if (!e.has(t)) return;
      const i = await this.readToMatchingString(t, bue.PREAMBLE_END_MARKER, bue.PREAMBLE_MAX_LENGTH);
      if (!i) return;
      const r = i.indexOf(bue.PREAMBLE_META_SEPARATOR);
      let s, o;
      r > 0 ? (s = i.substring(0, r), o = i.substr(r + 1)) : (s = i, o = void 0);
      const {
        typeId: a,
        meta: l
      } = this.parsePreambleMeta(o);
      e.update(t, l), n = {
        typeId: a ?? _xt,
        resource: st.parse(s)
      };
    }), n;
  }
  async readToMatchingString(t, e, n) {
    const i = (await this.fileService.readFile(t, {
        length: n
      })).value.toString(),
      r = i.indexOf(e);
    if (r >= 0) return i.substr(0, r);
  }
  async resolve(t) {
    const e = this.toBackupResource(t),
      n = await this.ready;
    let i;
    return await this.ioOperationQueues.queueFor(e, async () => {
      if (!n.has(e)) return;
      const r = await this.fileService.readFileStream(e),
        s = await Nmd(r.value, 1),
        o = Ar.concat(s.buffer),
        a = o.buffer.indexOf(bue.PREAMBLE_END_MARKER_CHARCODE);
      if (a === -1) {
        this.logService.trace(`Backup: Could not find meta end marker in ${e}. The file is probably corrupt (filesize: ${r.size}).`);
        return;
      }
      const l = o.slice(0, a).toString();
      let c;
      const u = l.indexOf(bue.PREAMBLE_META_SEPARATOR);
      u !== -1 && (c = this.parsePreambleMeta(l.substr(u + 1)).meta), n.update(e, c);
      const d = o.slice(a + 1);
      let h;
      s.ended ? h = nbt(d) : h = Hmd(d, s.stream), i = {
        value: h,
        meta: c
      };
    }), i;
  }
  parsePreambleMeta(t) {
    let e, n;
    if (t) try {
      n = JSON.parse(t), e = n?.typeId, typeof n?.typeId == "string" && (delete n.typeId, NOe(n) && (n = void 0));
    } catch {}
    return {
      typeId: e,
      meta: n
    };
  }
  toBackupResource(t) {
    return js(this.backupWorkspaceHome, t.resource.scheme, Diy(t));
  }
  joinBackups() {
    return this.ioOperationQueues.whenDrained();
  }
};
bue.PREAMBLE_END_MARKER = `
`, bue.PREAMBLE_END_MARKER_CHARCODE = 10, bue.PREAMBLE_META_SEPARATOR = " ", bue.PREAMBLE_MAX_LENGTH = 1e4, bue = Ae([F(1, Vr), F(2, Ni)], bue);
var Miy = class extends at {
  constructor() {
    super(), this.backups = new od();
  }
  async hasBackups() {
    return this.backups.size > 0;
  }
  hasBackupSync(t, e) {
    const n = this.toBackupResource(t);
    return this.backups.has(n);
  }
  async backup(t, e, n, i, r) {
    const s = this.toBackupResource(t);
    this.backups.set(s, {
      typeId: t.typeId,
      content: e instanceof Ar ? e : e ? Hpn(e) ? await aW(e) : jmd(e) : Ar.fromString(""),
      meta: i
    });
  }
  async resolve(t) {
    const e = this.toBackupResource(t),
      n = this.backups.get(e);
    if (n) return {
      value: nbt(n.content),
      meta: n.meta
    };
  }
  async getBackups() {
    return Array.from(this.backups.entries()).map(([t, e]) => ({
      typeId: e.typeId,
      resource: t
    }));
  }
  async discardBackup(t) {
    this.backups.delete(this.toBackupResource(t));
  }
  async discardBackups(t) {
    const e = t?.except;
    if (Array.isArray(e) && e.length > 0) {
      const n = new od();
      for (const i of e) n.set(this.toBackupResource(i), !0);
      for (const i of await this.getBackups()) n.has(this.toBackupResource(i)) || (await this.discardBackup(i));
    } else this.backups.clear();
  }
  toBackupResource(t) {
    return st.from({
      scheme: Mt.inMemory,
      path: Diy(t)
    });
  }
  async joinBackups() {}
};
function Diy(t) {
  let e;
  if (t.typeId.length > 0) {
    const n = Niy(t.typeId);
    t.resource.path ? e = js(t.resource, n) : e = t.resource.with({
      path: n
    });
  } else e = t.resource;
  return O7x(e);
}
function O7x(t) {
  const e = t.scheme === Mt.file || t.scheme === Mt.untitled ? t.fsPath : t.toString();
  return Niy(e);
}
function Niy(t) {
  return sR(t).toString(16);
}
zp(), qx(), s2(), Rw();
var Ehu = class extends Thu {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
    super(t, e, i, a, l, c, u, d, h, p, f, b, y, S, k, w), this.nativeHostService = n, this.storageService = r, this.extensionService = s, this.workingCopyBackupService = o, this.lifecycleService = g, this.labelService = _, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onBeforeShutdown(t => {
      const e = this.saveUntitledBeforeShutdown(t.reason);
      t.veto(e, "veto.untitledWorkspace");
    }));
  }
  async saveUntitledBeforeShutdown(t) {
    if (t !== 4 && t !== 1) return !1;
    const e = this.getCurrentWorkspaceIdentifier();
    if (!e || !f$e(e.configPath, this.environmentService) || this.environmentService.isGlass) return !1;
    const n = await this.nativeHostService.getWindowCount();
    if (t === 1 && !vr && n === 1) return !1;
    if (!(this.configurationService.getValue("window.confirmSaveUntitledWorkspace") !== !1)) return await this.workspacesService.deleteUntitledWorkspace(e), !1;
    let r = !1;
    const {
      result: s,
      checkboxChecked: o
    } = await this.dialogService.prompt({
      type: ii.Warning,
      message: D(13522, null),
      detail: D(13523, null),
      buttons: [{
        label: D(13524, null),
        run: async () => {
          const a = await this.pickNewWorkspacePath();
          if (!a || !x9t(a)) return !0;
          try {
            await this.saveWorkspaceAs(e, a);
            const l = await this.workspacesService.getWorkspaceIdentifier(a);
            await this.workspacesService.addRecentlyOpened([{
              label: this.labelService.getWorkspaceLabel(l, {
                verbose: 2
              }),
              workspace: l,
              remoteAuthority: this.environmentService.remoteAuthority
            }]), await this.workspacesService.deleteUntitledWorkspace(e);
          } catch {}
          return !1;
        }
      }, {
        label: D(13525, null),
        run: async () => (await this.workspacesService.deleteUntitledWorkspace(e), !1)
      }],
      cancelButton: {
        run: () => (r = !0, !0)
      },
      checkbox: {
        label: D(13526, null)
      }
    });
    return !r && o && (await this.configurationService.updateValue("window.confirmSaveUntitledWorkspace", !1, 2)), s;
  }
  async isValidTargetWorkspacePath(t) {
    return (await this.nativeHostService.getWindows({
      includeAuxiliaryWindows: !1
    })).some(n => Eh(n.workspace) && this.uriIdentityService.extUri.isEqual(n.workspace.configPath, t)) ? (await this.dialogService.info(D(13527, null, Ta(t)), D(13528, null)), !1) : !0;
  }
  async enterWorkspace(t) {
    if (!(await this.extensionService.stopExtensionHosts(D(13529, null)))) return;
    const n = await this.doEnterWorkspace(t);
    if (n && (await this.storageService.switch(n.workspace, !0), this.workingCopyBackupService instanceof Gio)) {
      const i = n.backupPath ? st.file(n.backupPath).with({
        scheme: this.environmentService.userRoamingDataHome.scheme
      }) : void 0;
      this.workingCopyBackupService.reinitialize(i);
    }
    this.environmentService.remoteAuthority ? this.hostService.reload() : this.extensionService.startExtensionHosts();
  }
};
Ehu = Ae([F(0, aTe), F(1, kr), F(2, Ah), F(3, Fpt), F(4, yi), F(5, nd), F(6, mme), F(7, $r), F(8, sr), F(9, Vr), F(10, lv), F(11, sN), F(12, wb), F(13, Zy), F(14, ud), F(15, Cp), F(16, Kp), F(17, Ec), F(18, rh), F(19, NM), F(20, dP), F(21, O0)], Ehu), Cn(pTe, Ehu, 1), E(), ur(), ds(), wr(), $o(), Gu(), wle(), Un(), E(), Xn(), PT(), hu(), Yi(), Eo(), A0(), Lt(), cd(), wle(), bYt(), E(), jx(), Gl(), Ri(), mY(), Eo(), Lt(), wle(), bYt();
var F7x = class {
    constructor(t, e, n, i) {
      this._contributedVariables = new Map(), this.resolvableVariables = new Set(jOf), this._context = t, this._labelService = e, this._userHomePromise = n, i && (this._envVariablesPromise = i.then(r => this.prepareEnv(r)));
    }
    prepareEnv(t) {
      if (La) {
        const e = Object.create(null);
        return Object.keys(t).forEach(n => {
          e[n.toLowerCase()] = t[n];
        }), e;
      }
      return t;
    }
    async resolveWithEnvironment(t, e, n) {
      const i = dMe.parse(n),
        r = {
          env: this.prepareEnv(t),
          userHome: void 0
        };
      for (const s of i.unresolved()) {
        const o = await this.evaluateSingleVariable(r, s, e?.uri);
        o !== void 0 && i.resolve(s, o);
      }
      return i.toObject();
    }
    async resolveAsync(t, e) {
      const n = dMe.parse(e),
        i = {
          env: await this._envVariablesPromise,
          userHome: await this._userHomePromise
        };
      for (const r of n.unresolved()) {
        const s = await this.evaluateSingleVariable(i, r, t?.uri);
        s !== void 0 && n.resolve(r, s);
      }
      return n.toObject();
    }
    resolveWithInteractionReplace(t, e) {
      throw new Error("resolveWithInteractionReplace not implemented.");
    }
    resolveWithInteraction(t, e) {
      throw new Error("resolveWithInteraction not implemented.");
    }
    contributeVariable(t, e) {
      if (this._contributedVariables.has(t)) throw new Error("Variable " + t + " is contributed twice.");
      this.resolvableVariables.add(t), this._contributedVariables.set(t, e);
    }
    fsPath(t) {
      return this._labelService ? this._labelService.getUriLabel(t, {
        noPrefix: !0
      }) : t.fsPath;
    }
    async evaluateSingleVariable(t, e, n, i) {
      const {
          name: r,
          arg: s
        } = e,
        o = c => {
          const u = this._context.getFilePath();
          if (u) return AFe(u);
          throw new A$(c, D(12325, null, e.id));
        },
        a = c => {
          const u = o(c);
          if (this._context.getWorkspaceFolderPathForFile) {
            const d = this._context.getWorkspaceFolderPathForFile();
            if (d) return AFe(d);
          }
          throw new A$(c, D(12326, null, e.id, Yu(u)));
        },
        l = c => {
          if (s) {
            const u = this._context.getFolderUri(s);
            if (u) return u;
            throw new A$(c, D(12327, null, c, s));
          }
          if (n) return n;
          throw this._context.getWorkspaceFolderCount() > 1 ? new A$(c, D(12328, null, c)) : new A$(c, D(12329, null, c));
        };
      switch (r) {
        case "env":
          if (s) {
            if (t.env) {
              const c = t.env[La ? s.toLowerCase() : s];
              if (Zo(c)) return c;
            }
            return "";
          }
          throw new A$(Vx.Env, D(12330, null, e.id));
        case "config":
          if (s) {
            const c = this._context.getConfigurationValue(n, s);
            if (G0(c)) throw new A$(Vx.Config, D(12331, null, e.id, s));
            if (Sg(c)) throw new A$(Vx.Config, D(12332, null, e.id, s));
            return c;
          }
          throw new A$(Vx.Config, D(12333, null, e.id));
        case "command":
          return this.resolveFromMap(Vx.Command, e.id, s, i, "command");
        case "input":
          return this.resolveFromMap(Vx.Input, e.id, s, i, "input");
        case "extensionInstallFolder":
          if (s) {
            const c = await this._context.getExtension(s);
            if (!c) throw new A$(Vx.ExtensionInstallFolder, D(12334, null, e.id, s));
            return this.fsPath(c.extensionLocation);
          }
          throw new A$(Vx.ExtensionInstallFolder, D(12335, null, e.id));
        default:
          switch (r) {
            case "workspaceRoot":
            case "workspaceFolder":
              {
                const c = l(Vx.WorkspaceFolder);
                return c ? AFe(this.fsPath(c)) : void 0;
              }
            case "cwd":
              {
                if (!n && !s) return Opn();
                const c = l(Vx.Cwd);
                return c ? AFe(this.fsPath(c)) : void 0;
              }
            case "workspaceRootFolderName":
            case "workspaceFolderBasename":
              {
                const c = l(Vx.WorkspaceFolderBasename);
                return c ? AFe(Yu(this.fsPath(c))) : void 0;
              }
            case "userHome":
              if (t.userHome) return t.userHome;
              throw new A$(Vx.UserHome, D(12336, null, e.id));
            case "lineNumber":
              {
                const c = this._context.getLineNumber();
                if (c) return c;
                throw new A$(Vx.LineNumber, D(12337, null, e.id));
              }
            case "columnNumber":
              {
                const c = this._context.getColumnNumber();
                if (c) return c;
                throw new Error(D(12338, null, e.id));
              }
            case "selectedText":
              {
                const c = this._context.getSelectedText();
                if (c) return c;
                throw new A$(Vx.SelectedText, D(12339, null, e.id));
              }
            case "file":
              return o(Vx.File);
            case "fileWorkspaceFolder":
              return a(Vx.FileWorkspaceFolder);
            case "fileWorkspaceFolderBasename":
              return Yu(a(Vx.FileWorkspaceFolderBasename));
            case "relativeFile":
              return n || s ? lAe(this.fsPath(l(Vx.RelativeFile)), o(Vx.RelativeFile)) : o(Vx.RelativeFile);
            case "relativeFileDirname":
              {
                const c = m4(o(Vx.RelativeFileDirname));
                if (n || s) {
                  const u = lAe(this.fsPath(l(Vx.RelativeFileDirname)), c);
                  return u.length === 0 ? "." : u;
                }
                return c;
              }
            case "fileDirname":
              return m4(o(Vx.FileDirname));
            case "fileExtname":
              return ZL(o(Vx.FileExtname));
            case "fileBasename":
              return Yu(o(Vx.FileBasename));
            case "fileBasenameNoExtension":
              {
                const c = Yu(o(Vx.FileBasenameNoExtension));
                return c.slice(0, c.length - ZL(c).length);
              }
            case "fileDirnameBasename":
              return Yu(m4(o(Vx.FileDirnameBasename)));
            case "execPath":
              {
                const c = this._context.getExecPath();
                return c || e.id;
              }
            case "execInstallFolder":
              {
                const c = this._context.getAppRoot();
                return c || e.id;
              }
            case "pathSeparator":
            case "/":
              return yS;
            default:
              try {
                return this.resolveFromMap(Vx.Unknown, e.id, s, i, void 0);
              } catch {
                return e.id;
              }
          }
      }
    }
    resolveFromMap(t, e, n, i, r) {
      if (n && i) {
        const s = r === void 0 ? i[n] : i[r + ":" + n];
        if (typeof s == "string") return s;
        throw new A$(t, D(12340, null, e));
      }
      return e;
    }
  },
  Liy = "configResolveInputLru",
  B7x = 5,
  Oiy = class extends F7x {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super({
        getFolderUri: d => {
          const h = s.getWorkspace().folders.filter(p => p.name === d).pop();
          return h ? h.uri : void 0;
        },
        getWorkspaceFolderCount: () => s.getWorkspace().folders.length,
        getConfigurationValue: (d, h) => i.getValue(h, d ? {
          resource: d
        } : {}),
        getAppRoot: () => t.getAppRoot(),
        getExecPath: () => t.getExecPath(),
        getFilePath: () => {
          const d = $m.getOriginalUri(n.activeEditor, {
            supportSideBySide: Mm.PRIMARY,
            filterByScheme: [Mt.file, Mt.vscodeUserData, this.pathService.defaultUriScheme]
          });
          if (d) return this.labelService.getUriLabel(d, {
            noPrefix: !0
          });
        },
        getWorkspaceFolderPathForFile: () => {
          const d = $m.getOriginalUri(n.activeEditor, {
            supportSideBySide: Mm.PRIMARY,
            filterByScheme: [Mt.file, Mt.vscodeUserData, this.pathService.defaultUriScheme]
          });
          if (!d) return;
          const h = s.getWorkspaceFolder(d);
          if (h) return this.labelService.getUriLabel(h.uri, {
            noPrefix: !0
          });
        },
        getSelectedText: () => {
          const d = n.activeTextEditorControl;
          let h = null;
          if (Z1(d)) h = d;else if (Gj(d)) {
            const g = d.getOriginalEditor(),
              _ = d.getModifiedEditor();
            h = g.hasWidgetFocus() ? g : _;
          }
          const p = h?.getModel(),
            f = h?.getSelection();
          if (p && f) return p.getValueInRange(f);
        },
        getLineNumber: () => {
          const d = n.activeTextEditorControl;
          if (Z1(d)) {
            const h = d.getSelection();
            if (h) {
              const p = h.positionLineNumber;
              return String(p);
            }
          }
        },
        getColumnNumber: () => {
          const d = n.activeTextEditorControl;
          if (Z1(d)) {
            const h = d.getSelection();
            if (h) {
              const p = h.positionColumn;
              return String(p);
            }
          }
        },
        getExtension: d => c.getExtension(d)
      }, a, l.userHome().then(d => d.path), e), this.configurationService = i, this.commandService = r, this.workspaceContextService = s, this.quickInputService = o, this.labelService = a, this.pathService = l, this.storageService = u, this.userInputAccessQueue = new Rke(), this.resolvableVariables.add("command"), this.resolvableVariables.add("input");
    }
    async resolveWithInteractionReplace(t, e, n, i, r) {
      e = await this.resolveAsync(t, e);
      const s = dMe.parse(e);
      return await this.resolveWithInteraction(t, s, n, i, r), s.toObject();
    }
    async resolveWithInteraction(t, e, n, i, r) {
      const s = dMe.parse(e);
      for (const o of s.unresolved()) {
        let a;
        if (o.name === "command") {
          const l = (i ? i[o.arg] : void 0) || o.arg,
            c = await this.commandService.executeCommand(l, s.toObject());
          if (!G0(c)) {
            if (typeof c != "string") throw new A$(Vx.Command, D(12301, null, l));
            a = {
              value: c
            };
          }
        } else if (o.name === "input") a = await this.showUserInput(n, o.arg, await this.resolveInputs(t, n, r), i);else if (this._contributedVariables.has(o.inner)) a = {
          value: await this._contributedVariables.get(o.inner)()
        };else continue;
        if (a === void 0) return;
        s.resolve(o, a);
      }
      return new Map(ip.map(s.resolved(), ([o, a]) => [o.inner, a.value]));
    }
    async resolveInputs(t, e, n) {
      if (this.workspaceContextService.getWorkbenchState() === 1 || !e) return;
      let i;
      const r = t ? {
          resource: t.uri
        } : {},
        s = this.configurationService.inspect(e, r);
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
      return i ??= this.configurationService.getValue(e, r)?.inputs, i;
    }
    readInputLru() {
      const t = this.storageService.get(Liy, 1),
        e = new Mv(B7x);
      try {
        t && e.fromJSON(JSON.parse(t));
      } catch {}
      return e;
    }
    storeInputLru(t) {
      this.storageService.store(Liy, JSON.stringify(t.toJSON()), 1, 1);
    }
    async showUserInput(t, e, n, i) {
      if (!n) throw new A$(Vx.Input, D(12302, null, e, "inputs"));
      const r = n.filter(s => s.id === e).pop();
      if (r) {
        const s = c => {
            throw new A$(Vx.Input, D(12303, null, e, r.type, c));
          },
          o = this.readInputLru(),
          a = `${t}.${e}`,
          l = o.get(a);
        switch (r.type) {
          case "promptString":
            {
              Zo(r.description) || s("description");
              const c = {
                prompt: r.description,
                ignoreFocusLost: !0,
                value: i?.[`input:${e}`] ?? l ?? r.default
              };
              return r.password && (c.password = r.password), this.userInputAccessQueue.queue(() => this.quickInputService.input(c)).then(u => (typeof u == "string" && this.storeInputLru(o.set(a, u)), u !== void 0 ? {
                value: u,
                input: r
              } : void 0));
            }
          case "pickString":
            {
              if (Zo(r.description) || s("description"), Array.isArray(r.options)) for (const d of r.options) !Zo(d) && !Zo(d.value) && s("value");else s("options");
              const c = new Array();
              for (const d of r.options) {
                const h = Zo(d) ? d : d.value,
                  p = Zo(d) ? void 0 : d.label,
                  f = {
                    label: p ? `${p}: ${h}` : h,
                    value: h
                  },
                  g = i?.[`input:${e}`] ?? l ?? r.default;
                h === r.default ? (f.description = D(12304, null), c.unshift(f)) : h === g ? c.unshift(f) : c.push(f);
              }
              const u = {
                placeHolder: r.description,
                matchOnDetail: !0,
                ignoreFocusLost: !0
              };
              return this.userInputAccessQueue.queue(() => this.quickInputService.pick(c, u, void 0)).then(d => {
                if (d) {
                  const h = d.value;
                  return this.storeInputLru(o.set(a, h)), {
                    value: h,
                    input: r
                  };
                }
              });
            }
          case "command":
            return Zo(r.command) || s("command"), this.userInputAccessQueue.queue(() => this.commandService.executeCommand(r.command, r.args)).then(c => {
              if (typeof c == "string" || G0(c)) return {
                value: c,
                input: r
              };
              throw new A$(Vx.Input, D(12305, null, e, r.command));
            });
          default:
            throw new A$(Vx.Input, D(12306, null, e));
        }
      }
      throw new A$(Vx.Input, D(12307, null, e));
    }
  };
Oiy.INPUT_OR_COMMAND_VARIABLES_PATTERN = /\${((input|command):(.*?))}/g, Xf(), pIt(), sh(), id(), er();
var Ihu = class extends Oiy {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super({
      getAppRoot: () => e.appRoot,
      getExecPath: () => e.execPath
    }, a.getShellEnv(), t, n, i, r, s, o, l, c, u);
  }
};
Ihu = Ae([F(0, mr), F(1, wb), F(2, fi), F(3, sr), F(4, kr), F(5, Pl), F(6, Kp), F(7, Tlt), F(8, yd), F(9, nd), F(10, yi)], Ihu), Cn(rme, Ihu, 1), E(), Cy(), Ri(), Vi(), ur(), E(), qn(), gD(), Ns(), qt(), Ve(), Cy(), ur(), Vi(), ED();