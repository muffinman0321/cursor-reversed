var vwE = Rvb,
  Pvb = class {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      this.scmService = e, this.scmViewService = n, this.languageService = i, this.modelService = r, this.textModelService = s, this.quickDiffService = o, this.gitContextService = a, this._uriIdentService = l, this.workspaceContextService = c, this._repositories = new Map(), this._repositoryBarriers = new Map(), this._repositoryDisposables = new Map(), this._disposables = new Pt(), this._proxy = t.getProxy(kb.ExtHostSCM), this._disposables.add(new pwE(this.textModelService, this.modelService, this.languageService));
    }
    dispose() {
      Bc(this._repositories.values()), this._repositories.clear(), Bc(this._repositoryDisposables.values()), this._repositoryDisposables.clear(), this._disposables.dispose();
    }
    async $registerSourceControl(t, e, n, i, r) {
      this._repositoryBarriers.set(t, new b8());
      const s = await this.textModelService.createModelReference(st.revive(r)),
        o = new vwE(this._proxy, t, e, n, i ? st.revive(i) : void 0, s.object.textEditorModel, this.quickDiffService, this._uriIdentService, this.workspaceContextService),
        a = this.scmService.registerSCMProvider(o);
      this._repositories.set(t, a);
      const l = bS(s, sn.filter(this.scmViewService.onDidFocusRepository, c => c === a)(c => this._proxy.$setSelectedSourceControl(t)), a.input.onDidChange(({
        value: c
      }) => this._proxy.$onInputBoxValueChange(t, c)));
      this._repositoryDisposables.set(t, l), this.scmViewService.focusedRepository === a && setTimeout(() => this._proxy.$setSelectedSourceControl(t), 0), a.input.value && setTimeout(() => this._proxy.$onInputBoxValueChange(t, a.input.value), 0), this._repositoryBarriers.get(t)?.open();
    }
    $registerGitContextProvider() {
      this.gitContextService.registerGitContextProvider({
        getGitRoot: this._proxy.$getGitRoot.bind(this._proxy),
        getCommits: this._proxy.$searchAllCommits.bind(this._proxy),
        getFullCommit: (t, e) => this._proxy.$getFullCommit(t, e),
        getCommitMetadataOnly: (t, e) => this._proxy.$getCommitMetadataOnly(t, e),
        getSingleFileDiff: (t, e, n) => this._proxy.$getSingleFileDiff(t, e, n),
        getFullPullRequest: this._proxy.$getFullPR.bind(this._proxy),
        getPullRequests: this._proxy.$searchPRs.bind(this._proxy),
        getBranchPullRequests: this._proxy.$getBranchPullRequests.bind(this._proxy),
        getIssues: this._proxy.$getIssues.bind(this._proxy),
        getFullIssue: this._proxy.$getFullIssue.bind(this._proxy),
        getDiffRaw: this._proxy.$getDiffRaw.bind(this._proxy),
        getCurrentDiff: t => this._proxy.$getCurrentDiff(t?.cwd),
        getBranchDiff: this._proxy.$getDiffToMain.bind(this._proxy),
        getLastCommit: this._proxy.$getLastCommit.bind(this._proxy),
        getLastCommits: (t, e, n, i) => this._proxy.$getLastCommits(t, e, n, i),
        getGitLineBlame: this._proxy.$getGitLineBlame.bind(this._proxy),
        getSubmodules: this._proxy.$getSubmodules.bind(this._proxy),
        getDiff: async t => {
          const e = new N$e(t).toJsonString(),
            n = await this._proxy.$getDiff(e);
          if (n) return jke.fromJsonString(n);
        },
        checkoutAndPull: this._proxy.$checkoutAndPull.bind(this._proxy),
        checkoutAndFastForward: this._proxy.$checkoutAndFastForward.bind(this._proxy),
        getGitFileBlame: this._proxy.$getGitFileBlame.bind(this._proxy),
        getGitFileLineBlame: this._proxy.$getGitFileLineBlame.bind(this._proxy),
        getGitUpstreamURL: this._proxy.$getGitUpstreamURL.bind(this._proxy),
        getFilenamesInCommit: this._proxy.$getFilenamesInCommit.bind(this._proxy),
        getFilesChangedSinceCommit: (t, e, n) => this._proxy.$getFilesChangedSinceCommit(t, e, n),
        getCommitRawByCommitHash: this._proxy.$getCommitRawByCommitHash.bind(this._proxy),
        getFileContentAtRef: this._proxy.$getFileContentAtRef.bind(this._proxy),
        resolveGitRevision: this._proxy.$resolveGitRevision.bind(this._proxy),
        createWorktree: (t, e) => this._proxy.$createWorktree(t, e),
        createWorktreeWithBranch: this._proxy.$createWorktreeWithBranch.bind(this._proxy),
        generateUniqueWorktreePath: this._proxy.$generateUniqueWorktreePath.bind(this._proxy),
        stageAllChanges: this._proxy.$stageAllChanges.bind(this._proxy),
        commitChanges: this._proxy.$commitChanges.bind(this._proxy),
        pushBranch: this._proxy.$pushBranch.bind(this._proxy),
        removeWorktree: this._proxy.$removeWorktree.bind(this._proxy),
        getCurrentBranch: t => this._proxy.$getCurrentBranch(t),
        hasUnpushedCommits: this._proxy.$hasUnpushedCommits.bind(this._proxy),
        getDefaultBranch: this._proxy.$getDefaultBranch.bind(this._proxy),
        getAllBranchNames: this._proxy.$getAllBranchNames.bind(this._proxy),
        getRemoteNames: this._proxy.$getRemoteNames.bind(this._proxy),
        createAndCheckoutBranch: this._proxy.$createAndCheckoutBranch.bind(this._proxy),
        getClosestRemoteRef: this._proxy.$getClosestRemoteRef.bind(this._proxy),
        getBranchDivergenceStatus: this._proxy.$getBranchDivergenceStatus.bind(this._proxy),
        getGitUser: t => this._proxy.$getGitUser(t),
        getUserCommits: (t, e) => this._proxy.$getUserCommits(t, e),
        getEarlyCommitHash: this._proxy.$getEarlyCommitHash.bind(this._proxy),
        revertFile: this._proxy.$revertFile.bind(this._proxy),
        getMergeBase: this._proxy.$getMergeBase.bind(this._proxy),
        getUntrackedFiles: t => this._proxy.$getUntrackedFiles(t),
        getGitStatusRaw: this._proxy.$getGitStatusRaw.bind(this._proxy),
        areFilesCheckedInToRemote: this._proxy.$areFilesCheckedInToRemote.bind(this._proxy),
        gitFetch: this._proxy.$gitFetch.bind(this._proxy),
        getCommitDetails: this._proxy.$getCommitDetails.bind(this._proxy),
        generateAndApplyPatch: this._proxy.$generateAndApplyPatch.bind(this._proxy),
        executeGitCommand: this._proxy.$executeGitCommand.bind(this._proxy),
        createTempIndexFile: this._proxy.$createTempIndexFile.bind(this._proxy),
        deleteTempIndexFile: this._proxy.$deleteTempIndexFile.bind(this._proxy),
        getGitTelemetryAttributes: t => this._proxy.$getGitTelemetryAttributes(t),
        getGitProcessStats: () => this._proxy.$getGitProcessStats(),
        areIgnored: this._proxy.$areIgnored.bind(this._proxy),
        isGithubRepo: this._proxy.$isGithubRepo.bind(this._proxy),
        getDiffFileEntries: this._proxy.$getDiffFileEntries.bind(this._proxy),
        getDiffFilesPatch: this._proxy.$getDiffFilesPatch.bind(this._proxy),
        getUntrackedFilePatch: this._proxy.$getUntrackedFilePatch.bind(this._proxy),
        getFileContentForDiffScope: this._proxy.$getFileContentForDiffScope.bind(this._proxy),
        stageFiles: this._proxy.$stageFiles.bind(this._proxy),
        unstageFiles: this._proxy.$unstageFiles.bind(this._proxy),
        unstageAllChanges: this._proxy.$unstageAllChanges.bind(this._proxy),
        restoreFiles: this._proxy.$restoreFiles.bind(this._proxy),
        restoreStagedAndWorkingFiles: this._proxy.$restoreStagedAndWorkingFiles.bind(this._proxy),
        hardReset: this._proxy.$hardReset.bind(this._proxy),
        resolveSubmoduleCommitShas: this._proxy.$resolveSubmoduleCommitShas.bind(this._proxy),
        getRevListCount: this._proxy.$getRevListCount.bind(this._proxy),
        getMergedInTips: this._proxy.$getMergedInTips.bind(this._proxy)
      });
    }
    $unregisterGitContextProvider() {
      this.gitContextService.unregisterGitContextProvider();
    }
    $registerGitIgnoreProvider() {
      this.gitContextService.registerGitIgnoreProvider({
        areIgnored: this._proxy.$areIgnored.bind(this._proxy)
      });
    }
    $unregisterGitIgnoreProvider() {
      this.gitContextService.unregisterGitIgnoreProvider();
    }
    $gitStatusWasRun(t) {
      this.gitContextService._onDidRunGitStatus.fire(t);
    }
    $gitPushWasRun(t) {
      this.gitContextService._onDidGitPush.fire(t);
    }
    $gitCommitWasRun(t) {
      this.gitContextService._onDidGitCommit.fire(t);
    }
    $gitHeadChanged(t) {
      this.gitContextService._onDidGitHeadChange.fire(t);
    }
    async $updateSourceControl(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      if (!n) return;
      n.provider.$updateSourceControl(e);
    }
    async $unregisterSourceControl(t) {
      await this._repositoryBarriers.get(t)?.wait();
      const e = this._repositories.get(t);
      e && (this._repositoryDisposables.get(t).dispose(), this._repositoryDisposables.delete(t), e.dispose(), this._repositories.delete(t));
    }
    async $registerGroups(t, e, n) {
      await this._repositoryBarriers.get(t)?.wait();
      const i = this._repositories.get(t);
      if (!i) return;
      const r = i.provider;
      r.$registerGroups(e), r.$spliceGroupResourceStates(n);
    }
    async $updateGroup(t, e, n) {
      await this._repositoryBarriers.get(t)?.wait();
      const i = this._repositories.get(t);
      if (!i) return;
      i.provider.$updateGroup(e, n);
    }
    async $updateGroupLabel(t, e, n) {
      await this._repositoryBarriers.get(t)?.wait();
      const i = this._repositories.get(t);
      if (!i) return;
      i.provider.$updateGroupLabel(e, n);
    }
    async $spliceResourceStates(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      if (!n) return;
      n.provider.$spliceGroupResourceStates(e);
    }
    async $unregisterGroup(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      if (!n) return;
      n.provider.$unregisterGroup(e);
    }
    async $setInputBoxValue(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      n && n.input.setValue(e, !1);
    }
    async $setInputBoxPlaceholder(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      n && (n.input.placeholder = e);
    }
    async $setInputBoxEnablement(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      n && (n.input.enabled = e);
    }
    async $setInputBoxVisibility(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      n && (n.input.visible = e);
    }
    async $showValidationMessage(t, e, n) {
      await this._repositoryBarriers.get(t)?.wait();
      const i = this._repositories.get(t);
      i && i.input.showValidationMessage(e, n);
    }
    async $setValidationProviderIsEnabled(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      n && (e ? n.input.validateInput = async (i, r) => {
        const s = await this._proxy.$validateInput(t, i, r);
        return s && {
          message: s[0],
          type: s[1]
        };
      } : n.input.validateInput = async () => {});
    }
    async $onDidChangeHistoryProviderCurrentHistoryItemRefs(t, e, n, i) {
      await this._repositoryBarriers.get(t)?.wait();
      const r = this._repositories.get(t);
      if (!r) return;
      r.provider.$onDidChangeHistoryProviderCurrentHistoryItemRefs(e, n, i);
    }
    async $onDidChangeHistoryProviderHistoryItemRefs(t, e) {
      await this._repositoryBarriers.get(t)?.wait();
      const n = this._repositories.get(t);
      if (!n) return;
      n.provider.$onDidChangeHistoryProviderHistoryItemRefs(e);
    }
    async $getCommitDetails(t, e, n) {
      return this.gitContextService.getCommitDetails(t, e, n);
    }
  };
