import { c as Vsu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as dqb, useState as hqb } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Ri();
import { c as Sox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kox } from "./react-runtime/react/esm-index-production.js";
import { jsx as Zon, jsxs as Ksu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wox = vr ? "\u2318\u23CE" : "^\u23CE";
function Cox(t) {
  const e = Sox(33),
    {
      severity: n,
      title: i,
      subtitle: r,
      placeholder: s,
      textareaRef: o,
      onSend: a,
      onCancel: l
    } = t,
    [c, u] = kox("");
  let d;
  e[0] !== c || e[1] !== a ? (d = () => {
    const O = c.trim();
    a(O.length > 0 ? O : void 0);
  }, e[0] = c, e[1] = a, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = O => u(O.target.value), e[3] = p) : p = e[3];
  const f = p;
  let g;
  e[4] !== h ? (g = O => {
    (vr ? O.metaKey : O.ctrlKey) && O.key === "Enter" && (O.preventDefault(), h());
  }, e[4] = h, e[5] = g) : g = e[5];
  const _ = g;
  let b;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    0: {
      className: "glass-d5ft5l glass-1q8rfgd glass-16rqkct glass-2lah0s glass-1lrqy4w"
    },
    1: {
      className: "glass-d5ft5l glass-1q8rfgd glass-16rqkct glass-2lah0s glass-1szgyur"
    }
  }, e[6] = b) : b = e[6];
  const y = b[(n === "red") << 0];
  let S;
  e[7] !== y ? (S = Zon("span", {
    ...y
  }), e[7] = y, e[8] = S) : S = e[8];
  let k;
  e[9] !== i ? (k = Zon(Jt, {
    size: "sm",
    weight: "medium",
    children: i
  }), e[9] = i, e[10] = k) : k = e[10];
  let w;
  e[11] !== r ? (w = Zon(Jt, {
    color: "secondary",
    size: "sm",
    children: r
  }), e[11] = r, e[12] = w) : w = e[12];
  let T;
  e[13] !== S || e[14] !== k || e[15] !== w ? (T = Ksu("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
    children: [S, k, w]
  }), e[13] = S, e[14] = k, e[15] = w, e[16] = T) : T = e[16];
  let I;
  e[17] !== c || e[18] !== _ || e[19] !== s || e[20] !== o ? (I = Zon(Fu.Root, {
    layout: "textarea",
    size: "md",
    children: Zon(Fu.Textarea, {
      "aria-label": "Perf vote note",
      maxRows: 6,
      minRows: 2,
      onChange: f,
      onKeyDown: _,
      placeholder: s,
      ref: o,
      value: c
    })
  }), e[17] = c, e[18] = _, e[19] = s, e[20] = o, e[21] = I) : I = e[21];
  let A;
  e[22] !== l ? (A = Zon(Fn, {
    onClick: l,
    size: "sm",
    variant: "text",
    children: "Cancel"
  }), e[22] = l, e[23] = A) : A = e[23];
  let P;
  e[24] !== h ? (P = Zon(Fn, {
    kbs: wox,
    onClick: h,
    size: "sm",
    variant: "primary",
    children: "Send"
  }), e[24] = h, e[25] = P) : P = e[25];
  let M;
  e[26] !== A || e[27] !== P ? (M = Ksu("div", {
    className: "glass-78zum5 glass-13a6bvl glass-11twubx",
    children: [A, P]
  }), e[26] = A, e[27] = P, e[28] = M) : M = e[28];
  let N;
  return e[29] !== I || e[30] !== M || e[31] !== T ? (N = Ksu("div", {
    "data-component": "perf-vote-note",
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-h8yej3",
    children: [T, I, M]
  }), e[29] = I, e[30] = M, e[31] = T, e[32] = N) : N = e[32], N;
}
E(), _a(), y7();
import { c as Tox } from "./react-runtime/react/esm-compiler-runtime-production.js";
var ZNt = "glass_perf_vote_config";
function Jon(t, e) {
  return typeof t == "string" && t.trim().length > 0 ? t : e;
}
function Eox() {
  return DR(ZNt, "enabled") === !0;
}
function Iox() {
  const t = Tox(22),
    e = DR(ZNt, "tagLabel"),
    n = DR(ZNt, "yellowTooltip"),
    i = DR(ZNt, "redTooltip"),
    r = DR(ZNt, "yellowTitle"),
    s = DR(ZNt, "redTitle"),
    o = DR(ZNt, "noteSubtitle"),
    a = DR(ZNt, "notePlaceholder");
  let l;
  t[0] !== e ? (l = Jon(e, ltt.tagLabel), t[0] = e, t[1] = l) : l = t[1];
  let c;
  t[2] !== n ? (c = Jon(n, ltt.yellowTooltip), t[2] = n, t[3] = c) : c = t[3];
  let u;
  t[4] !== i ? (u = Jon(i, ltt.redTooltip), t[4] = i, t[5] = u) : u = t[5];
  let d;
  t[6] !== r ? (d = Jon(r, ltt.yellowTitle), t[6] = r, t[7] = d) : d = t[7];
  let h;
  t[8] !== s ? (h = Jon(s, ltt.redTitle), t[8] = s, t[9] = h) : h = t[9];
  let p;
  t[10] !== o ? (p = Jon(o, ltt.noteSubtitle), t[10] = o, t[11] = p) : p = t[11];
  let f;
  t[12] !== a ? (f = Jon(a, ltt.notePlaceholder), t[12] = a, t[13] = f) : f = t[13];
  let g;
  return t[14] !== l || t[15] !== c || t[16] !== u || t[17] !== d || t[18] !== h || t[19] !== p || t[20] !== f ? (g = {
    tagLabel: l,
    yellowTooltip: c,
    redTooltip: u,
    yellowTitle: d,
    redTitle: h,
    noteSubtitle: p,
    notePlaceholder: f
  }, t[14] = l, t[15] = c, t[16] = u, t[17] = d, t[18] = h, t[19] = p, t[20] = f, t[21] = g) : g = t[21], g;
}
import { jsx as Eq, jsxs as Ysu } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xox = 1200,
  JNt = {
    dot: {
      kzqmXN: "glass-1wc42o8",
      kZKoxP: "glass-egnrdp",
      kaIpWk: "glass-16rqkct",
      kmuXW: "glass-2lah0s",
      $$css: !0
    },
    dotYellow: {
      kWkggS: "glass-1lrqy4w",
      $$css: !0
    },
    dotRed: {
      kWkggS: "glass-1szgyur",
      $$css: !0
    },
    armed: {
      kMeerF: "glass-1eybxrj",
      k3XXqK: "glass-aatb59",
      kInvED: "glass-ub9m6j",
      $$css: !0
    },
    armedYellow: {
      kjBf7l: "glass-1vjtf3c",
      $$css: !0
    },
    armedRed: {
      kjBf7l: "glass-kp6jm7",
      $$css: !0
    },
    pulse: {
      kKVMdj: "glass-15wwvwb glass-1aquc0h",
      k44tkh: "glass-gyzkii",
      kyAemX: "glass-1hr7t8a",
      $$css: !0
    },
    notePopup: {
      kzqmXN: "glass-1m258z3",
      ks0D6T: "glass-1va8c73",
      kB7OPa: "glass-9f619",
      $$css: !0
    }
  };
