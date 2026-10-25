var k5b = e => k(1944, null, e),
  t3p = k(1945, null, "anysphere.csharp"),
  qXo = class {
    constructor(e, t, n) {
      this.logger = e, this.extensionManagementService = t, this.extensionGalleryService = n;
    }
    get location() {}
    async listExtensions(e, t, n) {
      let i = await this.extensionManagementService.getInstalled(1, n);
      const r = WWt.map(o => o.toLowerCase());
      if (t && t !== "") {
        if (r.indexOf(t.toLowerCase()) < 0) {
          this.logger.info("Invalid category please enter a valid category. To list valid categories run --category without a category specified");
          return;
        }
        i = i.filter(o => o.manifest.categories ? o.manifest.categories.map(c => c.toLowerCase()).indexOf(t.toLowerCase()) > -1 : !1);
      } else if (t === "") {
        this.logger.info("Possible Categories: "), r.forEach(o => {
          this.logger.info(o);
        });
        return;
      }
      this.location && this.logger.info(k(1946, null, this.location)), i = i.sort((o, a) => o.identifier.id.localeCompare(a.identifier.id));
      let s;
      for (const o of i) s !== o.identifier.id && (s = o.identifier.id, this.logger.info(e ? `${s}@${o.manifest.version}` : s));
    }
    async installExtensions(e, t, n, i) {
      const r = [];
      try {
        e.length && this.logger.info(this.location ? k(1947, null, this.location) : k(1948, null));
        const s = [],
          o = [],
          a = (l, u, h) => {
            o.push({
              id: l,
              version: u !== "prerelease" ? u : void 0,
              installOptions: {
                ...n,
                isBuiltin: h,
                installPreReleaseVersion: u === "prerelease" || n.installPreReleaseVersion
              }
            });
          };
        for (const l of e) if (l instanceof Ae) s.push({
          vsix: l,
          installOptions: n
        });else {
          const [u, h] = tAo(l);
          a(u, h, !1);
        }
        for (const l of t) if (l instanceof Ae) s.push({
          vsix: l,
          installOptions: {
            ...n,
            isBuiltin: !0,
            donotIncludePackAndDependencies: !0
          }
        });else {
          const [u, h] = tAo(l);
          a(u, h, !0);
        }
        const c = await this.extensionManagementService.getInstalled(void 0, n.profileLocation);
        if (s.length && (await Promise.all(s.map(async ({
          vsix: l,
          installOptions: u
        }) => {
          try {
            await this.installVSIX(l, u, i, c);
          } catch (h) {
            this.logger.error(h), r.push(l.toString());
          }
        }))), o.length) {
          const l = await this.installGalleryExtensions(o, c, i);
          r.push(...l);
        }
      } catch (s) {
        throw this.logger.error(k(1949, null, Wm(s))), s;
      }
      if (r.length) throw new Error(k(1950, null, r.join(", ")));
    }
    async updateExtensions(e) {
      const t = await this.extensionManagementService.getInstalled(1, e),
        n = [];
      for (const o of t) o.identifier.uuid && n.push({
        ...o.identifier,
        preRelease: o.preRelease
      });
      this.logger.trace(k(1951, null, n.length));
      const i = await this.extensionGalleryService.getExtensions(n, {
          compatible: !0
        }, ur.None),
        r = [];
      for (const o of i) for (const a of t) Ao(a.identifier, o.identifier) && JQt(o.version, a.manifest.version) && r.push({
        extension: o,
        options: {
          operation: 3,
          installPreReleaseVersion: a.preRelease,
          profileLocation: e,
          isApplicationScoped: a.isApplicationScoped
        }
      });
      if (!r.length) {
        this.logger.info(k(1952, null));
        return;
      }
      this.logger.info(k(1953, null, r.map(o => o.extension.identifier.id).join(", ")));
      const s = await this.extensionManagementService.installGalleryExtensions(r);
      for (const o of s) o.error ? this.logger.error(k(1954, null, o.identifier.id, Wm(o.error))) : this.logger.info(k(1955, null, o.identifier.id, o.local?.manifest.version));
    }
    async installGalleryExtensions(e, t, n) {
      if (e = e.filter(o => {
        const {
            id: a,
            version: c,
            installOptions: l
          } = o,
          u = t.find(h => Ao(h.identifier, {
            id: a
          }));
        if (u) {
          if (!n && (!c || c === "prerelease" && u.preRelease)) return this.logger.info(k(1956, null, a, u.manifest.version, a)), !1;
          if (c && u.manifest.version === c) return this.logger.info(k(1957, null, `${a}@${c}`)), !1;
          u.preRelease && c !== "prerelease" && (l.preRelease = !1);
        }
        return !0;
      }), !e.length) return [];
      const i = [],
        r = [],
        s = await this.getGalleryExtensions(e);
      if (await Promise.all(e.map(async ({
        id: o,
        version: a,
        installOptions: c
      }) => {
        const l = s.get(o.toLowerCase());
        if (!l) {
          this.logger.error(`${k5b(a ? `${o}@${a}` : o)}
${t3p}`), i.push(o);
          return;
        }
        try {
          const h = await this.extensionGalleryService.getManifest(l, ur.None);
          if (h && !this.validateExtensionKind(h)) return;
        } catch (h) {
          this.logger.error(h.message || h.stack || h), i.push(o);
          return;
        }
        const u = t.find(h => Ao(h.identifier, l.identifier));
        if (u) {
          if (l.version === u.manifest.version) {
            this.logger.info(k(1958, null, a ? `${o}@${a}` : o));
            return;
          }
          this.logger.info(k(1959, null, o, l.version));
        }
        c.isBuiltin ? this.logger.info(a ? k(1960, null, o, a) : k(1961, null, o)) : this.logger.info(a ? k(1962, null, o, a) : k(1963, null, o)), r.push({
          extension: l,
          options: {
            ...c,
            installGivenVersion: !!a,
            isApplicationScoped: c.isApplicationScoped || u?.isApplicationScoped
          }
        });
      })), r.length) {
        const o = await this.extensionManagementService.installGalleryExtensions(r);
        for (const a of o) a.error ? (this.logger.error(k(1964, null, a.identifier.id, Wm(a.error))), i.push(a.identifier.id)) : this.logger.info(k(1965, null, a.identifier.id, a.local?.manifest.version));
      }
      return i;
    }
    async installVSIX(e, t, n, i) {
      const r = await this.extensionManagementService.getManifest(e);
      if (!r) throw new Error("Invalid vsix");
      if (await this.validateVSIX(r, n, t.profileLocation, i)) try {
        await this.extensionManagementService.install(e, {
          ...t,
          installGivenVersion: !0
        }), this.logger.info(k(1966, null, _o(e)));
      } catch (o) {
        if (Ia(o)) this.logger.info(k(1967, null, _o(e)));else throw o;
      }
    }
    async getGalleryExtensions(e) {
      const t = new Map(),
        n = e.some(r => r.installOptions.installPreReleaseVersion),
        i = await this.extensionManagementService.getTargetPlatform();
      for (const r of e) if (M0t.test(r.id)) {
        const s = await this.extensionGalleryService.getExtensions([{
          ...r,
          preRelease: n
        }], {
          targetPlatform: i
        }, ur.None);
        for (const o of s) t.set(o.identifier.id.toLowerCase(), o), t.set(r.id.toLowerCase(), o);
      }
      return t;
    }
    validateExtensionKind(e) {
      return !0;
    }
    async validateVSIX(e, t, n, i) {
      if (!t) {
        const r = {
            id: b4(e.publisher, e.name)
          },
          s = i.find(o => Ao(r, o.identifier) && JQt(o.manifest.version, e.version));
        if (s) return this.logger.info(k(1968, null, s.identifier.id, s.manifest.version, e.version)), !1;
      }
      return this.validateExtensionKind(e);
    }
    async uninstallExtensions(e, t, n) {
      const i = async s => {
          if (s instanceof Ae) {
            const o = await this.extensionManagementService.getManifest(s);
            return Joe(o.publisher, o.name);
          }
          return s;
        },
        r = [];
      for (const s of e) {
        const o = await i(s),
          c = (await this.extensionManagementService.getInstalled(void 0, n)).filter(l => Ao(l.identifier, {
            id: o
          }));
        if (!c.length) throw new Error(`${this.notInstalled(o)}
${t3p}`);
        if (c.some(l => l.type === 0)) {
          this.logger.info(k(1969, null, o));
          return;
        }
        if (!t && c.some(l => l.isBuiltin)) {
          this.logger.info(k(1970, null, o));
          return;
        }
        this.logger.info(k(1971, null, o));
        for (const l of c) await this.extensionManagementService.uninstall(l, {
          profileLocation: n
        }), r.push(l);
        this.location ? this.logger.info(k(1972, null, o, this.location)) : this.logger.info(k(1973, null, o));
      }
    }
    async locateExtension(e) {
      const t = await this.extensionManagementService.getInstalled();
      e.forEach(n => {
        t.forEach(i => {
          if (i.identifier.id === n && i.location.scheme === ft.file) {
            this.logger.info(i.location.fsPath);
            return;
          }
        });
      });
    }
    notInstalled(e) {
      return this.location ? k(1974, null, e, this.location) : k(1975, null, e);
    }
  };