Pvb = Ae([Uv(hg.MainThreadSCM), F(1, OC), F(2, XPe), F(3, Dh), F(4, ld), F(5, zh), F(6, ODn), F(7, ob), F(8, rh), F(9, kr)], Pvb), E(), fo(), Ve(), Sn(), ur(), ds(), oN(), uz(), If(), ao();
var Mvb = !1;
function _wE() {
  Mvb || (Mvb = !0, us.registerCommand({
    id: "_search.runRipgrepRaw",
    handler: async (t, e, n) => {
      const i = t.get(sr),
        r = t.get(Fh),
        s = t.get(cs),
        a = !!(r.getConnection()?.remoteAuthority || s.remoteAuthority) ? "_search.runRipgrepRaw.remote" : "_search.runRipgrepRaw.local";
      return (await i.executeCommand(a, e, n)) ?? {
        byRoot: []
      };
    }
  }));
}
function bwE(t) {
  return t.extensionHostKind === 3 ? !0 : t.extensionHostKind === 1 && (t.extensionHostAffinity ?? 0) === 0;
}
var Dvb = class {
  constructor(t, e, n) {
    if (this._searchService = e, this._searchProvider = new Map(), this._proxy = t.getProxy(kb.ExtHostSearch), bwE(t) && this._proxy.$enableExtensionHostSearch(), t.extensionHostKind !== 2) {
      const i = t.extensionHostKind === 3 ? "_search.runRipgrepRaw.remote" : "_search.runRipgrepRaw.local";
      this._runRipgrepRawCommand = us.registerCommand({
        id: i,
        handler: async (r, s, o) => this._proxy.$runRipgrepRaw(s, o)
      });
    }
    _wE();
  }
  dispose() {
    this._runRipgrepRawCommand?.dispose(), this._searchProvider.forEach(t => t.dispose()), this._searchProvider.clear();
  }
  $registerTextSearchProvider(t, e) {
    this._searchProvider.set(t, new Lvb(this._searchService, 1, e, t, this._proxy));
  }
  $registerFileSearchProvider(t, e) {
    this._searchProvider.set(t, new Lvb(this._searchService, 0, e, t, this._proxy));
  }
  $unregisterProvider(t) {
    Bc(this._searchProvider.get(t)), this._searchProvider.delete(t);
  }
  $handleFileMatch(t, e, n) {
    const i = this._searchProvider.get(t);
    if (!i) throw new Error("Got result for unknown provider");
    i.handleFindMatch(e, n);
  }
  $handleTextMatch(t, e, n) {
    const i = this._searchProvider.get(t);
    if (!i) throw new Error("Got result for unknown provider");
    i.handleFindMatch(e, n);
  }
  $handleTelemetry(t, e) {}
};
Dvb = Ae([Uv(hg.MainThreadSearch), F(1, WCe), F(2, fi)], Dvb);
var Nvb = class gmy {
  constructor(e, n = ++gmy._idPool, i = new Map()) {
    this.progress = e, this.id = n, this.matches = i;
  }
  addMatch(e) {
    const n = this.matches.get(e.resource.toString());
    n ? n.results && e.results && n.results.push(...e.results) : this.matches.set(e.resource.toString(), e), this.progress?.(e);
  }
};
Nvb._idPool = 0;
var ywE = Nvb,
  Lvb = class {
    constructor(t, e, n, i, r) {
      this._scheme = n, this._handle = i, this._proxy = r, this._registrations = new Pt(), this._searches = new Map(), this._registrations.add(t.registerSearchResultProvider(this._scheme, e, this));
    }
    dispose() {
      this._registrations.dispose();
    }
    fileSearch(t, e = Qs.None) {
      return this.doSearch(t, void 0, e);
    }
    textSearch(t, e, n = Qs.None) {
      return this.doSearch(t, e, n);
    }
    doSearch(t, e, n = Qs.None) {
      if (!t.folderQueries.length) throw new Error("Empty folderQueries");
      const i = new ywE(e);
      this._searches.set(i.id, i);
      const r = this._provideSearchResults(t, i.id, n);
      return Promise.resolve(r).then(s => (this._searches.delete(i.id), {
        results: Array.from(i.matches.values()),
        stats: s.stats,
        limitHit: s.limitHit,
        messages: s.messages,
        failed: s.failed
      }), s => (this._searches.delete(i.id), Promise.reject(s)));
    }
    clearCache(t) {
      return Promise.resolve(this._proxy.$clearCache(t));
    }
    handleFindMatch(t, e) {
      const n = this._searches.get(t);
      n && e.forEach(i => {
        i.results ? n.addMatch(_Y(i)) : n.addMatch({
          resource: st.revive(i)
        });
      });
    }
    _provideSearchResults(t, e, n) {
      switch (t.type) {
        case 1:
          return this._proxy.$provideFileSearchResults(this._handle, e, t, n);
        case 2:
          return this._proxy.$provideTextSearchResults(this._handle, e, t, n);
        default:
          throw new Error("Unknown query type");
      }
    }
  };
