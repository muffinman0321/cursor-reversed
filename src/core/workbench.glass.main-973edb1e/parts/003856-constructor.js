constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe, le, ce, ae, de, ue, pe, me, fe) {
      super(), this.aiService = t, this.storageService = e, this.nativeWorkbenchEnvironmentService = n, this.fileService = i, this.scmService = r, this.textFileService = s, this.nativeHostService = o, this.commandService = a, this.backgroundComposerDataService = l, this.productService = c, this.textModelService = u, this.editorService = d, this.reactiveStorageService = h, this.workspaceContextService = p, this.notificationService = f, this.cursorAuthenticationService = g, this.lifecycleService = _, this.repositoryService = b, this.workbenchLayoutService = y, this.instantiationService = S, this.progressService = k, this.gitContextService = w, this.viewsService = T, this.aiServerConfigService = I, this.remoteAgentService = A, this.composerService = P, this.composerDataService = M, this.languageService = N, this.quickInputService = O, this.openerService = U, this.contextKeyService = j, this.extensionManagementService = $, this.extensionManifestPropertiesService = H, this.extensionEnablementService = W, this.cursorCredsService = z, this.serverConfigService = K, this.prettyDialogService = G, this.composerChatService = Y, this.composerAgentService = Q, this.inlineDiffService = X, this.actionBadgeService = ee, this.composerContextService = te, this.cursorIgnoreService = ie, this.terminalService = re, this.composerModesService = se, this.modelConfigService = oe, this.backgroundComposerCachedDetailsStorageService = le, this.composerStorageService = ce, this.backgroundComposerEventService = ae, this.telemService = de, this.experimentService = ue, this.hostService = pe, this.structuredLogService = me, this.cloudAgentStorageService = fe, this._isBcWindowSetup = !1, this._repoReadyCache = void 0, this._repoReadyWatchers = new Pt(), this._onRepoStateChanged = this._register(new Ze()), this.onRepoStateChanged = this._onRepoStateChanged.event, this._isRefreshingCache = !1, this._pendingCacheRefresh = !1, this._lastInvalidationTime = 0, this._refreshBackgroundComposersPromise = void 0, this._didCompleteLatestBackgroundComposerRefresh = !1, this._repositoryRemoteChangeListeners = this._register(new ua()), this._followupComposeWakeThrottle = new k0l(), this._listRefreshPoller = this._register(new ei()), this._didExposeListRefreshFocusGate = !1, this._listRefreshDeferRebindForRateLimit = !1, this._onDidBcIdStatusChange = this._register(new Ze()), this.onDidBcIdStatusChange = this._onDidBcIdStatusChange.event, this._onDidBcIdUnreadChange = this._register(new Ze()), this.onDidBcIdUnreadChange = this._onDidBcIdUnreadChange.event, this._onDidRequestPause = this._register(new Ze()), this.onDidRequestPause = this._onDidRequestPause.event, this._onDidLoadBcWindow = this._register(new Ze()), this.onDidLoadBcWindow = this._onDidLoadBcWindow.event, this._onDidUnloadBcWindow = this._register(new Ze()), this.onDidUnloadBcWindow = this._onDidUnloadBcWindow.event, this._languageServerPreloadRefs = new Map(), this._autoRefreshInWindowBackgroundComposerTimer = this._register(new JE()), this._fetchOptimizedDiffDetailsPromises = new Map(), this._optimizedDiffDetailsResponseMemo = new Map(), this._onTriggerFollowUpInputModelToggle = this._register(new Ze()), this.onTriggerFollowUpInputModelToggle = this._onTriggerFollowUpInputModelToggle.event, this._onOptimisticFollowUpSubmitted = this._register(new Ze()), this.onOptimisticFollowUpSubmitted = this._onOptimisticFollowUpSubmitted.event, this._onOptimisticFollowUpFailed = this._register(new Ze()), this.onOptimisticFollowUpFailed = this._onOptimisticFollowUpFailed.event, this._bcCreationPromises = new Map(), this._loadSelectedBackgroundComposerPromises = new Map(), this._githubAccessCache = new Map(), this._githubAccessInFlightRequests = new Map(), this._cloudAgentStateListeners = this._register(new ua()), this.isPrewarmingPersonalComposers = !1, this._recentBranchFetches = new Map(), this.BRANCH_FETCH_COOLDOWN_MS = 3e4, this.isPreloadingLanguageServers = !1, this._isPingingBackgroundComposerShownForever = !1, this._backgroundComposerShownPingCancellationToken = z4t(this._store);
      let be = this.cursorAuthenticationService.getCurrentAuthId();
      const ge = Ee => {
        const ye = this.cursorAuthenticationService.getCurrentAuthId();
        ye !== be && (this._followupComposeWakeThrottle?.forgetAll(), this._didExposeListRefreshFocusGate = !1, this._listRefreshPoller.value && this._armListRefreshPoller()), be = ye;
      };
      this.cursorAuthenticationService.addLoginChangedListener(ge), this._register({
        dispose: () => this.cursorAuthenticationService.removeLoginChangedListener(ge)
      }), this.bcIdForThisWindow() || this.cleanupBackgroundAgentView(), this._isInBackgroundComposerWindow = Xut.bindTo(this.contextKeyService);
      const _e = Cyv.bindTo(this.contextKeyService);
      _e.set(!1), (async () => {
        await this.gitContextService.waitForGitContextProvider();
        try {
          await new Promise(Ee => setTimeout(Ee, 600)), await this.refreshBackgroundComposers(!0), this._didCompleteLatestBackgroundComposerRefresh && (this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0), _e.set(!0));
        } catch (Ee) {
          console.warn("Error waiting for background composer data", Ee);
        } finally {
          this.setupAutoRefreshTimer();
        }
      })(), this._register(this.lifecycleService.onWillShutdown(Ee => {
        try {
          this.backgroundComposerDataService.savePersistentData(), this.backgroundComposerDataService.saveWorkspacePersistentData(), this.bcIdForThisWindow() || this.cleanupWindowBcMapping(this.nativeHostService.windowId);
        } catch (ye) {
          console.warn(`Error saving background composer data: ${ye}`);
        }
      })), this._register(this.onDidBcIdStatusChange(({
        bcId: Ee,
        newStatus: ye
      }) => {
        this._onDidBcIdStatusChanged(Ee, ye);
      })), this._register(this.backgroundComposerEventService.onDidBcStatusChange(({
        bcId: Ee,
        newStatus: ye
      }) => {
        this._onDidBcIdStatusChanged(Ee, ye);
      })), this._register(this.backgroundComposerEventService.onDidRequestOptimizedDiffDetails(Ee => {
        this.handleOptimizedDiffDetailsRequest(Ee);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.backgroundComposerDataService.data.backgroundComposers],
        onChange: ({
          deps: Ee,
          prevDeps: ye
        }) => {
          const Te = Ee[0] ?? [],
            Ce = ye?.[0] ?? [],
            De = new Set(Te.map(we => we.bcId)),
            Re = new Set([...De].filter(we => !this._cloudAgentStateListeners.has(we))),
            Me = this.composerDataService.findComposerIdsByBackgroundAgentIds(Re);
          for (const [we, $e] of Me) this.setupCloudAgentStateListener(we, $e);
          const Fe = new Set(Ce.map(we => we.bcId));
          for (const we of Fe) De.has(we) || this._cloudAgentStateListeners.deleteAndDispose(we);
        },
        runNowToo: !0
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerIds],
        onChange: async ({
          deps: Ee
        }) => {
          const ye = Ee[0];
          if (ye) for (const Te of ye) {
            const Ce = this.composerDataService.allComposersData.allComposers.find(Re => Re.composerId === Te),
              De = Ce?.createdFromBackgroundAgent?.bcId;
            if (De && De !== xPe && Ce?.createdFromBackgroundAgent?.shouldStreamMessages && !this.backgroundComposerDataService.data.backgroundComposers.find(Me => Me.bcId === De)) try {
              await this.loadSelectedBackgroundComposer(De);
            } catch (Me) {
              this.structuredLogService.error("background_composer", "Failed to fetch BGA metadata", Me, {
                bcId: De,
                composerId: Te
              });
            }
          }
        },
        runNowToo: !0
      })), setTimeout(() => {
        this.doSetup();
      }, 0);
    }
    doSetup() {
      this.setupMainWindow(), this.setupBcWindow(), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {})), this._register(this.lifecycleService.onBeforeShutdown(async () => (this.bcIdForThisWindow(), Promise.resolve()))), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv],
        onChange: ({
          deps: t
        }) => {
          const e = t[0];
          (e === "fullLocal" || e === "dev") && (this.cursorCredsService.getBackendUrl().includes("localhost") || this.commandService.executeCommand("debug.switchTolocalBackend"));
        }
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.cursorAuthenticationService.isBackgroundComposerEnabled()],
        onChange: ({
          deps: t,
          prevDeps: e
        }) => {
          const n = t[0];
          e?.[0] !== !0 && n === !0 && this.refreshBackgroundComposers(!0).catch(r => {
            console.warn("Error refreshing background composers after enablement:", r);
          });
        }
      }));
    }
    setupMainWindow() {
      this.bcIdForThisWindow() || (this._register(GAe(async () => {
        const e = Ave(al()),
          n = await this.nativeHostService.getWindowInWindows(),
          i = fD(al());
        for (const r of n) r.windowId !== i && this.nativeHostService.runActionInWindow({
          windowId: r.windowId,
          actionId: i4o,
          args: {
            forceZoomLevel: e
          }
        });
      })), this.registerRepositoryRefreshListeners(), this.setupRepoReadinessWatchers());
    }
    registerRepositoryRefreshListeners() {
      const t = e => {
        if (this._repositoryRemoteChangeListeners.has(e.id)) return;
        const n = e.provider.onDidChangeRemotes;
        if (!n) return;
        const i = n(r => {
          this.refreshBackgroundComposers(!0).then(() => {
            this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
          }).catch(() => {});
        });
        this._repositoryRemoteChangeListeners.set(e.id, i);
      };
      for (const e of this.scmService.repositories) t(e);
      this._register(this.scmService.onDidAddRepository(() => {
        for (const e of this.scmService.repositories) t(e);
        this.refreshBackgroundComposers(!0).then(() => {
          this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
        }).catch(() => {});
      })), this._register(this.scmService.onDidRemoveRepository(() => {
        for (const e of [...this._repositoryRemoteChangeListeners.keys()]) this.scmService.getRepository(e) || this._repositoryRemoteChangeListeners.deleteAndDispose(e);
        this.refreshBackgroundComposers(!0).then(() => {
          this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
        }).catch(() => {});
      }));
    }
    async openVM(t) {
      await this.progressService.withProgress({
        location: 15,
        title: "Opening background composer in external window..."
      }, async () => {
        await this.showWindowForBcId({
          bcId: t,
          forceDisableWindowInWindow: !0
        });
      });
    }
    wakePodForFollowupComposition(t) {
      this._followupComposeWakeThrottle.send({
        bcId: t,
        wake: async e => await (await this.aiService.backgroundComposerClient()).wakeBackgroundComposer(e),
        onError: e => {
          this.structuredLogService.warn("background_composer", "Failed to wake pod for follow-up composition", {
            bcId: t,
            error: e instanceof Error ? e : void 0
          });
        }
      });
    }
    async maybeShowBackgroundComposerDisclaimer() {
      if (this.aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentDisclaimer !== !1) {
        if (await this.cursorAuthenticationService.awaitInitialPrivacyModeFetch(), this.cursorAuthenticationService.granularPrivacyModeRawEnum() === uu.NO_STORAGE) {
          if (this.cursorAuthenticationService.reactiveMembershipType() === Ur.ENTERPRISE) throw (await this.prettyDialogService.openDialog({
            title: "Cloud Agents Not Supported in Privacy Mode (Legacy)",
            message: "Your team admin can switch to 'Privacy Mode' to use cloud agents.",
            primaryButton: {
              label: "OK",
              id: "ok"
            },
            extraButtons: [{
              id: "open-settings",
              label: "Open Settings"
            }]
          })) === "open-settings" && this.openerService.open(this.cursorCredsService.getSettingsUrl()), new Error("Background agent not available in privacy mode with no storage");
          const e = await this.prettyDialogService.openDialog({
            title: "Cloud Agents Not Supported in Privacy Mode (Legacy)",
            message: "Go to Cursor Settings -> General -> Privacy, and switch to 'Privacy Mode' to use cloud agents.",
            primaryButton: {
              label: "OK",
              id: "ok"
            },
            extraButtons: [{
              id: "read-docs",
              label: "Learn More"
            }, {
              id: "go-to-settings",
              label: "Go to Settings"
            }]
          });
          throw e === "read-docs" ? this.openerService.open("https://cursor.com/docs/cloud-agents") : e === "go-to-settings" && this.commandService.executeCommand(hP, "general"), new Error("Background agent not available in privacy mode with no storage");
        }
        this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.hasAcceptedBackgroundComposerDisclaimer2 || this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "hasAcceptedBackgroundComposerDisclaimer2", !0);
      }
    }
    archiveBackgroundComposer(t) {
      const e = this._bcCreationPromises.get(t);
      if (e) {
        e.finally(() => {
          this._performArchiveBackgroundComposer(t);
        });
        return;
      }
      this._performArchiveBackgroundComposer(t);
    }
    async deleteLocalCloudAgentData({
      bcId: t,
      composerId: e
    }) {
      await Promise.all([this.cloudAgentStorageService.deleteCloudAgentMetadata({
        bcId: t,
        composerId: e
      }), this.backgroundComposerCachedDetailsStorageService.deleteCachedDetails(t)]);
    }
    _performArchiveBackgroundComposer(t) {
      this.backgroundComposerDataService.setData("backgroundComposers", n => n.bcId === t, "isArchived", !0);
      const e = this.backgroundComposerDataService.workspacePersistentData.cachedInWindowBackgroundComposer;
      e && e.bcId === t && (this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", void 0), this.backgroundComposerDataService.saveWorkspacePersistentData()), this.backgroundComposerCachedDetailsStorageService.deleteCachedDetails(t), this.aiService.backgroundComposerClient().then(n => {
        n.archiveBackgroundComposer({
          bcId: t
        }).catch(i => {
          console.error("Failed to archive background composer:", i);
        });
      }), this.nativeHostService.getWindows({
        includeAuxiliaryWindows: !1
      }).then(n => {
        const i = n.find(r => r.remoteAuthority && v2(r.remoteAuthority) === t);
        if (i) return this.nativeHostService.closeWindowNoFallback({
          targetWindowId: i.id
        });
      }).catch(n => {
        console.warn(`Error closing window for archived Cloud Agent ${t}:`, n);
      });
    }
    unarchiveBackgroundComposer(t) {
      this.backgroundComposerDataService.setData("backgroundComposers", e => e.bcId === t, "isArchived", !1), this.aiService.backgroundComposerClient().then(e => {
        e.archiveBackgroundComposer({
          bcId: t,
          unarchive: !0
        }).catch(n => {
          console.error("Failed to unarchive background composer:", n);
        });
      });
    }
    async renameBackgroundComposer(t, e) {
      const n = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === t),
        i = n?.name,
        r = n !== void 0;
      if (!e) return !1;
      if (e === i) return !0;
      this.backgroundComposerDataService.setData("backgroundComposers", o => o.bcId === t, "name", e);
      const s = this.composerDataService.scanAllComposersForBackgroundAgentId(t);
      s && (await this.composerService.renameComposer(s, e));
      try {
        return await (await this.aiService.backgroundComposerClient()).renameBackgroundComposer({
          bcId: t,
          newName: e
        }), await this.composerDataService.saveComposers(), !0;
      } catch (o) {
        return console.error("Failed to rename background composer:", o), this.notificationService.error("Failed to rename agent"), r && (this.backgroundComposerDataService.setData("backgroundComposers", a => a.bcId === t, "name", i), s && i && (await this.composerService.renameComposer(s, i))), !1;
      }
    }
    async joinProject({
      bcId: t,
      firstMessage: e,
      kickoff: n
    }) {
      return (await this.aiService.backgroundComposerClient()).joinProject({
        bcId: t,
        firstMessage: e,
        kickoff: n
      });
    }
    async listProjectSessions(t, e) {
      return (await this.aiService.backgroundComposerClient()).listProjectSessions({
        bcId: t
      }, {
        signal: e?.signal
      });
    }
    async inviteToProject({
      bcId: t,
      userId: e
    }) {
      return (await this.aiService.backgroundComposerClient()).inviteToProject({
        bcId: t,
        userId: e
      });
    }
    async removeFromProject({
      bcId: t,
      userId: e
    }) {
      return (await this.aiService.backgroundComposerClient()).removeFromProject({
        bcId: t,
        userId: e
      });
    }
    getForegroundComposerIdForBc(t) {
      return ws(() => this.composerDataService.allComposersData.allComposers).find(n => n.createdFromBackgroundAgent?.bcId === t)?.composerId;
    }
    async isCurrentWindowInWindowVisible() {
      const e = (await this.nativeHostService.getWindowInWindows()).find(n => n.remoteAuthority === this.nativeWorkbenchEnvironmentService.remoteAuthority);
      if (!e) throw new Error("Current window not found in window in window");
      return e.isVisible;
    }
    setupBcWindow() {
      const t = this.bcIdForThisWindow();
      t && (this._isInBackgroundComposerWindow.set(!0), !this._isBcWindowSetup && (this._isBcWindowSetup = !0, al()?.document.body.classList.add("bc-window"), this.maybeSetQueryOnlyIndex().catch(e => {
        console.warn(`Error setting query only index: ${e}`);
      }), Lry || this.restoreCachedBcWindowData(t), setTimeout(async () => {
        this.refreshInWindowBackgroundComposer(!0).then(async () => {
          this.backgroundComposerDataService.getDisplayPreference(t) === "machine" && setTimeout(() => {
            this.backgroundComposerDataService.focusBackgroundComposerFollowUp();
          }, 500);
        }).catch(e => {
          console.warn(`Error refreshing in-window background composer: ${e}`);
        });
      }, 1), this._register(GAe(() => {
        const e = al();
        if (!e) return;
        const n = E8(e);
        e.document.body.style.setProperty("--bc-zoom-factor", n.toString());
      })), this.setupAutoRefreshInWindowBackgroundComposer(), setTimeout(() => {
        this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") || this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      }, 100)));
    }
    updateInWindowBCLoadingStatus(t, e) {
      this.backgroundComposerDataService.data.inWindowBackgroundComposerUsingCache || this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", t), this.backgroundComposerDataService.setData("inWindowBackgroundComposerError", e);
    }
    async cacheInWindowBackgroundComposer() {
      const t = this.bcIdForThisWindow();
      if (!t || Lry) return;
      const e = this.backgroundComposerDataService.data.inWindowBackgroundComposer;
      if (!t || !e) return;
      const {
          bc: n,
          detailedDiff: i,
          renderedDetailedDiffs: r,
          ...s
        } = e,
        o = {
          ...s,
          lastChangesHash: this._lastInWindowBcHash
        };
      this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(t, {
        bc: n,
        detailedDiff: i,
        diffChangesHash: this._lastInWindowBcHash
      }), this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", {
        bcId: t,
        data: o,
        timestamp: Date.now()
      }), this.backgroundComposerDataService.saveWorkspacePersistentData();
    }
    setupRepoReadinessWatchers() {
      if (this._repoReadyWatchers.clear(), this._register(this._repoReadyWatchers), !this.workspaceContextService.getWorkspace().folders[0]?.uri) return;
      const e = al();
      let n;
      this._repoReadyWatchers.add(this.gitContextService.onDidRunGitStatus(() => {
        n && e.clearTimeout(n), n = e.setTimeout(() => {
          this.invalidateRepoReadinessCache(), n = void 0;
        }, 500);
      }));
      const r = e.setInterval(() => {
        this.invalidateRepoReadinessCache();
      }, 3e5);
      this._repoReadyWatchers.add({
        dispose: () => {
          e.clearInterval(r), n && e.clearTimeout(n);
        }
      });
      const s = new WeakRef(this),
        o = () => {
          const a = s.deref();
          a && a.refreshRepoReadyCacheIfNeeded().catch(l => {
            console.error("Error refreshing repo readiness status:", l);
          });
        };
      this._repoReadyWatchers.add(this.onRepoStateChanged(o)), this.refreshRepoReadyCacheIfNeeded().catch(a => {
        console.error("Error during initial repo readiness cache refresh:", a);
      });
    }
    async getBackgroundComposerStatusRaw(t) {
      return await (await this.aiService.backgroundComposerClient()).getBackgroundComposerStatus({
        bcId: t
      }, {
        timeoutMs: 5e3
      });
    }
    async getBackgroundComposerStatus(t) {
      return (await this.getBackgroundComposerStatusRaw(t))?.status ?? Io.UNSPECIFIED;
    }
    invalidateRepoReadinessCache() {
      const t = Date.now();
      t - this._lastInvalidationTime < 1e3 || (this._lastInvalidationTime = t, this._repoReadyCache !== void 0 && (this._repoReadyCache = void 0, this._onRepoStateChanged.fire()));
    }
    async refreshRepoReadyCacheIfNeeded() {
      if (this._isRefreshingCache) {
        this._pendingCacheRefresh = !0;
        return;
      }
      this._isRefreshingCache = !0;
      try {
        await this.isRepoReadyForBackgroundComposer({}), this._pendingCacheRefresh && (this._pendingCacheRefresh = !1, await this.refreshRepoReadyCacheIfNeeded());
      } finally {
        this._isRefreshingCache = !1;
      }
    }
    invalidateRepoReadyCache() {
      this._repoReadyCache = void 0, this._onRepoStateChanged.fire();
    }
    getAvailableRemotes(t) {
      return JXl(this.scmService, this.workspaceContextService, t);
    }
    async waitForSCMRepositories() {
      for (const t of this.scmService.repositories) return !0;
      return new Promise(t => {
        const e = setTimeout(() => {
            n.dispose(), t(!1);
          }, 1e4),
          n = this.scmService.onDidAddRepository(() => {
            clearTimeout(e), n.dispose(), t(!0);
          });
      });
    }
    async isRepoReadyForBackgroundComposer(t) {
      const e = t?.selectedRemote;
      if (this._repoReadyCache !== void 0) return this._repoReadyCache;
      await this.gitContextService.waitForGitContextProvider(), await this.waitForSCMRepositories();
      const n = this.workspaceContextService.getWorkspace().folders;
      if (n.length === 0) return this._repoReadyCache = {
        status: "error",
        message: "No workspace folder found"
      }, this._repoReadyCache;
      const i = n[0]?.uri;
      if (!i) return this._repoReadyCache = {
        status: "error",
        message: "No workspace folder found"
      }, this._repoReadyCache;
      try {
        try {
          const s = i.scheme === "file" && La ? i.fsPath : i.path,
            o = await this.gitContextService.getGitRoot(s);
          if (!o) return this._repoReadyCache = "git-not-initialized", this._repoReadyCache;
          const a = st.file(o);
          if (a.fsPath !== i.fsPath) return this._repoReadyCache = "workspace-not-git-root", this._repoReadyCache;
          if (n.length > 1) {
            const l = a;
            for (let c = 1; c < n.length; c++) {
              const u = n[c],
                d = u.uri.scheme === "file" && La ? u.uri.fsPath : u.uri.path,
                h = await this.gitContextService.getGitRoot(d);
              if (!h) return this._repoReadyCache = {
                status: "error",
                message: "Cloud agents require all workspace folders to be inside a Git repository."
              }, this._repoReadyCache;
              const p = st.file(h);
              if (!Iu.isEqual(l, p)) return this._repoReadyCache = {
                status: "error",
                message: "Cloud agents require a single-root workspace. All folders must belong to the same Git repository."
              }, this._repoReadyCache;
            }
          }
        } catch (s) {
          return console.error("Error getting git root", s), this._repoReadyCache = "git-not-initialized", this._repoReadyCache;
        }
        return e ?? this.getAvailableRemotes().preferred ? (this._repoReadyCache = !0, this._repoReadyCache) : (this._repoReadyCache = "git-no-remote", this._repoReadyCache);
      } catch (r) {
        console.error("Error checking if repo is ready for background composer:", r);
        const s = r instanceof Error ? r.message : String(r);
        return s.toLowerCase().includes("no full commit provider registered") ? (this._repoReadyCache = "git-not-initialized", this._repoReadyCache) : (this._repoReadyCache = {
          status: "error",
          message: s
        }, this._repoReadyCache);
      }
    }
    async hasGithubAccess(t) {
      const {
          poll: e,
          signal: n
        } = t,
        i = e ? t.retries ?? 3 : 3,
        r = t.selectedRemote ?? this.getAvailableRemotes().preferred;
      if (!r) return {
        hasAccess: !1,
        error: "No Git remote found"
      };
      const s = !e,
        o = r.url;
      if (s && !t.skipCache) {
        const l = this._githubAccessCache.get(o);
        if (l && Date.now() - l.timestamp < atr.GITHUB_ACCESS_CACHE_TTL_MS) return l.result;
        const c = this._githubAccessInFlightRequests.get(o);
        if (c) return c;
      }
      const a = async () => {
        try {
          const l = await this.aiService.backgroundComposerClient(),
            c = await Tnl(async () => {
              const u = xi();
              return this.structuredLogService.info("background_composer", "Checking github access for repo", {
                repoUrl: r.url,
                requestId: u,
                skipCache: t.skipCache
              }), l.getGithubAccessTokenForRepos({
                mandatoryRepoUrls: [r.url],
                optionalRepoUrls: [],
                skipCache: t.skipCache
              }, {
                signal: n,
                headers: {
                  ...bh(u),
                  ...(this.backgroundComposerDataService.getBackgroundComposerEnv() === "dev" || this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? {
                    "x-background-composer-env": this.backgroundComposerDataService.getBackgroundComposerEnv()
                  } : {})
                }
              });
            }, {
              initialRetryTimeMs: 200,
              maxNumberOfRetries: i + 1,
              shouldRetry: e ? u => !u.hasAccess : void 0,
              maxDelayMs: e ? t.maxDelayMs ?? 2e3 : void 0,
              signal: n
            });
          return {
            hasAccess: c.hasAccess ?? !1,
            errorType: c.errorType,
            error: c.error,
            githubRedirectUrl: c.githubRedirectUrl
          };
        } catch (l) {
          return console.error("[hasGithubAccess] unexpected error checking GitHub access: ", l), {
            hasAccess: !1,
            error: "Failed to check GitHub/GitLab access",
            errorType: Cqe.UNSPECIFIED
          };
        }
      };
      if (s) {
        const l = a().then(c => (this._githubAccessCache.set(o, {
          result: c,
          timestamp: Date.now()
        }), c)).finally(() => {
          this._githubAccessInFlightRequests.delete(o);
        });
        return this._githubAccessInFlightRequests.set(o, l), l;
      }
      return a();
    }
    async openGithubConnectUrl(t) {
      const e = await (async () => {
        if (this.backgroundComposerDataService.getBackgroundComposerEnv() === "prod" && !this.cursorCredsService.getBackendUrl().includes("cursor.sh")) {
          const o = this.serverConfigService.cachedServerConfig;
          if (o.indexingConfig?.repo42AuthToken) return o.indexingConfig.repo42AuthToken;
        }
        return await this.cursorAuthenticationService.getAccessToken();
      })();
      if (!e) return;
      const n = this.cursorAuthenticationService.getAuthIdFromToken(e);
      if (!n) return;
      const i = t ?? this.getAvailableRemotes().preferred,
        r = this.cursorCredsService.getConnectGithubUrl({
          authId: n,
          githubRepo: i?.url,
          useBackgroundComposerEnv: !0
        }),
        s = (() => {
          const o = this.backgroundComposerDataService.getBackgroundComposerEnv();
          if (o === "dev" || o === "fullLocal") {
            const a = new URL(r);
            return a.searchParams.set("env", o), a.toString();
          }
          return r;
        })();
      this.openerService.open(s, {
        fromUserGesture: !0
      });
    }
    triggerPause(t) {
      this._onDidRequestPause.fire({
        bcId: t
      }), this.backgroundComposerEventService.fireDidRequestPause({
        bcId: t
      });
    }
    triggerFollowUpInputModelToggle() {
      this._onTriggerFollowUpInputModelToggle.fire();
    }
    optimisticFollowUpSubmitted(t) {
      this._onOptimisticFollowUpSubmitted.fire(t);
    }
    optimisticFollowUpFailed(t) {
      this._onOptimisticFollowUpFailed.fire(t);
    }
    async autoRefreshInWindowBackgroundComposer() {
      const t = this.bcIdForThisWindowIncludingLocal();
      if (t) try {
        const e = await this.getBackgroundComposerStatus(t);
        e && (this.backgroundComposerDataService.setData("inWindowBackgroundComposer", {
          status: e
        }), this.cacheInWindowBackgroundComposer().catch(r => console.warn("Error caching background composer status", r)));
        const i = await (await this.aiService.backgroundComposerClient()).getBackgroundComposerChangesHash({
          bcId: t
        });
        if (i.hash === this._lastInWindowBcHash) return;
        this._lastInWindowBcHash = i.hash, this._autoRefreshInWindowBackgroundComposerPromise = this.refreshInWindowBackgroundComposerDiffs().then(async () => {
          this._autoRefreshInWindowBackgroundComposerPromise = void 0, await this.cacheInWindowBackgroundComposer();
        });
      } catch (e) {
        const n = Dss(e);
        if (n === "expected-transient-not-found") {
          this.structuredLogService.debug("background_composer", "In-window cloud agent data is not available yet", {
            bcId: t
          });
          return;
        }
        if (n === "terminal") {
          this.structuredLogService.warn("background_composer", "Stopping in-window cloud agent refresh after terminal error", {
            bcId: t,
            error: e instanceof Error ? e.message : String(e)
          }), this._autoRefreshInWindowBackgroundComposerTimer.cancel();
          return;
        }
        this.structuredLogService.warn("background_composer", "In-window cloud agent refresh failed and will retry", {
          bcId: t,
          error: e instanceof Error ? e.message : String(e)
        });
      }
    }
    setupAutoRefreshInWindowBackgroundComposer() {
      this.nativeWorkbenchEnvironmentService.isGlass || !this.bcIdForThisWindowIncludingLocal() || this._autoRefreshInWindowBackgroundComposerTimer.cancelAndSet(() => {
        this.autoRefreshInWindowBackgroundComposer();
      }, 3e3, al());
    }
    async refreshInWindowBackgroundComposer(t) {
      const e = this.bcIdForThisWindowIncludingLocal();
      if (!e) return;
      this.updateInWindowBCLoadingStatus("loading-bg"), await this.gitContextService.waitForGitContextProvider();
      const n = xi();
      try {
        await Tyv(async () => {
          const i = await this.aiService.backgroundComposerClient(),
            [r, s] = await Promise.all([i.listDetailedBackgroundComposers({
              n: 1,
              bcId: e
            }, {
              headers: bh(n)
            }), i.getBackgroundComposerStatus({
              bcId: e
            })]);
          this.updateInWindowBCLoadingStatus("loading-diffs");
          const o = r.composers.at(0);
          if (!o) throw new Error(`No background composer found for bcId: ${e}`);
          o.baseBranch = this.getCanonicalBaseBranch(o.baseBranch), this.backgroundComposerDataService.setData("inWindowBackgroundComposer", {
            bc: o,
            status: s.status
          }), await this.cacheInWindowBackgroundComposer(), this.backgroundComposerDataService.data.inWindowBackgroundComposerUsingCache || (await this.refreshInWindowBackgroundComposerDiffs()), this.backgroundComposerDataService.data.shouldFetchBaseBranch && (this.backgroundComposerDataService.setData("shouldFetchBaseBranch", !1), (async () => {
            const l = this.getAvailableRemotes().preferred;
            if (l) {
              const c = La && l.rootUri.scheme === "file" ? l.rootUri.fsPath : l.rootUri.path;
              await this.gitContextService.gitFetch({
                cwd: c,
                branch: RJt(o.baseBranch),
                remote: l.name
              }), await this.refreshInWindowBackgroundComposerDiffs();
            }
          })().catch(a => console.warn("Error fetching base branch", a))), this.updateInWindowBCLoadingStatus("done");
        }, snl, onl);
      } catch (i) {
        this.updateInWindowBCLoadingStatus("error", i instanceof Error ? i.message : String(i));
      } finally {
        this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !1);
      }
    }