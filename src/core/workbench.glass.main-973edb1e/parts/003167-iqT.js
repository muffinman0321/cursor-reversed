function iqT(t) {
  return t.id;
}
function rqT(t) {
  return t.id;
}
var SK_,
  kK_,
  wK_,
  sqT = L({
    "placement-submenus.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Kie(), HGT(), R7n(), MHs(), SK_ = "server", kK_ = "folder", wK_ = "plug-slash";
    }
  });
import { c as oqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as aqT } from "./react-runtime/react/esm-index-production.js";
function lqT() {
  return yb("glass_projects_allowed_machines_footer_new_worker", CK_);
}
function cqT(t, e) {
  const n = oqT(7),
    i = XPt(),
    r = Qe(N3i),
    s = Qe(P7n);
  let o;
  n[0] !== r ? (o = h => {
    const p = r.onDidRegisterProvider(h);
    return () => p.dispose();
  }, n[0] = r, n[1] = o) : o = n[1];
  let a;
  n[2] !== r ? (a = () => r.hasProvider(), n[2] = r, n[3] = a) : a = n[3];
  const l = aqT(o, a);
  let c;
  n[4] !== s || n[5] !== t ? (c = () => {
    s.pickAndAddFolder(t).catch(Sr);
  }, n[4] = s, n[5] = t, n[6] = c) : c = n[6];
  const u = c;
  return e && i.remoteControlAvailable !== !1 && l ? u : void 0;
}
var CK_,
  uqT = L({
    "use-add-folder.react.js"() {
      "use strict";

      E(), bi(), Q1s(), pu(), Yn(), BWi(), QPt(), CK_ = !0;
    }
  });
function dqT(t) {
  const e = [];
  for (const {
    callId: n,
    toolCall: i
  } of t) {
    if (i?.tool.case !== "askQuestionToolCall") continue;
    const r = DAs(i, {
      callId: n
    });
    if (r.case !== "askQuestionToolCall") continue;
    const s = OAs(r);
    s !== void 0 && pvv({
      request: s,
      vm: r
    })?.state === "allowed" && e.push(n);
  }
  return e.length === 0 ? DHs : e.sort();
}
function hqT(t) {
  if (!t) return DHs;
  const e = t.data,
    n = e.fullConversationHeadersOnly ?? [];
  n[g4];
  const i = Jc(n);
  if (i.length === 0) return DHs;
  const r = e.conversationMap,
    s = ws(() => {
      const l = [];
      for (const c of i) {
        const u = c.grouping?.toolFormerTool;
        u !== void 0 && u !== St.ASK_QUESTION || (u === St.ASK_QUESTION || r[c.bubbleId]?.toolFormerData?.tool === St.ASK_QUESTION) && l.push(c.bubbleId);
      }
      return l;
    }),
    o = i[i.length - 1].bubbleId;
  s.includes(o) || r[o]?.toolFormerData?.toolCall;
  const a = [];
  for (const l of s) {
    const c = r[l]?.toolFormerData;
    if (c === void 0) {
      r[g4];
      continue;
    }
    a.push({
      callId: c.toolCallId ?? l,
      toolCall: c.toolCall
    });
  }
  return dqT(a);
}
var DHs,
  pqT = L({
    "allowed-placement-decisions.js"() {
      "use strict";

      E(), _i(), D1(), Lu(), mvv(), LAs(), FAs(), DHs = [];
    }
  });