qXo = re([C(1, KE), C(2, l0)], qXo), Xw(), nt(), XC(), xu(), Xn(), lo(), B2(), jr(), ES(), I(), Sn(), V_(), Xw(), br(), Xa(), nt(), Mn(), we(), I(), Ct(), we(), l2(), hi(), Qt(), Sn(), Mn(), OR(), voe(), Hhe(), Vn(), di(), OC(), Iz(), jr(), ul(), Ui(), qn(), Wi(), gn();
var Evr = "security.workspace.trust.enabled",
  n3p = "security.workspace.trust.startupPrompt",
  i3p = "security.workspace.trust.banner",
  Ivr = "security.workspace.trust.untrustedFiles",
  zXo = "security.workspace.trust.emptyWindow",
  r3p = "extensions.supportUntrustedWorkspaces",
  w5b = "content.trust.model.key",
  s3p = "workspace.trust.startupPrompt.shown",
  C5b = class {
    constructor(e, t, n) {
      this.originalWorkspace = e, this.canonicalFolderUris = t, this.canonicalConfiguration = n;
    }
    get folders() {
      return this.originalWorkspace.folders.map((e, t) => ({
        index: e.index,
        name: e.name,
        toResource: e.toResource,
        uri: this.canonicalFolderUris[t]
      }));
    }
    get transient() {
      return this.originalWorkspace.transient;
    }
    get configuration() {
      return this.canonicalConfiguration ?? this.originalWorkspace.configuration;
    }
    get id() {
      return this.originalWorkspace.id;
    }
  },
  KXo = class extends Ee {
    constructor(e, t) {
      super(), this.configurationService = e, this.environmentService = t;
    }
    isWorkspaceTrustEnabled() {
      return this.environmentService.disableWorkspaceTrust ? !1 : !!this.configurationService.getValue(Evr);
    }
  };
