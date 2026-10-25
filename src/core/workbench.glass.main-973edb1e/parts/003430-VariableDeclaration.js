var uIb = Ko.object({
    folders: Ko.array(Ko.unknown())
  }),
  GWc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l) {
      super(), this.environmentService = t, this.workspacesService = e, this.fileService = n, this.textFileService = i, this.uriIdentityService = r, this.contextService = s, this.workspaceTrustManagementService = o, this.userDataProfilesService = a, this.userDataProfileService = l;
    }
    getGlassMultiRootStorageDirectory() {
      const t = this.environmentService;
      if (typeof t.userDataPath != "string") throw new Error("Multi-root workspace file creation requires a native environment");
      return js(st.file(t.userDataPath), "glassMultiRootWorkspaces");
    }
    async resolveUniqueWorkspaceFileUri(t) {
      const e = this.getGlassMultiRootStorageDirectory();
      return await this.fileService.createFolder(e), this.resolveUniqueWorkspaceFileUriInDirectory(e, t);
    }
    async resolveUniqueWorkspaceFileUriInDirectory(t, e, n) {
      let i = js(t, `${e}.${jde}`),
        r = 2;
      for (; await this.fileService.exists(i);) {
        if (n !== void 0 && this.uriIdentityService.extUri.isEqual(i, n)) return i;
        i = js(t, `${e}-${r}.${jde}`), r++;
      }
      return i;
    }
    async saveUntitledWorkspaceToPath(t, e) {
      const n = t.configPath;
      if (!f$e(e, this.environmentService) && !this.userDataProfileService.currentProfile.isDefault) {
        const a = await this.workspacesService.getWorkspaceIdentifier(e);
        await this.userDataProfilesService.setProfileForWorkspace(a, this.userDataProfileService.currentProfile);
      }
      if (this.uriIdentityService.extUri.isEqual(n, e)) return;
      const r = f$e(n, this.environmentService),
        s = await this.fileService.readFile(n),
        o = Dil(s.value.toString(), n, r, e, this.uriIdentityService.extUri);
      await this.textFileService.create([{
        resource: e,
        value: o,
        options: {
          overwrite: !0
        }
      }]), this.contextService.getWorkbenchState() !== 1 && this.workspaceTrustManagementService.isWorkspaceTrusted() && (await this.workspaceTrustManagementService.setUrisTrust([e], !0));
    }
    getFolderUriComparisonKeys(t) {
      return t.map(e => this.uriIdentityService.extUri.getComparisonKey(e.uri));
    }
    areFolderUriComparisonKeysEqual(t, e) {
      return t.length !== e.length ? !1 : t.every((n, i) => n === e[i]);
    }
    async readWorkspaceFoldersFromConfig(t) {
      let e;
      try {
        e = (await this.fileService.readFile(t)).value.toString();
      } catch (s) {
        if (s instanceof vA && s.fileOperationResult === 1) return;
        throw s;
      }
      const n = uIb.safeParse(VT(e));
      if (!n.success) return;
      const i = n.data.folders.filter(Jrs);
      return $Ei(i, t, this.uriIdentityService.extUri).map(s => ({
        stored: s.raw ?? {
          uri: s.uri.toString(!0)
        },
        uri: s.uri
      }));
    }
    async readWorkspaceFolderUriComparisonKeys(t) {
      const e = await this.readWorkspaceFoldersFromConfig(t);
      if (e) return e.map(n => this.uriIdentityService.extUri.getComparisonKey(n.uri));
    }
    async resolveExistingWorkspaceByFolders(t) {
      const e = this.getGlassMultiRootStorageDirectory();
      let n;
      try {
        n = await this.fileService.resolve(e);
      } catch (r) {
        if (r instanceof vA && r.fileOperationResult === 1) return;
        throw r;
      }
      if (!n.isDirectory || !n.children) return;
      const i = this.getFolderUriComparisonKeys(t);
      for (const r of n.children) {
        if (!r.isFile || !r.name.endsWith(`.${jde}`)) continue;
        const s = await this.readWorkspaceFolderUriComparisonKeys(r.resource);
        if (s && this.areFolderUriComparisonKeysEqual(s, i)) return this.workspacesService.getWorkspaceIdentifier(r.resource);
      }
    }
    assertFolderAuthoritiesMatch(t, e) {
      if (!(e === void 0 || e.length === 0)) {
        for (const n of t) if (n.uri.authority !== e) throw new Error(`Multi-root folder authority mismatch: expected ${e}, got ${n.uri.authority}`);
      }
    }
    async createWorkspaceFile(t, e) {
      const n = cIb(e);
      if (n.length === 0) throw new Error("Workspace name is empty after sanitization");
      const i = await this.resolveUniqueWorkspaceFileUri(n),
        r = t[0]?.uri.authority,
        s = r !== void 0 && r.length > 0 ? r : void 0;
      this.assertFolderAuthoritiesMatch(t, s);
      const o = await this.workspacesService.createUntitledWorkspace(t, s);
      try {
        await this.saveUntitledWorkspaceToPath(o, i);
      } finally {
        await this.workspacesService.deleteUntitledWorkspace(o);
      }
      return this.workspacesService.getWorkspaceIdentifier(i);
    }
    async resolveOrCreateWorkspaceFile(t, e) {
      const n = await this.resolveExistingWorkspaceByFolders(t);
      return n || this.createWorkspaceFile(t, e);
    }
    async readWorkspaceFolders(t) {
      return (await this.readWorkspaceFoldersFromConfig(t.configPath)) ?? [];
    }
    async renameWorkspaceFile(t, e) {
      if (t.configPath.scheme !== Mt.file) throw new Error("Can only rename a local workspace file");
      const n = cIb(e);
      if (n.length === 0) throw new Error("Workspace name is empty after sanitization");
      const i = Ta(t.configPath),
        r = i.endsWith(VOe) ? i.slice(0, -VOe.length) : i;
      if (n === r) return t;
      const s = await this.resolveUniqueWorkspaceFileUriInDirectory(Dc(t.configPath), n, t.configPath);
      if (s.toString() === t.configPath.toString()) return t;
      const o = await this.workspacesService.getWorkspaceIdentifier(s);
      return o.id === t.id ? await this.fileService.move(t.configPath, s) : await this.fileService.copy(t.configPath, s), o;
    }
    async deleteWorkspaceFile(t) {
      await this.fileService.del(t.configPath);
    }
    async updateWorkspaceFile(t, e) {
      if (e.length === 0) throw new Error("Cannot update a workspace without folders");
      let n;
      try {
        n = (await this.fileService.readFile(t.configPath)).value.toString();
      } catch (s) {
        throw s instanceof vA && s.fileOperationResult === 1 ? new Error("Workspace file not found") : s;
      }
      if (!uIb.safeParse(VT(n)).success) throw new Error("Workspace file is not valid JSON");
      const r = UEi(n, Ape(n, ["folders"], e, {
        insertSpaces: !1,
        tabSize: 4,
        eol: n_ || vr ? `
` : `\r
`
      }));
      return await this.textFileService.create([{
        resource: t.configPath,
        value: r,
        options: {
          overwrite: !0
        }
      }]), t;
    }
  };
