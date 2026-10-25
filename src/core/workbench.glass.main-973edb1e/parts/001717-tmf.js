function tmf(t) {
  const [e, n] = t.kind === "primitive" ? [t.primitive.parseError, "Error parsing skill"] : [t.plugin.loadError, "Error loading plugin"];
  return e !== void 0 && e.length > 0 ? {
    label: n,
    details: e
  } : void 0;
}
function r7k(t) {
  if (t.kind !== "primitive" || tmf(t) !== void 0) return;
  const e = t.primitive.warnings;
  return e !== void 0 && e.length > 0 ? e : void 0;
}
function s7k(t) {
  switch (t) {
    case "skill":
      return "lightning";
    case "rule":
      return "list-bullets";
    case "subagent":
      return "agent";
    case "mcp":
      return "logo-mcp";
    case "command":
      return "terminal";
  }
}
function o7k(t) {
  return t.publisher?.displayName ?? t.description;
}
function nmf(t, e) {
  if (t.scope !== "plugin") return;
  if (t.pluginId !== void 0) {
    const i = e.find(r => r.id === t.pluginId);
    if (i !== void 0) return i;
  }
  const n = e.filter(i => {
    const r = i.marketplace?.id;
    if (t.marketplaceId !== void 0 && r !== void 0 && r.toString() === t.marketplaceId) return !0;
    if (t.sourceLabel === void 0) return !1;
    const s = t.sourceLabel.toLowerCase();
    return i.name.toLowerCase() === s || i.displayName.toLowerCase() === s || i.id.toLowerCase() === s;
  });
  return n.length === 1 ? n[0] : void 0;
}
function a7k(t) {
  return t.enabled ? t.connectProgressLabel !== void 0 ? "connecting" : t.needsAttention ? t.attentionAction === "showOutput" ? "error" : t.attentionAction === "authenticate" ? "needsAuth" : "degraded" : "connected" : "disabled";
}
function l7k(t) {
  switch (t) {
    case "disabled":
      return;
    case "error":
      return "error";
    case "connecting":
    case "needsAuth":
    case "degraded":
      return "warning";
    default:
      return "connected";
  }
}
function c7k(t) {
  if (t.needsAttention) return t.statusSummary ?? t.statusLabel ?? "Needs Authentication";
  if (!t.enabled) return "Disabled";
  const e = t.tools?.filter(i => i.enabled).length ?? t.toolCount,
    n = `${e} tool${e === 1 ? "" : "s"}`;
  if (t.resourceCount > 0) {
    const i = `${t.resourceCount} resource${t.resourceCount === 1 ? "" : "s"}`;
    return `${n}, ${i} enabled`;
  }
  return `${n} enabled`;
}
function u7k(t) {
  switch (t.scope) {
    case "user":
      return "User";
    case "team":
      return "Team";
    case "project":
      return MVt(t.ownerWorkspaceLabel, "Workspace");
    case "plugin":
      return "Plugin";
    case "dashboard":
      return "Dashboard";
    default:
      return "Other";
  }
}
function d7k(t, e) {
  return e === "name" ? [...t].sort((n, i) => n.name.toLowerCase().localeCompare(i.name.toLowerCase())) : [...t];
}
function h7k(t) {
  const e = new Map();
  for (const n of t) {
    const i = e.get(n.sourceKey);
    i === void 0 ? e.set(n.sourceKey, {
      key: n.sourceKey,
      title: n.sourceTitle,
      hooks: [n],
      canOpenConfig: n.canOpenConfig
    }) : i.hooks.push(n);
  }
  return [...e.values()];
}
function p7k(t, e, n, i, r, s, o = !1) {
  const a = l => o ? [...l] : d7k(l, n);
  if (e === "status") {
    const l = a(t.filter(d => d.needsAttention)),
      c = a(t.filter(d => !d.needsAttention)),
      u = [];
    return l.length > 0 && u.push({
      key: "needs-attention",
      title: "Needs Attention",
      servers: l
    }), c.length > 0 && u.push({
      key: "connected",
      title: "Connected",
      servers: c
    }), u;
  }
  return emf(t, l => l.scope, (l, c) => ({
    key: `scope:${l}`,
    title: $os(l === "other" ? void 0 : l, i, r, s),
    servers: a(c)
  }));
}
var Gos,
  imf,
  rmf,
  MAn,
  m4e,
  smf,
  omf,
  amf,
  BIi,
  Lat = L({
    "CustomizeManage.utils.js"() {
      "use strict";

      E(), Gos = 5, imf = 15, rmf = ["user", "plugin", "team", "dashboard", "project", "other"], MAn = [{
        id: "plugins",
        label: "Plugins"
      }, {
        id: "mcps",
        label: "MCPs"
      }, {
        id: "skills",
        label: "Skills"
      }, {
        id: "agents",
        label: "Subagents"
      }, {
        id: "rules",
        label: "Rules"
      }, {
        id: "commands",
        label: "Commands"
      }, {
        id: "hooks",
        label: "Hooks"
      }], m4e = {
        plugins: {
          title: "Extend Cursor with Plugins",
          description: "Plugins bundle rules, skills, subagents, commands, MCP servers, and hooks into one installable package.",
          docsUrl: "https://cursor.com/docs/plugins"
        },
        mcps: {
          title: "Connect External Tools with MCP",
          description: "Model Context Protocol servers connect Cursor to external tools and data sources like Linear, Figma, and Notion.",
          docsUrl: "https://cursor.com/docs/mcp"
        },
        skills: {
          title: "Teach Cursor New Skills",
          description: "Skills package domain-specific knowledge and workflows that Agent applies automatically when relevant.",
          docsUrl: "https://cursor.com/docs/skills"
        },
        agents: {
          title: "Delegate Work to Subagents",
          description: "Subagents are specialized assistants that run in their own context window so Agent can parallelize and stay focused.",
          docsUrl: "https://cursor.com/docs/agent/subagents"
        },
        rules: {
          title: "Guide Agent with Rules",
          description: "Rules give Agent persistent, system-level instructions for your coding standards and workflows.",
          docsUrl: "https://cursor.com/docs/rules"
        },
        commands: {
          title: "Create Reusable Commands",
          description: "Commands are reusable prompts you invoke with /name to standardize common workflows across your team.",
          docsUrl: "https://cursor.com/docs/agent/chat/commands"
        },
        hooks: {
          title: "Automate with Hooks",
          description: "Hooks run custom scripts at lifecycle events to observe, control, and extend the agent loop.",
          docsUrl: "https://cursor.com/docs/hooks"
        }
      }, smf = [], omf = ["user", "team", "workspace"], amf = {
        user: "User",
        team: "Team",
        workspace: "Workspace",
        workspaces: "Workspaces",
        sources: "Sources"
      }, BIi = {
        skills: "skill",
        rules: "rule",
        agents: "subagent",
        mcps: "mcp",
        commands: "command"
      };
    }
  });
