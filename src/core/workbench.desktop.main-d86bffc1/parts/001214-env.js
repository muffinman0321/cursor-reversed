function env(e) {
  const t = lSt(7),
    {
      vm: n
    } = e;
  let i;
  return t[0] !== n.failureReason || t[1] !== n.gheApplication || t[2] !== n.githubRepo || t[3] !== n.instanceHost || t[4] !== n.providerLabel || t[5] !== n.state ? (i = DM(Iou, {
    failureReason: n.failureReason,
    gheApplication: n.gheApplication,
    githubRepo: n.githubRepo,
    instanceHost: n.instanceHost,
    providerLabel: n.providerLabel,
    state: n.state
  }), t[0] = n.failureReason, t[1] = n.gheApplication, t[2] = n.githubRepo, t[3] = n.instanceHost, t[4] = n.providerLabel, t[5] = n.state, t[6] = i) : i = t[6], i;
}
function tnv(e) {
  const t = lSt(9),
    {
      loading: n,
      startedAtMs: i,
      vm: r
    } = e,
    s = r.blockUntilMs,
    o = n && s !== void 0 && s > 0,
    a = ZOs(o),
    c = QOs(o, i);
  let l;
  t[0] !== c || t[1] !== n || t[2] !== a || t[3] !== r ? (l = N_e({
    vm: r,
    loading: n,
    nowMs: a,
    startedAtMs: c
  }), t[0] = c, t[1] = n, t[2] = a, t[3] = r, t[4] = l) : l = t[4];
  const u = l;
  let h;
  return t[5] !== u.action || t[6] !== u.details || t[7] !== n ? (h = DM(r0, {
    action: u.action,
    details: u.details,
    loading: n
  }), t[5] = u.action, t[6] = u.details, t[7] = n, t[8] = h) : h = t[8], h;
}
function nnv(e) {
  const t = lSt(19),
    {
      hasError: n,
      loading: i,
      onFileClick: r,
      onFileContextMenu: s,
      startedAtMs: o,
      vm: a
    } = e;
  let c;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== a ? (c = N_e({
    vm: a,
    loading: i,
    hasError: n,
    startedAtMs: o
  }), t[0] = n, t[1] = i, t[2] = o, t[3] = a, t[4] = c) : c = t[4];
  const l = c,
    u = a.path,
    h = a.displayRange;
  let p;
  t[5] !== h || t[6] !== i || t[7] !== r || t[8] !== u ? (p = !i && u !== void 0 && r ? () => r(u, h) : void 0, t[5] = h, t[6] = i, t[7] = r, t[8] = u, t[9] = p) : p = t[9];
  const g = p;
  let f;
  t[10] !== s || t[11] !== u ? (f = u !== void 0 && s ? b => s(b, u) : void 0, t[10] = s, t[11] = u, t[12] = f) : f = t[12];
  let v;
  return t[13] !== l.action || t[14] !== l.details || t[15] !== g || t[16] !== i || t[17] !== f ? (v = DM(r0, {
    action: l.action,
    details: l.details,
    loading: i,
    onClick: g,
    onContextMenu: f
  }), t[13] = l.action, t[14] = l.details, t[15] = g, t[16] = i, t[17] = f, t[18] = v) : v = t[18], v;
}
function dBi(e) {
  const t = lSt(21),
    {
      defaultExpanded: n,
      entry: i,
      hasError: r,
      loading: s,
      onFileClick: o,
      onNestedToolExpand: a,
      onUrlClick: c
    } = e;
  if (i.step.type !== "tool-call") return null;
  const {
    step: l
  } = i;
  let u;
  t[0] !== a || t[1] !== l.callId ? (u = a ? () => a(l.callId) : void 0, t[0] = a, t[1] = l.callId, t[2] = u) : u = t[2];
  let h;
  return t[3] !== n || t[4] !== r || t[5] !== s || t[6] !== o || t[7] !== c || t[8] !== l.approval || t[9] !== l.approvalReason || t[10] !== l.backgroundNudgeDelayMs || t[11] !== l.callId || t[12] !== l.editToolCallDisplay || t[13] !== l.mcpToolDisplay || t[14] !== l.onSendToBackground || t[15] !== l.showBackgroundNudge || t[16] !== l.startedAtMs || t[17] !== l.subagentConversation || t[18] !== l.toolCallVm || t[19] !== u ? (h = DM(Vsu, {
    approval: l.approval,
    approvalReason: l.approvalReason,
    backgroundNudgeDelayMs: l.backgroundNudgeDelayMs,
    callId: l.callId,
    defaultExpanded: n,
    editToolCallDisplay: l.editToolCallDisplay,
    mcpToolDisplay: l.mcpToolDisplay,
    hasError: r,
    loading: s,
    onFileClick: o,
    onNestedToolExpand: u,
    onSendToBackground: l.onSendToBackground,
    onUrlClick: c,
    showBackgroundNudge: l.showBackgroundNudge,
    showMcpToolDescription: !0,
    startedAtMs: l.startedAtMs,
    subagentConversation: l.subagentConversation,
    toolCallVm: l.toolCallVm
  }), t[3] = n, t[4] = r, t[5] = s, t[6] = o, t[7] = c, t[8] = l.approval, t[9] = l.approvalReason, t[10] = l.backgroundNudgeDelayMs, t[11] = l.callId, t[12] = l.editToolCallDisplay, t[13] = l.mcpToolDisplay, t[14] = l.onSendToBackground, t[15] = l.showBackgroundNudge, t[16] = l.startedAtMs, t[17] = l.subagentConversation, t[18] = l.toolCallVm, t[19] = u, t[20] = h) : h = t[20], h;
}
var jou = W({
  "AgentTranscriptToolCallView.js"() {
    "use strict";

    I(), yN(), sGf(), Fsu(), Byt(), Isu(), Yse(), Ksu(), X8t(), YFi(), xde(), Vev(), bev(), ctv(), JOs(), ptv(), xou(), Ltv(), Pou(), Uou(), Wou();
  }
});
function uJe(e) {
  return e.kind === "toolPlaceholder" && e.label === "UNSPECIFIED" && e.reason === "converted-placeholder" && e.shouldRenderStandalone !== !0 && e.summaryToolCase === void 0;
}
function inv(e) {
  return e.kind === "toolPlaceholder" && e.reason === "pending-approval";
}
var m7t = W({
  "transcript-types.js"() {
    "use strict";

    I();
  }
});
import { jsx as vFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rnv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Vou(e) {
  const t = rnv(10),
    {
      entry: n
    } = e;
  if (uJe(n)) return null;
  if (n.reason === "converted-placeholder") {
    let o;
    return t[0] !== n.isStreaming || t[1] !== n.label || t[2] !== n.labelNamesTool || t[3] !== n.toolName ? (o = n.labelNamesTool === !0 ? vFs(r0, {
      action: n.label,
      loading: n.isStreaming
    }) : vFs(r0, {
      action: "Tool call",
      details: n.toolName,
      loading: n.isStreaming
    }), t[0] = n.isStreaming, t[1] = n.label, t[2] = n.labelNamesTool, t[3] = n.toolName, t[4] = o) : o = t[4], o;
  }
  const i = n.detail ?? qou[n.reason],
    r = n.reason === "pending-approval" ? "dimmed" : "default";
  let s;
  return t[5] !== n.isStreaming || t[6] !== n.label || t[7] !== i || t[8] !== r ? (s = vFs(r0, {
    action: n.label,
    details: i,
    loading: n.isStreaming,
    tone: r
  }), t[5] = n.isStreaming, t[6] = n.label, t[7] = i, t[8] = r, t[9] = s) : s = t[9], s;
}
var qou,
  zou = W({
    "ToolPlaceholder.js"() {
      "use strict";

      I(), Yse(), m7t(), qou = {
        "converted-placeholder": "Renderer not migrated yet",
        "not-converted": "Tool data not converted yet",
        "unsupported-interactive": "Interactive renderer required",
        "pending-approval": ""
      };
    }
  }),
  Kou,
  You,
  Xou,
  _Fs,
  Zou,
  bFs,
  snv = W({
    "transcript-plane-tuning.js"() {
      "use strict";

      I(), Kou = 14, You = 4, Xou = 250, _Fs = 2, Zou = 2, bFs = 101;
    }
  });
function Pde(e) {
  const t = new Set();
  for (const n of e) for (const i of n.sourceIds) t.add(i);
  return [...t];
}
function hBi(e) {
  return e.kind === "assistantMarkdown" || e.kind === "activity" || e.kind === "activityGroup" || e.kind === "toolPlaceholder" || e.kind === "hostRow" || e.kind === "statusLine" || e.kind === "notification" || e.kind === "unreadDivider";
}
function HX(e) {
  return e.kind === "human" && e.entry.hidden === !0;
}
function F_e(e) {
  return e.kind === "human" && e.entry.steer === !0;
}
function onv(e) {
  return e?.kind === "human" && e.entry.message.eventNotification !== !0;
}
function pBi(e) {
  return e.kind === "human" || e.kind === "subscriptionEvents";
}
function anv(e) {
  return pBi(e) && !HX(e);
}
function mBi(e) {
  switch (e.kind) {
    case "activity":
      return e.entry.isStreaming === !0 || e.entry.step.status === "generating";
    case "activityGroup":
      return e.isStreaming === !0;
    case "assistantMarkdown":
      return e.entry.isStreaming === !0;
    case "toolPlaceholder":
      return e.entry.isStreaming === !0;
    case "statusLine":
      return e.entry.isStreaming === !0;
    case "tailStatus":
      return e.status.loading;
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
        const t = e;
        throw new Error(`Unhandled transcript row kind: ${t}`);
      }
  }
}
function yFs(e) {
  return e.kind === "toolPlaceholder" ? e.label === "Task" : e.step.type === "tool-call" && e.step.toolCallVm.case === "taskToolCall";
}
function cnv(e) {
  if (e.kind === "toolPlaceholder") return e.summaryToolCase === "communicateUpdateToolCall" ? e.summaryProgressStep : void 0;
  const t = e.step.type === "tool-call" ? e.step.toolCallVm : void 0;
  return t?.case === "unrendered" && t.toolCase === "communicateUpdateToolCall" ? t.detail : void 0;
}
function Qou(e, t) {
  let n;
  const i = r => {
    r.sourceIds.some(s => t?.has(s) === !0) || (n = cnv(r) ?? n);
  };
  for (const r of e) switch (r.kind) {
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
      n = Qou(r.collapsedRows, t);
      break;
    default:
      break;
  }
  return n;
}
function lnv(e) {
  return e.kind === "toolPlaceholder" ? e.summaryToolCase === "createPlanToolCall" || e.label === "Create plan" : e.step.type === "tool-call" && e.step.toolCallVm.case === "createPlanToolCall";
}
function SFs(e) {
  return e.kind === "toolPlaceholder" ? e.summaryToolCase === "askQuestionToolCall" || e.label === "Ask question" : e.step.type === "tool-call" && e.step.toolCallVm.case === "askQuestionToolCall";
}
function kFs(e) {
  if (e.kind === "toolPlaceholder") return e.summaryToolCase === "mcpAuthToolCall" || e.label === "Authenticate MCP";
  const t = e.step.type === "tool-call" ? e.step.toolCallVm : void 0;
  return t?.case === "mcpAuthToolCall" || t?.case === "unrendered" && t.toolCase === "mcpAuthToolCall";
}
function dAn(e, t) {
  return e.kind === "assistantMarkdown" && (e.entry.standaloneInTurn === !0 || e.sourceIds.some(n => t?.has(n) === !0));
}
function gBi(e) {
  return e.kind === "human" && e.entry.message.eventNotification === !0;
}
function Jou(e) {
  return e.kind === "subscriptionEvents" || hBi(e) || gBi(e);
}
function unv(e, t) {
  return dAn(e, t) ? {
    kind: "standaloneAssistantMessage",
    row: e
  } : (e.kind === "activity" || e.kind === "toolPlaceholder") && (SFs(e.entry) || kFs(e.entry) || wFs(e.entry) || CFs(e.entry) || e.entry.standaloneInTurn === !0) ? {
    kind: "keepVisibleAndBreakEpisode",
    row: e
  } : Jou(e) ? {
    kind: "foldIntoWorkGroup",
    row: e
  } : {
    kind: "keepVisibleAndBreakEpisode",
    row: e
  };
}
function eau(e) {
  return e.kind === "toolPlaceholder" ? e.summaryToolCase === "computerUseToolCall" || e.label === "Computer use" : e.step.type === "tool-call" && e.step.toolCallVm.case === "computerUseToolCall";
}
function wFs(e) {
  return e.kind === "toolPlaceholder" ? e.summaryToolCase === "connectScmToolCall" || e.label === "Connect GitHub" : e.step.type === "tool-call" && e.step.toolCallVm.case === "connectScmToolCall";
}
function CFs(e) {
  if (e.kind === "toolPlaceholder") return e.summaryToolCase === "prManagementToolCall" || e.toolName === "pr_management" || e.label === "Manage PR";
  const t = e.step.type === "tool-call" ? e.step.toolCallVm : void 0;
  return t?.case === "unrendered" && t.toolCase === "prManagementToolCall";
}
function tau(e) {
  const t = e.filter(n => !uJe(n));
  return t.length === 1 ? t[0] : void 0;
}
function nau(e) {
  if (e.kind !== "activityGroup") return !1;
  const t = tau(e.items);
  return t?.kind === "activity" && t.step.type === "thinking";
}
function iau(e) {
  return e.kind === "activityGroup" && !e.isStreaming && e.items.length > 0 && e.items.every(dnv);
}
function dnv(e) {
  return e.kind === "activity" && e.step.type === "thinking" && e.step.status !== "generating" && e.step.parseHeaders !== !0;
}
function fBi(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) if (e[t]?.kind === "assistantMarkdown") return t;
  return -1;
}
var Lde = W({
  "transcript-row-utils.js"() {
    "use strict";

    I(), m7t();
  }
});
function hnv(e, t) {
  const n = [];
  let i;
  const r = gnv(t),
    s = () => {
      i && (n.push(...fnv(i.lane, i.items)), i = void 0);
    },
    o = (a, c) => {
      const l = r === "all" ? vBi : a;
      i && (r === "none" || i.lane !== l) && s(), i && i.items.length >= aau && s(), i ?? (i = {
        lane: l,
        items: []
      }), i.items.push(c);
    };
  for (const a of e) switch (a.kind) {
    case "activity":
      {
        const c = a.lane ?? vBi;
        if (yFs(a) || lnv(a) || SFs(a) || kFs(a) || eau(a) || wFs(a) || CFs(a) || a.standaloneInTurn === !0 || rau(c, t)) {
          s(), n.push(sau(a));
          break;
        }
        o(c, a);
        break;
      }
    case "toolPlaceholder":
      {
        const c = a.lane ?? vBi;
        if (a.shouldRenderStandalone || yFs(a) || SFs(a) || kFs(a) || eau(a) || wFs(a) || CFs(a) || a.standaloneInTurn === !0 || rau(c, t)) {
          s(), n.push({
            kind: "toolPlaceholder",
            rowId: `tool-placeholder:${a.id}`,
            entry: a,
            sourceIds: a.sourceIds
          });
          break;
        }
        o(c, a);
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
        const c = a;
        throw new Error(`Unhandled transcript entry kind: ${c}`);
      }
  }
  return s(), n;
}
function rau(e, t) {
  switch (e) {
    case "fileChange":
      return !pnv(t);
    case "shell":
      return !mnv(t);
    case "browser":
    case "default":
    case "waiting":
      return !1;
    default:
      {
        const n = e;
        throw new Error(`Unhandled transcript activity lane: ${n}`);
      }
  }
}
function pnv(e) {
  return e === void 0 || LFi(e);
}
function mnv(e) {
  return e === void 0 || DJl(e);
}
function gnv(e) {
  switch (e) {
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
        const t = e;
        throw new Error(`Unhandled conversation density: ${t}`);
      }
  }
}
function fnv(e, t) {
  if (t.length === 0) return [];
  const n = vnv(t);
  return n ? [_nv(n)] : [bnv({
    lane: e,
    items: [...t]
  })];
}
function vnv(e) {
  if (e.length > 1 && e.some(uJe)) return;
  const t = tau(e);
  if (t?.kind === "toolPlaceholder" || t?.kind === "activity" && t.step.type === "tool-call") return t;
}
function _nv(e) {
  return e.kind === "toolPlaceholder" ? {
    kind: "toolPlaceholder",
    rowId: `tool-placeholder:${e.id}`,
    entry: e,
    sourceIds: e.sourceIds
  } : sau(e);
}
function sau(e) {
  return {
    kind: "activity",
    rowId: `activity:${e.id}`,
    entry: e,
    sourceIds: e.sourceIds
  };
}
function bnv({
  lane: e,
  items: t
}) {
  const n = t[0];
  return {
    kind: "activityGroup",
    rowId: `activity-group:${e}:${n?.id ?? "empty"}`,
    lane: e,
    items: t,
    summaryItems: t,
    sourceIds: Pde(t),
    isStreaming: t.some(oau)
  };
}
function oau(e) {
  return e.kind === "toolPlaceholder" ? e.isStreaming === !0 : e.isStreaming === !0 ? !0 : e.step.status === "generating";
}
var vBi,
  aau,
  cau = W({
    "activity-grouping.js"() {
      "use strict";

      I(), Nyt(), Lde(), m7t(), vBi = "default", aau = 200;
    }
  });
