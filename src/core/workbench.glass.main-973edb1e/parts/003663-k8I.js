function k8I(t) {
  const e = g8I(52),
    {
      workspace: n,
      orgs: i,
      onOrgSelect: r,
      onOrgDeselect: s,
      includeTeamOwnedRepos: o,
      isTeamAdmin: a,
      teamScopeOnly: l,
      hasError: c
    } = t,
    u = c === void 0 ? !1 : c,
    d = v8I(),
    [h, p] = b8I(!1);
  let f;
  e[0] !== o || e[1] !== a ? (f = {
    includeTeamOwnedRepos: o,
    isTeamAdmin: a
  }, e[0] = o, e[1] = a, e[2] = f) : f = e[2];
  const g = HJs(n, f),
    _ = d.integrationAuth.githubConnected,
    b = d.integrationAuth.isLoading === !0;
  let y;
  e[3] !== i ? (y = new Set(i.map(qJs)), e[3] = i, e[4] = y) : y = e[4];
  const S = y;
  let k;
  e[5] !== g.data?.installations || e[6] !== i || e[7] !== l ? (k = () => {
    const ee = new Map();
    for (const te of g.data?.installations ?? []) if (!(l === !0 && te.needsTeamScope === !0)) for (const ie of te.repos) {
      const re = ie.owner.trim(),
        se = qJs(re);
      se !== "" && ee.set(se, {
        id: se,
        label: re,
        selectedValue: re
      });
    }
    for (const te of i) {
      const ie = qJs(te);
      ie !== "" && ee.set(ie, {
        id: ie,
        label: te,
        selectedValue: te
      });
    }
    return [...ee.values()].sort(I8I);
  }, e[5] = g.data?.installations, e[6] = i, e[7] = l, e[8] = k) : k = e[8], g.data?.installations;
  let w;
  e[9] !== k ? (w = k(), e[9] = k, e[10] = w) : w = e[10];
  const T = w;
  let I;
  e[11] !== g.isLoading || e[12] !== i ? (I = S8I(i, g.isLoading), e[11] = g.isLoading, e[12] = i, e[13] = I) : I = e[13];
  const A = I;
  let P;
  e[14] !== i ? (P = i.length <= 1 ? i[0] ?? "" : i.join(", "), e[14] = i, e[15] = P) : P = e[15];
  const M = P,
    N = i.length === 0 && !g.isLoading;
  let O;
  if (e[16] !== T || e[17] !== S) {
    let ee;
    e[19] !== S ? (ee = te => S.has(te.id), e[19] = S, e[20] = ee) : ee = e[20], O = T.filter(ee), e[16] = T, e[17] = S, e[18] = O;
  } else O = e[18];
  const U = O,
    j = g.isLoading ? "Loading organizations..." : g.error !== null ? "Unable to load organizations" : null;
  let $;
  e[21] !== s || e[22] !== r || e[23] !== i || e[24] !== U ? ($ = ee => {
    const te = new Set(U.map(E8I)),
      ie = new Set(ee.map(T8I));
    for (const re of ee) te.has(re.id) || r(eUb(i, re));
    for (const re of U) ie.has(re.id) || s(eUb(i, re));
  }, e[21] = s, e[22] = r, e[23] = i, e[24] = U, e[25] = $) : $ = e[25];
  const H = $;
  let W;
  if (T.length === 0 && !_ && !b) {
    let ee;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (ee = cNe("span", {
      children: "GitHub is not connected"
    }), e[26] = ee) : ee = e[26];
    let te;
    e[27] !== d.integrationAuth ? (te = cNe(Ua.EmptyState, {
      children: GJs("div", {
        className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-2b8uid",
        children: [ee, cNe(Fn, {
          onClick: () => {
            d.integrationAuth.onConnect("github");
          },
          size: "sm",
          variant: "secondary",
          children: "Connect GitHub"
        })]
      })
    }), e[27] = d.integrationAuth, e[28] = te) : te = e[28], W = te;
  } else if (T.length === 0) {
    let ee;
    e[29] === Symbol.for("react.memo_cache_sentinel") ? (ee = cNe(Ua.EmptyState, {
      children: "No organizations available"
    }), e[29] = ee) : ee = e[29], W = ee;
  } else {
    let ee;
    e[30] === Symbol.for("react.memo_cache_sentinel") ? (ee = cNe(Ua.EmptyState, {
      children: "No organizations found"
    }), e[30] = ee) : ee = e[30], W = ee;
  }
  const z = u && i.length === 0 ? "warning" : void 0;
  let K;
  e[31] !== N || e[32] !== h || e[33] !== A || e[34] !== z || e[35] !== M ? (K = cNe(Ua.Trigger, {
    children: cNe(_8I, {
      isOpen: h,
      label: A,
      placeholder: N,
      tooltip: M,
      tone: z
    })
  }), e[31] = N, e[32] = h, e[33] = A, e[34] = z, e[35] = M, e[36] = K) : K = e[36];
  let G;
  e[37] !== j ? (G = cNe(Ua.Status, {
    children: j
  }), e[37] = j, e[38] = G) : G = e[38];
  let Y;
  e[39] !== W || e[40] !== j ? (Y = j === null ? GJs(y8I, {
    children: [cNe(Ua.Input, {
      "aria-label": "Search organizations",
      placeholder: "Search organizations..."
    }), cNe(Ua.List, {
      children: w8I
    }), W]
  }) : null, e[39] = W, e[40] = j, e[41] = Y) : Y = e[41];
  let Q;
  e[42] !== G || e[43] !== Y ? (Q = GJs(Ua.Content, {
    "aria-label": "GitHub organization picker",
    maxHeight: 360,
    placement: "bottom-start",
    width: 280,
    children: [G, Y]
  }), e[42] = G, e[43] = Y, e[44] = Q) : Q = e[44];
  let X;
  return e[45] !== H || e[46] !== h || e[47] !== T || e[48] !== U || e[49] !== K || e[50] !== Q ? (X = GJs(Ua.Root, {
    items: T,
    itemToStringLabel: C8I,
    mode: "multiple",
    onOpenChange: p,
    onValueChange: H,
    open: h,
    value: U,
    children: [K, Q]
  }), e[45] = H, e[46] = h, e[47] = T, e[48] = U, e[49] = K, e[50] = Q, e[51] = X) : X = e[51], X;
}
function w8I(t) {
  return cNe(Ua.Item, {
    leading: cNe(Ua.ItemIndicator, {
      variant: "checkbox"
    }),
    value: t,
    children: t.label
  }, t.id);
}
function C8I(t) {
  return t.label;
}
function T8I(t) {
  return t.id;
}
function E8I(t) {
  return t.id;
}
function I8I(t, e) {
  return t.label.localeCompare(e.label);
}
E(), Rt();
import { c as x8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as A8I } from "./workbench.anysphere-ui-automations.js";
import { dedupeMicrosoftTeams as R8I, filterMicrosoftTeamsOptions as P8I, getMicrosoftTeamsOptionLabel as ziu, microsoftTeamsOptionKey as jmt, microsoftTeamsTeamKey as M8I } from "./workbench.anysphere-ui-automations.js";
import { InlineTriggerButton as D8I } from "./workbench.anysphere-ui-automations.js";
import { useState as tUb } from "./react-runtime/react/esm-index-production.js";
E(), xh(), Mu(), pf(), Rs(), Nc(), fk();
import { c as N8I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as L8I } from "./workbench.anysphere-ui-automations.js";
function O8I(t) {
  const e = N8I(15),
    n = L8I(),
    i = Qe(ts),
    r = n.team.teamId,
    s = n.user.authId;
  let o;
  e[0] !== s || e[1] !== r ? (o = rd.microsoftTeamsChannels(s, r), e[0] = s, e[1] = r, e[2] = o) : o = e[2];
  let a;
  e[3] !== i ? (a = async d => {
    const {
        signal: h
      } = d,
      f = await (await i.dashboardClient()).listMicrosoftTeamsChannels(new hJr({}), {
        signal: h
      });
    return {
      channels: f.channels,
      hasMicrosoftTeamsAuth: f.hasMicrosoftTeamsAuth
    };
  }, e[3] = i, e[4] = a) : a = e[4];
  let l;
  e[5] !== i || e[6] !== s || e[7] !== t?.enabled || e[8] !== n.integrationAuth ? (l = t?.enabled !== !1 && i.isAuthenticated() && s !== "" && n.integrationAuth.hasMicrosoftTeamsAuth, e[5] = i, e[6] = s, e[7] = t?.enabled, e[8] = n.integrationAuth, e[9] = l) : l = e[9];
  let c;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (c = rS(2), e[10] = c) : c = e[10];
  let u;
  return e[11] !== o || e[12] !== a || e[13] !== l ? (u = {
    queryKey: o,
    queryFn: a,
    enabled: l,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: c
  }, e[11] = o, e[12] = a, e[13] = l, e[14] = u) : u = e[14], em(u);
}
import { jsx as Mfe, jsxs as Lon, Fragment as F8I } from "./react-runtime/react/esm-jsx-runtime-production.js";
var B8I = "selected";
function U8I(t) {
  return {
    tenantId: t.tenantId,
    teamId: t.teamId,
    channelId: t.channelId,
    displayName: t.displayName,
    teamDisplayName: t.teamDisplayName
  };
}
function j8I(t) {
  const e = new Map();
  for (const n of t) {
    const i = M8I(n),
      r = e.get(i);
    r === void 0 ? e.set(i, {
      title: n.teamDisplayName,
      items: [n]
    }) : r.items.push(n);
  }
  return Array.from(e, ([n, i]) => ({
    id: n,
    title: i.title,
    items: i.items
  }));
}
function $8I(t, e) {
  return P8I([t], e).length > 0;
}
function nUb(t) {
  const e = x8I(74),
    {
      selectedChannels: n,
      placeholder: i,
      onSelect: r,
      onDeselect: s,
      hasError: o,
      teamOnly: a
    } = t,
    l = o === void 0 ? !1 : o,
    c = a === void 0 ? !1 : a,
    [u, d] = tUb(!1),
    [h, p] = tUb(""),
    f = A8I(),
    g = O8I(),
    _ = g.data?.channels,
    b = g.data?.hasMicrosoftTeamsAuth ?? f.integrationAuth.hasMicrosoftTeamsAuth,
    y = f.integrationAuth.isLoading === !0,
    S = g.isLoading || y,
    k = g.error !== null;
  let w;
  if (e[0] !== _ || e[1] !== c) {
    const pe = (_ ?? []).map(U8I);
    w = c ? R8I(pe) : pe, e[0] = _, e[1] = c, e[2] = w;
  } else w = e[2];
  const T = w;
  let I;
  if (e[3] !== n || e[4] !== c) {
    let pe;
    e[6] !== c ? (pe = me => jmt(me, c), e[6] = c, e[7] = pe) : pe = e[7], I = new Set(n.map(pe)), e[3] = n, e[4] = c, e[5] = I;
  } else I = e[5];
  const A = I;
  let P;
  if (e[8] !== T || e[9] !== A || e[10] !== c) {
    let pe;
    e[12] !== A || e[13] !== c ? (pe = me => A.has(jmt(me, c)), e[12] = A, e[13] = c, e[14] = pe) : pe = e[14], P = T.filter(pe), e[8] = T, e[9] = A, e[10] = c, e[11] = P;
  } else P = e[11];
  const M = P;
  let N;
  if (e[15] !== T || e[16] !== h || e[17] !== A || e[18] !== M || e[19] !== c) {
    e: {
      const pe = j8I(T);
      if (M.length === 0 || h.trim() !== "") {
        N = pe;
        break e;
      }
      let me;
      e[21] !== M ? (me = {
        id: B8I,
        title: "Selected",
        items: M
      }, e[21] = M, e[22] = me) : me = e[22];
      let fe;
      e[23] !== A || e[24] !== c ? (fe = be => ({
        ...be,
        items: be.items.filter(ge => !A.has(jmt(ge, c)))
      }), e[23] = A, e[24] = c, e[25] = fe) : fe = e[25], N = [me, ...pe.map(fe).filter(H8I)];
    }
    e[15] = T, e[16] = h, e[17] = A, e[18] = M, e[19] = c, e[20] = N;
  } else N = e[20];
  const O = N;
  let U;
  e[26] !== i || e[27] !== M[0] || e[28] !== M.length || e[29] !== c ? (U = M.length === 0 ? i ?? (c ? "Select Team" : "Select Channel") : M.length === 1 ? ziu(M[0], c) : `${M.length} ${c ? "teams" : "channels"}`, e[26] = i, e[27] = M[0], e[28] = M.length, e[29] = c, e[30] = U) : U = e[30];
  const j = U,
    $ = S ? "Loading Microsoft Teams channels..." : k ? "Unable to load Microsoft Teams channels" : null,
    H = h.trim() === "" ? c ? "No Microsoft Teams available" : "No Microsoft Teams channels available" : c ? "No Microsoft Teams match your search" : "No Microsoft Teams channels match your search";
  let W;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (W = pe => {
    d(pe), pe || p("");
  }, e[31] = W) : W = e[31];
  const z = W;
  let K;
  e[32] !== s || e[33] !== r || e[34] !== M || e[35] !== c ? (K = pe => {
    const me = new Set(M.map(be => jmt(be, c))),
      fe = new Set(pe.map(be => jmt(be, c)));
    for (const be of pe) me.has(jmt(be, c)) || r(be);
    for (const be of M) fe.has(jmt(be, c)) || s?.(be);
  }, e[32] = s, e[33] = r, e[34] = M, e[35] = c, e[36] = K) : K = e[36];
  const G = K;
  let Y;
  e[37] !== c ? (Y = pe => ziu(pe, c), e[37] = c, e[38] = Y) : Y = e[38];
  const Q = c ? "Microsoft Teams" : "Microsoft Teams Channels",
    X = S && M.length === 0 ? "Loading Teams channels..." : j,
    ee = M.length === 0,
    te = l && M.length === 0 ? "warning" : void 0;
  let ie;
  e[39] !== Q || e[40] !== X || e[41] !== ee || e[42] !== te ? (ie = Mfe(Ua.Trigger, {
    children: Mfe(D8I, {
      "aria-label": Q,
      label: X,
      truncateLabel: !0,
      placeholder: ee,
      tone: te
    })
  }), e[39] = Q, e[40] = X, e[41] = ee, e[42] = te, e[43] = ie) : ie = e[43];
  const re = c ? "Search Microsoft Teams" : "Search Microsoft Teams channels",
    se = c ? "Search Teams..." : "Search Teams channels...";
  let oe;
  e[44] !== re || e[45] !== se ? (oe = Mfe(Ua.Input, {
    "aria-label": re,
    placeholder: se
  }), e[44] = re, e[45] = se, e[46] = oe) : oe = e[46];
  let le;
  e[47] !== s || e[48] !== M || e[49] !== c ? (le = M.length > 0 ? Lon("div", {
    className: "glass-78zum5 glass-euugli glass-1a02dak glass-6s0dn4 glass-11twubx glass-1yxiud8 glass-cnij5n glass-yab65l",
    children: [M.slice(0, 3).map(pe => Lon("button", {
      className: "glass-78zum5 glass-5eaxwu glass-6s0dn4 glass-11twubx glass-1e1y6u3 glass-59yu97 glass-493x5y glass-17v7654 glass-b6dno7 glass-1lfpczk glass-19aaqeu glass-1wm8ruf glass-spwq11",
      onClick: me => {
        me.stopPropagation(), s?.(pe);
      },
      type: "button",
      children: [Mfe("span", {
        className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
        children: ziu(pe, c)
      }), Mfe($t, {
        name: "close",
        size: "sm"
      })]
    }, jmt(pe, c))), M.length > 3 ? Lon("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: ["+", M.length - 3, " more"]
    }) : null]
  }) : null, e[47] = s, e[48] = M, e[49] = c, e[50] = le) : le = e[50];
  let ce;
  e[51] !== $ ? (ce = Mfe(Ua.Status, {
    children: $
  }), e[51] = $, e[52] = ce) : ce = e[52];
  let ae;
  e[53] !== H || e[54] !== b || e[55] !== O || e[56] !== f.integrationAuth || e[57] !== $ || e[58] !== c ? (ae = $ === null && b ? Lon(F8I, {
    children: [Mfe(Ua.List, {
      children: O.map(pe => Mfe(Ua.Section, {
        group: pe,
        title: pe.title,
        children: me => Mfe(Ua.Item, {
          description: c ? void 0 : me.teamDisplayName,
          leading: Mfe(Ua.ItemIndicator, {
            variant: "checkbox"
          }),
          value: me,
          children: Mfe("span", {
            className: "glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
            children: c ? me.teamDisplayName : me.displayName
          })
        }, jmt(me, c))
      }, pe.id))
    }), Mfe(Ua.EmptyState, {
      children: H
    })]
  }) : $ === null ? Mfe(Ua.EmptyState, {
    children: Lon("div", {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-2b8uid",
      children: [Mfe("span", {
        children: "Microsoft Teams is not connected"
      }), Mfe(Fn, {
        onClick: () => {
          f.integrationAuth.onConnect("microsoftTeams");
        },
        size: "sm",
        variant: "secondary",
        children: "Connect Microsoft Teams"
      })]
    })
  }) : null, e[53] = H, e[54] = b, e[55] = O, e[56] = f.integrationAuth, e[57] = $, e[58] = c, e[59] = ae) : ae = e[59];
  let de;
  e[60] !== oe || e[61] !== le || e[62] !== ce || e[63] !== ae ? (de = Lon(Ua.Content, {
    "aria-label": "Microsoft Teams channel picker",
    maxHeight: 360,
    minWidth: 320,
    children: [oe, le, ce, ae]
  }), e[60] = oe, e[61] = le, e[62] = ce, e[63] = ae, e[64] = de) : de = e[64];
  let ue;
  return e[65] !== G || e[66] !== u || e[67] !== O || e[68] !== h || e[69] !== M || e[70] !== Y || e[71] !== ie || e[72] !== de ? (ue = Lon(Ua.Root, {
    filter: $8I,
    groups: O,
    itemToStringLabel: Y,
    inputValue: h,
    mode: "multiple",
    onInputValueChange: p,
    onOpenChange: z,
    onValueChange: G,
    open: u,
    value: M,
    children: [ie, de]
  }), e[65] = G, e[66] = u, e[67] = O, e[68] = h, e[69] = M, e[70] = Y, e[71] = ie, e[72] = de, e[73] = ue) : ue = e[73], ue;
}
function H8I(t) {
  return t.items.length > 0;
}
M_(), kc();
var W8I = "private-worker-",
  G8I = "https://github.com/apps/cursor/installations/new",
  q8I = a9I;