KXo = re([C(0, qt), C(1, nr)], KXo);
var YXo = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.configurationService = e, this.remoteAuthorityResolverService = t, this.storageService = n, this.uriIdentityService = i, this.environmentService = r, this.workspaceService = s, this.workspaceTrustEnablementService = o, this.fileService = a, this.storageKey = w5b, this._onDidChangeTrust = this._register(new be()), this.onDidChangeTrust = this._onDidChangeTrust.event, this._onDidChangeTrustedFolders = this._register(new be()), this.onDidChangeTrustedFolders = this._onDidChangeTrustedFolders.event, this._canonicalStartupFiles = [], this._canonicalUrisResolved = !1, this._canonicalWorkspace = this.workspaceService.getWorkspace(), {
      promise: this._workspaceResolvedPromise,
      resolve: this._workspaceResolvedPromiseResolve
    } = Gfe(), {
      promise: this._workspaceTrustInitializedPromise,
      resolve: this._workspaceTrustInitializedPromiseResolve
    } = Gfe(), this._storedTrustState = new E5b(Fl && this.isEmptyWorkspace() ? void 0 : this.storageService), this._trustTransitionManager = this._register(new T5b()), this._trustStateInfo = this.loadTrustInfo(), this._isTrusted = this.calculateWorkspaceTrust(), this.initializeWorkspaceTrust(), this.registerListeners();
  }
  initializeWorkspaceTrust() {
    this.resolveCanonicalUris().then(async () => {
      this._canonicalUrisResolved = !0, await this.updateWorkspaceTrust();
    }).finally(() => {
      this._workspaceResolvedPromiseResolve(), this.environmentService.remoteAuthority || this._workspaceTrustInitializedPromiseResolve();
    }), this.environmentService.remoteAuthority && this.remoteAuthorityResolverService.resolveAuthority(this.environmentService.remoteAuthority).then(async e => {
      this._remoteAuthority = e, await this.fileService.activateProvider(ft.vscodeRemote), await this.updateWorkspaceTrust();
    }).finally(() => {
      this._workspaceTrustInitializedPromiseResolve();
    }), this.isEmptyWorkspace() && this._workspaceTrustInitializedPromise.then(() => {
      this._storedTrustState.isEmptyWorkspaceTrusted === void 0 && (this._storedTrustState.isEmptyWorkspaceTrusted = this.isWorkspaceTrusted());
    });
  }
  registerListeners() {
    this._register(this.workspaceService.onDidChangeWorkspaceFolders(async () => await this.updateWorkspaceTrust())), this._register(this.storageService.onDidChangeValue(-1, this.storageKey, this._store)(async () => {
      JSON.stringify(this._trustStateInfo) !== JSON.stringify(this.loadTrustInfo()) && (this._trustStateInfo = this.loadTrustInfo(), this._onDidChangeTrustedFolders.fire(), await this.updateWorkspaceTrust());
    }));
  }
  async getCanonicalUri(e) {
    let t = e;
    if (this.environmentService.remoteAuthority && e.scheme === ft.vscodeRemote) t = await this.remoteAuthorityResolverService.getCanonicalURI(e);else if (e.scheme === "vscode-vfs") {
      const n = e.authority.indexOf("+");
      n !== -1 && (t = e.with({
        authority: e.authority.substr(0, n)
      }));
    }
    return t.with({
      query: null,
      fragment: null
    });
  }
  async resolveCanonicalUris() {
    const e = [];
    if (this.environmentService.filesToOpenOrCreate && e.push(...this.environmentService.filesToOpenOrCreate), this.environmentService.filesToDiff && e.push(...this.environmentService.filesToDiff), this.environmentService.filesToMerge && e.push(...this.environmentService.filesToMerge), e.length) {
      const r = e.filter(o => !!o.fileUri).map(o => o.fileUri),
        s = await Promise.all(r.map(o => this.getCanonicalUri(o)));
      this._canonicalStartupFiles.push(...s.filter(o => this._canonicalStartupFiles.every(a => !this.uriIdentityService.extUri.isEqual(o, a))));
    }
    const t = this.workspaceService.getWorkspace().folders.map(r => r.uri),
      n = await Promise.all(t.map(r => this.getCanonicalUri(r)));
    let i = this.workspaceService.getWorkspace().configuration;
    i && cwi(i, this.environmentService) && (i = await this.getCanonicalUri(i)), this._canonicalWorkspace = new C5b(this.workspaceService.getWorkspace(), n, i);
  }
  loadTrustInfo() {
    const e = this.storageService.get(this.storageKey, -1);
    let t;
    try {
      e && (t = JSON.parse(e));
    } catch {}
    return t || (t = {
      uriTrustInfo: []
    }), t.uriTrustInfo || (t.uriTrustInfo = []), t.uriTrustInfo = t.uriTrustInfo.map(n => ({
      uri: Ae.revive(n.uri),
      trusted: n.trusted
    })), t.uriTrustInfo = t.uriTrustInfo.filter(n => n.trusted), t;
  }
  async saveTrustInfo() {
    this.storageService.store(this.storageKey, JSON.stringify(this._trustStateInfo), -1, 1), this._onDidChangeTrustedFolders.fire(), await this.updateWorkspaceTrust();
  }
  getWorkspaceUris() {
    const e = this._canonicalWorkspace.folders.map(n => n.uri),
      t = this._canonicalWorkspace.configuration;
    return t && cwi(t, this.environmentService) && e.push(t), e;
  }
  calculateWorkspaceTrust() {
    return this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() ? this._canonicalUrisResolved ? this.environmentService.remoteAuthority && this._remoteAuthority?.options?.isTrusted ? this._remoteAuthority.options.isTrusted : this.isEmptyWorkspace() ? this._storedTrustState.isEmptyWorkspaceTrusted !== void 0 ? this._storedTrustState.isEmptyWorkspaceTrusted : this._canonicalStartupFiles.length ? this.getUrisTrust(this._canonicalStartupFiles) : !!this.configurationService.getValue(zXo) : this.getUrisTrust(this.getWorkspaceUris()) : !1 : !0;
  }
  async updateWorkspaceTrust(e) {
    this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() && (e === void 0 && (await this.resolveCanonicalUris(), e = this.calculateWorkspaceTrust()), this.isWorkspaceTrusted() !== e && (this.isTrusted = e, await this._trustTransitionManager.participate(e), this._onDidChangeTrust.fire(e)));
  }
  getUrisTrust(e) {
    let t = !0;
    for (const n of e) {
      const {
        trusted: i
      } = this.doGetUriTrustInfo(n);
      if (!i) return t = i, t;
    }
    return t;
  }
  doGetUriTrustInfo(e) {
    if (!this.workspaceTrustEnablementService.isWorkspaceTrustEnabled()) return {
      trusted: !0,
      uri: e
    };
    if (this.isTrustedVirtualResource(e)) return {
      trusted: !0,
      uri: e
    };
    if (this.isTrustedByRemote(e)) return {
      trusted: !0,
      uri: e
    };
    let t = !1,
      n = -1,
      i = e;
    for (const r of this._trustStateInfo.uriTrustInfo) if (this.uriIdentityService.extUri.isEqualOrParent(e, r.uri)) {
      const s = r.uri.fsPath;
      s.length > n && (n = s.length, t = r.trusted, i = r.uri);
    }
    return {
      trusted: t,
      uri: i
    };
  }
  async doSetUrisTrust(e, t) {
    let n = !1;
    for (const i of e) if (t) {
      if (this.isTrustedVirtualResource(i) || this.isTrustedByRemote(i)) continue;
      this._trustStateInfo.uriTrustInfo.find(s => this.uriIdentityService.extUri.isEqual(s.uri, i)) || (this._trustStateInfo.uriTrustInfo.push({
        uri: i,
        trusted: !0
      }), n = !0);
    } else {
      const r = this._trustStateInfo.uriTrustInfo.length;
      this._trustStateInfo.uriTrustInfo = this._trustStateInfo.uriTrustInfo.filter(s => !this.uriIdentityService.extUri.isEqual(s.uri, i)), r !== this._trustStateInfo.uriTrustInfo.length && (n = !0);
    }
    n && (await this.saveTrustInfo());
  }
  isEmptyWorkspace() {
    if (this.workspaceService.getWorkbenchState() === 1) return !0;
    const e = this.workspaceService.getWorkspace();
    return e ? EMe(this.workspaceService.getWorkspace()) && e.folders.length === 0 : !1;
  }
  isTrustedVirtualResource(e) {
    return q3n(e) && e.scheme !== "vscode-vfs";
  }
  isTrustedByRemote(e) {
    return !this.environmentService.remoteAuthority || !this._remoteAuthority ? !1 : ogt(HWt(e), this._remoteAuthority.authority.authority) && !!this._remoteAuthority.options?.isTrusted;
  }
  set isTrusted(e) {
    this._isTrusted = e, e || (this._storedTrustState.acceptsOutOfWorkspaceFiles = !1), this.isEmptyWorkspace() && (this._storedTrustState.isEmptyWorkspaceTrusted = e);
  }
  get workspaceResolved() {
    return this._workspaceResolvedPromise;
  }
  get workspaceTrustInitialized() {
    return this._workspaceTrustInitializedPromise;
  }
  get acceptsOutOfWorkspaceFiles() {
    return this._storedTrustState.acceptsOutOfWorkspaceFiles;
  }
  set acceptsOutOfWorkspaceFiles(e) {
    this._storedTrustState.acceptsOutOfWorkspaceFiles = e;
  }
  isWorkspaceTrusted() {
    return this._isTrusted;
  }
  isWorkspaceTrustForced() {
    return !!(this.environmentService.remoteAuthority && this._remoteAuthority && this._remoteAuthority.options?.isTrusted !== void 0 || this.getWorkspaceUris().filter(t => !this.isTrustedVirtualResource(t)).length === 0);
  }
  canSetParentFolderTrust() {
    const e = fS(this._canonicalWorkspace);
    if (!hp(e) || e.uri.scheme !== ft.file && e.uri.scheme !== ft.vscodeRemote) return !1;
    const t = this.uriIdentityService.extUri.dirname(e.uri);
    return !this.uriIdentityService.extUri.isEqual(e.uri, t);
  }
  async setParentFolderTrust(e) {
    if (this.canSetParentFolderTrust()) {
      const t = fS(this._canonicalWorkspace).uri,
        n = this.uriIdentityService.extUri.dirname(t);
      await this.setUrisTrust([n], e);
    }
  }
  canSetWorkspaceTrust() {
    if (this.environmentService.remoteAuthority && (!this._remoteAuthority || this._remoteAuthority.options?.isTrusted !== void 0)) return !1;
    if (this.isEmptyWorkspace()) return !0;
    if (this.getWorkspaceUris().filter(i => !this.isTrustedVirtualResource(i)).length === 0) return !1;
    if (!this.isWorkspaceTrusted()) return !0;
    const t = fS(this._canonicalWorkspace);
    if (!hp(t) || t.uri.scheme !== ft.file && t.uri.scheme !== "vscode-vfs") return !1;
    const n = this.doGetUriTrustInfo(t.uri);
    if (!n.trusted || !this.uriIdentityService.extUri.isEqual(t.uri, n.uri)) return !1;
    if (this.canSetParentFolderTrust()) {
      const i = this.uriIdentityService.extUri.dirname(t.uri);
      if (this.doGetUriTrustInfo(i).trusted) return !1;
    }
    return !0;
  }
  async setWorkspaceTrust(e) {
    if (this.isEmptyWorkspace()) {
      await this.updateWorkspaceTrust(e);
      return;
    }
    const t = this.getWorkspaceUris();
    await this.setUrisTrust(t, e);
  }
  async getUriTrustInfo(e) {
    return this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() ? this.isTrustedByRemote(e) ? {
      trusted: !0,
      uri: e
    } : this.doGetUriTrustInfo(await this.getCanonicalUri(e)) : {
      trusted: !0,
      uri: e
    };
  }
  async setUrisTrust(e, t) {
    this.doSetUrisTrust(await Promise.all(e.map(n => this.getCanonicalUri(n))), t);
  }
  getTrustedUris() {
    return this._trustStateInfo.uriTrustInfo.map(e => e.uri);
  }
  async setTrustedUris(e) {
    this._trustStateInfo.uriTrustInfo = [];
    for (const t of e) {
      const n = await this.getCanonicalUri(t),
        i = this.uriIdentityService.extUri.removeTrailingPathSeparator(n);
      let r = !1;
      for (const s of this._trustStateInfo.uriTrustInfo) if (this.uriIdentityService.extUri.isEqual(s.uri, i)) {
        r = !0;
        break;
      }
      r || this._trustStateInfo.uriTrustInfo.push({
        trusted: !0,
        uri: i
      });
    }
    await this.saveTrustInfo();
  }
  addWorkspaceTrustTransitionParticipant(e) {
    return this._trustTransitionManager.addWorkspaceTrustTransitionParticipant(e);
  }
};
YXo = re([C(0, qt), C(1, F2), C(2, _n), C(3, xa), C(4, nr), C(5, ei), C(6, wit), C(7, Mi)], YXo);
var XXo = class extends Ee {
  constructor(e, t) {
    super(), this.configurationService = e, this.workspaceTrustManagementService = t, this._onDidInitiateOpenFilesTrustRequest = this._register(new be()), this.onDidInitiateOpenFilesTrustRequest = this._onDidInitiateOpenFilesTrustRequest.event, this._onDidInitiateWorkspaceTrustRequest = this._register(new be()), this.onDidInitiateWorkspaceTrustRequest = this._onDidInitiateWorkspaceTrustRequest.event, this._onDidInitiateWorkspaceTrustRequestOnStartup = this._register(new be()), this.onDidInitiateWorkspaceTrustRequestOnStartup = this._onDidInitiateWorkspaceTrustRequestOnStartup.event;
  }
  get untrustedFilesSetting() {
    return this.configurationService.getValue(Ivr);
  }
  set untrustedFilesSetting(e) {
    this.configurationService.updateValue(Ivr, e);
  }
  async completeOpenFilesTrustRequest(e, t) {
    this._openFilesTrustRequestResolver && (e === 1 && (this.workspaceTrustManagementService.acceptsOutOfWorkspaceFiles = !0), t && (e === 1 && (this.untrustedFilesSetting = "open"), e === 2 && (this.untrustedFilesSetting = "newWindow")), this._openFilesTrustRequestResolver(e), this._openFilesTrustRequestResolver = void 0, this._openFilesTrustRequestPromise = void 0);
  }
  async requestOpenFilesTrust(e) {
    if (!this.workspaceTrustManagementService.isWorkspaceTrusted() || (await Promise.all(e.map(n => this.workspaceTrustManagementService.getUriTrustInfo(n)))).map(n => n.trusted).every(n => n)) return 1;
    if (this.untrustedFilesSetting !== "prompt") {
      if (this.untrustedFilesSetting === "newWindow") return 2;
      if (this.untrustedFilesSetting === "open") return 1;
    }
    if (this.workspaceTrustManagementService.acceptsOutOfWorkspaceFiles) return 1;
    if (!this._openFilesTrustRequestPromise) this._openFilesTrustRequestPromise = new Promise(n => {
      this._openFilesTrustRequestResolver = n;
    });else return this._openFilesTrustRequestPromise;
    return this._onDidInitiateOpenFilesTrustRequest.fire(), this._openFilesTrustRequestPromise;
  }
  resolveWorkspaceTrustRequest(e) {
    this._workspaceTrustRequestResolver && (this._workspaceTrustRequestResolver(e ?? this.workspaceTrustManagementService.isWorkspaceTrusted()), this._workspaceTrustRequestResolver = void 0, this._workspaceTrustRequestPromise = void 0);
  }
  cancelWorkspaceTrustRequest() {
    this._workspaceTrustRequestResolver && (this._workspaceTrustRequestResolver(void 0), this._workspaceTrustRequestResolver = void 0, this._workspaceTrustRequestPromise = void 0);
  }
  async completeWorkspaceTrustRequest(e) {
    if (e === void 0 || e === this.workspaceTrustManagementService.isWorkspaceTrusted()) {
      this.resolveWorkspaceTrustRequest(e);
      return;
    }
    It.once(this.workspaceTrustManagementService.onDidChangeTrust)(t => this.resolveWorkspaceTrustRequest(t)), await this.workspaceTrustManagementService.setWorkspaceTrust(e);
  }
  async requestWorkspaceTrust(e) {
    if (this.workspaceTrustManagementService.isWorkspaceTrusted()) return this.workspaceTrustManagementService.isWorkspaceTrusted();
    if (!this._workspaceTrustRequestPromise) this._workspaceTrustRequestPromise = new Promise(t => {
      this._workspaceTrustRequestResolver = t;
    });else return this._workspaceTrustRequestPromise;
    return this._onDidInitiateWorkspaceTrustRequest.fire(e), this._workspaceTrustRequestPromise;
  }
  requestWorkspaceTrustOnStartup() {
    this._workspaceTrustRequestPromise || (this._workspaceTrustRequestPromise = new Promise(e => {
      this._workspaceTrustRequestResolver = e;
    })), this._onDidInitiateWorkspaceTrustRequestOnStartup.fire();
  }
};
XXo = re([C(0, qt), C(1, oE)], XXo);
var T5b = class extends Ee {
    constructor() {
      super(...arguments), this.participants = new hA();
    }
    addWorkspaceTrustTransitionParticipant(e) {
      const t = this.participants.push(e);
      return en(() => t());
    }
    async participate(e) {
      for (const t of this.participants) await t.participate(e);
    }
    dispose() {
      this.participants.clear(), super.dispose();
    }
  },
  E5b = class {
    constructor(e) {
      this._acceptsOutOfWorkspaceFilesKey = "acceptsOutOfWorkspaceFiles", this._isEmptyWorkspaceTrustedKey = "isEmptyWorkspaceTrusted", e ? (this._memento = new b9("workspaceTrust", e), this._mementoObject = this._memento.getMemento(1, 1)) : this._mementoObject = {};
    }
    get acceptsOutOfWorkspaceFiles() {
      return this._mementoObject[this._acceptsOutOfWorkspaceFilesKey] ?? !1;
    }
    set acceptsOutOfWorkspaceFiles(e) {
      this._mementoObject[this._acceptsOutOfWorkspaceFilesKey] = e, this._memento?.saveMemento();
    }
    get isEmptyWorkspaceTrusted() {
      return this._mementoObject[this._isEmptyWorkspaceTrustedKey];
    }
    set isEmptyWorkspaceTrusted(e) {
      this._mementoObject[this._isEmptyWorkspaceTrustedKey] = e, this._memento?.saveMemento();
    }
  };
