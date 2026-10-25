function Tac({
  status: t,
  source: e,
  progressColorId: n,
  hasUnreadMessages: i,
  isArchived: r,
  isMigrating: s,
  syncAnimationInstanceKey: o
}) {
  const a = RIi({
    status: t,
    source: e,
    isArchived: r,
    isMigrating: s
  });
  switch (a) {
    case "progress":
      return M2t("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-1q5geii",
        "aria-label": "In progress",
        role: "img",
        children: M2t(swe, {
          shape: "sine_3x3",
          size: "xs",
          style: n === void 0 ? void 0 : {
            color: mos(n)
          },
          syncAnimationInstanceKey: o
        })
      });
    case "archived":
      return M2t("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-1q5geii",
        "aria-label": "Archived",
        role: "img",
        children: M2t($t, {
          name: "archive",
          size: "sm"
        })
      });
    case "draft":
      return M2t($7v, {
        label: "Draft",
        variant: "draft"
      });
    case "dot":
      {
        const l = _hf({
          status: t,
          hasUnreadMessages: i
        });
        return l === void 0 ? null : M2t($7v, {
          label: WYw(l),
          variant: l
        });
      }
    default:
      return a;
  }
}
function WYw(t) {
  switch (t) {
    case "needs-attention":
      return "Needs attention";
    case "error":
      return "Error";
    case "done-unseen":
      return "Completed, unread";
    case "done-seen":
      return "Completed";
    default:
      return t;
  }
}
function $7v({
  label: t,
  variant: e
}) {
  return M2t("span", {
    ...{
      0: {
        className: "glass-3nfvp2 glass-ek66a6 glass-1q5geii"
      },
      1: {
        className: "glass-3nfvp2 glass-ek66a6 glass-1q5geii glass-61iblb"
      }
    }[(e === "done-unseen") << 0],
    "aria-label": t,
    "data-sidebar-status-subdued": e === "done-unseen" || void 0,
    role: "img",
    children: M2t($rt, {
      variant: e
    })
  });
}
var Eac = L({
  "agent-status-display-icon.react.js"() {
    "use strict";

    E(), lp(), Rt();
  }
});
import { c as Iac } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as kBi, Fragment as GYw, jsxs as qYw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wBi(t) {
  const e = Iac(8),
    {
      id: n,
      source: i,
      status: r,
      hasUnreadMessages: s,
      isArchived: o,
      progressColorId: a,
      isMigrating: l
    } = t;
  let c;
  return e[0] !== s || e[1] !== n || e[2] !== o || e[3] !== l || e[4] !== a || e[5] !== i || e[6] !== r ? (c = kBi(Tac, {
    hasUnreadMessages: s,
    isArchived: o,
    isMigrating: l,
    progressColorId: a,
    source: i,
    status: r,
    syncAnimationInstanceKey: n
  }), e[0] = s, e[1] = n, e[2] = o, e[3] = l, e[4] = a, e[5] = i, e[6] = r, e[7] = c) : c = e[7], c;
}
function zYw(t) {
  const e = Iac(8),
    {
      header: n,
      hasUnreadMessages: i,
      isArchived: r,
      status: s,
      isMigrating: o,
      progressColorId: a
    } = t;
  let l;
  return e[0] !== i || e[1] !== n.id || e[2] !== n.source || e[3] !== r || e[4] !== o || e[5] !== a || e[6] !== s ? (l = kBi(wBi, {
    hasUnreadMessages: i,
    id: n.id,
    isArchived: r,
    isMigrating: o,
    progressColorId: a,
    source: n.source,
    status: s
  }), e[0] = i, e[1] = n.id, e[2] = n.source, e[3] = r, e[4] = o, e[5] = a, e[6] = s, e[7] = l) : l = e[7], l;
}
function H7v(t) {
  const e = Iac(24),
    {
      header: n,
      isRemote: i,
      fallbackName: r,
      environmentIconOverride: s,
      showInlineEnvironment: o,
      environmentDisplay: a,
      isActive: l,
      tilesetOtherAgentsCount: c
    } = t,
    u = o === void 0 ? !0 : o,
    d = l === void 0 ? !1 : l,
    h = Qe(tg);
  let p;
  e[0] !== r || e[1] !== n.name.value ? (p = r === void 0 ? n.name.value || "New Agent" : n.name.value.trim() || r, e[0] = r, e[1] = n.name.value, e[2] = p) : p = e[2];
  const f = p,
    g = rHt(f);
  let _;
  e[3] !== a || e[4] !== n || e[5] !== i || e[6] !== h ? (_ = a ?? gKe({
    header: n,
    isRemote: i,
    workspaceMetadataService: h
  }), e[3] = a, e[4] = n, e[5] = i, e[6] = h, e[7] = _) : _ = e[7];
  const {
    icon: b,
    inlineLabel: y
  } = _;
  let S;
  e[8] !== c ? (S = typeof c == "number" && c > 0 ? kBi("span", {
    className: "glass-2lah0s glass-1s85apg glass-1db76dg glass-7cu23a glass-1e4uaio",
    "data-sidebar-tileset-peer-count": "",
    children: `+${c}`
  }) : null, e[8] = c, e[9] = S) : S = e[9];
  const k = S;
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = Ma(iHt()), e[10] = w) : w = e[10];
  let T;
  e[11] !== f || e[12] !== g ? (T = kBi("span", {
    ref: g,
    ...w,
    children: f
  }), e[11] = f, e[12] = g, e[13] = T) : T = e[13];
  let I;
  e[14] !== b || e[15] !== s || e[16] !== y || e[17] !== d || e[18] !== u ? (I = u ? kBi(TB.EnvironmentIndicator, {
    envIcon: s ?? b,
    envLabel: y,
    isActive: d,
    variant: "inline"
  }) : null, e[14] = b, e[15] = s, e[16] = y, e[17] = d, e[18] = u, e[19] = I) : I = e[19];
  let A;
  return e[20] !== k || e[21] !== T || e[22] !== I ? (A = qYw(GYw, {
    children: [T, k, I]
  }), e[20] = k, e[21] = T, e[22] = I, e[23] = A) : A = e[23], A;
}
var W7v,
  xac,
  Pen = L({
    "agent-row-primitives.react.js"() {
      "use strict";

      E(), Rt(), nf(), Bh(), Yn(), Kie(), Eac(), W7v = {
        label: {
          k1xSpc: "glass-78zum5 glass-16ld7sj",
          kGNEyG: "glass-1pha0wt",
          $$css: !0
        }
      }, xac = W7v.label;
    }
  });
