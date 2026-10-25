var cXh,
  X3o,
  lXh,
  vUn,
  Nar,
  M$e = W({
    "projectService.js"() {
      "use strict";

      I(), Il(), we(), hi(), ga(), Ui(), Qt(), Mn(), nt(), Xn(), Kw(), di(), FR(), JNe(), Dar(), a9(), fB(), L1(), N_(), d0(), RTt(), z3o(), Z8_(), eUn(), tXh(), dB(), AYt(), nXh(), cXh = 1008 * 60 * 60 * 1e3, X3o = new WeakMap(), lXh = 3, vUn = Zu("projectService"), Nar = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this.agentRepositoryService = e, this.cloudEnvironmentTemplateService = t, this.explorerOrchestratorService = n, this.workspaceMetadataService = i, this.workspacesService = r, this.logService = s, this._recentlyOpenedWorkspaceProjects = new zd([]), this._recentlyOpenedRefreshGeneration = 0;
          let o = [];
          const a = new zd([]),
            c = this._register(new fo()),
            l = () => {
              const g = this.agentRepositoryService.agents.value,
                f = Date.now() - cXh,
                v = f7_(g, f),
                b = A7_(g, f),
                y = [...v, ...b];
              y.sort((w, E) => (E.lastUsedAt ?? 0) - (w.lastUsedAt ?? 0)), o = M7_(o, y), a.set(o);
            },
            u = this._register(new HTt(() => "recompute", () => l())),
            h = () => {
              u.schedule(void 0);
            },
            p = g => {
              const f = new Set(g.map(v => v.id));
              for (const [v] of c) f.has(v) || c.deleteAndDispose(v);
              for (const v of g) c.has(v.id) || c.set(v.id, v.trackedGitRepos.onChange(() => h()));
            };
          p(this.agentRepositoryService.agents.value), l(), this._register(this.agentRepositoryService.agents.onChange(g => {
            p(g), h();
          })), this.projects = a, this.settingsWorkspaceProjects = this._register(new yzt([this.projects, this._recentlyOpenedWorkspaceProjects], (g, f) => d7_(g, f))), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => void this._refreshRecentlyOpenedWorkspaceProjects())), this._register(this.workspaceMetadataService.onDidChangeMetadata(() => void this._refreshRecentlyOpenedWorkspaceProjects())), this._refreshRecentlyOpenedWorkspaceProjects();
        }
        getProjectSiblingSections({
          selectedTarget: e
        }) {
          const t = v7_(e, this.workspaceMetadataService),
            n = qTt(t);
          if (n === void 0) return {
            primarySiblings: [],
            suggestedSiblings: [],
            cloudAvailability: {
              status: "no_repo"
            }
          };
          const i = this.cloudEnvironmentTemplateService.data.value.githubRepos,
            r = e !== void 0 && bzi(e) ? r1_(this.workspaceMetadataService.getMetadata(e.id)) : [],
            s = t.length !== 1 ? [] : this.workspaceMetadataService.getAllMetadata().flatMap(X => X.trackedGitRepos).map(V8_).filter(X => X.some(K => qTt([K]) === n)).flat(),
            o = {
              repoUrls: t,
              githubNodeId: e?.type === "gitRepo" ? e.mirrorGithubNodeId?.trim() || e.scmRepoNodeId?.trim() : void 0
            },
            a = new Set([n, ...q8_(o, i)]),
            c = t.length > 1 ? Par(o, i) : [...new Set([...Par(o, i), ...r, ...s].flatMap(X => Par({
              repoUrls: [X]
            }, i)))];
          if (t.length === 1) for (const X of c) {
            const K = qTt([X]);
            K !== void 0 && a.add(K);
          }
          const l = X => {
              const K = b7_(X);
              if (!(K === void 0 || !a.has(K))) return {
                type: "workspace",
                project: X
              };
            },
            u = this.workspaceMetadataService.getAllMetadata().map(X => QYh(X)).filter(X => X !== void 0),
            h = u.filter(X => X.worktreePath !== void 0),
            p = new Map(u.map(X => [X.workspaceIdentifier.id, X])),
            g = X => p.get(X.workspaceIdentifier.id) ?? X,
            f = [],
            v = [],
            b = new Set(),
            y = new Set(),
            w = (X, K) => {
              const Q = x7_(X, K, e, this.workspaceMetadataService);
              if (Q === "skip") return;
              const te = l(X);
              if (!te) return;
              const ee = I7_(X);
              if (Q === "primary") {
                if (b.has(ee)) return;
                b.add(ee), f.push(te);
                return;
              }
              b.has(ee) || y.has(ee) || (y.add(ee), v.push(te));
            },
            E = (X, K) => w(g(X), K);
          for (const X of this.projects.value) iXh(X) && E(X, "primary");
          for (const X of this._recentlyOpenedWorkspaceProjects.value) E(X, "primary");
          const x = X8_(this.explorerOrchestratorService.remoteExplorerItems.value);
          for (const X of h) w(X, "suggested");
          for (const X of x) E(X, "suggested");
          for (const X of u) C7_(X) && w(X, "suggested");
          if (f.length === 0 && v.length === 0) {
            const K = (t.length > 1 ? [t] : c.map(ne => [ne])).flatMap(ne => o7_(this.workspaceMetadataService, ne)),
              Q = [],
              te = [];
            for (const ne of K) {
              let oe, ce;
              for (const le of ne.candidates) {
                const ue = JYh(le.metadata, le.workspaceIdentifier);
                if (!ue) continue;
                const de = oXh(ue, e, this.workspaceMetadataService);
                de === "primary" && !oe ? oe = ue : de === "suggested" && !ce && (ce = ue);
              }
              oe ? Q.push(oe) : ce && te.push(ce);
            }
            const ee = [...Q.map(ne => ({
              project: ne,
              placement: "primary"
            })), ...te.map(ne => ({
              project: ne,
              placement: "suggested"
            }))].slice(0, lXh);
            for (const {
              project: ne,
              placement: oe
            } of ee) w(ne, oe);
          }
          const A = [...f],
            M = new Set(c),
            D = this.cloudEnvironmentTemplateService.data.value,
            L = xsr(D),
            O = t.length > 1 ? k7_(L, t) : RO_(L, a);
          for (const X of O) A.push({
            type: "cloud",
            template: X
          });
          const F = S7_(t),
            H = GGv({
              allowOriginRepos: F,
              selectedTargetRepoUrls: M,
              cloudProjectRepoKeys: y7h(L)
            }),
            B = _7_(t),
            G = D.gitRepoFetchedAuthEpoch !== null && D.gitRepoFetchedAuthEpoch === D.gitRepoAuthEpoch,
            j = D.gitRepoFetchFailedAuthEpoch !== null && D.gitRepoFetchFailedAuthEpoch === D.gitRepoAuthEpoch,
            q = (() => {
              if (D.githubConnected === !1 && B !== void 0 && H.status !== "available") return {
                status: "needs_github_connect",
                repoUrl: B
              };
              if (!G && B !== void 0 && H.status !== "available") return j ? {
                status: "github_access_check_failed",
                repoUrl: B
              } : {
                status: "checking_github_access",
                repoUrl: B
              };
              if (H.status !== "available" && this.cloudEnvironmentTemplateService.lookUpGitReposMissingFromCatalog(t)) {
                const X = t.find(K => this.cloudEnvironmentTemplateService.isGitRepoLookupPending(K));
                if (X !== void 0) return {
                  status: "checking_github_access",
                  repoUrl: X
                };
                if (H.status === "needs_github_connect") return {
                  status: "repo_not_accessible",
                  repoUrl: H.repoUrl
                };
              }
              return H;
            })(),
            z = q.status === "available",
            Y = q.status === "needs_github_connect" || q.status === "repo_not_accessible" ? q.repoUrl : void 0;
          if (!A.some(X => X.type === "cloud")) {
            const X = D.githubConnected === !1 ? w7_(L) : L,
              K = F ? TO_(c, X, {
                mirrorGithubNodeId: o.githubNodeId
              }) : void 0;
            if (K !== void 0) A.push({
              type: "cloud",
              template: K
            });else {
              const Q = z ? c.find(Ujt) : Y;
              Q && A.push({
                type: "cloud",
                template: {
                  type: "gitRepo",
                  name: Q,
                  url: Q
                }
              });
            }
          }
          return {
            primarySiblings: A,
            suggestedSiblings: v,
            cloudAvailability: q
          };
        }
        async _refreshRecentlyOpenedWorkspaceProjects() {
          const e = ++this._recentlyOpenedRefreshGeneration;
          try {
            const t = await this.workspacesService.getRecentlyOpened(),
              n = t7_(this.workspaceMetadataService),
              i = await s7_(this.workspacesService, t, n);
            if (e !== this._recentlyOpenedRefreshGeneration) return;
            this._recentlyOpenedWorkspaceProjects.set([...i.values()]);
          } catch (t) {
            if (e !== this._recentlyOpenedRefreshGeneration) return;
            this.logService.warn("[ProjectService] Failed to refresh recently opened workspaces.", t), this._recentlyOpenedWorkspaceProjects.set([]);
          }
        }
      }, Nar = re([C(0, $f), C(1, TEe), C(2, mUn), C(3, G2), C(4, JD), C(5, Gn)], Nar), un(vUn, Nar, 1, 1);
    }
  }),
  D7_,
  ane,
  Oar,
  P7_,
  Mf,
  rj,
  grt,
  uXh,
  Z3o,
  FN,
  Tw = W({
    "terminal.js"() {
      "use strict";

      I(), nt(), dn(), pr(), we(), D7_ = new Mt("terminalTabFocusMode", !1, !0), ane = (e => (e[e.Api = 0] = "Api", e[e.Process = 1] = "Process", e[e.Sequence = 2] = "Sequence", e[e.Config = 3] = "Config", e))(ane || {}), Oar = (e => (e.LocalPty = "localPty", e.PtyHost = "ptyHost", e.PtyHostWindow = "ptyHostWindow", e.Logger = "logger", e.Heartbeat = "heartbeat", e))(Oar || {}), P7_ = vn("ptyService"), Mf = (e => (e[e.Panel = 1] = "Panel", e[e.Editor = 2] = "Editor", e))(Mf || {}), rj = (e => (e[e.Unknown = 0] = "Unknown", e[e.Shutdown = 1] = "Shutdown", e[e.Process = 2] = "Process", e[e.User = 3] = "User", e[e.Extension = 4] = "Extension", e))(rj || {}), grt = {
        Backend: "workbench.contributions.terminal.processBackend"
      }, uXh = class {
        constructor() {
          this._backends = new Map();
        }
        get backends() {
          return this._backends;
        }
        registerTerminalBackend(e) {
          const t = this._sanitizeRemoteAuthority(e.remoteAuthority);
          if (this._backends.has(t)) throw new Error(`A terminal backend with remote authority '${t}' was already registered.`);
          return this._backends.set(t, e), en(() => {
            this._backends.get(t) === e && this._backends.delete(t);
          });
        }
        getTerminalBackend(e) {
          return this._backends.get(this._sanitizeRemoteAuthority(e));
        }
        _sanitizeRemoteAuthority(e) {
          return e?.toLowerCase() ?? "";
        }
      }, yn.add(grt.Backend, new uXh()), Z3o = vn("localPtyService"), FN = vn("terminalLogService");
    }
  }),
  _Un,
  dXh = W({
    "resourceEditorInput.js"() {
      "use strict";

      I(), Bx(), Wi(), xu(), Ui(), aE(), Sn(), L_(), ipe(), _Un = class extends p0 {
        constructor(e, t, n, i, r, s, o) {
          super(), this.resource = e, this.labelService = n, this.fileService = i, this.filesConfigurationService = r, this.textResourceConfigurationService = s, this.customEditorLabelService = o, this._name = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._preferredResource = t || e, this.registerListeners();
        }
        get capabilities() {
          let e = 32;
          return this.fileService.hasProvider(this.resource) ? this.filesConfigurationService.isReadonly(this.resource) && (e |= 2) : e |= 4, e & 2 || (e |= 128), e;
        }
        get preferredResource() {
          return this._preferredResource;
        }
        registerListeners() {
          this._register(this.labelService.onDidChangeFormatters(e => this.onLabelEvent(e.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(e => this.onLabelEvent(e.scheme))), this._register(this.fileService.onDidChangeFileSystemProviderCapabilities(e => this.onLabelEvent(e.scheme))), this._register(this.customEditorLabelService.onDidChange(() => this.updateLabel())), this._register(this.filesConfigurationService.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire()));
        }
        onLabelEvent(e) {
          e === this._preferredResource.scheme && this.updateLabel();
        }
        updateLabel() {
          this._name = void 0, this._shortDescription = void 0, this._mediumDescription = void 0, this._longDescription = void 0, this._shortTitle = void 0, this._mediumTitle = void 0, this._longTitle = void 0, this._onDidChangeLabel.fire();
        }
        setPreferredResource(e) {
          xc(e, this._preferredResource) || (this._preferredResource = e, this.updateLabel());
        }
        getName() {
          return typeof this._name != "string" && (this._name = this.customEditorLabelService.getName(this._preferredResource) ?? this.labelService.getUriBasenameLabel(this._preferredResource)), this._name;
        }
        getDescription(e = 1) {
          switch (e) {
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
          return typeof this._shortDescription != "string" && (this._shortDescription = this.labelService.getUriBasenameLabel(fl(this._preferredResource))), this._shortDescription;
        }
        get mediumDescription() {
          return typeof this._mediumDescription != "string" && (this._mediumDescription = this.labelService.getUriLabel(fl(this._preferredResource), {
            relative: !0
          })), this._mediumDescription;
        }
        get longDescription() {
          return typeof this._longDescription != "string" && (this._longDescription = this.labelService.getUriLabel(fl(this._preferredResource))), this._longDescription;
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
        getTitle(e) {
          switch (e) {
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
        ensureLimits(e) {
          if (e?.limits) return e.limits;
          const t = Djc(this.resource);
          let n;
          const i = this.textResourceConfigurationService.inspect(this.resource, null, "workbench.editorLargeFileConfirmation");
          return hbn(i) && (n = i.value * zT.MB), {
            size: n ?? t
          };
        }
      }, _Un = re([C(2, pc), C(3, Mi), C(4, Zw), C(5, Fv), C(6, iae)], _Un);
    }
  });
function MYt(e) {
  return !!e && typeof e == "object" && Array.isArray(e.editorInputs) && e.editorInputs.every(t => t instanceof BC);
}
function Q3o(e) {
  return !!e && typeof e == "object" && e.typeId === BC.ID;
}
var BC,
  ZZ = W({
    "notebookEditorInput.js"() {
      "use strict";

      I(), ZD(), Nc(), zw(), Ui(), jc(), aae(), we(), dd(), xu(), hi(), Wi(), dXh(), ii(), Fo(), aE(), mc(), ut(), $i(), L_(), ipe(), BC = class extends _Un {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(e, t, a, c, l, p, g), this.viewType = n, this.options = i, this._notebookService = r, this._notebookModelResolverService = s, this._fileDialogService = o, this.editorModelReference = null, this._modelListeners = this._register(new We()), this._defaultDirtyState = !1, this._defaultDirtyState = !!i.startDirty, this._sideLoadedListener = r.onDidAddNotebookDocument(f => {
            f.viewType === this.viewType && f.uri.toString() === this.resource.toString() && this.resolve().catch(Vr);
          }), this._register(u.onWillStop(f => {
            if (!f.auto && !this.isDirty()) return;
            const v = f.auto ? k(8380, null, this.getName()) : k(8381, null, this.getName());
            f.veto((async () => {
              const b = h.findEditors(this);
              return f.auto ? !0 : !(b.length > 0 && (await h.save(b[0])).success);
            })(), v);
          }));
        }
        static getOrCreate(e, t, n, i, r = {}) {
          const s = e.createInstance(BC, t, n, i, r);
          return n && s.setPreferredResource(n), s;
        }
        dispose() {
          this._sideLoadedListener.dispose(), this.editorModelReference?.dispose(), this.editorModelReference = null, super.dispose();
        }
        get typeId() {
          return BC.ID;
        }
        get editorId() {
          return this.viewType;
        }
        get capabilities() {
          let e = 0;
          return this.resource.scheme === ft.untitled && (e |= 4), this.editorModelReference ? this.editorModelReference.object.isReadonly() && (e |= 2) : this.filesConfigurationService.isReadonly(this.resource) && (e |= 2), e & 2 || (e |= 128), e;
        }
        getDescription(e = 1) {
          if (!this.hasCapability(4) || this.editorModelReference?.object.hasAssociatedFilePath()) return super.getDescription(e);
        }
        isReadonly() {
          return this.editorModelReference ? this.editorModelReference.object.isReadonly() : this.filesConfigurationService.isReadonly(this.resource);
        }
        isDirty() {
          return this.editorModelReference ? this.editorModelReference.object.isDirty() : this._defaultDirtyState;
        }
        isSaving() {
          const e = this.editorModelReference?.object;
          return !e || !e.isDirty() || e.hasErrorState || this.hasCapability(4) ? !1 : this.filesConfigurationService.hasShortAutoSaveDelay(this);
        }
        async save(e, t) {
          if (this.editorModelReference) return this.hasCapability(4) ? this.saveAs(e, t) : (await this.editorModelReference.object.save(t), this);
        }
        async saveAs(e, t) {
          if (!this.editorModelReference) return;
          const n = this._notebookService.getContributedNotebookType(this.viewType);
          if (!n) return;
          const i = this.hasCapability(4) ? await this._suggestName(n, this.labelService.getUriBasenameLabel(this.resource)) : this.editorModelReference.object.resource;
          let r;
          if (this.editorModelReference.object.hasAssociatedFilePath()) r = i;else if (r = await this._fileDialogService.pickFileToSave(i, t?.availableFileSystems), !r) return;
          if (!n.matches(r)) {
            const s = n.selectors.map(o => typeof o == "string" ? o : Int(o) ? `${o} (base ${o.base})` : o.exclude ? `${o.include} (exclude: ${o.exclude})` : `${o.include}`).join(", ");
            throw new Error(`File name ${r} is not supported by ${n.providerDisplayName}.

Please make sure the file name matches following patterns:
${s}`);
          }
          return await this.editorModelReference.object.saveAs(r);
        }
        async _suggestName(e, t) {
          const n = e.selectors[0];
          let i = n && typeof n == "string" ? n : void 0;
          if (!i && n) {
            const r = n.include;
            typeof r == "string" && (i = r);
          }
          if (i) {
            const r = /^\*\.([A-Za-z_-]*)$/.exec(i);
            if (r && r.length > 1) {
              const s = r[1];
              if (!t.endsWith(s)) return Zr(await this._fileDialogService.defaultFilePath(), t + "." + s);
            }
          }
          return Zr(await this._fileDialogService.defaultFilePath(), t);
        }
        async rename(e, t) {
          if (this.editorModelReference) return {
            editor: {
              resource: t
            },
            options: {
              override: this.viewType
            }
          };
        }
        async revert(e, t) {
          this.editorModelReference && this.editorModelReference.object.isDirty() && (await this.editorModelReference.object.revert(t));
        }
        async resolve(e, t) {
          if (!(await this._notebookService.canResolve(this.viewType))) return null;
          if (t?.mark("extensionActivated"), this._sideLoadedListener.dispose(), this.editorModelReference) this.editorModelReference.object.load({
            limits: this.ensureLimits(e)
          });else {
            const n = !!(this.capabilities & 512),
              i = await this._notebookModelResolverService.resolve(this.resource, this.viewType, {
                limits: this.ensureLimits(e),
                scratchpad: n,
                viewType: this.editorId
              });
            if (this.editorModelReference) return i.dispose(), this.editorModelReference.object;
            if (this.editorModelReference = i, this.isDisposed()) return this.editorModelReference.dispose(), this.editorModelReference = null, null;
            this._modelListeners.clear(), this._modelListeners.add(this.editorModelReference.object.onDidChangeDirty(() => this._onDidChangeDirty.fire())), this._modelListeners.add(this.editorModelReference.object.onDidChangeReadonly(() => this._onDidChangeCapabilities.fire())), this._modelListeners.add(this.editorModelReference.object.onDidRevertUntitled(() => this.dispose())), this.editorModelReference.object.isDirty() && this._onDidChangeDirty.fire();
          }
          if (this.options._backupId) {
            const n = await this._notebookService.withNotebookDataProvider(this.editorModelReference.object.notebook.viewType);
            if (!(n instanceof k7e)) throw new Error("CANNOT open file notebook with this provider");
            const i = await n.serializer.dataToNotebook(Ai.fromString(JSON.stringify({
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
        matches(e) {
          return super.matches(e) ? !0 : e instanceof BC ? this.viewType === e.viewType && xc(this.resource, e.resource) : A$(e) && e.resource.scheme === vm.scheme ? xc(this.resource, vm.parse(e.resource)?.notebook) : !1;
        }
      }, BC.ID = "workbench.input.notebook", BC = re([C(4, P_), C(5, XG), C(6, Uf), C(7, pc), C(8, Mi), C(9, Zw), C(10, Ua), C(11, hn), C(12, Fv), C(13, iae)], BC);
    }
  });
function hXh(e) {
  return !e || typeof e != "object" ? !1 : typeof e.start == "number" && typeof e.end == "number";
}
function bUn(e) {
  e.sort((n, i) => n - i);
  const t = e.shift();
  return t === void 0 ? [] : e.reduce(function (n, i) {
    return i <= n[0][1] ? n[0][1] = i + 1 : n.unshift([i, i + 1]), n;
  }, [[t, t + 1]]).reverse().map(n => ({
    start: n[0],
    end: n[1]
  }));
}
function cne(e) {
  return e.reduce((n, i) => {
    for (let r = i.start; r < i.end; r++) n.push(r);
    return n;
  }, []);
}
function D$e(e) {
  const t = e.sort((r, s) => r.start - s.start),
    n = t[0];
  if (!n) return [];
  const i = t.reduce((r, s) => {
    const o = r[r.length - 1];
    return o.end >= s.start ? o.end = Math.max(o.end, s.end) : r.push(s), r;
  }, [n]);
  return i.length > 1 ? i.filter(r => !(r.start === r.end && r.start === 0)) : i;
}
function L7_(e, t) {
  if (e = D$e(e), t = D$e(t), e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n].start !== t[n].start || e[n].end !== t[n].end) return !1;
  return !0;
}
function J3o(e, t) {
  return t.start >= e.start && t.end <= e.end;
}
var DEe = W({
  "notebookRange.js"() {
    "use strict";

    I();
  }
});
function N7_(e) {
  return !!e && typeof e.handle == "number";
}
function zv(e) {
  if (!e) return;
  if (e.getId() === Ant) return e.getControl();
  if (e.getId() === n9) return e.getControl().inlineNotebookEditor;
  const t = e.input;
  if (t && MYt(t)) return e.getControl()?.notebookEditor;
}
function yUn(e, t) {
  const n = cne(t),
    i = [];
  return n.forEach(r => {
    if (!e.cellAt(r)) return;
    const o = e.getViewIndexByModelIndex(r);
    if (o < 0) return;
    const a = o + 1,
      c = e.getCellRangeFromViewRange(o, a);
    c && i.push(c);
  }), D$e(i);
}
function eBo(e, t) {
  const n = [];
  return D$e(t).forEach(i => {
    n.push(...e.getCellsInRange(i));
  }), n;
}