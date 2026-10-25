var WcI = 6,
  z2b = 25,
  V2b = 50,
  GcI = 1,
  bzc = 1024 * 1024 * 1024,
  K2b = "worktree.cleanupLastRunAtMs",
  wXs = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.worktreeManagerService = t, this.configurationService = e, this.hostService = n, this.instantiationService = i, this.storageService = r, this.logService = s;
    }
    getLastRunAtMs() {
      const t = this.storageService.getNumber(K2b, -1);
      return t === void 0 || Number.isNaN(t) ? void 0 : t;
    }
    getCleanupIntervalHours() {
      const t = this.configurationService.getValue(P0r);
      return typeof t != "number" || Number.isNaN(t) ? WcI : Math.max(GcI, t);
    }
    async performCleanup(t) {
      const {
          leaseReason: e,
          logPrefix: n
        } = t,
        i = await this.acquireCleanupLease(e, n);
      if (i === "busy") return this.logService.info(`${n} Skipping cleanup because another window already holds the cleanup lease`), {
        leaseBusy: !0
      };
      this.logService.debug(`${n} Scanning for worktrees to delete`);
      try {
        const r = await this.performCombinedCleanup(n);
        return this.recordSuccessfulRun(), {
          leaseBusy: !1,
          stats: r
        };
      } finally {
        i && (await i.service.releaseCleanupLease(i.leaseId));
      }
    }
    recordSuccessfulRun() {
      this.storageService.store(K2b, Date.now(), -1, 1);
    }
    async performCombinedCleanup(t) {
      const e = this.getMaxWorktreeCount(),
        n = this.getGlobalMaxSizeBytes();
      try {
        await this.worktreeManagerService.rediscoverWorktreesNow();
      } catch (c) {
        this.logService.warn(`${t} Rediscovery before cleanup failed; proceeding with already-tracked worktrees`, c);
      }
      const i = await this.worktreeManagerService.listWorktrees(),
        r = new Set();
      for (const c of i) jls(c) && r.add(o9(c.path));
      const s = r.size,
        o = s > e,
        a = n > 0;
      if (o || this.logService.debug(`${t} No count-based cleanup needed (${s} eligible worktrees, limit: ${e} total)`), a || this.logService.debug(`${t} Global size cleanup disabled by configuration`), !o && !a) return;
      if (o) {
        const u = s - e + $ls;
        this.logService.info(`${t} Starting combined cleanup: ${s} eligible worktrees exceed the global limit of ${e} (will trim ~${u}); enforcing global size cap afterwards`);
      }
      const l = await this.worktreeManagerService.cleanupWorktrees({
        maxCount: e,
        maxTotalSizeBytes: a ? n : void 0,
        prefetchedWorktrees: i,
        dryRun: !1
      });
      return this.logCleanupOutcome(t, "combined cleanup", l), l;
    }
    logCleanupOutcome(t, e, n) {
      (n.removed > 0 || n.errors.length > 0) && this.logService.info(`${t} ${e} completed: removed ${n.removed} worktrees, freed ${n.bytesFreed} bytes, ${n.errors.length} errors`);
    }
    getMaxWorktreeCount() {
      const t = this.configurationService.getValue(M0r);
      if (typeof t != "number" || Number.isNaN(t)) return z2b;
      const e = Math.floor(t);
      return e >= 1 ? e : z2b;
    }
    getGlobalMaxSizeBytes() {
      const t = this.configurationService.getValue(D0r);
      return typeof t != "number" || Number.isNaN(t) ? V2b * bzc : t === 0 ? 0 : t > 0 ? t * bzc : V2b * bzc;
    }
    async acquireCleanupLease(t, e) {
      const n = this.getWorktreeCleanupMainService(e);
      if (!n) return;
      const i = await n.tryAcquireCleanupLeaseForOwner(this.getCleanupOwner(), t);
      return i === void 0 ? "busy" : {
        leaseId: i,
        service: n
      };
    }
    getCleanupOwner() {
      const t = this.hostService.cursorGetMainWindowId();
      return !Number.isFinite(t) || t < 0 ? "worktree-cleanup-unknown-window" : kXs(t);
    }
    getWorktreeCleanupMainService(t) {
      if (this.worktreeCleanupMainService === void 0) try {
        this.worktreeCleanupMainService = this.instantiationService.invokeFunction(e => e.get(_zc));
      } catch (e) {
        this.worktreeCleanupMainService = null, this.logService.trace(`${t} WorktreeCleanupMainService not available; cleanup lease coordination disabled`, e);
      }
      return this.worktreeCleanupMainService ?? void 0;
    }
  };
