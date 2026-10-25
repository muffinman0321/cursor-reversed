var dma = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    super(), this.editorService = e, this.editorGroupService = t, this.textFileService = n, this.configurationService = i, this.notificationService = r, this.contextService = s, this.instantiationService = o, this.userDataProfileService = a, this.userDataProfilesService = c, this.textModelResolverService = l, this.jsonEditingService = p, this.labelService = g, this.remoteAgentService = f, this.textEditorService = v, this.extensionService = y, this.progressService = w, this.storageService = E, this._onDispose = this._register(new be()), this._onDidDefaultSettingsContentChanged = this._register(new be()), this.onDidDefaultSettingsContentChanged = this._onDidDefaultSettingsContentChanged.event, this._requestedDefaultSettings = new UO(), this._settingsGroups = void 0, this._cachedSettingsEditor2Input = void 0, this.defaultKeybindingsResource = Ae.from({
      scheme: ft.vscode,
      authority: "defaultsettings",
      path: "/keybindings.json"
    }), this.defaultSettingsRawResource = Ae.from({
      scheme: ft.vscode,
      authority: "defaultsettings",
      path: "/defaultSettings.json"
    }), this._register(u.onDidUpdateKeybindings(() => {
      const x = h.getModel(this.defaultKeybindingsResource);
      x && h.updateModel(x, Bfm(u));
    })), this._register(b.registerHandler(this));
  }
  get userSettingsResource() {
    return this.userDataProfileService.currentProfile.settingsResource;
  }
  get workspaceSettingsResource() {
    if (this.contextService.getWorkbenchState() === 1) return null;
    const e = this.contextService.getWorkspace();
    return e.configuration || e.folders[0].toResource($Xt);
  }
  createOrGetCachedSettingsEditor2Input() {
    return (!this._cachedSettingsEditor2Input || this._cachedSettingsEditor2Input.isDisposed()) && (this._cachedSettingsEditor2Input = new mGe(Vfm(), this)), this._cachedSettingsEditor2Input;
  }
  getFolderSettingsResource(e) {
    const t = this.contextService.getWorkspaceFolder(e);
    return t ? t.toResource($Xt) : null;
  }
  hasDefaultSettingsContent(e) {
    return this.isDefaultSettingsResource(e) || xc(e, this.defaultSettingsRawResource) || xc(e, this.defaultKeybindingsResource);
  }
  getDefaultSettingsContent(e) {
    if (this.isDefaultSettingsResource(e)) {
      const t = this.getConfigurationTargetFromDefaultSettingsResource(e),
        n = this.getDefaultSettings(t);
      return this._requestedDefaultSettings.has(e) || (this._register(n.onDidChange(() => this._onDidDefaultSettingsContentChanged.fire(e))), this._requestedDefaultSettings.add(e)), n.getContentWithoutMostCommonlyUsed(!0);
    }
    if (xc(e, this.defaultSettingsRawResource)) return this._defaultRawSettingsEditorModel || (this._defaultRawSettingsEditorModel = this._register(this.instantiationService.createInstance(XOS, this.getDefaultSettings(3))), this._register(this._defaultRawSettingsEditorModel.onDidContentChanged(() => this._onDidDefaultSettingsContentChanged.fire(e)))), this._defaultRawSettingsEditorModel.content;
    if (xc(e, this.defaultKeybindingsResource)) return this.instantiationService.createInstance(uma, e).content;
  }
  async createPreferencesEditorModel(e) {
    if (this.isDefaultSettingsResource(e)) return this.createDefaultSettingsEditorModel(e);
    if (this.userSettingsResource.toString() === e.toString() || this.userDataProfilesService.defaultProfile.settingsResource.toString() === e.toString()) return this.createEditableSettingsEditorModel(3, e);
    const t = await this.getEditableSettingsURI(5);
    if (t && t.toString() === e.toString()) return this.createEditableSettingsEditorModel(5, t);
    if (this.contextService.getWorkbenchState() === 3) {
      const r = await this.getEditableSettingsURI(6, e);
      if (r && r.toString() === e.toString()) return this.createEditableSettingsEditorModel(6, e);
    }
    const n = await this.remoteAgentService.getEnvironment(),
      i = n ? n.settingsPath : null;
    return i && i.toString() === e.toString() ? this.createEditableSettingsEditorModel(4, e) : null;
  }
  openRawDefaultSettings() {
    return this.editorService.openEditor({
      resource: this.defaultSettingsRawResource
    });
  }
  openRawUserSettings() {
    return this.editorService.openEditor({
      resource: this.userSettingsResource
    });
  }
  shouldOpenJsonByDefault() {
    return this.configurationService.getValue("workbench.settings.editor") === "json";
  }
  openSettings(e = {}) {
    return e = {
      ...e,
      target: 3
    }, e.query && (e.jsonEditor = !1), this.open(this.userSettingsResource, e);
  }
  openLanguageSpecificSettings(e, t = {}) {
    return this.shouldOpenJsonByDefault() ? (t.query = void 0, t.revealSetting = {
      key: `[${e}]`,
      edit: !0
    }) : t.query = `@lang:${e}${t.query ? ` ${t.query}` : ""}`, t.target = t.target ?? 3, this.open(this.userSettingsResource, t);
  }
  open(e, t) {
    return t = {
      ...t,
      jsonEditor: t.jsonEditor ?? this.shouldOpenJsonByDefault()
    }, !t.jsonEditor && !this.hasSettingsEditor2Pane() && (t = {
      ...t,
      jsonEditor: !0
    }), t.jsonEditor ? this.openSettingsJson(e, t) : this.openSettings2(t);
  }
  hasSettingsEditor2Pane() {
    const e = this.createOrGetCachedSettingsEditor2Input();
    return !!yn.as(Bh.EditorPane).getEditorPane(e);
  }
  hasKeybindingsEditorPane() {
    const e = this.instantiationService.createInstance(jOe);
    try {
      return !!yn.as(Bh.EditorPane).getEditorPane(e);
    } finally {
      e.dispose();
    }
  }
  async openSettings2(e) {
    const t = this.createOrGetCachedSettingsEditor2Input();
    return e = {
      ...e,
      focusSearch: !0
    }, (await this.getEditorGroupFromOptions(e)).openEditor(t, Iur(e));
  }
  openApplicationSettings(e = {}) {
    return e = {
      ...e,
      target: 3
    }, this.open(this.userDataProfilesService.defaultProfile.settingsResource, e);
  }
  openUserSettings(e = {}) {
    return e = {
      ...e,
      target: 3
    }, this.open(this.userSettingsResource, e);
  }
  async openRemoteSettings(e = {}) {
    const t = await this.remoteAgentService.getEnvironment();
    t && (e = {
      ...e,
      target: 4
    }, this.open(t.settingsPath, e));
  }
  openWorkspaceSettings(e = {}) {
    return this.workspaceSettingsResource ? (e = {
      ...e,
      target: 5
    }, this.open(this.workspaceSettingsResource, e)) : (this.notificationService.info(k(12939, null)), Promise.reject(null));
  }
  async openFolderSettings(e = {}) {
    if (e = {
      ...e,
      target: 6
    }, !e.folderUri) throw new Error("Missing folder URI");
    const t = await this.getEditableSettingsURI(6, e.folderUri);
    if (!t) throw new Error(`Invalid folder URI - ${e.folderUri.toString()}`);
    return this.open(t, e);
  }
  async openGlobalKeybindingSettings(e, t) {
    if (t = {
      pinned: !0,
      revealIfOpened: !0,
      ...t
    }, !e && !this.hasKeybindingsEditorPane() && (e = !0), e) {
      const n = "// " + k(12940, null) + `
[
]`,
        i = this.userDataProfileService.currentProfile.keybindingsResource,
        r = !!this.configurationService.getValue("workbench.settings.openDefaultKeybindings");
      if (await this.createIfNotExists(i, n), r) {
        const s = t.groupId ?? this.editorGroupService.activeGroup.id,
          o = this.editorGroupService.addGroup(s, 3);
        await Promise.all([this.editorService.openEditor({
          resource: this.defaultKeybindingsResource,
          options: {
            pinned: !0,
            preserveFocus: !0,
            revealIfOpened: !0,
            override: yS.id
          },
          label: k(12941, null),
          description: ""
        }, s), this.editorService.openEditor({
          resource: i,
          options: t
        }, o.id)]);
      } else await this.editorService.openEditor({
        resource: i,
        options: t
      }, t.groupId);
    } else {
      const n = await this.editorService.openEditor(this.instantiationService.createInstance(jOe), {
        ...t
      }, t.groupId);
      t.query && n.search(t.query);
    }
  }
  openDefaultKeybindingsFile() {
    return this.editorService.openEditor({
      resource: this.defaultKeybindingsResource,
      label: k(12942, null)
    });
  }
  async getEditorGroupFromOptions(e) {
    let t = e?.groupId !== void 0 ? this.editorGroupService.getGroup(e.groupId) ?? this.editorGroupService.activeGroup : this.editorGroupService.activeGroup;
    if (e.openToSide && (t = (await this.instantiationService.invokeFunction(A8n, {}, cb))[0]), t.editors.some(i => i.typeId === sN)) {
      const i = this.editorGroupService.groups.find(r => !r.editors.some(s => s.typeId === sN));
      i ? t = i : t = this.editorGroupService.addGroup(t, 3);
    }
    return t;
  }
  async openSettingsJson(e, t) {
    const n = await this.getEditorGroupFromOptions(t),
      i = await this.doOpenSettingsJson(e, t, n);
    return i && t?.revealSetting && (await this.revealSetting(t.revealSetting.key, !!t.revealSetting.edit, i, e)), i;
  }
  async doOpenSettingsJson(e, t, n) {
    const i = !!this.configurationService.getValue(Aur),
      r = !!this.configurationService.getValue(xur);
    if (i || r) return this.doOpenSplitJSON(e, t, n);
    const s = t?.target ?? 2,
      o = await this.getOrCreateEditableSettingsEditorInput(s, e);
    return t = {
      ...t,
      pinned: !0
    }, await n.openEditor(o, {
      ...Iur(t)
    });
  }
  async doOpenSplitJSON(e, t = {}, n) {
    const i = t.target ?? 2;
    await this.createSettingsIfNotExists(i, e);
    const r = this.createSplitJsonEditorInput(i, e);
    return t = {
      ...t,
      pinned: !0
    }, n.openEditor(r, Iur(t));
  }
  createSplitJsonEditorInput(e, t) {
    const n = this.textEditorService.createTextEditor({
        resource: t
      }),
      i = this.textEditorService.createTextEditor({
        resource: this.getDefaultSettingsResource(e)
      });
    return this.instantiationService.createInstance(wk, n.getName(), void 0, i, n);
  }
  createSettings2EditorModel() {
    return this.instantiationService.createInstance(b0r, this.getDefaultSettings(3));
  }
  getConfigurationTargetFromDefaultSettingsResource(e) {
    return this.isDefaultWorkspaceSettingsResource(e) ? 5 : this.isDefaultFolderSettingsResource(e) ? 6 : 3;
  }
  isDefaultSettingsResource(e) {
    return this.isDefaultUserSettingsResource(e) || this.isDefaultWorkspaceSettingsResource(e) || this.isDefaultFolderSettingsResource(e);
  }
  isDefaultUserSettingsResource(e) {
    return e.authority === "defaultsettings" && e.scheme === ft.vscode && !!e.path.match(/\/(\d+\/)?settings\.json$/);
  }
  isDefaultWorkspaceSettingsResource(e) {
    return e.authority === "defaultsettings" && e.scheme === ft.vscode && !!e.path.match(/\/(\d+\/)?workspaceSettings\.json$/);
  }
  isDefaultFolderSettingsResource(e) {
    return e.authority === "defaultsettings" && e.scheme === ft.vscode && !!e.path.match(/\/(\d+\/)?resourceSettings\.json$/);
  }
  getDefaultSettingsResource(e) {
    switch (e) {
      case 5:
        return Ae.from({
          scheme: ft.vscode,
          authority: "defaultsettings",
          path: "/workspaceSettings.json"
        });
      case 6:
        return Ae.from({
          scheme: ft.vscode,
          authority: "defaultsettings",
          path: "/resourceSettings.json"
        });
    }
    return Ae.from({
      scheme: ft.vscode,
      authority: "defaultsettings",
      path: "/settings.json"
    });
  }
  async getOrCreateEditableSettingsEditorInput(e, t) {
    return await this.createSettingsIfNotExists(e, t), this.textEditorService.createTextEditor({
      resource: t
    });
  }
  async createEditableSettingsEditorModel(e, t) {
    const n = this.contextService.getWorkspace();
    if (n.configuration && n.configuration.toString() === t.toString()) {
      const r = await this.textModelResolverService.createModelReference(t);
      return this.instantiationService.createInstance(ama, r, e);
    }
    const i = await this.textModelResolverService.createModelReference(t);
    return this.instantiationService.createInstance(oma, i, e);
  }
  async createDefaultSettingsEditorModel(e) {
    const t = await this.textModelResolverService.createModelReference(e),
      n = this.getConfigurationTargetFromDefaultSettingsResource(e);
    return this.instantiationService.createInstance(Ffm, e, t, this.getDefaultSettings(n));
  }
  getDefaultSettings(e) {
    return e === 5 ? (this._defaultWorkspaceSettingsContentModel ??= this._register(new cma(this.getMostCommonlyUsedSettings(), e, this.configurationService)), this._defaultWorkspaceSettingsContentModel) : e === 6 ? (this._defaultFolderSettingsContentModel ??= this._register(new cma(this.getMostCommonlyUsedSettings(), e, this.configurationService)), this._defaultFolderSettingsContentModel) : (this._defaultUserSettingsContentModel ??= this._register(new cma(this.getMostCommonlyUsedSettings(), e, this.configurationService)), this._defaultUserSettingsContentModel);
  }
  async getEditableSettingsURI(e, t) {
    switch (e) {
      case 1:
        return this.userDataProfilesService.defaultProfile.settingsResource;
      case 2:
      case 3:
        return this.userSettingsResource;
      case 4:
        {
          const n = await this.remoteAgentService.getEnvironment();
          return n ? n.settingsPath : null;
        }
      case 5:
        return this.workspaceSettingsResource;
      case 6:
        if (t) return this.getFolderSettingsResource(t);
    }
    return null;
  }
  async createSettingsIfNotExists(e, t) {
    if (this.contextService.getWorkbenchState() === 3 && e === 5) {
      const n = this.contextService.getWorkspace().configuration;
      if (!n) return;
      const i = await this.textFileService.read(n);
      Object.keys(jk(i.value)).indexOf("settings") === -1 && (await this.jsonEditingService.write(t, [{
        path: ["settings"],
        value: {}
      }], !0));
      return;
    }
    await this.createIfNotExists(t, sFS);
  }
  async createIfNotExists(e, t) {
    try {
      await this.textFileService.read(e, {
        acceptTextOnly: !0
      });
    } catch (n) {
      if (n.fileOperationResult === 1) try {
        await this.textFileService.write(e, t);
        return;
      } catch (i) {
        throw new Error(k(12943, null, this.labelService.getUriLabel(e, {
          relative: !0
        }), Wm(i)));
      } else throw n;
    }
  }
  getMostCommonlyUsedSettings() {
    return ["files.autoSave", "editor.fontSize", "editor.fontFamily", "editor.tabSize", "editor.renderWhitespace", "editor.cursorStyle", "editor.multiCursorModifier", "editor.insertSpaces", "editor.wordWrap", "files.exclude", "files.associations", "workbench.editor.enablePreview"];
  }
  async revealSetting(e, t, n, i) {
    const r = n ? iF(n.getControl()) : null;
    if (!r) return;
    const s = await this.createPreferencesEditorModel(i);
    if (!s) return;
    const o = await this.getPositionToReveal(e, t, s, r);
    o && (r.setPosition(o), r.revealPositionNearTop(o), r.focus(), t && pP.get(r)?.triggerSuggest());
  }
  async getPositionToReveal(e, t, n, i) {
    const r = i.getModel();
    if (!r) return null;
    const s = yn.as(gu.Configuration).getConfigurationProperties()[e],
      o = IU.test(e);
    if (!s && !o) return null;
    let a = null;
    const c = s?.type ?? "object";
    let l = n.getPreference(e);
    if (!l && t) {
      let u = c === "object" || c === "array" ? this.configurationService.inspect(e).defaultValue : dss(c);
      if (u = u === void 0 && o ? {} : u, u !== void 0) {
        const h = n instanceof ama ? ["settings", e] : [e];
        await this.jsonEditingService.write(n.uri, [{
          path: h,
          value: u
        }], !1), l = n.getPreference(e);
      }
    }
    if (l) if (t) {
      if (up(l.value) || Array.isArray(l.value)) {
        a = {
          lineNumber: l.valueRange.startLineNumber,
          column: l.valueRange.startColumn + 1
        }, i.setPosition(a), await SMe.LineBreakInsert.runEditorCommand(null, i, null), a = {
          lineNumber: a.lineNumber + 1,
          column: r.getLineMaxColumn(a.lineNumber + 1)
        };
        const u = r.getLineFirstNonWhitespaceColumn(a.lineNumber);
        u && (i.setPosition({
          lineNumber: a.lineNumber,
          column: u
        }), await SMe.LineBreakInsert.runEditorCommand(null, i, null), a = {
          lineNumber: a.lineNumber,
          column: r.getLineMaxColumn(a.lineNumber)
        });
      } else a = {
        lineNumber: l.valueRange.startLineNumber,
        column: l.valueRange.endColumn
      };
    } else a = {
      lineNumber: l.keyRange.startLineNumber,
      column: l.keyRange.startColumn
    };
    return a;
  }
  getSetting(e) {
    if (!this._settingsGroups) {
      const t = this.getDefaultSettings(2),
        n = this._register(new on());
      n.value = t.onDidChange(() => {
        this._settingsGroups = void 0, n.clear();
      }), this._settingsGroups = t.getSettingsGroups();
    }
    for (const t of this._settingsGroups) for (const n of t.sections) for (const i of n.settings) if (Ufe(i.key, e) === 0) return i;
  }
  async handleURL(e) {
    if (Ufe(e.authority, i4o) !== 0) return !1;
    const t = e.path.split("/").filter(s => !!s),
      n = t.length > 0 ? t[0] : void 0;
    if (!n) return this.openSettings(), !0;
    let i = this.getSetting(n);
    !i && this.extensionService.extensions.length === 0 && (await this.progressService.withProgress({
      location: 10
    }, () => It.toPromise(this.extensionService.onDidRegisterExtensions)), i = this.getSetting(n));
    const r = {};
    return i && (r.query = n), this.openSettings(r), !0;
  }
  dispose() {
    this._cachedSettingsEditor2Input && !this._cachedSettingsEditor2Input.isDisposed() && this._cachedSettingsEditor2Input.dispose(), this._onDispose.fire(), super.dispose();
  }
};
dma = re([C(0, hn), C(1, ys), C(2, tm), C(3, qt), C(4, pi), C(5, ei), C(6, wt), C(7, Z_), C(8, zb), C(9, wc), C(10, Yr), C(11, yc), C(12, KZ), C(13, pc), C(14, Jd), C(15, Jot), C(16, Hoe), C(17, Ua), C(18, Om), C(19, _n)], dma), un(sg, dma, 1), I(), ut(), YE(), T7e(), gn(), hR(), rr(), vf(), Dg(), Wi(), jl(), mpe(), Mn(), aE();
var hma = class {
  constructor(e, t, n, i) {
    this.fileService = e, this.textModelResolverService = t, this.textFileService = n, this.filesConfigurationService = i, this.queue = new qre();
  }
  write(e, t) {
    return Promise.resolve(this.queue.queue(() => this.doWriteConfiguration(e, t)));
  }
  async doWriteConfiguration(e, t) {
    const n = await this.resolveAndValidate(e, !0);
    try {
      await this.writeToBuffer(n.object.textEditorModel, t);
    } finally {
      n.dispose();
    }
  }
  async writeToBuffer(e, t) {
    let n;
    try {
      n = this.filesConfigurationService.enableAutoSaveAfterShortDelay(e.uri);
      let i = !1;
      for (const r of t) {
        const s = this.getEdits(e, r)[0];
        i = !!s && this.applyEditsToBuffer(s, e) || i;
      }
      if (i) return this.textFileService.save(e.uri);
    } finally {
      n?.dispose();
    }
  }
  applyEditsToBuffer(e, t) {
    const n = t.getPositionAt(e.offset),
      i = t.getPositionAt(e.offset + e.length),
      r = new _t(n.lineNumber, n.column, i.lineNumber, i.column),
      s = t.getValueInRange(r);
    if (e.content !== s) {
      const o = s ? Iv.replace(r, e.content) : Iv.insert(n, e.content);
      return t.pushEditOperations([new Ja(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []), !0;
    }
    return !1;
  }
  getEdits(e, t) {
    const {
        tabSize: n,
        insertSpaces: i
      } = e.getOptions(),
      r = e.getEOL(),
      {
        path: s,
        value: o
      } = t;
    if (!s.length) {
      const a = JSON.stringify(o, null, i ? " ".repeat(n) : "	");
      return [{
        content: a,
        length: a.length,
        offset: 0
      }];
    }
    return Yq(e.getValue(), s, o, {
      tabSize: n,
      insertSpaces: i,
      eol: r
    });
  }
  async resolveModelReference(e) {
    return (await this.fileService.exists(e)) || (await this.textFileService.write(e, "{}", {
      encoding: "utf8"
    })), this.textModelResolverService.createModelReference(e);
  }
  hasParseErrors(e) {
    const t = [];
    return jk(e.getValue(), t, {
      allowTrailingComma: !0,
      allowEmptyContent: !0
    }), t.length > 0;
  }
  async resolveAndValidate(e, t) {
    const n = await this.resolveModelReference(e),
      i = n.object.textEditorModel;
    return this.hasParseErrors(i) ? (n.dispose(), this.reject(0)) : n;
  }
  reject(e) {
    const t = this.toErrorMessage(e);
    return Promise.reject(new H7h(t, e));
  }
  toErrorMessage(e) {
    switch (e) {
      case 0:
        return k(12300, null);
    }
  }
};
hma = re([C(0, Mi), C(1, wc), C(2, tm), C(3, Zw)], hma), un(KZ, hma, 1), I(), Qt(), nt(), we(), Gl(), Wrp(), Dg(), hi(), jl(), I(), ut(), Ct(), Sx(), Ir(), Dg(), Nc(), UXt(), rQ(), Wi(), El(), Gl(), gn(), Xn(), ga(), gL(), jXt(), aE(), xu(), Lr(), D8n(), Av(), E2e(), Tu(), Ui(), Hp(), jT(), mc(), bp(), ii(), Fo(), I(), Fo();
async function qfm(e, t, n) {
  let i;
  try {
    const r = await e.readFileStream(t);
    i = await b6(r.value);
  } catch {
    return 2;
  }
  return n.equals(i) ? 0 : 1;
}
async function zfm(e, t, n) {
  return (await qfm(e, t, n)) === 0;
}
async function Kfm(e, t) {
  try {
    const n = await e.stat(t);
    return {
      readonly: !!n.readonly,
      locked: !!n.locked
    };
  } catch {
    return {
      readonly: !1,
      locked: !1
    };
  }
}