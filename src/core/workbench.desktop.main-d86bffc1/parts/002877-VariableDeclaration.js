var lya = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.editor = e, this.primarySettingsModel = t, this.settingHighlighter = n, this.configurationService = i, this.instantiationService = r, this.contextMenuService = s, this.settingsGroups = [], this._onUpdateSetting = this._register(new be()), this.onUpdateSetting = this._onUpdateSetting.event, this.editPreferenceWidgetForCursorPosition = this._register(this.instantiationService.createInstance(GXp, e)), this.editPreferenceWidgetForMouseMove = this._register(this.instantiationService.createInstance(GXp, e)), this.toggleEditPreferencesForMouseMoveDelayer = new bg(75), this._register(this.editPreferenceWidgetForCursorPosition.onClick(o => this.onEditSettingClicked(this.editPreferenceWidgetForCursorPosition, o))), this._register(this.editPreferenceWidgetForMouseMove.onClick(o => this.onEditSettingClicked(this.editPreferenceWidgetForMouseMove, o))), this._register(this.editor.onDidChangeCursorPosition(o => this.onPositionChanged(o))), this._register(this.editor.onMouseMove(o => this.onMouseMoved(o))), this._register(this.editor.onDidChangeConfiguration(() => this.onConfigurationChanged()));
  }
  render(e, t) {
    this.editPreferenceWidgetForCursorPosition.hide(), this.editPreferenceWidgetForMouseMove.hide(), this.settingsGroups = e, this.associatedPreferencesModel = t;
    const n = this.getSettings(this.editor.getPosition().lineNumber);
    n.length && this.showEditPreferencesWidget(this.editPreferenceWidgetForCursorPosition, n);
  }
  isDefaultSettings() {
    return this.primarySettingsModel instanceof Ffm;
  }
  onConfigurationChanged() {
    this.editor.getOption(59) || (this.editPreferenceWidgetForCursorPosition.hide(), this.editPreferenceWidgetForMouseMove.hide());
  }
  onPositionChanged(e) {
    this.editPreferenceWidgetForMouseMove.hide();
    const t = this.getSettings(e.position.lineNumber);
    t.length ? this.showEditPreferencesWidget(this.editPreferenceWidgetForCursorPosition, t) : this.editPreferenceWidgetForCursorPosition.hide();
  }
  onMouseMoved(e) {
    const t = this.getEditPreferenceWidgetUnderMouse(e);
    if (t) {
      this.onMouseOver(t);
      return;
    }
    this.settingHighlighter.clear(), this.toggleEditPreferencesForMouseMoveDelayer.trigger(() => this.toggleEditPreferenceWidgetForMouseMove(e));
  }
  getEditPreferenceWidgetUnderMouse(e) {
    if (e.target.type === 2) {
      const t = e.target.position.lineNumber;
      if (this.editPreferenceWidgetForMouseMove.getLine() === t && this.editPreferenceWidgetForMouseMove.isVisible()) return this.editPreferenceWidgetForMouseMove;
      if (this.editPreferenceWidgetForCursorPosition.getLine() === t && this.editPreferenceWidgetForCursorPosition.isVisible()) return this.editPreferenceWidgetForCursorPosition;
    }
  }
  toggleEditPreferenceWidgetForMouseMove(e) {
    const t = e.target.position ? this.getSettings(e.target.position.lineNumber) : null;
    t && t.length ? this.showEditPreferencesWidget(this.editPreferenceWidgetForMouseMove, t) : this.editPreferenceWidgetForMouseMove.hide();
  }
  showEditPreferencesWidget(e, t) {
    const n = t[0].valueRange.startLineNumber;
    this.editor.getOption(59) && this.marginFreeFromOtherDecorations(n) && (e.show(n, k(8585, null), t), (e === this.editPreferenceWidgetForCursorPosition ? this.editPreferenceWidgetForMouseMove : this.editPreferenceWidgetForCursorPosition).hide());
  }
  marginFreeFromOtherDecorations(e) {
    const t = this.editor.getLineDecorations(e);
    if (t) {
      for (const {
        options: n
      } of t) if (n.glyphMarginClassName && n.glyphMarginClassName.indexOf(Ft.asClassName($Sr)) === -1) return !1;
    }
    return !0;
  }
  getSettings(e) {
    const t = this.getConfigurationsMap();
    return this.getSettingsAtLineNumber(e).filter(n => {
      const i = t[n.key];
      if (i) {
        if (i.policy && this.configurationService.inspect(n.key).policyValue !== void 0) return !1;
        if (this.isDefaultSettings()) return n.key !== "launch";
        if ((i.type === "boolean" || i.enum) && (this.primarySettingsModel.configurationTarget !== 6 || i.scope === 5 || i.scope === 6)) return !0;
      }
      return !1;
    });
  }
  getSettingsAtLineNumber(e) {
    let t = 0;
    const n = [];
    for (const i of this.settingsGroups) {
      if (i.range.startLineNumber > e) break;
      if (e >= i.range.startLineNumber && e <= i.range.endLineNumber) for (const r of i.sections) for (const s of r.settings) {
        if (s.range.startLineNumber > e) break;
        if (e >= s.range.startLineNumber && e <= s.range.endLineNumber) if (!this.isDefaultSettings() && s.overrides.length) for (const o of s.overrides) e >= o.range.startLineNumber && e <= o.range.endLineNumber && n.push({
          ...o,
          index: t,
          groupId: i.id
        });else n.push({
          ...s,
          index: t,
          groupId: i.id
        });
        t++;
      }
    }
    return n;
  }
  onMouseOver(e) {
    this.settingHighlighter.highlight(e.preferences[0]);
  }
  onEditSettingClicked(e, t) {
    Xc.stop(t.event, !0);
    const n = this.getSettings(e.getLine()).length === 1 ? this.getActions(e.preferences[0], this.getConfigurationsMap()[e.preferences[0].key]) : e.preferences.map(i => new oN(`preferences.submenu.${i.key}`, i.key, this.getActions(i, this.getConfigurationsMap()[i.key])));
    this.contextMenuService.showContextMenu({
      getAnchor: () => t.event,
      getActions: () => n
    });
  }
  activateOnSetting(e) {
    const t = e.keyRange.startLineNumber,
      n = this.getSettings(t);
    if (!n.length) return !1;
    this.editPreferenceWidgetForMouseMove.show(t, "", n);
    const i = this.getActions(this.editPreferenceWidgetForMouseMove.preferences[0], this.getConfigurationsMap()[this.editPreferenceWidgetForMouseMove.preferences[0].key]);
    return this.contextMenuService.showContextMenu({
      getAnchor: () => this.toAbsoluteCoords(new Yn(t, 1)),
      getActions: () => i
    }), !0;
  }
  toAbsoluteCoords(e) {
    const t = this.editor.getScrolledVisiblePosition(e),
      n = Nk(this.editor.getDomNode()),
      i = n.left + t.left,
      r = n.top + t.top + t.height;
    return {
      x: i,
      y: r + 10
    };
  }
  getConfigurationsMap() {
    return yn.as(gu.Configuration).getConfigurationProperties();
  }
  getActions(e, t) {
    return t.type === "boolean" ? [{
      id: "truthyValue",
      label: "true",
      tooltip: "true",
      enabled: !0,
      run: () => this.updateSetting(e.key, !0, e),
      class: void 0
    }, {
      id: "falsyValue",
      label: "false",
      tooltip: "false",
      enabled: !0,
      run: () => this.updateSetting(e.key, !1, e),
      class: void 0
    }] : t.enum ? t.enum.map(n => ({
      id: n,
      label: JSON.stringify(n),
      tooltip: JSON.stringify(n),
      enabled: !0,
      run: () => this.updateSetting(e.key, n, e),
      class: void 0
    })) : this.getDefaultActions(e);
  }
  getDefaultActions(e) {
    if (this.isDefaultSettings()) {
      const t = this.associatedPreferencesModel.getPreference(e.key);
      return [{
        id: "setDefaultValue",
        label: k(t ? 8586 : 8587, null),
        tooltip: k(t ? 8588 : 8589, null),
        enabled: !0,
        run: () => this.updateSetting(e.key, e.value, e),
        class: void 0
      }];
    }
    return [];
  }
  updateSetting(e, t, n) {
    this._onUpdateSetting.fire({
      key: e,
      value: t,
      source: n
    });
  }
};
lya = re([C(3, qt), C(4, wt), C(5, Jo)], lya);
var uya = class extends Ee {
  constructor(e, t) {
    super(), this.editor = e, this.fixedHighlighter = this._register(t.createInstance(RWe)), this.volatileHighlighter = this._register(t.createInstance(RWe));
  }
  highlight(e, t = !1) {
    this.volatileHighlighter.removeHighlightRange(), this.fixedHighlighter.removeHighlightRange(), (t ? this.fixedHighlighter : this.volatileHighlighter).highlightRange({
      range: e.valueRange,
      resource: this.editor.getModel().uri
    }, this.editor), this.editor.revealLineInCenterIfOutsideViewport(e.valueRange.startLineNumber, KT.Smooth);
  }
  clear(e = !1) {
    this.volatileHighlighter.removeHighlightRange(), e && this.fixedHighlighter.removeHighlightRange();
  }
};
uya = re([C(1, wt)], uya);
var dya = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.editor = e, this.settingsEditorModel = t, this.markerService = n, this.environmentService = i, this.configurationService = r, this.workspaceTrustManagementService = s, this.uriIdentityService = o, this.userDataProfileService = c, this.userDataProfilesService = l, this.renderingDelayer = new bg(200), this.codeActions = new $c(u => this.uriIdentityService.extUri.getComparisonKey(u)), this._register(this.editor.getModel().onDidChangeContent(() => this.delayedRender())), this._register(It.filter(this.configurationService.onDidChangeConfiguration, u => u.source === 7)(() => this.delayedRender())), this._register(a.codeActionProvider.register({
      pattern: t.uri.path
    }, this)), this._register(c.onDidChangeCurrentProfile(() => this.delayedRender()));
  }
  delayedRender() {
    this.renderingDelayer.trigger(() => this.render());
  }
  render() {
    this.codeActions.clear();
    const e = this.generateMarkerData();
    e.length ? this.markerService.changeOne("UnsupportedSettingsRenderer", this.settingsEditorModel.uri, e) : this.markerService.remove("UnsupportedSettingsRenderer", [this.settingsEditorModel.uri]);
  }
  async provideCodeActions(e, t, n, i) {
    const r = [],
      s = this.codeActions.get(e.uri);
    if (s) for (const [o, a] of s) o.containsRange(t) && r.push(...a);
    return {
      actions: r,
      dispose: () => {}
    };
  }
  generateMarkerData() {
    const e = [],
      t = yn.as(gu.Configuration).getConfigurationProperties();
    for (const n of this.settingsEditorModel.settingsGroups) for (const i of n.sections) for (const r of i.settings) {
      if (IU.test(r.key)) {
        r.overrides && this.handleOverrides(r.overrides, t, e);
        continue;
      }
      const s = t[r.key];
      if (s) {
        if (this.handleUnstableSettingConfiguration(r, s, e), this.handlePolicyConfiguration(r, s, e)) continue;
        switch (this.settingsEditorModel.configurationTarget) {
          case 3:
            this.handleLocalUserConfiguration(r, s, e);
            break;
          case 4:
            this.handleRemoteUserConfiguration(r, s, e);
            break;
          case 5:
            this.handleWorkspaceConfiguration(r, s, e);
            break;
          case 6:
            this.handleWorkspaceFolderConfiguration(r, s, e);
            break;
        }
      } else e.push(this.generateUnknownConfigurationMarker(r));
    }
    return e;
  }
  handlePolicyConfiguration(e, t, n) {
    return !t.policy || this.configurationService.inspect(e.key).policyValue === void 0 || this.settingsEditorModel.configurationTarget === 7 ? !1 : (n.push({
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8590, null)
    }), !0);
  }
  handleOverrides(e, t, n) {
    for (const i of e || []) {
      const r = t[i.key];
      r ? r.scope !== 6 && n.push({
        severity: ac.Hint,
        tags: [1],
        ...i.range,
        message: k(8591, null)
      }) : n.push(this.generateUnknownConfigurationMarker(i));
    }
  }
  handleLocalUserConfiguration(e, t, n) {
    !this.userDataProfileService.currentProfile.isDefault && !this.userDataProfileService.currentProfile.useDefaultFlags?.settings && (xc(this.userDataProfilesService.defaultProfile.settingsResource, this.settingsEditorModel.uri) && !this.configurationService.isSettingAppliedForAllProfiles(e.key) ? n.push({
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8592, null)
    }) : xc(this.userDataProfileService.currentProfile.settingsResource, this.settingsEditorModel.uri) && (t.scope && NIe.includes(t.scope) ? n.push(this.generateUnsupportedApplicationSettingMarker(e)) : this.configurationService.isSettingAppliedForAllProfiles(e.key) && n.push({
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8593, null, Gz)
    }))), this.environmentService.remoteAuthority && (t.scope === 2 || t.scope === 3 || t.scope === 7) && n.push({
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8594, null)
    });
  }
  handleRemoteUserConfiguration(e, t, n) {
    t.scope === 1 && n.push(this.generateUnsupportedApplicationSettingMarker(e));
  }
  handleWorkspaceConfiguration(e, t, n) {
    if (t.scope && NIe.includes(t.scope) && n.push(this.generateUnsupportedApplicationSettingMarker(e)), t.scope === 2 && n.push(this.generateUnsupportedMachineSettingMarker(e)), !this.workspaceTrustManagementService.isWorkspaceTrusted() && t.restricted) {
      const i = this.generateUntrustedSettingMarker(e);
      n.push(i);
      const r = this.generateUntrustedSettingCodeActions([i]);
      this.addCodeActions(i, r);
    }
  }
  handleWorkspaceFolderConfiguration(e, t, n) {
    if (t.scope && NIe.includes(t.scope) && n.push(this.generateUnsupportedApplicationSettingMarker(e)), t.scope === 2 && n.push(this.generateUnsupportedMachineSettingMarker(e)), t.scope === 4 && n.push({
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8595, null)
    }), !this.workspaceTrustManagementService.isWorkspaceTrusted() && t.restricted) {
      const i = this.generateUntrustedSettingMarker(e);
      n.push(i);
      const r = this.generateUntrustedSettingCodeActions([i]);
      this.addCodeActions(i, r);
    }
  }
  handleUnstableSettingConfiguration(e, t, n) {
    t.tags?.includes("preview") ? n.push(this.generatePreviewSettingMarker(e)) : t.tags?.includes("experimental") && n.push(this.generateExperimentalSettingMarker(e));
  }
  generateUnsupportedApplicationSettingMarker(e) {
    return {
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8596, null)
    };
  }
  generateUnsupportedMachineSettingMarker(e) {
    return {
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8597, null)
    };
  }
  generateUntrustedSettingMarker(e) {
    return {
      severity: ac.Warning,
      ...e.range,
      message: k(8598, null)
    };
  }
  generateUnknownConfigurationMarker(e) {
    return {
      severity: ac.Hint,
      tags: [1],
      ...e.range,
      message: k(8599, null)
    };
  }
  generateUntrustedSettingCodeActions(e) {
    return [{
      title: k(8600, null),
      command: {
        id: "workbench.trust.manage",
        title: k(8601, null)
      },
      diagnostics: e,
      kind: lv.QuickFix.value
    }];
  }
  generatePreviewSettingMarker(e) {
    return {
      severity: ac.Hint,
      ...e.range,
      message: KCm
    };
  }
  generateExperimentalSettingMarker(e) {
    return {
      severity: ac.Hint,
      ...e.range,
      message: YCm
    };
  }
  addCodeActions(e, t) {
    let n = this.codeActions.get(this.settingsEditorModel.uri);
    n || (n = [], this.codeActions.set(this.settingsEditorModel.uri, n)), n.push([_t.lift(e), t]);
  }
  dispose() {
    this.markerService.remove("UnsupportedSettingsRenderer", [this.settingsEditorModel.uri]), this.codeActions.clear(), super.dispose();
  }
};
dya = re([C(2, tT), C(3, nr), C(4, Une), C(5, oE), C(6, xa), C(7, sl), C(8, Z_), C(9, zb)], dya);
var wRt = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.editor = e, this.workspaceSettingsEditorModel = t, this.workspaceContextService = n, this.markerService = i, this.renderingDelayer = new bg(200), this.decorations = this.editor.createDecorationsCollection(), this._register(this.editor.getModel().onDidChangeContent(() => this.renderingDelayer.trigger(() => this.render())));
  }
  render() {
    const e = [];
    if (this.workspaceContextService.getWorkbenchState() === 3 && this.workspaceSettingsEditorModel instanceof ama) {
      const t = [];
      for (const n of this.workspaceSettingsEditorModel.configurationGroups) for (const i of n.sections) for (const r of i.settings) wRt.supportedKeys.includes(r.key) || e.push({
        severity: ac.Hint,
        tags: [1],
        ...r.range,
        message: k(8602, null)
      });
      this.decorations.set(t.map(n => this.createDecoration(n)));
    }
    e.length ? this.markerService.changeOne("WorkspaceConfigurationRenderer", this.workspaceSettingsEditorModel.uri, e) : this.markerService.remove("WorkspaceConfigurationRenderer", [this.workspaceSettingsEditorModel.uri]);
  }
  createDecoration(e) {
    return {
      range: e,
      options: wRt._DIM_CONFIGURATION_
    };
  }
  dispose() {
    this.markerService.remove("WorkspaceConfigurationRenderer", [this.workspaceSettingsEditorModel.uri]), this.decorations.clear(), super.dispose();
  }
};
wRt.supportedKeys = ["folders", "tasks", "launch", "extensions", "settings", "remoteAuthority", "transient"], wRt._DIM_CONFIGURATION_ = Zd.register({
  description: "dim-configuration",
  stickiness: 1,
  inlineClassName: "dim-configuration"
}), wRt = re([C(2, ei), C(3, tT)], wRt), QS();
var UKn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.editor = e, this.instantiationService = t, this.preferencesService = n, this.workspaceContextService = i, this.disposables = this._register(new We()), this._createPreferencesRenderer(), this._register(this.editor.onDidChangeModel(r => this._createPreferencesRenderer())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this._createPreferencesRenderer()));
  }
  async _createPreferencesRenderer() {
    this.disposables.clear(), this.currentRenderer = void 0;
    const e = this.editor.getModel();
    if (e && /\.(json|code-workspace)$/.test(e.uri.path)) {
      const t = Kmt(this.disposables),
        n = await this.preferencesService.createPreferencesEditorModel(e.uri);
      if (n instanceof oma && this.editor.getModel()) {
        if (t.isCancellationRequested) {
          n.dispose();
          return;
        }
        switch (this.disposables.add(n), n.configurationTarget) {
          case 5:
            this.currentRenderer = this.disposables.add(this.instantiationService.createInstance(cya, this.editor, n));
            break;
          default:
            this.currentRenderer = this.disposables.add(this.instantiationService.createInstance(D1r, this.editor, n));
            break;
        }
      }
      this.currentRenderer?.render();
    }
  }
};
UKn.ID = "editor.contrib.settings", UKn = re([C(1, wt), C(2, sg), C(3, ei)], UKn), I(), we(), Ui(), ut(), Sn(), _h(), pr(), di(), Ux(), j8(), qx(), QS(), py(), Wi(), I(), ii(), we(), hi(), Qt(), Wi(), QS(), Ct(), pr(), F3(), Fo(), Xn(), Ui();
var _nn = yn.as(p2.JSONContribution),
  oFe = class extends Ee {
    constructor(e, t) {
      super(), this.preferencesService = e, this.logService = t, this._onDidChangeFile = this._register(new be()), this.onDidChangeFile = this._onDidChangeFile.event, this.capabilities = 2050, this.onDidChangeCapabilities = It.None, this._register(_nn.onDidChangeSchema(n => {
        this._onDidChangeFile.fire([{
          resource: Ae.parse(n),
          type: 0
        }]);
      })), this._register(_nn.onDidChangeSchemaAssociations(() => {
        this._onDidChangeFile.fire([{
          resource: oFe.SCHEMA_ASSOCIATIONS,
          type: 0
        }]);
      })), this._register(e.onDidDefaultSettingsContentChanged(n => {
        this._onDidChangeFile.fire([{
          resource: n,
          type: 0
        }]);
      }));
    }
    async readFile(e) {
      if (e.scheme !== oFe.SCHEMA) throw new Hbi();
      let t;
      if (e.authority === "schemas" ? t = this.getSchemaContent(e) : e.authority === oFe.SCHEMA_ASSOCIATIONS.authority ? t = JSON.stringify(_nn.getSchemaAssociations()) : e.authority === "defaultsettings" && (t = this.preferencesService.getDefaultSettingsContent(e)), t) return Ai.fromString(t).buffer;
      throw xb.FileNotFound;
    }
    async stat(e) {
      if (_nn.hasSchemaContent(e.toString()) || this.preferencesService.hasDefaultSettingsContent(e)) {
        const t = Date.now();
        return {
          type: GP.File,
          permissions: B9e.Readonly,
          mtime: t,
          ctime: t,
          size: 0
        };
      }
      if (xc(e, oFe.SCHEMA_ASSOCIATIONS)) {
        const t = Date.now();
        return {
          type: GP.File,
          permissions: B9e.Readonly,
          mtime: t,
          ctime: t,
          size: 0
        };
      }
      throw xb.FileNotFound;
    }
    watch(e, t) {
      return Ee.None;
    }
    async mkdir(e) {}
    async readdir(e) {
      return [];
    }
    async rename(e, t, n) {}
    async delete(e, t) {}
    async writeFile() {
      throw new Hbi();
    }
    getSchemaContent(e) {
      const t = Date.now(),
        n = _nn.getSchemaContent(e.toString()) ?? "{}",
        i = this.logService.getLevel();
      if (i === Nh.Debug || i === Nh.Trace) {
        const r = Date.now(),
          s = JSON.stringify(_nn.getSchemaContributions().schemas[e.toString()]);
        this.logService.debug(`${e.toString()}: ${s.length} -> ${n.length} (${Math.round((s.length - n.length) / s.length * 100)}%) Took ${r - t}ms`);
      }
      return n;
    }
  };
