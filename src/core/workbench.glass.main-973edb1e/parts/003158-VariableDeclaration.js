var bDc,
  Lee,
  n8T = L({
    "queue-tray.react.js"() {
      "use strict";

      E(), Rt(), nee(), nen(), qn(), Yi(), Sn(), Lt(), UO(), w4l(), E7g(), Bm(), pu(), Uk(), e7e(), cWi(), $Hi(), Ace(), e9n(), M7T(), O7T(), bDc = 3, Lee = {
        row: {
          kVAEAm: "glass-1n2onr6",
          kFalU9: "glass-5ve5x3",
          k1ekBW: "glass-19991ni",
          kIyJzY: "glass-gdialr",
          kAMwcw: "glass-wji4o3",
          kIr0Dl: "glass-1ahifba",
          kSiTet: "glass-1edla9o",
          "--ui-tray-row-cursor": "glass-18r5gzn",
          kWkggS: "glass-jbqb8w glass-711ztx glass-1hw6iuw glass-1h3ay25 glass-7aaul1 glass-5rt35y",
          kGVxlE: "glass-8fyr57",
          "--queue-drop-indicator-content": "glass-1qfruoj glass-83uq3f",
          "--queue-drop-indicator-top": "glass-j6hwws glass-db0bqi",
          "--queue-drop-indicator-bottom": "glass-17db1pg glass-8kohmo",
          kgeoSG: "glass-g91cfj",
          kEoFBp: "glass-1hmns74",
          k96MEf: "glass-lb2kah",
          k5Ofw7: "glass-cdcpfy",
          k75S9Q: "glass-17lbwiy",
          kLBHJ3: "glass-65nclm",
          kgzTxl: "glass-uuc98b",
          kPB484: "glass-1eypnu7",
          kLkRvE: "glass-183dqsu",
          km8f2m: "glass-kk1bqk",
          kxmVGU: "glass-12maryy",
          $$css: !0
        },
        rowDraggable: {
          "--ui-tray-row-cursor": "glass-1qcndu2 glass-1pnpt3r glass-18r5gzn",
          $$css: !0
        },
        rowDragActive: {
          "--ui-tray-row-cursor": "glass-skb9u5",
          $$css: !0
        },
        queueRowsPalette: {
          "--queue-highlighted-row-fill": "glass-1gjzdcw glass-1jkdf4g glass-ucmoci glass-1ckxpoh",
          "--queue-highlighted-row-actions-display": "glass-4x1ryh glass-1qwc17l glass-enuoh9 glass-1c0r2x",
          $$css: !0
        },
        focusedActionsRow: {
          kWkggS: "glass-jbqb8w glass-19hhm1b glass-1lbgnfd glass-1hw6iuw glass-5rt35y",
          $$css: !0
        },
        focusedActionsRowActions: {
          k1xSpc: "glass-1s85apg glass-1cajimc glass-11k0zk glass-1yfjyc4",
          $$css: !0
        },
        rowContent: {
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          $$css: !0
        },
        rowLabel: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kLWn49: "glass-x6cpbe",
          $$css: !0
        },
        sendKeyHint: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kLWn49: "glass-1ja60sm",
          khDVqt: "glass-uxw1ft",
          k33iCy: "glass-lshs6z glass-mcm8et",
          $$css: !0
        },
        startMultitaskingButton: {
          kzQI83: "glass-1c4vz4f",
          kmuXW: "glass-2lah0s",
          kCS8Yb: "glass-dl72j9",
          kwRFfy: "glass-yri2b",
          khDVqt: "glass-uxw1ft",
          $$css: !0
        }
      };
    }
  });
function i8T(t) {
  return t ? QG_ : XG_;
}
var XG_,
  QG_,
  r8T = L({
    "subscriptions-copy.js"() {
      "use strict";

      E(), Lt(), XG_ = {
        label: "Subscriptions",
        titleWord: {
          one: "Subscription",
          other: "Subscriptions"
        },
        pillNoun: D("glass.agentPanel.subscriptionsPill.noun", "Listening"),
        pillActionLabel: t => D("glass.agentPanel.subscriptionsPill.view", "View subscriptions ({0})", String(t)),
        emptyStatus: "No subscriptions yet",
        loadError: "Failed to load subscriptions",
        removeTooltip: "Remove Subscription",
        removeAriaLabel: t => `Remove subscription ${t}`,
        unknownActivity: "Subscription activity",
        sessionKindLabel: "Subscription event",
        moreAriaLabel: t => `Show ${t} more ${t === 1 ? "subscription" : "subscriptions"}`
      }, QG_ = {
        label: "Triggers",
        titleWord: {
          one: "Trigger",
          other: "Triggers"
        },
        pillNoun: D("glass.agentPanel.triggersPill.noun", "Triggers"),
        pillActionLabel: t => D("glass.agentPanel.triggersPill.view", "View triggers ({0})", String(t)),
        emptyStatus: "No triggers yet",
        loadError: "Failed to load triggers",
        removeTooltip: "Remove Trigger",
        removeAriaLabel: t => `Remove trigger: ${t}`,
        unknownActivity: "Trigger activity",
        sessionKindLabel: "Trigger",
        moreAriaLabel: t => `Show ${t} more ${t === 1 ? "trigger" : "triggers"}`
      };
    }
  });
