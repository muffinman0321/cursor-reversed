import { jsx as YSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XSS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QSS({
  pill: t,
  size: e,
  variant: n
}) {
  return [A2e.base, e === "sm" ? A2e.sizeSm : A2e.sizeMd, t ? [A2e.pill, e === "sm" ? A2e.pillSizeSm : A2e.pillSizeMd] : null, $jr(n)];
}
function $jr(t) {
  switch (t) {
    case "accent":
      return A2e.variantAccent;
    case "neutral":
      return A2e.variantNeutral;
    case "success":
      return A2e.variantSuccess;
    case "warn":
      return A2e.variantWarn;
    case "danger":
      return A2e.variantDanger;
  }
}
function EB(t) {
  const e = XSS(24);
  let n, i, r, s, o, a, l, c;
  e[0] !== t ? ({
    children: n,
    variant: o,
    size: a,
    pill: l,
    as: c,
    className: i,
    style: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8]);
  const u = o === void 0 ? "neutral" : o,
    d = a === void 0 ? "md" : a,
    h = l === void 0 ? !1 : l,
    p = c === void 0 ? "span" : c;
  let f;
  e[9] !== i || e[10] !== h || e[11] !== d || e[12] !== s || e[13] !== u ? (f = yr({
    rootClass: "ui-status-badge",
    stylexStyles: QSS({
      pill: h,
      size: d,
      variant: u
    }),
    className: i,
    style: s
  }), e[9] = i, e[10] = h, e[11] = d, e[12] = s, e[13] = u, e[14] = f) : f = e[14];
  const g = f,
    _ = h || void 0;
  let b;
  return e[15] !== p || e[16] !== n || e[17] !== r || e[18] !== g.className || e[19] !== g.style || e[20] !== d || e[21] !== _ || e[22] !== u ? (b = YSS(p, {
    className: g.className,
    style: g.style,
    "data-variant": u,
    "data-size": d,
    "data-pill": _,
    ...r,
    children: n
  }), e[15] = p, e[16] = n, e[17] = r, e[18] = g.className, e[19] = g.style, e[20] = d, e[21] = _, e[22] = u, e[23] = b) : b = e[23], b;
}
var A2e,
  Hjr = L({
    "Badge.js"() {
      "use strict";

      E(), Zu(), A2e = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          khDVqt: "ui-uxw1ft",
          kMv6JI: "ui-1acoasx",
          krdFHd: "ui-1bi1pm6",
          kfmiAY: "ui-4ao1vk",
          kT0f0o: "ui-cwn6ta",
          kVL7Gh: "ui-42qtjs",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        sizeSm: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-1hcev8z",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-149t747",
          $$css: !0
        },
        sizeMd: {
          kLKAdn: "ui-493x5y",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-b6dno7",
          kZCmMZ: "ui-tw3t59",
          $$css: !0
        },
        pill: {
          krdFHd: "ui-inloh",
          kfmiAY: "ui-zbf5sq",
          kT0f0o: "ui-jpqjuy",
          kVL7Gh: "ui-mzb00y",
          $$css: !0
        },
        pillSizeSm: {
          kLKAdn: "ui-493x5y",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-b6dno7",
          kZCmMZ: "ui-22095l",
          $$css: !0
        },
        pillSizeMd: {
          kLKAdn: "ui-5pb957",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-1mmyrcj",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        },
        variantAccent: {
          kMwMTN: "ui-kbann2",
          kWkggS: "ui-gsjhps",
          $$css: !0
        },
        variantNeutral: {
          kMwMTN: "ui-19aaqeu",
          kWkggS: "ui-i07v4r",
          $$css: !0
        },
        variantSuccess: {
          kMwMTN: "ui-1w5rjie",
          kWkggS: "ui-18wk26n",
          $$css: !0
        },
        variantWarn: {
          kMwMTN: "ui-1izesbo",
          kWkggS: "ui-t9f1jb",
          $$css: !0
        },
        variantDanger: {
          kMwMTN: "ui-1jh5svw",
          kWkggS: "ui-qhj6il",
          $$css: !0
        }
      };
    }
  });
