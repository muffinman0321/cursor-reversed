var y6b = class extends Ee {
    constructor(e, t, n) {
      super(), this.modelService = t, this.languageService = n, this._register(e.registerTextModelContentProvider(ft.vscodeSourceControl, this));
    }
    async provideTextContent(e) {
      const t = this.modelService.getModel(e);
      return t || this.modelService.createModel("", this.languageService.createById("scminput"), e);
    }
  },
  S6b = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.sourceControlHandle = e, this.handle = t, this.provider = n, this.features = i, this.label = r, this.id = s, this.multiDiffEditorEnableViewChanges = o, this._uriIdentService = a, this.resources = [], this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._onDidChangeResources = new be(), this.onDidChangeResources = this._onDidChangeResources.event;
    }
    get resourceTree() {
      if (!this._resourceTree) {
        const e = this.provider.rootUri ?? Ae.file("/");
        this._resourceTree = new $z(this, e, this._uriIdentService.extUri);
        for (const t of this.resources) this._resourceTree.add(t.sourceUri, t);
      }
      return this._resourceTree;
    }
    get hideWhenEmpty() {
      return !!this.features.hideWhenEmpty;
    }
    get contextValue() {
      return this.features.contextValue;
    }
    toJSON() {
      return {
        $mid: G0.ScmResourceGroup,
        sourceControlHandle: this.sourceControlHandle,
        groupHandle: this.handle
      };
    }
    splice(e, t, n) {
      this.resources.splice(e, t, ...n), this._resourceTree = void 0, this._onDidChangeResources.fire();
    }
    $updateGroup(e) {
      this.features = {
        ...this.features,
        ...e
      }, this._onDidChange.fire();
    }
    $updateGroupLabel(e) {
      this.label = e, this._onDidChange.fire();
    }
  },
  k6b = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      this.proxy = e, this.sourceControlHandle = t, this.groupHandle = n, this.handle = i, this.sourceUri = r, this.resourceGroup = s, this.decorations = o, this.contextValue = a, this.command = c, this.multiDiffEditorOriginalUri = l, this.multiDiffEditorModifiedUri = u;
    }
    open(e) {
      return this.proxy.$executeResourceCommand(this.sourceControlHandle, this.groupHandle, this.handle, e);
    }
    toJSON() {
      return {
        $mid: G0.ScmResource,
        sourceControlHandle: this.sourceControlHandle,
        groupHandle: this.groupHandle,
        handle: this.handle
      };
    }
  },
  w6b = class {
    constructor(e, t) {
      this.proxy = e, this.handle = t, this._historyItemRef = cYe({
        owner: this,
        equalsFn: h9e
      }, void 0), this._historyItemRemoteRef = cYe({
        owner: this,
        equalsFn: h9e
      }, void 0), this._historyItemBaseRef = cYe({
        owner: this,
        equalsFn: h9e
      }, void 0), this._historyItemRefChanges = Qo(this, {
        silent: !1
      });
    }
    get historyItemRef() {
      return this._historyItemRef;
    }
    get historyItemRemoteRef() {
      return this._historyItemRemoteRef;
    }
    get historyItemBaseRef() {
      return this._historyItemBaseRef;
    }
    get historyItemRefChanges() {
      return this._historyItemRefChanges;
    }
    async resolveHistoryItemRefsCommonAncestor(e) {
      return this.proxy.$resolveHistoryItemRefsCommonAncestor(this.handle, e, ur.None);
    }
    async provideHistoryItemRefs(e) {
      return (await this.proxy.$provideHistoryItemRefs(this.handle, e, ur.None))?.map(n => ({
        ...n,
        icon: __r(n.icon)
      }));
    }
    async provideHistoryItems(e) {
      return (await this.proxy.$provideHistoryItems(this.handle, e, ur.None))?.map(n => b6b(n));
    }
    async provideHistoryItemChanges(e, t) {
      return (await this.proxy.$provideHistoryItemChanges(this.handle, e, t, ur.None))?.map(i => ({
        uri: Ae.revive(i.uri),
        originalUri: i.originalUri && Ae.revive(i.originalUri),
        modifiedUri: i.modifiedUri && Ae.revive(i.modifiedUri)
      }));
    }
    $onDidChangeCurrentHistoryItemRefs(e, t, n) {
      Gh(i => {
        this._historyItemRef.set(TQo(e, wQo), i), this._historyItemRemoteRef.set(TQo(t, u6b), i), this._historyItemBaseRef.set(TQo(n, d6b), i);
      });
    }
    $onDidChangeHistoryItemRefs(e) {
      this._historyItemRefChanges.set({
        silent: e.silent
      }, void 0);
    }
  },
  _5p = class jQm extends Ee {
    constructor(t, n, i, r, s, o, a, c, l) {
      if (super(), this.proxy = t, this._handle = n, this._providerId = i, this._label = r, this._rootUri = s, this._inputBoxTextModel = o, this._quickDiffService = a, this._uriIdentService = c, this._workspaceContextService = l, this._id = `scm${jQm.ID_HANDLE++}`, this.groups = [], this._onDidChangeResourceGroups = this._register(new be()), this.onDidChangeResourceGroups = this._onDidChangeResourceGroups.event, this._onDidChangeResources = this._register(new be()), this.onDidChangeResources = this._onDidChangeResources.event, this._onDidChangeHistoryProvider = this._register(new be()), this.onDidChangeHistoryProvider = this._onDidChangeHistoryProvider.event, this._groupsByHandle = Object.create(null), this.features = {}, this._count = Qo(this, void 0), this._statusBarCommands = Qo(this, void 0), this._onDidChangeRemotes = this._register(new be()), this.onDidChangeRemotes = this._onDidChangeRemotes.event, this._commitTemplate = Qo(this, ""), this._actionButton = Qo(this, void 0), this._quickDiff = this._register(new on()), this.isSCM = !0, this.visible = !0, this._historyProvider = Qo(this, void 0), s) {
        const u = this._workspaceContextService.getWorkspaceFolder(s);
        u?.uri.toString() === s.toString() ? this._name = u.name : s.path !== "/" && (this._name = _o(s));
      }
    }
    get id() {
      return this._id;
    }
    get handle() {
      return this._handle;
    }
    get label() {
      return this._label;
    }
    get rootUri() {
      return this._rootUri;
    }
    get inputBoxTextModel() {
      return this._inputBoxTextModel;
    }
    get contextValue() {
      return this._providerId;
    }
    get acceptInputCommand() {
      return this.features.acceptInputCommand;
    }
    get remotes() {
      return this.features.remotes;
    }
    get count() {
      return this._count;
    }
    get statusBarCommands() {
      return this._statusBarCommands;
    }
    get name() {
      return this._name ?? this._label;
    }
    get commitTemplate() {
      return this._commitTemplate;
    }
    get actionButton() {
      return this._actionButton;
    }
    get historyProvider() {
      return this._historyProvider;
    }
    $updateSourceControl(t) {
      if (this.features = {
        ...this.features,
        ...t
      }, typeof t.commitTemplate < "u" && this._commitTemplate.set(t.commitTemplate, void 0), typeof t.actionButton < "u" && this._actionButton.set(t.actionButton ?? void 0, void 0), typeof t.count < "u" && this._count.set(t.count, void 0), typeof t.statusBarCommands < "u" && this._statusBarCommands.set(t.statusBarCommands, void 0), t.hasQuickDiffProvider && !this._quickDiff.value ? this._quickDiff.value = this._quickDiffService.addQuickDiffProvider({
        label: t.quickDiffLabel ?? this.label,
        rootUri: this.rootUri,
        isSCM: this.isSCM,
        visible: this.visible,
        getOriginalResource: n => this.getOriginalResource(n)
      }) : t.hasQuickDiffProvider === !1 && this._quickDiff.value && this._quickDiff.clear(), typeof t.remotes < "u" && this._onDidChangeRemotes.fire(this.remotes), t.hasHistoryProvider && !this.historyProvider.get()) {
        const n = new w6b(this.proxy, this.handle);
        this._historyProvider.set(n, void 0);
      } else t.hasHistoryProvider === !1 && this.historyProvider.get() && this._historyProvider.set(void 0, void 0);
    }
    $registerGroups(t) {
      const n = t.map(([i, r, s, o, a]) => {
        const c = new S6b(this.handle, i, this, o, s, r, a, this._uriIdentService);
        return this._groupsByHandle[i] = c, c;
      });
      this.groups.splice(this.groups.length, 0, ...n), this._onDidChangeResourceGroups.fire();
    }
    $updateGroup(t, n) {
      const i = this._groupsByHandle[t];
      i && i.$updateGroup(n);
    }
    $updateGroupLabel(t, n) {
      const i = this._groupsByHandle[t];
      i && i.$updateGroupLabel(n);
    }
    $spliceGroupResourceStates(t) {
      for (const [n, i] of t) {
        const r = this._groupsByHandle[n];
        if (!r) {
          console.warn(`SCM group ${n} not found in provider ${this.label}`);
          continue;
        }
        i.reverse();
        for (const [s, o, a] of i) {
          const c = a.map(l => {
            const [u, h, p, g, f, v, b, y, w, E] = l,
              [x, A] = p,
              M = Ft.isThemeIcon(x) ? x : Ae.revive(x),
              D = (Ft.isThemeIcon(A) ? A : Ae.revive(A)) || M,
              L = {
                icon: M,
                iconDark: D,
                tooltip: g,
                strikeThrough: f,
                faded: v
              };
            return new k6b(this.proxy, this.handle, n, u, Ae.revive(h), r, L, b || void 0, y, Ae.revive(w), Ae.revive(E));
          });
          r.splice(s, o, c);
        }
      }
      this._onDidChangeResources.fire();
    }
    $unregisterGroup(t) {
      const n = this._groupsByHandle[t];
      n && (delete this._groupsByHandle[t], this.groups.splice(this.groups.indexOf(n), 1), this._onDidChangeResourceGroups.fire());
    }
    async getOriginalResource(t) {
      if (!this.features.hasQuickDiffProvider) return null;
      const n = await this.proxy.$provideOriginalResource(this.handle, t, ur.None);
      return n && Ae.revive(n);
    }
    $onDidChangeHistoryProviderCurrentHistoryItemRefs(t, n, i) {
      this.historyProvider.get() && this._historyProvider.get()?.$onDidChangeCurrentHistoryItemRefs(t, n, i);
    }
    $onDidChangeHistoryProviderHistoryItemRefs(t) {
      this.historyProvider.get() && this._historyProvider.get()?.$onDidChangeHistoryItemRefs(t);
    }
    toJSON() {
      return {
        $mid: G0.ScmProvider,
        handle: this.handle
      };
    }
  };
