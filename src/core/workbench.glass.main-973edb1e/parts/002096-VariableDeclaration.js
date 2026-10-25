var SIt,
  cjf,
  e0l,
  ujf,
  djf,
  t0l,
  pfs = L({
    "localAgentControllers.js"() {
      "use strict";

      E(), I$(), og(), Yi(), Gl(), Sn(), hb(), fs(), Gs(), Gu(), sh(), wr(), xV(), Vg(), Hl(), g1(), gL(), LJ(), bd(), _2n(), j1(), Ss(), jm(), qf(), IM(), BT(), Eie(), Rps(), $Et(), $B(), Ve(), Ug(), Ja(), zd(), SIt = {
        kind: "ineligible"
      }, cjf = 3e4, e0l = "branch-mismatch", ujf = class {
        constructor(t, e) {
          this._runtime = t, this._branchMismatchRequest = e;
        }
        getQueueItems() {
          return this._runtime.isDisposed ? [] : this._runtime.composerDataHandle.data.queueItems ?? [];
        }
        async removeFromQueue(t) {
          const e = this._requireLoadedAgent();
          this._branchMismatchRequest.value?.dismiss(), this._getQueuingCapabilityForLoadedAgent(e)?.removeFromQueue(t, {
            isUserDiscard: !0
          });
        }
        async updateQueueItem(t, e) {
          const n = this._requireLoadedAgent(),
            i = n.workspaceFactory.workspace.value,
            r = e.images.length === 0 ? [] : i ? await i.instantiationService.invokeFunction(async o => {
              const a = {
                fileService: o.get(Vr),
                environmentService: o.get(oy),
                workspaceContextService: o.get(kr),
                pathService: o.get(yd),
                hostService: o.get(Ec)
              };
              return aPi(e.images, a);
            }) : void 0,
            s = (n.composerDataHandle.data.queueItems ?? []).find(o => o.id === t);
          s && this._getQueuingCapabilityForLoadedAgent(n)?.updateQueueItem(t, {
            query: e.text,
            richText: e.richText,
            contextOverride: {
              ...SS(e.context ?? s.contextOverride ?? Ly()),
              selectedImages: r ?? e.context?.selectedImages ?? s.contextOverride?.selectedImages ?? []
            }
          });
        }
        async setQueueItemEditing(t, e) {
          const n = this._requireLoadedAgent(),
            i = !e && n.composerDataHandle.data.editingQueueItemId === t;
          (e || i) && n.composerDataHandle.setData("editingQueueItemId", e ? t : void 0), i && this._getQueuingCapabilityForLoadedAgent(n)?.tryDispatchNextQueueItem();
        }
        async submitQueueItemNow(t) {
          const e = this._requireLoadedAgent(),
            n = this._getQueuingCapabilityForLoadedAgent(e);
          if (!n) return;
          const r = n.getQueueItemsReactive().find(s => s.id === t);
          if (r) try {
            await n.submitQueueItem(r);
          } finally {
            this._branchMismatchRequest.set(null);
          }
        }
        isQueueSteeringAvailable() {
          const t = this._runtime;
          return t.isDisposed ? !1 : this._getQueuingCapabilityForLoadedAgent(t)?.isSteeringAvailable() ?? !1;
        }
        async promoteQueueItemToSteer(t) {
          const e = this._requireLoadedAgent(),
            n = this._getQueuingCapabilityForLoadedAgent(e);
          return n ? n.promoteQueueItemToSteer(t) : !1;
        }
        reorderQueue(t, e, n) {
          const i = this._requireLoadedAgent();
          this._getQueuingCapabilityForLoadedAgent(i)?.reorderQueueById(t, e, n);
        }
        _requireLoadedAgent() {
          const t = this._runtime;
          if (t.isDisposed) throw new Error(`Agent not loaded: ${t.agentId}`);
          return t;
        }
        _getQueuingCapabilityForLoadedAgent(t) {
          return t?.composerDataHandle.data.capabilities?.find(vf0);
        }
      }, djf = class {
        constructor(t, e) {
          this._runtime = t, this._branchMismatchRequest = e, this._branchAncestryCache = new aa(null), this._branchTrackingDisposable = new ei(), this._recomputeGeneration = 0;
        }
        get branchMismatchRequest() {
          return this._branchMismatchRequest;
        }
        get branchAncestryCache() {
          return this._branchAncestryCache;
        }
        initBranchAncestryTracking(t, e, n) {
          this._branchTrackingDisposable.clear();
          const i = async () => {
            const l = ++this._recomputeGeneration,
              c = n1(e.value),
              u = n1(t.getCachedCurrentBranch({
                cwd: n
              }));
            if (!c || !u) {
              this._branchAncestryCache.set(null);
              return;
            }
            c !== u && this._branchAncestryCache.set(null);
            const d = await ljf(t, n, c, u);
            l === this._recomputeGeneration && this._branchAncestryCache.set(d);
          };
          i(), t.getOrFetchCurrentBranch({
            cwd: n
          }).then(() => i()).catch(() => {});
          const r = t.onDidChangeCachedBranch(l => {
              l.cwd === n && i();
            }),
            s = t.onDidRunGitStatus(l => {
              l === n && i();
            }),
            o = e.onChange(() => i()),
            a = {
              dispose: () => {
                r.dispose(), s.dispose(), o.dispose();
              }
            };
          return this._branchTrackingDisposable.value = a, a;
        }
        dismissBranchMismatch() {
          this._branchMismatchRequest.value?.dismiss();
        }
        async runBranchMismatchGate(t) {
          return this._runBranchMismatchGate(t);
        }
        async runBranchMismatchGateForRepo(t, e) {
          return this._runBranchMismatchGate(e, t);
        }
        async _runBranchMismatchGate(t, e) {
          const n = this._requireLoadedAgent(),
            i = await cPi(n.workspaceFactory);
          if (!i) return {
            success: !1,
            status: "cancelled"
          };
          const r = {
              allowAncestorShortCircuit: t?.allowAncestorShortCircuit ?? !0,
              respectDontAskAgain: t?.respectDontAskAgain ?? !0,
              onDismiss: t?.onDismiss ?? "cancel",
              moveToCloud: t?.moveToCloud ?? SIt,
              copy: t?.copy
            },
            s = await Jkl(n, this._branchMismatchRequest, i, this._branchAncestryCache, r, e);
          return this._finishBranchMismatchGateAfterDecision(n, i, s, r, e);
        }
        async _finishBranchMismatchGateAfterDecision(t, e, n, i, r) {
          switch (n.kind) {
            case "no-mismatch":
              return {
                success: !0,
                status: "no-mismatch"
              };
            case "continue":
            case "dont-ask-again":
              return {
                success: !0,
                status: "continued"
              };
            case "cancel":
              return {
                success: !1,
                status: "cancelled"
              };
            case "move-to-cloud":
              return {
                success: !0,
                status: "move-to-cloud"
              };
            case "checkout":
              break;
          }
          try {
            const s = await uPi({
              loadedAgent: t,
              branchMismatchReactive: this._branchMismatchRequest,
              workspace: e,
              copy: hfs(i.copy, r?.repoPath),
              explicitTarget: r ? {
                repoPath: r.repoPath,
                branchName: r.agentBranch
              } : void 0,
              moveToCloud: i.moveToCloud
            });
            return ajf(s);
          } catch {
            return {
              success: !1,
              status: "checkout-failed"
            };
          }
        }
        async showBranchMismatchTray() {
          if (this._branchMismatchRequest.value !== null) return !1;
          const t = this._requireLoadedAgent(),
            e = t.workspaceFactory.workspace.value;
          if (!e) return !1;
          const n = await Jkl(t, this._branchMismatchRequest, e, this._branchAncestryCache, {
            allowAncestorShortCircuit: !0,
            respectDontAskAgain: !0,
            onDismiss: "cancel",
            moveToCloud: SIt
          });
          if (n.kind === "cancel") return !1;
          if (n.kind === "continue" || n.kind === "dont-ask-again" || n.kind === "no-mismatch" || n.kind === "move-to-cloud") return !0;
          this._branchMismatchRequest.set(null);
          try {
            return await sjf(t, e), !0;
          } catch {
            return !1;
          }
        }
        async directCheckout(t) {
          const e = this._requireLoadedAgent(),
            n = e.workspaceFactory.workspace.value;
          if (!n) return {
            status: "failed"
          };
          try {
            return await uPi({
              loadedAgent: e,
              branchMismatchReactive: this._branchMismatchRequest,
              workspace: n,
              moveToCloud: t?.moveToCloud ?? SIt
            });
          } catch {
            return {
              status: "handledFailure"
            };
          }
        }
        async checkoutBranch({
          repoPath: t,
          branchName: e
        }, n) {
          const i = this._requireLoadedAgent();
          if (this._branchMismatchRequest.value !== null) return {
            status: "busy"
          };
          const r = t.trim(),
            s = n1(e),
            o = await cPi(i.workspaceFactory);
          if (!o || !r || !s) return {
            status: "failed"
          };
          if (this._branchMismatchRequest.value !== null) return {
            status: "busy"
          };
          const a = JUf(o, r);
          if (a === void 0) return {
            status: "failed"
          };
          try {
            const l = await uPi({
              loadedAgent: i,
              branchMismatchReactive: this._branchMismatchRequest,
              workspace: o,
              explicitTarget: {
                repoPath: a,
                branchName: s
              },
              moveToCloud: n?.moveToCloud ?? SIt
            });
            switch (l.status) {
              case "checkedOut":
                break;
              case "movedToCloud":
                return l;
              default:
                return l;
            }
          } catch {
            return {
              status: "handledFailure"
            };
          }
          return ojf(i, o, a, s), {
            status: "checkedOut"
          };
        }
        async createAndCheckoutBranch({
          repoPath: t,
          branchName: e
        }) {
          const n = this._requireLoadedAgent();
          if (this._branchMismatchRequest.value !== null) return {
            status: "busy"
          };
          const i = t.trim(),
            r = n1(e);
          if (!i) return {
            status: "notRepository"
          };
          if (!r) return {
            status: "invalidName"
          };
          const s = await cPi(n.workspaceFactory);
          if (!s) return {
            status: "failed"
          };
          if (this._branchMismatchRequest.value !== null) return {
            status: "busy"
          };
          const o = JUf(s, i);
          if (o === void 0) return {
            status: "notRepository"
          };
          const a = s.instantiationService.invokeFunction(c => c.get(ob));
          let l;
          try {
            l = await a.createAndCheckoutBranch({
              cwd: o,
              branchName: r
            });
          } catch {
            return {
              status: "failed"
            };
          }
          return l.status !== "created" || (ojf(n, s, o, r), await bf0(n, s, o)), l;
        }
        abortChat(t = "user") {
          const e = this._requireLoadedAgent();
          this._branchMismatchRequest.value?.dismiss();
          const n = e.workspaceFactory.workspace.value;
          if (!n) throw new Error(`Agent ${e.agentId} has no workbench`);
          const i = e.composerDataHandle,
            {
              composerDataService: r,
              chatService: s,
              composerService: o,
              structuredLogService: a
            } = n.instantiationService.invokeFunction(u => ({
              composerDataService: u.get(no),
              chatService: u.get(L0),
              composerService: u.get(ep),
              structuredLogService: u.get(qh)
            })),
            l = r.getComposerData(i);
          if (l?.status === "generating" || !!l?.chatGenerationUUID) {
            const u = l?.conversationActionManager !== void 0;
            t === "remote_control" && s.markRemoteControlAbort(i);
            const d = t === "migration" ? "migration" : t === "remote_control" ? "remote_control_stopped" : "user_stopped_generation";
            if (l?.conversationActionManager?.abort(d), !u) {
              const h = l?.chatGenerationUUID;
              h ? ff0(n, a, i.composerId, h, d).then(p => {
                p || e.isDisposed || i.data.chatGenerationUUID !== h || s.handleAbortChat(i, {
                  abortReason: t
                });
              }) : s.handleAbortChat(i, {
                abortReason: t
              });
            }
            s.abortChatAndWaitForFinish(i);
          }
          o.cancelChat(e.agentId);
        }
        async checkoutAssociatedBranch() {
          const t = this._requireLoadedAgent();
          await sjf(t);
        }
        async useCurrentBranchForAgent(t) {
          const e = this._requireLoadedAgent();
          await _f0(e, t);
        }
        async submitMessage(t, e) {
          const n = this._requireLoadedAgent(),
            i = n.workspaceFactory.workspace.value;
          if (!i) throw new Error(`Agent ${n.agentId} has no workbench`);
          const r = i.instantiationService.invokeFunction(c => c.get(L0));
          for (;;) {
            const c = r.getPendingPreGenerationSubmission?.(n.agentId);
            if (c === void 0) break;
            await c;
          }
          const s = n.composerDataHandle.data.status === "generating" && e?.messageId === void 0 && e?.forceSubmit !== !0,
            o = e?.checkoutToBranch;
          if (e?.modelConfig) {
            const c = e.modelConfig;
            i.instantiationService.invokeFunction(u => u.get(Om).setModelConfigForComposer(n.composerDataHandle, c));
          }
          if (e?.context) {
            const c = SS(e.context),
              u = e.messageId;
            u ? n.composerDataHandle.setData("conversationMap", u, "context", c) : e._internalPreserveDraft || n.composerDataHandle.setData("context", yMr(c));
          }
          if (e?.messageId) {
            await r.submitChatMaybeAbortCurrent(n.agentId, t, {
              bubbleId: e.messageId,
              richText: e.richText,
              contextOverride: e.context,
              shouldCheckout: e.shouldCheckout,
              checkoutToBranch: o,
              checkpointValidation: e.checkpointValidation,
              ignoreQueuing: e.forceSubmit,
              modifierKeyStatus: e.modifierKeyStatus,
              simulatedMsgReason: e.simulatedMsgReason,
              sentByVoiceCall: e.sentByVoiceCall,
              diffTabGitAction: e.diffTabGitAction,
              simulatedMessageMetadata: e.simulatedMessageMetadata,
              isPlanExecution: e.isPlanExecution,
              submitEventCtx: e.submitEventCtx,
              ...lRi(e),
              onDidSendRequest: e.onDidSendRequest
            });
            return;
          }
          const a = !e?.simulatedMsgReason && !s,
            l = e?.forceBubbleId ?? (a ? crypto.randomUUID() : void 0);
          if (a && l !== void 0 && r.appendQueuedHumanMessage(n.composerDataHandle, t, {
            richText: e?.richText,
            bubbleId: l,
            sentByVoiceCall: e?.sentByVoiceCall,
            ...(e?._internalPreserveDraft && {
              contextOverride: e.context
            })
          }), n.submitReadiness) try {
            await n.submitReadiness;
          } catch {}
          await r.submitChatMaybeAbortCurrent(n.agentId, t, {
            bubbleId: void 0,
            forceBubbleId: l,
            richText: e?.richText,
            contextOverride: e?.context,
            checkoutToBranch: o,
            ignoreQueuing: e?.forceSubmit,
            modifierKeyStatus: e?.modifierKeyStatus,
            preferSteer: e?.preferSteer,
            simulatedMsgReason: e?.simulatedMsgReason,
            sentByVoiceCall: e?.sentByVoiceCall,
            diffTabGitAction: e?.diffTabGitAction,
            simulatedMessageMetadata: e?.simulatedMessageMetadata,
            isPlanExecution: e?.isPlanExecution,
            submitEventCtx: e?.submitEventCtx,
            ...lRi(e),
            onDidSendRequest: e?.onDidSendRequest
          });
        }
        dispose() {
          this._branchTrackingDisposable.dispose();
        }
        _requireLoadedAgent() {
          const t = this._runtime;
          if (t.isDisposed) throw new Error(`Agent not loaded: ${t.agentId}`);
          return t;
        }
      }, t0l = class {
        constructor(t) {
          this.branchMismatchRequest = new aa(null), this.branchAncestryCache = new aa(null), this._branchTrackingDisposable = new ei(), this._recomputeGeneration = 0, this._disposed = !1, this._host = {
            agentId: "private-worker-branch-gate",
            isDisposed: !1,
            composerDataHandle: t.composerDataHandle,
            workspaceFactory: t.workspaceFactory
          };
        }
        dispose() {
          this._disposed || (this._disposed = !0, this.branchMismatchRequest.value?.dismiss(), this._branchTrackingDisposable.dispose());
        }
        initBranchAncestryTracking(t, e, n) {
          this._branchTrackingDisposable.clear();
          const i = async () => {
            const l = ++this._recomputeGeneration,
              c = n1(e.value),
              u = n1(await t.getCurrentBranch({
                cwd: n
              }).catch(() => {}));
            if (!c || !u) {
              this.branchAncestryCache.set(null);
              return;
            }
            c !== u && this.branchAncestryCache.set(null);
            const d = await ljf(t, n, c, u);
            l === this._recomputeGeneration && this.branchAncestryCache.set(d);
          };
          i();
          const r = t.onDidChangeCachedBranch(l => {
              l.cwd === n && i();
            }),
            s = t.onDidRunGitStatus(l => {
              l === n && i();
            }),
            o = e.onChange(() => i()),
            a = {
              dispose: () => {
                r.dispose(), s.dispose(), o.dispose();
              }
            };
          return this._branchTrackingDisposable.value = a, a;
        }
        async runBranchMismatchGate(t) {
          return this._runBranchMismatchGate(t);
        }
        async runBranchMismatchGateForRepo(t, e) {
          return this._runBranchMismatchGate(e, t);
        }
        async directCheckout(t) {
          const e = await cPi(this._host.workspaceFactory);
          if (!e) return {
            status: "failed"
          };
          try {
            return await uPi({
              loadedAgent: this._host,
              branchMismatchReactive: this.branchMismatchRequest,
              workspace: e,
              moveToCloud: t?.moveToCloud ?? SIt
            });
          } catch {
            return {
              status: "handledFailure"
            };
          }
        }
        async confirmInitialSubmitBranches(t) {
          let e = t.moveToCloud ?? SIt;
          for (const n of t.targets) {
            const i = await this.runBranchMismatchGateForRepo(n, {
              allowAncestorShortCircuit: !1,
              respectDontAskAgain: !1,
              onDismiss: "cancel",
              moveToCloud: e,
              copy: t.copy
            });
            if (i.status === "move-to-cloud") return "move-to-cloud";
            if (!i.success) return "cancelled";
            i.status === "checked-out" && (e = Sf0(e));
          }
          return "confirmed";
        }
        async _runBranchMismatchGate(t, e) {
          const n = await cPi(this._host.workspaceFactory);
          if (!n || this._disposed) return {
            success: !1,
            status: "cancelled"
          };
          const i = {
              allowAncestorShortCircuit: t?.allowAncestorShortCircuit ?? !0,
              respectDontAskAgain: t?.respectDontAskAgain ?? !0,
              onDismiss: t?.onDismiss ?? "cancel",
              moveToCloud: t?.moveToCloud ?? SIt,
              copy: t?.copy
            },
            r = await Jkl(this._host, this.branchMismatchRequest, n, this.branchAncestryCache, i, e);
          return this._finishBranchMismatchGateAfterDecision(n, r, i, e);
        }
        async _finishBranchMismatchGateAfterDecision(t, e, n, i) {
          switch (e.kind) {
            case "no-mismatch":
              return {
                success: !0,
                status: "no-mismatch"
              };
            case "continue":
            case "dont-ask-again":
              return {
                success: !0,
                status: "continued"
              };
            case "cancel":
              return {
                success: !1,
                status: "cancelled"
              };
            case "move-to-cloud":
              return {
                success: !0,
                status: "move-to-cloud"
              };
            case "checkout":
              break;
          }
          try {
            const r = await uPi({
              loadedAgent: this._host,
              branchMismatchReactive: this.branchMismatchRequest,
              workspace: t,
              copy: hfs(n.copy, i?.repoPath),
              explicitTarget: i ? {
                repoPath: i.repoPath,
                branchName: i.agentBranch
              } : void 0,
              moveToCloud: n.moveToCloud
            });
            return ajf(r);
          } catch {
            return {
              success: !1,
              status: "checkout-failed"
            };
          }
        }
      };
    }
  }),
  hjf,
  pjf,
  mjf,
  kf0 = L({
    "loadedAgentMap.js"() {
      "use strict";

      E(), bi(), hjf = 1e4, pjf = 1e4, mjf = class {
        constructor(t, e, n, i = Date.now) {
          this.records = t, this.ensurePerAgent = e, this.maxLoadedAgents = n, this.now = i, this.unadoptedRegistrations = new Map(), this.lastReleasedAtMsByGeneration = new WeakMap();
        }
        register(t, e) {
          const n = this.ensurePerAgent(t),
            i = n.loadedAgent;
          if (n.loadedAgentIdleListener?.dispose(), n.loadedAgentIdleListener = e.onDidBecomeIdle(() => {
            this.lastReleasedAtMsByGeneration.set(e, this.now()), this.evictIdleLoadedAgentsIfNeeded();
          }), n.loadedAgent = e, this.unadoptedRegistrations.set(t, {
            loadedAgent: e,
            registeredAtMs: this.now()
          }), i !== void 0 && i !== e && !i.isDisposed) try {
            i.forceDisposeAsSupersededBy(e);
          } catch (r) {
            Sr(r);
          }
          this.evictIdleLoadedAgentsIfNeeded();
        }
        markAdopted(t) {
          this.unadoptedRegistrations.delete(t);
        }
        pruneUnadoptedRegistrations() {
          const t = this.now();
          for (const [e, n] of this.unadoptedRegistrations) (!(!n.loadedAgent.isDisposed && this.records.get(e)?.loadedAgent === n.loadedAgent) || t - n.registeredAtMs >= hjf) && this.unadoptedRegistrations.delete(e);
        }
        evictIdleLoadedAgentsIfNeeded() {
          this.pruneUnadoptedRegistrations();
          let t = 0;
          for (const e of this.records.values()) e.loadedAgent && !e.loadedAgent.isDisposed && t++;
          for (; t > this.maxLoadedAgents;) {
            const e = this.findIdleLoadedCloudAgentWithOldestLru();
            if (!e) return;
            e.forceDispose("lru_evicted"), t--;
          }
        }
        findIdleLoadedCloudAgentWithOldestLru() {
          const t = this.now();
          let e,
            n = 1 / 0;
          for (const i of this.records.values()) {
            const r = i.loadedAgent;
            if (!r || r.isDisposed || r.hasActiveReferences || this.unadoptedRegistrations.get(r.agentId)?.loadedAgent === r) continue;
            const s = this.lastReleasedAtMsByGeneration.get(r);
            if (s !== void 0 && t - s < pjf) continue;
            const o = r.header.lastUpdatedAt.value;
            o < n && (n = o, e = r);
          }
          return e;
        }
      };
    }
  });
