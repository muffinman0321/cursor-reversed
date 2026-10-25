var jhu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(), this.extensionManagementServerService = t, this.extensionGalleryService = e, this.userDataProfileService = n, this.userDataProfilesService = i, this.configurationService = r, this.productService = s, this.downloadService = o, this.dialogService = a, this.workspaceTrustRequestService = l, this.extensionManifestPropertiesService = c, this.fileService = u, this.logService = d, this.instantiationService = h, this.extensionsScannerService = p, this.allowedExtensionsService = f, this.storageService = g, this._onInstallExtension = this._register(new Ze()), this._onDidInstallExtensions = this._register(new Ze()), this._onUninstallExtension = this._register(new Ze()), this._onDidUninstallExtension = this._register(new Ze()), this._onDidProfileAwareInstallExtensions = this._register(new Ze()), this._onDidProfileAwareUninstallExtension = this._register(new Ze()), this.servers = [], this.defaultTrustedPublishers = s.trustedExtensionPublishers ?? [], this.workspaceExtensionManagementService = this._register(this.instantiationService.createInstance($an)), this.onDidEnableExtensions = this.workspaceExtensionManagementService.onDidChangeInvalidExtensions, this.extensionManagementServerService.localExtensionManagementServer && this.servers.push(this.extensionManagementServerService.localExtensionManagementServer), this.extensionManagementServerService.remoteExtensionManagementServer && this.servers.push(this.extensionManagementServerService.remoteExtensionManagementServer), this.extensionManagementServerService.webExtensionManagementServer && this.servers.push(this.extensionManagementServerService.webExtensionManagementServer);
    const _ = this._register(new Tke());
    this._register(_.add(this._onInstallExtension.event)), this.onInstallExtension = _.event;
    const b = this._register(new Tke());
    this._register(b.add(this._onDidInstallExtensions.event)), this.onDidInstallExtensions = b.event;
    const y = this._register(new Tke());
    this._register(y.add(this._onDidProfileAwareInstallExtensions.event)), this.onProfileAwareDidInstallExtensions = y.event;
    const S = this._register(new Tke());
    this._register(S.add(this._onUninstallExtension.event)), this.onUninstallExtension = S.event;
    const k = this._register(new Tke());
    this._register(k.add(this._onDidUninstallExtension.event)), this.onDidUninstallExtension = k.event;
    const w = this._register(new Tke());
    this._register(w.add(this._onDidProfileAwareUninstallExtension.event)), this.onProfileAwareDidUninstallExtension = w.event;
    const T = this._register(new Tke());
    this.onDidUpdateExtensionMetadata = T.event;
    const I = this._register(new Tke());
    this.onProfileAwareDidUpdateExtensionMetadata = I.event;
    const A = this._register(new Tke());
    this.onDidChangeProfile = A.event;
    for (const P of this.servers) this._register(_.add(sn.map(P.extensionManagementService.onInstallExtension, M => ({
      ...M,
      server: P
    })))), this._register(b.add(P.extensionManagementService.onDidInstallExtensions)), this._register(y.add(P.extensionManagementService.onProfileAwareDidInstallExtensions)), this._register(S.add(sn.map(P.extensionManagementService.onUninstallExtension, M => ({
      ...M,
      server: P
    })))), this._register(k.add(sn.map(P.extensionManagementService.onDidUninstallExtension, M => ({
      ...M,
      server: P
    })))), this._register(w.add(sn.map(P.extensionManagementService.onProfileAwareDidUninstallExtension, M => ({
      ...M,
      server: P
    })))), this._register(T.add(P.extensionManagementService.onDidUpdateExtensionMetadata)), this._register(I.add(P.extensionManagementService.onProfileAwareDidUpdateExtensionMetadata)), this._register(A.add(sn.map(P.extensionManagementService.onDidChangeProfile, M => ({
      ...M,
      server: P
    }))));
    this._register(this.onProfileAwareDidInstallExtensions(P => {
      const M = new Map();
      for (const N of P) N.context?.[i4e] !== !0 && N.local && N.source && !st.isUri(N.source) && !this.isPublisherTrusted(N.source) && M.set(N.source.publisher, {
        publisher: N.source.publisher,
        publisherDisplayName: N.source.publisherDisplayName
      });
      M.size && this.trustPublishers(...M.values());
    }));
  }
  async getInstalled(t, e, n) {
    const i = [];
    return await Promise.all(this.servers.map(async r => {
      const s = await r.extensionManagementService.getInstalled(t, e, n);
      if (r === this.getWorkspaceExtensionsServer()) {
        const o = await this.getInstalledWorkspaceExtensions(!0);
        s.push(...o);
      }
      i.push(...s);
    })), i;
  }
  uninstall(t, e) {
    return this.uninstallExtensions([{
      extension: t,
      options: e
    }]);
  }
  async uninstallExtensions(t) {
    const e = [],
      n = new Map(),
      i = (a, l, c) => {
        let u = n.get(a);
        u || n.set(a, u = []), u.push({
          extension: l,
          options: c
        });
      };
    for (const {
      extension: a,
      options: l
    } of t) {
      if (a.isWorkspaceScoped) {
        e.push(a);
        continue;
      }
      const c = this.getServer(a);
      if (!c) throw new Error(`Invalid location ${a.location.toString()}`);
      if (i(c, a, l), this.servers.length > 1 && REn(a.manifest)) {
        const u = this.servers.filter(d => d !== c);
        for (const d of u) {
          const p = (await d.extensionManagementService.getInstalled()).find(f => !f.isBuiltin && Yc(f.identifier, a.identifier));
          p && i(d, p, l);
        }
      }
    }
    const r = [];
    for (const a of e) r.push(this.uninstallExtensionFromWorkspace(a));
    for (const [a, l] of n.entries()) r.push(this.uninstallInServer(a, l));
    const o = (await Promise.allSettled(r)).filter(a => a.status === "rejected").map(a => a.reason);
    if (o.length) throw new Error(o.map(a => a.message).join(`
`));
  }
  async uninstallInServer(t, e) {
    if (t === this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) for (const {
      extension: n
    } of e) {
      const r = (await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getInstalled(1)).filter(s => !this.extensionManifestPropertiesService.prefersExecuteOnUI(s.manifest) && s.manifest.extensionDependencies && s.manifest.extensionDependencies.some(o => Yc({
        id: o
      }, n.identifier)));
      if (r.length) throw new Error(this.getDependentsErrorMessage(n, r));
    }
    return t.extensionManagementService.uninstallExtensions(e);
  }
  getDependentsErrorMessage(t, e) {
    return e.length === 1 ? D(12619, null, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name) : e.length === 2 ? D(12620, null, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name) : D(12621, null, t.manifest.displayName || t.manifest.name, e[0].manifest.displayName || e[0].manifest.name, e[1].manifest.displayName || e[1].manifest.name);
  }
  updateMetadata(t, e) {
    const n = this.getServer(t);
    if (n) {
      const i = t.isApplicationScoped ? this.userDataProfilesService.defaultProfile : this.userDataProfileService.currentProfile;
      return n.extensionManagementService.updateMetadata(t, e, i.extensionsResource);
    }
    return Promise.reject(`Invalid location ${t.location.toString()}`);
  }
  async resetPinnedStateForAllUserExtensions(t) {
    await Promise.allSettled(this.servers.map(e => e.extensionManagementService.resetPinnedStateForAllUserExtensions(t)));
  }
  zip(t) {
    const e = this.getServer(t);
    return e ? e.extensionManagementService.zip(t) : Promise.reject(`Invalid location ${t.location.toString()}`);
  }
  download(t, e, n) {
    if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.download(t, e, n);
    throw new Error("Cannot download extension");
  }
  async install(t, e) {
    const n = await this.getManifest(t);
    return this.installVSIX(t, n, e);
  }
  async installVSIX(t, e, n) {
    const i = this.getServersToInstall(e);
    if (i?.length) {
      await this.checkForWorkspaceTrust(e, !1);
      const [r] = await x_.settled(i.map(s => this.installVSIXInServer(t, s, n)));
      return r;
    }
    return Promise.reject("No Servers to Install");
  }
  getServersToInstall(t) {
    if (this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) return REn(t) ? [this.extensionManagementServerService.localExtensionManagementServer, this.extensionManagementServerService.remoteExtensionManagementServer] : this.extensionManifestPropertiesService.prefersExecuteOnUI(t) ? [this.extensionManagementServerService.localExtensionManagementServer] : [this.extensionManagementServerService.remoteExtensionManagementServer];
    if (this.extensionManagementServerService.localExtensionManagementServer) return [this.extensionManagementServerService.localExtensionManagementServer];
    if (this.extensionManagementServerService.remoteExtensionManagementServer) return [this.extensionManagementServerService.remoteExtensionManagementServer];
  }
  async installFromLocation(t) {
    if (t.scheme === Mt.file) {
      if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.installFromLocation(t, this.userDataProfileService.currentProfile.extensionsResource);
      throw new Error("Local extension management server is not found");
    }
    if (t.scheme === Mt.vscodeRemote) {
      if (this.extensionManagementServerService.remoteExtensionManagementServer) return this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.installFromLocation(t, this.userDataProfileService.currentProfile.extensionsResource);
      throw new Error("Remote extension management server is not found");
    }
    if (!this.extensionManagementServerService.webExtensionManagementServer) throw new Error("Web extension management server is not found");
    return this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.installFromLocation(t, this.userDataProfileService.currentProfile.extensionsResource);
  }
  installVSIXInServer(t, e, n) {
    return e.extensionManagementService.install(t, n);
  }
  getManifest(t) {
    return t.scheme === Mt.file && this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getManifest(t) : t.scheme === Mt.file && this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getManifest(t) : t.scheme === Mt.vscodeRemote && this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getManifest(t) : Promise.reject("No Servers");
  }
  async canInstall(t) {
    return a8x(t) ? this.canInstallGalleryExtension(t) : this.canInstallResourceExtension(t);
  }
  async canInstallGalleryExtension(t) {
    if (this.extensionManagementServerService.localExtensionManagementServer && (await this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.canInstall(t)) === !0) return !0;
    const e = await this.extensionGalleryService.getManifest(t, Qs.None);
    return e ? this.extensionManagementServerService.remoteExtensionManagementServer && (await this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.canInstall(t)) === !0 && this.extensionManifestPropertiesService.canExecuteOnWorkspace(e) || this.extensionManagementServerService.webExtensionManagementServer && (await this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.canInstall(t)) === !0 && this.extensionManifestPropertiesService.canExecuteOnWeb(e) ? !0 : new zg().appendText(D(12623, null, t.displayName || t.name)) : new zg().appendText(D(12622, null));
  }
  async canInstallResourceExtension(t) {
    return this.extensionManagementServerService.localExtensionManagementServer || this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWorkspace(t.manifest) || this.extensionManagementServerService.webExtensionManagementServer && this.extensionManifestPropertiesService.canExecuteOnWeb(t.manifest) ? !0 : new zg().appendText(D(12624, null, t.manifest.displayName ?? t.identifier.id));
  }
  async updateFromGallery(t, e, n) {
    const i = this.getServer(e);
    if (!i) return Promise.reject(`Invalid location ${e.location.toString()}`);
    const r = [];
    if (REn(e.manifest) ? r.push(...this.servers.filter(s => s !== this.extensionManagementServerService.webExtensionManagementServer)) : r.push(i), n = {
      ...(n || {}),
      isApplicationScoped: e.isApplicationScoped
    }, Dv(n.donotVerifySignature)) {
      const s = this.shouldVerifyExtensionSignature();
      n = {
        ...n,
        donotVerifySignature: !s
      };
    }
    return !n.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(t.identifier.id) && (n = {
      ...n,
      donotVerifySignature: !0
    }), x_.settled(r.map(s => s.extensionManagementService.installFromGallery(t, n))).then(([s]) => s);
  }
  async installGalleryExtensions(t) {
    const e = new Map(),
      n = new Map(),
      i = await Promise.all(t.map(async ({
        extension: r
      }) => {
        const s = await this.extensionGalleryService.getManifest(r, Qs.None);
        if (!s) throw new Error(D(12625, null, r.displayName || r.name));
        return s;
      }));
    return t.some(r => r.options?.context?.[i4e] !== !0) && (await this.checkForTrustedPublishers(t.map((r, s) => ({
      extension: r.extension,
      manifest: i[s],
      checkForPackAndDependencies: !r.options?.donotIncludePackAndDependencies
    })))), await Promise.all(t.map(async ({
      extension: r,
      options: s
    }) => {
      try {
        const o = await this.extensionGalleryService.getManifest(r, Qs.None);
        if (!o) throw new Error(D(12626, null, r.displayName || r.name));
        s?.context?.[REi] !== "settingsSync" && (await this.checkForWorkspaceTrust(o, !1), s?.donotIncludePackAndDependencies || (await this.checkInstallingExtensionOnWeb(r, o)));
        const a = await this.getExtensionManagementServersToInstall(r, o);
        let l = s;
        if (Dv(s?.donotVerifySignature)) {
          const c = this.shouldVerifyExtensionSignature();
          l = {
            ...(s || {}),
            donotVerifySignature: !c
          };
        }
        !l.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(r.identifier.id) && (l = {
          ...l,
          donotVerifySignature: !0
        });
        for (const c of a) {
          let u = n.get(c);
          u || n.set(c, u = []), u.push({
            extension: r,
            options: l
          });
        }
      } catch (o) {
        e.set(r.identifier.id.toLowerCase(), {
          identifier: r.identifier,
          source: r,
          error: o,
          operation: 2,
          profileLocation: s.profileLocation ?? this.userDataProfileService.currentProfile.extensionsResource
        });
      }
    })), await Promise.all([...n.entries()].map(async ([r, s]) => {
      const o = await r.extensionManagementService.installGalleryExtensions(s);
      for (const a of o) e.set(a.identifier.id.toLowerCase(), a);
    })), [...e.values()];
  }
  async installFromGallery(t, e, n) {
    const i = await this.extensionGalleryService.getManifest(t, Qs.None);
    if (!i) throw new Error(D(12627, null, t.displayName || t.name));
    if (e?.context?.[i4e] !== !0 && (await this.checkForTrustedPublishers([{
      extension: t,
      manifest: i,
      checkForPackAndDependencies: !e?.donotIncludePackAndDependencies
    }])), e?.context?.[REi] !== "settingsSync" && (await this.checkForWorkspaceTrust(i, !1), e?.donotIncludePackAndDependencies || (await this.checkInstallingExtensionOnWeb(t, i))), n = n?.length ? this.validServers(t, i, n) : await this.getExtensionManagementServersToInstall(t, i), e = {
      ...(e || {})
    }, Dv(e?.donotVerifySignature)) {
      const r = this.shouldVerifyExtensionSignature();
      e = {
        ...(e || {}),
        donotVerifySignature: !r
      };
    }
    return !e.donotVerifySignature && this.shouldSkipSignatureVerificationForExtension(t.identifier.id) && (e = {
      ...e,
      donotVerifySignature: !0
    }), x_.settled(n.map(r => r.extensionManagementService.installFromGallery(t, e))).then(([r]) => r);
  }
  shouldVerifyExtensionSignature() {
    return !1;
  }
  shouldSkipSignatureVerificationForExtension(t) {
    return t.toLowerCase().startsWith("anysphere.");
  }
  async getExtensions(t) {
    const e = await this.extensionsScannerService.scanMultipleExtensions(t, 1, {
        includeInvalid: !0
      }),
      n = [];
    return await Promise.all(e.map(async i => {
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
  async getInstalledWorkspaceExtensions(t) {
    return this.workspaceExtensionManagementService.getInstalled(t);
  }
  async installResourceExtension(t, e) {
    if (!this.canInstallResourceExtension(t)) throw new Error("This extension cannot be installed in the current workspace.");
    if (!e.isWorkspaceScoped) return this.installFromLocation(t.location);
    this.logService.info(`Installing the extension ${t.identifier.id} from ${t.location.toString()} in workspace`);
    const n = this.getWorkspaceExtensionsServer();
    this._onInstallExtension.fire({
      identifier: t.identifier,
      source: t.location,
      server: n,
      applicationScoped: !1,
      profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
      workspaceScoped: !0
    });
    try {
      await this.checkForWorkspaceTrust(t.manifest, !0);
      const i = await this.workspaceExtensionManagementService.install(t);
      return this.logService.info(`Successfully installed the extension ${i.identifier.id} from ${t.location.toString()} in the workspace`), this._onDidInstallExtensions.fire([{
        identifier: i.identifier,
        source: t.location,
        operation: 2,
        applicationScoped: !1,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
        local: i,
        workspaceScoped: !0
      }]), i;
    } catch (i) {
      throw this.logService.error(`Failed to install the extension ${t.identifier.id} from ${t.location.toString()} in the workspace`, sg(i)), this._onDidInstallExtensions.fire([{
        identifier: t.identifier,
        source: t.location,
        operation: 2,
        applicationScoped: !1,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource,
        error: i,
        workspaceScoped: !0
      }]), i;
    }
  }
  async getInstallableServers(t) {
    const e = await this.extensionGalleryService.getManifest(t, Qs.None);
    return e ? this.getInstallableExtensionManagementServers(e) : Promise.reject(D(12628, null, t.displayName || t.name));
  }
  async uninstallExtensionFromWorkspace(t) {
    if (!t.isWorkspaceScoped) throw new Error("The extension is not a workspace extension");
    this.logService.info(`Uninstalling the workspace extension ${t.identifier.id} from ${t.location.toString()}`);
    const e = this.getWorkspaceExtensionsServer();
    this._onUninstallExtension.fire({
      identifier: t.identifier,
      server: e,
      applicationScoped: !1,
      workspaceScoped: !0,
      profileLocation: this.userDataProfileService.currentProfile.extensionsResource
    });
    try {
      await this.workspaceExtensionManagementService.uninstall(t), this.logService.info(`Successfully uninstalled the workspace extension ${t.identifier.id} from ${t.location.toString()}`), this._onDidUninstallExtension.fire({
        identifier: t.identifier,
        server: e,
        applicationScoped: !1,
        workspaceScoped: !0,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource
      });
    } catch (n) {
      throw this.logService.error(`Failed to uninstall the workspace extension ${t.identifier.id} from ${t.location.toString()}`, sg(n)), this._onDidUninstallExtension.fire({
        identifier: t.identifier,
        server: e,
        error: n,
        applicationScoped: !1,
        workspaceScoped: !0,
        profileLocation: this.userDataProfileService.currentProfile.extensionsResource
      }), n;
    }
  }
  validServers(t, e, n) {
    const i = this.getInstallableExtensionManagementServers(e);
    for (const r of n) if (!i.includes(r)) {
      const s = new Error(D(12629, null, t.displayName || t.name, r.label));
      throw s.name = "Unsupported", s;
    }
    return n;
  }
  async getExtensionManagementServersToInstall(t, e) {
    const n = [];
    if (REn(e)) n.push(...this.servers.filter(i => i !== this.extensionManagementServerService.webExtensionManagementServer));else {
      const [i] = this.getInstallableExtensionManagementServers(e);
      i && n.push(i);
    }
    if (!n.length) {
      const i = new Error(D(12630, null, t.displayName || t.name));
      throw i.name = "Unsupported", i;
    }
    return n;
  }
  getInstallableExtensionManagementServers(t) {
    if (this.servers.length === 1 && this.extensionManagementServerService.localExtensionManagementServer) return [this.extensionManagementServerService.localExtensionManagementServer];
    const e = [],
      n = this.extensionManifestPropertiesService.getExtensionKind(t);
    for (const i of n) i === "ui" && this.extensionManagementServerService.localExtensionManagementServer && e.push(this.extensionManagementServerService.localExtensionManagementServer), i === "workspace" && this.extensionManagementServerService.remoteExtensionManagementServer && e.push(this.extensionManagementServerService.remoteExtensionManagementServer), i === "web" && this.extensionManagementServerService.webExtensionManagementServer && e.push(this.extensionManagementServerService.webExtensionManagementServer);
    return this.extensionManagementServerService.localExtensionManagementServer && !e.includes(this.extensionManagementServerService.localExtensionManagementServer) && e.push(this.extensionManagementServerService.localExtensionManagementServer), e;
  }
  getExtensionsControlManifest() {
    return this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionManagementServerService.remoteExtensionManagementServer ? this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionManagementServerService.webExtensionManagementServer ? this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.getExtensionsControlManifest() : this.extensionGalleryService.getExtensionsControlManifest();
  }
  getServer(t) {
    return t.isWorkspaceScoped ? this.getWorkspaceExtensionsServer() : this.extensionManagementServerService.getExtensionManagementServer(t);
  }
  getWorkspaceExtensionsServer() {
    if (this.extensionManagementServerService.remoteExtensionManagementServer) return this.extensionManagementServerService.remoteExtensionManagementServer;
    if (this.extensionManagementServerService.localExtensionManagementServer) return this.extensionManagementServerService.localExtensionManagementServer;
    if (this.extensionManagementServerService.webExtensionManagementServer) return this.extensionManagementServerService.webExtensionManagementServer;
    throw new Error("No extension server found");
  }
  async requestPublisherTrust(t) {
    const e = await Promise.all(t.map(async ({
      extension: n
    }) => {
      const i = await this.extensionGalleryService.getManifest(n, Qs.None);
      if (!i) throw new Error(D(12631, null, n.displayName || n.name));
      return i;
    }));
    await this.checkForTrustedPublishers(t.map((n, i) => ({
      extension: n.extension,
      manifest: e[i],
      checkForPackAndDependencies: !n.options?.donotIncludePackAndDependencies
    })));
  }
  async checkForTrustedPublishers(t) {
    const e = [],
      n = [],
      i = [];
    for (const {
      extension: f,
      manifest: g,
      checkForPackAndDependencies: _
    } of t) !f.private && !this.isPublisherTrusted(f) && (e.push(f), n.push(g), _ && i.push(g));
    if (!e.length) return;
    const r = i.length ? await this.getOtherUntrustedPublishers(i) : [],
      s = [...Tk(e, f => f.publisher), ...r],
      o = s.filter(f => !f.publisherDomain?.verified),
      a = s.filter(f => f.publisherDomain?.verified),
      l = {
        label: s.length > 1 ? D(12632, null) : D(12633, null),
        run: () => {
          this.trustPublishers(...s.map(f => ({
            publisher: f.publisher,
            publisherDisplayName: f.publisherDisplayName
          })));
        }
      },
      c = {
        label: D(12634, null),
        run: () => {
          throw this.instantiationService.invokeFunction(f => f.get(sr).executeCommand("vscode.open", st.parse("https://aka.ms/vscode-extension-security"))), new Mc();
        }
      },
      u = ({
        publisherDisplayName: f,
        publisherLink: g
      }) => g ? `[${f}](${g})` : f,
      d = "https://aka.ms/vscode-verify-publisher",
      h = s.length === 1 ? D(12635, null, s[0].publisherDisplayName) : s.length === 2 ? D(12636, null, s[0].publisherDisplayName, s[1].publisherDisplayName) : D(12637, null, s[0].publisherDisplayName, s.length - 1),
      p = new zg("", {
        supportThemeIcons: !0,
        isTrusted: !0
      });
    if (e.length === 1) {
      const f = e[0],
        g = n[0];
      if (r.length) {
        p.appendMarkdown(D(12638, null, `[${f.displayName}](${f.detailsLink})`, u(f))), p.appendMarkdown("&nbsp;");
        const _ = st.parse(`command:extension.open?${encodeURIComponent(JSON.stringify([f.identifier.id, g.extensionPack?.length ? "extensionPack" : "dependencies"]))}`).toString();
        r.length === 1 ? p.appendMarkdown(D(12639, null, _, u(r[0]))) : p.appendMarkdown(D(12640, null, _, r.slice(0, r.length - 1).map(b => u(b)).join(", "), u(r[r.length - 1]))), p.appendMarkdown("&nbsp;"), p.appendMarkdown(D(12641, null));
      } else p.appendMarkdown(D(12642, null, `[${f.displayName}](${f.detailsLink})`, u(f)));
    } else p.appendMarkdown(D(12643, null, u(s[0]), u(s[s.length - 1])));
    if (a.length || o.length === 1) {
      for (const f of a) {
        p.appendText(`
`);
        const g = D(12644, null, u(f), `[$(link-external) ${st.parse(f.publisherDomain.link).authority}](${f.publisherDomain.link})`);
        p.appendMarkdown(`$(${o8x.id})&nbsp;${g}`);
      }
      o.length && (p.appendText(`
`), o.length === 1 ? p.appendMarkdown(`$(${yt.unverified.id})&nbsp;${D(12645, null, u(o[0]), d)}`) : p.appendMarkdown(`$(${yt.unverified.id})&nbsp;${D(12646, null, o.slice(0, o.length - 1).map(f => u(f)).join(", "), u(o[o.length - 1]), d)}`));
    } else p.appendText(`
`), p.appendMarkdown(`$(${yt.unverified.id})&nbsp;${D(12647, null, d)}`);
    p.appendText(`
`), s.length > 1 ? p.appendMarkdown(D(12648, null, this.productService.nameLong)) : p.appendMarkdown(D(12649, null, this.productService.nameLong)), await this.dialogService.prompt({
      message: h,
      type: Wa.Warning,
      buttons: [l, c],
      cancelButton: {
        run: () => {
          throw new Mc();
        }
      },
      custom: {
        markdownDetails: [{
          markdown: p,
          classes: ["extensions-management-publisher-trust-dialog"]
        }]
      }
    });
  }
  async getOtherUntrustedPublishers(t) {
    const e = new Set();
    for (const r of t) for (const s of [...(r.extensionPack ?? []), ...(r.extensionDependencies ?? [])]) {
      const [o] = s.split(".");
      o.toLowerCase() !== r.publisher.toLowerCase() && (this.isPublisherUserTrusted(o.toLowerCase()) || e.add(s.toLowerCase()));
    }
    if (!e.size) return [];
    const n = new Map();
    await this.getDependenciesAndPackedExtensionsRecursively([...e], n, Qs.None);
    const i = new Map();
    for (const [, r] of n) r.private || this.isPublisherTrusted(r) || i.set(r.publisherDisplayName, r);
    return [...i.values()];
  }
  async getDependenciesAndPackedExtensionsRecursively(t, e, n, i = new Set()) {
    const r = Tk(t.map(a => a.trim().toLowerCase())).filter(a => a && !e.has(a) && !i.has(a));
    if (!r.length) return;
    for (const a of r) i.add(a);
    const s = await this.extensionGalleryService.getExtensions(r.map(a => ({
      id: a
    })), n);
    for (const a of s) e.set(a.identifier.id.toLowerCase(), a);
    const o = [];
    for (const a of s) {
      if (TC(a.properties.dependencies)) for (const l of a.properties.dependencies) {
        const c = l.trim().toLowerCase();
        c && !e.has(c) && !i.has(c) && o.push(c);
      }
      if (TC(a.properties.extensionPack)) for (const l of a.properties.extensionPack) {
        const c = l.trim().toLowerCase();
        c && !e.has(c) && !i.has(c) && o.push(c);
      }
    }
    return this.getDependenciesAndPackedExtensionsRecursively(o, e, n, i);
  }
  async checkForWorkspaceTrust(t, e) {
    if (e || this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(t) === !1) {
      const n = [];
      if (n.push({
        label: D(12650, null),
        type: "ContinueWithTrust"
      }), e || n.push({
        label: D(12651, null),
        type: "ContinueWithoutTrust"
      }), n.push({
        label: D(12652, null),
        type: "Manage"
      }), (await this.workspaceTrustRequestService.requestWorkspaceTrust({
        message: D(12653, null),
        buttons: n
      })) === void 0) throw new Mc();
    }
  }
  async checkInstallingExtensionOnWeb(t, e) {
    if (this.servers.length !== 1 || this.servers[0] !== this.extensionManagementServerService.webExtensionManagementServer) return;
    const n = [];
    if (e.extensionPack?.length) {
      const p = await this.extensionGalleryService.getExtensions(e.extensionPack.map(f => ({
        id: f
      })), Qs.None);
      for (const f of p) (await this.servers[0].extensionManagementService.canInstall(f)) !== !0 && n.push(f);
      if (n.length && n.length === p.length) throw new GB("Not supported in Web", "Unsupported");
    }
    const i = D(12654, null, this.productService.nameLong),
      r = this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(e),
      s = Ggk(e.capabilities?.virtualWorkspaces),
      o = r === "limited" || !!s;
    if (!n.length && !o) return;
    const a = D(12655, null, t.displayName || t.identifier.id, i);
    let l,
      c = [],
      u;
    const d = {
        label: D(12656, null),
        run: () => {}
      },
      h = {
        label: D(12657, null),
        run: () => this.instantiationService.invokeFunction(p => p.get(sr).executeCommand("extension.open", t.identifier.id, "extensionPack"))
      };
    n.length && o ? (l = a, u = `${s ? `${s}
` : ""}${D(12658, null)}`, c = [d, h]) : o ? (l = a, u = s || void 0, c = [d]) : (l = D(12659, null, t.displayName || t.identifier.id, i), c = [d, h]), await this.dialogService.prompt({
      type: Wa.Info,
      message: l,
      detail: u,
      buttons: c,
      cancelButton: {
        run: () => {
          throw new Mc();
        }
      }
    });
  }
  getTargetPlatform() {
    return this._targetPlatformPromise || (this._targetPlatformPromise = Kwf(this.fileService, this.logService)), this._targetPlatformPromise;
  }
  async cleanUp() {
    await Promise.allSettled(this.servers.map(t => t.extensionManagementService.cleanUp()));
  }
  toggleAppliationScope(t, e) {
    const n = this.getServer(t);
    if (n) return n.extensionManagementService.toggleAppliationScope(t, e);
    throw new Error("Not Supported");
  }
  copyExtensions(t, e) {
    if (this.extensionManagementServerService.remoteExtensionManagementServer) throw new Error("Not Supported");
    return this.extensionManagementServerService.localExtensionManagementServer ? this.extensionManagementServerService.localExtensionManagementServer.extensionManagementService.copyExtensions(t, e) : this.extensionManagementServerService.webExtensionManagementServer ? this.extensionManagementServerService.webExtensionManagementServer.extensionManagementService.copyExtensions(t, e) : Promise.resolve();
  }
  registerParticipant() {
    throw new Error("Not Supported");
  }
  installExtensionsFromProfile(t, e, n) {
    throw new Error("Not Supported");
  }
  isPublisherTrusted(t) {
    const e = t.publisher.toLowerCase();
    return this.defaultTrustedPublishers.includes(e) || this.defaultTrustedPublishers.includes(t.publisherDisplayName.toLowerCase()) || this.allowedExtensionsService.allowedExtensionsConfigValue && this.allowedExtensionsService.isAllowed(t) ? !0 : this.isPublisherUserTrusted(e);
  }
  isPublisherUserTrusted(t) {
    return !!this.getTrustedPublishersFromStorage()[t];
  }
  getTrustedPublishers() {
    const t = this.getTrustedPublishersFromStorage();
    return Object.keys(t).map(e => t[e]);
  }
  trustPublishers(...t) {
    const e = this.getTrustedPublishersFromStorage();
    for (const n of t) e[n.publisher.toLowerCase()] = n;
    this.storageService.store(zio, JSON.stringify(e), -1, 0);
  }
  untrustPublishers(...t) {
    const e = this.getTrustedPublishersFromStorage();
    for (const n of t) delete e[n.toLowerCase()];
    this.storageService.store(zio, JSON.stringify(e), -1, 0);
  }
  getTrustedPublishersFromStorage() {
    const t = this.storageService.getObject(zio, -1, {});
    return Array.isArray(t) ? (this.storageService.remove(zio, -1), {}) : Object.keys(t).reduce((e, n) => (e[n.toLowerCase()] = t[n], e), {});
  }
  createImportInstallOptions(t) {
    return {
      ...t,
      context: {
        ...t?.context,
        [i4e]: !0
      }
    };
  }
  async computeExtensionHash(t) {
    let e = null;
    if (t.scheme === Mt.vscodeRemote ? e = this.extensionManagementServerService.remoteExtensionManagementServer : e = this.extensionManagementServerService.localExtensionManagementServer, !e) return "";
    const n = e.extensionManagementService;
    if (!n.computeExtensionHash) return "";
    try {
      return await n.computeExtensionHash(t);
    } catch (i) {
      return this.logService.warn(`[ExtensionSigning] computeExtensionHash failed for ${t.toString()}:`, i), "";
    }
  }
};
jhu = Ae([F(0, i9e), F(1, $D), F(2, O0), F(3, dP), F(4, fi), F(5, _c), F(6, Krn), F(7, ud), F(8, zCe), F(9, gye), F(10, Vr), F(11, Ni), F(12, _n), F(13, Etn), F(14, Yae), F(15, yi)], jhu);