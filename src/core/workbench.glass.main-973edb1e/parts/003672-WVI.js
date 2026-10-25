function WVI(t) {
  return !t.claudeCodeInstalled || !t.hasSomethingToSync || t.dismissed ? !1 : !(t.chatsEnabled && t.pluginsEnabled);
}
function l$b(t) {
  const e = HVI(6),
    n = t?.scan ?? !1,
    i = _l("import_cc_conversation_default"),
    r = _7("importClaudeCodeAgents", i),
    s = _7("thirdPartyExtensibilityEnabled", !0),
    o = _7("dismissedClaudeCodeImportCta", !1),
    a = _l("import_cc_conversation"),
    {
      chatCount: l,
      pluginCount: c,
      claudeCodeInstalled: u
    } = Pn_(n && a),
    d = n ? (l ?? 0) > 0 || (c ?? 0) > 0 : !0,
    h = n ? u === !0 : !0,
    p = r === !0,
    f = s === !0,
    g = o === !0;
  let _;
  return e[0] !== d || e[1] !== h || e[2] !== p || e[3] !== f || e[4] !== g ? (_ = WVI({
    claudeCodeInstalled: h,
    hasSomethingToSync: d,
    chatsEnabled: p,
    pluginsEnabled: f,
    dismissed: g
  }), e[0] = d, e[1] = h, e[2] = p, e[3] = f, e[4] = g, e[5] = _) : _ = e[5], a && _;
}
import { jsx as _Hn, jsxs as c$b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GVI() {
  const t = UVI(47);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = {
    scan: !1
  }, t[0] = e) : e = t[0];
  const n = l$b(e),
    i = X4s("claude-code-import"),
    r = Qe(Vu),
    s = Qe(Zr),
    {
      openModal: o
    } = wee(),
    [a, l] = $VI(!1),
    c = jVI(!1);
  let u, d;
  t[1] !== s || t[2] !== i || t[3] !== n ? (u = () => {
    !n || i || c.current || (c.current = !0, s.trackEvent("glass.claude_code_import.cta_shown"));
  }, d = [s, i, n], t[1] = s, t[2] = i, t[3] = n, t[4] = u, t[5] = d) : (u = t[4], d = t[5]), a$b(u, d);
  let h, p;
  t[6] !== i ? (h = () => {
    i && l(!1);
  }, p = [i], t[6] = i, t[7] = h, t[8] = p) : (h = t[7], p = t[8]), a$b(h, p);
  let f;
  t[9] !== s || t[10] !== o ? (f = () => {
    s.trackEvent("glass.claude_code_import.cta_clicked"), o("claude-code-import");
  }, t[9] = s, t[10] = o, t[11] = f) : f = t[11];
  const g = f;
  let _;
  t[12] !== g ? (_ = te => {
    te.target !== te.currentTarget || te.key !== "Enter" && te.key !== " " || (te.preventDefault(), g());
  }, t[12] = g, t[13] = _) : _ = t[13];
  const b = _;
  let y;
  t[14] !== s || t[15] !== r ? (y = te => {
    te.stopPropagation(), s.trackEvent("glass.claude_code_import.cta_dismissed"), l(!1), gg(r, "dismissedClaudeCodeImportCta", !0);
  }, t[14] = s, t[15] = r, t[16] = y) : y = t[16];
  const S = y;
  if (!n) return null;
  let k;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    0: {
      className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-g01cxk glass-47corl glass-19991ni glass-7pq1vu glass-12w9bfk glass-19frgs0"
    },
    1: {
      className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-19991ni glass-7pq1vu glass-12w9bfk glass-19frgs0 glass-1hc1fzr glass-67bb7w"
    }
  }, t[17] = k) : k = t[17];
  const w = k[!!a << 0];
  let T;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (T = {
    0: {
      className: "glass-78zum5 glass-9f619 glass-h8yej3 glass-l56j7k glass-47corl glass-1hc1fzr glass-19991ni glass-1bqoo3p glass-12w9bfk glass-19frgs0"
    },
    1: {
      className: "glass-78zum5 glass-9f619 glass-h8yej3 glass-l56j7k glass-19991ni glass-1bqoo3p glass-12w9bfk glass-19frgs0 glass-g01cxk glass-47corl"
    }
  }, t[18] = T) : T = t[18];
  const I = T[!!i << 0];
  let A;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    0: {
      className: "glass-1n2onr6 glass-3nfvp2 glass-9f619 glass-193iq5w glass-ezivpi glass-6s0dn4 glass-1717udv glass-c342km glass-ng3xce glass-2u8bby glass-jbqb8w glass-1ypdohk glass-dpxx8g glass-67bb7w"
    },
    1: {
      className: "glass-1n2onr6 glass-3nfvp2 glass-9f619 glass-193iq5w glass-ezivpi glass-6s0dn4 glass-1717udv glass-c342km glass-ng3xce glass-2u8bby glass-jbqb8w glass-1ypdohk glass-dpxx8g glass-47corl"
    }
  }, t[19] = A) : A = t[19];
  const P = A[!!i << 0],
    M = i || void 0,
    N = i || void 0;
  let O;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (O = () => l(!1), t[20] = O) : O = t[20];
  let U;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (U = () => l(!0), t[21] = U) : U = t[21];
  let j, $;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (j = () => l(!0), $ = () => l(!1), t[22] = j, t[23] = $) : (j = t[22], $ = t[23]);
  let H;
  t[24] !== P.style ? (H = {
    ...P.style,
    gap: 16
  }, t[24] = P.style, t[25] = H) : H = t[25];
  const W = i ? -1 : 0;
  let z;
  t[26] === Symbol.for("react.memo_cache_sentinel") ? (z = _Hn("span", {
    className: "glass-2lah0s",
    children: _Hn(ut_, {
      size: "sm"
    })
  }), t[26] = z) : z = t[26];
  let K;
  t[27] === Symbol.for("react.memo_cache_sentinel") ? (K = c$b("span", {
    className: "glass-78zum5 glass-dt5ytf glass-xhr3t glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-euugli",
    children: [_Hn("span", {
      className: "glass-1ghz6dp glass-11wthnw glass-1ja60sm glass-vu1jfw glass-b3r6kr glass-lyipyv glass-uxw1ft glass-k50ysn glass-1wd3ewq",
      children: "Import your Claude Code conversations"
    }), _Hn("span", {
      className: "glass-1ghz6dp glass-11wthnw glass-1ja60sm glass-vu1jfw glass-b3r6kr glass-lyipyv glass-uxw1ft glass-o1l8bm glass-19aaqeu",
      children: "Sync your chats and continue them in Cursor"
    })]
  }), t[27] = K) : K = t[27];
  const G = a || void 0;
  let Y;
  t[28] !== w.style ? (Y = {
    ...w.style,
    marginInlineStart: 8
  }, t[28] = w.style, t[29] = Y) : Y = t[29];
  let Q;
  t[30] !== w.className || t[31] !== S || t[32] !== G || t[33] !== Y ? (Q = _Hn(co, {
    size: "sm",
    "aria-label": "Dismiss",
    className: w.className,
    "data-visible": G,
    icon: "close",
    onClick: S,
    style: Y,
    rounded: !0,
    variant: "secondary"
  }), t[30] = w.className, t[31] = S, t[32] = G, t[33] = Y, t[34] = Q) : Q = t[34];
  let X;
  t[35] !== P || t[36] !== b || t[37] !== g || t[38] !== N || t[39] !== H || t[40] !== W || t[41] !== Q ? (X = c$b("div", {
    ...P,
    "aria-hidden": N,
    onBlur: O,
    onClick: g,
    onFocus: U,
    onKeyDown: b,
    onMouseEnter: j,
    onMouseLeave: $,
    role: "button",
    style: H,
    tabIndex: W,
    children: [z, K, Q]
  }), t[35] = P, t[36] = b, t[37] = g, t[38] = N, t[39] = H, t[40] = W, t[41] = Q, t[42] = X) : X = t[42];
  let ee;
  return t[43] !== I || t[44] !== M || t[45] !== X ? (ee = _Hn("div", {
    ...I,
    "data-component": "claude-code-import-cta",
    "data-hidden-while-modal": M,
    children: X
  }), t[43] = I, t[44] = M, t[45] = X, t[46] = ee) : ee = t[46], ee;
}
E(), ux(), Rt(), ba(), Ri(), F9e(), _I(), Iin(), Ss(), bs(), F_(), kDe(), Uk(), T1e();
import { c as u$b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as DZi, useRef as qVI, useState as bHn } from "./react-runtime/react/esm-index-production.js";
E();
import { c as zVI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VVI, useEffectEvent as KVI, useRef as d$b } from "./react-runtime/react/esm-index-production.js";
function YVI(t, e, n) {
  const i = zVI(7),
    r = KVI(t),
    s = d$b(e),
    o = d$b(e);
  let a;
  i[0] !== e || i[1] !== n || i[2] !== r ? (a = () => {
    if (e === null) {
      o.current = null, s.current = null;
      return;
    }
    if (n) return;
    const c = o.current !== e;
    o.current = e;
    const u = c ? e : s.current ?? e;
    let d = Date.now(),
      h = u,
      p,
      f;
    const g = () => {
      d = Date.now(), h = e, s.current = e, r();
    };
    return u === e ? p = setInterval(g, e) : f = setTimeout(() => {
      g(), p = setInterval(g, e);
    }, u), () => {
      f !== void 0 && clearTimeout(f), p !== void 0 && clearInterval(p);
      const _ = Date.now() - d;
      s.current = Math.max(0, h - _);
    };
  }, i[0] = e, i[1] = n, i[2] = r, i[3] = a) : a = i[3];
  let l;
  i[4] !== e || i[5] !== n ? (l = [e, n], i[4] = e, i[5] = n, i[6] = l) : l = i[6], VVI(a, l);
}
Yn(), VYl(), fu();
import { jsx as HNt, jsxs as beo } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Aru = {
    sizerText: {
      kJuA4N: "glass-1azrgbz",
      kHjlTd: "glass-j0a0fe",
      k8aIck: "glass-sdcz8n",
      kCnWlW: "glass-1agnjet",
      $$css: !0
    },
    closeButton: {
      kzQI83: "glass-1c4vz4f",
      kmuXW: "glass-2lah0s",
      kCS8Yb: "glass-dl72j9",
      kSiTet: "glass-g01cxk glass-9l0ti8",
      kfzvcC: "glass-47corl glass-1lxcfhq",
      k1ekBW: "glass-19991ni",
      kIyJzY: "glass-gdialr",
      kAMwcw: "glass-1ys8gui",
      $$css: !0
    }
  },
  XVI = "product_tips_config",
  QVI = /(\s+)/,
  h$b = "Tip dismissed. You can turn off future tips in Settings",
  p$b = 1e3,
  ZVI = 160,
  JVI = 3e3,
  m$b = "glass",
  eKI = /\bctrl\b/gi,
  tKI = /\{\{\s*key:\s*([^}|]+?)\s*(?:\|([^}]*?))?\s*\}\}/g;
