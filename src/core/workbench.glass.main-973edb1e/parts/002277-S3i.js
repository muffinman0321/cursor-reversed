S3i = L({
    "workspaceTrust.js"() {
      "use strict";

      E(), qt(), Ve(), v8(), Yi(), Sn(), ur(), Un(), AM(), ape(), Hqe(), er(), wr(), qx(), l9e(), ao(), zp(), Rr(), Ri(), fs(), Xn(), b3i = "security.workspace.trust.enabled", p2l = "security.workspace.trust.startupPrompt", Aag = "security.workspace.trust.banner", y3i = "security.workspace.trust.untrustedFiles", A1s = "security.workspace.trust.emptyWindow", m2l = "extensions.supportUntrustedWorkspaces", Rag = "content.trust.model.key", f2l = "workspace.trust.startupPrompt.shown", Pag = class {
        constructor(t, e, n) {
          this.originalWorkspace = t, this.canonicalFolderUris = e, this.canonicalConfiguration = n;
        }
        get folders() {
          return this.originalWorkspace.folders.map((t, e) => ({
            index: t.index,
            name: t.name,
            toResource: t.toResource,
            uri: this.canonicalFolderUris[e]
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
      }, R1s = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.environmentService = e;
        }
        isWorkspaceTrustEnabled() {
          return this.environmentService.disableWorkspaceTrust ? !1 : !!this.configurationService.getValue(b3i);
        }
      }, R1s = Ae([F(0, fi), F(1, cs)], R1s), P1s = class extends at {
        constructor(t, e, n, i, r, s, o, a) {
          super(), this.configurationService = t, this.remoteAuthorityResolverService = e, this.storageService = n, this.uriIdentityService = i, this.environmentService = r, this.workspaceService = s, this.workspaceTrustEnablementService = o, this.fileService = a, this.storageKey = Rag, this._onDidChangeTrust = this._register(new Ze()), this.onDidChangeTrust = this._onDidChangeTrust.event, this._onDidChangeTrustedFolders = this._register(new Ze()), this.onDidChangeTrustedFolders = this._onDidChangeTrustedFolders.event, this._canonicalStartupFiles = [], this._canonicalUrisResolved = !1, this._canonicalWorkspace = this.workspaceService.getWorkspace(), {
            promise: this._workspaceResolvedPromise,
            resolve: this._workspaceResolvedPromiseResolve
          } = $Oe(), {
            promise: this._workspaceTrustInitializedPromise,
            resolve: this._workspaceTrustInitializedPromiseResolve
          } = $Oe(), this._storedTrustState = new Dag(ih && this.isEmptyWorkspace() ? void 0 : this.storageService), this._trustTransitionManager = this._register(new Mag()), this._trustStateInfo = this.loadTrustInfo(), this._isTrusted = this.calculateWorkspaceTrust(), this.initializeWorkspaceTrust(), this.registerListeners();
        }
        initializeWorkspaceTrust() {
          this.resolveCanonicalUris().then(async () => {
            this._canonicalUrisResolved = !0, await this.updateWorkspaceTrust();
          }).finally(() => {
            this._workspaceResolvedPromiseResolve(), this.environmentService.remoteAuthority || this._workspaceTrustInitializedPromiseResolve();
          }), this.environmentService.remoteAuthority && this.remoteAuthorityResolverService.resolveAuthority(this.environmentService.remoteAuthority).then(async t => {
            this._remoteAuthority = t, await this.fileService.activateProvider(Mt.vscodeRemote), await this.updateWorkspaceTrust();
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
        async getCanonicalUri(t) {
          let e = t;
          if (this.environmentService.remoteAuthority && t.scheme === Mt.vscodeRemote) e = await this.remoteAuthorityResolverService.getCanonicalURI(t);else if (t.scheme === "vscode-vfs") {
            const n = t.authority.indexOf("+");
            n !== -1 && (e = t.with({
              authority: t.authority.substr(0, n)
            }));
          }
          return e.with({
            query: null,
            fragment: null
          });
        }
        async resolveCanonicalUris() {
          const t = [];
          if (this.environmentService.filesToOpenOrCreate && t.push(...this.environmentService.filesToOpenOrCreate), this.environmentService.filesToDiff && t.push(...this.environmentService.filesToDiff), this.environmentService.filesToMerge && t.push(...this.environmentService.filesToMerge), t.length) {
            const r = t.filter(o => !!o.fileUri).map(o => o.fileUri),
              s = await Promise.all(r.map(o => this.getCanonicalUri(o)));
            this._canonicalStartupFiles.push(...s.filter(o => this._canonicalStartupFiles.every(a => !this.uriIdentityService.extUri.isEqual(o, a))));
          }
          const e = this.workspaceService.getWorkspace().folders.map(r => r.uri),
            n = await Promise.all(e.map(r => this.getCanonicalUri(r)));
          let i = this.workspaceService.getWorkspace().configuration;
          i && sti(i, this.environmentService) && (i = await this.getCanonicalUri(i)), this._canonicalWorkspace = new Pag(this.workspaceService.getWorkspace(), n, i);
        }
        loadTrustInfo() {
          const t = this.storageService.get(this.storageKey, -1);
          let e;
          try {
            t && (e = JSON.parse(t));
          } catch {}
          return e || (e = {
            uriTrustInfo: []
          }), e.uriTrustInfo || (e.uriTrustInfo = []), e.uriTrustInfo = e.uriTrustInfo.map(n => ({
            uri: st.revive(n.uri),
            trusted: n.trusted
          })), e.uriTrustInfo = e.uriTrustInfo.filter(n => n.trusted), e;
        }
        async saveTrustInfo() {
          this.storageService.store(this.storageKey, JSON.stringify(this._trustStateInfo), -1, 1), this._onDidChangeTrustedFolders.fire(), await this.updateWorkspaceTrust();
        }
        getWorkspaceUris() {
          const t = this._canonicalWorkspace.folders.map(n => n.uri),
            e = this._canonicalWorkspace.configuration;
          return e && sti(e, this.environmentService) && t.push(e), t;
        }
        calculateWorkspaceTrust() {
          return this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() ? this._canonicalUrisResolved ? this.environmentService.remoteAuthority && this._remoteAuthority?.options?.isTrusted ? this._remoteAuthority.options.isTrusted : this.isEmptyWorkspace() ? this._storedTrustState.isEmptyWorkspaceTrusted !== void 0 ? this._storedTrustState.isEmptyWorkspaceTrusted : this._canonicalStartupFiles.length ? this.getUrisTrust(this._canonicalStartupFiles) : !!this.configurationService.getValue(A1s) : this.getUrisTrust(this.getWorkspaceUris()) : !1 : !0;
        }
        async updateWorkspaceTrust(t) {
          this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() && (t === void 0 && (await this.resolveCanonicalUris(), t = this.calculateWorkspaceTrust()), this.isWorkspaceTrusted() !== t && (this.isTrusted = t, await this._trustTransitionManager.participate(t), this._onDidChangeTrust.fire(t)));
        }
        getUrisTrust(t) {
          let e = !0;
          for (const n of t) {
            const {
              trusted: i
            } = this.doGetUriTrustInfo(n);
            if (!i) return e = i, e;
          }
          return e;
        }
        doGetUriTrustInfo(t) {
          if (!this.workspaceTrustEnablementService.isWorkspaceTrustEnabled()) return {
            trusted: !0,
            uri: t
          };
          if (this.isTrustedVirtualResource(t)) return {
            trusted: !0,
            uri: t
          };
          if (this.isTrustedByRemote(t)) return {
            trusted: !0,
            uri: t
          };
          let e = !1,
            n = -1,
            i = t;
          for (const r of this._trustStateInfo.uriTrustInfo) if (this.uriIdentityService.extUri.isEqualOrParent(t, r.uri)) {
            const s = r.uri.fsPath;
            s.length > n && (n = s.length, e = r.trusted, i = r.uri);
          }
          return {
            trusted: e,
            uri: i
          };
        }
        async doSetUrisTrust(t, e) {
          let n = !1;
          for (const i of t) if (e) {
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
          const t = this.workspaceService.getWorkspace();
          return t ? ybt(this.workspaceService.getWorkspace()) && t.folders.length === 0 : !1;
        }
        isTrustedVirtualResource(t) {
          return Inl(t) && t.scheme !== "vscode-vfs";
        }
        isTrustedByRemote(t) {
          return !this.environmentService.remoteAuthority || !this._remoteAuthority ? !1 : obt(AEn(t), this._remoteAuthority.authority.authority) && !!this._remoteAuthority.options?.isTrusted;
        }
        set isTrusted(t) {
          this._isTrusted = t, t || (this._storedTrustState.acceptsOutOfWorkspaceFiles = !1), this.isEmptyWorkspace() && (this._storedTrustState.isEmptyWorkspaceTrusted = t);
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
        set acceptsOutOfWorkspaceFiles(t) {
          this._storedTrustState.acceptsOutOfWorkspaceFiles = t;
        }
        isWorkspaceTrusted() {
          return this._isTrusted;
        }
        isWorkspaceTrustForced() {
          return !!(this.environmentService.remoteAuthority && this._remoteAuthority && this._remoteAuthority.options?.isTrusted !== void 0 || this.getWorkspaceUris().filter(e => !this.isTrustedVirtualResource(e)).length === 0);
        }
        canSetParentFolderTrust() {
          const t = _w(this._canonicalWorkspace);
          if (!Kl(t) || t.uri.scheme !== Mt.file && t.uri.scheme !== Mt.vscodeRemote) return !1;
          const e = this.uriIdentityService.extUri.dirname(t.uri);
          return !this.uriIdentityService.extUri.isEqual(t.uri, e);
        }
        async setParentFolderTrust(t) {
          if (this.canSetParentFolderTrust()) {
            const e = _w(this._canonicalWorkspace).uri,
              n = this.uriIdentityService.extUri.dirname(e);
            await this.setUrisTrust([n], t);
          }
        }
        canSetWorkspaceTrust() {
          if (this.environmentService.remoteAuthority && (!this._remoteAuthority || this._remoteAuthority.options?.isTrusted !== void 0)) return !1;
          if (this.isEmptyWorkspace()) return !0;
          if (this.getWorkspaceUris().filter(i => !this.isTrustedVirtualResource(i)).length === 0) return !1;
          if (!this.isWorkspaceTrusted()) return !0;
          const e = _w(this._canonicalWorkspace);
          if (!Kl(e) || e.uri.scheme !== Mt.file && e.uri.scheme !== "vscode-vfs") return !1;
          const n = this.doGetUriTrustInfo(e.uri);
          if (!n.trusted || !this.uriIdentityService.extUri.isEqual(e.uri, n.uri)) return !1;
          if (this.canSetParentFolderTrust()) {
            const i = this.uriIdentityService.extUri.dirname(e.uri);
            if (this.doGetUriTrustInfo(i).trusted) return !1;
          }
          return !0;
        }
        async setWorkspaceTrust(t) {
          if (this.isEmptyWorkspace()) {
            await this.updateWorkspaceTrust(t);
            return;
          }
          const e = this.getWorkspaceUris();
          await this.setUrisTrust(e, t);
        }
        async getUriTrustInfo(t) {
          return this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() ? this.isTrustedByRemote(t) ? {
            trusted: !0,
            uri: t
          } : this.doGetUriTrustInfo(await this.getCanonicalUri(t)) : {
            trusted: !0,
            uri: t
          };
        }
        async setUrisTrust(t, e) {
          this.doSetUrisTrust(await Promise.all(t.map(n => this.getCanonicalUri(n))), e);
        }
        getTrustedUris() {
          return this._trustStateInfo.uriTrustInfo.map(t => t.uri);
        }
        async setTrustedUris(t) {
          this._trustStateInfo.uriTrustInfo = [];
          for (const e of t) {
            const n = await this.getCanonicalUri(e),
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
        addWorkspaceTrustTransitionParticipant(t) {
          return this._trustTransitionManager.addWorkspaceTrustTransitionParticipant(t);
        }
      }, P1s = Ae([F(0, fi), F(1, EF), F(2, yi), F(3, rh), F(4, cs), F(5, kr), F(6, vKt), F(7, Vr)], P1s), M1s = class extends at {
        constructor(t, e) {
          super(), this.configurationService = t, this.workspaceTrustManagementService = e, this._onDidInitiateOpenFilesTrustRequest = this._register(new Ze()), this.onDidInitiateOpenFilesTrustRequest = this._onDidInitiateOpenFilesTrustRequest.event, this._onDidInitiateWorkspaceTrustRequest = this._register(new Ze()), this.onDidInitiateWorkspaceTrustRequest = this._onDidInitiateWorkspaceTrustRequest.event, this._onDidInitiateWorkspaceTrustRequestOnStartup = this._register(new Ze()), this.onDidInitiateWorkspaceTrustRequestOnStartup = this._onDidInitiateWorkspaceTrustRequestOnStartup.event;
        }
        get untrustedFilesSetting() {
          return this.configurationService.getValue(y3i);
        }
        set untrustedFilesSetting(t) {
          this.configurationService.updateValue(y3i, t);
        }
        async completeOpenFilesTrustRequest(t, e) {
          this._openFilesTrustRequestResolver && (t === 1 && (this.workspaceTrustManagementService.acceptsOutOfWorkspaceFiles = !0), e && (t === 1 && (this.untrustedFilesSetting = "open"), t === 2 && (this.untrustedFilesSetting = "newWindow")), this._openFilesTrustRequestResolver(t), this._openFilesTrustRequestResolver = void 0, this._openFilesTrustRequestPromise = void 0);
        }
        async requestOpenFilesTrust(t) {
          if (!this.workspaceTrustManagementService.isWorkspaceTrusted() || (await Promise.all(t.map(n => this.workspaceTrustManagementService.getUriTrustInfo(n)))).map(n => n.trusted).every(n => n)) return 1;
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
        resolveWorkspaceTrustRequest(t) {
          this._workspaceTrustRequestResolver && (this._workspaceTrustRequestResolver(t ?? this.workspaceTrustManagementService.isWorkspaceTrusted()), this._workspaceTrustRequestResolver = void 0, this._workspaceTrustRequestPromise = void 0);
        }
        cancelWorkspaceTrustRequest() {
          this._workspaceTrustRequestResolver && (this._workspaceTrustRequestResolver(void 0), this._workspaceTrustRequestResolver = void 0, this._workspaceTrustRequestPromise = void 0);
        }
        async completeWorkspaceTrustRequest(t) {
          if (t === void 0 || t === this.workspaceTrustManagementService.isWorkspaceTrusted()) {
            this.resolveWorkspaceTrustRequest(t);
            return;
          }
          sn.once(this.workspaceTrustManagementService.onDidChangeTrust)(e => this.resolveWorkspaceTrustRequest(e)), await this.workspaceTrustManagementService.setWorkspaceTrust(t);
        }
        async requestWorkspaceTrust(t) {
          if (this.workspaceTrustManagementService.isWorkspaceTrusted()) return this.workspaceTrustManagementService.isWorkspaceTrusted();
          if (!this._workspaceTrustRequestPromise) this._workspaceTrustRequestPromise = new Promise(e => {
            this._workspaceTrustRequestResolver = e;
          });else return this._workspaceTrustRequestPromise;
          return this._onDidInitiateWorkspaceTrustRequest.fire(t), this._workspaceTrustRequestPromise;
        }
        requestWorkspaceTrustOnStartup() {
          this._workspaceTrustRequestPromise || (this._workspaceTrustRequestPromise = new Promise(t => {
            this._workspaceTrustRequestResolver = t;
          })), this._onDidInitiateWorkspaceTrustRequestOnStartup.fire();
        }
      }, M1s = Ae([F(0, fi), F(1, NM)], M1s), Mag = class extends at {
        constructor() {
          super(...arguments), this.participants = new WN();
        }
        addWorkspaceTrustTransitionParticipant(t) {
          const e = this.participants.push(t);
          return On(() => e());
        }
        async participate(t) {
          for (const e of this.participants) await e.participate(t);
        }
        dispose() {
          this.participants.clear(), super.dispose();
        }
      }, Dag = class {
        constructor(t) {
          this._acceptsOutOfWorkspaceFilesKey = "acceptsOutOfWorkspaceFiles", this._isEmptyWorkspaceTrustedKey = "isEmptyWorkspaceTrusted", t ? (this._memento = new lme("workspaceTrust", t), this._mementoObject = this._memento.getMemento(1, 1)) : this._mementoObject = {};
        }
        get acceptsOutOfWorkspaceFiles() {
          return this._mementoObject[this._acceptsOutOfWorkspaceFilesKey] ?? !1;
        }
        set acceptsOutOfWorkspaceFiles(t) {
          this._mementoObject[this._acceptsOutOfWorkspaceFilesKey] = t, this._memento?.saveMemento();
        }
        get isEmptyWorkspaceTrusted() {
          return this._mementoObject[this._isEmptyWorkspaceTrustedKey];
        }
        set isEmptyWorkspaceTrusted(t) {
          this._mementoObject[this._isEmptyWorkspaceTrustedKey] = t, this._memento?.saveMemento();
        }
      }, Cn(zCe, M1s, 1);
    }
  }),
  gye,
  D1s,
  NTe = L({
    "extensionManifestPropertiesService.js"() {
      "use strict";

      E(), ur(), M0(), d5(), n5(), ho(), au(), kt(), Un(), Ve(), S3i(), Eo(), qx(), Xi(), Ri(), gye = Qn("extensionManifestPropertiesService"), D1s = class extends at {
        constructor(t, e, n, i) {
          super(), this.productService = t, this.configurationService = e, this.workspaceTrustEnablementService = n, this.logService = i, this._extensionPointExtensionKindsMap = null, this._productExtensionKindsMap = null, this._configuredExtensionKindsMap = null, this._productVirtualWorkspaceSupportMap = null, this._configuredVirtualWorkspaceSupportMap = null, this._configuredExtensionWorkspaceTrustRequestMap = new D4();
          const r = e.inspect(m2l).userValue || {};
          for (const s of Object.keys(r)) this._configuredExtensionWorkspaceTrustRequestMap.set(s, r[s]);
          if (this._productExtensionWorkspaceTrustRequestMap = new Map(), t.extensionUntrustedWorkspaceSupport) for (const s of Object.keys(t.extensionUntrustedWorkspaceSupport)) this._productExtensionWorkspaceTrustRequestMap.set(s, t.extensionUntrustedWorkspaceSupport[s]);
        }
        prefersExecuteOnUI(t) {
          const e = this.getExtensionKind(t);
          return e.length > 0 && e[0] === "ui";
        }
        prefersExecuteOnWorkspace(t) {
          const e = this.getExtensionKind(t);
          return e.length > 0 && e[0] === "workspace";
        }
        prefersExecuteOnWeb(t) {
          const e = this.getExtensionKind(t);
          return e.length > 0 && e[0] === "web";
        }
        canExecuteOnUI(t) {
          return this.getExtensionKind(t).some(n => n === "ui");
        }
        canExecuteOnWorkspace(t) {
          return this.getExtensionKind(t).some(n => n === "workspace");
        }
        canExecuteOnWeb(t) {
          return this.getExtensionKind(t).some(n => n === "web");
        }
        getExtensionKind(t) {
          const e = this.deduceExtensionKind(t),
            n = this.getConfiguredExtensionKind(t);
          if (n && n.length > 0) {
            const i = [];
            for (const r of n) r !== "-web" && i.push(r);
            return n.includes("-web") && !i.length && (i.push("ui"), i.push("workspace")), ih && !n.includes("-web") && !n.includes("web") && e.includes("web") && i.push("web"), i;
          }
          return e;
        }
        getUserConfiguredExtensionKind(t) {
          if (this._configuredExtensionKindsMap === null) {
            const n = new D4(),
              i = this.configurationService.getValue("remote.extensionKind") || {};
            for (const r of Object.keys(i)) n.set(r, i[r]);
            this._configuredExtensionKindsMap = n;
          }
          const e = this._configuredExtensionKindsMap.get(t.id);
          return e ? this.toArray(e) : void 0;
        }
        getExtensionUntrustedWorkspaceSupportType(t) {
          if (!this.workspaceTrustEnablementService.isWorkspaceTrustEnabled() || !t.main) return !0;
          const e = this.getConfiguredExtensionWorkspaceTrustRequest(t),
            n = this.getProductExtensionWorkspaceTrustRequest(t);
          return e !== void 0 ? e : n?.override !== void 0 ? n.override : t.capabilities?.untrustedWorkspaces?.supported !== void 0 ? t.capabilities.untrustedWorkspaces.supported : n?.default !== void 0 ? n.default : !1;
        }
        getExtensionVirtualWorkspaceSupportType(t) {
          const e = this.getConfiguredVirtualWorkspaceSupport(t);
          if (e !== void 0) return e;
          const n = this.getProductVirtualWorkspaceSupport(t);
          if (n?.override !== void 0) return n.override;
          const i = t.capabilities?.virtualWorkspaces;
          if (lP(i)) return i;
          if (i) {
            const r = i.supported;
            if (lP(r) || r === "limited") return r;
          }
          return n?.default !== void 0 ? n.default : !0;
        }
        deduceExtensionKind(t) {
          if (t.main) return t.browser ? ih ? ["workspace", "web"] : ["workspace"] : ["workspace"];
          if (t.browser) return ["web"];
          let e = [...qZp];
          if ((TC(t.extensionPack) || TC(t.extensionDependencies)) && (e = ih ? ["workspace", "web"] : ["workspace"]), t.contributes) for (const n of Object.keys(t.contributes)) {
            const i = this.getSupportedExtensionKindsForExtensionPoint(n);
            i.length && (e = e.filter(r => i.includes(r)));
          }
          return e.length || this.logService.warn("Cannot deduce extensionKind for extension", CG(t.publisher, t.name)), e;
        }
        getSupportedExtensionKindsForExtensionPoint(t) {
          if (this._extensionPointExtensionKindsMap === null) {
            const n = new Map();
            vI.getExtensionPoints().forEach(i => n.set(i.name, i.defaultExtensionKind || [])), this._extensionPointExtensionKindsMap = n;
          }
          let e = this._extensionPointExtensionKindsMap.get(t);
          return e || (e = this.productService.extensionPointExtensionKind ? this.productService.extensionPointExtensionKind[t] : void 0, e) ? e : ih ? ["workspace", "web"] : ["workspace"];
        }
        getConfiguredExtensionKind(t) {
          const e = {
            id: CG(t.publisher, t.name)
          };
          let n = this.getUserConfiguredExtensionKind(e);
          return typeof n < "u" ? this.toArray(n) : (n = this.getProductExtensionKind(t), typeof n < "u" ? n : (n = t.extensionKind, typeof n < "u" ? (n = this.toArray(n), n.filter(i => ["ui", "workspace"].includes(i))) : null));
        }
        getProductExtensionKind(t) {
          if (this._productExtensionKindsMap === null) {
            const n = new D4();
            if (this.productService.extensionKind) for (const i of Object.keys(this.productService.extensionKind)) n.set(i, this.productService.extensionKind[i]);
            this._productExtensionKindsMap = n;
          }
          const e = CG(t.publisher, t.name);
          return this._productExtensionKindsMap.get(e);
        }
        getProductVirtualWorkspaceSupport(t) {
          if (this._productVirtualWorkspaceSupportMap === null) {
            const n = new D4();
            if (this.productService.extensionVirtualWorkspacesSupport) for (const i of Object.keys(this.productService.extensionVirtualWorkspacesSupport)) n.set(i, this.productService.extensionVirtualWorkspacesSupport[i]);
            this._productVirtualWorkspaceSupportMap = n;
          }
          const e = CG(t.publisher, t.name);
          return this._productVirtualWorkspaceSupportMap.get(e);
        }
        getConfiguredVirtualWorkspaceSupport(t) {
          if (this._configuredVirtualWorkspaceSupportMap === null) {
            const n = new D4(),
              i = this.configurationService.getValue("extensions.supportVirtualWorkspaces") || {};
            for (const r of Object.keys(i)) i[r] !== void 0 && n.set(r, i[r]);
            this._configuredVirtualWorkspaceSupportMap = n;
          }
          const e = CG(t.publisher, t.name);
          return this._configuredVirtualWorkspaceSupportMap.get(e);
        }
        getConfiguredExtensionWorkspaceTrustRequest(t) {
          const e = CG(t.publisher, t.name),
            n = this._configuredExtensionWorkspaceTrustRequestMap.get(e);
          if (n && (n.version === void 0 || n.version === t.version)) return n.supported;
        }
        getProductExtensionWorkspaceTrustRequest(t) {
          const e = CG(t.publisher, t.name);
          return this._productExtensionWorkspaceTrustRequestMap.get(e);
        }
        toArray(t) {
          return Array.isArray(t) ? t : t === "ui" ? ["ui", "workspace"] : [t];
        }
      }, D1s = Ae([F(0, _c), F(1, fi), F(2, vKt), F(3, Ni)], D1s), Cn(gye, D1s, 1);
    }
  }),
  N1s,
  qA0 = L({
    "workingCopyFileOperationParticipant.js"() {
      "use strict";

      E(), Xi(), Ve(), ur(), v8(), N1s = class extends at {
        constructor(t, e) {
          super(), this.logService = t, this.configurationService = e, this.participants = new WN();
        }
        addFileOperationParticipant(t) {
          const e = this.participants.push(t);
          return On(() => e());
        }
        async participate(t, e, n, i) {
          const r = this.configurationService.getValue("files.participants.timeout");
          if (!(typeof r != "number" || r <= 0)) for (const s of this.participants) try {
            await s.participate(t, e, n, r, i);
          } catch (o) {
            this.logService.warn(o);
          }
        }
        dispose() {
          this.participants.clear(), super.dispose();
        }
      }, N1s = Ae([F(0, Ni), F(1, fi)], N1s);
    }
  }),
  L1s,
  zA0 = L({
    "storedFileWorkingCopySaveParticipant.js"() {
      "use strict";

      E(), Xn(), fo(), Xi(), sb(), Ve(), v8(), bi(), Gs(), Lt(), L1s = class extends at {
        constructor(t, e) {
          super(), this.logService = t, this.progressService = e, this.saveParticipants = new WN();
        }
        get length() {
          return this.saveParticipants.size;
        }
        addSaveParticipant(t) {
          const e = this.saveParticipants.push(t);
          return On(() => e());
        }
        async participate(t, e, n, i) {
          const r = new Al(i);
          t.model?.pushStackElement(), n.report({
            message: D(13491, null)
          });
          let s = !1;
          if (await this.progressService.withProgress({
            priority: $S.URGENT,
            location: 15,
            cancellable: D(13492, null),
            delay: t.isDirty() ? 5e3 : 3e3
          }, async o => {
            const a = Array.from(this.saveParticipants).sort((l, c) => {
              const u = l.ordinal ?? 0,
                d = c.ordinal ?? 0;
              return u - d;
            });
            for (const l of a) {
              if (r.token.isCancellationRequested || t.isDisposed()) break;
              try {
                const c = l.participate(t, e, o, r.token);
                await QE(c, r.token);
              } catch (c) {
                Ra(c) ? r.token.isCancellationRequested || (r.cancel(), s = !0) : this.logService.error(c);
              }
            }
          }, () => {
            r.cancel();
          }), t.model?.pushStackElement(), r.dispose(), s) throw new Mc();
        }
        dispose() {
          this.saveParticipants.clear(), super.dispose();
        }
      }, L1s = Ae([F(0, Ni), F(1, HS)], L1s);
    }
  }),
  NX,
  O1s