E(), Ve();
var Ovb = class extends at {
  constructor(t, e) {
    super(), this.statusbarService = e, this._entryDisposables = this._register(new ua()), this._proxy = t.getProxy(kb.ExtHostStatusBar);
    const n = [];
    for (const [r, s] of e.getEntries()) n.push(i(r, s));
    this._proxy.$acceptStaticEntries(n), this._register(e.onDidChange(r => {
      r.added && this._proxy.$acceptStaticEntries([i(r.added[0], r.added[1])]);
    }));
    function i(r, s) {
      return {
        entryId: r,
        name: s.entry.name,
        text: s.entry.text,
        tooltip: s.entry.tooltip,
        command: typeof s.entry.command == "string" ? s.entry.command : typeof s.entry.command == "object" ? s.entry.command.id : void 0,
        priority: s.priority,
        alignLeft: s.alignment === 0,
        accessibilityInformation: s.entry.ariaLabel ? {
          label: s.entry.ariaLabel,
          role: s.entry.role
        } : void 0
      };
    }
  }
  $setEntry(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    const p = o ? {
      markdown: g => this._proxy.$provideTooltip(t, g),
      markdownNotSupportedFallback: void 0
    } : s;
    this.statusbarService.setOrUpdateEntry(t, e, n, i, r, p, a, l, c, u, d, h) === 0 && this._entryDisposables.set(t, On(() => this.statusbarService.unsetEntry(t)));
  }
  $disposeEntry(t) {
    this._entryDisposables.deleteAndDispose(t), this.statusbarService.unsetEntry(t);
  }
};
Ovb = Ae([Uv(hg.MainThreadStatusBar), F(1, Dzs)], Ovb), E(), er(), Ve(), Ri(), E(), kt(), qt(), Ve(), er(), n5(), au(), ho(), Xi(), Eo();
var NVs = Qn("IExtensionStorageService"),
  SwE = /^extensionKeys\/([^.]+\..+)@(\d+\.\d+\.\d+(-.*)?)$/,
  $3e = class extends at {
    constructor(t, e, n) {
      super(), this.storageService = t, this.productService = e, this.logService = n, this._onDidChangeExtensionStorageToSync = this._register(new Ze()), this.onDidChangeExtensionStorageToSync = this._onDidChangeExtensionStorageToSync.event, this.extensionsWithKeysForSync = $3e.readAllExtensionsWithKeysForSync(t), this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(i => this.onDidChangeStorageValue(i)));
    }
    static toKey(t) {
      return `extensionKeys/${iAi(t.id)}@${t.version}`;
    }
    static fromKey(t) {
      const e = SwE.exec(t);
      if (e && e[1]) return {
        id: e[1],
        version: e[2]
      };
    }
    static async removeOutdatedExtensionVersions(t, e) {
      const n = await t.getInstalled(),
        i = [];
      for (const [r, s] of $3e.readAllExtensionsWithKeysForSync(e)) {
        const o = n.find(a => Yc(a.identifier, {
          id: r
        }))?.manifest.version;
        for (const a of s) o !== a && i.push($3e.toKey({
          id: r,
          version: a
        }));
      }
      for (const r of i) e.remove(r, 0);
    }
    static readAllExtensionsWithKeysForSync(t) {
      const e = new Map(),
        n = t.keys(0, 1);
      for (const i of n) {
        const r = $3e.fromKey(i);
        if (r) {
          let s = e.get(r.id.toLowerCase());
          s || e.set(r.id.toLowerCase(), s = []), s.push(r.version);
        }
      }
      return e;
    }
    onDidChangeStorageValue(t) {
      if (this.extensionsWithKeysForSync.has(t.key.toLowerCase())) {
        this._onDidChangeExtensionStorageToSync.fire();
        return;
      }
      const e = $3e.fromKey(t.key);
      if (e) {
        if (this.storageService.get(t.key, 0) === void 0) this.extensionsWithKeysForSync.delete(e.id.toLowerCase());else {
          let n = this.extensionsWithKeysForSync.get(e.id.toLowerCase());
          n || this.extensionsWithKeysForSync.set(e.id.toLowerCase(), n = []), n.push(e.version), this._onDidChangeExtensionStorageToSync.fire();
        }
        return;
      }
    }
    getExtensionId(t) {
      if (Zo(t)) return t;
      const e = t.manifest ? t.manifest.publisher : t.publisher,
        n = t.manifest ? t.manifest.name : t.name;
      return CEt(e, n);
    }
    getExtensionState(t, e) {
      const n = this.getExtensionId(t),
        i = this.getExtensionStateRaw(t, e);
      if (i) try {
        return JSON.parse(i);
      } catch (r) {
        this.logService.error(`[mainThreadStorage] unexpected error parsing storage contents (extensionId: ${n}, global: ${e}): ${r}`);
      }
    }
    getExtensionStateRaw(t, e) {
      const n = this.getExtensionId(t),
        i = this.storageService.get(n, e ? 0 : 1);
      return i && i?.length > $3e.LARGE_STATE_WARNING_THRESHOLD && this.logService.warn(`[mainThreadStorage] large extension state detected (extensionId: ${n}, global: ${e}): ${i.length / 1024}kb. Consider to use 'storageUri' or 'globalStorageUri' to store this data on disk instead.`), i;
    }
    setExtensionState(t, e, n) {
      const i = this.getExtensionId(t);
      e === void 0 ? this.storageService.remove(i, n ? 0 : 1) : this.storageService.store(i, JSON.stringify(e), n ? 0 : 1, 1);
    }
    setKeysForSync(t, e) {
      this.storageService.store($3e.toKey(t), JSON.stringify(e), 0, 1);
    }
    getKeysForSync(t) {
      const e = this.productService.extensionSyncedKeys?.[t.id.toLowerCase()],
        n = this.storageService.get($3e.toKey(t), 0),
        i = n ? JSON.parse(n) : void 0;
      return i && e ? Tk([...i, ...e]) : i || e;
    }
    addToMigrationList(t, e) {
      if (t !== e) {
        const n = this.migrationList.filter(i => !i.includes(t) && !i.includes(e));
        n.push([t, e]), this.migrationList = n;
      }
    }
    getSourceExtensionToMigrate(t) {
      const e = this.migrationList.find(([, n]) => t === n);
      return e ? e[0] : void 0;
    }
    get migrationList() {
      const t = this.storageService.get("extensionStorage.migrationList", -1, "[]");
      try {
        const e = JSON.parse(t);
        if (Array.isArray(e)) return e;
      } catch {}
      return [];
    }
    set migrationList(t) {
      t.length ? this.storageService.store("extensionStorage.migrationList", JSON.stringify(t), -1, 1) : this.storageService.remove("extensionStorage.migrationList", -1);
    }
  };
