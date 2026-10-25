var bjS = 6,
  kwm = 25,
  wwm = 50,
  yjS = 1,
  iba = 1024 * 1024 * 1024,
  Cwm = "worktree.cleanupLastRunAtMs",
  f1r = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.worktreeManagerService = e, this.configurationService = t, this.hostService = n, this.instantiationService = i, this.storageService = r, this.logService = s;
    }
    getLastRunAtMs() {
      const e = this.storageService.getNumber(Cwm, -1);
      return e === void 0 || Number.isNaN(e) ? void 0 : e;
    }
    getCleanupIntervalHours() {
      const e = this.configurationService.getValue(ySi);
      return typeof e != "number" || Number.isNaN(e) ? bjS : Math.max(yjS, e);
    }
    async performCleanup(e) {
      const {
          leaseReason: t,
          logPrefix: n
        } = e,
        i = await this.acquireCleanupLease(t, n);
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
      this.storageService.store(Cwm, Date.now(), -1, 1);
    }
    async performCombinedCleanup(e) {
      const t = this.getMaxWorktreeCount(),
        n = this.getGlobalMaxSizeBytes();
      try {
        await this.worktreeManagerService.rediscoverWorktreesNow();
      } catch (l) {
        this.logService.warn(`${e} Rediscovery before cleanup failed; proceeding with already-tracked worktrees`, l);
      }
      const i = await this.worktreeManagerService.listWorktrees(),
        r = new Set();
      for (const l of i) atr(l) && r.add(Qz(l.path));
      const s = r.size,
        o = s > t,
        a = n > 0;
      if (o || this.logService.debug(`${e} No count-based cleanup needed (${s} eligible worktrees, limit: ${t} total)`), a || this.logService.debug(`${e} Global size cleanup disabled by configuration`), !o && !a) return;
      if (o) {
        const u = s - t + ctr;
        this.logService.info(`${e} Starting combined cleanup: ${s} eligible worktrees exceed the global limit of ${t} (will trim ~${u}); enforcing global size cap afterwards`);
      }
      const c = await this.worktreeManagerService.cleanupWorktrees({
        maxCount: t,
        maxTotalSizeBytes: a ? n : void 0,
        prefetchedWorktrees: i,
        dryRun: !1
      });
      return this.logCleanupOutcome(e, "combined cleanup", c), c;
    }
    logCleanupOutcome(e, t, n) {
      (n.removed > 0 || n.errors.length > 0) && this.logService.info(`${e} ${t} completed: removed ${n.removed} worktrees, freed ${n.bytesFreed} bytes, ${n.errors.length} errors`);
    }
    getMaxWorktreeCount() {
      const e = this.configurationService.getValue(SSi);
      if (typeof e != "number" || Number.isNaN(e)) return kwm;
      const t = Math.floor(e);
      return t >= 1 ? t : kwm;
    }
    getGlobalMaxSizeBytes() {
      const e = this.configurationService.getValue(kSi);
      return typeof e != "number" || Number.isNaN(e) ? wwm * iba : e === 0 ? 0 : e > 0 ? e * iba : wwm * iba;
    }
    async acquireCleanupLease(e, t) {
      const n = this.getWorktreeCleanupMainService(t);
      if (!n) return;
      const i = await n.tryAcquireCleanupLeaseForOwner(this.getCleanupOwner(), e);
      return i === void 0 ? "busy" : {
        leaseId: i,
        service: n
      };
    }
    getCleanupOwner() {
      const e = this.hostService.cursorGetMainWindowId();
      return !Number.isFinite(e) || e < 0 ? "worktree-cleanup-unknown-window" : Swm(e);
    }
    getWorktreeCleanupMainService(e) {
      if (this.worktreeCleanupMainService === void 0) try {
        this.worktreeCleanupMainService = this.instantiationService.invokeFunction(t => t.get(nba));
      } catch (t) {
        this.worktreeCleanupMainService = null, this.logService.trace(`${e} WorktreeCleanupMainService not available; cleanup lease coordination disabled`, t);
      }
      return this.worktreeCleanupMainService ?? void 0;
    }
  };
