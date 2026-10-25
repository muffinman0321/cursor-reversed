var rie = class extends F_ {
  constructor(e, t) {
    super(rie.ID, rie.LABEL, rie.DisabledClass), this.extensionsWorkbenchService = e, this.allowedExtensionsService = t, this._register(t.onDidChangeAllowedExtensionsConfigValue(() => this.update())), this.update();
  }
  update() {
    this.enabled = !1, this.class = rie.DisabledClass, this.extension && (this.extension.isBuiltin || this.extension.state === 1 && this.extension.hasPreReleaseVersion && this.extension.gallery && (this.extension.preRelease && (!this.extension.isPreReleaseVersion || this.allowedExtensionsService.isAllowed({
      id: this.extension.identifier.id,
      publisherDisplayName: this.extension.publisherDisplayName
    }) !== !0) || !this.extension.preRelease && (!this.extension.gallery.hasPreReleaseVersion || this.allowedExtensionsService.isAllowed(this.extension.gallery) !== !0) || (this.enabled = !0, this.class = rie.EnabledClass, this.extension.preRelease ? (this.label = k(6462, null), this.tooltip = k(6463, null)) : (this.label = k(6464, null), this.tooltip = k(6465, null)))));
  }
  async run() {
    this.extension && (this.extensionsWorkbenchService.open(this.extension, {
      showPreReleaseVersion: !this.extension.preRelease
    }), await this.extensionsWorkbenchService.togglePreRelease(this.extension));
  }
};
rie.ID = "workbench.extensions.action.togglePreRlease", rie.LABEL = k(6461, null), rie.EnabledClass = `${F_.LABEL_ACTION_CLASS} pre-release`, rie.DisabledClass = `${rie.EnabledClass} hide`, rie = re([C(0, mh), C(1, c4)], rie);
var Cme = class extends F_ {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(Cme.ID, Cme.LABEL, F_.LABEL_ACTION_CLASS), this.whenInstalled = t, this.extensionsWorkbenchService = n, this.extensionManagementService = i, this.extensionGalleryService = r, this.quickInputService = s, this.instantiationService = o, this.dialogService = a, this.allowedExtensionsService = c, this._register(c.onDidChangeAllowedExtensionsConfigValue(() => this.update())), this.extension = e, this.update();
  }
  update() {
    this.enabled = !!this.extension && !this.extension.isBuiltin && !!this.extension.identifier.uuid && !this.extension.deprecationInfo && this.allowedExtensionsService.isAllowed({
      id: this.extension.identifier.id,
      publisherDisplayName: this.extension.publisherDisplayName
    }) === !0, this.enabled && this.whenInstalled && (this.enabled = !!this.extension?.local && !!this.extension.server && this.extension.state === 1);
  }
  async run() {
    if (!this.enabled || !this.extension) return;
    const e = this.extension.server ? await this.extension.server.extensionManagementService.getTargetPlatform() : await this.extensionManagementService.getTargetPlatform(),
      t = await this.extensionGalleryService.getAllCompatibleVersions(this.extension.identifier, this.extension.local?.preRelease ?? this.extension.gallery?.properties.isPreReleaseVersion ?? !1, e, this.extension.gallery?.queryContext);
    if (!t.length) {
      await this.dialogService.info(k(6467, null));
      return;
    }
    const n = t.map((r, s) => ({
        id: r.version,
        label: r.version,
        description: `${E5(new Date(Date.parse(r.date)), !0)}${r.isPreReleaseVersion ? ` (${k(6468, null)})` : ""}${r.version === this.extension?.local?.manifest.version ? ` (${k(6469, null)})` : ""}`,
        ariaLabel: `${r.isPreReleaseVersion ? "Pre-Release version" : "Release version"} ${r.version}`,
        isPreReleaseVersion: r.isPreReleaseVersion
      })),
      i = await this.quickInputService.pick(n, {
        placeHolder: k(6470, null),
        matchOnDetail: !0
      });
    if (i) {
      if (this.extension.local?.manifest.version === i.id) return;
      const r = {
        installPreReleaseVersion: i.isPreReleaseVersion,
        version: i.id
      };
      try {
        await this.extensionsWorkbenchService.install(this.extension, r);
      } catch (s) {
        this.instantiationService.createInstance(Qnn, this.extension, r, i.id, 2, s).run();
      }
    }
    return null;
  }
};
Cme.ID = "workbench.extensions.action.install.anotherVersion", Cme.LABEL = k(6466, null), Cme = re([C(2, mh), C(3, aP), C(4, l0), C(5, Vs), C(6, wt), C(7, Mc), C(8, c4)], Cme);
var uct = class extends F_ {
  constructor(e, t) {
    super(uct.ID, uct.LABEL, F_.LABEL_ACTION_CLASS), this.extensionsWorkbenchService = e, this.extensionEnablementService = t, this.tooltip = k(6472, null), this.update();
  }
  update() {
    this.enabled = !1, this.extension && this.extension.local && !this.extension.isWorkspaceScoped && (this.enabled = this.extension.state === 1 && !this.extensionEnablementService.isEnabled(this.extension.local) && this.extensionEnablementService.canChangeWorkspaceEnablement(this.extension.local));
  }
  async run() {
    if (this.extension) return this.extensionsWorkbenchService.setEnablement(this.extension, 12);
  }
};
uct.ID = "extensions.enableForWorkspace", uct.LABEL = k(6471, null), uct = re([C(0, mh), C(1, qk)], uct);
var dct = class extends F_ {
  constructor(e, t) {
    super(dct.ID, dct.LABEL, F_.LABEL_ACTION_CLASS), this.extensionsWorkbenchService = e, this.extensionEnablementService = t, this.tooltip = k(6474, null), this.update();
  }
  update() {
    this.enabled = !1, this.extension && this.extension.local && !this.extension.isWorkspaceScoped && (this.enabled = this.extension.state === 1 && this.extensionEnablementService.isDisabledGlobally(this.extension.local) && this.extensionEnablementService.canChangeEnablement(this.extension.local));
  }
  async run() {
    if (this.extension) return this.extensionsWorkbenchService.setEnablement(this.extension, 11);
  }
};
dct.ID = "extensions.enableGlobally", dct.LABEL = k(6473, null), dct = re([C(0, mh), C(1, qk)], dct);
var hct = class extends F_ {
  constructor(e, t, n, i) {
    super(hct.ID, hct.LABEL, F_.LABEL_ACTION_CLASS), this.workspaceContextService = e, this.extensionsWorkbenchService = t, this.extensionEnablementService = n, this.extensionService = i, this.tooltip = k(6476, null), this.update(), this._register(this.extensionService.onDidChangeExtensions(() => this.update()));
  }
  update() {
    this.enabled = !1, this.extension && this.extension.local && !this.extension.isWorkspaceScoped && this.extensionService.extensions.some(e => Ao({
      id: e.identifier.value,
      uuid: e.uuid
    }, this.extension.identifier) && this.workspaceContextService.getWorkbenchState() !== 1) && (this.enabled = this.extension.state === 1 && (this.extension.enablementState === 11 || this.extension.enablementState === 12) && this.extensionEnablementService.canChangeWorkspaceEnablement(this.extension.local));
  }
  async run() {
    if (this.extension) return this.extensionsWorkbenchService.setEnablement(this.extension, 10);
  }
};
hct.ID = "extensions.disableForWorkspace", hct.LABEL = k(6475, null), hct = re([C(0, ei), C(1, mh), C(2, qk), C(3, Ua)], hct);
var pct = class extends F_ {
  constructor(e, t, n) {
    super(pct.ID, pct.LABEL, F_.LABEL_ACTION_CLASS), this.extensionsWorkbenchService = e, this.extensionEnablementService = t, this.extensionService = n, this.tooltip = k(6478, null), this.update(), this._register(this.extensionService.onDidChangeExtensions(() => this.update()));
  }
  update() {
    this.enabled = !1, this.extension && this.extension.local && !this.extension.isWorkspaceScoped && this.extensionService.extensions.some(e => Ao({
      id: e.identifier.value,
      uuid: e.uuid
    }, this.extension.identifier)) && (this.enabled = this.extension.state === 1 && (this.extension.enablementState === 11 || this.extension.enablementState === 12) && this.extensionEnablementService.canChangeEnablement(this.extension.local));
  }
  async run() {
    if (this.extension) return this.extensionsWorkbenchService.setEnablement(this.extension, 9);
  }
};
pct.ID = "extensions.disableGlobally", pct.LABEL = k(6477, null), pct = re([C(0, mh), C(1, qk), C(2, Ua)], pct);
var Yka = class extends Jnn {
  constructor(e) {
    super("extensions.enable", F_.LABEL_ACTION_CLASS, [[e.createInstance(dct), e.createInstance(uct)]]);
  }
};
Yka = re([C(0, wt)], Yka);
var Xka = class extends Jnn {
  constructor(e) {
    super("extensions.disable", F_.LABEL_ACTION_CLASS, [[e.createInstance(pct), e.createInstance(hct)]]);
  }
};
Xka = re([C(0, wt)], Xka);
var pFe = class extends F_ {
  constructor(e, t, n, i, r) {
    super("extensions.runtimeState", "", pFe.DisabledClass, !1), this.hostService = e, this.extensionsWorkbenchService = t, this.updateService = n, this.extensionService = i, this.productService = r, this.updateWhenCounterExtensionChanges = !0, this._register(this.extensionService.onDidChangeExtensions(() => this.update())), this.update();
  }
  update() {
    if (this.enabled = !1, this.tooltip = "", this.class = pFe.DisabledClass, !this.extension) return;
    const e = this.extension.state;
    if (e === 0 || e === 2 || this.extension.local && this.extension.local.manifest && this.extension.local.manifest.contributes && this.extension.local.manifest.contributes.localizations && this.extension.local.manifest.contributes.localizations.length > 0) return;
    const t = this.extension.runtimeState;
    t && (this.enabled = !0, this.class = pFe.EnabledClass, this.tooltip = t.reason, this.label = t.action === "reloadWindow" ? k(6479, null) : t.action === "restartExtensions" ? k(6480, null) : t.action === "quitAndInstall" ? k(6481, null) : t.action === "applyUpdate" || t.action === "downloadUpdate" ? k(6482, null, this.productService.nameShort) : "");
  }
  async run() {
    const e = this.extension?.runtimeState;
    if (e?.action) {
      if (e?.action === "reloadWindow") return this.hostService.reload();
      if (e?.action === "restartExtensions") return this.extensionsWorkbenchService.updateRunningExtensions();
      if (e?.action === "downloadUpdate") return this.updateService.downloadUpdate();
      if (e?.action === "applyUpdate") return this.updateService.applyUpdate();
      if (e?.action === "quitAndInstall") return this.updateService.quitAndInstall();
    }
  }
};
pFe.EnabledClass = `${F_.LABEL_ACTION_CLASS} reload`, pFe.DisabledClass = `${pFe.EnabledClass} disabled`, pFe = re([C(0, ec), C(1, mh), C(2, GM), C(3, Ua), C(4, Ko)], pFe);
function mFe(e, t) {
  return !!(t && e.extensionData && Bu.equals(e.extensionData.extensionId, t.identifier.id));
}
function Zka(e, t, n, i) {
  const r = [];
  for (const s of e) mFe(s, n) && !(i && s === t) && r.push({
    label: s.label,
    id: s.id
  });
  return i && (r.push({
    type: "separator",
    label: k(6483, null)
  }), r.push({
    label: t.label,
    id: t.id
  })), r;
}
var iK = class extends F_ {
  constructor(e, t, n, i) {
    super(iK.ID, iK.TITLE.value, iK.DisabledClass, !1), this.workbenchThemeService = t, this.quickInputService = n, this.extensionEnablementService = i, this._register(It.any(e.onDidChangeExtensions, t.onDidColorThemeChange)(() => this.update(), this)), this.update();
  }
  update() {
    this.workbenchThemeService.getColorThemes().then(e => {
      this.enabled = this.computeEnablement(e), this.class = this.enabled ? iK.EnabledClass : iK.DisabledClass;
    });
  }
  computeEnablement(e) {
    return !!this.extension && this.extension.state === 1 && this.extensionEnablementService.isEnabledEnablementState(this.extension.enablementState) && e.some(t => mFe(t, this.extension));
  }
  async run({
    showCurrentTheme: e,
    ignoreFocusLost: t
  } = {
    showCurrentTheme: !1,
    ignoreFocusLost: !1
  }) {
    const n = await this.workbenchThemeService.getColorThemes();
    if (!this.computeEnablement(n)) return;
    const i = this.workbenchThemeService.getColorTheme(),
      r = new bg(100),
      s = Zka(n, i, this.extension, e),
      o = await this.quickInputService.pick(s, {
        placeHolder: k(6484, null),
        onDidFocus: a => r.trigger(() => this.workbenchThemeService.setColorTheme(a.id, void 0)),
        ignoreFocusLost: t
      });
    return this.workbenchThemeService.setColorTheme(o ? o.id : i.id, "auto");
  }
};
iK.ID = "workbench.extensions.action.setColorTheme", iK.TITLE = De(6559, "Set Color Theme"), iK.EnabledClass = `${F_.LABEL_ACTION_CLASS} theme`, iK.DisabledClass = `${iK.EnabledClass} disabled`, iK = re([C(0, Ua), C(1, OF), C(2, Vs), C(3, qk)], iK);
var rK = class extends F_ {
  constructor(e, t, n, i) {
    super(rK.ID, rK.TITLE.value, rK.DisabledClass, !1), this.workbenchThemeService = t, this.quickInputService = n, this.extensionEnablementService = i, this._register(It.any(e.onDidChangeExtensions, t.onDidFileIconThemeChange)(() => this.update(), this)), this.update();
  }
  update() {
    this.workbenchThemeService.getFileIconThemes().then(e => {
      this.enabled = this.computeEnablement(e), this.class = this.enabled ? rK.EnabledClass : rK.DisabledClass;
    });
  }
  computeEnablement(e) {
    return !!this.extension && this.extension.state === 1 && this.extensionEnablementService.isEnabledEnablementState(this.extension.enablementState) && e.some(t => mFe(t, this.extension));
  }
  async run({
    showCurrentTheme: e,
    ignoreFocusLost: t
  } = {
    showCurrentTheme: !1,
    ignoreFocusLost: !1
  }) {
    const n = await this.workbenchThemeService.getFileIconThemes();
    if (!this.computeEnablement(n)) return;
    const i = this.workbenchThemeService.getFileIconTheme(),
      r = new bg(100),
      s = Zka(n, i, this.extension, e),
      o = await this.quickInputService.pick(s, {
        placeHolder: k(6485, null),
        onDidFocus: a => r.trigger(() => this.workbenchThemeService.setFileIconTheme(a.id, void 0)),
        ignoreFocusLost: t
      });
    return this.workbenchThemeService.setFileIconTheme(o ? o.id : i.id, "auto");
  }
};
rK.ID = "workbench.extensions.action.setFileIconTheme", rK.TITLE = De(6560, "Set File Icon Theme"), rK.EnabledClass = `${F_.LABEL_ACTION_CLASS} theme`, rK.DisabledClass = `${rK.EnabledClass} disabled`, rK = re([C(0, Ua), C(1, OF), C(2, Vs), C(3, qk)], rK);
var sK = class extends F_ {
  constructor(e, t, n, i) {
    super(sK.ID, sK.TITLE.value, sK.DisabledClass, !1), this.workbenchThemeService = t, this.quickInputService = n, this.extensionEnablementService = i, this._register(It.any(e.onDidChangeExtensions, t.onDidProductIconThemeChange)(() => this.update(), this)), this.update();
  }
  update() {
    this.workbenchThemeService.getProductIconThemes().then(e => {
      this.enabled = this.computeEnablement(e), this.class = this.enabled ? sK.EnabledClass : sK.DisabledClass;
    });
  }
  computeEnablement(e) {
    return !!this.extension && this.extension.state === 1 && this.extensionEnablementService.isEnabledEnablementState(this.extension.enablementState) && e.some(t => mFe(t, this.extension));
  }
  async run({
    showCurrentTheme: e,
    ignoreFocusLost: t
  } = {
    showCurrentTheme: !1,
    ignoreFocusLost: !1
  }) {
    const n = await this.workbenchThemeService.getProductIconThemes();
    if (!this.computeEnablement(n)) return;
    const i = this.workbenchThemeService.getProductIconTheme(),
      r = new bg(100),
      s = Zka(n, i, this.extension, e),
      o = await this.quickInputService.pick(s, {
        placeHolder: k(6486, null),
        onDidFocus: a => r.trigger(() => this.workbenchThemeService.setProductIconTheme(a.id, void 0)),
        ignoreFocusLost: t
      });
    return this.workbenchThemeService.setProductIconTheme(o ? o.id : i.id, "auto");
  }
};
sK.ID = "workbench.extensions.action.setProductIconTheme", sK.TITLE = De(6561, "Set Product Icon Theme"), sK.EnabledClass = `${F_.LABEL_ACTION_CLASS} theme`, sK.DisabledClass = `${sK.EnabledClass} disabled`, sK = re([C(0, Ua), C(1, OF), C(2, Vs), C(3, qk)], sK);
var vce = class extends F_ {
  constructor(e) {
    super(vce.ID, vce.TITLE.value, vce.DisabledClass, !1), this.extensionsWorkbenchService = e, this.update();
  }
  update() {
    this.enabled = !1, this.class = vce.DisabledClass, this.extension && this.extensionsWorkbenchService.canSetLanguage(this.extension) && (this.extension.gallery && nw === QQt(this.extension.gallery) || (this.enabled = !0, this.class = vce.EnabledClass));
  }
  async run() {
    return this.extension && this.extensionsWorkbenchService.setLanguage(this.extension);
  }
};
vce.ID = "workbench.extensions.action.setDisplayLanguage", vce.TITLE = De(6562, "Set Display Language"), vce.EnabledClass = `${F_.LABEL_ACTION_CLASS} language`, vce.DisabledClass = `${vce.EnabledClass} disabled`, vce = re([C(0, mh)], vce);
var oK = class extends F_ {
  constructor(e, t) {
    super(oK.ID, oK.TITLE.value, oK.DisabledClass, !1), this.extensionsWorkbenchService = e, this.localeService = t, this.update();
  }
  update() {
    this.enabled = !1, this.class = oK.DisabledClass, this.extension && this.extensionsWorkbenchService.canSetLanguage(this.extension) && (this.extension.gallery && nw !== QQt(this.extension.gallery) || (this.enabled = !0, this.class = oK.EnabledClass));
  }
  async run() {
    return this.extension && this.localeService.clearLocalePreference();
  }
};
oK.ID = "workbench.extensions.action.clearLanguage", oK.TITLE = De(6563, "Clear Display Language"), oK.EnabledClass = `${F_.LABEL_ACTION_CLASS} language`, oK.DisabledClass = `${oK.EnabledClass} disabled`, oK = re([C(0, mh), C(1, Xtn)], oK);
var tin = class extends dr {
  constructor(e, t) {
    super(tin.ID, tin.LABEL, void 0, !1), this.extensionWorkbenchService = t, this.extensionId = e;
  }
  async run() {
    await this.extensionWorkbenchService.openSearch(`@id:${this.extensionId}`);
    const [e] = await this.extensionWorkbenchService.getExtensions([{
      id: this.extensionId
    }], {
      source: "install-recommendation"
    }, ur.None);
    return e ? this.extensionWorkbenchService.open(e) : null;
  }
};
tin.ID = "workbench.extensions.action.showRecommendedExtension", tin.LABEL = k(6487, null), tin = re([C(1, mh)], tin);
var mct = class extends dr {
  constructor(e, t, n) {
    super(mct.ID, mct.LABEL, void 0, !1), this.instantiationService = t, this.extensionWorkbenchService = n, this.extensionId = e;
  }
  async run() {
    await this.extensionWorkbenchService.openSearch(`@id:${this.extensionId}`);
    const [e] = await this.extensionWorkbenchService.getExtensions([{
      id: this.extensionId
    }], {
      source: "install-recommendation"
    }, ur.None);
    if (e) {
      await this.extensionWorkbenchService.open(e);
      try {
        await this.extensionWorkbenchService.install(e);
      } catch (t) {
        this.instantiationService.createInstance(Qnn, e, void 0, e.latestVersion, 2, t).run();
      }
    }
  }
};
mct.ID = CWn, mct.LABEL = k(6488, null), mct = re([C(1, wt), C(2, mh)], mct);
var nin = class extends dr {
  constructor(e, t) {
    super(nin.ID, "Ignore Recommendation"), this.extension = e, this.extensionRecommendationsManagementService = t, this.class = nin.Class, this.tooltip = k(6489, null), this.enabled = !0;
  }
  run() {
    return this.extensionRecommendationsManagementService.toggleGlobalIgnoredRecommendation(this.extension.identifier.id, !0), Promise.resolve();
  }
};
nin.ID = "extensions.ignore", nin.Class = `${F_.LABEL_ACTION_CLASS} ignore`, nin = re([C(1, zOe)], nin);
var iin = class extends dr {
  constructor(e, t) {
    super(iin.ID, "Undo"), this.extension = e, this.extensionRecommendationsManagementService = t, this.class = iin.Class, this.tooltip = k(6490, null), this.enabled = !0;
  }
  run() {
    return this.extensionRecommendationsManagementService.toggleGlobalIgnoredRecommendation(this.extension.identifier.id, !1), Promise.resolve();
  }
};
iin.ID = "extensions.ignore", iin.Class = `${F_.LABEL_ACTION_CLASS} undo-ignore`, iin = re([C(1, zOe)], iin);
var eEr = class extends dr {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t), this.contextService = n, this.fileService = i, this.textFileService = r, this.editorService = s, this.jsonEditingService = o, this.textModelResolverService = a;
  }
  openExtensionsFile(e) {
    return this.getOrCreateExtensionsFile(e).then(({
      created: t,
      content: n
    }) => this.getSelectionPosition(n, e, ["recommendations"]).then(i => this.editorService.openEditor({
      resource: e,
      options: {
        pinned: t,
        selection: i
      }
    })), t => Promise.reject(new Error(k(6491, null, t))));
  }
  openWorkspaceConfigurationFile(e) {
    return this.getOrUpdateWorkspaceConfigurationFile(e).then(t => this.getSelectionPosition(t.value.toString(), t.resource, ["extensions", "recommendations"])).then(t => this.editorService.openEditor({
      resource: e,
      options: {
        selection: t,
        forceReload: !0
      }
    }));
  }
  getOrUpdateWorkspaceConfigurationFile(e) {
    return Promise.resolve(this.fileService.readFile(e)).then(t => {
      const n = jk(t.value.toString()).extensions;
      return !n || !n.recommendations ? this.jsonEditingService.write(e, [{
        path: ["extensions"],
        value: {
          recommendations: []
        }
      }], !0).then(() => this.fileService.readFile(e)) : t;
    });
  }
  getSelectionPosition(e, t, n) {
    const i = UZi(e),
      r = NSo(i, n);
    if (r && r.parent && r.parent.children) {
      const s = r.parent.children[1],
        o = s.children && s.children.length ? s.children[s.children.length - 1] : null,
        a = o ? o.offset + o.length : s.offset + 1;
      return Promise.resolve(this.textModelResolverService.createModelReference(t)).then(c => {
        const l = c.object.textEditorModel.getPositionAt(a);
        return c.dispose(), {
          startLineNumber: l.lineNumber,
          startColumn: l.column,
          endLineNumber: l.lineNumber,
          endColumn: l.column
        };
      });
    }
    return Promise.resolve(void 0);
  }
  getOrCreateExtensionsFile(e) {
    return Promise.resolve(this.fileService.readFile(e)).then(t => ({
      created: !1,
      extensionsFileResource: e,
      content: t.value.toString()
    }), t => this.textFileService.write(e, xEm).then(() => ({
      created: !0,
      extensionsFileResource: e,
      content: xEm
    })));
  }
};
eEr = re([C(2, ei), C(3, Mi), C(4, tm), C(5, hn), C(6, KZ), C(7, wc)], eEr);
var qGe = class extends eEr {
  constructor(e, t, n, i, r, s, o, a) {
    super(e, t, r, n, i, s, o, a), this._register(this.contextService.onDidChangeWorkbenchState(() => this.update(), this)), this.update();
  }
  update() {
    this.enabled = this.contextService.getWorkbenchState() !== 1;
  }
  run() {
    switch (this.contextService.getWorkbenchState()) {
      case 2:
        return this.openExtensionsFile(this.contextService.getWorkspace().folders[0].toResource(Vtn));
      case 3:
        return this.openWorkspaceConfigurationFile(this.contextService.getWorkspace().configuration);
    }
    return Promise.resolve();
  }
};
qGe.ID = "workbench.extensions.action.configureWorkspaceRecommendedExtensions", qGe.LABEL = k(6492, null), qGe = re([C(2, Mi), C(3, tm), C(4, ei), C(5, hn), C(6, KZ), C(7, wc)], qGe);
var zGe = class extends eEr {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, r, n, i, s, o, a), this.commandService = c;
  }
  run() {
    const t = this.contextService.getWorkspace().folders.length === 1 ? Promise.resolve(this.contextService.getWorkspace().folders[0]) : this.commandService.executeCommand(sHe);
    return Promise.resolve(t).then(n => n ? this.openExtensionsFile(n.toResource(Vtn)) : null);
  }
};
zGe.ID = "workbench.extensions.action.configureWorkspaceFolderRecommendedExtensions", zGe.LABEL = k(6493, null), zGe = re([C(2, Mi), C(3, tm), C(4, ei), C(5, hn), C(6, KZ), C(7, wc), C(8, Wn)], zGe);
var gFe = class extends dr {
  constructor(e, t, n) {
    super("extensions.action.statusLabel", "", gFe.DISABLED_CLASS, !1), this.extensionService = e, this.extensionManagementServerService = t, this.extensionEnablementService = n, this.initialStatus = null, this.status = null, this.version = null, this.enablementState = null, this._extension = null;
  }
  get extension() {
    return this._extension;
  }
  set extension(e) {
    this._extension && e && Ao(this._extension.identifier, e.identifier) || (this.initialStatus = null, this.status = null, this.enablementState = null), this._extension = e, this.update();
  }
  update() {
    const e = this.computeLabel();
    this.label = e || "", this.class = e ? gFe.ENABLED_CLASS : gFe.DISABLED_CLASS;
  }
  computeLabel() {
    if (!this.extension) return null;
    const e = this.status,
      t = this.version,
      n = this.enablementState;
    this.status = this.extension.state, this.version = this.extension.version, this.initialStatus === null && (this.initialStatus = this.status), this.enablementState = this.extension.enablementState;
    const i = () => {
        const s = this.extensionService.extensions.filter(o => Ao({
          id: o.identifier.value,
          uuid: o.uuid
        }, this.extension.identifier))[0];
        return this.extension.local ? s && this.extension.version === s.version ? !0 : this.extensionService.canAddExtension(kit(this.extension.local)) : !1;
      },
      r = () => this.extension.local ? this.extensionService.extensions.every(s => !(Ao({
        id: s.identifier.value,
        uuid: s.uuid
      }, this.extension.identifier) && this.extension.server === this.extensionManagementServerService.getExtensionManagementServer(DNe(s)))) ? !0 : this.extensionService.canRemoveExtension(kit(this.extension.local)) : !1;
    if (e !== null) {
      if (e === 0 && this.status === 1) return this.initialStatus === 3 && i() ? k(6494, null) : this.initialStatus === 1 && this.version !== t && i() ? k(6495, null) : null;
      if (e === 2 && this.status === 3) return this.initialStatus = this.status, r() ? k(6496, null) : null;
    }
    if (n !== null) {
      const s = this.extensionEnablementService.isEnabledEnablementState(n),
        o = this.extensionEnablementService.isEnabledEnablementState(this.enablementState);
      if (!s && o) return i() ? k(6497, null) : null;
      if (s && !o) return r() ? k(6498, null) : null;
    }
    return null;
  }
  run() {
    return Promise.resolve();
  }
};
gFe.ENABLED_CLASS = `${F_.TEXT_ACTION_CLASS} extension-status-label`, gFe.DISABLED_CLASS = `${gFe.ENABLED_CLASS} hide`, gFe = re([C(0, Ua), C(1, qM), C(2, qk)], gFe);