oFe.SCHEMA = ft.vscode, oFe.SCHEMA_ASSOCIATIONS = Ae.parse(`${ft.vscode}://schemas-associations/schemas-associations.json`), oFe = re([C(0, sg), C(1, Gn)], oFe), nt();
var $Kn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.instantiationService = t, this.preferencesService = n, this.userDataProfileService = i, this.workspaceService = r, this.configurationService = s, this.editorResolverService = o, this.textEditorService = a, this.editorOpeningListener = this._register(new on()), this._register(this.configurationService.onDidChangeConfiguration(l => {
      (l.affectsConfiguration(Aur) || l.affectsConfiguration(xur)) && this.handleSettingsEditorRegistration();
    })), this.handleSettingsEditorRegistration();
    const c = this._register(this.instantiationService.createInstance(oFe));
    this._register(e.registerProvider(oFe.SCHEMA, c));
  }
  handleSettingsEditorRegistration() {
    this.configurationService.getValue(Aur) || this.configurationService.getValue(xur) ? this.editorOpeningListener.value = this.editorResolverService.registerEditor("**/settings.json", {
      id: wk.ID,
      label: k(8803, null),
      priority: _b.builtin
    }, {}, {
      createEditorInput: ({
        resource: e,
        options: t
      }) => {
        if (xc(e, this.userDataProfileService.currentProfile.settingsResource)) return {
          editor: this.preferencesService.createSplitJsonEditorInput(3, e),
          options: t
        };
        const n = this.workspaceService.getWorkbenchState();
        if (n === 2) {
          const i = this.workspaceService.getWorkspace().folders;
          if (xc(e, i[0].toResource($Xt))) return {
            editor: this.preferencesService.createSplitJsonEditorInput(5, e),
            options: t
          };
        } else if (n === 3) {
          const i = this.workspaceService.getWorkspace().folders;
          for (const r of i) if (xc(e, r.toResource($Xt))) return {
            editor: this.preferencesService.createSplitJsonEditorInput(6, e),
            options: t
          };
        }
        return {
          editor: this.textEditorService.createTextEditor({
            resource: e
          }),
          options: t
        };
      }
    }) : this.editorOpeningListener.clear();
  }
};
$Kn.ID = "workbench.contrib.preferences", $Kn = re([C(0, Mi), C(1, wt), C(2, sg), C(3, Z_), C(4, ei), C(5, qt), C(6, Vx), C(7, Jot)], $Kn);
var vzS = yn.as(gu.Configuration);
vzS.registerConfiguration({
  ...lz,
  properties: {
    "workbench.settings.enableNaturalLanguageSearch": {
      type: "boolean",
      description: k(8804, null),
      default: !0,
      scope: 4,
      tags: ["usesOnlineServices"]
    },
    "workbench.settings.settingsSearchTocBehavior": {
      type: "string",
      enum: ["hide", "filter"],
      enumDescriptions: [k(8805, null), k(8806, null)],
      description: k(8807, null),
      default: "filter",
      scope: 4
    }
  }
}), $i(), jr(), I(), xo(), Hr(), ni(), wi(), dn(), Id(), C3h(), I(), V2();
var XCm = "general",
  hya = ["general", "profile", "vscode-settings", "appearance", "plan-usage", "chat", "background-composer", "models", "voice", "git-prs", "customize", "plugins", "rules", "mcp", "hooks", "browser", "indexing", "beta", "developer"],
  _zS = ["docs"],
  ZCm = ["appearance", "profile"],
  bzS = ["chat", "general", "plan-usage", "git-prs", "browser", "beta", "developer", "background-composer", "indexing", "models", "voice"],
  yzS = [...ZCm, ...bzS],
  gIC = new Set(yzS),
  SzS = new Set(ZCm);
