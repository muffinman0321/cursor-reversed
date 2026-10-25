function QKT(t) {
  const e = KKT(J3c);
  return e?.agentId === t ? e.panel : void 0;
}
var J3c,
  oX_ = L({
    "fullscreen-draft-agent-panel-context.react.js"() {
      "use strict";

      E(), J3c = VKT(void 0);
    }
  }),
  aX_ = {};
fa(aX_, {
  AgentChatTabContent: () => eYT
});
import { c as ZKT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as JKT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function eYT(t) {
  const e = ZKT(2),
    {
      isActive: n
    } = o$(),
    i = JS(),
    r = WM(i, tYT),
    s = QKT(t.agentId);
  if (!r) return null;
  if (s !== void 0) return n ? s : null;
  let o;
  return e[0] !== t.agentId ? (o = JKT(iX_, {
    agentId: t.agentId,
    errorMessage: "Unable to load chat",
    loadingLabel: "Loading chat"
  }), e[0] = t.agentId, e[1] = o) : o = e[1], o;
}
function tYT(t) {
  return t.editorPanelFullscreen;
}
var nYT = L({
    "agent-chat-tab-content.react.js"() {
      "use strict";

      E(), Rt(), F0(), oX_(), rX_();
    }
  }),
  lX_ = {};
fa(lX_, {
  AgentContextTabContent: () => rYT
});
import { c as iYT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as cX_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rYT(t) {
  const e = iYT(10),
    {
      isActive: n
    } = o$(),
    {
      resolvedAgentReference: i
    } = _f(),
    r = i.header.id === t.agentId && i.header.source === "draft";
  let s;
  e[0] !== n || e[1] !== r || e[2] !== t.agentId ? (s = {
    agentId: t.agentId,
    isDraftAgent: r,
    enabled: n
  }, e[0] = n, e[1] = r, e[2] = t.agentId, e[3] = s) : s = e[3];
  const {
    agentStore: o,
    expansion: a,
    teamStore: l,
    userStore: c
  } = Zlc(s);
  let u;
  return e[4] !== o || e[5] !== a || e[6] !== t.agentId || e[7] !== l || e[8] !== c ? (u = cX_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5yr21d glass-euugli glass-9f619 glass-178xt8z glass-13fuv20 glass-1aeic0j",
    "data-component": "agent-context-tab",
    children: cX_(U7v, {
      agentId: t.agentId,
      agentStore: o,
      expansion: a,
      teamStore: l,
      userStore: c
    })
  }), e[4] = o, e[5] = a, e[6] = t.agentId, e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
var sYT = L({
  "agent-context-tab-content.react.js"() {
    "use strict";

    E(), Rt(), Sac(), Xg(), KNs();
  }
});
import { c as oYT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as aYT } from "./react-runtime/react/esm-index-production.js";
import { jsx as ADt, jsxs as eNc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lYT(t) {
  const e = oYT(67),
    {
      history: n,
      limitBytes: i,
      pressure: r,
      width: s,
      height: o
    } = t,
    a = aYT(),
    c = (n.at(-1)?.sampledAtMs ?? 0) - Wjs;
  let u, d, h, p, f, g, _, b, y, S, k, w, T;
  if (e[0] !== a || e[1] !== o || e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== c || e[6] !== s) {
    let P;
    e[20] !== c ? (P = ce => ce.sampledAtMs >= c, e[20] = c, e[21] = P) : P = e[21];
    const M = n.filter(P);
    u = r ? "var(--cursor-icon-yellow-primary)" : "var(--cursor-icon-accent-primary)";
    const N = o - iWs - uX_,
      O = iWs + N;
    let U;
    e[22] !== c || e[23] !== s ? (U = ce => (ce - c) / Wjs * s, e[22] = c, e[23] = s, e[24] = U) : U = e[24];
    const j = U;
    let $;
    e[25] !== i ? ($ = ce => i > 0 ? Math.min(1, Math.max(0, ce / i)) : 0, e[25] = i, e[26] = $) : $ = e[26];
    const H = $;
    let W;
    e[27] !== H || e[28] !== N ? (W = ce => iWs + N - H(ce) * N, e[27] = H, e[28] = N, e[29] = W) : W = e[29];
    const z = W;
    let K;
    e[30] !== j || e[31] !== z ? (K = (ce, ae) => `${ae === 0 ? "M" : "L"}${j(ce.sampledAtMs).toFixed(1)},${z(ce.memoryUsedBytes).toFixed(1)}`, e[30] = j, e[31] = z, e[32] = K) : K = e[32];
    const G = M.map(K).join(" "),
      Y = M[0],
      Q = M[M.length - 1],
      X = j(Q.sampledAtMs).toFixed(1);
    let ee;
    e[33] !== O ? (ee = O.toFixed(1), e[33] = O, e[34] = ee) : ee = e[34];
    const te = j(Y.sampledAtMs).toFixed(1);
    let ie;
    e[35] !== O ? (ie = O.toFixed(1), e[35] = O, e[36] = ie) : ie = e[36];
    const re = `${G} L${X},${ee} L${te},${ie} Z`;
    _ = "true", b = "glass-1lliihq glass-2lah0s glass-1rea2x4", y = o, S = "none", k = `0 0 ${s} ${o}`, w = s;
    let se, oe;
    e[37] !== u ? (se = ADt("stop", {
      offset: "0%",
      stopColor: u,
      stopOpacity: .35
    }), oe = ADt("stop", {
      offset: "100%",
      stopColor: u,
      stopOpacity: .02
    }), e[37] = u, e[38] = se, e[39] = oe) : (se = e[38], oe = e[39]), e[40] !== a || e[41] !== se || e[42] !== oe ? (T = ADt("defs", {
      children: eNc("linearGradient", {
        id: a,
        x1: "0",
        x2: "0",
        y1: "0",
        y2: "1",
        children: [se, oe]
      })
    }), e[40] = a, e[41] = se, e[42] = oe, e[43] = T) : T = e[43], e[44] !== i || e[45] !== s || e[46] !== z ? (h = dX_.map(ce => {
      const ae = z(i * ce.fraction);
      return eNc("g", {
        children: [ADt("line", {
          stroke: "var(--cursor-text-tertiary)",
          strokeDasharray: ce.dash,
          strokeOpacity: ce.opacity,
          strokeWidth: 1,
          x1: 0,
          x2: s,
          y1: ae,
          y2: ae
        }), ADt("text", {
          fill: "var(--cursor-text-tertiary)",
          fillOpacity: .9,
          fontFamily: "var(--cursor-font-family-sans)",
          fontSize: 10,
          textAnchor: "end",
          x: s - 4,
          y: ae - 3,
          children: ce.label
        })]
      }, ce.label);
    }), e[44] = i, e[45] = s, e[46] = z, e[47] = h) : h = e[47];
    const le = `url(#${a})`;
    e[48] !== re || e[49] !== le ? (p = ADt("path", {
      d: re,
      fill: le
    }), e[48] = re, e[49] = le, e[50] = p) : p = e[50], f = ADt("path", {
      d: G,
      fill: "none",
      stroke: u,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 1.5,
      vectorEffect: "non-scaling-stroke"
    }), d = j(Q.sampledAtMs), g = z(Q.memoryUsedBytes), e[0] = a, e[1] = o, e[2] = n, e[3] = i, e[4] = r, e[5] = c, e[6] = s, e[7] = u, e[8] = d, e[9] = h, e[10] = p, e[11] = f, e[12] = g, e[13] = _, e[14] = b, e[15] = y, e[16] = S, e[17] = k, e[18] = w, e[19] = T;
  } else u = e[7], d = e[8], h = e[9], p = e[10], f = e[11], g = e[12], _ = e[13], b = e[14], y = e[15], S = e[16], k = e[17], w = e[18], T = e[19];
  let I;
  e[51] !== u || e[52] !== d || e[53] !== g ? (I = ADt("circle", {
    cx: d,
    cy: g,
    fill: u,
    r: 2.5
  }), e[51] = u, e[52] = d, e[53] = g, e[54] = I) : I = e[54];
  let A;
  return e[55] !== h || e[56] !== p || e[57] !== f || e[58] !== I || e[59] !== _ || e[60] !== b || e[61] !== y || e[62] !== S || e[63] !== k || e[64] !== w || e[65] !== T ? (A = eNc("svg", {
    "aria-hidden": _,
    className: b,
    height: y,
    preserveAspectRatio: S,
    viewBox: k,
    width: w,
    children: [T, h, p, f, I]
  }), e[55] = h, e[56] = p, e[57] = f, e[58] = I, e[59] = _, e[60] = b, e[61] = y, e[62] = S, e[63] = k, e[64] = w, e[65] = T, e[66] = A) : A = e[66], A;
}
var iWs,
  uX_,
  dX_,
  cYT = L({
    "machine-memory-chart.react.js"() {
      "use strict";

      E(), QHi(), iWs = 4, uX_ = 1, dX_ = [{
        fraction: 1,
        dash: void 0,
        opacity: .55,
        label: "limit"
      }, {
        fraction: XHi,
        dash: "3 3",
        opacity: .4,
        label: `${Math.round(XHi * 100)}%`
      }];
    }
  }),
  hX_ = {};
fa(hX_, {
  MachineTabContent: () => fYT
});
import { c as tNc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uYT } from "./react-runtime/react/esm-index-production.js";
import { jsx as Vce, jsxs as Qin } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dYT() {
  const t = tNc(1),
    [e, n] = uYT(hYT);
  let i;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => n(Date.now()), t[0] = i) : i = t[0], RDe(i, Hjs), e;
}
function hYT() {
  return Date.now();
}
function nNc(t) {
  const e = tNc(16),
    {
      title: n,
      value: i,
      percent: r,
      pressure: s,
      children: o
    } = t,
    a = s ?? r >= XHi * 100;
  let l;
  e[0] !== n ? (l = Vce(Jt, {
    as: "span",
    color: "secondary",
    size: "sm",
    weight: "medium",
    children: n
  }), e[0] = n, e[1] = l) : l = e[1];
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "glass-ss6m8b glass-uxw1ft"
  }, e[2] = c) : c = e[2];
  const u = a ? "yellow" : "primary";
  let d;
  e[3] !== u || e[4] !== i ? (d = Vce(Jt, {
    as: "span",
    className: c.className,
    color: u,
    size: "md",
    weight: "medium",
    children: i
  }), e[3] = u, e[4] = i, e[5] = d) : d = e[5];
  let h;
  e[6] !== l || e[7] !== d ? (h = Qin("div", {
    className: "glass-78zum5 glass-1pha0wt glass-1qughib glass-1oot3zn",
    children: [l, d]
  }), e[6] = l, e[7] = d, e[8] = h) : h = e[8];
  let p;
  e[9] !== o || e[10] !== r || e[11] !== a ? (p = o ?? Vce("span", {
    "aria-hidden": "true",
    className: "glass-1n2onr6 glass-ols6we glass-1i4c3av glass-i07v4r glass-b3r6kr",
    children: Vce("span", {
      ...{
        0: {
          className: "glass-10l6tqk glass-10no89f glass-1o0tod glass-1i4c3av glass-1nawb4t"
        },
        1: {
          className: "glass-10l6tqk glass-10no89f glass-1o0tod glass-1i4c3av glass-1lrqy4w"
        }
      }[!!a << 0],
      style: {
        width: `${r}%`
      }
    })
  }), e[9] = o, e[10] = r, e[11] = a, e[12] = p) : p = e[12];
  let f;
  return e[13] !== h || e[14] !== p ? (f = Qin("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-1n6jgo6 glass-1m7fhj7 glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-59yu97",
    children: [h, p]
  }), e[13] = h, e[14] = p, e[15] = f) : f = e[15], f;
}
function pYT(t) {
  switch (t) {
    case "loading":
      return "Loading machine metrics\u2026";
    case "not-enabled":
      return "Machine metrics need a newer environment. Restart the agent's machine to turn them on.";
    case "gate-off":
      return "Machine metrics are not available for this agent.";
    case "asleep":
      return "The machine is asleep. Metrics resume when it wakes.";
    case "worker-offline":
      return "The self-hosted worker is offline.";
    case "no-machine":
      return "Machine metrics are only available while the agent's computer is running.";
    case "live":
    case "error":
      return "Can't reach the machine right now. Retrying\u2026";
  }
}
function mYT(t) {
  switch (t) {
    case "asleep":
      return "Machine asleep \xB7 showing the last samples";
    case "worker-offline":
      return "Worker offline \xB7 showing the last samples";
    case "error":
      return "Can't reach the machine \xB7 showing the last samples";
    case "not-enabled":
      return "Machine metrics need a newer environment \xB7 showing the last samples";
    case "gate-off":
      return "Machine metrics not available for this agent \xB7 showing the last samples";
    case "no-machine":
      return "Computer not running \xB7 showing the last samples";
    case "loading":
    case "live":
      return;
  }
}
function fYT(t) {
  const e = tNc(74),
    {
      usage: n,
      availability: i
    } = dMT(t.bcId),
    r = hU_(t.bcId),
    {
      ref: s,
      width: o
    } = kHt(),
    a = dYT();
  if (n === void 0) {
    let Q;
    e[0] !== i ? (Q = pYT(i), e[0] = i, e[1] = Q) : Q = e[1];
    let X;
    return e[2] !== Q ? (X = Vce("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-9f619 glass-5yr21d glass-2lwn1j glass-euugli glass-1odjw0f glass-1fcjpnv glass-1qg3m7i glass-ab0n8b glass-v0g687",
      "data-component": "machine-tab",
      children: Vce("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-5yr21d glass-v0g687 glass-1qg3m7i glass-2b8uid glass-1w2vvpw",
        children: Vce(Jt, {
          as: "p",
          color: "tertiary",
          size: "sm",
          children: Q
        })
      })
    }), e[2] = Q, e[3] = X) : X = e[3], X;
  }
  const {
      limits: l,
      current: c
    } = n,
    u = (r ?? c.pressure) === "high";
  let d;
  e[4] !== i ? (d = mYT(i), e[4] = i, e[5] = d) : d = e[5];
  const h = d;
  let p;
  e[6] !== n ? (p = ZPT(n), e[6] = n, e[7] = p) : p = e[7];
  let f;
  e[8] !== p ? (f = Vce(Jt, {
    as: "h2",
    color: "primary",
    size: "lg",
    weight: "semibold",
    children: p
  }), e[8] = p, e[9] = f) : f = e[9];
  let g;
  e[10] !== l ? (g = QPT(l), e[10] = l, e[11] = g) : g = e[11];
  let _;
  e[12] !== g ? (_ = Vce(Jt, {
    as: "span",
    color: "secondary",
    size: "sm",
    children: g
  }), e[12] = g, e[13] = _) : _ = e[13];
  let b;
  e[14] !== f || e[15] !== _ ? (b = Qin("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli glass-1qaq26d",
    children: [f, _]
  }), e[14] = f, e[15] = _, e[16] = b) : b = e[16];
  let y;
  e[17] !== n ? (y = cPc(n), e[17] = n, e[18] = y) : y = e[18];
  let S;
  e[19] !== l.scope ? (S = JPT(l.scope), e[19] = l.scope, e[20] = S) : S = e[20];
  let k;
  e[21] !== n ? (k = zPT(n), e[21] = n, e[22] = k) : k = e[22];
  let w;
  e[23] !== o || e[24] !== u || e[25] !== l.memoryLimitBytes || e[26] !== n.history ? (w = o > 0 ? Vce(lYT, {
    height: pX_,
    history: n.history,
    limitBytes: l.memoryLimitBytes,
    pressure: u,
    width: o
  }) : null, e[23] = o, e[24] = u, e[25] = l.memoryLimitBytes, e[26] = n.history, e[27] = w) : w = e[27];
  let T;
  e[28] !== s || e[29] !== w ? (T = Vce("div", {
    ref: s,
    className: "glass-h8yej3 glass-euugli",
    children: w
  }), e[28] = s, e[29] = w, e[30] = T) : T = e[30];
  let I;
  e[31] !== c.sampledAtMs || e[32] !== a ? (I = XPT({
    sampledAtMs: c.sampledAtMs,
    nowMs: a
  }), e[31] = c.sampledAtMs, e[32] = a, e[33] = I) : I = e[33];
  const A = h ? ` \xB7 ${h}` : null;
  let P;
  e[34] !== I || e[35] !== A ? (P = Qin(Jt, {
    as: "span",
    color: "tertiary",
    size: "xs",
    children: [I, A]
  }), e[34] = I, e[35] = A, e[36] = P) : P = e[36];
  let M;
  e[37] !== u || e[38] !== T || e[39] !== P || e[40] !== y || e[41] !== S || e[42] !== k ? (M = Qin(nNc, {
    percent: y,
    pressure: u,
    title: S,
    value: k,
    children: [T, P]
  }), e[37] = u, e[38] = T, e[39] = P, e[40] = y, e[41] = S, e[42] = k, e[43] = M) : M = e[43];
  let N;
  e[44] !== n ? (N = J8_(n), e[44] = n, e[45] = N) : N = e[45];
  let O;
  e[46] !== n ? (O = VPT(n), e[46] = n, e[47] = O) : O = e[47];
  let U;
  e[48] !== N || e[49] !== O ? (U = Vce(nNc, {
    percent: N,
    title: "CPU",
    value: O
  }), e[48] = N, e[49] = O, e[50] = U) : U = e[50];
  let j;
  e[51] !== n ? (j = eU_(n), e[51] = n, e[52] = j) : j = e[52];
  let $;
  e[53] !== n ? ($ = KPT(n), e[53] = n, e[54] = $) : $ = e[54];
  let H;
  e[55] !== j || e[56] !== $ ? (H = Vce(nNc, {
    percent: j,
    title: "Disk",
    value: $
  }), e[55] = j, e[56] = $, e[57] = H) : H = e[57];
  let W;
  e[58] !== U || e[59] !== H ? (W = Qin("div", {
    className: "glass-rvj5dj glass-1ayh3g3 glass-1oot3zn",
    children: [U, H]
  }), e[58] = U, e[59] = H, e[60] = W) : W = e[60];
  let z;
  e[61] !== u || e[62] !== l.scope ? (z = u ? Vce("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-oyc9vk glass-1jkygx glass-2lprc glass-193t4r6 glass-1m7fhj7 glass-mkeg23 glass-1y0btm7 glass-1cucnr7 glass-1xvwvse",
    "data-component": "machine-tab-hint",
    children: Vce(Jt, {
      as: "span",
      color: "primary",
      size: "sm",
      children: uPc(l.scope)
    })
  }) : null, e[61] = u, e[62] = l.scope, e[63] = z) : z = e[63];
  let K;
  e[64] !== l.scope ? (K = eMT(l.scope), e[64] = l.scope, e[65] = K) : K = e[65];
  let G;
  e[66] !== K ? (G = Vce(Jt, {
    as: "span",
    color: "tertiary",
    size: "xs",
    children: K
  }), e[66] = K, e[67] = G) : G = e[67];
  let Y;
  return e[68] !== M || e[69] !== W || e[70] !== z || e[71] !== G || e[72] !== b ? (Y = Qin("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-9f619 glass-5yr21d glass-2lwn1j glass-euugli glass-1odjw0f glass-1fcjpnv glass-1qg3m7i glass-ab0n8b glass-v0g687",
    "data-component": "machine-tab",
    children: [b, M, W, z, G]
  }), e[68] = M, e[69] = W, e[70] = z, e[71] = G, e[72] = b, e[73] = Y) : Y = e[73], Y;
}
var pX_,
  gYT = L({
    "machine-tab-content.react.js"() {
      "use strict";

      E(), Rt(), QHi(), PDe(), cYT(), pU_(), pX_ = 140;
    }
  }),
  mX_ = {};
