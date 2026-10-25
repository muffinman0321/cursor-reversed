_registerOptimisticCloudAgentAndGetReference(e, t, n, i) {
          this._cloudAgents = [e, ...this._cloudAgents];
          const r = this._registerOptimisticLoadedAgent(e.bcId, e, t, n, () => this.aiService.backgroundComposerSyncClient, i);
          return this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.(), this._createLoadedAgentReference(r);
        }
        async _buildStartRequestModelFields(e) {
          const {
            requestedModel: t,
            legacyModelDetails: n
          } = await NFo(this.modelConfigService, this.aiService, e);
          return {
            requestedModels: t === void 0 ? [] : [t],
            legacyModelDetails: n
          };
        }
        async _startCloudAgent(e) {
          const r = e.cloudProjectWorkerDraft;
          r !== void 0 && this._projectWorkerMembership.recordAdd(r.managerAgentId, e.bcId);
          try {
            let s;
            for (let o = 1; o <= 4; o++) {
              const a = this.aiService.backgroundComposerSyncClient,
                c = {
                  signal: e.creationAbortController.signal,
                  timeoutMs: eYh,
                  headers: od(e.requestId)
                };
              try {
                const l = r ? await a.createProjectWorker({
                  managerBcId: r.managerAgentId,
                  creationId: r.creationId,
                  startRequest: e.request
                }, c) : await a.startBackgroundComposerFromSnapshot(e.request, c);
                return r && this._projectWorkerMembership.settleAdd(r.managerAgentId, e.bcId, "succeeded", "create"), l.composer;
              } catch (l) {
                s = l;
                const u = RKt({
                  error: l,
                  errorDetail: l instanceof Wo ? sP(l) : void 0,
                  signalAborted: e.creationAbortController.signal.aborted
                });
                if (e.creationAbortController.signal.aborted || !u4h(u, l) || o >= 4) throw l;
                const h = Wre(e.creationAbortController.signal);
                try {
                  await $l(ZXe(o - 1, 500, 5e3), h.token);
                } finally {
                  h.dispose();
                }
              }
            }
            throw s;
          } catch (s) {
            throw r && this._projectWorkerMembership.settleAdd(r.managerAgentId, e.bcId, "failed", "create"), s;
          }
        }
        _buildCloudAgentFromStartResponse({
          composer: e,
          fallbackBcId: t,
          fallbackName: n,
          fallbackRepoUrl: i,
          fallbackRepoUrls: r,
          fallbackTransportRepoUrls: s,
          fallbackWorkspaceBinding: o,
          fallbackCloudTargetKey: a,
          fallbackUsePrivateWorker: c,
          fallbackPoolName: l,
          fallbackSelectedPrivateWorker: u,
          fallbackEnvironmentName: h,
          fallbackEnvironmentPublicId: p,
          fallbackProjectAppearance: g,
          fallbackPrivateWorkspaceIdentifier: f,
          fallbackSource: v,
          fallbackManagerAgentId: b,
          fallbackStartedAsNewProject: y
        }) {
          const w = Date.now(),
            E = e?.managerAgentId?.trim() || b,
            x = rDo(e?.workspaceBinding) ?? o,
            A = e?.usePrivateWorker ?? c,
            {
              repoUrls: M,
              transportRepoUrls: D
            } = tFh({
              composerRepoUrls: e?.repoUrls,
              composerRepoUrl: e?.repoUrl,
              fallbackRepoUrls: r,
              fallbackTransportRepoUrls: s,
              fallbackRepoUrl: i
            });
          return {
            bcId: e?.bcId ?? t,
            createdAt: e?.createdAtMs ?? w,
            updatedAt: e?.lastMessageActivityAtMs ?? e?.updatedAtMs ?? w,
            lastMessageActivityAtMs: e?.lastMessageActivityAtMs,
            workspaceRootPath: e?.workspaceRootPath || XU,
            name: e?.name || n,
            branchName: e?.branchName || void 0,
            latestCommitSha: k0e(e?.latestCommitSha),
            repoUrl: kir(e?.repoUrl) ?? (i || void 0),
            repoUrls: M,
            transportRepoUrls: D.length > 0 ? D : void 0,
            environmentName: nDo({
              incoming: e?.environmentName,
              fallback: h,
              repoUrls: M
            }),
            environmentPublicId: I6n({
              incoming: e?.environmentPublicId,
              fallback: p
            }),
            cloudTargetKey: a,
            usePrivateWorker: A,
            poolName: A === !0 ? l : void 0,
            selectedPrivateWorker: A === !0 ? u : void 0,
            workspaceBinding: x,
            privateWorkerDisplayName: e?.privateWorkerDisplayName?.trim() || void 0,
            privateWorkerId: e?.workerId?.trim() || void 0,
            privateWorkspaceIdentifier: x?.privateWorkspaceIdentifier ?? Sir(e?.privateWorkspaceIdentifier) ?? f,
            status: e?.status ?? yo.CREATING,
            isArchived: !1,
            hasStartedVm: e?.hasStartedVm ?? !1,
            isOwnedByDifferentTeamMember: !1,
            modelDetails: e?.modelDetails,
            requestedModel: e?.requestedModel,
            source: e?.source !== void 0 && e.source !== Rc.UNSPECIFIED ? e.source : v,
            startedAsNewProject: e?.startedAsNewProject === !0 || y === !0 ? !0 : void 0,
            managerAgentId: E,
            subagentParentId: E,
            projectMetadata: e?.projectMetadata,
            isProject: e?.projectMetadata !== void 0 ? !0 : void 0,
            projectAppearance: uFh(e?.projectMetadata, g)
          };
        }
        _replaceCloudAgent(e, t) {
          this._cloudAgents = this._cloudAgents.map(n => n.bcId !== e ? n : this._resolveAuthoritativeCloudAgentName({
            ...t,
            isProject: n.isProject === !0 ? !0 : t.isProject,
            projectAppearance: t.projectMetadata?.appearance !== void 0 ? t.projectAppearance : n.projectAppearance ?? t.projectAppearance,
            environmentName: nDo({
              incoming: t.environmentName,
              fallback: n.environmentName,
              repoUrls: t.repoUrls ?? (t.repoUrl ? [t.repoUrl] : void 0) ?? n.repoUrls ?? (n.repoUrl ? [n.repoUrl] : void 0)
            }),
            environmentPublicId: I6n({
              incoming: t.environmentPublicId,
              fallback: n.environmentPublicId
            })
          })), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.();
        }
        async loadAgent(e, t) {
          this._preemptSidebarPrewarmForForegroundLoad(e);
          const n = this._findKnownCloudAgent(e);
          this.experimentService.checkFeatureGate("cloud_agent_side_chats", {
            disableExposureLog: !0
          }) === !0 && !this._sideChatChildrenRefreshedParents.has(e) && n !== void 0 && n.isOwnedByDifferentTeamMember !== !0 && n.sideChatInfo === void 0 && this._refreshSideChatChildren(e);
          const r = this._perAgentState(e)?.loadedAgent;
          if (r && !r.isDisposed) return this._recoverLoadedAgentStreamIfNeeded(e, "load_selected"), this._prStatePoller.start(e), this._createLoadedAgentReference(r);
          let s = this._inFlightCloudAgentLoadPipelines.get(e);
          s === void 0 && (s = this._runCloudAgentLoadPipeline(e, t?.traceParent), this._inFlightCloudAgentLoadPipelines.set(e, s), s.catch(() => {}).finally(() => {
            this._inFlightCloudAgentLoadPipelines.get(e) === s && this._inFlightCloudAgentLoadPipelines.delete(e);
          }));
          const o = await this._awaitCloudAgentLoadSettled(e, s);
          if (o.isDisposed) throw new Error(`Cloud agent was disposed while loading: ${e}`);
          return this._createLoadedAgentReference(o);
        }
        async _runCloudAgentLoadPipeline(e, t) {
          const n = Date.now();
          let i;
          try {
            i = await this._findOrFetchKnownCloudAgent(e);
          } finally {
            eYe({
              parentSpanContext: t,
              name: "glass.chat_switch.load.fetch_meta",
              startTimeMs: n,
              endTimeMs: Date.now()
            });
          }
          if (!i) throw new Error(`Cloud agent not found: ${e}`);
          this._beginCloudAgentStreamAcquisition(e);
          try {
            const r = Date.now();
            let s;
            try {
              s = await this._handleManager.getHandle(e);
            } finally {
              eYe({
                parentSpanContext: t,
                name: "glass.chat_switch.load.handle",
                startTimeMs: r,
                endTimeMs: Date.now()
              });
            }
            if (!s) throw new Error(`Failed to load cloud agent: ${e}`);
            const o = Date.now();
            try {
              return await this._buildLoadedAgentCore(e, i, s, t);
            } finally {
              eYe({
                parentSpanContext: t,
                name: "glass.chat_switch.load.build",
                startTimeMs: o,
                endTimeMs: Date.now()
              });
            }
          } finally {
            this._endCloudAgentStreamAcquisition(e);
          }
        }
        async _awaitCloudAgentLoadSettled(e, t) {
          const n = new $p();
          let i = this._pendingCloudAgentLoadWaiters.get(e);
          i === void 0 && (i = new Set(), this._pendingCloudAgentLoadWaiters.set(e, i)), i.add(n);
          const r = this._cloudAgentLoadSettleDeadlineMs,
            s = $l(r);
          try {
            return await Promise.race([t, n.p, s.then(() => {
              throw new Error(`Cloud agent load did not settle within ${r}ms: ${e}`);
            })]);
          } finally {
            s.cancel(), i.delete(n), i.size === 0 && this._pendingCloudAgentLoadWaiters.get(e) === i && this._pendingCloudAgentLoadWaiters.delete(e);
          }
        }
        _resolvePendingCloudAgentLoadWaiters(e, t) {
          this._inFlightCloudAgentLoadPipelines?.delete(e);
          const n = this._pendingCloudAgentLoadWaiters?.get(e);
          if (n?.size) {
            this._pendingCloudAgentLoadWaiters.delete(e);
            for (const i of n) i.complete(t);
          }
        }
        _clearInFlightCloudAgentLoadState() {
          this._inFlightCloudAgentLoadPipelines?.clear();
          const e = this._pendingCloudAgentLoadWaiters;
          if (e?.size) {
            for (const t of e.values()) for (const n of t) n.error(new Ml());
            e.clear();
          }
        }
        async _refreshSideChatChildren(e) {
          this._sideChatChildrenRefreshedParents.add(e);
          try {
            const t = await this.aiService.backgroundComposerSyncClient.listBackgroundComposerChildren(new Udo({
              parentBcId: e
            }), {
              headers: od(zn())
            });
            let n = !1;
            for (const i of t.composers) !i.bcId || this._findKnownCloudAgent(i.bcId) || (this._upsertLoadableCloudSubagent(this._canonicalizeCloudAgent(i, void 0), {
              deferHeaderSync: !0
            }), n = !0);
            n && this._syncAgentHeaders();
          } catch (t) {
            this._sideChatChildrenRefreshedParents.delete(e), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh side-chat children", {
              bcId: e,
              error: t instanceof Error ? t : void 0
            });
          }
        }
        _findKnownCloudAgent(e) {
          return this._cloudAgents.find(t => t.bcId === e) ?? this._loadableSubagents.get(e);
        }
        _adoptHeaderlessListedCloudAgent(e) {
          this._loadableSubagents.has(e.bcId) || this._agentHeaders.value.some(t => t.id === e.bcId) || this._moveDisplayedCloudAgentToLoadable(e, this._getOrCreateLoadableSubagentHeader(e));
        }
        async _findOrFetchKnownCloudAgent(e) {
          const t = this._findKnownCloudAgent(e);
          return t || !Im(e) ? t : (await this.ensureLoadableCloudSubagent(e), this._findKnownCloudAgent(e));
        }
        async ensureLoadableCloudSubagent(e) {
          const t = this._findKnownCloudAgent(e);
          if (t) {
            this._loadableSubagents.has(e) || this._adoptHeaderlessListedCloudAgent(t), (this._loadableSubagents.has(e) || this._cloudSubagentLeases.hasAny(e)) && this._ensureLoadableSubagentHeaderStreamConsumer(e);
            return;
          }
          const n = this._inFlightLoadableSubagentFetches.get(e);
          if (n) return n;
          const i = new $p(),
            r = this._pendingLoadableSubagentFetches.size === 0;
          return this._pendingLoadableSubagentFetches.set(e, i), this._inFlightLoadableSubagentFetches.set(e, i.p), r && queueMicrotask(() => void this._flushPendingLoadableCloudSubagents()), i.p;
        }
        noteProjectWorkerDispatch(e, t) {
          this._notedProjectWorkerDispatchIds.has(t) || (this._notedProjectWorkerDispatchIds.add(t), this._projectWorkerMembership.requestDispatchRefresh(e));
        }
        noteLiveCloudTaskCall(e, t) {
          if (this._armedCloudTaskCallIds.has(e)) return;
          this._armedCloudTaskCallIds.add(e);
          const n = this._findKnownCloudAgent(t);
          n === void 0 || n.managerAgentId !== void 0 || this._projectManagerIdsForWorker(t).length > 0 || mT(this._getCloudAgentStatus(t)) || this.ensureLoadableCloudSubagent(t).then(() => this.noteCloudSubagentRunDispatched(t), () => {});
        }
        noteCloudSubagentRunDispatched(e) {
          if (this._findKnownCloudAgent(e) === void 0) {
            this.structuredLogService.debug("background_composer", "CloudAgentRepository: Ignoring host dispatch for unknown cloud subagent", {
              bcId: e
            });
            return;
          }
          const t = this._maybeBeginOptimisticSubmitStatusTransition(e);
          this._projectKnownCloudSubagentLifecycle(e), t !== void 0 && this._armOptimisticStatusTransitionExpiry(e, t, () => this._expireHostAdvisedDispatchOptimisticTransition(e, t), hUn);
        }
        _armOptimisticStatusTransitionExpiry(e, t, n, i) {
          const r = this._ensurePerAgent(e);
          if (r.optimisticStatusTransition !== t) return;
          r.optimisticStatusTransitionExpiry?.dispose();
          const s = nl(() => {
            s.dispose();
            const o = this._perAgentState(e);
            o?.optimisticStatusTransitionExpiry === s && (o.optimisticStatusTransitionExpiry = void 0, o.optimisticStatusTransition === t && n());
          }, i);
          r.optimisticStatusTransitionExpiry = s;
        }
        async _flushPendingLoadableCloudSubagents() {
          const e = [...this._pendingLoadableSubagentFetches];
          this._pendingLoadableSubagentFetches.clear();
          const t = e.map(([n]) => n);
          try {
            await this._fetchLoadableCloudSubagents(t);
          } finally {
            for (const [n, i] of e) this._inFlightLoadableSubagentFetches.get(n) === i.p && this._inFlightLoadableSubagentFetches.delete(n), i.complete(void 0);
          }
        }
        async _fetchLoadableCloudSubagents(e) {
          const t = this._cloudAgentListSnapshots.captureScope();
          for (let n = 0; n < e.length; n += Hwn) {
            if (!this._cloudAgentListSnapshots.isCurrentScope(t)) return;
            await this._fetchLoadableCloudSubagentPage(e.slice(n, n + Hwn), t);
          }
        }
        async _fetchLoadableCloudSubagentPage(e, t) {
          const n = zn(),
            i = (r, s) => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch loadable cloud subagent", {
                requestId: n,
                bcId: r,
                error: s instanceof Error ? s : void 0
              });
            };
          try {
            const r = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new Btt({
              bcIds: [...e],
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: od(n)
            });
            if (!this._cloudAgentListSnapshots.isCurrentScope(t)) return;
            const s = new Map();
            for (const o of r.composers) {
              const a = o.composer;
              a && !s.has(a.bcId) && s.set(a.bcId, o);
            }
            for (const o of e) try {
              const a = s.get(o);
              if (!a?.composer || this._findKnownCloudAgent(o)) continue;
              const c = this._canonicalizeCloudAgent(a.composer, this._findKnownCloudAgent(o));
              if (this._shouldDisplayOnDemandCloudAgent(a.composer, c)) {
                this._upsertDisplayedCloudAgent(c);
                continue;
              }
              this._upsertLoadableCloudSubagent(c);
            } catch (a) {
              i(o, a);
            }
          } catch (r) {
            for (const s of e) i(s, r);
          }
        }
        _shouldDisplayOnDemandCloudAgent(e, t) {
          return aDo(e) && (t.source === void 0 || !this._excludedHiddenCloudAgentSources().has(t.source)) && !t.subagentParentId?.trim() && (t.isProject !== !0 || eM_(t)) && !t.isOwnedByDifferentTeamMember && this._projectManagerIdsForWorker(t.bcId).length === 0;
        }
        _upsertDisplayedCloudAgent(e) {
          const t = J1t(this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(e) ?? e)),
            n = this._cloudAgents.findIndex(i => i.bcId === t.bcId);
          this._prepareLoadableAgentPromotion(t.bcId), n === -1 ? this._cloudAgents = [t, ...this._cloudAgents] : this._cloudAgents = this._cloudAgents.map(i => i.bcId === t.bcId ? t : i), this._onDemandDisplayedCloudAgentIds.add(t.bcId), this._syncAgentHeaders(), this._loadableSubagentHeaders.delete(t.bcId), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.(), this._cloudSubagentLeases?.hasAny(t.bcId) === !0 && this._reconcileLoadableSubagentHeaderStream(t.bcId);
        }
        _prepareLoadableAgentPromotion(e) {
          const t = this._loadableSubagents.has(e),
            n = this._projectWorkerStatusSeededHeaderIds?.delete(e) === !0;
          if (!t && !n) return !1;
          const i = this._loadableSubagentHeaders.get(e);
          return t && this._removeLoadableSubagentRegistration(e, {
            preserveHeaderSubscription: !0
          }), i !== void 0 && !this._agentHeaders.value.includes(i) && this._agentHeaders.set([...this._agentHeaders.value, i]), !0;
        }
        _upsertLoadableCloudSubagent(e, t) {
          const n = this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(e) ?? e);
          this._projectWorkerStatusSeededHeaderIds?.delete(n.bcId), this._loadableSubagents.set(n.bcId, n), this._retiredLoadableSubagents?.delete(n.bcId), this._getOrCreateLoadableSubagentHeader(n), this._projectCloudSubagentLifecycle(n), n.sideChatInfo !== void 0 && n.isArchived === !0 || this._ensureLoadableSubagentHeaderStreamConsumer(n.bcId), n.sideChatInfo !== void 0 && t?.deferHeaderSync !== !0 && this._syncAgentHeaders();
        }
        _moveDisplayedCloudAgentToLoadable(e, t) {
          this._cloudAgents = this._cloudAgents.filter(n => n.bcId !== e.bcId), this._onDemandDisplayedCloudAgentIds.delete(e.bcId), this._loadableSubagentHeaders.set(e.bcId, t), this._upsertLoadableCloudSubagent(e), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this._resyncCloudAgentListPollTimer?.();
        }
        _shouldHoldLoadableSubagentHeaderStream(e) {
          const t = this._loadableSubagents?.get(e) ?? this._cloudAgents?.find(i => i.bcId === e);
          if (t === void 0 || !mT(t.status)) return !1;
          const n = this._cloudSubagentLeases;
          return this._isLoadableSubagentAwaitedByResolvedParent(e) || n?.has(e, "conversation") === !0 || n?.has(e, "header") === !0 && !this._isCoveredByUpdatesStream(t);
        }
        _isLoadableSubagentAwaitedByResolvedParent(e) {
          return mT(this._projectedCloudSubagentStatus?.get(e));
        }
        subscribeToCloudSubagentHeader(e, t) {
          const n = this._cloudSubagentLeases.retain(e, t);
          return this.ensureLoadableCloudSubagent(e), n;
        }
        async abortCloudAgent(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          if (t !== void 0 && !t.isDisposed) return await t.abortChatAndWait(), "server-confirmed";
          const n = this._findKnownCloudAgent(e),
            i = n !== void 0 && mT(n.status) ? this._buildAbortCallbacks(e) : void 0;
          i?.onAbortStarted();
          try {
            await BVh({
              bcId: e,
              getClient: () => this.aiService.backgroundComposerSyncClient,
              structuredLogService: this.structuredLogService
            });
          } catch (r) {
            throw i?.onAbortFailed(), r;
          }
          return "server-confirmed";
        }
        _releaseLoadableSubagentHeaderStream(e) {
          if ((this._inFlightCloudAgentStreamAcquisitions?.get(e) ?? 0) > 0 || (this._clearLoadableSubagentHeaderStreamConsumer(e), this._perAgentState(e)?.loadedAgent !== void 0)) return;
          const t = this._loadableSubagents?.has(e) === !0,
            n = this._cloudAgents?.some(i => i.bcId === e) === !0;
          !t && !n || (t && this._captureReleasedCloudSubagentStreamFacts(e), this._backend?.disposeAgentStream(e), t && this._retireLoadableSubagentState?.(e));
        }
        _retireLoadableSubagentState(e) {
          const t = this._loadableSubagents?.get(e);
          t === void 0 || mT(t.status) || (this._retiredLoadableSubagents?.delete(e), this._retiredLoadableSubagents?.add(e), this._evictRetiredLoadableSubagentsOverCap?.());
        }
        _evictRetiredLoadableSubagentsOverCap() {
          if (this._isEvictingRetiredLoadableSubagents) return;
          const e = this._retiredLoadableSubagents;
          if (!((e?.size ?? 0) <= Mar)) {
            this._isEvictingRetiredLoadableSubagents = !0;
            try {
              for (const t of [...e]) {
                if (e.size <= Mar) return;
                if (!this._loadableSubagents.has(t)) {
                  e.delete(t);
                  continue;
                }
                this._canEvictRetiredLoadableSubagent(t) && this._removeLoadableSubagentRegistration(t);
              }
            } finally {
              this._isEvictingRetiredLoadableSubagents = !1;
            }
          }
        }
        _canEvictRetiredLoadableSubagent(e) {
          const t = this._loadableSubagents?.get(e);
          if (t === void 0 || mT(t.status) || (this._inFlightCloudAgentStreamAcquisitions?.get(e) ?? 0) > 0 || this._perAgentState(e)?.loadedAgent !== void 0 || this._cloudSubagentLeases?.hasAny(e) === !0 || this._cloudSubagentLeases?.isReleasing(e) === !0 || this._loadableSubagentHeaders?.get(e)?.conversationState.hasListeners === !0 || this._cloudSubagentWakeupHydration?.has(e) !== !1) return !1;
          const n = this._projectedCloudSubagentStatus;
          return !(n?.has(e) !== !0 || mT(n.get(e)));
        }
        _evictArchivedParentLoadableSubagents(e) {
          const t = [];
          for (const [n, i] of this._loadableSubagentHeaders ?? []) i.subagentParentId?.trim() === e && t.push(n);
          for (const n of t) this._canEvictRetiredLoadableSubagent(n) && this._removeLoadableSubagentRegistration(n);
        }
        _beginCloudAgentStreamAcquisition(e) {
          const t = this._inFlightCloudAgentStreamAcquisitions;
          t?.set(e, (t.get(e) ?? 0) + 1);
        }
        _endCloudAgentStreamAcquisition(e) {
          const t = this._inFlightCloudAgentStreamAcquisitions,
            n = (t?.get(e) ?? 0) - 1;
          if (n > 0) {
            t?.set(e, n);
            return;
          }
          if (t?.delete(e), this._shouldHoldLoadableSubagentHeaderStream?.(e) === !1) {
            this._releaseLoadableSubagentHeaderStream(e), this._abortOrphanedCloudSubagentStream?.(e);
            return;
          }
          this._abortOrphanedCloudSubagentStream?.(e);
          const i = this._perAgentState(e);
          i?.loadedAgent === void 0 && i?.loadableSubagentHeaderStreamConsumer === void 0 && this._shouldHoldLoadableSubagentHeaderStream?.(e) === !0 && this._ensureLoadableSubagentHeaderStreamConsumer?.(e);
        }
        _abortOrphanedCloudSubagentStream(e) {
          if (this._loadableSubagents?.has(e) || this._cloudAgents?.some(n => n.bcId === e)) return;
          const t = this._perAgentState(e);
          t?.loadedAgent !== void 0 || t?.loadableSubagentHeaderStreamConsumer !== void 0 || this._backend?.disposeAgentStream(e);
        }
        _captureReleasedCloudSubagentStreamFacts(e) {
          const t = this._backend?.activeStreams.get(e);
          if (t === void 0) return;
          const n = t.getLatestNumCompletedTurns?.(),
            i = t.getLatestUserFacingErrorDetails?.()?.errorMessage?.trim();
          if (n === void 0 && !i) return;
          const r = this._releasedCloudSubagentStreamFacts?.get(e),
            s = n !== void 0 && (r?.completedTurns === void 0 || n > r.completedTurns) ? n : r?.completedTurns,
            o = i || r?.errorMessage;
          this._releasedCloudSubagentStreamFacts?.set(e, {
            ...(s !== void 0 ? {
              completedTurns: s
            } : {}),
            ...(o ? {
              errorMessage: o
            } : {})
          });
        }
        _forgetReleasedCloudSubagentStreamError(e) {
          const t = this._releasedCloudSubagentStreamFacts?.get(e);
          if (t?.errorMessage !== void 0) {
            if (t.completedTurns === void 0) {
              this._releasedCloudSubagentStreamFacts?.delete(e);
              return;
            }
            this._releasedCloudSubagentStreamFacts?.set(e, {
              completedTurns: t.completedTurns
            });
          }
        }
        _ensureLoadableSubagentHeaderStreamConsumer(e) {
          if (!this._shouldHoldLoadableSubagentHeaderStream(e)) {
            this._releaseLoadableSubagentHeaderStream(e), this._syncLoadableSubagentOutagePoll?.();
            return;
          }
          const t = this._ensurePerAgent(e);
          if (t.loadableSubagentHeaderStreamConsumer || t.pendingCreationQueueState?.isCreating === !0) return;
          const i = new We(),
            r = s => {
              const o = () => {
                const a = s.conversationState.value;
                a && this._setHeaderConversationState(e, a);
              };
              o(), s.conversationStateListeners.add(o), i.add({
                dispose: () => s.conversationStateListeners.delete(o)
              });
            };
          i.add(this._backend.onActiveStreamAttached(e, r)), t.loadableSubagentHeaderStreamConsumer = i, this._backend.activeStreams.get(e) || this._backend.load(e, () => {}, !0).then(() => {
            t.loadableSubagentHeaderStreamConsumer === i && (this._shouldHoldLoadableSubagentHeaderStream(e) || this._releaseLoadableSubagentHeaderStream(e));
          }).catch(s => {
            t.loadableSubagentHeaderStreamConsumer === i && this._clearLoadableSubagentHeaderStreamConsumer(e);
            const a = Ia(s) || $2(s) ? "debug" : "warn";
            this.structuredLogService[a]("background_composer", "CloudAgentRepository: Failed to start loadable cloud subagent header stream", {
              agentId: e,
              error: s instanceof Error ? s : void 0
            });
          });
        }
        _clearLoadableSubagentHeaderStreamConsumer(e) {
          const t = this._perAgentState(e);
          t?.loadableSubagentHeaderStreamConsumer?.dispose(), delete t?.loadableSubagentHeaderStreamConsumer;
        }
        _setProjectedCloudSubagentStatus(e, t) {
          const n = this._isLoadableSubagentAwaitedByResolvedParent(e);
          this._projectedCloudSubagentStatus.set(e, t), mT(t) && (this._forgetReleasedCloudSubagentStreamError?.(e), this._retiredLoadableSubagents?.delete(e)), this._isLoadableSubagentAwaitedByResolvedParent(e) !== n && this._reconcileLoadableSubagentHeaderStream?.(e);
        }
        _projectCloudSubagentLifecycle(e) {
          if (!Htr(e.source)) return;
          const t = this._resolveCloudSubagentParent(e.bcId, e);
          if (t === void 0) return;
          const {
              parentComposerId: n,
              parentToolCallId: i
            } = t,
            r = e.name?.trim() ?? "",
            s = this._projectedCloudSubagentStatus.has(e.bcId),
            o = this._projectedCloudSubagentStatus.get(e.bcId),
            a = mT(e.status) && this._projectedCloudSubagentTitle.get(e.bcId) !== r;
          if (s && o === e.status && !a) return;
          if (mT(e.status)) {
            this._setProjectedCloudSubagentStatus(e.bcId, e.status), this._projectedCloudSubagentTitle.set(e.bcId, r), this._cloudSubagentCompletionLedger.recordInProgressObserved(e.bcId), this._cloudSubagentWakeupHydration.delete(e.bcId), this.backgroundWorkService.upsertSubagentWork({
              id: e.bcId,
              kind: "subagent",
              composerId: n,
              title: r,
              subagentComposerId: e.bcId
            });
            return;
          }
          this.backgroundWorkService.clearSubagentWork(e.bcId);
          const c = lM_(e.status);
          if (c === void 0) {
            this._setProjectedCloudSubagentStatus(e.bcId, e.status);
            return;
          }
          if (c === "aborted") {
            this._cloudSubagentCompletionLedger.takePendingNotificationContext(e.bcId, this._getLatestCloudSubagentHumanFollowupId(e.bcId)), this._setProjectedCloudSubagentStatus(e.bcId, e.status);
            return;
          }
          if (Im(n)) {
            this._cloudSubagentCompletionLedger.takePendingNotificationContext(e.bcId, this._getLatestCloudSubagentHumanFollowupId(e.bcId)), this._setProjectedCloudSubagentStatus(e.bcId, e.status), this._cloudSubagentWakeupHydration.delete(e.bcId);
            return;
          }
          const l = this._cloudSubagentCompletionLedger.getVerdict(e.bcId, {
            parentToolCallId: e.source === Rc.AS_SUBAGENT_FROM_CLOUD ? i : void 0,
            observedTurns: this._getLatestCloudSubagentCompletedTurns(e.bcId)
          });
          if (l === "delivered" || l === "unknown" && this._loadedParentHasBackgroundTaskCompletion(n, e.bcId)) {
            this._setProjectedCloudSubagentStatus(e.bcId, e.status), this._cloudSubagentWakeupHydration.delete(e.bcId);
            return;
          }
          let u;
          if (c === "success") {
            if (u = this._getLoadedCloudSubagentFinalMessage(e.bcId) ?? this._cloudSubagentWakeupHydration.get(e.bcId)?.finalMessage, u === void 0 && !this._isCloudSubagentWakeupHydrationExhausted(e.bcId)) {
              this._hydrateCloudSubagentFinalMessageForWakeup(e.bcId);
              return;
            }
          } else u = this._getLoadedCloudSubagentStreamErrorMessage(e.bcId);
          this._setProjectedCloudSubagentStatus(e.bcId, e.status), this._cloudSubagentWakeupHydration.delete(e.bcId);
          const h = this._getLatestCloudSubagentHumanFollowupId(e.bcId),
            p = this._cloudSubagentCompletionLedger.takePendingNotificationContext(e.bcId, h),
            g = p !== "notification_driven_interactive_child",
            f = p !== void 0 && !Im(n),
            v = () => {
              this._cloudSubagentCompletionLedger.recordDelivery(e.bcId, {
                observedTurns: this._getLatestCloudSubagentCompletedTurns(e.bcId)
              });
            },
            b = y => {
              if (!g) {
                v();
                return;
              }
              this.backgroundWorkService.enqueue({
                conversationId: n,
                id: e.bcId,
                source: "subagent",
                payload: {
                  composerId: n,
                  taskId: e.bcId,
                  kind: "subagent",
                  status: c,
                  title: r,
                  ...(u ? {
                    detail: u
                  } : {}),
                  subagentId: e.bcId,
                  ...(i ? {
                    toolCallId: i
                  } : {}),
                  reason: "task_finished",
                  ...(p === "user_driven_interactive_child" ? {
                    notificationContext: p
                  } : {}),
                  ...(y !== void 0 ? {
                    outputPath: y
                  } : {})
                }
              });
            };
          if (f && h !== void 0) {
            const y = Number(e.updatedAt ?? e.createdAt),
              w = Number.isFinite(y) ? new Date(y) : new Date();
            this._persistCloudChildCompletionToLocalParentInbox({
              parentComposerId: n,
              childBcId: e.bcId,
              runId: h,
              status: c,
              detail: u,
              finishedAt: w
            }).then(b).catch(E => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to persist cloud child completion", {
                bcId: e.bcId,
                parentComposerId: n,
                error: E instanceof Error ? E : void 0
              }), b();
            });
            return;
          }
          b();
        }
        _stampInteractiveChildInboxParent(e) {
          iTh(e, t => {
            const n = this.composerDataService.getHandleIfLoaded(t);
            if (!(n === void 0 || n.data.hasInteractiveChildInboxActivity === !0)) return {
              stamp: () => {
                this.composerDataService.updateComposerData(n, {
                  hasInteractiveChildInboxActivity: !0
                });
              }
            };
          });
        }
        async _persistCloudChildCompletionToLocalParentInbox(e) {
          const t = await Uer(this.commandService, e.parentComposerId);
          if (this._stampInteractiveChildInboxParent(e.parentComposerId), t !== void 0) return pk_(this.fileService, {
            parentStoreFilesDir: t,
            parentComposerId: e.parentComposerId,
            childBcId: e.childBcId,
            runId: e.runId,
            status: e.status,
            detail: e.detail,
            finishedAt: e.finishedAt
          });
        }
        _loadedParentHasBackgroundTaskCompletion(e, t) {
          return this.composerDataService.getLoadedConversationById(e).some(n => Kzi(n) === t);
        }
        _getLoadedCloudSubagentFinalMessage(e) {
          const t = this._perAgentState(e)?.loadedAgent?.composerDataHandle ?? this.composerDataService.getHandleIfLoaded(e);
          if (t) return zLo(this.composerDataService.getLoadedConversation(t));
        }
        _getLoadedCloudSubagentStreamErrorMessage(e) {
          const n = this._backend.activeStreams.get(e)?.getLatestUserFacingErrorDetails()?.errorMessage?.trim();
          return n !== void 0 && n.length > 0 ? n : this._releasedCloudSubagentStreamFacts?.get(e)?.errorMessage;
        }
        _getLatestCloudSubagentCompletedTurns(e) {
          return this._backend.activeStreams.get(e)?.getLatestNumCompletedTurns?.() ?? this._releasedCloudSubagentStreamFacts?.get(e)?.completedTurns;
        }
        _getLatestCloudSubagentHumanFollowupId(e) {
          const t = this._perAgentState(e)?.loadedAgent?.composerDataHandle ?? this.composerDataService.getHandleIfLoaded(e);
          if (t === void 0) return;
          const n = t.data.fullConversationHeadersOnly ?? [],
            i = t.data.conversationMap ?? {};
          for (let r = n.length - 1; r >= 0; r--) {
            const s = n[r];
            if (s === void 0) continue;
            const o = i[s.bubbleId];
            if (o?.type === kr.HUMAN) {
              const a = o.serverBubbleId?.trim() || s.bubbleId.trim();
              return a.length > 0 ? a : void 0;
            }
          }
        }
        _resolveCloudSubagentParent(e, t) {
          const n = t?.cloudSubagentParent?.parentAgentId?.trim() || t?.sideChatInfo?.parentBcId?.trim() || (t?.managerAgentId ? this._resolveEffectiveProjectWorkerManager(t) : t?.subagentParentId?.trim()) || void 0;
          if (n === void 0) return;
          const i = t?.cloudSubagentParent?.parentToolCallId?.trim() || void 0;
          return {
            parentComposerId: n,
            ...(i ? {
              parentToolCallId: i
            } : {})
          };
        }