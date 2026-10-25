function Bvx() {
  Date.now() >= PKb || RKb();
}
function Uvx(t, e) {
  rZe.setQueryData(t, n => n?.map(i => i.itemId === e ? new G8c({
    ...i,
    status: Dpt.COMPLETED
  }) : i)), rZe.invalidateQueries({
    queryKey: t,
    exact: !0
  });
}
E(), Un(), kt(), cC();
var DKb = Qn("glassOnboardingChecklistService"),
  rau = class {
    constructor(t) {
      this.backendClient = t.createInstance(gb, {
        service: gyb
      });
    }
    async listOnboardingChecklistItems(t, e) {
      return (await this.backendClient.get()).listOnboardingChecklistItems(t, {
        signal: e?.signal
      });
    }
    async dismissOnboardingChecklistItem(t, e) {
      return (await this.backendClient.get()).dismissOnboardingChecklistItem(t, {
        signal: e?.signal
      });
    }
  };
rau = Ae([F(0, _n)], rau), Cn(DKb, rau, 1);
var jvx = [];
function $vx(t) {
  const e = t.filter(r => iau(r.itemId)),
    n = e.find(r => r.status === Dpt.PENDING);
  if (n === void 0) return;
  const i = e.filter(r => r.status === Dpt.COMPLETED || r.status === Dpt.DISMISSED).length;
  return {
    item: n,
    ordinal: i + 1,
    total: e.length
  };
}
function Hvx(t, e) {
  return t?.map(n => n.itemId === e ? new G8c({
    ...n,
    status: Dpt.DISMISSED
  }) : n);
}
function Wvx({
  isEnabled: t,
  isError: e,
  items: n
}) {
  if (!t || e) return {
    kind: "inactive"
  };
  const i = $vx(n);
  return i === void 0 ? {
    kind: "inactive"
  } : {
    kind: "item",
    step: i
  };
}
function Gvx() {
  const t = Nvx(45),
    e = Qe(ts),
    n = Qe($C),
    i = Qe(hEe),
    r = Qe(Gx),
    s = Qe(DKb),
    {
      authId: o
    } = fN(),
    {
      teamId: a
    } = wDe();
  let l;
  t[0] !== e || t[1] !== o ? (l = e.isAuthenticated() && o.length > 0, t[0] = e, t[1] = o, t[2] = l) : l = t[2];
  const d = l && a === void 0;
  let h;
  t[3] !== o ? (h = Ovx(o), t[3] = o, t[4] = h) : h = t[4];
  const p = h;
  let f;
  t[5] !== s ? (f = async G => {
    const {
      signal: Y
    } = G;
    return (await s.listOnboardingChecklistItems(new myb({
      surface: _Ks.GLASS
    }), {
      signal: Y
    })).items;
  }, t[5] = s, t[6] = f) : f = t[6];
  let g;
  t[7] !== d || t[8] !== p || t[9] !== f ? (g = {
    queryKey: p,
    queryFn: f,
    enabled: d,
    refetchOnMount: "always"
  }, t[7] = d, t[8] = p, t[9] = f, t[10] = g) : g = t[10];
  const _ = em(g, rZe);
  let b;
  t[11] !== s ? (b = async G => {
    await s.dismissOnboardingChecklistItem(new fyb({
      itemId: G
    }));
  }, t[11] = s, t[12] = b) : b = t[12];
  let y;
  t[13] !== p ? (y = async G => {
    const Y = p;
    await rZe.cancelQueries({
      queryKey: Y
    });
    const Q = rZe.getQueryData(Y);
    return rZe.setQueryData(Y, X => Hvx(X, G)), {
      previousItems: Q,
      queryKey: Y
    };
  }, t[13] = p, t[14] = y) : y = t[14];
  let S;
  t[15] !== p ? (S = (G, Y, Q, X) => rZe.invalidateQueries({
    queryKey: X?.queryKey ?? p
  }), t[15] = p, t[16] = S) : S = t[16];
  let k;
  t[17] !== b || t[18] !== y || t[19] !== S ? (k = {
    mutationFn: b,
    onMutate: y,
    onError: Vvx,
    onSettled: S
  }, t[17] = b, t[18] = y, t[19] = S, t[20] = k) : k = t[20];
  const {
    mutate: w,
    isPending: T
  } = _T(k, rZe);
  let I;
  t[21] !== w ? (I = G => w(G), t[21] = w, t[22] = I) : I = t[22];
  const A = I,
    P = _.data ?? jvx;
  let M;
  t[23] !== _.isError || t[24] !== d || t[25] !== P ? (M = Wvx({
    isEnabled: d,
    isError: _.isError,
    items: P
  }), t[23] = _.isError, t[24] = d, t[25] = P, t[26] = M) : M = t[26];
  const N = M,
    O = d && _.isPending;
  let U, j;
  t[27] !== n ? (U = () => {
    const G = n.onDidChangeFocus(zvx);
    return () => G.dispose();
  }, j = [n], t[27] = n, t[28] = U, t[29] = j) : (U = t[28], j = t[29]), tau(U, j);
  let $, H;
  t[30] !== i || t[31] !== p ? ($ = () => {
    const G = i.onDidConnect(() => {
      Uvx(p, oLt.CONNECT_SCM);
    });
    return () => G.dispose();
  }, H = [i, p], t[30] = i, t[31] = p, t[32] = $, t[33] = H) : ($ = t[32], H = t[33]), tau($, H);
  let W;
  t[34] !== r.onDidPluginsChange || t[35] !== r.onDidPluginsChangeWithoutRefetch ? (W = () => {
    const Y = sn.any(r.onDidPluginsChange, r.onDidPluginsChangeWithoutRefetch)(qvx);
    return () => Y.dispose();
  }, t[34] = r.onDidPluginsChange, t[35] = r.onDidPluginsChangeWithoutRefetch, t[36] = W) : W = t[36];
  let z;
  t[37] !== r ? (z = [r], t[37] = r, t[38] = z) : z = t[38], tau(W, z);
  let K;
  return t[39] !== A || t[40] !== T || t[41] !== O || t[42] !== P || t[43] !== N ? (K = {
    state: N,
    isResolving: O,
    isDismissing: T,
    dismissItem: A,
    items: P
  }, t[39] = A, t[40] = T, t[41] = O, t[42] = P, t[43] = N, t[44] = K) : K = t[44], K;
}
function qvx() {
  RKb();
}
function zvx(t) {
  t && Bvx();
}
function Vvx(t, e, n) {
  n !== void 0 && rZe.setQueryData(n.queryKey, n.previousItems);
}
E(), Ss();
import { c as Kvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as sau, useRef as Nto } from "./react-runtime/react/esm-index-production.js";
E();
function oau(t) {
  const e = t.filter(r => iau(r.itemId)),
    n = new Set();
  let i = 0;
  for (const r of e) r.status === Dpt.COMPLETED ? i += 1 : r.status === Dpt.PENDING && n.add(r.itemId);
  return {
    completedCount: i,
    totalSteps: e.length,
    incompleteStepIds: n
  };
}
function Yvx(t, e) {
  if (t === void 0) return [];
  const n = [];
  for (const i of e) !iau(i.itemId) || i.status !== Dpt.COMPLETED || !t.has(i.itemId) || n.push(i.itemId);
  return n;
}
Yn();
function Xvx(t, e, n) {
  const i = Kvx(21),
    r = Qe(Zr),
    s = Nto(!1),
    o = Nto(void 0),
    a = Nto(!1),
    l = Nto(n);
  let c, u;
  i[0] !== n ? (c = () => {
    n.length === 0 || l.current === n || (l.current = n, s.current = !1, o.current = void 0, a.current = !1);
  }, u = [n], i[0] = n, i[1] = c, i[2] = u) : (c = i[1], u = i[2]), sau(c, u);
  let d;
  i[3] !== r || i[4] !== n.length || i[5] !== t || i[6] !== e ? (d = () => {
    if (n.length === 0 || e === null || s.current) return;
    s.current = !0;
    const g = oau(t);
    o.current = g.incompleteStepIds, r.trackEvent("glass.onboarding_checklist.view", {
      stepId: e.item.itemId,
      completedCount: g.completedCount,
      totalSteps: g.totalSteps
    });
  }, i[3] = r, i[4] = n.length, i[5] = t, i[6] = e, i[7] = d) : d = i[7];
  let h;
  i[8] !== r || i[9] !== n || i[10] !== t || i[11] !== e ? (h = [r, n, t, e], i[8] = r, i[9] = n, i[10] = t, i[11] = e, i[12] = h) : h = i[12], sau(d, h);
  let p;
  i[13] !== r || i[14] !== n.length || i[15] !== t ? (p = () => {
    if (!s.current || n.length === 0) return;
    const g = oau(t),
      _ = Yvx(o.current, t);
    for (const b of _) r.trackEvent("glass.onboarding_checklist.step_completed", {
      stepId: b,
      completedCount: g.completedCount,
      totalSteps: g.totalSteps
    });
    o.current = g.incompleteStepIds, !(a.current || g.totalSteps === 0 || g.completedCount !== g.totalSteps) && (a.current = !0, r.trackEvent("glass.onboarding_checklist.completed", {
      completedCount: g.completedCount,
      totalSteps: g.totalSteps
    }));
  }, i[13] = r, i[14] = n.length, i[15] = t, i[16] = p) : p = i[16];
  let f;
  i[17] !== r || i[18] !== n || i[19] !== t ? (f = [r, n, t], i[17] = r, i[18] = n, i[19] = t, i[20] = f) : f = i[20], sau(p, f);
}
E();
import { c as Qvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as NKb } from "./react-runtime/react/esm-index-production.js";
function Zvx(t) {
  const e = Qvx(4),
    [n, i] = NKb(t.kind === "item" ? t.step : null),
    [r, s] = NKb(!1);
  t.kind === "item" ? (n !== t.step && i(t.step), r && s(!1)) : n !== null && !r && s(!0);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => {
    i(null), s(!1);
  }, e[0] = o) : o = e[0];
  const a = o;
  let l;
  return e[1] !== r || e[2] !== n ? (l = {
    step: n,
    isExiting: r,
    handleExitAnimationEnd: a
  }, e[1] = r, e[2] = n, e[3] = l) : l = e[3], l;
}
E(), g$(), Yy();
import { c as Jvx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), g$();
var e_x = "Update: restart Cursor to install",
  t_x = "Installing update";
