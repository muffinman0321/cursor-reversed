var Esh,
  Ish,
  f_o,
  xsh,
  Ash,
  Rsh,
  Msh,
  lJv,
  Dsh,
  CVt,
  Psh,
  Lsh = W({
    "gitExtensionRequestRecorder.js"() {
      "use strict";

      I(), ro(), Ct(), Esh = 2e3, Ish = 200, f_o = 4e3, xsh = 2e3, Ash = 60, Rsh = {
        settle: () => {}
      }, Msh = {
        enabled: !1,
        recentOps: [],
        aggregates: [],
        totalRequests: 0,
        inFlightCount: 0,
        settledCount: 0,
        errorCount: 0,
        spawnedGitProcessCount: 0,
        runningGitProcessCount: 0,
        series: [],
        startedAt: Date.now(),
        builtAt: Date.now(),
        revision: 0
      }, Dsh = class {
        constructor() {
          this.listeners = new Set(), this._onDidSettleOp = new be(), this.onDidSettleOp = this._onDidSettleOp.event, this.enabled = !1, this.nextId = 1, this.startedAt = Date.now(), this.recent = [], this.aggregates = new Map(), this.totalRequests = 0, this.inFlightCount = 0, this.settledCount = 0, this.errorCount = 0, this.spawnedGitProcessCount = 0, this.runningGitProcessCount = 0, this.series = [], this.bucketPeakInFlight = 0, this.bucketPeakRunning = 0, this.revision = 0, this.snapshot = Msh, this.subscribe = e => (this.listeners.add(e), () => {
            this.listeners.delete(e);
          }), this.getSnapshot = () => this.snapshot;
        }
        isEnabled() {
          return this.enabled;
        }
        setEnabled(e) {
          this.enabled !== e && (this.enabled = e, e ? (this.bucketPeakInFlight = this.inFlightCount, this.bucketPeakRunning = this.runningGitProcessCount, this.startSampling()) : (this.stopSampling(), this.series.length = 0, this.bucketPeakInFlight = 0, this.bucketPeakRunning = 0), this.flushNow());
        }
        begin(e, t, n) {
          if (!this.enabled) return Rsh;
          const i = {
            id: this.nextId++,
            op: e,
            args: sJv(t),
            workspaceId: n,
            caller: lJv,
            startedAt: Date.now(),
            startPerf: performance.now(),
            durationMs: void 0,
            status: "ongoing",
            settled: !1
          };
          this.recent.push(i), this.recent.length > Esh && this.recent.shift(), this.totalRequests++, this.inFlightCount++, this.bucketPeakInFlight = Math.max(this.bucketPeakInFlight, this.inFlightCount);
          const r = this.getOrCreateAggregate(e);
          return r.count++, r.inFlight++, this.scheduleFlush(), {
            settle: (s, o) => this.settle(i, s, o)
          };
        }
        setGitProcessStats(e) {
          const t = Number.isFinite(e.spawnedGitProcessCount) ? e.spawnedGitProcessCount : this.spawnedGitProcessCount,
            n = Number.isFinite(e.runningGitProcessCount) ? e.runningGitProcessCount : this.runningGitProcessCount;
          t === this.spawnedGitProcessCount && n === this.runningGitProcessCount || (this.spawnedGitProcessCount = t, this.runningGitProcessCount = n, this.bucketPeakRunning = Math.max(this.bucketPeakRunning, this.runningGitProcessCount), this.scheduleFlush());
        }
        settle(e, t, n) {
          if (e.settled) return;
          e.settled = !0;
          const i = Math.max(0, Math.round(performance.now() - e.startPerf));
          e.durationMs = i, e.status = t ? "success" : "error";
          const r = t ? void 0 : rJv(n);
          e.errorName = r, e.errorMessage = t ? void 0 : aJv(n), this.inFlightCount = Math.max(0, this.inFlightCount - 1), this.settledCount++, t || this.errorCount++;
          const s = this.getOrCreateAggregate(e.op);
          s.inFlight = Math.max(0, s.inFlight - 1), s.totalDurationMs += i, s.maxDurationMs = Math.max(s.maxDurationMs, i), t || s.errorCount++, this._onDidSettleOp.fire({
            op: e.op,
            caller: e.caller,
            durationMs: i,
            success: t,
            errorName: r,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            spawnedGitProcessCount: this.spawnedGitProcessCount,
            runningGitProcessCount: this.runningGitProcessCount
          }), this.scheduleFlush();
        }
        getOrCreateAggregate(e) {
          let t = this.aggregates.get(e);
          return t || (t = {
            op: e,
            count: 0,
            inFlight: 0,
            errorCount: 0,
            totalDurationMs: 0,
            maxDurationMs: 0
          }, this.aggregates.set(e, t)), t;
        }
        scheduleFlush() {
          this.flushHandle === void 0 && (this.flushHandle = setTimeout(() => {
            this.flushHandle = void 0, this.flushNow();
          }, Ish));
        }
        flushNow() {
          this.flushHandle !== void 0 && (clearTimeout(this.flushHandle), this.flushHandle = void 0), this.revision++;
          const e = [];
          for (let n = this.recent.length - 1; n >= 0; n--) {
            const i = this.recent[n];
            e.push({
              id: i.id,
              op: i.op,
              startedAt: i.startedAt,
              durationMs: i.durationMs,
              status: i.status,
              errorName: i.errorName,
              errorMessage: i.errorMessage,
              args: i.args,
              workspaceId: i.workspaceId,
              caller: i.caller
            });
          }
          const t = [];
          for (const n of this.aggregates.values()) {
            const i = n.count - n.inFlight;
            t.push({
              op: n.op,
              count: n.count,
              inFlight: n.inFlight,
              errorCount: n.errorCount,
              totalDurationMs: n.totalDurationMs,
              maxDurationMs: n.maxDurationMs,
              avgDurationMs: i > 0 ? Math.round(n.totalDurationMs / i) : 0
            });
          }
          t.sort((n, i) => i.count - n.count), this.snapshot = {
            enabled: this.enabled,
            recentOps: e,
            aggregates: t,
            totalRequests: this.totalRequests,
            inFlightCount: this.inFlightCount,
            settledCount: this.settledCount,
            errorCount: this.errorCount,
            spawnedGitProcessCount: this.spawnedGitProcessCount,
            runningGitProcessCount: this.runningGitProcessCount,
            series: this.series.slice(),
            startedAt: this.startedAt,
            builtAt: Date.now(),
            revision: this.revision
          };
          for (const n of this.listeners) n();
          this.updateTick();
        }
        updateTick() {
          const e = this.enabled && this.inFlightCount > 0;
          e && this.tickHandle === void 0 ? this.tickHandle = rn.setInterval(() => this.flushNow(), 500) : !e && this.tickHandle !== void 0 && (rn.clearInterval(this.tickHandle), this.tickHandle = void 0);
        }
        startSampling() {
          this.sampleHandle === void 0 && (this.sampleHandle = rn.setInterval(() => this.sampleSeries(), xsh));
        }
        stopSampling() {
          this.sampleHandle !== void 0 && (rn.clearInterval(this.sampleHandle), this.sampleHandle = void 0);
        }
        sampleSeries() {
          this.enabled && (this.series.push({
            t: Date.now(),
            inFlight: this.bucketPeakInFlight,
            running: this.bucketPeakRunning
          }), this.series.length > Ash && this.series.shift(), this.bucketPeakInFlight = this.inFlightCount, this.bucketPeakRunning = this.runningGitProcessCount, this.flushNow());
        }
      }, CVt = new Dsh(), Psh = new Set(["getGitProcessStats"]);
    }
  }),
  gnt,
  iXi,
  c0t = W({
    "cursorExtensionIsolationService.js"() {
      "use strict";

      I(), Xn(), Mn(), nt(), jr(), gnt = vn("cursorExtensionIsolationService"), iXi = class {
        constructor(e, t) {
          const n = !!e.isGlass;
          this._isolationEnabled = !n;
          const i = `[CursorExtensionIsolationService] Extension isolation is ${this._isolationEnabled ? "enabled" : "disabled"}` + (n ? " (forced disabled in glass mode)" : "");
          t.info(i);
        }
        getCursorExtensionsIsolationEnabled() {
          return this._isolationEnabled;
        }
      }, iXi = re([C(0, nr), C(1, Gn)], iXi), un(gnt, iXi, 0);
    }
  });
