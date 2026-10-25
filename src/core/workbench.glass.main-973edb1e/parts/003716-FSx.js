function FSx(t) {
  const e = Iau(96),
    {
      children: n,
      pendingTarget: i,
      onSetPendingTarget: r,
      hasSidebarContent: s,
      targetScope: o,
      placement: a,
      onOpenChange: l
    } = t,
    c = o === void 0 ? "all" : o,
    u = a === void 0 ? "bottom-start" : a,
    [d, h] = xau(!1),
    p = Vnu(),
    {
      openModal: f
    } = wee(),
    g = Qe(S7),
    _ = Qe(a_),
    b = Qe(qin),
    y = Qe(qh),
    S = Qe(SU),
    k = Qe(Zr),
    w = Qe(tg),
    T = Qe(LP),
    I = Qe($1);
  let A;
  e[0] !== y ? (A = rt => {
    y.error("cloud_environment_template", "SidebarLoadProjectPicker: Failed to refresh GitHub repo projects", rt instanceof Error ? rt : void 0);
  }, e[0] = y, e[1] = A) : A = e[1];
  const P = A,
    M = d && c !== "workspace";
  let N;
  e[2] !== I || e[3] !== P || e[4] !== M ? (N = {
    cloudEnvService: I,
    includeGitRepoProjects: M,
    onGitRepoProjectsRefreshError: P
  }, e[2] = I, e[3] = P, e[4] = M, e[5] = N) : N = e[5];
  const {
      cloudProjects: O
    } = e1e(N),
    U = _l("cloud_agent_origin_repos"),
    j = k8w(),
    $ = d && c !== "workspace";
  let H;
  e[6] !== $ ? (H = {
    enabled: $
  }, e[6] = $, e[7] = H) : H = e[7];
  const W = jtn(H);
  let z;
  e[8] !== O || e[9] !== W.data || e[10] !== U || e[11] !== j ? (z = qec({
    cloudProjects: O,
    originProjects: W.data,
    originReposEnabled: U,
    preferredRepoSource: j
  }), e[8] = O, e[9] = W.data, e[10] = U, e[11] = j, e[12] = z) : z = e[12];
  const K = z,
    G = zAt(),
    Y = Dbc(),
    Q = Bc_();
  let X;
  e[13] !== Y || e[14] !== Q ? (X = [...Q, ...Y], e[13] = Y, e[14] = Q, e[15] = X) : X = e[15];
  const ee = X,
    te = zu(T.sidebarProjects);
  let ie;
  e[16] !== te || e[17] !== w ? (ie = DSx(te, w), e[16] = te, e[17] = w, e[18] = ie) : ie = e[18];
  const {
      addedWorkspaceIds: re,
      addedRepoKeys: se
    } = ie,
    [oe, le] = xau(i),
    [ce, ae] = xau(i);
  ce !== i && (ae(i), le(i));
  let de;
  e[19] !== oe ? (de = Vie(oe) ? void 0 : oe, e[19] = oe, e[20] = de) : de = e[20];
  const ue = de;
  let pe;
  e[21] !== T ? (pe = rt => {
    T.addProject(rt);
  }, e[21] = T, e[22] = pe) : pe = e[22];
  const me = pe;
  let fe;
  e[23] !== l ? (fe = rt => {
    h(rt), l?.(rt);
  }, e[23] = l, e[24] = fe) : fe = e[24];
  const be = fe;
  let ge;
  e[25] !== me || e[26] !== k || e[27] !== be || e[28] !== r || e[29] !== c ? (ge = rt => {
    if (!(c === "workspace" && (!ru(rt) || Vie(rt)))) {
      if (be(!1), le(rt), ru(rt)) {
        Tye(k, rt.id, "glass_sidebar");
        const Ke = hC(rt.id, {
          lastUsedAt: Date.now(),
          repoUrls: rt.repoUrls
        });
        me(Ke), r(rt);
        return;
      }
      me(l6n(Fj0(rt), zCs(tce(rt)))), r(rt);
    }
  }, e[25] = me, e[26] = k, e[27] = be, e[28] = r, e[29] = c, e[30] = ge) : ge = e[30];
  const _e = ge;
  let Ee;
  e[31] !== K || e[32] !== O || e[33] !== _e || e[34] !== d || e[35] !== ue ? (Ee = {
    menuOpen: d,
    onSelectTarget: _e,
    selectedTarget: ue,
    cloudProjects: O,
    associationCloudProjects: K
  }, e[31] = K, e[32] = O, e[33] = _e, e[34] = d, e[35] = ue, e[36] = Ee) : Ee = e[36];
  const {
    recentSortTarget: ye,
    handleSelectTargetWithRecents: Te
  } = Fbc(Ee);
  let Ce;
  e[37] !== me || e[38] !== k || e[39] !== g || e[40] !== _ || e[41] !== be || e[42] !== r || e[43] !== y || e[44] !== S ? (Ce = () => {
    (async () => {
      const rt = await mKe(g, S, {
        allowWorkspaceFiles: !0,
        fileService: _
      });
      if (!rt) return;
      Tye(k, rt, "glass_sidebar");
      const Ke = hC(rt, {
        lastUsedAt: Date.now()
      });
      me(Ke), r(mN(Ke)), be(!1);
    })().catch(rt => {
      y.error("cloud_environment_template", NSx, void 0, Aau(rt));
    });
  }, e[37] = me, e[38] = k, e[39] = g, e[40] = _, e[41] = be, e[42] = r, e[43] = y, e[44] = S, e[45] = Ce) : Ce = e[45];
  const De = Ce;
  let Re;
  e[46] !== me || e[47] !== k || e[48] !== g || e[49] !== _ || e[50] !== be || e[51] !== r || e[52] !== y || e[53] !== S ? (Re = () => {
    (async () => {
      const rt = await mKe(g, S, {
        allowWorkspaceFiles: !0,
        fileService: _,
        title: "Add Workspace",
        workspaceFilePicker: !0
      });
      if (!rt) return;
      Tye(k, rt, "glass_sidebar");
      const Ke = hC(rt, {
        lastUsedAt: Date.now()
      });
      me(Ke), r(mN(Ke)), be(!1);
    })().catch(rt => {
      y.error("cloud_environment_template", LSx, void 0, Aau(rt));
    });
  }, e[46] = me, e[47] = k, e[48] = g, e[49] = _, e[50] = be, e[51] = r, e[52] = y, e[53] = S, e[54] = Re) : Re = e[54];
  const Me = Re;
  let Fe;
  e[55] !== me || e[56] !== k || e[57] !== b || e[58] !== be || e[59] !== r || e[60] !== y ? (Fe = rt => {
    (async () => {
      const Ke = await b.cloneRepository(rt);
      if (!Ke) return;
      Tye(k, Ke, "glass_sidebar_clone_repo");
      const nt = hC(Ke, {
        lastUsedAt: Date.now()
      });
      me(nt), r(mN(nt)), be(!1);
    })().catch(Ke => {
      y.error("cloud_environment_template", OSx, void 0, Aau(Ke));
    });
  }, e[55] = me, e[56] = k, e[57] = b, e[58] = be, e[59] = r, e[60] = y, e[61] = Fe) : Fe = e[61];
  const we = Fe;
  let $e;
  e[62] !== me || e[63] !== k || e[64] !== be || e[65] !== r || e[66] !== f ? ($e = rt => {
    f("configure-ssh-workspace", {
      initialRemoteAuthority: rt,
      onWorkspaceSelected: Ke => {
        Tye(k, Ke.workspaceIdentifier, "glass_sidebar_ssh"), me(Ke), be(!1), r(mN(Ke));
      }
    });
  }, e[62] = me, e[63] = k, e[64] = be, e[65] = r, e[66] = f, e[67] = $e) : $e = e[67];
  const Le = $e;
  let qe;
  e[68] !== me || e[69] !== k || e[70] !== be || e[71] !== r || e[72] !== f ? (qe = () => {
    f("configure-wsl-workspace", {
      onWorkspaceSelected: rt => {
        Tye(k, rt.workspaceIdentifier, "glass_sidebar_wsl"), me(rt), be(!1), r(mN(rt));
      }
    });
  }, e[68] = me, e[69] = k, e[70] = be, e[71] = r, e[72] = f, e[73] = qe) : qe = e[73];
  const Ue = qe;
  let Pe;
  e[74] !== n || e[75] !== s ? (Pe = n ?? ZHn(BSx, {
    hasSidebarContent: s
  }), e[74] = n, e[75] = s, e[76] = Pe) : Pe = e[76];
  const Oe = Pe,
    Je = p ? Ue : void 0;
  let it;
  return e[77] !== se || e[78] !== re || e[79] !== O || e[80] !== we || e[81] !== Le || e[82] !== be || e[83] !== De || e[84] !== Me || e[85] !== Te || e[86] !== d || e[87] !== ue || e[88] !== u || e[89] !== G || e[90] !== ye || e[91] !== ee || e[92] !== Je || e[93] !== c || e[94] !== Oe ? (it = ZHn(Mbc, {
    capabilities: qc_,
    addedRepoKeys: se,
    addedWorkspaceIds: re,
    cloudProjects: O,
    onCloneRepo: we,
    onConnectSsh: Le,
    onConnectWsl: Je,
    onOpenChange: be,
    onOpenFolder: De,
    onOpenWorkspace: Me,
    onSelectTarget: Te,
    open: d,
    placement: u,
    recentProjects: G,
    recentSortTarget: ye,
    selectedTarget: ue,
    suggestedProjects: ee,
    targetScope: c,
    trigger: Oe
  }), e[77] = se, e[78] = re, e[79] = O, e[80] = we, e[81] = Le, e[82] = be, e[83] = De, e[84] = Me, e[85] = Te, e[86] = d, e[87] = ue, e[88] = u, e[89] = G, e[90] = ye, e[91] = ee, e[92] = Je, e[93] = c, e[94] = Oe, e[95] = it) : it = e[95], it;
}
function BSx(t) {
  const e = Iau(7);
  let n, i;
  e[0] !== t ? ({
    hasSidebarContent: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const s = o1e() === "search" ? "Open Workspace" : void 0,
    o = n ? "muted" : void 0;
  let a;
  return e[3] !== s || e[4] !== o || e[5] !== i ? (a = ZHn(cwe, {
    "aria-label": s,
    ...i,
    compact: !0,
    icon: "folder-plus",
    itemId: "glass-sidebar-action-load-project",
    tone: o,
    children: "Open Workspace"
  }), e[3] = s, e[4] = o, e[5] = i, e[6] = a) : a = e[6], a;
}
function USx(t) {
  const e = Iau(9);
  let n, i, r;
  e[0] !== t ? ({
    tone: n,
    size: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = n === void 0 ? "tertiary" : n,
    o = i === void 0 ? "md" : i;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = ZHn(to, {
    title: "Open Workspace"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== o || e[6] !== s || e[7] !== r ? (l = ZHn(Cs, {
    content: a,
    placement: "top",
    sameAxisOnly: !0,
    children: ZHn(co, {
      ...r,
      "aria-label": "Open Workspace",
      tone: s,
      icon: "folder-plus",
      size: o,
      variant: "ghost"
    })
  }), e[5] = o, e[6] = s, e[7] = r, e[8] = l) : l = e[8], l;
}
CEe();
import { jsx as fan, jsxs as jSx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Rau = "tertiary",
  $Sx = {
    archiveTriggerIcon: {
      "--icon-size": "glass-30bir5",
      $$css: !0
    }
  };
function HSx(t) {
  const e = _Sx(38),
    {
      isSettingsSidebar: n,
      hasNoContent: i,
      workspace: r,
      sections: s,
      settings: o,
      onSettingsChange: a,
      onGroupOrderModeChange: l,
      onMarkAllAgentsRead: c,
      pendingTarget: u,
      onSetPendingTarget: d
    } = t,
    [h, p] = DYb(!1),
    [f, g] = DYb(null),
    _ = _l("glass_sidebar_archive_toggle");
  n && h && p(!1);
  let b;
  e[0] !== n || e[1] !== f ? (b = Y => {
    n || Y && f === null || p(Y);
  }, e[0] = n, e[1] = f, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== y ? (S = () => y(!0), e[3] = y, e[4] = S) : S = e[4], du("openSidebarFilterMenuRequested", S);
  let k;
  e[5] !== o.filter.show ? (k = S4n(o.filter.show), e[5] = o.filter.show, e[6] = k) : k = e[6];
  const w = k === "archived";
  let T;
  e[7] !== a ? (T = () => {
    a(WSx);
  }, e[7] = a, e[8] = T) : T = e[8];
  const I = T;
  if (!!n) {
    let Y;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
      collectionActions: null,
      customizeMenu: null
    }, e[9] = Y) : Y = e[9], Y;
  }
  const P = o.subtitle.timestamp;
  let M;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-5cdhqx glass-2lah0s"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-yk9oa5"
    }
  }, e[10] = M) : M = e[10];
  const N = M[!!P << 0],
    O = P || void 0;
  let U;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (U = fan("span", {
    className: "glass-jp7ctv",
    ref: g
  }), e[11] = U) : U = e[11];
  let j;
  e[12] !== _ || e[13] !== I || e[14] !== w ? (j = _ ? fan(Cs, {
    content: fan(to, {
      title: "Archived"
    }),
    placement: "top",
    sameAxisOnly: !0,
    children: fan(co, {
      "aria-label": w ? "Hide archived agents" : "Show archived agents",
      tone: w ? "accent" : Rau,
      icon: "archive",
      iconStyle: $Sx.archiveTriggerIcon,
      onClick: I,
      size: "md",
      iconSize: "base"
    })
  }) : null, e[12] = _, e[13] = I, e[14] = w, e[15] = j) : j = e[15];
  let $;
  e[16] !== i || e[17] !== d || e[18] !== u ? ($ = d ? fan(FSx, {
    hasSidebarContent: !i,
    onSetPendingTarget: d,
    pendingTarget: u,
    placement: "bottom-end",
    children: fan(USx, {
      tone: Rau,
      iconSize: "base",
      size: "md"
    })
  }) : null, e[16] = i, e[17] = d, e[18] = u, e[19] = $) : $ = e[19];
  let H;
  e[20] !== $ || e[21] !== N || e[22] !== O || e[23] !== j ? (H = jSx("div", {
    ...N,
    "data-timestamps-visible": O,
    children: [U, j, $]
  }), e[20] = $, e[21] = N, e[22] = O, e[23] = j, e[24] = H) : H = e[24];
  const W = H;
  let z;
  e[25] !== y || e[26] !== h || e[27] !== l || e[28] !== c || e[29] !== a || e[30] !== s || e[31] !== o || e[32] !== f || e[33] !== r ? (z = fan(xSx, {
    onMarkAllAgentsRead: c,
    onOpenChange: y,
    onSettingsChange: a,
    onGroupOrderModeChange: l,
    open: h,
    sections: s,
    settings: o,
    triggerColor: Rau,
    triggerPortalTarget: f,
    workspace: r
  }), e[25] = y, e[26] = h, e[27] = l, e[28] = c, e[29] = a, e[30] = s, e[31] = o, e[32] = f, e[33] = r, e[34] = z) : z = e[34];
  const K = z;
  let G;
  return e[35] !== W || e[36] !== K ? (G = {
    collectionActions: W,
    customizeMenu: K
  }, e[35] = W, e[36] = K, e[37] = G) : G = e[37], G;
}
function WSx(t) {
  return fl_(t);
}
E();
import { c as GSx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as FYb } from "./react-runtime/react/esm-index-production.js";
E();
import { useState as qSx } from "./react-runtime/react/esm-index-production.js";
function zSx(t, e) {
  if (t === e) return !0;
  if (t.size !== e.size) return !1;
  for (const n of e) if (!t.has(n)) return !1;
  return !0;
}
function Pau(t) {
  const [e, n] = qSx(t);
  return zSx(e, t) || n(t), e;
}
function VSx(t, e) {
  const n = GSx(9),
    [i, r] = FYb(QSx),
    [s, o] = FYb(e);
  s !== e && (o(e), e || r(XSx));
  let a;
  n[0] !== t ? (a = new Set(t.filter(YSx).map(KSx)), n[0] = t, n[1] = a) : a = n[1];
  const l = Pau(a);
  let c;
  n[2] !== i ? (c = f => f.isFilterEmpty === !0 ? i.get(f.id) ?? !0 : void 0, n[2] = i, n[3] = c) : c = n[3];
  const u = c;
  let d;
  n[4] !== l ? (d = (f, g) => l.has(f) ? (r(_ => {
    const b = new Map(_);
    return b.set(f, g), b;
  }), !0) : !1, n[4] = l, n[5] = d) : d = n[5];
  const h = d;
  let p;
  return n[6] !== h || n[7] !== u ? (p = {
    resolveCollapsed: u,
    handleCollapse: h
  }, n[6] = h, n[7] = u, n[8] = p) : p = n[8], p;
}
function KSx(t) {
  return t.id;
}
function YSx(t) {
  return t.isFilterEmpty === !0;
}
function XSx(t) {
  return t.size > 0 ? new Map() : t;
}
function QSx() {
  return new Map();
}
E(), zo(), IIt(), vb(), $tn();
import { c as ZSx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), zo(), xh(), j$(), qle(), IIt(), jc(), pf(), Rs(), pu(), HM(), zYe(), Yn(), CKe();
import { c as JSx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { buildOriginRepoCloneUrl as ekx } from "./workbench.anysphere-ui-automations.js";
var tkx = 24,
  Mau = new Map(),
  Dau = [],
  nkx = {
    byRepoKey: Mau,
    catalogPairs: Dau,
    isSettled: !0
  },
  ikx = {
    byRepoKey: Mau,
    catalogPairs: Dau,
    isSettled: !1
  };
function rkx({
  requestedRepoCount: t,
  authId: e,
  isAuthenticated: n
}) {
  return t > 0 && n && e === "";
}
function skx(t) {
  if (t.aborted) throw t.reason instanceof Error ? t.reason : new DOMException("The operation was aborted.", "AbortError");
}
function okx(t) {
  const e = new Map();
  for (const n of t) {
    const i = bpe(n),
      r = PG(n);
    i === void 0 || r.length === 0 || e.has(r) || e.set(r, {
      repoKey: r,
      ...i
    });
  }
  return [...e.values()].sort((n, i) => n.repoKey.localeCompare(i.repoKey)).slice(0, tkx);
}
function akx(t) {
  const e = JSx(34),
    {
      enabled: n,
      originRepoUrls: i
    } = t,
    r = Qe(Ql),
    s = Qe(ts),
    {
      authId: o
    } = fN(),
    {
      teamId: a
    } = wDe(),
    l = _l("cloud_agent_origin_repos");
  let c;
  e[0] !== i ? (c = [...new Set(i)].sort().join(`
`), e[0] = i, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] !== u ? (d = okx(u === "" ? [] : u.split(`
`)), e[2] = u, e[3] = d) : d = e[3];
  const h = d;
  let p;
  e[4] !== h ? (p = h.map(ckx).join(`
`), e[4] = h, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== s || e[7] !== o || e[8] !== n || e[9] !== l || e[10] !== h.length || e[11] !== a ? (g = n && l && o !== "" && a !== void 0 && s.isAuthenticated() && h.length > 0, e[6] = s, e[7] = o, e[8] = n, e[9] = l, e[10] = h.length, e[11] = a, e[12] = g) : g = e[12];
  const _ = g,
    b = a ?? 0;
  let y;
  e[13] !== o || e[14] !== f || e[15] !== b ? (y = ["glass-origin-mirror-facts", o, b, f], e[13] = o, e[14] = f, e[15] = b, e[16] = y) : y = e[16];
  const S = y;
  let k;
  e[17] !== r || e[18] !== h ? (k = async O => {
    const {
        signal: U
      } = O,
      j = await r.originClient(),
      $ = await Promise.all(h.map(async H => {
        try {
          return await ukx({
            client: j,
            repo: H,
            signal: U
          });
        } catch {
          return;
        }
      }));
    return skx(U), $.filter(lkx);
  }, e[17] = r, e[18] = h, e[19] = k) : k = e[19];
  let w;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (w = rS(2), e[20] = w) : w = e[20];
  let T;
  e[21] !== _ || e[22] !== S || e[23] !== k ? (T = {
    queryKey: S,
    enabled: _,
    queryFn: k,
    staleTime: qFs,
    refetchOnWindowFocus: !1,
    retry: w
  }, e[21] = _, e[22] = S, e[23] = k, e[24] = T) : T = e[24];
  const I = em(T),
    A = n && rkx({
      requestedRepoCount: h.length,
      authId: o,
      isAuthenticated: s.isAuthenticated()
    }),
    P = I.data,
    M = I.isFetched;
  let N;
  e: {
    if (!_) {
      N = A ? ikx : nkx;
      break e;
    }
    if (P === void 0 || P.length === 0) {
      let $;
      e[25] !== M ? ($ = {
        byRepoKey: Mau,
        catalogPairs: Dau,
        isSettled: M
      }, e[25] = M, e[26] = $) : $ = e[26], N = $;
      break e;
    }
    let O, U;
    if (e[27] !== P) {
      U = [], O = new Map();
      for (const $ of P) O.set($.repoKey, $.mirrorSourceForge), $.kind === "catalog" && U.push($.catalogPair);
      e[27] = P, e[28] = O, e[29] = U;
    } else O = e[28], U = e[29];
    let j;
    e[30] !== O || e[31] !== U || e[32] !== M ? (j = {
      byRepoKey: O,
      catalogPairs: U,
      isSettled: M
    }, e[30] = O, e[31] = U, e[32] = M, e[33] = j) : j = e[33], N = j;
  }
  return N;
}
function lkx(t) {
  return t !== void 0;
}
function ckx(t) {
  return t.repoKey;
}
async function ukx({
  client: t,
  repo: e,
  signal: n
}) {
  const i = new Jxt({
      identifier: new Ic({
        org: e.owner,
        name: e.name
      })
    }),
    r = ekx(e.owner, e.name);
  try {
    const s = await t.getRepoWithMirrorInfo(i, {
      signal: n
    });
    return BYb({
      originRepoUrl: r,
      repoKey: e.repoKey,
      repository: s.repository,
      githubMirrorInfo: s.githubMirrorInfo
    });
  } catch {
    const s = await t.getRepo(i, {
      signal: n
    });
    return BYb({
      originRepoUrl: r,
      repoKey: e.repoKey,
      repository: s.repository,
      githubMirrorInfo: void 0
    });
  }
}
function BYb({
  originRepoUrl: t,
  repoKey: e,
  repository: n,
  githubMirrorInfo: i
}) {
  const r = dkx(e, n);
  if (r === void 0) return;
  const s = r[1],
    o = __c(i);
  return o === void 0 ? {
    kind: "direction",
    repoKey: e,
    mirrorSourceForge: s
  } : {
    kind: "catalog",
    repoKey: e,
    mirrorSourceForge: s,
    catalogPair: {
      githubRepoUrl: o.repoUrl,
      originRepoUrl: t,
      mirrorSourceForge: s,
      checkoutProven: !1
    }
  };
}
function dkx(t, e) {
  if (e === void 0 || e.mirrorStatus === $V.UNSPECIFIED || (e.githubNodeId ?? "") === "") return;
  const n = pc_(e.mirrorStatus);
  return n === void 0 ? void 0 : [t, n];
}
var hkx = [],
  Nau = [],
  pkx = {
    byRepoKey: Lsu,
    catalogPairs: hkx,
    isSettled: !0
  };
function mkx(t) {
  const e = new Map(),
    n = new Set(),
    i = [];
  for (const r of t) {
    if (r.type !== "gitRepo") continue;
    const s = PG(r.url);
    if (s.length !== 0 && (n.add(s), r.mirrorSourceForge !== void 0)) {
      e.set(s, r.mirrorSourceForge);
      const o = r.githubMirrorRepoUrl?.trim() ?? "";
      o !== "" && i.push({
        githubRepoUrl: o,
        originRepoUrl: r.url,
        mirrorSourceForge: r.mirrorSourceForge,
        checkoutProven: !1
      });
    }
  }
  return {
    byRepoKey: e,
    coveredRepoKeys: n,
    catalogPairs: i
  };
}
function fkx(t) {
  const e = new Set();
  for (const n of t) if (n.source === "cloud") for (const i of Fk(n.trackedGitRepos.value)) ube(i) && e.add(i);
  return [...e];
}
function gkx(t) {
  const e = ZSx(31),
    {
      enabled: n,
      headers: i,
      workspaceMetadataService: r,
      fieldsTick: s
    } = t;
  let o;
  e[0] !== n ? (o = {
    enabled: n
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = jtn(o),
    l = a.data,
    c = a.isSettled;
  let u;
  e[2] !== l ? (u = mkx(l), e[2] = l, e[3] = u) : u = e[3];
  const {
    byRepoKey: d,
    coveredRepoKeys: h,
    catalogPairs: p
  } = u;
  let f;
  e[4] !== n || e[5] !== r ? (f = n ? Lv0((r.getAllMetadata?.() ?? []).flatMap(vkx)) : Nau, e[4] = n, e[5] = r, e[6] = f) : f = e[6];
  const g = f;
  let _;
  e[7] !== n || e[8] !== i ? (_ = n ? fkx(i) : Nau, e[7] = n, e[8] = i, e[9] = _) : _ = e[9];
  const b = _;
  let y;
  e[10] !== g || e[11] !== b || e[12] !== h || e[13] !== c ? (y = c ? [...g, ...b].filter(I => !h.has(PG(I))) : Nau, e[10] = g, e[11] = b, e[12] = h, e[13] = c, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== n || e[16] !== S ? (k = {
    enabled: n,
    originRepoUrls: S
  }, e[15] = n, e[16] = S, e[17] = k) : k = e[17];
  const w = akx(k);
  let T;
  e: {
    if (!n) {
      T = pkx;
      break e;
    }
    const I = c && w.isSettled;
    let A;
    e[18] !== p || e[19] !== w.catalogPairs ? (A = w.catalogPairs.length === 0 ? p : [...p, ...w.catalogPairs], e[18] = p, e[19] = w.catalogPairs, e[20] = A) : A = e[20];
    const P = A;
    if (d.size === 0 && w.byRepoKey.size === 0) {
      let O;
      e[21] !== I || e[22] !== P ? (O = {
        byRepoKey: Lsu,
        catalogPairs: P,
        isSettled: I
      }, e[21] = I, e[22] = P, e[23] = O) : O = e[23], T = O;
      break e;
    }
    let M;
    e[24] !== d || e[25] !== w.byRepoKey ? (M = new Map([...d, ...w.byRepoKey]), e[24] = d, e[25] = w.byRepoKey, e[26] = M) : M = e[26];
    let N;
    e[27] !== I || e[28] !== P || e[29] !== M ? (N = {
      byRepoKey: M,
      catalogPairs: P,
      isSettled: I
    }, e[27] = I, e[28] = P, e[29] = M, e[30] = N) : N = e[30], T = N;
  }
  return T;
}
function vkx(t) {
  return t.trackedGitRepos;
}
WWi(), E(), Rt(), Lt(), Ss(), k1(), pu(), IL();
import { c as Lau } from "./react-runtime/react/esm-compiler-runtime-production.js";
w_(), Yn(), s8i(), xce(), Fb(), mee(), fK(), E(), Rt(), Lt(), MO(), ul(), QDe(), IL(), kd(), Yn(), YG(), s8i(), Fb(), ioc();
import { c as UYb } from "./react-runtime/react/esm-compiler-runtime-production.js";
mee();
import { jsx as gan, jsxs as _kx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var bkx = {
  showWorkspace: !1,
  showEnvironment: !1,
  showBranch: !1,
  showEnvironmentIcon: !0,
  showUpdatedAt: !1,
  showSource: !1,
  showTrailingPr: !1
};
function ykx(t) {
  const e = UYb(49),
    {
      isExpanded: n,
      isParentActive: i,
      isParentCurrent: r,
      rowHandlers: s,
      onCloseSubagent: o,
      onSelectSubagent: a,
      parentHeader: l
    } = t,
    c = r === void 0 ? i : r,
    u = Qe(oa),
    d = Qe(WD);
  let h;
  e[0] !== d.backgroundWorkItems ? (h = de => {
    const ue = d.backgroundWorkItems.event(de);
    return () => ue.dispose();
  }, e[0] = d.backgroundWorkItems, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== d.backgroundWorkItems.value ? (f = () => d.backgroundWorkItems.value, e[2] = d.backgroundWorkItems.value, e[3] = f) : f = e[3];
  const _ = VO(p, f);
  let b;
  e[4] !== _ ? (b = dLk(_), e[4] = _, e[5] = b) : b = e[5];
  const y = b,
    S = tq(l.id),
    k = S.kind === "ready" ? S.agentReference : void 0,
    w = zu(u.agents),
    T = KYv(l.id),
    {
      headers: I,
      cloudSubagentIdSet: A
    } = JYv(k, w, u, T),
    P = P9i(I);
  let M;
  e[6] !== T ? (M = new Set(T), e[6] = T, e[7] = M) : M = e[7];
  const N = M;
  let O;
  if (e[8] !== I || e[9] !== N) {
    let de;
    e[11] !== N ? (de = ue => N.has(ue.id), e[11] = N, e[12] = de) : de = e[12], O = I.filter(de), e[8] = I, e[9] = N, e[10] = O;
  } else O = e[10];
  const j = ypC(O);
  let $;
  e[13] !== P || e[14] !== I || e[15] !== l.id || e[16] !== A || e[17] !== T || e[18] !== j ? ($ = MYe(sH0(I, l.id, T, A), P, j), e[13] = P, e[14] = I, e[15] = l.id, e[16] = A, e[17] = T, e[18] = j, e[19] = $) : $ = e[19];
  const H = $,
    W = Ipc(l.id, k);
  let z;
  e[20] !== a || e[21] !== l.id ? (z = (de, ue) => {
    const pe = ue === void 0 ? !1 : ue,
      me = uZi(l.id);
    if (me?.isAttached) {
      me.openConversation(de, pe ? {
        forceSplit: !0,
        source: "sidebar_row"
      } : {
        source: "sidebar_row"
      });
      return;
    }
    a(l.id, de, pe);
  }, e[20] = a, e[21] = l.id, e[22] = z) : z = e[22];
  const K = z;
  if (H.length === 0) return null;
  let G;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (G = D("glass.sidebar.projectNewAgentFallback", "New Agent"), e[23] = G) : G = e[23];
  const Y = G;
  let Q;
  e[24] !== W || e[25] !== K || e[26] !== n || e[27] !== i || e[28] !== c || e[29] !== o || e[30] !== l || e[31] !== y || e[32] !== s ? (Q = de => gan(Skx, {
    fallbackLabel: Y,
    hasActiveBackgroundWork: y.has(de.id),
    header: de,
    isActive: n && i && de.id === W,
    isCurrent: n && c && de.id === W,
    onClose: o,
    onSelect: K,
    parentHeader: l,
    rowHandlers: s
  }, de.id), e[24] = W, e[25] = K, e[26] = n, e[27] = i, e[28] = c, e[29] = o, e[30] = l, e[31] = y, e[32] = s, e[33] = Q) : Q = e[33];
  const X = Q;
  let ee;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (ee = gan("div", {
    className: "glass-pzy2j1"
  }), e[34] = ee) : ee = e[34];
  const te = ee;
  let ie;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (ie = gan("div", {
    className: "glass-1q8rfgd",
    "data-project-subagent-tree-tail": ""
  }), e[35] = ie) : ie = e[35];
  const re = ie;
  let se;
  e[36] !== l.name.value ? (se = D("glass.sidebar.projectAgentsTree", "Agents of {0}", l.name.value), e[36] = l.name.value, e[37] = se) : se = e[37];
  let oe;
  e[38] !== X || e[39] !== H ? (oe = H.map(X), e[38] = X, e[39] = H, e[40] = oe) : oe = e[40];
  let le;
  e[41] !== oe ? (le = gan("div", {
    className: "glass-78zum5 glass-dt5ytf glass-wrq7xb",
    children: oe
  }), e[41] = oe, e[42] = le) : le = e[42];
  let ce;
  e[43] !== n || e[44] !== le ? (ce = gan(Vwa, {
    children: _kx(Qkn, {
      expanded: n,
      children: [te, le, re]
    })
  }), e[43] = n, e[44] = le, e[45] = ce) : ce = e[45];
  let ae;
  return e[46] !== se || e[47] !== ce ? (ae = gan("div", {
    "aria-label": se,
    "data-project-subagent-tree": "",
    role: "group",
    children: ce
  }), e[46] = se, e[47] = ce, e[48] = ae) : ae = e[48], ae;
}
function Skx(t) {
  const e = UYb(18),
    {
      header: n,
      isActive: i,
      isCurrent: r,
      fallbackLabel: s,
      hasActiveBackgroundWork: o,
      onClose: a,
      onSelect: l,
      parentHeader: c,
      rowHandlers: u
    } = t;
  let d;
  e[0] !== n.id || e[1] !== l ? (d = (b, y) => {
    l(n.id, y === void 0 ? !1 : yJt({
      altKey: y.altKey,
      metaKey: y.metaKey,
      ctrlKey: y.ctrlKey,
      button: y.button
    }));
  }, e[0] = n.id, e[1] = l, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.sidebar.closeProjectAgent", "Close"), e[3] = p) : p = e[3];
  let f;
  e[4] !== n.id || e[5] !== a || e[6] !== c.id ? (f = {
    endAction: {
      ariaLabel: p,
      icon: "x",
      onClick: () => a(c.id, n.id)
    }
  }, e[4] = n.id, e[5] = a, e[6] = c.id, e[7] = f) : f = e[7];
  const g = f;
  let _;
  return e[8] !== s || e[9] !== h || e[10] !== o || e[11] !== n || e[12] !== i || e[13] !== r || e[14] !== c || e[15] !== g || e[16] !== u ? (_ = gan(Kto, {
    ...u,
    fallbackName: s,
    hasActiveBackgroundWork: o,
    header: n,
    isActive: i,
    isCurrent: r,
    metadataDisplayOptions: bkx,
    onSelect: h,
    parentHeader: c,
    presentation: g
  }), e[8] = s, e[9] = h, e[10] = o, e[11] = n, e[12] = i, e[13] = r, e[14] = c, e[15] = g, e[16] = u, e[17] = _) : _ = e[17], _;
}
E(), Rt();
import { c as kkx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as wkx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ckx(t) {
  const e = kkx(5),
    {
      active: n,
      onCreateProject: i
    } = t,
    r = n ? "page" : void 0,
    s = n ? void 0 : i;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    root: {
      "glass--default-marker": "glass--default-marker",
      $$css: !0
    }
  }, e[0] = o) : o = e[0];
  let a;
  return e[1] !== n || e[2] !== r || e[3] !== s ? (a = wkx(TB.MenuButton, {
    "aria-current": r,
    "aria-label": "New Project",
    compact: !0,
    "data-component": "projects-sidebar-empty-state",
    icon: "plus",
    isActive: n,
    itemId: "glass-sidebar-projects-empty-new-project",
    onClick: s,
    stylexStyles: o,
    tone: "muted",
    children: "New Project"
  }), e[1] = n, e[2] = r, e[3] = s, e[4] = a) : a = e[4], a;
}
E(), F_(), HF(), fu();
import { c as Tkx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ekx, useRef as Ikx } from "./react-runtime/react/esm-index-production.js";
var xkx = 100,
  Akx = {};
function Rkx(t) {
  if (!(typeof t != "object" || t === null || Array.isArray(t))) return Object.fromEntries(Object.entries(t).filter(([e, n]) => e.trim().length > 0 && typeof n == "boolean").slice(-xkx));
}
function jYb(t, e) {
  const n = Object.entries(t),
    i = n.filter(([r]) => e.includes(r));
  return i.length === n.length ? t : Object.fromEntries(i);
}
function Pkx(t) {
  const e = Tkx(18),
    {
      canReconcile: n,
      projectAgentIds: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    key: Uh.PROJECT_AGENT_DISCLOSURE_STATE,
    defaultValue: Akx,
    decode: Rkx,
    readLatestOnWrite: !0,
    target: qg.MACHINE
  }, e[0] = r) : r = e[0];
  const [s, o] = bN(r),
    a = Ikx(!1);
  let l, c;
  e[1] !== n || e[2] !== s || e[3] !== i || e[4] !== o ? (l = () => {
    if (!n) {
      a.current = !1;
      return;
    }
    a.current || (a.current = !0, jYb(s, i) === s) || o(y => jYb(y, i));
  }, c = [n, s, i, o], e[1] = n, e[2] = s, e[3] = i, e[4] = o, e[5] = l, e[6] = c) : (l = e[5], c = e[6]), Ekx(l, c);
  let u;
  e[7] !== s ? (u = b => s[b] ?? !1, e[7] = s, e[8] = u) : u = e[8];
  const d = u;
  let h;
  e[9] !== d || e[10] !== o ? (h = b => {
    const y = !d(b);
    o(S => ({
      ...S,
      [b]: y
    }));
  }, e[9] = d, e[10] = o, e[11] = h) : h = e[11];
  const p = h;
  let f;
  e[12] !== o ? (f = b => {
    o(y => y[b] === !0 ? y : {
      ...y,
      [b]: !0
    });
  }, e[12] = o, e[13] = f) : f = e[13];
  const g = f;
  let _;
  return e[14] !== g || e[15] !== d || e[16] !== p ? (_ = {
    isProjectAgentExpanded: d,
    toggleProjectAgentDisclosure: p,
    expandProjectAgentDisclosure: g
  }, e[14] = g, e[15] = d, e[16] = p, e[17] = _) : _ = e[17], _;
}
E(), Yn(), YG(), xce();
import { c as Mkx } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dkx(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function Nkx(t) {
  const e = Mkx(6),
    n = Qe(vee);
  let i;
  e[0] !== n || e[1] !== t ? (i = a => {
    const l = n.onDidChange(c => {
      t.has(c.parentAgentId) && a();
    });
    return () => l.dispose();
  }, e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  return e[3] !== n || e[4] !== t ? (s = () => {
    const a = new Set();
    for (const l of t) n.getOpenSubagentIds(l).length > 0 && a.add(l);
    return a;
  }, e[3] = n, e[4] = t, e[5] = s) : s = e[5], VO(r, s, Dkx);
}
import { jsx as LJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lkx(t) {
  return t.glassProjectsEnabled && t.glassProjectsEmptyStateEnabled && t.projectAgentCount === 0 && t.canCreateProject && !t.hasTrailingProjectRows;
}
function Okx(t) {
  return t.glassProjectsEnabled && (t.projectAgentCount > 0 || t.projectCreationAvailable || t.hasTrailingProjectRows);
}
function Fkx(t) {
  return t.filter(e => !e.isArchived.value).length;
}
function Bkx(t) {
  const e = new Set();
  for (const n of t) n.isArchived.value || e.add(n.id);
  return e;
}
function Ukx(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function jkx(t) {
  const e = Lau(5);
  let n;
  e[0] !== t ? (n = o => {
    const a = t.map(l => l.isArchived.onChange(o));
    return () => {
      for (const l of a) l.dispose();
    };
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => Bkx(t), e[2] = t, e[3] = r) : r = e[3];
  let s;
  return e[4] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    isEqual: Ukx
  }, e[4] = s) : s = e[4], Lp(i, r, s);
}
function $kx(t) {
  const e = Lau(11),
    {
      glassProjectsEnabled: n,
      projectAgentHeaders: i,
      hasTrailingProjectRows: r,
      onNewProjectAgent: s
    } = t,
    o = X4s("create-project");
  let a;
  e[0] !== n || e[1] !== s ? (a = n && s ? LJi(Cs, {
    content: LJi(to, {
      title: "New Project"
    }),
    offset: 6,
    children: LJi(co, {
      "aria-label": "New Project",
      tone: "tertiary",
      icon: "plus",
      onClick: s,
      size: "sm"
    })
  }) : null, e[0] = n, e[1] = s, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== i ? (c = Fkx(i), e[3] = i, e[4] = c) : c = e[4];
  const u = c,
    h = yb(DWg, n && u === 0 && s !== void 0 && !r);
  let p;
  e: {
    if (s === void 0 || !Lkx({
      glassProjectsEnabled: n,
      glassProjectsEmptyStateEnabled: h,
      projectAgentCount: u,
      canCreateProject: s !== void 0,
      hasTrailingProjectRows: r
    })) {
      p = void 0;
      break e;
    }
    let _;
    e[5] !== s || e[6] !== o ? (_ = LJi(Ckx, {
      active: o,
      onCreateProject: s
    }), e[5] = s, e[6] = o, e[7] = _) : _ = e[7], p = _;
  }
  const f = p;
  let g;
  return e[8] !== f || e[9] !== l ? (g = {
    projectAgentSectionActions: l,
    projectAgentEmptyState: f
  }, e[8] = f, e[9] = l, e[10] = g) : g = e[10], g;
}
var Hkx = {};