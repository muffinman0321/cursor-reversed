E(), Un(), pIt();
var C8x = class {
  getShellEnv() {
    return YF.shellEnv();
  }
};
Cn(Tlt, C8x, 1), E(), Lt(), rb(), Sn(), jp(), au(), Gs(), er(), Un(), kc(), Yi(), E(), kt();
var ery = Qn("checksumService");
Xi(), fs(), hb(), g$();
var nry = class ybu {
  constructor(e) {
    this.storageService = e, this.value = this._read();
  }
  _read() {
    const e = this.storageService.get(ybu.KEY, -1);
    if (!e) return null;
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  get() {
    return this.value;
  }
  set(e) {
    this.value = e, this.storageService.store(ybu.KEY, JSON.stringify(this.value), -1, 1);
  }
};
nry.KEY = "integrityService";
var T8x = nry,
  Yer = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this.notificationService = t, this.lifecycleService = n, this.openerService = i, this.productService = r, this.checksumService = s, this.logService = o, this.updateService = a, this.fileService = l, this.environmentService = c, this.storage = new T8x(e), this.isPurePromise = this._isPure(), this._computeBarrier = this._compute();
    }
    isPure() {
      return this.isPurePromise;
    }
    async _compute() {
      const {
        isPure: t
      } = await this.isPure();
      if (t || (await this._isExplainedByPendingUpdate())) return;
      this.logService.warn(`

----------------------------------------------
***	Installation has been modified on disk ***
----------------------------------------------

`);
      const e = this.storage.get();
      e?.dontShowPrompt && e.commit === this.productService.commit || this._showNotification();
    }
    async _isExplainedByPendingUpdate() {
      const t = this.updateService.state,
        e = t.type === "downloaded" || t.type === "updating" || t.type === "ready" ? t.update.productVersion || t.update.version : void 0;
      if (!e) return !1;
      const n = await this._readOnDiskProductVersion();
      return n !== e ? (this.logService.warn(`IntegrityService: on-disk mismatch with a pending update, but on-disk version (${n}) does not match the staged update (${e}); treating as corruption`), !1) : (this.logService.info(`IntegrityService: on-disk mismatch explained by staged update ${e} (restart pending); suppressing corruption prompt`), !0);
    }
    async _readOnDiskProductVersion() {
      try {
        const t = st.joinPath(st.file(this.environmentService.appRoot), "product.json"),
          e = await this.fileService.readFile(t),
          n = JSON.parse(e.value.toString());
        return typeof n?.version == "string" ? n.version : void 0;
      } catch (t) {
        this.logService.warn("IntegrityService: failed to read on-disk product.json while checking for a pending update", t);
        return;
      }
    }
    async _isPure() {
      const t = this.productService.checksums || {};
      await this.lifecycleService.when(4);
      const e = await Promise.all(Object.keys(t).map(i => this._resolve(i, t[i])));
      let n = !0;
      for (let i = 0, r = e.length; i < r; i++) if (!e[i].isPure) {
        n = !1;
        break;
      }
      return {
        isPure: n,
        proof: e
      };
    }
    async _resolve(t, e) {
      const n = Gp.asFileUri(t);
      try {
        const i = await this.checksumService.checksum(n);
        return Yer._createChecksumPair(n, i, e);
      } catch {
        return Yer._createChecksumPair(n, "", e);
      }
    }
    static _createChecksumPair(t, e, n) {
      return {
        uri: t,
        actual: e,
        expected: n,
        isPure: e === n
      };
    }
    _showNotification() {
      const t = this.productService.checksumFailMoreInfoUrl,
        e = D(12848, null, this.productService.nameShort);
      t ? this.notificationService.prompt(Wa.Warning, e, [{
        label: D(12849, null),
        run: () => this.openerService.open(st.parse(t))
      }, {
        label: D(12850, null),
        isSecondary: !0,
        run: () => this.storage.set({
          dontShowPrompt: !0,
          commit: this.productService.commit
        })
      }], {
        sticky: !0,
        priority: $S.URGENT
      }) : this.notificationService.notify({
        severity: Wa.Warning,
        message: e,
        sticky: !0,
        priority: $S.URGENT
      });
    }
  };
