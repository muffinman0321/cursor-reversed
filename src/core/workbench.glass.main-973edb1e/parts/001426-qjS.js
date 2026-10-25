function qjS(t) {
  const e = GjS(21),
    {
      tool: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui--default-marker ui-78zum5 ui-9f619 ui-1wxaq2x ui-6s0dn4 ui-1oot3zn ui-f6zju3 ui-1yxiud8 ui-cnij5n ui-yab65l ui-so031l ui-1q0q8m5 ui-17fyfba ui-1m7fhj7"
  }, e[0] = i) : i = e[0];
  const r = n.iconName ?? "mcp";
  let s;
  e[1] !== r ? (s = RCn("span", {
    className: "ui-78zum5 ui-gd8bvy ui-1fgtraw ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1i4c3av ui-flfp0o ui-1mh7f6w",
    children: RCn($t, {
      name: r,
      size: "base",
      "aria-hidden": !0
    })
  }), e[1] = r, e[2] = s) : s = e[2];
  let o;
  e[3] !== n.name ? (o = RCn(Jt, {
    as: "span",
    size: "md",
    weight: "regular",
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1wd3ewq",
    children: n.name
  }), e[3] = n.name, e[4] = o) : o = e[4];
  let a;
  e[5] !== n ? (a = zjS(n), e[5] = n, e[6] = a) : a = e[6];
  let l;
  e[7] !== a ? (l = RCn(Jt, {
    as: "span",
    size: "md",
    weight: "regular",
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj",
    children: a
  }), e[7] = a, e[8] = l) : l = e[8];
  let c;
  e[9] !== o || e[10] !== l ? (c = gDp("span", {
    className: "ui-78zum5 ui-euugli ui-12lumcd ui-dt5ytf ui-195vfkc",
    children: [o, l]
  }), e[9] = o, e[10] = l, e[11] = c) : c = e[11];
  const u = n.enabled;
  let d;
  e[12] !== n ? (d = VjS(n), e[12] = n, e[13] = d) : d = e[13];
  let h;
  e[14] !== d || e[15] !== n.enabled ? (h = RCn("span", {
    className: "ui-78zum5 ui-2lah0s ui-6s0dn4",
    children: RCn(Tv, {
      checked: u,
      disabled: !0,
      size: "sm",
      "aria-label": d
    })
  }), e[14] = d, e[15] = n.enabled, e[16] = h) : h = e[16];
  let p;
  return e[17] !== h || e[18] !== s || e[19] !== c ? (p = gDp("li", {
    ...i,
    children: [s, c, h]
  }), e[17] = h, e[18] = s, e[19] = c, e[20] = p) : p = e[20], p;
}
function zjS(t) {
  const e = t.serverName ? `${t.serverName} MCP` : "MCP server";
  return t.description ? `${e} - ${t.description}` : e;
}
function VjS(t) {
  const e = t.enabled ? "enabled" : "disabled";
  return `${t.name} MCP, ${e}`;
}
var KjS = L({
  "CustomizeToolRow.js"() {
    "use strict";

    E(), xd(), Ob(), $kn();
  }
});
import { jsx as Rst, jsxs as FLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vDp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function YjS(t) {
  const e = vDp(13),
    {
      agents: n,
      tools: i
    } = t,
    r = n.length;
  let s;
  e[0] !== n ? (s = n.map(QjS), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== n.length || e[3] !== s ? (o = Rst(_Dp, {
    title: "Agents",
    count: r,
    emptyLabel: "No project agents have access yet.",
    children: s
  }), e[2] = n.length, e[3] = s, e[4] = o) : o = e[4];
  const a = i.length;
  let l;
  e[5] !== i ? (l = i.map(XjS), e[5] = i, e[6] = l) : l = e[6];
  let c;
  e[7] !== l || e[8] !== i.length ? (c = Rst(_Dp, {
    title: "Tools",
    count: a,
    emptyLabel: "No MCP tools are connected yet.",
    children: l
  }), e[7] = l, e[8] = i.length, e[9] = c) : c = e[9];
  let u;
  return e[10] !== o || e[11] !== c ? (u = FLa("div", {
    className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-dt5ytf ui-1m87ff3 ui-6ikm8r ui-1odjw0f ui-1rohswg",
    "data-project-surface": "customize",
    children: [o, c]
  }), e[10] = o, e[11] = c, e[12] = u) : u = e[12], u;
}
function XjS(t) {
  return Rst(qjS, {
    tool: t
  }, t.id);
}
function QjS(t) {
  return Rst(jjS, {
    agent: t
  }, t.id);
}
function _Dp(t) {
  const e = vDp(16),
    {
      title: n,
      count: i,
      emptyLabel: r,
      children: s
    } = t;
  let o;
  e[0] !== n ? (o = Rst(Jt, {
    as: "h3",
    size: "lg",
    weight: "medium",
    className: "ui-1wd3ewq",
    children: n
  }), e[0] = n, e[1] = o) : o = e[1];
  let a;
  e[2] !== i ? (a = Rst(Jt, {
    size: "md",
    weight: "regular",
    numeric: !0,
    className: "ui-4b2ntj",
    children: i
  }), e[2] = i, e[3] = a) : a = e[3];
  let l;
  e[4] !== o || e[5] !== a ? (l = FLa("header", {
    className: "ui-78zum5 ui-1pha0wt ui-pkkfsy",
    children: [o, a]
  }), e[4] = o, e[5] = a, e[6] = l) : l = e[6];
  let c;
  e[7] !== s || e[8] !== i || e[9] !== r ? (c = i === 0 ? Rst("li", {
    className: "ui-13ly8rp ui-1xpa7k ui-1xlntvz ui-1uhho1l ui-1e4uaio",
    children: Rst(Jt, {
      size: "md",
      children: r
    })
  }) : s, e[7] = s, e[8] = i, e[9] = r, e[10] = c) : c = e[10];
  let u;
  e[11] !== c ? (u = Rst("ul", {
    className: "ui-78zum5 ui-dt5ytf ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-3ct3a4",
    children: c
  }), e[11] = c, e[12] = u) : u = e[12];
  let d;
  return e[13] !== l || e[14] !== u ? (d = FLa("section", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa",
    children: [l, u]
  }), e[13] = l, e[14] = u, e[15] = d) : d = e[15], d;
}
var ZjS = L({
  "CustomizeTab.js"() {
    "use strict";

    E(), WjS(), KjS(), Ob();
  }
});
function JjS(t, e, n) {
  const i = akt(t);
  if (n === "all") return new Set(i);
  const r = n === "working" ? "ready" : "blocked";
  return new Set(i.filter(s => e.byTaskId[s]?.status === r));
}
var e$S = L({
  "projectTaskFilter.js"() {
    "use strict";

    E(), qOr();
  }
});
function t$S(t, e) {
  return t.some(i => i.assignedTaskIds !== void 0) ? t.filter(i => i.assignedTaskIds?.includes(e)) : t;
}
function bDp(t, e, n) {
  const i = t.agentIds.map(r => n.get(r)).filter(r => r !== void 0);
  return t$S(i, e.id);
}
var n$S = L({
  "agentsForCard.js"() {
    "use strict";

    E();
  }
});
import { jsx as oGt, jsxs as yDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as SDp } from "./react-runtime/react/esm-compiler-runtime-production.js";
function i$S(t) {
  const e = SDp(9),
    {
      agents: n,
      card: i,
      onLinkClick: r
    } = t;
  if (n.length === 0) return null;
  let s;
  if (e[0] !== n || e[1] !== i || e[2] !== r) {
    let a;
    e[4] !== i || e[5] !== r ? (a = l => oGt(r$S, {
      agent: l,
      card: i,
      onLinkClick: r
    }, l.id), e[4] = i, e[5] = r, e[6] = a) : a = e[6], s = n.map(a), e[0] = n, e[1] = i, e[2] = r, e[3] = s;
  } else s = e[3];
  let o;
  return e[7] !== s ? (o = oGt("ul", {
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-1jnr06f ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-3ct3a4",
    "aria-label": "Sub-agents",
    children: s
  }), e[7] = s, e[8] = o) : o = e[8], o;
}
function r$S(t) {
  const e = SDp(19),
    {
      agent: n,
      card: i,
      onLinkClick: r
    } = t;
  let s;
  e[0] !== n ? (s = uDp(n), e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n || e[3] !== i ? (a = s$S(n, i), e[2] = n, e[3] = i, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] !== n.status ? (c = oGt("span", {
    className: "ui-3nfvp2 ui-smyaan ui-1kpxq89 ui-2lah0s ui-6s0dn4 ui-l56j7k ui-r9ek0c ui-1lbmi28",
    children: oGt(aDp, {
      status: n.status,
      size: 12,
      iconSet: "checklist"
    })
  }), e[5] = n.status, e[6] = c) : c = e[6];
  const u = n.role ?? o.label;
  let d;
  e[7] !== o.tone || e[8] !== u ? (d = oGt(Jt, {
    as: "span",
    size: "sm",
    children: oGt(Vit, {
      tone: o.tone,
      marker: "agent-role-tone",
      children: u
    })
  }), e[7] = o.tone, e[8] = u, e[9] = d) : d = e[9];
  let h;
  e[10] !== l || e[11] !== r ? (h = l.length > 0 ? oGt(hT, {
    size: "sm",
    normalized: !0,
    onLinkClick: r,
    className: "ui-4b2ntj",
    children: l
  }) : null, e[10] = l, e[11] = r, e[12] = h) : h = e[12];
  let p;
  e[13] !== d || e[14] !== h ? (p = yDp("div", {
    className: "ui-euugli ui-12lumcd ui-4b2ntj",
    children: [d, h]
  }), e[13] = d, e[14] = h, e[15] = p) : p = e[15];
  let f;
  return e[16] !== c || e[17] !== p ? (f = yDp("li", {
    className: "ui-78zum5 ui-euugli ui-1cy8zhl ui-pkkfsy",
    children: [c, p]
  }), e[16] = c, e[17] = p, e[18] = f) : f = e[18], f;
}
function s$S(t, e) {
  return t.status === "attention" ? "Needs attention" : t.status === "done" ? "Handed off" : e.body ?? "Working";
}
var o$S = L({
  "OrchestrationAgentChecklist.js"() {
    "use strict";

    E(), cDp(), Kit(), pDp(), Ob(), zz();
  }
});
import { jsx as PCn, jsxs as BLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as a$S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function l$S(t) {
  const e = a$S(23),
    {
      card: n,
      agents: i,
      onLinkClick: r
    } = t,
    s = i.length > 0;
  let o;
  e[0] !== n ? (o = A2h(n), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-dt5ytf ui-195vfkc ui-oyc9vk ui-1jkygx ui-2lprc ui-1o7kk3e"
    },
    1: {
      className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-dt5ytf ui-195vfkc ui-oyc9vk ui-1jkygx ui-1o7kk3e ui-1xlntvz"
    }
  }, e[2] = l) : l = e[2];
  const c = l[!!s << 0];
  let u;
  e[3] !== n.title || e[4] !== r ? (u = PCn(Jt, {
    as: "div",
    size: "md",
    weight: "regular",
    className: "ui-euugli ui-1wd3ewq",
    children: PCn(hT, {
      size: "sm",
      normalized: !0,
      onLinkClick: r,
      children: n.title
    })
  }), e[3] = n.title, e[4] = r, e[5] = u) : u = e[5];
  let d;
  e[6] !== s || e[7] !== a || e[8] !== r ? (d = a !== null && !s ? BLa("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-11twubx ui-4b2ntj",
    children: [PCn($t, {
      name: "circle",
      size: 12,
      "aria-hidden": !0
    }), PCn(hT, {
      size: "sm",
      normalized: !0,
      onLinkClick: r,
      className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: a
    })]
  }) : null, e[6] = s, e[7] = a, e[8] = r, e[9] = d) : d = e[9];
  let h;
  e[10] !== c || e[11] !== u || e[12] !== d ? (h = BLa("div", {
    ...c,
    children: [u, d]
  }), e[10] = c, e[11] = u, e[12] = d, e[13] = h) : h = e[13];
  let p;
  e[14] !== i || e[15] !== n || e[16] !== s || e[17] !== r ? (p = s ? PCn("div", {
    className: "ui-493x5y ui-1jkygx ui-1xlntvz ui-1o7kk3e",
    children: PCn(i$S, {
      agents: i,
      card: n,
      onLinkClick: r
    })
  }) : null, e[14] = i, e[15] = n, e[16] = s, e[17] = r, e[18] = p) : p = e[18];
  let f;
  return e[19] !== n.id || e[20] !== h || e[21] !== p ? (f = BLa("article", {
    "data-project-card-id": n.id,
    className: "ui-1n2onr6 ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-cq4si4 ui-1gnnqk1 ui-mp3vqe ui-1okb17s ui-g3p6pi ui-6tor67 ui-h8yej3 ui-euugli ui-6ikm8r ui-10wlt62 ui-1wd3ewq",
    children: [h, p]
  }), e[19] = n.id, e[20] = h, e[21] = p, e[22] = f) : f = e[22], f;
}
var c$S = L({
  "OrchestrationCard.js"() {
    "use strict";

    E(), Hpi(), o$S(), Ob(), zz(), xd();
  }
});
function kDp(t) {
  return t.accent !== void 0 ? u$S(t.accent.tone) : wDp(t.id);
}
function u$S(t) {
  switch (t) {
    case "cyan":
      return "blue";
    case "magenta":
      return "purple";
    case "yellow":
    case "red":
    case "brand":
      return "orange";
    case "accent":
    case "blue":
    case "default":
    case "green":
    case "orange":
    case "purple":
      return t;
  }
}
function wDp(t) {
  switch (t) {
    case "building":
      return "blue";
    case "testing":
      return "purple";
    case "reviewing":
      return "orange";
    case "done":
      return "green";
    default:
      return "default";
  }
}
var CDp = L({
  "orchestrationAccents.js"() {
    "use strict";

    E();
  }
});
import { jsx as ULa, jsxs as d$S } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as h$S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function p$S(t) {
  const e = h$S(13),
    {
      phase: n,
      taskCount: i
    } = t;
  let r;
  e[0] !== n ? (r = kDp(n), e[0] = n, e[1] = r) : r = e[1];
  const s = r,
    o = n.iconName ?? "graph";
  let a;
  e[2] !== o ? (a = ULa($t, {
    name: o,
    size: 14,
    "aria-hidden": !0
  }), e[2] = o, e[3] = a) : a = e[3];
  let l;
  e[4] !== n.label ? (l = ULa(Jt, {
    as: "span",
    size: "sm",
    weight: "medium",
    className: "ui-euugli ui-12lumcd ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
    children: n.label
  }), e[4] = n.label, e[5] = l) : l = e[5];
  let c;
  e[6] !== i ? (c = ULa(Jt, {
    as: "span",
    size: "sm",
    weight: "medium",
    numeric: !0,
    className: "ui-2lah0s ui-4b2ntj",
    children: i
  }), e[6] = i, e[7] = c) : c = e[7];
  let u;
  return e[8] !== s || e[9] !== a || e[10] !== l || e[11] !== c ? (u = d$S(Vit, {
    as: "div",
    tone: s,
    variant: "surface",
    marker: "phase-tone",
    rootStyle: TDp.root,
    children: [a, l, c]
  }), e[8] = s, e[9] = a, e[10] = l, e[11] = c, e[12] = u) : u = e[12], u;
}
var TDp,
  m$S = L({
    "OrchestrationPhaseNode.js"() {
      "use strict";

      E(), Kit(), CDp(), xd(), Ob(), TDp = {
        root: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          k7Eaqz: "ui-euugli",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-qz0629",
          kaIpWk: "ui-1i4c3av",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        }
      };
    }
  });