function n_x(t) {
  return Qxn(t);
}
T1e(), Yn(), w_();
function LKb() {
  const t = Jvx(7),
    e = Qe(pL),
    n = Qe(Y_);
  let i;
  t[0] !== e.state ? (i = () => e.state, t[0] = e.state, t[1] = i) : i = t[1];
  const r = i,
    s = Lp(e.onStateChange, r),
    o = YO(n.isTestingUpdateButton);
  let a;
  t[2] !== s ? (a = n_x(s), t[2] = s, t[3] = a) : a = t[3];
  const l = a,
    c = l !== void 0 || !!o;
  let u;
  return t[4] !== l || t[5] !== c ? (u = {
    readyUpdateVersion: l,
    visible: c
  }, t[4] = l, t[5] = c, t[6] = u) : u = t[6], u;
}
function i_x() {
  return LKb().visible;
}
E(), Hm(), Rs(), Yn();
import { c as r_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as s_x } from "./react-runtime/react/esm-index-production.js";
function o_x() {
  const t = r_x(4),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = o => {
    const a = e.onDidChangeSubscription(o);
    return e.addSubscriptionStatusChangedListener(o), e.addLoginChangedListener(o), () => {
      a.dispose(), e.removeSubscriptionStatusChangedListener(o), e.removeLoginChangedListener(o);
    };
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => !e.isAuthenticated() || e.isUnifiedV2MembershipRefreshPending() ? !1 : e.membershipType() === Ur.FREE, t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return s_x(i, s, s);
}
E(), Rt(), MP(), p2s(), F_(), HF(), Yn();
import { c as aau } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as a_x } from "./react-runtime/react/esm-index-production.js";
E(), Rt();
import { c as EJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as can, jsxs as OKb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var l_x = {
  action: {
    kzqmXN: "glass-h8yej3",
    k7Eaqz: "glass-euugli",
    kaIpWk: "glass-1m7fhj7",
    "--ui-button-bg": "glass-1sgfnav",
    "--ui-button-bg-hover": "glass-tq6efb",
    $$css: !0
  }
};
function FKb(t) {
  const e = EJi(12),
    {
      "aria-label": n,
      "data-component": i,
      tone: r,
      role: s,
      isExiting: o,
      onExitAnimationEnd: a,
      children: l
    } = t,
    c = r === void 0 ? "neutral" : r,
    u = o === void 0 ? !1 : o;
  let d;
  e[0] !== u || e[1] !== a ? (d = _ => {
    u && _.target === _.currentTarget && a?.();
  }, e[0] = u, e[1] = a, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1pkpdue glass-7jvje7 glass-11hvl06 glass-r5qcrs glass-w6taxk glass-rmiu4m glass-1u6ievf"
    },
    4: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-11hvl06 glass-r5qcrs glass-w6taxk glass-rmiu4m glass-1u6ievf glass-1bp1vcu glass-l8nnus glass-5fz7ni glass-der770"
    },
    2: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-11hvl06 glass-r5qcrs glass-w6taxk glass-rmiu4m glass-1u6ievf glass-1ys92yt glass-3oy5ia glass-f4c8ic glass-14wxl4x"
    },
    6: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-11hvl06 glass-r5qcrs glass-w6taxk glass-rmiu4m glass-1u6ievf glass-1ys92yt glass-3oy5ia glass-f4c8ic glass-14wxl4x"
    },
    1: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1pkpdue glass-7jvje7 glass-1u6ievf glass-ea8yky glass-6pf86u glass-a3vuyk"
    },
    5: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-1u6ievf glass-1bp1vcu glass-l8nnus glass-5fz7ni glass-der770 glass-ea8yky glass-6pf86u glass-a3vuyk"
    },
    3: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-1u6ievf glass-1ys92yt glass-3oy5ia glass-f4c8ic glass-14wxl4x glass-ea8yky glass-6pf86u glass-a3vuyk"
    },
    7: {
      className: "glass-9f619 glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1pkpdue glass-7jvje7 glass-1u6ievf glass-1ys92yt glass-3oy5ia glass-f4c8ic glass-14wxl4x glass-ea8yky glass-6pf86u glass-a3vuyk"
    }
  }, e[3] = p) : p = e[3];
  const f = p[(c === "warning") << 2 | (c === "danger") << 1 | !!u << 0];
  let g;
  return e[4] !== n || e[5] !== l || e[6] !== i || e[7] !== h || e[8] !== s || e[9] !== f || e[10] !== c ? (g = can("section", {
    ...f,
    "aria-label": n,
    "data-component": i,
    "data-tone": c,
    onAnimationEnd: h,
    role: s,
    children: l
  }), e[4] = n, e[5] = l, e[6] = i, e[7] = h, e[8] = s, e[9] = f, e[10] = c, e[11] = g) : g = e[11], g;
}
function BKb(t) {
  const e = EJi(8),
    {
      title: n,
      icon: i,
      children: r
    } = t;
  let s;
  e[0] !== i ? (s = i === void 0 ? null : can("span", {
    className: "glass-78zum5 glass-2lah0s",
    children: i
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== n ? (o = can("span", {
    className: "glass-1iyjqo2 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
    children: n
  }), e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== r || e[5] !== s || e[6] !== o ? (a = OKb("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa glass-1qc6l22 glass-4b2ntj glass-11wthnw glass-1ja60sm glass-vu1jfw",
    children: [s, o, r]
  }), e[4] = r, e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function c_x(t) {
  const e = EJi(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = can("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli glass-19aaqeu glass-11wthnw glass-1ja60sm glass-vu1jfw glass-j0a0fe glass-1fzhlzt",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function u_x(t) {
  const e = EJi(3),
    {
      "aria-label": n,
      onClick: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = can(co, {
    "aria-label": n,
    frame: "content",
    icon: "x",
    onClick: i,
    size: "sm",
    variant: "ghost"
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function UKb(t) {
  const e = EJi(10),
    {
      icon: n,
      label: i,
      onClick: r,
      disabled: s,
      "aria-busy": o
    } = t;
  let a;
  e[0] !== n ? (a = can("span", {
    className: "glass-2lah0s glass-19aaqeu",
    children: n
  }), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== i ? (l = can("span", {
    className: "glass-uxw1ft",
    children: i
  }), e[2] = i, e[3] = l) : l = e[3];
  let c;
  return e[4] !== o || e[5] !== s || e[6] !== r || e[7] !== a || e[8] !== l ? (c = OKb(Fn, {
    "aria-busy": o,
    disabled: s,
    onClick: r,
    rootStyle: l_x.action,
    size: "lg",
    variant: "secondary",
    children: [a, l]
  }), e[4] = o, e[5] = s, e[6] = r, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
hZt(), i4s(), Jc_(), E(), Rt(), i4s();
import { c as d_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as h_x, useState as p_x } from "./react-runtime/react/esm-index-production.js";
function m_x(t) {
  return t.kind === "resolved" ? `${t.id}:${t.resolvedAtMs}` : void 0;
}
function f_x(t) {
  return t.kind === "resolved" && Date.now() - t.resolvedAtMs >= U_c;
}
function g_x(t) {
  const e = d_x(11);
  let n;
  e[0] !== t ? (n = m_x(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== i || e[3] !== t ? (r = () => f_x(t) ? i : void 0, e[2] = i, e[3] = t, e[4] = r) : r = e[4];
  const [s, o] = p_x(r),
    {
      cancel: a,
      schedule: l
    } = Q8(),
    c = t.kind === "resolved" ? t.resolvedAtMs : void 0;
  let u, d;
  return e[5] !== a || e[6] !== i || e[7] !== c || e[8] !== l ? (u = () => {
    if (i === void 0 || c === void 0) {
      a();
      return;
    }
    l(() => o(i), Math.max(0, c + U_c - Date.now()));
  }, d = [a, i, c, l], e[5] = a, e[6] = i, e[7] = c, e[8] = l, e[9] = u, e[10] = d) : (u = e[9], d = e[10]), h_x(u, d), i !== void 0 && s !== i;
}
import { jsx as Qmt, jsxs as Lto } from "./react-runtime/react/esm-jsx-runtime-production.js";
var v_x = {
  ok: "neutral",
  minor: "warning",
  major: "danger"
};
function __x(t) {
  const e = aau(3),
    {
      severity: n
    } = t;
  switch (n) {
    case "ok":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Qmt($t, {
          "aria-hidden": !0,
          color: "success",
          name: "check",
          size: "sm"
        }), e[0] = i) : i = e[0], i;
      }
    case "minor":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = Qmt($t, {
          "aria-hidden": !0,
          color: "yellow",
          name: "warning",
          size: "sm",
          variant: "filled"
        }), e[1] = i) : i = e[1], i;
      }
    case "major":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = Qmt($t, {
          "aria-hidden": !0,
          color: "danger",
          name: "error",
          size: "sm",
          variant: "filled"
        }), e[2] = i) : i = e[2], i;
      }
    default:
      return n;
  }
}
function b_x() {
  const t = aau(15),
    e = jh(UOn),
    n = Qc_(),
    i = g_x(n);
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    key: Uh.OUTAGE_STATUS_CARD_STATE,
    defaultValue: Xc_,
    acceptExternal: !0,
    decode: iNC
  }, t[0] = r) : r = t[0];
  const [s, o] = bN(r);
  let a;
  t[1] !== o ? (a = b => o(y => ({
    ...y,
    collapse: b
  })), t[1] = o, t[2] = a) : a = t[2];
  const l = a;
  let c;
  t[3] !== o ? (c = b => o({
    collapse: void 0,
    dismissal: b
  }), t[3] = o, t[4] = c) : c = t[4];
  const u = c,
    d = oNC(n);
  let h, p;
  if (t[5] !== e || t[6] !== o ? (h = () => {
    if (e === void 0) return;
    const b = e.onDidChangeStatus(() => {
      const y = e.status;
      y.kind === "resolved" && o(S => {
        const k = Vc_(S.collapse, y.id),
          w = Vc_(S.dismissal, y.id);
        return k === S.collapse && w === S.dismissal ? S : {
          collapse: k,
          dismissal: w
        };
      });
    });
    return () => b.dispose();
  }, p = [e, o], t[5] = e, t[6] = o, t[7] = h, t[8] = p) : (h = t[7], p = t[8]), a_x(h, p), d === null || d.severity === "ok" && !i || rNC(d, s.dismissal)) return null;
  const f = y_x,
    g = sNC(d, s.collapse);
  let _;
  return t[9] !== f || t[10] !== u || t[11] !== l || t[12] !== d || t[13] !== g ? (_ = Qmt(f, {
    collapsed: g,
    model: d,
    onDismiss: u,
    onToggleCollapsed: l
  }, d.id), t[9] = f, t[10] = u, t[11] = l, t[12] = d, t[13] = g, t[14] = _) : _ = t[14], _;
}
function y_x(t) {
  const e = aau(43),
    {
      model: n,
      collapsed: i,
      onToggleCollapsed: r,
      onDismiss: s
    } = t,
    o = jh(UOn),
    a = cN(),
    l = n.severity === "ok";
  let c;
  e[0] !== i || e[1] !== n.id || e[2] !== n.updateId || e[3] !== r ? (c = () => r(i ? void 0 : {
    id: n.id,
    updateId: n.updateId
  }), e[0] = i, e[1] = n.id, e[2] = n.updateId, e[3] = r, e[4] = c) : c = e[4];
  const u = c;
  let d;
  e[5] !== n.id || e[6] !== n.severity || e[7] !== n.updateId || e[8] !== s ? (d = () => s({
    id: n.id,
    updateId: n.updateId,
    severity: n.severity
  }), e[5] = n.id, e[6] = n.severity, e[7] = n.updateId, e[8] = s, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== o ? (p = () => o?.openStatusPage(), e[10] = o, e[11] = p) : p = e[11];
  const f = p;
  let g;
  e[12] !== n.updatedAtMs || e[13] !== a ? (g = n.updatedAtMs === void 0 ? void 0 : dZt(n.updatedAtMs, a), e[12] = n.updatedAtMs, e[13] = a, e[14] = g) : g = e[14];
  const _ = g,
    b = n.severity === "major" ? "alert" : "status",
    y = v_x[n.severity];
  let S;
  e[15] !== n.severity ? (S = Qmt(__x, {
    severity: n.severity
  }), e[15] = n.severity, e[16] = S) : S = e[16];
  let k;
  e[17] !== i || e[18] !== u || e[19] !== l ? (k = l ? null : Qmt(co, {
    "aria-expanded": !i,
    "aria-label": i ? "Show outage details" : "Hide outage details",
    frame: "content",
    icon: i ? "chevron-down" : "chevron-up",
    onClick: u,
    size: "sm",
    variant: "ghost"
  }), e[17] = i, e[18] = u, e[19] = l, e[20] = k) : k = e[20];
  let w;
  e[21] !== h ? (w = Qmt(u_x, {
    "aria-label": "Dismiss outage status until the next update",
    onClick: h
  }), e[21] = h, e[22] = w) : w = e[22];
  let T;
  e[23] !== n.title || e[24] !== S || e[25] !== k || e[26] !== w ? (T = Lto(BKb, {
    icon: S,
    title: n.title,
    children: [k, w]
  }), e[23] = n.title, e[24] = S, e[25] = k, e[26] = w, e[27] = T) : T = e[27];
  let I;
  e[28] !== i || e[29] !== n.body || e[30] !== _ ? (I = i ? null : Lto(c_x, {
    children: [n.body, _ === void 0 ? null : Lto("span", {
      className: "glass-4b2ntj glass-1wm8ruf glass-spwq11",
      children: ["Updated ", _, " ago"]
    })]
  }), e[28] = i, e[29] = n.body, e[30] = _, e[31] = I) : I = e[31];
  let A;
  e[32] !== i || e[33] !== f || e[34] !== l ? (A = i || l ? null : Qmt(UKb, {
    icon: Qmt($t, {
      "aria-hidden": !0,
      name: "arrow-right-up",
      size: "base"
    }),
    label: B_c,
    onClick: f
  }), e[32] = i, e[33] = f, e[34] = l, e[35] = A) : A = e[35];
  let P;
  return e[36] !== n.title || e[37] !== T || e[38] !== I || e[39] !== A || e[40] !== b || e[41] !== y ? (P = Lto(FKb, {
    "aria-label": n.title,
    "data-component": "glass-sidebar-outage-status-card",
    role: b,
    tone: y,
    children: [T, I, A]
  }), e[36] = n.title, e[37] = T, e[38] = I, e[39] = A, e[40] = b, e[41] = y, e[42] = P) : P = e[42], P;
}
E(), Ss();
import { c as S_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), qvl(), s_(), Rs(), Dw(), aYe(), Cu();
import { useCallback as lau } from "./react-runtime/react/esm-index-production.js";
Bb(), fu(), MUi(), kd(), Yn();
function k_x() {
  const t = Qe(Lc),
    e = Qe(eb),
    n = Qe(Vu),
    i = Qe(Fv),
    r = Qe(ts),
    s = Qe(hEe),
    o = Qe(ll),
    a = PUi({
      source: "cloud-agent"
    }),
    l = zu(s.completingConnect),
    c = lau(async () => {
      MKb(), await a.connect();
    }, [a]),
    u = lau(async () => {
      MKb();
      try {
        const h = await r.getSlackInstallUrl();
        await Gvl({
          storageService: n,
          openerService: e,
          credsService: i
        }, h.length > 0 ? h : null);
      } catch (h) {
        t.error("[GlassOnboardingChecklist] failed to open Slack connect flow", h);
      }
    }, [r, i, t, e, n]),
    d = lau(() => {
      o.emit({
        type: "sidebarActionRequested",
        payload: {
          actionId: "marketplace",
          customizeNavigation: {
            view: {
              kind: "browse"
            },
            recordNavigation: !1
          }
        }
      });
    }, [o]);
  return {
    connectGithub: c,
    connectSlack: u,
    installPlugins: d,
    isConnectingGithub: l
  };
}
Yn(), E(), Rt();
import { c as jKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsxs as Oto, jsx as aLt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function w_x(t) {
  const e = jKb(8),
    {
      step: n
    } = t;
  let i;
  e[0] !== n.ordinal || e[1] !== n.total ? (i = Oto("span", {
    children: [n.ordinal, "/", n.total]
  }), e[0] = n.ordinal, e[1] = n.total, e[2] = i) : i = e[2];
  const r = (n.ordinal - 1) / n.total;
  let s;
  e[3] !== r ? (s = aLt("span", {
    className: "glass-78zum5 glass-i75md2",
    children: aLt(CB, {
      value: r,
      size: "sm"
    })
  }), e[3] = r, e[4] = s) : s = e[4];
  let o;
  return e[5] !== i || e[6] !== s ? (o = Oto("span", {
    className: "glass-crlgei glass-1agbcgv glass-1qab1bc glass-78zum5 glass-6s0dn4 glass-11twubx glass-uxw1ft glass-1hc1fzr glass-cyblts glass-47corl",
    "aria-hidden": !0,
    children: [i, s]
  }), e[5] = i, e[6] = s, e[7] = o) : o = e[7], o;
}
function C_x(t) {
  const e = jKb(31),
    {
      step: n,
      isExiting: i,
      isDismissing: r,
      isConnecting: s,
      onActivate: o,
      onDismiss: a,
      onExitAnimationEnd: l
    } = t,
    c = s === void 0 ? !1 : s;
  let u;
  e[0] !== n.item.itemId ? (u = Lvx(n.item.itemId), e[0] = n.item.itemId, e[1] = u) : u = e[1];
  const d = u;
  if (d === void 0) return null;
  let h;
  e[2] !== o || e[3] !== n.item.itemId ? (h = () => o(n.item.itemId), e[2] = o, e[3] = n.item.itemId, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] !== a || e[6] !== n.item.itemId ? (f = () => a(n.item.itemId), e[5] = a, e[6] = n.item.itemId, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "glass--default-marker glass-rvj5dj glass-6s0dn4 glass-2lah0s glass-jyslct glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1043rbw glass-jbqb8w glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-4gjf66 glass-1heor9g glass-1ypdohk glass-tgyt42 glass-1k57tk5 glass-4xl6zf glass-1t137rt glass-9v5kkp glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-103ni3b"
  }, e[8] = _) : _ = e[8];
  const b = `Skip step ${n.ordinal} of ${n.total}`;
  let y;
  e[9] !== n ? (y = aLt(w_x, {
    step: n
  }), e[9] = n, e[10] = y) : y = e[10];
  let S;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (S = aLt("span", {
    className: "glass-crlgei glass-1agbcgv glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1a6rlst glass-1yxiud8 glass-yab65l glass-1043rbw glass-flfp0o glass-19aaqeu glass-uxw1ft glass-47corl glass-g01cxk glass-12ytvu6",
    "aria-hidden": !0,
    children: "Skip"
  }), e[11] = S) : S = e[11];
  let k;
  e[12] !== g || e[13] !== r || e[14] !== b || e[15] !== y ? (k = aLt(BKb, {
    title: "Getting Started",
    children: Oto("button", {
      ..._,
      "aria-label": b,
      "data-glass-onboarding-checklist-progress": !0,
      disabled: r,
      onClick: g,
      type: "button",
      children: [y, S]
    })
  }), e[12] = g, e[13] = r, e[14] = b, e[15] = y, e[16] = k) : k = e[16];
  const w = c || void 0;
  let T;
  e[17] !== c || e[18] !== d ? (T = c ? aLt(CB, {
    indeterminate: !0,
    size: "sm"
  }) : aLt($t, {
    "aria-hidden": !0,
    name: d.icon,
    size: "base",
    variant: "filled"
  }), e[17] = c, e[18] = d, e[19] = T) : T = e[19];
  const I = c ? "Connecting to GitHub" : d.label;
  let A;
  e[20] !== p || e[21] !== r || e[22] !== w || e[23] !== T || e[24] !== I ? (A = aLt(UKb, {
    "aria-busy": w,
    disabled: r,
    icon: T,
    label: I,
    onClick: p
  }), e[20] = p, e[21] = r, e[22] = w, e[23] = T, e[24] = I, e[25] = A) : A = e[25];
  let P;
  return e[26] !== i || e[27] !== l || e[28] !== A || e[29] !== k ? (P = Oto(FKb, {
    "aria-label": "Getting Started",
    "data-component": "glass-sidebar-onboarding-checklist",
    isExiting: i,
    onExitAnimationEnd: l,
    children: [k, A]
  }), e[26] = i, e[27] = l, e[28] = A, e[29] = k, e[30] = P) : P = e[30], P;
}
import { jsx as T_x } from "./react-runtime/react/esm-jsx-runtime-production.js";
function E_x(t) {
  const e = S_x(18),
    {
      items: n,
      step: i,
      isExiting: r,
      isDismissing: s,
      onDismiss: o,
      onExitAnimationEnd: a
    } = t,
    l = Qe(Zr),
    c = k_x();
  let u;
  e[0] !== l || e[1] !== n || e[2] !== i.item.itemId ? (u = y => {
    const S = oau(n);
    l.trackEvent(y, {
      stepId: i.item.itemId,
      completedCount: S.completedCount,
      totalSteps: S.totalSteps
    });
  }, e[0] = l, e[1] = n, e[2] = i.item.itemId, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== c || e[5] !== d ? (h = y => {
    switch (y) {
      case oLt.CONNECT_SCM:
        {
          d("glass.onboarding_checklist.step_clicked"), c.connectGithub();
          return;
        }
      case oLt.CONNECT_SLACK:
        {
          d("glass.onboarding_checklist.step_clicked"), c.connectSlack();
          return;
        }
      case oLt.INSTALL_PLUGINS:
        {
          d("glass.onboarding_checklist.step_clicked"), c.installPlugins();
          return;
        }
      default:
        return;
    }
  }, e[4] = c, e[5] = d, e[6] = h) : h = e[6];
  const p = h;
  let f;
  e[7] !== o || e[8] !== d ? (f = y => {
    d("glass.onboarding_checklist.step_skipped"), o(y);
  }, e[7] = o, e[8] = d, e[9] = f) : f = e[9];
  const g = f,
    _ = i.item.itemId === oLt.CONNECT_SCM && c.isConnectingGithub;
  let b;
  return e[10] !== p || e[11] !== g || e[12] !== _ || e[13] !== s || e[14] !== r || e[15] !== a || e[16] !== i ? (b = T_x(C_x, {
    isConnecting: _,
    isDismissing: s,
    isExiting: r,
    onActivate: p,
    onDismiss: g,
    onExitAnimationEnd: a,
    step: i
  }), e[10] = p, e[11] = g, e[12] = _, e[13] = s, e[14] = r, e[15] = a, e[16] = i, e[17] = b) : b = e[17], b;
}
E(), Rt(), h7(), Ss(), NA(), lMi();
import { c as I_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as x_x } from "./react-runtime/react/esm-index-production.js";
E(), h7(), mvs(), Yn();
import { c as A_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
function R_x() {
  const t = A_x(2),
    e = Qe(cMi);
  let n;
  return t[0] !== e.status ? (n = () => e.status, t[0] = e.status, t[1] = n) : n = t[1], $M(n);
}
Yn(), E(), Rt(), Ss(), s_(), Rs();
import { c as P_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as M_x, useRef as D_x, useState as lLt } from "./react-runtime/react/esm-index-production.js";
lMi(), Yn(), _Be(), S1(), Bb();
import { jsx as Y1e, jsxs as mNe } from "./react-runtime/react/esm-jsx-runtime-production.js";