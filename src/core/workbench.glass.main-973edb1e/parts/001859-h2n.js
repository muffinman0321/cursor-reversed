function h2n(t) {
  const e = t?.trim();
  if (!(!e || e === "main")) return e;
}
var qEt,
  Hze = L({
    "branchMetadataService.js"() {
      "use strict";

      E(), kt(), Ug(), qEt = gl("branchMetadataService");
    }
  }),
  Jp,
  p2n,
  Ids,
  gv = L({
    "glassActiveAgentService.js"() {
      "use strict";

      E(), kt(), Jp = gl("glassActiveAgentService"), p2n = "cursor/glass.lastRealAgent", Ids = "cursor/glass.skipPersistAdopt";
    }
  }),
  RPf,
  PPf,
  MPf,
  DPf,
  fi0 = L({
    "reasonedAbortController.js"() {
      "use strict";

      E(), bi(), RPf = class extends AbortController {
        constructor(t, e, n = 1, i) {
          super(), this._logKey = t, this._structuredLogger = e, this._samplingRate = n, this._metadata = i, this.signal.addEventListener("abort", () => this._logAbortEvent(), {
            once: !0
          });
        }
        abort(t) {
          this.signal.aborted || (this._reason = t, super.abort(t));
        }
        getReason() {
          return this._reason;
        }
        _logAbortEvent() {
          if (Math.random() >= this._samplingRate) return;
          const t = {
            reason: this._reason || "unknown",
            ...(this._metadata || {})
          };
          this._structuredLogger.info(this._logKey, "abort_controller_aborted", t);
        }
      }, PPf = class {
        constructor(t) {
          this._structuredLogger = t;
        }
        create(t, e, n = 1) {
          const i = typeof n == "number" && n >= 0 && n <= 1 ? n : 1;
          return new RPf(t, this._structuredLogger, i, e);
        }
      }, MPf = AbortController, DPf = class extends MPf {
        abort(t) {
          if (t !== void 0 && $Yy() && Vhd()) {
            const e = new Error().stack ?? "";
            xPo.some(n => e.includes(n)) && console.trace("[AbortController.abort]", t);
          }
          super.abort(t);
        }
      }, globalThis.AbortController = DPf;
    }
  });
function NPf(t, e) {
  return e ? t.slice(e.startIndexInclusive ?? 0, e.endIndexExclusive ?? t.length) : t;
}
function LPf(t, e) {
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n];
    if (i.grouping?.toolCallId === e) return i.bubbleId;
  }
}
function OPf(t, e) {
  const n = [];
  for (const i of t) i.grouping?.toolCallId === e && n.push(i.bubbleId);
  return n;
}
function Evl(t, e, n) {
  return NPf(t, n).filter(i => i.grouping?.toolFormerTool === e).map(i => i.bubbleId);
}
function FPf(t, e, n) {
  return NPf(t, n).filter(i => {
    const r = i.grouping?.toolFormerTool;
    return r !== void 0 && e.has(r);
  }).map(i => i.bubbleId);
}
function gi0(t) {
  let e = t.length - 1;
  for (; e >= 0;) {
    const i = t[e];
    if (i.grouping?.toolFormerTool === void 0 && i.grouping?.isRenderable === !1) {
      e--;
      continue;
    }
    break;
  }
  const n = [];
  for (let i = e; i >= 0; i--) {
    const r = t[i],
      s = r.grouping?.toolFormerTool;
    if (s === void 0) break;
    s === St.TASK_V2 && n.push(r.bubbleId);
  }
  return n.reverse();
}
function vi0(t, e) {
  const n = t.findIndex(i => i.bubbleId === e);
  return n === -1 ? [] : t.slice(n).map(i => i.bubbleId);
}
function BPf(t) {
  return t.map(e => e.bubbleId);
}
var xds,
  Wze = L({
    "conversationHeaderQueries.js"() {
      "use strict";

      E(), ju(), Lu(), xds = new Set([St.MCP, St.CALL_MCP_TOOL, St.LIST_MCP_RESOURCES, St.READ_MCP_RESOURCE]);
    }
  });