function yqr(t) {
  return {
    x: t.x + t.w / 2,
    y: t.y + t.h
  };
}
function EDp(t) {
  return {
    x: t.x + t.w / 2,
    y: t.y
  };
}
function f$S(t) {
  return t === 0 ? 0 : t * UDp + (t - 1) * jDp;
}
function g$S(t) {
  const e = f$S(t.agentCount);
  return e === 0 ? ODp : FDp + BDp + e;
}
function IDp(t) {
  return Math.min(NDp, Math.max(1, t));
}
function xDp(t) {
  const e = IDp(t.tasks.length);
  return e * Uyi + (e - 1) * WLa;
}
function ADp(t, e) {
  const n = (t.y + e.y) / 2;
  return `M ${t.x} ${t.y} C ${t.x} ${n}, ${e.x} ${n}, ${e.x} ${e.y}`;
}
function v$S(t, e) {
  const n = [],
    i = [],
    r = [],
    s = Math.max(Sqr, Uyi, ...t.map(xDp), kqr) + RDp * 2;
  let o = jLa;
  const a = {
    x: (s - Sqr) / 2,
    y: o,
    w: Sqr,
    h: $La
  };
  o += $La + MDp;
  let l = yqr(a),
    c;
  for (const u of t) {
    const d = xDp(u),
      h = (s - d) / 2,
      p = o,
      f = {
        phaseId: u.id,
        x: h + (d - kqr) / 2,
        y: p,
        w: kqr,
        h: wqr
      };
    n.push(f), r.push({
      id: `spine-phase-${u.id}`,
      from: l,
      to: EDp(f),
      fromPhaseId: c,
      toPhaseId: u.id,
      faded: u.status === "waiting"
    });
    const g = yqr(f);
    if (c = u.id, u.tasks.length === 0) {
      l = g, o = p + wqr + Byi;
      continue;
    }
    const _ = p + wqr + DDp,
      b = {
        x: g.x,
        y: _ - HLa
      },
      y = u.tasks.length > 1;
    y && r.push({
      id: `${u.id}-stem`,
      from: g,
      to: b,
      fromPhaseId: u.id,
      toPhaseId: u.id,
      faded: u.status === "waiting"
    });
    const S = IDp(u.tasks.length),
      k = new Array(S).fill(_),
      w = new Array(S).fill(null);
    let T = _;
    u.tasks.forEach((A, P) => {
      const M = P % S,
        N = h + M * (Uyi + WLa),
        O = k[M],
        U = e[A.key] ?? g$S(A),
        j = {
          key: A.key,
          phaseId: u.id,
          x: N,
          y: O,
          w: Uyi,
          h: U
        };
      i.push(j), T = Math.max(T, j.y + j.h);
      const $ = w[M];
      r.push({
        id: `${u.id}-task-${P}`,
        from: $ ? yqr($) : y ? b : g,
        to: EDp(j),
        fromPhaseId: u.id,
        toPhaseId: u.id,
        faded: u.status === "waiting"
      }), w[M] = j, k[M] = O + U + LDp;
    });
    const I = {
      x: h + d / 2,
      y: T + HLa
    };
    w.forEach((A, P) => {
      A !== null && r.push({
        id: `${u.id}-merge-${P}`,
        from: yqr(A),
        to: I,
        fromPhaseId: u.id,
        toPhaseId: u.id,
        faded: u.status === "done" || u.status === "waiting"
      });
    }), l = I, o = I.y + Byi;
  }
  return {
    root: a,
    phases: n,
    cards: i,
    connectors: r,
    width: s,
    height: Math.max(o - Byi, a.h + jLa) + PDp
  };
}
var RDp,
  jLa,
  PDp,
  Sqr,
  $La,
  kqr,
  wqr,
  Byi,
  MDp,
  DDp,
  HLa,
  NDp,
  Uyi,
  WLa,
  LDp,
  ODp,
  FDp,
  BDp,
  UDp,
  jDp,
  _$S = L({
    "orchestrationLayout.js"() {
      "use strict";

      E(), RDp = 16, jLa = 12, PDp = 12, Sqr = 240, $La = 56, kqr = 180, wqr = 34, Byi = 32, MDp = 20, DDp = Byi, HLa = 18, NDp = 3, Uyi = 240, WLa = 16, LDp = 16, ODp = 92, FDp = 54, BDp = 10, UDp = 18, jDp = 4;
    }
  });
