import { useState as v1T } from "./react-runtime/react/esm-index-production.js";
import { jsx as EXe, jsxs as BF_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oRc({
  rawBody: t,
  bodyHtml: e
}) {
  const n = t?.trim();
  return n ? GF_.test(n) ? n : e?.trim() || n : e?.trim();
}
function UF_({
  authorLogin: t,
  provider: e,
  rawContent: n,
  renderedContent: i
}) {
  if (!FAc(t, e)) return;
  const r = n !== void 0 ? pHi(n) : void 0,
    s = i && i !== n ? pHi(i) : void 0,
    o = jF_(r, s);
  if (o) return {
    bugbotComment: void 0,
    cursorAutomationComment: o
  };
  const a = n ? W5_(n) : void 0;
  if (a) return {
    bugbotComment: a,
    cursorAutomationComment: void 0
  };
}
function jF_(t, e) {
  const n = yUs(t) ? t : void 0,
    i = yUs(e) ? e : void 0;
  if (!n && !i) return;
  if (!n) return i;
  if (!i) return n;
  const r = i.actions.length > 0 ? i.actions : n.actions;
  return {
    body: i.actions.length > 0 ? i.body : n.body || i.body,
    automationId: n.automationId ?? i.automationId,
    runId: n.runId ?? i.runId,
    attribution: n.attribution ?? i.attribution,
    actions: r
  };
}
function $F_(t) {
  return t?.bugbotComment !== void 0 || yUs(t?.cursorAutomationComment);
}
function HF_(t, e) {
  return !!(t && e.has(t.toLowerCase()));
}
function WF_({
  onDelete: t
}) {
  const [e, n] = v1T(!1),
    i = async () => {
      if (window.confirm("Are you sure you want to delete this comment?")) {
        n(!0);
        try {
          await t();
        } finally {
          n(!1);
        }
      }
    };
  return BF_(mn, {
    children: [EXe(mn.Trigger, {
      children: EXe(co, {
        "aria-label": "Comment options",
        disabled: e,
        icon: "kebab-horizontal",
        size: "sm"
      })
    }), EXe(mn.Content, {
      "aria-label": "Comment options",
      minWidth: 120,
      children: EXe(mn.Item, {
        disabled: e,
        onSelect: () => void i(),
        children: e ? "Deleting..." : "Delete"
      })
    })]
  });
}
function _1T(t) {
  const e = FF_(28),
    {
      actions: n,
      authorLogin: i,
      authorName: r,
      avatarUrl: s,
      createdAt: o
    } = t;
  let a, l, c, u, d, h;
  e[0] !== i || e[1] !== r ? (l = j7e({
    login: i,
    name: r
  }), h = "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli", d = "glass-3nfvp2 glass-2lah0s", a = rG, c = l, u = l.slice(0, 1).toUpperCase(), e[0] = i, e[1] = r, e[2] = a, e[3] = l, e[4] = c, e[5] = u, e[6] = d, e[7] = h) : (a = e[2], l = e[3], c = e[4], u = e[5], d = e[6], h = e[7]);
  let p;
  e[8] !== a || e[9] !== s || e[10] !== c || e[11] !== u ? (p = EXe(a, {
    alt: c,
    fallback: u,
    size: "sm",
    src: s
  }), e[8] = a, e[9] = s, e[10] = c, e[11] = u, e[12] = p) : p = e[12];
  let f;
  e[13] !== d || e[14] !== p ? (f = EXe("span", {
    className: d,
    children: p
  }), e[13] = d, e[14] = p, e[15] = f) : f = e[15];
  let g;
  e[16] !== i || e[17] !== l ? (g = EXe("span", {
    title: i,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-11wthnw glass-1wd3ewq",
    children: l
  }), e[16] = i, e[17] = l, e[18] = g) : g = e[18];
  let _;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "glass-2lah0s glass-1wm8ruf glass-1e4uaio glass-ss6m8b"
  }, e[19] = _) : _ = e[19];
  let b;
  e[20] !== o ? (b = EXe(rRc, {
    className: _.className,
    iso: o
  }), e[20] = o, e[21] = b) : b = e[21];
  let y;
  return e[22] !== n || e[23] !== h || e[24] !== f || e[25] !== g || e[26] !== b ? (y = BF_("div", {
    className: h,
    children: [f, g, b, n]
  }), e[22] = n, e[23] = h, e[24] = f, e[25] = g, e[26] = b, e[27] = y) : y = e[27], y;
}
function b1T(t) {
  const e = FF_(18),
    {
      authorLogin: n,
      authorName: i,
      body: r,
      bodyHtml: s,
      bodyState: o,
      className: a,
      createdAt: l,
      isOutdated: c,
      isResolved: u,
      threadLine: d,
      threadPath: h,
      threadStartLine: p
    } = t,
    f = r.trim(),
    g = OAc(),
    _ = o === void 0 ? oRc({
      rawBody: f,
      bodyHtml: s
    }) : void 0,
    b = o ?? {
      cursorComment: UF_({
        authorLogin: n,
        provider: g,
        rawContent: f,
        renderedContent: _
      }),
      renderedContent: _
    },
    y = b.cursorComment?.bugbotComment,
    S = b.cursorComment?.cursorAutomationComment,
    k = y?.body ?? S?.body ?? b.renderedContent ?? "";
  let w;
  e[0] !== n || e[1] !== i || e[2] !== l || e[3] !== d || e[4] !== h || e[5] !== p ? (w = {
    authorLogin: n,
    authorName: i,
    createdAt: l,
    filePath: h,
    kind: "inline-review-comment",
    line: d,
    startLine: p
  }, e[0] = n, e[1] = i, e[2] = l, e[3] = d, e[4] = h, e[5] = p, e[6] = w) : w = e[6];
  const T = w;
  if (y || S) {
    let A;
    return e[7] !== a || e[8] !== T || e[9] !== k || e[10] !== S || e[11] !== y || e[12] !== c || e[13] !== u ? (A = EXe(PF_, {
      bugbotComment: y,
      cardVariant: "embedded",
      className: a,
      commentMeta: T,
      content: k,
      cursorAutomationComment: S,
      isOutdated: c,
      isResolved: u
    }), e[7] = a, e[8] = T, e[9] = k, e[10] = S, e[11] = y, e[12] = c, e[13] = u, e[14] = A) : A = e[14], A;
  }
  let I;
  return e[15] !== a || e[16] !== k ? (I = EXe(EAc, {
    className: a,
    cleanOptions: EUs,
    confirmUntrustedLinkClicks: ain,
    content: k,
    lessLabel: "Show less",
    markdownClassName: xUs,
    maxHeight: IUs,
    moreLabel: "Show more",
    remoteImageIsAllowed: ain,
    supportHtml: !0,
    variant: "embedded"
  }), e[15] = a, e[16] = k, e[17] = I) : I = e[17], I;
}
var EUs,
  ain,
  IUs,
  xUs,
  GF_,
  AUs = L({
    "pr-discussion-comment.react.js"() {
      "use strict";

      E(), Rt(), CXe(), hHi(), fUs(), SAc(), VAc(), OF_(), sRc(), EUs = {
        stripHtmlComments: !0,
        removeDividers: !0,
        removeCursorAnchors: !1
      }, ain = uHi, IUs = 320, xUs = "md-subtle", GF_ = /(^|\n)[ \t]*(```|~~~)/;
    }
  });
import { c as qF_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as y1T } from "./react-runtime/react/esm-index-production.js";
import { jsx as RUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S1T(t) {
  if (t) return cHi(t).trim().length > 0 ? t : void 0;
}
function k1T(t) {
  const e = qF_(8),
    {
      content: n,
      id: i,
      open: r
    } = t,
    [s, o] = y1T(r);
  r && !s && o(!0);
  const a = !r,
    l = !r;
  let c;
  e[0] !== n || e[1] !== s ? (c = s ? RUs(w1T, {
    content: n
  }) : null, e[0] = n, e[1] = s, e[2] = c) : c = e[2];
  let u;
  return e[3] !== i || e[4] !== a || e[5] !== l || e[6] !== c ? (u = RUs(Qrt, {
    collapsed: a,
    "data-ci-check-summary": !0,
    id: i,
    inert: l,
    children: c
  }), e[3] = i, e[4] = a, e[5] = l, e[6] = c, e[7] = u) : u = e[7], u;
}
function w1T(t) {
  const e = qF_(2),
    {
      content: n
    } = t;
  let i;
  return e[0] !== n ? (i = RUs("div", {
    className: "glass-1k5org8 glass-1vnbkiq glass-6qtad glass-euugli",
    children: RUs(EAc, {
      cleanOptions: EUs,
      confirmUntrustedLinkClicks: ain,
      content: n,
      lessLabel: "Show less",
      lineBreaks: !0,
      markdownClassName: xUs,
      maxHeight: IUs,
      moreLabel: "Show more",
      remoteImageIsAllowed: ain,
      supportHtml: !0,
      variant: "embedded"
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var C1T = L({
  "ci-check-summary.react.js"() {
    "use strict";

    E(), Rt(), nDt(), fUs(), AUs();
  }
});
function T1T(t) {
  return {
    failed: t.failed.length,
    running: t.running.length,
    queued: t.queued.length,
    success: t.success.length,
    neutral: t.neutral.length,
    cancelled: t.cancelled.length,
    skipped: t.skipped.length
  };
}
function E1T(t, e) {
  if (t === "failure" && e.failed > 0) return !0;
  const n = e.running > 0 || e.queued > 0,
    i = e.failed === 0 && !n && e.success > 0;
  return n ? t === "running" ? e.running > 0 : t === "queued" ? e.queued > 0 : !1 : i ? t === "success" : !1;
}
function I1T(t) {
  const e = {};
  for (const n of PUs) e[n] = E1T(n, t);
  if (PUs.some(n => e[n])) return e;
  for (const n of PUs) if (t[zF_[n]] > 0) {
    e[n] = !0;
    break;
  }
  return e;
}
var PUs,
  zF_,
  x1T = L({
    "ci-panel-section-expand.js"() {
      "use strict";

      E(), PUs = ["failure", "running", "queued", "success", "neutral", "cancelled", "skipped"], zF_ = {
        failure: "failed",
        running: "running",
        queued: "queued",
        success: "success",
        neutral: "neutral",
        cancelled: "cancelled",
        skipped: "skipped"
      };
    }
  });
import { c as A1T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as VF_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R1T(t) {
  const e = [];
  let n = 0;
  for (const i of t.matchAll(KF_)) {
    const r = i[0],
      s = i.index;
    s > n && e.push(t.slice(n, s)), e.push(VF_("a", {
      href: r,
      rel: "noopener noreferrer",
      target: "_blank",
      className: "glass-1heor9g glass-144v4sp glass-ujl8zx glass-rys4gj",
      children: r
    }, s)), n = s + r.length;
  }
  return n < t.length && e.push(t.slice(n)), e.length > 0 ? e : [t];
}
function P1T(t) {
  const e = A1T(12),
    {
      check: n,
      rerunFailures: i
    } = t;
  let r, s, o, a, l;
  if (e[0] !== n || e[1] !== i) {
    l = Symbol.for("react.early_return_sentinel");
    e: {
      const u = dtc(i, n);
      if (!u) {
        l = null;
        break e;
      }
      r = !0, s = u, o = "glass-6qtad glass-1wm8ruf glass-37zpob glass-19aaqeu glass-104kibb glass-1ua5tub glass-1h7i4cw glass-b3r6kr", a = R1T(u);
    }
    e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6];
  if (l !== Symbol.for("react.early_return_sentinel")) return l;
  let c;
  return e[7] !== r || e[8] !== s || e[9] !== o || e[10] !== a ? (c = VF_("div", {
    "data-ci-check-tldr": r,
    title: s,
    className: o,
    children: a
  }), e[7] = r, e[8] = s, e[9] = o, e[10] = a, e[11] = c) : c = e[11], c;
}
var KF_,
  M1T = L({
    "ci-rerun-failure-message.react.js"() {
      "use strict";

      E(), htc(), KF_ = /https?:\/\/[^\s)>\]]+/g;
    }
  });
import { c as D1T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as YF_ } from "./react-runtime/react/esm-index-production.js";
function N1T(t) {
  const e = D1T(3),
    [n, i] = YF_(t),
    [r, s] = YF_(t);
  r !== t && (s(t), i(t));
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = () => i(L1T), e[0] = o) : o = e[0];
  const a = o;
  let l;
  return e[1] !== n ? (l = {
    expanded: n,
    toggle: a
  }, e[1] = n, e[2] = l) : l = e[2], l;
}
function L1T(t) {
  return !t;
}
var O1T = L({
  "use-ci-section-expanded.react.js"() {
    "use strict";

    E();
  }
});
import { c as gHi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as XF_, useId as F1T, useRef as QF_, useState as vHi } from "./react-runtime/react/esm-index-production.js";
import { jsx as HC, jsxs as $7e, Fragment as B1T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function U1T(t) {
  const e = [],
    n = [],
    i = [],
    r = [],
    s = [],
    o = [],
    a = [];
  for (const l of t) switch (l.status) {
    case "failure":
      e.push(l);
      break;
    case "running":
      n.push(l);
      break;
    case "pending":
    case "queued":
      i.push(l);
      break;
    case "success":
      r.push(l);
      break;
    case "neutral":
      s.push(l);
      break;
    case "cancelled":
      o.push(l);
      break;
    case "skipped":
      a.push(l);
      break;
    default:
      s.push(l);
  }
  return n.sort((l, c) => l.startedAt ? c.startedAt ? l.startedAt < c.startedAt ? -1 : l.startedAt > c.startedAt ? 1 : 0 : -1 : 1), {
    failed: e,
    running: n,
    queued: i,
    success: r,
    neutral: s,
    cancelled: o,
    skipped: a
  };
}
function j1T(t, e, n) {
  if (!t) return;
  const i = new Date(t).getTime();
  if (Number.isNaN(i)) return;
  const r = e ? new Date(e).getTime() : n;
  if (!Number.isNaN(r)) return E1k(Math.max(0, r - i), {
    wholeSeconds: !0
  }) ?? "0s";
}
function $1T(t, e) {
  return t.status === "queued" || t.status === "pending" ? "Queued" : j1T(t.startedAt, t.completedAt, e);
}
function ZF_(t) {
  const e = t.trim().replace(/\s+/g, " ");
  return e.length <= aRc ? e : `${e.slice(0, aRc - 1)}\u2026`;
}
function H1T(t) {
  const e = t.tldr?.trim() ?? "";
  return e ? HC("div", {
    title: e,
    className: "glass-euugli",
    children: HC("div", {
      "data-ci-check-tldr": !0,
      className: "glass-6qtad glass-1wm8ruf glass-37zpob glass-19aaqeu glass-104kibb glass-1ua5tub glass-1h7i4cw glass-b3r6kr",
      children: ZF_(e)
    })
  }) : null;
}
function W1T(t) {
  const e = t.path?.trim() ?? "",
    n = t.startLine,
    i = t.endLine;
  return e.length > 0 && n !== void 0 ? i !== void 0 && i !== n ? `${e}:${n}-${i}` : `${e}:${n}` : e;
}
function G1T(t) {
  return [t.path, t.startLine ?? "", t.endLine ?? "", t.annotationLevel ?? "", t.title ?? "", t.message].join("|");
}
function q1T(t) {
  return t.annotationLevel?.toLowerCase() === "failure";
}
function z1T(t) {
  if (t.status !== "failure") return null;
  const e = (t.annotations ?? []).filter(q1T),
    n = t.annotationsTruncated === !0;
  return e.length === 0 ? null : $7e("ul", {
    "aria-label": "Check run annotations",
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-6qtad glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-3ct3a4 glass-78zum5 glass-dt5ytf glass-euugli",
    children: [e.map(i => {
      const r = i.title?.trim() ?? "",
        s = i.message?.trim() ?? "",
        o = W1T(i),
        a = s.length > 0 ? s : r.length > 0 ? r : o,
        l = o.length > 0 && a !== o ? `${o}: ${a}` : a;
      return $7e("li", {
        title: l,
        className: "glass-78zum5 glass-1pha0wt glass-11twubx glass-euugli glass-1xfvgam",
        children: [o.length > 0 ? HC(Jt, {
          as: "span",
          className: "glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-uavi4t glass-b3r6kr glass-lyipyv glass-uxw1ft",
          color: "tertiary",
          size: "sm",
          children: o
        }) : null, HC(Jt, {
          as: "span",
          className: "glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
          color: "tertiary",
          size: "sm",
          children: ZF_(a)
        })]
      }, G1T(i));
    }), n ? HC("li", {
      className: "glass-78zum5 glass-1pha0wt glass-11twubx glass-euugli glass-1xfvgam",
      children: HC(Jt, {
        as: "span",
        color: "tertiary",
        size: "sm",
        children: "More failure annotations on GitHub\u2026"
      })
    }) : null]
  });
}
function V1T(t) {
  const e = gHi(3),
    [n, i] = vHi(Date.now);
  let r, s;
  return e[0] !== t ? (r = () => {
    if (!t) return;
    const o = setInterval(() => i(Date.now()), JF_);
    return () => clearInterval(o);
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), XF_(r, s), n;
}
function K1T(t) {
  const e = gHi(78),
    {
      check: n,
      now: i,
      finding: r,
      isRerunning: s,
      rerunFailures: o,
      onRerun: a,
      variant: l
    } = t,
    c = t4_[n.status] ?? "minus-circle";
  let u;
  e[0] !== n || e[1] !== i ? (u = $1T(n, i), e[0] = n, e[1] = i, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== n.summary ? (h = S1T(n.summary), e[3] = n.summary, e[4] = h) : h = e[4];
  const p = h,
    f = F1T(),
    [g, _] = vHi(!1);
  let b;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    _(X1T);
  }, e[5] = b) : b = e[5];
  const y = b;
  let S;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (S = ge => {
    Vc(ge.target) && ge.target.closest("a, button") || y();
  }, e[6] = S) : S = e[6];
  const k = S;
  let w;
  e[7] !== n || e[8] !== o ? (w = o ? dtc(o, n) : void 0, e[7] = n, e[8] = o, e[9] = w) : w = e[9];
  const T = w;
  let I;
  e[10] !== n || e[11] !== s || e[12] !== a ? (I = ge => {
    ge.preventDefault(), ge.stopPropagation(), !s && a?.(n);
  }, e[10] = n, e[11] = s, e[12] = a, e[13] = I) : I = e[13];
  const A = I,
    P = n.status,
    M = p !== void 0,
    N = l === "pr-tab" && MUs.checkNamePrTab;
  let O, U, j;
  if (e[14] !== n.detailsUrl || e[15] !== n.name || e[16] !== c || e[17] !== P || e[18] !== N) {
    const ge = [MUs.checkName, N];
    U = "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli", e[22] !== c || e[23] !== P ? (j = P === "running" ? HC("span", {
      "data-status": "running",
      className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj",
      children: HC(Ig, {
        indeterminate: !0,
        size: "xs",
        variant: "ring"
      })
    }) : HC("span", {
      "data-status": P || "unknown",
      ...{
        0: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34"
        },
        8: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1w5rjie"
        },
        4: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1jh5svw"
        },
        12: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1jh5svw"
        },
        2: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1izesbo"
        },
        10: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1izesbo"
        },
        6: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1izesbo"
        },
        14: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-1izesbo"
        },
        1: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        9: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        5: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        13: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        3: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        11: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        7: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        },
        15: {
          className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-ncpac4 glass-1d74i34 glass-4b2ntj"
        }
      }[(P === "success") << 3 | (P === "failure") << 2 | (P === "pending") << 1 | (P !== "success" && P !== "failure" && P !== "pending") << 0],
      children: HC($t, {
        name: c,
        size: "sm"
      })
    }), e[22] = c, e[23] = P, e[24] = j) : j = e[24], O = n.detailsUrl ? HC("a", {
      href: n.detailsUrl,
      rel: "noopener noreferrer",
      target: "_blank",
      ...Ma(ge, MUs.checkNameLink),
      children: n.name
    }) : HC("span", {
      ...Ma(ge),
      children: n.name
    }), e[14] = n.detailsUrl, e[15] = n.name, e[16] = c, e[17] = P, e[18] = N, e[19] = O, e[20] = U, e[21] = j;
  } else O = e[19], U = e[20], j = e[21];
  let $;
  e[25] !== n.name || e[26] !== M || e[27] !== f || e[28] !== g ? ($ = M ? HC("button", {
    "aria-controls": f,
    "aria-expanded": g,
    "aria-label": `${n.name} summary`,
    "data-ci-check-toggle": !0,
    onClick: y,
    type: "button",
    ...{
      0: {
        className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-jbqb8w glass-1ypdohk glass-1lbmi28 glass-g01cxk glass-25t5g8 glass-3eptx9 glass-11xpdln glass-7pq1vu glass-6ekqhr glass-4xl6zf glass-9v5kkp glass-1725o6r"
      },
      1: {
        className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-jbqb8w glass-1ypdohk glass-1lbmi28 glass-g01cxk glass-25t5g8 glass-3eptx9 glass-11xpdln glass-7pq1vu glass-6ekqhr glass-4xl6zf glass-9v5kkp glass-1725o6r glass-9tu13d"
      }
    }[!g << 0],
    children: HC($t, {
      name: "chevron-down",
      size: "sm"
    })
  }) : null, e[25] = n.name, e[26] = M, e[27] = f, e[28] = g, e[29] = $) : $ = e[29];
  let H;
  e[30] !== d ? (H = d ? HC("span", {
    className: "glass-1n2onr6 glass-1pdr0v7 glass-2lah0s glass-vc5jky glass-1wm8ruf glass-4b2ntj glass-uxw1ft glass-ss6m8b",
    children: d
  }) : null, e[30] = d, e[31] = H) : H = e[31];
  let W;
  e[32] !== O || e[33] !== $ || e[34] !== H || e[35] !== U || e[36] !== j ? (W = $7e("div", {
    className: U,
    children: [j, O, $, H]
  }), e[32] = O, e[33] = $, e[34] = H, e[35] = U, e[36] = j, e[37] = W) : W = e[37];
  const z = W;
  let K;
  e[38] !== r ? (K = r ? H1T(r) : null, e[38] = r, e[39] = K) : K = e[39];
  const G = K;
  let Y;
  e[40] !== n ? (Y = z1T(n), e[40] = n, e[41] = Y) : Y = e[41];
  const Q = Y;
  let X;
  e[42] !== n || e[43] !== o ? (X = o ? HC(P1T, {
    check: n,
    rerunFailures: o
  }) : null, e[42] = n, e[43] = o, e[44] = X) : X = e[44];
  const ee = X,
    te = G !== null || Q !== null,
    ie = T ? "Rerun already failed for this check" : s ? "Rerunning check..." : "Rerun this check";
  let re;
  e[45] !== n.canRerun || e[46] !== n.name || e[47] !== n.status || e[48] !== A || e[49] !== s || e[50] !== a || e[51] !== T || e[52] !== ie ? (re = a && n.status === "failure" && n.canRerun ? HC(co, {
    "aria-busy": s || void 0,
    "aria-label": s ? "Rerunning check" : `Rerun ${n.name}`,
    className: {
      0: {
        className: "glass-2lah0s"
      },
      1: {
        className: "glass-2lah0s glass-1iq31zr glass-jv1qsd glass-t83v1x glass-157ulap"
      }
    }[!!s << 0].className,
    "data-loading": s ? "" : void 0,
    disabled: s || !!T,
    icon: "refresh",
    onClick: A,
    onKeyDown: Y1T,
    size: "sm",
    title: ie
  }) : null, e[45] = n.canRerun, e[46] = n.name, e[47] = n.status, e[48] = A, e[49] = s, e[50] = a, e[51] = T, e[52] = ie, e[53] = re) : re = e[53];
  const se = re,
    oe = M || void 0,
    le = te || void 0,
    ce = M ? k : void 0;
  let ae;
  e[54] === Symbol.for("react.memo_cache_sentinel") ? (ae = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e"
    },
    4: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-91utuq"
    },
    2: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-1jkygx glass-1o7kk3e glass-13ly8rp glass-1xlntvz"
    },
    6: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-1jkygx glass-1o7kk3e glass-91utuq glass-13ly8rp glass-1xlntvz"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-jbqb8w glass-v8sb7m"
    },
    5: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-91utuq glass-1ypdohk glass-jbqb8w glass-v8sb7m"
    },
    3: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-1jkygx glass-1o7kk3e glass-13ly8rp glass-1xlntvz glass-1ypdohk glass-jbqb8w glass-v8sb7m"
    },
    7: {
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-l56j7k glass-63c6i9 glass-137clkk glass-1jkygx glass-1o7kk3e glass-91utuq glass-13ly8rp glass-1xlntvz glass-1ypdohk glass-jbqb8w glass-v8sb7m"
    }
  }, e[54] = ae) : ae = e[54];
  const de = ae[(l === "pr-tab") << 2 | !!te << 1 | !!M << 0];
  let ue;
  e[55] !== Q || e[56] !== G || e[57] !== z ? (ue = $7e("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-137clkk glass-euugli",
    children: [z, G, Q]
  }), e[55] = Q, e[56] = G, e[57] = z, e[58] = ue) : ue = e[58];
  let pe;
  e[59] !== se || e[60] !== ue ? (pe = $7e("div", {
    className: "glass-78zum5 glass-1cy8zhl glass-ehausa glass-euugli",
    children: [ue, se]
  }), e[59] = se, e[60] = ue, e[61] = pe) : pe = e[61];
  let me;
  e[62] !== ee || e[63] !== ce || e[64] !== de || e[65] !== pe ? (me = $7e("div", {
    "data-ci-check-header": !0,
    onClick: ce,
    ...de,
    children: [pe, ee]
  }), e[62] = ee, e[63] = ce, e[64] = de, e[65] = pe, e[66] = me) : me = e[66];
  let fe;
  e[67] !== M || e[68] !== p || e[69] !== f || e[70] !== g || e[71] !== l ? (fe = M ? HC("div", {
    ...{
      0: {
        className: "glass-1jkygx glass-1o7kk3e"
      },
      1: {
        className: "glass-1jkygx glass-1o7kk3e glass-91utuq"
      }
    }[(l === "pr-tab") << 0],
    children: HC(k1T, {
      content: p,
      id: f,
      open: g
    })
  }) : null, e[67] = M, e[68] = p, e[69] = f, e[70] = g, e[71] = l, e[72] = fe) : fe = e[72];
  let be;
  return e[73] !== oe || e[74] !== le || e[75] !== me || e[76] !== fe ? (be = $7e("div", {
    "data-ci-check-expandable": oe,
    "data-ci-check-row": !0,
    "data-has-tldr": le,
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: [me, fe]
  }), e[73] = oe, e[74] = le, e[75] = me, e[76] = fe, e[77] = be) : be = e[77], be;
}
function Y1T(t) {
  t.stopPropagation();
}
function X1T(t) {
  return !t;
}
function lin(t) {
  const e = gHi(24),
    {
      kind: n,
      checks: i,
      now: r,
      defaultExpanded: s,
      headerAction: o,
      findings: a,
      rerunningCheckKeys: l,
      rerunFailures: c,
      onRerunCheck: u,
      variant: d
    } = t,
    h = s === void 0 ? !0 : s,
    {
      expanded: p,
      toggle: f
    } = N1T(h),
    [g, _] = vHi(p);
  if (p && !g && _(!0), i.length === 0) return null;
  const b = n4_[n],
    y = d === "pr-tab";
  let S;
  e[0] !== i.length || e[1] !== p || e[2] !== o || e[3] !== b || e[4] !== y || e[5] !== f ? (S = HC(U6_, {
    count: i.length,
    expanded: p,
    label: b,
    keylineInset: y,
    onToggle: f,
    sticky: !0,
    divider: !0,
    trailing: o
  }), e[0] = i.length, e[1] = p, e[2] = o, e[3] = b, e[4] = y, e[5] = f, e[6] = S) : S = e[6];
  const k = !p,
    w = !p;
  let T;
  e[7] !== i || e[8] !== a || e[9] !== g || e[10] !== r || e[11] !== u || e[12] !== c || e[13] !== l || e[14] !== d ? (T = g ? HC("div", {
    className: "glass-78zum5 glass-dt5ytf",
    children: i.map(P => HC(K1T, {
      check: P,
      finding: a?.get(B7e(P.name, P.detailsUrl)),
      isRerunning: l?.has(WPs(P)) ?? !1,
      now: r,
      onRerun: u,
      rerunFailures: c,
      variant: d
    }, WPs(P)))
  }) : null, e[7] = i, e[8] = a, e[9] = g, e[10] = r, e[11] = u, e[12] = c, e[13] = l, e[14] = d, e[15] = T) : T = e[15];
  let I;
  e[16] !== k || e[17] !== w || e[18] !== T ? (I = HC(Qrt, {
    collapsed: k,
    "data-ci-check-section-body": !0,
    inert: w,
    children: T
  }), e[16] = k, e[17] = w, e[18] = T, e[19] = I) : I = e[19];
  let A;
  return e[20] !== n || e[21] !== S || e[22] !== I ? (A = $7e("div", {
    "data-status": n,
    children: [S, I]
  }), e[20] = n, e[21] = S, e[22] = I, e[23] = A) : A = e[23], A;
}
function Q1T(t) {
  const e = gHi(10),
    {
      overall: n,
      variant: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-so031l glass-1q0q8m5 glass-1g95lbd glass-1ciwos8"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-so031l glass-1q0q8m5 glass-1g95lbd glass-1ciwos8 glass-91utuq"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(i === "pr-tab") << 0];
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = HC("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy",
    children: HC("span", {
      className: "glass-1wm8ruf glass-1yl5bsf glass-1wd3ewq",
      children: "Overall findings"
    })
  }), e[1] = o) : o = e[1];
  let a;
  e[2] !== n.summary ? (a = HC("p", {
    className: "glass-1wm8ruf glass-1evy7pa glass-19aaqeu glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: n.summary
  }), e[2] = n.summary, e[3] = a) : a = e[3];
  let l;
  e[4] !== n.themes ? (l = n.themes && n.themes.length > 0 ? HC("ul", {
    className: "glass-1k5org8 glass-1yf7rl7 glass-at24cr glass-j3b58b glass-193t4r6 glass-taz4m5",
    children: n.themes.map(Z1T)
  }) : null, e[4] = n.themes, e[5] = l) : l = e[5];
  let c;
  return e[6] !== s || e[7] !== a || e[8] !== l ? (c = $7e("section", {
    "aria-label": "Investigation findings",
    ...s,
    children: [o, a, l]
  }), e[6] = s, e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function Z1T(t) {
  return HC("li", {
    className: "glass-1wm8ruf glass-1evy7pa glass-19aaqeu",
    children: t
  }, t);
}