function Aox(t) {
  const e = Vsu(3),
    n = Eox();
  let i;
  return e[0] !== n || e[1] !== t ? (i = n ? Eq(Rox, {
    ...t
  }) : null, e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
function Rox(t) {
  const e = Vsu(58),
    {
      analyticsService: n
    } = t,
    i = Iox(),
    [r, s] = CYe("perfVoteCollapsed"),
    [o, a] = hqb(),
    [l, c] = hqb(),
    u = dqb(null),
    d = dqb(null),
    h = Q8();
  let p;
  e[0] !== h || e[1] !== n || e[2] !== o ? (p = le => {
    o !== void 0 && (n.trackEvent("glass.perf_vote", le === void 0 ? {
      severity: o
    } : {
      severity: o,
      comment: le
    }), a(void 0), c(o), h.schedule(() => c(void 0), xox));
  }, e[0] = h, e[1] = n, e[2] = o, e[3] = p) : p = e[3];
  const f = p;
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = () => a(void 0), e[4] = g) : g = e[4];
  const _ = g;
  let b;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (b = le => {
    le || _();
  }, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== s ? (S = () => s(!0), e[6] = s, e[7] = S) : S = e[7];
  const k = S;
  let w;
  e[8] !== s ? (w = () => s(!1), e[8] = s, e[9] = w) : w = e[9];
  const T = w;
  if (r) {
    let le;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (le = Eq(to, {
      title: "Show perf vote"
    }), e[10] = le) : le = e[10];
    let ce;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (ce = Eq("span", {
      className: "glass-16rqkct glass-2lah0s glass-1v4s8kt glass-ols6we glass-h2p6ru"
    }), e[11] = ce) : ce = e[11];
    let ae;
    return e[12] !== T ? (ae = Eq(Cs, {
      content: le,
      children: Eq("button", {
        "aria-label": "Show perf vote",
        "data-component": "perf-vote-collapsed",
        onClick: T,
        type: "button",
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-16bvwqk glass-17n66dt glass-exx8yu glass-yri2b glass-18d9i69 glass-1c1uobl glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-qjnua1 glass-1mh7f6w glass-1ypdohk glass-lvsv26 glass-15406qy glass-7pq1vu glass-6ekqhr glass-q65fj5 glass-9v5kkp glass-1725o6r glass-1agwx5t",
        children: ce
      })
    }), e[12] = T, e[13] = ae) : ae = e[13], ae;
  }
  let I;
  e[14] !== i.tagLabel ? (I = Eq("span", {
    "data-component": "perf-vote-tag",
    className: "glass-3nfvp2 glass-6s0dn4 glass-43o282 glass-1gv78wz glass-19bzwdx glass-1cea8gx glass-v853mj glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1xbp3ya glass-1ezjh69 glass-1v8suop glass-1uii10k glass-1e1y6u3 glass-1xvwvse glass-1izesbo glass-vwhms9 glass-1s688f glass-2ujxvm glass-o5v014 glass-tvhhri glass-uxw1ft glass-87ps6o",
    children: i.tagLabel
  }), e[14] = i.tagLabel, e[15] = I) : I = e[15];
  const A = o === "yellow",
    P = l === "yellow";
  let M;
  e[16] !== i.yellowTooltip || e[17] !== A || e[18] !== P ? (M = Eq(pqb, {
    armed: A,
    onVote: a,
    pulsing: P,
    severity: "yellow",
    title: i.yellowTooltip
  }), e[16] = i.yellowTooltip, e[17] = A, e[18] = P, e[19] = M) : M = e[19];
  const N = o === "red",
    O = l === "red";
  let U;
  e[20] !== i.redTooltip || e[21] !== N || e[22] !== O ? (U = Eq(pqb, {
    armed: N,
    onVote: a,
    pulsing: O,
    severity: "red",
    title: i.redTooltip
  }), e[20] = i.redTooltip, e[21] = N, e[22] = O, e[23] = U) : U = e[23];
  let j;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (j = Eq(to, {
    title: "Hide perf vote"
  }), e[24] = j) : j = e[24];
  let $;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    0: {
      className: "glass-1agbcgv glass-crlgei glass-3nfvp2 glass-19991ni glass-g3p6pi glass-6ekqhr glass-g01cxk"
    },
    1: {
      className: "glass-1agbcgv glass-crlgei glass-3nfvp2 glass-19991ni glass-g3p6pi glass-6ekqhr glass-1hc1fzr"
    }
  }, e[25] = $) : $ = e[25];
  const H = $[(l === void 0) << 0];
  let W;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (W = Eq($t, {
    name: "chevron-right-small"
  }), e[26] = W) : W = e[26];
  let z;
  e[27] !== H ? (z = Eq("span", {
    ...H,
    children: W
  }), e[27] = H, e[28] = z) : z = e[28];
  let K;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    0: {
      className: "glass-1agbcgv glass-crlgei glass-3nfvp2 glass-19991ni glass-g3p6pi glass-6ekqhr glass-1hc1fzr"
    },
    1: {
      className: "glass-1agbcgv glass-crlgei glass-3nfvp2 glass-19991ni glass-g3p6pi glass-6ekqhr glass-g01cxk"
    }
  }, e[29] = K) : K = e[29];
  const G = K[(l === void 0) << 0];
  let Y;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (Y = Eq($t, {
    name: "check-circle"
  }), e[30] = Y) : Y = e[30];
  let Q;
  e[31] !== G ? (Q = Eq("span", {
    "aria-hidden": !0,
    ...G,
    children: Y
  }), e[31] = G, e[32] = Q) : Q = e[32];
  let X;
  e[33] !== k || e[34] !== z || e[35] !== Q ? (X = Eq(Cs, {
    content: j,
    children: Ysu("button", {
      "aria-label": "Hide perf vote",
      "data-component": "perf-vote-collapse",
      onClick: k,
      type: "button",
      className: "glass-l56j7k glass-9f619 glass-16bvwqk glass-17n66dt glass-exx8yu glass-yri2b glass-18d9i69 glass-1c1uobl glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-qjnua1 glass-1mh7f6w glass-1ypdohk glass-lvsv26 glass-15406qy glass-7pq1vu glass-6ekqhr glass-q65fj5 glass-9v5kkp glass-1725o6r glass-1agwx5t glass-rvj5dj glass-6s0dn4 glass-1o2pa38",
      children: [z, Q]
    })
  }), e[33] = k, e[34] = z, e[35] = Q, e[36] = X) : X = e[36];
  let ee;
  e[37] !== l || e[38] !== U || e[39] !== X || e[40] !== I || e[41] !== M ? (ee = Ysu("div", {
    "data-ack": l,
    "data-component": "perf-vote",
    ref: u,
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-17n66dt",
    children: [I, M, U, X]
  }), e[37] = l, e[38] = U, e[39] = X, e[40] = I, e[41] = M, e[42] = ee) : ee = e[42];
  const te = o !== void 0;
  let ie;
  e[43] !== i.notePlaceholder || e[44] !== i.noteSubtitle || e[45] !== i.redTitle || e[46] !== i.yellowTitle || e[47] !== o || e[48] !== f ? (ie = o === void 0 ? null : Eq(Cox, {
    onCancel: _,
    onSend: f,
    placeholder: i.notePlaceholder,
    severity: o,
    subtitle: i.noteSubtitle,
    textareaRef: d,
    title: o === "red" ? i.redTitle : i.yellowTitle
  }), e[43] = i.notePlaceholder, e[44] = i.noteSubtitle, e[45] = i.redTitle, e[46] = i.yellowTitle, e[47] = o, e[48] = f, e[49] = ie) : ie = e[49];
  let re;
  e[50] !== ie ? (re = Eq(fR.Popup, {
    anchor: u,
    "aria-label": "Perf vote note",
    initialFocus: d,
    offset: 6,
    placement: "bottom-end",
    surfaceStyle: JNt.notePopup,
    children: ie
  }), e[50] = ie, e[51] = re) : re = e[51];
  let se;
  e[52] !== te || e[53] !== re ? (se = Eq(fR.Root, {
    onOpenChange: y,
    open: te,
    children: re
  }), e[52] = te, e[53] = re, e[54] = se) : se = e[54];
  let oe;
  return e[55] !== ee || e[56] !== se ? (oe = Ysu(bne, {
    children: [ee, se]
  }), e[55] = ee, e[56] = se, e[57] = oe) : oe = e[57], oe;
}
function pqb(t) {
  const e = Vsu(19),
    {
      severity: n,
      armed: i,
      pulsing: r,
      title: s,
      onVote: o
    } = t;
  let a;
  e[0] !== o || e[1] !== n ? (a = () => o(n), e[0] = o, e[1] = n, e[2] = a) : a = e[2];
  const l = a,
    c = n === "red";
  let u;
  e[3] !== s ? (u = Eq(to, {
    title: s
  }), e[3] = s, e[4] = u) : u = e[4];
  let d;
  e[5] !== i || e[6] !== c || e[7] !== r ? (d = Ma(JNt.dot, c ? JNt.dotRed : JNt.dotYellow, i && JNt.armed, i && (c ? JNt.armedRed : JNt.armedYellow), r && JNt.pulse), e[5] = i, e[6] = c, e[7] = r, e[8] = d) : d = e[8];
  let h;
  e[9] !== d ? (h = Eq("span", {
    ...d
  }), e[9] = d, e[10] = h) : h = e[10];
  let p;
  e[11] !== l || e[12] !== n || e[13] !== h || e[14] !== s ? (p = Eq("button", {
    "aria-label": s,
    "data-component": "perf-vote-dot",
    "data-severity": n,
    onClick: l,
    type: "button",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-16bvwqk glass-17n66dt glass-exx8yu glass-yri2b glass-18d9i69 glass-1c1uobl glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1043rbw glass-jbqb8w glass-qjnua1 glass-1mh7f6w glass-1ypdohk glass-lvsv26 glass-15406qy glass-7pq1vu glass-6ekqhr glass-q65fj5 glass-9v5kkp glass-1725o6r glass-1agwx5t",
    children: h
  }), e[11] = l, e[12] = n, e[13] = h, e[14] = s, e[15] = p) : p = e[15];
  let f;
  return e[16] !== u || e[17] !== p ? (f = Eq(Cs, {
    content: u,
    children: p
  }), e[16] = u, e[17] = p, e[18] = f) : f = e[18], f;
}
E(), Rt(), nf(), Rs(), pu(), IL(), kd(), zf(), Yn();
import { c as Pox } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Mox } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), xh(), Mu(), mI(), R2(), s_(), pf(), Rs(), Yn(), S1(), ree(), Cu(), xc(), dy();
import { c as eLt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Dox, useId as Nox, useMemo as eJi, useRef as Lox, useState as tJi } from "./react-runtime/react/esm-index-production.js";
E(), Gd();
var Oox = 6;
function mqb(t, e) {
  if (e === void 0) return t;
  const n = s => s === void 0 || s > e,
    i = t.pending.filter(s => s.status === "inviting" || n(s.invitedStamp)),
    r = [...t.removedStamps].filter(([, s]) => n(s));
  return i.length === t.pending.length && r.length === t.removedStamps.size ? t : {
    pending: i,
    removedStamps: new Map(r)
  };
}
function Fox(t) {
  return {
    userId: t.id,
    name: t.name.trim() || t.email,
    email: t.email,
    profilePictureUrl: t.profilePictureUrl
  };
}
function nto(t) {
  const e = t?.trim().toLowerCase();
  return e === "" ? void 0 : e;
}
function Box(t, e, n = new Set()) {
  const i = [],
    r = new Set(),
    s = new Set(),
    o = (h, p) => {
      h !== void 0 && r.add(h);
      const f = nto(p);
      f !== void 0 && s.add(f);
    },
    a = (h, p) => {
      const f = nto(p);
      return h !== void 0 && r.has(h) || f !== void 0 && s.has(f);
    },
    l = h => h !== void 0 && n.has(h),
    c = t?.sessions ?? [],
    u = c.find(h => h.isRoot),
    d = c.filter(h => !h.isRoot && !l(h.userId));
  for (const h of u === void 0 ? d : [u, ...d]) !h.isRoot && a(h.userId, h.email) || (o(h.userId, h.email), i.push({
    key: `session:${h.sessionBcId}`,
    kind: h.isRoot ? "owner" : "member",
    userId: h.userId,
    name: h.displayName.trim() || h.email || "Unknown",
    email: h.email,
    profilePictureUrl: h.profilePictureUrl,
    isViewer: h.isCaller
  }));
  for (const h of t?.invitees ?? []) l(h.userId) || a(h.userId, h.email) || (o(h.userId, h.email), i.push({
    key: `invitee:${h.userId}`,
    kind: "invited",
    userId: h.userId,
    name: h.displayName.trim() || h.email || "Unknown",
    email: h.email,
    profilePictureUrl: h.profilePictureUrl,
    isViewer: !1
  }));
  for (const h of e) a(h.userId, h.email) || (o(h.userId, h.email), i.push({
    key: `pending:${h.userId}`,
    kind: h.status === "inviting" ? "inviting" : "invited",
    userId: h.userId,
    name: h.name,
    email: h.email,
    profilePictureUrl: h.profilePictureUrl,
    isViewer: !1
  }));
  return i;
}
function Uox(t, e, n = new Set()) {
  const i = new Set(),
    r = new Set(),
    s = (a, l) => {
      a !== void 0 && i.add(a);
      const c = nto(l);
      c !== void 0 && r.add(c);
    },
    o = (a, l) => {
      (a === void 0 || !n.has(a)) && s(a, l);
    };
  for (const a of t?.sessions ?? []) o(a.userId, a.email);
  for (const a of t?.invitees ?? []) o(a.userId, a.email);
  for (const a of e) s(a.userId, a.email);
  return {
    userIds: i,
    emails: r
  };
}
function fqb(t, e) {
  const n = nto(t.email);
  return e.userIds.has(t.userId) || n !== void 0 && e.emails.has(n);
}
function jox(t, e) {
  const n = t.name.toLowerCase();
  if (n.startsWith(e)) return 0;
  if (n.split(/\s+/).some(i => i.startsWith(e))) return 1;
  if (t.email.toLowerCase().startsWith(e)) return 2;
}
function $ox(t, e, n, i = Oox) {
  const r = e.trim().toLowerCase();
  if (r === "") return [];
  const s = [];
  for (const o of t) {
    if (fqb(o, n)) continue;
    const a = jox(o, r);
    a !== void 0 && s.push({
      candidate: o,
      rank: a
    });
  }
  return s.sort((o, a) => o.rank - a.rank || o.candidate.name.localeCompare(a.candidate.name) || o.candidate.email.localeCompare(a.candidate.email)), s.slice(0, i).map(({
    candidate: o
  }) => o);
}
function Hox(t, e) {
  return t.every(n => fqb(n, e));
}
function Xsu(t) {
  const e = t instanceof Error ? Ts.from(t).rawMessage.trim() : "";
  return e === "" || e === "Error" ? "Please try again." : e;
}
function gqb(t, e) {
  return `Couldn't invite ${t}. ${Xsu(e)}`;
}
function Wox(t) {
  return t.some(e => e.kind === "owner" && e.isViewer);
}
function Gox(t) {
  if (!(t.kind !== "member" && t.kind !== "invited" || t.isViewer)) return t.userId;
}
function qox(t, e) {
  return `Couldn't remove ${t}. ${Xsu(e)}`;
}
function zox(t) {
  const e = t.trim().split(/\s+/).filter(Boolean);
  if (e.length === 0) return "?";
  const n = e[0][0] ?? "",
    i = e.length > 1 ? e[e.length - 1][0] ?? "" : "";
  return (n + i).toUpperCase();
}
E5n();
import { jsx as ek, Fragment as ito, jsxs as _ue } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vqb = 300 * 1e3,
  Vox = {
    statusText: {
      kzQI83: "glass-1iyjqo2",
      k7Eaqz: "glass-euugli",
      $$css: !0
    }
  };
