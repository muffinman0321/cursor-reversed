var Qnn = class extends dr {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super("extension.promptExtensionInstallFailure"), this.extension = e, this.options = t, this.version = n, this.installOperation = i, this.error = r, this.productService = s, this.openerService = o, this.notificationService = a, this.dialogService = c, this.configurationService = l, this.commandService = u, this.logService = h, this.extensionManagementServerService = p, this.instantiationService = g, this.galleryService = f, this.extensionManifestPropertiesService = v;
  }
  async run() {
    if (Ia(this.error)) return;
    if (this.logService.error(this.error), this.error.name === "Unsupported") {
      const s = Fl ? k(6393, null, this.productService.nameLong) : this.productService.nameLong,
        o = k(6394, null, this.extension.displayName || this.extension.identifier.id, s),
        {
          confirmed: a
        } = await this.dialogService.confirm({
          type: _i.Info,
          message: o,
          primaryButton: k(6395, null),
          cancelButton: k(6396, null)
        });
      a && this.openerService.open(Fl ? Ae.parse("https://aka.ms/vscode-web-extensions-guide") : Ae.parse("https://aka.ms/vscode-remote"));
      return;
    }
    if (this.error.name === "ReleaseVersionNotFound") {
      await this.dialogService.prompt({
        type: "error",
        message: Wm(this.error),
        buttons: [{
          label: k(6397, null),
          run: () => {
            const s = this.instantiationService.createInstance($Q, {
              installPreReleaseVersion: !0
            });
            return s.extension = this.extension, s.run();
          }
        }],
        cancelButton: k(6398, null)
      });
      return;
    }
    if (["Incompatible", "IncompatibleApi", "IncompatibleTargetPlatform", "Malicious", "Deprecated"].includes(this.error.name)) {
      await this.dialogService.info(Wm(this.error));
      return;
    }
    if (this.error.name === "PackageNotSigned") {
      await this.dialogService.prompt({
        type: "error",
        message: k(6399, null, this.extension.displayName),
        detail: Wm(this.error),
        buttons: [{
          label: k(6400, null),
          run: () => {
            const s = this.instantiationService.createInstance($Q, {
              ...this.options,
              donotVerifySignature: !0
            });
            return s.extension = this.extension, s.run();
          }
        }],
        cancelButton: !0
      });
      return;
    }
    if (this.error.name === "SignatureVerificationFailed" || this.error.name === "SignatureVerificationInternal") {
      await this.dialogService.prompt({
        type: "error",
        message: k(6401, null, this.extension.displayName, this.productService.nameLong),
        detail: Wm(this.error),
        buttons: [{
          label: k(6402, null),
          run: () => this.openerService.open("https://code.visualstudio.com/docs/editor/extension-marketplace#_the-extension-signature-cannot-be-verified-by-vs-code")
        }, {
          label: k(6403, null),
          run: () => {
            const s = this.instantiationService.createInstance($Q, {
              ...this.options,
              donotVerifySignature: !0
            });
            return s.extension = this.extension, s.run();
          }
        }],
        cancelButton: !0
      });
      return;
    }
    const e = this.installOperation === 3 ? k(6404, null, this.extension.displayName || this.extension.identifier.id) : k(6405, null, this.extension.displayName || this.extension.identifier.id);
    let t;
    const n = [],
      i = await this.getDownloadUrl();
    i && (t = k(6406, null, `command:${pyr}`), n.push({
      label: k(6407, null),
      run: () => this.openerService.open(i).then(() => {
        this.notificationService.prompt(_i.Info, k(6408, null, this.extension.identifier.id), [{
          label: k(6409, null),
          run: () => this.commandService.executeCommand(F3p)
        }]);
      })
    }));
    const r = `${e}${t ? ` ${t}` : ""}`;
    this.notificationService.prompt(_i.Error, r, n);
  }
  async getDownloadUrl() {
    if (tN || !this.extension.gallery || !this.extensionManagementServerService.localExtensionManagementServer && !this.extensionManagementServerService.remoteExtensionManagementServer) return;
    let e = this.extension.gallery.properties.targetPlatform;
    if (e !== "universal" && e !== "undefined" && this.extensionManagementServerService.remoteExtensionManagementServer) try {
      const n = await this.galleryService.getManifest(this.extension.gallery, ur.None);
      n && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(n) && (e = await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getTargetPlatform());
    } catch (n) {
      this.logService.error(n);
      return;
    }
    if (e === "unknown") return;
    const [t] = await this.galleryService.getExtensions([{
      ...this.extension.identifier,
      version: this.version
    }], {
      targetPlatform: e
    }, ur.None);
    if (t) return Ae.parse(t.assets.download.uri);
  }
};
Qnn = re([C(5, Ko), C(6, zs), C(7, pi), C(8, Mc), C(9, qt), C(10, Wn), C(11, Gn), C(12, qM), C(13, wt), C(14, l0), C(15, N4)], Qnn);
var uFe = class extends dr {
  constructor() {
    super(...arguments), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._extension = null, this._hidden = !1, this.hideOnDisabled = !0;
  }
  get extension() {
    return this._extension;
  }
  set extension(t) {
    this._extension = t, this.update();
  }
  get hidden() {
    return this._hidden;
  }
  set hidden(t) {
    this._hidden !== t && (this._hidden = t, this._onDidChange.fire({
      hidden: t
    }));
  }
  _setEnabled(t) {
    super._setEnabled(t), this.hideOnDisabled && (this.hidden = !t);
  }
};
uFe.EXTENSION_ACTION_CLASS = "extension-action", uFe.TEXT_ACTION_CLASS = `${uFe.EXTENSION_ACTION_CLASS} text`, uFe.LABEL_ACTION_CLASS = `${uFe.EXTENSION_ACTION_CLASS} label`, uFe.PROMINENT_LABEL_ACTION_CLASS = `${uFe.LABEL_ACTION_CLASS} prominent`, uFe.ICON_ACTION_CLASS = `${uFe.EXTENSION_ACTION_CLASS} icon`;
var F_ = uFe,
  Jnn = class extends F_ {
    constructor(e, t, n) {
      t = `${t} action-dropdown`, super(e, void 0, t), this.actionsGroups = n, this.menuActionClassNames = [], this._menuActions = [], this.menuActionClassNames = t.split(" "), this.hideOnDisabled = !1, this.extensionActions = n.flat(), this.update(), this._register(It.any(...this.extensionActions.map(i => i.onDidChange))(() => this.update(!0))), this.extensionActions.forEach(i => this._register(i));
    }
    get menuActions() {
      return [...this._menuActions];
    }
    get extension() {
      return super.extension;
    }
    set extension(e) {
      this.extensionActions.forEach(t => t.extension = e), super.extension = e;
    }
    update(e) {
      e || this.extensionActions.forEach(i => i.update());
      const t = this.actionsGroups.map(i => i.filter(r => !r.hidden));
      let n = [];
      for (const i of t) i.length && (n = [...n, ...i, new Jc()]);
      n = n.length ? n.slice(0, n.length - 1) : n, this.primaryAction = n[0], this._menuActions = n.length > 1 ? n : [], this._onDidChange.fire({
        menuActions: this._menuActions
      }), this.primaryAction ? (this.hidden = !1, this.enabled = this.primaryAction.enabled, this.label = this.getLabel(this.primaryAction), this.tooltip = this.primaryAction.tooltip) : (this.hidden = !0, this.enabled = !1);
    }
    async run() {
      this.enabled && (await this.primaryAction?.run());
    }
    getLabel(e) {
      return e.label;
    }
  },
  NEm = class extends Ztl {
    constructor(e, t, n) {
      super(null, e, t, n), this._register(e.onDidChange(i => {
        (i.hidden !== void 0 || i.menuActions !== void 0) && this.updateClass();
      }));
    }
    render(e) {
      super.render(e), this.updateClass();
    }
    updateClass() {
      if (super.updateClass(), this.element && this.dropdownMenuActionViewItem?.element) {
        this.element.classList.toggle("hide", this._action.hidden);
        const e = this._action.menuActions.length === 0;
        this.element.classList.toggle("empty", e), this.dropdownMenuActionViewItem.element.classList.toggle("hide", e);
      }
    }
  },
  $Q = class extends F_ {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super("extensions.install", k(6410, null), $Q.CLASS, !1), this.extensionsWorkbenchService = t, this.instantiationService = n, this.runtimeExtensionService = i, this.workbenchThemeService = r, this.labelService = s, this.dialogService = o, this.preferencesService = a, this.contextService = c, this.allowedExtensionsService = l, this.extensionGalleryManifestService = u, this._manifest = null, this.updateThrottler = new LW(), this.hideOnDisabled = !1, this.options = {
        isMachineScoped: !1,
        ...e
      }, this.update(), this._register(l.onDidChangeAllowedExtensionsConfigValue(() => this.update())), this._register(this.labelService.onDidChangeFormatters(() => this.updateLabel(), this));
    }
    set manifest(e) {
      this._manifest = e, this.updateLabel();
    }
    update() {
      this.updateThrottler.queue(() => this.computeAndUpdateEnablement());
    }
    async computeAndUpdateEnablement() {
      this.enabled = !1, this.class = $Q.HIDE, this.hidden = !0, this.extension && (this.extension.isBuiltin || this.extensionsWorkbenchService.canSetLanguage(this.extension) || this.extension.state === 3 && (this.options.installPreReleaseVersion && (!this.extension.hasPreReleaseVersion || this.allowedExtensionsService.isAllowed({
        id: this.extension.identifier.id,
        publisherDisplayName: this.extension.publisherDisplayName,
        prerelease: !0
      }) !== !0) || !this.options.installPreReleaseVersion && !this.extension.hasReleaseVersion || (this.hidden = !1, this.class = $Q.CLASS, (await this.extensionsWorkbenchService.canInstall(this.extension)) === !0 && (this.enabled = !0, this.updateLabel()))));
    }
    async run() {
      if (!this.extension) return;
      if (this.extension.gallery && !this.extension.gallery.isSigned && (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned) {
        const {
          result: t
        } = await this.dialogService.prompt({
          type: _i.Warning,
          message: k(6411, null, this.extension.displayName),
          detail: k(6412, null),
          buttons: [{
            label: k(6413, null),
            run: () => (this.options.donotVerifySignature = !0, !0)
          }],
          cancelButton: {
            run: () => !1
          }
        });
        if (!t) return;
      }
      if (this.extension.deprecationInfo) {
        let t = k(6414, null),
          n;
        (s => {
          s[s.InstallAnyway = 0] = "InstallAnyway", s[s.ShowAlternateExtension = 1] = "ShowAlternateExtension", s[s.ConfigureSettings = 2] = "ConfigureSettings", s[s.Cancel = 3] = "Cancel";
        })(n || (n = {}));
        const i = [{
          label: k(6415, null),
          run: () => 0
        }];
        if (this.extension.deprecationInfo.extension) {
          t = k(6416, null, this.extension.deprecationInfo.extension.displayName);
          const s = this.extension.deprecationInfo.extension;
          i.push({
            label: k(6417, null, this.extension.deprecationInfo.extension.displayName),
            run: async () => {
              const [o] = await this.extensionsWorkbenchService.getExtensions([{
                id: s.id,
                preRelease: s.preRelease
              }], ur.None);
              return await this.extensionsWorkbenchService.open(o), 1;
            }
          });
        } else if (this.extension.deprecationInfo.settings) {
          t = k(6418, null);
          const s = this.extension.deprecationInfo.settings;
          i.push({
            label: k(6419, null),
            run: async () => (await this.preferencesService.openSettings({
              query: s.map(o => `@id:${o}`).join(" ")
            }), 2)
          });
        } else this.extension.deprecationInfo.additionalInfo && (t = new Lc(`${t} ${this.extension.deprecationInfo.additionalInfo}`));
        const {
          result: r
        } = await this.dialogService.prompt({
          type: _i.Warning,
          message: k(6420, null, this.extension.displayName),
          detail: ns(t) ? t : void 0,
          custom: ns(t) ? void 0 : {
            markdownDetails: [{
              markdown: t
            }]
          },
          buttons: i,
          cancelButton: {
            run: () => 3
          }
        });
        if (r !== 0) return;
      }
      this.extensionsWorkbenchService.open(this.extension, {
        showPreReleaseVersion: this.options.installPreReleaseVersion
      }), Gy(k(6421, null, this.extension.displayName));
      const e = await this.install(this.extension);
      if (e?.local) {
        Gy(k(6422, null, this.extension.displayName));
        const t = await this.getRunningExtension(e.local);
        if (t && !(t.activationEvents && t.activationEvents.some(n => n.startsWith("onLanguage")))) {
          const n = await this.getThemeAction(e);
          if (n) {
            n.extension = e;
            try {
              return n.run({
                showCurrentTheme: !0,
                ignoreFocusLost: !0
              });
            } finally {
              n.dispose();
            }
          }
        }
      }
    }
    async getThemeAction(e) {
      if ((await this.workbenchThemeService.getColorThemes()).some(r => mFe(r, e))) return this.instantiationService.createInstance(iK);
      if ((await this.workbenchThemeService.getFileIconThemes()).some(r => mFe(r, e))) return this.instantiationService.createInstance(rK);
      if ((await this.workbenchThemeService.getProductIconThemes()).some(r => mFe(r, e))) return this.instantiationService.createInstance(sK);
    }
    async install(e) {
      try {
        return await this.extensionsWorkbenchService.install(e, this.options);
      } catch (t) {
        await this.instantiationService.createInstance(Qnn, e, this.options, e.latestVersion, 2, t).run();
        return;
      }
    }
    async getRunningExtension(e) {
      const t = await this.runtimeExtensionService.getExtension(e.identifier.id);
      return t || (this.runtimeExtensionService.canAddExtension(kit(e)) ? new Promise((n, i) => {
        const r = this.runtimeExtensionService.onDidChangeExtensions(async () => {
          const s = await this.runtimeExtensionService.getExtension(e.identifier.id);
          s && (r.dispose(), n(s));
        });
      }) : null);
    }
    updateLabel() {
      this.label = this.getLabel();
    }
    getLabel(e) {
      return this.extension?.isWorkspaceScoped && this.extension.resourceExtension && this.contextService.isInsideWorkspace(this.extension.resourceExtension.location) ? k(6423, null) : this.options.installPreReleaseVersion && this.extension?.hasPreReleaseVersion ? k(e ? 6424 : 6425, null) : this.extension?.hasPreReleaseVersion ? k(e ? 6426 : 6427, null) : k(6428, null);
    }
  };
