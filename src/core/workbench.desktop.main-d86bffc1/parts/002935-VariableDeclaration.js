var hxe = class extends F_ {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super("extensions.status", "", `${hxe.CLASS} hide`, !1), this.extensionManagementServerService = e, this.labelService = t, this.commandService = n, this.workspaceTrustEnablementService = i, this.workspaceTrustService = r, this.extensionsWorkbenchService = s, this.extensionService = o, this.extensionManifestPropertiesService = a, this.contextService = c, this.productService = l, this.allowedExtensionsService = u, this.workbenchExtensionEnablementService = h, this.extensionFeaturesManagementService = p, this.extensionGalleryManifestService = g, this.updateWhenCounterExtensionChanges = !0, this._status = [], this._onDidChangeStatus = this._register(new be()), this.onDidChangeStatus = this._onDidChangeStatus.event, this.updateThrottler = new LW(), this._register(this.labelService.onDidChangeFormatters(() => this.update(), this)), this._register(this.extensionService.onDidChangeExtensions(() => this.update())), this._register(this.extensionFeaturesManagementService.onDidChangeAccessData(() => this.update())), this._register(u.onDidChangeAllowedExtensionsConfigValue(() => this.update())), this.update();
  }
  get status() {
    return this._status;
  }
  update() {
    this.updateThrottler.queue(() => this.computeAndUpdateStatus());
  }
  async computeAndUpdateStatus() {
    if (this.updateStatus(void 0, !0), this.enabled = !1, !this.extension) return;
    if (this.extension.isMalicious) {
      this.updateStatus({
        icon: zN,
        message: new Lc(k(6499, null))
      }, !0);
      return;
    }
    if (this.extension.state === 3 && this.extension.gallery && !this.extension.gallery.isSigned && (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned) {
      this.updateStatus({
        icon: zN,
        message: new Lc(k(6500, null))
      }, !0);
      return;
    }
    if (this.extension.deprecationInfo) {
      if (this.extension.deprecationInfo.extension) {
        const r = `[${this.extension.deprecationInfo.extension.displayName}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.deprecationInfo.extension.id]))}`)})`;
        this.updateStatus({
          icon: zN,
          message: new Lc(k(6501, null, r))
        }, !0);
      } else if (this.extension.deprecationInfo.settings) {
        const r = `[${k(6502, null)}](${Ae.parse(`command:workbench.action.openSettings?${encodeURIComponent(JSON.stringify([this.extension.deprecationInfo.settings.map(s => `@id:${s}`).join(" ")]))}`)})`;
        this.updateStatus({
          icon: zN,
          message: new Lc(k(6503, null, r))
        }, !0);
      } else {
        const r = new Lc(k(6504, null));
        this.extension.deprecationInfo.additionalInfo && r.appendMarkdown(` ${this.extension.deprecationInfo.additionalInfo}`), this.updateStatus({
          icon: zN,
          message: r
        }, !0);
      }
      return;
    }
    if (this.extensionsWorkbenchService.canSetLanguage(this.extension)) return;
    if (this.extension.outdated && this.extensionsWorkbenchService.isAutoUpdateEnabledFor(this.extension)) {
      const r = await this.extensionsWorkbenchService.shouldRequireConsentToUpdate(this.extension);
      if (r) {
        const s = new Lc();
        s.appendMarkdown(`${r} `), s.appendMarkdown(k(6505, null, this.extension.hasChangelog() ? Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "changelog"]))}`).toString() : this.extension.repository ? this.extension.repository : Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id]))}`).toString())), this.updateStatus({
          icon: zN,
          message: s
        }, !0);
      }
    }
    if (this.extension.gallery && this.extension.state === 3 && !(await this.extensionsWorkbenchService.canInstall(this.extension))) {
      if (this.extensionManagementServerService.localExtensionManagementServer || this.extensionManagementServerService.remoteExtensionManagementServer) {
        const r = await (this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getTargetPlatform() : this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getTargetPlatform()),
          s = new Lc(`${k(6506, null, this.extension.displayName || this.extension.identifier.id, this.productService.nameLong, AZi(r))} [${k(6507, null)}](https://aka.ms/vscode-platform-specific-extensions)`);
        this.updateStatus({
          icon: zN,
          message: s
        }, !0);
        return;
      }
      if (this.extensionManagementServerService.webExtensionManagementServer) {
        const r = k(6508, null, this.productService.nameLong),
          s = new Lc(`${k(6509, null, this.extension.displayName || this.extension.identifier.id, r)} [${k(6510, null)}](https://aka.ms/vscode-web-extensions-guide)`);
        this.updateStatus({
          icon: zN,
          message: s
        }, !0);
        return;
      }
    }
    if (this.extension.gallery && this.extension.state === 3) {
      const r = await this.extensionsWorkbenchService.canInstall(this.extension);
      if (r !== !0) {
        this.updateStatus({
          icon: zN,
          message: r
        }, !0);
        return;
      }
    }
    if (!this.extension.local || !this.extension.server || this.extension.state !== 1) return;
    if (this.extension.enablementState === 7) {
      const r = this.allowedExtensionsService.isAllowed(this.extension.local);
      if (r !== !0) {
        this.updateStatus({
          icon: zN,
          message: new Lc(k(6511, null, r.value))
        }, !0);
        return;
      }
    }
    if (this.extension.enablementState === 2) {
      this.updateStatus({
        message: new Lc(k(6512, null))
      }, !0);
      return;
    }
    if (this.extension.enablementState === 3) {
      this.updateStatus({
        message: new Lc(k(6513, null))
      }, !0);
      return;
    }
    if (this.extension.enablementState === 5) {
      const r = xLn(this.extension.local.manifest.capabilities?.virtualWorkspaces);
      this.updateStatus({
        icon: UQ,
        message: new Lc(r ? fSn(r) : k(6514, null))
      }, !0);
      return;
    }
    if (GVt(this.contextService.getWorkspace())) {
      const r = this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(this.extension.local.manifest),
        s = xLn(this.extension.local.manifest.capabilities?.virtualWorkspaces);
      if (r === "limited" || s) {
        this.updateStatus({
          icon: zN,
          message: new Lc(s ? fSn(s) : k(6515, null))
        }, !0);
        return;
      }
    }
    if (!this.workspaceTrustService.isWorkspaceTrusted() && (this.extension.enablementState === 0 || this.extension.enablementState === 8 && this.workbenchExtensionEnablementService.getDependenciesEnablementStates(this.extension.local).every(([, r]) => this.workbenchExtensionEnablementService.isEnabledEnablementState(r) || r === 0))) {
      this.enabled = !0;
      const r = xLn(this.extension.local.manifest.capabilities?.untrustedWorkspaces);
      this.updateStatus({
        icon: zRt,
        message: new Lc(r ? fSn(r) : k(6516, null))
      }, !0);
      return;
    }
    if (this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() && !this.workspaceTrustService.isWorkspaceTrusted()) {
      const r = this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(this.extension.local.manifest),
        s = xLn(this.extension.local.manifest.capabilities?.untrustedWorkspaces);
      if (r === "limited" || s) {
        this.enabled = !0, this.updateStatus({
          icon: zRt,
          message: new Lc(s ? fSn(s) : k(6517, null))
        }, !0);
        return;
      }
    }
    if (this.extension.enablementState === 1 && !this.extensionsWorkbenchService.installed.some(r => Ao(r.identifier, this.extension.identifier) && r.server !== this.extension.server)) {
      let r;
      this.extensionManagementServerService.localExtensionManagementServer === this.extension.server ? this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(this.extension.local.manifest) && this.extensionManagementServerService.remoteExtensionManagementServer && (r = new Lc(`${k(6518, null, this.extensionManagementServerService.remoteExtensionManagementServer.label)} [${k(6519, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`)) : this.extensionManagementServerService.remoteExtensionManagementServer === this.extension.server ? this.extensionManifestPropertiesService.prefersExecuteOnUI(this.extension.local.manifest) && (this.extensionManagementServerService.localExtensionManagementServer ? r = new Lc(`${k(6520, null, this.extensionManagementServerService.remoteExtensionManagementServer.label)} [${k(6521, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`) : Fl && (r = new Lc(`${k(6522, null, this.productService.nameLong)} [${k(6523, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`))) : this.extensionManagementServerService.webExtensionManagementServer === this.extension.server && (r = new Lc(`${k(6524, null, this.productService.nameLong)} [${k(6525, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`)), r && this.updateStatus({
        icon: zN,
        message: r
      }, !0);
      return;
    }
    const e = new Bu(this.extension.identifier.id),
      t = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeatures();
    for (const r of t) {
      const s = this.extensionFeaturesManagementService.getAccessData(e, r.id)?.current?.status,
        o = `[${k(6526, null)}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "features", !1, r.id]))}`)})`;
      if (s?.severity === _i.Error) {
        this.updateStatus({
          icon: YSe,
          message: new Lc().appendText(s.message).appendMarkdown(` ${o}`)
        }, !0);
        return;
      }
      if (s?.severity === _i.Warning) {
        this.updateStatus({
          icon: zN,
          message: new Lc().appendText(s.message).appendMarkdown(` ${o}`)
        }, !0);
        return;
      }
    }
    if (this.extensionManagementServerService.remoteExtensionManagementServer) {
      if (oLe(this.extension.local.manifest)) {
        if (!this.extensionsWorkbenchService.installed.some(o => Ao(o.identifier, this.extension.identifier) && o.server !== this.extension.server)) {
          const o = this.extension.server === this.extensionManagementServerService.localExtensionManagementServer ? new Lc(k(6527, null, this.extensionManagementServerService.remoteExtensionManagementServer.label)) : new Lc(k(6528, null));
          this.updateStatus({
            icon: UQ,
            message: o
          }, !0);
        }
        return;
      }
      const r = this.extensionService.extensions.filter(o => Ao({
          id: o.identifier.value,
          uuid: o.uuid
        }, this.extension.identifier))[0],
        s = r ? this.extensionManagementServerService.getExtensionManagementServer(DNe(r)) : null;
      if (this.extension.server === this.extensionManagementServerService.localExtensionManagementServer && s === this.extensionManagementServerService.remoteExtensionManagementServer) {
        this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(this.extension.local.manifest) && this.updateStatus({
          icon: UQ,
          message: new Lc(`${k(6529, null)} [${k(6530, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`)
        }, !0);
        return;
      }
      if (this.extension.server === this.extensionManagementServerService.remoteExtensionManagementServer && s === this.extensionManagementServerService.localExtensionManagementServer) {
        this.extensionManifestPropertiesService.prefersExecuteOnUI(this.extension.local.manifest) && this.updateStatus({
          icon: UQ,
          message: new Lc(`${k(6531, null)} [${k(6532, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`)
        }, !0);
        return;
      }
      if (this.extension.server === this.extensionManagementServerService.remoteExtensionManagementServer && s === this.extensionManagementServerService.webExtensionManagementServer) {
        this.extensionManifestPropertiesService.canExecuteOnWeb(this.extension.local.manifest) && this.updateStatus({
          icon: UQ,
          message: new Lc(`${k(6533, null)} [${k(6534, null)}](https://code.visualstudio.com/api/advanced-topics/remote-extensions#architecture-and-extension-kinds)`)
        }, !0);
        return;
      }
    }
    if (this.extension.enablementState === 8) {
      this.updateStatus({
        icon: zN,
        message: new Lc(k(6535, null)).appendMarkdown(`&nbsp;[${k(6536, null)}](${Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([this.extension.identifier.id, "dependencies"]))}`)})`)
      }, !0);
      return;
    }
    if (!this.extension.local.isValid) {
      const r = this.extension.local.validations.filter(([s]) => s === _i.Error).map(([, s]) => s);
      this.updateStatus({
        icon: zN,
        message: new Lc(r.join(" ").trim())
      }, !0);
      return;
    }
    const n = this.workbenchExtensionEnablementService.isEnabled(this.extension.local),
      i = this.extensionService.extensions.some(r => Ao({
        id: r.identifier.value,
        uuid: r.uuid
      }, this.extension.identifier));
    if (!this.extension.isWorkspaceScoped && n && i) {
      if (this.extension.enablementState === 12) {
        this.updateStatus({
          message: new Lc(k(6537, null))
        }, !0);
        return;
      }
      if (this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer && this.extension.server === this.extensionManagementServerService.remoteExtensionManagementServer) {
        this.updateStatus({
          message: new Lc(k(6538, null, this.extension.server.label))
        }, !0);
        return;
      }
      if (this.extension.enablementState === 11) return;
    }
    if (!n && !i) {
      if (this.extension.enablementState === 9) {
        this.updateStatus({
          message: new Lc(k(6539, null))
        }, !0);
        return;
      }
      if (this.extension.enablementState === 10) {
        this.updateStatus({
          message: new Lc(k(6540, null))
        }, !0);
        return;
      }
    }
  }
  updateStatus(e, t) {
    if (e) {
      if (this._status.some(n => n.message.value === e.message.value && n.icon?.id === e.icon?.id)) return;
    } else {
      if (this._status.length === 0) return;
      this._status = [];
    }
    e && (this._status.push(e), this._status.sort((n, i) => i.icon === zRt ? -1 : n.icon === zRt ? 1 : i.icon === YSe ? -1 : n.icon === YSe ? 1 : i.icon === zN ? -1 : n.icon === zN ? 1 : i.icon === UQ ? -1 : n.icon === UQ ? 1 : 0)), t && (e?.icon === YSe ? this.class = `${hxe.CLASS} extension-status-error ${Ft.asClassName(YSe)}` : e?.icon === zN ? this.class = `${hxe.CLASS} extension-status-warning ${Ft.asClassName(zN)}` : e?.icon === UQ ? this.class = `${hxe.CLASS} extension-status-info ${Ft.asClassName(UQ)}` : e?.icon === zRt ? this.class = `${hxe.CLASS} ${Ft.asClassName(zRt)}` : this.class = `${hxe.CLASS} hide`), this._onDidChangeStatus.fire();
  }
  async run() {
    if (this._status[0]?.icon === zRt) return this.commandService.executeCommand("workbench.trust.manage");
  }
};
hxe.CLASS = `${F_.ICON_ACTION_CLASS} extension-status`, hxe = re([C(0, qM), C(1, pc), C(2, Wn), C(3, wit), C(4, oE), C(5, mh), C(6, Ua), C(7, N4), C(8, ei), C(9, Ko), C(10, c4), C(11, qk), C(12, _Ie), C(13, aSe)], hxe);
var pxe = class extends dr {
  constructor(e = pxe.ID, t = pxe.LABEL, n, i, r, s) {
    super(e, t), this.extensionsWorkbenchService = n, this.quickInputService = i, this.instantiationService = r, this.extensionEnablementService = s;
  }
  get enabled() {
    return this.extensionsWorkbenchService.local.some(e => this.isEnabled(e));
  }
  async run() {
    const e = await this.quickInputService.pick(this.getExtensionEntries(), {
      placeHolder: k(6542, null),
      matchOnDetail: !0
    });
    if (e && e.extension) {
      const t = this.instantiationService.createInstance(Cme, e.extension, !0);
      try {
        await t.run();
      } finally {
        t.dispose();
      }
      await this.extensionsWorkbenchService.openSearch(e.extension.identifier.id);
    }
  }
  isEnabled(e) {
    const t = this.instantiationService.createInstance(Cme, e, !0);
    try {
      return t.enabled && !!e.local && this.extensionEnablementService.isEnabled(e.local);
    } finally {
      t.dispose();
    }
  }
  async getExtensionEntries() {
    const e = await this.extensionsWorkbenchService.queryLocal(),
      t = [];
    for (const n of e) this.isEnabled(n) && t.push({
      id: n.identifier.id,
      label: n.displayName || n.identifier.id,
      description: n.identifier.id,
      extension: n
    });
    return t.sort((n, i) => n.extension.displayName.localeCompare(i.extension.displayName));
  }
};
pxe.ID = "workbench.extensions.action.install.specificVersion", pxe.LABEL = k(6541, null), pxe = re([C(2, mh), C(3, Vs), C(4, wt), C(5, qk)], pxe);
var tEr = class extends dr {
  constructor(e, t, n, i, r) {
    super(e), this.extensionsWorkbenchService = t, this.quickInputService = n, this.notificationService = i, this.progressService = r, this.extensions = void 0, this.update(), this.extensionsWorkbenchService.queryLocal().then(() => this.updateExtensions()), this._register(this.extensionsWorkbenchService.onChange(() => {
      this.extensions && this.updateExtensions();
    }));
  }
  updateExtensions() {
    this.extensions = this.extensionsWorkbenchService.local, this.update();
  }
  update() {
    this.enabled = !!this.extensions && this.getExtensionsToInstall(this.extensions).length > 0, this.tooltip = this.label;
  }
  async run() {
    return this.selectAndInstallExtensions();
  }
  async queryExtensionsToInstall() {
    const e = await this.extensionsWorkbenchService.queryLocal();
    return this.getExtensionsToInstall(e);
  }
  async selectAndInstallExtensions() {
    const e = this.quickInputService.createQuickPick();
    e.busy = !0;
    const t = e.onDidAccept(() => {
      t.dispose(), e.hide(), e.dispose(), this.onDidAccept(e.selectedItems);
    });
    e.show();
    const n = await this.queryExtensionsToInstall();
    e.busy = !1, n.length ? (e.title = this.getQuickPickTitle(), e.placeholder = k(6543, null), e.canSelectMany = !0, n.sort((i, r) => i.displayName.localeCompare(r.displayName)), e.items = n.map(i => ({
      extension: i,
      label: i.displayName,
      description: i.version
    }))) : (e.hide(), e.dispose(), this.notificationService.notify({
      severity: _i.Info,
      message: k(6544, null)
    }));
  }
  async onDidAccept(e) {
    if (e.length) {
      const t = e.filter(n => !!n.extension).map(n => n.extension);
      t.length && (await this.progressService.withProgress({
        location: 15,
        title: k(6545, null)
      }, () => this.installExtensions(t)), this.notificationService.info(k(6546, null)));
    }
  }
};
tEr = re([C(1, mh), C(2, Vs), C(3, pi), C(4, Om)], tEr);
var Qka = class extends tEr {
  constructor(e, t, n, i, r, s, o, a, c) {
    super("workbench.extensions.actions.installLocalExtensionsInRemote", e, t, i, n), this.extensionManagementServerService = r, this.extensionGalleryService = s, this.instantiationService = o, this.fileService = a, this.logService = c;
  }
  get label() {
    return this.extensionManagementServerService && this.extensionManagementServerService.remoteExtensionManagementServer ? k(6547, null, this.extensionManagementServerService.remoteExtensionManagementServer.label) : "";
  }
  getQuickPickTitle() {
    return k(6548, null, this.extensionManagementServerService.remoteExtensionManagementServer.label);
  }
  getExtensionsToInstall(e) {
    return e.filter(t => {
      const n = this.instantiationService.createInstance(OYn, !0);
      return n.extension = t, n.enabled;
    });
  }
  async installExtensions(e) {
    const t = [],
      n = [],
      i = await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getTargetPlatform();
    await Lm.settled(e.map(async r => {
      if (this.extensionGalleryService.isEnabled()) {
        const o = (await this.extensionGalleryService.getExtensions([{
          ...r.identifier,
          preRelease: !!r.local?.preRelease
        }], {
          targetPlatform: i,
          compatible: !0
        }, ur.None))[0];
        if (o) {
          t.push(o);
          return;
        }
      }
      const s = await this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.zip(r.local);
      n.push(s);
    })), await Lm.settled(t.map(r => this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.installFromGallery(r)));
    try {
      await Lm.settled(n.map(r => this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.install(r)));
    } finally {
      try {
        await Promise.allSettled(n.map(r => this.fileService.del(r)));
      } catch (r) {
        this.logService.error(r);
      }
    }
  }
};
Qka = re([C(0, mh), C(1, Vs), C(2, Om), C(3, pi), C(4, qM), C(5, l0), C(6, wt), C(7, Mi), C(8, Gn)], Qka);
var Jka = class extends tEr {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, t, n, r, i), this.extensionManagementServerService = s, this.extensionGalleryService = o, this.fileService = a, this.logService = c;
  }
  get label() {
    return k(6549, null);
  }
  getQuickPickTitle() {
    return k(6550, null);
  }
  getExtensionsToInstall(e) {
    return e.filter(t => t.type === 1 && t.server !== this.extensionManagementServerService.localExtensionManagementServer && !this.extensionsWorkbenchService.installed.some(n => n.server === this.extensionManagementServerService.localExtensionManagementServer && Ao(n.identifier, t.identifier)));
  }
  async installExtensions(e) {
    const t = [],
      n = [],
      i = await this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getTargetPlatform();
    await Lm.settled(e.map(async r => {
      if (this.extensionGalleryService.isEnabled()) {
        const o = (await this.extensionGalleryService.getExtensions([{
          ...r.identifier,
          preRelease: !!r.local?.preRelease
        }], {
          targetPlatform: i,
          compatible: !0
        }, ur.None))[0];
        if (o) {
          t.push(o);
          return;
        }
      }
      const s = await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.zip(r.local);
      n.push(s);
    })), await Lm.settled(t.map(r => this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.installFromGallery(r)));
    try {
      await Lm.settled(n.map(r => this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.install(r)));
    } finally {
      try {
        await Promise.allSettled(n.map(r => this.fileService.del(r)));
      } catch (r) {
        this.logService.error(r);
      }
    }
  }
};
Jka = re([C(1, mh), C(2, Vs), C(3, Om), C(4, pi), C(5, qM), C(6, l0), C(7, Mi), C(8, Gn)], Jka), xi.registerCommand("workbench.extensions.action.showExtensionsForLanguage", function (e, t) {
  return e.get(mh).openSearch(`ext:${t.replace(/^\./, "")}`);
});
var Hek = "workbench.extensions.action.showExtensionsWithIds";
xi.registerCommand(Hek, function (e, t) {
  return e.get(mh).openSearch(t.map(i => `@id:${i}`).join(" "));
}), Nt("extensionButton.background", {
  dark: pee,
  light: pee,
  hcDark: null,
  hcLight: null
}, k(6551, null)), Nt("extensionButton.foreground", {
  dark: vue,
  light: vue,
  hcDark: null,
  hcLight: null
}, k(6552, null)), Nt("extensionButton.hoverBackground", {
  dark: rft,
  light: rft,
  hcDark: null,
  hcLight: null
}, k(6553, null)), Nt("extensionButton.separator", Jss, k(6554, null));
var Wek = Nt("extensionButton.prominentBackground", {
  dark: pee,
  light: pee,
  hcDark: null,
  hcLight: null
}, k(6555, null));
Nt("extensionButton.prominentForeground", {
  dark: vue,
  light: vue,
  hcDark: null,
  hcLight: null
}, k(6556, null)), Nt("extensionButton.prominentHoverBackground", {
  dark: rft,
  light: rft,
  hcDark: null,
  hcLight: null
}, k(6557, null)), yx((e, t) => {
  const n = e.getColor(sse);
  n && (t.addRule(`.extension-editor .header .actions-status-container > .status ${Ft.asCSSSelector(YSe)} { color: ${n}; }`), t.addRule(`.extension-editor .body .subcontent .runtime-status ${Ft.asCSSSelector(YSe)} { color: ${n}; }`), t.addRule(`.monaco-hover.extension-hover .markdown-hover .hover-contents ${Ft.asCSSSelector(YSe)} { color: ${n}; }`));
  const i = e.getColor(x5);
  i && (t.addRule(`.extension-editor .header .actions-status-container > .status ${Ft.asCSSSelector(zN)} { color: ${i}; }`), t.addRule(`.extension-editor .body .subcontent .runtime-status ${Ft.asCSSSelector(zN)} { color: ${i}; }`), t.addRule(`.monaco-hover.extension-hover .markdown-hover .hover-contents ${Ft.asCSSSelector(zN)} { color: ${i}; }`));
  const r = e.getColor(AU);
  r && (t.addRule(`.extension-editor .header .actions-status-container > .status ${Ft.asCSSSelector(UQ)} { color: ${r}; }`), t.addRule(`.extension-editor .body .subcontent .runtime-status ${Ft.asCSSSelector(UQ)} { color: ${r}; }`), t.addRule(`.monaco-hover.extension-hover .markdown-hover .hover-contents ${Ft.asCSSSelector(UQ)} { color: ${r}; }`));
}), zw(), rQ(), Fo(), Xn(), QS(), Tp();