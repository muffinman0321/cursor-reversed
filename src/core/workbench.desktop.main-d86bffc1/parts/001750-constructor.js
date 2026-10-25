constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
          super(), this.workspaceContextService = e, this.fileService = t, this.logService = n, this.searchService = i, this.reactiveStorageService = r, this.instantiationService = s, this.repositoryService = o, this.gitContextService = a, this.configurationService = c, this.uriIdentityService = l, this.worktreeManagerService = u, this.metricsService = h, this.outputService = p, this.pathService = g, this.workspaceCollectionService = f, this.environmentService = v, this._ignoreMapping = {}, this._ignorePatternsMapping = {}, this._pendingIgnorePaths = new Set(), this._globalIgnorePatterns = [], this._rulesLoaded = new $p(), this._rulesLoadStalled = new $p(), this._didLogRulesWithheld = !1, this._gitRepoLocations = [], this._gitRepoUpstreamUrls = new Map(), this._gitRepoScanSkippedFolders = [], this._ignoreScanSkippedFolders = [], this._cursorWorkerRepoUrls = new Map(), this._didStartGitRepoScanning = !1, this._gitReposInitialized = !1, this._serviceStartMs = Date.now(), this._gitRepoRemapRunning = !1, this._gitRepoRemapPending = !1, this._materializedWorkspaceFoldersCache = void 0, this._onDidCursorIgnoreChange = this._register(new be()), this.onDidCursorIgnoreChange = this._onDidCursorIgnoreChange.event, this._cache = new ug(2e3, .5), this._parsedBaseCache = new Map(), this._scannedOutOfWorkspaceRoots = new Set(), this._scannedOutOfWorkspaceAncestorRoots = new Set(), this._realPathCache = new Map(), this._initTimeout = this._register(new IE()), this._isAggregateWorkspaceInstance = this.environmentService.glassWorkspaceRole === "rootWorkspace";
          const b = this.pathService.userHome({
              preferLocal: !0
            }),
            y = Ae.joinPath(b, ".cursor");
          this._cursorDataDirPath = this.normalizePathForComparison(y.scheme === ft.vscodeRemote ? y.path : y.fsPath);
          const w = Ae.joinPath(b, ".cursor", "worktrees");
          this._worktreesDirPath = this.normalizePathForComparison(w.scheme === ft.vscodeRemote ? w.path : w.fsPath), this._cancellationTokenSource = new So(), this._cancellationToken = this._cancellationTokenSource.token, this._register({
            dispose: () => {
              this._cancellationTokenSource.dispose(!0);
            }
          }), this._register(this._onDidCursorIgnoreChange.event(() => {
            this.clearCaches();
          })), this._register(this.fileService.onDidFilesChange(async x => {
            if (x.gotAdded()) {
              const A = x.rawAdded.filter(M => M.path.endsWith(".cursorignore"));
              for (const M of A) {
                const D = M.toString(),
                  L = D.substring(0, D.lastIndexOf(".cursorignore"));
                try {
                  const O = await this.fileService.readFile(M),
                    F = this.parseIgnoreRules(O.value.toString());
                  F.length > 0 ? (this._ignoreMapping[L] = wNe().add(F), this._ignorePatternsMapping[L] = F) : (this._ignoreMapping[L] = "no-ignore", this._ignorePatternsMapping[L] = "no-ignore"), this._onDidCursorIgnoreChange.fire({});
                } catch (O) {
                  console.error(`Error processing new .cursorignore file at ${M.toString()}:`, O);
                }
              }
            }
            if (x.gotDeleted()) {
              const A = x.rawDeleted.filter(M => M.path.endsWith(".cursorignore"));
              for (const M of A) {
                const D = M.toString(),
                  L = D.substring(0, D.lastIndexOf(".cursorignore"));
                delete this._ignoreMapping[L], delete this._ignorePatternsMapping[L];
              }
              A.length > 0 && this._onDidCursorIgnoreChange.fire({});
            }
            if (x.gotUpdated()) {
              const A = x.rawUpdated.filter(M => M.path.endsWith(".cursorignore"));
              for (const M of A) {
                const D = this.findIgnoreMappingKeyForCursorignoreUri(M);
                if (D !== void 0) try {
                  const L = await this.fileService.readFile(M),
                    O = this.parseIgnoreRules(L.value.toString());
                  O.length > 0 ? (this._ignoreMapping[D] = wNe().add(O), this._ignorePatternsMapping[D] = O) : (this._ignoreMapping[D] = "no-ignore", this._ignorePatternsMapping[D] = "no-ignore"), this._onDidCursorIgnoreChange.fire({});
                } catch (L) {
                  this.logService.error(`Error processing updated .cursorignore file at ${M.toString()}:`, L);
                }
              }
            }
          }));
          const E = this.reactiveStorageService.onChangeEffectManuallyDisposed({
            onChange: ({
              deps: x
            }) => {
              const [A, M, D] = x;
              (A !== void 0 || M !== void 0 || D !== void 0) && (this.startGitRepoMappingIfNeeded(), this.getEffectiveWorkspaceFolders().length > 0 && this._onDidCursorIgnoreChange.fire({}));
            },
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.teamAllowlist, () => this.reactiveStorageService.applicationUserPersistentStorage.teamBlocklist, () => this.reactiveStorageService.applicationUserPersistentStorage.teamBlockRepos]
          });
          this._register(E), this._isAggregateWorkspaceInstance && (this._register(this.workspaceCollectionService.onDidChangeMaterializedWorkspaceIdentifiers(() => {
            this._onMaterializedWorkspacesChanged();
          })), this._register(this.workspaceCollectionService.onDidChangeMaterializedWorkspaceFolders(() => {
            this._onMaterializedWorkspacesChanged();
          }))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(x => {
            this.doesAnyWorkspaceFolderUseScheme(x.scheme) && this._onMaterializedWorkspacesChanged();
          })), this._register(this.configurationService.onDidChangeConfiguration(x => {
            x.affectsConfiguration(bSi) && (this.initializeGlobalIgnoreList(), this._onDidCursorIgnoreChange.fire({}));
          })), this._register(this.worktreeManagerService.onDidRemoveWorktree(x => {
            this.cleanupWorktreeCursorIgnoreEntries(x);
          })), this._queryBuilder = this.instantiationService.createInstance(rz), this.initializeGlobalIgnoreList(), this._register(nl(() => this._rulesLoadStalled.complete(), GEh)), this._register(en(() => this._rulesLoadStalled.complete())), this.initializeIgnoreMapping(), this.repositoryService.setIsUriCursorIgnored(x => this.shouldBlockUriFromReading(x)), this.startGitRepoMappingIfNeeded();
        }
        get _ignoreLoaded() {
          return this._rulesLoaded.isResolved;
        }
        getEffectiveWorkspaceFolders() {
          const e = this.workspaceContextService.getWorkspace().folders;
          if (!this._isAggregateWorkspaceInstance) return [...e];
          const t = this.getMaterializedWorkspaceFoldersCached();
          if (t.length === 0) return [...e];
          const n = new Set(),
            i = [];
          for (const r of e) {
            const s = this.uriIdentityService.extUri.getComparisonKey(r.uri, !0);
            n.has(s) || (n.add(s), i.push(r));
          }
          for (const r of t) {
            if (!this.fileService.hasProvider(r.uri)) continue;
            const s = this.uriIdentityService.extUri.getComparisonKey(r.uri, !0);
            n.has(s) || (n.add(s), i.push(r));
          }
          return i;
        }
        getMaterializedWorkspaceFoldersCached() {
          return this._materializedWorkspaceFoldersCache === void 0 && (this._materializedWorkspaceFoldersCache = this.workspaceCollectionService.getMaterializedWorkspaceFolders()), this._materializedWorkspaceFoldersCache;
        }
        doesAnyWorkspaceFolderUseScheme(e) {
          for (const t of this.workspaceContextService.getWorkspace().folders) if (t.uri.scheme === e) return !0;
          if (!this._isAggregateWorkspaceInstance) return !1;
          for (const t of this.getMaterializedWorkspaceFoldersCached()) if (t.uri.scheme === e) return !0;
          return !1;
        }
        _onMaterializedWorkspacesChanged() {
          this._materializedWorkspaceFoldersCache = void 0, this._didStartGitRepoScanning ? this._requestGitRepoRemap() : this.startGitRepoMappingIfNeeded(), this._onDidCursorIgnoreChange.fire({});
        }
        startGitRepoMappingIfNeeded() {
          this._didStartGitRepoScanning || this.getAdminBlockRepos().length === 0 || this._isAggregateWorkspaceInstance && this.getEffectiveWorkspaceFolders().length === 0 || (this._didStartGitRepoScanning = !0, this._requestGitRepoRemap());
        }
        _requestGitRepoRemap() {
          this._gitRepoRemapPending = !0, this._runGitRepoRemap();
        }
        async _runGitRepoRemap() {
          if (!this._gitRepoRemapRunning) {
            this._gitRepoRemapRunning = !0;
            try {
              for (; this._gitRepoRemapPending;) {
                this._gitRepoRemapPending = !1;
                const e = this._gitReposInitialized,
                  t = {
                    startMs: Date.now()
                  };
                let n = "mapped";
                try {
                  await this.initializeGitRepoMapping(t);
                } catch (i) {
                  if (this.logService.error("[CursorIgnore] Error initializing git repo mapping:", i), Ia(i)) continue;
                  n = "failed";
                }
                this.emitAdminRepoListGitMappingDurationMetrics(n, e, t);
              }
            } finally {
              this._gitRepoRemapRunning = !1;
            }
          }
        }
        uriFromFsPathUsingBase(e, t) {
          if (!t) return Ae.file(e);
          const n = e.replace(/\\/g, "/"),
            i = n.startsWith("/") ? n : "/" + n;
          return Ae.from({
            scheme: t.scheme,
            authority: t.authority,
            path: i
          });
        }
        async getRealUriAsync(e) {
          if (e.scheme !== ft.file && e.scheme !== ft.vscodeRemote) return e;
          const t = e.toString(),
            n = this._realPathCache.get(t);
          if (n !== void 0) return n;
          try {
            const i = await this.fileService.realpath(e);
            return this._realPathCache.set(t, i), i;
          } catch {
            try {
              const r = fl(e),
                s = await this.fileService.realpath(r),
                o = this.uriIdentityService.extUri.relativePath(r, e) ?? null,
                a = o !== null && o !== "" ? Zr(s, o) : s;
              return this._realPathCache.set(t, a), a;
            } catch {
              return this._realPathCache.set(t, e), e;
            }
          }
        }
        async getRealWorkspaceFolders() {
          const e = this.getEffectiveWorkspaceFolders();
          if (e.length === 0) return e;
          const t = [];
          for (const n of e) {
            const i = await this.getRealUriAsync(n.uri);
            if (this.uriIdentityService.extUri.isEqual(i, n.uri)) {
              t.push(n);
              continue;
            }
            t.push({
              uri: i,
              name: n.name,
              index: n.index,
              toResource: r => Zr(i, r)
            });
          }
          return t;
        }
        cleanupWorktreeCursorIgnoreEntries(e) {
          const t = Ae.file(e),
            n = [];
          for (const i of Object.keys(this._ignoreMapping)) try {
            const r = Ae.parse(i);
            this.uriIdentityService.extUri.isEqualOrParent(r, t) && n.push(i);
          } catch {}
          if (n.length > 0) {
            for (const i of n) delete this._ignoreMapping[i], delete this._ignorePatternsMapping[i];
            this.logService.info(`[CursorIgnore] Cleaned up ${n.length} .cursorignore entries for removed worktree at ${e}`), this._onDidCursorIgnoreChange.fire({});
          }
        }
        async shouldIgnoreUri(e, t) {
          const n = await this.getRealUriAsync(e),
            i = await this.getRealWorkspaceFolders();
          return this.shouldIgnoreUriWithWorkspaceFolders(n, t, i);
        }
        initializeGlobalIgnoreList() {
          const e = this.configurationService.getValue(bSi) || [];
          this._globalIgnorePatterns = e, e.length > 0 ? this._globalIgnore = wNe({
            allowRelativePaths: !0
          }).add(e) : this._globalIgnore = void 0;
        }
        addOnCursorIgnoreLoadedCallback(e) {
          this._ignoreLoaded ? e() : this._rulesLoaded.p.then(e);
        }
        async waitForRulesLoaded(e) {
          return this._ignoreLoaded || !this._rulesLoadStalled.isSettled && (await Promise.race([this._rulesLoaded.p.then(() => !0), this._rulesLoadStalled.p.then(() => !1)])) ? !0 : (this._didLogRulesWithheld || (this._didLogRulesWithheld = !0, this.logService.warn(`[CursorIgnore] .cursorignore rules are not loaded; withholding file content (first reader: ${e})`)), this.metricsService.increment({
            stat: "cursor_ignore.rules_wait_timeout",
            tags: {
              reader: e
            }
          }), !1);
        }
        async initializeIgnoreMapping() {
          const e = Date.now();
          this._initTimeout.setIfNotSet(() => {
            this.logService.warn(`[CursorIgnore] .cursorignore discovery has not completed after ${TIo}ms; context reads that wait for it are still blocked`), this.metricsService.increment({
              stat: "cursor_ignore.initial_load_slow"
            });
          }, TIo);
          for (let t = 1;; t++) {
            if (this._cancellationToken.isCancellationRequested) return;
            try {
              await this.loadIgnoreMapping();
            } catch (r) {
              if (this._cancellationToken.isCancellationRequested) return;
              this.logService.warn(`[CursorIgnore] .cursorignore discovery failed (attempt ${t}); retrying`, r), this.metricsService.increment({
                stat: "cursor_ignore.initial_load_retry",
                tags: {
                  attempt: String(Math.min(t, CIo))
                }
              });
              const s = Math.min(HEh * 2 ** (t - 1), WEh);
              try {
                await $l(s, this._cancellationToken);
              } catch {
                return;
              }
              continue;
            }
            this._rulesLoaded.complete(), this._initTimeout.cancel(), this.clearCaches();
            const i = Date.now() - e;
            this.metricsService.distribution({
              stat: "cursor_ignore.initial_load_time_ms",
              value: i,
              tags: {
                attempts: String(Math.min(t, CIo))
              }
            });
            return;
          }
        }
        async loadIgnoreMapping() {
          const e = this.getEffectiveWorkspaceFolders(),
            t = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.ignoreSymlinks ?? !1,
            n = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings,
            r = n?.cursorIgnore?.ignoreSymlinks || t,
            s = this._queryBuilder.file(e, {
              _reason: "cursorIgnoreCheck",
              includePattern: ["**/.cursorignore"],
              maxResults: 0,
              ignoreSymlinks: r
            }),
            o = await this.searchService.fileSearch(s, this._cancellationToken);
          this._ignoreScanSkippedFolders = this.getScanSkippedFolders(e.map(h => h.uri)).map(h => Ae.file(h));
          for (const h of o.results) try {
            const p = await this.fileService.readFile(h.resource),
              g = this.parseIgnoreRules(p.value.toString()),
              f = h.resource.toString().substring(0, h.resource.toString().lastIndexOf(".cursorignore"));
            g.length > 0 ? (this._ignoreMapping[f] = wNe().add(g), this._ignorePatternsMapping[f] = g) : (this._ignoreMapping[f] = "no-ignore", this._ignorePatternsMapping[f] = "no-ignore");
          } catch (p) {
            this.logService.error(`Error processing .cursorignore file at ${h.resource.toString()}:`, p);
          }
          const a = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.hierarchicalEnabled ?? !1,
            l = n?.cursorIgnore?.hierarchicalEnabled || a;
          let u = 0;
          if (l) for (const h of e) {
            const p = this.collectHierarchicalDirectories(h.uri, {
              skipWorkspace: !1
            });
            for (const g of p) try {
              await this.handleNewHierarchyCursorIgnore(g), this._ignoreMapping[g.toString()] !== "no-ignore" && u++;
            } catch (f) {
              this.logService.error(`Error loading hierarchical .cursorignore at ${g.toString()}:`, f);
            }
          }
        }
        getAdminBlocklistPatterns() {
          return this.reactiveStorageService.applicationUserPersistentStorage.teamBlocklist ?? [];
        }
        getAdminBlockRepos() {
          return this.reactiveStorageService.applicationUserPersistentStorage.teamBlockRepos ?? [];
        }
        hasAllowlistRepos() {
          return this.getAdminBlockRepos().some(t => t.type === "ALLOW");
        }
        findIgnoreMappingKeyForCursorignoreUri(e) {
          const t = e.toString(),
            n = t.substring(0, t.lastIndexOf(".cursorignore"));
          if (n in this._ignoreMapping) return n;
          for (const i of Object.keys(this._ignoreMapping)) {
            const r = Ae.parse(i + ".cursorignore");
            if (this.uriIdentityService.extUri.isEqual(e, r)) return i;
          }
        }
        getScanSkippedFolders(e) {
          const t = {
            platform: Bfe ?? "",
            homeDirectory: this.pathService.userHome({
              preferLocal: !0
            }).fsPath
          };
          return e.filter(n => n.scheme === ft.file).flatMap(n => njv(n.fsPath, t));
        }
        isInIgnoreScanSkippedFolder(e) {
          return this._ignoreScanSkippedFolders.some(t => this.uriIdentityService.extUri.isEqualOrParent(e, t));
        }
        async handleNewHierarchyCursorIgnore(e) {
          const t = Ae.joinPath(e, ".cursorignore");
          if (await this.fileService.exists(t)) {
            const n = await this.fileService.readFile(t),
              i = this.parseIgnoreRules(n.value.toString());
            i.length > 0 ? (this._ignoreMapping[e.toString()] = wNe().add(i), this._ignorePatternsMapping[e.toString()] = i) : (this._ignoreMapping[e.toString()] = "no-ignore", this._ignorePatternsMapping[e.toString()] = "no-ignore");
          } else this._ignoreMapping[e.toString()] = "no-ignore", this._ignorePatternsMapping[e.toString()] = "no-ignore";
        }
        collectHierarchicalDirectories(e, t = {
          skipWorkspace: !1
        }) {
          const n = [];
          let i = e,
            r = 0;
          const s = 100;
          for (; fl(i) !== i;) {
            if (r >= s) {
              console.error(`Max depth of ${s} reached while populating hierarchy cursor ignore.`);
              break;
            }
            i = fl(i), i.toString().endsWith("/") || (i = Ae.parse(i.toString() + "/")), !(t.skipWorkspace && this.workspaceContextService.isInsideWorkspace(i) && this._ignoreLoaded && !this.isInIgnoreScanSkippedFolder(i)) && (t.skipPending && this._pendingIgnorePaths.has(i.toString()) || this._ignoreMapping[i.toString()] === void 0 && (n.push(i), r++));
          }
          return n;
        }
        populatesHierarchyCursorIgnore(e) {
          if (!this.fileService.hasProvider(e)) return !1;
          const t = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.hierarchicalEnabled ?? !1,
            r = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings?.cursorIgnore?.hierarchicalEnabled || t,
            s = this.isInIgnoreScanSkippedFolder(e);
          if (!r && !s) return !1;
          const o = this.collectHierarchicalDirectories(e, {
            skipWorkspace: !0,
            skipPending: !1
          }).filter(l => r || this.isInIgnoreScanSkippedFolder(l));
          let a = !1;
          const c = [];
          for (const l of o) this._pendingIgnorePaths.has(l.toString()) ? a = !0 : (c.push(l), this._pendingIgnorePaths.add(l.toString()));
          return c.length > 0 && Promise.all(c.map(l => this.handleNewHierarchyCursorIgnore(l).catch(u => {
            this.logService.error(`Error populating hierarchy cursor ignore for ${l.toString()}:`, u);
          }).finally(() => {
            this._pendingIgnorePaths.delete(l.toString());
          }))).finally(() => {
            this._ignoreLoaded && this._onDidCursorIgnoreChange.fire({});
          }), a || c.length > 0;
        }
        baseUriFor(e) {
          let t = this._parsedBaseCache.get(e);
          return t === void 0 && (t = Ae.parse(e), this._parsedBaseCache.set(e, t)), t;
        }
        clearCaches() {
          this._cache.clear(), this._parsedBaseCache.clear();
        }
        shouldIgnoreUriSync(e, t) {
          e = Ae.revive(e);
          const n = e.toString();
          if (this._cache.has(n)) {
            const s = this._cache.get(n);
            return s === null ? void 0 : s;
          }
          const i = this.getEffectiveWorkspaceFolders(),
            r = this.shouldIgnoreUriWithWorkspaceFolders(e, t, i);
          return r?.type === "cursorIgnore" && r.source === htr || this._cache.set(n, r ?? null), r;
        }
        shouldIgnoreUriWithWorkspaceFolders(e, t, n) {
          if (this.isAdminBlocked(e)) return {
            type: "adminBlock"
          };
          if (this.isUnderWorktreesDir(e) || e.scheme !== ft.file && e.scheme !== ft.vscodeRemote) return;
          if (n.length === 0 && !t?.gitWorktree) return {
            type: "outOfWorkspace"
          };
          const r = t?.gitWorktree ? !1 : this.populatesHierarchyCursorIgnore(e);
          let s = !1;
          for (const [p, g] of Object.entries(this._ignoreMapping)) {
            const f = this.baseUriFor(p);
            if (!this.uriIdentityService.extUri.isEqualOrParent(e, f)) continue;
            const b = this.uriIdentityService.extUri.relativePath(f, e) ?? "";
            if (g && g === "no-ignore" || b === "" || /^[a-zA-Z]:[\\/]/.test(b) || /^\.*\/|^\.+$/.test(b)) continue;
            const y = g.test(b);
            if (y.ignored && !y.unignored) return {
              type: "cursorIgnore",
              source: p
            };
            y.unignored && (s = !0);
          }
          if (!s && this._globalIgnore) {
            let p,
              g = n,
              f;
            if (t?.gitWorktree) {
              if (f = this.uriFromFsPathUsingBase(t.gitWorktree.worktreePath, e), !f) return {
                type: "outOfWorkspace"
              };
              const v = g[0]?.name ?? "workspace";
              g = [{
                uri: f,
                name: v,
                index: 0,
                toResource: b => Zr(f, b)
              }];
            }
            if (g.length > 0) {
              const v = g.find(b => this.uriIdentityService.extUri.isEqualOrParent(e, b.uri));
              if (v) {
                if (f && this.uriIdentityService.extUri.isEqualOrParent(e, f) ? p = this.uriIdentityService.extUri.relativePath(f, e) ?? "" : p = this.uriIdentityService.extUri.relativePath(v.uri, e) ?? "", p === "" || /^[a-zA-Z]:[\\/]/.test(p)) return;
              } else {
                const b = e.path.split("/");
                p = b[b.length - 1];
              }
            } else {
              const v = e.path.split("/");
              p = v[v.length - 1];
            }
            if (this._globalIgnore.ignores(p)) return {
              type: "cursorIgnore",
              source: "globalIgnore"
            };
          }
          let o = n,
            a;
          if (t?.gitWorktree) {
            if (a = this.uriFromFsPathUsingBase(t.gitWorktree.worktreePath, e), !a) return {
              type: "outOfWorkspace"
            };
            const p = o[0]?.name ?? "workspace";
            o = [{
              uri: a,
              name: p,
              index: 0,
              toResource: g => Zr(a, g)
            }];
          }
          if (o.length === 0) return {
            type: "outOfWorkspace"
          };
          const c = o.find(p => this.uriIdentityService.extUri.isEqualOrParent(e, p.uri));
          if (!c) return {
            type: "outOfWorkspace"
          };
          let l;
          if (a && this.uriIdentityService.extUri.isEqualOrParent(e, a)) {
            if (l = this.uriIdentityService.extUri.relativePath(a, e) ?? "", l === "") return;
          } else l = this.uriIdentityService.extUri.relativePath(c.uri, e) ?? "";
          const h = (Ho ? C4c(l) : l).split("/");
          if (r) return t && this.metricsService.increment({
            stat: "cursor_ignore.hierarchical_blocked_still_loading",
            value: 1
          }), {
            type: "cursorIgnore",
            source: htr
          };
        }
        shouldIgnoreUriUncached(e, t) {
          const n = this.getEffectiveWorkspaceFolders();
          return this.shouldIgnoreUriWithWorkspaceFolders(e, t, n);
        }
        shouldBlockUriFromReading(e) {
          if (e.scheme === ft.cursorWorker) {
            if (K5n(e)) return this.getAdminBlockRepos().length > 0;
            const n = this._cursorWorkerRepoUrls.get(e.authority);
            return this.isAdminBlockedForRepoPaths({
              repoUrls: n?.at(-1) ?? [],
              relativePath: e.path
            });
          }
          const t = this.shouldIgnoreUriSync(e);
          return t !== void 0 && t.type !== "outOfWorkspace";
        }
        registerCursorWorkerRepoUrls(e) {
          const t = this._cursorWorkerRepoUrls.get(e.agentId) ?? [],
            n = [...e.repoUrls];
          return t.push(n), this._cursorWorkerRepoUrls.set(e.agentId, t), en(() => {
            const i = t.indexOf(n);
            i !== -1 && t.splice(i, 1), t.length === 0 && this._cursorWorkerRepoUrls.delete(e.agentId);
          });
        }
        getSerializableIgnoreMapping() {
          const e = {};
          for (const [t, n] of Object.entries(this._ignorePatternsMapping)) Array.isArray(n) && (e[t] = n);
          if (this._globalIgnore && this._globalIgnorePatterns.length > 0) {
            const t = this.getEffectiveWorkspaceFolders();
            for (const n of t) {
              const i = n.uri.toString(),
                r = e[i];
              Array.isArray(r) ? e[i] = [...this._globalIgnorePatterns, ...r] : e[i] = [...this._globalIgnorePatterns];
            }
          }
          return e;
        }
        async filterCursorIgnoredFiles(e, t, n) {
          if (await this.waitForRulesLoaded(n)) return e.filter(i => !this.shouldBlockUriFromReading(t(i)));
        }
        async reloadCursorIgnoreForDirectory(e) {
          const t = await this.getRealUriAsync(e),
            i = Ae.joinPath(t, ".cursorignore").toString(),
            r = i.substring(0, i.lastIndexOf(".cursorignore")),
            o = Ae.joinPath(e, ".cursorignore").toString(),
            a = o.substring(0, o.lastIndexOf(".cursorignore"));
          a !== r && (delete this._ignoreMapping[a], delete this._ignorePatternsMapping[a]), delete this._ignoreMapping[r], delete this._ignorePatternsMapping[r];
          const c = Ae.joinPath(e, ".cursorignore");
          try {
            const l = await this.fileService.readFile(c),
              u = this.parseIgnoreRules(l.value.toString());
            u.length > 0 ? (this._ignoreMapping[r] = wNe().add(u), this._ignorePatternsMapping[r] = u) : (this._ignoreMapping[r] = "no-ignore", this._ignorePatternsMapping[r] = "no-ignore");
          } catch {
            this._ignoreMapping[r] = "no-ignore", this._ignorePatternsMapping[r] = "no-ignore";
          }
          this.clearCaches(), this._onDidCursorIgnoreChange.fire({});
        }
        async initializeGitRepoMapping(e) {
          await this.waitForGitContextProviderForMapping(), e.providerReadyMs = Date.now();
          const t = this.getEffectiveWorkspaceFolders(),
            n = new Set(),
            i = t.map(u => u.uri.scheme === ft.vscodeRemote ? u.uri.path : u.uri.fsPath),
            r = this.getScanSkippedFolders(t.map(u => u.uri)),
            s = 100,
            o = new Set(["node_modules", ".turbo", ".next", ".cache", ".pnpm", ".yarn", "dist", "build", "out", "target", ".vscode", ".idea", "venv", "__pycache__", "logs", "tmp", "temp"]);
          await NEh(this.fileService, this.logService, t.map(u => u.uri), n, i, {
            maxDepth: s,
            dirsToSkip: o,
            pathsToSkip: new Set(r),
            maxConcurrent: 20
          }), e.repoSearchDoneMs = Date.now(), e.candidateRepoCount = i.length, this._gitRepoLocations = i;
          const c = new Map();
          let l = 0;
          for (const u of this._gitRepoLocations) try {
            const h = await this.gitContextService.getGitUpstreamURL(u),
              p = await this.gitContextService.getGitRoot(u);
            p && c.set(p, h);
          } catch (h) {
            l++, console.warn(`Failed to get Git upstream URL for ${u}: ${h}`);
          }
          e.gitLookupsDoneMs = Date.now(), this._gitRepoUpstreamUrls = c, this._gitRepoScanSkippedFolders = r.map(u => this.normalizePathForComparison(u).toLowerCase()), this._gitReposInitialized = !0, this.emitAdminRepoListGitMappingMetrics({
            candidateRepoCount: this._gitRepoLocations.length,
            mappedRepoWithUpstreamCount: Array.from(c.values()).filter(u => u !== void 0).length,
            repoMetadataFailureCount: l
          }), this._onDidCursorIgnoreChange.fire({});
        }
        async waitForGitContextProviderForMapping() {
          try {
            await this.gitContextService.waitForGitContextProvider(EIo);
            return;
          } catch (e) {
            if (Ia(e)) throw e;
          }
          this.logService.warn(`[CursorIgnore] git context provider has not registered after ${EIo}ms; repo blocklist keeps applying name-based backup rules until it does`), this.metricsService.increment({
            stat: "cursor_admin_repo_list.git_provider_wait_timeout"
          }), await this.gitContextService.waitForGitContextProvider();
        }
        normalizePathForComparison(e) {
          return W3n(e, {
            lowercaseOnWindows: !0
          });
        }
        isOutsideGitRepoScan(e) {
          if (this._gitRepoScanSkippedFolders.length === 0) return !1;
          const t = e.toLowerCase();
          return this._gitRepoScanSkippedFolders.some(n => t === n || t.startsWith(n + "/"));
        }
        isUnderWorktreesDir(e) {
          const t = e.scheme === ft.vscodeRemote ? e.path : e.fsPath,
            n = this.normalizePathForComparison(t);
          return n === this._worktreesDirPath || n.startsWith(this._worktreesDirPath + "/");
        }
        isWildcardUrl(e) {
          return e.trim() === "*";
        }
        isPathPatternUrl(e) {
          return !e.includes("://") && !e.includes("github.com") && !e.includes("gitlab.com") && !e.includes("bitbucket.org") && !e.includes("@");
        }
        matchesRepoFilePattern(e, t) {
          const n = e.trim();
          return n === "*" ? t !== "" && this.relativePathKind(t) === "inside" : (t === "" || t === ".") && (n === "**" || n === "**/*") ? !0 : EF(n, t);
        }
        getRelativePathFromWorkspaceRoot(e) {
          const t = this.getEffectiveWorkspaceFolders();
          let n,
            i = -1;
          for (const r of t) {
            const s = this.normalizePathForComparison(r.uri.fsPath);
            (e === s || e.startsWith(s + "/")) && s.length > i && (i = s.length, n = e === s ? "" : e.substring(s.length + 1));
          }
          return n ?? e;
        }
        matchesWildcardOrPathPatternBlockRepos(e, t) {
          for (const n of e) if (this.isWildcardUrl(n.url)) {
            if (n.patterns.some(r => EF(r.pattern, t))) return !0;
          } else if (this.isPathPatternUrl(n.url) && EF(n.url, t)) return !0;
          return !1;
        }
        matchesPotentialGlobRepoUrlBlockReposBeforeGitInit(e, t) {
          const n = this.relativePathKind(t);
          if (n !== "inside" && n !== "empty") return !1;
          for (const i of e) {
            const r = this.normalizeRepoUrl(i.url);
            if (!(this.isWildcardUrl(i.url) || this.isPathPatternUrl(i.url) || !$Eh.test(r)) && i.patterns.some(s => this.matchesRepoFilePattern(s.pattern, t))) return !0;
          }
          return !1;
        }
        doesBlockPatternAffectDirectoryListing(e, t) {
          const n = e.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
          if (!n) return !1;
          const i = t.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, ""),
            r = n.split("/").filter(o => o.length > 0),
            s = i ? i.split("/").filter(o => o.length > 0) : [];
          return this.canBlockPatternMatchDirectoryPrefix(r, s, !1, !1);
        }
        canBlockPatternMatchDirectoryPrefix(e, t, n, i) {
          if (t.length === 0) return this.canRemainingBlockPatternAffectDirectoryListing(e, n);
          if (e.length === 0) return !1;
          const r = e[0],
            s = t[0];
          return !r || !s ? !1 : r === "**" ? this.canBlockPatternMatchDirectoryPrefix(e.slice(1), t, n, !0) || this.canBlockPatternMatchDirectoryPrefix(e, t.slice(1), !0, !0) : s === "**" && !i ? this.canBlockPatternMatchDirectoryPrefix(e, t.slice(1), n, !1) || this.canBlockPatternMatchDirectoryPrefix(e.slice(1), t, !1, !1) : EF(r, s) ? this.canBlockPatternMatchDirectoryPrefix(e.slice(1), t.slice(1), !1, !1) : !i && this.canListedGlobSegmentMatchPatternSegment(s, r) ? this.canBlockPatternMatchDirectoryPrefix(e.slice(1), t.slice(1), !1, !1) : !1;
        }
        canRemainingBlockPatternAffectDirectoryListing(e, t) {
          return e.every(n => n === "**") || this.canBlockPatternMatchSingleListedChild(e) ? !0 : !t && e[0] !== "**";
        }
        canBlockPatternMatchSingleListedChild(e) {
          if (e.length === 0) return !1;
          const t = e.slice(1);
          return e[0] === "**" ? t.every(n => n === "**") || this.canBlockPatternMatchSingleListedChild(t) : t.every(n => n === "**");
        }
        canListedGlobSegmentMatchPatternSegment(e, t) {
          return this.containsShellGlobMetacharacter(e) && EF(e, t);
        }
        containsShellGlobMetacharacter(e) {
          return /[*?[{]/.test(e);
        }
        relativePathKind(e) {
          return e === void 0 ? "unknown" : e === "" ? "empty" : e === ".." || e.startsWith("../") || e.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(e) ? "outside_or_unknown" : "inside";
        }
        isAdminBlockedForRepoPaths(e) {
          return this.createAdminBlockedRepoPathsPredicate(e.repoUrls)?.(e.relativePath) ?? !1;
        }
        createAdminBlockedRepoPathsPredicate(e) {
          const t = this.getAdminBlockRepos();
          if (t.length === 0) return;
          const n = t.filter(a => a.type !== "ALLOW"),
            i = t.filter(a => a.type === "ALLOW"),
            r = n.filter(a => e.some(c => this.doesRepoUrlMatch(a.url, c))),
            s = e.map(a => i.filter(c => this.doesRepoUrlMatch(c.url, a))),
            o = (a, c) => a.some(l => l.patterns.some(u => this.matchesRepoFilePattern(u.pattern, c)));
          return a => {
            const c = a.replaceAll("\\", "/").replace(/^\/+/, "");
            return this.relativePathKind(c) !== "inside" || this.matchesWildcardOrPathPatternBlockRepos(n, c) || o(r, c) ? !0 : i.length > 0 && (e.length === 0 || s.some(l => !o(l, c)));
          };
        }