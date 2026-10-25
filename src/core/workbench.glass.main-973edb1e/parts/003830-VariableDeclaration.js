var nhu = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.instantiationService = t, this.fileService = e, this.notificationService = n, this.workingCopyFileService = i, this.uriIdentityService = r, this.modelService = s, this._onDidCreate = this._register(new Ze({
      leakWarningThreshold: 500
    })), this.onDidCreate = this._onDidCreate.event, this._onDidResolve = this._register(new Ze()), this.onDidResolve = this._onDidResolve.event, this._onDidRemove = this._register(new Ze()), this.onDidRemove = this._onDidRemove.event, this._onDidChangeDirty = this._register(new Ze()), this.onDidChangeDirty = this._onDidChangeDirty.event, this._onDidChangeReadonly = this._register(new Ze()), this.onDidChangeReadonly = this._onDidChangeReadonly.event, this._onDidChangeOrphaned = this._register(new Ze()), this.onDidChangeOrphaned = this._onDidChangeOrphaned.event, this._onDidSaveError = this._register(new Ze()), this.onDidSaveError = this._onDidSaveError.event, this._onDidSave = this._register(new Ze()), this.onDidSave = this._onDidSave.event, this._onDidRevert = this._register(new Ze()), this.onDidRevert = this._onDidRevert.event, this._onDidChangeEncoding = this._register(new Ze()), this.onDidChangeEncoding = this._onDidChangeEncoding.event, this.mapResourceToModel = new od(), this.mapResourceToModelListeners = new od(), this.mapResourceToDisposeListener = new od(), this.mapResourceToPendingModelResolvers = new od(), this.modelResolveQueue = this._register(new Rei()), this.saveErrorHandler = (() => {
      const o = this.notificationService;
      return {
        onSaveError(a, l) {
          o.error(D(13037, null, l.name, Gg(a, !1)));
        }
      };
    })(), this.mapCorrelationIdToModelsToRestore = new Map(), this.saveParticipants = this._register(this.instantiationService.createInstance(thu)), this.registerListeners();
  }
  get models() {
    return [...this.mapResourceToModel.values()];
  }
  registerListeners() {
    this._register(this.fileService.onDidFilesChange(t => this.onDidFilesChange(t))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(t => this.onDidChangeFileSystemProviderCapabilities(t))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(t => this.onDidChangeFileSystemProviderRegistrations(t))), this._register(this.workingCopyFileService.onWillRunWorkingCopyFileOperation(t => this.onWillRunWorkingCopyFileOperation(t))), this._register(this.workingCopyFileService.onDidFailWorkingCopyFileOperation(t => this.onDidFailWorkingCopyFileOperation(t))), this._register(this.workingCopyFileService.onDidRunWorkingCopyFileOperation(t => this.onDidRunWorkingCopyFileOperation(t)));
  }
  onDidFilesChange(t) {
    for (const e of this.models) e.isDirty() || t.contains(e.resource, 0, 1) && this.queueModelReload(e);
  }
  onDidChangeFileSystemProviderCapabilities(t) {
    this.queueModelReloads(t.scheme);
  }
  onDidChangeFileSystemProviderRegistrations(t) {
    t.added && this.queueModelReloads(t.scheme);
  }
  queueModelReloads(t) {
    for (const e of this.models) e.isDirty() || t === e.resource.scheme && this.queueModelReload(e);
  }
  queueModelReload(t) {
    this.modelResolveQueue.queueSize(t.resource) <= 1 && this.modelResolveQueue.queueFor(t.resource, async () => {
      try {
        await this.reload(t, {
          skipLspSync: !0
        });
      } catch (n) {
        Sr(n);
      }
    });
  }
  onWillRunWorkingCopyFileOperation(t) {
    if (t.operation === 2 || t.operation === 3) {
      const e = [];
      for (const {
        source: n,
        target: i
      } of t.files) if (n) {
        if (this.uriIdentityService.extUri.isEqual(n, i)) continue;
        const r = [];
        for (const s of this.models) this.uriIdentityService.extUri.isEqualOrParent(s.resource, n) && r.push(s);
        for (const s of r) {
          const o = s.resource;
          let a;
          this.uriIdentityService.extUri.isEqual(o, n) ? a = i : a = js(i, o.path.substr(n.path.length + 1));
          const l = s.getLanguageId();
          e.push({
            source: o,
            target: a,
            language: l ? {
              id: l,
              explicit: s.languageChangeSource === "user"
            } : void 0,
            encoding: s.getEncoding(),
            snapshot: s.isDirty() ? s.createSnapshot() : void 0
          });
        }
      }
      this.mapCorrelationIdToModelsToRestore.set(t.correlationId, e);
    }
  }
  onDidFailWorkingCopyFileOperation(t) {
    if (t.operation === 2 || t.operation === 3) {
      const e = this.mapCorrelationIdToModelsToRestore.get(t.correlationId);
      e && (this.mapCorrelationIdToModelsToRestore.delete(t.correlationId), e.forEach(n => {
        n.snapshot && this.get(n.source)?.setDirty(!0);
      }));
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
          const e = this.mapCorrelationIdToModelsToRestore.get(t.correlationId);
          e && (this.mapCorrelationIdToModelsToRestore.delete(t.correlationId), await x_.settled(e.map(async n => {
            const i = this.uriIdentityService.asCanonicalUri(n.target),
              r = await this.resolve(i, {
                reload: {
                  async: !1
                },
                contents: n.snapshot ? BXo(n.snapshot) : void 0,
                encoding: n.encoding
              });
            n.language?.id && n.language.id !== oR && (n.language.explicit ? r.setLanguageId(n.language.id) : r.getLanguageId() === oR && n2(i) !== oxr && r.updateTextEditorModel(void 0, n.language.id));
          })));
        })());
        break;
    }
  }
  get(t) {
    return this.mapResourceToModel.get(t);
  }
  has(t) {
    return this.mapResourceToModel.has(t);
  }
  async reload(t, {
    skipLspSync: e
  } = {}) {
    await this.joinPendingResolves(t.resource), !(t.isDirty() || t.isDisposed() || !this.has(t.resource)) && (await this.doResolve(t, {
      reload: {
        async: !1
      },
      skipLspSync: e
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
    if (n) {
      if (!e || !e.skipLspSync) {
        const o = n.textEditorModel;
        o && !o.syncedWithLSP && this.modelService.syncModelWithLSP(o);
      }
      e?.contents ? r = n.resolve(e) : e?.reload ? e.reload.async ? (r = Promise.resolve(), (async () => {
        try {
          await n.resolve(e);
        } catch (o) {
          n.isDisposed() || Sr(o);
        }
      })()) : r = n.resolve(e) : r = Promise.resolve();
    } else {
      s = !0;
      const o = n = this.instantiationService.createInstance(X3e, i, e ? e.encoding : void 0, e ? e.languageId : void 0);
      r = n.resolve(e), this.registerModel(o);
    }
    this.mapResourceToPendingModelResolvers.set(i, r), this.add(i, n), s && (this._onDidCreate.fire(n), n.isDirty() && this._onDidChangeDirty.fire(n));
    try {
      await r;
    } catch (o) {
      throw s && n.dispose(), o;
    } finally {
      this.mapResourceToPendingModelResolvers.delete(i);
    }
    return e?.languageId && n.setLanguageId(e.languageId), s && n.isDirty() && this._onDidChangeDirty.fire(n), n;
  }
  joinPendingResolves(t) {
    if (this.mapResourceToPendingModelResolvers.get(t)) return this.doJoinPendingResolves(t);
  }
  async doJoinPendingResolves(t) {
    let e;
    for (; this.mapResourceToPendingModelResolvers.has(t);) {
      const n = this.mapResourceToPendingModelResolvers.get(t);
      if (n === e) return;
      e = n;
      try {
        await n;
      } catch {}
    }
  }
  registerModel(t) {
    const e = new Pt();
    e.add(t.onDidResolve(n => this._onDidResolve.fire({
      model: t,
      reason: n
    }))), e.add(t.onDidChangeDirty(() => this._onDidChangeDirty.fire(t))), e.add(t.onDidChangeReadonly(() => this._onDidChangeReadonly.fire(t))), e.add(t.onDidChangeOrphaned(() => this._onDidChangeOrphaned.fire(t))), e.add(t.onDidSaveError(() => this._onDidSaveError.fire(t))), e.add(t.onDidSave(n => this._onDidSave.fire({
      model: t,
      ...n
    }))), e.add(t.onDidRevert(() => this._onDidRevert.fire(t))), e.add(t.onDidChangeEncoding(() => this._onDidChangeEncoding.fire(t))), this.mapResourceToModelListeners.set(t.resource, e);
  }
  add(t, e) {
    if (this.mapResourceToModel.get(t) === e) return;
    this.mapResourceToDisposeListener.get(t)?.dispose(), this.mapResourceToModel.set(t, e), this.mapResourceToDisposeListener.set(t, e.onWillDispose(() => this.remove(t)));
  }
  remove(t) {
    const e = this.mapResourceToModel.delete(t),
      n = this.mapResourceToDisposeListener.get(t);
    n && (Bc(n), this.mapResourceToDisposeListener.delete(t));
    const i = this.mapResourceToModelListeners.get(t);
    i && (Bc(i), this.mapResourceToModelListeners.delete(t)), e && this._onDidRemove.fire(t);
  }
  addSaveParticipant(t) {
    return this.saveParticipants.addSaveParticipant(t);
  }
  runSaveParticipants(t, e, n, i) {
    return this.saveParticipants.participate(t, e, n, i);
  }
  canDispose(t) {
    return t.isDisposed() || !this.mapResourceToPendingModelResolvers.has(t.resource) && !t.isDirty() ? !0 : this.doCanDispose(t);
  }
  async doCanDispose(t) {
    const e = this.joinPendingResolves(t.resource);
    return e ? (await e, this.canDispose(t)) : t.isDirty() ? (await sn.toPromise(t.onDidChangeDirty), this.canDispose(t)) : !0;
  }
  dispose() {
    super.dispose(), this.mapResourceToModel.clear(), this.mapResourceToPendingModelResolvers.clear(), Bc(this.mapResourceToDisposeListener.values()), this.mapResourceToDisposeListener.clear(), Bc(this.mapResourceToModelListeners.values()), this.mapResourceToModelListeners.clear();
  }
};
nhu = Ae([F(0, _n), F(1, Vr), F(2, $r), F(3, NX), F(4, rh), F(5, ld)], nhu), kt(), Yi(), AC(), Ep(), Rr(), _d(), za(), mT(), b4(), ZI(), QMn(), lf(), sh(), Hle(), zp(), wr(), mDi(), FOe(), Vp(), Xi(), fo(), n9e(), qt(), vs(), Ip(), _a(), zo();
var Uan = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(), this.fileService = t, this.lifecycleService = n, this.instantiationService = i, this.modelService = r, this.environmentService = s, this.dialogService = o, this.fileDialogService = a, this.textResourceConfigurationService = l, this.filesConfigurationService = c, this.codeEditorService = u, this.pathService = d, this.workingCopyFileService = h, this.uriIdentityService = p, this.languageService = f, this.logService = g, this.elevatedFileService = _, this.decorationsService = b, this.files = this._register(this.instantiationService.createInstance(nhu)), this.untitled = e, this.provideDecorations();
  }
  provideDecorations() {
    const t = this._register(new class extends at {
      constructor(e) {
        super(), this.files = e, this.label = D(13023, null), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      }
      registerListeners() {
        this._register(this.files.onDidResolve(({
          model: e
        }) => {
          (e.isReadonly() || e.hasState(4)) && this._onDidChange.fire([e.resource]);
        })), this._register(this.files.onDidRemove(e => this._onDidChange.fire([e]))), this._register(this.files.onDidChangeReadonly(e => this._onDidChange.fire([e.resource]))), this._register(this.files.onDidChangeOrphaned(e => this._onDidChange.fire([e.resource])));
      }
      provideDecorations(e) {
        const n = this.files.get(e);
        if (!n || n.isDisposed()) return;
        const i = n.isReadonly(),
          r = n.hasState(4);
        if (i && r) return {
          color: Jyt,
          letter: yt.lockSmall,
          strikethrough: !0,
          tooltip: D(13024, null)
        };
        if (i) return {
          letter: yt.lockSmall,
          tooltip: D(13025, null)
        };
        if (r) return {
          color: Jyt,
          strikethrough: !0,
          tooltip: D(13026, null)
        };
      }
    }(this.files));
    this._register(this.decorationsService.registerDecorationsProvider(t));
  }
  get encoding() {
    return this._encoding || (this._encoding = this._register(this.instantiationService.createInstance(ihu))), this._encoding;
  }
  async read(t, e) {
    const [n, i] = await this.doRead(t, {
      ...e,
      preferUnbuffered: !0
    });
    return {
      ...n,
      encoding: i.detected.encoding || UG,
      value: await FMo(i.stream, r => r.join(""))
    };
  }
  async readStream(t, e) {
    const [n, i] = await this.doRead(t, e);
    return {
      ...n,
      encoding: i.detected.encoding || UG,
      value: await FXo(i.stream)
    };
  }
  async doRead(t, e) {
    const n = new Al();
    let i;
    if (e?.preferUnbuffered) {
      const r = await this.fileService.readFile(t, e, n.token);
      i = {
        ...r,
        value: nbt(r.value)
      };
    } else i = await this.fileService.readFileStream(t, e, n.token);
    try {
      const r = await this.doGetDecodedStream(t, i.value, e);
      return [i, r];
    } catch (r) {
      throw n.dispose(!0), r.decodeStreamErrorKind === 1 ? new jrs(D(13027, null, Wyd.FILE_BINARY_ERROR), 0, e) : r;
    }
  }
  async create(t, e) {
    const n = await Xot(t, async i => {
      const r = await this.getEncodedReadable(i.resource, i.value);
      return {
        resource: i.resource,
        contents: r,
        overwrite: i.options?.overwrite
      };
    }, {
      max: 16
    });
    return this.workingCopyFileService.create(n, Qs.None, e);
  }
  async write(t, e, n) {
    const i = await this.getEncodedReadable(t, e, n);
    return n?.writeElevated && this.elevatedFileService.isSupported(t) ? this.elevatedFileService.writeFileElevated(t, i, n) : this.fileService.writeFile(t, i, n);
  }
  async getEncodedReadable(t, e, n) {
    const {
      encoding: i,
      addBOM: r
    } = await this.encoding.getWriteEncoding(t, n);
    if (i === UG && !r) return typeof e > "u" ? void 0 : lNk(e);
    e = e || "";
    const s = typeof e == "string" ? aNk(e) : e;
    return LT0(s, i, {
      addBOM: r
    });
  }
  async getDecodedStream(t, e, n) {
    return (await this.doGetDecodedStream(t, e, n)).stream;
  }
  doGetDecodedStream(t, e, n) {
    return NT0(e, {
      acceptTextOnly: n?.acceptTextOnly ?? !1,
      guessEncoding: n?.autoGuessEncoding || this.textResourceConfigurationService.getValue(t, "files.autoGuessEncoding"),
      candidateGuessEncodings: n?.candidateGuessEncodings || this.textResourceConfigurationService.getValue(t, "files.candidateGuessEncodings"),
      overwriteEncoding: async i => this.validateDetectedEncoding(t, i ?? void 0, n)
    });
  }
  getEncoding(t) {
    return (t.scheme === Mt.untitled ? this.untitled.get(t) : this.files.get(t))?.getEncoding() ?? this.encoding.getUnvalidatedEncodingForResource(t);
  }
  async resolveDecoding(t, e) {
    return {
      preferredEncoding: (await this.encoding.getPreferredReadEncoding(t, e, void 0)).encoding,
      guessEncoding: e?.autoGuessEncoding || this.textResourceConfigurationService.getValue(t, "files.autoGuessEncoding"),
      candidateGuessEncodings: e?.candidateGuessEncodings || this.textResourceConfigurationService.getValue(t, "files.candidateGuessEncodings")
    };
  }
  async validateDetectedEncoding(t, e, n) {
    const {
      encoding: i
    } = await this.encoding.getPreferredReadEncoding(t, n, e);
    return i;
  }
  resolveEncoding(t, e) {
    return this.encoding.getWriteEncoding(t, e);
  }
  async save(t, e) {
    if (t.scheme === Mt.untitled) {
      const n = this.untitled.get(t);
      if (n) {
        let i;
        if (n.hasAssociatedFilePath ? i = await this.suggestSavePath(t) : i = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(t), e?.availableFileSystems), i) return this.saveAs(t, i, e);
      }
    } else {
      const n = this.files.get(t);
      if (n) return (await n.save(e)) ? t : void 0;
    }
  }
  async saveAs(t, e, n) {
    if (e || (e = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(n?.suggestedTarget ?? t), n?.availableFileSystems)), !!e) {
      if (this.filesConfigurationService.isReadonly(e)) if (await this.confirmMakeWriteable(e)) this.filesConfigurationService.updateReadonly(e, !1);else return;
      return Xc(t, e) ? this.save(t, {
        ...n,
        force: !0
      }) : this.fileService.hasProvider(t) && this.uriIdentityService.extUri.isEqual(t, e) && (await this.fileService.exists(t)) ? (await this.workingCopyFileService.move([{
        file: {
          source: t,
          target: e
        }
      }], Qs.None), (await this.save(t, n)) || (await this.save(e, n)), e) : this.doSaveAs(t, e, n);
    }
  }
  async doSaveAs(t, e, n) {
    let i = !1;
    const r = this.files.get(t);
    if (r?.isResolved()) i = await this.doSaveAsTextFile(r, t, e, n);else if (this.fileService.hasProvider(t)) await this.fileService.copy(t, e, !0), i = !0;else {
      const s = this.modelService.getModel(t);
      s && (i = await this.doSaveAsTextFile(s, t, e, n));
    }
    if (i) {
      try {
        await this.revert(t);
      } catch (s) {
        this.logService.error(s);
      }
      return t.scheme === Mt.untitled && this.untitled.notifyDidSave(t, e), e;
    }
  }
  async doSaveAsTextFile(t, e, n, i) {
    let r;
    const s = t;
    typeof s.getEncoding == "function" && (r = s.getEncoding());
    let o = !1,
      a = this.files.get(n);
    if (a?.isResolved()) o = !0;else {
      o = await this.fileService.exists(n), o || (await this.create([{
        resource: n,
        value: ""
      }]));
      try {
        a = await this.files.resolve(n, {
          encoding: r
        });
      } catch (d) {
        if (o && (d.textFileOperationResult === 0 || d.fileOperationResult === 7)) return await this.fileService.del(n), this.doSaveAsTextFile(t, e, n, i);
        throw d;
      }
    }
    let l;
    if (t instanceof aye && t.hasAssociatedFilePath && o && this.uriIdentityService.extUri.isEqual(n, A6(t.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme)) ? l = await this.confirmOverwrite(n) : l = !0, !l) return !1;
    let c;
    t instanceof OMe ? t.isResolved() && (c = t.textEditorModel ?? void 0) : c = t;
    let u;
    if (a.isResolved() && (u = a.textEditorModel), c && u) {
      a.updatePreferredEncoding(r), this.modelService.updateModel(u, BXo(c.createSnapshot()));
      const d = c.getLanguageId(),
        h = u.getLanguageId();
      d !== oR && h === oR && u.setLanguage(d);
      const p = this.codeEditorService.getTransientModelProperties(c);
      if (p) for (const [f, g] of p) this.codeEditorService.setTransientModelProperty(u, f, g);
    }
    return i?.source || (i = {
      ...i,
      source: o ? Uan.TEXTFILE_SAVE_REPLACE_SOURCE : Uan.TEXTFILE_SAVE_CREATE_SOURCE
    }), a.save({
      ...i,
      from: e
    });
  }
  async confirmOverwrite(t) {
    const {
      confirmed: e
    } = await this.dialogService.confirm({
      type: "warning",
      message: D(13028, null, Ta(t)),
      detail: D(13029, null, Ta(t), Ta(Dc(t))),
      primaryButton: D(13030, null)
    });
    return e;
  }
  async confirmMakeWriteable(t) {
    const {
      confirmed: e
    } = await this.dialogService.confirm({
      type: "warning",
      message: D(13031, null, Ta(t)),
      detail: D(13032, null),
      primaryButton: D(13033, null)
    });
    return e;
  }
  async suggestSavePath(t) {
    if (this.fileService.hasProvider(t)) return t;
    const e = this.environmentService.remoteAuthority,
      n = await this.fileDialogService.defaultFilePath();
    let i;
    if (t.scheme === Mt.untitled) {
      const r = this.untitled.get(t);
      if (r) {
        if (r.hasAssociatedFilePath) return A6(t, e, this.pathService.defaultUriScheme);
        let s;
        (await this.pathService.hasValidBasename(js(n, r.name), r.name)) ? s = r.name : s = Ta(t);
        const o = r.getLanguageId();
        o && o !== oR ? i = this.suggestFilename(o, s) : i = s;
      }
    }
    return i || (i = Ta(t)), js(n, i);
  }
  suggestFilename(t, e) {
    if (!this.languageService.getLanguageName(t)) return e;
    const i = ZL(e),
      r = this.languageService.getExtensions(t);
    if (r.includes(i)) return e;
    const s = r.at(0);
    if (s) return i ? `${e.substring(0, e.indexOf(i))}${s}` : `${e}${s}`;
    const o = this.languageService.getFilenames(t);
    return o.includes(e) ? e : o.at(0) ?? e;
  }
  async revert(t, e) {
    if (t.scheme === Mt.untitled) {
      const n = this.untitled.get(t);
      if (n) return n.revert(e);
    } else {
      const n = this.files.get(t);
      if (n && (n.isDirty() || e?.force)) return n.revert(e);
    }
  }
  isDirty(t) {
    const e = t.scheme === Mt.untitled ? this.untitled.get(t) : this.files.get(t);
    return e ? e.isDirty() : !1;
  }
};
Uan.TEXTFILE_SAVE_CREATE_SOURCE = NW.registerSource("textFileCreate.source", D(13021, null)), Uan.TEXTFILE_SAVE_REPLACE_SOURCE = NW.registerSource("textFileOverwrite.source", D(13022, null)), Uan = Ae([F(0, Vr), F(1, E9e), F(2, Cp), F(3, _n), F(4, ld), F(5, cs), F(6, ud), F(7, Zy), F(8, ew), F(9, gT), F(10, Xu), F(11, yd), F(12, NX), F(13, rh), F(14, Dh), F(15, Ni), F(16, Ejn), F(17, Zbe)], Uan);
var ihu = class extends at {
  constructor(t, e, n, i) {
    super(), this.textResourceConfigurationService = t, this.environmentService = e, this.contextService = n, this.uriIdentityService = i, this._encodingOverrides = this.getDefaultEncodingOverrides(), this.registerListeners();
  }
  get encodingOverrides() {
    return this._encodingOverrides;
  }
  set encodingOverrides(t) {
    this._encodingOverrides = t;
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.encodingOverrides = this.getDefaultEncodingOverrides()));
  }
  getDefaultEncodingOverrides() {
    const t = [];
    return t.push({
      parent: this.environmentService.userRoamingDataHome,
      encoding: UG
    }), t.push({
      extension: jde,
      encoding: UG
    }), t.push({
      parent: this.environmentService.untitledWorkspacesHome,
      encoding: UG
    }), this.contextService.getWorkspace().folders.forEach(e => {
      t.push({
        parent: js(e.uri, ".vscode"),
        encoding: UG
      });
    }), t;
  }
  async getWriteEncoding(t, e) {
    const {
      encoding: n,
      hasBOM: i
    } = await this.getPreferredWriteEncoding(t, e ? e.encoding : void 0);
    return {
      encoding: n,
      addBOM: i
    };
  }
  async getPreferredWriteEncoding(t, e) {
    const n = await this.getValidatedEncodingForResource(t, e);
    return {
      encoding: n,
      hasBOM: n === bxt || n === yxt || n === NVe
    };
  }
  async getPreferredReadEncoding(t, e, n) {
    let i;
    e?.encoding ? n === NVe && e.encoding === UG ? i = NVe : i = e.encoding : typeof n == "string" ? i = n : this.textResourceConfigurationService.getValue(t, "files.encoding") === NVe && (i = UG);
    const r = await this.getValidatedEncodingForResource(t, i);
    return {
      encoding: r,
      hasBOM: r === bxt || r === yxt || r === NVe
    };
  }
  getUnvalidatedEncodingForResource(t, e) {
    let n;
    const i = this.getEncodingOverride(t);
    return i ? n = i : e ? n = e : n = this.textResourceConfigurationService.getValue(t, "files.encoding"), n || UG;
  }
  async getValidatedEncodingForResource(t, e) {
    let n = this.getUnvalidatedEncodingForResource(t, e);
    return n !== UG && !(await OT0(n)) && (n = UG), n;
  }
  getEncodingOverride(t) {
    if (t && this.encodingOverrides?.length) {
      for (const e of this.encodingOverrides) if (e.parent && this.uriIdentityService.extUri.isEqualOrParent(t, e.parent) || e.extension && n2(t) === `.${e.extension}`) return e.encoding;
    }
  }
};
ihu = Ae([F(0, ew), F(1, cs), F(2, kr), F(3, rh)], ihu), y_(), Un(), fs(), mT(), I9e(), jp(), kt(), Ep(), _d(), ZI(), lf(), sh(), Hle(), zp(), Vp(), Xi(), Xn(), n9e();
var rhu = class extends Uan {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
    super(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, _, g, b), this.environmentService = s, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onWillShutdown(t => t.join(this.onWillShutdown(), {
      id: "join.textFiles",
      label: D(13040, null)
    })));
  }
  async onWillShutdown() {
    let t;
    for (; (t = this.files.models.filter(e => e.hasState(2))).length > 0;) await x_.settled(t.map(e => e.joinState(2)));
  }
  async read(t, e) {
    return e = this.ensureLimits(e), super.read(t, e);
  }
  async readStream(t, e) {
    return e = this.ensureLimits(e), super.readStream(t, e);
  }
  ensureLimits(t) {
    let e;
    t ? e = t : e = Object.create(null);
    let n;
    return e.limits ? n = e.limits : (n = Object.create(null), e = {
      ...e,
      limits: n
    }), e;
  }
};
rhu = Ae([F(0, Vr), F(1, E9e), F(2, Cp), F(3, _n), F(4, ld), F(5, wb), F(6, ud), F(7, Zy), F(8, ew), F(9, gT), F(10, Xu), F(11, yd), F(12, NX), F(13, rh), F(14, Dh), F(15, Ejn), F(16, Ni), F(17, Zbe)], rhu), Cn(lv, rhu, 0), E(), HD(), Un(), jD();
var shu = class {
  constructor(t, e) {
    return EP.toService(t.getChannel("workspaces"), {
      context: e.windowId
    });
  }
};
shu = Ae([F(0, XF), F(1, Ah)], shu), Cn(sN, shu, 1), E(), f9(Zdu, "menubar"), E(), g$(), E(), qt(), Ve(), g$();
var UBx = class {
  constructor(t) {
    this.channel = t, this.disposables = new Pt(), this._onStateChange = new Ze(), this.onStateChange = this._onStateChange.event, this._state = nof.Uninitialized, this.disposables.add(this.channel.listen("onStateChange")(e => this.state = e)), this.channel.call("_getInitialState").then(e => this.state = e);
  }
  get state() {
    return this._state;
  }
  set state(t) {
    this._state = t, this._onStateChange.fire(t);
  }
  checkForUpdates(t) {
    return this.channel.call("checkForUpdates", t);
  }
  downloadUpdate() {
    return this.channel.call("downloadUpdate");
  }
  applyUpdate() {
    return this.channel.call("applyUpdate");
  }
  quitAndInstall() {
    return this.channel.call("quitAndInstall");
  }
  isLatestVersion() {
    return this.channel.call("isLatestVersion");
  }
  _applySpecificUpdate(t) {
    return this.channel.call("_applySpecificUpdate", t);
  }
  _setUpdateBaseUrl(t) {
    return this.channel.call("_setUpdateBaseUrl", t);
  }
  dispose() {
    this.disposables.dispose();
  }
};
f9(pL, "update", {
  channelClientCtor: UBx
}), uI(), E(), qn(), Ns(), Ve(), ym(), bd(), ao(), sa(), uI();
var Ner = class extends at {
  constructor(t, e, n) {
    if (super(), Rl.localMode || n.isGlass) return;
    const i = r => rhx({
      enablementService: t,
      restart: () => e.restart(),
      targetWindow: r
    });
    this._register(i(Ut));
    for (const {
      window: r,
      disposables: s
    } of qte()) Mse(r) && s.add(i(r));
    this._register(kW(({
      window: r,
      disposables: s
    }) => {
      Mse(r) && s.add(i(r));
    }));
  }
};
Ner.ID = "workbench.contrib.privateInferenceRestartWindow", Ner = Ae([F(0, zT), F(1, Ec), F(2, cs)], Ner), Wo(Ner.ID, Ner, Ho.BlockRestore), E(), qn(), Ns(), Ve(), ym(), kc(), bd(), ao(), sa();
var Ler = class extends at {
  constructor(t, e, n, i) {
    if (super(), Rl.localMode || i.isGlass) return;
    const r = s => Ydx({
      hardStopService: t,
      quit: () => e.quit(),
      openExternal: o => n.open(o, {
        fromUserGesture: !0,
        openExternal: !0,
        skipValidation: !0
      }),
      targetWindow: s
    });
    this._register(r(Ut));
    for (const {
      window: s,
      disposables: o
    } of qte()) Mse(s) && o.add(r(s));
    this._register(kW(({
      window: s,
      disposables: o
    }) => {
      Mse(s) && o.add(r(s));
    }));
  }
};
Ler.ID = "workbench.contrib.privateInferenceHardStopWindow", Ler = Ae([F(0, mJs), F(1, Ec), F(2, oc), F(3, cs)], Ler), Wo(Ler.ID, Ler, Ho.BlockRestore), E(), EPe(), Sn(), E(), Sn(), E();
var jBx = class {
  constructor(t) {
    this.handler = t;
  }
  listen(t, e) {
    throw new Error(`Event not found: ${e}`);
  }
  call(t, e, n) {
    switch (e) {
      case "handleURL":
        return this.handler.handleURL(st.revive(n[0]), n[1]);
    }
    throw new Error(`Call not found: ${e}`);
  }
};
kc(), Yi(), au(), Un(), jD(), E(), Xn(), Ve(), Sn(), au();
var $Bx = class extends at {
    constructor() {
      super(...arguments), this.handlers = new Set();
    }
    open(t, e) {
      const n = [...this.handlers.values()];
      return iDo(n.map(i => () => i.handleURL(t, e)), void 0, !1).then(i => i || !1);
    }
    registerHandler(t) {
      return this.handlers.add(t), On(() => this.handlers.delete(t));
    }
  },
  ohu = class extends $Bx {
    constructor(t) {
      super(), this.productService = t;
    }
    create(t) {
      let {
        authority: e,
        path: n,
        query: i,
        fragment: r
      } = t || {
        authority: void 0,
        path: void 0,
        query: void 0,
        fragment: void 0
      };
      return e && n && n.indexOf("/") !== 0 && (n = `/${n}`), st.from({
        scheme: this.productService.urlProtocol,
        authority: e,
        path: n,
        query: i,
        fragment: r
      });
    }
  };
