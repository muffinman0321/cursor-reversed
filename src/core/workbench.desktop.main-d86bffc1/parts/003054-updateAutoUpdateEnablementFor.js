async updateAutoUpdateEnablementFor(e, t) {
    if (this.isAutoUpdateEnabled()) {
      if (ns(e)) throw new Error("Expected extension, found publisher string");
      const n = this.getDisabledAutoUpdateExtensions(),
        i = e.identifier.id.toLowerCase(),
        r = n.indexOf(i);
      t ? r !== -1 && n.splice(r, 1) : r === -1 && n.push(i), this.setDisabledAutoUpdateExtensions(n), t && e.local && e.pinned && (await this.extensionManagementService.updateMetadata(e.local, {
        pinned: !1
      })), this._onChange.fire(e);
    } else {
      const n = this.getEnabledAutoUpdateExtensions();
      if (ns(e)) {
        if (M0t.test(e)) throw new Error("Expected publisher string, found extension identifier");
        e = e.toLowerCase(), this.isAutoUpdateEnabledFor(e) !== t && (t ? n.push(e) : n.includes(e) && n.splice(n.indexOf(e), 1)), this.setEnabledAutoUpdateExtensions(n);
        for (const i of this.installed) i.publisher.toLowerCase() === e && this._onChange.fire(i);
      } else {
        const i = e.identifier.id.toLowerCase(),
          r = this.isAutoUpdateEnabledFor(e.publisher.toLowerCase()),
          s = n.includes(i),
          o = n.includes(`-${i}`);
        t ? (o && n.splice(n.indexOf(`-${i}`), 1), r ? s && n.splice(n.indexOf(i), 1) : s || n.push(i)) : (s && n.splice(n.indexOf(i), 1), r ? o || n.push(`-${i}`) : o && n.splice(n.indexOf(`-${i}`), 1)), this.setEnabledAutoUpdateExtensions(n), this._onChange.fire(e);
      }
    }
    t && this.autoUpdateExtensions();
  }
  onDidSelectedExtensionToAutoUpdateValueChange() {
    if (this.enabledAuotUpdateExtensionsValue !== this.getEnabledAutoUpdateExtensionsValue() || this.disabledAutoUpdateExtensionsValue !== this.getDisabledAutoUpdateExtensionsValue()) {
      const e = this.installed.filter(o => !o.isBuiltin),
        t = o => {
          const a = [],
            c = [];
          for (const l of o) this.shouldAutoUpdateExtension(l) ? a.push(l) : c.push(l);
          return [a, c];
        },
        [n, i] = t(e);
      this._enabledAutoUpdateExtensionsValue = void 0, this._disabledAutoUpdateExtensionsValue = void 0;
      const [r, s] = t(e);
      for (const o of n ?? []) s?.includes(o) && this._onChange.fire(o);
      for (const o of i ?? []) r?.includes(o) && this._onChange.fire(o);
    }
  }
  async canInstall(e) {
    if (!(e instanceof PFe)) return new Lc().appendText(k(6790, null));
    if (e.isMalicious) return new Lc().appendText(k(6791, null));
    if (e.deprecationInfo?.disallowInstall) return new Lc().appendText(k(6792, null));
    if (e.gallery) {
      if (!e.gallery.isSigned && (await this.extensionGalleryManifestService.getExtensionGalleryManifest())?.capabilities.signing?.allRepositorySigned) return new Lc().appendText(k(6793, null));
      const t = this.localExtensions ? await this.localExtensions.canInstall(e.gallery) : void 0;
      if (t === !0) return !0;
      const n = this.remoteExtensions ? await this.remoteExtensions.canInstall(e.gallery) : void 0;
      if (n === !0) return !0;
      const i = this.webExtensions ? await this.webExtensions.canInstall(e.gallery) : void 0;
      return i === !0 ? !0 : t ?? n ?? i ?? new Lc().appendText(k(6794, null, e.displayName ?? e.identifier.id));
    }
    return e.resourceExtension && (await this.extensionManagementService.canInstall(e.resourceExtension)) === !0 ? !0 : new Lc().appendText(k(6795, null, e.displayName ?? e.identifier.id));
  }
  async install(e, t = {}, n) {
    let i, r, s;
    if (e instanceof Ae) i = e;else {
      let o, a;
      if (ns(e) ? (r = this.local.find(c => Ao(c.identifier, {
        id: e
      })), r?.isBuiltin || (o = {
        id: e,
        version: t.version,
        preRelease: t.installPreReleaseVersion ?? this.preferPreReleases
      })) : e.gallery ? (r = e, a = e.gallery, t.version && t.version !== a?.version && (o = {
        id: r.identifier.id,
        version: t.version
      })) : e.resourceExtension && (r = e, i = e.resourceExtension), o) {
        const c = r?.server ? await r.server.extensionManagementService.getTargetPlatform() : void 0;
        a = (await this.galleryService.getExtensions([o], {
          targetPlatform: c
        }, ur.None)).at(0);
      }
      if (!r && a && (r = this.instantiationService.createInstance(PFe, c => this.getExtensionState(c), c => this.getRuntimeState(c), void 0, void 0, a, void 0), r.setExtensionsControlManifest(await this.extensionManagementService.getExtensionsControlManifest())), r?.isMalicious) throw new Error(k(6796, null));
      if (a) {
        if (t.installEverywhere) {
          s = [];
          const c = await this.extensionManagementService.getInstallableServers(a);
          for (const l of this.extensionsServers) c.includes(l.server) && !l.local.find(u => Ao(u.identifier, a.identifier)) && s.push(l.server);
        } else if (t.enable && r?.local && (s = [], r.enablementState === 1)) {
          const [c] = await this.extensionManagementService.getInstallableServers(a);
          c && s.push(c);
        }
      }
      if (!s || s.length) {
        if (!i) {
          if (!a) {
            const c = ns(e) ? e : e.identifier.id,
              l = await this.extensionGalleryManifestService.getExtensionGalleryManifest(),
              u = l ? bIe(l, "ReportIssueUri") : void 0,
              h = u ? k(6797, null, u.toString()) : "";
            if (t.version) {
              const p = k(6798, null, c, t.version);
              throw new xF(h ? `${p} ${h}` : p, "NotFound");
            } else {
              const p = k(6799, null, c);
              throw new xF(h ? `${p} ${h}` : p, "NotFound");
            }
          }
          i = a;
        }
        t.version && (t.installGivenVersion = !0), r?.isWorkspaceScoped && (t.isWorkspaceScoped = !0);
      }
    }
    if (i) {
      if (t.justification) {
        const o = [];
        if (o.push({
          label: ns(t.justification) || !t.justification.action ? k(6800, null) : k(6801, null, t.justification.action),
          run: () => !0
        }), r || o.push({
          label: k(6802, null),
          run: () => (this.open(r), !1)
        }), !(await this.dialogService.prompt({
          title: k(6803, null),
          message: r ? k(6804, null, r.displayName, r.publisherDisplayName) : k(6805, null),
          detail: ns(t.justification) ? t.justification : t.justification.reason,
          cancelButton: !0,
          buttons: o
        })).result) throw new Ml();
      }
      i instanceof Ae ? r = await this.doInstall(void 0, () => this.installFromVSIX(i, t), n) : r && (r.resourceExtension ? r = await this.doInstall(r, () => this.extensionManagementService.installResourceExtension(i, t), n) : r = await this.doInstall(r, () => this.installFromGallery(r, i, t, s), n));
    }
    if (!r) throw new Error(k(6806, null));
    if (t.enable) {
      if (r.enablementState === 10 || r.enablementState === 9) {
        if (t.justification && !(await this.dialogService.confirm({
          title: k(6807, null),
          message: k(6808, null, r.displayName),
          detail: ns(t.justification) ? t.justification : t.justification.reason,
          primaryButton: ns(t.justification) ? k(6809, null) : k(6810, null, t.justification.action)
        })).confirmed) throw new Ml();
        await this.setEnablement(r, r.enablementState === 10 ? 12 : 11);
      }
      await this.waitUntilExtensionIsEnabled(r);
    }
    return r;
  }
  async installInServer(e, t, n) {
    await this.doInstall(e, async () => {
      const i = e.local;
      if (!i) throw new Error("Extension not found");
      if (e.gallery || (e = (await this.getExtensions([{
        ...e.identifier,
        preRelease: i.preRelease
      }], ur.None))[0] ?? e), e.gallery) return t.extensionManagementService.installFromGallery(e.gallery, {
        installPreReleaseVersion: i.preRelease,
        ...n
      });
      const r = await t.extensionManagementService.getTargetPlatform();
      if (!RZi(i.targetPlatform, [i.targetPlatform], r)) throw new Error(k(6811, null, e.identifier.id));
      const s = await this.extensionManagementService.zip(i);
      try {
        return await t.extensionManagementService.install(s);
      } finally {
        try {
          await this.fileService.del(s);
        } catch (o) {
          this.logService.error(o);
        }
      }
    });
  }
  canSetLanguage(e) {
    return !(!Fl || !e.gallery || !QQt(e.gallery));
  }
  async setLanguage(e) {
    if (!this.canSetLanguage(e)) throw new Error("Can not set language");
    const t = QQt(e.gallery);
    if (t === nw) return;
    const n = e.gallery?.properties?.localizedLanguages?.[0];
    return this.localeService.setLocale({
      id: t,
      galleryExtension: e.gallery,
      extensionId: e.identifier.id,
      label: n ?? e.displayName
    });
  }
  setEnablement(e, t) {
    return e = Array.isArray(e) ? e : [e], this.promptAndSetEnablement(e, t);
  }
  async uninstall(e) {
    const t = e.local ? e : this.local.find(r => Ao(r.identifier, e.identifier));
    if (!t?.local) throw new Error("Missing local");
    const n = [{
      extension: t.local
    }];
    for (const r of this.getAllPackExtensionsToUninstall(t.local, this.local)) n.some(s => Ao(s.extension.identifier, r.identifier)) || n.push({
      extension: r
    });
    const i = [];
    for (const {
      extension: r
    } of n) for (const s of this.local) s.local && (Ao(s.identifier, r.identifier) || s.dependencies.length !== 0 && (r.manifest.extensionPack?.some(o => Ao({
      id: o
    }, s.identifier)) || i.some(o => o.extensionPack.some(a => Ao({
      id: a
    }, s.identifier))) || s.dependencies.some(o => Ao(r.identifier, {
      id: o
    })) && (i.push(s), n.push({
      extension: s.local
    }))));
    if (i.length) {
      const {
        result: r
      } = await this.dialogService.prompt({
        title: k(6812, null),
        type: _i.Warning,
        message: this.getErrorMessageForUninstallingAnExtensionWithDependents(t, i),
        buttons: [{
          label: k(6813, null),
          run: () => !0
        }],
        cancelButton: {
          run: () => !1
        }
      });
      if (!r) throw new Ml();
    }
    return this.withProgress({
      location: 5,
      title: k(6814, null),
      source: `${t.identifier.id}`
    }, () => this.extensionManagementService.uninstallExtensions(n).then(() => {}));
  }
  getAllPackExtensionsToUninstall(e, t, n = []) {
    if (n.some(r => Ao(r.identifier, e.identifier))) return [];
    n.push(e);
    const i = e.manifest.extensionPack ?? [];
    if (i.length) {
      const r = [];
      for (const o of t) o.local && !o.isBuiltin && i.some(a => Ao({
        id: a
      }, o.identifier)) && r.push(o.local);
      const s = [];
      for (const o of r) s.push(...this.getAllPackExtensionsToUninstall(o, t, n));
      return [...r, ...s];
    }
    return [];
  }
  getErrorMessageForUninstallingAnExtensionWithDependents(e, t) {
    return t.length === 1 ? k(6815, null, e.displayName, t[0].displayName) : t.length === 2 ? k(6816, null, e.displayName, t[0].displayName, t[1].displayName) : k(6817, null, e.displayName, t[0].displayName, t[1].displayName);
  }
  isExtensionIgnoredToSync(e) {
    return e.local ? !this.isInstalledExtensionSynced(e.local) : this.extensionsSyncManagementService.hasToNeverSyncExtension(e.identifier.id);
  }
  async togglePreRelease(e) {
    if (e.local) {
      if (e.preRelease !== e.isPreReleaseVersion) {
        await this.extensionManagementService.updateMetadata(e.local, {
          preRelease: !e.preRelease
        });
        return;
      }
      await this.install(e, {
        installPreReleaseVersion: !e.preRelease,
        preRelease: !e.preRelease
      });
    }
  }
  async toggleExtensionIgnoredToSync(e) {
    const t = this.isExtensionIgnoredToSync(e);
    e.local && t ? (e.local = await this.updateSynchronizingInstalledExtension(e.local, !0), this._onChange.fire(e)) : this.extensionsSyncManagementService.updateIgnoredExtensions(e.identifier.id, !t);
  }
  async toggleApplyExtensionToAllProfiles(e) {
    if (!e.local || BHi(e.local.manifest) || e.isBuiltin) return;
    const t = e.local.isApplicationScoped;
    await Promise.all(this.getAllExtensions().map(async n => {
      const i = n.local.find(r => Ao(r.identifier, e.identifier))?.local;
      i && i.isApplicationScoped === t && (await this.extensionManagementService.toggleAppliationScope(i, this.userDataProfileService.currentProfile.extensionsResource));
    }));
  }
  getAllExtensions() {
    const e = [];
    return this.localExtensions && e.push(this.localExtensions), this.remoteExtensions && e.push(this.remoteExtensions), this.webExtensions && e.push(this.webExtensions), e;
  }
  isInstalledExtensionSynced(e) {
    return e.isMachineScoped ? !1 : this.extensionsSyncManagementService.hasToAlwaysSyncExtension(e.identifier.id) ? !0 : !this.extensionsSyncManagementService.hasToNeverSyncExtension(e.identifier.id);
  }
  async updateSynchronizingInstalledExtension(e, t) {
    const n = !t;
    return e.isMachineScoped !== n && (e = await this.extensionManagementService.updateMetadata(e, {
      isMachineScoped: n
    })), t && this.extensionsSyncManagementService.updateIgnoredExtensions(e.identifier.id, !1), e;
  }
  doInstall(e, t, n) {
    const i = e ? k(6818, null, e.displayName) : k(6819, null);
    return this.withProgress({
      location: n ?? 5,
      title: i
    }, async () => {
      try {
        e && (this.installing.push(e), this._onChange.fire(e));
        const r = await t();
        return await this.waitAndGetInstalledExtension(r.identifier);
      } finally {
        e && (this.installing = this.installing.filter(r => r !== e), this._onChange.fire(void 0));
      }
    });
  }
  async installFromVSIX(e, t) {
    const n = await this.extensionManagementService.getManifest(e),
      i = this.local.find(r => Ao(r.identifier, {
        id: b4(n.publisher, n.name)
      }));
    return i && (t = t || {}, i.latestVersion === n.version ? t.pinned = i.local?.pinned || !this.shouldAutoUpdateExtension(i) : t.installGivenVersion = !0), this.extensionManagementService.installVSIX(e, n, t);
  }
  installFromGallery(e, t, n, i) {
    return n = n ?? {}, n.pinned = e.local?.pinned || !this.shouldAutoUpdateExtension(e), e.local && !i ? (n.productVersion = this.getProductVersion(), n.operation = 3, this.extensionManagementService.updateFromGallery(t, e.local, n)) : this.extensionManagementService.installFromGallery(t, n, i);
  }
  async waitAndGetInstalledExtension(e) {
    let t = this.local.find(n => Ao(n.identifier, e));
    if (t || (await It.toPromise(It.filter(this.onChange, n => !!n && this.local.some(i => Ao(i.identifier, e))))), t = this.local.find(n => Ao(n.identifier, e)), !t) throw new Error("Extension should have been installed");
    return t;
  }
  async waitUntilExtensionIsEnabled(e) {
    this.extensionService.extensions.find(t => Bu.equals(t.identifier, e.identifier.id)) || !e.local || !this.extensionService.canAddExtension(kit(e.local)) || (await new Promise((t, n) => {
      const i = this.extensionService.onDidChangeExtensions(() => {
        try {
          this.extensionService.extensions.find(r => Bu.equals(r.identifier, e.identifier.id)) && (i.dispose(), t());
        } catch (r) {
          n(r);
        }
      });
    }));
  }
  promptAndSetEnablement(e, t) {
    if (t === 11 || t === 12) {
      const i = this.getExtensionsRecursively(e, this.local, t, {
        dependencies: !0,
        pack: !0
      });
      return this.checkAndSetEnablement(e, i, t);
    } else {
      const i = this.getExtensionsRecursively(e, this.local, t, {
        dependencies: !1,
        pack: !0
      });
      return i.length ? this.checkAndSetEnablement(e, i, t) : this.checkAndSetEnablement(e, [], t);
    }
  }
  async checkAndSetEnablement(e, t, n) {
    const i = [...e, ...t];
    if (!(n === 11 || n === 12)) for (const s of e) {
      const o = this.getDependentsAfterDisablement(s, i, this.local);
      if (o.length) {
        const {
          result: a
        } = await this.dialogService.prompt({
          title: k(6820, null),
          type: _i.Warning,
          message: this.getDependentsErrorMessageForDisablement(s, i, o),
          buttons: [{
            label: k(6821, null),
            run: () => !0
          }],
          cancelButton: {
            run: () => !1
          }
        });
        if (!a) throw new Ml();
        await this.checkAndSetEnablement(o, [s], n);
      }
    }
    return this.doSetEnablement(i, n);
  }
  getExtensionsRecursively(e, t, n, i, r = []) {
    const s = e.filter(o => r.indexOf(o) === -1);
    if (s.length) {
      for (const a of s) r.push(a);
      const o = t.filter(a => {
        if (r.indexOf(a) !== -1) return !1;
        const c = n === 11 || n === 12,
          l = a.enablementState === 11 || a.enablementState === 12;
        return c === l ? !1 : (c || !a.isBuiltin) && (i.dependencies || i.pack) && e.some(u => i.dependencies && u.dependencies.some(h => Ao({
          id: h
        }, a.identifier)) || i.pack && u.extensionPack.some(h => Ao({
          id: h
        }, a.identifier)));
      });
      return o.length && o.push(...this.getExtensionsRecursively(o, t, n, i, r)), o;
    }
    return [];
  }
  getDependentsAfterDisablement(e, t, n) {
    return n.filter(i => i.dependencies.length === 0 || i === e || !this.extensionEnablementService.isEnabledEnablementState(i.enablementState) || t.indexOf(i) !== -1 ? !1 : i.dependencies.some(r => [e, ...t].some(s => Ao(s.identifier, {
      id: r
    }))));
  }
  getDependentsErrorMessageForDisablement(e, t, n) {
    for (const i of [e, ...t]) {
      const r = n.filter(s => s.dependencies.some(o => Ao({
        id: o
      }, i.identifier)));
      if (r.length) return this.getErrorMessageForDisablingAnExtensionWithDependents(i, r);
    }
    return "";
  }
  getErrorMessageForDisablingAnExtensionWithDependents(e, t) {
    return t.length === 1 ? k(6822, null, e.displayName, t[0].displayName) : t.length === 2 ? k(6823, null, e.displayName, t[0].displayName, t[1].displayName) : k(6824, null, e.displayName, t[0].displayName, t[1].displayName);
  }
  async doSetEnablement(e, t) {
    return await this.extensionEnablementService.setEnablement(e.map(n => n.local), t);
  }
  reportProgressFromOtherSources() {
    this.installed.some(e => e.state === 0 || e.state === 2) ? this._activityCallBack || this.withProgress({
      location: 5
    }, () => new Promise(e => this._activityCallBack = e)) : (this._activityCallBack?.(), this._activityCallBack = void 0);
  }
  withProgress(e, t) {
    return this.progressService.withProgress(e, async () => {
      const n = Vb(() => t());
      this.tasksInProgress.push(n);
      try {
        return await n;
      } finally {
        const i = this.tasksInProgress.indexOf(n);
        i !== -1 && this.tasksInProgress.splice(i, 1);
      }
    });
  }
  onError(e) {
    if (Ia(e)) return;
    const t = e && e.message || "";
    /getaddrinfo ENOTFOUND|getaddrinfo ENOENT|connect EACCES|connect ECONNREFUSED/.test(t) || this.notificationService.error(e);
  }
  handleURL(e, t) {
    return /^extension/.test(e.path) ? (this.onOpenExtensionUrl(e), Promise.resolve(!0)) : Promise.resolve(!1);
  }
  onOpenExtensionUrl(e) {
    const t = /^extension\/([^/]+)$/.exec(e.path);
    if (!t) return;
    const n = t[1];
    this.queryLocal().then(async i => {
      let r = i.find(s => Ao(s.identifier, {
        id: n
      }));
      r || ([r] = await this.getExtensions([{
        id: n
      }], {
        source: "uri"
      }, ur.None)), r && (await this.hostService.focus(rn), await this.open(r));
    }).then(void 0, i => this.onError(i));
  }
  getPublishersToAutoUpdate() {
    return this.getEnabledAutoUpdateExtensions().filter(e => !M0t.test(e));
  }
  getEnabledAutoUpdateExtensions() {
    try {
      const e = JSON.parse(this.enabledAuotUpdateExtensionsValue);
      if (Array.isArray(e)) return e;
    } catch {}
    return [];
  }
  setEnabledAutoUpdateExtensions(e) {
    this.enabledAuotUpdateExtensionsValue = JSON.stringify(e);
  }
  get enabledAuotUpdateExtensionsValue() {
    return this._enabledAutoUpdateExtensionsValue || (this._enabledAutoUpdateExtensionsValue = this.getEnabledAutoUpdateExtensionsValue()), this._enabledAutoUpdateExtensionsValue;
  }
  set enabledAuotUpdateExtensionsValue(e) {
    this.enabledAuotUpdateExtensionsValue !== e && (this._enabledAutoUpdateExtensionsValue = e, this.setEnabledAutoUpdateExtensionsValue(e));
  }
  getEnabledAutoUpdateExtensionsValue() {
    return this.storageService.get(DRa, -1, "[]");
  }
  setEnabledAutoUpdateExtensionsValue(e) {
    this.storageService.store(DRa, e, -1, 0);
  }
  getDisabledAutoUpdateExtensions() {
    try {
      const e = JSON.parse(this.disabledAutoUpdateExtensionsValue);
      if (Array.isArray(e)) return e;
    } catch {}
    return [];
  }
  setDisabledAutoUpdateExtensions(e) {
    this.disabledAutoUpdateExtensionsValue = JSON.stringify(e);
  }
  get disabledAutoUpdateExtensionsValue() {
    return this._disabledAutoUpdateExtensionsValue || (this._disabledAutoUpdateExtensionsValue = this.getDisabledAutoUpdateExtensionsValue()), this._disabledAutoUpdateExtensionsValue;
  }
  set disabledAutoUpdateExtensionsValue(e) {
    this.disabledAutoUpdateExtensionsValue !== e && (this._disabledAutoUpdateExtensionsValue = e, this.setDisabledAutoUpdateExtensionsValue(e));
  }
  getDisabledAutoUpdateExtensionsValue() {
    return this.storageService.get(PRa, -1, "[]");
  }
  setDisabledAutoUpdateExtensionsValue(e) {
    this.storageService.store(PRa, e, -1, 0);
  }
  getDismissedNotifications() {
    try {
      const e = JSON.parse(this.dismissedNotificationsValue);
      if (Array.isArray(e)) return e;
    } catch {}
    return [];
  }
  setDismissedNotifications(e) {
    this.dismissedNotificationsValue = JSON.stringify(e);
  }
  get dismissedNotificationsValue() {
    return this._dismissedNotificationsValue || (this._dismissedNotificationsValue = this.getDismissedNotificationsValue()), this._dismissedNotificationsValue;
  }
  set dismissedNotificationsValue(e) {
    this.dismissedNotificationsValue !== e && (this._dismissedNotificationsValue = e, this.setDismissedNotificationsValue(e));
  }
  getDismissedNotificationsValue() {
    return this.storageService.get(LRa, 0, "[]");
  }
  setDismissedNotificationsValue(e) {
    this.storageService.store(LRa, e, 0, 0);
  }