import { c as mqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as TK_, useRef as EK_, useState as fqT, useSyncExternalStore as gqT } from "./react-runtime/react/esm-index-production.js";
function vqT(t) {
  const e = mqT(44),
    {
      projectRootAgentId: n,
      agentWorkspace: i,
      composerDataHandle: r
    } = t,
    s = Qe(P7n),
    o = Qe($C),
    a = FX(i, el);
  let l, c;
  e[0] !== s || e[1] !== n ? (l = () => {
    const Y = s.acquire(n);
    return () => Y.dispose();
  }, c = [s, n], e[0] = s, e[1] = n, e[2] = l, e[3] = c) : (l = e[2], c = e[3]), TK_(l, c);
  let u;
  e[4] !== s || e[5] !== n ? (u = Y => {
    const Q = s.onDidChange(X => {
      X === n && Y();
    });
    return () => Q.dispose();
  }, e[4] = s, e[5] = n, e[6] = u) : u = e[6];
  let d;
  e[7] !== s || e[8] !== n ? (d = () => s.getSnapshot(n), e[7] = s, e[8] = n, e[9] = d) : d = e[9];
  const h = gqT(u, d);
  let p;
  e[10] !== s || e[11] !== n ? (p = () => s.refetch(n), e[10] = s, e[11] = n, e[12] = p) : p = e[12];
  const f = p;
  let g;
  e[13] !== s ? (g = Y => s.searchEnvironmentCandidates(Y), e[13] = s, e[14] = g) : g = e[14];
  const _ = g,
    b = O2(r, hqT),
    y = EK_(void 0);
  let S, k;
  e[15] !== b || e[16] !== n || e[17] !== f ? (S = () => {
    const Y = y.current;
    if (Y === void 0 || Y.rootId !== n) {
      y.current = {
        rootId: n,
        ids: new Set(b)
      };
      return;
    }
    const Q = Y.ids.size;
    for (const X of b) Y.ids.add(X);
    Y.ids.size > Q && f();
  }, k = [b, n, f], e[15] = b, e[16] = n, e[17] = f, e[18] = S, e[19] = k) : (S = e[18], k = e[19]), TK_(S, k);
  const [w, T] = fqT(void 0);
  w !== void 0 && h.kind !== "ready" && T(void 0);
  const I = w !== void 0,
    A = h.kind === "ready" ? h.rows : AK_;
  let P;
  e[20] !== w || e[21] !== A ? (P = w === void 0 ? A : mGT(A, w), e[20] = w, e[21] = A, e[22] = P) : P = e[22];
  const M = P;
  let N;
  e[23] !== s || e[24] !== n || e[25] !== f ? (N = Y => {
    if (!Y) {
      T(void 0);
      return;
    }
    const Q = s.getSnapshot(n);
    T(Q.kind === "ready" ? Q.rows.map(_qT) : []), f();
  }, e[23] = s, e[24] = n, e[25] = f, e[26] = N) : N = e[26];
  const O = N,
    U = I ? IK_ : xK_,
    j = I || h.kind === "loading";
  let $;
  e[27] !== o || e[28] !== f || e[29] !== U || e[30] !== j ? ($ = {
    hostService: o,
    tick: f,
    intervalMs: U,
    enabled: j
  }, e[27] = o, e[28] = f, e[29] = U, e[30] = j, e[31] = $) : $ = e[31], CJt($);
  let H;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (H = new WeakSet(), e[32] = H) : H = e[32];
  const W = EK_(H);
  let z;
  e[33] !== a || e[34] !== s || e[35] !== n ? (z = (Y, Q) => {
    const X = s.select(n, Y, Q);
    W.current.has(X) || (W.current.add(X), X.catch(ee => {
      Ra(ee) || a.error(D("glass.allowedMachines.updateFailed", "Could not update allowed machines. Please try again."));
    }));
  }, e[33] = a, e[34] = s, e[35] = n, e[36] = z) : z = e[36];
  const K = z;
  let G;
  return e[37] !== M || e[38] !== O || e[39] !== I || e[40] !== _ || e[41] !== K || e[42] !== h ? (G = {
    snapshot: h,
    menuRows: M,
    open: I,
    onOpenChange: O,
    select: K,
    searchEnvironmentCandidates: _
  }, e[37] = M, e[38] = O, e[39] = I, e[40] = _, e[41] = K, e[42] = h, e[43] = G) : G = e[43], G;
}
function _qT(t) {
  return t.id;
}
var IK_,
  xK_,
  AK_,
  bqT = L({
    "use-allowed-machines.react.js"() {
      "use strict";

      E(), bi(), Lt(), TJt(), Yn(), zf(), BWi(), ux(), xc(), pqT(), R7n(), IK_ = 15e3, xK_ = 6e4, AK_ = [];
    }
  });
