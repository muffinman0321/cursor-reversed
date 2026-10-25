import { c as rfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as sfb } from "./workbench.anysphere-ui-automations.js";
function ofb(e, t) {
  const n = rfb(18),
    i = sfb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId;
  let c;
  n[0] !== a || n[1] !== o ? (c = tu.pagerDutyServices(a, o), n[0] = a, n[1] = o, n[2] = c) : c = n[2];
  let l;
  n[3] !== r ? (l = async b => {
    const {
      signal: y
    } = b;
    return {
      services: (await (await r.dashboardClient()).getPagerDutyServices(new Ulo({}), {
        signal: y
      })).services,
      isLoading: !1
    };
  }, n[3] = r, n[4] = l) : l = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== t || n[8] !== i.integrationAuth ? (u = t && s.isAuthenticated() && a !== "" && i.integrationAuth.pagerdutyConnected, n[5] = s, n[6] = a, n[7] = t, n[8] = i.integrationAuth, n[9] = u) : u = n[9];
  let h;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2), n[10] = h) : h = n[10];
  let p;
  n[11] !== c || n[12] !== l || n[13] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: h
  }, n[11] = c, n[12] = l, n[13] = u, n[14] = p) : p = n[14];
  const g = yb(p),
    f = g.data?.services ?? zIp;
  let v;
  return n[15] !== g.isLoading || n[16] !== f ? (v = {
    services: f,
    isLoading: g.isLoading
  }, n[15] = g.isLoading, n[16] = f, n[17] = v) : v = n[17], v;
}
var zIp,
  afb = W({
    "use-pagerduty-services-query.react.js"() {
      "use strict";

      I(), mg(), $u(), eh(), Bv(), wo(), Ec(), my(), zIp = [];
    }
  });
