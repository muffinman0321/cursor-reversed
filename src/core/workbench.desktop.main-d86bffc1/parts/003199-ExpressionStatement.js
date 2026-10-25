_Ba = re([C(0, yd), C(1, yv), C(2, Ed), C(3, ei), C(4, Ua), C(5, GM), C(6, UC), C(7, hn), C(8, Cm), C(9, Vc), C(10, Ko), C(11, _n)], _Ba), un(k2e, _Ba, 1);
var gWm = "perf/lastRunningCommit",
  yti = void 0;
function zew(e, t, n) {
  return typeof yti != "boolean" && (!n.window.isCodeCaching || !e.commit ? yti = !1 : t.get(gWm, -1) === e.commit ? yti = !0 : (t.store(gWm, e.commit, -1, 1), yti = !1)), yti;
}
I(), Mn(), OTt();
var Kew = class {
  getShellEnv() {
    return X2.shellEnv();
  }
};
un(rrt, Kew, 1), I(), ut(), Zp(), Qt(), Nd(), Xa(), tr(), Vn(), Mn(), lo(), hi(), I(), nt();
var fWm = vn("checksumService");
Xn(), Wi(), tf(), l4();
var vWm = class F7a {
  constructor(t) {
    this.storageService = t, this.value = this._read();
  }
  _read() {
    const t = this.storageService.get(F7a.KEY, -1);
    if (!t) return null;
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  }
  get() {
    return this.value;
  }
  set(t) {
    this.value = t, this.storageService.store(F7a.KEY, JSON.stringify(this.value), -1, 1);
  }
};
vWm.KEY = "integrityService";
var Yew = vWm,
  Sti = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.notificationService = e, this.lifecycleService = n, this.openerService = i, this.productService = r, this.checksumService = s, this.logService = o, this.updateService = a, this.fileService = c, this.environmentService = l, this.storage = new Yew(t), this.isPurePromise = this._isPure(), this._computeBarrier = this._compute();
    }
    isPure() {
      return this.isPurePromise;
    }
    async _compute() {
      const {
        isPure: e
      } = await this.isPure();
      if (e || (await this._isExplainedByPendingUpdate())) return;
      this.logService.warn(`

----------------------------------------------
***	Installation has been modified on disk ***
----------------------------------------------

`);
      const t = this.storage.get();
      t?.dontShowPrompt && t.commit === this.productService.commit || this._showNotification();
    }
    async _isExplainedByPendingUpdate() {
      const e = this.updateService.state,
        t = e.type === "downloaded" || e.type === "updating" || e.type === "ready" ? e.update.productVersion || e.update.version : void 0;
      if (!t) return !1;
      const n = await this._readOnDiskProductVersion();
      return n !== t ? (this.logService.warn(`IntegrityService: on-disk mismatch with a pending update, but on-disk version (${n}) does not match the staged update (${t}); treating as corruption`), !1) : (this.logService.info(`IntegrityService: on-disk mismatch explained by staged update ${t} (restart pending); suppressing corruption prompt`), !0);
    }
    async _readOnDiskProductVersion() {
      try {
        const e = Ae.joinPath(Ae.file(this.environmentService.appRoot), "product.json"),
          t = await this.fileService.readFile(e),
          n = JSON.parse(t.value.toString());
        return typeof n?.version == "string" ? n.version : void 0;
      } catch (e) {
        this.logService.warn("IntegrityService: failed to read on-disk product.json while checking for a pending update", e);
        return;
      }
    }
    async _isPure() {
      const e = this.productService.checksums || {};
      await this.lifecycleService.when(4);
      const t = await Promise.all(Object.keys(e).map(i => this._resolve(i, e[i])));
      let n = !0;
      for (let i = 0, r = t.length; i < r; i++) if (!t[i].isPure) {
        n = !1;
        break;
      }
      return {
        isPure: n,
        proof: t
      };
    }
    async _resolve(e, t) {
      const n = $d.asFileUri(e);
      try {
        const i = await this.checksumService.checksum(n);
        return Sti._createChecksumPair(n, i, t);
      } catch {
        return Sti._createChecksumPair(n, "", t);
      }
    }
    static _createChecksumPair(e, t, n) {
      return {
        uri: e,
        actual: t,
        expected: n,
        isPure: t === n
      };
    }
    _showNotification() {
      const e = this.productService.checksumFailMoreInfoUrl,
        t = k(12848, null, this.productService.nameShort);
      e ? this.notificationService.prompt(Ws.Warning, t, [{
        label: k(12849, null),
        run: () => this.openerService.open(Ae.parse(e))
      }, {
        label: k(12850, null),
        isSecondary: !0,
        run: () => this.storage.set({
          dontShowPrompt: !0,
          commit: this.productService.commit
        })
      }], {
        sticky: !0,
        priority: Cy.URGENT
      }) : this.notificationService.notify({
        severity: Ws.Warning,
        message: t,
        sticky: !0,
        priority: Cy.URGENT
      });
    }
  };
