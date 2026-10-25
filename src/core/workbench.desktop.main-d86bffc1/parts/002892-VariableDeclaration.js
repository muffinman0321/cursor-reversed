var Rnn = class extends C_r {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(t, s), this.typeId = e, this.name = n, this.modelFactory = i, this.externalResolver = r, this.logService = o, this.workingCopyFileService = a, this.filesConfigurationService = c, this.workingCopyBackupService = l, this.notificationService = h, this.workingCopyEditorService = p, this.editorService = g, this.elevatedFileService = f, this.progressService = v, this.capabilities = 0, this._model = void 0, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidResolve = this._register(new be()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSaveError = this._register(new be()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.dirty = !1, this.ignoreDirtyOnModelContentChange = !1, this.versionId = 0, this.lastContentChangeFromUndoRedo = void 0, this.saveSequentializer = new Nyi(), this.ignoreSaveFromSaveParticipants = !1, this.saveErrorListeners = this._register(new We()), this.inConflictMode = !1, this.inErrorMode = !1, this._register(u.registerWorkingCopy(this)), this.registerListeners();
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
  setDirty(e) {
    if (!this.isResolved()) return;
    const t = this.dirty;
    this.doSetDirty(e), e !== t && this._onDidChangeDirty.fire();
  }
  doSetDirty(e) {
    const t = this.dirty,
      n = this.inConflictMode,
      i = this.inErrorMode,
      r = this.savedVersionId;
    return e ? this.dirty = !0 : (this.dirty = !1, this.inConflictMode = !1, this.inErrorMode = !1, this.isResolved() && (this.savedVersionId = this.model.versionId)), () => {
      this.dirty = t, this.inConflictMode = n, this.inErrorMode = i, this.savedVersionId = r;
    };
  }
  isResolved() {
    return !!this.model;
  }
  async resolve(e) {
    if (this.trace("resolve() - enter"), this.isDisposed()) {
      this.trace("resolve() - exit - without resolving because file working copy is disposed");
      return;
    }
    if (!e?.contents && (this.dirty || this.saveSequentializer.isRunning())) {
      this.trace("resolve() - exit - without resolving because file working copy is dirty or being saved");
      return;
    }
    return this.doResolve(e);
  }
  async doResolve(e) {
    if (e?.contents) return this.resolveFromBuffer(e.contents);
    if (!(!this.isResolved() && (await this.resolveFromBackup()))) return this.resolveFromFile(e);
  }
  async resolveFromBuffer(e) {
    this.trace("resolveFromBuffer()");
    let t, n, i, r;
    try {
      const s = await this.fileService.stat(this.resource);
      t = s.mtime, n = s.ctime, i = s.size, r = s.etag, this.setOrphaned(!1);
    } catch (s) {
      t = Date.now(), n = Date.now(), i = 0, r = rve, this.setOrphaned(s.fileOperationResult === 1);
    }
    return this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: t,
      ctime: n,
      size: i,
      etag: r,
      value: e,
      readonly: !1,
      locked: !1
    }, !0);
  }
  async resolveFromBackup() {
    const e = await this.workingCopyBackupService.resolve(this);
    return this.isResolved() ? (this.trace("resolveFromBackup() - exit - withoutresolving because previously new file working copy got created meanwhile"), !0) : e ? (await this.doResolveFromBackup(e), !0) : !1;
  }
  async doResolveFromBackup(e) {
    this.trace("doResolveFromBackup()");
    const t = await b6(e.value);
    if (await zfm(this.fileService, this.resource, t)) {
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
    } = await Kfm(this.fileService, this.resource);
    await this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: e.meta ? e.meta.mtime : Date.now(),
      ctime: e.meta ? e.meta.ctime : Date.now(),
      size: e.meta ? e.meta.size : 0,
      etag: e.meta ? e.meta.etag : rve,
      value: nMe(t),
      readonly: n,
      locked: i
    }, !0), e.meta && e.meta.orphaned && this.setOrphaned(!0);
  }
  async resolveFromFile(e) {
    this.trace("resolveFromFile()");
    const t = e?.forceReadFromFile;
    let n;
    t ? n = rve : this.lastResolvedFileStat && (n = this.lastResolvedFileStat.etag);
    const i = this.versionId;
    try {
      const r = await this.fileService.readFileStream(this.resource, {
        etag: n,
        limits: e?.limits
      });
      if (this.setOrphaned(!1), i !== this.versionId) {
        this.trace("resolveFromFile() - exit - without resolving because file working copy content changed");
        return;
      }
      await this.resolveFromContent(r, !1);
    } catch (r) {
      const s = r.fileOperationResult;
      if (this.setOrphaned(s === 1), this.isResolved() && s === 2) {
        r instanceof dBt && this.updateLastResolvedFileStat(r.stat);
        return;
      }
      if (this.isResolved() && s === 1 && !t) return;
      throw r;
    }
  }
  async resolveFromContent(e, t) {
    if (this.trace("resolveFromContent() - enter"), this.isDisposed()) {
      this.trace("resolveFromContent() - exit - because working copy is disposed");
      return;
    }
    this.updateLastResolvedFileStat({
      resource: this.resource,
      name: e.name,
      mtime: e.mtime,
      ctime: e.ctime,
      size: e.size,
      etag: e.etag,
      readonly: e.readonly,
      locked: e.locked,
      isFile: !0,
      isDirectory: !1,
      isSymbolicLink: !1,
      children: void 0
    }), this.isResolved() ? await this.doUpdateModel(e.value) : await this.doCreateModel(e.value), this.setDirty(!!t), this._onDidResolve.fire();
  }
  async doCreateModel(e) {
    this.trace("doCreateModel()"), this._model = this._register(await this.modelFactory.createModel(this.resource, e, ur.None)), this.installModelListeners(this._model);
  }
  async doUpdateModel(e) {
    this.trace("doUpdateModel()"), this.ignoreDirtyOnModelContentChange = !0;
    try {
      await this.model?.update(e, ur.None);
    } finally {
      this.ignoreDirtyOnModelContentChange = !1;
    }
  }
  installModelListeners(e) {
    this._register(e.onDidChangeContent(t => this.onModelContentChanged(e, t.isUndoing || t.isRedoing))), this._register(e.onWillDispose(() => this.dispose()));
  }
  onModelContentChanged(e, t) {
    if (this.trace("onModelContentChanged() - enter"), this.versionId++, this.trace(`onModelContentChanged() - new versionId ${this.versionId}`), t && (this.lastContentChangeFromUndoRedo = Date.now()), !this.ignoreDirtyOnModelContentChange && !this.isReadonly()) if (e.versionId === this.savedVersionId) {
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
  async backup(e) {
    let t;
    this.lastResolvedFileStat && (t = {
      mtime: this.lastResolvedFileStat.mtime,
      ctime: this.lastResolvedFileStat.ctime,
      size: this.lastResolvedFileStat.size,
      etag: this.lastResolvedFileStat.etag,
      orphaned: this.isOrphaned()
    });
    let n;
    return this.isResolved() && (n = await Pk(this.model.snapshot(2, e), e)), {
      meta: t,
      content: n
    };
  }
  async save(e = Object.create(null)) {
    return this.isResolved() ? this.isReadonly() ? (this.trace("save() - ignoring request for readonly resource"), !1) : (this.hasState(3) || this.hasState(5)) && (e.reason === 2 || e.reason === 3 || e.reason === 4) ? (this.trace("save() - ignoring auto save request for file working copy that is in conflict or error"), !1) : this.lastResolvedFileStat?.locked && (e.reason === 2 || e.reason === 3 || e.reason === 4) && (await this.refreshLockedStateFromDisk(), this.lastResolvedFileStat?.locked) ? (this.trace("save() - ignoring non-explicit save request for file working copy that is write-locked on disk"), !1) : (this.trace("save() - enter"), await this.doSave(e), this.trace("save() - exit"), this.hasState(0)) : !1;
  }
  async refreshLockedStateFromDisk() {
    try {
      const e = await this.fileService.stat(this.resource);
      this.lastResolvedFileStat && this.updateLastResolvedFileStat({
        ...this.lastResolvedFileStat,
        readonly: e.readonly,
        locked: e.locked
      });
    } catch {}
  }
  async doSave(e) {
    typeof e.reason != "number" && (e.reason = 1);
    const t = this.versionId;
    if (this.trace(`doSave(${t}) - enter with versionId ${t}`), this.ignoreSaveFromSaveParticipants) {
      this.trace(`doSave(${t}) - exit - refusing to save() recursively from save participant`);
      return;
    }
    if (this.saveSequentializer.isRunning(t)) return this.trace(`doSave(${t}) - exit - found a running save for versionId ${t}`), this.saveSequentializer.running;
    if (!e.force && !this.dirty) {
      this.trace(`doSave(${t}) - exit - because not dirty and/or versionId is different (this.isDirty: ${this.dirty}, this.versionId: ${this.versionId})`);
      return;
    }
    if (this.saveSequentializer.isRunning()) return this.trace(`doSave(${t}) - exit - because busy saving`), this.saveSequentializer.cancelRunning(), this.saveSequentializer.queue(() => this.doSave(e));
    this.isResolved() && this.model.pushStackElement();
    const n = new So();
    return this.progressService.withProgress({
      title: k(13471, null, this.name),
      location: 10,
      cancellable: !0,
      delay: this.isDirty() ? 3e3 : 5e3
    }, i => this.doSaveSequential(t, e, i, n), () => {
      n.cancel();
    }).finally(() => {
      n.dispose();
    });
  }
  doSaveSequential(e, t, n, i) {
    return this.saveSequentializer.run(e, (async () => {
      if (this.isResolved() && !t.skipSaveParticipants && this.workingCopyFileService.hasSaveParticipants) try {
        if (t.reason === 2 && typeof this.lastContentChangeFromUndoRedo == "number") {
          const o = Date.now() - this.lastContentChangeFromUndoRedo;
          o < Rnn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD && (await $l(Rnn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD - o));
        }
        if (!i.token.isCancellationRequested) {
          this.ignoreSaveFromSaveParticipants = !0;
          try {
            await this.workingCopyFileService.runSaveParticipants(this, {
              reason: t.reason ?? 1,
              savedFrom: t.from
            }, n, i.token);
          } catch (o) {
            Ia(o) && !i.token.isCancellationRequested && i.cancel();
          } finally {
            this.ignoreSaveFromSaveParticipants = !1;
          }
        }
      } catch (o) {
        this.logService.error(`[stored file working copy] runSaveParticipants(${e}) - resulted in an error: ${o.toString()}`, this.resource.toString(), this.typeId);
      }
      if (i.token.isCancellationRequested || this.isDisposed() || !this.isResolved()) return;
      e = this.versionId, this.inErrorMode = !1, n.report({
        message: k(13472, null)
      }), this.trace(`doSave(${e}) - before write()`);
      const r = al(this.lastResolvedFileStat),
        s = this;
      return this.saveSequentializer.run(e, (async () => {
        try {
          const o = {
            mtime: r.mtime,
            etag: t.ignoreModifiedSince || !this.filesConfigurationService.preventSaveConflicts(r.resource) ? rve : r.etag,
            unlock: t.writeUnlock
          };
          let a;
          if (typeof s.model.save == "function") try {
            a = await s.model.save(o, i.token);
          } catch (c) {
            if (i.token.isCancellationRequested) return;
            throw c;
          } else {
            const c = await Pk(s.model.snapshot(1, i.token), i.token);
            if (i.token.isCancellationRequested) return;
            i.dispose(), t?.writeElevated && this.elevatedFileService.isSupported(r.resource) ? a = await this.elevatedFileService.writeFileElevated(r.resource, al(c), o) : a = await this.fileService.writeFile(r.resource, al(c), o);
          }
          this.handleSaveSuccess(a, e, t);
        } catch (o) {
          this.handleSaveError(o, e, t);
        }
      })(), () => i.cancel());
    })(), () => i.cancel());
  }
  handleSaveSuccess(e, t, n) {
    this.updateLastResolvedFileStat(e), t === this.versionId ? (this.trace(`handleSaveSuccess(${t}) - setting dirty to false because versionId did not change`), this.setDirty(!1)) : this.trace(`handleSaveSuccess(${t}) - not setting dirty to false because versionId did change meanwhile`), this.setOrphaned(!1), this._onDidSave.fire({
      reason: n.reason,
      stat: e,
      source: n.source
    });
  }
  handleSaveError(e, t, n) {
    if ((n.ignoreErrorHandler ? this.logService.trace : this.logService.error).apply(this.logService, [`[stored file working copy] handleSaveError(${t}) - exit - resulted in a save error: ${e.toString()}`, this.resource.toString(), this.typeId]), n.ignoreErrorHandler) throw e;
    this.setDirty(!0), this.inErrorMode = !0, e.fileOperationResult === 3 && (this.inConflictMode = !0), this.doHandleSaveError(e, n), this._onDidSaveError.fire();
  }
  doHandleSaveError(e, t) {
    const n = e,
      i = [];
    let r;
    if (n.fileOperationResult === 3) r = k(13473, null, this.name), i.push(uh({
      id: "fileWorkingCopy.overwrite",
      label: k(13474, null),
      run: () => this.save({
        ...t,
        ignoreModifiedSince: !0,
        reason: 1
      })
    })), i.push(uh({
      id: "fileWorkingCopy.revert",
      label: k(13475, null),
      run: () => this.revert()
    }));else {
      const o = n.fileOperationResult === 5,
        a = o && n.options?.unlock,
        c = n.fileOperationResult === 6,
        l = this.elevatedFileService.isSupported(this.resource);
      cki(e) && i.push(...e.actions), l && (c || a) ? i.push(uh({
        id: "fileWorkingCopy.saveElevated",
        label: k(a ? Ho ? 13476 : 13477 : Ho ? 13478 : 13479, null),
        run: () => {
          this.save({
            ...t,
            writeElevated: !0,
            writeUnlock: a,
            reason: 1
          });
        }
      })) : o ? i.push(uh({
        id: "fileWorkingCopy.unlock",
        label: k(13480, null),
        run: () => this.save({
          ...t,
          writeUnlock: !0,
          reason: 1
        })
      })) : i.push(uh({
        id: "fileWorkingCopy.retry",
        label: k(13481, null),
        run: () => this.save({
          ...t,
          reason: 1
        })
      })), i.push(uh({
        id: "fileWorkingCopy.saveAs",
        label: k(13482, null),
        run: async () => {
          const u = this.workingCopyEditorService.findEditor(this);
          u && ((await this.editorService.save(u, {
            saveAs: !0,
            reason: 1
          })).success || this.doHandleSaveError(e, t));
        }
      })), i.push(uh({
        id: "fileWorkingCopy.revert",
        label: k(13483, null),
        run: () => this.revert()
      })), o ? a && l ? r = Ho ? k(13484, null, this.name) : k(13485, null, this.name) : r = k(13486, null, this.name) : l && c ? r = Ho ? k(13487, null, this.name) : k(13488, null, this.name) : r = k(13489, null, this.name, Rg(e, !1));
    }
    const s = this.notificationService.notify({
      id: `${vC(this.resource.toString())}`,
      severity: _i.Error,
      message: r,
      actions: {
        primary: i
      }
    });
    this.saveErrorListeners.clear(), this.saveErrorListeners.add(It.once(It.any(this.onDidSave, this.onDidRevert))(() => s.close())), this.saveErrorListeners.add(It.once(s.onDidClose)(() => this.saveErrorListeners.clear()));
  }
  updateLastResolvedFileStat(e) {
    const t = this.isReadonly();
    this.lastResolvedFileStat ? this.lastResolvedFileStat.mtime <= e.mtime ? this.lastResolvedFileStat = e : this.lastResolvedFileStat = {
      ...this.lastResolvedFileStat,
      readonly: e.readonly,
      locked: e.locked
    } : this.lastResolvedFileStat = e, this.isReadonly() !== t && this._onDidChangeReadonly.fire();
  }
  async revert(e) {
    if (!this.isResolved() || !this.dirty && !e?.force) return;
    this.trace("revert()");
    const t = this.dirty,
      n = this.doSetDirty(!1);
    if (!e?.soft) try {
      await this.forceResolveFromFile();
    } catch (r) {
      if (r.fileOperationResult !== 1) throw n(), r;
    }
    this._onDidRevert.fire(), t && this._onDidChangeDirty.fire();
  }
  hasState(e) {
    switch (e) {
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
  async joinState(e) {
    return this.saveSequentializer.running;
  }
  isReadonly() {
    return this.filesConfigurationService.isReadonly(this.resource, this.lastResolvedFileStat);
  }
  trace(e) {
    this.logService.trace(`[stored file working copy] ${e}`, this.resource.toString(), this.typeId);
  }
  dispose() {
    this.trace("dispose()"), this.inConflictMode = !1, this.inErrorMode = !1, this._model = void 0, super.dispose();
  }
};
Rnn.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD = 500, Rnn = re([C(5, Mi), C(6, Gn), C(7, RH), C(8, Zw), C(9, wH), C(10, VM), C(11, pi), C(12, ome), C(13, hn), C(14, Ann), C(15, Om)], Rnn), lc(), gn(), Wi(), Nd(), Qt(), xu(), Xn(), Ui(), ul(), Lr(), rQ(), I(), Ct(), we(), lc(), gn(), Wi(), Xn(), rQ();
var iTr = class extends Ee {
  constructor(e, t, n) {
    super(), this.fileService = e, this.logService = t, this.workingCopyBackupService = n, this._onDidCreate = this._register(new be()), this.onDidCreate = this._onDidCreate.event, this.mapResourceToWorkingCopy = new $c(), this.mapResourceToDisposeListener = new $c();
  }
  has(e) {
    return this.mapResourceToWorkingCopy.has(e);
  }
  add(e, t) {
    this.get(e) !== t && (this.mapResourceToWorkingCopy.set(e, t), this.mapResourceToDisposeListener.get(e)?.dispose(), this.mapResourceToDisposeListener.set(e, t.onWillDispose(() => this.remove(e))), this._onDidCreate.fire(t));
  }
  remove(e) {
    const t = this.mapResourceToDisposeListener.get(e);
    return t && (Oo(t), this.mapResourceToDisposeListener.delete(e)), this.mapResourceToWorkingCopy.delete(e);
  }
  get workingCopies() {
    return [...this.mapResourceToWorkingCopy.values()];
  }
  get(e) {
    return this.mapResourceToWorkingCopy.get(e);
  }
  dispose() {
    super.dispose(), this.mapResourceToWorkingCopy.clear(), Oo(this.mapResourceToDisposeListener.values()), this.mapResourceToDisposeListener.clear();
  }
  async destroy() {
    try {
      await Lm.settled(this.workingCopies.map(async e => {
        e.isDirty() && (await this.saveWithFallback(e));
      }));
    } catch (e) {
      this.logService.error(e);
    }
    Oo(this.mapResourceToWorkingCopy.values()), this.dispose();
  }
  async saveWithFallback(e) {
    let t = !1;
    try {
      t = await e.save();
    } catch {}
    if (!t || e.isDirty()) {
      const n = await this.workingCopyBackupService.resolve(e);
      n && (await this.fileService.writeFile(e.resource, n.value, {
        unlock: !0
      }));
    }
  }
};
iTr = re([C(0, Mi), C(1, Gn), C(2, wH)], iTr), tr(), $i(), aE(), gL(), qn(), ii(), bp();
var tSa = class extends iTr {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(n, s, a), this.workingCopyTypeId = e, this.modelFactory = t, this.lifecycleService = i, this.labelService = r, this.workingCopyFileService = o, this.uriIdentityService = c, this.filesConfigurationService = l, this.workingCopyService = u, this.notificationService = h, this.workingCopyEditorService = p, this.editorService = g, this.elevatedFileService = f, this.progressService = v, this._onDidResolve = this._register(new be()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeOrphaned = this._register(new be()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidSaveError = this._register(new be()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this._onDidRemove = this._register(new be()), this.onDidRemove = this._onDidRemove.event, this.mapResourceToWorkingCopyListeners = new $c(), this.mapResourceToPendingWorkingCopyResolve = new $c(), this.workingCopyResolveQueue = this._register(new n_n()), this.mapCorrelationIdToWorkingCopiesToRestore = new Map(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(e => this.onDidChangeFileSystemProviderCapabilities(e))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(e => this.onDidChangeFileSystemProviderRegistrations(e))), this._register(this.workingCopyFileService.onWillRunWorkingCopyFileOperation(e => this.onWillRunWorkingCopyFileOperation(e))), this._register(this.workingCopyFileService.onDidFailWorkingCopyFileOperation(e => this.onDidFailWorkingCopyFileOperation(e))), this._register(this.workingCopyFileService.onDidRunWorkingCopyFileOperation(e => this.onDidRunWorkingCopyFileOperation(e))), Fl ? this._register(this.lifecycleService.onBeforeShutdown(e => e.veto(this.onBeforeShutdownWeb(), "veto.fileWorkingCopyManager"))) : this._register(this.lifecycleService.onWillShutdown(e => e.join(this.onWillShutdownDesktop(), {
      id: "join.fileWorkingCopyManager",
      label: k(13490, null)
    })));
  }
  onBeforeShutdownWeb() {
    return !!this.workingCopies.some(e => e.hasState(2));
  }
  async onWillShutdownDesktop() {
    let e;
    for (; (e = this.workingCopies.filter(t => t.hasState(2))).length > 0;) await Lm.settled(e.map(t => t.joinState(2)));
  }
  onDidChangeFileSystemProviderCapabilities(e) {
    this.queueWorkingCopyReloads(e.scheme);
  }
  onDidChangeFileSystemProviderRegistrations(e) {
    e.added && this.queueWorkingCopyReloads(e.scheme);
  }
  onDidFilesChange(e) {
    this.queueWorkingCopyReloads(e);
  }
  queueWorkingCopyReloads(e) {
    for (const t of this.workingCopies) {
      if (t.isDirty()) continue;
      let n = !1;
      typeof e == "string" ? n = e === t.resource.scheme : n = e.contains(t.resource, 0, 1), n && this.queueWorkingCopyReload(t);
    }
  }
  queueWorkingCopyReload(e) {
    this.workingCopyResolveQueue.queueSize(e.resource) <= 1 && this.workingCopyResolveQueue.queueFor(e.resource, async () => {
      try {
        await this.reload(e);
      } catch (n) {
        this.logService.error(n);
      }
    });
  }
  onWillRunWorkingCopyFileOperation(e) {
    (e.operation === 2 || e.operation === 3) && e.waitUntil((async () => {
      const t = [];
      for (const {
        source: n,
        target: i
      } of e.files) if (n) {
        if (this.uriIdentityService.extUri.isEqual(n, i)) continue;
        const r = [];
        for (const s of this.workingCopies) this.uriIdentityService.extUri.isEqualOrParent(s.resource, n) && r.push(s);
        for (const s of r) {
          const o = s.resource;
          let a;
          this.uriIdentityService.extUri.isEqual(o, n) ? a = i : a = Zr(i, o.path.substr(n.path.length + 1)), t.push({
            source: o,
            target: a,
            snapshot: s.isDirty() ? await s.model?.snapshot(1, ur.None) : void 0
          });
        }
      }
      this.mapCorrelationIdToWorkingCopiesToRestore.set(e.correlationId, t);
    })());
  }
  onDidFailWorkingCopyFileOperation(e) {
    if (e.operation === 2 || e.operation === 3) {
      const t = this.mapCorrelationIdToWorkingCopiesToRestore.get(e.correlationId);
      if (t) {
        this.mapCorrelationIdToWorkingCopiesToRestore.delete(e.correlationId);
        for (const n of t) n.snapshot && this.get(n.source)?.markModified();
      }
    }
  }
  onDidRunWorkingCopyFileOperation(e) {
    switch (e.operation) {
      case 0:
        e.waitUntil((async () => {
          for (const {
            target: t
          } of e.files) {
            const n = this.get(t);
            n && !n.isDisposed() && (await n.revert());
          }
        })());
        break;
      case 2:
      case 3:
        e.waitUntil((async () => {
          const t = this.mapCorrelationIdToWorkingCopiesToRestore.get(e.correlationId);
          t && (this.mapCorrelationIdToWorkingCopiesToRestore.delete(e.correlationId), await Lm.settled(t.map(async n => {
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
  async reload(e) {
    await this.joinPendingResolves(e.resource), !(e.isDirty() || e.isDisposed() || !this.has(e.resource)) && (await this.doResolve(e, {
      reload: {
        async: !1
      }
    }));
  }
  async resolve(e, t) {
    const n = this.joinPendingResolves(e);
    return n && (await n), this.doResolve(e, t);
  }
  async doResolve(e, t) {
    let n, i;
    Ae.isUri(e) ? (i = e, n = this.get(i)) : (i = e.resource, n = e);
    let r,
      s = !1;
    const o = {
      contents: t?.contents,
      forceReadFromFile: t?.reload?.force,
      limits: t?.limits
    };
    n ? t?.contents ? r = n.resolve(o) : t?.reload ? t.reload.async ? (r = Promise.resolve(), (async () => {
      try {
        await n.resolve(o);
      } catch (a) {
        n.isDisposed() || Vr(a);
      }
    })()) : r = n.resolve(o) : r = Promise.resolve() : (s = !0, n = new Rnn(this.workingCopyTypeId, i, this.labelService.getUriBasenameLabel(i), this.modelFactory, async a => {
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
  joinPendingResolves(e) {
    if (this.mapResourceToPendingWorkingCopyResolve.get(e)) return this.doJoinPendingResolves(e);
  }
  async doJoinPendingResolves(e) {
    let t;
    for (; this.mapResourceToPendingWorkingCopyResolve.has(e);) {
      const n = this.mapResourceToPendingWorkingCopyResolve.get(e);
      if (n === t) return;
      t = n;
      try {
        await n;
      } catch {}
    }
  }
  registerWorkingCopy(e) {
    const t = new We();
    t.add(e.onDidResolve(() => this._onDidResolve.fire(e))), t.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire(e))), t.add(e.onDidChangeReadonly(() => this._onDidChangeReadonly.fire(e))), t.add(e.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire(e))), t.add(e.onDidSaveError(() => this._onDidSaveError.fire(e))), t.add(e.onDidSave(n => this._onDidSave.fire({
      workingCopy: e,
      ...n
    }))), t.add(e.onDidRevert(() => this._onDidRevert.fire(e))), this.mapResourceToWorkingCopyListeners.set(e.resource, t);
  }
  remove(e) {
    const t = super.remove(e),
      n = this.mapResourceToWorkingCopyListeners.get(e);
    return n && (Oo(n), this.mapResourceToWorkingCopyListeners.delete(e)), t && this._onDidRemove.fire(e), t;
  }
  canDispose(e) {
    return e.isDisposed() || !this.mapResourceToPendingWorkingCopyResolve.has(e.resource) && !e.isDirty() ? !0 : this.doCanDispose(e);
  }
  async doCanDispose(e) {
    const t = this.joinPendingResolves(e.resource);
    return t ? (await t, this.canDispose(e)) : e.isDirty() ? (await It.toPromise(e.onDidChangeDirty), this.canDispose(e)) : !0;
  }
  dispose() {
    super.dispose(), this.mapResourceToPendingWorkingCopyResolve.clear(), Oo(this.mapResourceToWorkingCopyListeners.values()), this.mapResourceToWorkingCopyListeners.clear();
  }
};
tSa = re([C(2, Mi), C(3, Ed), C(4, pc), C(5, Gn), C(6, RH), C(7, wH), C(8, xa), C(9, Zw), C(10, VM), C(11, pi), C(12, ome), C(13, hn), C(14, Ann), C(15, Om)], tSa), I(), Ct(), we(), gL(), Lr(), gn(), Xn(), rQ(), LCe();
var Mnn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.typeId = e, this.resource = t, this.name = n, this.hasAssociatedFilePath = i, this.isScratchpad = r, this.initialContents = s, this.modelFactory = o, this.saveDelegate = a, this.workingCopyBackupService = l, this.logService = u, this._model = void 0, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.capabilities = this.isScratchpad ? 6 : 2, this.modified = this.hasAssociatedFilePath || !!(this.initialContents && this.initialContents.markModified !== !1), this._register(c.registerWorkingCopy(this));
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
  setModified(e) {
    this.modified !== e && (this.modified = e, this.isScratchpad || this._onDidChangeDirty.fire());
  }
  async resolve() {
    if (this.trace("resolve()"), this.isResolved()) {
      this.trace("resolve() - exit (already resolved)");
      return;
    }
    let e;
    const t = await this.workingCopyBackupService.resolve(this);
    t ? (this.trace("resolve() - with backup"), e = t.value) : this.initialContents?.value ? (this.trace("resolve() - with initial contents"), e = this.initialContents.value) : (this.trace("resolve() - empty"), e = cUg()), await this.doCreateModel(e), this.setModified(this.hasAssociatedFilePath || !!t || !!(this.initialContents && this.initialContents.markModified !== !1)), (t || this.initialContents) && this._onDidChangeContent.fire();
  }
  async doCreateModel(e) {
    this.trace("doCreateModel()"), this._model = this._register(await this.modelFactory.createModel(this.resource, e, ur.None)), this.installModelListeners(this._model);
  }
  installModelListeners(e) {
    this._register(e.onDidChangeContent(t => this.onModelContentChanged(t))), this._register(e.onWillDispose(() => this.dispose()));
  }
  onModelContentChanged(e) {
    !this.hasAssociatedFilePath && e.isInitial ? this.setModified(!1) : this.setModified(!0), this._onDidChangeContent.fire();
  }
  isResolved() {
    return !!this.model;
  }
  get backupDelay() {
    return this.model?.configuration?.backupDelay;
  }
  async backup(e) {
    let t;
    return this.isResolved() ? t = await Pk(this.model.snapshot(2, e), e) : this.initialContents && (t = this.initialContents.value), {
      content: t
    };
  }
  async save(e) {
    this.trace("save()");
    const t = await this.saveDelegate(this, e);
    return t && this._onDidSave.fire({
      reason: e?.reason,
      source: e?.source
    }), t;
  }
  async revert() {
    this.trace("revert()"), this.setModified(!1), this._onDidRevert.fire(), this.dispose();
  }
  dispose() {
    this.trace("dispose()"), this._onWillDispose.fire(), super.dispose();
  }
  trace(e) {
    this.logService.trace(`[untitled file working copy] ${e}`, this.resource.toString(), this.typeId);
  }
};
Mnn = re([C(8, VM), C(9, wH), C(10, Gn)], Mnn), I(), we(), Qt(), Ct(), hi(), gL(), xu(), Xn(), rQ(), Wi(), lc();
var nSa = class extends iTr {
  constructor(e, t, n, i, r, s, o, a) {
    super(i, s, o), this.workingCopyTypeId = e, this.modelFactory = t, this.saveDelegate = n, this.labelService = r, this.workingCopyService = a, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onWillDispose = this._register(new be()), this.onWillDispose = this._onWillDispose.event, this.mapResourceToWorkingCopyListeners = new $c();
  }
  async resolve(e) {
    const t = this.doCreateOrGet(e);
    return await t.resolve(), t;
  }
  doCreateOrGet(e = Object.create(null)) {
    const t = this.massageOptions(e);
    if (t.untitledResource) {
      const n = this.get(t.untitledResource);
      if (n) return n;
    }
    return this.doCreate(t);
  }
  massageOptions(e) {
    const t = Object.create(null);
    return e.associatedResource ? (t.untitledResource = Ae.from({
      scheme: ft.untitled,
      authority: e.associatedResource.authority,
      fragment: e.associatedResource.fragment,
      path: e.associatedResource.path,
      query: e.associatedResource.query
    }), t.associatedResource = e.associatedResource) : (e.untitledResource?.scheme === ft.untitled && (t.untitledResource = e.untitledResource), t.isScratchpad = e.isScratchpad), t.contents = e.contents, t;
  }
  doCreate(e) {
    let t = e.untitledResource;
    if (!t) {
      let i = 1;
      do t = Ae.from({
        scheme: ft.untitled,
        path: e.isScratchpad ? `Scratchpad-${i}` : `Untitled-${i}`,
        query: this.workingCopyTypeId ? `typeId=${this.workingCopyTypeId}` : void 0
      }), i++; while (this.has(t));
    }
    const n = new Mnn(this.workingCopyTypeId, t, this.labelService.getUriBasenameLabel(t), !!e.associatedResource, !!e.isScratchpad, e.contents, this.modelFactory, this.saveDelegate, this.workingCopyService, this.workingCopyBackupService, this.logService);
    return this.registerWorkingCopy(n), n;
  }
  registerWorkingCopy(e) {
    const t = new We();
    t.add(e.onDidChangeDirty(() => this._onDidChangeDirty.fire(e))), t.add(e.onWillDispose(() => this._onWillDispose.fire(e))), this.mapResourceToWorkingCopyListeners.set(e.resource, t), this.add(e.resource, e), e.isDirty() && this._onDidChangeDirty.fire(e);
  }
  remove(e) {
    const t = super.remove(e),
      n = this.mapResourceToWorkingCopyListeners.get(e);
    return n && (Oo(n), this.mapResourceToWorkingCopyListeners.delete(e)), t;
  }
  dispose() {
    super.dispose(), Oo(this.mapResourceToWorkingCopyListeners.values()), this.mapResourceToWorkingCopyListeners.clear();
  }
  notifyDidSave(e, t) {
    this._onDidSave.fire({
      source: e,
      target: t
    });
  }
};
nSa = re([C(3, Mi), C(4, pc), C(5, Gn), C(6, wH), C(7, VM)], nSa), xu(), Xn(), tr(), $i(), aE(), Nd(), rQ(), gL(), hi(), OEe(), Si(), oc(), bp();