import { c as cfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function lfb(e) {
  const t = cfb(7),
    n = Ou(e, ju),
    i = dE();
  let r;
  t[0] !== n ? (r = async a => {
    const l = await (await n.backgroundComposerClient()).resolveOrCreateMultiRepoEnvironment(new Qqi({
      ownerId: a.ownerId,
      repoConfig: a.repoConfig,
      writeSource: a.writeSource,
      reusePolicy: a.reusePolicy
    }));
    if (l.environment === void 0) throw new Error("Multi-repo environment was not returned by the server.");
    return l.environment;
  }, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = () => i.invalidateQueries({
    queryKey: tu.logicalEnvironmentsRoot()
  }), t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[4] = r, t[5] = s, t[6] = o) : o = t[6], WN(o);
}
var ufb = W({
  "use-resolve-or-create-multi-repo-environment-mutation.react.js"() {
    "use strict";

    I(), mg(), Rp(), eh(), Ec(), my();
  }
});
import { c as dfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as hfb } from "./workbench.anysphere-ui-automations.js";
function pfb(e, t) {
  const n = dfb(21),
    i = hfb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId;
  let c;
  n[0] !== a || n[1] !== o ? (c = tu.sentryProjects(a, o), n[0] = a, n[1] = o, n[2] = c) : c = n[2];
  let l;
  n[3] !== r ? (l = async b => {
    const {
      signal: y
    } = b;
    return {
      projects: (await (await r.automationsClient()).getSentryProjects(new kTo({}), {
        signal: y
      })).projects,
      isLoading: !1,
      isError: !1
    };
  }, n[3] = r, n[4] = l) : l = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== t || n[8] !== i.integrationAuth ? (u = t && s.isAuthenticated() && a !== "" && i.integrationAuth.sentryConnected, n[5] = s, n[6] = a, n[7] = t, n[8] = i.integrationAuth, n[9] = u) : u = n[9];
  let h;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2), n[10] = h) : h = n[10];
  let p;
  n[11] !== c || n[12] !== l || n[13] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: h
  }, n[11] = c, n[12] = l, n[13] = u, n[14] = p) : p = n[14];
  const g = yb(p);
  let f;
  n[15] !== g.data?.projects ? (f = g.data?.projects ?? [], n[15] = g.data?.projects, n[16] = f) : f = n[16];
  let v;
  return n[17] !== g.isError || n[18] !== g.isLoading || n[19] !== f ? (v = {
    projects: f,
    isLoading: g.isLoading,
    isError: g.isError
  }, n[17] = g.isError, n[18] = g.isLoading, n[19] = f, n[20] = v) : v = n[20], v;
}
var mfb = W({
  "use-sentry-projects-query.react.js"() {
    "use strict";

    I(), mg(), Fx(), eh(), Bv(), wo(), Ec(), my();
  }
});
import { c as gfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as ffb } from "./workbench.anysphere-ui-automations.js";
import { InlineTriggerButton as vfb } from "./workbench.anysphere-ui-automations.js";
import { useState as _fb } from "./react-runtime/react/esm-index-production.js";
import { jsx as Kye, jsxs as Wmr, Fragment as bfb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Gmr(e) {
  return e.trim().toLowerCase();
}
function KIp(e, t) {
  return e.find(n => Gmr(n) === t.id) ?? t.selectedValue;
}
function yfb(e, t) {
  return e.length === 0 ? t ? "Loading..." : "Select Orgs" : e.length === 1 ? e[0] ?? "1 Org" : `${e.length} Orgs`;
}
function Sfb(e) {
  const t = gfb(52),
    {
      workspace: n,
      orgs: i,
      onOrgSelect: r,
      onOrgDeselect: s,
      includeTeamOwnedRepos: o,
      isTeamAdmin: a,
      teamScopeOnly: c,
      hasError: l
    } = e,
    u = l === void 0 ? !1 : l,
    h = ffb(),
    [p, g] = _fb(!1);
  let f;
  t[0] !== o || t[1] !== a ? (f = {
    includeTeamOwnedRepos: o,
    isTeamAdmin: a
  }, t[0] = o, t[1] = a, t[2] = f) : f = t[2];
  const v = $mr(n, f),
    b = h.integrationAuth.githubConnected,
    y = h.integrationAuth.isLoading === !0;
  let w;
  t[3] !== i ? (w = new Set(i.map(Gmr)), t[3] = i, t[4] = w) : w = t[4];
  const E = w;
  let x;
  t[5] !== v.data?.installations || t[6] !== i || t[7] !== c ? (x = () => {
    const ne = new Map();
    for (const oe of v.data?.installations ?? []) if (!(c === !0 && oe.needsTeamScope === !0)) for (const ce of oe.repos) {
      const le = ce.owner.trim(),
        ue = Gmr(le);
      ue !== "" && ne.set(ue, {
        id: ue,
        label: le,
        selectedValue: le
      });
    }
    for (const oe of i) {
      const ce = Gmr(oe);
      ce !== "" && ne.set(ce, {
        id: ce,
        label: oe,
        selectedValue: oe
      });
    }
    return [...ne.values()].sort(Efb);
  }, t[5] = v.data?.installations, t[6] = i, t[7] = c, t[8] = x) : x = t[8], v.data?.installations;
  let A;
  t[9] !== x ? (A = x(), t[9] = x, t[10] = A) : A = t[10];
  const M = A;
  let D;
  t[11] !== v.isLoading || t[12] !== i ? (D = yfb(i, v.isLoading), t[11] = v.isLoading, t[12] = i, t[13] = D) : D = t[13];
  const L = D;
  let O;
  t[14] !== i ? (O = i.length <= 1 ? i[0] ?? "" : i.join(", "), t[14] = i, t[15] = O) : O = t[15];
  const F = O,
    H = i.length === 0 && !v.isLoading;
  let B;
  if (t[16] !== M || t[17] !== E) {
    let ne;
    t[19] !== E ? (ne = oe => E.has(oe.id), t[19] = E, t[20] = ne) : ne = t[20], B = M.filter(ne), t[16] = M, t[17] = E, t[18] = B;
  } else B = t[18];
  const G = B,
    j = v.isLoading ? "Loading organizations..." : v.error !== null ? "Unable to load organizations" : null;
  let q;
  t[21] !== s || t[22] !== r || t[23] !== i || t[24] !== G ? (q = ne => {
    const oe = new Set(G.map(Tfb)),
      ce = new Set(ne.map(Cfb));
    for (const le of ne) oe.has(le.id) || r(KIp(i, le));
    for (const le of G) ce.has(le.id) || s(KIp(i, le));
  }, t[21] = s, t[22] = r, t[23] = i, t[24] = G, t[25] = q) : q = t[25];
  const z = q;
  let Y;
  if (M.length === 0 && !b && !y) {
    let ne;
    t[26] === Symbol.for("react.memo_cache_sentinel") ? (ne = Kye("span", {
      children: "GitHub is not connected"
    }), t[26] = ne) : ne = t[26];
    let oe;
    t[27] !== h.integrationAuth ? (oe = Kye(Hk.EmptyState, {
      children: Wmr("div", {
        className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-2b8uid",
        children: [ne, Kye(Sr, {
          onClick: () => {
            h.integrationAuth.onConnect("github");
          },
          size: "sm",
          variant: "secondary",
          children: "Connect GitHub"
        })]
      })
    }), t[27] = h.integrationAuth, t[28] = oe) : oe = t[28], Y = oe;
  } else if (M.length === 0) {
    let ne;
    t[29] === Symbol.for("react.memo_cache_sentinel") ? (ne = Kye(Hk.EmptyState, {
      children: "No organizations available"
    }), t[29] = ne) : ne = t[29], Y = ne;
  } else {
    let ne;
    t[30] === Symbol.for("react.memo_cache_sentinel") ? (ne = Kye(Hk.EmptyState, {
      children: "No organizations found"
    }), t[30] = ne) : ne = t[30], Y = ne;
  }
  const Z = u && i.length === 0 ? "warning" : void 0;
  let X;
  t[31] !== H || t[32] !== p || t[33] !== L || t[34] !== Z || t[35] !== F ? (X = Kye(Hk.Trigger, {
    children: Kye(vfb, {
      isOpen: p,
      label: L,
      placeholder: H,
      tooltip: F,
      tone: Z
    })
  }), t[31] = H, t[32] = p, t[33] = L, t[34] = Z, t[35] = F, t[36] = X) : X = t[36];
  let K;
  t[37] !== j ? (K = Kye(Hk.Status, {
    children: j
  }), t[37] = j, t[38] = K) : K = t[38];
  let Q;
  t[39] !== Y || t[40] !== j ? (Q = j === null ? Wmr(bfb, {
    children: [Kye(Hk.Input, {
      "aria-label": "Search organizations",
      placeholder: "Search organizations..."
    }), Kye(Hk.List, {
      children: kfb
    }), Y]
  }) : null, t[39] = Y, t[40] = j, t[41] = Q) : Q = t[41];
  let te;
  t[42] !== K || t[43] !== Q ? (te = Wmr(Hk.Content, {
    "aria-label": "GitHub organization picker",
    maxHeight: 360,
    placement: "bottom-start",
    width: 280,
    children: [K, Q]
  }), t[42] = K, t[43] = Q, t[44] = te) : te = t[44];
  let ee;
  return t[45] !== z || t[46] !== p || t[47] !== M || t[48] !== G || t[49] !== X || t[50] !== te ? (ee = Wmr(Hk.Root, {
    items: M,
    itemToStringLabel: wfb,
    mode: "multiple",
    onOpenChange: g,
    onValueChange: z,
    open: p,
    value: G,
    children: [X, te]
  }), t[45] = z, t[46] = p, t[47] = M, t[48] = G, t[49] = X, t[50] = te, t[51] = ee) : ee = t[51], ee;
}
function kfb(e) {
  return Kye(Hk.Item, {
    leading: Kye(Hk.ItemIndicator, {
      variant: "checkbox"
    }),
    value: e,
    children: e.label
  }, e.id);
}
function wfb(e) {
  return e.label;
}
function Cfb(e) {
  return e.id;
}
function Tfb(e) {
  return e.id;
}
function Efb(e, t) {
  return e.label.localeCompare(t.label);
}
var Ifb = W({
  "glass-git-pr-org-picker.react.js"() {
    "use strict";

    I(), mi(), Hmr();
  }
});
import { c as xfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Afb } from "./workbench.anysphere-ui-automations.js";
function Rfb(e) {
  const t = xfb(15),
    n = Afb(),
    i = qi(Xs),
    r = n.team.teamId,
    s = n.user.authId;
  let o;
  t[0] !== s || t[1] !== r ? (o = tu.microsoftTeamsChannels(s, r), t[0] = s, t[1] = r, t[2] = o) : o = t[2];
  let a;
  t[3] !== i ? (a = async h => {
    const {
        signal: p
      } = h,
      f = await (await i.dashboardClient()).listMicrosoftTeamsChannels(new lqi({}), {
        signal: p
      });
    return {
      channels: f.channels,
      hasMicrosoftTeamsAuth: f.hasMicrosoftTeamsAuth
    };
  }, t[3] = i, t[4] = a) : a = t[4];
  let c;
  t[5] !== i || t[6] !== s || t[7] !== e?.enabled || t[8] !== n.integrationAuth ? (c = e?.enabled !== !1 && i.isAuthenticated() && s !== "" && n.integrationAuth.hasMicrosoftTeamsAuth, t[5] = i, t[6] = s, t[7] = e?.enabled, t[8] = n.integrationAuth, t[9] = c) : c = t[9];
  let l;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (l = XE(2), t[10] = l) : l = t[10];
  let u;
  return t[11] !== o || t[12] !== a || t[13] !== c ? (u = {
    queryKey: o,
    queryFn: a,
    enabled: c,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: l
  }, t[11] = o, t[12] = a, t[13] = c, t[14] = u) : u = t[14], yb(u);
}
var Mfb = W({
  "use-microsoft-teams-channels-query.react.js"() {
    "use strict";

    I(), mg(), $u(), Bv(), wo(), Ec(), my();
  }
});
import { c as Dfb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Pfb } from "./workbench.anysphere-ui-automations.js";
import { dedupeMicrosoftTeams as Lfb, filterMicrosoftTeamsOptions as Nfb, getMicrosoftTeamsOptionLabel as fVo, microsoftTeamsOptionKey as UHe, microsoftTeamsTeamKey as Ofb } from "./workbench.anysphere-ui-automations.js";
import { InlineTriggerButton as Ffb } from "./workbench.anysphere-ui-automations.js";
import { useState as YIp } from "./react-runtime/react/esm-index-production.js";
import { jsx as yne, jsxs as SIt, Fragment as Bfb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ufb(e) {
  return {
    tenantId: e.tenantId,
    teamId: e.teamId,
    channelId: e.channelId,
    displayName: e.displayName,
    teamDisplayName: e.teamDisplayName
  };
}
function $fb(e) {
  const t = new Map();
  for (const n of e) {
    const i = Ofb(n),
      r = t.get(i);
    r === void 0 ? t.set(i, {
      title: n.teamDisplayName,
      items: [n]
    }) : r.items.push(n);
  }
  return Array.from(t, ([n, i]) => ({
    id: n,
    title: i.title,
    items: i.items
  }));
}
function Hfb(e, t) {
  return Nfb([e], t).length > 0;
}
function XIp(e) {
  const t = Dfb(74),
    {
      selectedChannels: n,
      placeholder: i,
      onSelect: r,
      onDeselect: s,
      hasError: o,
      teamOnly: a
    } = e,
    c = o === void 0 ? !1 : o,
    l = a === void 0 ? !1 : a,
    [u, h] = YIp(!1),
    [p, g] = YIp(""),
    f = Pfb(),
    v = Rfb(),
    b = v.data?.channels,
    y = v.data?.hasMicrosoftTeamsAuth ?? f.integrationAuth.hasMicrosoftTeamsAuth,
    w = f.integrationAuth.isLoading === !0,
    E = v.isLoading || w,
    x = v.error !== null;
  let A;
  if (t[0] !== b || t[1] !== l) {
    const ke = (b ?? []).map(Ufb);
    A = l ? Lfb(ke) : ke, t[0] = b, t[1] = l, t[2] = A;
  } else A = t[2];
  const M = A;
  let D;
  if (t[3] !== n || t[4] !== l) {
    let ke;
    t[6] !== l ? (ke = Re => UHe(Re, l), t[6] = l, t[7] = ke) : ke = t[7], D = new Set(n.map(ke)), t[3] = n, t[4] = l, t[5] = D;
  } else D = t[5];
  const L = D;
  let O;
  if (t[8] !== M || t[9] !== L || t[10] !== l) {
    let ke;
    t[12] !== L || t[13] !== l ? (ke = Re => L.has(UHe(Re, l)), t[12] = L, t[13] = l, t[14] = ke) : ke = t[14], O = M.filter(ke), t[8] = M, t[9] = L, t[10] = l, t[11] = O;
  } else O = t[11];
  const F = O;
  let H;
  if (t[15] !== M || t[16] !== p || t[17] !== L || t[18] !== F || t[19] !== l) {
    e: {
      const ke = $fb(M);
      if (F.length === 0 || p.trim() !== "") {
        H = ke;
        break e;
      }
      let Re;
      t[21] !== F ? (Re = {
        id: ZIp,
        title: "Selected",
        items: F
      }, t[21] = F, t[22] = Re) : Re = t[22];
      let Ne;
      t[23] !== L || t[24] !== l ? (Ne = Ke => ({
        ...Ke,
        items: Ke.items.filter(qe => !L.has(UHe(qe, l)))
      }), t[23] = L, t[24] = l, t[25] = Ne) : Ne = t[25], H = [Re, ...ke.map(Ne).filter(Wfb)];
    }
    t[15] = M, t[16] = p, t[17] = L, t[18] = F, t[19] = l, t[20] = H;
  } else H = t[20];
  const B = H;
  let G;
  t[26] !== i || t[27] !== F[0] || t[28] !== F.length || t[29] !== l ? (G = F.length === 0 ? i ?? (l ? "Select Team" : "Select Channel") : F.length === 1 ? fVo(F[0], l) : `${F.length} ${l ? "teams" : "channels"}`, t[26] = i, t[27] = F[0], t[28] = F.length, t[29] = l, t[30] = G) : G = t[30];
  const j = G,
    q = E ? "Loading Microsoft Teams channels..." : x ? "Unable to load Microsoft Teams channels" : null,
    z = p.trim() === "" ? l ? "No Microsoft Teams available" : "No Microsoft Teams channels available" : l ? "No Microsoft Teams match your search" : "No Microsoft Teams channels match your search";
  let Y;
  t[31] === Symbol.for("react.memo_cache_sentinel") ? (Y = ke => {
    h(ke), ke || g("");
  }, t[31] = Y) : Y = t[31];
  const Z = Y;
  let X;
  t[32] !== s || t[33] !== r || t[34] !== F || t[35] !== l ? (X = ke => {
    const Re = new Set(F.map(Ke => UHe(Ke, l))),
      Ne = new Set(ke.map(Ke => UHe(Ke, l)));
    for (const Ke of ke) Re.has(UHe(Ke, l)) || r(Ke);
    for (const Ke of F) Ne.has(UHe(Ke, l)) || s?.(Ke);
  }, t[32] = s, t[33] = r, t[34] = F, t[35] = l, t[36] = X) : X = t[36];
  const K = X;
  let Q;
  t[37] !== l ? (Q = ke => fVo(ke, l), t[37] = l, t[38] = Q) : Q = t[38];
  const te = l ? "Microsoft Teams" : "Microsoft Teams Channels",
    ee = E && F.length === 0 ? "Loading Teams channels..." : j,
    ne = F.length === 0,
    oe = c && F.length === 0 ? "warning" : void 0;
  let ce;
  t[39] !== te || t[40] !== ee || t[41] !== ne || t[42] !== oe ? (ce = yne(Hk.Trigger, {
    children: yne(Ffb, {
      "aria-label": te,
      label: ee,
      truncateLabel: !0,
      placeholder: ne,
      tone: oe
    })
  }), t[39] = te, t[40] = ee, t[41] = ne, t[42] = oe, t[43] = ce) : ce = t[43];
  const le = l ? "Search Microsoft Teams" : "Search Microsoft Teams channels",
    ue = l ? "Search Teams..." : "Search Teams channels...";
  let de;
  t[44] !== le || t[45] !== ue ? (de = yne(Hk.Input, {
    "aria-label": le,
    placeholder: ue
  }), t[44] = le, t[45] = ue, t[46] = de) : de = t[46];
  let pe;
  t[47] !== s || t[48] !== F || t[49] !== l ? (pe = F.length > 0 ? SIt("div", {
    className: "glass-78zum5 glass-euugli glass-1a02dak glass-6s0dn4 glass-11twubx glass-1yxiud8 glass-cnij5n glass-yab65l",
    children: [F.slice(0, 3).map(ke => SIt("button", {
      className: "glass-78zum5 glass-5eaxwu glass-6s0dn4 glass-11twubx glass-1e1y6u3 glass-59yu97 glass-493x5y glass-17v7654 glass-b6dno7 glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11",
      onClick: Re => {
        Re.stopPropagation(), s?.(ke);
      },
      type: "button",
      children: [yne("span", {
        className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
        children: fVo(ke, l)
      }), yne(ki, {
        name: "close",
        size: "sm"
      })]
    }, UHe(ke, l))), F.length > 3 ? SIt("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: ["+", F.length - 3, " more"]
    }) : null]
  }) : null, t[47] = s, t[48] = F, t[49] = l, t[50] = pe) : pe = t[50];
  let fe;
  t[51] !== q ? (fe = yne(Hk.Status, {
    children: q
  }), t[51] = q, t[52] = fe) : fe = t[52];
  let me;
  t[53] !== z || t[54] !== y || t[55] !== B || t[56] !== f.integrationAuth || t[57] !== q || t[58] !== l ? (me = q === null && y ? SIt(Bfb, {
    children: [yne(Hk.List, {
      children: B.map(ke => yne(Hk.Section, {
        group: ke,
        title: ke.title,
        children: Re => yne(Hk.Item, {
          description: l ? void 0 : Re.teamDisplayName,
          leading: yne(Hk.ItemIndicator, {
            variant: "checkbox"
          }),
          value: Re,
          children: yne("span", {
            className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
            children: l ? Re.teamDisplayName : Re.displayName
          })
        }, UHe(Re, l))
      }, ke.id))
    }), yne(Hk.EmptyState, {
      children: z
    })]
  }) : q === null ? yne(Hk.EmptyState, {
    children: SIt("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-2b8uid",
      children: [yne("span", {
        children: "Microsoft Teams is not connected"
      }), yne(Sr, {
        onClick: () => {
          f.integrationAuth.onConnect("microsoftTeams");
        },
        size: "sm",
        variant: "secondary",
        children: "Connect Microsoft Teams"
      })]
    })
  }) : null, t[53] = z, t[54] = y, t[55] = B, t[56] = f.integrationAuth, t[57] = q, t[58] = l, t[59] = me) : me = t[59];
  let Ce;
  t[60] !== de || t[61] !== pe || t[62] !== fe || t[63] !== me ? (Ce = SIt(Hk.Content, {
    "aria-label": "Microsoft Teams channel picker",
    maxHeight: 360,
    minWidth: 320,
    children: [de, pe, fe, me]
  }), t[60] = de, t[61] = pe, t[62] = fe, t[63] = me, t[64] = Ce) : Ce = t[64];
  let ye;
  return t[65] !== K || t[66] !== u || t[67] !== B || t[68] !== p || t[69] !== F || t[70] !== Q || t[71] !== ce || t[72] !== Ce ? (ye = SIt(Hk.Root, {
    filter: Hfb,
    groups: B,
    itemToStringLabel: Q,
    inputValue: p,
    mode: "multiple",
    onInputValueChange: g,
    onOpenChange: Z,
    onValueChange: K,
    open: u,
    value: F,
    children: [ce, Ce]
  }), t[65] = K, t[66] = u, t[67] = B, t[68] = p, t[69] = F, t[70] = Q, t[71] = ce, t[72] = Ce, t[73] = ye) : ye = t[73], ye;
}
function Wfb(e) {
  return e.items.length > 0;
}
var ZIp,
  Gfb = W({
    "glass-microsoft-teams-channel-picker.react.js"() {
      "use strict";

      I(), mi(), Mfb(), ZIp = "selected";
    }
  }),
  jfb = W({
    "glass-automations-navigation.js"() {
      "use strict";

      I(), nTp();
    }
  });
