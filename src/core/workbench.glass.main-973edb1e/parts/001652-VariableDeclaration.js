var ob,
  UZm,
  his,
  j1 = L({
    "gitContextService.js"() {
      "use strict";

      E(), kt(), Ve(), Xn(), hu(), Un(), uis(), wr(), Sn(), ju(), qt(), jp(), kTt(), ob = Qn("gitContextService"), UZm = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/, his = class extends at {
        constructor(t, e, n) {
          super(), this._workspaceContextService = t, this._lifecycleService = e, this._gitContextprovider = void 0, this._gitIgnoreProvider = void 0, this._extensionIsolationEnabled = !1, this._onDidRunGitStatus = this._register(new Ze()), this.onDidRunGitStatus = this._onDidRunGitStatus.event, this._onDidGitPush = this._register(new Ze()), this.onDidGitPush = this._onDidGitPush.event, this._onDidGitCommit = this._register(new Ze()), this.onDidGitCommit = this._onDidGitCommit.event, this._onDidGitHeadChange = this._register(new Ze()), this.onDidGitHeadChange = this._onDidGitHeadChange.event, this._onDidChangeGitContextProvider = this._register(new Ze()), this.onDidChangeGitContextProvider = this._onDidChangeGitContextProvider.event, this._onDidChangeCachedBranch = this._register(new Ze()), this.onDidChangeCachedBranch = this._onDidChangeCachedBranch.event, this._cachedCurrentBranchByCwd = new Map(), this._branchRefreshesInFlight = new Map(), this._pendingRefreshBranchCacheKeys = new Set(), this._fullCommitCacheByKey = new Mv(128), this._commitMetadataCacheByKey = new Mv(256), this._register(On(() => {
            this._providerReady?.cancel();
          })), this._extensionIsolationEnabled = n.getCursorExtensionsIsolationEnabled(), this._register(this.onDidGitHeadChange(i => {
            this._refreshCachedBranch({
              cwd: i
            });
          }));
        }
        _toBranchCacheKey(t) {
          return t?.trim() || "__default__";
        }
        _normalizeBranchCwd(t) {
          const e = t?.trim();
          return e || void 0;
        }
        getCachedCurrentBranch(t) {
          return this._cachedCurrentBranchByCwd.get(this._toBranchCacheKey(t?.cwd));
        }
        async getOrFetchCurrentBranch(t) {
          const e = this._toBranchCacheKey(t?.cwd),
            n = this._branchRefreshesInFlight.get(e);
          return n ? (await n, this._cachedCurrentBranchByCwd.get(e)) : this._cachedCurrentBranchByCwd.has(e) ? this._cachedCurrentBranchByCwd.get(e) : (await this._refreshCachedBranch(t), this._cachedCurrentBranchByCwd.get(e));
        }
        refreshCurrentBranch(t) {
          return this._refreshCachedBranch(t);
        }
        async _refreshCachedBranch(t) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          const e = this._normalizeBranchCwd(t?.cwd),
            n = this._toBranchCacheKey(e),
            i = this._branchRefreshesInFlight.get(n);
          if (i) return this._pendingRefreshBranchCacheKeys.add(n), i;
          const r = new df();
          this._branchRefreshesInFlight.set(n, r.p);
          try {
            const s = await this.getCurrentBranch(e ? {
                cwd: e
              } : void 0).catch(() => {}),
              o = this._cachedCurrentBranchByCwd.get(n),
              a = this._cachedCurrentBranchByCwd.has(n);
            if (s === void 0) {
              a && (this._cachedCurrentBranchByCwd.delete(n), this._onDidChangeCachedBranch.fire({
                cwd: e,
                branch: s
              }));
              return;
            }
            (!a || s !== o) && (this._cachedCurrentBranchByCwd.set(n, s), this._onDidChangeCachedBranch.fire({
              cwd: e,
              branch: s
            }));
          } finally {
            this._branchRefreshesInFlight.get(n) === r.p && this._branchRefreshesInFlight.delete(n), r.complete(), this._pendingRefreshBranchCacheKeys.has(n) && (this._pendingRefreshBranchCacheKeys.delete(n), this._refreshCachedBranch({
              cwd: e
            }));
          }
        }
        async getSubmodules(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getSubmodules(t);
        }
        async waitForGitContextProvider(t) {
          if (this._gitContextprovider) return;
          const e = this._whenProviderReady();
          if (t === void 0) {
            await e;
            return;
          }
          if (await Xd(e, t), !this._gitContextprovider) throw new Error(`Timed out waiting for git context provider after ${t}ms`);
        }
        _whenProviderReady() {
          return this._gitContextprovider ? Promise.resolve() : (this._providerReady === void 0 && (this._providerReady = new df()), this._providerReady.p);
        }
        async getGitFileBlameWithAbsolutePath(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const i = this._workspaceContextService.asRelativePath(st.file(t));
          return this.getGitFileBlameWithRelativePath(i, e, n);
        }
        hasGitContextProvider() {
          return this._gitContextprovider !== void 0;
        }
        hasGitIgnoreProvider() {
          return this._gitIgnoreProvider !== void 0;
        }
        hasCorrectGitIgnoreProvider() {
          return this._extensionIsolationEnabled ? this.hasGitIgnoreProvider() : this.hasGitContextProvider();
        }
        registerGitContextProvider(t) {
          this._gitContextprovider = Qxk(t, () => this._workspaceContextService.getWorkspace().id), this._providerReady?.complete(), this._providerReady = void 0, this._refreshCachedBranch(), this._onDidChangeGitContextProvider.fire(!0);
        }
        unregisterGitContextProvider() {
          const t = this._gitContextprovider !== void 0;
          this._gitContextprovider = void 0, this._fullCommitCacheByKey.clear(), this._commitMetadataCacheByKey.clear(), t && this._onDidChangeGitContextProvider.fire(!1);
        }
        registerGitIgnoreProvider(t) {
          this._gitIgnoreProvider = t;
        }
        unregisterGitIgnoreProvider() {
          this._gitIgnoreProvider = void 0;
        }
        async searchAllCommits(t) {
          if (!this._gitContextprovider) throw new Error("No commit search provider registered");
          return this._gitContextprovider.getCommits(t);
        }
        async getFullCommit(t, e) {
          const n = this._gitContextprovider;
          if (!n) throw new Error("No full commit provider registered");
          const i = `${e?.trim() ?? ""}\0${t}`,
            r = this._fullCommitCacheByKey.get(i);
          if (r) return r;
          const s = n.getFullCommit(t, e).then(o => (o === void 0 && this._fullCommitCacheByKey.delete(i), o), o => {
            throw this._fullCommitCacheByKey.delete(i), o;
          });
          return this._fullCommitCacheByKey.set(i, s), s;
        }
        async getCommitMetadataOnly(t, e) {
          const n = this._gitContextprovider;
          if (!n) throw new Error("No commit metadata provider registered");
          const i = () => n.getCommitMetadataOnly ? n.getCommitMetadataOnly(t, e) : n.getFullCommit(t, e);
          if (!Zxk(t)) return i();
          const r = `${e?.trim() ?? ""}\0${t}`,
            s = this._commitMetadataCacheByKey.get(r);
          if (s) return s;
          const o = i().then(a => (a === void 0 && this._commitMetadataCacheByKey.delete(r), a), a => {
            throw this._commitMetadataCacheByKey.delete(r), a;
          });
          return this._commitMetadataCacheByKey.set(r, o), o;
        }
        async getSingleFileDiff(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          if (this._gitContextprovider.getSingleFileDiff) return this._gitContextprovider.getSingleFileDiff(t, e, n);
        }
        async getFullCommitProto(t) {
          const e = await this.getFullCommit(t);
          if (e) return new Y$e({
            sha: e.sha,
            message: e.message,
            description: e.description,
            diff: e.diff.map(n => ({
              from: n.from,
              to: n.to,
              chunks: n.chunks.map(i => ({
                content: i.content,
                lines: i.changes.map(r => r.content)
              }))
            })),
            author: e.author,
            date: e.date
          });
        }
        async searchAllPrs(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getPullRequests(t, e);
        }
        async getFullPr(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider?.getFullPullRequest(t, e, n);
        }
        async getEarlyCommitHash() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getEarlyCommitHash();
        }
        async getIssues(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getIssues(t, e);
        }
        async getFullIssue(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFullIssue(t, e);
        }
        async getBranchDiff(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchDiff({
            ...t,
            cwd: t?.cwd?.fsPath
          });
        }
        async getGitRoot(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitRoot(t);
        }
        async getWorktreeSourceRepoRoot(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          try {
            const e = await this.executeGitCommand(t, ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
              caller: "GitContextService.getWorktreeSourceRepoRoot"
            });
            if (!e || !e.trim()) return;
            const n = o => o.replace(/\\/g, "/").replace(/\/+$/, ""),
              i = n(e.trim());
            if (!i.endsWith("/.git")) return;
            const r = i.substring(0, i.length - 5),
              s = n(t);
            return r === s ? void 0 : r;
          } catch {
            return;
          }
        }
        async detachHead(t) {
          await this.executeGitCommand(t, ["checkout", "--detach"], {
            caller: "GitContextService.detachHead"
          });
        }
        async checkoutAndPull(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.checkoutAndPull(t, e);
        }
        async checkoutAndFastForward(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.checkoutAndFastForward(t);
        }
        async getDiffRaw() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getDiffRaw();
        }
        async getLastCommit() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getLastCommit();
        }
        async getLastCommits(t, e = 0, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getLastCommits(t, e, void 0, n);
        }
        async getDiff(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getDiff(t);
        }
        async getGitDiff(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCurrentDiff({
            cwd: t
          });
        }
        async getDiffFilesPatch(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getDiffFilesPatch(t);
        }
        async resolveGitRevision(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.resolveGitRevision(t);
        }
        async getUntrackedFilePatch(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getUntrackedFilePatch(t);
        }
        async getDiffFileEntries(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getDiffFileEntries(t);
        }
        async getGitStatusRaw() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitStatusRaw();
        }
        async getGitLineBlameWithRelativePath(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitLineBlame(t, e, n);
        }
        async getGitLineBlameWithAbsolutePath(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const i = this._workspaceContextService.asRelativePath(st.file(t));
          return this.getGitLineBlameWithRelativePath(i, e, n);
        }
        async getGitFileBlameWithRelativePath(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitFileBlame(t, e, n);
        }
        async getGitFileLineBlameWithRelativePath(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitFileLineBlame(t, e);
        }
        async getGitFileLineBlameWithAbsolutePath(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const n = this._workspaceContextService.asRelativePath(st.file(t));
          return this.getGitFileLineBlameWithRelativePath(n, e);
        }
        async getGitUpstreamURL(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitUpstreamURL(t);
        }
        async getFileContentAtRef(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFileContentAtRef(t, e, n);
        }
        async getFileContentForDiffScope(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getFileContentForDiffScope(t);
        }
        async getCommitRawByCommitHash(t, e, n, i, r) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCommitRawByCommitHash(t, e, n, i, r);
        }
        async getCommitDetails(t, e, n, i) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCommitDetails(t, e, n, i);
        }
        async createWorktree(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.createWorktree(t, e);
        }
        async createWorktreeWithBranch(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.createWorktreeWithBranch(t);
        }
        async stageFiles(t) {
          if (t.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.stageFiles(t);
          }
        }
        async unstageFiles(t) {
          if (t.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.unstageFiles(t);
          }
        }
        async unstageAllChanges(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.unstageAllChanges(t);
        }
        async restoreFiles(t) {
          if (t.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.restoreFiles(t);
          }
        }
        async restoreStagedAndWorkingFiles(t) {
          if (t.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.restoreStagedAndWorkingFiles(t);
          }
        }
        async hardReset(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.hardReset(t);
        }
        async resolveSubmoduleCommitShas(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.resolveSubmoduleCommitShas(t);
        }
        async getRevListCount(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getRevListCount(t);
        }
        async getMergedInTips(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getMergedInTips(t);
        }
        async generateWorktreePath() {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.generateUniqueWorktreePath();
        }
        async removeWorktree(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.removeWorktree(t, e);
        }
        async stageAllChanges(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.stageAllChanges(t);
        }
        async commitChanges(t, e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.commitChanges(t, e);
        }
        async pushBranch(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.pushBranch(t, e, n);
        }
        async getFilenamesInCommit(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFilenamesInCommit(t);
        }
        async getFilesChangedSinceCommit(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getFilesChangedSinceCommit(t, e, n);
        }
        async getCurrentBranch(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCurrentBranch(t);
        }
        async hasUnpushedCommits(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.hasUnpushedCommits(t);
        }
        async getClosestRemoteRef(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getClosestRemoteRef(t);
        }
        async getDefaultBranch(t) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getDefaultBranch(t);
        }
        async getGitUser(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitUser(t);
        }
        async getAllBranchNames(t) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getAllBranchNames(t);
        }
        async getRemoteNames(t) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getRemoteNames(t);
        }
        async createAndCheckoutBranch(t) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return {
              status: "failed"
            };
          }
          return (await this._gitContextprovider?.createAndCheckoutBranch(t)) ?? {
            status: "failed"
          };
        }
        async getBranchDivergenceStatus(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchDivergenceStatus(t);
        }
        async getUserCommits(t, e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getUserCommits(t, e);
        }
        async getMergeBase(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getMergeBase(t);
        }
        async revertFile(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.revertFile(t, e, n);
        }
        async getUntrackedFiles(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getUntrackedFiles(t);
        }
        async areFilesCheckedInToRemote(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.areFilesCheckedInToRemote(t);
        }
        async getBranchPullRequests(t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchPullRequests(t);
        }
        async gitFetch(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.gitFetch(t);
        }
        async generateAndApplyPatch(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.generateAndApplyPatch(t, e, n);
        }
        async executeGitCommand(t, e, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.executeGitCommand(t, e, n);
        }
        async createTempIndexFile() {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.createTempIndexFile();
        }
        async deleteTempIndexFile(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.deleteTempIndexFile(t);
        }
        async getGitTelemetryAttributes(t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getGitTelemetryAttributes(t);
        }
        async getGitProcessStats() {
          return this._gitContextprovider?.getGitProcessStats ? await this._gitContextprovider.getGitProcessStats() : {
            spawnedGitProcessCount: 0,
            runningGitProcessCount: 0
          };
        }
        async areIgnored(t) {
          if (this._extensionIsolationEnabled) {
            if (!this._gitIgnoreProvider) throw new Error("No git ignore provider registered");
            return await this._gitIgnoreProvider.areIgnored(t);
          }
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.areIgnored(t);
        }
        async isGithubRepo() {
          return this._gitContextprovider ? await this._gitContextprovider.isGithubRepo() : !1;
        }
      }, his = Ae([F(0, kr), F(1, Cp), F(2, hat)], his), Cn(ob, his, 1);
    }
  });
