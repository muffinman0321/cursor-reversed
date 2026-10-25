async _completeSideChatCreationInBackground(t) {
          const {
              parentAgentId: e,
              sideChatId: n,
              creationId: i,
              name: r,
              optimisticAgent: s,
              creationState: o,
              abortSignal: a,
              onBackgroundCreationSettled: l
            } = t,
            c = p => {
              const f = o.retrySettleCallbacks;
              delete o.retrySettleCallbacks, this._notifySideChatCreationSettled(n, l, p);
              for (const g of f ?? []) this._notifySideChatCreationSettled(n, g, p);
            },
            u = xi();
          let d;
          try {
            const f = (await this.aiService.backgroundComposerSyncClient.startSideChatBackgroundComposer(new ZJr({
              parentBcId: e,
              ...(r ? {
                name: r
              } : {}),
              creationId: i,
              creationSource: Ll.GLASS
            }), {
              headers: bh(u),
              signal: a
            })).composer;
            if (!f?.bcId) throw new Error("Side-chat creation returned no composer");
            if (f.bcId !== n) throw new Error(`Side-chat creation returned unexpected id ${f.bcId} (expected ${n})`);
            d = f;
          } catch (p) {
            if (!this._isCurrentSideChatCreation(n, o)) {
              a.aborted && c({
                kind: "cancelled"
              });
              return;
            }
            const f = a.aborted;
            if (this._removeAgentsFromRepository([n]), f) {
              c({
                kind: "cancelled"
              });
              return;
            }
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Optimistic side-chat creation failed", p instanceof Error ? p : void 0, {
              bcId: n,
              parentBcId: e,
              requestId: u
            }), c({
              kind: "failed",
              error: p
            });
            return;
          }
          if (!this._isCurrentSideChatCreation(n, o)) {
            a.aborted && c({
              kind: "cancelled"
            });
            return;
          }
          this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(d, s)), this._markPendingCreationComplete(n), c({
            kind: "succeeded"
          });
          try {
            await this._hydrateCurrentSideChatGeneration(n);
          } catch (p) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Side-chat creation succeeded but client hydration failed", {
              agentId: n,
              requestId: u,
              error: p instanceof Error ? p : void 0
            });
          }
          const h = this._perAgentState(n)?.loadedAgent;
          if (!(!h || h.isDisposed)) try {
            await this._flushPendingCreationQueueIfNeeded(n);
          } catch (p) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush pending queue after side-chat creation", {
              agentId: n,
              requestId: u,
              error: p instanceof Error ? p : void 0
            });
          }
        }
        _notifySideChatCreationSettled(t, e, n) {
          try {
            e?.(n);
          } catch (i) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: side-chat creation callback failed", {
              agentId: t,
              outcome: n.kind,
              error: i instanceof Error ? i : void 0
            });
          }
        }
        async _hydrateCurrentSideChatGeneration(t) {
          for (;;) {
            const e = this._perAgentState(t)?.loadedAgent;
            if (!e || e.isDisposed) return;
            const n = await this._loadIntoExistingHandle(t, e.composerDataHandle, {
              isCurrent: () => !e.isDisposed && this._perAgentState(t)?.loadedAgent === e
            });
            if (n) {
              n.dispose();
              return;
            }
          }
        }
        _isCurrentSideChatCreation(t, e) {
          return this._perAgentState(t)?.pendingCreationQueueState === e;
        }
        async _createSideChatAwaited(t, e, n, i, r) {
          const s = xi(),
            a = (await this.aiService.backgroundComposerSyncClient.startSideChatBackgroundComposer(new ZJr({
              parentBcId: t,
              ...(i ? {
                name: i
              } : {}),
              creationId: e,
              creationSource: Ll.GLASS
            }), {
              headers: bh(s)
            })).composer;
          if (!a?.bcId) throw new Error("Side-chat creation returned no composer");
          if (a.bcId !== n) throw new Error(`Side-chat creation returned unexpected id ${a.bcId} (expected ${n})`);
          this._findKnownCloudAgent(a.bcId) || this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(a, void 0));
          const l = await this.loadAgent(a.bcId),
            c = r?.initialPrompt?.text ?? "";
          if (c.trim().length > 0) {
            const u = this._perAgentState(a.bcId)?.loadedAgent?.composerDataHandle;
            u?.setData("text", c), r?.initialPrompt?.richText !== void 0 && u?.setData("richText", r.initialPrompt.richText);
          }
          return l;
        }
        async reparentAgentIntoProject(t, e, n, i) {
          if (t === e) throw new Error("Cannot reparent an agent under itself");
          const r = this.getAgentHeader(t);
          if (r?.isProject?.value === !0) throw new Error("Project agents cannot be reparented as threads");
          if (r?.subagentParentId?.trim()) throw new Error("Only top-level agents can be dragged into a Project");
          if (!wc(e)) throw new Error("Agents can only be moved into a cloud Project");
          const s = this.getAgentHeader(e);
          s && jHf(s), await this._attachCloudAgentToProject({
            agentId: t,
            projectAgentId: e,
            signal: n,
            afterProjectCreated: i?.afterProjectCreated
          });
        }
        async _attachCloudAgentToProject(t) {
          const {
            agentId: e,
            projectAgentId: n,
            signal: i,
            afterProjectCreated: r
          } = t;
          this._projectWorkerMembership.recordAdd(n, e), r !== void 0 && this._stampListedCloudAgentManager({
            agentId: e,
            managerAgentId: n
          });
          try {
            await r, await this.aiService.backgroundComposerSyncClient.setWorkerManager({
              workerBcId: e,
              managerBcId: n,
              spawnKind: kqe.ADOPTED
            }, {
              signal: i
            });
          } catch (s) {
            throw this._projectWorkerMembership.settleAdd(n, e, "failed", "adopt"), r !== void 0 && this._clearListedCloudAgentManager({
              agentId: e,
              managerBcId: n
            }), s;
          }
          this._projectWorkerMembership.settleAdd(n, e, "succeeded", "adopt"), this._stampListedCloudAgentManager({
            agentId: e,
            managerAgentId: n
          });
        }
        async _attachMigratedAgentToCloudProject(t) {
          const {
            agentId: e,
            cloudProjectAgentId: n
          } = t;
          try {
            await this._attachCloudAgentToProject({
              agentId: e,
              projectAgentId: n,
              signal: t.signal
            });
          } catch (i) {
            if (this._clearListedCloudAgentManager({
              agentId: e,
              managerBcId: n
            }), t.signal.aborted) return;
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: migrated agent was not attached to its cloud Project", {
              agentId: e,
              cloudProjectAgentId: n,
              error: i instanceof Error ? i : void 0
            }), t.onFailed({
              agentId: e,
              cloudProjectAgentId: n,
              error: i
            });
          }
        }
        _stampListedCloudAgentManager(t) {
          const e = this._findKnownCloudAgent(t.agentId);
          e && (e.managerAgentId = t.managerAgentId, e.subagentParentId = t.managerAgentId);
          const n = this._getMutableAgentHeader(t.agentId);
          if (!n) return;
          const i = n.subagentParentId !== t.managerAgentId;
          n.subagentParentId = t.managerAgentId, n.isProject.set(!1), this._agentHeaders.value.includes(n) && this._agentHeaders.set([...this._agentHeaders.value]), i && this._onDidChangeCloudSubagentHeaderLineage.fire(t.agentId);
        }
        async unparentProjectWorker(t, e, n) {
          const i = this._projectWorkerMembership;
          i.recordRemove(e, t);
          try {
            await this.aiService.backgroundComposerSyncClient.clearWorkerManager(new UVa({
              workerBcId: t
            }), {
              signal: n
            });
          } catch (r) {
            throw i.settleRemove(e, t, "failed"), r;
          }
          i.settleRemove(e, t, "succeeded"), this._clearListedCloudAgentManager({
            agentId: t,
            managerBcId: e
          });
        }
        _clearListedCloudAgentManager(t) {
          const e = this._findKnownCloudAgent(t.agentId);
          e && e.managerAgentId?.trim() === t.managerBcId && (e.managerAgentId = void 0, e.subagentParentId = e.cloudSubagentParent?.parentAgentId?.trim() || e.sideChatInfo?.parentBcId || void 0);
          const n = this._getMutableAgentHeader(t.agentId);
          if (!n || n.subagentParentId?.trim() !== t.managerBcId) return;
          const i = n.subagentParentId !== e?.subagentParentId;
          n.subagentParentId = e?.subagentParentId, this._agentHeaders.value.includes(n) && this._agentHeaders.set([...this._agentHeaders.value]), i && this._onDidChangeCloudSubagentHeaderLineage.fire(t.agentId);
        }
        async discardSubagentIfEmpty(t) {
          const e = this.getAgentHeader(t);
          if (e?.subagentTypeName !== tI || e.isArchived.value) return !1;
          const i = this._perAgentState(t)?.loadedAgent?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(t) ?? (await this._handleManager.getHandle(t));
          if (i === void 0 || NKt(i.data).length > 0) return !1;
          const r = this.getAgentHeader(t);
          return r?.subagentTypeName !== tI || r.isArchived.value ? !1 : (await this.archiveAgent(t, {
            suppressFailureNotification: !0
          }), !0);
        }
        async _createExportSnapshot(t) {
          const n = this._backend.activeStreams.get(t)?.conversationState.value ?? (await this._cloudAgentCacheService?.loadState(t).catch(() => {}))?.state;
          if (!n) throw new Error(`Cannot export cloud agent ${t}: no conversation state available`);
          const i = await this._createCachedBlobStoreMigrationView(t),
            r = this._perAgentState(t)?.loadedAgent?.composerDataHandle.data.name;
          return {
            conversationState: n,
            blobStore: i,
            name: Iat(r || this.getAgentHeader(t)?.name.value)
          };
        }
        async exportAgent(t) {
          const e = await this._createExportSnapshot(t);
          return jyf(e.conversationState, e.blobStore, e.name);
        }
        async writeAgentExport(t, e, n) {
          const i = await this._createExportSnapshot(t);
          return await Cul({
            conversationState: i.conversationState,
            blobStore: i.blobStore,
            name: i.name,
            fileUri: e,
            fileService: n
          }), {};
        }
        async importAgent() {
          throw new Error("Cloud agents cannot be imported via cloud repository");
        }
        async loadAgentEnvironment(t) {
          const e = this._resolveCloudEnvironmentRepoUrls(t);
          return this._createCloudAgentEnvironment(e);
        }
        _syncLoadedAgentSlashDiscoveryGitRef(t, e) {
          const n = t?.agentEnvironment;
          n instanceof PKt && n.updateSlashDiscoveryGitRef(e);
        }
        _createCloudAgentEnvironment(t, e = {}) {
          const n = e.launchContext ?? {},
            i = new PKt([...t], e.workspaceFactory?.noRepo === !0 ? void 0 : e.workspaceFactory, {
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
        async _createCachedBlobStoreMigrationView(t) {
          const e = new Set();
          try {
            const r = await this._cloudAgentCacheService.listBlobs(t);
            for (const s of r) e.add(RG(s));
          } catch {}
          const n = new cat(64),
            i = _Et({
              getBlobFromCache: r => this._cloudAgentCacheService.getBlob(t, r),
              getBlobFromRemote: r => n.withSemaphore(async () => (await (await this.aiService.backgroundComposerClient()).getBlobForAgentKV(new Tqe({
                bcId: t,
                blobId: r
              }), {
                headers: Vat(!0)
              })).blobData),
              setBlobInCache: (r, s) => {
                this._cloudAgentCacheService.setBlob(t, r, s);
              },
              onBlobResolved: r => {
                e.add(RG(r));
              }
            });
          return {
            getBlob: (r, s) => i.getBlob(s),
            hasBlobCached: r => e.has(RG(r))
          };
        }
        _createArtifactsStoreForMigration(t) {
          return new A7f(t, this.artifactCacheService);
        }
        _resolveCloudEnvironmentRepoUrls(t) {
          if (t.type === "new") {
            const r = dU(t.environment.repoUrls ?? []);
            if (r.length > 0) return r;
            const s = dU(t.environment.logicalEnvironmentRepoConfig?.repos.map(a => a.repoUrl) ?? []);
            if (s.length > 0) return s;
            const o = cg(t.environment.id);
            return o ? [o] : [];
          }
          const e = bYk(t);
          if (!e) return [];
          const n = pF(e);
          if (!n) return [];
          const i = this._cloudAgents.find(r => r.bcId === n);
          return dU(i?.repoUrls ?? (i?.repoUrl ? [i.repoUrl] : []));
        }
        _createHeaderBlobStore(t) {
          const e = _Et({
            getBlobFromCache: n => this._cloudAgentCacheService.getBlob(t, n),
            getBlobFromRemote: async n => (await (await this.aiService.backgroundComposerClient()).getBlobForAgentKV(new Tqe({
              bcId: t,
              blobId: n
            }), {
              headers: bh(xi())
            })).blobData,
            setBlobInCache: (n, i) => {
              this._cloudAgentCacheService.setBlob(t, n, i);
            }
          });
          return {
            getBlob: async (n, i) => e.getBlob(i)
          };
        }
        _getMutableAgentHeader(t) {
          const e = this._perAgentState?.(t)?.loadedAgent;
          return this._agentHeaders?.value.find(n => n.id === t) ?? (e && !e.isDisposed ? e.header : void 0) ?? this._loadableSubagentHeaders?.get(t);
        }
        _setHeaderConversationState(t, e) {
          const n = this._getMutableAgentHeader(t);
          n && n.conversationState.set(e);
        }
        _applyActiveBranchTrackingFromState(t) {
          const {
            agentId: e,
            handle: n,
            source: i
          } = t;
          try {
            const r = this._findKnownCloudAgent(e),
              s = r?.workspaceRootPath || k8,
              o = vn0({
                activeBranchName: t.activeBranchName,
                source: i,
                workspaceRootPath: s,
                repoUrls: dU(r?.repoUrls ?? (r?.repoUrl ? [r.repoUrl] : [])),
                lastLiveChange: this._perAgentState(e)?.lastLiveActiveBranchChange,
                trackedGitRepos: n.data.trackedGitRepos
              });
            if (o.liveChangeToRecord !== void 0 && (this._ensurePerAgent(e).lastLiveActiveBranchChange = o.liveChangeToRecord), !o.apply) return;
            n.setData("trackedGitRepos", Hae(s, o.branchName, Date.now(), n.data.trackedGitRepos)), this.metricsService.increment({
              stat: "cloud_agent.branch_identity.refreshed",
              tags: {
                trigger: i.kind,
                kind: o.previousBranchName === void 0 ? "seeded" : "switched"
              }
            }), this._syncHeaderTrackedGitReposFromComposerData(e, n.data);
          } catch (r) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to apply active branch tracking from state", {
              agentId: e,
              trigger: i.kind,
              error: r instanceof Error ? r.message : String(r)
            });
          }
        }
        _syncHeaderTrackedGitReposFromComposerData(t, e, n) {
          const i = this._findKnownCloudAgent(t);
          if (!i) return;
          const r = n ?? this._getMutableAgentHeader(t);
          if (!r) return;
          const s = Zgl(e, this._perAgentState(t)?.loadedAgent?.backgroundComposerData?.branchName ?? i.branchName),
            o = dU(i.repoUrls ?? (i.repoUrl ? [i.repoUrl] : []));
          this._syncCloudTrackedGitRepos(r, Sds({
            workspaceRootPath: i.workspaceRootPath,
            normalizedRepoUrls: o,
            activeBranchName: s,
            branchesByRepo: i.branchesByRepo,
            activeBranchLastInteractionAt: i.updatedAt ?? i.createdAt ?? 0
          }));
        }
        async _hydrateHeaderConversationStateFromCacheIfChanged(t) {
          const e = this._lastHydratedHeaderStateOffsetKeys.get(t);
          e !== void 0 && this._getMutableAgentHeader(t)?.conversationState.value !== void 0 && (await this._cloudAgentCacheService.getPersistedOffsetKey(t).catch(() => {})) === e || (await this._hydrateHeaderConversationStateFromCache(t));
        }
        async _hydrateHeaderConversationStateFromCache(t) {
          const e = await this._cloudAgentCacheService.loadState(t).catch(() => {});
          e === void 0 ? this._lastHydratedHeaderStateOffsetKeys.delete(t) : this._lastHydratedHeaderStateOffsetKeys.set(t, e.offsetKey), this._setHeaderConversationState(t, e?.state);
        }
        async _setAgentReadStatus(t, e) {
          const n = this._setPendingReadOverride(t, e),
            i = this._agentHeaders.value.find(r => r.id === t);
          i && i.hasUnreadMessages.set(e), this._patchLoadableSubagent(t, {
            isUnread: e
          }), this._cloudAgents = this._cloudAgents.map(r => r.bcId === t ? {
            ...r,
            isUnread: e
          } : r), this._saveToCache(this._cloudAgents);
          try {
            const r = this.aiService.backgroundComposerSyncClient;
            e ? await r.markBackgroundComposerUnread({
              bcId: t
            }) : await r.markBackgroundComposerRead({
              bcId: t
            });
          } catch (r) {
            n.restore(), this.structuredLogService.error("background_composer", `CloudAgentRepository: Failed to mark agent ${e ? "unread" : "read"}`, r instanceof Error ? r : void 0, {
              agentId: t
            });
          }
        }
        _createCloudAgentStreamUiDiagnosticLogger(t, e) {
          return () => {};
        }
        _seedHydrationFingerprintFromLoad(t, e, n, i) {
          const r = this._ensurePerAgent(t);
          if (Bbl(r, e.turns, utt(this._findKnownCloudAgent(t)?.sideChatInfo?.seedTurnCount, e.turns.length)), gUf(n)) return;
          const s = r;
          s.lastHydratedTranscript = Kms(e), s.lastHydratedEventNotificationUiEnabled = Gat(this._cloudAgents.find(o => o.bcId === t)?.source ?? this.getAgentHeader?.(t)?.cloudSource), s.lastHydratedLastTurnPending = i;
        }
        omitsCloudConversationStart(t) {
          return this._perAgentState(t)?.turnWindowLoadedStart?.omitsConversationStart === !0;
        }
        async pageOlderCloudConversationTurns(t, e) {
          const n = this._perAgentState(t);
          return n === void 0 ? void 0 : this._growCloudConversationTurnWindow(t, n, e);
        }
        getCloudConversationTurnsBeforeWindow(t, e) {
          const n = this._perAgentState(t)?.turnWindowLoadedStart?.turnBlobId,
            i = e ?? (n === void 0 ? void 0 : RG(n));
          return {
            count: this._cloudConversationPromptTurns(t).countBefore(i),
            windowStart: i
          };
        }
        subscribeCloudConversationTurnsBeforeWindow(t, e) {
          return this._cloudConversationPromptTurns(t).subscribe(e);
        }
        _cloudConversationPromptTurns(t) {
          const e = this._ensurePerAgent(t);
          return e.promptTurns ??= new qjf(() => this._cloudConversationLedger(t), n => this._cloudAgentCacheService.getBlob(t, n), n => this.structuredLogService.warn("background_composer", "CloudAgentRepository: Stopped classifying turns before the window", {
            error: n instanceof Error ? n : void 0
          })), e.promptTurns;
        }
        _cloudConversationLedger(t) {
          const e = this._perAgentState(t),
            n = this._getMutableAgentHeader(t)?.conversationState.value;
          if (e?.loadedAgent === void 0 || n === void 0) return;
          const i = utt(e.loadedAgent.composerDataHandle.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(t)?.sideChatInfo?.seedTurnCount, n.turns.length);
          return {
            turns: n.turns,
            floor: i,
            windowStart: Math.min(i + (e.turnWindowLoadedStart?.turnsBefore ?? 0), n.turns.length)
          };
        }
        async loadCloudConversationTurnsFrom(t, e) {
          const n = this._perAgentState(t),
            i = this._cloudConversationPromptTurns(t).turnIndexOf(e);
          if (n === void 0 || i === void 0) return !1;
          for (; n.loadedAgent !== void 0 && n.turnWindowPageInFlight === n.loadedAgent;) await n.turnWindowPageSettled;
          const r = n.turnWindowLoadedStart?.turnsBefore ?? 0;
          return i >= r ? !0 : (await this._growCloudConversationTurnWindow(t, n, 0, {
            minimumTurns: r - i
          })) === 0;
        }
        getCloudConversationTurnKey(t, e) {
          const n = this._cloudConversationLedger(t),
            i = this._cloudConversationPromptTurns(t).turnIndexOf(e),
            r = n === void 0 || i === void 0 ? void 0 : n.turns[n.floor + i];
          return r === void 0 ? void 0 : RG(r);
        }
        readCloudConversationTurnPreviews(t, e) {
          if (this._perAgentState(t)?.loadedAgent === void 0) {
            const s = new Error(`Cloud agent ${t} is not loaded`);
            return e.map(() => Promise.reject(s));
          }
          const n = this._backend.getChatBlobStore(t),
            i = Yp(),
            r = s => n.getBlob(i, s);
          return e.map(async s => {
            const o = vW.fromBinary(await r(oie(s))).turn;
            if (o.case !== "agentConversationTurn" || o.value.userMessage.length === 0) return;
            const {
                steps: a,
                assistantTextStepIndices: l
              } = o.value,
              c = a[l.at(-1) ?? a.length - 1],
              [u, d] = await Promise.all([r(o.value.userMessage).then(h => Qk.fromBinary(h)), c === void 0 ? void 0 : r(c).then(h => gW.fromBinary(h)).catch(() => {})]);
            if (RRf(u)) return {
              text: u.text,
              richText: u.richText || void 0,
              replyMarkdown: d?.message.case === "assistantMessage" ? d.message.value.text : void 0
            };
          });
        }
        async _growCloudConversationTurnWindow(t, e, n, i) {
          const r = e.turnWindowSize,
            s = e.loadedAgent;
          if (r === void 0 || r <= 0 || s === void 0 || e.turnWindowPageInFlight === s || e.turnWindowLoadedStart?.omitsConversationStart === !1) return;
          const o = e.turnWindowPagesWithoutScrollInput,
            a = o?.loadedAgent === s && o.scrollInputCount === n ? o.pages : 0;
          if (i === void 0 && a >= LLf) return;
          const l = () => this._getMutableAgentHeader(t)?.conversationState.value?.turns.length ?? 0,
            c = e.turnWindowPageHold;
          if (c?.loadedAgent === s && c.ledgerTurns === l() && Date.now() < c.retryAt) return;
          e.turnWindowPageInFlight = s;
          const u = new df();
          e.turnWindowPageSettled = u.p;
          let d = !1,
            h;
          const p = Date.now();
          let f = "failed",
            g = [],
            _,
            b,
            y,
            S,
            k,
            w = {
              cache: 0,
              network: 0
            };
          try {
            let I = e.hydrationInProgress;
            for (; I;) await I.catch(() => {}), I = SHf(e, I);
            if (e.loadedAgent !== s) return;
            const A = s.composerDataHandle,
              P = this._getMutableAgentHeader(t)?.conversationState.value;
            if (P === void 0) {
              d = !0;
              return;
            }
            y = e.turnWindowLimit ?? r, S = e.turnWindowLoadedStart;
            const M = y + Math.max(r, i?.minimumTurns ?? 0),
              N = utt(A.data.subagentInfo?.sideChatSeedTurnCount ?? this._findKnownCloudAgent(t)?.sideChatInfo?.seedTurnCount, P.turns.length);
            if (g = uo0({
              turns: P.turns,
              floor: N,
              previousLimit: y,
              nextLimit: M,
              oldestLoadedTurnBlobId: S?.turnBlobId
            }), g.length === 0) {
              d = !0;
              return;
            }
            e.turnWindowLimit = M, delete e.lastHydratedTranscript, k = this._backend.getChatBlobStore(t), w = k.readCounts, _ = this._hydrateConversationFromLatestState(t, A, {
              conversationState: {
                value: P
              },
              blobStore: k,
              participantsByUserId: e.participantsByUserId,
              getCurrentSubagentRunsByParentToolCallId: () => this._getMutableAgentHeader(t)?.conversationState.value?.subagentRunsByParentToolCallId
            }, e, {
              historySplice: !0,
              spliceTurnIndices: g
            }), b = _.catch(() => "failed"), e.hydrationInProgress = b, f = await _;
          } catch (I) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: failed to load older conversation turns", {
              agentId: t,
              error: I instanceof Error ? I.message : String(I)
            });
          } finally {
            if (b !== void 0 && e.hydrationInProgress === b && delete e.hydrationInProgress, e.loadedAgent === s && f === "hydrated") delete e.turnWindowPageHold, i === void 0 && (e.turnWindowPagesWithoutScrollInput = {
              loadedAgent: s,
              scrollInputCount: n,
              pages: a + 1
            }), h = 0;else if (e.loadedAgent === s) {
              _ !== void 0 && (e.turnWindowLimit = y, e.turnWindowLoadedStart = S);
              const I = d ? 0 : (c?.loadedAgent === s ? c.failures : 0) + 1;
              h = d ? void 0 : ho0(I), e.turnWindowPageHold = {
                loadedAgent: s,
                ledgerTurns: l(),
                failures: I,
                retryAt: h === void 0 ? 1 / 0 : Date.now() + h
              };
            }
            e.turnWindowPageInFlight === s && delete e.turnWindowPageInFlight, u.complete();
          }
          if (k === void 0) return h;
          const T = k.readCounts;
          return this.structuredLogService.info("background_composer", "CloudAgentRepository: loaded older conversation turns", {
            agentId: t,
            outcome: f,
            turns: g.length,
            cacheBlobs: T.cache - w.cache,
            networkBlobs: T.network - w.network,
            durationMs: Date.now() - p
          }), h;
        }
        async _startPostAttachPipeline(t, e, n, i) {
          const r = this._ensurePerAgent(t),
            s = (r.postAttachPipelineToken ?? 0) + 1;
          r.postAttachPipelineToken = s;
          let o,
            a = !1,
            l;
          const c = Date.now();
          try {
            let u = r.hydrationInProgress;
            for (; u;) {
              if (a = !0, await u, r.postAttachPipelineToken !== s) {
                l = "skipped_stale_pipeline";
                return;
              }
              u = SHf(r, u);
            }
            o = this._hydrateConversationFromLatestState(t, e, n, r, i), r.hydrationInProgress = o, l = await o, r.postAttachPipelineToken === s && l !== "failed" && l !== "no_state" && (this._settleStalePendingAskQuestions?.(t, e), this._reconcileQueueItemsAfterHydration(t, e, s));
          } catch (u) {
            l = "failed", zms({
              agentId: t,
              outcome: "error",
              metricsService: this.metricsService
            });
            const d = n.conversationState.value,
              h = e.data.fullConversationHeadersOnly[e.data.fullConversationHeadersOnly.length - 1],
              p = h ? e.data.conversationMap[h.bubbleId] : void 0;
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to hydrate authoritative conversation state", u instanceof Error ? u : void 0, {
              agentId: t,
              latestOffsetKey: n.getLatestOffsetKey(),
              stateTurnCount: d?.turns.length,
              headerCount: e.data.fullConversationHeadersOnly.length,
              lastBubbleIsOptimistic: p?.isOptimistic === !0
            });
            const f = u instanceof Error && u.message.length > 0 ? u.message : String(u);
            e.data.conversationLoadError !== f && e.setData("conversationLoadError", f);
          } finally {
            o && r.hydrationInProgress === o && delete r.hydrationInProgress, this._recordCloudAgentStreamHydrationOutcome({
              agentId: t,
              outcome: l ?? "failed",
              durationMs: Date.now() - c,
              waitedForExistingHydration: a,
              stateTurnCount: n.conversationState.value?.turns.length,
              cloudAgentStatus: this._getCloudAgentStatus(t),
              stateCursor: n.getConversationStateOffsetKey?.(),
              lastAppliedOffsetKey: r.lastAppliedInteractionUpdateOffsetKey,
              hasBaselineFingerprint: r.lastHydratedTranscript !== void 0,
              handleStatus: e.data?.status,
              headerCount: e.data?.fullConversationHeadersOnly?.length
            });
          }
        }
        _recordCloudAgentStreamHydrationOutcome(t) {
          const e = {
            outcome: t.outcome,
            waitedForExistingHydration: String(t.waitedForExistingHydration),
            hasState: String(t.stateTurnCount !== void 0),
            cloudAgentStatus: t.cloudAgentStatus === void 0 ? "unknown" : String(t.cloudAgentStatus)
          };
          this.metricsService.increment({
            stat: "cloud_agent.stream_hydration",
            tags: e
          }), this.metricsService.distribution({
            stat: "cloud_agent.stream_hydration.duration_ms",
            value: t.durationMs,
            tags: e
          });
          const n = {
            agentId: t.agentId,
            outcome: t.outcome,
            durationMs: t.durationMs,
            waitedForExistingHydration: t.waitedForExistingHydration,
            stateTurnCount: t.stateTurnCount,
            cloudAgentStatus: t.cloudAgentStatus
          };
          if (t.outcome === "failed") {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: cloud agent stream hydration outcome", n);
            return;
          }
          t.outcome === "skipped_live_ahead" && this.structuredLogService.info?.("cloud_agents", "CloudAgentRepository: cloud agent stream hydration skipped; live lane ahead of snapshot", {
            ...n,
            stateCursor: t.stateCursor,
            lastAppliedOffsetKey: t.lastAppliedOffsetKey,
            hasBaselineFingerprint: t.hasBaselineFingerprint,
            handleStatus: t.handleStatus,
            headerCount: t.headerCount
          });
        }