GWc = Ae([F(0, cs), F(1, sN), F(2, Vr), F(3, lv), F(4, rh), F(5, kr), F(6, NM), F(7, dP), F(8, O0)], GWc), Cn(WOn, GWc, 1, 1), E(), Xn(), Ve(), Gl(), jx(), wr(), Un(), jp(), Bh(), Xi(), fs(), Sn(), sh(), If(), Ri(), S_(), mp(), Hm(), ao(), JVt(), gL(), aZl(), Vi(), Ug(), xS(), Ss(), Rs(), _a(), yy(), zv();
var dIb = "git.state",
  beI = 1e4;
function ZYs(t) {
  return t.replace(/\/+$/, "");
}
function qWc(t, e) {
  if (t.scheme !== e.scheme || t.authority !== e.authority) return !1;
  const n = ZYs(t.path),
    i = ZYs(e.path);
  return n === i || n.startsWith(`${i}/`);
}
var yeI = 8;
function hIb(t, e, n) {
  return _Ua(t, {
    os: n,
    tildify: {
      userHome: e
    }
  });
}
async function SeI(t, e, n) {
  const i = `${t}\0${n}\0${e}`,
    r = await d9t(i),
    s = (parseInt(r[16], 16) & 3 | 8).toString(16);
  return [r.slice(0, 8), r.slice(8, 12), `5${r.slice(13, 16)}`, `${s}${r.slice(17, 20)}`, r.slice(20, 32)].join("-");
}
var zWc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(), this.workspaceMetadataService = t, this.workspaceContextService = e, this.fileService = n, this.lifecycleService = i, this.logService = r, this.pathService = s, this.remoteAgentService = o, this.environmentService = a, this.scmService = l, this.contextKeyService = c, this.agentPrivateWorkerService = u, this.cloudEnvironmentTemplateService = d, this.analyticsService = h, this.cursorAuthenticationService = p, this.telemetryService = f, this._scmRepoListenerStores = this._register(new ua()), this._detectMetadataScheduler = this._register(new Wu(() => {
      this.detectAndReportMetadata();
    }, 100)), this._pendingDetectionSource = "startup", this._reportedRepoPaths = new Map(), this._register(this.lifecycleService.onWillShutdown(() => {
      this._detectMetadataScheduler.cancel();
    })), this._register(this.contextKeyService.onDidChangeContext(g => {
      g.affectsSome(new Set([dIb])) && this.scheduleDetectMetadata("git_state_initialized");
    })), this._register(this.scmService.onDidAddRepository(g => {
      this.attachScmRepository(g), this.scheduleDetectMetadata("scm_added");
    })), this._register(this.scmService.onDidRemoveRepository(g => {
      this.detachScmRepository(g), this.scheduleDetectMetadata("scm_removed");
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
      for (const g of this.scmService.repositories) this.attachScmRepository(g);
      this.scheduleDetectMetadata("startup");
    });
  }
  scheduleDetectMetadata(t) {
    this.lifecycleService.willShutdown || (this._pendingDetectionSource = t, this._detectMetadataScheduler.schedule());
  }
  attachScmRepository(t) {
    if (this._scmRepoListenerStores.has(t.id)) return;
    const e = new Pt(),
      n = t.provider;
    n.onDidChangeRemotes && e.add(n.onDidChangeRemotes(() => {
      this.scheduleDetectMetadata("scm_remotes_changed");
    })), this._scmRepoListenerStores.set(t.id, e);
  }
  detachScmRepository(t) {
    this._scmRepoListenerStores.deleteAndDispose(t.id);
  }
  async refresh() {
    this._detectMetadataScheduler.cancel(), !this.lifecycleService.willShutdown && (this._pendingDetectionSource = "refresh", await this.detectAndReportMetadata());
  }
  getSanitizedUrlFromRemotes(t) {
    const e = oZl(t.provider.remotes ?? [], {
      cloudEnvironmentRepoUrls: pIw(this.cloudEnvironmentTemplateService.data.value)
    });
    if (!e) return;
    const n = cg(e);
    return n.length > 0 ? n : void 0;
  }
  getSanitizedOriginUrlFromRemotes(t) {
    const e = Bkv(t.provider.remotes ?? []);
    if (!e) return;
    const n = cg(e);
    return n.length > 0 ? n : void 0;
  }
  collectTrackedGitReposFromWorkspaceFolders(t) {
    const e = new Map();
    for (const n of t) {
      const i = this.scmService.getRepository(n.uri);
      if (!i) continue;
      const r = i.provider.rootUri;
      if (!r) continue;
      const s = dKt(r);
      if (!s) continue;
      const o = this.getSanitizedUrlFromRemotes(i),
        a = this.getSanitizedOriginUrlFromRemotes(i),
        l = e.get(s),
        c = o ?? l?.repoUrl,
        u = Tcs({
          repoUrl: c,
          originRepoUrl: a ?? l?.originRepoUrl
        });
      e.set(s, {
        repoPath: s,
        repoUrl: c,
        originRepoUrl: u
      });
    }
    return [...e.values()].sort((n, i) => n.repoPath.localeCompare(i.repoPath));
  }
  getCursorWorktreeBucketName(t, e) {
    const n = ZYs(t.path),
      i = ZYs(e.path);
    return t.scheme === e.scheme && t.authority === e.authority && n.startsWith(`${i}/`) ? n.slice(i.length + 1).split("/")[0] || void 0 : Yu(n) || void 0;
  }
  pruneDiscoveredCursorWorktreeMetadata(t, e, n) {
    for (const i of this.workspaceMetadataService.getAllMetadata()) {
      if (i.worktreeInfo?.isWorktree !== !0 || i.worktreeInfo?.spawnedFromRepo !== e || !i.folderUri || n.has(i.workspaceId)) continue;
      const r = st.parse(i.folderUri);
      qWc(r, t) && this.workspaceMetadataService.deleteMetadata(i.workspaceId);
    }
  }
  async listCandidateDirs(t) {
    return (await this.fileService.exists(t)) ? ((await this.fileService.resolve(t)).children ?? []).filter(i => i.isDirectory).map(i => i.resource) : [];
  }
  async inspectCandidate(t, e) {
    const n = ZVt(t),
      i = this.scmService.getRepository(t),
      r = i ? this.getSanitizedUrlFromRemotes(i) : void 0,
      s = i ? this.getSanitizedOriginUrlFromRemotes(i) : void 0;
    if (!(!r || r !== e)) return {
      workspaceIdentifier: n,
      resource: t,
      discoveredGitRemoteUrl: r,
      discoveredOriginRemoteUrl: Tcs({
        repoUrl: r,
        originRepoUrl: s
      })
    };
  }
  async mapWithConcurrency(t, e, n) {
    if (t.length === 0) return [];
    const i = [];
    for (let r = 0; r < t.length; r += e) {
      const s = t.slice(r, r + e),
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
  reconcileDiscoveredCursorWorktreeMetadata(t, e, n, i, r) {
    const s = new Set();
    for (const o of t) {
      if (!o) continue;
      s.add(o.workspaceIdentifier.id);
      const a = o.discoveredOriginRemoteUrl;
      this.workspaceMetadataService.updateMetadata(o.workspaceIdentifier, {
        trackedGitRepos: [{
          repoPath: o.resource.fsPath,
          repoUrl: o.discoveredGitRemoteUrl,
          originRepoUrl: a
        }],
        displayPath: hIb(o.resource, i, r),
        worktreeInfo: {
          isWorktree: !0,
          spawnedFromRepo: n,
          cursorManagedWorktreeRepoUrl: n
        }
      });
    }
    this.pruneDiscoveredCursorWorktreeMetadata(e, n, s);
  }
  async discoverCursorWorktreeMetadata(t, e, n, i, r) {
    const s = this.getCursorWorktreeBucketName(t, e);
    if (!s) return;
    const o = st.joinPath(e, s);
    let a = [];
    try {
      const l = await this.listCandidateDirs(o);
      a = await this.mapWithConcurrency(l, yeI, c => this.inspectCandidate(c, r));
    } catch (l) {
      this.logService.debug("[WorkspaceMetadataProviderService] Failed to discover Cursor worktrees:", l);
    }
    this.lifecycleService.willShutdown || this.reconcileDiscoveredCursorWorktreeMetadata(a, o, r, n, i);
  }
  buildWorkspacePathMetadata(t, e, n) {
    const i = e ? hIb(t, e, n) : void 0;
    return {
      uri: t,
      displayPath: i
    };
  }
  getWorkspaceKind(t) {
    switch (this.workspaceContextService.getWorkbenchState()) {
      case 3:
        return t > 1 ? "multi_root" : "workspace_file";
      case 2:
      default:
        return "single_folder";
    }
  }
  maybeReportRepoContextDetected(t, e, n) {
    const i = t.length;
    if (i === 0) return;
    const r = this._restoredAt === void 0 || Date.now() - this._restoredAt <= beI ? "startup" : "after_startup",
      s = this.getWorkspaceKind(e),
      o = this.analyticsService.gitTelemetryAllowedInAnalytics();
    for (const a of t) {
      const l = !!a.repoUrl,
        c = this._reportedRepoPaths.get(a.repoPath);
      if (c === !0 || c === !1 && !l) continue;
      this._reportedRepoPaths.set(a.repoPath, o ? l : !0);
      const u = o && a.repoUrl ? oLo(a.repoUrl) : void 0;
      this.analyticsService.trackEvent("client.repo_context_detected", {
        repoUrl: o ? a.repoUrl : void 0,
        repoOwner: u?.owner,
        repoName: u?.repo,
        hasRemote: l,
        workspaceFolderCount: e,
        trackedRepoCount: i,
        workspaceKind: s,
        detectionTiming: r,
        source: n
      });
    }
  }
  async resolveCanonicalWorkerIdentity(t) {
    if (!this.environmentService.isGlass || t.some(l => l.uri.scheme !== "file")) return;
    const e = await this.cursorAuthenticationService.getAccessToken();
    if (!e) return;
    const n = this.cursorAuthenticationService.getAuthIdFromToken(e);
    if (!n) return;
    const r = [...t.map(l => u$e(l.uri.fsPath))].sort(),
      s = new Bse();
    s.update(`${n}\0${r.join("\0")}`);
    const o = `cursor-agent-worker-${s.digest().slice(0, 10)}`,
      a = await SeI(this.telemetryService.machineId, o, n);
    return {
      workerName: o,
      predictedWorkerId: a
    };
  }
  async detectAndReportMetadata() {
    if (this.lifecycleService.willShutdown) return;
    const t = this._pendingDetectionSource,
      e = this.workspaceContextService.getWorkspace(),
      n = _w(e);
    if (bA(n)) return;
    const i = e.folders;
    if (i.length === 0) return;
    const r = i[0].uri;
    if (v2(r.authority)) return;
    let s,
      o = Hf;
    try {
      const [M, N] = await Promise.all([this.pathService.userHome(), this.remoteAgentService.getEnvironment()]);
      s = M, o = N?.os ?? Hf;
    } catch (M) {
      this.logService.debug("[WorkspaceMetadataProviderService] Failed to resolve display path:", M);
    }
    const a = this.workspaceMetadataService.getMetadata(n),
      l = i.map(M => this.buildWorkspacePathMetadata(M.uri, s, o)),
      c = this.contextKeyService.getContextKeyValue(dIb) === "initialized",
      u = c ? this.collectTrackedGitReposFromWorkspaceFolders(i) : a?.trackedGitRepos ?? [];
    this.maybeReportRepoContextDetected(c ? u : [], i.length, t);
    const d = u[0]?.repoUrl,
      h = l.length === 1 ? l[0]?.displayPath : void 0,
      p = this.agentPrivateWorkerService.workerId.value,
      g = Mp.isResolved(p) && p.value?.trim() || void 0,
      _ = await this.resolveCanonicalWorkerIdentity(i),
      b = _?.workerName,
      y = g ?? _?.predictedWorkerId,
      S = y !== void 0,
      k = b !== void 0,
      w = s && r.scheme === "file" ? st.joinPath(s, ...fTt.split("/")) : void 0,
      T = w !== void 0 && qWc(r, w),
      I = T ? d : void 0,
      A = d && w !== void 0 && qWc(r, w) ? d : void 0,
      P = {
        isWorktree: T,
        spawnedFromRepo: I,
        cursorManagedWorktreeRepoUrl: A
      };
    if (!this.lifecycleService.willShutdown) {
      if (l.length > 0 || c && u.length > 0 || h || P?.isWorktree || (a?.trackedGitRepos?.length ?? 0) > 0 || S && y !== a?.workerId || k && b !== a?.workerName || a?.displayPath || a?.worktreeInfo) {
        const M = {
          displayPath: h,
          worktreeInfo: P,
          paths: l,
          ...(S ? {
            workerId: y
          } : {}),
          ...(k ? {
            workerName: b
          } : {}),
          ...(c ? {
            trackedGitRepos: u
          } : {})
        };
        this.workspaceMetadataService.updateMetadata(n, M);
      }
      this.environmentService.isGlass && s && w && r.scheme === "file" && d && (await this.discoverCursorWorktreeMetadata(r, w, s, o, d));
    }
  }
};
zWc = Ae([F(0, tg), F(1, kr), F(2, Vr), F(3, Cp), F(4, Ni), F(5, yd), F(6, Fh), F(7, cs), F(8, OC), F(9, Dr), F(10, A8c), F(11, $1), F(12, Zr), F(13, ts), F(14, Ov)], zWc), Cn(Ics, zWc, 0), E(), Ve(), Un(), er(), E(), kt();
var pIb = Qn("onboardingConfigService");
Tps();
var mIb = "cursorai/featureConfigCache",
  VWc = class extends at {
    constructor(t, e) {
      super(), this._storageService = t, this.aiClientService = e, this.lastPollTimeCacheConfig = new Map(), this.cachedConfigs = new Map(), this.loadCacheFromDisk();
    }
    async maybeRefreshConfigUnauthenticated(t) {
      return this.maybeRefreshConfigInner(t);
    }
    async maybeRefreshConfigInner(t) {
      if (Date.now() - (this.lastPollTimeCacheConfig.get(t) ?? 0) < 300 * 1e3) return;
      this.lastPollTimeCacheConfig.set(t, Date.now());
      const e = async n => {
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
            const l = Date.now() - o,
              c = Math.max(0, i - l);
            await new Promise(u => setTimeout(u, c)), i *= 2;
          }
        }
        throw new Error("Should not reach here");
      };
      try {
        const n = await e(async i => await (await this.aiClientService.aiClient()).checkNumberConfigUnauthenticated({
          key: t
        }, {
          timeoutMs: i
        }));
        this.cachedConfigs.set(t, n.value), this.persistConfigCache();
      } catch (n) {
        console.error(n);
      }
    }
    getCachedConfig(t) {
      return this.cachedConfigs.get(t);
    }
    loadCacheFromDisk() {
      try {
        const t = this._storageService.get(mIb, -1);
        if (t) {
          const e = JSON.parse(t);
          for (const [n, i] of Object.entries(e)) this.cachedConfigs.set(n, i);
        }
      } catch (t) {
        console.error("Failed to load AI feature config cache from disk:", t);
      }
    }
    persistConfigCache() {
      try {
        this._storageService.store(mIb, JSON.stringify(Object.fromEntries(this.cachedConfigs)), -1, 1);
      } catch (t) {
        console.error("Failed to persist feature config cache:", t);
      }
    }
  };
