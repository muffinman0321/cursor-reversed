_scheduleSideChatSyncReconciliation(t) {
          this._sideChatSyncReconciliations.has(t) || this._archiveOperationChains.has(t) || (this._sideChatSyncReconciliations.add(t), queueMicrotask(() => {
            this._reconcileSideChatSyncState(t).finally(() => {
              this._sideChatSyncReconciliations.delete(t);
            });
          }));
        }
        async _reconcileSideChatSyncState(t) {
          const e = this._sideChatSyncStates.get(t);
          if (e === void 0) return;
          const n = this._findKnownCloudAgent(t);
          if (n === void 0) return;
          if (n.isArchived === e.desiredArchived) {
            this._settleSideChatSyncState(t);
            return;
          }
          this._setPendingArchiveOverride(t, e.desiredArchived);
          let i = !1;
          await this._runArchiveOperation(t, {
            request: {
              bcId: t,
              ...(e.desiredArchived ? {} : {
                unarchive: !0
              })
            },
            desiredIsArchived: e.desiredArchived,
            onApplied: () => {
              i = !0, this._settleSideChatSyncState(t), e.desiredArchived && this._removeLoadableSubagentRegistration(t);
            },
            onFailure: r => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to reconcile side-chat archive state", {
                agentId: t,
                desiredArchived: e.desiredArchived,
                error: r instanceof Error ? r : void 0
              });
            }
          }), i && this.refresh().catch(() => {});
        }
        _setPendingReadOverride(t, e) {
          const n = this._pendingReadOverrides.get(t),
            i = (n?.generation ?? 0) + 1,
            r = this._cloudAgents?.find(s => s.bcId === t) ?? this._loadableSubagents?.get(t);
          return this._pendingReadOverrides.set(t, {
            isUnread: e,
            heldThroughActivityAtMs: r?.lastMessageActivityAtMs !== void 0 ? r.lastMessageActivityAtMs : Date.now(),
            generation: i
          }), {
            restore: () => {
              ZLk(this._pendingReadOverrides, t, i, n);
            }
          };
        }
        _applyPendingReadOverride(t) {
          const e = QLk(t, this._pendingReadOverrides.get(t.bcId));
          return e.dropPending && this._pendingReadOverrides.delete(t.bcId), e.agent;
        }
        _applyPendingPublishedRepoUrl(t) {
          const e = YLk(t, this._pendingPublishedRepoUrls?.get(t.bcId));
          return e.dropPending && this._pendingPublishedRepoUrls?.delete(t.bcId), e.agent;
        }
        async _runArchiveOperation(t, e) {
          return this._runExclusiveArchiveOperation(t, async n => {
            try {
              await this._sendArchiveBackgroundComposerWithRetries(e.request, n);
            } catch (i) {
              return n() ? (e.onFailure(i), "applied") : "superseded";
            }
            return n() ? (this._setPendingArchiveOverride(t, e.desiredIsArchived), e.onApplied?.(), "applied") : "superseded";
          });
        }
        async _runExclusiveArchiveOperation(t, e) {
          const n = (this._archiveOperationIds.get(t) ?? 0) + 1;
          this._archiveOperationIds.set(t, n);
          const i = () => this._archiveOperationIds.get(t) === n,
            r = this._archiveOperationChains.get(t),
            s = r === void 0 ? e(i) : r.then(() => e(i)),
            o = s.then(() => {}, () => {});
          return this._archiveOperationChains.set(t, o), o.then(() => {
            this._archiveOperationChains.get(t) === o && (this._archiveOperationChains.delete(t), this._archiveOperationIds.delete(t));
          }), s;
        }
        async _sendArchiveBackgroundComposerWithRetries(t, e) {
          const n = this.aiService.backgroundComposerSyncClient;
          for (let i = 1;; i++) try {
            await n.archiveBackgroundComposer(t);
            return;
          } catch (r) {
            if (r instanceof Ts && r.code === tr.NotFound || i >= eWf || !e() || (this.structuredLogService.warn("background_composer", "CloudAgentRepository: Archive RPC failed, retrying", {
              bcId: t.bcId,
              unarchive: t.unarchive === !0,
              attempt: i,
              error: r instanceof Error ? r : void 0
            }), await pd(tWf * i), !e())) throw r;
          }
        }
        _setLocalBackgroundComposerStatus(t, e, n) {
          const {
            agentId: i
          } = t;
          let r = !1;
          this._cloudAgents = this._cloudAgents.map(l => l.bcId !== i || l.status === e ? l : (r = !0, {
            ...l,
            status: e
          }));
          const s = t.loadedAgent,
            o = s && !s.isDisposed ? s.composerDataHandle : void 0,
            a = o?.data.status === "generating";
          s?.updateBackgroundComposerLifecycle({
            status: e
          }), o && e !== void 0 && !DA(e) && this._settleStalePendingAskQuestions?.(i, o, e), typeof n == "object" && this._onComposerLeftGenerating(i, o, a, n), this._patchLoadableSubagent(i, {
            status: e
          }, {
            deferLifecycleProjection: !0
          }), r && (this._cloudSubagentLeases?.hasAny(i) === !0 && this._reconcileLoadableSubagentHeaderStream?.(i), this._markAgentHeadersDirty?.([i]), this._saveToCache?.(this._cloudAgents), this._resyncCloudAgentListPollTimer?.()), t.maybeStartWorkspaceConnection?.(), (e === Io.ERROR || e === Io.EXPIRED) && this._startWorkspaceConnectionAfterVmReady(i);
        }
        _nudgeCloudWorkspaceMaterializationIfNeeded(t) {
          const e = this._perAgentState(t),
            n = e?.loadedAgent,
            i = e?.maybeStartWorkspaceConnection;
          !n || e?.resolvedWorkspaceReference !== void 0 || typeof i != "function" || i();
        }
        _retargetCloudWorkspaceRoot({
          agentId: t,
          workspaceRootPath: e
        }) {
          const n = $1r(e);
          if (n === void 0) return;
          const i = this._perAgentState(t);
          if (!i || i.placementWorkspaceRootPath === n) return;
          const r = i.placementWorkspaceRootPath;
          i.placementWorkspaceRootPath = n, i.retargetWorkspaceRoot?.(), this._syncAgentHeaderEnvironmentToPlacement(t, n), this.structuredLogService.info("background_composer", "CloudAgentRepository: cloud agent workspace root followed placement", {
            agentId: t,
            rootMoved: r !== void 0
          });
        }
        _syncAgentHeaderEnvironmentToPlacement(t, e) {
          const n = this._getMutableAgentHeader?.(t);
          n === void 0 || this._findKnownCloudAgent(t)?.privateWorkspaceIdentifier !== void 0 || q2f(n.environment.value, t, e) || n.environment.set(this._createBackgroundComposerEnvironmentReference(t, e));
        }
        _canFollowWorkerPlacement(t) {
          return cAn(t) === "worker";
        }
        _followPrivateWorkerWorkspaceRoot(t) {
          t.usePrivateWorker !== !0 || t.privateWorkspaceIdentifier !== void 0 || MLk(t.workspaceRootPath) || !this._canFollowWorkerPlacement(t.bcId) || this._retargetCloudWorkspaceRoot({
            agentId: t.bcId,
            workspaceRootPath: t.workspaceRootPath
          });
        }
        _adoptWorkerWorkspaceRootFromMachine(t) {
          const e = tIi(t);
          e === void 0 || !this._canFollowWorkerPlacement(t) || this._machineIdentityBcIdForMachineOps(t) !== t || this._findKnownCloudAgent(t)?.privateWorkspaceIdentifier !== void 0 || this._retargetCloudWorkspaceRoot({
            agentId: t,
            workspaceRootPath: e
          });
        }
        _shouldAwaitWorkerPlacement({
          agentId: t,
          machineOwnerAgentId: e
        }) {
          if (e !== t || !this._canFollowWorkerPlacement(t)) return !1;
          const n = this._perAgentState(t);
          if (n?.placementWorkspaceRootPath !== void 0 || this._findKnownCloudAgent(t)?.usePrivateWorker !== !0) return !1;
          const i = n?.optimisticStatusTransition,
            r = i !== void 0 ? i.previousStatus : this._getCloudAgentStatus(t);
          return r !== Io.FINISHED && r !== Io.ERROR && r !== Io.EXPIRED;
        }
        _cloudAgentHasStartedVm(t) {
          const e = this._perAgentState(t);
          return this._cloudAgents.find(n => n.bcId === t)?.hasStartedVm === !0 || this._loadableSubagents?.get(t)?.hasStartedVm === !0 || e?.loadedAgent?.backgroundComposerData?.hasStartedVm === !0;
        }
        async _startWorkspaceConnectionAfterVmReady(t) {
          const e = this._perAgentState(t);
          if (!e) return;
          const n = e.resolvedWorkspaceReference;
          if (!n) return;
          let i;
          try {
            i = n.object.instantiationService.invokeFunction(c => c.get(_ie));
          } catch (c) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to resolve workspace connection service", {
              agentId: t,
              error: c instanceof Error ? c : void 0
            });
            return;
          }
          if (i.connectionState.value !== "preparing") {
            this._clearConnectionReadinessRetry(e);
            return;
          }
          const r = this._machineIdentityBcIdForMachineOps(t),
            s = this._getCloudAgentStatus(r);
          if (r !== t && s === void 0 || !Mn0(s, this._cloudAgentHasStartedVm(r))) return;
          const o = this._findKnownCloudAgent(r)?.usePrivateWorker;
          if (DA(s) && o !== !0) {
            try {
              await this.cursorServerUrlWarmupService.ensureConnectionToken(r, {
                retryAfterFailure: !0,
                throwOnFailure: !0,
                usePrivateWorker: o
              });
            } catch {
              this._scheduleConnectionReadinessRetry(t);
              return;
            }
            if (i.connectionState.value !== "preparing") {
              this._clearConnectionReadinessRetry(e);
              return;
            }
          }
          const a = o === !0 || rrl(cAn(r)),
            l = cAn(t) ?? (a ? await this.cursorServerUrlWarmupService.resolveMachineKind(t) : void 0);
          if (e.resolvedWorkspaceReference !== n || i.connectionState.value !== "preparing") {
            this._clearConnectionReadinessRetry(e);
            return;
          }
          if (l === "worker-without-cursor-server") {
            this._retryConnectionWhenMachineKindChanges(t);
            return;
          }
          if (a && l === void 0) {
            this._scheduleConnectionReadinessRetry(t);
            return;
          }
          this._clearConnectionReadinessRetry(e), i.startConnection();
        }
        _retryConnectionWhenMachineKindChanges(t) {
          const e = this._perAgentState(t);
          !e || e.connectionReadinessRetry || (e.connectionReadinessRetry = Rss(n => {
            n === t && this._startWorkspaceConnectionAfterVmReady(t);
          }));
        }
        _reconnectWorkspaceForNewTurn(t) {
          const e = t.resolvedWorkspaceReference;
          if (!e) return;
          let n;
          try {
            n = e.object.instantiationService.invokeFunction(i => i.get(_ie));
          } catch {
            return;
          }
          n.connectionState.value === "disconnected" && n.repairConnection({
            skipCheapRetry: !0,
            forceAuthorityRepair: !0
          }).catch(() => {});
        }
        _machineIdentityBcIdForMachineOps(t) {
          const e = this._findKnownCloudAgent(t);
          if (e === void 0) return t;
          const n = Jgl(e);
          switch (n.kind) {
            case "owner":
            case "unknown":
              return t;
            case "guest":
              return n.hostAgentId;
          }
        }
        _clearConnectionReadinessRetry(t) {
          t.connectionReadinessRetry?.dispose(), t.connectionReadinessRetry = void 0;
        }
        _scheduleConnectionReadinessRetry(t) {
          const e = this._perAgentState(t);
          if (!e || e.connectionReadinessRetry) return;
          const n = $l(() => {
            const i = this._perAgentState(t);
            i && (i.connectionReadinessRetry = void 0), n.dispose(), this._startWorkspaceConnectionAfterVmReady(t);
          }, nWf);
          e.connectionReadinessRetry = n;
        }
        _beginOptimisticBackgroundComposerStatusTransition(t, e, n) {
          const i = this._ensurePerAgent(t),
            r = {
              kind: e,
              previousStatus: this._getCloudAgentStatus(t),
              targetStatus: n
            };
          return i.optimisticStatusTransition = r, this._setLocalBackgroundComposerStatus(i, n, "optimistic"), e === "submit" ? this._armOptimisticStatusTransitionExpiry(t, r, () => this._expireUnconfirmedSubmitTransition(t, r), kPi) : e === "abort" && this._armOptimisticStatusTransitionExpiry(t, r, () => this._expireUnconfirmedAbortTransition(t, r), dwl), r;
        }
        _expireUnconfirmedAbortTransition(t, e) {
          const n = this._perAgentState(t);
          n === void 0 || n.optimisticStatusTransition !== e || (delete n.optimisticStatusTransition, n.optimisticStatusTransitionExpiry?.dispose(), n.optimisticStatusTransitionExpiry = void 0, this._projectKnownCloudSubagentLifecycle?.(t), this.refresh().catch(i => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Refresh after unconfirmed abort expiry failed", {
              bcId: t,
              error: i instanceof Error ? i : void 0
            });
          }));
        }
        _expireUnconfirmedSubmitTransition(t, e) {
          const n = this._composerHandleForAgent(t);
          n !== void 0 && n.data.status === "generating" && n.setData("status", "completed"), this._rollbackOptimisticBackgroundComposerStatusTransition(t, e);
        }
        _maybeBeginOptimisticSubmitStatusTransition(t) {
          if (!DA(this._getCloudAgentStatus(t))) return this._beginOptimisticBackgroundComposerStatusTransition(t, "submit", Io.RUNNING);
        }
        _beginOptimisticParkedFollowupTurn(t, e) {
          const n = this._perAgentState(t),
            i = n?.loadedAgent,
            r = i?.backgroundComposerData?.workflowStatus,
            s = n?.optimisticParkedFollowupWorkflowStatus,
            o = () => {
              const a = this._perAgentState(t);
              if (!(a === void 0 || a.optimisticParkedFollowupWorkflowStatus !== (s ?? r))) {
                for (const l of a.pendingClientFollowupBubbleIds ?? []) if (l !== e) return;
                delete a.optimisticParkedFollowupWorkflowStatus, a.loadedAgent?.setBackgroundComposerData?.("workflowStatus", s ?? r);
              }
            };
          if (s !== void 0) return o;
          if (!(n === void 0 || i?.setBackgroundComposerData === void 0 || r !== Oh.WAITING_FOR_BACKGROUND_WORK)) return n.optimisticParkedFollowupWorkflowStatus = r, i.setBackgroundComposerData("workflowStatus", void 0), o;
        }
        _shouldApplyAuthoritativeWorkflowStatus(t, e) {
          const n = this._perAgentState(t),
            i = n?.optimisticParkedFollowupWorkflowStatus;
          return n === void 0 || i === void 0 ? !0 : e === i ? !1 : (delete n.optimisticParkedFollowupWorkflowStatus, !0);
        }
        _rootTurnOwnsStatus(t, e) {
          const n = this._perAgentState(t);
          return n?.optimisticParkedFollowupWorkflowStatus !== void 0 || (n?.pendingClientFollowupBubbleIds?.size ?? 0) > 0 || n?.optimisticStatusTransition?.targetStatus === Io.RUNNING ? !0 : e?.isDisposed === !1 && e.composerDataHandle?.data.status === "generating";
        }
        _isMainBotCloudAgent(t) {
          const e = this._findKnownCloudAgent(t);
          return (e !== void 0 ? e.source : this.getAgentHeader(t)?.cloudSource) === Ll.MAIN_BOT;
        }
        _isParkedMainBotTurnOver(t, e) {
          if (e !== Oh.WAITING_FOR_BACKGROUND_WORK || !this._isMainBotCloudAgent(t)) return !1;
          const n = this._perAgentState(t);
          return n?.optimisticParkedFollowupWorkflowStatus === void 0 && (n?.pendingClientFollowupBubbleIds?.size ?? 0) === 0 && n?.optimisticStatusTransition?.targetStatus !== Io.RUNNING;
        }
        _settleParkedMainBotComposer(t, e, n) {
          return e?.data.status !== "generating" || !this._isParkedMainBotTurnOver(t, n) ? !1 : (bMe(e, !1), e.setData("status", "completed"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0), !0);
        }
        _updateLoadedAgentLifecycleFromListStream(t, e, n) {
          const {
              workflowStatus: i,
              rowUpdatedAtMs: r,
              isArchived: s,
              ...o
            } = n,
            a = e.isDisposed ? void 0 : e.composerDataHandle,
            l = a?.data.status === "generating",
            c = e.backgroundComposerData,
            u = c?.workflowStatus,
            d = u === Oh.WAITING_FOR_BACKGROUND_WORK,
            h = u === Oh.ERROR || c?.status === Io.ERROR || c?.isKilled === !0,
            p = i === Oh.ERROR || o.status === Io.ERROR || o.isKilled === !0,
            f = this._rootTurnOwnsStatus?.(t, e) === !0,
            g = i === Oh.WAITING_FOR_BACKGROUND_WORK && u !== Oh.RUNNING && !h && !f,
            _ = d && i !== void 0 && !f,
            b = d && f && !p,
            y = !b && (e.connected?.value !== !0 || g || _) && i !== void 0 && (this._shouldApplyAuthoritativeWorkflowStatus?.(t, i) ?? !0),
            {
              status: S,
              ...k
            } = o;
          e.updateBackgroundComposerLifecycle({
            ...(b ? k : o),
            ...(y ? {
              workflowStatus: i
            } : {})
          });
          const w = i === Oh.WAITING_FOR_BACKGROUND_WORK && this._settleParkedMainBotComposer?.(t, a, e.backgroundComposerData?.workflowStatus) === !0;
          l && a?.data.status !== "generating" && this._perAgentState(t)?.interactionConsumer?.rehydrateVisibleFromCheckpoint(), this._onComposerLeftGenerating(t, a, l, {
            workflowStatus: w ? Oh.WAITING_FOR_BACKGROUND_WORK : i,
            isArchived: s === !0
          }), this._wakeTerminalParkIfRowResumed?.(t, {
            status: o.status,
            workflowStatus: i,
            isKilled: o.isKilled,
            rowUpdatedAtMs: r,
            isArchived: s
          });
        }
        _wakeTerminalParkIfRowResumed(t, e) {
          const n = this._perAgentState(t),
            i = this._backend?.activeStreams.get(t);
          n === void 0 || n.optimisticStatusTransition !== void 0 || i?.isTerminalParked?.() !== !0 || !nf0(e, i.getLatestOffsetKey(), n.terminalParkWokenAtRowUpdatedAtMs) || (n.terminalParkWokenAtRowUpdatedAtMs = e.rowUpdatedAtMs, this._recoverLoadedAgentStreamIfNeeded(t, "row_resumed"));
        }
        _beginOptimisticAbortStatusTransition(t) {
          return this._beginOptimisticBackgroundComposerStatusTransition(t, "abort", Io.FINISHED);
        }
        _rollbackOptimisticBackgroundComposerStatusTransition(t, e) {
          const n = this._perAgentState(t),
            i = n?.optimisticStatusTransition;
          n === void 0 || e === void 0 || i !== e || (delete n.optimisticStatusTransition, n.optimisticStatusTransitionExpiry?.dispose(), n.optimisticStatusTransitionExpiry = void 0, this._setLocalBackgroundComposerStatus(n, i.previousStatus, "rollback"), this._reapplyCloudAgentStreamErrorFromStream(t));
        }
        _expireHostAdvisedDispatchOptimisticTransition(t, e) {
          const n = this._perAgentState(t)?.optimisticStatusTransition;
          n !== e || n.kind !== "submit" || (this._rollbackOptimisticBackgroundComposerStatusTransition(t, e), this._projectKnownCloudSubagentLifecycle(t));
        }
        _reapplyCloudAgentStreamErrorFromStream(t) {
          const e = this._perAgentState(t)?.loadedAgent?.composerDataHandle,
            n = this._backend.activeStreams.get(t);
          !e || !n || this._applyCloudAgentStreamErrorToHandle(t, e, n.streamError.value);
        }
        _resolveAuthoritativeBackgroundComposerStatus(t, e, n = this._getCloudAgentStatus(t), i = "list") {
          const r = this._perAgentState(t),
            s = r?.optimisticStatusTransition;
          return s ? e === s.targetStatus ? s.kind === "submit" && s.previousStatus === s.targetStatus && i !== "stream" ? {
            status: e,
            deferred: !1
          } : (delete r.optimisticStatusTransition, r.optimisticStatusTransitionExpiry?.dispose(), r.optimisticStatusTransitionExpiry = void 0, {
            status: e,
            deferred: !1
          }) : s.kind === "submit" && (e === Io.ERROR || e === Io.EXPIRED) && e !== s.previousStatus ? (delete r.optimisticStatusTransition, r.optimisticStatusTransitionExpiry?.dispose(), r.optimisticStatusTransitionExpiry = void 0, this._reapplyCloudAgentStreamErrorFromStream(t), {
            status: e,
            deferred: !1
          }) : {
            status: n ?? s.targetStatus,
            deferred: !0
          } : {
            status: e,
            deferred: !1
          };
        }
        _resolveAuthoritativeCloudAgent(t, e) {
          const {
            status: n
          } = this._resolveAuthoritativeBackgroundComposerStatus(t.bcId, t.status, e);
          return n === t.status ? t : {
            ...t,
            status: n
          };
        }
        _resolveAuthoritativeCloudAgentName(t) {
          const e = this._perAgentState(t.bcId),
            n = e?.optimisticRenameTransition;
          return n ? t.name === n.targetName ? (delete e?.optimisticRenameTransition, t) : {
            ...t,
            name: n.targetName
          } : t;
        }
        _clearStaleOptimisticCloudAgentRenameTransitions(t) {
          for (const [e, n] of this._agentRecords.entries()) t.has(e) || delete n.optimisticRenameTransition;
        }
        _removeOptimisticCloudAgentRenameTransition(t, e) {
          if (!t) return {
            nextTransition: void 0,
            removedTransition: void 0
          };
          if (t.requestSequence === e) return {
            nextTransition: t.priorTransition,
            removedTransition: t
          };
          const {
            nextTransition: n,
            removedTransition: i
          } = this._removeOptimisticCloudAgentRenameTransition(t.priorTransition, e);
          if (!i) return {
            nextTransition: t,
            removedTransition: void 0
          };
          const r = t.previousName === i.targetName ? i.previousName : t.previousName;
          return n === t.priorTransition && r === t.previousName ? {
            nextTransition: t,
            removedTransition: i
          } : {
            nextTransition: {
              ...t,
              previousName: r,
              priorTransition: n
            },
            removedTransition: i
          };
        }
        _buildAbortCallbacks(t, e) {
          let n, i, r, s;
          return {
            onAbortStarted: () => {
              const o = this._perAgentState(t);
              r = o?.optimisticStatusTransition?.kind === "submit" ? o.optimisticStatusTransition : void 0;
              const a = o?.pendingResubmit;
              o !== void 0 && a !== void 0 && a.submitBlockReleased !== !0 && (n = a, i = {
                ...a,
                submitBlockReleased: !0
              }, o.pendingResubmit = i);
              const l = this._getCloudAgentStatus(t) === Io.CREATING,
                c = o?.pendingCreationQueueState?.isCreating === !0;
              s = this._beginOptimisticAbortStatusTransition(t), e && (l || c) && e.abort();
            },
            onAbortFailed: () => {
              const o = this._perAgentState(t),
                a = o?.pendingResubmit;
              o !== void 0 && n !== void 0 && a === i && (o.pendingResubmit = n), n = void 0, i = void 0, this._rollbackOptimisticBackgroundComposerStatusTransition(t, s), s = void 0;
              const l = this._perAgentState(t);
              l && l.optimisticStatusTransition === void 0 && r !== void 0 && (l.optimisticStatusTransition = r), l?.pendingClientFollowupBubbleIds?.size && l.loadedAgent?.composerDataHandle.data.status !== "generating" && (bMe(l.loadedAgent?.composerDataHandle, !1), l.loadedAgent?.composerDataHandle.setData("status", "generating")), r = void 0;
            }
          };
        }
        _applyKnownCloudAgentPatch(t, e, n) {
          let i = !1;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId !== t ? s : (i = !0, {
            ...s,
            ...e
          }));
          const r = this._loadableSubagents?.has(t) === !0;
          if (r) this._patchLoadableSubagent(t, e, n);else if (i) {
            const s = this._getMutableAgentHeader(t),
              o = this._cloudAgents.find(a => a.bcId === t);
            if (s !== void 0 && o !== void 0) {
              const a = this._agentHeaders?.value;
              this._updateAgentHeader(s, o) && a?.some(l => l.id === t) === !0 && this._agentHeaders.set([...a]);
            }
          }
          return {
            listed: i,
            loadable: r
          };
        }
        _patchLoadableSubagent(t, e, n) {
          const i = this._loadableSubagents?.get(t);
          if (i === void 0) return;
          const r = {
            ...i,
            ...e
          };
          this._loadableSubagents.set(t, r);
          const s = this._getMutableAgentHeader(t);
          if (s !== void 0 && this._updateAgentHeader(s, r), "status" in e && i.status !== r.status && (this._reconcileLoadableSubagentHeaderStream?.(t), n?.deferLifecycleProjection !== !0 && this._projectKnownCloudSubagentLifecycle?.(t)), i.isOwnedByDifferentTeamMember !== r.isOwnedByDifferentTeamMember && this._reconcileLoadableSubagentHeaderStream?.(t), "hasPendingInteraction" in e && i.hasPendingInteraction !== r.hasPendingInteraction) for (const o of this._projectManagerIdsForWorker?.(t) ?? []) this._refreshResolvedHeaderStatus?.(o);
        }
        _reconcileLoadableSubagentHeaderStream(t) {
          if (this._shouldHoldLoadableSubagentHeaderStream(t)) {
            this._ensureLoadableSubagentHeaderStreamConsumer(t);
            return;
          }
          this._releaseLoadableSubagentHeaderStream(t), this._syncLoadableSubagentOutagePoll?.();
        }
        _setLocalCloudAgentName(t, e) {
          let n = !1;
          this._cloudAgents = this._cloudAgents.map(r => r.bcId !== t || r.name === e ? r : (n = !0, {
            ...r,
            name: e
          })), this._patchLoadableSubagent(t, {
            name: e
          });
          const i = this._perAgentState(t)?.loadedAgent?.setBackgroundComposerData;
          i && i("name", e), n && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this._projectKnownCloudSubagentLifecycle?.(t);
        }
        _applyStreamedCloudAgentName(t, e) {
          const n = this._perAgentState(t)?.optimisticRenameTransition;
          n !== void 0 && n.targetName !== e || this._setLocalCloudAgentName(t, e);
        }
        async forkCloudAgent(t) {
          const e = this._findKnownCloudAgent(t.agentId),
            n = this._cloudAgentListSnapshots.captureScope(),
            i = await this.aiService.backgroundComposerSyncClient.forkBackgroundComposer(new fKa({
              sourceBcId: t.agentId,
              mode: jJr.CONVERSATION,
              turnCount: t.turnCount !== void 0 && t.turnCount > 0 ? t.turnCount : void 0
            }));
          if (!this._cloudAgentListSnapshots.isCurrentScope(n)) throw new Mc();
          const r = (i.composer?.bcId ?? i.bcId).trim();
          if (r.length === 0) throw new Error("Fork did not return a new agent id");
          if (i.composer !== void 0) {
            const s = this._canonicalizeCloudAgent(i.composer, this._findKnownCloudAgent(r));
            this._upsertDisplayedCloudAgent(FHf(s, e));
          }
          return r;
        }
        async renameCloudAgent(t) {
          const {
              agentId: e,
              newName: n
            } = t,
            i = this._findKnownCloudAgent(e)?.name;
          if (!n) return !1;
          if (n === i) return !0;
          const r = ++this._nextCloudAgentRenameRequestSequence,
            s = this._perAgentState(e)?.optimisticRenameTransition;
          this._ensurePerAgent(e).optimisticRenameTransition = {
            previousName: i,
            targetName: n,
            requestSequence: r,
            priorTransition: s
          }, this._setLocalCloudAgentName(e, n);
          const o = this._perAgentState(e)?.pendingCreationQueueState;
          if (o?.isCreating === !0 && !(await (o.creationSettled ??= new df()).p)) return !1;
          try {
            return await this.aiService.backgroundComposerSyncClient.renameBackgroundComposer({
              bcId: e,
              newName: n
            }), !0;
          } catch (a) {
            const l = this._perAgentState(e),
              c = l?.optimisticRenameTransition,
              u = c?.requestSequence === r,
              {
                nextTransition: d,
                removedTransition: h
              } = this._removeOptimisticCloudAgentRenameTransition(c, r);
            return l && (d ? l.optimisticRenameTransition = d : delete l.optimisticRenameTransition), u && h && this._setLocalCloudAgentName(e, d?.targetName ?? h.previousName), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to rename cloud agent", a instanceof Error ? a : void 0, {
              agentId: e
            }), u && t.onRefused?.(a), !1;
          }
        }
        async _persistCloudProjectAppearance(t, e, n, i) {
          try {
            const s = await this.aiService.backgroundComposerSyncClient.updateProjectAppearance(new EVa({
                bcId: t,
                appearance: new TIn({
                  icon: e.icon,
                  colorId: e.colorId
                })
              })),
              o = s.projectMetadata?.appearance !== void 0 ? {
                icon: s.projectMetadata.appearance.icon,
                colorId: s.projectMetadata.appearance.colorId
              } : e;
            this._cloudAgents = this._cloudAgents.map(a => a.bcId === t ? {
              ...a,
              projectMetadata: s.projectMetadata,
              projectAppearance: o
            } : a), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          } catch (r) {
            const s = this._cloudAgents.find(o => o.bcId === t);
            i && s !== void 0 && $0l(s.projectAppearance, e) && (this._cloudAgents = this._cloudAgents.map(o => o.bcId === t ? {
              ...o,
              projectAppearance: n
            } : o), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to update root Project appearance", r instanceof Error ? r : void 0, {
              agentId: t
            });
          }
        }
        updateCloudAgentAppearance(t, e) {
          const n = this._cloudAgents.find(s => s.bcId === t);
          if (n === void 0 || $0l(n.projectAppearance, e)) return;
          const i = n.projectAppearance;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === t ? {
            ...s,
            projectAppearance: e
          } : s), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          const r = n.projectMetadata !== void 0;
          !r && n.isProject !== !0 || this._persistCloudProjectAppearance(t, e, i, r);
        }
        clearCloudAgentAppearance(t) {
          const e = this._cloudAgents.find(n => n.bcId === t);
          e === void 0 || e.projectAppearance === void 0 || e.isProject === !0 || e.projectMetadata !== void 0 || (this._cloudAgents = this._cloudAgents.map(n => n.bcId === t ? {
            ...n,
            projectAppearance: void 0
          } : n), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
        }
        async updateCloudAgentExperimentalModelOptOut(t) {
          const {
              agentId: e,
              optOut: n
            } = t,
            i = n ? !0 : void 0,
            r = this._cloudAgents.find(s => s.bcId === e);
          if (r?.useExperimentalModelOptOut === i) return !0;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === e ? {
            ...s,
            useExperimentalModelOptOut: i
          } : s), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          try {
            return await this.aiService.backgroundComposerSyncClient.updateBackgroundComposerExperimentalModelOptOut(new VVa({
              bcId: e,
              useExperimentalModelOptOut: n
            })), !0;
          } catch (s) {
            return this._cloudAgents = this._cloudAgents.map(o => o.bcId === e ? {
              ...o,
              useExperimentalModelOptOut: r?.useExperimentalModelOptOut
            } : o), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to update experimental model opt-out", s instanceof Error ? s : void 0, {
              agentId: e
            }), !1;
          }
        }