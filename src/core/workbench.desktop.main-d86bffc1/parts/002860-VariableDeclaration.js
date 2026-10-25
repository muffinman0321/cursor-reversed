var v1r = "worktree.metadata",
  Ewm = "worktree.discoveryComplete",
  cba = "worktree.discoveryLastRootMtimeMs",
  Iwm = "worktree.timestampsHealed.v1",
  _1r = 5e3,
  AjS = 2500,
  RjS = 600 * 1e3,
  lba = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.fileService = e, this.gitContextService = t, this.workspaceContextService = n, this.instantiationService = i, this.pathService = r, this.storageService = s, this.logService = o, this.worktreeMetadata = new Map(), this._worktreeCreationLock = Promise.resolve(), this._initialized = !1, this._onDidCreateWorktree = this._register(new be()), this.onDidCreateWorktree = this._onDidCreateWorktree.event, this._onDidRemoveWorktree = this._register(new be()), this.onDidRemoveWorktree = this._onDidRemoveWorktree.event, this._onDidUpdateWorktreeMetadata = this._register(new be()), this.onDidUpdateWorktreeMetadata = this._onDidUpdateWorktreeMetadata.event, this._agentRepositoryReady = !1, this.loadMetadata(), this._register(this.storageService.onDidChangeValue(-1, v1r, this._register(new We()))(() => this.onStorageMetadataChanged()));
    }
    onStorageMetadataChanged() {
      try {
        const e = this.storageService.get(v1r, -1);
        if (!e) return;
        const t = JSON.parse(e),
          n = new Map(t.map(r => [r.path, this.normalizeStoredWorktreeInfo(r)]));
        let i = !1;
        for (const [r, s] of n) {
          const o = this.worktreeMetadata.get(r);
          if (!o) this.worktreeMetadata.set(r, s), i = !0, this.logService.debug(`[WorktreeManager] Picked up new worktree from storage: ${r}`);else {
            const a = !!(s.sourceRepoRootPath && !o.sourceRepoRootPath),
              c = s.ownership === "cursor-managed" && o.ownership === "unknown",
              l = typeof s.lastAccessedAt == "number" && s.lastAccessedAt > (o.lastAccessedAt ?? o.createdAt);
            if (!a && !c && !l) continue;
            this.worktreeMetadata.set(r, {
              ...o,
              sourceRepoRootPath: a ? s.sourceRepoRootPath : o.sourceRepoRootPath,
              ownership: c ? "cursor-managed" : o.ownership,
              lastAccessedAt: l ? s.lastAccessedAt : o.lastAccessedAt
            }), i = !0, this.logService.debug(`[WorktreeManager] Merged updated worktree metadata from storage: ${r}`);
          }
        }
        i && this._onDidUpdateWorktreeMetadata.fire();
      } catch (e) {
        this.logService.debug("[WorktreeManager] Failed to process storage change:", e);
      }
    }
    loadMetadata() {
      try {
        const e = this.storageService.get(v1r, -1);
        if (e) {
          const t = JSON.parse(e);
          this.worktreeMetadata = new Map(t.map(n => [n.path, this.normalizeStoredWorktreeInfo(n)])), this.logService.info(`[WorktreeManager] Loaded ${this.worktreeMetadata.size} worktree metadata entries`);
        }
      } catch (e) {
        this.logService.error("[WorktreeManager] Failed to load worktree metadata:", e);
      }
      this._initializationPromise = this.initializeWorktreeMetadata(), this._initializationPromise.catch(e => {
        this.logService.error("[WorktreeManager] Failed to initialize worktree metadata:", e);
      });
    }
    async initializeWorktreeMetadata() {
      if (this._initialized) return;
      const e = this.worktreeMetadata.size;
      let t = !0;
      const n = await this.getWorktreesRootMtime(),
        i = this.storageService.getNumber(cba, -1);
      if (this.storageService.get(Ewm, -1) === "true" && this.worktreeMetadata.size > 0 && n !== void 0 && i !== void 0 && n <= i && (t = !1, this.logService.debug(`[WorktreeManager] Skipping startup discovery - worktrees root unchanged since last walk (mtime=${n})`)), t) {
        let a = !1;
        try {
          await this.gitContextService.waitForGitContextProvider(3e4), a = !0;
        } catch {
          this.logService.debug("[WorktreeManager] Timed out waiting for git context provider, skipping worktree discovery");
        }
        a && (await this.discoverUnknownWorktreesInternal(), this.persistDiscoveryCheckpoint(n));
      }
      await this.validateAndCleanupMetadata();
      const s = await this.backfillLegacySourceRepoRootPaths(!0),
        o = await this.backfillLegacyTimestamps();
      this._initialized = !0, (this.worktreeMetadata.size !== e || s > 0 || o > 0) && this._onDidUpdateWorktreeMetadata.fire();
    }
    normalizeStoredWorktreeInfo(e) {
      let t = e.ownership ?? "unknown",
        n = e.retentionPolicy ?? "taskScoped";
      if (t === "unknown") {
        const i = this.getWorktreesRoot();
        (e.path.startsWith(i + hS) || e.path === i) && (t = "cursor-managed", n = e.retentionPolicy ?? "taskScoped");
      }
      return {
        ...e,
        ownership: t,
        retentionPolicy: n,
        status: e.status ?? "active"
      };
    }
    async validateAndCleanupMetadata() {
      const e = Array.from(this.worktreeMetadata.entries()),
        t = await Promise.all(e.map(async ([i, r]) => {
          const s = this.instantiationService.createInstance(mnn, r);
          return {
            worktreePath: i,
            exists: await s.exists()
          };
        }));
      let n = 0;
      for (const {
        worktreePath: i,
        exists: r
      } of t) r || (this.worktreeMetadata.delete(i), n++, this.logService.debug(`[WorktreeManager] Removed stale metadata entry for worktree at ${i}`));
      n > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Cleaned up ${n} stale worktree metadata entries`));
    }
    async backfillLegacySourceRepoRootPaths(e = !1) {
      const t = Array.from(this.worktreeMetadata.entries()).filter(([, i]) => i.sourceRepoRootPath === void 0);
      if (t.length === 0) return 0;
      let n = 0;
      for (const [i, r] of t) try {
        const s = await this.gitContextService.getWorktreeSourceRepoRoot(i);
        if (s) {
          const o = {
            ...r,
            sourceRepoRootPath: s
          };
          this.worktreeMetadata.set(i, o), n++, this.logService.debug(`[WorktreeManager] Backfilled sourceRepoRootPath for ${i} -> ${s}`);
        }
      } catch (s) {
        if (s instanceof Error && s.message.includes("No full commit provider registered")) {
          this.logService.debug("[WorktreeManager] Git context provider unavailable, skipping sourceRepoRootPath backfill");
          break;
        }
        this.logService.debug(`[WorktreeManager] Failed to infer sourceRepoRootPath for ${i}:`, s);
      }
      return n > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Backfilled sourceRepoRootPath for ${n} legacy worktrees`), e || this._onDidUpdateWorktreeMetadata.fire()), n;
    }
    async backfillLegacyTimestamps() {
      if (this.storageService.getBoolean(Iwm, -1, !1)) return 0;
      const t = Array.from(this.worktreeMetadata.entries()),
        n = await Promise.all(t.map(async ([r, s]) => {
          let o;
          try {
            o = await this.fileService.resolve(Ae.file(r), {
              resolveMetadata: !0
            });
          } catch {
            return;
          }
          const a = Math.min(s.createdAt, o.ctime),
            c = s.lastAccessedAt !== void 0 ? Math.min(s.lastAccessedAt, o.mtime) : o.mtime;
          if (!(a === s.createdAt && c === s.lastAccessedAt)) return {
            worktreePath: r,
            info: s,
            createdAt: a,
            lastAccessedAt: c
          };
        }));
      let i = 0;
      for (const r of n) r && (this.worktreeMetadata.set(r.worktreePath, {
        ...r.info,
        createdAt: r.createdAt,
        lastAccessedAt: r.lastAccessedAt
      }), i++);
      return i > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Healed timestamps for ${i} worktree(s)`)), this.storageService.store(Iwm, !0, -1, 1), i;
    }
    saveMetadata() {
      try {
        const e = Array.from(this.worktreeMetadata.values());
        this.storageService.store(v1r, JSON.stringify(e), -1, 1);
      } catch (e) {
        this.logService.error("[WorktreeManager] Failed to save worktree metadata:", e);
      }
    }
    getWorktreesRoot() {
      if (!this._worktreesRoot) {
        const e = this.pathService.userHome({
            preferLocal: !0
          }),
          t = Ae.joinPath(e, ...tnt.split("/"));
        this._worktreesRoot = t.fsPath, this.logService.info(`[WorktreeManager] Using worktrees root ${this._worktreesRoot}`);
      }
      return this._worktreesRoot;
    }
    getWorkspaceFolderGitPath(e) {
      return e.scheme === ft.vscodeRemote ? aR(e, !0, !0) : e.fsPath;
    }
    async createWorktree(e, t) {
      const n = t ?? this.acquireWorktreeLockLease();
      await n.currentLock;
      const i = e?.composerId || `manual-${Date.now()}`;
      try {
        let r;
        const s = Date.now();
        if (e?.checkoutBranch ? r = await this.gitContextService.createWorktreeWithBranch({
          mode: "checkoutBranch",
          branchName: e.checkoutBranch,
          worktreeFilePath: e.worktreeFilePath,
          targetPath: e.targetWorktreePath,
          excludeDirtyFiles: e.excludeDirtyFiles
        }) : e?.baseBranch ? r = await this.gitContextService.createWorktreeWithBranch({
          mode: "createBranch",
          baseBranch: e.baseBranch,
          branchName: e.branchName,
          worktreeFilePath: e.worktreeFilePath,
          targetPath: e.targetWorktreePath,
          excludeDirtyFiles: e.excludeDirtyFiles
        }) : r = await this.gitContextService.createWorktree(i, e?.targetWorktreePath), !r) return;
        const o = Date.now() - s,
          a = this.workspaceContextService.getWorkspace(),
          c = e?.worktreeFilePath ?? (a.folders.length > 0 ? this.getWorkspaceFolderGitPath(a.folders[0].uri) : void 0),
          l = c ? du(c) : "default",
          u = {
            path: r.worktreePath,
            commitHash: r.commitHash,
            createdAt: Date.now(),
            workspaceName: l,
            id: du(r.worktreePath),
            composerId: e?.composerId,
            lastAccessedAt: Date.now(),
            branchName: r.branchName || e?.branchName || e?.checkoutBranch,
            ownership: "cursor-managed",
            retentionPolicy: "taskScoped",
            status: "active",
            sourceRepoRootPath: c,
            baseRef: e?.baseBranch ?? e?.commitHash ?? r.commitHash,
            branchPolicy: r.branchName || e?.branchName || e?.checkoutBranch ? "branch" : "detached"
          };
        this.worktreeMetadata.set(u.path, u), this.saveMetadata();
        const h = this.instantiationService.createInstance(mnn, u);
        return this._onDidCreateWorktree.fire(h), this.logService.info(`[WorktreeManager] Created worktree at ${u.path} for agent ${i} in ${o}ms`), h;
      } catch (r) {
        const s = otr(r, e?.checkoutBranch ?? e?.branchName);
        throw s ? (this.logService.warn(`[WorktreeManager] Failed to create worktree: ${s.message}`), s) : (this.logService.error("[WorktreeManager] Failed to create worktree:", r), r);
      } finally {
        n.dispose();
      }
    }
    async getWorktree(e) {
      const t = this.worktreeMetadata.get(e);
      if (!t) {
        const i = await this.discoverWorktree(e);
        return i || void 0;
      }
      const n = this.instantiationService.createInstance(mnn, t);
      if (!(await n.exists())) {
        this.worktreeMetadata.delete(e), this.saveMetadata();
        return;
      }
      return n;
    }
    async listWorktrees() {
      this._initializationPromise && (await op(this._initializationPromise, _1r, () => this.logService.warn("[WorktreeManager] Initialization timed out, returning partial worktree list")));
      const e = Array.from(this.worktreeMetadata.values(), i => i.path);
      return (await Promise.all(e.map(i => this.getWorktree(i)))).filter(i => i !== void 0);
    }
    async listCursorManagedWorktrees() {
      return (await this.listWorktrees()).filter(t => this.isCursorManagedWorktree(t));
    }
    countCleanupEligibleWorktreesFromMetadata() {
      let e = 0;
      for (const t of this.worktreeMetadata.values()) atr(t) && e++;
      return e;
    }
    getCurrentWorkspaceName() {
      const e = this.workspaceContextService.getWorkspace();
      return e.folders.length > 0 ? du(e.folders[0].uri.path) : "default";
    }
    async listWorkspaceWorktrees() {
      const e = await this.listWorktrees(),
        t = this.getCurrentWorkspaceName();
      return e.filter(i => i.workspaceName === t);
    }
    async rediscoverWorktreesNow() {
      if (this._activeRediscoveryPromise) return this._activeRediscoveryPromise;
      const e = (async () => {
        this._initializationPromise && (await op(this._initializationPromise, _1r, () => this.logService.warn("[WorktreeManager] Rediscovery starting before initialization completed; results may be partial")));
        const t = this.worktreeMetadata.size,
          n = await this.getWorktreesRootMtime();
        try {
          await this.discoverUnknownWorktreesInternal(), this.persistDiscoveryCheckpoint(n);
        } finally {
          this.worktreeMetadata.size !== t && this._onDidUpdateWorktreeMetadata.fire();
        }
      })();
      this._activeRediscoveryPromise = e;
      try {
        await e;
      } finally {
        this._activeRediscoveryPromise = void 0;
      }
    }
    async getWorktreesRootMtime() {
      try {
        const e = Ae.file(this.getWorktreesRoot()),
          t = await this.fileService.resolve(e, {
            resolveMetadata: !0
          });
        let n = t.mtime;
        for (const i of t.children ?? []) i.isDirectory && (n = Math.max(n, i.mtime));
        return n;
      } catch {
        return;
      }
    }
    persistDiscoveryCheckpoint(e) {
      if (this.storageService.store(Ewm, "true", -1, 1), e !== void 0) {
        this.storageService.store(cba, e, -1, 1);
        return;
      }
      this.storageService.remove(cba, -1);
    }
    async discoverUnknownWorktreesInternal() {
      try {
        const e = this.getWorktreesRoot(),
          t = Ae.file(e);
        if (!(await this.fileService.exists(t))) return;
        const i = await this.fileService.resolve(t);
        if (!i.children) return;
        for (const r of i.children) {
          if (!r.isDirectory) continue;
          const s = await this.fileService.resolve(r.resource);
          if (s.children) for (const o of s.children) {
            if (!o.isDirectory) continue;
            const a = o.resource.fsPath;
            this.worktreeMetadata.has(a) || (await this.discoverWorktree(a));
          }
        }
      } catch (e) {
        this.logService.error("[WorktreeManager] Failed to discover unknown worktrees:", e);
      }
    }
    async discoverWorktree(e) {
      try {
        const t = Ae.file(Lw(e, ".git"));
        if (!(await this.fileService.exists(t))) {
          await this.cleanupStaleDiscoveredWorktree(e, "missing .git metadata");
          return;
        }
        let i;
        try {
          i = await this.gitContextService.getGitRoot(e);
        } catch (v) {
          this.logService.debug(`[WorktreeManager] Failed to get git root for worktree at ${e}; skipping discovery`, v);
          return;
        }
        if (!i) {
          await this.cleanupStaleDiscoveredWorktree(e, "git root lookup returned no repository");
          return;
        }
        const r = e.split(hS),
          s = r[r.length - 1],
          o = r[r.length - 2],
          a = this.getWorktreesRoot(),
          c = e.startsWith(a + hS) || e === a,
          l = c ? "cursor-managed" : "unknown",
          u = c ? "taskScoped" : "permanent";
        let h;
        try {
          h = await this.gitContextService.getWorktreeSourceRepoRoot(e);
        } catch (v) {
          this.logService.debug(`[WorktreeManager] Failed to infer sourceRepoRootPath for discovered worktree at ${e}:`, v);
        }
        let p = Date.now(),
          g = Date.now();
        try {
          const v = await this.fileService.resolve(Ae.file(e), {
            resolveMetadata: !0
          });
          p = v.ctime, g = v.mtime;
        } catch (v) {
          this.logService.debug(`[WorktreeManager] Failed to stat discovered worktree at ${e}; falling back to Date.now()`, v);
        }
        const f = {
          path: e,
          commitHash: "unknown",
          createdAt: p,
          workspaceName: o,
          id: s,
          lastAccessedAt: g,
          ownership: l,
          retentionPolicy: u,
          sourceRepoRootPath: h,
          status: "unknown"
        };
        return this.worktreeMetadata.set(f.path, f), this.saveMetadata(), this.logService.info(`[WorktreeManager] Discovered worktree at ${e}`), this.instantiationService.createInstance(mnn, f);
      } catch (t) {
        await this.cleanupStaleDiscoveredWorktree(e, "error while discovering worktree", t);
        return;
      }
    }
    async cleanupStaleDiscoveredWorktree(e, t, n) {
      n !== void 0 ? this.logService.debug(`[WorktreeManager] Skipping stale discovered worktree directory at ${e} (${t})`, n) : this.logService.debug(`[WorktreeManager] Skipping stale discovered worktree directory at ${e} (${t})`), this.logService.debug(`[WorktreeManager] Leaving stale discovered worktree directory on disk because it has no Cursor-managed ownership metadata: ${e}`);
    }
    async removeWorktree(e, t) {
      const n = await this.getWorktree(e);
      if (!n) {
        this.logService.warn(`[WorktreeManager] Cannot remove unknown worktree at ${e}`);
        return;
      }
      try {
        await n.remove(t), this.worktreeMetadata.delete(e), this.saveMetadata(), this._onDidRemoveWorktree.fire(e), this.logService.info(`[WorktreeManager] Removed worktree at ${e}`);
      } catch (i) {
        throw this.logService.error(`[WorktreeManager] Failed to remove worktree at ${e}:`, i), i;
      }
    }
    async cleanupWorktrees(e) {
      const t = {
        scanned: 0,
        removed: 0,
        bytesFreed: 0,
        errors: []
      };
      await this.waitForAgentRepositoryReady();
      try {
        const n = e.prefetchedWorktrees;
        let i;
        n ? i = [...n] : (i = await this.listWorktrees(), e.workspaceName && (i = i.filter(o => o.workspaceName === e.workspaceName))), t.scanned = i.length;
        const {
          worktreesToRemove: r,
          sizeCache: s
        } = await this.selectWorktreesForCleanup(i, e);
        if (e.dryRun) for (const o of r) {
          const a = await this.getWorktreeSizeCached(o, s);
          t.removed++, t.bytesFreed += a;
        } else for (const o of r) try {
          const a = await this.getWorktreeSizeCached(o, s);
          await this.removeWorktree(o.path), t.removed++, t.bytesFreed += a;
        } catch (a) {
          t.errors.push(a), this.logService.error(`[WorktreeManager] Failed to remove worktree at ${o.path}:`, a);
        }
      } catch (n) {
        t.errors.push(n), this.logService.error("[WorktreeManager] Error during cleanup:", n);
      }
      return this.logService.info(`[WorktreeManager] Cleanup complete: scanned=${t.scanned}, removed=${t.removed}, bytesFreed=${t.bytesFreed}, errors=${t.errors.length}`), t;
    }
    async selectWorktreesForCleanup(e, t) {
      const i = this.sortWorktreesForCleanup(this.dedupeWorktreesByNormalizedPath(e)).filter(a => atr(a)),
        r = [],
        s = new Set(),
        o = new Map();
      if (t.maxCount !== void 0 && t.maxCount > 0) {
        const a = i.length;
        if (a > t.maxCount) {
          const c = a - t.maxCount,
            l = t.removeCountWhenExceeded ?? c + ctr,
            u = [];
          for (const h of i) {
            if (r.length >= l) break;
            if (this.shouldProtectWorktree(h)) {
              u.push(h);
              continue;
            }
            s.add(Qz(h.path)), r.push(h);
          }
          r.length < l && this.logService.debug(`[WorktreeManager] Deferred cleanup for ${u.length} protected worktrees; requested ${l} removals, proceeding with ${r.length}`);
        }
      }
      if (t.maxTotalSizeBytes !== void 0 && t.maxTotalSizeBytes > 0) {
        let a = 0;
        for (const c of i) a += await this.getWorktreeSizeCached(c, o);
        for (const c of r) a -= o.get(c.path) ?? 0;
        if (a > t.maxTotalSizeBytes) {
          let c = 0;
          for (const l of i) {
            if (a <= t.maxTotalSizeBytes) break;
            if (s.has(Qz(l.path))) continue;
            if (this.shouldProtectWorktree(l)) {
              c++;
              continue;
            }
            const u = await this.getWorktreeSizeCached(l, o);
            s.add(Qz(l.path)), r.push(l), a -= u;
          }
          a > t.maxTotalSizeBytes && this.logService.debug(`[WorktreeManager] Deferred size-based cleanup for ${c} protected worktrees; remainingBytes=${a}, limitBytes=${t.maxTotalSizeBytes}`);
        }
      }
      return {
        worktreesToRemove: r,
        sizeCache: o
      };
    }
    dedupeWorktreesByNormalizedPath(e) {
      const t = new Map();
      for (const n of e) {
        const i = Qz(n.path),
          r = t.get(i);
        (!r || (n.lastAccessedAt || n.createdAt) < (r.lastAccessedAt || r.createdAt)) && t.set(i, n);
      }
      return Array.from(t.values());
    }
    isCursorManagedWorktree(e) {
      return e.ownership === "cursor-managed";
    }
    sortWorktreesForCleanup(e) {
      const t = new Map(),
        n = i => {
          const r = t.get(i.path);
          if (r !== void 0) return r;
          const s = this.isOrphanedWorktree(i);
          return t.set(i.path, s), s;
        };
      return [...e].sort((i, r) => {
        const s = n(i) ? 0 : 1,
          o = n(r) ? 0 : 1;
        return s !== o ? s - o : (i.lastAccessedAt || i.createdAt) - (r.lastAccessedAt || r.createdAt);
      });
    }
    async getWorktreeSizeCached(e, t) {
      const n = t.get(e.path);
      if (n !== void 0) return n;
      const i = await e.getSize();
      return t.set(e.path, i), i;
    }
    shouldProtectWorktree(e) {
      if (Date.now() - e.createdAt < RjS) return !0;
      const n = e.composerId;
      if (!n) return !1;
      const i = this.getComposerDataService(),
        r = i?.getHandleIfLoaded(n);
      return !!(r && i?.isComposerRunning(r));
    }
    isOrphanedWorktree(e) {
      const t = this.getAgentRepositoryService();
      if (!t || !this._agentRepositoryReady) return !1;
      const n = Qz(e.path);
      for (const i of t.agents.value) {
        if (i.isArchived.value) continue;
        const r = i.location?.value;
        if (r?.type === "worktree" && Qz(r.worktreePath) === n) return !1;
      }
      return !0;
    }
    getComposerDataService() {
      if (this._composerDataService === void 0) try {
        const e = this.instantiationService.invokeFunction(t => t.get(Qs));
        this._composerDataService = e;
      } catch (e) {
        this._composerDataService = null, this.logService.trace("[WorktreeManager] ComposerDataService not available for worktree protection checks", e);
      }
      return this._composerDataService ?? void 0;
    }
    getAgentRepositoryService() {
      if (this._agentRepositoryService === void 0) try {
        const e = this.instantiationService.invokeFunction(t => t.get($f));
        this._agentRepositoryService = e;
      } catch (e) {
        this._agentRepositoryService = null, this.logService.trace("[WorktreeManager] AgentRepositoryService not available for worktree orphan checks", e);
      }
      return this._agentRepositoryService ?? void 0;
    }
    async waitForAgentRepositoryReady() {
      if (this._agentRepositoryReady) return;
      const e = this.getAgentRepositoryService();
      if (!e) return;
      const t = e.whenLocalAgentScanComplete.then(() => {
        this._agentRepositoryReady = !0;
      });
      t.catch(n => {
        this.logService.debug("[WorktreeManager] Local agent scan rejected", n);
      });
      try {
        await op(t, _1r, () => {
          this.logService.warn(`[WorktreeManager] Timed out after ${_1r}ms waiting for local agent scan; orphan classification disabled this pass`);
        });
      } catch (n) {
        this.logService.warn("[WorktreeManager] Local agent scan failed; continuing cleanup", n);
      }
    }
    async touchWorktree(e) {
      const t = Qz(e);
      let n;
      for (const s of this.worktreeMetadata.keys()) if (Qz(s) === t) {
        n = s;
        break;
      }
      if (!n) return;
      const i = this.worktreeMetadata.get(n),
        r = Date.now();
      i.lastAccessedAt !== r && (this.worktreeMetadata.set(n, {
        ...i,
        lastAccessedAt: r
      }), this.saveMetadata(), this._onDidUpdateWorktreeMetadata.fire());
    }
    async updateWorktreeBranchName(e, t) {
      const n = this.worktreeMetadata.get(e);
      if (!n) {
        this.logService.warn(`[WorktreeManager] Cannot update branch name for unknown worktree at ${e}`);
        return;
      }
      const i = {
        ...n,
        branchName: t
      };
      this.worktreeMetadata.set(e, i), this.saveMetadata();
      const r = await this.getWorktree(e);
      r && r.setBranchName(t), this.logService.info(`[WorktreeManager] Updated branch name for worktree at ${e} to ${t}`);
    }
    async deleteCursorManagedWorktree(e) {
      const t = this.worktreeMetadata.get(e);
      if (!t || !this.isCursorManagedWorktree(t)) throw new Error(`Refusing to delete non-Cursor-managed worktree at ${e}`);
      await this.removeWorktree(e);
    }
    async updateWorktreeRetentionPolicy(e, t) {
      const n = this.worktreeMetadata.get(e);
      if (!n || !this.isCursorManagedWorktree(n)) throw new Error(`Cannot update retention policy for non-Cursor-managed worktree at ${e}`);
      const i = {
        ...n,
        retentionPolicy: t
      };
      this.worktreeMetadata.set(e, i), this.saveMetadata(), this.logService.info(`[WorktreeManager] Updated retention policy for worktree at ${e} to ${t}`);
    }
    getWorktreeMetadataSnapshot() {
      return [...this.worktreeMetadata.values()];
    }
    async detachWorktreeHead(e) {
      await this.gitContextService.detachHead(e);
    }
    async reattachWorktreeHead(e) {
      await this.gitContextService.executeGitCommand(e.worktreePath, ["checkout", e.branchName], {
        caller: "WorktreeManager.reattachWorktreeHead"
      });
    }
    async checkoutLocalBranch(e) {
      e.startPoint && !(await this.localBranchExists(e.repoPath, e.branchName)) && (await this.gitContextService.executeGitCommand(e.repoPath, ["branch", e.branchName, e.startPoint], {
        caller: "WorktreeManager.checkoutLocalBranch.createBranch"
      })), await this.gitContextService.executeGitCommand(e.repoPath, ["checkout", e.branchName], {
        caller: "WorktreeManager.checkoutLocalBranch"
      });
    }
    async checkoutLocalBranchAtCommit(e) {
      const t = k0e(e.commitSha);
      if (!t || !(await this.ensureCommitAvailable({
        repoPath: e.repoPath,
        commitSha: t,
        remote: e.remote
      }))) return;
      const n = await this.getLocalBranchSha(e.repoPath, e.branchName);
      return n === t ? (await this.checkoutLocalBranch({
        repoPath: e.repoPath,
        branchName: e.branchName
      }), {
        kind: "branch",
        branchName: e.branchName
      }) : n ? (await this.isCommitAncestor(e.repoPath, n, t)) ? (await this.gitContextService.executeGitCommand(e.repoPath, ["checkout", "-B", e.branchName, t], {
        caller: "WorktreeManager.checkoutLocalBranchAtCommit.fastForwardBranch"
      }), {
        kind: "branch",
        branchName: e.branchName
      }) : (await this.gitContextService.executeGitCommand(e.repoPath, ["checkout", "--detach", t], {
        caller: "WorktreeManager.checkoutLocalBranchAtCommit.checkoutDetachedCommit"
      }), {
        kind: "detached"
      }) : (await this.checkoutLocalBranch({
        repoPath: e.repoPath,
        branchName: e.branchName,
        startPoint: t
      }), {
        kind: "branch",
        branchName: e.branchName
      });
    }
    async checkoutDetachedCommit(e) {
      await this.gitContextService.executeGitCommand(e.repoPath, ["checkout", "--detach", e.commitSha], {
        caller: "WorktreeManager.checkoutDetachedCommit"
      });
    }
    async localBranchExists(e, t) {
      try {
        return await this.gitContextService.executeGitCommand(e, ["show-ref", "--verify", "--quiet", `refs/heads/${t}`], {
          caller: "WorktreeManager.localBranchExists"
        }), !0;
      } catch {
        return !1;
      }
    }
    async isCommitAncestor(e, t, n) {
      try {
        return await this.gitContextService.executeGitCommand(e, ["merge-base", "--is-ancestor", t, n], {
          caller: "WorktreeManager.isCommitAncestor"
        }), !0;
      } catch {
        return !1;
      }
    }
    async getLocalBranchSha(e, t) {
      try {
        const n = await this.gitContextService.executeGitCommand(e, ["rev-parse", "--verify", `refs/heads/${t}`], {
          caller: "WorktreeManager.getLocalBranchSha"
        });
        return k0e(n);
      } catch {
        return;
      }
    }
    async resolveGitSupportsNoWriteFetchHead(e) {
      if (this._gitSupportsNoWriteFetchHead !== void 0) return this._gitSupportsNoWriteFetchHead;
      try {
        const t = await this.gitContextService.executeGitCommand(e, ["--version"], {
          caller: "WorktreeManager.resolveGitSupportsNoWriteFetchHead"
        });
        return this._gitSupportsNoWriteFetchHead = jZg(t), this._gitSupportsNoWriteFetchHead;
      } catch {
        return !1;
      }
    }
    async gitFetchArgs(e, t) {
      return (await this.resolveGitSupportsNoWriteFetchHead(e)) ? [...t, "--no-write-fetch-head"] : [...t];
    }
    async ensureCommitAvailable(e) {
      if (await this.commitExistsLocally(e.repoPath, e.commitSha)) return !0;
      try {
        return await this.gitContextService.executeGitCommand(e.repoPath, await this.gitFetchArgs(e.repoPath, ["fetch", e.remote ?? "origin", e.commitSha, "--no-tags", "--recurse-submodules=no"]), {
          caller: "WorktreeManager.ensureCommitAvailable.fetchCommitSha"
        }), !0;
      } catch {
        return !1;
      }
    }
    async commitExistsLocally(e, t) {
      try {
        return await this.gitContextService.executeGitCommand(e, ["cat-file", "-e", `${t}^{commit}`], {
          caller: "WorktreeManager.commitExistsLocally"
        }), !0;
      } catch {
        return !1;
      }
    }
    async hasRemoteBranch(e) {
      const t = e.remote ?? "origin";
      if (await this.remoteTrackingBranchExists(e.repoPath, t, e.branchName)) return !0;
      let n = !1;
      const i = await op(this.gitContextService.executeGitCommand(e.repoPath, ["ls-remote", "--exit-code", "--heads", t, e.branchName], {
        caller: "WorktreeManager.hasRemoteBranch"
      }).then(() => !0, () => !1), AjS, () => {
        n = !0;
      });
      return n && this.logService.debug(`[WorktreeManager] Timed out probing remote branch ${t}/${e.branchName}`), i === !0;
    }
    async fetchRemoteBranchToLocal(e) {
      const t = e.remote ?? "origin",
        n = `refs/remotes/${t}/${e.branchName}`;
      await this.gitContextService.executeGitCommand(e.repoPath, await this.gitFetchArgs(e.repoPath, ["fetch", t, `+refs/heads/${e.branchName}:${n}`, "--no-tags", "--recurse-submodules=no"]), {
        caller: "WorktreeManager.fetchRemoteBranchToLocal"
      });
      const i = await this.getRefSha(e.repoPath, n);
      if (!i) throw new Error("Fetched remote branch but could not resolve remote tracking ref");
      const r = await this.getLocalBranchSha(e.repoPath, e.branchName);
      if (!r) {
        await this.gitContextService.executeGitCommand(e.repoPath, ["branch", e.branchName, n], {
          caller: "WorktreeManager.fetchRemoteBranchToLocal.createBranch"
        });
        return;
      }
      if (r === i) return;
      if (!(await this.isCommitAncestor(e.repoPath, r, i))) throw new Error("Local branch has diverged from remote branch");
      if ((await this.getCurrentBranch(e.repoPath).catch(() => {})) === e.branchName) {
        await this.gitContextService.executeGitCommand(e.repoPath, ["merge", "--ff-only", n], {
          caller: "WorktreeManager.fetchRemoteBranchToLocal.fastForwardCurrentBranch"
        });
        return;
      }
      await this.gitContextService.executeGitCommand(e.repoPath, ["branch", "-f", e.branchName, n], {
        caller: "WorktreeManager.fetchRemoteBranchToLocal.fastForwardBranch"
      });
    }
    async fetchRemoteTrackingBranch(e) {
      const t = e.remote ?? "origin";
      await this.gitContextService.executeGitCommand(e.repoPath, await this.gitFetchArgs(e.repoPath, ["fetch", t, `+refs/heads/${e.branchName}:refs/remotes/${t}/${e.branchName}`, "--no-tags", "--recurse-submodules=no"]), {
        caller: "WorktreeManager.fetchRemoteTrackingBranch"
      });
    }
    async getRemoteTrackingBranchSha(e) {
      const t = e.remote ?? "origin";
      return this.getRefSha(e.repoPath, `refs/remotes/${t}/${e.branchName}`);
    }
    async remoteTrackingBranchExists(e, t, n) {
      try {
        return await this.gitContextService.executeGitCommand(e, ["show-ref", "--verify", "--quiet", `refs/remotes/${t}/${n}`], {
          caller: "WorktreeManager.remoteTrackingBranchExists"
        }), !0;
      } catch {
        return !1;
      }
    }
    async getRefSha(e, t) {
      try {
        const n = await this.gitContextService.executeGitCommand(e, ["rev-parse", "--verify", t], {
          caller: "WorktreeManager.getRefSha"
        });
        return k0e(n);
      } catch {
        return;
      }
    }
    async applyStash(e) {
      await this.gitContextService.executeGitCommand(e.repoPath, ["stash", "apply", e.stashSha], {
        caller: "WorktreeManager.applyStash"
      });
    }
    async getCurrentBranch(e) {
      await this.gitContextService.waitForGitContextProvider(1e4);
      const n = (await this.gitContextService.executeGitCommand(e, ["rev-parse", "--abbrev-ref", "HEAD"], {
        caller: "WorktreeManager.getCurrentBranch"
      }))?.trim();
      return n && n !== "HEAD" ? n : void 0;
    }
    async getHeadSha(e) {
      await this.gitContextService.waitForGitContextProvider(1e4);
      const t = await this.gitContextService.executeGitCommand(e, ["rev-parse", "HEAD"], {
        caller: "WorktreeManager.getHeadSha"
      });
      return k0e(t);
    }
    async hasDirtyWorkingTree(e) {
      return (await this.gitContextService.executeGitCommand(e, ["--no-optional-locks", "status", "--porcelain"], {
        caller: "WorktreeManager.hasDirtyWorkingTree"
      })).trim().length > 0;
    }
    async hasBlockingDirtyWorkingTree(e) {
      const t = await this.gitContextService.executeGitCommand(e, ["--no-optional-locks", "status", "--porcelain"], {
        caller: "WorktreeManager.hasBlockingDirtyWorkingTree"
      });
      return OEh(t);
    }
    acquireWorktreeLockLease() {
      const e = this._worktreeCreationLock;
      let t;
      return this._worktreeCreationLock = new Promise(n => {
        t = n;
      }), new aIo(e, t);
    }
  };
lba = re([C(0, Mi), C(1, Gk), C(2, ei), C(3, wt), C(4, ql), C(5, _n), C(6, Gn)], lba), un(Xoe, lba, 1);
var xwm = yn.as(Mu.Workbench);
xwm.registerWorkbenchContribution(sba, 3), xwm.registerWorkbenchContribution(oba, 3);
var MjS = class extends vt {
  constructor() {
    super({
      id: "workbench.action.runCursorWorktreeCleanupDev",
      title: De(13530, "Run Cursor Worktree Cleanup (Dev)"),
      category: Kn.Developer,
      f1: !0,
      precondition: wg
    });
  }
  async run(e) {
    const t = e.get(wt),
      n = e.get(pi),
      i = t.createInstance(f1r);
    try {
      const r = await i.performCleanup({
        leaseReason: "manual-dev-worktree-cleanup",
        logPrefix: "[WorktreeCleanupDev]"
      });
      if (r.leaseBusy) {
        n.info(De(13531, "Worktree cleanup skipped: another window already holds the cleanup lease.").value);
        return;
      }
      const s = r.stats?.removed ?? 0,
        o = r.stats?.bytesFreed ?? 0;
      n.info(De(13532, "Worktree cleanup finished (dev). Removed {0} worktree(s), freed {1} byte(s). See logs for details.", s, o).value);
    } finally {
      i.dispose();
    }
  }
};
Ye(MjS), I(), Sc(), we(), Vn(), em(), ms(), Ohe(), jr(), I(), Jt(), ro(), we(), Ov(), Ct(), qn(), Mn(), nt(), pr(), O0(), bUc(), I();
var Awm = "cursor.span_truncated",
  Rwm = 256,
  Mwm = 64,
  DjS = Awm.length + 4;