function fjf(t) {
  const e = t.getDynamicConfigParam(gjf, "max_loaded_agents", {
    disableExposureLog: !0
  });
  return typeof e != "number" || !Number.isFinite(e) ? vjf : Math.min(bjf, Math.max(_jf, Math.round(e)));
}
var gjf,
  vjf,
  _jf,
  bjf,
  yjf = L({
    "loadedAgentLruCap.js"() {
      "use strict";

      E(), gjf = "glass_loaded_agent_lru_cap", vjf = 5, _jf = 2, bjf = 10;
    }
  }),
  Sjf,
  wf0 = L({
    "loadableSubagentHeaderRegistry.js"() {
      "use strict";

      E(), Sjf = class {
        constructor(t) {
          this._onDidChangeIdentity = t, this._heldById = new Map(), this._removalTokenById = new Map(), this._lastRevision = 0;
        }
        get size() {
          return this._heldById.size;
        }
        get(t) {
          return this._heldById.get(t)?.header;
        }
        has(t) {
          return this._heldById.has(t);
        }
        keys() {
          return this._heldById.keys();
        }
        *values() {
          for (const t of this._heldById.values()) yield t.header;
        }
        *[Symbol.iterator]() {
          for (const [t, e] of this._heldById) yield [t, e.header];
        }
        getRevision(t) {
          return this._heldById.get(t)?.revision ?? this._removalTokenById.get(t) ?? 0;
        }
        set(t, e) {
          return this._heldById.get(t)?.header === e ? this : (this._heldById.set(t, {
            header: e,
            revision: this._mint()
          }), this._onDidChangeIdentity(t), this);
        }
        delete(t) {
          return this._heldById.delete(t) ? (this._announceRemoval([t]), !0) : !1;
        }
        clear() {
          const t = [...this._heldById.keys()];
          this._heldById.clear(), this._announceRemoval(t);
        }
        _mint() {
          return ++this._lastRevision;
        }
        _announceRemoval(t) {
          for (const e of t) this._removalTokenById.set(e, this._mint());
          for (const e of t) this._onDidChangeIdentity(e);
          for (const e of t) this._removalTokenById.delete(e);
        }
      };
    }
  });