import { jsx as B_e, jsxs as ynv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lau } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _Bi, useRef as TFs, useEffect as Snv } from "./react-runtime/react/esm-index-production.js";
function knv(e) {
  const t = lau(77),
    {
      row: n,
      stepGap: i,
      control: r
    } = e,
    {
      isInternalMcpServer: s,
      onBeforeTranscriptDisclosureChange: o,
      loadActivityGroupFileChangeSummary: a
    } = HE(),
    [c, l] = _Bi(!1);
  let u;
  t[0] !== r || t[1] !== c || t[2] !== n ? (u = r?.isOpen(n) ?? c, t[0] = r, t[1] = c, t[2] = n, t[3] = u) : u = t[3];
  const h = u;
  let p;
  t[4] !== r || t[5] !== n ? (p = r?.isLoading?.(n) ?? !1, t[4] = r, t[5] = n, t[6] = p) : p = t[6];
  const g = p,
    f = TFs(null),
    v = TFs(null),
    b = TFs(null),
    [y, w] = _Bi(0);
  let E;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (E = Ht => {
    f.current !== Ht && (f.current = Ht, Ht && w(Mnv));
  }, t[7] = E) : E = t[7];
  const x = E;
  let A;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (A = Ht => {
    v.current !== Ht && (v.current = Ht, Ht && w(Rnv));
  }, t[8] = A) : A = t[8];
  const M = A;
  let D;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (D = Ht => {
    b.current !== Ht && (b.current = Ht, Ht && w(Anv));
  }, t[9] = D) : D = t[9];
  const L = D;
  let O;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    header: f,
    details: v,
    chevron: b
  }, t[10] = O) : O = t[10];
  const F = O,
    [H, B] = _Bi(void 0);
  let G;
  t[11] !== r || t[12] !== o || t[13] !== n ? (G = Ht => {
    if (r) {
      r.onOpenChange(n, Ht, o ?? xnv);
      return;
    }
    o?.(), l(Ht);
  }, t[11] = r, t[12] = o, t[13] = n, t[14] = G) : G = t[14];
  const j = G;
  let q;
  t[15] !== n.items ? (q = n.items.filter(Inv), t[15] = n.items, t[16] = q) : q = t[16];
  const z = q;
  let Y;
  t[17] !== n.summaryItems ? (Y = n.summaryItems?.filter(Env), t[17] = n.summaryItems, t[18] = Y) : Y = t[18];
  const Z = Y,
    X = Z && Z.length > 0 ? Z : z;
  let K;
  t[19] !== X ? (K = X.filter(Tnv), t[19] = X, t[20] = K) : K = t[20];
  const Q = K,
    te = X.length - Q.length;
  let ee;
  t[21] !== n.sourceIds || t[22] !== Q ? (ee = JSON.stringify({
    sourceIds: n.sourceIds,
    items: Q.map(Cnv)
  }), t[21] = n.sourceIds, t[22] = Q, t[23] = ee) : ee = t[23];
  const ne = ee;
  let oe;
  t[24] !== Q ? (oe = Nnv(Q), t[24] = Q, t[25] = oe) : oe = t[25];
  const ce = oe;
  let le;
  t[26] !== n.isActiveTail || t[27] !== n.items ? (le = n.isActiveTail === !0 || n.items.some(oau), t[26] = n.isActiveTail, t[27] = n.items, t[28] = le) : le = t[28];
  const ue = le;
  let de, pe;
  t[29] !== ne || t[30] !== ue || t[31] !== a || t[32] !== n.rowId || t[33] !== n.sourceIds ? (de = () => {
    if (ue || !a) return;
    let Ht = !1;
    const Pt = ne;
    return a(n.rowId, n.sourceIds).then(Kt => {
      !Ht && Kt !== void 0 && B({
        signature: Pt,
        summary: Kt
      });
    }, wnv), () => {
      Ht = !0;
    };
  }, pe = [ue, n.rowId, n.sourceIds, ne, a], t[29] = ne, t[30] = ue, t[31] = a, t[32] = n.rowId, t[33] = n.sourceIds, t[34] = de, t[35] = pe) : (de = t[34], pe = t[35]), Snv(de, pe);
  const fe = Fnv(Q, ce),
    me = ue && fe.isThinking === !0,
    Ce = fe.completedFileChangeStats ?? (H?.signature === ne ? H.summary.fileChangeStats : void 0),
    [ye, ke] = _Bi(void 0),
    Re = ye?.rowId === n.rowId ? ye.stats : void 0;
  Ce !== void 0 && (Re === void 0 || Re.additions !== Ce.additions || Re.deletions !== Ce.deletions) && ke({
    rowId: n.rowId,
    stats: Ce
  });
  const Ne = Ce ?? Re,
    Ke = fe.completedFileChangeStats ? fe.completedDetailsWithoutFileChangeStats : fe.completedDetails,
    qe = ce?.summary.mcpToolCalls ?? 0;
  let je;
  t[36] !== ce?.summary.mcpServers ? (je = ce?.summary.mcpServers ?? [], t[36] = ce?.summary.mcpServers, t[37] = je) : je = t[37];
  let it;
  if (t[38] !== s || t[39] !== je) {
    let Ht;
    t[41] !== s ? (Ht = Pt => !s?.(Pt.id), t[41] = s, t[42] = Ht) : Ht = t[42], it = je.filter(Ht), t[38] = s, t[39] = je, t[40] = it;
  } else it = t[40];
  const Ge = it,
    Xe = Lnv({
      displayInfo: fe,
      isStreaming: ue,
      pendingApprovalCount: te,
      hasSettledItems: Q.length > 0
    });
  let Be;
  t[43] !== te ? (Be = uau(te), t[43] = te, t[44] = Be) : Be = t[44];
  const dt = Be;
  let et;
  t[45] !== y || t[46] !== Ke || t[47] !== fe || t[48] !== Ne || t[49] !== Xe.action || t[50] !== Xe.showDetails || t[51] !== me || t[52] !== dt || t[53] !== Ge || t[54] !== qe ? (et = Xe.showDetails && !me ? B_e(Oev, {
    action: Xe.action,
    parts: fe.completedDetailParts,
    fallbackDetails: Ke,
    pendingText: dt,
    mcpServers: qe > 0 ? Ge : [],
    fileChangeStats: Ne,
    chromeRefs: F,
    chromeReadyVersion: y
  }) : void 0, t[45] = y, t[46] = Ke, t[47] = fe, t[48] = Ne, t[49] = Xe.action, t[50] = Xe.showDetails, t[51] = me, t[52] = dt, t[53] = Ge, t[54] = qe, t[55] = et) : et = t[55];
  const Qe = et;
  if (z.length === 0) return null;
  let lt;
  t[56] !== i ? (lt = i === void 0 ? void 0 : {
    "--step-gap": `${i}px`
  }, t[56] = i, t[57] = lt) : lt = t[57];
  const xe = lt;
  let rt;
  t[58] === Symbol.for("react.memo_cache_sentinel") ? (rt = qr({
    rootClass: "ui-step-group-collapsible agent-transcript-activity-group-collapsible",
    stylexStyles: bBi.groupCollapsible
  }), t[58] = rt) : rt = t[58];
  const Ue = rt;
  let mt;
  t[59] === Symbol.for("react.memo_cache_sentinel") ? (mt = Pn(iou), t[59] = mt) : mt = t[59];
  const at = mt;
  let Je;
  t[60] !== xe ? (Je = {
    ...at.style,
    ...xe
  }, t[60] = xe, t[61] = Je) : Je = t[61];
  const ht = me || g;
  let Ot;
  t[62] !== h || t[63] !== n.trailingPlanningStatus || t[64] !== z ? (Ot = h ? B_e(Dnv, {
    items: z,
    trailingPlanningStatus: n.trailingPlanningStatus
  }) : null, t[62] = h, t[63] = n.trailingPlanningStatus, t[64] = z, t[65] = Ot) : Ot = t[65];
  let Tt;
  t[66] !== Ue.className || t[67] !== j || t[68] !== Qe || t[69] !== Xe.action || t[70] !== h || t[71] !== ht || t[72] !== Ot ? (Tt = B_e(Qee, {
    action: Xe.action,
    className: Ue.className,
    details: Qe,
    detailsRef: M,
    expandable: !0,
    headerRef: x,
    loading: ht,
    open: h,
    onOpenChange: j,
    chevronRef: L,
    tabularNums: !0,
    tone: "muted",
    children: Ot
  }), t[66] = Ue.className, t[67] = j, t[68] = Qe, t[69] = Xe.action, t[70] = h, t[71] = ht, t[72] = Ot, t[73] = Tt) : Tt = t[73];
  let Wt;
  return t[74] !== Je || t[75] !== Tt ? (Wt = B_e("div", {
    children: B_e("div", {
      className: `ui-step-group-header ${at.className}`,
      style: Je,
      children: Tt
    })
  }), t[74] = Je, t[75] = Tt, t[76] = Wt) : Wt = t[76], Wt;
}
function wnv() {}
function Cnv(e) {
  return e.kind === "toolPlaceholder" ? {
    id: e.id,
    toolCase: e.summaryToolCase,
    path: e.summaryPath,
    additions: e.summaryEditLinesAdded,
    deletions: e.summaryEditLinesRemoved
  } : {
    id: e.id,
    kind: e.kind
  };
}
function Tnv(e) {
  return !inv(e);
}
function Env(e) {
  return !uJe(e);
}
function Inv(e) {
  return !uJe(e);
}
function xnv() {}
function Anv(e) {
  return e + 1;
}
function Rnv(e) {
  return e + 1;
}
function Mnv(e) {
  return e + 1;
}
function Dnv(e) {
  const t = lau(17),
    {
      items: n,
      trailingPlanningStatus: i
    } = e,
    {
      copyToClipboard: r
    } = HE(),
    s = P2s();
  let o;
  t[0] !== n ? (o = n.some(Pnv), t[0] = n, t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = qr({
    rootClass: "agent-transcript-activity-group",
    stylexStyles: bBi.group
  }), t[2] = c) : c = t[2];
  const l = c,
    u = l.className,
    h = l.style;
  let p;
  if (t[3] !== r || t[4] !== a || t[5] !== n || t[6] !== s) {
    let v;
    t[8] !== r || t[9] !== a || t[10] !== s ? (v = b => {
      if (b.kind === "toolPlaceholder") return B_e(Vou, {
        entry: b
      }, b.id);
      switch (b.step.type) {
        case "thinking":
          {
            if (!a) {
              const y = b.step.thinking?.trim();
              return y ? B_e(nB, {
                normalized: !0,
                isStreaming: b.isStreaming === !0 || b.step.status === "generating",
                copyText: r,
                ...s,
                stylexStyles: bBi.thinkingBody,
                children: y
              }, b.id) : null;
            }
            return B_e(Qtu, {
              durationMs: b.step.thinkingDurationMs,
              loading: b.isStreaming === !0 || b.step.status === "generating",
              parseHeaders: b.step.parseHeaders,
              thinking: b.step.thinking
            }, b.id);
          }
        case "tool-call":
          {
            const y = b.step.status === "generating",
              w = !y && (b.step.error === !0 || KQe(b.step.toolCallVm));
            return B_e("div", {
              "data-message-kind": "tool",
              "data-message-role": "ai",
              "data-tool-call-id": b.step.callId,
              "data-tool-has-error": w ? "true" : void 0,
              "data-tool-status": y ? "loading" : w ? "error" : "completed",
              children: B_e(Gou, {
                defaultExpanded: !1,
                entry: b
              })
            }, b.id);
          }
        default:
          {
            const y = b.step;
            throw new Error(`Unhandled transcript activity step: ${y}`);
          }
      }
    }, t[8] = r, t[9] = a, t[10] = s, t[11] = v) : v = t[11], p = n.map(v), t[3] = r, t[4] = a, t[5] = n, t[6] = s, t[7] = p;
  } else p = t[7];
  let g;
  t[12] !== i ? (g = i ? B_e(oFs, {
    status: i
  }) : null, t[12] = i, t[13] = g) : g = t[13];
  let f;
  return t[14] !== p || t[15] !== g ? (f = B_e(SOs, {
    children: ynv("div", {
      className: u,
      style: h,
      children: [p, g]
    })
  }), t[14] = p, t[15] = g, t[16] = f) : f = t[16], f;
}
function Pnv(e) {
  return e.kind === "activity" && e.step.type === "tool-call";
}
function hAn(e) {
  return e.items.some(t => !uJe(t));
}
function uau(e) {
  return e > 0 ? `${e} tool${e === 1 ? "" : "s"} pending` : void 0;
}
function Lnv({
  displayInfo: e,
  isStreaming: t,
  pendingApprovalCount: n,
  hasSettledItems: i
}) {
  const r = uau(n);
  return r !== void 0 && !i ? {
    action: r,
    showDetails: !1
  } : {
    action: t ? e.loadingAction : e.completedAction,
    showDetails: e.completedDetails !== void 0 || r !== void 0
  };
}
function Nnv(e) {
  const t = [];
  for (let n = 0; n < e.length; n += 1) {
    const i = e[n];
    if (i?.kind === "activity") t.push({
      index: n,
      step: i.step
    });else if (i?.kind === "toolPlaceholder") {
      const r = Onv(i);
      r && t.push({
        index: n,
        step: r
      });
    }
  }
  return t.length > 0 ? n2s(t) : void 0;
}
function Onv(e) {
  const t = e.summaryToolCase;
  if (!t) return;
  const n = e.id,
    i = {
      status: "pending"
    };
  let r, s;
  switch (t) {
    case "readToolCall":
      r = {
        case: "readToolCall",
        callId: n,
        outcome: i,
        path: e.summaryPath ?? ""
      };
      break;
    case "lsToolCall":
      r = {
        case: "lsToolCall",
        callId: n,
        outcome: i,
        path: e.summaryPath ?? ""
      };
      break;
    case "grepToolCall":
      r = {
        case: "grepToolCall",
        callId: n,
        outcome: i,
        pattern: "",
        path: e.summaryPath
      };
      break;
    case "shellToolCall":
      r = {
        case: "shellToolCall",
        callId: n,
        outcome: i,
        command: "",
        result: {
          resultCase: "none"
        }
      };
      break;
    case "mcpToolCall":
      r = {
        case: "mcpToolCall",
        callId: n,
        outcome: i,
        providerIdentifier: e.summaryMcpProviderIdentifier ?? "",
        toolName: e.summaryMcpToolName ?? "",
        rawName: e.summaryMcpName ?? ""
      };
      break;
    case "editToolCall":
      {
        if (e.summaryEditLinesAdded !== void 0 || e.summaryEditLinesRemoved !== void 0) {
          const a = e.summaryEditIsNewFile ? "" : "\0",
            c = (e.summaryEditLinesAdded ?? 0) === 0 && (e.summaryEditLinesRemoved ?? 0) === 0;
          r = {
            case: "editToolCall",
            callId: n,
            outcome: {
              status: "settled",
              resultCase: "success"
            },
            path: e.summaryPath ?? "",
            argsPath: e.summaryPath,
            beforeContent: a,
            linesAdded: e.summaryEditLinesAdded ?? 0,
            linesRemoved: e.summaryEditLinesRemoved ?? 0,
            isNewFile: e.summaryEditIsNewFile === !0
          }, c && (s = {
            precomputedDiff: {
              lines: [],
              hasChanges: !1
            }
          });
        } else r = {
          case: "editToolCall",
          callId: n,
          outcome: i,
          path: e.summaryPath ?? "",
          argsPath: e.summaryPath,
          isNewFile: !1
        };
        break;
      }
    case "deleteToolCall":
      r = {
        case: "deleteToolCall",
        callId: n,
        outcome: {
          status: "settled",
          resultCase: "success"
        },
        path: e.summaryPath ?? "",
        argsPath: e.summaryPath
      };
      break;
    default:
      r = {
        case: "unrendered",
        callId: n,
        outcome: i,
        toolCase: t
      };
      break;
  }
  return {
    type: "tool-call",
    callId: n,
    toolCallVm: r,
    status: e.isStreaming === !0 ? "generating" : "none",
    ...(s !== void 0 ? {
      editToolCallDisplay: s
    } : {})
  };
}
function Fnv(e, t) {
  if (t) return snu(t);
  const n = e.length;
  return {
    loadingAction: "Running",
    completedAction: "Ran",
    completedDetails: `${n} tool${n === 1 ? "" : "s"}`
  };
}
var bBi,
  pAn = W({
    "AgentTranscriptActivityGroup.js"() {
      "use strict";

      I(), Ac(), yN(), c3i(), U2s(), Byt(), F2s(), xde(), Uev(), aFs(), jou(), COs(), zou(), m7t(), cau(), yh(), P_e(), xX(), bBi = {
        group: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-lwqa1o",
          "--ui-collapsible-content-gap": "ui-1y2xu63",
          $$css: !0
        },
        groupCollapsible: {
          "--ui-collapsible-content-gap": "ui-1n2jpqa",
          $$css: !0
        },
        thinkingBody: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        }
      };
    }
  });