Yer = Ae([F(0, $r), F(1, yi), F(2, Cp), F(3, oc), F(4, _c), F(5, ery), F(6, Ni), F(7, pL), F(8, Vr), F(9, Mke)], Yer), Cn(G9b, Yer, 1), E(), Lt(), Sn(), Un(), oye(), fs(), Xi(), sa(), jp(), E(), Lt(), oye(), ZI(), G4(), jp(), _d(), wr(), Ri(), fs(), E(), Ve(), fo(), Xn(), za();
var iry = class Pgy extends at {
  constructor(e, n, i, r, s, o, a, l, c) {
    super(), this.workingCopyBackupService = e, this.workingCopyService = n, this.logService = i, this.lifecycleService = r, this.filesConfigurationService = s, this.workingCopyEditorService = o, this.editorService = a, this.editorGroupService = l, this.fileService = c, this.mapWorkingCopyToContentVersion = new Map(), this.pendingBackupOperations = new Map(), this.suspended = !1, this.unrestoredBackups = new Set(), this._isReady = !1, this.whenReady = this.resolveBackupsToRestore();
    for (const u of this.workingCopyService.modifiedWorkingCopies) this.onDidRegister(u);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.workingCopyService.onDidRegister(e => this.onDidRegister(e))), this._register(this.workingCopyService.onDidUnregister(e => this.onDidUnregister(e))), this._register(this.workingCopyService.onDidChangeDirty(e => this.onDidChangeDirty(e))), this._register(this.workingCopyService.onDidChangeContent(e => this.onDidChangeContent(e))), this._register(this.lifecycleService.onBeforeShutdown(e => e.finalVeto(() => this.onFinalBeforeShutdown(e.reason), "veto.backups"))), this._register(this.lifecycleService.onWillShutdown(() => this.onWillShutdown())), this._register(this.workingCopyEditorService.onDidRegisterHandler(e => this.restoreBackups(e)));
  }
  onWillShutdown() {
    this.cancelBackupOperations(), this.suspendBackupOperations();
  }
  onDidRegister(e) {
    if (this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring register event", e.resource.toString(), e.typeId);
      return;
    }
    e.isModified() && this.scheduleBackup(e);
  }
  onDidUnregister(e) {
    if (this.mapWorkingCopyToContentVersion.delete(e), this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring unregister event", e.resource.toString(), e.typeId);
      return;
    }
    this.discardBackup(e);
  }
  onDidChangeDirty(e) {
    if (this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring dirty change event", e.resource.toString(), e.typeId);
      return;
    }
    e.isDirty() ? this.scheduleBackup(e) : this.discardBackup(e);
  }
  onDidChangeContent(e) {
    const n = this.getContentVersion(e);
    if (this.mapWorkingCopyToContentVersion.set(e, n + 1), this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring content change event", e.resource.toString(), e.typeId);
      return;
    }
    e.isModified() && this.scheduleBackup(e);
  }
  scheduleBackup(e) {
    this.cancelBackupOperation(e), this.logService.trace("[backup tracker] scheduling backup", e.resource.toString(), e.typeId);
    const n = {
        resource: e.resource,
        typeId: e.typeId
      },
      i = new Al(),
      r = setTimeout(async () => {
        if (!i.token.isCancellationRequested) {
          if (e.isModified()) {
            this.logService.trace("[backup tracker] creating backup", e.resource.toString(), e.typeId);
            try {
              const s = await e.backup(i.token);
              if (i.token.isCancellationRequested) return;
              e.isModified() && (this.logService.trace("[backup tracker] storing backup", e.resource.toString(), e.typeId), await this.workingCopyBackupService.backup(e, s.content, this.getContentVersion(e), s.meta, i.token));
            } catch (s) {
              this.logService.error(s);
            }
          }
          i.token.isCancellationRequested || this.doClearPendingBackupOperation(n);
        }
      }, this.getBackupScheduleDelay(e));
    this.pendingBackupOperations.set(n, {
      cancel: () => {
        this.logService.trace("[backup tracker] clearing pending backup creation", e.resource.toString(), e.typeId), i.cancel();
      },
      disposable: On(() => {
        i.dispose(), clearTimeout(r);
      })
    });
  }
  getBackupScheduleDelay(e) {
    if (typeof e.backupDelay == "number") return e.backupDelay;
    let n;
    return e.capabilities & 2 ? n = "default" : n = this.filesConfigurationService.hasShortAutoSaveDelay(e.resource) ? "delayed" : "default", Pgy.DEFAULT_BACKUP_SCHEDULE_DELAYS[n];
  }
  getContentVersion(e) {
    return this.mapWorkingCopyToContentVersion.get(e) || 0;
  }
  discardBackup(e) {
    this.cancelBackupOperation(e);
    const n = {
        resource: e.resource,
        typeId: e.typeId
      },
      i = new Al();
    this.doDiscardBackup(n, i), this.pendingBackupOperations.set(n, {
      cancel: () => {
        this.logService.trace("[backup tracker] clearing pending backup discard", e.resource.toString(), e.typeId), i.cancel();
      },
      disposable: i
    });
  }
  async doDiscardBackup(e, n) {
    this.logService.trace("[backup tracker] discarding backup", e.resource.toString(), e.typeId);
    try {
      await this.workingCopyBackupService.discardBackup(e, n.token);
    } catch (i) {
      this.logService.error(i);
    }
    n.token.isCancellationRequested || this.doClearPendingBackupOperation(e);
  }
  cancelBackupOperation(e) {
    let n;
    for (const [i] of this.pendingBackupOperations) if (i.resource.toString() === e.resource.toString() && i.typeId === e.typeId) {
      n = i;
      break;
    }
    n && this.doClearPendingBackupOperation(n, {
      cancel: !0
    });
  }
  doClearPendingBackupOperation(e, n) {
    const i = this.pendingBackupOperations.get(e);
    i && (n?.cancel && i.cancel(), i.disposable.dispose(), this.pendingBackupOperations.delete(e));
  }
  cancelBackupOperations() {
    for (const [, e] of this.pendingBackupOperations) e.cancel(), e.disposable.dispose();
    this.pendingBackupOperations.clear();
  }
  suspendBackupOperations() {
    return this.suspended = !0, {
      resume: () => this.suspended = !1
    };
  }
  get isReady() {
    return this._isReady;
  }
  async resolveBackupsToRestore() {
    await this.lifecycleService.when(3);
    for (const e of await this.workingCopyBackupService.getBackups()) this.unrestoredBackups.add(e);
    this._isReady = !0;
  }
  async restoreBackups(e) {
    await this.whenReady;
    const n = new Set(),
      i = new Set(),
      r = new Set();
    for (const s of this.unrestoredBackups) {
      if (!(await e.handles(s))) continue;
      const a = await this.workingCopyBackupService.resolve(s);
      if (a?.value && this.fileService.hasProvider(s.resource)) {
        const c = await mCb(this.fileService, s.resource, await aW(a.value));
        if (c === 0) {
          this.logService.trace("[backup tracker] discarding stale backup", s.resource.toString(), s.typeId), await this.workingCopyBackupService.discardBackup(s), r.add(s);
          continue;
        }
        if (c === 2) {
          this.logService.trace("[backup tracker] skipping restore of backup with unreadable target", s.resource.toString(), s.typeId);
          continue;
        }
      }
      let l = !1;
      for (const {
        editor: c
      } of this.editorService.getEditors(0)) e.isOpen(s, c) && (n.add(c), l = !0);
      l || i.add(await e.createEditor(s)), r.add(s);
    }
    if (i.size > 0) {
      await this.editorGroupService.activeGroup.openEditors([...i].map(s => ({
        editor: s,
        options: {
          pinned: !0,
          preserveFocus: !0,
          inactive: !0
        }
      })));
      for (const s of i) n.add(s);
    }
    await x_.settled([...n].map(async s => {
      if (!this.editorService.isVisible(s)) return s.resolve();
    }));
    for (const s of r) this.unrestoredBackups.delete(s);
  }
};
iry.DEFAULT_BACKUP_SCHEDULE_DELAYS = {
  default: 1e3,
  delayed: 2e3
};
var E8x = iry;
Xi(), $o(), hb(), fo(), sb(), Xn(), Nd();
var Xer = class extends E8x {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(t, n, l, i, e, d, h, p, f), this.fileDialogService = r, this.dialogService = s, this.contextService = o, this.nativeHostService = a, this.environmentService = c, this.progressService = u;
  }
  async onFinalBeforeShutdown(t) {
    this.cancelBackupOperations();
    const {
      resume: e
    } = this.suspendBackupOperations();
    try {
      const n = this.workingCopyService.modifiedWorkingCopies;
      return n.length ? await this.onBeforeShutdownWithModified(t, n) : await this.onBeforeShutdownWithoutModified();
    } finally {
      e();
    }
  }
  async onBeforeShutdownWithModified(t, e) {
    const n = e.filter(i => !(i.capabilities & 2) && this.filesConfigurationService.getAutoSaveMode(i.resource).mode !== 0);
    if (n.length > 0) {
      try {
        await this.doSaveAllBeforeShutdown(n, 2);
      } catch (r) {
        this.logService.error(`[backup tracker] error saving modified working copies: ${r}`);
      }
      const i = this.workingCopyService.modifiedWorkingCopies;
      return i.length ? this.handleModifiedBeforeShutdown(i, t) : this.noVeto([...e]);
    }
    return this.handleModifiedBeforeShutdown(e, t);
  }
  async handleModifiedBeforeShutdown(t, e) {
    let n = [],
      i;
    const r = await this.shouldBackupBeforeShutdown(e, t);
    if (r.length > 0) try {
      const o = await this.backupBeforeShutdown(r);
      if (n = o.backups, i = o.error, n.length === t.length) return !1;
    } catch (o) {
      i = o;
    }
    const s = t.filter(o => !n.includes(o));
    if (i) return this.environmentService.isExtensionDevelopment ? (this.logService.error(`[backup tracker] error creating backups: ${i}`), !1) : this.showErrorDialog(D(13499, null), s, i, e);
    try {
      return await this.confirmBeforeShutdown(s);
    } catch (o) {
      return this.environmentService.isExtensionDevelopment ? (this.logService.error(`[backup tracker] error saving or reverting modified working copies: ${o}`), !1) : this.showErrorDialog(D(13500, null), s, o, e);
    }
  }
  async shouldBackupBeforeShutdown(t, e) {
    if (!this.filesConfigurationService.isHotExitEnabled) return [];
    if (this.environmentService.isExtensionDevelopment) return e;
    switch (t) {
      case 1:
        return this.contextService.getWorkbenchState() !== 1 && this.filesConfigurationService.hotExitConfiguration === bY.ON_EXIT_AND_WINDOW_CLOSE ? e : vr || (await this.nativeHostService.getWindowCount()) > 1 ? this.contextService.getWorkbenchState() !== 1 ? e.filter(n => n.capabilities & 4) : [] : e;
      case 2:
        return e;
      case 3:
        return e;
      case 4:
        return this.contextService.getWorkbenchState() !== 1 ? this.filesConfigurationService.hotExitConfiguration === bY.ON_EXIT_AND_WINDOW_CLOSE ? e : e.filter(n => n.capabilities & 4) : [];
    }
  }
  async showErrorDialog(t, e, n, i) {
    this.logService.error(`[backup tracker] ${t}: ${n}`);
    const r = e.filter(l => l.isModified()),
      s = D(13501, null),
      o = r.length ? `${oat(r.map(l => l.name))}
${s}` : s,
      {
        result: a
      } = await this.dialogService.prompt({
        type: "error",
        message: t,
        detail: o,
        buttons: [{
          label: D(13502, null),
          run: () => !0
        }, {
          label: this.toForceShutdownLabel(i),
          run: () => !1
        }]
      });
    return a ?? !0;
  }
  toForceShutdownLabel(t) {
    switch (t) {
      case 1:
      case 4:
        return D(13503, null);
      case 2:
        return D(13504, null);
      case 3:
        return D(13505, null);
    }
  }
  async backupBeforeShutdown(t) {
    const e = [];
    let n;
    return await this.withProgressAndCancellation(async i => {
      try {
        await x_.settled(t.map(async r => {
          const s = this.getContentVersion(r);
          if (this.workingCopyBackupService.hasBackupSync(r, s)) e.push(r);else {
            const o = await r.backup(i);
            if (i.isCancellationRequested || (await this.workingCopyBackupService.backup(r, o.content, s, o.meta, i), i.isCancellationRequested)) return;
            e.push(r);
          }
        }));
      } catch (r) {
        n = r;
      }
    }, D(13506, null), D(13507, null)), {
      backups: e,
      error: n
    };
  }
  async confirmBeforeShutdown(t) {
    const e = await this.fileDialogService.showSaveConfirm(t.map(n => n.name));
    if (e === 0) {
      const n = this.workingCopyService.modifiedCount;
      try {
        await this.doSaveAllBeforeShutdown(t, 1);
      } catch (r) {
        this.logService.error(`[backup tracker] error saving modified working copies: ${r}`);
      }
      return n - this.workingCopyService.modifiedCount < t.length ? !0 : this.noVeto(t);
    } else if (e === 1) {
      try {
        await this.doRevertAllBeforeShutdown(t);
      } catch (n) {
        this.logService.error(`[backup tracker] error reverting modified working copies: ${n}`);
      }
      return this.noVeto(t);
    }
    return !0;
  }
  doSaveAllBeforeShutdown(t, e) {
    return this.withProgressAndCancellation(async () => {
      const n = {
        skipSaveParticipants: !0,
        reason: e
      };
      let i;
      t.length === this.workingCopyService.modifiedCount && (i = (await this.editorService.saveAll({
        includeUntitled: {
          includeScratchpad: !0
        },
        ...n
      })).success), i !== !1 && (await x_.settled(t.map(r => r.isModified() ? r.save(n) : Promise.resolve(!0))));
    }, D(13508, null), void 0, t.some(n => n.capabilities & 2 || n.capabilities & 4) ? 10 : 20);
  }
  doRevertAllBeforeShutdown(t) {
    return this.withProgressAndCancellation(async () => {
      const e = {
        soft: !0
      };
      t.length === this.workingCopyService.modifiedCount && (await this.editorService.revertAll(e)), await x_.settled(t.map(n => n.isModified() ? n.revert(e) : Promise.resolve()));
    }, D(13509, null));
  }
  onBeforeShutdownWithoutModified() {
    return this.noVeto({
      except: this.contextService.getWorkbenchState() === 1 ? [] : Array.from(this.unrestoredBackups)
    });
  }
  async noVeto(t) {
    return await this.discardBackupsBeforeShutdown(t), !1;
  }
  async discardBackupsBeforeShutdown(t) {
    this.isReady && (await this.withProgressAndCancellation(async () => {
      try {
        Array.isArray(t) ? await x_.settled(t.map(e => this.workingCopyBackupService.discardBackup(e))) : await this.workingCopyBackupService.discardBackups(t);
      } catch (e) {
        this.logService.error(`[backup tracker] error discarding backups: ${e}`);
      }
    }, D(13510, null)));
  }
  withProgressAndCancellation(t, e, n, i = 20) {
    const r = new Al();
    return this.progressService.withProgress({
      location: i,
      cancellable: !0,
      delay: 800,
      title: e,
      detail: n
    }, () => QE(t(r.token), r.token), () => r.dispose(!0));
  }
};
Xer.ID = "workbench.contrib.nativeWorkingCopyBackupTracker", Xer = Ae([F(0, mme), F(1, gT), F(2, i5), F(3, Cp), F(4, Zy), F(5, ud), F(6, kr), F(7, Ah), F(8, Ni), F(9, oy), F(10, HS), F(11, Hpt), F(12, mr), F(13, wa), F(14, Vr)], Xer);
var npu = class extends Gio {
  constructor(t, e, n, i) {
    super(t.backupPath ? st.file(t.backupPath).with({
      scheme: t.userRoamingDataHome.scheme
    }) : void 0, e, n), this.lifecycleService = i, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onWillShutdown(t => t.join(this.joinBackups(), {
      id: "join.workingCopyBackups",
      label: D(13498, null)
    })));
  }
};
npu = Ae([F(0, wb), F(1, Vr), F(2, Ni), F(3, Cp)], npu), Cn(mme, npu, 0), Wo(Xer.ID, Xer, Ho.BlockStartup), E(), Ton(ery, "checksum"), E(), E(), kt();
var ipu = Qn("sharedProcessTunnelService"),
  I8x = "sharedProcessTunnel";