function kjf(t) {
  if (!t) return !1;
  const e = t.split(/[/\\]/).pop() || t;
  if (n0l.includes(e)) return !0;
  for (const n of n0l) if (n.includes("*")) {
    const i = n.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
    if (new RegExp(`^${i}$`).test(e)) return !0;
  }
  return !1;
}
var n0l,
  wjf = L({
    "generatedFilesConstants.js"() {
      "use strict";

      E(), n0l = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml", "bun.lockb", "composer.lock", "poetry.lock", "Pipfile.lock", "Gemfile.lock", "go.sum", "Cargo.lock", "Podfile.lock", "go.mod.lock", "requirements.txt.lock", ".yarn-integrity", ".pnp.cjs", ".pnp.js", ".DS_Store", "Thumbs.db", "gradle-wrapper.jar", "gradlew", "gradlew.bat", "*.min.js", "*.min.css", "*.bundle.js", "*.bundle.css"];
    }
  });
function Cjf(t, e) {
  return t.map(n => {
    const i = n.from === "/dev/null" || !n.from,
      r = n.to === "/dev/null" || !n.to,
      s = i ? "added" : r ? "deleted" : n.from !== n.to && n.from && n.to ? "renamed" : "modified",
      o = i ? n.to : n.from;
    let a = i ? "" : n.beforeFileContents ?? "",
      l = r ? "" : n.afterFileContents ?? "",
      c;
    if (!a && !l) {
      const d = rEn.buildFromChunks(n.chunks);
      d && (a = i ? "" : d.contents.original, l = r ? "" : d.contents.modified, c = d.diff);
    }
    const u = n.added != null && n.removed != null && (n.added > 0 || n.removed > 0 || i || r) ? {
      additions: n.added,
      deletions: n.removed
    } : n.chunks && n.chunks.length > 0 ? rEn.countStatsFromChunks(n.chunks) : Y7f(c, void 0, a, l, d => e?.onExpensiveDiffSkipped?.(d, {
      path: o
    }));
    return {
      path: o,
      renamedFromPath: s === "renamed" ? n.from : void 0,
      originalContent: a,
      modifiedContent: l,
      precomputedDiff: c,
      additions: u.additions,
      deletions: u.deletions,
      fullPath: r ? n.from : n.to || n.from,
      baseRef: "",
      status: s,
      isGenerated: n.isGenerated ?? kjf(o)
    };
  });
}
var Tjf = L({
  "cloudAgentDiffConversion.js"() {
    "use strict";

    E(), Rt(), wjf(), Q7f();
  }
});
function mfs(t) {
  return t === void 0 ? xjf : t.getDynamicConfig(Ijf, {
    disableExposureLog: !0
  });
}
function i0l(t) {
  return t !== void 0 && t.length > 0 ? t : ffs;
}
function Ejf(t) {
  return (t[t.length - 1] ?? 0) + 1e3;
}
function Cf0(t) {
  if (t.focused) return t.backoffDelayMs;
  const e = t.baseIntervalMs * Ajf;
  return Math.max(t.backoffDelayMs, e);
}
function r0l(t) {
  if (t.consecutiveFailures <= 0) return t.baseIntervalMs;
  const e = Math.min(t.consecutiveFailures, Rjf),
    n = t.baseIntervalMs * Math.pow(t.multiplier, e);
  return Math.min(Math.floor(n), t.maxBackoffMs);
}
function Tf0(t) {
  const e = r0l(t);
  return t.rateLimitFloorMs === void 0 ? e : Math.max(e, t.rateLimitFloorMs);
}
var Ijf,
  ffs,
  xjf,
  Ajf,
  Rjf,
  gfs = L({
    "glassPrOperationsPollingConfig.js"() {
      "use strict";

      E(), Ijf = "glass_pr_operations_polling_config", ffs = [3e3, 6e3, 9e3, 15e3, 2e4, 25e3, 3e4], xjf = {
        prChecksPollIntervalMs: 3e4,
        prChecksPollMaxBackoffMs: 18e4,
        prChecksErrorBackoffMultiplier: 1.5,
        prChecksCacheTtlSeconds: 900,
        scmPrMetadataCacheTtlSeconds: 3600,
        scmPrDetailedStatusCacheTtlSeconds: 60,
        scmPrForBranchCacheTtlWhenPrsSeconds: 60,
        scmPrForBranchCacheTtlWhenEmptySeconds: 10,
        scmPrCodeownersCacheTtlSeconds: 300,
        scmPrCommitsCacheTtlSeconds: 300,
        scmPrTimelineEventsCacheTtlSeconds: 300,
        scmPrDiscussionsCacheTtlSeconds: 300,
        scmPrCheckLogExcerptOkTtlSeconds: 120,
        scmPrCheckLogExcerptNegativeTtlSeconds: 30,
        detailedPrStatusChecksScopedAuthBreakerTtlSeconds: 900,
        scmGitlabEmojiReactionCacheTtlSeconds: 1800,
        localAgentPrHeaderBatchPollIntervalMs: 3e4,
        localAgentPrStatePollIntervalMs: 10 * 6e4,
        localAgentPrBurstBumpOffsetsMs: [...ffs],
        cloudAgentPrStatePollIntervalMs: 6e4,
        cloudAgentPrBurstBumpOffsetsMs: [...ffs],
        cloudAgentPrStatePollMaxBackoffMs: 3e5,
        cloudAgentPrErrorBackoffMultiplier: 1.5
      }, Ajf = 6, Rjf = 10;
    }
  });
function Ef0(t) {
  return !!(t.isMerged || t.isClosed);
}
function If0(t) {
  return t.precomputedDiff !== void 0 ? !0 : t.originalContent.length > 0 || t.modifiedContent.length > 0;
}
function Pjf(t) {
  return t.diffs.length === 0 || t.fileContentsOmitted === !0 ? !1 : t.diffs.every(e => !If0(e) && (e.additions > 0 || e.deletions > 0 || e.status === "added" || e.status === "deleted"));
}