function UIa(t) {
  const e = $Ht(80),
    {
      entry: n,
      onNestedToolExpand: i,
      defaultExpanded: r
    } = t,
    {
      onFileClick: s,
      onFileReferenceContextMenu: o,
      onOpenPlan: a,
      onUrlClick: l,
      resolveMcpToolDisplay: c,
      renderToolCallCard: u,
      renderToolCallExtras: d
    } = VI();
  let h;
  e[0] !== o ? (h = o ? (_, b) => o(_.nativeEvent, b) : void 0, e[0] = o, e[1] = h) : h = e[1];
  const p = h,
    f = n.step.type !== "tool-call";
  let g;
  if (e[2] !== r || e[3] !== n || e[4] !== s || e[5] !== p || e[6] !== i || e[7] !== a || e[8] !== l || e[9] !== u || e[10] !== d || e[11] !== c || e[12] !== f) {
    g = Symbol.for("react.early_return_sentinel");
    e: {
      if (f) {
        g = null;
        break e;
      }
      const {
          step: _
        } = n,
        b = _.toolCallVm,
        y = _.status === "generating";
      if (e[14] !== r || e[15] !== n || e[16] !== y || e[17] !== s || e[18] !== p || e[19] !== i || e[20] !== a || e[21] !== l || e[22] !== u || e[23] !== d || e[24] !== c || e[25] !== _.approval || e[26] !== _.approvalReason || e[27] !== _.callId || e[28] !== _.error || e[29] !== _.mcpToolDisplay || e[30] !== _.startedAtMs || e[31] !== b) {
        const S = !y && (_.error === !0 || nGe(b)),
          k = u ? u({
            sourceIds: n.sourceIds,
            vm: b,
            callId: _.callId,
            loading: y,
            hasError: S
          }) : void 0;
        switch (b.case) {
          case "awaitToolCall":
            {
              g = rL(UvS, {
                loading: y,
                startedAtMs: _.startedAtMs,
                vm: b
              });
              break e;
            }
          case "readTodosToolCall":
          case "setupVmEnvironmentToolCall":
          case "replaceEnvToolCall":
            {
              let w;
              t: switch (b.case) {
                case "readTodosToolCall":
                  {
                    w = rL(XgS, {
                      hasError: S,
                      loading: y,
                      vm: b
                    });
                    break t;
                  }
                case "setupVmEnvironmentToolCall":
                  {
                    w = rL(LgS, {
                      hasError: S,
                      loading: y,
                      vm: b
                    });
                    break t;
                  }
                case "replaceEnvToolCall":
                  w = rL(FgS, {
                    hasError: S,
                    loading: y,
                    vm: b
                  });
              }
              const T = _.approval;
              if (T?.status === "pending") {
                g = rL(lIa, {
                  approval: T,
                  approvalReason: _.approvalReason,
                  callId: _.callId,
                  hideReasonWhenAllowlistMode: !0,
                  children: w
                });
                break e;
              }
              if (k !== void 0) {
                g = k;
                break e;
              }
              g = w;
              break e;
            }
          case "readToolCall":
            {
              if (_.approval?.status === "pending") {
                g = rL(WUr, {
                  defaultExpanded: r,
                  entry: n,
                  hasError: S,
                  loading: y,
                  onFileClick: s,
                  onNestedToolExpand: i,
                  onUrlClick: l
                });
                break e;
              }
              g = rL(jvS, {
                hasError: S,
                loading: y,
                onFileClick: s,
                onFileContextMenu: p,
                startedAtMs: _.startedAtMs,
                vm: b
              });
              break e;
            }
          case "readMcpResourceToolCall":
            {
              g = rL(Odp, {
                hasError: S,
                loading: y,
                onFileClick: s,
                startedAtMs: _.startedAtMs,
                vm: b
              });
              break e;
            }
          case "createPlanToolCall":
            {
              const w = b;
              if (y || S) {
                g = rL(MvS, {
                  hasError: S,
                  loading: y,
                  vm: w
                });
                break e;
              }
              if (k !== void 0) {
                g = k;
                break e;
              }
              const T = w.planUri;
              let I;
              e[32] !== w.overview ? (I = w.overview?.trim(), e[32] = w.overview, e[33] = I) : I = e[33];
              let A;
              e[34] !== w.name ? (A = w.name?.trim() || "Plan", e[34] = w.name, e[35] = A) : A = e[35];
              let P;
              e[36] !== a || e[37] !== T ? (P = a !== void 0 && T !== void 0 ? () => a(T) : void 0, e[36] = a, e[37] = T, e[38] = P) : P = e[38], g = rL(OIa, {
                overview: I,
                title: A,
                onOpen: P
              });
              break e;
            }
          case "askQuestionToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              g = rL(DvS, {
                hasError: S,
                loading: y,
                vm: b
              });
              break e;
            }
          case "computerUseToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              g = rL(WUr, {
                defaultExpanded: r,
                entry: n,
                hasError: S,
                loading: y,
                onFileClick: s,
                onNestedToolExpand: i,
                onUrlClick: l
              });
              break e;
            }
          case "connectScmToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              g = rL(BvS, {
                vm: b
              });
              break e;
            }
          case "switchModeToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              const w = b.resultOutcome === "success" ? "switched" : b.resultOutcome === void 0 ? "pending" : "skipped";
              g = rL(FIa, {
                explanation: b.explanation,
                skipReason: b.skipReason,
                state: w,
                toModeId: b.targetModeId
              });
              break e;
            }
          case "mcpAuthToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              const w = mwe({
                vm: b,
                loading: y,
                hasError: S
              });
              g = rL(DC, {
                action: w.action,
                details: w.details,
                loading: y
              });
              break e;
            }
          case "generateImageToolCall":
            {
              g = rL(ahp, {
                defaultExpanded: r,
                hasError: S,
                loading: y,
                vm: b
              });
              break e;
            }
          case "taskToolCall":
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              g = rL(npp, {
                hasError: S,
                loading: y,
                sourceIds: n.sourceIds,
                vm: b
              });
              break e;
            }
          case "mcpToolCall":
            {
              const w = b;
              let T, I;
              if (e[39] !== w || e[40] !== _.approval?.status) {
                const Q = uHt(w);
                T = _.approval?.status === "pending", I = dHt(Q), e[39] = w, e[40] = _.approval?.status, e[41] = T, e[42] = I;
              } else T = e[41], I = e[42];
              const A = I,
                P = w.providerIdentifier,
                M = w.toolName || w.rawName;
              let N;
              e[43] !== M || e[44] !== w.transcriptDisplay || e[45] !== P || e[46] !== c || e[47] !== _.mcpToolDisplay ? (N = _.mcpToolDisplay ?? w.transcriptDisplay ?? (P && M ? c?.(P, M) : void 0), e[43] = M, e[44] = w.transcriptDisplay, e[45] = P, e[46] = c, e[47] = _.mcpToolDisplay, e[48] = N) : N = e[48];
              const O = !!N,
                U = _.approval?.status;
              let j;
              e[49] !== U ? (j = wTa(U), e[49] = U, e[50] = j) : j = e[50];
              const $ = j,
                H = d ? d({
                  sourceIds: n.sourceIds,
                  vm: b,
                  callId: _.callId,
                  loading: y,
                  hasError: S,
                  allowScriptedContent: !y && !S && !$ && !T && !A && !O
                }) : void 0;
              let W;
              e[51] !== H ? (W = Q => H ? RvS(PvS, {
                children: [Q, H]
              }) : Q, e[51] = H, e[52] = W) : W = e[52];
              const z = W;
              if (T || A || O) {
                let Q;
                e[53] !== r || e[54] !== n || e[55] !== S || e[56] !== y || e[57] !== s || e[58] !== i || e[59] !== l ? (Q = rL(WUr, {
                  defaultExpanded: r,
                  entry: n,
                  hasError: S,
                  loading: y,
                  onFileClick: s,
                  onNestedToolExpand: i,
                  onUrlClick: l
                }), e[53] = r, e[54] = n, e[55] = S, e[56] = y, e[57] = s, e[58] = i, e[59] = l, e[60] = Q) : Q = e[60];
                let X;
                e[61] !== Q || e[62] !== z ? (X = z(Q), e[61] = Q, e[62] = z, e[63] = X) : X = e[63], g = X;
                break e;
              }
              let K;
              e[64] !== r || e[65] !== S || e[66] !== y || e[67] !== w ? (K = rL(gvS, {
                defaultExpanded: r,
                hasError: S,
                loading: y,
                vm: w
              }), e[64] = r, e[65] = S, e[66] = y, e[67] = w, e[68] = K) : K = e[68];
              const G = K;
              let Y;
              e[69] !== G || e[70] !== z ? (Y = z(G), e[69] = G, e[70] = z, e[71] = Y) : Y = e[71], g = Y;
              break e;
            }
          default:
            {
              if (k !== void 0) {
                g = k;
                break e;
              }
              let w;
              e[72] !== r || e[73] !== n || e[74] !== S || e[75] !== y || e[76] !== s || e[77] !== i || e[78] !== l ? (w = rL(WUr, {
                defaultExpanded: r,
                entry: n,
                hasError: S,
                loading: y,
                onFileClick: s,
                onNestedToolExpand: i,
                onUrlClick: l
              }), e[72] = r, e[73] = n, e[74] = S, e[75] = y, e[76] = s, e[77] = i, e[78] = l, e[79] = w) : w = e[79], g = w;
              break e;
            }
        }
        e[14] = r, e[15] = n, e[16] = y, e[17] = s, e[18] = p, e[19] = i, e[20] = a, e[21] = l, e[22] = u, e[23] = d, e[24] = c, e[25] = _.approval, e[26] = _.approvalReason, e[27] = _.callId, e[28] = _.error, e[29] = _.mcpToolDisplay, e[30] = _.startedAtMs, e[31] = b;
      }
    }
    e[2] = r, e[3] = n, e[4] = s, e[5] = p, e[6] = i, e[7] = a, e[8] = l, e[9] = u, e[10] = d, e[11] = c, e[12] = f, e[13] = g;
  } else g = e[13];
  if (g !== Symbol.for("react.early_return_sentinel")) return g;
}
function MvS(t) {
  const e = $Ht(8),
    {
      hasError: n,
      loading: i,
      vm: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i || e[2] !== r ? (s = mwe({
    vm: r,
    loading: i,
    hasError: n
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3];
  const o = s;
  let a;
  return e[4] !== o.action || e[5] !== o.details || e[6] !== i ? (a = rL(DC, {
    action: o.action,
    details: o.details,
    loading: i
  }), e[4] = o.action, e[5] = o.details, e[6] = i, e[7] = a) : a = e[7], a;
}
function DvS(t) {
  const e = $Ht(27),
    {
      hasError: n,
      loading: i,
      vm: r
    } = t;
  if (!r.isSettled || n) {
    let u;
    e[0] !== n || e[1] !== i || e[2] !== r ? (u = mwe({
      vm: r,
      loading: i,
      hasError: n
    }), e[0] = n, e[1] = i, e[2] = r, e[3] = u) : u = e[3];
    const d = u,
      h = d.loading ?? i;
    let p;
    return e[4] !== d.action || e[5] !== d.details || e[6] !== h ? (p = rL(DC, {
      action: d.action,
      details: d.details,
      loading: h
    }), e[4] = d.action, e[5] = d.details, e[6] = h, e[7] = p) : p = e[7], p;
  }
  let s;
  e[8] !== r ? (s = () => {
    const u = mwe({
      vm: r,
      loading: !1,
      hasError: !1
    });
    return rL(DC, {
      action: u.action,
      details: u.details,
      loading: !1
    });
  }, e[8] = r, e[9] = s) : s = e[9];
  const o = s;
  if (r.isSkipped) {
    let u;
    e[10] !== r.questions ? (u = r.questions.map(FvS), e[10] = r.questions, e[11] = u) : u = e[11];
    const d = u;
    if (d.length === 0) {
      let y;
      return e[12] !== o ? (y = o(), e[12] = o, e[13] = y) : y = e[13], y;
    }
    let h;
    e[14] !== r ? (h = a8r(r) ?? 0, e[14] = r, e[15] = h) : h = e[15];
    const p = h,
      f = p === 1 ? "question" : "questions";
    let g;
    e[16] === Symbol.for("react.memo_cache_sentinel") ? (g = [], e[16] = g) : g = e[16];
    const _ = `The agent tried to ask ${p} ${f}, but they were skipped by the user`;
    let b;
    return e[17] !== d || e[18] !== _ ? (b = rL(AIa, {
      items: g,
      skipTooltip: _,
      skippedQuestionPrompts: d,
      variant: "skipped"
    }), e[17] = d, e[18] = _, e[19] = b) : b = e[19], b;
  }
  let a;
  e[20] !== r.answers || e[21] !== r.questions ? (a = Qrp(r.questions.map(LvS), r.answers?.map(NvS)), e[20] = r.answers, e[21] = r.questions, e[22] = a) : a = e[22];
  const l = a;
  if (l.length === 0) {
    let u;
    return e[23] !== o ? (u = o(), e[23] = o, e[24] = u) : u = e[24], u;
  }
  let c;
  return e[25] !== l ? (c = rL(AIa, {
    items: l,
    variant: "answered"
  }), e[25] = l, e[26] = c) : c = e[26], c;
}
function NvS(t) {
  return {
    questionId: t.questionId,
    selectedOptionIds: t.selectedOptionIds,
    freeformText: t.freeformText
  };
}
function LvS(t) {
  return {
    id: t.id,
    prompt: t.prompt,
    options: (t.options ?? []).map(OvS)
  };
}
function OvS(t) {
  return {
    id: t.id,
    label: t.label
  };
}
function FvS(t) {
  return t.prompt;
}
function BvS(t) {
  const e = $Ht(7),
    {
      vm: n
    } = t;
  let i;
  return e[0] !== n.failureReason || e[1] !== n.gheApplication || e[2] !== n.githubRepo || e[3] !== n.instanceHost || e[4] !== n.providerLabel || e[5] !== n.state ? (i = rL(DIa, {
    failureReason: n.failureReason,
    gheApplication: n.gheApplication,
    githubRepo: n.githubRepo,
    instanceHost: n.instanceHost,
    providerLabel: n.providerLabel,
    state: n.state
  }), e[0] = n.failureReason, e[1] = n.gheApplication, e[2] = n.githubRepo, e[3] = n.instanceHost, e[4] = n.providerLabel, e[5] = n.state, e[6] = i) : i = e[6], i;
}
function UvS(t) {
  const e = $Ht(9),
    {
      loading: n,
      startedAtMs: i,
      vm: r
    } = t,
    s = r.blockUntilMs,
    o = n && s !== void 0 && s > 0,
    a = vIa(o),
    l = _Ia(o, i);
  let c;
  e[0] !== l || e[1] !== n || e[2] !== a || e[3] !== r ? (c = mwe({
    vm: r,
    loading: n,
    nowMs: a,
    startedAtMs: l
  }), e[0] = l, e[1] = n, e[2] = a, e[3] = r, e[4] = c) : c = e[4];
  const u = c;
  let d;
  return e[5] !== u.action || e[6] !== u.details || e[7] !== n ? (d = rL(DC, {
    action: u.action,
    details: u.details,
    loading: n
  }), e[5] = u.action, e[6] = u.details, e[7] = n, e[8] = d) : d = e[8], d;
}
function jvS(t) {
  const e = $Ht(19),
    {
      hasError: n,
      loading: i,
      onFileClick: r,
      onFileContextMenu: s,
      startedAtMs: o,
      vm: a
    } = t;
  let l;
  e[0] !== n || e[1] !== i || e[2] !== o || e[3] !== a ? (l = mwe({
    vm: a,
    loading: i,
    hasError: n,
    startedAtMs: o
  }), e[0] = n, e[1] = i, e[2] = o, e[3] = a, e[4] = l) : l = e[4];
  const c = l,
    u = a.path,
    d = a.displayRange;
  let h;
  e[5] !== d || e[6] !== i || e[7] !== r || e[8] !== u ? (h = !i && u !== void 0 && r ? () => r(u, d) : void 0, e[5] = d, e[6] = i, e[7] = r, e[8] = u, e[9] = h) : h = e[9];
  const p = h;
  let f;
  e[10] !== s || e[11] !== u ? (f = u !== void 0 && s ? _ => s(_, u) : void 0, e[10] = s, e[11] = u, e[12] = f) : f = e[12];
  let g;
  return e[13] !== c.action || e[14] !== c.details || e[15] !== p || e[16] !== i || e[17] !== f ? (g = rL(DC, {
    action: c.action,
    details: c.details,
    loading: i,
    onClick: p,
    onContextMenu: f
  }), e[13] = c.action, e[14] = c.details, e[15] = p, e[16] = i, e[17] = f, e[18] = g) : g = e[18], g;
}
function WUr(t) {
  const e = $Ht(21),
    {
      defaultExpanded: n,
      entry: i,
      hasError: r,
      loading: s,
      onFileClick: o,
      onNestedToolExpand: a,
      onUrlClick: l
    } = t;
  if (i.step.type !== "tool-call") return null;
  const {
    step: c
  } = i;
  let u;
  e[0] !== a || e[1] !== c.callId ? (u = a ? () => a(c.callId) : void 0, e[0] = a, e[1] = c.callId, e[2] = u) : u = e[2];
  let d;
  return e[3] !== n || e[4] !== r || e[5] !== s || e[6] !== o || e[7] !== l || e[8] !== c.approval || e[9] !== c.approvalReason || e[10] !== c.backgroundNudgeDelayMs || e[11] !== c.callId || e[12] !== c.editToolCallDisplay || e[13] !== c.mcpToolDisplay || e[14] !== c.onSendToBackground || e[15] !== c.showBackgroundNudge || e[16] !== c.startedAtMs || e[17] !== c.subagentConversation || e[18] !== c.toolCallVm || e[19] !== u ? (d = rL(yIa, {
    approval: c.approval,
    approvalReason: c.approvalReason,
    backgroundNudgeDelayMs: c.backgroundNudgeDelayMs,
    callId: c.callId,
    defaultExpanded: n,
    editToolCallDisplay: c.editToolCallDisplay,
    mcpToolDisplay: c.mcpToolDisplay,
    hasError: r,
    loading: s,
    onFileClick: o,
    onNestedToolExpand: u,
    onSendToBackground: c.onSendToBackground,
    onUrlClick: l,
    showBackgroundNudge: c.showBackgroundNudge,
    showMcpToolDescription: !0,
    startedAtMs: c.startedAtMs,
    subagentConversation: c.subagentConversation,
    toolCallVm: c.toolCallVm
  }), e[3] = n, e[4] = r, e[5] = s, e[6] = o, e[7] = l, e[8] = c.approval, e[9] = c.approvalReason, e[10] = c.backgroundNudgeDelayMs, e[11] = c.callId, e[12] = c.editToolCallDisplay, e[13] = c.mcpToolDisplay, e[14] = c.onSendToBackground, e[15] = c.showBackgroundNudge, e[16] = c.startedAtMs, e[17] = c.subagentConversation, e[18] = c.toolCallVm, e[19] = u, e[20] = d) : d = e[20], d;
}
var jIa = L({
  "AgentTranscriptToolCallView.js"() {
    "use strict";

    E(), yO(), Zrp(), Fdp(), hHt(), cIa(), gae(), SIa(), u0n(), i0n(), E_e(), BgS(), lhp(), ZgS(), bIa(), Nhp(), Whp(), SvS(), Vhp(), Jhp(), ipp();
  }
});
function Zrt(t) {
  return t.kind === "toolPlaceholder" && t.label === "UNSPECIFIED" && t.reason === "converted-placeholder" && t.shouldRenderStandalone !== !0 && t.summaryToolCase === void 0;
}
function rpp(t) {
  return t.kind === "toolPlaceholder" && t.reason === "pending-approval";
}
var U0n = L({
  "transcript-types.js"() {
    "use strict";

    E();
  }
});
import { jsx as $Ia } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $vS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function GUr(t) {
  const e = $vS(10),
    {
      entry: n
    } = t;
  if (Zrt(n)) return null;
  if (n.reason === "converted-placeholder") {
    let o;
    return e[0] !== n.isStreaming || e[1] !== n.label || e[2] !== n.labelNamesTool || e[3] !== n.toolName ? (o = n.labelNamesTool === !0 ? $Ia(DC, {
      action: n.label,
      loading: n.isStreaming
    }) : $Ia(DC, {
      action: "Tool call",
      details: n.toolName,
      loading: n.isStreaming
    }), e[0] = n.isStreaming, e[1] = n.label, e[2] = n.labelNamesTool, e[3] = n.toolName, e[4] = o) : o = e[4], o;
  }
  const i = n.detail ?? spp[n.reason],
    r = n.reason === "pending-approval" ? "dimmed" : "default";
  let s;
  return e[5] !== n.isStreaming || e[6] !== n.label || e[7] !== i || e[8] !== r ? (s = $Ia(DC, {
    action: n.label,
    details: i,
    loading: n.isStreaming,
    tone: r
  }), e[5] = n.isStreaming, e[6] = n.label, e[7] = i, e[8] = r, e[9] = s) : s = e[9], s;
}
var spp,
  HIa = L({
    "ToolPlaceholder.js"() {
      "use strict";

      E(), gae(), U0n(), spp = {
        "converted-placeholder": "Renderer not migrated yet",
        "not-converted": "Tool data not converted yet",
        "unsupported-interactive": "Interactive renderer required",
        "pending-approval": ""
      };
    }
  }),
  WIa,
  GIa,
  qIa,
  opp,
  zIa,
  VIa,
  qUr,
  KIa,
  zUr,
  app = L({
    "transcript-plane-tuning.js"() {
      "use strict";

      E(), WIa = 14, GIa = 4, qIa = 28, opp = 6, zIa = 4, VIa = 250, qUr = 2, KIa = 2, zUr = 101;
    }
  });
function Swe(t) {
  const e = new Set();
  for (const n of t) for (const i of n.sourceIds) e.add(i);
  return [...e];
}
function VUr(t) {
  return t.kind === "assistantMarkdown" || t.kind === "activity" || t.kind === "activityGroup" || t.kind === "toolPlaceholder" || t.kind === "hostRow" || t.kind === "statusLine" || t.kind === "notification" || t.kind === "unreadDivider";
}
function Dne(t) {
  return t.kind === "human" && t.entry.hidden === !0;
}
function A_e(t) {
  return t.kind === "human" && t.entry.steer === !0;
}
function HHt(t) {
  return t?.kind === "human" && t.entry.message.eventNotification !== !0;
}
function HvS(t) {
  return t.map((e, n) => {
    if (!HHt(e)) return e;
    const i = HHt(t[n - 1]),
      r = HHt(t[n + 1]);
    return !i && !r ? e : {
      ...e,
      humanBubbleConnections: {
        above: i,
        below: r
      }
    };
  });
}
function KUr(t) {
  return t?.kind === "assistantMarkdown" && t.entry.loadFailed !== !0;
}
function WvS(t) {
  return t.map((e, n) => {
    if (!KUr(e)) return e;
    const i = KUr(t[n - 1]),
      r = KUr(t[n + 1]);
    return !i && !r ? e : {
      ...e,
      sentBubbleConnections: {
        above: i,
        below: r
      }
    };
  });
}
function GvS({
  above: t,
  below: e
}) {
  if (e !== void 0) {
    if (HHt(t) && HHt(e)) return GIa;
    if (A_e(e)) return qIa;
  }
}
function v_i(t) {
  return t.kind === "human" || t.kind === "subscriptionEvents";
}
function lpp(t) {
  return v_i(t) && !Dne(t);
}
function YUr(t) {
  switch (t.kind) {
    case "activity":
      return t.entry.isStreaming === !0 || t.entry.step.status === "generating";
    case "activityGroup":
      return t.isStreaming === !0;
    case "assistantMarkdown":
      return t.entry.isStreaming === !0;
    case "toolPlaceholder":
      return t.entry.isStreaming === !0;
    case "statusLine":
      return t.entry.isStreaming === !0;
    case "tailStatus":
      return t.status.loading;
    case "hostRow":
    case "human":
    case "subscriptionEvents":
    case "workInProgressHeader":
    case "workGroup":
    case "timeBoundary":
    case "unreadDivider":
    case "turnActions":
    case "endOfTurnSummary":
    case "notification":
      return !1;
    default:
      {
        const e = t;
        throw new Error(`Unhandled transcript row kind: ${e}`);
      }
  }
}
function YIa(t) {
  return t.kind === "toolPlaceholder" ? t.label === "Task" : t.step.type === "tool-call" && t.step.toolCallVm.case === "taskToolCall";
}
function qvS(t) {
  if (t.kind === "toolPlaceholder") return t.summaryToolCase === "communicateUpdateToolCall" ? t.summaryProgressStep : void 0;
  const e = t.step.type === "tool-call" ? t.step.toolCallVm : void 0;
  return e?.case === "unrendered" && e.toolCase === "communicateUpdateToolCall" ? e.detail : void 0;
}
function cpp(t, e) {
  let n;
  const i = r => {
    r.sourceIds.some(s => e?.has(s) === !0) || (n = qvS(r) ?? n);
  };
  for (const r of t) switch (r.kind) {
    case "activity":
    case "toolPlaceholder":
      i(r.entry);
      break;
    case "activityGroup":
      r.items.forEach(i);
      break;
    case "human":
    case "subscriptionEvents":
      n = void 0;
      break;
    case "notification":
      n = cpp(r.collapsedRows, e);
      break;
    default:
      break;
  }
  return n;
}
function zvS(t) {
  return t.kind === "toolPlaceholder" ? t.summaryToolCase === "createPlanToolCall" || t.label === "Create plan" : t.step.type === "tool-call" && t.step.toolCallVm.case === "createPlanToolCall";
}
function XIa(t) {
  return t.kind === "toolPlaceholder" ? t.summaryToolCase === "askQuestionToolCall" || t.label === "Ask question" : t.step.type === "tool-call" && t.step.toolCallVm.case === "askQuestionToolCall";
}
function QIa(t) {
  if (t.kind === "toolPlaceholder") return t.summaryToolCase === "mcpAuthToolCall" || t.label === "Authenticate MCP";
  const e = t.step.type === "tool-call" ? t.step.toolCallVm : void 0;
  return e?.case === "mcpAuthToolCall" || e?.case === "unrendered" && e.toolCase === "mcpAuthToolCall";
}
function j0n(t, e) {
  return t.kind === "assistantMarkdown" && (t.entry.standaloneInTurn === !0 || t.sourceIds.some(n => e?.has(n) === !0));
}
function XUr(t) {
  return t.kind === "human" && t.entry.message.eventNotification === !0;
}
function upp(t) {
  return t.kind === "subscriptionEvents" || VUr(t) || XUr(t);
}
function VvS(t, e) {
  return j0n(t, e) ? {
    kind: "standaloneAssistantMessage",
    row: t
  } : (t.kind === "activity" || t.kind === "toolPlaceholder") && (XIa(t.entry) || QIa(t.entry) || ZIa(t.entry) || JIa(t.entry) || t.entry.standaloneInTurn === !0) ? {
    kind: "keepVisibleAndBreakEpisode",
    row: t
  } : upp(t) ? {
    kind: "foldIntoWorkGroup",
    row: t
  } : {
    kind: "keepVisibleAndBreakEpisode",
    row: t
  };
}
function dpp(t) {
  return t.kind === "toolPlaceholder" ? t.summaryToolCase === "computerUseToolCall" || t.label === "Computer use" : t.step.type === "tool-call" && t.step.toolCallVm.case === "computerUseToolCall";
}
function ZIa(t) {
  return t.kind === "toolPlaceholder" ? t.summaryToolCase === "connectScmToolCall" || t.label === "Connect GitHub" : t.step.type === "tool-call" && t.step.toolCallVm.case === "connectScmToolCall";
}
function JIa(t) {
  if (t.kind === "toolPlaceholder") return t.summaryToolCase === "prManagementToolCall" || t.toolName === "pr_management" || t.label === "Manage PR";
  const e = t.step.type === "tool-call" ? t.step.toolCallVm : void 0;
  return e?.case === "unrendered" && e.toolCase === "prManagementToolCall";
}
function hpp(t) {
  const e = t.filter(n => !Zrt(n));
  return e.length === 1 ? e[0] : void 0;
}
function exa(t) {
  if (t.kind !== "activityGroup") return !1;
  const e = hpp(t.items);
  return e?.kind === "activity" && e.step.type === "thinking";
}
function ppp(t) {
  return t.kind === "activityGroup" && !t.isStreaming && t.items.length > 0 && t.items.every(KvS);
}
function KvS(t) {
  return t.kind === "activity" && t.step.type === "thinking" && t.step.status !== "generating" && t.step.parseHeaders !== !0;
}
function QUr(t) {
  for (let e = t.length - 1; e >= 0; e -= 1) if (t[e]?.kind === "assistantMarkdown") return e;
  return -1;
}
var kwe = L({
  "transcript-row-utils.js"() {
    "use strict";

    E(), app(), U0n();
  }
});
function YvS(t, e) {
  const n = [];
  let i;
  const r = ZvS(e),
    s = () => {
      i && (n.push(...fpp(i.lane, i.items)), i = void 0);
    },
    o = (a, l) => {
      const c = r === "all" ? ZUr : a;
      i && (r === "none" || i.lane !== c) && s(), i && i.items.length >= vpp && s(), i ?? (i = {
        lane: c,
        items: []
      }), i.items.push(l);
    };
  for (const a of t) switch (a.kind) {
    case "activity":
      {
        const l = a.lane ?? ZUr;
        if (YIa(a) || zvS(a) || XIa(a) || QIa(a) || dpp(a) || ZIa(a) || JIa(a) || a.standaloneInTurn === !0 || mpp(l, e)) {
          s(), n.push(gpp(a));
          break;
        }
        o(l, a);
        break;
      }
    case "toolPlaceholder":
      {
        const l = a.lane ?? ZUr;
        if (a.shouldRenderStandalone || YIa(a) || XIa(a) || QIa(a) || dpp(a) || ZIa(a) || JIa(a) || a.standaloneInTurn === !0 || mpp(l, e)) {
          s(), n.push({
            kind: "toolPlaceholder",
            rowId: `tool-placeholder:${a.id}`,
            entry: a,
            sourceIds: a.sourceIds
          });
          break;
        }
        o(l, a);
        break;
      }
    case "assistantMarkdown":
      {
        s(), n.push({
          kind: "assistantMarkdown",
          rowId: `assistant-markdown:${a.id}`,
          entry: a,
          sourceIds: a.sourceIds
        });
        break;
      }
    case "human":
      {
        s(), n.push({
          kind: "human",
          rowId: `human:${a.id}`,
          entry: a,
          sourceIds: a.sourceIds
        });
        break;
      }
    case "hostRow":
      {
        s(), n.push({
          kind: "hostRow",
          rowId: `host-row:${a.subtype}:${a.id}`,
          entry: a,
          sourceIds: a.sourceIds
        });
        break;
      }
    case "statusLine":
      {
        s(), n.push({
          kind: "statusLine",
          rowId: `status-line:${a.id}`,
          entry: a,
          sourceIds: a.sourceIds
        });
        break;
      }
    case "notification":
      {
        s(), n.push({
          kind: "notification",
          rowId: `notification:${a.id}`,
          entry: a,
          sourceIds: a.sourceIds,
          collapsedRows: []
        });
        break;
      }
    default:
      {
        const l = a;
        throw new Error(`Unhandled transcript entry kind: ${l}`);
      }
  }
  return s(), n;
}
function mpp(t, e) {
  switch (t) {
    case "fileChange":
      return !XvS(e);
    case "shell":
      return !QvS(e);
    case "browser":
    case "default":
    case "waiting":
      return !1;
    default:
      {
        const n = t;
        throw new Error(`Unhandled transcript activity lane: ${n}`);
      }
  }
}
function XvS(t) {
  return t === void 0 || xvi(t);
}
function QvS(t) {
  return t === void 0 || pCa(t);
}
function ZvS(t) {
  switch (t) {
    case "compact-all-grouped":
    case "compact-grouped":
      return "all";
    case "compact-shells":
    case "compact-ungrouped":
    case "detailed":
    case void 0:
      return "lane";
    default:
      {
        const e = t;
        throw new Error(`Unhandled conversation density: ${e}`);
      }
  }
}
function fpp(t, e) {
  if (e.length === 0) return [];
  const n = JvS(e);
  return n ? [e_S(n)] : [t_S({
    lane: t,
    items: [...e]
  })];
}
function JvS(t) {
  if (t.length > 1 && t.some(Zrt)) return;
  const e = hpp(t);
  if (e?.kind === "toolPlaceholder" || e?.kind === "activity" && e.step.type === "tool-call") return e;
}
function e_S(t) {
  return t.kind === "toolPlaceholder" ? {
    kind: "toolPlaceholder",
    rowId: `tool-placeholder:${t.id}`,
    entry: t,
    sourceIds: t.sourceIds
  } : gpp(t);
}
function gpp(t) {
  return {
    kind: "activity",
    rowId: `activity:${t.id}`,
    entry: t,
    sourceIds: t.sourceIds
  };
}
function t_S({
  lane: t,
  items: e
}) {
  const n = e[0];
  return {
    kind: "activityGroup",
    rowId: `activity-group:${t}:${n?.id ?? "empty"}`,
    lane: t,
    items: e,
    summaryItems: e,
    sourceIds: Swe(e),
    isStreaming: e.some(txa)
  };
}
function txa(t) {
  return t.kind === "toolPlaceholder" ? t.isStreaming === !0 : t.isStreaming === !0 ? !0 : t.step.status === "generating";
}
var ZUr,
  vpp,
  nxa = L({
    "activity-grouping.js"() {
      "use strict";

      E(), aHt(), kwe(), U0n(), ZUr = "default", vpp = 200;
    }
  });
import { jsx as I2e, jsxs as n_S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _pp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as JUr, useRef as ixa, useEffect as i_S } from "./react-runtime/react/esm-index-production.js";