Ton(ipu, I8x), E(), jD(), Un(), $Rt();
var rpu = class {
  constructor(t) {
    this.remoteService = EP.toService(t.getChannel(qIv));
  }
  completeRequest(t) {
    return this.remoteService.completeRequest(t);
  }
};
rpu = Ae([F(0, XF)], rpu), Cn($ec, rpu, 1), E(), Xi(), ao(), Un(), PO(), Ve(), jp(), AM(), kt(), Ri(), ur();
var spu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    super(), this._id = t, this._addressProvider = e, this.tunnelRemoteHost = n, this.tunnelRemotePort = i, this.tunnelLocalPort = r, this.localAddress = s, this._onBeforeDispose = o, this._sharedProcessTunnelService = a, this._remoteAuthorityResolverService = l, this.privacy = xpe.Private, this.protocol = void 0, this._updateAddress(), this._register(this._remoteAuthorityResolverService.onDidChangeConnectionData(() => this._updateAddress()));
  }
  _updateAddress() {
    this._addressProvider.getAddress().then(t => {
      this._sharedProcessTunnelService.setAddress(this._id, t);
    });
  }
  async dispose() {
    this._onBeforeDispose(), super.dispose(), await this._sharedProcessTunnelService.destroyTunnel(this._id);
  }
};
spu = Ae([F(7, ipu), F(8, EF)], spu);
var opu = class extends Krs {
  constructor(t, e, n, i, r, s, o) {
    super(t, o), this._environmentService = e, this._sharedProcessTunnelService = n, this._instantiationService = i, this._nativeWorkbenchEnvironmentService = s, this._activeSharedProcessTunnels = new Set(), this._register(r.onDidShutdown(() => {
      this._activeSharedProcessTunnels.forEach(a => {
        this._sharedProcessTunnelService.destroyTunnel(a);
      });
    }));
  }
  isPortPrivileged(t) {
    return INk(t, this.defaultTunnelHost, Hf, this._nativeWorkbenchEnvironmentService.os.release);
  }
  retainOrCreateTunnel(t, e, n, i, r, s, o, a) {
    const l = this.getTunnelFromMap(e, n);
    if (l) return ++l.refcount, l.value;
    if (TNk(t)) return this.createWithProvider(t, e, n, r, s, o, a);
    {
      this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel without provider ${e}:${n} on local port ${r}.`);
      const c = this._createSharedProcessTunnel(t, e, n, i, r, s);
      return this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created without provider."), this.addTunnelToMap(e, n, c), c;
    }
  }
  async _createSharedProcessTunnel(t, e, n, i, r, s) {
    const {
      id: o
    } = await this._sharedProcessTunnelService.createTunnel();
    this._activeSharedProcessTunnels.add(o);
    const a = this._environmentService.remoteAuthority,
      l = await this._sharedProcessTunnelService.startTunnel(a, o, e, n, i, r, s);
    return this._instantiationService.createInstance(spu, o, t, e, n, l.tunnelLocalPort, l.localAddress, () => {
      this._activeSharedProcessTunnels.delete(o);
    });
  }
  canTunnel(t) {
    return super.canTunnel(t) && !!this._environmentService.remoteAuthority;
  }
};
opu = Ae([F(0, Ni), F(1, cs), F(2, ipu), F(3, _n), F(4, Cp), F(5, wb), F(6, fi)], opu), Cn(e5, opu, 1), E(), Ton($Tb, "diagnostics"), E(), Un();
var apu = class {
  constructor(t) {
    this.mainProcessService = t, this.channel = this.mainProcessService.getChannel("processSampler");
  }
  isAvailable() {
    return this.channel.call("isAvailable");
  }
  captureProcessSample(t, e, n, i) {
    return this.channel.call("captureProcessSample", [t, e, n, i]);
  }
};
apu = Ae([F(0, XF)], apu), Cn(FJb, apu, 1), E(), Ton(Bno, "v8InspectProfiling"), E(), zv(), Ton(hdh, "customEndpointTelemetry"), E(), E(), kt();
var x8x = Qn("continuousProfilingMainService"),
  Qer = Qn("continuousProfilingService");
f9(x8x, "continuousProfiling"), E(), lqs(), f9(tqi, "pathInspection"), E(), c1l(), f9(Ips, "fileAppend"), E(), f9(_zc, "worktreeCleanupMainService"), E(), f9(LMb, "localScheduledTasksMainService"), E(), f9(LAb, "localSubscriptionMailboxMainService"), E(), sVt(), E();
var A8x = class {
  constructor(t) {
    this.channel = t;
  }
  isSupported() {
    return !0;
  }
  hasPermission() {
    return !0;
  }
  requestPermission() {
    return this.channel.call("requestPermission");
  }
  showNotification(t) {
    return this.channel.call("showNotification", t);
  }
  setBadgeCount(t) {
    return this.channel.call("setBadgeCount", t);
  }
  closeNotification(t) {
    return this.channel.call("closeNotification", t);
  }
};
f9(jTt, "systemNotification", {
  channelClientCtor: A8x
}), E(), Lt(), JR(), Yi(), Sn(), fs(), Un(), qx(), Ri(), Xf();
var lpu = class {
  constructor(t, e, n, i, r) {
    this.nativeHostService = t, this.fileService = e, this.environmentService = n, this.workspaceTrustRequestService = i, this.labelService = r;
  }
  isSupported(t) {
    return t.scheme === Mt.file;
  }
  async writeFileElevated(t, e, n) {
    if (!(await this.workspaceTrustRequestService.requestWorkspaceTrust({
      message: La ? D(12823, null, this.labelService.getUriLabel(t)) : D(12824, null, this.labelService.getUriLabel(t))
    }))) throw new Error(D(12825, null));
    const r = st.file(LMo(this.environmentService.userDataPath, "code-elevated"));
    try {
      await this.fileService.writeFile(r, e, n), await this.nativeHostService.writeElevated(r, t, n);
    } finally {
      await this.fileService.del(r);
    }
    return this.fileService.resolve(t, {
      resolveMetadata: !0
    });
  }
};
lpu = Ae([F(0, Ah), F(1, Vr), F(2, wb), F(3, zCe), F(4, Kp)], lpu), Cn(Ejn, lpu, 1), E(), Ep(), fs(), Un(), Xi(), zp(), rp(), $o(), id(), oN(), E(), ho(), Xn(), fo(), bi(), Ve(), hu(), Yi(), GN(), Eo(), Ep(), fs(), Xi(), zp(), cd(), $o(), id(), oN(), E();
var cpu;
function upu(t) {
  cpu = t;
}
function R8x() {
  return cpu !== void 0;
}
function P8x(t) {
  cpu?.(t);
}