import { jsx as Eae, jsxs as MCn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $Dp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as GLa, useLayoutEffect as HDp, useState as b$S, useId as y$S } from "./react-runtime/react/esm-index-production.js";
function S$S(t) {
  const e = $Dp(9),
    {
      cardKey: n,
      box: i,
      onHeightChange: r,
      children: s
    } = t,
    o = GLa(null);
  let a, l;
  e[0] !== n || e[1] !== r ? (a = () => {
    const d = o.current;
    if (d === null) return;
    const h = () => {
        const f = d.offsetHeight;
        f > 0 && r(n, f);
      },
      p = new ResizeObserver(h);
    return p.observe(d), h(), () => p.disconnect();
  }, l = [n, r], e[0] = n, e[1] = r, e[2] = a, e[3] = l) : (a = e[2], l = e[3]), HDp(a, l);
  let c;
  e[4] !== i ? (c = yn(jyi.cardBox(i)), e[4] = i, e[5] = c) : c = e[5];
  let u;
  return e[6] !== s || e[7] !== c ? (u = Eae("div", {
    ref: o,
    ...c,
    children: s
  }), e[6] = s, e[7] = c, e[8] = u) : u = e[8], u;
}
function k$S(t) {
  const e = $Dp(89),
    {
      orchestration: n,
      agents: i,
      cardById: r,
      onLinkClick: s
    } = t;
  let o;
  e[0] !== i ? (o = new Map(i.map(A$S)), e[0] = i, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== n.phases ? (l = new Map(n.phases.map(x$S)), e[2] = n.phases, e[3] = l) : l = e[3];
  const c = l;
  let u;
  e[4] !== n.phases ? (u = new Map(n.phases.map(I$S)), e[4] = n.phases, e[5] = u) : u = e[5];
  const d = u;
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = {}, e[6] = h) : h = e[6];
  const [p, f] = b$S(h),
    g = GLa(null),
    _ = GLa(null);
  let b;
  e[7] !== n.phases ? (b = n.phases.map(E$S).join(","), e[7] = n.phases, e[8] = b) : b = e[8];
  const y = b;
  let S;
  if (e[9] !== a || e[10] !== r || e[11] !== n.phases) {
    let de;
    e[13] !== a || e[14] !== r ? (de = ue => ({
      id: ue.id,
      status: ue.status,
      tasks: ue.taskIds.map(pe => r[pe]).filter(T$S).map(pe => ({
        key: pe.id,
        agentCount: bDp(ue, pe, a).length
      }))
    }), e[13] = a, e[14] = r, e[15] = de) : de = e[15], S = n.phases.map(de), e[9] = a, e[10] = r, e[11] = n.phases, e[12] = S;
  } else S = e[12];
  const k = S;
  let w;
  e[16] !== p || e[17] !== k ? (w = v$S(k, p), e[16] = p, e[17] = k, e[18] = w) : w = e[18];
  const T = w;
  let I;
  e[19] !== k ? (I = k.reduce(C$S, 0), e[19] = k, e[20] = I) : I = e[20];
  const A = I,
    P = y$S();
  let M;
  if (e[21] !== P) {
    let de;
    e[23] === Symbol.for("react.memo_cache_sentinel") ? (de = /:/g, e[23] = de) : de = e[23], M = P.replace(de, ""), e[21] = P, e[22] = M;
  } else M = e[22];
  const N = M;
  let O;
  e[24] !== N ? (O = de => `project-orchestration-${N}-${de}`, e[24] = N, e[25] = O) : O = e[25];
  const U = O;
  let j;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (j = (de, ue) => {
    f(pe => {
      const me = pe[de] ?? -1;
      return Math.abs(me - ue) <= .5 ? pe : {
        ...pe,
        [de]: ue
      };
    });
  }, e[26] = j) : j = e[26];
  const $ = j;
  let H, W;
  if (e[27] !== T.width || e[28] !== y ? (H = () => {
    if (T.width <= 0) return;
    const de = g.current;
    de !== null && _.current !== y && (de.scrollLeft = Math.max(0, (de.scrollWidth - de.clientWidth) / 2), de.scrollTop = 0, _.current = y);
  }, W = [T.width, y], e[27] = T.width, e[28] = y, e[29] = H, e[30] = W) : (H = e[29], W = e[30]), HDp(H, W), n.phases.length === 0) {
    let de;
    return e[31] === Symbol.for("react.memo_cache_sentinel") ? (de = Eae(Jt, {
      as: "div",
      size: "md",
      weight: "regular",
      className: "ui-78zum5 ui-2lwn1j ui-12lumcd ui-6s0dn4 ui-l56j7k ui-4b2ntj",
      children: "No live orchestration yet."
    }), e[31] = de) : de = e[31], de;
  }
  let z;
  e[32] !== T.height || e[33] !== T.width ? (z = yn(jyi.world(T.width, T.height)), e[32] = T.height, e[33] = T.width, e[34] = z) : z = e[34];
  const K = T.width,
    G = T.height;
  let Y;
  if (e[35] !== U || e[36] !== T.connectors || e[37] !== d) {
    let de;
    e[39] !== U || e[40] !== d ? (de = ue => {
      const pe = ue.fromPhaseId ?? ue.toPhaseId,
        me = ue.toPhaseId ?? ue.fromPhaseId,
        fe = qLa(pe, d),
        be = qLa(me, d),
        ge = WDp(ue.faded);
      return MCn("linearGradient", {
        id: U(ue.id),
        gradientUnits: "userSpaceOnUse",
        x1: ue.from.x,
        y1: ue.from.y,
        x2: ue.to.x,
        y2: ue.to.y,
        children: [Eae(O2h, {
          tone: fe,
          offset: "0%",
          stopOpacity: ge
        }), Eae(O2h, {
          tone: be,
          offset: "100%",
          stopOpacity: ge
        })]
      }, `gradient-${ue.id}`);
    }, e[39] = U, e[40] = d, e[41] = de) : de = e[41], Y = T.connectors.filter(w$S).map(de), e[35] = U, e[36] = T.connectors, e[37] = d, e[38] = Y;
  } else Y = e[38];
  let Q;
  e[42] !== Y ? (Q = Eae("defs", {
    children: Y
  }), e[42] = Y, e[43] = Q) : Q = e[43];
  let X;
  if (e[44] !== U || e[45] !== T.connectors || e[46] !== d) {
    let de;
    e[48] !== U || e[49] !== d ? (de = ue => {
      const pe = ue.fromPhaseId !== ue.toPhaseId,
        me = qLa(ue.toPhaseId ?? ue.fromPhaseId, d);
      return pe ? Eae("path", {
        d: ADp(ue.from, ue.to),
        fill: "none",
        stroke: `url(#${U(ue.id)})`,
        strokeWidth: 1.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, ue.id) : Eae(N21, {
        tone: me,
        d: ADp(ue.from, ue.to),
        fill: "none",
        strokeOpacity: WDp(ue.faded),
        strokeWidth: 1.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }, ue.id);
    }, e[48] = U, e[49] = d, e[50] = de) : de = e[50], X = T.connectors.map(de), e[44] = U, e[45] = T.connectors, e[46] = d, e[47] = X;
  } else X = e[47];
  let ee;
  e[51] !== T.height || e[52] !== T.width || e[53] !== Q || e[54] !== X ? (ee = MCn("svg", {
    width: K,
    height: G,
    "aria-hidden": !0,
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-1ja2u2z ui-1plvlek ui-ryxfnj ui-47corl",
    children: [Q, X]
  }), e[51] = T.height, e[52] = T.width, e[53] = Q, e[54] = X, e[55] = ee) : ee = e[55];
  let te;
  e[56] !== T.root ? (te = yn(jyi.box(T.root)), e[56] = T.root, e[57] = te) : te = e[57];
  let ie;
  e[58] === Symbol.for("react.memo_cache_sentinel") ? (ie = Eae("span", {
    className: "ui-3nfvp2 ui-gd8bvy ui-1fgtraw ui-2lah0s ui-6s0dn4 ui-l56j7k ui-1i4c3av ui-flfp0o ui-4b2ntj",
    children: Eae($t, {
      name: "graph",
      size: 15,
      "aria-hidden": !0
    })
  }), e[58] = ie) : ie = e[58];
  let re;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (re = Eae(Jt, {
    as: "span",
    size: "md",
    weight: "medium",
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1wd3ewq",
    children: "Project"
  }), e[59] = re) : re = e[59];
  let se;
  e[60] !== A ? (se = MCn("div", {
    className: "ui-1n2onr6 ui-euugli ui-178xt8z ui-s1s249 ui-so031l ui-e0pwq ui-13fuv20 ui-32b0ac ui-1q0q8m5 ui-19ypqd9 ui-1aeic0j ui-141kqco ui-17fyfba ui-1arpupx ui-1m7fhj7 ui-cq4si4 ui-1gnnqk1 ui-mp3vqe ui-1okb17s ui-g3p6pi ui-6tor67 ui-78zum5 ui-5yr21d ui-6s0dn4 ui-1dbef6d ui-exx8yu ui-1jkygx ui-18d9i69 ui-1o7kk3e",
    children: [ie, MCn("span", {
      className: "ui-78zum5 ui-euugli ui-dt5ytf",
      children: [re, MCn(Jt, {
        as: "span",
        size: "sm",
        className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-4b2ntj",
        children: [A, " live tasks"]
      })]
    })]
  }), e[60] = A, e[61] = se) : se = e[61];
  let oe;
  e[62] !== te || e[63] !== se ? (oe = Eae("div", {
    ...te,
    children: se
  }), e[62] = te, e[63] = se, e[64] = oe) : oe = e[64];
  let le;
  if (e[65] !== r || e[66] !== T.phases || e[67] !== c) {
    let de;
    e[69] !== r || e[70] !== c ? (de = ue => {
      const pe = c.get(ue.phaseId);
      return pe === void 0 ? null : Eae("div", {
        ...yn(jyi.box(ue)),
        children: Eae(p$S, {
          phase: pe,
          taskCount: pe.taskIds.filter(me => r[me] !== void 0).length
        })
      }, pe.id);
    }, e[69] = r, e[70] = c, e[71] = de) : de = e[71], le = T.phases.map(de), e[65] = r, e[66] = T.phases, e[67] = c, e[68] = le;
  } else le = e[68];
  let ce;
  if (e[72] !== a || e[73] !== r || e[74] !== T.cards || e[75] !== s || e[76] !== c) {
    let de;
    e[78] !== a || e[79] !== r || e[80] !== s || e[81] !== c ? (de = ue => {
      const pe = c.get(ue.phaseId),
        me = r[ue.key];
      return pe === void 0 || me === void 0 ? null : Eae(S$S, {
        cardKey: ue.key,
        box: ue,
        onHeightChange: $,
        children: Eae(l$S, {
          card: me,
          agents: bDp(pe, me, a),
          onLinkClick: s
        })
      }, ue.key);
    }, e[78] = a, e[79] = r, e[80] = s, e[81] = c, e[82] = de) : de = e[82], ce = T.cards.map(de), e[72] = a, e[73] = r, e[74] = T.cards, e[75] = s, e[76] = c, e[77] = ce;
  } else ce = e[77];
  let ae;
  return e[83] !== z || e[84] !== ee || e[85] !== oe || e[86] !== le || e[87] !== ce ? (ae = Eae("div", {
    ref: g,
    className: "ui-1n2onr6 ui-2lwn1j ui-12lumcd ui-la2739 ui-10ieywy ui-1lg90n0 ui-1xlntvz ui-1h3bj18 ui-w2csxc ui-1odjw0f ui-1rohswg ui-kesoii ui-nvw0yq ui-12kv1ji ui-1qpnbvb ui-lagqs ui-yo8xb9 ui-1b4rdss",
    "data-project-surface": "orchestration",
    children: MCn("div", {
      ...z,
      children: [ee, oe, le, ce]
    })
  }), e[83] = z, e[84] = ee, e[85] = oe, e[86] = le, e[87] = ce, e[88] = ae) : ae = e[88], ae;
}
function w$S(t) {
  return t.fromPhaseId !== t.toPhaseId;
}
function C$S(t, e) {
  return t + e.tasks.length;
}
function T$S(t) {
  return t !== void 0;
}
function E$S(t) {
  return t.id;
}
function I$S(t) {
  return [t.id, kDp(t)];
}
function x$S(t) {
  return [t.id, t];
}
function A$S(t) {
  return [t.id, t];
}
function WDp(t) {
  return t === !0 ? .18 : .35;
}
function qLa(t, e) {
  return (t === void 0 ? void 0 : e.get(t)) ?? wDp(t);
}
var GDp,
  qDp,
  zDp,
  jyi,
  R$S = L({
    "OrchestrationView.js"() {
      "use strict";

      E(), Za(), Kit(), n$S(), c$S(), m$S(), CDp(), _$S(), Ob(), xd(), GDp = {
        kVAEAm: "ui-1n2onr6",
        km5ZXQ: "ui-ack27t",
        koQZXg: "ui-8x9d4c",
        $$css: !0
      }, qDp = {
        kVAEAm: "ui-10l6tqk",
        kB7OPa: "ui-9f619",
        kXHlph: "ui-1plvlek",
        kORKVm: "ui-ryxfnj",
        kY2c9j: "ui-1vjfegm",
        $$css: !0
      }, zDp = {
        kVAEAm: "ui-10l6tqk",
        kB7OPa: "ui-9f619",
        kXHlph: "ui-1plvlek",
        kORKVm: "ui-ryxfnj",
        kY2c9j: "ui-1vjfegm",
        $$css: !0
      }, jyi = {
        world: (t, e) => [GDp, {
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          kZKoxP: e != null ? "ui-16ye13r" : e,
          kAzted: e != null ? "ui-82snj4" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e),
          "--x-minHeight": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }],
        box: t => [qDp, {
          kbCHJM: t.x != null ? "ui-gq9j65" : t.x,
          k87sOh: t.y != null ? "ui-jbys53" : t.y,
          kzqmXN: t.w != null ? "ui-5lhr3w" : t.w,
          kZKoxP: t.h != null ? "ui-16ye13r" : t.h,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.x),
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.y),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.w),
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.h)
        }],
        cardBox: t => [zDp, {
          kbCHJM: t.x != null ? "ui-gq9j65" : t.x,
          k87sOh: t.y != null ? "ui-jbys53" : t.y,
          kzqmXN: t.w != null ? "ui-5lhr3w" : t.w,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.x),
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.y),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.w)
        }]
      };
    }
  });