import { jsx as kO, jsxs as TAa, Fragment as ZSS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as rwn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as JSS } from "./react-runtime/react/esm-index-production.js";
function _gp(t) {
  const e = /^(\S+)\[bot\](?:\s+(.*))?$/iu.exec(t);
  if (e !== null) return {
    displayName: e[1],
    rest: e[2] ?? ""
  };
}
function ekS(t) {
  const e = rwn(11),
    {
      headline: n
    } = t;
  let i;
  e[0] !== n ? (i = _gp(n), e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  if (r === void 0) return n;
  let s;
  e[2] !== r.displayName ? (s = kO("span", {
    children: r.displayName
  }), e[2] = r.displayName, e[3] = s) : s = e[3];
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = kO("span", {
    "data-testid": "subscription-event-bot-mark",
    ...yn($jr("neutral"), Wjr.botMark),
    children: "Bot"
  }), e[4] = o) : o = e[4];
  let a;
  e[5] !== r.rest ? (a = r.rest !== "" ? kO("span", {
    children: r.rest
  }) : null, e[5] = r.rest, e[6] = a) : a = e[6];
  let l;
  return e[7] !== s || e[8] !== o || e[9] !== a ? (l = TAa("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx ui-euugli ui-193iq5w",
    children: [s, o, a]
  }), e[7] = s, e[8] = o, e[9] = a, e[10] = l) : l = e[10], l;
}
function tkS(t) {
  const e = _gp(t);
  return e === void 0 ? `Open ${t}` : e.rest !== "" ? `Open ${e.displayName} Bot ${e.rest}` : `Open ${e.displayName} Bot`;
}
function nkS(t) {
  const e = /^#\d+\s+([a-z][a-z_ ]*)$/u.exec(t)?.[1]?.replace(/_/gu, " ");
  if (e !== void 0) switch (e) {
    case "opened":
    case "reopened":
    case "ready for review":
      return {
        name: "git-pull-request",
        color: "git-added"
      };
    case "merged":
      return {
        name: "git-merge",
        color: "purple"
      };
    case "closed":
      return {
        name: "git-pull-request-closed",
        color: "git-removed"
      };
    default:
      return;
  }
  const n = /^review\s*\(([^)]+)\)/iu.exec(t)?.[1]?.trim().toLowerCase();
  if (n === "approve" || n === "approved") return {
    name: "check-circle",
    color: "success"
  };
  if (n === "request_changes" || n === "changes_requested") return {
    name: "x-circle",
    color: "red"
  };
  if (/\b(?:commented on|reviewed)\s+#\d+/iu.test(t) || /^(?:review(?:\s+comment)?|comment)\b/iu.test(t)) return {
    name: "comment-discussion"
  };
  if (/^ci failure\b/iu.test(t)) return {
    name: "x-circle",
    color: "red"
  };
}
function bgp(t) {
  const e = rwn(5),
    {
      source: n
    } = t;
  switch (n) {
    case "github":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = kO($t, {
          "aria-hidden": !0,
          color: "tertiary",
          name: "github",
          size: "sm"
        }), e[0] = i) : i = e[0], i;
      }
    case "origin":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = kO(Fjr, {
          "aria-hidden": !0,
          size: "0.75rem",
          title: "",
          className: "ui-1lbmi28"
        }), e[1] = i) : i = e[1], i;
      }
    case "linear":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = kO(Bjr, {
          "aria-hidden": !0,
          size: "0.75rem",
          variant: "brand"
        }), e[2] = i) : i = e[2], i;
      }
    case "slack":
      {
        let i;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (i = kO(jjr, {
          "aria-hidden": !0,
          size: "0.75rem",
          variant: "brand"
        }), e[3] = i) : i = e[3], i;
      }
    case "subscription":
    case void 0:
      {
        let i;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (i = kO($t, {
          "aria-hidden": !0,
          color: "tertiary",
          name: "bell",
          size: "sm"
        }), e[4] = i) : i = e[4], i;
      }
    default:
      return n;
  }
}
function ikS(t) {
  const e = rwn(7),
    {
      source: n,
      headline: i
    } = t;
  if (n === "github" || n === "origin") {
    let s;
    e[0] !== i ? (s = nkS(i), e[0] = i, e[1] = s) : s = e[1];
    const o = s;
    if (o !== void 0) {
      const a = o.color ?? "tertiary";
      let l;
      return e[2] !== o.name || e[3] !== a ? (l = kO($t, {
        "aria-hidden": !0,
        color: a,
        name: o.name,
        size: "sm"
      }), e[2] = o.name, e[3] = a, e[4] = l) : l = e[4], l;
    }
  }
  let r;
  return e[5] !== n ? (r = kO(bgp, {
    source: n
  }), e[5] = n, e[6] = r) : r = e[6], r;
}
function ygp(t) {
  const e = rwn(29),
    {
      event: n
    } = t;
  let i;
  e[0] !== n.headline ? (i = n.headline.trim() || "Subscription event", e[0] = n.headline, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== n.detail ? (s = n.detail?.trim() || void 0, e[2] = n.detail, e[3] = s) : s = e[3];
  const o = s,
    a = n.onOpen !== void 0;
  let l;
  e[4] !== n.source || e[5] !== r ? (l = kO("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s ui-8nignz",
    children: kO(ikS, {
      headline: r,
      source: n.source
    })
  }), e[4] = n.source, e[5] = r, e[6] = l) : l = e[6];
  let c;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-2lah0s ui-4b2ntj ui-20ajya"
    },
    2: {
      className: "ui-2lah0s ui-4b2ntj ui-20ajya ui-1f1oiij"
    },
    1: {
      className: "ui-4b2ntj ui-20ajya ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv"
    },
    3: {
      className: "ui-4b2ntj ui-20ajya ui-1f1oiij ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv"
    }
  }, e[7] = c) : c = e[7];
  const u = c[(o !== void 0) << 1 | (o === void 0) << 0];
  let d;
  e[8] !== r ? (d = kO(ekS, {
    headline: r
  }), e[8] = r, e[9] = d) : d = e[9];
  let h;
  e[10] !== u || e[11] !== d ? (h = kO("span", {
    ...u,
    children: d
  }), e[10] = u, e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] !== o ? (p = o !== void 0 ? kO("span", {
    className: "ui-1lliihq ui-s83m0k ui-euugli ui-1e4uaio ui-6ikm8r ui-10wlt62 ui-lyipyv",
    children: o
  }) : null, e[13] = o, e[14] = p) : p = e[14];
  let f;
  e[15] !== l || e[16] !== h || e[17] !== p ? (f = TAa(ZSS, {
    children: [l, h, p]
  }), e[15] = l, e[16] = h, e[17] = p, e[18] = f) : f = e[18];
  const g = f;
  if (a) {
    const b = n.onOpen,
      y = n.onContextMenu;
    let S;
    e[19] !== r ? (S = tkS(r), e[19] = r, e[20] = S) : S = e[20];
    let k;
    return e[21] !== g || e[22] !== n.onContextMenu || e[23] !== n.onOpen || e[24] !== S ? (k = kO("button", {
      type: "button",
      onClick: b,
      onContextMenu: y,
      "aria-label": S,
      "data-testid": "subscription-event",
      className: "ui-78zum5 ui-6s0dn4 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8 ui-hwpfco ui-1bcdmom ui-1hx0egp ui-jyslct ui-jbqb8w ui-ng3xce ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-jb2p0i ui-1pd3egz ui-1heor9g ui-dpxx8g ui-1ypdohk",
      children: g
    }), e[21] = g, e[22] = n.onContextMenu, e[23] = n.onOpen, e[24] = S, e[25] = k) : k = e[25], k;
  }
  let _;
  return e[26] !== g || e[27] !== n.onContextMenu ? (_ = kO("div", {
    "data-testid": "subscription-event",
    onContextMenu: n.onContextMenu,
    className: "ui-78zum5 ui-6s0dn4 ui-euugli ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8 ui-hwpfco ui-1bcdmom ui-1hx0egp",
    children: g
  }), e[26] = g, e[27] = n.onContextMenu, e[28] = _) : _ = e[28], _;
}
function rkS(t) {
  const e = rwn(13),
    {
      events: n
    } = t;
  let i;
  e[0] !== n ? (i = new Set(n.map(okS)), e[0] = n, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = [...i], e[2] = i, e[3] = r) : r = e[3];
  const s = r;
  let o;
  e[4] !== s ? (o = kO("span", {
    className: "ui-3nfvp2 ui-1q0g3np ui-6s0dn4 ui-2lah0s ui-11twubx",
    "aria-hidden": !0,
    children: s.map(skS)
  }), e[4] = s, e[5] = o) : o = e[5];
  let a;
  e[6] !== n ? (a = akS(n), e[6] = n, e[7] = a) : a = e[7];
  let l;
  e[8] !== a ? (l = kO("span", {
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv",
    children: a
  }), e[8] = a, e[9] = l) : l = e[9];
  let c;
  return e[10] !== o || e[11] !== l ? (c = TAa("span", {
    className: "ui-78zum5 ui-1q0g3np ui-6s0dn4 ui-euugli ui-1ns6icm",
    children: [o, l]
  }), e[10] = o, e[11] = l, e[12] = c) : c = e[12], c;
}
function skS(t) {
  return kO("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-14ju556 ui-1urst0s",
    children: kO(bgp, {
      source: t
    })
  }, t ?? "unknown");
}
function okS(t) {
  return t.source;
}
function akS(t) {
  if (new Set(t.map(n => n.source)).size === 1) switch (t[0].source) {
    case "github":
      return `${t.length} GitHub events`;
    case "linear":
      return `${t.length} Linear events`;
    case "origin":
      return `${t.length} Origin events`;
    case "slack":
      return `${t.length} Slack events`;
    case "subscription":
    case void 0:
      break;
  }
  return `${t.length} events`;
}
function EAa(t) {
  const e = rwn(17),
    {
      events: n
    } = t,
    {
      onBeforeTranscriptDisclosureChange: i
    } = VI(),
    [r, s] = JSS(!1);
  if (n.length === 0) return null;
  if (n.length === 1) {
    let p;
    return e[0] !== n[0] ? (p = kO(ygp, {
      event: n[0]
    }), e[0] = n[0], e[1] = p) : p = e[1], p;
  }
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = yn(V5e.root, Wjr.instantCollapse), e[2] = o) : o = e[2];
  let a;
  e[3] !== n ? (a = kO(rkS, {
    events: n
  }), e[3] = n, e[4] = a) : a = e[4];
  let l;
  e[5] !== i ? (l = p => {
    i?.(), s(p);
  }, e[5] = i, e[6] = l) : l = e[6];
  let c;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (c = yn(V5e.content, Wjr.tightStack), e[7] = c) : c = e[7];
  let u;
  e[8] !== n ? (u = n.map(lkS), e[8] = n, e[9] = u) : u = e[9];
  let d;
  e[10] !== u ? (d = kO("div", {
    ...c,
    children: u
  }), e[10] = u, e[11] = d) : d = e[11];
  let h;
  return e[12] !== r || e[13] !== a || e[14] !== l || e[15] !== d ? (h = kO("div", {
    "data-testid": "subscription-events-group",
    ...o,
    children: kO("div", {
      className: "ui-step-group-header",
      children: kO(ZY, {
        action: "Received",
        className: "ui-step-group-collapsible",
        details: a,
        expandable: !0,
        open: r,
        onOpenChange: l,
        tabularNums: !0,
        tone: "muted",
        children: d
      })
    })
  }), e[12] = r, e[13] = a, e[14] = l, e[15] = d, e[16] = h) : h = e[16], h;
}
function lkS(t, e) {
  return kO(ygp, {
    event: t
  }, e);
}
var Wjr,
  Sgp = L({
    "AgentTranscriptSubscriptionEvents.js"() {
      "use strict";

      E(), Za(), mgp(), ggp(), vgp(), _xa(), yO(), Hjr(), xd(), pwe(), Wjr = {
        tightStack: {
          kOIVth: "ui-lwqa1o",
          $$css: !0
        },
        botMark: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1jg1sa",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1rplcre",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          khDVqt: "ui-uxw1ft",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        },
        instantCollapse: {
          kaUvHv: "ui-14tz7v1",
          knUCKd: "ui-f45s7j",
          $$css: !0
        }
      };
    }
  });
