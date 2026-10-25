_resolveEffectiveProjectWorkerManager(e) {
          const t = e.managerAgentId?.trim();
          if (t === void 0) return t;
          const n = this._projectWorkerMembership.isAuthoritativeMember(t, e.bcId);
          return n === void 0 || n ? t : void 0;
        }
        _recordCloudSubagentCompletionDelivery(e, t, n) {
          const i = t.trim();
          if (i.length === 0 || !Im(i)) return;
          const r = this._findKnownCloudAgent(i),
            s = this._resolveCloudSubagentParent(i, r);
          s === void 0 || e.trim() !== s.parentComposerId || this._cloudSubagentCompletionLedger.recordDelivery(i, {
            parentToolCallId: r?.source === Rc.AS_SUBAGENT_FROM_CLOUD ? n?.trim() || s.parentToolCallId : void 0,
            observedTurns: this._getLatestCloudSubagentCompletedTurns(i)
          });
        }
        _isCloudSubagentWakeupHydrationExhausted(e) {
          const t = this._cloudSubagentWakeupHydration.get(e);
          return t !== void 0 && !t.inFlight && t.finalMessage === void 0 && t.attempts >= Rar;
        }
        _hydrateCloudSubagentFinalMessageForWakeup(e) {
          const t = this._cloudSubagentWakeupHydration.get(e);
          if (t !== void 0 && (t.inFlight || t.finalMessage !== void 0 || t.attempts >= Rar)) return;
          const n = t ?? {
            attempts: 0,
            inFlight: !1
          };
          n.attempts += 1, n.inFlight = !0, this._cloudSubagentWakeupHydration.set(e, n);
          const i = zn();
          (async () => {
            try {
              const o = (await (await this.aiService.backgroundComposerClient()).getTurnSummaryBackgroundComposer(new xho({
                bcId: e
              }), {
                headers: od(i)
              })).summary.slice(0, fYh).trim();
              o.length > 0 && (n.finalMessage = o);
            } catch (r) {
              S8_(r) && (n.attempts = Rar), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch cloud subagent turn summary for parent wakeup", {
                bcId: e,
                requestId: i,
                attempts: n.attempts,
                error: r instanceof Error ? r : void 0
              });
            } finally {
              n.inFlight = !1;
            }
            this._cloudSubagentWakeupHydration.get(e) !== n || !this._findKnownCloudAgent(e) || this._projectKnownCloudSubagentLifecycle(e);
          })();
        }
        async _pollInProgressLoadableSubagentStatuses(e) {
          if (this._updatesStreamHealthy && e?.force !== !0) return;
          const t = [];
          for (const i of this._loadableSubagents.values()) (Htr(i.source) || this._cloudSubagentLeases.has(i.bcId, "header") && this._isCoveredByUpdatesStream(i)) && mT(i.status) && t.push(i.bcId);
          if (t.length === 0) return;
          let n = t;
          if (t.length > dUn) {
            const i = (this._loadableSubagentStatusPollCursor ?? 0) % t.length;
            n = [...t.slice(i), ...t.slice(0, i)].slice(0, dUn), this._loadableSubagentStatusPollCursor = (i + dUn) % t.length;
          }
          for (const i of n) this._ensureLoadableSubagentHeaderStreamConsumer(i);
          await this._refreshLoadableSubagentRowsInOrder(n);
        }
        _syncLoadableSubagentOutagePoll() {
          if (!this._wantsLoadableSubagentOutagePoll()) {
            this._loadableSubagentOutagePoll?.clear();
            return;
          }
          this._loadableSubagentOutagePoll.value === void 0 && (this._loadableSubagentOutagePoll.value = nl(() => {
            this._loadableSubagentOutagePoll.clear(), this._pollInProgressLoadableSubagentStatuses().catch(e => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Loadable subagent outage poll failed", {
                error: e instanceof Error ? e : void 0
              });
            }).finally(() => this._syncLoadableSubagentOutagePoll());
          }, Math.max(xar, this._remainingCloudAgentListBackoffMs())));
        }
        _wantsLoadableSubagentOutagePoll() {
          if (this._updatesStreamHealthy || this.hostService?.hasFocus !== !0 || !this._isUpdatesStreamArmed()) return !1;
          for (const e of this._loadableSubagents.values()) if (mT(e.status) && this._cloudSubagentLeases.has(e.bcId, "header") && this._isCoveredByUpdatesStream(e)) return !0;
          return !1;
        }
        _needsLoadableSubagentRowRefetch(e) {
          return this._loadableSubagents.has(e);
        }
        _noteStreamRowWrite(e, t) {
          const n = this._loadableSubagents?.get(e);
          if (n === void 0 || t === void 0 || n.name === t.name && n.status === t.status) return;
          const i = this._ensurePerAgent(e);
          i.streamRowWrites = (i.streamRowWrites ?? 0) + 1;
        }
        _applyLoadableSubagentMetadataChange(e) {
          const t = e.updatedAtMs > 0n ? Number(e.updatedAtMs) : void 0,
            n = this._loadableSubagents.get(e.bcId)?.rowUpdatedAtMs;
          t !== void 0 && (n === void 0 || t > n) && this._patchLoadableSubagent(e.bcId, {
            rowUpdatedAtMs: t
          }), this._scheduleLoadableSubagentRowRefetch(e.bcId);
        }
        _scheduleLoadableSubagentRowRefetch(e) {
          this._needsLoadableSubagentRowRefetch(e) && (this._loadableSubagentRowRefetches.add(e), this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads.delete(e), this._drainLoadableSubagentRowRefetchesAfter(this._updatesStreamConfigMs("reconcile_delay_ms")));
        }
        _requeueMovedLoadableSubagentRows(e) {
          let t = !1;
          for (const n of e) {
            if (!this._needsLoadableSubagentRowRefetch(n)) {
              this._loadableSubagentRowMovedRereads.delete(n);
              continue;
            }
            const i = (this._loadableSubagentRowMovedRereads.get(n) ?? 0) + 1;
            this._loadableSubagentRowMovedRereads.set(n, i), this._loadableSubagentRowRefetches.add(n), i <= SYh && (t = !0);
          }
          return t;
        }
        _drainStrandedLoadableSubagentRowRefetches() {
          !this._loadableSubagentRowRefetchPending && this._loadableSubagentRowRefetches.size > 0 && this._drainLoadableSubagentRowRefetchesAfter(0);
        }
        _drainLoadableSubagentRowRefetchesAfter(e) {
          if (this._loadableSubagentRowRefetchPending || this._store.isDisposed) return;
          this._loadableSubagentRowRefetchPending = !0;
          const t = this._loadableSubagentRowRefetchGeneration,
            n = () => t === this._loadableSubagentRowRefetchGeneration;
          this._loadableSubagentRowRefetchTimer.value = nl(async () => {
            let i;
            const r = new Set();
            try {
              for (; n() && this._loadableSubagentRowRefetches.size > 0;) await this._refetchLoadableSubagentRows(t, r);
              n() && (this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !1);
            } catch (o) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Loadable subagent metadata refetch failed", {
                error: o instanceof Error ? o : void 0
              }), n() && (i = this._loadableSubagentRowRefetchRetryDelayMs(o));
            } finally {
              n() && (this._loadableSubagentRowRefetchPending = !1);
            }
            const s = n() && this._requeueMovedLoadableSubagentRows(r);
            i !== void 0 ? this._drainLoadableSubagentRowRefetchesAfter(i) : s && this._drainLoadableSubagentRowRefetchesAfter(this._updatesStreamConfigMs("reconcile_delay_ms"));
          }, e);
        }
        _resetLoadableSubagentRowRefetches() {
          this._loadableSubagentRowRefetchGeneration++, this._loadableSubagentRowRefetchTimer?.clear(), this._loadableSubagentRowRefetches?.clear(), this._loadableSubagentRowRefetchPending = !1, this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads?.clear();
        }
        _loadableSubagentRowRefetchRetryDelayMs(e) {
          if (this._loadableSubagentRowRefetchRetriesSpent) return;
          if (this._loadableSubagentRowRefetchFailures++, this._loadableSubagentRowRefetchFailures > yYh) {
            this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !0;
            return;
          }
          const t = this._updatesStreamConfigMs("reconcile_delay_ms") * 2 ** this._loadableSubagentRowRefetchFailures,
            n = jnt(e) ? bko(e) ?? OBn : 0;
          return Math.max(t * (1 + Math.random() * .3), n);
        }
        async _refetchLoadableSubagentRows(e, t) {
          const n = [...this._loadableSubagentRowRefetches].slice(0, dUn);
          for (const s of n) this._loadableSubagentRowRefetches.delete(s);
          const i = n.filter(s => this._needsLoadableSubagentRowRefetch(s));
          if (i.length === 0) return;
          this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.row_refetch",
            value: i.length,
            tags: {
              holder: "loadable"
            }
          });
          let r;
          try {
            r = await this._refreshLoadableSubagentRowsInOrder(i, {
              writeRow: !0
            });
          } catch (s) {
            if (e === this._loadableSubagentRowRefetchGeneration) for (const o of i) this._loadableSubagentRowRefetches.add(o);
            throw s;
          }
          for (const s of i) r.moved.includes(s) ? t.add(s) : r.stale.includes(s) || (t.delete(s), this._loadableSubagentRowMovedRereads.delete(s));
          if (r.stale.length > 0) {
            if (e === this._loadableSubagentRowRefetchGeneration) for (const s of r.stale) this._loadableSubagentRowRefetches.add(s);
            throw new Error("Loadable subagent metadata refetch read rows older than their clock");
          }
        }
        _refreshLoadableSubagentRowsInOrder(e, t) {
          const n = this._loadableSubagentRowRefreshes.then(() => this._refreshLoadableSubagentRows(e, t));
          return this._loadableSubagentRowRefreshes = n.then(() => {}, () => {}), n;
        }
        async _refreshLoadableSubagentRows(e, t) {
          const n = new Map(e.map(p => [p, this._loadableSubagents.get(p)?.rowUpdatedAtMs])),
            i = new Map(e.map(p => [p, this._perAgentState(p)?.streamRowWrites])),
            r = this._cloudAgentListSnapshots.captureScope(),
            s = zn(),
            o = this._listRpcTimeoutMsOverride ?? mrt,
            a = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new Btt({
              bcIds: [...e],
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: od(s),
              signal: AbortSignal.timeout(o),
              timeoutMs: o
            });
          if (!this._cloudAgentListSnapshots.isCurrentScope(r) || this.cursorAuthenticationService.getTeamId() !== r.selectedTeamId) return {
            moved: [],
            stale: []
          };
          const c = [],
            l = [],
            u = this.cursorAuthenticationService.getCurrentAuthId?.();
          let h = !1;
          for (const p of a.composers) {
            const g = p.composer,
              f = g?.bcId,
              v = f !== void 0 ? this._loadableSubagents.get(f) : void 0;
            if (!g || !f || v === void 0) continue;
            const b = v.rowUpdatedAtMs;
            if (b !== n.get(f) || this._perAgentState(f)?.streamRowWrites !== i.get(f)) {
              c.push(f);
              continue;
            }
            if (b !== void 0 && g.updatedAtMs !== void 0 && b > g.updatedAtMs) {
              l.push(f);
              continue;
            }
            if (t?.writeRow === !0) {
              const [D] = aUn(this.storageService, u, [J1t(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(g, v)))]);
              this._patchLoadableSubagent(f, D), this._syncLoadedAgentFromListedRow({
                agent: D,
                previousAgent: v
              }), h = !0;
            }
            const y = g.name?.trim();
            y && this._applyStreamedCloudAgentName(f, y);
            const w = g.lastMessageActivityAtMs,
              E = w !== void 0 ? {
                lastMessageActivityAtMs: w
              } : {};
            this._patchLoadableSubagent(f, {
              isUnread: this._applyPendingReadOverride?.({
                ...v,
                isUnread: g.isUnread,
                ...E
              }).isUnread ?? g.isUnread,
              ...E,
              ...(g.updatedAtMs !== void 0 ? {
                rowUpdatedAtMs: g.updatedAtMs
              } : {})
            });
            const x = this._ensurePerAgent(f),
              {
                status: A
              } = this._resolveAuthoritativeBackgroundComposerStatus(f, g.status),
              M = iDo(g.workflowStatus);
            this._setLocalBackgroundComposerStatus(x, A, {
              workflowStatus: M,
              isArchived: g.isArchived === !0
            }), this._wakeTerminalParkIfRowResumed?.(f, {
              status: A,
              workflowStatus: M,
              isKilled: g.isKilled,
              rowUpdatedAtMs: g.updatedAtMs,
              isArchived: g.isArchived
            }), this._projectKnownCloudSubagentLifecycle(f);
          }
          return h && this._managerPrSource.refreshSubscribedIfStale(), {
            moved: c,
            stale: l
          };
        }
        _buildParentTaskKickoffPromptForCloudSubagent(e) {
          const t = e.cloudSubagentParent?.parentAgentId?.trim();
          if (!t) return;
          const n = this.composerDataService.getHandleIfLoaded(t);
          return j6_({
            parentHandle: n,
            subagentComposerId: e.bcId,
            parentToolCallId: e.cloudSubagentParent?.parentToolCallId
          });
        }
        _seedCloudSubagentKickoffPromptIfMissing(e, t, n = this._findKnownCloudAgent(e)) {
          if (!n?.cloudSubagentParent?.parentAgentId?.trim() || n.source === Rc.AS_SUBAGENT_FROM_CLOUD) return;
          const i = xl(t.data);
          if (k8_({
            conversationMap: i.conversationMap,
            conversationHeaders: i.fullConversationHeadersOnly
          })) return;
          const r = IVh(this._buildParentTaskKickoffPromptForCloudSubagent(n));
          if (r.kickoffMessageId === void 0) return;
          const s = new Set(t.data.fullConversationHeadersOnly.map(a => a.bubbleId)),
            o = r.existingConversationHeaders.filter(a => !s.has(a.bubbleId));
          o.length !== 0 && bh(() => {
            t.setData("conversationMap", {
              ...r.existingConversationMap,
              ...t.data.conversationMap
            }), t.setData("fullConversationHeadersOnly", [...o, ...t.data.fullConversationHeadersOnly]);
          });
        }
        _projectKnownCloudSubagentLifecycle(e) {
          const t = this._findKnownCloudAgent(e);
          t && this._projectCloudSubagentLifecycle(t);
        }
        async _ensureActiveStreamAttachedForRecovery(e) {
          const t = this._perAgentState(e)?.loadedAgent,
            n = t?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(e);
          if (!n) return;
          (await this._loadIntoExistingHandle(e, n, {
            isCurrent: () => t === void 0 || this._perAgentState(e)?.loadedAgent === t
          }))?.dispose();
        }
        async _loadIntoExistingHandle(e, t, n) {
          const i = n?.isCurrent ?? (() => !0),
            r = await this._findOrFetchKnownCloudAgent(e);
          if (!i()) return;
          if (!r) throw new Error(`Cloud agent not found: ${e}`);
          const s = this._perAgentState(e)?.preserveMigrationConversationUntilTurnsPresent === !0,
            o = t.data.fullConversationHeadersOnly,
            a = [];
          for (let b = o.length - 1; b >= 0 && t.data.conversationMap[o[b].bubbleId]?.isOptimistic === !0; b--) a.unshift(o[b]);
          this._beginCloudAgentStreamAcquisition(e);
          let c;
          try {
            c = await this._backend.load(e, () => {});
          } finally {
            this._endCloudAgentStreamAcquisition(e);
          }
          if (!c) throw new Error(`Failed to load cloud agent: ${e}`);
          if (!i()) return;
          const l = this._perAgentState(e);
          l && (delete l.lastHydratedTranscript, delete l.lastHydratedEventNotificationUiEnabled, delete l.lastHydratedLastTurnPending);
          const u = {
            ...t.data.conversationMap
          };
          for (const [b, y] of Object.entries(c.conversationMap)) u[b] = y;
          const h = rM_({
              loadedHeaders: c.fullConversationHeadersOnly,
              existingHeaders: o,
              prunedOptimisticHeaders: a,
              preserveExistingHeaders: s
            }),
            p = t.data.capabilities;
          bh(() => {
            t.setData("conversationMap", u), t.setData("fullConversationHeadersOnly", h), t.setData("todos", c.todos), t.setData("conversationActionManager", c.conversationActionManager), t.setData("capabilities", c.capabilities), t.setData("conversationState", c.conversationState), c.conversationState && w3o(t, c.conversationState), t.setData("contextTokensUsed", c.contextTokensUsed), t.setData("contextTokenLimit", c.contextTokenLimit), t.setData("contextUsagePercent", c.contextUsagePercent), t.setData("promptTokenBreakdown", c.promptTokenBreakdown), t.setData("promptContextUsageTree", c.promptContextUsageTree), t.setData("conversationLoadError", c.conversationLoadError), c.latestCloudAgentTurnRequestId !== void 0 && t.setData("latestCloudAgentTurnRequestId", c.latestCloudAgentTurnRequestId);
          });
          const g = new Set(t.data.capabilities),
            f = p.filter(b => b instanceof Gq && !g.has(b));
          f.length > 0 && CKi(f);
          const v = await this._buildLoadedAgent(e, r, t);
          if (!i()) {
            v.dispose();
            return;
          }
          return v;
        }
        recordPendingCloudModelOverride(e, t) {
          t !== void 0 && this._pendingModelOverrides.record(e, t);
        }
        _applyCloudModelConfigToHandle(e, t, n) {
          const i = this._pendingModelOverrides.get(e);
          if (i !== void 0) {
            if (!C8_(i, n)) {
              this.modelConfigService.setModelConfigForComposer(t, {
                ...i,
                useExperimentalModelOptOut: n.useExperimentalModelOptOut === !0 ? !0 : void 0
              }, "background-composer");
              return;
            }
            this._pendingModelOverrides.clear(e);
          }
          this.modelConfigService.setModelConfigForComposer(t, n, "background-composer");
        }
        async _buildLoadedAgent(e, t, n, i) {
          return this._createLoadedAgentReference(await this._buildLoadedAgentCore(e, t, n, i));
        }
        async _buildLoadedAgentCore(e, t, n, i) {
          const r = this._resolveAuthoritativeCloudAgent?.(t, this._getCloudAgentStatus?.(e)) ?? t;
          SFh(n), c3o(n, r), rUn(n, r), ZOo(n, r.cloudSubagentParent), ijh(n, r.sideChatInfo), this._seedCloudSubagentKickoffPromptIfMissing?.(e, n, r);
          const s = this._ensurePerAgent(e),
            o = s?.loadedAgent,
            a = this.modelConfigService.getAvailableDefaultModels();
          let c = $4_(r.modelDetails, a);
          if (c = H4_(r.requestedModel, a) ?? c, c && (c = {
            ...c,
            ...(r.useExperimentalModelOptOut === !0 ? {
              useExperimentalModelOptOut: !0
            } : {})
          }), o && !o.isDisposed) {
            c && this._applyCloudModelConfigToHandle(e, n, c), o.agentEnvironment instanceof Yzt && this._syncLoadedAgentSlashDiscoveryGitRef(o, r.branchName);
            const D = o.setBackgroundComposerData;
            if (D) {
              this._updateLoadedAgentLifecycleFromListStream(e, o, {
                status: r.status,
                isKilled: r.isKilled,
                workflowStatus: r.workflowStatus,
                rowUpdatedAtMs: r.rowUpdatedAtMs,
                isArchived: r.isArchived
              }), (r.hasStartedVm || o.backgroundComposerData?.hasStartedVm === !0) && D("hasStartedVm", !0), D("name", r.name), D("branchName", r.branchName), D("updatedAt", r.updatedAt), D("modelDetails", r.modelDetails), D("isLoaded", !0);
              const O = fFh(r);
              D("diffStats", O), D("cachedFileCount", O?.totalFiles);
            }
            const L = this._backend.activeStreams.get(e);
            return o.attachStream(L), L && (this._clearLoadableSubagentHeaderStreamConsumer(e), this._rebindInteractionUpdateConsumer(e, n, L), this._startPostAttachPipeline(e, n, L)), this._prStatePoller.start(e), this._projectCloudSubagentLifecycle?.(r), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(e), o;
          }
          c && this._applyCloudModelConfigToHandle(e, n, c);
          const l = Date.now(),
            u = this._getOrCreateHeaderForAgent(r);
          Sye(n, !1);
          const h = this._isParkedMainBotTurnOver?.(e, r.workflowStatus) === !0;
          vFh(r) === "in_progress" && n.data.status !== "generating" && !h && (n.setData("status", "generating"), !this._hasServerAgentList && this._cloudAgents?.some(D => D.bcId === e) === !0 && this._generatingOnlyFromCachedList?.add(e)), this._syncFromHandle(e), eYe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.header_sync",
            startTimeMs: l,
            endTimeMs: Date.now()
          });
          const p = Date.now(),
            g = this._backend.activeStreams.get(e);
          this.structuredLogService?.info?.("cloud_agents", "CloudAgentRepository: building loaded cloud agent", {
            agentId: e,
            cloudAgentStatus: r.status,
            handleReused: n.data.fullConversationHeadersOnly.length > 0,
            handleHeaderCount: n.data.fullConversationHeadersOnly.length,
            handleStatus: n.data.status,
            hadActiveStream: g !== void 0,
            streamConnected: g?.connected.value ?? !1,
            inheritedHeaderOnlyStream: s?.loadableSubagentHeaderStreamConsumer !== void 0
          });
          const f = n.data.status === "generating" || mT(r.status);
          g && (this._clearLoadableSubagentHeaderStreamConsumer(e), this._startInteractionUpdateConsumer(e, n, g));
          const v = this._backend.placeholderResolvers.get(e);
          if (v) {
            const D = Nzh(v, n, this._handleManager);
            n.setData("onPlaceholderDisplayed", () => D);
          }
          eYe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.stream_wiring",
            startTimeMs: p,
            endTimeMs: Date.now()
          });
          const b = Date.now(),
            y = this._createWorkspaceFactory(e, t.workspaceRootPath, t.privateWorkspaceIdentifier, r),
            w = gB(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
            E = this._createCloudAgentEnvironment(w, {
              workspaceFactory: y,
              launchContext: {
                agentId: e,
                gitRef: r.branchName
              }
            }),
            x = this._newPrivateWorkerBranchGate(r, n, y);
          this._setPrivateWorkerBranchGateForAgent(e, x);
          const A = () => this.aiService.backgroundComposerSyncClient,
            M = new kFo({
              agentId: e,
              header: u,
              workspaceFactory: y,
              composerDataHandle: n,
              agentEnvironment: E,
              privateWorkerBranchGate: x,
              backgroundComposerDataSource: r,
              planHandler: this._createCloudAgentPlanHandler({
                agentId: e,
                conversationState: u.conversationState,
                workspaceFactory: y
              }),
              stream: g,
              getBackgroundComposerClient: A,
              composerDataService: this.composerDataService,
              structuredLogService: this.structuredLogService,
              abortCallbacks: this._buildAbortCallbacks(e),
              callbacks: {
                startPullRequestStateBurst: D => this._prStatePoller.startBurst(e, D),
                refreshPullRequestStateNow: D => this._prStatePoller.refreshNow(e, D),
                triggerReconnect: async () => {
                  await this._recoverLoadedAgentStreamIfNeeded(e, "load_selected");
                },
                onDispose: D => this._onLoadedAgentDisposed(e, D),
                ensureActiveStreamAttachedForRecovery: this._ensureActiveStreamAttachedForRecovery?.bind(this, e) ?? (async () => {})
              }
            });
          return eYe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.env_construct",
            startTimeMs: b,
            endTimeMs: Date.now()
          }), this._loadedAgentMap.register(e, M), S3o(this._ensurePerAgent(e), M.composerDataHandle), this._settleParkedMainBotComposer?.(e, M.composerDataHandle, r.workflowStatus), this._resolvePendingCloudAgentLoadWaiters?.(e, M), g === void 0 && f && this._recoverLoadedAgentStreamIfNeeded?.(e, "rebuilt_without_stream"), this._attachLoadedAgentPrStateChangeListener(e, M), this._hydratePendingCreationQueueStateAfterLoad(e).catch(D => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to hydrate pending followup queue", {
              agentId: e,
              error: D instanceof Error ? D : void 0
            });
          }), this._prStatePoller.start(e), this._projectCloudSubagentLifecycle?.(r), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(e), M;
        }
        _registerOptimisticLoadedAgent(e, t, n, i, r, s) {
          const o = this._ensurePerAgent(e);
          o.createdInThisWindow = !0, o.pendingCreationQueueState = {
            isCreating: !0,
            queueSnapshot: [...(n.data.queueItems ?? [])],
            submitNowItems: [],
            creationAbortController: i
          }, this._persistPendingCreationQueueState(e);
          const a = this._getOrCreateHeaderForAgent(t);
          this._syncFromHandle(e);
          const c = s ?? t.privateWorkspaceIdentifier,
            l = this._createWorkspaceFactory(e, t.workspaceRootPath, c, t),
            u = gB(t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : [])),
            h = this._createCloudAgentEnvironment(u, {
              workspaceFactory: l,
              launchContext: {
                agentId: e,
                gitRef: t.branchName
              }
            }),
            p = this._newPrivateWorkerBranchGate(t, n, l, c);
          this._setPrivateWorkerBranchGateForAgent(e, p);
          const g = new kFo({
            agentId: e,
            header: a,
            workspaceFactory: l,
            composerDataHandle: n,
            agentEnvironment: h,
            privateWorkerBranchGate: p,
            backgroundComposerDataSource: t,
            planHandler: this._createCloudAgentPlanHandler({
              agentId: e,
              conversationState: a.conversationState,
              workspaceFactory: l
            }),
            stream: void 0,
            getBackgroundComposerClient: r,
            composerDataService: this.composerDataService,
            structuredLogService: this.structuredLogService,
            abortCallbacks: this._buildAbortCallbacks(e, i),
            callbacks: {
              startPullRequestStateBurst: f => this._prStatePoller.startBurst(e, f),
              refreshPullRequestStateNow: f => this._prStatePoller.refreshNow(e, f),
              triggerReconnect: async () => {
                await this._recoverLoadedAgentStreamIfNeeded(e, "load_selected");
              },
              onDispose: f => this._onLoadedAgentDisposed(e, f),
              ensureActiveStreamAttachedForRecovery: this._ensureActiveStreamAttachedForRecovery?.bind(this, e) ?? (async () => {})
            }
          });
          return this._loadedAgentMap.register(e, g), this._resolvePendingCloudAgentLoadWaiters?.(e, g), this._attachLoadedAgentPrStateChangeListener(e, g), c !== void 0 && g.workspaceFactory.load(P1.Git).catch(() => {}), this.composerDataService.loadComposerCapabilities(n), SFh(n), g;
        }
        _onLoadedAgentDisposed(e, t) {
          const n = this._perAgentState(e),
            i = n?.pendingWorkspaceLoadRejectors,
            r = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${e}`);
          t !== void 0 && (i?.get(t.workspaceFactory)?.(r), i?.delete(t.workspaceFactory), n?.turnWindowPageHold?.loadedAgent === t && delete n.turnWindowPageHold, n?.turnWindowPagesWithoutScrollInput?.loadedAgent === t && delete n.turnWindowPagesWithoutScrollInput);
          const s = n?.loadedAgent;
          if (t !== void 0 && s !== t) {
            this._recordLoadedAgentDisposed?.(e, t, {
              ownedSlot: !1,
              acquisitionInFlight: !1,
              heldHeaderOnlyStream: !1
            });
            return;
          }
          if (this._noteSubmitNowGapsStillMissing?.(e, "agent_unloaded"), this._clearForceSubmitStreamGate(e), n) {
            for (const l of i?.values() ?? []) l(r);
            i?.clear(), Mk(n.connectionReadinessRetry, n.optimisticStatusTransitionExpiry, n.optimisticWorkspaceReference, n.resolvedWorkspaceConnectionListener, n.resolvedWorkspaceReference, n.noRepoWorkspaceReference), delete n.connectionReadinessRetry, delete n.optimisticStatusTransitionExpiry, n.postAttachPipelineToken = (n.postAttachPipelineToken ?? 0) + 1, delete n.hydrationInProgress, delete n.lastHydratedTranscript, delete n.lastAppliedInteractionUpdateOffsetKey, delete n.lastHydratedEventNotificationUiEnabled, delete n.lastHydratedLastTurnPending, delete n.preserveMigrationConversationUntilTurnsPresent, delete n.pendingResubmit, delete n.optimisticWorkspaceReference, delete n.resolvedWorkspaceConnectionListener, delete n.resolvedWorkspaceReference, delete n.noRepoWorkspaceReference, delete n.maybeStartWorkspaceConnection, delete n.retargetWorkspaceRoot, delete n.optimisticStatusTransition, delete n.optimisticParkedFollowupWorkflowStatus, delete n.optimisticSteerBubbleIds, delete n.inFlightQueueAdds, delete n.inFlightQueueDispatches, delete n.pendingClientFollowupBubbleIds;
            for (const l of n.mcpAuthAbortControllers?.values() ?? []) l.abort();
            n.mcpAuthAbortControllers?.clear();
            for (const l of n.connectScmAbortControllers?.values() ?? []) l.abort();
            n.connectScmAbortControllers?.clear(), n.mcpAuthQueryIds?.clear(), n.mcpAuthQueryInstalledAtMs?.clear(), n.mcpAuthSubmitsInFlight?.clear(), n.mcpAuthSweptQueryIds?.clear(), n.mcpAuthRowSawPendingToolCallIds?.clear(), n.loadedAgent?.composerDataHandle.setData("onPlaceholderDisplayed", void 0);
            const c = n.loadedAgent?.composerDataHandle;
            c !== void 0 && qTe(c, n, []);
          }
          this._dropQueueEditLease(e), this._persistPendingCreationQueueState(e), n && (n.pendingCreationQueueState?.isCreating !== !0 && delete n.pendingCreationQueueState, delete n.loadedAgent, delete n.participantsByUserId, delete n.privateWorkerBranchGate, Mk(n.interactionConsumer, n.syncDisposable, n.loadableSubagentHeaderStreamConsumer, n.loadedAgentIdleListener, n.loadedAgentPrStateChangeListener), delete n.interactionConsumer, delete n.syncDisposable, delete n.loadableSubagentHeaderStreamConsumer, delete n.loadedAgentIdleListener, delete n.loadedAgentPrStateChangeListener), this._dropUnownedLoadableSubagentHeader(e), (this._loadableSubagents?.has(e) === !0 || this._projectedCloudSubagentStatus?.has(e) === !0) && this._captureReleasedCloudSubagentStreamFacts(e);
          const o = (this._inFlightCloudAgentStreamAcquisitions?.get(e) ?? 0) > 0;
          o || (this._backend.disposeAgentStream(e), this._backend.disposeChatBlobStore(e), this._retireLoadableSubagentState?.(e)), this._prStatePoller.pause(e);
          let a = !1;
          !o && this._shouldHoldLoadableSubagentHeaderStream?.(e) === !0 && (this._ensureLoadableSubagentHeaderStreamConsumer(e), a = !0), this._recordLoadedAgentDisposed?.(e, t, {
            ownedSlot: !0,
            acquisitionInFlight: o,
            heldHeaderOnlyStream: a
          });
        }
        _recordLoadedAgentDisposed(e, t, n) {
          const i = t?.disposeReason ?? "unknown",
            r = t?.backgroundComposerData?.status ?? this._getCloudAgentStatus(e),
            s = t?.isWorkflowInProgress ?? mT(r);
          this.metricsService?.increment({
            stat: "cloud_agent.loaded_agent_disposed",
            tags: {
              reason: i,
              workflowInProgress: String(s),
              ownedSlot: String(n.ownedSlot),
              heldHeaderOnlyStream: String(n.heldHeaderOnlyStream)
            }
          }), !(!s || !n.heldHeaderOnlyStream) && this.structuredLogService?.info?.("cloud_agents", "CloudAgentRepository: running agent stream handed to header-only consumer after dispose", {
            agentId: e,
            reason: i,
            acquisitionInFlight: n.acquisitionInFlight,
            cloudAgentStatus: r
          });
        }
        _buildAgentReferenceCallbacks() {
          return {
            submitMessage: (t, n, i) => this._submitMessageForAgent(t, n, i),
            getQueueItems: t => this._getQueueItemsForAgent(t),
            removeFromQueue: (t, n) => this._removeFromQueueForAgent(t, n),
            updateQueueItem: (t, n, i) => this._updateQueueItemForAgent(t, n, i),
            setQueueItemEditing: ({
              agentId: t,
              queueItemId: n,
              editing: i
            }) => this._setQueueItemEditingForAgent(t, n, i),
            submitQueueItemNow: (t, n) => this._dispatchQueueItemNowForAgent(t, n),
            isQueueSteeringAvailable: t => this._isQueueSteeringAvailableForAgent(t),
            promoteQueueItemToSteer: (t, n) => this._dispatchQueueItemToSteerForAgent(t, n),
            reorderQueue: (t, n, i, r) => this._reorderQueueForAgent(t, n, i, r),
            createPullRequest: (t, n) => this._createPullRequestForAgent(t, n),
            markAsReady: (t, n) => this._markPullRequestReadyForAgent(t, n),
            merge: (t, n, i, r) => this._mergePullRequestForAgent(t, n, i, r),
            submitPendingQuestionnaire: (t, n, i) => this._submitPendingQuestionnaireForAgent(t, n, i),
            skipPendingQuestionnaire: (t, n) => this._skipPendingQuestionnaireForAgent(t, n),
            acceptCloudMcpAuth: (t, n) => this._acceptCloudMcpAuthForAgent({
              agentId: t,
              toolCallId: n
            }),
            skipCloudMcpAuth: (t, n) => this._skipCloudMcpAuthForAgent({
              agentId: t,
              toolCallId: n
            }),
            acceptCloudConnectScm: (t, n) => this._acceptCloudConnectScmForAgent({
              agentId: t,
              toolCallId: n
            }),
            skipCloudConnectScm: (t, n) => this._skipCloudConnectScmForAgent({
              agentId: t,
              toolCallId: n
            }),
            getLiveLoadedAgent: t => {
              const n = this._perAgentState(t)?.loadedAgent;
              return n && !n.isDisposed ? n : void 0;
            },
            notifyUserIntentFailed: () => this.notificationService.error("This agent session is no longer active. Reopen it and try again.")
          };
        }
        _getPrUrlForAgent(e) {
          const t = this._perAgentState(e)?.loadedAgent,
            n = t?.pullRequestState.value,
            i = n?.type === "resolved" ? n.value?.prUrl?.trim() : void 0;
          if (i) return i;
          const r = t?.header.prUrl.value?.trim();
          if (r) return r;
          const s = this._cloudAgents.find(o => o.bcId === e)?.prUrl?.trim();
          if (s) return s;
        }