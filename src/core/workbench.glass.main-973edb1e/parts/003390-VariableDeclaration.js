var X3e = class extends OMe {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
    super(r, i, h, p), this.resource = t, this.preferredEncoding = e, this.preferredLanguageId = n, this.fileService = s, this.textFileService = o, this.workingCopyBackupService = a, this.logService = l, this.workingCopyService = c, this.filesConfigurationService = u, this.labelService = d, this.pathService = f, this.extensionService = g, this.progressService = _, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidResolve = this._register(new Ze()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSaveError = this._register(new Ze()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeEncoding = this._register(new Ze()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidChangeOrphaned = this._register(new Ze()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.typeId = _xt, this.capabilities = 0, this.versionId = 0, this.ignoreDirtyOnModelContentChange = !1, this.ignoreSaveFromSaveParticipants = !1, this.lastModelContentChangeFromUndoRedo = void 0, this.saveSequentializer = new Syr(), this.dirty = !1, this.inConflictMode = !1, this.inOrphanMode = !1, this.inErrorMode = !1, this.hasEncodingSetExplicitly = !1, this.name = Yu(this.labelService.getUriLabel(this.resource)), this.resourceHasExtension = !!Iu.extname(this.resource), this._register(this.workingCopyService.registerWorkingCopy(this)), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(t => this.onDidFilesChange(t))), this._register(this.filesConfigurationService.onDidChangeFilesAssociation(() => this.onDidChangeFilesAssociation())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()));
  }
  async onDidFilesChange(t) {
    let e = !1,
      n;
    if (this.inOrphanMode ? t.contains(this.resource, 1) && (n = !1, e = !0) : t.contains(this.resource, 2) && (n = !0, e = !0), e && this.inOrphanMode !== n) {
      let i = !1;
      n && (await pd(100, Qs.None), this.isDisposed() ? i = !0 : i = !(await this.fileService.exists(this.resource))), this.inOrphanMode !== i && !this.isDisposed() && this.setOrphaned(i);
    }
  }
  setOrphaned(t) {
    this.inOrphanMode !== t && (this.inOrphanMode = t, this._onDidChangeOrphaned.fire());
  }
  onDidChangeFilesAssociation() {
    if (!this.isResolved()) return;
    const t = this.getFirstLineText(this.textEditorModel),
      e = this.getOrCreateLanguage(this.resource, this.languageService, this.preferredLanguageId, t);
    this.textEditorModel.setLanguage(e);
  }
  setLanguageId(t, e) {
    super.setLanguageId(t, e), this.preferredLanguageId = t;
  }
  async backup(t) {
    let e;
    this.lastResolvedFileStat && (e = {
      mtime: this.lastResolvedFileStat.mtime,
      ctime: this.lastResolvedFileStat.ctime,
      size: this.lastResolvedFileStat.size,
      etag: this.lastResolvedFileStat.etag,
      orphaned: this.inOrphanMode
    });
    const n = await this.textFileService.getEncodedReadable(this.resource, this.createSnapshot() ?? void 0, {
      encoding: UG
    });
    return {
      meta: e,
      content: n
    };
  }
  async revert(t) {
    if (!this.isResolved()) return;
    const e = this.dirty,
      n = this.doSetDirty(!1);
    if (!t?.soft) try {
      await this.forceResolveFromFile();
    } catch (r) {
      if (r.fileOperationResult !== 1) throw n(), r;
    }
    this._onDidRevert.fire(), e && this._onDidChangeDirty.fire();
  }
  async resolve(t) {
    if (this.trace("resolve() - enter"), ad("code/willResolveTextFileEditorModel"), this.isDisposed()) {
      this.trace("resolve() - exit - without resolving because model is disposed");
      return;
    }
    if (!t?.contents && (this.dirty || this.saveSequentializer.isRunning())) {
      this.trace("resolve() - exit - without resolving because model is dirty or being saved");
      return;
    }
    await this.doResolve(t), ad("code/didResolveTextFileEditorModel");
  }
  async doResolve(t) {
    if (t?.contents) return this.resolveFromBuffer(t.contents, t);
    if (!(!this.isResolved() && (await this.resolveFromBackup(t)))) return this.resolveFromFile(t);
  }
  async resolveFromBuffer(t, e) {
    this.trace("resolveFromBuffer()");
    let n, i, r, s;
    try {
      const a = await this.fileService.stat(this.resource);
      n = a.mtime, i = a.ctime, r = a.size, s = a.etag, this.setOrphaned(!1);
    } catch (a) {
      n = Date.now(), i = Date.now(), r = 0, s = SAe, this.setOrphaned(a.fileOperationResult === 1);
    }
    const o = await this.textFileService.encoding.getPreferredWriteEncoding(this.resource, this.preferredEncoding);
    this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: n,
      ctime: i,
      size: r,
      etag: s,
      value: t,
      encoding: o.encoding,
      readonly: !1,
      locked: !1
    }, !0, e);
  }
  async resolveFromBackup(t) {
    const e = await this.workingCopyBackupService.resolve(this);
    let n = UG;
    return e && (n = (await this.textFileService.encoding.getPreferredWriteEncoding(this.resource, this.preferredEncoding)).encoding), !this.isResolved() ? e ? (await this.doResolveFromBackup(e, n, t), !0) : !1 : (this.trace("resolveFromBackup() - exit - without resolving because previously new model got created meanwhile"), !0);
  }
  async doResolveFromBackup(t, e, n) {
    this.trace("doResolveFromBackup()");
    const i = await aW(t.value);
    if (await fCb(this.fileService, this.resource, i)) {
      this.trace("doResolveFromBackup() - stale backup matches disk, resolving cleanly from disk");
      try {
        await this.resolveFromFile(n), await this.workingCopyBackupService.discardBackup(this);
        return;
      } catch {
        this.trace("doResolveFromBackup() - disk resolve failed, falling back to backup");
      }
    }
    const {
      readonly: r,
      locked: s
    } = await gCb(this.fileService, this.resource);
    this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: t.meta ? t.meta.mtime : Date.now(),
      ctime: t.meta ? t.meta.ctime : Date.now(),
      size: t.meta ? t.meta.size : 0,
      etag: t.meta ? t.meta.etag : SAe,
      value: await FXo(await this.textFileService.getDecodedStream(this.resource, nbt(i), {
        encoding: UG
      })),
      encoding: e,
      readonly: r,
      locked: s
    }, !0, n), t.meta?.orphaned && this.setOrphaned(!0);
  }
  async resolveFromFile(t) {
    this.trace("resolveFromFile()");
    const e = t?.forceReadFromFile,
      n = this.isResolved() || t?.allowBinary;
    let i;
    e ? i = SAe : this.lastResolvedFileStat && (i = this.lastResolvedFileStat.etag);
    const r = this.versionId,
      s = this.getReadLimits(t);
    try {
      const o = await this.textFileService.readStream(this.resource, {
        acceptTextOnly: !n,
        etag: i,
        encoding: this.preferredEncoding,
        limits: s
      });
      if (this.setOrphaned(!1), r !== this.versionId) {
        this.trace("resolveFromFile() - exit - without resolving because model content changed");
        return;
      }
      return this.resolveFromContent(o, !1, t);
    } catch (o) {
      const a = o.fileOperationResult;
      if (this.setOrphaned(a === 1), this.isResolved() && a === 2) {
        o instanceof Cmn && this.updateLastResolvedFileStat(o.stat);
        return;
      }
      if (this.isResolved() && a === 1 && !e) return;
      throw o;
    }
  }
  getReadLimits(t) {
    return this.isResolved() || t?.reason !== 2 || typeof t?.limits?.size == "number" ? t?.limits : {
      ...t?.limits,
      size: X3e.referenceResolveSizeLimit
    };
  }
  resolveFromContent(t, e, n) {
    if (this.trace("resolveFromContent() - enter"), this.isDisposed()) {
      this.trace("resolveFromContent() - exit - because model is disposed");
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
    });
    const i = this.contentEncoding;
    this.contentEncoding = t.encoding, this.preferredEncoding ? this.updatePreferredEncoding(this.contentEncoding) : i !== this.contentEncoding && this._onDidChangeEncoding.fire(), this.textEditorModel ? this.doUpdateTextModel(t.value) : this.doCreateTextModel(t.resource, t.value, n?.skipLspSync), this.setDirty(!!e), this._onDidResolve.fire(n?.reason ?? 3);
  }
  doCreateTextModel(t, e, n) {
    this.trace("doCreateTextModel()");
    const i = this.createTextEditorModel(e, t, this.preferredLanguageId, n);
    this.installModelListeners(i), this.autoDetectLanguage();
  }
  doUpdateTextModel(t) {
    this.trace("doUpdateTextModel()"), this.ignoreDirtyOnModelContentChange = !0;
    try {
      this.updateTextEditorModel(t, this.preferredLanguageId);
    } finally {
      this.ignoreDirtyOnModelContentChange = !1;
    }
  }
  installModelListeners(t) {
    this._register(t.onDidChangeContent(e => this.onModelContentChanged(t, e.isUndoing || e.isRedoing))), this._register(t.onDidChangeLanguage(() => this.onMaybeShouldChangeEncoding())), super.installModelListeners(t);
  }
  onModelContentChanged(t, e) {
    if (this.trace("onModelContentChanged() - enter"), this.versionId++, this.trace(`onModelContentChanged() - new versionId ${this.versionId}`), e && (this.lastModelContentChangeFromUndoRedo = Date.now()), !this.ignoreDirtyOnModelContentChange && !this.isReadonly()) if (t.getAlternativeVersionId() === this.bufferSavedVersionId) {
      this.trace("onModelContentChanged() - model content changed back to last saved version");
      const n = this.dirty;
      this.setDirty(!1), n && this._onDidRevert.fire();
    } else this.trace("onModelContentChanged() - model content changed and marked as dirty"), this.setDirty(!0);
    this._onDidChangeContent.fire(), this.autoDetectLanguage();
  }
  async autoDetectLanguage() {
    await this.extensionService?.whenInstalledExtensionsRegistered();
    const t = this.getLanguageId();
    if (this.resource.scheme === this.pathService.defaultUriScheme && (!t || t === oR) && !this.resourceHasExtension) return super.autoDetectLanguage();
  }
  async forceResolveFromFile() {
    this.isDisposed() || (await this.textFileService.files.resolve(this.resource, {
      reload: {
        async: !1
      },
      forceReadFromFile: !0
    }));
  }
  isDirty() {
    return this.dirty;
  }
  isModified() {
    return this.isDirty();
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
      r = this.bufferSavedVersionId;
    return t ? this.dirty = !0 : (this.dirty = !1, this.inConflictMode = !1, this.inErrorMode = !1, this.updateSavedVersionId()), () => {
      this.dirty = e, this.inConflictMode = n, this.inErrorMode = i, this.bufferSavedVersionId = r;
    };
  }
  async save(t = Object.create(null)) {
    return this.isResolved() ? this.isReadonly() ? (this.trace("save() - ignoring request for readonly resource"), !1) : (this.hasState(3) || this.hasState(5)) && (t.reason === 2 || t.reason === 3 || t.reason === 4) ? (this.trace("save() - ignoring auto save request for model that is in conflict or error"), !1) : this.lastResolvedFileStat?.locked && (t.reason === 2 || t.reason === 3 || t.reason === 4) && (await this.refreshLockedStateFromDisk(), this.lastResolvedFileStat?.locked) ? (this.trace("save() - ignoring non-explicit save request for model that is write-locked on disk"), !1) : (this.trace("save() - enter"), await this.doSave(t), this.trace("save() - exit"), this.hasState(0)) : !1;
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
    this.isResolved() && this.textEditorModel.pushStackElement();
    const n = new Al();
    return this.progressService.withProgress({
      title: D(13035, null, this.name),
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
      if (this.isResolved() && !e.skipSaveParticipants) try {
        if (e.reason === 2 && typeof this.lastModelContentChangeFromUndoRedo == "number") {
          const o = Date.now() - this.lastModelContentChangeFromUndoRedo;
          o < X3e.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD && (await pd(X3e.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD - o));
        }
        if (!i.token.isCancellationRequested) {
          this.ignoreSaveFromSaveParticipants = !0;
          try {
            await this.textFileService.files.runSaveParticipants(this, {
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
        this.logService.error(`[text file model] runSaveParticipants(${t}) - resulted in an error: ${o.toString()}`, this.resource.toString());
      }
      if (i.token.isCancellationRequested || (i.dispose(), this.isDisposed()) || !this.isResolved()) return;
      t = this.versionId, this.inErrorMode = !1, n.report({
        message: D(13036, null)
      }), this.trace(`doSave(${t}) - before write()`);
      const r = Pd(this.lastResolvedFileStat),
        s = this;
      return this.saveSequentializer.run(t, (async () => {
        try {
          const o = await this.textFileService.write(r.resource, s.createSnapshot(), {
            mtime: r.mtime,
            encoding: this.getEncoding(),
            etag: e.ignoreModifiedSince || !this.filesConfigurationService.preventSaveConflicts(r.resource, s.getLanguageId()) ? SAe : r.etag,
            unlock: e.writeUnlock,
            writeElevated: e.writeElevated
          });
          this.handleSaveSuccess(o, t, e);
        } catch (o) {
          this.handleSaveError(o, t, e);
        }
      })());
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
    if ((n.ignoreErrorHandler ? this.logService.trace : this.logService.error).apply(this.logService, [`[text file model] handleSaveError(${e}) - exit - resulted in a save error: ${t.toString()}`, this.resource.toString()]), n.ignoreErrorHandler) throw t;
    this.setDirty(!0), this.inErrorMode = !0, t.fileOperationResult === 3 && (this.inConflictMode = !0), this.textFileService.files.saveErrorHandler.onSaveError(t, this, n), this._onDidSaveError.fire();
  }
  updateSavedVersionId() {
    this.isResolved() && (this.bufferSavedVersionId = this.textEditorModel.getAlternativeVersionId());
  }
  updateLastResolvedFileStat(t) {
    const e = this.isReadonly();
    this.lastResolvedFileStat ? this.lastResolvedFileStat.mtime <= t.mtime ? this.lastResolvedFileStat = t : this.lastResolvedFileStat = {
      ...this.lastResolvedFileStat,
      readonly: t.readonly,
      locked: t.locked
    } : this.lastResolvedFileStat = t, this.isReadonly() !== e && this._onDidChangeReadonly.fire();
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
        return this.inOrphanMode;
      case 2:
        return this.saveSequentializer.isRunning();
      case 0:
        return !this.dirty;
    }
  }
  async joinState(t) {
    return this.saveSequentializer.running;
  }
  getLanguageId() {
    return this.textEditorModel ? this.textEditorModel.getLanguageId() : this.preferredLanguageId;
  }
  async onMaybeShouldChangeEncoding() {
    if (this.hasEncodingSetExplicitly) {
      this.trace("onMaybeShouldChangeEncoding() - ignoring because encoding was set explicitly");
      return;
    }
    if (this.contentEncoding === NVe || this.contentEncoding === bxt || this.contentEncoding === yxt) {
      this.trace("onMaybeShouldChangeEncoding() - ignoring because content encoding has a BOM");
      return;
    }
    const {
      encoding: t
    } = await this.textFileService.encoding.getPreferredReadEncoding(this.resource);
    if (typeof t != "string" || !this.isNewEncoding(t)) {
      this.trace(`onMaybeShouldChangeEncoding() - ignoring because preferred encoding ${t} is not new`);
      return;
    }
    if (this.isDirty()) {
      this.trace("onMaybeShouldChangeEncoding() - ignoring because model is dirty");
      return;
    }
    return this.logService.info(`Adjusting encoding based on configured language override to '${t}' for ${this.resource.toString(!0)}.`), this.forceResolveFromFile();
  }
  setEncoding(t, e) {
    return this.hasEncodingSetExplicitly = !0, this.setEncodingInternal(t, e);
  }
  async setEncodingInternal(t, e) {
    if (e === 0) this.updatePreferredEncoding(t), this.isDirty() || (this.versionId++, this.setDirty(!0)), this.inConflictMode || (await this.save({
      source: X3e.TEXTFILE_SAVE_ENCODING_SOURCE
    }));else {
      if (!this.isNewEncoding(t)) return;
      this.isDirty() && !this.inConflictMode && (await this.save()), this.updatePreferredEncoding(t), await this.forceResolveFromFile();
    }
  }
  updatePreferredEncoding(t) {
    this.isNewEncoding(t) && (this.preferredEncoding = t, this._onDidChangeEncoding.fire());
  }
  isNewEncoding(t) {
    return !(this.preferredEncoding === t || !this.preferredEncoding && this.contentEncoding === t);
  }
  getEncoding() {
    return this.preferredEncoding || this.contentEncoding;
  }
  trace(t) {
    this.logService.trace(`[text file model] ${t}`, this.resource.toString());
  }
  isResolved() {
    return !!this.textEditorModel;
  }
  isReadonly() {
    return this.filesConfigurationService.isReadonly(this.resource, this.lastResolvedFileStat);
  }
  dispose() {
    this.trace("dispose()"), this.inConflictMode = !1, this.inOrphanMode = !1, this.inErrorMode = !1, super.dispose();
  }
};
X3e.TEXTFILE_SAVE_ENCODING_SOURCE = NW.registerSource("textFileEncoding.source", D(13034, null)), X3e.referenceResolveSizeLimit = 256 * _A.MB, X3e.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD = 500, X3e = Ae([F(3, Dh), F(4, ld), F(5, Vr), F(6, lv), F(7, mme), F(8, Ni), F(9, i5), F(10, gT), F(11, Kp), F(12, RVe), F(13, Q1), F(14, yd), F(15, nd), F(16, HS)], X3e), fs(), Un(), rB(), E(), Ep(), Pm(), Ve(), rB(), pAr();
var U$c = class extends at {
  constructor(t, e, n) {
    super(), this._modelService = t, this._textModelService = e, this._undoRedoService = n, this._register(this._modelService.onModelRemoved(i => {
      const r = this._undoRedoService.getElements(i.uri);
      if (!(r.past.length === 0 && r.future.length === 0)) {
        for (const s of r.past) s instanceof ali && s.setDelegate(this);
        for (const s of r.future) s instanceof ali && s.setDelegate(this);
      }
    }));
  }
  prepareUndoRedo(t) {
    const e = t.getMissingModels();
    if (e.length === 0) return at.None;
    const n = e.map(async i => {
      try {
        return await this._textModelService.createModelReference(i);
      } catch {
        return at.None;
      }
    });
    return Promise.all(n).then(i => ({
      dispose: () => Bc(i)
    }));
  }
};
U$c = Ae([F(0, ld), F(1, zh), F(2, N8)], U$c), zp(), aAl();
var j$c = class extends Rpn {
  constructor(t, e, n, i) {
    super(), this.instantiationService = t, this.textFileService = e, this.fileService = n, this.modelService = i, this.providers = new Map(), this.modelsToDispose = new Map();
  }
  createReferencedObject(t, e) {
    return this.doCreateReferencedObject(t, void 0, e);
  }
  async doCreateReferencedObject(t, e, n) {
    const i = st.parse(t),
      r = this.modelsToDispose.get(t);
    if (this.modelsToDispose.delete(t), i.scheme === Mt.untitled) {
      const s = await this.textFileService.untitled.resolve({
        untitledResource: i
      });
      if (this.ensureResolvedModel(s, t)) return s;
    }
    if (this.fileService.hasProvider(i)) {
      const s = await this.textFileService.files.resolve(i, {
        reason: 2,
        skipLspSync: n
      });
      if (this.ensureResolvedModel(s, t)) return s;
    }
    if (i.scheme === Mt.inMemory || this.providers.has(i.scheme)) {
      await this.ensureResolvedTextModelContent(i);
      let s;
      if (r) try {
        s = await r;
      } catch {}
      if (s || (s = this.instantiationService.createInstance(uDi, i)), this.ensureResolvedModel(s, t)) return s;
    }
    if (!e) return await this.fileService.activateProvider(i.scheme), this.doCreateReferencedObject(t, !0, n);
    throw new Error(`Unable to resolve resource ${t}`);
  }
  ensureResolvedModel(t, e) {
    if (rc1(t)) return !0;
    throw new Error(`Unable to resolve resource ${e}`);
  }
  destroyReferencedObject(t, e) {
    this.modelsToDispose.set(t, e), (async () => {
      try {
        const n = await e;
        if (!this.modelsToDispose.has(t) || (n instanceof X3e ? await this.textFileService.files.canDispose(n) : n instanceof aye && (await this.textFileService.untitled.canDispose(n)), !this.modelsToDispose.has(t))) return;
        n.dispose();
      } catch {} finally {
        this.modelsToDispose.delete(t);
      }
    })();
  }
  registerTextModelContentProvider(t, e) {
    let n = this.providers.get(t);
    return n || (n = [], this.providers.set(t, n)), n.unshift(e), On(() => {
      const i = this.providers.get(t);
      if (!i) return;
      const r = i.indexOf(e);
      r !== -1 && (i.splice(r, 1), i.length === 0 && this.providers.delete(t));
    });
  }
  hasTextModelContentProvider(t) {
    return this.providers.get(t) !== void 0;
  }
  clearProviders() {
    this.providers.clear();
  }
  async ensureResolvedTextModelContent(t) {
    if (t.scheme === Mt.inMemory && this.modelService.getModel(t)) return;
    const e = this.providers.get(t.scheme) || [];
    for (const n of e) if (await n.provideTextContent(t)) return;
    throw new Error(`Unable to resolve text model content for resource ${t.toString()}`);
  }
};
j$c = Ae([F(0, _n), F(1, lv), F(2, Vr), F(3, ld)], j$c);
var $$c = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.instantiationService = t, this.fileService = e, this.undoRedoService = n, this.modelService = i, this.uriIdentityService = r, this._resourceModelCollection = void 0, this._asyncModelCollection = void 0, this._register(new U$c(this.modelService, this, this.undoRedoService)), this.setupNotebookCellChecker();
  }
  get resourceModelCollection() {
    return this._resourceModelCollection || (this._resourceModelCollection = this.instantiationService.createInstance(j$c)), this._resourceModelCollection;
  }
  get asyncModelCollection() {
    return this._asyncModelCollection || (this._asyncModelCollection = new Epd(this.resourceModelCollection)), this._asyncModelCollection;
  }
  setupNotebookCellChecker() {
    const t = this.fileService.registerNotebookCellChecker?.(async e => {
      try {
        return (await this.createModelReference(e)).dispose(), !0;
      } catch {
        return !1;
      }
    });
    t && this._register(t);
  }
  async createModelReference(t, e) {
    t = this.uriIdentityService.asCanonicalUri(t);
    const n = await this.asyncModelCollection.acquire(t.toString(), e);
    return !e && n.object instanceof X3e && n.object.textEditorModel.skipLSPSync && this.modelService.syncModelWithLSP(n.object.textEditorModel), n;
  }
  registerTextModelContentProvider(t, e) {
    return this.resourceModelCollection.registerTextModelContentProvider(t, e);
  }
  dispose() {
    this._resourceModelCollection?.clearProviders(), super.dispose();
  }
  canHandleResource(t) {
    return this.fileService.hasProvider(t) || t.scheme === Mt.untitled || t.scheme === Mt.inMemory ? !0 : this.resourceModelCollection.hasTextModelContentProvider(t.scheme);
  }
};
$$c = Ae([F(0, _n), F(1, Vr), F(2, N8), F(3, ld), F(4, rh)], $$c), Cn(zh, $$c, 1), E(), ho(), Xn(), qt(), JR(), Ve(), hu(), Rr(), Eo(), Sn(), A0(), ur(), fs(), US(), Un(), kt(), zp(), wr(), qx(), E(), cd(), OV(), Ve(), er(), To(), qt(), Nd(), ho(), hu(), sp();
var Csn = class extends at {
  constructor(t, e, n) {
    super(), this.editorGroupService = e, this.storageService = n, this.keyMap = new Map(), this.mostRecentEditorsMap = new Obr(), this.editorsPerResourceCounter = new od(), this._onDidMostRecentlyActiveEditorsChange = this._register(new Ze()), this.onDidMostRecentlyActiveEditorsChange = this._onDidMostRecentlyActiveEditorsChange.event, this.editorGroupsContainer = t ?? e, this.isScoped = !!t, this.registerListeners(), this.loadState();
  }
  get count() {
    return this.mostRecentEditorsMap.size;
  }
  get editors() {
    return [...this.mostRecentEditorsMap.values()];
  }
  hasEditor(t) {
    return this.editorsPerResourceCounter.get(t.resource)?.has(this.toIdentifier(t)) ?? !1;
  }
  hasEditors(t) {
    return this.editorsPerResourceCounter.has(t);
  }
  toIdentifier(t, e) {
    return typeof t != "string" ? this.toIdentifier(t.typeId, t.editorId) : e ? `${t}/${e}` : t;
  }
  registerListeners() {
    this._register(this.editorGroupsContainer.onDidAddGroup(t => this.onGroupAdded(t))), this._register(this.editorGroupService.onDidChangeEditorPartOptions(t => this.onDidChangeEditorPartOptions(t))), this._register(this.storageService.onWillSaveState(() => this.saveState()));
  }
  onGroupAdded(t) {
    const e = t.getEditors(0);
    for (let n = e.length - 1; n >= 0; n--) this.addMostRecentEditor(t, e[n], !1, !0);
    this.editorGroupsContainer.activeGroup === t && t.activeEditor && this.addMostRecentEditor(t, t.activeEditor, !0, !1), this.registerGroupListeners(t);
  }
  registerGroupListeners(t) {
    const e = new Pt();
    e.add(t.onDidModelChange(n => {
      switch (n.kind) {
        case 0:
          {
            this.editorGroupsContainer.activeGroup === t && t.activeEditor && this.addMostRecentEditor(t, t.activeEditor, !0, !1);
            break;
          }
        case 5:
          {
            n.editor && (this.addMostRecentEditor(t, n.editor, !1, !0), this.ensureOpenedEditorsLimit({
              groupId: t.id,
              editor: n.editor
            }, t.id));
            break;
          }
      }
    })), e.add(t.onDidCloseEditor(n => {
      this.removeMostRecentEditor(t, n.editor);
    })), e.add(t.onDidActiveEditorChange(n => {
      n.editor && this.addMostRecentEditor(t, n.editor, this.editorGroupsContainer.activeGroup === t, !1);
    })), sn.once(t.onWillDispose)(() => Bc(e));
  }
  onDidChangeEditorPartOptions(t) {
    if (!Jh(t.newPartOptions.limit, t.oldPartOptions.limit)) {
      const e = this.editorGroupsContainer.activeGroup;
      let n;
      e.activeEditor && (n = {
        editor: e.activeEditor,
        groupId: e.id
      }), this.ensureOpenedEditorsLimit(n);
    }
  }
  addMostRecentEditor(t, e, n, i) {
    const r = this.ensureKey(t, e),
      s = this.mostRecentEditorsMap.first;
    n || !s ? this.mostRecentEditorsMap.set(r, r, s ? r$e.AsOld : void 0) : (this.mostRecentEditorsMap.set(r, r, r$e.AsOld), this.mostRecentEditorsMap.set(s, s, r$e.AsOld)), i && this.updateEditorResourcesMap(e, !0), this._onDidMostRecentlyActiveEditorsChange.fire();
  }
  updateEditorResourcesMap(t, e) {
    let n, i, r;
    if (t instanceof pC ? (n = t.primary.resource, i = t.primary.typeId, r = t.primary.editorId) : (n = t.resource, i = t.typeId, r = t.editorId), !n) return;
    const s = this.toIdentifier(i, r);
    if (e) {
      let o = this.editorsPerResourceCounter.get(n);
      o || (o = new Map(), this.editorsPerResourceCounter.set(n, o)), o.set(s, (o.get(s) ?? 0) + 1);
    } else {
      const o = this.editorsPerResourceCounter.get(n);
      if (o) {
        const a = o.get(s) ?? 0;
        a > 1 ? o.set(s, a - 1) : (o.delete(s), o.size === 0 && this.editorsPerResourceCounter.delete(n));
      }
    }
  }
  removeMostRecentEditor(t, e) {
    this.updateEditorResourcesMap(e, !1);
    const n = this.findKey(t, e);
    if (n) {
      this.mostRecentEditorsMap.delete(n);
      const i = this.keyMap.get(t.id);
      i && i.delete(n.editor) && i.size === 0 && this.keyMap.delete(t.id), this._onDidMostRecentlyActiveEditorsChange.fire();
    }
  }
  findKey(t, e) {
    const n = this.keyMap.get(t.id);
    if (n) return n.get(e);
  }
  ensureKey(t, e) {
    let n = this.keyMap.get(t.id);
    n || (n = new Map(), this.keyMap.set(t.id, n));
    let i = n.get(e);
    return i || (i = {
      groupId: t.id,
      editor: e
    }, n.set(e, i)), i;
  }
  async ensureOpenedEditorsLimit(t, e) {
    if (!this.editorGroupService.partOptions.limit?.enabled || typeof this.editorGroupService.partOptions.limit.value != "number" || this.editorGroupService.partOptions.limit.value <= 0) return;
    const n = this.editorGroupService.partOptions.limit.value;
    if (this.editorGroupService.partOptions.limit?.perEditorGroup) {
      if (typeof e == "number") {
        const i = this.editorGroupsContainer.getGroup(e);
        i && (await this.doEnsureOpenedEditorsLimit(n, i.getEditors(0).map(r => ({
          editor: r,
          groupId: e
        })), t));
      } else for (const i of this.editorGroupsContainer.groups) await this.ensureOpenedEditorsLimit(t, i.id);
    } else await this.doEnsureOpenedEditorsLimit(n, [...this.mostRecentEditorsMap.values()], t);
  }
  async doEnsureOpenedEditorsLimit(t, e, n) {
    let i;
    if (this.editorGroupService.partOptions.limit?.excludeDirty ? i = e.filter(({
      editor: a
    }) => !(a.isDirty() && !a.isSaving() || a.hasCapability(512))) : i = e, t >= i.length) return;
    const r = i.reverse().filter(({
      editor: a,
      groupId: l
    }) => !(a.isDirty() && !a.isSaving() || a.hasCapability(512) || n && a === n.editor && l === n.groupId || this.editorGroupsContainer.getGroup(l)?.isSticky(a)));
    let s = i.length - t;
    const o = new Map();
    for (const {
      groupId: a,
      editor: l
    } of r) {
      let c = o.get(a);
      if (c || (c = [], o.set(a, c)), c.push(l), s--, s === 0) break;
    }
    for (const [a, l] of o) {
      const c = this.editorGroupsContainer.getGroup(a);
      c && (await c.closeEditors(l, {
        preserveFocus: !0
      }));
    }
  }
  saveState() {
    this.isScoped || (this.mostRecentEditorsMap.isEmpty() ? this.storageService.remove(Csn.STORAGE_KEY, 1) : this.storageService.store(Csn.STORAGE_KEY, JSON.stringify(this.serialize()), 1, 1));
  }
  serialize() {
    const t = Ui.as(Vv.EditorFactory),
      e = [...this.mostRecentEditorsMap.values()],
      n = new Map();
    return {
      entries: xm(e.map(({
        editor: i,
        groupId: r
      }) => {
        const s = this.editorGroupsContainer.getGroup(r);
        if (!s) return;
        let o = n.get(s);
        o || (o = s.getEditors(1).filter(l => t.getEditorSerializer(l)?.canSerialize(l)), n.set(s, o));
        const a = o.indexOf(i);
        if (a !== -1) return {
          groupId: r,
          index: a
        };
      }))
    };
  }
  async loadState() {
    (this.editorGroupsContainer === this.editorGroupService.mainPart || this.editorGroupsContainer === this.editorGroupService) && (await this.editorGroupService.whenReady);
    let t = !1;
    if (!this.isScoped) {
      const e = this.storageService.get(Csn.STORAGE_KEY, 1);
      e && (t = !0, this.deserialize(JSON.parse(e)));
    }
    if (!t) {
      const e = this.editorGroupsContainer.getGroups(1);
      for (let n = e.length - 1; n >= 0; n--) {
        const i = e[n],
          r = i.getEditors(0);
        for (let s = r.length - 1; s >= 0; s--) this.addMostRecentEditor(i, r[s], !0, !0);
      }
    }
    for (const e of this.editorGroupsContainer.groups) this.registerGroupListeners(e);
  }
  deserialize(t) {
    const e = [];
    for (const {
      groupId: n,
      index: i
    } of t.entries) {
      const r = this.editorGroupsContainer.getGroup(n);
      if (!r) continue;
      const s = r.getEditorByIndex(i);
      if (!s) continue;
      const o = this.ensureKey(r, s);
      e.push([o, o]), this.updateEditorResourcesMap(s, !0);
    }
    this.mostRecentEditorsMap.fromJSON(e);
  }
};
Csn.STORAGE_KEY = "editors.mru", Csn = Ae([F(1, wa), F(2, yi)], Csn), aDi(), cd(), Fle(), BO(), OV(), bd(), vxt(), Nd(), LF(), $o(), _J();