function f$b(t) {
  const e = u$b(3),
    n = Qe(Pr);
  let i;
  return e[0] !== n || e[1] !== t ? (i = n.getDynamicConfigParamProperty(XVI, t), e[0] = n, e[1] = t, e[2] = i) : i = e[2], YO(i);
}
function nKI(t) {
  return t.map(e => ({
    ...e,
    text: e.text.trim()
  })).filter(e => e.targetSurfaces.includes("glass") && e.text.length > 0);
}
function iKI(t, e) {
  const n = t.get(Uh.EMPTY_STATE_SEEN_TIP_IDS, qo.APPLICATION);
  if (n === void 0) return [];
  try {
    const i = JSON.parse(n);
    if (!Array.isArray(i)) return [];
    const r = [],
      s = new Set();
    for (const o of i) typeof o != "string" || !e.has(o) || s.has(o) || (r.push(o), s.add(o));
    return r;
  } catch {
    return [];
  }
}
function rKI(t, e) {
  t.store(Uh.EMPTY_STATE_SEEN_TIP_IDS, JSON.stringify(e), qo.APPLICATION, qg.USER);
}
function Rru(t) {
  if (t.length !== 0) return t[Math.floor(Math.random() * t.length)];
}
function g$b(t, e, n) {
  const i = new Set(e.map(u => u.id)),
    r = iKI(t, i),
    s = new Set(r),
    o = e.filter(u => !s.has(u.id) && u.id !== n),
    a = e.filter(u => u.id !== n),
    l = Rru(o) ?? Rru(a) ?? Rru(e);
  if (l === void 0) return;
  const c = s.has(l.id) ? r : [...r, l.id];
  return rKI(t, c.length >= i.size ? [l.id] : c), l;
}
function v$b(t) {
  const e = [];
  let n = 0;
  for (const i of t.split(QVI)) {
    if (i.length === 0) continue;
    const r = `${i}-${n}`;
    n += i.length, e.push(i.startsWith("/") || i.startsWith("@") ? HNt("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-193iq5w glass-5pb957 glass-g31tg3 glass-1mmyrcj glass-43mhey glass-1e1y6u3 glass-15k9ube glass-yh5bb9 glass-1heor9g",
      children: i
    }, r) : i);
  }
  return e;
}
function sKI(t, e) {
  return t.replace(tKI, (n, i, r) => {
    const s = e(i);
    return s !== void 0 && s.length > 0 ? s : r ?? "";
  });
}
function oKI(t, e) {
  return e ? t.replace(eKI, "\u2318") : t;
}
function aKI({
  clientVersion: t,
  minClientVersion: e
}) {
  if (e.trim().length === 0) return !1;
  const n = e.trim();
  try {
    const i = eQt(n);
    if (i !== null) {
      const o = Eag(i);
      if (o !== null && o.prerelease.length > 0) return _3i(t, i, {
        includePrerelease: !0
      });
    }
    const r = Iag(n),
      s = eQt(r ?? n);
    return s === null ? !1 : x1s(t, `>=${s}-0`, {
      includePrerelease: !0
    });
  } catch {
    return !1;
  }
}
function lKI(t, e) {
  if (t === void 0) return p$b;
  const n = e && t.devIntervalMs !== void 0 ? t.devIntervalMs : t.intervalMs;
  return Math.max(p$b, n);
}
function cKI() {
  const t = u$b(103),
    e = Qe(jC),
    n = Qe(gDt),
    i = Qe(Vu),
    r = Qe(Zr),
    s = Qe($C),
    o = zYl(s),
    a = mnv(),
    l = Pme($0r),
    c = f$b("tips"),
    u = f$b("config"),
    d = u?.minClientVersion ?? "";
  let h;
  t[0] !== e.isBuilt || t[1] !== d || t[2] !== n.version ? (h = !e.isBuilt || aKI({
    clientVersion: n.version,
    minClientVersion: d
  }), t[0] = e.isBuilt, t[1] = d, t[2] = n.version, t[3] = h) : h = t[3];
  const p = h;
  let f;
  t[4] !== c ? (f = c ?? [], t[4] = c, t[5] = f) : f = t[5];
  let g;
  t[6] !== f ? (g = nKI(f), t[6] = f, t[7] = g) : g = t[7];
  const _ = g,
    b = !e.isBuilt;
  let y;
  t[8] !== b || t[9] !== u ? (y = lKI(u, b), t[8] = b, t[9] = u, t[10] = y) : y = t[10];
  const S = y;
  let k;
  t[11] !== _ ? (k = _.map(uKI).join("\0"), t[11] = _, t[12] = k) : k = t[12];
  const w = k,
    [T, I] = bHn(void 0),
    [A, P] = bHn(!1),
    [M, N] = bHn(!1),
    [O, U] = bHn(!1),
    [j, $] = bHn(!1),
    [H, W] = bHn(!1);
  let z;
  if (t[13] !== T || t[14] !== _) {
    let rt;
    t[16] !== T ? (rt = Ke => Ke.id === T, t[16] = T, t[17] = rt) : rt = t[17], z = _.find(rt), t[13] = T, t[14] = _, t[15] = z;
  } else z = t[15];
  const K = z,
    G = qVI(void 0);
  let Y;
  t[18] !== H || t[19] !== p || t[20] !== T || t[21] !== l || t[22] !== i || t[23] !== _ ? (Y = () => {
    if (!(!l || !p || H)) {
      if (_.length === 0) {
        I(void 0);
        return;
      }
      T !== void 0 && _.some(rt => rt.id === T) || I(g$b(i, _, void 0)?.id);
    }
  }, t[18] = H, t[19] = p, t[20] = T, t[21] = l, t[22] = i, t[23] = _, t[24] = Y) : Y = t[24];
  let Q;
  t[25] !== H || t[26] !== p || t[27] !== T || t[28] !== l || t[29] !== i || t[30] !== w || t[31] !== _ ? (Q = [H, p, T, l, i, w, _], t[25] = H, t[26] = p, t[27] = T, t[28] = l, t[29] = i, t[30] = w, t[31] = _, t[32] = Q) : Q = t[32], DZi(Y, Q);
  const X = l && p && !H && !O && !A && !M && !j && _.length > 1;
  let ee;
  t[33] === Symbol.for("react.memo_cache_sentinel") ? (ee = () => {
    N(!0);
  }, t[33] = ee) : ee = t[33], YVI(ee, X ? S : null, !o);
  let te;
  t[34] !== O || t[35] !== M || t[36] !== j || t[37] !== i || t[38] !== K?.id || t[39] !== _ ? (te = () => {
    if (!M || _.length === 0) return;
    const rt = setTimeout(() => {
      if (j) {
        W(!0);
        return;
      }
      if (O) {
        $(!0), U(!1), N(!1);
        return;
      }
      I(g$b(i, _, K?.id)?.id), N(!1);
    }, Zvi + ZVI);
    return () => {
      clearTimeout(rt);
    };
  }, t[34] = O, t[35] = M, t[36] = j, t[37] = i, t[38] = K?.id, t[39] = _, t[40] = te) : te = t[40];
  const ie = K?.id;
  let re;
  t[41] !== O || t[42] !== M || t[43] !== j || t[44] !== i || t[45] !== ie || t[46] !== w || t[47] !== _ ? (re = [O, M, j, i, ie, w, _], t[41] = O, t[42] = M, t[43] = j, t[44] = i, t[45] = ie, t[46] = w, t[47] = _, t[48] = re) : re = t[48], DZi(te, re);
  let se, oe;
  t[49] !== M || t[50] !== j ? (se = () => {
    if (!j || M) return;
    const rt = setTimeout(() => {
      N(!0);
    }, JVI);
    return () => {
      clearTimeout(rt);
    };
  }, oe = [M, j], t[49] = M, t[50] = j, t[51] = se, t[52] = oe) : (se = t[51], oe = t[52]), DZi(se, oe);
  let le, ce;
  t[53] !== M ? (le = () => {
    M && (G.current = void 0);
  }, ce = [M], t[53] = M, t[54] = le, t[55] = ce) : (le = t[54], ce = t[55]), DZi(le, ce);
  let ae, de;
  if (t[56] !== r || t[57] !== H || t[58] !== M || t[59] !== p || t[60] !== T || t[61] !== j || t[62] !== l ? (ae = () => {
    !l || !p || H || M || j || T === void 0 || G.current !== T && (G.current = T, r.trackEvent("glass.empty_state.product_tip.shown", {
      tipId: T,
      surface: m$b
    }));
  }, de = [r, H, M, p, T, j, l], t[56] = r, t[57] = H, t[58] = M, t[59] = p, t[60] = T, t[61] = j, t[62] = l, t[63] = ae, t[64] = de) : (ae = t[63], de = t[64]), DZi(ae, de), !l || !p || !j && K === void 0) return null;
  let ue;
  t[65] !== a ? (ue = rt => oKI(sKI(rt, a), vr), t[65] = a, t[66] = ue) : ue = t[66];
  const pe = ue;
  let me;
  if (t[67] !== _ || t[68] !== pe) {
    let rt;
    t[70] !== pe ? (rt = Ke => HNt(Jt, {
      rootStyle: Aru.sizerText,
      size: "sm",
      children: v$b(pe(Ke.text))
    }, Ke.id), t[70] = pe, t[71] = rt) : rt = t[71], me = _.map(rt), t[67] = _, t[68] = pe, t[69] = me;
  } else me = t[69];
  let fe;
  t[72] === Symbol.for("react.memo_cache_sentinel") ? (fe = HNt(Jt, {
    rootStyle: Aru.sizerText,
    size: "sm",
    children: h$b
  }), t[72] = fe) : fe = t[72];
  let be;
  t[73] !== me ? (be = beo("div", {
    className: "glass-euugli glass-193iq5w glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-rvj5dj glass-1eb9911",
    children: [me, fe]
  }), t[73] = me, t[74] = be) : be = t[74];
  let ge;
  t[75] === Symbol.for("react.memo_cache_sentinel") ? (ge = HNt("div", {
    className: "glass-2lah0s glass-16bvwqk glass-1a6rlst"
  }), t[75] = ge) : ge = t[75];
  let _e;
  t[76] !== be ? (_e = beo("div", {
    "aria-hidden": !0,
    className: "glass-1azrgbz glass-78zum5 glass-6s0dn4 glass-l56j7k glass-11twubx glass-lshs6z",
    children: [be, ge]
  }), t[76] = be, t[77] = _e) : _e = t[77];
  const Ee = _e;
  if (H) {
    let rt;
    return t[78] !== Ee ? (rt = HNt("div", {
      className: "glass-rvj5dj glass-1t130p1 glass-1eb9911 glass-9f619 glass-h8yej3 glass-2b8uid glass-47corl",
      "data-component": "glass-empty-state-rotating-tips",
      "data-dismissed": "true",
      children: Ee
    }), t[78] = Ee, t[79] = rt) : rt = t[79], rt;
  }
  const ye = j ? M ? "" : h$b : M ? "" : K?.text ?? "";
  let Te;
  t[80] !== ye || t[81] !== pe ? (Te = pe(ye), t[80] = ye, t[81] = pe, t[82] = Te) : Te = t[82];
  const Ce = Te,
    De = j ? M ? "tip-dismissed-exiting" : "tip-dismissed" : M ? `${K?.id ?? "tip"}-exiting` : K?.id ?? "tip",
    Re = !j,
    Me = Re && !O && A && !M,
    Fe = Re || void 0;
  let we, $e, Le, qe;
  t[83] === Symbol.for("react.memo_cache_sentinel") ? (we = () => P(!1), $e = () => P(!0), Le = () => P(!0), qe = () => P(!1), t[83] = we, t[84] = $e, t[85] = Le, t[86] = qe) : (we = t[83], $e = t[84], Le = t[85], qe = t[86]);
  const Ue = !O && !M && !j && _.length <= 1;
  let Pe;
  t[87] !== Ue || t[88] !== Ce || t[89] !== De ? (Pe = HNt("div", {
    className: "glass-euugli glass-193iq5w glass-1c4vz4f glass-s83m0k glass-dl72j9",
    children: HNt(W5e, {
      align: "center",
      clipping: "wrap",
      color: "tertiary",
      disabled: Ue,
      fade: !0,
      renderText: v$b,
      size: "sm",
      text: Ce,
      textKey: De,
      textWrapStyle: "auto"
    })
  }), t[87] = Ue, t[88] = Ce, t[89] = De, t[90] = Pe) : Pe = t[90];
  let Oe;
  t[91] !== r || t[92] !== Me || t[93] !== Re || t[94] !== K ? (Oe = Re ? HNt(co, {
    size: "sm",
    "aria-label": "Hide tips",
    "data-visible": Me || void 0,
    icon: "close",
    onClick: () => {
      K !== void 0 && r.trackEvent("glass.empty_state.product_tip.dismissed", {
        tipId: K.id,
        surface: m$b
      }), P(!1), U(!0), N(!0);
    },
    rootStyle: Aru.closeButton,
    rounded: !0,
    variant: "secondary"
  }) : null, t[91] = r, t[92] = Me, t[93] = Re, t[94] = K, t[95] = Oe) : Oe = t[95];
  let Je;
  t[96] !== Fe || t[97] !== Pe || t[98] !== Oe ? (Je = beo("div", {
    "data-has-close-button": Fe,
    className: "glass-1azrgbz glass-1n2onr6 glass-78zum5 glass-7v7x1q glass-9f619 glass-euugli glass-193iq5w glass-6s0dn4 glass-l56j7k glass-11twubx glass-67bb7w",
    onBlur: we,
    onFocus: $e,
    onMouseEnter: Le,
    onMouseLeave: qe,
    children: [Pe, Oe]
  }), t[96] = Fe, t[97] = Pe, t[98] = Oe, t[99] = Je) : Je = t[99];
  let it;
  return t[100] !== Ee || t[101] !== Je ? (it = beo("div", {
    className: "glass-rvj5dj glass-1t130p1 glass-1eb9911 glass-9f619 glass-h8yej3 glass-2b8uid glass-47corl",
    "data-component": "glass-empty-state-rotating-tips",
    children: [Ee, Je]
  }), t[100] = Ee, t[101] = Je, t[102] = it) : it = t[102], it;
}
function uKI(t) {
  return t.id;
}
import { jsx as Pru } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dKI(t) {
  const e = BVI(10),
    {
      concealed: n,
      visitKey: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    scan: !0
  }, e[0] = r) : r = e[0];
  const s = l$b(r),
    o = zSC(i);
  let a;
  e[1] !== o || e[2] !== s ? (a = FVI({
    sessionSuppressed: o,
    showClaudeCodeImportCta: s
  }), e[1] = o, e[2] = s, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-9f619 glass-h8yej3 glass-r1yuqi glass-1qg3m7i glass-18d9i69 glass-v0g687 glass-l56j7k glass-jl7jj"
    },
    1: {
      className: "glass-78zum5 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-9f619 glass-h8yej3 glass-r1yuqi glass-1qg3m7i glass-18d9i69 glass-v0g687 glass-l56j7k glass-jl7jj glass-lshs6z"
    }
  }, e[4] = c) : c = e[4];
  const u = c[!!n << 0];
  let d;
  e[5] !== l ? (d = l === "claude-code-cta" ? Pru(GVI, {}) : l === "rotating-tips" ? Pru(cKI, {}) : null, e[5] = l, e[6] = d) : d = e[6];
  let h;
  return e[7] !== u || e[8] !== d ? (h = Pru("div", {
    ...u,
    "data-component": "glass-empty-state-onboarding-footer",
    children: d
  }), e[7] = u, e[8] = d, e[9] = h) : h = e[9], h;
}
E(), oS();
function hKI(t) {
  const e = t.lastUpdatedAt;
  return e !== void 0 && e > t.createdAt;
}
function pKI(t) {
  return t.some(e => !tTe(e.composerId) && hKI(e));
}
function mKI(t) {
  return t.hasSetupCloudPillAction ? !0 : t.isCloudTargetSelected ? !1 : t.runInCloudTarget !== void 0 ? !0 : t.cloudAvailability.status === "needs_github_connect";
}
function fKI(t) {
  return t.isCloudTargetSelected || t.cloudAvailability.status === "checking_github_access" ? !1 : !mKI(t);
}
function gKI(t) {
  return !t.isCloudTargetSelected;
}
E();
function vKI(t) {
  return t.isMultitaskOffered && !t.isMultitaskModeSelected && !t.isCloudAgent;
}
function _KI(t) {
  return {
    hideLegacyFooterPills: t.showQuickstartPills
  };
}
QW_(), E(), Rt(), Ss(), Yn();
import { c as bKI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createElement as yKI } from "./react-runtime/react/esm-index-production.js";
import { jsx as WNt, jsxs as SKI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var yeo = {
  textChild: {
    k1xSpc: "glass-1lliihq",
    k7Eaqz: "glass-euugli",
    ks0D6T: "glass-193iq5w",
    kWkggS: "glass-jbqb8w",
    $$css: !0
  },
  title: {
    kzQI83: "glass-1c4vz4f",
    kmuXW: "glass-2lah0s",
    kCS8Yb: "glass-dl72j9",
    ks0D6T: "glass-73t7g",
    kVQacm: "glass-b3r6kr",
    kg5iWk: "glass-lyipyv",
    khDVqt: "glass-uxw1ft",
    $$css: !0
  },
  subtitle: {
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1r8uery",
    k7Eaqz: "glass-euugli",
    kzqmXN: "glass-nalus7",
    kVQacm: "glass-b3r6kr",
    kg5iWk: "glass-lyipyv",
    khDVqt: "glass-uxw1ft",
    $$css: !0
  }
};
function kKI(t) {
  const e = bKI(11),
    {
      pills: n,
      onPillClick: i
    } = t,
    r = Qe(Zr);
  let s;
  e[0] !== r || e[1] !== i ? (s = c => {
    const u = {
      cta: c.cta,
      title: c.title
    };
    r.trackEvent("glass.empty_state.quickstart_pill_clicked", u), i(c);
  }, e[0] = r, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  if (e[3] !== o || e[4] !== n) {
    let c;
    e[6] !== o || e[7] !== n.length ? (c = (u, d) => yKI("button", {
      ...{
        0: {
          className: "glass--default-marker glass-78zum5 glass-1n2onr6 glass-1rea2x4 glass-h8yej3 glass-euugli glass-phwom3 glass-t8t6p glass-6s0dn4 glass-rxpjvj glass-c342km glass-ng3xce glass-1r7ld26 glass-2u8bby glass-jbqb8w glass-1n5bzlp glass-14rb9jf glass-exx8yu glass-5uv8o3 glass-18d9i69 glass-1ymx6xx glass-dpxx8g glass-1ypdohk glass-jb2p0i glass-jyslct glass-67bb7w glass-9f619 glass-33oy4v glass-13iak60 glass-179tz4x glass-143bgzv glass-rll2m1 glass-100rkj9 glass-1j6awrg glass-1jg531d glass-u17q4x glass-1xrz1ek glass-1tz1rmz glass-cock1l glass-ztryfh glass-dpb96d glass-2q1x1w"
        },
        1: {
          className: "glass--default-marker glass-78zum5 glass-1n2onr6 glass-1rea2x4 glass-h8yej3 glass-euugli glass-phwom3 glass-t8t6p glass-6s0dn4 glass-rxpjvj glass-c342km glass-ng3xce glass-1r7ld26 glass-2u8bby glass-jbqb8w glass-1n5bzlp glass-14rb9jf glass-exx8yu glass-5uv8o3 glass-18d9i69 glass-1ymx6xx glass-dpxx8g glass-1ypdohk glass-jb2p0i glass-jyslct glass-67bb7w glass-9f619 glass-33oy4v glass-13iak60 glass-100rkj9 glass-1j6awrg glass-1jg531d glass-u17q4x glass-1xrz1ek glass-1tz1rmz glass-cock1l glass-ztryfh glass-dpb96d glass-2q1x1w glass-1p76waq"
        }
      }[(d === n.length - 1) << 0],
      "data-cta": u.cta,
      "data-focus-highlight": "",
      key: u.cta,
      onClick: () => o(u),
      type: "button"
    }, WNt("span", {
      "aria-hidden": "true",
      className: "glass-10l6tqk glass-1ja2u2z glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-h8yej3 glass-1m7fhj7 glass-jbqb8w glass-o3uexz glass-47corl"
    }), WNt("span", {
      className: "glass-1n2onr6 glass-1vjfegm glass-jbqb8w glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-16bvwqk glass-1a6rlst glass-1htix5v glass-1mh7f6w glass-47corl",
      children: WNt($t, {
        color: "secondary",
        name: u.icon,
        size: "base"
      })
    }), SKI("span", {
      className: "glass-1n2onr6 glass-1vjfegm glass-jbqb8w glass-78zum5 glass-6s0dn4 glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-b3r6kr glass-ehausa glass-8nignz glass-47corl",
      children: [WNt(Jt, {
        color: "primary",
        rootStyle: [yeo.title, yeo.textChild],
        size: "md",
        weight: "regular",
        children: u.title
      }), WNt(Jt, {
        color: "tertiary",
        rootStyle: [yeo.subtitle, yeo.textChild],
        size: "md",
        truncate: !0,
        weight: "regular",
        children: u.subtitle
      })]
    }), WNt("span", {
      className: "glass-1n2onr6 glass-1vjfegm glass-jbqb8w glass-78zum5 glass-2lah0s glass-6s0dn4 glass-1lbmi28 glass-47corl",
      children: WNt($t, {
        color: "tertiary",
        name: "chevron-right",
        size: "sm"
      })
    })), e[6] = o, e[7] = n.length, e[8] = c) : c = e[8], a = n.map(c), e[3] = o, e[4] = n, e[5] = a;
  } else a = e[5];
  let l;
  return e[9] !== a ? (l = WNt("div", {
    "data-testid": "glass-empty-state-quickstart-pills",
    className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-euugli glass-dj266r glass-1vnbkiq glass-1rea2x4",
    children: a
  }), e[9] = a, e[10] = l) : l = e[10], l;
}
E(), Rt(), Ss(), Yn();
import { c as wKI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as _$b } from "./react-runtime/react/esm-index-production.js";
E(), Rt();
import { c as CKI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Seo } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TKI(t) {
  const e = CKI(8),
    {
      actionId: n,
      hovered: i,
      pending: r,
      onDismiss: s
    } = t;
  if (r) {
    let u;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = Seo("span", {
      className: "glass-6s0dn4 glass-1ey2m1c glass-78zum5 glass-l56j7k glass-10l6tqk glass-a6qrhg glass-13vifvy glass-4b2ntj glass-1hc1fzr glass-47corl",
      "data-testid": "recommended-action-pending-spinner",
      children: Seo(Ig, {
        "aria-label": "Preparing plugin",
        indeterminate: !0,
        size: "sm",
        variant: "ring"
      })
    }), e[0] = u) : u = e[0], u;
  }
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-6s0dn4 glass-1ey2m1c glass-78zum5 glass-l56j7k glass-g01cxk glass-1euntei glass-47corl glass-bt4iw glass-10l6tqk glass-a6qrhg glass-13vifvy"
    },
    1: {
      className: "glass-6s0dn4 glass-1ey2m1c glass-78zum5 glass-l56j7k glass-10l6tqk glass-a6qrhg glass-13vifvy glass-1hc1fzr glass-67bb7w"
    }
  }, e[1] = o) : o = e[1];
  const a = o[!!i << 0];
  let l;
  e[2] !== n || e[3] !== s ? (l = Seo(co, {
    "aria-label": "Dismiss recommendation",
    tone: "tertiary",
    frame: "content",
    icon: "x",
    onClick: () => s(n),
    size: "sm"
  }), e[2] = n, e[3] = s, e[4] = l) : l = e[4];
  let c;
  return e[5] !== a || e[6] !== l ? (c = Seo("span", {
    ...a,
    children: l
  }), e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
}
import { jsx as G8e, jsxs as NZi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EKI = 20,
  IKI = "lightbulb-sparkle";
function xKI(t) {
  return t !== void 0 && t_e(t) ? t : IKI;
}
function b$b(t) {
  return t.kind === "static" ? `static:${t.pill.cta}` : `server:${t.action.actionId}`;
}
function y$b(t) {
  const e = wKI(16),
    {
      activationDisabled: n,
      items: i,
      onStaticActionClick: r,
      onServerActionClick: s,
      onDismissAction: o,
      pendingActionId: a,
      placement: l
    } = t,
    c = Qe(Zr),
    [u, d] = _$b(null),
    [h, p] = _$b(null);
  let f;
  e[0] !== c || e[1] !== r ? (f = k => {
    const w = {
      cta: k.cta,
      title: k.title
    };
    c.trackEvent("glass.empty_state.quickstart_pill_clicked", w), r(k);
  }, e[0] = c, e[1] = r, e[2] = f) : f = e[2];
  const g = f;
  let _;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-euugli glass-h8yej3"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-euugli glass-h8yej3 glass-1e66mq1"
    }
  }, e[3] = _) : _ = e[3];
  const b = _[(l === "returning") << 0];
  let y;
  e[4] !== n || e[5] !== h || e[6] !== g || e[7] !== u || e[8] !== i || e[9] !== o || e[10] !== s || e[11] !== a ? (y = i.map((k, w) => {
    const T = b$b(k),
      I = i[w + 1],
      A = I !== void 0 ? b$b(I) : void 0,
      P = w === i.length - 1 || u === T || A !== void 0 && u === A || h === T || A !== void 0 && h === A,
      M = () => d(U => U === T ? null : U),
      N = () => p(U => U === T ? null : U);
    if (k.kind === "static") return G8e("div", {
      className: "glass-78zum5 glass-euugli glass-1n2onr6 glass-h8yej3",
      children: NZi("button", {
        ...{
          0: {
            className: "glass-6s0dn4 glass-jyslct glass-jbqb8w glass-1iuyybk glass-bc7umr glass-ng3xce glass-c342km glass-1m7fhj7 glass-9f619 glass-1wd3ewq glass-1ypdohk glass-78zum5 glass-jb2p0i glass-12tj2o0 glass-1leqhh2 glass-euugli glass-1uczgqu glass-1725o6r glass-1y3gkto glass-aatb59 glass-1k57tk5 glass-4xl6zf glass-493x5y glass-1jkygx glass-b6dno7 glass-1o7kk3e glass-1n2onr6 glass-dpxx8g glass-h8yej3 glass-dpb96d glass-1xrz1ek glass-1s928wv glass-cock1l glass-vsgl0d glass-2q1x1w glass-1j6awrg glass-1cxckv3"
          },
          1: {
            className: "glass-6s0dn4 glass-jyslct glass-jbqb8w glass-1iuyybk glass-bc7umr glass-ng3xce glass-c342km glass-1m7fhj7 glass-9f619 glass-1wd3ewq glass-1ypdohk glass-78zum5 glass-jb2p0i glass-12tj2o0 glass-1leqhh2 glass-euugli glass-1uczgqu glass-1725o6r glass-1y3gkto glass-aatb59 glass-1k57tk5 glass-4xl6zf glass-493x5y glass-1jkygx glass-b6dno7 glass-1o7kk3e glass-1n2onr6 glass-dpxx8g glass-h8yej3 glass-dpb96d glass-1xrz1ek glass-1s928wv glass-cock1l glass-vsgl0d glass-2q1x1w glass-1j6awrg glass-1cxckv3 glass-1h1zc6f"
          }
        }[!!P << 0],
        "data-cta": k.pill.cta,
        disabled: n,
        onBlur: N,
        onClick: () => g(k.pill),
        onFocus: () => p(T),
        onMouseEnter: () => d(T),
        onMouseLeave: M,
        type: "button",
        children: [G8e("span", {
          className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1a6rlst glass-l56j7k glass-1htix5v glass-16bvwqk",
          "aria-hidden": "true",
          children: G8e($t, {
            color: "secondary",
            name: k.pill.icon,
            size: "base"
          })
        }), NZi("span", {
          className: "glass-6s0dn4 glass-78zum5 glass-1cqoux5 glass-ehausa glass-8nignz glass-euugli glass-b3r6kr",
          children: [G8e(Jt, {
            color: "primary",
            size: "md",
            truncate: !0,
            weight: "regular",
            rootStyle: LZi.title,
            children: k.pill.title
          }), G8e(Jt, {
            color: "tertiary",
            size: "md",
            truncate: !0,
            weight: "regular",
            rootStyle: LZi.subtitle,
            children: k.pill.subtitle
          })]
        })]
      })
    }, T);
    const O = a === k.action.actionId;
    return NZi("div", {
      className: "glass-78zum5 glass-euugli glass-1n2onr6 glass-h8yej3",
      onMouseEnter: () => d(T),
      onMouseLeave: M,
      children: [NZi("button", {
        ...{
          0: {
            className: "glass-6s0dn4 glass-jyslct glass-jbqb8w glass-1iuyybk glass-bc7umr glass-ng3xce glass-c342km glass-1m7fhj7 glass-9f619 glass-1wd3ewq glass-1ypdohk glass-78zum5 glass-jb2p0i glass-12tj2o0 glass-1leqhh2 glass-euugli glass-1uczgqu glass-1725o6r glass-1y3gkto glass-aatb59 glass-1k57tk5 glass-4xl6zf glass-493x5y glass-b6dno7 glass-1o7kk3e glass-1n2onr6 glass-dpxx8g glass-h8yej3 glass-dpb96d glass-1xrz1ek glass-1s928wv glass-cock1l glass-vsgl0d glass-2q1x1w glass-1j6awrg glass-1cxckv3 glass-1lg90n0"
          },
          1: {
            className: "glass-6s0dn4 glass-jyslct glass-jbqb8w glass-1iuyybk glass-bc7umr glass-ng3xce glass-c342km glass-1m7fhj7 glass-9f619 glass-1wd3ewq glass-1ypdohk glass-78zum5 glass-jb2p0i glass-12tj2o0 glass-1leqhh2 glass-euugli glass-1uczgqu glass-1725o6r glass-1y3gkto glass-aatb59 glass-1k57tk5 glass-4xl6zf glass-493x5y glass-b6dno7 glass-1o7kk3e glass-1n2onr6 glass-dpxx8g glass-h8yej3 glass-dpb96d glass-1xrz1ek glass-1s928wv glass-cock1l glass-vsgl0d glass-2q1x1w glass-1j6awrg glass-1cxckv3 glass-1lg90n0 glass-1h1zc6f"
          }
        }[!!P << 0],
        "data-action-id": k.action.actionId,
        disabled: n || O,
        onBlur: N,
        onClick: () => s(k.action),
        onFocus: () => p(T),
        type: "button",
        children: [G8e("span", {
          className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-1a6rlst glass-l56j7k glass-1htix5v glass-16bvwqk",
          "aria-hidden": "true",
          children: k.action.payload.case === "prefillPrompt" ? G8e($t, {
            color: "secondary",
            name: xKI(k.action.iconName),
            size: "base"
          }) : Z8({
            displayName: k.action.title,
            logoUrl: k.action.iconUrl
          }, EKI, void 0, LZi.pluginIcon)
        }), NZi("span", {
          className: "glass-6s0dn4 glass-78zum5 glass-1cqoux5 glass-ehausa glass-8nignz glass-euugli glass-b3r6kr",
          children: [G8e(Jt, {
            color: "primary",
            size: "md",
            truncate: !0,
            weight: "regular",
            rootStyle: LZi.title,
            children: k.action.title
          }), G8e(Jt, {
            color: "tertiary",
            size: "md",
            truncate: !0,
            weight: "regular",
            rootStyle: LZi.subtitle,
            children: k.action.subtitle
          })]
        })]
      }), G8e(TKI, {
        actionId: k.action.actionId,
        hovered: u === T,
        onDismiss: o,
        pending: O
      })]
    }, T);
  }), e[4] = n, e[5] = h, e[6] = g, e[7] = u, e[8] = i, e[9] = o, e[10] = s, e[11] = a, e[12] = y) : y = e[12];
  let S;
  return e[13] !== b || e[14] !== y ? (S = G8e("div", {
    ...b,
    "data-testid": "glass-empty-state-recommended-actions",
    children: y
  }), e[13] = b, e[14] = y, e[15] = S) : S = e[15], S;
}
var LZi = {
  pluginIcon: {
    kaIpWk: "glass-1e1y6u3",
    $$css: !0
  },
  title: {
    k1xSpc: "glass-1lliihq",
    kUk6DE: "glass-3psx0u",
    ks0D6T: "glass-73t7g",
    k7Eaqz: "glass-euugli",
    $$css: !0
  },
  subtitle: {
    k1xSpc: "glass-1lliihq",
    kUk6DE: "glass-1cqoux5",
    k7Eaqz: "glass-euugli",
    kzqmXN: "glass-nalus7",
    $$css: !0
  }
};
E(), Rt(), $4e(), Ss(), NA(), qf(), Yn(), Bb();
import { c as Mru } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as bQ, jsxs as keo } from "./react-runtime/react/esm-jsx-runtime-production.js";
var S$b = {
  root: {
    keoZOQ: "glass-1e66mq1",
    $$css: !0
  }
};
function k$b(t) {
  const e = Mru(5),
    {
      children: n
    } = t,
    i = Qe(eb);
  let r;
  e[0] !== i ? (r = a => (i.open(a, {
    fromUserGesture: !0
  }), !0), e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  return e[2] !== n || e[3] !== s ? (o = bQ(hT, {
    gfm: !0,
    size: "sm",
    onLinkClick: s,
    children: n
  }), e[2] = n, e[3] = s, e[4] = o) : o = e[4], o;
}