var RDt = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(), this.fileService = e, this.lifecycleService = n, this.instantiationService = i, this.modelService = r, this.environmentService = s, this.dialogService = o, this.fileDialogService = a, this.textResourceConfigurationService = c, this.filesConfigurationService = l, this.codeEditorService = u, this.pathService = h, this.workingCopyFileService = p, this.uriIdentityService = g, this.languageService = f, this.logService = v, this.elevatedFileService = b, this.decorationsService = y, this.files = this._register(this.instantiationService.createInstance(i3a)), this.untitled = t, this.provideDecorations();
  }
  provideDecorations() {
    const e = this._register(new class extends Ee {
      constructor(t) {
        super(), this.files = t, this.label = k(13023, null), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.registerListeners();
      }
      registerListeners() {
        this._register(this.files.onDidResolve(({
          model: t
        }) => {
          (t.isReadonly() || t.hasState(4)) && this._onDidChange.fire([t.resource]);
        })), this._register(this.files.onDidRemove(t => this._onDidChange.fire([t]))), this._register(this.files.onDidChangeReadonly(t => this._onDidChange.fire([t.resource]))), this._register(this.files.onDidChangeOrphaned(t => this._onDidChange.fire([t.resource])));
      }
      provideDecorations(t) {
        const n = this.files.get(t);
        if (!n || n.isDisposed()) return;
        const i = n.isReadonly(),
          r = n.hasState(4);
        if (i && r) return {
          color: N9e,
          letter: Oe.lockSmall,
          strikethrough: !0,
          tooltip: k(13024, null)
        };
        if (i) return {
          letter: Oe.lockSmall,
          tooltip: k(13025, null)
        };
        if (r) return {
          color: N9e,
          strikethrough: !0,
          tooltip: k(13026, null)
        };
      }
    }(this.files));
    this._register(this.decorationsService.registerDecorationsProvider(e));
  }
  get encoding() {
    return this._encoding || (this._encoding = this._register(this.instantiationService.createInstance(r3a))), this._encoding;
  }
  async read(e, t) {
    const [n, i] = await this.doRead(e, {
      ...t,
      preferUnbuffered: !0
    });
    return {
      ...n,
      encoding: i.detected.encoding || I4,
      value: await zts(i.stream, r => r.join(""))
    };
  }
  async readStream(e, t) {
    const [n, i] = await this.doRead(e, t);
    return {
      ...n,
      encoding: i.detected.encoding || I4,
      value: await hCi(i.stream)
    };
  }
  async doRead(e, t) {
    const n = new So();
    let i;
    if (t?.preferUnbuffered) {
      const r = await this.fileService.readFile(e, t, n.token);
      i = {
        ...r,
        value: nMe(r.value)
      };
    } else i = await this.fileService.readFileStream(e, t, n.token);
    try {
      const r = await this.doGetDecodedStream(e, i.value, t);
      return [i, r];
    } catch (r) {
      throw n.dispose(!0), r.decodeStreamErrorKind === 1 ? new Khh(k(13027, null, yll.FILE_BINARY_ERROR), 0, t) : r;
    }
  }
  async create(e, t) {
    const n = await ACt(e, async i => {
      const r = await this.getEncodedReadable(i.resource, i.value);
      return {
        resource: i.resource,
        contents: r,
        overwrite: i.options?.overwrite
      };
    }, {
      max: 16
    });
    return this.workingCopyFileService.create(n, ur.None, t);
  }
  async write(e, t, n) {
    const i = await this.getEncodedReadable(e, t, n);
    return n?.writeElevated && this.elevatedFileService.isSupported(e) ? this.elevatedFileService.writeFileElevated(e, i, n) : this.fileService.writeFile(e, i, n);
  }
  async getEncodedReadable(e, t, n) {
    const {
      encoding: i,
      addBOM: r
    } = await this.encoding.getWriteEncoding(e, n);
    if (i === I4 && !r) return typeof t > "u" ? void 0 : bo_(t);
    t = t || "";
    const s = typeof t == "string" ? _o_(t) : t;
    return gq_(s, i, {
      addBOM: r
    });
  }
  async getDecodedStream(e, t, n) {
    return (await this.doGetDecodedStream(e, t, n)).stream;
  }
  doGetDecodedStream(e, t, n) {
    return mq_(t, {
      acceptTextOnly: n?.acceptTextOnly ?? !1,
      guessEncoding: n?.autoGuessEncoding || this.textResourceConfigurationService.getValue(e, "files.autoGuessEncoding"),
      candidateGuessEncodings: n?.candidateGuessEncodings || this.textResourceConfigurationService.getValue(e, "files.candidateGuessEncodings"),
      overwriteEncoding: async i => this.validateDetectedEncoding(e, i ?? void 0, n)
    });
  }
  getEncoding(e) {
    return (e.scheme === ft.untitled ? this.untitled.get(e) : this.files.get(e))?.getEncoding() ?? this.encoding.getUnvalidatedEncodingForResource(e);
  }
  async resolveDecoding(e, t) {
    return {
      preferredEncoding: (await this.encoding.getPreferredReadEncoding(e, t, void 0)).encoding,
      guessEncoding: t?.autoGuessEncoding || this.textResourceConfigurationService.getValue(e, "files.autoGuessEncoding"),
      candidateGuessEncodings: t?.candidateGuessEncodings || this.textResourceConfigurationService.getValue(e, "files.candidateGuessEncodings")
    };
  }
  async validateDetectedEncoding(e, t, n) {
    const {
      encoding: i
    } = await this.encoding.getPreferredReadEncoding(e, n, t);
    return i;
  }
  resolveEncoding(e, t) {
    return this.encoding.getWriteEncoding(e, t);
  }
  async save(e, t) {
    if (e.scheme === ft.untitled) {
      const n = this.untitled.get(e);
      if (n) {
        let i;
        if (n.hasAssociatedFilePath ? i = await this.suggestSavePath(e) : i = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(e), t?.availableFileSystems), i) return this.saveAs(e, i, t);
      }
    } else {
      const n = this.files.get(e);
      if (n) return (await n.save(t)) ? e : void 0;
    }
  }
  async saveAs(e, t, n) {
    if (t || (t = await this.fileDialogService.pickFileToSave(await this.suggestSavePath(n?.suggestedTarget ?? e), n?.availableFileSystems)), !!t) {
      if (this.filesConfigurationService.isReadonly(t)) if (await this.confirmMakeWriteable(t)) this.filesConfigurationService.updateReadonly(t, !1);else return;
      return xc(e, t) ? this.save(e, {
        ...n,
        force: !0
      }) : this.fileService.hasProvider(e) && this.uriIdentityService.extUri.isEqual(e, t) && (await this.fileService.exists(e)) ? (await this.workingCopyFileService.move([{
        file: {
          source: e,
          target: t
        }
      }], ur.None), (await this.save(e, n)) || (await this.save(t, n)), t) : this.doSaveAs(e, t, n);
    }
  }
  async doSaveAs(e, t, n) {
    let i = !1;
    const r = this.files.get(e);
    if (r?.isResolved()) i = await this.doSaveAsTextFile(r, e, t, n);else if (this.fileService.hasProvider(e)) await this.fileService.copy(e, t, !0), i = !0;else {
      const s = this.modelService.getModel(e);
      s && (i = await this.doSaveAsTextFile(s, e, t, n));
    }
    if (i) {
      try {
        await this.revert(e);
      } catch (s) {
        this.logService.error(s);
      }
      return e.scheme === ft.untitled && this.untitled.notifyDidSave(e, t), t;
    }
  }
  async doSaveAsTextFile(e, t, n, i) {
    let r;
    const s = e;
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
      } catch (h) {
        if (o && (h.textFileOperationResult === 0 || h.fileOperationResult === 7)) return await this.fileService.del(n), this.doSaveAsTextFile(e, t, n, i);
        throw h;
      }
    }
    let c;
    if (e instanceof Eae && e.hasAssociatedFilePath && o && this.uriIdentityService.extUri.isEqual(n, rN(e.resource, this.environmentService.remoteAuthority, this.pathService.defaultUriScheme)) ? c = await this.confirmOverwrite(n) : c = !0, !c) return !1;
    let l;
    e instanceof Lye ? e.isResolved() && (l = e.textEditorModel ?? void 0) : l = e;
    let u;
    if (a.isResolved() && (u = a.textEditorModel), l && u) {
      a.updatePreferredEncoding(r), this.modelService.updateModel(u, Gyn(l.createSnapshot()));
      const h = l.getLanguageId(),
        p = u.getLanguageId();
      h !== ky && p === ky && u.setLanguage(h);
      const g = this.codeEditorService.getTransientModelProperties(l);
      if (g) for (const [f, v] of g) this.codeEditorService.setTransientModelProperty(u, f, v);
    }
    return i?.source || (i = {
      ...i,
      source: o ? RDt.TEXTFILE_SAVE_REPLACE_SOURCE : RDt.TEXTFILE_SAVE_CREATE_SOURCE
    }), a.save({
      ...i,
      from: t
    });
  }
  async confirmOverwrite(e) {
    const {
      confirmed: t
    } = await this.dialogService.confirm({
      type: "warning",
      message: k(13028, null, _o(e)),
      detail: k(13029, null, _o(e), _o(fl(e))),
      primaryButton: k(13030, null)
    });
    return t;
  }
  async confirmMakeWriteable(e) {
    const {
      confirmed: t
    } = await this.dialogService.confirm({
      type: "warning",
      message: k(13031, null, _o(e)),
      detail: k(13032, null),
      primaryButton: k(13033, null)
    });
    return t;
  }
  async suggestSavePath(e) {
    if (this.fileService.hasProvider(e)) return e;
    const t = this.environmentService.remoteAuthority,
      n = await this.fileDialogService.defaultFilePath();
    let i;
    if (e.scheme === ft.untitled) {
      const r = this.untitled.get(e);
      if (r) {
        if (r.hasAssociatedFilePath) return rN(e, t, this.pathService.defaultUriScheme);
        let s;
        (await this.pathService.hasValidBasename(Zr(n, r.name), r.name)) ? s = r.name : s = _o(e);
        const o = r.getLanguageId();
        o && o !== ky ? i = this.suggestFilename(o, s) : i = s;
      }
    }
    return i || (i = _o(e)), Zr(n, i);
  }
  suggestFilename(e, t) {
    if (!this.languageService.getLanguageName(e)) return t;
    const i = fD(t),
      r = this.languageService.getExtensions(e);
    if (r.includes(i)) return t;
    const s = r.at(0);
    if (s) return i ? `${t.substring(0, t.indexOf(i))}${s}` : `${t}${s}`;
    const o = this.languageService.getFilenames(e);
    return o.includes(t) ? t : o.at(0) ?? t;
  }
  async revert(e, t) {
    if (e.scheme === ft.untitled) {
      const n = this.untitled.get(e);
      if (n) return n.revert(t);
    } else {
      const n = this.files.get(e);
      if (n && (n.isDirty() || t?.force)) return n.revert(t);
    }
  }
  isDirty(e) {
    const t = e.scheme === ft.untitled ? this.untitled.get(e) : this.files.get(e);
    return t ? t.isDirty() : !1;
  }
};
RDt.TEXTFILE_SAVE_CREATE_SOURCE = U5.registerSource("textFileCreate.source", k(13021, null)), RDt.TEXTFILE_SAVE_REPLACE_SOURCE = U5.registerSource("textFileOverwrite.source", k(13022, null)), RDt = re([C(0, Mi), C(1, Qrt), C(2, Ed), C(3, wt), C(4, yc), C(5, nr), C(6, Mc), C(7, Uf), C(8, Fv), C(9, Zw), C(10, ic), C(11, ql), C(12, RH), C(13, xa), C(14, gc), C(15, Gn), C(16, Ann), C(17, _ae)], RDt);
var r3a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.textResourceConfigurationService = e, this.environmentService = t, this.contextService = n, this.uriIdentityService = i, this._encodingOverrides = this.getDefaultEncodingOverrides(), this.registerListeners();
  }
  get encodingOverrides() {
    return this._encodingOverrides;
  }
  set encodingOverrides(e) {
    this._encodingOverrides = e;
  }
  registerListeners() {
    this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.encodingOverrides = this.getDefaultEncodingOverrides()));
  }
  getDefaultEncodingOverrides() {
    const e = [];
    return e.push({
      parent: this.environmentService.userRoamingDataHome,
      encoding: I4
    }), e.push({
      extension: vee,
      encoding: I4
    }), e.push({
      parent: this.environmentService.untitledWorkspacesHome,
      encoding: I4
    }), this.contextService.getWorkspace().folders.forEach(t => {
      e.push({
        parent: Zr(t.uri, ".vscode"),
        encoding: I4
      });
    }), e;
  }
  async getWriteEncoding(e, t) {
    const {
      encoding: n,
      hasBOM: i
    } = await this.getPreferredWriteEncoding(e, t ? t.encoding : void 0);
    return {
      encoding: n,
      addBOM: i
    };
  }
  async getPreferredWriteEncoding(e, t) {
    const n = await this.getValidatedEncodingForResource(e, t);
    return {
      encoding: n,
      hasBOM: n === Xrt || n === Zrt || n === x2e
    };
  }
  async getPreferredReadEncoding(e, t, n) {
    let i;
    t?.encoding ? n === x2e && t.encoding === I4 ? i = x2e : i = t.encoding : typeof n == "string" ? i = n : this.textResourceConfigurationService.getValue(e, "files.encoding") === x2e && (i = I4);
    const r = await this.getValidatedEncodingForResource(e, i);
    return {
      encoding: r,
      hasBOM: r === Xrt || r === Zrt || r === x2e
    };
  }
  getUnvalidatedEncodingForResource(e, t) {
    let n;
    const i = this.getEncodingOverride(e);
    return i ? n = i : t ? n = t : n = this.textResourceConfigurationService.getValue(e, "files.encoding"), n || I4;
  }
  async getValidatedEncodingForResource(e, t) {
    let n = this.getUnvalidatedEncodingForResource(e, t);
    return n !== I4 && !(await fq_(n)) && (n = I4), n;
  }
  getEncodingOverride(e) {
    if (e && this.encodingOverrides?.length) {
      for (const t of this.encodingOverrides) if (t.parent && this.uriIdentityService.extUri.isEqualOrParent(e, t.parent) || t.extension && o1(e) === `.${t.extension}`) return t.encoding;
    }
  }
};
r3a = re([C(0, Fv), C(1, nr), C(2, ei), C(3, xa)], r3a), Dg(), Mn(), Wi(), L_(), OEt(), Nd(), nt(), Gl(), jc(), aE(), kd(), Tu(), ul(), El(), Xn(), gn(), OEe();
var s3a = class extends RDt {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, b, v, y), this.environmentService = s, this.registerListeners();
  }
  registerListeners() {
    this._register(this.lifecycleService.onWillShutdown(e => e.join(this.onWillShutdown(), {
      id: "join.textFiles",
      label: k(13040, null)
    })));
  }
  async onWillShutdown() {
    let e;
    for (; (e = this.files.models.filter(t => t.hasState(2))).length > 0;) await Lm.settled(e.map(t => t.joinState(2)));
  }
  async read(e, t) {
    return t = this.ensureLimits(t), super.read(e, t);
  }
  async readStream(e, t) {
    return t = this.ensureLimits(t), super.readStream(e, t);
  }
  ensureLimits(e) {
    let t;
    e ? t = e : t = Object.create(null);
    let n;
    return t.limits ? n = t.limits : (n = Object.create(null), t = {
      ...t,
      limits: n
    }), t;
  }
};
s3a = re([C(0, Mi), C(1, Qrt), C(2, Ed), C(3, wt), C(4, yc), C(5, yv), C(6, Mc), C(7, Uf), C(8, Fv), C(9, Zw), C(10, ic), C(11, ql), C(12, RH), C(13, xa), C(14, gc), C(15, Ann), C(16, Gn), C(17, _ae)], s3a), un(tm, s3a, 0), I(), Ul(), jc(), di(), L8(), jr(), Qt(), nt(), Sn(), Mn(), Wi(), lo(), I(), ut(), AF(), jc(), di(), L8(), jr(), Ui(), ga(), nt(), I(), ut(), Ui(), bu(), Wi(), tc(), Qt(), qn(), jc(), xu(), di(), tr(), Gl(), El(), VD(), hi(), jr(), Mp(), dn(), Ls(), ao(), wI(), Ct(), we(), gn(), $i(), aT(), Tu(), Hp(), Jt(), Si(), Ar(), Vn();
var zon;
(e => {
  e.ID = "workbench.action.files.openLocalFile", e.LABEL = k(12377, null);
  function t() {
    return n => n.get(Uf).pickFileAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [ft.file]
    });
  }
  e.handler = t;
})(zon || (zon = {}));
var Kon;
(e => {
  e.ID = "workbench.action.files.saveLocalFile", e.LABEL = k(12378, null);
  function t() {
    return n => {
      const i = n.get(hn),
        r = i.activeEditorPane;
      return r ? i.save({
        groupId: r.group.id,
        editor: r.input
      }, {
        saveAs: !0,
        availableFileSystems: [ft.file],
        reason: 1
      }) : Promise.resolve(void 0);
    };
  }
  e.handler = t;
})(Kon || (Kon = {}));
var Yon;
(e => {
  e.ID = "workbench.action.files.openLocalFolder", e.LABEL = k(12379, null);
  function t() {
    return n => n.get(Uf).pickFolderAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [ft.file]
    });
  }
  e.handler = t;
})(Yon || (Yon = {}));
var Xon;
(e => {
  e.ID = "workbench.action.files.openLocalFileFolder", e.LABEL = k(12380, null);
  function t() {
    return n => n.get(Uf).pickFileFolderAndOpen({
      forceNewWindow: !1,
      availableFileSystems: [ft.file]
    });
  }
  e.handler = t;
})(Xon || (Xon = {}));