function $Ti(t, e) {
  HTi.push(t);
  try {
    return e();
  } finally {
    HTi.pop();
  }
}
function Jxk() {
  return HTi[HTi.length - 1];
}
function eAk(t, e) {
  WTi.push(t);
  try {
    return e();
  } finally {
    WTi.pop();
  }
}
function tAk() {
  return WTi[WTi.length - 1];
}
var HTi,
  WTi,
  GTi = L({
    "jsonStringifyContext.js"() {
      "use strict";

      E(), za(), HTi = [], WTi = [];
    }
  }),
  jZm,
  nAk = L({
    "agent-host-interaction-projection.ts"() {
      "use strict";

      E(), jZm = class {
        constructor() {
          this.requested = new Set(), this.resolved = new Set(), this.pending = new Map(), this.active = new Set();
        }
        observeRequest(t) {
          return this.requested.add(t), this.reconcile([t]);
        }
        observeResolution(t) {
          return this.resolved.add(t), this.reconcile([t]);
        }
        replacePending(t) {
          const e = new Set(this.pending.keys());
          this.pending.clear();
          for (const n of t) this.pending.set(n.interactionId, n), e.add(n.interactionId);
          return this.reconcile(e);
        }
        clearPending() {
          return this.replacePending([]);
        }
        reconcile(t) {
          const e = [];
          for (const n of t) {
            const i = this.pending.get(n),
              r = i !== void 0 && this.requested.has(n) && !this.resolved.has(n);
            r && !this.active.has(n) ? (this.active.add(n), e.push({
              case: "activate",
              interaction: i
            })) : !r && this.active.delete(n) && e.push({
              case: "deactivate",
              interactionId: n
            });
          }
          return e;
        }
      };
    }
  }),
  $Zm,
  HZm = L({
    "checkpoint-controller.ts"() {
      "use strict";

      E(), Ef(), $Zm = class {
        constructor(t, e, n) {
          this.checkpointStream = t, this.checkpointHandler = e, this.ctx = n;
        }
        async run() {
          var t = [];
          try {
            const r = wde(t, Oy(this.ctx.withName("CheckpointController.run"))).ctx,
              s = [];
            for await (const o of this.checkpointStream) s.push(this.checkpointHandler.handleCheckpoint(r, o.checkpoint, o.metadata));
            await Promise.all(s);
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            Yxe(t, e, n);
          }
        }
      };
    }
  }),
  WZm = L({
    "agent-skill-metadata.ts"() {
      "use strict";

      E(), UBt();
    }
  }),
  iAk = L({
    "agent-skill-parse-error.ts"() {
      "use strict";

      E();
    }
  }),
  rAk = L({
    "agent-skill-warnings.ts"() {
      "use strict";

      E(), WZm();
    }
  });