import { c as yqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as RK_, useState as PK_ } from "./react-runtime/react/esm-index-production.js";
function SqT(t) {
  const e = yqT(7),
    {
      open: n,
      search: i,
      runSearch: r
    } = t,
    [s, o] = PK_("");
  !n && s !== "" && o("");
  const a = s.trim(),
    [l, c] = PK_("");
  a.length === 0 && l.length > 0 && c(""), RK_(() => {
    if (a.length === 0) return;
    const f = setTimeout(() => c(a), JFs);
    return () => clearTimeout(f);
  }, [a]);
  let u, d;
  e[0] !== l || e[1] !== r ? (u = () => {
    r(l);
  }, d = [l, r], e[0] = l, e[1] = r, e[2] = u, e[3] = d) : (u = e[2], d = e[3]), RK_(u, d);
  const h = kqT(a, l, i);
  let p;
  return e[4] !== s || e[5] !== h ? (p = {
    query: s,
    setQuery: o,
    state: h
  }, e[4] = s, e[5] = h, e[6] = p) : p = e[6], p;
}
function kqT(t, e, n) {
  if (t.length === 0) return "idle";
  const i = n?.query === e ? n : void 0;
  return D_c({
    liveSearchQuery: t,
    debouncedSearchQuery: e,
    searchPending: i === void 0 || i.status === "pending"
  }) ? "searching" : i?.status === "failed" ? "failed" : "answered";
}
var wqT = L({
  "use-environment-search.react.js"() {
    "use strict";

    E(), qPt();
  }
});
import { c as MK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as DK_ } from "./react-runtime/react/esm-index-production.js";
function CqT(t) {
  const e = MK_(5),
    n = Qe(P7n);
  let i;
  e[0] !== n ? (i = o => {
    const a = n.onDidChangeRecordedWorkers(o),
      l = n.acquireRecordedWorkers();
    return () => {
      l.dispose(), a.dispose();
    };
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== t || e[3] !== n ? (s = () => t ? n.getRecordedWorkerIds() : NK_, e[2] = t, e[3] = n, e[4] = s) : s = e[4], DK_(t ? r : LK_, s);
}
function TqT(t) {
  const e = MK_(10),
    {
      includeRecordedWorkers: n
    } = t,
    i = Qe(tg),
    r = CqT(n);
  let s;
  e[0] !== i ? (s = d => {
    const h = i.onDidChangeMetadata(d);
    return () => h.dispose();
  }, e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r || e[3] !== i ? (o = () => uGT(i.getAllMetadata(), r).join(`
`), e[2] = r, e[3] = i, e[4] = o) : o = e[4];
  const a = DK_(s, o);
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = UX(), e[5] = l) : l = e[5];
  let c;
  e[6] !== a ? (c = new Set(a.split(`
`).filter(xV_)), e[6] = a, e[7] = c) : c = e[7];
  let u;
  return e[8] !== c ? (u = {
    name: l,
    workerIds: c
  }, e[8] = c, e[9] = u) : u = e[9], u;
}
var NK_,
  LK_,
  EqT = L({
    "use-this-machine-workers.react.js"() {
      "use strict";

      E(), Bh(), Yn(), BWi(), Kie(), R7n(), NK_ = [], LK_ = () => () => {};
    }
  });
import { c as IqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as L7n, jsxs as C3c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xqT(t) {
  const e = IqT(76),
    {
      projectRootAgentId: n,
      agentWorkspace: i,
      composerDataHandle: r,
      fallback: s
    } = t;
  let o;
  e[0] !== i || e[1] !== r || e[2] !== n ? (o = {
    projectRootAgentId: n,
    agentWorkspace: i,
    composerDataHandle: r
  }, e[0] = i, e[1] = r, e[2] = n, e[3] = o) : o = e[3];
  const {
      snapshot: a,
      menuRows: l,
      open: c,
      onOpenChange: u,
      select: d,
      searchEnvironmentCandidates: h
    } = vqT(o),
    p = Qe($1),
    f = Qe(P7n);
  let g;
  e[4] !== p || e[5] !== c ? (g = {
    cloudEnvService: p,
    enabled: c
  }, e[4] = p, e[5] = c, e[6] = g) : g = e[6];
  const _ = Ic_(g),
    b = a.kind === "ready" ? a.environmentCandidates : "unloaded",
    y = a.kind === "ready" ? a.environmentSearch : void 0;
  let S;
  e[7] !== c || e[8] !== h || e[9] !== y ? (S = {
    open: c,
    search: y,
    runSearch: h
  }, e[7] = c, e[8] = h, e[9] = y, e[10] = S) : S = e[10];
  const k = SqT(S),
    w = lqT(),
    T = cqT(n, w),
    I = a.kind === "ready" ? a.pendingFolders : FK_;
  let A;
  e[11] !== w ? (A = {
    includeRecordedWorkers: w
  }, e[11] = w, e[12] = A) : A = e[12];
  const P = TqT(A);
  let M;
  e[13] !== l ? (M = new Map(l.map(NqT)), e[13] = l, e[14] = M) : M = e[14];
  const N = M;
  let O;
  if (e[15] !== l) {
    const {
      machines: we,
      pools: $e,
      environments: Le,
      repos: qe
    } = v3c(l);
    O = {
      machineRows: [...we, ...$e],
      environmentRows: [...Le, ...qe]
    }, e[15] = l, e[16] = O;
  } else O = e[16];
  const {
    machineRows: U,
    environmentRows: j
  } = O;
  let $;
  e[17] !== U ? ($ = U.filter(DqT).map(MqT), e[17] = U, e[18] = $) : $ = e[18];
  const H = $;
  let W;
  e[19] !== j ? (W = j.filter(PqT).map(RqT), e[19] = j, e[20] = W) : W = e[20];
  const z = W;
  let K;
  e[21] !== d ? (K = we => d(we, AqT), e[21] = d, e[22] = K) : K = e[22];
  const G = K;
  let Y;
  e[23] !== d ? (Y = we => d(we, g3c), e[23] = d, e[24] = Y) : Y = e[24];
  const Q = Y;
  let X;
  e[25] !== T || e[26] !== u ? (X = T === void 0 ? void 0 : we => {
    we.preventDefault(), u(!1), T();
  }, e[25] = T, e[26] = u, e[27] = X) : X = e[27];
  const te = KGT(U, N, P, I, X),
    ie = eqT(j, N, b, k.state);
  let re;
  e[28] !== b || e[29] !== u || e[30] !== f || e[31] !== _ ? (re = (we, $e) => {
    if (!we && $e.reason === "item-press") {
      $e.cancel();
      return;
    }
    we && b === "failed" && _(), we && f.refreshRecordedWorkersWhenIdle(), u(we);
  }, e[28] = b, e[29] = u, e[30] = f, e[31] = _, e[32] = re) : re = e[32];
  const se = re;
  if (a.kind === "hidden") return s;
  let oe, le;
  e[33] !== a.kind || e[34] !== a.rows || e[35] !== P ? (oe = dGT(a.kind === "ready" ? a.rows : [], P), le = hGT(oe), e[33] = a.kind, e[34] = a.rows, e[35] = P, e[36] = oe, e[37] = le) : (oe = e[36], le = e[37]);
  const ce = le,
    ae = a.kind === "loading";
  let de;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (de = [NHs.button, NHs.environmentButton], e[38] = de) : de = e[38];
  let ue;
  e[39] !== ce.icon || e[40] !== ce.text ? (ue = L7n(DGT, {
    icon: ce.icon,
    text: ce.text
  }), e[39] = ce.icon, e[40] = ce.text, e[41] = ue) : ue = e[41];
  let pe;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (pe = L7n($t, {
    "aria-hidden": "true",
    name: "chevron-down",
    rootStyle: NHs.icon,
    size: "sm"
  }), e[42] = pe) : pe = e[42];
  let me;
  e[43] !== ce.ariaLabel || e[44] !== ae || e[45] !== ue ? (me = C3c(Fn, {
    align: "left",
    "aria-label": ce.ariaLabel,
    disabled: ae,
    rootStyle: de,
    size: "sm",
    tone: "secondary",
    variant: "text",
    children: [ue, pe]
  }), e[43] = ce.ariaLabel, e[44] = ae, e[45] = ue, e[46] = me) : me = e[46];
  const fe = me;
  if (a.kind === "loading") return fe;
  let be;
  e[47] !== fe ? (be = L7n(Ua.Trigger, {
    children: fe
  }), e[47] = fe, e[48] = be) : be = e[48];
  let ge;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (ge = D("glass.allowedMachines.runOnMenuLabel", "Run on"), e[49] = ge) : ge = e[49];
  let _e;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (_e = D("glass.allowedMachines.environmentsMenu", "Environments"), e[50] = _e) : _e = e[50];
  const Ee = k.setQuery;
  let ye;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (ye = D("glass.allowedMachines.searchEnvironmentsPlaceholder", "Search environments"), e[51] = ye) : ye = e[51];
  let Te;
  e[52] !== z || e[53] !== k.query || e[54] !== k.setQuery || e[55] !== ie || e[56] !== c || e[57] !== Q || e[58] !== oe.environments ? (Te = L7n(hK_, {
    ...ie,
    icon: RHs,
    label: _e,
    onQueryChange: Ee,
    onSelectedChange: Q,
    parentOpen: c,
    placeholder: ye,
    query: k.query,
    selectedIds: z,
    trailing: oe.environments,
    value: E3c
  }), e[52] = z, e[53] = k.query, e[54] = k.setQuery, e[55] = ie, e[56] = c, e[57] = Q, e[58] = oe.environments, e[59] = Te) : Te = e[59];
  let Ce;
  e[60] === Symbol.for("react.memo_cache_sentinel") ? (Ce = D("glass.allowedMachines.machinesMenu", "Machines"), e[60] = Ce) : Ce = e[60];
  let De;
  e[61] === Symbol.for("react.memo_cache_sentinel") ? (De = D("glass.allowedMachines.searchPlaceholder", "Search machines and pools"), e[61] = De) : De = e[61];
  let Re;
  e[62] !== H || e[63] !== te || e[64] !== c || e[65] !== G || e[66] !== oe.machines ? (Re = L7n(hK_, {
    ...te,
    icon: gBe,
    label: Ce,
    onSelectedChange: G,
    parentOpen: c,
    placeholder: De,
    selectedIds: H,
    trailing: oe.machines,
    value: T3c
  }), e[62] = H, e[63] = te, e[64] = c, e[65] = G, e[66] = oe.machines, e[67] = Re) : Re = e[67];
  let Me;
  e[68] !== Te || e[69] !== Re ? (Me = L7n(Ua.Content, {
    "aria-label": ge,
    maxWidth: fLs,
    minWidth: vYe,
    placement: "top-start",
    children: C3c(Ua.List, {
      children: [Te, Re]
    })
  }), e[68] = Te, e[69] = Re, e[70] = Me) : Me = e[70];
  let Fe;
  return e[71] !== se || e[72] !== c || e[73] !== be || e[74] !== Me ? (Fe = C3c(Ua.Root, {
    items: OK_,
    mode: "action",
    onOpenChange: se,
    open: c,
    children: [be, Me]
  }), e[71] = se, e[72] = c, e[73] = be, e[74] = Me, e[75] = Fe) : Fe = e[75], Fe;
}
function AqT(t) {
  return !g3c(t);
}
function RqT(t) {
  return t.id;
}
function PqT(t) {
  return t.allowed;
}
function MqT(t) {
  return t.id;
}
function DqT(t) {
  return t.allowed;
}
function NqT(t) {
  return [t.id, t];
}
var T3c,
  E3c,
  OK_,
  FK_,
  NHs,
  LqT = L({
    "allowed-machines-segment.react.js"() {
      "use strict";

      E(), Rt(), Lt(), xS(), Xx(), qPt(), Yn(), BWi(), Kie(), UGT(), R7n(), sqT(), MHs(), uqT(), bqT(), wqT(), EqT(), T3c = "machines", E3c = "environments", OK_ = [E3c, T3c], FK_ = [], NHs = {
        button: {
          k7Eaqz: "glass-euugli",
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        environmentButton: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          ks0D6T: "glass-1f9l0c1",
          $$css: !0
        },
        icon: {
          kmuXW: "glass-2lah0s",
          k71WvV: "glass-13hu3r4",
          $$css: !0
        }
      };
    }
  });
import { c as OqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FqT(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "string");
}
function BqT(t) {
  const e = OqT(15),
    {
      agentStableId: n,
      currentBranch: i,
      isCurrentBranchUnassociated: r
    } = t,
    s = jh(Vu);
  let o;
  e[0] !== n ? (o = Tx0(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== a || e[3] !== s ? (l = {
    storageService: s,
    key: a,
    scope: qo.APPLICATION,
    target: qg.MACHINE,
    defaultValue: BK_,
    decode: FqT
  }, e[2] = a, e[3] = s, e[4] = l) : l = e[4];
  const [c, u] = KJ(l);
  let d, h;
  e[5] !== i || e[6] !== c ? (d = xFn(i), h = d !== void 0 && c.includes(d), e[5] = i, e[6] = c, e[7] = d, e[8] = h) : (d = e[7], h = e[8]);
  const p = h;
  let f;
  e[9] !== d || e[10] !== u ? (f = () => {
    d !== void 0 && u(y => y.includes(d) ? y : [...y, d].slice(-UK_));
  }, e[9] = d, e[10] = u, e[11] = f) : f = e[11];
  const g = f,
    _ = r && !p;
  let b;
  return e[12] !== g || e[13] !== _ ? (b = {
    showWarning: _,
    ignoreWarning: g
  }, e[12] = g, e[13] = _, e[14] = b) : b = e[14], b;
}
var BK_,
  UK_,
  UqT = L({
    "use-branch-unassociated-warning.react.js"() {
      "use strict";

      E(), $Te(), F_(), fu(), K6s(), Yn(), BK_ = [], UK_ = 50;
    }
  });
function jK_({
  branches: t,
  providerQuery: e,
  searchQuery: n
}) {
  if (!n) return t;
  const i = Jyk(t, n, s => s.name);
  return e !== n ? i.slice(0, xus) : i;
}
var $K_ = L({
  "branch-selector-search.js"() {
    "use strict";

    E(), zo(), Bxf();
  }
});
function HK_(t) {
  const e = t.trim();
  return e ? LWm(e) ? void 0 : "Enter a valid Git branch name" : "Enter a branch name";
}
function WK_(t) {
  switch (t.kind) {
    case "branch":
      return t.branch.name;
    case "create":
      return t.branchName ? `Create ${t.branchName}` : "Create Branch";
    case "load-more":
      return "Load more";
    case "progress":
      return t.label;
    default:
      return t;
  }
}
function jqT({
  agentBranches: t,
  branchOptions: e,
  currentBranchName: n,
  searchQuery: i
}) {
  const r = Hpc(i),
    s = e?.query === i && !e.isLoading && !e.isLoadingMore,
    a = !(r !== void 0 && (Wpc(n, i) || t.some(u => Wpc(u.branchName, i)) || (e?.branches.some(u => Wpc(u.name, i)) ?? !1))) && HK_(i) === void 0,
    l = s && a ? i : void 0;
  return {
    kind: "create",
    branchName: l,
    prefillCandidate: !l && a ? i : void 0
  };
}
function $qT({
  agentBranches: t,
  branchOptions: e,
  currentBranchName: n
}) {
  if (!e) return;
  const i = new Map(),
    r = s => {
      const o = xFn(s.name);
      o !== void 0 && !i.has(o) && i.set(o, s);
    };
  n && r({
    name: n,
    isDefault: !1
  });
  for (const s of t) r({
    name: s.branchName,
    isDefault: !1
  });
  for (const s of e.branches) r(s);
  return {
    ...e,
    branches: [...i.values()]
  };
}
function HqT({
  agentBranches: t,
  branchOptions: e,
  currentBranchName: n,
  searchQuery: i
}) {
  const r = $qT({
      agentBranches: t,
      branchOptions: e,
      currentBranchName: n
    }),
    s = r ? jK_({
      branches: r.branches,
      providerQuery: r.query,
      searchQuery: i
    }) : [],
    o = (r?.branches ?? []).map(p => ({
      kind: "branch",
      branch: p
    })),
    a = new Set(s.map(p => p.name)),
    l = [...o];
  if (r?.isLoading && s.length > 0) {
    const p = {
      kind: "progress",
      label: i ? "Searching..." : "Loading..."
    };
    l.push(p);
  }
  if (r?.hasMore) {
    const p = {
      kind: "load-more",
      loading: r.isLoadingMore
    };
    l.push(p);
  }
  const c = [jqT({
      agentBranches: t,
      branchOptions: e,
      currentBranchName: n,
      searchQuery: i
    })],
    u = [{
      id: "body",
      items: l
    }, {
      id: "footer",
      items: c
    }],
    d = o.find(p => V6s(p.branch.name, n)) ?? null;
  let h = null;
  return !r || r.isLoading && s.length === 0 ? h = "Loading..." : s.length === 0 && (h = i ? "No branches found" : "No branches available"), {
    filter: p => p.kind !== "branch" || a.has(p.branch.name),
    groups: u,
    selectedValue: d,
    status: h
  };
}
var GK_ = L({
  "glass-chat-status-bar-branch-menu-model.js"() {
    "use strict";

    E(), zo(), K6s(), $K_();
  }
});
import { c as qK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as WqT, useState as GqT } from "./react-runtime/react/esm-index-production.js";
import { jsx as wre, jsxs as qqT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zqT(t) {
  const e = qK_(59),
    {
      disabled: n,
      item: i,
      onCopyBranch: r,
      searchQuery: s,
      selected: o
    } = t,
    [a, l] = nwn(),
    c = WqT(null),
    [u, d] = GqT(!1);
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    containerRef: c,
    onChange: d
  }, e[0] = h) : h = e[0], Lzr(h);
  let p, f, g, _, b, y, S, k, w, T, I, A, P;
  if (e[1] !== n || e[2] !== u || e[3] !== a || e[4] !== i || e[5] !== r || e[6] !== s || e[7] !== o || e[8] !== l) {
    const U = zbi({
      text: i.branch.name,
      query: s
    });
    f = Ua.Item, P = n, e[22] !== o ? (g = Q => {
      o && Q.preventDefault();
    }, e[22] = o, e[23] = g) : g = e[23];
    const j = o || void 0;
    let $;
    e[24] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
      0: {
        className: "glass--default-marker glass-1n2onr6 glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-16bvwqk glass-1a6rlst glass-19aaqeu"
      },
      1: {
        className: "glass--default-marker glass-1n2onr6 glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-16bvwqk glass-1a6rlst glass-1wd3ewq"
      }
    }, e[24] = $) : $ = e[24];
    const H = $[!!o << 0];
    let W;
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (W = wre("span", {
      className: "glass-1hc1fzr glass-zho7ua glass-61vpsm glass-1va8mqu",
      children: wre(Ua.ItemIndicator, {})
    }), e[25] = W) : W = e[25];
    const z = a ? `Copied ${i.branch.name}` : `Copy ${i.branch.name}`,
      K = a ? "check" : "copy";
    let G;
    e[26] !== i.branch.name || e[27] !== r || e[28] !== l ? (G = Q => {
      Q.preventDefault(), Q.stopPropagation(), r(i.branch.name).then(X => {
        X && l();
      });
    }, e[26] = i.branch.name, e[27] = r, e[28] = l, e[29] = G) : G = e[29];
    let Y;
    e[30] !== n || e[31] !== z || e[32] !== K || e[33] !== G ? (Y = wre("span", {
      className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-g01cxk glass-7io9iq glass-cjsuk7 glass-18fg2uo glass-1szrgyu glass-lshs6z glass-1rlvfem glass-1071fvj glass-3nrvwr glass-1cpjm7i glass-1hmns74 glass-1wqppoz glass-tmfv51 glass-195nrcq glass-grx6d4",
      children: wre(co, {
        "aria-label": z,
        tone: "tertiary",
        "data-branch-selector-copy": !0,
        disabled: n,
        icon: K,
        onClick: G,
        onMouseDown: VqT,
        size: "sm",
        variant: "ghost"
      })
    }), e[30] = n, e[31] = z, e[32] = K, e[33] = G, e[34] = Y) : Y = e[34], e[35] !== j || e[36] !== H || e[37] !== Y ? (_ = qqT("span", {
      "data-branch-selection-column": !0,
      "data-selected": j,
      ...H,
      children: [W, Y]
    }), e[35] = j, e[36] = H, e[37] = Y, e[38] = _) : _ = e[38], b = i, p = Cs, e[39] !== i.branch.name ? (w = wre(to, {
      title: i.branch.name
    }), e[39] = i.branch.name, e[40] = w) : w = e[40], T = !u, I = "24rem", A = !0, y = c, S = "glass-1lliihq glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wd3ewq", k = tFe(i.branch.name, U, "glass-1d0l12"), e[1] = n, e[2] = u, e[3] = a, e[4] = i, e[5] = r, e[6] = s, e[7] = o, e[8] = l, e[9] = p, e[10] = f, e[11] = g, e[12] = _, e[13] = b, e[14] = y, e[15] = S, e[16] = k, e[17] = w, e[18] = T, e[19] = I, e[20] = A, e[21] = P;
  } else p = e[9], f = e[10], g = e[11], _ = e[12], b = e[13], y = e[14], S = e[15], k = e[16], w = e[17], T = e[18], I = e[19], A = e[20], P = e[21];
  let M;
  e[41] !== y || e[42] !== S || e[43] !== k ? (M = wre("span", {
    ref: y,
    className: S,
    children: k
  }), e[41] = y, e[42] = S, e[43] = k, e[44] = M) : M = e[44];
  let N;
  e[45] !== p || e[46] !== M || e[47] !== w || e[48] !== T || e[49] !== I || e[50] !== A ? (N = wre(p, {
    content: w,
    disabled: T,
    maxWidth: I,
    sameAxisOnly: A,
    children: M
  }), e[45] = p, e[46] = M, e[47] = w, e[48] = T, e[49] = I, e[50] = A, e[51] = N) : N = e[51];
  let O;
  return e[52] !== f || e[53] !== g || e[54] !== _ || e[55] !== b || e[56] !== N || e[57] !== P ? (O = wre(f, {
    disabled: P,
    onSelect: g,
    trailing: _,
    value: b,
    children: N
  }), e[52] = f, e[53] = g, e[54] = _, e[55] = b, e[56] = N, e[57] = P, e[58] = O) : O = e[58], O;
}
function VqT(t) {
  t.preventDefault(), t.stopPropagation();
}
function KqT(t) {
  const e = qK_(31),
    {
      disabled: n,
      item: i,
      onCopyBranch: r,
      onCreateBranch: s,
      onLoadMore: o,
      searchQuery: a,
      selected: l
    } = t;
  switch (i.kind) {
    case "create":
      {
        let c;
        e[0] !== i ? (c = WK_(i), e[0] = i, e[1] = c) : c = e[1];
        const u = c;
        let d;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = wre($t, {
          name: "plus"
        }), e[2] = d) : d = e[2];
        let h;
        e[3] !== i.branchName || e[4] !== i.prefillCandidate || e[5] !== s ? (h = () => s(i.branchName, i.prefillCandidate), e[3] = i.branchName, e[4] = i.prefillCandidate, e[5] = s, e[6] = h) : h = e[6];
        let p;
        e[7] !== i.branchName || e[8] !== u ? (p = i.branchName ? wre(Cs, {
          content: wre(to, {
            title: u
          }),
          maxWidth: "24rem",
          sameAxisOnly: !0,
          children: wre("span", {
            children: u
          })
        }) : u, e[7] = i.branchName, e[8] = u, e[9] = p) : p = e[9];
        let f;
        return e[10] !== n || e[11] !== i || e[12] !== h || e[13] !== p ? (f = wre(Ua.Item, {
          disabled: n,
          leading: d,
          onSelect: h,
          value: i,
          children: p
        }), e[10] = n, e[11] = i, e[12] = h, e[13] = p, e[14] = f) : f = e[14], f;
      }
    case "load-more":
      {
        const c = n || i.loading;
        let u;
        e[15] !== o ? (u = p => {
          p.preventDefault(), o();
        }, e[15] = o, e[16] = u) : u = e[16];
        const d = i.loading ? "Loading more..." : "Load more";
        let h;
        return e[17] !== i || e[18] !== c || e[19] !== u || e[20] !== d ? (h = wre(Ua.Item, {
          disabled: c,
          onSelect: u,
          priority: "tertiary",
          value: i,
          children: d
        }), e[17] = i, e[18] = c, e[19] = u, e[20] = d, e[21] = h) : h = e[21], h;
      }
    case "progress":
      {
        let c;
        e[22] === Symbol.for("react.memo_cache_sentinel") ? (c = wre(CB, {
          indeterminate: !0,
          size: 12
        }), e[22] = c) : c = e[22];
        let u;
        return e[23] !== i ? (u = wre(Ua.Item, {
          disabled: !0,
          leading: c,
          priority: "tertiary",
          value: i,
          children: i.label
        }), e[23] = i, e[24] = u) : u = e[24], u;
      }
    case "branch":
      {
        let c;
        return e[25] !== n || e[26] !== i || e[27] !== r || e[28] !== a || e[29] !== l ? (c = wre(zqT, {
          disabled: n,
          item: i,
          onCopyBranch: r,
          searchQuery: a,
          selected: l
        }), e[25] = n, e[26] = i, e[27] = r, e[28] = a, e[29] = l, e[30] = c) : c = e[30], c;
      }
    default:
      return i;
  }
}
var YqT = L({
  "glass-chat-status-bar-branch-menu-row.react.js"() {
    "use strict";

    E(), Rt(), GK_();
  }
});
import { c as XqT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zK_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Win, jsxs as VK_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function QqT(t) {
  const e = XqT(56),
    {
      agentBranches: n,
      branchOptions: i,
      currentBranchName: r,
      disabled: s,
      onBranchSelect: o,
      onCopyBranch: a,
      onCreateBranch: l,
      onLoadMore: c,
      onOpenChange: u,
      onSearchQueryChange: d,
      open: h,
      trigger: p
    } = t,
    [f, g] = zK_(""),
    [_, b] = zK_(!0);
  let y;
  e[0] !== f ? (y = f.trim(), e[0] = f, e[1] = y) : y = e[1];
  const S = y,
    k = Mye(150);
  let w;
  e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== S ? (w = HqT({
    agentBranches: n,
    branchOptions: i,
    currentBranchName: r,
    searchQuery: S
  }), e[2] = n, e[3] = i, e[4] = r, e[5] = S, e[6] = w) : w = e[6];
  const T = w,
    [I, A] = T.groups;
  let P;
  e[7] !== d || e[8] !== k ? (P = re => {
    g(re);
    const se = re.trim();
    k.trigger(() => d(se)).catch(ZqT);
  }, e[7] = d, e[8] = k, e[9] = P) : P = e[9];
  const M = P;
  let N;
  e[10] !== u || e[11] !== d || e[12] !== k ? (N = re => {
    re ? b(!0) : (k.cancel(), g(""), d("")), u(re);
  }, e[10] = u, e[11] = d, e[12] = k, e[13] = N) : N = e[13];
  const O = N;
  let U;
  e[14] !== l ? (U = (re, se) => {
    b(!1), l(re, se);
  }, e[14] = l, e[15] = U) : U = e[15];
  const j = U;
  let $;
  e[16] !== r || e[17] !== o ? ($ = re => {
    re?.kind === "branch" && (V6s(re.branch.name, r) || o(re.branch.name));
  }, e[16] = r, e[17] = o, e[18] = $) : $ = e[18];
  const H = $;
  let W;
  e[19] !== r || e[20] !== s || e[21] !== j || e[22] !== S || e[23] !== a || e[24] !== c ? (W = re => Win(KqT, {
    disabled: s,
    item: re,
    onCopyBranch: a,
    onCreateBranch: j,
    onLoadMore: c,
    searchQuery: S,
    selected: re.kind === "branch" && V6s(re.branch.name, r)
  }, re.kind === "branch" ? `branch:${re.branch.name}` : re.kind), e[19] = r, e[20] = s, e[21] = j, e[22] = S, e[23] = a, e[24] = c, e[25] = W) : W = e[25];
  const z = W;
  let K;
  e[26] !== s || e[27] !== p ? (K = Win(Ua.Trigger, {
    disabled: s,
    children: p
  }), e[26] = s, e[27] = p, e[28] = K) : K = e[28];
  let G;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (G = Win(Ua.Input, {
    placeholder: "Search branches..."
  }), e[29] = G) : G = e[29];
  let Y;
  e[30] !== T.status ? (Y = Win(Ua.Status, {
    children: T.status
  }), e[30] = T.status, e[31] = Y) : Y = e[31];
  let Q;
  e[32] !== A || e[33] !== z ? (Q = Win(Ua.Footer, {
    group: A,
    children: z
  }), e[32] = A, e[33] = z, e[34] = Q) : Q = e[34];
  let X;
  e[35] !== I || e[36] !== z ? (X = Win(Ua.ScrollArea, {
    group: I,
    children: z
  }), e[35] = I, e[36] = z, e[37] = X) : X = e[37];
  let ee;
  e[38] !== Q || e[39] !== X ? (ee = Win(Ua.List, {
    footer: Q,
    children: X
  }), e[38] = Q, e[39] = X, e[40] = ee) : ee = e[40];
  let te;
  e[41] !== Y || e[42] !== ee ? (te = VK_(Ua.Content, {
    "aria-label": "Agent branches",
    maxHeight: $Bi,
    maxWidth: fLs,
    minWidth: vYe,
    placement: "top-start",
    children: [G, Y, ee]
  }), e[41] = Y, e[42] = ee, e[43] = te) : te = e[43];
  let ie;
  return e[44] !== M || e[45] !== O || e[46] !== H || e[47] !== T.filter || e[48] !== T.groups || e[49] !== T.selectedValue || e[50] !== h || e[51] !== _ || e[52] !== f || e[53] !== te || e[54] !== K ? (ie = VK_(Ua.Root, {
    filter: T.filter,
    groups: T.groups,
    inputValue: f,
    itemToStringLabel: WK_,
    mode: "selection",
    onInputValueChange: M,
    onOpenChange: O,
    onValueChange: H,
    open: h,
    returnFocusOnSelect: _,
    value: T.selectedValue,
    children: [K, te]
  }), e[44] = M, e[45] = O, e[46] = H, e[47] = T.filter, e[48] = T.groups, e[49] = T.selectedValue, e[50] = h, e[51] = _, e[52] = f, e[53] = te, e[54] = K, e[55] = ie) : ie = e[55], ie;
}
function ZqT(t) {
  if (!Ra(t)) throw t;
}
var JqT = L({
  "glass-chat-status-bar-branch-menu.react.js"() {
    "use strict";

    E(), Rt(), bi(), Xx(), YTe(), K6s(), GK_(), YqT();
  }
});
import { c as KK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as ezT, useState as LHs } from "./react-runtime/react/esm-index-production.js";
import { jsx as lQ, jsxs as OHs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YK_(t) {
  const e = KK_(4),
    {
      label: n,
      onTruncatedChange: i
    } = t,
    r = ezT(null);
  let s;
  e[0] !== i ? (s = {
    containerRef: r,
    onChange: i
  }, e[0] = i, e[1] = s) : s = e[1], Lzr(s);
  let o;
  return e[2] !== n ? (o = lQ("span", {
    ref: r,
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-dpxx8g glass-1ja60sm",
    children: n
  }), e[2] = n, e[3] = o) : o = e[3], o;
}
function tzT(t, e) {
  switch (t.status) {
    case "alreadyExists":
      return `A branch named ${e} already exists`;
    case "invalidName":
      return "Enter a valid Git branch name";
    case "repositoryLocked":
      return "Repository is busy. Try again.";
    case "notRepository":
      return "Couldn't find the repository";
    case "failed":
      return "Couldn't create branch";
    default:
      return t;
  }
}