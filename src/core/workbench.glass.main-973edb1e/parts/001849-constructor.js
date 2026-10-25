constructor(t, e, n, i = {}) {
          super(), this._targetRepoUrls = t, this._workspaceFactory = e, this._services = n, this._launchContext = i, this._slashMenuItems = new aa([]), this.slashMenuItems = this._slashMenuItems, this._mentionFilesLoading = new aa(!1), this.mentionFilesLoading = this._mentionFilesLoading, this._mentionFilesWanted = !1, this._releasedFileListAgentIds = new Set(), this._mentionRefresh = new aa(void 0), this.mentionRefresh = this._mentionRefresh, this._mcpServers = new aa([]), this.mcpServers = this._mcpServers, this._cloudPluginBrandLogoByPluginId = new Map(), this._delegateStore = this._register(new Pt()), this._defaultBranches = new aa([]), this.defaultBranches = this._defaultBranches, this._branchOptionsByRepo = new aa([]), this.branchOptionsByRepo = this._branchOptionsByRepo, this._delegateAttachGeneration = 0, this._warmRequested = !1, this._vmProvisionedSkills = [], this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._repoSlashMenuItems = [], this._repoSlashRefreshGeneration = 0, this._repoSlashMenuItemsAreComplete = !1, this._managedSkillsRefreshGeneration = 0, this._cloudMcpServers = [], this._cloudMcpStatusByServerId = new Map(), this._cloudMcpRefreshGeneration = 0, this._branchStateByRepoPath = this._createBranchStates(t), this._slashDiscoveryGitRef = this._launchContext.gitRef?.trim() || void 0;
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
        _createBranchStates(t) {
          const e = new Map();
          return t.forEach((n, i) => {
            const r = n.trim();
            if (!r) return;
            const s = cg(r),
              o = i === 0 ? nRi : s || r;
            !o || e.has(o) || e.set(o, {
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
          }), e;
        }
        _getBranchState(t) {
          return this._branchStateByRepoPath.get(t.trim());
        }
        _syncDefaultBranches() {
          this._defaultBranches.set([...this._branchStateByRepoPath.values()].map(t => ({
            repoPath: t.repoPath,
            branch: t.defaultBranch,
            repoUrl: t.repoUrl
          })));
        }
        _syncBranchOptionsByRepo() {
          this._branchOptionsByRepo.set([...this._branchStateByRepoPath.values()].map(t => ({
            repoPath: t.repoPath,
            branchOptions: t.branchOptions
          })));
        }
        _syncRepoScopedBranchState() {
          this._syncDefaultBranches(), this._syncBranchOptionsByRepo();
        }
        _setDefaultBranch(t, e) {
          const n = t.defaultBranch;
          t.defaultBranch = e, this._syncDefaultBranches(), t.repoPath === nRi && this._slashDiscoveryGitRef === void 0 && n !== e && e !== void 0 && this._refreshRepoSlashCommands();
        }
        updateSlashDiscoveryGitRef(t) {
          const e = t?.trim();
          e && this._slashDiscoveryGitRef !== e && (this._slashDiscoveryGitRef = e, this._refreshRepoSlashCommands());
        }
        _setBranchOptions(t, e) {
          t.branchOptions = e, this._syncBranchOptionsByRepo();
        }
        setVmProvisionedSkills(t) {
          this._vmProvisionedSkills = t, this._rebuildMergedSlashMenu();
        }
        refreshSlashInventory() {
          this._markWorkspaceFilesStale(), this._refreshRepoSlashCommands();
        }
        _markWorkspaceFilesStale() {
          const t = this._launchContext.agentId?.trim();
          t && this._services.workspaceFileSearchCache.markStale(t);
        }
        async hydrateVmProvisionedSkills(t) {
          try {
            const i = ((await this._services.backgroundComposerClient.getBackgroundComposerInfo(new xqe({
              bcId: t,
              includeDiff: !1,
              doNotThrowIfSetupNotFinished: !0
            }), {
              headers: bh(xi())
            })).composer?.vmProvisionedSkills ?? []).filter(r => r.skillId.trim().length > 0).map(r => ({
              skillId: r.skillId,
              description: r.description,
              displayName: r.displayName,
              environments: r.environments,
              disabledEnvironments: r.disabledEnvironments
            }));
            this.setVmProvisionedSkills(i);
          } catch (e) {
            this._services.structuredLogService?.debug("background_composer", "CloudAgentEnvironment: Failed to hydrate VM provisioned skills", {
              agentId: t,
              error: e instanceof Error ? e : void 0
            });
          }
        }
        _managedSkillSourceUri(t) {
          const e = this._services.getHostUserHomeUri?.(),
            n = YAf(t);
          if (!(e === void 0 || n === void 0)) return st.joinPath(e, ".cursor", "skills-cursor", n, "SKILL.md");
        }
        async _verifiedManagedSkillSourceUris(t) {
          const e = this._services.fileExists;
          if (e === void 0) return new Map();
          const n = new Rx(dRf),
            i = t.map(s => n.queue(async () => {
              const o = this._managedSkillSourceUri(s.skillId);
              if (o !== void 0) try {
                return (await e(o)) ? [s.skillId, o.toString()] : void 0;
              } catch {
                return;
              }
            })),
            r = await Promise.all(i);
          return new Map(r.filter(s => s !== void 0));
        }
        _vmSkillSlashItems(t, e) {
          const n = e.scope === "managed" ? this._managedSkillSourceUris : hRf;
          return t.map(i => {
            const r = BCi(i.skillId) ?? i.skillId.trim(),
              s = i.displayName?.trim(),
              o = s !== void 0 && s.length > 0 ? s : r,
              a = {
                case: "cursor_skill",
                filename: i.skillId,
                displayName: r
              },
              l = e.scope === "managed" ? Twf(r) : void 0,
              c = ycs(l?.description ?? i.description),
              u = e.scope === "managed" ? Ewf(r) : void 0,
              d = o !== r ? [r, ...(u ?? [])] : u;
            return {
              id: `skill-${i.skillId}`,
              name: o,
              ...(o !== r ? {
                commandName: r
              } : {}),
              searchAliases: d,
              searchKeywords: l?.searchKeywords,
              description: c,
              type: "skill",
              slashSubject: cJ({
                kind: "skill",
                scope: e.scope,
                identifier: r,
                syncEligibility: e.syncEligibility
              }),
              payload: a,
              onSelect: () => {},
              tooltip: c || void 0,
              sourceUri: n.get(i.skillId)
            };
          });
        }
        async _refreshManagedSkills() {
          const t = ++this._managedSkillsRefreshGeneration;
          if (!this._services.cursorAuthenticationService.isAuthenticated()) {
            !this._store.isDisposed && t === this._managedSkillsRefreshGeneration && (this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._managedSkillsScope = void 0, this._rebuildMergedSlashMenu());
            return;
          }
          this._resetManagedSkillsOnScopeChange();
          const e = this._getCloudMcpCacheScope();
          try {
            const n = await this._services.cloudCatalog.getManagedSkills();
            if (this._store.isDisposed || t !== this._managedSkillsRefreshGeneration) return;
            const i = (n.skills ?? []).filter(o => o.enabled !== !1 && eRf({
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
            if (this._store.isDisposed || t !== this._managedSkillsRefreshGeneration) return;
            const s = this._getCloudMcpCacheScope();
            if (s.authId !== e.authId || s.teamId !== e.teamId) return;
            this._managedSkills = i, this._managedSkillSourceUris = r, this._managedSkillsScope = s, this._rebuildMergedSlashMenu();
          } catch (n) {
            if (this._store.isDisposed || t !== this._managedSkillsRefreshGeneration) return;
            this._services.structuredLogService?.warn("background_composer", "CloudAgentEnvironment: Failed to hydrate managed skills", {
              error: n instanceof Error ? n : void 0
            }), this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._rebuildMergedSlashMenu();
          }
        }
        _resetManagedSkillsOnScopeChange() {
          const t = this._managedSkillsScope,
            e = this._getCloudMcpCacheScope();
          t !== void 0 && t.authId === e.authId && t.teamId === e.teamId || (this._managedSkills = [], this._managedSkillSourceUris = new Map(), this._managedSkillsScope = e, this._rebuildMergedSlashMenu());
        }
        _rebuildMergedSlashMenu() {
          const t = gYk({
              delegateItems: this._delegateEnvironment?.slashMenuItems?.value ?? [],
              repoInventoryItems: this._repoSlashMenuItems
            }),
            e = new Set(),
            n = a => {
              const l = Scs(a);
              l !== void 0 && e.add(l);
            };
          t.forEach(n);
          const i = this._repoSlashMenuItems.filter(a => {
              const l = Scs(a);
              return l === void 0 || !e.has(l) ? (n(a), !0) : !1;
            }),
            r = this._vmSkillSlashItems(this._vmProvisionedSkills.filter(a => eRf(a) && !e.has(mpl(a.skillId))), {
              scope: "user",
              syncEligibility: "local-only"
            });
          r.forEach(n);
          const s = this._vmSkillSlashItems(this._managedSkills.filter(a => !e.has(mpl(a.skillId))), {
              scope: "managed",
              syncEligibility: "server-safe"
            }),
            o = this._createRecencyAttacher();
          this._slashMenuItems.set(o([...t, ...i, ...r, ...s]));
        }
        _createRecencyAttacher() {
          const t = this._services.cursorCommandsService?.getRecentlyUsedGlobalOrder();
          if (!t || t.length === 0) return r => r;
          const e = Date.now(),
            n = new Map(),
            i = new Map();
          return t.forEach((r, s) => {
            const o = UCi(r.type, r.identifier);
            o !== void 0 && !n.has(o) && (n.set(o, e - s * 1e3), i.set(o, s));
          }), r => r.map(s => {
            if (s.type !== "skill" && s.type !== "command" && s.type !== "subagent") return s;
            const o = s.payload?.case === "cursor_skill" || s.payload?.case === "cursor_command" ? s.payload.filename : s.payload?.case === "subagent" ? s.payload.name : s.id.startsWith(`${s.type}-`) ? s.id.slice(`${s.type}-`.length) : s.id,
              a = UCi(s.type, o),
              l = a !== void 0 ? n.get(a) : void 0,
              c = a !== void 0 ? i.get(a) : void 0;
            return s.lastUsedTime === l && s.legacyMruRank === c ? s : {
              ...s,
              lastUsedTime: l,
              legacyMruRank: c
            };
          });
        }
        _resolveGitRefForSlashDiscovery() {
          return this._slashDiscoveryGitRef ? this._slashDiscoveryGitRef : this._branchStateByRepoPath.get(nRi)?.defaultBranch?.trim() || void 0;
        }
        _cachedRepoSlashMenuItems(t) {
          const e = vAf(this._services.cacheStorageService, {
            authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
            repoUrl: t
          });
          return e === void 0 ? void 0 : Pwf(e, {
            repoUrl: t
          });
        }
        _hydrateRepoSlashCommandsFromCache() {
          if (!this._services.cursorAuthenticationService.isAuthenticated()) return;
          this._repoSlashScopeAuthId = this._services.cursorAuthenticationService.getCurrentAuthId();
          const t = Rwf(this._targetRepoUrls[0]),
            e = t === void 0 ? void 0 : this._cachedRepoSlashMenuItems(t);
          this._repoSlashMenuItems = e ?? [], this._repoSlashMenuItemsAreComplete = e !== void 0, this._rebuildMergedSlashMenu();
        }
        _resetRepoSlashRowsOnScopeChange() {
          const t = this._services.cursorAuthenticationService.getCurrentAuthId();
          this._repoSlashScopeAuthId !== void 0 && this._repoSlashScopeAuthId === t || this._hydrateRepoSlashCommandsFromCache();
        }
        async _refreshRepoSlashCommands() {
          const t = ++this._repoSlashRefreshGeneration,
            e = Rwf(this._targetRepoUrls[0]),
            n = this._launchContext.agentId?.trim() ?? "";
          if (!this._services.cursorAuthenticationService.isAuthenticated() || n.length === 0 && e === void 0) {
            !this._store.isDisposed && t === this._repoSlashRefreshGeneration && (this._repoSlashMenuTargetKey = void 0, this._repoSlashMenuItems = [], this._repoSlashMenuItemsAreComplete = !1, this._repoSlashScopeAuthId = void 0, this._rebuildMergedSlashMenu());
            return;
          }
          this._resetRepoSlashRowsOnScopeChange();
          const i = this._resolveGitRefForSlashDiscovery(),
            r = JSON.stringify([n, e ?? null, i ?? null]),
            s = this._repoSlashMenuTargetKey;
          if (s !== r && (this._repoSlashMenuTargetKey = r, s !== void 0)) {
            const o = e !== void 0 ? this._cachedRepoSlashMenuItems(e) : void 0;
            this._repoSlashMenuItems = o ?? [], this._repoSlashMenuItemsAreComplete = o !== void 0, this._rebuildMergedSlashMenu();
          }
          try {
            const o = await this._services.cursorAuthenticationService.dashboardClient();
            if (this._store.isDisposed || t !== this._repoSlashRefreshGeneration) return;
            for (let a = 0;; a++) {
              const l = n.length > 0 ? await o.getBackgroundComposerSlashCommands(new Jqa({
                bcId: n,
                repoUrl: e,
                gitRef: i
              })) : await o.getRepoSlashCommands(new Zqa({
                repoUrl: e,
                gitRef: i
              }));
              if (this._store.isDisposed || t !== this._repoSlashRefreshGeneration) return;
              const c = {
                  skillNames: l.skillNames ?? [],
                  commandNames: l.commandNames ?? [],
                  skills: "skills" in l ? l.skills : void 0,
                  commands: "commands" in l ? l.commands : void 0
                },
                u = "machineInventoryPending" in l && l.machineInventoryPending === !0;
              if ((!u || !this._repoSlashMenuItemsAreComplete) && (this._repoSlashMenuItems = Pwf(c, {
                repoUrl: e
              }), this._repoSlashMenuItemsAreComplete = !u, this._rebuildMergedSlashMenu()), !u && e !== void 0) {
                const h = {
                    authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
                    repoUrl: e
                  },
                  p = n.length === 0 && c.skillNames.length === 0 && c.commandNames.length === 0 ? vAf(this._services.cacheStorageService, h) : void 0;
                p !== void 0 && (p.skillNames.length > 0 || p.commandNames.length > 0) || se0(this._services.cacheStorageService, h, {
                  gitRef: i,
                  ...c
                });
              }
              const d = a >= kgl.length;
              if (!u || d || (await pd(kgl[a]), this._store.isDisposed || t !== this._repoSlashRefreshGeneration)) return;
            }
          } catch (o) {
            if (this._store.isDisposed || t !== this._repoSlashRefreshGeneration) return;
            this._services.structuredLogService?.debug("background_composer", "CloudAgentEnvironment: Failed to hydrate repo slash commands", {
              repoUrl: e,
              gitRef: i,
              agentId: n.length > 0 ? n : void 0,
              error: o instanceof Error ? o : void 0
            });
          }
        }
        _setCloudMcpServers(t, e = this._cloudMcpStatusByServerId, n = this._cloudPluginBrandLogoByPluginId) {
          this._cloudMcpServers = t, this._cloudMcpStatusByServerId = e, this._cloudPluginBrandLogoByPluginId = n;
          const i = JQk(t, e, this._services.mcpWellKnownDetectionService, this._cloudPluginBrandLogoByPluginId);
          Jh(this._mcpServers.value, i) || this._mcpServers.set(i);
        }
        _getCloudMcpCacheScope() {
          return {
            authId: this._services.cursorAuthenticationService.getCurrentAuthId(),
            teamId: this._services.cursorAuthenticationService.getTeamId()
          };
        }
        _hydrateCloudMcpServersFromCache() {
          if (!this._services.cursorAuthenticationService.isAuthenticated()) return;
          const t = this._getCloudMcpCacheScope();
          this._cloudMcpServersScope = t;
          const e = ne0(this._services.cacheStorageService, t);
          this._setCloudMcpServers(e?.servers ?? [], e?.statusByServerId ?? new Map(), e?.pluginBrandLogoByPluginId ?? new Map());
        }
        _resetCloudMcpServersOnScopeChange() {
          const t = this._cloudMcpServersScope,
            e = this._getCloudMcpCacheScope();
          t !== void 0 && t.authId === e.authId && t.teamId === e.teamId || this._hydrateCloudMcpServersFromCache();
        }
        async _fetchCloudMcpStatuses(t, e, n) {
          const i = t.filter(Vfl),
            r = IAf(t);
          if (r.length === 0) return new Map();
          const s = llt(this._services.productService.urlProtocol, this._services.cloudMcpOAuthLoopbackService.isEnabled());
          try {
            const o = await this._services.cloudCatalog.getMcpStatuses({
              serverIds: r,
              oauthRedirectUri: s
            }, {
              forceRefresh: n
            });
            if (this._store.isDisposed || e !== this._cloudMcpRefreshGeneration) return new Map();
            const a = new Map();
            for (const l of o.statuses) {
              const c = tRf(l);
              c !== void 0 && a.set(l.id, {
                ...c,
                authorizationUrl: nRf(c.authorizationUrl, l.id, i.find(u => u.id === l.id)?.url)
              });
            }
            return a;
          } catch (o) {
            if (n) throw o;
            const a = new Map();
            for (const l of i) a.set(l.id, {
              status: "error",
              isConnected: !1
            });
            return a;
          }
        }
        async _refreshCloudMcpServers(t) {
          const e = ++this._cloudMcpRefreshGeneration;
          if (!this._services.cursorAuthenticationService.isAuthenticated()) {
            if (t?.preserveOnError === !0) throw new Error("Cannot refresh cloud MCP servers: not authenticated");
            this._setCloudMcpServers([], new Map(), new Map()), this._cloudMcpServersScope = void 0;
            return;
          }
          this._resetCloudMcpServersOnScopeChange();
          const n = this._getCloudMcpCacheScope();
          try {
            const i = t?.forceRefresh === !0,
              r = await this._services.cloudCatalog.getMcpCatalog({
                forceRefresh: i
              }),
              s = r.servers,
              o = r.pluginBrandLogosResolved ? r.pluginBrandLogoByPluginId : this._cloudPluginBrandLogoByPluginId;
            if (this._store.isDisposed || e !== this._cloudMcpRefreshGeneration) return;
            const a = await this._fetchCloudMcpStatuses(s, e, i);
            if (this._store.isDisposed || e !== this._cloudMcpRefreshGeneration) return;
            const l = this._getCloudMcpCacheScope();
            if (l.authId !== n.authId || l.teamId !== n.teamId) return;
            this._setCloudMcpServers(s, a, o), this._cloudMcpServersScope = l, ie0(this._services.cacheStorageService, l, {
              servers: s,
              statusByServerId: a,
              pluginBrandLogoByPluginId: o
            });
          } catch (i) {
            if (this._store.isDisposed || e !== this._cloudMcpRefreshGeneration) return;
            if (t?.preserveOnError === !0) throw i;
          }
        }
        _getBranchCacheAuthScopeFromToken(t) {
          if (t) return this._services.cursorAuthenticationService.getAuthIdFromToken(t) ?? void 0;
        }
        async _getBranchCacheAuthScope() {
          try {
            const t = await this._services.cursorAuthenticationService.getAccessToken();
            return this._getBranchCacheAuthScopeFromToken(t);
          } catch {
            return;
          }
        }
        async _initializeBranchCacheKeys(t) {
          const e = [...this._branchStateByRepoPath.values()],
            n = new Map();
          for (const r of e) n.set(r, ++r.cacheKeyGeneration);
          const i = e.length > 0 ? t ? this._getBranchCacheAuthScopeFromToken(t.accessToken) : await this._getBranchCacheAuthScope() : void 0;
          for (const r of e) {
            const s = n.get(r);
            if (this._store.isDisposed || s === void 0 || s !== r.cacheKeyGeneration) continue;
            const o = bgl(r.repoUrl),
              a = o && i ? rRf(aRf, i, o) : void 0,
              l = o && i ? rRf(cRf, i, o) : void 0,
              c = a !== r.branchOptionsCacheKey || l !== r.branchRecencyCacheKey,
              u = r.branchOptions?.query ?? "";
            if (r.normalizedRepoUrl = o, r.branchOptionsCacheKey = a, r.branchRecencyCacheKey = l, c && (r.requestGeneration++, this._setBranchOptions(r, u.length > 0 ? {
              branches: [],
              query: u,
              page: 0,
              hasMore: !1,
              isLoading: !0,
              isLoadingMore: !1,
              isEmptyRepo: !1
            } : void 0), this._setDefaultBranch(r, void 0)), u.length > 0) {
              c && this._fetchBranchOptionsPage(r, {
                append: !1,
                page: 1,
                query: u
              });
              continue;
            }
            this._shouldRevalidateBranchOptions(r) && this.refreshBranchOptions(r.repoPath);
          }
        }
        _getCachedBranchOptionsEntry(t) {
          const e = t.branchOptionsCacheKey;
          if (!e) return;
          const n = this._services.storageService.get(e, -1);
          if (n) try {
            return JSON.parse(n);
          } catch {
            return;
          }
        }
        _getCachedBranchRecencyEntries(t) {
          const e = t.branchRecencyCacheKey;
          if (!e) return [];
          const n = this._services.storageService.get(e, -1);
          if (!n) return [];
          try {
            const i = JSON.parse(n);
            return Array.isArray(i) ? i.filter(Me0) : [];
          } catch {
            return [];
          }
        }
        _storeBranchRecencyEntries(t, e) {
          t.branchRecencyCacheKey && this._services.storageService.store(t.branchRecencyCacheKey, JSON.stringify(e.slice(0, Sgl)), -1, 1);
        }
        _getBranchRecencyRanks(t) {
          const e = new Map();
          for (const i of this._getCachedBranchRecencyEntries(t)) oRf(e, i.name, {
            priority: 0,
            timestamp: i.selectedAtMs
          });
          const n = t.normalizedRepoUrl;
          if (!n) return e;
          for (const i of this._services.getAgentHeaders?.() ?? []) {
            if (i.isArchived.value || !Fk(i.trackedGitRepos.value).some(o => bgl(o) === n)) continue;
            const s = i.lastUpdatedAt.value || i.createdAt;
            for (const o of i.trackedGitRepos.value) {
              const a = o.repoUrl.value?.trim();
              if (!a || bgl(a) !== n) continue;
              const l = o.activeBranchName.value?.trim();
              l && oRf(e, l, {
                priority: 1,
                timestamp: s
              });
            }
          }
          return e;
        }
        _orderBranchesByRecency(t, e) {
          if (e.length <= 1) return e;
          const n = this._getBranchRecencyRanks(t);
          if (n.size === 0) return e;
          const i = new Map();
          return e.forEach((r, s) => {
            i.set(r.name, s);
          }), [...e].sort((r, s) => {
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
        _toBranchOptionsState(t, e, n = "") {
          const i = Re0(e, n);
          return n.length > 0 ? i : {
            ...i,
            branches: this._orderBranchesByRecency(t, i.branches)
          };
        }
        _applyCachedBranchOptionsEntry(t, e) {
          this._setBranchOptions(t, this._toBranchOptionsState(t, e)), this._setDefaultBranch(t, sRf(e.branches, e.bootstrapBranch));
        }
        _shouldRevalidateBranchOptions(t) {
          const e = this._getCachedBranchOptionsEntry(t);
          return e ? (this._applyCachedBranchOptionsEntry(t, e), Pe0(e)) : !0;
        }
        _storeBranchOptions(t, e) {
          if (!t.branchOptionsCacheKey || e.query.length > 0) return;
          const n = {
            branches: e.branches,
            fetchedAtMs: Date.now(),
            page: e.page,
            hasMore: e.hasMore,
            isEmptyRepo: e.isEmptyRepo,
            bootstrapBranch: e.bootstrapBranch
          };
          this._services.storageService.store(t.branchOptionsCacheKey, JSON.stringify(n), -1, 1);
        }
        async _fetchBranchOptionsPage(t, e) {
          const n = t.repoUrl;
          if (!n) {
            this._setBranchOptions(t, void 0), this._setDefaultBranch(t, void 0);
            return;
          }
          const {
              append: i,
              page: r,
              query: s
            } = e,
            o = t.branchOptions;
          if (i && (!o || o.isLoading || o.isLoadingMore || !o.hasMore)) return;
          if (i && o) this._setBranchOptions(t, {
            ...o,
            isLoadingMore: !0
          });else {
            const l = o?.query === s;
            this._setBranchOptions(t, {
              branches: o?.branches ?? [],
              query: s,
              page: l ? o.page : 0,
              hasMore: l ? o.hasMore : !1,
              isLoading: !l || (o?.branches.length ?? 0) === 0,
              isLoadingMore: !1,
              isEmptyRepo: o?.isEmptyRepo ?? !1,
              bootstrapBranch: o?.bootstrapBranch
            });
          }
          const a = ++t.requestGeneration;
          try {
            const l = await this._services.backgroundComposerClient.getRepositoryBranches(new gCi({
              repoUrl: n,
              page: r,
              ...(s ? {
                query: s
              } : {})
            }));
            if (this._store.isDisposed || a !== t.requestGeneration) return;
            const c = l.branches.map(f => ({
                name: f.name,
                isDefault: f.isDefault
              })),
              d = [...(i ? t.branchOptions?.branches ?? [] : [])];
            for (const f of c) d.some(g => g.name === f.name) || d.push(f);
            const p = {
              branches: s.length === 0 ? this._orderBranchesByRecency(t, d) : d,
              query: s,
              page: r,
              hasMore: l.hasMore,
              isLoading: !1,
              isLoadingMore: !1,
              isEmptyRepo: l.isEmptyRepo,
              bootstrapBranch: l.bootstrapBranch || void 0
            };
            this._setBranchOptions(t, p), s.length === 0 && this._setDefaultBranch(t, sRf(d, p.bootstrapBranch)), this._storeBranchOptions(t, {
              ...p,
              branches: d
            });
          } catch {
            if (this._store.isDisposed || a !== t.requestGeneration) return;
            const l = t.branchOptions;
            if (!l) return;
            this._setBranchOptions(t, {
              ...l,
              isLoading: !1,
              isLoadingMore: !1
            });
          }
        }
        notifyBranchPickerOpened(t) {}
        recordBranchSelection(t, e) {
          const n = this._getBranchState(t);
          if (!n) return;
          const i = e.trim();
          if (!i || !n.branchRecencyCacheKey) return;
          const r = [{
            name: i,
            selectedAtMs: Date.now()
          }, ...this._getCachedBranchRecencyEntries(n).filter(o => o.name !== i)].slice(0, Sgl);
          this._storeBranchRecencyEntries(n, r);
          const s = n.branchOptions;
          !s || s.query.length > 0 || this._setBranchOptions(n, {
            ...s,
            branches: this._orderBranchesByRecency(n, s.branches)
          });
        }
        setBranchOptionsQuery(t, e) {
          const n = this._getBranchState(t);
          if (!n) return;
          const i = e.trim();
          n.branchOptions?.query !== i && (i.length === 0 && (n.requestGeneration++, !this._shouldRevalidateBranchOptions(n)) || this._fetchBranchOptionsPage(n, {
            append: !1,
            page: 1,
            query: i
          }));
        }
        loadMoreBranchOptions(t) {
          const e = this._getBranchState(t);
          if (!e) return Promise.resolve();
          const n = e.branchOptions;
          return !n || !n.hasMore || n.isLoading || n.isLoadingMore ? Promise.resolve() : this._fetchBranchOptionsPage(e, {
            append: !0,
            page: n.page + 1,
            query: n.query
          });
        }
        refreshBranchOptions(t) {
          const e = this._getBranchState(t);
          return e ? this._fetchBranchOptionsPage(e, {
            append: !1,
            page: 1,
            query: e.branchOptions?.query ?? ""
          }) : Promise.resolve();
        }
        async _initializeAsync() {
          const t = this._getWorkspaceReactive();
          if (t !== void 0) {
            let n = !1;
            const i = this._register(new ei()),
              r = s => {
                if (i.clear(), !s || this._store.isDisposed) return;
                const o = () => {
                    n = !0, this._attachDelegateEnvironment(s.workspaceIdentifier);
                  },
                  a = Ee0(s);
                if (a.kind === "never") return;
                if (a.kind === "local") {
                  o();
                  return;
                }
                const {
                    extensionService: l
                  } = a,
                  c = new Pt();
                i.value = c, Ie0(l).catch(() => !1).then(u => {
                  if (!c.isDisposed) {
                    if (u) {
                      o();
                      return;
                    }
                    c.add(sn.once(l.onDidChangeExtensionsStatus)(() => r(s)));
                  }
                });
              };
            if (this._register(t.onChange(r)), r(t.value), !n) {
              const s = await this._findMatchingWorkspace();
              !this._store.isDisposed && s && !n && (await this._attachDelegateEnvironment(s));
            }
            this._rebuildMergedSlashMenu();
            return;
          }
          const e = await this._findMatchingWorkspace();
          if (!this._store.isDisposed) {
            if (!e) {
              this._rebuildMergedSlashMenu();
              return;
            }
            await this._attachDelegateEnvironment(e);
          }
        }
        async _attachDelegateEnvironment(t) {
          const e = ++this._delegateAttachGeneration;
          if (this._delegateWorkspaceIdentifierId === t.id) return;
          let n;
          try {
            if (n = await this._services.workspaceCollectionService.createWorkspaceReference(t, Oc.Customizations | Oc.Mcp | Oc.Git), this._store.isDisposed) {
              n.dispose();
              return;
            }
            if (this._store.isDisposed || e !== this._delegateAttachGeneration || this._delegateWorkspaceIdentifierId === t.id) {
              n.dispose();
              return;
            }
            this._delegateStore.clear(), this._delegateEnvironment = void 0, this._delegateWorkspaceIdentifierId = void 0;
            const i = new GAi(n, {
              agentKind: "cloud",
              includeCloudOnlyGlobalCommands: !0,
              targetEnvironment: "cloud"
            });
            n = void 0, this._delegateEnvironment = i, this._delegateWorkspaceIdentifierId = t.id, this._delegateStore.add(i), this._delegateStore.add(i.slashMenuItems.onChange(() => {
              this._rebuildMergedSlashMenu();
            })), this._rebuildMergedSlashMenu(), this._warmRequested && i.warmSlashMenuCache();
          } catch {
            n?.dispose(), this._store.isDisposed || this._rebuildMergedSlashMenu();
          }
        }
        async _findMatchingWorkspace() {
          if (this._targetRepoUrls.length === 0) return;
          const t = Vot(this._targetRepoUrls);
          if (t.size === 0) return;
          const e = await this._services.workspacesService.getRecentlyOpened();
          for (const n of e.workspaces) {
            if (n.remoteAuthority !== void 0) continue;
            const i = await this._getAnyWorkspaceIdentifier(n);
            if (!i) continue;
            const r = this._services.workspaceMetadataService.getMetadata(i),
              s = lle(r);
            if (s.length !== 0) {
              for (const o of s) if (t.has(EM(o))) return this._getWorkspaceIdentifier(n);
            }
          }
        }
        async _getAnyWorkspaceIdentifier(t) {
          if (jEi(t)) return t.workspace;
          if (zqe(t)) return this._services.workspacesService.getSingleFolderWorkspaceIdentifier(t.folderUri);
        }
        async _getWorkspaceIdentifier(t) {
          if (zqe(t)) return this._services.workspacesService.getSingleFolderWorkspaceIdentifier(t.folderUri);
        }
        warmMentionSources() {
          const t = this._launchContext.agentId?.trim();
          t && !this._store.isDisposed && !this._releasedFileListAgentIds.has(t) && this._services.workspaceFileSearchCache.prewarm(t);
        }
        warmSlashMenuCache() {
          this._warmRequested = !0, this._delegateEnvironment?.warmSlashMenuCache();
        }