ohu = Ae([F(0, _c)], ohu), Xi();
var Z8e = class extends ohu {
  constructor(t, e, n, i, r) {
    super(i), this.nativeHostService = n, this.logService = r, this.urlService = EP.toService(t.getChannel("url")), Z8e.instances.add(this), this._register({
      dispose: () => {
        Z8e.instances.delete(this);
      }
    }), Z8e.channelRegistered || (t.registerChannel("urlHandler", new jBx({
      handleURL: (s, o) => Z8e.dispatchToInstances(s, o)
    })), Z8e.channelRegistered = !0), e.registerOpener(this);
  }
  static async dispatchToInstances(t, e) {
    for (const n of Z8e.instances) if (await n.handleURL(t, e)) return !0;
    return !1;
  }
  create(t) {
    const e = super.create(t);
    let n = e.query;
    return n ? n += `&windowId=${encodeURIComponent(this.nativeHostService.windowId)}` : n = `windowId=${encodeURIComponent(this.nativeHostService.windowId)}`, e.with({
      query: n
    });
  }
  async open(t, e) {
    return Ake(t, this.productService.urlProtocol) ? (typeof t == "string" && (t = st.parse(t)), await this.urlService.open(t, e)) : !1;
  }
  async handleURL(t, e) {
    const n = await super.open(t, e);
    return n ? (this.logService.trace("URLService#handleURL(): handled", t.toString(!0)), await this.nativeHostService.focusWindow({
      force: !0,
      targetWindowId: this.nativeHostService.windowId
    })) : this.logService.trace("URLService#handleURL(): not handled", t.toString(!0)), n;
  }
};
Z8e.instances = new Set(), Z8e.channelRegistered = !1, Z8e = Ae([F(0, XF), F(1, oc), F(2, Ah), F(3, _c), F(4, Ni)], Z8e), Cn(Tbe, Z8e, 0), E(), Un(), E(), R_(), qn(), Ns(), vs(), qt(), Ri(), na(), ss(), ds(), ur(), Vi(), wg(), f1(), kt(), nu(), Xi(), au(), er(), jl(), g$(), zB(), E(), R_(), qn(), l2(), FT(), xz(), lR(), x0(), Ns(), gu(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), lR(), vs(), na(), Lt(), SE(), zx(), E();
function ahu(t) {
  const e = t.activeComposer;
  if (e !== void 0) return e.type === "foreground" ? e.id : t.scanAllComposersForBackgroundAgentId(e.id);
}
E();
var _iy = "cursor.agentsWindow.hoverSeen";
function biy(t) {
  return t.getBoolean(_iy, -1, !1);
}
function HBx(t) {
  biy(t) || t.store(_iy, !0, -1, 0);
}
nx();
var WBx = Ct("<div class=announcement-modal-content><div class=announcement-modal-decoration><img class=announcement-modal-image alt></div><div class=announcement-modal-body><div class=announcement-modal-title-container><h2 class=announcement-modal-title></h2></div><div class=announcement-modal-items>"),
  GBx = Ct("<div class=announcement-modal-section-item><div class=announcement-modal-section-icon><div></div></div><div class=announcement-modal-section-content><div class=announcement-modal-section-title></div><div class=announcement-modal-section-description>"),
  qBx = Ct('<a class="open-agents-window-button open-agents-window-button-prominent open-agents-window-button-blue-rounded"role=button tabindex=0><span class=open-agents-window-label></span><span>'),
  zBx = "https://cursor.com/glass-toast-preview-dark.png",
  VBx = "https://cursor.com/glass-toast-preview-light.png";
