function r4x(t) {
  if (t) return {
    richText: t.richText,
    contextOverride: t.context,
    shouldCheckout: t.shouldCheckout,
    checkoutToBranch: t.checkoutToBranch,
    checkpointValidation: t.checkpointValidation,
    ignoreQueuing: t.forceSubmit,
    modifierKeyStatus: t.modifierKeyStatus,
    simulatedMsgReason: t.simulatedMsgReason,
    diffTabGitAction: t.diffTabGitAction,
    simulatedMessageMetadata: t.simulatedMessageMetadata,
    isPlanExecution: t.isPlanExecution,
    submitEventCtx: t.submitEventCtx,
    forceBubbleId: t.forceBubbleId,
    conversationActionOverride: t.conversationActionOverride,
    ...lRi(t),
    onDidSendRequest: t.onDidSendRequest
  };
}
function Uny(t) {
  let e;
  return Kl(t) ? e = t.uri : Eh(t) && (e = t.configPath), !e || e.scheme !== Mt.vscodeRemote ? !1 : e.authority.startsWith("background-composer+");
}
var s4x = new aa(!0),
  Idu = Object.freeze([]),
  o4x = "agent_migration.git_operation.duration_ms";
function jny(t) {
  if (t !== void 0) return e => {
    t.distribution({
      stat: o4x,
      value: e.durationMs,
      tags: {
        direction: e.direction,
        operation: e.operation,
        outcome: e.outcome
      }
    });
  };
}
var a4x = class {
  constructor(t, e, n) {
    this._inner = t, this._stableId = e, this._callbacks = n, this._ref = new ei(), this._disposed = !1, this._ref.value = this._inner.createRef();
  }
  get isDisposed() {
    return this._disposed;
  }
  get header() {
    const t = this._disposedStandIn;
    return t ? t.header : this._inner.header;
  }
  get stableId() {
    return this._stableId;
  }
  get workspaceIdentifier() {
    return this.header.environment.value;
  }
  get agentEnvironment() {
    const t = this._disposedStandIn;
    return t ? (t.report("agentEnvironment"), Gkl) : this._inner.agentEnvironment;
  }
  get workspaceFactory() {
    const t = this._disposedStandIn;
    return t ? (t.report("workspaceFactory"), t.workspaceFactory) : this._inner.workspaceFactory;
  }
  get pullRequestState() {
    return this._disposed ? Hkl : this._inner.pullRequestState;
  }
  get pullRequestStates() {
    return this._disposed ? Wkl : this._inner.pullRequestStates;
  }
  getPullRequestEntriesForRepoPath(t) {
    const e = this._disposedStandIn;
    return e ? (e.report("getPullRequestEntriesForRepoPath"), rfs) : this._inner.getRepoPullRequestEntries(t);
  }
  unlinkAssociatedBranch(t, e) {
    const n = e.trim();
    if (!t || !n) return;
    const i = this._inner.composerDataHandle.data.trackedGitRepos;
    if (!i) return;
    const r = i.map(s => {
      if (s.repoPath !== t) return s;
      const o = s.branches.filter(a => a.branchName !== n);
      return {
        ...s,
        branches: o
      };
    }).filter(s => s.branches.length > 0);
    this._inner.composerDataHandle.setData("trackedGitRepos", r);
  }
  linkAssociatedBranch(t, e) {
    const n = e.trim(),
      i = t.trim();
    if (!i || !n) return;
    const r = this._inner.composerDataHandle.data.trackedGitRepos,
      s = Hae(i, n, Date.now(), r);
    this._inner.composerDataHandle.setData("trackedGitRepos", s);
  }
  get connected() {
    return s4x;
  }
  get pullRequestActions() {
    return {
      create: (t, e) => {
        if (!t) throw new Error("Cannot create pull request: missing repository path");
        return this._callbacks.createPullRequest(t, e);
      },
      markAsReady: t => this._callbacks.markAsReady(t),
      merge: (t, e, n) => this._callbacks.merge(t, e, n),
      enableAutoMerge: (t, e) => this._callbacks.enableAutoMerge(t, e),
      disableAutoMerge: t => this._callbacks.disableAutoMerge(t)
    };
  }
  get branchActions() {
    if (!this._disposed) return {
      checkoutAssociatedBranch: () => this._inner.messageController.checkoutAssociatedBranch(),
      useCurrentBranchForAgent: t => this._callbacks.useCurrentBranchForAgent(t),
      branchMismatchRequest: this._inner.messageController.branchMismatchRequest,
      branchAncestryCache: this._inner.messageController.branchAncestryCache,
      showBranchMismatchTray: () => this._inner.messageController.showBranchMismatchTray(),
      directCheckout: t => this._inner.messageController.directCheckout(t),
      checkoutBranch: (t, e) => this._inner.messageController.checkoutBranch(t, e),
      createAndCheckoutBranch: t => this._inner.messageController.createAndCheckoutBranch(t),
      initBranchAncestryTracking: (...t) => this._inner.messageController.initBranchAncestryTracking(...t),
      runBranchMismatchGate: (...t) => this._inner.messageController.runBranchMismatchGate(...t)
    };
  }
  get composerDataHandle() {
    const t = this._disposedStandIn;
    return t ? (t.report("composerDataHandle"), t.composerDataHandle) : this._inner.composerDataHandle;
  }
  ensureConversationBodies(t) {
    return this._callbacks.ensureConversationBodies(t);
  }
  async submitMessage(t, e) {
    await this._callbacks.submitMessage(this._inner.agentId, t, e);
  }
  getQueueItems() {
    return this._callbacks.getQueueItems(this._inner.agentId);
  }
  async removeFromQueue(t) {
    await this._callbacks.removeFromQueue(this._inner.agentId, t);
  }
  async updateQueueItem(t, e) {
    await this._callbacks.updateQueueItem(this._inner.agentId, t, e);
  }
  async setQueueItemEditing(t, e) {
    await this._callbacks.setQueueItemEditing({
      agentId: this._inner.agentId,
      queueItemId: t,
      editing: e
    });
  }
  async submitQueueItemNow(t) {
    await this._callbacks.submitQueueItemNow(this._inner.agentId, t);
  }
  isQueueSteeringAvailable() {
    return this._callbacks.isQueueSteeringAvailable?.(this._inner.agentId) ?? !1;
  }
  async promoteQueueItemToSteer(t) {
    return (await this._callbacks.promoteQueueItemToSteer?.(this._inner.agentId, t)) ?? !1;
  }
  reorderQueue(t, e, n) {
    this._callbacks.reorderQueue(this._inner.agentId, t, e, n);
  }
  async getLatestPlan() {
    return this._callbacks.getLatestPlan(this._inner.agentId);
  }
  async getPlanForUri(t) {
    return this._callbacks.getPlanForUri(this._inner.agentId, t);
  }
  onDidPlanChange(t) {
    return this._callbacks.onDidPlanChange(this._inner.agentId, t);
  }
  async getPlanBuildStatus(t) {
    return this._callbacks.getPlanBuildStatus(this._inner.agentId, t);
  }
  async getPlanDerivedStatus(t) {
    return this._callbacks.getPlanDerivedStatus(this._inner.agentId, t);
  }
  onDidPlanContentChange(t, e) {
    return this._callbacks.onDidPlanContentChange(this._inner.agentId, t, e);
  }
  async getPlanContent(t) {
    return this._callbacks.getPlanContent(this._inner.agentId, t);
  }
  async setPlanContent(t, e) {
    return this._callbacks.setPlanContent(this._inner.agentId, t, e);
  }
  async createPlanContentModelReference(t) {
    return this._callbacks.createPlanContentModelReference(this._inner.agentId, t);
  }
  async savePlanContent(t) {
    return this._callbacks.savePlanContent(this._inner.agentId, t);
  }
  async executePlan(t) {
    await this._callbacks.executePlan(this._inner.agentId, t);
  }
  async restoreToCheckpoint(t) {
    const e = this._inner.workspaceFactory.workspace.value;
    if (!e) throw new Error("Cannot restore checkpoint: workspace not available");
    await e.instantiationService.invokeFunction(i => i.get(Slt)).checkoutToCheckpoint(this._inner.composerDataHandle, t);
  }
  savePendingQuestionnaireDraft(t, e) {
    Ovl(this._inner.composerDataHandle, t, e);
  }
  async submitPendingQuestionnaire(t, e) {
    const n = this._inner.workspaceFactory.workspace.value;
    if (!n) return !1;
    const i = n.instantiationService.invokeFunction(s => s.get(L0)),
      r = n.instantiationService.invokeFunction(s => s.get(no));
    return YPf({
      handle: this._inner.composerDataHandle,
      composerChatService: i,
      questionnaire: t,
      draft: e,
      persistDecision: () => r.manuallyPersistComposerOrThrow(this._inner.composerDataHandle.composerId)
    });
  }
  async skipPendingQuestionnaire(t) {
    const e = this._inner.workspaceFactory.workspace.value;
    if (!e) return;
    const n = e.instantiationService.invokeFunction(r => r.get(L0)),
      i = e.instantiationService.invokeFunction(r => r.get(no));
    await XPf({
      handle: this._inner.composerDataHandle,
      composerChatService: n,
      questionnaire: t,
      persistDecision: () => i.manuallyPersistComposerOrThrow(this._inner.composerDataHandle.composerId)
    });
  }
  hasDiff() {
    return this._disposed ? !1 : this._callbacks.hasDiff();
  }
  abortChat(t) {
    this._callbacks.abortChat(t);
  }
  async triggerReconnect() {}
  async resume() {
    const t = this._inner.workspaceFactory.workspace.value;
    if (!t) throw new Error("Cannot resume: workspace not available");
    t.instantiationService.invokeFunction(n => n.get(L0)).resumeChat(this._inner.composerDataHandle);
  }
  async summarize() {
    const t = this._inner.workspaceFactory.workspace.value;
    if (!t) throw new Error("Cannot summarize: workspace not available");
    await t.instantiationService.invokeFunction(n => n.get(L0)).triggerManualSummarization(this._inner.composerDataHandle);
  }
  startPullRequestStateBurst(t, e) {
    this._callbacks.startPullRequestStateBurst(t, e);
  }
  refreshPullRequestStateNow(t, e) {
    this._callbacks.refreshPullRequestStateNow(t, e);
  }
  dispose() {
    if (this._disposed) return;
    this._disposed = !0, this._disposedStandIn = TUf({
      header: this._inner.header,
      composerId: this._inner.agentId,
      agentId: this._inner.agentId,
      stableId: this._stableId
    }), this._ref.dispose();
    const t = EUf(this._stableId);
    this._inner = t, this._callbacks = t;
  }
  [Symbol.dispose]() {
    this.dispose();
  }
};
function uZe(t) {
  if (t?.aborted) throw new Mc();
}
function xdu(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote;
}