VWc = Ae([F(0, yi), F(1, v2i)], VWc), Cn(pIb, VWc, 2), E(), qn(), Ns(), Ve(), Vi(), wr(), sa(), bd(), j4(), VXl(), E(), Un(), ple(), Ve();
var keI = class extends at {
  constructor() {
    super();
  }
};
Cn(EG, keI, 1), E(), Lt(), Wm(), ss(), ur(), Vi(), A_(), Gs(), Gu(), er(), j4(), pNi(), Iv(), E(), Ns(), kNi();
function fIb(t) {
  const e = t.isVisible("workbench.parts.unifiedsidebar"),
    n = t.isVisible("workbench.parts.auxiliarybar"),
    i = t.isVisible("workbench.parts.editor", Ut),
    r = t.isVisible("workbench.parts.panel"),
    s = t.isVisible("workbench.parts.sidebar"),
    o = weI(t),
    a = t.isPanelMaximized();
  return {
    agentsVisible: e,
    chatVisible: n,
    editorsVisible: i,
    panelVisible: r,
    sidebarVisible: s,
    sidebarLocation: o,
    partWidths: CeI(t, {
      agentsVisible: e,
      chatVisible: n,
      editorsVisible: i,
      panelVisible: r,
      sidebarVisible: s
    }),
    panelMaximized: a
  };
}
function weI(t) {
  return t.getSideBarPosition() === 1 ? "left" : "right";
}
function CeI(t, e) {
  return {
    agents: ZVi(t, "workbench.parts.unifiedsidebar", e.agentsVisible),
    chat: ZVi(t, "workbench.parts.auxiliarybar", e.chatVisible),
    editors: ZVi(t, "workbench.parts.editor", e.editorsVisible),
    panel: ZVi(t, "workbench.parts.panel", e.panelVisible),
    sidebar: ZVi(t, "workbench.parts.sidebar", e.sidebarVisible)
  };
}
function ZVi(t, e, n) {
  const i = n ? t.getSize(e).width : t.getCachedVisibleSize(e);
  return JVi(typeof i == "number" ? i : void 0);
}
function JVi(t) {
  if (typeof t == "number" && !(!Number.isFinite(t) || t <= 0)) return Math.round(t);
}
function TeI(t, e, n, i) {
  const r = n ?? fIb(t);
  for (const s of sks) if (gIb(s.state, r, i)) return {
    type: "default",
    layout: s
  };
  for (const s of e) if (gIb(s.state, r, i)) return {
    type: "custom",
    layout: s
  };
  return {
    type: "unsaved"
  };
}
function gIb(t, e, n) {
  const i = t.sidebarLocation ?? "left",
    r = e.sidebarLocation ?? "left";
  if (t.agentsVisible !== e.agentsVisible || t.chatVisible !== e.chatVisible || t.editorsVisible !== e.editorsVisible || t.panelVisible !== e.panelVisible || t.sidebarVisible !== e.sidebarVisible || i !== r) return !1;
  if (!n?.ignorePanelMaximized) {
    const s = t.panelMaximized ?? !1,
      o = e.panelMaximized ?? !1;
    if (s !== o) return !1;
  }
  return !(!n?.ignorePartWidths && !EeI(t.partWidths, e.partWidths));
}
function EeI(t, e) {
  if (!t) return !0;
  if (!e) return !1;
  const n = ["agents", "chat", "editors", "panel", "sidebar"];
  for (const i of n) {
    const r = JVi(t[i]);
    if (typeof r != "number") continue;
    if (JVi(e[i]) !== r) return !1;
  }
  return !0;
}
function vIb(t) {
  const e = t.get(SNl, -1);
  if (!e) return [];
  try {
    const n = JSON.parse(e);
    if (!Array.isArray(n)) return [];
    const i = [];
    for (const r of n) {
      const s = IeI(r);
      s && i.push(s);
    }
    return i;
  } catch {
    return [];
  }
}
function IeI(t) {
  if (!t || typeof t != "object") return;
  const e = t;
  if (typeof e.id != "string" || typeof e.name != "string" || typeof e.state != "object" || !e.state) return;
  const n = e.state,
    i = n.sidebarLocation === "right" ? "right" : "left",
    r = typeof n.panelMaximized == "boolean" ? n.panelMaximized : !1;
  return {
    id: e.id,
    name: e.name,
    state: {
      agentsVisible: !!n.agentsVisible,
      chatVisible: !!n.chatVisible,
      editorsVisible: !!(n.editorsVisible ?? !0),
      panelVisible: !!n.panelVisible,
      sidebarVisible: !!n.sidebarVisible,
      sidebarLocation: i,
      partWidths: xeI(n.partWidths),
      panelMaximized: r
    },
    type: "custom"
  };
}
function xeI(t) {
  if (!t || typeof t != "object") return;
  const e = t,
    n = {
      agents: eKi(e.agents),
      chat: eKi(e.chat),
      editors: eKi(e.editors),
      panel: eKi(e.panel),
      sidebar: eKi(e.sidebar)
    };
  return Object.values(n).some(r => r !== void 0) ? n : void 0;
}
function eKi(t) {
  if (typeof t == "number") return JVi(t);
  if (typeof t == "string") {
    const e = Number(t);
    if (!Number.isNaN(e)) return JVi(e);
  }
}
kNi();
var _Ib = class ufy extends ln {
  constructor() {
    super({
      id: ufy.ID,
      title: xt(4788, "Dump Layout Storage Data"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(yi),
      i = e.get(Dr),
      r = e.get(Td),
      s = e.get(fi),
      o = (h, p) => n.get(h, p),
      a = {};
    a.agentLayout = {
      sidebarLocation: o(cS.SIDEBAR_LOCATION, 1),
      sidebarLocationAgentOverride: o(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1),
      sidebarVisible: o(cS.SIDEBAR_VISIBLE, 1),
      sidebarWidth: o(cS.SIDEBAR_WIDTH, 1),
      panelVisible: o(cS.PANEL_VISIBLE, 1),
      panelHeight: o(cS.PANEL_HEIGHT, 1),
      editorVisible: o(cS.EDITOR_VISIBLE, 1),
      editorWidth: o(cS.EDITOR_WIDTH, 1),
      auxiliaryBarVisible: o(cS.AUXILIARYBAR_VISIBLE, 1),
      auxiliaryBarWidth: o(cS.AUXILIARYBAR_WIDTH, 1)
    }, a.editorLayout = {
      sidebarVisible: o($G.SIDEBAR_VISIBLE, 1),
      sidebarWidth: o($G.SIDEBAR_WIDTH, 1),
      panelVisible: o($G.PANEL_VISIBLE, 1),
      panelHeight: o($G.PANEL_HEIGHT, 1),
      editorWidth: o($G.EDITOR_WIDTH, 1),
      auxiliaryBarVisible: o($G.AUXILIARYBAR_VISIBLE, 1),
      auxiliaryBarWidth: o($G.AUXILIARYBAR_WIDTH, 1)
    }, a.globalState = {
      unifiedAppLayout: o("cursor/unifiedAppLayout", -1),
      globalLayoutState: o("cursor/globalLayoutState", -1),
      lastSelectedLayoutId: o(SNi, -1),
      unifiedSidebarHidden: o("workbench.unifiedSidebar.hidden", 1),
      unifiedSidebarSize: o("workbench.unifiedSidebar.size", 1)
    }, a.contextKeys = {
      "cursor.agentIdeUnification.sidebarLocation": i.getContextKeyValue(nAn),
      "cursor.agentIdeUnification.unifiedSidebarVisible": i.getContextKeyValue($il)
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
    const l = fIb(r),
      c = vIb(n),
      u = TeI(r, c, l, {
        ignorePartWidths: !0
      });
    let d;
    u.type === "unsaved" ? d = "(unsaved/custom)" : d = u.layout.name, a.quickMenuState = {
      currentPreset: d,
      currentPresetId: u.type !== "unsaved" ? u.layout.id : null,
      currentPresetType: u.type,
      defaultPresets: sks.map(h => ({
        id: h.id,
        name: h.name,
        state: h.state
      })),
      customLayoutsCount: c.length,
      customLayouts: c.map(h => ({
        id: h.id,
        name: h.name,
        state: h.state
      })),
      currentVisibility: {
        agentsVisible: l.agentsVisible,
        chatVisible: l.chatVisible,
        editorsVisible: l.editorsVisible,
        panelVisible: l.panelVisible,
        sidebarVisible: l.sidebarVisible,
        sidebarLocation: l.sidebarLocation,
        panelMaximized: l.panelMaximized
      }
    }, console.error("\u{1F39B}\uFE0F Layout Storage Data Dump:", a), console.error("\u{1F39B}\uFE0F Layout Storage Data JSON:", JSON.stringify(a, null, 2));
  }
};
_Ib.ID = "cursor.dumpLayoutStorageData";
var AeI = _Ib;
Ht(AeI);
function bIb(t) {
  return t.replace(/\uFEFF/g, "").replace(/[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g, " ").replace(/[\u200B-\u200D\u2060]/g, "");
}
var yIb = class dfy extends ln {
  constructor() {
    super({
      id: dfy.ID,
      title: xt(4789, "Apply Layout Storage Data"),
      category: Zi.Developer,
      f1: !0,
      precondition: ch
    });
  }
  async run(e) {
    const n = e.get(Pl),
      i = e.get($r),
      r = e.get(yi),
      s = await n.input({
        title: D(4783, null),
        prompt: D(4784, null),
        validateInput: async o => {
          try {
            JSON.parse(bIb(o));
            return;
          } catch (a) {
            const l = a instanceof Error ? a.message : String(a);
            return D(4785, null, l);
          }
        }
      });
    if (s) try {
      const o = JSON.parse(bIb(s));
      let a = 0,
        l = 0;
      const c = (u, d, h) => {
        if (h !== void 0) {
          if (h === null) {
            r.remove(u, d), l++;
            return;
          }
          (typeof h == "string" || typeof h == "number" || typeof h == "boolean") && (r.store(u, h, d, 1), a++);
        }
      };
      c(cS.SIDEBAR_LOCATION, 1, o.agentLayout?.sidebarLocation), c(cS.SIDEBAR_LOCATION_AGENT_OVERRIDE, -1, o.agentLayout?.sidebarLocationAgentOverride), c(cS.SIDEBAR_VISIBLE, 1, o.agentLayout?.sidebarVisible), c(cS.SIDEBAR_WIDTH, 1, o.agentLayout?.sidebarWidth), c(cS.PANEL_VISIBLE, 1, o.agentLayout?.panelVisible), c(cS.PANEL_HEIGHT, 1, o.agentLayout?.panelHeight), c(cS.EDITOR_VISIBLE, 1, o.agentLayout?.editorVisible), c(cS.EDITOR_WIDTH, 1, o.agentLayout?.editorWidth), c(cS.AUXILIARYBAR_VISIBLE, 1, o.agentLayout?.auxiliaryBarVisible), c(cS.AUXILIARYBAR_WIDTH, 1, o.agentLayout?.auxiliaryBarWidth), c($G.SIDEBAR_VISIBLE, 1, o.editorLayout?.sidebarVisible), c($G.SIDEBAR_WIDTH, 1, o.editorLayout?.sidebarWidth), c($G.PANEL_VISIBLE, 1, o.editorLayout?.panelVisible), c($G.PANEL_HEIGHT, 1, o.editorLayout?.panelHeight), c($G.EDITOR_WIDTH, 1, o.editorLayout?.editorWidth), c($G.AUXILIARYBAR_VISIBLE, 1, o.editorLayout?.auxiliaryBarVisible), c($G.AUXILIARYBAR_WIDTH, 1, o.editorLayout?.auxiliaryBarWidth), c("cursor/unifiedAppLayout", -1, o.globalState?.unifiedAppLayout), c("cursor/globalLayoutState", -1, o.globalState?.globalLayoutState), c(SNi, -1, o.globalState?.lastSelectedLayoutId), c("workbench.unifiedSidebar.hidden", 1, o.globalState?.unifiedSidebarHidden), c("workbench.unifiedSidebar.size", 1, o.globalState?.unifiedSidebarSize), i.info(D(4786, null, a, l));
    } catch (o) {
      const a = o instanceof Error ? o.message : String(o);
      i.error(D(4787, null, a));
    }
  }
};
yIb.ID = "cursor.applyLayoutStorageData";
var ReI = yIb;
Ht(ReI);
var PeI = new pn("cursor.hasOtherMainWindow", !1),
  KWc = class extends at {
    constructor(t, e, n) {
      super(), yof.bindTo(t).set(!0);
      const i = PeI.bindTo(t);
      let r;
      const s = () => {
        if (r !== void 0) return;
        const o = setTimeout(async () => {
          r === o && (r = void 0);
          const a = fD(Ut),
            l = await e.cursorGetWindows(n.getWorkspace()?.id),
            c = a !== void 0 && l.some(u => "workspace" in u && u.id !== a);
          i.set(c);
        }, 50);
        r = o;
      };
      this._register({
        dispose: () => {
          r !== void 0 && (clearTimeout(r), r = void 0);
        }
      }), s(), this._register(e.onDidChangeActiveWindow(() => s())), this._register(e.onDidChangeFocus(() => s()));
    }
  };
KWc = Ae([F(0, Dr), F(1, Ec), F(2, kr)], KWc), Wo("workbench.contrib.otherWindowPresence", KWc, Ho.AfterRestored), E(), E(), qn(), Ns(), qt(), Ve(), Qc(), ds(), ur(), Vi(), Un(), kt(), wu(), er(), jm(), wr(), Nd(), bs(), mI(), Xi(), oAt(), Ss(), tat(), $o(), ao(), Iv(), jp(), BT(), tDe(), _L(), jB(), eXt(), g1(), Vg(), KI(), Hl(), MRt(), iS(), ME(), t7(), C2(), K9e(), xv(), dk(), YT(), j4(), E(), Ve();
function MeI(t, e) {
  t.addEventListener("keydown", e);
  const n = new WeakRef(t);
  return On(() => n.deref()?.removeEventListener("keydown", e));
}
nme(), E(), Ve();
function DeI(t, e) {
  const n = new ua(),
    i = t.onDidCreateInstance(r => {
      const s = new Pt();
      s.add(r.onDidInputData(o => {
        (o.includes("\r") || o.includes(`
`)) && e.trackEvent("agent_layout.terminal_command_run");
      })), s.add(r.onDisposed(() => {
        n.deleteAndDispose(r);
      })), n.set(r, s);
    });
  return bS(i, n);
}
VXl(), pNi(), I2s(), E(), kNi(), E();
var NeI = !1;
function SIb() {
  return NeI;
}