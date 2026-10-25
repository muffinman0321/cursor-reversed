function JBC(t) {
  switch (t) {
    case "ready":
      return "Ready";
    case "rebuilding":
      return "Rebuilding";
    case "unavailable":
      return "Unavailable";
    case "updating":
      return "Updating";
    default:
      return t;
  }
}
function e7C(t) {
  switch (t) {
    case "in-progress":
      return "In Progress";
    case "complete":
      return "Complete";
    case "cancelled":
      return "Canceled";
    case "deadline":
      return "Deadline";
    case "failed":
      return "Failed";
    default:
      return t;
  }
}
function t7C(t) {
  switch (t) {
    case "query":
      return "Query";
    case "index-update":
      return "Index Update";
    default:
      return t;
  }
}
function iht(t) {
  const e = Z4n(7),
    {
      label: n,
      value: i
    } = t;
  let r;
  e[0] !== n ? (r = kN("div", {
    className: "glass-98rzlu glass-euugli",
    children: kN(Jt, {
      color: "primary",
      size: "xs",
      truncate: !0,
      children: n
    })
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = kN("div", {
    className: "glass-2lah0s glass-1edl3en glass-1hr2gdg",
    children: kN(Jt, {
      color: "primary",
      size: "xs",
      children: i
    })
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = enn("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-1qughib glass-t6xkjb",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function n7C(t) {
  const e = Z4n(24),
    {
      event: n
    } = t;
  let i;
  e[0] !== n.kind ? (i = t7C(n.kind), e[0] = n.kind, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = kN("div", {
    className: "glass-98rzlu glass-euugli",
    children: kN(Jt, {
      color: "primary",
      size: "xs",
      truncate: !0,
      children: i
    })
  }), e[2] = i, e[3] = r) : r = e[3];
  const s = n.kind === "index-update" ? 168 : 64;
  let o;
  e[4] !== s ? (o = {
    width: s
  }, e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== n.durationMs || e[7] !== n.kind || e[8] !== n.workMs ? (a = n.kind === "index-update" ? `${n.durationMs.toLocaleString()} ms lag \xB7 ${n.workMs.toLocaleString()} ms work` : `${n.durationMs.toLocaleString()} ms`, e[6] = n.durationMs, e[7] = n.kind, e[8] = n.workMs, e[9] = a) : a = e[9];
  let l;
  e[10] !== a ? (l = kN(Jt, {
    color: "primary",
    size: "xs",
    children: a
  }), e[10] = a, e[11] = l) : l = e[11];
  let c;
  e[12] !== o || e[13] !== l ? (c = kN("div", {
    className: "glass-2lah0s glass-v5sl7z glass-1hr2gdg",
    style: o,
    children: l
  }), e[12] = o, e[13] = l, e[14] = c) : c = e[14];
  let u;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    width: 76
  }, e[15] = u) : u = e[15];
  let d;
  e[16] !== n.status ? (d = e7C(n.status), e[16] = n.status, e[17] = d) : d = e[17];
  let h;
  e[18] !== d ? (h = kN("div", {
    className: "glass-2lah0s glass-v5sl7z glass-1hr2gdg",
    style: u,
    children: kN(Jt, {
      color: "primary",
      size: "xs",
      children: d
    })
  }), e[18] = d, e[19] = h) : h = e[19];
  let p;
  return e[20] !== h || e[21] !== r || e[22] !== c ? (p = enn("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-1qughib glass-t6xkjb",
    children: [r, c, h]
  }), e[20] = h, e[21] = r, e[22] = c, e[23] = p) : p = e[23], p;
}
function i7C(t) {
  const e = Z4n(37),
    {
      provider: n
    } = t;
  let i;
  e: switch (n.kind) {
    case "available":
      {
        let l;
        e[0] !== n.index.status ? (l = JBC(n.index.status), e[0] = n.index.status, e[1] = l) : l = e[1];
        let c;
        e[2] !== l ? (c = kN(iht, {
          label: "Indexing Status",
          value: l
        }), e[2] = l, e[3] = c) : c = e[3];
        let u;
        e[4] !== n.index.indexSizeBytes ? (u = QBC(n.index.indexSizeBytes), e[4] = n.index.indexSizeBytes, e[5] = u) : u = e[5];
        let d;
        e[6] !== u ? (d = kN(iht, {
          label: "Index Size",
          value: u
        }), e[6] = u, e[7] = d) : d = e[7];
        let h;
        e[8] !== n.index.indexedConversationCount ? (h = n.index.indexedConversationCount.toLocaleString(), e[8] = n.index.indexedConversationCount, e[9] = h) : h = e[9];
        let p;
        e[10] !== h ? (p = kN(iht, {
          label: "Indexed Conversations",
          value: h
        }), e[10] = h, e[11] = p) : p = e[11];
        let f;
        e[12] !== n.index.pendingUpdateCount ? (f = n.index.pendingUpdateCount.toLocaleString(), e[12] = n.index.pendingUpdateCount, e[13] = f) : f = e[13];
        let g;
        e[14] !== f ? (g = kN(iht, {
          label: "Queued Updates",
          value: f
        }), e[14] = f, e[15] = g) : g = e[15];
        let _;
        e[16] !== n.index.activeSearchCount ? (_ = n.index.activeSearchCount.toLocaleString(), e[16] = n.index.activeSearchCount, e[17] = _) : _ = e[17];
        let b;
        e[18] !== _ ? (b = kN(iht, {
          label: "Active Searches",
          value: _
        }), e[18] = _, e[19] = b) : b = e[19];
        let y;
        e[20] !== b || e[21] !== c || e[22] !== d || e[23] !== p || e[24] !== g ? (y = enn(XBC, {
          children: [c, d, p, g, b]
        }), e[20] = b, e[21] = c, e[22] = d, e[23] = p, e[24] = g, e[25] = y) : y = e[25], i = y;
        break e;
      }
    case "unsupported":
      {
        let l;
        e[26] === Symbol.for("react.memo_cache_sentinel") ? (l = kN(iht, {
          label: "Index Diagnostics",
          value: "Unsupported"
        }), e[26] = l) : l = e[26], i = l;
        break e;
      }
    case "unavailable":
      {
        let l;
        e[27] === Symbol.for("react.memo_cache_sentinel") ? (l = kN(iht, {
          label: "Index Diagnostics",
          value: "Unavailable"
        }), e[27] = l) : l = e[27], i = l;
        break e;
      }
    default:
      return n;
  }
  let r;
  e[28] !== n.providerId ? (r = ZBC(n.providerId), e[28] = n.providerId, e[29] = r) : r = e[29];
  let s;
  e[30] !== r ? (s = kN(Jt, {
    color: "secondary",
    size: "xs",
    weight: "semibold",
    children: r
  }), e[30] = r, e[31] = s) : s = e[31];
  let o;
  e[32] !== i ? (o = kN("div", {
    className: "glass-78zum5 glass-dt5ytf glass-f6zju3",
    children: i
  }), e[32] = i, e[33] = o) : o = e[33];
  let a;
  return e[34] !== s || e[35] !== o ? (a = enn("section", {
    className: "glass-17fyfba glass-1q0q8m5 glass-so031l glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt",
    children: [s, o]
  }), e[34] = s, e[35] = o, e[36] = a) : a = e[36], a;
}
function r7C(t) {
  const e = Z4n(5),
    {
      events: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = kN(Jt, {
    color: "secondary",
    size: "xs",
    weight: "semibold",
    children: "Events"
  }), e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = n.length === 0 ? kN(iht, {
    label: "Events",
    value: "None recorded"
  }) : n.map(s7C), e[1] = n, e[2] = r) : r = e[2];
  let s;
  return e[3] !== r ? (s = enn("section", {
    className: "glass-17fyfba glass-1q0q8m5 glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt glass-1qhh985",
    children: [i, kN(Uf, {
      className: "glass-1om1abp",
      height: xyc,
      children: r
    })]
  }), e[3] = r, e[4] = s) : s = e[4], s;
}
function s7C(t, e) {
  return kN(n7C, {
    event: t
  }, `${t.kind}-${t.startedAt}-${e}`);
}
function o7C(t) {
  const e = Z4n(7),
    {
      diagnostics: n
    } = t;
  let i;
  e[0] !== n.providers ? (i = n.providers.length === 0 ? enn("section", {
    className: "glass-17fyfba glass-1q0q8m5 glass-so031l glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt",
    children: [kN(Jt, {
      color: "secondary",
      size: "xs",
      weight: "semibold",
      children: "Providers"
    }), kN("div", {
      className: "glass-78zum5 glass-dt5ytf glass-f6zju3",
      children: kN(iht, {
        label: "Search Providers",
        value: "None registered"
      })
    })]
  }) : n.providers.map(a7C), e[0] = n.providers, e[1] = i) : i = e[1];
  let r;
  e[2] !== n.events ? (r = kN(r7C, {
    events: n.events
  }), e[2] = n.events, e[3] = r) : r = e[3];
  let s;
  return e[4] !== i || e[5] !== r ? (s = enn("div", {
    className: "glass-2lwn1j glass-1odjw0f",
    children: [i, r]
  }), e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function a7C(t) {
  return kN(i7C, {
    provider: t
  }, t.providerId);
}
function Iyc(t) {
  const e = Z4n(3),
    {
      message: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    minHeight: xyc
  }, e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = kN("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-l56j7k glass-t9g0qb glass-1jkygx glass-20eq2h glass-1o7kk3e glass-2b8uid",
    style: i,
    children: kN(Jt, {
      color: "secondary",
      size: "xs",
      children: n
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
var xyc,
  ym_,
  l7C = L({
    "indexed-agent-search-dev-tools-content.react.js"() {
      "use strict";

      E(), Rt(), xyc = 132, ym_ = {
        "local-sqlite": "Local SQLite"
      };
    }
  });
import { useEffect as c7C, useRef as Sm_, useState as u7C } from "./react-runtime/react/esm-index-production.js";
function d7C({
  events: t,
  metricsService: e,
  reportedEventKeys: n
}) {
  for (const i of t) {
    if (i.status === "in-progress") continue;
    const r = `${i.kind}:${i.startedAt}:${i.durationMs}:${i.status}`;
    n.has(r) || (n.add(r), e.distribution({
      stat: "conversation_search.devtools.event_duration_ms",
      value: i.durationMs,
      tags: {
        event_kind: i.kind,
        event_status: i.status
      }
    }));
  }
}
function h7C() {
  const t = Qe(Ilt),
    e = Qe(Mh),
    [n, i] = u7C({
      kind: "loading"
    }),
    r = Sm_(void 0),
    s = Sm_(new Set());
  return c7C(() => {
    let o = !1,
      a = !1;
    const l = t.acquireDiagnostics(),
      c = async () => {
        if (!a) {
          a = !0;
          try {
            const d = await t.getDiagnostics();
            if (o) return;
            const h = JSON.stringify(d);
            d7C({
              events: d.events,
              metricsService: e,
              reportedEventKeys: s.current
            }), r.current !== h && (r.current = h, i({
              kind: "available",
              diagnostics: d
            }));
          } catch {
            !o && r.current !== "unavailable" && (r.current = "unavailable", i({
              kind: "unavailable"
            }));
          } finally {
            a = !1;
          }
        }
      };
    c();
    const u = Ut.setInterval(() => void c(), km_);
    return () => {
      o = !0, Ut.clearInterval(u), l.dispose();
    };
  }, [t, e]), n;
}
var km_,
  p7C = L({
    "use-indexed-agent-search-diagnostics.react.js"() {
      "use strict";

      E(), Ns(), fIt(), rp(), Yn(), km_ = 500;
    }
  }),
  wm_ = {};
fa(wm_, {
  IndexedAgentSearchDevTools: () => y7C
});
import { c as Cm_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as m7C, useRef as Ayc, useState as f7C } from "./react-runtime/react/esm-index-production.js";
import { createPortal as g7C } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as rht, jsxs as Ryc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function v7C() {
  return {
    x: Math.max(sht, Ut.innerWidth - Pyc - sht),
    y: 64
  };
}
function Tm_({
  position: t,
  panelWidth: e,
  panelHeight: n
}) {
  const i = Math.max(sht, Ut.innerWidth - e - sht),
    r = Math.max(sht, Ut.innerHeight - n - sht);
  return {
    x: Math.min(Math.max(t.x, sht), i),
    y: Math.min(Math.max(t.y, sht), r)
  };
}
function Em_(t, e) {
  t.style.left = `${e.x}px`, t.style.top = `${e.y}px`;
}
function _7C(t) {
  return t instanceof Ut.Element;
}
function b7C() {
  const t = Cm_(4),
    e = h7C();
  switch (e.kind) {
    case "loading":
      {
        let n;
        return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = rht(Iyc, {
          message: "Loading diagnostics\u2026"
        }), t[0] = n) : n = t[0], n;
      }
    case "available":
      {
        let n;
        return t[1] !== e.diagnostics ? (n = rht(o7C, {
          diagnostics: e.diagnostics
        }), t[1] = e.diagnostics, t[2] = n) : n = t[2], n;
      }
    case "unavailable":
      {
        let n;
        return t[3] === Symbol.for("react.memo_cache_sentinel") ? (n = rht(Iyc, {
          message: "Diagnostics unavailable"
        }), t[3] = n) : n = t[3], n;
      }
    default:
      return e;
  }
}
function y7C(t) {
  const e = Cm_(19),
    {
      onClose: n
    } = t,
    i = _l(Im_),
    r = Ayc(null);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    kind: "idle"
  }, e[0] = s) : s = e[0];
  const o = Ayc(s),
    [a, l] = f7C(v7C),
    c = Ayc(a);
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = A => {
    if (A.button !== 0 || _7C(A.target) && A.target.closest("button") !== null) return;
    const P = r.current;
    if (P === null) return;
    const M = P.getBoundingClientRect();
    o.current = {
      kind: "dragging",
      pointerId: A.pointerId,
      offsetX: A.clientX - M.left,
      offsetY: A.clientY - M.top
    }, A.currentTarget.setPointerCapture(A.pointerId), A.currentTarget.style.cursor = "grabbing", A.preventDefault();
  }, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = A => {
    const P = o.current;
    if (P.kind !== "dragging" || P.pointerId !== A.pointerId) return;
    const M = r.current;
    if (M === null) return;
    const N = Tm_({
      position: {
        x: A.clientX - P.offsetX,
        y: A.clientY - P.offsetY
      },
      panelWidth: M.offsetWidth,
      panelHeight: M.offsetHeight
    });
    c.current = N, Em_(M, N);
  }, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = A => {
    const P = o.current;
    P.kind !== "dragging" || P.pointerId !== A.pointerId || (o.current = {
      kind: "idle"
    }, l(c.current), A.currentTarget.style.cursor = "grab", A.currentTarget.hasPointerCapture(A.pointerId) && A.currentTarget.releasePointerCapture(A.pointerId));
  }, e[3] = f) : f = e[3];
  const g = f;
  let _, b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
    const A = () => {
      const P = r.current;
      if (P === null) return;
      const M = Tm_({
        position: c.current,
        panelWidth: P.offsetWidth,
        panelHeight: P.offsetHeight
      });
      c.current = M, Em_(P, M), l(M);
    };
    return Ut.addEventListener("resize", A), () => Ut.removeEventListener("resize", A);
  }, b = [], e[4] = _, e[5] = b) : (_ = e[4], b = e[5]), m7C(_, b);
  let y;
  e[6] !== a.x || e[7] !== a.y ? (y = {
    borderColor: "var(--cursor-stroke-primary)",
    boxShadow: "var(--cursor-box-shadow-sm)",
    left: a.x,
    maxHeight: "calc(100vh - 24px)",
    maxWidth: "calc(100vw - 24px)",
    top: a.y,
    width: Pyc,
    zIndex: 10005
  }, e[6] = a.x, e[7] = a.y, e[8] = y) : y = e[8];
  let S;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    cursor: "grab"
  }, e[9] = S) : S = e[9];
  let k;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (k = Ryc("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-pkkfsy glass-euugli",
    children: [rht($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "database",
      size: "sm",
      variant: "outline"
    }), rht(Jt, {
      as: "h2",
      size: "sm",
      truncate: !0,
      weight: "semibold",
      children: "Indexed Agent Search Dev Tools"
    })]
  }), e[10] = k) : k = e[10];
  let w;
  e[11] !== n ? (w = Ryc("div", {
    className: "glass-6s0dn4 glass-17fyfba glass-1q0q8m5 glass-so031l glass-78zum5 glass-2lah0s glass-11twubx glass-1qughib glass-euugli glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt glass-5ve5x3 glass-87ps6o",
    onPointerCancel: g,
    onPointerDown: d,
    onPointerMove: p,
    onPointerUp: g,
    style: S,
    children: [k, rht(co, {
      "aria-label": "Close",
      icon: "close",
      onClick: n,
      size: "sm",
      rounded: !0,
      variant: "secondary"
    })]
  }), e[11] = n, e[12] = w) : w = e[12];
  let T;
  e[13] !== i ? (T = rht("div", {
    className: "glass-98rzlu glass-2lwn1j",
    children: i ? rht(b7C, {}) : rht(Iyc, {
      message: "Indexed agent search is disabled"
    })
  }), e[13] = i, e[14] = T) : T = e[14];
  let I;
  return e[15] !== w || e[16] !== T || e[17] !== y ? (I = g7C(Ryc("div", {
    className: "glass-f1vpex glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-1wd3ewq glass-78zum5 glass-dt5ytf glass-b3r6kr glass-ixxii4",
    "aria-label": "Indexed Agent Search Dev Tools",
    "data-component": "indexed-agent-search-dev-tools",
    ref: r,
    role: "region",
    style: y,
    children: [w, T]
  }), Ut.document.body), e[15] = w, e[16] = T, e[17] = y, e[18] = I) : I = e[18], I;
}
var Im_,
  Pyc,
  sht,
  S7C = L({
    "indexed-agent-search-dev-tools.react.js"() {
      "use strict";

      E(), Rt(), Ns(), pu(), l7C(), p7C(), Im_ = "local_agent_transcript_search_in_glass", Pyc = 360, sht = 12;
    }
  }),
  xm_ = {};
fa(xm_, {
  ChatSwitchTraceDevTools: () => R7C
});
import { c as k7C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as w7C, useRef as Myc, useState as C7C, useSyncExternalStore as T7C } from "./react-runtime/react/esm-index-production.js";
import { createPortal as E7C } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as lq, jsxs as oht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function I7C(t) {
  return t instanceof Ut.Element;
}
function Dyc(t, e, n) {
  const i = Math.max(tnn, Ut.innerWidth - e - tnn),
    r = Math.max(tnn, Ut.innerHeight - n - tnn);
  return {
    x: Math.min(Math.max(t.x, tnn), i),
    y: Math.min(Math.max(t.y, tnn), r)
  };
}
function x7C(t) {
  return t.status === "running" ? "\u2026" : "\u2713";
}
function A7C(t) {
  return t.durationMs === void 0 ? t.status === "running" ? "running" : "" : `${t.durationMs.toLocaleString()} ms`;
}
function R7C(t) {
  const e = k7C(65),
    {
      onClose: n
    } = t,
    i = YAt(),
    r = T7C(lqw, oqw);
  let s;
  e[0] !== r.dump || e[1] !== r.kind ? (s = r.kind === "idle" ? "" : JSON.stringify(r.dump, null, 2), e[0] = r.dump, e[1] = r.kind, e[2] = s) : s = e[2];
  const o = s,
    a = r.kind === "idle" ? [] : r.phases,
    l = a.filter(O7C),
    c = a.filter(L7C),
    u = Myc(null),
    d = Myc(void 0),
    [h, p] = C7C(N7C),
    f = Myc(h),
    g = r.kind === "idle" ? void 0 : r.kind === "ended" ? r.progress : r;
  let _;
  e[3] !== g ? (_ = g === void 0 ? -1 : Y4s.findIndex(fe => fe.id === g.kind), e[3] = g, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] !== b || e[6] !== r.kind || e[7] !== r.outcome ? (y = r.kind === "ended" ? {
    color: "red",
    label: `Trace ${r.outcome[0].toUpperCase()}${r.outcome.slice(1)}`
  } : b === -1 ? Rm_ : Y4s[b], e[5] = b, e[6] = r.kind, e[7] = r.outcome, e[8] = y) : y = e[8];
  const S = y;
  let k;
  e[9] !== g || e[10] !== r.agentId || e[11] !== r.attachedLiveMs || e[12] !== r.attributes || e[13] !== r.composerId || e[14] !== r.kind ? (k = r.kind === "idle" ? [] : [{
    label: "Agent",
    value: r.agentId
  }, ...(r.composerId === void 0 ? [] : [{
    label: "Composer",
    value: r.composerId
  }]), ...Pm_.map(fe => {
    const [be, ge] = fe;
    return {
      label: be,
      value: String(r.attributes[ge] ?? "\u2014")
    };
  }), ...(g?.kind === "visible-content-ready" || g?.kind === "transcript-settled" ? [{
    label: "Hydration",
    value: `${g.postPresentHydrationMs.toLocaleString()} ms after shell`
  }] : []), ...(g?.kind === "transcript-settled" ? [{
    label: "Settle",
    value: g.timedOut ? "timed out" : g.interrupted === "scroll" ? "interrupted by scroll" : `${g.lateHydrationCount.toLocaleString()} late hydrations`
  }] : []), ...(r.attachedLiveMs === void 0 ? [] : [{
    label: "Attached Live",
    value: `${r.attachedLiveMs.toLocaleString()} ms`
  }])], e[9] = g, e[10] = r.agentId, e[11] = r.attachedLiveMs, e[12] = r.attributes, e[13] = r.composerId, e[14] = r.kind, e[15] = k) : k = e[15];
  const w = k;
  let T;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (T = fe => {
    if (fe.button !== 0 || I7C(fe.target) && fe.target.closest("button") !== null) return;
    const be = u.current;
    if (be === null) return;
    const ge = be.getBoundingClientRect();
    d.current = {
      pointerId: fe.pointerId,
      offsetX: fe.clientX - ge.left,
      offsetY: fe.clientY - ge.top
    }, fe.currentTarget.setPointerCapture(fe.pointerId), fe.currentTarget.style.cursor = "grabbing", fe.preventDefault();
  }, e[16] = T) : T = e[16];
  const I = T;
  let A;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (A = fe => {
    const be = d.current;
    if (be === void 0 || be.pointerId !== fe.pointerId) return;
    const ge = u.current;
    if (ge === null) return;
    const _e = Dyc({
      x: fe.clientX - be.offsetX,
      y: fe.clientY - be.offsetY
    }, ge.offsetWidth, ge.offsetHeight);
    f.current = _e, p(_e);
  }, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (M = fe => {
    const be = d.current;
    be === void 0 || be.pointerId !== fe.pointerId || (d.current = void 0, fe.currentTarget.style.cursor = "grab", fe.currentTarget.hasPointerCapture(fe.pointerId) && fe.currentTarget.releasePointerCapture(fe.pointerId));
  }, e[18] = M) : M = e[18];
  const N = M;
  let O, U;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (O = () => {
    const fe = () => {
      const be = u.current;
      if (be === null) return;
      const ge = Dyc(f.current, be.offsetWidth, be.offsetHeight);
      f.current = ge, p(ge);
    };
    return Ut.addEventListener("resize", fe), () => Ut.removeEventListener("resize", fe);
  }, U = [], e[19] = O, e[20] = U) : (O = e[19], U = e[20]), w7C(O, U);
  const j = E7C,
    $ = "glass-f1vpex glass-ccbpao glass-oex33d glass-1ih835e glass-1rzsz3d glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-1043rbw glass-e8b6fs glass-1wd3ewq glass-78zum5 glass-dt5ytf glass-1dmywv1 glass-vv7f4i glass-b3r6kr glass-ixxii4 glass-1cvmir6 glass-hs3f83",
    H = "Chat Switch Trace",
    W = "chat-switch-trace-dev-tools",
    z = "region";
  let K;
  e[21] !== h.x || e[22] !== h.y ? (K = {
    left: h.x,
    top: h.y
  }, e[21] = h.x, e[22] = h.y, e[23] = K) : K = e[23];
  let G;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (G = oht("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-pkkfsy glass-euugli",
    children: [lq($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: "pulse",
      size: "sm",
      variant: "outline"
    }), lq(Jt, {
      as: "h2",
      size: "sm",
      truncate: !0,
      weight: "semibold",
      children: "Chat Switch Trace"
    })]
  }), e[24] = G) : G = e[24];
  const Y = o.length === 0;
  let Q;
  e[25] !== i || e[26] !== o ? (Q = () => {
    o.length !== 0 && i(o);
  }, e[25] = i, e[26] = o, e[27] = Q) : Q = e[27];
  let X;
  e[28] !== Y || e[29] !== Q ? (X = lq(co, {
    "aria-label": "Copy chat switch dump",
    disabled: Y,
    icon: "copy",
    onClick: Q,
    size: "sm",
    rounded: !0,
    variant: "secondary"
  }), e[28] = Y, e[29] = Q, e[30] = X) : X = e[30];
  let ee;
  e[31] !== n ? (ee = lq(co, {
    "aria-label": "Close",
    icon: "close",
    onClick: n,
    size: "sm",
    rounded: !0,
    variant: "secondary"
  }), e[31] = n, e[32] = ee) : ee = e[32];
  let te;
  e[33] !== X || e[34] !== ee ? (te = oht("div", {
    className: "glass-6s0dn4 glass-17fyfba glass-1q0q8m5 glass-so031l glass-1jm3nie glass-78zum5 glass-2lah0s glass-11twubx glass-1qughib glass-euugli glass-13ly8rp glass-16b7oty glass-1xlntvz glass-o7x2bt glass-5ve5x3 glass-87ps6o",
    onPointerCancel: N,
    onPointerDown: I,
    onPointerMove: P,
    onPointerUp: N,
    children: [G, oht("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-137clkk",
      children: [X, ee]
    })]
  }), e[33] = X, e[34] = ee, e[35] = te) : te = e[35];
  const ie = "glass-1odjw0f glass-oyc9vk glass-16b7oty glass-2lprc glass-o7x2bt";
  let re;
  e[36] !== S.color || e[37] !== S.label ? (re = lq(Jt, {
    color: S.color,
    size: "sm",
    weight: "semibold",
    children: S.label
  }), e[36] = S.color, e[37] = S.label, e[38] = re) : re = e[38];
  let se;
  e[39] !== b || e[40] !== g || e[41] !== r.elapsedMs || e[42] !== r.kind || e[43] !== r.progress ? (se = Y4s.map((fe, be) => {
    const ge = be <= b;
    let _e;
    return fe.id === "trace-started" ? _e = r.kind === "trace-started" || r.kind === "ended" && r.progress.kind === "trace-started" ? r.elapsedMs : void 0 : fe.id === "shell-presented" && g !== void 0 && g.kind !== "trace-started" ? _e = g.shellPresentedMs : fe.id === "visible-content-ready" && (g?.kind === "visible-content-ready" || g?.kind === "transcript-settled") ? _e = g.visibleContentReadyMs : fe.id === "transcript-settled" && g?.kind === "transcript-settled" && (_e = g.settledMs), oht("div", {
      className: "glass-6s0dn4 glass-rvj5dj glass-pkkfsy glass-r6q13w glass-euugli",
      children: [lq(Jt, {
        "aria-hidden": !0,
        color: ge ? "green" : "quaternary",
        size: "xs",
        children: ge ? "\u2713" : "\u2013"
      }), lq(Jt, {
        color: ge ? "primary" : "tertiary",
        size: "xs",
        children: fe.label
      }), lq(Jt, {
        color: "secondary",
        numeric: !0,
        size: "xs",
        children: _e === void 0 ? "" : `+${_e.toLocaleString()} ms`
      })]
    }, fe.id);
  }), e[39] = b, e[40] = g, e[41] = r.elapsedMs, e[42] = r.kind, e[43] = r.progress, e[44] = se) : se = e[44];
  let oe;
  e[45] !== se ? (oe = lq("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1e66mq1",
    children: se
  }), e[45] = se, e[46] = oe) : oe = e[46];
  const le = [["Named phases", l], ["Cloud attach (parallel)", c]].map(M7C);
  let ce;
  e[47] !== o ? (ce = o.length === 0 ? null : lq("pre", {
    "data-chat-switch-phase-dump": !0,
    hidden: !0,
    children: o
  }), e[47] = o, e[48] = ce) : ce = e[48];
  let ae;
  e[49] !== w ? (ae = w.length === 0 ? null : lq("div", {
    className: "glass-1aeic0j glass-13fuv20 glass-178xt8z glass-78zum5 glass-dt5ytf glass-11twubx glass-6wyluh glass-oyc9vk",
    children: w.map(P7C)
  }), e[49] = w, e[50] = ae) : ae = e[50];
  let de;
  e[51] !== re || e[52] !== oe || e[53] !== le || e[54] !== ce || e[55] !== ae ? (de = oht("div", {
    className: ie,
    children: [re, oe, le, ce, ae]
  }), e[51] = re, e[52] = oe, e[53] = le, e[54] = ce, e[55] = ae, e[56] = de) : de = e[56];
  let ue;
  e[57] === Symbol.for("react.memo_cache_sentinel") ? (ue = lq("footer", {
    className: "glass-59yu97 glass-1aeic0j glass-13fuv20 glass-178xt8z glass-uve7l6 glass-16b7oty glass-1rgtt3y glass-o7x2bt",
    children: lq(Jt, {
      color: "tertiary",
      size: "xs",
      children: "Copy dump is the later Datadog payload. Scrape window.__glassChatSwitchDump()."
    })
  }), e[57] = ue) : ue = e[57];
  let pe;
  e[58] !== K || e[59] !== te || e[60] !== de ? (pe = oht("div", {
    className: $,
    "aria-label": H,
    "data-component": W,
    ref: u,
    role: z,
    style: K,
    children: [te, de, ue]
  }), e[58] = K, e[59] = te, e[60] = de, e[61] = pe) : pe = e[61];
  let me;
  return e[62] !== j || e[63] !== pe ? (me = j(pe, Ut.document.body), e[62] = j, e[63] = pe, e[64] = me) : me = e[64], me;
}
function P7C(t) {
  const {
    label: e,
    value: n
  } = t;
  return oht("div", {
    className: "glass-7a106z glass-rvj5dj glass-ehausa glass-1xh1ura",
    children: [lq(Jt, {
      color: "tertiary",
      size: "xs",
      children: e
    }), lq("div", {
      className: "glass-euugli glass-j0a0fe",
      children: lq(Jt, {
        color: "secondary",
        size: "xs",
        variant: e === "Agent" ? "code" : "default",
        children: n
      })
    })]
  }, e);
}
function M7C(t) {
  const [e, n] = t;
  return n.length === 0 ? null : oht("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1e66mq1",
    children: [lq(Jt, {
      color: "tertiary",
      size: "xs",
      weight: "semibold",
      children: e
    }), lq("div", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1e66mq1",
      children: n.map(D7C)
    })]
  }, e);
}
function D7C(t) {
  return oht("div", {
    "data-chat-switch-phase": t.id,
    "data-chat-switch-phase-status": t.status,
    className: "glass-6s0dn4 glass-rvj5dj glass-pkkfsy glass-r6q13w glass-euugli",
    children: [lq(Jt, {
      "aria-hidden": !0,
      color: t.status === "done" ? "green" : "quaternary",
      size: "xs",
      children: x7C(t)
    }), lq(Jt, {
      color: t.status === "done" ? "primary" : "tertiary",
      size: "xs",
      children: JFv[t.id]
    }), lq(Jt, {
      color: "secondary",
      numeric: !0,
      size: "xs",
      children: A7C(t)
    })]
  }, t.id);
}
function N7C() {
  return Dyc({
    x: Ut.innerWidth - Nyc - Am_,
    y: Math.round((Ut.innerHeight - Lyc) / 2)
  }, Nyc, Lyc);
}
function L7C(t) {
  return t.lane === "cloud_attach";
}
function O7C(t) {
  return t.lane === "critical";
}
var Nyc,
  Lyc,
  tnn,
  Am_,
  Y4s,
  Rm_,
  Pm_,
  F7C = L({
    "chat-switch-trace-dev-tools.react.js"() {
      "use strict";

      E(), Rt(), Ns(), o5n(), vKe(), Nyc = 360, Lyc = 360, tnn = 12, Am_ = 48, Y4s = [{
        id: "trace-started",
        label: "Trace started",
        color: "active"
      }, {
        id: "shell-presented",
        label: "Shell presented",
        color: "yellow"
      }, {
        id: "visible-content-ready",
        label: "Visible content ready",
        color: "green"
      }, {
        id: "transcript-settled",
        label: "Transcript settled",
        color: "green"
      }], Rm_ = {
        color: "secondary",
        label: "Waiting for a chat switch"
      }, Pm_ = [["Branch", "branch"], ["Agent Kind", "agent_kind"], ["Surface", "surface"], ["Present Size", "present_size"], ["Revisit", "revisit"]];
    }
  });