import { jsx as P4, jsxs as DCn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Cqr } from "./react-runtime/react/esm-index-production.js";
function P$S(t) {
  const e = zLa(8),
    {
      board: n,
      contextItems: i,
      agents: r,
      tools: s,
      orchestration: o,
      onBoardAction: a,
      onLinkClick: l
    } = t;
  let c;
  return e[0] !== r || e[1] !== n || e[2] !== i || e[3] !== a || e[4] !== l || e[5] !== o || e[6] !== s ? (c = P4(M$S, {
    board: n,
    contextItems: i,
    agents: r,
    tools: s,
    orchestration: o,
    onBoardAction: a,
    onLinkClick: l
  }, n.config.id), e[0] = r, e[1] = n, e[2] = i, e[3] = a, e[4] = l, e[5] = o, e[6] = s, e[7] = c) : c = e[7], c;
}
function M$S(t) {
  const e = zLa(58),
    {
      board: n,
      contextItems: i,
      agents: r,
      tools: s,
      orchestration: o,
      onBoardAction: a,
      onLinkClick: l
    } = t,
    [c, u] = Cqr("tasks"),
    [d, h] = Cqr(n.config.defaultViewMode),
    [p, f] = Cqr("all"),
    [g, _] = Cqr();
  let b;
  e[0] !== n ? (b = gha(n), e[0] = n, e[1] = b) : b = e[1];
  const y = b;
  let S;
  e[2] !== p || e[3] !== n || e[4] !== y ? (S = JjS(n, y, p), e[2] = p, e[3] = n, e[4] = y, e[5] = S) : S = e[5];
  const k = S;
  let w;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    f("all"), _({
      key: globalThis.crypto.randomUUID(),
      draft: ""
    });
  }, e[6] = w) : w = e[6];
  const T = w;
  let I;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (I = () => {
    _(void 0);
  }, e[7] = I) : I = e[7];
  const A = I;
  let P;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (P = ce => {
    _(ae => ae === void 0 ? ae : {
      ...ae,
      draft: ce
    });
  }, e[8] = P) : P = e[8];
  const M = P;
  let N;
  e[9] !== g ? (N = {
    activeEditor: g,
    onOpen: T,
    onClose: A,
    onDraftChange: M
  }, e[9] = g, e[10] = N) : N = e[10];
  const O = N;
  let U;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (U = () => {
    u("tasks"), h("kanban"), T();
  }, e[11] = U) : U = e[11];
  const j = U;
  let $;
  e[12] !== r || e[13] !== n || e[14] !== y || e[15] !== O || e[16] !== a || e[17] !== l || e[18] !== o || e[19] !== d || e[20] !== k ? ($ = () => d === "list" ? P4(j7r, {
    board: n,
    dependencyGraph: y,
    layout: "list",
    onLinkClick: l,
    visibleTaskIds: k
  }) : d === "grid" ? P4(j7r, {
    board: n,
    dependencyGraph: y,
    layout: "grid",
    onLinkClick: l,
    visibleTaskIds: k
  }) : d === "graph" ? P4(k$S, {
    orchestration: o,
    agents: r,
    cardById: n.cards,
    onLinkClick: l
  }) : P4(Twa, {
    board: n,
    onAction: a,
    newTaskEditor: a === void 0 ? void 0 : O,
    dependencyGraph: y,
    onLinkClick: l,
    visibleTaskIds: k
  }), e[12] = r, e[13] = n, e[14] = y, e[15] = O, e[16] = a, e[17] = l, e[18] = o, e[19] = d, e[20] = k, e[21] = $) : $ = e[21];
  const H = $;
  let W;
  e[22] !== r || e[23] !== i || e[24] !== l || e[25] !== H || e[26] !== s ? (W = ce => ce === "context" ? P4(PjS, {
    items: i,
    onLinkClick: l
  }) : ce === "customize" ? P4(YjS, {
    agents: r,
    tools: s
  }) : H(), e[22] = r, e[23] = i, e[24] = l, e[25] = H, e[26] = s, e[27] = W) : W = e[27];
  const z = W;
  let K;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (K = P4("span", {
    className: "ui-19aaqeu",
    children: P4($t, {
      name: "board-kanban",
      size: "base",
      "aria-hidden": !0
    })
  }), e[28] = K) : K = e[28];
  let G;
  e[29] !== n.config.title ? (G = DCn("div", {
    className: "ui-78zum5 ui-euugli ui-2lah0s ui-6s0dn4 ui-ehausa",
    children: [K, P4(Jt, {
      as: "h2",
      size: "lg",
      weight: "medium",
      color: "primary",
      className: "ui-dj266r ui-14z9mp ui-at24cr ui-1lziwak ui-uxw1ft",
      children: n.config.title
    })]
  }), e[29] = n.config.title, e[30] = G) : G = e[30];
  let Y;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (Y = P4("div", {
    className: "ui-78zum5 ui-euugli ui-6s0dn4 ui-w2csxc ui-10wlt62 ui-1rohswg",
    children: P4(lC.List, {
      activateOnFocus: !0,
      "aria-label": "Project sections",
      children: VLa.map(D$S)
    })
  }), e[31] = Y) : Y = e[31];
  let Q;
  e[32] !== G ? (Q = DCn("div", {
    className: "ui-78zum5 ui-euugli ui-12lumcd ui-6s0dn4 ui-1oot3zn ui-w2csxc ui-10wlt62 ui-1rohswg",
    children: [G, Y]
  }), e[32] = G, e[33] = Q) : Q = e[33];
  let X;
  e[34] !== c || e[35] !== d ? (X = c === "tasks" ? P4(iha, {
    mode: d,
    onModeChange: h
  }) : null, e[34] = c, e[35] = d, e[36] = X) : X = e[36];
  let ee;
  e[37] !== p || e[38] !== c || e[39] !== d ? (ee = c === "tasks" && d !== "graph" ? P4(N$S, {
    activeFilter: p,
    onSelect: f
  }) : null, e[37] = p, e[38] = c, e[39] = d, e[40] = ee) : ee = e[40];
  let te;
  e[41] !== a ? (te = a === void 0 ? null : P4(Fn, {
    variant: "outline",
    size: "md",
    onClick: j,
    leadingIcon: "plus",
    children: "New"
  }), e[41] = a, e[42] = te) : te = e[42];
  let ie;
  e[43] !== X || e[44] !== ee || e[45] !== te ? (ie = DCn("div", {
    className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-ehausa",
    children: [X, ee, te]
  }), e[43] = X, e[44] = ee, e[45] = te, e[46] = ie) : ie = e[46];
  let re;
  e[47] !== Q || e[48] !== ie ? (re = DCn("header", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-1oot3zn ui-14q74kp ui-1xlntvz ui-so031l ui-1q0q8m5 ui-17fyfba",
    children: [Q, ie]
  }), e[47] = Q, e[48] = ie, e[49] = re) : re = e[49];
  let se;
  e[50] !== z ? (se = VLa.map(ce => P4(lC.Panel, {
    value: ce.id,
    fill: !0,
    keepMounted: !0,
    children: z(ce.id)
  }, ce.id)), e[50] = z, e[51] = se) : se = e[51];
  let oe;
  e[52] !== se ? (oe = P4("div", {
    className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-dt5ytf",
    children: se
  }), e[52] = se, e[53] = oe) : oe = e[53];
  let le;
  return e[54] !== c || e[55] !== re || e[56] !== oe ? (le = P4("section", {
    "data-project-root": !0,
    className: "ui-78zum5 ui-5yr21d ui-2lwn1j ui-euugli ui-dt5ytf ui-6ikm8r ui-10wlt62 ui-jbqb8w ui-1wd3ewq ui-1acoasx",
    children: DCn(lC.Root, {
      value: c,
      onValueChange: u,
      size: "md",
      children: [re, oe]
    })
  }), e[54] = c, e[55] = re, e[56] = oe, e[57] = le) : le = e[57], le;
}
function D$S(t) {
  return P4(lC.Item, {
    value: t.id,
    children: t.label
  }, t.id);
}