function Kox(t, e) {
  if (!t.has(e)) return t;
  const n = new Set(t);
  return n.delete(e), n;
}
var _qb = {
  pending: [],
  removedStamps: new Map()
};
function Yox() {
  const t = eLt(7),
    [e, n] = tJi(Xox);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = new Map(), t[0] = i) : i = t[0];
  const r = Lox(i);
  let s;
  t[1] !== e ? (s = c => e.get(c) ?? _qb, t[1] = e, t[2] = s) : s = t[2];
  let o, a;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (o = (c, u) => n(d => {
    const h = d.get(c) ?? _qb,
      p = u(h);
    if (p === h) return d;
    const f = new Map(d);
    return p.pending.length === 0 && p.removedStamps.size === 0 ? f.delete(c) : f.set(c, p), f;
  }), a = c => {
    let u = r.current.get(c);
    return u === void 0 && (u = new Set(), r.current.set(c, u)), u;
  }, t[3] = o, t[4] = a) : (o = t[3], a = t[4]);
  let l;
  return t[5] !== s ? (l = {
    get: s,
    update: o,
    invitingUserIds: a
  }, t[5] = s, t[6] = l) : l = t[6], l;
}
function Xox() {
  return new Map();
}
function Qox(t) {
  const e = eLt(10),
    n = Qe(ts);
  let i;
  e[0] !== t ? (i = ["glass-project-invite-team-members", t], e[0] = t, e[1] = i) : i = e[1];
  let r;
  e[2] !== n || e[3] !== t ? (r = async l => {
    const {
      signal: c
    } = l;
    return t === void 0 ? [] : (await (await n.dashboardClient()).getTeamMembers(new MZr({
      teamId: t
    }), {
      signal: c
    })).teamMembers.filter(Zox).map(Fox);
  }, e[2] = n, e[3] = t, e[4] = r) : r = e[4];
  const s = t !== void 0;
  let o;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (o = rS(1), e[5] = o) : o = e[5];
  let a;
  return e[6] !== i || e[7] !== r || e[8] !== s ? (a = {
    queryKey: i,
    queryFn: r,
    enabled: s,
    retry: o,
    staleTime: vqb,
    gcTime: vqb,
    refetchOnWindowFocus: !1
  }, e[6] = i, e[7] = r, e[8] = s, e[9] = a) : a = e[9], em(a, T5n);
}
function Zox(t) {
  return !t.isRemoved;
}
function bqb(t) {
  const e = eLt(5),
    {
      name: n,
      profilePictureUrl: i
    } = t;
  let r;
  e[0] !== n ? (r = zox(n), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = ek(rG, {
    alt: "",
    fallback: r,
    size: "xl",
    src: i
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
function yqb(t) {
  const e = eLt(22),
    {
      text: n,
      query: i
    } = t;
  let r, s;
  if (e[0] !== i || e[1] !== n) {
    r = i.trim().toLowerCase();
    const h = n.toLowerCase();
    if (s = -1, r !== "") if (h.startsWith(r)) s = 0;else {
      const p = h.search(new RegExp(`\\s${r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`));
      s = p === -1 ? -1 : p + 1;
    }
    e[0] = i, e[1] = n, e[2] = r, e[3] = s;
  } else r = e[2], s = e[3];
  if (s === -1) {
    let h;
    return e[4] !== n ? (h = ek(ito, {
      children: n
    }), e[4] = n, e[5] = h) : h = e[5], h;
  }
  const o = s + r.length;
  let a;
  e[6] !== s || e[7] !== n ? (a = n.slice(0, s), e[6] = s, e[7] = n, e[8] = a) : a = e[8];
  let l;
  e[9] !== o || e[10] !== s || e[11] !== n ? (l = n.slice(s, o), e[9] = o, e[10] = s, e[11] = n, e[12] = l) : l = e[12];
  let c;
  e[13] !== l ? (c = ek("span", {
    className: "glass-1s688f",
    children: l
  }), e[13] = l, e[14] = c) : c = e[14];
  let u;
  e[15] !== o || e[16] !== n ? (u = n.slice(o), e[15] = o, e[16] = n, e[17] = u) : u = e[17];
  let d;
  return e[18] !== a || e[19] !== c || e[20] !== u ? (d = _ue(ito, {
    children: [a, c, u]
  }), e[18] = a, e[19] = c, e[20] = u, e[21] = d) : d = e[21], d;
}
function Sqb(t) {
  const e = eLt(4),
    {
      row: n
    } = t;
  switch (n.kind) {
    case "owner":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = ek(Cs, {
          content: "The Project owner can't be changed or removed",
          children: _ue("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-11twubx",
            "data-testid": "project-invite-owner-badge",
            children: [ek($t, {
              "aria-hidden": !0,
              name: "lock-locked",
              size: 12
            }), ek(Jt, {
              color: "secondary",
              size: "sm",
              children: "Owner"
            })]
          })
        }), e[0] = i) : i = e[0], i;
      }
    case "member":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = ek(Jt, {
          color: "tertiary",
          size: "sm",
          children: "Member"
        }), e[1] = i) : i = e[1], i;
      }
    case "invited":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = ek(Jt, {
          color: "tertiary",
          size: "sm",
          children: "Invited"
        }), e[2] = i) : i = e[2], i;
      }
    case "inviting":
      {
        let i;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = _ue("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-11twubx",
          children: [ek($t, {
            "aria-hidden": !0,
            modifier: "spin",
            name: "loading",
            size: 12
          }), ek(Jt, {
            color: "tertiary",
            size: "sm",
            children: "Inviting\u2026"
          })]
        }), e[3] = i) : i = e[3], i;
      }
  }
}
function Jox(t) {
  const e = eLt(11),
    {
      row: n,
      removing: i,
      onRemove: r
    } = t;
  if (i) {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = _ue("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-11twubx",
      children: [ek($t, {
        "aria-hidden": !0,
        modifier: "spin",
        name: "loading",
        size: 12
      }), ek(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Removing\u2026"
      })]
    }), e[0] = c) : c = e[0], c;
  }
  if (r === void 0) {
    let c;
    return e[1] !== n ? (c = ek(Sqb, {
      row: n
    }), e[1] = n, e[2] = c) : c = e[2], c;
  }
  const s = `Remove ${n.name}`;
  let o;
  e[3] !== n ? (o = ek(Sqb, {
    row: n
  }), e[3] = n, e[4] = o) : o = e[4];
  let a;
  e[5] !== s || e[6] !== r ? (a = ek(Cs, {
    content: "Remove",
    children: ek(co, {
      "aria-label": s,
      "data-testid": "project-invite-remove",
      icon: "x",
      onClick: r,
      size: "sm",
      tone: "tertiary",
      variant: "text"
    })
  }), e[5] = s, e[6] = r, e[7] = a) : a = e[7];
  let l;
  return e[8] !== o || e[9] !== a ? (l = _ue("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-11twubx",
    children: [o, a]
  }), e[8] = o, e[9] = a, e[10] = l) : l = e[10], l;
}
function eax(t) {
  const e = eLt(19),
    {
      row: n,
      removing: i,
      onRemove: r
    } = t;
  let s;
  e[0] !== n.name || e[1] !== n.profilePictureUrl ? (s = ek(bqb, {
    name: n.name,
    profilePictureUrl: n.profilePictureUrl
  }), e[0] = n.name, e[1] = n.profilePictureUrl, e[2] = s) : s = e[2];
  const o = n.isViewer ? `${n.name} (you)` : n.name;
  let a;
  e[3] !== o ? (a = ek(Jt, {
    size: "sm",
    truncate: !0,
    weight: "medium",
    children: o
  }), e[3] = o, e[4] = a) : a = e[4];
  let l;
  e[5] !== n.email ? (l = n.email !== void 0 && n.email !== "" ? ek(Jt, {
    color: "tertiary",
    size: "xs",
    truncate: !0,
    children: n.email
  }) : null, e[5] = n.email, e[6] = l) : l = e[6];
  let c;
  e[7] !== a || e[8] !== l ? (c = _ue("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-euugli",
    children: [a, l]
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9];
  let u;
  e[10] !== r || e[11] !== i || e[12] !== n ? (u = ek(Jox, {
    onRemove: r,
    removing: i,
    row: n
  }), e[10] = r, e[11] = i, e[12] = n, e[13] = u) : u = e[13];
  let d;
  return e[14] !== n.kind || e[15] !== s || e[16] !== c || e[17] !== u ? (d = _ue("li", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1ba4aug glass-9f619 glass-y3jwiz glass-4q8mmk glass-1043rbw",
    "data-kind": n.kind,
    "data-testid": "project-invite-member-row",
    children: [s, c, u]
  }), e[14] = n.kind, e[15] = s, e[16] = c, e[17] = u, e[18] = d) : d = e[18], d;
}
function ean(t) {
  const e = eLt(10),
    {
      icon: n,
      message: i,
      onRetry: r
    } = t;
  let s;
  e[0] !== n ? (s = n === "loading" ? ek($t, {
    "aria-hidden": !0,
    modifier: "spin",
    name: "loading",
    size: 12
  }) : n === "warning" ? ek($t, {
    "aria-hidden": !0,
    name: "warning",
    size: 12
  }) : null, e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = ek(Jt, {
    color: "tertiary",
    rootStyle: Vox.statusText,
    size: "sm",
    children: i
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== r ? (a = r !== void 0 ? ek(Fn, {
    onClick: r,
    size: "sm",
    variant: "ghost",
    children: "Retry"
  }) : null, e[4] = r, e[5] = a) : a = e[5];
  let l;
  return e[6] !== s || e[7] !== o || e[8] !== a ? (l = _ue("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1ba4aug glass-4q8mmk",
    role: "status",
    children: [s, o, a]
  }), e[6] = s, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}