_5p.ID_HANDLE = 0;
var C6b = _5p,
  b5p = class {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      this.scmService = t, this.scmViewService = n, this.languageService = i, this.modelService = r, this.textModelService = s, this.quickDiffService = o, this.gitContextService = a, this._uriIdentService = c, this.workspaceContextService = l, this._repositories = new Map(), this._repositoryBarriers = new Map(), this._repositoryDisposables = new Map(), this._disposables = new We(), this._proxy = e.getProxy(og.ExtHostSCM), this._disposables.add(new y6b(this.textModelService, this.modelService, this.languageService));
    }
    dispose() {
      Oo(this._repositories.values()), this._repositories.clear(), Oo(this._repositoryDisposables.values()), this._repositoryDisposables.clear(), this._disposables.dispose();
    }
    async $registerSourceControl(e, t, n, i, r) {
      this._repositoryBarriers.set(e, new L3());
      const s = await this.textModelService.createModelReference(Ae.revive(r)),
        o = new C6b(this._proxy, e, t, n, i ? Ae.revive(i) : void 0, s.object.textEditorModel, this.quickDiffService, this._uriIdentService, this.workspaceContextService),
        a = this.scmService.registerSCMProvider(o);
      this._repositories.set(e, a);
      const c = T_(s, It.filter(this.scmViewService.onDidFocusRepository, l => l === a)(l => this._proxy.$setSelectedSourceControl(e)), a.input.onDidChange(({
        value: l
      }) => this._proxy.$onInputBoxValueChange(e, l)));
      this._repositoryDisposables.set(e, c), this.scmViewService.focusedRepository === a && setTimeout(() => this._proxy.$setSelectedSourceControl(e), 0), a.input.value && setTimeout(() => this._proxy.$onInputBoxValueChange(e, a.input.value), 0), this._repositoryBarriers.get(e)?.open();
    }
    $registerGitContextProvider() {
      this.gitContextService.registerGitContextProvider({
        getGitRoot: this._proxy.$getGitRoot.bind(this._proxy),
        getCommits: this._proxy.$searchAllCommits.bind(this._proxy),
        getFullCommit: (e, t) => this._proxy.$getFullCommit(e, t),
        getCommitMetadataOnly: (e, t) => this._proxy.$getCommitMetadataOnly(e, t),
        getSingleFileDiff: (e, t, n) => this._proxy.$getSingleFileDiff(e, t, n),
        getFullPullRequest: this._proxy.$getFullPR.bind(this._proxy),
        getPullRequests: this._proxy.$searchPRs.bind(this._proxy),
        getBranchPullRequests: this._proxy.$getBranchPullRequests.bind(this._proxy),
        getIssues: this._proxy.$getIssues.bind(this._proxy),
        getFullIssue: this._proxy.$getFullIssue.bind(this._proxy),
        getDiffRaw: this._proxy.$getDiffRaw.bind(this._proxy),
        getCurrentDiff: e => this._proxy.$getCurrentDiff(e?.cwd),
        getBranchDiff: this._proxy.$getDiffToMain.bind(this._proxy),
        getLastCommit: this._proxy.$getLastCommit.bind(this._proxy),
        getLastCommits: (e, t, n, i) => this._proxy.$getLastCommits(e, t, n, i),
        getGitLineBlame: this._proxy.$getGitLineBlame.bind(this._proxy),
        getSubmodules: this._proxy.$getSubmodules.bind(this._proxy),
        getDiff: async e => {
          const t = new rDe(e).toJsonString(),
            n = await this._proxy.$getDiff(t);
          if (n) return Hue.fromJsonString(n);
        },
        checkoutAndPull: this._proxy.$checkoutAndPull.bind(this._proxy),
        checkoutAndFastForward: this._proxy.$checkoutAndFastForward.bind(this._proxy),
        getGitFileBlame: this._proxy.$getGitFileBlame.bind(this._proxy),
        getGitFileLineBlame: this._proxy.$getGitFileLineBlame.bind(this._proxy),
        getGitUpstreamURL: this._proxy.$getGitUpstreamURL.bind(this._proxy),
        getFilenamesInCommit: this._proxy.$getFilenamesInCommit.bind(this._proxy),
        getFilesChangedSinceCommit: (e, t, n) => this._proxy.$getFilesChangedSinceCommit(e, t, n),
        getCommitRawByCommitHash: this._proxy.$getCommitRawByCommitHash.bind(this._proxy),
        getFileContentAtRef: this._proxy.$getFileContentAtRef.bind(this._proxy),
        resolveGitRevision: this._proxy.$resolveGitRevision.bind(this._proxy),
        createWorktree: (e, t) => this._proxy.$createWorktree(e, t),
        createWorktreeWithBranch: this._proxy.$createWorktreeWithBranch.bind(this._proxy),
        generateUniqueWorktreePath: this._proxy.$generateUniqueWorktreePath.bind(this._proxy),
        stageAllChanges: this._proxy.$stageAllChanges.bind(this._proxy),
        commitChanges: this._proxy.$commitChanges.bind(this._proxy),
        pushBranch: this._proxy.$pushBranch.bind(this._proxy),
        removeWorktree: this._proxy.$removeWorktree.bind(this._proxy),
        getCurrentBranch: e => this._proxy.$getCurrentBranch(e),
        hasUnpushedCommits: this._proxy.$hasUnpushedCommits.bind(this._proxy),
        getDefaultBranch: this._proxy.$getDefaultBranch.bind(this._proxy),
        getAllBranchNames: this._proxy.$getAllBranchNames.bind(this._proxy),
        getRemoteNames: this._proxy.$getRemoteNames.bind(this._proxy),
        createAndCheckoutBranch: this._proxy.$createAndCheckoutBranch.bind(this._proxy),
        getClosestRemoteRef: this._proxy.$getClosestRemoteRef.bind(this._proxy),
        getBranchDivergenceStatus: this._proxy.$getBranchDivergenceStatus.bind(this._proxy),
        getGitUser: e => this._proxy.$getGitUser(e),
        getUserCommits: (e, t) => this._proxy.$getUserCommits(e, t),
        getEarlyCommitHash: this._proxy.$getEarlyCommitHash.bind(this._proxy),
        revertFile: this._proxy.$revertFile.bind(this._proxy),
        getMergeBase: this._proxy.$getMergeBase.bind(this._proxy),
        getUntrackedFiles: e => this._proxy.$getUntrackedFiles(e),
        getGitStatusRaw: this._proxy.$getGitStatusRaw.bind(this._proxy),
        areFilesCheckedInToRemote: this._proxy.$areFilesCheckedInToRemote.bind(this._proxy),
        gitFetch: this._proxy.$gitFetch.bind(this._proxy),
        getCommitDetails: this._proxy.$getCommitDetails.bind(this._proxy),
        generateAndApplyPatch: this._proxy.$generateAndApplyPatch.bind(this._proxy),
        executeGitCommand: this._proxy.$executeGitCommand.bind(this._proxy),
        createTempIndexFile: this._proxy.$createTempIndexFile.bind(this._proxy),
        deleteTempIndexFile: this._proxy.$deleteTempIndexFile.bind(this._proxy),
        getGitTelemetryAttributes: e => this._proxy.$getGitTelemetryAttributes(e),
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
    $gitStatusWasRun(e) {
      this.gitContextService._onDidRunGitStatus.fire(e);
    }
    $gitPushWasRun(e) {
      this.gitContextService._onDidGitPush.fire(e);
    }
    $gitCommitWasRun(e) {
      this.gitContextService._onDidGitCommit.fire(e);
    }
    $gitHeadChanged(e) {
      this.gitContextService._onDidGitHeadChange.fire(e);
    }
    async $updateSourceControl(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      if (!n) return;
      n.provider.$updateSourceControl(t);
    }
    async $unregisterSourceControl(e) {
      await this._repositoryBarriers.get(e)?.wait();
      const t = this._repositories.get(e);
      t && (this._repositoryDisposables.get(e).dispose(), this._repositoryDisposables.delete(e), t.dispose(), this._repositories.delete(e));
    }
    async $registerGroups(e, t, n) {
      await this._repositoryBarriers.get(e)?.wait();
      const i = this._repositories.get(e);
      if (!i) return;
      const r = i.provider;
      r.$registerGroups(t), r.$spliceGroupResourceStates(n);
    }
    async $updateGroup(e, t, n) {
      await this._repositoryBarriers.get(e)?.wait();
      const i = this._repositories.get(e);
      if (!i) return;
      i.provider.$updateGroup(t, n);
    }
    async $updateGroupLabel(e, t, n) {
      await this._repositoryBarriers.get(e)?.wait();
      const i = this._repositories.get(e);
      if (!i) return;
      i.provider.$updateGroupLabel(t, n);
    }
    async $spliceResourceStates(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      if (!n) return;
      n.provider.$spliceGroupResourceStates(t);
    }
    async $unregisterGroup(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      if (!n) return;
      n.provider.$unregisterGroup(t);
    }
    async $setInputBoxValue(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      n && n.input.setValue(t, !1);
    }
    async $setInputBoxPlaceholder(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      n && (n.input.placeholder = t);
    }
    async $setInputBoxEnablement(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      n && (n.input.enabled = t);
    }
    async $setInputBoxVisibility(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      n && (n.input.visible = t);
    }
    async $showValidationMessage(e, t, n) {
      await this._repositoryBarriers.get(e)?.wait();
      const i = this._repositories.get(e);
      i && i.input.showValidationMessage(t, n);
    }
    async $setValidationProviderIsEnabled(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      n && (t ? n.input.validateInput = async (i, r) => {
        const s = await this._proxy.$validateInput(e, i, r);
        return s && {
          message: s[0],
          type: s[1]
        };
      } : n.input.validateInput = async () => {});
    }
    async $onDidChangeHistoryProviderCurrentHistoryItemRefs(e, t, n, i) {
      await this._repositoryBarriers.get(e)?.wait();
      const r = this._repositories.get(e);
      if (!r) return;
      r.provider.$onDidChangeHistoryProviderCurrentHistoryItemRefs(t, n, i);
    }
    async $onDidChangeHistoryProviderHistoryItemRefs(e, t) {
      await this._repositoryBarriers.get(e)?.wait();
      const n = this._repositories.get(e);
      if (!n) return;
      n.provider.$onDidChangeHistoryProviderHistoryItemRefs(t);
    }
    async $getCommitDetails(e, t, n) {
      return this.gitContextService.getCommitDetails(e, t, n);
    }
  };
b5p = re([Wg(zp.MainThreadSCM), C(1, H0), C(2, O8), C(3, gc), C(4, yc), C(5, wc), C(6, gWn), C(7, Gk), C(8, xa), C(9, ei)], b5p), I(), Lr(), we(), Qt(), Sn(), wi(), pT(), f2(), Mp(), jr();
var y5p = !1;
function T6b() {
  y5p || (y5p = !0, xi.registerCommand({
    id: "_search.runRipgrepRaw",
    handler: async (e, t, n) => {
      const i = e.get(Wn),
        r = e.get(Jd),
        s = e.get(nr),
        a = !!(r.getConnection()?.remoteAuthority || s.remoteAuthority) ? "_search.runRipgrepRaw.remote" : "_search.runRipgrepRaw.local";
      return (await i.executeCommand(a, t, n)) ?? {
        byRoot: []
      };
    }
  }));
}
function E6b(e) {
  return e.extensionHostKind === 3 ? !0 : e.extensionHostKind === 1 && (e.extensionHostAffinity ?? 0) === 0;
}
var S5p = class {
  constructor(e, t, n) {
    if (this._searchService = t, this._searchProvider = new Map(), this._proxy = e.getProxy(og.ExtHostSearch), E6b(e) && this._proxy.$enableExtensionHostSearch(), e.extensionHostKind !== 2) {
      const i = e.extensionHostKind === 3 ? "_search.runRipgrepRaw.remote" : "_search.runRipgrepRaw.local";
      this._runRipgrepRawCommand = xi.registerCommand({
        id: i,
        handler: async (r, s, o) => this._proxy.$runRipgrepRaw(s, o)
      });
    }
    T6b();
  }
  dispose() {
    this._runRipgrepRawCommand?.dispose(), this._searchProvider.forEach(e => e.dispose()), this._searchProvider.clear();
  }
  $registerTextSearchProvider(e, t) {
    this._searchProvider.set(e, new w5p(this._searchService, 1, t, e, this._proxy));
  }
  $registerFileSearchProvider(e, t) {
    this._searchProvider.set(e, new w5p(this._searchService, 0, t, e, this._proxy));
  }
  $unregisterProvider(e) {
    Oo(this._searchProvider.get(e)), this._searchProvider.delete(e);
  }
  $handleFileMatch(e, t, n) {
    const i = this._searchProvider.get(e);
    if (!i) throw new Error("Got result for unknown provider");
    i.handleFindMatch(t, n);
  }
  $handleTextMatch(e, t, n) {
    const i = this._searchProvider.get(e);
    if (!i) throw new Error("Got result for unknown provider");
    i.handleFindMatch(t, n);
  }
  $handleTelemetry(e, t) {}
};
S5p = re([Wg(zp.MainThreadSearch), C(1, AZ), C(2, qt)], S5p);
var k5p = class VQm {
  constructor(t, n = ++VQm._idPool, i = new Map()) {
    this.progress = t, this.id = n, this.matches = i;
  }
  addMatch(t) {
    const n = this.matches.get(t.resource.toString());
    n ? n.results && t.results && n.results.push(...t.results) : this.matches.set(t.resource.toString(), t), this.progress?.(t);
  }
};
k5p._idPool = 0;
var I6b = k5p,
  w5p = class {
    constructor(e, t, n, i, r) {
      this._scheme = n, this._handle = i, this._proxy = r, this._registrations = new We(), this._searches = new Map(), this._registrations.add(e.registerSearchResultProvider(this._scheme, t, this));
    }
    dispose() {
      this._registrations.dispose();
    }
    fileSearch(e, t = ur.None) {
      return this.doSearch(e, void 0, t);
    }
    textSearch(e, t, n = ur.None) {
      return this.doSearch(e, t, n);
    }
    doSearch(e, t, n = ur.None) {
      if (!e.folderQueries.length) throw new Error("Empty folderQueries");
      const i = new I6b(t);
      this._searches.set(i.id, i);
      const r = this._provideSearchResults(e, i.id, n);
      return Promise.resolve(r).then(s => (this._searches.delete(i.id), {
        results: Array.from(i.matches.values()),
        stats: s.stats,
        limitHit: s.limitHit,
        messages: s.messages,
        failed: s.failed
      }), s => (this._searches.delete(i.id), Promise.reject(s)));
    }
    clearCache(e) {
      return Promise.resolve(this._proxy.$clearCache(e));
    }
    handleFindMatch(e, t) {
      const n = this._searches.get(e);
      n && t.forEach(i => {
        i.results ? n.addMatch(d$(i)) : n.addMatch({
          resource: Ae.revive(i)
        });
      });
    }
    _provideSearchResults(e, t, n) {
      switch (e.type) {
        case 1:
          return this._proxy.$provideFileSearchResults(this._handle, t, e, n);
        case 2:
          return this._proxy.$provideTextSearchResults(this._handle, t, e, n);
        default:
          throw new Error("Unknown query type");
      }
    }
  };
I(), we();
var C5p = class extends Ee {
  constructor(e, t) {
    super(), this.statusbarService = t, this._entryDisposables = this._register(new fo()), this._proxy = e.getProxy(og.ExtHostStatusBar);
    const n = [];
    for (const [r, s] of t.getEntries()) n.push(i(r, s));
    this._proxy.$acceptStaticEntries(n), this._register(t.onDidChange(r => {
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
  $setEntry(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    const g = o ? {
      markdown: v => this._proxy.$provideTooltip(e, v),
      markdownNotSupportedFallback: void 0
    } : s;
    this.statusbarService.setOrUpdateEntry(e, t, n, i, r, g, a, c, l, u, h, p) === 0 && this._entryDisposables.set(e, en(() => this.statusbarService.unsetEntry(e)));
  }
  $disposeEntry(e) {
    this._entryDisposables.deleteAndDispose(e), this.statusbarService.unsetEntry(e);
  }
};
C5p = re([Wg(zp.MainThreadStatusBar), C(1, $Xo)], C5p), I(), Vn(), we(), qn(), I(), nt(), Ct(), we(), Vn(), Xw(), Xa(), br(), Xn(), Ir();
var b_r = vn("IExtensionStorageService"),
  x6b = /^extensionKeys\/([^.]+\..+)@(\d+\.\d+\.\d+(-.*)?)$/,
  uSe = class extends Ee {
    constructor(e, t, n) {
      super(), this.storageService = e, this.productService = t, this.logService = n, this._onDidChangeExtensionStorageToSync = this._register(new be()), this.onDidChangeExtensionStorageToSync = this._onDidChangeExtensionStorageToSync.event, this.extensionsWithKeysForSync = uSe.readAllExtensionsWithKeysForSync(e), this._register(this.storageService.onDidChangeValue(0, void 0, this._store)(i => this.onDidChangeStorageValue(i)));
    }
    static toKey(e) {
      return `extensionKeys/${k9n(e.id)}@${e.version}`;
    }
    static fromKey(e) {
      const t = x6b.exec(e);
      if (t && t[1]) return {
        id: t[1],
        version: t[2]
      };
    }
    static async removeOutdatedExtensionVersions(e, t) {
      const n = await e.getInstalled(),
        i = [];
      for (const [r, s] of uSe.readAllExtensionsWithKeysForSync(t)) {
        const o = n.find(a => Ao(a.identifier, {
          id: r
        }))?.manifest.version;
        for (const a of s) o !== a && i.push(uSe.toKey({
          id: r,
          version: a
        }));
      }
      for (const r of i) t.remove(r, 0);
    }
    static readAllExtensionsWithKeysForSync(e) {
      const t = new Map(),
        n = e.keys(0, 1);
      for (const i of n) {
        const r = uSe.fromKey(i);
        if (r) {
          let s = t.get(r.id.toLowerCase());
          s || t.set(r.id.toLowerCase(), s = []), s.push(r.version);
        }
      }
      return t;
    }
    onDidChangeStorageValue(e) {
      if (this.extensionsWithKeysForSync.has(e.key.toLowerCase())) {
        this._onDidChangeExtensionStorageToSync.fire();
        return;
      }
      const t = uSe.fromKey(e.key);
      if (t) {
        if (this.storageService.get(e.key, 0) === void 0) this.extensionsWithKeysForSync.delete(t.id.toLowerCase());else {
          let n = this.extensionsWithKeysForSync.get(t.id.toLowerCase());
          n || this.extensionsWithKeysForSync.set(t.id.toLowerCase(), n = []), n.push(t.version), this._onDidChangeExtensionStorageToSync.fire();
        }
        return;
      }
    }
    getExtensionId(e) {
      if (ns(e)) return e;
      const t = e.manifest ? e.manifest.publisher : e.publisher,
        n = e.manifest ? e.manifest.name : e.name;
      return Joe(t, n);
    }
    getExtensionState(e, t) {
      const n = this.getExtensionId(e),
        i = this.getExtensionStateRaw(e, t);
      if (i) try {
        return JSON.parse(i);
      } catch (r) {
        this.logService.error(`[mainThreadStorage] unexpected error parsing storage contents (extensionId: ${n}, global: ${t}): ${r}`);
      }
    }
    getExtensionStateRaw(e, t) {
      const n = this.getExtensionId(e),
        i = this.storageService.get(n, t ? 0 : 1);
      return i && i?.length > uSe.LARGE_STATE_WARNING_THRESHOLD && this.logService.warn(`[mainThreadStorage] large extension state detected (extensionId: ${n}, global: ${t}): ${i.length / 1024}kb. Consider to use 'storageUri' or 'globalStorageUri' to store this data on disk instead.`), i;
    }
    setExtensionState(e, t, n) {
      const i = this.getExtensionId(e);
      t === void 0 ? this.storageService.remove(i, n ? 0 : 1) : this.storageService.store(i, JSON.stringify(t), n ? 0 : 1, 1);
    }
    setKeysForSync(e, t) {
      this.storageService.store(uSe.toKey(e), JSON.stringify(t), 0, 1);
    }
    getKeysForSync(e) {
      const t = this.productService.extensionSyncedKeys?.[e.id.toLowerCase()],
        n = this.storageService.get(uSe.toKey(e), 0),
        i = n ? JSON.parse(n) : void 0;
      return i && t ? eg([...i, ...t]) : i || t;
    }
    addToMigrationList(e, t) {
      if (e !== t) {
        const n = this.migrationList.filter(i => !i.includes(e) && !i.includes(t));
        n.push([e, t]), this.migrationList = n;
      }
    }
    getSourceExtensionToMigrate(e) {
      const t = this.migrationList.find(([, n]) => e === n);
      return t ? t[0] : void 0;
    }
    get migrationList() {
      const e = this.storageService.get("extensionStorage.migrationList", -1, "[]");
      try {
        const t = JSON.parse(e);
        if (Array.isArray(t)) return t;
      } catch {}
      return [];
    }
    set migrationList(e) {
      e.length ? this.storageService.store("extensionStorage.migrationList", JSON.stringify(e), -1, 1) : this.storageService.remove("extensionStorage.migrationList", -1);
    }
  };
uSe.LARGE_STATE_WARNING_THRESHOLD = 512 * 1024, uSe = re([C(0, _n), C(1, Ko), C(2, Gn)], uSe), I(), ii(), tf(), Wi(), Xn(), Vn(), ul(), SC(), di();
async function A6b(e, t, n, i) {
  return i.invokeFunction(async r => {
    const s = r.get(rv),
      o = r.get(zb),
      a = r.get(b_r),
      c = r.get(_n),
      l = r.get(xa),
      u = r.get(Mi),
      h = r.get(ei),
      p = r.get(Gn),
      g = `extensionStorage.migrate.${e}-${t}`,
      f = e.toLowerCase() === t.toLowerCase() ? `extension.storage.migrateFromLowerCaseKey.${e.toLowerCase()}` : void 0;
    if (e === t) return;
    const v = (y, w) => w ? l.extUri.joinPath(o.defaultProfile.globalStorageHome, y.toLowerCase()) : l.extUri.joinPath(s.workspaceStorageHome, h.getWorkspace().id, y),
      b = n ? 0 : 1;
    if (!c.getBoolean(g, b, !1) && !(f && c.getBoolean(f, b, !1))) {
      p.info(`Migrating ${n ? "global" : "workspace"} extension storage from ${e} to ${t}...`);
      const y = a.getExtensionState(e, n);
      y && (a.setExtensionState(t, y, n), a.setExtensionState(e, void 0, n));
      const w = v(e, n),
        E = v(t, n);
      if (!l.extUri.isEqual(w, E)) try {
        await u.move(w, E, !0);
      } catch (x) {
        x.code !== xb.FileNotFound && p.info(`Error while migrating ${n ? "global" : "workspace"} file storage from '${e}' to '${t}'`, Wm(x));
      }
      p.info(`Migrated ${n ? "global" : "workspace"} extension storage from ${e} to ${t}`), c.store(g, !0, b, 1);
    }
  });
}
nt(), Xn();
var T5p = class {
  constructor(e, t, n, i, r) {
    this._extensionStorageService = t, this._storageService = n, this._instantiationService = i, this._logService = r, this._storageListener = new We(), this._sharedStorageKeysToWatch = new Map(), this._proxy = e.getProxy(og.ExtHostStorage), this._storageListener.add(this._storageService.onDidChangeValue(0, void 0, this._storageListener)(s => {
      if (this._sharedStorageKeysToWatch.has(s.key)) {
        const o = this._extensionStorageService.getExtensionStateRaw(s.key, !0);
        typeof o == "string" && this._proxy.$acceptValue(!0, s.key, o);
      }
    }));
  }
  dispose() {
    this._storageListener.dispose();
  }
  async $initializeExtensionStorage(e, t) {
    return await this.checkAndMigrateExtensionStorage(t, e), e && this._sharedStorageKeysToWatch.set(t, !0), this._extensionStorageService.getExtensionStateRaw(t, e);
  }
  async $setValue(e, t, n) {
    this._extensionStorageService.setExtensionState(t, n, e);
  }
  $registerExtensionStorageKeysToSync(e, t) {
    this._extensionStorageService.setKeysForSync(e, t);
  }
  async checkAndMigrateExtensionStorage(e, t) {
    try {
      let n = this._extensionStorageService.getSourceExtensionToMigrate(e);
      !n && Fl && e !== e.toLowerCase() && (n = e.toLowerCase()), n && (Fl && n !== n.toLowerCase() && this._extensionStorageService.getExtensionState(n.toLowerCase(), t) && !this._extensionStorageService.getExtensionState(n, t) && (n = n.toLowerCase()), await A6b(n, e, t, this._instantiationService));
    } catch (n) {
      this._logService.error(n);
    }
  }
};
T5p = re([Wg(zp.MainThreadStorage), C(1, b_r), C(2, _n), C(3, wt), C(4, Gn)], T5p), I(), we(), Sn(), tf(), Xa(), ap(), _4();
var E5p = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._telemetryService = t, this._configurationService = n, this._environmentService = i, this._productService = r, this._proxy = e.getProxy(og.ExtHostTelemetry), E1t(this._productService, this._environmentService) && this._register(this._configurationService.onDidChangeConfiguration(s => {
      (s.affectsConfiguration(kXe) || s.affectsConfiguration(ZSn)) && this._proxy.$onDidChangeTelemetryLevel(this.telemetryLevel);
    })), this._proxy.$initializeTelemetryLevel(this.telemetryLevel, E1t(this._productService, this._environmentService), this._productService.enabledTelemetryLevels);
  }
  get telemetryLevel() {
    return E1t(this._productService, this._environmentService) ? this._telemetryService.telemetryLevel : 0;
  }
  $publicLog(e, t = Object.create(null)) {}
  $publicLog2(e, t) {
    this.$publicLog(e, t);
  }
};
E5p = re([Wg(zp.MainThreadTelemetry), C(1, jh), C(2, qt), C(3, rv), C(4, Ko)], E5p), I(), we(), Qt(), nt(), Xn(), Tw(), I(), gn();