import { c as J4n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as B7C, lazy as nMt, Suspense as iMt, useContext as Oyc, useEffect as Mm_, useState as U7C, useSyncExternalStore as Dm_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as OR, Fragment as j7C, jsxs as $7C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wee() {
  const t = J4n(2),
    e = Oyc(GUi);
  if (!e) throw new Error("useGlassModal must be used within GlassModalProvider");
  let n;
  return t[0] !== e ? (n = {
    openModal: (i, r) => e.openModal(i, r),
    openPalette: i => e.openPalette(i),
    closeModal: i => e.closeModal(i),
    isOpen: i => e.isOpen(i),
    getProps: i => e.getProps(i),
    updateModalProps: (i, r) => e.updateModalProps(i, r),
    resetAll: () => e.resetAll()
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
function _re(t, e) {
  const n = t.get(e);
  if (l5n(n, e)) return n.props;
}
function Fyc() {
  const t = J4n(3),
    e = Oyc(GUi);
  if (!e) throw new Error("useGlassModalState must be used within GlassModalProvider");
  const [n, i] = U7C(H7C);
  let r, s;
  return t[0] !== e ? (r = () => e.subscribe(i), s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), Mm_(r, s), n;
}
function H7C() {
  return new Map();
}
function X4s(t) {
  const e = J4n(5),
    n = Oyc(GUi);
  if (!n) throw new Error("useGlassModalOpen must be used within GlassModalProvider");
  let i;
  e[0] !== n ? (i = a => n.subscribe(() => a()), e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  return e[2] !== t || e[3] !== n ? (s = () => n.isOpen(t), e[2] = t, e[3] = n, e[4] = s) : s = e[4], Dm_(r, s);
}
function Nm_(t) {
  const e = J4n(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = OR(GUi.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function Lm_(t) {
  const e = J4n(3),
    {
      children: n
    } = t,
    i = Qe(Nw);
  let r;
  return e[0] !== n || e[1] !== i ? (r = OR(Nm_, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}