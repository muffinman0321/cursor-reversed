function E8r({
  message: t,
  copyText: e,
  isStreaming: n,
  allowMermaid: i = !1
}) {
  const r = VI(),
    s = e ?? r.copyToClipboard,
    o = r.onTableContextMenu,
    a = r.assistantMarkdownComponents,
    l = r.preprocessAssistantMarkdown,
    c = uap(() => a && l ? l(t) : t, [a, t, l]),
    u = r.onPromptButtonSubmit !== void 0,
    d = uap(() => u ? {
      ...a,
      ...w8r()
    } : a, [a, u]),
    h = fTa(),
    p = dap((g, _) => {
      o?.(g.nativeEvent, _);
    }, [o]),
    f = dap(g => {
      r.onFileClick?.(g.filePath, g.startLine !== void 0 ? {
        startLine: g.startLine,
        endLine: g.endLine
      } : void 0);
    }, [r.onFileClick]);
  return t ? cap("div", {
    style: {
      "--conversation-font-size": "var(--conversation-text-font-size)",
      color: "inherit",
      userSelect: "text"
    },
    children: cap(hT, {
      allowHtml: !0,
      allowMath: !0,
      allowMermaid: i,
      codeBlockWordWrap: r.codeBlockWordWrap,
      copyText: s,
      customComponents: d,
      decorateInlineCode: r.assistantInlineCode?.decorateInlineCode,
      isStreaming: n,
      shouldFade: n,
      lineTokenizer: r.lineTokenizer,
      plugins: r.assistantMarkdownPlugins,
      ...h,
      onCitationClick: r.onCitationClick,
      onCodeBlockClick: r.onFileClick ? f : void 0,
      onInlineCodeClick: r.assistantInlineCode?.onInlineCodeClick,
      onInlineCodeClickResolved: r.assistantInlineCode?.onInlineCodeClickResolved,
      onLinkIntent: r.onLinkIntent,
      onTableContextMenu: o ? p : void 0,
      renderCodeBlock: r.renderAssistantCodeBlock,
      resolveInlineCodeTarget: r.assistantInlineCode?.resolveInlineCodeTarget,
      children: c
    })
  }) : null;
}
var gTa,
  vTa,
  pap,
  map,
  I8r,
  fap,
  gap,
  vap,
  Wvi = L({
    "AssistantMessage.js"() {
      "use strict";

      E(), yO(), dTa(), zz(), gTa = /^(?:file|vscode-remote|vscode-userdata):/iu, vTa = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_-]+|[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)$/u, pap = /^(?:[^\\/\s]+[\\/])+[^\\/\s]+$/u, map = /^(?:mdc:|\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/u, I8r = /^(?:https?|mailto|tel|ftp|ftps|ssh|git|github|gitlab|bitbucket|slack|teams):/iu, fap = /^vscode(?:-insiders)?:/iu, gap = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/iu, vap = /:(\d+)(?:\s*-\s*(\d+))?$/u;
    }
  });