$3e.LARGE_STATE_WARNING_THRESHOLD = 512 * 1024, $3e = Ae([F(0, yi), F(1, _c), F(2, Ni)], $3e), E(), bi(), hb(), fs(), Xi(), er(), zp(), s2(), wr();
async function kwE(t, e, n, i) {
  return i.invokeFunction(async r => {
    const s = r.get(oy),
      o = r.get(dP),
      a = r.get(NVs),
      l = r.get(yi),
      c = r.get(rh),
      u = r.get(Vr),
      d = r.get(kr),
      h = r.get(Ni),
      p = `extensionStorage.migrate.${t}-${e}`,
      f = t.toLowerCase() === e.toLowerCase() ? `extension.storage.migrateFromLowerCaseKey.${t.toLowerCase()}` : void 0;
    if (t === e) return;
    const g = (b, y) => y ? c.extUri.joinPath(o.defaultProfile.globalStorageHome, b.toLowerCase()) : c.extUri.joinPath(s.workspaceStorageHome, d.getWorkspace().id, b),
      _ = n ? 0 : 1;
    if (!l.getBoolean(p, _, !1) && !(f && l.getBoolean(f, _, !1))) {
      h.info(`Migrating ${n ? "global" : "workspace"} extension storage from ${t} to ${e}...`);
      const b = a.getExtensionState(t, n);
      b && (a.setExtensionState(e, b, n), a.setExtensionState(t, void 0, n));
      const y = g(t, n),
        S = g(e, n);
      if (!c.extUri.isEqual(y, S)) try {
        await u.move(y, S, !0);
      } catch (k) {
        k.code !== sk.FileNotFound && h.info(`Error while migrating ${n ? "global" : "workspace"} file storage from '${t}' to '${e}'`, sg(k));
      }
      h.info(`Migrated ${n ? "global" : "workspace"} extension storage from ${t} to ${e}`), l.store(p, !0, _, 1);
    }
  });
}
kt(), Xi();
var Fvb = class {
  constructor(t, e, n, i, r) {
    this._extensionStorageService = e, this._storageService = n, this._instantiationService = i, this._logService = r, this._storageListener = new Pt(), this._sharedStorageKeysToWatch = new Map(), this._proxy = t.getProxy(kb.ExtHostStorage), this._storageListener.add(this._storageService.onDidChangeValue(0, void 0, this._storageListener)(s => {
      if (this._sharedStorageKeysToWatch.has(s.key)) {
        const o = this._extensionStorageService.getExtensionStateRaw(s.key, !0);
        typeof o == "string" && this._proxy.$acceptValue(!0, s.key, o);
      }
    }));
  }
  dispose() {
    this._storageListener.dispose();
  }
  async $initializeExtensionStorage(t, e) {
    return await this.checkAndMigrateExtensionStorage(e, t), t && this._sharedStorageKeysToWatch.set(e, !0), this._extensionStorageService.getExtensionStateRaw(e, t);
  }
  async $setValue(t, e, n) {
    this._extensionStorageService.setExtensionState(e, n, t);
  }
  $registerExtensionStorageKeysToSync(t, e) {
    this._extensionStorageService.setKeysForSync(t, e);
  }
  async checkAndMigrateExtensionStorage(t, e) {
    try {
      let n = this._extensionStorageService.getSourceExtensionToMigrate(t);
      !n && ih && t !== t.toLowerCase() && (n = t.toLowerCase()), n && (ih && n !== n.toLowerCase() && this._extensionStorageService.getExtensionState(n.toLowerCase(), e) && !this._extensionStorageService.getExtensionState(n, e) && (n = n.toLowerCase()), await kwE(n, t, e, this._instantiationService));
    } catch (n) {
      this._logService.error(n);
    }
  }
};
Fvb = Ae([Uv(hg.MainThreadStorage), F(1, NVs), F(2, yi), F(3, _n), F(4, Ni)], Fvb), E(), Ve(), ur(), hb(), au(), zv(), wV();
var Bvb = class extends at {
  constructor(t, e, n, i, r) {
    super(), this._telemetryService = e, this._configurationService = n, this._environmentService = i, this._productService = r, this._proxy = t.getProxy(kb.ExtHostTelemetry), pKt(this._productService, this._environmentService) && this._register(this._configurationService.onDidChangeConfiguration(s => {
      (s.affectsConfiguration(K1t) || s.affectsConfiguration(Bci)) && this._proxy.$onDidChangeTelemetryLevel(this.telemetryLevel);
    })), this._proxy.$initializeTelemetryLevel(this.telemetryLevel, pKt(this._productService, this._environmentService), this._productService.enabledTelemetryLevels);
  }
  get telemetryLevel() {
    return pKt(this._productService, this._environmentService) ? this._telemetryService.telemetryLevel : 0;
  }
  $publicLog(t, e = Object.create(null)) {}
  $publicLog2(t, e) {
    this.$publicLog(t, e);
  }
};
Bvb = Ae([Uv(hg.MainThreadTelemetry), F(1, Ov), F(2, fi), F(3, oy), F(4, _c)], Bvb), E(), Ve(), Sn(), kt(), Xi(), UC(), E(), Xn();
var wwE = class {
  constructor(t) {
    this._callback = t, this._terminalBufferMap = new Map();
  }
  dispose() {
    for (const t of this._terminalBufferMap.values()) t.dispose();
  }
  startBuffering(t, e, n = 5) {
    const i = e(r => {
      const s = typeof r == "string" ? r : r.data;
      let o = this._terminalBufferMap.get(t);
      if (o) {
        o.data.push(s);
        return;
      }
      const a = $l(() => this.flushBuffer(t), n);
      o = {
        data: [s],
        timeout: a,
        dispose: () => {
          a.dispose(), this.flushBuffer(t), i.dispose();
        }
      }, this._terminalBufferMap.set(t, o);
    });
    return i;
  }
  stopBuffering(t) {
    this._terminalBufferMap.get(t)?.dispose();
  }
  flushBuffer(t) {
    const e = this._terminalBufferMap.get(t);
    e && (this._terminalBufferMap.delete(t), e.timeout.dispose(), this._callback(t, e.data.join("")));
  }
};
xv(), E(), qt(), Ve(), xv();
var LVs = class extends at {
  constructor(t, e, n, i) {
    super(), this.instanceId = t, this._cols = e, this._rows = n, this._terminalService = i, this.id = 0, this.shouldPersist = !1, this._onProcessData = this._register(new Ze()), this.onProcessData = this._onProcessData.event, this._onProcessReady = this._register(new Ze()), this._onStart = this._register(new Ze()), this.onStart = this._onStart.event, this._onInput = this._register(new Ze()), this.onInput = this._onInput.event, this._onBinary = this._register(new Ze()), this.onBinary = this._onBinary.event, this._onResize = this._register(new Ze()), this.onResize = this._onResize.event, this._onAcknowledgeDataEvent = this._register(new Ze()), this.onAcknowledgeDataEvent = this._onAcknowledgeDataEvent.event, this._onShutdown = this._register(new Ze()), this.onShutdown = this._onShutdown.event, this._onRequestInitialCwd = this._register(new Ze()), this.onRequestInitialCwd = this._onRequestInitialCwd.event, this._onRequestCwd = this._register(new Ze()), this.onRequestCwd = this._onRequestCwd.event, this._onDidChangeProperty = this._register(new Ze()), this.onDidChangeProperty = this._onDidChangeProperty.event, this._onProcessExit = this._register(new Ze()), this.onProcessExit = this._onProcessExit.event, this._pendingInitialCwdRequests = [], this._pendingCwdRequests = [];
  }
  get onProcessReady() {
    return this._onProcessReady.event;
  }
  emitData(t) {
    this._onProcessData.fire(t);
  }
  emitTitle(t) {
    this._onDidChangeProperty.fire({
      type: "title",
      value: t
    });
  }
  emitReady(t, e) {
    this._onProcessReady.fire({
      pid: t,
      cwd: e,
      windowsPty: void 0
    });
  }
  emitProcessProperty({
    type: t,
    value: e
  }) {
    switch (t) {
      case "cwd":
        this.emitCwd(e);
        break;
      case "initialCwd":
        this.emitInitialCwd(e);
        break;
      case "title":
        this.emitTitle(e);
        break;
      case "overrideDimensions":
        this.emitOverrideDimensions(e);
        break;
      case "resolvedShellLaunchConfig":
        this.emitResolvedShellLaunchConfig(e);
        break;
    }
  }
  emitExit(t) {
    this._onProcessExit.fire(t), this.dispose();
  }
  emitOverrideDimensions(t) {
    this._onDidChangeProperty.fire({
      type: "overrideDimensions",
      value: t
    });
  }
  emitResolvedShellLaunchConfig(t) {
    this._onDidChangeProperty.fire({
      type: "resolvedShellLaunchConfig",
      value: t
    });
  }
  emitInitialCwd(t) {
    for (; this._pendingInitialCwdRequests.length > 0;) this._pendingInitialCwdRequests.pop()(t);
  }
  emitCwd(t) {
    for (; this._pendingCwdRequests.length > 0;) this._pendingCwdRequests.pop()(t);
  }
  async start() {
    return this._terminalService.requestStartExtensionTerminal(this, this._cols, this._rows);
  }
  shutdown(t) {
    this._onShutdown.fire(t);
  }
  input(t) {
    this._onInput.fire(t);
  }
  sendSignal(t) {}
  resize(t, e) {
    this._onResize.fire({
      cols: t,
      rows: e
    });
  }
  clearBuffer() {}
  acknowledgeDataEvent(t) {
    this._onAcknowledgeDataEvent.fire(t);
  }
  async setUnicodeVersion(t) {}
  async processBinary(t) {
    this._onBinary.fire(t);
  }
  getInitialCwd() {
    return new Promise(t => {
      this._onRequestInitialCwd.fire(), this._pendingInitialCwdRequests.push(t);
    });
  }
  getCwd() {
    return new Promise(t => {
      this._onRequestCwd.fire(), this._pendingCwdRequests.push(t);
    });
  }
  async refreshProperty(t) {}
  async updateProperty(t, e) {}
};
LVs = Ae([F(3, uy)], LVs), ADi(), EDi(), wR(), If(), Ri(), Xn(), E(), kt();
var q7c = Qn("terminalLinkProviderService");
E(), kt();
var z7c = Qn("terminalQuickFixService"),
  qU = (t => (t[t.TerminalCommand = 0] = "TerminalCommand", t[t.Opener = 1] = "Opener", t[t.Port = 2] = "Port", t[t.VscodeCommand = 3] = "VscodeCommand", t))(qU || {});