function sAk(t) {
  let e = t.length;
  for (; e > 0 && qZm.test(t.slice(e - 1, e));) e -= 1;
  return {
    url: t.slice(0, e),
    wrappers: t.slice(e)
  };
}
function oAk(t) {
  const {
      url: e,
      wrappers: n
    } = sAk(t),
    i = e.search(/[?#]/),
    r = i === -1 ? e : e.slice(0, i),
    s = r.indexOf("//") + 2,
    o = r.slice(s).search(/[/?#]/),
    a = o === -1 ? r.length : s + o,
    l = r.lastIndexOf("@", a - 1);
  return l < s ? r + n : r.slice(0, s) + r.slice(l + 1) + n;
}
function aAk(t) {
  return t.replace(GZm, oAk);
}
var GZm,
  qZm,
  lAk = L({
    "redaction.ts"() {
      "use strict";

      E(), GZm = /https?:\/\/\S+/gi, qZm = /[)"'<>,.;:\]}]$/;
    }
  });
function cAk(t) {
  return t.length <= pis ? t : `${t.slice(0, pis)}\u2026 [truncated to ${pis} chars]`;
}
function uAk(t, e, n) {
  if (typeof e != "object" || e === null || VZm.test(t)) return t;
  const i = e,
    r = [];
  if (typeof i.gitErrorCode == "string" && i.gitErrorCode.length > 0 && r.push(`gitErrorCode=${i.gitErrorCode}`), typeof i.exitCode == "number" && Number.isFinite(i.exitCode) && r.push(`exitCode=${i.exitCode}`), r.length === 0) return t;
  let s = `${t}${zZm}${r.join(" ")}]`;
  return n?.includeStderr === !0 && typeof i.stderr == "string" && i.stderr.length > 0 && (s += `
--- git stderr ---
${cAk(aAk(i.stderr))}`), s;
}
var zZm,
  VZm,
  pis,
  dAk = L({
    "diagnostics.ts"() {
      E(), lAk(), zZm = " [git: ", VZm = / \[git: ([^\]]*)\]/, pis = 2048;
    }
  }),
  KZm = L({
    "exec-error.ts"() {
      "use strict";

      E(), dAk();
    }
  });
function hAk(t) {
  if (t instanceof QJa) return "EXEC_BACKEND_UNAVAILABLE";
  if (t instanceof Error && t.name === "AgentExecStreamStartTimeoutError") return "AGENT_EXEC_STREAM_START_TIMEOUT";
}