wXs = Ae([F(0, JB), F(1, fi), F(2, Ec), F(3, _n), F(4, yi), F(5, Ni)], wXs);
var Y2b = 3e4,
  qcI = 500;
function zcI(t) {
  const {
    intervalMs: e,
    lastRunAtMs: n,
    nowMs: i
  } = t;
  return n === void 0 || Number.isNaN(n) || n > i ? !0 : i - n >= e;
}
var yzc = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.cronService = e, this.configurationService = n, this.instantiationService = i, this.worktreeManagerService = r, this.logService = s, this.taskDisposable = this._register(new ei()), this.catchupTimer = this._register(new ZE()), this.postCreateScheduler = this._register(new Wu(() => this.runPostCreateCleanup(), qcI)), this.cleanupTask = this._register(this.instantiationService.createInstance(wXs)), this._register(this.worktreeManagerService.onDidCreateWorktree(() => {
      this.postCreateScheduler.schedule();
    })), t.when(3).then(() => {
      this.updateCleanupTask(), this._register(this.configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration(P0r) && this.updateCleanupTask();
      }));
    });
  }
  runPostCreateCleanup() {
    const t = this.cleanupTask.getMaxWorktreeCount(),
      e = this.worktreeManagerService.countCleanupEligibleWorktreesFromMetadata();
    if (e <= t) {
      this.logService.debug(`[WorktreeCleanupCron] Skipping post-create cleanup: ${e} eligible worktrees within the global cap of ${t}`);
      return;
    }
    this.logService.info(`[WorktreeCleanupCron] Running post-create cleanup: ${e} eligible worktrees exceed the global cap of ${t}`), this.cleanupTask.performCleanup({
      leaseReason: "post-create-worktree-cleanup",
      logPrefix: "[WorktreeCleanupCron]"
    }).catch(n => {
      this.logService.error("[WorktreeCleanupCron] Error during post-create cleanup:", n);
    });
  }
  updateCleanupTask() {
    const t = this.cleanupTask.getCleanupIntervalHours();
    this.logService.info(`[WorktreeCleanupCron] Registering cleanup task with interval of ${t} hours`), this.registerCleanupTask(t);
  }
  registerCleanupTask(t) {
    this.taskDisposable.clear(), this.catchupTimer.cancel();
    const e = t * 60 * 60 * 1e3,
      n = {
        id: "worktree-cleanup-task",
        intervalMs: e,
        execute: async () => {
          try {
            this.logService.info(`[WorktreeCleanupCron] Running scheduled worktree cleanup (interval: ${t}h)`), await this.cleanupTask.performCleanup({
              leaseReason: "scheduled-worktree-cleanup",
              logPrefix: "[WorktreeCleanupCron]"
            });
          } catch (i) {
            this.logService.error("[WorktreeCleanupCron] Error during cleanup:", i);
          }
        }
      };
    this.taskDisposable.value = this.cronService.registerTask(n), this.logService.info(`[WorktreeCleanupCron] Cleanup task registered with interval of ${t} hours (${e}ms)`), this.maybeScheduleStartupCatchup(e);
  }
  maybeScheduleStartupCatchup(t) {
    const e = this.cleanupTask.getLastRunAtMs(),
      n = Date.now();
    if (!zcI({
      intervalMs: t,
      lastRunAtMs: e,
      nowMs: n
    })) {
      const r = e !== void 0 ? n - e : 0;
      this.logService.debug(`[WorktreeCleanupCron] Skipping startup catch-up: last run ${Math.round(r / 1e3)}s ago (interval ${Math.round(t / 1e3)}s)`);
      return;
    }
    const i = e === void 0 ? "no recorded run" : e > n ? "recorded run is in the future (clock skew)" : `last run ${Math.round((n - e) / 1e3)}s ago`;
    this.logService.info(`[WorktreeCleanupCron] Scheduling startup catch-up cleanup in ${Y2b}ms (${i}; interval ${Math.round(t / 1e3)}s)`), this.catchupTimer.cancelAndSet(async () => {
      try {
        this.logService.info("[WorktreeCleanupCron] Running startup catch-up worktree cleanup"), await this.cleanupTask.performCleanup({
          leaseReason: "startup-catchup-worktree-cleanup",
          logPrefix: "[WorktreeCleanupCron]"
        });
      } catch (r) {
        this.logService.error("[WorktreeCleanupCron] Error during startup catch-up cleanup:", r);
      }
    }, Y2b);
  }
};
yzc = Ae([F(0, Cp), F(1, MKi), F(2, fi), F(3, _n), F(4, JB), F(5, Ni)], yzc), Cn(MKi, gzc, 1), Ui.as(gf.Workbench).registerWorkbenchContribution(vzc, 3, {
  disableInGlass: !0
}), Ui.as(gf.Workbench).registerWorkbenchContribution(yzc, 3), E(), Lt(), ss(), Wm(), A_(), Un(), kt(), Gs(), To(), sa(), FO(), E(), Ve(), Xi(), wr(), ul(), FO();
var Szc = class extends at {
  constructor(t, e, n, i) {
    super(), this.workspaceContextService = t, this.worktreeManagerService = e, this.agentRepositoryService = n, this.logService = i, this.agentStatusSubscriptions = this._register(new ua()), this.lastSeenAgentStatus = new Map();
    for (const r of this.workspaceContextService.getWorkspace().folders) this.touchPath(r.uri.fsPath);
    this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(r => {
      for (const s of r.added) this.touchPath(s.uri.fsPath);
    })), this.wireAgentActivityTracking();
  }
  touchPath(t) {
    this.worktreeManagerService.touchWorktree(t).catch(e => {
      this.logService.debug(`[WorktreeAccessTracker] touchWorktree failed for ${t}`, e);
    });
  }
  wireAgentActivityTracking() {
    this.agentRepositoryService.whenLocalAgentScanComplete.then(() => {
      if (this._store.isDisposed) return;
      const t = this.agentRepositoryService.agents;
      this._register(t.onChange(e => this.syncAgentSubscriptions(e))), this.syncAgentSubscriptions(t.value);
    }).catch(t => {
      this.logService.debug("[WorktreeAccessTracker] agent repository never became ready; skipping per-message touch tracking", t);
    });
  }
  syncAgentSubscriptions(t) {
    const e = new Set();
    for (const n of t) {
      if (e.add(n.id), this.agentStatusSubscriptions.has(n.id)) continue;
      this.lastSeenAgentStatus.set(n.id, n.status.value);
      const i = n.status.onChange(r => {
        const s = this.lastSeenAgentStatus.get(n.id);
        if (this.lastSeenAgentStatus.set(n.id, r), r !== "in_progress" || s === "in_progress") return;
        const o = n.location?.value;
        o?.type === "worktree" && this.touchPath(o.worktreePath);
      });
      this.agentStatusSubscriptions.set(n.id, i);
    }
    for (const n of [...this.agentStatusSubscriptions.keys()]) e.has(n) || (this.agentStatusSubscriptions.deleteAndDispose(n), this.lastSeenAgentStatus.delete(n));
  }
};
Szc = Ae([F(0, kr), F(1, JB), F(2, oa), F(3, Ni)], Szc), E(), Ve(), Xi(), wr(), ul(), FO(), zOn();
var VcI = 3e4,
  kzc = class extends at {
    constructor(t, e, n, i) {
      super(), this.agentRepositoryService = t, this.worktreeManagerService = e, this.workspaceContextService = n, this.logService = i, this.pendingRemovals = this._register(new ua()), this._register(this.agentRepositoryService.onDidArchiveAgent(({
        agentId: r
      }) => {
        this.scheduleRemoval(r);
      })), this._register(this.agentRepositoryService.onDidUnarchiveAgent(({
        agentId: r
      }) => {
        this.pendingRemovals.deleteAndDispose(r);
      }));
    }
    scheduleRemoval(t) {
      const n = this.agentRepositoryService.getAgentHeader(t)?.location?.value;
      if (n?.type !== "worktree" || n.ownership !== "cursor-managed" || n.retentionPolicy === "permanent") return;
      const i = n.worktreePath;
      if (this.isOpenWorkspaceFolder(i)) {
        this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: currently open as a workspace folder`);
        return;
      }
      if (this.hasNonArchivedAgentForWorktree(i, t)) {
        this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: another non-archived agent still uses it`);
        return;
      }
      this.pendingRemovals.deleteAndDispose(t);
      let r = !1;
      const s = setTimeout(() => {
          if (r = !0, this.pendingRemovals.deleteAndDispose(t), this.isOpenWorkspaceFolder(i)) {
            this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: opened as a workspace folder during the grace window`);
            return;
          }
          if (this.hasNonArchivedAgentForWorktree(i, t)) {
            this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: another non-archived agent started using it during the grace window`);
            return;
          }
          this.worktreeManagerService.removeWorktree(i).catch(a => {
            this.logService.warn(`[WorktreeArchiveCleanup] removeWorktree failed for ${i}`, a);
          });
        }, VcI),
        o = On(() => {
          r || clearTimeout(s);
        });
      this.pendingRemovals.set(t, o);
    }
    hasNonArchivedAgentForWorktree(t, e) {
      const n = o9(t);
      for (const i of this.agentRepositoryService.agents.value) {
        if (i.id === e || i.isArchived.value) continue;
        const r = i.location?.value;
        if (r?.type === "worktree" && o9(r.worktreePath) === n) return !0;
      }
      return !1;
    }
    isOpenWorkspaceFolder(t) {
      const e = o9(t);
      for (const n of this.workspaceContextService.getWorkspace().folders) if (o9(n.uri.fsPath) === e) return !0;
      return !1;
    }
  };
