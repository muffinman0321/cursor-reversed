var pym = mb.object({
    folders: mb.array(mb.unknown())
  }),
  Rfa = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c) {
      super(), this.environmentService = e, this.workspacesService = t, this.fileService = n, this.textFileService = i, this.uriIdentityService = r, this.contextService = s, this.workspaceTrustManagementService = o, this.userDataProfilesService = a, this.userDataProfileService = c;
    }
    getGlassMultiRootStorageDirectory() {
      const e = this.environmentService;
      if (typeof e.userDataPath != "string") throw new Error("Multi-root workspace file creation requires a native environment");
      return Zr(Ae.file(e.userDataPath), "glassMultiRootWorkspaces");
    }
    async resolveUniqueWorkspaceFileUri(e) {
      const t = this.getGlassMultiRootStorageDirectory();
      return await this.fileService.createFolder(t), this.resolveUniqueWorkspaceFileUriInDirectory(t, e);
    }
    async resolveUniqueWorkspaceFileUriInDirectory(e, t, n) {
      let i = Zr(e, `${t}.${vee}`),
        r = 2;
      for (; await this.fileService.exists(i);) {
        if (n !== void 0 && this.uriIdentityService.extUri.isEqual(i, n)) return i;
        i = Zr(e, `${t}-${r}.${vee}`), r++;
      }
      return i;
    }
    async saveUntitledWorkspaceToPath(e, t) {
      const n = e.configPath;
      if (!VCe(t, this.environmentService) && !this.userDataProfileService.currentProfile.isDefault) {
        const a = await this.workspacesService.getWorkspaceIdentifier(t);
        await this.userDataProfilesService.setProfileForWorkspace(a, this.userDataProfileService.currentProfile);
      }
      if (this.uriIdentityService.extUri.isEqual(n, t)) return;
      const r = VCe(n, this.environmentService),
        s = await this.fileService.readFile(n),
        o = USo(s.value.toString(), n, r, t, this.uriIdentityService.extUri);
      await this.textFileService.create([{
        resource: t,
        value: o,
        options: {
          overwrite: !0
        }
      }]), this.contextService.getWorkbenchState() !== 1 && this.workspaceTrustManagementService.isWorkspaceTrusted() && (await this.workspaceTrustManagementService.setUrisTrust([t], !0));
    }
    getFolderUriComparisonKeys(e) {
      return e.map(t => this.uriIdentityService.extUri.getComparisonKey(t.uri));
    }
    areFolderUriComparisonKeysEqual(e, t) {
      return e.length !== t.length ? !1 : e.every((n, i) => n === t[i]);
    }
    async readWorkspaceFoldersFromConfig(e) {
      let t;
      try {
        t = (await this.fileService.readFile(e)).value.toString();
      } catch (s) {
        if (s instanceof qT && s.fileOperationResult === 1) return;
        throw s;
      }
      const n = pym.safeParse(jk(t));
      if (!n.success) return;
      const i = n.data.folders.filter(BSo);
      return GZi(i, e, this.uriIdentityService.extUri).map(s => ({
        stored: s.raw ?? {
          uri: s.uri.toString(!0)
        },
        uri: s.uri
      }));
    }
    async readWorkspaceFolderUriComparisonKeys(e) {
      const t = await this.readWorkspaceFoldersFromConfig(e);
      if (t) return t.map(n => this.uriIdentityService.extUri.getComparisonKey(n.uri));
    }
    async resolveExistingWorkspaceByFolders(e) {
      const t = this.getGlassMultiRootStorageDirectory();
      let n;
      try {
        n = await this.fileService.resolve(t);
      } catch (r) {
        if (r instanceof qT && r.fileOperationResult === 1) return;
        throw r;
      }
      if (!n.isDirectory || !n.children) return;
      const i = this.getFolderUriComparisonKeys(e);
      for (const r of n.children) {
        if (!r.isFile || !r.name.endsWith(`.${vee}`)) continue;
        const s = await this.readWorkspaceFolderUriComparisonKeys(r.resource);
        if (s && this.areFolderUriComparisonKeysEqual(s, i)) return this.workspacesService.getWorkspaceIdentifier(r.resource);
      }
    }
    assertFolderAuthoritiesMatch(e, t) {
      if (!(t === void 0 || t.length === 0)) {
        for (const n of e) if (n.uri.authority !== t) throw new Error(`Multi-root folder authority mismatch: expected ${t}, got ${n.uri.authority}`);
      }
    }
    async createWorkspaceFile(e, t) {
      const n = hym(t);
      if (n.length === 0) throw new Error("Workspace name is empty after sanitization");
      const i = await this.resolveUniqueWorkspaceFileUri(n),
        r = e[0]?.uri.authority,
        s = r !== void 0 && r.length > 0 ? r : void 0;
      this.assertFolderAuthoritiesMatch(e, s);
      const o = await this.workspacesService.createUntitledWorkspace(e, s);
      try {
        await this.saveUntitledWorkspaceToPath(o, i);
      } finally {
        await this.workspacesService.deleteUntitledWorkspace(o);
      }
      return this.workspacesService.getWorkspaceIdentifier(i);
    }
    async resolveOrCreateWorkspaceFile(e, t) {
      const n = await this.resolveExistingWorkspaceByFolders(e);
      return n || this.createWorkspaceFile(e, t);
    }
    async readWorkspaceFolders(e) {
      return (await this.readWorkspaceFoldersFromConfig(e.configPath)) ?? [];
    }
    async renameWorkspaceFile(e, t) {
      if (e.configPath.scheme !== ft.file) throw new Error("Can only rename a local workspace file");
      const n = hym(t);
      if (n.length === 0) throw new Error("Workspace name is empty after sanitization");
      const i = _o(e.configPath),
        r = i.endsWith(ove) ? i.slice(0, -ove.length) : i;
      if (n === r) return e;
      const s = await this.resolveUniqueWorkspaceFileUriInDirectory(fl(e.configPath), n, e.configPath);
      if (s.toString() === e.configPath.toString()) return e;
      const o = await this.workspacesService.getWorkspaceIdentifier(s);
      return o.id === e.id ? await this.fileService.move(e.configPath, s) : await this.fileService.copy(e.configPath, s), o;
    }
    async deleteWorkspaceFile(e) {
      await this.fileService.del(e.configPath);
    }
    async updateWorkspaceFile(e, t) {
      if (t.length === 0) throw new Error("Cannot update a workspace without folders");
      let n;
      try {
        n = (await this.fileService.readFile(e.configPath)).value.toString();
      } catch (s) {
        throw s instanceof qT && s.fileOperationResult === 1 ? new Error("Workspace file not found") : s;
      }
      if (!pym.safeParse(jk(n)).success) throw new Error("Workspace file is not valid JSON");
      const r = fBn(n, Yq(n, ["folders"], t, {
        insertSpaces: !1,
        tabSize: 4,
        eol: ff || Di ? `
` : `\r
`
      }));
      return await this.textFileService.create([{
        resource: e.configPath,
        value: r,
        options: {
          overwrite: !0
        }
      }]), e;
    }
  };