un(cz, XXo, 1), Ir(), OC(), Xn(), qn();
var N4 = vn("extensionManifestPropertiesService"),
  ZXo = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.productService = e, this.configurationService = t, this.workspaceTrustEnablementService = n, this.logService = i, this._extensionPointExtensionKindsMap = null, this._productExtensionKindsMap = null, this._configuredExtensionKindsMap = null, this._productVirtualWorkspaceSupportMap = null, this._configuredVirtualWorkspaceSupportMap = null, this._configuredExtensionWorkspaceTrustRequestMap = new CN();
      const r = t.inspect(r3p).userValue || {};
      for (const s of Object.keys(r)) this._configuredExtensionWorkspaceTrustRequestMap.set(s, r[s]);
      if (this._productExtensionWorkspaceTrustRequestMap = new Map(), e.extensionUntrustedWorkspaceSupport) for (const s of Object.keys(e.extensionUntrustedWorkspaceSupport)) this._productExtensionWorkspaceTrustRequestMap.set(s, e.extensionUntrustedWorkspaceSupport[s]);
    }
    prefersExecuteOnUI(e) {
      const t = this.getExtensionKind(e);
      return t.length > 0 && t[0] === "ui";
    }
    prefersExecuteOnWorkspace(e) {
      const t = this.getExtensionKind(e);
      return t.length > 0 && t[0] === "workspace";
    }
    prefersExecuteOnWeb(e) {
      const t = this.getExtensionKind(e);
      return t.length > 0 && t[0] === "web";
    }
    canExecuteOnUI(e) {
      return this.getExtensionKind(e).some(n => n === "ui");
    }
    canExecuteOnWorkspace(e) {
      return this.getExtensionKind(e).some(n => n === "workspace");
    }
    canExecuteOnWeb(e) {
      return this.getExtensionKind(e).some(n => n === "web");
    }
    getExtensionKind(e) {
      const t = this.deduceExtensionKind(e),
        n = this.getConfiguredExtensionKind(e);
      if (n && n.length > 0) {
        const i = [];
        for (const r of n) r !== "-web" && i.push(r);
        return n.includes("-web") && !i.length && (i.push("ui"), i.push("workspace")), Fl && !n.includes("-web") && !n.includes("web") && t.includes("web") && i.push("web"), i;
      }
      return t;
    }
    getUserConfiguredExtensionKind(e) {
      if (this._configuredExtensionKindsMap === null) {
        const n = new CN(),
          i = this.configurationService.getValue("remote.extensionKind") || {};
        for (const r of Object.keys(i)) n.set(r, i[r]);
        this._configuredExtensionKindsMap = n;
      }
      const t = this._configuredExtensionKindsMap.get(e.id);
      return t ? this.toArray(t) : void 0;
    }
    getExtensionUntrustedWorkspaceSupportType(e) {
      if (!this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() || !e.main) return !0;
      const t = this.getConfiguredExtensionWorkspaceTrustRequest(e),
        n = this.getProductExtensionWorkspaceTrustRequest(e);
      return t !== void 0 ? t : n?.override !== void 0 ? n.override : e.capabilities?.untrustedWorkspaces?.supported !== void 0 ? e.capabilities.untrustedWorkspaces.supported : n?.default !== void 0 ? n.default : !1;
    }
    getExtensionVirtualWorkspaceSupportType(e) {
      const t = this.getConfiguredVirtualWorkspaceSupport(e);
      if (t !== void 0) return t;
      const n = this.getProductVirtualWorkspaceSupport(e);
      if (n?.override !== void 0) return n.override;
      const i = e.capabilities?.virtualWorkspaces;
      if (kI(i)) return i;
      if (i) {
        const r = i.supported;
        if (kI(r) || r === "limited") return r;
      }
      return n?.default !== void 0 ? n.default : !0;
    }
    deduceExtensionKind(e) {
      if (e.main) return e.browser ? Fl ? ["workspace", "web"] : ["workspace"] : ["workspace"];
      if (e.browser) return ["web"];
      let t = [...c9u];
      if ((iy(e.extensionPack) || iy(e.extensionDependencies)) && (t = Fl ? ["workspace", "web"] : ["workspace"]), e.contributes) for (const n of Object.keys(e.contributes)) {
        const i = this.getSupportedExtensionKindsForExtensionPoint(n);
        i.length && (t = t.filter(r => i.includes(r)));
      }
      return t.length || this.logService.warn("Cannot deduce extensionKind for extension", b4(e.publisher, e.name)), t;
    }
    getSupportedExtensionKindsForExtensionPoint(e) {
      if (this._extensionPointExtensionKindsMap === null) {
        const n = new Map();
        Iw.getExtensionPoints().forEach(i => n.set(i.name, i.defaultExtensionKind || [])), this._extensionPointExtensionKindsMap = n;
      }
      let t = this._extensionPointExtensionKindsMap.get(e);
      return t || (t = this.productService.extensionPointExtensionKind ? this.productService.extensionPointExtensionKind[e] : void 0, t) ? t : Fl ? ["workspace", "web"] : ["workspace"];
    }
    getConfiguredExtensionKind(e) {
      const t = {
        id: b4(e.publisher, e.name)
      };
      let n = this.getUserConfiguredExtensionKind(t);
      return typeof n < "u" ? this.toArray(n) : (n = this.getProductExtensionKind(e), typeof n < "u" ? n : (n = e.extensionKind, typeof n < "u" ? (n = this.toArray(n), n.filter(i => ["ui", "workspace"].includes(i))) : null));
    }
    getProductExtensionKind(e) {
      if (this._productExtensionKindsMap === null) {
        const n = new CN();
        if (this.productService.extensionKind) for (const i of Object.keys(this.productService.extensionKind)) n.set(i, this.productService.extensionKind[i]);
        this._productExtensionKindsMap = n;
      }
      const t = b4(e.publisher, e.name);
      return this._productExtensionKindsMap.get(t);
    }
    getProductVirtualWorkspaceSupport(e) {
      if (this._productVirtualWorkspaceSupportMap === null) {
        const n = new CN();
        if (this.productService.extensionVirtualWorkspacesSupport) for (const i of Object.keys(this.productService.extensionVirtualWorkspacesSupport)) n.set(i, this.productService.extensionVirtualWorkspacesSupport[i]);
        this._productVirtualWorkspaceSupportMap = n;
      }
      const t = b4(e.publisher, e.name);
      return this._productVirtualWorkspaceSupportMap.get(t);
    }
    getConfiguredVirtualWorkspaceSupport(e) {
      if (this._configuredVirtualWorkspaceSupportMap === null) {
        const n = new CN(),
          i = this.configurationService.getValue("extensions.supportVirtualWorkspaces") || {};
        for (const r of Object.keys(i)) i[r] !== void 0 && n.set(r, i[r]);
        this._configuredVirtualWorkspaceSupportMap = n;
      }
      const t = b4(e.publisher, e.name);
      return this._configuredVirtualWorkspaceSupportMap.get(t);
    }
    getConfiguredExtensionWorkspaceTrustRequest(e) {
      const t = b4(e.publisher, e.name),
        n = this._configuredExtensionWorkspaceTrustRequestMap.get(t);
      if (n && (n.version === void 0 || n.version === e.version)) return n.supported;
    }
    getProductExtensionWorkspaceTrustRequest(e) {
      const t = b4(e.publisher, e.name);
      return this._productExtensionWorkspaceTrustRequestMap.get(t);
    }
    toArray(e) {
      return Array.isArray(e) ? e : e === "ui" ? ["ui", "workspace"] : [e];
    }
  };