Sti = re([C(0, pi), C(1, _n), C(2, Ed), C(3, zs), C(4, Ko), C(5, fWm), C(6, Gn), C(7, GM), C(8, Mi), C(9, cse)], Sti), un(_$m, Sti, 1), I(), ut(), Qt(), Mn(), rQ(), Wi(), Xn(), ms(), Nd(), I(), ut(), rQ(), aE(), gL(), Nd(), jc(), di(), qn(), Wi(), I(), we(), Lr(), gn(), Fo();
var _Wm = class Yng extends Ee {
  constructor(t, n, i, r, s, o, a, c, l) {
    super(), this.workingCopyBackupService = t, this.workingCopyService = n, this.logService = i, this.lifecycleService = r, this.filesConfigurationService = s, this.workingCopyEditorService = o, this.editorService = a, this.editorGroupService = c, this.fileService = l, this.mapWorkingCopyToContentVersion = new Map(), this.pendingBackupOperations = new Map(), this.suspended = !1, this.unrestoredBackups = new Set(), this._isReady = !1, this.whenReady = this.resolveBackupsToRestore();
    for (const u of this.workingCopyService.modifiedWorkingCopies) this.onDidRegister(u);
    this.registerListeners();
  }
  registerListeners() {
    this._register(this.workingCopyService.onDidRegister(t => this.onDidRegister(t))), this._register(this.workingCopyService.onDidUnregister(t => this.onDidUnregister(t))), this._register(this.workingCopyService.onDidChangeDirty(t => this.onDidChangeDirty(t))), this._register(this.workingCopyService.onDidChangeContent(t => this.onDidChangeContent(t))), this._register(this.lifecycleService.onBeforeShutdown(t => t.finalVeto(() => this.onFinalBeforeShutdown(t.reason), "veto.backups"))), this._register(this.lifecycleService.onWillShutdown(() => this.onWillShutdown())), this._register(this.workingCopyEditorService.onDidRegisterHandler(t => this.restoreBackups(t)));
  }
  onWillShutdown() {
    this.cancelBackupOperations(), this.suspendBackupOperations();
  }
  onDidRegister(t) {
    if (this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring register event", t.resource.toString(), t.typeId);
      return;
    }
    t.isModified() && this.scheduleBackup(t);
  }
  onDidUnregister(t) {
    if (this.mapWorkingCopyToContentVersion.delete(t), this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring unregister event", t.resource.toString(), t.typeId);
      return;
    }
    this.discardBackup(t);
  }
  onDidChangeDirty(t) {
    if (this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring dirty change event", t.resource.toString(), t.typeId);
      return;
    }
    t.isDirty() ? this.scheduleBackup(t) : this.discardBackup(t);
  }
  onDidChangeContent(t) {
    const n = this.getContentVersion(t);
    if (this.mapWorkingCopyToContentVersion.set(t, n + 1), this.suspended) {
      this.logService.warn("[backup tracker] suspended, ignoring content change event", t.resource.toString(), t.typeId);
      return;
    }
    t.isModified() && this.scheduleBackup(t);
  }
  scheduleBackup(t) {
    this.cancelBackupOperation(t), this.logService.trace("[backup tracker] scheduling backup", t.resource.toString(), t.typeId);
    const n = {
        resource: t.resource,
        typeId: t.typeId
      },
      i = new So(),
      r = setTimeout(async () => {
        if (!i.token.isCancellationRequested) {
          if (t.isModified()) {
            this.logService.trace("[backup tracker] creating backup", t.resource.toString(), t.typeId);
            try {
              const s = await t.backup(i.token);
              if (i.token.isCancellationRequested) return;
              t.isModified() && (this.logService.trace("[backup tracker] storing backup", t.resource.toString(), t.typeId), await this.workingCopyBackupService.backup(t, s.content, this.getContentVersion(t), s.meta, i.token));
            } catch (s) {
              this.logService.error(s);
            }
          }
          i.token.isCancellationRequested || this.doClearPendingBackupOperation(n);
        }
      }, this.getBackupScheduleDelay(t));
    this.pendingBackupOperations.set(n, {
      cancel: () => {
        this.logService.trace("[backup tracker] clearing pending backup creation", t.resource.toString(), t.typeId), i.cancel();
      },
      disposable: en(() => {
        i.dispose(), clearTimeout(r);
      })
    });
  }
  getBackupScheduleDelay(t) {
    if (typeof t.backupDelay == "number") return t.backupDelay;
    let n;
    return t.capabilities & 2 ? n = "default" : n = this.filesConfigurationService.hasShortAutoSaveDelay(t.resource) ? "delayed" : "default", Yng.DEFAULT_BACKUP_SCHEDULE_DELAYS[n];
  }
  getContentVersion(t) {
    return this.mapWorkingCopyToContentVersion.get(t) || 0;
  }
  discardBackup(t) {
    this.cancelBackupOperation(t);
    const n = {
        resource: t.resource,
        typeId: t.typeId
      },
      i = new So();
    this.doDiscardBackup(n, i), this.pendingBackupOperations.set(n, {
      cancel: () => {
        this.logService.trace("[backup tracker] clearing pending backup discard", t.resource.toString(), t.typeId), i.cancel();
      },
      disposable: i
    });
  }
  async doDiscardBackup(t, n) {
    this.logService.trace("[backup tracker] discarding backup", t.resource.toString(), t.typeId);
    try {
      await this.workingCopyBackupService.discardBackup(t, n.token);
    } catch (i) {
      this.logService.error(i);
    }
    n.token.isCancellationRequested || this.doClearPendingBackupOperation(t);
  }
  cancelBackupOperation(t) {
    let n;
    for (const [i] of this.pendingBackupOperations) if (i.resource.toString() === t.resource.toString() && i.typeId === t.typeId) {
      n = i;
      break;
    }
    n && this.doClearPendingBackupOperation(n, {
      cancel: !0
    });
  }
  doClearPendingBackupOperation(t, n) {
    const i = this.pendingBackupOperations.get(t);
    i && (n?.cancel && i.cancel(), i.disposable.dispose(), this.pendingBackupOperations.delete(t));
  }
  cancelBackupOperations() {
    for (const [, t] of this.pendingBackupOperations) t.cancel(), t.disposable.dispose();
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
    for (const t of await this.workingCopyBackupService.getBackups()) this.unrestoredBackups.add(t);
    this._isReady = !0;
  }
  async restoreBackups(t) {
    await this.whenReady;
    const n = new Set(),
      i = new Set(),
      r = new Set();
    for (const s of this.unrestoredBackups) {
      if (!(await t.handles(s))) continue;
      const a = await this.workingCopyBackupService.resolve(s);
      if (a?.value && this.fileService.hasProvider(s.resource)) {
        const l = await qfm(this.fileService, s.resource, await b6(a.value));
        if (l === 0) {
          this.logService.trace("[backup tracker] discarding stale backup", s.resource.toString(), s.typeId), await this.workingCopyBackupService.discardBackup(s), r.add(s);
          continue;
        }
        if (l === 2) {
          this.logService.trace("[backup tracker] skipping restore of backup with unreadable target", s.resource.toString(), s.typeId);
          continue;
        }
      }
      let c = !1;
      for (const {
        editor: l
      } of this.editorService.getEditors(0)) t.isOpen(s, l) && (n.add(l), c = !0);
      c || i.add(await t.createEditor(s)), r.add(s);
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
    await Lm.settled([...n].map(async s => {
      if (!this.editorService.isVisible(s)) return s.resolve();
    }));
    for (const s of r) this.unrestoredBackups.delete(s);
  }
};
_Wm.DEFAULT_BACKUP_SCHEDULE_DELAYS = {
  default: 1e3,
  delayed: 2e3
};
var Xew = _Wm;
Xn(), $i(), tf(), Lr(), bp(), gn(), Gc();
var kti = class extends Xew {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(e, n, c, i, t, h, p, g, f), this.fileDialogService = r, this.dialogService = s, this.contextService = o, this.nativeHostService = a, this.environmentService = l, this.progressService = u;
  }
  async onFinalBeforeShutdown(e) {
    this.cancelBackupOperations();
    const {
      resume: t
    } = this.suspendBackupOperations();
    try {
      const n = this.workingCopyService.modifiedWorkingCopies;
      return n.length ? await this.onBeforeShutdownWithModified(e, n) : await this.onBeforeShutdownWithoutModified();
    } finally {
      t();
    }
  }
  async onBeforeShutdownWithModified(e, t) {
    const n = t.filter(i => !(i.capabilities & 2) && this.filesConfigurationService.getAutoSaveMode(i.resource).mode !== 0);
    if (n.length > 0) {
      try {
        await this.doSaveAllBeforeShutdown(n, 2);
      } catch (r) {
        this.logService.error(`[backup tracker] error saving modified working copies: ${r}`);
      }
      const i = this.workingCopyService.modifiedWorkingCopies;
      return i.length ? this.handleModifiedBeforeShutdown(i, e) : this.noVeto([...t]);
    }
    return this.handleModifiedBeforeShutdown(t, e);
  }
  async handleModifiedBeforeShutdown(e, t) {
    let n = [],
      i;
    const r = await this.shouldBackupBeforeShutdown(t, e);
    if (r.length > 0) try {
      const o = await this.backupBeforeShutdown(r);
      if (n = o.backups, i = o.error, n.length === e.length) return !1;
    } catch (o) {
      i = o;
    }
    const s = e.filter(o => !n.includes(o));
    if (i) return this.environmentService.isExtensionDevelopment ? (this.logService.error(`[backup tracker] error creating backups: ${i}`), !1) : this.showErrorDialog(k(13499, null), s, i, t);
    try {
      return await this.confirmBeforeShutdown(s);
    } catch (o) {
      return this.environmentService.isExtensionDevelopment ? (this.logService.error(`[backup tracker] error saving or reverting modified working copies: ${o}`), !1) : this.showErrorDialog(k(13500, null), s, o, t);
    }
  }
  async shouldBackupBeforeShutdown(e, t) {
    if (!this.filesConfigurationService.isHotExitEnabled) return [];
    if (this.environmentService.isExtensionDevelopment) return t;
    switch (e) {
      case 1:
        return this.contextService.getWorkbenchState() !== 1 && this.filesConfigurationService.hotExitConfiguration === h$.ON_EXIT_AND_WINDOW_CLOSE ? t : Di || (await this.nativeHostService.getWindowCount()) > 1 ? this.contextService.getWorkbenchState() !== 1 ? t.filter(n => n.capabilities & 4) : [] : t;
      case 2:
        return t;
      case 3:
        return t;
      case 4:
        return this.contextService.getWorkbenchState() !== 1 ? this.filesConfigurationService.hotExitConfiguration === h$.ON_EXIT_AND_WINDOW_CLOSE ? t : t.filter(n => n.capabilities & 4) : [];
    }
  }
  async showErrorDialog(e, t, n, i) {
    this.logService.error(`[backup tracker] ${e}: ${n}`);
    const r = t.filter(c => c.isModified()),
      s = k(13501, null),
      o = r.length ? `${ITe(r.map(c => c.name))}
${s}` : s,
      {
        result: a
      } = await this.dialogService.prompt({
        type: "error",
        message: e,
        detail: o,
        buttons: [{
          label: k(13502, null),
          run: () => !0
        }, {
          label: this.toForceShutdownLabel(i),
          run: () => !1
        }]
      });
    return a ?? !0;
  }
  toForceShutdownLabel(e) {
    switch (e) {
      case 1:
      case 4:
        return k(13503, null);
      case 2:
        return k(13504, null);
      case 3:
        return k(13505, null);
    }
  }
  async backupBeforeShutdown(e) {
    const t = [];
    let n;
    return await this.withProgressAndCancellation(async i => {
      try {
        await Lm.settled(e.map(async r => {
          const s = this.getContentVersion(r);
          if (this.workingCopyBackupService.hasBackupSync(r, s)) t.push(r);else {
            const o = await r.backup(i);
            if (i.isCancellationRequested || (await this.workingCopyBackupService.backup(r, o.content, s, o.meta, i), i.isCancellationRequested)) return;
            t.push(r);
          }
        }));
      } catch (r) {
        n = r;
      }
    }, k(13506, null), k(13507, null)), {
      backups: t,
      error: n
    };
  }
  async confirmBeforeShutdown(e) {
    const t = await this.fileDialogService.showSaveConfirm(e.map(n => n.name));
    if (t === 0) {
      const n = this.workingCopyService.modifiedCount;
      try {
        await this.doSaveAllBeforeShutdown(e, 1);
      } catch (r) {
        this.logService.error(`[backup tracker] error saving modified working copies: ${r}`);
      }
      return n - this.workingCopyService.modifiedCount < e.length ? !0 : this.noVeto(e);
    } else if (t === 1) {
      try {
        await this.doRevertAllBeforeShutdown(e);
      } catch (n) {
        this.logService.error(`[backup tracker] error reverting modified working copies: ${n}`);
      }
      return this.noVeto(e);
    }
    return !0;
  }
  doSaveAllBeforeShutdown(e, t) {
    return this.withProgressAndCancellation(async () => {
      const n = {
        skipSaveParticipants: !0,
        reason: t
      };
      let i;
      e.length === this.workingCopyService.modifiedCount && (i = (await this.editorService.saveAll({
        includeUntitled: {
          includeScratchpad: !0
        },
        ...n
      })).success), i !== !1 && (await Lm.settled(e.map(r => r.isModified() ? r.save(n) : Promise.resolve(!0))));
    }, k(13508, null), void 0, e.some(n => n.capabilities & 2 || n.capabilities & 4) ? 10 : 20);
  }
  doRevertAllBeforeShutdown(e) {
    return this.withProgressAndCancellation(async () => {
      const t = {
        soft: !0
      };
      e.length === this.workingCopyService.modifiedCount && (await this.editorService.revertAll(t)), await Lm.settled(e.map(n => n.isModified() ? n.revert(t) : Promise.resolve()));
    }, k(13509, null));
  }
  onBeforeShutdownWithoutModified() {
    return this.noVeto({
      except: this.contextService.getWorkbenchState() === 1 ? [] : Array.from(this.unrestoredBackups)
    });
  }
  async noVeto(e) {
    return await this.discardBackupsBeforeShutdown(e), !1;
  }
  async discardBackupsBeforeShutdown(e) {
    this.isReady && (await this.withProgressAndCancellation(async () => {
      try {
        Array.isArray(e) ? await Lm.settled(e.map(t => this.workingCopyBackupService.discardBackup(t))) : await this.workingCopyBackupService.discardBackups(e);
      } catch (t) {
        this.logService.error(`[backup tracker] error discarding backups: ${t}`);
      }
    }, k(13510, null)));
  }
  withProgressAndCancellation(e, t, n, i = 20) {
    const r = new So();
    return this.progressService.withProgress({
      location: i,
      cancellable: !0,
      delay: 800,
      title: t,
      detail: n
    }, () => Pk(e(r.token), r.token), () => r.dispose(!0));
  }
};
kti.ID = "workbench.contrib.nativeWorkingCopyBackupTracker", kti = re([C(0, wH), C(1, Zw), C(2, VM), C(3, Ed), C(4, Uf), C(5, Mc), C(6, ei), C(7, yd), C(8, Gn), C(9, rv), C(10, Om), C(11, ome), C(12, hn), C(13, ys), C(14, Mi)], kti);
var bBa = class extends BMr {
  constructor(e, t, n, i) {
    super(e.backupPath ? Ae.file(e.backupPath).with({
      scheme: e.userRoamingDataHome.scheme
    }) : void 0, t, n), this.lifecycleService = i, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onWillShutdown(e => e.join(this.joinBackups(), {
      id: "join.workingCopyBackups",
      label: k(13498, null)
    })));
  }
};
bBa = re([C(0, yv), C(1, Mi), C(2, Gn), C(3, Ed)], bBa), un(wH, bBa, 0), ls(kti.ID, kti, ds.BlockStartup), I(), Elt(fWm, "checksum"), I(), I(), nt();
var yBa = vn("sharedProcessTunnelService"),
  Zew = "sharedProcessTunnel";