f1r = re([C(0, Xoe), C(1, qt), C(2, ec), C(3, wt), C(4, _n), C(5, Gn)], f1r);
var Twm = 3e4,
  SjS = 500;
function kjS(e) {
  const {
    intervalMs: t,
    lastRunAtMs: n,
    nowMs: i
  } = e;
  return n === void 0 || Number.isNaN(n) || n > i ? !0 : i - n >= t;
}
var rba = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.cronService = t, this.configurationService = n, this.instantiationService = i, this.worktreeManagerService = r, this.logService = s, this.taskDisposable = this._register(new on()), this.catchupTimer = this._register(new IE()), this.postCreateScheduler = this._register(new sc(() => this.runPostCreateCleanup(), SjS)), this.cleanupTask = this._register(this.instantiationService.createInstance(f1r)), this._register(this.worktreeManagerService.onDidCreateWorktree(() => {
      this.postCreateScheduler.schedule();
    })), e.when(3).then(() => {
      this.updateCleanupTask(), this._register(this.configurationService.onDidChangeConfiguration(o => {
        o.affectsConfiguration(ySi) && this.updateCleanupTask();
      }));
    });
  }
  runPostCreateCleanup() {
    const e = this.cleanupTask.getMaxWorktreeCount(),
      t = this.worktreeManagerService.countCleanupEligibleWorktreesFromMetadata();
    if (t <= e) {
      this.logService.debug(`[WorktreeCleanupCron] Skipping post-create cleanup: ${t} eligible worktrees within the global cap of ${e}`);
      return;
    }
    this.logService.info(`[WorktreeCleanupCron] Running post-create cleanup: ${t} eligible worktrees exceed the global cap of ${e}`), this.cleanupTask.performCleanup({
      leaseReason: "post-create-worktree-cleanup",
      logPrefix: "[WorktreeCleanupCron]"
    }).catch(n => {
      this.logService.error("[WorktreeCleanupCron] Error during post-create cleanup:", n);
    });
  }
  updateCleanupTask() {
    const e = this.cleanupTask.getCleanupIntervalHours();
    this.logService.info(`[WorktreeCleanupCron] Registering cleanup task with interval of ${e} hours`), this.registerCleanupTask(e);
  }
  registerCleanupTask(e) {
    this.taskDisposable.clear(), this.catchupTimer.cancel();
    const t = e * 60 * 60 * 1e3,
      n = {
        id: "worktree-cleanup-task",
        intervalMs: t,
        execute: async () => {
          try {
            this.logService.info(`[WorktreeCleanupCron] Running scheduled worktree cleanup (interval: ${e}h)`), await this.cleanupTask.performCleanup({
              leaseReason: "scheduled-worktree-cleanup",
              logPrefix: "[WorktreeCleanupCron]"
            });
          } catch (i) {
            this.logService.error("[WorktreeCleanupCron] Error during cleanup:", i);
          }
        }
      };
    this.taskDisposable.value = this.cronService.registerTask(n), this.logService.info(`[WorktreeCleanupCron] Cleanup task registered with interval of ${e} hours (${t}ms)`), this.maybeScheduleStartupCatchup(t);
  }
  maybeScheduleStartupCatchup(e) {
    const t = this.cleanupTask.getLastRunAtMs(),
      n = Date.now();
    if (!kjS({
      intervalMs: e,
      lastRunAtMs: t,
      nowMs: n
    })) {
      const r = t !== void 0 ? n - t : 0;
      this.logService.debug(`[WorktreeCleanupCron] Skipping startup catch-up: last run ${Math.round(r / 1e3)}s ago (interval ${Math.round(e / 1e3)}s)`);
      return;
    }
    const i = t === void 0 ? "no recorded run" : t > n ? "recorded run is in the future (clock skew)" : `last run ${Math.round((n - t) / 1e3)}s ago`;
    this.logService.info(`[WorktreeCleanupCron] Scheduling startup catch-up cleanup in ${Twm}ms (${i}; interval ${Math.round(e / 1e3)}s)`), this.catchupTimer.cancelAndSet(async () => {
      try {
        this.logService.info("[WorktreeCleanupCron] Running startup catch-up worktree cleanup"), await this.cleanupTask.performCleanup({
          leaseReason: "startup-catchup-worktree-cleanup",
          logPrefix: "[WorktreeCleanupCron]"
        });
      } catch (r) {
        this.logService.error("[WorktreeCleanupCron] Error during startup catch-up cleanup:", r);
      }
    }, Twm);
  }
};
rba = re([C(0, Ed), C(1, aKn), C(2, qt), C(3, wt), C(4, Xoe), C(5, Gn)], rba), un(aKn, eba, 1), yn.as(Mu.Workbench).registerWorkbenchContribution(tba, 3, {
  disableInGlass: !0
}), yn.as(Mu.Workbench).registerWorkbenchContribution(rba, 3), I(), ut(), ni(), Uu(), sf(), Mn(), nt(), tr(), pr(), ms(), pH(), I(), we(), Xn(), di(), N_(), pH();
var sba = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.workspaceContextService = e, this.worktreeManagerService = t, this.agentRepositoryService = n, this.logService = i, this.agentStatusSubscriptions = this._register(new fo()), this.lastSeenAgentStatus = new Map();
    for (const r of this.workspaceContextService.getWorkspace().folders) this.touchPath(r.uri.fsPath);
    this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(r => {
      for (const s of r.added) this.touchPath(s.uri.fsPath);
    })), this.wireAgentActivityTracking();
  }
  touchPath(e) {
    this.worktreeManagerService.touchWorktree(e).catch(t => {
      this.logService.debug(`[WorktreeAccessTracker] touchWorktree failed for ${e}`, t);
    });
  }
  wireAgentActivityTracking() {
    this.agentRepositoryService.whenLocalAgentScanComplete.then(() => {
      if (this._store.isDisposed) return;
      const e = this.agentRepositoryService.agents;
      this._register(e.onChange(t => this.syncAgentSubscriptions(t))), this.syncAgentSubscriptions(e.value);
    }).catch(e => {
      this.logService.debug("[WorktreeAccessTracker] agent repository never became ready; skipping per-message touch tracking", e);
    });
  }
  syncAgentSubscriptions(e) {
    const t = new Set();
    for (const n of e) {
      if (t.add(n.id), this.agentStatusSubscriptions.has(n.id)) continue;
      this.lastSeenAgentStatus.set(n.id, n.status.value);
      const i = n.status.onChange(r => {
        const s = this.lastSeenAgentStatus.get(n.id);
        if (this.lastSeenAgentStatus.set(n.id, r), r !== "in_progress" || s === "in_progress") return;
        const o = n.location?.value;
        o?.type === "worktree" && this.touchPath(o.worktreePath);
      });
      this.agentStatusSubscriptions.set(n.id, i);
    }
    for (const n of [...this.agentStatusSubscriptions.keys()]) t.has(n) || (this.agentStatusSubscriptions.deleteAndDispose(n), this.lastSeenAgentStatus.delete(n));
  }
};
sba = re([C(0, ei), C(1, Xoe), C(2, $f), C(3, Gn)], sba), I(), we(), Xn(), di(), N_(), pH();
var wjS = 3e4,
  oba = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.agentRepositoryService = e, this.worktreeManagerService = t, this.workspaceContextService = n, this.logService = i, this.pendingRemovals = this._register(new fo()), this._register(this.agentRepositoryService.onDidArchiveAgent(({
        agentId: r
      }) => {
        this.scheduleRemoval(r);
      })), this._register(this.agentRepositoryService.onDidUnarchiveAgent(({
        agentId: r
      }) => {
        this.pendingRemovals.deleteAndDispose(r);
      }));
    }
    scheduleRemoval(e) {
      const n = this.agentRepositoryService.getAgentHeader(e)?.location?.value;
      if (n?.type !== "worktree" || n.ownership !== "cursor-managed" || n.retentionPolicy === "permanent") return;
      const i = n.worktreePath;
      if (this.isOpenWorkspaceFolder(i)) {
        this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: currently open as a workspace folder`);
        return;
      }
      if (this.hasNonArchivedAgentForWorktree(i, e)) {
        this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: another non-archived agent still uses it`);
        return;
      }
      this.pendingRemovals.deleteAndDispose(e);
      let r = !1;
      const s = setTimeout(() => {
          if (r = !0, this.pendingRemovals.deleteAndDispose(e), this.isOpenWorkspaceFolder(i)) {
            this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: opened as a workspace folder during the grace window`);
            return;
          }
          if (this.hasNonArchivedAgentForWorktree(i, e)) {
            this.logService.info(`[WorktreeArchiveCleanup] Skipping removal of ${i}: another non-archived agent started using it during the grace window`);
            return;
          }
          this.worktreeManagerService.removeWorktree(i).catch(a => {
            this.logService.warn(`[WorktreeArchiveCleanup] removeWorktree failed for ${i}`, a);
          });
        }, wjS),
        o = en(() => {
          r || clearTimeout(s);
        });
      this.pendingRemovals.set(e, o);
    }
    hasNonArchivedAgentForWorktree(e, t) {
      const n = Qz(e);
      for (const i of this.agentRepositoryService.agents.value) {
        if (i.id === t || i.isArchived.value) continue;
        const r = i.location?.value;
        if (r?.type === "worktree" && Qz(r.worktreePath) === n) return !0;
      }
      return !1;
    }
    isOpenWorkspaceFolder(e) {
      const t = Qz(e);
      for (const n of this.workspaceContextService.getWorkspace().folders) if (Qz(n.uri.fsPath) === t) return !0;
      return !1;
    }
  };
oba = re([C(0, $f), C(1, Xoe), C(2, ei), C(3, Gn)], oba), I(), Sc(), gn(), we(), Wi(), Xn(), B0(), di(), nt(), Vn(), Ct(), hi(), Qt(), ga(), Tu(), pH(), I(), Qt(), Wi(), Xn(), pH(), B0(), di(), nt(), I(), ga(), I(), ga();
function CjS(e, t) {
  const n = yM(e),
    i = yM(t);
  if (n === i) return !0;
  const r = i.endsWith(hS) ? i : `${i}${hS}`;
  return n.startsWith(r);
}
async function TjS(e, t, n) {
  let i;
  try {
    i = yM(await t.realpath(e));
  } catch (s) {
    if (IjS(s)) return 0;
    i = yM(e);
  }
  try {
    const s = await t.stat(i);
    if (!s.isDirectory) return s.size;
  } catch (s) {
    return n(i, s), 0;
  }
  return aba(i, new Set([i]), i, t, n);
}
async function aba(e, t, n, i, r) {
  let s = 0,
    o;
  try {
    o = await i.readDirectory(e);
  } catch (a) {
    return r(e, a), 0;
  }
  for (const a of o) {
    if (a.name === ".git") continue;
    const c = Lw(e, a.name);
    if (a.isSymbolicLink) {
      s += await EjS(c, t, n, i, r);
      continue;
    }
    if (!t.has(c)) if (t.add(c), a.isDirectory) s += await aba(c, t, n, i, r);else try {
      s += (await i.stat(c)).size;
    } catch (l) {
      r(c, l);
    }
  }
  return s;
}
async function EjS(e, t, n, i, r) {
  let s;
  try {
    s = yM(await i.realpath(e));
  } catch (o) {
    return r(e, o), 0;
  }
  if (!CjS(s, n) || t.has(s)) return 0;
  t.add(s);
  try {
    const o = await i.stat(s);
    return o.isDirectory ? aba(s, t, n, i, r) : o.size;
  } catch (o) {
    return r(s, o), 0;
  }
}
function IjS(e) {
  return typeof e == "object" && e !== null && "code" in e && e.code === "ENOENT";
}
function xjS(e) {
  let t = e.trim();
  if (t.startsWith("https://") && (t = t.substring(8)), t.startsWith("http://") && (t = t.substring(7)), t.startsWith("ssh://") && (t = t.substring(6).replace(/:(?!\d+\/)/u, "/")), t.includes("@")) {
    const n = t.split("@");
    n.length > 1 && (t = n[1].replace(/:(?!\d+\/)/u, "/"));
  }
  return t.endsWith(".git") && (t = t.substring(0, t.length - 4)), t;
}
var mnn = class {
  constructor(e, t, n, i, r, s) {
    this.info = e, this.fileService = t, this.gitContextService = n, this.logService = i, this.workspaceContextService = r, this.instantiationService = s, this.uri = this.uriFromFsPathUsingWorkspaceBase(e.path), this._branchName = e.branchName;
  }
  uriFromFsPathUsingWorkspaceBase(e) {
    const t = this.workspaceContextService.getWorkspace().folders[0]?.uri;
    if (!t || t.scheme === "file") return Ae.file(e);
    const n = e.replace(/\\/g, "/"),
      i = n.startsWith("/") ? n : "/" + n;
    return Ae.from({
      scheme: t.scheme,
      authority: t.authority,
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
  setBranchName(e) {
    this._branchName = e;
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
      const e = s => this.uriFromFsPathUsingWorkspaceBase(s),
        t = {
          realpath: async s => (await this.fileService.realpath(e(s))).fsPath,
          stat: async s => {
            const o = await this.fileService.stat(e(s));
            return {
              isDirectory: o.isDirectory,
              size: o.size
            };
          },
          readDirectory: async s => ((await this.fileService.resolve(e(s))).children ?? []).map(a => ({
            name: a.name,
            isSymbolicLink: !!a.isSymbolicLink,
            isDirectory: a.isDirectory
          }))
        };
      let n = !1;
      const i = (s, o) => {
          n || this.isFileServiceFileNotFoundError(o) || (n = !0, this.logService.warn(`[Worktree] Unexpected error calculating size for ${s}:`, o));
        },
        r = await TjS(this.path, t, i);
      return this._sizeInBytes = r, r;
    } catch (e) {
      return this.logService.error(`[Worktree] Failed to calculate size for ${this.path}:`, e), 0;
    }
  }
  getWorktreeCleanupMainService() {
    if (this.worktreeCleanupMainService === void 0) try {
      this.worktreeCleanupMainService = this.instantiationService.invokeFunction(e => e.get(nba));
    } catch (e) {
      this.worktreeCleanupMainService = null, this.logService.trace(`[Worktree] WorktreeCleanupMainService not available; sizing ${this.path} with the file-service walk`, e);
    }
    return this.worktreeCleanupMainService ?? void 0;
  }
  isFileServiceFileNotFoundError(e) {
    return e instanceof qT && e.fileOperationResult === 1 || e instanceof swi && e.code === xb.FileNotFound || String(e).includes("ENOENT") || String(e).includes("EntryNotFound");
  }
  async remove(e) {
    this.logService.info(`[Worktree] Removing worktree at ${this.path}`);
    try {
      await this.gitContextService.removeWorktree(this.path, e);
    } catch {}
    try {
      (await this.exists()) && (await this.fileService.del(this.uri, {
        recursive: !0,
        useTrash: !1
      })), this.logService.info(`[Worktree] Successfully removed worktree at ${this.path}`);
    } catch (t) {
      throw this.logService.error(`[Worktree] Failed to remove worktree at ${this.path}:`, t), t;
    }
  }
  async getCurrentBranch() {
    try {
      return (await this.gitContextService.executeGitCommand(this.path, ["rev-parse", "--abbrev-ref", "HEAD"], {
        caller: "Worktree.getCurrentBranch"
      })).trim();
    } catch (e) {
      throw this.logService.error("[Worktree] Failed to get current branch:", e), e instanceof Error ? e : new Error(String(e));
    }
  }
  async createBranch(e) {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["checkout", "-b", e]), this._branchName = e, this.logService.info(`[Worktree] Created and checked out branch: ${e}`);
    } catch (t) {
      const n = t instanceof Error ? t.message : String(t),
        i = otr(t, e);
      if (i) throw this.logService.warn(`[Worktree] Cannot create branch ${e}: ${i.message}`), i;
      if (n.includes("already exists")) this.logService.info(`[Worktree] Branch ${e} already exists, checking it out`), await this.checkoutBranch(e);else throw this.logService.error(`[Worktree] Failed to create branch ${e}:`, t), t;
    }
  }
  async checkoutBranch(e) {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["checkout", e]), this._branchName = e, this.logService.info(`[Worktree] Checked out branch: ${e}`);
    } catch (t) {
      const n = otr(t, e);
      throw n ? (this.logService.warn(`[Worktree] Cannot checkout branch ${e}: ${n.message}`), n) : (this.logService.error(`[Worktree] Failed to checkout branch ${e}:`, t), t);
    }
  }
  async stageAllChanges() {
    try {
      await this.gitContextService.executeGitCommand(this.path, ["add", "-A"]), this.logService.debug("[Worktree] Staged all changes");
    } catch (e) {
      throw this.logService.error("[Worktree] Failed to stage changes:", e), e;
    }
  }
  async commit(e, t) {
    try {
      const n = ["commit", "-m", e];
      t?.noVerify && n.push("--no-verify"), await this.gitContextService.executeGitCommand(this.path, n);
      const i = await this.gitContextService.executeGitCommand(this.path, ["rev-parse", "HEAD"]);
      return this.logService.info(`[Worktree] Created commit: ${i.trim()}`), i.trim();
    } catch (n) {
      throw this.logService.error("[Worktree] Failed to commit:", n), n;
    }
  }
  async push(e) {
    try {
      const t = ["push"];
      if (e?.force && t.push("--force"), e?.setUpstream) {
        let n = await this.getCurrentBranch();
        if (n === "HEAD" && (n = this._branchName || "HEAD"), !n || n === "HEAD") throw new Error("Cannot set upstream: no branch is currently checked out");
        t.push("--set-upstream", "origin", n);
      }
      await this.gitContextService.executeGitCommand(this.path, t), this.logService.info("[Worktree] Pushed changes");
    } catch (t) {
      const n = t instanceof Error ? t.message : String(t);
      if (n.includes("up-to-date") || n.includes("upstream") && n.includes("already exists")) {
        this.logService.info(`[Worktree] Push not needed: ${n}`);
        return;
      }
      throw this.logService.error("[Worktree] Failed to push:", t), t;
    }
  }
  async hasChanges() {
    try {
      return (await this.gitContextService.executeGitCommand(this.path, ["--no-optional-locks", "status", "--porcelain"])).trim().length > 0;
    } catch (e) {
      throw this.logService.error("[Worktree] Failed to check for changes:", e), e;
    }
  }
  async createPullRequest(e, t, n) {
    this.logService.info(`[Worktree] Creating pull request: ${e}`);
    try {
      if (!this._branchName) throw new Error("No branch name set for this worktree");
      const i = await this.getCurrentBranch();
      if (i === "HEAD" || i !== this._branchName) try {
        await this.checkoutBranch(this._branchName);
      } catch {
        await this.createBranch(this._branchName);
      }
      if ((await this.hasChanges()) && (await this.stageAllChanges(), await this.commit(e, {
        noVerify: !0
      }), this.logService.info("[Worktree] Committed new changes to existing PR branch")), await this.push({
        setUpstream: !0
      }), n) return this.logService.info(`[Worktree] Updated existing PR, returning URL: ${n}`), n;
      const s = await this.gitContextService.getGitUpstreamURL(this.path);
      if (!s) throw new Error("No remote URL found");
      const a = xjS(s).match(/^github\.com\/(.+?)\/(.+?)$/);
      if (!a) throw new Error("Not a GitHub repository");
      const c = a[1],
        l = a[2],
        u = (await this.gitContextService.getDefaultBranch({
          withoutOrigin: !0
        })) ?? "main",
        h = `https://github.com/${c}/${l}/compare/${u}...${this._branchName}?expand=1&title=${encodeURIComponent(e)}${t ? `&body=${encodeURIComponent(t)}` : ""}`;
      return this.logService.info(`[Worktree] Pull request URL: ${h}`), h;
    } catch (i) {
      throw this.logService.error("[Worktree] Failed to create pull request:", i.toString()), i;
    }
  }
  async getDiff(e) {
    try {
      return e ? await this.gitContextService.executeGitCommand(this.path, ["diff", e]) : await this.gitContextService.executeGitCommand(this.path, ["diff"]);
    } catch (t) {
      throw this.logService.error("[Worktree] Failed to get diff:", t), t;
    }
  }
};
mnn = re([C(1, Mi), C(2, Gk), C(3, Gn), C(4, ei), C(5, wt)], mnn), qp(), rl(), N_();