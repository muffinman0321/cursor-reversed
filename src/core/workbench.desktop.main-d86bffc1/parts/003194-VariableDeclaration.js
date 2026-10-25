var J3a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
    super(), this.extensionManagementServerService = e, this.extensionGalleryService = t, this.userDataProfileService = n, this.userDataProfilesService = i, this.configurationService = r, this.productService = s, this.downloadService = o, this.dialogService = a, this.workspaceTrustRequestService = c, this.extensionManifestPropertiesService = l, this.fileService = u, this.logService = h, this.instantiationService = p, this.extensionsScannerService = g, this.allowedExtensionsService = f, this.storageService = v, this._onInstallExtension = this._register(new be()), this._onDidInstallExtensions = this._register(new be()), this._onUninstallExtension = this._register(new be()), this._onDidUninstallExtension = this._register(new be()), this._onDidProfileAwareInstallExtensions = this._register(new be()), this._onDidProfileAwareUninstallExtension = this._register(new be()), this.servers = [], this.defaultTrustedPublishers = s.trustedExtensionPublishers ?? [], this.workspaceExtensionManagementService = this._register(this.instantiationService.createInstance(PDt)), this.onDidEnableExtensions = this.workspaceExtensionManagementService.onDidChangeInvalidExtensions, this.extensionManagementServerService.localExtensionManagementServer && this.servers.push(this.extensionManagementServerService.localExtensionManagementServer), this.extensionManagementServerService.remoteExtensionManagementServer && this.servers.push(this.extensionManagementServerService.remoteExtensionManagementServer), this.extensionManagementServerService.webExtensionManagementServer && this.servers.push(this.extensionManagementServerService.webExtensionManagementServer);
    const b = this._register(new Hre());
    this._register(b.add(this._onInstallExtension.event)), this.onInstallExtension = b.event;
    const y = this._register(new Hre());
    this._register(y.add(this._onDidInstallExtensions.event)), this.onDidInstallExtensions = y.event;
    const w = this._register(new Hre());
    this._register(w.add(this._onDidProfileAwareInstallExtensions.event)), this.onProfileAwareDidInstallExtensions = w.event;
    const E = this._register(new Hre());
    this._register(E.add(this._onUninstallExtension.event)), this.onUninstallExtension = E.event;
    const x = this._register(new Hre());
    this._register(x.add(this._onDidUninstallExtension.event)), this.onDidUninstallExtension = x.event;
    const A = this._register(new Hre());
    this._register(A.add(this._onDidProfileAwareUninstallExtension.event)), this.onProfileAwareDidUninstallExtension = A.event;
    const M = this._register(new Hre());
    this.onDidUpdateExtensionMetadata = M.event;
    const D = this._register(new Hre());
    this.onProfileAwareDidUpdateExtensionMetadata = D.event;
    const L = this._register(new Hre());
    this.onDidChangeProfile = L.event;
    for (const O of this.servers) this._register(b.add(It.map(O.extensionManagementService.onInstallExtension, F => ({
      ...F,
      server: O
    })))), this._register(y.add(O.extensionManagementService.onDidInstallExtensions)), this._register(w.add(O.extensionManagementService.onProfileAwareDidInstallExtensions)), this._register(E.add(It.map(O.extensionManagementService.onUninstallExtension, F => ({
      ...F,
      server: O
    })))), this._register(x.add(It.map(O.extensionManagementService.onDidUninstallExtension, F => ({
      ...F,
      server: O
    })))), this._register(A.add(It.map(O.extensionManagementService.onProfileAwareDidUninstallExtension, F => ({
      ...F,
      server: O
    })))), this._register(M.add(O.extensionManagementService.onDidUpdateExtensionMetadata)), this._register(D.add(O.extensionManagementService.onProfileAwareDidUpdateExtensionMetadata)), this._register(L.add(It.map(O.extensionManagementService.onDidChangeProfile, F => ({
      ...F,
      server: O
    }))));
    this._register(this.onProfileAwareDidInstallExtensions(O => {
      const F = new Map();
      for (const H of O) H.context?.[$Te] !== !0 && H.local && H.source && !Ae.isUri(H.source) && !this.isPublisherTrusted(H.source) && F.set(H.source.publisher, {
        publisher: H.source.publisher,
        publisherDisplayName: H.source.publisherDisplayName
      });
      F.size && this.trustPublishers(...F.values());
    }));
  }
  async getInstalled(e, t, n) {
    const i = [];
    return await Promise.all(this.servers.map(async r => {
      const s = await r.extensionManagementService.getInstalled(e, t, n);
      if (r === this.getWorkspaceExtensionsServer()) {
        const o = await this.getInstalledWorkspaceExtensions(!0);
        s.push(...o);
      }
      i.push(...s);
    })), i;
  }
  uninstall(e, t) {
    return this.uninstallExtensions([{
      extension: e,
      options: t
    }]);
  }
  async uninstallExtensions(e) {
    const t = [],
      n = new Map(),
      i = (a, c, l) => {
        let u = n.get(a);
        u || n.set(a, u = []), u.push({
          extension: c,
          options: l
        });
      };
    for (const {
      extension: a,
      options: c
    } of e) {
      if (a.isWorkspaceScoped) {
        t.push(a);
        continue;
      }
      const l = this.getServer(a);
      if (!l) throw new Error(`Invalid location ${a.location.toString()}`);
      if (i(l, a, c), this.servers.length > 1 && oLe(a.manifest)) {
        const u = this.servers.filter(h => h !== l);
        for (const h of u) {
          const g = (await h.extensionManagementService.getInstalled()).find(f => !f.isBuiltin && Ao(f.identifier, a.identifier));
          g && i(h, g, c);
        }
      }
    }
    const r = [];
    for (const a of t) r.push(this.uninstallExtensionFromWorkspace(a));
    for (const [a, c] of n.entries()) r.push(this.uninstallInServer(a, c));
    const o = (await Promise.allSettled(r)).filter(a => a.status === "rejected").map(a => a.reason);
    if (o.length) throw new Error(o.map(a => a.message).join(`
`));
  }
  async uninstallInServer(e, t) {
    if (e === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) for (const {
      extension: n
    } of t) {
      const r = (await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getInstalled(1)).filter(s => !this.extensionManifestPropertiesService.prefersExecuteOnUI(s.manifest) && s.manifest.extensionDependencies && s.manifest.extensionDependencies.some(o => Ao({
        id: o
      }, n.identifier)));
      if (r.length) throw new Error(this.getDependentsErrorMessage(n, r));
    }
    return e.extensionManagementService.uninstallExtensions(t);
  }
  getDependentsErrorMessage(e, t) {
    return t.length === 1 ? k(12619, null, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name) : t.length === 2 ? k(12620, null, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name) : k(12621, null, e.manifest.displayName || e.manifest.name, t[0].manifest.displayName || t[0].manifest.name, t[1].manifest.displayName || t[1].manifest.name);
  }
  updateMetadata(e, t) {
    const n = this.getServer(e);
    if (n) {
      const i = e.isApplicationScoped ? this.userDataProfilesService.defaultProfile : this.userDataProfileService.currentProfile;
      return n.extensionManagementService.updateMetadata(e, t, i.extensionsResource);
    }
    return Promise.reject(`Invalid location ${e.location.toString()}`);
  }
  async resetPinnedStateForAllUserExtensions(e) {
    await Promise.allSettled(this.servers.map(t => t.extensionManagementService.resetPinnedStateForAllUserExtensions(e)));
  }
  zip(e) {
    const t = this.getServer(e);
    return t ? t.extensionManagementService.zip(e) : Promise.reject(`Invalid location ${e.location.toString()}`);
  }
  download(e, t, n) {
    if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.download(e, t, n);
    throw new Error("Cannot download extension");
  }
  async install(e, t) {
    const n = await this.getManifest(e);
    return this.installVSIX(e, n, t);
  }
  async installVSIX(e, t, n) {
    const i = this.getServersToInstall(t);
    if (i?.length) {
      await this.checkForWorkspaceTrust(t, !1);
      const [r] = await Lm.settled(i.map(s => this.installVSIXInServer(e, s, n)));
      return r;
    }
    return Promise.reject("No Servers to Install");
  }
  getServersToInstall(e) {
    if (this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) return oLe(e) ? [this.extensionManagementServerService.localExtensionManagementServer, this.extensionManagementServerService.remoteExtensionManagementServer] : this.extensionManifestPropertiesService.prefersExecuteOnUI(e) ? [this.extensionManagementServerService.localExtensionManagementServer] : [this.extensionManagementServerService.remoteExtensionManagementServer];
    if (this.extensionManagementServerService.localExtensionManagementServer) return [this.extensionManagementServerService.localExtensionManagementServer];
    if (this.extensionManagementServerService.remoteExtensionManagementServer) return [this.extensionManagementServerService.remoteExtensionManagementServer];
  }
  async installFromLocation(e) {
    if (e.scheme === ft.file) {
      if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.installFromLocation(e, this.userDataProfileService.currentProfile.extensionsResource);
      throw new Error("Local extension management server is not found");
    }
    if (e.scheme === ft.vscodeRemote) {
      if (this.extensionManagementServerService.remoteExtensionManagementServer) return this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.installFromLocation(e, this.userDataProfileService.currentProfile.extensionsResource);
      throw new Error("Remote extension management server is not found");
    }
    if (!this.extensionManagementServerService.webExtensionManagementServer) throw new Error("Web extension management server is not found");
    return this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.installFromLocation(e, this.userDataProfileService.currentProfile.extensionsResource);
  }
  installVSIXInServer(e, t, n) {
    return t.extensionManagementService.install(e, n);
  }
  getManifest(e) {
    return e.scheme === ft.file && this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getManifest(e) : e.scheme === ft.file && this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getManifest(e) : e.scheme === ft.vscodeRemote && this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getManifest(e) : Promise.reject("No Servers");
  }
  async canInstall(e) {
    return Aew(e) ? this.canInstallGalleryExtension(e) : this.canInstallResourceExtension(e);
  }
  async canInstallGalleryExtension(e) {
    if (this.extensionManagementServerService.localExtensionManagementServer && (await this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.canInstall(e)) === !0) return !0;
    const t = await this.extensionGalleryService.getManifest(e, ur.None);
    return t ? this.extensionManagementServerService.remoteExtensionManagementServer && (await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.canInstall(e)) === !0 && this.extensionManifestPropertiesService.canExecuteOnWorkspace(t) || this.extensionManagementServerService.webExtensionManagementServer && (await this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.canInstall(e)) === !0 && this.extensionManifestPropertiesService.canExecuteOnWeb(t) ? !0 : new Lc().appendText(k(12623, null, e.displayName || e.name)) : new Lc().appendText(k(12622, null));
  }
  async canInstallResourceExtension(e) {
    return this.extensionManagementServerService.localExtensionManagementServer || this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWorkspace(e.manifest) || this.extensionManagementServerService.webExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWeb(e.manifest) ? !0 : new Lc().appendText(k(12624, null, e.manifest.displayName ?? e.identifier.id));
  }
  async updateFromGallery(e, t, n) {
    const i = this.getServer(t);
    if (!i) return Promise.reject(`Invalid location ${t.location.toString()}`);
    const r = [];
    if (oLe(t.manifest) ? r.push(...this.servers.filter(s => s !== this.extensionManagementServerService.webExtensionManagementServer)) : r.push(i), n = {
      ...(n || {}),
      isApplicationScoped: t.isApplicationScoped
    }, dm(n.donotVerifySignature)) {
      const s = this.shouldVerifyExtensionSignature();
      n = {
        ...n,
        donotVerifySignature: !s
      };
    }
    return !n.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(e.identifier.id) && (n = {
      ...n,
      donotVerifySignature: !0
    }), Lm.settled(r.map(s => s.extensionManagementService.installFromGallery(e, n))).then(([s]) => s);
  }
  async installGalleryExtensions(e) {
    const t = new Map(),
      n = new Map(),
      i = await Promise.all(e.map(async ({
        extension: r
      }) => {
        const s = await this.extensionGalleryService.getManifest(r, ur.None);
        if (!s) throw new Error(k(12625, null, r.displayName || r.name));
        return s;
      }));
    return e.some(r => r.options?.context?.[$Te] !== !0) && (await this.checkForTrustedPublishers(e.map((r, s) => ({
      extension: r.extension,
      manifest: i[s],
      checkForPackAndDependencies: !r.options?.donotIncludePackAndDependencies
    })))), await Promise.all(e.map(async ({
      extension: r,
      options: s
    }) => {
      try {
        const o = await this.extensionGalleryService.getManifest(r, ur.None);
        if (!o) throw new Error(k(12626, null, r.displayName || r.name));
        s?.context?.[uBn] !== "settingsSync" && (await this.checkForWorkspaceTrust(o, !1), s?.donotIncludePackAndDependencies || (await this.checkInstallingExtensionOnWeb(r, o)));
        const a = await this.getExtensionManagementServersToInstall(r, o);
        let c = s;
        if (dm(s?.donotVerifySignature)) {
          const l = this.shouldVerifyExtensionSignature();
          c = {
            ...(s || {}),
            donotVerifySignature: !l
          };
        }
        !c.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(r.identifier.id) && (c = {
          ...c,
          donotVerifySignature: !0
        });
        for (const l of a) {
          let u = n.get(l);
          u || n.set(l, u = []), u.push({
            extension: r,
            options: c
          });
        }
      } catch (o) {
        t.set(r.identifier.id.toLowerCase(), {
          identifier: r.identifier,
          source: r,
          error: o,
          operation: 2,
          profileLocation: s.profileLocation ?? this.userDataProfileService.currentProfile.extensionsResource
        });
      }
    })), await Promise.all([...n.entries()].map(async ([r, s]) => {
      const o = await r.extensionManagementService.installGalleryExtensions(s);
      for (const a of o) t.set(a.identifier.id.toLowerCase(), a);
    })), [...t.values()];
  }
  async installFromGallery(e, t, n) {
    const i = await this.extensionGalleryService.getManifest(e, ur.None);
    if (!i) throw new Error(k(12627, null, e.displayName || e.name));
    if (t?.context?.[$Te] !== !0 && (await this.checkForTrustedPublishers([{
      extension: e,
      manifest: i,
      checkForPackAndDependencies: !t?.donotIncludePackAndDependencies
    }])), t?.context?.[uBn] !== "settingsSync" && (await this.checkForWorkspaceTrust(i, !1), t?.donotIncludePackAndDependencies || (await this.checkInstallingExtensionOnWeb(e, i))), n = n?.length ? this.validServers(e, i, n) : await this.getExtensionManagementServersToInstall(e, i), t = {
      ...(t || {})
    }, dm(t?.donotVerifySignature)) {
      const r = this.shouldVerifyExtensionSignature();
      t = {
        ...(t || {}),
        donotVerifySignature: !r
      };
    }
    return !t.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(e.identifier.id) && (t = {
      ...t,
      donotVerifySignature: !0
    }), Lm.settled(n.map(r => r.extensionManagementService.installFromGallery(e, t))).then(([r]) => r);
  }
  shouldVerifyExtensionSignature() {
    return !1;
  }
  shouldSkipSignatureVerificationForExtension(e) {
    return e.toLowerCase().startsWith("anysphere.");
  }
  async getExtensions(e) {
    const t = await this.extensionsScannerService.scanMultipleExtensions(e, 1, {
        includeInvalid: !0
      }),
      n = [];
    return await Promise.all(t.map(async i => {
      const r = await this.workspaceExtensionManagementService.toLocalWorkspaceExtension(i);
      r && n.push({
        type: "resource",
        identifier: r.identifier,
        location: r.location,
        manifest: r.manifest,
        changelogUri: r.changelogUrl,
        readmeUri: r.readmeUrl
      });
    })), n;
  }
  getInstalledWorkspaceExtensionLocations() {
    return this.workspaceExtensionManagementService.getInstalledWorkspaceExtensionsLocations();
  }
  async getInstalledWorkspaceExtensions(e) {
    return this.workspaceExtensionManagementService.getInstalled(e);
  }
  async installResourceExtension(e, t) {
    if (!this.canInstallResourceExtension(e)) throw new Error("This extension cannot be installed in the current workspace.");
    if (!t.isWorkspaceScoped) return this.installFromLocation(e.location);
    this.logService.info(`Installing the extension ${e.identifier.id} from ${e.location.toString()} in workspace`);
    const n = this.getWorkspaceExtensionsServer();
    this._onInstallExtension.fire({
      identifier: e.identifier,
      source: e.location,
      server: n,
      applicationScoped: !1,
      profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
      workspaceScoped: !0
    });
    try {
      await this.checkForWorkspaceTrust(e.manifest, !0);
      const i = await this.workspaceExtensionManagementService.install(e);
      return this.logService.info(`Successfully installed the extension ${i.identifier.id} from ${e.location.toString()} in the workspace`), this._onDidInstallExtensions.fire([{
        identifier: i.identifier,
        source: e.location,
        operation: 2,
        applicationScoped: !1,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
        local: i,
        workspaceScoped: !0
      }]), i;
    } catch (i) {
      throw this.logService.error(`Failed to install the extension ${e.identifier.id} from ${e.location.toString()} in the workspace`, Wm(i)), this._onDidInstallExtensions.fire([{
        identifier: e.identifier,
        source: e.location,
        operation: 2,
        applicationScoped: !1,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
        error: i,
        workspaceScoped: !0
      }]), i;
    }
  }
  async getInstallableServers(e) {
    const t = await this.extensionGalleryService.getManifest(e, ur.None);
    return t ? this.getInstallableExtensionManagementServers(t) : Promise.reject(k(12628, null, e.displayName || e.name));
  }
  async uninstallExtensionFromWorkspace(e) {
    if (!e.isWorkspaceScoped) throw new Error("The extension is not a workspace extension");
    this.logService.info(`Uninstalling the workspace extension ${e.identifier.id} from ${e.location.toString()}`);
    const t = this.getWorkspaceExtensionsServer();
    this._onUninstallExtension.fire({
      identifier: e.identifier,
      server: t,
      applicationScoped: !1,
      workspaceScoped: !0,
      profileLocation: this.userDataProfileService.currentProfile.extensionsResource
    });
    try {
      await this.workspaceExtensionManagementService.uninstall(e), this.logService.info(`Successfully uninstalled the workspace extension ${e.identifier.id} from ${e.location.toString()}`), this._onDidUninstallExtension.fire({
        identifier: e.identifier,
        server: t,
        applicationScoped: !1,
        workspaceScoped: !0,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource
      });
    } catch (n) {
      throw this.logService.error(`Failed to uninstall the workspace extension ${e.identifier.id} from ${e.location.toString()}`, Wm(n)), this._onDidUninstallExtension.fire({
        identifier: e.identifier,
        server: t,
        error: n,
        applicationScoped: !1,
        workspaceScoped: !0,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource
      }), n;
    }
  }
  validServers(e, t, n) {
    const i = this.getInstallableExtensionManagementServers(t);
    for (const r of n) if (!i.includes(r)) {
      const s = new Error(k(12629, null, e.displayName || e.name, r.label));
      throw s.name = "Unsupported", s;
    }
    return n;
  }
  async getExtensionManagementServersToInstall(e, t) {
    const n = [];
    if (oLe(t)) n.push(...this.servers.filter(i => i !== this.extensionManagementServerService.webExtensionManagementServer));else {
      const [i] = this.getInstallableExtensionManagementServers(t);
      i && n.push(i);
    }
    if (!n.length) {
      const i = new Error(k(12630, null, e.displayName || e.name));
      throw i.name = "Unsupported", i;
    }
    return n;
  }
  getInstallableExtensionManagementServers(e) {
    if (this.servers.length === 1 && this.extensionManagementServerService.localExtensionManagementServer) return [this.extensionManagementServerService.localExtensionManagementServer];
    const t = [],
      n = this.extensionManifestPropertiesService.getExtensionKind(e);
    for (const i of n) i === "ui" && this.extensionManagementServerService.localExtensionManagementServer && t.push(this.extensionManagementServerService.localExtensionManagementServer), i === "workspace" && this.extensionManagementServerService.remoteExtensionManagementServer && t.push(this.extensionManagementServerService.remoteExtensionManagementServer), i === "web" && this.extensionManagementServerService.webExtensionManagementServer && t.push(this.extensionManagementServerService.webExtensionManagementServer);
    return this.extensionManagementServerService.localExtensionManagementServer && !t.includes(this.extensionManagementServerService.localExtensionManagementServer) && t.push(this.extensionManagementServerService.localExtensionManagementServer), t;
  }
  getExtensionsControlManifest() {
    return this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionManagementServerService.webExtensionManagementServer ? this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionGalleryService.getExtensionsControlManifest();
  }
  getServer(e) {
    return e.isWorkspaceScoped ? this.getWorkspaceExtensionsServer() : this.extensionManagementServerService.getExtensionManagementServer(e);
  }
  getWorkspaceExtensionsServer() {
    if (this.extensionManagementServerService.remoteExtensionManagementServer) return this.extensionManagementServerService.remoteExtensionManagementServer;
    if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer;
    if (this.extensionManagementServerService.webExtensionManagementServer) return this.extensionManagementServerService.webExtensionManagementServer;
    throw new Error("No extension server found");
  }
  async requestPublisherTrust(e) {
    const t = await Promise.all(e.map(async ({
      extension: n
    }) => {
      const i = await this.extensionGalleryService.getManifest(n, ur.None);
      if (!i) throw new Error(k(12631, null, n.displayName || n.name));
      return i;
    }));
    await this.checkForTrustedPublishers(e.map((n, i) => ({
      extension: n.extension,
      manifest: t[i],
      checkForPackAndDependencies: !n.options?.donotIncludePackAndDependencies
    })));
  }
  async checkForTrustedPublishers(e) {
    const t = [],
      n = [],
      i = [];
    for (const {
      extension: f,
      manifest: v,
      checkForPackAndDependencies: b
    } of e) !f.private && !this.isPublisherTrusted(f) && (t.push(f), n.push(v), b && i.push(v));
    if (!t.length) return;
    const r = i.length ? await this.getOtherUntrustedPublishers(i) : [],
      s = [...eg(t, f => f.publisher), ...r],
      o = s.filter(f => !f.publisherDomain?.verified),
      a = s.filter(f => f.publisherDomain?.verified),
      c = {
        label: s.length > 1 ? k(12632, null) : k(12633, null),
        run: () => {
          this.trustPublishers(...s.map(f => ({
            publisher: f.publisher,
            publisherDisplayName: f.publisherDisplayName
          })));
        }
      },
      l = {
        label: k(12634, null),
        run: () => {
          throw this.instantiationService.invokeFunction(f => f.get(Wn).executeCommand("vscode.open", Ae.parse("https://aka.ms/vscode-extension-security"))), new Ml();
        }
      },
      u = ({
        publisherDisplayName: f,
        publisherLink: v
      }) => v ? `[${f}](${v})` : f,
      h = "https://aka.ms/vscode-verify-publisher",
      p = s.length === 1 ? k(12635, null, s[0].publisherDisplayName) : s.length === 2 ? k(12636, null, s[0].publisherDisplayName, s[1].publisherDisplayName) : k(12637, null, s[0].publisherDisplayName, s.length - 1),
      g = new Lc("", {
        supportThemeIcons: !0,
        isTrusted: !0
      });
    if (t.length === 1) {
      const f = t[0],
        v = n[0];
      if (r.length) {
        g.appendMarkdown(k(12638, null, `[${f.displayName}](${f.detailsLink})`, u(f))), g.appendMarkdown("&nbsp;");
        const b = Ae.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([f.identifier.id, v.extensionPack?.length ? "extensionPack" : "dependencies"]))}`).toString();
        r.length === 1 ? g.appendMarkdown(k(12639, null, b, u(r[0]))) : g.appendMarkdown(k(12640, null, b, r.slice(0, r.length - 1).map(y => u(y)).join(", "), u(r[r.length - 1]))), g.appendMarkdown("&nbsp;"), g.appendMarkdown(k(12641, null));
      } else g.appendMarkdown(k(12642, null, `[${f.displayName}](${f.detailsLink})`, u(f)));
    } else g.appendMarkdown(k(12643, null, u(s[0]), u(s[s.length - 1])));
    if (a.length || o.length === 1) {
      for (const f of a) {
        g.appendText(`
`);
        const v = k(12644, null, u(f), `[$(link-external) ${Ae.parse(f.publisherDomain.link).authority}](${f.publisherDomain.link})`);
        g.appendMarkdown(`$(${_Qn.id})&nbsp;${v}`);
      }
      o.length && (g.appendText(`
`), o.length === 1 ? g.appendMarkdown(`$(${Oe.unverified.id})&nbsp;${k(12645, null, u(o[0]), h)}`) : g.appendMarkdown(`$(${Oe.unverified.id})&nbsp;${k(12646, null, o.slice(0, o.length - 1).map(f => u(f)).join(", "), u(o[o.length - 1]), h)}`));
    } else g.appendText(`
`), g.appendMarkdown(`$(${Oe.unverified.id})&nbsp;${k(12647, null, h)}`);
    g.appendText(`
`), s.length > 1 ? g.appendMarkdown(k(12648, null, this.productService.nameLong)) : g.appendMarkdown(k(12649, null, this.productService.nameLong)), await this.dialogService.prompt({
      message: p,
      type: Ws.Warning,
      buttons: [c, l],
      cancelButton: {
        run: () => {
          throw new Ml();
        }
      },
      custom: {
        markdownDetails: [{
          markdown: g,
          classes: ["extensions-management-publisher-trust-dialog"]
        }]
      }
    });
  }
  async getOtherUntrustedPublishers(e) {
    const t = new Set();
    for (const r of e) for (const s of [...(r.extensionPack ?? []), ...(r.extensionDependencies ?? [])]) {
      const [o] = s.split(".");
      o.toLowerCase() !== r.publisher.toLowerCase() && (this.isPublisherUserTrusted(o.toLowerCase()) || t.add(s.toLowerCase()));
    }
    if (!t.size) return [];
    const n = new Map();
    await this.getDependenciesAndPackedExtensionsRecursively([...t], n, ur.None);
    const i = new Map();
    for (const [, r] of n) r.private || this.isPublisherTrusted(r) || i.set(r.publisherDisplayName, r);
    return [...i.values()];
  }
  async getDependenciesAndPackedExtensionsRecursively(e, t, n, i = new Set()) {
    const r = eg(e.map(a => a.trim().toLowerCase())).filter(a => a && !t.has(a) && !i.has(a));
    if (!r.length) return;
    for (const a of r) i.add(a);
    const s = await this.extensionGalleryService.getExtensions(r.map(a => ({
      id: a
    })), n);
    for (const a of s) t.set(a.identifier.id.toLowerCase(), a);
    const o = [];
    for (const a of s) {
      if (iy(a.properties.dependencies)) for (const c of a.properties.dependencies) {
        const l = c.trim().toLowerCase();
        l && !t.has(l) && !i.has(l) && o.push(l);
      }
      if (iy(a.properties.extensionPack)) for (const c of a.properties.extensionPack) {
        const l = c.trim().toLowerCase();
        l && !t.has(l) && !i.has(l) && o.push(l);
      }
    }
    return this.getDependenciesAndPackedExtensionsRecursively(o, t, n, i);
  }
  async checkForWorkspaceTrust(e, t) {
    if (t || this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(e) === !1) {
      const n = [];
      if (n.push({
        label: k(12650, null),
        type: "ContinueWithTrust"
      }), t || n.push({
        label: k(12651, null),
        type: "ContinueWithoutTrust"
      }), n.push({
        label: k(12652, null),
        type: "Manage"
      }), (await this.workspaceTrustRequestService.requestWorkspaceTrust({
        message: k(12653, null),
        buttons: n
      })) === void 0) throw new Ml();
    }
  }
  async checkInstallingExtensionOnWeb(e, t) {
    if (this.servers.length !== 1 || this.servers[0] !== this.extensionManagementServerService.webExtensionManagementServer) return;
    const n = [];
    if (t.extensionPack?.length) {
      const g = await this.extensionGalleryService.getExtensions(t.extensionPack.map(f => ({
        id: f
      })), ur.None);
      for (const f of g) (await this.servers[0].extensionManagementService.canInstall(f)) !== !0 && n.push(f);
      if (n.length && n.length === g.length) throw new xF("Not supported in Web", "Unsupported");
    }
    const i = k(12654, null, this.productService.nameLong),
      r = this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(t),
      s = xLn(t.capabilities?.virtualWorkspaces),
      o = r === "limited" || !!s;
    if (!n.length && !o) return;
    const a = k(12655, null, e.displayName || e.identifier.id, i);
    let c,
      l = [],
      u;
    const h = {
        label: k(12656, null),
        run: () => {}
      },
      p = {
        label: k(12657, null),
        run: () => this.instantiationService.invokeFunction(g => g.get(Wn).executeCommand("extension.open", e.identifier.id, "extensionPack"))
      };
    n.length && o ? (c = a, u = `${s ? `${s}
` : ""}${k(12658, null)}`, l = [h, p]) : o ? (c = a, u = s || void 0, l = [h]) : (c = k(12659, null, e.displayName || e.identifier.id, i), l = [h, p]), await this.dialogService.prompt({
      type: Ws.Info,
      message: c,
      detail: u,
      buttons: l,
      cancelButton: {
        run: () => {
          throw new Ml();
        }
      }
    });
  }
  getTargetPlatform() {
    return this._targetPlatformPromise || (this._targetPlatformPromise = JAh(this.fileService, this.logService)), this._targetPlatformPromise;
  }
  async cleanUp() {
    await Promise.allSettled(this.servers.map(e => e.extensionManagementService.cleanUp()));
  }
  toggleAppliationScope(e, t) {
    const n = this.getServer(e);
    if (n) return n.extensionManagementService.toggleAppliationScope(e, t);
    throw new Error("Not Supported");
  }
  copyExtensions(e, t) {
    if (this.extensionManagementServerService.remoteExtensionManagementServer) throw new Error("Not Supported");
    return this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.copyExtensions(e, t) : this.extensionManagementServerService.webExtensionManagementServer ? this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.copyExtensions(e, t) : Promise.resolve();
  }
  registerParticipant() {
    throw new Error("Not Supported");
  }
  installExtensionsFromProfile(e, t, n) {
    throw new Error("Not Supported");
  }
  isPublisherTrusted(e) {
    const t = e.publisher.toLowerCase();
    return this.defaultTrustedPublishers.includes(t) || this.defaultTrustedPublishers.includes(e.publisherDisplayName.toLowerCase()) || this.allowedExtensionsService.allowedExtensionsConfigValue && this.allowedExtensionsService.isAllowed(e) ? !0 : this.isPublisherUserTrusted(t);
  }
  isPublisherUserTrusted(e) {
    return !!this.getTrustedPublishersFromStorage()[e];
  }
  getTrustedPublishers() {
    const e = this.getTrustedPublishersFromStorage();
    return Object.keys(e).map(t => e[t]);
  }
  trustPublishers(...e) {
    const t = this.getTrustedPublishersFromStorage();
    for (const n of e) t[n.publisher.toLowerCase()] = n;
    this.storageService.store(jMr, JSON.stringify(t), -1, 0);
  }
  untrustPublishers(...e) {
    const t = this.getTrustedPublishersFromStorage();
    for (const n of e) delete t[n.toLowerCase()];
    this.storageService.store(jMr, JSON.stringify(t), -1, 0);
  }
  getTrustedPublishersFromStorage() {
    const e = this.storageService.getObject(jMr, -1, {});
    return Array.isArray(e) ? (this.storageService.remove(jMr, -1), {}) : Object.keys(e).reduce((t, n) => (t[n.toLowerCase()] = e[n], t), {});
  }
  createImportInstallOptions(e) {
    return {
      ...e,
      context: {
        ...e?.context,
        [$Te]: !0
      }
    };
  }
  async computeExtensionHash(e) {
    let t = null;
    if (e.scheme === ft.vscodeRemote ? t = this.extensionManagementServerService.remoteExtensionManagementServer : t = this.extensionManagementServerService.localExtensionManagementServer, !t) return "";
    const n = t.extensionManagementService;
    if (!n.computeExtensionHash) return "";
    try {
      return await n.computeExtensionHash(e);
    } catch (i) {
      return this.logService.warn(`[ExtensionSigning] computeExtensionHash failed for ${e.toString()}:`, i), "";
    }
  }
};
J3a = re([C(0, qM), C(1, l0), C(2, Z_), C(3, zb), C(4, qt), C(5, Ko), C(6, bJt), C(7, Mc), C(8, cz), C(9, N4), C(10, Mi), C(11, Gn), C(12, wt), C(13, vti), C(14, c4), C(15, _n)], J3a);