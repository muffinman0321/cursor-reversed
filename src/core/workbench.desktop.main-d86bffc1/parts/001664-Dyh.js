function Dyh(e) {
  const [t, n] = e.kind === "primitive" ? [e.primitive.parseError, "Error parsing skill"] : [e.plugin.loadError, "Error loading plugin"];
  return t !== void 0 && t.length > 0 ? {
    label: n,
    details: t
  } : void 0;
}
function Em_(e) {
  if (e.kind !== "primitive" || Dyh(e) !== void 0) return;
  const t = e.primitive.warnings;
  return t !== void 0 && t.length > 0 ? t : void 0;
}
function Im_(e) {
  switch (e) {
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
function xm_(e) {
  return e.publisher?.displayName ?? e.description;
}
function Pyh(e, t) {
  if (e.scope !== "plugin") return;
  if (e.pluginId !== void 0) {
    const i = t.find(r => r.id === e.pluginId);
    if (i !== void 0) return i;
  }
  const n = t.filter(i => {
    const r = i.marketplace?.id;
    if (e.marketplaceId !== void 0 && r !== void 0 && r.toString() === e.marketplaceId) return !0;
    if (e.sourceLabel === void 0) return !1;
    const s = e.sourceLabel.toLowerCase();
    return i.name.toLowerCase() === s || i.displayName.toLowerCase() === s || i.id.toLowerCase() === s;
  });
  return n.length === 1 ? n[0] : void 0;
}
function Am_(e) {
  return e.enabled ? e.connectProgressLabel !== void 0 ? "connecting" : e.needsAttention ? e.attentionAction === "showOutput" ? "error" : e.attentionAction === "authenticate" ? "needsAuth" : "degraded" : "connected" : "disabled";
}
function Rm_(e) {
  switch (e) {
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
function Mm_(e) {
  if (e.needsAttention) return e.statusSummary ?? e.statusLabel ?? "Needs Authentication";
  if (!e.enabled) return "Disabled";
  const t = e.tools?.filter(i => i.enabled).length ?? e.toolCount,
    n = `${t} tool${t === 1 ? "" : "s"}`;
  if (e.resourceCount > 0) {
    const i = `${e.resourceCount} resource${e.resourceCount === 1 ? "" : "s"}`;
    return `${n}, ${i} enabled`;
  }
  return `${n} enabled`;
}
function Dm_(e) {
  switch (e.scope) {
    case "user":
      return "User";
    case "team":
      return "Team";
    case "project":
      return Z0t(e.ownerWorkspaceLabel, "Workspace");
    case "plugin":
      return "Plugin";
    case "dashboard":
      return "Dashboard";
    default:
      return "Other";
  }
}
function Pm_(e, t) {
  return t === "name" ? [...e].sort((n, i) => n.name.toLowerCase().localeCompare(i.name.toLowerCase())) : [...e];
}
function Lm_(e) {
  const t = new Map();
  for (const n of e) {
    const i = t.get(n.sourceKey);
    i === void 0 ? t.set(n.sourceKey, {
      key: n.sourceKey,
      title: n.sourceTitle,
      hooks: [n],
      canOpenConfig: n.canOpenConfig
    }) : i.hooks.push(n);
  }
  return [...t.values()];
}
function Nm_(e, t, n, i, r, s, o = !1) {
  const a = c => o ? [...c] : Pm_(c, n);
  if (t === "status") {
    const c = a(e.filter(h => h.needsAttention)),
      l = a(e.filter(h => !h.needsAttention)),
      u = [];
    return c.length > 0 && u.push({
      key: "needs-attention",
      title: "Needs Attention",
      servers: c
    }), l.length > 0 && u.push({
      key: "connected",
      title: "Connected",
      servers: l
    }), u;
  }
  return Myh(e, c => c.scope, (c, l) => ({
    key: `scope:${c}`,
    title: bJi(c === "other" ? void 0 : c, i, r, s),
    servers: a(l)
  }));
}
var kJi,
  Lyh,
  Nyh,
  Nqt,
  KTe,
  Oyh,
  Fyh,
  Byh,
  d5n,
  F7e = W({
    "CustomizeManage.utils.js"() {
      "use strict";

      I(), kJi = 5, Lyh = 15, Nyh = ["user", "plugin", "team", "dashboard", "project", "other"], Nqt = [{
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
      }], KTe = {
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
      }, Oyh = [], Fyh = ["user", "team", "workspace"], Byh = {
        user: "User",
        team: "Team",
        workspace: "Workspace",
        workspaces: "Workspaces",
        sources: "Sources"
      }, d5n = {
        skills: "skill",
        rules: "rule",
        agents: "subagent",
        mcps: "mcp",
        commands: "command"
      };
    }
  });
import { jsx as Uyh, jsxs as Om_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fm_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Bm_, useState as $yh, useLayoutEffect as Um_, useEffect as $m_ } from "./react-runtime/react/esm-index-production.js";
function Hyh(e) {
  const t = Fm_(19),
    {
      children: n,
      rightSticky: i,
      depKey: r
    } = e,
    s = Bm_(null),
    [o, a] = $yh(!1),
    [c, l] = $yh(!1);
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    const L = s.current;
    L !== null && (a(L.scrollLeft > 4), l(L.scrollLeft < L.scrollWidth - L.clientWidth - 4));
  }, t[0] = u) : u = t[0];
  const h = u;
  let p;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (p = () => {
    h();
    const L = requestAnimationFrame(h);
    return () => cancelAnimationFrame(L);
  }, t[1] = p) : p = t[1];
  let g;
  t[2] !== r ? (g = [h, r], t[2] = r, t[3] = g) : g = t[3], Um_(p, g);
  let f;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = () => {
    const L = s.current;
    if (L === null) return;
    L.addEventListener("scroll", h, {
      passive: !0
    });
    const O = new ResizeObserver(h);
    O.observe(L);
    for (const F of Array.from(L.children)) O.observe(F);
    return () => {
      L.removeEventListener("scroll", h), O.disconnect();
    };
  }, t[4] = f) : f = t[4];
  let v;
  t[5] !== r ? (v = [h, r], t[5] = r, t[6] = v) : v = t[6], $m_(f, v);
  const b = o && c ? "linear-gradient(to right, transparent, black 48px, black calc(100% - 48px), transparent)" : c ? "linear-gradient(to right, black calc(100% - 48px), transparent)" : o ? "linear-gradient(to right, transparent, black 48px)" : "none";
  let y;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (y = dc(gd.controlsScroll), t[7] = y) : y = t[7];
  const w = y;
  let E;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (E = dc(gd.controls), t[8] = E) : E = t[8];
  let x;
  t[9] !== b ? (x = {
    ...w.style,
    scrollbarWidth: "none",
    maskImage: b,
    WebkitMaskImage: b
  }, t[9] = b, t[10] = x) : x = t[10];
  let A;
  t[11] !== n || t[12] !== x ? (A = Uyh("div", {
    ref: s,
    className: w.className,
    style: x,
    children: n
  }), t[11] = n, t[12] = x, t[13] = A) : A = t[13];
  let M;
  t[14] !== i ? (M = i !== void 0 ? Uyh("div", {
    ...dc(gd.controlsSticky),
    children: i
  }) : null, t[14] = i, t[15] = M) : M = t[15];
  let D;
  return t[16] !== M || t[17] !== A ? (D = Om_("div", {
    ...E,
    children: [A, M]
  }), t[16] = M, t[17] = A, t[18] = D) : D = t[18], D;
}
var Wyh = W({
  "CustomizeManageControls.js"() {
    "use strict";

    I(), mB(), O7e();
  }
});
import { jsxs as DCo, jsx as eit } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Gyh } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wJi(e) {
  const t = Gyh(21),
    {
      title: n,
      description: i,
      docsUrl: r,
      onNew: s,
      onOpenConfig: o,
      onBrowse: a,
      onOpenDocsUrl: c,
      primaryAction: l
    } = e,
    u = l != null,
    h = !u && s !== void 0,
    p = !u && !h && o !== void 0,
    g = !u && !h && !p && a !== void 0,
    f = c !== void 0;
  let v;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (v = dc(gd.empty), t[0] = v) : v = t[0];
  let b;
  t[1] !== n ? (b = eit($s, {
    size: "md",
    weight: "medium",
    color: "primary",
    children: n
  }), t[1] = n, t[2] = b) : b = t[2];
  let y;
  t[3] !== i ? (y = eit($s, {
    size: "sm",
    color: "secondary",
    children: i
  }), t[3] = i, t[4] = y) : y = t[4];
  let w;
  t[5] !== r || t[6] !== u || t[7] !== a || t[8] !== s || t[9] !== o || t[10] !== c || t[11] !== l || t[12] !== g || t[13] !== f || t[14] !== h || t[15] !== p ? (w = (u || h || p || g || f) && DCo("div", {
    ...dc(gd.emptyActions),
    children: [u && l, h && eit(Sr, {
      variant: "secondary",
      size: "md",
      onClick: () => s(),
      leadingIcon: "add",
      children: "New"
    }), p && eit(Sr, {
      variant: "secondary",
      size: "md",
      onClick: () => o(),
      leadingIcon: "file-arrow-right-up",
      children: "Open config"
    }), g && eit(Sr, {
      variant: "secondary",
      size: "md",
      onClick: () => a(),
      children: "Browse Marketplace"
    }), f && eit(Sr, {
      variant: "outline",
      size: "md",
      onClick: () => c(r),
      children: "Documentation"
    })]
  }), t[5] = r, t[6] = u, t[7] = a, t[8] = s, t[9] = o, t[10] = c, t[11] = l, t[12] = g, t[13] = f, t[14] = h, t[15] = p, t[16] = w) : w = t[16];
  let E;
  return t[17] !== b || t[18] !== y || t[19] !== w ? (E = DCo("div", {
    ...v,
    children: [b, y, w]
  }), t[17] = b, t[18] = y, t[19] = w, t[20] = E) : E = t[20], E;
}
function h5n(e) {
  const t = Gyh(4),
    {
      message: n
    } = e;
  let i, r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = dc(gd.empty), r = eit($s, {
    size: "md",
    weight: "medium",
    color: "primary",
    children: "No matches"
  }), t[0] = i, t[1] = r) : (i = t[0], r = t[1]);
  let s;
  return t[2] !== n ? (s = DCo("div", {
    ...i,
    children: [r, eit($s, {
      size: "sm",
      color: "secondary",
      children: n
    })]
  }), t[2] = n, t[3] = s) : s = t[3], s;
}
var p5n = W({
  "CustomizeManageEmptyState.js"() {
    "use strict";

    I(), mi(), mB(), O7e();
  }
});
import { jsx as CJi, jsxs as m5n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Hm_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Wm_ } from "./react-runtime/react/esm-index-production.js";
function g5n(e) {
  const t = Hm_(36),
    {
      title: n,
      items: i,
      renderRow: r,
      headerActions: s,
      visibleLimit: o
    } = e,
    a = o === void 0 ? kJi : o,
    [c, l] = Wm_(!1),
    u = i.length,
    h = u > a;
  let p;
  t[0] !== h || t[1] !== c || t[2] !== i || t[3] !== a ? (p = c || !h ? i : i.slice(0, a), t[0] = h, t[1] = c, t[2] = i, t[3] = a, t[4] = p) : p = t[4];
  const g = p,
    f = u - a;
  let v, b, y;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (v = dc(gd.group), b = dc(gd.groupHeader), y = dc(gd.groupTitle), t[5] = v, t[6] = b, t[7] = y) : (v = t[5], b = t[6], y = t[7]);
  let w;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (w = dc(gd.groupTitleText), t[8] = w) : w = t[8];
  let E;
  t[9] !== n ? (E = CJi($s, {
    size: "md",
    weight: "medium",
    color: "primary",
    className: w.className,
    children: n
  }), t[9] = n, t[10] = E) : E = t[10];
  let x;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (x = dc(gd.groupTitleCount), t[11] = x) : x = t[11];
  let A;
  t[12] !== u ? (A = CJi($s, {
    size: "md",
    color: "tertiary",
    className: x.className,
    children: u
  }), t[12] = u, t[13] = A) : A = t[13];
  let M;
  t[14] !== E || t[15] !== A ? (M = m5n("div", {
    ...y,
    children: [E, A]
  }), t[14] = E, t[15] = A, t[16] = M) : M = t[16];
  let D;
  t[17] !== s || t[18] !== M ? (D = m5n("div", {
    ...b,
    children: [M, s]
  }), t[17] = s, t[18] = M, t[19] = D) : D = t[19];
  let L;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (L = dc(gd.card), t[20] = L) : L = t[20];
  let O;
  if (t[21] !== r || t[22] !== g) {
    let G;
    t[24] !== r ? (G = (j, q) => r(j, q), t[24] = r, t[25] = G) : G = t[25], O = g.map(G), t[21] = r, t[22] = g, t[23] = O;
  } else O = t[23];
  let F;
  t[26] !== O ? (F = CJi("div", {
    ...L,
    children: O
  }), t[26] = O, t[27] = F) : F = t[27];
  let H;
  t[28] !== h || t[29] !== c || t[30] !== f ? (H = h && !c && m5n("button", {
    type: "button",
    ...dc(gd.seeMore),
    onClick: () => l(!0),
    children: [m5n("span", {
      children: ["Show ", f, " more"]
    }), CJi(ki, {
      name: "chevron-down",
      size: "xs",
      "aria-hidden": !0
    })]
  }), t[28] = h, t[29] = c, t[30] = f, t[31] = H) : H = t[31];
  let B;
  return t[32] !== D || t[33] !== F || t[34] !== H ? (B = m5n("section", {
    ...v,
    children: [D, F, H]
  }), t[32] = D, t[33] = F, t[34] = H, t[35] = B) : B = t[35], B;
}
var TJi = W({
  "CustomizeManageGroupShell.js"() {
    "use strict";

    I(), mi(), mB(), O7e(), F7e();
  }
});
import { jsx as __, jsxs as GG, Fragment as Gm_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as J0t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as f5n } from "./react-runtime/react/esm-index-production.js";
function jm_(e) {
  const t = J0t(7),
    {
      kind: n,
      pluginLogoUrl: i
    } = e,
    [r, s] = f5n(!1);
  if (i !== void 0 && i !== "" && !r) {
    let c;
    t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = () => s(!0), t[0] = c) : c = t[0];
    let l;
    return t[1] !== i ? (l = __("img", {
      src: i,
      alt: "",
      draggable: !1,
      className: "cursor-ui-h8yej3 cursor-ui-5yr21d cursor-ui-19kjcj4 cursor-ui-1lliihq",
      onError: c
    }), t[1] = i, t[2] = l) : l = t[2], l;
  }
  let o;
  t[3] !== n ? (o = Im_(n), t[3] = n, t[4] = o) : o = t[4];
  let a;
  return t[5] !== o ? (a = __(ki, {
    name: o,
    size: "sm",
    "aria-hidden": !0
  }), t[5] = o, t[6] = a) : a = t[6], a;
}
function PCo(e) {
  const t = J0t(3);
  let n;
  if (t[0] !== e) {
    const {
        visibleLimit: i
      } = e === void 0 ? {} : e,
      r = i === void 0 ? kJi : i;
    let s;
    t[2] === Symbol.for("react.memo_cache_sentinel") ? (s = dc(gd.card), t[2] = s) : s = t[2], n = __("div", {
      ...s,
      role: "status",
      "aria-busy": "true",
      "aria-label": "Loading",
      children: Array.from({
        length: r
      }, Vm_)
    }), t[0] = e, t[1] = n;
  } else n = t[1];
  return n;
}
function Vm_(e, t) {
  return GG("div", {
    ...dc(gd.skeletonRow, t > 0 && gd.rowDivided),
    children: [__("span", {
      ...dc(gd.skeletonIcon)
    }), GG("div", {
      ...dc(gd.skeletonLines),
      children: [__("span", {
        ...dc(gd.skeletonLine, gd.skeletonLineName)
      }), __("span", {
        ...dc(gd.skeletonLine, gd.skeletonLineByline)
      })]
    })]
  }, t);
}
function jyh(e) {
  const t = J0t(27),
    {
      label: n,
      appearance: i,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o
    } = e,
    a = n === void 0 ? "Add" : n,
    c = i === void 0 ? "outline" : i;
  let l;
  t[0] !== c ? (l = c === "monochrome" ? {
    variant: "primary",
    tone: "monochrome",
    size: "md"
  } : {
    variant: "outline",
    size: "md"
  }, t[0] = c, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = __(ki, {
    name: "add",
    size: "xs",
    "aria-hidden": !0
  }), t[2] = h) : h = t[2];
  let p;
  t[3] !== a ? (p = GG(Gm_, {
    children: [h, a]
  }), t[3] = a, t[4] = p) : p = t[4];
  const g = p;
  if (s === void 0 && o === void 0) {
    let x;
    t[5] !== r ? (x = () => r?.(), t[5] = r, t[6] = x) : x = t[6];
    let A;
    return t[7] !== u || t[8] !== g || t[9] !== x ? (A = __(Sr, {
      ...u,
      onClick: x,
      children: g
    }), t[7] = u, t[8] = g, t[9] = x, t[10] = A) : A = t[10], A;
  }
  let f;
  t[11] !== u || t[12] !== g ? (f = __(Pi.Trigger, {
    children: __(Sr, {
      ...u,
      children: g
    })
  }), t[11] = u, t[12] = g, t[13] = f) : f = t[13];
  let v;
  t[14] !== r ? (v = __(Pi.Item, {
    onSelect: () => r?.(),
    children: "From Marketplace"
  }), t[14] = r, t[15] = v) : v = t[15];
  let b;
  t[16] !== s ? (b = s !== void 0 ? __(Pi.Item, {
    onSelect: s,
    children: "From GitHub Repository"
  }) : null, t[16] = s, t[17] = b) : b = t[17];
  let y;
  t[18] !== o ? (y = o !== void 0 ? __(Pi.Item, {
    onSelect: o,
    children: "From Local Repository"
  }) : null, t[18] = o, t[19] = y) : y = t[19];
  let w;
  t[20] !== v || t[21] !== b || t[22] !== y ? (w = GG(Pi.Content, {
    "aria-label": "Add plugin source",
    children: [v, b, y]
  }), t[20] = v, t[21] = b, t[22] = y, t[23] = w) : w = t[23];
  let E;
  return t[24] !== w || t[25] !== f ? (E = GG(Pi, {
    returnFocusOnSelect: !1,
    children: [f, w]
  }), t[24] = w, t[25] = f, t[26] = E) : E = t[26], E;
}
function Vyh(e) {
  if (e.kind !== "primitive" || e.primitive.filePath === "") return;
  const t = e.primitive.filePath.replace(/\\/g, "/"),
    n = [...t.matchAll(zyh)],
    i = n[n.length - 1];
  return i === void 0 ? t : t.slice(i.index + 1);
}
function qm_(e) {
  const t = new Map();
  for (const i of e) {
    const r = Vyh(i);
    r !== void 0 && t.set(r, (t.get(r) ?? 0) + 1);
  }
  const n = new Map();
  for (const i of e) {
    const r = Vyh(i);
    n.set(i.id, r !== void 0 && t.get(r) === 1 ? r : i.id);
  }
  return n;
}
function qyh(e) {
  const t = J0t(24),
    {
      group: n,
      actions: i,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o,
      onCreatePrimitive: a,
      visibleLimit: c
    } = e,
    [l, u] = f5n(!1);
  let h;
  t[0] !== n.items ? (h = qm_(n.items), t[0] = n.items, t[1] = h) : h = t[1];
  const p = h,
    g = n.removable && i.onUninstallPlugin !== void 0,
    f = n.addLabel !== void 0,
    v = n.createKind;
  let b;
  t[2] !== g || t[3] !== v || t[4] !== l || t[5] !== n.addLabel || t[6] !== n.createScope || t[7] !== s || t[8] !== o || t[9] !== r || t[10] !== a || t[11] !== f ? (b = g || f ? GG("div", {
    ...dc(gd.groupActions),
    children: [g && __(Sr, {
      variant: "text",
      size: "md",
      onClick: () => u(zm_),
      children: l ? "Done" : "Edit"
    }), f && (v !== void 0 ? __(Sr, {
      variant: "outline",
      size: "md",
      onClick: () => a(v, n.createScope),
      leadingIcon: "add",
      children: n.addLabel
    }) : __(jyh, {
      label: n.addLabel,
      onBrowse: r,
      onAddPluginFromGitHubRepo: s,
      onAddPluginFromLocalRepo: o
    }))]
  }) : void 0, t[2] = g, t[3] = v, t[4] = l, t[5] = n.addLabel, t[6] = n.createScope, t[7] = s, t[8] = o, t[9] = r, t[10] = a, t[11] = f, t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] !== i || t[14] !== l || t[15] !== n.removable || t[16] !== p ? (w = (x, A) => __(Zm_, {
    item: x,
    showDivider: A > 0,
    editing: l && n.removable,
    actions: i
  }, p.get(x.id) ?? x.id), t[13] = i, t[14] = l, t[15] = n.removable, t[16] = p, t[17] = w) : w = t[17];
  let E;
  return t[18] !== n.items || t[19] !== n.title || t[20] !== y || t[21] !== w || t[22] !== c ? (E = __(g5n, {
    title: n.title,
    items: n.items,
    visibleLimit: c,
    headerActions: y,
    renderRow: w
  }), t[18] = n.items, t[19] = n.title, t[20] = y, t[21] = w, t[22] = c, t[23] = E) : E = t[23], E;
}
function zm_(e) {
  return !e;
}
function Km_(e) {
  const t = J0t(26),
    {
      value: n,
      onSave: i,
      onCancel: r
    } = e,
    [s, o] = f5n(n),
    a = Ym_;
  let c;
  t[0] !== s || t[1] !== i ? (c = () => {
    s.trim().length !== 0 && i(s.trim());
  }, t[0] = s, t[1] = i, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = dc(gd.rowEdit), t[3] = u) : u = t[3];
  let h;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (h = dc(gd.rowEditInput), t[4] = h) : h = t[4];
  let p;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (p = M => o(M.target.value), t[5] = p) : p = t[5];
  let g;
  t[6] !== r || t[7] !== l ? (g = M => {
    M.key === "Escape" ? r() : (M.metaKey || M.ctrlKey) && M.key === "Enter" && l();
  }, t[6] = r, t[7] = l, t[8] = g) : g = t[8];
  let f;
  t[9] !== s || t[10] !== g ? (f = __("textarea", {
    ref: a,
    ...h,
    rows: 4,
    value: s,
    placeholder: "Style request, response language, tone...",
    onChange: p,
    onKeyDown: g
  }), t[9] = s, t[10] = g, t[11] = f) : f = t[11];
  let v;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (v = dc(gd.rowEditFooter), t[12] = v) : v = t[12];
  let b;
  t[13] !== r ? (b = __(Sr, {
    variant: "ghost",
    size: "sm",
    onClick: r,
    children: "Cancel"
  }), t[13] = r, t[14] = b) : b = t[14];
  let y;
  t[15] !== s ? (y = s.trim(), t[15] = s, t[16] = y) : y = t[16];
  const w = y.length === 0;
  let E;
  t[17] !== l || t[18] !== w ? (E = __(Sr, {
    variant: "secondary",
    size: "sm",
    onClick: l,
    disabled: w,
    children: "Save"
  }), t[17] = l, t[18] = w, t[19] = E) : E = t[19];
  let x;
  t[20] !== E || t[21] !== b ? (x = GG("div", {
    ...v,
    children: [b, E]
  }), t[20] = E, t[21] = b, t[22] = x) : x = t[22];
  let A;
  return t[23] !== x || t[24] !== f ? (A = GG("div", {
    ...u,
    children: [f, x]
  }), t[23] = x, t[24] = f, t[25] = A) : A = t[25], A;
}
function Ym_(e) {
  e !== null && e.focus();
}
function Xm_(e) {
  const t = J0t(11),
    {
      plugin: n,
      onInstallPlugin: i
    } = e,
    [r, s] = f5n(!1);
  if (i === void 0) return null;
  const o = `Add ${n.displayName}`;
  let a;
  t[0] !== i || t[1] !== n ? (a = () => {
    s(!0), i(n).finally(() => s(!1));
  }, t[0] = i, t[1] = n, t[2] = a) : a = t[2];
  let c;
  t[3] !== r ? (c = r && __(ki, {
    name: "circle-dashed",
    modifier: "spin",
    size: "xs",
    "aria-hidden": !0
  }), t[3] = r, t[4] = c) : c = t[4];
  const l = r ? "Adding..." : "Add";
  let u;
  return t[5] !== r || t[6] !== o || t[7] !== a || t[8] !== c || t[9] !== l ? (u = GG(Sr, {
    variant: "secondary",
    size: "sm",
    rounded: !0,
    disabled: r,
    "aria-label": o,
    onClick: a,
    children: [c, l]
  }), t[5] = r, t[6] = o, t[7] = a, t[8] = c, t[9] = l, t[10] = u) : u = t[10], u;
}