function EzT({
  capabilities: t,
  agentId: e,
  header: n,
  isProjectChatSurface: i,
  isProjectParent: r,
  isCloudProjectRoot: s,
  allowedMachinesEnabled: o,
  sideChatOriginLabel: a,
  branchLabel: l,
  contextPercent: c
}) {
  const u = a !== void 0,
    d = t.branch && !r && !u && l.length > 0,
    h = TzT({
      agentId: e,
      header: n,
      hideEnvironment: !t.environment,
      isProjectChatSurface: i
    }),
    p = s && o;
  return {
    sideChatOrigin: u,
    branch: d,
    environment: h,
    allowedMachines: p,
    context: t.contextUsage && c !== void 0,
    hasLeft: u || d || h.kind !== "hidden" || p
  };
}
var M3c,
  iY_,
  rY_,
  IzT = L({
    "glass-chat-status-bar-segments.js"() {
      "use strict";

      E(), bdt(), M3c = {
        kind: "hidden"
      }, iY_ = {
        kind: "standard"
      }, rY_ = {
        kind: "readonly",
        icon: "cloud",
        label: "Cloud"
      };
    }
  });
import { c as D3c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as U7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sY_(t) {
  const e = D3c(11),
    n = U$_(),
    [i] = APt(xfn, "auto"),
    r = n.autoBucketModels;
  let s, o;
  if (e[0] !== t || e[1] !== i || e[2] !== n.autoBucketModels || e[3] !== n.hasAutoSpillover || e[4] !== n.hasTieredSelfServeTeamSpillover || e[5] !== n.membershipType || e[6] !== n.planUsage || e[7] !== n.spendLimitUsage || e[8] !== n.usageDisplayEnabled) {
    o = Symbol.for("react.early_return_sentinel");
    e: {
      const a = r.includes(t),
        l = kTi({
          hasAutoSpillover: n.hasAutoSpillover,
          hasTieredSelfServeTeamSpillover: n.hasTieredSelfServeTeamSpillover,
          membershipType: n.membershipType
        });
      if (!J7g({
        displayMode: i,
        hasExpiredPromoReminder: !1,
        isAutoModelSelected: a,
        isInSeparateUsageBarsGroup: l,
        planUsage: n.planUsage,
        spendLimitUsage: n.spendLimitUsage,
        usageDisplayEnabled: n.usageDisplayEnabled
      })) {
        o = void 0;
        break e;
      }
      s = G4l(e8g({
        isAutoModelSelected: a,
        isInSeparateUsageBarsGroup: l,
        planUsage: n.planUsage,
        spendLimitUsage: n.spendLimitUsage
      }) ?? 0);
    }
    e[0] = t, e[1] = i, e[2] = n.autoBucketModels, e[3] = n.hasAutoSpillover, e[4] = n.hasTieredSelfServeTeamSpillover, e[5] = n.membershipType, e[6] = n.planUsage, e[7] = n.spendLimitUsage, e[8] = n.usageDisplayEnabled, e[9] = s, e[10] = o;
  } else s = e[9], o = e[10];
  return o !== Symbol.for("react.early_return_sentinel") ? o : s;
}
function xzT(t) {
  const e = D3c(4),
    {
      composerModelName: n,
      expanded: i,
      onToggle: r
    } = t,
    s = sY_(n);
  if (s === void 0) return null;
  let o;
  return e[0] !== i || e[1] !== r || e[2] !== s ? (o = U7n(oY_, {
    expanded: i,
    onToggle: r,
    usagePercent: s
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = o) : o = e[3], o;
}
function oY_(t) {
  const e = D3c(16),
    {
      expanded: n,
      onToggle: i,
      usagePercent: r
    } = t;
  let s;
  e[0] !== r ? (s = _G_(r), e[0] = r, e[1] = s) : s = e[1];
  const o = s,
    a = `Usage ${o}`;
  let l;
  e[2] !== a ? (l = U7n(to, {
    title: a
  }), e[2] = a, e[3] = l) : l = e[3];
  const c = `Usage ${o}`;
  let u;
  e[4] !== i ? (u = f => {
    f.preventDefault(), f.stopPropagation(), i();
  }, e[4] = i, e[5] = u) : u = e[5];
  let d;
  e[6] !== r ? (d = U7n("span", {
    "aria-hidden": "true",
    className: "glass-3nfvp2 glass-2lah0s",
    children: U7n(wV_, {
      percent: r,
      variant: "prominent"
    })
  }), e[6] = r, e[7] = d) : d = e[7];
  let h;
  e[8] !== n || e[9] !== c || e[10] !== u || e[11] !== d ? (h = U7n(Fn, {
    "aria-expanded": n,
    "aria-label": c,
    "data-glass-chat-status-bar-usage": "",
    onClick: u,
    pressed: n,
    rootStyle: aY_.button,
    size: "sm",
    variant: "ghost",
    children: d
  }), e[8] = n, e[9] = c, e[10] = u, e[11] = d, e[12] = h) : h = e[12];
  let p;
  return e[13] !== l || e[14] !== h ? (p = U7n(Cs, {
    content: l,
    placement: "top",
    children: h
  }), e[13] = l, e[14] = h, e[15] = p) : p = e[15], p;
}
var aY_,
  AzT = L({
    "glass-chat-status-bar-usage-metric.react.js"() {
      "use strict";

      E(), Rt(), ba(), Hm(), t8g(), G8i(), j$_(), fDc(), IV_(), aY_ = {
        button: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          kzqmXN: "glass-1f0ij18",
          kZKoxP: "glass-rar8zy",
          k7Eaqz: "glass-12jfd30",
          ks0D6T: "glass-2z2n16",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kOIVth: "glass-xhr3t",
          kjj79g: "glass-l56j7k",
          $$css: !0
        }
      };
    }
  });
function RzT({
  currentAgentBranchLabel: t,
  projectRootAgentId: e,
  projectRootEnvironment: n,
  projectRepoUrls: i,
  projectTrackedRepos: r
}) {
  if (e === void 0) return t;
  const s = t.trim();
  if (s.length > 0) return s;
  if (i.length > 1) return PzT(r);
  if (!(i.length === 1 && n !== void 0)) return "";
  const a = Ots(n),
    l = a === void 0 ? void 0 : r.find(u => u.repoPath === a);
  return l ? l.activeBranchName?.trim() ?? "" : (r.length === 1 ? r[0] : void 0)?.activeBranchName?.trim() ?? "";
}
function PzT(t) {
  const e = new Set();
  for (const n of t) {
    const i = n.activeBranchName?.trim() ?? "";
    i.length > 0 && e.add(i);
  }
  return [...e].join(", ");
}
var MzT = L({
  "glass-chat-status-bar-project-branch.js"() {
    "use strict";

    E(), Vg();
  }
});
import { c as UWi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as DzT } from "./react-runtime/react/esm-index-production.js";
import { jsx as h9, jsxs as jWi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lY_(t) {
  const e = UWi(2),
    {
      percent: n
    } = t;
  let i;
  return e[0] !== n ? (i = h9("span", {
    "aria-hidden": "true",
    className: "glass-3nfvp2 glass-2lah0s",
    children: h9(wV_, {
      percent: n,
      variant: "prominent"
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function NzT(t) {
  const e = UWi(9),
    {
      expanded: n,
      onToggle: i,
      percent: r,
      readout: s
    } = t,
    o = `Context ${s}`;
  let a;
  e[0] !== i ? (a = u => {
    u.preventDefault(), u.stopPropagation(), i();
  }, e[0] = i, e[1] = a) : a = e[1];
  let l;
  e[2] !== r ? (l = h9(lY_, {
    percent: r
  }), e[2] = r, e[3] = l) : l = e[3];
  let c;
  return e[4] !== n || e[5] !== o || e[6] !== a || e[7] !== l ? (c = h9(Fn, {
    "aria-expanded": n,
    "aria-label": o,
    onClick: a,
    pressed: n,
    rootStyle: N3c.contextButton,
    size: "sm",
    variant: "ghost",
    children: l
  }), e[4] = n, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : c = e[8], c;
}
function cY_(t) {
  const e = UWi(15),
    {
      compact: n,
      environmentIcon: i,
      environmentLabel: r,
      environmentTooltip: s
    } = t,
    o = `${r} environment`,
    a = n ? N3c.compactHidden : void 0;
  let l;
  e[0] !== i || e[1] !== a ? (l = h9($t, {
    "aria-hidden": "true",
    color: "tertiary",
    name: i,
    rootStyle: a,
    size: "sm"
  }), e[0] = i, e[1] = a, e[2] = l) : l = e[2];
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dpxx8g glass-1ja60sm"
  }, e[3] = c) : c = e[3];
  let u;
  e[4] !== r ? (u = h9(Jt, {
    as: "span",
    className: c.className,
    size: "md",
    children: r
  }), e[4] = r, e[5] = u) : u = e[5];
  let d;
  e[6] !== o || e[7] !== l || e[8] !== u ? (d = jWi("span", {
    "aria-label": o,
    "data-component": "glass-chat-status-bar-readonly-environment",
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-1qx5ct2 glass-exx8yu glass-18d9i69 glass-43mhey glass-1e1y6u3 glass-jbqb8w glass-ln7xf2 glass-1ja60sm glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-1f9l0c1 glass-g31tg3",
    children: [l, u]
  }), e[6] = o, e[7] = l, e[8] = u, e[9] = d) : d = e[9];
  const h = d;
  if (!s) return h;
  let p;
  e[10] !== s ? (p = h9(to, {
    title: s
  }), e[10] = s, e[11] = p) : p = e[11];
  let f;
  return e[12] !== h || e[13] !== p ? (f = h9(Cs, {
    content: p,
    placement: "top",
    children: h
  }), e[12] = h, e[13] = p, e[14] = f) : f = e[14], f;
}
function LzT({
  agentHeader: t,
  environmentIdentifier: e,
  envInfo: n,
  workspaceMetadataService: i,
  selfHostedWorkerCopy: r = !1
}) {
  if (t && hTs(t)) {
    const s = t.privateWorkerDisplayName?.value?.trim();
    if (s) return `${s} (${COi(r)})`;
    const o = MNn(t);
    return o !== void 0 && i ? iWg(N0(i, o), r) : COi(r);
  }
  if (t && d7l(t)) {
    const s = t.privateWorkerDisplayName?.value?.trim();
    if (s) return `${s} (${zWg(t)})`;
  }
  return n.inlineLabel ?? (_b(e) ? "Cloud" : n.icon === void 0 ? UX() : n.tooltip);
}
function OzT({
  header: t,
  environmentIdentifier: e
}) {
  if (t.targetEnvironment.type !== "new" || t.targetEnvironment.environment.usePrivateWorker !== !0) return;
  const n = t.targetEnvironment.environment.privateWorkspaceIdentifier;
  if (n !== void 0) return n;
  if (!(bA(e) || _b(e))) return e;
}
function FzT(t) {
  const e = UWi(10),
    {
      compact: n,
      composerModelName: i,
      expanded: r,
      onToggle: s
    } = t,
    o = sY_(i);
  if (o === void 0) return null;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = pi("glass-chat-status-bar", "glass-1n2onr6 glass-1vjfegm glass-rvj5dj glass-ju1xpo glass-6s0dn4 glass-vptqrk glass-13ly8rp glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-9r1u3d glass-h8yej3 glass-10fesj9 glass-1wm8ruf glass-1ja60sm glass-4b2ntj glass-87ps6o"), e[0] = a) : a = e[0];
  const l = n ? !0 : void 0;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = h9("div", {
    "aria-hidden": "true",
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9"
  }), e[1] = c) : c = e[1];
  let u;
  e[2] !== r || e[3] !== s || e[4] !== o ? (u = h9("div", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1qab1bc glass-euugli glass-jl7jj",
    "data-glide": "end",
    children: h9(oY_, {
      expanded: r,
      onToggle: s,
      usagePercent: o
    })
  }), e[2] = r, e[3] = s, e[4] = o, e[5] = u) : u = e[5];
  let d;
  return e[6] !== a || e[7] !== l || e[8] !== u ? (d = jWi("div", {
    className: a,
    "data-compact": l,
    children: [c, u]
  }), e[6] = a, e[7] = l, e[8] = u, e[9] = d) : d = e[9], d;
}
function uY_(t) {
  const e = UWi(98),
    {
      agentHeader: n,
      agentReference: i,
      backgroundComposerData: r,
      branchMismatchMoveToCloudController: s,
      composerDataHandle: o,
      contextTrayExpanded: a,
      onEnvironmentMigrationRequest: l,
      onContextTrayToggle: c,
      followupMigrationStatus: u,
      projectRootAgentId: d,
      onUsageCardOpen: h,
      usageCardExpanded: p,
      compact: f,
      capabilities: g,
      hideWhenEmpty: _
    } = t,
    b = f === void 0 ? !1 : f,
    y = g === void 0 ? sPt : g,
    S = _ === void 0 ? !1 : _,
    {
      activeBranchLabels: k,
      repoUrls: w
    } = G$(n),
    T = zu(n.environment),
    I = _l(Kdt),
    A = Qe(oa),
    P = d === n.id;
  let M;
  e[0] !== n || e[1] !== A || e[2] !== P || e[3] !== d ? (M = P ? n : d === void 0 ? void 0 : A.getAgentHeader(d), e[0] = n, e[1] = A, e[2] = P, e[3] = d, e[4] = M) : M = e[4];
  const N = M,
    O = Gm(N?.environment),
    U = G$(N),
    j = zl(r, $zT),
    $ = s6(i, Oc.Git),
    H = $y($, iq),
    W = n.source === "local";
  let z;
  e[5] !== H || e[6] !== W ? (z = It => {
    if (!W || !H) return jzT;
    const Et = H.onDidChangeBranchContext(It);
    return () => Et.dispose();
  }, e[5] = H, e[6] = W, e[7] = z) : z = e[7];
  let K;
  e[8] !== H || e[9] !== W ? (K = () => {
    if (W) return H?.getCurrentBranch().trim() || void 0;
  }, e[8] = H, e[9] = W, e[10] = K) : K = e[10];
  const G = DzT(z, K);
  Gm(n.privateWorkerDisplayName);
  let Y;
  e[11] !== n.targetEnvironment ? (Y = gpl(n.targetEnvironment), e[11] = n.targetEnvironment, e[12] = Y) : Y = e[12];
  const Q = Y,
    X = OzT({
      header: n,
      environmentIdentifier: T
    }),
    ee = X ?? T,
    te = Qe(tg),
    ie = Qe(Om),
    re = zl(ie, UzT),
    se = k.trim() || j || G || "",
    oe = N?.targetEnvironment.type === "new" ? N.targetEnvironment.environment.repoUrls : void 0,
    le = RzT({
      currentAgentBranchLabel: se,
      projectRootAgentId: d,
      projectRootEnvironment: O,
      projectRepoUrls: oe !== void 0 && oe.length > 0 ? oe : U.repoUrls,
      projectTrackedRepos: U.repos
    });
  let ce;
  e[13] !== n ? (ce = y1(n), e[13] = n, e[14] = ce) : ce = e[14];
  const ae = ce;
  let de;
  e[15] !== n.subagentParentId ? (de = n.subagentParentId?.trim(), e[15] = n.subagentParentId, e[16] = de) : de = e[16];
  const ue = de,
    pe = zl(o, BzT),
    me = (ae ? pe : void 0) || ue;
  let fe;
  e[17] !== A || e[18] !== me ? (fe = me !== void 0 && me.length > 0 ? A.getAgentHeader(me) : void 0, e[17] = A, e[18] = me, e[19] = fe) : fe = e[19];
  const ge = Gm(ae ? fe?.name : void 0);
  let _e;
  e[20] !== ae || e[21] !== ge ? (_e = ae ? `Side Chat \xB7 ${ge?.trim() || wG}` : void 0, e[20] = ae, e[21] = ge, e[22] = _e) : _e = e[22];
  const Ee = _e,
    ye = dFn(n),
    Te = d !== void 0 || ye,
    Ce = gKe({
      header: n,
      isRemote: !!N0(te, ee),
      ...(X !== void 0 ? {
        privateWorkerDisplay: "workspace"
      } : {}),
      workspaceMetadataService: te
    }),
    Re = hTs(n) ? fBe : Ce.icon ?? "laptop",
    Me = LzT({
      agentHeader: n,
      environmentIdentifier: ee,
      envInfo: Ce,
      workspaceMetadataService: te,
      selfHostedWorkerCopy: I
    }),
    Fe = PAt();
  let we;
  if (e[23] !== Ce || e[24] !== T || e[25] !== Me || e[26] !== Q || e[27] !== Fe || e[28] !== te) {
    e: {
      if (Q) {
        we = Ce.tooltip;
        break e;
      }
      if (_b(T)) {
        we = void 0;
        break e;
      }
      let It;
      if (e[30] !== T || e[31] !== te) {
        const Gt = N0(te, T);
        It = c_(Gt), e[30] = T, e[31] = te, e[32] = It;
      } else It = e[32];
      const Et = It;
      if (Et.type === "remote-ssh") {
        we = Et.host;
        break e;
      }
      const Tt = WLk(T);
      if (Tt) {
        we = Fe ? tbe(Tt, Fe) : Tt;
        break e;
      }
      we = Me;
    }
    e[23] = Ce, e[24] = T, e[25] = Me, e[26] = Q, e[27] = Fe, e[28] = te, e[29] = we;
  } else we = e[29];
  const $e = we;
  let Le;
  e[33] !== y.contextUsage || e[34] !== ie ? (Le = It => {
    if (!y.contextUsage) return;
    const Et = It?.data;
    if (!Et) return;
    const Tt = ie.getAvailableDefaultModels(),
      Gt = _BT(Et, Tt),
      jt = Gt !== void 0 ? Gt.used / Gt.limit * 100 : Et.contextUsagePercentFloat ?? Et.contextUsagePercent;
    if (jt !== void 0) return {
      percent: Math.round(jt),
      used: Gt === void 0 ? void 0 : V$s(Gt.used),
      limit: Gt === void 0 ? void 0 : V$s(Gt.limit)
    };
  }, e[33] = y.contextUsage, e[34] = ie, e[35] = Le) : Le = e[35];
  const qe = zl(o, Le),
    Ue = qe?.percent;
  let Pe;
  e[36] !== Ue ? (Pe = _G_(Ue), e[36] = Ue, e[37] = Pe) : Pe = e[37];
  const Oe = Pe,
    Je = Oe !== void 0 ? `${Oe}` : void 0,
    it = qe?.used !== void 0 && qe.limit !== void 0 ? `${qe.used} / ${qe.limit}` : void 0;
  let rt;
  e[38] !== n.id || e[39] !== n.source || e[40] !== P ? (rt = P && n.source === "cloud" && wc(n.id), e[38] = n.id, e[39] = n.source, e[40] = P, e[41] = rt) : rt = e[41];
  const Ke = rt,
    nt = yb("glass_projects_allowed_machines_footer", Ke),
    ze = EzT({
      capabilities: y,
      agentId: n.id,
      header: n,
      isProjectChatSurface: Te,
      isProjectParent: P,
      isCloudProjectRoot: Ke,
      allowedMachinesEnabled: nt,
      sideChatOriginLabel: Ee,
      branchLabel: le,
      contextPercent: Ue
    }),
    ct = ze.environment;
  let ht;
  e[42] !== n || e[43] !== b || e[44] !== ct.icon || e[45] !== ct.kind || e[46] !== ct.label || e[47] !== Re || e[48] !== Me || e[49] !== $e || e[50] !== u || e[51] !== w || e[52] !== l ? (ht = ct.kind === "readonly" ? h9(cY_, {
    compact: b,
    environmentIcon: ct.icon,
    environmentLabel: ct.label
  }) : ct.kind === "standard" ? h9(wzT, {
    agentHeader: n,
    compact: b,
    environmentIcon: Re,
    environmentLabel: Me,
    environmentTooltip: $e,
    followupMigrationStatus: u,
    onMigrationRequest: l,
    repoUrls: w
  }, n.id) : null, e[42] = n, e[43] = b, e[44] = ct.icon, e[45] = ct.kind, e[46] = ct.label, e[47] = Re, e[48] = Me, e[49] = $e, e[50] = u, e[51] = w, e[52] = l, e[53] = ht) : ht = e[53];
  const xe = ht;
  let lt;
  e[54] !== Ue || e[55] !== Je || e[56] !== a || e[57] !== c ? (lt = c ? h9(NzT, {
    expanded: a,
    onToggle: c,
    percent: Ue,
    readout: Je
  }) : h9("span", {
    className: "glass-11twubx glass-493x5y glass-g31tg3 glass-b6dno7 glass-43mhey glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-6anfts glass-1qx5ct2 glass-1ecxwyt glass-fc4nak glass-1717udv glass-2lah0s",
    children: h9(lY_, {
      percent: Ue
    })
  }), e[54] = Ue, e[55] = Je, e[56] = a, e[57] = c, e[58] = lt) : lt = e[58];
  const He = lt;
  if (S && !ze.hasLeft && !ze.context) {
    let It;
    return e[59] !== b || e[60] !== re || e[61] !== h || e[62] !== p ? (It = h === void 0 ? null : h9(FzT, {
      compact: b,
      composerModelName: re,
      expanded: p,
      onToggle: h
    }), e[59] = b, e[60] = re, e[61] = h, e[62] = p, e[63] = It) : It = e[63], It;
  }
  let Ne;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Ne = pi("glass-chat-status-bar", "glass-1n2onr6 glass-1vjfegm glass-rvj5dj glass-ju1xpo glass-6s0dn4 glass-vptqrk glass-13ly8rp glass-g31tg3 glass-b6dno7 glass-43mhey glass-mkeg23 glass-1y0btm7 glass-9r1u3d glass-h8yej3 glass-10fesj9 glass-1wm8ruf glass-1ja60sm glass-4b2ntj glass-87ps6o"), e[64] = Ne) : Ne = e[64];
  const tt = b ? !0 : void 0;
  let ot;
  e[65] !== n.id || e[66] !== i || e[67] !== $ || e[68] !== le || e[69] !== s || e[70] !== b || e[71] !== o || e[72] !== G || e[73] !== H || e[74] !== xe || e[75] !== ze.allowedMachines || e[76] !== ze.branch || e[77] !== ze.hasLeft || e[78] !== ze.sideChatOrigin || e[79] !== Ee ? (ot = ze.hasLeft ? jWi("div", {
    className: "glass-78zum5 glass-euugli glass-193iq5w glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-6s0dn4 glass-11twubx glass-b3r6kr",
    children: [ze.sideChatOrigin ? h9("span", {
      "aria-label": Ee,
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-1qx5ct2 glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-1e1y6u3 glass-jbqb8w glass-ln7xf2 glass-1ja60sm glass-gyuaek glass-s83m0k glass-1r8uery glass-1t8xbu",
      children: h9(Jt, {
        as: "span",
        className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dpxx8g glass-1ja60sm",
        size: "md",
        children: Ee
      })
    }) : null, ze.branch ? h9(nzT, {
      agentReference: i,
      branchLabel: le,
      compact: b,
      currentBranchFallback: G,
      diffService: H,
      moveToCloudController: s
    }) : null, ze.allowedMachines && $ !== void 0 ? h9(xqT, {
      agentWorkspace: $,
      composerDataHandle: o,
      fallback: xe,
      projectRootAgentId: n.id
    }, n.id) : xe]
  }) : h9("div", {
    "aria-hidden": "true",
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9"
  }), e[65] = n.id, e[66] = i, e[67] = $, e[68] = le, e[69] = s, e[70] = b, e[71] = o, e[72] = G, e[73] = H, e[74] = xe, e[75] = ze.allowedMachines, e[76] = ze.branch, e[77] = ze.hasLeft, e[78] = ze.sideChatOrigin, e[79] = Ee, e[80] = ot) : ot = e[80];
  let gt;
  e[81] !== re || e[82] !== h || e[83] !== p ? (gt = h ? h9(xzT, {
    composerModelName: re,
    expanded: p,
    onToggle: h
  }) : null, e[81] = re, e[82] = h, e[83] = p, e[84] = gt) : gt = e[84];
  let pt;
  e[85] !== He || e[86] !== Je || e[87] !== it || e[88] !== ze.context ? (pt = ze.context ? h9(Cs, {
    content: h9(to, {
      subtitle: it !== void 0 ? `${it} tokens` : void 0,
      title: `${Je} context used`
    }),
    placement: "top",
    children: He
  }) : null, e[85] = He, e[86] = Je, e[87] = it, e[88] = ze.context, e[89] = pt) : pt = e[89];
  let mt;
  e[90] !== gt || e[91] !== pt ? (mt = jWi("div", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1qab1bc glass-euugli glass-jl7jj",
    "data-glide": "end",
    children: [gt, pt]
  }), e[90] = gt, e[91] = pt, e[92] = mt) : mt = e[92];
  let bt;
  return e[93] !== Ne || e[94] !== tt || e[95] !== ot || e[96] !== mt ? (bt = jWi("div", {
    className: Ne,
    "data-compact": tt,
    children: [ot, mt]
  }), e[93] = Ne, e[94] = tt, e[95] = ot, e[96] = mt, e[97] = bt) : bt = e[97], bt;
}
function BzT(t) {
  return t?.data.subagentInfo?.forkedFromComposerId?.trim();
}
function UzT(t) {
  try {
    return t.getModelConfig("composer").modelName;
  } catch {
    return "";
  }
}
function jzT() {}
function $zT(t) {
  return t?.branchName?.trim() || void 0;
}
var N3c,
  L3c = L({
    "glass-chat-status-bar.react.js"() {
      "use strict";

      E(), Rt(), mp(), jx(), S_(), Sd(), Ptn(), ul(), vb(), i1(), qf(), zd(), Bh(), o6(), pu(), GG(), kd(), Yn(), zf(), MAt(), JX(), kme(), fDc(), RR(), IL(), mm(), IV_(), Kie(), LqT(), rzT(), CzT(), IzT(), AzT(), MzT(), bT(), H7i(), N3c = {
        contextButton: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          kzqmXN: "glass-1f0ij18",
          kZKoxP: "glass-rar8zy",
          k7Eaqz: "glass-12jfd30",
          ks0D6T: "glass-2z2n16",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kOIVth: "glass-xhr3t",
          kjj79g: "glass-l56j7k",
          $$css: !0
        },
        compactHidden: {
          k1xSpc: "glass-1s85apg",
          $$css: !0
        }
      };
    }
  });
import { c as O3c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HzT } from "./react-runtime/react/esm-index-production.js";
import { jsx as HHs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function WzT(t) {
  const e = O3c(22),
    {
      apiTitle: n,
      autoTitle: i,
      collapsed: r,
      displayMode: s,
      onUsageCardOpen: o,
      services: a,
      usageDataService: l
    } = t,
    c = r === void 0 ? !1 : r;
  let u, d;
  e[0] !== l ? (u = () => (l.addConsumer(), l.refetch(), () => l.removeConsumer()), d = [l], e[0] = l, e[1] = u, e[2] = d) : (u = e[1], d = e[2]), HzT(u, d);
  const h = zl(l, GzT);
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-h8yej3 glass-2lah0s glass-b3r6kr glass-18wx58x glass-1hc1fzr glass-psqcfj glass-16gg8jk glass-ir186z"
    },
    1: {
      className: "glass-h8yej3 glass-2lah0s glass-b3r6kr glass-18wx58x glass-psqcfj glass-16gg8jk glass-ir186z glass-lshs6z glass-g01cxk"
    }
  }, e[3] = p) : p = e[3];
  const f = `glass-composer-usage-status-bar-mount ${p[!!c << 0].className}`;
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    display: "flex",
    minHeight: 1,
    width: "100%"
  }, e[4] = g) : g = e[4];
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    maxWidth: "100%",
    width: "100%"
  }, e[5] = _) : _ = e[5];
  let b;
  e[6] !== n || e[7] !== i || e[8] !== s || e[9] !== o || e[10] !== a || e[11] !== h.autoBucketModels || e[12] !== h.autoModelSelectedDisplayMessage || e[13] !== h.displayMessage || e[14] !== h.namedModelSelectedDisplayMessage || e[15] !== h.planUsage || e[16] !== h.spendLimitUsage || e[17] !== h.usageDisplayEnabled ? (b = HHs(l8g, {
    apiTitle: n,
    autoBucketModels: h.autoBucketModels,
    autoModelSelectedDisplayMessage: h.autoModelSelectedDisplayMessage,
    autoTitle: i,
    displayMessage: h.displayMessage,
    displayMode: s,
    namedModelSelectedDisplayMessage: h.namedModelSelectedDisplayMessage,
    onGlassCardOpen: o,
    planUsage: h.planUsage,
    rootStyle: _,
    services: a,
    spendLimitUsage: h.spendLimitUsage,
    usageDisplayEnabled: h.usageDisplayEnabled,
    variant: "glass"
  }), e[6] = n, e[7] = i, e[8] = s, e[9] = o, e[10] = a, e[11] = h.autoBucketModels, e[12] = h.autoModelSelectedDisplayMessage, e[13] = h.displayMessage, e[14] = h.namedModelSelectedDisplayMessage, e[15] = h.planUsage, e[16] = h.spendLimitUsage, e[17] = h.usageDisplayEnabled, e[18] = b) : b = e[18];
  let y;
  return e[19] !== f || e[20] !== b ? (y = HHs("div", {
    className: f,
    style: g,
    children: b
  }), e[19] = f, e[20] = b, e[21] = y) : y = e[21], y;
}
function GzT(t) {
  return {
    autoBucketModels: t.autoBucketModels(),
    autoModelSelectedDisplayMessage: t.autoModelSelectedDisplayMessage(),
    displayMessage: t.displayMessage(),
    namedModelSelectedDisplayMessage: t.namedModelSelectedDisplayMessage(),
    planUsage: t.planUsage(),
    spendLimitUsage: t.spendLimitUsage(),
    usageDisplayEnabled: t.usageDisplayEnabled()
  };
}
function qzT(t) {
  const e = O3c(17),
    {
      workspace: n,
      collapsed: i,
      onUsageCardOpen: r
    } = t,
    s = Qe(RV),
    o = ji(n, LE),
    a = Qe(ts),
    l = ji(n, iv),
    c = ji(n, Om),
    u = Qe(ia),
    d = ji(n, Vu),
    h = Qe(Y_),
    p = Qe(v$),
    [f] = Xgc(n, xfn, "auto"),
    g = DR("auto_spillover_ui_config", "autoTitle"),
    _ = DR("auto_spillover_ui_config", "apiTitle");
  let b;
  e[0] !== o || e[1] !== a || e[2] !== l || e[3] !== c || e[4] !== u || e[5] !== d || e[6] !== h || e[7] !== p ? (b = {
    aiSettingsService: o,
    cursorAuthenticationService: a,
    hoverService: l,
    modelConfigService: c,
    reactiveStorageService: u,
    storageService: d,
    uiOverlayService: h,
    usageLimitPolicyStatusService: p
  }, e[0] = o, e[1] = a, e[2] = l, e[3] = c, e[4] = u, e[5] = d, e[6] = h, e[7] = p, e[8] = b) : b = e[8];
  const y = b;
  let S;
  return e[9] !== _ || e[10] !== g || e[11] !== i || e[12] !== f || e[13] !== r || e[14] !== y || e[15] !== s ? (S = HHs(WzT, {
    apiTitle: _,
    autoTitle: g,
    collapsed: i,
    displayMode: f,
    onUsageCardOpen: r,
    services: y,
    usageDataService: s
  }), e[9] = _, e[10] = g, e[11] = i, e[12] = f, e[13] = r, e[14] = y, e[15] = s, e[16] = S) : S = e[16], S;
}
function zzT(t) {
  const e = O3c(7),
    {
      workspace: n,
      collapsed: i,
      onUsageCardOpen: r
    } = t;
  let s;
  e[0] !== n ? (s = p8_(n), e[0] = n, e[1] = s) : s = e[1];
  let o;
  return e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== n ? (o = HHs(qzT, {
    collapsed: i,
    onUsageCardOpen: r,
    workspace: n
  }, s), e[2] = i, e[3] = r, e[4] = s, e[5] = n, e[6] = o) : o = e[6], o;
}
var VzT = L({
  "glass-composer-usage-status-bar-mount.react.js"() {
    "use strict";

    E(), ba(), f1(), Ja(), u8g(), xie(), pG(), NA(), Rs(), qf(), Yy(), G8i(), y7(), Yn(), zf(), fu(), f8_();
  }
});
import { useEffect as KzT, useState as dY_ } from "./react-runtime/react/esm-index-production.js";
function YzT(t) {
  const {
      agentId: e,
      commandService: n,
      enabled: i,
      fileService: r,
      isProjectStore: s,
      workspaceContextService: o
    } = t,
    [a, l] = dY_(() => ({
      agentId: e,
      commandService: n,
      enabled: i,
      fileService: r,
      generation: 0,
      isProjectStore: s,
      workspaceContextService: o
    }));
  let c = a;
  (a.agentId !== e || a.commandService !== n || a.enabled !== i || a.fileService !== r || a.isProjectStore !== s || a.workspaceContextService !== o) && (c = {
    agentId: e,
    commandService: n,
    enabled: i,
    fileService: r,
    generation: a.generation + 1,
    isProjectStore: s,
    workspaceContextService: o
  }, l(c));
  const [u, d] = dY_(() => ({
    subscriptionGeneration: -1,
    brief: void 0
  }));
  return KzT(() => {
    if (!c.enabled) return;
    const h = XzT({
      agentId: c.agentId,
      commandService: c.commandService,
      fileService: c.fileService,
      isProjectStore: c.isProjectStore,
      workspaceContextService: c.workspaceContextService,
      onChange: p => d({
        subscriptionGeneration: c.generation,
        brief: p
      })
    });
    return () => h.dispose();
  }, [c]), i ? u.subscriptionGeneration !== c.generation ? {
    kind: "loading"
  } : {
    kind: "resolved",
    brief: u.brief
  } : {
    kind: "resolved",
    brief: void 0
  };
}
function XzT(t) {
  const {
      agentId: e,
      commandService: n,
      fileService: i,
      isProjectStore: r,
      onChange: s,
      workspaceContextService: o
    } = t,
    a = new Pt();
  let l = 0,
    c = 0,
    u = 0,
    d = !1,
    h;
  const p = a.add(new Wu(() => {
      h !== void 0 && f(h);
    }, F3c)),
    f = async y => {
      const S = ++l;
      p.cancel();
      try {
        const k = await vKw({
          agentScopePath: y,
          fileService: i,
          workspaceContextService: o
        });
        !a.isDisposed && S === l && (u = 0, s(k));
      } catch {
        !a.isDisposed && S === l && (s(void 0), u < B3c && (u += 1, p.schedule()));
      }
    },
    g = a.add(new Wu(b, F3c));
  function _() {
    a.isDisposed || (d || (d = !0, s(void 0)), c < B3c && g.schedule());
  }
  function b() {
    c += 1, n.executeCommand(vti, {
      agentId: e,
      mount: "peer",
      isProjectStore: r === !0,
      awaitInitialRound: !1
    }).then(y => {
      if (a.isDisposed) return;
      const S = y?.scopes.find(A => A.scope === "agent")?.path;
      if (S === void 0) {
        _();
        return;
      }
      h = S;
      const k = o.resolveRelativePath(S),
        w = js(k, m5n),
        T = js(k, fBi),
        I = a.add(i.createWatcher(k, {
          recursive: !1,
          excludes: [],
          filter: 14
        }));
      a.add(I.onDidChange(A => {
        (A.affects(w) || A.affects(T)) && f(S);
      })), f(S);
    }).catch(_);
  }
  return b(), a;
}
var F3c,
  B3c,
  QzT = L({
    "useAgentStoreTasksBrief.react.js"() {
      "use strict";

      E(), _a(), Xn(), Ve(), Rr(), gBi(), F3c = 4e3, B3c = 75;
    }
  });