Rfa = re([C(0, nr), C(1, JD), C(2, Mi), C(3, tm), C(4, xa), C(5, ei), C(6, oE), C(7, zb), C(8, Z_)], Rfa), un(dym, Rfa, 1, 1), I(), gn(), we(), ga(), aT(), di(), Mn(), Nd(), d0(), Xn(), Wi(), Qt(), Tu(), Mp(), qn(), Kw(), A_(), qp(), jr(), j5n(), cE(), dn(), L1(), JNe(), ea(), wo(), Sc(), t_(), ap();
var mym = "git.state",
  Q4S = 1e4;
function Q0r(e) {
  return e.replace(/\/+$/, "");
}
function Mfa(e, t) {
  if (e.scheme !== t.scheme || e.authority !== t.authority) return !1;
  const n = Q0r(e.path),
    i = Q0r(t.path);
  return n === i || n.startsWith(`${i}/`);
}
var J4S = 8;
function gym(e, t, n) {
  return l9u(e, {
    os: n,
    tildify: {
      userHome: t
    }
  });
}
async function eUS(e, t, n) {
  const i = `${e}\0${n}\0${t}`,
    r = await fgt(i),
    s = (parseInt(r[16], 16) & 3 | 8).toString(16);
  return [r.slice(0, 8), r.slice(8, 12), `5${r.slice(13, 16)}`, `${s}${r.slice(17, 20)}`, r.slice(20, 32)].join("-");
}
var Dfa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(), this.workspaceMetadataService = e, this.workspaceContextService = t, this.fileService = n, this.lifecycleService = i, this.logService = r, this.pathService = s, this.remoteAgentService = o, this.environmentService = a, this.scmService = c, this.contextKeyService = l, this.agentPrivateWorkerService = u, this.cloudEnvironmentTemplateService = h, this.analyticsService = p, this.cursorAuthenticationService = g, this.telemetryService = f, this._scmRepoListenerStores = this._register(new fo()), this._detectMetadataScheduler = this._register(new sc(() => {
      this.detectAndReportMetadata();
    }, 100)), this._pendingDetectionSource = "startup", this._reportedRepoPaths = new Map(), this._register(this.lifecycleService.onWillShutdown(() => {
      this._detectMetadataScheduler.cancel();
    })), this._register(this.contextKeyService.onDidChangeContext(v => {
      v.affectsSome(new Set([mym])) && this.scheduleDetectMetadata("git_state_initialized");
    })), this._register(this.scmService.onDidAddRepository(v => {
      this.attachScmRepository(v), this.scheduleDetectMetadata("scm_added");
    })), this._register(this.scmService.onDidRemoveRepository(v => {
      this.detachScmRepository(v), this.scheduleDetectMetadata("scm_removed");
    })), this._register(this.scmService.onDidUpdateRepository(() => {
      this.scheduleDetectMetadata("scm_updated");
    })), this._register(this.agentPrivateWorkerService.workerId.onChange(() => {
      this.scheduleDetectMetadata("worker_id_changed");
    })), this._register(this.cloudEnvironmentTemplateService.data.onChange(() => {
      this.scheduleDetectMetadata("cloud_template_changed");
    })), this._register(this.cursorAuthenticationService.onDidChangeAccessToken(() => {
      this.scheduleDetectMetadata("auth_changed");
    })), this.lifecycleService.when(3).then(() => {
      this._restoredAt = Date.now();
      for (const v of this.scmService.repositories) this.attachScmRepository(v);
      this.scheduleDetectMetadata("startup");
    });
  }
  scheduleDetectMetadata(e) {
    this.lifecycleService.willShutdown || (this._pendingDetectionSource = e, this._detectMetadataScheduler.schedule());
  }
  attachScmRepository(e) {
    if (this._scmRepoListenerStores.has(e.id)) return;
    const t = new We(),
      n = e.provider;
    n.onDidChangeRemotes && t.add(n.onDidChangeRemotes(() => {
      this.scheduleDetectMetadata("scm_remotes_changed");
    })), this._scmRepoListenerStores.set(e.id, t);
  }
  detachScmRepository(e) {
    this._scmRepoListenerStores.deleteAndDispose(e.id);
  }
  async refresh() {
    this._detectMetadataScheduler.cancel(), !this.lifecycleService.willShutdown && (this._pendingDetectionSource = "refresh", await this.detectAndReportMetadata());
  }
  getSanitizedUrlFromRemotes(e) {
    const t = sym(e.provider.remotes ?? [], {
      cloudEnvironmentRepoUrls: B4S(this.cloudEnvironmentTemplateService.data.value)
    });
    if (!t) return;
    const n = a0(t);
    return n.length > 0 ? n : void 0;
  }
  getSanitizedOriginUrlFromRemotes(e) {
    const t = oym(e.provider.remotes ?? []);
    if (!t) return;
    const n = a0(t);
    return n.length > 0 ? n : void 0;
  }
  collectTrackedGitReposFromWorkspaceFolders(e) {
    const t = new Map();
    for (const n of e) {
      const i = this.scmService.getRepository(n.uri);
      if (!i) continue;
      const r = i.provider.rootUri;
      if (!r) continue;
      const s = Szt(r);
      if (!s) continue;
      const o = this.getSanitizedUrlFromRemotes(i),
        a = this.getSanitizedOriginUrlFromRemotes(i),
        c = t.get(s),
        l = o ?? c?.repoUrl,
        u = Wtr({
          repoUrl: l,
          originRepoUrl: a ?? c?.originRepoUrl
        });
      t.set(s, {
        repoPath: s,
        repoUrl: l,
        originRepoUrl: u
      });
    }
    return [...t.values()].sort((n, i) => n.repoPath.localeCompare(i.repoPath));
  }
  getCursorWorktreeBucketName(e, t) {
    const n = Q0r(e.path),
      i = Q0r(t.path);
    return e.scheme === t.scheme && e.authority === t.authority && n.startsWith(`${i}/`) ? n.slice(i.length + 1).split("/")[0] || void 0 : du(n) || void 0;
  }
  pruneDiscoveredCursorWorktreeMetadata(e, t, n) {
    for (const i of this.workspaceMetadataService.getAllMetadata()) {
      if (i.worktreeInfo?.isWorktree !== !0 || i.worktreeInfo?.spawnedFromRepo !== t || !i.folderUri || n.has(i.workspaceId)) continue;
      const r = Ae.parse(i.folderUri);
      Mfa(r, e) && this.workspaceMetadataService.deleteMetadata(i.workspaceId);
    }
  }
  async listCandidateDirs(e) {
    return (await this.fileService.exists(e)) ? ((await this.fileService.resolve(e)).children ?? []).filter(i => i.isDirectory).map(i => i.resource) : [];
  }
  async inspectCandidate(e, t) {
    const n = yEo(e),
      i = this.scmService.getRepository(e),
      r = i ? this.getSanitizedUrlFromRemotes(i) : void 0,
      s = i ? this.getSanitizedOriginUrlFromRemotes(i) : void 0;
    if (!(!r || r !== t)) return {
      workspaceIdentifier: n,
      resource: e,
      discoveredGitRemoteUrl: r,
      discoveredOriginRemoteUrl: Wtr({
        repoUrl: r,
        originRepoUrl: s
      })
    };
  }
  async mapWithConcurrency(e, t, n) {
    if (e.length === 0) return [];
    const i = [];
    for (let r = 0; r < e.length; r += t) {
      const s = e.slice(r, r + t),
        o = await Promise.allSettled(s.map(a => n(a)));
      for (const a of o) {
        if (a.status === "fulfilled") {
          i.push(a.value);
          continue;
        }
        this.logService.debug("[WorkspaceMetadataProviderService] Failed to inspect Cursor worktree candidate:", a.reason);
      }
    }
    return i;
  }
  reconcileDiscoveredCursorWorktreeMetadata(e, t, n, i, r) {
    const s = new Set();
    for (const o of e) {
      if (!o) continue;
      s.add(o.workspaceIdentifier.id);
      const a = o.discoveredOriginRemoteUrl;
      this.workspaceMetadataService.updateMetadata(o.workspaceIdentifier, {
        trackedGitRepos: [{
          repoPath: o.resource.fsPath,
          repoUrl: o.discoveredGitRemoteUrl,
          originRepoUrl: a
        }],
        displayPath: gym(o.resource, i, r),
        worktreeInfo: {
          isWorktree: !0,
          spawnedFromRepo: n,
          cursorManagedWorktreeRepoUrl: n
        }
      });
    }
    this.pruneDiscoveredCursorWorktreeMetadata(t, n, s);
  }
  async discoverCursorWorktreeMetadata(e, t, n, i, r) {
    const s = this.getCursorWorktreeBucketName(e, t);
    if (!s) return;
    const o = Ae.joinPath(t, s);
    let a = [];
    try {
      const c = await this.listCandidateDirs(o);
      a = await this.mapWithConcurrency(c, J4S, l => this.inspectCandidate(l, r));
    } catch (c) {
      this.logService.debug("[WorkspaceMetadataProviderService] Failed to discover Cursor worktrees:", c);
    }
    this.lifecycleService.willShutdown || this.reconcileDiscoveredCursorWorktreeMetadata(a, o, r, n, i);
  }
  buildWorkspacePathMetadata(e, t, n) {
    const i = t ? gym(e, t, n) : void 0;
    return {
      uri: e,
      displayPath: i
    };
  }
  getWorkspaceKind(e) {
    switch (this.workspaceContextService.getWorkbenchState()) {
      case 3:
        return e > 1 ? "multi_root" : "workspace_file";
      case 2:
      default:
        return "single_folder";
    }
  }
  maybeReportRepoContextDetected(e, t, n) {
    const i = e.length;
    if (i === 0) return;
    const r = this._restoredAt === void 0 || Date.now() - this._restoredAt <= Q4S ? "startup" : "after_startup",
      s = this.getWorkspaceKind(t),
      o = this.analyticsService.gitTelemetryAllowedInAnalytics();
    for (const a of e) {
      const c = !!a.repoUrl,
        l = this._reportedRepoPaths.get(a.repoPath);
      if (l === !0 || l === !1 && !c) continue;
      this._reportedRepoPaths.set(a.repoPath, o ? c : !0);
      const u = o && a.repoUrl ? ful(a.repoUrl) : void 0;
      this.analyticsService.trackEvent("client.repo_context_detected", {
        repoUrl: o ? a.repoUrl : void 0,
        repoOwner: u?.owner,
        repoName: u?.repo,
        hasRemote: c,
        workspaceFolderCount: t,
        trackedRepoCount: i,
        workspaceKind: s,
        detectionTiming: r,
        source: n
      });
    }
  }
  async resolveCanonicalWorkerIdentity(e) {
    if (!this.environmentService.isGlass || e.some(c => c.uri.scheme !== "file")) return;
    const t = await this.cursorAuthenticationService.getAccessToken();
    if (!t) return;
    const n = this.cursorAuthenticationService.getAuthIdFromToken(t);
    if (!n) return;
    const r = [...e.map(c => $Ke(c.uri.fsPath))].sort(),
      s = new Zre();
    s.update(`${n}\0${r.join("\0")}`);
    const o = `cursor-agent-worker-${s.digest().slice(0, 10)}`,
      a = await eUS(this.telemetryService.machineId, o, n);
    return {
      workerName: o,
      predictedWorkerId: a
    };
  }
  async detectAndReportMetadata() {
    if (this.lifecycleService.willShutdown) return;
    const e = this._pendingDetectionSource,
      t = this.workspaceContextService.getWorkspace(),
      n = fS(t);
    if (fee(n)) return;
    const i = t.folders;
    if (i.length === 0) return;
    const r = i[0].uri;
    if (yR(r.authority)) return;
    let s,
      o = dp;
    try {
      const [F, H] = await Promise.all([this.pathService.userHome(), this.remoteAgentService.getEnvironment()]);
      s = F, o = H?.os ?? dp;
    } catch (F) {
      this.logService.debug("[WorkspaceMetadataProviderService] Failed to resolve display path:", F);
    }
    const a = this.workspaceMetadataService.getMetadata(n),
      c = i.map(F => this.buildWorkspacePathMetadata(F.uri, s, o)),
      l = this.contextKeyService.getContextKeyValue(mym) === "initialized",
      u = l ? this.collectTrackedGitReposFromWorkspaceFolders(i) : a?.trackedGitRepos ?? [];
    this.maybeReportRepoContextDetected(l ? u : [], i.length, e);
    const h = u[0]?.repoUrl,
      p = c.length === 1 ? c[0]?.displayPath : void 0,
      g = this.agentPrivateWorkerService.workerId.value,
      v = Ob.isResolved(g) && g.value?.trim() || void 0,
      b = await this.resolveCanonicalWorkerIdentity(i),
      y = b?.workerName,
      w = v ?? b?.predictedWorkerId,
      E = w !== void 0,
      x = y !== void 0,
      A = s && r.scheme === "file" ? Ae.joinPath(s, ...tnt.split("/")) : void 0,
      M = A !== void 0 && Mfa(r, A),
      D = M ? h : void 0,
      L = h && A !== void 0 && Mfa(r, A) ? h : void 0,
      O = {
        isWorktree: M,
        spawnedFromRepo: D,
        cursorManagedWorktreeRepoUrl: L
      };
    if (!this.lifecycleService.willShutdown) {
      if (c.length > 0 || l && u.length > 0 || p || O?.isWorktree || (a?.trackedGitRepos?.length ?? 0) > 0 || E && w !== a?.workerId || x && y !== a?.workerName || a?.displayPath || a?.worktreeInfo) {
        const F = {
          displayPath: p,
          worktreeInfo: O,
          paths: c,
          ...(E ? {
            workerId: w
          } : {}),
          ...(x ? {
            workerName: y
          } : {}),
          ...(l ? {
            trackedGitRepos: u
          } : {})
        };
        this.workspaceMetadataService.updateMetadata(n, F);
      }
      this.environmentService.isGlass && s && A && r.scheme === "file" && h && (await this.discoverCursorWorktreeMetadata(r, A, s, o, h));
    }
  }
};
Dfa = re([C(0, G2), C(1, ei), C(2, Mi), C(3, Ed), C(4, Gn), C(5, ql), C(6, Jd), C(7, nr), C(8, H0), C(9, Tn), C(10, _Jo), C(11, TEe), C(12, Yo), C(13, Xs), C(14, jh)], Dfa), un(Jxo, Dfa, 0), I(), we(), Mn(), Vn(), I(), nt();
var fym = vn("onboardingConfigService");
Csr();
var vym = "cursorai/featureConfigCache",
  Pfa = class extends Ee {
    constructor(e, t) {
      super(), this._storageService = e, this.aiClientService = t, this.lastPollTimeCacheConfig = new Map(), this.cachedConfigs = new Map(), this.loadCacheFromDisk();
    }
    async maybeRefreshConfigUnauthenticated(e) {
      return this.maybeRefreshConfigInner(e);
    }
    async maybeRefreshConfigInner(e) {
      if (Date.now() - (this.lastPollTimeCacheConfig.get(e) ?? 0) < 300 * 1e3) return;
      this.lastPollTimeCacheConfig.set(e, Date.now());
      const t = async n => {
        let i = 500,
          r = 0;
        const s = 4;
        for (; r < s;) {
          const o = Date.now();
          try {
            return await n(i);
          } catch (a) {
            if (r++, r === s) throw a;
            this.aiClientService.forceRefreshAiClient();
            const c = Date.now() - o,
              l = Math.max(0, i - c);
            await new Promise(u => setTimeout(u, l)), i *= 2;
          }
        }
        throw new Error("Should not reach here");
      };
      try {
        const n = await t(async i => await (await this.aiClientService.aiClient()).checkNumberConfigUnauthenticated({
          key: e
        }, {
          timeoutMs: i
        }));
        this.cachedConfigs.set(e, n.value), this.persistConfigCache();
      } catch (n) {
        console.error(n);
      }
    }
    getCachedConfig(e) {
      return this.cachedConfigs.get(e);
    }
    loadCacheFromDisk() {
      try {
        const e = this._storageService.get(vym, -1);
        if (e) {
          const t = JSON.parse(e);
          for (const [n, i] of Object.entries(t)) this.cachedConfigs.set(n, i);
        }
      } catch (e) {
        console.error("Failed to load AI feature config cache from disk:", e);
      }
    }
    persistConfigCache() {
      try {
        this._storageService.store(vym, JSON.stringify(Object.fromEntries(this.cachedConfigs)), -1, 1);
      } catch (e) {
        console.error("Failed to persist feature config cache:", e);
      }
    }
  };
