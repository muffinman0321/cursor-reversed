function _v_(e) {
  return e + 1;
}
function bv_(e) {
  return Math.max(1, e - 1);
}
function yv_(e) {
  return {
    value: e.displayName
  };
}
function Sv_(e) {
  return {
    value: e.id,
    label: e.displayName,
    leading: Nb(ki, {
      name: "briefcase",
      size: "sm",
      rootStyle: OJi.leaderboardWorkspaceOptionIcon,
      "aria-hidden": !0
    })
  };
}
function kv_(e) {
  return {
    value: e.id,
    label: e.label
  };
}
function wv_(e, t) {
  return t.count - e.count || e.plugin.displayName.localeCompare(t.plugin.displayName);
}
function Cv_(e) {
  return {
    value: e.displayName
  };
}
function Tv_(e) {
  return e.id;
}
function Ev_(e) {
  return e.id;
}
function Iv_() {
  return new Map();
}
function xv_(e, t) {
  return e.kind === "scope" && e.scope === t;
}
function Av_(e) {
  const t = NJi(24),
    {
      effectiveFilter: n,
      groupedMarketplaces: i,
      teamDisplayName: r,
      onSelectFilter: s,
      onCreateMarketplace: o,
      onImportMarketplaceFromGithub: a,
      onImportMarketplaceFromDisk: c
    } = e,
    l = Rv_,
    u = i.userMarketplaces.length > 0,
    h = i.teamMarketplaces.length > 0;
  let p;
  t[0] !== n || t[1] !== s ? (p = (A, M) => {
    const D = xv_(n, A);
    return Nb(Ode, {
      variant: "ghost",
      size: "md",
      onClick: () => s({
        kind: "scope",
        scope: A
      }),
      "aria-selected": D || void 0,
      className: dc(gd.tab).className,
      style: D ? vJi : TCo,
      children: M
    }, A);
  }, t[0] = n, t[1] = s, t[2] = p) : p = t[2];
  const g = p,
    f = `${u}:${h}`;
  let v, b;
  t[3] !== g ? (v = g("all", "All"), b = g("cursor", "Cursor Marketplace"), t[3] = g, t[4] = v, t[5] = b) : (v = t[4], b = t[5]);
  let y;
  t[6] !== h || t[7] !== g || t[8] !== r ? (y = h ? g("team", r?.trim() || "Team") : null, t[6] = h, t[7] = g, t[8] = r, t[9] = y) : y = t[9];
  let w;
  t[10] !== u || t[11] !== g ? (w = u ? g("personal", "Personal") : null, t[10] = u, t[11] = g, t[12] = w) : w = t[12];
  let E;
  t[13] !== o || t[14] !== c || t[15] !== a ? (E = o !== void 0 ? Jq(Pi, {
    returnFocusOnSelect: !1,
    children: [Nb(Pi.Trigger, {
      children: Nb(Ode, {
        variant: "ghost",
        size: "md",
        icon: "plus",
        "aria-label": "Add Marketplace",
        className: dc(gd.tab).className,
        style: TCo,
        children: "Add Marketplace"
      })
    }), Jq(Pi.Content, {
      "aria-label": "Add Marketplace",
      width: 272,
      children: [Nb(Pi.Item, {
        leading: l("plus"),
        description: "Set up a team marketplace",
        onSelect: o,
        children: "Create New"
      }), a !== void 0 ? Nb(Pi.Item, {
        leading: l("github"),
        description: "Add a marketplace from a repository",
        onSelect: a,
        children: "Import from GitHub"
      }) : null, c !== void 0 ? Nb(Pi.Item, {
        leading: l("folder"),
        description: "Add a marketplace from your local computer",
        onSelect: c,
        children: "Import from Disk"
      }) : null]
    })]
  }) : null, t[13] = o, t[14] = c, t[15] = a, t[16] = E) : E = t[16];
  let x;
  return t[17] !== f || t[18] !== v || t[19] !== b || t[20] !== y || t[21] !== w || t[22] !== E ? (x = Jq(Hyh, {
    depKey: f,
    children: [v, b, y, w, E]
  }), t[17] = f, t[18] = v, t[19] = b, t[20] = y, t[21] = w, t[22] = E, t[23] = x) : x = t[23], x;
}
function Rv_(e) {
  return Nb(ki, {
    name: e,
    size: "sm",
    style: rkh,
    "aria-hidden": !0
  });
}
var OJi,
  QSh,
  JSh,
  ekh,
  tkh,
  nkh,
  ikh,
  rkh,
  Mv_ = W({
    "CustomizeEngine.js"() {
      "use strict";

      I(), mi(), mB(), iwo(), y_h(), O7e(), F7e(), Wyh(), p5n(), Qg_(), df_(), vf_(), yf_(), wf_(), If_(), FSh(), tv_(), OJi = {
        root: {
          "--ui-customize-view-background": "cursor-ui-1q4akjn",
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1r8uery",
          kXwgrk: "cursor-ui-dt5ytf",
          kZKoxP: "cursor-ui-5yr21d",
          kAzted: "cursor-ui-2lwn1j",
          k7Eaqz: "cursor-ui-euugli",
          kzqmXN: "cursor-ui-h8yej3",
          kVQacm: "cursor-ui-b3r6kr",
          kMwMTN: "cursor-ui-1wd3ewq",
          kWkggS: "cursor-ui-jbqb8w",
          kq1mRn: "cursor-ui-os9n3",
          kJU2UC: "cursor-ui-45a3qv",
          k3UPjn: "cursor-ui-8j35wa",
          kccURN: "cursor-ui-1e8nljl",
          k9FuyJ: "cursor-ui-19y1ask",
          kAnP9W: "cursor-ui-bpcxxz",
          kHrYDJ: "cursor-ui-kmi6va",
          $$css: !0
        },
        leaderboardWorkspaceOptionIcon: {
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        inlineSelector: {
          k1xSpc: "cursor-ui-t0psk2",
          kXLuUW: "cursor-ui-11njtxf",
          kLKAdn: "cursor-ui-exx8yu",
          kGO01o: "cursor-ui-18d9i69",
          kZCmMZ: "cursor-ui-tw3t59",
          kwRFfy: "cursor-ui-1tlft3r",
          kGuDYH: "cursor-ui-1qlqyl8",
          kLWn49: "cursor-ui-15bjb6t",
          k63SB2: "cursor-ui-1pd3egz",
          kMwMTN: "cursor-ui-1wd3ewq",
          kWkggS: "cursor-ui-jbqb8w cursor-ui-1iuyybk cursor-ui-10meh72",
          $$css: !0
        }
      }, QSh = "default", JSh = [{
        id: "plugins",
        label: "Plugins"
      }, {
        id: "skills",
        label: "Skills"
      }, {
        id: "tools",
        label: "MCPs"
      }, {
        id: "subagents",
        label: "Subagents"
      }, {
        id: "commands",
        label: "Commands"
      }], ekh = "skills", tkh = "Add a workspace to Cursor to see popular skills, MCPs, subagents, and commands here.", nkh = 420, ikh = 100, rkh = {
        color: "var(--vscode-descriptionForeground)"
      };
    }
  });
import { jsx as skh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { use as Dv_, createContext as Pv_, Children as Lv_, isValidElement as Nv_ } from "./react-runtime/react/esm-index-production.js";
function IZ(e) {
  const t = n => null;
  return t.displayName = e, t;
}
function FJi(e) {
  const t = [];
  for (const n of Lv_.toArray(e)) if (!(n == null || typeof n == "boolean")) {
    if (!Nv_(n)) throw new Error("Customize parts must be Customize.* elements; found a non-element child.");
    t.push(n);
  }
  return t;
}
function t1t(e, t) {
  return e.type === t ? e.props : void 0;
}
function BJi(e, t) {
  return FJi(e).some(n => n.type === t);
}
function Ov_(e) {
  const t = {
    leaderboardWorkspaceSelector: !1,
    manageSingleScope: !1,
    manageHookLogDetailsEnabled: !1,
    detailGlassChrome: !1,
    globalSearch: !1,
    teamMarketplaceAdmin: !1,
    teamMarketplaceMcpAuthoring: !1,
    teamMarketplaceOriginDistribution: !1,
    teamMarketplaceUserPublish: !1
  };
  for (const n of FJi(e)) {
    const i = t1t(n, ZCo);
    if (i !== void 0) {
      t.controller = i;
      continue;
    }
    const r = t1t(n, QCo);
    if (r !== void 0) {
      for (const c of FJi(r.children)) {
        const l = t1t(c, e0o);
        if (l === void 0) throw new Error("Customize.Browse accepts only Customize.Leaderboard children.");
        t.leaderboard = l, t.leaderboardWorkspaceSelector = BJi(l.children, JCo);
      }
      continue;
    }
    const s = t1t(n, i0o);
    if (s !== void 0) {
      t.manage = s, t.manageSingleScope = BJi(s.children, t0o), t.manageHookLogDetailsEnabled = BJi(s.children, n0o);
      continue;
    }
    const o = t1t(n, s0o);
    if (o !== void 0) {
      t.detail = o, t.detailGlassChrome = BJi(o.children, r0o);
      continue;
    }
    if (n.type === o0o) {
      t.globalSearch = !0;
      continue;
    }
    const a = t1t(n, h0o);
    if (a !== void 0) {
      t.teamMarketplace = a;
      for (const c of FJi(a.children)) {
        if (c.type === a0o) {
          t.teamMarketplaceAdmin = !0;
          continue;
        }
        if (c.type === c0o) {
          t.teamMarketplaceMcpAuthoring = !0;
          continue;
        }
        const l = t1t(c, l0o);
        if (l !== void 0) {
          t.teamMarketplaceAccessGrants = l;
          continue;
        }
        if (c.type === u0o) {
          t.teamMarketplaceOriginDistribution = !0;
          continue;
        }
        if (c.type === d0o) {
          t.teamMarketplaceUserPublish = !0;
          continue;
        }
        throw new Error("Customize.TeamMarketplace accepts only its Admin, McpAuthoring, AccessGrants, OriginDistribution, and UserPublish children.");
      }
      continue;
    }
    throw new Error("Customize.Root accepts only Customize.* part elements as children.");
  }
  return t;
}
var XCo,
  ZCo,
  QCo,
  JCo,
  e0o,
  t0o,
  n0o,
  i0o,
  r0o,
  s0o,
  o0o,
  a0o,
  c0o,
  l0o,
  u0o,
  d0o,
  h0o,
  okh,
  akh,
  lH,
  Fv_ = W({
    "Customize.js"() {
      "use strict";

      I(), Mv_(), XCo = Pv_(null), ZCo = IZ("Customize.Controller"), QCo = IZ("Customize.Browse"), JCo = IZ("Customize.Leaderboard.WorkspaceSelector"), e0o = Object.assign(IZ("Customize.Leaderboard"), {
        WorkspaceSelector: JCo
      }), t0o = IZ("Customize.Manage.SingleScope"), n0o = IZ("Customize.Manage.HookLogDetails"), i0o = Object.assign(IZ("Customize.Manage"), {
        SingleScope: t0o,
        HookLogDetails: n0o
      }), r0o = IZ("Customize.Detail.GlassChrome"), s0o = Object.assign(IZ("Customize.Detail"), {
        GlassChrome: r0o
      }), o0o = IZ("Customize.GlobalSearch"), a0o = IZ("Customize.TeamMarketplace.Admin"), c0o = IZ("Customize.TeamMarketplace.McpAuthoring"), l0o = IZ("Customize.TeamMarketplace.AccessGrants"), u0o = IZ("Customize.TeamMarketplace.OriginDistribution"), d0o = IZ("Customize.TeamMarketplace.UserPublish"), h0o = Object.assign(IZ("Customize.TeamMarketplace"), {
        Admin: a0o,
        McpAuthoring: c0o,
        AccessGrants: l0o,
        OriginDistribution: u0o,
        UserPublish: d0o
      }), okh = Object.assign(function ({
        children: t,
        ...n
      }) {
        return skh(XCo, {
          value: n,
          children: t
        });
      }, {
        displayName: "Customize.Provider"
      }), akh = Object.assign(function ({
        children: t
      }) {
        const n = Dv_(XCo);
        if (n === null) throw new Error("Customize.Root must be rendered inside Customize.Provider.");
        const i = Ov_(t);
        if (i.manage === void 0) throw new Error("Customize.Root requires a Customize.Manage part (the manage port is the host's required wiring).");
        if (i.detail === void 0) throw new Error("Customize.Root requires a Customize.Detail part (the plugin-detail port is the host's required wiring).");
        return skh(fv_, {
          ...n,
          ref: i.controller?.handleRef,
          onCustomizeViewChange: i.controller?.onViewChange,
          setNavigateToView: i.controller?.registerNavigate,
          onSelectedManageWorkspaceChange: i.controller?.onSelectedManageWorkspaceChange,
          primitiveUsageCacheKey: i.controller?.usageCacheKey,
          breadcrumbSlot: i.controller?.breadcrumbSlot,
          headerBanner: i.controller?.banner,
          leaderboardEnabled: i.leaderboard !== void 0,
          fetchTeamPrimitiveUsage: i.leaderboard?.fetchTeamPrimitiveUsage,
          usagePrimitiveDescriptors: i.leaderboard?.usagePrimitiveDescriptors,
          usagePrimitiveDescriptorLoadState: i.leaderboard?.usagePrimitiveDescriptorLoadState,
          usagePrimitiveDescriptorLoadFailures: i.leaderboard?.usagePrimitiveDescriptorLoadFailures,
          onOpenUsagePrimitiveSource: i.leaderboard?.onOpenUsagePrimitiveSource,
          resolvePrimitiveDescriptorAuthorship: i.leaderboard?.resolvePrimitiveDescriptorAuthorship,
          leaderboardWorkspaceScope: i.leaderboardWorkspaceSelector,
          manage: i.manage.port,
          manageSkillsBanner: i.manage.skillsBanner,
          manageScopeMultiselectEnabled: !i.manageSingleScope,
          hookExecutionLogDetailsEnabled: i.manageHookLogDetailsEnabled,
          pluginDetail: i.detail.port,
          detailGlassChrome: i.detailGlassChrome,
          enableGlobalSearch: i.globalSearch,
          manageTeamMarketplaceClient: i.teamMarketplace?.client,
          canManageTeamMarketplaces: i.teamMarketplaceAdmin,
          manageTeamMarketplaceDirectoryGroups: i.teamMarketplace?.directoryGroups,
          onAfterDeleteTeamMarketplace: i.teamMarketplace?.onAfterDelete,
          enableTeamMarketplaceMcps: i.teamMarketplaceMcpAuthoring,
          enableAccessGrants: i.teamMarketplaceAccessGrants !== void 0,
          manageTeamMarketplaceOrganizationGroups: i.teamMarketplaceAccessGrants?.organizationGroups,
          enableOriginDistribution: i.teamMarketplaceOriginDistribution,
          enablePublishUserSkills: i.teamMarketplaceUserPublish
        });
      }, {
        displayName: "Customize.Root"
      }), lH = {
        Provider: okh,
        Root: akh,
        Controller: ZCo,
        Browse: QCo,
        Leaderboard: e0o,
        Manage: i0o,
        Detail: s0o,
        GlobalSearch: o0o,
        TeamMarketplace: h0o
      };
    }
  });
import { jsxs as ez, jsx as pL, Fragment as p0o } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as m0o } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ckh, useRef as Bv_, useId as Uv_, useLayoutEffect as $v_ } from "./react-runtime/react/esm-index-production.js";
function Hv_(e) {
  if (e.length <= g0o) return e;
  const t = e.every(o => o.status === "completed"),
    n = e.findIndex(o => o.status === "in_progress"),
    i = e.findIndex(o => o.status === "pending"),
    r = n !== -1 ? n : i;
  let s = 0;
  return t ? s = e.length - UJi : r !== -1 && (s = Math.max(Math.min(e.length - UJi, r - 1), 0)), e.slice(s, s + UJi);
}
function Wv_(e) {
  const t = e.filter(o => o.status !== "cancelled"),
    n = t.filter(o => o.status === "in_progress"),
    i = t.filter(o => o.status === "completed").length,
    r = t.length,
    s = Hv_(t);
  return {
    activeTodos: t,
    displayTodos: s,
    inProgressTodo: n.at(-1),
    completedCount: i,
    totalActiveTodos: r,
    allCompleted: r > 0 && i === r,
    remainingTodosCount: t.length - s.length,
    progressPercentage: r === 0 ? 0 : i / r
  };
}
function Gv_(e) {
  const t = m0o(9),
    {
      status: n
    } = e,
    i = n !== "in_progress",
    r = i ? vkh : "var(--cursor-text-primary)",
    s = i ? .4 : 1;
  let o;
  t[0] !== r || t[1] !== s ? (o = {
    color: r,
    display: "block",
    flexShrink: 0,
    opacity: s
  }, t[0] = r, t[1] = s, t[2] = o) : o = t[2];
  let a;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (a = pL("title", {
    children: "Todo status"
  }), t[3] = a) : a = t[3];
  let c;
  t[4] !== n ? (c = n === "in_progress" ? ez(p0o, {
    children: [pL("circle", {
      cx: "6",
      cy: "6",
      fill: "currentColor",
      r: "6"
    }), ez("g", {
      fill: "none",
      stroke: "var(--cursor-bg-editor)",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1",
      children: [pL("path", {
        d: "M4 6H8"
      }), pL("path", {
        d: "M6.2 4.2L8 6L6.2 7.8"
      })]
    })]
  }) : ez(p0o, {
    children: [pL("circle", {
      cx: "6",
      cy: "6",
      fill: "none",
      r: "5.5",
      stroke: "currentColor",
      strokeWidth: "1"
    }), n === "completed" ? pL("path", {
      d: "M3.75 6.25L5.25 7.75L8.25 4.25",
      fill: "none",
      stroke: "currentColor",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "1"
    }) : null]
  }), t[4] = n, t[5] = c) : c = t[5];
  let l;
  return t[6] !== o || t[7] !== c ? (l = ez("svg", {
    "aria-hidden": !0,
    height: "12",
    viewBox: "0 0 12 12",
    width: "12",
    style: o,
    children: [a, c]
  }), t[6] = o, t[7] = c, t[8] = l) : l = t[8], l;
}
function jv_(e) {
  const t = m0o(8),
    {
      allCompleted: n,
      remainingCount: i,
      todos: r
    } = e;
  let s;
  t[0] !== r ? (s = r.map(Vv_), t[0] = r, t[1] = s) : s = t[1];
  let o;
  t[2] !== n || t[3] !== i ? (o = i > 0 ? ez("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-17d4w8g cursor-ui-1kip9ok cursor-ui-5hsz1j cursor-ui-a3vuyk cursor-ui-10e4vud",
    children: [pL("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-lup9mm cursor-ui-1kky2od cursor-ui-2lah0s cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-if65rj cursor-ui-o5v014",
      children: "+"
    }), ez("span", {
      ...{
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe"
        },
        1: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe cursor-ui-5lhwog cursor-ui-byyjgo"
        }
      }[!!n << 0],
      children: [i, " more"]
    })]
  }) : null, t[2] = n, t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = ez("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-883omv cursor-ui-1ghz6dp cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-wib8y2 cursor-ui-1uhho1l",
    children: [s, o]
  }), t[5] = s, t[6] = o, t[7] = a) : a = t[7], a;
}
function Vv_(e) {
  return ez("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-17d4w8g cursor-ui-1kip9ok cursor-ui-5hsz1j cursor-ui-a3vuyk cursor-ui-10e4vud",
    children: [pL("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-lup9mm cursor-ui-1kky2od cursor-ui-2lah0s",
      children: pL(Gv_, {
        status: e.status
      })
    }), pL("span", {
      ...{
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe"
        },
        2: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-j0a0fe cursor-ui-1wd3ewq"
        },
        1: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-1nbrn3g cursor-ui-j0a0fe cursor-ui-5lhwog cursor-ui-byyjgo"
        },
        3: {
          className: "cursor-ui-1iyjqo2 cursor-ui-euugli cursor-ui-1hx0egp cursor-ui-1ed109x cursor-ui-ewv1ur cursor-ui-1d3mw78 cursor-ui-j0a0fe cursor-ui-1wd3ewq cursor-ui-5lhwog cursor-ui-byyjgo"
        }
      }[(e.status === "in_progress") << 1 | (e.status === "completed") << 0],
      children: e.content
    })]
  }, e.id);
}
function qv_(e) {
  const t = m0o(56),
    {
      executionLabel: n,
      title: i,
      todos: r,
      variant: s,
      checkedOut: o,
      sticky: a,
      redoControl: c,
      actionControl: l
    } = e,
    u = s === void 0 ? "glass" : s,
    h = o === void 0 ? !1 : o,
    p = a === void 0 ? !1 : a,
    [g, f] = Kse(!1),
    [v, b] = ckh(!1),
    y = Bv_(null),
    w = Uv_(),
    [E, x] = ckh(1);
  let A;
  t[0] !== r ? (A = Wv_(r), t[0] = r, t[1] = A) : A = t[1];
  const M = A,
    D = Math.max(1, E - fkh),
    L = D + gkh,
    O = M.inProgressTodo === void 0 ? M.completedCount > 0 ? `${M.completedCount} of ${M.totalActiveTodos} To-dos Completed` : `${M.totalActiveTodos} To-dos` : `${M.inProgressTodo.content}, ${M.completedCount + 1} of ${M.totalActiveTodos}`;
  let F, H;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (F = () => {
    const le = y.current;
    if (le === null) return;
    const ue = () => x(le.offsetHeight);
    ue();
    const de = le.ownerDocument.defaultView?.ResizeObserver;
    if (de === void 0) return;
    const pe = new de(ue);
    return pe.observe(le), () => pe.disconnect();
  }, H = [], t[2] = F, t[3] = H) : (F = t[2], H = t[3]), $v_(F, H);
  let B;
  t[4] !== h || t[5] !== u ? (B = dc(Koe.header, Koe.headerVariant(u === "glass"), h && Koe.headerCheckedOut), t[4] = h, t[5] = u, t[6] = B) : B = t[6];
  let G;
  t[7] !== u ? (G = dc(Koe.headerContent, Koe.headerContentVariant(u === "glass")), t[7] = u, t[8] = G) : G = t[8];
  let j;
  t[9] !== n ? (j = pL("span", {
    className: "cursor-ui-2lah0s cursor-ui-k50ysn cursor-ui-68av9p",
    children: n
  }), t[9] = n, t[10] = j) : j = t[10];
  let q;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (q = pL("span", {
    className: "cursor-ui-3nfvp2 cursor-ui-2lah0s",
    "aria-hidden": !0,
    children: pL(ki, {
      name: "list-todo",
      size: 16
    })
  }), t[11] = q) : q = t[11];
  let z;
  t[12] !== i ? (z = pL("span", {
    className: "cursor-ui-euugli cursor-ui-101abm8 cursor-ui-ryxfnj cursor-ui-1nbrn3g cursor-ui-lyipyv cursor-ui-68av9p cursor-ui-uxw1ft",
    children: i
  }), t[12] = i, t[13] = z) : z = t[13];
  let Y;
  t[14] !== z || t[15] !== G || t[16] !== j ? (Y = ez("div", {
    ...G,
    children: [j, q, z]
  }), t[14] = z, t[15] = G, t[16] = j, t[17] = Y) : Y = t[17];
  let Z;
  t[18] !== l ? (Z = l === void 0 ? null : pL("div", {
    className: "cursor-ui-1n2onr6 cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k",
    children: l
  }), t[18] = l, t[19] = Z) : Z = t[19];
  let X;
  t[20] !== Y || t[21] !== Z || t[22] !== B ? (X = ez("div", {
    ...B,
    ref: y,
    children: [Y, Z]
  }), t[20] = Y, t[21] = Z, t[22] = B, t[23] = X) : X = t[23];
  let K;
  t[24] !== E || t[25] !== p || t[26] !== u ? (K = dc(Koe.bottom, Koe.bottomOffset(E), u === "glass" && p && Koe.pinnedUnderlay), t[24] = E, t[25] = p, t[26] = u, t[27] = K) : K = t[27];
  let Q;
  t[28] !== w || t[29] !== L || t[30] !== g || t[31] !== D || t[32] !== v || t[33] !== O || t[34] !== f || t[35] !== M.activeTodos.length || t[36] !== M.allCompleted || t[37] !== M.completedCount || t[38] !== M.displayTodos || t[39] !== M.inProgressTodo || t[40] !== M.progressPercentage || t[41] !== M.remainingTodosCount || t[42] !== M.totalActiveTodos || t[43] !== u ? (Q = M.activeTodos.length > 0 ? ez("div", {
    ...dc(Koe.summaryContainer, Koe.summaryContainerVariant(u === "glass"), !g && Koe.summaryCollapsedHeight(L)),
    children: [pL("div", {
      ...dc(Koe.emptyLine, Koe.emptyLineHeight(D))
    }), ez("div", {
      ...{
        0: {
          className: "cursor-ui-b3r6kr cursor-ui-l34oae cursor-ui-rok2fi cursor-ui-1rvut6x cursor-ui-z4gly6"
        },
        1: {
          className: "cursor-ui-b3r6kr cursor-ui-rok2fi cursor-ui-1rvut6x cursor-ui-z4gly6 cursor-ui-1rq5m6k"
        }
      }[!!g << 0],
      children: [ez("button", {
        className: "cursor-ui-jyslct cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-9f619 cursor-ui-1ypdohk cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-17d4w8g cursor-ui-1lkextc cursor-ui-1ghz6dp cursor-ui-1717udv cursor-ui-h8yej3 cursor-ui-19aaqeu cursor-ui-jb2p0i cursor-ui-1b2ts6l cursor-ui-dpxx8g cursor-ui-1hc1fzr cursor-ui-18uuni6 cursor-ui-1a2a7pz cursor-ui-33oy4v cursor-ui-1g40iwv cursor-ui-1e1y6u3",
        "aria-controls": w,
        "aria-expanded": g,
        "aria-label": `Plan progress: ${O}`,
        onClick: le => {
          le.stopPropagation(), f(zv_);
        },
        onMouseEnter: () => b(!0),
        onMouseLeave: () => b(!1),
        type: "button",
        children: [pL("span", {
          className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1kky2od cursor-ui-2lah0s",
          children: v || g ? pL("span", {
            ...{
              0: {
                className: "cursor-ui-78zum5 cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-2lah0s cursor-ui-1bndym7 cursor-ui-wcsmn1 cursor-ui-x6bhzk cursor-ui-z4gly6 cursor-ui-xiu2 cursor-ui-w8ag78 cursor-ui-n0cd8s cursor-ui-10e4vud"
              },
              1: {
                className: "cursor-ui-78zum5 cursor-ui-1nbrn3g cursor-ui-ti2d7y cursor-ui-2lah0s cursor-ui-1bndym7 cursor-ui-wcsmn1 cursor-ui-x6bhzk cursor-ui-z4gly6 cursor-ui-xiu2 cursor-ui-w8ag78 cursor-ui-n0cd8s cursor-ui-10e4vud cursor-ui-1iffjtl"
              }
            }[!!g << 0],
            children: pL(ki, {
              "aria-hidden": !0,
              name: "chevron-right",
              size: 16
            })
          }) : M.allCompleted ? pL("span", {
            className: "cursor-ui-3nfvp2 cursor-ui-19aaqeu",
            children: pL(ki, {
              "aria-hidden": !0,
              name: "check-circle",
              size: 16
            })
          }) : pL(ytv, {
            radius: 4,
            value: M.progressPercentage
          })
        }), M.inProgressTodo === void 0 ? pL("span", {
          className: "cursor-ui-19aaqeu cursor-ui-68av9p cursor-ui-uxw1ft",
          children: O
        }) : ez(p0o, {
          children: [pL("span", {
            className: "cursor-ui-19aaqeu cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-euugli cursor-ui-101abm8 cursor-ui-ryxfnj cursor-ui-lyipyv cursor-ui-68av9p cursor-ui-uxw1ft",
            children: M.inProgressTodo.content
          }), ez("span", {
            className: "cursor-ui-4b2ntj cursor-ui-2lah0s cursor-ui-68av9p cursor-ui-uxw1ft",
            children: [M.completedCount + 1, "/", M.totalActiveTodos]
          })]
        })]
      }), g ? pL("div", {
        className: "cursor-ui-b3r6kr cursor-ui-jbqb8w",
        id: w,
        children: pL(jv_, {
          allCompleted: M.allCompleted,
          remainingCount: M.remainingTodosCount,
          todos: M.displayTodos
        })
      }) : null]
    })]
  }) : null, t[28] = w, t[29] = L, t[30] = g, t[31] = D, t[32] = v, t[33] = O, t[34] = f, t[35] = M.activeTodos.length, t[36] = M.allCompleted, t[37] = M.completedCount, t[38] = M.displayTodos, t[39] = M.inProgressTodo, t[40] = M.progressPercentage, t[41] = M.remainingTodosCount, t[42] = M.totalActiveTodos, t[43] = u, t[44] = Q) : Q = t[44];
  let te;
  t[45] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    0: {
      className: "cursor-ui-10l6tqk cursor-ui-dsb8wn cursor-ui-u96u03 cursor-ui-3m8u43 cursor-ui-1qx5ct2 cursor-ui-j4g6bo cursor-ui-6scme3 cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-19991ni cursor-ui-13dflua cursor-ui-z4gly6 cursor-ui-1larqbn"
    },
    1: {
      className: "cursor-ui-10l6tqk cursor-ui-dsb8wn cursor-ui-u96u03 cursor-ui-3m8u43 cursor-ui-1qx5ct2 cursor-ui-j4g6bo cursor-ui-6scme3 cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-19991ni cursor-ui-13dflua cursor-ui-z4gly6 cursor-ui-1larqbn cursor-ui-g01cxk"
    }
  }, t[45] = te) : te = t[45];
  const ee = te[!p << 0];
  let ne;
  t[46] !== ee ? (ne = pL("div", {
    ...ee
  }), t[46] = ee, t[47] = ne) : ne = t[47];
  let oe;
  t[48] !== K || t[49] !== Q || t[50] !== ne ? (oe = ez("div", {
    ...K,
    children: [Q, ne]
  }), t[48] = K, t[49] = Q, t[50] = ne, t[51] = oe) : oe = t[51];
  let ce;
  return t[52] !== c || t[53] !== X || t[54] !== oe ? (ce = ez("div", {
    className: "cursor-ui-1n2onr6 cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-xhr3t",
    "data-plan-execution-card": "",
    children: [c, X, oe]
  }), t[52] = c, t[53] = X, t[54] = oe, t[55] = ce) : ce = t[55], ce;
}
function zv_(e) {
  return !e;
}
var lkh,
  ukh,
  dkh,
  hkh,
  pkh,
  mkh,
  gkh,
  fkh,
  g0o,
  UJi,
  U7e,
  vkh,
  Koe,
  Kv_ = W({
    "PlanExecutionCard.js"() {
      "use strict";

      I(), mi(), CCo(), mB(), lkh = {
        kg3NbH: "cursor-ui-30g6up",
        kWkggS: "cursor-ui-18gyud7 cursor-ui-1j2k28p",
        $$css: !0
      }, ukh = {
        k8WAf4: "cursor-ui-1giekp1",
        $$css: !0
      }, dkh = {
        keoZOQ: "cursor-ui-1gkbulp",
        kAzted: "cursor-ui-82snj4",
        "--plan-execution-header-height": "cursor-ui-1iset56",
        $$css: !0
      }, hkh = {
        kzqmXN: "cursor-ui-5lhr3w",
        kUOVxO: "cursor-ui-vlecxo",
        kWkggS: "cursor-ui-1fvhpy6 cursor-ui-1j2k28p",
        $$css: !0
      }, pkh = {
        kZKoxP: "cursor-ui-16ye13r",
        $$css: !0
      }, mkh = {
        kZKoxP: "cursor-ui-16ye13r",
        $$css: !0
      }, gkh = 33.3, fkh = 4, g0o = 9, UJi = g0o - 1, U7e = "color-mix(in srgb, var(--cursor-stroke-primary) 30%, var(--cursor-stroke-secondary))", vkh = "var(--vscode-foreground, var(--cursor-text-primary))", Koe = {
        header: {
          kVAEAm: "cursor-ui-1n2onr6",
          kY2c9j: "cursor-ui-htitgo",
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-1qughib",
          kOIVth: "cursor-ui-167g77z",
          kAzted: "cursor-ui-21xpn4",
          kIxVMA: "cursor-ui-1cartw4",
          ksF3WI: "cursor-ui-1sarufa",
          kYm2EN: "cursor-ui-1jsxy9",
          kqGeR4: "cursor-ui-1urvxhu",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-2kampu cursor-ui-1p4j8si",
          k26BEO: "cursor-ui-hnkhp4 cursor-ui-187alvo",
          kL6WhQ: "cursor-ui-1jfuf7k cursor-ui-1qyl5ef",
          kaZRDh: "cursor-ui-1l09f48 cursor-ui-10aknu6",
          k1ekBW: "cursor-ui-ts7igz",
          kIyJzY: "cursor-ui-1g2r6go",
          kAMwcw: "cursor-ui-z4gly6",
          $$css: !0
        },
        headerVariant: e => [lkh, {
          "--plan-execution-hover-border": (e ? U7e : Wte["--cursor-stroke-primary"]) != null ? "cursor-ui-165ctgr" : e ? U7e : Wte["--cursor-stroke-primary"],
          $$css: !0
        }, {
          "--x-paddingInline": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e ? "calc(var(--conversation-glass-corner-rule, 11px) - 1px)" : "8px"),
          "--x---plan-execution-hover-border": (e ? U7e : Wte["--cursor-stroke-primary"]) != null ? e ? U7e : Wte["--cursor-stroke-primary"] : void 0,
          "--x-1e2mv7m": (e ? "color-mix(in srgb, var(--glass-chat-bubble-background, var(--cursor-bg-input)) 60%, var(--cursor-bg-editor))" : "color-mix(in srgb, var(--cursor-bg-input) 96%, var(--cursor-bg-editor))") ?? void 0
        }],
        headerCheckedOut: {
          kSiTet: "cursor-ui-byyjgo",
          $$css: !0
        },
        headerContent: {
          k1xSpc: "cursor-ui-78zum5",
          k7Eaqz: "cursor-ui-euugli",
          kzQI83: "cursor-ui-1iyjqo2",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-17d4w8g",
          kGuDYH: "cursor-ui-nz8xg5",
          kLWn49: "cursor-ui-1s40n5t",
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        headerContentVariant: e => [ukh, {
          "--x-paddingBlock": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e ? "8px" : "7px")
        }],
        bottom: {
          kVAEAm: "cursor-ui-1n2onr6",
          kY2c9j: "cursor-ui-1vjfegm",
          $$css: !0
        },
        bottomOffset: e => [dkh, {
          "--x-marginTop": (t => typeof t == "number" ? t + "px" : t ?? void 0)(`-${e}px`),
          "--x-minHeight": (t => typeof t == "number" ? t + "px" : t ?? void 0)(`${e}px`),
          "--x---plan-execution-header-height": `${e}px` != null ? `${e}px` : void 0
        }],
        pinnedUnderlay: {
          kkS91: "cursor-ui-1x4fsev",
          k3DiCg: "cursor-ui-twaucc",
          km8f2m: "cursor-ui-kk1bqk",
          kPB484: "cursor-ui-1x5np5k",
          kxmVGU: "cursor-ui-y5mcqj",
          kEoFBp: "cursor-ui-1hmns74",
          kgeoSG: "cursor-ui-1cpjm7i",
          kFcpXp: "cursor-ui-1h5trzc",
          k5Ofw7: "cursor-ui-rnkxd5",
          kgzTxl: "cursor-ui-1epwkjl",
          kDoRe: "cursor-ui-14rd50k",
          kNctxI: "cursor-ui-1qddspw",
          kloYau: "cursor-ui-2q1x1w",
          kUfP38: "cursor-ui-1pg4vwx",
          kDVEDD: "cursor-ui-i4xitw",
          kwXMNM: "cursor-ui-1j6awrg",
          k5JduY: "cursor-ui-1s928wv",
          kv0HGH: "cursor-ui-gmhms5",
          kH8cDV: "cursor-ui-1oqcqab",
          kLxBhq: "cursor-ui-nbmjs6",
          $$css: !0
        },
        summaryContainer: {
          kVAEAm: "cursor-ui-1n2onr6",
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-xhr3t",
          kg3NbH: "cursor-ui-dqyycr",
          kB7OPa: "cursor-ui-9f619",
          kzqmXN: "cursor-ui-h8yej3",
          k7Eaqz: "cursor-ui-t7fyls",
          kVQacm: "cursor-ui-b3r6kr",
          kIxVMA: "cursor-ui-1cartw4",
          ksF3WI: "cursor-ui-1sarufa",
          kYm2EN: "cursor-ui-1jsxy9",
          kqGeR4: "cursor-ui-1urvxhu",
          kEafiO: "cursor-ui-178xt8z",
          kWqL5O: "cursor-ui-s1s249",
          kt9PQ7: "cursor-ui-so031l",
          kZ1KPB: "cursor-ui-e0pwq",
          kPef9Z: "cursor-ui-13fuv20",
          kSWEuD: "cursor-ui-32b0ac",
          kfdmCh: "cursor-ui-1q0q8m5",
          k4WBpm: "cursor-ui-19ypqd9",
          kLZC3w: "cursor-ui-2kampu cursor-ui-1p4j8si",
          k26BEO: "cursor-ui-hnkhp4 cursor-ui-187alvo",
          kL6WhQ: "cursor-ui-1jfuf7k cursor-ui-1qyl5ef",
          kaZRDh: "cursor-ui-1l09f48 cursor-ui-10aknu6",
          k1ekBW: "cursor-ui-ts7igz",
          kIyJzY: "cursor-ui-1g2r6go",
          kAMwcw: "cursor-ui-z4gly6",
          $$css: !0
        },
        summaryContainerVariant: e => [hkh, {
          "--plan-execution-hover-border": (e ? U7e : Wte["--cursor-stroke-primary"]) != null ? "cursor-ui-165ctgr" : e ? U7e : Wte["--cursor-stroke-primary"],
          $$css: !0
        }, {
          "--x-width": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e ? "auto" : "100%"),
          "--x-marginInline": (t => typeof t == "number" ? t + "px" : t ?? void 0)(e ? "var(--conversation-glass-corner-rule, 0px)" : 0),
          "--x---plan-execution-hover-border": (e ? U7e : Wte["--cursor-stroke-primary"]) != null ? e ? U7e : Wte["--cursor-stroke-primary"] : void 0,
          "--x-bcbnzo": (e ? "color-mix(in srgb, var(--glass-chat-bubble-background, var(--cursor-bg-input)) 60%, var(--cursor-bg-editor))" : "var(--cursor-bg-input)") ?? void 0,
          "--x-1e2mv7m": (e ? "var(--glass-chat-bubble-background, var(--cursor-bg-input))" : "color-mix(in srgb, var(--cursor-bg-input) 96%, var(--cursor-bg-editor))") ?? void 0
        }],
        summaryCollapsedHeight: e => [pkh, {
          "--x-height": (t => typeof t == "number" ? t + "px" : t ?? void 0)(`${e}px`)
        }],
        emptyLine: {
          kmuXW: "cursor-ui-2lah0s",
          kSiTet: "cursor-ui-g01cxk",
          $$css: !0
        },
        emptyLineHeight: e => [mkh, {
          "--x-height": (t => typeof t == "number" ? t + "px" : t ?? void 0)(`${e}px`)
        }]
      };
    }
  }),
  _kh,
  bkh,
  ykh,
  Skh,
  kkh,
  Yv_ = W({
    "plan-execution-card-model.js"() {
      "use strict";

      I(), _kh = ({
        inParallel: e
      }) => e ? "Build Plan in Parallel" : "Build", bkh = ({
        explicitTitle: e,
        resolvedTitle: t
      }) => e?.trim() || t?.trim() || "Plan", ykh = ({
        explicitTitle: e
      }) => (e?.trim() ?? "") === "", Skh = e => {
        switch (e) {
          case "pending":
          case "in_progress":
          case "completed":
          case "cancelled":
            return e;
          default:
            return "pending";
        }
      }, kkh = (e, t) => ({
        id: e.id !== void 0 && e.id.length > 0 ? e.id : `todo:${t}`,
        content: e.content ?? "",
        status: Skh(e.status ?? "")
      });
    }
  });
import { jsxs as DF, jsx as Ay, Fragment as Xv_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rit } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Yoe, useRef as qbe, useEffect as hNe, useCallback as Zv_, useContext as Qv_, createContext as Jv_ } from "./react-runtime/react/esm-index-production.js";
function f0o(e) {
  const t = Qv_(v0o);
  if (t === null) throw new Error(`${e} must be used within AddPlugin.Root or AddPlugin.Flow`);
  return t;
}