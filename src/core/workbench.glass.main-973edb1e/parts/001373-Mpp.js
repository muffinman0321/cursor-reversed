function Mpp(t) {
  const e = lGe(55),
    {
      summary: n,
      anchorRef: i,
      hug: r,
      filled: s,
      connectedBelow: o,
      defaultExpanded: a
    } = t,
    l = r === void 0 ? !1 : r,
    c = s === void 0 ? !1 : s,
    u = o === void 0 ? !1 : o,
    d = a === void 0 ? !1 : a,
    [h, p] = $he(d),
    [f, g] = Ppp("none"),
    [_, b] = Ppp(!1),
    y = axa(null),
    S = axa(null),
    k = Rpp();
  let w;
  e[0] !== k ? (w = k.replaceAll(":", ""), e[0] = k, e[1] = w) : w = e[1];
  const T = `todo-tray-${w}`;
  O_S(i, y);
  let I, A;
  e[2] !== f ? (I = () => {
    const ce = S.current;
    if (f === "none" || ce === null) return;
    if (typeof ce.getAnimations != "function" || ce.getAnimations().length === 0) {
      g("none");
      return;
    }
    const ae = de => {
      de.target === ce && g("none");
    };
    return ce.addEventListener("animationend", ae), ce.addEventListener("animationcancel", ae), () => {
      ce.removeEventListener("animationend", ae), ce.removeEventListener("animationcancel", ae);
    };
  }, A = [f], e[2] = f, e[3] = I, e[4] = A) : (I = e[3], A = e[4]), App(I, A);
  let P;
  e[5] !== h || e[6] !== p ? (P = () => {
    g(h ? "closing" : "opening"), p(!h);
  }, e[5] = h, e[6] = p, e[7] = P) : P = e[7];
  const M = P;
  let N;
  e[8] !== M ? (N = ce => {
    ce.stopPropagation(), M();
  }, e[8] = M, e[9] = N) : N = e[9];
  const O = N;
  let U;
  e[10] !== M ? (U = ce => {
    (ce.key === "Enter" || ce.key === " ") && (ce.preventDefault(), ce.stopPropagation(), M());
  }, e[10] = M, e[11] = U) : U = e[11];
  const j = U;
  let $;
  e[12] !== n ? ($ = z_S(n), e[12] = n, e[13] = $) : $ = e[13];
  const H = $;
  let W;
  if (e[14] !== u || e[15] !== c || e[16] !== l) {
    let ce;
    e[18] !== u || e[19] !== c ? (ce = c && [y_i.rootFilled, u && y_i.rootFilledConnectedBelow], e[18] = u, e[19] = c, e[20] = ce) : ce = e[20], W = yn(y_i.root, (l || c) && y_i.rootMatchAnchor, ce), e[14] = u, e[15] = c, e[16] = l, e[17] = W;
  } else W = e[17];
  let z, K;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = SM("div", {
    "aria-hidden": "true",
    className: "ui-2lah0s ui-82m0pu"
  }), K = {
    0: {
      className: "ui-1rq5m6k ui-mgb6t1 ui-6ikm8r ui-10wlt62"
    },
    1: {
      className: "ui-1rq5m6k ui-6ikm8r ui-10wlt62 ui-at24cr ui-kkg908 ui-aeniw3 ui-1i5b6a2"
    }
  }, e[21] = z, e[22] = K) : (z = e[21], K = e[22]);
  const G = K[!!c << 0],
    Y = `To-do summary: ${H}`;
  let Q, X;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (Q = () => b(!0), X = () => b(!1), e[23] = Q, e[24] = X) : (Q = e[23], X = e[24]);
  const ee = _ || h;
  let te;
  e[25] !== h || e[26] !== n || e[27] !== ee ? (te = SM("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-1kky2od",
    children: SM($_S, {
      expanded: h,
      showChevron: ee,
      summary: n
    })
  }), e[25] = h, e[26] = n, e[27] = ee, e[28] = te) : te = e[28];
  let ie;
  e[29] !== H || e[30] !== n.completedCount || e[31] !== n.inProgressTodo || e[32] !== n.totalCount ? (ie = n.inProgressTodo === void 0 ? SM("span", {
    className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-uxw1ft ui-101abm8 ui-ryxfnj ui-lyipyv ui-68av9p ui-sdc18k",
    children: H
  }) : R_e(oxa, {
    children: [SM("span", {
      className: "ui-1iyjqo2 ui-euugli ui-1wd3ewq ui-uxw1ft ui-101abm8 ui-ryxfnj ui-lyipyv ui-68av9p ui-chnxy8",
      children: H
    }), R_e("span", {
      className: "ui-2lah0s ui-1wd3ewq ui-chnxy8 ui-1ks1olk ui-uxw1ft ui-68av9p",
      children: [n.completedCount + 1, "/", n.totalCount]
    })]
  }), e[29] = H, e[30] = n.completedCount, e[31] = n.inProgressTodo, e[32] = n.totalCount, e[33] = ie) : ie = e[33];
  let re;
  e[34] !== T || e[35] !== h || e[36] !== O || e[37] !== j || e[38] !== Y || e[39] !== te || e[40] !== ie ? (re = R_e("div", {
    "aria-controls": T,
    "aria-expanded": h,
    "aria-label": Y,
    role: "button",
    tabIndex: 0,
    onClick: O,
    onKeyDown: j,
    onMouseEnter: Q,
    onMouseLeave: X,
    className: "ui-78zum5 ui-6s0dn4 ui-17d4w8g ui-14tg6i9 ui-sdc18k ui-1ypdohk ui-1hc1fzr ui-18uuni6 ui-19991ni ui-1g2r6go ui-z4gly6 ui-1k57tk5 ui-784prv ui-1t137rt ui-9v5kkp ui-1wfwxd8 ui-1bqaal ui-1uczgqu ui-1725o6r ui-xolfoi",
    children: [te, ie]
  }), e[34] = T, e[35] = h, e[36] = O, e[37] = j, e[38] = Y, e[39] = te, e[40] = ie, e[41] = re) : re = e[41];
  let se;
  e[42] !== T || e[43] !== h || e[44] !== c || e[45] !== f || e[46] !== n ? (se = (h || f === "closing") && SM(G_S, {
    filled: c,
    id: T,
    motion: f,
    revealRef: S,
    summary: n
  }), e[42] = T, e[43] = h, e[44] = c, e[45] = f, e[46] = n, e[47] = se) : se = e[47];
  let oe;
  e[48] !== G || e[49] !== re || e[50] !== se ? (oe = R_e("div", {
    ...G,
    children: [re, se]
  }), e[48] = G, e[49] = re, e[50] = se, e[51] = oe) : oe = e[51];
  let le;
  return e[52] !== W || e[53] !== oe ? (le = R_e("div", {
    ref: y,
    "data-agent-transcript-human-todo-tray": "",
    ...W,
    children: [z, oe]
  }), e[52] = W, e[53] = oe, e[54] = le) : le = e[54], le;
}
var lxa,
  Dpp,
  Npp,
  y_i,
  bae,
  H0n,
  cGe,
  Nne,
  V_S = L({
    "AgentTranscriptHumanTodoTray.js"() {
      "use strict";

      E(), Za(), w2e(), lxa = 200, Dpp = "--agent-transcript-human-todo-tray-anchor-height", Npp = "--agent-transcript-human-todo-tray-anchor-width", y_i = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-t7fyls",
          "--agent-transcript-human-todo-tray-inset": "ui-id8qmw",
          keoZOQ: "ui-7y04aq",
          km5ZXQ: "ui-ctay5b",
          koQZXg: "ui-kqp6mf",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-y13l1i",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-163pfp",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-6iuazf",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-13747pv ui-s3j1zr",
          "--agent-transcript-human-todo-tray-surface": "ui-h2hcg7 ui-5ukx5b",
          kWkggS: "ui-1i5b6a2",
          k1ekBW: "ui-ts7igz",
          kIyJzY: "ui-1g2r6go",
          kAMwcw: "ui-z4gly6",
          $$css: !0
        },
        rootMatchAnchor: {
          "--agent-transcript-human-todo-tray-inset": "ui-1d2wrrb",
          "--agent-transcript-human-todo-tray-surface": "ui-llyd9i",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-1ott7oa",
          koQZXg: "ui-8x9d4c",
          kpe85a: "ui-1jkygx",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        rootFilled: {
          "--agent-transcript-human-todo-tray-start-corner": "ui-ai11ua",
          "--agent-transcript-human-todo-tray-end-corner": "ui-v8ukgf",
          kIxVMA: "ui-17dj63q",
          ksF3WI: "ui-174bj4h",
          kqGeR4: "ui-1apfvch",
          kYm2EN: "ui-pbxe51",
          kWkggS: "ui-jbqb8w",
          kKwaWg: "ui-z0kx2w",
          kgSjnq: "ui-by4w8v",
          k1YJky: "ui-culzci",
          kz484i: "ui-iy17q3",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kpe85a: "ui-1xpa7k",
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        rootFilledConnectedBelow: {
          "--agent-transcript-human-todo-tray-end-corner": "ui-vigr4c",
          $$css: !0
        }
      }, bae = 5.5, H0n = 1, cGe = bae * 2 + H0n * 2, Nne = cGe / 2;
    }
  });
