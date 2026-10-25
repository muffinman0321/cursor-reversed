var Ijn = class extends jVs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(e, s), this.typeId = t, this.name = n, this.modelFactory = i, this.externalResolver = r, this.logService = o, this.workingCopyFileService = a, this.filesConfigurationService = l, this.workingCopyBackupService = c, this.notificationService = d, this.workingCopyEditorService = h, this.editorService = p, this.elevatedFileService = f, this.progressService = g, this.capabilities = 0, this._model = void 0, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidResolve = this._register(new Ze()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSaveError = this._register(new Ze()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.dirty = !1, this.ignoreDirtyOnModelContentChange = !1, this.versionId = 0, this.lastContentChangeFromUndoRedo = void 0, this.saveSequentializer = new Syr(), this.ignoreSaveFromSaveParticipants = !1, this.saveErrorListeners = this._register(new Pt()), this.inConflictMode = !1, this.inErrorMode = !1, this._register(u.registerWorkingCopy(this)), this.registerListeners();
  }
  get model() {
    return this._model;
  }
  registerListeners() {
    this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()));
  }
  isDirty() {
    return this.dirty;
  }
  markModified() {
    this.setDirty(!0);
  }
  setDirty(t) {
    if (!this.isResolved()) return;
    const e = this.dirty;
    this.doSetDirty(t), t !== e && this._onDidChangeDirty.fire();
  }
  doSetDirty(t) {
    const e = this.dirty,
      n = this.inConflictMode,
      i = this.inErrorMode,
      r = this.savedVersionId;
    return t ? this.dirty = !0 : (this.dirty = !1, this.inConflictMode = !1, this.inErrorMode = !1, this.isResolved() && (this.savedVersionId = this.model.versionId)), () => {
      this.dirty = e, this.inConflictMode = n, this.inErrorMode = i, this.savedVersionId = r;
    };
  }
  isResolved() {
    return !!this.model;
  }
  async resolve(t) {
    if (this.trace("resolve() - enter"), this.isDisposed()) {
      this.trace("resolve() - exit - without resolving because file working copy is disposed");
      return;
    }
    if (!t?.contents && (this.dirty || this.saveSequentializer.isRunning())) {
      this.trace("resolve() - exit - without resolving because file working copy is dirty or being saved");
      return;
    }
    return this.doResolve(t);
  }
  async doResolve(t) {
    if (t?.contents) return this.resolveFromBuffer(t.contents);
    if (!(!this.isResolved() && (await this.resolveFromBackup()))) return this.resolveFromFile(t);
  }
  async resolveFromBuffer(t) {
    this.trace("resolveFromBuffer()");
    let e, n, i, r;
    try {
      const s = await this.fileService.stat(this.resource);
      e = s.mtime, n = s.ctime, i = s.size, r = s.etag, this.setOrphaned(!1);
    } catch (s) {
      e = Date.now(), n = Date.now(), i = 0, r = SAe, this.setOrphaned(s.fileOperationResult === 1);
    }
    return this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: e,
      ctime: n,
      size: i,
      etag: r,
      value: t,
      readonly: !1,
      locked: !1
    }, !0);
  }
  async resolveFromBackup() {
    const t = await this.workingCopyBackupService.resolve(this);
    return this.isResolved() ? (this.trace("resolveFromBackup() - exit - withoutresolving because previously new file working copy got created meanwhile"), !0) : t ? (await this.doResolveFromBackup(t), !0) : !1;
  }
  async doResolveFromBackup(t) {
    this.trace("doResolveFromBackup()");
    const e = await aW(t.value);
    if (await fCb(this.fileService, this.resource, e)) {
      this.trace("doResolveFromBackup() - stale backup matches disk, resolving cleanly from disk");
      try {
        await this.resolveFromFile(), await this.workingCopyBackupService.discardBackup(this);
        return;
      } catch {
        this.trace("doResolveFromBackup() - disk resolve failed, falling back to backup");
      }
    }
    const {
      readonly: n,
      locked: i
    } = await gCb(this.fileService, this.resource);
    await this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: t.meta ? t.meta.mtime : Date.now(),
      ctime: t.meta ? t.meta.ctime : Date.now(),
      size: t.meta ? t.meta.size : 0,
      etag: t.meta ? t.meta.etag : SAe,
      value: nbt(e),
      readonly: n,
      locked: i
    }, !0), t.meta && t.meta.orphaned && this.setOrphaned(!0);
  }
  async resolveFromFile(t) {
    this.trace("resolveFromFile()");
    const e = t?.forceReadFromFile;
    let n;
    e ? n = SAe : this.lastResolvedFileStat && (n = this.lastResolvedFileStat.etag);
    const i = this.versionId;
    try {
      const r = await this.fileService.readFileStream(this.resource, {
        etag: n,
        limits: t?.limits
      });
      if (this.setOrphaned(!1), i !== this.versionId) {
        this.trace("resolveFromFile() - exit - without resolving because file working copy content changed");
        return;
      }
      await this.resolveFromContent(r, !1);
    } catch (r) {
      const s = r.fileOperationResult;
      if (this.setOrphaned(s === 1), this.isResolved() && s === 2) {
        r instanceof Cmn && this.updateLastResolvedFileStat(r.stat);
        return;
      }
      if (this.isResolved() && s === 1 && !e) return;
      throw r;
    }
  }
  async resolveFromContent(t, e) {
    if (this.trace("resolveFromContent() - enter"), this.isDisposed()) {
      this.trace("resolveFromContent() - exit - because working copy is disposed");
      return;
    }
    this.updateLastResolvedFileStat({
      resource: this.resource,
      name: t.name,
      mtime: t.mtime,
      ctime: t.ctime,
      size: t.size,
      etag: t.etag,
      readonly: t.readonly,
      locked: t.locked,
      isFile: !0,
      isDirectory: !1,
      isSymbolicLink: !1,
      children: void 0
    }), this.isResolved() ? await this.doUpdateModel(t.value) : await this.doCreateModel(t.value), this.setDirty(!!e), this._onDidResolve.fire();
  }
  async doCreateModel(t) {
    this.trace("doCreateModel()"), this._model = this._register(await this.modelFactory.createModel(this.resource, t, Qs.None)), this.installModelListeners(this._model);
  }
  async doUpdateModel(t) {
    this.trace("doUpdateModel()"), this.ignoreDirtyOnModelContentChange = !0;
    try {
      await this.model?.update(t, Qs.None);
    } finally {
      this.ignoreDirtyOnModelContentChange = !1;
    }
  }
  installModelListeners(t) {
    this._register(t.onDidChangeContent(e => this.onModelContentChanged(t, e.isUndoing || e.isRedoing))), this._register(t.onWillDispose(() => this.dispose()));
  }
  onModelContentChanged(t, e) {
    if (this.trace("onModelContentChanged() - enter"), this.versionId++, this.trace(`onModelContentChanged() - new versionId ${this.versionId}`), e && (this.lastContentChangeFromUndoRedo = Date.now()), !this.ignoreDirtyOnModelContentChange && !this.isReadonly()) if (t.versionId === this.savedVersionId) {
      this.trace("onModelContentChanged() - model content changed back to last saved version");
      const n = this.dirty;
      this.setDirty(!1), n && this._onDidRevert.fire();
    } else this.trace("onModelContentChanged() - model content changed and marked as dirty"), this.setDirty(!0);
    this._onDidChangeContent.fire();
  }
  async forceResolveFromFile() {
    this.isDisposed() || (await this.externalResolver({
      forceReadFromFile: !0
    }));
  }
  get backupDelay() {
    return this.model?.configuration?.backupDelay;
  }
  async backup(t) {
    let e;
    this.lastResolvedFileStat && (e = {
      mtime: this.lastResolvedFileStat.mtime,
      ctime: this.lastResolvedFileStat.ctime,
      size: this.lastResolvedFileStat.size,
      etag: this.lastResolvedFileStat.etag,
      orphaned: this.isOrphaned()
    });
    let n;
    return this.isResolved() && (n = await QE(this.model.snapshot(2, t), t)), {
      meta: e,
      content: n
    };
  }
  async save(t = Object.create(null)) {
    return this.isResolved() ? this.isReadonly() ? (this.trace("save() - ignoring request for readonly resource"), !1) : (this.hasState(3) || this.hasState(5)) && (t.reason === 2 || t.reason === 3 || t.reason === 4) ? (this.trace("save() - ignoring auto save request for file working copy that is in conflict or error"), !1) : this.lastResolvedFileStat?.locked && (t.reason === 2 || t.reason === 3 || t.reason === 4) && (await this.refreshLockedStateFromDisk(), this.lastResolvedFileStat?.locked) ? (this.trace("save() - ignoring non-explicit save request for file working copy that is write-locked on disk"), !1) : (this.trace("save() - enter"), await this.doSave(t), this.trace("save() - exit"), this.hasState(0)) : !1;
  }
  async refreshLockedStateFromDisk() {
    try {
      const t = await this.fileService.stat(this.resource);
      this.lastResolvedFileStat && this.updateLastResolvedFileStat({
        ...this.lastResolvedFileStat,
        readonly: t.readonly,
        locked: t.locked
      });
    } catch {}
  }
  async doSave(t) {
    typeof t.reason != "number" && (t.reason = 1);
    const e = this.versionId;
    if (this.trace(`doSave(${e}) - enter with versionId ${e}`), this.ignoreSaveFromSaveParticipants) {
      this.trace(`doSave(${e}) - exit - refusing to save() recursively from save participant`);
      return;
    }
    if (this.saveSequentializer.isRunning(e)) return this.trace(`doSave(${e}) - exit - found a running save for versionId ${e}`), this.saveSequentializer.running;
    if (!t.force && !this.dirty) {
      this.trace(`doSave(${e}) - exit - because not dirty and/or versionId is different (this.isDirty: ${this.dirty}, this.versionId: ${this.versionId})`);
      return;
    }
    if (this.saveSequentializer.isRunning()) return this.trace(`doSave(${e}) - exit - because busy saving`), this.saveSequentializer.cancelRunning(), this.saveSequentializer.queue(() => this.doSave(t));
    this.isResolved() && this.model.pushStackElement();
    const n = new Al();
    return this.progressService.withProgress({
      title: D(13471, null, this.name),
      location: 10,
      cancellable: !0,
      delay: this.isDirty() ? 3e3 : 5e3
    }, i => this.doSaveSequential(e, t, i, n), () => {
      n.cancel();
    }).finally(() => {
      n.dispose();
    });
  }
  doSaveSequential(t, e, n, i) {
    return this.saveSequentializer.run(t, (async () => {
      if (this.isResolved() && !e.skipSaveParticipants && this.workingCopyFileService.hasSaveParticipants) try {
        if (e.reason === 2 && typeof this.lastContentChangeFromUndoRedo == "number") {
          const o = Date.now() - this.lastContentChangeFromUndoRedo;
          o < Ijn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD && (await pd(Ijn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD - o));
        }
        if (!i.token.isCancellationRequested) {
          this.ignoreSaveFromSaveParticipants = !0;
          try {
            await this.workingCopyFileService.runSaveParticipants(this, {
              reason: e.reason ?? 1,
              savedFrom: e.from
            }, n, i.token);
          } catch (o) {
            Ra(o) && !i.token.isCancellationRequested && i.cancel();
          } finally {
            this.ignoreSaveFromSaveParticipants = !1;
          }
        }
      } catch (o) {
        this.logService.error(`[stored file working copy] runSaveParticipants(${t}) - resulted in an error: ${o.toString()}`, this.resource.toString(), this.typeId);
      }
      if (i.token.isCancellationRequested || this.isDisposed() || !this.isResolved()) return;
      t = this.versionId, this.inErrorMode = !1, n.report({
        message: D(13472, null)
      }), this.trace(`doSave(${t}) - before write()`);
      const r = Pd(this.lastResolvedFileStat),
        s = this;
      return this.saveSequentializer.run(t, (async () => {
        try {
          const o = {
            mtime: r.mtime,
            etag: e.ignoreModifiedSince || !this.filesConfigurationService.preventSaveConflicts(r.resource) ? SAe : r.etag,
            unlock: e.writeUnlock
          };
          let a;
          if (typeof s.model.save == "function") try {
            a = await s.model.save(o, i.token);
          } catch (l) {
            if (i.token.isCancellationRequested) return;
            throw l;
          } else {
            const l = await QE(s.model.snapshot(1, i.token), i.token);
            if (i.token.isCancellationRequested) return;
            i.dispose(), e?.writeElevated && this.elevatedFileService.isSupported(r.resource) ? a = await this.elevatedFileService.writeFileElevated(r.resource, Pd(l), o) : a = await this.fileService.writeFile(r.resource, Pd(l), o);
          }
          this.handleSaveSuccess(a, t, e);
        } catch (o) {
          this.handleSaveError(o, t, e);
        }
      })(), () => i.cancel());
    })(), () => i.cancel());
  }
  handleSaveSuccess(t, e, n) {
    this.updateLastResolvedFileStat(t), e === this.versionId ? (this.trace(`handleSaveSuccess(${e}) - setting dirty to false because versionId did not change`), this.setDirty(!1)) : this.trace(`handleSaveSuccess(${e}) - not setting dirty to false because versionId did change meanwhile`), this.setOrphaned(!1), this._onDidSave.fire({
      reason: n.reason,
      stat: t,
      source: n.source
    });
  }
  handleSaveError(t, e, n) {
    if ((n.ignoreErrorHandler ? this.logService.trace : this.logService.error).apply(this.logService, [`[stored file working copy] handleSaveError(${e}) - exit - resulted in a save error: ${t.toString()}`, this.resource.toString(), this.typeId]), n.ignoreErrorHandler) throw t;
    this.setDirty(!0), this.inErrorMode = !0, t.fileOperationResult === 3 && (this.inConflictMode = !0), this.doHandleSaveError(t, n), this._onDidSaveError.fire();
  }
  doHandleSaveError(t, e) {
    const n = t,
      i = [];
    let r;
    if (n.fileOperationResult === 3) r = D(13473, null, this.name), i.push(Cf({
      id: "fileWorkingCopy.overwrite",
      label: D(13474, null),
      run: () => this.save({
        ...e,
        ignoreModifiedSince: !0,
        reason: 1
      })
    })), i.push(Cf({
      id: "fileWorkingCopy.revert",
      label: D(13475, null),
      run: () => this.revert()
    }));else {
      const o = n.fileOperationResult === 5,
        a = o && n.options?.unlock,
        l = n.fileOperationResult === 6,
        c = this.elevatedFileService.isSupported(this.resource);
      kDo(t) && i.push(...t.actions), c && (l || a) ? i.push(Cf({
        id: "fileWorkingCopy.saveElevated",
        label: D(a ? La ? 13476 : 13477 : La ? 13478 : 13479, null),
        run: () => {
          this.save({
            ...e,
            writeElevated: !0,
            writeUnlock: a,
            reason: 1
          });
        }
      })) : o ? i.push(Cf({
        id: "fileWorkingCopy.unlock",
        label: D(13480, null),
        run: () => this.save({
          ...e,
          writeUnlock: !0,
          reason: 1
        })
      })) : i.push(Cf({
        id: "fileWorkingCopy.retry",
        label: D(13481, null),
        run: () => this.save({
          ...e,
          reason: 1
        })
      })), i.push(Cf({
        id: "fileWorkingCopy.saveAs",
        label: D(13482, null),
        run: async () => {
          const u = this.workingCopyEditorService.findEditor(this);
          u && ((await this.editorService.save(u, {
            saveAs: !0,
            reason: 1
          })).success || this.doHandleSaveError(t, e));
        }
      })), i.push(Cf({
        id: "fileWorkingCopy.revert",
        label: D(13483, null),
        run: () => this.revert()
      })), o ? a && c ? r = La ? D(13484, null, this.name) : D(13485, null, this.name) : r = D(13486, null, this.name) : c && l ? r = La ? D(13487, null, this.name) : D(13488, null, this.name) : r = D(13489, null, this.name, Gg(t, !1));
    }
    const s = this.notificationService.notify({
      id: `${sR(this.resource.toString())}`,
      severity: ii.Error,
      message: r,
      actions: {
        primary: i
      }
    });
    this.saveErrorListeners.clear(), this.saveErrorListeners.add(sn.once(sn.any(this.onDidSave, this.onDidRevert))(() => s.close())), this.saveErrorListeners.add(sn.once(s.onDidClose)(() => this.saveErrorListeners.clear()));
  }
  updateLastResolvedFileStat(t) {
    const e = this.isReadonly();
    this.lastResolvedFileStat ? this.lastResolvedFileStat.mtime <= t.mtime ? this.lastResolvedFileStat = t : this.lastResolvedFileStat = {
      ...this.lastResolvedFileStat,
      readonly: t.readonly,
      locked: t.locked
    } : this.lastResolvedFileStat = t, this.isReadonly() !== e && this._onDidChangeReadonly.fire();
  }
  async revert(t) {
    if (!this.isResolved() || !this.dirty && !t?.force) return;
    this.trace("revert()");
    const e = this.dirty,
      n = this.doSetDirty(!1);
    if (!t?.soft) try {
      await this.forceResolveFromFile();
    } catch (r) {
      if (r.fileOperationResult !== 1) throw n(), r;
    }
    this._onDidRevert.fire(), e && this._onDidChangeDirty.fire();
  }
  hasState(t) {
    switch (t) {
      case 3:
        return this.inConflictMode;
      case 1:
        return this.dirty;
      case 5:
        return this.inErrorMode;
      case 4:
        return this.isOrphaned();
      case 2:
        return this.saveSequentializer.isRunning();
      case 0:
        return !this.dirty;
    }
  }
  async joinState(t) {
    return this.saveSequentializer.running;
  }
  isReadonly() {
    return this.filesConfigurationService.isReadonly(this.resource, this.lastResolvedFileStat);
  }
  trace(t) {
    this.logService.trace(`[stored file working copy] ${t}`, this.resource.toString(), this.typeId);
  }
  dispose() {
    this.trace("dispose()"), this.inConflictMode = !1, this.inErrorMode = !1, this._model = void 0, super.dispose();
  }
};
Ijn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD = 500, Ijn = Ae([F(5, Vr), F(6, Ni), F(7, NX), F(8, gT), F(9, mme), F(10, i5), F(11, $r), F(12, Hpt), F(13, mr), F(14, Ejn), F(15, HS)], Ijn), hu(), Xn(), fs(), jp(), Sn(), Xf(), Xi(), Rr(), Hle(), zp(), fo(), oye(), E(), qt(), Ve(), hu(), Xn(), fs(), Xi(), oye();
var zXs = class extends at {
  constructor(t, e, n) {
    super(), this.fileService = t, this.logService = e, this.workingCopyBackupService = n, this._onDidCreate = this._register(new Ze()), this.onDidCreate = this._onDidCreate.event, this.mapResourceToWorkingCopy = new od(), this.mapResourceToDisposeListener = new od();
  }
  has(t) {
    return this.mapResourceToWorkingCopy.has(t);
  }
  add(t, e) {
    this.get(t) !== e && (this.mapResourceToWorkingCopy.set(t, e), this.mapResourceToDisposeListener.get(t)?.dispose(), this.mapResourceToDisposeListener.set(t, e.onWillDispose(() => this.remove(t))), this._onDidCreate.fire(e));
  }
  remove(t) {
    const e = this.mapResourceToDisposeListener.get(t);
    return e && (Bc(e), this.mapResourceToDisposeListener.delete(t)), this.mapResourceToWorkingCopy.delete(t);
  }
  get workingCopies() {
    return [...this.mapResourceToWorkingCopy.values()];
  }
  get(t) {
    return this.mapResourceToWorkingCopy.get(t);
  }
  dispose() {
    super.dispose(), this.mapResourceToWorkingCopy.clear(), Bc(this.mapResourceToDisposeListener.values()), this.mapResourceToDisposeListener.clear();
  }
  async destroy() {
    try {
      await x_.settled(this.workingCopies.map(async t => {
        t.isDirty() && (await this.saveWithFallback(t));
      }));
    } catch (t) {
      this.logService.error(t);
    }
    Bc(this.mapResourceToWorkingCopy.values()), this.dispose();
  }
  async saveWithFallback(t) {
    let e = !1;
    try {
      e = await t.save();
    } catch {}
    if (!e || t.isDirty()) {
      const n = await this.workingCopyBackupService.resolve(t);
      n && (await this.fileService.writeFile(t.resource, n.value, {
        unlock: !0
      }));
    }
  }
};
zXs = Ae([F(0, Vr), F(1, Ni), F(2, mme)], zXs), Gs(), $o(), ZI(), G4(), Ri(), bi(), sb();
var XVc = class extends zXs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(n, s, a), this.workingCopyTypeId = t, this.modelFactory = e, this.lifecycleService = i, this.labelService = r, this.workingCopyFileService = o, this.uriIdentityService = l, this.filesConfigurationService = c, this.workingCopyService = u, this.notificationService = d, this.workingCopyEditorService = h, this.editorService = p, this.elevatedFileService = f, this.progressService = g, this._onDidResolve = this._register(new Ze()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeOrphaned = this._register(new Ze()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidSaveError = this._register(new Ze()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this._onDidRemove = this._register(new Ze()), this.onDidRemove = this._onDidRemove.event, this.mapResourceToWorkingCopyListeners = new od(), this.mapResourceToPendingWorkingCopyResolve = new od(), this.workingCopyResolveQueue = this._register(new Rei()), this.mapCorrelationIdToWorkingCopiesToRestore = new Map(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(t => this.onDidFilesChange(t))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(t => this.onDidChangeFileSystemProviderCapabilities(t))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(t => this.onDidChangeFileSystemProviderRegistrations(t))), this._register(this.workingCopyFileService.onWillRunWorkingCopyFileOperation(t => this.onWillRunWorkingCopyFileOperation(t))), this._register(this.workingCopyFileService.onDidFailWorkingCopyFileOperation(t => this.onDidFailWorkingCopyFileOperation(t))), this._register(this.workingCopyFileService.onDidRunWorkingCopyFileOperation(t => this.onDidRunWorkingCopyFileOperation(t))), ih ? this._register(this.lifecycleService.onBeforeShutdown(t => t.veto(this.onBeforeShutdownWeb(), "veto.fileWorkingCopyManager"))) : this._register(this.lifecycleService.onWillShutdown(t => t.join(this.onWillShutdownDesktop(), {
      id: "join.fileWorkingCopyManager",
      label: D(13490, null)
    })));
  }
  onBeforeShutdownWeb() {
    return !!this.workingCopies.some(t => t.hasState(2));
  }
  async onWillShutdownDesktop() {
    let t;
    for (; (t = this.workingCopies.filter(e => e.hasState(2))).length > 0;) await x_.settled(t.map(e => e.joinState(2)));
  }
  onDidChangeFileSystemProviderCapabilities(t) {
    this.queueWorkingCopyReloads(t.scheme);
  }
  onDidChangeFileSystemProviderRegistrations(t) {
    t.added && this.queueWorkingCopyReloads(t.scheme);
  }
  onDidFilesChange(t) {
    this.queueWorkingCopyReloads(t);
  }
  queueWorkingCopyReloads(t) {
    for (const e of this.workingCopies) {
      if (e.isDirty()) continue;
      let n = !1;
      typeof t == "string" ? n = t === e.resource.scheme : n = t.contains(e.resource, 0, 1), n && this.queueWorkingCopyReload(e);
    }
  }
  queueWorkingCopyReload(t) {
    this.workingCopyResolveQueue.queueSize(t.resource) <= 1 && this.workingCopyResolveQueue.queueFor(t.resource, async () => {
      try {
        await this.reload(t);
      } catch (n) {
        this.logService.error(n);
      }
    });
  }
  onWillRunWorkingCopyFileOperation(t) {
    (t.operation === 2 || t.operation === 3) && t.waitUntil((async () => {
      const e = [];
      for (const {
        source: n,
        target: i
      } of t.files) if (n) {
        if (this.uriIdentityService.extUri.isEqual(n, i)) continue;
        const r = [];
        for (const s of this.workingCopies) this.uriIdentityService.extUri.isEqualOrParent(s.resource, n) && r.push(s);
        for (const s of r) {
          const o = s.resource;
          let a;
          this.uriIdentityService.extUri.isEqual(o, n) ? a = i : a = js(i, o.path.substr(n.path.length + 1)), e.push({
            source: o,
            target: a,
            snapshot: s.isDirty() ? await s.model?.snapshot(1, Qs.None) : void 0
          });
        }
      }
      this.mapCorrelationIdToWorkingCopiesToRestore.set(t.correlationId, e);
    })());
  }
  onDidFailWorkingCopyFileOperation(t) {
    if (t.operation === 2 || t.operation === 3) {
      const e = this.mapCorrelationIdToWorkingCopiesToRestore.get(t.correlationId);
      if (e) {
        this.mapCorrelationIdToWorkingCopiesToRestore.delete(t.correlationId);
        for (const n of e) n.snapshot && this.get(n.source)?.markModified();
      }
    }
  }
  onDidRunWorkingCopyFileOperation(t) {
    switch (t.operation) {
      case 0:
        t.waitUntil((async () => {
          for (const {
            target: e
          } of t.files) {
            const n = this.get(e);
            n && !n.isDisposed() && (await n.revert());
          }
        })());
        break;
      case 2:
      case 3:
        t.waitUntil((async () => {
          const e = this.mapCorrelationIdToWorkingCopiesToRestore.get(t.correlationId);
          e && (this.mapCorrelationIdToWorkingCopiesToRestore.delete(t.correlationId), await x_.settled(e.map(async n => {
            const i = this.uriIdentityService.asCanonicalUri(n.target);
            await this.resolve(i, {
              reload: {
                async: !1
              },
              contents: n.snapshot
            });
          })));
        })());
        break;
    }
  }
  async reload(t) {
    await this.joinPendingResolves(t.resource), !(t.isDirty() || t.isDisposed() || !this.has(t.resource)) && (await this.doResolve(t, {
      reload: {
        async: !1
      }
    }));
  }
  async resolve(t, e) {
    const n = this.joinPendingResolves(t);
    return n && (await n), this.doResolve(t, e);
  }
  async doResolve(t, e) {
    let n, i;
    st.isUri(t) ? (i = t, n = this.get(i)) : (i = t.resource, n = t);
    let r,
      s = !1;
    const o = {
      contents: e?.contents,
      forceReadFromFile: e?.reload?.force,
      limits: e?.limits
    };
    n ? e?.contents ? r = n.resolve(o) : e?.reload ? e.reload.async ? (r = Promise.resolve(), (async () => {
      try {
        await n.resolve(o);
      } catch (a) {
        n.isDisposed() || Sr(a);
      }
    })()) : r = n.resolve(o) : r = Promise.resolve() : (s = !0, n = new Ijn(this.workingCopyTypeId, i, this.labelService.getUriBasenameLabel(i), this.modelFactory, async a => {
      await this.resolve(i, {
        ...a,
        reload: {
          async: !1
        }
      });
    }, this.fileService, this.logService, this.workingCopyFileService, this.filesConfigurationService, this.workingCopyBackupService, this.workingCopyService, this.notificationService, this.workingCopyEditorService, this.editorService, this.elevatedFileService, this.progressService), r = n.resolve(o), this.registerWorkingCopy(n)), this.mapResourceToPendingWorkingCopyResolve.set(i, r), this.add(i, n), s && n.isDirty() && this._onDidChangeDirty.fire(n);
    try {
      await r;
    } catch (a) {
      throw s && n.dispose(), a;
    } finally {
      this.mapResourceToPendingWorkingCopyResolve.delete(i);
    }
    return s && n.isDirty() && this._onDidChangeDirty.fire(n), n;
  }
  joinPendingResolves(t) {
    if (this.mapResourceToPendingWorkingCopyResolve.get(t)) return this.doJoinPendingResolves(t);
  }
  async doJoinPendingResolves(t) {
    let e;
    for (; this.mapResourceToPendingWorkingCopyResolve.has(t);) {
      const n = this.mapResourceToPendingWorkingCopyResolve.get(t);
      if (n === e) return;
      e = n;
      try {
        await n;
      } catch {}
    }
  }
  registerWorkingCopy(t) {
    const e = new Pt();
    e.add(t.onDidResolve(() => this._onDidResolve.fire(t))), e.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire(t))), e.add(t.onDidChangeReadonly(() => this._onDidChangeReadonly.fire(t))), e.add(t.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire(t))), e.add(t.onDidSaveError(() => this._onDidSaveError.fire(t))), e.add(t.onDidSave(n => this._onDidSave.fire({
      workingCopy: t,
      ...n
    }))), e.add(t.onDidRevert(() => this._onDidRevert.fire(t))), this.mapResourceToWorkingCopyListeners.set(t.resource, e);
  }
  remove(t) {
    const e = super.remove(t),
      n = this.mapResourceToWorkingCopyListeners.get(t);
    return n && (Bc(n), this.mapResourceToWorkingCopyListeners.delete(t)), e && this._onDidRemove.fire(t), e;
  }
  canDispose(t) {
    return t.isDisposed() || !this.mapResourceToPendingWorkingCopyResolve.has(t.resource) && !t.isDirty() ? !0 : this.doCanDispose(t);
  }
  async doCanDispose(t) {
    const e = this.joinPendingResolves(t.resource);
    return e ? (await e, this.canDispose(t)) : t.isDirty() ? (await sn.toPromise(t.onDidChangeDirty), this.canDispose(t)) : !0;
  }
  dispose() {
    super.dispose(), this.mapResourceToPendingWorkingCopyResolve.clear(), Bc(this.mapResourceToWorkingCopyListeners.values()), this.mapResourceToWorkingCopyListeners.clear();
  }
};
XVc = Ae([F(2, Vr), F(3, Cp), F(4, Kp), F(5, Ni), F(6, NX), F(7, mme), F(8, rh), F(9, gT), F(10, i5), F(11, $r), F(12, Hpt), F(13, mr), F(14, Ejn), F(15, HS)], XVc), E(), qt(), Ve(), G4(), fo(), Xn(), Xi(), oye(), FOe();
var xjn = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.typeId = t, this.resource = e, this.name = n, this.hasAssociatedFilePath = i, this.isScratchpad = r, this.initialContents = s, this.modelFactory = o, this.saveDelegate = a, this.workingCopyBackupService = c, this.logService = u, this._model = void 0, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.capabilities = this.isScratchpad ? 6 : 2, this.modified = this.hasAssociatedFilePath || !!(this.initialContents && this.initialContents.markModified !== !1), this._register(l.registerWorkingCopy(this));
  }
  get model() {
    return this._model;
  }
  isDirty() {
    return this.modified && !this.isScratchpad;
  }
  isModified() {
    return this.modified;
  }
  setModified(t) {
    this.modified !== t && (this.modified = t, this.isScratchpad || this._onDidChangeDirty.fire());
  }
  async resolve() {
    if (this.trace("resolve()"), this.isResolved()) {
      this.trace("resolve() - exit (already resolved)");
      return;
    }
    let t;
    const e = await this.workingCopyBackupService.resolve(this);
    e ? (this.trace("resolve() - with backup"), t = e.value) : this.initialContents?.value ? (this.trace("resolve() - with initial contents"), t = this.initialContents.value) : (this.trace("resolve() - empty"), t = MXy()), await this.doCreateModel(t), this.setModified(this.hasAssociatedFilePath || !!e || !!(this.initialContents && this.initialContents.markModified !== !1)), (e || this.initialContents) && this._onDidChangeContent.fire();
  }
  async doCreateModel(t) {
    this.trace("doCreateModel()"), this._model = this._register(await this.modelFactory.createModel(this.resource, t, Qs.None)), this.installModelListeners(this._model);
  }
  installModelListeners(t) {
    this._register(t.onDidChangeContent(e => this.onModelContentChanged(e))), this._register(t.onWillDispose(() => this.dispose()));
  }
  onModelContentChanged(t) {
    !this.hasAssociatedFilePath && t.isInitial ? this.setModified(!1) : this.setModified(!0), this._onDidChangeContent.fire();
  }
  isResolved() {
    return !!this.model;
  }
  get backupDelay() {
    return this.model?.configuration?.backupDelay;
  }
  async backup(t) {
    let e;
    return this.isResolved() ? e = await QE(this.model.snapshot(2, t), t) : this.initialContents && (e = this.initialContents.value), {
      content: e
    };
  }
  async save(t) {
    this.trace("save()");
    const e = await this.saveDelegate(this, t);
    return e && this._onDidSave.fire({
      reason: t?.reason,
      source: t?.source
    }), e;
  }
  async revert() {
    this.trace("revert()"), this.setModified(!1), this._onDidRevert.fire(), this.dispose();
  }
  dispose() {
    this.trace("dispose()"), this._onWillDispose.fire(), super.dispose();
  }
  trace(t) {
    this.logService.trace(`[untitled file working copy] ${t}`, this.resource.toString(), this.typeId);
  }
};
xjn = Ae([F(8, i5), F(9, mme), F(10, Ni)], xjn), E(), Ve(), Sn(), qt(), Yi(), G4(), Xf(), Xi(), oye(), fs(), hu();
var QVc = class extends zXs {
  constructor(t, e, n, i, r, s, o, a) {
    super(i, s, o), this.workingCopyTypeId = t, this.modelFactory = e, this.saveDelegate = n, this.labelService = r, this.workingCopyService = a, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onWillDispose = this._register(new Ze()), this.onWillDispose = this._onWillDispose.event, this.mapResourceToWorkingCopyListeners = new od();
  }
  async resolve(t) {
    const e = this.doCreateOrGet(t);
    return await e.resolve(), e;
  }
  doCreateOrGet(t = Object.create(null)) {
    const e = this.massageOptions(t);
    if (e.untitledResource) {
      const n = this.get(e.untitledResource);
      if (n) return n;
    }
    return this.doCreate(e);
  }
  massageOptions(t) {
    const e = Object.create(null);
    return t.associatedResource ? (e.untitledResource = st.from({
      scheme: Mt.untitled,
      authority: t.associatedResource.authority,
      fragment: t.associatedResource.fragment,
      path: t.associatedResource.path,
      query: t.associatedResource.query
    }), e.associatedResource = t.associatedResource) : (t.untitledResource?.scheme === Mt.untitled && (e.untitledResource = t.untitledResource), e.isScratchpad = t.isScratchpad), e.contents = t.contents, e;
  }
  doCreate(t) {
    let e = t.untitledResource;
    if (!e) {
      let i = 1;
      do e = st.from({
        scheme: Mt.untitled,
        path: t.isScratchpad ? `Scratchpad-${i}` : `Untitled-${i}`,
        query: this.workingCopyTypeId ? `typeId=${this.workingCopyTypeId}` : void 0
      }), i++; while (this.has(e));
    }
    const n = new xjn(this.workingCopyTypeId, e, this.labelService.getUriBasenameLabel(e), !!t.associatedResource, !!t.isScratchpad, t.contents, this.modelFactory, this.saveDelegate, this.workingCopyService, this.workingCopyBackupService, this.logService);
    return this.registerWorkingCopy(n), n;
  }
  registerWorkingCopy(t) {
    const e = new Pt();
    e.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire(t))), e.add(t.onWillDispose(() => this._onWillDispose.fire(t))), this.mapResourceToWorkingCopyListeners.set(t.resource, e), this.add(t.resource, t), t.isDirty() && this._onDidChangeDirty.fire(t);
  }
  remove(t) {
    const e = super.remove(t),
      n = this.mapResourceToWorkingCopyListeners.get(t);
    return n && (Bc(n), this.mapResourceToWorkingCopyListeners.delete(t)), e;
  }
  dispose() {
    super.dispose(), Bc(this.mapResourceToWorkingCopyListeners.values()), this.mapResourceToWorkingCopyListeners.clear();
  }
  notifyDidSave(t, e) {
    this._onDidSave.fire({
      source: t,
      target: e
    });
  }
};
QVc = Ae([F(3, Vr), F(4, Kp), F(5, Ni), F(6, mme), F(7, i5)], QVc), Hle(), Xf(), Xi(), Gs(), $o(), ZI(), jp(), oye(), G4(), Yi(), n9e(), vs(), Ip(), sb();