function qbe(t) {
  return t.answers.some(e => e.selectedOptionIds.length > 0 || (e.freeformText?.trim().length ?? 0) > 0);
}
function Ivl(t) {
  return t.runAsync ? new BAe({
    title: t.title,
    questions: t.questions,
    runAsync: !1
  }) : t;
}
function _i0(t) {
  const e = t.toLowerCase().trim();
  return e === "other" || e.startsWith("other:") || e.startsWith("other -") || e.startsWith("other (");
}
function Ads(t) {
  return t.filter(e => !_i0(e.label));
}
function UPf(t, e, n) {
  const i = t.includes(e);
  return n ? i ? t.filter(r => r !== e) : [...t, e] : i ? [] : [e];
}
function jPf(t) {
  return t === "Enter";
}
function xvl(t, e) {
  return t.every(n => (e[n.id]?.length ?? 0) > 0);
}
function bi0(t, e) {
  return t.filter(n => (e[n.id]?.length ?? 0) > 0).length;
}
function Avl(t, e, n) {
  if (xvl(t, n)) return {
    type: "submit"
  };
  if (e === void 0) return {
    type: "none"
  };
  const i = Rvl(t, e, n);
  return i >= 0 ? {
    type: "advance",
    nextStepIndex: i
  } : {
    type: "none"
  };
}
function $Pf(t, e) {
  const n = t.findIndex(i => (e[i.id]?.length ?? 0) === 0);
  return n >= 0 ? n : 0;
}
function Rvl(t, e, n) {
  const i = t.findIndex(s => s.id === e);
  let r = t.findIndex((s, o) => o <= i ? !1 : (n[s.id]?.length ?? 0) === 0);
  return r < 0 && (r = t.findIndex((s, o) => o >= i ? !1 : (n[s.id]?.length ?? 0) === 0)), r;
}
var kX,
  m2n = L({
    "questionnaireUtils.js"() {
      "use strict";

      E(), Lu(), kX = "__freeform_other__";
    }
  });
