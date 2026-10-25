function qkS(e) {
  const t = Ium(e.rows),
    n = Taa(e.activeTailBubbleIds.map(h => e.getBubbleSnapshot(h))),
    i = YkS(t, n),
    r = Olv(i, e.previousApprovalEntryId),
    s = Blv(i),
    o = r ? [...s, r.row] : s,
    a = ndu(o),
    c = Luv({
      isConversationGenerating: e.isConversationGenerating,
      planningSnapshot: e.planningSnapshot ?? dBs,
      rows: o
    }),
    l = e.showsCloudOptimisticPlanningRow === !0 && c?.priority === "planning" || Nuv({
      status: c,
      isCloudAgent: e.isCloudAgent,
      hasStreamedAgentContent: e.hasStreamedAgentContent,
      hasActiveWorktreeSetup: e.hasActiveWorktreeSetup,
      hasTrailingSubmittedSteer: a
    }) ? void 0 : c,
    u = l === void 0 ? void 0 : kYy({
      rows: o,
      status: l,
      isActivityGroupExpanded: e.isActivityGroupExpanded
    });
  return {
    approval: r,
    tailStatus: l,
    tailStatusHostRowId: u?.kind === "planningInGroup" || u?.kind === "statusInProjectGroup" || u?.kind === "statusInTurnActions" ? u.rowId : void 0
  };
}
function zkS(e, t) {
  return xum(e.approval, t.approval) && tdu(e.tailStatus, t.tailStatus) && e.tailStatusHostRowId === t.tailStatusHostRowId;
}
var KkS = class extends Ee {
  constructor(e, t) {
    super(), this.transcriptSource = e, this.onStateInvalidated = t, this.state = VkS, this.hasStreamedAgentContent = !1, this.approvalContentInvalidated = !1, this.subscription = this._register(new on()), this.subscriptionBubbleIds = [], this.handleBubbleChange = () => {
      const n = this.inputs;
      if (n === void 0) return;
      const i = this.transcriptSource.getHeadersSnapshot(),
        r = {
          ...n,
          headers: i.headers,
          generatingBubbleIds: i.generatingBubbleIds,
          isConversationGenerating: i.isGenerating
        },
        s = this.collectActiveTailBubbleIds(r),
        o = this.derive(r, s);
      this.renewSubscription(s), this.approvalContentInvalidated = o.approval !== void 0, (this.approvalContentInvalidated || !zkS(this.state, o)) && this.onStateInvalidated();
    };
  }
  update(e) {
    this.hasStreamedAgentContent || (this.hasStreamedAgentContent = e.headers.some(a => a.type === kr.AI && (a.grouping?.hasText === !0 || a.grouping?.hasThinking === !0)));
    const t = this.state;
    this.inputs = e;
    const n = this.collectActiveTailBubbleIds(e);
    this.state = this.derive(e, n), this.renewSubscription(n);
    const i = new Set();
    (this.approvalContentInvalidated || !xum(t.approval, this.state.approval)) && i.add(n5i), this.approvalContentInvalidated = !1;
    const r = !tdu(t.tailStatus, this.state.tailStatus);
    r && i.add(o5i);
    const s = t.tailStatusHostRowId,
      o = this.state.tailStatusHostRowId;
    if (s !== o || r) for (const a of [s, o]) a !== void 0 && i.add(a);
    return {
      state: this.state,
      changedRowIds: i
    };
  }
  getState() {
    return this.state;
  }
  derive(e, t) {
    return qkS({
      rows: e.rows,
      activeTailBubbleIds: t,
      getBubbleSnapshot: n => this.transcriptSource.getBubbleSnapshot(n),
      isConversationGenerating: e.isConversationGenerating,
      previousApprovalEntryId: this.state.approval?.row.entry.id,
      isCloudAgent: e.isCloudAgent,
      hasStreamedAgentContent: this.hasStreamedAgentContent,
      hasActiveWorktreeSetup: e.hasActiveWorktreeSetup,
      isActivityGroupExpanded: e.isActivityGroupExpanded,
      planningSnapshot: e.planningSnapshot,
      showsCloudOptimisticPlanningRow: e.showsCloudOptimisticPlanningRow
    });
  }
  collectActiveTailBubbleIds(e) {
    return jkS({
      rows: e.rows,
      activeToolBubbleIds: this.transcriptSource.getActiveToolBubbleIds(),
      generatingBubbleIds: e.generatingBubbleIds
    });
  }
  renewSubscription(e) {
    const t = [...e].sort();
    Aum(this.subscriptionBubbleIds, t) || (this.subscriptionBubbleIds = t, this.subscription.value = t.length === 0 ? void 0 : this.transcriptSource.subscribeBubbles(t, this.handleBubbleChange));
  }
};
function YkS(e, t) {
  return e.map(n => Ukr(n, t));
}
function xum(e, t) {
  return e === t ? !0 : e === void 0 || t === void 0 ? !1 : e.row.entry.id === t.row.entry.id && e.queuedBehind === t.queuedBehind && Aum([...e.row.sourceIds], [...t.row.sourceIds]);
}
function Aum(e, t) {
  return e.length === t.length && e.every((n, i) => n === t[i]);
}