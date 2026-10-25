_scheduleSideChatSyncReconciliation(e) {
          this._sideChatSyncReconciliations.has(e) || this._archiveOperationChains.has(e) || (this._sideChatSyncReconciliations.add(e), queueMicrotask(() => {
            this._reconcileSideChatSyncState(e).finally(() => {
              this._sideChatSyncReconciliations.delete(e);
            });
          }));
        }
        async _reconcileSideChatSyncState(e) {
          const t = this._sideChatSyncStates.get(e);
          if (t === void 0) return;
          const n = this._findKnownCloudAgent(e);
          if (n === void 0) return;
          if (n.isArchived === t.desiredArchived) {
            this._settleSideChatSyncState(e);
            return;
          }
          this._setPendingArchiveOverride(e, t.desiredArchived);
          let i = !1;
          await this._runArchiveOperation(e, {
            request: {
              bcId: e,
              ...(t.desiredArchived ? {} : {
                unarchive: !0
              })
            },
            desiredIsArchived: t.desiredArchived,
            onApplied: () => {
              i = !0, this._settleSideChatSyncState(e), t.desiredArchived && this._removeLoadableSubagentRegistration(e);
            },
            onFailure: r => {
              this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to reconcile side-chat archive state", {
                agentId: e,
                desiredArchived: t.desiredArchived,
                error: r instanceof Error ? r : void 0
              });
            }
          }), i && this.refresh().catch(() => {});
        }
        _setPendingReadOverride(e, t) {
          const n = this._pendingReadOverrides.get(e),
            i = (n?.generation ?? 0) + 1,
            r = this._cloudAgents?.find(s => s.bcId === e) ?? this._loadableSubagents?.get(e);
          return this._pendingReadOverrides.set(e, {
            isUnread: t,
            heldThroughActivityAtMs: r?.lastMessageActivityAtMs !== void 0 ? r.lastMessageActivityAtMs : Date.now(),
            generation: i
          }), {
            restore: () => {
              Rc_(this._pendingReadOverrides, e, i, n);
            }
          };
        }
        _applyPendingReadOverride(e) {
          const t = Ac_(e, this._pendingReadOverrides.get(e.bcId));
          return t.dropPending && this._pendingReadOverrides.delete(e.bcId), t.agent;
        }
        _applyPendingPublishedRepoUrl(e) {
          const t = Ic_(e, this._pendingPublishedRepoUrls?.get(e.bcId));
          return t.dropPending && this._pendingPublishedRepoUrls?.delete(e.bcId), t.agent;
        }
        async _runArchiveOperation(e, t) {
          return this._runExclusiveArchiveOperation(e, async n => {
            try {
              await this._sendArchiveBackgroundComposerWithRetries(t.request, n);
            } catch (i) {
              return n() ? (t.onFailure(i), "applied") : "superseded";
            }
            return n() ? (this._setPendingArchiveOverride(e, t.desiredIsArchived), t.onApplied?.(), "applied") : "superseded";
          });
        }
        async _runExclusiveArchiveOperation(e, t) {
          const n = (this._archiveOperationIds.get(e) ?? 0) + 1;
          this._archiveOperationIds.set(e, n);
          const i = () => this._archiveOperationIds.get(e) === n,
            r = this._archiveOperationChains.get(e),
            s = r === void 0 ? t(i) : r.then(() => t(i)),
            o = s.then(() => {}, () => {});
          return this._archiveOperationChains.set(e, o), o.then(() => {
            this._archiveOperationChains.get(e) === o && (this._archiveOperationChains.delete(e), this._archiveOperationIds.delete(e));
          }), s;
        }
        async _sendArchiveBackgroundComposerWithRetries(e, t) {
          const n = this.aiService.backgroundComposerSyncClient;
          for (let i = 1;; i++) try {
            await n.archiveBackgroundComposer(e);
            return;
          } catch (r) {
            if (r instanceof Wo && r.code === ps.NotFound || i >= tYh || !t() || (this.structuredLogService.warn("background_composer", "CloudAgentRepository: Archive RPC failed, retrying", {
              bcId: e.bcId,
              unarchive: e.unarchive === !0,
              attempt: i,
              error: r instanceof Error ? r : void 0
            }), await $l(nYh * i), !t())) throw r;
          }
        }
        _setLocalBackgroundComposerStatus(e, t, n) {
          const {
            agentId: i
          } = e;
          let r = !1;
          this._cloudAgents = this._cloudAgents.map(c => c.bcId !== i || c.status === t ? c : (r = !0, {
            ...c,
            status: t
          }));
          const s = e.loadedAgent,
            o = s && !s.isDisposed ? s.composerDataHandle : void 0,
            a = o?.data.status === "generating";
          s?.updateBackgroundComposerLifecycle({
            status: t
          }), o && t !== void 0 && !mT(t) && this._settleStalePendingAskQuestions?.(i, o, t), typeof n == "object" && this._onComposerLeftGenerating(i, o, a, n), this._patchLoadableSubagent(i, {
            status: t
          }, {
            deferLifecycleProjection: !0
          }), r && (this._cloudSubagentLeases?.hasAny(i) === !0 && this._reconcileLoadableSubagentHeaderStream?.(i), this._markAgentHeadersDirty?.([i]), this._saveToCache?.(this._cloudAgents), this._resyncCloudAgentListPollTimer?.()), e.maybeStartWorkspaceConnection?.(), (t === yo.ERROR || t === yo.EXPIRED) && this._startWorkspaceConnectionAfterVmReady(i);
        }
        _nudgeCloudWorkspaceMaterializationIfNeeded(e) {
          const t = this._perAgentState(e),
            n = t?.loadedAgent,
            i = t?.maybeStartWorkspaceConnection;
          !n || t?.resolvedWorkspaceReference !== void 0 || typeof i != "function" || i();
        }
        _retargetCloudWorkspaceRoot({
          agentId: e,
          workspaceRootPath: t
        }) {
          const n = _Ei(t);
          if (n === void 0) return;
          const i = this._perAgentState(e);
          if (!i || i.placementWorkspaceRootPath === n) return;
          const r = i.placementWorkspaceRootPath;
          i.placementWorkspaceRootPath = n, i.retargetWorkspaceRoot?.(), this._syncAgentHeaderEnvironmentToPlacement(e, n), this.structuredLogService.info("background_composer", "CloudAgentRepository: cloud agent workspace root followed placement", {
            agentId: e,
            rootMoved: r !== void 0
          });
        }
        _syncAgentHeaderEnvironmentToPlacement(e, t) {
          const n = this._getMutableAgentHeader?.(e);
          n === void 0 || this._findKnownCloudAgent(e)?.privateWorkspaceIdentifier !== void 0 || hFh(n.environment.value, e, t) || n.environment.set(this._createBackgroundComposerEnvironmentReference(e, t));
        }
        _canFollowWorkerPlacement(e) {
          return DBn(e) === "worker";
        }
        _followPrivateWorkerWorkspaceRoot(e) {
          e.usePrivateWorker !== !0 || e.privateWorkspaceIdentifier !== void 0 || sc_(e.workspaceRootPath) || !this._canFollowWorkerPlacement(e.bcId) || this._retargetCloudWorkspaceRoot({
            agentId: e.bcId,
            workspaceRootPath: e.workspaceRootPath
          });
        }
        _adoptWorkerWorkspaceRootFromMachine(e) {
          const t = PBn(e);
          t === void 0 || !this._canFollowWorkerPlacement(e) || this._machineIdentityBcIdForMachineOps(e) !== e || this._findKnownCloudAgent(e)?.privateWorkspaceIdentifier !== void 0 || this._retargetCloudWorkspaceRoot({
            agentId: e,
            workspaceRootPath: t
          });
        }
        _shouldAwaitWorkerPlacement({
          agentId: e,
          machineOwnerAgentId: t
        }) {
          if (t !== e || !this._canFollowWorkerPlacement(e)) return !1;
          const n = this._perAgentState(e);
          if (n?.placementWorkspaceRootPath !== void 0 || this._findKnownCloudAgent(e)?.usePrivateWorker !== !0) return !1;
          const i = n?.optimisticStatusTransition,
            r = i !== void 0 ? i.previousStatus : this._getCloudAgentStatus(e);
          return r !== yo.FINISHED && r !== yo.ERROR && r !== yo.EXPIRED;
        }
        _cloudAgentHasStartedVm(e) {
          const t = this._perAgentState(e);
          return this._cloudAgents.find(n => n.bcId === e)?.hasStartedVm === !0 || this._loadableSubagents?.get(e)?.hasStartedVm === !0 || t?.loadedAgent?.backgroundComposerData?.hasStartedVm === !0;
        }
        async _startWorkspaceConnectionAfterVmReady(e) {
          const t = this._perAgentState(e);
          if (!t) return;
          const n = t.resolvedWorkspaceReference;
          if (!n) return;
          let i;
          try {
            i = n.object.instantiationService.invokeFunction(l => l.get(Y7e));
          } catch (l) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to resolve workspace connection service", {
              agentId: e,
              error: l instanceof Error ? l : void 0
            });
            return;
          }
          if (i.connectionState.value !== "preparing") {
            this._clearConnectionReadinessRetry(t);
            return;
          }
          const r = this._machineIdentityBcIdForMachineOps(e),
            s = this._getCloudAgentStatus(r);
          if (r !== e && s === void 0 || !cM_(s, this._cloudAgentHasStartedVm(r))) return;
          const o = this._findKnownCloudAgent(r)?.usePrivateWorker;
          if (mT(s) && o !== !0) {
            try {
              await this.cursorServerUrlWarmupService.ensureConnectionToken(r, {
                retryAfterFailure: !0,
                throwOnFailure: !0,
                usePrivateWorker: o
              });
            } catch {
              this._scheduleConnectionReadinessRetry(e);
              return;
            }
            if (i.connectionState.value !== "preparing") {
              this._clearConnectionReadinessRetry(t);
              return;
            }
          }
          const a = o === !0 || rc_(DBn(r)),
            c = DBn(e) ?? (a ? await this.cursorServerUrlWarmupService.resolveMachineKind(e) : void 0);
          if (t.resolvedWorkspaceReference !== n || i.connectionState.value !== "preparing") {
            this._clearConnectionReadinessRetry(t);
            return;
          }
          if (c === "worker-without-cursor-server") {
            this._retryConnectionWhenMachineKindChanges(e);
            return;
          }
          if (a && c === void 0) {
            this._scheduleConnectionReadinessRetry(e);
            return;
          }
          this._clearConnectionReadinessRetry(t), i.startConnection();
        }
        _retryConnectionWhenMachineKindChanges(e) {
          const t = this._perAgentState(e);
          !t || t.connectionReadinessRetry || (t.connectionReadinessRetry = hko(n => {
            n === e && this._startWorkspaceConnectionAfterVmReady(e);
          }));
        }
        _reconnectWorkspaceForNewTurn(e) {
          const t = e.resolvedWorkspaceReference;
          if (!t) return;
          let n;
          try {
            n = t.object.instantiationService.invokeFunction(i => i.get(Y7e));
          } catch {
            return;
          }
          n.connectionState.value === "disconnected" && n.repairConnection({
            skipCheapRetry: !0,
            forceAuthorityRepair: !0
          }).catch(() => {});
        }
        _machineIdentityBcIdForMachineOps(e) {
          const t = this._findKnownCloudAgent(e);
          if (t === void 0) return e;
          const n = JMo(t);
          switch (n.kind) {
            case "owner":
            case "unknown":
              return e;
            case "guest":
              return n.hostAgentId;
          }
        }
        _clearConnectionReadinessRetry(e) {
          e.connectionReadinessRetry?.dispose(), e.connectionReadinessRetry = void 0;
        }
        _scheduleConnectionReadinessRetry(e) {
          const t = this._perAgentState(e);
          if (!t || t.connectionReadinessRetry) return;
          const n = nl(() => {
            const i = this._perAgentState(e);
            i && (i.connectionReadinessRetry = void 0), n.dispose(), this._startWorkspaceConnectionAfterVmReady(e);
          }, iYh);
          t.connectionReadinessRetry = n;
        }
        _beginOptimisticBackgroundComposerStatusTransition(e, t, n) {
          const i = this._ensurePerAgent(e),
            r = {
              kind: t,
              previousStatus: this._getCloudAgentStatus(e),
              targetStatus: n
            };
          return i.optimisticStatusTransition = r, this._setLocalBackgroundComposerStatus(i, n, "optimistic"), t === "submit" ? this._armOptimisticStatusTransitionExpiry(e, r, () => this._expireUnconfirmedSubmitTransition(e, r), hUn) : t === "abort" && this._armOptimisticStatusTransitionExpiry(e, r, () => this._expireUnconfirmedAbortTransition(e, r), P3o), r;
        }
        _expireUnconfirmedAbortTransition(e, t) {
          const n = this._perAgentState(e);
          n === void 0 || n.optimisticStatusTransition !== t || (delete n.optimisticStatusTransition, n.optimisticStatusTransitionExpiry?.dispose(), n.optimisticStatusTransitionExpiry = void 0, this._projectKnownCloudSubagentLifecycle?.(e), this.refresh().catch(i => {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Refresh after unconfirmed abort expiry failed", {
              bcId: e,
              error: i instanceof Error ? i : void 0
            });
          }));
        }
        _expireUnconfirmedSubmitTransition(e, t) {
          const n = this._composerHandleForAgent(e);
          n !== void 0 && n.data.status === "generating" && n.setData("status", "completed"), this._rollbackOptimisticBackgroundComposerStatusTransition(e, t);
        }
        _maybeBeginOptimisticSubmitStatusTransition(e) {
          if (!mT(this._getCloudAgentStatus(e))) return this._beginOptimisticBackgroundComposerStatusTransition(e, "submit", yo.RUNNING);
        }
        _beginOptimisticParkedFollowupTurn(e, t) {
          const n = this._perAgentState(e),
            i = n?.loadedAgent,
            r = i?.backgroundComposerData?.workflowStatus,
            s = n?.optimisticParkedFollowupWorkflowStatus,
            o = () => {
              const a = this._perAgentState(e);
              if (!(a === void 0 || a.optimisticParkedFollowupWorkflowStatus !== (s ?? r))) {
                for (const c of a.pendingClientFollowupBubbleIds ?? []) if (c !== t) return;
                delete a.optimisticParkedFollowupWorkflowStatus, a.loadedAgent?.setBackgroundComposerData?.("workflowStatus", s ?? r);
              }
            };
          if (s !== void 0) return o;
          if (!(n === void 0 || i?.setBackgroundComposerData === void 0 || r !== _d.WAITING_FOR_BACKGROUND_WORK)) return n.optimisticParkedFollowupWorkflowStatus = r, i.setBackgroundComposerData("workflowStatus", void 0), o;
        }
        _shouldApplyAuthoritativeWorkflowStatus(e, t) {
          const n = this._perAgentState(e),
            i = n?.optimisticParkedFollowupWorkflowStatus;
          return n === void 0 || i === void 0 ? !0 : t === i ? !1 : (delete n.optimisticParkedFollowupWorkflowStatus, !0);
        }
        _rootTurnOwnsStatus(e, t) {
          const n = this._perAgentState(e);
          return n?.optimisticParkedFollowupWorkflowStatus !== void 0 || (n?.pendingClientFollowupBubbleIds?.size ?? 0) > 0 || n?.optimisticStatusTransition?.targetStatus === yo.RUNNING ? !0 : t?.isDisposed === !1 && t.composerDataHandle?.data.status === "generating";
        }
        _isMainBotCloudAgent(e) {
          const t = this._findKnownCloudAgent(e);
          return (t !== void 0 ? t.source : this.getAgentHeader(e)?.cloudSource) === Rc.MAIN_BOT;
        }
        _isParkedMainBotTurnOver(e, t) {
          if (t !== _d.WAITING_FOR_BACKGROUND_WORK || !this._isMainBotCloudAgent(e)) return !1;
          const n = this._perAgentState(e);
          return n?.optimisticParkedFollowupWorkflowStatus === void 0 && (n?.pendingClientFollowupBubbleIds?.size ?? 0) === 0 && n?.optimisticStatusTransition?.targetStatus !== yo.RUNNING;
        }
        _settleParkedMainBotComposer(e, t, n) {
          return t?.data.status !== "generating" || !this._isParkedMainBotTurnOver(e, n) ? !1 : (Sye(t, !1), t.setData("status", "completed"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0), !0);
        }
        _updateLoadedAgentLifecycleFromListStream(e, t, n) {
          const {
              workflowStatus: i,
              rowUpdatedAtMs: r,
              isArchived: s,
              ...o
            } = n,
            a = t.isDisposed ? void 0 : t.composerDataHandle,
            c = a?.data.status === "generating",
            l = t.backgroundComposerData,
            u = l?.workflowStatus,
            h = u === _d.WAITING_FOR_BACKGROUND_WORK,
            p = u === _d.ERROR || l?.status === yo.ERROR || l?.isKilled === !0,
            g = i === _d.ERROR || o.status === yo.ERROR || o.isKilled === !0,
            f = this._rootTurnOwnsStatus?.(e, t) === !0,
            v = i === _d.WAITING_FOR_BACKGROUND_WORK && u !== _d.RUNNING && !p && !f,
            b = h && i !== void 0 && !f,
            y = h && f && !g,
            w = !y && (t.connected?.value !== !0 || v || b) && i !== void 0 && (this._shouldApplyAuthoritativeWorkflowStatus?.(e, i) ?? !0),
            {
              status: E,
              ...x
            } = o;
          t.updateBackgroundComposerLifecycle({
            ...(y ? x : o),
            ...(w ? {
              workflowStatus: i
            } : {})
          });
          const A = i === _d.WAITING_FOR_BACKGROUND_WORK && this._settleParkedMainBotComposer?.(e, a, t.backgroundComposerData?.workflowStatus) === !0;
          c && a?.data.status !== "generating" && this._perAgentState(e)?.interactionConsumer?.rehydrateVisibleFromCheckpoint(), this._onComposerLeftGenerating(e, a, c, {
            workflowStatus: A ? _d.WAITING_FOR_BACKGROUND_WORK : i,
            isArchived: s === !0
          }), this._wakeTerminalParkIfRowResumed?.(e, {
            status: o.status,
            workflowStatus: i,
            isKilled: o.isKilled,
            rowUpdatedAtMs: r,
            isArchived: s
          });
        }
        _wakeTerminalParkIfRowResumed(e, t) {
          const n = this._perAgentState(e),
            i = this._backend?.activeStreams.get(e);
          n === void 0 || n.optimisticStatusTransition !== void 0 || i?.isTerminalParked?.() !== !0 || !e4_(t, i.getLatestOffsetKey(), n.terminalParkWokenAtRowUpdatedAtMs) || (n.terminalParkWokenAtRowUpdatedAtMs = t.rowUpdatedAtMs, this._recoverLoadedAgentStreamIfNeeded(e, "row_resumed"));
        }
        _beginOptimisticAbortStatusTransition(e) {
          return this._beginOptimisticBackgroundComposerStatusTransition(e, "abort", yo.FINISHED);
        }
        _rollbackOptimisticBackgroundComposerStatusTransition(e, t) {
          const n = this._perAgentState(e),
            i = n?.optimisticStatusTransition;
          n === void 0 || t === void 0 || i !== t || (delete n.optimisticStatusTransition, n.optimisticStatusTransitionExpiry?.dispose(), n.optimisticStatusTransitionExpiry = void 0, this._setLocalBackgroundComposerStatus(n, i.previousStatus, "rollback"), this._reapplyCloudAgentStreamErrorFromStream(e));
        }
        _expireHostAdvisedDispatchOptimisticTransition(e, t) {
          const n = this._perAgentState(e)?.optimisticStatusTransition;
          n !== t || n.kind !== "submit" || (this._rollbackOptimisticBackgroundComposerStatusTransition(e, t), this._projectKnownCloudSubagentLifecycle(e));
        }
        _reapplyCloudAgentStreamErrorFromStream(e) {
          const t = this._perAgentState(e)?.loadedAgent?.composerDataHandle,
            n = this._backend.activeStreams.get(e);
          !t || !n || this._applyCloudAgentStreamErrorToHandle(e, t, n.streamError.value);
        }
        _resolveAuthoritativeBackgroundComposerStatus(e, t, n = this._getCloudAgentStatus(e), i = "list") {
          const r = this._perAgentState(e),
            s = r?.optimisticStatusTransition;
          return s ? t === s.targetStatus ? s.kind === "submit" && s.previousStatus === s.targetStatus && i !== "stream" ? {
            status: t,
            deferred: !1
          } : (delete r.optimisticStatusTransition, r.optimisticStatusTransitionExpiry?.dispose(), r.optimisticStatusTransitionExpiry = void 0, {
            status: t,
            deferred: !1
          }) : s.kind === "submit" && (t === yo.ERROR || t === yo.EXPIRED) && t !== s.previousStatus ? (delete r.optimisticStatusTransition, r.optimisticStatusTransitionExpiry?.dispose(), r.optimisticStatusTransitionExpiry = void 0, this._reapplyCloudAgentStreamErrorFromStream(e), {
            status: t,
            deferred: !1
          }) : {
            status: n ?? s.targetStatus,
            deferred: !0
          } : {
            status: t,
            deferred: !1
          };
        }
        _resolveAuthoritativeCloudAgent(e, t) {
          const {
            status: n
          } = this._resolveAuthoritativeBackgroundComposerStatus(e.bcId, e.status, t);
          return n === e.status ? e : {
            ...e,
            status: n
          };
        }
        _resolveAuthoritativeCloudAgentName(e) {
          const t = this._perAgentState(e.bcId),
            n = t?.optimisticRenameTransition;
          return n ? e.name === n.targetName ? (delete t?.optimisticRenameTransition, e) : {
            ...e,
            name: n.targetName
          } : e;
        }
        _clearStaleOptimisticCloudAgentRenameTransitions(e) {
          for (const [t, n] of this._agentRecords.entries()) e.has(t) || delete n.optimisticRenameTransition;
        }
        _removeOptimisticCloudAgentRenameTransition(e, t) {
          if (!e) return {
            nextTransition: void 0,
            removedTransition: void 0
          };
          if (e.requestSequence === t) return {
            nextTransition: e.priorTransition,
            removedTransition: e
          };
          const {
            nextTransition: n,
            removedTransition: i
          } = this._removeOptimisticCloudAgentRenameTransition(e.priorTransition, t);
          if (!i) return {
            nextTransition: e,
            removedTransition: void 0
          };
          const r = e.previousName === i.targetName ? i.previousName : e.previousName;
          return n === e.priorTransition && r === e.previousName ? {
            nextTransition: e,
            removedTransition: i
          } : {
            nextTransition: {
              ...e,
              previousName: r,
              priorTransition: n
            },
            removedTransition: i
          };
        }
        _buildAbortCallbacks(e, t) {
          let n, i, r, s;
          return {
            onAbortStarted: () => {
              const o = this._perAgentState(e);
              r = o?.optimisticStatusTransition?.kind === "submit" ? o.optimisticStatusTransition : void 0;
              const a = o?.pendingResubmit;
              o !== void 0 && a !== void 0 && a.submitBlockReleased !== !0 && (n = a, i = {
                ...a,
                submitBlockReleased: !0
              }, o.pendingResubmit = i);
              const c = this._getCloudAgentStatus(e) === yo.CREATING,
                l = o?.pendingCreationQueueState?.isCreating === !0;
              s = this._beginOptimisticAbortStatusTransition(e), t && (c || l) && t.abort();
            },
            onAbortFailed: () => {
              const o = this._perAgentState(e),
                a = o?.pendingResubmit;
              o !== void 0 && n !== void 0 && a === i && (o.pendingResubmit = n), n = void 0, i = void 0, this._rollbackOptimisticBackgroundComposerStatusTransition(e, s), s = void 0;
              const c = this._perAgentState(e);
              c && c.optimisticStatusTransition === void 0 && r !== void 0 && (c.optimisticStatusTransition = r), c?.pendingClientFollowupBubbleIds?.size && c.loadedAgent?.composerDataHandle.data.status !== "generating" && (Sye(c.loadedAgent?.composerDataHandle, !1), c.loadedAgent?.composerDataHandle.setData("status", "generating")), r = void 0;
            }
          };
        }
        _applyKnownCloudAgentPatch(e, t, n) {
          let i = !1;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId !== e ? s : (i = !0, {
            ...s,
            ...t
          }));
          const r = this._loadableSubagents?.has(e) === !0;
          if (r) this._patchLoadableSubagent(e, t, n);else if (i) {
            const s = this._getMutableAgentHeader(e),
              o = this._cloudAgents.find(a => a.bcId === e);
            if (s !== void 0 && o !== void 0) {
              const a = this._agentHeaders?.value;
              this._updateAgentHeader(s, o) && a?.some(c => c.id === e) === !0 && this._agentHeaders.set([...a]);
            }
          }
          return {
            listed: i,
            loadable: r
          };
        }
        _patchLoadableSubagent(e, t, n) {
          const i = this._loadableSubagents?.get(e);
          if (i === void 0) return;
          const r = {
            ...i,
            ...t
          };
          this._loadableSubagents.set(e, r);
          const s = this._getMutableAgentHeader(e);
          if (s !== void 0 && this._updateAgentHeader(s, r), "status" in t && i.status !== r.status && (this._reconcileLoadableSubagentHeaderStream?.(e), n?.deferLifecycleProjection !== !0 && this._projectKnownCloudSubagentLifecycle?.(e)), i.isOwnedByDifferentTeamMember !== r.isOwnedByDifferentTeamMember && this._reconcileLoadableSubagentHeaderStream?.(e), "hasPendingInteraction" in t && i.hasPendingInteraction !== r.hasPendingInteraction) for (const o of this._projectManagerIdsForWorker?.(e) ?? []) this._refreshResolvedHeaderStatus?.(o);
        }
        _reconcileLoadableSubagentHeaderStream(e) {
          if (this._shouldHoldLoadableSubagentHeaderStream(e)) {
            this._ensureLoadableSubagentHeaderStreamConsumer(e);
            return;
          }
          this._releaseLoadableSubagentHeaderStream(e), this._syncLoadableSubagentOutagePoll?.();
        }
        _setLocalCloudAgentName(e, t) {
          let n = !1;
          this._cloudAgents = this._cloudAgents.map(r => r.bcId !== e || r.name === t ? r : (n = !0, {
            ...r,
            name: t
          })), this._patchLoadableSubagent(e, {
            name: t
          });
          const i = this._perAgentState(e)?.loadedAgent?.setBackgroundComposerData;
          i && i("name", t), n && (this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this._projectKnownCloudSubagentLifecycle?.(e);
        }
        _applyStreamedCloudAgentName(e, t) {
          const n = this._perAgentState(e)?.optimisticRenameTransition;
          n !== void 0 && n.targetName !== t || this._setLocalCloudAgentName(e, t);
        }
        async forkCloudAgent(e) {
          const t = this._findKnownCloudAgent(e.agentId),
            n = this._cloudAgentListSnapshots.captureScope(),
            i = await this.aiService.backgroundComposerSyncClient.forkBackgroundComposer(new nho({
              sourceBcId: e.agentId,
              mode: Oqi.CONVERSATION,
              turnCount: e.turnCount !== void 0 && e.turnCount > 0 ? e.turnCount : void 0
            }));
          if (!this._cloudAgentListSnapshots.isCurrentScope(n)) throw new Ml();
          const r = (i.composer?.bcId ?? i.bcId).trim();
          if (r.length === 0) throw new Error("Fork did not return a new agent id");
          if (i.composer !== void 0) {
            const s = this._canonicalizeCloudAgent(i.composer, this._findKnownCloudAgent(r));
            this._upsertDisplayedCloudAgent(BKh(s, t));
          }
          return r;
        }
        async renameCloudAgent(e) {
          const {
              agentId: t,
              newName: n
            } = e,
            i = this._findKnownCloudAgent(t)?.name;
          if (!n) return !1;
          if (n === i) return !0;
          const r = ++this._nextCloudAgentRenameRequestSequence,
            s = this._perAgentState(t)?.optimisticRenameTransition;
          this._ensurePerAgent(t).optimisticRenameTransition = {
            previousName: i,
            targetName: n,
            requestSequence: r,
            priorTransition: s
          }, this._setLocalCloudAgentName(t, n);
          const o = this._perAgentState(t)?.pendingCreationQueueState;
          if (o?.isCreating === !0 && !(await (o.creationSettled ??= new $p()).p)) return !1;
          try {
            return await this.aiService.backgroundComposerSyncClient.renameBackgroundComposer({
              bcId: t,
              newName: n
            }), !0;
          } catch (a) {
            const c = this._perAgentState(t),
              l = c?.optimisticRenameTransition,
              u = l?.requestSequence === r,
              {
                nextTransition: h,
                removedTransition: p
              } = this._removeOptimisticCloudAgentRenameTransition(l, r);
            return c && (h ? c.optimisticRenameTransition = h : delete c.optimisticRenameTransition), u && p && this._setLocalCloudAgentName(t, h?.targetName ?? p.previousName), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to rename cloud agent", a instanceof Error ? a : void 0, {
              agentId: t
            }), u && e.onRefused?.(a), !1;
          }
        }
        async _persistCloudProjectAppearance(e, t, n, i) {
          try {
            const s = await this.aiService.backgroundComposerSyncClient.updateProjectAppearance(new wdo({
                bcId: e,
                appearance: new Ijt({
                  icon: t.icon,
                  colorId: t.colorId
                })
              })),
              o = s.projectMetadata?.appearance !== void 0 ? {
                icon: s.projectMetadata.appearance.icon,
                colorId: s.projectMetadata.appearance.colorId
              } : t;
            this._cloudAgents = this._cloudAgents.map(a => a.bcId === e ? {
              ...a,
              projectMetadata: s.projectMetadata,
              projectAppearance: o
            } : a), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          } catch (r) {
            const s = this._cloudAgents.find(o => o.bcId === e);
            i && s !== void 0 && l3o(s.projectAppearance, t) && (this._cloudAgents = this._cloudAgents.map(o => o.bcId === e ? {
              ...o,
              projectAppearance: n
            } : o), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents)), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to update root Project appearance", r instanceof Error ? r : void 0, {
              agentId: e
            });
          }
        }
        updateCloudAgentAppearance(e, t) {
          const n = this._cloudAgents.find(s => s.bcId === e);
          if (n === void 0 || l3o(n.projectAppearance, t)) return;
          const i = n.projectAppearance;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === e ? {
            ...s,
            projectAppearance: t
          } : s), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          const r = n.projectMetadata !== void 0;
          !r && n.isProject !== !0 || this._persistCloudProjectAppearance(e, t, i, r);
        }
        clearCloudAgentAppearance(e) {
          const t = this._cloudAgents.find(n => n.bcId === e);
          t === void 0 || t.projectAppearance === void 0 || t.isProject === !0 || t.projectMetadata !== void 0 || (this._cloudAgents = this._cloudAgents.map(n => n.bcId === e ? {
            ...n,
            projectAppearance: void 0
          } : n), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents));
        }
        async updateCloudAgentExperimentalModelOptOut(e) {
          const {
              agentId: t,
              optOut: n
            } = e,
            i = n ? !0 : void 0,
            r = this._cloudAgents.find(s => s.bcId === t);
          if (r?.useExperimentalModelOptOut === i) return !0;
          this._cloudAgents = this._cloudAgents.map(s => s.bcId === t ? {
            ...s,
            useExperimentalModelOptOut: i
          } : s), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents);
          try {
            return await this.aiService.backgroundComposerSyncClient.updateBackgroundComposerExperimentalModelOptOut(new Odo({
              bcId: t,
              useExperimentalModelOptOut: n
            })), !0;
          } catch (s) {
            return this._cloudAgents = this._cloudAgents.map(o => o.bcId === t ? {
              ...o,
              useExperimentalModelOptOut: r?.useExperimentalModelOptOut
            } : o), this._syncAgentHeaders(), this._saveToCache(this._cloudAgents), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to update experimental model opt-out", s instanceof Error ? s : void 0, {
              agentId: t
            }), !1;
          }
        }