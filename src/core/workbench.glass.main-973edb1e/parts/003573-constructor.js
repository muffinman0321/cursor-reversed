constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z) {
    super(), this.instantiationService = t, this.editorService = e, this.extensionManagementService = n, this.galleryService = i, this.extensionGalleryManifestService = r, this.configurationService = s, this.notificationService = o, this.extensionEnablementService = l, this.hostService = c, this.progressService = u, this.extensionManagementServerService = d, this.languageService = h, this.extensionsSyncManagementService = p, this.productService = f, this.extensionManifestPropertiesService = _, this.logService = b, this.extensionService = y, this.localeService = S, this.lifecycleService = k, this.fileService = w, this.userDataProfileService = T, this.storageService = I, this.dialogService = A, this.updateService = P, this.uriIdentityService = M, this.workspaceContextService = N, this.viewsService = O, this.fileDialogService = U, this.quickInputService = j, this.allowedExtensionsService = $, this.cursorAuthService = H, this.workbenchEnvironmentService = W, this.experimentService = z, this.localExtensions = null, this.remoteExtensions = null, this.webExtensions = null, this.extensionsServers = [], this._onChange = this._register(new Ze()), this._onDidChangeExtensionsNotification = this._register(new Ze()), this.onDidChangeExtensionsNotification = this._onDidChangeExtensionsNotification.event, this._onReset = this._register(new Ze()), this.installing = [], this.tasksInProgress = [], this.reinstallationLock = new Map(), this.autoRestartListenerDisposable = this._register(new ei()), this.preferPreReleases = this.productService.quality !== "stable";
    const K = s.getValue("_extensions.preferPreReleases");
    Dv(K) || (this.preferPreReleases = !!K), this.hasOutdatedExtensionsContextKey = $ag.bindTo(g), d.localExtensionManagementServer && (this.localExtensions = this._register(t.createInstance(fXi, d.localExtensionManagementServer, G => this.getExtensionState(G), G => this.getRuntimeState(G), !d.remoteExtensionManagementServer)), this._register(this.localExtensions.onChange(G => this.onDidChangeExtensions(G?.extension))), this._register(this.localExtensions.onReset(G => this.reset())), this.extensionsServers.push(this.localExtensions)), d.remoteExtensionManagementServer && (this.remoteExtensions = this._register(t.createInstance(fXi, d.remoteExtensionManagementServer, G => this.getExtensionState(G), G => this.getRuntimeState(G), !0)), this._register(this.remoteExtensions.onChange(G => this.onDidChangeExtensions(G?.extension))), this._register(this.remoteExtensions.onReset(G => this.reset())), this.extensionsServers.push(this.remoteExtensions)), d.webExtensionManagementServer && (this.webExtensions = this._register(t.createInstance(fXi, d.webExtensionManagementServer, G => this.getExtensionState(G), G => this.getRuntimeState(G), !(d.remoteExtensionManagementServer || d.localExtensionManagementServer))), this._register(this.webExtensions.onChange(G => this.onDidChangeExtensions(G?.extension))), this._register(this.webExtensions.onReset(G => this.reset())), this.extensionsServers.push(this.webExtensions)), this.updatesCheckDelayer = new lW(t$n.UpdatesCheckInterval), this.autoUpdateDelayer = new lW(1e3), this._register(On(() => {
      this.updatesCheckDelayer.dispose(), this.autoUpdateDelayer.dispose();
    })), this._register(this.onChange(async G => {
      if (G === void 0) return;
      const Y = this.productService.extensionMaxVersions;
      if (Y !== void 0) try {
        if (Y[G.identifier.id] !== void 0) {
          const Q = G.gallery;
          if (Q === void 0) return;
          const X = Y[G.identifier.id]?.minVersion,
            ee = Y[G.identifier.id]?.maxVersion;
          if (Q.version !== G.version && (X !== void 0 && xag(G.version, X) || ee !== void 0 && tQt(G.version, ee))) {
            if (this.reinstallationLock.has(G.identifier.id)) return;
            this.reinstallationLock.set(G.identifier.id, !0), this.reinstallationLock.size > 10 && !1 && Ut.alert("The size of reinstallationLock is too big! this is BAD BAD BAD. this alert only shown in dev mode but please fix. there is probably a bug?"), await this.install(G), this.reinstallationLock.delete(G.identifier.id), this.updateRunningExtensions();
          }
        }
      } catch (Q) {
        console.error(Q);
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
    const t = this.extensionService.extensions.some(e => e.identifier.value.toLowerCase() === "ms-python.vscode-pylance");
    this.galleryService.setIsPylanceInstalled(t), this.onDidChangeRunningExtensions(this.extensionService.extensions, []), this._register(this.extensionService.onDidChangeExtensions(({
      added: e,
      removed: n
    }) => this.onDidChangeRunningExtensions(e, n))), await this.lifecycleService.when(4), !this._store.isDisposed && (this.initializeAutoUpdate(), this.updateExtensionsNotificaiton(), this._register(this.storageService.onDidChangeValue(0, aQc, this._store)(e => this.onDidDismissedNotificationsValueChange())), this._register(this.storageService.onDidChangeValue(-1, sQc, this._store)(e => this.onDidSelectedExtensionToAutoUpdateValueChange())), this._register(this.storageService.onDidChangeValue(-1, oQc, this._store)(e => this.onDidSelectedExtensionToAutoUpdateValueChange())), this._register(sn.debounce(this.onChange, () => {}, 100)(() => {
      this.updateExtensionsNotificaiton(), this.reportProgressFromOtherSources();
    })));
  }
  initializeAutoUpdate() {
    this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration(C3i) && this.isAutoUpdateEnabled() && this.eventuallyAutoUpdateExtensions(), t.affectsConfiguration(T2l) && this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Enabled auto check updates");
    })), this._register(this.extensionEnablementService.onEnablementChanged(t => {
      this.getAutoUpdateValue() === "onlyEnabledExtensions" && t.some(e => this.extensionEnablementService.isEnabled(e)) && this.checkForUpdates("Extension enablement changed");
    })), this._register(sn.debounce(this.onChange, () => {}, 100)(() => this.hasOutdatedExtensionsContextKey.set(this.outdated.length > 0))), this._register(this.updateService.onStateChange(t => {
      (t.type === "checking for updates" && t.explicit || t.type === "available for download" || t.type === "downloaded") && this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Product update");
    })), this._register(this.allowedExtensionsService.onDidChangeAllowedExtensionsConfigValue(() => {
      this.isAutoCheckUpdatesEnabled() && this.checkForUpdates("Allowed extensions changed");
    })), this.hasOutdatedExtensionsContextKey.set(this.outdated.length > 0), this.eventuallyCheckForUpdates(!0), ih && (this.syncPinnedBuiltinExtensions(), this.isAutoUpdateEnabled() || this.autoUpdateBuiltinExtensions()), this.autoInstallReplacementExtensions(), this.registerAutoRestartListener(), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration(T3i) && this.registerAutoRestartListener();
    }));
  }
  isAutoUpdateEnabled() {
    return this.getAutoUpdateValue() !== !1;
  }
  async autoInstallReplacementExtensions() {
    const t = this.productService.extensionReplacementMap;
    if (t !== void 0) {
      const e = Object.fromEntries((await this.extensionManagementService.getInstalled()).map(n => [n.identifier.id, n]));
      await Promise.all(Object.entries(t).map(async ([n, i]) => {
        try {
          if (n in e) {
            const r = await this.galleryService.getExtensions([{
              id: i
            }], Qs.None);
            if (r.length === 0) {
              this.logService.error(`[ExtensionWorkbenchService] No extension found for '${i}'; not uninstalling '${n}'`);
              return;
            }
            await this.extensionManagementService.uninstall(e[n]);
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
    const t = this.configurationService.getValue(C3i);
    return t === "onlySelectedExtensions" ? !1 : lP(t) || t === "onlyEnabledExtensions" ? t : !0;
  }
  async updateAutoUpdateForAllExtensions(t) {
    this.isAutoUpdateEnabled() === t || !(await this.dialogService.confirm({
      title: D(6756, null),
      message: D(t ? 6757 : 6758, null),
      detail: D(6759, null)
    })).confirmed || (this.setEnabledAutoUpdateExtensions([]), await this.configurationService.updateValue(C3i, t), this.setDisabledAutoUpdateExtensions([]), await this.updateExtensionsPinnedState(!t), this._onChange.fire(void 0));
  }
  registerAutoRestartListener() {
    this.autoRestartListenerDisposable.value = void 0, this.configurationService.getValue(T3i) === !0 && (this.autoRestartListenerDisposable.value = this.hostService.onDidChangeFocus(t => {
      !t && this.configurationService.getValue(T3i) === !0 && this.updateRunningExtensions(!0);
    }));
  }
  async onDidChangeRunningExtensions(t, e) {
    const n = t.some(o => o.identifier.value.toLowerCase() === "ms-python.vscode-pylance");
    this.galleryService.setIsPylanceInstalled(n);
    const i = [],
      r = [];
    for (const o of t) {
      const a = this.installed.find(l => Yc({
        id: o.identifier.value,
        uuid: o.uuid
      }, l.identifier));
      a ? i.push(a) : r.push(o);
    }
    const s = [];
    for (const o of e) this.workspaceContextService.isInsideWorkspace(o.extensionLocation) ? s.push(o) : r.push(o);
    if (r.length) {
      const o = await this.getExtensions(r.map(a => ({
        id: a.identifier.value,
        uuid: a.uuid
      })), Qs.None);
      i.push(...o);
    }
    if (s.length) {
      const o = await this.getResourceExtensions(s.map(a => a.extensionLocation), !0);
      i.push(...o);
    }
    for (const o of i) this._onChange.fire(o);
  }
  updateExtensionsPinnedState(t) {
    return this.progressService.withProgress({
      location: 5,
      title: D(6760, null)
    }, () => this.extensionManagementService.resetPinnedStateForAllUserExtensions(t));
  }
  reset() {
    for (const t of this.tasksInProgress) t.cancel();
    this.tasksInProgress = [], this.installing = [], this.onDidChangeExtensions(), this._onReset.fire();
  }
  onDidChangeExtensions(t) {
    this._installed = void 0, this._local = void 0, this._onChange.fire(t);
  }
  get local() {
    if (!this._local) if (this.extensionsServers.length === 1) this._local = this.installed;else {
      this._local = [];
      const t = zwf(this.installed, e => e.identifier);
      for (const e of t) this._local.push(this.getPrimaryExtension(e));
    }
    return this._local;
  }
  get installed() {
    if (!this._installed) {
      this._installed = [];
      for (const t of this.extensionsServers) for (const e of t.local) this._installed.push(e);
    }
    return this._installed;
  }
  get outdated() {
    return this.installed.filter(t => t.outdated && t.local && t.state === 1);
  }
  async queryLocal(t) {
    if (t) {
      if (this.localExtensions && this.extensionManagementServerService.localExtensionManagementServer === t) return this.localExtensions.queryInstalled(this.getProductVersion());
      if (this.remoteExtensions && this.extensionManagementServerService.remoteExtensionManagementServer === t) return this.remoteExtensions.queryInstalled(this.getProductVersion());
      if (this.webExtensions && this.extensionManagementServerService.webExtensionManagementServer === t) return this.webExtensions.queryInstalled(this.getProductVersion());
    }
    if (this.localExtensions) try {
      await this.localExtensions.queryInstalled(this.getProductVersion());
    } catch (e) {
      this.logService.error(e);
    }
    if (this.remoteExtensions) try {
      await this.remoteExtensions.queryInstalled(this.getProductVersion());
    } catch (e) {
      this.logService.error(e);
    }
    if (this.webExtensions) try {
      await this.webExtensions.queryInstalled(this.getProductVersion());
    } catch (e) {
      this.logService.error(e);
    }
    return this.local;
  }
  async queryGallery(t, e) {
    if (!this.galleryService.isEnabled()) return tSI([]);
    const n = Qs.isCancellationToken(t) ? {} : t,
      i = Qs.isCancellationToken(t) ? t : e;
    n.text = n.text ? this.resolveQueryText(n.text) : n.text, n.includePreRelease = Dv(n.includePreRelease) ? this.preferPreReleases : n.includePreRelease;
    const r = await this.extensionManagementService.getExtensionsControlManifest(),
      s = await this.galleryService.query(n, i);
    return this.syncInstalledExtensionsWithGallery(s.firstPage), {
      firstPage: s.firstPage.map(o => this.fromGallery(o, r)),
      total: s.total,
      pageSize: s.pageSize,
      getPage: async (o, a) => {
        const l = await s.getPage(o, a);
        return this.syncInstalledExtensionsWithGallery(l), l.map(c => this.fromGallery(c, r));
      }
    };
  }
  async getExtensions(t, e, n) {
    if (!this.galleryService.isEnabled()) return [];
    t.forEach(s => s.preRelease = s.preRelease ?? this.preferPreReleases);
    const i = await this.extensionManagementService.getExtensionsControlManifest(),
      r = await this.galleryService.getExtensions(t, e, n);
    return this.syncInstalledExtensionsWithGallery(r), r.map(s => this.fromGallery(s, i));
  }
  async getResourceExtensions(t, e) {
    return (await this.extensionManagementService.getExtensions(t)).map(i => this.getInstalledExtensionMatchingLocation(i.location) ?? this.instantiationService.createInstance(RQe, r => this.getExtensionState(r), r => this.getRuntimeState(r), void 0, void 0, void 0, {
      resourceExtension: i,
      isWorkspaceScoped: e
    }));
  }
  onDidDismissedNotificationsValueChange() {
    this.dismissedNotificationsValue !== this.getDismissedNotificationsValue() && (this._dismissedNotificationsValue = void 0, this.updateExtensionsNotificaiton());
  }
  updateExtensionsNotificaiton() {
    const t = this.computeExtensionsNotifications(),
      e = [];
    let n;
    if (t.length) {
      for (const i of this.getDismissedNotifications()) t.some(r => r.key === i) && e.push(i);
      e.includes(t[0].key) || (n = {
        message: t[0].message,
        severity: t[0].severity,
        extensions: t[0].extensions,
        key: t[0].key,
        dismiss: () => {
          this.setDismissedNotifications([...this.getDismissedNotifications(), t[0].key]), this.updateExtensionsNotificaiton();
        }
      });
    }
    this.setDismissedNotifications(e), this.extensionsNotification?.key !== n?.key && (this.extensionsNotification = n, this._onDidChangeExtensionsNotification.fire(this.extensionsNotification));
  }
  computeExtensionsNotifications() {
    const t = [],
      e = this.local.filter(r => r.enablementState === 7);
    e.length && t.push({
      message: this.configurationService.inspect(rVt).policy ? D(6761, null) : D(6762, null),
      severity: ii.Warning,
      extensions: e,
      key: "disallowedExtensions:" + e.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => r.identifier.id.toLowerCase()).join("-")
    });
    const n = this.local.filter(r => r.enablementState === 6 && !r.isWorkspaceScoped);
    n.length && (n.some(r => r.local && r.local.manifest.engines?.vscode && (!Zut(r.local.manifest.engines.vscode, this.productService.version, this.productService.date) || WFi([...(r.local.manifest.enabledApiProposals ?? [])]))) ? t.push({
      message: D(6763, null),
      severity: ii.Warning,
      extensions: n,
      key: "incompatibleExtensions:" + n.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => `${r.identifier.id.toLowerCase()}@${r.local?.manifest.version}`).join("-")
    }) : t.push({
      message: D(6764, null),
      severity: ii.Warning,
      extensions: n,
      key: "invalidExtensions:" + n.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => `${r.identifier.id.toLowerCase()}@${r.local?.manifest.version}`).join("-")
    }));
    const i = this.local.filter(r => !!r.deprecationInfo && r.local && this.extensionEnablementService.isEnabled(r.local));
    return i.length && t.push({
      message: D(6765, null),
      severity: ii.Warning,
      extensions: i,
      key: "deprecatedExtensions:" + i.sort((r, s) => r.identifier.id.localeCompare(s.identifier.id)).map(r => r.identifier.id.toLowerCase()).join("-")
    }), t;
  }
  getExtensionsNotification() {
    return this.extensionsNotification;
  }
  resolveQueryText(t) {
    t = t.replace(/@web/g, `tag:"${_il}"`);
    const e = /\bext:([^\s]+)\b/g;
    return e.test(t) && (t = t.replace(e, (n, i) => {
      const s = (this.productService.extensionKeywords || {})[i] || [],
        o = this.languageService.guessLanguageIdByFilepathOrFirstLine(st.file(`.${i}`)),
        a = o && this.languageService.getLanguageName(o),
        l = a ? ` tag:"${a}"` : "";
      return `tag:"__ext_${i}" tag:"__ext_.${i}" ${s.map(c => `tag:"${c}"`).join(" ")}${l} tag:"${i}"`;
    })), t.substr(0, 350);
  }
  fromGallery(t, e) {
    let n = this.getInstalledExtensionMatchingGallery(t);
    return n || (n = this.instantiationService.createInstance(RQe, i => this.getExtensionState(i), i => this.getRuntimeState(i), void 0, void 0, t, void 0), n.setExtensionsControlManifest(e)), n;
  }
  getInstalledExtensionMatchingGallery(t) {
    for (const e of this.local) if (e.identifier.uuid) {
      if (e.identifier.uuid === t.identifier.uuid) return e;
    } else if (e.local?.source !== "resource" && Yc(e.identifier, t.identifier)) return e;
    return null;
  }
  getInstalledExtensionMatchingLocation(t) {
    return this.local.find(e => e.local && this.uriIdentityService.extUri.isEqualOrParent(t, e.local?.location)) ?? null;
  }
  async open(t, e) {
    if (typeof t == "string") {
      const n = t;
      t = this.installed.find(i => Yc(i.identifier, {
        id: n
      })) ?? (await this.getExtensions([{
        id: t
      }], Qs.None)).filter(i => this.galleryService.minMaxExtensionVersionFilter(i))[0];
    }
    if (!t) throw new Error(`Extension not found. ${t}`);
    await this.editorService.openEditor(this.instantiationService.createInstance(iSI, t), e, e?.sideByside ? _2 : hB);
  }
  async openSearch(t, e) {
    const n = (await this.viewsService.openViewContainer(w2l, !0))?.getViewPaneContainer();
    n.search(t), e || n.focus();
  }
  getExtensionRuntimeStatus(t) {
    const e = this.extensionService.getExtensionsStatus();
    for (const n of Object.keys(e)) if (Yc({
      id: n
    }, t.identifier)) return e[n];
  }
  async updateRunningExtensions(t = !1) {
    const e = [],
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
        const a = this.extensionService.extensions.find(l => Yc({
          id: l.identifier.value,
          uuid: l.uuid
        }, r.identifier));
        a && n.push(a.identifier.value), e.push(r.local);
      } else n.push(r.identifier.id);
    }
    for (const r of this.extensionService.extensions) r.isUnderDevelopment || i.some(s => Yc({
      id: r.identifier.value,
      uuid: r.uuid
    }, s.local?.identifier ?? s.identifier)) || n.push(r.identifier.value);
    (e.length || n.length) && (await this.extensionService.stopExtensionHosts(D(6766, null), t)) && (await this.extensionService.startExtensionHosts({
      toAdd: e,
      toRemove: n
    }), t && this.notificationService.notify({
      severity: ii.Info,
      message: D(6767, null),
      priority: $S.SILENT
    }));
  }
  getRuntimeState(t) {
    const e = t.state === 3,
      n = this.extensionService.extensions.find(s => Yc({
        id: s.identifier.value
      }, t.identifier)),
      i = this.extensionManagementServerService.remoteExtensionManagementServer ? "reloadWindow" : "restartExtensions",
      r = D(i === "reloadWindow" ? 6768 : 6769, null);
    if (e) {
      const s = n && this.extensionService.canRemoveExtension(n),
        o = n && (!t.server || t.server === this.extensionManagementServerService.getExtensionManagementServer(fKt(n))) && (!t.resourceExtension || this.uriIdentityService.extUri.isEqual(t.resourceExtension.location, n.extensionLocation));
      return !s && o && !n.isUnderDevelopment ? {
        action: i,
        reason: D(6770, null, r)
      } : void 0;
    }
    if (t.local) {
      const s = n && t.server === this.extensionManagementServerService.getExtensionManagementServer(fKt(n)),
        o = this.extensionEnablementService.isEnabled(t.local);
      if (n) {
        if (o) {
          if (this.extensionService.canAddExtension(kRn(t.local))) return;
          const a = this.extensionManagementServerService.getExtensionManagementServer(fKt(n));
          if (s) {
            if (!n.isUnderDevelopment && (t.version !== n.version || t.local.targetPlatform !== n.targetPlatform)) {
              const l = this.getProductCurrentVersion(),
                c = this.getProductUpdateVersion();
              if (c && !Zut(t.local.manifest.engines.vscode, l.vscodeVersion, l.date) && Zut(t.local.manifest.engines.vscode, c.vscodeVersion, c.date)) {
                const u = this.updateService.state;
                return u.type === "available for download" ? {
                  action: "downloadUpdate",
                  reason: D(6771, null, this.productService.nameLong)
                } : u.type === "downloaded" ? {
                  action: "applyUpdate",
                  reason: D(6772, null, this.productService.nameLong)
                } : u.type === "ready" ? {
                  action: "quitAndInstall",
                  reason: D(6773, null, this.productService.nameLong)
                } : void 0;
              }
              return {
                action: i,
                reason: D(6774, null, r)
              };
            }
            if (this.extensionsServers.length > 1) {
              const l = this.installed.filter(c => Yc(c.identifier, t.identifier) && c.server !== t.server)[0];
              if (l) {
                if (a === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnUI(t.local.manifest) && l.server === this.extensionManagementServerService.localExtensionManagementServer) return this.getPostEnableRuntimeState(t, i, D(6775, null, r));
                if (a === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(t.local.manifest) && l.server === this.extensionManagementServerService.remoteExtensionManagementServer) return this.getPostEnableRuntimeState(t, i, D(6776, null, r, this.extensionManagementServerService.remoteExtensionManagementServer?.label));
              }
            }
          } else {
            if (t.server === this.extensionManagementServerService.localExtensionManagementServer && a === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnUI(t.local.manifest)) return this.getPostEnableRuntimeState(t, i, D(6777, null, r));
            if (t.server === this.extensionManagementServerService.remoteExtensionManagementServer && a === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManifestPropertiesService.prefersExecuteOnWorkspace(t.local.manifest)) return this.getPostEnableRuntimeState(t, i, D(6778, null, r));
          }
          return;
        } else if (s) return {
          action: i,
          reason: D(6779, null, r)
        };
        return;
      } else {
        if (o && !this.extensionService.canAddExtension(kRn(t.local))) return this.getPostEnableRuntimeState(t, i, D(6780, null, r));
        const a = t.server ? t.server === this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer : this.extensionManagementServerService.localExtensionManagementServer : null;
        if (a && t.enablementState === 1) {
          const l = this.local.filter(c => Yc(c.identifier, t.identifier) && c.server === a)[0];
          if (l && l.local && this.extensionEnablementService.isEnabled(l.local)) return this.getPostEnableRuntimeState(t, i, D(6781, null, r));
        }
      }
    }
  }
  getPostEnableRuntimeState(t, e, n) {
    if (this.isExtensionAllowedToRunInWorkspace(t)) return {
      action: e,
      reason: n
    };
  }
  isExtensionAllowedToRunInWorkspace(t) {
    return YMs(t.identifier.id, {
      environmentService: this.workbenchEnvironmentService,
      storageService: this.storageService,
      checkGate: e => this.experimentService.checkFeatureGate(e, {
        disableExposureLog: !0
      })
    });
  }
  getPrimaryExtension(t) {
    if (t.length === 1) return t[0];
    const e = t.filter(o => o.local && this.extensionEnablementService.isEnabled(o.local));
    if (e.length === 1) return e[0];
    const n = e.length ? e : t,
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
    })), s || t[0];
  }
  getExtensionState(t) {
    if (this.installing.some(e => Yc(e.identifier, t.identifier) && (!t.server || e.server === t.server))) return 0;
    if (this.remoteExtensions) {
      const e = this.remoteExtensions.getExtensionState(t);
      if (e !== 3) return e;
    }
    if (this.webExtensions) {
      const e = this.webExtensions.getExtensionState(t);
      if (e !== 3) return e;
    }
    return this.localExtensions ? this.localExtensions.getExtensionState(t) : 3;
  }
  async checkForUpdates(t, e) {
    if (t ? this.logService.info(`[Extensions]: Checking for updates. Reason: ${t}`) : this.logService.trace("[Extensions]: Checking for updates"), !this.galleryService.isEnabled()) return;
    const n = [];
    if (this.localExtensions && n.push(this.localExtensions), this.remoteExtensions && n.push(this.remoteExtensions), this.webExtensions && n.push(this.webExtensions), !n.length) return;
    const i = [];
    for (const r of this.local) e && !r.isBuiltin || r.isBuiltin && !r.local?.pinned && (r.type === 0 || !r.local?.identifier.uuid) || r.local?.source !== "resource" && i.push({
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
      }, Qs.None);
      s.length && (await this.syncInstalledExtensionsWithGallery(s));
    }
  }
  async updateAll() {
    const t = [];
    return this.outdated.forEach(e => {
      e.gallery && t.push({
        extension: e.gallery,
        options: {
          operation: 3,
          installPreReleaseVersion: e.local?.isPreReleaseVersion || this.shouldPreferPreReleaseForExtension(e),
          profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
          isApplicationScoped: e.local?.isApplicationScoped,
          context: {
            [i4e]: !0
          }
        }
      });
    }), this.extensionManagementService.installGalleryExtensions(t);
  }
  async downloadVSIX(t, e) {
    let [n] = await this.galleryService.getExtensions([{
      id: t,
      preRelease: e
    }], {
      compatible: !0
    }, Qs.None);
    if (!n) throw new Error(D(6782, null, t));
    let i = n.properties.targetPlatform;
    const r = [];
    for (const o of n.allTargetPlatforms) o !== "unknown" && o !== "universal" && r.push({
      label: o === "undefined" ? D(6783, null) : vil(o),
      id: o
    });
    if (r.length) {
      const o = D(6784, null),
        a = await this.quickInputService.pick(r.sort((l, c) => l.label.localeCompare(c.label)), {
          placeHolder: o
        });
      if (!a) return;
      i = a.id;
    }
    i !== n.properties.targetPlatform && ([n] = await this.galleryService.getExtensions([{
      id: t,
      preRelease: e
    }], {
      compatible: !0,
      targetPlatform: i
    }, Qs.None));
    const s = await this.fileDialogService.showOpenDialog({
      title: D(6785, null),
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1,
      openLabel: D(6786, null)
    });
    s?.[0] && this.progressService.withProgress({
      location: 15
    }, async o => {
      o.report({
        message: D(6787, null)
      });
      const a = `${n.identifier.id}-${n.version}${i !== "undefined" && i !== "universal" && i !== "unknown" ? `-${i}` : ""}.vsix`;
      await this.galleryService.download(n, this.uriIdentityService.extUri.joinPath(s[0], a), 1), this.notificationService.info(D(6788, null));
    });
  }
  async syncInstalledExtensionsWithGallery(t) {
    const e = [];
    this.localExtensions && e.push(this.localExtensions), this.remoteExtensions && e.push(this.remoteExtensions), this.webExtensions && e.push(this.webExtensions), e.length && (await Promise.allSettled(e.map(n => n.syncInstalledExtensionsWithGallery(t, this.getProductVersion()))), this.outdated.length && (this.logService.info("Auto updating outdated extensions.", this.outdated.map(n => n.identifier.id).join(", ")), this.eventuallyAutoUpdateExtensions()));
  }
  isAutoCheckUpdatesEnabled() {
    return this.configurationService.getValue(T2l);
  }
  eventuallyCheckForUpdates(t = !1) {
    this.updatesCheckDelayer.cancel(), this.updatesCheckDelayer.trigger(async () => {
      this.isAutoCheckUpdatesEnabled() && (await this.checkForUpdates()), this.eventuallyCheckForUpdates();
    }, t ? 0 : this.getUpdatesCheckInterval()).then(void 0, e => null);
  }
  getUpdatesCheckInterval() {
    return this.productService.quality === "insider" && this.getProductUpdateVersion() ? 1e3 * 60 * 60 * 1 : t$n.UpdatesCheckInterval;
  }
  eventuallyAutoUpdateExtensions() {
    this.autoUpdateDelayer.trigger(() => this.autoUpdateExtensions()).then(void 0, t => null);
  }
  async autoUpdateBuiltinExtensions() {
    await this.checkForUpdates(void 0, !0);
    const t = this.outdated.filter(e => e.isBuiltin);
    await x_.settled(t.map(e => this.install(e, this.shouldPreferPreReleaseForExtension(e) ? {
      installPreReleaseVersion: !0
    } : void 0)));
  }
  async syncPinnedBuiltinExtensions() {
    const t = [];
    for (const e of this.local) e.isBuiltin && e.local?.pinned && e.local?.identifier.uuid && t.push({
      ...e.identifier,
      version: e.version
    });
    if (t.length) {
      const e = await this.galleryService.getExtensions(t, Qs.None);
      e.length && (await this.syncInstalledExtensionsWithGallery(e));
    }
  }
  async autoUpdateExtensions() {
    const t = [];
    for (const n of this.outdated) {
      if (!this.shouldAutoUpdateExtension(n)) {
        this.logService.info("Auto update disabled for extension", n.identifier.id);
        continue;
      }
      if (await this.shouldRequireConsentToUpdate(n)) {
        this.logService.info("Auto update consent required for extension", n.identifier.id);
        continue;
      }
      t.push(n);
    }
    if (!t.length) return;
    const e = this.getProductVersion();
    await x_.settled(t.map(n => (this.logService.info("Auto updating extension", n.identifier.id), this.install(n, this.shouldPreferPreReleaseForExtension(n) ? {
      installPreReleaseVersion: !0,
      productVersion: e
    } : {
      productVersion: e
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
          const t = this.updateService.state.update.productVersion;
          if (t && eQt(t)) return {
            version: t,
            date: this.updateService.state.update.timestamp ? new Date(this.updateService.state.update.timestamp).toISOString() : void 0,
            vscodeVersion: this.productService.vscodeVersion
          };
        }
    }
  }
  isCursorExtension(t) {
    return sSI.has(t.publisher.toLowerCase());
  }
  shouldPreferPreReleaseForExtension(t) {
    return t.local?.preRelease ? !0 : this.cursorAuthService.isAnysphereUser() && this.isCursorExtension(t);
  }
  shouldAutoUpdateExtension(t) {
    if (t.deprecationInfo?.disallowInstall) return !1;
    const e = this.getAutoUpdateValue();
    if (e === !1) {
      const i = this.getEnabledAutoUpdateExtensions(),
        r = t.identifier.id.toLowerCase();
      return !!(i.includes(r) || this.isAutoUpdateEnabledForPublisher(t.publisher) && !i.includes(`-${r}`));
    }
    return t.pinned || this.getDisabledAutoUpdateExtensions().includes(t.identifier.id.toLowerCase()) ? !1 : e === !0 ? !0 : e === "onlyEnabledExtensions" ? this.extensionEnablementService.isEnabledEnablementState(t.enablementState) : !1;
  }
  async shouldRequireConsentToUpdate(t) {
    if (t.outdated && !(t.local?.manifest.main || t.local?.manifest.browser) && t.gallery) {
      if (Ym(t.gallery.properties?.executesCode)) {
        if (!t.gallery.properties.executesCode) return;
      } else {
        const e = t instanceof RQe ? await t.getGalleryManifest() : await this.galleryService.getManifest(t.gallery, Qs.None);
        if (!e?.main && !e?.browser) return;
      }
      return D(6789, null, t.displayName);
    }
  }
  isAutoUpdateEnabledFor(t) {
    if (Zo(t)) {
      if (iVt.test(t)) throw new Error("Expected publisher string, found extension identifier");
      return this.isAutoUpdateEnabled() ? !0 : this.isAutoUpdateEnabledForPublisher(t);
    }
    return this.shouldAutoUpdateExtension(t);
  }
  isAutoUpdateEnabledForPublisher(t) {
    return this.getPublishersToAutoUpdate().includes(t.toLowerCase());
  }