E(), Ve(), Gl(), Sn(), ur(), fs(), kt(), E(), Gl(), Ri(), E(), hF();
var CwE = class {
    constructor(t) {
      this.completion = t, this.score = ene.Default, this.isInvalid = !1, this.textLabel = typeof t.label == "string" ? t.label : t.label?.label, this.labelLow = this.textLabel.toLowerCase();
    }
  },
  xg = (t => (t[t.File = 0] = "File", t[t.Folder = 1] = "Folder", t[t.Method = 2] = "Method", t[t.Alias = 3] = "Alias", t[t.Argument = 4] = "Argument", t[t.Option = 5] = "Option", t[t.OptionValue = 6] = "OptionValue", t[t.Flag = 7] = "Flag", t[t.InlineSuggestion = 100] = "InlineSuggestion", t[t.InlineSuggestionAlwaysOnTop = 101] = "InlineSuggestionAlwaysOnTop", t))(xg || {}),
  V7c = class extends CwE {
    constructor(t) {
      if (super(t), this.completion = t, this.underscorePenalty = 0, this.fileExtLow = "", this.labelLowExcludeFileExt = this.labelLow, this.labelLowNormalizedPath = this.labelLow, Uvb(t)) {
        La && (this.labelLow = this.labelLow.replaceAll("/", "\\"));
        const e = this.labelLow.lastIndexOf(".");
        e > 0 && (this.labelLowExcludeFileExt = this.labelLow.substring(0, e), this.fileExtLow = this.labelLow.substring(e + 1));
      }
      (Uvb(t) || t.kind === 1) && (La && (this.labelLowNormalizedPath = this.labelLow.replaceAll("\\", "/")), t.kind === 1 && (this.labelLowNormalizedPath = this.labelLowNormalizedPath.replace(/\/$/, "")), this.underscorePenalty = Yu(this.labelLowNormalizedPath).startsWith("_") ? 1 : 0);
    }
  };
function Uvb(t) {
  return !!(t.kind === 0 || t.isFileOverride);
}
mY(), Xn();