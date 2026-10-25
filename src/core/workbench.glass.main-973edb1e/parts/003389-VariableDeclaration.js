var F$c = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    super(), this.editorService = t, this.editorGroupService = e, this.textFileService = n, this.configurationService = i, this.notificationService = r, this.contextService = s, this.instantiationService = o, this.userDataProfileService = a, this.userDataProfilesService = l, this.textModelResolverService = c, this.jsonEditingService = h, this.labelService = p, this.remoteAgentService = f, this.textEditorService = g, this.extensionService = b, this.progressService = y, this.storageService = S, this._onDispose = this._register(new Ze()), this._onDidDefaultSettingsContentChanged = this._register(new Ze()), this.onDidDefaultSettingsContentChanged = this._onDidDefaultSettingsContentChanged.event, this._requestedDefaultSettings = new lZ(), this._settingsGroups = void 0, this._cachedSettingsEditor2Input = void 0, this.defaultKeybindingsResource = st.from({
      scheme: Mt.vscode,
      authority: "defaultsettings",
      path: "/keybindings.json"
    }), this.defaultSettingsRawResource = st.from({
      scheme: Mt.vscode,
      authority: "defaultsettings",
      path: "/defaultSettings.json"
    }), this._register(u.onDidUpdateKeybindings(() => {
      const k = d.getModel(this.defaultKeybindingsResource);
      k && d.updateModel(k, aCb(u));
    })), this._register(_.registerHandler(this));
  }
  get userSettingsResource() {
    return this.userDataProfileService.currentProfile.settingsResource;
  }
  get workspaceSettingsResource() {
    if (this.contextService.getWorkbenchState() === 1) return null;
    const t = this.contextService.getWorkspace();
    return t.configuration || t.folders[0].toResource(ZMn);
  }
  createOrGetCachedSettingsEditor2Input() {
    return (!this._cachedSettingsEditor2Input || this._cachedSettingsEditor2Input.isDisposed()) && (this._cachedSettingsEditor2Input = new $Un(cKE(), this)), this._cachedSettingsEditor2Input;
  }
  getFolderSettingsResource(t) {
    const e = this.contextService.getWorkspaceFolder(t);
    return e ? e.toResource(ZMn) : null;
  }
  hasDefaultSettingsContent(t) {
    return this.isDefaultSettingsResource(t) || Xc(t, this.defaultSettingsRawResource) || Xc(t, this.defaultKeybindingsResource);
  }
  getDefaultSettingsContent(t) {
    if (this.isDefaultSettingsResource(t)) {
      const e = this.getConfigurationTargetFromDefaultSettingsResource(t),
        n = this.getDefaultSettings(e);
      return this._requestedDefaultSettings.has(t) || (this._register(n.onDidChange(() => this._onDidDefaultSettingsContentChanged.fire(t))), this._requestedDefaultSettings.add(t)), n.getContentWithoutMostCommonlyUsed(!0);
    }
    if (Xc(t, this.defaultSettingsRawResource)) return this._defaultRawSettingsEditorModel || (this._defaultRawSettingsEditorModel = this._register(this.instantiationService.createInstance(JVE, this.getDefaultSettings(3))), this._register(this._defaultRawSettingsEditorModel.onDidContentChanged(() => this._onDidDefaultSettingsContentChanged.fire(t)))), this._defaultRawSettingsEditorModel.content;
    if (Xc(t, this.defaultKeybindingsResource)) return this.instantiationService.createInstance(L$c, t).content;
  }
  async createPreferencesEditorModel(t) {
    if (this.isDefaultSettingsResource(t)) return this.createDefaultSettingsEditorModel(t);
    if (this.userSettingsResource.toString() === t.toString() || this.userDataProfilesService.defaultProfile.settingsResource.toString() === t.toString()) return this.createEditableSettingsEditorModel(3, t);
    const e = await this.getEditableSettingsURI(5);
    if (e && e.toString() === t.toString()) return this.createEditableSettingsEditorModel(5, e);
    if (this.contextService.getWorkbenchState() === 3) {
      const r = await this.getEditableSettingsURI(6, t);
      if (r && r.toString() === t.toString()) return this.createEditableSettingsEditorModel(6, t);
    }
    const n = await this.remoteAgentService.getEnvironment(),
      i = n ? n.settingsPath : null;
    return i && i.toString() === t.toString() ? this.createEditableSettingsEditorModel(4, t) : null;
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
  openSettings(t = {}) {
    return t = {
      ...t,
      target: 3
    }, t.query && (t.jsonEditor = !1), this.open(this.userSettingsResource, t);
  }
  openLanguageSpecificSettings(t, e = {}) {
    return this.shouldOpenJsonByDefault() ? (e.query = void 0, e.revealSetting = {
      key: `[${t}]`,
      edit: !0
    }) : e.query = `@lang:${t}${e.query ? ` ${e.query}` : ""}`, e.target = e.target ?? 3, this.open(this.userSettingsResource, e);
  }
  open(t, e) {
    return e = {
      ...e,
      jsonEditor: e.jsonEditor ?? this.shouldOpenJsonByDefault()
    }, !e.jsonEditor && !this.hasSettingsEditor2Pane() && (e = {
      ...e,
      jsonEditor: !0
    }), e.jsonEditor ? this.openSettingsJson(t, e) : this.openSettings2(e);
  }
  hasSettingsEditor2Pane() {
    const t = this.createOrGetCachedSettingsEditor2Input();
    return !!Ui.as(Vv.EditorPane).getEditorPane(t);
  }
  hasKeybindingsEditorPane() {
    const t = this.instantiationService.createInstance(wsn);
    try {
      return !!Ui.as(Vv.EditorPane).getEditorPane(t);
    } finally {
      t.dispose();
    }
  }
  async openSettings2(t) {
    const e = this.createOrGetCachedSettingsEditor2Input();
    return t = {
      ...t,
      focusSearch: !0
    }, (await this.getEditorGroupFromOptions(t)).openEditor(e, Xxl(t));
  }
  openApplicationSettings(t = {}) {
    return t = {
      ...t,
      target: 3
    }, this.open(this.userDataProfilesService.defaultProfile.settingsResource, t);
  }
  openUserSettings(t = {}) {
    return t = {
      ...t,
      target: 3
    }, this.open(this.userSettingsResource, t);
  }
  async openRemoteSettings(t = {}) {
    const e = await this.remoteAgentService.getEnvironment();
    e && (t = {
      ...t,
      target: 4
    }, this.open(e.settingsPath, t));
  }
  openWorkspaceSettings(t = {}) {
    return this.workspaceSettingsResource ? (t = {
      ...t,
      target: 5
    }, this.open(this.workspaceSettingsResource, t)) : (this.notificationService.info(D(12939, null)), Promise.reject(null));
  }
  async openFolderSettings(t = {}) {
    if (t = {
      ...t,
      target: 6
    }, !t.folderUri) throw new Error("Missing folder URI");
    const e = await this.getEditableSettingsURI(6, t.folderUri);
    if (!e) throw new Error(`Invalid folder URI - ${t.folderUri.toString()}`);
    return this.open(e, t);
  }
  async openGlobalKeybindingSettings(t, e) {
    if (e = {
      pinned: !0,
      revealIfOpened: !0,
      ...e
    }, !t && !this.hasKeybindingsEditorPane() && (t = !0), t) {
      const n = "// " + D(12940, null) + `
[
]`,
        i = this.userDataProfileService.currentProfile.keybindingsResource,
        r = !!this.configurationService.getValue("workbench.settings.openDefaultKeybindings");
      if (await this.createIfNotExists(i, n), r) {
        const s = e.groupId ?? this.editorGroupService.activeGroup.id,
          o = this.editorGroupService.addGroup(s, 3);
        await Promise.all([this.editorService.openEditor({
          resource: this.defaultKeybindingsResource,
          options: {
            pinned: !0,
            preserveFocus: !0,
            revealIfOpened: !0,
            override: lT.id
          },
          label: D(12941, null),
          description: ""
        }, s), this.editorService.openEditor({
          resource: i,
          options: e
        }, o.id)]);
      } else await this.editorService.openEditor({
        resource: i,
        options: e
      }, e.groupId);
    } else {
      const n = await this.editorService.openEditor(this.instantiationService.createInstance(wsn), {
        ...e
      }, e.groupId);
      e.query && n.search(e.query);
    }
  }
  openDefaultKeybindingsFile() {
    return this.editorService.openEditor({
      resource: this.defaultKeybindingsResource,
      label: D(12942, null)
    });
  }
  async getEditorGroupFromOptions(t) {
    let e = t?.groupId !== void 0 ? this.editorGroupService.getGroup(t.groupId) ?? this.editorGroupService.activeGroup : this.editorGroupService.activeGroup;
    if (t.openToSide && (e = (await this.instantiationService.invokeFunction(dDi, {}, _2))[0]), e.editors.some(i => i.typeId === iF)) {
      const i = this.editorGroupService.groups.find(r => !r.editors.some(s => s.typeId === iF));
      i ? e = i : e = this.editorGroupService.addGroup(e, 3);
    }
    return e;
  }
  async openSettingsJson(t, e) {
    const n = await this.getEditorGroupFromOptions(e),
      i = await this.doOpenSettingsJson(t, e, n);
    return i && e?.revealSetting && (await this.revealSetting(e.revealSetting.key, !!e.revealSetting.edit, i, t)), i;
  }
  async doOpenSettingsJson(t, e, n) {
    const i = !!this.configurationService.getValue(Cbs),
      r = !!this.configurationService.getValue(wbs);
    if (i || r) return this.doOpenSplitJSON(t, e, n);
    const s = e?.target ?? 2,
      o = await this.getOrCreateEditableSettingsEditorInput(s, t);
    return e = {
      ...e,
      pinned: !0
    }, await n.openEditor(o, {
      ...Xxl(e)
    });
  }
  async doOpenSplitJSON(t, e = {}, n) {
    const i = e.target ?? 2;
    await this.createSettingsIfNotExists(i, t);
    const r = this.createSplitJsonEditorInput(i, t);
    return e = {
      ...e,
      pinned: !0
    }, n.openEditor(r, Xxl(e));
  }
  createSplitJsonEditorInput(t, e) {
    const n = this.textEditorService.createTextEditor({
        resource: e
      }),
      i = this.textEditorService.createTextEditor({
        resource: this.getDefaultSettingsResource(t)
      });
    return this.instantiationService.createInstance(pC, n.getName(), void 0, i, n);
  }
  createSettings2EditorModel() {
    return this.instantiationService.createInstance(P$c, this.getDefaultSettings(3));
  }
  getConfigurationTargetFromDefaultSettingsResource(t) {
    return this.isDefaultWorkspaceSettingsResource(t) ? 5 : this.isDefaultFolderSettingsResource(t) ? 6 : 3;
  }
  isDefaultSettingsResource(t) {
    return this.isDefaultUserSettingsResource(t) || this.isDefaultWorkspaceSettingsResource(t) || this.isDefaultFolderSettingsResource(t);
  }
  isDefaultUserSettingsResource(t) {
    return t.authority === "defaultsettings" && t.scheme === Mt.vscode && !!t.path.match(/\/(\d+\/)?settings\.json$/);
  }
  isDefaultWorkspaceSettingsResource(t) {
    return t.authority === "defaultsettings" && t.scheme === Mt.vscode && !!t.path.match(/\/(\d+\/)?workspaceSettings\.json$/);
  }
  isDefaultFolderSettingsResource(t) {
    return t.authority === "defaultsettings" && t.scheme === Mt.vscode && !!t.path.match(/\/(\d+\/)?resourceSettings\.json$/);
  }
  getDefaultSettingsResource(t) {
    switch (t) {
      case 5:
        return st.from({
          scheme: Mt.vscode,
          authority: "defaultsettings",
          path: "/workspaceSettings.json"
        });
      case 6:
        return st.from({
          scheme: Mt.vscode,
          authority: "defaultsettings",
          path: "/resourceSettings.json"
        });
    }
    return st.from({
      scheme: Mt.vscode,
      authority: "defaultsettings",
      path: "/settings.json"
    });
  }
  async getOrCreateEditableSettingsEditorInput(t, e) {
    return await this.createSettingsIfNotExists(t, e), this.textEditorService.createTextEditor({
      resource: e
    });
  }
  async createEditableSettingsEditorModel(t, e) {
    const n = this.contextService.getWorkspace();
    if (n.configuration && n.configuration.toString() === e.toString()) {
      const r = await this.textModelResolverService.createModelReference(e);
      return this.instantiationService.createInstance(M$c, r, t);
    }
    const i = await this.textModelResolverService.createModelReference(e);
    return this.instantiationService.createInstance(R$c, i, t);
  }
  async createDefaultSettingsEditorModel(t) {
    const e = await this.textModelResolverService.createModelReference(t),
      n = this.getConfigurationTargetFromDefaultSettingsResource(t);
    return this.instantiationService.createInstance(oCb, t, e, this.getDefaultSettings(n));
  }
  getDefaultSettings(t) {
    return t === 5 ? (this._defaultWorkspaceSettingsContentModel ??= this._register(new D$c(this.getMostCommonlyUsedSettings(), t, this.configurationService)), this._defaultWorkspaceSettingsContentModel) : t === 6 ? (this._defaultFolderSettingsContentModel ??= this._register(new D$c(this.getMostCommonlyUsedSettings(), t, this.configurationService)), this._defaultFolderSettingsContentModel) : (this._defaultUserSettingsContentModel ??= this._register(new D$c(this.getMostCommonlyUsedSettings(), t, this.configurationService)), this._defaultUserSettingsContentModel);
  }
  async getEditableSettingsURI(t, e) {
    switch (t) {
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
        if (e) return this.getFolderSettingsResource(e);
    }
    return null;
  }
  async createSettingsIfNotExists(t, e) {
    if (this.contextService.getWorkbenchState() === 3 && t === 5) {
      const n = this.contextService.getWorkspace().configuration;
      if (!n) return;
      const i = await this.textFileService.read(n);
      Object.keys(VT(i.value)).indexOf("settings") === -1 && (await this.jsonEditingService.write(e, [{
        path: ["settings"],
        value: {}
      }], !0));
      return;
    }
    await this.createIfNotExists(e, lKE);
  }
  async createIfNotExists(t, e) {
    try {
      await this.textFileService.read(t, {
        acceptTextOnly: !0
      });
    } catch (n) {
      if (n.fileOperationResult === 1) try {
        await this.textFileService.write(t, e);
        return;
      } catch (i) {
        throw new Error(D(12943, null, this.labelService.getUriLabel(t, {
          relative: !0
        }), sg(i)));
      } else throw n;
    }
  }
  getMostCommonlyUsedSettings() {
    return ["files.autoSave", "editor.fontSize", "editor.fontFamily", "editor.tabSize", "editor.renderWhitespace", "editor.cursorStyle", "editor.multiCursorModifier", "editor.insertSpaces", "editor.wordWrap", "files.exclude", "files.associations", "workbench.editor.enablePreview"];
  }
  async revealSetting(t, e, n, i) {
    const r = n ? hO(n.getControl()) : null;
    if (!r) return;
    const s = await this.createPreferencesEditorModel(i);
    if (!s) return;
    const o = await this.getPositionToReveal(t, e, s, r);
    o && (r.setPosition(o), r.revealPositionNearTop(o), r.focus(), e && oX.get(r)?.triggerSuggest());
  }
  async getPositionToReveal(t, e, n, i) {
    const r = i.getModel();
    if (!r) return null;
    const s = Ui.as(_p.Configuration).getConfigurationProperties()[t],
      o = fz.test(t);
    if (!s && !o) return null;
    let a = null;
    const l = s?.type ?? "object";
    let c = n.getPreference(t);
    if (!c && e) {
      let u = l === "object" || l === "array" ? this.configurationService.inspect(t).defaultValue : L4o(l);
      if (u = u === void 0 && o ? {} : u, u !== void 0) {
        const d = n instanceof M$c ? ["settings", t] : [t];
        await this.jsonEditingService.write(n.uri, [{
          path: d,
          value: u
        }], !1), c = n.getPreference(t);
      }
    }
    if (c) if (e) {
      if (Sg(c.value) || Array.isArray(c.value)) {
        a = {
          lineNumber: c.valueRange.startLineNumber,
          column: c.valueRange.startColumn + 1
        }, i.setPosition(a), await Gyt.LineBreakInsert.runEditorCommand(null, i, null), a = {
          lineNumber: a.lineNumber + 1,
          column: r.getLineMaxColumn(a.lineNumber + 1)
        };
        const u = r.getLineFirstNonWhitespaceColumn(a.lineNumber);
        u && (i.setPosition({
          lineNumber: a.lineNumber,
          column: u
        }), await Gyt.LineBreakInsert.runEditorCommand(null, i, null), a = {
          lineNumber: a.lineNumber,
          column: r.getLineMaxColumn(a.lineNumber)
        });
      } else a = {
        lineNumber: c.valueRange.startLineNumber,
        column: c.valueRange.endColumn
      };
    } else a = {
      lineNumber: c.keyRange.startLineNumber,
      column: c.keyRange.startColumn
    };
    return a;
  }
  getSetting(t) {
    if (!this._settingsGroups) {
      const e = this.getDefaultSettings(2),
        n = this._register(new ei());
      n.value = e.onDidChange(() => {
        this._settingsGroups = void 0, n.clear();
      }), this._settingsGroups = e.getSettingsGroups();
    }
    for (const e of this._settingsGroups) for (const n of e.sections) for (const i of n.settings) if (uAe(i.key, t) === 0) return i;
  }
  async handleURL(t) {
    if (uAe(t.authority, xng) !== 0) return !1;
    const e = t.path.split("/").filter(s => !!s),
      n = e.length > 0 ? e[0] : void 0;
    if (!n) return this.openSettings(), !0;
    let i = this.getSetting(n);
    !i && this.extensionService.extensions.length === 0 && (await this.progressService.withProgress({
      location: 10
    }, () => sn.toPromise(this.extensionService.onDidRegisterExtensions)), i = this.getSetting(n));
    const r = {};
    return i && (r.query = n), this.openSettings(r), !0;
  }
  dispose() {
    this._cachedSettingsEditor2Input && !this._cachedSettingsEditor2Input.isDisposed() && this._cachedSettingsEditor2Input.dispose(), this._onDispose.fire(), super.dispose();
  }
};
F$c = Ae([F(0, mr), F(1, wa), F(2, lv), F(3, fi), F(4, $r), F(5, kr), F(6, _n), F(7, O0), F(8, dP), F(9, zh), F(10, Nl), F(11, ld), F(12, aTe), F(13, Kp), F(14, Fh), F(15, D3t), F(16, Tbe), F(17, nd), F(18, HS), F(19, yi)], F$c), Cn(xy, F$c, 1), E(), Lt(), PM(), HTt(), Xn(), $j(), Js(), wy(), y_(), fs(), Pm(), mMe(), Un(), ZI();
var B$c = class {
  constructor(t, e, n, i) {
    this.fileService = t, this.textModelResolverService = e, this.textFileService = n, this.filesConfigurationService = i, this.queue = new Rke();
  }
  write(t, e) {
    return Promise.resolve(this.queue.queue(() => this.doWriteConfiguration(t, e)));
  }
  async doWriteConfiguration(t, e) {
    const n = await this.resolveAndValidate(t, !0);
    try {
      await this.writeToBuffer(n.object.textEditorModel, e);
    } finally {
      n.dispose();
    }
  }
  async writeToBuffer(t, e) {
    let n;
    try {
      n = this.filesConfigurationService.enableAutoSaveAfterShortDelay(t.uri);
      let i = !1;
      for (const r of e) {
        const s = this.getEdits(t, r)[0];
        i = !!s && this.applyEditsToBuffer(s, t) || i;
      }
      if (i) return this.textFileService.save(t.uri);
    } finally {
      n?.dispose();
    }
  }
  applyEditsToBuffer(t, e) {
    const n = e.getPositionAt(t.offset),
      i = e.getPositionAt(t.offset + t.length),
      r = new zt(n.lineNumber, n.column, i.lineNumber, i.column),
      s = e.getValueInRange(r);
    if (t.content !== s) {
      const o = s ? Ak.replace(r, t.content) : Ak.insert(n, t.content);
      return e.pushEditOperations([new _u(n.lineNumber, n.column, n.lineNumber, n.column)], [o], () => []), !0;
    }
    return !1;
  }
  getEdits(t, e) {
    const {
        tabSize: n,
        insertSpaces: i
      } = t.getOptions(),
      r = t.getEOL(),
      {
        path: s,
        value: o
      } = e;
    if (!s.length) {
      const a = JSON.stringify(o, null, i ? " ".repeat(n) : "	");
      return [{
        content: a,
        length: a.length,
        offset: 0
      }];
    }
    return Ape(t.getValue(), s, o, {
      tabSize: n,
      insertSpaces: i,
      eol: r
    });
  }
  async resolveModelReference(t) {
    return (await this.fileService.exists(t)) || (await this.textFileService.write(t, "{}", {
      encoding: "utf8"
    })), this.textModelResolverService.createModelReference(t);
  }
  hasParseErrors(t) {
    const e = [];
    return VT(t.getValue(), e, {
      allowTrailingComma: !0,
      allowEmptyContent: !0
    }), e.length > 0;
  }
  async resolveAndValidate(t, e) {
    const n = await this.resolveModelReference(t),
      i = n.object.textEditorModel;
    return this.hasParseErrors(i) ? (n.dispose(), this.reject(0)) : n;
  }
  reject(t) {
    const e = this.toErrorMessage(t);
    return Promise.reject(new fFf(e, t));
  }
  toErrorMessage(t) {
    switch (t) {
      case 0:
        return D(12300, null);
    }
  }
};
B$c = Ae([F(0, Vr), F(1, zh), F(2, lv), F(3, gT)], B$c), Cn(aTe, B$c, 1), E(), Sn(), kt(), Ve(), Ep(), Ong(), y_(), Yi(), Pm(), E(), Lt(), qt(), uP(), Eo(), y_(), cd(), QMn(), oye(), fs(), Vp(), Ep(), Xn(), Xi(), Gl(), G4(), nDn(), ZI(), Xf(), fo(), mDi(), AC(), hxt(), sh(), Rr(), Cy(), b4(), id(), sb(), bi(), za(), E(), za();
async function mCb(t, e, n) {
  let i;
  try {
    const r = await t.readFileStream(e);
    i = await aW(r.value);
  } catch {
    return 2;
  }
  return n.equals(i) ? 0 : 1;
}
async function fCb(t, e, n) {
  return (await mCb(t, e, n)) === 0;
}
async function gCb(t, e) {
  try {
    const n = await t.stat(e);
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