function KKt(t) {
  const e = async i => {
      await t.composerChatService.submitChatMaybeAbortCurrent(t.handle.composerId, "", {
        isResume: !0,
        ignoreQueuing: !0,
        skipClearInput: !0,
        conversationActionOverride: i
      });
    },
    n = () => {
      const i = t.handle.data.conversationActionManager;
      return !!(i && !i.signal.aborted);
    };
  return {
    commit: i => ({
      kind: "local",
      persist: i,
      isLiveInteractionOpen: n,
      enqueueCompletion: async r => {
        const s = t.handle.data.conversationActionManager;
        if (s && !s.signal.aborted) {
          await s.submitConversationAction(r);
          return;
        }
        await e(r);
      }
    }),
    resume: e
  };
}
function Pvl(t, e) {
  if (TRi.get(t)?.has(e)) return;
  let n = f2n.get(t);
  if (n?.has(e)) return;
  n || (n = new Map(), f2n.set(t, n));
  let i;
  const r = {
    released: new Promise(s => {
      i = s;
    }),
    resolveReleased: () => i()
  };
  return n.set(e, r), () => {
    n.get(e) === r && (n.delete(e), r.resolveReleased(), n.size === 0 && f2n.delete(t));
  };
}
function yi0(t, e) {
  return f2n.get(t)?.has(e) ?? !1;
}
async function Si0(t) {
  const {
    capability: e,
    toolCallId: n,
    stopWaiting: i,
    read: r
  } = t;
  for (;;) {
    if (TRi.get(e)?.has(n)) return;
    const s = Pvl(e, n);
    if (s) try {
      return r();
    } finally {
      s();
    }
    const o = f2n.get(e).get(n);
    if (!(await Promise.race([o.released.then(() => !0), i.then(() => !1)]))) return;
  }
}
function zEt(t) {
  return t?.additionalData && "status" in t.additionalData ? t.additionalData.status : void 0;
}
function Mvl(t) {
  const e = zEt(t);
  return e === "submitted" || e === "cancelled" || e === "skipped";
}
function ki0(t, e) {
  const n = t.getBubbleIdsByToolCallId(e);
  for (let i = n.length - 1; i >= 0; i--) if (Mvl(t.getBubbleData(n[i]))) return n[i];
  return n.at(-1);
}
function kRi(t, e, n) {
  const i = t.getPendingDecisionBubbleIdForToolCall(e) ?? ki0(t, e),
    r = i ?? n;
  if (r === void 0) return;
  const s = t.getBubbleData(r);
  if (s?.tool === St.ASK_QUESTION) return i !== void 0 || s.toolCallId === e ? {
    bubbleId: r,
    toolCallId: e,
    bubbleData: s
  } : void 0;
}
function VEt(t, e, n) {
  return kRi(t, n, e)?.bubbleId === e;
}
function Rds(t, e) {
  const n = t.questions ?? [];
  if (n.every(i => (e.selections[i.id]?.length ?? 0) > 0)) return new Vde({
    answers: n.map(i => {
      const r = e.selections[i.id] ?? [],
        o = r.includes(kX) ? (e.freeformTexts[i.id]?.trim() ?? "") || "Other" : "";
      return new jCr({
        questionId: i.id,
        selectedOptionIds: r.filter(a => a !== kX),
        freeformText: o
      });
    })
  });
}
function wi0(t) {
  if (t.bubble?.tool !== St.ASK_QUESTION) return;
  const e = t.bubble.result;
  if (e && qbe(e)) return e;
  const n = t.bubble.additionalData,
    i = Rds(t.params, {
      selections: n?.currentSelections ?? {},
      freeformTexts: n?.freeformTexts ?? {},
      freeformRichTexts: n?.freeformRichTexts ?? {}
    });
  if (i && qbe(i)) return i;
}
function Dvl(t) {
  return new kve({
    result: {
      case: "success",
      value: new wsi({
        answers: t.answers.map(e => ({
          questionId: e.questionId,
          selectedOptionIds: e.selectedOptionIds,
          freeformText: e.freeformText
        }))
      })
    }
  });
}
function wRi(t) {
  return new kve({
    result: {
      case: "rejected",
      value: new Csi({
        reason: t
      })
    }
  });
}
function Ci0(t) {
  return new Hgn({
    title: t.title ?? "",
    questions: t.questions.map(e => ({
      id: e.id,
      prompt: e.prompt,
      allowMultiple: e.allowMultiple ?? !1,
      options: e.options.map(n => ({
        id: n.id,
        label: n.label
      }))
    })),
    runAsync: !1
  });
}
function HPf(t, e, n) {
  return new FI({
    action: {
      case: "asyncAskQuestionCompletionAction",
      value: new H$o({
        originalToolCallId: t,
        originalArgs: Ci0(e),
        result: n
      })
    }
  });
}
function Nvl(t, e, n) {
  return HPf(t, e, Dvl(n));
}
function WPf(t, e, n) {
  return HPf(t, e, wRi(n));
}
function GPf(t) {
  const e = Pvl(t.capability, t.toolCallId);
  if (!e) return !1;
  try {
    if (!VEt(t.capability, t.bubbleId, t.toolCallId)) return !1;
    const n = zEt(t.capability.getBubbleData(t.bubbleId));
    return n !== void 0 && n !== "pending" && n !== "loading" ? !1 : (t.capability.setBubbleDataOrThrow(t.bubbleId, {
      additionalData: {
        status: "pending",
        currentSelections: t.draft.selections,
        freeformTexts: t.draft.freeformTexts,
        freeformRichTexts: t.draft.freeformRichTexts
      }
    }), !0);
  } catch {
    return !1;
  } finally {
    e();
  }
}
function Ti0(t, e) {
  const n = t.getBubbleData(e);
  return n?.tool !== St.ASK_QUESTION ? {
    status: n?.status
  } : {
    additionalData: n.additionalData,
    result: n.result,
    status: n.status
  };
}
function Ei0(t, e, n) {
  t.setBubbleDataOrThrow(e, {
    additionalData: n.additionalData,
    result: n.result,
    status: n.status
  }, {
    mergeAdditionalData: !1
  });
}
function Ii0(t, e) {
  let n = TRi.get(t);
  n || (n = new Set(), TRi.set(t, n)), n.add(e);
}
function Pds(t, e) {
  const n = t.getBubbleData(e);
  n?.tool === St.ASK_QUESTION && n.additionalData?.completionDelivered !== !0 && t.setBubbleDataOrThrow(e, {
    additionalData: {
      ...n.additionalData,
      completionDelivered: !0
    }
  });
}
function xi0(t) {
  return t.additionalData?.completionDelivered === !0 || !!t.additionalData?.answerBubbleId;
}
function Ai0(t, e, n) {
  if (!VEt(t, e, n)) return !1;
  const i = t.getBubbleData(e),
    r = zEt(i);
  return i?.tool === St.ASK_QUESTION && i.additionalData?.resultProvenance === void 0 && (r === "submitted" || r === "cancelled" || r === "error" || r === "skipped");
}
async function CRi(t) {
  const {
      capability: e,
      bubbleId: n,
      toolCallId: i,
      decision: r,
      commit: s
    } = t,
    o = r.kind === "answer" ? Rds(r.params, r.draft) : void 0;
  if (r.kind === "answer" && !o) return {
    kind: "invalid"
  };
  const a = Pvl(e, i);
  if (!a) return {
    kind: "busy"
  };
  const l = Ti0(e, n);
  try {
    if (!VEt(e, n, i)) return {
      kind: "stale"
    };
    const u = zEt(e.getBubbleData(n));
    if (u === "submitted" || u === "cancelled") return {
      kind: "stale"
    };
    const d = s.kind === "cloud" ? {
      resultProvenance: "unconfirmed-cloud-submission"
    } : {};
    if (r.kind === "answer" && o ? e.setBubbleDataOrThrow(n, {
      status: "completed",
      result: o,
      additionalData: {
        status: "submitted",
        currentSelections: r.draft.selections,
        freeformTexts: r.draft.freeformTexts,
        freeformRichTexts: r.draft.freeformRichTexts,
        skipReason: void 0,
        ...d
      }
    }) : e.setBubbleDataOrThrow(n, {
      status: "cancelled",
      additionalData: {
        status: "cancelled",
        skipReason: "user",
        ...d
      }
    }), s.kind === "local" ? await s.persist() : await s.enqueueResolution(o ? Dvl(o) : wRi("User cancelled questionnaire")), !VEt(e, n, i)) return {
      kind: "stale"
    };
  } catch (u) {
    if (s.kind === "cloud" && Ai0(e, n, i)) return {
      kind: "settled"
    };
    if (VEt(e, n, i)) try {
      Ei0(e, n, l);
    } catch {
      Ii0(e, i);
    }
    throw u;
  } finally {
    a();
  }
  if (s.kind === "cloud") return {
    kind: "settled"
  };
  if (e.getPendingDecisionBubbleIdForToolCall(i) !== void 0) return r.kind === "answer" ? e.acceptToolCall(i) : e.rejectToolCall(i, {
    skipReason: "user"
  }), {
    kind: "settled"
  };
  if (s.isLiveInteractionOpen?.()) return {
    kind: "settled"
  };
  const c = o ? Nvl(i, r.params, o) : WPf(i, r.params, "User cancelled questionnaire");
  try {
    await s.enqueueCompletion(c), Pds(e, n);
  } catch {
    return {
      kind: "settled"
    };
  }
  return {
    kind: "settled"
  };
}
function Lvl(t) {
  const e = new Set();
  let n = t.headers.length - 1;
  for (; n >= 0 && t.headers[n]?.type !== qr.HUMAN;) n -= 1;
  for (let i = n + 1; i < t.headers.length; i++) {
    const r = t.headers[i];
    if (!r) continue;
    const s = t.capability.getBubbleData(r.bubbleId);
    s?.tool === St.ASK_QUESTION && s.toolCallId && xi0(s) && Mvl(s) && e.add(s.toolCallId);
  }
  return e;
}
function Ri0(t) {
  const e = t.bubble.toolCall?.tool;
  return t.linkedAnswerBubbleIds.has(t.bubbleId) || e?.case === "askQuestionToolCall" && !!e.value.args?.asyncOriginalToolCallId;
}
function Pi0(t) {
  const e = [],
    n = new Set();
  for (const r of t.headers) {
    const s = t.capability.getBubbleData(r.bubbleId);
    s?.tool === St.ASK_QUESTION && s.additionalData?.answerBubbleId && n.add(s.additionalData.answerBubbleId);
  }
  let i = t.headers.length - 1;
  for (; i >= 0 && t.headers[i]?.type !== qr.HUMAN;) i -= 1;
  for (let r = i + 1; r < t.headers.length; r++) {
    const s = t.headers[r];
    if (!s) continue;
    const o = t.capability.getBubbleData(s.bubbleId);
    o?.tool !== St.ASK_QUESTION || !o.toolCallId || !o.params || Ri0({
      bubbleId: s.bubbleId,
      bubble: o,
      linkedAnswerBubbleIds: n
    }) || t.completedToolCallIds.has(o.toolCallId) || yi0(t.capability, o.toolCallId) || o.additionalData?.resultProvenance === "unconfirmed-cloud-submission" || e.push({
      bubbleId: s.bubbleId,
      toolCallId: o.toolCallId,
      bubble: o
    });
  }
  return e;
}
function Mi0(t, e) {
  const n = e.params;
  if (!n) return;
  const i = zEt(e);
  if (i === "submitted" && e.result && qbe(e.result)) return Nvl(t, n, e.result);
  const r = e.additionalData?.skipReason;
  if (!(i !== "cancelled" || r === "timeout" || r === "other")) return WPf(t, n, "User cancelled questionnaire");
}
function qPf(t) {
  const e = [];
  for (const {
    bubbleId: n,
    toolCallId: i,
    bubble: r
  } of Pi0(t)) {
    const s = Mi0(i, r);
    s && t.capability.getPendingDecisionBubbleIdForToolCall(i) === void 0 && VEt(t.capability, n, i) && e.push({
      bubbleId: n,
      toolCallId: i,
      action: s
    });
  }
  return e;
}
function Di0(t) {
  return qPf(t).length > 0;
}
async function zPf(t) {
  for (const {
    bubbleId: e,
    toolCallId: n,
    action: i
  } of qPf(t)) {
    if (!t.isCurrentGeneration()) return;
    t.capability.getPendingDecisionBubbleIdForToolCall(n) === void 0 && (await t.enqueueCompletion(i), Pds(t.capability, e));
  }
}
var f2n,
  TRi,
  YKt = L({
    "questionnaireDecision.js"() {
      "use strict";

      E(), Su(), Wgn(), Lu(), ju(), m2n(), f2n = new WeakMap(), TRi = new WeakMap();
    }
  });
