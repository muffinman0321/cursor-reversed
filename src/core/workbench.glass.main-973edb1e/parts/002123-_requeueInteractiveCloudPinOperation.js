async _requeueInteractiveCloudPinOperation(t, e) {
          const n = this._bcIdsWithLatestPinOperation(t);
          if (n.length === 0) return;
          const i = {
            ...t,
            bcIds: n,
            retryCount: t.retryCount + 1
          };
          for (const s of n) this._latestPinOperationByBcId.set(s, i);
          this._pinMutationGeneration++;
          const r = Pde(t.scopeSignal);
          try {
            const s = (e === "retryable-fresh-not-found" ? dWf : 0) + g$e(t.retryCount, lWf, cWf);
            await pd(s, r.token);
          } catch (s) {
            if (Ra(s)) return;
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
        _preserveInteractivePinBaselines(t) {
          const e = new Set((t ?? []).filter(wc)),
            n = new Set(this._serverPinnedBcIds);
          for (const [i, r] of this._latestPinOperationByBcId) r.source !== "interactive" || !this._isCurrentPinMutationScope(r) || (n.has(i) ? e.add(i) : e.delete(i));
          return [...e];
        }
        _setPendingPinOverrides(t, e) {
          const n = Date.now() + rWf;
          for (const i of t) this._pendingPinOverrides.set(i, {
            kind: e,
            expiresAtMs: n
          });
        }
        _applyPendingPinOverridesToListIds(t) {
          const e = Date.now(),
            n = new Set((t ?? []).filter(wc));
          for (const [i, r] of this._pendingPinOverrides) {
            if (e > r.expiresAtMs) {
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
        async _runCloudPinOperation(t) {
          let e = "terminal";
          try {
            if (!this._isCurrentPinMutationScope(t)) return;
            const n = this._bcIdsWithLatestPinOperation(t);
            if (n.length === 0) return;
            const i = n.length === t.bcIds.length ? t : {
              ...t,
              bcIds: n
            };
            if (e = await this._applyCloudPinMutation(i), e !== "applied" || !this._isCurrentPinMutationScope(t)) return;
            if (t.kind === "pin") this._setServerPinnedBcIds([...this._serverPinnedBcIds, ...n]);else {
              const r = new Set(n);
              this._setServerPinnedBcIds(this._serverPinnedBcIds.filter(a => !r.has(a)));
              const s = Zwe(this.storageService),
                o = s.filter(a => !r.has(a));
              Jh(s, o) || this._writeLocalPinnedAgentIds(o);
            }
            this._setPendingPinOverrides(n, t.kind);
          } finally {
            if (this._isCurrentPinMutationScope(t)) {
              if (t.source === "interactive" && cv0(e)) this._requeueInteractiveCloudPinOperation(t, e);else if (t.source === "interactive" || e === "applied") {
                this._pinMutationGeneration++;
                for (const n of t.bcIds) this._latestPinOperationByBcId.get(n) === t && this._latestPinOperationByBcId.delete(n);
              }
              this._syncPinnedAgentIds(), e === "exhausted" && this.refresh();
            }
          }
        }
        async _applyCloudPinMutation(t) {
          const e = xi(),
            n = AbortSignal.timeout(EIt),
            i = AbortSignal.any([t.scopeSignal, n]);
          try {
            const r = {
              headers: bh(e),
              signal: i,
              timeoutMs: EIt
            };
            if (t.kind === "pin") {
              let o;
              const a = Pde(i);
              try {
                for (let l = 1; l <= 4; l++) {
                  const c = t.bcIds.map(d => this._perAgentState(d)?.pendingCreationQueueState?.creationAbortController);
                  if (o ??= c, o.some(d => d?.signal.aborted === !0)) return "terminal";
                  if (!c.some(d => d !== void 0) || l === 4) break;
                  await pd(g$e(l - 1, 500, 5e3), a.token);
                }
              } finally {
                a.dispose();
              }
              await this.aiService.backgroundComposerSyncClient.pinBackgroundComposers(new uKa({
                bcIds: [...t.bcIds]
              }), r);
            } else await this.aiService.backgroundComposerSyncClient.unpinBackgroundComposers(new dKa({
              bcIds: [...t.bcIds]
            }), r);
            return t.scopeSignal.aborted ? "terminal" : "applied";
          } catch (r) {
            if (t.scopeSignal.aborted) return "terminal";
            const s = Ts.from(r).code,
              o = Date.now();
            let a;
            return t.source === "interactive" && (i.aborted || s === tr.Canceled || s === tr.DeadlineExceeded ? a = "retryable-transport" : t.kind === "pin" && s === tr.NotFound && t.bcIds.every(l => Pv0(this._perAgentState(l), o)) && (a = "retryable-fresh-not-found")), t.source === "interactive" && a !== void 0 ? t.retryCount + 1 < aWf ? a : (this.structuredLogService.warn("background_composer", `CloudAgentRepository: Exhausted retries to ${t.kind} cloud agent`, {
              requestId: e,
              count: t.bcIds.length,
              error: r instanceof Error ? r : void 0
            }), "exhausted") : (this.structuredLogService.warn("background_composer", `CloudAgentRepository: Failed to ${t.kind} cloud agent`, {
              requestId: e,
              count: t.bcIds.length,
              error: r instanceof Error ? r : void 0
            }), "terminal");
          }
        }
        async _fetchPinnedCloudAgents(t) {
          const n = (t.pinnedAgentIds ?? Zwe(this.storageService)).filter(wc);
          if (n.length === 0) return [];
          const i = await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new YCt({
              bcIds: n,
              includeArchived: !0,
              includeDiff: !1,
              includeTeamWide: !0
            }), {
              headers: bh(t.requestId),
              signal: AbortSignal.timeout(t.rpcTimeoutMs),
              timeoutMs: t.rpcTimeoutMs
            }),
            r = new Map(i.composers.map(o => o.composer).filter(o => o !== void 0).map(o => [o.bcId, o])),
            s = [];
          for (const o of n) {
            const a = r.get(o);
            a && (a.isOwnedByDifferentTeamMember || s.push(a));
          }
          return s;
        }
        async _fetchCloudAgentsByIds(t) {
          const e = [];
          for (let i = 0; i < t.bcIds.length; i += bti) e.push(t.bcIds.slice(i, i + bti));
          return (await Promise.all(e.map(i => this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new YCt({
            bcIds: i,
            includeArchived: !0,
            includeDiff: !1,
            includeTeamWide: !0
          }), {
            headers: bh(t.requestId),
            signal: AbortSignal.timeout(t.rpcTimeoutMs),
            timeoutMs: t.rpcTimeoutMs
          })))).flatMap(i => i.composers.flatMap(({
            composer: r
          }) => r === void 0 ? [] : [r]));
        }
        async _fetchProjectRootCloudAgents(t) {
          return t.bcIds.length === 0 ? [] : (await this.aiService.backgroundComposerSyncClient.listDetailedBackgroundComposers(new YCt({
            bcIds: [...t.bcIds],
            includeArchived: !0,
            includeDiff: !1,
            includeTeamWide: !0
          }), {
            headers: bh(t.requestId),
            signal: AbortSignal.timeout(t.rpcTimeoutMs),
            timeoutMs: t.rpcTimeoutMs
          })).composers.map(n => n.composer).filter(n => n !== void 0).filter(n => !n.isOwnedByDifferentTeamMember);
        }
        async _fetchCloudAgentListPages(t, e) {
          const {
              pageTokens: n,
              splitProjects: i,
              excludeArchived: r
            } = e,
            s = r ? tes.EXCLUDE_ARCHIVED : void 0,
            o = i ? this._walkCloudAgentListPages(t, {
              projectFilter: ees.PROJECTS_ONLY,
              archivedFilter: s
            }, h => h.projectMetadata !== void 0) : void 0,
            a = r && this._showArchivedCloudAgents ? this._walkCloudAgentListPages(t, {
              archivedFilter: tes.ARCHIVED_ONLY
            }, h => h.isArchived === !0) : void 0,
            l = new Map();
          let c,
            u,
            d = !1;
          for (let h = 0; h < awl; h++) {
            const p = await this._listCloudAgentPage({
              ...t,
              isFirstPage: h === 0,
              usePageTokens: n,
              pageToken: u,
              projectFilter: i ? ees.EXCLUDE_PROJECTS : void 0,
              archivedFilter: s
            });
            c ??= p;
            for (const f of p.composers) l.has(f.bcId) || l.set(f.bcId, f);
            if (!n) {
              d = !0;
              break;
            }
            if (u = p.nextPageToken, p.hasMore !== !0 || u === void 0 || u === "") {
              d = !0;
              break;
            }
            if (this._collectUncoveredKnownCloudAgentIds(l, {
              excludeProjectRoots: i,
              excludeArchived: r
            }).length === 0) break;
          }
          if (o !== void 0) for (const h of await o) l.has(h.bcId) || l.set(h.bcId, h);
          if (a !== void 0) for (const h of await a) l.has(h.bcId) || l.set(h.bcId, h);
          return {
            firstPage: c,
            composers: [...l.values()],
            listComplete: d
          };
        }
        async _walkCloudAgentListPages(t, e, n) {
          const i = [];
          let r;
          try {
            for (let s = 0; s < awl; s++) {
              const o = await this._listCloudAgentPage({
                ...t,
                isFirstPage: !1,
                usePageTokens: !0,
                pageToken: r,
                ...e
              });
              if (i.push(...o.composers), !o.composers.every(n) || (r = o.nextPageToken, o.hasMore !== !0 || r === void 0 || r === "")) break;
            }
          } catch (s) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to walk a filtered cloud agent list", {
              requestId: t.requestId,
              error: s instanceof Error ? s : void 0
            });
          }
          return i;
        }
        _listCloudAgentPage(t) {
          return this.aiService.backgroundComposerSyncClient.listBackgroundComposers(new izt({
            n: owl,
            includeStatus: !0,
            includeArchived: !0,
            teamId: t.teamId,
            shouldIncludeCollaborators: t.teamId !== void 0,
            includeHiddenSources: this._getIncludedHiddenCloudAgentSources(),
            includePinnedState: t.isFirstPage ? !0 : void 0,
            usePageTokens: t.usePageTokens ? !0 : void 0,
            pageToken: t.usePageTokens ? t.pageToken : void 0,
            projectFilter: t.projectFilter,
            archivedFilter: t.archivedFilter
          }), {
            headers: bh(t.requestId),
            signal: AbortSignal.timeout(t.rpcTimeoutMs),
            timeoutMs: t.rpcTimeoutMs
          });
        }
        _collectUncoveredKnownCloudAgentIds(t, e) {
          const n = this._excludedHiddenCloudAgentSources(),
            i = new Set([...this._pinnedAgentIds.value, ...this._serverPinnedBcIds]);
          return this._cloudAgents.filter(r => wc(r.bcId) && !t.has(r.bcId) && r.status !== Io.CREATING && !i.has(r.bcId) && !r.subagentParentId?.trim() && r.source !== Ll.CLOUD_META_AGENT && !this._onDemandDisplayedCloudAgentIds.has(r.bcId) && (r.source === void 0 || !n.has(r.source)) && !(e?.excludeProjectRoots === !0 && r.isProject === !0) && !(e?.excludeArchived === !0 && r.isArchived)).map(r => r.bcId);
        }
        async hasAccountEverUsedCloudAgents() {
          const t = xi();
          return (await this.aiService.backgroundComposerSyncClient.listBackgroundComposers(new izt({
            n: 1,
            includeArchived: !0,
            includeHiddenSources: jul()
          }), {
            headers: bh(t),
            signal: AbortSignal.timeout(EIt),
            timeoutMs: EIt
          })).composers.length > 0;
        }
        _getIncludedHiddenCloudAgentSources() {
          return e1f(this.storageService);
        }
        _excludedHiddenCloudAgentSources() {
          const t = new Set(this._getIncludedHiddenCloudAgentSources());
          return new Set(jul().filter(e => !t.has(e)));
        }
        _canonicalizeCloudAgent(t, e) {
          const n = gn0(In0(t, {
              fallbackCloudTargetKey: e?.cloudTargetKey,
              fallbackUsePrivateWorker: e?.usePrivateWorker,
              fallbackExternalSourceMetadata: e,
              fallbackPoolName: e?.poolName,
              fallbackSelectedPrivateWorker: e?.selectedPrivateWorker,
              fallbackEnvironmentName: e?.environmentName,
              fallbackEnvironmentPublicId: e?.environmentPublicId,
              fallbackEnvironmentRepoConfig: e?.environmentRepoConfig
            }), e),
            i = e?.managerAgentId?.trim(),
            r = n.managerAgentId === void 0 && i !== void 0 && this._projectManagerIdsForWorker(n.bcId).includes(i) ? {
              ...n,
              managerAgentId: i,
              subagentParentId: n.subagentParentId ?? i
            } : n,
            s = e?.lastReadAtMs,
            o = s !== void 0 && s > (r.lastReadAtMs ?? -1 / 0) ? {
              ...r,
              lastReadAtMs: s
            } : r,
            a = this._admitServerStatus?.(o.bcId, {
              status: o.status,
              workflowStatus: o.workflowStatus,
              atMs: o.rowUpdatedAtMs || void 0
            }) ?? o,
            l = this._resolveAuthoritativeCloudAgent({
              ...o,
              status: a.status,
              workflowStatus: a.workflowStatus
            }, e?.status);
          return this._resolveAuthoritativeCloudAgentName(l);
        }
        _admitServerStatus(t, e) {
          if (e.atMs === void 0) return e;
          const n = this._admittedServerStatuses?.get(t);
          return n?.atMs !== void 0 && e.atMs < n.atMs ? n : (this._admittedServerStatuses?.set(t, e), e);
        }
        _applyLocalRowOverrides(t) {
          const e = this._applyPendingSideChatSyncState?.(t) ?? this._applyPendingArchiveOverride(t),
            n = this._applyUpdatesStreamPatchOverlay?.(e) ?? e;
          return this._applyPendingReadOverride(this._applyPendingPublishedRepoUrl?.(n) ?? n);
        }
        _syncLoadedAgentFromListedRow({
          agent: t,
          previousAgent: e
        }) {
          const i = this._perAgentState(t.bcId)?.loadedAgent,
            r = i?.setBackgroundComposerData,
            s = i?.backgroundComposerData?.hasStartedVm === !0,
            o = t.hasStartedVm || s;
          if (r) {
            this._updateLoadedAgentLifecycleFromListStream(t.bcId, i, {
              status: t.status,
              isKilled: t.isKilled,
              workflowStatus: t.workflowStatus,
              rowUpdatedAtMs: t.rowUpdatedAtMs,
              isArchived: t.isArchived
            }), o && r("hasStartedVm", !0), r("branchName", t.branchName), this._syncLoadedAgentSlashDiscoveryGitRef(i, t.branchName), t.usePrivateWorker !== void 0 && r("usePrivateWorker", t.usePrivateWorker === !0), r("githubIssueId", t.githubIssueId), r("linearIssueId", t.linearIssueId), r("prUrl", t.prUrl), r("externalSourceMetadata", t.externalSourceMetadata);
            const a = Y2f(t);
            r("diffStats", a), r("cachedFileCount", a?.totalFiles);
          }
          i && this._startWorkspaceConnectionAfterVmReady(t.bcId), this._nudgeCloudWorkspaceMaterializationIfNeeded?.(t.bcId), this._syncPullRequestStateFromWebhook(t, e);
        }
        _hasCloudAgents() {
          return this._cloudAgents.length > 0;
        }
        _hasInProgressCloudAgents() {
          return this._cloudAgents.some(t => DA(t.status));
        }
        _isCloudAgentListPollingEnabled() {
          return this.hostService?.hasFocus !== !0 ? !1 : this.cursorAuthenticationService?.isBackgroundComposerEnabled() !== !1;
        }
        _getCloudAgentListPollIntervalMs() {
          const t = this._updatesStreamHealthy ? this._updatesStreamConfigMs("safety_poll_interval_ms") : this._hasCloudAgents() ? this._hasInProgressCloudAgents() ? $fs : HHf : WHf,
            e = this._remainingCloudAgentListBackoffMs();
          return Math.max(t, e);
        }
        _remainingCloudAgentListBackoffMs() {
          return this._cloudAgentListRateLimitBackoffUntilMs === void 0 ? 0 : Math.max(0, this._cloudAgentListRateLimitBackoffUntilMs - Date.now());
        }
        _noteCloudAgentListRateLimited(t) {
          this._cloudAgentListRateLimitBackoffUntilMs = Date.now() + t;
        }
        _clearCloudAgentListPollTimer() {
          this._pollTimer !== void 0 && (Ut.clearTimeout(this._pollTimer), this._pollTimer = void 0);
        }
        _ensureCloudAgentListPollTimer() {
          if (!this._isCloudAgentListPollingEnabled() || this._store.isDisposed) {
            this._clearCloudAgentListPollTimer();
            return;
          }
          if (this._pollTimer !== void 0) return;
          const t = this._getCloudAgentListPollIntervalMs();
          this._pollTimer = Ut.setTimeout(() => {
            this._pollTimer = void 0, this._drainStrandedLoadableSubagentRowRefetches(), this.refresh().catch(e => {
              this.structuredLogService.error("background_composer", "CloudAgentRepository: Polling fetch failed", e instanceof Error ? e : void 0);
            });
          }, t);
        }
        _resyncCloudAgentListPollTimer() {
          this.hostService !== void 0 && (this._clearCloudAgentListPollTimer(), this._ensureCloudAgentListPollTimer());
        }
        _isCloudAgentUpdatesStreamEnabled() {
          const t = this.experimentService?.getDynamicConfigParam?.(_Pi, "enabled_platforms", {
            disableExposureLog: !0
          });
          return Array.isArray(t) && t.includes(GHf);
        }
        _readCloudAgentListQuery() {
          const t = e => this.experimentService?.getDynamicConfigParam?.(_Pi, e, {
            disableExposureLog: !0
          });
          return t(qHf) === !1 ? {
            pageTokens: !1,
            splitProjects: !1,
            excludeArchived: !1
          } : {
            pageTokens: !0,
            splitProjects: t(zHf) === !0,
            excludeArchived: t(VHf) === !0
          };
        }
        _refreshIfCloudAgentListQueryChanged() {
          const t = this._lastStartedCloudAgentListQuery;
          t === void 0 || Jh(t, this._readCloudAgentListQuery()) || this._isWithinCloudAgentListRateLimitBackoff() || this._requestCloudListRefresh("list query");
        }
        setShowArchivedCloudAgents(t) {
          this._showArchivedCloudAgents !== t && (this._showArchivedCloudAgents = t, t && this._readCloudAgentListQuery().excludeArchived && this.refresh());
        }
        _updatesStreamConfigMs(t) {
          const e = this.experimentService?.getDynamicConfigParam?.(_Pi, t, {
              disableExposureLog: !0
            }),
            n = ZHf.has(t) ? 0 : 1;
          return typeof e == "number" && Number.isFinite(e) && e >= n ? e : QHf[t];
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
            const t = new AbortController();
            this._updatesStreamAbortController = t, this._updatesStreamBenignAbort = !1, this._updatesStreamTokenChangedDuringAttach = !1;
            try {
              const e = this.aiService.backgroundComposerSyncClient,
                n = this.cursorAuthenticationService.getTeamId(),
                i = e.streamBackgroundComposerUpdates(new GVa({
                  resumeCursor: this._updatesStreamResumeCursor,
                  teamId: n,
                  snapshotN: owl
                }), {
                  signal: t.signal
                });
              for await (const r of Axk(i, {
                timeoutMs: this._updatesStreamConfigMs("inactivity_timeout_ms"),
                onTimeout: () => {
                  t.abort();
                },
                timeoutError: new Error("Cloud agent updates stream went silent")
              })) nYt(YEt.didReceiveCloudAgentUpdate), this._updatesStreamConsecutiveServerDrops = 0, this._applyUpdatesStreamMessageSafely(r);
              this._updatesStreamConsecutiveFailures = 0;
            } catch (e) {
              if (t.signal.aborted && this._updatesStreamBenignAbort) this._updatesStreamBenignAbort = !1, this._setUpdatesStreamHealthy(!1);else {
                if (t.signal.aborted && !this._isCloudAgentUpdatesStreamWanted()) break;
                if (xP(e) && this._store.isDisposed) break;
                if (RLk(e) && this._updatesStreamConsecutiveServerDrops < KHf) {
                  this._updatesStreamConsecutiveServerDrops++, this.metricsService.increment({
                    stat: "glass.cloud_agent_list_stream.attach_failed",
                    tags: {
                      reason: "server_drop"
                    }
                  });
                  const n = pd(YHf + Math.random() * XHf);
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
                      reason: e instanceof Ts ? tr[e.code] : "other"
                    }
                  }), Mss(e) || this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream attach failed", {
                    consecutiveFailures: this._updatesStreamConsecutiveFailures,
                    error: e instanceof Error ? e : void 0
                  }), e instanceof Ts && e.code === tr.Unauthenticated && this._updatesStreamConsecutiveFailures > 1 && !this._updatesStreamTokenChangedDuringAttach) {
                    this._updatesStreamAuthRejected = !0, this._updatesStreamConsecutiveFailures = 0;
                    break;
                  }
                  const n = pd(g$e(this._updatesStreamConsecutiveFailures, this._updatesStreamConfigMs("reconnect_base_delay_ms"), this._updatesStreamConfigMs("reconnect_max_delay_ms")));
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
              const e = this._updatesStreamFailureCooldownMs();
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream paused after repeated failures; polling until the next re-arm", {
                cooldownMs: e
              });
              const n = pd(e);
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
        _applyUpdatesStreamMessageSafely(t) {
          try {
            this._handleUpdatesStreamMessage(t);
          } catch (e) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Updates stream message handler failed; continuing", {
              messageCase: t.response.case,
              error: e instanceof Error ? e : void 0
            });
          }
        }
        _handleUpdatesStreamMessage(t) {
          const e = t.response;
          switch (e.case !== void 0 && (this._updatesStreamConsecutiveFailures = 0, this._setUpdatesStreamHealthy(!0)), e.case) {
            case "snapshot":
              {
                this._updatesStreamResumeCursor = e.value.resumeCursor, this._scheduleUpdatesStreamReconcileRefresh({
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
                this._updatesStreamResumeCursor = e.value.resumeCursor;
                const n = e.value.event;
                n !== void 0 && this._applyCloudAgentUpdateEvent(n);
                break;
              }
            case "heartbeat":
              {
                this._updatesStreamResumeCursor = e.value.resumeCursor;
                break;
              }
            default:
              break;
          }
        }
        _resetUpdatesStreamForAccountSwitch() {
          this._updatesStreamAbortController !== void 0 && (this._updatesStreamBenignAbort = !0, this._updatesStreamAbortController.abort()), this._updatesStreamBackoffDelay?.cancel(), this._updatesStreamResumeCursor = void 0, this._updatesStreamConsecutiveFailures = 0, this._updatesStreamConsecutiveServerDrops = 0, this._setUpdatesStreamHealthy(!1), this._maybeStartCloudAgentUpdatesStream();
        }
        _setUpdatesStreamHealthy(t) {
          this._updatesStreamHealthy !== t && (this._updatesStreamHealthy = t, this._resyncCloudAgentListPollTimer?.(), this._syncLoadableSubagentOutagePoll?.());
        }
        _applyCloudAgentUpdateEvent(t) {
          const e = t.bcId;
          if (e) switch (t.lastReadAtMs !== void 0 && this._applyStreamedReadCursor(e, Number(t.lastReadAtMs)), t.kind) {
            case nV.ARCHIVED:
            case nV.DELETED:
              {
                this._setPendingArchiveOverride?.(e, !0), this._setCloudAgentArchived(e, !0);
                return;
              }
            case nV.UNARCHIVED:
              this._setPendingArchiveOverride?.(e, !1), this._setCloudAgentArchived(e, !1) === void 0 && this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: t
              });
              return;
            case nV.UNREAD_CHANGED:
            case nV.STATUS_CHANGED:
              {
                if (t.isSubtreeRollup === !0 && this._rootTurnOwnsStatus?.(e, this._perAgentState?.(e)?.loadedAgent) === !0) return;
                const n = ivl(t.workflowStatus);
                n !== void 0 && HEt(n) && this._generatingOnlyFromCachedList?.delete(e);
                const i = hds(t.workflowStatus),
                  r = t.kind === nV.STATUS_CHANGED && t.isSubtreeRollup !== !0 ? "stream" : "list",
                  s = t.updatedAtMs > 0n ? Number(t.updatedAtMs) : void 0,
                  o = t.lastMessageActivityAtMs !== void 0 ? {
                    lastMessageActivityAtMs: Number(t.lastMessageActivityAtMs)
                  } : {};
                let a;
                const l = w => {
                  if (a !== void 0) return a;
                  const {
                    status: T,
                    deferred: I
                  } = this._resolveAuthoritativeBackgroundComposerStatus(e, i, w?.status, r);
                  return a = {
                    status: T ?? i,
                    workflowStatus: I ? w?.workflowStatus : n,
                    isUnread: t.isUnread,
                    hasPendingInteraction: t.hasPendingInteraction
                  }, a;
                };
                let c = !1,
                  u = !1,
                  d = !1,
                  h = !1;
                const p = this._perAgentState?.(e)?.optimisticStatusTransition;
                if (this._cloudAgents = this._cloudAgents.map(w => {
                  if (w.bcId !== e) return w;
                  if (s !== void 0 && w.rowUpdatedAtMs !== void 0 && s < w.rowUpdatedAtMs) return h = !0, w;
                  c = !0;
                  const T = l(w);
                  return _Hf(w, T) && w.isArchived === t.isArchived && (o.lastMessageActivityAtMs === void 0 || w.lastMessageActivityAtMs === o.lastMessageActivityAtMs) ? s === void 0 || w.rowUpdatedAtMs !== void 0 && s <= w.rowUpdatedAtMs ? w : (d = !0, {
                    ...w,
                    rowUpdatedAtMs: s
                  }) : (u = !0, {
                    ...w,
                    ...T,
                    isArchived: t.isArchived,
                    ...(s !== void 0 ? {
                      rowUpdatedAtMs: s
                    } : {}),
                    ...o
                  });
                }), h) return;
                if (!c && s !== void 0) {
                  const w = this._updatesStreamPatchOverlays?.get(e),
                    T = this._loadableSubagents?.get(e)?.rowUpdatedAtMs;
                  if (w?.eventUpdatedAtMs !== void 0 && s < w.eventUpdatedAtMs || T !== void 0 && s < T) return;
                }
                const f = l(this._findKnownCloudAgent(e)),
                  g = f.status ?? i,
                  _ = this._perAgentState(e)?.loadedAgent;
                _ && this._updateLoadedAgentLifecycleFromListStream(e, _, {
                  status: g,
                  workflowStatus: f.workflowStatus,
                  rowUpdatedAtMs: s,
                  isArchived: t.isArchived
                });
                const b = this._loadableSubagents?.has(e) === !0,
                  y = this._loadableSubagents?.get(e)?.rowUpdatedAtMs;
                this._patchLoadableSubagent?.(e, {
                  status: g,
                  workflowStatus: f.workflowStatus,
                  isUnread: t.isUnread,
                  hasPendingInteraction: t.hasPendingInteraction,
                  isArchived: t.isArchived,
                  ...o,
                  ...(s !== void 0 && (y === void 0 || s > y) ? {
                    rowUpdatedAtMs: s
                  } : {})
                });
                const S = this._projectManagerIdsForWorker?.(e) ?? [];
                (c || b || S.length > 0) && this._updatesStreamPatchOverlays?.set(e, {
                  ...f,
                  expiresAtMs: Date.now() + hWf,
                  eventUpdatedAtMs: s
                });
                for (const w of S) this._setProjectWorkerStatusSeed?.(w, e, i);
                S.length > 0 && this._managerPrSource?.refreshSubscribedIfStale();
                const k = p !== void 0 && this._perAgentState?.(e)?.optimisticStatusTransition !== p;
                (u || k) && this._markAgentHeadersDirty?.([e, ...S]), u || d ? this._saveToCache?.(this._cloudAgents) : !c && this._cloudAgentRowHolder(e, t.source) === "unheld" && this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: t
                }), this._canFollowWorkerPlacement?.(e) === !0 && this._nudgeCloudWorkspaceMaterializationIfNeeded?.(e);
                return;
              }
            case nV.MEMBERSHIP_CHANGED:
              {
                const n = t.managerBcId;
                n !== void 0 && n !== "" ? this._stampListedCloudAgentManager({
                  agentId: e,
                  managerAgentId: n
                }) : this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: t
                }), this._projectWorkerMembership?.refreshSubscribed?.("stream-event");
                return;
              }
            case nV.SUBSCRIPTIONS_CHANGED:
              this._onDidChangeAgentEventSubscriptions.fire({
                agentId: e
              });
              return;
            case nV.APPROVAL_CHANGED:
              this._applyCloudAgentApprovalEvent(e, t);
              return;
            case nV.READ_CURSOR_ADVANCED:
              return;
            case nV.MACHINE_PRESSURE_CHANGED:
              return;
            case nV.METADATA_CHANGED:
              {
                const n = this._cloudAgentRowHolder(e, t.source);
                if (n === "loadable") {
                  this._applyLoadableSubagentMetadataChange(t);
                  return;
                }
                if (n === "listed") {
                  this._scheduleListedRowRefetch(t);
                  return;
                }
                if (n !== "unheld") return;
                this._scheduleUpdatesStreamReconcileRefresh({
                  trigger: "update_event",
                  event: t
                });
                return;
              }
            case nV.CREATED:
            case nV.VISIBILITY_CHANGED:
            default:
              this._scheduleUpdatesStreamReconcileRefresh({
                trigger: "update_event",
                event: t
              });
              return;
          }
        }
        _applyStreamedReadCursor(t, e) {
          const n = this._cloudAgents.find(s => s.bcId === t);
          n !== void 0 && e > (n.lastReadAtMs ?? -1 / 0) && (this._cloudAgents = this._cloudAgents.map(s => s === n ? {
            ...s,
            lastReadAtMs: e
          } : s), this._saveToCache?.(this._cloudAgents));
          const i = this._loadableSubagents?.get(t);
          i !== void 0 && e > (i.lastReadAtMs ?? -1 / 0) && this._patchLoadableSubagent(t, {
            lastReadAtMs: e
          });
          const r = this._perAgentState(t)?.loadedAgent;
          r?.composerDataHandle && mPi(r.composerDataHandle, {
            lastReadAtMs: e
          });
        }