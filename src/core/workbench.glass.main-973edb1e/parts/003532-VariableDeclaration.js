var TVc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.editor = t, this.primarySettingsModel = e, this.settingHighlighter = n, this.configurationService = i, this.instantiationService = r, this.contextMenuService = s, this.settingsGroups = [], this._onUpdateSetting = this._register(new Ze()), this.onUpdateSetting = this._onUpdateSetting.event, this.editPreferenceWidgetForCursorPosition = this._register(this.instantiationService.createInstance(S6l, t)), this.editPreferenceWidgetForMouseMove = this._register(this.instantiationService.createInstance(S6l, t)), this.toggleEditPreferencesForMouseMoveDelayer = new OI(75), this._register(this.editPreferenceWidgetForCursorPosition.onClick(o => this.onEditSettingClicked(this.editPreferenceWidgetForCursorPosition, o))), this._register(this.editPreferenceWidgetForMouseMove.onClick(o => this.onEditSettingClicked(this.editPreferenceWidgetForMouseMove, o))), this._register(this.editor.onDidChangeCursorPosition(o => this.onPositionChanged(o))), this._register(this.editor.onMouseMove(o => this.onMouseMoved(o))), this._register(this.editor.onDidChangeConfiguration(() => this.onConfigurationChanged()));
  }
  render(t, e) {
    this.editPreferenceWidgetForCursorPosition.hide(), this.editPreferenceWidgetForMouseMove.hide(), this.settingsGroups = t, this.associatedPreferencesModel = e;
    const n = this.getSettings(this.editor.getPosition().lineNumber);
    n.length && this.showEditPreferencesWidget(this.editPreferenceWidgetForCursorPosition, n);
  }
  isDefaultSettings() {
    return this.primarySettingsModel instanceof oCb;
  }
  onConfigurationChanged() {
    this.editor.getOption(59) || (this.editPreferenceWidgetForCursorPosition.hide(), this.editPreferenceWidgetForMouseMove.hide());
  }
  onPositionChanged(t) {
    this.editPreferenceWidgetForMouseMove.hide();
    const e = this.getSettings(t.position.lineNumber);
    e.length ? this.showEditPreferencesWidget(this.editPreferenceWidgetForCursorPosition, e) : this.editPreferenceWidgetForCursorPosition.hide();
  }
  onMouseMoved(t) {
    const e = this.getEditPreferenceWidgetUnderMouse(t);
    if (e) {
      this.onMouseOver(e);
      return;
    }
    this.settingHighlighter.clear(), this.toggleEditPreferencesForMouseMoveDelayer.trigger(() => this.toggleEditPreferenceWidgetForMouseMove(t));
  }
  getEditPreferenceWidgetUnderMouse(t) {
    if (t.target.type === 2) {
      const e = t.target.position.lineNumber;
      if (this.editPreferenceWidgetForMouseMove.getLine() === e && this.editPreferenceWidgetForMouseMove.isVisible()) return this.editPreferenceWidgetForMouseMove;
      if (this.editPreferenceWidgetForCursorPosition.getLine() === e && this.editPreferenceWidgetForCursorPosition.isVisible()) return this.editPreferenceWidgetForCursorPosition;
    }
  }
  toggleEditPreferenceWidgetForMouseMove(t) {
    const e = t.target.position ? this.getSettings(t.target.position.lineNumber) : null;
    e && e.length ? this.showEditPreferencesWidget(this.editPreferenceWidgetForMouseMove, e) : this.editPreferenceWidgetForMouseMove.hide();
  }
  showEditPreferencesWidget(t, e) {
    const n = e[0].valueRange.startLineNumber;
    this.editor.getOption(59) && this.marginFreeFromOtherDecorations(n) && (t.show(n, D(8585, null), e), (t === this.editPreferenceWidgetForCursorPosition ? this.editPreferenceWidgetForMouseMove : this.editPreferenceWidgetForCursorPosition).hide());
  }
  marginFreeFromOtherDecorations(t) {
    const e = this.editor.getLineDecorations(t);
    if (e) {
      for (const {
        options: n
      } of e) if (n.glyphMarginClassName && n.glyphMarginClassName.indexOf(ni.asClassName(_6l)) === -1) return !1;
    }
    return !0;
  }
  getSettings(t) {
    const e = this.getConfigurationsMap();
    return this.getSettingsAtLineNumber(t).filter(n => {
      const i = e[n.key];
      if (i) {
        if (i.policy && this.configurationService.inspect(n.key).policyValue !== void 0) return !1;
        if (this.isDefaultSettings()) return n.key !== "launch";
        if ((i.type === "boolean" || i.enum) && (this.primarySettingsModel.configurationTarget !== 6 || i.scope === 5 || i.scope === 6)) return !0;
      }
      return !1;
    });
  }
  getSettingsAtLineNumber(t) {
    let e = 0;
    const n = [];
    for (const i of this.settingsGroups) {
      if (i.range.startLineNumber > t) break;
      if (t >= i.range.startLineNumber && t <= i.range.endLineNumber) for (const r of i.sections) for (const s of r.settings) {
        if (s.range.startLineNumber > t) break;
        if (t >= s.range.startLineNumber && t <= s.range.endLineNumber) if (!this.isDefaultSettings() && s.overrides.length) for (const o of s.overrides) t >= o.range.startLineNumber && t <= o.range.endLineNumber && n.push({
          ...o,
          index: e,
          groupId: i.id
        });else n.push({
          ...s,
          index: e,
          groupId: i.id
        });
        e++;
      }
    }
    return n;
  }
  onMouseOver(t) {
    this.settingHighlighter.highlight(t.preferences[0]);
  }
  onEditSettingClicked(t, e) {
    Md.stop(e.event, !0);
    const n = this.getSettings(t.getLine()).length === 1 ? this.getActions(t.preferences[0], this.getConfigurationsMap()[t.preferences[0].key]) : t.preferences.map(i => new yz(`preferences.submenu.${i.key}`, i.key, this.getActions(i, this.getConfigurationsMap()[i.key])));
    this.contextMenuService.showContextMenu({
      getAnchor: () => e.event,
      getActions: () => n
    });
  }
  activateOnSetting(t) {
    const e = t.keyRange.startLineNumber,
      n = this.getSettings(e);
    if (!n.length) return !1;
    this.editPreferenceWidgetForMouseMove.show(e, "", n);
    const i = this.getActions(this.editPreferenceWidgetForMouseMove.preferences[0], this.getConfigurationsMap()[this.editPreferenceWidgetForMouseMove.preferences[0].key]);
    return this.contextMenuService.showContextMenu({
      getAnchor: () => this.toAbsoluteCoords(new rr(e, 1)),
      getActions: () => i
    }), !0;
  }
  toAbsoluteCoords(t) {
    const e = this.editor.getScrolledVisiblePosition(t),
      n = Ox(this.editor.getDomNode()),
      i = n.left + e.left,
      r = n.top + e.top + e.height;
    return {
      x: i,
      y: r + 10
    };
  }
  getConfigurationsMap() {
    return Ui.as(_p.Configuration).getConfigurationProperties();
  }
  getActions(t, e) {
    return e.type === "boolean" ? [{
      id: "truthyValue",
      label: "true",
      tooltip: "true",
      enabled: !0,
      run: () => this.updateSetting(t.key, !0, t),
      class: void 0
    }, {
      id: "falsyValue",
      label: "false",
      tooltip: "false",
      enabled: !0,
      run: () => this.updateSetting(t.key, !1, t),
      class: void 0
    }] : e.enum ? e.enum.map(n => ({
      id: n,
      label: JSON.stringify(n),
      tooltip: JSON.stringify(n),
      enabled: !0,
      run: () => this.updateSetting(t.key, n, t),
      class: void 0
    })) : this.getDefaultActions(t);
  }
  getDefaultActions(t) {
    if (this.isDefaultSettings()) {
      const e = this.associatedPreferencesModel.getPreference(t.key);
      return [{
        id: "setDefaultValue",
        label: D(e ? 8586 : 8587, null),
        tooltip: D(e ? 8588 : 8589, null),
        enabled: !0,
        run: () => this.updateSetting(t.key, t.value, t),
        class: void 0
      }];
    }
    return [];
  }
  updateSetting(t, e, n) {
    this._onUpdateSetting.fire({
      key: t,
      value: e,
      source: n
    });
  }
};
TVc = Ae([F(3, fi), F(4, _n), F(5, Og)], TVc);
var EVc = class extends at {
  constructor(t, e) {
    super(), this.editor = t, this.fixedHighlighter = this._register(e.createInstance(M3t)), this.volatileHighlighter = this._register(e.createInstance(M3t));
  }
  highlight(t, e = !1) {
    this.volatileHighlighter.removeHighlightRange(), this.fixedHighlighter.removeHighlightRange(), (e ? this.fixedHighlighter : this.volatileHighlighter).highlightRange({
      range: t.valueRange,
      resource: this.editor.getModel().uri
    }, this.editor), this.editor.revealLineInCenterIfOutsideViewport(t.valueRange.startLineNumber, d2.Smooth);
  }
  clear(t = !1) {
    this.volatileHighlighter.removeHighlightRange(), t && this.fixedHighlighter.removeHighlightRange();
  }
};
EVc = Ae([F(1, _n)], EVc);
var IVc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(), this.editor = t, this.settingsEditorModel = e, this.markerService = n, this.environmentService = i, this.configurationService = r, this.workspaceTrustManagementService = s, this.uriIdentityService = o, this.userDataProfileService = l, this.userDataProfilesService = c, this.renderingDelayer = new OI(200), this.codeActions = new od(u => this.uriIdentityService.extUri.getComparisonKey(u)), this._register(this.editor.getModel().onDidChangeContent(() => this.delayedRender())), this._register(sn.filter(this.configurationService.onDidChangeConfiguration, u => u.source === 7)(() => this.delayedRender())), this._register(a.codeActionProvider.register({
      pattern: e.uri.path
    }, this)), this._register(l.onDidChangeCurrentProfile(() => this.delayedRender()));
  }
  delayedRender() {
    this.renderingDelayer.trigger(() => this.render());
  }
  render() {
    this.codeActions.clear();
    const t = this.generateMarkerData();
    t.length ? this.markerService.changeOne("UnsupportedSettingsRenderer", this.settingsEditorModel.uri, t) : this.markerService.remove("UnsupportedSettingsRenderer", [this.settingsEditorModel.uri]);
  }
  async provideCodeActions(t, e, n, i) {
    const r = [],
      s = this.codeActions.get(t.uri);
    if (s) for (const [o, a] of s) o.containsRange(e) && r.push(...a);
    return {
      actions: r,
      dispose: () => {}
    };
  }
  generateMarkerData() {
    const t = [],
      e = Ui.as(_p.Configuration).getConfigurationProperties();
    for (const n of this.settingsEditorModel.settingsGroups) for (const i of n.sections) for (const r of i.settings) {
      if (fz.test(r.key)) {
        r.overrides && this.handleOverrides(r.overrides, e, t);
        continue;
      }
      const s = e[r.key];
      if (s) {
        if (this.handleUnstableSettingConfiguration(r, s, t), this.handlePolicyConfiguration(r, s, t)) continue;
        switch (this.settingsEditorModel.configurationTarget) {
          case 3:
            this.handleLocalUserConfiguration(r, s, t);
            break;
          case 4:
            this.handleRemoteUserConfiguration(r, s, t);
            break;
          case 5:
            this.handleWorkspaceConfiguration(r, s, t);
            break;
          case 6:
            this.handleWorkspaceFolderConfiguration(r, s, t);
            break;
        }
      } else t.push(this.generateUnknownConfigurationMarker(r));
    }
    return t;
  }
  handlePolicyConfiguration(t, e, n) {
    return !e.policy || this.configurationService.inspect(t.key).policyValue === void 0 || this.settingsEditorModel.configurationTarget === 7 ? !1 : (n.push({
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8590, null)
    }), !0);
  }
  handleOverrides(t, e, n) {
    for (const i of t || []) {
      const r = e[i.key];
      r ? r.scope !== 6 && n.push({
        severity: Qu.Hint,
        tags: [1],
        ...i.range,
        message: D(8591, null)
      }) : n.push(this.generateUnknownConfigurationMarker(i));
    }
  }
  handleLocalUserConfiguration(t, e, n) {
    !this.userDataProfileService.currentProfile.isDefault && !this.userDataProfileService.currentProfile.useDefaultFlags?.settings && (Xc(this.userDataProfilesService.defaultProfile.settingsResource, this.settingsEditorModel.uri) && !this.configurationService.isSettingAppliedForAllProfiles(t.key) ? n.push({
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8592, null)
    }) : Xc(this.userDataProfileService.currentProfile.settingsResource, this.settingsEditorModel.uri) && (e.scope && msn.includes(e.scope) ? n.push(this.generateUnsupportedApplicationSettingMarker(t)) : this.configurationService.isSettingAppliedForAllProfiles(t.key) && n.push({
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8593, null, k8e)
    }))), this.environmentService.remoteAuthority && (e.scope === 2 || e.scope === 3 || e.scope === 7) && n.push({
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8594, null)
    });
  }
  handleRemoteUserConfiguration(t, e, n) {
    e.scope === 1 && n.push(this.generateUnsupportedApplicationSettingMarker(t));
  }
  handleWorkspaceConfiguration(t, e, n) {
    if (e.scope && msn.includes(e.scope) && n.push(this.generateUnsupportedApplicationSettingMarker(t)), e.scope === 2 && n.push(this.generateUnsupportedMachineSettingMarker(t)), !this.workspaceTrustManagementService.isWorkspaceTrusted() && e.restricted) {
      const i = this.generateUntrustedSettingMarker(t);
      n.push(i);
      const r = this.generateUntrustedSettingCodeActions([i]);
      this.addCodeActions(i, r);
    }
  }
  handleWorkspaceFolderConfiguration(t, e, n) {
    if (e.scope && msn.includes(e.scope) && n.push(this.generateUnsupportedApplicationSettingMarker(t)), e.scope === 2 && n.push(this.generateUnsupportedMachineSettingMarker(t)), e.scope === 4 && n.push({
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8595, null)
    }), !this.workspaceTrustManagementService.isWorkspaceTrusted() && e.restricted) {
      const i = this.generateUntrustedSettingMarker(t);
      n.push(i);
      const r = this.generateUntrustedSettingCodeActions([i]);
      this.addCodeActions(i, r);
    }
  }
  handleUnstableSettingConfiguration(t, e, n) {
    e.tags?.includes("preview") ? n.push(this.generatePreviewSettingMarker(t)) : e.tags?.includes("experimental") && n.push(this.generateExperimentalSettingMarker(t));
  }
  generateUnsupportedApplicationSettingMarker(t) {
    return {
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8596, null)
    };
  }
  generateUnsupportedMachineSettingMarker(t) {
    return {
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8597, null)
    };
  }
  generateUntrustedSettingMarker(t) {
    return {
      severity: Qu.Warning,
      ...t.range,
      message: D(8598, null)
    };
  }
  generateUnknownConfigurationMarker(t) {
    return {
      severity: Qu.Hint,
      tags: [1],
      ...t.range,
      message: D(8599, null)
    };
  }
  generateUntrustedSettingCodeActions(t) {
    return [{
      title: D(8600, null),
      command: {
        id: "workbench.trust.manage",
        title: D(8601, null)
      },
      diagnostics: t,
      kind: dS.QuickFix.value
    }];
  }
  generatePreviewSettingMarker(t) {
    return {
      severity: Qu.Hint,
      ...t.range,
      message: USE
    };
  }
  generateExperimentalSettingMarker(t) {
    return {
      severity: Qu.Hint,
      ...t.range,
      message: jSE
    };
  }
  addCodeActions(t, e) {
    let n = this.codeActions.get(this.settingsEditorModel.uri);
    n || (n = [], this.codeActions.set(this.settingsEditorModel.uri, n)), n.push([zt.lift(t), e]);
  }
  dispose() {
    this.markerService.remove("UnsupportedSettingsRenderer", [this.settingsEditorModel.uri]), this.codeActions.clear(), super.dispose();
  }
};
IVc = Ae([F(2, q3), F(3, cs), F(4, Fpt), F(5, NM), F(6, rh), F(7, Dd), F(8, O0), F(9, dP)], IVc);
var Ksn = class extends at {
  constructor(t, e, n, i) {
    super(), this.editor = t, this.workspaceSettingsEditorModel = e, this.workspaceContextService = n, this.markerService = i, this.renderingDelayer = new OI(200), this.decorations = this.editor.createDecorationsCollection(), this._register(this.editor.getModel().onDidChangeContent(() => this.renderingDelayer.trigger(() => this.render())));
  }
  render() {
    const t = [];
    if (this.workspaceContextService.getWorkbenchState() === 3 && this.workspaceSettingsEditorModel instanceof M$c) {
      const e = [];
      for (const n of this.workspaceSettingsEditorModel.configurationGroups) for (const i of n.sections) for (const r of i.settings) Ksn.supportedKeys.includes(r.key) || t.push({
        severity: Qu.Hint,
        tags: [1],
        ...r.range,
        message: D(8602, null)
      });
      this.decorations.set(e.map(n => this.createDecoration(n)));
    }
    t.length ? this.markerService.changeOne("WorkspaceConfigurationRenderer", this.workspaceSettingsEditorModel.uri, t) : this.markerService.remove("WorkspaceConfigurationRenderer", [this.workspaceSettingsEditorModel.uri]);
  }
  createDecoration(t) {
    return {
      range: t,
      options: Ksn._DIM_CONFIGURATION_
    };
  }
  dispose() {
    this.markerService.remove("WorkspaceConfigurationRenderer", [this.workspaceSettingsEditorModel.uri]), this.decorations.clear(), super.dispose();
  }
};
Ksn.supportedKeys = ["folders", "tasks", "launch", "extensions", "settings", "remoteAuthority", "transient"], Ksn._DIM_CONFIGURATION_ = eg.register({
  description: "dim-configuration",
  stickiness: 1,
  inlineClassName: "dim-configuration"
}), Ksn = Ae([F(2, kr), F(3, q3)], Ksn), jM();
var sYi = class extends at {
  constructor(t, e, n, i) {
    super(), this.editor = t, this.instantiationService = e, this.preferencesService = n, this.workspaceContextService = i, this.disposables = this._register(new Pt()), this._createPreferencesRenderer(), this._register(this.editor.onDidChangeModel(r => this._createPreferencesRenderer())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this._createPreferencesRenderer()));
  }
  async _createPreferencesRenderer() {
    this.disposables.clear(), this.currentRenderer = void 0;
    const t = this.editor.getModel();
    if (t && /\.(json|code-workspace)$/.test(t.uri.path)) {
      const e = z4t(this.disposables),
        n = await this.preferencesService.createPreferencesEditorModel(t.uri);
      if (n instanceof R$c && this.editor.getModel()) {
        if (e.isCancellationRequested) {
          n.dispose();
          return;
        }
        switch (this.disposables.add(n), n.configurationTarget) {
          case 5:
            this.currentRenderer = this.disposables.add(this.instantiationService.createInstance(CVc, this.editor, n));
            break;
          default:
            this.currentRenderer = this.disposables.add(this.instantiationService.createInstance(LXs, this.editor, n));
            break;
        }
      }
      this.currentRenderer?.render();
    }
  }
};
sYi.ID = "editor.contrib.settings", sYi = Ae([F(1, _n), F(2, xy), F(3, kr)], sYi), b6l(), E(), Ve(), Rr(), Lt(), ur(), Jf(), To(), wr(), r5(), OV(), LF(), jM(), Rw(), fs(), E(), bi(), Ve(), Yi(), Sn(), fs(), jM(), qt(), To(), hW(), za(), Xi(), Rr();
var wjn = Ui.as(w8.JSONContribution),
  EQe = class extends at {
    constructor(t, e) {
      super(), this.preferencesService = t, this.logService = e, this._onDidChangeFile = this._register(new Ze()), this.onDidChangeFile = this._onDidChangeFile.event, this.capabilities = 2050, this.onDidChangeCapabilities = sn.None, this._register(wjn.onDidChangeSchema(n => {
        this._onDidChangeFile.fire([{
          resource: st.parse(n),
          type: 0
        }]);
      })), this._register(wjn.onDidChangeSchemaAssociations(() => {
        this._onDidChangeFile.fire([{
          resource: EQe.SCHEMA_ASSOCIATIONS,
          type: 0
        }]);
      })), this._register(t.onDidDefaultSettingsContentChanged(n => {
        this._onDidChangeFile.fire([{
          resource: n,
          type: 0
        }]);
      }));
    }
    async readFile(t) {
      if (t.scheme !== EQe.SCHEMA) throw new Ebr();
      let e;
      if (t.authority === "schemas" ? e = this.getSchemaContent(t) : t.authority === EQe.SCHEMA_ASSOCIATIONS.authority ? e = JSON.stringify(wjn.getSchemaAssociations()) : t.authority === "defaultsettings" && (e = this.preferencesService.getDefaultSettingsContent(t)), e) return Ar.fromString(e).buffer;
      throw sk.FileNotFound;
    }
    async stat(t) {
      if (wjn.hasSchemaContent(t.toString()) || this.preferencesService.hasDefaultSettingsContent(t)) {
        const e = Date.now();
        return {
          type: R6.File,
          permissions: rtt.Readonly,
          mtime: e,
          ctime: e,
          size: 0
        };
      }
      if (Xc(t, EQe.SCHEMA_ASSOCIATIONS)) {
        const e = Date.now();
        return {
          type: R6.File,
          permissions: rtt.Readonly,
          mtime: e,
          ctime: e,
          size: 0
        };
      }
      throw sk.FileNotFound;
    }
    watch(t, e) {
      return at.None;
    }
    async mkdir(t) {}
    async readdir(t) {
      return [];
    }
    async rename(t, e, n) {}
    async delete(t, e) {}
    async writeFile() {
      throw new Ebr();
    }
    getSchemaContent(t) {
      const e = Date.now(),
        n = wjn.getSchemaContent(t.toString()) ?? "{}",
        i = this.logService.getLevel();
      if (i === af.Debug || i === af.Trace) {
        const r = Date.now(),
          s = JSON.stringify(wjn.getSchemaContributions().schemas[t.toString()]);
        this.logService.debug(`${t.toString()}: ${s.length} -> ${n.length} (${Math.round((s.length - n.length) / s.length * 100)}%) Took ${r - e}ms`);
      }
      return n;
    }
  };