$Q.CLASS = `${$Q.LABEL_ACTION_CLASS} prominent install`, $Q.HIDE = `${$Q.CLASS} hide`, $Q = re([C(1, mh), C(2, wt), C(3, Ua), C(4, OF), C(5, pc), C(6, Mc), C(7, sg), C(8, ei), C(9, c4), C(10, aSe)], $Q);
var ZTr = class extends Jnn {
  set manifest(e) {
    this.extensionActions.forEach(t => t.manifest = e), this.update();
  }
  constructor(e, t) {
    super("extensions.installActions", $Q.CLASS, [[e.createInstance($Q, {
      installPreReleaseVersion: t.preferPreReleases
    }), e.createInstance($Q, {
      installPreReleaseVersion: !t.preferPreReleases
    })]]);
  }
  getLabel(e) {
    return e.getLabel(!0);
  }
};
ZTr = re([C(0, wt), C(1, mh)], ZTr);
var qka = class LLr extends F_ {
  constructor() {
    super("extension.installing", LLr.LABEL, LLr.CLASS, !1);
  }
  update() {
    this.class = `${LLr.CLASS}${this.extension && this.extension.state === 0 ? "" : " hide"}`;
  }
};
qka.LABEL = k(6429, null), qka.CLASS = `${F_.LABEL_ACTION_CLASS} install installing`;
var OEm = qka,
  iie = class extends F_ {
    constructor(e, t, n, i, r, s) {
      super(e, iie.INSTALL_LABEL, iie.Class, !1), this.server = t, this.canInstallAnyWhere = n, this.extensionsWorkbenchService = i, this.extensionManagementServerService = r, this.extensionManifestPropertiesService = s, this.updateWhenCounterExtensionChanges = !0, this.update();
    }
    update() {
      if (this.enabled = !1, this.class = iie.Class, this.canInstall()) {
        const e = this.extensionsWorkbenchService.installed.filter(t => Ao(t.identifier, this.extension.identifier) && t.server === this.server)[0];
        e ? e.state === 0 && !e.local && (this.enabled = !0, this.label = iie.INSTALLING_LABEL, this.class = iie.InstallingClass) : (this.enabled = !0, this.label = this.getInstallLabel());
      }
    }
    canInstall() {
      return !this.extension || !this.server || !this.extension.local || this.extension.state !== 1 || this.extension.type !== 1 || this.extension.enablementState === 2 || this.extension.enablementState === 0 || this.extension.enablementState === 5 ? !1 : !!(oLe(this.extension.local.manifest) || this.server === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnUI(this.extension.local.manifest) || this.server === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(this.extension.local.manifest) || this.server === this.extensionManagementServerService.webExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWeb(this.extension.local.manifest) || this.canInstallAnyWhere && (this.server === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnUI(this.extension.local.manifest) || this.server === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWorkspace(this.extension.local.manifest)));
    }
    async run() {
      if (this.extension?.local && this.extension?.server && this.server) return this.extensionsWorkbenchService.open(this.extension), Gy(k(6432, null, this.extension.displayName)), this.extensionsWorkbenchService.installInServer(this.extension, this.server);
    }
  };
