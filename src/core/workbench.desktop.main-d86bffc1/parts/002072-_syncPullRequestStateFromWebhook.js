_syncPullRequestStateFromWebhook(e, t) {
          const n = e.prUrl?.trim(),
            i = e6_(t, e);
          i && n && this.prLifecycleStore.refreshNow(n, {
            skipCache: !0
          });
          const r = e.managerAgentId?.trim();
          r && t !== void 0 && this._managerPrSource.hasSubscribers(r) && (t.prUrl?.trim() !== n || t.prStatus !== e.prStatus) && (this._managerPrSource.refresh(r), n && this._managerPrSource.refreshRichStatus(r, [n]));
          const s = this._perAgentState(e.bcId)?.loadedAgent;
          if (!s || s.isDisposed) return;
          const o = s.pullRequestState.value,
            c = (o?.type === "resolved" ? o.value : void 0)?.prUrl?.trim(),
            l = !!c && (!n || Sw(n) === Sw(c));
          n && this._patchPullRequestStateForAgent(e.bcId, u => l ? {
            ...u,
            prUrl: n || u.prUrl
          } : H9_(u, n)), i && (this._prStatePoller.pause(e.bcId), this._prStatePoller.start(e.bcId));
        }
        _seedBranchPrMappingFromState(e, t, n) {
          const i = R6_(e),
            r = t?.branchName?.trim(),
            s = qFh(r);
          if (s) {
            const o = t?.repoUrl?.trim(),
              c = (o ? e.trackedGitRepos.value.find(l => _Fn(l.repoUrl.value, o))?.repoUrl.value?.trim() : void 0) ?? o ?? e.trackedGitRepos.value[0]?.repoUrl.value?.trim();
            c && this.branchMetadataService.seedKnownPrUrl(c, s, t?.prUrl);
          } else !r && n?.allowHeaderBranchFallback && i && this.branchMetadataService.seedKnownPrUrl(i.repoUrl, i.branchName, t?.prUrl);
        }
        _syncPullRequestStateToHeaderAndCloudAgents(e, t, n) {
          const i = n ?? Bqh(this._perAgentState(e)?.loadedAgent?.pullRequestStates?.value),
            r = this._agentHeaders.value.find(s => s.id === e);
          if (r && (r.prUrl.set(Fqh({
            candidates: i,
            fallback: t,
            currentPrUrl: r.prUrl.value
          })), n)) {
            this._seedBranchPrMappingFromState(r, t, {
              allowHeaderBranchFallback: !0
            });
            for (const s of n) s !== t && this._seedBranchPrMappingFromState(r, s);
          }
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === e ? {
            ...s,
            prUrl: t?.prUrl,
            isPrMerged: t?.isMerged ?? !1,
            prStatus: t ? J9_(t) : void 0
          } : s), this._saveToCache(this._cloudAgents);
        }
        _patchPullRequestStateForAgent(e, t) {
          const n = this._perAgentState(e)?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = n.pullRequestState.value;
          if (i?.type !== "resolved" || !i.value) return;
          const r = t(i.value);
          Wd(i.value, r) || (n.pullRequestState.set({
            type: "resolved",
            value: r
          }), this._syncPullRequestStateToHeaderAndCloudAgents(e, r));
        }
        async _createPullRequestForAgent(e, t) {
          const n = this._perAgentState(e)?.loadedAgent;
          if (!n || n.isDisposed) throw new Error(`Cannot create pull request: missing loaded agent ${e}`);
          const i = n.pullRequestState.value;
          if (i?.type !== "resolved" || !i.value) throw new Error(`Cannot create pull request: missing pull request state for agent ${e}`);
          if (i.value.prUrl) {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: Create PR requested but a pull request already exists; refreshing state", {
              agentId: e
            }), this._prStatePoller.refreshNow(e, {
              skipCache: !0
            });
            return;
          }
          const r = await this.aiService.backgroundComposerClient(),
            {
              branchName: s,
              baseBranch: o
            } = i.value,
            a = await r.openPRBackgroundComposer({
              bcId: e,
              draft: t?.draft,
              title: t?.title,
              body: t?.body,
              branchName: s || void 0,
              baseBranch: o || void 0
            });
          if (!a.success) throw new Error(a.error || "Failed to create pull request");
          let c = a.prUrl?.trim();
          if (c || (c = (await r.getBackgroundComposerPullRequest(new zOn({
            bcId: e
          }))).prUrl?.trim()), !c) throw new Error("Failed to create pull request");
          const l = await this.pullRequestRepositoryService.getPullRequestLifecycle(c, {
            skipCache: !0,
            callsite: "cloud_agent_pr_state"
          }).catch(() => {});
          this._patchPullRequestStateForAgent(e, u => ({
            ...u,
            prUrl: c,
            baseBranch: l?.baseBranch || u.baseBranch,
            isMerged: l?.isMerged,
            isClosed: l?.isClosed,
            mergeableState: l?.mergeableState,
            state: l?.state,
            isDraft: l?.isDraft,
            title: l?.title,
            reviewDecision: l?.reviewDecision,
            isAutoMergeEnabled: l?.isAutoMergeEnabled,
            viewerCanEnableAutoMerge: l?.viewerCanEnableAutoMerge,
            requiresMergeQueue: l?.requiresMergeQueue,
            isInMergeQueue: l?.isInMergeQueue,
            commitCount: l?.commitCount,
            reviewCount: l?.reviewCount,
            reviewers: l?.reviewers,
            requestedReviewers: l?.requestedReviewers,
            canMerge: l?.canMerge,
            mergeError: l?.mergeError,
            mergeBlockedByBase: l?.mergeBlockedByBase,
            blockedOnlyByConflictCheck: l?.blockedOnlyByConflictCheck
          }));
        }
        async _markPullRequestReadyForAgent(e, t) {
          const i = await this.aiService.backgroundComposerSyncClient.convertPullRequestFromDraft(new ozi({
            bcId: e,
            prUrl: t?.trim() || void 0
          }));
          if (!i.success) throw new Error(i.error || "Failed to mark pull request as ready");
          const r = t?.trim() || this._getPrUrlForAgent(e);
          r && (this.prLifecycleStore.applyOptimistic(r, "open"), this.prLifecycleStore.startBurst(r, {
            skipCache: !0
          })), this._patchPullRequestStateForAgent(e, s => !r || Sw(s.prUrl) === Sw(r) ? {
            ...s,
            isDraft: !1,
            state: "open"
          } : s), this._prStatePoller.startBurst(e, {
            skipCache: !0
          });
        }
        async _mergePullRequestForAgent(e, t, n, i) {
          const r = t.trim();
          if (!r) throw new Error(`Cannot merge pull request: missing prUrl for agent ${e}`);
          const o = await this.aiService.backgroundComposerSyncClient.mergePullRequest(new szi({
            prUrl: r,
            mergeMethod: n,
            useMergeQueue: i?.useMergeQueue ?? !1
          }));
          if (!o.success) throw new Error(o.error || "Failed to merge pull request");
          const a = o.wasEnqueued ? Dor(o.mergeQueue) : void 0,
            c = o.wasEnqueued ? QOo(r, a) : void 0;
          c === void 0 ? this.prLifecycleStore.applyOptimistic(r, "merged") : this.pullRequestRepositoryService.markPendingMergeQueueState(c, !0, {
            mergeQueue: a
          }), this.prLifecycleStore.startBurst(c ?? r, {
            skipCache: !0
          });
          const l = new Set((c ?? [r]).map(Sw));
          return this._patchPullRequestStateForAgent(e, u => l.has(Sw(u.prUrl)) ? c !== void 0 ? a === void 0 ? {
            ...u,
            isInMergeQueue: !0
          } : {
            ...u,
            isInMergeQueue: !0,
            mergeQueue: a
          } : {
            ...u,
            isMerged: !0,
            isClosed: !0,
            isDraft: !1,
            state: "merged",
            canMerge: !1,
            mergeError: void 0,
            mergeBlockedByBase: void 0,
            blockedOnlyByConflictCheck: void 0
          } : u), this._prStatePoller.startBurst(e), c === void 0 ? {
            wasEnqueued: !1
          } : a === void 0 ? {
            wasEnqueued: !0,
            queuedPrUrls: c
          } : {
            wasEnqueued: !0,
            queuedPrUrls: c,
            mergeQueue: a
          };
        }
        _getQueueItemsForAgent(e) {
          const t = this._perAgentState(e)?.loadedAgent;
          return !t || t.isDisposed ? [] : t.composerDataHandle.data.queueItems ?? [];
        }
        _reorderQueueForAgent(e, t, n, i) {
          this._runOptimisticQueueMutation(e, r => {
            const s = r.findIndex(c => c.id === t);
            if (s === -1) return r;
            const o = [...r],
              [a] = o.splice(s, 1);
            if (n === null) i ? o.push(a) : o.unshift(a);else {
              const c = o.findIndex(l => l.id === n);
              if (c === -1) o.push(a);else {
                const l = i ? c + 1 : c;
                o.splice(l, 0, a);
              }
            }
            return o;
          }, async () => {
            const s = await this.aiService.backgroundComposerSyncClient.reorderPendingFollowup(new dho({
              bcId: e,
              followupId: t,
              targetFollowupId: n ?? "",
              insertAfter: i
            }));
            await this._assertQueueMutationSuccess("reorder", e, s);
          });
        }
        _reconcileQueueItemsAfterHydration(e, t, n) {
          const i = t.data.queueItems ?? [];
          if (i.length > 0) {
            const r = new Set();
            for (const o of t.data.fullConversationHeadersOnly ?? []) r.add(o.bubbleId), o.serverBubbleId !== void 0 && r.add(o.serverBubbleId);
            for (const [o, a] of Object.entries(t.data.conversationMap ?? {})) {
              r.add(o);
              const c = a?.serverBubbleId;
              c !== void 0 && r.add(c);
            }
            const s = i.filter(o => !r.has(o.id));
            if (s.length !== i.length) {
              qTe(t, this._perAgentState?.(e), s);
              for (const o of i) s.some(a => a.id === o.id) || this._clearEditingStateIfStale(e, t, o.id);
            }
          }
          mT(this._getCloudAgentStatus(e)) || this._refreshQueueFromServer(e, {
            isCurrent: () => this._perAgentState(e)?.postAttachPipelineToken === n
          }).catch(r => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh queue after hydration", {
              agentId: e,
              error: r instanceof Error ? r : void 0
            });
          });
        }
        async _refreshQueueFromServer(e, t) {
          const n = this._perAgentState(e),
            i = n?.loadedAgent;
          if (!i || i.isDisposed || n.pendingResubmit !== void 0 && TYt(n.pendingResubmit)) return;
          const r = mT(this._getCloudAgentStatus(e)),
            o = await this.aiService.backgroundComposerSyncClient.listPendingFollowups(new Xqi({
              bcId: e
            }));
          let a = await G6_(o.pendingFollowups, {
            selectedContextService: this.selectedContextService,
            structuredLogService: this.structuredLogService,
            getBlobStore: () => this._createCachedBlobStoreMigrationView(e)
          });
          const c = new Set(a.map(y => y.id));
          if (i.isDisposed || t?.isCurrent !== void 0 && !t.isCurrent()) return;
          const l = this._perAgentState(e)?.pendingResubmit;
          if (l !== void 0 && TYt(l)) return;
          const u = i.composerDataHandle,
            h = n?.optimisticSteerBubbleIds;
          if (h && h.size > 0) for (const y of [...h]) u.data.conversationMap[y]?.isOptimistic !== !0 && h.delete(y);
          if (!r) for (const y of a) {
            const w = u.data.conversationMap[y.id];
            !(w?.isSteer === !0 && w.isOptimistic === !0) && h?.has(y.id) !== !0 || (h?.delete(y.id), this._rollbackOptimisticSubmitBubbles(u, y.id, e), this.structuredLogService.info("background_composer", "CloudAgentRepository: reverted parked steer to queued follow-up", {
              agentId: e,
              itemId: y.id
            }));
          }
          h && n && (h.size === 0 ? delete n.optimisticSteerBubbleIds : a = a.filter(y => !h.has(y.id))), r && (a = a.filter(y => {
            const w = u.data.conversationMap[y.id];
            return !(w?.isSteer === !0 && w.isOptimistic === !0);
          }));
          const p = p3o(u.data),
            g = n?.pendingClientFollowupBubbleIds,
            f = n !== void 0 && I8_(n) ? n.awaitingForcedUserMessageId : void 0;
          a = a.filter(y => !p.has(y.id) && (g?.has(y.id) !== !0 || y.id === t?.pendingClientFollowupIdToInclude) && y.id !== f);
          const v = n?.inFlightQueueDispatches;
          if (v && v.size > 0) {
            const y = new Map((u.data.queueItems ?? []).map(w => [w.id, w]));
            a = a.flatMap(w => {
              if (!v.has(w.id)) return [w];
              const E = y.get(w.id);
              return E === void 0 ? [] : [E.delivery?.kind === "dispatching" ? {
                ...w,
                delivery: E.delivery
              } : w];
            });
          }
          a = L8_({
            rowsAddedAtMs: n?.unlistedSteerFallbackRowsAddedAtMs,
            listedFollowupIds: c,
            confirmedTranscriptBubbleIds: p,
            localQueueItems: u.data.queueItems ?? [],
            queueItems: a,
            nowMs: Date.now()
          }), n?.unlistedSteerFallbackRowsAddedAtMs?.size === 0 && delete n.unlistedSteerFallbackRowsAddedAtMs, qTe(u, n, a), this._closeListedSubmitNowGaps?.(e, a);
          const b = u.data.editingQueueItemId;
          b && !a.some(y => y.id === b) && this._clearEditingStateIfStale(e, u, b);
        }
        _persistPendingCreationQueueState(e) {
          const t = this._perAgentState(e)?.pendingCreationQueueState;
          if (!t) return;
          const n = {
            isCreating: t.isCreating,
            queueSnapshot: t.queueSnapshot.map(Ear),
            submitNowItems: t.submitNowItems.map(Ear)
          };
          this._cloudAgentCacheService.savePendingCreationQueueState(e, n);
        }
        async _restorePendingCreationQueueStateFromCache(e) {
          const t = this._perAgentState(e)?.pendingCreationQueueState;
          if (t) return t;
          const n = await this._cloudAgentCacheService.loadPendingCreationQueueState(e);
          if (!n) return;
          const r = this._getCloudAgentStatus(e) === yo.CREATING,
            s = {
              isCreating: n.isCreating && r,
              queueSnapshot: [...n.queueSnapshot],
              submitNowItems: [...n.submitNowItems]
            };
          return this._ensurePerAgent(e).pendingCreationQueueState = s, s;
        }
        async _hydratePendingCreationQueueStateAfterLoad(e) {
          const t = this._perAgentState(e),
            n = t?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = t?.pendingCreationQueueState ?? (await this._restorePendingCreationQueueStateFromCache(e));
          if (i) {
            const s = p3o(n.composerDataHandle.data);
            i.queueSnapshot = i.queueSnapshot.filter(o => !s.has(o.id)), i.submitNowItems = i.submitNowItems.filter(o => !s.has(o.id)), qTe(n.composerDataHandle, t, [...i.queueSnapshot]);
          }
          if (i?.isCreating) return;
          let r = !1;
          if (i) try {
            await this._flushPendingCreationQueueIfNeeded(e);
          } catch (s) {
            r = !0, this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush restored pending queue", {
              agentId: e,
              error: s instanceof Error ? s : void 0
            });
          }
          r || (await this._refreshQueueFromServer(e));
        }
        async _runOptimisticQueueMutation(e, t, n) {
          const i = this._perAgentState(e),
            r = i?.loadedAgent;
          if (!r || r.isDisposed) throw new Error(`Agent not loaded: ${e}`);
          const s = r.composerDataHandle,
            o = i?.pendingCreationQueueState;
          if (o?.isCreating) {
            const u = [...(s.data.queueItems ?? [])],
              h = t(u);
            qTe(s, i, h), o.queueSnapshot = [...h], this._persistPendingCreationQueueState(e);
            return;
          }
          await this._flushPendingCreationQueueIfNeeded(e);
          const a = [...(s.data.queueItems ?? [])],
            c = i?.queueGeneration,
            l = t(a);
          s.setData("queueItems", l);
          try {
            await n();
          } catch (u) {
            if (this._perAgentState(e)?.queueGeneration === c) {
              const h = p3o(s.data);
              qTe(s, this._perAgentState?.(e), a.filter(p => !h.has(p.id)));
            } else fc_(s, a, l);
            throw u;
          }
        }
        _clearPendingCreationState(e) {
          this._perAgentState(e)?.pendingCreationQueueState?.creationSettled?.complete(!1), delete this._perAgentState(e)?.pendingCreationQueueState, this._cloudAgentCacheService.deletePendingCreationQueueState(e);
        }
        _markPendingCreationComplete(e) {
          const t = this._perAgentState(e),
            n = t?.pendingCreationQueueState;
          if (n) {
            if (n.isCreating && (t.freshPinNotFoundGraceExpiresAtMs ??= Date.now() + dYh), n.isCreating = !1, delete n.creationAbortController, n.creationSettled?.complete(!0), !n.flushPromise && n.queueSnapshot.length === 0 && n.submitNowItems.length === 0) {
              this._clearPendingCreationState(e);
              return;
            }
            this._persistPendingCreationQueueState(e);
          }
        }
        async _flushPendingCreationQueueIfNeeded(e) {
          const t = this._perAgentState(e),
            n = t?.pendingCreationQueueState;
          if (!n) return;
          if (!(n.queueSnapshot.length > 0 || n.submitNowItems.length > 0)) {
            !n.isCreating && !n.flushPromise ? this._clearPendingCreationState(e) : this._persistPendingCreationQueueState(e);
            return;
          }
          if (n.flushPromise) {
            await n.flushPromise;
            return;
          }
          const r = this._flushPendingCreationQueueInternal(e, n).finally(() => {
            if (t?.pendingCreationQueueState === n) {
              if (n.flushPromise = void 0, !n.isCreating && n.queueSnapshot.length === 0 && n.submitNowItems.length === 0) {
                this._clearPendingCreationState(e);
                return;
              }
              this._persistPendingCreationQueueState(e);
            }
          });
          n.flushPromise = r, await r;
        }
        async _flushPendingCreationQueueInternal(e, t) {
          const n = this._perAgentState(e)?.loadedAgent;
          if (!n || n.isDisposed) return;
          await this._awaitPendingCloudResubmitRelease(e);
          const i = [...t.queueSnapshot],
            r = [...t.submitNowItems];
          if (t.queueSnapshot = [], t.submitNowItems = [], r.length === 0 && i.length === 0) return;
          const s = o => ({
            ...MKh(o),
            ...(this._pendingCreationAttachmentsByQueueItemId?.get(o.id) ?? {})
          });
          try {
            for (const o of r) {
              const a = this._shouldSteerParkedProjectFollowup?.(e, o) === !0;
              a && this._markParkedFollowupAsSteer(e, o.id), await this._sendFollowupRequest(e, o.query, o.id, o.id, s(o), !a, a), this._pendingCreationAttachmentsByQueueItemId?.delete(o.id);
            }
            for (const o of i) await this._sendFollowupRequest(e, o.query, o.id, o.id, s(o)), this._pendingCreationAttachmentsByQueueItemId?.delete(o.id);
          } catch (o) {
            throw t.queueSnapshot = [...i], t.submitNowItems = [...r], this._persistPendingCreationQueueState(e), o;
          }
        }
        _shouldSteerParkedProjectFollowup(e, t) {
          return this._steersIntoProjectKickoff(e, DKh(MKh(t)));
        }
        _steersIntoProjectKickoff(e, t) {
          const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          return mOh({
            cloudAgent: this._findKnownCloudAgent(e),
            composer: n?.data,
            isUserFollowup: t,
            isTransportEligible: () => this.experimentService.checkFeatureGate("agent_context_injection", {
              disableExposureLog: !0
            }),
            isProjectSteeringEnabled: () => this.experimentService.checkFeatureGate("project_followups_use_steering", {
              disableExposureLog: !0
            })
          });
        }
        _markParkedFollowupAsSteer(e, t) {
          const n = this._perAgentState(e),
            i = n?.loadedAgent?.composerDataHandle,
            r = i?.data.conversationMap[t];
          if (n === void 0 || i === void 0 || r?.type !== kr.HUMAN) return;
          const s = i.data.fullConversationHeadersOnly,
            o = s.findIndex(p => p.bubbleId === t),
            a = o >= 0 && pOh({
              cloudAgent: this._findKnownCloudAgent(e),
              composer: {
                ...i.data,
                fullConversationHeadersOnly: s.slice(0, o)
              }
            }),
            c = {
              isSteer: !0,
              ...(a ? {
                isProjectKickoffSteer: !0
              } : {})
            },
            l = n.pendingClientFollowupBubbles,
            u = l?.get(t);
          l !== void 0 && u !== void 0 && l.set(t, {
            ...u,
            ...c
          });
          const h = jE({
            ...r,
            ...c
          });
          bh(() => {
            i.setData("conversationMap", t, "isSteer", !0), a && i.setData("conversationMap", t, "isProjectKickoffSteer", !0), o >= 0 && i.setData("fullConversationHeadersOnly", OG(o, h));
          }), n.optimisticSteerBubbleIds ??= new Set(), n.optimisticSteerBubbleIds.add(t);
        }
        async _assertQueueMutationSuccess(e, t, n) {
          if (n.success) return;
          const i = yVh(n.errorMessage);
          throw this.structuredLogService?.warn("background_composer", "CloudAgentRepository: queue mutation failed", {
            agentId: t,
            operation: e,
            reason: i,
            errorMessage: n.errorMessage
          }), new fFo({
            operation: e,
            agentId: t,
            backendMessage: n.errorMessage
          });
        }
        async _tryRefreshQueueAfterNotFound(e, t, n, i) {
          if (!(i instanceof fFo) || i.operation !== e || i.reason !== "not_found") return !1;
          const r = this._perAgentState(t)?.loadedAgent;
          if (!r || r.isDisposed) return !1;
          try {
            await this._refreshQueueFromServer(t, {
              pendingClientFollowupIdToInclude: n
            });
            const s = this._perAgentState(t)?.loadedAgent;
            return !s || s.isDisposed ? !1 : !this._getQueueItemsForAgent(t).some(o => o.id === n);
          } catch (s) {
            return this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh queue after mutation not-found", {
              agentId: t,
              queueItemId: n,
              operation: e,
              error: s instanceof Error ? s : void 0
            }), !1;
          }
        }
        async _removeFromQueueForAgent(e, t) {
          try {
            await this._runOptimisticQueueMutation(e, i => i.filter(r => r.id !== t), async () => {
              const r = await this.aiService.backgroundComposerSyncClient.deletePendingFollowup(new uho({
                bcId: e,
                followupId: t
              }));
              await this._assertQueueMutationSuccess("delete", e, r);
            });
            const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
            n && this._clearEditingStateIfStale(e, n, t);
          } catch (n) {
            if (await this._tryRefreshQueueAfterNotFound("delete", e, t, n)) return;
            throw n;
          }
        }
        async _updateQueueItemForAgent(e, t, n) {
          const i = await this._convertFilesToImageProtos(n.images),
            s = this._perAgentState(e)?.loadedAgent?.composerDataHandle?.data.queueItems?.find(l => l.id === t),
            o = n.context ?? s?.contextOverride ?? zS(),
            a = this._queueItemEditLeases.get(e),
            c = a?.followupId === t && a.phase === "active";
          try {
            await this._runOptimisticQueueMutation(e, l => (c && this._markQueueEditLeaseFinishing(e, t), l.map(u => u.id === t ? {
              ...u,
              query: n.text,
              richText: n.richText,
              sentByVoiceCall: void 0,
              contextOverride: PI(o)
            } : u)), async () => {
              const u = await this.aiService.backgroundComposerSyncClient.updatePendingFollowup(new lho({
                bcId: e,
                followupId: t,
                updatedMessage: new Nv({
                  type: kr.HUMAN,
                  bubbleId: t,
                  text: n.text,
                  richText: n.richText,
                  images: i,
                  pastChats: g3o(o, h => this.getAgentHeader(h)?.name.value),
                  pastChatsExplicitlySet: !0,
                  replyTo: s?.replyTo
                })
              }));
              await this._assertQueueMutationSuccess("update", e, u);
            });
          } catch (l) {
            throw c && this._restoreQueueEditLeaseActive(e, t), l;
          }
        }
        async _setQueueItemEditingForAgent(e, t, n) {
          await this._queueItemEditingSequencer.queue(e, async () => {
            const i = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
            if (n && !i) throw new Error(`Agent not loaded: ${e}`);
            if (!n) {
              const c = this._queueItemEditLeases.get(e),
                l = c?.followupId === t ? c : void 0,
                u = l?.deferredStart ?? !1,
                h = l?.phase ?? "active",
                p = l?.generation;
              l && (this._queueItemEditLeaseTimers.deleteAndDispose(e), l.phase === "active" && (l.phase = "finishing", this._projectQueueEditLeaseToComposer(e, l)));
              try {
                await this._sendQueueItemEditingState(e, t, !1);
              } catch (f) {
                throw l && p !== void 0 && this._queueEditLeaseStillOwned(e, t, p) && this._installQueueEditLease(e, {
                  followupId: t,
                  generation: p,
                  phase: h,
                  deferredStart: u
                }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to set queue editing state", f instanceof Error ? f : void 0, {
                  agentId: e,
                  queueItemId: t,
                  editing: n
                }), f;
              }
              l && this._dropQueueEditLease(e);
              const g = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
              u && g && g.data.status !== "generating" && g.data.queueItems?.[0]?.id === t && this._optimisticallyStartNextQueuedFollowup(e, g);
              return;
            }
            const r = this._queueItemEditLeases.get(e),
              s = r && r.followupId !== t ? r.followupId : void 0;
            try {
              await this._sendQueueItemEditingState(e, t, !0);
            } catch (c) {
              throw this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to set queue editing state", c instanceof Error ? c : void 0, {
                agentId: e,
                queueItemId: t,
                editing: n
              }), c;
            }
            if (!this._perAgentState(e)?.loadedAgent) return;
            const o = (r?.generation ?? 0) + 1,
              a = r?.followupId === t ? r.deferredStart : !1;
            if (this._installQueueEditLease(e, {
              followupId: t,
              generation: o,
              phase: "active",
              deferredStart: a
            }), s) try {
              await this._sendQueueItemEditingState(e, s, !1);
            } catch (c) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to release previous queue editing hold", {
                agentId: e,
                queueItemId: s,
                error: c instanceof Error ? c : void 0
              });
            }
          });
        }
        async _sendQueueItemEditingState(e, t, n) {
          const i = await this.aiService.backgroundComposerSyncClient.markFollowupEditing(new hho({
            bcId: e,
            followupId: t,
            editing: n
          }));
          if (!i.success) throw new Error(i.errorMessage || "Failed to set queue editing state");
        }
        _projectQueueEditLeaseToComposer(e, t) {
          const n = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          n && (n.setData("editingQueueItemId", t?.phase === "active" ? t.followupId : void 0), n.setData("editingQueueItemGeneration", t?.generation));
        }
        _installQueueEditLease(e, t) {
          this._queueItemEditLeaseTimers.deleteAndDispose(e);
          const n = new CI();
          n.cancelAndSet(() => {
            this._queueItemEditingSequencer.queue(e, async () => {
              const r = this._queueItemEditLeases.get(e);
              !r || r.followupId !== t.followupId || r.generation !== t.generation || (await this._sendQueueItemEditingState(e, t.followupId, !0));
            }).catch(r => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to renew queue editing hold", {
                agentId: e,
                queueItemId: t.followupId,
                error: r instanceof Error ? r : void 0
              });
            });
          }, wYh, rn);
          const i = {
            followupId: t.followupId,
            generation: t.generation,
            phase: t.phase,
            deferredStart: t.deferredStart
          };
          this._queueItemEditLeases.set(e, i), this._queueItemEditLeaseTimers.set(e, n), this._projectQueueEditLeaseToComposer(e, i);
        }
        _dropQueueEditLease(e) {
          this._queueItemEditLeases.get(e) && (this._queueItemEditLeaseTimers.deleteAndDispose(e), this._queueItemEditLeases.delete(e), this._projectQueueEditLeaseToComposer(e, void 0));
        }
        _dropAllQueueEditLeases() {
          for (const e of [...this._queueItemEditLeases.keys()]) this._dropQueueEditLease(e);
        }
        _queueEditLeaseStillOwned(e, t, n) {
          const i = this._queueItemEditLeases.get(e);
          return i?.followupId === t && i.generation === n;
        }
        _markQueueEditLeaseFinishing(e, t) {
          const n = this._queueItemEditLeases.get(e);
          !n || n.followupId !== t || n.phase !== "active" || (n.phase = "finishing", this._projectQueueEditLeaseToComposer(e, n));
        }
        _restoreQueueEditLeaseActive(e, t) {
          const n = this._queueItemEditLeases.get(e);
          !n || n.followupId !== t || n.phase !== "finishing" || (n.phase = "active", n.deferredStart = !1, this._projectQueueEditLeaseToComposer(e, n));
        }
        _isQueueSteeringAvailableForAgent(e) {
          return this._mainBotOwnTurnRuns?.(e) !== !1 && this._getCloudAgentStatus(e) === yo.RUNNING && this.experimentService.checkFeatureGate("agent_context_injection", {
            disableExposureLog: !0
          });
        }
        _mainBotOwnTurnRuns(e) {
          if (!this._isMainBotCloudAgent(e)) return;
          const t = this._perAgentState(e)?.loadedAgent?.backgroundComposerData;
          return t?.status === yo.RUNNING && t.workflowStatus === _d.RUNNING;
        }
        _isProjectRoot(e) {
          const t = this._findKnownCloudAgent(e);
          if (t !== void 0) return t.isProject === !0 && !t.subagentParentId?.trim();
          const n = this.getAgentHeader(e);
          return n?.isProject?.value === !0 && !n.subagentParentId?.trim();
        }
        _isCloudAgentChild(e) {
          const t = this._findKnownCloudAgent(e);
          return t !== void 0 ? !!(t.subagentParentId?.trim() || t.managerAgentId?.trim()) : !!this.getAgentHeader(e)?.subagentParentId?.trim();
        }
        _conversationParentAgentId(e, t) {
          return this.getAgentHeader(e)?.subagentParentId?.trim() || t?.data.subagentInfo?.parentComposerId?.trim() || void 0;
        }
        _isGrokBotAuthoredCloudAgent(e) {
          const t = this._findKnownCloudAgent(e);
          if (t !== void 0) return t.source === Rc.GROK_BOT || t.source === Rc.SAND_CODING_SUBAGENT;
          const n = this.getAgentHeader(e)?.cloudSource;
          return n === Rc.GROK_BOT || n === Rc.SAND_CODING_SUBAGENT;
        }
        _shouldSubmitProjectFollowupAsSteer(e, t, n, i) {
          return mOh({
            cloudAgent: this._findKnownCloudAgent(e),
            composer: t,
            isUserFollowup: n,
            isTransportEligible: () => this._isQueueSteeringAvailableForAgent(e),
            isProjectSteeringEnabled: () => {
              const r = this._projectSteeringGateExposureLogged;
              return this._projectSteeringGateExposureLogged = !0, this.experimentService.checkFeatureGate("project_followups_use_steering", {
                disableExposureLog: r
              });
            },
            preferSteerForUserFollowup: i
          });
        }
        _promoteQueueItemToSteerForAgent(e, t) {
          return this._followupAdmissionSequencer.queue(e, () => this._promoteQueueItemToSteerForAgentNow(e, t));
        }
        _dispatchQueueItemToSteerForAgent(e, t) {
          const n = this._getInFlightQueueDispatch(e, t);
          if (n?.kind === "promote") return n.promise;
          if (n?.kind === "submit_now") return Promise.resolve(!1);
          const i = this._promoteQueueItemToSteerForAgent(e, t);
          return this._trackInFlightQueueDispatch(e, t, {
            kind: "promote",
            promise: i
          }), i;
        }
        _dispatchQueueItemNowForAgent(e, t) {
          const n = this._getInFlightQueueDispatch(e, t);
          if (n?.kind === "submit_now") return n.promise;
          const i = (async () => {
            const r = this._waitForInFlightQueueAdd(e, t);
            let s;
            if (r !== void 0 && n?.kind !== "promote") {
              const o = this._getQueueItemsForAgent(e).find(a => a.id === t);
              o !== void 0 && (s = this._appendOptimisticQueueInterruptBubble(e, o));
            }
            if (r !== void 0 && !(await r)) {
              const o = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
              if (s !== void 0) if (o !== void 0) {
                const a = o.data.conversationMap[s];
                a?.type === kr.HUMAN && a.isOptimistic !== !0 ? o.setData("queueItems", (o.data.queueItems ?? []).filter(c => c.id !== t)) : this._rollbackOptimisticSubmitBubbles(o, s, e);
              } else this._untrackPendingClientFollowupBubble(e, s);
              return;
            }
            n?.kind === "promote" && (await n.promise.then(a => a, () => !1)) || r === void 0 && !this._getQueueItemsForAgent(e).some(o => o.id === t) || (await this._submitQueueItemNowForAgent(e, t, s));
          })();
          return this._trackInFlightQueueDispatch(e, t, {
            kind: "submit_now",
            promise: i
          }), i;
        }
        _getInFlightQueueDispatch(e, t) {
          return this._perAgentState(e)?.inFlightQueueDispatches?.get(t);
        }
        _trackInFlightQueueAdd(e, t, n) {
          const i = this._ensurePerAgent(e);
          (i.inFlightQueueAdds ??= new Map()).set(t, n);
          const s = () => {
            const o = this._perAgentState(e),
              a = o?.inFlightQueueAdds;
            a?.get(t) === n && (a.delete(t), a.size === 0 && o && delete o.inFlightQueueAdds);
          };
          n.then(s, s);
        }
        _waitForInFlightQueueAdd(e, t) {
          const n = this._perAgentState(e)?.inFlightQueueAdds?.get(t);
          if (n !== void 0) return n.then(() => !0, () => !1);
        }
        _trackInFlightQueueDispatch(e, t, n) {
          const i = this._ensurePerAgent(e);
          (i.inFlightQueueDispatches ??= new Map()).set(t, n), this._setQueueItemDispatching(e, t, !0);
          const s = () => {
            const o = this._perAgentState(e),
              a = o?.inFlightQueueDispatches;
            a?.get(t) === n && (a.delete(t), a.size === 0 && o && delete o.inFlightQueueDispatches, this._setQueueItemDispatching(e, t, !1));
          };
          n.promise.then(s, s);
        }