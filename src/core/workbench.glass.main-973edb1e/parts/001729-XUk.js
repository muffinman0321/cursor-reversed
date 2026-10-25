function XUk(t) {
  return t + 1;
}
function QUk(t) {
  return Math.max(1, t - 1);
}
function ZUk(t) {
  return {
    value: t.displayName
  };
}
function JUk(t) {
  return {
    value: t.id,
    label: t.displayName,
    leading: YS($t, {
      name: "briefcase",
      size: "sm",
      rootStyle: sas.leaderboardWorkspaceOptionIcon,
      "aria-hidden": !0
    })
  };
}
function ejk(t) {
  return {
    value: t.id,
    label: t.label
  };
}
function tjk(t, e) {
  return e.count - t.count || t.plugin.displayName.localeCompare(e.plugin.displayName);
}
function njk(t) {
  return {
    value: t.displayName
  };
}
function ijk(t) {
  return t.id;
}
function rjk(t) {
  return t.id;
}
function sjk() {
  return new Map();
}
function ojk(t, e) {
  return t.kind === "scope" && t.scope === e;
}
function ajk(t) {
  const e = ras(24),
    {
      effectiveFilter: n,
      groupedMarketplaces: i,
      teamDisplayName: r,
      onSelectFilter: s,
      onCreateMarketplace: o,
      onImportMarketplaceFromGithub: a,
      onImportMarketplaceFromDisk: l
    } = t,
    c = ljk,
    u = i.userMarketplaces.length > 0,
    d = i.teamMarketplaces.length > 0;
  let h;
  e[0] !== n || e[1] !== s ? (h = (w, T) => {
    const I = ojk(n, w);
    return YS(DD, {
      variant: "ghost",
      size: "md",
      onClick: () => s({
        kind: "scope",
        scope: w
      }),
      "aria-selected": I || void 0,
      className: Cc(Kh.tab).className,
      style: I ? Uos : Rol,
      children: T
    }, w);
  }, e[0] = n, e[1] = s, e[2] = h) : h = e[2];
  const p = h,
    f = `${u}:${d}`;
  let g, _;
  e[3] !== p ? (g = p("all", "All"), _ = p("cursor", "Cursor Marketplace"), e[3] = p, e[4] = g, e[5] = _) : (g = e[4], _ = e[5]);
  let b;
  e[6] !== d || e[7] !== p || e[8] !== r ? (b = d ? p("team", r?.trim() || "Team") : null, e[6] = d, e[7] = p, e[8] = r, e[9] = b) : b = e[9];
  let y;
  e[10] !== u || e[11] !== p ? (y = u ? p("personal", "Personal") : null, e[10] = u, e[11] = p, e[12] = y) : y = e[12];
  let S;
  e[13] !== o || e[14] !== l || e[15] !== a ? (S = o !== void 0 ? pie(mn, {
    returnFocusOnSelect: !1,
    children: [YS(mn.Trigger, {
      children: YS(DD, {
        variant: "ghost",
        size: "md",
        icon: "plus",
        "aria-label": "Add Marketplace",
        className: Cc(Kh.tab).className,
        style: Rol,
        children: "Add Marketplace"
      })
    }), pie(mn.Content, {
      "aria-label": "Add Marketplace",
      width: 272,
      children: [YS(mn.Item, {
        leading: c("plus"),
        description: "Set up a team marketplace",
        onSelect: o,
        children: "Create New"
      }), a !== void 0 ? YS(mn.Item, {
        leading: c("github"),
        description: "Add a marketplace from a repository",
        onSelect: a,
        children: "Import from GitHub"
      }) : null, l !== void 0 ? YS(mn.Item, {
        leading: c("folder"),
        description: "Add a marketplace from your local computer",
        onSelect: l,
        children: "Import from Disk"
      }) : null]
    })]
  }) : null, e[13] = o, e[14] = l, e[15] = a, e[16] = S) : S = e[16];
  let k;
  return e[17] !== f || e[18] !== g || e[19] !== _ || e[20] !== b || e[21] !== y || e[22] !== S ? (k = pie(umf, {
    depKey: f,
    children: [g, _, b, y, S]
  }), e[17] = f, e[18] = g, e[19] = _, e[20] = b, e[21] = y, e[22] = S, e[23] = k) : k = e[23], k;
}
function ljk(t) {
  return YS($t, {
    name: t,
    size: "sm",
    style: Eff,
    "aria-hidden": !0
  });
}
var sas,
  eal,
  Sff,
  kff,
  wff,
  Cff,
  Tff,
  Eff,
  Iff = L({
    "CustomizeEngine.js"() {
      "use strict";

      E(), Rt(), H4(), qrl(), Sdf(), Nat(), Lat(), dmf(), jIi(), R8k(), W8k(), Y8k(), Z8k(), tUk(), sUk(), off(), DUk(), sas = {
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
      }, eal = "default", Sff = [{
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
      }], kff = "skills", wff = "Add a workspace to Cursor to see popular skills, MCPs, subagents, and commands here.", Cff = 420, Tff = 100, Eff = {
        color: "var(--vscode-descriptionForeground)"
      };
    }
  });
