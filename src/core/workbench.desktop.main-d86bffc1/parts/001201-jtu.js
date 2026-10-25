function jtu({
  message: e,
  copyText: t,
  isStreaming: n,
  allowMermaid: i = !1
}) {
  const r = HE(),
    s = t ?? r.copyToClipboard,
    o = r.onTableContextMenu,
    a = r.assistantMarkdownComponents,
    c = r.preprocessAssistantMarkdown,
    l = Htu(() => a && c ? c(e) : e, [a, e, c]),
    u = r.onPromptButtonSubmit !== void 0,
    h = Htu(() => u ? {
      ...a,
      ...Ptu()
    } : a, [a, u]),
    p = P2s(),
    g = Wtu((v, b) => {
      o?.(v.nativeEvent, b);
    }, [o]),
    f = Wtu(v => {
      r.onFileClick?.(v.filePath, v.startLine !== void 0 ? {
        startLine: v.startLine,
        endLine: v.endLine
      } : void 0);
    }, [r.onFileClick]);
  return e ? $tu("div", {
    style: {
      "--conversation-font-size": "var(--conversation-text-font-size)",
      color: "inherit",
      userSelect: "text"
    },
    children: $tu(nB, {
      allowHtml: !0,
      allowMath: !0,
      allowMermaid: i,
      codeBlockWordWrap: r.codeBlockWordWrap,
      copyText: s,
      customComponents: h,
      decorateInlineCode: r.assistantInlineCode?.decorateInlineCode,
      isStreaming: n,
      shouldFade: n,
      lineTokenizer: r.lineTokenizer,
      plugins: r.assistantMarkdownPlugins,
      ...p,
      onCitationClick: r.onCitationClick,
      onCodeBlockClick: r.onFileClick ? f : void 0,
      onInlineCodeClick: r.assistantInlineCode?.onInlineCodeClick,
      onInlineCodeClickResolved: r.assistantInlineCode?.onInlineCodeClickResolved,
      onLinkIntent: r.onLinkIntent,
      onTableContextMenu: o ? g : void 0,
      renderCodeBlock: r.renderAssistantCodeBlock,
      resolveInlineCodeTarget: r.assistantInlineCode?.resolveInlineCodeTarget,
      children: l
    })
  }) : null;
}
var L2s,
  N2s,
  Vtu,
  qtu,
  a3i,
  ztu,
  Ktu,
  Ytu,
  c3i = W({
    "AssistantMessage.js"() {
      "use strict";

      I(), yN(), Ntu(), xX(), L2s = /^(?:file|vscode-remote|vscode-userdata):/iu, N2s = /^(?!\d+(?:\.\d+)+$)(?:\.[A-Za-z0-9_-]+|[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)+)$/u, Vtu = /^(?:[^\\/\s]+[\\/])+[^\\/\s]+$/u, qtu = /^(?:mdc:|\.{1,2}\/|~\/|\/|[A-Za-z]:\\)/u, a3i = /^(?:https?|mailto|tel|ftp|ftps|ssh|git|github|gitlab|bitbucket|slack|teams):/iu, ztu = /^vscode(?:-insiders)?:/iu, Ktu = /#L?(\d+)(?:\s*-\s*L?(\d+))?$/iu, Ytu = /:(\d+)(?:\s*-\s*(\d+))?$/u;
    }
  });