import { jsx as P_e, jsxs as W0n } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cxa } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lpp(t, e) {
  t.stopPropagation(), e?.();
}
function K_S(t, e, n) {
  switch (t) {
    case "pending":
      return `Connect with ${e}`;
    case "authenticating":
      return `Authenticating ${e}...`;
    case "authenticated":
      return n ? `${e} is already authenticated` : `${e} is authenticated`;
    case "skipped":
      return `Skipped authentication for ${e}`;
    default:
      return t;
  }
}
function Opp(t) {
  const e = cxa(13),
    {
      errorMessage: n
    } = t,
    [i, r] = $he(!1),
    s = h8r("mcpAuthToolCall")?.error ?? "MCP authentication";
  let o;
  e[0] !== r ? (o = () => r(Y_S), e[0] = r, e[1] = o) : o = e[1];
  let a, l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = P_e(Jt, {
    as: "span",
    color: "secondary",
    size: "md",
    children: s
  }), l = P_e(Jt, {
    as: "span",
    color: "tertiary",
    size: "md",
    truncate: !0,
    children: jpp
  }), e[2] = a, e[3] = l) : (a = e[2], l = e[3]);
  let c;
  e[4] !== i || e[5] !== o ? (c = W0n("button", {
    "aria-expanded": i,
    "data-component": "mcp-auth-error",
    onClick: o,
    type: "button",
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-h8yej3 ui-1ghz6dp ui-1717udv ui-c342km ui-ng3xce ui-jbqb8w ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-lyipyv ui-87ps6o ui-1ypdohk ui-dpxx8g ui-jb2p0i ui-11wthnw ui-1vwwtox ui-19aaqeu",
    children: [a, l]
  }), e[4] = i, e[5] = o, e[6] = c) : c = e[6];
  let u;
  e[7] !== n || e[8] !== i ? (u = i ? P_e(Jt, {
    as: "div",
    color: "tertiary",
    "data-component": "mcp-auth-error-details",
    rootStyle: $pp.errorDetails,
    size: "md",
    children: n
  }) : null, e[7] = n, e[8] = i, e[9] = u) : u = e[9];
  let d;
  return e[10] !== c || e[11] !== u ? (d = W0n("div", {
    className: "ui-198po50",
    children: [c, u]
  }), e[10] = c, e[11] = u, e[12] = d) : d = e[12], d;
}
function Y_S(t) {
  return !t;
}
function X_S(t) {
  const e = cxa(3),
    {
      serverId: n,
      iconSrc: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = P_e(Bd.HeaderIcon, {
    color: "secondary",
    children: P_e(pUr, {
      serverId: n,
      src: i
    })
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Fpp(t) {
  const e = cxa(36),
    {
      state: n,
      serverLabel: i,
      alreadyAuthenticated: r,
      serverIdentifier: s,
      iconSrc: o,
      showTimeout: a,
      timeoutStartedAtMs: l,
      timeoutMs: c,
      signInError: u,
      onSkip: d,
      onAuthenticate: h
    } = t,
    p = r === void 0 ? !1 : r,
    f = a === void 0 ? !1 : a,
    g = c === void 0 ? Bpp : c,
    _ = n === "pending",
    b = n === "authenticating",
    y = (_ || b) && h !== void 0,
    S = _ && u !== void 0,
    k = !y;
  let w;
  e[0] !== o || e[1] !== s ? (w = P_e(Bd.HeaderLeading, {
    children: P_e(X_S, {
      iconSrc: o,
      serverId: s
    })
  }), e[0] = o, e[1] = s, e[2] = w) : w = e[2];
  let T;
  e[3] !== p || e[4] !== i || e[5] !== n ? (T = K_S(n, i, p), e[3] = p, e[4] = i, e[5] = n, e[6] = T) : T = e[6];
  let I;
  e[7] !== T ? (I = P_e(Bd.HeaderTitle, {
    children: T
  }), e[7] = T, e[8] = I) : I = e[8];
  let A;
  e[9] !== b || e[10] !== S || e[11] !== _ || e[12] !== u ? (A = _ || b ? P_e(Bd.HeaderDescription, {
    lineClamp: 2,
    children: S ? `Couldn't start sign-in: ${u}` : Upp
  }) : null, e[9] = b, e[10] = S, e[11] = _, e[12] = u, e[13] = A) : A = e[13];
  let P;
  e[14] !== I || e[15] !== A ? (P = W0n(Bd.HeaderContent, {
    children: [I, A]
  }), e[14] = I, e[15] = A, e[16] = P) : P = e[16];
  let M;
  e[17] !== k || e[18] !== w || e[19] !== P ? (M = W0n(Bd.Header, {
    variant: "flat",
    paddingBottom: k,
    children: [w, P]
  }), e[17] = k, e[18] = w, e[19] = P, e[20] = M) : M = e[20];
  let N;
  e[21] !== b || e[22] !== S || e[23] !== h || e[24] !== d || e[25] !== y ? (N = y ? P_e(Bd.Footer, {
    secondaryAction: d ? P_e(Fn, {
      onClick: j => Lpp(j, d),
      children: "Skip"
    }) : void 0,
    primaryAction: P_e(Fn, {
      variant: "primary",
      onClick: j => Lpp(j, h),
      children: b ? W0n("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
        children: [P_e(Ig, {
          variant: "ring",
          indeterminate: !0,
          size: "sm"
        }), "Authenticating..."]
      }) : S ? "Sign in again" : "Authenticate"
    })
  }) : null, e[21] = b, e[22] = S, e[23] = h, e[24] = d, e[25] = y, e[26] = N) : N = e[26];
  let O;
  e[27] !== _ || e[28] !== f || e[29] !== g || e[30] !== l ? (O = f ? P_e(Bd.Timeout, {
    durationMs: g,
    fill: _ ? "visible" : "hidden",
    startedAtMs: l
  }) : null, e[27] = _, e[28] = f, e[29] = g, e[30] = l, e[31] = O) : O = e[31];
  let U;
  return e[32] !== M || e[33] !== N || e[34] !== O ? (U = W0n(Bd.Root, {
    children: [M, N, O]
  }), e[32] = M, e[33] = N, e[34] = O, e[35] = U) : U = e[35], U;
}
var Bpp,
  Upp,
  jpp,
  $pp,
  Q_S = L({
    "AgentTranscriptMcpAuthCard.js"() {
      "use strict";

      E(), Ob(), mUr(), pHt(), w2e(), fwe(), Sw(), N0t(), Bpp = 3e4, Upp = "Enables the agent to use custom tools and third-party integrations.", jpp = "attempted", $pp = {
        errorDetails: {
          kLKAdn: "ui-f6zju3",
          khDVqt: "ui-126k92a",
          kTgw9: "ui-13faqbe",
          $$css: !0
        }
      };
    }
  });
function Jrt(t) {
  return t && typeof t == "object" ? t : {};
}
function Z_S(t, e) {
  const n = e && e.length === t.length ? e : void 0;
  return t.map((i, r) => ({
    key: String(i),
    value: i,
    label: n?.[r] ?? String(i)
  }));
}
function J_S(t) {
  const e = [];
  for (const n of t) {
    if (!n || typeof n != "object" || !Object.hasOwn(n, "const")) continue;
    const {
      const: i,
      title: r
    } = n;
    e.push({
      key: String(i),
      value: i,
      label: typeof r == "string" && r.length > 0 ? r : String(i)
    });
  }
  return e;
}
function Hpp(t) {
  const e = Jrt(t);
  if (Array.isArray(e.enum)) return Z_S(e.enum, e.enumNames);
  for (const n of [e.oneOf, e.anyOf]) if (Array.isArray(n)) {
    const i = J_S(n);
    if (i.length > 0) return i;
  }
}
function L0t(t) {
  if (t.type === "boolean") return {
    kind: "boolean"
  };
  if (t.type === "array") {
    const n = Hpp(t.items);
    return n ? {
      kind: "multiSelect",
      options: n
    } : {
      kind: "text"
    };
  }
  const e = Hpp(t);
  return e ? {
    kind: "singleSelect",
    options: e
  } : t.type === "number" || t.type === "integer" ? {
    kind: "number"
  } : {
    kind: "text"
  };
}
function njr(t, e) {
  if (t !== void 0) return Object.hasOwn(t, e) ? t[e] : void 0;
}
function Wpp() {
  return Object.create(null);
}
function Gpp(t) {
  return t === void 0 ? !0 : typeof t == "string" ? t.trim() === "" : t.length === 0;
}
function qpp(t) {
  return typeof t == "string" ? [t] : t;
}
function zpp(t, e) {
  const n = t.find(i => i.key === e);
  return n !== void 0 ? n.value : e;
}
function ebS(t, e, n) {
  const i = e.default,
    r = i != null;
  switch (t.kind) {
    case "singleSelect":
      return ((r ? t.options.find(o => o.key === String(i)) : void 0) ?? (n ? t.options[0] : void 0))?.key;
    case "multiSelect":
      {
        const s = Array.isArray(i) ? i : [];
        return t.options.filter(o => s.some(a => String(a) === o.key)).map(o => o.key);
      }
    case "boolean":
      return r ? String(i) : "false";
    case "number":
    case "text":
      return r ? String(i) : void 0;
  }
}
function Vpp(t) {
  const e = t?.properties ?? {},
    n = t?.required ?? [],
    i = Wpp();
  for (const [r, s] of Object.entries(e)) {
    const o = Jrt(s),
      a = ebS(L0t(o), o, n.includes(r));
    a !== void 0 && (i[r] = a);
  }
  return {
    ...i
  };
}
function uxa(t) {
  const e = t?.properties ?? {},
    n = new Set();
  for (const i of Object.values(e)) {
    const r = Jrt(i);
    L0t(r).kind === "singleSelect" ? n.add("enum") : r.type && n.add(r.type);
  }
  return Array.from(n);
}
function tbS(t, e, n) {
  if (t.kind === "multiSelect") {
    const r = qpp(n);
    return r.length > 0 ? r.map(s => zpp(t.options, s)) : void 0;
  }
  const i = typeof n == "string" ? n : "";
  if (i.trim() === "") switch (t.kind) {
    case "boolean":
      return !1;
    case "singleSelect":
      return;
    case "number":
    case "text":
      return i;
  }
  switch (t.kind) {
    case "singleSelect":
      return zpp(t.options, i);
    case "boolean":
      return i === "true";
    case "number":
      {
        const r = Number(i);
        return Number.isNaN(r) ? i : e.type === "integer" ? Math.floor(r) : r;
      }
    case "text":
      return i;
  }
}
function dxa(t, e) {
  const n = Wpp(),
    i = e?.properties ?? {};
  for (const [r, s] of Object.entries(t)) {
    const o = njr(i, r);
    if (!o) {
      n[r] = s;
      continue;
    }
    const a = Jrt(o),
      l = tbS(L0t(a), a, s);
    l !== void 0 && (n[r] = l);
  }
  return {
    ...n
  };
}
function hxa(t, e) {
  const n = e?.properties ?? {},
    i = e?.required ?? [];
  for (const r of i) {
    const s = Jrt(njr(n, r));
    if (L0t(s).kind !== "boolean" && Gpp(njr(t, r))) return `${r} is required`;
  }
  for (const [r, s] of Object.entries(t)) {
    if (Gpp(s)) continue;
    const o = njr(n, r);
    if (o === void 0) continue;
    const a = nbS(r, s, Jrt(o));
    if (a !== void 0) return a;
  }
}
function Kpp(t) {
  return `${t} ${t === 1 ? "option" : "options"}`;
}
function nbS(t, e, n) {
  const i = L0t(n);
  switch (i.kind) {
    case "singleSelect":
      return typeof e != "string" || !i.options.some(r => r.key === e) ? `${t} must be one of: ${i.options.map(r => r.label).join(", ")}` : void 0;
    case "multiSelect":
      {
        const r = qpp(e);
        if (!r.every(a => i.options.some(l => l.key === a))) return `${t} must only include: ${i.options.map(a => a.label).join(", ")}`;
        const {
          minItems: s,
          maxItems: o
        } = n;
        return typeof s == "number" && r.length < s ? `Select at least ${Kpp(s)} for ${t}` : typeof o == "number" && r.length > o ? `Select at most ${Kpp(o)} for ${t}` : void 0;
      }
    case "boolean":
      return;
    case "text":
      return typeof e != "string" ? void 0 : n.format === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? `Please enter a valid email address for ${t}` : void 0;
    case "number":
      {
        const r = typeof e == "string" ? Number(e) : Number.NaN;
        return Number.isNaN(r) ? `Please enter a valid ${n.type} for ${t}` : n.type === "integer" && !Number.isInteger(r) ? `Please enter a valid integer for ${t}` : n.minimum !== void 0 && r < n.minimum ? `${t} must be at least ${n.minimum}` : n.maximum !== void 0 && r > n.maximum ? `${t} must be at most ${n.maximum}` : void 0;
      }
  }
}
var Ypp = L({
  "mcp-elicitation-schema.js"() {
    "use strict";

    E();
  }
});
import { jsx as pxa, jsxs as ibS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rbS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ww(t) {
  const e = rbS(26);
  let n, i, r, s, o, a, l, c, u;
  e[0] !== t ? ({
    className: n,
    variant: c,
    size: u,
    ref: a,
    disabled: i,
    startIcon: l,
    endIcon: r,
    inputGroupRootStyle: s,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9]);
  const d = c === void 0 ? "default" : c,
    h = u === void 0 ? "lg" : u;
  let p;
  e[10] !== l ? (p = l != null && pxa(Fu.Icon, {
    name: l
  }), e[10] = l, e[11] = p) : p = e[11];
  let f;
  e[12] !== o || e[13] !== a ? (f = pxa(Fu.Input, {
    ref: a,
    ...o
  }), e[12] = o, e[13] = a, e[14] = f) : f = e[14];
  let g;
  e[15] !== r ? (g = r != null && pxa(Fu.Icon, {
    name: r
  }), e[15] = r, e[16] = g) : g = e[16];
  let _;
  return e[17] !== n || e[18] !== i || e[19] !== s || e[20] !== h || e[21] !== p || e[22] !== f || e[23] !== g || e[24] !== d ? (_ = ibS(Fu.Root, {
    className: n,
    rootStyle: s,
    variant: d,
    size: h,
    disabled: i,
    children: [p, f, g]
  }), e[17] = n, e[18] = i, e[19] = s, e[20] = h, e[21] = p, e[22] = f, e[23] = g, e[24] = d, e[25] = _) : _ = e[25], _;
}
var est = L({
  "Input.js"() {
    "use strict";

    E(), Uhe();
  }
});
import * as WHt from "./react-runtime/react/esm-index-production.js";
function sbS(t) {
  const {
      allValues: e = Dz,
      value: n,
      onValueChange: i
    } = t,
    r = WHt.useRef(n),
    s = WHt.useRef(new Map()),
    [o, a] = WHt.useState("mixed"),
    [l, c] = WHt.useState(() => ({
      registry: new Map()
    })),
    u = n.length === e.length,
    d = n.length !== e.length && n.length > 0,
    h = Uc(i),
    p = Uc((_, b) => {
      const y = l.registry,
        S = y.get(_);
      return S?.includes(b) || (y.set(_, S ? S.concat(b) : [b]), c({
        registry: y
      })), () => {
        const k = y.get(_);
        if (!k?.includes(b)) return;
        const w = k.filter(T => T !== b);
        w.length === 0 ? y.delete(_) : y.set(_, w), c({
          registry: y
        });
      };
    }),
    f = WHt.useCallback(() => ({
      indeterminate: d,
      checked: u,
      "aria-controls": e.flatMap(_ => l.registry.get(_) ?? Dz).join(" ") || void 0,
      onCheckedChange(_, b) {
        const y = r.current,
          S = e.filter(A => s.current.get(A) && y.includes(A)),
          k = e.filter(A => !s.current.get(A) || y.includes(A));
        if (y.length === k.length || y.length === 0) {
          n.length === k.length ? h(S, b) : h(k, b);
          return;
        }
        let T = "mixed",
          I = y;
        o === "mixed" ? (T = "on", I = k) : o === "on" && (T = "off", I = S), h(I, b), b.isCanceled || a(T);
      }
    }), [e, u, l, d, h, o, n.length]),
    g = WHt.useCallback(_ => ({
      checked: n.includes(_),
      onCheckedChange(b, y) {
        const S = n.slice();
        b ? S.push(_) : S.splice(S.indexOf(_), 1), h(S, y), y.isCanceled || (r.current = S, a("mixed"));
      }
    }), [h, n]);
  return WHt.useMemo(() => ({
    getParentProps: f,
    getChildProps: g,
    registerChildId: p,
    disabledStatesRef: s
  }), [f, g, p]);
}
var obS = L({
  "useCheckboxGroupParent.js"() {
    E(), L1(), kE();
  }
});
import * as mxa from "./react-runtime/react/esm-index-production.js";
import { jsx as abS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var fxa,
  lbS = L({
    "CheckboxGroup.js"() {
      E(), r_e(), Kv(), L1(), kE(), Ola(), b2(), Nm(), vtp(), n0a(), W8(), Uit(), Bz(), Z6e(), BZ(), obS(), u_e(), lWe(), fxa = mxa.forwardRef(function (e, n) {
        const {
            allValues: i,
            className: r,
            defaultValue: s,
            disabled: o = !1,
            id: a,
            onValueChange: l,
            render: c,
            value: u,
            style: d,
            ...h
          } = e,
          {
            disabled: p,
            name: f,
            state: g,
            validation: _,
            setFilled: b,
            setDirty: y,
            validityData: S
          } = Qj(),
          {
            labelId: k,
            registerControlId: w,
            getDescriptionProps: T
          } = Fz(),
          {
            clearErrors: I,
            elementRef: A
          } = c_e(),
          P = p || o,
          M = s ?? Dz,
          [N, O] = fne({
            controlled: u,
            default: M,
            name: "CheckboxGroup",
            state: "value"
          }),
          U = Uc((Q, X) => {
            l?.(Q, X), !X.isCanceled && O(Q);
          }),
          j = sbS({
            allValues: i,
            value: N,
            onValueChange: U
          });
        Q6e({
          id: null
        });
        const $ = pR(a),
          H = _.getInputControl,
          W = mxa.useMemo(() => ({
            get current() {
              return H();
            }
          }), [H]),
          z = Uc(() => {
            const Q = A.current;
            if (!Q) return N;
            const X = new Set();
            for (const [ee, te] of _.registeredInputs) te.value !== void 0 && ee.checked && e0a(ee, Q) && X.add(te.value);
            return N.filter(ee => X.has(ee));
          });
        Bit(W, $, N, z, !!f && !P, f), Ru(() => {
          b(N.length > 0);
        }, [N, b]), The(N, () => {
          f && I(f);
          const Q = Array.isArray(S.initialValue) ? S.initialValue : Dz;
          y(!cLr(N, Q)), _.change(N);
        });
        const K = {
            ...g,
            disabled: P
          },
          G = mxa.useMemo(() => ({
            allValues: i,
            value: N,
            setValue: U,
            parent: j,
            disabled: P,
            validation: _,
            registerControlId: w
          }), [i, N, U, j, P, _, w]),
          Y = Dm("div", e, {
            state: K,
            ref: n,
            props: [{
              id: a,
              role: "group",
              "aria-labelledby": k
            }, h, T],
            stateAttributesMapping: Uoe
          });
        return abS(XBr.Provider, {
          value: G,
          children: Y
        });
      }), process.env.NODE_ENV !== "production" && (fxa.displayName = "CheckboxGroup");
    }
  });
import { jsx as cbS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ubS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Xpp(t) {
  const e = ubS(8);
  let n, i;
  e[0] !== t ? ({
    orientation: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = i === void 0 ? "vertical" : i;
  let s;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-78zum5 ui-ehausa ui-dt5ytf"
    },
    1: {
      className: "ui-78zum5 ui-ehausa ui-1q0g3np ui-6s0dn4"
    }
  }, e[3] = s) : s = e[3];
  const o = s[(r === "horizontal") << 0];
  let a;
  return e[4] !== r || e[5] !== n || e[6] !== o ? (a = cbS(fxa, {
    ...n,
    "data-component": "checkbox-group",
    "data-orientation": r,
    ...o
  }), e[4] = r, e[5] = n, e[6] = o, e[7] = a) : a = e[7], a;
}
var Qpp = L({
  "CheckboxGroup.js"() {
    "use strict";

    E(), lbS();
  }
});
import { jsx as YZ, jsxs as uGe, Fragment as gxa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zpp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as vxa, useRef as dbS, useEffect as hbS } from "./react-runtime/react/esm-index-production.js";
function pbS(t, e) {
  return Object.hasOwn(t, e) ? t[e] : void 0;
}
function Jpp(t) {
  const e = Zpp(54),
    {
      requestId: n,
      message: i,
      requestedSchema: r,
      onAccept: s,
      onCancel: o,
      onSubmitAttempt: a
    } = t;
  let l;
  e[0] !== r ? (l = () => Vpp(r), e[0] = r, e[1] = l) : l = e[1];
  const [c, u] = vxa(l),
    [d, h] = vxa(),
    [p, f] = vxa(!1),
    g = dbS(null);
  let _, b;
  e[2] !== p ? (_ = () => {
    if (p) return;
    const K = setTimeout(() => {
      g.current?.querySelector(emp)?.focus();
    }, 100);
    return () => clearTimeout(K);
  }, b = [p], e[2] = p, e[3] = _, e[4] = b) : (_ = e[3], b = e[4]), hbS(_, b);
  let y;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (y = (K, G) => {
    u(Y => ({
      ...Y,
      [K]: G
    })), h(void 0);
  }, e[5] = y) : y = e[5];
  const S = y;
  let k;
  e[6] !== c || e[7] !== p || e[8] !== s || e[9] !== a || e[10] !== r ? (k = () => {
    if (p) return;
    a?.("accept");
    const K = hxa(c, r);
    if (K) {
      h(K);
      return;
    }
    f(!0), s(dxa(c, r));
  }, e[6] = c, e[7] = p, e[8] = s, e[9] = a, e[10] = r, e[11] = k) : k = e[11];
  const w = k;
  let T;
  e[12] !== p || e[13] !== o || e[14] !== a ? (T = () => {
    p || (a?.("cancel"), f(!0), o());
  }, e[12] = p, e[13] = o, e[14] = a, e[15] = T) : T = e[15];
  const I = T;
  let A;
  e[16] !== w ? (A = K => {
    K.key === "Enter" && !K.shiftKey && (K.preventDefault(), w());
  }, e[16] = w, e[17] = A) : A = e[17];
  const P = A;
  let M, N, O, U, j, $, H;
  if (e[18] !== d || e[19] !== c || e[20] !== P || e[21] !== p || e[22] !== i || e[23] !== n || e[24] !== r) {
    const K = r?.required ?? [];
    let G;
    e[32] !== r?.properties ? (G = Object.entries(r?.properties ?? {}).map(mbS), e[32] = r?.properties, e[33] = G) : G = e[33];
    const Y = G;
    N = !p;
    let Q;
    e[34] !== i ? (Q = i.trim(), e[34] = i, e[35] = Q) : Q = e[35];
    const X = Q,
      ee = X.length > 0 || Y.length > 0 || d != null,
      te = ee || N;
    M = Bd.Root, $ = ijr.root, H = "agent-transcript-mcp-elicitation-card";
    const ie = p ? "" : void 0;
    e[36] !== n || e[37] !== ie ? (O = {
      "data-mcp-elicitation-form": n,
      "data-mcp-elicitation-submitted": ie
    }, e[36] = n, e[37] = ie, e[38] = O) : O = e[38];
    const re = !te;
    let se;
    e[39] === Symbol.for("react.memo_cache_sentinel") ? (se = YZ(Bd.HeaderContent, {
      children: YZ(Bd.HeaderTitle, {
        children: "User Input Required"
      })
    }), e[39] = se) : se = e[39], e[40] !== re ? (U = YZ(Bd.Header, {
      variant: "flat",
      paddingBottom: re,
      children: se
    }), e[40] = re, e[41] = U) : U = e[41], j = ee ? uGe(Bd.Content, {
      rootStyle: p ? ijr.bodySubmitted : void 0,
      children: [X.length > 0 ? YZ("div", {
        className: "ui-1wd3ewq",
        children: X
      }) : null, Y.map((oe, le) => {
        const {
          fieldName: ce,
          fieldSchema: ae,
          field: de
        } = oe;
        return YZ(fbS, {
          disabled: p,
          field: de,
          fieldName: ce,
          fieldRef: le === 0 ? g : void 0,
          fieldSchema: ae,
          onInputChange: S,
          onKeyDown: P,
          required: K.includes(ce),
          value: pbS(c, ce)
        }, ce);
      }), d ? YZ(Jt, {
        color: "red",
        size: "inherit",
        children: d
      }) : null]
    }) : null, e[18] = d, e[19] = c, e[20] = P, e[21] = p, e[22] = i, e[23] = n, e[24] = r, e[25] = M, e[26] = N, e[27] = O, e[28] = U, e[29] = j, e[30] = $, e[31] = H;
  } else M = e[25], N = e[26], O = e[27], U = e[28], j = e[29], $ = e[30], H = e[31];
  let W;
  e[42] !== I || e[43] !== N || e[44] !== w ? (W = N ? YZ(Bd.Footer, {
    secondaryAction: YZ(Fn, {
      tone: "secondary",
      onClick: I,
      variant: "text",
      children: "Cancel"
    }),
    primaryAction: YZ(Fn, {
      onClick: w,
      variant: "primary",
      children: "Submit"
    })
  }) : null, e[42] = I, e[43] = N, e[44] = w, e[45] = W) : W = e[45];
  let z;
  return e[46] !== M || e[47] !== O || e[48] !== U || e[49] !== j || e[50] !== W || e[51] !== $ || e[52] !== H ? (z = uGe(M, {
    rootStyle: $,
    dataTestId: H,
    dataAttributes: O,
    children: [U, j, W]
  }), e[46] = M, e[47] = O, e[48] = U, e[49] = j, e[50] = W, e[51] = $, e[52] = H, e[53] = z) : z = e[53], z;
}
function mbS(t) {
  const [e, n] = t,
    i = Jrt(n);
  return {
    fieldName: e,
    fieldSchema: i,
    field: L0t(i)
  };
}
function fbS(t) {
  const e = Zpp(76),
    {
      fieldName: n,
      fieldSchema: i,
      field: r,
      value: s,
      required: o,
      disabled: a,
      fieldRef: l,
      onInputChange: c,
      onKeyDown: u
    } = t,
    d = i.title || n,
    h = i.description,
    p = typeof s == "string" ? s : "";
  let f;
  e[0] !== o ? (f = o ? YZ(Jt, {
    "aria-hidden": !0,
    color: "red",
    size: "inherit",
    children: "*"
  }) : null, e[0] = o, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== d || e[3] !== g ? (_ = uGe(g2e.Label, {
    children: [d, g]
  }), e[2] = d, e[3] = g, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e: switch (r.kind) {
    case "boolean":
      {
        const k = p === "true";
        let w;
        e[5] !== n || e[6] !== c ? (w = M => {
          c(n, String(M));
        }, e[5] = n, e[6] = c, e[7] = w) : w = e[7];
        let T;
        e[8] !== a || e[9] !== k || e[10] !== w ? (T = YZ(X3, {
          checked: k,
          disabled: a,
          onCheckedChange: w
        }), e[8] = a, e[9] = k, e[10] = w, e[11] = T) : T = e[11];
        const I = h || `Enable ${n}`;
        let A;
        e[12] !== g || e[13] !== I ? (A = uGe("span", {
          children: [I, g]
        }), e[12] = g, e[13] = I, e[14] = A) : A = e[14];
        let P;
        e[15] !== T || e[16] !== A ? (P = uGe(g2e.Label, {
          className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-ehausa",
          children: [T, A]
        }), e[15] = T, e[16] = A, e[17] = P) : P = e[17], y = P;
        break e;
      }
    case "singleSelect":
      {
        let k;
        e[18] !== o ? (k = o ? [] : [{
          value: "",
          label: "None"
        }], e[18] = o, e[19] = k) : k = e[19];
        let w;
        e[20] !== r.options || e[21] !== k ? (w = [...k, ...r.options.map(_bS)], e[20] = r.options, e[21] = k, e[22] = w) : w = e[22];
        const T = w;
        let I;
        e[23] !== n || e[24] !== c ? (I = N => {
          c(n, N ?? "");
        }, e[23] = n, e[24] = c, e[25] = I) : I = e[25];
        const A = p === "" ? null : p;
        let P;
        e[26] !== a || e[27] !== d || e[28] !== T || e[29] !== I || e[30] !== A ? (P = YZ(F1, {
          "aria-label": d,
          disabled: a,
          hug: !1,
          matchAnchorWidth: !0,
          onValueChange: I,
          options: T,
          placeholder: "Select\u2026",
          rootStyle: ijr.fullWidth,
          value: A
        }), e[26] = a, e[27] = d, e[28] = T, e[29] = I, e[30] = A, e[31] = P) : P = e[31];
        let M;
        e[32] !== b || e[33] !== P ? (M = uGe(gxa, {
          children: [b, P]
        }), e[32] = b, e[33] = P, e[34] = M) : M = e[34], y = M;
        break e;
      }
    case "multiSelect":
      {
        let k;
        e[35] !== s ? (k = typeof s == "string" || s === void 0 ? [] : [...s], e[35] = s, e[36] = k) : k = e[36];
        const w = k;
        let T;
        e[37] !== d || e[38] !== g ? (T = uGe("span", {
          children: [d, g]
        }), e[37] = d, e[38] = g, e[39] = T) : T = e[39];
        let I;
        e[40] !== r.options || e[41] !== n || e[42] !== c ? (I = N => {
          c(n, r.options.filter(O => N.includes(O.key)).map(vbS));
        }, e[40] = r.options, e[41] = n, e[42] = c, e[43] = I) : I = e[43];
        let A;
        e[44] !== r.options ? (A = r.options.map(gbS), e[44] = r.options, e[45] = A) : A = e[45];
        let P;
        e[46] !== a || e[47] !== d || e[48] !== w || e[49] !== I || e[50] !== A ? (P = YZ(Xpp, {
          "aria-label": d,
          disabled: a,
          onValueChange: I,
          value: w,
          children: A
        }), e[46] = a, e[47] = d, e[48] = w, e[49] = I, e[50] = A, e[51] = P) : P = e[51];
        let M;
        e[52] !== T || e[53] !== P ? (M = uGe(gxa, {
          children: [T, P]
        }), e[52] = T, e[53] = P, e[54] = M) : M = e[54], y = M;
        break e;
      }
    case "number":
    case "text":
      {
        let k;
        e[55] !== n || e[56] !== c ? (k = M => {
          c(n, M.currentTarget.value);
        }, e[55] = n, e[56] = c, e[57] = k) : k = e[57];
        const w = h || `Enter ${n}`,
          T = i.type === "integer" ? 1 : void 0,
          I = r.kind === "number" ? "number" : i.format === "email" ? "email" : "text";
        let A;
        e[58] !== a || e[59] !== i.maximum || e[60] !== i.minimum || e[61] !== u || e[62] !== k || e[63] !== w || e[64] !== T || e[65] !== I || e[66] !== p ? (A = YZ(ww, {
          disabled: a,
          max: i.maximum,
          min: i.minimum,
          onChange: k,
          onKeyDown: u,
          placeholder: w,
          step: T,
          type: I,
          value: p
        }), e[58] = a, e[59] = i.maximum, e[60] = i.minimum, e[61] = u, e[62] = k, e[63] = w, e[64] = T, e[65] = I, e[66] = p, e[67] = A) : A = e[67];
        let P;
        e[68] !== b || e[69] !== A ? (P = uGe(gxa, {
          children: [b, A]
        }), e[68] = b, e[69] = A, e[70] = P) : P = e[70], y = P;
      }
  }
  let S;
  return e[71] !== y || e[72] !== a || e[73] !== n || e[74] !== l ? (S = YZ(g2e.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-euugli",
    "data-mcp-elicitation-field": n,
    disabled: a,
    ref: l,
    children: y
  }), e[71] = y, e[72] = a, e[73] = n, e[74] = l, e[75] = S) : S = e[75], S;
}
function gbS(t) {
  return YZ(g2e.Item, {
    children: uGe(g2e.Label, {
      className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-ehausa",
      children: [YZ(X3, {
        "data-mcp-elicitation-option": t.key,
        value: t.key
      }), YZ("span", {
        children: t.label
      })]
    })
  }, t.key);
}
function vbS(t) {
  return t.key;
}
function _bS(t) {
  return {
    value: t.key,
    label: t.label
  };
}