import { jsx as xff } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { use as cjk, createContext as ujk, Children as djk, isValidElement as hjk } from "./react-runtime/react/esm-index-production.js";
function nle(t) {
  const e = n => null;
  return e.displayName = t, e;
}
function oas(t) {
  const e = [];
  for (const n of djk.toArray(t)) if (!(n == null || typeof n == "boolean")) {
    if (!hjk(n)) throw new Error("Customize parts must be Customize.* elements; found a non-element child.");
    e.push(n);
  }
  return e;
}
function OVt(t, e) {
  return t.type === e ? t.props : void 0;
}
function aas(t, e) {
  return oas(t).some(n => n.type === e);
}
function pjk(t) {
  const e = {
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
  for (const n of oas(t)) {
    const i = OVt(n, nal);
    if (i !== void 0) {
      e.controller = i;
      continue;
    }
    const r = OVt(n, ial);
    if (r !== void 0) {
      for (const l of oas(r.children)) {
        const c = OVt(l, sal);
        if (c === void 0) throw new Error("Customize.Browse accepts only Customize.Leaderboard children.");
        e.leaderboard = c, e.leaderboardWorkspaceSelector = aas(c.children, ral);
      }
      continue;
    }
    const s = OVt(n, lal);
    if (s !== void 0) {
      e.manage = s, e.manageSingleScope = aas(s.children, oal), e.manageHookLogDetailsEnabled = aas(s.children, aal);
      continue;
    }
    const o = OVt(n, ual);
    if (o !== void 0) {
      e.detail = o, e.detailGlassChrome = aas(o.children, cal);
      continue;
    }
    if (n.type === dal) {
      e.globalSearch = !0;
      continue;
    }
    const a = OVt(n, val);
    if (a !== void 0) {
      e.teamMarketplace = a;
      for (const l of oas(a.children)) {
        if (l.type === hal) {
          e.teamMarketplaceAdmin = !0;
          continue;
        }
        if (l.type === pal) {
          e.teamMarketplaceMcpAuthoring = !0;
          continue;
        }
        const c = OVt(l, mal);
        if (c !== void 0) {
          e.teamMarketplaceAccessGrants = c;
          continue;
        }
        if (l.type === fal) {
          e.teamMarketplaceOriginDistribution = !0;
          continue;
        }
        if (l.type === gal) {
          e.teamMarketplaceUserPublish = !0;
          continue;
        }
        throw new Error("Customize.TeamMarketplace accepts only its Admin, McpAuthoring, AccessGrants, OriginDistribution, and UserPublish children.");
      }
      continue;
    }
    throw new Error("Customize.Root accepts only Customize.* part elements as children.");
  }
  return e;
}
var tal,
  nal,
  ial,
  ral,
  sal,
  oal,
  aal,
  lal,
  cal,
  ual,
  dal,
  hal,
  pal,
  mal,
  fal,
  gal,
  val,
  Aff,
  Rff,
  _X,
  mjk = L({
    "Customize.js"() {
      "use strict";

      E(), Iff(), tal = ujk(null), nal = nle("Customize.Controller"), ial = nle("Customize.Browse"), ral = nle("Customize.Leaderboard.WorkspaceSelector"), sal = Object.assign(nle("Customize.Leaderboard"), {
        WorkspaceSelector: ral
      }), oal = nle("Customize.Manage.SingleScope"), aal = nle("Customize.Manage.HookLogDetails"), lal = Object.assign(nle("Customize.Manage"), {
        SingleScope: oal,
        HookLogDetails: aal
      }), cal = nle("Customize.Detail.GlassChrome"), ual = Object.assign(nle("Customize.Detail"), {
        GlassChrome: cal
      }), dal = nle("Customize.GlobalSearch"), hal = nle("Customize.TeamMarketplace.Admin"), pal = nle("Customize.TeamMarketplace.McpAuthoring"), mal = nle("Customize.TeamMarketplace.AccessGrants"), fal = nle("Customize.TeamMarketplace.OriginDistribution"), gal = nle("Customize.TeamMarketplace.UserPublish"), val = Object.assign(nle("Customize.TeamMarketplace"), {
        Admin: hal,
        McpAuthoring: pal,
        AccessGrants: mal,
        OriginDistribution: fal,
        UserPublish: gal
      }), Aff = Object.assign(function ({
        children: e,
        ...n
      }) {
        return xff(tal, {
          value: n,
          children: e
        });
      }, {
        displayName: "Customize.Provider"
      }), Rff = Object.assign(function ({
        children: e
      }) {
        const n = cjk(tal);
        if (n === null) throw new Error("Customize.Root must be rendered inside Customize.Provider.");
        const i = pjk(e);
        if (i.manage === void 0) throw new Error("Customize.Root requires a Customize.Manage part (the manage port is the host's required wiring).");
        if (i.detail === void 0) throw new Error("Customize.Root requires a Customize.Detail part (the plugin-detail port is the host's required wiring).");
        return xff(KUk, {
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
      }), _X = {
        Provider: Aff,
        Root: Rff,
        Controller: nal,
        Browse: ial,
        Leaderboard: sal,
        Manage: lal,
        Detail: ual,
        GlobalSearch: dal,
        TeamMarketplace: val
      };
    }
  });
function DPe(t) {
  return Array.from(new Set(t.map(e => e.trim()).filter(e => e.length > 0)));
}
function fjk(t) {
  return DPe(t.replaceAll("\\n", `
`).split(`
`));
}
function Pff(t) {
  return t.map(e => e.replaceAll("\\n", `
`)).join(`
`);
}
function Mff(t, e) {
  const n = DPe(t).sort(),
    i = DPe(e).sort();
  return n.length !== i.length ? !1 : n.every((r, s) => r === i[s]);
}
function gjk(t) {
  return t === "default_with_network_settings" || t === "network_settings_only" || t === "parent_plus_network_settings";
}
function vjk(t, e) {
  if (t === void 0) return e;
  switch (t) {
    case "allow_all":
      return "Allow all network access";
    case "default_with_network_settings":
      return "Defaults + environment allowlist";
    case "network_settings_only":
      return "Environment allowlist only";
    case "parent_plus_network_settings":
      return `${e} + environment allowlist`;
    default:
      return t;
  }
}
function _jk(t) {
  return t === "allow_all" || t === "default_with_network_settings" || t === "network_settings_only" || t === "parent_plus_network_settings";
}
var _al = L({
  "env-egress-policy.js"() {
    "use strict";

    E();
  }
});
function FVt(t) {
  switch (t) {
    case oEt:
      return "Environment Variable";
    case g4e:
      return "Runtime Secret";
    case Fat:
      return "Build Secret";
    default:
      return t;
  }
}
function bjk(t) {
  switch (t) {
    case oEt:
      return "Plain config for the agent. Use for URLs, flags, public endpoints.";
    case g4e:
      return "Use for sensitive keys and passwords.";
    case Fat:
      return "Install-time credentials only. Use for private registry tokens and similar.";
    default:
      return t;
  }
}
function yjk(t) {
  const e = Lff[t];
  return Off.map(n => ({
    key: n.key,
    label: n.label,
    enabled: e[n.key]
  }));
}
function Sjk(t) {
  const e = [{
    label: FVt(oEt),
    value: oEt
  }, {
    label: FVt(g4e),
    value: g4e
  }];
  return t && e.push({
    label: FVt(Fat),
    value: Fat
  }), e;
}
function Dff(t) {
  const {
    level: e,
    showBuildSecret: n
  } = t;
  return !n && e === Fat ? g4e : e;
}
function BAn(t = []) {
  return t.length === 0 ? [Nff("")] : t.map(Nff);
}
function las(t) {
  return t.name.trim().length === 0 && t.value.trim().length === 0;
}
function kjk(t, e, n) {
  const i = t.findIndex(l => l.id === e);
  if (i === -1 || n.length === 0) return [...t];
  const r = t.map(l => ({
      ...l
    })),
    s = [],
    o = new Map();
  for (const l of n) {
    const c = l.name.trim(),
      u = r.findIndex(h => h.name.trim() === c);
    if (u !== -1) {
      l.value.trim().length > 0 && (r[u] = {
        ...r[u],
        name: c,
        value: l.value
      });
      continue;
    }
    const d = o.get(c);
    if (d !== void 0) {
      l.value.trim().length > 0 && (s[d] = yal(l, s[d].id));
      continue;
    }
    o.set(c, s.length), s.push(yal(l));
  }
  if (s.length === 0) return r;
  const a = r[i];
  if (las(a)) {
    const [l, ...c] = s;
    return r[i] = {
      ...l,
      id: a.id
    }, c.length === 0 ? r : [...r.slice(0, i + 1), ...c, ...r.slice(i + 1)];
  }
  return [...r.slice(0, i + 1), ...s, ...r.slice(i + 1)];
}
function bal(t) {
  const e = t.filter(i => !las(i)),
    n = t.find(las);
  return n === void 0 ? [...e, ...BAn()] : [...e, n];
}
function wjk(t, e = {}) {
  return t.filter(n => n.name.trim().length > 0 && (e.requireValue !== !0 || n.value.trim().length > 0)).map(n => ({
    level: n.level,
    name: n.name.trim(),
    value: n.value
  }));
}
function Cjk(t) {
  const e = [];
  for (const n of t) n.type === "add_secrets" && e.push(...n.secrets.map(i => i.name)), n.type === "add_test_login" && (e.push(n.usernameSecretName, n.passwordSecretName), n.otpSeedSecretName !== void 0 && e.push(n.otpSeedSecretName));
  return DPe(e);
}
function Tjk(t) {
  const e = [];
  for (const n of t) n.type === "add_egress_allowlist_domain" && e.push(n.domain);
  return DPe(e);
}
function Ejk(t) {
  return t === null ? "All repositories" : t.length === 0 ? "Select repositories..." : t.length === 1 ? "1 repository" : `${t.length} repositories`;
}
function Nff(t) {
  return yal({
    level: g4e,
    name: t,
    value: ""
  });
}
function yal(t, e) {
  return {
    id: e ?? globalThis.crypto?.randomUUID?.() ?? `row-${Date.now()}-${Math.random()}`,
    level: t.level,
    name: t.name.trim(),
    value: t.value
  };
}
function Ijk(t) {
  const e = [],
    n = t.split(/\r?\n/);
  for (const i of n) {
    const r = i.trim();
    if (r.length === 0 || r.startsWith("#")) continue;
    const s = r.indexOf("=");
    if (s === -1) continue;
    const o = r.substring(0, s).trim();
    xjk(o) && e.push({
      level: g4e,
      name: o,
      value: Ajk(r.substring(s + 1))
    });
  }
  return e;
}
function xjk(t) {
  return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t);
}
function Ajk(t) {
  const e = t.trim(),
    n = e[0];
  if (n === '"') {
    const r = Rjk(e);
    if (r !== -1) return Pjk(e.substring(1, r));
  } else if (n === "'") {
    const r = e.indexOf("'", 1);
    if (r !== -1) return e.substring(1, r);
  }
  const i = e.indexOf(" #");
  return i === -1 ? e : e.substring(0, i);
}
function Rjk(t) {
  let e = 1;
  for (; e < t.length;) {
    if (t[e] === "\\") {
      e += 2;
      continue;
    }
    if (t[e] === '"') return e;
    e++;
  }
  return -1;
}
function Pjk(t) {
  return t.replace(/\\(.)/g, (e, n) => {
    switch (n) {
      case "n":
        return `
`;
      case "r":
        return "\r";
      case "t":
        return "	";
      case '"':
        return '"';
      case "'":
        return "'";
      case "\\":
        return "\\";
      default:
        return e;
    }
  });
}
var oEt,
  g4e,
  Fat,
  Lff,
  Off,
  cas = L({
    "env-setup-secret.js"() {
      "use strict";

      E(), _al(), oEt = 1, g4e = 2, Fat = 3, Lff = {
        [oEt]: {
          hiddenFromAgent: !1,
          leakScanned: !1,
          availableAtRuntime: !0,
          availableAtBuild: !1
        },
        [g4e]: {
          hiddenFromAgent: !0,
          leakScanned: !0,
          availableAtRuntime: !0,
          availableAtBuild: !1
        },
        [Fat]: {
          hiddenFromAgent: !0,
          leakScanned: !0,
          availableAtRuntime: !1,
          availableAtBuild: !0
        }
      }, Off = [{
        key: "hiddenFromAgent",
        label: "Hidden from agent"
      }, {
        key: "leakScanned",
        label: "Leak scanned before commit"
      }, {
        key: "availableAtRuntime",
        label: "Available at runtime"
      }, {
        key: "availableAtBuild",
        label: "Available at build"
      }];
    }
  });
import { jsx as NPe, jsxs as qIi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fff } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Bff } from "./react-runtime/react/esm-index-production.js";
function Uff(t) {
  switch (t.type) {
    case "all":
      return "All repositories";
    case "repo":
      return t.option.label;
    default:
      return t;
  }
}
function Mjk(t) {
  switch (t.type) {
    case "all":
      return "all";
    case "repo":
      return t.option.url;
    default:
      return t;
  }
}
function Djk(t, e) {
  return t.type === "all" ? !0 : t.option.label.toLowerCase().includes(e.trim().toLowerCase());
}
function jff() {
  const t = Fff(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = NPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx cursor-ui-euugli",
    children: NPe(gne, {
      disabled: !0,
      hug: !1,
      open: !1,
      size: "lg",
      children: "This environment"
    })
  }), t[0] = e) : e = t[0], e;
}
function $ff(t) {
  const e = Fff(50),
    {
      disabled: n,
      errorMessage: i,
      onChange: r,
      repoOptions: s,
      selectedRepos: o
    } = t,
    [a, l] = Bff(!1),
    [c, u] = Bff(""),
    d = o === null;
  let h;
  e[0] !== o ? (h = o ?? [], e[0] = o, e[1] = h) : h = e[1];
  let p;
  e[2] !== h ? (p = new Set(h), e[2] = h, e[3] = p) : p = e[3];
  const f = p;
  let g, _;
  if (e[4] !== d || e[5] !== s || e[6] !== f) {
    const z = s.map(Fjk);
    g = d ? [uas] : [uas, ...z], _ = d ? [uas] : z.filter(K => f.has(K.option.url)), e[4] = d, e[5] = s, e[6] = f, e[7] = g, e[8] = _;
  } else g = e[7], _ = e[8];
  const b = _;
  let y, S;
  e[9] !== s || e[10] !== c ? (y = c.trim().toLowerCase(), S = y.length === 0 ? s.length > 0 : s.some(z => z.label.toLowerCase().includes(y)), e[9] = s, e[10] = c, e[11] = y, e[12] = S) : (y = e[11], S = e[12]);
  const k = S,
    w = !d && o.length > 0 && y.length === 0;
  let T;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (T = z => {
    l(z), z || u("");
  }, e[13] = T) : T = e[13];
  let I;
  e[14] !== d || e[15] !== r ? (I = z => {
    const K = z.some(Ojk);
    if (K !== d) {
      r(K ? null : []);
      return;
    }
    d || r(z.flatMap(Ljk));
  }, e[14] = d, e[15] = r, e[16] = I) : I = e[16];
  let A;
  e[17] !== o ? (A = Ejk(o), e[17] = o, e[18] = A) : A = e[18];
  let P;
  e[19] !== n || e[20] !== a || e[21] !== A ? (P = NPe(Ua.Trigger, {
    children: NPe(gne, {
      disabled: n,
      hug: !1,
      open: a,
      size: "lg",
      children: A
    })
  }), e[19] = n, e[20] = a, e[21] = A, e[22] = P) : P = e[22];
  let M;
  e[23] !== d ? (M = d ? null : NPe(Ua.Input, {
    "aria-label": "Search repositories",
    placeholder: "Search repositories..."
  }), e[23] = d, e[24] = M) : M = e[24];
  let N;
  e[25] !== r || e[26] !== o || e[27] !== w ? (N = w ? qIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa cursor-ui-f6zju3 cursor-ui-1yxiud8 cursor-ui-cnij5n cursor-ui-yab65l",
    children: [qIi(Jt, {
      color: "secondary",
      size: "xs",
      children: [o.length, " selected"]
    }), NPe("button", {
      onClick: () => r([]),
      type: "button",
      className: "cursor-ui-1717udv cursor-ui-c342km cursor-ui-ng3xce cursor-ui-1r7ld26 cursor-ui-jbqb8w cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-y5h43f cursor-ui-t0b8zv",
      children: "Clear"
    })]
  }) : null, e[25] = r, e[26] = o, e[27] = w, e[28] = N) : N = e[28];
  let O;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (O = NPe(Ua.List, {
    children: Njk
  }), e[29] = O) : O = e[29];
  let U;
  e[30] !== k || e[31] !== d ? (U = d || k ? null : NPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-l56j7k cursor-ui-15wvsb0",
    children: NPe(Jt, {
      color: "secondary",
      size: "sm",
      children: "No repositories found"
    })
  }), e[30] = k, e[31] = d, e[32] = U) : U = e[32];
  let j;
  e[33] !== N || e[34] !== U || e[35] !== M ? (j = qIi(Ua.Content, {
    "aria-label": "Repository scope",
    maxHeight: 360,
    minWidth: 280,
    children: [M, N, O, U]
  }), e[33] = N, e[34] = U, e[35] = M, e[36] = j) : j = e[36];
  let $;
  e[37] !== g || e[38] !== n || e[39] !== a || e[40] !== b || e[41] !== j || e[42] !== I || e[43] !== P ? ($ = qIi(Ua.Root, {
    disabled: n,
    filter: Djk,
    items: g,
    itemToStringLabel: Uff,
    mode: "multiple",
    onInputValueChange: u,
    onOpenChange: T,
    onValueChange: I,
    open: a,
    value: b,
    children: [P, j]
  }), e[37] = g, e[38] = n, e[39] = a, e[40] = b, e[41] = j, e[42] = I, e[43] = P, e[44] = $) : $ = e[44];
  let H;
  e[45] !== i ? (H = i !== void 0 ? NPe(Jt, {
    color: "red",
    size: "sm",
    children: i
  }) : null, e[45] = i, e[46] = H) : H = e[46];
  let W;
  return e[47] !== $ || e[48] !== H ? (W = qIi("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx cursor-ui-euugli",
    children: [$, H]
  }), e[47] = $, e[48] = H, e[49] = W) : W = e[49], W;
}
function Njk(t) {
  return NPe(Ua.Item, {
    leading: NPe(Ua.ItemIndicator, {
      variant: "checkbox"
    }),
    value: t,
    children: Uff(t)
  }, Mjk(t));
}
function Ljk(t) {
  return t.type === "repo" ? [t.option.url] : [];
}
function Ojk(t) {
  return t.type === "all";
}
function Fjk(t) {
  return {
    type: "repo",
    option: t
  };
}
var uas,
  Hff = L({
    "EnvironmentSetupRepoScopeDropdown.js"() {
      "use strict";

      E(), Rt(), cas(), uas = {
        type: "all"
      };
    }
  });