iie.INSTALL_LABEL = k(6430, null), iie.INSTALLING_LABEL = k(6431, null), iie.Class = `${F_.LABEL_ACTION_CLASS} prominent install-other-server`, iie.InstallingClass = `${F_.LABEL_ACTION_CLASS} install-other-server installing`, iie = re([C(3, mh), C(4, qM), C(5, N4)], iie);
var OYn = class extends iie {
  constructor(e, t, n, i) {
    super("extensions.remoteinstall", n.remoteExtensionManagementServer, e, t, n, i);
  }
  getInstallLabel() {
    return this.extensionManagementServerService.remoteExtensionManagementServer ? k(6433, null, this.extensionManagementServerService.remoteExtensionManagementServer.label) : iie.INSTALL_LABEL;
  }
};
OYn = re([C(1, mh), C(2, qM), C(3, N4)], OYn);
var QTr = class extends iie {
  constructor(e, t, n) {
    super("extensions.localinstall", t.localExtensionManagementServer, !1, e, t, n);
  }
  getInstallLabel() {
    return k(6434, null);
  }
};
QTr = re([C(0, mh), C(1, qM), C(2, N4)], QTr);
var JTr = class extends iie {
  constructor(e, t, n) {
    super("extensions.webInstall", t.webExtensionManagementServer, !1, e, t, n);
  }
  getInstallLabel() {
    return k(6435, null);
  }
};
JTr = re([C(0, mh), C(1, qM), C(2, N4)], JTr);
var HQ = class extends F_ {
  constructor(e, t) {
    super("extensions.uninstall", HQ.UninstallLabel, HQ.UninstallClass, !1), this.extensionsWorkbenchService = e, this.dialogService = t, this.update();
  }
  update() {
    if (!this.extension) {
      this.enabled = !1;
      return;
    }
    const e = this.extension.state;
    if (e === 2) {
      this.label = HQ.UninstallingLabel, this.class = HQ.UnInstallingClass, this.enabled = !1;
      return;
    }
    if (this.label = HQ.UninstallLabel, this.class = HQ.UninstallClass, this.tooltip = HQ.UninstallLabel, e !== 1) {
      this.enabled = !1;
      return;
    }
    if (this.extension.isBuiltin) {
      this.enabled = !1;
      return;
    }
    this.enabled = !0;
  }
  async run() {
    if (this.extension) {
      Gy(k(6438, null, this.extension.displayName));
      try {
        await this.extensionsWorkbenchService.uninstall(this.extension), Gy(k(6439, null, this.extension.displayName));
      } catch (e) {
        Ia(e) || this.dialogService.error(Wm(e));
      }
    }
  }
};
HQ.UninstallLabel = k(6436, null), HQ.UninstallingLabel = k(6437, null), HQ.UninstallClass = `${F_.LABEL_ACTION_CLASS} uninstall`, HQ.UnInstallingClass = `${F_.LABEL_ACTION_CLASS} uninstall uninstalling`, HQ = re([C(0, mh), C(1, Mc)], HQ);
var XSe = class extends F_ {
  constructor(e, t, n, i, r) {
    super("extensions.update", k(6440, null), XSe.DisabledClass, !1), this.verbose = e, this.extensionsWorkbenchService = t, this.dialogService = n, this.openerService = i, this.instantiationService = r, this.updateThrottler = new LW(), this.update();
  }
  update() {
    this.updateThrottler.queue(() => this.computeAndUpdateEnablement()), this.extension && (this.label = this.verbose ? k(6441, null, this.extension.latestVersion) : k(6442, null));
  }
  async computeAndUpdateEnablement() {
    if (this.enabled = !1, this.class = XSe.DisabledClass, !this.extension || this.extension.deprecationInfo) return;
    const e = await this.extensionsWorkbenchService.canInstall(this.extension),
      t = this.extension.state === 1;
    this.enabled = e === !0 && t && this.extension.outdated, this.class = this.enabled ? XSe.EnabledClass : XSe.DisabledClass;
  }
  async run() {
    if (!this.extension) return;
    const e = await this.extensionsWorkbenchService.shouldRequireConsentToUpdate(this.extension);
    if (e) {
      const {
        result: t
      } = await this.dialogService.prompt({
        type: "warning",
        title: k(6443, null, this.extension.displayName),
        message: k(6444, null, e),
        buttons: [{
          label: k(6445, null),
          run: () => "update"
        }, {
          label: k(6446, null),
          run: () => "review"
        }, {
          label: k(6447, null),
          run: () => "cancel"
        }]
      });
      if (t === "cancel") return;
      if (t === "review") return this.extension.hasChangelog() ? this.extensionsWorkbenchService.open(this.extension, {
        tab: "changelog"
      }) : this.extension.repository ? this.openerService.open(this.extension.repository) : this.extensionsWorkbenchService.open(this.extension);
    }
    return Gy(k(6448, null, this.extension.displayName, this.extension.latestVersion)), this.install(this.extension);
  }
  async install(e) {
    const t = e.local?.preRelease ? {
      installPreReleaseVersion: !0
    } : void 0;
    try {
      await this.extensionsWorkbenchService.install(e, t), Gy(k(6449, null, e.displayName, e.latestVersion));
    } catch (n) {
      this.instantiationService.createInstance(Qnn, e, t, e.latestVersion, 3, n).run();
    }
  }
};
XSe.EnabledClass = `${XSe.LABEL_ACTION_CLASS} prominent update`, XSe.DisabledClass = `${XSe.EnabledClass} disabled`, XSe = re([C(1, mh), C(2, Mc), C(3, zs), C(4, wt)], XSe);
var Ej = class extends F_ {
  constructor(e, t, n, i) {
    super(Ej.ID, Ej.LABEL.value, Ej.DisabledClass), this.extensionsWorkbenchService = e, this.extensionEnablementService = t, this.allowedExtensionsService = n, this._register(i.onDidChangeConfiguration(r => {
      r.affectsConfiguration(kIe) && this.update();
    })), this._register(n.onDidChangeAllowedExtensionsConfigValue(r => this.update())), this.update();
  }
  update() {
    if (this.enabled = !1, this.class = Ej.DisabledClass, !this.extension || this.extension.isBuiltin || this.extension.deprecationInfo?.disallowInstall) return;
    const e = this.extension.local ?? this.extension.gallery;
    e && this.allowedExtensionsService.isAllowed(e) !== !0 || this.extensionsWorkbenchService.getAutoUpdateValue() === "onlyEnabledExtensions" && !this.extensionEnablementService.isEnabledEnablementState(this.extension.enablementState) || (this.enabled = !0, this.class = Ej.EnabledClass, this.checked = this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension));
  }
  async run() {
    if (!this.extension) return;
    const e = !this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension);
    await this.extensionsWorkbenchService.updateAutoUpdateEnablementFor(this.extension, e), Gy(e ? k(6450, null, this.extension.displayName) : k(6451, null, this.extension.displayName));
  }
};
Ej.ID = "workbench.extensions.action.toggleAutoUpdateForExtension", Ej.LABEL = De(6558, "Auto Update"), Ej.EnabledClass = `${F_.EXTENSION_ACTION_CLASS} auto-update`, Ej.DisabledClass = `${Ej.EnabledClass} hide`, Ej = re([C(0, mh), C(1, qk), C(2, c4), C(3, qt)], Ej);
var dFe = class extends F_ {
  constructor(e) {
    super(dFe.ID, dFe.LABEL), this.extensionsWorkbenchService = e;
  }
  update() {}
  async run() {
    if (!this.extension) return;
    Gy(k(6453, null, this.extension.publisherDisplayName));
    const e = !this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension.publisher);
    await this.extensionsWorkbenchService.updateAutoUpdateEnablementFor(this.extension.publisher, e), Gy(e ? k(6454, null, this.extension.displayName) : k(6455, null, this.extension.displayName));
  }
};
dFe.ID = "workbench.extensions.action.toggleAutoUpdatesForPublisher", dFe.LABEL = k(6452, null), dFe = re([C(0, mh)], dFe);
var hFe = class extends F_ {
  constructor(e, t) {
    super("extensionsAction.migrateDeprecatedExtension", k(6456, null), hFe.DisabledClass, !1), this.small = e, this.extensionsWorkbenchService = t, this.update();
  }
  update() {
    if (this.enabled = !1, this.class = hFe.DisabledClass, !this.extension?.local || this.extension.state !== 1 || !this.extension.deprecationInfo?.extension) return;
    const e = this.extension.deprecationInfo.extension.id;
    this.extensionsWorkbenchService.local.some(t => Ao(t.identifier, {
      id: e
    })) || (this.enabled = !0, this.class = hFe.EnabledClass, this.tooltip = k(6457, null, this.extension.deprecationInfo.extension.displayName), this.label = this.small ? k(6458, null) : this.tooltip);
  }
  async run() {
    if (!this.extension?.deprecationInfo?.extension) return;
    const e = this.extension.local;
    await this.extensionsWorkbenchService.uninstall(this.extension);
    const [t] = await this.extensionsWorkbenchService.getExtensions([{
      id: this.extension.deprecationInfo.extension.id,
      preRelease: this.extension.deprecationInfo?.extension?.preRelease
    }], ur.None);
    await this.extensionsWorkbenchService.install(t, {
      isMachineScoped: e?.isMachineScoped
    });
  }
};
hFe.EnabledClass = `${F_.LABEL_ACTION_CLASS} migrate`, hFe.DisabledClass = `${hFe.EnabledClass} disabled`, hFe = re([C(1, mh)], hFe);
var ein = class extends F_ {
  constructor(e, t, n, i, r) {
    super(e, t, n, i), this.instantiationService = r, this._actionViewItem = null;
  }
  createActionViewItem(e) {
    return this._actionViewItem = this.instantiationService.createInstance(zka, this, e), this._actionViewItem;
  }
  run(e) {
    return this._actionViewItem?.showMenu(e), Promise.resolve();
  }
};
ein = re([C(4, wt)], ein);
var zka = class extends TM {
  constructor(e, t, n) {
    super(null, e, {
      ...t,
      icon: !0,
      label: !0
    }), this.contextMenuService = n;
  }
  showMenu(e) {
    if (this.element) {
      const t = this.getActions(e),
        n = Nk(this.element),
        i = {
          x: n.left,
          y: n.top + n.height + 10
        };
      this.contextMenuService.showContextMenu({
        getAnchor: () => i,
        getActions: () => t,
        actionRunner: this.actionRunner,
        onHide: () => Jes(t)
      });
    }
  }
  getActions(e) {
    let t = [];
    for (const n of e) t = [...t, ...n, new Jc()];
    return t.length ? t.slice(0, t.length - 1) : t;
  }
};
zka = re([C(2, Jo)], zka);
async function FEm(e, t, n) {
  return n.invokeFunction(async i => {
    const r = i.get(mh),
      s = i.get(qk),
      o = i.get(hu),
      a = i.get(bGe),
      c = i.get(zOe),
      l = i.get(OF),
      u = i.get(Eot),
      h = i.get(c4),
      p = [];
    if (e) {
      switch (p.push(["extension", e.identifier.id]), p.push(["isBuiltinExtension", e.isBuiltin]), p.push(["isDefaultApplicationScopedExtension", e.local && BHi(e.local.manifest)]), p.push(["isApplicationScopedExtension", e.local && e.local.isApplicationScoped]), p.push(["isWorkspaceScopedExtension", e.isWorkspaceScoped]), p.push(["isGalleryExtension", !!e.identifier.uuid]), e.local && p.push(["extensionSource", e.local.source]), p.push(["extensionHasConfiguration", e.local && !!e.local.manifest.contributes && !!e.local.manifest.contributes.configuration]), p.push(["extensionHasKeybindings", e.local && !!e.local.manifest.contributes && !!e.local.manifest.contributes.keybindings]), p.push(["extensionHasCommands", e.local && !!e.local.manifest.contributes && !!e.local.manifest.contributes?.commands]), p.push(["isExtensionRecommended", !!a.getAllRecommendationsWithReason()[e.identifier.id.toLowerCase()]]), p.push(["isExtensionWorkspaceRecommended", a.getAllRecommendationsWithReason()[e.identifier.id.toLowerCase()]?.reasonId === 0]), p.push(["isUserIgnoredRecommendation", c.globalIgnoredRecommendations.some(w => w === e.identifier.id.toLowerCase())]), p.push(["isExtensionPinned", e.pinned]), p.push(["isExtensionEnabled", s.isEnabledEnablementState(e.enablementState)]), e.state) {
        case 0:
          p.push(["extensionStatus", "installing"]);
          break;
        case 1:
          p.push(["extensionStatus", "installed"]);
          break;
        case 2:
          p.push(["extensionStatus", "uninstalling"]);
          break;
        case 3:
          p.push(["extensionStatus", "uninstalled"]);
          break;
      }
      p.push(["installedExtensionIsPreReleaseVersion", !!e.local?.isPreReleaseVersion]), p.push(["installedExtensionIsOptedToPreRelease", !!e.local?.preRelease]), p.push(["galleryExtensionIsPreReleaseVersion", !!e.gallery?.properties.isPreReleaseVersion]), p.push(["galleryExtensionHasPreReleaseVersion", e.gallery?.hasPreReleaseVersion]), p.push(["extensionHasPreReleaseVersion", e.hasPreReleaseVersion]), p.push(["extensionHasReleaseVersion", e.hasReleaseVersion]), p.push(["extensionDisallowInstall", e.isMalicious || e.deprecationInfo?.disallowInstall]), p.push(["isExtensionAllowed", h.isAllowed({
        id: e.identifier.id,
        publisherDisplayName: e.publisherDisplayName
      }) === !0]), p.push(["isPreReleaseExtensionAllowed", h.isAllowed({
        id: e.identifier.id,
        publisherDisplayName: e.publisherDisplayName,
        prerelease: !0
      }) === !0]), p.push(["extensionIsUnsigned", e.gallery && !e.gallery.isSigned]);
      const [f, v, b, y] = await Promise.all([l.getColorThemes(), l.getFileIconThemes(), l.getProductIconThemes(), u.extensionUsesAuth(e.identifier.id.toLowerCase())]);
      p.push(["extensionHasColorThemes", f.some(w => mFe(w, e))]), p.push(["extensionHasFileIconThemes", v.some(w => mFe(w, e))]), p.push(["extensionHasProductIconThemes", b.some(w => mFe(w, e))]), p.push(["extensionHasAccountPreferences", y]), p.push(["canSetLanguage", r.canSetLanguage(e)]), p.push(["isActiveLanguagePackExtension", e.gallery && nw === QQt(e.gallery)]);
    }
    return o.getMenuActions(Le.ExtensionContext, t.createOverlay(p), {
      shouldForwardArgs: !0
    });
  });
}
function FYn(e, t) {
  const n = [];
  for (const [, i] of e) n.push(i.map(r => r instanceof oN ? r : t.createInstance(Kka, r)));
  return n;
}
async function BEm(e, t, n) {
  const i = await FEm(e, t, n);
  return FYn(i, n);
}
var ZSe = class extends ein {
  constructor(e, t, n) {
    super(ZSe.ID, "", "", !0, e), this.extensionService = t, this.contextKeyService = n, this.tooltip = k(6459, null), this.update();
  }
  async getActionGroups() {
    const e = [],
      t = await FEm(this.extension, this.contextKeyService, this.instantiationService),
      n = [],
      i = [],
      r = [],
      s = [];
    for (const [o, a] of t) o === sJt ? i.push(...FYn([[o, a]], this.instantiationService)[0]) : o === GZo ? r.push(...FYn([[o, a]], this.instantiationService)[0]) : o === Gvr ? n.push(...FYn([[o, a]], this.instantiationService)[0]) : s.push(...FYn([[o, a]], this.instantiationService));
    return n.length && e.push(n), e.push([this.instantiationService.createInstance(dct), this.instantiationService.createInstance(uct)]), e.push([this.instantiationService.createInstance(pct), this.instantiationService.createInstance(hct)]), r.length && e.push(r), e.push([...(i.length ? i : []), this.instantiationService.createInstance(Cme, this.extension, !1), this.instantiationService.createInstance(HQ)]), s.forEach(o => e.push(o)), e.forEach(o => o.forEach(a => {
      a instanceof F_ && (a.extension = this.extension);
    })), e;
  }
  async run() {
    return await this.extensionService.whenInstalledExtensionsRegistered(), super.run(await this.getActionGroups());
  }
  update() {
    if (this.class = ZSe.HideManageExtensionClass, this.enabled = !1, this.extension) {
      const e = this.extension.state;
      this.enabled = e === 1, this.class = this.enabled || e === 2 ? ZSe.Class : ZSe.HideManageExtensionClass;
    }
  }
};
ZSe.ID = "extensions.manage", ZSe.Class = `${F_.ICON_ACTION_CLASS} manage ` + Ft.asClassName(AEm), ZSe.HideManageExtensionClass = `${ZSe.Class} hide`, ZSe = re([C(0, wt), C(1, Ua), C(2, Tn)], ZSe);
var $ek = class extends ein {
    constructor(e, t) {
      super("extensionEditor.manageExtension", "", `${F_.ICON_ACTION_CLASS} manage ${Ft.asClassName(AEm)}`, !0, t), this.contextKeyService = e, this.tooltip = k(6460, null);
    }
    update() {}
    async run() {
      const e = [];
      return (await BEm(this.extension, this.contextKeyService, this.instantiationService)).forEach(t => e.push(t)), e.forEach(t => t.forEach(n => {
        n instanceof F_ && (n.extension = this.extension);
      })), super.run(e);
    }
  },
  Kka = class extends F_ {
    constructor(e, t) {
      super(e.id, e.label), this.action = e, this.extensionsWorkbenchService = t;
    }
    get enabled() {
      return this.action.enabled;
    }
    set enabled(e) {
      this.action.enabled = e;
    }
    update() {
      this.extension && (this.action.id === T9b ? this.checked = !this.extensionsWorkbenchService.isExtensionIgnoredToSync(this.extension) : this.action.id === Ej.ID ? this.checked = this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension) : this.action.id === dFe.ID ? this.checked = this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension.publisher) : this.checked = this.action.checked);
    }
    async run() {
      if (this.extension) {
        const e = this.extension.local ? Joe(this.extension.local.manifest.publisher, this.extension.local.manifest.name) : this.extension.gallery ? Joe(this.extension.gallery.publisher, this.extension.gallery.name) : this.extension.identifier.id,
          t = {
            id: this.extension.identifier.id,
            version: this.extension.version,
            location: this.extension.local?.location,
            galleryLink: this.extension.url
          };
        await this.action.run(e, t);
      }
    }
  };
Kka = re([C(1, mh)], Kka);