function uJv(e) {
  return Nsh.test(e);
}
var Gk,
  Nsh,
  rXi,
  B0 = W({
    "gitContextService.js"() {
      "use strict";

      I(), nt(), we(), gn(), lc(), Mn(), Lsh(), di(), Qt(), Nu(), Ct(), Nd(), c0t(), Gk = vn("gitContextService"), Nsh = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/, rXi = class extends Ee {
        constructor(e, t, n) {
          super(), this._workspaceContextService = e, this._lifecycleService = t, this._gitContextprovider = void 0, this._gitIgnoreProvider = void 0, this._extensionIsolationEnabled = !1, this._onDidRunGitStatus = this._register(new be()), this.onDidRunGitStatus = this._onDidRunGitStatus.event, this._onDidGitPush = this._register(new be()), this.onDidGitPush = this._onDidGitPush.event, this._onDidGitCommit = this._register(new be()), this.onDidGitCommit = this._onDidGitCommit.event, this._onDidGitHeadChange = this._register(new be()), this.onDidGitHeadChange = this._onDidGitHeadChange.event, this._onDidChangeGitContextProvider = this._register(new be()), this.onDidChangeGitContextProvider = this._onDidChangeGitContextProvider.event, this._onDidChangeCachedBranch = this._register(new be()), this.onDidChangeCachedBranch = this._onDidChangeCachedBranch.event, this._cachedCurrentBranchByCwd = new Map(), this._branchRefreshesInFlight = new Map(), this._pendingRefreshBranchCacheKeys = new Set(), this._fullCommitCacheByKey = new ug(128), this._commitMetadataCacheByKey = new ug(256), this._register(en(() => {
            this._providerReady?.cancel();
          })), this._extensionIsolationEnabled = n.getCursorExtensionsIsolationEnabled(), this._register(this.onDidGitHeadChange(i => {
            this._refreshCachedBranch({
              cwd: i
            });
          }));
        }
        _toBranchCacheKey(e) {
          return e?.trim() || "__default__";
        }
        _normalizeBranchCwd(e) {
          const t = e?.trim();
          return t || void 0;
        }
        getCachedCurrentBranch(e) {
          return this._cachedCurrentBranchByCwd.get(this._toBranchCacheKey(e?.cwd));
        }
        async getOrFetchCurrentBranch(e) {
          const t = this._toBranchCacheKey(e?.cwd),
            n = this._branchRefreshesInFlight.get(t);
          return n ? (await n, this._cachedCurrentBranchByCwd.get(t)) : this._cachedCurrentBranchByCwd.has(t) ? this._cachedCurrentBranchByCwd.get(t) : (await this._refreshCachedBranch(e), this._cachedCurrentBranchByCwd.get(t));
        }
        refreshCurrentBranch(e) {
          return this._refreshCachedBranch(e);
        }
        async _refreshCachedBranch(e) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          const t = this._normalizeBranchCwd(e?.cwd),
            n = this._toBranchCacheKey(t),
            i = this._branchRefreshesInFlight.get(n);
          if (i) return this._pendingRefreshBranchCacheKeys.add(n), i;
          const r = new $p();
          this._branchRefreshesInFlight.set(n, r.p);
          try {
            const s = await this.getCurrentBranch(t ? {
                cwd: t
              } : void 0).catch(() => {}),
              o = this._cachedCurrentBranchByCwd.get(n),
              a = this._cachedCurrentBranchByCwd.has(n);
            if (s === void 0) {
              a && (this._cachedCurrentBranchByCwd.delete(n), this._onDidChangeCachedBranch.fire({
                cwd: t,
                branch: s
              }));
              return;
            }
            (!a || s !== o) && (this._cachedCurrentBranchByCwd.set(n, s), this._onDidChangeCachedBranch.fire({
              cwd: t,
              branch: s
            }));
          } finally {
            this._branchRefreshesInFlight.get(n) === r.p && this._branchRefreshesInFlight.delete(n), r.complete(), this._pendingRefreshBranchCacheKeys.has(n) && (this._pendingRefreshBranchCacheKeys.delete(n), this._refreshCachedBranch({
              cwd: t
            }));
          }
        }
        async getSubmodules(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getSubmodules(e);
        }
        async waitForGitContextProvider(e) {
          if (this._gitContextprovider) return;
          const t = this._whenProviderReady();
          if (e === void 0) {
            await t;
            return;
          }
          if (await op(t, e), !this._gitContextprovider) throw new Error(`Timed out waiting for git context provider after ${e}ms`);
        }
        _whenProviderReady() {
          return this._gitContextprovider ? Promise.resolve() : (this._providerReady === void 0 && (this._providerReady = new $p()), this._providerReady.p);
        }
        async getGitFileBlameWithAbsolutePath(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const i = this._workspaceContextService.asRelativePath(Ae.file(e));
          return this.getGitFileBlameWithRelativePath(i, t, n);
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
        registerGitContextProvider(e) {
          this._gitContextprovider = cJv(e, () => this._workspaceContextService.getWorkspace().id), this._providerReady?.complete(), this._providerReady = void 0, this._refreshCachedBranch(), this._onDidChangeGitContextProvider.fire(!0);
        }
        unregisterGitContextProvider() {
          const e = this._gitContextprovider !== void 0;
          this._gitContextprovider = void 0, this._fullCommitCacheByKey.clear(), this._commitMetadataCacheByKey.clear(), e && this._onDidChangeGitContextProvider.fire(!1);
        }
        registerGitIgnoreProvider(e) {
          this._gitIgnoreProvider = e;
        }
        unregisterGitIgnoreProvider() {
          this._gitIgnoreProvider = void 0;
        }
        async searchAllCommits(e) {
          if (!this._gitContextprovider) throw new Error("No commit search provider registered");
          return this._gitContextprovider.getCommits(e);
        }
        async getFullCommit(e, t) {
          const n = this._gitContextprovider;
          if (!n) throw new Error("No full commit provider registered");
          const i = `${t?.trim() ?? ""}\0${e}`,
            r = this._fullCommitCacheByKey.get(i);
          if (r) return r;
          const s = n.getFullCommit(e, t).then(o => (o === void 0 && this._fullCommitCacheByKey.delete(i), o), o => {
            throw this._fullCommitCacheByKey.delete(i), o;
          });
          return this._fullCommitCacheByKey.set(i, s), s;
        }
        async getCommitMetadataOnly(e, t) {
          const n = this._gitContextprovider;
          if (!n) throw new Error("No commit metadata provider registered");
          const i = () => n.getCommitMetadataOnly ? n.getCommitMetadataOnly(e, t) : n.getFullCommit(e, t);
          if (!uJv(e)) return i();
          const r = `${t?.trim() ?? ""}\0${e}`,
            s = this._commitMetadataCacheByKey.get(r);
          if (s) return s;
          const o = i().then(a => (a === void 0 && this._commitMetadataCacheByKey.delete(r), a), a => {
            throw this._commitMetadataCacheByKey.delete(r), a;
          });
          return this._commitMetadataCacheByKey.set(r, o), o;
        }
        async getSingleFileDiff(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          if (this._gitContextprovider.getSingleFileDiff) return this._gitContextprovider.getSingleFileDiff(e, t, n);
        }
        async getFullCommitProto(e) {
          const t = await this.getFullCommit(e);
          if (t) return new ELe({
            sha: t.sha,
            message: t.message,
            description: t.description,
            diff: t.diff.map(n => ({
              from: n.from,
              to: n.to,
              chunks: n.chunks.map(i => ({
                content: i.content,
                lines: i.changes.map(r => r.content)
              }))
            })),
            author: t.author,
            date: t.date
          });
        }
        async searchAllPrs(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getPullRequests(e, t);
        }
        async getFullPr(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider?.getFullPullRequest(e, t, n);
        }
        async getEarlyCommitHash() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getEarlyCommitHash();
        }
        async getIssues(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getIssues(e, t);
        }
        async getFullIssue(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFullIssue(e, t);
        }
        async getBranchDiff(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchDiff({
            ...e,
            cwd: e?.cwd?.fsPath
          });
        }
        async getGitRoot(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitRoot(e);
        }
        async getWorktreeSourceRepoRoot(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          try {
            const t = await this.executeGitCommand(e, ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
              caller: "GitContextService.getWorktreeSourceRepoRoot"
            });
            if (!t || !t.trim()) return;
            const n = o => o.replace(/\\/g, "/").replace(/\/+$/, ""),
              i = n(t.trim());
            if (!i.endsWith("/.git")) return;
            const r = i.substring(0, i.length - 5),
              s = n(e);
            return r === s ? void 0 : r;
          } catch {
            return;
          }
        }
        async detachHead(e) {
          await this.executeGitCommand(e, ["checkout", "--detach"], {
            caller: "GitContextService.detachHead"
          });
        }
        async checkoutAndPull(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.checkoutAndPull(e, t);
        }
        async checkoutAndFastForward(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.checkoutAndFastForward(e);
        }
        async getDiffRaw() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getDiffRaw();
        }
        async getLastCommit() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getLastCommit();
        }
        async getLastCommits(e, t = 0, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getLastCommits(e, t, void 0, n);
        }
        async getDiff(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getDiff(e);
        }
        async getGitDiff(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCurrentDiff({
            cwd: e
          });
        }
        async getDiffFilesPatch(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getDiffFilesPatch(e);
        }
        async resolveGitRevision(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.resolveGitRevision(e);
        }
        async getUntrackedFilePatch(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getUntrackedFilePatch(e);
        }
        async getDiffFileEntries(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getDiffFileEntries(e);
        }
        async getGitStatusRaw() {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitStatusRaw();
        }
        async getGitLineBlameWithRelativePath(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitLineBlame(e, t, n);
        }
        async getGitLineBlameWithAbsolutePath(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const i = this._workspaceContextService.asRelativePath(Ae.file(e));
          return this.getGitLineBlameWithRelativePath(i, t, n);
        }
        async getGitFileBlameWithRelativePath(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitFileBlame(e, t, n);
        }
        async getGitFileLineBlameWithRelativePath(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitFileLineBlame(e, t);
        }
        async getGitFileLineBlameWithAbsolutePath(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          const n = this._workspaceContextService.asRelativePath(Ae.file(e));
          return this.getGitFileLineBlameWithRelativePath(n, t);
        }
        async getGitUpstreamURL(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitUpstreamURL(e);
        }
        async getFileContentAtRef(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFileContentAtRef(e, t, n);
        }
        async getFileContentForDiffScope(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getFileContentForDiffScope(e);
        }
        async getCommitRawByCommitHash(e, t, n, i, r) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCommitRawByCommitHash(e, t, n, i, r);
        }
        async getCommitDetails(e, t, n, i) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCommitDetails(e, t, n, i);
        }
        async createWorktree(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.createWorktree(e, t);
        }
        async createWorktreeWithBranch(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.createWorktreeWithBranch(e);
        }
        async stageFiles(e) {
          if (e.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.stageFiles(e);
          }
        }
        async unstageFiles(e) {
          if (e.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.unstageFiles(e);
          }
        }
        async unstageAllChanges(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.unstageAllChanges(e);
        }
        async restoreFiles(e) {
          if (e.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.restoreFiles(e);
          }
        }
        async restoreStagedAndWorkingFiles(e) {
          if (e.filePaths.length !== 0) {
            if (!this._gitContextprovider) throw new Error("No git context provider registered");
            return await this._gitContextprovider.restoreStagedAndWorkingFiles(e);
          }
        }
        async hardReset(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.hardReset(e);
        }
        async resolveSubmoduleCommitShas(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.resolveSubmoduleCommitShas(e);
        }
        async getRevListCount(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getRevListCount(e);
        }
        async getMergedInTips(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getMergedInTips(e);
        }
        async generateWorktreePath() {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.generateUniqueWorktreePath();
        }
        async removeWorktree(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.removeWorktree(e, t);
        }
        async stageAllChanges(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.stageAllChanges(e);
        }
        async commitChanges(e, t) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.commitChanges(e, t);
        }
        async pushBranch(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.pushBranch(e, t, n);
        }
        async getFilenamesInCommit(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getFilenamesInCommit(e);
        }
        async getFilesChangedSinceCommit(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getFilesChangedSinceCommit(e, t, n);
        }
        async getCurrentBranch(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getCurrentBranch(e);
        }
        async hasUnpushedCommits(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.hasUnpushedCommits(e);
        }
        async getClosestRemoteRef(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getClosestRemoteRef(e);
        }
        async getDefaultBranch(e) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getDefaultBranch(e);
        }
        async getGitUser(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getGitUser(e);
        }
        async getAllBranchNames(e) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getAllBranchNames(e);
        }
        async getRemoteNames(e) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return;
          }
          return await this._gitContextprovider?.getRemoteNames(e);
        }
        async createAndCheckoutBranch(e) {
          if (!this._gitContextprovider) try {
            await this.waitForGitContextProvider(1e4);
          } catch {
            return {
              status: "failed"
            };
          }
          return (await this._gitContextprovider?.createAndCheckoutBranch(e)) ?? {
            status: "failed"
          };
        }
        async getBranchDivergenceStatus(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchDivergenceStatus(e);
        }
        async getUserCommits(e, t) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getUserCommits(e, t);
        }
        async getMergeBase(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getMergeBase(e);
        }
        async revertFile(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.revertFile(e, t, n);
        }
        async getUntrackedFiles(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getUntrackedFiles(e);
        }
        async areFilesCheckedInToRemote(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.areFilesCheckedInToRemote(e);
        }
        async getBranchPullRequests(e) {
          if (!this._gitContextprovider) throw new Error("No full commit provider registered");
          return await this._gitContextprovider.getBranchPullRequests(e);
        }
        async gitFetch(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.gitFetch(e);
        }
        async generateAndApplyPatch(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.generateAndApplyPatch(e, t, n);
        }
        async executeGitCommand(e, t, n) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.executeGitCommand(e, t, n);
        }
        async createTempIndexFile() {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.createTempIndexFile();
        }
        async deleteTempIndexFile(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.deleteTempIndexFile(e);
        }
        async getGitTelemetryAttributes(e) {
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.getGitTelemetryAttributes(e);
        }
        async getGitProcessStats() {
          return this._gitContextprovider?.getGitProcessStats ? await this._gitContextprovider.getGitProcessStats() : {
            spawnedGitProcessCount: 0,
            runningGitProcessCount: 0
          };
        }
        async areIgnored(e) {
          if (this._extensionIsolationEnabled) {
            if (!this._gitIgnoreProvider) throw new Error("No git ignore provider registered");
            return await this._gitIgnoreProvider.areIgnored(e);
          }
          if (!this._gitContextprovider) throw new Error("No git context provider registered");
          return await this._gitContextprovider.areIgnored(e);
        }
        async isGithubRepo() {
          return this._gitContextprovider ? await this._gitContextprovider.isGithubRepo() : !1;
        }
      }, rXi = re([C(0, ei), C(1, Ed), C(2, gnt)], rXi), un(Gk, rXi, 1);
    }
  });