function KBx(t) {
  return {
    imageUrl: t ? zBx : VBx,
    title: D(11407, null),
    sections: [{
      icon: yt.filter,
      title: D(11408, null),
      body: D(11409, null)
    }, {
      icon: yt.search,
      title: D(11410, null),
      body: D(11411, null)
    }]
  };
}
function YBx(t) {
  return (() => {
    var e = WBx(),
      n = e.firstChild,
      i = n.firstChild,
      r = n.nextSibling,
      s = r.firstChild,
      o = s.firstChild,
      a = s.nextSibling;
    return So(i, "draggable", !1), je(o, () => t.content.title), je(a, Ie(Nu, {
      get each() {
        return t.content.sections;
      },
      children: l => (() => {
        var c = GBx(),
          u = c.firstChild,
          d = u.firstChild,
          h = u.nextSibling,
          p = h.firstChild,
          f = p.nextSibling;
        return je(p, () => l.title), je(f, () => l.body), Wn(() => Lr(d, ni.asClassName(l.icon))), c;
      })()
    })), Wn(() => So(i, "src", t.content.imageUrl)), e;
  })();
}
function XBx() {
  const t = as(),
    e = she(t.themeService.getColorTheme().type),
    n = KBx(e);
  let i, r;
  const s = () => !biy(t.storageService),
    o = () => {
      if (s()) return i === void 0 && (i = document.createElement("div"), i.className = "agents-window-cta-hover-card-root", r = mC(() => Ie(YBx, {
        content: n
      }), i, t.instantiationService)), i;
    };
  Zn(() => {
    r?.dispose(), r = void 0, i = void 0;
  });
  const a = () => {
      s() && t.analyticsService.trackEvent("agent_layout.agents_window_cta_hovered", {
        source: "app_header"
      });
    },
    l = c => {
      const u = t.hoverService.setupManagedHover(m2("element"), c, o);
      Zn(() => u.dispose());
    };
  return (() => {
    var c = qBx(),
      u = c.firstChild,
      d = u.nextSibling;
    return c.addEventListener("click", h => {
      h.preventDefault(), h.stopPropagation(), t.analyticsService.trackEvent("agent_layout.agents_window_cta_clicked", {
        source: "app_header"
      });
      const p = ahu({
        activeComposer: t.agentLayoutService.getActiveComposer(),
        scanAllComposersForBackgroundAgentId: f => t.composerDataService.scanAllComposersForBackgroundAgentId(f)
      });
      t.commandService.executeCommand(ime, {
        agentsWindowOpenSource: "ide_title_bar_button",
        ...(p ? {
          handoffAgentComposerId: p
        } : {})
      });
    }), c.addEventListener("mouseenter", a), td(l, c), je(u, () => D(11412, null)), Wn(() => Lr(d, "open-agents-window-icon " + ni.asClassName(yt.arrowRight))), c;
  })();
}
vs(), pb(), xY(), qt(), CR(), Ve(), Ri(), na(), Lt(), Wm(), RC(), C0e(), ss(), ds(), ur(), Vi(), wg(), f1(), kt(), nu(), Xi(), au(), er(), jl(), g$(), zB(), ug(), cd(), L2(), jB(), nx(), E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), x0(), Lt(), g$(), c5(), Vo(), FF(), o_();
var QBx = Ct('<svg class=ide-titlebar-update-button-spinner width=13 height=13 viewBox="0 0 16 16"fill=none aria-hidden=true><circle class=ide-titlebar-update-button-spinner-track cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 fill=none></circle><circle class=ide-titlebar-update-button-spinner-fill cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 stroke-dasharray="6.03 31.67"stroke-linecap=round fill=none>'),
  ZBx = Ct('<button class="titlebar-text-link ide-titlebar-update-button"type=button><span class=ide-titlebar-update-button-label>'),
  JBx = D(11413, null);
function e7x(t) {
  return t === void 0 ? JBx : D(11414, null, t);
}
var t7x = D(11415, null),
  yiy = D(11416, null),
  Siy = D(11417, null),
  n7x = 300,
  lhu = ys(!1),
  chu = ys(void 0),
  Oer = ys(void 0),
  i7x = ys(null, (t, e, n) => {
    const i = t(Oer);
    i !== void 0 && clearTimeout(i), e(lhu, !0), e(Oer, n.armRestartTimer());
  });