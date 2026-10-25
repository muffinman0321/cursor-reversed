async _completeSideChatCreationInBackground(e) {
          const {
              parentAgentId: t,
              sideChatId: n,
              creationId: i,
              name: r,
              optimisticAgent: s,
              creationState: o,
              abortSignal: a,
              onBackgroundCreationSettled: c
            } = e,
            l = g => {
              const f = o.retrySettleCallbacks;
              delete o.retrySettleCallbacks, this._notifySideChatCreationSettled(n, c, g);
              for (const v of f ?? []) this._notifySideChatCreationSettled(n, v, g);
            },
            u = zn();
          let h;
          try {
            const f = (await this.aiService.backgroundComposerSyncClient.startSideChatBackgroundComposer(new jqi({
              parentBcId: t,
              ...(r ? {
                name: r
              } : {}),
              creationId: i,
              creationSource: Rc.GLASS
            }), {
              headers: od(u),
              signal: a
            })).composer;
            if (!f?.bcId) throw new Error("Side-chat creation returned no composer");
            if (f.bcId !== n) throw new Error(`Side-chat creation returned unexpected id ${f.bcId} (expected ${n})`);
            h = f;
          } catch (g) {
            if (!this._isCurrentSideChatCreation(n, o)) {
              a.aborted && l({
                kind: "cancelled"
              });
              return;
            }
            const f = a.aborted;
            if (this._removeAgentsFromRepository([n]), f) {
              l({
                kind: "cancelled"
              });
              return;
            }
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Optimistic side-chat creation failed", g instanceof Error ? g : void 0, {
              bcId: n,
              parentBcId: t,
              requestId: u
            }), l({
              kind: "failed",
              error: g
            });
            return;
          }
          if (!this._isCurrentSideChatCreation(n, o)) {
            a.aborted && l({
              kind: "cancelled"
            });
            return;
          }
          this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(h, s)), this._markPendingCreationComplete(n), l({
            kind: "succeeded"
          });
          try {
            await this._hydrateCurrentSideChatGeneration(n);
          } catch (g) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Side-chat creation succeeded but client hydration failed", {
              agentId: n,
              requestId: u,
              error: g instanceof Error ? g : void 0
            });
          }
          const p = this._perAgentState(n)?.loadedAgent;
          if (!(!p || p.isDisposed)) try {
            await this._flushPendingCreationQueueIfNeeded(n);
          } catch (g) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after side-chat creation", {
              agentId: n,
              requestId: u,
              error: g instanceof Error ? g : void 0
            });
          }
        }
        _notifySideChatCreationSettled(e, t, n) {
          try {
            t?.(n);
          } catch (i) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: side-chat creation callback failed", {
              agentId: e,
              outcome: n.kind,
              error: i instanceof Error ? i : void 0
            });
          }
        }
        async _hydrateCurrentSideChatGeneration(e) {
          for (;;) {
            const t = this._perAgentState(e)?.loadedAgent;
            if (!t || t.isDisposed) return;
            const n = await this._loadIntoExistingHandle(e, t.composerDataHandle, {
              isCurrent: () => !t.isDisposed && this._perAgentState(e)?.loadedAgent === t
            });
            if (n) {
              n.dispose();
              return;
            }
          }
        }
        _isCurrentSideChatCreation(e, t) {
          return this._perAgentState(e)?.pendingCreationQueueState === t;
        }
        async _createSideChatAwaited(e, t, n, i, r) {
          const s = zn(),
            a = (await this.aiService.backgroundComposerSyncClient.startSideChatBackgroundComposer(new jqi({
              parentBcId: e,
              ...(i ? {
                name: i
              } : {}),
              creationId: t,
              creationSource: Rc.GLASS
            }), {
              headers: od(s)
            })).composer;
          if (!a?.bcId) throw new Error("Side-chat creation returned no composer");
          if (a.bcId !== n) throw new Error(`Side-chat creation returned unexpected id ${a.bcId} (expected ${n})`);
          this._findKnownCloudAgent(a.bcId) || this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(a, void 0));
          const c = await this.loadAgent(a.bcId),
            l = r?.initialPrompt?.text ?? "";
          if (l.trim().length > 0) {
            const u = this._perAgentState(a.bcId)?.loadedAgent?.composerDataHandle;
            u?.setData("text", l), r?.initialPrompt?.richText !== void 0 && u?.setData("richText", r.initialPrompt.richText);
          }
          return c;
        }
        async reparentAgentIntoProject(e, t, n, i) {
          if (e === t) throw new Error("Cannot reparent an agent under itself");
          const r = this.getAgentHeader(e);
          if (r?.isProject?.value === !0) throw new Error("Project agents cannot be reparented as threads");
          if (r?.subagentParentId?.trim()) throw new Error("Only top-level agents can be dragged into a Project");
          if (!Im(t)) throw new Error("Agents can only be moved into a cloud Project");
          const s = this.getAgentHeader(t);
          s && HKh(s), await this._attachCloudAgentToProject({
            agentId: e,
            projectAgentId: t,
            signal: n,
            afterProjectCreated: i?.afterProjectCreated
          });
        }
        async _attachCloudAgentToProject(e) {
          const {
            agentId: t,
            projectAgentId: n,
            signal: i,
            afterProjectCreated: r
          } = e;
          this._projectWorkerMembership.recordAdd(n, t), r !== void 0 && this._stampListedCloudAgentManager({
            agentId: t,
            managerAgentId: n
          });
          try {
            await r, await this.aiService.backgroundComposerSyncClient.setWorkerManager({
              workerBcId: t,
              managerBcId: n,
              spawnKind: DLe.ADOPTED
            }, {
              signal: i
            });
          } catch (s) {
            throw this._projectWorkerMembership.settleAdd(n, t, "failed", "adopt"), r !== void 0 && this._clearListedCloudAgentManager({
              agentId: t,
              managerBcId: n
            }), s;
          }
          this._projectWorkerMembership.settleAdd(n, t, "succeeded", "adopt"), this._stampListedCloudAgentManager({
            agentId: t,
            managerAgentId: n
          });
        }
        async _attachMigratedAgentToCloudProject(e) {
          const {
            agentId: t,
            cloudProjectAgentId: n
          } = e;
          try {
            await this._attachCloudAgentToProject({
              agentId: t,
              projectAgentId: n,
              signal: e.signal
            });
          } catch (i) {
            if (this._clearListedCloudAgentManager({
              agentId: t,
              managerBcId: n
            }), e.signal.aborted) return;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: migrated agent was not attached to its cloud Project", {
              agentId: t,
              cloudProjectAgentId: n,
              error: i instanceof Error ? i : void 0
            }), e.onFailed({
              agentId: t,
              cloudProjectAgentId: n,
              error: i
            });
          }
        }
        _stampListedCloudAgentManager(e) {
          const t = this._findKnownCloudAgent(e.agentId);
          t && (t.managerAgentId = e.managerAgentId, t.subagentParentId = e.managerAgentId);
          const n = this._getMutableAgentHeader(e.agentId);
          if (!n) return;
          const i = n.subagentParentId !== e.managerAgentId;
          n.subagentParentId = e.managerAgentId, n.isProject.set(!1), this._agentHeaders.value.includes(n) && this._agentHeaders.set([...this._agentHeaders.value]), i && this._onDidChangeCloudSubagentHeaderLineage.fire(e.agentId);
        }
        async unparentProjectWorker(e, t, n) {
          const i = this._projectWorkerMembership;
          i.recordRemove(t, e);
          try {
            await this.aiService.backgroundComposerSyncClient.clearWorkerManager(new xdo({
              workerBcId: e
            }), {
              signal: n
            });
          } catch (r) {
            throw i.settleRemove(t, e, "failed"), r;
          }
          i.settleRemove(t, e, "succeeded"), this._clearListedCloudAgentManager({
            agentId: e,
            managerBcId: t
          });
        }
        _clearListedCloudAgentManager(e) {
          const t = this._findKnownCloudAgent(e.agentId);
          t && t.managerAgentId?.trim() === e.managerBcId && (t.managerAgentId = void 0, t.subagentParentId = t.cloudSubagentParent?.parentAgentId?.trim() || t.sideChatInfo?.parentBcId || void 0);
          const n = this._getMutableAgentHeader(e.agentId);
          if (!n || n.subagentParentId?.trim() !== e.managerBcId) return;
          const i = n.subagentParentId !== t?.subagentParentId;
          n.subagentParentId = t?.subagentParentId, this._agentHeaders.value.includes(n) && this._agentHeaders.set([...this._agentHeaders.value]), i && this._onDidChangeCloudSubagentHeaderLineage.fire(e.agentId);
        }
        async discardSubagentIfEmpty(e) {
          const t = this.getAgentHeader(e);
          if (t?.subagentTypeName !== gN || t.isArchived.value) return !1;
          const i = this._perAgentState(e)?.loadedAgent?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(e) ?? (await this._handleManager.getHandle(e));
          if (i === void 0 || Y1t(i.data).length > 0) return !1;
          const r = this.getAgentHeader(e);
          return r?.subagentTypeName !== gN || r.isArchived.value ? !1 : (await this.archiveAgent(e, {
            suppressFailureNotification: !0
          }), !0);
        }
        async _createExportSnapshot(e) {
          const n = this._backend.activeStreams.get(e)?.conversationState.value ?? (await this._cloudAgentCacheService?.loadState(e).catch(() => {}))?.state;
          if (!n) throw new Error(`Cannot export cloud agent ${e}: no conversation state available`);
          const i = await this._createCachedBlobStoreMigrationView(e),
            r = this._perAgentState(e)?.loadedAgent?.composerDataHandle.data.name;
          return {
            conversationState: n,
            blobStore: i,
            name: LQi(r || this.getAgentHeader(e)?.name.value)
          };
        }
        async exportAgent(e) {
          const t = await this._createExportSnapshot(e);
          return zS_(t.conversationState, t.blobStore, t.name);
        }
        async writeAgentExport(e, t, n) {
          const i = await this._createExportSnapshot(e);
          return await $1h({
            conversationState: i.conversationState,
            blobStore: i.blobStore,
            name: i.name,
            fileUri: t,
            fileService: n
          }), {};
        }
        async importAgent() {
          throw new Error("Cloud agents cannot be imported via cloud repository");
        }
        async loadAgentEnvironment(e) {
          const t = this._resolveCloudEnvironmentRepoUrls(e);
          return this._createCloudAgentEnvironment(t);
        }
        _syncLoadedAgentSlashDiscoveryGitRef(e, t) {
          const n = e?.agentEnvironment;
          n instanceof Yzt && n.updateSlashDiscoveryGitRef(t);
        }
        _createCloudAgentEnvironment(e, t = {}) {
          const n = t.launchContext ?? {},
            i = new Yzt([...e], t.workspaceFactory?.noRepo === !0 ? void 0 : t.workspaceFactory, {
              workspacesService: this.workspacesService,
              workspaceMetadataService: this.workspaceMetadataService,
              workspaceCollectionService: this.workspaceCollectionService,
              cursorAuthenticationService: this.cursorAuthenticationService,
              productService: this.productService,
              backgroundComposerClient: this.aiService.backgroundComposerSyncClient,
              workspaceFileSearchCache: this.cloudWorkspaceFileSearch,
              storageService: this.storageService,
              cacheStorageService: this.cacheStorageService,
              experimentService: this.experimentService,
              cursorIgnoreService: this.cursorIgnoreService,
              mcpWellKnownDetectionService: this.mcpWellKnownDetectionService,
              structuredLogService: this.structuredLogService,
              cloudMcpOAuthLoopbackService: this.cloudMcpOAuthLoopbackService,
              getAgentHeaders: () => this._agentHeaders.value,
              getCloudSubagentHeaders: () => this._getCloudSubagentHeaders(),
              cursorCommandsService: this.cursorCommandsService,
              getHostUserHomeUri: () => this.pathService.userHome({
                preferLocal: !0
              }),
              fileExists: s => this.fileService.exists(s),
              cloudCatalog: this.cloudCatalogService
            }, n),
            r = n.agentId?.trim();
          return r && i.hydrateVmProvisionedSkills(r), i;
        }
        async _createCachedBlobStoreMigrationView(e) {
          const t = new Set();
          try {
            const r = await this._cloudAgentCacheService.listBlobs(e);
            for (const s of r) t.add(k4(s));
          } catch {}
          const n = new l7e(64),
            i = vit({
              getBlobFromCache: r => this._cloudAgentCacheService.getBlob(e, r),
              getBlobFromRemote: r => n.withSemaphore(async () => (await (await this.aiService.backgroundComposerClient()).getBlobForAgentKV(new LLe({
                bcId: e,
                blobId: r
              }), {
                headers: git(!0)
              })).blobData),
              setBlobInCache: (r, s) => {
                this._cloudAgentCacheService.setBlob(e, r, s);
              },
              onBlobResolved: r => {
                t.add(k4(r));
              }
            });
          return {
            getBlob: (r, s) => i.getBlob(s),
            hasBlobCached: r => t.has(k4(r))
          };
        }
        _createArtifactsStoreForMigration(e) {
          return new tjh(e, this.artifactCacheService);
        }
        _resolveCloudEnvironmentRepoUrls(e) {
          if (e.type === "new") {
            const r = gB(e.environment.repoUrls ?? []);
            if (r.length > 0) return r;
            const s = gB(e.environment.logicalEnvironmentRepoConfig?.repos.map(a => a.repoUrl) ?? []);
            if (s.length > 0) return s;
            const o = a0(e.environment.id);
            return o ? [o] : [];
          }
          const t = Y0_(e);
          if (!t) return [];
          const n = aG(t);
          if (!n) return [];
          const i = this._cloudAgents.find(r => r.bcId === n);
          return gB(i?.repoUrls ?? (i?.repoUrl ? [i.repoUrl] : []));
        }
        _createHeaderBlobStore(e) {
          const t = vit({
            getBlobFromCache: n => this._cloudAgentCacheService.getBlob(e, n),
            getBlobFromRemote: async n => (await (await this.aiService.backgroundComposerClient()).getBlobForAgentKV(new LLe({
              bcId: e,
              blobId: n
            }), {
              headers: od(zn())
            })).blobData,
            setBlobInCache: (n, i) => {
              this._cloudAgentCacheService.setBlob(e, n, i);
            }
          });
          return {
            getBlob: async (n, i) => t.getBlob(i)
          };
        }
        _getMutableAgentHeader(e) {
          const t = this._perAgentState?.(e)?.loadedAgent;
          return this._agentHeaders?.value.find(n => n.id === e) ?? (t && !t.isDisposed ? t.header : void 0) ?? this._loadableSubagentHeaders?.get(e);
        }
        _setHeaderConversationState(e, t) {
          const n = this._getMutableAgentHeader(e);
          n && n.conversationState.set(t);
        }
        _applyActiveBranchTrackingFromState(e) {
          const {
            agentId: t,
            handle: n,
            source: i
          } = e;
          try {
            const r = this._findKnownCloudAgent(t),
              s = r?.workspaceRootPath || XU,
              o = zR_({
                activeBranchName: e.activeBranchName,
                source: i,
                workspaceRootPath: s,
                repoUrls: gB(r?.repoUrls ?? (r?.repoUrl ? [r.repoUrl] : [])),
                lastLiveChange: this._perAgentState(t)?.lastLiveActiveBranchChange,
                trackedGitRepos: n.data.trackedGitRepos
              });
            if (o.liveChangeToRecord !== void 0 && (this._ensurePerAgent(t).lastLiveActiveBranchChange = o.liveChangeToRecord), !o.apply) return;
            n.setData("trackedGitRepos", Ytt(s, o.branchName, Date.now(), n.data.trackedGitRepos)), this.metricsService.increment({
              stat: "cloud_agent.branch_identity.refreshed",
              tags: {
                trigger: i.kind,
                kind: o.previousBranchName === void 0 ? "seeded" : "switched"
              }
            }), this._syncHeaderTrackedGitReposFromComposerData(t, n.data);
          } catch (r) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to apply active branch tracking from state", {
              agentId: t,
              trigger: i.kind,
              error: r instanceof Error ? r.message : String(r)
            });
          }
        }
        _syncHeaderTrackedGitReposFromComposerData(e, t, n) {
          const i = this._findKnownCloudAgent(e);
          if (!i) return;
          const r = n ?? this._getMutableAgentHeader(e);
          if (!r) return;
          const s = JOh(t, this._perAgentState(e)?.loadedAgent?.backgroundComposerData?.branchName ?? i.branchName),
            o = gB(i.repoUrls ?? (i.repoUrl ? [i.repoUrl] : []));
          this._syncCloudTrackedGitRepos(r, UFh({
            workspaceRootPath: i.workspaceRootPath,
            normalizedRepoUrls: o,
            activeBranchName: s,
            branchesByRepo: i.branchesByRepo,
            activeBranchLastInteractionAt: i.updatedAt ?? i.createdAt ?? 0
          }));
        }
        async _hydrateHeaderConversationStateFromCacheIfChanged(e) {
          const t = this._lastHydratedHeaderStateOffsetKeys.get(e);
          t !== void 0 && this._getMutableAgentHeader(e)?.conversationState.value !== void 0 && (await this._cloudAgentCacheService.getPersistedOffsetKey(e).catch(() => {})) === t || (await this._hydrateHeaderConversationStateFromCache(e));
        }
        async _hydrateHeaderConversationStateFromCache(e) {
          const t = await this._cloudAgentCacheService.loadState(e).catch(() => {});
          t === void 0 ? this._lastHydratedHeaderStateOffsetKeys.delete(e) : this._lastHydratedHeaderStateOffsetKeys.set(e, t.offsetKey), this._setHeaderConversationState(e, t?.state);
        }
        async _setAgentReadStatus(e, t) {
          const n = this._setPendingReadOverride(e, t),
            i = this._agentHeaders.value.find(r => r.id === e);
          i && i.hasUnreadMessages.set(t), this._patchLoadableSubagent(e, {
            isUnread: t
          }), this._cloudAgents = this._cloudAgents.map(r => r.bcId === e ? {
            ...r,
            isUnread: t
          } : r), this._saveToCache(this._cloudAgents);
          try {
            const r = this.aiService.backgroundComposerSyncClient;
            t ? await r.markBackgroundComposerUnread({
              bcId: e
            }) : await r.markBackgroundComposerRead({
              bcId: e
            });
          } catch (r) {
            n.restore(), this.structuredLogService.error("background_composer", `CloudAgentRepository: Failed to mark agent ${t ? "unread" : "read"}`, r instanceof Error ? r : void 0, {
              agentId: e
            });
          }
        }
        _createCloudAgentStreamUiDiagnosticLogger(e, t) {
          return () => {};
        }
        _seedHydrationFingerprintFromLoad(e, t, n, i) {
          const r = this._ensurePerAgent(e);
          if (NLo(r, t.turns, K9t(this._findKnownCloudAgent(e)?.sideChatInfo?.seedTurnCount, t.turns.length)), CVh(n)) return;
          const s = r;
          s.lastHydratedTranscript = Gor(t), s.lastHydratedEventNotificationUiEnabled = q7e(this._cloudAgents.find(o => o.bcId === e)?.source ?? this.getAgentHeader?.(e)?.cloudSource), s.lastHydratedLastTurnPending = i;
        }
        omitsCloudConversationStart(e) {
          return this._perAgentState(e)?.turnWindowLoadedStart?.omitsConversationStart === !0;
        }
        async pageOlderCloudConversationTurns(e, t) {
          const n = this._perAgentState(e);
          return n === void 0 ? void 0 : this._growCloudConversationTurnWindow(e, n, t);
        }
        getCloudConversationTurnsBeforeWindow(e, t) {
          const n = this._perAgentState(e)?.turnWindowLoadedStart?.turnBlobId,
            i = t ?? (n === void 0 ? void 0 : k4(n));
          return {
            count: this._cloudConversationPromptTurns(e).countBefore(i),
            windowStart: i
          };
        }
        subscribeCloudConversationTurnsBeforeWindow(e, t) {
          return this._cloudConversationPromptTurns(e).subscribe(t);
        }
        _cloudConversationPromptTurns(e) {
          const t = this._ensurePerAgent(e);
          return t.promptTurns ??= new Kqh(() => this._cloudConversationLedger(e), n => this._cloudAgentCacheService.getBlob(e, n), n => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Stopped classifying turns before the window", {
            error: n instanceof Error ? n : void 0
          })), t.promptTurns;
        }
        _cloudConversationLedger(e) {
          const t = this._perAgentState(e),
            n = this._getMutableAgentHeader(e)?.conversationState.value;
          if (t?.loadedAgent === void 0 || n === void 0) return;
          const i = K9t(t.loadedAgent.composerDataHandle.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(e)?.sideChatInfo?.seedTurnCount, n.turns.length);
          return {
            turns: n.turns,
            floor: i,
            windowStart: Math.min(i + (t.turnWindowLoadedStart?.turnsBefore ?? 0), n.turns.length)
          };
        }
        async loadCloudConversationTurnsFrom(e, t) {
          const n = this._perAgentState(e),
            i = this._cloudConversationPromptTurns(e).turnIndexOf(t);
          if (n === void 0 || i === void 0) return !1;
          for (; n.loadedAgent !== void 0 && n.turnWindowPageInFlight === n.loadedAgent;) await n.turnWindowPageSettled;
          const r = n.turnWindowLoadedStart?.turnsBefore ?? 0;
          return i >= r ? !0 : (await this._growCloudConversationTurnWindow(e, n, 0, {
            minimumTurns: r - i
          })) === 0;
        }
        getCloudConversationTurnKey(e, t) {
          const n = this._cloudConversationLedger(e),
            i = this._cloudConversationPromptTurns(e).turnIndexOf(t),
            r = n === void 0 || i === void 0 ? void 0 : n.turns[n.floor + i];
          return r === void 0 ? void 0 : k4(r);
        }
        readCloudConversationTurnPreviews(e, t) {
          if (this._perAgentState(e)?.loadedAgent === void 0) {
            const s = new Error(`Cloud agent ${e} is not loaded`);
            return t.map(() => Promise.reject(s));
          }
          const n = this._backend.getChatBlobStore(e),
            i = Vh(),
            r = s => n.getBlob(i, s);
          return t.map(async s => {
            const o = LG.fromBinary(await r(Hq(s))).turn;
            if (o.case !== "agentConversationTurn" || o.value.userMessage.length === 0) return;
            const {
                steps: a,
                assistantTextStepIndices: c
              } = o.value,
              l = a[c.at(-1) ?? a.length - 1],
              [u, h] = await Promise.all([r(o.value.userMessage).then(p => o0.fromBinary(p)), l === void 0 ? void 0 : r(l).then(p => Pq.fromBinary(p)).catch(() => {})]);
            if (q2h(u)) return {
              text: u.text,
              richText: u.richText || void 0,
              replyMarkdown: h?.message.case === "assistantMessage" ? h.message.value.text : void 0
            };
          });
        }
        async _growCloudConversationTurnWindow(e, t, n, i) {
          const r = t.turnWindowSize,
            s = t.loadedAgent;
          if (r === void 0 || r <= 0 || s === void 0 || t.turnWindowPageInFlight === s || t.turnWindowLoadedStart?.omitsConversationStart === !1) return;
          const o = t.turnWindowPagesWithoutScrollInput,
            a = o?.loadedAgent === s && o.scrollInputCount === n ? o.pages : 0;
          if (i === void 0 && a >= c4h) return;
          const c = () => this._getMutableAgentHeader(e)?.conversationState.value?.turns.length ?? 0,
            l = t.turnWindowPageHold;
          if (l?.loadedAgent === s && l.ledgerTurns === c() && Date.now() < l.retryAt) return;
          t.turnWindowPageInFlight = s;
          const u = new $p();
          t.turnWindowPageSettled = u.p;
          let h = !1,
            p;
          const g = Date.now();
          let f = "failed",
            v = [],
            b,
            y,
            w,
            E,
            x,
            A = {
              cache: 0,
              network: 0
            };
          try {
            let D = t.hydrationInProgress;
            for (; D;) await D.catch(() => {}), D = kKh(t, D);
            if (t.loadedAgent !== s) return;
            const L = s.composerDataHandle,
              O = this._getMutableAgentHeader(e)?.conversationState.value;
            if (O === void 0) {
              h = !0;
              return;
            }
            w = t.turnWindowLimit ?? r, E = t.turnWindowLoadedStart;
            const F = w + Math.max(r, i?.minimumTurns ?? 0),
              H = K9t(L.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(e)?.sideChatInfo?.seedTurnCount, O.turns.length);
            if (v = zL_({
              turns: O.turns,
              floor: H,
              previousLimit: w,
              nextLimit: F,
              oldestLoadedTurnBlobId: E?.turnBlobId
            }), v.length === 0) {
              h = !0;
              return;
            }
            t.turnWindowLimit = F, delete t.lastHydratedTranscript, x = this._backend.getChatBlobStore(e), A = x.readCounts, b = this._hydrateConversationFromLatestState(e, L, {
              conversationState: {
                value: O
              },
              blobStore: x,
              participantsByUserId: t.participantsByUserId,
              getCurrentSubagentRunsByParentToolCallId: () => this._getMutableAgentHeader(e)?.conversationState.value?.subagentRunsByParentToolCallId
            }, t, {
              historySplice: !0,
              spliceTurnIndices: v
            }), y = b.catch(() => "failed"), t.hydrationInProgress = y, f = await b;
          } catch (D) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to load older conversation turns", {
              agentId: e,
              error: D instanceof Error ? D.message : String(D)
            });
          } finally {
            if (y !== void 0 && t.hydrationInProgress === y && delete t.hydrationInProgress, t.loadedAgent === s && f === "hydrated") delete t.turnWindowPageHold, i === void 0 && (t.turnWindowPagesWithoutScrollInput = {
              loadedAgent: s,
              scrollInputCount: n,
              pages: a + 1
            }), p = 0;else if (t.loadedAgent === s) {
              b !== void 0 && (t.turnWindowLimit = w, t.turnWindowLoadedStart = E);
              const D = h ? 0 : (l?.loadedAgent === s ? l.failures : 0) + 1;
              p = h ? void 0 : YL_(D), t.turnWindowPageHold = {
                loadedAgent: s,
                ledgerTurns: c(),
                failures: D,
                retryAt: p === void 0 ? 1 / 0 : Date.now() + p
              };
            }
            t.turnWindowPageInFlight === s && delete t.turnWindowPageInFlight, u.complete();
          }
          if (x === void 0) return p;
          const M = x.readCounts;
          return this.structuredLogService.info("background_composer", "CloudAgentRepository: loaded older conversation turns", {
            agentId: e,
            outcome: f,
            turns: v.length,
            cacheBlobs: M.cache - A.cache,
            networkBlobs: M.network - A.network,
            durationMs: Date.now() - g
          }), p;
        }
        async _startPostAttachPipeline(e, t, n, i) {
          const r = this._ensurePerAgent(e),
            s = (r.postAttachPipelineToken ?? 0) + 1;
          r.postAttachPipelineToken = s;
          let o,
            a = !1,
            c;
          const l = Date.now();
          try {
            let u = r.hydrationInProgress;
            for (; u;) {
              if (a = !0, await u, r.postAttachPipelineToken !== s) {
                c = "skipped_stale_pipeline";
                return;
              }
              u = kKh(r, u);
            }
            o = this._hydrateConversationFromLatestState(e, t, n, r, i), r.hydrationInProgress = o, c = await o, r.postAttachPipelineToken === s && c !== "failed" && c !== "no_state" && (this._settleStalePendingAskQuestions?.(e, t), this._reconcileQueueItemsAfterHydration(e, t, s));
          } catch (u) {
            c = "failed", Hor({
              agentId: e,
              outcome: "error",
              metricsService: this.metricsService
            });
            const h = n.conversationState.value,
              p = t.data.fullConversationHeadersOnly[t.data.fullConversationHeadersOnly.length - 1],
              g = p ? t.data.conversationMap[p.bubbleId] : void 0;
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to hydrate authoritative conversation state", u instanceof Error ? u : void 0, {
              agentId: e,
              latestOffsetKey: n.getLatestOffsetKey(),
              stateTurnCount: h?.turns.length,
              headerCount: t.data.fullConversationHeadersOnly.length,
              lastBubbleIsOptimistic: g?.isOptimistic === !0
            });
            const f = u instanceof Error && u.message.length > 0 ? u.message : String(u);
            t.data.conversationLoadError !== f && t.setData("conversationLoadError", f);
          } finally {
            o && r.hydrationInProgress === o && delete r.hydrationInProgress, this._recordCloudAgentStreamHydrationOutcome({
              agentId: e,
              outcome: c ?? "failed",
              durationMs: Date.now() - l,
              waitedForExistingHydration: a,
              stateTurnCount: n.conversationState.value?.turns.length,
              cloudAgentStatus: this._getCloudAgentStatus(e),
              stateCursor: n.getConversationStateOffsetKey?.(),
              lastAppliedOffsetKey: r.lastAppliedInteractionUpdateOffsetKey,
              hasBaselineFingerprint: r.lastHydratedTranscript !== void 0,
              handleStatus: t.data?.status,
              headerCount: t.data?.fullConversationHeadersOnly?.length
            });
          }
        }
        _recordCloudAgentStreamHydrationOutcome(e) {
          const t = {
            outcome: e.outcome,
            waitedForExistingHydration: String(e.waitedForExistingHydration),
            hasState: String(e.stateTurnCount !== void 0),
            cloudAgentStatus: e.cloudAgentStatus === void 0 ? "unknown" : String(e.cloudAgentStatus)
          };
          this.metricsService.increment({
            stat: "cloud_agent.stream_hydration",
            tags: t
          }), this.metricsService.distribution({
            stat: "cloud_agent.stream_hydration.duration_ms",
            value: e.durationMs,
            tags: t
          });
          const n = {
            agentId: e.agentId,
            outcome: e.outcome,
            durationMs: e.durationMs,
            waitedForExistingHydration: e.waitedForExistingHydration,
            stateTurnCount: e.stateTurnCount,
            cloudAgentStatus: e.cloudAgentStatus
          };
          if (e.outcome === "failed") {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent stream hydration outcome", n);
            return;
          }
          e.outcome === "skipped_live_ahead" && this.structuredLogService.info?.("cloud_agents", "CloudAgentRepository: cloud agent stream hydration skipped; live lane ahead of snapshot", {
            ...n,
            stateCursor: e.stateCursor,
            lastAppliedOffsetKey: e.lastAppliedOffsetKey,
            hasBaselineFingerprint: e.hasBaselineFingerprint,
            handleStatus: e.handleStatus,
            headerCount: e.headerCount
          });
        }