import { jsx as BCe, jsxs as Sal } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wff } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Bjk, Fragment as Ujk } from "./react-runtime/react/esm-index-production.js";
function jjk() {
  const t = Wff(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = BCe("span", {
    "aria-hidden": "true",
    className: "cursor-ui-3nfvp2 cursor-ui-ek66a6 cursor-ui-1q5geii cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k",
    children: BCe("span", {
      "data-component": "environment-setup-blocked-status-dot",
      className: "cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-1h2qwge"
    })
  }), t[0] = e) : e = t[0], e;
}
function $jk(t) {
  const e = Wff(40),
    {
      items: n,
      collapsed: i,
      isBusy: r,
      loadingItemKey: s,
      maxHeight: o,
      onCollapsedChange: a,
      onPrimary: l,
      onReviewEnvironment: c,
      onSecondary: u,
      role: d,
      size: h,
      wrapLabels: p
    } = t,
    f = r === void 0 ? !1 : r,
    g = s === void 0 ? null : s,
    _ = p === void 0 ? !1 : p,
    [b, y] = Bjk(!1),
    S = i ?? b;
  if (n.length === 0) return null;
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    height: "auto"
  }, e[0] = k) : k = e[0];
  let w;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (w = BCe(gi.HeaderContent, {
    children: BCe(gi.HeaderTitle, {
      tone: "muted",
      children: "Agent is blocked"
    })
  }), e[1] = w) : w = e[1];
  let T;
  e[2] !== c ? (T = c ? BCe(Fn, {
    onClick: c,
    size: "sm",
    style: Gff,
    type: "button",
    variant: "text",
    children: "Review"
  }) : null, e[2] = c, e[3] = T) : T = e[3];
  const I = S ? "Expand blocked environment setup tasks" : "Collapse blocked environment setup tasks",
    A = S ? "chevron-up" : "chevron-down";
  let P;
  e[4] !== S || e[5] !== i || e[6] !== a ? (P = () => {
    i === void 0 && y(!S), a?.(!S);
  }, e[4] = S, e[5] = i, e[6] = a, e[7] = P) : P = e[7];
  let M;
  e[8] !== I || e[9] !== A || e[10] !== P ? (M = BCe(gi.HeaderActionButton, {
    "aria-label": I,
    icon: A,
    onClick: P
  }), e[8] = I, e[9] = A, e[10] = P, e[11] = M) : M = e[11];
  let N;
  e[12] !== M || e[13] !== T ? (N = Sal(gi.HeaderTrailing, {
    children: [T, M]
  }), e[12] = M, e[13] = T, e[14] = N) : N = e[14];
  let O;
  e[15] !== S || e[16] !== N ? (O = Sal(gi.Header, {
    paddingBottom: S,
    children: [w, N]
  }), e[15] = S, e[16] = N, e[17] = O) : O = e[17];
  let U;
  if (e[18] !== f || e[19] !== n || e[20] !== g || e[21] !== l || e[22] !== u || e[23] !== _) {
    let H;
    e[25] !== f || e[26] !== g || e[27] !== l || e[28] !== u || e[29] !== _ ? (H = W => {
      const z = g === W.key,
        K = f || z || W.primaryDisabledReason !== void 0 || !W.canActivatePrimary,
        G = W.secondaryLabel ? [{
          label: W.secondaryLabel,
          onClick: () => u(W.key),
          variant: W.secondaryLabel === "Skip" ? "ghost" : "text",
          disabled: f || z
        }] : void 0,
        Y = BCe(gi.Row, {
          "aria-label": W.canActivatePrimary ? `${W.label}: ${W.primaryLabel}` : W.label,
          disabled: K,
          hoverActions: G,
          label: _ ? BCe("span", {
            "data-component": "environment-setup-blocked-wrapping-label",
            className: "cursor-ui-126k92a cursor-ui-j0a0fe",
            children: W.label
          }) : W.label,
          leading: BCe(jjk, {}),
          onClick: W.canActivatePrimary ? () => {
            l(W.key);
          } : void 0
        });
      return BCe(Ujk, {
        children: W.primaryDisabledReason ? BCe(Cs, {
          content: BCe(to, {
            title: W.primaryDisabledReason
          }),
          children: Y
        }) : Y
      }, W.key);
    }, e[25] = f, e[26] = g, e[27] = l, e[28] = u, e[29] = _, e[30] = H) : H = e[30], U = n.map(H), e[18] = f, e[19] = n, e[20] = g, e[21] = l, e[22] = u, e[23] = _, e[24] = U;
  } else U = e[24];
  let j;
  e[31] !== U ? (j = BCe(gi.Rows, {
    children: U
  }), e[31] = U, e[32] = j) : j = e[32];
  let $;
  return e[33] !== S || e[34] !== o || e[35] !== d || e[36] !== h || e[37] !== O || e[38] !== j ? ($ = Sal(gi.Root, {
    "data-component": "environment-setup-blocked-tray",
    maxHeight: o,
    role: d,
    scrollAreaCollapsed: S,
    size: h,
    style: k,
    children: [O, j]
  }), e[33] = S, e[34] = o, e[35] = d, e[36] = h, e[37] = O, e[38] = j, e[39] = $) : $ = e[39], $;
}
var Gff,
  Hjk = L({
    "EnvironmentSetupBlockedAgentTray.js"() {
      "use strict";

      E(), Rt(), Gff = {
        flexGrow: 0,
        flexShrink: 0,
        flexBasis: "auto",
        paddingRight: 0,
        whiteSpace: "nowrap"
      };
    }
  });
