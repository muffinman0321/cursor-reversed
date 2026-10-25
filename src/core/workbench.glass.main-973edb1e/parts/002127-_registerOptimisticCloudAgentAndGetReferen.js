_registerOptimisticCloudAgentAndGetReference(t, e, n, i) {
          this._cloudAgents = [t, ...this._cloudAgents];
          const r = this._registerOptimisticLoadedAgent(t.bcId, t, e, n, () => this.aiService.backgroundComposerSyncClient, i);
          return this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.(), this._createLoadedAgentReference(r);
        }
        async _buildStartRequestModelFields(t) {
          const {
            requestedModel: e,
            legacyModelDetails: n
          } = await c0l(this.modelConfigService, this.aiService, t);
          return {
            requestedModels: e === void 0 ? [] : [e],
            legacyModelDetails: n
          };
        }
        async _startCloudAgent(t) {
          const r = t.cloudProjectWorkerDraft;
          r !== void 0 && this._projectWorkerMembership.recordAdd(r.managerAgentId, t.bcId);
          try {
            let s;
            for (let o = 1; o <= 4; o++) {
              const a = this.aiService.backgroundComposerSyncClient,
                l = {
                  signal: t.creationAbortController.signal,
                  timeoutMs: JHf,
                  headers: bh(t.requestId)
                };
              try {
                const c = r ? await a.createProjectWorker({
                  managerBcId: r.managerAgentId,
                  creationId: r.creationId,
                  startRequest: t.request
                }, l) : await a.startBackgroundComposerFromSnapshot(t.request, l);
                return r && this._projectWorkerMembership.settleAdd(r.managerAgentId, t.bcId, "succeeded", "create"), c.composer;
              } catch (c) {
                s = c;
                const u = L2n({
                  error: c,
                  errorDetail: c instanceof Ts ? vL(c) : void 0,
                  signalAborted: t.creationAbortController.signal.aborted
                });
                if (t.creationAbortController.signal.aborted || !FLf(u, c) || o >= 4) throw c;
                const d = Pde(t.creationAbortController.signal);
                try {
                  await pd(g$e(o - 1, 500, 5e3), d.token);
                } finally {
                  d.dispose();
                }
              }
            }
            throw s;
          } catch (s) {
            throw r && this._projectWorkerMembership.settleAdd(r.managerAgentId, t.bcId, "failed", "create"), s;
          }
        }
        _buildCloudAgentFromStartResponse({
          composer: t,
          fallbackBcId: e,
          fallbackName: n,
          fallbackRepoUrl: i,
          fallbackRepoUrls: r,
          fallbackTransportRepoUrls: s,
          fallbackWorkspaceBinding: o,
          fallbackCloudTargetKey: a,
          fallbackUsePrivateWorker: l,
          fallbackPoolName: c,
          fallbackSelectedPrivateWorker: u,
          fallbackEnvironmentName: d,
          fallbackEnvironmentPublicId: h,
          fallbackProjectAppearance: p,
          fallbackPrivateWorkspaceIdentifier: f,
          fallbackSource: g,
          fallbackManagerAgentId: _,
          fallbackStartedAsNewProject: b
        }) {
          const y = Date.now(),
            S = t?.managerAgentId?.trim() || _,
            k = rvl(t?.workspaceBinding) ?? o,
            w = t?.usePrivateWorker ?? l,
            {
              repoUrls: T,
              transportRepoUrls: I
            } = N2f({
              composerRepoUrls: t?.repoUrls,
              composerRepoUrl: t?.repoUrl,
              fallbackRepoUrls: r,
              fallbackTransportRepoUrls: s,
              fallbackRepoUrl: i
            });
          return {
            bcId: t?.bcId ?? e,
            createdAt: t?.createdAtMs ?? y,
            updatedAt: t?.lastMessageActivityAtMs ?? t?.updatedAtMs ?? y,
            lastMessageActivityAtMs: t?.lastMessageActivityAtMs,
            workspaceRootPath: t?.workspaceRootPath || k8,
            name: t?.name || n,
            branchName: t?.branchName || void 0,
            latestCommitSha: $de(t?.latestCommitSha),
            repoUrl: dds(t?.repoUrl) ?? (i || void 0),
            repoUrls: T,
            transportRepoUrls: I.length > 0 ? I : void 0,
            environmentName: nvl({
              incoming: t?.environmentName,
              fallback: d,
              repoUrls: T
            }),
            environmentPublicId: fRi({
              incoming: t?.environmentPublicId,
              fallback: h
            }),
            cloudTargetKey: a,
            usePrivateWorker: w,
            poolName: w === !0 ? c : void 0,
            selectedPrivateWorker: w === !0 ? u : void 0,
            workspaceBinding: k,
            privateWorkerDisplayName: t?.privateWorkerDisplayName?.trim() || void 0,
            privateWorkerId: t?.workerId?.trim() || void 0,
            privateWorkspaceIdentifier: k?.privateWorkspaceIdentifier ?? uds(t?.privateWorkspaceIdentifier) ?? f,
            status: t?.status ?? Io.CREATING,
            isArchived: !1,
            hasStartedVm: t?.hasStartedVm ?? !1,
            isOwnedByDifferentTeamMember: !1,
            modelDetails: t?.modelDetails,
            requestedModel: t?.requestedModel,
            source: t?.source !== void 0 && t.source !== Ll.UNSPECIFIED ? t.source : g,
            startedAsNewProject: t?.startedAsNewProject === !0 || b === !0 ? !0 : void 0,
            managerAgentId: S,
            subagentParentId: S,
            projectMetadata: t?.projectMetadata,
            isProject: t?.projectMetadata !== void 0 ? !0 : void 0,
            projectAppearance: W2f(t?.projectMetadata, p)
          };
        }
        _replaceCloudAgent(t, e) {
          this._cloudAgents = this._cloudAgents.map(n => n.bcId !== t ? n : this._resolveAuthoritativeCloudAgentName({
            ...e,
            isProject: n.isProject === !0 ? !0 : e.isProject,
            projectAppearance: e.projectMetadata?.appearance !== void 0 ? e.projectAppearance : n.projectAppearance ?? e.projectAppearance,
            environmentName: nvl({
              incoming: e.environmentName,
              fallback: n.environmentName,
              repoUrls: e.repoUrls ?? (e.repoUrl ? [e.repoUrl] : void 0) ?? n.repoUrls ?? (n.repoUrl ? [n.repoUrl] : void 0)
            }),
            environmentPublicId: fRi({
              incoming: e.environmentPublicId,
              fallback: n.environmentPublicId
            })
          })), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.();
        }
        async loadAgent(t, e) {
          this._preemptSidebarPrewarmForForegroundLoad(t);
          const n = this._findKnownCloudAgent(t);
          this.experimentService.checkFeatureGate("cloud_agent_side_chats", {
            disableExposureLog: !0
          }) === !0 && !this._sideChatChildrenRefreshedParents.has(t) && n !== void 0 && n.isOwnedByDifferentTeamMember !== !0 && n.sideChatInfo === void 0 && this._refreshSideChatChildren(t);
          const r = this._perAgentState(t)?.loadedAgent;
          if (r && !r.isDisposed) return this._recoverLoadedAgentStreamIfNeeded(t, "load_selected"), this._prStatePoller.start(t), this._createLoadedAgentReference(r);
          let s = this._inFlightCloudAgentLoadPipelines.get(t);
          s === void 0 && (s = this._runCloudAgentLoadPipeline(t, e?.traceParent), this._inFlightCloudAgentLoadPipelines.set(t, s), s.catch(() => {}).finally(() => {
            this._inFlightCloudAgentLoadPipelines.get(t) === s && this._inFlightCloudAgentLoadPipelines.delete(t);
          }));
          const o = await this._awaitCloudAgentLoadSettled(t, s);
          if (o.isDisposed) throw new Error(`Cloud agent was disposed while loading: ${t}`);
          return this._createLoadedAgentReference(o);
        }
        async _runCloudAgentLoadPipeline(t, e) {
          const n = Date.now();
          let i;
          try {
            i = await this._findOrFetchKnownCloudAgent(t);
          } finally {
            gAe({
              parentSpanContext: e,
              name: "glass.chat_switch.load.fetch_meta",
              startTimeMs: n,
              endTimeMs: Date.now()
            });
          }
          if (!i) throw new Error(`Cloud agent not found: ${t}`);
          this._beginCloudAgentStreamAcquisition(t);
          try {
            const r = Date.now();
            let s;
            try {
              s = await this._handleManager.getHandle(t);
            } finally {
              gAe({
                parentSpanContext: e,
                name: "glass.chat_switch.load.handle",
                startTimeMs: r,
                endTimeMs: Date.now()
              });
            }
            if (!s) throw new Error(`Failed to load cloud agent: ${t}`);
            const o = Date.now();
            try {
              return await this._buildLoadedAgentCore(t, i, s, e);
            } finally {
              gAe({
                parentSpanContext: e,
                name: "glass.chat_switch.load.build",
                startTimeMs: o,
                endTimeMs: Date.now()
              });
            }
          } finally {
            this._endCloudAgentStreamAcquisition(t);
          }
        }
        async _awaitCloudAgentLoadSettled(t, e) {
          const n = new df();
          let i = this._pendingCloudAgentLoadWaiters.get(t);
          i === void 0 && (i = new Set(), this._pendingCloudAgentLoadWaiters.set(t, i)), i.add(n);
          const r = this._cloudAgentLoadSettleDeadlineMs,
            s = pd(r);
          try {
            return await Promise.race([e, n.p, s.then(() => {
              throw new Error(`Cloud agent load did not settle within ${r}ms: ${t}`);
            })]);
          } finally {
            s.cancel(), i.delete(n), i.size === 0 && this._pendingCloudAgentLoadWaiters.get(t) === i && this._pendingCloudAgentLoadWaiters.delete(t);
          }
        }
        _resolvePendingCloudAgentLoadWaiters(t, e) {
          this._inFlightCloudAgentLoadPipelines?.delete(t);
          const n = this._pendingCloudAgentLoadWaiters?.get(t);
          if (n?.size) {
            this._pendingCloudAgentLoadWaiters.delete(t);
            for (const i of n) i.complete(e);
          }
        }
        _clearInFlightCloudAgentLoadState() {
          this._inFlightCloudAgentLoadPipelines?.clear();
          const t = this._pendingCloudAgentLoadWaiters;
          if (t?.size) {
            for (const e of t.values()) for (const n of e) n.error(new Mc());
            t.clear();
          }
        }
        async _refreshSideChatChildren(t) {
          this._sideChatChildrenRefreshedParents.add(t);
          try {
            const e = await this.aiService.backgroundComposerSyncClient.listBackgroundComposerChildren(new QVa({
              parentBcId: t
            }), {
              headers: bh(xi())
            });
            let n = !1;
            for (const i of e.composers) !i.bcId || this._findKnownCloudAgent(i.bcId) || (this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(i, void 0), {
              deferHeaderSync: !0
            }), n = !0);
            n && this._syncAgentHeaders();
          } catch (e) {
            this._sideChatChildrenRefreshedParents.delete(t), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh side-chat children", {
              bcId: t,
              error: e instanceof Error ? e : void 0
            });
          }
        }
        _findKnownCloudAgent(t) {
          return this._cloudAgents.find(e => e.bcId === t) ?? this._loadableSubagents.get(t);
        }
        _adoptHeaderlessListedCloudAgent(t) {
          this._loadableSubagents.has(t.bcId) || this._agentHeaders.value.some(e => e.id === t.bcId) || this._moveDisplayedCloudAgentToLoadable(t, this._getOrCreateLoadableSubagentHeader(t));
        }
        async _findOrFetchKnownCloudAgent(t) {
          const e = this._findKnownCloudAgent(t);
          return e || !wc(t) ? e : (await this.ensureLoadableCloudSubagent(t), this._findKnownCloudAgent(t));
        }
        async ensureLoadableCloudSubagent(t) {
          const e = this._findKnownCloudAgent(t);
          if (e) {
            this._loadableSubagents.has(t) || this._adoptHeaderlessListedCloudAgent(e), (this._loadableSubagents.has(t) || this._cloudSubagentLeases.hasAny(t)) && this._ensureLoadableSubagentHeaderStreamConsumer(t);
            return;
          }
          const n = this._inFlightLoadableSubagentFetches.get(t);
          if (n) return n;
          const i = new df(),
            r = this._pendingLoadableSubagentFetches.size === 0;
          return this._pendingLoadableSubagentFetches.set(t, i), this._inFlightLoadableSubagentFetches.set(t, i.p), r && queueMicrotask(() => void this._flushPendingLoadableCloudSubagents()), i.p;
        }
        noteProjectWorkerDispatch(t, e) {
          this._notedProjectWorkerDispatchIds.has(e) || (this._notedProjectWorkerDispatchIds.add(e), this._projectWorkerMembership.requestDispatchRefresh(t));
        }
        noteLiveCloudTaskCall(t, e) {
          if (this._armedCloudTaskCallIds.has(t)) return;
          this._armedCloudTaskCallIds.add(t);
          const n = this._findKnownCloudAgent(e);
          n === void 0 || n.managerAgentId !== void 0 || this._projectManagerIdsForWorker(e).length > 0 || DA(this._getCloudAgentStatus(e)) || this.ensureLoadableCloudSubagent(e).then(() => this.noteCloudSubagentRunDispatched(e), () => {});
        }
        noteCloudSubagentRunDispatched(t) {
          if (this._findKnownCloudAgent(t) === void 0) {
            this.structuredLogService.debug("background_composer", "CloudAgentRepository: Ignoring host dispatch for unknown cloud subagent", {
              bcId: t
            });
            return;
          }
          const e = this._maybeBeginOptimisticSubmitStatusTransition(t);
          this._projectKnownCloudSubagentLifecycle(t), e !== void 0 && this._armOptimisticStatusTransitionExpiry(t, e, () => this._expireHostAdvisedDispatchOptimisticTransition(t, e), kPi);
        }
        _armOptimisticStatusTransitionExpiry(t, e, n, i) {
          const r = this._ensurePerAgent(t);
          if (r.optimisticStatusTransition !== e) return;
          r.optimisticStatusTransitionExpiry?.dispose();
          const s = $l(() => {
            s.dispose();
            const o = this._perAgentState(t);
            o?.optimisticStatusTransitionExpiry === s && (o.optimisticStatusTransitionExpiry = void 0, o.optimisticStatusTransition === e && n());
          }, i);
          r.optimisticStatusTransitionExpiry = s;
        }
        async _flushPendingLoadableCloudSubagents() {
          const t = [...this._pendingLoadableSubagentFetches];
          this._pendingLoadableSubagentFetches.clear();
          const e = t.map(([n]) => n);
          try {
            await this._fetchLoadableCloudSubagents(e);
          } finally {
            for (const [n, i] of t) this._inFlightLoadableSubagentFetches.get(n) === i.p && this._inFlightLoadableSubagentFetches.delete(n), i.complete(void 0);
          }
        }
        async _fetchLoadableCloudSubagents(t) {
          const e = this._cloudAgentListSnapshots.captureScope();
          for (let n = 0; n < t.length; n += bti) {
            if (!this._cloudAgentListSnapshots.isCurrentScope(e)) return;
            await this._fetchLoadableCloudSubagentPage(t.slice(n, n + bti), e);
          }
        }
        async _fetchLoadableCloudSubagentPage(t, e) {
          const n = xi(),
            i = (r, s) => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch loadable cloud subagent", {
                requestId: n,
                bcId: r,
                error: s instanceof Error ? s : void 0
              });
            };
          try {
            const r = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new YCt({
              bcIds: [...t],
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: bh(n)
            });
            if (!this._cloudAgentListSnapshots.isCurrentScope(e)) return;
            const s = new Map();
            for (const o of r.composers) {
              const a = o.composer;
              a && !s.has(a.bcId) && s.set(a.bcId, o);
            }
            for (const o of t) try {
              const a = s.get(o);
              if (!a?.composer || this._findKnownCloudAgent(o)) continue;
              const l = this._canonicalizeCloudAgent(a.composer, this._findKnownCloudAgent(o));
              if (this._shouldDisplayOnDemandCloudAgent(a.composer, l)) {
                this._upsertDisplayedCloudAgent(l);
                continue;
              }
              this._upsertLoadableCloudSubagent(l);
            } catch (a) {
              i(o, a);
            }
          } catch (r) {
            for (const s of t) i(s, r);
          }
        }
        _shouldDisplayOnDemandCloudAgent(t, e) {
          return avl(t) && (e.source === void 0 || !this._excludedHiddenCloudAgentSources().has(e.source)) && !e.subagentParentId?.trim() && (e.isProject !== !0 || Cn0(e)) && !e.isOwnedByDifferentTeamMember && this._projectManagerIdsForWorker(e.bcId).length === 0;
        }
        _upsertDisplayedCloudAgent(t) {
          const e = $Kt(this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(t) ?? t)),
            n = this._cloudAgents.findIndex(i => i.bcId === e.bcId);
          this._prepareLoadableAgentPromotion(e.bcId), n === -1 ? this._cloudAgents = [e, ...this._cloudAgents] : this._cloudAgents = this._cloudAgents.map(i => i.bcId === e.bcId ? e : i), this._onDemandDisplayedCloudAgentIds.add(e.bcId), this._syncAgentHeaders(), this._loadableSubagentHeaders.delete(e.bcId), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.(), this._cloudSubagentLeases?.hasAny(e.bcId) === !0 && this._reconcileLoadableSubagentHeaderStream(e.bcId);
        }
        _prepareLoadableAgentPromotion(t) {
          const e = this._loadableSubagents.has(t),
            n = this._projectWorkerStatusSeededHeaderIds?.delete(t) === !0;
          if (!e && !n) return !1;
          const i = this._loadableSubagentHeaders.get(t);
          return e && this._removeLoadableSubagentRegistration(t, {
            preserveHeaderSubscription: !0
          }), i !== void 0 && !this._agentHeaders.value.includes(i) && this._agentHeaders.set([...this._agentHeaders.value, i]), !0;
        }
        _upsertLoadableCloudSubagent(t, e) {
          const n = this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(t) ?? t);
          this._projectWorkerStatusSeededHeaderIds?.delete(n.bcId), this._loadableSubagents.set(n.bcId, n), this._retiredLoadableSubagents?.delete(n.bcId), this._getOrCreateLoadableSubagentHeader(n), this._projectCloudSubagentLifecycle(n), n.sideChatInfo !== void 0 && n.isArchived === !0 || this._ensureLoadableSubagentHeaderStreamConsumer(n.bcId), n.sideChatInfo !== void 0 && e?.deferHeaderSync !== !0 && this._syncAgentHeaders();
        }
        _moveDisplayedCloudAgentToLoadable(t, e) {
          this._cloudAgents = this._cloudAgents.filter(n => n.bcId !== t.bcId), this._onDemandDisplayedCloudAgentIds.delete(t.bcId), this._loadableSubagentHeaders.set(t.bcId, e), this._upsertLoadableCloudSubagent(t), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.();
        }
        _shouldHoldLoadableSubagentHeaderStream(t) {
          const e = this._loadableSubagents?.get(t) ?? this._cloudAgents?.find(i => i.bcId === t);
          if (e === void 0 || !DA(e.status)) return !1;
          const n = this._cloudSubagentLeases;
          return this._isLoadableSubagentAwaitedByResolvedParent(t) || n?.has(t, "conversation") === !0 || n?.has(t, "header") === !0 && !this._isCoveredByUpdatesStream(e);
        }
        _isLoadableSubagentAwaitedByResolvedParent(t) {
          return DA(this._projectedCloudSubagentStatus?.get(t));
        }
        subscribeToCloudSubagentHeader(t, e) {
          const n = this._cloudSubagentLeases.retain(t, e);
          return this.ensureLoadableCloudSubagent(t), n;
        }
        async abortCloudAgent(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          if (e !== void 0 && !e.isDisposed) return await e.abortChatAndWait(), "server-confirmed";
          const n = this._findKnownCloudAgent(t),
            i = n !== void 0 && DA(n.status) ? this._buildAbortCallbacks(t) : void 0;
          i?.onAbortStarted();
          try {
            await RUf({
              bcId: t,
              getClient: () => this.aiService.backgroundComposerSyncClient,
              structuredLogService: this.structuredLogService
            });
          } catch (r) {
            throw i?.onAbortFailed(), r;
          }
          return "server-confirmed";
        }
        _releaseLoadableSubagentHeaderStream(t) {
          if ((this._inFlightCloudAgentStreamAcquisitions?.get(t) ?? 0) > 0 || (this._clearLoadableSubagentHeaderStreamConsumer(t), this._perAgentState(t)?.loadedAgent !== void 0)) return;
          const e = this._loadableSubagents?.has(t) === !0,
            n = this._cloudAgents?.some(i => i.bcId === t) === !0;
          !e && !n || (e && this._captureReleasedCloudSubagentStreamFacts(t), this._backend?.disposeAgentStream(t), e && this._retireLoadableSubagentState?.(t));
        }
        _retireLoadableSubagentState(t) {
          const e = this._loadableSubagents?.get(t);
          e === void 0 || DA(e.status) || (this._retiredLoadableSubagents?.delete(t), this._retiredLoadableSubagents?.add(t), this._evictRetiredLoadableSubagentsOverCap?.());
        }
        _evictRetiredLoadableSubagentsOverCap() {
          if (this._isEvictingRetiredLoadableSubagents) return;
          const t = this._retiredLoadableSubagents;
          if (!((t?.size ?? 0) <= Gfs)) {
            this._isEvictingRetiredLoadableSubagents = !0;
            try {
              for (const e of [...t]) {
                if (t.size <= Gfs) return;
                if (!this._loadableSubagents.has(e)) {
                  t.delete(e);
                  continue;
                }
                this._canEvictRetiredLoadableSubagent(e) && this._removeLoadableSubagentRegistration(e);
              }
            } finally {
              this._isEvictingRetiredLoadableSubagents = !1;
            }
          }
        }
        _canEvictRetiredLoadableSubagent(t) {
          const e = this._loadableSubagents?.get(t);
          if (e === void 0 || DA(e.status) || (this._inFlightCloudAgentStreamAcquisitions?.get(t) ?? 0) > 0 || this._perAgentState(t)?.loadedAgent !== void 0 || this._cloudSubagentLeases?.hasAny(t) === !0 || this._cloudSubagentLeases?.isReleasing(t) === !0 || this._loadableSubagentHeaders?.get(t)?.conversationState.hasListeners === !0 || this._cloudSubagentWakeupHydration?.has(t) !== !1) return !1;
          const n = this._projectedCloudSubagentStatus;
          return !(n?.has(t) !== !0 || DA(n.get(t)));
        }
        _evictArchivedParentLoadableSubagents(t) {
          const e = [];
          for (const [n, i] of this._loadableSubagentHeaders ?? []) i.subagentParentId?.trim() === t && e.push(n);
          for (const n of e) this._canEvictRetiredLoadableSubagent(n) && this._removeLoadableSubagentRegistration(n);
        }
        _beginCloudAgentStreamAcquisition(t) {
          const e = this._inFlightCloudAgentStreamAcquisitions;
          e?.set(t, (e.get(t) ?? 0) + 1);
        }
        _endCloudAgentStreamAcquisition(t) {
          const e = this._inFlightCloudAgentStreamAcquisitions,
            n = (e?.get(t) ?? 0) - 1;
          if (n > 0) {
            e?.set(t, n);
            return;
          }
          if (e?.delete(t), this._shouldHoldLoadableSubagentHeaderStream?.(t) === !1) {
            this._releaseLoadableSubagentHeaderStream(t), this._abortOrphanedCloudSubagentStream?.(t);
            return;
          }
          this._abortOrphanedCloudSubagentStream?.(t);
          const i = this._perAgentState(t);
          i?.loadedAgent === void 0 && i?.loadableSubagentHeaderStreamConsumer === void 0 && this._shouldHoldLoadableSubagentHeaderStream?.(t) === !0 && this._ensureLoadableSubagentHeaderStreamConsumer?.(t);
        }
        _abortOrphanedCloudSubagentStream(t) {
          if (this._loadableSubagents?.has(t) || this._cloudAgents?.some(n => n.bcId === t)) return;
          const e = this._perAgentState(t);
          e?.loadedAgent !== void 0 || e?.loadableSubagentHeaderStreamConsumer !== void 0 || this._backend?.disposeAgentStream(t);
        }
        _captureReleasedCloudSubagentStreamFacts(t) {
          const e = this._backend?.activeStreams.get(t);
          if (e === void 0) return;
          const n = e.getLatestNumCompletedTurns?.(),
            i = e.getLatestUserFacingErrorDetails?.()?.errorMessage?.trim();
          if (n === void 0 && !i) return;
          const r = this._releasedCloudSubagentStreamFacts?.get(t),
            s = n !== void 0 && (r?.completedTurns === void 0 || n > r.completedTurns) ? n : r?.completedTurns,
            o = i || r?.errorMessage;
          this._releasedCloudSubagentStreamFacts?.set(t, {
            ...(s !== void 0 ? {
              completedTurns: s
            } : {}),
            ...(o ? {
              errorMessage: o
            } : {})
          });
        }
        _forgetReleasedCloudSubagentStreamError(t) {
          const e = this._releasedCloudSubagentStreamFacts?.get(t);
          if (e?.errorMessage !== void 0) {
            if (e.completedTurns === void 0) {
              this._releasedCloudSubagentStreamFacts?.delete(t);
              return;
            }
            this._releasedCloudSubagentStreamFacts?.set(t, {
              completedTurns: e.completedTurns
            });
          }
        }
        _ensureLoadableSubagentHeaderStreamConsumer(t) {
          if (!this._shouldHoldLoadableSubagentHeaderStream(t)) {
            this._releaseLoadableSubagentHeaderStream(t), this._syncLoadableSubagentOutagePoll?.();
            return;
          }
          const e = this._ensurePerAgent(t);
          if (e.loadableSubagentHeaderStreamConsumer || e.pendingCreationQueueState?.isCreating === !0) return;
          const i = new Pt(),
            r = s => {
              const o = () => {
                const a = s.conversationState.value;
                a && this._setHeaderConversationState(t, a);
              };
              o(), s.conversationStateListeners.add(o), i.add({
                dispose: () => s.conversationStateListeners.delete(o)
              });
            };
          i.add(this._backend.onActiveStreamAttached(t, r)), e.loadableSubagentHeaderStreamConsumer = i, this._backend.activeStreams.get(t) || this._backend.load(t, () => {}, !0).then(() => {
            e.loadableSubagentHeaderStreamConsumer === i && (this._shouldHoldLoadableSubagentHeaderStream(t) || this._releaseLoadableSubagentHeaderStream(t));
          }).catch(s => {
            e.loadableSubagentHeaderStreamConsumer === i && this._clearLoadableSubagentHeaderStreamConsumer(t);
            const a = Ra(s) || xP(s) ? "debug" : "warn";
            this.structuredLogService[a]("background_composer", "CloudAgentRepository: Failed to start loadable cloud subagent header stream", {
              agentId: t,
              error: s instanceof Error ? s : void 0
            });
          });
        }
        _clearLoadableSubagentHeaderStreamConsumer(t) {
          const e = this._perAgentState(t);
          e?.loadableSubagentHeaderStreamConsumer?.dispose(), delete e?.loadableSubagentHeaderStreamConsumer;
        }
        _setProjectedCloudSubagentStatus(t, e) {
          const n = this._isLoadableSubagentAwaitedByResolvedParent(t);
          this._projectedCloudSubagentStatus.set(t, e), DA(e) && (this._forgetReleasedCloudSubagentStreamError?.(t), this._retiredLoadableSubagents?.delete(t)), this._isLoadableSubagentAwaitedByResolvedParent(t) !== n && this._reconcileLoadableSubagentHeaderStream?.(t);
        }
        _projectCloudSubagentLifecycle(t) {
          if (!nAi(t.source)) return;
          const e = this._resolveCloudSubagentParent(t.bcId, t);
          if (e === void 0) return;
          const {
              parentComposerId: n,
              parentToolCallId: i
            } = e,
            r = t.name?.trim() ?? "",
            s = this._projectedCloudSubagentStatus.has(t.bcId),
            o = this._projectedCloudSubagentStatus.get(t.bcId),
            a = DA(t.status) && this._projectedCloudSubagentTitle.get(t.bcId) !== r;
          if (s && o === t.status && !a) return;
          if (DA(t.status)) {
            this._setProjectedCloudSubagentStatus(t.bcId, t.status), this._projectedCloudSubagentTitle.set(t.bcId, r), this._cloudSubagentCompletionLedger.recordInProgressObserved(t.bcId), this._cloudSubagentWakeupHydration.delete(t.bcId), this.backgroundWorkService.upsertSubagentWork({
              id: t.bcId,
              kind: "subagent",
              composerId: n,
              title: r,
              subagentComposerId: t.bcId
            });
            return;
          }
          this.backgroundWorkService.clearSubagentWork(t.bcId);
          const l = Dn0(t.status);
          if (l === void 0) {
            this._setProjectedCloudSubagentStatus(t.bcId, t.status);
            return;
          }
          if (l === "aborted") {
            this._cloudSubagentCompletionLedger.takePendingNotificationContext(t.bcId, this._getLatestCloudSubagentHumanFollowupId(t.bcId)), this._setProjectedCloudSubagentStatus(t.bcId, t.status);
            return;
          }
          if (wc(n)) {
            this._cloudSubagentCompletionLedger.takePendingNotificationContext(t.bcId, this._getLatestCloudSubagentHumanFollowupId(t.bcId)), this._setProjectedCloudSubagentStatus(t.bcId, t.status), this._cloudSubagentWakeupHydration.delete(t.bcId);
            return;
          }
          const c = this._cloudSubagentCompletionLedger.getVerdict(t.bcId, {
            parentToolCallId: t.source === Ll.AS_SUBAGENT_FROM_CLOUD ? i : void 0,
            observedTurns: this._getLatestCloudSubagentCompletedTurns(t.bcId)
          });
          if (c === "delivered" || c === "unknown" && this._loadedParentHasBackgroundTaskCompletion(n, t.bcId)) {
            this._setProjectedCloudSubagentStatus(t.bcId, t.status), this._cloudSubagentWakeupHydration.delete(t.bcId);
            return;
          }
          let u;
          if (l === "success") {
            if (u = this._getLoadedCloudSubagentFinalMessage(t.bcId) ?? this._cloudSubagentWakeupHydration.get(t.bcId)?.finalMessage, u === void 0 && !this._isCloudSubagentWakeupHydrationExhausted(t.bcId)) {
              this._hydrateCloudSubagentFinalMessageForWakeup(t.bcId);
              return;
            }
          } else u = this._getLoadedCloudSubagentStreamErrorMessage(t.bcId);
          this._setProjectedCloudSubagentStatus(t.bcId, t.status), this._cloudSubagentWakeupHydration.delete(t.bcId);
          const d = this._getLatestCloudSubagentHumanFollowupId(t.bcId),
            h = this._cloudSubagentCompletionLedger.takePendingNotificationContext(t.bcId, d),
            p = h !== "notification_driven_interactive_child",
            f = h !== void 0 && !wc(n),
            g = () => {
              this._cloudSubagentCompletionLedger.recordDelivery(t.bcId, {
                observedTurns: this._getLatestCloudSubagentCompletedTurns(t.bcId)
              });
            },
            _ = b => {
              if (!p) {
                g();
                return;
              }
              this.backgroundWorkService.enqueue({
                conversationId: n,
                id: t.bcId,
                source: "subagent",
                payload: {
                  composerId: n,
                  taskId: t.bcId,
                  kind: "subagent",
                  status: l,
                  title: r,
                  ...(u ? {
                    detail: u
                  } : {}),
                  subagentId: t.bcId,
                  ...(i ? {
                    toolCallId: i
                  } : {}),
                  reason: "task_finished",
                  ...(h === "user_driven_interactive_child" ? {
                    notificationContext: h
                  } : {}),
                  ...(b !== void 0 ? {
                    outputPath: b
                  } : {})
                }
              });
            };
          if (f && d !== void 0) {
            const b = Number(t.updatedAt ?? t.createdAt),
              y = Number.isFinite(b) ? new Date(b) : new Date();
            this._persistCloudChildCompletionToLocalParentInbox({
              parentComposerId: n,
              childBcId: t.bcId,
              runId: d,
              status: l,
              detail: u,
              finishedAt: y
            }).then(_).catch(S => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist cloud child completion", {
                bcId: t.bcId,
                parentComposerId: n,
                error: S instanceof Error ? S : void 0
              }), _();
            });
            return;
          }
          _();
        }
        _stampInteractiveChildInboxParent(t) {
          wxi(t, e => {
            const n = this.composerDataService.getHandleIfLoaded(e);
            if (!(n === void 0 || n.data.hasInteractiveChildInboxActivity === !0)) return {
              stamp: () => {
                this.composerDataService.updateComposerData(n, {
                  hasInteractiveChildInboxActivity: !0
                });
              }
            };
          });
        }
        async _persistCloudChildCompletionToLocalParentInbox(t) {
          const e = await Sxi(this.commandService, t.parentComposerId);
          if (this._stampInteractiveChildInboxParent(t.parentComposerId), e !== void 0) return Gqk(this.fileService, {
            parentStoreFilesDir: e,
            parentComposerId: t.parentComposerId,
            childBcId: t.childBcId,
            runId: t.runId,
            status: t.status,
            detail: t.detail,
            finishedAt: t.finishedAt
          });
        }
        _loadedParentHasBackgroundTaskCompletion(t, e) {
          return this.composerDataService.getLoadedConversationById(t).some(n => xts(n) === e);
        }
        _getLoadedCloudSubagentFinalMessage(t) {
          const e = this._perAgentState(t)?.loadedAgent?.composerDataHandle ?? this.composerDataService.getHandleIfLoaded(t);
          if (e) return qhs(this.composerDataService.getLoadedConversation(e));
        }
        _getLoadedCloudSubagentStreamErrorMessage(t) {
          const n = this._backend.activeStreams.get(t)?.getLatestUserFacingErrorDetails()?.errorMessage?.trim();
          return n !== void 0 && n.length > 0 ? n : this._releasedCloudSubagentStreamFacts?.get(t)?.errorMessage;
        }
        _getLatestCloudSubagentCompletedTurns(t) {
          return this._backend.activeStreams.get(t)?.getLatestNumCompletedTurns?.() ?? this._releasedCloudSubagentStreamFacts?.get(t)?.completedTurns;
        }
        _getLatestCloudSubagentHumanFollowupId(t) {
          const e = this._perAgentState(t)?.loadedAgent?.composerDataHandle ?? this.composerDataService.getHandleIfLoaded(t);
          if (e === void 0) return;
          const n = e.data.fullConversationHeadersOnly ?? [],
            i = e.data.conversationMap ?? {};
          for (let r = n.length - 1; r >= 0; r--) {
            const s = n[r];
            if (s === void 0) continue;
            const o = i[s.bubbleId];
            if (o?.type === qr.HUMAN) {
              const a = o.serverBubbleId?.trim() || s.bubbleId.trim();
              return a.length > 0 ? a : void 0;
            }
          }
        }
        _resolveCloudSubagentParent(t, e) {
          const n = e?.cloudSubagentParent?.parentAgentId?.trim() || e?.sideChatInfo?.parentBcId?.trim() || (e?.managerAgentId ? this._resolveEffectiveProjectWorkerManager(e) : e?.subagentParentId?.trim()) || void 0;
          if (n === void 0) return;
          const i = e?.cloudSubagentParent?.parentToolCallId?.trim() || void 0;
          return {
            parentComposerId: n,
            ...(i ? {
              parentToolCallId: i
            } : {})
          };
        }