function kzS(e) {
  return SzS.has(e);
}
var QCm = new Map([["vscode-settings", "workbench.action.openSettings"]]);
function pya(e) {
  return QCm.has(e);
}
var wzS = ["customize"],
  CzS = new Set(wzS);
function HKn(e) {
  return CzS.has(e);
}
var TzS = ["plugins", "rules", "mcp", "hooks"];
function EzS(e) {
  return TzS.includes(e);
}
var IzS = ["fun", "network", "tab", "worktrees"],
  xzS = new Set(IzS);
function AzS(e) {
  return xzS.has(e);
}
var RzS = new Set(hya.filter(e => !kzS(e) && !pya(e) && !HKn(e) && !AzS(e) && !EzS(e)));
function JCm(e) {
  return RzS.has(e);
}
function MzS(e) {
  return JCm(e) || HKn(e);
}
var DzS = {
    docs: "Docs",
    contact: "Contact"
  },
  PzS = {
    docs: "https://cursor.com/docs",
    contact: "mailto:hi@cursor.com"
  },
  LzS = () => "Rules, Skills, Subagents",
  P1r = {
    general: "General",
    profile: "Profile",
    "vscode-settings": "VS Code Settings",
    appearance: "Appearance",
    fun: "Fun",
    "plan-usage": "Plan & Usage",
    chat: "Agents",
    browser: "Browser & Network",
    tab: "Tab",
    models: "Models",
    voice: "Voice",
    "git-prs": "Source Control",
    rules: "Rules, Skills, Subagents",
    plugins: "Plugins",
    customize: "Customize",
    indexing: "Code Intelligence",
    mcp: "Tools & MCPs",
    hooks: "Hooks",
    beta: "Beta",
    network: "Network",
    "background-composer": "Cloud Agents",
    worktrees: "Worktrees",
    developer: "Developer"
  },
  NzS = e => ({
    ...P1r,
    rules: LzS()
  }),
  OzS = [["vscode-settings"], ["appearance"], ["background-composer", "models", "voice", "git-prs"]];
