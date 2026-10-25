async _requeueInteractiveCloudPinOperation(e, t) {
          const n = this._bcIdsWithLatestPinOperation(e);
          if (n.length === 0) return;
          const i = {
            ...e,
            bcIds: n,
            retryCount: e.retryCount + 1
          };
          for (const s of n) this._latestPinOperationByBcId.set(s, i);
          this._pinMutationGeneration++;
          const r = Wre(e.scopeSignal);
          try {
            const s = (t === "retryable-fresh-not-found" ? hYh : 0) + ZXe(e.retryCount, lYh, uYh);
            await $l(s, r.token);
          } catch (s) {
            if (Ia(s)) return;
            if (this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to schedule cloud pin retry", {
              error: s instanceof Error ? s : void 0
            }), this._isCurrentPinMutationScope(i)) {
              this._pinMutationGeneration++;
              for (const o of i.bcIds) this._latestPinOperationByBcId.get(o) === i && this._latestPinOperationByBcId.delete(o);
              this._syncPinnedAgentIds();
            }
            return;
          } finally {
            r.dispose();
          }
          !this._isCurrentPinMutationScope(i) || this._bcIdsWithLatestPinOperation(i).length === 0 || this._pinMutationSequencer.queue(() => this._runCloudPinOperation(i));
        }
        _preserveInteractivePinBaselines(e) {
          const t = new Set((e ?? []).filter(Im)),
            n = new Set(this._serverPinnedBcIds);
          for (const [i, r] of this._latestPinOperationByBcId) r.source !== "interactive" || !this._isCurrentPinMutationScope(r) || (n.has(i) ? t.add(i) : t.delete(i));
          return [...t];
        }
        _setPendingPinOverrides(e, t) {
          const n = Date.now() + sYh;
          for (const i of e) this._pendingPinOverrides.set(i, {
            kind: t,
            expiresAtMs: n
          });
        }
        _applyPendingPinOverridesToListIds(e) {
          const t = Date.now(),
            n = new Set((e ?? []).filter(Im));
          for (const [i, r] of this._pendingPinOverrides) {
            if (t > r.expiresAtMs) {
              this._pendingPinOverrides.delete(i);
              continue;
            }
            const s = n.has(i);
            if (r.kind === "pin" ? s : !s) {
              this._pendingPinOverrides.delete(i);
              continue;
            }
            r.kind === "pin" ? n.add(i) : n.delete(i);
          }
          return [...n];
        }
        async _runCloudPinOperation(e) {
          let t = "terminal";
          try {
            if (!this._isCurrentPinMutationScope(e)) return;
            const n = this._bcIdsWithLatestPinOperation(e);
            if (n.length === 0) return;
            const i = n.length === e.bcIds.length ? e : {
              ...e,
              bcIds: n
            };
            if (t = await this._applyCloudPinMutation(i), t !== "applied" || !this._isCurrentPinMutationScope(e)) return;
            if (e.kind === "pin") this._setServerPinnedBcIds([...this._serverPinnedBcIds, ...n]);else {
              const r = new Set(n);
              this._setServerPinnedBcIds(this._serverPinnedBcIds.filter(a => !r.has(a)));
              const s = K1e(this.storageService),
                o = s.filter(a => !r.has(a));
              Wd(s, o) || this._writeLocalPinnedAgentIds(o);
            }
            this._setPendingPinOverrides(n, e.kind);
          } finally {
            if (this._isCurrentPinMutationScope(e)) {
              if (e.source === "interactive" && b8_(t)) this._requeueInteractiveCloudPinOperation(e, t);else if (e.source === "interactive" || t === "applied") {
                this._pinMutationGeneration++;
                for (const n of e.bcIds) this._latestPinOperationByBcId.get(n) === e && this._latestPinOperationByBcId.delete(n);
              }
              this._syncPinnedAgentIds(), t === "exhausted" && this.refresh();
            }
          }
        }
        async _applyCloudPinMutation(e) {
          const t = zn(),
            n = AbortSignal.timeout(mrt),
            i = AbortSignal.any([e.scopeSignal, n]);
          try {
            const r = {
              headers: od(t),
              signal: i,
              timeoutMs: mrt
            };
            if (e.kind === "pin") {
              let o;
              const a = Wre(i);
              try {
                for (let c = 1; c <= 4; c++) {
                  const l = e.bcIds.map(h => this._perAgentState(h)?.pendingCreationQueueState?.creationAbortController);
                  if (o ??= l, o.some(h => h?.signal.aborted === !0)) return "terminal";
                  if (!l.some(h => h !== void 0) || c === 4) break;
                  await $l(ZXe(c - 1, 500, 5e3), a.token);
                }
              } finally {
                a.dispose();
              }
              await this.aiService.backgroundComposerSyncClient.pinBackgroundComposers(new Qdo({
                bcIds: [...e.bcIds]
              }), r);
            } else await this.aiService.backgroundComposerSyncClient.unpinBackgroundComposers(new Jdo({
              bcIds: [...e.bcIds]
            }), r);
            return e.scopeSignal.aborted ? "terminal" : "applied";
          } catch (r) {
            if (e.scopeSignal.aborted) return "terminal";
            const s = Wo.from(r).code,
              o = Date.now();
            let a;
            return e.source === "interactive" && (i.aborted || s === ps.Canceled || s === ps.DeadlineExceeded ? a = "retryable-transport" : e.kind === "pin" && s === ps.NotFound && e.bcIds.every(c => H8_(this._perAgentState(c), o)) && (a = "retryable-fresh-not-found")), e.source === "interactive" && a !== void 0 ? e.retryCount + 1 < cYh ? a : (this.structuredLogService.warn("background_composer", `CloudAgentRepository: Exhausted retries to ${e.kind} cloud agent`, {
              requestId: t,
              count: e.bcIds.length,
              error: r instanceof Error ? r : void 0
            }), "exhausted") : (this.structuredLogService.warn("background_composer", `CloudAgentRepository: Failed to ${e.kind} cloud agent`, {
              requestId: t,
              count: e.bcIds.length,
              error: r instanceof Error ? r : void 0
            }), "terminal");
          }
        }
        async _fetchPinnedCloudAgents(e) {
          const n = (e.pinnedAgentIds ?? K1e(this.storageService)).filter(Im);
          if (n.length === 0) return [];
          const i = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new Btt({
              bcIds: n,
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: od(e.requestId),
              signal: AbortSignal.timeout(e.rpcTimeoutMs),
              timeoutMs: e.rpcTimeoutMs
            }),
            r = new Map(i.composers.map(o => o.composer).filter(o => o !== void 0).map(o => [o.bcId, o])),
            s = [];
          for (const o of n) {
            const a = r.get(o);
            a && (a.isOwnedByDifferentTeamMember || s.push(a));
          }
          return s;
        }
        async _fetchCloudAgentsByIds(e) {
          const t = [];
          for (let i = 0; i < e.bcIds.length; i += Hwn) t.push(e.bcIds.slice(i, i + Hwn));
          return (await Promise.all(t.map(i => this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new Btt({
            bcIds: i,
            includeArchived: !0,
            includeDiff: !1,
            includeTeamWide: !0
          }), {
            headers: od(e.requestId),
            signal: AbortSignal.timeout(e.rpcTimeoutMs),
            timeoutMs: e.rpcTimeoutMs
          })))).flatMap(i => i.composers.flatMap(({
            composer: r
          }) => r === void 0 ? [] : [r]));
        }
        async _fetchProjectRootCloudAgents(e) {
          return e.bcIds.length === 0 ? [] : (await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new Btt({
            bcIds: [...e.bcIds],
            includeArchived: !0,
            includeDiff: !1,
            includeTeamWide: !0
          }), {
            headers: od(e.requestId),
            signal: AbortSignal.timeout(e.rpcTimeoutMs),
            timeoutMs: e.rpcTimeoutMs
          })).composers.map(n => n.composer).filter(n => n !== void 0).filter(n => !n.isOwnedByDifferentTeamMember);
        }
        async _fetchCloudAgentListPages(e, t) {
          const {
              pageTokens: n,
              splitProjects: i,
              excludeArchived: r
            } = t,
            s = r ? qqi.EXCLUDE_ARCHIVED : void 0,
            o = i ? this._walkCloudAgentListPages(e, {
              projectFilter: Vqi.PROJECTS_ONLY,
              archivedFilter: s
            }, p => p.projectMetadata !== void 0) : void 0,
            a = r && this._showArchivedCloudAgents ? this._walkCloudAgentListPages(e, {
              archivedFilter: qqi.ARCHIVED_ONLY
            }, p => p.isArchived === !0) : void 0,
            c = new Map();
          let l,
            u,
            h = !1;
          for (let p = 0; p < A3o; p++) {
            const g = await this._listCloudAgentPage({
              ...e,
              isFirstPage: p === 0,
              usePageTokens: n,
              pageToken: u,
              projectFilter: i ? Vqi.EXCLUDE_PROJECTS : void 0,
              archivedFilter: s
            });
            l ??= g;
            for (const f of g.composers) c.has(f.bcId) || c.set(f.bcId, f);
            if (!n) {
              h = !0;
              break;
            }
            if (u = g.nextPageToken, g.hasMore !== !0 || u === void 0 || u === "") {
              h = !0;
              break;
            }
            if (this._collectUncoveredKnownCloudAgentIds(c, {
              excludeProjectRoots: i,
              excludeArchived: r
            }).length === 0) break;
          }
          if (o !== void 0) for (const p of await o) c.has(p.bcId) || c.set(p.bcId, p);
          if (a !== void 0) for (const p of await a) c.has(p.bcId) || c.set(p.bcId, p);
          return {
            firstPage: l,
            composers: [...c.values()],
            listComplete: h
          };
        }
        async _walkCloudAgentListPages(e, t, n) {
          const i = [];
          let r;
          try {
            for (let s = 0; s < A3o; s++) {
              const o = await this._listCloudAgentPage({
                ...e,
                isFirstPage: !1,
                usePageTokens: !0,
                pageToken: r,
                ...t
              });
              if (i.push(...o.composers), !o.composers.every(n) || (r = o.nextPageToken, o.hasMore !== !0 || r === void 0 || r === "")) break;
            }
          } catch (s) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to walk a filtered cloud agent list", {
              requestId: e.requestId,
              error: s instanceof Error ? s : void 0
            });
          }
          return i;
        }
        _listCloudAgentPage(e) {
          return this.aiService.backgroundComposerSyncClient.listBackgroundComposers(new Rjt({
            n: x3o,
            includeStatus: !0,
            includeArchived: !0,
            teamId: e.teamId,
            shouldIncludeCollaborators: e.teamId !== void 0,
            includeHiddenSources: this._getIncludedHiddenCloudAgentSources(),
            includePinnedState: e.isFirstPage ? !0 : void 0,
            usePageTokens: e.usePageTokens ? !0 : void 0,
            pageToken: e.usePageTokens ? e.pageToken : void 0,
            projectFilter: e.projectFilter,
            archivedFilter: e.archivedFilter
          }), {
            headers: od(e.requestId),
            signal: AbortSignal.timeout(e.rpcTimeoutMs),
            timeoutMs: e.rpcTimeoutMs
          });
        }
        _collectUncoveredKnownCloudAgentIds(e, t) {
          const n = this._excludedHiddenCloudAgentSources(),
            i = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds]);
          return this._cloudAgents.filter(r => Im(r.bcId) && !e.has(r.bcId) && r.status !== yo.CREATING && !i.has(r.bcId) && !r.subagentParentId?.trim() && r.source !== Rc.CLOUD_META_AGENT && !this._onDemandDisplayedCloudAgentIds.has(r.bcId) && (r.source === void 0 || !n.has(r.source)) && !(t?.excludeProjectRoots === !0 && r.isProject === !0) && !(t?.excludeArchived === !0 && r.isArchived)).map(r => r.bcId);
        }
        async hasAccountEverUsedCloudAgents() {
          const e = zn();
          return (await this.aiService.backgroundComposerSyncClient.listBackgroundComposers(new Rjt({
            n: 1,
            includeArchived: !0,
            includeHiddenSources: aTh()
          }), {
            headers: od(e),
            signal: AbortSignal.timeout(mrt),
            timeoutMs: mrt
          })).composers.length > 0;
        }
        _getIncludedHiddenCloudAgentSources() {
          return bk_(this.storageService);
        }
        _excludedHiddenCloudAgentSources() {
          const e = new Set(this._getIncludedHiddenCloudAgentSources());
          return new Set(aTh().filter(t => !e.has(t)));
        }
        _canonicalizeCloudAgent(e, t) {
          const n = qR_(iM_(e, {
              fallbackCloudTargetKey: t?.cloudTargetKey,
              fallbackUsePrivateWorker: t?.usePrivateWorker,
              fallbackExternalSourceMetadata: t,
              fallbackPoolName: t?.poolName,
              fallbackSelectedPrivateWorker: t?.selectedPrivateWorker,
              fallbackEnvironmentName: t?.environmentName,
              fallbackEnvironmentPublicId: t?.environmentPublicId,
              fallbackEnvironmentRepoConfig: t?.environmentRepoConfig
            }), t),
            i = t?.managerAgentId?.trim(),
            r = n.managerAgentId === void 0 && i !== void 0 && this._projectManagerIdsForWorker(n.bcId).includes(i) ? {
              ...n,
              managerAgentId: i,
              subagentParentId: n.subagentParentId ?? i
            } : n,
            s = t?.lastReadAtMs,
            o = s !== void 0 && s > (r.lastReadAtMs ?? -1 / 0) ? {
              ...r,
              lastReadAtMs: s
            } : r,
            a = this._admitServerStatus?.(o.bcId, {
              status: o.status,
              workflowStatus: o.workflowStatus,
              atMs: o.rowUpdatedAtMs || void 0
            }) ?? o,
            c = this._resolveAuthoritativeCloudAgent({
              ...o,
              status: a.status,
              workflowStatus: a.workflowStatus
            }, t?.status);
          return this._resolveAuthoritativeCloudAgentName(c);
        }
        _admitServerStatus(e, t) {
          if (t.atMs === void 0) return t;
          const n = this._admittedServerStatuses?.get(e);
          return n?.atMs !== void 0 && t.atMs < n.atMs ? n : (this._admittedServerStatuses?.set(e, t), t);
        }
        _applyLocalRowOverrides(e) {
          const t = this._applyPendingSideChatSyncState?.(e) ?? this._applyPendingArchiveOverride(e),
            n = this._applyUpdatesStreamPatchOverlay?.(t) ?? t;
          return this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(n) ?? n);
        }
        _syncLoadedAgentFromListedRow({
          agent: e,
          previousAgent: t
        }) {
          const i = this._perAgentState(e.bcId)?.loadedAgent,
            r = i?.setBackgroundComposerData,
            s = i?.backgroundComposerData?.hasStartedVm === !0,
            o = e.hasStartedVm || s;
          if (r) {
            this._updateLoadedAgentLifecycleFromListStream(e.bcId, i, {
              status: e.status,
              isKilled: e.isKilled,
              workflowStatus: e.workflowStatus,
              rowUpdatedAtMs: e.rowUpdatedAtMs,
              isArchived: e.isArchived
            }), o && r("hasStartedVm", !0), r("branchName", e.branchName), this._syncLoadedAgentSlashDiscoveryGitRef(i, e.branchName), e.usePrivateWorker !== void 0 && r("usePrivateWorker", e.usePrivateWorker === !0), r("githubIssueId", e.githubIssueId), r("linearIssueId", e.linearIssueId), r("prUrl", e.prUrl), r("externalSourceMetadata", e.externalSourceMetadata);
            const a = fFh(e);
            r("diffStats", a), r("cachedFileCount", a?.totalFiles);
          }
          i && this._startWorkspaceConnectionAfterVmReady(e.bcId), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(e.bcId), this._syncPullRequestStateFromWebhook(e, t);
        }
        _hasCloudAgents() {
          return this._cloudAgents.length > 0;
        }
        _hasInProgressCloudAgents() {
          return this._cloudAgents.some(e => mT(e.status));
        }
        _isCloudAgentListPollingEnabled() {
          return this.hostService?.hasFocus !== !0 ? !1 : this.cursorAuthenticationService?.isBackgroundComposerEnabled() !== !1;
        }
        _getCloudAgentListPollIntervalMs() {
          const e = this._updatesStreamHealthy ? this._updatesStreamConfigMs("safety_poll_interval_ms") : this._hasCloudAgents() ? this._hasInProgressCloudAgents() ? xar : GKh : jKh,
            t = this._remainingCloudAgentListBackoffMs();
          return Math.max(e, t);
        }
        _remainingCloudAgentListBackoffMs() {
          return this._cloudAgentListRateLimitBackoffUntilMs === void 0 ? 0 : Math.max(0, this._cloudAgentListRateLimitBackoffUntilMs - Date.now());
        }
        _noteCloudAgentListRateLimited(e) {
          this._cloudAgentListRateLimitBackoffUntilMs = Date.now() + e;
        }
        _clearCloudAgentListPollTimer() {
          this._pollTimer !== void 0 && (rn.clearTimeout(this._pollTimer), this._pollTimer = void 0);
        }
        _ensureCloudAgentListPollTimer() {
          if (!this._isCloudAgentListPollingEnabled() || this._store.isDisposed) {
            this._clearCloudAgentListPollTimer();
            return;
          }
          if (this._pollTimer !== void 0) return;
          const e = this._getCloudAgentListPollIntervalMs();
          this._pollTimer = rn.setTimeout(() => {
            this._pollTimer = void 0, this._drainStrandedLoadableSubagentRowRefetches(), this.refresh().catch(t => {
              this.structuredLogService.error("background_composer", "CloudAgentRepository: Polling fetch failed", t instanceof Error ? t : void 0);
            });
          }, e);
        }
        _resyncCloudAgentListPollTimer() {
          this.hostService !== void 0 && (this._clearCloudAgentListPollTimer(), this._ensureCloudAgentListPollTimer());
        }
        _isCloudAgentUpdatesStreamEnabled() {
          const e = this.experimentService?.getDynamicConfigParam?.(cUn, "enabled_platforms", {
            disableExposureLog: !0
          });
          return Array.isArray(e) && e.includes(VKh);
        }
        _readCloudAgentListQuery() {
          const e = t => this.experimentService?.getDynamicConfigParam?.(cUn, t, {
            disableExposureLog: !0
          });
          return e(qKh) === !1 ? {
            pageTokens: !1,
            splitProjects: !1,
            excludeArchived: !1
          } : {
            pageTokens: !0,
            splitProjects: e(zKh) === !0,
            excludeArchived: e(KKh) === !0
          };
        }
        _refreshIfCloudAgentListQueryChanged() {
          const e = this._lastStartedCloudAgentListQuery;
          e === void 0 || Wd(e, this._readCloudAgentListQuery()) || this._isWithinCloudAgentListRateLimitBackoff() || this._requestCloudListRefresh("list query");
        }
        setShowArchivedCloudAgents(e) {
          this._showArchivedCloudAgents !== e && (this._showArchivedCloudAgents = e, e && this._readCloudAgentListQuery().excludeArchived && this.refresh());
        }
        _updatesStreamConfigMs(e) {
          const t = this.experimentService?.getDynamicConfigParam?.(cUn, e, {
              disableExposureLog: !0
            }),
            n = JKh.has(e) ? 0 : 1;
          return typeof t == "number" && Number.isFinite(t) && t >= n ? t : QKh[e];
        }
        _isCloudAgentUpdatesStreamWanted() {
          return this.cursorAuthenticationService?.isBackgroundComposerEnabled() !== !1;
        }
        _maybeStartCloudAgentUpdatesStream() {
          !this._updatesStreamLoopRunning && !this._updatesStreamAuthRejected && this._isCloudAgentUpdatesStreamEnabled() && this._isCloudAgentUpdatesStreamWanted() && (this._updatesStreamLoopRunning = !0, this._runCloudAgentUpdatesStreamLoop().finally(() => {
            this._updatesStreamLoopRunning = !1, this._setUpdatesStreamHealthy(!1), this._syncHeaderLeasesToUpdatesStreamArm();
          }), this._syncHeaderLeasesToUpdatesStreamArm());
        }
        _updatesStreamFailureCooldownMs() {
          return Math.max(5 * this._updatesStreamConfigMs("reconnect_max_delay_ms"), 6e4);
        }
        async _runCloudAgentUpdatesStreamLoop() {
          for (; this._isCloudAgentUpdatesStreamEnabled() && this._isCloudAgentUpdatesStreamWanted() && !this._store.isDisposed;) {
            const e = new AbortController();
            this._updatesStreamAbortController = e, this._updatesStreamBenignAbort = !1, this._updatesStreamTokenChangedDuringAttach = !1;
            try {
              const t = this.aiService.backgroundComposerSyncClient,
                n = this.cursorAuthenticationService.getTeamId(),
                i = t.streamBackgroundComposerUpdates(new Pdo({
                  resumeCursor: this._updatesStreamResumeCursor,
                  teamId: n,
                  snapshotN: x3o
                }), {
                  signal: e.signal
                });
              for await (const r of TZv(i, {
                timeoutMs: this._updatesStreamConfigMs("inactivity_timeout_ms"),
                onTimeout: () => {
                  e.abort();
                },
                timeoutError: new Error("Cloud agent updates stream went silent")
              })) vKt(cTt.didReceiveCloudAgentUpdate), this._updatesStreamConsecutiveServerDrops = 0, this._applyUpdatesStreamMessageSafely(r);
              this._updatesStreamConsecutiveFailures = 0;
            } catch (t) {
              if (e.signal.aborted && this._updatesStreamBenignAbort) this._updatesStreamBenignAbort = !1, this._setUpdatesStreamHealthy(!1);else {
                if (e.signal.aborted && !this._isCloudAgentUpdatesStreamWanted()) break;
                if ($2(t) && this._store.isDisposed) break;
                if (ec_(t) && this._updatesStreamConsecutiveServerDrops < YKh) {
                  this._updatesStreamConsecutiveServerDrops++, this.metricsService.increment({
                    stat: "glass.cloud_agent_list_stream.attach_failed",
                    tags: {
                      reason: "server_drop"
                    }
                  });
                  const n = $l(XKh + Math.random() * ZKh);
                  this._updatesStreamBackoffDelay = n;
                  try {
                    await n;
                  } catch {} finally {
                    this._updatesStreamBackoffDelay = void 0;
                  }
                } else {
                  if (this._setUpdatesStreamHealthy(!1), this._updatesStreamConsecutiveFailures++, this.metricsService.increment({
                    stat: "glass.cloud_agent_list_stream.attach_failed",
                    tags: {
                      reason: t instanceof Wo ? ps[t.code] : "other"
                    }
                  }), kQi(t) || this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream attach failed", {
                    consecutiveFailures: this._updatesStreamConsecutiveFailures,
                    error: t instanceof Error ? t : void 0
                  }), t instanceof Wo && t.code === ps.Unauthenticated && this._updatesStreamConsecutiveFailures > 1 && !this._updatesStreamTokenChangedDuringAttach) {
                    this._updatesStreamAuthRejected = !0, this._updatesStreamConsecutiveFailures = 0;
                    break;
                  }
                  const n = $l(ZXe(this._updatesStreamConsecutiveFailures, this._updatesStreamConfigMs("reconnect_base_delay_ms"), this._updatesStreamConfigMs("reconnect_max_delay_ms")));
                  this._updatesStreamBackoffDelay = n;
                  try {
                    await n;
                  } catch {} finally {
                    this._updatesStreamBackoffDelay = void 0;
                  }
                }
              }
            } finally {
              this._updatesStreamAbortController = void 0;
            }
            if (this._store.isDisposed) break;
            if (this._updatesStreamConsecutiveFailures >= this._updatesStreamConfigMs("max_consecutive_failures")) {
              const t = this._updatesStreamFailureCooldownMs();
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream paused after repeated failures; polling until the next re-arm", {
                cooldownMs: t
              });
              const n = $l(t);
              this._updatesStreamBackoffDelay = n;
              try {
                await n;
              } catch {} finally {
                this._updatesStreamBackoffDelay = void 0;
              }
              this._updatesStreamConsecutiveFailures = 0;
            }
          }
        }
        _applyUpdatesStreamMessageSafely(e) {
          try {
            this._handleUpdatesStreamMessage(e);
          } catch (t) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream message handler failed; continuing", {
              messageCase: e.response.case,
              error: t instanceof Error ? t : void 0
            });
          }
        }
        _handleUpdatesStreamMessage(e) {
          const t = e.response;
          switch (t.case !== void 0 && (this._updatesStreamConsecutiveFailures = 0, this._setUpdatesStreamHealthy(!0)), t.case) {
            case "snapshot":
              {
                this._updatesStreamResumeCursor = t.value.resumeCursor, this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "snapshot"
                }), this._pollInProgressLoadableSubagentStatuses({
                  force: !0
                }).catch(n => {
                  this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream snapshot status refresh failed", {
                    error: n instanceof Error ? n : void 0
                  });
                });
                break;
              }
            case "event":
              {
                this._updatesStreamResumeCursor = t.value.resumeCursor;
                const n = t.value.event;
                n !== void 0 && this._applyCloudAgentUpdateEvent(n);
                break;
              }
            case "heartbeat":
              {
                this._updatesStreamResumeCursor = t.value.resumeCursor;
                break;
              }
            default:
              break;
          }
        }
        _resetUpdatesStreamForAccountSwitch() {
          this._updatesStreamAbortController !== void 0 && (this._updatesStreamBenignAbort = !0, this._updatesStreamAbortController.abort()), this._updatesStreamBackoffDelay?.cancel(), this._updatesStreamResumeCursor = void 0, this._updatesStreamConsecutiveFailures = 0, this._updatesStreamConsecutiveServerDrops = 0, this._setUpdatesStreamHealthy(!1), this._maybeStartCloudAgentUpdatesStream();
        }
        _setUpdatesStreamHealthy(e) {
          this._updatesStreamHealthy !== e && (this._updatesStreamHealthy = e, this._resyncCloudAgentListPollTimer?.(), this._syncLoadableSubagentOutagePoll?.());
        }
        _applyCloudAgentUpdateEvent(e) {
          const t = e.bcId;
          if (t) switch (e.lastReadAtMs !== void 0 && this._applyStreamedReadCursor(t, Number(e.lastReadAtMs)), e.kind) {
            case v8.ARCHIVED:
            case v8.DELETED:
              {
                this._setPendingArchiveOverride?.(t, !0), this._setCloudAgentArchived(t, !0);
                return;
              }
            case v8.UNARCHIVED:
              this._setPendingArchiveOverride?.(t, !1), this._setCloudAgentArchived(t, !1) === void 0 && this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: e
              });
              return;
            case v8.UNREAD_CHANGED:
            case v8.STATUS_CHANGED:
              {
                if (e.isSubtreeRollup === !0 && this._rootTurnOwnsStatus?.(t, this._perAgentState?.(t)?.loadedAgent) === !0) return;
                const n = iDo(e.workflowStatus);
                n !== void 0 && Pit(n) && this._generatingOnlyFromCachedList?.delete(t);
                const i = wir(e.workflowStatus),
                  r = e.kind === v8.STATUS_CHANGED && e.isSubtreeRollup !== !0 ? "stream" : "list",
                  s = e.updatedAtMs > 0n ? Number(e.updatedAtMs) : void 0,
                  o = e.lastMessageActivityAtMs !== void 0 ? {
                    lastMessageActivityAtMs: Number(e.lastMessageActivityAtMs)
                  } : {};
                let a;
                const c = A => {
                  if (a !== void 0) return a;
                  const {
                    status: M,
                    deferred: D
                  } = this._resolveAuthoritativeBackgroundComposerStatus(t, i, A?.status, r);
                  return a = {
                    status: M ?? i,
                    workflowStatus: D ? A?.workflowStatus : n,
                    isUnread: e.isUnread,
                    hasPendingInteraction: e.hasPendingInteraction
                  }, a;
                };
                let l = !1,
                  u = !1,
                  h = !1,
                  p = !1;
                const g = this._perAgentState?.(t)?.optimisticStatusTransition;
                if (this._cloudAgents = this._cloudAgents.map(A => {
                  if (A.bcId !== t) return A;
                  if (s !== void 0 && A.rowUpdatedAtMs !== void 0 && s < A.rowUpdatedAtMs) return p = !0, A;
                  l = !0;
                  const M = c(A);
                  return bKh(A, M) && A.isArchived === e.isArchived && (o.lastMessageActivityAtMs === void 0 || A.lastMessageActivityAtMs === o.lastMessageActivityAtMs) ? s === void 0 || A.rowUpdatedAtMs !== void 0 && s <= A.rowUpdatedAtMs ? A : (h = !0, {
                    ...A,
                    rowUpdatedAtMs: s
                  }) : (u = !0, {
                    ...A,
                    ...M,
                    isArchived: e.isArchived,
                    ...(s !== void 0 ? {
                      rowUpdatedAtMs: s
                    } : {}),
                    ...o
                  });
                }), p) return;
                if (!l && s !== void 0) {
                  const A = this._updatesStreamPatchOverlays?.get(t),
                    M = this._loadableSubagents?.get(t)?.rowUpdatedAtMs;
                  if (A?.eventUpdatedAtMs !== void 0 && s < A.eventUpdatedAtMs || M !== void 0 && s < M) return;
                }
                const f = c(this._findKnownCloudAgent(t)),
                  v = f.status ?? i,
                  b = this._perAgentState(t)?.loadedAgent;
                b && this._updateLoadedAgentLifecycleFromListStream(t, b, {
                  status: v,
                  workflowStatus: f.workflowStatus,
                  rowUpdatedAtMs: s,
                  isArchived: e.isArchived
                });
                const y = this._loadableSubagents?.has(t) === !0,
                  w = this._loadableSubagents?.get(t)?.rowUpdatedAtMs;
                this._patchLoadableSubagent?.(t, {
                  status: v,
                  workflowStatus: f.workflowStatus,
                  isUnread: e.isUnread,
                  hasPendingInteraction: e.hasPendingInteraction,
                  isArchived: e.isArchived,
                  ...o,
                  ...(s !== void 0 && (w === void 0 || s > w) ? {
                    rowUpdatedAtMs: s
                  } : {})
                });
                const E = this._projectManagerIdsForWorker?.(t) ?? [];
                (l || y || E.length > 0) && this._updatesStreamPatchOverlays?.set(t, {
                  ...f,
                  expiresAtMs: Date.now() + pYh,
                  eventUpdatedAtMs: s
                });
                for (const A of E) this._setProjectWorkerStatusSeed?.(A, t, i);
                E.length > 0 && this._managerPrSource?.refreshSubscribedIfStale();
                const x = g !== void 0 && this._perAgentState?.(t)?.optimisticStatusTransition !== g;
                (u || x) && this._markAgentHeadersDirty?.([t, ...E]), u || h ? this._saveToCache?.(this._cloudAgents) : !l && this._cloudAgentRowHolder(t, e.source) === "unheld" && this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: e
                }), this._canFollowWorkerPlacement?.(t) === !0 && this._nudgeCloudWorkspaceMaterializationIfNeeded?.(t);
                return;
              }
            case v8.MEMBERSHIP_CHANGED:
              {
                const n = e.managerBcId;
                n !== void 0 && n !== "" ? this._stampListedCloudAgentManager({
                  agentId: t,
                  managerAgentId: n
                }) : this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: e
                }), this._projectWorkerMembership?.refreshSubscribed?.("stream-event");
                return;
              }
            case v8.SUBSCRIPTIONS_CHANGED:
              this._onDidChangeAgentEventSubscriptions.fire({
                agentId: t
              });
              return;
            case v8.APPROVAL_CHANGED:
              this._applyCloudAgentApprovalEvent(t, e);
              return;
            case v8.READ_CURSOR_ADVANCED:
              return;
            case v8.MACHINE_PRESSURE_CHANGED:
              return;
            case v8.METADATA_CHANGED:
              {
                const n = this._cloudAgentRowHolder(t, e.source);
                if (n === "loadable") {
                  this._applyLoadableSubagentMetadataChange(e);
                  return;
                }
                if (n === "listed") {
                  this._scheduleListedRowRefetch(e);
                  return;
                }
                if (n !== "unheld") return;
                this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: e
                });
                return;
              }
            case v8.CREATED:
            case v8.VISIBILITY_CHANGED:
            default:
              this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: e
              });
              return;
          }
        }
        _applyStreamedReadCursor(e, t) {
          const n = this._cloudAgents.find(s => s.bcId === e);
          n !== void 0 && t > (n.lastReadAtMs ?? -1 / 0) && (this._cloudAgents = this._cloudAgents.map(s => s === n ? {
            ...s,
            lastReadAtMs: t
          } : s), this._saveToCache?.(this._cloudAgents));
          const i = this._loadableSubagents?.get(e);
          i !== void 0 && t > (i.lastReadAtMs ?? -1 / 0) && this._patchLoadableSubagent(e, {
            lastReadAtMs: t
          });
          const r = this._perAgentState(e)?.loadedAgent;
          r?.composerDataHandle && rUn(r.composerDataHandle, {
            lastReadAtMs: t
          });
        }