EQe.SCHEMA = Mt.vscode, EQe.SCHEMA_ASSOCIATIONS = st.parse(`${Mt.vscode}://schemas-associations/schemas-associations.json`), EQe = Ae([F(0, xy), F(1, Ni)], EQe), kt();
var oYi = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.instantiationService = e, this.preferencesService = n, this.userDataProfileService = i, this.workspaceService = r, this.configurationService = s, this.editorResolverService = o, this.textEditorService = a, this.editorOpeningListener = this._register(new ei()), this._register(this.configurationService.onDidChangeConfiguration(c => {
      (c.affectsConfiguration(Cbs) || c.affectsConfiguration(wbs)) && this.handleSettingsEditorRegistration();
    })), this.handleSettingsEditorRegistration();
    const l = this._register(this.instantiationService.createInstance(EQe));
    this._register(t.registerProvider(EQe.SCHEMA, l));
  }
  handleSettingsEditorRegistration() {
    this.configurationService.getValue(Cbs) || this.configurationService.getValue(wbs) ? this.editorOpeningListener.value = this.editorResolverService.registerEditor("**/settings.json", {
      id: pC.ID,
      label: D(8803, null),
      priority: nw.builtin
    }, {}, {
      createEditorInput: ({
        resource: t,
        options: e
      }) => {
        if (Xc(t, this.userDataProfileService.currentProfile.settingsResource)) return {
          editor: this.preferencesService.createSplitJsonEditorInput(3, t),
          options: e
        };
        const n = this.workspaceService.getWorkbenchState();
        if (n === 2) {
          const i = this.workspaceService.getWorkspace().folders;
          if (Xc(t, i[0].toResource(ZMn))) return {
            editor: this.preferencesService.createSplitJsonEditorInput(5, t),
            options: e
          };
        } else if (n === 3) {
          const i = this.workspaceService.getWorkspace().folders;
          for (const r of i) if (Xc(t, r.toResource(ZMn))) return {
            editor: this.preferencesService.createSplitJsonEditorInput(6, t),
            options: e
          };
        }
        return {
          editor: this.textEditorService.createTextEditor({
            resource: t
          }),
          options: e
        };
      }
    }) : this.editorOpeningListener.clear();
  }
};
oYi.ID = "workbench.contrib.preferences", oYi = Ae([F(0, Vr), F(1, _n), F(2, xy), F(3, O0), F(4, kr), F(5, fi), F(6, NF), F(7, D3t)], oYi);
var IhI = Ui.as(_p.Configuration);
IhI.registerConfiguration({
  ...Kpe,
  properties: {
    "workbench.settings.enableNaturalLanguageSearch": {
      type: "boolean",
      description: D(8804, null),
      default: !0,
      scope: 4,
      tags: ["usesOnlineServices"]
    },
    "workbench.settings.settingsSearchTocBehavior": {
      type: "string",
      enum: ["hide", "filter"],
      enumDescriptions: [D(8805, null), D(8806, null)],
      description: D(8807, null),
      default: "filter",
      scope: 4
    }
  }
}), $o(), ao(), E(), ba(), Oa(), ss(), ds(), Vi(), ug(), SJt(), Vvl(), oEe(), NA(), ao(), Yy(), E(), Vi();
var Ysn = new pn("isSettingsPaneOpen", !1),
  aYi = new pn("isSettingsPaneFocused", !1);