function FzS(e) {
  const t = new Map(e.map((i, r) => [i, r])),
    n = new Set();
  for (const i of OzS) {
    let r,
      s = -1;
    for (const o of i) {
      const a = t.get(o);
      a !== void 0 && a > s && (r = o, s = a);
    }
    r !== void 0 && n.add(r);
  }
  return n;
}
var BzS = {
  fun: "appearance",
  network: "browser",
  worktrees: "git-prs",
  tab: "indexing"
};
function mya(e, t) {
  return !pya(e) && !HKn(e) && t.includes(e);
}
function UzS(e, t) {
  if (e !== void 0 && mya(e, t)) return e;
  const n = e === void 0 ? void 0 : BzS[e];
  return n !== void 0 && mya(n, t) ? n : t.find(i => mya(i, t)) ?? XCm;
}
function $zS(e) {
  return e ? {
    defaultPane: e.openTab,
    idToScrollTo: e.idToScrollTo,
    skipScrollToId: e.skipScrollToId,
    highlightStyle: e.highlightStyle,
    scrollToSettingsLabelFullText: e.scrollToSettingsLabelFullText
  } : {};
}
vB(), jr(), vR(), I(), dn();
var HzS = new Mt("isSettingsPaneOpen", !1),
  e0m = new Mt("isSettingsPaneFocused", !1);