import { jsx as oze, jsxs as qff } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wjk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Gjk() {
  return null;
}
function qjk(t) {
  const e = Wjk(19),
    {
      isCompleting: n,
      item: i,
      onCancel: r,
      onComplete: s
    } = t,
    o = n === void 0 ? !1 : n;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = oze(gi.HeaderContent, {
    children: oze(gi.HeaderTitle, {
      tone: "muted",
      children: "Action Needed"
    })
  }), e[0] = a) : a = e[0];
  let l;
  e[1] !== r ? (l = qff(gi.Header, {
    children: [a, oze(gi.HeaderTrailing, {
      children: oze(gi.HeaderCloseButton, {
        "aria-label": "Close action needed",
        onClick: r
      })
    })]
  }), e[1] = r, e[2] = l) : l = e[2];
  let c;
  e[3] !== i.label ? (c = oze(gi.Body, {
    children: oze(gi.Content, {
      children: oze(hT, {
        customComponents: Vff,
        generatedChildStyles: zff,
        normalized: !0,
        size: "md",
        children: i.label
      })
    })
  }), e[3] = i.label, e[4] = c) : c = e[4];
  let u;
  e[5] !== o || e[6] !== i.primaryLabel || e[7] !== s ? (u = oze(Fn, {
    disabled: o,
    onClick: s,
    variant: "primary",
    children: i.primaryLabel
  }), e[5] = o, e[6] = i.primaryLabel, e[7] = s, e[8] = u) : u = e[8];
  let d;
  e[9] !== o || e[10] !== r ? (d = oze(Fn, {
    disabled: o,
    onClick: r,
    children: "Cancel"
  }), e[9] = o, e[10] = r, e[11] = d) : d = e[11];
  let h;
  e[12] !== u || e[13] !== d ? (h = oze(gi.Footer, {
    primaryAction: u,
    secondaryAction: d
  }), e[12] = u, e[13] = d, e[14] = h) : h = e[14];
  let p;
  return e[15] !== l || e[16] !== c || e[17] !== h ? (p = qff(gi.Root, {
    maxHeight: 360,
    size: "content",
    children: [l, c, h]
  }), e[15] = l, e[16] = c, e[17] = h, e[18] = p) : p = e[18], p;
}
var kal,
  zff,
  Vff,
  zjk = L({
    "EnvironmentSetupExternalActionTray.js"() {
      "use strict";

      E(), Rt(), kal = {
        externalActionOrderedList: {
          kE3dHu: "cursor-ui-193t4r6",
          $$css: !0
        },
        externalActionParagraphAfterList: {
          koQZXg: "cursor-ui-rlij5q",
          $$css: !0
        }
      }, zff = {
        ol: kal.externalActionOrderedList,
        p: kal.externalActionParagraphAfterList
      }, Vff = {
        img: Gjk
      };
    }
  });
import { jsx as yJ, jsxs as aEt, Fragment as Vjk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Kjk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as das, useRef as Kff, useEffect as Yjk } from "./react-runtime/react/esm-index-production.js";