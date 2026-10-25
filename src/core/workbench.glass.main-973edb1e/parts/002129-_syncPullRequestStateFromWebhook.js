_syncPullRequestStateFromWebhook(t, e) {
          const n = t.prUrl?.trim(),
            i = cm0(e, t);
          i && n && this.prLifecycleStore.refreshNow(n, {
            skipCache: !0
          });
          const r = t.managerAgentId?.trim();
          r && e !== void 0 && this._managerPrSource.hasSubscribers(r) && (e.prUrl?.trim() !== n || e.prStatus !== t.prStatus) && (this._managerPrSource.refresh(r), n && this._managerPrSource.refreshRichStatus(r, [n]));
          const s = this._perAgentState(t.bcId)?.loadedAgent;
          if (!s || s.isDisposed) return;
          const o = s.pullRequestState.value,
            l = (o?.type === "resolved" ? o.value : void 0)?.prUrl?.trim(),
            c = !!l && (!n || ap(n) === ap(l));
          n && this._patchPullRequestStateForAgent(t.bcId, u => c ? {
            ...u,
            prUrl: n || u.prUrl
          } : Yp0(u, n)), i && (this._prStatePoller.pause(t.bcId), this._prStatePoller.start(t.bcId));
        }
        _seedBranchPrMappingFromState(t, e, n) {
          const i = jm0(t),
            r = e?.branchName?.trim(),
            s = h2n(r);
          if (s) {
            const o = e?.repoUrl?.trim(),
              l = (o ? t.trackedGitRepos.value.find(c => sTt(c.repoUrl.value, o))?.repoUrl.value?.trim() : void 0) ?? o ?? t.trackedGitRepos.value[0]?.repoUrl.value?.trim();
            l && this.branchMetadataService.seedKnownPrUrl(l, s, e?.prUrl);
          } else !r && n?.allowHeaderBranchFallback && i && this.branchMetadataService.seedKnownPrUrl(i.repoUrl, i.branchName, e?.prUrl);
        }
        _syncPullRequestStateToHeaderAndCloudAgents(t, e, n) {
          const i = n ?? Ljf(this._perAgentState(t)?.loadedAgent?.pullRequestStates?.value),
            r = this._agentHeaders.value.find(s => s.id === t);
          if (r && (r.prUrl.set(Njf({
            candidates: i,
            fallback: e,
            currentPrUrl: r.prUrl.value
          })), n)) {
            this._seedBranchPrMappingFromState(r, e, {
              allowHeaderBranchFallback: !0
            });
            for (const s of n) s !== e && this._seedBranchPrMappingFromState(r, s);
          }
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === t ? {
            ...s,
            prUrl: e?.prUrl,
            isPrMerged: e?.isMerged ?? !1,
            prStatus: e ? lm0(e) : void 0
          } : s), this._saveToCache(this._cloudAgents);
        }
        _patchPullRequestStateForAgent(t, e) {
          const n = this._perAgentState(t)?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = n.pullRequestState.value;
          if (i?.type !== "resolved" || !i.value) return;
          const r = e(i.value);
          Jh(i.value, r) || (n.pullRequestState.set({
            type: "resolved",
            value: r
          }), this._syncPullRequestStateToHeaderAndCloudAgents(t, r));
        }
        async _createPullRequestForAgent(t, e) {
          const n = this._perAgentState(t)?.loadedAgent;
          if (!n || n.isDisposed) throw new Error(`Cannot create pull request: missing loaded agent ${t}`);
          const i = n.pullRequestState.value;
          if (i?.type !== "resolved" || !i.value) throw new Error(`Cannot create pull request: missing pull request state for agent ${t}`);
          if (i.value.prUrl) {
            this.structuredLogService.warn("cloud_agents", "CloudAgentRepository: Create PR requested but a pull request already exists; refreshing state", {
              agentId: t
            }), this._prStatePoller.refreshNow(t, {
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
              bcId: t,
              draft: e?.draft,
              title: e?.title,
              body: e?.body,
              branchName: s || void 0,
              baseBranch: o || void 0
            });
          if (!a.success) throw new Error(a.error || "Failed to create pull request");
          let l = a.prUrl?.trim();
          if (l || (l = (await r.getBackgroundComposerPullRequest(new pCi({
            bcId: t
          }))).prUrl?.trim()), !l) throw new Error("Failed to create pull request");
          const c = await this.pullRequestRepositoryService.getPullRequestLifecycle(l, {
            skipCache: !0,
            callsite: "cloud_agent_pr_state"
          }).catch(() => {});
          this._patchPullRequestStateForAgent(t, u => ({
            ...u,
            prUrl: l,
            baseBranch: c?.baseBranch || u.baseBranch,
            isMerged: c?.isMerged,
            isClosed: c?.isClosed,
            mergeableState: c?.mergeableState,
            state: c?.state,
            isDraft: c?.isDraft,
            title: c?.title,
            reviewDecision: c?.reviewDecision,
            isAutoMergeEnabled: c?.isAutoMergeEnabled,
            viewerCanEnableAutoMerge: c?.viewerCanEnableAutoMerge,
            requiresMergeQueue: c?.requiresMergeQueue,
            isInMergeQueue: c?.isInMergeQueue,
            commitCount: c?.commitCount,
            reviewCount: c?.reviewCount,
            reviewers: c?.reviewers,
            requestedReviewers: c?.requestedReviewers,
            canMerge: c?.canMerge,
            mergeError: c?.mergeError,
            mergeBlockedByBase: c?.mergeBlockedByBase,
            blockedOnlyByConflictCheck: c?.blockedOnlyByConflictCheck
          }));
        }
        async _markPullRequestReadyForAgent(t, e) {
          const i = await this.aiService.backgroundComposerSyncClient.convertPullRequestFromDraft(new yes({
            bcId: t,
            prUrl: e?.trim() || void 0
          }));
          if (!i.success) throw new Error(i.error || "Failed to mark pull request as ready");
          const r = e?.trim() || this._getPrUrlForAgent(t);
          r && (this.prLifecycleStore.applyOptimistic(r, "open"), this.prLifecycleStore.startBurst(r, {
            skipCache: !0
          })), this._patchPullRequestStateForAgent(t, s => !r || ap(s.prUrl) === ap(r) ? {
            ...s,
            isDraft: !1,
            state: "open"
          } : s), this._prStatePoller.startBurst(t, {
            skipCache: !0
          });
        }
        async _mergePullRequestForAgent(t, e, n, i) {
          const r = e.trim();
          if (!r) throw new Error(`Cannot merge pull request: missing prUrl for agent ${t}`);
          const o = await this.aiService.backgroundComposerSyncClient.mergePullRequest(new bes({
            prUrl: r,
            mergeMethod: n,
            useMergeQueue: i?.useMergeQueue ?? !1
          }));
          if (!o.success) throw new Error(o.error || "Failed to merge pull request");
          const a = o.wasEnqueued ? Nms(o.mergeQueue) : void 0,
            l = o.wasEnqueued ? mkl(r, a) : void 0;
          l === void 0 ? this.prLifecycleStore.applyOptimistic(r, "merged") : this.pullRequestRepositoryService.markPendingMergeQueueState(l, !0, {
            mergeQueue: a
          }), this.prLifecycleStore.startBurst(l ?? r, {
            skipCache: !0
          });
          const c = new Set((l ?? [r]).map(ap));
          return this._patchPullRequestStateForAgent(t, u => c.has(ap(u.prUrl)) ? l !== void 0 ? a === void 0 ? {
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
          } : u), this._prStatePoller.startBurst(t), l === void 0 ? {
            wasEnqueued: !1
          } : a === void 0 ? {
            wasEnqueued: !0,
            queuedPrUrls: l
          } : {
            wasEnqueued: !0,
            queuedPrUrls: l,
            mergeQueue: a
          };
        }
        _getQueueItemsForAgent(t) {
          const e = this._perAgentState(t)?.loadedAgent;
          return !e || e.isDisposed ? [] : e.composerDataHandle.data.queueItems ?? [];
        }
        _reorderQueueForAgent(t, e, n, i) {
          this._runOptimisticQueueMutation(t, r => {
            const s = r.findIndex(l => l.id === e);
            if (s === -1) return r;
            const o = [...r],
              [a] = o.splice(s, 1);
            if (n === null) i ? o.push(a) : o.unshift(a);else {
              const l = o.findIndex(c => c.id === n);
              if (l === -1) o.push(a);else {
                const c = i ? l + 1 : l;
                o.splice(c, 0, a);
              }
            }
            return o;
          }, async () => {
            const s = await this.aiService.backgroundComposerSyncClient.reorderPendingFollowup(new CKa({
              bcId: t,
              followupId: e,
              targetFollowupId: n ?? "",
              insertAfter: i
            }));
            await this._assertQueueMutationSuccess("reorder", t, s);
          });
        }
        _reconcileQueueItemsAfterHydration(t, e, n) {
          const i = e.data.queueItems ?? [];
          if (i.length > 0) {
            const r = new Set();
            for (const o of e.data.fullConversationHeadersOnly ?? []) r.add(o.bubbleId), o.serverBubbleId !== void 0 && r.add(o.serverBubbleId);
            for (const [o, a] of Object.entries(e.data.conversationMap ?? {})) {
              r.add(o);
              const l = a?.serverBubbleId;
              l !== void 0 && r.add(l);
            }
            const s = i.filter(o => !r.has(o.id));
            if (s.length !== i.length) {
              u4e(e, this._perAgentState?.(t), s);
              for (const o of i) s.some(a => a.id === o.id) || this._clearEditingStateIfStale(t, e, o.id);
            }
          }
          DA(this._getCloudAgentStatus(t)) || this._refreshQueueFromServer(t, {
            isCurrent: () => this._perAgentState(t)?.postAttachPipelineToken === n
          }).catch(r => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh queue after hydration", {
              agentId: t,
              error: r instanceof Error ? r : void 0
            });
          });
        }
        async _refreshQueueFromServer(t, e) {
          const n = this._perAgentState(t),
            i = n?.loadedAgent;
          if (!i || i.isDisposed || n.pendingResubmit !== void 0 && IPn(n.pendingResubmit)) return;
          const r = DA(this._getCloudAgentStatus(t)),
            o = await this.aiService.backgroundComposerSyncClient.listPendingFollowups(new les({
              bcId: t
            }));
          let a = await Vm0(o.pendingFollowups, {
            selectedContextService: this.selectedContextService,
            structuredLogService: this.structuredLogService,
            getBlobStore: () => this._createCachedBlobStoreMigrationView(t)
          });
          const l = new Set(a.map(b => b.id));
          if (i.isDisposed || e?.isCurrent !== void 0 && !e.isCurrent()) return;
          const c = this._perAgentState(t)?.pendingResubmit;
          if (c !== void 0 && IPn(c)) return;
          const u = i.composerDataHandle,
            d = n?.optimisticSteerBubbleIds;
          if (d && d.size > 0) for (const b of [...d]) u.data.conversationMap[b]?.isOptimistic !== !0 && d.delete(b);
          if (!r) for (const b of a) {
            const y = u.data.conversationMap[b.id];
            !(y?.isSteer === !0 && y.isOptimistic === !0) && d?.has(b.id) !== !0 || (d?.delete(b.id), this._rollbackOptimisticSubmitBubbles(u, b.id, t), this.structuredLogService.info("background_composer", "CloudAgentRepository: reverted parked steer to queued follow-up", {
              agentId: t,
              itemId: b.id
            }));
          }
          d && n && (d.size === 0 ? delete n.optimisticSteerBubbleIds : a = a.filter(b => !d.has(b.id))), r && (a = a.filter(b => {
            const y = u.data.conversationMap[b.id];
            return !(y?.isSteer === !0 && y.isOptimistic === !0);
          }));
          const h = q0l(u.data),
            p = n?.pendingClientFollowupBubbleIds,
            f = n !== void 0 && vv0(n) ? n.awaitingForcedUserMessageId : void 0;
          a = a.filter(b => !h.has(b.id) && (p?.has(b.id) !== !0 || b.id === e?.pendingClientFollowupIdToInclude) && b.id !== f);
          const g = n?.inFlightQueueDispatches;
          if (g && g.size > 0) {
            const b = new Map((u.data.queueItems ?? []).map(y => [y.id, y]));
            a = a.flatMap(y => {
              if (!g.has(y.id)) return [y];
              const S = b.get(y.id);
              return S === void 0 ? [] : [S.delivery?.kind === "dispatching" ? {
                ...y,
                delivery: S.delivery
              } : y];
            });
          }
          a = Cv0({
            rowsAddedAtMs: n?.unlistedSteerFallbackRowsAddedAtMs,
            listedFollowupIds: l,
            confirmedTranscriptBubbleIds: h,
            localQueueItems: u.data.queueItems ?? [],
            queueItems: a,
            nowMs: Date.now()
          }), n?.unlistedSteerFallbackRowsAddedAtMs?.size === 0 && delete n.unlistedSteerFallbackRowsAddedAtMs, u4e(u, n, a), this._closeListedSubmitNowGaps?.(t, a);
          const _ = u.data.editingQueueItemId;
          _ && !a.some(b => b.id === _) && this._clearEditingStateIfStale(t, u, _);
        }
        _persistPendingCreationQueueState(t) {
          const e = this._perAgentState(t)?.pendingCreationQueueState;
          if (!e) return;
          const n = {
            isCreating: e.isCreating,
            queueSnapshot: e.queueSnapshot.map(Ufs),
            submitNowItems: e.submitNowItems.map(Ufs)
          };
          this._cloudAgentCacheService.savePendingCreationQueueState(t, n);
        }
        async _restorePendingCreationQueueStateFromCache(t) {
          const e = this._perAgentState(t)?.pendingCreationQueueState;
          if (e) return e;
          const n = await this._cloudAgentCacheService.loadPendingCreationQueueState(t);
          if (!n) return;
          const r = this._getCloudAgentStatus(t) === Io.CREATING,
            s = {
              isCreating: n.isCreating && r,
              queueSnapshot: [...n.queueSnapshot],
              submitNowItems: [...n.submitNowItems]
            };
          return this._ensurePerAgent(t).pendingCreationQueueState = s, s;
        }
        async _hydratePendingCreationQueueStateAfterLoad(t) {
          const e = this._perAgentState(t),
            n = e?.loadedAgent;
          if (!n || n.isDisposed) return;
          const i = e?.pendingCreationQueueState ?? (await this._restorePendingCreationQueueStateFromCache(t));
          if (i) {
            const s = q0l(n.composerDataHandle.data);
            i.queueSnapshot = i.queueSnapshot.filter(o => !s.has(o.id)), i.submitNowItems = i.submitNowItems.filter(o => !s.has(o.id)), u4e(n.composerDataHandle, e, [...i.queueSnapshot]);
          }
          if (i?.isCreating) return;
          let r = !1;
          if (i) try {
            await this._flushPendingCreationQueueIfNeeded(t);
          } catch (s) {
            r = !0, this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to flush restored pending queue", {
              agentId: t,
              error: s instanceof Error ? s : void 0
            });
          }
          r || (await this._refreshQueueFromServer(t));
        }
        async _runOptimisticQueueMutation(t, e, n) {
          const i = this._perAgentState(t),
            r = i?.loadedAgent;
          if (!r || r.isDisposed) throw new Error(`Agent not loaded: ${t}`);
          const s = r.composerDataHandle,
            o = i?.pendingCreationQueueState;
          if (o?.isCreating) {
            const u = [...(s.data.queueItems ?? [])],
              d = e(u);
            u4e(s, i, d), o.queueSnapshot = [...d], this._persistPendingCreationQueueState(t);
            return;
          }
          await this._flushPendingCreationQueueIfNeeded(t);
          const a = [...(s.data.queueItems ?? [])],
            l = i?.queueGeneration,
            c = e(a);
          s.setData("queueItems", c);
          try {
            await n();
          } catch (u) {
            if (this._perAgentState(t)?.queueGeneration === l) {
              const d = q0l(s.data);
              u4e(s, this._perAgentState?.(t), a.filter(h => !d.has(h.id)));
            } else jLk(s, a, c);
            throw u;
          }
        }
        _clearPendingCreationState(t) {
          this._perAgentState(t)?.pendingCreationQueueState?.creationSettled?.complete(!1), delete this._perAgentState(t)?.pendingCreationQueueState, this._cloudAgentCacheService.deletePendingCreationQueueState(t);
        }
        _markPendingCreationComplete(t) {
          const e = this._perAgentState(t),
            n = e?.pendingCreationQueueState;
          if (n) {
            if (n.isCreating && (e.freshPinNotFoundGraceExpiresAtMs ??= Date.now() + uWf), n.isCreating = !1, delete n.creationAbortController, n.creationSettled?.complete(!0), !n.flushPromise && n.queueSnapshot.length === 0 && n.submitNowItems.length === 0) {
              this._clearPendingCreationState(t);
              return;
            }
            this._persistPendingCreationQueueState(t);
          }
        }
        async _flushPendingCreationQueueIfNeeded(t) {
          const e = this._perAgentState(t),
            n = e?.pendingCreationQueueState;
          if (!n) return;
          if (!(n.queueSnapshot.length > 0 || n.submitNowItems.length > 0)) {
            !n.isCreating && !n.flushPromise ? this._clearPendingCreationState(t) : this._persistPendingCreationQueueState(t);
            return;
          }
          if (n.flushPromise) {
            await n.flushPromise;
            return;
          }
          const r = this._flushPendingCreationQueueInternal(t, n).finally(() => {
            if (e?.pendingCreationQueueState === n) {
              if (n.flushPromise = void 0, !n.isCreating && n.queueSnapshot.length === 0 && n.submitNowItems.length === 0) {
                this._clearPendingCreationState(t);
                return;
              }
              this._persistPendingCreationQueueState(t);
            }
          });
          n.flushPromise = r, await r;
        }
        async _flushPendingCreationQueueInternal(t, e) {
          const n = this._perAgentState(t)?.loadedAgent;
          if (!n || n.isDisposed) return;
          await this._awaitPendingCloudResubmitRelease(t);
          const i = [...e.queueSnapshot],
            r = [...e.submitNowItems];
          if (e.queueSnapshot = [], e.submitNowItems = [], r.length === 0 && i.length === 0) return;
          const s = o => ({
            ...RHf(o),
            ...(this._pendingCreationAttachmentsByQueueItemId?.get(o.id) ?? {})
          });
          try {
            for (const o of r) {
              const a = this._shouldSteerParkedProjectFollowup?.(t, o) === !0;
              a && this._markParkedFollowupAsSteer(t, o.id), await this._sendFollowupRequest(t, o.query, o.id, o.id, s(o), !a, a), this._pendingCreationAttachmentsByQueueItemId?.delete(o.id);
            }
            for (const o of i) await this._sendFollowupRequest(t, o.query, o.id, o.id, s(o)), this._pendingCreationAttachmentsByQueueItemId?.delete(o.id);
          } catch (o) {
            throw e.queueSnapshot = [...i], e.submitNowItems = [...r], this._persistPendingCreationQueueState(t), o;
          }
        }
        _shouldSteerParkedProjectFollowup(t, e) {
          return this._steersIntoProjectKickoff(t, PHf(RHf(e)));
        }
        _steersIntoProjectKickoff(t, e) {
          const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          return QRf({
            cloudAgent: this._findKnownCloudAgent(t),
            composer: n?.data,
            isUserFollowup: e,
            isTransportEligible: () => this.experimentService.checkFeatureGate("agent_context_injection", {
              disableExposureLog: !0
            }),
            isProjectSteeringEnabled: () => this.experimentService.checkFeatureGate("project_followups_use_steering", {
              disableExposureLog: !0
            })
          });
        }
        _markParkedFollowupAsSteer(t, e) {
          const n = this._perAgentState(t),
            i = n?.loadedAgent?.composerDataHandle,
            r = i?.data.conversationMap[e];
          if (n === void 0 || i === void 0 || r?.type !== qr.HUMAN) return;
          const s = i.data.fullConversationHeadersOnly,
            o = s.findIndex(h => h.bubbleId === e),
            a = o >= 0 && XRf({
              cloudAgent: this._findKnownCloudAgent(t),
              composer: {
                ...i.data,
                fullConversationHeadersOnly: s.slice(0, o)
              }
            }),
            l = {
              isSteer: !0,
              ...(a ? {
                isProjectKickoffSteer: !0
              } : {})
            },
            c = n.pendingClientFollowupBubbles,
            u = c?.get(e);
          c !== void 0 && u !== void 0 && c.set(e, {
            ...u,
            ...l
          });
          const d = _R({
            ...r,
            ...l
          });
          Am(() => {
            i.setData("conversationMap", e, "isSteer", !0), a && i.setData("conversationMap", e, "isProjectKickoffSteer", !0), o >= 0 && i.setData("fullConversationHeadersOnly", uJ(o, d));
          }), n.optimisticSteerBubbleIds ??= new Set(), n.optimisticSteerBubbleIds.add(e);
        }
        async _assertQueueMutationSuccess(t, e, n) {
          if (n.success) return;
          const i = cUf(n.errorMessage);
          throw this.structuredLogService?.warn("background_composer", "CloudAgentRepository: queue mutation failed", {
            agentId: e,
            operation: t,
            reason: i,
            errorMessage: n.errorMessage
          }), new nfs({
            operation: t,
            agentId: e,
            backendMessage: n.errorMessage
          });
        }
        async _tryRefreshQueueAfterNotFound(t, e, n, i) {
          if (!(i instanceof nfs) || i.operation !== t || i.reason !== "not_found") return !1;
          const r = this._perAgentState(e)?.loadedAgent;
          if (!r || r.isDisposed) return !1;
          try {
            await this._refreshQueueFromServer(e, {
              pendingClientFollowupIdToInclude: n
            });
            const s = this._perAgentState(e)?.loadedAgent;
            return !s || s.isDisposed ? !1 : !this._getQueueItemsForAgent(e).some(o => o.id === n);
          } catch (s) {
            return this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to refresh queue after mutation not-found", {
              agentId: e,
              queueItemId: n,
              operation: t,
              error: s instanceof Error ? s : void 0
            }), !1;
          }
        }
        async _removeFromQueueForAgent(t, e) {
          try {
            await this._runOptimisticQueueMutation(t, i => i.filter(r => r.id !== e), async () => {
              const r = await this.aiService.backgroundComposerSyncClient.deletePendingFollowup(new wKa({
                bcId: t,
                followupId: e
              }));
              await this._assertQueueMutationSuccess("delete", t, r);
            });
            const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
            n && this._clearEditingStateIfStale(t, n, e);
          } catch (n) {
            if (await this._tryRefreshQueueAfterNotFound("delete", t, e, n)) return;
            throw n;
          }
        }
        async _updateQueueItemForAgent(t, e, n) {
          const i = await this._convertFilesToImageProtos(n.images),
            s = this._perAgentState(t)?.loadedAgent?.composerDataHandle?.data.queueItems?.find(c => c.id === e),
            o = n.context ?? s?.contextOverride ?? Ly(),
            a = this._queueItemEditLeases.get(t),
            l = a?.followupId === e && a.phase === "active";
          try {
            await this._runOptimisticQueueMutation(t, c => (l && this._markQueueEditLeaseFinishing(t, e), c.map(u => u.id === e ? {
              ...u,
              query: n.text,
              richText: n.richText,
              sentByVoiceCall: void 0,
              contextOverride: SS(o)
            } : u)), async () => {
              const u = await this.aiService.backgroundComposerSyncClient.updatePendingFollowup(new kKa({
                bcId: t,
                followupId: e,
                updatedMessage: new ky({
                  type: qr.HUMAN,
                  bubbleId: e,
                  text: n.text,
                  richText: n.richText,
                  images: i,
                  pastChats: V0l(o, d => this.getAgentHeader(d)?.name.value),
                  pastChatsExplicitlySet: !0,
                  replyTo: s?.replyTo
                })
              }));
              await this._assertQueueMutationSuccess("update", t, u);
            });
          } catch (c) {
            throw l && this._restoreQueueEditLeaseActive(t, e), c;
          }
        }
        async _setQueueItemEditingForAgent(t, e, n) {
          await this._queueItemEditingSequencer.queue(t, async () => {
            const i = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
            if (n && !i) throw new Error(`Agent not loaded: ${t}`);
            if (!n) {
              const l = this._queueItemEditLeases.get(t),
                c = l?.followupId === e ? l : void 0,
                u = c?.deferredStart ?? !1,
                d = c?.phase ?? "active",
                h = c?.generation;
              c && (this._queueItemEditLeaseTimers.deleteAndDispose(t), c.phase === "active" && (c.phase = "finishing", this._projectQueueEditLeaseToComposer(t, c)));
              try {
                await this._sendQueueItemEditingState(t, e, !1);
              } catch (f) {
                throw c && h !== void 0 && this._queueEditLeaseStillOwned(t, e, h) && this._installQueueEditLease(t, {
                  followupId: e,
                  generation: h,
                  phase: d,
                  deferredStart: u
                }), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to set queue editing state", f instanceof Error ? f : void 0, {
                  agentId: t,
                  queueItemId: e,
                  editing: n
                }), f;
              }
              c && this._dropQueueEditLease(t);
              const p = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
              u && p && p.data.status !== "generating" && p.data.queueItems?.[0]?.id === e && this._optimisticallyStartNextQueuedFollowup(t, p);
              return;
            }
            const r = this._queueItemEditLeases.get(t),
              s = r && r.followupId !== e ? r.followupId : void 0;
            try {
              await this._sendQueueItemEditingState(t, e, !0);
            } catch (l) {
              throw this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to set queue editing state", l instanceof Error ? l : void 0, {
                agentId: t,
                queueItemId: e,
                editing: n
              }), l;
            }
            if (!this._perAgentState(t)?.loadedAgent) return;
            const o = (r?.generation ?? 0) + 1,
              a = r?.followupId === e ? r.deferredStart : !1;
            if (this._installQueueEditLease(t, {
              followupId: e,
              generation: o,
              phase: "active",
              deferredStart: a
            }), s) try {
              await this._sendQueueItemEditingState(t, s, !1);
            } catch (l) {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to release previous queue editing hold", {
                agentId: t,
                queueItemId: s,
                error: l instanceof Error ? l : void 0
              });
            }
          });
        }
        async _sendQueueItemEditingState(t, e, n) {
          const i = await this.aiService.backgroundComposerSyncClient.markFollowupEditing(new TKa({
            bcId: t,
            followupId: e,
            editing: n
          }));
          if (!i.success) throw new Error(i.errorMessage || "Failed to set queue editing state");
        }
        _projectQueueEditLeaseToComposer(t, e) {
          const n = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          n && (n.setData("editingQueueItemId", e?.phase === "active" ? e.followupId : void 0), n.setData("editingQueueItemGeneration", e?.generation));
        }
        _installQueueEditLease(t, e) {
          this._queueItemEditLeaseTimers.deleteAndDispose(t);
          const n = new JE();
          n.cancelAndSet(() => {
            this._queueItemEditingSequencer.queue(t, async () => {
              const r = this._queueItemEditLeases.get(t);
              !r || r.followupId !== e.followupId || r.generation !== e.generation || (await this._sendQueueItemEditingState(t, e.followupId, !0));
            }).catch(r => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to renew queue editing hold", {
                agentId: t,
                queueItemId: e.followupId,
                error: r instanceof Error ? r : void 0
              });
            });
          }, kWf, Ut);
          const i = {
            followupId: e.followupId,
            generation: e.generation,
            phase: e.phase,
            deferredStart: e.deferredStart
          };
          this._queueItemEditLeases.set(t, i), this._queueItemEditLeaseTimers.set(t, n), this._projectQueueEditLeaseToComposer(t, i);
        }
        _dropQueueEditLease(t) {
          this._queueItemEditLeases.get(t) && (this._queueItemEditLeaseTimers.deleteAndDispose(t), this._queueItemEditLeases.delete(t), this._projectQueueEditLeaseToComposer(t, void 0));
        }
        _dropAllQueueEditLeases() {
          for (const t of [...this._queueItemEditLeases.keys()]) this._dropQueueEditLease(t);
        }
        _queueEditLeaseStillOwned(t, e, n) {
          const i = this._queueItemEditLeases.get(t);
          return i?.followupId === e && i.generation === n;
        }
        _markQueueEditLeaseFinishing(t, e) {
          const n = this._queueItemEditLeases.get(t);
          !n || n.followupId !== e || n.phase !== "active" || (n.phase = "finishing", this._projectQueueEditLeaseToComposer(t, n));
        }
        _restoreQueueEditLeaseActive(t, e) {
          const n = this._queueItemEditLeases.get(t);
          !n || n.followupId !== e || n.phase !== "finishing" || (n.phase = "active", n.deferredStart = !1, this._projectQueueEditLeaseToComposer(t, n));
        }
        _isQueueSteeringAvailableForAgent(t) {
          return this._mainBotOwnTurnRuns?.(t) !== !1 && this._getCloudAgentStatus(t) === Io.RUNNING && this.experimentService.checkFeatureGate("agent_context_injection", {
            disableExposureLog: !0
          });
        }
        _mainBotOwnTurnRuns(t) {
          if (!this._isMainBotCloudAgent(t)) return;
          const e = this._perAgentState(t)?.loadedAgent?.backgroundComposerData;
          return e?.status === Io.RUNNING && e.workflowStatus === Oh.RUNNING;
        }
        _isProjectRoot(t) {
          const e = this._findKnownCloudAgent(t);
          if (e !== void 0) return e.isProject === !0 && !e.subagentParentId?.trim();
          const n = this.getAgentHeader(t);
          return n?.isProject?.value === !0 && !n.subagentParentId?.trim();
        }
        _isCloudAgentChild(t) {
          const e = this._findKnownCloudAgent(t);
          return e !== void 0 ? !!(e.subagentParentId?.trim() || e.managerAgentId?.trim()) : !!this.getAgentHeader(t)?.subagentParentId?.trim();
        }
        _conversationParentAgentId(t, e) {
          return this.getAgentHeader(t)?.subagentParentId?.trim() || e?.data.subagentInfo?.parentComposerId?.trim() || void 0;
        }
        _isGrokBotAuthoredCloudAgent(t) {
          const e = this._findKnownCloudAgent(t);
          if (e !== void 0) return e.source === Ll.GROK_BOT || e.source === Ll.SAND_CODING_SUBAGENT;
          const n = this.getAgentHeader(t)?.cloudSource;
          return n === Ll.GROK_BOT || n === Ll.SAND_CODING_SUBAGENT;
        }
        _shouldSubmitProjectFollowupAsSteer(t, e, n, i) {
          return QRf({
            cloudAgent: this._findKnownCloudAgent(t),
            composer: e,
            isUserFollowup: n,
            isTransportEligible: () => this._isQueueSteeringAvailableForAgent(t),
            isProjectSteeringEnabled: () => {
              const r = this._projectSteeringGateExposureLogged;
              return this._projectSteeringGateExposureLogged = !0, this.experimentService.checkFeatureGate("project_followups_use_steering", {
                disableExposureLog: r
              });
            },
            preferSteerForUserFollowup: i
          });
        }
        _promoteQueueItemToSteerForAgent(t, e) {
          return this._followupAdmissionSequencer.queue(t, () => this._promoteQueueItemToSteerForAgentNow(t, e));
        }
        _dispatchQueueItemToSteerForAgent(t, e) {
          const n = this._getInFlightQueueDispatch(t, e);
          if (n?.kind === "promote") return n.promise;
          if (n?.kind === "submit_now") return Promise.resolve(!1);
          const i = this._promoteQueueItemToSteerForAgent(t, e);
          return this._trackInFlightQueueDispatch(t, e, {
            kind: "promote",
            promise: i
          }), i;
        }
        _dispatchQueueItemNowForAgent(t, e) {
          const n = this._getInFlightQueueDispatch(t, e);
          if (n?.kind === "submit_now") return n.promise;
          const i = (async () => {
            const r = this._waitForInFlightQueueAdd(t, e);
            let s;
            if (r !== void 0 && n?.kind !== "promote") {
              const o = this._getQueueItemsForAgent(t).find(a => a.id === e);
              o !== void 0 && (s = this._appendOptimisticQueueInterruptBubble(t, o));
            }
            if (r !== void 0 && !(await r)) {
              const o = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
              if (s !== void 0) if (o !== void 0) {
                const a = o.data.conversationMap[s];
                a?.type === qr.HUMAN && a.isOptimistic !== !0 ? o.setData("queueItems", (o.data.queueItems ?? []).filter(l => l.id !== e)) : this._rollbackOptimisticSubmitBubbles(o, s, t);
              } else this._untrackPendingClientFollowupBubble(t, s);
              return;
            }
            n?.kind === "promote" && (await n.promise.then(a => a, () => !1)) || r === void 0 && !this._getQueueItemsForAgent(t).some(o => o.id === e) || (await this._submitQueueItemNowForAgent(t, e, s));
          })();
          return this._trackInFlightQueueDispatch(t, e, {
            kind: "submit_now",
            promise: i
          }), i;
        }
        _getInFlightQueueDispatch(t, e) {
          return this._perAgentState(t)?.inFlightQueueDispatches?.get(e);
        }
        _trackInFlightQueueAdd(t, e, n) {
          const i = this._ensurePerAgent(t);
          (i.inFlightQueueAdds ??= new Map()).set(e, n);
          const s = () => {
            const o = this._perAgentState(t),
              a = o?.inFlightQueueAdds;
            a?.get(e) === n && (a.delete(e), a.size === 0 && o && delete o.inFlightQueueAdds);
          };
          n.then(s, s);
        }
        _waitForInFlightQueueAdd(t, e) {
          const n = this._perAgentState(t)?.inFlightQueueAdds?.get(e);
          if (n !== void 0) return n.then(() => !0, () => !1);
        }
        _trackInFlightQueueDispatch(t, e, n) {
          const i = this._ensurePerAgent(t);
          (i.inFlightQueueDispatches ??= new Map()).set(e, n), this._setQueueItemDispatching(t, e, !0);
          const s = () => {
            const o = this._perAgentState(t),
              a = o?.inFlightQueueDispatches;
            a?.get(e) === n && (a.delete(e), a.size === 0 && o && delete o.inFlightQueueDispatches, this._setQueueItemDispatching(t, e, !1));
          };
          n.promise.then(s, s);
        }