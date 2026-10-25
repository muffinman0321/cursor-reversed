constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z) {
    super(), this.instantiationService = e, this.editorService = t, this.extensionManagementService = n, this.galleryService = i, this.extensionGalleryManifestService = r, this.configurationService = s, this.notificationService = o, this.extensionEnablementService = c, this.hostService = l, this.progressService = u, this.extensionManagementServerService = h, this.languageService = p, this.extensionsSyncManagementService = g, this.productService = f, this.extensionManifestPropertiesService = b, this.logService = y, this.extensionService = w, this.localeService = E, this.lifecycleService = x, this.fileService = A, this.userDataProfileService = M, this.storageService = D, this.dialogService = L, this.updateService = O, this.uriIdentityService = F, this.workspaceContextService = H, this.viewsService = B, this.fileDialogService = G, this.quickInputService = j, this.allowedExtensionsService = q, this.cursorAuthService = z, this.workbenchEnvironmentService = Y, this.experimentService = Z, this.localExtensions = null, this.remoteExtensions = null, this.webExtensions = null, this.extensionsServers = [], this._onChange = this._register(new be()), this._onDidChangeExtensionsNotification = this._register(new be()), this.onDidChangeExtensionsNotification = this._onDidChangeExtensionsNotification.event, this._onReset = this._register(new be()), this.installing = [], this.tasksInProgress = [], this.reinstallationLock = new Map(), this.autoRestartListenerDisposable = this._register(new on()), this.preferPreReleases = this.productService.quality !== "stable";
    const X = s.getValue("_extensions.preferPreReleases");
    dm(X) || (this.preferPreReleases = !!X), this.hasOutdatedExtensionsContextKey = B3p.bindTo(v), h.localExtensionManagementServer && (this.localExtensions = this._register(e.createInstance(wQn, h.localExtensionManagementServer, K => this.getExtensionState(K), K => this.getRuntimeState(K), !h.remoteExtensionManagementServer)), this._register(this.localExtensions.onChange(K => this.onDidChangeExtensions(K?.extension))), this._register(this.localExtensions.onReset(K => this.reset())), this.extensionsServers.push(this.localExtensions)), h.remoteExtensionManagementServer && (this.remoteExtensions = this._register(e.createInstance(wQn, h.remoteExtensionManagementServer, K => this.getExtensionState(K), K => this.getRuntimeState(K), !0)), this._register(this.remoteExtensions.onChange(K => this.onDidChangeExtensions(K?.extension))), this._register(this.remoteExtensions.onReset(K => this.reset())), this.extensionsServers.push(this.remoteExtensions)), h.webExtensionManagementServer && (this.webExtensions = this._register(e.createInstance(wQn, h.webExtensionManagementServer, K => this.getExtensionState(K), K => this.getRuntimeState(K), !(h.remoteExtensionManagementServer || h.localExtensionManagementServer))), this._register(this.webExtensions.onChange(K => this.onDidChangeExtensions(K?.extension))), this._register(this.webExtensions.onReset(K => this.reset())), this.extensionsServers.push(this.webExtensions)), this.updatesCheckDelayer = new qO(gsn.UpdatesCheckInterval), this.autoUpdateDelayer = new qO(1e3), this._register(en(() => {
      this.updatesCheckDelayer.dispose(), this.autoUpdateDelayer.dispose();
    })), this._register(this.onChange(async K => {
      if (K === void 0) return;
      const Q = this.productService.extensionMaxVersions;
      if (Q !== void 0) try {
        if (Q[K.identifier.id] !== void 0) {
          const te = K.gallery;
          if (te === void 0) return;
          const ee = Q[K.identifier.id]?.minVersion,
            ne = Q[K.identifier.id]?.maxVersion;
          if (te.version !== K.version && (ee !== void 0 && S5b(K.version, ee) || ne !== void 0 && JQt(K.version, ne))) {
            if (this.reinstallationLock.has(K.identifier.id)) return;
            this.reinstallationLock.set(K.identifier.id, !0), this.reinstallationLock.size > 10 && !1 && rn.alert("The size of reinstallationLock is too big! this is BAD BAD BAD. this alert only shown in dev mode but please fix. there is probably a bug?"), await this.install(K), this.reinstallationLock.delete(K.identifier.id), this.updateRunningExtensions();
          }
        }
      } catch (te) {
        console.error(te);
      }
    })), this._register(a.registerHandler(this)), this.whenInitialized = this.initialize();
  }
  get onChange() {
    return this._onChange.event;
  }
  get onReset() {
    return this._onReset.event;
  }
  async initialize() {
    if (await Promise.all([this.queryLocal(), this.extensionService.whenInstalledExtensionsRegistered()]), this._store.isDisposed) return;
    const e = this.extensionService.extensions.some(t => t.identifier.value.toLowerCase() === "ms-python.vscode-pylance");
    this.galleryService.setIsPylanceInstalled(e), this.onDidChangeRunningExtensions(this.extensionService.extensions, []), this._register(this.extensionService.onDidChangeExtensions(({
      added: t,
      removed: n
    }) => this.onDidChangeRunningExtensions(t, n))), await this.lifecycleService.when(4), !this._store.isDisposed && (this.initializeAutoUpdate(), this.updateExtensionsNotificaiton(), this._register(this.storageService.onDidChangeValue(0, LRa, this._store)(t => this.onDidDismissedNotificationsValueChange())), this._register(this.storageService.onDidChangeValue(-1, DRa, this._store)(t => this.onDidSelectedExtensionToAutoUpdateValueChange())), this._register(this.storageService.onDidChangeValue(-1, PRa, this._store)(t => this.onDidSelectedExtensionToAutoUpdateValueChange())), this._register(It.debounce(this.onChange, () => {}, 100)(() => {
      this.updateExtensionsNotificaiton(), this.reportProgressFromOtherSources();
    })));
  }
  initializeAutoUpdate() {
    this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration(kIe) && this.isAutoUpdateEnabled() && this.eventuallyAutoUpdateExtensions(), e.affectsConfiguration(HZo) && this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Enabled auto check updates");
    })), this._register(this.extensionEnablementService.onEnablementChanged(e => {
      this.getAutoUpdateValue() === "onlyEnabledExtensions" && e.some(t => this.extensionEnablementService.isEnabled(t)) && this.checkForUpdates("Extension enablement changed");
    })), this._register(It.debounce(this.onChange, () => {}, 100)(() => this.hasOutdatedExtensionsContextKey.set(this.outdated.length > 0))), this._register(this.updateService.onStateChange(e => {
      (e.type === "checking for updates" && e.explicit || e.type === "available for download" || e.type === "downloaded") && this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Product update");
    })), this._register(this.allowedExtensionsService.onDidChangeAllowedExtensionsConfigValue(() => {
      this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Allowed extensions changed");
    })), this.hasOutdatedExtensionsContextKey.set(this.outdated.length > 0), this.eventuallyCheckForUpdates(!0), Fl && (this.syncPinnedBuiltinExtensions(), this.isAutoUpdateEnabled() || this.autoUpdateBuiltinExtensions()), this.autoInstallReplacementExtensions(), this.registerAutoRestartListener(), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration(wWn) && this.registerAutoRestartListener();
    }));
  }
  isAutoUpdateEnabled() {
    return this.getAutoUpdateValue() !== !1;
  }
  async autoInstallReplacementExtensions() {
    const e = this.productService.extensionReplacementMap;
    if (e !== void 0) {
      const t = Object.fromEntries((await this.extensionManagementService.getInstalled()).map(n => [n.identifier.id, n]));
      await Promise.all(Object.entries(e).map(async ([n, i]) => {
        try {
          if (n in t) {
            const r = await this.galleryService.getExtensions([{
              id: i
            }], ur.None);
            if (r.length === 0) {
              this.logService.error(`[ExtensionWorkbenchService] No extension found for '${i}'; not uninstalling '${n}'`);
              return;
            }
            await this.extensionManagementService.uninstall(t[n]);
            for (const s of r) await this.extensionManagementService.installFromGallery(s);
            this.logService.info(`[ExtensionWorkbenchService] Uninstalled extension '${n}' and installed '${i}'`);
          }
        } catch (r) {
          this.logService.error(`[ExtensionWorkbenchService] Failed to uninstall extension '${n}' and install '${i}': ${r}`);
        }
      }));
    }
  }
  getAutoUpdateValue() {
    const e = this.configurationService.getValue(kIe);
    return e === "onlySelectedExtensions" ? !1 : kI(e) || e === "onlyEnabledExtensions" ? e : !0;
  }
  async updateAutoUpdateForAllExtensions(e) {
    this.isAutoUpdateEnabled() === e || !(await this.dialogService.confirm({
      title: k(6756, null),
      message: k(e ? 6757 : 6758, null),
      detail: k(6759, null)
    })).confirmed || (this.setEnabledAutoUpdateExtensions([]), await this.configurationService.updateValue(kIe, e), this.setDisabledAutoUpdateExtensions([]), await this.updateExtensionsPinnedState(!e), this._onChange.fire(void 0));
  }
  registerAutoRestartListener() {
    this.autoRestartListenerDisposable.value = void 0, this.configurationService.getValue(wWn) === !0 && (this.autoRestartListenerDisposable.value = this.hostService.onDidChangeFocus(e => {
      !e && this.configurationService.getValue(wWn) === !0 && this.updateRunningExtensions(!0);
    }));
  }
  async onDidChangeRunningExtensions(e, t) {
    const n = e.some(o => o.identifier.value.toLowerCase() === "ms-python.vscode-pylance");
    this.galleryService.setIsPylanceInstalled(n);
    const i = [],
      r = [];
    for (const o of e) {
      const a = this.installed.find(c => Ao({
        id: o.identifier.value,
        uuid: o.uuid
      }, c.identifier));
      a ? i.push(a) : r.push(o);
    }
    const s = [];
    for (const o of t) this.workspaceContextService.isInsideWorkspace(o.extensionLocation) ? s.push(o) : r.push(o);
    if (r.length) {
      const o = await this.getExtensions(r.map(a => ({
        id: a.identifier.value,
        uuid: a.uuid
      })), ur.None);
      i.push(...o);
    }
    if (s.length) {
      const o = await this.getResourceExtensions(s.map(a => a.extensionLocation), !0);
      i.push(...o);
    }
    for (const o of i) this._onChange.fire(o);
  }
  updateExtensionsPinnedState(e) {
    return this.progressService.withProgress({
      location: 5,
      title: k(6760, null)
    }, () => this.extensionManagementService.resetPinnedStateForAllUserExtensions(e));
  }
  reset() {
    for (const e of this.tasksInProgress) e.cancel();
    this.tasksInProgress = [], this.installing = [], this.onDidChangeExtensions(), this._onReset.fire();
  }
  onDidChangeExtensions(e) {
    this._installed = void 0, this._local = void 0, this._onChange.fire(e);
  }
  get local() {
    if (!this._local) if (this.extensionsServers.length === 1) this._local = this.installed;else {
      this._local = [];
      const e = QAh(this.installed, t => t.identifier);
      for (const t of e) this._local.push(this.getPrimaryExtension(t));
    }
    return this._local;
  }
  get installed() {
    if (!this._installed) {
      this._installed = [];
      for (const e of this.extensionsServers) for (const t of e.local) this._installed.push(t);
    }
    return this._installed;
  }
  get outdated() {
    return this.installed.filter(e => e.outdated && e.local && e.state === 1);
  }
  async queryLocal(e) {
    if (e) {
      if (this.localExtensions && this.extensionManagementServerService.localExtensionManagementServer === e) return this.localExtensions.queryInstalled(this.getProductVersion());
      if (this.remoteExtensions && this.extensionManagementServerService.remoteExtensionManagementServer === e) return this.remoteExtensions.queryInstalled(this.getProductVersion());
      if (this.webExtensions && this.extensionManagementServerService.webExtensionManagementServer === e) return this.webExtensions.queryInstalled(this.getProductVersion());
    }
    if (this.localExtensions) try {
      await this.localExtensions.queryInstalled(this.getProductVersion());
    } catch (t) {
      this.logService.error(t);
    }
    if (this.remoteExtensions) try {
      await this.remoteExtensions.queryInstalled(this.getProductVersion());
    } catch (t) {
      this.logService.error(t);
    }
    if (this.webExtensions) try {
      await this.webExtensions.queryInstalled(this.getProductVersion());
    } catch (t) {
      this.logService.error(t);
    }
    return this.local;
  }
  async queryGallery(e, t) {
    if (!this.galleryService.isEnabled()) return ZOm([]);
    const n = ur.isCancellationToken(e) ? {} : e,
      i = ur.isCancellationToken(e) ? e : t;
    n.text = n.text ? this.resolveQueryText(n.text) : n.text, n.includePreRelease = dm(n.includePreRelease) ? this.preferPreReleases : n.includePreRelease;
    const r = await this.extensionManagementService.getExtensionsControlManifest(),
      s = await this.galleryService.query(n, i);
    return this.syncInstalledExtensionsWithGallery(s.firstPage), {
      firstPage: s.firstPage.map(o => this.fromGallery(o, r)),
      total: s.total,
      pageSize: s.pageSize,
      getPage: async (o, a) => {
        const c = await s.getPage(o, a);
        return this.syncInstalledExtensionsWithGallery(c), c.map(l => this.fromGallery(l, r));
      }
    };
  }
  async getExtensions(e, t, n) {
    if (!this.galleryService.isEnabled()) return [];
    e.forEach(s => s.preRelease = s.preRelease ?? this.preferPreReleases);
    const i = await this.extensionManagementService.getExtensionsControlManifest(),
      r = await this.galleryService.getExtensions(e, t, n);
    return this.syncInstalledExtensionsWithGallery(r), r.map(s => this.fromGallery(s, i));
  }
  async getResourceExtensions(e, t) {
    return (await this.extensionManagementService.getExtensions(e)).map(i => this.getInstalledExtensionMatchingLocation(i.location) ?? this.instantiationService.createInstance(PFe, r => this.getExtensionState(r), r => this.getRuntimeState(r), void 0, void 0, void 0, {
      resourceExtension: i,
      isWorkspaceScoped: t
    }));
  }
  onDidDismissedNotificationsValueChange() {
    this.dismissedNotificationsValue !== this.getDismissedNotificationsValue() && (this._dismissedNotificationsValue = void 0, this.updateExtensionsNotificaiton());
  }
  updateExtensionsNotificaiton() {
    const e = this.computeExtensionsNotifications(),
      t = [];
    let n;
    if (e.length) {
      for (const i of this.getDismissedNotifications()) e.some(r => r.key === i) && t.push(i);
      t.includes(e[0].key) || (n = {
        message: e[0].message,
        severity: e[0].severity,
        extensions: e[0].extensions,
        key: e[0].key,
        dismiss: () => {
          this.setDismissedNotifications([...this.getDismissedNotifications(), e[0].key]), this.updateExtensionsNotificaiton();
        }
      });
    }
    this.setDismissedNotifications(t), this.extensionsNotification?.key !== n?.key && (this.extensionsNotification = n, this._onDidChangeExtensionsNotification.fire(this.extensionsNotification));
  }
  computeExtensionsNotifications() {
    const e = [],
      t = this.local.filter(r => r.enablementState === 7);
    t.length && e.push({
      message: this.configurationService.inspect(D0t).policy ? k(6761, null) : k(6762, null),
      severity: _i.Warning,
      extensions: t,
      key: "disallowedExtensions:" + t.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => r.identifier.id.toLowerCase()).join("-")
    });
    const n = this.local.filter(r => r.enablementState === 6 && !r.isWorkspaceScoped);
    n.length && (n.some(r => r.local && r.local.manifest.engines?.vscode && (!vGe(r.local.manifest.engines.vscode, this.productService.version, this.productService.date) || Zqn([...(r.local.manifest.enabledApiProposals ?? [])]))) ? e.push({
      message: k(6763, null),
      severity: _i.Warning,
      extensions: n,
      key: "incompatibleExtensions:" + n.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => `${r.identifier.id.toLowerCase()}@${r.local?.manifest.version}`).join("-")
    }) : e.push({
      message: k(6764, null),
      severity: _i.Warning,
      extensions: n,
      key: "invalidExtensions:" + n.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => `${r.identifier.id.toLowerCase()}@${r.local?.manifest.version}`).join("-")
    }));
    const i = this.local.filter(r => !!r.deprecationInfo && r.local && this.extensionEnablementService.isEnabled(r.local));
    return i.length && e.push({
      message: k(6765, null),
      severity: _i.Warning,
      extensions: i,
      key: "deprecatedExtensions:" + i.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => r.identifier.id.toLowerCase()).join("-")
    }), e;
  }
  getExtensionsNotification() {
    return this.extensionsNotification;
  }
  resolveQueryText(e) {
    e = e.replace(/@web/g, `tag:"${CSo}"`);
    const t = /\bext:([^\s]+)\b/g;
    return t.test(e) && (e = e.replace(t, (n, i) => {
      const s = (this.productService.extensionKeywords || {})[i] || [],
        o = this.languageService.guessLanguageIdByFilepathOrFirstLine(Ae.file(`.${i}`)),
        a = o && this.languageService.getLanguageName(o),
        c = a ? ` tag:"${a}"` : "";
      return `tag:"__ext_${i}" tag:"__ext_.${i}" ${s.map(l => `tag:"${l}"`).join(" ")}${c} tag:"${i}"`;
    })), e.substr(0, 350);
  }
  fromGallery(e, t) {
    let n = this.getInstalledExtensionMatchingGallery(e);
    return n || (n = this.instantiationService.createInstance(PFe, i => this.getExtensionState(i), i => this.getRuntimeState(i), void 0, void 0, e, void 0), n.setExtensionsControlManifest(t)), n;
  }
  getInstalledExtensionMatchingGallery(e) {
    for (const t of this.local) if (t.identifier.uuid) {
      if (t.identifier.uuid === e.identifier.uuid) return t;
    } else if (t.local?.source !== "resource" && Ao(t.identifier, e.identifier)) return t;
    return null;
  }
  getInstalledExtensionMatchingLocation(e) {
    return this.local.find(t => t.local && this.uriIdentityService.extUri.isEqualOrParent(e, t.local?.location)) ?? null;
  }
  async open(e, t) {
    if (typeof e == "string") {
      const n = e;
      e = this.installed.find(i => Ao(i.identifier, {
        id: n
      })) ?? (await this.getExtensions([{
        id: e
      }], ur.None)).filter(i => this.galleryService.minMaxExtensionVersionFilter(i))[0];
    }
    if (!e) throw new Error(`Extension not found. ${e}`);
    await this.editorService.openEditor(this.instantiationService.createInstance(csn, e), t, t?.sideByside ? cb : f1);
  }
  async openSearch(e, t) {
    const n = (await this.viewsService.openViewContainer(xB, !0))?.getViewPaneContainer();
    n.search(e), t || n.focus();
  }
  getExtensionRuntimeStatus(e) {
    const t = this.extensionService.getExtensionsStatus();
    for (const n of Object.keys(t)) if (Ao({
      id: n
    }, e.identifier)) return t[n];
  }
  async updateRunningExtensions(e = !1) {
    const t = [],
      n = [],
      i = [...this.local];
    for (const r of i) {
      const s = r.runtimeState;
      if (!s || s.action !== "restartExtensions") continue;
      if (r.state === 3) {
        n.push(r.identifier.id);
        continue;
      }
      if (!r.local) continue;
      if (this.extensionEnablementService.isEnabled(r.local)) {
        const a = this.extensionService.extensions.find(c => Ao({
          id: c.identifier.value,
          uuid: c.uuid
        }, r.identifier));
        a && n.push(a.identifier.value), t.push(r.local);
      } else n.push(r.identifier.id);
    }
    for (const r of this.extensionService.extensions) r.isUnderDevelopment || i.some(s => Ao({
      id: r.identifier.value,
      uuid: r.uuid
    }, s.local?.identifier ?? s.identifier)) || n.push(r.identifier.value);
    (t.length || n.length) && (await this.extensionService.stopExtensionHosts(k(6766, null), e)) && (await this.extensionService.startExtensionHosts({
      toAdd: t,
      toRemove: n
    }), e && this.notificationService.notify({
      severity: _i.Info,
      message: k(6767, null),
      priority: Cy.SILENT
    }));
  }
  getRuntimeState(e) {
    const t = e.state === 3,
      n = this.extensionService.extensions.find(s => Ao({
        id: s.identifier.value
      }, e.identifier)),
      i = this.extensionManagementServerService.remoteExtensionManagementServer ? "reloadWindow" : "restartExtensions",
      r = k(i === "reloadWindow" ? 6768 : 6769, null);
    if (t) {
      const s = n && this.extensionService.canRemoveExtension(n),
        o = n && (!e.server || e.server === this.extensionManagementServerService.getExtensionManagementServer(DNe(n))) && (!e.resourceExtension || this.uriIdentityService.extUri.isEqual(e.resourceExtension.location, n.extensionLocation));
      return !s && o && !n.isUnderDevelopment ? {
        action: i,
        reason: k(6770, null, r)
      } : void 0;
    }
    if (e.local) {
      const s = n && e.server === this.extensionManagementServerService.getExtensionManagementServer(DNe(n)),
        o = this.extensionEnablementService.isEnabled(e.local);
      if (n) {
        if (o) {
          if (this.extensionService.canAddExtension(kit(e.local))) return;
          const a = this.extensionManagementServerService.getExtensionManagementServer(DNe(n));
          if (s) {
            if (!n.isUnderDevelopment && (e.version !== n.version || e.local.targetPlatform !== n.targetPlatform)) {
              const c = this.getProductCurrentVersion(),
                l = this.getProductUpdateVersion();
              if (l && !vGe(e.local.manifest.engines.vscode, c.vscodeVersion, c.date) && vGe(e.local.manifest.engines.vscode, l.vscodeVersion, l.date)) {
                const u = this.updateService.state;
                return u.type === "available for download" ? {
                  action: "downloadUpdate",
                  reason: k(6771, null, this.productService.nameLong)
                } : u.type === "downloaded" ? {
                  action: "applyUpdate",
                  reason: k(6772, null, this.productService.nameLong)
                } : u.type === "ready" ? {
                  action: "quitAndInstall",
                  reason: k(6773, null, this.productService.nameLong)
                } : void 0;
              }
              return {
                action: i,
                reason: k(6774, null, r)
              };
            }
            if (this.extensionsServers.length > 1) {
              const c = this.installed.filter(l => Ao(l.identifier, e.identifier) && l.server !== e.server)[0];
              if (c) {
                if (a === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnUI(e.local.manifest) && c.server === this.extensionManagementServerService.localExtensionManagementServer) return this.getPostEnableRuntimeState(e, i, k(6775, null, r));
                if (a === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(e.local.manifest) && c.server === this.extensionManagementServerService.remoteExtensionManagementServer) return this.getPostEnableRuntimeState(e, i, k(6776, null, r, this.extensionManagementServerService.remoteExtensionManagementServer?.label));
              }
            }
          } else {
            if (e.server === this.extensionManagementServerService.localExtensionManagementServer && a === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnUI(e.local.manifest)) return this.getPostEnableRuntimeState(e, i, k(6777, null, r));
            if (e.server === this.extensionManagementServerService.remoteExtensionManagementServer && a === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(e.local.manifest)) return this.getPostEnableRuntimeState(e, i, k(6778, null, r));
          }
          return;
        } else if (s) return {
          action: i,
          reason: k(6779, null, r)
        };
        return;
      } else {
        if (o && !this.extensionService.canAddExtension(kit(e.local))) return this.getPostEnableRuntimeState(e, i, k(6780, null, r));
        const a = e.server ? e.server === this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer : this.extensionManagementServerService.localExtensionManagementServer : null;
        if (a && e.enablementState === 1) {
          const c = this.local.filter(l => Ao(l.identifier, e.identifier) && l.server === a)[0];
          if (c && c.local && this.extensionEnablementService.isEnabled(c.local)) return this.getPostEnableRuntimeState(e, i, k(6781, null, r));
        }
      }
    }
  }
  getPostEnableRuntimeState(e, t, n) {
    if (this.isExtensionAllowedToRunInWorkspace(e)) return {
      action: t,
      reason: n
    };
  }
  isExtensionAllowedToRunInWorkspace(e) {
    return RRa(e.identifier.id, {
      environmentService: this.workbenchEnvironmentService,
      storageService: this.storageService,
      checkGate: t => this.experimentService.checkFeatureGate(t, {
        disableExposureLog: !0
      })
    });
  }
  getPrimaryExtension(e) {
    if (e.length === 1) return e[0];
    const t = e.filter(o => o.local && this.extensionEnablementService.isEnabled(o.local));
    if (t.length === 1) return t[0];
    const n = t.length ? t : e,
      i = n.find(o => o.local && o.local.manifest)?.local?.manifest;
    if (!i) return n[0];
    const r = this.extensionManifestPropertiesService.getExtensionKind(i);
    let s = n.find(o => {
      for (const a of r) switch (a) {
        case "ui":
          return o.server === this.extensionManagementServerService.localExtensionManagementServer;
        case "workspace":
          return o.server === this.extensionManagementServerService.remoteExtensionManagementServer;
        case "web":
          return o.server === this.extensionManagementServerService.webExtensionManagementServer;
      }
      return !1;
    });
    return !s && this.extensionManagementServerService.localExtensionManagementServer && (s = n.find(o => {
      for (const a of r) switch (a) {
        case "workspace":
          return o.server === this.extensionManagementServerService.localExtensionManagementServer;
        case "web":
          return o.server === this.extensionManagementServerService.localExtensionManagementServer;
      }
      return !1;
    })), !s && this.extensionManagementServerService.webExtensionManagementServer && (s = n.find(o => {
      for (const a of r) switch (a) {
        case "web":
          return o.server === this.extensionManagementServerService.webExtensionManagementServer;
      }
      return !1;
    })), !s && this.extensionManagementServerService.remoteExtensionManagementServer && (s = n.find(o => {
      for (const a of r) switch (a) {
        case "web":
          return o.server === this.extensionManagementServerService.remoteExtensionManagementServer;
      }
      return !1;
    })), s || e[0];
  }
  getExtensionState(e) {
    if (this.installing.some(t => Ao(t.identifier, e.identifier) && (!e.server || t.server === e.server))) return 0;
    if (this.remoteExtensions) {
      const t = this.remoteExtensions.getExtensionState(e);
      if (t !== 3) return t;
    }
    if (this.webExtensions) {
      const t = this.webExtensions.getExtensionState(e);
      if (t !== 3) return t;
    }
    return this.localExtensions ? this.localExtensions.getExtensionState(e) : 3;
  }
  async checkForUpdates(e, t) {
    if (e ? this.logService.info(`[Extensions]: Checking for updates. Reason: ${e}`) : this.logService.trace("[Extensions]: Checking for updates"), !this.galleryService.isEnabled()) return;
    const n = [];
    if (this.localExtensions && n.push(this.localExtensions), this.remoteExtensions && n.push(this.remoteExtensions), this.webExtensions && n.push(this.webExtensions), !n.length) return;
    const i = [];
    for (const r of this.local) t && !r.isBuiltin || r.isBuiltin && !r.local?.pinned && (r.type === 0 || !r.local?.identifier.uuid) || r.local?.source !== "resource" && i.push({
      ...r.identifier,
      preRelease: this.shouldPreferPreReleaseForExtension(r)
    });
    if (i.length) {
      const r = await n[0].server.extensionManagementService.getTargetPlatform();
      this.logService.trace("Checking updates for extensions", i.map(o => o.id).join(", "));
      const s = await this.galleryService.getExtensions(i, {
        targetPlatform: r,
        compatible: !0,
        productVersion: this.getProductVersion(),
        preferResourceApi: !1
      }, ur.None);
      s.length && (await this.syncInstalledExtensionsWithGallery(s));
    }
  }
  async updateAll() {
    const e = [];
    return this.outdated.forEach(t => {
      t.gallery && e.push({
        extension: t.gallery,
        options: {
          operation: 3,
          installPreReleaseVersion: t.local?.isPreReleaseVersion || this.shouldPreferPreReleaseForExtension(t),
          profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
          isApplicationScoped: t.local?.isApplicationScoped,
          context: {
            [$Te]: !0
          }
        }
      });
    }), this.extensionManagementService.installGalleryExtensions(e);
  }
  async downloadVSIX(e, t) {
    let [n] = await this.galleryService.getExtensions([{
      id: e,
      preRelease: t
    }], {
      compatible: !0
    }, ur.None);
    if (!n) throw new Error(k(6782, null, e));
    let i = n.properties.targetPlatform;
    const r = [];
    for (const o of n.allTargetPlatforms) o !== "unknown" && o !== "universal" && r.push({
      label: o === "undefined" ? k(6783, null) : AZi(o),
      id: o
    });
    if (r.length) {
      const o = k(6784, null),
        a = await this.quickInputService.pick(r.sort((c, l) => c.label.localeCompare(l.label)), {
          placeHolder: o
        });
      if (!a) return;
      i = a.id;
    }
    i !== n.properties.targetPlatform && ([n] = await this.galleryService.getExtensions([{
      id: e,
      preRelease: t
    }], {
      compatible: !0,
      targetPlatform: i
    }, ur.None));
    const s = await this.fileDialogService.showOpenDialog({
      title: k(6785, null),
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1,
      openLabel: k(6786, null)
    });
    s?.[0] && this.progressService.withProgress({
      location: 15
    }, async o => {
      o.report({
        message: k(6787, null)
      });
      const a = `${n.identifier.id}-${n.version}${i !== "undefined" && i !== "universal" && i !== "unknown" ? `-${i}` : ""}.vsix`;
      await this.galleryService.download(n, this.uriIdentityService.extUri.joinPath(s[0], a), 1), this.notificationService.info(k(6788, null));
    });
  }
  async syncInstalledExtensionsWithGallery(e) {
    const t = [];
    this.localExtensions && t.push(this.localExtensions), this.remoteExtensions && t.push(this.remoteExtensions), this.webExtensions && t.push(this.webExtensions), t.length && (await Promise.allSettled(t.map(n => n.syncInstalledExtensionsWithGallery(e, this.getProductVersion()))), this.outdated.length && (this.logService.info("Auto updating outdated extensions.", this.outdated.map(n => n.identifier.id).join(", ")), this.eventuallyAutoUpdateExtensions()));
  }
  isAutoCheckUpdatesEnabled() {
    return this.configurationService.getValue(HZo);
  }
  eventuallyCheckForUpdates(e = !1) {
    this.updatesCheckDelayer.cancel(), this.updatesCheckDelayer.trigger(async () => {
      this.isAutoCheckUpdatesEnabled() && (await this.checkForUpdates()), this.eventuallyCheckForUpdates();
    }, e ? 0 : this.getUpdatesCheckInterval()).then(void 0, t => null);
  }
  getUpdatesCheckInterval() {
    return this.productService.quality === "insider" && this.getProductUpdateVersion() ? 1e3 * 60 * 60 * 1 : gsn.UpdatesCheckInterval;
  }
  eventuallyAutoUpdateExtensions() {
    this.autoUpdateDelayer.trigger(() => this.autoUpdateExtensions()).then(void 0, e => null);
  }
  async autoUpdateBuiltinExtensions() {
    await this.checkForUpdates(void 0, !0);
    const e = this.outdated.filter(t => t.isBuiltin);
    await Lm.settled(e.map(t => this.install(t, this.shouldPreferPreReleaseForExtension(t) ? {
      installPreReleaseVersion: !0
    } : void 0)));
  }
  async syncPinnedBuiltinExtensions() {
    const e = [];
    for (const t of this.local) t.isBuiltin && t.local?.pinned && t.local?.identifier.uuid && e.push({
      ...t.identifier,
      version: t.version
    });
    if (e.length) {
      const t = await this.galleryService.getExtensions(e, ur.None);
      t.length && (await this.syncInstalledExtensionsWithGallery(t));
    }
  }
  async autoUpdateExtensions() {
    const e = [];
    for (const n of this.outdated) {
      if (!this.shouldAutoUpdateExtension(n)) {
        this.logService.info("Auto update disabled for extension", n.identifier.id);
        continue;
      }
      if (await this.shouldRequireConsentToUpdate(n)) {
        this.logService.info("Auto update consent required for extension", n.identifier.id);
        continue;
      }
      e.push(n);
    }
    if (!e.length) return;
    const t = this.getProductVersion();
    await Lm.settled(e.map(n => (this.logService.info("Auto updating extension", n.identifier.id), this.install(n, this.shouldPreferPreReleaseForExtension(n) ? {
      installPreReleaseVersion: !0,
      productVersion: t
    } : {
      productVersion: t
    }))));
  }
  getProductVersion() {
    return this.getProductUpdateVersion() ?? this.getProductCurrentVersion();
  }
  getProductCurrentVersion() {
    return {
      version: this.productService.version,
      date: this.productService.date,
      vscodeVersion: this.productService.vscodeVersion
    };
  }
  getProductUpdateVersion() {
    switch (this.updateService.state.type) {
      case "available for download":
      case "downloaded":
      case "updating":
      case "ready":
        {
          const e = this.updateService.state.update.productVersion;
          if (e && mWn(e)) return {
            version: e,
            date: this.updateService.state.update.timestamp ? new Date(this.updateService.state.update.timestamp).toISOString() : void 0,
            vscodeVersion: this.productService.vscodeVersion
          };
        }
    }
  }
  isCursorExtension(e) {
    return UTk.has(e.publisher.toLowerCase());
  }
  shouldPreferPreReleaseForExtension(e) {
    return e.local?.preRelease ? !0 : this.cursorAuthService.isAnysphereUser() && this.isCursorExtension(e);
  }
  shouldAutoUpdateExtension(e) {
    if (e.deprecationInfo?.disallowInstall) return !1;
    const t = this.getAutoUpdateValue();
    if (t === !1) {
      const i = this.getEnabledAutoUpdateExtensions(),
        r = e.identifier.id.toLowerCase();
      return !!(i.includes(r) || this.isAutoUpdateEnabledForPublisher(e.publisher) && !i.includes(`-${r}`));
    }
    return e.pinned || this.getDisabledAutoUpdateExtensions().includes(e.identifier.id.toLowerCase()) ? !1 : t === !0 ? !0 : t === "onlyEnabledExtensions" ? this.extensionEnablementService.isEnabledEnablementState(e.enablementState) : !1;
  }
  async shouldRequireConsentToUpdate(e) {
    if (e.outdated && !(e.local?.manifest.main || e.local?.manifest.browser) && e.gallery) {
      if (Pl(e.gallery.properties?.executesCode)) {
        if (!e.gallery.properties.executesCode) return;
      } else {
        const t = e instanceof PFe ? await e.getGalleryManifest() : await this.galleryService.getManifest(e.gallery, ur.None);
        if (!t?.main && !t?.browser) return;
      }
      return k(6789, null, e.displayName);
    }
  }
  isAutoUpdateEnabledFor(e) {
    if (ns(e)) {
      if (M0t.test(e)) throw new Error("Expected publisher string, found extension identifier");
      return this.isAutoUpdateEnabled() ? !0 : this.isAutoUpdateEnabledForPublisher(e);
    }
    return this.shouldAutoUpdateExtension(e);
  }
  isAutoUpdateEnabledForPublisher(e) {
    return this.getPublishersToAutoUpdate().includes(e.toLowerCase());
  }