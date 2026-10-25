function b2C(t) {
  return {
    id: "theme-actions",
    placeholder: t.name,
    render: e => _4n(y2C, {
      ctx: e,
      theme: t
    })
  };
}
function y2C(t) {
  const e = Ovc(12),
    {
      ctx: n,
      theme: i
    } = t,
    r = Qe(Nw);
  let s;
  e[0] !== n ? (s = () => n.close(), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n ? (a = () => n.pop(), e[2] = n, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== n || e[5] !== r ? (c = h => {
    h.source !== "built-in" && (r.openModal("theme-builder", {
      mode: "edit",
      themeId: h.id
    }), n.close());
  }, e[4] = n, e[5] = r, e[6] = c) : c = e[6];
  const u = c;
  let d;
  return e[7] !== o || e[8] !== l || e[9] !== u || e[10] !== i ? (d = _4n(bRC, {
    onApplied: o,
    onBack: l,
    onEdit: u,
    theme: i
  }), e[7] = o, e[8] = l, e[9] = u, e[10] = i, e[11] = d) : d = e[11], d;
}
function S2C(t) {
  const e = Ovc(9),
    {
      ctx: n
    } = t,
    i = Qe(Nw);
  let r;
  e[0] !== n ? (r = c => n.push(b2C(c)), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n || e[3] !== i ? (o = () => {
    i.openModal("theme-builder", {
      mode: "create"
    }), n.close();
  }, e[2] = n, e[3] = i, e[4] = o) : o = e[4];
  const a = o;
  let l;
  return e[5] !== n.searchValue || e[6] !== a || e[7] !== s ? (l = _4n(La_, {
    mode: "management",
    onCreateTheme: a,
    onOpenThemeActions: s,
    searchValue: n.searchValue
  }), e[5] = n.searchValue, e[6] = a, e[7] = s, e[8] = l) : l = e[8], l;
}
function Ja_() {
  return {
    id: "theme-management",
    placeholder: "Manage Themes...",
    render: t => _4n(S2C, {
      ctx: t
    })
  };
}
var k2C = L({
  "palette-theme-steps.react.js"() {
    "use strict";

    E(), Yn(), kce(), dFs(), EFs();
  }
});
function w2C(t, e, n) {
  const i = e.trim();
  return !i || n <= 0 ? [] : t.map(r => ({
    ...r,
    score: rC.scoreSingle(r.name, i, ["canvas"])
  })).filter(r => r.score > 0).sort((r, s) => s.score - r.score || s.lastUpdatedAt - r.lastUpdatedAt || r.name.localeCompare(s.name)).slice(0, n);
}
var C2C = L({
  "palette-canvas-search.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as T2C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function E2C(t) {
  const e = T2C(4),
    {
      canvasSearchSource: n,
      filterMode: i,
      showFallback: r,
      trimmedSearchValue: s
    } = t,
    o = i === "all";
  let a;
  e: {
    if (!o || !r || n.status !== "ready") {
      let c;
      e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = [], e[0] = c) : c = e[0], a = c;
      break e;
    }
    let l;
    e[1] !== n.candidates || e[2] !== s ? (l = w2C(n.candidates, s, Fvc), e[1] = n.candidates, e[2] = s, e[3] = l) : l = e[3], a = l;
  }
  return a;
}
var Fvc,
  I2C = L({
    "use-palette-canvas-list.react.js"() {
      "use strict";

      E(), C2C(), Fvc = 5;
    }
  });
import { c as x2C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function A2C(t) {
  const e = x2C(60),
    {
      getPaletteScore: n,
      groupedCommands: i,
      isEmptyState: r,
      recentCloudTargets: s,
      recentIds: o,
      recentProjects: a,
      searchRenderBudget: l,
      shouldFlattenRankedCommandSections: c,
      showFallback: u,
      trimmedSearchValue: d
    } = t;
  let h;
  if (e[0] !== i) {
    const O = [],
      U = [];
    for (const [j, $] of i) j === "Workspace" ? O.push(...$) : U.push([j, $]);
    h = {
      workspaceCommands: O,
      otherGroupedCommands: U
    }, e[0] = i, e[1] = h;
  } else h = e[1];
  const {
    workspaceCommands: p,
    otherGroupedCommands: f
  } = h;
  let g;
  if (e[2] !== n || e[3] !== r || e[4] !== s || e[5] !== l.workspaceTargets || e[6] !== u || e[7] !== d) {
    e: {
      const O = s ?? [];
      if (!u) {
        g = O;
        break e;
      }
      let U;
      e[9] !== n || e[10] !== r || e[11] !== d ? (U = j => {
        const $ = `recent-cloud-${zG(j)}`;
        return {
          target: j,
          score: n($, d, Gr_(j, r ?? !1))
        };
      }, e[9] = n, e[10] = r, e[11] = d, e[12] = U) : U = e[12], g = O.map(U).filter(q2C).sort(G2C).slice(0, l.workspaceTargets).map(W2C);
    }
    e[2] = n, e[3] = r, e[4] = s, e[5] = l.workspaceTargets, e[6] = u, e[7] = d, e[8] = g;
  } else g = e[8];
  const _ = g;
  let b;
  if (e[13] !== n || e[14] !== r || e[15] !== _.length || e[16] !== a || e[17] !== l.workspaceTargets || e[18] !== u || e[19] !== d) {
    e: {
      const O = a ?? [];
      if (!u) {
        b = O;
        break e;
      }
      const U = Math.max(0, l.workspaceTargets - _.length);
      let j;
      e[21] !== n || e[22] !== r || e[23] !== d ? (j = $ => ({
        project: $,
        score: n(`recent-workspace-${$.id}`, d, qr_($, r ?? !1))
      }), e[21] = n, e[22] = r, e[23] = d, e[24] = j) : j = e[24], b = O.map(j).filter(H2C).sort($2C).slice(0, U).map(j2C);
    }
    e[13] = n, e[14] = r, e[15] = _.length, e[16] = a, e[17] = l.workspaceTargets, e[18] = u, e[19] = d, e[20] = b;
  } else b = e[20];
  const y = b;
  let S;
  e: {
    if (!u) {
      let U;
      if (e[25] !== o || e[26] !== p) {
        let j;
        e[28] !== o ? (j = $ => !o.has($.commandId), e[28] = o, e[29] = j) : j = e[29], U = p.filter(j), e[25] = o, e[26] = p, e[27] = U;
      } else U = e[27];
      S = U;
      break e;
    }
    let O;
    if (e[30] !== n || e[31] !== l.workspaceActions || e[32] !== d || e[33] !== p) {
      let U;
      e[35] !== n || e[36] !== d ? (U = j => ({
        item: j,
        score: n(j.commandId, d, [j.title, ...j.keywords])
      }), e[35] = n, e[36] = d, e[37] = U) : U = e[37], O = p.map(U).filter(U2C).sort(B2C).slice(0, l.workspaceActions).map(F2C), e[30] = n, e[31] = l.workspaceActions, e[32] = d, e[33] = p, e[34] = O;
    } else O = e[34];
    S = O;
  }
  const k = S;
  let w;
  e[38] !== k || e[39] !== c ? (w = c ? [] : k, e[38] = k, e[39] = c, e[40] = w) : w = e[40];
  const T = w;
  let I;
  e: {
    if (!u) {
      I = f;
      break e;
    }
    const O = d;
    if (!O) {
      I = f;
      break e;
    }
    let U;
    if (e[41] !== n || e[42] !== f || e[43] !== O || e[44] !== l.groupedActions) {
      const j = new Map();
      for (const [, W] of f) for (const z of W) j.set(z.commandId, n(z.commandId, O, [z.title, ...z.keywords]));
      const $ = f.map(W => {
        const [z, K] = W,
          G = [...K].filter(Q => (j.get(Q.commandId) ?? 0) > 0).sort((Q, X) => (j.get(X.commandId) ?? 0) - (j.get(Q.commandId) ?? 0)),
          Y = G.length > 0 ? j.get(G[0].commandId) ?? 0 : 0;
        return [z, G, Y];
      }).filter(O2C).sort(L2C).map(N2C);
      let H = l.groupedActions;
      U = [];
      for (const [W, z] of $) {
        if (H <= 0) break;
        const K = z.slice(0, H);
        U.push([W, K]), H = H - K.length;
      }
      e[41] = n, e[42] = f, e[43] = O, e[44] = l.groupedActions, e[45] = U;
    } else U = e[45];
    I = U;
  }
  const A = I;
  let P;
  e: {
    if (!c) {
      let j;
      e[46] === Symbol.for("react.memo_cache_sentinel") ? (j = [], e[46] = j) : j = e[46], P = j;
      break e;
    }
    const O = d;
    if (!O) {
      let j;
      e[47] === Symbol.for("react.memo_cache_sentinel") ? (j = [], e[47] = j) : j = e[47], P = j;
      break e;
    }
    let U;
    if (e[48] !== n || e[49] !== f || e[50] !== l.groupedActions || e[51] !== O || e[52] !== p) {
      const j = f.filter(D2C).flatMap(M2C),
        $ = [...p, ...j],
        H = new Map();
      for (const z of $) H.set(z.commandId, z);
      U = Array.from(H.values()).map(z => ({
        item: z,
        score: n(z.commandId, O, [z.title, ...z.keywords]),
        titleScore: rC.scoreSingle(z.title, O)
      })).filter(P2C).sort(QCC).slice(0, l.groupedActions).map(R2C), e[48] = n, e[49] = f, e[50] = l.groupedActions, e[51] = O, e[52] = p, e[53] = U;
    } else U = e[53];
    P = U;
  }
  const M = P;
  let N;
  return e[54] !== M || e[55] !== _ || e[56] !== y || e[57] !== A || e[58] !== T ? (N = {
    flattenedRankedCommandItems: M,
    recentCloudTargetsForSection: _,
    recentProjectsForSection: y,
    scoreSortedGroupedCommands: A,
    workspaceCommandsForSection: T
  }, e[54] = M, e[55] = _, e[56] = y, e[57] = A, e[58] = T, e[59] = N) : N = e[59], N;
}
function R2C(t) {
  const {
    item: e
  } = t;
  return e;
}
function P2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
function M2C(t) {
  const [, e] = t;
  return e;
}
function D2C(t) {
  const [e] = t;
  return !Zi_(e);
}
function N2C(t) {
  const [e, n] = t;
  return [e, n];
}
function L2C(t, e) {
  return e[2] - t[2];
}
function O2C(t) {
  const [, e] = t;
  return e.length > 0;
}
function F2C(t) {
  const {
    item: e
  } = t;
  return e;
}
function B2C(t, e) {
  return e.score - t.score;
}
function U2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
function j2C(t) {
  const {
    project: e
  } = t;
  return e;
}
function $2C(t, e) {
  return e.score - t.score;
}
function H2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
function W2C(t) {
  const {
    target: e
  } = t;
  return e;
}
function G2C(t, e) {
  return e.score - t.score;
}
function q2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
var z2C = L({
  "use-palette-command-sections.react.js"() {
    "use strict";

    E(), Rt(), hDe(), er_(), Zr_();
  }
});
import { c as V2C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function K2C(t) {
  const e = V2C(13),
    {
      getPaletteScore: n,
      searchRenderBudget: i,
      slashCommands: r,
      trimmedSearchValue: s
    } = t;
  let o;
  e: {
    if (!r || r.length === 0) {
      let h;
      e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = [], e[0] = h) : h = e[0], o = h;
      break e;
    }
    const u = s;
    if (!u) {
      let h;
      e[1] !== r ? (h = r.map(Z2C), e[1] = r, e[2] = h) : h = e[2], o = h;
      break e;
    }
    let d;
    if (e[3] !== n || e[4] !== u || e[5] !== r) {
      let h;
      e[7] !== n || e[8] !== u ? (h = p => {
        const f = [p.name, p.description ?? ""].filter(Boolean),
          g = n(`slash-${p.id}`, u, f);
        return {
          cmd: p,
          score: g
        };
      }, e[7] = n, e[8] = u, e[9] = h) : h = e[9], d = r.map(h).filter(Q2C).sort(X2C), e[3] = n, e[4] = u, e[5] = r, e[6] = d;
    } else d = e[6];
    o = d;
  }
  const a = o,
    l = s ? Math.min(i.skills, I8i) : I8i;
  let c;
  return e[10] !== l || e[11] !== a ? (c = a.slice(0, l).map(Y2C), e[10] = l, e[11] = a, e[12] = c) : c = e[12], c;
}
function Y2C(t) {
  const {
    cmd: e
  } = t;
  return e;
}
function X2C(t, e) {
  return e.score - t.score;
}
function Q2C(t) {
  const {
    score: e
  } = t;
  return e > 0;
}
function Z2C(t) {
  return {
    cmd: t,
    score: 1
  };
}
var J2C = L({
  "use-palette-skill-list.react.js"() {
    "use strict";

    E(), P5s();
  }
});
function Ftn(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function el_(t, e, {
  dropSavedIdsNotInCurrent: n
}) {
  const i = n ? new Set(t) : void 0,
    r = new Set(),
    s = [];
  for (const a of e) r.has(a) || i && !i.has(a) || (s.push(a), r.add(a));
  const o = [];
  for (const a of t) r.has(a) || (o.push(a), r.add(a));
  return [...o, ...s];
}
function ePC(t, e) {
  return el_(t, e, {
    dropSavedIdsNotInCurrent: !0
  });
}
function tl_(t, e) {
  return el_(t, e, {
    dropSavedIdsNotInCurrent: !1
  });
}
function tPC(t, e) {
  const n = new Set(t),
    i = new Set(),
    r = [];
  for (const s of e) n.has(s) && !i.has(s) && (r.push(s), i.add(s));
  for (const s of t) i.has(s) || (r.push(s), i.add(s));
  return r;
}
function nPC(t, e) {
  const n = new Set(e),
    i = [];
  let r = 0;
  for (const s of t) {
    if (!n.has(s)) {
      i.push(s);
      continue;
    }
    const o = e[r];
    o !== void 0 && (i.push(o), r++);
  }
  return r < e.length && i.push(...e.slice(r)), i;
}
var IFs = L({
  "section-order.js"() {
    "use strict";

    E();
  }
});
function xFs(t, e) {
  switch (t) {
    case "source:local":
      return e.showLocal;
    case "source:sand":
      return e.showSand;
    case "source:third_party":
      return e.showThirdParty;
    default:
      return !0;
  }
}
function iPC(t) {
  try {
    return JSON.parse(t);
  } catch {
    return;
  }
}
function nl_(t) {
  return t.startsWith(RFs);
}
function il_(t) {
  return t.startsWith(PFs);
}
function J8i(t) {
  return nl_(t) || il_(t);
}
function Bvc(t) {
  switch (t.type) {
    case "remote-ssh":
      return `${RFs}${t.host}`;
    case "remote-wsl":
      return `${PFs}${t.host}`;
    case "background-agent":
      return "cloud";
    case "local":
    case "dev-container":
      return "local";
    default:
      return t;
  }
}
function rl_(t) {
  if (nl_(t)) return t.slice(RFs.length);
  if (il_(t)) return t.slice(PFs.length);
}
function rPC(t) {
  return t.includes(b4n);
}
function Uvc(t) {
  return t.filter(e => e !== b4n);
}
function sPC(t, e) {
  if (e) {
    t.add(b4n);
    return;
  }
  t.delete(b4n);
}
function sl_(t, e) {
  const n = new Set(),
    i = s => {
      const o = Bvc(s);
      if (!J8i(o)) return;
      const a = rl_(o);
      a === void 0 || a.length === 0 || n.add(o);
    },
    r = s => {
      if (!lS(s)) return;
      const o = c_(s.remoteAuthority);
      i(o);
    };
  for (const s of t) {
    for (const o of s.headers) {
      if (_b(o.environment.value)) continue;
      const a = c_(N0(e, o.environment.value));
      i(a);
    }
    for (const o of s.projects) r(o);
  }
  return Array.from(n).sort((s, o) => s.localeCompare(o));
}
function ol_(t, e) {
  const n = t.filter(r => r !== b4n);
  if (rPC(t) || !n.includes("local") || n.some(J8i) || e.length === 0) return n;
  const i = [...n];
  for (const r of e) i.push(r);
  return i;
}
function AFs(t, e) {
  const n = DAt.filter(a => xFs(a, e)),
    i = new Set(t),
    r = uKe.filter(a => n.includes(a)),
    s = r.filter(a => i.has(a)),
    o = n.filter(a => !uKe.includes(a) && i.has(a));
  return [...(s.length > 0 ? s : r), ...o];
}
function oPC(t) {
  return DAt.some(e => e === t);
}
var RFs,
  PFs,
  b4n,
  y4n = L({
    "utils.js"() {
      "use strict";

      E(), O_(), Bh(), mm(), zO(), RFs = "ssh:", PFs = "wsl:", b4n = "__local_without_ssh__";
    }
  });
function Btn(t) {
  return t === "environmentInstance" ? "workspace" : t;
}
function aPC(t) {
  if (t === "branch") return "workspace";
  if (hPC(t)) return t;
}
function al_(t, e, n) {
  return e ? n?.isPinnedSection ? !0 : t !== "environment" && t !== "workspace" && t !== "environmentInstance" : !1;
}
function lPC(t) {
  return typeof t == "string" && F$g.some(e => e === t);
}
function cPC(t) {
  return t === "created" ? "updated" : lPC(t) ? t : void 0;
}
function uPC(t) {
  return t === "added" ? "updated" : dPC(t) ? t : void 0;
}
function dPC(t) {
  return typeof t == "string" && B$g.some(e => e === t);
}
function hPC(t) {
  return typeof t == "string" && DCs.some(e => e === t);
}
function pPC(t) {
  const e = Array.from(new Set(t.filter(i => typeof i == "string" && i.length > 0 && !yl_.has(i))));
  return e.length === 0 ? [...dKe] : e.some(i => DAt.some(r => r === i)) ? e : [...e, ...uKe];
}
function mPC(t) {
  return t === "off" || t === "auto" || t === "on";
}
function ll_(t) {
  if (typeof t != "object" || t === null) return {
    ...GTe
  };
  const e = t;
  return {
    workspace: typeof e.workspace == "boolean" ? e.workspace : GTe.workspace,
    environment: mPC(e.environment) ? e.environment : GTe.environment,
    branch: typeof e.branch == "boolean" ? e.branch : GTe.branch,
    environmentIcon: typeof e.environmentIcon == "boolean" ? e.environmentIcon : GTe.environmentIcon,
    timestamp: typeof e.timestamp == "boolean" ? e.timestamp : GTe.timestamp,
    source: typeof e.source == "boolean" ? e.source : GTe.source,
    prState: typeof e.prState == "boolean" ? e.prState : GTe.prState
  };
}
function fPC(t) {
  return Array.isArray(t) ? Array.from(new Set(t.filter(e => typeof e == "string" && e.length > 0))) : [];
}
function jvc(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) if (!(typeof n != "string" || n.length === 0) && (e.includes(n) || e.push(n), e.length >= sBl)) break;
  return e;
}
function cl_(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) if (!(typeof n != "string" || n.length === 0) && (e.includes(n) || e.push(n), e.length >= oBl)) break;
  return e;
}
function ul_(t) {
  if (typeof t != "object" || t === null) return {};
  const e = t,
    n = {};
  for (const i of DCs) {
    const r = fPC(e[i]);
    r.length > 0 && (n[i] = r);
  }
  return n;
}
function dl_(t) {
  if (typeof t != "object" || t === null) return {};
  const e = t,
    n = {};
  for (const i of DCs) {
    const r = jvc(e[i]);
    r.length > 0 && (n[i] = r);
  }
  return n;
}
function gPC(t) {
  const e = typeof t == "object" && t !== null && "groupBy" in t ? aPC(t.groupBy) : void 0,
    n = typeof t == "object" && t !== null && "sortAgentsBy" in t ? cPC(t.sortAgentsBy) : void 0,
    i = typeof t == "object" && t !== null && "sortGroupsBy" in t ? uPC(t.sortGroupsBy) : void 0;
  if (typeof t == "object" && t !== null && "groupBy" in t && "compact" in t && "filter" in t && e !== void 0 && typeof t.compact == "boolean" && typeof t.filter == "object" && t.filter !== null) {
    if ("show" in t.filter && Array.isArray(t.filter.show) && t.filter.show.every(s => typeof s == "string")) {
      const s = "subtitle" in t ? ll_(t.subtitle) : {
        ...GTe
      };
      return {
        groupBy: e,
        sortAgentsBy: n ?? dDe.sortAgentsBy,
        sortGroupsBy: i ?? dDe.sortGroupsBy,
        compact: t.compact,
        filter: {
          show: pPC(t.filter.show)
        },
        subtitle: s,
        sectionOrderByGroupBy: "sectionOrderByGroupBy" in t ? ul_(t.sectionOrderByGroupBy) : {},
        collapsedSectionIdsByGroupBy: "collapsedSectionIdsByGroupBy" in t ? dl_(t.collapsedSectionIdsByGroupBy) : {},
        removedSectionIds: "removedSectionIds" in t ? cl_(t.removedSectionIds) : []
      };
    }
    const r = "subtitle" in t ? ll_(t.subtitle) : {
      ...GTe
    };
    return {
      groupBy: e,
      sortAgentsBy: n ?? dDe.sortAgentsBy,
      sortGroupsBy: i ?? dDe.sortGroupsBy,
      compact: t.compact,
      filter: {
        show: [...dKe]
      },
      subtitle: r,
      sectionOrderByGroupBy: "sectionOrderByGroupBy" in t ? ul_(t.sectionOrderByGroupBy) : {},
      collapsedSectionIdsByGroupBy: "collapsedSectionIdsByGroupBy" in t ? dl_(t.collapsedSectionIdsByGroupBy) : {},
      removedSectionIds: "removedSectionIds" in t ? cl_(t.removedSectionIds) : []
    };
  }
}
function hl_(t) {
  if (!t) return dDe;
  const e = t.get(w4n, qo.APPLICATION);
  return e ? gPC(iPC(e)) ?? dDe : dDe;
}
function eUi(t) {
  const e = hl_(t);
  return bl_(t) ? e : Hvc(e, "error");
}
function vPC(t, e) {
  if (t.removedSectionIds.length === 0 || e.length === 0) return t;
  const n = new Set(e),
    i = t.removedSectionIds.filter(r => !n.has(r));
  return i.length === t.removedSectionIds.length ? t : {
    ...t,
    removedSectionIds: i
  };
}
function _PC(t, e, n, i) {
  const r = jvc(t.collapsedSectionIdsByGroupBy[e] ?? []),
    s = i ? [n, ...r.filter(a => a !== n)].slice(0, sBl) : r.filter(a => a !== n);
  if (Ftn(s, r)) return t;
  const o = {
    ...t.collapsedSectionIdsByGroupBy
  };
  return s.length > 0 ? o[e] = s : delete o[e], {
    ...t,
    collapsedSectionIdsByGroupBy: o
  };
}
function pl_(t, e, n) {
  const i = Object.hasOwn(t.sectionOrderByGroupBy, e),
    r = t.sectionOrderByGroupBy[e] ?? [],
    s = [...n];
  if (s.length === 0) {
    if (!i) return t;
    const o = {
      ...t.sectionOrderByGroupBy
    };
    return delete o[e], {
      ...t,
      sectionOrderByGroupBy: o
    };
  }
  return Ftn(r, s) ? t : {
    ...t,
    sectionOrderByGroupBy: {
      ...t.sectionOrderByGroupBy,
      [e]: s
    }
  };
}
function bPC(t, e, n) {
  const i = Object.hasOwn(t.sectionOrderByGroupBy, e),
    r = t.sectionOrderByGroupBy[e] ?? [],
    s = new Set(n),
    o = r.filter(a => !s.has(a));
  if (o.length === 0) {
    if (!i) return t;
    const a = {
      ...t.sectionOrderByGroupBy
    };
    return delete a[e], {
      ...t,
      sectionOrderByGroupBy: a
    };
  }
  return Ftn(r, o) ? t : {
    ...t,
    sectionOrderByGroupBy: {
      ...t.sectionOrderByGroupBy,
      [e]: o
    }
  };
}
function yPC(t, e) {
  if (t.removedSectionIds.includes(e)) return t;
  const n = [...t.removedSectionIds, e].slice(-oBl);
  return {
    ...t,
    removedSectionIds: n
  };
}
function S4n(t) {
  return t.includes("archived") ? "archived" : "off";
}
function SPC(t) {
  const e = new Set(t);
  return e.delete("archived"), e;
}
function ml_(t, e) {
  switch (e) {
    case "archived":
      return [...t, "archived"];
    case "off":
      return [...t];
    default:
      return e;
  }
}
function kPC(t, e) {
  const n = e.filter(r => t.has(r.value)).map(r => r.value),
    i = new Set(e.map(r => r.value));
  for (const r of t) i.has(r) || n.push(r);
  return n;
}
function k4n(t, e) {
  const n = e.moreFilters ?? S4n(t.filter.show),
    i = SPC(new Set(t.filter.show)),
    r = e.transform ? new Set(e.transform(new Set(i))) : i,
    s = kPC(r, e.orderingOptions),
    o = ml_(s, n);
  return Ftn(t.filter.show, o) ? t : {
    ...t,
    filter: {
      show: o
    }
  };
}
function fl_(t, e = []) {
  return k4n(t, {
    orderingOptions: e,
    moreFilters: S4n(t.filter.show) === "archived" ? "off" : "archived"
  });
}
function gl_(t, e = !1) {
  const n = e ? ml_([...dKe], S4n(t.filter.show)) : [...dKe];
  return Ftn(t.filter.show, n) ? t : {
    ...t,
    filter: {
      show: n
    }
  };
}
function wPC(t, e) {
  return t.groupBy === e ? t : {
    ...t,
    groupBy: e
  };
}
function CPC(t, e) {
  return t.sortAgentsBy === e ? t : {
    ...t,
    sortAgentsBy: e
  };
}
function vl_(t, e) {
  return t.sortGroupsBy === e ? t : {
    ...t,
    sortGroupsBy: e
  };
}
function _l_(t, e) {
  const n = t.subtitle;
  let i = !1;
  for (const r of Object.keys(e)) if (e[r] !== void 0 && e[r] !== n[r]) {
    i = !0;
    break;
  }
  return i ? {
    ...t,
    subtitle: {
      ...n,
      ...e
    }
  } : t;
}
function $vc(t, e) {
  return Hvc(t, e);
}
function Hvc(t, e) {
  return t.filter.show.includes(e) ? t : k4n(t, {
    orderingOptions: [],
    transform: n => {
      const i = new Set(n);
      return i.add(e), i;
    }
  });
}
function tUi(t, e) {
  t.store(w4n, JSON.stringify(e), qo.APPLICATION, qg.USER);
}
function MFs(t, e) {
  return t?.getBoolean(e, qo.APPLICATION, !1) ?? !1;
}
function DFs(t, e) {
  t.store(e, !0, qo.APPLICATION, qg.USER);
}
function TPC(t) {
  return t?.get(w4n, qo.APPLICATION) !== void 0;
}
function EPC(t) {
  return MFs(t, Wvc);
}
function IPC(t) {
  DFs(t, Wvc);
}
function xPC(t) {
  return MFs(t, Gvc);
}
function APC(t) {
  DFs(t, Gvc);
}
function RPC(t) {
  return MFs(t, qvc);
}
function PPC(t) {
  DFs(t, qvc);
}
function bl_(t) {
  return MFs(t, zvc);
}
function MPC(t) {
  DFs(t, zvc);
}
var w4n,
  Wvc,
  Gvc,
  qvc,
  zvc,
  yl_,
  CEe = L({
    "sidebar-settings.js"() {
      "use strict";

      E(), fu(), zO(), IFs(), y4n(), w4n = "cursor/glassSidebarSettings", Wvc = "cursor/glass.claudeCodeImportFilterSurfaced", Gvc = "cursor/glass.mobileSourceFilterSurfaced", qvc = "cursor/glass.grokBotSourceFilterDefaultOn", zvc = "cursor/glass.errorShowValueDefaultOn", yl_ = new Set(["archived_only", "recency:within_day", "recency:within_week", "recency:within_month"]);
    }
  });
import { c as DPC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NPC(t) {
  const e = DPC(8),
    {
      sidebarSettings: n,
      sidebarVisible: i,
      onSidebarSettingsChange: r
    } = t,
    s = _l("glass_sidebar_archive_toggle");
  let o;
  e: {
    if (!i || !n || !r) {
      let l;
      e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = [], e[0] = l) : l = e[0], o = l;
      break e;
    }
    let a;
    if (e[1] !== s || e[2] !== r || e[3] !== n) {
      a = [];
      for (const c of Sl_) n.groupBy !== c.value && a.push({
        id: `sidebar-group-by-${c.value}`,
        label: c.label,
        icon: c.icon,
        handler: () => r({
          ...n,
          groupBy: c.value
        }),
        keywords: ["group", "sort", "organize", c.label.toLowerCase(), "sidebar", "customize"]
      });
      if (!lOi(n.filter.show, s)) {
        const c = () => r(gl_(n, s));
        let u;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = ["clear", "filter", "reset", "sidebar", "customize"], e[5] = u) : u = e[5];
        let d;
        e[6] !== c ? (d = {
          id: "sidebar-clear-filter",
          label: "Clear Filter",
          icon: "x-circle",
          handler: c,
          keywords: u
        }, e[6] = c, e[7] = d) : d = e[7], a.push(d);
      }
      e[1] = s, e[2] = r, e[3] = n, e[4] = a;
    } else a = e[4];
    o = a;
  }
  return o;
}
var Sl_,
  LPC = L({
    "use-sidebar-customize-commands.react.js"() {
      "use strict";

      E(), pu(), CEe(), zO(), Sl_ = [{
        value: "workspace",
        label: "Group by Workspace",
        icon: "folder"
      }, {
        value: "repository",
        label: "Group by Repository",
        icon: "folder-library"
      }, {
        value: "time",
        label: "Group by Updated",
        icon: "clock"
      }, {
        value: "status",
        label: "Group by Status",
        icon: "circle-dashed"
      }, {
        value: "environment",
        label: "Group by Environment",
        icon: "server"
      }, {
        value: "source",
        label: "Group by Source",
        icon: "arrow-bracket-to-right"
      }];
    }
  });
import { c as OPC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FPC(t) {
  const e = OPC(8),
    {
      agentsSearchValue: n,
      analyticsService: i,
      conversationSearchEnabled: r,
      conversationSearchPaletteMode: s,
      localResultsAuthoritative: o,
      onOpenChange: a,
      onSelectChat: l
    } = t;
  let c;
  return e[0] !== n.length || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l ? (c = (u, d) => {
    const {
      chat: h,
      rankingSource: p
    } = u;
    n.length > 0 && s !== void 0 && p !== "recency" && i.trackEvent("glass.conversation_search.result_selected", {
      agentSource: h.source,
      indexedConversationSearchEnabled: r,
      indexedLocalResultsAuthoritative: o,
      paletteMode: s,
      rankingSource: p,
      resultPosition: d + 1
    }), l?.(h.id), a(!1);
  }, e[0] = n.length, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
}
var BPC = L({
  "use-select-palette-chat.react.js"() {
    "use strict";

    E();
  }
});
import { c as UPC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as OPt, jsxs as NFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vvc(t) {
  if (t === "others") return "Others";
  switch (t) {
    case Sa.GENERAL:
      return "General";
    case Sa.AGENT:
      return "Agent";
    case Sa.DEBUG:
      return "Debug";
    case Sa.QUESTIONNAIRE:
      return "Questionnaire";
    case Sa.QUEUED_MESSAGE:
      return "Queued Message";
    case Sa.WINDOW:
      return "Window";
    case Sa.DIFF:
      return "Diff";
    case Sa.TERMINAL:
      return "Terminal";
    case Sa.PLAN:
      return "Plan";
    case Sa.FILE:
      return "File";
    case Sa.BROWSER:
      return "Browser";
    case Sa.EDITOR_PANEL:
      return "Apps Panel";
    default:
      {
        const e = t;
        throw new Error(`Unhandled keybinding category: ${e}`);
      }
  }
}
function jPC(t) {
  return t ?? "others";
}
function $PC(t) {
  const e = [],
    n = new Map();
  for (const i of t) {
    const r = (n.get(i) ?? 0) + 1;
    n.set(i, r);
    const s = `${i}-${r}`;
    e.length > 0 && e.push(OPt("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-1u7k74",
      children: "or"
    }, `separator-${s}`)), e.push(OPt(yWe, {
      shortcut: i,
      size: "sm"
    }, `chip-${s}`));
  }
  return e;
}
function HPC(t) {
  const e = UPC(15),
    {
      ctx: n
    } = t,
    i = Qe(Pye),
    r = Qe(fC);
  let s;
  e[0] !== r.onDidChangeContextKeys || e[1] !== i.onDidUpdateKeybindings ? (s = sn.any(DTe.onDidChange, i.onDidUpdateKeybindings, r.onDidChangeContextKeys), e[0] = r.onDidChangeContextKeys, e[1] = i.onDidUpdateKeybindings, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== r ? (a = () => Xtw(DTe.getAllCommands(), r), e[3] = r, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    isEqual: Jh
  }, e[5] = c) : c = e[5];
  const u = Lp(o, l, c);
  let d;
  if (e[6] !== n.searchValue || e[7] !== u) {
    e: {
      const _ = n.searchValue.trim();
      if (_.length === 0) {
        d = u;
        break e;
      }
      d = u.map(b => ({
        entry: b,
        score: Math.max(rC.scoreSingle(b.title, _), ...b.shortcutLabels.map(y => rC.scoreSingle(y, _)))
      })).filter(YPC).sort(KPC).map(VPC);
    }
    e[6] = n.searchValue, e[7] = u, e[8] = d;
  } else d = e[8];
  const h = d;
  let p;
  if (e[9] !== h) {
    const _ = new Map();
    for (const w of h) {
      const T = jPC(w.keybindingCategory),
        I = _.get(T);
      I ? I.push(w) : _.set(T, [w]);
    }
    const b = Array.from(_.keys()).filter(zPC),
      y = Kvc.filter(w => _.has(w)),
      S = b.filter(qPC).sort(GPC),
      k = [...y, ...S];
    _.has("others") && k.push("others"), p = k.map(w => {
      const T = _.get(w) ?? [];
      return {
        key: w,
        heading: Vvc(w),
        entries: T
      };
    }).filter(WPC), e[9] = h, e[10] = p;
  } else p = e[10];
  const f = p;
  if (h.length === 0) {
    let _;
    return e[11] === Symbol.for("react.memo_cache_sentinel") ? (_ = OPt(Pce, {}), e[11] = _) : _ = e[11], _;
  }
  let g;
  return e[12] !== n || e[13] !== f ? (g = OPt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-t4v3it glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt",
    "data-component": "keybinding-help-step",
    children: f.map(_ => NFs("div", {
      className: "glass-78zum5 glass-dt5ytf glass-wqrd8w",
      children: [OPt("h2", {
        className: "glass-1ghz6dp glass-4b2ntj glass-1wm8ruf glass-20ajya glass-18cvvyg",
        children: _.heading
      }), OPt("div", {
        className: "glass-rvj5dj glass-nby9oq glass-79aity glass-1pzdu40",
        children: _.entries.map(b => NFs("div", {
          className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-ehausa",
          children: [NFs("p", {
            className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-dpxx8g glass-eaf4i8 glass-j0a0fe glass-11wthnw glass-1ja60sm",
            children: [tFe(b.title, _Da({
              text: b.title,
              query: n.searchValue
            }), "glass-1heor9g glass-13ebx5f"), b.keybindingDescription && NFs("span", {
              className: "glass-4b2ntj",
              children: [" ", b.keybindingDescription]
            })]
          }), OPt("div", {
            className: "glass-78zum5 glass-2lah0s glass-1a02dak glass-6s0dn4 glass-1nhvcw1 glass-pkkfsy",
            children: $PC(b.shortcutLabels)
          })]
        }, b.commandId))
      })]
    }, _.key))
  }), e[12] = n, e[13] = f, e[14] = g) : g = e[14], g;
}
function WPC(t) {
  return t.entries.length > 0;
}
function GPC(t, e) {
  return Vvc(t).localeCompare(Vvc(e));
}
function qPC(t) {
  return !Kvc.includes(t);
}
function zPC(t) {
  return t !== "others";
}
function VPC(t) {
  return t.entry;
}
function KPC(t, e) {
  return e.score - t.score || t.entry.title.localeCompare(e.entry.title);
}
function YPC(t) {
  return t.score > 0;
}
function XPC() {
  return {
    id: "keybinding-help",
    title: "Keyboard Shortcuts",
    placeholder: "Search keybindings...",
    dimensions: {
      width: 760,
      maxWidth: 760,
      listMaxHeight: 460
    },
    render: t => OPt(HPC, {
      ctx: t
    })
  };
}
var Kvc,
  QPC = L({
    "keybinding-help-step.react.js"() {
      "use strict";

      E(), Rt(), qt(), sp(), SDe(), IR(), Yn(), w_(), ax(), oWl(), t3e(), Kvc = [Sa.GENERAL];
    }
  });
import { c as ZPC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as JPC, useCallback as r1e, useEffect as eMC, useLayoutEffect as Yvc, useMemo as oq, useRef as Xvc, useState as nUi } from "./react-runtime/react/esm-index-production.js";
import { jsx as hy, Fragment as Qdt, jsxs as TEe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i3e(t, e) {
  return e === void 0 || t.length <= e ? t : t.slice(0, e);
}
function kl_(t) {
  return `canvas-${t.id}`;
}
function tMC() {
  return {
    id: "workspace-tasks",
    placeholder: "Select the task to run...",
    render: t => hy(XRC, {
      onClose: () => t.close(),
      searchValue: t.searchValue
    })
  };
}
function nMC() {
  const t = ZPC(3),
    {
      navigateByDelta: e,
      setIsKeyboardNav: n
    } = $Wp();
  let i;
  return t[0] !== e || t[1] !== n ? (i = s => {
    const {
      direction: o
    } = s;
    n(!0), e(o);
  }, t[0] = e, t[1] = n, t[2] = i) : i = t[2], l5v("paletteNavigateRequested", i), null;
}