import { jsxs as Bnv, jsx as mAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as Unv, useRef as dau, useLayoutEffect as $nv } from "./react-runtime/react/esm-index-production.js";
function Hnv({
  contentKey: e,
  queuedBehind: t,
  reason: n,
  hideReasonWhenAllowlistMode: i,
  reasonTrailing: r,
  children: s
}) {
  const [o, a] = Unv(null),
    c = dau({
      key: e,
      node: s
    });
  c.current.key === e && (c.current = {
    key: e,
    node: s
  });
  const l = dau(e);
  $nv(() => {
    c.current.key !== e && (a(c.current), c.current = {
      key: e,
      node: s
    });
  }, [e, s]);
  const u = Bnv("div", {
    className: "ui-1n2onr6 ui-11gwrf7",
    children: [t > 0 && mAn("div", {
      "data-approval-stack-silhouette": !0,
      "aria-hidden": !0,
      className: "ui-10l6tqk ui-10a8y8t ui-1ja2u2z ui-aw8jom ui-1seluem ui-1dp6rp6 ui-197sbye ui-m93sqd ui-178xt8z ui-13fuv20 ui-2kampu ui-s1s249 ui-32b0ac ui-hnkhp4 ui-so031l ui-1q0q8m5 ui-1jfuf7k ui-e0pwq ui-19ypqd9 ui-1l09f48 ui-1m7fhj7 ui-47corl ui-5z35rl ui-1aquc0h ui-w6taxk ui-rmiu4m ui-skzprw"
    }), mAn("div", {
      ...{
        0: {
          className: "ui-1n2onr6 ui-1vjfegm"
        },
        1: {
          className: "ui-1n2onr6 ui-1vjfegm ui-11vnxp7 ui-1aquc0h ui-w6taxk ui-rmiu4m ui-1u6ievf ui-1dp6rp6"
        }
      }[(e !== l.current) << 0],
      children: s
    }, e), o && mAn("div", {
      "data-approval-stack-exit": !0,
      "aria-hidden": !0,
      onAnimationEnd: h => {
        h.target === h.currentTarget && a(null);
      },
      className: "ui-10l6tqk ui-17y0mx6 ui-13vifvy ui-htitgo ui-47corl ui-z8vfuv ui-xt8cka ui-llfotl ui-rmiu4m ui-1u6ievf",
      children: o.node
    }, o.key)]
  });
  return mAn("div", {
    "data-approval-stack": !0,
    className: "ui-euugli ui-198po50 ui-1y1aw1k",
    children: n === void 0 ? u : mAn(_Os, {
      reason: n,
      hideWhenAllowlistMode: i,
      trailing: r,
      children: u
    })
  });
}
var Wnv = W({
  "AgentTranscriptApprovalStack.js"() {
    "use strict";

    I(), Uxn();
  }
});
import { jsx as hau, Fragment as Gnv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jnv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as pau, useRef as Vnv, useLayoutEffect as qnv } from "./react-runtime/react/esm-index-production.js";
function znv(e) {
  const t = e.closest("[data-reveal-ready]");
  return t === null ? !0 : t.getAttribute("data-reveal-ready") === "true";
}
function mau(e) {
  const t = jnv(12),
    {
      enter: n,
      onEntered: i,
      children: r
    } = e,
    [s] = pau(n),
    [o, a] = pau(!1),
    c = Vnv(null);
  let l, u;
  if (t[0] !== s ? (l = () => {
    if (!s) return;
    const v = c.current;
    if (v === null) return;
    const b = () => znv(v) ? (a(!0), !0) : !1;
    if (b()) return;
    const y = v.closest("[data-reveal-ready]");
    if (y === null) {
      a(!0);
      return;
    }
    const w = new MutationObserver(() => {
      b() && w.disconnect();
    });
    return w.observe(y, {
      attributes: !0,
      attributeFilter: ["data-reveal-ready"]
    }), () => {
      w.disconnect();
    };
  }, u = [s], t[0] = s, t[1] = l, t[2] = u) : (l = t[1], u = t[2]), qnv(l, u), !s) {
    let v;
    return t[3] !== r ? (v = hau(Gnv, {
      children: r
    }), t[3] = r, t[4] = v) : v = t[4], v;
  }
  let h;
  t[5] !== i ? (h = v => {
    v.target === v.currentTarget && i?.();
  }, t[5] = i, t[6] = h) : h = t[6];
  let p;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "ui-g01cxk"
    },
    1: {
      className: "ui-1xbrt40 ui-1aquc0h ui-1shwlz2 ui-rmiu4m ui-1u6ievf"
    }
  }, t[7] = p) : p = t[7];
  const g = p[!!o << 0];
  let f;
  return t[8] !== r || t[9] !== h || t[10] !== g ? (f = hau("div", {
    ref: c,
    onAnimationStart: h,
    ...g,
    children: r
  }), t[8] = r, t[9] = h, t[10] = g, t[11] = f) : f = t[11], f;
}
var Knv = W({
  "AgentTranscriptEnter.js"() {
    "use strict";

    I();
  }
});
import { jsx as yPe, jsxs as Ynv, Fragment as Xnv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gau } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Znv } from "./react-runtime/react/esm-index-production.js";
function fau(e) {
  const t = gau(7),
    {
      attachments: n,
      onOpen: i
    } = e;
  if (n.length === 0) return null;
  let r;
  if (t[0] !== n || t[1] !== i) {
    let o;
    t[3] !== i ? (o = (a, c) => yPe(Qnv, {
      attachment: a,
      onOpen: i === void 0 ? void 0 : () => i(c)
    }, a.id), t[3] = i, t[4] = o) : o = t[4], r = n.map(o), t[0] = n, t[1] = i, t[2] = r;
  } else r = t[2];
  let s;
  return t[5] !== r ? (s = yPe("div", {
    className: "ui-h8yej3 ui-10w6t97 ui-r9ek0c ui-b3r6kr",
    "data-transcript-adjunct": "attachmentStrip",
    children: yPe("div", {
      className: "ui-78zum5 ui-167g77z ui-5yr21d ui-h8yej3 ui-w2csxc ui-10wlt62 ui-1rohswg",
      children: r
    })
  }), t[5] = r, t[6] = s) : s = t[6], s;
}