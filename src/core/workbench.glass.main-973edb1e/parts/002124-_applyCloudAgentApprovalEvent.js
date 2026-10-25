_applyCloudAgentApprovalEvent(t, e) {
          const n = e.approval;
          if (n === void 0 || n.approvalId === "") return;
          const i = F0l(n.state);
          if (i === void 0) return;
          const r = this._ensurePerAgent(t),
            s = O0l(n, t);
          if (i === "pending") {
            if (r.settledApprovalIds.has(n.approvalId) || r.pendingApprovals.has(n.approvalId)) return;
            r.pendingApprovals.set(n.approvalId, s), this._armCloudAgentApprovalExpiry?.(t, s);
          } else if (r.settledApprovalIds.add(n.approvalId), this._clearCloudAgentApprovalExpiry?.(r, n.approvalId), !r.pendingApprovals.delete(n.approvalId)) {
            this._onDidChangeCloudAgentApprovals.fire({
              agentId: t,
              approval: s,
              state: i
            });
            return;
          }
          r.pendingApprovalsSnapshot = Array.from(r.pendingApprovals.values()), this._markApprovalHeadersDirty?.(t), this._onDidChangeCloudAgentApprovals.fire({
            agentId: t,
            approval: s,
            state: i
          });
        }
        _armCloudAgentApprovalExpiry(t, e) {
          if (e.expiresAtMs === void 0) return;
          const n = this._ensurePerAgent(t);
          this._clearCloudAgentApprovalExpiry(n, e.approvalId);
          const i = Math.min(Math.max(e.expiresAtMs - Date.now(), 0) + 1e3, 2147483647);
          n.pendingApprovalExpiryTimers ??= new ua(), n.pendingApprovalExpiryTimers.set(e.approvalId, $l(() => {
            this._expireCloudAgentApprovalLocally({
              agentId: t,
              approvalId: e.approvalId
            });
          }, i));
        }
        _clearCloudAgentApprovalExpiry(t, e) {
          t.pendingApprovalExpiryTimers?.deleteAndDispose(e);
        }
        _expireCloudAgentApprovalLocally(t) {
          this._settleCloudAgentApprovalLocally({
            ...t,
            state: "expired"
          });
        }
        _settleCloudAgentApprovalLocally(t) {
          const {
              agentId: e,
              approvalId: n,
              state: i
            } = t,
            r = this._ensurePerAgent(e),
            s = r.pendingApprovals.get(n);
          r.pendingApprovalExpiryTimers?.deleteAndDispose(n), !(r.settledApprovalIds.has(n) && s === void 0) && (r.settledApprovalIds.add(n), s !== void 0 && (r.pendingApprovals.delete(n), r.pendingApprovalsSnapshot = Array.from(r.pendingApprovals.values()), r.pendingApprovals.size === 0 && this._scheduleUpdatesStreamReconcileRefresh?.({
            trigger: "approval_settled",
            bcId: e
          }), this._markApprovalHeadersDirty?.(e)), this._onDidChangeCloudAgentApprovals.fire({
            agentId: e,
            approval: s ?? vHf(e, n),
            state: i
          }));
        }
        _hasPendingCloudAgentApprovals(t) {
          return (this._perAgentState?.(t)?.pendingApprovals?.size ?? 0) > 0;
        }
        getPendingCloudAgentApprovals(t) {
          return this._perAgentState(t)?.pendingApprovalsSnapshot ?? iPi;
        }
        async fetchCloudAgentApproval(t) {
          const {
              approvalId: e,
              agentId: n
            } = t,
            r = await (await this.aiService.backgroundComposerClient()).getOriginAgentApproval(new uYa({
              approvalId: e
            })),
            s = r.approval,
            o = s === void 0 ? void 0 : this._findAgentIdForApproval(s.approvalId) ?? n,
            a = s === void 0 ? void 0 : F0l(s.state);
          return s !== void 0 && o !== void 0 && a !== void 0 && a !== "pending" && this._settleCloudAgentApprovalLocally({
            agentId: o,
            approvalId: s.approvalId,
            state: a
          }), {
            summary: r.summary,
            approval: s === void 0 ? void 0 : O0l(s, o ?? ""),
            state: a
          };
        }
        async resolveCloudAgentApproval(t) {
          const {
              agentId: e,
              approvalId: n,
              decision: i
            } = t,
            s = await (await this.aiService.backgroundComposerClient()).resolveOriginAgentApproval(new cYa({
              approvalId: n,
              resolution: i === "approved" ? GJr.APPROVED : GJr.DENIED
            })),
            o = this._ensurePerAgent(e),
            a = o.pendingApprovals.get(n);
          return o.settledApprovalIds.add(n), a !== void 0 && (o.pendingApprovals.delete(n), this._clearCloudAgentApprovalExpiry?.(o, n), o.pendingApprovalsSnapshot = Array.from(o.pendingApprovals.values()), this._markApprovalHeadersDirty?.(e)), this._onDidChangeCloudAgentApprovals.fire({
            agentId: e,
            approval: a ?? vHf(e, n),
            state: s.accepted ? i : "cancelled"
          }), s.accepted;
        }
        _findAgentIdForApproval(t) {
          for (const e of this._agentRecords.values()) if (e.pendingApprovals.has(t)) return e.agentId;
        }
        _noteConversationContentActivity(t) {
          const e = this._cloudAgents.find(r => r.bcId === t);
          if (e === void 0 || e.status !== Io.FINISHED && e.status !== Io.ERROR && e.status !== Io.EXPIRED) return;
          const n = Date.now(),
            i = this._conversationLivenessReconcileLastAtMs.get(t);
          i !== void 0 && n - i < mWf || (this._conversationLivenessReconcileLastAtMs.set(t, n), this.structuredLogService.debug("background_composer", "CloudAgentRepository: conversation streaming for a terminal-status listed row; reconciling", {
            agentId: t,
            listedStatus: String(e.status)
          }), this._scheduleUpdatesStreamReconcileRefresh({
            trigger: "conversation_liveness",
            bcId: t
          }));
        }
        _replayStatusEventOntoFetchedRow(t) {
          if (t.kind !== nV.STATUS_CHANGED && t.kind !== nV.UNREAD_CHANGED) return;
          const e = this._loadableSubagents?.get(t.bcId);
          if (e === void 0) return;
          const n = t.updatedAtMs > 0n ? Number(t.updatedAtMs) : void 0;
          n !== void 0 && e.rowUpdatedAtMs !== void 0 && e.rowUpdatedAtMs >= n || this._applyCloudAgentUpdateEvent(t);
        }
        _scheduleUpdatesStreamReconcileRefresh(t) {
          if (t.trigger === "update_event" && t.event.source === Ll.MAIN_BOT) {
            this._recordCloudListReconcile(t, "hidden");
            const {
              event: e
            } = t;
            this.ensureLoadableCloudSubagent(e.bcId).then(() => this._replayStatusEventOntoFetchedRow(e));
            return;
          }
          if (t.trigger === "update_event" && this._isUnheldListHiddenRun(t.event)) {
            this._recordCloudListReconcile(t, "hidden");
            return;
          }
          if (this._updatesStreamReconcilePending) {
            this._recordCloudListReconcile(t, "coalesced");
            return;
          }
          this._recordCloudListReconcile(t, "scheduled"), this._updatesStreamReconcilePending = !0, $l(() => {
            this._updatesStreamReconcilePending = !1, this._updatesStreamReconcileRefreshesInFlight++, this._updatesStreamDivergenceSuppressedUntilMs = Date.now() + pWf, this.refresh().catch(e => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream reconcile refresh failed", {
                error: e instanceof Error ? e : void 0
              });
            }).finally(() => {
              this._updatesStreamReconcileRefreshesInFlight--;
            });
          }, this._updatesStreamConfigMs("reconcile_delay_ms"), this._store);
        }
        _recordCloudListReconcile(t, e) {
          let n, i;
          switch (t.trigger) {
            case "snapshot":
              n = "snapshot", i = "none";
              break;
            case "update_event":
              n = nV[t.event.kind]?.toLowerCase() ?? "unknown_kind", i = this._cloudAgentRowHolder(t.event.bcId, t.event.source);
              break;
            case "approval_settled":
            case "conversation_liveness":
            case "workflow_status":
              n = t.trigger, i = this._cloudAgentRowHolder(t.bcId, void 0);
              break;
          }
          this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.reconcile",
            tags: {
              trigger: n,
              holder: i,
              outcome: e
            }
          });
        }
        _isUnheldListHiddenRun(t) {
          return t.source !== void 0 && this._excludedHiddenCloudAgentSources().has(t.source) && this._cloudAgentRowHolder(t.bcId, t.source) === "unheld";
        }
        _cloudAgentRowHolder(t, e) {
          return EPn(this._cloudAgents, t) !== void 0 ? "listed" : this._loadableSubagents.has(t) ? "loadable" : this._projectManagerIdsForWorker(t).length > 0 ? "project_worker" : nAi(e) || e === Ll.AS_SIDE_CHAT_FROM_CLOUD ? "unheld_child" : "unheld";
        }
        _scheduleListedRowRefetch(t) {
          this._listedRowRefetches.set(t.bcId, t), !this._listedRowRefetchPending && (this._listedRowRefetchPending = !0, $l(async () => {
            try {
              for (; this._listedRowRefetches.size > 0;) await this._refetchListedRows();
            } finally {
              this._listedRowRefetchPending = !1;
            }
          }, this._updatesStreamConfigMs("reconcile_delay_ms"), this._store));
        }
        async _refetchListedRows() {
          const t = [...this._listedRowRefetches.values()];
          this._listedRowRefetches.clear();
          const e = d => this._loadableSubagents.has(d.bcId),
            n = d => {
              for (const h of d) e(h) || this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: h
              });
            };
          let i = t;
          if (this._isFetching && (n(t), i = t.filter(e), i.length === 0)) return;
          const r = xi(),
            s = this._cloudAgentListSnapshots.captureScope();
          this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.row_refetch",
            value: i.length
          });
          let o;
          try {
            o = await this._fetchCloudAgentsByIds({
              bcIds: i.map(d => d.bcId),
              requestId: r,
              rpcTimeoutMs: this._listRpcTimeoutMsOverride ?? EIt
            });
          } catch (d) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Listed row refetch failed; reconciling the list", {
              requestId: r,
              error: d instanceof Error ? d : void 0
            }), n(i);
            return;
          }
          if (!this._cloudAgentListSnapshots.isCurrentScope(s) || this.cursorAuthenticationService.getTeamId() !== s.selectedTeamId) return;
          const a = new Map(o.map(d => [d.bcId, d])),
            l = this.cursorAuthenticationService.getCurrentAuthId?.(),
            c = [];
          this._cloudAgents = this._cloudAgents.map(d => {
            const h = a.get(d.bcId);
            if (h === void 0) return d;
            const [p] = vPi(this.storageService, l, [$Kt(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(h, d)))]);
            return c.push({
              agent: p,
              previousAgent: d
            }), p;
          });
          const u = [];
          for (const [d, h] of a) {
            const p = this._loadableSubagents.get(d);
            if (p === void 0 || EPn(this._cloudAgents, d) !== void 0) continue;
            const [f] = vPi(this.storageService, l, [$Kt(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(h, p)))]);
            u.push({
              agent: f,
              previousAgent: p
            });
          }
          if (!(c.length === 0 && u.length === 0)) {
            c.length > 0 && (this._markAgentHeadersDirty(c.map(({
              agent: d
            }) => d.bcId)), this._saveToCache(this._cloudAgents));
            for (const {
              agent: d
            } of u) this._patchLoadableSubagent(d.bcId, d);
            for (const d of [...c, ...u]) this._syncLoadedAgentFromListedRow(d);
            this._managerPrSource.refreshSubscribedIfStale();
          }
        }
        _recordUpdatesStreamDivergence(t, e) {
          if (!this._updatesStreamHealthy || this._updatesStreamReconcilePending || this._updatesStreamReconcileRefreshesInFlight > 0 || Date.now() < this._updatesStreamDivergenceSuppressedUntilMs) return;
          const n = new Map(t.map(s => [s.bcId, s]));
          let i = 0,
            r = 0;
          for (const s of e) {
            const o = n.get(s.bcId);
            if (o === void 0) {
              i++;
              continue;
            }
            (o.status !== s.status || o.isArchived !== s.isArchived || o.isUnread !== s.isUnread) && r++;
          }
          i === 0 && r === 0 || (this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.divergence",
            tags: {
              missing_rows: String(Math.min(i, 10)),
              stale_fields: String(Math.min(r, 10))
            }
          }), this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream diverged from safety poll", {
            missingRows: i,
            staleFields: r
          }));
        }
        _isWithinCloudAgentListRateLimitBackoff() {
          return this._remainingCloudAgentListBackoffMs() > 0;
        }
        _handleCloudAgentListPollingStateChange() {
          this._maybeStartCloudAgentUpdatesStream(), this._syncHeaderLeasesToUpdatesStreamArm();
          const t = this._pollTimer !== void 0,
            e = this._isWithinCloudAgentListRateLimitBackoff();
          this._resyncCloudAgentListPollTimer(), !t && this._isCloudAgentListPollingEnabled() && !e && this.refresh().catch(n => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Refresh on polling state change failed", n instanceof Error ? n : void 0);
          });
        }
        _initializeCloudListAuthenticationIdentity() {
          const t = this._cloudListAuthenticationIdentityGeneration;
          this.cursorAuthenticationService.getAccessToken().then(e => {
            t === this._cloudListAuthenticationIdentityGeneration && (this._cloudListAuthenticationIdentity = this._resolveCloudListAuthenticationIdentity(e));
          }, () => {});
        }
        _resolveCloudListAuthenticationIdentity(t) {
          return t === void 0 ? null : this.cursorAuthenticationService.getAuthIdFromToken(t);
        }
        _handleCloudListAuthenticationChange(t) {
          const e = this._cloudListAuthenticationIdentity,
            n = this._resolveCloudListAuthenticationIdentity(t);
          this._cloudListAuthenticationIdentityGeneration++, this._cloudListAuthenticationIdentity = n, !(typeof n == "string" && e === n) && (e === void 0 && (typeof n == "string" && this._cloudListCacheHydratedAuthId === n || typeof n == "string" && this._cloudListCacheHydratedAuthId === void 0 && this._cloudAgents.length === 0) || (this._clearAccountOwnedState(typeof e == "string" ? e : this._cloudListCacheHydratedAuthId), this._requestCloudListRefresh("authentication")));
        }
        _handleCloudListSelectedTeamChange() {
          this._cloudAgentListSnapshots.updateSelectedTeam(this.cursorAuthenticationService.getTeamId()) && (this._projectWorkerMembership.reset("team-change"), this._resetLoadableSubagentRowRefetches(), this._onDemandDisplayedCloudAgentIds.size > 0 && (this._cloudAgents = this._cloudAgents.filter(e => !this._onDemandDisplayedCloudAgentIds.has(e.bcId)), this._onDemandDisplayedCloudAgentIds.clear(), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this._requestCloudListRefresh("selected team"));
        }
        _requestCloudListRefresh(t) {
          this.refresh().catch(e => {
            this.structuredLogService.warn("background_composer", `CloudAgentRepository: Refresh after ${t} change failed`, {
              error: e instanceof Error ? e : void 0
            });
          });
        }
        _refreshIfPinnedAgentMissingFromList(t) {
          const e = this._cloudAgents.some(n => n.bcId === t);
          wc(t) && !e && this._requestCloudListRefresh("pin");
        }
        setMockCloudAgentsForTesting(t) {
          const e = new Map(this._cloudAgents.map(n => [n.bcId, n]));
          this._cloudAgents = t.map(n => this._canonicalizeCloudAgent(n, e.get(n.bcId))).filter(n => jKt(n)).map(n => $Kt(n)), this._syncAgentHeaders();
        }
        async refresh() {
          if (this.cursorAuthenticationService?.isBackgroundComposerEnabled() === !1) {
            this._initialRefreshDeferred.isSettled || this._initialRefreshDeferred.complete(void 0), this._resyncCloudAgentListPollTimer();
            return;
          }
          if (this._isFetching) {
            this._refreshQueuedWhileFetching = !0;
            return;
          }
          this._isFetching = !0;
          const t = xi(),
            e = this._listRpcTimeoutMsOverride ?? EIt,
            n = this._cloudAgentListSnapshots.captureScope(),
            i = this._readCloudAgentListQuery();
          this._lastStartedCloudAgentListQuery = i;
          try {
            const r = n.selectedTeamId;
            this._syncPinnedAgentIds();
            const s = this._pinMutationGeneration,
              o = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds].filter(wc)),
              a = this._fetchCloudAgentListPages({
                requestId: t,
                rpcTimeoutMs: e,
                teamId: r
              }, i),
              l = re => this._fetchPinnedCloudAgents({
                requestId: t,
                rpcTimeoutMs: e,
                pinnedAgentIds: re
              }).catch(se => (this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch pinned cloud agents", {
                requestId: t,
                error: se instanceof Error ? se : void 0
              }), [])),
              c = a.then(({
                firstPage: re
              }) => !this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId ? [] : (re.didLoadPinnedState && this._pinMutationGeneration === s && this._setServerPinnedBcIds(this._preserveInteractivePinBaselines(this._applyPendingPinOverridesToListIds(re.pinnedBcIds))), l([...new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds])]))),
              u = new Set(this._onDemandDisplayedCloudAgentIds),
              d = this._fetchCloudAgentsByIds({
                bcIds: [...u],
                requestId: t,
                rpcTimeoutMs: e
              }).catch(re => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch on-demand displayed cloud agents", {
                  requestId: t,
                  error: re instanceof Error ? re : void 0
                });
              }),
              h = a.then(re => {
                if (!this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId) return [];
                const se = new Set(re.composers.map(le => le.bcId)),
                  oe = this._cloudAgents.filter(le => BHf(le) && !se.has(le.bcId)).map(le => le.bcId);
                return this._fetchProjectRootCloudAgents({
                  requestId: t,
                  rpcTimeoutMs: e,
                  bcIds: oe
                });
              }).catch(re => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch project root cloud agents", {
                  requestId: t,
                  error: re instanceof Error ? re : void 0
                });
              }),
              [p, f, g, _] = await Promise.all([a, c, d, h]),
              b = p.firstPage;
            if (!this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId || (await this._ensureSideChatSyncStatesLoaded?.(), !this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId)) return;
            const y = new Map(this._cloudAgents.map(re => [re.bcId, re])),
              S = new Map();
            for (const re of p.composers) S.set(re.bcId, re);
            const k = [...S.values()].filter(re => avl(re)).map(re => this._canonicalizeCloudAgent(re, y.get(re.bcId))),
              w = (g ?? []).map(re => this._canonicalizeCloudAgent(re, y.get(re.bcId))).filter(re => this._onDemandDisplayedCloudAgentIds.has(re.bcId) && jKt(re)),
              T = (_ ?? []).filter(re => avl(re)).map(re => this._canonicalizeCloudAgent(re, y.get(re.bcId))),
              I = new Map(k.map(re => [re.bcId, re])),
              A = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds].filter(wc)),
              P = new Set();
            for (const re of f) A.has(re.bcId) && (P.add(re.bcId), I.set(re.bcId, this._canonicalizeCloudAgent(re, y.get(re.bcId))));
            for (const re of w) I.set(re.bcId, re);
            for (const re of T) I.set(re.bcId, re);
            const M = [...I.values()].map(re => this._applyLocalRowOverrides(re)),
              N = new Set(M.map(re => re.bcId)),
              O = new Set([...S.keys(), ...P, ...(_ ?? []).map(re => re.bcId)]),
              U = this._cloudAgents.filter(re => re.status === Io.CREATING && !N.has(re.bcId) && this._perAgentState(re.bcId)?.createdInThisWindow === !0),
              j = new Set(U.map(re => re.bcId)),
              $ = this._cloudAgents.filter(re => this._onDemandDisplayedCloudAgentIds.has(re.bcId) && (g === void 0 || !u.has(re.bcId)) && !j.has(re.bcId) && !O.has(re.bcId) && jKt(re)),
              H = _ === void 0 ? this._cloudAgents.filter(re => re.isProject === !0 && !re.subagentParentId?.trim() && !j.has(re.bcId) && !O.has(re.bcId)) : [],
              W = new Set([...U, ...$, ...H].map(re => re.bcId)),
              z = new Map(I);
            for (const re of O) z.set(re, !0);
            const K = p.listComplete ? [] : this._cloudAgents.filter(re => o.has(re.bcId) && !A.has(re.bcId) && !W.has(re.bcId) && !z.has(re.bcId));
            for (const re of K) W.add(re.bcId);
            const G = i.excludeArchived ? this._cloudAgents.filter(re => re.isArchived && !W.has(re.bcId) && !z.has(re.bcId)) : [];
            for (const re of G) W.add(re.bcId);
            const Y = p.listComplete ? new Set() : new Set(this._collectUncoveredKnownCloudAgentIds(z)),
              Q = this._cloudAgents.filter(re => Y.has(re.bcId) && !W.has(re.bcId) && !(re.isProject === !0 && !re.subagentParentId?.trim()));
            this._recordUpdatesStreamDivergence(this._cloudAgents, M), this._cloudAgents = [...U, ...$, ...H, ...K, ...G, ...Q, ...M].map(re => $Kt(re)), this._cloudAgents = vPi(this.storageService, this.cursorAuthenticationService.getCurrentAuthId?.(), this._cloudAgents);
            const X = [],
              ee = this._sidebarCloudAgentFilter();
            for (const re of this._cloudAgents) !H0l(re, ee) && this._prepareLoadableAgentPromotion(re.bcId) && X.push(re.bcId);
            const te = new Set(this._cloudAgents.map(re => re.bcId)),
              ie = new Set(k.map(re => re.bcId));
            for (const re of this._onDemandDisplayedCloudAgentIds) (!te.has(re) || ie.has(re)) && this._onDemandDisplayedCloudAgentIds.delete(re);
            this._clearStaleOptimisticCloudAgentRenameTransitions(new Set(this._cloudAgents.map(re => re.bcId))), this._saveToCache(this._cloudAgents), this._hasServerAgentList = !0, this._syncAgentHeaders(), nYt(YEt.didApplyServerCloudAgentList);
            for (const re of X) this._loadableSubagentHeaders.delete(re), this._cloudSubagentLeases?.hasAny(re) === !0 && this._reconcileLoadableSubagentHeaderStream(re);
            this._cloudAgentListSnapshots.publish(n, this._agentHeaders.value.filter(re => N.has(re.id)).map(re => ({
              conversationId: re.id,
              title: re.name.value,
              recency: re.lastUpdatedAt.value,
              isArchived: re.isArchived.value,
              branches: oi0(re.trackedGitRepos.value)
            })));
            for (const re of M) this._syncLoadedAgentFromListedRow({
              agent: re,
              previousAgent: y.get(re.bcId)
            });
            for (const re of this._loadableSubagents?.keys() ?? []) {
              const se = this._perAgentState(re);
              se?.loadedAgent && (this._startWorkspaceConnectionAfterVmReady(re), se.pendingCreationQueueState?.isCreating === !1 && this._flushPendingCreationQueueIfNeeded(re).catch(oe => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to retry pending side-chat queue", {
                  agentId: re,
                  error: oe instanceof Error ? oe : void 0
                });
              })), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(re);
            }
            for (const re of N) this._generatingOnlyFromCachedList?.delete(re);
            this._projectWorkerMembership.refreshSubscribed("poll"), this._managerPrSource.refreshSubscribedIfStale();
          } catch (r) {
            if (zTt(r)) {
              const s = prl({
                error: r,
                normalIntervalMs: this._getCloudAgentListPollIntervalMs()
              });
              this._noteCloudAgentListRateLimited(s), this.structuredLogService.warn("background_composer", "CloudAgentRepository: list rate limited (429), backing off", {
                requestId: t,
                backoffMs: s
              });
            } else this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to fetch", r instanceof Error ? r : void 0, {
              requestId: t
            });
          } finally {
            if (this._isFetching = !1, this._lastCloudAgentListRefreshSettledAtMs = Date.now(), this._initialRefreshDeferred.isSettled || this._initialRefreshDeferred.complete(void 0), this._resyncCloudAgentListPollTimer(), this._refreshQueuedWhileFetching) {
              this._refreshQueuedWhileFetching = !1;
              const r = this._queuedRefreshCompletion;
              this._queuedRefreshCompletion = void 0, this._isWithinCloudAgentListRateLimitBackoff() ? r?.complete(void 0) : this.refresh().then(() => r?.complete(void 0), s => r?.error(s));
            }
          }
        }
        async refreshAndWait() {
          if (!this._isFetching) {
            await this.refresh();
            return;
          }
          this._refreshQueuedWhileFetching = !0, await (this._queuedRefreshCompletion ??= new df()).p;
        }
        async refreshIfDue() {
          if (this._isFetching || this._isWithinCloudAgentListRateLimitBackoff()) return;
          const t = this._lastCloudAgentListRefreshSettledAtMs;
          t !== void 0 && Date.now() - t < this._getCloudAgentListPollIntervalMs() || (await this.refresh());
        }
        getProjectWorkerMembership(t) {
          return this._projectWorkerMembership.getSnapshot(t);
        }
        subscribeToProjectWorkerMembership(t, e) {
          return wc(t) ? this._projectWorkerMembership.subscribe(t, e) : at.None;
        }
        getManagerPrs(t) {
          return wc(t) ? this._managerPrSource.get(t) : {
            kind: "failed"
          };
        }
        subscribeToManagerPrs(t, e) {
          return wc(t) ? this._managerPrSource.subscribe(t, e) : at.None;
        }
        _setProjectWorkerStatusSeed(t, e, n) {
          if (n === Io.UNSPECIFIED) return;
          if (this._perAgentState(e)?.loadedAgent !== void 0) {
            this._projectWorkerStatusProjectionById.delete(e), n === Io.RUNNING && this.noteCloudSubagentRunDispatched(e);
            return;
          }
          const i = this._resolveAuthoritativeBackgroundComposerStatus?.(e, n, void 0, "list");
          if (i?.deferred === !0) n = i.status ?? n;else {
            n = i?.status ?? n;
            const o = this._applyUpdatesStreamPatchOverlay?.({
              bcId: e,
              createdAt: 0,
              workspaceRootPath: "",
              status: n,
              isArchived: !1,
              hasStartedVm: !1,
              isOwnedByDifferentTeamMember: !1
            }).status;
            o !== void 0 && o !== Io.UNSPECIFIED && (n = o);
          }
          if (this._projectWorkerStatusProjectionById.set(e, n), this._loadableSubagents?.has(e)) {
            this._patchLoadableSubagent(e, {
              status: n
            });
            return;
          }
          const r = this._getMutableAgentHeader(e);
          if (r !== void 0) {
            UYt(r.status, this._resolveCloudHeaderStatus(e)), r.hasPendingInteraction !== void 0 && UYt(r.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(e));
            return;
          }
          this._projectWorkerStatusSeededHeaderIds.add(e);
          const s = {
            bcId: e,
            createdAt: 0,
            workspaceRootPath: "",
            status: n,
            isArchived: !1,
            hasStartedVm: !1,
            isOwnedByDifferentTeamMember: !1,
            managerAgentId: t
          };
          this._loadableSubagentHeaders.set(e, this._makeAgentHeader(s));
        }
        _clearProjectWorkerStatusSeeds() {
          for (const t of this._projectWorkerStatusSeededHeaderIds) this._loadableSubagentHeaders.delete(t);
          this._projectWorkerStatusSeededHeaderIds.clear(), this._projectWorkerStatusProjectionById.clear();
        }
        _getCloudAgentStatus(t) {
          return this._cloudAgents.find(e => e.bcId === t)?.status ?? this._loadableSubagents?.get(t)?.status ?? this._perAgentState(t)?.loadedAgent?.backgroundComposerData?.status;
        }
        async _archiveStaleLocalMirrorAfterMintedMigration(t) {
          const e = t.trim();
          if (e.length !== 0) try {
            await this.archiveAgent(e, {
              closePullRequest: !1,
              suppressFailureNotification: !0,
              cleanupWorktrees: !1
            });
          } catch (n) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to archive stale LOCAL mirror after minted cloud migration", {
              mirrorBcId: e,
              error: n instanceof Error ? n : void 0
            });
          }
        }
        _setCloudAgentArchived(t, e) {
          const n = this._cloudAgents.find(c => c.bcId === t),
            i = this._loadableSubagents.get(t),
            r = n?.isArchived ?? i?.isArchived,
            s = n !== void 0 && n.isArchived !== e,
            o = i !== void 0 && i.isArchived !== e;
          if (!s && !o) return r;
          const a = this._cloudAgents,
            l = o ? i : void 0;
          s && (this._cloudAgents = this._cloudAgents.map(c => c.bcId === t ? {
            ...c,
            isArchived: e
          } : c)), o && this._patchLoadableSubagent(t, {
            isArchived: e
          });
          try {
            s && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
          } catch (c) {
            this._cloudAgents = a, l !== void 0 && this._patchLoadableSubagent(t, l);
            try {
              s && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
            } catch {}
            throw c;
          }
          return r;
        }
        _setCloudAgentsArchived(t, e) {
          const n = new Map(),
            i = new Set(),
            r = new Set(),
            s = new Map();
          for (const a of t) {
            const l = this._cloudAgents.find(u => u.bcId === a),
              c = this._loadableSubagents.get(a);
            n.set(a, l?.isArchived ?? c?.isArchived), l !== void 0 && l.isArchived !== e && i.add(a), c !== void 0 && c.isArchived !== e && (r.add(a), s.set(a, c));
          }
          if (i.size === 0 && r.size === 0) return n;
          const o = this._cloudAgents;
          i.size > 0 && (this._cloudAgents = this._cloudAgents.map(a => i.has(a.bcId) ? {
            ...a,
            isArchived: e
          } : a));
          for (const a of r) this._patchLoadableSubagent(a, {
            isArchived: e
          });
          try {
            i.size > 0 && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
          } catch (a) {
            this._cloudAgents = o;
            for (const [l, c] of s) this._patchLoadableSubagent(l, c);
            try {
              i.size > 0 && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
            } catch {}
            throw a;
          }
          return n;
        }
        _setPendingArchiveOverride(t, e) {
          const n = this._pendingArchiveOverrides.get(t);
          return this._pendingArchiveOverrides.set(t, {
            isArchived: e,
            expiresAtMs: Date.now() + iWf
          }), {
            restore: () => {
              n === void 0 ? this._pendingArchiveOverrides.delete(t) : this._pendingArchiveOverrides.set(t, n);
            }
          };
        }
        _applyPendingArchiveOverride(t) {
          const e = this._pendingArchiveOverrides.get(t.bcId);
          return e === void 0 ? t : t.isArchived === e.isArchived || Date.now() > e.expiresAtMs ? (this._pendingArchiveOverrides.delete(t.bcId), t) : {
            ...t,
            isArchived: e.isArchived
          };
        }
        async _ensureSideChatSyncStatesLoaded() {
          if (!this._sideChatSyncStatesLoaded) {
            if (this._sideChatSyncStateLoad === void 0) {
              const t = this._sideChatSyncStateGeneration;
              let e = !1;
              const n = this._cloudAgentCacheService.loadSideChatSyncStates().then(i => {
                if (t === this._sideChatSyncStateGeneration) {
                  for (const [r, s] of i) this._sideChatSyncStates.has(r) || this._sideChatSyncStates.set(r, s);
                  e = !0;
                }
              }).catch(i => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to load side-chat sync state", {
                  error: i instanceof Error ? i : void 0
                });
              }).finally(() => {
                t === this._sideChatSyncStateGeneration && (this._sideChatSyncStatesLoaded = e, this._sideChatSyncStateLoad === n && (this._sideChatSyncStateLoad = void 0));
              });
              this._sideChatSyncStateLoad = n;
            }
            await this._sideChatSyncStateLoad;
          }
        }
        _setSideChatSyncState(t, e) {
          if (this._sideChatSyncStates.set(t, e), this._cloudAgentCacheService.saveSideChatSyncState(t, e), this._sideChatSyncStates.size > jxi) {
            const n = [...this._sideChatSyncStates.entries()].sort((i, r) => i[1].updatedAt - r[1].updatedAt).slice(0, this._sideChatSyncStates.size - jxi).map(([i]) => i);
            for (const i of n) this._settleSideChatSyncState(i);
          }
        }
        _settleSideChatSyncState(t) {
          this._sideChatSyncStates.delete(t), this._cloudAgentCacheService.deleteSideChatSyncState(t);
        }
        _setSideChatDesiredArchived(t, e) {
          const n = this._sideChatSyncStates.get(t);
          return this._setSideChatSyncState(t, {
            desiredArchived: e,
            updatedAt: Date.now()
          }), n;
        }
        _applyUpdatesStreamPatchOverlay(t) {
          const e = this._updatesStreamPatchOverlays?.get(t.bcId);
          if (e === void 0) return t;
          if (e.eventUpdatedAtMs !== void 0 && t.rowUpdatedAtMs !== void 0 && t.rowUpdatedAtMs >= e.eventUpdatedAtMs || _Hf(t, e) || Date.now() > e.expiresAtMs) return this._updatesStreamPatchOverlays.delete(t.bcId), t;
          const {
            expiresAtMs: i,
            eventUpdatedAtMs: r,
            ...s
          } = e;
          return {
            ...t,
            ...s
          };
        }
        _applyPendingSideChatSyncState(t) {
          const e = this._sideChatSyncStates.get(t.bcId);
          return e === void 0 ? this._applyPendingArchiveOverride(t) : t.isArchived === e.desiredArchived ? (this._settleSideChatSyncState(t.bcId), this._applyPendingArchiveOverride(t)) : (this._setPendingArchiveOverride(t.bcId, e.desiredArchived), this._scheduleSideChatSyncReconciliation(t.bcId), this._applyPendingArchiveOverride(t));
        }