function oMe(t) {
  return t.data.capabilities?.find(n => n.type === lo.TOOL_FORMER);
}
function VPf(t) {
  if (t?.tool !== St.ASK_QUESTION || t.status === "cancelled" || t.status === "error") return;
  const e = t,
    n = e.additionalData?.skipReason;
  if (n === "timeout" || n === "other") return;
  const i = zEt(e) ?? "pending";
  return i === "pending" || i === "loading" ? e : void 0;
}
function Ni0(t) {
  const e = oMe(t);
  if (typeof e?.getBubbleIdsByToolCallId == "function") return e;
  const n = t.data.fullConversationHeadersOnly,
    i = t.data.conversationMap;
  return {
    getBubbleIdsByToolCallId: r => OPf(Jc(n), r),
    getBubbleData: r => i[r]?.toolFormerData,
    getPendingDecisionBubbleIdForToolCall: () => {}
  };
}
function KPf(t, e, n) {
  const i = kRi(t, e, n),
    r = VPf(i?.bubbleData);
  return i && r ? {
    ...i,
    bubbleData: r
  } : void 0;
}
function ERi(t) {
  const e = Ni0(t),
    n = t.data.fullConversationHeadersOnly,
    i = t.data.conversationMap;
  for (let r = n.length - 1; r >= 0; r--) {
    const s = n[r];
    if (!s || s.type === qr.HUMAN) break;
    const o = e.getBubbleData(s.bubbleId);
    if (o === void 0 && i[s.bubbleId] === void 0) break;
    if (o?.tool !== St.ASK_QUESTION || !o.toolCallId) continue;
    const a = KPf(e, o.toolCallId, s.bubbleId);
    if (a) return a;
  }
}
function Ovl(t, e, n) {
  const i = oMe(t);
  i && GPf({
    capability: i,
    bubbleId: e.bubbleId,
    toolCallId: e.toolCallId,
    draft: n
  });
}
async function YPf(t) {
  const {
      handle: e,
      composerChatService: n,
      questionnaire: i,
      draft: r,
      persistDecision: s
    } = t,
    o = oMe(e);
  if (!o) return !1;
  const a = KKt({
    handle: e,
    composerChatService: n
  });
  return (await CRi({
    capability: o,
    toolCallId: i.toolCallId,
    bubbleId: i.bubbleId,
    decision: {
      kind: "answer",
      params: i.params,
      draft: r
    },
    commit: a.commit(s)
  })).kind === "settled";
}
async function XPf(t) {
  const {
      handle: e,
      composerChatService: n,
      questionnaire: i,
      persistDecision: r
    } = t,
    s = oMe(e);
  if (!s) return;
  const o = KKt({
      handle: e,
      composerChatService: n
    }),
    a = await CRi({
      capability: s,
      toolCallId: i.toolCallId,
      bubbleId: i.bubbleId,
      decision: {
        kind: "skip",
        params: i.params,
        reason: "user"
      },
      commit: o.commit(r)
    });
  if (a.kind === "busy" || a.kind === "invalid") throw new Error(`Could not skip questionnaire ${i.toolCallId}: ${a.kind}`);
}
function Li0(t, e) {
  const n = t.getBubbleData(e);
  return {
    additionalData: n?.additionalData,
    result: n?.result,
    status: n?.status
  };
}
function Oi0(t, e) {
  const n = Rds(t, e);
  if (!n) throw new Error("Cannot build submitted questionnaire without complete answers");
  return {
    additionalData: {
      status: "submitted",
      currentSelections: e.selections,
      freeformTexts: e.freeformTexts,
      freeformRichTexts: e.freeformRichTexts
    },
    result: n
  };
}
function Mds(t = "user") {
  return {
    additionalData: {
      status: "cancelled",
      skipReason: t
    }
  };
}
var XKt = L({
  "agentQuestionnaireActions.js"() {
    "use strict";

    E(), D1(), ju(), og(), Lu(), Wze(), YKt();
  }
});
function Fi0(t) {
  return {
    log: (e, {
      level: n,
      message: i,
      metadata: r,
      error: s
    }) => {
      const o = "transport",
        a = s instanceof Error ? s : void 0;
      switch (n) {
        case "debug":
          t.debug(o, i, r);
          break;
        case "info":
          t.info(o, i, r);
          break;
        case "warn":
          t.warn(o, i, r);
          break;
        case "error":
          t.error(o, i, a, r);
          break;
      }
    }
  };
}
function Bi0(t) {
  return {
    record: (e, n, i, r) => {
      t.gauge({
        stat: n.name,
        value: i,
        tags: r
      });
    },
    increment: (e, n, i, r) => {
      t.increment({
        stat: n.name,
        value: i ?? 1,
        tags: r
      });
    },
    gauge: (e, n, i, r) => {
      t.gauge({
        stat: n.name,
        value: i,
        tags: r
      });
    },
    histogram: (e, n, i, r) => {
      t.distribution({
        stat: n.name,
        value: i,
        tags: r
      });
    }
  };
}
function QPf(t, e, n) {
  return t.with(dZa, Fi0(e)).with(hZa, Bi0(n));
}
var ZPf = L({
    "contextSetup.js"() {
      "use strict";

      E(), Ef(), SCe();
    }
  }),
  Gze,
  Fvl = L({
    "conversationActionManager.js"() {
      "use strict";

      E(), TP(), Hl(), PJ(), Gze = class extends jzt {
        constructor(t, e, n, i) {
          super(), this.composerId = t, this.composerAbortController = e, this.instantiationService = n, this.generationUUID = i, this.addAbortCallback(() => {
            const r = this.instantiationService.invokeFunction(c => c.get(L0)),
              s = this.instantiationService.invokeFunction(c => c.get(no)),
              o = s.getHandleIfLoaded(this.composerId);
            if (!o) return;
            const a = s.getComposerData(o);
            if (a?.status !== "generating" || a?.chatGenerationUUID !== this.generationUUID) return;
            const l = this.signal.reason === "migration" ? "migration" : this.signal.reason === "remote_control_stopped" ? "remote_control" : this.signal.reason === "user_stopped_generation" ? "user" : "error";
            l !== "error" && r.handleAbortChat(o, {
              abortReason: l
            }), s.updateComposerDataSetStore(o, c => c("conversationActionManager", void 0));
          }), this.composerAbortController.signal.aborted ? this.abort("composer_abort_controller_already_aborted") : (this.composerAbortControllerListener = () => this.abort("composer_abort_controller_aborted"), this.composerAbortController.signal.addEventListener("abort", this.composerAbortControllerListener, {
            once: !0
          })), this.armComposerAbortForwarding();
        }
        armComposerAbortForwarding() {
          if (this.signal.aborted) {
            const t = this.signal.reason ?? "linked_signal_already_aborted";
            this.composerAbortController.abort(t);
          } else {
            const t = this.signal;
            this.signalListener = () => {
              const e = t.reason ?? "linked_signal_aborted";
              this.composerAbortController.abort(e);
            }, t.addEventListener("abort", this.signalListener, {
              once: !0
            });
          }
        }
        resetStream() {
          this.signalListener && !this.signal.aborted && (this.signal.removeEventListener("abort", this.signalListener), this.signalListener = void 0), super.resetStream(), this.armComposerAbortForwarding();
        }
        getGenerationUUID() {
          return this.generationUUID;
        }
        dispose() {
          super.dispose(), this.composerAbortControllerListener && !this.composerAbortController.signal.aborted && (this.composerAbortController.signal.removeEventListener("abort", this.composerAbortControllerListener), this.composerAbortControllerListener = void 0), this.signalListener && !this.signal.aborted && (this.signal.removeEventListener("abort", this.signalListener), this.signalListener = void 0);
        }
      };
    }
  });