_Ee();
var L1r,
  N1r,
  WzS = "cursor.openVSCodeSettingsFromMenu",
  GzS = {
    primary: Me.CtrlCmd | Me.Shift | ve.KeyJ,
    weight: 401
  },
  jzS = {
    when: nI.negate(),
    primary: Me.CtrlCmd | ve.Comma,
    weight: 401
  };
function VzS(e) {
  return typeof e == "object" && e !== null && ("openTab" in e || "mcpTarget" in e || "idToScrollTo" in e || "skipScrollToId" in e || "highlightStyle" in e);
}
function qzS(e) {
  switch (e?.kind) {
    case void 0:
    case "default":
    case "user":
      return {};
    case "workspace":
      return {
        initialMcpWorkspaceId: e.workspaceId
      };
    case "cloud":
      return {
        initialMcpFilterTabId: w3h
      };
  }
}
var t0m = class otg extends vt {
  constructor() {
    super({
      id: otg.ID,
      title: {
        value: h1r,
        original: h1r
      },
      f1: !0,
      keybinding: [GzS, jzS],
      menu: [{
        id: Le.MenubarPreferencesMenu,
        group: "2_configuration",
        order: 1.5
      }]
    });
  }
  run(t, n, i) {
    let r, s, o, a;
    if (VzS(n)) {
      const v = n.openTab;
      r = typeof v == "string" ? v : n.mcpTarget !== void 0 ? "mcp" : void 0, s = r === "mcp" ? n.mcpTarget : void 0, i = n.idToScrollTo ?? i, o = n.skipScrollToId, a = n.highlightStyle;
    } else r = n;
    const c = {
      ...(s === void 0 ? {} : {
        mcpTarget: s
      }),
      ...(i === void 0 ? {} : {
        idToScrollTo: i
      })
    };
    if (r !== void 0 && D3h(t, r, c) || t.get(Tn).getContextKeyValue(HzS.key)) return;
    const u = t.get(oP),
      h = t.get(Wn),
      p = t.get(m1),
      g = t.get(nr),
      f = r === "mcp" ? qzS(s) : {};
    if (g.isGlass) {
      h.executeCommand("glass.settings", {
        openTab: r,
        ...f,
        idToScrollTo: i,
        skipScrollToId: o,
        highlightStyle: a
      });
      return;
    }
    p.setSettingsOpenData({
      openTab: r,
      ...f,
      idToScrollTo: i,
      skipScrollToId: o,
      highlightStyle: a
    }), u.openPopup(r, i);
  }
};
t0m.ID = cR;
var n0m = t0m;
Ye(n0m), Ye((L1r = class extends vt {
  constructor() {
    super({
      id: L1r.ID,
      title: {
        value: h1r,
        original: h1r
      },
      f1: !1
    });
  }
  run(e, ...t) {
    const n = e.get(Wn);
    if (e.get(nr).isGlass) {
      n.executeCommand("glass.settings");
      return;
    }
    n.executeCommand(cR);
  }
}, L1r.ID = g8c, L1r)), Ye((N1r = class extends vt {
  constructor() {
    super({
      id: N1r.ID,
      title: {
        value: "Focus AI Settings Search",
        original: "Focus AI Settings Search"
      },
      f1: !1,
      keybinding: {
        when: e0m.isEqualTo(!0),
        primary: Me.CtrlCmd | ve.KeyF,
        weight: 401
      }
    });
  }
  run(e) {
    e.get(m1).requestFocusSettingsSearch();
  }
}, N1r.ID = Xns, N1r));
var zzS = {
  ...P1r,
  rules: "Rules, Skills, Subagents"
};
function KzS(e) {
  const t = `Cursor Settings: ${zzS[e]}`;
  Ye(class extends vt {
    constructor() {
      super({
        id: `aiSettings.action.open.${e}`,
        title: {
          value: t,
          original: t
        },
        f1: !0
      });
    }
    run(n) {
      n.get(Wn).executeCommand(cR, e);
    }
  });
}
for (const e of hya) xIS.has(e) || KzS(e);
wd(), mc(), QS(), py(), SC(), Dv(), Uu(), zXt(), Gc(), Em();
var YzS = "settings.filterByOnline",
  XzS = "settings.filterUntrusted",
  i0m = "workbench.action.openSettings",
  ZzS = "settings.filterByTelemetry",
  gya = De(8542, "Open Settings (UI)"),
  QzS = De(8543, "Open User Settings (JSON)"),
  JzS = De(8544, "Open Application Settings (JSON)"),
  gce = Kn.Preferences;
function fya(e) {
  return kI(e) ? e : void 0;
}
function eKS(e) {
  return ns(e) ? e : void 0;
}
function Sme(e) {
  up(e) || (e = {});
  let t = {
    focusSearch: fya(e?.focusSearch),
    openToSide: fya(e?.openToSide),
    query: eKS(e?.query)
  };
  return ns(e?.revealSetting?.key) && (t = {
    ...t,
    revealSetting: {
      key: e.revealSetting.key,
      edit: fya(e.revealSetting?.edit)
    }
  }), t;
}