Pfa = re([C(0, _n), C(1, y4n)], Pfa), un(fym, Pfa, 2), I(), Jt(), ro(), we(), dn(), di(), ms(), Ul(), DN(), I(), Mn(), uz(), we();
var tUS = class extends Ee {
  constructor() {
    super();
  }
};
un(d9, tUS, 1), I(), ut(), Uu(), ni(), Sn(), dn(), sf(), tr(), tc(), Vn(), DN(), ep(), I(), ro();
function _ym(e) {
  const t = e.isVisible("workbench.parts.unifiedsidebar"),
    n = e.isVisible("workbench.parts.auxiliarybar"),
    i = e.isVisible("workbench.parts.editor", rn),
    r = e.isVisible("workbench.parts.panel"),
    s = e.isVisible("workbench.parts.sidebar"),
    o = nUS(e),
    a = e.isPanelMaximized();
  return {
    agentsVisible: t,
    chatVisible: n,
    editorsVisible: i,
    panelVisible: r,
    sidebarVisible: s,
    sidebarLocation: o,
    partWidths: iUS(e, {
      agentsVisible: t,
      chatVisible: n,
      editorsVisible: i,
      panelVisible: r,
      sidebarVisible: s
    }),
    panelMaximized: a
  };
}
function nUS(e) {
  return e.getSideBarPosition() === 1 ? "left" : "right";
}
function iUS(e, t) {
  return {
    agents: Mzn(e, "workbench.parts.unifiedsidebar", t.agentsVisible),
    chat: Mzn(e, "workbench.parts.auxiliarybar", t.chatVisible),
    editors: Mzn(e, "workbench.parts.editor", t.editorsVisible),
    panel: Mzn(e, "workbench.parts.panel", t.panelVisible),
    sidebar: Mzn(e, "workbench.parts.sidebar", t.sidebarVisible)
  };
}
function Mzn(e, t, n) {
  const i = n ? e.getSize(t).width : e.getCachedVisibleSize(t);
  return Dzn(typeof i == "number" ? i : void 0);
}
function Dzn(e) {
  if (typeof e == "number" && !(!Number.isFinite(e) || e <= 0)) return Math.round(e);
}
function rUS(e, t, n, i) {
  const r = n ?? _ym(e);
  for (const s of Eyr) if (bym(s.state, r, i)) return {
    type: "default",
    layout: s
  };
  for (const s of t) if (bym(s.state, r, i)) return {
    type: "custom",
    layout: s
  };
  return {
    type: "unsaved"
  };
}
function bym(e, t, n) {
  const i = e.sidebarLocation ?? "left",
    r = t.sidebarLocation ?? "left";
  if (e.agentsVisible !== t.agentsVisible || e.chatVisible !== t.chatVisible || e.editorsVisible !== t.editorsVisible || e.panelVisible !== t.panelVisible || e.sidebarVisible !== t.sidebarVisible || i !== r) return !1;
  if (!n?.ignorePanelMaximized) {
    const s = e.panelMaximized ?? !1,
      o = t.panelMaximized ?? !1;
    if (s !== o) return !1;
  }
  return !(!n?.ignorePartWidths && !sUS(e.partWidths, t.partWidths));
}
function sUS(e, t) {
  if (!e) return !0;
  if (!t) return !1;
  const n = ["agents", "chat", "editors", "panel", "sidebar"];
  for (const i of n) {
    const r = Dzn(e[i]);
    if (typeof r != "number") continue;
    if (Dzn(t[i]) !== r) return !1;
  }
  return !0;
}
function Lfa(e) {
  const t = e.get(ojp, -1);
  if (!t) return [];
  try {
    const n = JSON.parse(t);
    if (!Array.isArray(n)) return [];
    const i = [];
    for (const r of n) {
      const s = oUS(r);
      s && i.push(s);
    }
    return i;
  } catch {
    return [];
  }
}
function oUS(e) {
  if (!e || typeof e != "object") return;
  const t = e;
  if (typeof t.id != "string" || typeof t.name != "string" || typeof t.state != "object" || !t.state) return;
  const n = t.state,
    i = n.sidebarLocation === "right" ? "right" : "left",
    r = typeof n.panelMaximized == "boolean" ? n.panelMaximized : !1;
  return {
    id: t.id,
    name: t.name,
    state: {
      agentsVisible: !!n.agentsVisible,
      chatVisible: !!n.chatVisible,
      editorsVisible: !!(n.editorsVisible ?? !0),
      panelVisible: !!n.panelVisible,
      sidebarVisible: !!n.sidebarVisible,
      sidebarLocation: i,
      partWidths: aUS(n.partWidths),
      panelMaximized: r
    },
    type: "custom"
  };
}
function aUS(e) {
  if (!e || typeof e != "object") return;
  const t = e,
    n = {
      agents: Pzn(t.agents),
      chat: Pzn(t.chat),
      editors: Pzn(t.editors),
      panel: Pzn(t.panel),
      sidebar: Pzn(t.sidebar)
    };
  return Object.values(n).some(r => r !== void 0) ? n : void 0;
}
function Pzn(e) {
  if (typeof e == "number") return Dzn(e);
  if (typeof e == "string") {
    const t = Number(e);
    if (!Number.isNaN(t)) return Dzn(t);
  }
}
var yym = class zeg extends vt {
  constructor() {
    super({
      id: zeg.ID,
      title: De(4788, "Dump Layout Storage Data"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(_n),
      i = t.get(Tn),
      r = t.get(Vc),
      s = t.get(qt),
      o = (p, g) => n.get(p, g),
      a = {};
    a.agentLayout = {
      sidebarLocation: o($v.SIDEBAR_LOCATION, 1),
      sidebarLocationAgentOverride: o($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
      sidebarVisible: o($v.SIDEBAR_VISIBLE, 1),
      sidebarWidth: o($v.SIDEBAR_WIDTH, 1),
      panelVisible: o($v.PANEL_VISIBLE, 1),
      panelHeight: o($v.PANEL_HEIGHT, 1),
      editorVisible: o($v.EDITOR_VISIBLE, 1),
      editorWidth: o($v.EDITOR_WIDTH, 1),
      auxiliaryBarVisible: o($v.AUXILIARYBAR_VISIBLE, 1),
      auxiliaryBarWidth: o($v.AUXILIARYBAR_WIDTH, 1)
    }, a.editorLayout = {
      sidebarVisible: o(r7.SIDEBAR_VISIBLE, 1),
      sidebarWidth: o(r7.SIDEBAR_WIDTH, 1),
      panelVisible: o(r7.PANEL_VISIBLE, 1),
      panelHeight: o(r7.PANEL_HEIGHT, 1),
      editorWidth: o(r7.EDITOR_WIDTH, 1),
      auxiliaryBarVisible: o(r7.AUXILIARYBAR_VISIBLE, 1),
      auxiliaryBarWidth: o(r7.AUXILIARYBAR_WIDTH, 1)
    }, a.globalState = {
      unifiedAppLayout: o("cursor/unifiedAppLayout", -1),
      globalLayoutState: o("cursor/globalLayoutState", -1),
      lastSelectedLayoutId: o(YGn, -1),
      unifiedSidebarHidden: o("workbench.unifiedSidebar.hidden", 1),
      unifiedSidebarSize: o("workbench.unifiedSidebar.size", 1)
    }, a.contextKeys = {
      "cursor.agentIdeUnification.sidebarLocation": i.getContextKeyValue(hqt),
      "cursor.agentIdeUnification.unifiedSidebarVisible": i.getContextKeyValue(KSo)
    }, a.currentLayoutState = {
      sidebarPosition: r.getSideBarPosition() === 0 ? "left" : "right",
      sidebarVisible: r.isVisible("workbench.parts.sidebar"),
      panelVisible: r.isVisible("workbench.parts.panel"),
      auxiliaryBarVisible: r.isVisible("workbench.parts.auxiliarybar"),
      unifiedSidebarVisible: r.isVisible("workbench.parts.unifiedsidebar")
    }, a.configuration = {
      "workbench.sideBar.location": s.getValue("workbench.sideBar.location"),
      "workbench.layoutControl.type": s.getValue("workbench.layoutControl.type"),
      "workbench.layoutControl.enabled": s.getValue("workbench.layoutControl.enabled")
    };
    const c = _ym(r),
      l = Lfa(n),
      u = rUS(r, l, c, {
        ignorePartWidths: !0
      });
    let h;
    u.type === "unsaved" ? h = "(unsaved/custom)" : h = u.layout.name, a.quickMenuState = {
      currentPreset: h,
      currentPresetId: u.type !== "unsaved" ? u.layout.id : null,
      currentPresetType: u.type,
      defaultPresets: Eyr.map(p => ({
        id: p.id,
        name: p.name,
        state: p.state
      })),
      customLayoutsCount: l.length,
      customLayouts: l.map(p => ({
        id: p.id,
        name: p.name,
        state: p.state
      })),
      currentVisibility: {
        agentsVisible: c.agentsVisible,
        chatVisible: c.chatVisible,
        editorsVisible: c.editorsVisible,
        panelVisible: c.panelVisible,
        sidebarVisible: c.sidebarVisible,
        sidebarLocation: c.sidebarLocation,
        panelMaximized: c.panelMaximized
      }
    }, console.error("\u{1F39B}\uFE0F Layout Storage Data Dump:", a), console.error("\u{1F39B}\uFE0F Layout Storage Data JSON:", JSON.stringify(a, null, 2));
  }
};
yym.ID = "cursor.dumpLayoutStorageData";
var cUS = yym;
Ye(cUS);
function Sym(e) {
  return e.replace(/\uFEFF/g, "").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, " ").replace(/[\u200B-\u200D\u2060]/g, "");
}
var kym = class Keg extends vt {
  constructor() {
    super({
      id: Keg.ID,
      title: De(4789, "Apply Layout Storage Data"),
      category: Kn.Developer,
      f1: !0,
      precondition: wg
    });
  }
  async run(t) {
    const n = t.get(Vs),
      i = t.get(pi),
      r = t.get(_n),
      s = await n.input({
        title: k(4783, null),
        prompt: k(4784, null),
        validateInput: async o => {
          try {
            JSON.parse(Sym(o));
            return;
          } catch (a) {
            const c = a instanceof Error ? a.message : String(a);
            return k(4785, null, c);
          }
        }
      });
    if (s) try {
      const o = JSON.parse(Sym(s));
      let a = 0,
        c = 0;
      const l = (u, h, p) => {
        if (p !== void 0) {
          if (p === null) {
            r.remove(u, h), c++;
            return;
          }
          (typeof p == "string" || typeof p == "number" || typeof p == "boolean") && (r.store(u, p, h, 1), a++);
        }
      };
      l($v.SIDEBAR_LOCATION, 1, o.agentLayout?.sidebarLocation), l($v.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1, o.agentLayout?.sidebarLocationAgentOverride), l($v.SIDEBAR_VISIBLE, 1, o.agentLayout?.sidebarVisible), l($v.SIDEBAR_WIDTH, 1, o.agentLayout?.sidebarWidth), l($v.PANEL_VISIBLE, 1, o.agentLayout?.panelVisible), l($v.PANEL_HEIGHT, 1, o.agentLayout?.panelHeight), l($v.EDITOR_VISIBLE, 1, o.agentLayout?.editorVisible), l($v.EDITOR_WIDTH, 1, o.agentLayout?.editorWidth), l($v.AUXILIARYBAR_VISIBLE, 1, o.agentLayout?.auxiliaryBarVisible), l($v.AUXILIARYBAR_WIDTH, 1, o.agentLayout?.auxiliaryBarWidth), l(r7.SIDEBAR_VISIBLE, 1, o.editorLayout?.sidebarVisible), l(r7.SIDEBAR_WIDTH, 1, o.editorLayout?.sidebarWidth), l(r7.PANEL_VISIBLE, 1, o.editorLayout?.panelVisible), l(r7.PANEL_HEIGHT, 1, o.editorLayout?.panelHeight), l(r7.EDITOR_WIDTH, 1, o.editorLayout?.editorWidth), l(r7.AUXILIARYBAR_VISIBLE, 1, o.editorLayout?.auxiliaryBarVisible), l(r7.AUXILIARYBAR_WIDTH, 1, o.editorLayout?.auxiliaryBarWidth), l("cursor/unifiedAppLayout", -1, o.globalState?.unifiedAppLayout), l("cursor/globalLayoutState", -1, o.globalState?.globalLayoutState), l(YGn, -1, o.globalState?.lastSelectedLayoutId), l("workbench.unifiedSidebar.hidden", 1, o.globalState?.unifiedSidebarHidden), l("workbench.unifiedSidebar.size", 1, o.globalState?.unifiedSidebarSize), i.info(k(4786, null, a, c));
    } catch (o) {
      const a = o instanceof Error ? o.message : String(o);
      i.error(k(4787, null, a));
    }
  }
};
kym.ID = "cursor.applyLayoutStorageData";
var lUS = kym;
Ye(lUS);
var uUS = new Mt("cursor.hasOtherMainWindow", !1),
  Nfa = class extends Ee {
    constructor(e, t, n) {
      super(), Rph.bindTo(e).set(!0);
      const i = uUS.bindTo(e);
      let r;
      const s = () => {
        if (r !== void 0) return;
        const o = setTimeout(async () => {
          r === o && (r = void 0);
          const a = CU(rn),
            c = await t.cursorGetWindows(n.getWorkspace()?.id),
            l = a !== void 0 && c.some(u => "workspace" in u && u.id !== a);
          i.set(l);
        }, 50);
        r = o;
      };
      this._register({
        dispose: () => {
          r !== void 0 && (clearTimeout(r), r = void 0);
        }
      }), s(), this._register(t.onDidChangeActiveWindow(() => s())), this._register(t.onDidChangeFocus(() => s()));
    }
  };
Nfa = re([C(0, Tn), C(1, ec), C(2, ei)], Nfa), ls("workbench.contrib.otherWindowPresence", Nfa, ds.AfterRestored), I(), I(), Jt(), ro(), Ct(), we(), Ya(), wi(), Sn(), dn(), Mn(), nt(), sd(), Vn(), em(), di(), Gc(), Ks(), BN(), Xn(), ea(), r7e(), $i(), jr(), ep(), Nd(), iT(), e9(), KYt(), Ty(), If(), SF(), rl(), EC(), DA(), p9(), WI(), rg(), bd(), Op(), DN(), I(), we();
function dUS(e, t) {
  e.addEventListener("keydown", t);
  const n = new WeakRef(e);
  return en(() => n.deref()?.removeEventListener("keydown", t));
}
JG(), I(), we();
function hUS(e, t) {
  const n = new fo(),
    i = e.onDidCreateInstance(r => {
      const s = new We();
      s.add(r.onDidInputData(o => {
        (o.includes("\r") || o.includes(`
`)) && t.trackEvent("agent_layout.terminal_command_run");
      })), s.add(r.onDisposed(() => {
        n.deleteAndDispose(r);
      })), n.set(r, s);
    });
  return T_(i, n);
}
I(), qn(), Id();
var Lzn = "cursor/noTitlebarLayout.visibility",
  pUS = "hide",
  Ofa;
function mUS(e) {
  Ofa === void 0 && (Ofa = e);
}
function gUS() {
  return Ofa ?? !1;
}
function J0r() {
  return !Ho && !gUS();
}
function wym(e, t) {
  return Tz.getValue(t) === !0 ? e.getValue("zenMode.showTabs") === "none" : e.getValue("workbench.editor.showTabs") === "none";
}
function e1r(e, t = pUS) {
  if (!J0r()) return "show";
  const n = e.get(Lzn, -1);
  return n === "show" || n === "hide" ? n : t;
}
function Ffa(e, t) {
  J0r() && e.store(Lzn, t, -1, 0);
}
function Cym(e, t) {
  if (!J0r()) return "show";
  const n = e.get(Lzn, -1);
  return n === "hide" || n === "show" ? n : (Ffa(e, t), t);
}
I(), I();
var Tym = !1;
function Eym() {
  return Tym;
}
function Iym(e) {
  Tym = e;
}