Elt(yBa, Zew), I(), NR(), Mn();
var SBa = class {
  constructor(e) {
    this.remoteService = Nx.toService(e.getChannel(NqS));
  }
  completeRequest(e) {
    return this.remoteService.completeRequest(e);
  }
};
SBa = re([C(0, YN)], SBa), un(kCm, SBa, 1), I(), Xn(), jr(), Mn(), B2(), we(), Nd(), OR(), nt(), qn(), Sn();
var kBa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(), this._id = e, this._addressProvider = t, this.tunnelRemoteHost = n, this.tunnelRemotePort = i, this.tunnelLocalPort = r, this.localAddress = s, this._onBeforeDispose = o, this._sharedProcessTunnelService = a, this._remoteAuthorityResolverService = c, this.privacy = Nte.Private, this.protocol = void 0, this._updateAddress(), this._register(this._remoteAuthorityResolverService.onDidChangeConnectionData(() => this._updateAddress()));
  }
  _updateAddress() {
    this._addressProvider.getAddress().then(e => {
      this._sharedProcessTunnelService.setAddress(this._id, e);
    });
  }
  async dispose() {
    this._onBeforeDispose(), super.dispose(), await this._sharedProcessTunnelService.destroyTunnel(this._id);
  }
};
kBa = re([C(7, yBa), C(8, F2)], kBa);
var wBa = class extends OZi {
  constructor(e, t, n, i, r, s, o) {
    super(e, o), this._environmentService = t, this._sharedProcessTunnelService = n, this._instantiationService = i, this._nativeWorkbenchEnvironmentService = s, this._activeSharedProcessTunnels = new Set(), this._register(r.onDidShutdown(() => {
      this._activeSharedProcessTunnels.forEach(a => {
        this._sharedProcessTunnelService.destroyTunnel(a);
      });
    }));
  }
  isPortPrivileged(e) {
    return Bo_(e, this.defaultTunnelHost, dp, this._nativeWorkbenchEnvironmentService.os.release);
  }
  retainOrCreateTunnel(e, t, n, i, r, s, o, a) {
    const c = this.getTunnelFromMap(t, n);
    if (c) return ++c.refcount, c.value;
    if (No_(e)) return this.createWithProvider(e, t, n, r, s, o, a);
    {
      this.logService.trace(`ForwardedPorts: (TunnelService) Creating tunnel without provider ${t}:${n} on local port ${r}.`);
      const l = this._createSharedProcessTunnel(e, t, n, i, r, s);
      return this.logService.trace("ForwardedPorts: (TunnelService) Tunnel created without provider."), this.addTunnelToMap(t, n, l), l;
    }
  }
  async _createSharedProcessTunnel(e, t, n, i, r, s) {
    const {
      id: o
    } = await this._sharedProcessTunnelService.createTunnel();
    this._activeSharedProcessTunnels.add(o);
    const a = this._environmentService.remoteAuthority,
      c = await this._sharedProcessTunnelService.startTunnel(a, o, t, n, i, r, s);
    return this._instantiationService.createInstance(kBa, o, e, t, n, c.tunnelLocalPort, c.localAddress, () => {
      this._activeSharedProcessTunnels.delete(o);
    });
  }
  canTunnel(e) {
    return super.canTunnel(e) && !!this._environmentService.remoteAuthority;
  }
};
wBa = re([C(0, Gn), C(1, nr), C(2, yBa), C(3, wt), C(4, Ed), C(5, yv), C(6, qt)], wBa), un(hL, wBa, 1), I(), Elt(x_m, "diagnostics"), I(), I(), nt();
var bWm = vn("processSamplerService");
Mn();
var CBa = class {
  constructor(e) {
    this.mainProcessService = e, this.channel = this.mainProcessService.getChannel("processSampler");
  }
  isAvailable() {
    return this.channel.call("isAvailable");
  }
  captureProcessSample(e, t, n, i) {
    return this.channel.call("captureProcessSample", [e, t, n, i]);
  }
};
CBa = re([C(0, YN)], CBa), un(bWm, CBa, 1), I(), I(), ga(), nt();
var zMr = vn("IV8InspectProfilingService"),
  ean;
