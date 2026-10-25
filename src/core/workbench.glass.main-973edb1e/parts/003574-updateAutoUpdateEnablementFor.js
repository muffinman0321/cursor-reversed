async updateAutoUpdateEnablementFor(t, e) {
    if (this.isAutoUpdateEnabled()) {
      if (Zo(t)) throw new Error("Expected extension, found publisher string");
      const n = this.getDisabledAutoUpdateExtensions(),
        i = t.identifier.id.toLowerCase(),
        r = n.indexOf(i);
      e ? r !== -1 && n.splice(r, 1) : r === -1 && n.push(i), this.setDisabledAutoUpdateExtensions(n), e && t.local && t.pinned && (await this.extensionManagementService.updateMetadata(t.local, {
        pinned: !1
      })), this._onChange.fire(t);
    } else {
      const n = this.getEnabledAutoUpdateExtensions();
      if (Zo(t)) {
        if (iVt.test(t)) throw new Error("Expected publisher string, found extension identifier");
        t = t.toLowerCase(), this.isAutoUpdateEnabledFor(t) !== e && (e ? n.push(t) : n.includes(t) && n.splice(n.indexOf(t), 1)), this.setEnabledAutoUpdateExtensions(n);
        for (const i of this.installed) i.publisher.toLowerCase() === t && this._onChange.fire(i);
      } else {
        const i = t.identifier.id.toLowerCase(),
          r = this.isAutoUpdateEnabledFor(t.publisher.toLowerCase()),
          s = n.includes(i),
          o = n.includes(`-${i}`);
        e ? (o && n.splice(n.indexOf(`-${i}`), 1), r ? s && n.splice(n.indexOf(i), 1) : s || n.push(i)) : (s && n.splice(n.indexOf(i), 1), r ? o || n.push(`-${i}`) : o && n.splice(n.indexOf(`-${i}`), 1)), this.setEnabledAutoUpdateExtensions(n), this._onChange.fire(t);
      }
    }
    e && this.autoUpdateExtensions();
  }
  onDidSelectedExtensionToAutoUpdateValueChange() {
    if (this.enabledAuotUpdateExtensionsValue !== this.getEnabledAutoUpdateExtensionsValue() || this.disabledAutoUpdateExtensionsValue !== this.getDisabledAutoUpdateExtensionsValue()) {
      const t = this.installed.filter(o => !o.isBuiltin),
        e = o => {
          const a = [],
            l = [];
          for (const c of o) this.shouldAutoUpdateExtension(c) ? a.push(c) : l.push(c);
          return [a, l];
        },
        [n, i] = e(t);
      this._enabledAutoUpdateExtensionsValue = void 0, this._disabledAutoUpdateExtensionsValue = void 0;
      const [r, s] = e(t);
      for (const o of n ?? []) s?.includes(o) && this._onChange.fire(o);
      for (const o of i ?? []) r?.includes(o) && this._onChange.fire(o);
    }
  }
  async canInstall(t) {
    if (!(t instanceof RQe)) return new zg().appendText(D(6790, null));
    if (t.isMalicious) return new zg().appendText(D(6791, null));
    if (t.deprecationInfo?.disallowInstall) return new zg().appendText(D(6792, null));
    if (t.gallery) {
      if (!t.gallery.isSigned && (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned) return new zg().appendText(D(6793, null));
      const e = this.localExtensions ? await this.localExtensions.canInstall(t.gallery) : void 0;
      if (e === !0) return !0;
      const n = this.remoteExtensions ? await this.remoteExtensions.canInstall(t.gallery) : void 0;
      if (n === !0) return !0;
      const i = this.webExtensions ? await this.webExtensions.canInstall(t.gallery) : void 0;
      return i === !0 ? !0 : e ?? n ?? i ?? new zg().appendText(D(6794, null, t.displayName ?? t.identifier.id));
    }
    return t.resourceExtension && (await this.extensionManagementService.canInstall(t.resourceExtension)) === !0 ? !0 : new zg().appendText(D(6795, null, t.displayName ?? t.identifier.id));
  }
  async install(t, e = {}, n) {
    let i, r, s;
    if (t instanceof st) i = t;else {
      let o, a;
      if (Zo(t) ? (r = this.local.find(l => Yc(l.identifier, {
        id: t
      })), r?.isBuiltin || (o = {
        id: t,
        version: e.version,
        preRelease: e.installPreReleaseVersion ?? this.preferPreReleases
      })) : t.gallery ? (r = t, a = t.gallery, e.version && e.version !== a?.version && (o = {
        id: r.identifier.id,
        version: e.version
      })) : t.resourceExtension && (r = t, i = t.resourceExtension), o) {
        const l = r?.server ? await r.server.extensionManagementService.getTargetPlatform() : void 0;
        a = (await this.galleryService.getExtensions([o], {
          targetPlatform: l
        }, Qs.None)).at(0);
      }
      if (!r && a && (r = this.instantiationService.createInstance(RQe, l => this.getExtensionState(l), l => this.getRuntimeState(l), void 0, void 0, a, void 0), r.setExtensionsControlManifest(await this.extensionManagementService.getExtensionsControlManifest())), r?.isMalicious) throw new Error(D(6796, null));
      if (a) {
        if (e.installEverywhere) {
          s = [];
          const l = await this.extensionManagementService.getInstallableServers(a);
          for (const c of this.extensionsServers) l.includes(c.server) && !c.local.find(u => Yc(u.identifier, a.identifier)) && s.push(c.server);
        } else if (e.enable && r?.local && (s = [], r.enablementState === 1)) {
          const [l] = await this.extensionManagementService.getInstallableServers(a);
          l && s.push(l);
        }
      }
      if (!s || s.length) {
        if (!i) {
          if (!a) {
            const l = Zo(t) ? t : t.identifier.id,
              c = await this.extensionGalleryManifestService.getExtensionGalleryManifest(),
              u = c ? GVe(c, "ReportIssueUri") : void 0,
              d = u ? D(6797, null, u.toString()) : "";
            if (e.version) {
              const h = D(6798, null, l, e.version);
              throw new GB(d ? `${h} ${d}` : h, "NotFound");
            } else {
              const h = D(6799, null, l);
              throw new GB(d ? `${h} ${d}` : h, "NotFound");
            }
          }
          i = a;
        }
        e.version && (e.installGivenVersion = !0), r?.isWorkspaceScoped && (e.isWorkspaceScoped = !0);
      }
    }
    if (i) {
      if (e.justification) {
        const o = [];
        if (o.push({
          label: Zo(e.justification) || !e.justification.action ? D(6800, null) : D(6801, null, e.justification.action),
          run: () => !0
        }), r || o.push({
          label: D(6802, null),
          run: () => (this.open(r), !1)
        }), !(await this.dialogService.prompt({
          title: D(6803, null),
          message: r ? D(6804, null, r.displayName, r.publisherDisplayName) : D(6805, null),
          detail: Zo(e.justification) ? e.justification : e.justification.reason,
          cancelButton: !0,
          buttons: o
        })).result) throw new Mc();
      }
      i instanceof st ? r = await this.doInstall(void 0, () => this.installFromVSIX(i, e), n) : r && (r.resourceExtension ? r = await this.doInstall(r, () => this.extensionManagementService.installResourceExtension(i, e), n) : r = await this.doInstall(r, () => this.installFromGallery(r, i, e, s), n));
    }
    if (!r) throw new Error(D(6806, null));
    if (e.enable) {
      if (r.enablementState === 10 || r.enablementState === 9) {
        if (e.justification && !(await this.dialogService.confirm({
          title: D(6807, null),
          message: D(6808, null, r.displayName),
          detail: Zo(e.justification) ? e.justification : e.justification.reason,
          primaryButton: Zo(e.justification) ? D(6809, null) : D(6810, null, e.justification.action)
        })).confirmed) throw new Mc();
        await this.setEnablement(r, r.enablementState === 10 ? 12 : 11);
      }
      await this.waitUntilExtensionIsEnabled(r);
    }
    return r;
  }
  async installInServer(t, e, n) {
    await this.doInstall(t, async () => {
      const i = t.local;
      if (!i) throw new Error("Extension not found");
      if (t.gallery || (t = (await this.getExtensions([{
        ...t.identifier,
        preRelease: i.preRelease
      }], Qs.None))[0] ?? t), t.gallery) return e.extensionManagementService.installFromGallery(t.gallery, {
        installPreReleaseVersion: i.preRelease,
        ...n
      });
      const r = await e.extensionManagementService.getTargetPlatform();
      if (!qrs(i.targetPlatform, [i.targetPlatform], r)) throw new Error(D(6811, null, t.identifier.id));
      const s = await this.extensionManagementService.zip(i);
      try {
        return await e.extensionManagementService.install(s);
      } finally {
        try {
          await this.fileService.del(s);
        } catch (o) {
          this.logService.error(o);
        }
      }
    });
  }
  canSetLanguage(t) {
    return !(!ih || !t.gallery || !qBc(t.gallery));
  }
  async setLanguage(t) {
    if (!this.canSetLanguage(t)) throw new Error("Can not set language");
    const e = qBc(t.gallery);
    if (e === oM) return;
    const n = t.gallery?.properties?.localizedLanguages?.[0];
    return this.localeService.setLocale({
      id: e,
      galleryExtension: t.gallery,
      extensionId: t.identifier.id,
      label: n ?? t.displayName
    });
  }
  setEnablement(t, e) {
    return t = Array.isArray(t) ? t : [t], this.promptAndSetEnablement(t, e);
  }
  async uninstall(t) {
    const e = t.local ? t : this.local.find(r => Yc(r.identifier, t.identifier));
    if (!e?.local) throw new Error("Missing local");
    const n = [{
      extension: e.local
    }];
    for (const r of this.getAllPackExtensionsToUninstall(e.local, this.local)) n.some(s => Yc(s.extension.identifier, r.identifier)) || n.push({
      extension: r
    });
    const i = [];
    for (const {
      extension: r
    } of n) for (const s of this.local) s.local && (Yc(s.identifier, r.identifier) || s.dependencies.length !== 0 && (r.manifest.extensionPack?.some(o => Yc({
      id: o
    }, s.identifier)) || i.some(o => o.extensionPack.some(a => Yc({
      id: a
    }, s.identifier))) || s.dependencies.some(o => Yc(r.identifier, {
      id: o
    })) && (i.push(s), n.push({
      extension: s.local
    }))));
    if (i.length) {
      const {
        result: r
      } = await this.dialogService.prompt({
        title: D(6812, null),
        type: ii.Warning,
        message: this.getErrorMessageForUninstallingAnExtensionWithDependents(e, i),
        buttons: [{
          label: D(6813, null),
          run: () => !0
        }],
        cancelButton: {
          run: () => !1
        }
      });
      if (!r) throw new Mc();
    }
    return this.withProgress({
      location: 5,
      title: D(6814, null),
      source: `${e.identifier.id}`
    }, () => this.extensionManagementService.uninstallExtensions(n).then(() => {}));
  }
  getAllPackExtensionsToUninstall(t, e, n = []) {
    if (n.some(r => Yc(r.identifier, t.identifier))) return [];
    n.push(t);
    const i = t.manifest.extensionPack ?? [];
    if (i.length) {
      const r = [];
      for (const o of e) o.local && !o.isBuiltin && i.some(a => Yc({
        id: a
      }, o.identifier)) && r.push(o.local);
      const s = [];
      for (const o of r) s.push(...this.getAllPackExtensionsToUninstall(o, e, n));
      return [...r, ...s];
    }
    return [];
  }
  getErrorMessageForUninstallingAnExtensionWithDependents(t, e) {
    return e.length === 1 ? D(6815, null, t.displayName, e[0].displayName) : e.length === 2 ? D(6816, null, t.displayName, e[0].displayName, e[1].displayName) : D(6817, null, t.displayName, e[0].displayName, e[1].displayName);
  }
  isExtensionIgnoredToSync(t) {
    return t.local ? !this.isInstalledExtensionSynced(t.local) : this.extensionsSyncManagementService.hasToNeverSyncExtension(t.identifier.id);
  }
  async togglePreRelease(t) {
    if (t.local) {
      if (t.preRelease !== t.isPreReleaseVersion) {
        await this.extensionManagementService.updateMetadata(t.local, {
          preRelease: !t.preRelease
        });
        return;
      }
      await this.install(t, {
        installPreReleaseVersion: !t.preRelease,
        preRelease: !t.preRelease
      });
    }
  }
  async toggleExtensionIgnoredToSync(t) {
    const e = this.isExtensionIgnoredToSync(t);
    t.local && e ? (t.local = await this.updateSynchronizingInstalledExtension(t.local, !0), this._onChange.fire(t)) : this.extensionsSyncManagementService.updateIgnoredExtensions(t.identifier.id, !e);
  }
  async toggleApplyExtensionToAllProfiles(t) {
    if (!t.local || uUa(t.local.manifest) || t.isBuiltin) return;
    const e = t.local.isApplicationScoped;
    await Promise.all(this.getAllExtensions().map(async n => {
      const i = n.local.find(r => Yc(r.identifier, t.identifier))?.local;
      i && i.isApplicationScoped === e && (await this.extensionManagementService.toggleAppliationScope(i, this.userDataProfileService.currentProfile.extensionsResource));
    }));
  }
  getAllExtensions() {
    const t = [];
    return this.localExtensions && t.push(this.localExtensions), this.remoteExtensions && t.push(this.remoteExtensions), this.webExtensions && t.push(this.webExtensions), t;
  }
  isInstalledExtensionSynced(t) {
    return t.isMachineScoped ? !1 : this.extensionsSyncManagementService.hasToAlwaysSyncExtension(t.identifier.id) ? !0 : !this.extensionsSyncManagementService.hasToNeverSyncExtension(t.identifier.id);
  }
  async updateSynchronizingInstalledExtension(t, e) {
    const n = !e;
    return t.isMachineScoped !== n && (t = await this.extensionManagementService.updateMetadata(t, {
      isMachineScoped: n
    })), e && this.extensionsSyncManagementService.updateIgnoredExtensions(t.identifier.id, !1), t;
  }
  doInstall(t, e, n) {
    const i = t ? D(6818, null, t.displayName) : D(6819, null);
    return this.withProgress({
      location: n ?? 5,
      title: i
    }, async () => {
      try {
        t && (this.installing.push(t), this._onChange.fire(t));
        const r = await e();
        return await this.waitAndGetInstalledExtension(r.identifier);
      } finally {
        t && (this.installing = this.installing.filter(r => r !== t), this._onChange.fire(void 0));
      }
    });
  }
  async installFromVSIX(t, e) {
    const n = await this.extensionManagementService.getManifest(t),
      i = this.local.find(r => Yc(r.identifier, {
        id: CG(n.publisher, n.name)
      }));
    return i && (e = e || {}, i.latestVersion === n.version ? e.pinned = i.local?.pinned || !this.shouldAutoUpdateExtension(i) : e.installGivenVersion = !0), this.extensionManagementService.installVSIX(t, n, e);
  }
  installFromGallery(t, e, n, i) {
    return n = n ?? {}, n.pinned = t.local?.pinned || !this.shouldAutoUpdateExtension(t), t.local && !i ? (n.productVersion = this.getProductVersion(), n.operation = 3, this.extensionManagementService.updateFromGallery(e, t.local, n)) : this.extensionManagementService.installFromGallery(e, n, i);
  }
  async waitAndGetInstalledExtension(t) {
    let e = this.local.find(n => Yc(n.identifier, t));
    if (e || (await sn.toPromise(sn.filter(this.onChange, n => !!n && this.local.some(i => Yc(i.identifier, t))))), e = this.local.find(n => Yc(n.identifier, t)), !e) throw new Error("Extension should have been installed");
    return e;
  }
  async waitUntilExtensionIsEnabled(t) {
    this.extensionService.extensions.find(e => am.equals(e.identifier, t.identifier.id)) || !t.local || !this.extensionService.canAddExtension(kRn(t.local)) || (await new Promise((e, n) => {
      const i = this.extensionService.onDidChangeExtensions(() => {
        try {
          this.extensionService.extensions.find(r => am.equals(r.identifier, t.identifier.id)) && (i.dispose(), e());
        } catch (r) {
          n(r);
        }
      });
    }));
  }
  promptAndSetEnablement(t, e) {
    if (e === 11 || e === 12) {
      const i = this.getExtensionsRecursively(t, this.local, e, {
        dependencies: !0,
        pack: !0
      });
      return this.checkAndSetEnablement(t, i, e);
    } else {
      const i = this.getExtensionsRecursively(t, this.local, e, {
        dependencies: !1,
        pack: !0
      });
      return i.length ? this.checkAndSetEnablement(t, i, e) : this.checkAndSetEnablement(t, [], e);
    }
  }
  async checkAndSetEnablement(t, e, n) {
    const i = [...t, ...e];
    if (!(n === 11 || n === 12)) for (const s of t) {
      const o = this.getDependentsAfterDisablement(s, i, this.local);
      if (o.length) {
        const {
          result: a
        } = await this.dialogService.prompt({
          title: D(6820, null),
          type: ii.Warning,
          message: this.getDependentsErrorMessageForDisablement(s, i, o),
          buttons: [{
            label: D(6821, null),
            run: () => !0
          }],
          cancelButton: {
            run: () => !1
          }
        });
        if (!a) throw new Mc();
        await this.checkAndSetEnablement(o, [s], n);
      }
    }
    return this.doSetEnablement(i, n);
  }
  getExtensionsRecursively(t, e, n, i, r = []) {
    const s = t.filter(o => r.indexOf(o) === -1);
    if (s.length) {
      for (const a of s) r.push(a);
      const o = e.filter(a => {
        if (r.indexOf(a) !== -1) return !1;
        const l = n === 11 || n === 12,
          c = a.enablementState === 11 || a.enablementState === 12;
        return l === c ? !1 : (l || !a.isBuiltin) && (i.dependencies || i.pack) && t.some(u => i.dependencies && u.dependencies.some(d => Yc({
          id: d
        }, a.identifier)) || i.pack && u.extensionPack.some(d => Yc({
          id: d
        }, a.identifier)));
      });
      return o.length && o.push(...this.getExtensionsRecursively(o, e, n, i, r)), o;
    }
    return [];
  }
  getDependentsAfterDisablement(t, e, n) {
    return n.filter(i => i.dependencies.length === 0 || i === t || !this.extensionEnablementService.isEnabledEnablementState(i.enablementState) || e.indexOf(i) !== -1 ? !1 : i.dependencies.some(r => [t, ...e].some(s => Yc(s.identifier, {
      id: r
    }))));
  }
  getDependentsErrorMessageForDisablement(t, e, n) {
    for (const i of [t, ...e]) {
      const r = n.filter(s => s.dependencies.some(o => Yc({
        id: o
      }, i.identifier)));
      if (r.length) return this.getErrorMessageForDisablingAnExtensionWithDependents(i, r);
    }
    return "";
  }
  getErrorMessageForDisablingAnExtensionWithDependents(t, e) {
    return e.length === 1 ? D(6822, null, t.displayName, e[0].displayName) : e.length === 2 ? D(6823, null, t.displayName, e[0].displayName, e[1].displayName) : D(6824, null, t.displayName, e[0].displayName, e[1].displayName);
  }
  async doSetEnablement(t, e) {
    return await this.extensionEnablementService.setEnablement(t.map(n => n.local), e);
  }
  reportProgressFromOtherSources() {
    this.installed.some(t => t.state === 0 || t.state === 2) ? this._activityCallBack || this.withProgress({
      location: 5
    }, () => new Promise(t => this._activityCallBack = t)) : (this._activityCallBack?.(), this._activityCallBack = void 0);
  }
  withProgress(t, e) {
    return this.progressService.withProgress(t, async () => {
      const n = XE(() => e());
      this.tasksInProgress.push(n);
      try {
        return await n;
      } finally {
        const i = this.tasksInProgress.indexOf(n);
        i !== -1 && this.tasksInProgress.splice(i, 1);
      }
    });
  }
  onError(t) {
    if (Ra(t)) return;
    const e = t && t.message || "";
    /getaddrinfo ENOTFOUND|getaddrinfo ENOENT|connect EACCES|connect ECONNREFUSED/.test(e) || this.notificationService.error(t);
  }
  handleURL(t, e) {
    return /^extension/.test(t.path) ? (this.onOpenExtensionUrl(t), Promise.resolve(!0)) : Promise.resolve(!1);
  }
  onOpenExtensionUrl(t) {
    const e = /^extension\/([^/]+)$/.exec(t.path);
    if (!e) return;
    const n = e[1];
    this.queryLocal().then(async i => {
      let r = i.find(s => Yc(s.identifier, {
        id: n
      }));
      r || ([r] = await this.getExtensions([{
        id: n
      }], {
        source: "uri"
      }, Qs.None)), r && (await this.hostService.focus(Ut), await this.open(r));
    }).then(void 0, i => this.onError(i));
  }
  getPublishersToAutoUpdate() {
    return this.getEnabledAutoUpdateExtensions().filter(t => !iVt.test(t));
  }
  getEnabledAutoUpdateExtensions() {
    try {
      const t = JSON.parse(this.enabledAuotUpdateExtensionsValue);
      if (Array.isArray(t)) return t;
    } catch {}
    return [];
  }
  setEnabledAutoUpdateExtensions(t) {
    this.enabledAuotUpdateExtensionsValue = JSON.stringify(t);
  }
  get enabledAuotUpdateExtensionsValue() {
    return this._enabledAutoUpdateExtensionsValue || (this._enabledAutoUpdateExtensionsValue = this.getEnabledAutoUpdateExtensionsValue()), this._enabledAutoUpdateExtensionsValue;
  }
  set enabledAuotUpdateExtensionsValue(t) {
    this.enabledAuotUpdateExtensionsValue !== t && (this._enabledAutoUpdateExtensionsValue = t, this.setEnabledAutoUpdateExtensionsValue(t));
  }
  getEnabledAutoUpdateExtensionsValue() {
    return this.storageService.get(sQc, -1, "[]");
  }
  setEnabledAutoUpdateExtensionsValue(t) {
    this.storageService.store(sQc, t, -1, 0);
  }
  getDisabledAutoUpdateExtensions() {
    try {
      const t = JSON.parse(this.disabledAutoUpdateExtensionsValue);
      if (Array.isArray(t)) return t;
    } catch {}
    return [];
  }
  setDisabledAutoUpdateExtensions(t) {
    this.disabledAutoUpdateExtensionsValue = JSON.stringify(t);
  }
  get disabledAutoUpdateExtensionsValue() {
    return this._disabledAutoUpdateExtensionsValue || (this._disabledAutoUpdateExtensionsValue = this.getDisabledAutoUpdateExtensionsValue()), this._disabledAutoUpdateExtensionsValue;
  }
  set disabledAutoUpdateExtensionsValue(t) {
    this.disabledAutoUpdateExtensionsValue !== t && (this._disabledAutoUpdateExtensionsValue = t, this.setDisabledAutoUpdateExtensionsValue(t));
  }
  getDisabledAutoUpdateExtensionsValue() {
    return this.storageService.get(oQc, -1, "[]");
  }
  setDisabledAutoUpdateExtensionsValue(t) {
    this.storageService.store(oQc, t, -1, 0);
  }
  getDismissedNotifications() {
    try {
      const t = JSON.parse(this.dismissedNotificationsValue);
      if (Array.isArray(t)) return t;
    } catch {}
    return [];
  }
  setDismissedNotifications(t) {
    this.dismissedNotificationsValue = JSON.stringify(t);
  }
  get dismissedNotificationsValue() {
    return this._dismissedNotificationsValue || (this._dismissedNotificationsValue = this.getDismissedNotificationsValue()), this._dismissedNotificationsValue;
  }
  set dismissedNotificationsValue(t) {
    this.dismissedNotificationsValue !== t && (this._dismissedNotificationsValue = t, this.setDismissedNotificationsValue(t));
  }
  getDismissedNotificationsValue() {
    return this.storageService.get(aQc, 0, "[]");
  }
  setDismissedNotificationsValue(t) {
    this.storageService.store(aQc, t, 0, 0);
  }