function Ui0(t, e) {
  return !Ra(t) || e.signalAborted || !e.hostDisposed || e.windowShuttingDown ? t : new KEt(t instanceof Error ? t : void 0);
}
var JPf,
  KEt,
  eMf,
  IRi = L({
    "extensionHostExitedError.js"() {
      "use strict";

      E(), dV(), bi(), Ve(), JPf = "extension_host_exited", KEt = class extends uL {
        constructor(t) {
          super("The extension host stopped unexpectedly", {
            cause: t,
            displayInfo: {
              title: "Extension host stopped unexpectedly",
              detail: "The agent stopped because the extension host running it exited. Resume to continue from where it left off.",
              isRetryable: !0
            }
          });
        }
      }, eMf = class extends at {
        constructor(t) {
          super(), this.lifecycleService = t, this._beforeShutdown = !1, this._register(t.onBeforeShutdown(() => {
            this._beforeShutdown = !0;
          })), this._register(t.onShutdownVeto(() => {
            this._beforeShutdown = !1;
          }));
        }
        get isShuttingDown() {
          return this._beforeShutdown || this.lifecycleService.willShutdown;
        }
      };
    }
  });
function tMf(t, e) {
  t.requestId !== void 0 && (e("requestId", t.requestId), e("reqId", t.requestId)), t.composerId !== void 0 && e("composer.id", t.composerId);
}
function QKt(t, e) {
  let n = t;
  return tMf(e, (i, r) => {
    n = oZa(n, i, r);
  }), n;
}
function Dds(t, e) {
  tMf(e, (n, i) => t.setInheritableAttribute(n, i));
}
var xRi = L({
  "agentTraceContext.js"() {
    "use strict";

    E(), Ef();
  }
});
async function ji0(t, e) {
  const n = new Al(),
    i = $l(() => n.cancel(), nMf);
  try {
    return await QE(t.generatePrivateInferenceChatTitle(e, n.token), n.token);
  } finally {
    i.dispose(), n.dispose();
  }
}
var nMf,
  $i0 = L({
    "agentHostPrivateInferenceChatTitle.js"() {
      "use strict";

      E(), Xn(), fo(), nMf = 12e4;
    }
  }),
  AV,
  Nds,
  Iie = L({
    "agentHostProviderService.js"() {
      "use strict";

      E(), qt(), Ve(), kCe(), Un(), kt(), rp(), AV = Qn("agentHostProviderService"), Nds = class extends at {
        constructor(t) {
          super(), this._metricsService = t, this._handler = new lV(), this._onDidChangeRegistration = this._register(new Ze()), this.onDidChangeRegistration = this._onDidChangeRegistration.event, this._onDidChangePrivateInferenceCatalog = this._register(new Ze()), this.onDidChangePrivateInferenceCatalog = this._onDidChangePrivateInferenceCatalog.event, this._registrations = 0;
        }
        registerHandler(t) {
          const e = Date.now(),
            n = e - (this._lastRegistrationChangeAtMs ?? performance.timeOrigin),
            i = this._registrations === 0 ? "first" : "reregister",
            r = this._handler.set(t),
            s = t.onDidChangePrivateInferenceCatalog?.(() => {
              this._onDidChangePrivateInferenceCatalog.fire();
            });
          return this._registrations++, this._lastRegistrationChangeAtMs = e, this._metricsService.distribution({
            stat: "cursor.agent_host.provider_registered_gap_ms",
            value: n,
            tags: {
              kind: i
            }
          }), this._onDidChangeRegistration.fire(), On(() => {
            s?.dispose(), r.dispose(), this._lastRegistrationChangeAtMs = Date.now(), this._metricsService.increment({
              stat: "cursor.agent_host.provider_unregistered"
            }), this._onDidChangeRegistration.fire();
          });
        }
        hasProvider() {
          return this._handler.getState().state === "fulfilled";
        }
        providerLoop() {
          const t = this._handler.getState();
          return t.state === "fulfilled" ? t.value.loop : void 0;
        }
        getRegistrationDiagnostics() {
          const t = this._handler.getState().state;
          return {
            state: t,
            generation: this._handler.peekWriteVersion(),
            msSinceLastChange: this._lastRegistrationChangeAtMs === void 0 ? -1 : Date.now() - this._lastRegistrationChangeAtMs,
            registrations: this._registrations,
            reason: t === "fulfilled" ? "registered" : this._registrations === 0 ? "never_registered" : "unregistered"
          };
        }
        async waitForProviderRegistration(t) {
          await b_(this._handler, t);
        }
        async createSession(t, e) {
          await (await b_(this._handler)).createSession(t, e);
        }
        async ensureLoaded(t) {
          return (await b_(this._handler)).ensureLoaded(t);
        }
        async forkSession(t, e) {
          return (await b_(this._handler)).forkSession(t, e);
        }
        async listSessions(t) {
          return (await b_(this._handler)).listSessions(t);
        }
        async *watchSessions(t, e) {
          yield* (await b_(this._handler)).watchSessions(t, e);
        }
        async sendMessage(t, e) {
          return (await b_(this._handler)).sendMessage(t, e);
        }
        async sendAction(t, e) {
          return (await b_(this._handler)).sendAction(t, e);
        }
        async offerRequestContextOverlay(t, e) {
          await (await b_(this._handler)).offerRequestContextOverlay?.(t, e);
        }
        async deleteSession(t) {
          return (await b_(this._handler)).deleteSession(t);
        }
        async interruptTurn(t) {
          return (await b_(this._handler)).interruptTurn(t);
        }
        async cancelQueuedTurn(t) {
          return (await b_(this._handler)).cancelQueuedTurn(t);
        }
        async respondToInteraction(t) {
          return (await b_(this._handler)).respondToInteraction(t);
        }
        async *watchSessionInteractions(t) {
          yield* (await b_(this._handler)).watchSessionInteractions(t);
        }
        async *watchSessionBackgroundWork(t) {
          yield* (await b_(this._handler)).watchSessionBackgroundWork(t);
        }
        async *watchSessionTurnLifecycle(t) {
          yield* (await b_(this._handler)).watchSessionTurnLifecycle(t);
        }
        async *watchTurns(t) {
          yield* (await b_(this._handler)).watchTurns(t);
        }
        async abortBackgroundWork(t) {
          return (await b_(this._handler)).abortBackgroundWork(t);
        }
        async abortAllBackgroundWork(t) {
          return (await b_(this._handler)).abortAllBackgroundWork(t);
        }
        async *attachSession(t, e) {
          yield* (await b_(this._handler)).attachSession(t, e);
        }
        async getSessionBlobs(t) {
          return (await b_(this._handler)).getSessionBlobs(t);
        }
        async *readFile(t, e) {
          yield* (await b_(this._handler)).readFile(t, e);
        }
        async listWorkspaces(t) {
          return (await b_(this._handler)).listWorkspaces(t);
        }
        async setSessionTitle(t) {
          return (await b_(this._handler)).setSessionTitle(t);
        }
        async fetchPrivateInferenceCatalog() {
          return (await b_(this._handler)).fetchPrivateInferenceCatalog();
        }
        async fetchPromptQualityReport(t) {
          return (await b_(this._handler)).fetchPromptQualityReport(t);
        }
        async generatePrivateInferenceChatTitle(t, e) {
          return (await b_(this._handler)).generatePrivateInferenceChatTitle(t, e);
        }
      }, Nds = Ae([F(0, Mh)], Nds), Cn(AV, Nds, 1);
    }
  });