(e => {
  function t(r) {
    return !!(r.samples && r.timeDeltas);
  }
  e.isValidProfile = t;
  function n(r, s = "noAbsolutePaths") {
    for (const o of r.nodes) o.callFrame && o.callFrame.url && (nN(o.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(o.callFrame.url)) && (o.callFrame.url = Lw(s, du(o.callFrame.url)));
    return r;
  }
  e.rewriteAbsolutePaths = n;
  function i(r, s = "noAbsolutePaths") {
    const o = a => {
      a.callFrame.url && (nN(a.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(a.callFrame.url)) && (a.callFrame.url = Lw(s, du(a.callFrame.url)));
      for (const c of a.children) o(c);
    };
    return o(r.head), r;
  }
  e.rewriteAbsolutePathsInHeapProfile = i;
})(ean || (ean = {})), Elt(zMr, "v8InspectProfiling"), I(), ap(), Elt(Xds, "customEndpointTelemetry"), I(), I(), nt(), ut();
var yWm = vn("IRemoteTunnelService"),
  Qew = {
    active: !1
  },
  SWm;
(e => {
  e.disconnected = t => ({
    type: "disconnected",
    onTokenFailed: t
  }), e.connected = (t, n) => ({
    type: "connected",
    info: t,
    serviceInstallFailed: n
  }), e.connecting = t => ({
    type: "connecting",
    progress: t
  }), e.uninitialized = {
    type: "uninitialized"
  };
})(SWm || (SWm = {}));
var TBa = "remote.tunnels.access",
  Jew = TBa + ".hostNameOverride",
  etw = TBa + ".preventSleep",
  EBa = "remoteTunnelService",
  ttw = k(2215, null);
Elt(yWm, "remoteTunnel"), I(), I(), nt();
var ntw = vn("continuousProfilingMainService"),
  wti = vn("continuousProfilingService");
aO(ntw, "continuousProfiling"), I(), I(), nt();
var IBa = vn("pathInspectionMainService");
aO(IBa, "pathInspection"), I(), o2o(), aO(Esr, "fileAppend"), I(), aO(nba, "worktreeCleanupMainService"), I(), aO(Ork, "localScheduledTasksMainService"), I(), aO(e7S, "localSubscriptionMailboxMainService"), I(), sqt(), I();
var itw = class {
  constructor(e) {
    this.channel = e;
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
  showNotification(e) {
    return this.channel.call("showNotification", e);
  }
  setBadgeCount(e) {
    return this.channel.call("setBadgeCount", e);
  }
  closeNotification(e) {
    return this.channel.call("closeNotification", e);
  }
};
aO(P0t, "systemNotification", {
  channelClientCtor: itw
}), I(), ut(), wI(), hi(), Qt(), Wi(), Mn(), OC(), qn(), xu();
var xBa = class {
  constructor(e, t, n, i, r) {
    this.nativeHostService = e, this.fileService = t, this.environmentService = n, this.workspaceTrustRequestService = i, this.labelService = r;
  }
  isSupported(e) {
    return e.scheme === ft.file;
  }
  async writeFileElevated(e, t, n) {
    if (!(await this.workspaceTrustRequestService.requestWorkspaceTrust({
      message: Ho ? k(12823, null, this.labelService.getUriLabel(e)) : k(12824, null, this.labelService.getUriLabel(e))
    }))) throw new Error(k(12825, null));
    const r = Ae.file(Vts(this.environmentService.userDataPath, "code-elevated"));
    try {
      await this.fileService.writeFile(r, t, n), await this.nativeHostService.writeElevated(r, e, n);
    } finally {
      await this.fileService.del(r);
    }
    return this.fileService.resolve(e, {
      resolveMetadata: !0
    });
  }
};
xBa = re([C(0, yd), C(1, Mi), C(2, yv), C(3, cz), C(4, pc)], xBa), un(Ann, xBa, 1), I(), Gl(), Wi(), Mn(), Xn(), ul(), Tp(), $i(), mc(), pT(), I(), br(), gn(), Lr(), ii(), we(), lc(), hi(), sR(), Ir(), Gl(), Wi(), Xn(), ul(), Nc(), $i(), mc(), pT(), I();
var ABa;
function RBa(e) {
  ABa = e;
}
function rtw() {
  return ABa !== void 0;
}
function stw(e) {
  ABa?.(e);
}