function k3n(e, t) {
  w3n.push(e);
  try {
    return t();
  } finally {
    w3n.pop();
  }
}
function dJv() {
  return w3n[w3n.length - 1];
}
function hJv(e, t) {
  C3n.push(e);
  try {
    return t();
  } finally {
    C3n.pop();
  }
}
function pJv() {
  return C3n[C3n.length - 1];
}
var w3n,
  C3n,
  T3n = W({
    "jsonStringifyContext.js"() {
      "use strict";

      I(), Fo(), w3n = [], C3n = [];
    }
  }),
  Osh,
  mJv = W({
    "agent-host-interaction-projection.ts"() {
      "use strict";

      I(), Osh = class {
        constructor() {
          this.requested = new Set(), this.resolved = new Set(), this.pending = new Map(), this.active = new Set();
        }
        observeRequest(e) {
          return this.requested.add(e), this.reconcile([e]);
        }
        observeResolution(e) {
          return this.resolved.add(e), this.reconcile([e]);
        }
        replacePending(e) {
          const t = new Set(this.pending.keys());
          this.pending.clear();
          for (const n of e) this.pending.set(n.interactionId, n), t.add(n.interactionId);
          return this.reconcile(t);
        }
        clearPending() {
          return this.replacePending([]);
        }
        reconcile(e) {
          const t = [];
          for (const n of e) {
            const i = this.pending.get(n),
              r = i !== void 0 && this.requested.has(n) && !this.resolved.has(n);
            r && !this.active.has(n) ? (this.active.add(n), t.push({
              case: "activate",
              interaction: i
            })) : !r && this.active.delete(n) && t.push({
              case: "deactivate",
              interactionId: n
            });
          }
          return t;
        }
      };
    }
  }),
  Fsh,
  Bsh = W({
    "checkpoint-controller.ts"() {
      "use strict";

      I(), Np(), Fsh = class {
        constructor(e, t, n) {
          this.checkpointStream = e, this.checkpointHandler = t, this.ctx = n;
        }
        async run() {
          var e = [];
          try {
            const r = YJ(e, qv(this.ctx.withName("CheckpointController.run"))).ctx,
              s = [];
            for await (const o of this.checkpointStream) s.push(this.checkpointHandler.handleCheckpoint(r, o.checkpoint, o.metadata));
            await Promise.all(s);
          } catch (i) {
            var t = i,
              n = !0;
          } finally {
            kfe(e, t, n);
          }
        }
      };
    }
  }),
  Ush = W({
    "agent-skill-metadata.ts"() {
      "use strict";

      I(), Dwt();
    }
  }),
  gJv = W({
    "agent-skill-parse-error.ts"() {
      "use strict";

      I();
    }
  }),
  fJv = W({
    "agent-skill-warnings.ts"() {
      "use strict";

      I(), Ush();
    }
  });
function vJv(e) {
  let t = e.length;
  for (; t > 0 && Hsh.test(e.slice(t - 1, t));) t -= 1;
  return {
    url: e.slice(0, t),
    wrappers: e.slice(t)
  };
}