function Hi0(t) {
  const e = t.requestedModel,
    n = e?.modelId.trim();
  if (e !== void 0 && n) return {
    modelId: n,
    parameters: e.parameters.map(r => ({
      id: r.id,
      value: r.value
    })),
    maxMode: e.maxMode
  };
  const i = t.modelId?.trim();
  if (i) return {
    modelId: i,
    parameters: void 0,
    maxMode: t.modelDetails?.maxMode
  };
}
function Wi0(t, e, n) {
  const i = t.modelConfigService.getSelectedModelsForComposer(e),
    r = i.length === 1 ? i[0] : void 0;
  if (r === void 0 || r.modelId !== n.modelId || n.maxMode !== void 0 && t.modelConfigService.getEffectiveModelConfigForComposer(e).maxMode === !0 !== n.maxMode) return !1;
  if (n.parameters === void 0) return !0;
  const s = r.parameters ?? [];
  if (s.length !== n.parameters.length) return !1;
  const o = new Map(s.map(a => [a.id, a.value]));
  return n.parameters.every(a => o.get(a.id) === a.value);
}
function Gi0(t) {
  return {
    selectedModels: [{
      modelId: t.modelId,
      parameters: t.parameters?.map(e => ({
        id: e.id,
        value: e.value
      })) ?? []
    }],
    ...(t.maxMode === void 0 ? {} : {
      maxMode: t.maxMode
    })
  };
}
function Bvl(t, e, n) {
  const i = t.composerDataService.getComposerData(n),
    r = i?.fullConversationHeadersOnly.some(g => g.type === qr.AI && !g.isDisplayOnly) ?? !1,
    s = t.modelConfigService.getEffectiveModelConfigForComposer(n),
    o = r ? s : t.modelConfigService.applySubmitModelOverrides(s),
    a = o !== s && !!o.modelName;
  a && t.modelConfigService.setModelConfigForComposer(n, {
    modelName: o.modelName,
    selectedModels: o.selectedModels,
    maxMode: o.maxMode
  });
  const l = a ? o.selectedModels ?? [] : t.modelConfigService.getSelectedModelsForComposer(n),
    c = a ? o.modelName : i?.modelConfig?.modelName,
    u = a ? o.maxMode : e.maxMode,
    d = l[0]?.modelId ?? c ?? e.modelName ?? "",
    h = l.find(g => g.modelId === d),
    p = t.modelConfigService.resolveModelParametersForSubmission(d, h?.parameters, u),
    f = l[0]?.modelId ? "selectedModels[0]" : c ? "modelConfig.modelName" : "modelDetails.modelName";
  return t.logService.info("[buildRequestedModel]", `composerId=${n.composerId}`, `catalogModelId=${d}`, `idSource=${f}`, `experimentalOverrideApplied=${a}`, `hasAssistantTurn=${r}`, `composerModelName=${c ?? "(none)"}`, `selectedModelIds=${l.map(g => g.modelId).join(",") || "(none)"}`, `matchingSelectedModel=${!!h}`, `maxMode=${u}`, `resolvedParams=${p.length}`), new mD({
    modelId: d,
    maxMode: u,
    parameters: p.map(g => new F3({
      id: g.id,
      value: g.value
    })),
    credentials: iMf(e)
  });
}
function iMf(t) {
  return t.azureState?.useAzure === !0 ? {
    case: "azureCredentials",
    value: new Htt({
      apiKey: t.azureState.apiKey,
      baseUrl: t.azureState.baseUrl,
      deployment: t.azureState.deployment
    })
  } : t.bedrockState?.useBedrock === !0 ? {
    case: "bedrockCredentials",
    value: new Wtt({
      accessKey: t.bedrockState.accessKey,
      secretKey: t.bedrockState.secretKey,
      region: t.bedrockState.region,
      sessionToken: t.bedrockState.sessionToken
    })
  } : t.apiKey ? {
    case: "apiKeyCredentials",
    value: new $tt({
      apiKey: t.apiKey,
      baseUrl: t.openaiApiBaseUrl
    })
  } : {
    case: void 0
  };
}