_resolveEffectiveProjectWorkerManager(t) {
          const e = t.managerAgentId?.trim();
          if (e === void 0) return e;
          const n = this._projectWorkerMembership.isAuthoritativeMember(e, t.bcId);
          return n === void 0 || n ? e : void 0;
        }
        _recordCloudSubagentCompletionDelivery(t, e, n) {
          const i = e.trim();
          if (i.length === 0 || !wc(i)) return;
          const r = this._findKnownCloudAgent(i),
            s = this._resolveCloudSubagentParent(i, r);
          s === void 0 || t.trim() !== s.parentComposerId || this._cloudSubagentCompletionLedger.recordDelivery(i, {
            parentToolCallId: r?.source === Ll.AS_SUBAGENT_FROM_CLOUD ? n?.trim() || s.parentToolCallId : void 0,
            observedTurns: this._getLatestCloudSubagentCompletedTurns(i)
          });
        }
        _isCloudSubagentWakeupHydrationExhausted(t) {
          const e = this._cloudSubagentWakeupHydration.get(t);
          return e !== void 0 && !e.inFlight && e.finalMessage === void 0 && e.attempts >= Wfs;
        }
        _hydrateCloudSubagentFinalMessageForWakeup(t) {
          const e = this._cloudSubagentWakeupHydration.get(t);
          if (e !== void 0 && (e.inFlight || e.finalMessage !== void 0 || e.attempts >= Wfs)) return;
          const n = e ?? {
            attempts: 0,
            inFlight: !1
          };
          n.attempts += 1, n.inFlight = !0, this._cloudSubagentWakeupHydration.set(t, n);
          const i = xi();
          (async () => {
            try {
              const o = (await (await this.aiService.backgroundComposerClient()).getTurnSummaryBackgroundComposer(new KKa({
                bcId: t
              }), {
                headers: bh(i)
              })).summary.slice(0, fWf).trim();
              o.length > 0 && (n.finalMessage = o);
            } catch (r) {
              dv0(r) && (n.attempts = Wfs), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch cloud subagent turn summary for parent wakeup", {
                bcId: t,
                requestId: i,
                attempts: n.attempts,
                error: r instanceof Error ? r : void 0
              });
            } finally {
              n.inFlight = !1;
            }
            this._cloudSubagentWakeupHydration.get(t) !== n || !this._findKnownCloudAgent(t) || this._projectKnownCloudSubagentLifecycle(t);
          })();
        }
        async _pollInProgressLoadableSubagentStatuses(t) {
          if (this._updatesStreamHealthy && t?.force !== !0) return;
          const e = [];
          for (const i of this._loadableSubagents.values()) (nAi(i.source) || this._cloudSubagentLeases.has(i.bcId, "header") && this._isCoveredByUpdatesStream(i)) && DA(i.status) && e.push(i.bcId);
          if (e.length === 0) return;
          let n = e;
          if (e.length > SPi) {
            const i = (this._loadableSubagentStatusPollCursor ?? 0) % e.length;
            n = [...e.slice(i), ...e.slice(0, i)].slice(0, SPi), this._loadableSubagentStatusPollCursor = (i + SPi) % e.length;
          }
          for (const i of n) this._ensureLoadableSubagentHeaderStreamConsumer(i);
          await this._refreshLoadableSubagentRowsInOrder(n);
        }
        _syncLoadableSubagentOutagePoll() {
          if (!this._wantsLoadableSubagentOutagePoll()) {
            this._loadableSubagentOutagePoll?.clear();
            return;
          }
          this._loadableSubagentOutagePoll.value === void 0 && (this._loadableSubagentOutagePoll.value = $l(() => {
            this._loadableSubagentOutagePoll.clear(), this._pollInProgressLoadableSubagentStatuses().catch(t => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Loadable subagent outage poll failed", {
                error: t instanceof Error ? t : void 0
              });
            }).finally(() => this._syncLoadableSubagentOutagePoll());
          }, Math.max($fs, this._remainingCloudAgentListBackoffMs())));
        }
        _wantsLoadableSubagentOutagePoll() {
          if (this._updatesStreamHealthy || this.hostService?.hasFocus !== !0 || !this._isUpdatesStreamArmed()) return !1;
          for (const t of this._loadableSubagents.values()) if (DA(t.status) && this._cloudSubagentLeases.has(t.bcId, "header") && this._isCoveredByUpdatesStream(t)) return !0;
          return !1;
        }
        _needsLoadableSubagentRowRefetch(t) {
          return this._loadableSubagents.has(t);
        }
        _noteStreamRowWrite(t, e) {
          const n = this._loadableSubagents?.get(t);
          if (n === void 0 || e === void 0 || n.name === e.name && n.status === e.status) return;
          const i = this._ensurePerAgent(t);
          i.streamRowWrites = (i.streamRowWrites ?? 0) + 1;
        }
        _applyLoadableSubagentMetadataChange(t) {
          const e = t.updatedAtMs > 0n ? Number(t.updatedAtMs) : void 0,
            n = this._loadableSubagents.get(t.bcId)?.rowUpdatedAtMs;
          e !== void 0 && (n === void 0 || e > n) && this._patchLoadableSubagent(t.bcId, {
            rowUpdatedAtMs: e
          }), this._scheduleLoadableSubagentRowRefetch(t.bcId);
        }
        _scheduleLoadableSubagentRowRefetch(t) {
          this._needsLoadableSubagentRowRefetch(t) && (this._loadableSubagentRowRefetches.add(t), this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads.delete(t), this._drainLoadableSubagentRowRefetchesAfter(this._updatesStreamConfigMs("reconcile_delay_ms")));
        }
        _requeueMovedLoadableSubagentRows(t) {
          let e = !1;
          for (const n of t) {
            if (!this._needsLoadableSubagentRowRefetch(n)) {
              this._loadableSubagentRowMovedRereads.delete(n);
              continue;
            }
            const i = (this._loadableSubagentRowMovedRereads.get(n) ?? 0) + 1;
            this._loadableSubagentRowMovedRereads.set(n, i), this._loadableSubagentRowRefetches.add(n), i <= yWf && (e = !0);
          }
          return e;
        }
        _drainStrandedLoadableSubagentRowRefetches() {
          !this._loadableSubagentRowRefetchPending && this._loadableSubagentRowRefetches.size > 0 && this._drainLoadableSubagentRowRefetchesAfter(0);
        }
        _drainLoadableSubagentRowRefetchesAfter(t) {
          if (this._loadableSubagentRowRefetchPending || this._store.isDisposed) return;
          this._loadableSubagentRowRefetchPending = !0;
          const e = this._loadableSubagentRowRefetchGeneration,
            n = () => e === this._loadableSubagentRowRefetchGeneration;
          this._loadableSubagentRowRefetchTimer.value = $l(async () => {
            let i;
            const r = new Set();
            try {
              for (; n() && this._loadableSubagentRowRefetches.size > 0;) await this._refetchLoadableSubagentRows(e, r);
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
          }, t);
        }
        _resetLoadableSubagentRowRefetches() {
          this._loadableSubagentRowRefetchGeneration++, this._loadableSubagentRowRefetchTimer?.clear(), this._loadableSubagentRowRefetches?.clear(), this._loadableSubagentRowRefetchPending = !1, this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !1, this._loadableSubagentRowMovedRereads?.clear();
        }
        _loadableSubagentRowRefetchRetryDelayMs(t) {
          if (this._loadableSubagentRowRefetchRetriesSpent) return;
          if (this._loadableSubagentRowRefetchFailures++, this._loadableSubagentRowRefetchFailures > bWf) {
            this._loadableSubagentRowRefetchFailures = 0, this._loadableSubagentRowRefetchRetriesSpent = !0;
            return;
          }
          const e = this._updatesStreamConfigMs("reconcile_delay_ms") * 2 ** this._loadableSubagentRowRefetchFailures,
            n = zTt(t) ? hrl(t) ?? rIi : 0;
          return Math.max(e * (1 + Math.random() * .3), n);
        }
        async _refetchLoadableSubagentRows(t, e) {
          const n = [...this._loadableSubagentRowRefetches].slice(0, SPi);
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
            if (t === this._loadableSubagentRowRefetchGeneration) for (const o of i) this._loadableSubagentRowRefetches.add(o);
            throw s;
          }
          for (const s of i) r.moved.includes(s) ? e.add(s) : r.stale.includes(s) || (e.delete(s), this._loadableSubagentRowMovedRereads.delete(s));
          if (r.stale.length > 0) {
            if (t === this._loadableSubagentRowRefetchGeneration) for (const s of r.stale) this._loadableSubagentRowRefetches.add(s);
            throw new Error("Loadable subagent metadata refetch read rows older than their clock");
          }
        }
        _refreshLoadableSubagentRowsInOrder(t, e) {
          const n = this._loadableSubagentRowRefreshes.then(() => this._refreshLoadableSubagentRows(t, e));
          return this._loadableSubagentRowRefreshes = n.then(() => {}, () => {}), n;
        }
        async _refreshLoadableSubagentRows(t, e) {
          const n = new Map(t.map(h => [h, this._loadableSubagents.get(h)?.rowUpdatedAtMs])),
            i = new Map(t.map(h => [h, this._perAgentState(h)?.streamRowWrites])),
            r = this._cloudAgentListSnapshots.captureScope(),
            s = xi(),
            o = this._listRpcTimeoutMsOverride ?? EIt,
            a = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new YCt({
              bcIds: [...t],
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: bh(s),
              signal: AbortSignal.timeout(o),
              timeoutMs: o
            });
          if (!this._cloudAgentListSnapshots.isCurrentScope(r) || this.cursorAuthenticationService.getTeamId() !== r.selectedTeamId) return {
            moved: [],
            stale: []
          };
          const l = [],
            c = [],
            u = this.cursorAuthenticationService.getCurrentAuthId?.();
          let d = !1;
          for (const h of a.composers) {
            const p = h.composer,
              f = p?.bcId,
              g = f !== void 0 ? this._loadableSubagents.get(f) : void 0;
            if (!p || !f || g === void 0) continue;
            const _ = g.rowUpdatedAtMs;
            if (_ !== n.get(f) || this._perAgentState(f)?.streamRowWrites !== i.get(f)) {
              l.push(f);
              continue;
            }
            if (_ !== void 0 && p.updatedAtMs !== void 0 && _ > p.updatedAtMs) {
              c.push(f);
              continue;
            }
            if (e?.writeRow === !0) {
              const [I] = vPi(this.storageService, u, [$Kt(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(p, g)))]);
              this._patchLoadableSubagent(f, I), this._syncLoadedAgentFromListedRow({
                agent: I,
                previousAgent: g
              }), d = !0;
            }
            const b = p.name?.trim();
            b && this._applyStreamedCloudAgentName(f, b);
            const y = p.lastMessageActivityAtMs,
              S = y !== void 0 ? {
                lastMessageActivityAtMs: y
              } : {};
            this._patchLoadableSubagent(f, {
              isUnread: this._applyPendingReadOverride?.({
                ...g,
                isUnread: p.isUnread,
                ...S
              }).isUnread ?? p.isUnread,
              ...S,
              ...(p.updatedAtMs !== void 0 ? {
                rowUpdatedAtMs: p.updatedAtMs
              } : {})
            });
            const k = this._ensurePerAgent(f),
              {
                status: w
              } = this._resolveAuthoritativeBackgroundComposerStatus(f, p.status),
              T = ivl(p.workflowStatus);
            this._setLocalBackgroundComposerStatus(k, w, {
              workflowStatus: T,
              isArchived: p.isArchived === !0
            }), this._wakeTerminalParkIfRowResumed?.(f, {
              status: w,
              workflowStatus: T,
              isKilled: p.isKilled,
              rowUpdatedAtMs: p.updatedAtMs,
              isArchived: p.isArchived
            }), this._projectKnownCloudSubagentLifecycle(f);
          }
          return d && this._managerPrSource.refreshSubscribedIfStale(), {
            moved: l,
            stale: c
          };
        }
        _buildParentTaskKickoffPromptForCloudSubagent(t) {
          const e = t.cloudSubagentParent?.parentAgentId?.trim();
          if (!e) return;
          const n = this.composerDataService.getHandleIfLoaded(e);
          return Km0({
            parentHandle: n,
            subagentComposerId: t.bcId,
            parentToolCallId: t.cloudSubagentParent?.parentToolCallId
          });
        }
        _seedCloudSubagentKickoffPromptIfMissing(t, e, n = this._findKnownCloudAgent(t)) {
          if (!n?.cloudSubagentParent?.parentAgentId?.trim() || n.source === Ll.AS_SUBAGENT_FROM_CLOUD) return;
          const i = Jc(e.data);
          if (hv0({
            conversationMap: i.conversationMap,
            conversationHeaders: i.fullConversationHeadersOnly
          })) return;
          const r = bUf(this._buildParentTaskKickoffPromptForCloudSubagent(n));
          if (r.kickoffMessageId === void 0) return;
          const s = new Set(e.data.fullConversationHeadersOnly.map(a => a.bubbleId)),
            o = r.existingConversationHeaders.filter(a => !s.has(a.bubbleId));
          o.length !== 0 && Am(() => {
            e.setData("conversationMap", {
              ...r.existingConversationMap,
              ...e.data.conversationMap
            }), e.setData("fullConversationHeadersOnly", [...o, ...e.data.fullConversationHeadersOnly]);
          });
        }
        _projectKnownCloudSubagentLifecycle(t) {
          const e = this._findKnownCloudAgent(t);
          e && this._projectCloudSubagentLifecycle(e);
        }
        async _ensureActiveStreamAttachedForRecovery(t) {
          const e = this._perAgentState(t)?.loadedAgent,
            n = e?.composerDataHandle ?? this._handleManager.getHandleIfLoaded(t);
          if (!n) return;
          (await this._loadIntoExistingHandle(t, n, {
            isCurrent: () => e === void 0 || this._perAgentState(t)?.loadedAgent === e
          }))?.dispose();
        }
        async _loadIntoExistingHandle(t, e, n) {
          const i = n?.isCurrent ?? (() => !0),
            r = await this._findOrFetchKnownCloudAgent(t);
          if (!i()) return;
          if (!r) throw new Error(`Cloud agent not found: ${t}`);
          const s = this._perAgentState(t)?.preserveMigrationConversationUntilTurnsPresent === !0,
            o = e.data.fullConversationHeadersOnly,
            a = [];
          for (let _ = o.length - 1; _ >= 0 && e.data.conversationMap[o[_].bubbleId]?.isOptimistic === !0; _--) a.unshift(o[_]);
          this._beginCloudAgentStreamAcquisition(t);
          let l;
          try {
            l = await this._backend.load(t, () => {});
          } finally {
            this._endCloudAgentStreamAcquisition(t);
          }
          if (!l) throw new Error(`Failed to load cloud agent: ${t}`);
          if (!i()) return;
          const c = this._perAgentState(t);
          c && (delete c.lastHydratedTranscript, delete c.lastHydratedEventNotificationUiEnabled, delete c.lastHydratedLastTurnPending);
          const u = {
            ...e.data.conversationMap
          };
          for (const [_, b] of Object.entries(l.conversationMap)) u[_] = b;
          const d = xn0({
              loadedHeaders: l.fullConversationHeadersOnly,
              existingHeaders: o,
              prunedOptimisticHeaders: a,
              preserveExistingHeaders: s
            }),
            h = e.data.capabilities;
          Am(() => {
            e.setData("conversationMap", u), e.setData("fullConversationHeadersOnly", d), e.setData("todos", l.todos), e.setData("conversationActionManager", l.conversationActionManager), e.setData("capabilities", l.capabilities), e.setData("conversationState", l.conversationState), l.conversationState && twl(e, l.conversationState), e.setData("contextTokensUsed", l.contextTokensUsed), e.setData("contextTokenLimit", l.contextTokenLimit), e.setData("contextUsagePercent", l.contextUsagePercent), e.setData("promptTokenBreakdown", l.promptTokenBreakdown), e.setData("promptContextUsageTree", l.promptContextUsageTree), e.setData("conversationLoadError", l.conversationLoadError), l.latestCloudAgentTurnRequestId !== void 0 && e.setData("latestCloudAgentTurnRequestId", l.latestCloudAgentTurnRequestId);
          });
          const p = new Set(e.data.capabilities),
            f = h.filter(_ => _ instanceof lie && !p.has(_));
          f.length > 0 && lns(f);
          const g = await this._buildLoadedAgent(t, r, e);
          if (!i()) {
            g.dispose();
            return;
          }
          return g;
        }
        recordPendingCloudModelOverride(t, e) {
          e !== void 0 && this._pendingModelOverrides.record(t, e);
        }
        _applyCloudModelConfigToHandle(t, e, n) {
          const i = this._pendingModelOverrides.get(t);
          if (i !== void 0) {
            if (!mv0(i, n)) {
              this.modelConfigService.setModelConfigForComposer(e, {
                ...i,
                useExperimentalModelOptOut: n.useExperimentalModelOptOut === !0 ? !0 : void 0
              }, "background-composer");
              return;
            }
            this._pendingModelOverrides.clear(t);
          }
          this.modelConfigService.setModelConfigForComposer(e, n, "background-composer");
        }
        async _buildLoadedAgent(t, e, n, i) {
          return this._createLoadedAgentReference(await this._buildLoadedAgentCore(t, e, n, i));
        }
        async _buildLoadedAgentCore(t, e, n, i) {
          const r = this._resolveAuthoritativeCloudAgent?.(e, this._getCloudAgentStatus?.(t)) ?? e;
          J2f(n), j0l(n, r), mPi(n, r), ukl(n, r.cloudSubagentParent), M7f(n, r.sideChatInfo), this._seedCloudSubagentKickoffPromptIfMissing?.(t, n, r);
          const s = this._ensurePerAgent(t),
            o = s?.loadedAgent,
            a = this.modelConfigService.getAvailableDefaultModels();
          let l = Nf0(r.modelDetails, a);
          if (l = Lf0(r.requestedModel, a) ?? l, l && (l = {
            ...l,
            ...(r.useExperimentalModelOptOut === !0 ? {
              useExperimentalModelOptOut: !0
            } : {})
          }), o && !o.isDisposed) {
            l && this._applyCloudModelConfigToHandle(t, n, l), o.agentEnvironment instanceof PKt && this._syncLoadedAgentSlashDiscoveryGitRef(o, r.branchName);
            const I = o.setBackgroundComposerData;
            if (I) {
              this._updateLoadedAgentLifecycleFromListStream(t, o, {
                status: r.status,
                isKilled: r.isKilled,
                workflowStatus: r.workflowStatus,
                rowUpdatedAtMs: r.rowUpdatedAtMs,
                isArchived: r.isArchived
              }), (r.hasStartedVm || o.backgroundComposerData?.hasStartedVm === !0) && I("hasStartedVm", !0), I("name", r.name), I("branchName", r.branchName), I("updatedAt", r.updatedAt), I("modelDetails", r.modelDetails), I("isLoaded", !0);
              const P = Y2f(r);
              I("diffStats", P), I("cachedFileCount", P?.totalFiles);
            }
            const A = this._backend.activeStreams.get(t);
            return o.attachStream(A), A && (this._clearLoadableSubagentHeaderStreamConsumer(t), this._rebindInteractionUpdateConsumer(t, n, A), this._startPostAttachPipeline(t, n, A)), this._prStatePoller.start(t), this._projectCloudSubagentLifecycle?.(r), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(t), o;
          }
          l && this._applyCloudModelConfigToHandle(t, n, l);
          const c = Date.now(),
            u = this._getOrCreateHeaderForAgent(r);
          bMe(n, !1);
          const d = this._isParkedMainBotTurnOver?.(t, r.workflowStatus) === !0;
          X2f(r) === "in_progress" && n.data.status !== "generating" && !d && (n.setData("status", "generating"), !this._hasServerAgentList && this._cloudAgents?.some(I => I.bcId === t) === !0 && this._generatingOnlyFromCachedList?.add(t)), this._syncFromHandle(t), gAe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.header_sync",
            startTimeMs: c,
            endTimeMs: Date.now()
          });
          const h = Date.now(),
            p = this._backend.activeStreams.get(t);
          this.structuredLogService?.info?.("cloud_agents", "CloudAgentRepository: building loaded cloud agent", {
            agentId: t,
            cloudAgentStatus: r.status,
            handleReused: n.data.fullConversationHeadersOnly.length > 0,
            handleHeaderCount: n.data.fullConversationHeadersOnly.length,
            handleStatus: n.data.status,
            hadActiveStream: p !== void 0,
            streamConnected: p?.connected.value ?? !1,
            inheritedHeaderOnlyStream: s?.loadableSubagentHeaderStreamConsumer !== void 0
          });
          const f = n.data.status === "generating" || DA(r.status);
          p && (this._clearLoadableSubagentHeaderStreamConsumer(t), this._startInteractionUpdateConsumer(t, n, p));
          const g = this._backend.placeholderResolvers.get(t);
          if (g) {
            const I = w0l(g, n, this._handleManager);
            n.setData("onPlaceholderDisplayed", () => I);
          }
          gAe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.stream_wiring",
            startTimeMs: h,
            endTimeMs: Date.now()
          });
          const _ = Date.now(),
            b = this._createWorkspaceFactory(t, e.workspaceRootPath, e.privateWorkspaceIdentifier, r),
            y = dU(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
            S = this._createCloudAgentEnvironment(y, {
              workspaceFactory: b,
              launchContext: {
                agentId: t,
                gitRef: r.branchName
              }
            }),
            k = this._newPrivateWorkerBranchGate(r, n, b);
          this._setPrivateWorkerBranchGateForAgent(t, k);
          const w = () => this.aiService.backgroundComposerSyncClient,
            T = new qkl({
              agentId: t,
              header: u,
              workspaceFactory: b,
              composerDataHandle: n,
              agentEnvironment: S,
              privateWorkerBranchGate: k,
              backgroundComposerDataSource: r,
              planHandler: this._createCloudAgentPlanHandler({
                agentId: t,
                conversationState: u.conversationState,
                workspaceFactory: b
              }),
              stream: p,
              getBackgroundComposerClient: w,
              composerDataService: this.composerDataService,
              structuredLogService: this.structuredLogService,
              abortCallbacks: this._buildAbortCallbacks(t),
              callbacks: {
                startPullRequestStateBurst: I => this._prStatePoller.startBurst(t, I),
                refreshPullRequestStateNow: I => this._prStatePoller.refreshNow(t, I),
                triggerReconnect: async () => {
                  await this._recoverLoadedAgentStreamIfNeeded(t, "load_selected");
                },
                onDispose: I => this._onLoadedAgentDisposed(t, I),
                ensureActiveStreamAttachedForRecovery: this._ensureActiveStreamAttachedForRecovery?.bind(this, t) ?? (async () => {})
              }
            });
          return gAe({
            parentSpanContext: i,
            name: "glass.chat_switch.load.build.env_construct",
            startTimeMs: _,
            endTimeMs: Date.now()
          }), this._loadedAgentMap.register(t, T), J0l(this._ensurePerAgent(t), T.composerDataHandle), this._settleParkedMainBotComposer?.(t, T.composerDataHandle, r.workflowStatus), this._resolvePendingCloudAgentLoadWaiters?.(t, T), p === void 0 && f && this._recoverLoadedAgentStreamIfNeeded?.(t, "rebuilt_without_stream"), this._attachLoadedAgentPrStateChangeListener(t, T), this._hydratePendingCreationQueueStateAfterLoad(t).catch(I => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to hydrate pending followup queue", {
              agentId: t,
              error: I instanceof Error ? I : void 0
            });
          }), this._prStatePoller.start(t), this._projectCloudSubagentLifecycle?.(r), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(t), T;
        }
        _registerOptimisticLoadedAgent(t, e, n, i, r, s) {
          const o = this._ensurePerAgent(t);
          o.createdInThisWindow = !0, o.pendingCreationQueueState = {
            isCreating: !0,
            queueSnapshot: [...(n.data.queueItems ?? [])],
            submitNowItems: [],
            creationAbortController: i
          }, this._persistPendingCreationQueueState(t);
          const a = this._getOrCreateHeaderForAgent(e);
          this._syncFromHandle(t);
          const l = s ?? e.privateWorkspaceIdentifier,
            c = this._createWorkspaceFactory(t, e.workspaceRootPath, l, e),
            u = dU(e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : [])),
            d = this._createCloudAgentEnvironment(u, {
              workspaceFactory: c,
              launchContext: {
                agentId: t,
                gitRef: e.branchName
              }
            }),
            h = this._newPrivateWorkerBranchGate(e, n, c, l);
          this._setPrivateWorkerBranchGateForAgent(t, h);
          const p = new qkl({
            agentId: t,
            header: a,
            workspaceFactory: c,
            composerDataHandle: n,
            agentEnvironment: d,
            privateWorkerBranchGate: h,
            backgroundComposerDataSource: e,
            planHandler: this._createCloudAgentPlanHandler({
              agentId: t,
              conversationState: a.conversationState,
              workspaceFactory: c
            }),
            stream: void 0,
            getBackgroundComposerClient: r,
            composerDataService: this.composerDataService,
            structuredLogService: this.structuredLogService,
            abortCallbacks: this._buildAbortCallbacks(t, i),
            callbacks: {
              startPullRequestStateBurst: f => this._prStatePoller.startBurst(t, f),
              refreshPullRequestStateNow: f => this._prStatePoller.refreshNow(t, f),
              triggerReconnect: async () => {
                await this._recoverLoadedAgentStreamIfNeeded(t, "load_selected");
              },
              onDispose: f => this._onLoadedAgentDisposed(t, f),
              ensureActiveStreamAttachedForRecovery: this._ensureActiveStreamAttachedForRecovery?.bind(this, t) ?? (async () => {})
            }
          });
          return this._loadedAgentMap.register(t, p), this._resolvePendingCloudAgentLoadWaiters?.(t, p), this._attachLoadedAgentPrStateChangeListener(t, p), l !== void 0 && p.workspaceFactory.load(Oc.Git).catch(() => {}), this.composerDataService.loadComposerCapabilities(n), J2f(n), p;
        }
        _onLoadedAgentDisposed(t, e) {
          const n = this._perAgentState(t),
            i = n?.pendingWorkspaceLoadRejectors,
            r = new Error(`Cloud agent was disposed before workspace reference resolved. agentId=${t}`);
          e !== void 0 && (i?.get(e.workspaceFactory)?.(r), i?.delete(e.workspaceFactory), n?.turnWindowPageHold?.loadedAgent === e && delete n.turnWindowPageHold, n?.turnWindowPagesWithoutScrollInput?.loadedAgent === e && delete n.turnWindowPagesWithoutScrollInput);
          const s = n?.loadedAgent;
          if (e !== void 0 && s !== e) {
            this._recordLoadedAgentDisposed?.(t, e, {
              ownedSlot: !1,
              acquisitionInFlight: !1,
              heldHeaderOnlyStream: !1
            });
            return;
          }
          if (this._noteSubmitNowGapsStillMissing?.(t, "agent_unloaded"), this._clearForceSubmitStreamGate(t), n) {
            for (const c of i?.values() ?? []) c(r);
            i?.clear(), x1(n.connectionReadinessRetry, n.optimisticStatusTransitionExpiry, n.optimisticWorkspaceReference, n.resolvedWorkspaceConnectionListener, n.resolvedWorkspaceReference, n.noRepoWorkspaceReference), delete n.connectionReadinessRetry, delete n.optimisticStatusTransitionExpiry, n.postAttachPipelineToken = (n.postAttachPipelineToken ?? 0) + 1, delete n.hydrationInProgress, delete n.lastHydratedTranscript, delete n.lastAppliedInteractionUpdateOffsetKey, delete n.lastHydratedEventNotificationUiEnabled, delete n.lastHydratedLastTurnPending, delete n.preserveMigrationConversationUntilTurnsPresent, delete n.pendingResubmit, delete n.optimisticWorkspaceReference, delete n.resolvedWorkspaceConnectionListener, delete n.resolvedWorkspaceReference, delete n.noRepoWorkspaceReference, delete n.maybeStartWorkspaceConnection, delete n.retargetWorkspaceRoot, delete n.optimisticStatusTransition, delete n.optimisticParkedFollowupWorkflowStatus, delete n.optimisticSteerBubbleIds, delete n.inFlightQueueAdds, delete n.inFlightQueueDispatches, delete n.pendingClientFollowupBubbleIds;
            for (const c of n.mcpAuthAbortControllers?.values() ?? []) c.abort();
            n.mcpAuthAbortControllers?.clear();
            for (const c of n.connectScmAbortControllers?.values() ?? []) c.abort();
            n.connectScmAbortControllers?.clear(), n.mcpAuthQueryIds?.clear(), n.mcpAuthQueryInstalledAtMs?.clear(), n.mcpAuthSubmitsInFlight?.clear(), n.mcpAuthSweptQueryIds?.clear(), n.mcpAuthRowSawPendingToolCallIds?.clear(), n.loadedAgent?.composerDataHandle.setData("onPlaceholderDisplayed", void 0);
            const l = n.loadedAgent?.composerDataHandle;
            l !== void 0 && u4e(l, n, []);
          }
          this._dropQueueEditLease(t), this._persistPendingCreationQueueState(t), n && (n.pendingCreationQueueState?.isCreating !== !0 && delete n.pendingCreationQueueState, delete n.loadedAgent, delete n.participantsByUserId, delete n.privateWorkerBranchGate, x1(n.interactionConsumer, n.syncDisposable, n.loadableSubagentHeaderStreamConsumer, n.loadedAgentIdleListener, n.loadedAgentPrStateChangeListener), delete n.interactionConsumer, delete n.syncDisposable, delete n.loadableSubagentHeaderStreamConsumer, delete n.loadedAgentIdleListener, delete n.loadedAgentPrStateChangeListener), this._dropUnownedLoadableSubagentHeader(t), (this._loadableSubagents?.has(t) === !0 || this._projectedCloudSubagentStatus?.has(t) === !0) && this._captureReleasedCloudSubagentStreamFacts(t);
          const o = (this._inFlightCloudAgentStreamAcquisitions?.get(t) ?? 0) > 0;
          o || (this._backend.disposeAgentStream(t), this._backend.disposeChatBlobStore(t), this._retireLoadableSubagentState?.(t)), this._prStatePoller.pause(t);
          let a = !1;
          !o && this._shouldHoldLoadableSubagentHeaderStream?.(t) === !0 && (this._ensureLoadableSubagentHeaderStreamConsumer(t), a = !0), this._recordLoadedAgentDisposed?.(t, e, {
            ownedSlot: !0,
            acquisitionInFlight: o,
            heldHeaderOnlyStream: a
          });
        }
        _recordLoadedAgentDisposed(t, e, n) {
          const i = e?.disposeReason ?? "unknown",
            r = e?.backgroundComposerData?.status ?? this._getCloudAgentStatus(t),
            s = e?.isWorkflowInProgress ?? DA(r);
          this.metricsService?.increment({
            stat: "cloud_agent.loaded_agent_disposed",
            tags: {
              reason: i,
              workflowInProgress: String(s),
              ownedSlot: String(n.ownedSlot),
              heldHeaderOnlyStream: String(n.heldHeaderOnlyStream)
            }
          }), !(!s || !n.heldHeaderOnlyStream) && this.structuredLogService?.info?.("cloud_agents", "CloudAgentRepository: running agent stream handed to header-only consumer after dispose", {
            agentId: t,
            reason: i,
            acquisitionInFlight: n.acquisitionInFlight,
            cloudAgentStatus: r
          });
        }
        _buildAgentReferenceCallbacks() {
          return {
            submitMessage: (e, n, i) => this._submitMessageForAgent(e, n, i),
            getQueueItems: e => this._getQueueItemsForAgent(e),
            removeFromQueue: (e, n) => this._removeFromQueueForAgent(e, n),
            updateQueueItem: (e, n, i) => this._updateQueueItemForAgent(e, n, i),
            setQueueItemEditing: ({
              agentId: e,
              queueItemId: n,
              editing: i
            }) => this._setQueueItemEditingForAgent(e, n, i),
            submitQueueItemNow: (e, n) => this._dispatchQueueItemNowForAgent(e, n),
            isQueueSteeringAvailable: e => this._isQueueSteeringAvailableForAgent(e),
            promoteQueueItemToSteer: (e, n) => this._dispatchQueueItemToSteerForAgent(e, n),
            reorderQueue: (e, n, i, r) => this._reorderQueueForAgent(e, n, i, r),
            createPullRequest: (e, n) => this._createPullRequestForAgent(e, n),
            markAsReady: (e, n) => this._markPullRequestReadyForAgent(e, n),
            merge: (e, n, i, r) => this._mergePullRequestForAgent(e, n, i, r),
            submitPendingQuestionnaire: (e, n, i) => this._submitPendingQuestionnaireForAgent(e, n, i),
            skipPendingQuestionnaire: (e, n) => this._skipPendingQuestionnaireForAgent(e, n),
            acceptCloudMcpAuth: (e, n) => this._acceptCloudMcpAuthForAgent({
              agentId: e,
              toolCallId: n
            }),
            skipCloudMcpAuth: (e, n) => this._skipCloudMcpAuthForAgent({
              agentId: e,
              toolCallId: n
            }),
            acceptCloudConnectScm: (e, n) => this._acceptCloudConnectScmForAgent({
              agentId: e,
              toolCallId: n
            }),
            skipCloudConnectScm: (e, n) => this._skipCloudConnectScmForAgent({
              agentId: e,
              toolCallId: n
            }),
            getLiveLoadedAgent: e => {
              const n = this._perAgentState(e)?.loadedAgent;
              return n && !n.isDisposed ? n : void 0;
            },
            notifyUserIntentFailed: () => this.notificationService.error("This agent session is no longer active. Reopen it and try again.")
          };
        }
        _getPrUrlForAgent(t) {
          const e = this._perAgentState(t)?.loadedAgent,
            n = e?.pullRequestState.value,
            i = n?.type === "resolved" ? n.value?.prUrl?.trim() : void 0;
          if (i) return i;
          const r = e?.header.prUrl.value?.trim();
          if (r) return r;
          const s = this._cloudAgents.find(o => o.bcId === t)?.prUrl?.trim();
          if (s) return s;
        }