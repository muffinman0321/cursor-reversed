function ukT(t) {
  const e = sDt(30),
    {
      comment: n,
      currentUserLoginSet: i,
      isFirst: r,
      isLast: s,
      reviewThreadActions: o
    } = t;
  let a;
  e[0] !== n.authorLogin || e[1] !== n.authorName ? (a = j7e({
    login: n.authorLogin,
    name: n.authorName
  }), e[0] = n.authorLogin, e[1] = n.authorName, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n.authorLogin || e[4] !== n.id || e[5] !== i || e[6] !== o ? (c = HF_(n.authorLogin, i) ? cH(WF_, {
    onDelete: () => o.deleteComment({
      commentId: n.id,
      commentKind: "ISSUE"
    })
  }) : void 0, e[3] = n.authorLogin, e[4] = n.id, e[5] = i, e[6] = o, e[7] = c) : c = e[7];
  const u = c;
  let d;
  e[8] !== l || e[9] !== n.avatarUrl ? (d = [{
    name: l,
    avatarUrl: n.avatarUrl
  }], e[8] = l, e[9] = n.avatarUrl, e[10] = d) : d = e[10];
  let h;
  e[11] !== n.body ? (h = n.body?.trim(), e[11] = n.body, e[12] = h) : h = e[12];
  let p;
  e[13] !== n.bodyHtml ? (p = n.bodyHtml?.trim(), e[13] = n.bodyHtml, e[14] = p) : p = e[14];
  let f;
  e[15] !== n.authorLogin || e[16] !== n.authorName || e[17] !== n.createdAt ? (f = {
    authorLogin: n.authorLogin,
    authorName: n.authorName,
    createdAt: n.createdAt,
    kind: "top-level-comment"
  }, e[15] = n.authorLogin, e[16] = n.authorName, e[17] = n.createdAt, e[18] = f) : f = e[18];
  let g;
  return e[19] !== l || e[20] !== n.authorLogin || e[21] !== n.createdAt || e[22] !== u || e[23] !== r || e[24] !== s || e[25] !== d || e[26] !== h || e[27] !== p || e[28] !== f ? (g = cH($Bn, {
    actor: l,
    actorLogin: n.authorLogin,
    avatars: d,
    body: h,
    bodyHtml: p,
    commentMeta: f,
    createdAt: n.createdAt,
    icon: void 0,
    isFirst: r,
    isLast: s,
    lineActions: u,
    tone: "neutral",
    verb: void 0
  }), e[19] = l, e[20] = n.authorLogin, e[21] = n.createdAt, e[22] = u, e[23] = r, e[24] = s, e[25] = d, e[26] = h, e[27] = p, e[28] = f, e[29] = g) : g = e[29], g;
}
function dkT(t) {
  const e = sDt(15),
    {
      currentUserLoginSet: n,
      group: i,
      isFirst: r,
      isLast: s,
      reviewThreadActions: o
    } = t;
  let a;
  e[0] !== i.authorLogin || e[1] !== i.authorName ? (a = j7e({
    login: i.authorLogin,
    name: i.authorName
  }), e[0] = i.authorLogin, e[1] = i.authorName, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== l || e[4] !== i.avatarUrl ? (c = [{
    name: l,
    avatarUrl: i.avatarUrl
  }], e[3] = l, e[4] = i.avatarUrl, e[5] = c) : c = e[5];
  let u;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (u = cH("span", {
    children: "left comments"
  }), e[6] = u) : u = e[6];
  let d;
  return e[7] !== l || e[8] !== n || e[9] !== i.threads || e[10] !== r || e[11] !== s || e[12] !== o || e[13] !== c ? (d = cH($Bn, {
    actor: l,
    avatars: c,
    body: void 0,
    createdAt: void 0,
    icon: void 0,
    inlineThreads: i.threads,
    isFirst: r,
    isLast: s,
    currentUserLoginSet: n,
    reviewThreadActions: o,
    tone: "neutral",
    verb: u
  }), e[7] = l, e[8] = n, e[9] = i.threads, e[10] = r, e[11] = s, e[12] = o, e[13] = c, e[14] = d) : d = e[14], d;
}
function hkT(t) {
  const e = sDt(23),
    {
      group: n,
      isFirst: i,
      isLast: r
    } = t;
  let s;
  e[0] !== n.actor ? (s = n.actor ? j7e({
    login: n.actor.login,
    name: n.actor.name
  }) : "", e[0] = n.actor, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n.actor?.avatarUrl ? (a = n.actor?.avatarUrl?.trim() || void 0, e[2] = n.actor?.avatarUrl, e[3] = a) : a = e[3];
  const l = a,
    c = n.reviewers.length > 0,
    u = n.kind === "removed" ? "removed review requests" : "requested reviews",
    d = o || "Reviewer";
  let h;
  e[4] !== l || e[5] !== d ? (h = [{
    name: d,
    avatarUrl: l
  }], e[4] = l, e[5] = d, e[6] = h) : h = e[6];
  const p = c ? " from" : "";
  let f;
  e[7] !== p || e[8] !== u ? (f = HBn("span", {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9",
    children: [u, p]
  }), e[7] = p, e[8] = u, e[9] = f) : f = e[9];
  let g;
  e[10] !== n.reviewers || e[11] !== c ? (g = c ? cH(pkT, {
    reviewers: n.reviewers
  }) : null, e[10] = n.reviewers, e[11] = c, e[12] = g) : g = e[12];
  let _;
  e[13] !== f || e[14] !== g ? (_ = HBn("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr",
    children: [f, g]
  }), e[13] = f, e[14] = g, e[15] = _) : _ = e[15];
  let b;
  return e[16] !== o || e[17] !== n.createdAt || e[18] !== i || e[19] !== r || e[20] !== h || e[21] !== _ ? (b = cH($Bn, {
    actor: o,
    avatars: h,
    body: void 0,
    createdAt: n.createdAt,
    icon: "eye",
    isFirst: i,
    isLast: r,
    tone: "neutral",
    verb: _
  }), e[16] = o, e[17] = n.createdAt, e[18] = i, e[19] = r, e[20] = h, e[21] = _, e[22] = b) : b = e[22], b;
}
function pkT(t) {
  const e = sDt(23),
    {
      reviewers: n
    } = t;
  let i, r, s, o, a;
  if (e[0] !== n) {
    const p = n.slice(0, f4_);
    i = n.length - p.length, a = "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-4b2ntj glass-1qlqyl8 glass-15bjb6t", r = "true", s = "glass-3nfvp2 glass-6s0dn4 glass-2lah0s glass-1vd3t3d", o = p.map(mkT), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else i = e[1], r = e[2], s = e[3], o = e[4], a = e[5];
  let l;
  e[6] !== i ? (l = i > 0 && HBn("span", {
    className: "glass-2lah0s glass-16pgfxj glass-rwqdqc glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-15kz4h8 glass-lup9mm glass-1e7ydrk glass-14ndyrl glass-1i4c3av glass-i07v4r glass-4b2ntj glass-y5h43f glass-ss6m8b glass-o5v014",
    children: ["+", i]
  }), e[6] = i, e[7] = l) : l = e[7];
  let c;
  e[8] !== r || e[9] !== s || e[10] !== o || e[11] !== l ? (c = HBn("span", {
    "aria-hidden": r,
    className: s,
    children: [o, l]
  }), e[8] = r, e[9] = s, e[10] = o, e[11] = l, e[12] = c) : c = e[12];
  let u;
  if (e[13] !== n) {
    let p;
    e[15] !== n.length ? (p = (f, g) => cH("span", {
      role: "listitem",
      title: f.label,
      ...{
        0: {
          className: "glass-3nfvp2 glass-euugli glass-19aaqeu"
        },
        1: {
          className: "glass-3nfvp2 glass-euugli glass-19aaqeu glass-1wid7tw glass-1k60g7q glass-1ycgnsg"
        }
      }[(g < n.length - 1) << 0],
      children: f.label
    }, f.id), e[15] = n.length, e[16] = p) : p = e[16], u = n.map(p), e[13] = n, e[14] = u;
  } else u = e[14];
  let d;
  e[17] !== u ? (d = cH("span", {
    "aria-label": "Requested reviewers",
    role: "list",
    className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-11twubx glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-15bjb6t",
    children: u
  }), e[17] = u, e[18] = d) : d = e[18];
  let h;
  return e[19] !== a || e[20] !== c || e[21] !== d ? (h = HBn("span", {
    className: a,
    children: [c, d]
  }), e[19] = a, e[20] = c, e[21] = d, e[22] = h) : h = e[22], h;
}
function mkT(t, e) {
  return cH("span", {
    ...{
      0: {
        className: "glass-3nfvp2 glass-2lah0s glass-1i4c3av glass-2jzcho glass-16pgfxj glass-rwqdqc"
      },
      1: {
        className: "glass-3nfvp2 glass-2lah0s glass-1i4c3av glass-2jzcho glass-16pgfxj glass-j3b58b"
      }
    }[(e === 0) << 0],
    children: cH(rG, {
      alt: "",
      fallback: t.label.slice(0, 1).toUpperCase(),
      size: "sm",
      src: t.avatarUrl
    })
  }, t.id);
}
var f4_,
  fkT = L({
    "pr-activity-rows.react.js"() {
      "use strict";

      E(), Rt(), nDt(), ikT(), CXe(), xAc(), AUs(), skT(), f4_ = 5;
    }
  });
function gkT({
  discussionsError: t,
  timelineError: e
}) {
  if (!t && !e) return;
  let n;
  t && e ? n = "discussions and timeline" : t ? n = "discussions" : n = "timeline";
  const i = [],
    r = t?.message?.trim();
  r && i.push(r);
  const s = e?.message?.trim();
  return s && s !== r && i.push(s), i.length === 0 ? `Failed to load ${n}.` : `Failed to load ${n}: ${i.join("; ")}`;
}
var vkT = L({
  "pr-reviews-load-failure.js"() {
    "use strict";

    E();
  }
});
import { c as mRc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as yK, jsxs as $ht, Fragment as _kT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function bkT(t) {
  const e = mRc(46),
    {
      commits: n,
      commitsIsLoading: i,
      currentUserLogins: r,
      discussions: s,
      pullRequestState: o,
      reviewThreadActions: a,
      requestedReviewers: l,
      timeline: c
    } = t,
    {
      events: u,
      isLoading: d,
      error: h,
      hasNextPage: p
    } = c,
    {
      threads: f,
      topLevelComments: g,
      isLoading: _,
      error: b
    } = s,
    y = f.length > 0 || g.length > 0;
  let S;
  e[0] !== r ? (S = new Set(r.map(SkT)), e[0] = r, e[1] = S) : S = e[1];
  const k = S;
  let w;
  e[2] !== n || e[3] !== u || e[4] !== o || e[5] !== l || e[6] !== f || e[7] !== g ? (w = DST({
    commits: n,
    threads: f,
    topLevelComments: g,
    events: u,
    pullRequestState: o,
    requestedReviewers: l
  }), e[2] = n, e[3] = u, e[4] = o, e[5] = l, e[6] = f, e[7] = g, e[8] = w) : w = e[8];
  const T = w,
    I = ykT;
  if (IST({
    commitsLoading: i,
    timelineLoading: d,
    discussionsLoading: _
  })) {
    let ie;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (ie = I(yK(e6, {
      label: "Loading reviews"
    })), e[9] = ie) : ie = e[9], ie;
  }
  let A;
  e[10] !== l ? (A = l.length > 0 ? yK(wkT, {
    reviewers: l
  }) : null, e[10] = l, e[11] = A) : A = e[11];
  const P = A;
  let M;
  e[12] !== b || e[13] !== h ? (M = b && h ? gkT({
    discussionsError: b,
    timelineError: h
  }) : void 0, e[12] = b, e[13] = h, e[14] = M) : M = e[14];
  const N = M;
  if (N && !P && !y && u.length === 0) {
    let ie;
    return e[15] !== N ? (ie = I(yK(yp, {
      body: N
    })), e[15] = N, e[16] = ie) : ie = e[16], ie;
  }
  let O;
  e[17] !== N || e[18] !== b || e[19] !== y ? (O = !N && !y && b ? yK(kkT, {
    error: b
  }) : null, e[17] = N, e[18] = b, e[19] = y, e[20] = O) : O = e[20];
  const U = O;
  let j;
  e[21] !== N || e[22] !== h || e[23] !== u ? (j = !N && h && u.length === 0 ? yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-dx8idz glass-2b8uid glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
    children: $ht(Jt, {
      color: "tertiary",
      size: "md",
      children: ["Failed to load timeline", h.message ? `: ${h.message}` : "."]
    })
  }) : null, e[21] = N, e[22] = h, e[23] = u, e[24] = j) : j = e[24];
  const $ = j;
  let H;
  e[25] !== N ? (H = N ? yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-dx8idz glass-2b8uid glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
    children: yK(Jt, {
      color: "tertiary",
      size: "md",
      children: N
    })
  }) : null, e[25] = N, e[26] = H) : H = e[26];
  const W = H;
  let z;
  e[27] !== T || e[28] !== k || e[29] !== u || e[30] !== p || e[31] !== a ? (z = T.length > 0 ? $ht(_kT, {
    children: [yK("ol", {
      className: "glass-e8uvvx glass-1ghz6dp glass-1t8xvyj glass-1jkygx glass-1dbk7ps glass-91utuq glass-78zum5 glass-dt5ytf glass-1qqbgdy",
      children: T.map((ie, re) => yK("li", {
        className: "glass-euugli",
        children: yK(okT, {
          currentUserLoginSet: k,
          event: ie,
          isFirst: re === 0,
          isLast: re === T.length - 1,
          reviewThreadActions: a
        })
      }, ie.id))
    }), p && $ht("div", {
      className: "glass-13ly8rp glass-10cfkro glass-20eq2h glass-91utuq glass-1wm8ruf glass-4b2ntj glass-2b8uid",
      children: ["Showing the first ", u.length, " events."]
    })]
  }) : null, e[27] = T, e[28] = k, e[29] = u, e[30] = p, e[31] = a, e[32] = z) : z = e[32];
  const K = z,
    G = !P && !U && !K && !$ && !W,
    Y = o?.prUrl;
  let Q;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
  }, e[33] = Q) : Q = e[33];
  let X;
  e[34] !== G ? (X = G && yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-11twubx glass-dx8idz glass-2b8uid glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
    children: yK(Jt, {
      color: "tertiary",
      size: "md",
      children: "No activity yet"
    })
  }), e[34] = G, e[35] = X) : X = e[35];
  let ee;
  e[36] !== K || e[37] !== W || e[38] !== U || e[39] !== P || e[40] !== X || e[41] !== $ ? (ee = yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-5yr21d glass-b3r6kr",
    children: $ht(Uf, {
      className: Q.className,
      children: [P, U, K, $, W, X]
    })
  }), e[36] = K, e[37] = W, e[38] = U, e[39] = P, e[40] = X, e[41] = $, e[42] = ee) : ee = e[42];
  let te;
  return e[43] !== ee || e[44] !== Y ? (te = yK(vyT, {
    prUrl: Y,
    children: ee
  }), e[43] = ee, e[44] = Y, e[45] = te) : te = e[45], te;
}
function ykT(t) {
  return yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-5yr21d glass-b3r6kr glass-1odjw0f",
    children: t
  });
}
function SkT(t) {
  return t.toLowerCase();
}
function kkT(t) {
  const e = mRc(2),
    {
      error: n
    } = t,
    i = n.message ? `: ${n.message}` : ".";
  let r;
  return e[0] !== i ? (r = yK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1t8xvyj glass-1jkygx glass-1o7kk3e glass-usxwy5",
    children: $ht(Jt, {
      color: "tertiary",
      size: "md",
      children: ["Failed to load discussions", i]
    })
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function wkT(t) {
  const e = mRc(17),
    {
      reviewers: n
    } = t;
  let i, r, s, o, a;
  if (e[0] !== n) {
    const d = n.slice(0, g4_);
    i = n.length - d.length, o = "glass-78zum5 glass-6s0dn4 glass-ozqiw3 glass-pkkfsy glass-u0aao5 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-91utuq glass-7wzq59 glass-13vifvy glass-oegz02 glass-1ys0zz1 glass-11wthnw glass-4b2ntj glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-dpb96d glass-2q1x1w", e[6] === Symbol.for("react.memo_cache_sentinel") ? (a = yK("span", {
      className: "glass-2lah0s glass-4b2ntj",
      children: "Awaiting review from"
    }), e[6] = a) : a = e[6], r = "glass-3nfvp2 glass-6s0dn4 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-ozqiw3 glass-11twubx glass-euugli glass-b3r6kr", s = d.map((h, p) => {
      const f = j7e({
        login: h.login,
        name: h.name
      });
      return $ht("span", {
        className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli",
        children: [yK(rG, {
          alt: f,
          fallback: f.slice(0, 1).toUpperCase(),
          size: "xs",
          src: h.avatarUrl
        }), yK("span", {
          className: "glass-euugli glass-193iq5w glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu",
          title: h.kind === "TEAM" ? `${h.login} (team)` : void 0,
          children: f
        }), p < d.length - 1 || i > 0 ? yK("span", {
          className: "glass-1e4uaio",
          children: ","
        }) : null]
      }, h.login);
    }), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else i = e[1], r = e[2], s = e[3], o = e[4], a = e[5];
  let l;
  e[7] !== i ? (l = i > 0 && $ht("span", {
    className: "glass-2lah0s glass-1e4uaio glass-ss6m8b",
    children: ["+", i, " more"]
  }), e[7] = i, e[8] = l) : l = e[8];
  let c;
  e[9] !== r || e[10] !== s || e[11] !== l ? (c = $ht("span", {
    className: r,
    children: [s, l]
  }), e[9] = r, e[10] = s, e[11] = l, e[12] = c) : c = e[12];
  let u;
  return e[13] !== o || e[14] !== a || e[15] !== c ? (u = $ht("div", {
    className: o,
    children: [a, c]
  }), e[13] = o, e[14] = a, e[15] = c, e[16] = u) : u = e[16], u;
}
var g4_,
  CkT = L({
    "pr-reviews-panel.react.js"() {
      "use strict";

      E(), Rt(), gce(), NST(), fkT(), CXe(), hHi(), s4_(), vkT(), g4_ = 5;
    }
  });
import { c as TkT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as EkT, use as IkT } from "./react-runtime/react/esm-index-production.js";
import { jsx as xkT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AkT(t) {
  const e = TkT(3),
    {
      children: n,
      value: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = xkT(fRc, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function _Hi() {
  const t = IkT(fRc);
  if (t === null) throw new Error("usePrTabContext must be used within a PrTabProvider");
  return t;
}
var fRc,
  bHi = L({
    "pr-tab-context.react.js"() {
      "use strict";

      E(), fRc = EkT(null);
    }
  });
function RkT(t, e) {
  if (t.username !== "" || t.password !== "") return !1;
  const i = t.hostname.toLowerCase();
  if (t.protocol === "https:" && t.port === "" && (i === "cursor.com" || i === "www.cursor.com")) return !0;
  if (!e) return !1;
  try {
    return t.origin === new URL(e).origin;
  } catch {
    return !1;
  }
}
function PkT(t, e) {
  const n = e?.pairedWebsiteUrl;
  let i;
  try {
    i = new URL(t);
  } catch {
    return;
  }
  if (!RkT(i, n)) return;
  const r = i.pathname.split("/").filter(Boolean),
    s = r[1];
  if (r.length !== 3 || r[0] !== "agents" || r[2] !== "artifacts" || s === void 0 || !pCe(s)) return;
  const o = i.searchParams.get("path");
  if (!(o === null || !o.startsWith("/") || !a6i(o))) return {
    bcId: s,
    absolutePath: o
  };
}
function MkT(t) {
  const e = HJy(t, !0);
  if (!(e === void 0 || !pCe(e.bcId) || !GJy(e.absolutePath))) return {
    bcId: e.bcId,
    absolutePath: e.absolutePath
  };
}
var DkT = L({
  "pr-artifact-video-viewer-link.js"() {
    "use strict";

    E(), _a(), vut(), R2();
  }
});
import { useCallback as NkT, useRef as LkT } from "./react-runtime/react/esm-index-production.js";
function OkT() {
  const t = Qe(Zqe),
    e = Qe(Fv),
    n = Qe(_n),
    i = Qe(Lc),
    r = Qe(eb),
    s = LkT(new Set());
  return NkT(({
    href: o,
    uri: a,
    ownerDocument: l
  }) => {
    const c = PkT(o, {
      pairedWebsiteUrl: e.getWebsiteUrl()
    }) ?? MkT(o);
    return c === void 0 ? !1 : (s.current.has(o) || (s.current.add(o), (async () => {
      try {
        const u = await t.resolveArtifactUrl(c.bcId, c.absolutePath);
        LQt({
          videoUrl: u.url,
          instantiationService: n,
          portalElement: l.body
        });
      } catch (u) {
        i.warn("[pr-artifact-video] failed to resolve artifact video URL, opening web viewer", u), await r.open(a, {
          openExternal: !0
        });
      } finally {
        s.current.delete(o);
      }
    })()), !0);
  }, [t, e, n, i, r]);
}
var FkT = L({
  "use-pr-artifact-video-link-interceptor.react.js"() {
    "use strict";

    E(), kt(), OQt(), wat(), s_(), Yn(), Cu(), Bb(), DkT();
  }
});
import { c as BkT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WBn, jsxs as UkT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jkT(t) {
  const e = BkT(19),
    {
      enabled: n,
      initialBody: i,
      prUrl: r
    } = t;
  let s;
  e[0] !== n || e[1] !== r ? (s = {
    prUrl: r,
    enabled: n
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = oOi(s),
    a = OkT();
  let l;
  e[3] !== a ? (l = {
    interceptLinkOpen: a
  }, e[3] = a, e[4] = l) : l = e[4];
  const {
      contextMenu: c,
      handleContextMenu: u
    } = CAc(l),
    d = n ? !o.isLoading : o.state !== void 0;
  if (!d && i === void 0) {
    let k;
    return e[5] === Symbol.for("react.memo_cache_sentinel") ? (k = WBn("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-5yr21d glass-b3r6kr",
      children: WBn("div", {
        "aria-hidden": "true",
        className: "glass-h8yej3 glass-9f619 glass-f6zju3 glass-v853mj glass-6apdxu glass-1lxznk glass-14cabo0 glass-jsqg12 glass-1bdsp49 glass-1eswqpl glass-11qqepr glass-u4je2i glass-gp54zk glass-aacc4m glass-zn1swp glass-zjac6x glass-8h7d86 glass-18puv4w glass-1l08vn0 glass-17nhc4k glass-1agqhaw glass-1ynuu5v glass-1wiel2y glass-shg7ol glass-shno9n glass-1kgddf5 glass-15gdltt glass-179q89y glass-j0fg6s glass-1nu657p glass-e7i5h3 glass-1cl0rmb glass-m0m7fs glass-1tggnwj glass-lru5yy glass-5vvl0s glass-1kphgrl glass-17azd6o glass-1xtmw16 glass-1n2y3dk glass-1oggir8 glass-h43uey glass-46o270 glass-390rb0 glass-1qt9rsv glass-alaa0c glass-fzd55t glass-1tciarb glass-a0kghp glass-1c95ow7 glass-vf3z2o glass-1qufmmx glass-ecte5m glass-yu01an glass-1nte0sa glass-1n2ffmb glass-1tmwtpy glass-7a51av glass-123yqth glass-ul7tcu glass-mi89q3 glass-ewcrow glass-tktzu1 glass-17b5mfp glass-13wb5yg glass-13s8bpj glass-120dk3r glass-1pnquhx glass-wgfbu9 glass-1onxjf3 glass-lp0co4 glass-1ig52do glass-1fwxapj glass-80cyia glass-1duze4w glass-14a6gnh glass-1uucc1m glass-1j510dm glass-38lcsh glass-1szp366 glass-f3uqz9 glass-1b29x3w glass-1g2k1b0 glass-1qa1ih6 glass-onqtib glass-170jfzn glass-wuzzp2 glass-1os05sc glass-ysh1oj glass-1rbdiin glass-1sv1ceh glass-mh838 glass-lpi64i glass-11trcr glass-95zerv glass-1ohxspg glass-2qjd2o glass-1265urj glass-1cuj7hr glass-vnu167 glass-1ts5qvm glass-e2vojq glass-1y0rg35 glass-1r3t97q glass-zunnwn glass-d9ydm7 glass-1fkbdfg glass-vzndr6 glass-78rzoo glass-5tp6xc glass-1usc2fm glass-tkk8kf glass-14zhpfn glass-ellp4u glass-1f9et6e glass-1bz2wlp glass-1kil5l7 glass-1sop1et glass-58m830 glass-1q6sc4k glass-1c7racm glass-q8n4qn glass-1937dv4 glass-131xcu1 glass-15n07w glass-b3vu9o glass-i98ruz glass-iumb0n glass-kx3fc9 glass-192s6yu glass-jatv6u glass-62v0eq glass-1t6wsof glass-rs39nv glass-1a2iphs glass-1ebl5ff glass-ytv7ny glass-1nx05dz glass-mlro4v glass-kfh2yr glass-1o6rfbs glass-odjkxz glass-fg14vm glass-szeuyp glass-ei2yzi glass-qt0gj6 glass-1fqvkpu glass-gvrdpm glass-ckg4t1 glass-1wki91c glass-1l2zjvm glass-gi961l glass-xu0t7e glass-nfckly glass-3sc80e glass-xuvco1 glass-gb9b19 glass-1dhwkxw glass-1slv1or glass-78zum5 glass-6s0dn4 glass-1ba4aug"
      })
    }), e[5] = k) : k = e[5], k;
  }
  const h = d ? o.state?.body ?? "" : i ?? "";
  let p, f;
  if (e[6] !== h ? (p = tyT(h), f = XbT(p), e[6] = h, e[7] = p, e[8] = f) : (p = e[7], f = e[8]), !f) {
    let k;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = WBn("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-5yr21d glass-b3r6kr",
      children: WBn(yp, {
        body: "No description"
      })
    }), e[9] = k) : k = e[9], k;
  }
  let _;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
  }, e[10] = _) : _ = e[10];
  let b;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (b = "glass-h8yej3 glass-9f619 glass-6apdxu glass-1lxznk glass-14cabo0 glass-jsqg12 glass-1bdsp49 glass-1eswqpl glass-11qqepr glass-u4je2i glass-gp54zk glass-aacc4m glass-zn1swp glass-zjac6x glass-8h7d86 glass-18puv4w glass-1l08vn0 glass-17nhc4k glass-1agqhaw glass-1ynuu5v glass-1wiel2y glass-shg7ol glass-shno9n glass-1kgddf5 glass-15gdltt glass-179q89y glass-j0fg6s glass-1nu657p glass-e7i5h3 glass-1cl0rmb glass-m0m7fs glass-1tggnwj glass-lru5yy glass-5vvl0s glass-1kphgrl glass-17azd6o glass-1xtmw16 glass-1n2y3dk glass-1oggir8 glass-h43uey glass-46o270 glass-390rb0 glass-1qt9rsv glass-alaa0c glass-fzd55t glass-1tciarb glass-a0kghp glass-1c95ow7 glass-vf3z2o glass-1qufmmx glass-ecte5m glass-yu01an glass-1nte0sa glass-1n2ffmb glass-1tmwtpy glass-7a51av glass-123yqth glass-ul7tcu glass-mi89q3 glass-ewcrow glass-tktzu1 glass-17b5mfp glass-13wb5yg glass-13s8bpj glass-120dk3r glass-1pnquhx glass-wgfbu9 glass-1onxjf3 glass-lp0co4 glass-1ig52do glass-1fwxapj glass-80cyia glass-1duze4w glass-14a6gnh glass-1uucc1m glass-1j510dm glass-38lcsh glass-1szp366 glass-f3uqz9 glass-1b29x3w glass-1g2k1b0 glass-1qa1ih6 glass-onqtib glass-170jfzn glass-wuzzp2 glass-1os05sc glass-ysh1oj glass-1rbdiin glass-1sv1ceh glass-mh838 glass-lpi64i glass-11trcr glass-95zerv glass-1ohxspg glass-2qjd2o glass-1265urj glass-1cuj7hr glass-vnu167 glass-1ts5qvm glass-e2vojq glass-1y0rg35 glass-1r3t97q glass-zunnwn glass-d9ydm7 glass-1fkbdfg glass-vzndr6 glass-78rzoo glass-5tp6xc glass-1usc2fm glass-tkk8kf glass-14zhpfn glass-ellp4u glass-1f9et6e glass-1bz2wlp glass-1kil5l7 glass-1sop1et glass-58m830 glass-1q6sc4k glass-1c7racm glass-q8n4qn glass-1937dv4 glass-131xcu1 glass-15n07w glass-b3vu9o glass-i98ruz glass-iumb0n glass-kx3fc9 glass-192s6yu glass-jatv6u glass-62v0eq glass-1t6wsof glass-rs39nv glass-1a2iphs glass-1ebl5ff glass-ytv7ny glass-1nx05dz glass-mlro4v glass-kfh2yr glass-1o6rfbs glass-odjkxz glass-fg14vm glass-szeuyp glass-ei2yzi glass-qt0gj6 glass-1fqvkpu glass-gvrdpm glass-ckg4t1 glass-1wki91c glass-1l2zjvm glass-gi961l glass-xu0t7e glass-nfckly glass-3sc80e glass-xuvco1 glass-gb9b19 glass-1dhwkxw glass-1slv1or glass-1fcjpnv glass-t1q3vd glass-1dbk7ps glass-91utuq", e[11] = b) : b = e[11];
  let y;
  e[12] !== u || e[13] !== a || e[14] !== p ? (y = WBn(Uf, {
    className: _.className,
    children: WBn(yAc, {
      bodyVariant: "block",
      clamp: !1,
      className: b,
      cleanOptions: wAc,
      confirmUntrustedLinkClicks: pUs,
      content: p,
      interceptLinkOpen: a,
      onContextMenu: u,
      remoteImageIsAllowed: pUs,
      supportHtml: !1
    })
  }), e[12] = u, e[13] = a, e[14] = p, e[15] = y) : y = e[15];
  let S;
  return e[16] !== c || e[17] !== y ? (S = UkT("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-5yr21d glass-b3r6kr",
    children: [y, c]
  }), e[16] = c, e[17] = y, e[18] = S) : S = e[18], S;
}
var $kT = L({
  "pr-tab-description.react.js"() {
    "use strict";

    E(), Rt(), HIc(), nDt(), TAc(), f5_(), FkT();
  }
});
import { createElement as HkT } from "./react-runtime/react/esm-index-production.js";
function WkT(t) {
  return t.prUrl ? iK0({
    prUrl: t.prUrl,
    adminSettingsService: t.adminSettingsService,
    experimentService: t.experimentService
  }) === rN.GRAPHITE ? v4_ : GkT(t.prUrl) : "arrow-right-up";
}
function GkT(t) {
  const e = lI(t);
  if (e?.provider === "github") return "logo-github";
  if (e?.provider === "origin") return "cursor-logo";
  const n = URL.parse(t)?.hostname.toLowerCase();
  return n === void 0 ? "arrow-right-up" : $es(n) ? "logo-github" : ZYa(n) ? "logo-gitlab" : JYa(n) || n.endsWith(".visualstudio.com") ? "logo-azure-devops" : owk(n) ? "cursor-logo" : "arrow-right-up";
}
var v4_,
  qkT = L({
    "pull-request-provider-icon.js"() {
      "use strict";

      E(), Rt(), zo(), Mu(), Ime(), nS(), v4_ = HkT(Mjp, {
        size: "1em"
      });
    }
  });
import { useCallback as IXe, useEffect as zkT, useRef as _4_, useState as gRc } from "./react-runtime/react/esm-index-production.js";
function b4_({
  currentValue: t,
  enabled: e = !0,
  onRename: n,
  renameRequested: i,
  onRenameRequestHandled: r
}) {
  const s = e && n !== void 0,
    [o, a] = gRc(!1),
    [l, c] = gRc(""),
    [u, d] = gRc(!1),
    h = _4_(!1),
    p = _4_(!1),
    f = !!i;
  f !== u && (d(f), f && s && (c(t), a(!0)));
  const g = IXe(() => {
      s && (p.current = !1, c(t), a(!0));
    }, [s, t]),
    _ = IXe(() => {
      p.current = !0, a(!1), c("");
    }, []),
    b = IXe(async () => {
      if (!h.current) {
        h.current = !0;
        try {
          const P = l.trim();
          P && P !== t && (await n?.(P));
        } finally {
          a(!1), c(""), h.current = !1, p.current = !1;
        }
      }
    }, [t, n, l]),
    y = IXe(() => {
      if (p.current) {
        p.current = !1;
        return;
      }
      b();
    }, [b]),
    S = IXe(P => {
      c(P.currentTarget.value);
    }, []),
    k = IXe(P => {
      if (P.stopPropagation(), P.key === "Enter") {
        P.preventDefault(), b();
        return;
      }
      P.key === "Escape" && (P.preventDefault(), _());
    }, [_, b]),
    w = IXe(P => {
      P.stopPropagation();
    }, []),
    T = IXe(P => {
      s && (P.stopPropagation(), P.preventDefault(), g());
    }, [s, g]),
    I = IXe(P => {
      P?.focus(), P?.select();
    }, []),
    A = IXe(P => {
      P.currentTarget.select();
    }, []);
  return zkT(() => {
    i && (p.current = !1, r?.());
  }, [r, i]), {
    cancelRename: _,
    finishRename: b,
    handleRenameBlur: y,
    handleRenameChange: S,
    handleRenameDoubleClick: T,
    handleRenameFocus: A,
    handleRenameKeyDown: k,
    isRenaming: o,
    renameInputRef: I,
    renameValue: l,
    startRename: g,
    stopRenameEventPropagation: w
  };
}
var y4_ = L({
  "use-inline-rename.react.js"() {
    "use strict";

    E();
  }
});
function S4_({
  prUrl: t,
  prRepositoryService: e,
  skipCache: n
}) {
  const i = t?.trim();
  i && L$i({
    queryClient: G1,
    queryKey: Bk.metadata(i),
    queryFn: async () => (await e.getPullRequestLifecycle(i, {
      skipCache: n,
      callsite: "pr_tab_refresh"
    })) ?? null
  });
}
function VkT(t) {
  const e = t?.trim();
  return e && G1.getQueryData(Bk.metadata(e))?.title?.trim() || void 0;
}
function GBn(t, e) {
  const n = t?.trim();
  n && G1.setQueryData(Bk.metadata(n), i => i && {
    ...i,
    ...e
  });
}
function oDt(t) {
  const e = t?.trim();
  e && G1.invalidateQueries({
    queryKey: Bk.metadata(e)
  });
}
var FUs = L({
  "pr-lifecycle-cache.js"() {
    "use strict";

    E(), Ame(), FDe(), _8s();
  }
});
import { useCallback as BUs, useRef as KkT, useState as k4_ } from "./react-runtime/react/esm-index-production.js";
function YkT({
  currentTitle: t,
  editorPanelAnalytics: e,
  prUrl: n
}) {
  const i = Qe(Lc),
    r = Qe(el),
    s = Qe(mce),
    [o, a] = k4_(!1),
    [l, c] = k4_(!1),
    u = BUs(() => {
      c(!1);
    }, []),
    d = KkT(!1),
    h = t?.trim() ?? "",
    p = BUs(async y => {
      const S = n?.trim();
      if (!S) {
        NU(e, {
          action: "edit_pr_title",
          operationKind: "github_mutation",
          outcome: "skipped",
          failureReason: "missing_pr_url"
        });
        return;
      }
      const k = y.trim(),
        w = VkT(S) ?? h;
      d.current = !0, a(!0), GBn(S, {
        title: k
      });
      try {
        try {
          await s.updatePullRequestTitle({
            prUrl: S,
            title: k
          });
        } catch (T) {
          throw GBn(S, {
            title: w
          }), oDt(S), T;
        }
        oDt(S), r.notify({
          severity: ii.Info,
          message: "Updated pull request title.",
          id: lm.editPrTitleUpdated
        }), NU(e, {
          action: "edit_pr_title",
          operationKind: "github_mutation",
          outcome: "success"
        });
      } catch (T) {
        i.error("[Glass] Failed to update PR title:", T), r.notify({
          severity: ii.Error,
          message: "Failed to update pull request title.",
          id: lm.editPrTitleFailed
        }), NU(e, {
          action: "edit_pr_title",
          operationKind: "github_mutation",
          outcome: "failure",
          failureReason: "exception"
        });
      } finally {
        d.current = !1, a(!1);
      }
    }, [e, i, h, r, n, s]),
    f = BUs(async y => {
      p(y);
    }, [p]),
    g = b4_({
      currentValue: h,
      enabled: !!n?.trim(),
      onRename: f,
      onRenameRequestHandled: u,
      renameRequested: l
    }),
    {
      startRename: _
    } = g;
  return {
    beginEditPullRequestTitle: BUs((y = w4_) => {
      if (wN(e, {
        controlGroup: y.controlGroup,
        actionSource: y.actionSource,
        action: "edit_pr_title"
      }), !n?.trim()) {
        NU(e, {
          action: "edit_pr_title",
          operationKind: "github_mutation",
          outcome: "skipped",
          failureReason: "missing_pr_url"
        });
        return;
      }
      if (d.current) {
        NU(e, {
          action: "edit_pr_title",
          operationKind: "github_mutation",
          outcome: "skipped",
          failureReason: "in_flight"
        });
        return;
      }
      y.actionSource === "menu_item" ? c(!0) : _();
    }, [e, n, _]),
    handleRenameBlur: g.handleRenameBlur,
    handleRenameChange: g.handleRenameChange,
    handleRenameFocus: g.handleRenameFocus,
    handleRenameKeyDown: g.handleRenameKeyDown,
    isRenamingPullRequestTitle: g.isRenaming,
    isSavingPullRequestTitle: o,
    renameInputRef: g.renameInputRef,
    renameValue: g.renameValue,
    stopRenameEventPropagation: g.stopRenameEventPropagation
  };
}
var w4_,
  XkT = L({
    "use-edit-pull-request-title.react.js"() {
      "use strict";

      E(), Ome(), y4_(), Yn(), Cu(), xc(), dy(), FUs(), L7e(), w4_ = {
        actionSource: "button",
        controlGroup: "secondary_action"
      };
    }
  });
import { c as QkT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function C4_(t) {
  const e = QkT(2),
    n = ji(t, iu);
  let i;
  return e[0] !== n ? (i = r => {
    n.executeCommand(VHl, r);
  }, e[0] = n, e[1] = i) : i = e[1], i;
}
var T4_ = L({
  "use-project-item-add-to-chat.react.js"() {
    "use strict";

    E(), Bm(), Yn(), Dp();
  }
});
async function ZkT(t) {
  const e = t.prNumber ? `PR #${t.prNumber}` : "this PR",
    {
      confirmed: n
    } = await t.dialogService.confirm({
      message: `Link ${e} to this agent?`,
      detail: `Cursor will start tracking pull request branch "${t.branchName}" for this agent. The PR itself is not affected on GitHub.`,
      primaryButton: "Link"
    });
  if (!n) return {
    kind: "cancelled"
  };
  try {
    return t.linkAssociatedBranch(t.repoPath, t.branchName), {
      kind: "success"
    };
  } catch (i) {
    return {
      kind: "failure",
      error: i
    };
  }
}
var JkT = L({
  "link-pull-request-flow.js"() {
    "use strict";

    E();
  }
});
function e0T({
  prStack: t,
  prUrl: e
}) {
  const {
    stack: n,
    status: i,
    layoutMembers: r
  } = t;
  if (n !== null && e !== void 0 && (i === "answered" || n.membersKnownIncomplete !== !0)) return {
    kind: "counted",
    prCount: t0T({
      layoutMembers: r,
      currentId: ap(e)
    })
  };
  switch (i) {
    case "answered":
      return {
        kind: "counted",
        prCount: 1
      };
    case "failed":
      return {
        kind: "failed"
      };
    case "pending":
      return {
        kind: "pending"
      };
  }
}
function t0T({
  layoutMembers: t,
  currentId: e
}) {
  const n = new Map(t.map(s => [s.node.id, s]));
  let i = 1,
    r = n.get(e)?.node.parentId ?? null;
  for (; r !== null;) {
    const s = n.get(r);
    if (s === void 0 || !n0T(s.state)) break;
    i += 1, r = s.node.parentId;
  }
  return i;
}
function n0T(t) {
  switch (t) {
    case "open":
    case "draft":
      return !0;
    case "merged":
    case "closed":
    case "unknown":
      return !1;
  }
}
var i0T = L({
  "pr-stack-merge.js"() {
    "use strict";

    E(), nS();
  }
});
function yHi({
  id: t,
  childIdsById: e,
  included: n,
  memo: i,
  walking: r
}) {
  const s = i.get(t);
  if (s !== void 0) return s;
  if (r.has(t)) return 1;
  r.add(t);
  const o = (e.get(t) ?? []).filter(l => n.has(l)),
    a = o.length === 0 ? 1 : 1 + Math.max(...o.map(l => yHi({
      id: l,
      childIdsById: e,
      included: n,
      memo: i,
      walking: r
    })));
  return r.delete(t), i.set(t, a), a;
}
function vRc(t, e, n) {
  if (t.length < 2) return t;
  const i = new Map();
  return [...t].sort((r, s) => yHi({
    id: s,
    childIdsById: e,
    included: n,
    memo: i,
    walking: new Set()
  }) - yHi({
    id: r,
    childIdsById: e,
    included: n,
    memo: i,
    walking: new Set()
  }));
}
function r0T(t, e) {
  const n = new Map(),
    i = new Map();
  for (const d of t) e.has(d.id) && (n.set(d.id, d), i.set(d.id, d.childIds));
  const r = [],
    s = new Set(),
    o = d => {
      if (!e.has(d) || s.has(d)) return;
      s.add(d);
      const h = n.get(d);
      if (h === void 0) return;
      const p = vRc(h.childIds, i, e).filter(f => e.has(f));
      for (const f of p) o(f);
      r.push(d);
    },
    a = [...n.values()].filter(d => d.parentId === null || !e.has(d.parentId)),
    l = a.filter(d => d.parentId === null),
    c = a.filter(d => d.parentId !== null),
    u = new Map();
  for (const d of c) {
    const h = d.parentId;
    if (h === null) continue;
    const p = u.get(h) ?? [];
    p.push(d.id), u.set(h, p);
  }
  for (const [d, h] of u) {
    const p = t.find(g => g.id === d),
      f = vRc(p?.childIds ?? h, i, new Set(h)).filter(g => h.includes(g));
    for (const g of f) o(g);
    for (const g of h) o(g);
  }
  for (const d of l) o(d.id);
  for (const d of e) o(d);
  return r;
}