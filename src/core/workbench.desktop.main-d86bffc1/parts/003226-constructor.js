constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee, ne, oe, ce, le, ue, de, pe, fe, me, Ce, ye, ke, Re, Ne) {
      super(), this.aiService = e, this.storageService = t, this.nativeWorkbenchEnvironmentService = n, this.fileService = i, this.scmService = r, this.textFileService = s, this.nativeHostService = o, this.commandService = a, this.backgroundComposerDataService = c, this.productService = l, this.textModelService = u, this.editorService = h, this.reactiveStorageService = p, this.workspaceContextService = g, this.notificationService = f, this.cursorAuthenticationService = v, this.lifecycleService = b, this.repositoryService = y, this.workbenchLayoutService = w, this.instantiationService = E, this.progressService = x, this.gitContextService = A, this.viewsService = M, this.aiServerConfigService = D, this.remoteAgentService = L, this.composerService = O, this.composerDataService = F, this.languageService = H, this.quickInputService = B, this.openerService = G, this.contextKeyService = j, this.extensionManagementService = q, this.extensionManifestPropertiesService = z, this.extensionEnablementService = Y, this.cursorCredsService = Z, this.serverConfigService = X, this.prettyDialogService = K, this.composerChatService = Q, this.composerAgentService = te, this.inlineDiffService = ee, this.actionBadgeService = ne, this.composerContextService = oe, this.cursorIgnoreService = ce, this.terminalService = le, this.composerModesService = ue, this.modelConfigService = de, this.backgroundComposerCachedDetailsStorageService = pe, this.composerStorageService = fe, this.backgroundComposerEventService = me, this.telemService = Ce, this.experimentService = ye, this.hostService = ke, this.structuredLogService = Re, this.cloudAgentStorageService = Ne, this._isBcWindowSetup = !1, this._repoReadyCache = void 0, this._repoReadyWatchers = new We(), this._onRepoStateChanged = this._register(new be()), this.onRepoStateChanged = this._onRepoStateChanged.event, this._isRefreshingCache = !1, this._pendingCacheRefresh = !1, this._lastInvalidationTime = 0, this._refreshBackgroundComposersPromise = void 0, this._didCompleteLatestBackgroundComposerRefresh = !1, this._repositoryRemoteChangeListeners = this._register(new fo()), this._followupComposeWakeThrottle = new KFo(), this._listRefreshPoller = this._register(new on()), this._didExposeListRefreshFocusGate = !1, this._listRefreshDeferRebindForRateLimit = !1, this._onDidBcIdStatusChange = this._register(new be()), this.onDidBcIdStatusChange = this._onDidBcIdStatusChange.event, this._onDidBcIdUnreadChange = this._register(new be()), this.onDidBcIdUnreadChange = this._onDidBcIdUnreadChange.event, this._onDidRequestPause = this._register(new be()), this.onDidRequestPause = this._onDidRequestPause.event, this._onDidLoadBcWindow = this._register(new be()), this.onDidLoadBcWindow = this._onDidLoadBcWindow.event, this._onDidUnloadBcWindow = this._register(new be()), this.onDidUnloadBcWindow = this._onDidUnloadBcWindow.event, this._languageServerPreloadRefs = new Map(), this._autoRefreshInWindowBackgroundComposerTimer = this._register(new CI()), this._fetchOptimizedDiffDetailsPromises = new Map(), this._optimizedDiffDetailsResponseMemo = new Map(), this._onTriggerFollowUpInputModelToggle = this._register(new be()), this.onTriggerFollowUpInputModelToggle = this._onTriggerFollowUpInputModelToggle.event, this._onOptimisticFollowUpSubmitted = this._register(new be()), this.onOptimisticFollowUpSubmitted = this._onOptimisticFollowUpSubmitted.event, this._onOptimisticFollowUpFailed = this._register(new be()), this.onOptimisticFollowUpFailed = this._onOptimisticFollowUpFailed.event, this._bcCreationPromises = new Map(), this._loadSelectedBackgroundComposerPromises = new Map(), this._githubAccessCache = new Map(), this._githubAccessInFlightRequests = new Map(), this._cloudAgentStateListeners = this._register(new fo()), this.isPrewarmingPersonalComposers = !1, this._recentBranchFetches = new Map(), this.BRANCH_FETCH_COOLDOWN_MS = 3e4, this.isPreloadingLanguageServers = !1, this._isPingingBackgroundComposerShownForever = !1, this._backgroundComposerShownPingCancellationToken = Kmt(this._store);
      let Ke = this.cursorAuthenticationService.getCurrentAuthId();
      const qe = it => {
        const Ge = this.cursorAuthenticationService.getCurrentAuthId();
        Ge !== Ke && (this._followupComposeWakeThrottle?.forgetAll(), this._didExposeListRefreshFocusGate = !1, this._listRefreshPoller.value && this._armListRefreshPoller()), Ke = Ge;
      };
      this.cursorAuthenticationService.addLoginChangedListener(qe), this._register({
        dispose: () => this.cursorAuthenticationService.removeLoginChangedListener(qe)
      }), this.bcIdForThisWindow() || this.cleanupBackgroundAgentView(), this._isInBackgroundComposerWindow = lGe.bindTo(this.contextKeyService);
      const je = mDS.bindTo(this.contextKeyService);
      je.set(!1), (async () => {
        await this.gitContextService.waitForGitContextProvider();
        try {
          await new Promise(it => setTimeout(it, 600)), await this.refreshBackgroundComposers(!0), this._didCompleteLatestBackgroundComposerRefresh && (this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0), je.set(!0));
        } catch (it) {
          console.warn("Error waiting for background composer data", it);
        } finally {
          this.setupAutoRefreshTimer();
        }
      })(), this._register(this.lifecycleService.onWillShutdown(it => {
        try {
          this.backgroundComposerDataService.savePersistentData(), this.backgroundComposerDataService.saveWorkspacePersistentData(), this.bcIdForThisWindow() || this.cleanupWindowBcMapping(this.nativeHostService.windowId);
        } catch (Ge) {
          console.warn(`Error saving background composer data: ${Ge}`);
        }
      })), this._register(this.onDidBcIdStatusChange(({
        bcId: it,
        newStatus: Ge
      }) => {
        this._onDidBcIdStatusChanged(it, Ge);
      })), this._register(this.backgroundComposerEventService.onDidBcStatusChange(({
        bcId: it,
        newStatus: Ge
      }) => {
        this._onDidBcIdStatusChanged(it, Ge);
      })), this._register(this.backgroundComposerEventService.onDidRequestOptimizedDiffDetails(it => {
        this.handleOptimizedDiffDetailsRequest(it);
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.backgroundComposerDataService.data.backgroundComposers],
        onChange: ({
          deps: it,
          prevDeps: Ge
        }) => {
          const Xe = it[0] ?? [],
            Be = Ge?.[0] ?? [],
            dt = new Set(Xe.map(xe => xe.bcId)),
            et = new Set([...dt].filter(xe => !this._cloudAgentStateListeners.has(xe))),
            Qe = this.composerDataService.findComposerIdsByBackgroundAgentIds(et);
          for (const [xe, rt] of Qe) this.setupCloudAgentStateListener(xe, rt);
          const lt = new Set(Be.map(xe => xe.bcId));
          for (const xe of lt) dt.has(xe) || this._cloudAgentStateListeners.deleteAndDispose(xe);
        },
        runNowToo: !0
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.composerDataService.selectedComposerIds],
        onChange: async ({
          deps: it
        }) => {
          const Ge = it[0];
          if (Ge) for (const Xe of Ge) {
            const Be = this.composerDataService.allComposersData.allComposers.find(et => et.composerId === Xe),
              dt = Be?.createdFromBackgroundAgent?.bcId;
            if (dt && dt !== Hbe && Be?.createdFromBackgroundAgent?.shouldStreamMessages && !this.backgroundComposerDataService.data.backgroundComposers.find(Qe => Qe.bcId === dt)) try {
              await this.loadSelectedBackgroundComposer(dt);
            } catch (Qe) {
              this.structuredLogService.error("background_composer", "Failed to fetch BGA metadata", Qe, {
                bcId: dt,
                composerId: Xe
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
          deps: e
        }) => {
          const t = e[0];
          (t === "fullLocal" || t === "dev") && (this.cursorCredsService.getBackendUrl().includes("localhost") || this.commandService.executeCommand("debug.switchTolocalBackend"));
        }
      })), this._register(this.reactiveStorageService.onChangeEffectManuallyDisposed({
        deps: [() => this.cursorAuthenticationService.isBackgroundComposerEnabled()],
        onChange: ({
          deps: e,
          prevDeps: t
        }) => {
          const n = e[0];
          t?.[0] !== !0 && n === !0 && this.refreshBackgroundComposers(!0).catch(r => {
            console.warn("Error refreshing background composers after enablement:", r);
          });
        }
      }));
    }
    setupMainWindow() {
      this.bcIdForThisWindow() || (this._register(tYe(async () => {
        const t = Yre(ua()),
          n = await this.nativeHostService.getWindowInWindows(),
          i = CU(ua());
        for (const r of n) r.windowId !== i && this.nativeHostService.runActionInWindow({
          windowId: r.windowId,
          actionId: ois,
          args: {
            forceZoomLevel: t
          }
        });
      })), this.registerRepositoryRefreshListeners(), this.setupRepoReadinessWatchers());
    }
    registerRepositoryRefreshListeners() {
      const e = t => {
        if (this._repositoryRemoteChangeListeners.has(t.id)) return;
        const n = t.provider.onDidChangeRemotes;
        if (!n) return;
        const i = n(r => {
          this.refreshBackgroundComposers(!0).then(() => {
            this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
          }).catch(() => {});
        });
        this._repositoryRemoteChangeListeners.set(t.id, i);
      };
      for (const t of this.scmService.repositories) e(t);
      this._register(this.scmService.onDidAddRepository(() => {
        for (const t of this.scmService.repositories) e(t);
        this.refreshBackgroundComposers(!0).then(() => {
          this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
        }).catch(() => {});
      })), this._register(this.scmService.onDidRemoveRepository(() => {
        for (const t of [...this._repositoryRemoteChangeListeners.keys()]) this.scmService.getRepository(t) || this._repositoryRemoteChangeListeners.deleteAndDispose(t);
        this.refreshBackgroundComposers(!0).then(() => {
          this._didCompleteLatestBackgroundComposerRefresh && this.backgroundComposerDataService.setData("hasFetchedInitialBackgroundComposers", !0);
        }).catch(() => {});
      }));
    }
    async openVM(e) {
      await this.progressService.withProgress({
        location: 15,
        title: "Opening background composer in external window..."
      }, async () => {
        await this.showWindowForBcId({
          bcId: e,
          forceDisableWindowInWindow: !0
        });
      });
    }
    wakePodForFollowupComposition(e) {
      this._followupComposeWakeThrottle.send({
        bcId: e,
        wake: async t => await (await this.aiService.backgroundComposerClient()).wakeBackgroundComposer(t),
        onError: t => {
          this.structuredLogService.warn("background_composer", "Failed to wake pod for follow-up composition", {
            bcId: e,
            error: t instanceof Error ? t : void 0
          });
        }
      });
    }
    async maybeShowBackgroundComposerDisclaimer() {
      if (this.aiServerConfigService.cachedServerConfig.backgroundComposerConfig?.showBackgroundAgentDisclaimer !== !1) {
        if (await this.cursorAuthenticationService.awaitInitialPrivacyModeFetch(), this.cursorAuthenticationService.granularPrivacyModeRawEnum() === bl.NO_STORAGE) {
          if (this.cursorAuthenticationService.reactiveMembershipType() === Ji.ENTERPRISE) throw (await this.prettyDialogService.openDialog({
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
          const t = await this.prettyDialogService.openDialog({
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
          throw t === "read-docs" ? this.openerService.open("https://cursor.com/docs/cloud-agents") : t === "go-to-settings" && this.commandService.executeCommand(cR, "general"), new Error("Background agent not available in privacy mode with no storage");
        }
        this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.hasAcceptedBackgroundComposerDisclaimer2 || this.reactiveStorageService.setApplicationUserPersistentStorage("backgroundComposerState", "hasAcceptedBackgroundComposerDisclaimer2", !0);
      }
    }
    archiveBackgroundComposer(e) {
      const t = this._bcCreationPromises.get(e);
      if (t) {
        t.finally(() => {
          this._performArchiveBackgroundComposer(e);
        });
        return;
      }
      this._performArchiveBackgroundComposer(e);
    }
    async deleteLocalCloudAgentData({
      bcId: e,
      composerId: t
    }) {
      await Promise.all([this.cloudAgentStorageService.deleteCloudAgentMetadata({
        bcId: e,
        composerId: t
      }), this.backgroundComposerCachedDetailsStorageService.deleteCachedDetails(e)]);
    }
    _performArchiveBackgroundComposer(e) {
      this.backgroundComposerDataService.setData("backgroundComposers", n => n.bcId === e, "isArchived", !0);
      const t = this.backgroundComposerDataService.workspacePersistentData.cachedInWindowBackgroundComposer;
      t && t.bcId === e && (this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", void 0), this.backgroundComposerDataService.saveWorkspacePersistentData()), this.backgroundComposerCachedDetailsStorageService.deleteCachedDetails(e), this.aiService.backgroundComposerClient().then(n => {
        n.archiveBackgroundComposer({
          bcId: e
        }).catch(i => {
          console.error("Failed to archive background composer:", i);
        });
      }), this.nativeHostService.getWindows({
        includeAuxiliaryWindows: !1
      }).then(n => {
        const i = n.find(r => r.remoteAuthority && yR(r.remoteAuthority) === e);
        if (i) return this.nativeHostService.closeWindowNoFallback({
          targetWindowId: i.id
        });
      }).catch(n => {
        console.warn(`Error closing window for archived Cloud Agent ${e}:`, n);
      });
    }
    unarchiveBackgroundComposer(e) {
      this.backgroundComposerDataService.setData("backgroundComposers", t => t.bcId === e, "isArchived", !1), this.aiService.backgroundComposerClient().then(t => {
        t.archiveBackgroundComposer({
          bcId: e,
          unarchive: !0
        }).catch(n => {
          console.error("Failed to unarchive background composer:", n);
        });
      });
    }
    async renameBackgroundComposer(e, t) {
      const n = this.backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === e),
        i = n?.name,
        r = n !== void 0;
      if (!t) return !1;
      if (t === i) return !0;
      this.backgroundComposerDataService.setData("backgroundComposers", o => o.bcId === e, "name", t);
      const s = this.composerDataService.scanAllComposersForBackgroundAgentId(e);
      s && (await this.composerService.renameComposer(s, t));
      try {
        return await (await this.aiService.backgroundComposerClient()).renameBackgroundComposer({
          bcId: e,
          newName: t
        }), await this.composerDataService.saveComposers(), !0;
      } catch (o) {
        return console.error("Failed to rename background composer:", o), this.notificationService.error("Failed to rename agent"), r && (this.backgroundComposerDataService.setData("backgroundComposers", a => a.bcId === e, "name", i), s && i && (await this.composerService.renameComposer(s, i))), !1;
      }
    }
    async joinProject({
      bcId: e,
      firstMessage: t,
      kickoff: n
    }) {
      return (await this.aiService.backgroundComposerClient()).joinProject({
        bcId: e,
        firstMessage: t,
        kickoff: n
      });
    }
    async listProjectSessions(e, t) {
      return (await this.aiService.backgroundComposerClient()).listProjectSessions({
        bcId: e
      }, {
        signal: t?.signal
      });
    }
    async inviteToProject({
      bcId: e,
      userId: t
    }) {
      return (await this.aiService.backgroundComposerClient()).inviteToProject({
        bcId: e,
        userId: t
      });
    }
    async removeFromProject({
      bcId: e,
      userId: t
    }) {
      return (await this.aiService.backgroundComposerClient()).removeFromProject({
        bcId: e,
        userId: t
      });
    }
    getForegroundComposerIdForBc(e) {
      return yr(() => this.composerDataService.allComposersData.allComposers).find(n => n.createdFromBackgroundAgent?.bcId === e)?.composerId;
    }
    async isCurrentWindowInWindowVisible() {
      const t = (await this.nativeHostService.getWindowInWindows()).find(n => n.remoteAuthority === this.nativeWorkbenchEnvironmentService.remoteAuthority);
      if (!t) throw new Error("Current window not found in window in window");
      return t.isVisible;
    }
    setupBcWindow() {
      const e = this.bcIdForThisWindow();
      e && (this._isInBackgroundComposerWindow.set(!0), !this._isBcWindowSetup && (this._isBcWindowSetup = !0, ua()?.document.body.classList.add("bc-window"), this.maybeSetQueryOnlyIndex().catch(t => {
        console.warn(`Error setting query only index: ${t}`);
      }), kGm || this.restoreCachedBcWindowData(e), setTimeout(async () => {
        this.refreshInWindowBackgroundComposer(!0).then(async () => {
          this.backgroundComposerDataService.getDisplayPreference(e) === "machine" && setTimeout(() => {
            this.backgroundComposerDataService.focusBackgroundComposerFollowUp();
          }, 500);
        }).catch(t => {
          console.warn(`Error refreshing in-window background composer: ${t}`);
        });
      }, 1), this._register(tYe(() => {
        const t = ua();
        if (!t) return;
        const n = aee(t);
        t.document.body.style.setProperty("--bc-zoom-factor", n.toString());
      })), this.setupAutoRefreshInWindowBackgroundComposer(), setTimeout(() => {
        this.workbenchLayoutService.isVisible("workbench.parts.auxiliarybar") || this.workbenchLayoutService.setPartHidden(!1, "workbench.parts.auxiliarybar");
      }, 100)));
    }
    updateInWindowBCLoadingStatus(e, t) {
      this.backgroundComposerDataService.data.inWindowBackgroundComposerUsingCache || this.backgroundComposerDataService.setData("inWindowBackgroundComposerLoadingStatus", e), this.backgroundComposerDataService.setData("inWindowBackgroundComposerError", t);
    }
    async cacheInWindowBackgroundComposer() {
      const e = this.bcIdForThisWindow();
      if (!e || kGm) return;
      const t = this.backgroundComposerDataService.data.inWindowBackgroundComposer;
      if (!e || !t) return;
      const {
          bc: n,
          detailedDiff: i,
          renderedDetailedDiffs: r,
          ...s
        } = t,
        o = {
          ...s,
          lastChangesHash: this._lastInWindowBcHash
        };
      this.backgroundComposerCachedDetailsStorageService.storeCachedDetails(e, {
        bc: n,
        detailedDiff: i,
        diffChangesHash: this._lastInWindowBcHash
      }), this.backgroundComposerDataService.setWorkspacePersistentData("cachedInWindowBackgroundComposer", {
        bcId: e,
        data: o,
        timestamp: Date.now()
      }), this.backgroundComposerDataService.saveWorkspacePersistentData();
    }
    setupRepoReadinessWatchers() {
      if (this._repoReadyWatchers.clear(), this._register(this._repoReadyWatchers), !this.workspaceContextService.getWorkspace().folders[0]?.uri) return;
      const t = ua();
      let n;
      this._repoReadyWatchers.add(this.gitContextService.onDidRunGitStatus(() => {
        n && t.clearTimeout(n), n = t.setTimeout(() => {
          this.invalidateRepoReadinessCache(), n = void 0;
        }, 500);
      }));
      const r = t.setInterval(() => {
        this.invalidateRepoReadinessCache();
      }, 3e5);
      this._repoReadyWatchers.add({
        dispose: () => {
          t.clearInterval(r), n && t.clearTimeout(n);
        }
      });
      const s = new WeakRef(this),
        o = () => {
          const a = s.deref();
          a && a.refreshRepoReadyCacheIfNeeded().catch(c => {
            console.error("Error refreshing repo readiness status:", c);
          });
        };
      this._repoReadyWatchers.add(this.onRepoStateChanged(o)), this.refreshRepoReadyCacheIfNeeded().catch(a => {
        console.error("Error during initial repo readiness cache refresh:", a);
      });
    }
    async getBackgroundComposerStatusRaw(e) {
      return await (await this.aiService.backgroundComposerClient()).getBackgroundComposerStatus({
        bcId: e
      }, {
        timeoutMs: 5e3
      });
    }
    async getBackgroundComposerStatus(e) {
      return (await this.getBackgroundComposerStatusRaw(e))?.status ?? yo.UNSPECIFIED;
    }
    invalidateRepoReadinessCache() {
      const e = Date.now();
      e - this._lastInvalidationTime < 1e3 || (this._lastInvalidationTime = e, this._repoReadyCache !== void 0 && (this._repoReadyCache = void 0, this._onRepoStateChanged.fire()));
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
    getAvailableRemotes(e) {
      return Wha(this.scmService, this.workspaceContextService, e);
    }
    async waitForSCMRepositories() {
      for (const e of this.scmService.repositories) return !0;
      return new Promise(e => {
        const t = setTimeout(() => {
            n.dispose(), e(!1);
          }, 1e4),
          n = this.scmService.onDidAddRepository(() => {
            clearTimeout(t), n.dispose(), e(!0);
          });
      });
    }
    async isRepoReadyForBackgroundComposer(e) {
      const t = e?.selectedRemote;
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
          const s = i.scheme === "file" && Ho ? i.fsPath : i.path,
            o = await this.gitContextService.getGitRoot(s);
          if (!o) return this._repoReadyCache = "git-not-initialized", this._repoReadyCache;
          const a = Ae.file(o);
          if (a.fsPath !== i.fsPath) return this._repoReadyCache = "workspace-not-git-root", this._repoReadyCache;
          if (n.length > 1) {
            const c = a;
            for (let l = 1; l < n.length; l++) {
              const u = n[l],
                h = u.uri.scheme === "file" && Ho ? u.uri.fsPath : u.uri.path,
                p = await this.gitContextService.getGitRoot(h);
              if (!p) return this._repoReadyCache = {
                status: "error",
                message: "Cloud agents require all workspace folders to be inside a Git repository."
              }, this._repoReadyCache;
              const g = Ae.file(p);
              if (!Sl.isEqual(c, g)) return this._repoReadyCache = {
                status: "error",
                message: "Cloud agents require a single-root workspace. All folders must belong to the same Git repository."
              }, this._repoReadyCache;
            }
          }
        } catch (s) {
          return console.error("Error getting git root", s), this._repoReadyCache = "git-not-initialized", this._repoReadyCache;
        }
        return t ?? this.getAvailableRemotes().preferred ? (this._repoReadyCache = !0, this._repoReadyCache) : (this._repoReadyCache = "git-no-remote", this._repoReadyCache);
      } catch (r) {
        console.error("Error checking if repo is ready for background composer:", r);
        const s = r instanceof Error ? r.message : String(r);
        return s.toLowerCase().includes("no full commit provider registered") ? (this._repoReadyCache = "git-not-initialized", this._repoReadyCache) : (this._repoReadyCache = {
          status: "error",
          message: s
        }, this._repoReadyCache);
      }
    }
    async hasGithubAccess(e) {
      const {
          poll: t,
          signal: n
        } = e,
        i = t ? e.retries ?? 3 : 3,
        r = e.selectedRemote ?? this.getAvailableRemotes().preferred;
      if (!r) return {
        hasAccess: !1,
        error: "No Git remote found"
      };
      const s = !t,
        o = r.url;
      if (s && !e.skipCache) {
        const c = this._githubAccessCache.get(o);
        if (c && Date.now() - c.timestamp < Bti.GITHUB_ACCESS_CACHE_TTL_MS) return c.result;
        const l = this._githubAccessInFlightRequests.get(o);
        if (l) return l;
      }
      const a = async () => {
        try {
          const c = await this.aiService.backgroundComposerClient(),
            l = await Oyo(async () => {
              const u = zn();
              return this.structuredLogService.info("background_composer", "Checking github access for repo", {
                repoUrl: r.url,
                requestId: u,
                skipCache: e.skipCache
              }), c.getGithubAccessTokenForRepos({
                mandatoryRepoUrls: [r.url],
                optionalRepoUrls: [],
                skipCache: e.skipCache
              }, {
                signal: n,
                headers: {
                  ...od(u),
                  ...(this.backgroundComposerDataService.getBackgroundComposerEnv() === "dev" || this.backgroundComposerDataService.getBackgroundComposerEnv() === "fullLocal" ? {
                    "x-background-composer-env": this.backgroundComposerDataService.getBackgroundComposerEnv()
                  } : {})
                }
              });
            }, {
              initialRetryTimeMs: 200,
              maxNumberOfRetries: i + 1,
              shouldRetry: t ? u => !u.hasAccess : void 0,
              maxDelayMs: t ? e.maxDelayMs ?? 2e3 : void 0,
              signal: n
            });
          return {
            hasAccess: l.hasAccess ?? !1,
            errorType: l.errorType,
            error: l.error,
            githubRedirectUrl: l.githubRedirectUrl
          };
        } catch (c) {
          return console.error("[hasGithubAccess] unexpected error checking GitHub access: ", c), {
            hasAccess: !1,
            error: "Failed to check GitHub/GitLab access",
            errorType: Ftt.UNSPECIFIED
          };
        }
      };
      if (s) {
        const c = a().then(l => (this._githubAccessCache.set(o, {
          result: l,
          timestamp: Date.now()
        }), l)).finally(() => {
          this._githubAccessInFlightRequests.delete(o);
        });
        return this._githubAccessInFlightRequests.set(o, c), c;
      }
      return a();
    }
    async openGithubConnectUrl(e) {
      const t = await (async () => {
        if (this.backgroundComposerDataService.getBackgroundComposerEnv() === "prod" && !this.cursorCredsService.getBackendUrl().includes("cursor.sh")) {
          const o = this.serverConfigService.cachedServerConfig;
          if (o.indexingConfig?.repo42AuthToken) return o.indexingConfig.repo42AuthToken;
        }
        return await this.cursorAuthenticationService.getAccessToken();
      })();
      if (!t) return;
      const n = this.cursorAuthenticationService.getAuthIdFromToken(t);
      if (!n) return;
      const i = e ?? this.getAvailableRemotes().preferred,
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
    triggerPause(e) {
      this._onDidRequestPause.fire({
        bcId: e
      }), this.backgroundComposerEventService.fireDidRequestPause({
        bcId: e
      });
    }
    triggerFollowUpInputModelToggle() {
      this._onTriggerFollowUpInputModelToggle.fire();
    }
    optimisticFollowUpSubmitted(e) {
      this._onOptimisticFollowUpSubmitted.fire(e);
    }
    optimisticFollowUpFailed(e) {
      this._onOptimisticFollowUpFailed.fire(e);
    }
    async autoRefreshInWindowBackgroundComposer() {
      const e = this.bcIdForThisWindowIncludingLocal();
      if (e) try {
        const t = await this.getBackgroundComposerStatus(e);
        t && (this.backgroundComposerDataService.setData("inWindowBackgroundComposer", {
          status: t
        }), this.cacheInWindowBackgroundComposer().catch(r => console.warn("Error caching background composer status", r)));
        const i = await (await this.aiService.backgroundComposerClient()).getBackgroundComposerChangesHash({
          bcId: e
        });
        if (i.hash === this._lastInWindowBcHash) return;
        this._lastInWindowBcHash = i.hash, this._autoRefreshInWindowBackgroundComposerPromise = this.refreshInWindowBackgroundComposerDiffs().then(async () => {
          this._autoRefreshInWindowBackgroundComposerPromise = void 0, await this.cacheInWindowBackgroundComposer();
        });
      } catch (t) {
        const n = wQi(t);
        if (n === "expected-transient-not-found") {
          this.structuredLogService.debug("background_composer", "In-window cloud agent data is not available yet", {
            bcId: e
          });
          return;
        }
        if (n === "terminal") {
          this.structuredLogService.warn("background_composer", "Stopping in-window cloud agent refresh after terminal error", {
            bcId: e,
            error: t instanceof Error ? t.message : String(t)
          }), this._autoRefreshInWindowBackgroundComposerTimer.cancel();
          return;
        }
        this.structuredLogService.warn("background_composer", "In-window cloud agent refresh failed and will retry", {
          bcId: e,
          error: t instanceof Error ? t.message : String(t)
        });
      }
    }
    setupAutoRefreshInWindowBackgroundComposer() {
      this.nativeWorkbenchEnvironmentService.isGlass || !this.bcIdForThisWindowIncludingLocal() || this._autoRefreshInWindowBackgroundComposerTimer.cancelAndSet(() => {
        this.autoRefreshInWindowBackgroundComposer();
      }, 3e3, ua());
    }
    async refreshInWindowBackgroundComposer(e) {
      const t = this.bcIdForThisWindowIncludingLocal();
      if (!t) return;
      this.updateInWindowBCLoadingStatus("loading-bg"), await this.gitContextService.waitForGitContextProvider();
      const n = zn();
      try {
        await Vpm(async () => {
          const i = await this.aiService.backgroundComposerClient(),
            [r, s] = await Promise.all([i.listDetailedBackgroundComposers({
              n: 1,
              bcId: t
            }, {
              headers: od(n)
            }), i.getBackgroundComposerStatus({
              bcId: t
            })]);
          this.updateInWindowBCLoadingStatus("loading-diffs");
          const o = r.composers.at(0);
          if (!o) throw new Error(`No background composer found for bcId: ${t}`);
          o.baseBranch = this.getCanonicalBaseBranch(o.baseBranch), this.backgroundComposerDataService.setData("inWindowBackgroundComposer", {
            bc: o,
            status: s.status
          }), await this.cacheInWindowBackgroundComposer(), this.backgroundComposerDataService.data.inWindowBackgroundComposerUsingCache || (await this.refreshInWindowBackgroundComposerDiffs()), this.backgroundComposerDataService.data.shouldFetchBaseBranch && (this.backgroundComposerDataService.setData("shouldFetchBaseBranch", !1), (async () => {
            const c = this.getAvailableRemotes().preferred;
            if (c) {
              const l = Ho && c.rootUri.scheme === "file" ? c.rootUri.fsPath : c.rootUri.path;
              await this.gitContextService.gitFetch({
                cwd: l,
                branch: zAt(o.baseBranch),
                remote: c.name
              }), await this.refreshInWindowBackgroundComposerDiffs();
            }
          })().catch(a => console.warn("Error fetching base branch", a))), this.updateInWindowBCLoadingStatus("done");
        }, byo, yyo);
      } catch (i) {
        this.updateInWindowBCLoadingStatus("error", i instanceof Error ? i.message : String(i));
      } finally {
        this.backgroundComposerDataService.setData("inWindowBackgroundComposerUsingCache", !1);
      }
    }