function jmr() {
  return rn.sessionStorage;
}
var QIp = W({
  "glass-automations-prefill-storage.js"() {
    "use strict";

    I(), ro();
  }
});
import { AUTOMATION_VISIBILITY_SCOPES as Vfb } from "./workbench.anysphere-ui-automations.js";
import { normalizeAutomationPrefillWorkflowData as qfb } from "./workbench.anysphere-ui-automations.js";
function zfb(e) {
  return Vfb.find(t => t === e);
}
function Kfb(e) {
  if (e === null || typeof e != "object" || !("name" in e)) return;
  const {
    name: t
  } = e;
  if (typeof t != "string") return;
  const n = "url" in e ? e.url : void 0;
  return typeof n == "string" ? {
    name: t,
    url: n
  } : {
    name: t
  };
}
function Yfb(e) {
  if (!Array.isArray(e)) return;
  const t = e.flatMap(n => {
    const i = Kfb(n);
    return i === void 0 ? [] : [i];
  });
  return t.length > 0 ? t : void 0;
}
function JIp(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return null;
  }
  const n = qfb(t);
  if (n === null) return null;
  const {
    name: i,
    description: r,
    templateId: s,
    scope: o,
    templateMcpHints: a,
    ...c
  } = n;
  try {
    const l = Ybe.fromJson(JSON.parse(JSON.stringify(c)), {
        ignoreUnknownFields: !0
      }),
      u = Yfb(a),
      h = zfb(o),
      p = A$n(l, {
        ...(typeof i == "string" ? {
          name: i
        } : {}),
        ...(typeof r == "string" ? {
          description: r
        } : {}),
        ...(typeof s == "string" ? {
          templateId: s
        } : {}),
        ...(h !== void 0 ? {
          scope: h
        } : {})
      });
    return u !== void 0 ? {
      ...p,
      templateMcpHints: u
    } : p;
  } catch {
    return null;
  }
}
function Xfb(e, t, n = jmr()) {
  if (t !== void 0) {
    const s = JIp(t);
    return s === null ? {
      status: "invalid"
    } : {
      status: "ok",
      data: s
    };
  }
  if (e === void 0 || e === "") return {
    status: "none"
  };
  const i = n.getItem(e);
  if (i === null) return {
    status: "missing"
  };
  const r = JIp(i);
  return r === null ? {
    status: "invalid"
  } : {
    status: "ok",
    data: r
  };
}
function Zfb(e, t = jmr()) {
  if (!(e === void 0 || e === "")) return t.getItem(e) ?? void 0;
}
function vVo(e) {
  const {
    triggers: t,
    actions: n,
    prompts: i,
    model: r,
    agentOptions: s,
    memoryEnabled: o,
    disabledDefaultTools: a,
    gitConfig: c,
    ...l
  } = D$n(e).toJson();
  return {
    ...(e.name !== void 0 ? {
      name: e.name
    } : {}),
    ...(e.description !== void 0 ? {
      description: e.description
    } : {}),
    triggers: t ?? [],
    actions: n ?? [],
    prompts: i ?? [],
    ...(r !== void 0 ? {
      model: r
    } : {}),
    ...(s !== void 0 ? {
      agentOptions: s
    } : {}),
    ...(o !== void 0 ? {
      memoryEnabled: o
    } : {}),
    ...(a !== void 0 ? {
      disabledDefaultTools: a
    } : {}),
    ...(e.scope !== void 0 ? {
      scope: e.scope
    } : {}),
    ...(c !== void 0 ? {
      gitConfig: c
    } : {}),
    ...l,
    ...(e.templateId !== void 0 ? {
      templateId: e.templateId
    } : {}),
    ...(e.templateMcpHints !== void 0 ? {
      templateMcpHints: e.templateMcpHints
    } : {})
  };
}
function exp(e, t = jmr()) {
  const n = rub(rn.crypto.randomUUID());
  return t.setItem(n, JSON.stringify(vVo(e))), n;
}
var _Vo = W({
  "glass-automations-prefill.js"() {
    "use strict";

    I(), Lst(), ro(), R$n(), mjo(), jfb(), QIp();
  }
});
import { c as Vmr } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { EnvironmentSection as Qfb, PrivateWorkerProviderDropdown as Jfb, ActionsSection as evb, MemoriesSection as tvb, PromptsSection as nvb } from "./workbench.anysphere-ui-automations.js";
import { useAgentFormState as ivb, useLoadEditingAgent as rvb } from "./workbench.anysphere-ui-automations.js";
import { defaultBrowserAgentSettingsPlatformCapabilities as svb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as ovb, useAutomationsRuntime as txp } from "./workbench.anysphere-ui-automations.js";
import { SharedBranchPicker as avb, SharedRepositoryPicker as cvb, SharedSlackConversationPicker as nxp } from "./workbench.anysphere-ui-automations.js";
import { buildMcpPluginByServerName as lvb } from "./workbench.anysphere-ui-automations.js";
import { resolveTemplateMcpActionsForPrefill as uvb } from "./workbench.anysphere-ui-automations.js";
import { getMultiRepoSelectionDisabledReason as dvb, getRepositorySelectionKey as hvb } from "./workbench.anysphere-ui-automations.js";
import { createElement as C9, Fragment as ixp, useCallback as rxp, useMemo as kIt, useState as pvb } from "./react-runtime/react/esm-index-production.js";
function mvb(e) {
  const t = Vmr(16),
    {
      doneDisabled: n,
      onDone: i
    } = e,
    r = ovb(),
    s = qi(m0),
    o = i !== void 0 && n !== !0,
    {
      SaveShortcut: a
    } = W2e();
  let c;
  t[0] !== n || t[1] !== i ? (c = () => {
    i === void 0 || n === !0 || i();
  }, t[0] = n, t[1] = i, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== r || t[4] !== s ? (u = v => C9(Imr, {
    ...v,
    navigate: r,
    prettyDialogService: s
  }), t[3] = r, t[4] = s, t[5] = u) : u = t[5];
  const h = u;
  let p;
  t[6] !== r || t[7] !== s ? (p = v => {
    v.preventDefault(), (async () => (await _jo(s)) && r("list"))();
  }, t[6] = r, t[7] = s, t[8] = p) : p = t[8];
  const g = p;
  let f;
  return t[9] !== a || t[10] !== h || t[11] !== g || t[12] !== l || t[13] !== e || t[14] !== o ? (f = C9(ixp, null, C9(a, {
    enabled: o,
    onSave: l
  }), C9(Rmr, {
    ...e,
    BreadcrumbLinkComponent: e.BreadcrumbLinkComponent ?? h,
    onBreadcrumbRootClick: e.onBreadcrumbRootClick ?? g
  })), t[9] = a, t[10] = h, t[11] = g, t[12] = l, t[13] = e, t[14] = o, t[15] = f) : f = t[15], f;
}
function gvb(e) {
  const t = Vmr(11),
    {
      workspace: n,
      maxMultiRepoSelectionCount: i,
      workflowEnvironmentRefs: r,
      onWorkflowEnvironmentRefSelect: s,
      ...o
    } = e,
    a = r !== void 0;
  let c;
  t[0] !== a ? (c = {
    enabled: a,
    includeHiddenNoRepoAutomationEnvironment: !0
  }, t[0] = a, t[1] = c) : c = t[1];
  const {
    environments: l
  } = dVo(n, c);
  let u;
  e: {
    if (r === void 0) {
      u = void 0;
      break e;
    }
    let v;
    if (t[2] !== l || t[3] !== r) {
      let b;
      t[5] !== l ? (b = y => {
        const w = l.find(E => y.publicId !== "" && E.publicId === y.publicId || E.id.toString() === y.id);
        return w === void 0 ? [] : [L$n(w)];
      }, t[5] = l, t[6] = b) : b = t[6], v = r.flatMap(b), t[2] = l, t[3] = r, t[4] = v;
    } else v = t[4];
    u = v;
  }
  const h = u;
  let p;
  t[7] !== s ? (p = v => {
    s?.({
      id: v.id,
      publicId: v.publicId
    });
  }, t[7] = s, t[8] = p) : p = t[8];
  const g = p;
  let f;
  return t[9] !== i ? (f = (v, b) => dvb(v, b, i), t[9] = i, t[10] = f) : f = t[10], C9(Qfb, {
    ...o,
    workflowEnvironments: h,
    onWorkflowEnvironmentSelect: s !== void 0 ? g : void 0,
    getMultiRepoSelectionDisabledReason: f,
    PrivateWorkerProviderDropdownComponent: Jfb
  });
}
function fvb(e) {
  const {
      workspace: t,
      ...n
    } = e,
    i = HIp(t);
  return C9(tvb, {
    ...n,
    commands: i
  });
}
function vvb(e, t) {
  const n = e.action;
  if (n.kind !== "mcp") return !1;
  const i = n.server;
  return i === void 0 ? !1 : i.id !== void 0 ? i.id === String(t.id) : i.name.toLowerCase() === t.name.toLowerCase();
}
function _vb(e) {
  const t = Vmr(17),
    {
      workspace: n,
      ...i
    } = e,
    {
      data: r,
      isLoading: s
    } = Pmr(n),
    {
      data: o
    } = Zgb(n);
  let a;
  t[0] !== o ? (a = o ?? [], t[0] = o, t[1] = a) : a = t[1];
  let c;
  t[2] !== a ? (c = lvb(a), t[2] = a, t[3] = c) : c = t[3];
  const l = c;
  let u;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    enabled: !0,
    includePrivate: !0
  }, t[4] = u) : u = t[4];
  const {
      conversations: h
    } = QTp(n, u),
    p = bvb;
  let g;
  t[5] !== n ? (g = Q => C9(Ipb, {
    ...Q,
    workspace: n
  }), t[5] = n, t[6] = g) : g = t[6];
  const f = g;
  let v;
  t[7] !== n ? (v = Q => C9(Spb, {
    ...Q,
    workspace: n
  }), t[7] = n, t[8] = v) : v = t[8];
  const b = v,
    {
      openCustomize: y
    } = W2e();
  let w;
  t[9] !== y ? (w = () => {
    const Q = tPo("mcp", {
      mcpTarget: {
        kind: "cloud"
      }
    });
    Q !== void 0 && y(Q);
  }, t[9] = y, t[10] = w) : w = t[10];
  const E = w,
    x = txp(),
    A = x.user.authId,
    M = x.team.teamId,
    D = dE(),
    [L, O] = pvb();
  let F;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (F = Q => {
    O({
      returnFocusRef: Q?.returnFocusRef
    });
  }, t[11] = F) : F = t[11];
  const H = F,
    {
      onAddMcpAction: B,
      workflowActions: G,
      isTeamScoped: j
    } = i,
    q = Q => {
      (async () => {
        await D.invalidateQueries({
          queryKey: [...tu.all, "availableMcpServers"]
        });
        const te = D.getQueryData(tu.availableMcpServers(A, M));
        if (te === void 0) return;
        const ee = Q.toLowerCase(),
          ne = te.filter(le => le.name.toLowerCase() === ee),
          oe = ne.find(le => le.isTeamServer === j) ?? ne[0];
        if (oe === void 0) return;
        G.some(le => vvb(le, oe)) || B({
          id: oe.id,
          name: oe.name,
          type: oe.type,
          url: oe.url,
          isTeamServer: oe.isTeamServer,
          pluginId: oe.pluginId
        });
      })();
    };
  let z;
  t[12] !== D ? (z = () => {
    O(void 0), D.invalidateQueries({
      queryKey: [...tu.all, "availableMcpServers"]
    });
  }, t[12] = D, t[13] = z) : z = t[13];
  const Y = z;
  let Z;
  t[14] !== n ? (Z = Q => C9(fvb, {
    ...Q,
    workspace: n
  }), t[14] = n, t[15] = Z) : Z = t[15];
  const X = Z;
  let K;
  return t[16] === Symbol.for("react.memo_cache_sentinel") ? (K = () => H(), t[16] = K) : K = t[16], C9(ixp, null, C9(axp, {
    ...i,
    availableMcpServers: r ?? [],
    mcpServersLoading: s,
    mcpPluginByServerName: l,
    slackConversations: h,
    onOpenMarketplace: H,
    onOpenServerModal: K,
    onEditMcpServer: E,
    SlackConversationPicker: p,
    MicrosoftTeamsChannelPicker: XIp,
    McpStatusBadgeComponent: f,
    McpActionFormComponent: b,
    MemoriesSectionComponent: X
  }), L ? C9(ymb, {
    workspace: n,
    returnFocusRef: L.returnFocusRef,
    onServerAdded: q,
    onClosed: Y
  }) : null);
}
function bvb(e) {
  return C9(nxp, e);
}
function yvb(e) {
  const t = Vmr(1),
    {
      workspace: n,
      ...i
    } = e,
    {
      standardModels: r,
      allAvailableAndMigratedModels: s,
      parameterizedModels: o
    } = Gmb(n);
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    isRestrictedModelPicker: !1
  }, t[0] = a) : a = t[0];
  const {
      presentation: c
    } = W_p(a),
    l = HIp(n),
    u = Sgb(),
    h = Ou(n, Jy);
  return C9(nvb, {
    ...i,
    standardModels: r,
    allAvailableAndMigratedModels: s,
    parameterizedModels: o,
    modelPickerPresentation: c,
    commands: l,
    showDeveloperRequestId: u,
    modelPickerDisplayConfiguration: h.getModelPickerDisplayConfiguration()
  });
}