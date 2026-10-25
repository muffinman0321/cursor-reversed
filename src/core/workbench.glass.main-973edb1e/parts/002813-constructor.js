constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
          super(), this._workspaceConnectionService = h, this._contextKeyService = p, this._uriIdentityService = f, this._configurationService = g, this._onDidChangeLoadingState = this._register(new Ze()), this.onDidChangeLoadingState = this._onDidChangeLoadingState.event, this._onDidInvalidateSubmodule = this._register(new Ze()), this.onDidInvalidateSubmodule = this._onDidInvalidateSubmodule.event, this._onDidChangeBranchContext = this._register(new Ze()), this.onDidChangeBranchContext = this._onDidChangeBranchContext.event, this._onDidRefreshScopeEntries = this._register(new Ze()), this.onDidRefreshScopeEntries = this._onDidRefreshScopeEntries.event, this._onDidChangeHasUnpushedCommits = this._register(new Ze()), this.onDidChangeHasUnpushedCommits = this._onDidChangeHasUnpushedCommits.event, this._onDidChangeWorkspaceRootRepositories = this._register(new Ze()), this.onDidChangeWorkspaceRootRepositories = this._onDidChangeWorkspaceRootRepositories.event, this._onDidChangeCommittedBranchModel = this._register(new Ze()), this.onDidChangeCommittedBranchModel = this._onDidChangeCommittedBranchModel.event, this._onDidChangeLargeDiffLoadOptIns = this._register(new Ze()), this.onDidChangeLargeDiffLoadOptIns = this._onDidChangeLargeDiffLoadOptIns.event, this._statsBudgetLoadOptIns = new Set(), this._workspacePathLib = La ? Xw : Cd, this._workspaceRootRepositories = [], this._cwd = "", this._gitRepoRootFsPath = "", this._cache = Mdc(), this._committedBranchModelState = QBe(), this._committedBaseRefPending = !1, this._manualCommittedBaseByRepo = new Map(), this._knownRemoteNamesByCwd = new Map(), this._repositoryRuntimeContexts = new Map(), this._hasUnpushedCommits = !1, this._hasUnpushedCommitsRefreshInFlight = !1, this._forceFreshStatusScopeReads = !1, this._hasUnpushedCommitsRefreshQueuedAfterInFlight = !1, this._lastHasUnpushedCommitsRefreshTime = 0, this._listeners = new Map(), this._refreshRunning = !1, this._lastRefreshCompletedTime = 0, this._consecutiveGitUnavailableRefreshes = 0, this._committedBranchAutoRefreshEnabled = !1, this._committedBranchAutoRefreshInFlight = !1, this._committedBranchAutoRefreshEpoch = 0, this._committedBranchAutoRefreshSkippedWhileUnfocused = !1, this._committedScopeRefreshEpoch = 0, this._refreshAfterRefocusPending = !1, this._hostHasFocus = !0, this._pendingScopeRefreshTimers = this._register(new ua()), this._scopeRefreshCoalesceStartedAt = new Map(), this._trackedScopesRefreshScheduled = !1, this._trackedScopesRefreshEpoch = 0, this._pendingTrackedScopesRefreshTimer = this._register(new ei()), this._lastTrackedScopesRefreshCompletedTime = 0, this._ownWritesInFlight = 0, this._trackedScopeRefreshesInFlight = 0, this._recentGitStatusEventTimestampsMs = [], this._gitOperationWasInProgress = !1, this._scmRepositoryDisposables = this._register(new Pt()), this._workspaceFileWatcherDisposables = this._register(new Pt()), this._mediaBlobUrls = new Map(), this._diffMaterialStore = new AOs(), this._submodulePaths = new Set(), this._submoduleDiffCache = new Map(), this._allChangesStatsInFlight = new Map(), this._unifiedBaseRefInFlight = new Map(), this.subscribe = (_, b) => {
            let y = this._listeners.get(_);
            return y || (y = new Set(), this._listeners.set(_, y)), y.add(b), On(() => {
              y.delete(b), y.size === 0 && this._listeners.delete(_);
            });
          }, this._gitContextService = t, this._patchFetcher = this._register(new vVv({
            fetchCombined: (_, b, y) => this._gitContextService.getDiffFilesPatch({
              cwd: _,
              ...b,
              filePaths: y
            })
          })), this._contentFetchLimiter = this._register(new Rx(GVv)), this._scmService = n, this._scmViewService = i, this._workspaceContextService = e, this._experimentService = r, this._fileService = s, this._gitRefreshIgnoreFilter = new BVv(s, this._uriIdentityService), this._logService = u, this._analyticsService = d, this._pathService = a, this._materialTokenizer = this._register(new UVv(l, c, u)), this._workspacePathLibPromise = this._pathService.path.then(_ => {
            const b = this._workspacePathLib.sep;
            return this._workspacePathLib = _, _.sep !== b && !this._isDisposed && this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            }), _;
          }), this._refreshAfterRefocusPending = !o.hasFocus, this._hostHasFocus = o.hasFocus, this._refreshWorkspaceRootRepositoriesAndSelection({
            shouldRefreshDiff: !1
          }), this._register(t.onDidRunGitStatus(() => {
            this._onGitStatusWasRun({
              source: "status"
            });
          })), this._register(t.onDidGitPush(() => {
            this._consumeAutomaticRefreshDuringGitOperation() || this._scheduleHasUnpushedCommitsRefresh();
          })), this._register(t.onDidGitHeadChange(() => {
            this._consumeAutomaticRefreshDuringGitOperation() || (this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh());
          })), this._register(t.onDidChangeCachedBranch(({
            cwd: _
          }) => {
            _ === this._gitCwd && (this._consumeAutomaticRefreshDuringGitOperation() || (this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh()));
          })), this._register(t.onDidChangeGitContextProvider(_ => {
            if (!_) {
              this._logService.warn(`[GlassDiffService] IGitContextService provider unregistered (cwd=${this._cwd || "<empty>"}, lastKnownGitRepoRoot=${this._gitRepoRootFsPath || "<unknown>"})`);
              return;
            }
            this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            }), this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh();
          })), this._register(o.onDidChangeFocus(_ => {
            this._onHostFocusChanged(_);
          })), this._register(this._workspaceConnectionService.connectionState.onChange(_ => {
            _ === "connected" && (this._consumeAutomaticRefreshDuringGitOperation() || (this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh()));
          })), this._register(n.onDidAddRepository(() => {
            this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            }), this._wireScmRepositoryListeners(), this._scheduleTrackedScopesRefresh();
          })), this._register(n.onDidRemoveRepository(() => {
            this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            }), this._wireScmRepositoryListeners(), this._scheduleTrackedScopesRefresh();
          })), this._register(e.onDidChangeWorkspaceFolders(() => {
            this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            });
          })), this._register(Rve(this._scmViewService.activeRepository, () => {
            this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: !0
            });
          })), this._wireScmRepositoryListeners(), this._wireWorkspaceFileWatcher(), this._initialize();
        }
        dispose() {
          this._clearPendingRefreshScheduling(), this._stopCommittedBranchAutoRefreshTimer();
          const t = new Set();
          for (const e of this._mediaBlobUrls.values()) t.add(e.value);
          for (const e of this._repositoryRuntimeContexts.values()) for (const n of e.mediaBlobUrls.values()) t.add(n.value);
          for (const e of t.values()) URL.revokeObjectURL(e);
          this._mediaBlobUrls.clear(), this._diffMaterialStore.clear(), this._allChangesStatsInFlight.clear(), this._repositoryRuntimeContexts.clear(), this._advancedCommittedMergeBaseMemo = void 0, super.dispose();
        }
        get _isDisposed() {
          return this._store.isDisposed;
        }
        _uriToWorkspacePath(t) {
          return this._workspacePathLib.sep === "/" ? t.path : t.fsPath;
        }
        _syncCwdWithRootUri() {
          if (!this._rootUri) return;
          const t = this._uriToWorkspacePath(this._rootUri);
          this._cwd = t;
          const e = this._activeRepositoryRuntimeContextId;
          if (!e) return;
          const n = this._repositoryRuntimeContexts.get(e);
          n && (n.cwd = t);
        }
        get _gitCwd() {
          return this._cwd || this._gitRepoRootFsPath;
        }
        async _ensureWorkspacePathLib() {
          try {
            await this._workspacePathLibPromise;
          } catch {}
          this._syncCwdWithRootUri();
        }
        _onGitStatusWasRun({
          source: t
        }) {
          this._consumeAutomaticRefreshDuringGitOperation() || (t === "status" && this._recordGitStatusEvent(), this._scheduleTrackedScopesRefreshForSignal(), this._scheduleHasUnpushedCommitsRefresh());
        }
        _recordGitStatusEvent(t = Date.now()) {
          this._recentGitStatusEventTimestampsMs.push(t);
          const e = t - Ndc;
          for (; this._recentGitStatusEventTimestampsMs.length > 0 && (this._recentGitStatusEventTimestampsMs[0] ?? 0) < e;) this._recentGitStatusEventTimestampsMs.shift();
        }
        _isGitOperationInProgress() {
          for (const t of IVv) if (this._contextKeyService.getContextKeyValue(t) === !0) return !0;
          return !1;
        }
        _consumeAutomaticRefreshDuringGitOperation() {
          return this._isGitOperationInProgress() ? (this._beginOrContinueGitOperationDeferral(), !0) : this._gitOperationWasInProgress ? (this._finishGitOperationDeferral(), !0) : !1;
        }
        _beginOrContinueGitOperationDeferral() {
          this._gitOperationWasInProgress || (this._clearPendingRefreshScheduling(), this._invalidateInFlightTrackedScopeRefreshes(), this._logService.trace(`[GlassDiffService] Deferring automatic refresh during in-progress git operation (cwd=${this._cwd || "<empty>"})`)), this._gitOperationWasInProgress = !0;
        }
        _finishGitOperationDeferral() {
          this._gitOperationWasInProgress = !1, this._recentGitStatusEventTimestampsMs = [], this._invalidateInFlightTrackedScopeRefreshes(), this._pendingRefreshTimer !== void 0 && (clearTimeout(this._pendingRefreshTimer), this._pendingRefreshTimer = void 0), this._fullRefreshCoalesceStartedAt = void 0, this._runCommittedBranchAutoRefreshCatchUpIfSkipped(), this._refreshRunning ? this._scheduleRefresh() : this._refresh(IYe.immediate), this._requestHasUnpushedCommitsRefresh();
        }
        _invalidateInFlightTrackedScopeRefreshes() {
          this._trackedScopesRefreshEpoch += 1, this._trackedScopesRefreshScheduled = !1, this._pendingTrackedScopesRefreshTimer.clear(), this._trackedScopesRefreshCoalesceStartedAt = void 0;
        }
        _resetGitOperationRefreshState() {
          this._recentGitStatusEventTimestampsMs = [], this._gitOperationWasInProgress = this._isGitOperationInProgress(), this._invalidateInFlightTrackedScopeRefreshes();
        }
        _getStatusDrivenCooldownMs(t = Date.now()) {
          return _uC({
            recentEventTimestampsMs: this._recentGitStatusEventTimestampsMs,
            nowMs: t
          });
        }
        async _runOwnWrite(t) {
          this._ownWritesInFlight += 1;
          const e = this._trackedScopeRefreshesInFlight > 0 || this._pendingTrackedScopesRefreshTimer.value !== void 0;
          e && this._invalidateInFlightTrackedScopeRefreshes();
          try {
            return await t();
          } finally {
            this._ownWritesInFlight -= 1, e && this._scheduleTrackedScopesRefresh();
          }
        }
        _getSignalRefreshDelayMs() {
          const t = Date.now(),
            e = this._getStatusDrivenCooldownMs(t),
            n = Math.max(this._lastRefreshCompletedTime, this._lastTrackedScopesRefreshCompletedTime);
          return !this._refreshRunning && this._ownWritesInFlight === 0 && this._trackedScopeRefreshesInFlight === 0 && this._pendingTrackedScopesRefreshTimer.value === void 0 && t - n >= e ? 0 : e;
        }
        _onHostFocusChanged(t) {
          if (this._hostHasFocus = t, !t) {
            this._refreshAfterRefocusPending = !0;
            return;
          }
          if (this._refreshAfterRefocusPending) {
            if (this._refreshAfterRefocusPending = !1, this._consumeAutomaticRefreshDuringGitOperation()) return;
            this._runCommittedBranchAutoRefreshCatchUpIfSkipped(), this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh();
          }
        }
        _createRepositoryRuntimeContext(t) {
          return {
            cwd: t ? this._uriToWorkspacePath(t) : "",
            rootUri: t,
            gitRepoRootFsPath: "",
            cache: Mdc(),
            committedBranchModelState: QBe(),
            hasUnpushedCommits: !1,
            mediaBlobUrls: new Map(),
            diffMaterialStore: new AOs(),
            submodulePaths: new Set(),
            submoduleDiffCache: new Map(),
            allChangesStatsInFlight: new Map()
          };
        }
        _persistActiveRepositoryRuntimeContext() {
          const t = this._activeRepositoryRuntimeContextId;
          if (!t) return;
          const e = this._repositoryRuntimeContexts.get(t);
          e && (e.cwd = this._cwd, e.rootUri = this._rootUri, e.gitRepoRootFsPath = this._gitRepoRootFsPath, e.cache = this._cache, e.committedBranchModelState = this._committedBranchModelState, e.hasUnpushedCommits = this._hasUnpushedCommits, e.mediaBlobUrls = this._mediaBlobUrls, e.diffMaterialStore = this._diffMaterialStore, e.submodulePaths = this._submodulePaths, e.submoduleDiffCache = this._submoduleDiffCache, e.allChangesStatsInFlight = this._allChangesStatsInFlight);
        }
        _setActiveRepositoryRuntimeContext(t) {
          this._persistActiveRepositoryRuntimeContext();
          const e = this._activeRepositoryRuntimeContextId;
          let n;
          t.repositoryId ? (n = this._repositoryRuntimeContexts.get(t.repositoryId) ?? this._createRepositoryRuntimeContext(t.rootUri), n.rootUri = t.rootUri, n.cwd = t.rootUri ? this._uriToWorkspacePath(t.rootUri) : "", this._repositoryRuntimeContexts.set(t.repositoryId, n), this._activeRepositoryRuntimeContextId = t.repositoryId) : (n = this._createRepositoryRuntimeContext(t.rootUri), this._activeRepositoryRuntimeContextId = void 0);
          const i = this._hasUnpushedCommits;
          this._cwd = n.cwd, this._rootUri = n.rootUri, this._gitRepoRootFsPath = n.gitRepoRootFsPath, this._cache = n.cache, this._committedRangeAnchorSha = void 0, this._setCommittedBranchModelState(n.committedBranchModelState), this._activeRepositoryRuntimeContextId !== e && (this._committedBaseRefOverride = void 0, this._committedBaseRefPending = !1), this._hasUnpushedCommits = n.hasUnpushedCommits, this._mediaBlobUrls = n.mediaBlobUrls, this._diffMaterialStore = n.diffMaterialStore, this._submodulePaths = n.submodulePaths, this._submoduleDiffCache = n.submoduleDiffCache, this._allChangesStatsInFlight = n.allChangesStatsInFlight, this._emitCommittedBranchModelIfChanged(), this._hasUnpushedCommits !== i && this._onDidChangeHasUnpushedCommits.fire(this._hasUnpushedCommits);
        }
        _pruneRepositoryRuntimeContexts() {
          const t = new Set(this._workspaceRootRepositories.map(({
            repository: e
          }) => e.id));
          for (const [e, n] of this._repositoryRuntimeContexts) if (!t.has(e)) {
            for (const i of n.mediaBlobUrls.values()) URL.revokeObjectURL(i.value);
            this._repositoryRuntimeContexts.delete(e);
          }
        }
        _clearPendingRefreshScheduling() {
          this._pendingRefreshTimer !== void 0 && (clearTimeout(this._pendingRefreshTimer), this._pendingRefreshTimer = void 0), this._pendingHasUnpushedCommitsRefreshTimer !== void 0 && (clearTimeout(this._pendingHasUnpushedCommitsRefreshTimer), this._pendingHasUnpushedCommitsRefreshTimer = void 0), this._pendingScopeRefreshTimers.clearAndDisposeAll(), this._fullRefreshCoalesceStartedAt = void 0, this._scopeRefreshCoalesceStartedAt.clear(), this._pendingTrackedScopesRefreshTimer.clear(), this._trackedScopesRefreshCoalesceStartedAt = void 0, this._trackedScopesRefreshScheduled = !1;
        }
        _resetWorkspaceRootCaches() {
          for (const l of this._mediaBlobUrls.values()) URL.revokeObjectURL(l.value);
          const t = Mdc(),
            e = new Map(),
            n = new AOs(),
            i = new Set(),
            r = new Map(),
            s = new Map();
          this._cache = t, this._committedRangeAnchorSha = void 0, this._setCommittedBranchModelState(QBe()), this._mediaBlobUrls = e, this._diffMaterialStore = n, this._submodulePaths = i, this._submoduleDiffCache = r, this._allChangesStatsInFlight = s, this._emitCommittedBranchModelIfChanged();
          const o = this._activeRepositoryRuntimeContextId;
          if (!o) return;
          const a = this._repositoryRuntimeContexts.get(o);
          a && (a.cache = t, a.mediaBlobUrls = e, a.diffMaterialStore = n, a.submodulePaths = i, a.submoduleDiffCache = r, a.allChangesStatsInFlight = s);
        }
        _refreshWorkspaceRootRepositoriesAndSelection(t) {
          const e = this._workspaceRootRepositories.map(({
              repository: g
            }) => g.id).join(","),
            n = this._selectedWorkspaceRootRepositoryId,
            i = this._activeWorkspaceRootRepositoryId,
            r = this._rootUri?.toString(),
            s = this._resolveWorkspaceRootRepositories();
          this._workspaceRootRepositories = s;
          const o = this._selectedWorkspaceRootRepositoryId !== void 0 ? s.find(({
            repository: g
          }) => g.id === this._selectedWorkspaceRootRepositoryId) : void 0;
          this._selectedWorkspaceRootRepositoryId !== void 0 && o === void 0 && (this._selectedWorkspaceRootRepositoryId = void 0);
          const a = this._scmViewService.activeRepository.get(),
            l = o ?? (a && s.find(({
              repository: g
            }) => g.id === a.id)) ?? s[0];
          this._activeWorkspaceRootRepositoryId = l?.repository.id, this._setActiveRepositoryRuntimeContext({
            repositoryId: this._activeWorkspaceRootRepositoryId,
            rootUri: l?.rootUri
          }), this._pruneRepositoryRuntimeContexts();
          const c = this._workspaceRootRepositories.map(({
              repository: g
            }) => g.id).join(","),
            u = this._rootUri?.toString(),
            d = c !== e,
            h = this._selectedWorkspaceRootRepositoryId !== n,
            p = this._activeWorkspaceRootRepositoryId !== i,
            f = u !== r;
          (d || h || p) && this._onDidChangeWorkspaceRootRepositories.fire(), p && (this._clearPendingRefreshScheduling(), this._resetGitOperationRefreshState()), (p || f) && (this._consecutiveGitUnavailableRefreshes = 0), f && (this._resetWorkspaceRootCaches(), this._gitRepoRootFsPath = "", this._wireWorkspaceFileWatcher(), this._wireScmRepositoryListeners(), t.shouldRefreshDiff && (this._scheduleRefresh(), this._scheduleHasUnpushedCommitsRefresh()));
        }
        _isUriAtOrInside(t, e) {
          return this._uriIdentityService.extUri.isEqualOrParent(e, t);
        }
        _isUriAtOrInsideForRepoMatching(t, e) {
          return this._isUriAtOrInside(t, e) || this._isWindowsHost && t.scheme === Mt.vscodeRemote && e.scheme === t.scheme && e.authority === t.authority && dVv(t.path, e.path);
        }
        get _isWindowsHost() {
          return this._workspacePathLib.sep === Xw.sep;
        }
        _isUriStrictlyInside(t, e) {
          return this._uriIdentityService.extUri.isEqualOrParent(e, t) && !this._uriIdentityService.extUri.isEqual(e, t);
        }
        _resolveWorkspaceRootRepositories() {
          const t = this._workspaceContextService.getWorkspace().folders,
            e = [],
            n = new Set();
          for (const r of this._scmService.repositories) {
            if (!this._isGitScmRepository(r)) continue;
            const s = r.provider.rootUri;
            if (!s || n.has(r.id)) continue;
            const o = t.find(l => this._isUriAtOrInsideForRepoMatching(s, l.uri)),
              a = o ?? t.find(l => this._isUriAtOrInsideForRepoMatching(l.uri, s));
            a && (n.add(r.id), e.push({
              repository: r,
              folder: a,
              rootUri: s,
              ownsFolder: o !== void 0,
              worktree: l3k(s)
            }));
          }
          const i = r => r.ownsFolder || r.worktree !== void 0 ? !0 : !e.some(o => o !== r && o.ownsFolder && this._isUriStrictlyInside(o.rootUri, r.rootUri));
          return e.filter(i).map(r => ({
            repository: r.repository,
            label: r.folder.name,
            rootUri: r.rootUri,
            worktree: r.worktree
          }));
        }
        _wireWorkspaceFileWatcher() {
          if (this._workspaceFileWatcherDisposables.clear(), !this._rootUri) return;
          const t = this._rootUri;
          this._gitRefreshIgnoreFilter.preload(t), this._workspaceFileWatcherDisposables.add(this._fileService.onDidFilesChange(e => {
            this._onWorkspaceFilesChanged(e, t);
          }));
        }
        _onWorkspaceFilesChanged(t, e) {
          t.affects(e, hz.ADDED, hz.UPDATED, hz.DELETED) && (this._staleMaterialsForChangedWorktreeFiles(t, e), this._scheduleRefreshForChangedFiles(t, e));
        }
        _scheduleRefreshForChangedFiles(t, e) {
          const n = [...t.rawAdded, ...t.rawUpdated, ...t.rawDeleted];
          if (t.affects(st.joinPath(e, ".git"), hz.ADDED, hz.UPDATED) || this._hasDeletedGitMetadata(t, e)) {
            this._gitRefreshIgnoreFilter.noteGitMetadataChanged({
              rootUri: e,
              changedUris: n
            }), this._onGitStatusWasRun({
              source: "watcher"
            });
            return;
          }
          this._gitRefreshIgnoreFilter.shouldSkipTrackedRefresh({
            rootUri: e,
            changedUris: n,
            knownRelativePaths: this._knownDiffRelativePaths()
          }) || this._consumeAutomaticRefreshDuringGitOperation() || this._scheduleTrackedScopesRefreshForSignal();
        }
        _knownDiffRelativePaths() {
          const t = new Set(),
            {
              unstaged: e,
              staged: n,
              committed: i
            } = this._cache.snapshots;
          for (const r of [e, n, i]) for (const s of r.filePaths) t.add(s.replaceAll("\\", "/"));
          return t;
        }
        _staleMaterialsForChangedWorktreeFiles(t, e) {
          for (const n of [...t.rawAdded, ...t.rawUpdated]) {
            const i = this._toWorktreeFilePath(n, e);
            i !== void 0 && this._markFileContentStale(i) && this._emit({
              scope: "unstaged",
              event: {
                type: "fileContentUpdated",
                payload: {
                  path: i
                }
              }
            });
          }
        }
        _markFileContentStale(t) {
          const e = this._diffMaterialStore.hasMaterial(t);
          e && this._diffMaterialStore.markStale(t);
          let n = !1;
          for (const i of ["unstaged", "staged", "committed"]) {
            const r = XBe({
              scope: i,
              filePath: t
            });
            this._mediaBlobUrls.has(r) && (n = !0, this._markImageBlobUrlStale(r));
          }
          return e || n;
        }
        _toWorktreeFilePath(t, e) {
          if (!this._isUriAtOrInside(e, t)) return;
          const n = e.path.replace(/\/+$/, "") || "/",
            i = t.path.slice(n === "/" ? 1 : n.length + 1);
          if (!(!i || i === ".git" || i.startsWith(".git/"))) return i;
        }
        _hasDeletedGitMetadata(t, e) {
          const n = st.joinPath(e, ".git");
          return t.rawDeleted.some(i => this._uriIdentityService.extUri.isEqualOrParent(i, n));
        }
        _scheduleTrackedScopesRefreshForSignal() {
          this._scheduleTrackedScopesRefresh(void 0, !0);
        }
        _scheduleTrackedScopesRefresh(t, e = !1) {
          if (this._isDisposed) return;
          this._trackedScopesRefreshScheduled = !0;
          const n = e && this._ownWritesInFlight === 0 && this._leadingRefreshEpoch === this._trackedScopesRefreshEpoch,
            i = n ? this._trackedScopesRefreshEpoch : ++this._trackedScopesRefreshEpoch,
            r = t ?? (e ? this._getSignalRefreshDelayMs() : this._getStatusDrivenCooldownMs()),
            s = e && r === 0,
            {
              delayMs: o,
              coalesceStartedAtMs: a
            } = Pdc({
              cooldownRemainingMs: r,
              coalesceStartedAtMs: this._trackedScopesRefreshCoalesceStartedAt,
              nowMs: Date.now()
            });
          this._trackedScopesRefreshCoalesceStartedAt = a, this._pendingScopeRefreshTimers.deleteAndDispose("unstaged"), this._pendingScopeRefreshTimers.deleteAndDispose("staged"), this._scopeRefreshCoalesceStartedAt.delete("unstaged"), this._scopeRefreshCoalesceStartedAt.delete("staged"), this._pendingTrackedScopesRefreshTimer.value = $l(() => {
            this._pendingTrackedScopesRefreshTimer.clear(), this._trackedScopesRefreshCoalesceStartedAt = void 0, this._runTrackedScopesRefresh(n ? ++this._trackedScopesRefreshEpoch : i, s);
          }, o);
        }
        async _runTrackedScopesRefresh(t, e = !1) {
          if (!(this._isDisposed || t !== this._trackedScopesRefreshEpoch)) {
            if (this._refreshRunning) {
              this._scheduleTrackedScopesRefresh(this._getStatusDrivenCooldownMs());
              return;
            }
            this._trackedScopeRefreshesInFlight += 1, e && (this._leadingRefreshEpoch = t);
            try {
              await Promise.all([this._refreshScope("unstaged", !1, t), this._refreshScope("staged", !1, t)]);
            } catch (n) {
              this._logService.warn(`[GlassDiffService] Failed to refresh tracked scopes (cwd=${this._gitCwd || "<empty>"}):`, n);
            } finally {
              this._trackedScopeRefreshesInFlight = Math.max(0, this._trackedScopeRefreshesInFlight - 1), this._leadingRefreshEpoch === t && (this._leadingRefreshEpoch = void 0), this._lastTrackedScopesRefreshCompletedTime = Date.now();
              const n = this._pendingTrackedScopesRefreshTimer.value !== void 0 || this._pendingScopeRefreshTimers.has("unstaged") || this._pendingScopeRefreshTimers.has("staged");
              t === this._trackedScopesRefreshEpoch && !n && this._trackedScopeRefreshesInFlight === 0 && (this._trackedScopesRefreshScheduled = !1);
            }
          }
        }
        _applyOptimisticScopeTransfer(t) {
          const e = this._cache.snapshots[t.fromScope],
            n = this._cache.snapshots[t.toScope],
            i = new Set();
          for (const u of t.pathQueries) {
            const d = Ddc({
              pathQuery: u,
              existingFilePaths: e.filePaths
            });
            for (const h of d) i.add(h);
          }
          if (i.size === 0) return;
          const r = e.filePaths.filter(u => i.has(u)),
            s = Object.freeze(e.filePaths.filter(u => !i.has(u))),
            o = new Set(n.filePaths),
            a = Object.freeze([...n.filePaths, ...r.filter(u => o.has(u) ? !1 : (o.add(u), !0))]),
            l = !dm(s, e.filePaths),
            c = !dm(a, n.filePaths);
          l && (this._cache.snapshots[t.fromScope] = Object.freeze({
            filePaths: s,
            isLoading: e.isLoading,
            error: e.error
          })), c && (this._cache.snapshots[t.toScope] = Object.freeze({
            filePaths: a,
            isLoading: n.isLoading,
            error: n.error
          }));
          for (const u of r) {
            const d = XBe({
                scope: t.fromScope,
                filePath: u
              }),
              h = XBe({
                scope: t.toScope,
                filePath: u
              }),
              p = this._cache.fileEntries.get(d);
            p && this._cache.fileEntries.set(h, p), this._cache.fileEntries.delete(d), this._markImageBlobUrlStale(d), this._markImageBlobUrlStale(h), this._diffMaterialStore.evictPath(u);
          }
          c && this._emit({
            scope: t.toScope,
            event: {
              type: "scopeSnapshotUpdated",
              payload: this._cache.snapshots[t.toScope]
            }
          }), l && this._emit({
            scope: t.fromScope,
            event: {
              type: "scopeSnapshotUpdated",
              payload: this._cache.snapshots[t.fromScope]
            }
          });
        }
        _resolveActiveWorkspaceRootRepository() {
          const t = this._activeWorkspaceRootRepositoryId;
          if (t) return this._workspaceRootRepositories.find(({
            repository: e
          }) => e.id === t);
        }
        _getScmRepositoryForRoot() {
          return this._resolveActiveWorkspaceRootRepository()?.repository;
        }
        _firstWorkspaceFolderCwd() {
          const t = this._workspaceContextService.getWorkspace().folders[0];
          return t ? this._uriToWorkspacePath(t.uri) : "";
        }
        _isGitScmRepository(t) {
          return t.provider.contextValue === "git";
        }
        _wireScmRepositoryListeners() {
          const t = this._getScmRepositoryForRoot(),
            e = t?.id;
          e !== this._scmRepositoryId && (this._scmRepositoryId = e, this._scmRepositoryDisposables.clear(), t && (this._scmRepositoryDisposables.add(t.provider.onDidChangeResources(() => {
            this._consumeAutomaticRefreshDuringGitOperation() || this._scheduleTrackedScopesRefreshForSignal();
          })), this._scmRepositoryDisposables.add(t.provider.onDidChangeResourceGroups(() => {
            this._consumeAutomaticRefreshDuringGitOperation() || this._scheduleTrackedScopesRefreshForSignal();
          }))));
        }
        isRefreshing() {
          return this._refreshRunning;
        }
        getHasUnpushedCommits() {
          return this._hasUnpushedCommits;
        }
        getWorkspaceRootRepositories() {
          return this._workspaceRootRepositories.map(({
            repository: t,
            label: e,
            rootUri: n,
            worktree: i
          }) => ({
            id: t.id,
            label: e,
            rootUri: n,
            worktree: i
          }));
        }
        getActiveWorkspaceRootRepositoryId() {
          return this._activeWorkspaceRootRepositoryId;
        }
        getSelectedWorkspaceRootRepositoryId() {
          return this._selectedWorkspaceRootRepositoryId;
        }
        setSelectedWorkspaceRootRepositoryId(t) {
          const e = this._selectedWorkspaceRootRepositoryId;
          if (!t) {
            this._selectedWorkspaceRootRepositoryId = void 0, this._scmViewService.pinActiveRepository(void 0), this._refreshWorkspaceRootRepositoriesAndSelection({
              shouldRefreshDiff: e !== void 0
            });
            return;
          }
          const n = this._workspaceRootRepositories.find(({
            repository: i
          }) => i.id === t)?.repository;
          n && (this._selectedWorkspaceRootRepositoryId = t, this._scmViewService.pinActiveRepository(n), this._refreshWorkspaceRootRepositoriesAndSelection({
            shouldRefreshDiff: e !== t
          }));
        }
        _setHasUnpushedCommits(t) {
          if (this._hasUnpushedCommits === t) return;
          this._hasUnpushedCommits = t;
          const e = this._activeRepositoryRuntimeContextId;
          if (e) {
            const n = this._repositoryRuntimeContexts.get(e);
            n && (n.hasUnpushedCommits = t);
          }
          this._onDidChangeHasUnpushedCommits.fire(t);
        }
        async _computeHasUnpushedCommitsInWorkspace() {
          const e = (await this._gitContextService.getOrFetchCurrentBranch({
            cwd: this._gitCwd
          }))?.trim() ?? "";
          return !e || e === "HEAD" ? !1 : await this._gitContextService.hasUnpushedCommits({
            cwd: this._gitCwd,
            ref: e,
            remoteName: "origin"
          });
        }
        _requestHasUnpushedCommitsRefresh() {
          this._ensureWorkspacePathLib().then(() => {
            if (this._isDisposed || !this._gitCwd) {
              this._setHasUnpushedCommits(!1);
              return;
            }
            if (this._hasUnpushedCommitsRefreshInFlight) {
              this._hasUnpushedCommitsRefreshQueuedAfterInFlight = !0;
              return;
            }
            this._runHasUnpushedCommitsCompute();
          });
        }
        _runHasUnpushedCommitsCompute() {
          this._hasUnpushedCommitsRefreshInFlight = !0, this._lastHasUnpushedCommitsRefreshTime = Date.now();
          const t = this._computeHasUnpushedCommitsInWorkspace().then(e => {
            this._isDisposed || this._setHasUnpushedCommits(e);
          }).catch(() => {
            this._isDisposed || this._setHasUnpushedCommits(!1);
          }).finally(() => {
            this._hasUnpushedCommitsRefreshInFlight = !1, this._hasUnpushedCommitsComputePromise = void 0, !(this._isDisposed || !this._hasUnpushedCommitsRefreshQueuedAfterInFlight) && (this._hasUnpushedCommitsRefreshQueuedAfterInFlight = !1, this._scheduleHasUnpushedCommitsRefresh());
          });
          return this._hasUnpushedCommitsComputePromise = t, t;
        }
        async refreshHasUnpushedCommits() {
          if (await this._ensureWorkspacePathLib(), this._isDisposed || !this._gitCwd) {
            this._setHasUnpushedCommits(!1);
            return;
          }
          for (; this._hasUnpushedCommitsComputePromise !== void 0;) await this._hasUnpushedCommitsComputePromise;
          this._isDisposed || (await this._runHasUnpushedCommitsCompute());
        }
        _scheduleHasUnpushedCommitsRefresh() {
          if (this._isDisposed) return;
          if (!this._gitCwd) {
            this._setHasUnpushedCommits(!1);
            return;
          }
          if (this._pendingHasUnpushedCommitsRefreshTimer !== void 0) return;
          const t = this._getStatusDrivenCooldownMs(),
            e = i => {
              this._pendingHasUnpushedCommitsRefreshTimer = setTimeout(() => {
                if (this._pendingHasUnpushedCommitsRefreshTimer = void 0, this._hasUnpushedCommitsRefreshInFlight) {
                  this._hasUnpushedCommitsRefreshQueuedAfterInFlight = !0;
                  return;
                }
                this._requestHasUnpushedCommitsRefresh();
              }, i);
            },
            n = Date.now() - this._lastHasUnpushedCommitsRefreshTime;
          if (n >= t) {
            this._requestHasUnpushedCommitsRefresh();
            return;
          }
          e(t - n);
        }
        _setRefreshRunning(t, e) {
          this._refreshRunning !== t && (this._refreshRunning = t, this._onDidChangeLoadingState.fire({
            isLoading: t,
            reason: e
          }));
        }
        getSnapshot(t) {
          return this._cache.snapshots[t] ?? y7i;
        }
        getFileEntry({
          scope: t,
          filePath: e,
          subPath: n
        }) {
          return n ? this._submoduleDiffCache.get(`${t}:${n}`)?.entries.get(e) : this._cache.fileEntries.get(XBe({
            scope: t,
            filePath: e
          }));
        }
        getBaseBranch() {
          return this._cache.baseBranch;
        }
        getCurrentBranch() {
          return this._cache.currentBranch;
        }
        getMergeBaseRefName() {
          return this._committedBranchModelState.model.mergeBaseRefName;
        }
        getCommittedTargetRefName() {
          return this._committedBranchModelState.model.configuredTargetRefName;
        }
        getCommittedDiffSelection() {
          return this._committedBranchModelState.model.selection;
        }
        getCommittedBranchModel() {
          return this._committedBranchModelState.model;
        }
        _getEffectiveCommittedTargetRefName() {
          return this._committedBranchModelState.model.effectiveTargetRefName;
        }
        async _getKnownRemoteNames() {
          const t = this._cwd,
            e = this._knownRemoteNamesByCwd.get(t);
          if (e) return e;
          let n;
          try {
            n = await this._gitContextService.getRemoteNames({
              cwd: t
            });
          } catch {
            n = void 0;
          }
          const i = new Set(n ?? []);
          return n !== void 0 && !this._isDisposed && this._knownRemoteNamesByCwd.set(t, i), i;
        }