kzc = Ae([F(0, oa), F(1, JB), F(2, kr), F(3, Ni)], kzc), E(), _a(), Xn(), Ve(), fs(), Xi(), j1(), wr(), kt(), er(), qt(), Yi(), Sn(), Gl(), sh(), FO(), E(), Sn(), fs(), Xi(), FO(), j1(), wr(), kt(), E(), Gl(), E(), Gl();
function KcI(t, e) {
  const n = qN(t),
    i = qN(e);
  if (n === i) return !0;
  const r = i.endsWith(yS) ? i : `${i}${yS}`;
  return n.startsWith(r);
}
async function YcI(t, e, n) {
  let i;
  try {
    i = qN(await e.realpath(t));
  } catch (s) {
    if (QcI(s)) return 0;
    i = qN(t);
  }
  try {
    const s = await e.stat(i);
    if (!s.isDirectory) return s.size;
  } catch (s) {
    return n(i, s), 0;
  }
  return wzc(i, new Set([i]), i, e, n);
}
async function wzc(t, e, n, i, r) {
  let s = 0,
    o;
  try {
    o = await i.readDirectory(t);
  } catch (a) {
    return r(t, a), 0;
  }
  for (const a of o) {
    if (a.name === ".git") continue;
    const l = MT(t, a.name);
    if (a.isSymbolicLink) {
      s += await XcI(l, e, n, i, r);
      continue;
    }
    if (!e.has(l)) if (e.add(l), a.isDirectory) s += await wzc(l, e, n, i, r);else try {
      s += (await i.stat(l)).size;
    } catch (c) {
      r(l, c);
    }
  }
  return s;
}
async function XcI(t, e, n, i, r) {
  let s;
  try {
    s = qN(await i.realpath(t));
  } catch (o) {
    return r(t, o), 0;
  }
  if (!KcI(s, n) || e.has(s)) return 0;
  e.add(s);
  try {
    const o = await i.stat(s);
    return o.isDirectory ? wzc(s, e, n, i, r) : o.size;
  } catch (o) {
    return r(s, o), 0;
  }
}
function QcI(t) {
  return typeof t == "object" && t !== null && "code" in t && t.code === "ENOENT";
}
function ZcI(t) {
  let e = t.trim();
  if (e.startsWith("https://") && (e = e.substring(8)), e.startsWith("http://") && (e = e.substring(7)), e.startsWith("ssh://") && (e = e.substring(6).replace(/:(?!\d+\/)/u, "/")), e.includes("@")) {
    const n = e.split("@");
    n.length > 1 && (e = n[1].replace(/:(?!\d+\/)/u, "/"));
  }
  return e.endsWith(".git") && (e = e.substring(0, e.length - 4)), e;
}
var Sjn = class {
  constructor(t, e, n, i, r, s) {
    this.info = t, this.fileService = e, this.gitContextService = n, this.logService = i, this.workspaceContextService = r, this.instantiationService = s, this.uri = this.uriFromFsPathUsingWorkspaceBase(t.path), this._branchName = t.branchName;
  }
  uriFromFsPathUsingWorkspaceBase(t) {
    const e = this.workspaceContextService.getWorkspace().folders[0]?.uri;
    if (!e || e.scheme === "file") return st.file(t);
    const n = t.replace(/\\/g, "/"),
      i = n.startsWith("/") ? n : "/" + n;
    return st.from({
      scheme: e.scheme,
      authority: e.authority,
      path: i
    });
  }
  get path() {
    return this.info.path;
  }
  get commitHash() {
    return this.info.commitHash;
  }
  get createdAt() {
    return this.info.createdAt;
  }
  get workspaceName() {
    return this.info.workspaceName;
  }
  get id() {
    return this.info.id;
  }
  get composerId() {
    return this.info.composerId;
  }
  get sizeInBytes() {
    return this._sizeInBytes || this.info.sizeInBytes;
  }
  get lastAccessedAt() {
    return this.info.lastAccessedAt ?? this.info.createdAt;
  }
  get branchName() {
    return this._branchName;
  }
  get ownership() {
    return this.info.ownership;
  }
  get retentionPolicy() {
    return this.info.retentionPolicy;
  }
  get status() {
    return this.info.status;
  }
  get sourceRepoRootPath() {
    return this.info.sourceRepoRootPath;
  }
  get baseRef() {
    return this.info.baseRef;
  }
  get branchPolicy() {
    return this.info.branchPolicy;
  }
  setBranchName(t) {
    this._branchName = t;
  }
  async exists() {
    try {
      return (await this.fileService.stat(this.uri)).isDirectory;
    } catch {
      return !1;
    }
  }
  async getSize() {
    try {
      if (this.uri.scheme === "file") {
        const s = this.getWorktreeCleanupMainService();
        if (s) try {
          const o = await s.getWorktreeSizeBytes(this.path);
          return this._sizeInBytes = o, o;
        } catch (o) {
          this.logService.warn(`[Worktree] Main-process size calculation failed for ${this.path}, falling back to file-service walk:`, o);
        }
      }
      const t = s => this.uriFromFsPathUsingWorkspaceBase(s),
        e = {
          realpath: async s => (await this.fileService.realpath(t(s))).fsPath,
          stat: async s => {
            const o = await this.fileService.stat(t(s));
            return {
              isDirectory: o.isDirectory,
              size: o.size
            };
          },
          readDirectory: async s => ((await this.fileService.resolve(t(s))).children ?? []).map(a => ({
            name: a.name,
            isSymbolicLink: !!a.isSymbolicLink,
            isDirectory: a.isDirectory
          }))
        };
      let n = !1;
      const i = (s, o) => {
          n || this.isFileServiceFileNotFoundError(o) || (n = !0, this.logService.warn(`[Worktree] Unexpected error calculating size for ${s}:`, o));
        },
        r = await YcI(this.path, e, i);
      return this._sizeInBytes = r, r;
    } catch (t) {
      return this.logService.error(`[Worktree] Failed to calculate size for ${this.path}:`, t), 0;
    }
  }
  getWorktreeCleanupMainService() {
    if (this.worktreeCleanupMainService === void 0) try {
      this.worktreeCleanupMainService = this.instantiationService.invokeFunction(t => t.get(_zc));
    } catch (t) {
      this.worktreeCleanupMainService = null, this.logService.trace(`[Worktree] WorktreeCleanupMainService not available; sizing ${this.path} with the file-service walk`, t);
    }
    return this.worktreeCleanupMainService ?? void 0;
  }
  isFileServiceFileNotFoundError(t) {
    return t instanceof vA && t.fileOperationResult === 1 || t instanceof E1r && t.code === sk.FileNotFound || String(t).includes("ENOENT") || String(t).includes("EntryNotFound");
  }
  async remove(t) {
    this.logService.info(`[Worktree] Removing worktree at ${this.path}`);
    try {
      await this.gitContextService.removeWorktree(this.path, t);
    } catch {}
    try {
      (await this.exists()) && (await this.fileService.del(this.uri, {
        recursive: !0,
        useTrash: !1
      })), this.logService.info(`[Worktree] Successfully removed worktree at ${this.path}`);
    } catch (e) {
      throw this.logService.error(`[Worktree] Failed to remove worktree at ${this.path}:`, e), e;
    }
  }
  async getCurrentBranch() {
    try {
      return (await this.gitContextService.executeGitCommand(this.path, ["rev-parse", "--abbrev-ref", "HEAD"], {
        caller: "Worktree.getCurrentBranch"
      })).trim();
    } catch (t) {
      throw this.logService.error("[Worktree] Failed to get current branch:", t), t instanceof Error ? t : new Error(String(t));
    }
  }
  async createBranch(t) {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["checkout", "-b", t]), this._branchName = t, this.logService.info(`[Worktree] Created and checked out branch: ${t}`);
    } catch (e) {
      const n = e instanceof Error ? e.message : String(e),
        i = Oxi(e, t);
      if (i) throw this.logService.warn(`[Worktree] Cannot create branch ${t}: ${i.message}`), i;
      if (n.includes("already exists")) this.logService.info(`[Worktree] Branch ${t} already exists, checking it out`), await this.checkoutBranch(t);else throw this.logService.error(`[Worktree] Failed to create branch ${t}:`, e), e;
    }
  }
  async checkoutBranch(t) {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["checkout", t]), this._branchName = t, this.logService.info(`[Worktree] Checked out branch: ${t}`);
    } catch (e) {
      const n = Oxi(e, t);
      throw n ? (this.logService.warn(`[Worktree] Cannot checkout branch ${t}: ${n.message}`), n) : (this.logService.error(`[Worktree] Failed to checkout branch ${t}:`, e), e);
    }
  }
  async stageAllChanges() {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["add", "-A"]), this.logService.debug("[Worktree] Staged all changes");
    } catch (t) {
      throw this.logService.error("[Worktree] Failed to stage changes:", t), t;
    }
  }
  async commit(t, e) {
    try {
      const n = ["commit", "-m", t];
      e?.noVerify && n.push("--no-verify"), await this.gitContextService.executeGitCommand(this.path, n);
      const i = await this.gitContextService.executeGitCommand(this.path, ["rev-parse", "HEAD"]);
      return this.logService.info(`[Worktree] Created commit: ${i.trim()}`), i.trim();
    } catch (n) {
      throw this.logService.error("[Worktree] Failed to commit:", n), n;
    }
  }
  async push(t) {
    try {
      const e = ["push"];
      if (t?.force && e.push("--force"), t?.setUpstream) {
        let n = await this.getCurrentBranch();
        if (n === "HEAD" && (n = this._branchName || "HEAD"), !n || n === "HEAD") throw new Error("Cannot set upstream: no branch is currently checked out");
        e.push("--set-upstream", "origin", n);
      }
      await this.gitContextService.executeGitCommand(this.path, e), this.logService.info("[Worktree] Pushed changes");
    } catch (e) {
      const n = e instanceof Error ? e.message : String(e);
      if (n.includes("up-to-date") || n.includes("upstream") && n.includes("already exists")) {
        this.logService.info(`[Worktree] Push not needed: ${n}`);
        return;
      }
      throw this.logService.error("[Worktree] Failed to push:", e), e;
    }
  }
  async hasChanges() {
    try {
      return (await this.gitContextService.executeGitCommand(this.path, ["--no-optional-locks", "status", "--porcelain"])).trim().length > 0;
    } catch (t) {
      throw this.logService.error("[Worktree] Failed to check for changes:", t), t;
    }
  }
  async createPullRequest(t, e, n) {
    this.logService.info(`[Worktree] Creating pull request: ${t}`);
    try {
      if (!this._branchName) throw new Error("No branch name set for this worktree");
      const i = await this.getCurrentBranch();
      if (i === "HEAD" || i !== this._branchName) try {
        await this.checkoutBranch(this._branchName);
      } catch {
        await this.createBranch(this._branchName);
      }
      if ((await this.hasChanges()) && (await this.stageAllChanges(), await this.commit(t, {
        noVerify: !0
      }), this.logService.info("[Worktree] Committed new changes to existing PR branch")), await this.push({
        setUpstream: !0
      }), n) return this.logService.info(`[Worktree] Updated existing PR, returning URL: ${n}`), n;
      const s = await this.gitContextService.getGitUpstreamURL(this.path);
      if (!s) throw new Error("No remote URL found");
      const a = ZcI(s).match(/^github\.com\/(.+?)\/(.+?)$/);
      if (!a) throw new Error("Not a GitHub repository");
      const l = a[1],
        c = a[2],
        u = (await this.gitContextService.getDefaultBranch({
          withoutOrigin: !0
        })) ?? "main",
        d = `https://github.com/${l}/${c}/compare/${u}...${this._branchName}?expand=1&title=${encodeURIComponent(t)}${e ? `&body=${encodeURIComponent(e)}` : ""}`;
      return this.logService.info(`[Worktree] Pull request URL: ${d}`), d;
    } catch (i) {
      throw this.logService.error("[Worktree] Failed to create pull request:", i.toString()), i;
    }
  }
  async getDiff(t) {
    try {
      return t ? await this.gitContextService.executeGitCommand(this.path, ["diff", t]) : await this.gitContextService.executeGitCommand(this.path, ["diff"]);
    } catch (e) {
      throw this.logService.error("[Worktree] Failed to get diff:", e), e;
    }
  }
};
Sjn = Ae([F(1, Vr), F(2, ob), F(3, Ni), F(4, kr), F(5, _n)], Sjn), Hm(), Hl(), ul(), zOn();