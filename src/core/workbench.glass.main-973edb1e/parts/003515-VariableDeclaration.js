var CXs = "worktree.metadata",
  X2b = "worktree.discoveryComplete",
  Czc = "worktree.discoveryLastRootMtimeMs",
  Q2b = "worktree.timestampsHealed.v1",
  TXs = 5e3,
  JcI = 2500,
  euI = 600 * 1e3,
  Tzc = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.fileService = t, this.gitContextService = e, this.workspaceContextService = n, this.instantiationService = i, this.pathService = r, this.storageService = s, this.logService = o, this.worktreeMetadata = new Map(), this._worktreeCreationLock = Promise.resolve(), this._initialized = !1, this._onDidCreateWorktree = this._register(new Ze()), this.onDidCreateWorktree = this._onDidCreateWorktree.event, this._onDidRemoveWorktree = this._register(new Ze()), this.onDidRemoveWorktree = this._onDidRemoveWorktree.event, this._onDidUpdateWorktreeMetadata = this._register(new Ze()), this.onDidUpdateWorktreeMetadata = this._onDidUpdateWorktreeMetadata.event, this._agentRepositoryReady = !1, this.loadMetadata(), this._register(this.storageService.onDidChangeValue(-1, CXs, this._register(new Pt()))(() => this.onStorageMetadataChanged()));
    }
    onStorageMetadataChanged() {
      try {
        const t = this.storageService.get(CXs, -1);
        if (!t) return;
        const e = JSON.parse(t),
          n = new Map(e.map(r => [r.path, this.normalizeStoredWorktreeInfo(r)]));
        let i = !1;
        for (const [r, s] of n) {
          const o = this.worktreeMetadata.get(r);
          if (!o) this.worktreeMetadata.set(r, s), i = !0, this.logService.debug(`[WorktreeManager] Picked up new worktree from storage: ${r}`);else {
            const a = !!(s.sourceRepoRootPath && !o.sourceRepoRootPath),
              l = s.ownership === "cursor-managed" && o.ownership === "unknown",
              c = typeof s.lastAccessedAt == "number" && s.lastAccessedAt > (o.lastAccessedAt ?? o.createdAt);
            if (!a && !l && !c) continue;
            this.worktreeMetadata.set(r, {
              ...o,
              sourceRepoRootPath: a ? s.sourceRepoRootPath : o.sourceRepoRootPath,
              ownership: l ? "cursor-managed" : o.ownership,
              lastAccessedAt: c ? s.lastAccessedAt : o.lastAccessedAt
            }), i = !0, this.logService.debug(`[WorktreeManager] Merged updated worktree metadata from storage: ${r}`);
          }
        }
        i && this._onDidUpdateWorktreeMetadata.fire();
      } catch (t) {
        this.logService.debug("[WorktreeManager] Failed to process storage change:", t);
      }
    }
    loadMetadata() {
      try {
        const t = this.storageService.get(CXs, -1);
        if (t) {
          const e = JSON.parse(t);
          this.worktreeMetadata = new Map(e.map(n => [n.path, this.normalizeStoredWorktreeInfo(n)])), this.logService.info(`[WorktreeManager] Loaded ${this.worktreeMetadata.size} worktree metadata entries`);
        }
      } catch (t) {
        this.logService.error("[WorktreeManager] Failed to load worktree metadata:", t);
      }
      this._initializationPromise = this.initializeWorktreeMetadata(), this._initializationPromise.catch(t => {
        this.logService.error("[WorktreeManager] Failed to initialize worktree metadata:", t);
      });
    }
    async initializeWorktreeMetadata() {
      if (this._initialized) return;
      const t = this.worktreeMetadata.size;
      let e = !0;
      const n = await this.getWorktreesRootMtime(),
        i = this.storageService.getNumber(Czc, -1);
      if (this.storageService.get(X2b, -1) === "true" && this.worktreeMetadata.size > 0 && n !== void 0 && i !== void 0 && n <= i && (e = !1, this.logService.debug(`[WorktreeManager] Skipping startup discovery - worktrees root unchanged since last walk (mtime=${n})`)), e) {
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
      this._initialized = !0, (this.worktreeMetadata.size !== t || s > 0 || o > 0) && this._onDidUpdateWorktreeMetadata.fire();
    }
    normalizeStoredWorktreeInfo(t) {
      let e = t.ownership ?? "unknown",
        n = t.retentionPolicy ?? "taskScoped";
      if (e === "unknown") {
        const i = this.getWorktreesRoot();
        (t.path.startsWith(i + yS) || t.path === i) && (e = "cursor-managed", n = t.retentionPolicy ?? "taskScoped");
      }
      return {
        ...t,
        ownership: e,
        retentionPolicy: n,
        status: t.status ?? "active"
      };
    }
    async validateAndCleanupMetadata() {
      const t = Array.from(this.worktreeMetadata.entries()),
        e = await Promise.all(t.map(async ([i, r]) => {
          const s = this.instantiationService.createInstance(Sjn, r);
          return {
            worktreePath: i,
            exists: await s.exists()
          };
        }));
      let n = 0;
      for (const {
        worktreePath: i,
        exists: r
      } of e) r || (this.worktreeMetadata.delete(i), n++, this.logService.debug(`[WorktreeManager] Removed stale metadata entry for worktree at ${i}`));
      n > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Cleaned up ${n} stale worktree metadata entries`));
    }
    async backfillLegacySourceRepoRootPaths(t = !1) {
      const e = Array.from(this.worktreeMetadata.entries()).filter(([, i]) => i.sourceRepoRootPath === void 0);
      if (e.length === 0) return 0;
      let n = 0;
      for (const [i, r] of e) try {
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
      return n > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Backfilled sourceRepoRootPath for ${n} legacy worktrees`), t || this._onDidUpdateWorktreeMetadata.fire()), n;
    }
    async backfillLegacyTimestamps() {
      if (this.storageService.getBoolean(Q2b, -1, !1)) return 0;
      const e = Array.from(this.worktreeMetadata.entries()),
        n = await Promise.all(e.map(async ([r, s]) => {
          let o;
          try {
            o = await this.fileService.resolve(st.file(r), {
              resolveMetadata: !0
            });
          } catch {
            return;
          }
          const a = Math.min(s.createdAt, o.ctime),
            l = s.lastAccessedAt !== void 0 ? Math.min(s.lastAccessedAt, o.mtime) : o.mtime;
          if (!(a === s.createdAt && l === s.lastAccessedAt)) return {
            worktreePath: r,
            info: s,
            createdAt: a,
            lastAccessedAt: l
          };
        }));
      let i = 0;
      for (const r of n) r && (this.worktreeMetadata.set(r.worktreePath, {
        ...r.info,
        createdAt: r.createdAt,
        lastAccessedAt: r.lastAccessedAt
      }), i++);
      return i > 0 && (this.saveMetadata(), this.logService.info(`[WorktreeManager] Healed timestamps for ${i} worktree(s)`)), this.storageService.store(Q2b, !0, -1, 1), i;
    }
    saveMetadata() {
      try {
        const t = Array.from(this.worktreeMetadata.values());
        this.storageService.store(CXs, JSON.stringify(t), -1, 1);
      } catch (t) {
        this.logService.error("[WorktreeManager] Failed to save worktree metadata:", t);
      }
    }
    getWorktreesRoot() {
      if (!this._worktreesRoot) {
        const t = this.pathService.userHome({
            preferLocal: !0
          }),
          e = st.joinPath(t, ...fTt.split("/"));
        this._worktreesRoot = e.fsPath, this.logService.info(`[WorktreeManager] Using worktrees root ${this._worktreesRoot}`);
      }
      return this._worktreesRoot;
    }
    getWorkspaceFolderGitPath(t) {
      return t.scheme === Mt.vscodeRemote ? iR(t, !0, !0) : t.fsPath;
    }
    async createWorktree(t, e) {
      const n = e ?? this.acquireWorktreeLockLease();
      await n.currentLock;
      const i = t?.composerId || `manual-${Date.now()}`;
      try {
        let r;
        const s = Date.now();
        if (t?.checkoutBranch ? r = await this.gitContextService.createWorktreeWithBranch({
          mode: "checkoutBranch",
          branchName: t.checkoutBranch,
          worktreeFilePath: t.worktreeFilePath,
          targetPath: t.targetWorktreePath,
          excludeDirtyFiles: t.excludeDirtyFiles
        }) : t?.baseBranch ? r = await this.gitContextService.createWorktreeWithBranch({
          mode: "createBranch",
          baseBranch: t.baseBranch,
          branchName: t.branchName,
          worktreeFilePath: t.worktreeFilePath,
          targetPath: t.targetWorktreePath,
          excludeDirtyFiles: t.excludeDirtyFiles
        }) : r = await this.gitContextService.createWorktree(i, t?.targetWorktreePath), !r) return;
        const o = Date.now() - s,
          a = this.workspaceContextService.getWorkspace(),
          l = t?.worktreeFilePath ?? (a.folders.length > 0 ? this.getWorkspaceFolderGitPath(a.folders[0].uri) : void 0),
          c = l ? Yu(l) : "default",
          u = {
            path: r.worktreePath,
            commitHash: r.commitHash,
            createdAt: Date.now(),
            workspaceName: c,
            id: Yu(r.worktreePath),
            composerId: t?.composerId,
            lastAccessedAt: Date.now(),
            branchName: r.branchName || t?.branchName || t?.checkoutBranch,
            ownership: "cursor-managed",
            retentionPolicy: "taskScoped",
            status: "active",
            sourceRepoRootPath: l,
            baseRef: t?.baseBranch ?? t?.commitHash ?? r.commitHash,
            branchPolicy: r.branchName || t?.branchName || t?.checkoutBranch ? "branch" : "detached"
          };
        this.worktreeMetadata.set(u.path, u), this.saveMetadata();
        const d = this.instantiationService.createInstance(Sjn, u);
        return this._onDidCreateWorktree.fire(d), this.logService.info(`[WorktreeManager] Created worktree at ${u.path} for agent ${i} in ${o}ms`), d;
      } catch (r) {
        const s = Oxi(r, t?.checkoutBranch ?? t?.branchName);
        throw s ? (this.logService.warn(`[WorktreeManager] Failed to create worktree: ${s.message}`), s) : (this.logService.error("[WorktreeManager] Failed to create worktree:", r), r);
      } finally {
        n.dispose();
      }
    }
    async getWorktree(t) {
      const e = this.worktreeMetadata.get(t);
      if (!e) {
        const i = await this.discoverWorktree(t);
        return i || void 0;
      }
      const n = this.instantiationService.createInstance(Sjn, e);
      if (!(await n.exists())) {
        this.worktreeMetadata.delete(t), this.saveMetadata();
        return;
      }
      return n;
    }
    async listWorktrees() {
      this._initializationPromise && (await Xd(this._initializationPromise, TXs, () => this.logService.warn("[WorktreeManager] Initialization timed out, returning partial worktree list")));
      const t = Array.from(this.worktreeMetadata.values(), i => i.path);
      return (await Promise.all(t.map(i => this.getWorktree(i)))).filter(i => i !== void 0);
    }
    async listCursorManagedWorktrees() {
      return (await this.listWorktrees()).filter(e => this.isCursorManagedWorktree(e));
    }
    countCleanupEligibleWorktreesFromMetadata() {
      let t = 0;
      for (const e of this.worktreeMetadata.values()) jls(e) && t++;
      return t;
    }
    getCurrentWorkspaceName() {
      const t = this.workspaceContextService.getWorkspace();
      return t.folders.length > 0 ? Yu(t.folders[0].uri.path) : "default";
    }
    async listWorkspaceWorktrees() {
      const t = await this.listWorktrees(),
        e = this.getCurrentWorkspaceName();
      return t.filter(i => i.workspaceName === e);
    }
    async rediscoverWorktreesNow() {
      if (this._activeRediscoveryPromise) return this._activeRediscoveryPromise;
      const t = (async () => {
        this._initializationPromise && (await Xd(this._initializationPromise, TXs, () => this.logService.warn("[WorktreeManager] Rediscovery starting before initialization completed; results may be partial")));
        const e = this.worktreeMetadata.size,
          n = await this.getWorktreesRootMtime();
        try {
          await this.discoverUnknownWorktreesInternal(), this.persistDiscoveryCheckpoint(n);
        } finally {
          this.worktreeMetadata.size !== e && this._onDidUpdateWorktreeMetadata.fire();
        }
      })();
      this._activeRediscoveryPromise = t;
      try {
        await t;
      } finally {
        this._activeRediscoveryPromise = void 0;
      }
    }
    async getWorktreesRootMtime() {
      try {
        const t = st.file(this.getWorktreesRoot()),
          e = await this.fileService.resolve(t, {
            resolveMetadata: !0
          });
        let n = e.mtime;
        for (const i of e.children ?? []) i.isDirectory && (n = Math.max(n, i.mtime));
        return n;
      } catch {
        return;
      }
    }
    persistDiscoveryCheckpoint(t) {
      if (this.storageService.store(X2b, "true", -1, 1), t !== void 0) {
        this.storageService.store(Czc, t, -1, 1);
        return;
      }
      this.storageService.remove(Czc, -1);
    }
    async discoverUnknownWorktreesInternal() {
      try {
        const t = this.getWorktreesRoot(),
          e = st.file(t);
        if (!(await this.fileService.exists(e))) return;
        const i = await this.fileService.resolve(e);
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
      } catch (t) {
        this.logService.error("[WorktreeManager] Failed to discover unknown worktrees:", t);
      }
    }
    async discoverWorktree(t) {
      try {
        const e = st.file(MT(t, ".git"));
        if (!(await this.fileService.exists(e))) {
          await this.cleanupStaleDiscoveredWorktree(t, "missing .git metadata");
          return;
        }
        let i;
        try {
          i = await this.gitContextService.getGitRoot(t);
        } catch (g) {
          this.logService.debug(`[WorktreeManager] Failed to get git root for worktree at ${t}; skipping discovery`, g);
          return;
        }
        if (!i) {
          await this.cleanupStaleDiscoveredWorktree(t, "git root lookup returned no repository");
          return;
        }
        const r = t.split(yS),
          s = r[r.length - 1],
          o = r[r.length - 2],
          a = this.getWorktreesRoot(),
          l = t.startsWith(a + yS) || t === a,
          c = l ? "cursor-managed" : "unknown",
          u = l ? "taskScoped" : "permanent";
        let d;
        try {
          d = await this.gitContextService.getWorktreeSourceRepoRoot(t);
        } catch (g) {
          this.logService.debug(`[WorktreeManager] Failed to infer sourceRepoRootPath for discovered worktree at ${t}:`, g);
        }
        let h = Date.now(),
          p = Date.now();
        try {
          const g = await this.fileService.resolve(st.file(t), {
            resolveMetadata: !0
          });
          h = g.ctime, p = g.mtime;
        } catch (g) {
          this.logService.debug(`[WorktreeManager] Failed to stat discovered worktree at ${t}; falling back to Date.now()`, g);
        }
        const f = {
          path: t,
          commitHash: "unknown",
          createdAt: h,
          workspaceName: o,
          id: s,
          lastAccessedAt: p,
          ownership: c,
          retentionPolicy: u,
          sourceRepoRootPath: d,
          status: "unknown"
        };
        return this.worktreeMetadata.set(f.path, f), this.saveMetadata(), this.logService.info(`[WorktreeManager] Discovered worktree at ${t}`), this.instantiationService.createInstance(Sjn, f);
      } catch (e) {
        await this.cleanupStaleDiscoveredWorktree(t, "error while discovering worktree", e);
        return;
      }
    }
    async cleanupStaleDiscoveredWorktree(t, e, n) {
      n !== void 0 ? this.logService.debug(`[WorktreeManager] Skipping stale discovered worktree directory at ${t} (${e})`, n) : this.logService.debug(`[WorktreeManager] Skipping stale discovered worktree directory at ${t} (${e})`), this.logService.debug(`[WorktreeManager] Leaving stale discovered worktree directory on disk because it has no Cursor-managed ownership metadata: ${t}`);
    }
    async removeWorktree(t, e) {
      const n = await this.getWorktree(t);
      if (!n) {
        this.logService.warn(`[WorktreeManager] Cannot remove unknown worktree at ${t}`);
        return;
      }
      try {
        await n.remove(e), this.worktreeMetadata.delete(t), this.saveMetadata(), this._onDidRemoveWorktree.fire(t), this.logService.info(`[WorktreeManager] Removed worktree at ${t}`);
      } catch (i) {
        throw this.logService.error(`[WorktreeManager] Failed to remove worktree at ${t}:`, i), i;
      }
    }
    async cleanupWorktrees(t) {
      const e = {
        scanned: 0,
        removed: 0,
        bytesFreed: 0,
        errors: []
      };
      await this.waitForAgentRepositoryReady();
      try {
        const n = t.prefetchedWorktrees;
        let i;
        n ? i = [...n] : (i = await this.listWorktrees(), t.workspaceName && (i = i.filter(o => o.workspaceName === t.workspaceName))), e.scanned = i.length;
        const {
          worktreesToRemove: r,
          sizeCache: s
        } = await this.selectWorktreesForCleanup(i, t);
        if (t.dryRun) for (const o of r) {
          const a = await this.getWorktreeSizeCached(o, s);
          e.removed++, e.bytesFreed += a;
        } else for (const o of r) try {
          const a = await this.getWorktreeSizeCached(o, s);
          await this.removeWorktree(o.path), e.removed++, e.bytesFreed += a;
        } catch (a) {
          e.errors.push(a), this.logService.error(`[WorktreeManager] Failed to remove worktree at ${o.path}:`, a);
        }
      } catch (n) {
        e.errors.push(n), this.logService.error("[WorktreeManager] Error during cleanup:", n);
      }
      return this.logService.info(`[WorktreeManager] Cleanup complete: scanned=${e.scanned}, removed=${e.removed}, bytesFreed=${e.bytesFreed}, errors=${e.errors.length}`), e;
    }
    async selectWorktreesForCleanup(t, e) {
      const i = this.sortWorktreesForCleanup(this.dedupeWorktreesByNormalizedPath(t)).filter(a => jls(a)),
        r = [],
        s = new Set(),
        o = new Map();
      if (e.maxCount !== void 0 && e.maxCount > 0) {
        const a = i.length;
        if (a > e.maxCount) {
          const l = a - e.maxCount,
            c = e.removeCountWhenExceeded ?? l + $ls,
            u = [];
          for (const d of i) {
            if (r.length >= c) break;
            if (this.shouldProtectWorktree(d)) {
              u.push(d);
              continue;
            }
            s.add(o9(d.path)), r.push(d);
          }
          r.length < c && this.logService.debug(`[WorktreeManager] Deferred cleanup for ${u.length} protected worktrees; requested ${c} removals, proceeding with ${r.length}`);
        }
      }
      if (e.maxTotalSizeBytes !== void 0 && e.maxTotalSizeBytes > 0) {
        let a = 0;
        for (const l of i) a += await this.getWorktreeSizeCached(l, o);
        for (const l of r) a -= o.get(l.path) ?? 0;
        if (a > e.maxTotalSizeBytes) {
          let l = 0;
          for (const c of i) {
            if (a <= e.maxTotalSizeBytes) break;
            if (s.has(o9(c.path))) continue;
            if (this.shouldProtectWorktree(c)) {
              l++;
              continue;
            }
            const u = await this.getWorktreeSizeCached(c, o);
            s.add(o9(c.path)), r.push(c), a -= u;
          }
          a > e.maxTotalSizeBytes && this.logService.debug(`[WorktreeManager] Deferred size-based cleanup for ${l} protected worktrees; remainingBytes=${a}, limitBytes=${e.maxTotalSizeBytes}`);
        }
      }
      return {
        worktreesToRemove: r,
        sizeCache: o
      };
    }
    dedupeWorktreesByNormalizedPath(t) {
      const e = new Map();
      for (const n of t) {
        const i = o9(n.path),
          r = e.get(i);
        (!r || (n.lastAccessedAt || n.createdAt) < (r.lastAccessedAt || r.createdAt)) && e.set(i, n);
      }
      return Array.from(e.values());
    }
    isCursorManagedWorktree(t) {
      return t.ownership === "cursor-managed";
    }
    sortWorktreesForCleanup(t) {
      const e = new Map(),
        n = i => {
          const r = e.get(i.path);
          if (r !== void 0) return r;
          const s = this.isOrphanedWorktree(i);
          return e.set(i.path, s), s;
        };
      return [...t].sort((i, r) => {
        const s = n(i) ? 0 : 1,
          o = n(r) ? 0 : 1;
        return s !== o ? s - o : (i.lastAccessedAt || i.createdAt) - (r.lastAccessedAt || r.createdAt);
      });
    }
    async getWorktreeSizeCached(t, e) {
      const n = e.get(t.path);
      if (n !== void 0) return n;
      const i = await t.getSize();
      return e.set(t.path, i), i;
    }
    shouldProtectWorktree(t) {
      if (Date.now() - t.createdAt < euI) return !0;
      const n = t.composerId;
      if (!n) return !1;
      const i = this.getComposerDataService(),
        r = i?.getHandleIfLoaded(n);
      return !!(r && i?.isComposerRunning(r));
    }
    isOrphanedWorktree(t) {
      const e = this.getAgentRepositoryService();
      if (!e || !this._agentRepositoryReady) return !1;
      const n = o9(t.path);
      for (const i of e.agents.value) {
        if (i.isArchived.value) continue;
        const r = i.location?.value;
        if (r?.type === "worktree" && o9(r.worktreePath) === n) return !1;
      }
      return !0;
    }
    getComposerDataService() {
      if (this._composerDataService === void 0) try {
        const t = this.instantiationService.invokeFunction(e => e.get(no));
        this._composerDataService = t;
      } catch (t) {
        this._composerDataService = null, this.logService.trace("[WorktreeManager] ComposerDataService not available for worktree protection checks", t);
      }
      return this._composerDataService ?? void 0;
    }
    getAgentRepositoryService() {
      if (this._agentRepositoryService === void 0) try {
        const t = this.instantiationService.invokeFunction(e => e.get(oa));
        this._agentRepositoryService = t;
      } catch (t) {
        this._agentRepositoryService = null, this.logService.trace("[WorktreeManager] AgentRepositoryService not available for worktree orphan checks", t);
      }
      return this._agentRepositoryService ?? void 0;
    }
    async waitForAgentRepositoryReady() {
      if (this._agentRepositoryReady) return;
      const t = this.getAgentRepositoryService();
      if (!t) return;
      const e = t.whenLocalAgentScanComplete.then(() => {
        this._agentRepositoryReady = !0;
      });
      e.catch(n => {
        this.logService.debug("[WorktreeManager] Local agent scan rejected", n);
      });
      try {
        await Xd(e, TXs, () => {
          this.logService.warn(`[WorktreeManager] Timed out after ${TXs}ms waiting for local agent scan; orphan classification disabled this pass`);
        });
      } catch (n) {
        this.logService.warn("[WorktreeManager] Local agent scan failed; continuing cleanup", n);
      }
    }
    async touchWorktree(t) {
      const e = o9(t);
      let n;
      for (const s of this.worktreeMetadata.keys()) if (o9(s) === e) {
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
    async updateWorktreeBranchName(t, e) {
      const n = this.worktreeMetadata.get(t);
      if (!n) {
        this.logService.warn(`[WorktreeManager] Cannot update branch name for unknown worktree at ${t}`);
        return;
      }
      const i = {
        ...n,
        branchName: e
      };
      this.worktreeMetadata.set(t, i), this.saveMetadata();
      const r = await this.getWorktree(t);
      r && r.setBranchName(e), this.logService.info(`[WorktreeManager] Updated branch name for worktree at ${t} to ${e}`);
    }
    async deleteCursorManagedWorktree(t) {
      const e = this.worktreeMetadata.get(t);
      if (!e || !this.isCursorManagedWorktree(e)) throw new Error(`Refusing to delete non-Cursor-managed worktree at ${t}`);
      await this.removeWorktree(t);
    }
    async updateWorktreeRetentionPolicy(t, e) {
      const n = this.worktreeMetadata.get(t);
      if (!n || !this.isCursorManagedWorktree(n)) throw new Error(`Cannot update retention policy for non-Cursor-managed worktree at ${t}`);
      const i = {
        ...n,
        retentionPolicy: e
      };
      this.worktreeMetadata.set(t, i), this.saveMetadata(), this.logService.info(`[WorktreeManager] Updated retention policy for worktree at ${t} to ${e}`);
    }
    getWorktreeMetadataSnapshot() {
      return [...this.worktreeMetadata.values()];
    }
    async detachWorktreeHead(t) {
      await this.gitContextService.detachHead(t);
    }
    async reattachWorktreeHead(t) {
      await this.gitContextService.executeGitCommand(t.worktreePath, ["checkout", t.branchName], {
        caller: "WorktreeManager.reattachWorktreeHead"
      });
    }
    async checkoutLocalBranch(t) {
      t.startPoint && !(await this.localBranchExists(t.repoPath, t.branchName)) && (await this.gitContextService.executeGitCommand(t.repoPath, ["branch", t.branchName, t.startPoint], {
        caller: "WorktreeManager.checkoutLocalBranch.createBranch"
      })), await this.gitContextService.executeGitCommand(t.repoPath, ["checkout", t.branchName], {
        caller: "WorktreeManager.checkoutLocalBranch"
      });
    }
    async checkoutLocalBranchAtCommit(t) {
      const e = $de(t.commitSha);
      if (!e || !(await this.ensureCommitAvailable({
        repoPath: t.repoPath,
        commitSha: e,
        remote: t.remote
      }))) return;
      const n = await this.getLocalBranchSha(t.repoPath, t.branchName);
      return n === e ? (await this.checkoutLocalBranch({
        repoPath: t.repoPath,
        branchName: t.branchName
      }), {
        kind: "branch",
        branchName: t.branchName
      }) : n ? (await this.isCommitAncestor(t.repoPath, n, e)) ? (await this.gitContextService.executeGitCommand(t.repoPath, ["checkout", "-B", t.branchName, e], {
        caller: "WorktreeManager.checkoutLocalBranchAtCommit.fastForwardBranch"
      }), {
        kind: "branch",
        branchName: t.branchName
      }) : (await this.gitContextService.executeGitCommand(t.repoPath, ["checkout", "--detach", e], {
        caller: "WorktreeManager.checkoutLocalBranchAtCommit.checkoutDetachedCommit"
      }), {
        kind: "detached"
      }) : (await this.checkoutLocalBranch({
        repoPath: t.repoPath,
        branchName: t.branchName,
        startPoint: e
      }), {
        kind: "branch",
        branchName: t.branchName
      });
    }
    async checkoutDetachedCommit(t) {
      await this.gitContextService.executeGitCommand(t.repoPath, ["checkout", "--detach", t.commitSha], {
        caller: "WorktreeManager.checkoutDetachedCommit"
      });
    }
    async localBranchExists(t, e) {
      try {
        return await this.gitContextService.executeGitCommand(t, ["show-ref", "--verify", "--quiet", `refs/heads/${e}`], {
          caller: "WorktreeManager.localBranchExists"
        }), !0;
      } catch {
        return !1;
      }
    }
    async isCommitAncestor(t, e, n) {
      try {
        return await this.gitContextService.executeGitCommand(t, ["merge-base", "--is-ancestor", e, n], {
          caller: "WorktreeManager.isCommitAncestor"
        }), !0;
      } catch {
        return !1;
      }
    }
    async getLocalBranchSha(t, e) {
      try {
        const n = await this.gitContextService.executeGitCommand(t, ["rev-parse", "--verify", `refs/heads/${e}`], {
          caller: "WorktreeManager.getLocalBranchSha"
        });
        return $de(n);
      } catch {
        return;
      }
    }
    async resolveGitSupportsNoWriteFetchHead(t) {
      if (this._gitSupportsNoWriteFetchHead !== void 0) return this._gitSupportsNoWriteFetchHead;
      try {
        const e = await this.gitContextService.executeGitCommand(t, ["--version"], {
          caller: "WorktreeManager.resolveGitSupportsNoWriteFetchHead"
        });
        return this._gitSupportsNoWriteFetchHead = Ye1(e), this._gitSupportsNoWriteFetchHead;
      } catch {
        return !1;
      }
    }
    async gitFetchArgs(t, e) {
      return (await this.resolveGitSupportsNoWriteFetchHead(t)) ? [...e, "--no-write-fetch-head"] : [...e];
    }
    async ensureCommitAvailable(t) {
      if (await this.commitExistsLocally(t.repoPath, t.commitSha)) return !0;
      try {
        return await this.gitContextService.executeGitCommand(t.repoPath, await this.gitFetchArgs(t.repoPath, ["fetch", t.remote ?? "origin", t.commitSha, "--no-tags", "--recurse-submodules=no"]), {
          caller: "WorktreeManager.ensureCommitAvailable.fetchCommitSha"
        }), !0;
      } catch {
        return !1;
      }
    }
    async commitExistsLocally(t, e) {
      try {
        return await this.gitContextService.executeGitCommand(t, ["cat-file", "-e", `${e}^{commit}`], {
          caller: "WorktreeManager.commitExistsLocally"
        }), !0;
      } catch {
        return !1;
      }
    }
    async hasRemoteBranch(t) {
      const e = t.remote ?? "origin";
      if (await this.remoteTrackingBranchExists(t.repoPath, e, t.branchName)) return !0;
      let n = !1;
      const i = await Xd(this.gitContextService.executeGitCommand(t.repoPath, ["ls-remote", "--exit-code", "--heads", e, t.branchName], {
        caller: "WorktreeManager.hasRemoteBranch"
      }).then(() => !0, () => !1), JcI, () => {
        n = !0;
      });
      return n && this.logService.debug(`[WorktreeManager] Timed out probing remote branch ${e}/${t.branchName}`), i === !0;
    }
    async fetchRemoteBranchToLocal(t) {
      const e = t.remote ?? "origin",
        n = `refs/remotes/${e}/${t.branchName}`;
      await this.gitContextService.executeGitCommand(t.repoPath, await this.gitFetchArgs(t.repoPath, ["fetch", e, `+refs/heads/${t.branchName}:${n}`, "--no-tags", "--recurse-submodules=no"]), {
        caller: "WorktreeManager.fetchRemoteBranchToLocal"
      });
      const i = await this.getRefSha(t.repoPath, n);
      if (!i) throw new Error("Fetched remote branch but could not resolve remote tracking ref");
      const r = await this.getLocalBranchSha(t.repoPath, t.branchName);
      if (!r) {
        await this.gitContextService.executeGitCommand(t.repoPath, ["branch", t.branchName, n], {
          caller: "WorktreeManager.fetchRemoteBranchToLocal.createBranch"
        });
        return;
      }
      if (r === i) return;
      if (!(await this.isCommitAncestor(t.repoPath, r, i))) throw new Error("Local branch has diverged from remote branch");
      if ((await this.getCurrentBranch(t.repoPath).catch(() => {})) === t.branchName) {
        await this.gitContextService.executeGitCommand(t.repoPath, ["merge", "--ff-only", n], {
          caller: "WorktreeManager.fetchRemoteBranchToLocal.fastForwardCurrentBranch"
        });
        return;
      }
      await this.gitContextService.executeGitCommand(t.repoPath, ["branch", "-f", t.branchName, n], {
        caller: "WorktreeManager.fetchRemoteBranchToLocal.fastForwardBranch"
      });
    }
    async fetchRemoteTrackingBranch(t) {
      const e = t.remote ?? "origin";
      await this.gitContextService.executeGitCommand(t.repoPath, await this.gitFetchArgs(t.repoPath, ["fetch", e, `+refs/heads/${t.branchName}:refs/remotes/${e}/${t.branchName}`, "--no-tags", "--recurse-submodules=no"]), {
        caller: "WorktreeManager.fetchRemoteTrackingBranch"
      });
    }
    async getRemoteTrackingBranchSha(t) {
      const e = t.remote ?? "origin";
      return this.getRefSha(t.repoPath, `refs/remotes/${e}/${t.branchName}`);
    }
    async remoteTrackingBranchExists(t, e, n) {
      try {
        return await this.gitContextService.executeGitCommand(t, ["show-ref", "--verify", "--quiet", `refs/remotes/${e}/${n}`], {
          caller: "WorktreeManager.remoteTrackingBranchExists"
        }), !0;
      } catch {
        return !1;
      }
    }
    async getRefSha(t, e) {
      try {
        const n = await this.gitContextService.executeGitCommand(t, ["rev-parse", "--verify", e], {
          caller: "WorktreeManager.getRefSha"
        });
        return $de(n);
      } catch {
        return;
      }
    }
    async applyStash(t) {
      await this.gitContextService.executeGitCommand(t.repoPath, ["stash", "apply", t.stashSha], {
        caller: "WorktreeManager.applyStash"
      });
    }
    async getCurrentBranch(t) {
      await this.gitContextService.waitForGitContextProvider(1e4);
      const n = (await this.gitContextService.executeGitCommand(t, ["rev-parse", "--abbrev-ref", "HEAD"], {
        caller: "WorktreeManager.getCurrentBranch"
      }))?.trim();
      return n && n !== "HEAD" ? n : void 0;
    }
    async getHeadSha(t) {
      await this.gitContextService.waitForGitContextProvider(1e4);
      const e = await this.gitContextService.executeGitCommand(t, ["rev-parse", "HEAD"], {
        caller: "WorktreeManager.getHeadSha"
      });
      return $de(e);
    }
    async hasDirtyWorkingTree(t) {
      return (await this.gitContextService.executeGitCommand(t, ["--no-optional-locks", "status", "--porcelain"], {
        caller: "WorktreeManager.hasDirtyWorkingTree"
      })).trim().length > 0;
    }
    async hasBlockingDirtyWorkingTree(t) {
      const e = await this.gitContextService.executeGitCommand(t, ["--no-optional-locks", "status", "--porcelain"], {
        caller: "WorktreeManager.hasBlockingDirtyWorkingTree"
      });
      return TSf(e);
    }
    acquireWorktreeLockLease() {
      const t = this._worktreeCreationLock;
      let e;
      return this._worktreeCreationLock = new Promise(n => {
        e = n;
      }), new Pdl(t, e);
    }
  };
Tzc = Ae([F(0, Vr), F(1, ob), F(2, kr), F(3, _n), F(4, yd), F(5, yi), F(6, Ni)], Tzc), Cn(JB, Tzc, 1);
var Z2b = Ui.as(gf.Workbench);
Z2b.registerWorkbenchContribution(Szc, 3), Z2b.registerWorkbenchContribution(kzc, 3);
var tuI = class extends ln {
  constructor() {
    super({
      id: "workbench.action.runCursorWorktreeCleanupDev",
      title: xt(13530, "Run Cursor Worktree Cleanup (Dev)"),
      category: Zi.Developer,
      f1: !0,
      precondition: ch
    });
  }
  async run(t) {
    const e = t.get(_n),
      n = t.get($r),
      i = e.createInstance(wXs);
    try {
      const r = await i.performCleanup({
        leaseReason: "manual-dev-worktree-cleanup",
        logPrefix: "[WorktreeCleanupDev]"
      });
      if (r.leaseBusy) {
        n.info(xt(13531, "Worktree cleanup skipped: another window already holds the cleanup lease.").value);
        return;
      }
      const s = r.stats?.removed ?? 0,
        o = r.stats?.bytesFreed ?? 0;
      n.info(xt(13532, "Worktree cleanup finished (dev). Removed {0} worktree(s), freed {1} byte(s). See logs for details.", s, o).value);
    } finally {
      i.dispose();
    }
  }
};
Ht(tuI), E(), _a(), Ve(), er(), jm(), sa(), _L(), ybe(), ao(), E(), qn(), Ns(), Ve(), Kg(), qt(), Ri(), Un(), kt(), To(), Lk(), vfd(), E();
var J2b = "cursor.span_truncated",
  ePb = 256,
  tPb = 64,
  nuI = J2b.length + 4;