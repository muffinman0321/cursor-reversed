constructor(e, t, n, i = {}) {
          super(), this._targetRepoUrls = e, this._workspaceFactory = t, this._services = n, this._launchContext = i, this._slashMenuItems = new zd([]), this.slashMenuItems = this._slashMenuItems, this._mentionFilesLoading = new zd(!1), this.mentionFilesLoading = this._mentionFilesLoading, this._mentionFilesWanted = !1, this._releasedFileListAgentIds = new Set(), this._mentionRefresh = new zd(void 0), this.mentionRefresh = this._mentionRefresh, this._mcpServers = new zd([]), this.mcpServers = this._mcpServers, this._cloudPluginBrandLogoByPluginId = new Map(), this._delegateStore = this._register(new We()), this._defaultBranches = new zd([]), this.defaultBranches = this._defaultBranches, this._branchOptionsByRepo = new zd([]), this.branchOptionsByRepo = this._branchOptionsByRepo, this._delegateAttachGeneration = 0, this._warmRequested = !1, this._vmProvisionedSkills = [], this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._repoSlashMenuItems = [], this._repoSlashRefreshGeneration = 0, this._repoSlashMenuItemsAreComplete = !1, this._managedSkillsRefreshGeneration = 0, this._cloudMcpServers = [], this._cloudMcpStatusByServerId = new Map(), this._cloudMcpRefreshGeneration = 0, this._branchStateByRepoPath = this._createBranchStates(e), this._slashDiscoveryGitRef = this._launchContext.gitRef?.trim() || void 0;
          const r = this._launchContext.agentId?.trim();
          r && this._services.cursorIgnoreService && this._register(this._services.cursorIgnoreService.registerCursorWorkerRepoUrls({
            agentId: r,
            repoUrls: this._targetRepoUrls
          })), r && (this._register(this._services.workspaceFileSearchCache.onDidChange(a => this._onDidChangeFileList(r, a))), this._register({
            dispose: () => this._services.workspaceFileSearchCache.markStale(r)
          }));
          const s = () => {
            this._refreshCloudMcpServers(), this._refreshRepoSlashCommands(), this._refreshManagedSkills();
          };
          this._services.cursorAuthenticationService.addLoginChangedListener(s), this._register({
            dispose: () => {
              this._services.cursorAuthenticationService.removeLoginChangedListener(s);
            }
          }), this._register(this._services.cloudCatalog.onDidInvalidate(a => {
            (a === "all" || a === "mcp") && this._refreshCloudMcpServers(), (a === "all" || a === "skills") && this._refreshManagedSkills();
          }));
          const o = this._services.mcpWellKnownDetectionService;
          o !== void 0 && this._register(o.onDidResolveIcons(() => {
            this._setCloudMcpServers(this._cloudMcpServers);
          })), this._register(this._services.cursorAuthenticationService.onDidChangeAccessToken(a => {
            this._initializeBranchCacheKeys({
              accessToken: a
            });
          })), this._hydrateCloudMcpServersFromCache(), this._hydrateRepoSlashCommandsFromCache(), this._refreshCloudMcpServers(), this._refreshRepoSlashCommands(), this._refreshManagedSkills(), this._initializeAsync(), this._initializeBranchCacheKeys(), this._syncRepoScopedBranchState();
        }
        _getWorkspaceReactive() {
          return this._workspaceFactory?.workspace;
        }
        _createBranchStates(e) {
          const t = new Map();
          return e.forEach((n, i) => {
            const r = n.trim();
            if (!r) return;
            const s = a0(r),
              o = i === 0 ? m6n : s || r;
            !o || t.has(o) || t.set(o, {
              repoPath: o,
              repoUrl: r,
              defaultBranch: void 0,
              branchOptions: void 0,
              branchOptionsCacheKey: void 0,
              branchRecencyCacheKey: void 0,
              normalizedRepoUrl: void 0,
              requestGeneration: 0,
              cacheKeyGeneration: 0
            });
          }), t;
        }
        _getBranchState(e) {
          return this._branchStateByRepoPath.get(e.trim());
        }
        _syncDefaultBranches() {
          this._defaultBranches.set([...this._branchStateByRepoPath.values()].map(e => ({
            repoPath: e.repoPath,
            branch: e.defaultBranch,
            repoUrl: e.repoUrl
          })));
        }
        _syncBranchOptionsByRepo() {
          this._branchOptionsByRepo.set([...this._branchStateByRepoPath.values()].map(e => ({
            repoPath: e.repoPath,
            branchOptions: e.branchOptions
          })));
        }
        _syncRepoScopedBranchState() {
          this._syncDefaultBranches(), this._syncBranchOptionsByRepo();
        }
        _setDefaultBranch(e, t) {
          const n = e.defaultBranch;
          e.defaultBranch = t, this._syncDefaultBranches(), e.repoPath === m6n && this._slashDiscoveryGitRef === void 0 && n !== t && t !== void 0 && this._refreshRepoSlashCommands();
        }
        updateSlashDiscoveryGitRef(e) {
          const t = e?.trim();
          t && this._slashDiscoveryGitRef !== t && (this._slashDiscoveryGitRef = t, this._refreshRepoSlashCommands());
        }
        _setBranchOptions(e, t) {
          e.branchOptions = t, this._syncBranchOptionsByRepo();
        }
        setVmProvisionedSkills(e) {
          this._vmProvisionedSkills = e, this._rebuildMergedSlashMenu();
        }
        refreshSlashInventory() {
          this._markWorkspaceFilesStale(), this._refreshRepoSlashCommands();
        }
        _markWorkspaceFilesStale() {
          const e = this._launchContext.agentId?.trim();
          e && this._services.workspaceFileSearchCache.markStale(e);
        }
        async hydrateVmProvisionedSkills(e) {
          try {
            const i = ((await this._services.backgroundComposerClient.getBackgroundComposerInfo(new Y8e({
              bcId: e,
              includeDiff: !1,
              doNotThrowIfSetupNotFinished: !0
            }), {
              headers: od(zn())
            })).composer?.vmProvisionedSkills ?? []).filter(r => r.skillId.trim().length > 0).map(r => ({
              skillId: r.skillId,
              description: r.description,
              displayName: r.displayName,
              environments: r.environments,
              disabledEnvironments: r.disabledEnvironments
            }));
            this.setVmProvisionedSkills(i);
          } catch (t) {
            this._services.structuredLogService?.debug("background_composer", "CloudAgentEnvironment: Failed to hydrate VM provisioned skills", {
              agentId: e,
              error: t instanceof Error ? t : void 0
            });
          }
        }
        _managedSkillSourceUri(e) {
          const t = this._services.getHostUserHomeUri?.(),
            n = d2h(e);
          if (!(t === void 0 || n === void 0)) return Ae.joinPath(t, ".cursor", "skills-cursor", n, "SKILL.md");
        }
        async _verifiedManagedSkillSourceUris(e) {
          const t = this._services.fileExists;
          if (t === void 0) return new Map();
          const n = new pA(I2h),
            i = e.map(s => n.queue(async () => {
              const o = this._managedSkillSourceUri(s.skillId);
              if (o !== void 0) try {
                return (await t(o)) ? [s.skillId, o.toString()] : void 0;
              } catch {
                return;
              }
            })),
            r = await Promise.all(i);
          return new Map(r.filter(s => s !== void 0));
        }
        _vmSkillSlashItems(e, t) {
          const n = t.scope === "managed" ? this._managedSkillSourceUris : x2h;
          return e.map(i => {
            const r = hFn(i.skillId) ?? i.skillId.trim(),
              s = i.displayName?.trim(),
              o = s !== void 0 && s.length > 0 ? s : r,
              a = {
                case: "cursor_skill",
                filename: i.skillId,
                displayName: r
              },
              c = t.scope === "managed" ? PAh(r) : void 0,
              l = Utr(c?.description ?? i.description),
              u = t.scope === "managed" ? LAh(r) : void 0,
              h = o !== r ? [r, ...(u ?? [])] : u;
            return {
              id: `skill-${i.skillId}`,
              name: o,
              ...(o !== r ? {
                commandName: r
              } : {}),
              searchAliases: h,
              searchKeywords: c?.searchKeywords,
              description: l,
              type: "skill",
              slashSubject: Bq({
                kind: "skill",
                scope: t.scope,
                identifier: r,
                syncEligibility: t.syncEligibility
              }),
              payload: a,
              onSelect: () => {},
              tooltip: l || void 0,
              sourceUri: n.get(i.skillId)
            };
          });
        }
        async _refreshManagedSkills() {
          const e = ++this._managedSkillsRefreshGeneration;
          if (!this._services.cursorAuthenticationService.isAuthenticated()) {
            !this._store.isDisposed && e === this._managedSkillsRefreshGeneration && (this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._managedSkillsScope = void 0, this._rebuildMergedSlashMenu());
            return;
          }
          this._resetManagedSkillsOnScopeChange();
          const t = this._getCloudMcpCacheScope();
          try {
            const n = await this._services.cloudCatalog.getManagedSkills();
            if (this._store.isDisposed || e !== this._managedSkillsRefreshGeneration) return;
            const i = (n.skills ?? []).filter(o => o.enabled !== !1 && f2h({
                skillId: o.id,
                description: o.description,
                environments: o.environments,
                disabledEnvironments: o.disabledEnvironments
              })).map(o => ({
                skillId: o.id,
                description: o.description,
                environments: o.environments,
                disabledEnvironments: o.disabledEnvironments
              })),
              r = await this._verifiedManagedSkillSourceUris(i);
            if (this._store.isDisposed || e !== this._managedSkillsRefreshGeneration) return;
            const s = this._getCloudMcpCacheScope();
            if (s.authId !== t.authId || s.teamId !== t.teamId) return;
            this._managedSkills = i, this._managedSkillSourceUris = r, this._managedSkillsScope = s, this._rebuildMergedSlashMenu();
          } catch (n) {
            if (this._store.isDisposed || e !== this._managedSkillsRefreshGeneration) return;
            this._services.structuredLogService?.warn("background_composer", "CloudAgentEnvironment: Failed to hydrate managed skills", {
              error: n instanceof Error ? n : void 0
            }), this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._rebuildMergedSlashMenu();
          }
        }
        _resetManagedSkillsOnScopeChange() {
          const e = this._managedSkillsScope,
            t = this._getCloudMcpCacheScope();
          e !== void 0 && e.authId === t.authId && e.teamId === t.teamId || (this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._managedSkillsScope = t, this._rebuildMergedSlashMenu());
        }
        _rebuildMergedSlashMenu() {
          const e = H0_({
              delegateItems: this._delegateEnvironment?.slashMenuItems?.value ?? [],
              repoInventoryItems: this._repoSlashMenuItems
            }),
            t = new Set(),
            n = a => {
              const c = $tr(a);
              c !== void 0 && t.add(c);
            };
          e.forEach(n);
          const i = this._repoSlashMenuItems.filter(a => {
              const c = $tr(a);
              return c === void 0 || !t.has(c) ? (n(a), !0) : !1;
            }),
            r = this._vmSkillSlashItems(this._vmProvisionedSkills.filter(a => f2h(a) && !t.has(zxo(a.skillId))), {
              scope: "user",
              syncEligibility: "local-only"
            });
          r.forEach(n);
          const s = this._vmSkillSlashItems(this._managedSkills.filter(a => !t.has(zxo(a.skillId))), {
              scope: "managed",
              syncEligibility: "server-safe"
            }),
            o = this._createRecencyAttacher();
          this._slashMenuItems.set(o([...e, ...i, ...r, ...s]));
        }
        _createRecencyAttacher() {
          const e = this._services.cursorCommandsService?.getRecentlyUsedGlobalOrder();
          if (!e || e.length === 0) return r => r;
          const t = Date.now(),
            n = new Map(),
            i = new Map();
          return e.forEach((r, s) => {
            const o = pFn(r.type, r.identifier);
            o !== void 0 && !n.has(o) && (n.set(o, t - s * 1e3), i.set(o, s));
          }), r => r.map(s => {
            if (s.type !== "skill" && s.type !== "command" && s.type !== "subagent") return s;
            const o = s.payload?.case === "cursor_skill" || s.payload?.case === "cursor_command" ? s.payload.filename : s.payload?.case === "subagent" ? s.payload.name : s.id.startsWith(`${s.type}-`) ? s.id.slice(`${s.type}-`.length) : s.id,
              a = pFn(s.type, o),
              c = a !== void 0 ? n.get(a) : void 0,
              l = a !== void 0 ? i.get(a) : void 0;
            return s.lastUsedTime === c && s.legacyMruRank === l ? s : {
              ...s,
              lastUsedTime: c,
              legacyMruRank: l
            };
          });
        }
        _resolveGitRefForSlashDiscovery() {
          return this._slashDiscoveryGitRef ? this._slashDiscoveryGitRef : this._branchStateByRepoPath.get(m6n)?.defaultBranch?.trim() || void 0;
        }
        _cachedRepoSlashMenuItems(e) {
          const t = bNh(this._services.cacheStorageService, {
            authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
            repoUrl: e
          });
          return t === void 0 ? void 0 : UAh(t, {
            repoUrl: e
          });
        }
        _hydrateRepoSlashCommandsFromCache() {
          if (!this._services.cursorAuthenticationService.isAuthenticated()) return;
          this._repoSlashScopeAuthId = this._services.cursorAuthenticationService.getCurrentAuthId();
          const e = BAh(this._targetRepoUrls[0]),
            t = e === void 0 ? void 0 : this._cachedRepoSlashMenuItems(e);
          this._repoSlashMenuItems = t ?? [], this._repoSlashMenuItemsAreComplete = t !== void 0, this._rebuildMergedSlashMenu();
        }
        _resetRepoSlashRowsOnScopeChange() {
          const e = this._services.cursorAuthenticationService.getCurrentAuthId();
          this._repoSlashScopeAuthId !== void 0 && this._repoSlashScopeAuthId === e || this._hydrateRepoSlashCommandsFromCache();
        }
        async _refreshRepoSlashCommands() {
          const e = ++this._repoSlashRefreshGeneration,
            t = BAh(this._targetRepoUrls[0]),
            n = this._launchContext.agentId?.trim() ?? "";
          if (!this._services.cursorAuthenticationService.isAuthenticated() || n.length === 0 && t === void 0) {
            !this._store.isDisposed && e === this._repoSlashRefreshGeneration && (this._repoSlashMenuTargetKey = void 0, this._repoSlashMenuItems = [], this._repoSlashMenuItemsAreComplete = !1, this._repoSlashScopeAuthId = void 0, this._rebuildMergedSlashMenu());
            return;
          }
          this._resetRepoSlashRowsOnScopeChange();
          const i = this._resolveGitRefForSlashDiscovery(),
            r = JSON.stringify([n, t ?? null, i ?? null]),
            s = this._repoSlashMenuTargetKey;
          if (s !== r && (this._repoSlashMenuTargetKey = r, s !== void 0)) {
            const o = t !== void 0 ? this._cachedRepoSlashMenuItems(t) : void 0;
            this._repoSlashMenuItems = o ?? [], this._repoSlashMenuItemsAreComplete = o !== void 0, this._rebuildMergedSlashMenu();
          }
          try {
            const o = await this._services.cursorAuthenticationService.dashboardClient();
            if (this._store.isDisposed || e !== this._repoSlashRefreshGeneration) return;
            for (let a = 0;; a++) {
              const c = n.length > 0 ? await o.getBackgroundComposerSlashCommands(new Zlo({
                bcId: n,
                repoUrl: t,
                gitRef: i
              })) : await o.getRepoSlashCommands(new Xlo({
                repoUrl: t,
                gitRef: i
              }));
              if (this._store.isDisposed || e !== this._repoSlashRefreshGeneration) return;
              const l = {
                  skillNames: c.skillNames ?? [],
                  commandNames: c.commandNames ?? [],
                  skills: "skills" in c ? c.skills : void 0,
                  commands: "commands" in c ? c.commands : void 0
                },
                u = "machineInventoryPending" in c && c.machineInventoryPending === !0;
              if ((!u || !this._repoSlashMenuItemsAreComplete) && (this._repoSlashMenuItems = UAh(l, {
                repoUrl: t
              }), this._repoSlashMenuItemsAreComplete = !u, this._rebuildMergedSlashMenu()), !u && t !== void 0) {
                const p = {
                    authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
                    repoUrl: t
                  },
                  g = n.length === 0 && l.skillNames.length === 0 && l.commandNames.length === 0 ? bNh(this._services.cacheStorageService, p) : void 0;
                g !== void 0 && (g.skillNames.length > 0 || g.commandNames.length > 0) || Px_(this._services.cacheStorageService, p, {
                  gitRef: i,
                  ...l
                });
              }
              const h = a >= CMo.length;
              if (!u || h || (await $l(CMo[a]), this._store.isDisposed || e !== this._repoSlashRefreshGeneration)) return;
            }
          } catch (o) {
            if (this._store.isDisposed || e !== this._repoSlashRefreshGeneration) return;
            this._services.structuredLogService?.debug("background_composer", "CloudAgentEnvironment: Failed to hydrate repo slash commands", {
              repoUrl: t,
              gitRef: i,
              agentId: n.length > 0 ? n : void 0,
              error: o instanceof Error ? o : void 0
            });
          }
        }
        _setCloudMcpServers(e, t = this._cloudMcpStatusByServerId, n = this._cloudPluginBrandLogoByPluginId) {
          this._cloudMcpServers = e, this._cloudMcpStatusByServerId = t, this._cloudPluginBrandLogoByPluginId = n;
          const i = TE_(e, t, this._services.mcpWellKnownDetectionService, this._cloudPluginBrandLogoByPluginId);
          Wd(this._mcpServers.value, i) || this._mcpServers.set(i);
        }
        _getCloudMcpCacheScope() {
          return {
            authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
            teamId: this._services.cursorAuthenticationService.getTeamId()
          };
        }
        _hydrateCloudMcpServersFromCache() {
          if (!this._services.cursorAuthenticationService.isAuthenticated()) return;
          const e = this._getCloudMcpCacheScope();
          this._cloudMcpServersScope = e;
          const t = xx_(this._services.cacheStorageService, e);
          this._setCloudMcpServers(t?.servers ?? [], t?.statusByServerId ?? new Map(), t?.pluginBrandLogoByPluginId ?? new Map());
        }
        _resetCloudMcpServersOnScopeChange() {
          const e = this._cloudMcpServersScope,
            t = this._getCloudMcpCacheScope();
          e !== void 0 && e.authId === t.authId && e.teamId === t.teamId || this._hydrateCloudMcpServersFromCache();
        }
        async _fetchCloudMcpStatuses(e, t, n) {
          const i = e.filter(lMo),
            r = INh(e);
          if (r.length === 0) return new Map();
          const s = H1t(this._services.productService.urlProtocol, this._services.cloudMcpOAuthLoopbackService.isEnabled());
          try {
            const o = await this._services.cloudCatalog.getMcpStatuses({
              serverIds: r,
              oauthRedirectUri: s
            }, {
              forceRefresh: n
            });
            if (this._store.isDisposed || t !== this._cloudMcpRefreshGeneration) return new Map();
            const a = new Map();
            for (const c of o.statuses) {
              const l = v2h(c);
              l !== void 0 && a.set(c.id, {
                ...l,
                authorizationUrl: _2h(l.authorizationUrl, c.id, i.find(u => u.id === c.id)?.url)
              });
            }
            return a;
          } catch (o) {
            if (n) throw o;
            const a = new Map();
            for (const c of i) a.set(c.id, {
              status: "error",
              isConnected: !1
            });
            return a;
          }
        }
        async _refreshCloudMcpServers(e) {
          const t = ++this._cloudMcpRefreshGeneration;
          if (!this._services.cursorAuthenticationService.isAuthenticated()) {
            if (e?.preserveOnError === !0) throw new Error("Cannot refresh cloud MCP servers: not authenticated");
            this._setCloudMcpServers([], new Map(), new Map()), this._cloudMcpServersScope = void 0;
            return;
          }
          this._resetCloudMcpServersOnScopeChange();
          const n = this._getCloudMcpCacheScope();
          try {
            const i = e?.forceRefresh === !0,
              r = await this._services.cloudCatalog.getMcpCatalog({
                forceRefresh: i
              }),
              s = r.servers,
              o = r.pluginBrandLogosResolved ? r.pluginBrandLogoByPluginId : this._cloudPluginBrandLogoByPluginId;
            if (this._store.isDisposed || t !== this._cloudMcpRefreshGeneration) return;
            const a = await this._fetchCloudMcpStatuses(s, t, i);
            if (this._store.isDisposed || t !== this._cloudMcpRefreshGeneration) return;
            const c = this._getCloudMcpCacheScope();
            if (c.authId !== n.authId || c.teamId !== n.teamId) return;
            this._setCloudMcpServers(s, a, o), this._cloudMcpServersScope = c, Ax_(this._services.cacheStorageService, c, {
              servers: s,
              statusByServerId: a,
              pluginBrandLogoByPluginId: o
            });
          } catch (i) {
            if (this._store.isDisposed || t !== this._cloudMcpRefreshGeneration) return;
            if (e?.preserveOnError === !0) throw i;
          }
        }
        _getBranchCacheAuthScopeFromToken(e) {
          if (e) return this._services.cursorAuthenticationService.getAuthIdFromToken(e) ?? void 0;
        }
        async _getBranchCacheAuthScope() {
          try {
            const e = await this._services.cursorAuthenticationService.getAccessToken();
            return this._getBranchCacheAuthScopeFromToken(e);
          } catch {
            return;
          }
        }
        async _initializeBranchCacheKeys(e) {
          const t = [...this._branchStateByRepoPath.values()],
            n = new Map();
          for (const r of t) n.set(r, ++r.cacheKeyGeneration);
          const i = t.length > 0 ? e ? this._getBranchCacheAuthScopeFromToken(e.accessToken) : await this._getBranchCacheAuthScope() : void 0;
          for (const r of t) {
            const s = n.get(r);
            if (this._store.isDisposed || s === void 0 || s !== r.cacheKeyGeneration) continue;
            const o = SMo(r.repoUrl),
              a = o && i ? y2h(w2h, i, o) : void 0,
              c = o && i ? y2h(T2h, i, o) : void 0,
              l = a !== r.branchOptionsCacheKey || c !== r.branchRecencyCacheKey,
              u = r.branchOptions?.query ?? "";
            if (r.normalizedRepoUrl = o, r.branchOptionsCacheKey = a, r.branchRecencyCacheKey = c, l && (r.requestGeneration++, this._setBranchOptions(r, u.length > 0 ? {
              branches: [],
              query: u,
              page: 0,
              hasMore: !1,
              isLoading: !0,
              isLoadingMore: !1,
              isEmptyRepo: !1
            } : void 0), this._setDefaultBranch(r, void 0)), u.length > 0) {
              l && this._fetchBranchOptionsPage(r, {
                append: !1,
                page: 1,
                query: u
              });
              continue;
            }
            this._shouldRevalidateBranchOptions(r) && this.refreshBranchOptions(r.repoPath);
          }
        }
        _getCachedBranchOptionsEntry(e) {
          const t = e.branchOptionsCacheKey;
          if (!t) return;
          const n = this._services.storageService.get(t, -1);
          if (n) try {
            return JSON.parse(n);
          } catch {
            return;
          }
        }
        _getCachedBranchRecencyEntries(e) {
          const t = e.branchRecencyCacheKey;
          if (!t) return [];
          const n = this._services.storageService.get(t, -1);
          if (!n) return [];
          try {
            const i = JSON.parse(n);
            return Array.isArray(i) ? i.filter(nA_) : [];
          } catch {
            return [];
          }
        }
        _storeBranchRecencyEntries(e, t) {
          e.branchRecencyCacheKey && this._services.storageService.store(e.branchRecencyCacheKey, JSON.stringify(t.slice(0, wMo)), -1, 1);
        }
        _getBranchRecencyRanks(e) {
          const t = new Map();
          for (const i of this._getCachedBranchRecencyEntries(e)) k2h(t, i.name, {
            priority: 0,
            timestamp: i.selectedAtMs
          });
          const n = e.normalizedRepoUrl;
          if (!n) return t;
          for (const i of this._services.getAgentHeaders?.() ?? []) {
            if (i.isArchived.value || !RNe(i.trackedGitRepos.value).some(o => SMo(o) === n)) continue;
            const s = i.lastUpdatedAt.value || i.createdAt;
            for (const o of i.trackedGitRepos.value) {
              const a = o.repoUrl.value?.trim();
              if (!a || SMo(a) !== n) continue;
              const c = o.activeBranchName.value?.trim();
              c && k2h(t, c, {
                priority: 1,
                timestamp: s
              });
            }
          }
          return t;
        }
        _orderBranchesByRecency(e, t) {
          if (t.length <= 1) return t;
          const n = this._getBranchRecencyRanks(e);
          if (n.size === 0) return t;
          const i = new Map();
          return t.forEach((r, s) => {
            i.set(r.name, s);
          }), [...t].sort((r, s) => {
            if (r.isDefault !== s.isDefault) return r.isDefault ? -1 : 1;
            const o = n.get(r.name),
              a = n.get(s.name);
            if (o && a) {
              if (o.priority !== a.priority) return o.priority - a.priority;
              if (o.timestamp !== a.timestamp) return a.timestamp - o.timestamp;
            } else {
              if (o) return -1;
              if (a) return 1;
            }
            return (i.get(r.name) ?? 0) - (i.get(s.name) ?? 0);
          });
        }
        _toBranchOptionsState(e, t, n = "") {
          const i = eA_(t, n);
          return n.length > 0 ? i : {
            ...i,
            branches: this._orderBranchesByRecency(e, i.branches)
          };
        }
        _applyCachedBranchOptionsEntry(e, t) {
          this._setBranchOptions(e, this._toBranchOptionsState(e, t)), this._setDefaultBranch(e, S2h(t.branches, t.bootstrapBranch));
        }
        _shouldRevalidateBranchOptions(e) {
          const t = this._getCachedBranchOptionsEntry(e);
          return t ? (this._applyCachedBranchOptionsEntry(e, t), tA_(t)) : !0;
        }
        _storeBranchOptions(e, t) {
          if (!e.branchOptionsCacheKey || t.query.length > 0) return;
          const n = {
            branches: t.branches,
            fetchedAtMs: Date.now(),
            page: t.page,
            hasMore: t.hasMore,
            isEmptyRepo: t.isEmptyRepo,
            bootstrapBranch: t.bootstrapBranch
          };
          this._services.storageService.store(e.branchOptionsCacheKey, JSON.stringify(n), -1, 1);
        }
        async _fetchBranchOptionsPage(e, t) {
          const n = e.repoUrl;
          if (!n) {
            this._setBranchOptions(e, void 0), this._setDefaultBranch(e, void 0);
            return;
          }
          const {
              append: i,
              page: r,
              query: s
            } = t,
            o = e.branchOptions;
          if (i && (!o || o.isLoading || o.isLoadingMore || !o.hasMore)) return;
          if (i && o) this._setBranchOptions(e, {
            ...o,
            isLoadingMore: !0
          });else {
            const c = o?.query === s;
            this._setBranchOptions(e, {
              branches: o?.branches ?? [],
              query: s,
              page: c ? o.page : 0,
              hasMore: c ? o.hasMore : !1,
              isLoading: !c || (o?.branches.length ?? 0) === 0,
              isLoadingMore: !1,
              isEmptyRepo: o?.isEmptyRepo ?? !1,
              bootstrapBranch: o?.bootstrapBranch
            });
          }
          const a = ++e.requestGeneration;
          try {
            const c = await this._services.backgroundComposerClient.getRepositoryBranches(new KOn({
              repoUrl: n,
              page: r,
              ...(s ? {
                query: s
              } : {})
            }));
            if (this._store.isDisposed || a !== e.requestGeneration) return;
            const l = c.branches.map(f => ({
                name: f.name,
                isDefault: f.isDefault
              })),
              h = [...(i ? e.branchOptions?.branches ?? [] : [])];
            for (const f of l) h.some(v => v.name === f.name) || h.push(f);
            const g = {
              branches: s.length === 0 ? this._orderBranchesByRecency(e, h) : h,
              query: s,
              page: r,
              hasMore: c.hasMore,
              isLoading: !1,
              isLoadingMore: !1,
              isEmptyRepo: c.isEmptyRepo,
              bootstrapBranch: c.bootstrapBranch || void 0
            };
            this._setBranchOptions(e, g), s.length === 0 && this._setDefaultBranch(e, S2h(h, g.bootstrapBranch)), this._storeBranchOptions(e, {
              ...g,
              branches: h
            });
          } catch {
            if (this._store.isDisposed || a !== e.requestGeneration) return;
            const c = e.branchOptions;
            if (!c) return;
            this._setBranchOptions(e, {
              ...c,
              isLoading: !1,
              isLoadingMore: !1
            });
          }
        }
        notifyBranchPickerOpened(e) {}
        recordBranchSelection(e, t) {
          const n = this._getBranchState(e);
          if (!n) return;
          const i = t.trim();
          if (!i || !n.branchRecencyCacheKey) return;
          const r = [{
            name: i,
            selectedAtMs: Date.now()
          }, ...this._getCachedBranchRecencyEntries(n).filter(o => o.name !== i)].slice(0, wMo);
          this._storeBranchRecencyEntries(n, r);
          const s = n.branchOptions;
          !s || s.query.length > 0 || this._setBranchOptions(n, {
            ...s,
            branches: this._orderBranchesByRecency(n, s.branches)
          });
        }
        setBranchOptionsQuery(e, t) {
          const n = this._getBranchState(e);
          if (!n) return;
          const i = t.trim();
          n.branchOptions?.query !== i && (i.length === 0 && (n.requestGeneration++, !this._shouldRevalidateBranchOptions(n)) || this._fetchBranchOptionsPage(n, {
            append: !1,
            page: 1,
            query: i
          }));
        }
        loadMoreBranchOptions(e) {
          const t = this._getBranchState(e);
          if (!t) return Promise.resolve();
          const n = t.branchOptions;
          return !n || !n.hasMore || n.isLoading || n.isLoadingMore ? Promise.resolve() : this._fetchBranchOptionsPage(t, {
            append: !0,
            page: n.page + 1,
            query: n.query
          });
        }
        refreshBranchOptions(e) {
          const t = this._getBranchState(e);
          return t ? this._fetchBranchOptionsPage(t, {
            append: !1,
            page: 1,
            query: t.branchOptions?.query ?? ""
          }) : Promise.resolve();
        }
        async _initializeAsync() {
          const e = this._getWorkspaceReactive();
          if (e !== void 0) {
            let n = !1;
            const i = this._register(new on()),
              r = s => {
                if (i.clear(), !s || this._store.isDisposed) return;
                const o = () => {
                    n = !0, this._attachDelegateEnvironment(s.workspaceIdentifier);
                  },
                  a = Xx_(s);
                if (a.kind === "never") return;
                if (a.kind === "local") {
                  o();
                  return;
                }
                const {
                    extensionService: c
                  } = a,
                  l = new We();
                i.value = l, Zx_(c).catch(() => !1).then(u => {
                  if (!l.isDisposed) {
                    if (u) {
                      o();
                      return;
                    }
                    l.add(It.once(c.onDidChangeExtensionsStatus)(() => r(s)));
                  }
                });
              };
            if (this._register(e.onChange(r)), r(e.value), !n) {
              const s = await this._findMatchingWorkspace();
              !this._store.isDisposed && s && !n && (await this._attachDelegateEnvironment(s));
            }
            this._rebuildMergedSlashMenu();
            return;
          }
          const t = await this._findMatchingWorkspace();
          if (!this._store.isDisposed) {
            if (!t) {
              this._rebuildMergedSlashMenu();
              return;
            }
            await this._attachDelegateEnvironment(t);
          }
        }
        async _attachDelegateEnvironment(e) {
          const t = ++this._delegateAttachGeneration;
          if (this._delegateWorkspaceIdentifierId === e.id) return;
          let n;
          try {
            if (n = await this._services.workspaceCollectionService.createWorkspaceReference(e, P1.Customizations | P1.Mcp | P1.Git), this._store.isDisposed) {
              n.dispose();
              return;
            }
            if (this._store.isDisposed || t !== this._delegateAttachGeneration || this._delegateWorkspaceIdentifierId === e.id) {
              n.dispose();
              return;
            }
            this._delegateStore.clear(), this._delegateEnvironment = void 0, this._delegateWorkspaceIdentifierId = void 0;
            const i = new tNh(n, {
              agentKind: "cloud",
              includeCloudOnlyGlobalCommands: !0,
              targetEnvironment: "cloud"
            });
            n = void 0, this._delegateEnvironment = i, this._delegateWorkspaceIdentifierId = e.id, this._delegateStore.add(i), this._delegateStore.add(i.slashMenuItems.onChange(() => {
              this._rebuildMergedSlashMenu();
            })), this._rebuildMergedSlashMenu(), this._warmRequested && i.warmSlashMenuCache();
          } catch {
            n?.dispose(), this._store.isDisposed || this._rebuildMergedSlashMenu();
          }
        }
        async _findMatchingWorkspace() {
          if (this._targetRepoUrls.length === 0) return;
          const e = Bjt(this._targetRepoUrls);
          if (e.size === 0) return;
          const t = await this._services.workspacesService.getRecentlyOpened();
          for (const n of t.workspaces) {
            if (n.remoteAuthority !== void 0) continue;
            const i = await this._getAnyWorkspaceIdentifier(n);
            if (!i) continue;
            const r = this._services.workspaceMetadataService.getMetadata(i),
              s = kzt(r);
            if (s.length !== 0) {
              for (const o of s) if (e.has(Fjt(o))) return this._getWorkspaceIdentifier(n);
            }
          }
        }
        async _getAnyWorkspaceIdentifier(e) {
          if (N0t(e)) return e.workspace;
          if (WTe(e)) return this._services.workspacesService.getSingleFolderWorkspaceIdentifier(e.folderUri);
        }
        async _getWorkspaceIdentifier(e) {
          if (WTe(e)) return this._services.workspacesService.getSingleFolderWorkspaceIdentifier(e.folderUri);
        }
        warmMentionSources() {
          const e = this._launchContext.agentId?.trim();
          e && !this._store.isDisposed && !this._releasedFileListAgentIds.has(e) && this._services.workspaceFileSearchCache.prewarm(e);
        }
        warmSlashMenuCache() {
          this._warmRequested = !0, this._delegateEnvironment?.warmSlashMenuCache();
        }