function G7v(t) {
  for (const e of t.items) if (e.kind === "subagent" && (e.id === t.agentId || e.subagentComposerId === t.agentId)) return !0;
  return !1;
}
function VYw(t) {
  const e = $Vt({
    subagentId: t.id,
    status: t.status,
    hasLiveActivity: t.hasLiveActivity
  }) ? "in_progress" : t.status;
  return {
    id: t.id,
    source: t.source,
    status: e,
    hasUnreadMessages: t.hasUnreadMessages,
    isArchived: t.isArchived,
    isMigrating: t.isMigrating
  };
}
function KYw(t) {
  const e = t.subagentParentId?.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
function YYw(t, e) {
  const n = KYw(t);
  return n !== void 0 && n !== e;
}
function XYw(t) {
  if (t.paneTabIds.length === 0) return t.durableOpenIds;
  const e = new Set(t.durableOpenIds);
  for (const n of t.paneTabIds) n !== t.projectAgentId && e.add(n);
  return [...e];
}
function QYw(t) {
  const e = new Map(t.projectHeaders.map(n => [n.id, n]));
  for (const n of t.openIds) {
    const i = t.getLiveHeader(n);
    i !== void 0 && !i.isArchived.value && e.set(i.id, i);
  }
  return [...e.values()];
}
function ZYw(t) {
  return t.tabId === t.projectAgentId ? {
    kind: "parent"
  } : t.header === void 0 ? {
    kind: "unresolved"
  } : YYw(t.header, t.projectAgentId) ? {
    kind: "child_thread",
    header: t.header
  } : y1(t.header) ? {
    kind: "side_chat",
    header: t.header
  } : {
    kind: "child_thread",
    header: t.header
  };
}
function JYw(t, e) {
  switch (t.kind) {
    case "parent":
      return e;
    case "side_chat":
    case "child_thread":
      return t.header;
    case "unresolved":
      return;
    default:
      return QL(t);
  }
}
var Aac = L({
  "project-child-tab-status.js"() {
    "use strict";

    E(), gE(), rle(), RR();
  }
});
import { c as cYe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as q7v } from "./react-runtime/react/esm-index-production.js";
import { jsx as Men } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Rac(t) {
  const e = cYe(5),
    {
      children: n,
      statusSlot: i
    } = t;
  let r;
  e[0] !== i ? (r = i === !0 ? {
    "data-project-child-tab-status-slot": ""
  } : {}, e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = Men("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-9f619 glass-2lah0s glass-ek66a6 glass-knug6d glass-1l6qey6 glass-1q5geii glass-14ju556",
    "data-project-pane-tab-leading-slot": "",
    ...r,
    children: n
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
function z7v(t) {
  const e = cYe(4),
    n = Qe(tg),
    i = zu(t.environment);
  let r;
  return e[0] !== i || e[1] !== t || e[2] !== n ? (r = gKe({
    header: t,
    isRemote: !!N0(n, i),
    workspaceMetadataService: n
  }).icon ?? "laptop", e[0] = i, e[1] = t, e[2] = n, e[3] = r) : r = e[3], r;
}
function eXw() {
  const t = cYe(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Men(Rac, {
    statusSlot: !0,
    children: Men(Tac, {
      hasUnreadMessages: !1,
      isArchived: !1,
      status: "done"
    })
  }), t[0] = e) : e = t[0], e;
}
function V7v(t) {
  const e = cYe(2),
    {
      header: n
    } = t;
  let i;
  return e[0] !== n ? (i = Men(Rac, {
    statusSlot: !0,
    children: Men(tXw, {
      header: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function tXw(t) {
  const e = cYe(2),
    {
      header: n
    } = t,
    i = K7v(n);
  let r;
  return e[0] !== i ? (r = Men(Y7v, {
    leading: i
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function K7v(t, e) {
  const n = cYe(8),
    i = e === void 0 ? !1 : e,
    r = zu(t.status),
    s = zu(t.hasUnreadMessages) && !i,
    o = zu(t.isArchived),
    a = Pac(),
    l = iXw(t.id);
  let c;
  return n[0] !== a || n[1] !== s || n[2] !== t.id || n[3] !== t.source || n[4] !== o || n[5] !== l || n[6] !== r ? (c = VYw({
    id: t.id,
    source: t.source,
    status: r,
    hasUnreadMessages: s,
    isArchived: o,
    isMigrating: l,
    hasLiveActivity: a(t.id)
  }), n[0] = a, n[1] = s, n[2] = t.id, n[3] = t.source, n[4] = o, n[5] = l, n[6] = r, n[7] = c) : c = n[7], c;
}
function Y7v(t) {
  const e = cYe(7),
    {
      leading: n
    } = t;
  let i;
  return e[0] !== n.hasUnreadMessages || e[1] !== n.id || e[2] !== n.isArchived || e[3] !== n.isMigrating || e[4] !== n.source || e[5] !== n.status ? (i = Men(wBi, {
    hasUnreadMessages: n.hasUnreadMessages,
    id: n.id,
    isArchived: n.isArchived,
    isMigrating: n.isMigrating,
    source: n.source,
    status: n.status
  }), e[0] = n.hasUnreadMessages, e[1] = n.id, e[2] = n.isArchived, e[3] = n.isMigrating, e[4] = n.source, e[5] = n.status, e[6] = i) : i = e[6], i;
}
function Pac() {
  const t = cYe(3),
    e = jh(WD),
    n = X3s()?.workspace,
    i = $y(n, WD),
    r = X7v(e),
    s = X7v(i);
  let o;
  return t[0] !== s || t[1] !== r ? (o = a => G7v({
    items: r,
    agentId: a
  }) || G7v({
    items: s,
    agentId: a
  }), t[0] = s, t[1] = r, t[2] = o) : o = t[2], o;
}
function X7v(t) {
  const e = cYe(4);
  let n;
  e[0] !== t ? (n = o => {
    if (t === void 0) return nXw;
    const a = t.backgroundWorkItems.event(o);
    return () => a.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t?.backgroundWorkItems.value ? (r = () => t?.backgroundWorkItems.value ?? Q7v, e[2] = t?.backgroundWorkItems.value, e[3] = r) : r = e[3];
  const s = r;
  return q7v(i, s, s);
}
function nXw() {}
function iXw(t) {
  const e = cYe(5),
    n = jh(Kce);
  let i;
  e[0] !== n ? (i = a => {
    if (n === void 0) return rXw;
    const l = n.inflightMigrationSourceAgentIds.onChange(a);
    return () => l.dispose();
  }, e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t || e[3] !== n ? (s = () => n === void 0 || t === void 0 ? !1 : n.inflightMigrationSourceAgentIds.value.has(t), e[2] = t, e[3] = n, e[4] = s) : s = e[4];
  const o = s;
  return q7v(r, o, o);
}
function rXw() {}
var Q7v,
  CBi = L({
    "project-child-tab-status-icon.react.js"() {
      "use strict";

      E(), MO(), Bh(), kd(), Yn(), C1e(), Pen(), Eac(), Kie(), Xg(), Aac(), Q7v = [];
    }
  });
import { c as sXw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as oXw, jsxs as aXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function b5n(t) {
  const e = sXw(8),
    {
      children: n,
      icon: i,
      kind: r,
      link: s
    } = t,
    o = s === void 0 ? !0 : s;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass--default-marker glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-9f619 glass-xymvpz glass-o1l8bm glass-1nob8zm glass-17rw0jw glass-13e3tqs glass-1i4c3av glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1wm8ruf glass-spwq11 glass-uxw1ft glass-1i3yhbd glass-1n2onr6 glass-c8icb0 glass-4b2ntj glass-5a3gby glass-t3l3uh glass-7pq1vu glass-sagj69 glass-6ekqhr glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-y5mcqj glass-xyica1 glass-kk1bqk glass-1p58mzm glass-168yrw4 glass-xcwgru glass-1oimt37 glass-116d11q glass-jnukix"
    },
    1: {
      className: "glass--default-marker glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-9f619 glass-xymvpz glass-o1l8bm glass-1nob8zm glass-17rw0jw glass-13e3tqs glass-1i4c3av glass-mkeg23 glass-1y0btm7 glass-13747pv glass-1wm8ruf glass-spwq11 glass-uxw1ft glass-1i3yhbd glass-1n2onr6 glass-c8icb0 glass-t3l3uh glass-7pq1vu glass-sagj69 glass-6ekqhr glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-b0dqd5 glass-hq5o37 glass-1wlytlt glass-y5mcqj glass-xyica1 glass-kk1bqk glass-xcwgru glass-1oimt37 glass-116d11q glass-jnukix glass-4b2ntj glass-xs50az glass-1p58mzm glass-9okmzt"
    }
  }, e[0] = a) : a = e[0];
  const l = a[!!o << 0];
  let c;
  e[1] !== n ? (c = oXw("span", {
    className: "glass-euugli glass-b3r6kr glass-lyipyv",
    children: n
  }), e[1] = n, e[2] = c) : c = e[2];
  let u;
  return e[3] !== i || e[4] !== r || e[5] !== l || e[6] !== c ? (u = aXw("span", {
    ...l,
    "data-chip-kind": r,
    "data-component": "project-document-chip",
    children: [i, c]
  }), e[3] = i, e[4] = r, e[5] = l, e[6] = c, e[7] = u) : u = e[7], u;
}
var TBi = L({
  "project-document-chip.react.js"() {
    "use strict";

    E();
  }
});
import { c as lXw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Den } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cXw(t) {
  const e = lXw(5),
    {
      children: n,
      icon: i
    } = t;
  let r;
  e[0] !== i ? (r = i == null ? void 0 : Den("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-15vhz18",
    children: i
  }), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = Den(b5n, {
    icon: r,
    kind: "pull-request",
    children: n
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
function uXw(t, e) {
  return YRn(t) !== void 0 ? "agent" : lI(t) !== void 0 ? "pull-request" : aKg(t, e) ? "file" : "web";
}
function dXw({
  kind: t,
  sourceDocumentUri: e
}) {
  return (n, i, r) => {
    const s = YRn(n);
    if (s?.kind === "cloud" && s.view !== void 0) return r;
    const a = t ?? uXw(n, e),
      l = r?.content ?? i,
      c = (u, d = r?.wrapAnchor) => ({
        variant: "link",
        content: Den(b5n, {
          icon: u,
          kind: a,
          children: l
        }),
        wrapAnchor: d
      });
    switch (a) {
      case "agent":
        return c(r?.icon);
      case "pull-request":
        return {
          variant: "link",
          content: Den(cXw, {
            icon: r?.icon,
            children: l
          }),
          wrapAnchor: r?.wrapAnchor
        };
      case "file":
        {
          const {
              path: u
            } = hNo(n.trim()),
            d = dbd(n, {
              fallbackAgentLabel: "Project"
            }) ?? n;
          return c(r?.icon ?? Den(I4, {
            "aria-hidden": !0,
            name: u,
            size: "sm"
          }), h => Den(Cs, {
            content: d,
            placement: "bottom",
            children: h
          }));
        }
      case "web":
        {
          const d = Jet(n.trim(), Mt.http, Mt.https) ? Den($t, {
            "aria-hidden": !0,
            color: "secondary",
            name: "link",
            size: "sm"
          }) : void 0;
          return c(r?.icon ?? d);
        }
      default:
        return a;
    }
  };
}
var hXw = L({
  "project-document-link-content.react.js"() {
    "use strict";

    E(), _a(), Rt(), Yi(), yLn(), R2(), zo(), TBi();
  }
});
import { c as fNs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as pXw, useContext as mXw, useEffect as fXw } from "./react-runtime/react/esm-index-production.js";
import { jsx as uYe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gXw() {
  const t = mXw(gNs);
  if (t === null) throw new Error("useProjectDocumentMarkdown requires a ProjectDocumentMarkdownProvider");
  return t;
}
function Z7v(t, e) {
  return uYe(vXw, {
    header: t,
    targetAgentId: e
  });
}
function vXw(t) {
  const e = fNs(2),
    {
      header: n,
      targetAgentId: i
    } = t,
    r = _Xw(i) ?? n;
  let s;
  return e[0] !== r ? (s = r === void 0 ? uYe("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6",
    "data-component": "project-agent-chip-icon",
    children: uYe($t, {
      "aria-hidden": !0,
      name: "agent",
      style: zW
    })
  }) : uYe(bXw, {
    header: r
  }), e[0] = r, e[1] = s) : s = e[1], s;
}
function _Xw(t) {
  const e = fNs(10),
    n = jh(oa),
    i = t !== void 0 && wc(t) ? t : void 0;
  let r;
  e[0] !== n || e[1] !== i ? (r = n === void 0 || i === void 0 ? void 0 : u => {
    const d = n.agents.onChange(u),
      h = n.onDidChangeCloudSubagentHeaderIdentity(p => {
        p === i && u();
      });
    return () => {
      d.dispose(), h.dispose();
    };
  }, e[0] = n, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== n || e[4] !== i ? (o = () => i === void 0 ? void 0 : n?.getAgentHeader(i), e[3] = n, e[4] = i, e[5] = o) : o = e[5];
  const a = o;
  let l, c;
  return e[6] !== n || e[7] !== i ? (l = () => {
    if (i === void 0 || n === void 0) return;
    const u = n.subscribeToCloudSubagentHeader(i, "header");
    return () => u.dispose();
  }, c = [n, i], e[6] = n, e[7] = i, e[8] = l, e[9] = c) : (l = e[8], c = e[9]), fXw(l, c), Lp(s, a);
}
function bXw(t) {
  const e = fNs(6),
    {
      header: n
    } = t,
    i = K7v(n, !0),
    r = RIi(i);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-ek66a6 glass-ip9h3s"
    }
  }, e[0] = s) : s = e[0];
  const o = s[(r === "dot" || r === "draft") << 0];
  let a;
  e[1] !== i ? (a = uYe(Y7v, {
    leading: i
  }), e[1] = i, e[2] = a) : a = e[2];
  let l;
  return e[3] !== o || e[4] !== a ? (l = uYe("span", {
    ...o,
    "data-component": "project-agent-chip-icon",
    children: a
  }), e[3] = o, e[4] = a, e[5] = l) : l = e[5], l;
}
function Mac({
  agentReference: t,
  instantiationService: e,
  ownerAgentId: n,
  routeLinks: i,
  sourceDocumentUri: r
}) {
  const s = LBv({
      instantiationService: e,
      pathOwnerAgentId: n,
      sourceDocumentUri: r
    }),
    o = i?.(s) ?? s,
    a = (l, c, u) => uYe(frt, {
      generatedChildStyles: c,
      children: uYe(OBv, {
        agentReference: t,
        hostAgentId: n,
        instantiationService: e,
        linkRouter: o,
        markdown: l,
        normalized: !1,
        pathOwnerAgentId: n,
        preferResolvedAgentName: !0,
        refineLinkContent: u,
        renderAgentChipIcon: Z7v,
        showLinkFavicons: !1,
        size: "md",
        sourceDocumentUri: r
      })
    });
  return {
    sourceDocumentUri: r,
    openLink: (l, c) => o.open(l, c),
    renderChips: (l, c) => uYe("span", {
      className: "glass-1rg5ohu glass-1nob8zm glass-17rw0jw glass-16dsc37 glass-ou1qjm glass-1mw2ys1 glass-osespl glass-4wre5p glass-rzh5lw glass-7slzzg",
      "data-component": `project-document-task-${l}-chips`,
      children: a(c, J7v, dXw({
        kind: l === "link" ? void 0 : l,
        sourceDocumentUri: r
      }))
    })
  };
}
function yXw(t) {
  const e = fNs(7),
    {
      children: n,
      projectAgentReference: i,
      sourceDocumentUri: r
    } = t,
    {
      workspace: s
    } = _f(),
    o = ji(s, _n);
  let a;
  e[0] !== o || e[1] !== i || e[2] !== r ? (a = Mac({
    agentReference: i,
    instantiationService: o,
    ownerAgentId: i.header.id,
    sourceDocumentUri: r
  }), e[0] = o, e[1] = i, e[2] = r, e[3] = a) : a = e[3];
  const l = a;
  let c;
  return e[4] !== n || e[5] !== l ? (c = uYe(gNs.Provider, {
    value: l,
    children: n
  }), e[4] = n, e[5] = l, e[6] = c) : c = e[6], c;
}
var Dac,
  J7v,
  gNs,
  SXw,
  EBi = L({
    "project-document-markdown.react.js"() {
      "use strict";

      E(), lp(), Rt(), mp(), kt(), FBv(), ul(), w_(), Yn(), CBi(), Xg(), hXw(), Dac = {
        chipAnchor: {
          k1xSpc: "glass-3nfvp2",
          ks0D6T: "glass-1nob8zm",
          kXLuUW: "glass-xymvpz",
          kUOVxO: "glass-rxpjvj",
          k8WAf4: "glass-t970qd",
          kg3NbH: "glass-njsko4",
          kMwMTN: "glass-1heor9g glass-1298wse",
          kMnn75: "glass-krqix3 glass-1ubmc1d",
          kWkggS: "glass-jbqb8w",
          kGzVvX: "glass-1n5bzlp",
          k1ekBW: "glass-13b0p5u",
          $$css: !0
        },
        chipsParagraph: {
          k1xSpc: "glass-t0psk2",
          keoZOQ: "glass-dj266r",
          km5ZXQ: "glass-1yf7rl7",
          k1K539: "glass-at24cr",
          koQZXg: "glass-j3b58b",
          $$css: !0
        }
      }, J7v = {
        a: Dac.chipAnchor,
        p: Dac.chipsParagraph
      }, gNs = pXw(null), SXw = gNs.Provider;
    }
  });
import { c as e8v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as kXw, useContext as t8v, useEffect as wXw, useRef as CXw } from "./react-runtime/react/esm-index-production.js";
import { jsx as n8v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function i8v() {
  return t8v(vNs);
}
function TXw(t) {
  const e = t.getBoundingClientRect();
  for (let n = t.parentElement; n !== null; n = n.parentElement) {
    if (n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth) continue;
    const i = n.getBoundingClientRect();
    if (e.top < i.top || e.bottom > i.bottom || e.left < i.left || e.right > i.right) return !0;
  }
  return !1;
}
function EXw() {
  const t = e8v(3),
    e = CXw(null);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = () => {
    const s = e.current;
    if (s === null || !TXw(s)) return;
    const o = Qr(s).matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.scrollIntoView({
      behavior: o ? "instant" : "smooth",
      block: "center",
      inline: "center"
    });
  }, i = [], t[0] = n, t[1] = i) : (n = t[0], i = t[1]), wXw(n, i);
  let r;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = n8v("span", {
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1ey2m1c glass-u96u03 glass-1pjcqnp glass-47corl glass-zo5pyv glass-g01cxk glass-4hkx5s glass-1eolic4 glass-lbroas glass-s2adg4 glass-10e4vud",
    "aria-hidden": !0,
    "data-component": "task-pulse",
    ref: e
  }), t[2] = r) : r = t[2], r;
}
function r8v(t) {
  const e = e8v(3),
    {
      taskKey: n
    } = t,
    i = t8v(vNs);
  let r;
  return e[0] !== i || e[1] !== n ? (r = i?.taskKey === n ? n8v(EXw, {}, i.count) : null, e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
var vNs,
  Nac,
  s8v,
  _Ns = L({
    "task-pulse.react.js"() {
      "use strict";

      E(), qn(), vNs = kXw(void 0), Nac = vNs.Provider, s8v = 3200;
    }
  });
import { c as Lac } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oac } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fac() {
  const t = Lac(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = D("glass.project.notes.emptyBody", "Give your project an assignment and track its progress here"), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = Oac(yp, {
    body: e,
    icon: "layers",
    iconVariant: "tab",
    title: D("glass.project.notes.emptyTitle", "Nothing to Track Yet")
  }), t[1] = n) : n = t[1], n;
}
function IXw() {
  const t = Lac(1);
  let e;
  if (t[0] === Symbol.for("react.memo_cache_sentinel")) {
    const n = D("glass.project.notes.loading", "Loading notes");
    e = Oac(iJ, {
      label: n
    }), t[0] = e;
  } else e = t[0];
  return e;
}
function xXw(t) {
  const e = Lac(2),
    {
      message: n
    } = t;
  let i;
  return e[0] !== n ? (i = Oac(yp, {
    body: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var o8v = L({
  "project-notes-absent-state.react.js"() {
    "use strict";

    E(), Rt(), Lt();
  }
});
import { c as bNs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as AXw, useContext as a8v, useSyncExternalStore as Bac } from "./react-runtime/react/esm-index-production.js";
import { jsx as RXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l8v(t) {
  const e = bNs(3),
    {
      service: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = RXw(SNs.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Uac() {
  const t = a8v(SNs);
  if (!t) throw new Error("useGlassThemeService must be used within a GlassThemeProvider");
  return t;
}
function ure() {
  const t = bNs(4),
    e = Uac();
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidChangeThemeType(() => s());
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e.themeType ? (r = () => e.themeType, t[2] = e.themeType, t[3] = r) : r = t[3], Bac(i, r);
}
function yNs() {
  const t = bNs(4),
    e = a8v(SNs);
  let n;
  t[0] !== e ? (n = s => {
    if (e === null) return PXw;
    const o = e.onDidChangeThemeType(() => s());
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e?.themeType ? (r = () => e?.themeType, t[2] = e?.themeType, t[3] = r) : r = t[3], Bac(i, r);
}
function PXw() {}
function jac() {
  const t = bNs(4),
    e = Uac();
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidChangeColorBucket(() => s());
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e.colorBucket ? (r = () => e.colorBucket, t[2] = e.colorBucket, t[3] = r) : r = t[3], Bac(i, r);
}
var SNs,
  X$ = L({
    "glass-theme-context.react.js"() {
      "use strict";

      E(), SNs = AXw(null);
    }
  });
function y5n(t) {
  return t?.kind === "sidebar-agent" || t?.kind === "sidebar-new-agent" || t?.kind === "chat-link";
}
function c8v(t, e) {
  return e !== void 0 && t.agentId === e;
}
function u8v(t) {
  return {
    glassDndData: t
  };
}
function MXw(t) {
  if (typeof t != "object" || t === null) return;
  const e = t;
  if (!(e.kind !== "local" && e.kind !== "cloud" || typeof e.id != "string" || e.id === "")) return {
    kind: e.kind,
    id: e.id
  };
}
function DXw(t) {
  if (t instanceof BTs) return t;
  if (typeof t != "object" || t === null) return;
  const e = t;
  if (e.kind !== "chat-link") return;
  const n = MXw(e.placeable);
  return n === void 0 ? void 0 : new BTs(n);
}
function k5(t) {
  const e = typeof t == "object" && t !== null && "glassDndData" in t ? t.glassDndData : t,
    n = DXw(e);
  return n !== void 0 ? n : e instanceof $ac || e instanceof Hac || e instanceof Wac || e instanceof Gac || e instanceof qac || e instanceof zac || e instanceof Vac || e instanceof Kac || e instanceof Yac || e instanceof Xac || e instanceof Qac ? e : void 0;
}
function NXw(t) {
  return `glass-project-agent:${t}`;
}
function LXw(t) {
  return `${h8v}${t}`;
}
function d8v(t) {
  return `${m8v}${t}`;
}
function OXw(t) {
  return `${p8v}${t}`;
}
var h8v,
  p8v,
  m8v,
  $ac,
  Hac,
  Wac,
  Gac,
  qac,
  zac,
  Vac,
  Kac,
  Yac,
  Xac,
  Qac,
  Xye = L({
    "glass-dnd-data.js"() {
      "use strict";

      E(), J7l(), h8v = "glass-sidebar-agent:", p8v = "glass-sidebar-agent-section:", m8v = "glass-sidebar-section:", $ac = class {
        constructor(t, e, n) {
          this.agentId = t, this.canPin = e, this.dropSectionId = n, this.kind = "sidebar-agent";
        }
      }, Hac = class {
        constructor(t) {
          this.agentId = t, this.kind = "sidebar-new-agent";
        }
      }, Wac = class {
        constructor(t) {
          this.sectionId = t, this.kind = "sidebar-section";
        }
      }, Gac = class {
        constructor(t) {
          this.sectionId = t, this.kind = "sidebar-agent-section";
        }
      }, qac = class {
        constructor() {
          this.kind = "pinned-container";
        }
      }, zac = class {
        constructor(t) {
          this.projectAgentId = t, this.kind = "project-agent";
        }
      }, Vac = class {
        constructor() {
          this.kind = "sidebar-background";
        }
      }, Kac = class {
        constructor(t) {
          this.hostedAgentId = t, this.kind = "agent-panel";
        }
      }, Yac = class {
        constructor(t, e) {
          this.scope = t, this.task = e, this.kind = "task";
        }
      }, Xac = class {
        constructor(t, e) {
          this.scope = t, this.status = e, this.kind = "task-status";
        }
      }, Qac = class {
        constructor(t, e) {
          this.scope = t, this.status = e, this.kind = "task-status-section";
        }
      };
    }
  });
import { c as IBi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as f8v, useRef as FXw, useState as g8v } from "./react-runtime/react/esm-index-production.js";
import { createPortal as BXw } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as UXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function v8v(t, e) {
  const n = IBi(13),
    i = `task:${t}:${e.key}`;
  let r;
  n[0] !== t || n[1] !== e ? (r = new Yac(t, e), n[0] = t, n[1] = e, n[2] = r) : r = n[2];
  let s;
  n[3] !== i || n[4] !== r ? (s = {
    id: i,
    data: r
  }, n[3] = i, n[4] = r, n[5] = s) : s = n[5];
  const {
      isDragging: o,
      listeners: a,
      over: l,
      setNodeRef: c
    } = zOi(s),
    [u, d] = g8v(!1),
    h = o && (u || l !== null);
  h !== u && d(h);
  const p = l?.data.current;
  let f;
  n[6] !== p ? (f = k5(p), n[6] = p, n[7] = f) : f = n[7];
  const g = f,
    _ = g?.kind === "task-status" && g.status.id === e.status.id,
    b = o && u && !_;
  let y;
  return n[8] !== o || n[9] !== a || n[10] !== c || n[11] !== b ? (y = {
    setNodeRef: c,
    listeners: a,
    isDragging: o,
    isAwayFromStatus: b
  }, n[8] = o, n[9] = a, n[10] = c, n[11] = b, n[12] = y) : y = n[12], y;
}
function _8v(t, e) {
  const n = IBi(11),
    i = `task-status:${t}:${e.id}`;
  let r;
  n[0] !== t || n[1] !== e ? (r = new Xac(t, e), n[0] = t, n[1] = e, n[2] = r) : r = n[2];
  let s;
  n[3] !== i || n[4] !== r ? (s = {
    id: i,
    data: r
  }, n[3] = i, n[4] = r, n[5] = s) : s = n[5];
  const {
      active: o,
      isOver: a,
      setNodeRef: l
    } = EZt(s),
    c = o?.data.current;
  let u;
  n[6] !== c ? (u = k5(c), n[6] = c, n[7] = u) : u = n[7];
  const d = u,
    h = a && d?.kind === "task" && d.scope === t && d.task.status.id !== e.id;
  let p;
  return n[8] !== h || n[9] !== l ? (p = {
    setNodeRef: l,
    isDropTarget: h
  }, n[8] = h, n[9] = l, n[10] = p) : p = n[10], p;
}
function b8v(t) {
  const e = IBi(17),
    {
      changeStatus: n,
      modifiers: i,
      renderPreview: r,
      scope: s
    } = t,
    o = eL(),
    [a, l] = g8v(),
    c = S8v();
  let u;
  e[0] !== s ? (u = g => {
    const {
        active: _
      } = g,
      b = k5(_.data.current);
    b?.kind === "task" && b.scope === s && l(b.task);
  }, e[0] = s, e[1] = u) : u = e[1];
  let d;
  e[2] !== n || e[3] !== s ? (d = g => {
    const {
        active: _,
        over: b
      } = g,
      y = k5(_.data.current);
    if (y?.kind !== "task" || y.scope !== s) return;
    l(void 0);
    const S = k5(b?.data.current);
    S?.kind === "task-status" && S.scope === s && S.status.id !== y.task.status.id && n(y.task, S.status);
  }, e[2] = n, e[3] = s, e[4] = d) : d = e[4];
  let h;
  e[5] !== c || e[6] !== s ? (h = g => {
    const {
        active: _
      } = g,
      b = k5(_.data.current);
    b?.kind !== "task" || b.scope !== s || (l(void 0), c());
  }, e[5] = c, e[6] = s, e[7] = h) : h = e[7];
  let p;
  e[8] !== u || e[9] !== d || e[10] !== h ? (p = {
    onDragStart: u,
    onDragEnd: d,
    onDragCancel: h
  }, e[8] = u, e[9] = d, e[10] = h, e[11] = p) : p = e[11], TZt(p), y8v(a !== void 0);
  let f;
  return e[12] !== a || e[13] !== i || e[14] !== o || e[15] !== r ? (f = a === void 0 ? null : BXw(UXw(FTs, {
    dropAnimation: null,
    modifiers: i === void 0 ? void 0 : [...i],
    style: {
      pointerEvents: "none"
    },
    children: r(a)
  }), o ?? Ut.document.body), e[12] = a, e[13] = i, e[14] = o, e[15] = r, e[16] = f) : f = e[16], f;
}
function y8v(t) {
  const e = IBi(3);
  let n, i;
  e[0] !== t ? (n = () => {
    if (!t) return;
    const r = si(Ut, "keydown", jXw, !0);
    return () => r.dispose();
  }, i = [t], e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]), f8v(n, i);
}
function jXw(t) {
  t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), Ut.document.dispatchEvent(new Ut.PointerEvent("pointercancel", {
    bubbles: !0
  })));
}
function S8v() {
  const t = IBi(3),
    e = FXw(void 0);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = () => () => e.current?.dispose(), i = [], t[0] = n, t[1] = i) : (n = t[0], i = t[1]), f8v(n, i);
  let r;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
    e.current?.dispose(), e.current = $Xw(Ut.document);
  }, t[2] = r) : r = t[2], r;
}
function $Xw(t) {
  const e = new Pt(),
    n = i => i.stopPropagation();
  return e.add(si(t, "pointerup", i => {
    n(i), $l(() => e.dispose(), 0, e);
  }, !0)), e.add(si(t, "mouseup", n, !0)), e.add(si(t, "click", n, !0)), e.add(si(t, "pointerdown", () => e.dispose(), !0)), e;
}
var k8v,
  w8v,
  Zac,
  C8v,
  Jac = L({
    "task-dnd.react.js"() {
      "use strict";

      E(), Rt(), nee(), GOi(), qn(), Ns(), Xn(), Ve(), Xye(), k8v = 16, w8v = {
        dropTarget: {
          kMeerF: "glass-1k57tk5 glass-p08swy",
          k3XXqK: "glass-1t137rt glass-gumkl",
          kjBf7l: "glass-csvsa1",
          kInvED: "glass-1wfwxd8 glass-ak544s",
          $$css: !0
        }
      }, Zac = w8v.dropTarget, C8v = ({
        activatorEvent: t,
        activeNodeRect: e,
        transform: n
      }) => {
        const i = t === null ? null : tLn(t);
        return i === null || e === null ? n : {
          ...n,
          x: n.x + i.x - e.left - k8v
        };
      };
    }
  });
function T8v(t) {
  const e = t.currentTarget.ownerDocument.getSelection();
  return e !== null && !e.isCollapsed;
}
function E8v(t) {
  return {
    x: t.clientX,
    y: t.clientY
  };
}
function I8v(t) {
  const e = t.target.closest(`a, button, [role='button'], [${elc}]`);
  return (e === null || e === t.currentTarget) && !T8v(t);
}
function x8v(t) {
  return {
    onAuxClick: e => {
      e.button === 1 && I8v(e) && t?.({
        activation: R6i(e),
        point: E8v(e)
      });
    },
    onClick: e => {
      I8v(e) && t?.({
        activation: R6i(e),
        point: E8v(e)
      });
    },
    onKeyDown: e => {
      if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        const n = e.currentTarget.getBoundingClientRect();
        t?.({
          activation: M6i,
          point: {
            x: n.left,
            y: n.bottom
          }
        });
      }
    },
    onMouseDown: e => {
      e.button === 1 && e.preventDefault();
    }
  };
}
var elc,
  tlc = L({
    "task-open.js"() {
      "use strict";

      E(), Cut(), elc = "data-task-pointer-control";
    }
  });
import { c as HXw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WXw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Nen(t) {
  const e = HXw(5),
    {
      status: n
    } = t;
  let i;
  e[0] !== n ? (i = PK0(n), e[0] = n, e[1] = i) : i = e[1];
  const {
    color: r,
    name: s
  } = i;
  let o;
  return e[2] !== r || e[3] !== s ? (o = WXw($t, {
    "aria-hidden": !0,
    color: r,
    name: s,
    size: "sm"
  }), e[2] = r, e[3] = s, e[4] = o) : o = e[4], o;
}