fa(mX_, {
  VoiceCallTranscriptTabContent: () => bYT
});
import { c as vYT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as _YT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bYT(t) {
  const e = vYT(10),
    {
      agentId: n,
      callId: i
    } = t,
    r = ure(),
    s = DOi(),
    o = YAt(),
    a = XpC(n);
  let l;
  e[0] !== i || e[1] !== o || e[2] !== s ? (l = s ? () => o(i) : void 0, e[0] = i, e[1] = o, e[2] = s, e[3] = l) : l = e[3];
  let c;
  return e[4] !== n || e[5] !== r || e[6] !== i || e[7] !== a || e[8] !== l ? (c = _YT(k0v, {
    agentId: n,
    appearance: r,
    callId: i,
    onCopyTranscriptId: l,
    onLinkClick: a
  }), e[4] = n, e[5] = r, e[6] = i, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
var yYT = L({
  "voice-call-transcript-tab-content.react.js"() {
    "use strict";

    E(), X$(), vKe(), j7i(), x0v();
  }
});
import { c as SYT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as kYT } from "./react-runtime/react/esm-index-production.js";
function wYT(t) {
  return t.complete;
}
function fX_(t) {
  return !1;
}
function gX_() {
  const t = SYT(6),
    [e, n] = kYT(CYT);
  let i;
  t[0] !== e ? (i = a => e.get(a.id) ?? fX_(a), t[0] = e, t[1] = i) : i = t[1];
  let r, s;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = a => n(l => new Map(l).set(a.id, !(l.get(a.id) ?? fX_(a)))), s = a => {
    const {
      statuses: l,
      folded: c
    } = a;
    return n(u => {
      const d = new Map(u);
      for (const h of l) d.set(h.id, c);
      return d;
    });
  }, t[2] = r, t[3] = s) : (r = t[2], s = t[3]);
  let o;
  return t[4] !== i ? (o = {
    isFolded: i,
    toggle: r,
    setFolded: s
  }, t[4] = i, t[5] = o) : o = t[5], o;
}
function CYT() {
  return new Map();
}
var vX_ = L({
  "main-bot-tasks-folds.react.js"() {
    "use strict";

    E();
  }
});
function TYT(t) {
  const e = Yot(t.markdown);
  if (!(e.format !== "document" || e.tasks.length === 0)) return {
    projectId: t.projectId,
    notesUri: t.notesUri,
    updatedAtMs: t.updatedAtMs,
    document: {
      statuses: e.statuses,
      tasks: e.tasks
    },
    openTaskCount: e.tasks.filter(n => !n.status.complete).length
  };
}
function EYT(t) {
  const e = t.flatMap(n => TYT(n) ?? []).sort((n, i) => i.updatedAtMs - n.updatedAtMs);
  return {
    projects: e,
    openTaskCount: e.reduce((n, i) => n + i.openTaskCount, 0)
  };
}
var IYT = L({
  "merge-project-notes.js"() {
    "use strict";

    E(), zo();
  }
});
function xYT(t) {
  const e = Dc(t),
    n = Dc(Dc(e));
  return Ta(e) === mti && bX_.has(Ta(n)) ? n : void 0;
}
async function _X_(t, e = iNc) {
  try {
    return await Xd(t.commandService.executeCommand(dNo), e);
  } catch {
    return;
  }
}
async function AYT(t) {
  const e = (await _X_(t))?.[0];
  return e === void 0 ? void 0 : xYT(t.workspaceContextService.resolveRelativePath(e));
}
async function RYT(t, e) {
  const n = Date.now() + e;
  for (let i = 0;; i++) {
    const r = Math.max(0, n - Date.now()),
      s = await _X_(t, Math.min(iNc, r));
    if (s !== void 0 && s.length > 0) return !0;
    const o = Math.min(yX_ * 2 ** i, SX_);
    if (Date.now() + o > n) return !1;
    await pd(o);
  }
}
async function PYT(t, e) {
  const n = await AYT(t);
  if (n === void 0) return;
  let i;
  try {
    i = (await t.fileService.resolve(n)).children ?? [];
  } catch {
    return;
  }
  const r = i.filter(o => o.isDirectory && !o.isSymbolicLink && iNo(o.name) && e(o.name));
  return (await Mqm(r, async o => {
    const a = js(o.resource, mti, NGm),
      l = await t.fileService.readFile(a, {
        limits: kX_
      });
    return {
      projectId: o.name,
      markdown: l.value.toString(),
      notesUri: a,
      updatedAtMs: l.mtime
    };
  }, {
    max: wX_
  })).flatMap(o => o.status === "fulfilled" ? [o.value] : []);
}
var bX_,
  iNc,
  yX_,
  SX_,
  kX_,
  wX_,
  MYT = L({
    "project-notes-mirrors.js"() {
      "use strict";

      E(), _a(), zo(), Xn(), Rr(), vv(), bX_ = new Set([hti, pti]), iNc = 1e4, yX_ = 250, SX_ = 4e3, kX_ = {
        size: _A.MB
      }, wX_ = 4;
    }
  });
async function DYT(t) {
  const e = new Map(t.agentRepositoryService.agents.value.flatMap(r => jf(r) && !r.isArchived.value ? [[r.id, r]] : [])),
    n = await t.readProjectNotes(r => e.has(r));
  if (n === void 0) return {
    kind: "no-mirrors"
  };
  const i = EYT(n);
  return {
    kind: "read",
    mirroredCount: n.length,
    openTaskCount: i.openTaskCount,
    projects: i.projects.map(r => {
      const s = e.get(r.projectId);
      return {
        ...r,
        appearance: LCe({
          appearance: s?.projectAppearance?.value,
          generatedIcon: s?.projectIcon?.value
        }),
        name: s?.name.value.trim() || D("glass.project.header.fallbackName", "New Project")
      };
    })
  };
}
var Y7n,
  rNc,
  CX_,
  rWs,
  sNc = L({
    "main-bot-tasks-service.js"() {
      "use strict";

      E(), lp(), Lt(), Un(), kt(), R2(), OM(), ul(), Eie(), $ze(), gv(), ZB(), zd(), Dp(), vv(), fu(), Sd(), IYT(), MYT(), Y7n = gl("glassMainBotTasksService"), rNc = "glass.mainBot.tasks.view", CX_ = 3e4, rWs = class {
        constructor(t, e, n, i, r, s, o) {
          this.agentRepositoryService = t, this.instantiationService = e, this.activeAgentService = n, this.commandService = i, this.fileService = r, this.storageService = s, this.workspaceContextService = o;
        }
        get view() {
          return this.storageService.get(rNc, qo.PROFILE) === "board" ? "board" : "list";
        }
        pickView(t) {
          this.storageService.store(rNc, t, qo.PROFILE, qg.USER);
        }
        projectMarkdown(t, e, n) {
          return t({
            agentReference: void 0,
            instantiationService: this.instantiationService,
            ownerAgentId: e,
            routeLinks: i => this.projectLinkRouter(e, i),
            sourceDocumentUri: n
          });
        }
        openProject(t) {
          this.commandService.executeCommand("glass.openAgentById", t);
        }
        revealTask({
          projectId: t,
          taskId: e
        }) {
          this.inProject(t, () => void this.commandService.executeCommand("glass.openProjectTasksPage", {
            agentId: t,
            section: "notes",
            taskId: e
          }));
        }
        projectLinkRouter(t, e) {
          return {
            open: (n, i) => {
              if (YRn(n) !== void 0) {
                e.open(n, i);
                return;
              }
              this.inProject(t, () => e.open(n, i));
            },
            openInCursorBrowser: n => this.inProject(t, () => void this.commandService.executeCommand("workbench.action.openBrowserEditor", {
              agentId: t,
              url: n,
              reuseExistingUrlTab: !0
            }))
          };
        }
        inProject(t, e) {
          this.showProject(t).then(n => {
            n && e();
          });
        }
        async showProject(t) {
          if ((await this.commandService.executeCommand("glass.openAgentById", t)) === !1) return !1;
          try {
            await dlt(this.agentRepositoryService, t, e => AG(e.workspaceFactory, Oc.Editor, tme));
          } catch {
            return !1;
          }
          return this.activeAgentService.getActiveAgentId() === t;
        }
        async readTasks() {
          const t = await this.readMirroredTasks();
          return t.kind === "read" ? t : (this.storeMount ??= RYT({
            commandService: this.commandService
          }, CX_), (await this.storeMount) ? this.readMirroredTasks() : t);
        }
        readMirroredTasks() {
          return DYT({
            agentRepositoryService: this.agentRepositoryService,
            readProjectNotes: t => PYT({
              commandService: this.commandService,
              fileService: this.fileService,
              workspaceContextService: this.workspaceContextService
            }, t)
          });
        }
      }, rWs = Ae([F(0, oa), F(1, _n), F(2, Jp), F(3, iu), F(4, a_), F(5, Vu), F(6, J_)], rWs), Cn(Y7n, rWs, 1, 1);
    }
  });
function TX_(t, {
  complete: e,
  defaults: n
}) {
  const i = [...n];
  for (const r of t) {
    let s;
    for (const o of r.document.statuses) o.complete === e && (i.includes(o.id) || i.splice(s === void 0 ? i.length : i.indexOf(s) + 1, 0, o.id), s = o.id);
  }
  return i;
}
function NYT(t) {
  const e = TX_(t, {
      complete: !1,
      defaults: EX_
    }),
    n = TX_(t, {
      complete: !0,
      defaults: IX_
    });
  return [...e.map(i => ({
    statusId: i,
    complete: !1
  })), ...n.filter(i => !e.includes(i)).map(i => ({
    statusId: i,
    complete: !0
  }))];
}
function LYT(t) {
  return NYT(t).flatMap(({
    statusId: e,
    complete: n
  }) => {
    const i = t.flatMap(s => s.document.tasks.filter(o => o.status.id === e).map(o => ({
        project: s,
        task: o
      }))),
      r = i.find(s => s.task.status.complete === n) ?? i[0];
    return r === void 0 ? [] : [{
      status: r.task.status,
      cards: i
    }];
  });
}
var EX_,
  IX_,
  OYT = L({
    "merge-project-board.js"() {
      "use strict";

      E(), EX_ = ["for-review", "in-progress", "queued"], IX_ = ["done", "canceled"];
    }
  });
import { c as xX_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as KWi, jsxs as FYT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BYT(t) {
  const e = xX_(14),
    {
      appearance: n,
      name: i,
      onOpen: r
    } = t;
  let s;
  e[0] !== i ? (s = D("glass.mainBot.tasks.openProject", 'Open "{0}"', i), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] !== r ? (o = u => {
    u.stopPropagation(), r();
  }, e[2] = r, e[3] = o) : o = e[3];
  let a;
  e[4] !== n ? (a = KWi(Lne, {
    size: "sm",
    value: n
  }), e[4] = n, e[5] = a) : a = e[5];
  let l;
  e[6] !== i ? (l = KWi("span", {
    className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: i
  }), e[6] = i, e[7] = l) : l = e[7];
  let c;
  return e[8] !== i || e[9] !== s || e[10] !== o || e[11] !== a || e[12] !== l ? (c = FYT("button", {
    className: "glass-3nfvp2 glass-193iq5w glass-euugli glass-qcrz7y glass-6s0dn4 glass-11twubx glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-ng3xce glass-jbqb8w glass-4b2ntj glass-xs50az glass-jb2p0i glass-1wm8ruf glass-1ja60sm glass-1yc453h glass-1ypdohk",
    "aria-label": s,
    "data-component": "main-bot-tasks-card-project",
    onClick: o,
    title: i,
    type: "button",
    children: [a, l]
  }), e[8] = i, e[9] = s, e[10] = o, e[11] = a, e[12] = l, e[13] = c) : c = e[13], c;
}
function UYT(t) {
  const e = xX_(22),
    {
      projects: n
    } = t,
    i = Qe(Y7n),
    r = gX_();
  let s, o, a;
  if (e[0] !== n || e[1] !== i) {
    let _;
    e[5] !== i ? (_ = b => ({
      badge: KWi(BYT, {
        appearance: b.appearance,
        name: b.name,
        onOpen: () => i.openProject(b.projectId)
      }),
      links: i.projectMarkdown(Mac, b.projectId, b.notesUri),
      openUnlinkedTask: y => i.revealTask({
        projectId: b.projectId,
        taskId: y.id
      }),
      views: Alc(b.document, `${b.projectId}:`)
    }), e[5] = i, e[6] = _) : _ = e[6], s = n.map(_), a = s.flatMap(jYT), o = LYT(n).map(b => {
      const y = xlc(b.status);
      return {
        status: y,
        tasks: TNs(a, y)
      };
    }), e[0] = n, e[1] = i, e[2] = s, e[3] = o, e[4] = a;
  } else s = e[2], o = e[3], a = e[4];
  const l = o;
  let c;
  e[7] !== l || e[8] !== s || e[9] !== a ? (c = {
    columns: l,
    sources: s,
    tasks: a
  }, e[7] = l, e[8] = s, e[9] = a, e[10] = c) : c = e[10];
  const u = c;
  let d;
  e[11] !== u.sources ? (d = {
    chat: void 0,
    sources: u.sources
  }, e[11] = u.sources, e[12] = d) : d = e[12];
  const h = Rlc(d),
    p = u.tasks;
  let f;
  if (e[13] !== u.columns || e[14] !== r) {
    let _;
    e[16] !== r ? (_ = b => {
      const {
        status: y,
        tasks: S
      } = b;
      return KWi(ABi.Column, {
        collapsed: r.isFolded(y),
        onToggleCollapsed: wYT(y) ? () => r.toggle(y) : void 0,
        status: y,
        tasks: S
      }, y.id);
    }, e[16] = r, e[17] = _) : _ = e[17], f = u.columns.map(_), e[13] = u.columns, e[14] = r, e[15] = f;
  } else f = e[15];
  let g;
  return e[18] !== u.tasks || e[19] !== h || e[20] !== f ? (g = KWi(ABi, {
    slots: h,
    tasks: p,
    children: f
  }), e[18] = u.tasks, e[19] = h, e[20] = f, e[21] = g) : g = e[21], g;
}
function jYT(t) {
  const {
    views: e
  } = t;
  return e.tasks;
}
var $YT = L({
    "main-bot-tasks-board.react.js"() {
      "use strict";

      E(), Rt(), Lt(), Yn(), EBi(), DBi(), X8v(), S5n(), vX_(), sNc(), OYT();
    }
  }),
  AX_ = {};
fa(AX_, {
  MainBotTasksApp: () => JYT
});
import { c as sWs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Suspense as HYT, use as WYT, useState as RX_, useTransition as GYT } from "./react-runtime/react/esm-index-production.js";
import { jsx as Oee, jsxs as X7n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function qYT(t) {
  return t === 1 ? D("glass.mainBot.tasks.openTask", "1 open task") : D("glass.mainBot.tasks.openTasks", "{0} open tasks", t);
}
function zYT(t) {
  const e = sWs(24),
    {
      project: n
    } = t,
    i = Qe(Y7n),
    {
      document: r,
      notesUri: s,
      projectId: o
    } = n;
  let a;
  e[0] !== s || e[1] !== o || e[2] !== i ? (a = i.projectMarkdown(Mac, o, s), e[0] = s, e[1] = o, e[2] = i, e[3] = a) : a = e[3];
  let l;
  e[4] !== o || e[5] !== i ? (l = b => i.revealTask({
    projectId: o,
    taskId: b.id
  }), e[4] = o, e[5] = i, e[6] = l) : l = e[6];
  let c;
  e[7] !== r ? (c = Alc(r), e[7] = r, e[8] = c) : c = e[8];
  let u;
  e[9] !== a || e[10] !== l || e[11] !== c ? (u = {
    links: a,
    openUnlinkedTask: l,
    views: c
  }, e[9] = a, e[10] = l, e[11] = c, e[12] = u) : u = e[12];
  const d = u,
    {
      views: h
    } = d;
  let p;
  e[13] !== d ? (p = {
    chat: void 0,
    sources: [d]
  }, e[13] = d, e[14] = p) : p = e[14];
  const f = Rlc(p),
    g = gX_();
  let _;
  if (e[15] !== g || e[16] !== f || e[17] !== h.statuses || e[18] !== h.tasks) {
    let b;
    e[20] !== h.tasks ? (b = k => ({
      status: k,
      tasks: TNs(h.tasks, k)
    }), e[20] = h.tasks, e[21] = b) : b = e[21];
    const y = h.statuses.map(b).filter(KYT);
    let S;
    e[22] !== g ? (S = k => {
      const {
        status: w,
        tasks: T
      } = k;
      return Oee(PBi.Group, {
        collapsed: g.isFolded(w),
        onToggleCollapsed: () => g.toggle(w),
        status: w,
        tasks: T
      }, w.id);
    }, e[22] = g, e[23] = S) : S = e[23], _ = Oee(PBi, {
      deferFoldedRows: !0,
      onSetAllCollapsed: k => g.setFolded({
        statuses: y.map(VYT),
        folded: k
      }),
      slots: f,
      tasks: h.tasks,
      children: y.map(S)
    }), e[15] = g, e[16] = f, e[17] = h.statuses, e[18] = h.tasks, e[19] = _;
  } else _ = e[19];
  return _;
}
function VYT(t) {
  return t.status;
}
function KYT(t) {
  return t.tasks.length > 0;
}
function YYT(t) {
  const e = sWs(26),
    {
      project: n
    } = t,
    i = Qe(Y7n),
    r = n.name,
    s = n.projectId;
  let o;
  e[0] !== n.projectId || e[1] !== i ? (o = () => i.openProject(n.projectId), e[0] = n.projectId, e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] !== n.appearance ? (a = Oee(Lne, {
    value: n.appearance
  }), e[3] = n.appearance, e[4] = a) : a = e[4];
  let l;
  e[5] !== n.name ? (l = Oee("span", {
    className: "glass-b3r6kr glass-lyipyv glass-uxw1ft",
    children: n.name
  }), e[5] = n.name, e[6] = l) : l = e[6];
  let c;
  e[7] !== o || e[8] !== a || e[9] !== l ? (c = X7n("button", {
    className: "glass-3nfvp2 glass-euugli glass-6s0dn4 glass-ehausa glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-jbqb8w glass-1wd3ewq glass-jb2p0i glass-fc7y3v glass-15bjb6t glass-1s688f glass-1ypdohk glass-krqix3 glass-1sur9pj glass-rys4gj",
    "data-component": "main-bot-tasks-project-open",
    onClick: o,
    type: "button",
    children: [a, l]
  }), e[7] = o, e[8] = a, e[9] = l, e[10] = c) : c = e[10];
  let u;
  e[11] !== n.openTaskCount || e[12] !== n.updatedAtMs ? (u = D("glass.mainBot.tasks.projectMeta", "{0} \xB7 notes updated {1}", qYT(n.openTaskCount), IY(n.updatedAtMs, !0)), e[11] = n.openTaskCount, e[12] = n.updatedAtMs, e[13] = u) : u = e[13];
  let d;
  e[14] !== u ? (d = Oee("span", {
    className: "glass-2lah0s glass-4b2ntj glass-ss6m8b glass-uxw1ft",
    children: u
  }), e[14] = u, e[15] = d) : d = e[15];
  let h;
  e[16] !== c || e[17] !== d ? (h = X7n("header", {
    className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-1oot3zn glass-1m31zm8",
    children: [c, d]
  }), e[16] = c, e[17] = d, e[18] = h) : h = e[18];
  let p;
  e[19] !== n ? (p = Oee(zYT, {
    project: n
  }), e[19] = n, e[20] = p) : p = e[20];
  let f;
  return e[21] !== n.name || e[22] !== n.projectId || e[23] !== p || e[24] !== h ? (f = X7n("section", {
    className: "glass-78zum5 glass-euugli glass-dt5ytf glass-ehausa",
    "aria-label": r,
    "data-component": "main-bot-tasks-project",
    "data-project-id": s,
    children: [h, p]
  }), e[21] = n.name, e[22] = n.projectId, e[23] = p, e[24] = h, e[25] = f) : f = e[25], f;
}
function XYT(t) {
  const e = sWs(10),
    {
      tasks: n,
      view: i
    } = t,
    r = WYT(n);
  if (r.kind === "no-mirrors" || r.mirroredCount === 0) {
    let a;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = D("glass.mainBot.tasks.noNotesBody", "Tasks come from the notes of Projects opened on this machine. Open a Project to bring its tasks here."), e[0] = a) : a = e[0];
    let l;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = Oee(yp, {
      body: a,
      icon: "list-checks",
      iconVariant: "tab",
      title: D("glass.mainBot.tasks.noNotesTitle", "No Project notes on this machine yet")
    }), e[1] = l) : l = e[1], l;
  }
  if (r.projects.length === 0) {
    let a;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = D("glass.mainBot.tasks.noTasksBody", "The Project notes on this machine have no tasks yet."), e[2] = a) : a = e[2];
    let l;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = Oee(yp, {
      body: a,
      icon: "list-checks",
      iconVariant: "tab",
      title: D("glass.mainBot.tasks.noTasksTitle", "No tasks yet")
    }), e[3] = l) : l = e[3], l;
  }
  if (i === "board") {
    let a;
    return e[4] !== r.projects ? (a = Oee(UYT, {
      projects: r.projects
    }), e[4] = r.projects, e[5] = a) : a = e[5], a;
  }
  let s;
  e[6] !== r.projects ? (s = r.projects.map(QYT), e[6] = r.projects, e[7] = s) : s = e[7];
  let o;
  return e[8] !== s ? (o = Oee("div", {
    className: "glass-78zum5 glass-euugli glass-dt5ytf glass-1m87ff3 glass-9f619 glass-f6zju3 glass-ab0n8b glass-1wd3ewq glass-11wthnw glass-1ja60sm",
    children: s
  }), e[8] = s, e[9] = o) : o = e[9], o;
}
function QYT(t) {
  return Oee(YYT, {
    project: t
  }, t.projectId);
}
function ZYT() {
  return [{
    value: "list",
    label: D("glass.mainBot.tasks.view.list", "List")
  }, {
    value: "board",
    label: D("glass.mainBot.tasks.view.board", "Board")
  }];
}