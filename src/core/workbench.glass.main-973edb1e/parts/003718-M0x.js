function M0x(t) {
  const e = E0x(25),
    {
      pinnedAgentHeaders: n,
      orderedUnpinnedGroupedContent: i,
      tilesetsController: r,
      hoveredSidebarAgentId: s
    } = t;
  r?.tiledAgentIds, r?.tilesetPeersOfAgent;
  let o;
  e: {
    const T = r?.tiledAgentIds,
      I = r?.tilesetPeersOfAgent;
    if (!T || T.size === 0 || !I) {
      o = JYb;
      break e;
    }
    let A;
    if (e[0] !== T || e[1] !== I) {
      A = new Map();
      for (const P of T) {
        const M = Math.max(0, I(P).size - 1);
        M > 0 && A.set(P, M);
      }
      e[0] = T, e[1] = I, e[2] = A;
    } else A = e[2];
    o = A.size === 0 ? JYb : A;
  }
  const a = o;
  let l;
  e[3] !== a ? (l = T => a.get(T), e[3] = a, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== s || e[6] !== r?.tilesetPeersOfAgent ? (u = () => {
    const T = r?.tilesetPeersOfAgent;
    if (!s || !T) return eXb;
    const I = new Set();
    for (const A of T(s)) A !== s && I.add(A);
    return I.size === 0 ? eXb : I;
  }, e[5] = s, e[6] = r?.tilesetPeersOfAgent, e[7] = u) : u = e[7], r?.tilesetPeersOfAgent;
  let d;
  e[8] !== u ? (d = u(), e[8] = u, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== h ? (p = T => h.has(T), e[10] = h, e[11] = p) : p = e[11];
  const f = p;
  let g;
  e[12] !== n ? (g = new Set(n.map(N0x)), e[12] = n, e[13] = g) : g = e[13];
  const _ = Pau(g);
  let b;
  e[14] !== n ? (b = n.map(D0x), e[14] = n, e[15] = b) : b = e[15];
  const y = b;
  let S;
  e[16] !== i ? (S = {
    sections: i
  }, e[16] = i, e[17] = S) : S = e[17];
  const k = P0x(S);
  let w;
  return e[18] !== k || e[19] !== _ || e[20] !== c || e[21] !== f || e[22] !== n || e[23] !== y ? (w = {
    getTilesetOtherAgentsCount: c,
    isTilesetLinkedHoverAgent: f,
    displayPinnedAgentHeaders: n,
    displayPinnedAgentIdSet: _,
    renderedPinnedAgentIds: y,
    displayOrderedUnpinnedGroupedContent: k
  }, e[18] = k, e[19] = _, e[20] = c, e[21] = f, e[22] = n, e[23] = y, e[24] = w) : w = e[24], w;
}
function D0x(t) {
  return t.id;
}
function N0x(t) {
  return t.id;
}
E(), QDe();
import { c as L0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as O0x } from "./react-runtime/react/esm-index-production.js";
E(), vBl();
function F0x({
  header: t,
  selectedAgentId: e,
  agentPrPeeker: n
}) {
  if (gBl(t, n) === "unread_only") return {
    agentId: t.id,
    openedFromAgentId: e,
    selectionLanded: t.id === e
  };
}
function B0x({
  previous: t,
  selectedAgentId: e,
  heldAgentStatusBucket: n
}) {
  if (!(t === void 0 || n !== "done" && n !== "needs_attention")) {
    if (e === t.agentId) return t.selectionLanded ? t : {
      ...t,
      selectionLanded: !0
    };
    if (!t.selectionLanded) return e === t.openedFromAgentId ? t : void 0;
  }
}
function U0x(t) {
  const e = L0x(16),
    {
      headers: n,
      selectedAgentId: i,
      agentPrPeeker: r,
      fieldsTick: s
    } = t,
    [o, a] = O0x(void 0);
  let l;
  e: {
    if (o === void 0) {
      l = void 0;
      break e;
    }
    let _;
    if (e[0] !== r || e[1] !== s || e[2] !== n || e[3] !== o) {
      let b;
      e[5] !== o ? (b = S => S.id === o.agentId, e[5] = o, e[6] = b) : b = e[6];
      const y = n.find(b);
      _ = y === void 0 ? void 0 : MYe(RGb(y, r), s), e[0] = r, e[1] = s, e[2] = n, e[3] = o, e[4] = _;
    } else _ = e[4];
    l = _;
  }
  const c = l;
  let u;
  if (e[7] !== c || e[8] !== o || e[9] !== i) {
    const _ = o !== void 0 && "opening" in o ? {
      agentId: o.agentId,
      openedFromAgentId: i,
      selectionLanded: o.agentId === i
    } : o;
    u = B0x({
      previous: _,
      selectedAgentId: i,
      heldAgentStatusBucket: c
    }), e[7] = c, e[8] = o, e[9] = i, e[10] = u;
  } else u = e[10];
  const d = u;
  d !== o && a(d);
  let h;
  e[11] !== r ? (h = _ => {
    const b = F0x({
      header: _,
      selectedAgentId: void 0,
      agentPrPeeker: r
    });
    b !== void 0 && a({
      agentId: b.agentId,
      opening: !0
    });
  }, e[11] = r, e[12] = h) : h = e[12];
  const p = h,
    f = d?.agentId;
  let g;
  return e[13] !== p || e[14] !== f ? (g = {
    heldNeedsAttentionAgentId: f,
    holdUnreadPlacementOnOpen: p
  }, e[13] = p, e[14] = f, e[15] = g) : g = e[15], g;
}
E();
var j0x = {
    layout: "group"
  },
  $0x = {
    layout: "group"
  },
  tXb = {
    workspace: {
      layout: "section",
      collectionLabel: "Workspaces"
    },
    repository: {
      layout: "section",
      collectionLabel: "Repositories"
    },
    environmentInstance: {
      layout: "section",
      collectionLabel: "Workspaces"
    },
    time: {
      layout: "group",
      collectionLabel: "Chats"
    },
    status: {
      layout: "group",
      collectionLabel: "Chats"
    },
    environment: {
      layout: "group",
      collectionLabel: "Chats"
    },
    source: {
      layout: "group",
      collectionLabel: "Chats"
    }
  },
  H0x = {
    ...tXb,
    workspace: {
      layout: "group",
      collectionLabel: "Workspaces",
      trailingSectionIcon: !0
    },
    repository: {
      layout: "group",
      collectionLabel: "Repositories",
      trailingSectionIcon: !0
    },
    environmentInstance: {
      layout: "group",
      collectionLabel: "Workspaces",
      trailingSectionIcon: !0
    }
  };
function W0x(t, e) {
  return (e ? H0x : tXb)[t];
}
CEe(), zO(), E();
var G0x = "[data-sidebar-menu-button]:hover";
function nXb(t, e) {
  const i = t.ownerDocument.defaultView?.MouseEvent ?? globalThis.MouseEvent,
    r = new i(e, {
      bubbles: e === "pointerover" || e === "mouseover",
      cancelable: !0
    });
  Object.defineProperty(r, "pointerType", {
    value: "mouse"
  }), t.dispatchEvent(r);
}
function q0x(t) {
  const e = t.querySelector(G0x);
  return e instanceof HTMLElement ? (nXb(e, "pointerover"), nXb(e, "pointerenter"), !0) : !1;
}
E();
function z0x(t, e) {
  if (e !== void 0) return e(t) !== void 0 ? t : void 0;
}
import { jsx as h3, Fragment as iXb, jsxs as dLt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var V0x = "glass.newAgent",
  K0x = "glass.newAgentFromKeyboard",
  Y0x = wG,
  X0x = [],
  Q0x = {
    open: kjt,
    close: 0
  },
  Z0x = new Vac();
function J0x(t) {
  const e = Pto(7),
    {
      label: n
    } = t,
    i = NqI();
  let r;
  e[0] !== i ? (r = Ma(_9.actionShortcut, i && _9.actionShortcutRevealed), e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] !== n ? (s = h3(deo, {
    label: n
  }), e[2] = n, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = h3("span", {
    ...r,
    "data-sidebar-action-shortcut": "",
    children: s
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function ewx(t) {
  const e = Pto(4),
    {
      dismissedAtMs: n,
      children: i
    } = t,
    r = cN();
  let s;
  return e[0] !== i || e[1] !== n || e[2] !== r ? (s = i(MrT(n, r)), e[0] = i, e[1] = n, e[2] = r, e[3] = s) : s = e[3], s;
}
var twx = {
    height: 0,
    minHeight: 0,
    overflow: "hidden"
  },
  rXb = {
    WebkitAppRegion: "no-drag"
  },
  nwx = {
    paddingInlineStart: 0
  },
  iwx = {
    display: "none"
  };