function z8I(t) {
  const e = LJs(16),
    {
      doneDisabled: n,
      onDone: i
    } = t,
    r = p9I(),
    s = Qe(r0),
    o = i !== void 0 && n !== !0,
    {
      SaveShortcut: a
    } = TXe();
  let l;
  e[0] !== n || e[1] !== i ? (l = () => {
    i === void 0 || n === !0 || i();
  }, e[0] = n, e[1] = i, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== r || e[4] !== s ? (u = g => SH(MJs, {
    ...g,
    navigate: r,
    prettyDialogService: s
  }), e[3] = r, e[4] = s, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] !== r || e[7] !== s ? (h = g => {
    g.preventDefault(), (async () => (await $8e(s)) && r("list"))();
  }, e[6] = r, e[7] = s, e[8] = h) : h = e[8];
  const p = h;
  let f;
  return e[9] !== a || e[10] !== d || e[11] !== p || e[12] !== c || e[13] !== t || e[14] !== o ? (f = SH(B8b, null, SH(a, {
    enabled: o,
    onSave: c
  }), SH(NJs, {
    ...t,
    BreadcrumbLinkComponent: t.BreadcrumbLinkComponent ?? d,
    onBreadcrumbRootClick: t.onBreadcrumbRootClick ?? p
  })), e[9] = a, e[10] = d, e[11] = p, e[12] = c, e[13] = t, e[14] = o, e[15] = f) : f = e[15], f;
}
function V8I(t) {
  const e = LJs(11),
    {
      workspace: n,
      maxMultiRepoSelectionCount: i,
      workflowEnvironmentRefs: r,
      onWorkflowEnvironmentRefSelect: s,
      ...o
    } = t,
    a = r !== void 0;
  let l;
  e[0] !== a ? (l = {
    enabled: a,
    includeHiddenNoRepoAutomationEnvironment: !0
  }, e[0] = a, e[1] = l) : l = e[1];
  const {
    environments: c
  } = Hiu(n, l);
  let u;
  e: {
    if (r === void 0) {
      u = void 0;
      break e;
    }
    let g;
    if (e[2] !== c || e[3] !== r) {
      let _;
      e[5] !== c ? (_ = b => {
        const y = c.find(S => b.publicId !== "" && S.publicId === b.publicId || S.id.toString() === b.id);
        return y === void 0 ? [] : [bZi(y)];
      }, e[5] = c, e[6] = _) : _ = e[6], g = r.flatMap(_), e[2] = c, e[3] = r, e[4] = g;
    } else g = e[4];
    u = g;
  }
  const d = u;
  let h;
  e[7] !== s ? (h = g => {
    s?.({
      id: g.id,
      publicId: g.publicId
    });
  }, e[7] = s, e[8] = h) : h = e[8];
  const p = h;
  let f;
  return e[9] !== i ? (f = (g, _) => _9I(g, _, i), e[9] = i, e[10] = f) : f = e[10], SH(s9I, {
    ...o,
    workflowEnvironments: d,
    onWorkflowEnvironmentSelect: s !== void 0 ? p : void 0,
    getMultiRepoSelectionDisabledReason: f,
    PrivateWorkerProviderDropdownComponent: o9I
  });
}
function K8I(t) {
  const {
      workspace: e,
      ...n
    } = t,
    i = Q8b(e);
  return SH(l9I, {
    ...n,
    commands: i
  });
}
function Y8I(t, e) {
  const n = t.action;
  if (n.kind !== "mcp") return !1;
  const i = n.server;
  return i === void 0 ? !1 : i.id !== void 0 ? i.id === String(e.id) : i.name.toLowerCase() === e.name.toLowerCase();
}
function X8I(t) {
  const e = LJs(17),
    {
      workspace: n,
      ...i
    } = t,
    {
      data: r,
      isLoading: s
    } = FJs(n),
    {
      data: o
    } = n8I(n);
  let a;
  e[0] !== o ? (a = o ?? [], e[0] = o, e[1] = a) : a = e[1];
  let l;
  e[2] !== a ? (l = g9I(a), e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    enabled: !0,
    includePrivate: !0
  }, e[4] = u) : u = e[4];
  const {
      conversations: d
    } = R7b(n, u),
    h = Q8I;
  let p;
  e[5] !== n ? (p = Y => SH(K9I, {
    ...Y,
    workspace: n
  }), e[5] = n, e[6] = p) : p = e[6];
  const f = p;
  let g;
  e[7] !== n ? (g = Y => SH(W9I, {
    ...Y,
    workspace: n
  }), e[7] = n, e[8] = g) : g = e[8];
  const _ = g,
    {
      openCustomize: b
    } = TXe();
  let y;
  e[9] !== b ? (y = () => {
    const Y = qds("mcp", {
      mcpTarget: {
        kind: "cloud"
      }
    });
    Y !== void 0 && b(Y);
  }, e[9] = b, e[10] = y) : y = e[10];
  const S = y,
    k = O8b(),
    w = k.user.authId,
    T = k.team.teamId,
    I = o0(),
    [A, P] = y9I();
  let M;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (M = Y => {
    P({
      returnFocusRef: Y?.returnFocusRef
    });
  }, e[11] = M) : M = e[11];
  const N = M,
    {
      onAddMcpAction: O,
      workflowActions: U,
      isTeamScoped: j
    } = i,
    $ = Y => {
      (async () => {
        await I.invalidateQueries({
          queryKey: [...rd.all, "availableMcpServers"]
        });
        const Q = I.getQueryData(rd.availableMcpServers(w, T));
        if (Q === void 0) return;
        const X = Y.toLowerCase(),
          ee = Q.filter(re => re.name.toLowerCase() === X),
          te = ee.find(re => re.isTeamServer === j) ?? ee[0];
        if (te === void 0) return;
        U.some(re => Y8I(re, te)) || O({
          id: te.id,
          name: te.name,
          type: te.type,
          url: te.url,
          isTeamServer: te.isTeamServer,
          pluginId: te.pluginId
        });
      })();
    };
  let H;
  e[12] !== I ? (H = () => {
    P(void 0), I.invalidateQueries({
      queryKey: [...rd.all, "availableMcpServers"]
    });
  }, e[12] = I, e[13] = H) : H = e[13];
  const W = H;
  let z;
  e[14] !== n ? (z = Y => SH(K8I, {
    ...Y,
    workspace: n
  }), e[14] = n, e[15] = z) : z = e[15];
  const K = z;
  let G;
  return e[16] === Symbol.for("react.memo_cache_sentinel") ? (G = () => N(), e[16] = G) : G = e[16], SH(B8b, null, SH(q8I, {
    ...i,
    availableMcpServers: r ?? [],
    mcpServersLoading: s,
    mcpPluginByServerName: c,
    slackConversations: d,
    onOpenMarketplace: N,
    onOpenServerModal: G,
    onEditMcpServer: S,
    SlackConversationPicker: h,
    MicrosoftTeamsChannelPicker: nUb,
    McpStatusBadgeComponent: f,
    McpActionFormComponent: _,
    MemoriesSectionComponent: K
  }), A ? SH(OBI, {
    workspace: n,
    returnFocusRef: A.returnFocusRef,
    onServerAdded: $,
    onClosed: W
  }) : null);
}
function Q8I(t) {
  return SH(F8b, t);
}
function Z8I(t) {
  const e = LJs(1),
    {
      workspace: n,
      ...i
    } = t,
    {
      standardModels: r,
      allAvailableAndMigratedModels: s,
      parameterizedModels: o
    } = r7I(n);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    isRestrictedModelPicker: !1
  }, e[0] = a) : a = e[0];
  const {
      presentation: l
    } = q5i(a),
    c = Q8b(n),
    u = x7I(),
    d = ji(n, Om);
  return SH(c9I, {
    ...i,
    standardModels: r,
    allAvailableAndMigratedModels: s,
    parameterizedModels: o,
    modelPickerPresentation: l,
    commands: c,
    showDeveloperRequestId: u,
    modelPickerDisplayConfiguration: d.getModelPickerDisplayConfiguration()
  });
}
function J8I(t, e) {
  const n = ji(t, Wf),
    i = ji(t, oc),
    r = ji(t, Zr),
    s = Qe(r0),
    o = Qe(Fv),
    {
      useInlinePrivateWorker: a
    } = TXe(),
    l = Don(() => ({
      ...h9I,
      persistPrefillWorkflowData: g => KBb(g),
      resolvePrefillMcpActions: v9I,
      buildDeploySpecYaml: g => r9I({
        ...g,
        workflowData: TJs(g.workflowData)
      }),
      serializeWorkflowToLegacyJson: TJs,
      writeClipboardText: g => n.writeText(g),
      confirmDeleteAutomation: g => q8b(s, g),
      getAutomationShareUrl: g => new URL(`${_ti}/${encodeURIComponent(g)}`, o.getWebsiteUrl()).toString(),
      getWebhookEndpoint: g => `https://api2.cursor.sh/automations/webhook/${g}`
    }), [n, o, s]),
    c = U8b(() => {
      i.open(st.parse(G8I), {
        openExternal: !0
      });
    }, [i]),
    u = Ebc(),
    d = h8I(t),
    h = Don(() => ({
      mutateAsync: async g => bZi(await d.mutateAsync({
        ownerId: g.ownerId,
        repoConfig: k9I(g.repoConfig),
        writeSource: w9I(g.writeSource),
        reusePolicy: C9I(g.reusePolicy)
      }))
    }), [d]),
    p = Ah_(t),
    f = Don(() => ({
      mutateAsync: async g => bZi(await p.mutateAsync(g))
    }), [p]);
  return Don(() => ({
    ActionsSection: g => SH(X8I, {
      ...g,
      workspace: t
    }),
    ChangeOwnerModal: g => SH(cBI, {
      ...g,
      workspace: t
    }),
    DetailHeader: z8I,
    EnvironmentSection: g => SH(V8I, {
      ...g,
      workspace: t,
      maxMultiRepoSelectionCount: u
    }),
    PlatformTestModal: g => SH(ZBI, {
      ...g,
      workspace: t,
      maxMultiRepoSelectionCount: u
    }),
    PromptsSection: g => SH(Z8I, {
      ...g,
      workspace: t
    }),
    RepositoryPickerComponent: g => SH(f9I, {
      ...g,
      onAddRepositoriesClick: c,
      maxMultiRepoSelectionCount: u
    }),
    BranchPickerComponent: g => SH(m9I, {
      ...g,
      allowFreeTextBranch: !0
    }),
    GitPrOrgPickerComponent: g => SH(k8I, {
      ...g,
      workspace: t
    }),
    SlackConversationPickerComponent: F8b,
    MicrosoftTeamsChannelPickerComponent: nUb,
    PRIVATE_WORKER_REPO_ID_PREFIX: W8I,
    resolveOrCreateMultiRepoEnvironment: () => h,
    ensureNoRepoAutomationEnvironment: () => f,
    eventDataBool: g => g,
    eventDataInt: g => g,
    eventDataString: g => g,
    navigateToCreatedAutomation: g => {
      e({
        kind: "edit",
        automationId: g
      });
    },
    getRepositorySelectionKey: b9I,
    shouldHideBranchForPrivateWorker: ({
      useCursordCluster: g
    }) => g,
    platform: l,
    trackEvent: (g, _) => eBI(r, g, _),
    useAllInstallations: () => {
      const {
        installations: g,
        githubUsernames: _,
        repoUrlToScmProvider: b
      } = _7I(t);
      return {
        installations: Don(() => g?.map(S => ({
          repos: S.repos.map(k => ciu(k, b.get(k.htmlUrl)))
        })), [g, b]),
        githubUsernames: _,
        repoUrlToScmProvider: b
      };
    },
    useAvailableMcpServers: () => {
      const {
        data: g
      } = FJs(t);
      return {
        data: g
      };
    },
    useAutomationDashboard: () => {
      const g = O8b(),
        _ = g.team.teamId ?? null,
        b = g.toast,
        y = o7I(t),
        {
          data: S,
          isLoading: k
        } = yZi({
          teamId: _,
          enabled: _ !== null
        }),
        w = U8b(async (I, A) => {
          try {
            return {
              apiKey: (await y.mutateAsync({
                automationId: I,
                ...(A !== void 0 ? {
                  name: A
                } : {})
              })).apiKey
            };
          } catch {
            return b.error("Failed to create webhook API key."), null;
          }
        }, [y, b]),
        T = Don(() => S === null ? null : {
          backgroundAgentSettings: {
            allowPrivateWorkers: S.allowPrivateWorkers,
            requirePrivateWorkers: S.requirePrivateWorkers
          }
        }, [S]);
      return {
        createAutomationWebhookApiKey: w,
        isCreatingApiKey: y.isPending,
        isCreatingUserApiKey: y.isPending,
        adminSettings: T,
        isLoading: k
      };
    },
    edgeErrorDetail: S9I,
    useAgentFormState: u9I,
    useLoadEditingAgent: d9I,
    useEditingAgentSlackConversations: (g, _, b) => h7I(t, g, _, b),
    useGithubUsers: (g, _, b) => w7I(t, g, _, b),
    useHashWorkerDeeplink: () => ({
      hashWorkerId: void 0,
      hashWorkerSelectionError: void 0,
      setHashWorkerSelectionError: () => {},
      clearHashWorkerSelectionError: () => {},
      consumeHashWorkerId: () => {}
    }),
    useInlinePrivateWorker: a,
    useLinearTeams: () => Q7I(t),
    useEnvironmentOptions: ({
      enabled: g,
      includeHiddenNoRepoAutomationEnvironment: _,
      selectedEnvironmentPublicId: b
    }) => {
      const {
        environments: y
      } = Hiu(t, {
        enabled: g || b !== void 0 && b !== "",
        includeHiddenNoRepoAutomationEnvironment: _
      });
      return {
        environments: Don(() => y.map(bZi), [y])
      };
    },
    useMcpServerNamesNeedingAuth: (g, _, b, y) => s8I(t, g, _, b, y),
    usePagerDutyServices: g => u8I(t, g),
    useResolveHashWorkerDeeplink: () => {},
    useSentryProjects: g => f8I(t, g),
    useSlackConversationRows: g => R7b(t, {
      enabled: g,
      includePrivate: !0
    }),
    useTeamBackgroundAgentSettings: ({
      teamId: g,
      enabled: _
    }) => {
      const {
        data: b,
        isLoading: y
      } = yZi({
        teamId: g,
        enabled: _
      });
      return {
        data: b,
        isLoading: y
      };
    },
    useUnsavedChangesWarning: iiu,
    useAgentToolValidation: () => z7I(t)
  }), [r, f, c, u, e, l, h, a, t]);
}
E(), xh(), AP(), fk(), iDt();
import { c as eUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Viu(t) {
  const e = eUI(8),
    n = g9(t),
    i = o0(),
    {
      creationSource: r
    } = TXe();
  let s;
  e[0] !== r || e[1] !== n ? (s = async l => {
    const u = await (await n()).createAutomation(new uxi({
      name: l.name,
      description: l.description,
      templateId: l.templateId,
      workflow: l.workflow,
      scope: l.scope,
      managedType: l.managedType,
      enabled: l.enabled,
      ...(l.teamId !== void 0 ? {
        teamId: l.teamId
      } : {}),
      creationSource: l.creationSource ?? r
    }));
    if (u.workflow === void 0) throw new Error("Failed to create automation");
    return u.workflow;
  }, e[0] = r, e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = l => {
    const c = l.workflow?.automationId;
    c !== void 0 && c !== "" && i.setQueryData(rd.detail(c), {
      kind: "full",
      workflow: l
    }), i.setQueriesData({
      queryKey: rd.lists()
    }, u => u !== void 0 ? [...u, l] : u), i.invalidateQueries({
      queryKey: rd.lists()
    });
  }, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, e[5] = s, e[6] = o, e[7] = a) : a = e[7], _T(a);
}
E(), xh(), AP(), fk();
import { c as tUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iUb(t, e) {
  t.setQueriesData({
    queryKey: rd.lists()
  }, n => n?.filter(i => i.workflow?.automationId !== e));
}
function Kiu(t) {
  const e = tUI(11),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async c => {
    await (await n()).deleteAutomation(new Das({
      automationId: c
    }));
  }, e[0] = n, e[1] = r) : r = e[1];
  let s, o, a;
  e[2] !== i ? (s = async c => {
    await i.cancelQueries({
      queryKey: rd.lists()
    });
    const u = i.getQueriesData({
      queryKey: rd.lists()
    });
    return iUb(i, c), {
      previousWorkflowEntries: u
    };
  }, o = (c, u, d) => {
    if (d?.previousWorkflowEntries !== void 0) for (const [h, p] of d.previousWorkflowEntries) i.setQueryData(h, p);
  }, a = (c, u) => {
    iUb(i, u), i.invalidateQueries({
      queryKey: rd.lists()
    }), i.invalidateQueries({
      queryKey: rd.detail(u)
    });
  }, e[2] = i, e[3] = s, e[4] = o, e[5] = a) : (s = e[3], o = e[4], a = e[5]);
  let l;
  return e[6] !== r || e[7] !== s || e[8] !== o || e[9] !== a ? (l = {
    mutationFn: r,
    onMutate: s,
    onError: o,
    onSuccess: a
  }, e[6] = r, e[7] = s, e[8] = o, e[9] = a, e[10] = l) : l = e[10], _T(l);
}
E(), xh(), AP();
import { c as nUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iUI(t) {
  const e = nUI(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n()).updateAutomationAuthoringMode(new ycl({
      automationId: a.automationId,
      managedBy: a.managedBy,
      ...(a.deployKey !== void 0 ? {
        deployKey: a.deployKey
      } : {})
    }));
    if (c.workflow === void 0) throw new Error("Failed to update automation managed-by");
    return c.workflow;
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = BJs(i), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP();
import { c as rUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sUI(t) {
  const e = rUI(7),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== n ? (r = async a => {
    const c = await (await n()).updateAutomation(new VAn({
      automationId: a.automationId,
      name: a.name,
      description: a.description,
      scope: a.scope
    }));
    if (c.workflow === void 0) throw new Error("Failed to update automation metadata");
    return c.workflow;
  }, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = BJs(i), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    mutationFn: r,
    ...s
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], _T(o);
}
E(), xh(), AP(), fk();
import { c as oUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rUb(t) {
  const e = oUI(12),
    n = g9(t),
    i = o0();
  let r;
  e[0] !== i ? (r = BJs(i), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n ? (o = async c => {
    const d = await (await n()).updateAutomation(new VAn({
      automationId: c.automationId,
      name: c.name,
      description: c.description,
      workflow: c.workflow,
      enabled: c.enabled,
      scope: c.scope,
      managedType: c.managedType
    }));
    if (d.workflow === void 0) throw new Error("Failed to update automation");
    return d.workflow;
  }, e[2] = n, e[3] = o) : o = e[3];
  let a;
  e[4] !== s || e[5] !== i ? (a = async c => {
    const u = await s.onMutate(c);
    if (c.enabled !== void 0) {
      i.setQueriesData({
        queryKey: rd.lists()
      }, h => h?.map(p => p.workflow?.automationId === c.automationId ? new y4e({
        ...p,
        workflow: {
          ...p.workflow,
          enabled: c.enabled
        }
      }) : p));
      const d = u.previousDetail;
      d !== void 0 && (d.kind === "full" ? i.setQueryData(rd.detail(c.automationId), {
        kind: "full",
        workflow: new y4e({
          ...d.workflow,
          workflow: {
            ...d.workflow.workflow,
            enabled: c.enabled
          }
        })
      }) : i.setQueryData(rd.detail(c.automationId), {
        kind: "restricted",
        summary: {
          ...d.summary,
          enabled: c.enabled
        }
      }));
    }
    return u;
  }, e[4] = s, e[5] = i, e[6] = a) : a = e[6];
  let l;
  return e[7] !== s.onError || e[8] !== s.onSuccess || e[9] !== o || e[10] !== a ? (l = {
    mutationFn: o,
    onMutate: a,
    onError: s.onError,
    onSuccess: s.onSuccess
  }, e[7] = s.onError, e[8] = s.onSuccess, e[9] = o, e[10] = a, e[11] = l) : l = e[11], _T(l);
}
import { jsx as sUb } from "./react-runtime/react/esm-jsx-runtime-production.js";