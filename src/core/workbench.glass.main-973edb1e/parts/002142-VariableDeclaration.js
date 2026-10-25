var Mwl,
  Dwl,
  hGf,
  Qbe,
  Kfs,
  O_ = L({
    "projectService.js"() {
      "use strict";

      E(), zo(), Ve(), Yi(), Gl(), Rr(), Sn(), Un(), kt(), Xi(), S_(), wr(), HD(), xS(), CPi(), vb(), i1(), Ug(), ul(), Bh(), n7(), IIt(), VWf(), dPi(), APi(), $B(), Ale(), nGf(), Mwl = 1008 * 60 * 60 * 1e3, Dwl = new WeakMap(), hGf = 3, Qbe = gl("projectService"), Kfs = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.agentRepositoryService = t, this.cloudEnvironmentTemplateService = e, this.explorerOrchestratorService = n, this.workspaceMetadataService = i, this.workspacesService = r, this.logService = s, this._recentlyOpenedWorkspaceProjects = new aa([]), this._recentlyOpenedRefreshGeneration = 0;
          let o = [];
          const a = new aa([]),
            l = this._register(new ua()),
            c = () => {
              const p = this.agentRepositoryService.agents.value,
                f = Date.now() - Mwl,
                g = aGf(p, f),
                _ = uGf(p, f),
                b = [...g, ..._];
              b.sort((y, S) => (S.lastUsedAt ?? 0) - (y.lastUsedAt ?? 0)), o = a_0(o, b), a.set(o);
            },
            u = this._register(new BYt(() => "recompute", () => c())),
            d = () => {
              u.schedule(void 0);
            },
            h = p => {
              const f = new Set(p.map(g => g.id));
              for (const [g] of l) f.has(g) || l.deleteAndDispose(g);
              for (const g of p) l.has(g.id) || l.set(g.id, g.trackedGitRepos.onChange(() => d()));
            };
          h(this.agentRepositoryService.agents.value), c(), this._register(this.agentRepositoryService.agents.onChange(p => {
            h(p), d();
          })), this.projects = a, this.settingsWorkspaceProjects = this._register(new I4e([this.projects, this._recentlyOpenedWorkspaceProjects], (p, f) => Kv0(p, f))), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => void this._refreshRecentlyOpenedWorkspaceProjects())), this._register(this.workspaceMetadataService.onDidChangeMetadata(() => void this._refreshRecentlyOpenedWorkspaceProjects())), this._refreshRecentlyOpenedWorkspaceProjects();
        }
        getProjectSiblingSections({
          selectedTarget: t
        }) {
          const e = LPn(t, this.workspaceMetadataService),
            n = HYt(e);
          if (n === void 0) return {
            primarySiblings: [],
            suggestedSiblings: [],
            cloudAvailability: {
              status: "no_repo"
            }
          };
          const i = this.cloudEnvironmentTemplateService.data.value.githubRepos,
            r = t !== void 0 && Ues(t) ? EYk(this.workspaceMetadataService.getMetadata(t.id)) : [],
            s = e.length !== 1 ? [] : this.workspaceMetadataService.getAllMetadata().flatMap(K => K.trackedGitRepos).map(PPn).filter(K => K.some(G => HYt([G]) === n)).flat(),
            o = {
              repoUrls: e,
              githubNodeId: t?.type === "gitRepo" ? t.mirrorGithubNodeId?.trim() || t.scmRepoNodeId?.trim() : void 0
            },
            a = new Set([n, ...TPi(o, i)]),
            l = e.length > 1 ? MPn(o, i) : [...new Set([...MPn(o, i), ...r, ...s].flatMap(K => MPn({
              repoUrls: [K]
            }, i)))];
          if (e.length === 1) for (const K of l) {
            const G = HYt([K]);
            G !== void 0 && a.add(G);
          }
          const c = K => {
              const G = Zv0(K);
              if (!(G === void 0 || !a.has(G))) return {
                type: "workspace",
                project: K
              };
            },
            u = this.workspaceMetadataService.getAllMetadata().map(K => zfs(K)).filter(K => K !== void 0),
            d = u.filter(K => K.worktreePath !== void 0),
            h = new Map(u.map(K => [K.workspaceIdentifier.id, K])),
            p = K => h.get(K.workspaceIdentifier.id) ?? K,
            f = [],
            g = [],
            _ = new Set(),
            b = new Set(),
            y = (K, G) => {
              const Y = s_0(K, G, t, this.workspaceMetadataService);
              if (Y === "skip") return;
              const Q = c(K);
              if (!Q) return;
              const X = Rwl(K);
              if (Y === "primary") {
                if (_.has(X)) return;
                _.add(X), f.push(Q);
                return;
              }
              _.has(X) || b.has(X) || (b.add(X), g.push(Q));
            },
            S = (K, G) => y(p(K), G);
          for (const K of this.projects.value) lS(K) && S(K, "primary");
          for (const K of this._recentlyOpenedWorkspaceProjects.value) S(K, "primary");
          const k = zWf(this.explorerOrchestratorService.remoteExplorerItems.value);
          for (const K of d) y(K, "suggested");
          for (const K of k) S(K, "suggested");
          for (const K of u) Awl(K) && y(K, "suggested");
          if (f.length === 0 && g.length === 0) {
            const G = (e.length > 1 ? [e] : l.map(ee => [ee])).flatMap(ee => tGf(this.workspaceMetadataService, ee)),
              Y = [],
              Q = [];
            for (const ee of G) {
              let te, ie;
              for (const re of ee.candidates) {
                const se = ZWf(re.metadata, re.workspaceIdentifier);
                if (!se) continue;
                const oe = Pwl(se, t, this.workspaceMetadataService);
                oe === "primary" && !te ? te = se : oe === "suggested" && !ie && (ie = se);
              }
              te ? Y.push(te) : ie && Q.push(ie);
            }
            const X = [...Y.map(ee => ({
              project: ee,
              placement: "primary"
            })), ...Q.map(ee => ({
              project: ee,
              placement: "suggested"
            }))].slice(0, hGf);
            for (const {
              project: ee,
              placement: te
            } of X) y(ee, te);
          }
          const w = [...f],
            T = new Set(l),
            I = this.cloudEnvironmentTemplateService.data.value,
            A = pMe(I),
            P = e.length > 1 ? t_0(A, e) : Q5f(A, a);
          for (const K of P) w.push({
            type: "cloud",
            template: K
          });
          const M = e_0(e),
            N = J1k({
              allowOriginRepos: M,
              selectedTargetRepoUrls: T,
              cloudProjectRepoKeys: v1l(A)
            }),
            O = lGf(e),
            U = I.gitRepoFetchedAuthEpoch !== null && I.gitRepoFetchedAuthEpoch === I.gitRepoAuthEpoch,
            j = I.gitRepoFetchFailedAuthEpoch !== null && I.gitRepoFetchFailedAuthEpoch === I.gitRepoAuthEpoch,
            $ = (() => {
              if (I.githubConnected === !1 && O !== void 0 && N.status !== "available") return {
                status: "needs_github_connect",
                repoUrl: O
              };
              if (!U && O !== void 0 && N.status !== "available") return j ? {
                status: "github_access_check_failed",
                repoUrl: O
              } : {
                status: "checking_github_access",
                repoUrl: O
              };
              if (N.status !== "available" && this.cloudEnvironmentTemplateService.lookUpGitReposMissingFromCatalog(e)) {
                const K = e.find(G => this.cloudEnvironmentTemplateService.isGitRepoLookupPending(G));
                if (K !== void 0) return {
                  status: "checking_github_access",
                  repoUrl: K
                };
                if (N.status === "needs_github_connect") return {
                  status: "repo_not_accessible",
                  repoUrl: N.repoUrl
                };
              }
              return N;
            })(),
            H = $.status === "available",
            W = $.status === "needs_github_connect" || $.status === "repo_not_accessible" ? $.repoUrl : void 0;
          if (!w.some(K => K.type === "cloud")) {
            const K = I.githubConnected === !1 ? n_0(A) : A,
              G = M ? g1l(l, K, {
                mirrorGithubNodeId: o.githubNodeId
              }) : void 0;
            if (G !== void 0) w.push({
              type: "cloud",
              template: G
            });else {
              const Y = H ? l.find(ube) : W;
              Y && w.push({
                type: "cloud",
                template: {
                  type: "gitRepo",
                  name: Y,
                  url: Y
                }
              });
            }
          }
          return {
            primarySiblings: w,
            suggestedSiblings: g,
            cloudAvailability: $
          };
        }
        async _refreshRecentlyOpenedWorkspaceProjects() {
          const t = ++this._recentlyOpenedRefreshGeneration;
          try {
            const e = await this.workspacesService.getRecentlyOpened(),
              n = Iwl(this.workspaceMetadataService),
              i = await JWf(this.workspacesService, e, n);
            if (t !== this._recentlyOpenedRefreshGeneration) return;
            this._recentlyOpenedWorkspaceProjects.set([...i.values()]);
          } catch (e) {
            if (t !== this._recentlyOpenedRefreshGeneration) return;
            this.logService.warn("[ProjectService] Failed to refresh recently opened workspaces.", e), this._recentlyOpenedWorkspaceProjects.set([]);
          }
        }
      }, Kfs = Ae([F(0, oa), F(1, $1), F(2, RPn), F(3, tg), F(4, sN), F(5, Ni)], Kfs), Cn(Qbe, Kfs, 1, 1);
    }
  }),
  l_0,
  ome,
  Yfs,
  c_0,
  Jb,
  MG,
  xIt,
  pGf,
  Nwl,
  K4,
  UC = L({
    "terminal.js"() {
      "use strict";

      E(), kt(), Vi(), To(), Ve(), l_0 = new pn("terminalTabFocusMode", !1, !0), ome = (t => (t[t.Api = 0] = "Api", t[t.Process = 1] = "Process", t[t.Sequence = 2] = "Sequence", t[t.Config = 3] = "Config", t))(ome || {}), Yfs = (t => (t.LocalPty = "localPty", t.PtyHost = "ptyHost", t.PtyHostWindow = "ptyHostWindow", t.Logger = "logger", t.Heartbeat = "heartbeat", t))(Yfs || {}), c_0 = Qn("ptyService"), Jb = (t => (t[t.Panel = 1] = "Panel", t[t.Editor = 2] = "Editor", t))(Jb || {}), MG = (t => (t[t.Unknown = 0] = "Unknown", t[t.Shutdown = 1] = "Shutdown", t[t.Process = 2] = "Process", t[t.User = 3] = "User", t[t.Extension = 4] = "Extension", t))(MG || {}), xIt = {
        Backend: "workbench.contributions.terminal.processBackend"
      }, pGf = class {
        constructor() {
          this._backends = new Map();
        }
        get backends() {
          return this._backends;
        }
        registerTerminalBackend(t) {
          const e = this._sanitizeRemoteAuthority(t.remoteAuthority);
          if (this._backends.has(e)) throw new Error(`A terminal backend with remote authority '${e}' was already registered.`);
          return this._backends.set(e, t), On(() => {
            this._backends.get(e) === t && this._backends.delete(e);
          });
        }
        getTerminalBackend(t) {
          return this._backends.get(this._sanitizeRemoteAuthority(t));
        }
        _sanitizeRemoteAuthority(t) {
          return t?.toLowerCase() ?? "";
        }
      }, Ui.add(xIt.Backend, new pGf()), Nwl = Qn("localPtyService"), K4 = Qn("terminalLogService");
    }
  }),
  PPi,
  mGf = L({
    "resourceEditorInput.js"() {
      "use strict";

      E(), BO(), fs(), Xf(), Rr(), ZI(), ur(), mT(), zPe(), PPi = class extends MA {
        constructor(t, e, n, i, r, s, o) {
          super(), this.resource = t, this.labelService = n, this.fileService = i, this.filesConfigurationService = r, this.textResourceConfigurationService = s, this.customEditorLabelService = o, this._name = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._preferredResource = e || t, this.registerListeners();
        }
        get capabilities() {
          let t = 32;
          return this.fileService.hasProvider(this.resource) ? this.filesConfigurationService.isReadonly(this.resource) && (t |= 2) : t |= 4, t & 2 || (t |= 128), t;
        }
        get preferredResource() {
          return this._preferredResource;
        }
        registerListeners() {
          this._register(this.labelService.onDidChangeFormatters(t => this.onLabelEvent(t.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(t => this.onLabelEvent(t.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(t => this.onLabelEvent(t.scheme))), this._register(this.customEditorLabelService.onDidChange(() => this.updateLabel())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire()));
        }
        onLabelEvent(t) {
          t === this._preferredResource.scheme && this.updateLabel();
        }
        updateLabel() {
          this._name = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._onDidChangeLabel.fire();
        }
        setPreferredResource(t) {
          Xc(t, this._preferredResource) || (this._preferredResource = t, this.updateLabel());
        }
        getName() {
          return typeof this._name != "string" && (this._name = this.customEditorLabelService.getName(this._preferredResource) ?? this.labelService.getUriBasenameLabel(this._preferredResource)), this._name;
        }
        getDescription(t = 1) {
          switch (t) {
            case 0:
              return this.shortDescription;
            case 2:
              return this.longDescription;
            case 1:
            default:
              return this.mediumDescription;
          }
        }
        get shortDescription() {
          return typeof this._shortDescription != "string" && (this._shortDescription = this.labelService.getUriBasenameLabel(Dc(this._preferredResource))), this._shortDescription;
        }
        get mediumDescription() {
          return typeof this._mediumDescription != "string" && (this._mediumDescription = this.labelService.getUriLabel(Dc(this._preferredResource), {
            relative: !0
          })), this._mediumDescription;
        }
        get longDescription() {
          return typeof this._longDescription != "string" && (this._longDescription = this.labelService.getUriLabel(Dc(this._preferredResource))), this._longDescription;
        }
        get shortTitle() {
          return typeof this._shortTitle != "string" && (this._shortTitle = this.getName()), this._shortTitle;
        }
        get mediumTitle() {
          return typeof this._mediumTitle != "string" && (this._mediumTitle = this.labelService.getUriLabel(this._preferredResource, {
            relative: !0
          })), this._mediumTitle;
        }
        get longTitle() {
          return typeof this._longTitle != "string" && (this._longTitle = this.labelService.getUriLabel(this._preferredResource)), this._longTitle;
        }
        getTitle(t) {
          switch (t) {
            case 0:
              return this.shortTitle;
            case 2:
              return this.longTitle;
            default:
            case 1:
              return this.mediumTitle;
          }
        }
        isReadonly() {
          return this.filesConfigurationService.isReadonly(this.resource);
        }
        ensureLimits(t) {
          if (t?.limits) return t.limits;
          const e = d_d(this.resource);
          let n;
          const i = this.textResourceConfigurationService.inspect(this.resource, null, "workbench.editorLargeFileConfirmation");
          return qni(i) && (n = i.value * _A.MB), {
            size: n ?? e
          };
        }
      }, PPi = Ae([F(2, Kp), F(3, Vr), F(4, gT), F(5, ew), F(6, KCe)], PPi);
    }
  });
function MPi(t) {
  return !!t && typeof t == "object" && Array.isArray(t.editorInputs) && t.editorInputs.every(e => e instanceof DG);
}
function u_0(t) {
  return !!t && typeof t == "object" && t.typeId === DG.ID;
}
var DG,
  AIt = L({
    "notebookEditorInput.js"() {
      "use strict";

      E(), WB(), cd(), Gqe(), Rr(), _d(), WEt(), Ve(), oU(), Xf(), Yi(), fs(), mGf(), bi(), za(), ZI(), id(), Lt(), $o(), mT(), zPe(), DG = class extends PPi {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(t, e, a, l, c, h, p), this.viewType = n, this.options = i, this._notebookService = r, this._notebookModelResolverService = s, this._fileDialogService = o, this.editorModelReference = null, this._modelListeners = this._register(new Pt()), this._defaultDirtyState = !1, this._defaultDirtyState = !!i.startDirty, this._sideLoadedListener = r.onDidAddNotebookDocument(f => {
            f.viewType === this.viewType && f.uri.toString() === this.resource.toString() && this.resolve().catch(Sr);
          }), this._register(u.onWillStop(f => {
            if (!f.auto && !this.isDirty()) return;
            const g = f.auto ? D(8380, null, this.getName()) : D(8381, null, this.getName());
            f.veto((async () => {
              const _ = d.findEditors(this);
              return f.auto ? !0 : !(_.length > 0 && (await d.save(_[0])).success);
            })(), g);
          }));
        }
        static getOrCreate(t, e, n, i, r = {}) {
          const s = t.createInstance(DG, e, n, i, r);
          return n && s.setPreferredResource(n), s;
        }
        dispose() {
          this._sideLoadedListener.dispose(), this.editorModelReference?.dispose(), this.editorModelReference = null, super.dispose();
        }
        get typeId() {
          return DG.ID;
        }
        get editorId() {
          return this.viewType;
        }
        get capabilities() {
          let t = 0;
          return this.resource.scheme === Mt.untitled && (t |= 4), this.editorModelReference ? this.editorModelReference.object.isReadonly() && (t |= 2) : this.filesConfigurationService.isReadonly(this.resource) && (t |= 2), t & 2 || (t |= 128), t;
        }
        getDescription(t = 1) {
          if (!this.hasCapability(4) || this.editorModelReference?.object.hasAssociatedFilePath()) return super.getDescription(t);
        }
        isReadonly() {
          return this.editorModelReference ? this.editorModelReference.object.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
        }
        isDirty() {
          return this.editorModelReference ? this.editorModelReference.object.isDirty() : this._defaultDirtyState;
        }
        isSaving() {
          const t = this.editorModelReference?.object;
          return !t || !t.isDirty() || t.hasErrorState || this.hasCapability(4) ? !1 : this.filesConfigurationService.hasShortAutoSaveDelay(this);
        }
        async save(t, e) {
          if (this.editorModelReference) return this.hasCapability(4) ? this.saveAs(t, e) : (await this.editorModelReference.object.save(e), this);
        }
        async saveAs(t, e) {
          if (!this.editorModelReference) return;
          const n = this._notebookService.getContributedNotebookType(this.viewType);
          if (!n) return;
          const i = this.hasCapability(4) ? await this._suggestName(n, this.labelService.getUriBasenameLabel(this.resource)) : this.editorModelReference.object.resource;
          let r;
          if (this.editorModelReference.object.hasAssociatedFilePath()) r = i;else if (r = await this._fileDialogService.pickFileToSave(i, e?.availableFileSystems), !r) return;
          if (!n.matches(r)) {
            const s = n.selectors.map(o => typeof o == "string" ? o : tVt(o) ? `${o} (base ${o.base})` : o.exclude ? `${o.include} (exclude: ${o.exclude})` : `${o.include}`).join(", ");
            throw new Error(`File name ${r} is not supported by ${n.providerDisplayName}.

Please make sure the file name matches following patterns:
${s}`);
          }
          return await this.editorModelReference.object.saveAs(r);
        }
        async _suggestName(t, e) {
          const n = t.selectors[0];
          let i = n && typeof n == "string" ? n : void 0;
          if (!i && n) {
            const r = n.include;
            typeof r == "string" && (i = r);
          }
          if (i) {
            const r = /^\*\.([A-Za-z_-]*)$/.exec(i);
            if (r && r.length > 1) {
              const s = r[1];
              if (!e.endsWith(s)) return js(await this._fileDialogService.defaultFilePath(), e + "." + s);
            }
          }
          return js(await this._fileDialogService.defaultFilePath(), e);
        }
        async rename(t, e) {
          if (this.editorModelReference) return {
            editor: {
              resource: e
            },
            options: {
              override: this.viewType
            }
          };
        }
        async revert(t, e) {
          this.editorModelReference && this.editorModelReference.object.isDirty() && (await this.editorModelReference.object.revert(e));
        }
        async resolve(t, e) {
          if (!(await this._notebookService.canResolve(this.viewType))) return null;
          if (e?.mark("extensionActivated"), this._sideLoadedListener.dispose(), this.editorModelReference) this.editorModelReference.object.load({
            limits: this.ensureLimits(t)
          });else {
            const n = !!(this.capabilities & 512),
              i = await this._notebookModelResolverService.resolve(this.resource, this.viewType, {
                limits: this.ensureLimits(t),
                scratchpad: n,
                viewType: this.editorId
              });
            if (this.editorModelReference) return i.dispose(), this.editorModelReference.object;
            if (this.editorModelReference = i, this.isDisposed()) return this.editorModelReference.dispose(), this.editorModelReference = null, null;
            this._modelListeners.clear(), this._modelListeners.add(this.editorModelReference.object.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._modelListeners.add(this.editorModelReference.object.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this._modelListeners.add(this.editorModelReference.object.onDidRevertUntitled(() => this.dispose())), this.editorModelReference.object.isDirty() && this._onDidChangeDirty.fire();
          }
          if (this.options._backupId) {
            const n = await this._notebookService.withNotebookDataProvider(this.editorModelReference.object.notebook.viewType);
            if (!(n instanceof _at)) throw new Error("CANNOT open file notebook with this provider");
            const i = await n.serializer.dataToNotebook(Ar.fromString(JSON.stringify({
              __webview_backup: this.options._backupId
            })));
            this.editorModelReference.object.notebook.applyEdits([{
              editType: 1,
              index: 0,
              count: this.editorModelReference.object.notebook.length,
              cells: i.cells
            }], !0, void 0, () => {}, void 0, !1), this.options._workingCopy && (this.options._backupId = void 0, this.options._workingCopy = void 0, this.options.startDirty = void 0);
          }
          return this.editorModelReference.object;
        }
        toUntyped() {
          return {
            resource: this.resource,
            options: {
              override: this.viewType
            }
          };
        }
        matches(t) {
          return super.matches(t) ? !0 : t instanceof DG ? this.viewType === t.viewType && Xc(this.resource, t.resource) : jY(t) && t.resource.scheme === RM.scheme ? Xc(this.resource, RM.parse(t.resource)?.notebook) : !1;
        }
      }, DG.ID = "workbench.input.notebook", DG = Ae([F(4, zae), F(5, nMe), F(6, Zy), F(7, Kp), F(8, Vr), F(9, gT), F(10, nd), F(11, mr), F(12, ew), F(13, KCe)], DG);
    }
  }),
  d_0 = L({
    "notebookRange.js"() {
      "use strict";

      E();
    }
  });
function WYt(t) {
  if (!t) return;
  if (t.getId() === nil) return t.getControl();
  if (t.getId() === Asf) return t.getControl().inlineNotebookEditor;
  const e = t.input;
  if (e && MPi(e)) return t.getControl()?.notebookEditor;
}