constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
          super(), this.workspaceContextService = t, this.fileService = e, this.logService = n, this.searchService = i, this.reactiveStorageService = r, this.instantiationService = s, this.repositoryService = o, this.gitContextService = a, this.configurationService = l, this.uriIdentityService = c, this.worktreeManagerService = u, this.metricsService = d, this.outputService = h, this.pathService = p, this.workspaceCollectionService = f, this.environmentService = g, this._ignoreMapping = {}, this._ignorePatternsMapping = {}, this._pendingIgnorePaths = new Set(), this._globalIgnorePatterns = [], this._rulesLoaded = new df(), this._rulesLoadStalled = new df(), this._didLogRulesWithheld = !1, this._gitRepoLocations = [], this._gitRepoUpstreamUrls = new Map(), this._gitRepoScanSkippedFolders = [], this._ignoreScanSkippedFolders = [], this._cursorWorkerRepoUrls = new Map(), this._didStartGitRepoScanning = !1, this._gitReposInitialized = !1, this._serviceStartMs = Date.now(), this._gitRepoRemapRunning = !1, this._gitRepoRemapPending = !1, this._materializedWorkspaceFoldersCache = void 0, this._onDidCursorIgnoreChange = this._register(new Ze()), this.onDidCursorIgnoreChange = this._onDidCursorIgnoreChange.event, this._cache = new Mv(2e3, .5), this._parsedBaseCache = new Map(), this._scannedOutOfWorkspaceRoots = new Set(), this._scannedOutOfWorkspaceAncestorRoots = new Set(), this._realPathCache = new Map(), this._initTimeout = this._register(new ZE()), this._isAggregateWorkspaceInstance = this.environmentService.glassWorkspaceRole === "rootWorkspace";
          const _ = this.pathService.userHome({
              preferLocal: !0
            }),
            b = st.joinPath(_, ".cursor");
          this._cursorDataDirPath = this.normalizePathForComparison(b.scheme === Mt.vscodeRemote ? b.path : b.fsPath);
          const y = st.joinPath(_, ".cursor", "worktrees");
          this._worktreesDirPath = this.normalizePathForComparison(y.scheme === Mt.vscodeRemote ? y.path : y.fsPath), this._cancellationTokenSource = new Al(), this._cancellationToken = this._cancellationTokenSource.token, this._register({
            dispose: () => {
              this._cancellationTokenSource.dispose(!0);
            }
          }), this._register(this._onDidCursorIgnoreChange.event(() => {
            this.clearCaches();
          })), this._register(this.fileService.onDidFilesChange(async k => {
            if (k.gotAdded()) {
              const w = k.rawAdded.filter(T => T.path.endsWith(".cursorignore"));
              for (const T of w) {
                const I = T.toString(),
                  A = I.substring(0, I.lastIndexOf(".cursorignore"));
                try {
                  const P = await this.fileService.readFile(T),
                    M = this.parseIgnoreRules(P.value.toString());
                  M.length > 0 ? (this._ignoreMapping[A] = yze().add(M), this._ignorePatternsMapping[A] = M) : (this._ignoreMapping[A] = "no-ignore", this._ignorePatternsMapping[A] = "no-ignore"), this._onDidCursorIgnoreChange.fire({});
                } catch (P) {
                  console.error(`Error processing new .cursorignore file at ${T.toString()}:`, P);
                }
              }
            }
            if (k.gotDeleted()) {
              const w = k.rawDeleted.filter(T => T.path.endsWith(".cursorignore"));
              for (const T of w) {
                const I = T.toString(),
                  A = I.substring(0, I.lastIndexOf(".cursorignore"));
                delete this._ignoreMapping[A], delete this._ignorePatternsMapping[A];
              }
              w.length > 0 && this._onDidCursorIgnoreChange.fire({});
            }
            if (k.gotUpdated()) {
              const w = k.rawUpdated.filter(T => T.path.endsWith(".cursorignore"));
              for (const T of w) {
                const I = this.findIgnoreMappingKeyForCursorignoreUri(T);
                if (I !== void 0) try {
                  const A = await this.fileService.readFile(T),
                    P = this.parseIgnoreRules(A.value.toString());
                  P.length > 0 ? (this._ignoreMapping[I] = yze().add(P), this._ignorePatternsMapping[I] = P) : (this._ignoreMapping[I] = "no-ignore", this._ignorePatternsMapping[I] = "no-ignore"), this._onDidCursorIgnoreChange.fire({});
                } catch (A) {
                  this.logService.error(`Error processing updated .cursorignore file at ${T.toString()}:`, A);
                }
              }
            }
          }));
          const S = this.reactiveStorageService.onChangeEffectManuallyDisposed({
            onChange: ({
              deps: k
            }) => {
              const [w, T, I] = k;
              (w !== void 0 || T !== void 0 || I !== void 0) && (this.startGitRepoMappingIfNeeded(), this.getEffectiveWorkspaceFolders().length > 0 && this._onDidCursorIgnoreChange.fire({}));
            },
            deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.teamAllowlist, () => this.reactiveStorageService.applicationUserPersistentStorage.teamBlocklist, () => this.reactiveStorageService.applicationUserPersistentStorage.teamBlockRepos]
          });
          this._register(S), this._isAggregateWorkspaceInstance && (this._register(this.workspaceCollectionService.onDidChangeMaterializedWorkspaceIdentifiers(() => {
            this._onMaterializedWorkspacesChanged();
          })), this._register(this.workspaceCollectionService.onDidChangeMaterializedWorkspaceFolders(() => {
            this._onMaterializedWorkspacesChanged();
          }))), this._register(this.fileService.onDidChangeFileSystemProviderRegistrations(k => {
            this.doesAnyWorkspaceFolderUseScheme(k.scheme) && this._onMaterializedWorkspacesChanged();
          })), this._register(this.configurationService.onDidChangeConfiguration(k => {
            k.affectsConfiguration(R0r) && (this.initializeGlobalIgnoreList(), this._onDidCursorIgnoreChange.fire({}));
          })), this._register(this.worktreeManagerService.onDidRemoveWorktree(k => {
            this.cleanupWorktreeCursorIgnoreEntries(k);
          })), this._queryBuilder = this.instantiationService.createInstance(GCe), this.initializeGlobalIgnoreList(), this._register($l(() => this._rulesLoadStalled.complete(), FSf)), this._register(On(() => this._rulesLoadStalled.complete())), this.initializeIgnoreMapping(), this.repositoryService.setIsUriCursorIgnored(k => this.shouldBlockUriFromReading(k)), this.startGitRepoMappingIfNeeded();
        }
        get _ignoreLoaded() {
          return this._rulesLoaded.isResolved;
        }
        getEffectiveWorkspaceFolders() {
          const t = this.workspaceContextService.getWorkspace().folders;
          if (!this._isAggregateWorkspaceInstance) return [...t];
          const e = this.getMaterializedWorkspaceFoldersCached();
          if (e.length === 0) return [...t];
          const n = new Set(),
            i = [];
          for (const r of t) {
            const s = this.uriIdentityService.extUri.getComparisonKey(r.uri, !0);
            n.has(s) || (n.add(s), i.push(r));
          }
          for (const r of e) {
            if (!this.fileService.hasProvider(r.uri)) continue;
            const s = this.uriIdentityService.extUri.getComparisonKey(r.uri, !0);
            n.has(s) || (n.add(s), i.push(r));
          }
          return i;
        }
        getMaterializedWorkspaceFoldersCached() {
          return this._materializedWorkspaceFoldersCache === void 0 && (this._materializedWorkspaceFoldersCache = this.workspaceCollectionService.getMaterializedWorkspaceFolders()), this._materializedWorkspaceFoldersCache;
        }
        doesAnyWorkspaceFolderUseScheme(t) {
          for (const e of this.workspaceContextService.getWorkspace().folders) if (e.uri.scheme === t) return !0;
          if (!this._isAggregateWorkspaceInstance) return !1;
          for (const e of this.getMaterializedWorkspaceFoldersCached()) if (e.uri.scheme === t) return !0;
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
                const t = this._gitReposInitialized,
                  e = {
                    startMs: Date.now()
                  };
                let n = "mapped";
                try {
                  await this.initializeGitRepoMapping(e);
                } catch (i) {
                  if (this.logService.error("[CursorIgnore] Error initializing git repo mapping:", i), Ra(i)) continue;
                  n = "failed";
                }
                this.emitAdminRepoListGitMappingDurationMetrics(n, t, e);
              }
            } finally {
              this._gitRepoRemapRunning = !1;
            }
          }
        }
        uriFromFsPathUsingBase(t, e) {
          if (!e) return st.file(t);
          const n = t.replace(/\\/g, "/"),
            i = n.startsWith("/") ? n : "/" + n;
          return st.from({
            scheme: e.scheme,
            authority: e.authority,
            path: i
          });
        }
        async getRealUriAsync(t) {
          if (t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote) return t;
          const e = t.toString(),
            n = this._realPathCache.get(e);
          if (n !== void 0) return n;
          try {
            const i = await this.fileService.realpath(t);
            return this._realPathCache.set(e, i), i;
          } catch {
            try {
              const r = Dc(t),
                s = await this.fileService.realpath(r),
                o = this.uriIdentityService.extUri.relativePath(r, t) ?? null,
                a = o !== null && o !== "" ? js(s, o) : s;
              return this._realPathCache.set(e, a), a;
            } catch {
              return this._realPathCache.set(e, t), t;
            }
          }
        }
        async getRealWorkspaceFolders() {
          const t = this.getEffectiveWorkspaceFolders();
          if (t.length === 0) return t;
          const e = [];
          for (const n of t) {
            const i = await this.getRealUriAsync(n.uri);
            if (this.uriIdentityService.extUri.isEqual(i, n.uri)) {
              e.push(n);
              continue;
            }
            e.push({
              uri: i,
              name: n.name,
              index: n.index,
              toResource: r => js(i, r)
            });
          }
          return e;
        }
        cleanupWorktreeCursorIgnoreEntries(t) {
          const e = st.file(t),
            n = [];
          for (const i of Object.keys(this._ignoreMapping)) try {
            const r = st.parse(i);
            this.uriIdentityService.extUri.isEqualOrParent(r, e) && n.push(i);
          } catch {}
          if (n.length > 0) {
            for (const i of n) delete this._ignoreMapping[i], delete this._ignorePatternsMapping[i];
            this.logService.info(`[CursorIgnore] Cleaned up ${n.length} .cursorignore entries for removed worktree at ${t}`), this._onDidCursorIgnoreChange.fire({});
          }
        }
        async shouldIgnoreUri(t, e) {
          const n = await this.getRealUriAsync(t),
            i = await this.getRealWorkspaceFolders();
          return this.shouldIgnoreUriWithWorkspaceFolders(n, e, i);
        }
        initializeGlobalIgnoreList() {
          const t = this.configurationService.getValue(R0r) || [];
          this._globalIgnorePatterns = t, t.length > 0 ? this._globalIgnore = yze({
            allowRelativePaths: !0
          }).add(t) : this._globalIgnore = void 0;
        }
        addOnCursorIgnoreLoadedCallback(t) {
          this._ignoreLoaded ? t() : this._rulesLoaded.p.then(t);
        }
        async waitForRulesLoaded(t) {
          return this._ignoreLoaded || !this._rulesLoadStalled.isSettled && (await Promise.race([this._rulesLoaded.p.then(() => !0), this._rulesLoadStalled.p.then(() => !1)])) ? !0 : (this._didLogRulesWithheld || (this._didLogRulesWithheld = !0, this.logService.warn(`[CursorIgnore] .cursorignore rules are not loaded; withholding file content (first reader: ${t})`)), this.metricsService.increment({
            stat: "cursor_ignore.rules_wait_timeout",
            tags: {
              reader: t
            }
          }), !1);
        }
        async initializeIgnoreMapping() {
          const t = Date.now();
          this._initTimeout.setIfNotSet(() => {
            this.logService.warn(`[CursorIgnore] .cursorignore discovery has not completed after ${qdl}ms; context reads that wait for it are still blocked`), this.metricsService.increment({
              stat: "cursor_ignore.initial_load_slow"
            });
          }, qdl);
          for (let e = 1;; e++) {
            if (this._cancellationToken.isCancellationRequested) return;
            try {
              await this.loadIgnoreMapping();
            } catch (r) {
              if (this._cancellationToken.isCancellationRequested) return;
              this.logService.warn(`[CursorIgnore] .cursorignore discovery failed (attempt ${e}); retrying`, r), this.metricsService.increment({
                stat: "cursor_ignore.initial_load_retry",
                tags: {
                  attempt: String(Math.min(e, Gdl))
                }
              });
              const s = Math.min(LSf * 2 ** (e - 1), OSf);
              try {
                await pd(s, this._cancellationToken);
              } catch {
                return;
              }
              continue;
            }
            this._rulesLoaded.complete(), this._initTimeout.cancel(), this.clearCaches();
            const i = Date.now() - t;
            this.metricsService.distribution({
              stat: "cursor_ignore.initial_load_time_ms",
              value: i,
              tags: {
                attempts: String(Math.min(e, Gdl))
              }
            });
            return;
          }
        }
        async loadIgnoreMapping() {
          const t = this.getEffectiveWorkspaceFolders(),
            e = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.ignoreSymlinks ?? !1,
            n = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings,
            r = n?.cursorIgnore?.ignoreSymlinks || e,
            s = this._queryBuilder.file(t, {
              _reason: "cursorIgnoreCheck",
              includePattern: ["**/.cursorignore"],
              maxResults: 0,
              ignoreSymlinks: r
            }),
            o = await this.searchService.fileSearch(s, this._cancellationToken);
          this._ignoreScanSkippedFolders = this.getScanSkippedFolders(t.map(d => d.uri)).map(d => st.file(d));
          for (const d of o.results) try {
            const h = await this.fileService.readFile(d.resource),
              p = this.parseIgnoreRules(h.value.toString()),
              f = d.resource.toString().substring(0, d.resource.toString().lastIndexOf(".cursorignore"));
            p.length > 0 ? (this._ignoreMapping[f] = yze().add(p), this._ignorePatternsMapping[f] = p) : (this._ignoreMapping[f] = "no-ignore", this._ignorePatternsMapping[f] = "no-ignore");
          } catch (h) {
            this.logService.error(`Error processing .cursorignore file at ${d.resource.toString()}:`, h);
          }
          const a = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.hierarchicalEnabled ?? !1,
            c = n?.cursorIgnore?.hierarchicalEnabled || a;
          let u = 0;
          if (c) for (const d of t) {
            const h = this.collectHierarchicalDirectories(d.uri, {
              skipWorkspace: !1
            });
            for (const p of h) try {
              await this.handleNewHierarchyCursorIgnore(p), this._ignoreMapping[p.toString()] !== "no-ignore" && u++;
            } catch (f) {
              this.logService.error(`Error loading hierarchical .cursorignore at ${p.toString()}:`, f);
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
          return this.getAdminBlockRepos().some(e => e.type === "ALLOW");
        }
        findIgnoreMappingKeyForCursorignoreUri(t) {
          const e = t.toString(),
            n = e.substring(0, e.lastIndexOf(".cursorignore"));
          if (n in this._ignoreMapping) return n;
          for (const i of Object.keys(this._ignoreMapping)) {
            const r = st.parse(i + ".cursorignore");
            if (this.uriIdentityService.extUri.isEqual(t, r)) return i;
          }
        }
        getScanSkippedFolders(t) {
          const e = {
            platform: aAe ?? "",
            homeDirectory: this.pathService.userHome({
              preferLocal: !0
            }).fsPath
          };
          return t.filter(n => n.scheme === Mt.file).flatMap(n => hSk(n.fsPath, e));
        }
        isInIgnoreScanSkippedFolder(t) {
          return this._ignoreScanSkippedFolders.some(e => this.uriIdentityService.extUri.isEqualOrParent(t, e));
        }
        async handleNewHierarchyCursorIgnore(t) {
          const e = st.joinPath(t, ".cursorignore");
          if (await this.fileService.exists(e)) {
            const n = await this.fileService.readFile(e),
              i = this.parseIgnoreRules(n.value.toString());
            i.length > 0 ? (this._ignoreMapping[t.toString()] = yze().add(i), this._ignorePatternsMapping[t.toString()] = i) : (this._ignoreMapping[t.toString()] = "no-ignore", this._ignorePatternsMapping[t.toString()] = "no-ignore");
          } else this._ignoreMapping[t.toString()] = "no-ignore", this._ignorePatternsMapping[t.toString()] = "no-ignore";
        }
        collectHierarchicalDirectories(t, e = {
          skipWorkspace: !1
        }) {
          const n = [];
          let i = t,
            r = 0;
          const s = 100;
          for (; Dc(i) !== i;) {
            if (r >= s) {
              console.error(`Max depth of ${s} reached while populating hierarchy cursor ignore.`);
              break;
            }
            i = Dc(i), i.toString().endsWith("/") || (i = st.parse(i.toString() + "/")), !(e.skipWorkspace && this.workspaceContextService.isInsideWorkspace(i) && this._ignoreLoaded && !this.isInIgnoreScanSkippedFolder(i)) && (e.skipPending && this._pendingIgnorePaths.has(i.toString()) || this._ignoreMapping[i.toString()] === void 0 && (n.push(i), r++));
          }
          return n;
        }
        populatesHierarchyCursorIgnore(t) {
          if (!this.fileService.hasProvider(t)) return !1;
          const e = this.reactiveStorageService.applicationUserPersistentStorage.cursorIgnore?.hierarchicalEnabled ?? !1,
            r = this.reactiveStorageService.applicationUserPersistentStorage.teamAdminSettings?.cursorIgnore?.hierarchicalEnabled || e,
            s = this.isInIgnoreScanSkippedFolder(t);
          if (!r && !s) return !1;
          const o = this.collectHierarchicalDirectories(t, {
            skipWorkspace: !0,
            skipPending: !1
          }).filter(c => r || this.isInIgnoreScanSkippedFolder(c));
          let a = !1;
          const l = [];
          for (const c of o) this._pendingIgnorePaths.has(c.toString()) ? a = !0 : (l.push(c), this._pendingIgnorePaths.add(c.toString()));
          return l.length > 0 && Promise.all(l.map(c => this.handleNewHierarchyCursorIgnore(c).catch(u => {
            this.logService.error(`Error populating hierarchy cursor ignore for ${c.toString()}:`, u);
          }).finally(() => {
            this._pendingIgnorePaths.delete(c.toString());
          }))).finally(() => {
            this._ignoreLoaded && this._onDidCursorIgnoreChange.fire({});
          }), a || l.length > 0;
        }
        baseUriFor(t) {
          let e = this._parsedBaseCache.get(t);
          return e === void 0 && (e = st.parse(t), this._parsedBaseCache.set(t, e)), e;
        }
        clearCaches() {
          this._cache.clear(), this._parsedBaseCache.clear();
        }
        shouldIgnoreUriSync(t, e) {
          t = st.revive(t);
          const n = t.toString();
          if (this._cache.has(n)) {
            const s = this._cache.get(n);
            return s === null ? void 0 : s;
          }
          const i = this.getEffectiveWorkspaceFolders(),
            r = this.shouldIgnoreUriWithWorkspaceFolders(t, e, i);
          return r?.type === "cursorIgnore" && r.source === Bxi || this._cache.set(n, r ?? null), r;
        }
        shouldIgnoreUriWithWorkspaceFolders(t, e, n) {
          if (this.isAdminBlocked(t)) return {
            type: "adminBlock"
          };
          if (this.isUnderWorktreesDir(t) || t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote) return;
          if (n.length === 0 && !e?.gitWorktree) return {
            type: "outOfWorkspace"
          };
          const r = e?.gitWorktree ? !1 : this.populatesHierarchyCursorIgnore(t);
          let s = !1;
          for (const [h, p] of Object.entries(this._ignoreMapping)) {
            const f = this.baseUriFor(h);
            if (!this.uriIdentityService.extUri.isEqualOrParent(t, f)) continue;
            const _ = this.uriIdentityService.extUri.relativePath(f, t) ?? "";
            if (p && p === "no-ignore" || _ === "" || /^[a-zA-Z]:[\\/]/.test(_) || /^\.*\/|^\.+$/.test(_)) continue;
            const b = p.test(_);
            if (b.ignored && !b.unignored) return {
              type: "cursorIgnore",
              source: h
            };
            b.unignored && (s = !0);
          }
          if (!s && this._globalIgnore) {
            let h,
              p = n,
              f;
            if (e?.gitWorktree) {
              if (f = this.uriFromFsPathUsingBase(e.gitWorktree.worktreePath, t), !f) return {
                type: "outOfWorkspace"
              };
              const g = p[0]?.name ?? "workspace";
              p = [{
                uri: f,
                name: g,
                index: 0,
                toResource: _ => js(f, _)
              }];
            }
            if (p.length > 0) {
              const g = p.find(_ => this.uriIdentityService.extUri.isEqualOrParent(t, _.uri));
              if (g) {
                if (f && this.uriIdentityService.extUri.isEqualOrParent(t, f) ? h = this.uriIdentityService.extUri.relativePath(f, t) ?? "" : h = this.uriIdentityService.extUri.relativePath(g.uri, t) ?? "", h === "" || /^[a-zA-Z]:[\\/]/.test(h)) return;
              } else {
                const _ = t.path.split("/");
                h = _[_.length - 1];
              }
            } else {
              const g = t.path.split("/");
              h = g[g.length - 1];
            }
            if (this._globalIgnore.ignores(h)) return {
              type: "cursorIgnore",
              source: "globalIgnore"
            };
          }
          let o = n,
            a;
          if (e?.gitWorktree) {
            if (a = this.uriFromFsPathUsingBase(e.gitWorktree.worktreePath, t), !a) return {
              type: "outOfWorkspace"
            };
            const h = o[0]?.name ?? "workspace";
            o = [{
              uri: a,
              name: h,
              index: 0,
              toResource: p => js(a, p)
            }];
          }
          if (o.length === 0) return {
            type: "outOfWorkspace"
          };
          const l = o.find(h => this.uriIdentityService.extUri.isEqualOrParent(t, h.uri));
          if (!l) return {
            type: "outOfWorkspace"
          };
          let c;
          if (a && this.uriIdentityService.extUri.isEqualOrParent(t, a)) {
            if (c = this.uriIdentityService.extUri.relativePath(a, t) ?? "", c === "") return;
          } else c = this.uriIdentityService.extUri.relativePath(l.uri, t) ?? "";
          const d = (La ? Imd(c) : c).split("/");
          if (r) return e && this.metricsService.increment({
            stat: "cursor_ignore.hierarchical_blocked_still_loading",
            value: 1
          }), {
            type: "cursorIgnore",
            source: Bxi
          };
        }
        shouldIgnoreUriUncached(t, e) {
          const n = this.getEffectiveWorkspaceFolders();
          return this.shouldIgnoreUriWithWorkspaceFolders(t, e, n);
        }
        shouldBlockUriFromReading(t) {
          if (t.scheme === Mt.cursorWorker) {
            if (Axi(t)) return this.getAdminBlockRepos().length > 0;
            const n = this._cursorWorkerRepoUrls.get(t.authority);
            return this.isAdminBlockedForRepoPaths({
              repoUrls: n?.at(-1) ?? [],
              relativePath: t.path
            });
          }
          const e = this.shouldIgnoreUriSync(t);
          return e !== void 0 && e.type !== "outOfWorkspace";
        }
        registerCursorWorkerRepoUrls(t) {
          const e = this._cursorWorkerRepoUrls.get(t.agentId) ?? [],
            n = [...t.repoUrls];
          return e.push(n), this._cursorWorkerRepoUrls.set(t.agentId, e), On(() => {
            const i = e.indexOf(n);
            i !== -1 && e.splice(i, 1), e.length === 0 && this._cursorWorkerRepoUrls.delete(t.agentId);
          });
        }
        getSerializableIgnoreMapping() {
          const t = {};
          for (const [e, n] of Object.entries(this._ignorePatternsMapping)) Array.isArray(n) && (t[e] = n);
          if (this._globalIgnore && this._globalIgnorePatterns.length > 0) {
            const e = this.getEffectiveWorkspaceFolders();
            for (const n of e) {
              const i = n.uri.toString(),
                r = t[i];
              Array.isArray(r) ? t[i] = [...this._globalIgnorePatterns, ...r] : t[i] = [...this._globalIgnorePatterns];
            }
          }
          return t;
        }
        async filterCursorIgnoredFiles(t, e, n) {
          if (await this.waitForRulesLoaded(n)) return t.filter(i => !this.shouldBlockUriFromReading(e(i)));
        }
        async reloadCursorIgnoreForDirectory(t) {
          const e = await this.getRealUriAsync(t),
            i = st.joinPath(e, ".cursorignore").toString(),
            r = i.substring(0, i.lastIndexOf(".cursorignore")),
            o = st.joinPath(t, ".cursorignore").toString(),
            a = o.substring(0, o.lastIndexOf(".cursorignore"));
          a !== r && (delete this._ignoreMapping[a], delete this._ignorePatternsMapping[a]), delete this._ignoreMapping[r], delete this._ignorePatternsMapping[r];
          const l = st.joinPath(t, ".cursorignore");
          try {
            const c = await this.fileService.readFile(l),
              u = this.parseIgnoreRules(c.value.toString());
            u.length > 0 ? (this._ignoreMapping[r] = yze().add(u), this._ignorePatternsMapping[r] = u) : (this._ignoreMapping[r] = "no-ignore", this._ignorePatternsMapping[r] = "no-ignore");
          } catch {
            this._ignoreMapping[r] = "no-ignore", this._ignorePatternsMapping[r] = "no-ignore";
          }
          this.clearCaches(), this._onDidCursorIgnoreChange.fire({});
        }
        async initializeGitRepoMapping(t) {
          await this.waitForGitContextProviderForMapping(), t.providerReadyMs = Date.now();
          const e = this.getEffectiveWorkspaceFolders(),
            n = new Set(),
            i = e.map(u => u.uri.scheme === Mt.vscodeRemote ? u.uri.path : u.uri.fsPath),
            r = this.getScanSkippedFolders(e.map(u => u.uri)),
            s = 100,
            o = new Set(["node_modules", ".turbo", ".next", ".cache", ".pnpm", ".yarn", "dist", "build", "out", "target", ".vscode", ".idea", "venv", "__pycache__", "logs", "tmp", "temp"]);
          await CSf(this.fileService, this.logService, e.map(u => u.uri), n, i, {
            maxDepth: s,
            dirsToSkip: o,
            pathsToSkip: new Set(r),
            maxConcurrent: 20
          }), t.repoSearchDoneMs = Date.now(), t.candidateRepoCount = i.length, this._gitRepoLocations = i;
          const l = new Map();
          let c = 0;
          for (const u of this._gitRepoLocations) try {
            const d = await this.gitContextService.getGitUpstreamURL(u),
              h = await this.gitContextService.getGitRoot(u);
            h && l.set(h, d);
          } catch (d) {
            c++, console.warn(`Failed to get Git upstream URL for ${u}: ${d}`);
          }
          t.gitLookupsDoneMs = Date.now(), this._gitRepoUpstreamUrls = l, this._gitRepoScanSkippedFolders = r.map(u => this.normalizePathForComparison(u).toLowerCase()), this._gitReposInitialized = !0, this.emitAdminRepoListGitMappingMetrics({
            candidateRepoCount: this._gitRepoLocations.length,
            mappedRepoWithUpstreamCount: Array.from(l.values()).filter(u => u !== void 0).length,
            repoMetadataFailureCount: c
          }), this._onDidCursorIgnoreChange.fire({});
        }
        async waitForGitContextProviderForMapping() {
          try {
            await this.gitContextService.waitForGitContextProvider(zdl);
            return;
          } catch (t) {
            if (Ra(t)) throw t;
          }
          this.logService.warn(`[CursorIgnore] git context provider has not registered after ${zdl}ms; repo blocklist keeps applying name-based backup rules until it does`), this.metricsService.increment({
            stat: "cursor_admin_repo_list.git_provider_wait_timeout"
          }), await this.gitContextService.waitForGitContextProvider();
        }
        normalizePathForComparison(t) {
          return DTt(t, {
            lowercaseOnWindows: !0
          });
        }
        isOutsideGitRepoScan(t) {
          if (this._gitRepoScanSkippedFolders.length === 0) return !1;
          const e = t.toLowerCase();
          return this._gitRepoScanSkippedFolders.some(n => e === n || e.startsWith(n + "/"));
        }
        isUnderWorktreesDir(t) {
          const e = t.scheme === Mt.vscodeRemote ? t.path : t.fsPath,
            n = this.normalizePathForComparison(e);
          return n === this._worktreesDirPath || n.startsWith(this._worktreesDirPath + "/");
        }
        isWildcardUrl(t) {
          return t.trim() === "*";
        }
        isPathPatternUrl(t) {
          return !t.includes("://") && !t.includes("github.com") && !t.includes("gitlab.com") && !t.includes("bitbucket.org") && !t.includes("@");
        }
        matchesRepoFilePattern(t, e) {
          const n = t.trim();
          return n === "*" ? e !== "" && this.relativePathKind(e) === "inside" : (e === "" || e === ".") && (n === "**" || n === "**/*") ? !0 : f$(n, e);
        }
        getRelativePathFromWorkspaceRoot(t) {
          const e = this.getEffectiveWorkspaceFolders();
          let n,
            i = -1;
          for (const r of e) {
            const s = this.normalizePathForComparison(r.uri.fsPath);
            (t === s || t.startsWith(s + "/")) && s.length > i && (i = s.length, n = t === s ? "" : t.substring(s.length + 1));
          }
          return n ?? t;
        }
        matchesWildcardOrPathPatternBlockRepos(t, e) {
          for (const n of t) if (this.isWildcardUrl(n.url)) {
            if (n.patterns.some(r => f$(r.pattern, e))) return !0;
          } else if (this.isPathPatternUrl(n.url) && f$(n.url, e)) return !0;
          return !1;
        }
        matchesPotentialGlobRepoUrlBlockReposBeforeGitInit(t, e) {
          const n = this.relativePathKind(e);
          if (n !== "inside" && n !== "empty") return !1;
          for (const i of t) {
            const r = this.normalizeRepoUrl(i.url);
            if (!(this.isWildcardUrl(i.url) || this.isPathPatternUrl(i.url) || !NSf.test(r)) && i.patterns.some(s => this.matchesRepoFilePattern(s.pattern, e))) return !0;
          }
          return !1;
        }
        doesBlockPatternAffectDirectoryListing(t, e) {
          const n = t.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
          if (!n) return !1;
          const i = e.trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, ""),
            r = n.split("/").filter(o => o.length > 0),
            s = i ? i.split("/").filter(o => o.length > 0) : [];
          return this.canBlockPatternMatchDirectoryPrefix(r, s, !1, !1);
        }
        canBlockPatternMatchDirectoryPrefix(t, e, n, i) {
          if (e.length === 0) return this.canRemainingBlockPatternAffectDirectoryListing(t, n);
          if (t.length === 0) return !1;
          const r = t[0],
            s = e[0];
          return !r || !s ? !1 : r === "**" ? this.canBlockPatternMatchDirectoryPrefix(t.slice(1), e, n, !0) || this.canBlockPatternMatchDirectoryPrefix(t, e.slice(1), !0, !0) : s === "**" && !i ? this.canBlockPatternMatchDirectoryPrefix(t, e.slice(1), n, !1) || this.canBlockPatternMatchDirectoryPrefix(t.slice(1), e, !1, !1) : f$(r, s) ? this.canBlockPatternMatchDirectoryPrefix(t.slice(1), e.slice(1), !1, !1) : !i && this.canListedGlobSegmentMatchPatternSegment(s, r) ? this.canBlockPatternMatchDirectoryPrefix(t.slice(1), e.slice(1), !1, !1) : !1;
        }
        canRemainingBlockPatternAffectDirectoryListing(t, e) {
          return t.every(n => n === "**") || this.canBlockPatternMatchSingleListedChild(t) ? !0 : !e && t[0] !== "**";
        }
        canBlockPatternMatchSingleListedChild(t) {
          if (t.length === 0) return !1;
          const e = t.slice(1);
          return t[0] === "**" ? e.every(n => n === "**") || this.canBlockPatternMatchSingleListedChild(e) : e.every(n => n === "**");
        }
        canListedGlobSegmentMatchPatternSegment(t, e) {
          return this.containsShellGlobMetacharacter(t) && f$(t, e);
        }
        containsShellGlobMetacharacter(t) {
          return /[*?[{]/.test(t);
        }
        relativePathKind(t) {
          return t === void 0 ? "unknown" : t === "" ? "empty" : t === ".." || t.startsWith("../") || t.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(t) ? "outside_or_unknown" : "inside";
        }
        isAdminBlockedForRepoPaths(t) {
          return this.createAdminBlockedRepoPathsPredicate(t.repoUrls)?.(t.relativePath) ?? !1;
        }
        createAdminBlockedRepoPathsPredicate(t) {
          const e = this.getAdminBlockRepos();
          if (e.length === 0) return;
          const n = e.filter(a => a.type !== "ALLOW"),
            i = e.filter(a => a.type === "ALLOW"),
            r = n.filter(a => t.some(l => this.doesRepoUrlMatch(a.url, l))),
            s = t.map(a => i.filter(l => this.doesRepoUrlMatch(l.url, a))),
            o = (a, l) => a.some(c => c.patterns.some(u => this.matchesRepoFilePattern(u.pattern, l)));
          return a => {
            const l = a.replaceAll("\\", "/").replace(/^\/+/, "");
            return this.relativePathKind(l) !== "inside" || this.matchesWildcardOrPathPatternBlockRepos(n, l) || o(r, l) ? !0 : i.length > 0 && (t.length === 0 || s.some(c => !o(c, l)));
          };
        }