ZXo = re([C(0, Ko), C(1, qt), C(2, wit), C(3, Gn)], ZXo), un(N4, ZXo, 1), xi.registerCommand("_remoteCLI.openExternal", function (e, t) {
  const n = e.get(zs),
    i = ns(t) ? t : Ae.revive(t),
    r = e.get(nr);
  let s = !0;
  if (r.isGlass) try {
    s = !aqt(ns(i) ? Ae.parse(i) : i);
  } catch {}
  return n.open(i, {
    openExternal: s,
    allowTunneling: !0
  });
}), xi.registerCommand("_remoteCLI.windowOpen", function (e, t, n) {
  const i = e.get(Wn);
  return t.length ? i.executeCommand("_files.windowOpen", t, n) : i.executeCommand("_files.newWindow", n);
}), xi.registerCommand("_remoteCLI.getSystemStatus", function (e) {
  return e.get(Wn).executeCommand("_issues.getSystemStatus");
}), xi.registerCommand("_remoteCLI.manageExtensions", async function (e, t) {
  const n = e.get(wt),
    r = e.get(qM).remoteExtensionManagementServer?.extensionManagementService;
  if (!r) return;
  const s = [],
    o = new class extends jrs {
      log(c, l) {
        s.push(l);
      }
    }(),
    a = n.createChild(new wy([KE, r]));
  try {
    const c = a.createInstance(QXo, o);
    if (t.list) await c.listExtensions(!!t.list.showVersions, t.list.category, void 0);else {
      const l = u => u.map(h => ns(h) ? h : Ae.revive(h));
      if (Array.isArray(t.install) && t.install.length) try {
        await c.installExtensions(l(t.install), [], {
          isMachineScoped: !0
        }, !!t.force);
      } catch (u) {
        s.push(u.message);
      }
      if (Array.isArray(t.uninstall) && t.uninstall.length) try {
        await c.uninstallExtensions(l(t.uninstall), !!t.force, void 0);
      } catch (u) {
        s.push(u.message);
      }
    }
    return s.join(`
`);
  } finally {
    a.dispose();
  }
});
var QXo = class extends qXo {
  constructor(e, t, n, i, r, s) {
    super(e, t, n), this._extensionManifestPropertiesService = s;
    const o = r.remoteAuthority;
    this._location = o ? i.getHostLabel(ft.vscodeRemote, o) : void 0;
  }
  get location() {
    return this._location;
  }
  validateExtensionKind(e) {
    return !this._extensionManifestPropertiesService.canExecuteOnWorkspace(e) && !(Fl && this._extensionManifestPropertiesService.canExecuteOnWeb(e)) ? (this.logger.info(k(2732, null, Joe(e.publisher, e.name))), !1) : !0;
  }
};