import { jsx as x8r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _ap() {
  return yap.base;
}
function bap(t) {
  const e = t.match(Sap);
  if (e) return e[1]?.trim() ?? null;
  const n = t.match(kap);
  return n ? n[1]?.trim() ?? null : null;
}
function A8r(t) {
  const e = t.trim();
  if (!e) return {
    title: "",
    hasBodyContent: !1,
    headerCount: 0
  };
  let n = "",
    i = !1,
    r = 0;
  for (const s of e.split(`
`)) {
    const o = s.trim();
    if (!o) continue;
    const a = bap(o);
    a ? (n = a, r++) : i = !0;
  }
  return {
    title: n,
    hasBodyContent: i,
    headerCount: r
  };
}
function KcS(t) {
  const e = t.split(`
`);
  let n = 0;
  for (; n < e.length && !e[n].trim();) n++;
  return n >= e.length ? t : bap(e[n].trim()) !== null ? e.slice(n + 1).join(`
`).trimStart() : t;
}
function _Ta({
  seconds: t,
  durationMs: e,
  parseHeaders: n = !1,
  headerTitle: i = ""
}) {
  const r = n && i.length > 0;
  return e !== void 0 && e > 0 && e < 500 ? n ? void 0 : "briefly" : r ? t > 0 ? `${t}s` : e !== void 0 && e > 0 ? `${(e / 1e3).toFixed(1)}s` : void 0 : e !== void 0 && e > 0 && t === 0 ? `${(e / 1e3).toFixed(1)}s` : t > 0 ? `${t}s` : "briefly";
}
function bTa(t) {
  const e = VcS(43),
    {
      thinking: n,
      durationMs: i,
      loading: r,
      parseHeaders: s,
      copyText: o
    } = t,
    a = r === void 0 ? !1 : r,
    l = s === void 0 ? !1 : s,
    c = VI(),
    u = o ?? c.copyToClipboard,
    d = fTa();
  let h, p, f, g, _, b;
  if (e[0] !== i || e[1] !== l || e[2] !== n) {
    const z = i !== void 0 ? Math.round(i / 1e3) : 0;
    let K;
    e[9] !== n ? (K = n && n.trim().length > 0, e[9] = n, e[10] = K) : K = e[10], p = !!K;
    const {
      title: G,
      hasBodyContent: Y,
      headerCount: Q
    } = p ? A8r(n) : {
      title: "",
      hasBodyContent: !1,
      headerCount: 0
    };
    f = Q;
    const X = l && G.length > 0;
    g = G.length > 0 && !Y, _ = g || X, h = _ ? G : "Thought", b = _Ta({
      seconds: z,
      durationMs: i,
      parseHeaders: _,
      headerTitle: G
    }), e[0] = i, e[1] = l, e[2] = n, e[3] = h, e[4] = p, e[5] = f, e[6] = g, e[7] = _, e[8] = b;
  } else h = e[3], p = e[4], f = e[5], g = e[6], _ = e[7], b = e[8];
  const y = b,
    S = g ? !1 : p;
  let k;
  e[11] !== f || e[12] !== _ || e[13] !== n ? (k = _ && f === 1 ? KcS(n) : n, e[11] = f, e[12] = _, e[13] = n, e[14] = k) : k = e[14];
  const w = k,
    [T, I] = $he(!1),
    [A, P] = $he(!1);
  let M;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (M = yr({
    rootClass: "ui-thinking-collapsible",
    stylexStyles: null
  }), e[15] = M) : M = e[15];
  const N = M;
  let O;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (O = yn(_ap()), e[16] = O) : O = e[16];
  const U = O;
  if (a) {
    const z = p,
      K = z && !T;
    let G;
    e[17] !== I ? (G = X => {
      I(!X);
    }, e[17] = I, e[18] = G) : G = e[18];
    let Y;
    e[19] !== u || e[20] !== d || e[21] !== K || e[22] !== n ? (Y = K && n && x8r(hT, {
      normalized: !0,
      isStreaming: !0,
      shouldFade: !0,
      copyText: u,
      ...d,
      className: U.className,
      style: U.style,
      children: n
    }), e[19] = u, e[20] = d, e[21] = K, e[22] = n, e[23] = Y) : Y = e[23];
    let Q;
    return e[24] !== z || e[25] !== K || e[26] !== G || e[27] !== Y ? (Q = x8r(ZY, {
      className: N.className,
      action: "Thinking",
      expandable: z,
      open: K,
      onOpenChange: G,
      loading: !0,
      children: Y
    }), e[24] = z, e[25] = K, e[26] = G, e[27] = Y, e[28] = Q) : Q = e[28], Q;
  }
  const j = S && A;
  let $;
  e[29] !== P ? ($ = z => {
    P(z);
  }, e[29] = P, e[30] = $) : $ = e[30];
  let H;
  e[31] !== w || e[32] !== u || e[33] !== S || e[34] !== d ? (H = S && w && x8r(hT, {
    normalized: !0,
    isStreaming: !1,
    copyText: u,
    ...d,
    className: U.className,
    style: U.style,
    children: w
  }), e[31] = w, e[32] = u, e[33] = S, e[34] = d, e[35] = H) : H = e[35];
  let W;
  return e[36] !== h || e[37] !== y || e[38] !== S || e[39] !== j || e[40] !== $ || e[41] !== H ? (W = x8r(ZY, {
    className: N.className,
    action: h,
    details: y,
    expandable: S,
    open: j,
    onOpenChange: $,
    children: H
  }), e[36] = h, e[37] = y, e[38] = S, e[39] = j, e[40] = $, e[41] = H, e[42] = W) : W = e[42], W;
}
var yap,
  Sap,
  kap,
  R8r = L({
    "ThinkingLine.js"() {
      "use strict";

      E(), Za(), yO(), Wvi(), w2e(), Zu(), zz(), pwe(), yap = {
        base: {
          kSiTet: "ui-byyjgo",
          kdPGCM: "ui-13epnph",
          $$css: !0
        }
      }, Sap = /^\*\*(.+?)\*\*$/, kap = /^#{1,6}\s+(.+)$/;
    }
  });
function YcS(t) {
  const e = [...Tap(t).map(r => r.text), ...Iap(t), ...Eap(t)],
    n = t.edits ?? 0;
  n > 0 && e.push(`edited ${n} file${n === 1 ? "" : "s"}`);
  const i = t.deletes ?? 0;
  return i > 0 && e.push(`${i} delete${i === 1 ? "" : "s"}`), e.push(...xap(t)), e;
}
function wap(t, e, n) {
  return e && t.length === 1 && t[0] ? t[0] : n(t.length);
}
function Cap(t) {
  return `${t} tool${t === 1 ? "" : "s"}`;
}
function Tap(t, e = !1, n = !1) {
  const i = [];
  if (t.directories.length > 0 && i.push({
    kind: "text",
    text: wap(t.directories, n && i.length === 0, o => `${o} director${o === 1 ? "y" : "ies"}`)
  }), t.files.length > 0) {
    const o = n && i.length === 0 && t.files.length === 1 && t.files[0] !== void 0;
    i.push({
      kind: "file",
      text: wap(t.files, o, a => `${a} file${a === 1 ? "" : "s"}`),
      compactText: o ? "1 file" : void 0
    });
  }
  t.searches > 0 && i.push({
    kind: "text",
    text: `${t.searches} search${t.searches === 1 ? "" : "es"}`
  }), t.fetches > 0 && i.push({
    kind: "text",
    text: `${t.fetches} fetch${t.fetches === 1 ? "" : "es"}`
  }), t.lints > 0 && i.push({
    kind: "text",
    text: "lints"
  });
  const r = t.mcpToolCalls ?? 0;
  r > 0 && i.push({
    kind: "mcpTools",
    text: Cap(r),
    toolCount: r
  });
  const s = t.browserActions ?? 0;
  if (s > 0 && i.push({
    kind: "text",
    text: `${s} browser action${s === 1 ? "" : "s"}`
  }), e && i.length > 0) {
    const o = i[0];
    o !== void 0 && (i[0] = {
      ...o,
      text: `explored ${o.text}`,
      ...("compactText" in o && o.compactText !== void 0 ? {
        compactText: `explored ${o.compactText}`
      } : {})
    });
  }
  return i;
}
function Eap(t) {
  if (t.commands === 0) return [];
  const e = t.commands;
  return [`ran ${e} command${e === 1 ? "" : "s"}`];
}
function Iap(t) {
  const e = t.images ?? 0;
  return e === 0 ? [] : [`${e} image${e === 1 ? "" : "s"}`];
}
function xap(t) {
  const e = t.taskCalls ?? 0;
  return e === 0 ? [] : [`${e} agent${e === 1 ? "" : "s"}`];
}
function Aap(t) {
  const e = t.fileChangeStats;
  if (!e || e.additions === 0 && e.deletions === 0) return;
  const n = [];
  return e.additions > 0 && n.push(`+${e.additions}`), e.deletions > 0 && n.push(`-${e.deletions}`), n.join(" ");
}
function XcS(t) {
  const e = new Map();
  for (const s of t.steps) {
    if (s.step.type !== "tool-call") continue;
    const o = s.step.toolCallVm;
    if (o.case !== "awaitToolCall") continue;
    const a = o.taskId?.trim() ?? "";
    if (a.length === 0) continue;
    const l = o.awaitOutcome.awaitCase === "complete" ? "complete" : "active";
    e.set(a, l);
  }
  const n = [...e.values()],
    i = n.filter(s => s === "complete").length,
    r = n.length - i;
  return {
    jobCount: e.size,
    completeCount: i,
    activeCount: r
  };
}
function Rap({
  jobCount: t,
  completeCount: e,
  activeCount: n
}) {
  const r = [`background ${t === 1 ? "task" : "tasks"}`];
  return e > 0 && r.push(`${e} complete`), n > 0 && r.push(`${n} active`), {
    completedAction: "Monitored",
    completedDetails: r.join(", ")
  };
}
function Pap(t) {
  const e = t.trim();
  if (!e) return "";
  const {
    title: n,
    hasBodyContent: i,
    headerCount: r
  } = A8r(e);
  return r === 1 && !i && n.trim().length > 0 ? n.trim() : e;
}
function QcS(t) {
  for (let e = t.steps.length - 1; e >= 0; e--) {
    const n = t.steps[e];
    if (n.step.type !== "thinking") continue;
    const i = n.step.thinking.split(`
`);
    for (let r = i.length - 1; r >= 0; r--) {
      const s = Pap(i[r] ?? "");
      if (s.length > 0) return s;
    }
  }
}
function Dap({
  group: t,
  showSimulatedThinking: e,
  simulatedThinkingMessage: n
}) {
  if (!e) return !1;
  if (!t.steps.every(o => o.step.type !== "tool-call")) return !0;
  const r = Pap(n ?? P8r);
  if (r.length === 0) return !0;
  const s = QcS(t);
  return s ? s.toLocaleLowerCase() !== r.toLocaleLowerCase() : !0;
}
function ZcS(t) {
  return t.step.type === "tool-call";
}
function JcS(t, e) {
  if (e.length > 0) return;
  const n = t.thinkingDurationMs ? Math.round(t.thinkingDurationMs / 1e3) : 0,
    i = t.steps.filter(f => f.step.type === "thinking"),
    r = i.some(f => f.step.parseHeaders === !0),
    s = i.map(f => f.step.thinking).join(`
`),
    {
      title: o,
      hasBodyContent: a
    } = A8r(s),
    l = o.length > 0 && !a,
    c = l || r && o.length > 0,
    u = c ? o : "Thought",
    d = _Ta({
      seconds: n,
      durationMs: t.thinkingDurationMs,
      parseHeaders: c,
      headerTitle: o
    }),
    h = t.steps.some(f => f.step.type !== "thinking"),
    p = s.trim().length > 0;
  return {
    loadingAction: "Thinking",
    completedAction: u,
    completedDetails: d,
    isHeaderOnly: l,
    expandable: h || !l && p,
    isThinking: !0
  };
}
function euS(t, e) {
  const n = e.filter(r => LCa(r.step)).length;
  if (n === 0 || n !== e.length) return;
  const i = t.summary.browserActions ?? e.length;
  return {
    loadingAction: "Running",
    completedAction: "Ran",
    completedDetails: `${i} browser action${i === 1 ? "" : "s"}`,
    isHeaderOnly: !1,
    expandable: !0
  };
}
function tuS(t) {
  if ((t.summary.waitingActions ?? 0) <= 0) return;
  const {
      jobCount: e,
      completeCount: n,
      activeCount: i
    } = XcS(t),
    r = Rap({
      jobCount: e,
      completeCount: n,
      activeCount: i
    });
  return {
    loadingAction: `Monitoring background ${e === 1 ? "task" : "tasks"}`,
    completedAction: r.completedAction,
    completedDetails: r.completedDetails,
    isHeaderOnly: !1,
    expandable: !0
  };
}
function Nap(t) {
  return t.step.toolCallVm.case === "editToolCall" || t.step.toolCallVm.case === "deleteToolCall";
}
function nuS(t) {
  if (t.length === 0) return;
  const e = [];
  let n = !1;
  for (const o of t) {
    const a = o.step.toolCallVm,
      l = Ovi(a);
    if (l === void 0 || (e.push(l), a.case !== "editToolCall" && a.case !== "deleteToolCall")) return;
    n || (n = a.outcome.resultCase === "success");
  }
  const i = e.includes("update") ? "update" : "delete",
    r = kCa({
      kind: i,
      loading: !0,
      hasError: !1
    }),
    s = kCa({
      kind: i,
      loading: !1,
      hasError: !n
    });
  return {
    loadingAction: r.action,
    completedAction: s.action,
    completedDetails: s.details || void 0,
    isHeaderOnly: !1,
    expandable: !0
  };
}
function iuS(t, e) {
  const n = t.edits ?? 0,
    i = t.deletes ?? 0;
  if (n > 0) {
    const r = Lvi({
      toolCase: "editToolCall",
      isNewFile: e
    });
    return {
      loadingAction: r.loading,
      completedAction: r.completed,
      fileCount: n + i
    };
  }
  if (i > 0) {
    const r = jCa("deleteToolCall");
    return {
      loadingAction: r.loading,
      completedAction: r.completed,
      fileCount: i
    };
  }
}
function ruS(t, e) {
  const n = [];
  if (e !== void 0) {
    const o = t.fileChangeFiles?.length === 1 ? t.fileChangeFiles[0] : void 0;
    n.push({
      kind: "file",
      text: o ?? `${e} file${e === 1 ? "" : "s"}`,
      compactText: o !== void 0 ? "1 file" : void 0
    });
  }
  n.push(...Tap(t, e !== void 0, n.length === 0), ...Iap(t).map(o => ({
    kind: "text",
    text: o
  })), ...Eap(t).map(o => ({
    kind: "text",
    text: o
  })), ...xap(t).map(o => ({
    kind: "text",
    text: o
  })));
  const i = n.length > 0 ? n.map(o => o.text).join(", ") : void 0,
    r = n.length > 0 ? n : void 0,
    s = Aap(t);
  return s ? {
    completedDetails: i ? `${i} ${s}` : s,
    completedDetailsWithoutFileChangeStats: i,
    completedDetailParts: r,
    completedFileChangeStats: t.fileChangeStats
  } : {
    completedDetails: i,
    completedDetailParts: r
  };
}
function suS(t) {
  const e = t?.step.toolCallVm;
  if (e?.case !== "shellToolCall") return;
  const n = e.description?.trim();
  return n ? r8r(n) : void 0;
}
function ouS(t, e) {
  if (t.summary.commands > 0 && t.summary.commands === e.length) {
    const u = t.summary.commands;
    return {
      loadingAction: "Running",
      completedAction: "Ran",
      completedDetails: (u === 1 ? suS(e[0]) : void 0) ?? `${u} command${u === 1 ? "" : "s"}`,
      isHeaderOnly: !1,
      expandable: !0
    };
  }
  const i = t.summary.images ?? 0;
  if (i > 0 && i === e.length) return {
    loadingAction: "Generating",
    completedAction: "Generated",
    completedDetails: `${i} image${i === 1 ? "" : "s"}`,
    isHeaderOnly: !1,
    expandable: !0
  };
  const s = e.filter(Nap),
    o = s.length === 1 ? s[0].step.toolCallVm : void 0,
    a = o?.case === "editToolCall" && o.isNewFile,
    l = iuS(t.summary, a);
  return e.length > 0 && e.every(Nap) && l === void 0 ? {
    loadingAction: "Deleting",
    completedAction: "Delete",
    completedDetails: "attempted",
    isHeaderOnly: !1,
    expandable: !0
  } : {
    loadingAction: l?.loadingAction ?? "Exploring",
    completedAction: l?.completedAction ?? "Explored",
    ...ruS(t.summary, l?.fileCount),
    isHeaderOnly: !1,
    expandable: !0
  };
}
function yTa(t) {
  const e = t.steps.filter(ZcS);
  return JcS(t, e) ?? euS(t, e) ?? tuS(t) ?? nuS(e) ?? ouS(t, e);
}
var P8r,
  STa,
  kTa = L({
    "step-group-display.js"() {
      "use strict";

      E(), msp(), o8r(), hHt(), R8r(), pHt(), E_e(), P8r = "Planning next moves", STa = "Wrapping up";
    }
  });
function M8r(t, e, n) {
  return t.mode !== e ? !1 : t.sandboxBacked !== void 0 ? t.sandboxBacked === n : !0;
}
function wTa(t) {
  return t === "skipped" || t === "rejected" || t === "cancelled";
}
var t0,
  u0n = L({
    "tool-approval-types.js"() {
      "use strict";

      E(), t0 = (t => (t.ASK_EVERY_TIME = "ask_every_time", t.USE_ALLOWLIST = "use_allowlist", t.SMART_AUTO = "smart_auto", t.RUN_EVERYTHING = "run_everything", t))(t0 || {});
    }
  });
function auS(t) {
  return t.toolCallVm.case === "shellToolCall" && wTa(t.approval?.status);
}
function luS(t) {
  return t.approval?.status === "pending" && (t.toolCallVm.case === "editToolCall" || t.toolCallVm.case === "deleteToolCall");
}
function cuS(t, e) {
  if (Ovi(t)) return "text";
  switch (t.case) {
    case "editToolCall":
    case "deleteToolCall":
      return dCa(e) ? "text" : t.outcome.resultCase === "success" ? "block" : "text";
    case "shellToolCall":
      return hCa(e) ? "text" : "block";
    case "taskToolCall":
      return "text";
    default:
      return "text";
  }
}
function Lap(t, e = "detailed") {
  return t.type !== "tool-call" || auS(t) ? _Ht : luS(t) || cuS(t.toolCallVm, e) === "block" ? CTa : _Ht;
}
var _Ht,
  CTa,
  Oap = L({
    "step-layout.js"() {
      "use strict";

      E(), aHt(), u0n(), E_e(), _Ht = "var(--conversation-text-inset, 0px)", CTa = "var(--conversation-block-inset, 0px)";
    }
  });
import { jsxs as Fap, jsx as D8r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uuS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as duS, useEffect as huS } from "./react-runtime/react/esm-index-production.js";
function puS(t) {
  return [TTa.base, t === "down" ? TTa.directionDown : null];
}
function muS() {
  return jap.base;
}
function fuS() {
  return $ap.base;
}
function Bap({
  changed: t,
  slot: e
}) {
  return [L8r.base, e === "previous" ? L8r.previous : null, e === "current" && t ? L8r.currentChanged : null];
}
function guS() {
  return Hap.base;
}
function vuS(t) {
  return {
    text: String(t),
    value: t,
    sequence: 0
  };
}
function _uS(t, e) {
  return Object.is(t.value, e) ? t : {
    text: String(e),
    value: e,
    previousText: t.text,
    previousValue: t.value,
    sequence: t.sequence + 1
  };
}
function buS(t, e) {
  const n = Array.from(t),
    i = e ? Array.from(e) : [],
    r = Math.max(n.length, i.length),
    s = [];
  for (let o = -r; o < 0; o += 1) {
    const a = n[n.length + o],
      l = e === void 0 ? void 0 : i[i.length + o];
    a === void 0 && l === void 0 || s.push({
      key: String(o),
      currentChar: a,
      previousChar: l
    });
  }
  return s;
}
function N8r(t) {
  const e = uuS(31);
  let n, i, r, s, o;
  e[0] !== t ? ({
    value: o,
    className: n,
    style: s,
    ref: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  let a;
  e[6] !== o ? (a = () => vuS(o), e[6] = o, e[7] = a) : a = e[7];
  const [l, c] = duS(a),
    u = _uS(l, o);
  u !== l && c(u), huS(() => {
    if (u.previousText === void 0) return;
    const j = u.sequence,
      $ = window.setTimeout(() => {
        c(H => H.sequence === j ? {
          text: H.text,
          value: H.value,
          sequence: H.sequence
        } : H);
      }, Uap);
    return () => {
      window.clearTimeout($);
    };
  }, [u.previousText, u.sequence]);
  const d = u.previousValue !== void 0 && u.value < u.previousValue ? "down" : "up",
    h = buS(u.text, u.previousText),
    p = u.previousText !== void 0;
  let f;
  e[8] !== n || e[9] !== d || e[10] !== s ? (f = yr({
    rootClass: "ui-number-roll",
    stylexStyles: puS(d),
    className: n,
    style: s
  }), e[8] = n, e[9] = d, e[10] = s, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(muS()), e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (y = yn(guS()), e[13] = y) : y = e[13];
  const S = y,
    k = Jt,
    w = g.className,
    T = g.style,
    I = !0,
    A = b.className,
    P = b.style,
    M = h.map(j => {
      const $ = p && j.previousChar !== j.currentChar,
        H = yn(fuS()),
        W = yn(Bap({
          changed: $,
          slot: "previous"
        })),
        z = yn(Bap({
          changed: $,
          slot: "current"
        }));
      return Fap("span", {
        className: H.className,
        style: H.style,
        children: [$ && j.previousChar !== void 0 ? D8r("span", {
          className: W.className,
          style: W.style,
          "data-slot": "previous",
          children: j.previousChar
        }, `previous-${u.sequence}-${j.key}`) : null, j.currentChar !== void 0 ? D8r("span", {
          className: z.className,
          style: z.style,
          "data-changed": $ ? "true" : void 0,
          "data-slot": "current",
          children: j.currentChar
        }, `current-${j.key}-${j.currentChar}`) : null]
      }, j.key);
    });
  let N;
  e[14] !== b.className || e[15] !== b.style || e[16] !== M ? (N = D8r("span", {
    "aria-hidden": I,
    className: A,
    style: P,
    children: M
  }), e[14] = b.className, e[15] = b.style, e[16] = M, e[17] = N) : N = e[17];
  let O;
  e[18] !== S.className || e[19] !== S.style || e[20] !== u.text ? (O = D8r("span", {
    className: S.className,
    style: S.style,
    children: u.text
  }), e[18] = S.className, e[19] = S.style, e[20] = u.text, e[21] = O) : O = e[21];
  let U;
  return e[22] !== k || e[23] !== d || e[24] !== i || e[25] !== r || e[26] !== g.className || e[27] !== g.style || e[28] !== N || e[29] !== O ? (U = Fap(k, {
    ref: r,
    className: w,
    "data-direction": d,
    style: T,
    ...i,
    children: [N, O]
  }), e[22] = k, e[23] = d, e[24] = i, e[25] = r, e[26] = g.className, e[27] = g.style, e[28] = N, e[29] = O, e[30] = U) : U = e[30], U;
}
var Uap,
  TTa,
  jap,
  $ap,
  L8r,
  Hap,
  ETa = L({
    "NumberRoll.js"() {
      "use strict";

      E(), Za(), Zu(), Ob(), Uap = 300, TTa = {
        base: {
          "--ui-number-roll-enter-offset": "ui-oxm7ql",
          "--ui-number-roll-exit-offset": "ui-1wfozv5",
          k1xSpc: "ui-wz0xwf",
          kC13JO: "ui-1eb9911",
          kMwMTN: "ui-1heor9g",
          kcqcaj: "ui-ss6m8b",
          kLWn49: "ui-15bjb6t",
          kXLuUW: "ui-3ajldb",
          $$css: !0
        },
        directionDown: {
          "--ui-number-roll-enter-offset": "ui-6dtbq7",
          "--ui-number-roll-exit-offset": "ui-wz9i54",
          $$css: !0
        }
      }, jap = {
        base: {
          kJuA4N: "ui-1azrgbz",
          k1xSpc: "ui-3nfvp2",
          kqGvvJ: "ui-qyz6jc",
          k8WAf4: "ui-1lqmthn",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMwMTN: "ui-1heor9g",
          kLWn49: "ui-15bjb6t",
          kX1K2I: "ui-gywrlq ui-1t5kwm9",
          kAExgp: "ui-4n4sbr ui-et542o",
          kJcbqH: "ui-16fucec",
          kucrf1: "ui-1qsw9wy",
          kn1fP1: "ui-3b2oae",
          kRUf43: "ui-1vluf5",
          $$css: !0
        }
      }, $ap = {
        base: {
          k1xSpc: "ui-wz0xwf",
          kC13JO: "ui-1c1ldix",
          k7Eaqz: "ui-4dcj2i",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, L8r = {
        base: {
          kJuA4N: "ui-5r2puq",
          k1xSpc: "ui-1lliihq",
          kMwMTN: "ui-1heor9g",
          kLWn49: "ui-15bjb6t",
          kqG3fB: "ui-1qty7v1",
          k8aIck: "ui-jlip5",
          kKVMdj: "ui-1aquc0h",
          kSiTet: "ui-16dpw5u",
          k3aq6I: "ui-uupxpy",
          $$css: !0
        },
        previous: {
          kKVMdj: "ui-uu5dgr",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1yky480",
          kWV6AL: "ui-1u6ievf",
          k1xSpc: "ui-1lliihq ui-kio4u3",
          $$css: !0
        },
        currentChanged: {
          kKVMdj: "ui-lj39aj",
          k44tkh: "ui-4ar09x",
          kyAemX: "ui-1yky480",
          kWV6AL: "ui-1u6ievf",
          $$css: !0
        }
      }, Hap = {
        base: {
          kJuA4N: "ui-1azrgbz",
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-1y332i5",
          km5ZXQ: "ui-1y7amh",
          k1K539: "ui-1jyxor1",
          koQZXg: "ui-h9i6ac",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMcinP: "ui-zpqnlu",
          kqG3fB: "ui-kyw5k8",
          k8aIck: "ui-jlip5",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          $$css: !0
        }
      };
    }
  });
import { c as yuS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as SuS, useRef as Wap, useEffect as kuS } from "./react-runtime/react/esm-index-production.js";
function ITa(t, e, n) {
  const i = yuS(5),
    [r, s] = SuS(t),
    o = Wap(0),
    a = Wap(void 0);
  let l, c;
  return i[0] !== n || i[1] !== e || i[2] !== t ? (l = () => {
    if (!n) return;
    const u = Date.now(),
      d = u - o.current;
    return d >= e ? (s(t), o.current = u) : (clearTimeout(a.current), a.current = setTimeout(() => {
      s(t), o.current = Date.now();
    }, e - d)), () => clearTimeout(a.current);
  }, c = [t, e, n], i[0] = n, i[1] = e, i[2] = t, i[3] = l, i[4] = c) : (l = i[3], c = i[4]), kuS(l, c), n ? r : t;
}
var Gap = L({
  "useThrottledValue.js"() {
    "use strict";

    E();
  }
});
import { jsxs as d0n, jsx as Hhe, Fragment as wuS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xTa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qap } from "./react-runtime/react/esm-index-production.js";
function CuS() {
  return Yap.base;
}
function TuS(t) {
  return [O8r.base, t.loading ? O8r.loading : null];
}
function EuS(t) {
  return [F8r.base, t.scrollable ? F8r.scrollable : null];
}
function zap() {
  return Xap.base;
}
function IuS() {
  return Qap.base;
}
function xuS() {
  return Zap.base;
}
function AuS() {
  return Jap.base;
}
function Vap(t) {
  const e = xTa(10),
    {
      additions: n,
      deletions: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(IuS()), e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(xuS()), e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = yn(AuS()), e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== n ? (u = n ? d0n("span", {
    "data-kind": "additions",
    className: a.className,
    style: a.style,
    children: ["+", Hhe(N8r, {
      size: "inherit",
      value: n
    })]
  }) : null, e[3] = n, e[4] = u) : u = e[4];
  let d;
  e[5] !== i ? (d = i ? d0n("span", {
    "data-kind": "deletions",
    className: c.className,
    style: c.style,
    children: ["-", Hhe(N8r, {
      size: "inherit",
      value: i
    })]
  }) : null, e[5] = i, e[6] = d) : d = e[6];
  let h;
  return e[7] !== u || e[8] !== d ? (h = d0n("span", {
    className: s.className,
    style: s.style,
    children: [u, d]
  }), e[7] = u, e[8] = d, e[9] = h) : h = e[9], h;
}
function RuS(t, e) {
  return !e || e.additions === 0 && e.deletions === 0 ? t : d0n(wuS, {
    children: [t, Hhe(Vap, {
      additions: e.additions,
      deletions: e.deletions
    })]
  });
}
function Kap(t) {
  const e = xTa(24),
    {
      group: n,
      renderStep: i,
      showSimulatedThinking: r,
      simulatedThinkingMessage: s,
      simulatedThinkingDetails: o,
      onNestedToolExpand: a,
      expandedToolCallId: l,
      dimMessages: c,
      thinkingAsMarkdown: u
    } = t,
    d = c === void 0 ? !1 : c,
    h = u === void 0 ? !1 : u,
    {
      conversationDensity: p,
      copyToClipboard: f
    } = VI();
  let g;
  if (e[0] !== p || e[1] !== f || e[2] !== d || e[3] !== l || e[4] !== n.steps || e[5] !== a || e[6] !== i || e[7] !== h) {
    let y;
    e[9] !== p || e[10] !== f || e[11] !== d || e[12] !== l || e[13] !== a || e[14] !== i || e[15] !== h ? (y = S => {
      if (S.step.type === "thinking" && h) {
        const w = S.step.thinking?.trim();
        if (w) return Hhe("div", {
          style: {
            paddingInline: _Ht
          },
          children: Hhe(hT, {
            normalized: !0,
            copyText: f,
            className: "ui-byyjgo",
            children: w
          })
        }, S.index);
        if (S.step.status !== "generating") return null;
      }
      const k = d && S.step.type === "assistant-message";
      return Hhe("div", {
        style: {
          paddingInline: Lap(S.step, p)
        },
        children: k ? Hhe("div", {
          className: "ui-1riny4t ui-1bcdmom ui-4b2ntj",
          children: i(S.step, S.index, {
            onNestedToolExpand: a,
            expandedToolCallId: l
          })
        }) : i(S.step, S.index, {
          onNestedToolExpand: a,
          expandedToolCallId: l
        })
      }, S.index);
    }, e[9] = p, e[10] = f, e[11] = d, e[12] = l, e[13] = a, e[14] = i, e[15] = h, e[16] = y) : y = e[16], g = n.steps.map(y), e[0] = p, e[1] = f, e[2] = d, e[3] = l, e[4] = n.steps, e[5] = a, e[6] = i, e[7] = h, e[8] = g;
  } else g = e[8];
  let _;
  e[17] !== r || e[18] !== o || e[19] !== s ? (_ = r && Hhe("div", {
    style: {
      paddingInline: _Ht
    },
    children: Hhe(C8r, {
      message: s,
      details: o
    })
  }), e[17] = r, e[18] = o, e[19] = s, e[20] = _) : _ = e[20];
  let b;
  return e[21] !== g || e[22] !== _ ? (b = d0n("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1uvndb4",
    children: [g, _]
  }), e[21] = g, e[22] = _, e[23] = b) : b = e[23], b;
}
function PuS(t) {
  const e = xTa(59),
    {
      group: n,
      loading: i,
      showFileChangeStats: r,
      showSimulatedThinking: s,
      simulatedThinkingMessage: o,
      simulatedThinkingDetails: a,
      showLoadingPreview: l,
      renderStep: c
    } = t,
    u = i === void 0 ? !1 : i,
    d = r === void 0 ? !0 : r,
    h = s === void 0 ? !1 : s,
    p = l === void 0 ? !0 : l,
    [f, g] = $he(u && !p),
    [_, b] = qap(!1),
    [y, S] = qap(void 0);
  let k;
  e[0] !== g ? (k = _e => {
    S(_e), g(!0);
  }, e[0] = g, e[1] = k) : k = e[1];
  const w = k;
  let T;
  e[2] !== g ? (T = _e => {
    g(_e), _e || S(void 0);
  }, e[2] = g, e[3] = T) : T = e[3];
  const I = T;
  let A;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (A = _e => {
    if (!_e) return;
    const Ee = () => {
      b(_e.scrollHeight > ATa);
    };
    Ee();
    const ye = new ResizeObserver(Ee);
    return ye.observe(_e), () => {
      ye.disconnect();
    };
  }, e[4] = A) : A = e[4];
  const P = A,
    M = yTa(n),
    N = !u && d ? M.completedFileChangeStats : void 0,
    O = M.completedFileChangeStats ? M.completedDetailsWithoutFileChangeStats : M.completedDetails,
    U = ITa(u ? M.loadingAction : M.completedAction, 200, u),
    j = ITa(u ? void 0 : O, 200, u),
    $ = RuS(j, N);
  let H;
  e[5] !== n.steps ? (H = n.steps.every(DuS), e[5] = n.steps, e[6] = H) : H = e[6];
  const W = H;
  let z;
  e[7] !== n || e[8] !== h || e[9] !== o ? (z = Dap({
    group: n,
    showSimulatedThinking: h,
    simulatedThinkingMessage: o
  }), e[7] = n, e[8] = h, e[9] = o, e[10] = z) : z = e[10];
  const K = z,
    G = p && !f && u,
    Y = W;
  let Q;
  e[11] !== n.steps || e[12] !== K ? (Q = n.steps.reduce(MuS, n.steps.length + (K ? 1 : 0)), e[11] = n.steps, e[12] = K, e[13] = Q) : Q = e[13];
  const X = Q;
  let ee;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (ee = yn(CuS()), e[14] = ee) : ee = e[14];
  const te = ee;
  let ie;
  e[15] !== u ? (ie = yr({
    rootClass: "ui-step-group-header",
    stylexStyles: TuS({
      loading: u
    })
  }), e[15] = u, e[16] = ie) : ie = e[16];
  const re = ie;
  let se;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (se = yr({
    rootClass: "ui-step-group-collapsible",
    stylexStyles: zap()
  }), e[17] = se) : se = e[17];
  const oe = se;
  let le;
  e[18] !== _ ? (le = yn(EuS({
    scrollable: _
  })), e[18] = _, e[19] = le) : le = e[19];
  const ce = le;
  let ae;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (ae = yr({
    rootClass: "ui-step-group-collapsible",
    stylexStyles: zap()
  }), e[20] = ae) : ae = e[20];
  const de = ae,
    ue = u || M.expandable;
  let pe;
  e[21] !== y || e[22] !== n || e[23] !== w || e[24] !== f || e[25] !== c || e[26] !== K || e[27] !== a || e[28] !== o || e[29] !== Y ? (pe = f ? Hhe(Kap, {
    group: n,
    renderStep: c,
    showSimulatedThinking: K,
    simulatedThinkingMessage: o,
    simulatedThinkingDetails: a,
    onNestedToolExpand: w,
    expandedToolCallId: y,
    thinkingAsMarkdown: Y
  }) : null, e[21] = y, e[22] = n, e[23] = w, e[24] = f, e[25] = c, e[26] = K, e[27] = a, e[28] = o, e[29] = Y, e[30] = pe) : pe = e[30];
  let me;
  e[31] !== U || e[32] !== I || e[33] !== f || e[34] !== $ || e[35] !== ue || e[36] !== pe ? (me = Hhe(ZY, {
    className: oe.className,
    action: U,
    details: $,
    expandable: ue,
    open: f,
    onOpenChange: I,
    tabularNums: !0,
    headerStyle: O8r.collapsibleHeaderInset,
    children: pe
  }), e[31] = U, e[32] = I, e[33] = f, e[34] = $, e[35] = ue, e[36] = pe, e[37] = me) : me = e[37];
  let fe;
  e[38] !== re.className || e[39] !== re.style || e[40] !== me ? (fe = Hhe("div", {
    className: re.className,
    style: re.style,
    children: me
  }), e[38] = re.className, e[39] = re.style, e[40] = me, e[41] = fe) : fe = e[41];
  let be;
  e[42] !== X || e[43] !== y || e[44] !== n || e[45] !== w || e[46] !== ce || e[47] !== c || e[48] !== _ || e[49] !== g || e[50] !== K || e[51] !== G || e[52] !== a || e[53] !== o || e[54] !== Y ? (be = G && Hhe(Uf, {
    className: ce.className,
    maxHeight: ATa,
    allowScrollChaining: !0,
    autoScrollToBottom: !0,
    scrollTrigger: X,
    onClick: () => g(!0),
    style: ce.style,
    viewportStyle: _ ? F8r.scrollableViewportMask : void 0,
    children: Hhe("div", {
      ref: P,
      className: de.className,
      style: de.style,
      children: Hhe(Kap, {
        group: n,
        renderStep: c,
        showSimulatedThinking: K,
        simulatedThinkingMessage: o,
        simulatedThinkingDetails: a,
        onNestedToolExpand: w,
        expandedToolCallId: y,
        dimMessages: !0,
        thinkingAsMarkdown: Y
      })
    })
  }), e[42] = X, e[43] = y, e[44] = n, e[45] = w, e[46] = ce, e[47] = c, e[48] = _, e[49] = g, e[50] = K, e[51] = G, e[52] = a, e[53] = o, e[54] = Y, e[55] = be) : be = e[55];
  let ge;
  return e[56] !== fe || e[57] !== be ? (ge = d0n("div", {
    className: te.className,
    style: te.style,
    children: [fe, be]
  }), e[56] = fe, e[57] = be, e[58] = ge) : ge = e[58], ge;
}
function MuS(t, e) {
  return e.step.type === "thinking" ? t + (e.step.thinking?.length ?? 0) : t + 1;
}
function DuS(t) {
  return t.step.type !== "tool-call";
}