import { c as s8T } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ZG_(t) {
  const e = s8T(2),
    i = yb(kyl, t === void 0 ? !0 : t);
  let r;
  return e[0] !== i ? (r = i8T(i), e[0] = i, e[1] = r) : r = e[1], r;
}
var JG_ = L({
  "use-subscriptions-copy.react.js"() {
    "use strict";

    E(), wyl(), r8T(), pu();
  }
});
import { c as o8T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as a8T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l8T(t) {
  const e = o8T(26),
    {
      count: n,
      expanded: i,
      onClick: r
    } = t,
    s = ZG_(n > 0);
  if (n === 0) return null;
  let o;
  e[0] !== s || e[1] !== n ? (o = s.pillActionLabel(n), e[0] = s, e[1] = n, e[2] = o) : o = e[2];
  const a = o;
  let l, c, u, d, h, p, f, g;
  e[3] !== a || e[4] !== s.pillNoun || e[5] !== n || e[6] !== i || e[7] !== r ? (c = Qwt({
    count: n,
    label: s.pillNoun
  }), l = qF, u = i, d = a, h = "glass-subscriptions-pill", p = r, f = i, g = Gnn(c.count), e[3] = a, e[4] = s.pillNoun, e[5] = n, e[6] = i, e[7] = r, e[8] = l, e[9] = c, e[10] = u, e[11] = d, e[12] = h, e[13] = p, e[14] = f, e[15] = g) : (l = e[8], c = e[9], u = e[10], d = e[11], h = e[12], p = e[13], f = e[14], g = e[15]);
  let _;
  return e[16] !== l || e[17] !== a || e[18] !== c.label || e[19] !== u || e[20] !== d || e[21] !== h || e[22] !== p || e[23] !== f || e[24] !== g ? (_ = a8T(l, {
    "aria-expanded": u,
    "aria-label": d,
    "data-component": h,
    onClick: p,
    selected: f,
    supplemental: g,
    title: a,
    children: c.label
  }), e[16] = l, e[17] = a, e[18] = c.label, e[19] = u, e[20] = d, e[21] = h, e[22] = p, e[23] = f, e[24] = g, e[25] = _) : _ = e[25], _;
}
var c8T = L({
  "subscriptions-pill.react.js"() {
    "use strict";

    E(), Rt(), JG_(), NMt(), bre();
  }
});
import { c as yDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as SDc, useSyncExternalStore as u8T } from "./react-runtime/react/esm-index-production.js";
function eq_(t, e) {
  return t.kind === "cloud" ? kDc(t) : [...kDc(t), e];
}
function kDc(t) {
  return [eHs, t.kind, k$s(t).trim()];
}
function J$s(t) {
  ipt.invalidateQueries({
    queryKey: kDc(t)
  });
}
function d8T() {
  ipt.removeQueries({
    queryKey: [eHs, "local"]
  });
}
function h8T(t) {
  return t.kind === "cloud" ? new nes({
    bcId: t.bcId
  }) : new nes({
    conversationId: t.conversationId
  });
}
function p8T(t, e) {
  return t.kind === "cloud" ? new ies({
    bcId: t.bcId,
    subscriptionId: e
  }) : new ies({
    conversationId: t.conversationId,
    subscriptionId: e
  });
}
function tq_() {
  const t = yDc(4),
    e = jh(ts);
  let n;
  t[0] !== e ? (n = o => {
    if (e === void 0) return m8T;
    const a = e.onDidChangeAccessToken(o);
    return () => a.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e?.getCurrentAuthId() ?? "", t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return u8T(i, s, s);
}
function m8T() {}
function nq_(t) {
  const e = yDc(34),
    {
      scope: n,
      enabled: i
    } = t,
    r = n?.kind;
  let s;
  e[0] !== n ? (s = n === void 0 ? "" : k$s(n).trim(), e[0] = n, e[1] = s) : s = e[1];
  const o = s,
    a = jh(Ql),
    l = jh(BC),
    c = jh(ten),
    u = tq_();
  let d, h;
  e[2] !== c ? (d = () => {
    if (c === void 0) return;
    const N = c.onDidChangeSubscriptions(v8T);
    return () => N.dispose();
  }, h = [c], e[2] = c, e[3] = d, e[4] = h) : (d = e[3], h = e[4]), SDc(d, h);
  const p = i && r !== void 0 && o !== "" && a !== void 0;
  let f, g;
  e[5] !== l || e[6] !== p || e[7] !== o || e[8] !== r ? (f = () => {
    if (!p || r !== "cloud" || l === void 0) return;
    const N = l.onDidChangeAgentEventSubscriptions(O => {
      O.agentId === o && J$s({
        kind: "cloud",
        bcId: o
      });
    });
    return () => N.dispose();
  }, g = [l, p, o, r], e[5] = l, e[6] = p, e[7] = o, e[8] = r, e[9] = f, e[10] = g) : (f = e[9], g = e[10]), SDc(f, g);
  let _, b;
  e[11] !== c || e[12] !== p || e[13] !== o || e[14] !== r ? (_ = () => {
    if (!p || r !== "local" || c === void 0) return;
    const N = c.onDidChangeSubscriptions(O => {
      O.reason !== "cleared" && O.conversationId === o && J$s({
        kind: "local",
        conversationId: o
      });
    });
    return () => N.dispose();
  }, b = [c, p, o, r], e[11] = c, e[12] = p, e[13] = o, e[14] = r, e[15] = _, e[16] = b) : (_ = e[15], b = e[16]), SDc(_, b);
  let y;
  e[17] !== u || e[18] !== n ? (y = n === void 0 ? wDc : eq_(n, u), e[17] = u, e[18] = n, e[19] = y) : y = e[19];
  let S;
  e[20] !== a || e[21] !== n ? (S = async N => {
    const {
      signal: O
    } = N;
    return a === void 0 || n === void 0 ? [] : (await (await a.backgroundComposerClient()).listEventSubscriptions(h8T(n), {
      signal: O
    })).subscriptions;
  }, e[20] = a, e[21] = n, e[22] = S) : S = e[22];
  let k;
  e[23] !== p || e[24] !== y || e[25] !== S ? (k = {
    queryKey: y,
    enabled: p,
    refetchInterval: g8T,
    refetchOnWindowFocus: f8T,
    queryFn: S
  }, e[23] = p, e[24] = y, e[25] = S, e[26] = k) : k = e[26];
  const w = em(k, ipt),
    T = Tvs() ?? w.dataUpdatedAt,
    I = w.data;
  let A;
  e[27] !== I || e[28] !== T ? (A = I?.filter(N => N.expiresAtMs === 0 || N.expiresAtMs > T), e[27] = I, e[28] = T, e[29] = A) : A = e[29];
  const P = A;
  let M;
  return e[30] !== w.isError || e[31] !== w.isLoading || e[32] !== P ? (M = {
    subscriptions: P,
    isError: w.isError,
    isLoading: w.isLoading
  }, e[30] = w.isError, e[31] = w.isLoading, e[32] = P, e[33] = M) : M = e[33], M;
}
function f8T(t) {
  return (t.state.data?.length ?? 0) > 0;
}
function g8T(t) {
  return (t.state.data?.length ?? 0) > 0 ? iq_ : !1;
}
function v8T(t) {
  t.reason === "cleared" && d8T();
}
function _8T(t) {
  return nq_(t).subscriptions?.length;
}
function b8T(t) {
  const e = yDc(22),
    {
      scope: n
    } = t,
    i = jh(Ql),
    r = jh(ten),
    s = tq_();
  let o;
  e[0] !== s || e[1] !== n ? (o = n === void 0 ? wDc : eq_(n, s), e[0] = s, e[1] = n, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== i || e[4] !== n ? (l = async y => {
    if (n === void 0) return;
    if (i === void 0) throw new Error("AI service unavailable");
    await (await i.backgroundComposerClient()).closeEventSubscription(p8T(n, y));
  }, e[3] = i, e[4] = n, e[5] = l) : l = e[5];
  let c, u;
  e[6] !== a ? (c = async y => {
    await ipt.cancelQueries({
      queryKey: a
    });
    const S = ipt.getQueryData(a);
    return ipt.setQueryData(a, k => k?.filter(w => w.subscriptionId !== y)), {
      previous: S
    };
  }, u = (y, S, k) => {
    k?.previous !== void 0 && ipt.setQueryData(a, k.previous);
  }, e[6] = a, e[7] = c, e[8] = u) : (c = e[7], u = e[8]);
  let d;
  e[9] !== r || e[10] !== n ? (d = () => {
    n !== void 0 && (J$s(n), n.kind === "local" && r?.announceSubscriptionsChanged(n.conversationId));
  }, e[9] = r, e[10] = n, e[11] = d) : d = e[11];
  let h;
  e[12] !== l || e[13] !== c || e[14] !== u || e[15] !== d ? (h = {
    mutationFn: l,
    onMutate: c,
    onError: u,
    onSettled: d
  }, e[12] = l, e[13] = c, e[14] = u, e[15] = d, e[16] = h) : h = e[16];
  const f = _T(h, ipt).mutate;
  let g;
  e[17] !== f || e[18] !== n ? (g = y => {
    n !== void 0 && f(y);
  }, e[17] = f, e[18] = n, e[19] = g) : g = e[19];
  const _ = g;
  let b;
  return e[20] !== _ ? (b = {
    close: _
  }, e[20] = _, e[21] = b) : b = e[21], b;
}
var ipt,
  iq_,
  eHs,
  wDc,
  rq_ = L({
    "use-event-subscriptions.react.js"() {
      "use strict";

      E(), xh(), Hu(), p6n(), vT(), jc(), pf(), Rs(), SMc(), MP(), Yn(), ipt = new ece({
        defaultOptions: {
          queries: {
            retry: rS(2),
            staleTime: 3e4
          }
        }
      }), iq_ = 5 * 6e4, eHs = "glass-event-subscriptions", wDc = [eHs, "none", ""];
    }
  });
import { c as CDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as y8T, useRef as sq_, useState as oq_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as b1e, jsxs as xWi, Fragment as tHs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S8T(t) {
  const e = CDc(19),
    {
      action: n,
      hasTarget: i,
      sentence: r,
      tail: s
    } = t,
    o = sq_(null),
    a = sq_(null),
    [l, c] = oq_(0),
    [u, d] = oq_(!1);
  let h, p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    const w = o.current,
      T = a.current,
      I = T?.parentElement;
    if (!T || !w || !I) return;
    const A = () => {
      const M = Math.min(lq_, w.scrollWidth);
      c(M), d(T.scrollWidth + M + 1 <= I.clientWidth);
    };
    A();
    const P = new (Qr(I).ResizeObserver)(A);
    return P.observe(I), P.observe(T), P.observe(w), () => P.disconnect();
  }, p = [], e[0] = h, e[1] = p) : (h = e[0], p = e[1]), y8T(h, p);
  let f;
  e[2] !== r ? (f = b1e(to, {
    title: r
  }), e[2] = r, e[3] = f) : f = e[3];
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    0: {
      className: "glass-rvj5dj glass-13awslt glass-1mt1orb glass-euugli"
    },
    1: {
      className: "glass-78zum5 glass-euugli"
    }
  }, e[4] = g) : g = e[4];
  const _ = g[!!u << 0];
  let b;
  e[5] !== n ? (b = b1e(Jt, {
    ref: o,
    as: "span",
    color: "primary",
    rootStyle: nHs.action,
    size: "inherit",
    truncate: !0,
    children: n
  }), e[5] = n, e[6] = b) : b = e[6];
  let y;
  e[7] !== l || e[8] !== i || e[9] !== u || e[10] !== s ? (y = i ? b1e("span", {
    ref: a,
    ...Ma(nHs.target, u && nHs.wholeTarget(l)),
    children: s
  }) : null, e[7] = l, e[8] = i, e[9] = u, e[10] = s, e[11] = y) : y = e[11];
  let S;
  e[12] !== _ || e[13] !== b || e[14] !== y ? (S = xWi("span", {
    ..._,
    children: [b, y]
  }), e[12] = _, e[13] = b, e[14] = y, e[15] = S) : S = e[15];
  let k;
  return e[16] !== f || e[17] !== S ? (k = b1e(Cs, {
    content: f,
    maxWidth: 360,
    placement: "top",
    children: S
  }), e[16] = f, e[17] = S, e[18] = k) : k = e[18], k;
}
function k8T(t) {
  const e = CDc(17),
    {
      display: n
    } = t,
    {
      action: i,
      connective: r,
      object: s,
      fromEvents: o,
      sentence: a
    } = n;
  let l;
  e[0] !== r ? (l = r === void 0 ? null : xWi(tHs, {
    children: [" ", b1e(Jt, {
      as: "span",
      color: "secondary",
      size: "inherit",
      children: r
    })]
  }), e[0] = r, e[1] = l) : l = e[1];
  let c;
  e[2] !== s ? (c = s === void 0 ? null : xWi(tHs, {
    children: [" ", b1e(Jt, {
      as: "span",
      color: "primary",
      size: "inherit",
      children: s
    })]
  }), e[2] = s, e[3] = c) : c = e[3];
  let u;
  e[4] !== l || e[5] !== c ? (u = xWi(tHs, {
    children: [l, c]
  }), e[4] = l, e[5] = c, e[6] = u) : u = e[6];
  const d = u;
  if (o !== !0) {
    let f;
    e[7] !== i ? (f = b1e(Jt, {
      as: "span",
      color: "primary",
      size: "inherit",
      children: i
    }), e[7] = i, e[8] = f) : f = e[8];
    let g;
    return e[9] !== f || e[10] !== d ? (g = xWi(tHs, {
      children: [f, d]
    }), e[9] = f, e[10] = d, e[11] = g) : g = e[11], g;
  }
  const h = r !== void 0 || s !== void 0;
  let p;
  return e[12] !== i || e[13] !== a || e[14] !== h || e[15] !== d ? (p = b1e(S8T, {
    action: i,
    hasTarget: h,
    sentence: a,
    tail: d
  }, a), e[12] = i, e[13] = a, e[14] = h, e[15] = d, e[16] = p) : p = e[16], p;
}
function w8T(t) {
  const e = CDc(6),
    {
      source: n
    } = t;
  switch (n) {
    case "slack":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e(jjr, {
          "aria-hidden": !0,
          size: NCn,
          variant: "brand"
        }), e[0] = i) : i = e[0], i;
      }
    case "github":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e(Ajp, {
          "aria-hidden": !0,
          size: NCn,
          variant: "brand"
        }), e[1] = i) : i = e[1], i;
      }
    case "origin":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e(Fjr, {
          "aria-hidden": !0,
          size: NCn,
          title: ""
        }), e[2] = i) : i = e[2], i;
      }
    case "linear":
      {
        let i;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e(Bjr, {
          "aria-hidden": !0,
          size: NCn,
          variant: "brand"
        }), e[3] = i) : i = e[3], i;
      }
    case "timer":
      {
        let i;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e($t, {
          "aria-hidden": !0,
          name: "clock",
          size: "base"
        }), e[4] = i) : i = e[4], i;
      }
    case "unknown":
      {
        let i;
        return e[5] === Symbol.for("react.memo_cache_sentinel") ? (i = b1e($t, {
          "aria-hidden": !0,
          name: "bell",
          size: "base"
        }), e[5] = i) : i = e[5], i;
      }
    default:
      return n;
  }
}
var aq_,
  lq_,
  nHs,
  C8T = L({
    "subscription-row.react.js"() {
      "use strict";

      E(), Rt(), nf(), qn(), aq_ = {
        kmuXW: "glass-2lah0s",
        ks0D6T: "glass-f68679",
        $$css: !0
      }, lq_ = 48, nHs = {
        action: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        target: {
          k7Eaqz: "glass-euugli",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          kg5iWk: "glass-lyipyv",
          k8aIck: "glass-jlip5",
          kqG3fB: "glass-1qty7v1",
          $$css: !0
        },
        wholeTarget: t => [aq_, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc(100% - ${t}px)`)
        }]
      };
    }
  });
import { describeUtcCronSchedule as T8T } from "./workbench.anysphere-ui-automations.js";
function $U(t, e, n) {
  return {
    action: t,
    connective: e,
    object: n
  };
}
function E8T({
  action: t,
  connective: e,
  object: n
}) {
  return [t, e, n].filter(i => i !== void 0).join(" ");
}
function cq_(t) {
  return typeof t == "object" && t !== null ? t : void 0;
}
function uq_(t) {
  if (t === void 0 || t === "") return {};
  try {
    return cq_(JSON.parse(t)) ?? {};
  } catch {
    return {};
  }
}
function Bin(t) {
  return typeof t == "string" && t.trim() !== "" ? t.trim() : void 0;
}
function I8T(t) {
  return t.replace(/^github\.com\//i, "");
}
function x8T(t) {
  return t.startsWith("#") ? t : `#${t}`;
}
function dq_(t) {
  const e = (n, i) => `${n} ${i}${n === 1 ? "" : "s"}`;
  return t >= TDc ? e(Math.round(t / TDc), "day") : t >= sHs ? e(Math.round(t / sHs), "hour") : t >= rHs ? e(Math.round(t / rHs), "minute") : e(Math.max(1, Math.round(t)), "second");
}
function A8T(t) {
  const [e = "", n = ""] = t;
  return /^[A-Z]$/u.test(e) && !/^[A-Z]$/u.test(n) ? `${e.toLowerCase()}${t.slice(1)}` : t;
}
function iHs(t) {
  const e = t[0];
  return e !== void 0 && /^[a-z]$/u.test(e) ? `${e.toUpperCase()}${t.slice(1)}` : t;
}
function hq_(t) {
  if (typeof t != "string") return;
  const e = t.replace(/\s+/gu, " ").trim();
  return e ? A8T(e) : void 0;
}
function R8T(t) {
  const e = hq_(t)?.replace(/[-_]+/gu, " ").replace(/\s+/gu, " ").trim();
  if (!(e === void 0 || /^(?:scheduled\s+)?timer$|^subscription\s+timer$|^untitled(?:\s+timer)?$/iu.test(e))) return e.split(" ").map(n => vq_.get(n.toLowerCase()) ?? n).join(" ");
}
function P8T(t) {
  if (!(typeof t != "string" || /[\r\n]/u.test(t) || t.trim().length > gq_)) return hq_(t);
}
function M8T(t, e) {
  return e.startsWith("every day at ") ? t.replace(/^(?:daily|nightly)\s+/iu, "") : e.startsWith("on weekdays at ") ? t.replace(/^weekdays?\s+/iu, "") : /^on .+days at /u.test(e) ? t.replace(/^weekly\s+/iu, "") : /^every (?:hour|60 minutes|1 hour)\b/u.test(e) ? t.replace(/^hourly\s+/iu, "") : t;
}
function D8T(t) {
  const e = iHs(t),
    n = e.indexOf(" ");
  return n === -1 ? $U(e) : $U(e.slice(0, n), e.slice(n + 1));
}
function N8T(t, e) {
  const n = Bin(t.cron),
    i = typeof t.delaySeconds == "number" ? t.delaySeconds : void 0,
    r = n !== void 0 ? T8T(n, e) : i !== void 0 ? t.once === !0 ? `in ${dq_(i)}` : `every ${dq_(i)}` : void 0,
    s = R8T(t.name) ?? P8T(t.prompt);
  if (r === void 0) return $U(s === void 0 ? "Timer" : iHs(s), "on an unavailable schedule");
  if (s === void 0) return D8T(r);
  const o = M8T(s, r),
    a = iHs(o.trim() || s);
  return $U(a, r);
}
function pq_(t, e) {
  return e.mergeConflicts === !0 ? `${t} and merge conflicts` : t;
}
function L8T(t) {
  const e = t.at(-1) ?? "";
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} and ${e}` : e;
}
function mq_(t, e) {
  const n = cq_(t.events);
  if (n === void 0 || typeof n.merge != "boolean" || typeof n.conflicts != "boolean") return;
  const i = e.comments.get(n.comments),
    r = e.ci.get(n.ci);
  if (i === void 0 || r === void 0) return;
  const s = [i, r, n.conflicts ? "merge conflicts" : null].filter(o => o !== null);
  return s.length === 0 ? n.merge ? "Merge" : "No events" : iHs(L8T(s));
}
function fq_(t, e, n) {
  return t === void 0 ? n(e) : {
    ...n(t),
    fromEvents: !0
  };
}
function O8T({
  eventType: t,
  scope: e,
  args: n,
  metadata: i
}) {
  const r = Bin(n.repo),
    s = r === void 0 ? void 0 : I8T(r);
  if (t === "ci") {
    const o = Bin(n.branch);
    return o !== void 0 ? $U("CI runs", "on", o) : s === void 0 ? $U("CI runs") : $U("CI runs", "in", s);
  }
  if (e === "pr") {
    const o = typeof n.pullNumber == "number" ? `#${n.pullNumber}` : void 0;
    return fq_(mq_(i, _q_), pq_("Comments", i), a => o === void 0 ? $U(a, "on a pull request") : $U(a, "on", o));
  }
  if (e === "author") {
    const o = Bin(n.author);
    return o === void 0 ? $U("PR activity", "by an author") : $U("PR activity", "by", o);
  }
  return fq_(mq_(i, bq_), pq_("PR activity", i), o => s === void 0 ? $U(o) : $U(o, "in", s));
}
function F8T({
  eventType: t,
  scope: e,
  args: n,
  metadata: i
}) {
  const r = Bin(i.channelName),
    s = r === void 0 ? void 0 : x8T(r);
  if (t === "channel_created") {
    const o = Bin(i.channelNameContains) ?? Bin(n.channelNameContains);
    return o === void 0 ? $U("Channel created", "in Slack") : $U("Channel created", "matching", o);
  }
  return e === "thread" ? s === void 0 ? $U("Reply posted", "to a thread") : $U("Reply posted", "to a thread in", s) : s === void 0 ? $U("Message posted", "in a channel") : $U("Message posted", "in", s);
}
function B8T({
  eventType: t,
  scope: e
}) {
  const n = e === "issue" ? "on an issue" : e === "project" ? "in a project" : "in a team";
  return t === "comment" ? $U("Comment added", n) : e === "issue" ? $U("Issue updated") : $U("Issue created or updated", n);
}
function U8T(t, e, n, i, r) {
  const [s = "", o = "", a = ""] = t.split(":");
  return t === "cursor:timer" ? ["timer", N8T(e, r)] : s === "github" || s === "origin" ? [s, O8T({
    eventType: o,
    scope: a,
    args: e,
    metadata: n
  })] : s === "slack" ? ["slack", F8T({
    eventType: o,
    scope: a,
    args: e,
    metadata: n
  })] : s === "linear" ? ["linear", B8T({
    eventType: o,
    scope: a
  })] : ["unknown", $U(i.unknownActivity)];
}
function j8T(t, e, n = {}) {
  const [i, r] = U8T(t.subscriptionType, uq_(t.subscriptionArgsJson), uq_(t.subscriptionMetadataJson), e, n);
  return {
    subscriptionId: t.subscriptionId,
    source: i,
    ...r,
    sentence: E8T(r)
  };
}
var rHs,
  sHs,
  TDc,
  gq_,
  vq_,
  _q_,
  bq_,
  $8T = L({
    "subscription-row-display.js"() {
      "use strict";

      E(), rHs = 60, sHs = 60 * rHs, TDc = 24 * sHs, gq_ = 48, vq_ = new Map([["api", "API"], ["ci", "CI"], ["pr", "PR"]]), _q_ = {
        comments: new Map([["all", "Comments"], ["humans", "Comments from people"], ["off", null]]),
        ci: new Map([["all", "CI"], ["failures", "CI failures"], ["off", null]])
      }, bq_ = {
        comments: new Map([["all", "PR activity"], ["humans", "PR activity from people"], ["off", null]]),
        ci: new Map([["all", null], ["failures", null], ["off", null]])
      };
    }
  });
import { c as yq_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as J7e, jsxs as EDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function H8T({
  expiresAtMs: t,
  nowMs: e
}) {
  if (t <= 0) return;
  const n = Math.max(0, t - e);
  return `expires in ${dZt(e - n, e)}`;
}
function W8T(t) {
  const e = yq_(5),
    {
      label: n
    } = t;
  let i;
  e[0] !== n ? (i = J7e(Jt, {
    color: "tertiary",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== n || e[3] !== i ? (r = J7e(gi.Row, {
    "aria-label": n,
    disabled: !0,
    label: i,
    role: "status"
  }), e[2] = n, e[3] = i, e[4] = r) : r = e[4], r;
}
function G8T(t) {
  const e = yq_(27),
    {
      scope: n
    } = t,
    i = ZG_(),
    r = cN();
  let s;
  e[0] !== n ? (s = {
    scope: n,
    enabled: !0
  }, e[0] = n, e[1] = s) : s = e[1];
  const o = nq_(s);
  let a;
  e[2] !== n ? (a = {
    scope: n
  }, e[2] = n, e[3] = a) : a = e[3];
  const l = b8T(a),
    c = o.subscriptions;
  let u;
  c === void 0 ? o.isLoading ? u = Sq_ : o.isError && (u = i.loadError) : c.length === 0 && (u = i.emptyStatus);
  const d = c ?? [],
    h = j2c(d.length);
  let p;
  e[4] !== i.label || e[5] !== i.titleWord || e[6] !== c ? (p = c === void 0 ? i.label : _in(c.length, i.titleWord), e[4] = i.label, e[5] = i.titleWord, e[6] = c, e[7] = p) : p = e[7];
  const f = p,
    g = gi,
    _ = !1,
    b = f6s,
    y = !0;
  let S;
  e[8] !== f ? (S = J7e(gi.HeaderContent, {
    children: J7e(gi.HeaderTitle, {
      tone: "muted",
      children: f
    })
  }), e[8] = f, e[9] = S) : S = e[9];
  let k;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (k = J7e(gi.HeaderTrailing, {
    children: J7e(yEe, {})
  }), e[10] = k) : k = e[10];
  let w;
  e[11] !== S ? (w = EDc(gi.Header, {
    paddingBottom: !1,
    children: [S, k]
  }), e[11] = S, e[12] = w) : w = e[12];
  const T = gi,
    I = !0,
    A = u !== void 0 ? J7e(W8T, {
      label: u
    }) : d.slice(0, h.visibleCount).map(O => {
      const U = j8T(O, i),
        j = Math.max(O.lastDeliveredAtMs ?? 0, O.openTimeMs ?? 0),
        $ = j > 0 ? dZt(j, r) : void 0;
      return J7e(gi.Row, {
        "aria-label": U.sentence,
        description: H8T({
          expiresAtMs: O.expiresAtMs,
          nowMs: r
        }),
        descriptionColor: "tertiary",
        hoverActions: [{
          "aria-label": i.removeAriaLabel(U.sentence),
          icon: "trash",
          onClick: () => l.close(U.subscriptionId),
          tone: "tertiary",
          tooltip: i.removeTooltip,
          variant: "text"
        }],
        hoverActionsPlacement: "replace-meta",
        label: J7e(k8T, {
          display: U
        }),
        labelText: U.fromEvents === !0 ? void 0 : U.sentence,
        leading: J7e(w8T, {
          source: U.source
        }),
        meta: $
      }, U.subscriptionId);
    });
  let P;
  e[13] !== i || e[14] !== h || e[15] !== u ? (P = u === void 0 && h.nextPageCount > 0 ? J7e(Sjs, {
    ariaLabel: i.moreAriaLabel(h.nextPageCount),
    onShowMore: h.showMore,
    revealedCount: h.visibleCount
  }) : null, e[13] = i, e[14] = h, e[15] = u, e[16] = P) : P = e[16];
  let M;
  e[17] !== T.Rows || e[18] !== A || e[19] !== P ? (M = EDc(T.Rows, {
    navigable: I,
    children: [A, P]
  }), e[17] = T.Rows, e[18] = A, e[19] = P, e[20] = M) : M = e[20];
  let N;
  return e[21] !== i.label || e[22] !== w || e[23] !== M || e[24] !== g.Root || e[25] !== b ? (N = EDc(g.Root, {
    "aria-label": i.label,
    enableKeyboardNavigation: _,
    maxHeight: b,
    visible: y,
    children: [w, M]
  }), e[21] = i.label, e[22] = w, e[23] = M, e[24] = g.Root, e[25] = b, e[26] = N) : N = e[26], N;
}
var Sq_,
  q8T = L({
    "subscriptions-tray.react.js"() {
      "use strict";

      E(), Rt(), MP(), rq_(), JG_(), C8T(), $8T(), kjs(), hZt(), $Hi(), pFn(), Ace(), Sq_ = "Loading";
    }
  });
import { c as z8T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as AWi, jsxs as V8T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kq_(t) {
  const e = z8T(12),
    {
      "aria-label": n,
      children: i,
      onRemove: r
    } = t;
  let s;
  e[0] !== i ? (s = AWi(vl.Trigger, {
    children: i
  }), e[0] = i, e[1] = s) : s = e[1];
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = AWi($t, {
    name: "x"
  }), e[2] = o) : o = e[2];
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = D("glass.agentPanel.pill.remove", "Remove"), e[3] = a) : a = e[3];
  let l;
  e[4] !== r ? (l = AWi(vl.Section, {
    children: AWi(vl.Item, {
      leading: o,
      onSelect: r,
      children: a
    })
  }), e[4] = r, e[5] = l) : l = e[5];
  let c;
  e[6] !== n || e[7] !== l ? (c = AWi(vl.Content, {
    "aria-label": n,
    maxWidth: kI,
    minWidth: GM,
    children: l
  }), e[6] = n, e[7] = l, e[8] = c) : c = e[8];
  let u;
  return e[9] !== s || e[10] !== c ? (u = V8T(vl, {
    children: [s, c]
  }), e[9] = s, e[10] = c, e[11] = u) : u = e[11], u;
}
var wq_ = L({
  "pill-remove-context-menu.react.js"() {
    "use strict";

    E(), Rt(), Lt(), Xx();
  }
});
import { c as K8T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as IDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y8T(t) {
  const e = K8T(14),
    {
      agentReference: n,
      agentWorkspace: i,
      expanded: r,
      onToggle: s
    } = t;
  let o;
  e[0] !== n || e[1] !== i ? (o = {
    agentReference: n,
    agentWorkspace: i
  }, e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  const {
    activeCanvas: a,
    clearActiveCanvas: l
  } = JPc(o);
  if (!a) return null;
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = D("glass.agentPanel.canvasPreview.actions", "Canvas actions"), e[3] = c) : c = e[3];
  let u;
  e[4] !== a.path ? (u = oit(a.path), e[4] = a.path, e[5] = u) : u = e[5];
  let d;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = IDc("span", {
    children: D("glass.agentPanel.canvasPreview.anchor", "Canvas")
  }), e[6] = d) : d = e[6];
  let h;
  e[7] !== r || e[8] !== s || e[9] !== u ? (h = IDc(qF, {
    "aria-expanded": r,
    "data-component": "glass-canvas-pill",
    onClick: s,
    selected: r,
    title: u,
    children: d
  }), e[7] = r, e[8] = s, e[9] = u, e[10] = h) : h = e[10];
  let p;
  return e[11] !== l || e[12] !== h ? (p = IDc(kq_, {
    "aria-label": c,
    onRemove: l,
    children: h
  }), e[11] = l, e[12] = h, e[13] = p) : p = e[13], p;
}
var X8T = L({
  "canvas-preview-pill.react.js"() {
    "use strict";

    E(), Lt(), ID(), eMc(), bre(), wq_();
  }
});
function Q8T(t) {
  if (!t || typeof t != "object") return !1;
  const e = t;
  return e.type === "cursor-canvas-preview-resize" && typeof e.height == "number" && typeof e.width == "number";
}
function Z8T(t) {
  return Math.max(0, t) * xDc >= Tq_;
}
function J8T(t, e) {
  return t <= 0 || e <= 0 ? xDc : Math.min(Aq_, Math.max(xq_, e / t));
}
var Cq_,
  Tq_,
  Eq_,
  Iq_,
  xq_,
  Aq_,
  xDc,
  eUT = L({
    "canvasPreview.js"() {
      "use strict";

      E(), Cq_ = 168, Tq_ = 24, Eq_ = 1e4, Iq_ = 3e4, xq_ = .5, Aq_ = 1.5, xDc = .6;
    }
  });
import { c as tUT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as RWi, useRef as ADc, useState as Uin } from "./react-runtime/react/esm-index-production.js";
import { jsx as R3e, jsxs as Rq_ } from "./react-runtime/react/esm-jsx-runtime-production.js";