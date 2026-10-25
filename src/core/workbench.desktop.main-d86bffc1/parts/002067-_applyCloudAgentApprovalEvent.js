_applyCloudAgentApprovalEvent(e, t) {
          const n = t.approval;
          if (n === void 0 || n.approvalId === "") return;
          const i = s3o(n.state);
          if (i === void 0) return;
          const r = this._ensurePerAgent(e),
            s = r3o(n, e);
          if (i === "pending") {
            if (r.settledApprovalIds.has(n.approvalId) || r.pendingApprovals.has(n.approvalId)) return;
            r.pendingApprovals.set(n.approvalId, s), this._armCloudAgentApprovalExpiry?.(e, s);
          } else if (r.settledApprovalIds.add(n.approvalId), this._clearCloudAgentApprovalExpiry?.(r, n.approvalId), !r.pendingApprovals.delete(n.approvalId)) {
            this._onDidChangeCloudAgentApprovals.fire({
              agentId: e,
              approval: s,
              state: i
            });
            return;
          }
          r.pendingApprovalsSnapshot = Array.from(r.pendingApprovals.values()), this._markApprovalHeadersDirty?.(e), this._onDidChangeCloudAgentApprovals.fire({
            agentId: e,
            approval: s,
            state: i
          });
        }
        _armCloudAgentApprovalExpiry(e, t) {
          if (t.expiresAtMs === void 0) return;
          const n = this._ensurePerAgent(e);
          this._clearCloudAgentApprovalExpiry(n, t.approvalId);
          const i = Math.min(Math.max(t.expiresAtMs - Date.now(), 0) + 1e3, 2147483647);
          n.pendingApprovalExpiryTimers ??= new fo(), n.pendingApprovalExpiryTimers.set(t.approvalId, nl(() => {
            this._expireCloudAgentApprovalLocally({
              agentId: e,
              approvalId: t.approvalId
            });
          }, i));
        }
        _clearCloudAgentApprovalExpiry(e, t) {
          e.pendingApprovalExpiryTimers?.deleteAndDispose(t);
        }
        _expireCloudAgentApprovalLocally(e) {
          this._settleCloudAgentApprovalLocally({
            ...e,
            state: "expired"
          });
        }
        _settleCloudAgentApprovalLocally(e) {
          const {
              agentId: t,
              approvalId: n,
              state: i
            } = e,
            r = this._ensurePerAgent(t),
            s = r.pendingApprovals.get(n);
          r.pendingApprovalExpiryTimers?.deleteAndDispose(n), !(r.settledApprovalIds.has(n) && s === void 0) && (r.settledApprovalIds.add(n), s !== void 0 && (r.pendingApprovals.delete(n), r.pendingApprovalsSnapshot = Array.from(r.pendingApprovals.values()), r.pendingApprovals.size === 0 && this._scheduleUpdatesStreamReconcileRefresh?.({
            trigger: "approval_settled",
            bcId: t
          }), this._markApprovalHeadersDirty?.(t)), this._onDidChangeCloudAgentApprovals.fire({
            agentId: t,
            approval: s ?? _Kh(t, n),
            state: i
          }));
        }
        _hasPendingCloudAgentApprovals(e) {
          return (this._perAgentState?.(e)?.pendingApprovals?.size ?? 0) > 0;
        }
        getPendingCloudAgentApprovals(e) {
          return this._perAgentState(e)?.pendingApprovalsSnapshot ?? Kor;
        }
        async fetchCloudAgentApproval(e) {
          const {
              approvalId: t,
              agentId: n
            } = e,
            r = await (await this.aiService.backgroundComposerClient()).getOriginAgentApproval(new jho({
              approvalId: t
            })),
            s = r.approval,
            o = s === void 0 ? void 0 : this._findAgentIdForApproval(s.approvalId) ?? n,
            a = s === void 0 ? void 0 : s3o(s.state);
          return s !== void 0 && o !== void 0 && a !== void 0 && a !== "pending" && this._settleCloudAgentApprovalLocally({
            agentId: o,
            approvalId: s.approvalId,
            state: a
          }), {
            summary: r.summary,
            approval: s === void 0 ? void 0 : r3o(s, o ?? ""),
            state: a
          };
        }
        async resolveCloudAgentApproval(e) {
          const {
              agentId: t,
              approvalId: n,
              decision: i
            } = e,
            s = await (await this.aiService.backgroundComposerClient()).resolveOriginAgentApproval(new Gho({
              approvalId: n,
              resolution: i === "approved" ? Uqi.APPROVED : Uqi.DENIED
            })),
            o = this._ensurePerAgent(t),
            a = o.pendingApprovals.get(n);
          return o.settledApprovalIds.add(n), a !== void 0 && (o.pendingApprovals.delete(n), this._clearCloudAgentApprovalExpiry?.(o, n), o.pendingApprovalsSnapshot = Array.from(o.pendingApprovals.values()), this._markApprovalHeadersDirty?.(t)), this._onDidChangeCloudAgentApprovals.fire({
            agentId: t,
            approval: a ?? _Kh(t, n),
            state: s.accepted ? i : "cancelled"
          }), s.accepted;
        }
        _findAgentIdForApproval(e) {
          for (const t of this._agentRecords.values()) if (t.pendingApprovals.has(e)) return t.agentId;
        }
        _noteConversationContentActivity(e) {
          const t = this._cloudAgents.find(r => r.bcId === e);
          if (t === void 0 || t.status !== yo.FINISHED && t.status !== yo.ERROR && t.status !== yo.EXPIRED) return;
          const n = Date.now(),
            i = this._conversationLivenessReconcileLastAtMs.get(e);
          i !== void 0 && n - i < gYh || (this._conversationLivenessReconcileLastAtMs.set(e, n), this.structuredLogService.debug("background_composer", "CloudAgentRepository: conversation streaming for a terminal-status listed row; reconciling", {
            agentId: e,
            listedStatus: String(t.status)
          }), this._scheduleUpdatesStreamReconcileRefresh({
            trigger: "conversation_liveness",
            bcId: e
          }));
        }
        _replayStatusEventOntoFetchedRow(e) {
          if (e.kind !== v8.STATUS_CHANGED && e.kind !== v8.UNREAD_CHANGED) return;
          const t = this._loadableSubagents?.get(e.bcId);
          if (t === void 0) return;
          const n = e.updatedAtMs > 0n ? Number(e.updatedAtMs) : void 0;
          n !== void 0 && t.rowUpdatedAtMs !== void 0 && t.rowUpdatedAtMs >= n || this._applyCloudAgentUpdateEvent(e);
        }
        _scheduleUpdatesStreamReconcileRefresh(e) {
          if (e.trigger === "update_event" && e.event.source === Rc.MAIN_BOT) {
            this._recordCloudListReconcile(e, "hidden");
            const {
              event: t
            } = e;
            this.ensureLoadableCloudSubagent(t.bcId).then(() => this._replayStatusEventOntoFetchedRow(t));
            return;
          }
          if (e.trigger === "update_event" && this._isUnheldListHiddenRun(e.event)) {
            this._recordCloudListReconcile(e, "hidden");
            return;
          }
          if (this._updatesStreamReconcilePending) {
            this._recordCloudListReconcile(e, "coalesced");
            return;
          }
          this._recordCloudListReconcile(e, "scheduled"), this._updatesStreamReconcilePending = !0, nl(() => {
            this._updatesStreamReconcilePending = !1, this._updatesStreamReconcileRefreshesInFlight++, this._updatesStreamDivergenceSuppressedUntilMs = Date.now() + mYh, this.refresh().catch(t => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream reconcile refresh failed", {
                error: t instanceof Error ? t : void 0
              });
            }).finally(() => {
              this._updatesStreamReconcileRefreshesInFlight--;
            });
          }, this._updatesStreamConfigMs("reconcile_delay_ms"), this._store);
        }
        _recordCloudListReconcile(e, t) {
          let n, i;
          switch (e.trigger) {
            case "snapshot":
              n = "snapshot", i = "none";
              break;
            case "update_event":
              n = v8[e.event.kind]?.toLowerCase() ?? "unknown_kind", i = this._cloudAgentRowHolder(e.event.bcId, e.event.source);
              break;
            case "approval_settled":
            case "conversation_liveness":
            case "workflow_status":
              n = e.trigger, i = this._cloudAgentRowHolder(e.bcId, void 0);
              break;
          }
          this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.reconcile",
            tags: {
              trigger: n,
              holder: i,
              outcome: t
            }
          });
        }
        _isUnheldListHiddenRun(e) {
          return e.source !== void 0 && this._excludedHiddenCloudAgentSources().has(e.source) && this._cloudAgentRowHolder(e.bcId, e.source) === "unheld";
        }
        _cloudAgentRowHolder(e, t) {
          return CYt(this._cloudAgents, e) !== void 0 ? "listed" : this._loadableSubagents.has(e) ? "loadable" : this._projectManagerIdsForWorker(e).length > 0 ? "project_worker" : Htr(t) || t === Rc.AS_SIDE_CHAT_FROM_CLOUD ? "unheld_child" : "unheld";
        }
        _scheduleListedRowRefetch(e) {
          this._listedRowRefetches.set(e.bcId, e), !this._listedRowRefetchPending && (this._listedRowRefetchPending = !0, nl(async () => {
            try {
              for (; this._listedRowRefetches.size > 0;) await this._refetchListedRows();
            } finally {
              this._listedRowRefetchPending = !1;
            }
          }, this._updatesStreamConfigMs("reconcile_delay_ms"), this._store));
        }
        async _refetchListedRows() {
          const e = [...this._listedRowRefetches.values()];
          this._listedRowRefetches.clear();
          const t = h => this._loadableSubagents.has(h.bcId),
            n = h => {
              for (const p of h) t(p) || this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: p
              });
            };
          let i = e;
          if (this._isFetching && (n(e), i = e.filter(t), i.length === 0)) return;
          const r = zn(),
            s = this._cloudAgentListSnapshots.captureScope();
          this.metricsService.increment({
            stat: "glass.cloud_agent_list_stream.row_refetch",
            value: i.length
          });
          let o;
          try {
            o = await this._fetchCloudAgentsByIds({
              bcIds: i.map(h => h.bcId),
              requestId: r,
              rpcTimeoutMs: this._listRpcTimeoutMsOverride ?? mrt
            });
          } catch (h) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Listed row refetch failed; reconciling the list", {
              requestId: r,
              error: h instanceof Error ? h : void 0
            }), n(i);
            return;
          }
          if (!this._cloudAgentListSnapshots.isCurrentScope(s) || this.cursorAuthenticationService.getTeamId() !== s.selectedTeamId) return;
          const a = new Map(o.map(h => [h.bcId, h])),
            c = this.cursorAuthenticationService.getCurrentAuthId?.(),
            l = [];
          this._cloudAgents = this._cloudAgents.map(h => {
            const p = a.get(h.bcId);
            if (p === void 0) return h;
            const [g] = aUn(this.storageService, c, [J1t(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(p, h)))]);
            return l.push({
              agent: g,
              previousAgent: h
            }), g;
          });
          const u = [];
          for (const [h, p] of a) {
            const g = this._loadableSubagents.get(h);
            if (g === void 0 || CYt(this._cloudAgents, h) !== void 0) continue;
            const [f] = aUn(this.storageService, c, [J1t(this._applyLocalRowOverrides(this._canonicalizeCloudAgent(p, g)))]);
            u.push({
              agent: f,
              previousAgent: g
            });
          }
          if (!(l.length === 0 && u.length === 0)) {
            l.length > 0 && (this._markAgentHeadersDirty(l.map(({
              agent: h
            }) => h.bcId)), this._saveToCache(this._cloudAgents));
            for (const {
              agent: h
            } of u) this._patchLoadableSubagent(h.bcId, h);
            for (const h of [...l, ...u]) this._syncLoadedAgentFromListedRow(h);
            this._managerPrSource.refreshSubscribedIfStale();
          }
        }
        _recordUpdatesStreamDivergence(e, t) {
          if (!this._updatesStreamHealthy || this._updatesStreamReconcilePending || this._updatesStreamReconcileRefreshesInFlight > 0 || Date.now() < this._updatesStreamDivergenceSuppressedUntilMs) return;
          const n = new Map(e.map(s => [s.bcId, s]));
          let i = 0,
            r = 0;
          for (const s of t) {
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
          const e = this._pollTimer !== void 0,
            t = this._isWithinCloudAgentListRateLimitBackoff();
          this._resyncCloudAgentListPollTimer(), !e && this._isCloudAgentListPollingEnabled() && !t && this.refresh().catch(n => {
            this.structuredLogService.error("background_composer", "CloudAgentRepository: Refresh on polling state change failed", n instanceof Error ? n : void 0);
          });
        }
        _initializeCloudListAuthenticationIdentity() {
          const e = this._cloudListAuthenticationIdentityGeneration;
          this.cursorAuthenticationService.getAccessToken().then(t => {
            e === this._cloudListAuthenticationIdentityGeneration && (this._cloudListAuthenticationIdentity = this._resolveCloudListAuthenticationIdentity(t));
          }, () => {});
        }
        _resolveCloudListAuthenticationIdentity(e) {
          return e === void 0 ? null : this.cursorAuthenticationService.getAuthIdFromToken(e);
        }
        _handleCloudListAuthenticationChange(e) {
          const t = this._cloudListAuthenticationIdentity,
            n = this._resolveCloudListAuthenticationIdentity(e);
          this._cloudListAuthenticationIdentityGeneration++, this._cloudListAuthenticationIdentity = n, !(typeof n == "string" && t === n) && (t === void 0 && (typeof n == "string" && this._cloudListCacheHydratedAuthId === n || typeof n == "string" && this._cloudListCacheHydratedAuthId === void 0 && this._cloudAgents.length === 0) || (this._clearAccountOwnedState(typeof t == "string" ? t : this._cloudListCacheHydratedAuthId), this._requestCloudListRefresh("authentication")));
        }
        _handleCloudListSelectedTeamChange() {
          this._cloudAgentListSnapshots.updateSelectedTeam(this.cursorAuthenticationService.getTeamId()) && (this._projectWorkerMembership.reset("team-change"), this._resetLoadableSubagentRowRefetches(), this._onDemandDisplayedCloudAgentIds.size > 0 && (this._cloudAgents = this._cloudAgents.filter(t => !this._onDemandDisplayedCloudAgentIds.has(t.bcId)), this._onDemandDisplayedCloudAgentIds.clear(), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this._requestCloudListRefresh("selected team"));
        }
        _requestCloudListRefresh(e) {
          this.refresh().catch(t => {
            this.structuredLogService.warn("background_composer", `CloudAgentRepository: Refresh after ${e} change failed`, {
              error: t instanceof Error ? t : void 0
            });
          });
        }
        _refreshIfPinnedAgentMissingFromList(e) {
          const t = this._cloudAgents.some(n => n.bcId === e);
          Im(e) && !t && this._requestCloudListRefresh("pin");
        }
        setMockCloudAgentsForTesting(e) {
          const t = new Map(this._cloudAgents.map(n => [n.bcId, n]));
          this._cloudAgents = e.map(n => this._canonicalizeCloudAgent(n, t.get(n.bcId))).filter(n => Q1t(n)).map(n => J1t(n)), this._syncAgentHeaders();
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
          const e = zn(),
            t = this._listRpcTimeoutMsOverride ?? mrt,
            n = this._cloudAgentListSnapshots.captureScope(),
            i = this._readCloudAgentListQuery();
          this._lastStartedCloudAgentListQuery = i;
          try {
            const r = n.selectedTeamId;
            this._syncPinnedAgentIds();
            const s = this._pinMutationGeneration,
              o = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds].filter(Im)),
              a = this._fetchCloudAgentListPages({
                requestId: e,
                rpcTimeoutMs: t,
                teamId: r
              }, i),
              c = le => this._fetchPinnedCloudAgents({
                requestId: e,
                rpcTimeoutMs: t,
                pinnedAgentIds: le
              }).catch(ue => (this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch pinned cloud agents", {
                requestId: e,
                error: ue instanceof Error ? ue : void 0
              }), [])),
              l = a.then(({
                firstPage: le
              }) => !this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId ? [] : (le.didLoadPinnedState && this._pinMutationGeneration === s && this._setServerPinnedBcIds(this._preserveInteractivePinBaselines(this._applyPendingPinOverridesToListIds(le.pinnedBcIds))), c([...new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds])]))),
              u = new Set(this._onDemandDisplayedCloudAgentIds),
              h = this._fetchCloudAgentsByIds({
                bcIds: [...u],
                requestId: e,
                rpcTimeoutMs: t
              }).catch(le => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch on-demand displayed cloud agents", {
                  requestId: e,
                  error: le instanceof Error ? le : void 0
                });
              }),
              p = a.then(le => {
                if (!this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId) return [];
                const ue = new Set(le.composers.map(pe => pe.bcId)),
                  de = this._cloudAgents.filter(pe => UKh(pe) && !ue.has(pe.bcId)).map(pe => pe.bcId);
                return this._fetchProjectRootCloudAgents({
                  requestId: e,
                  rpcTimeoutMs: t,
                  bcIds: de
                });
              }).catch(le => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to fetch project root cloud agents", {
                  requestId: e,
                  error: le instanceof Error ? le : void 0
                });
              }),
              [g, f, v, b] = await Promise.all([a, l, h, p]),
              y = g.firstPage;
            if (!this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId || (await this._ensureSideChatSyncStatesLoaded?.(), !this._cloudAgentListSnapshots.isCurrentScope(n) || this.cursorAuthenticationService.getTeamId() !== n.selectedTeamId)) return;
            const w = new Map(this._cloudAgents.map(le => [le.bcId, le])),
              E = new Map();
            for (const le of g.composers) E.set(le.bcId, le);
            const x = [...E.values()].filter(le => aDo(le)).map(le => this._canonicalizeCloudAgent(le, w.get(le.bcId))),
              A = (v ?? []).map(le => this._canonicalizeCloudAgent(le, w.get(le.bcId))).filter(le => this._onDemandDisplayedCloudAgentIds.has(le.bcId) && Q1t(le)),
              M = (b ?? []).filter(le => aDo(le)).map(le => this._canonicalizeCloudAgent(le, w.get(le.bcId))),
              D = new Map(x.map(le => [le.bcId, le])),
              L = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds].filter(Im)),
              O = new Set();
            for (const le of f) L.has(le.bcId) && (O.add(le.bcId), D.set(le.bcId, this._canonicalizeCloudAgent(le, w.get(le.bcId))));
            for (const le of A) D.set(le.bcId, le);
            for (const le of M) D.set(le.bcId, le);
            const F = [...D.values()].map(le => this._applyLocalRowOverrides(le)),
              H = new Set(F.map(le => le.bcId)),
              B = new Set([...E.keys(), ...O, ...(b ?? []).map(le => le.bcId)]),
              G = this._cloudAgents.filter(le => le.status === yo.CREATING && !H.has(le.bcId) && this._perAgentState(le.bcId)?.createdInThisWindow === !0),
              j = new Set(G.map(le => le.bcId)),
              q = this._cloudAgents.filter(le => this._onDemandDisplayedCloudAgentIds.has(le.bcId) && (v === void 0 || !u.has(le.bcId)) && !j.has(le.bcId) && !B.has(le.bcId) && Q1t(le)),
              z = b === void 0 ? this._cloudAgents.filter(le => le.isProject === !0 && !le.subagentParentId?.trim() && !j.has(le.bcId) && !B.has(le.bcId)) : [],
              Y = new Set([...G, ...q, ...z].map(le => le.bcId)),
              Z = new Map(D);
            for (const le of B) Z.set(le, !0);
            const X = g.listComplete ? [] : this._cloudAgents.filter(le => o.has(le.bcId) && !L.has(le.bcId) && !Y.has(le.bcId) && !Z.has(le.bcId));
            for (const le of X) Y.add(le.bcId);
            const K = i.excludeArchived ? this._cloudAgents.filter(le => le.isArchived && !Y.has(le.bcId) && !Z.has(le.bcId)) : [];
            for (const le of K) Y.add(le.bcId);
            const Q = g.listComplete ? new Set() : new Set(this._collectUncoveredKnownCloudAgentIds(Z)),
              te = this._cloudAgents.filter(le => Q.has(le.bcId) && !Y.has(le.bcId) && !(le.isProject === !0 && !le.subagentParentId?.trim()));
            this._recordUpdatesStreamDivergence(this._cloudAgents, F), this._cloudAgents = [...G, ...q, ...z, ...X, ...K, ...te, ...F].map(le => J1t(le)), this._cloudAgents = aUn(this.storageService, this.cursorAuthenticationService.getCurrentAuthId?.(), this._cloudAgents);
            const ee = [],
              ne = this._sidebarCloudAgentFilter();
            for (const le of this._cloudAgents) !u3o(le, ne) && this._prepareLoadableAgentPromotion(le.bcId) && ee.push(le.bcId);
            const oe = new Set(this._cloudAgents.map(le => le.bcId)),
              ce = new Set(x.map(le => le.bcId));
            for (const le of this._onDemandDisplayedCloudAgentIds) (!oe.has(le) || ce.has(le)) && this._onDemandDisplayedCloudAgentIds.delete(le);
            this._clearStaleOptimisticCloudAgentRenameTransitions(new Set(this._cloudAgents.map(le => le.bcId))), this._saveToCache(this._cloudAgents), this._hasServerAgentList = !0, this._syncAgentHeaders(), vKt(cTt.didApplyServerCloudAgentList);
            for (const le of ee) this._loadableSubagentHeaders.delete(le), this._cloudSubagentLeases?.hasAny(le) === !0 && this._reconcileLoadableSubagentHeaderStream(le);
            this._cloudAgentListSnapshots.publish(n, this._agentHeaders.value.filter(le => H.has(le.id)).map(le => ({
              conversationId: le.id,
              title: le.name.value,
              recency: le.lastUpdatedAt.value,
              isArchived: le.isArchived.value,
              branches: UM_(le.trackedGitRepos.value)
            })));
            for (const le of F) this._syncLoadedAgentFromListedRow({
              agent: le,
              previousAgent: w.get(le.bcId)
            });
            for (const le of this._loadableSubagents?.keys() ?? []) {
              const ue = this._perAgentState(le);
              ue?.loadedAgent && (this._startWorkspaceConnectionAfterVmReady(le), ue.pendingCreationQueueState?.isCreating === !1 && this._flushPendingCreationQueueIfNeeded(le).catch(de => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to retry pending side-chat queue", {
                  agentId: le,
                  error: de instanceof Error ? de : void 0
                });
              })), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(le);
            }
            for (const le of H) this._generatingOnlyFromCachedList?.delete(le);
            this._projectWorkerMembership.refreshSubscribed("poll"), this._managerPrSource.refreshSubscribedIfStale();
          } catch (r) {
            if (jnt(r)) {
              const s = yko({
                error: r,
                normalIntervalMs: this._getCloudAgentListPollIntervalMs()
              });
              this._noteCloudAgentListRateLimited(s), this.structuredLogService.warn("background_composer", "CloudAgentRepository: list rate limited (429), backing off", {
                requestId: e,
                backoffMs: s
              });
            } else this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to fetch", r instanceof Error ? r : void 0, {
              requestId: e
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
          this._refreshQueuedWhileFetching = !0, await (this._queuedRefreshCompletion ??= new $p()).p;
        }
        async refreshIfDue() {
          if (this._isFetching || this._isWithinCloudAgentListRateLimitBackoff()) return;
          const e = this._lastCloudAgentListRefreshSettledAtMs;
          e !== void 0 && Date.now() - e < this._getCloudAgentListPollIntervalMs() || (await this.refresh());
        }
        getProjectWorkerMembership(e) {
          return this._projectWorkerMembership.getSnapshot(e);
        }
        subscribeToProjectWorkerMembership(e, t) {
          return Im(e) ? this._projectWorkerMembership.subscribe(e, t) : Ee.None;
        }
        getManagerPrs(e) {
          return Im(e) ? this._managerPrSource.get(e) : {
            kind: "failed"
          };
        }
        subscribeToManagerPrs(e, t) {
          return Im(e) ? this._managerPrSource.subscribe(e, t) : Ee.None;
        }
        _setProjectWorkerStatusSeed(e, t, n) {
          if (n === yo.UNSPECIFIED) return;
          if (this._perAgentState(t)?.loadedAgent !== void 0) {
            this._projectWorkerStatusProjectionById.delete(t), n === yo.RUNNING && this.noteCloudSubagentRunDispatched(t);
            return;
          }
          const i = this._resolveAuthoritativeBackgroundComposerStatus?.(t, n, void 0, "list");
          if (i?.deferred === !0) n = i.status ?? n;else {
            n = i?.status ?? n;
            const o = this._applyUpdatesStreamPatchOverlay?.({
              bcId: t,
              createdAt: 0,
              workspaceRootPath: "",
              status: n,
              isArchived: !1,
              hasStartedVm: !1,
              isOwnedByDifferentTeamMember: !1
            }).status;
            o !== void 0 && o !== yo.UNSPECIFIED && (n = o);
          }
          if (this._projectWorkerStatusProjectionById.set(t, n), this._loadableSubagents?.has(t)) {
            this._patchLoadableSubagent(t, {
              status: n
            });
            return;
          }
          const r = this._getMutableAgentHeader(t);
          if (r !== void 0) {
            GTt(r.status, this._resolveCloudHeaderStatus(t)), r.hasPendingInteraction !== void 0 && GTt(r.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(t));
            return;
          }
          this._projectWorkerStatusSeededHeaderIds.add(t);
          const s = {
            bcId: t,
            createdAt: 0,
            workspaceRootPath: "",
            status: n,
            isArchived: !1,
            hasStartedVm: !1,
            isOwnedByDifferentTeamMember: !1,
            managerAgentId: e
          };
          this._loadableSubagentHeaders.set(t, this._makeAgentHeader(s));
        }
        _clearProjectWorkerStatusSeeds() {
          for (const e of this._projectWorkerStatusSeededHeaderIds) this._loadableSubagentHeaders.delete(e);
          this._projectWorkerStatusSeededHeaderIds.clear(), this._projectWorkerStatusProjectionById.clear();
        }
        _getCloudAgentStatus(e) {
          return this._cloudAgents.find(t => t.bcId === e)?.status ?? this._loadableSubagents?.get(e)?.status ?? this._perAgentState(e)?.loadedAgent?.backgroundComposerData?.status;
        }
        async _archiveStaleLocalMirrorAfterMintedMigration(e) {
          const t = e.trim();
          if (t.length !== 0) try {
            await this.archiveAgent(t, {
              closePullRequest: !1,
              suppressFailureNotification: !0,
              cleanupWorktrees: !1
            });
          } catch (n) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to archive stale LOCAL mirror after minted cloud migration", {
              mirrorBcId: t,
              error: n instanceof Error ? n : void 0
            });
          }
        }
        _setCloudAgentArchived(e, t) {
          const n = this._cloudAgents.find(l => l.bcId === e),
            i = this._loadableSubagents.get(e),
            r = n?.isArchived ?? i?.isArchived,
            s = n !== void 0 && n.isArchived !== t,
            o = i !== void 0 && i.isArchived !== t;
          if (!s && !o) return r;
          const a = this._cloudAgents,
            c = o ? i : void 0;
          s && (this._cloudAgents = this._cloudAgents.map(l => l.bcId === e ? {
            ...l,
            isArchived: t
          } : l)), o && this._patchLoadableSubagent(e, {
            isArchived: t
          });
          try {
            s && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
          } catch (l) {
            this._cloudAgents = a, c !== void 0 && this._patchLoadableSubagent(e, c);
            try {
              s && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
            } catch {}
            throw l;
          }
          return r;
        }
        _setCloudAgentsArchived(e, t) {
          const n = new Map(),
            i = new Set(),
            r = new Set(),
            s = new Map();
          for (const a of e) {
            const c = this._cloudAgents.find(u => u.bcId === a),
              l = this._loadableSubagents.get(a);
            n.set(a, c?.isArchived ?? l?.isArchived), c !== void 0 && c.isArchived !== t && i.add(a), l !== void 0 && l.isArchived !== t && (r.add(a), s.set(a, l));
          }
          if (i.size === 0 && r.size === 0) return n;
          const o = this._cloudAgents;
          i.size > 0 && (this._cloudAgents = this._cloudAgents.map(a => i.has(a.bcId) ? {
            ...a,
            isArchived: t
          } : a));
          for (const a of r) this._patchLoadableSubagent(a, {
            isArchived: t
          });
          try {
            i.size > 0 && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
          } catch (a) {
            this._cloudAgents = o;
            for (const [c, l] of s) this._patchLoadableSubagent(c, l);
            try {
              i.size > 0 && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
            } catch {}
            throw a;
          }
          return n;
        }
        _setPendingArchiveOverride(e, t) {
          const n = this._pendingArchiveOverrides.get(e);
          return this._pendingArchiveOverrides.set(e, {
            isArchived: t,
            expiresAtMs: Date.now() + rYh
          }), {
            restore: () => {
              n === void 0 ? this._pendingArchiveOverrides.delete(e) : this._pendingArchiveOverrides.set(e, n);
            }
          };
        }
        _applyPendingArchiveOverride(e) {
          const t = this._pendingArchiveOverrides.get(e.bcId);
          return t === void 0 ? e : e.isArchived === t.isArchived || Date.now() > t.expiresAtMs ? (this._pendingArchiveOverrides.delete(e.bcId), e) : {
            ...e,
            isArchived: t.isArchived
          };
        }
        async _ensureSideChatSyncStatesLoaded() {
          if (!this._sideChatSyncStatesLoaded) {
            if (this._sideChatSyncStateLoad === void 0) {
              const e = this._sideChatSyncStateGeneration;
              let t = !1;
              const n = this._cloudAgentCacheService.loadSideChatSyncStates().then(i => {
                if (e === this._sideChatSyncStateGeneration) {
                  for (const [r, s] of i) this._sideChatSyncStates.has(r) || this._sideChatSyncStates.set(r, s);
                  t = !0;
                }
              }).catch(i => {
                this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to load side-chat sync state", {
                  error: i instanceof Error ? i : void 0
                });
              }).finally(() => {
                e === this._sideChatSyncStateGeneration && (this._sideChatSyncStatesLoaded = t, this._sideChatSyncStateLoad === n && (this._sideChatSyncStateLoad = void 0));
              });
              this._sideChatSyncStateLoad = n;
            }
            await this._sideChatSyncStateLoad;
          }
        }
        _setSideChatSyncState(e, t) {
          if (this._sideChatSyncStates.set(e, t), this._cloudAgentCacheService.saveSideChatSyncState(e, t), this._sideChatSyncStates.size > r9n) {
            const n = [...this._sideChatSyncStates.entries()].sort((i, r) => i[1].updatedAt - r[1].updatedAt).slice(0, this._sideChatSyncStates.size - r9n).map(([i]) => i);
            for (const i of n) this._settleSideChatSyncState(i);
          }
        }
        _settleSideChatSyncState(e) {
          this._sideChatSyncStates.delete(e), this._cloudAgentCacheService.deleteSideChatSyncState(e);
        }
        _setSideChatDesiredArchived(e, t) {
          const n = this._sideChatSyncStates.get(e);
          return this._setSideChatSyncState(e, {
            desiredArchived: t,
            updatedAt: Date.now()
          }), n;
        }
        _applyUpdatesStreamPatchOverlay(e) {
          const t = this._updatesStreamPatchOverlays?.get(e.bcId);
          if (t === void 0) return e;
          if (t.eventUpdatedAtMs !== void 0 && e.rowUpdatedAtMs !== void 0 && e.rowUpdatedAtMs >= t.eventUpdatedAtMs || bKh(e, t) || Date.now() > t.expiresAtMs) return this._updatesStreamPatchOverlays.delete(e.bcId), e;
          const {
            expiresAtMs: i,
            eventUpdatedAtMs: r,
            ...s
          } = t;
          return {
            ...e,
            ...s
          };
        }
        _applyPendingSideChatSyncState(e) {
          const t = this._sideChatSyncStates.get(e.bcId);
          return t === void 0 ? this._applyPendingArchiveOverride(e) : e.isArchived === t.desiredArchived ? (this._settleSideChatSyncState(e.bcId), this._applyPendingArchiveOverride(e)) : (this._setPendingArchiveOverride(e.bcId, t.desiredArchived), this._scheduleSideChatSyncReconciliation(e.bcId), this._applyPendingArchiveOverride(e));
        }