import { jsx as l3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wqf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Gqf() {
  return Jtu.base;
}
function Xtu(e) {
  const t = e.match(enu);
  if (t) return t[1]?.trim() ?? null;
  const n = e.match(tnu);
  return n ? n[1]?.trim() ?? null : null;
}
function O2s(e) {
  const t = e.trim();
  if (!t) return {
    title: "",
    hasBodyContent: !1,
    headerCount: 0
  };
  let n = "",
    i = !1,
    r = 0;
  for (const s of t.split(`
`)) {
    const o = s.trim();
    if (!o) continue;
    const a = Xtu(o);
    a ? (n = a, r++) : i = !0;
  }
  return {
    title: n,
    hasBodyContent: i,
    headerCount: r
  };
}
function jqf(e) {
  const t = e.split(`
`);
  let n = 0;
  for (; n < t.length && !t[n].trim();) n++;
  return n >= t.length ? e : Xtu(t[n].trim()) !== null ? t.slice(n + 1).join(`
`).trimStart() : e;
}
function Ztu({
  seconds: e,
  durationMs: t,
  parseHeaders: n = !1,
  headerTitle: i = ""
}) {
  const r = n && i.length > 0;
  return t !== void 0 && t > 0 && t < 500 ? n ? void 0 : "briefly" : r ? e > 0 ? `${e}s` : t !== void 0 && t > 0 ? `${(t / 1e3).toFixed(1)}s` : void 0 : t !== void 0 && t > 0 && e === 0 ? `${(t / 1e3).toFixed(1)}s` : e > 0 ? `${e}s` : "briefly";
}
function Qtu(e) {
  const t = Wqf(43),
    {
      thinking: n,
      durationMs: i,
      loading: r,
      parseHeaders: s,
      copyText: o
    } = e,
    a = r === void 0 ? !1 : r,
    c = s === void 0 ? !1 : s,
    l = HE(),
    u = o ?? l.copyToClipboard,
    h = P2s();
  let p, g, f, v, b, y;
  if (t[0] !== i || t[1] !== c || t[2] !== n) {
    const Z = i !== void 0 ? Math.round(i / 1e3) : 0;
    let X;
    t[9] !== n ? (X = n && n.trim().length > 0, t[9] = n, t[10] = X) : X = t[10], g = !!X;
    const {
      title: K,
      hasBodyContent: Q,
      headerCount: te
    } = g ? O2s(n) : {
      title: "",
      hasBodyContent: !1,
      headerCount: 0
    };
    f = te;
    const ee = c && K.length > 0;
    v = K.length > 0 && !Q, b = v || ee, p = b ? K : "Thought", y = Ztu({
      seconds: Z,
      durationMs: i,
      parseHeaders: b,
      headerTitle: K
    }), t[0] = i, t[1] = c, t[2] = n, t[3] = p, t[4] = g, t[5] = f, t[6] = v, t[7] = b, t[8] = y;
  } else p = t[3], g = t[4], f = t[5], v = t[6], b = t[7], y = t[8];
  const w = y,
    E = v ? !1 : g;
  let x;
  t[11] !== f || t[12] !== b || t[13] !== n ? (x = b && f === 1 ? jqf(n) : n, t[11] = f, t[12] = b, t[13] = n, t[14] = x) : x = t[14];
  const A = x,
    [M, D] = Kse(!1),
    [L, O] = Kse(!1);
  let F;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (F = qr({
    rootClass: "ui-thinking-collapsible",
    stylexStyles: null
  }), t[15] = F) : F = t[15];
  const H = F;
  let B;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (B = Pn(Gqf()), t[16] = B) : B = t[16];
  const G = B;
  if (a) {
    const Z = g,
      X = Z && !M;
    let K;
    t[17] !== D ? (K = ee => {
      D(!ee);
    }, t[17] = D, t[18] = K) : K = t[18];
    let Q;
    t[19] !== u || t[20] !== h || t[21] !== X || t[22] !== n ? (Q = X && n && l3i(nB, {
      normalized: !0,
      isStreaming: !0,
      shouldFade: !0,
      copyText: u,
      ...h,
      className: G.className,
      style: G.style,
      children: n
    }), t[19] = u, t[20] = h, t[21] = X, t[22] = n, t[23] = Q) : Q = t[23];
    let te;
    return t[24] !== Z || t[25] !== X || t[26] !== K || t[27] !== Q ? (te = l3i(Qee, {
      className: H.className,
      action: "Thinking",
      expandable: Z,
      open: X,
      onOpenChange: K,
      loading: !0,
      children: Q
    }), t[24] = Z, t[25] = X, t[26] = K, t[27] = Q, t[28] = te) : te = t[28], te;
  }
  const j = E && L;
  let q;
  t[29] !== O ? (q = Z => {
    O(Z);
  }, t[29] = O, t[30] = q) : q = t[30];
  let z;
  t[31] !== A || t[32] !== u || t[33] !== E || t[34] !== h ? (z = E && A && l3i(nB, {
    normalized: !0,
    isStreaming: !1,
    copyText: u,
    ...h,
    className: G.className,
    style: G.style,
    children: A
  }), t[31] = A, t[32] = u, t[33] = E, t[34] = h, t[35] = z) : z = t[35];
  let Y;
  return t[36] !== p || t[37] !== w || t[38] !== E || t[39] !== j || t[40] !== q || t[41] !== z ? (Y = l3i(Qee, {
    className: H.className,
    action: p,
    details: w,
    expandable: E,
    open: j,
    onOpenChange: q,
    children: z
  }), t[36] = p, t[37] = w, t[38] = E, t[39] = j, t[40] = q, t[41] = z, t[42] = Y) : Y = t[42], Y;
}
var Jtu,
  enu,
  tnu,
  F2s = W({
    "ThinkingLine.js"() {
      "use strict";

      I(), Ac(), yN(), c3i(), M_e(), yh(), xX(), P_e(), Jtu = {
        base: {
          kSiTet: "ui-byyjgo",
          kdPGCM: "ui-13epnph",
          $$css: !0
        }
      }, enu = /^\*\*(.+?)\*\*$/, tnu = /^#{1,6}\s+(.+)$/;
    }
  });
function nnu(e, t, n) {
  return t && e.length === 1 && e[0] ? e[0] : n(e.length);
}
function Vqf(e) {
  return `${e} tool${e === 1 ? "" : "s"}`;
}
function qqf(e, t = !1, n = !1) {
  const i = [];
  if (e.directories.length > 0 && i.push({
    kind: "text",
    text: nnu(e.directories, n && i.length === 0, o => `${o} director${o === 1 ? "y" : "ies"}`)
  }), e.files.length > 0) {
    const o = n && i.length === 0 && e.files.length === 1 && e.files[0] !== void 0;
    i.push({
      kind: "file",
      text: nnu(e.files, o, a => `${a} file${a === 1 ? "" : "s"}`),
      compactText: o ? "1 file" : void 0
    });
  }
  e.searches > 0 && i.push({
    kind: "text",
    text: `${e.searches} search${e.searches === 1 ? "" : "es"}`
  }), e.fetches > 0 && i.push({
    kind: "text",
    text: `${e.fetches} fetch${e.fetches === 1 ? "" : "es"}`
  }), e.lints > 0 && i.push({
    kind: "text",
    text: "lints"
  });
  const r = e.mcpToolCalls ?? 0;
  r > 0 && i.push({
    kind: "mcpTools",
    text: Vqf(r),
    toolCount: r
  });
  const s = e.browserActions ?? 0;
  if (s > 0 && i.push({
    kind: "text",
    text: `${s} browser action${s === 1 ? "" : "s"}`
  }), t && i.length > 0) {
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
function zqf(e) {
  if (e.commands === 0) return [];
  const t = e.commands;
  return [`ran ${t} command${t === 1 ? "" : "s"}`];
}
function Kqf(e) {
  const t = e.images ?? 0;
  return t === 0 ? [] : [`${t} image${t === 1 ? "" : "s"}`];
}
function Yqf(e) {
  const t = e.taskCalls ?? 0;
  return t === 0 ? [] : [`${t} agent${t === 1 ? "" : "s"}`];
}
function Xqf(e) {
  const t = e.fileChangeStats;
  if (!t || t.additions === 0 && t.deletions === 0) return;
  const n = [];
  return t.additions > 0 && n.push(`+${t.additions}`), t.deletions > 0 && n.push(`-${t.deletions}`), n.join(" ");
}
function Zqf(e) {
  const t = new Map();
  for (const s of e.steps) {
    if (s.step.type !== "tool-call") continue;
    const o = s.step.toolCallVm;
    if (o.case !== "awaitToolCall") continue;
    const a = o.taskId?.trim() ?? "";
    if (a.length === 0) continue;
    const c = o.awaitOutcome.awaitCase === "complete" ? "complete" : "active";
    t.set(a, c);
  }
  const n = [...t.values()],
    i = n.filter(s => s === "complete").length,
    r = n.length - i;
  return {
    jobCount: t.size,
    completeCount: i,
    activeCount: r
  };
}
function Qqf({
  jobCount: e,
  completeCount: t,
  activeCount: n
}) {
  const r = [`background ${e === 1 ? "task" : "tasks"}`];
  return t > 0 && r.push(`${t} complete`), n > 0 && r.push(`${n} active`), {
    completedAction: "Monitored",
    completedDetails: r.join(", ")
  };
}
function inu(e) {
  const t = e.trim();
  if (!t) return "";
  const {
    title: n,
    hasBodyContent: i,
    headerCount: r
  } = O2s(t);
  return r === 1 && !i && n.trim().length > 0 ? n.trim() : t;
}
function Jqf(e) {
  for (let t = e.steps.length - 1; t >= 0; t--) {
    const n = e.steps[t];
    if (n.step.type !== "thinking") continue;
    const i = n.step.thinking.split(`
`);
    for (let r = i.length - 1; r >= 0; r--) {
      const s = inu(i[r] ?? "");
      if (s.length > 0) return s;
    }
  }
}
function ezf({
  group: e,
  showSimulatedThinking: t,
  simulatedThinkingMessage: n
}) {
  if (!t) return !1;
  if (!e.steps.every(o => o.step.type !== "tool-call")) return !0;
  const r = inu(n ?? B2s);
  if (r.length === 0) return !0;
  const s = Jqf(e);
  return s ? s.toLocaleLowerCase() !== r.toLocaleLowerCase() : !0;
}
function tzf(e) {
  return e.step.type === "tool-call";
}
function nzf(e, t) {
  if (t.length > 0) return;
  const n = e.thinkingDurationMs ? Math.round(e.thinkingDurationMs / 1e3) : 0,
    i = e.steps.filter(f => f.step.type === "thinking"),
    r = i.some(f => f.step.parseHeaders === !0),
    s = i.map(f => f.step.thinking).join(`
`),
    {
      title: o,
      hasBodyContent: a
    } = O2s(s),
    c = o.length > 0 && !a,
    l = c || r && o.length > 0,
    u = l ? o : "Thought",
    h = Ztu({
      seconds: n,
      durationMs: e.thinkingDurationMs,
      parseHeaders: l,
      headerTitle: o
    }),
    p = e.steps.some(f => f.step.type !== "thinking"),
    g = s.trim().length > 0;
  return {
    loadingAction: "Thinking",
    completedAction: u,
    completedDetails: h,
    isHeaderOnly: c,
    expandable: p || !c && g,
    isThinking: !0
  };
}
function izf(e, t) {
  const n = t.filter(r => Peu(r.step)).length;
  if (n === 0 || n !== t.length) return;
  const i = e.summary.browserActions ?? t.length;
  return {
    loadingAction: "Running",
    completedAction: "Ran",
    completedDetails: `${i} browser action${i === 1 ? "" : "s"}`,
    isHeaderOnly: !1,
    expandable: !0
  };
}
function rzf(e) {
  if ((e.summary.waitingActions ?? 0) <= 0) return;
  const {
      jobCount: t,
      completeCount: n,
      activeCount: i
    } = Zqf(e),
    r = Qqf({
      jobCount: t,
      completeCount: n,
      activeCount: i
    });
  return {
    loadingAction: `Monitoring background ${t === 1 ? "task" : "tasks"}`,
    completedAction: r.completedAction,
    completedDetails: r.completedDetails,
    isHeaderOnly: !1,
    expandable: !0
  };
}
function rnu(e) {
  return e.step.toolCallVm.case === "editToolCall" || e.step.toolCallVm.case === "deleteToolCall";
}
function szf(e) {
  if (e.length === 0) return;
  const t = [];
  let n = !1;
  for (const o of e) {
    const a = o.step.toolCallVm,
      c = ZFi(a);
    if (c === void 0 || (t.push(c), a.case !== "editToolCall" && a.case !== "deleteToolCall")) return;
    n || (n = a.outcome.resultCase === "success");
  }
  const i = t.includes("update") ? "update" : "delete",
    r = GNs({
      kind: i,
      loading: !0,
      hasError: !1
    }),
    s = GNs({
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
function ozf(e, t) {
  const n = e.edits ?? 0,
    i = e.deletes ?? 0;
  if (n > 0) {
    const r = XFi({
      toolCase: "editToolCall",
      isNewFile: t
    });
    return {
      loadingAction: r.loading,
      completedAction: r.completed,
      fileCount: n + i
    };
  }
  if (i > 0) {
    const r = Heu("deleteToolCall");
    return {
      loadingAction: r.loading,
      completedAction: r.completed,
      fileCount: i
    };
  }
}
function azf(e, t) {
  const n = [];
  if (t !== void 0) {
    const o = e.fileChangeFiles?.length === 1 ? e.fileChangeFiles[0] : void 0;
    n.push({
      kind: "file",
      text: o ?? `${t} file${t === 1 ? "" : "s"}`,
      compactText: o !== void 0 ? "1 file" : void 0
    });
  }
  n.push(...qqf(e, t !== void 0, n.length === 0), ...Kqf(e).map(o => ({
    kind: "text",
    text: o
  })), ...zqf(e).map(o => ({
    kind: "text",
    text: o
  })), ...Yqf(e).map(o => ({
    kind: "text",
    text: o
  })));
  const i = n.length > 0 ? n.map(o => o.text).join(", ") : void 0,
    r = n.length > 0 ? n : void 0,
    s = Xqf(e);
  return s ? {
    completedDetails: i ? `${i} ${s}` : s,
    completedDetailsWithoutFileChangeStats: i,
    completedDetailParts: r,
    completedFileChangeStats: e.fileChangeStats
  } : {
    completedDetails: i,
    completedDetailParts: r
  };
}
function czf(e) {
  const t = e?.step.toolCallVm;
  if (t?.case !== "shellToolCall") return;
  const n = t.description?.trim();
  return n ? XNs(n) : void 0;
}
function lzf(e, t) {
  if (e.summary.commands > 0 && e.summary.commands === t.length) {
    const u = e.summary.commands;
    return {
      loadingAction: "Running",
      completedAction: "Ran",
      completedDetails: (u === 1 ? czf(t[0]) : void 0) ?? `${u} command${u === 1 ? "" : "s"}`,
      isHeaderOnly: !1,
      expandable: !0
    };
  }
  const i = e.summary.images ?? 0;
  if (i > 0 && i === t.length) return {
    loadingAction: "Generating",
    completedAction: "Generated",
    completedDetails: `${i} image${i === 1 ? "" : "s"}`,
    isHeaderOnly: !1,
    expandable: !0
  };
  const s = t.filter(rnu),
    o = s.length === 1 ? s[0].step.toolCallVm : void 0,
    a = o?.case === "editToolCall" && o.isNewFile,
    c = ozf(e.summary, a);
  return t.length > 0 && t.every(rnu) && c === void 0 ? {
    loadingAction: "Deleting",
    completedAction: "Delete",
    completedDetails: "attempted",
    isHeaderOnly: !1,
    expandable: !0
  } : {
    loadingAction: c?.loadingAction ?? "Exploring",
    completedAction: c?.completedAction ?? "Explored",
    ...azf(e.summary, c?.fileCount),
    isHeaderOnly: !1,
    expandable: !0
  };
}
function snu(e) {
  const t = e.steps.filter(tzf);
  return nzf(e, t) ?? izf(e, t) ?? rzf(e) ?? szf(t) ?? lzf(e, t);
}
var B2s,
  onu,
  U2s = W({
    "step-group-display.js"() {
      "use strict";

      I(), ueu(), ZNs(), Byt(), F2s(), j8t(), xde(), B2s = "Planning next moves", onu = "Wrapping up";
    }
  });
function $2s(e, t, n) {
  return e.mode !== t ? !1 : e.sandboxBacked !== void 0 ? e.sandboxBacked === n : !0;
}
function anu(e) {
  return e === "skipped" || e === "rejected" || e === "cancelled";
}
var _w,
  X8t = W({
    "tool-approval-types.js"() {
      "use strict";

      I(), _w = (e => (e.ASK_EVERY_TIME = "ask_every_time", e.USE_ALLOWLIST = "use_allowlist", e.SMART_AUTO = "smart_auto", e.RUN_EVERYTHING = "run_everything", e))(_w || {});
    }
  });
function uzf(e) {
  return e.toolCallVm.case === "shellToolCall" && anu(e.approval?.status);
}
function dzf(e) {
  return e.approval?.status === "pending" && (e.toolCallVm.case === "editToolCall" || e.toolCallVm.case === "deleteToolCall");
}
function hzf(e, t) {
  if (ZFi(e)) return "text";
  switch (e.case) {
    case "editToolCall":
    case "deleteToolCall":
      return RJl(t) ? "text" : e.outcome.resultCase === "success" ? "block" : "text";
    case "shellToolCall":
      return MJl(t) ? "text" : "block";
    case "taskToolCall":
      return "text";
    default:
      return "text";
  }
}
function cnu(e, t = "detailed") {
  return e.type !== "tool-call" || uzf(e) ? Gyt : dzf(e) || hzf(e.toolCallVm, t) === "block" ? H2s : Gyt;
}
var Gyt,
  H2s,
  lnu = W({
    "step-layout.js"() {
      "use strict";

      I(), Nyt(), X8t(), xde(), Gyt = "var(--conversation-text-inset, 0px)", H2s = "var(--conversation-block-inset, 0px)";
    }
  });
import { jsxs as unu, jsx as u3i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pzf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mzf, useEffect as gzf } from "./react-runtime/react/esm-index-production.js";
function fzf(e) {
  return [G2s.base, e === "down" ? G2s.directionDown : null];
}
function vzf() {
  return pnu.base;
}
function _zf() {
  return mnu.base;
}
function dnu({
  changed: e,
  slot: t
}) {
  return [d3i.base, t === "previous" ? d3i.previous : null, t === "current" && e ? d3i.currentChanged : null];
}
function bzf() {
  return gnu.base;
}
function yzf(e) {
  return {
    text: String(e),
    value: e,
    sequence: 0
  };
}
function Szf(e, t) {
  return Object.is(e.value, t) ? e : {
    text: String(t),
    value: t,
    previousText: e.text,
    previousValue: e.value,
    sequence: e.sequence + 1
  };
}
function kzf(e, t) {
  const n = Array.from(e),
    i = t ? Array.from(t) : [],
    r = Math.max(n.length, i.length),
    s = [];
  for (let o = -r; o < 0; o += 1) {
    const a = n[n.length + o],
      c = t === void 0 ? void 0 : i[i.length + o];
    a === void 0 && c === void 0 || s.push({
      key: String(o),
      currentChar: a,
      previousChar: c
    });
  }
  return s;
}
function W2s(e) {
  const t = pzf(31);
  let n, i, r, s, o;
  t[0] !== e ? ({
    value: o,
    className: n,
    style: s,
    ref: r,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  let a;
  t[6] !== o ? (a = () => yzf(o), t[6] = o, t[7] = a) : a = t[7];
  const [c, l] = mzf(a),
    u = Szf(c, o);
  u !== c && l(u), gzf(() => {
    if (u.previousText === void 0) return;
    const j = u.sequence,
      q = window.setTimeout(() => {
        l(z => z.sequence === j ? {
          text: z.text,
          value: z.value,
          sequence: z.sequence
        } : z);
      }, hnu);
    return () => {
      window.clearTimeout(q);
    };
  }, [u.previousText, u.sequence]);
  const h = u.previousValue !== void 0 && u.value < u.previousValue ? "down" : "up",
    p = kzf(u.text, u.previousText),
    g = u.previousText !== void 0;
  let f;
  t[8] !== n || t[9] !== h || t[10] !== s ? (f = qr({
    rootClass: "ui-number-roll",
    stylexStyles: fzf(h),
    className: n,
    style: s
  }), t[8] = n, t[9] = h, t[10] = s, t[11] = f) : f = t[11];
  const v = f;
  let b;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(vzf()), t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (w = Pn(bzf()), t[13] = w) : w = t[13];
  const E = w,
    x = $s,
    A = v.className,
    M = v.style,
    D = !0,
    L = y.className,
    O = y.style,
    F = p.map(j => {
      const q = g && j.previousChar !== j.currentChar,
        z = Pn(_zf()),
        Y = Pn(dnu({
          changed: q,
          slot: "previous"
        })),
        Z = Pn(dnu({
          changed: q,
          slot: "current"
        }));
      return unu("span", {
        className: z.className,
        style: z.style,
        children: [q && j.previousChar !== void 0 ? u3i("span", {
          className: Y.className,
          style: Y.style,
          "data-slot": "previous",
          children: j.previousChar
        }, `previous-${u.sequence}-${j.key}`) : null, j.currentChar !== void 0 ? u3i("span", {
          className: Z.className,
          style: Z.style,
          "data-changed": q ? "true" : void 0,
          "data-slot": "current",
          children: j.currentChar
        }, `current-${j.key}-${j.currentChar}`) : null]
      }, j.key);
    });
  let H;
  t[14] !== y.className || t[15] !== y.style || t[16] !== F ? (H = u3i("span", {
    "aria-hidden": D,
    className: L,
    style: O,
    children: F
  }), t[14] = y.className, t[15] = y.style, t[16] = F, t[17] = H) : H = t[17];
  let B;
  t[18] !== E.className || t[19] !== E.style || t[20] !== u.text ? (B = u3i("span", {
    className: E.className,
    style: E.style,
    children: u.text
  }), t[18] = E.className, t[19] = E.style, t[20] = u.text, t[21] = B) : B = t[21];
  let G;
  return t[22] !== x || t[23] !== h || t[24] !== i || t[25] !== r || t[26] !== v.className || t[27] !== v.style || t[28] !== H || t[29] !== B ? (G = unu(x, {
    ref: r,
    className: A,
    "data-direction": h,
    style: M,
    ...i,
    children: [H, B]
  }), t[22] = x, t[23] = h, t[24] = i, t[25] = r, t[26] = v.className, t[27] = v.style, t[28] = H, t[29] = B, t[30] = G) : G = t[30], G;
}
var hnu,
  G2s,
  pnu,
  mnu,
  d3i,
  gnu,
  fnu = W({
    "NumberRoll.js"() {
      "use strict";

      I(), Ac(), yh(), mw(), hnu = 300, G2s = {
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
      }, pnu = {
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
      }, mnu = {
        base: {
          k1xSpc: "ui-wz0xwf",
          kC13JO: "ui-1c1ldix",
          k7Eaqz: "ui-4dcj2i",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      }, d3i = {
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
      }, gnu = {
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
import { c as wzf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Czf, useRef as vnu, useEffect as Tzf } from "./react-runtime/react/esm-index-production.js";
function _nu(e, t, n) {
  const i = wzf(5),
    [r, s] = Czf(e),
    o = vnu(0),
    a = vnu(void 0);
  let c, l;
  return i[0] !== n || i[1] !== t || i[2] !== e ? (c = () => {
    if (!n) return;
    const u = Date.now(),
      h = u - o.current;
    return h >= t ? (s(e), o.current = u) : (clearTimeout(a.current), a.current = setTimeout(() => {
      s(e), o.current = Date.now();
    }, t - h)), () => clearTimeout(a.current);
  }, l = [e, t, n], i[0] = n, i[1] = t, i[2] = e, i[3] = c, i[4] = l) : (c = i[3], l = i[4]), Tzf(c, l), n ? r : e;
}
var Ezf = W({
  "useThrottledValue.js"() {
    "use strict";

    I();
  }
});
import { jsxs as Z8t, jsx as Jee, Fragment as Izf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as j2s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as bnu } from "./react-runtime/react/esm-index-production.js";
function xzf() {
  return wnu.base;
}
function Azf(e) {
  return [h3i.base, e.loading ? h3i.loading : null];
}
function Rzf(e) {
  return [p3i.base, e.scrollable ? p3i.scrollable : null];
}
function ynu() {
  return Cnu.base;
}
function Mzf() {
  return Tnu.base;
}
function Dzf() {
  return Enu.base;
}
function Pzf() {
  return Inu.base;
}
function Snu(e) {
  const t = j2s(10),
    {
      additions: n,
      deletions: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Pn(Mzf()), t[0] = r) : r = t[0];
  const s = r;
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = Pn(Dzf()), t[1] = o) : o = t[1];
  const a = o;
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = Pn(Pzf()), t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== n ? (u = n ? Z8t("span", {
    "data-kind": "additions",
    className: a.className,
    style: a.style,
    children: ["+", Jee(W2s, {
      size: "inherit",
      value: n
    })]
  }) : null, t[3] = n, t[4] = u) : u = t[4];
  let h;
  t[5] !== i ? (h = i ? Z8t("span", {
    "data-kind": "deletions",
    className: l.className,
    style: l.style,
    children: ["-", Jee(W2s, {
      size: "inherit",
      value: i
    })]
  }) : null, t[5] = i, t[6] = h) : h = t[6];
  let p;
  return t[7] !== u || t[8] !== h ? (p = Z8t("span", {
    className: s.className,
    style: s.style,
    children: [u, h]
  }), t[7] = u, t[8] = h, t[9] = p) : p = t[9], p;
}
function Lzf(e, t) {
  return !t || t.additions === 0 && t.deletions === 0 ? e : Z8t(Izf, {
    children: [e, Jee(Snu, {
      additions: t.additions,
      deletions: t.deletions
    })]
  });
}
function knu(e) {
  const t = j2s(24),
    {
      group: n,
      renderStep: i,
      showSimulatedThinking: r,
      simulatedThinkingMessage: s,
      simulatedThinkingDetails: o,
      onNestedToolExpand: a,
      expandedToolCallId: c,
      dimMessages: l,
      thinkingAsMarkdown: u
    } = e,
    h = l === void 0 ? !1 : l,
    p = u === void 0 ? !1 : u,
    {
      conversationDensity: g,
      copyToClipboard: f
    } = HE();
  let v;
  if (t[0] !== g || t[1] !== f || t[2] !== h || t[3] !== c || t[4] !== n.steps || t[5] !== a || t[6] !== i || t[7] !== p) {
    let w;
    t[9] !== g || t[10] !== f || t[11] !== h || t[12] !== c || t[13] !== a || t[14] !== i || t[15] !== p ? (w = E => {
      if (E.step.type === "thinking" && p) {
        const A = E.step.thinking?.trim();
        if (A) return Jee("div", {
          style: {
            paddingInline: Gyt
          },
          children: Jee(nB, {
            normalized: !0,
            copyText: f,
            className: "ui-byyjgo",
            children: A
          })
        }, E.index);
        if (E.step.status !== "generating") return null;
      }
      const x = h && E.step.type === "assistant-message";
      return Jee("div", {
        style: {
          paddingInline: cnu(E.step, g)
        },
        children: x ? Jee("div", {
          className: "ui-1riny4t ui-1bcdmom ui-4b2ntj",
          children: i(E.step, E.index, {
            onNestedToolExpand: a,
            expandedToolCallId: c
          })
        }) : i(E.step, E.index, {
          onNestedToolExpand: a,
          expandedToolCallId: c
        })
      }, E.index);
    }, t[9] = g, t[10] = f, t[11] = h, t[12] = c, t[13] = a, t[14] = i, t[15] = p, t[16] = w) : w = t[16], v = n.steps.map(w), t[0] = g, t[1] = f, t[2] = h, t[3] = c, t[4] = n.steps, t[5] = a, t[6] = i, t[7] = p, t[8] = v;
  } else v = t[8];
  let b;
  t[17] !== r || t[18] !== o || t[19] !== s ? (b = r && Jee("div", {
    style: {
      paddingInline: Gyt
    },
    children: Jee(R2s, {
      message: s,
      details: o
    })
  }), t[17] = r, t[18] = o, t[19] = s, t[20] = b) : b = t[20];
  let y;
  return t[21] !== v || t[22] !== b ? (y = Z8t("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1uvndb4",
    children: [v, b]
  }), t[21] = v, t[22] = b, t[23] = y) : y = t[23], y;
}
function Nzf(e) {
  const t = j2s(59),
    {
      group: n,
      loading: i,
      showFileChangeStats: r,
      showSimulatedThinking: s,
      simulatedThinkingMessage: o,
      simulatedThinkingDetails: a,
      showLoadingPreview: c,
      renderStep: l
    } = e,
    u = i === void 0 ? !1 : i,
    h = r === void 0 ? !0 : r,
    p = s === void 0 ? !1 : s,
    g = c === void 0 ? !0 : c,
    [f, v] = Kse(u && !g),
    [b, y] = bnu(!1),
    [w, E] = bnu(void 0);
  let x;
  t[0] !== v ? (x = je => {
    E(je), v(!0);
  }, t[0] = v, t[1] = x) : x = t[1];
  const A = x;
  let M;
  t[2] !== v ? (M = je => {
    v(je), je || E(void 0);
  }, t[2] = v, t[3] = M) : M = t[3];
  const D = M;
  let L;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (L = je => {
    if (!je) return;
    const it = () => {
      y(je.scrollHeight > V2s);
    };
    it();
    const Ge = new ResizeObserver(it);
    return Ge.observe(je), () => {
      Ge.disconnect();
    };
  }, t[4] = L) : L = t[4];
  const O = L,
    F = snu(n),
    H = !u && h ? F.completedFileChangeStats : void 0,
    B = F.completedFileChangeStats ? F.completedDetailsWithoutFileChangeStats : F.completedDetails,
    G = _nu(u ? F.loadingAction : F.completedAction, 200, u),
    j = _nu(u ? void 0 : B, 200, u),
    q = Lzf(j, H);
  let z;
  t[5] !== n.steps ? (z = n.steps.every(Fzf), t[5] = n.steps, t[6] = z) : z = t[6];
  const Y = z;
  let Z;
  t[7] !== n || t[8] !== p || t[9] !== o ? (Z = ezf({
    group: n,
    showSimulatedThinking: p,
    simulatedThinkingMessage: o
  }), t[7] = n, t[8] = p, t[9] = o, t[10] = Z) : Z = t[10];
  const X = Z,
    K = g && !f && u,
    Q = Y;
  let te;
  t[11] !== n.steps || t[12] !== X ? (te = n.steps.reduce(Ozf, n.steps.length + (X ? 1 : 0)), t[11] = n.steps, t[12] = X, t[13] = te) : te = t[13];
  const ee = te;
  let ne;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (ne = Pn(xzf()), t[14] = ne) : ne = t[14];
  const oe = ne;
  let ce;
  t[15] !== u ? (ce = qr({
    rootClass: "ui-step-group-header",
    stylexStyles: Azf({
      loading: u
    })
  }), t[15] = u, t[16] = ce) : ce = t[16];
  const le = ce;
  let ue;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (ue = qr({
    rootClass: "ui-step-group-collapsible",
    stylexStyles: ynu()
  }), t[17] = ue) : ue = t[17];
  const de = ue;
  let pe;
  t[18] !== b ? (pe = Pn(Rzf({
    scrollable: b
  })), t[18] = b, t[19] = pe) : pe = t[19];
  const fe = pe;
  let me;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (me = qr({
    rootClass: "ui-step-group-collapsible",
    stylexStyles: ynu()
  }), t[20] = me) : me = t[20];
  const Ce = me,
    ye = u || F.expandable;
  let ke;
  t[21] !== w || t[22] !== n || t[23] !== A || t[24] !== f || t[25] !== l || t[26] !== X || t[27] !== a || t[28] !== o || t[29] !== Q ? (ke = f ? Jee(knu, {
    group: n,
    renderStep: l,
    showSimulatedThinking: X,
    simulatedThinkingMessage: o,
    simulatedThinkingDetails: a,
    onNestedToolExpand: A,
    expandedToolCallId: w,
    thinkingAsMarkdown: Q
  }) : null, t[21] = w, t[22] = n, t[23] = A, t[24] = f, t[25] = l, t[26] = X, t[27] = a, t[28] = o, t[29] = Q, t[30] = ke) : ke = t[30];
  let Re;
  t[31] !== G || t[32] !== D || t[33] !== f || t[34] !== q || t[35] !== ye || t[36] !== ke ? (Re = Jee(Qee, {
    className: de.className,
    action: G,
    details: q,
    expandable: ye,
    open: f,
    onOpenChange: D,
    tabularNums: !0,
    headerStyle: h3i.collapsibleHeaderInset,
    children: ke
  }), t[31] = G, t[32] = D, t[33] = f, t[34] = q, t[35] = ye, t[36] = ke, t[37] = Re) : Re = t[37];
  let Ne;
  t[38] !== le.className || t[39] !== le.style || t[40] !== Re ? (Ne = Jee("div", {
    className: le.className,
    style: le.style,
    children: Re
  }), t[38] = le.className, t[39] = le.style, t[40] = Re, t[41] = Ne) : Ne = t[41];
  let Ke;
  t[42] !== ee || t[43] !== w || t[44] !== n || t[45] !== A || t[46] !== fe || t[47] !== l || t[48] !== b || t[49] !== v || t[50] !== X || t[51] !== K || t[52] !== a || t[53] !== o || t[54] !== Q ? (Ke = K && Jee(n0, {
    className: fe.className,
    maxHeight: V2s,
    allowScrollChaining: !0,
    autoScrollToBottom: !0,
    scrollTrigger: ee,
    onClick: () => v(!0),
    style: fe.style,
    viewportStyle: b ? p3i.scrollableViewportMask : void 0,
    children: Jee("div", {
      ref: O,
      className: Ce.className,
      style: Ce.style,
      children: Jee(knu, {
        group: n,
        renderStep: l,
        showSimulatedThinking: X,
        simulatedThinkingMessage: o,
        simulatedThinkingDetails: a,
        onNestedToolExpand: A,
        expandedToolCallId: w,
        dimMessages: !0,
        thinkingAsMarkdown: Q
      })
    })
  }), t[42] = ee, t[43] = w, t[44] = n, t[45] = A, t[46] = fe, t[47] = l, t[48] = b, t[49] = v, t[50] = X, t[51] = K, t[52] = a, t[53] = o, t[54] = Q, t[55] = Ke) : Ke = t[55];
  let qe;
  return t[56] !== Ne || t[57] !== Ke ? (qe = Z8t("div", {
    className: oe.className,
    style: oe.style,
    children: [Ne, Ke]
  }), t[56] = Ne, t[57] = Ke, t[58] = qe) : qe = t[58], qe;
}
function Ozf(e, t) {
  return t.step.type === "thinking" ? e + (t.step.thinking?.length ?? 0) : e + 1;
}
function Fzf(e) {
  return e.step.type !== "tool-call";
}