import { c as hY_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ZzT } from "./react-runtime/react/esm-index-production.js";
function pY_() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function mY_() {
  const t = Qe(i0),
    e = Qe(oa),
    n = Qe(BC),
    i = Qe(no),
    r = Qe(Lc);
  return ZzT(async (s, o) => {
    const a = o === void 0 ? void 0 : {
      icon: o.icon,
      colorId: o.colorId
    };
    if (s.source === "cloud") {
      a === void 0 ? n.clearCloudAgentAppearance(s.id) : n.updateCloudAgentAppearance(s.id, a);
      return;
    }
    if (s.source !== "local") return;
    const l = f => {
        try {
          var g = pY_();
          s.projectAppearance?.set(f), g.u(e.getAgent(s.id))?.composerDataHandle.setData("projectAppearance", f);
        } catch (_) {
          g.e = _;
        } finally {
          g.d();
        }
      },
      c = j7n.get(s.id),
      u = c?.tail ?? Promise.resolve(s.projectAppearance?.value),
      d = (c?.sequence ?? 0) + 1,
      h = () => j7n.get(s.id)?.sequence === d;
    l(a);
    const p = u.then(async f => {
      if (!h()) return f;
      try {
        try {
          var g = pY_();
          const _ = g.u(await t.createWorkspaceReference(s.environment.value, Oc.Composer)),
            b = t9(_.object, Vu),
            y = async S => {
              await i.updateComposerDataAsync(s.id, k => k("projectAppearance", S)), i.setAllComposersData("allComposers", k => k.composerId === s.id, {
                projectAppearance: S
              }), await i.saveComposers();
            };
          try {
            await y(a);
          } catch (S) {
            return r.error("[AgentAppearance] Failed to save appearance:", S), h() && (l(f), await y(f).catch(k => {
              r.error("[AgentAppearance] Failed to roll back appearance:", k);
            })), f;
          }
          return await b.flush().catch(S => {
            r.error("[AgentAppearance] Failed to flush appearance:", S);
          }), a;
        } catch (_) {
          g.e = _;
        } finally {
          g.d();
        }
      } catch (_) {
        return r.error("[AgentAppearance] Failed to save appearance:", _), h() && l(f), f;
      }
    });
    j7n.set(s.id, {
      sequence: d,
      tail: p
    });
    try {
      await p;
    } finally {
      j7n.get(s.id)?.tail === p && j7n.delete(s.id);
    }
  }, [e, n, i, r, t]);
}
function U3c() {
  const t = hY_(2),
    e = mY_();
  let n;
  return t[0] !== e ? (n = (i, r) => e(i, r), t[0] = e, t[1] = n) : n = t[1], n;
}
function JzT() {
  const t = hY_(2),
    e = mY_();
  let n;
  return t[0] !== e ? (n = i => upc(i) ? e(i, void 0) : Promise.resolve(), t[0] = e, t[1] = n) : n = t[1], n;
}
var j7n,
  fY_ = L({
    "use-agent-appearance-action.react.js"() {
      "use strict";

      E(), Hl(), ul(), vT(), zd(), Cu(), fu(), gtn(), Yn(), j7n = new Map();
    }
  });