zbe();
var OXs,
  FXs,
  xhI = "cursor.openVSCodeSettingsFromMenu",
  AhI = {
    primary: dt.CtrlCmd | dt.Shift | Xe.KeyJ,
    weight: 401
  },
  RhI = {
    when: BA.negate(),
    primary: dt.CtrlCmd | Xe.Comma,
    weight: 401
  };
function PhI(t) {
  return typeof t == "object" && t !== null && ("openTab" in t || "mcpTarget" in t || "idToScrollTo" in t || "skipScrollToId" in t || "highlightStyle" in t);
}
function MhI(t) {
  switch (t?.kind) {
    case void 0:
    case "default":
    case "user":
      return {};
    case "workspace":
      return {
        initialMcpWorkspaceId: t.workspaceId
      };
    case "cloud":
      return {
        initialMcpFilterTabId: PRi
      };
  }
}
var KPb = class Pfy extends ln {
  constructor() {
    super({
      id: Pfy.ID,
      title: {
        value: _Xs,
        original: _Xs
      },
      f1: !0,
      keybinding: [AhI, RhI],
      menu: [{
        id: Nt.MenubarPreferencesMenu,
        group: "2_configuration",
        order: 1.5
      }]
    });
  }
  run(e, n, i) {
    let r, s, o, a;
    if (PhI(n)) {
      const g = n.openTab;
      r = typeof g == "string" ? g : n.mcpTarget !== void 0 ? "mcp" : void 0, s = r === "mcp" ? n.mcpTarget : void 0, i = n.idToScrollTo ?? i, o = n.skipScrollToId, a = n.highlightStyle;
    } else r = n;
    const l = {
      ...(s === void 0 ? {} : {
        mcpTarget: s
      }),
      ...(i === void 0 ? {} : {
        idToScrollTo: i
      })
    };
    if (r !== void 0 && mMf(e, r, l) || e.get(Dr).getContextKeyValue(Ysn.key)) return;
    const u = e.get(LE),
      d = e.get(sr),
      h = e.get(Y_),
      p = e.get(cs),
      f = r === "mcp" ? MhI(s) : {};
    if (p.isGlass) {
      d.executeCommand("glass.settings", {
        openTab: r,
        ...f,
        idToScrollTo: i,
        skipScrollToId: o,
        highlightStyle: a
      });
      return;
    }
    h.setSettingsOpenData({
      openTab: r,
      ...f,
      idToScrollTo: i,
      skipScrollToId: o,
      highlightStyle: a
    }), u.openPopup(r, i);
  }
};
KPb.ID = hP;
var DhI = KPb;
Ht(DhI), Ht((OXs = class extends ln {
  constructor() {
    super({
      id: OXs.ID,
      title: {
        value: _Xs,
        original: _Xs
      },
      f1: !1
    });
  }
  run(t, ...e) {
    const n = t.get(sr);
    if (t.get(cs).isGlass) {
      n.executeCommand("glass.settings");
      return;
    }
    n.executeCommand(hP);
  }
}, OXs.ID = xTd, OXs)), Ht((FXs = class extends ln {
  constructor() {
    super({
      id: FXs.ID,
      title: {
        value: "Focus AI Settings Search",
        original: "Focus AI Settings Search"
      },
      f1: !1,
      keybinding: {
        when: aYi.isEqualTo(!0),
        primary: dt.CtrlCmd | Xe.KeyF,
        weight: 401
      }
    });
  }
  run(t) {
    t.get(Y_).requestFocusSettingsSearch();
  }
}, FXs.ID = YFo, FXs));
var NhI = {
  ...u6n,
  rules: "Rules, Skills, Subagents"
};
function LhI(t) {
  const e = `Cursor Settings: ${NhI[t]}`;
  Ht(class extends ln {
    constructor() {
      super({
        id: `aiSettings.action.open.${t}`,
        title: {
          value: e,
          original: e
        },
        f1: !0
      });
    }
    run(n) {
      n.get(sr).executeCommand(hP, t);
    }
  });
}
for (const t of M4i) _vv.has(t) || LhI(t);
hf(), id(), jM(), Rw(), s2(), A0(), Wm(), fDi(), Nd(), g2();
var OhI = "settings.filterByOnline",
  FhI = "settings.filterUntrusted",
  YPb = "workbench.action.openSettings",
  BhI = "settings.filterByTelemetry",
  xVc = xt(8542, "Open Settings (UI)"),
  UhI = xt(8543, "Open User Settings (JSON)"),
  jhI = xt(8544, "Open Application Settings (JSON)"),
  $1e = Zi.Preferences;
function AVc(t) {
  return lP(t) ? t : void 0;
}
function $hI(t) {
  return Zo(t) ? t : void 0;
}
function aIe(t) {
  Sg(t) || (t = {});
  let e = {
    focusSearch: AVc(t?.focusSearch),
    openToSide: AVc(t?.openToSide),
    query: $hI(t?.query)
  };
  return Zo(t?.revealSetting?.key) && (e = {
    ...e,
    revealSetting: {
      key: t.revealSetting.key,
      edit: AVc(t.revealSetting?.edit)
    }
  }), e;
}