import { jsx as kgp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ckS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ukS(t, e) {
  return t.getFullYear() === e.getFullYear() && t.getMonth() === e.getMonth() && t.getDate() === e.getDate();
}
function wgp(t, e = {}) {
  const n = new Date(t),
    i = new Date(e.nowMs ?? Date.now()),
    r = e.locale,
    s = new Intl.DateTimeFormat(r, {
      hour: "numeric",
      minute: "2-digit"
    }).format(n);
  return ukS(n, i) ? `Today ${s}` : new Intl.DateTimeFormat(r, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(n);
}
function Cgp(t) {
  const e = ckS(4),
    {
      row: n
    } = t;
  let i;
  e[0] !== n.timestampMs ? (i = wgp(n.timestampMs), e[0] = n.timestampMs, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = kgp("div", {
    className: "ui-euugli ui-j9xw9b ui-9f619 ui-y3jwiz ui-2b8uid",
    children: kgp(Jt, {
      as: "span",
      color: "quaternary",
      size: "md",
      children: i
    })
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
var IAa,
  xAa = L({
    "AgentTranscriptTimeBoundary.js"() {
      "use strict";

      E(), Ob(), IAa = 26;
    }
  });
import { jsx as AAa, jsxs as Tgp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dkS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Egp() {
  const t = dkS(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = AAa("span", {
    "aria-hidden": "true",
    className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-jm9jq1 ui-124gn8i"
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = Tgp("div", {
    "data-component": "project-unread-divider",
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-euugli ui-e0p6wg ui-9f619 ui-f6zju3 ui-1xlntvz ui-87ps6o ui-kbann2",
    children: [e, Tgp(Jt, {
      as: "span",
      rootStyle: Igp.label,
      size: "sm",
      children: ["New", AAa("span", {
        className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-b3r6kr ui-zpqnlu ui-uxw1ft",
        children: " messages below"
      })]
    }), AAa("span", {
      "aria-hidden": "true",
      className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-jm9jq1 ui-124gn8i"
    })]
  }), t[1] = n) : n = t[1], n;
}
var RAa,
  Igp,
  PAa = L({
    "AgentTranscriptUnreadDivider.js"() {
      "use strict";

      E(), Ob(), RAa = 28, Igp = {
        label: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      };
    }
  });
import { jsx as vF, jsxs as sst, Fragment as MAa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z0t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as F_i, useRef as xgp, Fragment as hkS, useLayoutEffect as pkS, useEffect as Agp } from "./react-runtime/react/esm-index-production.js";
function Rgp(t) {
  const e = z0t(65),
    {
      row: n,
      renderRow: i,
      open: r,
      onOpenChange: s,
      loading: o,
      childrenVirtualized: a,
      hasRenderableChildren: l
    } = t,
    c = a === void 0 ? !1 : a,
    u = r !== void 0,
    [d, h] = F_i(void 0),
    [p, f] = F_i(!1),
    g = xgp(0),
    _ = VI(),
    b = u ? r : d ?? n.defaultOpen === !0,
    y = u ? o === !0 : p;
  let S;
  e[0] !== _ || e[1] !== u || e[2] !== s || e[3] !== n.sourceIds ? (S = ie => {
    if (_.onBeforeTranscriptDisclosureChange?.(), u) {
      s?.(ie);
      return;
    }
    g.current = g.current + 1;
    const re = g.current;
    if (!ie) {
      h(!1), f(!1);
      return;
    }
    const se = _.onWorkGroupOpen?.(n.sourceIds);
    if (!se) {
      h(!0);
      return;
    }
    f(!0), se.then(() => {
      g.current === re && (_.onBeforeTranscriptDisclosureChange?.(), f(!1), h(!0));
    }, () => {
      g.current === re && f(!1);
    });
  }, e[0] = _, e[1] = u, e[2] = s, e[3] = n.sourceIds, e[4] = S) : S = e[4];
  const k = S;
  let w;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (w = yr({
    rootClass: "agent-transcript-work-group",
    stylexStyles: V5e.root
  }), e[5] = w) : w = e[5];
  const T = w;
  let I;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (I = yr({
    rootClass: "agent-transcript-work-group-content",
    stylexStyles: V5e.content
  }), e[6] = I) : I = e[6];
  const A = I;
  let P, M, N, O, U, j, $, H, W, z, K, G, Y, Q;
  if (e[7] !== c || e[8] !== k || e[9] !== l || e[10] !== b || e[11] !== y || e[12] !== i || e[13] !== n) {
    const ie = n.rows.filter(mkS),
      re = c ? n.rows.length > 0 && (!b || l !== !1) : ie.length > 0,
      se = n.runningTaskCount !== void 0 && n.runningTaskCount > 0,
      oe = n.presentation === "project",
      le = oe && n.state.kind === "active" && "tailStatus" in n ? n.tailStatus : void 0;
    let ce;
    e[28] !== le || e[29] !== se || e[30] !== oe || e[31] !== n.progressStatus || e[32] !== n.projectInitialization || e[33] !== n.runningTaskCount || e[34] !== n.runningTaskStatus || e[35] !== n.state.durationMs ? (ce = oe ? vF(fkS, {
      count: se ? n.runningTaskCount : void 0,
      progressStatus: n.progressStatus,
      tailStatus: le,
      runningTaskStatus: n.runningTaskStatus,
      settledVerb: le !== void 0 || se ? void 0 : n.projectInitialization === !0 ? "Initialized project" : "Worked",
      duration: Mgp(n.state.durationMs)
    }) : void 0, e[28] = le, e[29] = se, e[30] = oe, e[31] = n.progressStatus, e[32] = n.projectInitialization, e[33] = n.runningTaskCount, e[34] = n.runningTaskStatus, e[35] = n.state.durationMs, e[36] = ce) : ce = e[36];
    const ae = ce,
      de = n.state.kind === "completed" && b && n.state.routedModelLabel !== void 0 && n.state.routedModelLabel.length > 0 ? n.state.routedModelLabel : void 0;
    let ue;
    e[37] !== n.state.durationMs || e[38] !== n.state.kind ? (ue = n.state.kind === "completed" ? kkS(n.state.durationMs) : void 0, e[37] = n.state.durationMs, e[38] = n.state.kind, e[39] = ue) : ue = e[39];
    const pe = ue;
    let me;
    e[40] !== pe || e[41] !== se || e[42] !== de || e[43] !== n.runningTaskStatus || e[44] !== n.state.kind ? (me = n.state.kind === "completed" && se ? n.runningTaskStatus : n.state.kind === "completed" ? de === void 0 ? pe : sst(MAa, {
      children: [pe === void 0 ? "" : `${pe} \xB7 `, sst("span", {
        className: "ui-j8fevo",
        children: ["Routed to ", de]
      })]
    }) : void 0, e[40] = pe, e[41] = se, e[42] = de, e[43] = n.runningTaskStatus, e[44] = n.state.kind, e[45] = me) : me = e[45];
    const fe = me,
      be = n.state.kind === "active" ? se ? `${n.runningTaskCount} Working` : "Working" : se ? `${n.runningTaskCount} working` : "Worked",
      ge = oe ? null : be,
      _e = oe ? ae : fe;
    H = T.className, W = T.style, $ = "ui-step-group-header", P = ZY, z = ge, K = "ui-step-group-collapsible agent-transcript-work-group-collapsible", G = _e, Y = re, Q = y, M = b, N = k, O = !0, U = "tertiary", j = b && !c ? vF("div", {
      className: A.className,
      style: A.style,
      children: ie.map(Ee => vF(hkS, {
        children: i(Ee)
      }, Ee.rowId))
    }) : null, e[7] = c, e[8] = k, e[9] = l, e[10] = b, e[11] = y, e[12] = i, e[13] = n, e[14] = P, e[15] = M, e[16] = N, e[17] = O, e[18] = U, e[19] = j, e[20] = $, e[21] = H, e[22] = W, e[23] = z, e[24] = K, e[25] = G, e[26] = Y, e[27] = Q;
  } else P = e[14], M = e[15], N = e[16], O = e[17], U = e[18], j = e[19], $ = e[20], H = e[21], W = e[22], z = e[23], K = e[24], G = e[25], Y = e[26], Q = e[27];
  let X;
  e[46] !== P || e[47] !== M || e[48] !== N || e[49] !== O || e[50] !== U || e[51] !== j || e[52] !== z || e[53] !== K || e[54] !== G || e[55] !== Y || e[56] !== Q ? (X = vF(P, {
    action: z,
    className: K,
    details: G,
    expandable: Y,
    loading: Q,
    open: M,
    onOpenChange: N,
    tabularNums: O,
    tone: U,
    children: j
  }), e[46] = P, e[47] = M, e[48] = N, e[49] = O, e[50] = U, e[51] = j, e[52] = z, e[53] = K, e[54] = G, e[55] = Y, e[56] = Q, e[57] = X) : X = e[57];
  let ee;
  e[58] !== $ || e[59] !== X ? (ee = vF("div", {
    className: $,
    children: X
  }), e[58] = $, e[59] = X, e[60] = ee) : ee = e[60];
  let te;
  return e[61] !== H || e[62] !== W || e[63] !== ee ? (te = vF("div", {
    className: H,
    style: W,
    children: ee
  }), e[61] = H, e[62] = W, e[63] = ee, e[64] = te) : te = e[64], te;
}
function mkS(t) {
  return t.kind !== "activityGroup" || $0n(t);
}
function fkS(t) {
  const e = z0t(24),
    {
      count: n,
      progressStatus: i,
      tailStatus: r,
      runningTaskStatus: s,
      settledVerb: o,
      duration: a
    } = t,
    l = VI().projectAgentToolRows === !0;
  let c;
  e[0] !== s || e[1] !== r ? (c = r ?? {
    action: s ?? "",
    loading: !0,
    priority: "running"
  }, e[0] = s, e[1] = r, e[2] = c) : c = e[2];
  const {
      statusText: u,
      updatesInPlace: d
    } = ghp(c),
    h = o === void 0,
    p = h && i !== void 0,
    f = h ? i ?? u : "",
    g = n === void 0 ? void 0 : "Working",
    _ = h ? f.length > 0 || n !== void 0 ? f : "Working" : o;
  let b;
  e[3] !== a || e[4] !== h ? (b = M => Dgp.has(M) ? sst(MAa, {
    children: [M, " ", vF("span", {
      "data-slot": "project-work-group-duration-value",
      className: "ui-1e4uaio",
      children: vF(W5e, {
        clipping: "none",
        size: "inherit",
        text: a ?? ""
      })
    })]
  }) : h && M.length > 0 ? vF(tGe, {
    color: "inherit",
    children: M
  }) : M, e[3] = a, e[4] = h, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] !== n || e[7] !== l || e[8] !== g ? (S = l ? vF(vkS, {
    count: n,
    verb: g
  }) : vF(gkS, {
    count: n,
    verb: g
  }), e[6] = n, e[7] = l, e[8] = g, e[9] = S) : S = e[9];
  const k = h ? "project-work-group-status" : "project-work-group-duration",
    w = h && !p && d;
  let T;
  e[10] !== _ || e[11] !== y || e[12] !== w ? (T = vF(W5e, {
    disabled: w,
    renderText: y,
    size: "inherit",
    text: _
  }), e[10] = _, e[11] = y, e[12] = w, e[13] = T) : T = e[13];
  let I;
  e[14] !== a || e[15] !== h ? (I = h || a === void 0 ? null : vF("span", {
    "data-slot": "project-work-group-duration-label",
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-jlip5",
    children: ` ${a}`
  }), e[14] = a, e[15] = h, e[16] = I) : I = e[16];
  let A;
  e[17] !== k || e[18] !== T || e[19] !== I ? (A = sst("span", {
    "data-slot": k,
    className: "ui-euugli",
    children: [T, I]
  }), e[17] = k, e[18] = T, e[19] = I, e[20] = A) : A = e[20];
  let P;
  return e[21] !== S || e[22] !== A ? (P = sst("span", {
    className: "ui-78zum5 ui-6s0dn4",
    children: [S, A]
  }), e[21] = S, e[22] = A, e[23] = P) : P = e[23], P;
}
function gkS(t) {
  const e = z0t(20),
    {
      count: n,
      verb: i
    } = t,
    r = bkS(n),
    s = n !== void 0,
    o = i === void 0 ? "" : s ? `${n} ${i}` : i;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "ui-wz0xwf ui-131gcsw ui-7hfw76 ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-wz0xwf ui-7hfw76 ui-4wkmsb ui-me8ptd ui-ptf4uz ui-1y6fwsi"
    }
  }, e[0] = a) : a = e[0];
  const l = a[!!s << 0];
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-13a6bvl ui-euugli ui-g01cxk ui-19991ni ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-13a6bvl ui-euugli ui-19991ni ui-4wkmsb ui-me8ptd ui-ptf4uz ui-1hc1fzr"
    }
  }, e[1] = c) : c = e[1];
  const u = c[!!s << 0];
  let d;
  e[2] !== r ? (d = r === void 0 ? null : sst("span", {
    className: "ui-3nfvp2 ui-2lah0s",
    children: [vF(W5e, {
      clipping: "none",
      size: "inherit",
      text: r
    }), "\xA0"]
  }), e[2] = r, e[3] = d) : d = e[3];
  let h;
  e[4] !== u || e[5] !== d ? (h = vF("span", {
    ...u,
    children: d
  }), e[4] = u, e[5] = d, e[6] = h) : h = e[6];
  let p;
  e[7] !== l || e[8] !== h ? (p = vF("span", {
    ...l,
    children: h
  }), e[7] = l, e[8] = h, e[9] = p) : p = e[9];
  let f;
  e[10] !== i ? (f = vF(_kS, {
    verb: i
  }), e[10] = i, e[11] = f) : f = e[11];
  let g;
  e[12] !== p || e[13] !== f ? (g = sst("span", {
    "aria-hidden": !0,
    "data-slot": "project-work-group-action",
    className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5",
    children: [p, f]
  }), e[12] = p, e[13] = f, e[14] = g) : g = e[14];
  let _;
  e[15] !== o ? (_ = vF("span", {
    "data-slot": "project-work-group-action-label",
    className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-jlip5",
    children: o
  }), e[15] = o, e[16] = _) : _ = e[16];
  let b;
  return e[17] !== _ || e[18] !== g ? (b = sst(MAa, {
    children: [g, _]
  }), e[17] = _, e[18] = g, e[19] = b) : b = e[19], b;
}
function vkS(t) {
  const e = z0t(6),
    {
      count: n,
      verb: i
    } = t,
    r = i === void 0 ? "" : n === void 0 ? i : `${n} ${i}`;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-2lah0s ui-jlip5 ui-ob55sx"
    }
  }, e[0] = s) : s = e[0];
  const o = s[(r.length > 0) << 0];
  let a;
  e[1] !== r ? (a = vF(W5e, {
    clipping: "none",
    size: "inherit",
    text: r
  }), e[1] = r, e[2] = a) : a = e[2];
  let l;
  return e[3] !== o || e[4] !== a ? (l = vF("span", {
    "data-slot": "project-work-group-action",
    ...o,
    children: a
  }), e[3] = o, e[4] = a, e[5] = l) : l = e[5], l;
}
function _kS(t) {
  const e = z0t(16),
    {
      verb: n
    } = t,
    i = xgp(null),
    [r, s] = F_i(void 0);
  let o, a;
  e[0] !== n ? (o = () => {
    if (n === void 0) {
      s(0);
      return;
    }
    const g = i.current;
    if (g === null) return;
    const _ = () => {
      const y = g.getBoundingClientRect().width;
      s(y > 0 ? y : void 0);
    };
    if (_(), typeof ResizeObserver > "u") return;
    const b = new ResizeObserver(_);
    return b.observe(g), () => b.disconnect();
  }, a = [n], e[0] = n, e[1] = o, e[2] = a) : (o = e[1], a = e[2]), pkS(o, a);
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "ui-wz0xwf ui-1eb9911 ui-2lah0s ui-ob55sx ui-2i4xyo ui-4wkmsb ui-me8ptd ui-ptf4uz"
    },
    1: {
      className: "ui-wz0xwf ui-1eb9911 ui-2lah0s ui-2i4xyo ui-4wkmsb ui-me8ptd ui-ptf4uz ui-14z9mp"
    }
  }, e[3] = l) : l = e[3];
  const c = l[(n === void 0) << 0];
  let u;
  e[4] !== c.style || e[5] !== r ? (u = r === void 0 ? c.style : {
    ...c.style,
    width: r
  }, e[4] = c.style, e[5] = r, e[6] = u) : u = e[6];
  let d;
  e[7] !== n ? (d = vF("span", {
    ref: i,
    className: "ui-1azrgbz ui-1lqcxt8 ui-ezivpi ui-lshs6z ui-jlip5",
    children: n
  }), e[7] = n, e[8] = d) : d = e[8];
  const h = n ?? "";
  let p;
  e[9] !== h ? (p = vF("span", {
    className: "ui-1azrgbz ui-3nfvp2 ui-euugli ui-6ikm8r ui-10wlt62",
    children: vF(W5e, {
      clipping: "none",
      size: "inherit",
      text: h
    })
  }), e[9] = h, e[10] = p) : p = e[10];
  let f;
  return e[11] !== c.className || e[12] !== u || e[13] !== d || e[14] !== p ? (f = sst("span", {
    className: c.className,
    "data-slot": "project-work-group-verb",
    style: u,
    children: [d, p]
  }), e[11] = c.className, e[12] = u, e[13] = d, e[14] = p, e[15] = f) : f = e[15], f;
}
function bkS(t) {
  const e = z0t(3),
    [n, i] = F_i(t);
  let r, s;
  return e[0] !== t ? (r = () => {
    if (t !== void 0) {
      i(t);
      return;
    }
    const o = window.setTimeout(() => i(void 0), Zvi * 2);
    return () => window.clearTimeout(o);
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), Agp(r, s), t ?? n;
}
function Pgp(t) {
  const e = z0t(3),
    {
      row: n
    } = t,
    i = ykS(n.startMs);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yr({
    rootClass: "agent-transcript-work-group",
    stylexStyles: V5e.root
  }), e[0] = r) : r = e[0];
  const s = r;
  let o;
  return e[1] !== i ? (o = vF("div", {
    className: s.className,
    style: s.style,
    children: vF("div", {
      className: "ui-step-group-header",
      children: vF(ZY, {
        action: "Working",
        className: "ui-step-group-collapsible agent-transcript-work-group-collapsible",
        details: i,
        expandable: !1,
        open: !1,
        tabularNums: !0,
        tone: "tertiary"
      })
    })
  }), e[1] = i, e[2] = o) : o = e[2], o;
}
function ykS(t) {
  const e = z0t(5),
    [n, i] = F_i(SkS);
  let r, s;
  if (e[0] !== t ? (r = () => {
    if (t === void 0) return;
    const l = setInterval(() => i(Date.now()), 1e3);
    return () => clearInterval(l);
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), Agp(r, s), t === void 0) return;
  const o = Math.max(0, n - t);
  let a;
  return e[3] !== o ? (a = bAa(o), e[3] = o, e[4] = a) : a = e[4], `for ${a}`;
}
function SkS() {
  return Date.now();
}
function kkS(t) {
  const e = Mgp(t);
  return e === void 0 ? void 0 : `for ${e}`;
}
function Mgp(t) {
  return t === void 0 ? void 0 : bAa(t);
}
var Dgp,
  Ngp = L({
    "AgentTranscriptWorkGroup.js"() {
      "use strict";

      E(), Hrt(), _xa(), yO(), __i(), OUr(), L_i(), Zu(), pwe(), Jvi(), Dgp = new Set(["Worked", "Initialized project"]);
    }
  });
function B_i(t) {
  return (t.kind === "turnActions" || t.kind === "endOfTurnSummary") && t.isPending === !0;
}
function DAa(t, e) {
  let n = t.length;
  for (; n > 0;) {
    const i = e(t[n - 1]);
    if (i === void 0 || !B_i(i)) break;
    n -= 1;
  }
  return n;
}
function NAa(t, e) {
  if (e.length === 0) return [...t];
  const n = DAa(t, i => i);
  return [...t.slice(0, n), ...e, ...t.slice(n)];
}
var Gjr,
  qjr,
  U_i = L({
    "turn-footer-reservation.js"() {
      "use strict";

      E(), Gjr = 180, qjr = 36;
    }
  });
import { jsx as aC, jsxs as wkS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CkS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Lgp(t, {
  markdown: e = !1,
  inset: n = !0,
  toolContentGap: i = !1,
  cardOutdent: r = !1,
  opposedMessageHuman: s = !1,
  stepGap: o,
  minHeight: a,
  messageId: l
} = {}) {
  const c = i && o !== void 0 ? {
      "--step-gap": `${o}px`
    } : void 0,
    u = a !== void 0 && a > 0 ? {
      minHeight: `${a}px`
    } : void 0,
    d = yr({
      rootClass: `agent-transcript-row ${t}`,
      stylexStyles: [K5e.row, n ? K5e.rowInset : null, e ? K5e.rowMarkdown : null, s ? K5e.humanOpposedMessage : null, i ? K5e.toolRowContentGap : null, r && n ? K5e.toolRowCardOutdent : null],
      style: c || u ? {
        ...c,
        ...u
      } : void 0
    });
  return l !== void 0 && l.length > 0 ? {
    ...d,
    "data-message-id": l
  } : d;
}
function Ogp(t, {
  activityGroupControl: e,
  workGroupControl: n,
  onBeforeDisclosureChange: i
}) {
  if (t.onActivate !== void 0) return t;
  const r = t.activatesWorkGroup;
  if (r !== void 0 && n !== void 0) return {
    ...t,
    onActivate: () => {
      i?.(), n.onOpenChange({
        kind: "workGroup",
        ...r
      }, !0);
    }
  };
  const s = t.activatesActivityGroup;
  return s !== void 0 && e !== void 0 ? {
    ...t,
    onActivate: () => {
      e.onOpenChange({
        kind: "activityGroup",
        ...s
      }, !0, i ?? (() => {}));
    }
  } : t;
}