import { c as WHs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as gY_ } from "./react-runtime/react/esm-index-production.js";
function GHs(t) {
  const e = WHs(4),
    n = Gm(t?.sharedProjectRootId),
    i = Gm(t?.nameLocked);
  let r;
  return e[0] !== t || e[1] !== i || e[2] !== n ? (r = t !== void 0 && yB_({
    id: t.id,
    sharedProjectRootId: n,
    isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember,
    nameLocked: i
  }), e[0] = t, e[1] = i, e[2] = n, e[3] = r) : r = e[3], r;
}
function vY_(t) {
  const e = WHs(4),
    n = Gm(t?.sharedProjectRootId),
    i = Gm(t?.appearanceLocked);
  let r;
  return e[0] !== i || e[1] !== t || e[2] !== n ? (r = t !== void 0 && EIT({
    sharedProjectRootId: n,
    isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember,
    appearanceLocked: i
  }), e[0] = i, e[1] = t, e[2] = n, e[3] = r) : r = e[3], r;
}
function eVT(t) {
  const e = WHs(6);
  let n;
  e[0] !== t ? (n = l => {
    const c = t.flatMap(u => [...(u.sharedProjectRootId === void 0 ? [] : [u.sharedProjectRootId.onChange(l)]), ...(u.nameLocked === void 0 ? [] : [u.nameLocked.onChange(l)])]);
    return () => x1(...c);
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t.filter(ijs).map(tVT).join(`
`), e[2] = t, e[3] = r) : r = e[3];
  const s = r,
    o = gY_(i, s, s);
  let a;
  return e[4] !== o ? (a = new Set(o === "" ? [] : o.split(`
`)), e[4] = o, e[5] = a) : a = e[5], a;
}
function tVT(t) {
  return t.id;
}