var $Se = class extends Lye {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(r, i, p, g), this.resource = e, this.preferredEncoding = t, this.preferredLanguageId = n, this.fileService = s, this.textFileService = o, this.workingCopyBackupService = a, this.logService = c, this.workingCopyService = l, this.filesConfigurationService = u, this.labelService = h, this.pathService = f, this.extensionService = v, this.progressService = b, this._onDidChangeContent = this._register(new be()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidResolve = this._register(new be()), this.onDidResolve = this._onDidResolve.event, this._onDidChangeDirty = this._register(new be()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidSaveError = this._register(new be()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new be()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new be()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeEncoding = this._register(new be()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this._onDidChangeOrphaned = this._register(new be()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidChangeReadonly = this._register(new be()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this.typeId = Yrt, this.capabilities = 0, this.versionId = 0, this.ignoreDirtyOnModelContentChange = !1, this.ignoreSaveFromSaveParticipants = !1, this.lastModelContentChangeFromUndoRedo = void 0, this.saveSequentializer = new Nyi(), this.dirty = !1, this.inConflictMode = !1, this.inOrphanMode = !1, this.inErrorMode = !1, this.hasEncodingSetExplicitly = !1, this.name = du(this.labelService.getUriLabel(this.resource)), this.resourceHasExtension = !!Sl.extname(this.resource), this._register(this.workingCopyService.registerWorkingCopy(this)), this.registerListeners();
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(e => this.onDidFilesChange(e))), this._register(this.filesConfigurationService.onDidChangeFilesAssociation(() => this.onDidChangeFilesAssociation())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeReadonly.fire()));
  }
  async onDidFilesChange(e) {
    let t = !1,
      n;
    if (this.inOrphanMode ? e.contains(this.resource, 1) && (n = !1, t = !0) : e.contains(this.resource, 2) && (n = !0, t = !0), t && this.inOrphanMode !== n) {
      let i = !1;
      n && (await $l(100, ur.None), this.isDisposed() ? i = !0 : i = !(await this.fileService.exists(this.resource))), this.inOrphanMode !== i && !this.isDisposed() && this.setOrphaned(i);
    }
  }
  setOrphaned(e) {
    this.inOrphanMode !== e && (this.inOrphanMode = e, this._onDidChangeOrphaned.fire());
  }
  onDidChangeFilesAssociation() {
    if (!this.isResolved()) return;
    const e = this.getFirstLineText(this.textEditorModel),
      t = this.getOrCreateLanguage(this.resource, this.languageService, this.preferredLanguageId, e);
    this.textEditorModel.setLanguage(t);
  }
  setLanguageId(e, t) {
    super.setLanguageId(e, t), this.preferredLanguageId = e;
  }
  async backup(e) {
    let t;
    this.lastResolvedFileStat && (t = {
      mtime: this.lastResolvedFileStat.mtime,
      ctime: this.lastResolvedFileStat.ctime,
      size: this.lastResolvedFileStat.size,
      etag: this.lastResolvedFileStat.etag,
      orphaned: this.inOrphanMode
    });
    const n = await this.textFileService.getEncodedReadable(this.resource, this.createSnapshot() ?? void 0, {
      encoding: I4
    });
    return {
      meta: t,
      content: n
    };
  }
  async revert(e) {
    if (!this.isResolved()) return;
    const t = this.dirty,
      n = this.doSetDirty(!1);
    if (!e?.soft) try {
      await this.forceResolveFromFile();
    } catch (r) {
      if (r.fileOperationResult !== 1) throw n(), r;
    }
    this._onDidRevert.fire(), t && this._onDidChangeDirty.fire();
  }
  async resolve(e) {
    if (this.trace("resolve() - enter"), Vl("code/willResolveTextFileEditorModel"), this.isDisposed()) {
      this.trace("resolve() - exit - without resolving because model is disposed");
      return;
    }
    if (!e?.contents && (this.dirty || this.saveSequentializer.isRunning())) {
      this.trace("resolve() - exit - without resolving because model is dirty or being saved");
      return;
    }
    await this.doResolve(e), Vl("code/didResolveTextFileEditorModel");
  }
  async doResolve(e) {
    if (e?.contents) return this.resolveFromBuffer(e.contents, e);
    if (!(!this.isResolved() && (await this.resolveFromBackup(e)))) return this.resolveFromFile(e);
  }
  async resolveFromBuffer(e, t) {
    this.trace("resolveFromBuffer()");
    let n, i, r, s;
    try {
      const a = await this.fileService.stat(this.resource);
      n = a.mtime, i = a.ctime, r = a.size, s = a.etag, this.setOrphaned(!1);
    } catch (a) {
      n = Date.now(), i = Date.now(), r = 0, s = rve, this.setOrphaned(a.fileOperationResult === 1);
    }
    const o = await this.textFileService.encoding.getPreferredWriteEncoding(this.resource, this.preferredEncoding);
    this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: n,
      ctime: i,
      size: r,
      etag: s,
      value: e,
      encoding: o.encoding,
      readonly: !1,
      locked: !1
    }, !0, t);
  }
  async resolveFromBackup(e) {
    const t = await this.workingCopyBackupService.resolve(this);
    let n = I4;
    return t && (n = (await this.textFileService.encoding.getPreferredWriteEncoding(this.resource, this.preferredEncoding)).encoding), !this.isResolved() ? t ? (await this.doResolveFromBackup(t, n, e), !0) : !1 : (this.trace("resolveFromBackup() - exit - without resolving because previously new model got created meanwhile"), !0);
  }
  async doResolveFromBackup(e, t, n) {
    this.trace("doResolveFromBackup()");
    const i = await b6(e.value);
    if (await zfm(this.fileService, this.resource, i)) {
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
    } = await Kfm(this.fileService, this.resource);
    this.resolveFromContent({
      resource: this.resource,
      name: this.name,
      mtime: e.meta ? e.meta.mtime : Date.now(),
      ctime: e.meta ? e.meta.ctime : Date.now(),
      size: e.meta ? e.meta.size : 0,
      etag: e.meta ? e.meta.etag : rve,
      value: await hCi(await this.textFileService.getDecodedStream(this.resource, nMe(i), {
        encoding: I4
      })),
      encoding: t,
      readonly: r,
      locked: s
    }, !0, n), e.meta?.orphaned && this.setOrphaned(!0);
  }
  async resolveFromFile(e) {
    this.trace("resolveFromFile()");
    const t = e?.forceReadFromFile,
      n = this.isResolved() || e?.allowBinary;
    let i;
    t ? i = rve : this.lastResolvedFileStat && (i = this.lastResolvedFileStat.etag);
    const r = this.versionId,
      s = this.getReadLimits(e);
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
      return this.resolveFromContent(o, !1, e);
    } catch (o) {
      const a = o.fileOperationResult;
      if (this.setOrphaned(a === 1), this.isResolved() && a === 2) {
        o instanceof dBt && this.updateLastResolvedFileStat(o.stat);
        return;
      }
      if (this.isResolved() && a === 1 && !t) return;
      throw o;
    }
  }
  getReadLimits(e) {
    return this.isResolved() || e?.reason !== 2 || typeof e?.limits?.size == "number" ? e?.limits : {
      ...e?.limits,
      size: $Se.referenceResolveSizeLimit
    };
  }
  resolveFromContent(e, t, n) {
    if (this.trace("resolveFromContent() - enter"), this.isDisposed()) {
      this.trace("resolveFromContent() - exit - because model is disposed");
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
    });
    const i = this.contentEncoding;
    this.contentEncoding = e.encoding, this.preferredEncoding ? this.updatePreferredEncoding(this.contentEncoding) : i !== this.contentEncoding && this._onDidChangeEncoding.fire(), this.textEditorModel ? this.doUpdateTextModel(e.value) : this.doCreateTextModel(e.resource, e.value, n?.skipLspSync), this.setDirty(!!t), this._onDidResolve.fire(n?.reason ?? 3);
  }
  doCreateTextModel(e, t, n) {
    this.trace("doCreateTextModel()");
    const i = this.createTextEditorModel(t, e, this.preferredLanguageId, n);
    this.installModelListeners(i), this.autoDetectLanguage();
  }
  doUpdateTextModel(e) {
    this.trace("doUpdateTextModel()"), this.ignoreDirtyOnModelContentChange = !0;
    try {
      this.updateTextEditorModel(e, this.preferredLanguageId);
    } finally {
      this.ignoreDirtyOnModelContentChange = !1;
    }
  }
  installModelListeners(e) {
    this._register(e.onDidChangeContent(t => this.onModelContentChanged(e, t.isUndoing || t.isRedoing))), this._register(e.onDidChangeLanguage(() => this.onMaybeShouldChangeEncoding())), super.installModelListeners(e);
  }
  onModelContentChanged(e, t) {
    if (this.trace("onModelContentChanged() - enter"), this.versionId++, this.trace(`onModelContentChanged() - new versionId ${this.versionId}`), t && (this.lastModelContentChangeFromUndoRedo = Date.now()), !this.ignoreDirtyOnModelContentChange && !this.isReadonly()) if (e.getAlternativeVersionId() === this.bufferSavedVersionId) {
      this.trace("onModelContentChanged() - model content changed back to last saved version");
      const n = this.dirty;
      this.setDirty(!1), n && this._onDidRevert.fire();
    } else this.trace("onModelContentChanged() - model content changed and marked as dirty"), this.setDirty(!0);
    this._onDidChangeContent.fire(), this.autoDetectLanguage();
  }
  async autoDetectLanguage() {
    await this.extensionService?.whenInstalledExtensionsRegistered();
    const e = this.getLanguageId();
    if (this.resource.scheme === this.pathService.defaultUriScheme && (!e || e === ky) && !this.resourceHasExtension) return super.autoDetectLanguage();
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
  setDirty(e) {
    if (!this.isResolved()) return;
    const t = this.dirty;
    this.doSetDirty(e), e !== t && this._onDidChangeDirty.fire();
  }
  doSetDirty(e) {
    const t = this.dirty,
      n = this.inConflictMode,
      i = this.inErrorMode,
      r = this.bufferSavedVersionId;
    return e ? this.dirty = !0 : (this.dirty = !1, this.inConflictMode = !1, this.inErrorMode = !1, this.updateSavedVersionId()), () => {
      this.dirty = t, this.inConflictMode = n, this.inErrorMode = i, this.bufferSavedVersionId = r;
    };
  }
  async save(e = Object.create(null)) {
    return this.isResolved() ? this.isReadonly() ? (this.trace("save() - ignoring request for readonly resource"), !1) : (this.hasState(3) || this.hasState(5)) && (e.reason === 2 || e.reason === 3 || e.reason === 4) ? (this.trace("save() - ignoring auto save request for model that is in conflict or error"), !1) : this.lastResolvedFileStat?.locked && (e.reason === 2 || e.reason === 3 || e.reason === 4) && (await this.refreshLockedStateFromDisk(), this.lastResolvedFileStat?.locked) ? (this.trace("save() - ignoring non-explicit save request for model that is write-locked on disk"), !1) : (this.trace("save() - enter"), await this.doSave(e), this.trace("save() - exit"), this.hasState(0)) : !1;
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
    this.isResolved() && this.textEditorModel.pushStackElement();
    const n = new So();
    return this.progressService.withProgress({
      title: k(13035, null, this.name),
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
      if (this.isResolved() && !t.skipSaveParticipants) try {
        if (t.reason === 2 && typeof this.lastModelContentChangeFromUndoRedo == "number") {
          const o = Date.now() - this.lastModelContentChangeFromUndoRedo;
          o < $Se.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD && (await $l($Se.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD - o));
        }
        if (!i.token.isCancellationRequested) {
          this.ignoreSaveFromSaveParticipants = !0;
          try {
            await this.textFileService.files.runSaveParticipants(this, {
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
        this.logService.error(`[text file model] runSaveParticipants(${e}) - resulted in an error: ${o.toString()}`, this.resource.toString());
      }
      if (i.token.isCancellationRequested || (i.dispose(), this.isDisposed()) || !this.isResolved()) return;
      e = this.versionId, this.inErrorMode = !1, n.report({
        message: k(13036, null)
      }), this.trace(`doSave(${e}) - before write()`);
      const r = al(this.lastResolvedFileStat),
        s = this;
      return this.saveSequentializer.run(e, (async () => {
        try {
          const o = await this.textFileService.write(r.resource, s.createSnapshot(), {
            mtime: r.mtime,
            encoding: this.getEncoding(),
            etag: t.ignoreModifiedSince || !this.filesConfigurationService.preventSaveConflicts(r.resource, s.getLanguageId()) ? rve : r.etag,
            unlock: t.writeUnlock,
            writeElevated: t.writeElevated
          });
          this.handleSaveSuccess(o, e, t);
        } catch (o) {
          this.handleSaveError(o, e, t);
        }
      })());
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
    if ((n.ignoreErrorHandler ? this.logService.trace : this.logService.error).apply(this.logService, [`[text file model] handleSaveError(${t}) - exit - resulted in a save error: ${e.toString()}`, this.resource.toString()]), n.ignoreErrorHandler) throw e;
    this.setDirty(!0), this.inErrorMode = !0, e.fileOperationResult === 3 && (this.inConflictMode = !0), this.textFileService.files.saveErrorHandler.onSaveError(e, this, n), this._onDidSaveError.fire();
  }
  updateSavedVersionId() {
    this.isResolved() && (this.bufferSavedVersionId = this.textEditorModel.getAlternativeVersionId());
  }
  updateLastResolvedFileStat(e) {
    const t = this.isReadonly();
    this.lastResolvedFileStat ? this.lastResolvedFileStat.mtime <= e.mtime ? this.lastResolvedFileStat = e : this.lastResolvedFileStat = {
      ...this.lastResolvedFileStat,
      readonly: e.readonly,
      locked: e.locked
    } : this.lastResolvedFileStat = e, this.isReadonly() !== t && this._onDidChangeReadonly.fire();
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
        return this.inOrphanMode;
      case 2:
        return this.saveSequentializer.isRunning();
      case 0:
        return !this.dirty;
    }
  }
  async joinState(e) {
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
    if (this.contentEncoding === x2e || this.contentEncoding === Xrt || this.contentEncoding === Zrt) {
      this.trace("onMaybeShouldChangeEncoding() - ignoring because content encoding has a BOM");
      return;
    }
    const {
      encoding: e
    } = await this.textFileService.encoding.getPreferredReadEncoding(this.resource);
    if (typeof e != "string" || !this.isNewEncoding(e)) {
      this.trace(`onMaybeShouldChangeEncoding() - ignoring because preferred encoding ${e} is not new`);
      return;
    }
    if (this.isDirty()) {
      this.trace("onMaybeShouldChangeEncoding() - ignoring because model is dirty");
      return;
    }
    return this.logService.info(`Adjusting encoding based on configured language override to '${e}' for ${this.resource.toString(!0)}.`), this.forceResolveFromFile();
  }
  setEncoding(e, t) {
    return this.hasEncodingSetExplicitly = !0, this.setEncodingInternal(e, t);
  }
  async setEncodingInternal(e, t) {
    if (t === 0) this.updatePreferredEncoding(e), this.isDirty() || (this.versionId++, this.setDirty(!0)), this.inConflictMode || (await this.save({
      source: $Se.TEXTFILE_SAVE_ENCODING_SOURCE
    }));else {
      if (!this.isNewEncoding(e)) return;
      this.isDirty() && !this.inConflictMode && (await this.save()), this.updatePreferredEncoding(e), await this.forceResolveFromFile();
    }
  }
  updatePreferredEncoding(e) {
    this.isNewEncoding(e) && (this.preferredEncoding = e, this._onDidChangeEncoding.fire());
  }
  isNewEncoding(e) {
    return !(this.preferredEncoding === e || !this.preferredEncoding && this.contentEncoding === e);
  }
  getEncoding() {
    return this.preferredEncoding || this.contentEncoding;
  }
  trace(e) {
    this.logService.trace(`[text file model] ${e}`, this.resource.toString());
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
$Se.TEXTFILE_SAVE_ENCODING_SOURCE = U5.registerSource("textFileEncoding.source", k(13034, null)), $Se.referenceResolveSizeLimit = 256 * zT.MB, $Se.UNDO_REDO_SAVE_PARTICIPANTS_AUTO_SAVE_THROTTLE_THRESHOLD = 500, $Se = re([C(3, gc), C(4, yc), C(5, Mi), C(6, tm), C(7, wH), C(8, Gn), C(9, VM), C(10, Zw), C(11, pc), C(12, Ape), C(13, Cm), C(14, ql), C(15, Ua), C(16, Om)], $Se), Wi(), Mn(), zP(), I(), Gl(), jl(), we(), zP(), pyn();
var pma = class extends Ee {
  constructor(e, t, n) {
    super(), this._modelService = e, this._textModelService = t, this._undoRedoService = n, this._register(this._modelService.onModelRemoved(i => {
      const r = this._undoRedoService.getElements(i.uri);
      if (!(r.past.length === 0 && r.future.length === 0)) {
        for (const s of r.past) s instanceof mft && s.setDelegate(this);
        for (const s of r.future) s instanceof mft && s.setDelegate(this);
      }
    }));
  }
  prepareUndoRedo(e) {
    const t = e.getMissingModels();
    if (t.length === 0) return Ee.None;
    const n = t.map(async i => {
      try {
        return await this._textModelService.createModelReference(i);
      } catch {
        return Ee.None;
      }
    });
    return Promise.all(n).then(i => ({
      dispose: () => Oo(i)
    }));
  }
};
pma = re([C(0, yc), C(1, wc), C(2, qP)], pma), ul(), v4o();
var mma = class extends K5e {
  constructor(e, t, n, i) {
    super(), this.instantiationService = e, this.textFileService = t, this.fileService = n, this.modelService = i, this.providers = new Map(), this.modelsToDispose = new Map();
  }
  createReferencedObject(e, t) {
    return this.doCreateReferencedObject(e, void 0, t);
  }
  async doCreateReferencedObject(e, t, n) {
    const i = Ae.parse(e),
      r = this.modelsToDispose.get(e);
    if (this.modelsToDispose.delete(e), i.scheme === ft.untitled) {
      const s = await this.textFileService.untitled.resolve({
        untitledResource: i
      });
      if (this.ensureResolvedModel(s, e)) return s;
    }
    if (this.fileService.hasProvider(i)) {
      const s = await this.textFileService.files.resolve(i, {
        reason: 2,
        skipLspSync: n
      });
      if (this.ensureResolvedModel(s, e)) return s;
    }
    if (i.scheme === ft.inMemory || this.providers.has(i.scheme)) {
      await this.ensureResolvedTextModelContent(i);
      let s;
      if (r) try {
        s = await r;
      } catch {}
      if (s || (s = this.instantiationService.createInstance(x8n, i)), this.ensureResolvedModel(s, e)) return s;
    }
    if (!t) return await this.fileService.activateProvider(i.scheme), this.doCreateReferencedObject(e, !0, n);
    throw new Error(`Unable to resolve resource ${e}`);
  }
  ensureResolvedModel(e, t) {
    if (M7g(e)) return !0;
    throw new Error(`Unable to resolve resource ${t}`);
  }
  destroyReferencedObject(e, t) {
    this.modelsToDispose.set(e, t), (async () => {
      try {
        const n = await t;
        if (!this.modelsToDispose.has(e) || (n instanceof $Se ? await this.textFileService.files.canDispose(n) : n instanceof Eae && (await this.textFileService.untitled.canDispose(n)), !this.modelsToDispose.has(e))) return;
        n.dispose();
      } catch {} finally {
        this.modelsToDispose.delete(e);
      }
    })();
  }
  registerTextModelContentProvider(e, t) {
    let n = this.providers.get(e);
    return n || (n = [], this.providers.set(e, n)), n.unshift(t), en(() => {
      const i = this.providers.get(e);
      if (!i) return;
      const r = i.indexOf(t);
      r !== -1 && (i.splice(r, 1), i.length === 0 && this.providers.delete(e));
    });
  }
  hasTextModelContentProvider(e) {
    return this.providers.get(e) !== void 0;
  }
  clearProviders() {
    this.providers.clear();
  }
  async ensureResolvedTextModelContent(e) {
    if (e.scheme === ft.inMemory && this.modelService.getModel(e)) return;
    const t = this.providers.get(e.scheme) || [];
    for (const n of t) if (await n.provideTextContent(e)) return;
    throw new Error(`Unable to resolve text model content for resource ${e.toString()}`);
  }
};
mma = re([C(0, wt), C(1, tm), C(2, Mi), C(3, yc)], mma);
var gma = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.instantiationService = e, this.fileService = t, this.undoRedoService = n, this.modelService = i, this.uriIdentityService = r, this._resourceModelCollection = void 0, this._asyncModelCollection = void 0, this._register(new pma(this.modelService, this, this.undoRedoService)), this.setupNotebookCellChecker();
  }
  get resourceModelCollection() {
    return this._resourceModelCollection || (this._resourceModelCollection = this.instantiationService.createInstance(mma)), this._resourceModelCollection;
  }
  get asyncModelCollection() {
    return this._asyncModelCollection || (this._asyncModelCollection = new its(this.resourceModelCollection)), this._asyncModelCollection;
  }
  setupNotebookCellChecker() {
    const e = this.fileService.registerNotebookCellChecker?.(async t => {
      try {
        return (await this.createModelReference(t)).dispose(), !0;
      } catch {
        return !1;
      }
    });
    e && this._register(e);
  }
  async createModelReference(e, t) {
    e = this.uriIdentityService.asCanonicalUri(e);
    const n = await this.asyncModelCollection.acquire(e.toString(), t);
    return !t && n.object instanceof $Se && n.object.textEditorModel.skipLSPSync && this.modelService.syncModelWithLSP(n.object.textEditorModel), n;
  }
  registerTextModelContentProvider(e, t) {
    return this.resourceModelCollection.registerTextModelContentProvider(e, t);
  }
  dispose() {
    this._resourceModelCollection?.clearProviders(), super.dispose();
  }
  canHandleResource(e) {
    return this.fileService.hasProvider(e) || e.scheme === ft.untitled || e.scheme === ft.inMemory ? !0 : this.resourceModelCollection.hasTextModelContentProvider(e.scheme);
  }
};
gma = re([C(0, wt), C(1, Mi), C(2, qP), C(3, yc), C(4, xa)], gma), un(wc, gma, 1), I(), br(), gn(), Ct(), wI(), we(), lc(), Ui(), Ir(), Qt(), Dv(), Sn(), Wi(), wm(), Mn(), nt(), ul(), di(), OC(), I(), Nc(), j8(), we(), Vn(), pr(), Ct(), Gc(), br(), lc(), bu();
var iRt = class extends Ee {
  constructor(e, t, n) {
    super(), this.editorGroupService = t, this.storageService = n, this.keyMap = new Map(), this.mostRecentEditorsMap = new vFt(), this.editorsPerResourceCounter = new $c(), this._onDidMostRecentlyActiveEditorsChange = this._register(new be()), this.onDidMostRecentlyActiveEditorsChange = this._onDidMostRecentlyActiveEditorsChange.event, this.editorGroupsContainer = e ?? t, this.isScoped = !!e, this.registerListeners(), this.loadState();
  }
  get count() {
    return this.mostRecentEditorsMap.size;
  }
  get editors() {
    return [...this.mostRecentEditorsMap.values()];
  }
  hasEditor(e) {
    return this.editorsPerResourceCounter.get(e.resource)?.has(this.toIdentifier(e)) ?? !1;
  }
  hasEditors(e) {
    return this.editorsPerResourceCounter.has(e);
  }
  toIdentifier(e, t) {
    return typeof e != "string" ? this.toIdentifier(e.typeId, e.editorId) : t ? `${e}/${t}` : e;
  }
  registerListeners() {
    this._register(this.editorGroupsContainer.onDidAddGroup(e => this.onGroupAdded(e))), this._register(this.editorGroupService.onDidChangeEditorPartOptions(e => this.onDidChangeEditorPartOptions(e))), this._register(this.storageService.onWillSaveState(() => this.saveState()));
  }
  onGroupAdded(e) {
    const t = e.getEditors(0);
    for (let n = t.length - 1; n >= 0; n--) this.addMostRecentEditor(e, t[n], !1, !0);
    this.editorGroupsContainer.activeGroup === e && e.activeEditor && this.addMostRecentEditor(e, e.activeEditor, !0, !1), this.registerGroupListeners(e);
  }
  registerGroupListeners(e) {
    const t = new We();
    t.add(e.onDidModelChange(n => {
      switch (n.kind) {
        case 0:
          {
            this.editorGroupsContainer.activeGroup === e && e.activeEditor && this.addMostRecentEditor(e, e.activeEditor, !0, !1);
            break;
          }
        case 5:
          {
            n.editor && (this.addMostRecentEditor(e, n.editor, !1, !0), this.ensureOpenedEditorsLimit({
              groupId: e.id,
              editor: n.editor
            }, e.id));
            break;
          }
      }
    })), t.add(e.onDidCloseEditor(n => {
      this.removeMostRecentEditor(e, n.editor);
    })), t.add(e.onDidActiveEditorChange(n => {
      n.editor && this.addMostRecentEditor(e, n.editor, this.editorGroupsContainer.activeGroup === e, !1);
    })), It.once(e.onWillDispose)(() => Oo(t));
  }
  onDidChangeEditorPartOptions(e) {
    if (!Wd(e.newPartOptions.limit, e.oldPartOptions.limit)) {
      const t = this.editorGroupsContainer.activeGroup;
      let n;
      t.activeEditor && (n = {
        editor: t.activeEditor,
        groupId: t.id
      }), this.ensureOpenedEditorsLimit(n);
    }
  }
  addMostRecentEditor(e, t, n, i) {
    const r = this.ensureKey(e, t),
      s = this.mostRecentEditorsMap.first;
    n || !s ? this.mostRecentEditorsMap.set(r, r, s ? MCe.AsOld : void 0) : (this.mostRecentEditorsMap.set(r, r, MCe.AsOld), this.mostRecentEditorsMap.set(s, s, MCe.AsOld)), i && this.updateEditorResourcesMap(t, !0), this._onDidMostRecentlyActiveEditorsChange.fire();
  }
  updateEditorResourcesMap(e, t) {
    let n, i, r;
    if (e instanceof wk ? (n = e.primary.resource, i = e.primary.typeId, r = e.primary.editorId) : (n = e.resource, i = e.typeId, r = e.editorId), !n) return;
    const s = this.toIdentifier(i, r);
    if (t) {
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
  removeMostRecentEditor(e, t) {
    this.updateEditorResourcesMap(t, !1);
    const n = this.findKey(e, t);
    if (n) {
      this.mostRecentEditorsMap.delete(n);
      const i = this.keyMap.get(e.id);
      i && i.delete(n.editor) && i.size === 0 && this.keyMap.delete(e.id), this._onDidMostRecentlyActiveEditorsChange.fire();
    }
  }
  findKey(e, t) {
    const n = this.keyMap.get(e.id);
    if (n) return n.get(t);
  }
  ensureKey(e, t) {
    let n = this.keyMap.get(e.id);
    n || (n = new Map(), this.keyMap.set(e.id, n));
    let i = n.get(t);
    return i || (i = {
      groupId: e.id,
      editor: t
    }, n.set(t, i)), i;
  }
  async ensureOpenedEditorsLimit(e, t) {
    if (!this.editorGroupService.partOptions.limit?.enabled || typeof this.editorGroupService.partOptions.limit.value != "number" || this.editorGroupService.partOptions.limit.value <= 0) return;
    const n = this.editorGroupService.partOptions.limit.value;
    if (this.editorGroupService.partOptions.limit?.perEditorGroup) {
      if (typeof t == "number") {
        const i = this.editorGroupsContainer.getGroup(t);
        i && (await this.doEnsureOpenedEditorsLimit(n, i.getEditors(0).map(r => ({
          editor: r,
          groupId: t
        })), e));
      } else for (const i of this.editorGroupsContainer.groups) await this.ensureOpenedEditorsLimit(e, i.id);
    } else await this.doEnsureOpenedEditorsLimit(n, [...this.mostRecentEditorsMap.values()], e);
  }
  async doEnsureOpenedEditorsLimit(e, t, n) {
    let i;
    if (this.editorGroupService.partOptions.limit?.excludeDirty ? i = t.filter(({
      editor: a
    }) => !(a.isDirty() && !a.isSaving() || a.hasCapability(512))) : i = t, e >= i.length) return;
    const r = i.reverse().filter(({
      editor: a,
      groupId: c
    }) => !(a.isDirty() && !a.isSaving() || a.hasCapability(512) || n && a === n.editor && c === n.groupId || this.editorGroupsContainer.getGroup(c)?.isSticky(a)));
    let s = i.length - e;
    const o = new Map();
    for (const {
      groupId: a,
      editor: c
    } of r) {
      let l = o.get(a);
      if (l || (l = [], o.set(a, l)), l.push(c), s--, s === 0) break;
    }
    for (const [a, c] of o) {
      const l = this.editorGroupsContainer.getGroup(a);
      l && (await l.closeEditors(c, {
        preserveFocus: !0
      }));
    }
  }
  saveState() {
    this.isScoped || (this.mostRecentEditorsMap.isEmpty() ? this.storageService.remove(iRt.STORAGE_KEY, 1) : this.storageService.store(iRt.STORAGE_KEY, JSON.stringify(this.serialize()), 1, 1));
  }
  serialize() {
    const e = yn.as(Bh.EditorFactory),
      t = [...this.mostRecentEditorsMap.values()],
      n = new Map();
    return {
      entries: id(t.map(({
        editor: i,
        groupId: r
      }) => {
        const s = this.editorGroupsContainer.getGroup(r);
        if (!s) return;
        let o = n.get(s);
        o || (o = s.getEditors(1).filter(c => e.getEditorSerializer(c)?.canSerialize(c)), n.set(s, o));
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
    let e = !1;
    if (!this.isScoped) {
      const t = this.storageService.get(iRt.STORAGE_KEY, 1);
      t && (e = !0, this.deserialize(JSON.parse(t)));
    }
    if (!e) {
      const t = this.editorGroupsContainer.getGroups(1);
      for (let n = t.length - 1; n >= 0; n--) {
        const i = t[n],
          r = i.getEditors(0);
        for (let s = r.length - 1; s >= 0; s--) this.addMostRecentEditor(i, r[s], !0, !0);
      }
    }
    for (const t of this.editorGroupsContainer.groups) this.registerGroupListeners(t);
  }
  deserialize(e) {
    const t = [];
    for (const {
      groupId: n,
      index: i
    } of e.entries) {
      const r = this.editorGroupsContainer.getGroup(n);
      if (!r) continue;
      const s = r.getEditorByIndex(i);
      if (!s) continue;
      const o = this.ensureKey(r, s);
      t.push([o, o]), this.updateEditorResourcesMap(s, !0);
    }
    this.mostRecentEditorsMap.fromJSON(t);
  }
};
iRt.STORAGE_KEY = "editors.mru", iRt = re([C(1, ys), C(2, _n)], iRt), E8n(), Nc(), Rz(), Bx(), j8(), Ul(), Krt(), Gc(), qx(), $i(), Bte();