import { jsx as lmf, jsxs as m7k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as f7k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as g7k, useState as cmf, useLayoutEffect as v7k, useEffect as _7k } from "./react-runtime/react/esm-index-production.js";
function umf(t) {
  const e = f7k(19),
    {
      children: n,
      rightSticky: i,
      depKey: r
    } = t,
    s = g7k(null),
    [o, a] = cmf(!1),
    [l, c] = cmf(!1);
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    const A = s.current;
    A !== null && (a(A.scrollLeft > 4), c(A.scrollLeft < A.scrollWidth - A.clientWidth - 4));
  }, e[0] = u) : u = e[0];
  const d = u;
  let h;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    d();
    const A = requestAnimationFrame(d);
    return () => cancelAnimationFrame(A);
  }, e[1] = h) : h = e[1];
  let p;
  e[2] !== r ? (p = [d, r], e[2] = r, e[3] = p) : p = e[3], v7k(h, p);
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    const A = s.current;
    if (A === null) return;
    A.addEventListener("scroll", d, {
      passive: !0
    });
    const P = new ResizeObserver(d);
    P.observe(A);
    for (const M of Array.from(A.children)) P.observe(M);
    return () => {
      A.removeEventListener("scroll", d), P.disconnect();
    };
  }, e[4] = f) : f = e[4];
  let g;
  e[5] !== r ? (g = [d, r], e[5] = r, e[6] = g) : g = e[6], _7k(f, g);
  const _ = o && l ? "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)" : l ? "linear-gradient(to right, black calc(100% - 48px), transparent)" : o ? "linear-gradient(to right, transparent, black 48px)" : "none";
  let b;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (b = Cc(Kh.controlsScroll), e[7] = b) : b = e[7];
  const y = b;
  let S;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (S = Cc(Kh.controls), e[8] = S) : S = e[8];
  let k;
  e[9] !== _ ? (k = {
    ...y.style,
    scrollbarWidth: "none",
    maskImage: _,
    WebkitMaskImage: _
  }, e[9] = _, e[10] = k) : k = e[10];
  let w;
  e[11] !== n || e[12] !== k ? (w = lmf("div", {
    ref: s,
    className: y.className,
    style: k,
    children: n
  }), e[11] = n, e[12] = k, e[13] = w) : w = e[13];
  let T;
  e[14] !== i ? (T = i !== void 0 ? lmf("div", {
    ...Cc(Kh.controlsSticky),
    children: i
  }) : null, e[14] = i, e[15] = T) : T = e[15];
  let I;
  return e[16] !== T || e[17] !== w ? (I = m7k("div", {
    ...S,
    children: [w, T]
  }), e[16] = T, e[17] = w, e[18] = I) : I = e[18], I;
}
var dmf = L({
  "CustomizeManageControls.js"() {
    "use strict";

    E(), H4(), Nat();
  }
});
import { jsxs as Fol, jsx as nEt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hmf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qos(t) {
  const e = hmf(21),
    {
      title: n,
      description: i,
      docsUrl: r,
      onNew: s,
      onOpenConfig: o,
      onBrowse: a,
      onOpenDocsUrl: l,
      primaryAction: c
    } = t,
    u = c != null,
    d = !u && s !== void 0,
    h = !u && !d && o !== void 0,
    p = !u && !d && !h && a !== void 0,
    f = l !== void 0;
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Cc(Kh.empty), e[0] = g) : g = e[0];
  let _;
  e[1] !== n ? (_ = nEt(Jt, {
    size: "md",
    weight: "medium",
    color: "primary",
    children: n
  }), e[1] = n, e[2] = _) : _ = e[2];
  let b;
  e[3] !== i ? (b = nEt(Jt, {
    size: "sm",
    color: "secondary",
    children: i
  }), e[3] = i, e[4] = b) : b = e[4];
  let y;
  e[5] !== r || e[6] !== u || e[7] !== a || e[8] !== s || e[9] !== o || e[10] !== l || e[11] !== c || e[12] !== p || e[13] !== f || e[14] !== d || e[15] !== h ? (y = (u || d || h || p || f) && Fol("div", {
    ...Cc(Kh.emptyActions),
    children: [u && c, d && nEt(Fn, {
      variant: "secondary",
      size: "md",
      onClick: () => s(),
      leadingIcon: "add",
      children: "New"
    }), h && nEt(Fn, {
      variant: "secondary",
      size: "md",
      onClick: () => o(),
      leadingIcon: "file-arrow-right-up",
      children: "Open config"
    }), p && nEt(Fn, {
      variant: "secondary",
      size: "md",
      onClick: () => a(),
      children: "Browse Marketplace"
    }), f && nEt(Fn, {
      variant: "outline",
      size: "md",
      onClick: () => l(r),
      children: "Documentation"
    })]
  }), e[5] = r, e[6] = u, e[7] = a, e[8] = s, e[9] = o, e[10] = l, e[11] = c, e[12] = p, e[13] = f, e[14] = d, e[15] = h, e[16] = y) : y = e[16];
  let S;
  return e[17] !== _ || e[18] !== b || e[19] !== y ? (S = Fol("div", {
    ...g,
    children: [_, b, y]
  }), e[17] = _, e[18] = b, e[19] = y, e[20] = S) : S = e[20], S;
}
function UIi(t) {
  const e = hmf(4),
    {
      message: n
    } = t;
  let i, r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Cc(Kh.empty), r = nEt(Jt, {
    size: "md",
    weight: "medium",
    color: "primary",
    children: "No matches"
  }), e[0] = i, e[1] = r) : (i = e[0], r = e[1]);
  let s;
  return e[2] !== n ? (s = Fol("div", {
    ...i,
    children: [r, nEt(Jt, {
      size: "sm",
      color: "secondary",
      children: n
    })]
  }), e[2] = n, e[3] = s) : s = e[3], s;
}
var jIi = L({
  "CustomizeManageEmptyState.js"() {
    "use strict";

    E(), Rt(), H4(), Nat();
  }
});
import { jsx as zos, jsxs as $Ii } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b7k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as y7k } from "./react-runtime/react/esm-index-production.js";
function HIi(t) {
  const e = b7k(36),
    {
      title: n,
      items: i,
      renderRow: r,
      headerActions: s,
      visibleLimit: o
    } = t,
    a = o === void 0 ? Gos : o,
    [l, c] = y7k(!1),
    u = i.length,
    d = u > a;
  let h;
  e[0] !== d || e[1] !== l || e[2] !== i || e[3] !== a ? (h = l || !d ? i : i.slice(0, a), e[0] = d, e[1] = l, e[2] = i, e[3] = a, e[4] = h) : h = e[4];
  const p = h,
    f = u - a;
  let g, _, b;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = Cc(Kh.group), _ = Cc(Kh.groupHeader), b = Cc(Kh.groupTitle), e[5] = g, e[6] = _, e[7] = b) : (g = e[5], _ = e[6], b = e[7]);
  let y;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (y = Cc(Kh.groupTitleText), e[8] = y) : y = e[8];
  let S;
  e[9] !== n ? (S = zos(Jt, {
    size: "md",
    weight: "medium",
    color: "primary",
    className: y.className,
    children: n
  }), e[9] = n, e[10] = S) : S = e[10];
  let k;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (k = Cc(Kh.groupTitleCount), e[11] = k) : k = e[11];
  let w;
  e[12] !== u ? (w = zos(Jt, {
    size: "md",
    color: "tertiary",
    className: k.className,
    children: u
  }), e[12] = u, e[13] = w) : w = e[13];
  let T;
  e[14] !== S || e[15] !== w ? (T = $Ii("div", {
    ...b,
    children: [S, w]
  }), e[14] = S, e[15] = w, e[16] = T) : T = e[16];
  let I;
  e[17] !== s || e[18] !== T ? (I = $Ii("div", {
    ..._,
    children: [T, s]
  }), e[17] = s, e[18] = T, e[19] = I) : I = e[19];
  let A;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (A = Cc(Kh.card), e[20] = A) : A = e[20];
  let P;
  if (e[21] !== r || e[22] !== p) {
    let U;
    e[24] !== r ? (U = (j, $) => r(j, $), e[24] = r, e[25] = U) : U = e[25], P = p.map(U), e[21] = r, e[22] = p, e[23] = P;
  } else P = e[23];
  let M;
  e[26] !== P ? (M = zos("div", {
    ...A,
    children: P
  }), e[26] = P, e[27] = M) : M = e[27];
  let N;
  e[28] !== d || e[29] !== l || e[30] !== f ? (N = d && !l && $Ii("button", {
    type: "button",
    ...Cc(Kh.seeMore),
    onClick: () => c(!0),
    children: [$Ii("span", {
      children: ["Show ", f, " more"]
    }), zos($t, {
      name: "chevron-down",
      size: "xs",
      "aria-hidden": !0
    })]
  }), e[28] = d, e[29] = l, e[30] = f, e[31] = N) : N = e[31];
  let O;
  return e[32] !== I || e[33] !== M || e[34] !== N ? (O = $Ii("section", {
    ...g,
    children: [I, M, N]
  }), e[32] = I, e[33] = M, e[34] = N, e[35] = O) : O = e[35], O;
}
var Vos = L({
  "CustomizeManageGroupShell.js"() {
    "use strict";

    E(), Rt(), H4(), Nat(), Lat();
  }
});
import { jsx as b1, jsxs as bJ, Fragment as S7k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NVt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as WIi } from "./react-runtime/react/esm-index-production.js";
function k7k(t) {
  const e = NVt(7),
    {
      kind: n,
      pluginLogoUrl: i
    } = t,
    [r, s] = WIi(!1);
  if (i !== void 0 && i !== "" && !r) {
    let l;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => s(!0), e[0] = l) : l = e[0];
    let c;
    return e[1] !== i ? (c = b1("img", {
      src: i,
      alt: "",
      draggable: !1,
      className: "cursor-ui-h8yej3 cursor-ui-5yr21d cursor-ui-19kjcj4 cursor-ui-1lliihq",
      onError: l
    }), e[1] = i, e[2] = c) : c = e[2], c;
  }
  let o;
  e[3] !== n ? (o = s7k(n), e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== o ? (a = b1($t, {
    name: o,
    size: "sm",
    "aria-hidden": !0
  }), e[5] = o, e[6] = a) : a = e[6], a;
}
function Bol(t) {
  const e = NVt(3);
  let n;
  if (e[0] !== t) {
    const {
        visibleLimit: i
      } = t === void 0 ? {} : t,
      r = i === void 0 ? Gos : i;
    let s;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = Cc(Kh.card), e[2] = s) : s = e[2], n = b1("div", {
      ...s,
      role: "status",
      "aria-busy": "true",
      "aria-label": "Loading",
      children: Array.from({
        length: r
      }, w7k)
    }), e[0] = t, e[1] = n;
  } else n = e[1];
  return n;
}
function w7k(t, e) {
  return bJ("div", {
    ...Cc(Kh.skeletonRow, e > 0 && Kh.rowDivided),
    children: [b1("span", {
      ...Cc(Kh.skeletonIcon)
    }), bJ("div", {
      ...Cc(Kh.skeletonLines),
      children: [b1("span", {
        ...Cc(Kh.skeletonLine, Kh.skeletonLineName)
      }), b1("span", {
        ...Cc(Kh.skeletonLine, Kh.skeletonLineByline)
      })]
    })]
  }, e);
}
function pmf(t) {
  const e = NVt(27),
    {
      label: n,
      appearance: i,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o
    } = t,
    a = n === void 0 ? "Add" : n,
    l = i === void 0 ? "outline" : i;
  let c;
  e[0] !== l ? (c = l === "monochrome" ? {
    variant: "primary",
    tone: "monochrome",
    size: "md"
  } : {
    variant: "outline",
    size: "md"
  }, e[0] = l, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = b1($t, {
    name: "add",
    size: "xs",
    "aria-hidden": !0
  }), e[2] = d) : d = e[2];
  let h;
  e[3] !== a ? (h = bJ(S7k, {
    children: [d, a]
  }), e[3] = a, e[4] = h) : h = e[4];
  const p = h;
  if (s === void 0 && o === void 0) {
    let k;
    e[5] !== r ? (k = () => r?.(), e[5] = r, e[6] = k) : k = e[6];
    let w;
    return e[7] !== u || e[8] !== p || e[9] !== k ? (w = b1(Fn, {
      ...u,
      onClick: k,
      children: p
    }), e[7] = u, e[8] = p, e[9] = k, e[10] = w) : w = e[10], w;
  }
  let f;
  e[11] !== u || e[12] !== p ? (f = b1(mn.Trigger, {
    children: b1(Fn, {
      ...u,
      children: p
    })
  }), e[11] = u, e[12] = p, e[13] = f) : f = e[13];
  let g;
  e[14] !== r ? (g = b1(mn.Item, {
    onSelect: () => r?.(),
    children: "From Marketplace"
  }), e[14] = r, e[15] = g) : g = e[15];
  let _;
  e[16] !== s ? (_ = s !== void 0 ? b1(mn.Item, {
    onSelect: s,
    children: "From GitHub Repository"
  }) : null, e[16] = s, e[17] = _) : _ = e[17];
  let b;
  e[18] !== o ? (b = o !== void 0 ? b1(mn.Item, {
    onSelect: o,
    children: "From Local Repository"
  }) : null, e[18] = o, e[19] = b) : b = e[19];
  let y;
  e[20] !== g || e[21] !== _ || e[22] !== b ? (y = bJ(mn.Content, {
    "aria-label": "Add plugin source",
    children: [g, _, b]
  }), e[20] = g, e[21] = _, e[22] = b, e[23] = y) : y = e[23];
  let S;
  return e[24] !== y || e[25] !== f ? (S = bJ(mn, {
    returnFocusOnSelect: !1,
    children: [f, y]
  }), e[24] = y, e[25] = f, e[26] = S) : S = e[26], S;
}
function mmf(t) {
  if (t.kind !== "primitive" || t.primitive.filePath === "") return;
  const e = t.primitive.filePath.replace(/\\/g, "/"),
    n = [...e.matchAll(gmf)],
    i = n[n.length - 1];
  return i === void 0 ? e : e.slice(i.index + 1);
}
function C7k(t) {
  const e = new Map();
  for (const i of t) {
    const r = mmf(i);
    r !== void 0 && e.set(r, (e.get(r) ?? 0) + 1);
  }
  const n = new Map();
  for (const i of t) {
    const r = mmf(i);
    n.set(i.id, r !== void 0 && e.get(r) === 1 ? r : i.id);
  }
  return n;
}
function fmf(t) {
  const e = NVt(24),
    {
      group: n,
      actions: i,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o,
      onCreatePrimitive: a,
      visibleLimit: l
    } = t,
    [c, u] = WIi(!1);
  let d;
  e[0] !== n.items ? (d = C7k(n.items), e[0] = n.items, e[1] = d) : d = e[1];
  const h = d,
    p = n.removable && i.onUninstallPlugin !== void 0,
    f = n.addLabel !== void 0,
    g = n.createKind;
  let _;
  e[2] !== p || e[3] !== g || e[4] !== c || e[5] !== n.addLabel || e[6] !== n.createScope || e[7] !== s || e[8] !== o || e[9] !== r || e[10] !== a || e[11] !== f ? (_ = p || f ? bJ("div", {
    ...Cc(Kh.groupActions),
    children: [p && b1(Fn, {
      variant: "text",
      size: "md",
      onClick: () => u(T7k),
      children: c ? "Done" : "Edit"
    }), f && (g !== void 0 ? b1(Fn, {
      variant: "outline",
      size: "md",
      onClick: () => a(g, n.createScope),
      leadingIcon: "add",
      children: n.addLabel
    }) : b1(pmf, {
      label: n.addLabel,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o
    }))]
  }) : void 0, e[2] = p, e[3] = g, e[4] = c, e[5] = n.addLabel, e[6] = n.createScope, e[7] = s, e[8] = o, e[9] = r, e[10] = a, e[11] = f, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== i || e[14] !== c || e[15] !== n.removable || e[16] !== h ? (y = (k, w) => b1(A7k, {
    item: k,
    showDivider: w > 0,
    editing: c && n.removable,
    actions: i
  }, h.get(k.id) ?? k.id), e[13] = i, e[14] = c, e[15] = n.removable, e[16] = h, e[17] = y) : y = e[17];
  let S;
  return e[18] !== n.items || e[19] !== n.title || e[20] !== b || e[21] !== y || e[22] !== l ? (S = b1(HIi, {
    title: n.title,
    items: n.items,
    visibleLimit: l,
    headerActions: b,
    renderRow: y
  }), e[18] = n.items, e[19] = n.title, e[20] = b, e[21] = y, e[22] = l, e[23] = S) : S = e[23], S;
}
function T7k(t) {
  return !t;
}
function E7k(t) {
  const e = NVt(26),
    {
      value: n,
      onSave: i,
      onCancel: r
    } = t,
    [s, o] = WIi(n),
    a = I7k;
  let l;
  e[0] !== s || e[1] !== i ? (l = () => {
    s.trim().length !== 0 && i(s.trim());
  }, e[0] = s, e[1] = i, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = Cc(Kh.rowEdit), e[3] = u) : u = e[3];
  let d;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (d = Cc(Kh.rowEditInput), e[4] = d) : d = e[4];
  let h;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (h = T => o(T.target.value), e[5] = h) : h = e[5];
  let p;
  e[6] !== r || e[7] !== c ? (p = T => {
    T.key === "Escape" ? r() : (T.metaKey || T.ctrlKey) && T.key === "Enter" && c();
  }, e[6] = r, e[7] = c, e[8] = p) : p = e[8];
  let f;
  e[9] !== s || e[10] !== p ? (f = b1("textarea", {
    ref: a,
    ...d,
    rows: 4,
    value: s,
    placeholder: "Style request, response language, tone...",
    onChange: h,
    onKeyDown: p
  }), e[9] = s, e[10] = p, e[11] = f) : f = e[11];
  let g;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (g = Cc(Kh.rowEditFooter), e[12] = g) : g = e[12];
  let _;
  e[13] !== r ? (_ = b1(Fn, {
    variant: "ghost",
    size: "sm",
    onClick: r,
    children: "Cancel"
  }), e[13] = r, e[14] = _) : _ = e[14];
  let b;
  e[15] !== s ? (b = s.trim(), e[15] = s, e[16] = b) : b = e[16];
  const y = b.length === 0;
  let S;
  e[17] !== c || e[18] !== y ? (S = b1(Fn, {
    variant: "secondary",
    size: "sm",
    onClick: c,
    disabled: y,
    children: "Save"
  }), e[17] = c, e[18] = y, e[19] = S) : S = e[19];
  let k;
  e[20] !== S || e[21] !== _ ? (k = bJ("div", {
    ...g,
    children: [_, S]
  }), e[20] = S, e[21] = _, e[22] = k) : k = e[22];
  let w;
  return e[23] !== k || e[24] !== f ? (w = bJ("div", {
    ...u,
    children: [f, k]
  }), e[23] = k, e[24] = f, e[25] = w) : w = e[25], w;
}
function I7k(t) {
  t !== null && t.focus();
}
function x7k(t) {
  const e = NVt(11),
    {
      plugin: n,
      onInstallPlugin: i
    } = t,
    [r, s] = WIi(!1);
  if (i === void 0) return null;
  const o = `Add ${n.displayName}`;
  let a;
  e[0] !== i || e[1] !== n ? (a = () => {
    s(!0), i(n).finally(() => s(!1));
  }, e[0] = i, e[1] = n, e[2] = a) : a = e[2];
  let l;
  e[3] !== r ? (l = r && b1($t, {
    name: "circle-dashed",
    modifier: "spin",
    size: "xs",
    "aria-hidden": !0
  }), e[3] = r, e[4] = l) : l = e[4];
  const c = r ? "Adding..." : "Add";
  let u;
  return e[5] !== r || e[6] !== o || e[7] !== a || e[8] !== l || e[9] !== c ? (u = bJ(Fn, {
    variant: "secondary",
    size: "sm",
    rounded: !0,
    disabled: r,
    "aria-label": o,
    onClick: a,
    children: [l, c]
  }), e[5] = r, e[6] = o, e[7] = a, e[8] = l, e[9] = c, e[10] = u) : u = e[10], u;
}