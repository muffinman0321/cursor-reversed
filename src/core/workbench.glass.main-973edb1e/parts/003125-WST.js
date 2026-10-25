function WST(t) {
  const e = HST(50),
    {
      onResolveStateChange: n,
      reviewThreadActions: i,
      suggestedReplyBody: r,
      thread: s
    } = t,
    o = fN();
  let a;
  e[0] !== r ? (a = r?.trim() ?? "", e[0] = r, e[1] = a) : a = e[1];
  const l = a,
    [c, u] = dRc(l),
    [d, h] = dRc(l.length > 0),
    [p, f] = dRc(void 0);
  let g;
  e[2] !== c ? (g = c.trim(), e[2] = c, e[3] = g) : g = e[3];
  const _ = g,
    b = !s.isResolved && !s.isOutdated,
    y = b && _.length > 0,
    S = o.displayName || "You";
  let k;
  e: {
    const le = o.displayName.trim().toLowerCase();
    if (le.length === 0) {
      k = void 0;
      break e;
    }
    for (let ce = s.comments.length - 1; ce >= 0; ce = ce - 1, ce) {
      const ae = s.comments[ce];
      if ((ae.authorName ?? ae.authorLogin)?.trim().toLowerCase() === le && ae.avatarUrl) {
        k = ae.avatarUrl;
        break e;
      }
    }
    k = void 0;
  }
  const w = k,
    T = o.profilePictureUrl ?? w;
  let I;
  e[4] !== p ? (I = () => {
    p && f(void 0);
  }, e[4] = p, e[5] = I) : I = e[5];
  const A = I;
  let P;
  e[6] !== y || e[7] !== i || e[8] !== s.id || e[9] !== _ ? (P = () => {
    if (!y) return;
    const le = _;
    u(""), h(!1), f(void 0), i.replyToThread({
      threadId: s.id,
      body: le
    }).catch(ce => {
      u(le), h(!0), f(hRc(ce, "Failed to reply to review thread."));
    });
  }, e[6] = y, e[7] = i, e[8] = s.id, e[9] = _, e[10] = P) : P = e[10];
  const M = P;
  let N;
  e[11] !== M ? (N = le => {
    le.preventDefault(), M();
  }, e[11] = M, e[12] = N) : N = e[12];
  const O = N;
  let U;
  e[13] !== M ? (U = le => {
    le.key === "Enter" && (vr ? le.metaKey : le.ctrlKey) && !le.nativeEvent.isComposing && (le.preventDefault(), M());
  }, e[13] = M, e[14] = U) : U = e[14];
  const j = U;
  let $;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? ($ = () => {
    u(""), f(void 0), h(!1);
  }, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  e[16] !== n || e[17] !== i || e[18] !== s.id ? (W = () => {
    f(void 0), n?.(!0), i.resolveThread(s.id).catch(le => {
      n?.(!1), f(hRc(le, "Failed to resolve review thread."));
    });
  }, e[16] = n, e[17] = i, e[18] = s.id, e[19] = W) : W = e[19];
  const z = W;
  let K;
  e[20] !== n || e[21] !== i || e[22] !== s.id ? (K = () => {
    f(void 0), n?.(!1), i.unresolveThread(s.id).catch(le => {
      n?.(!0), f(hRc(le, "Failed to reopen review thread."));
    });
  }, e[20] = n, e[21] = i, e[22] = s.id, e[23] = K) : K = e[23];
  const G = K;
  let Y;
  e[24] !== z || e[25] !== G || e[26] !== s.isResolved ? (Y = s.isResolved ? W7e(Fn, {
    onClick: G,
    variant: "outline",
    children: "Reopen conversation"
  }) : W7e(Fn, {
    onClick: z,
    variant: "outline",
    children: "Resolve conversation"
  }), e[24] = z, e[25] = G, e[26] = s.isResolved, e[27] = Y) : Y = e[27];
  const Q = Y,
    X = !b && !p;
  let ee;
  e[28] !== S || e[29] !== y || e[30] !== A || e[31] !== p || e[32] !== j || e[33] !== O || e[34] !== d || e[35] !== T || e[36] !== c || e[37] !== b ? (ee = b && LUs("form", {
    className: "glass-rvj5dj glass-1qpdrs7 glass-1cy8zhl glass-ehausa",
    onSubmit: O,
    children: [W7e("span", {
      className: "glass-3nfvp2 glass-r9ek0c",
      children: W7e(rG, {
        alt: S,
        fallback: S.slice(0, 1).toUpperCase(),
        size: "sm",
        src: T
      })
    }), W7e(Fu.Root, {
      layout: "textarea",
      size: "lg",
      children: W7e(Fu.Textarea, {
        "aria-label": "Reply to review thread",
        maxRows: 6,
        onChange: le => {
          u(le.target.value), h(!0), A();
        },
        onFocus: () => h(!0),
        onKeyDown: j,
        placeholder: "Reply...",
        rootStyle: p4_.replyTextarea,
        value: c
      })
    }), (d || p) && LUs("div", {
      className: "glass-1npkx4u glass-78zum5 glass-6s0dn4 glass-1qughib glass-ehausa",
      children: [p && W7e("span", {
        role: "alert",
        className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wm8ruf glass-1jh5svw",
        children: p
      }), LUs("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-11twubx glass-8x9d4c",
        children: [W7e(Fn, {
          onClick: H,
          type: "button",
          variant: "ghost",
          children: "Cancel"
        }), W7e(Fn, {
          tone: "monochrome",
          disabled: !y,
          type: "submit",
          variant: "primary",
          children: "Reply"
        })]
      })]
    })]
  }), e[28] = S, e[29] = y, e[30] = A, e[31] = p, e[32] = j, e[33] = O, e[34] = d, e[35] = T, e[36] = c, e[37] = b, e[38] = ee) : ee = e[38];
  let te;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-1nhvcw1 glass-ehausa glass-1t8xvyj glass-178xt8z glass-13fuv20 glass-1w002xl"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-1nhvcw1 glass-ehausa glass-1w002xl glass-exx8yu glass-972fbf glass-1ejq31n"
    }
  }, e[39] = te) : te = e[39];
  const ie = te[!!X << 0];
  let re;
  e[40] !== Q || e[41] !== ie ? (re = W7e("div", {
    ...ie,
    children: Q
  }), e[40] = Q, e[41] = ie, e[42] = re) : re = e[42];
  let se;
  e[43] !== p || e[44] !== b ? (se = !b && p && W7e("span", {
    role: "alert",
    className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1wm8ruf glass-1jh5svw",
    children: p
  }), e[43] = p, e[44] = b, e[45] = se) : se = e[45];
  let oe;
  return e[46] !== ee || e[47] !== re || e[48] !== se ? (oe = LUs("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-15wvsb0 glass-178xt8z glass-13fuv20 glass-1w002xl glass-jbqb8w",
    children: [ee, re, se]
  }), e[46] = ee, e[47] = re, e[48] = se, e[49] = oe) : oe = e[49], oe;
}
var p4_,
  GST = L({
    "pr-discussion-thread-footer.react.js"() {
      "use strict";

      E(), Rt(), Ri(), HM(), p4_ = {
        replyTextarea: {
          kLWn49: "glass-1evy7pa",
          $$css: !0
        }
      };
    }
  });
import { c as qST } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zST } from "./react-runtime/react/esm-index-production.js";
import { jsx as jEe, jsxs as cin, Fragment as VST } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KST(t, e) {
  const n = new Map();
  for (const i of t.comments) {
    if (!FAc(i.authorLogin, e)) continue;
    const r = i.body.trim(),
      s = oRc({
        rawBody: r,
        bodyHtml: i.bodyHtml
      });
    n.set(i.id, {
      cursorComment: UF_({
        authorLogin: i.authorLogin,
        provider: e,
        rawContent: r,
        renderedContent: s
      }),
      renderedContent: s
    });
  }
  return n;
}
function YST(t) {
  for (const e of t.comments) {
    const n = e.diffHunk?.trim();
    if (n) return n;
  }
}
function XST(t) {
  const e = qST(48),
    {
      currentUserLoginSet: n,
      defaultCollapsed: i,
      hideDiffHunk: r,
      reviewThreadActions: s,
      suggestedReplyBody: o,
      thread: a
    } = t;
  let l;
  e[0] !== a ? (l = YST(a), e[0] = a, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== i || e[3] !== a.isOutdated || e[4] !== a.isResolved ? (u = () => i ?? (a.isOutdated || a.isResolved), e[2] = i, e[3] = a.isOutdated, e[4] = a.isResolved, e[5] = u) : u = e[5];
  const [d, h] = zST(u),
    p = OAc();
  let f;
  e[6] !== p || e[7] !== a ? (f = KST(a, p), e[6] = p, e[7] = a, e[8] = f) : f = e[8];
  const g = f;
  let _;
  e: {
    for (const X of g.values()) if ($F_(X.cursorComment)) {
      _ = !0;
      break e;
    }
    _ = !1;
  }
  const b = _;
  let y;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    h(QST);
  }, e[9] = y) : y = e[9];
  const S = y,
    k = a.comments.length,
    w = `${d ? "Expand" : "Collapse"} ${k} ${k === 1 ? "comment" : "comments"}`,
    T = d || void 0,
    I = a.isOutdated || void 0,
    A = a.isResolved || void 0,
    P = !d;
  let M;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (M = {
    0: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-u0aao5 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1lfpczk glass-so031l glass-1q0q8m5 glass-17fyfba glass-1wm8ruf glass-1evy7pa glass-euugli glass-972fbf glass-gfja2r glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1b16gh4 glass-1heor9g glass-1ypdohk glass-jb2p0i glass-1yc453h glass-87ps6o glass-jbqb8w glass-1sjiwpj glass-15406qy glass-7pq1vu glass-6ekqhr glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx"
    },
    1: {
      className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-u0aao5 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1lfpczk glass-17fyfba glass-1wm8ruf glass-1evy7pa glass-euugli glass-972fbf glass-gfja2r glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1b16gh4 glass-1heor9g glass-1ypdohk glass-jb2p0i glass-1yc453h glass-87ps6o glass-jbqb8w glass-1sjiwpj glass-15406qy glass-7pq1vu glass-6ekqhr glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-1qhh985 glass-1sy0etr"
    }
  }, e[10] = M) : M = e[10];
  const N = M[!!d << 0];
  let O;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    0: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-4b2ntj glass-11xpdln glass-7pq1vu glass-6ekqhr"
    },
    1: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm glass-4b2ntj glass-11xpdln glass-7pq1vu glass-6ekqhr glass-9tu13d"
    }
  }, e[11] = O) : O = e[11];
  const U = O[!!d << 0];
  let j;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (j = jEe($t, {
    name: "chevron-down",
    size: 10
  }), e[12] = j) : j = e[12];
  let $;
  e[13] !== U ? ($ = jEe("span", {
    "aria-hidden": !0,
    ...U,
    children: j
  }), e[13] = U, e[14] = $) : $ = e[14];
  let H;
  e[15] !== a.path ? (H = jEe("span", {
    title: a.path,
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-mp0stv glass-1wd3ewq glass-j3b58b",
    children: a.path
  }), e[15] = a.path, e[16] = H) : H = e[16];
  let W;
  e[17] !== k || e[18] !== b ? (W = !b && cin("span", {
    className: "glass-2lah0s glass-y5h43f glass-1e4uaio glass-ss6m8b",
    children: [k, " ", k === 1 ? "comment" : "comments"]
  }), e[17] = k, e[18] = b, e[19] = W) : W = e[19];
  let z;
  e[20] !== a.isOutdated ? (z = a.isOutdated && jEe("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-1ja60sm glass-8nignz glass-1izesbo glass-13ebx5f",
    children: "Stale"
  }), e[20] = a.isOutdated, e[21] = z) : z = e[21];
  let K;
  e[22] !== a.isResolved ? (K = a.isResolved && cin("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-1ja60sm glass-4b2ntj",
    children: [jEe($t, {
      "aria-hidden": !0,
      name: "check",
      size: "sm"
    }), "Resolved"]
  }), e[22] = a.isResolved, e[23] = K) : K = e[23];
  let G;
  e[24] !== N || e[25] !== $ || e[26] !== H || e[27] !== W || e[28] !== z || e[29] !== K || e[30] !== P || e[31] !== w ? (G = cin("button", {
    "aria-expanded": P,
    "aria-label": w,
    title: w,
    type: "button",
    onClick: S,
    ...N,
    children: [$, H, W, z, K]
  }), e[24] = N, e[25] = $, e[26] = H, e[27] = W, e[28] = z, e[29] = K, e[30] = P, e[31] = w, e[32] = G) : G = e[32];
  let Y;
  e[33] !== g || e[34] !== n || e[35] !== c || e[36] !== r || e[37] !== d || e[38] !== s || e[39] !== o || e[40] !== a ? (Y = !d && cin(VST, {
    children: [!r && c && jEe(jST, {
      diffHunk: c,
      thread: a
    }), jEe("ul", {
      "data-discussion-comments": !0,
      className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-17ak5pl glass-ehausa glass-1ghz6dp glass-e8uvvx",
      children: a.comments.map((X, ee) => {
        const te = g.get(X.id),
          ie = $F_(te?.cursorComment),
          re = s !== void 0 && HF_(X.authorLogin, n) ? jEe(WF_, {
            onDelete: () => s.deleteComment({
              commentId: X.id,
              commentKind: "REVIEW"
            })
          }) : void 0;
        return cin("li", {
          "data-productized-cursor-comment": ie || void 0,
          ...{
            0: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp"
            },
            4: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-178xt8z glass-13fuv20 glass-1w002xl glass-1t8xvyj"
            },
            2: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-1n2onr6"
            },
            6: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-178xt8z glass-13fuv20 glass-1w002xl glass-1t8xvyj glass-1n2onr6"
            },
            1: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-mwkg8p"
            },
            5: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-178xt8z glass-13fuv20 glass-1w002xl glass-1t8xvyj glass-mwkg8p"
            },
            3: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-1n2onr6 glass-mwkg8p"
            },
            7: {
              className: "glass-78zum5 glass-dt5ytf glass-1fn2sgp glass-178xt8z glass-13fuv20 glass-1w002xl glass-1t8xvyj glass-1n2onr6 glass-mwkg8p"
            }
          }[(ee > 0) << 2 | !!ie << 1 | !!ie << 0],
          children: [ie ? cin("div", {
            className: "glass-10l6tqk glass-8hg36d glass-7zl9wm glass-1vjfegm glass-78zum5 glass-6s0dn4 glass-47corl",
            children: [jEe(rRc, {
              className: "glass-67bb7w glass-2lah0s glass-1wm8ruf glass-1e4uaio glass-ss6m8b",
              iso: X.createdAt
            }), re && jEe("span", {
              className: "glass-3nfvp2 glass-67bb7w",
              children: re
            })]
          }) : jEe(_1T, {
            actions: re,
            authorLogin: X.authorLogin,
            authorName: X.authorName,
            avatarUrl: X.avatarUrl,
            createdAt: X.createdAt
          }), jEe(b1T, {
            authorLogin: X.authorLogin,
            authorName: X.authorName,
            body: X.body,
            bodyHtml: X.bodyHtml,
            bodyState: te,
            createdAt: X.createdAt,
            isOutdated: a.isOutdated,
            isResolved: a.isResolved,
            threadLine: a.line,
            threadPath: a.path,
            threadStartLine: a.startLine
          })]
        }, X.id);
      })
    }), s !== void 0 && jEe(WST, {
      onResolveStateChange: h,
      reviewThreadActions: s,
      suggestedReplyBody: o,
      thread: a
    })]
  }), e[33] = g, e[34] = n, e[35] = c, e[36] = r, e[37] = d, e[38] = s, e[39] = o, e[40] = a, e[41] = Y) : Y = e[41];
  let Q;
  return e[42] !== G || e[43] !== Y || e[44] !== T || e[45] !== I || e[46] !== A ? (Q = cin("div", {
    "data-collapsed": T,
    "data-outdated": I,
    "data-resolved": A,
    className: "glass-78zum5 glass-dt5ytf glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1pkpdue glass-14n70vg glass-b3r6kr glass-2450tk",
    children: [G, Y]
  }), e[42] = G, e[43] = Y, e[44] = T, e[45] = I, e[46] = A, e[47] = Q) : Q = e[47], Q;
}
function QST(t) {
  return !t;
}
var ZST = L({
  "pr-discussion-thread.react.js"() {
    "use strict";

    E(), Rt(), hHi(), VAc(), AUs(), $ST(), GST(), sRc();
  }
});
import { c as JST } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ofe, jsxs as OUs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ekT(t) {
  return t !== void 0 && t.length > 0 && t.every(e => e.isResolved || e.isOutdated);
}
function $Bn(t) {
  const e = JST(72),
    {
      actor: n,
      actorLogin: i,
      avatars: r,
      body: s,
      bodyHtml: o,
      commentMeta: a,
      createdAt: l,
      currentUserLoginSet: c,
      icon: u,
      inlineThreads: d,
      isFirst: h,
      isLast: p,
      lineActions: f,
      reviewThreadActions: g,
      tone: _,
      verb: b
    } = t,
    y = c ?? m4_,
    S = r[0],
    k = nkT,
    w = d !== void 0 && d.length > 0;
  let T, I;
  e[0] !== s || e[1] !== o ? (T = s?.trim(), I = oRc({
    rawBody: T,
    bodyHtml: o
  }), e[0] = s, e[1] = o, e[2] = T, e[3] = I) : (T = e[2], I = e[3]);
  const A = I,
    P = OAc();
  let M;
  e[4] !== i || e[5] !== P ? (M = FAc(i, P), e[4] = i, e[5] = P, e[6] = M) : M = e[6];
  const N = M;
  let O;
  e: {
    if (!N || !T) {
      O = void 0;
      break e;
    }
    let fe;
    if (e[7] !== T || e[8] !== A) {
      const be = pHi(T),
        ge = A && A !== T ? pHi(A) : void 0;
      fe = jF_(be, ge), e[7] = T, e[8] = A, e[9] = fe;
    } else fe = e[9];
    O = fe;
  }
  const U = O;
  let j;
  e[10] !== U || e[11] !== T || e[12] !== N ? (j = N && T && !U ? W5_(T) : void 0, e[10] = U, e[11] = T, e[12] = N, e[13] = j) : j = e[13];
  const $ = j,
    H = U?.body ?? $?.body ?? A;
  let W;
  e[14] !== H || e[15] !== a || e[16] !== T ? (W = a ? ofe(kyT, {
    commentBody: T ?? H ?? "",
    meta: a
  }) : void 0, e[14] = H, e[15] = a, e[16] = T, e[17] = W) : W = e[17];
  const z = W,
    K = h || void 0,
    G = p || void 0;
  let Y;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (Y = {
    0: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-4b2ntj"
    },
    4: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-1w5rjie"
    },
    2: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-1jh5svw"
    },
    6: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-1jh5svw"
    },
    1: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-169g1at"
    },
    5: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-169g1at"
    },
    3: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-169g1at"
    },
    7: {
      className: "glass-1ms6mhf glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-w4jnvo glass-1qx5ct2 glass-169g1at"
    }
  }, e[18] = Y) : Y = e[18];
  const Q = Y[(_ === "success") << 2 | (_ === "failure") << 1 | (_ === "merged") << 0];
  let X;
  e[19] !== u ? (X = u !== void 0 ? ofe($t, {
    name: u,
    size: 12
  }) : ofe("span", {
    className: "glass-nythym glass-1gc0yls glass-16rqkct glass-bhuhuz"
  }), e[19] = u, e[20] = X) : X = e[20];
  let ee;
  e[21] !== X || e[22] !== Q || e[23] !== _ ? (ee = ofe("span", {
    "data-tone": _,
    ...Q,
    children: X
  }), e[21] = X, e[22] = Q, e[23] = _, e[24] = ee) : ee = e[24];
  let te;
  e[25] !== p ? (te = !p && ofe("span", {
    className: "glass-1i1rx1s glass-1m4ooaa glass-7sv70a glass-kh2ocl glass-1f3prka"
  }), e[25] = p, e[26] = te) : te = e[26];
  let ie;
  e[27] !== ee || e[28] !== te ? (ie = OUs("span", {
    "aria-hidden": !0,
    className: "glass-rvj5dj glass-1gija5c glass-1o2pa38 glass-kh2ocl glass-isnujt glass-47corl",
    children: [ee, te]
  }), e[27] = ee, e[28] = te, e[29] = ie) : ie = e[29];
  let re;
  e[30] !== r || e[31] !== S?.avatarUrl || e[32] !== S?.name ? (re = ofe("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-1n2onr6 glass-1vjfegm",
    children: r.length > 1 ? ofe(oKr, {
      avatars: r.map(tkT)
    }) : ofe(rG, {
      alt: S?.name ?? "?",
      fallback: k(S?.name),
      src: S?.avatarUrl
    })
  }), e[30] = r, e[31] = S?.avatarUrl, e[32] = S?.name, e[33] = re) : re = e[33];
  let se;
  e[34] !== n ? (se = n ? ofe("span", {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-193iq5w glass-uxw1ft glass-19aaqeu",
    children: n
  }) : null, e[34] = n, e[35] = se) : se = e[35];
  let oe;
  e[36] !== b ? (oe = b ? ofe("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-euugli glass-b3r6kr glass-uxw1ft glass-4b2ntj",
    children: b
  }) : null, e[36] = b, e[37] = oe) : oe = e[37];
  let le;
  e[38] !== l ? (le = l && ofe(rRc, {
    className: "glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-1e4uaio glass-ss6m8b",
    iso: l
  }), e[38] = l, e[39] = le) : le = e[39];
  let ce;
  e[40] !== f || e[41] !== se || e[42] !== oe || e[43] !== le ? (ce = OUs("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-ozqiw3 glass-17wnvr4 glass-euugli glass-isnujt glass-b3r6kr glass-11wthnw glass-1ja60sm glass-4b2ntj",
    children: [se, oe, le, f]
  }), e[40] = f, e[41] = se, e[42] = oe, e[43] = le, e[44] = ce) : ce = e[44];
  let ae;
  e[45] !== H || e[46] !== a || e[47] !== U || e[48] !== $ || e[49] !== d ? (ae = ($ || U) && H && ofe(PF_, {
    bugbotComment: $,
    commentMeta: a,
    content: H,
    cursorAutomationComment: U,
    fixAllIsResolvedOrOutdated: ekT(d)
  }), e[45] = H, e[46] = a, e[47] = U, e[48] = $, e[49] = d, e[50] = ae) : ae = e[50];
  let de;
  e[51] !== z || e[52] !== H || e[53] !== U || e[54] !== $ ? (de = !$ && !U && H && ofe(EAc, {
    cleanOptions: EUs,
    confirmUntrustedLinkClicks: ain,
    content: H,
    footer: z,
    lessLabel: "Show less",
    markdownClassName: xUs,
    maxHeight: IUs,
    moreLabel: "Show more",
    remoteImageIsAllowed: ain,
    supportHtml: !0
  }), e[51] = z, e[52] = H, e[53] = U, e[54] = $, e[55] = de) : de = e[55];
  let ue;
  e[56] !== y || e[57] !== w || e[58] !== d || e[59] !== g ? (ue = w && ofe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-1om1abp",
    children: d.map(fe => ofe(XST, {
      currentUserLoginSet: y,
      reviewThreadActions: g,
      thread: fe
    }, fe.id))
  }), e[56] = y, e[57] = w, e[58] = d, e[59] = g, e[60] = ue) : ue = e[60];
  let pe;
  e[61] !== ce || e[62] !== ae || e[63] !== de || e[64] !== ue ? (pe = OUs("div", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [ce, ae, de, ue]
  }), e[61] = ce, e[62] = ae, e[63] = de, e[64] = ue, e[65] = pe) : pe = e[65];
  let me;
  return e[66] !== ie || e[67] !== re || e[68] !== pe || e[69] !== K || e[70] !== G ? (me = OUs("div", {
    "data-first": K,
    "data-last": G,
    className: "glass-rvj5dj glass-nzu2z3 glass-1cy8zhl glass-vptqrk glass-euugli",
    children: [ie, re, pe]
  }), e[66] = ie, e[67] = re, e[68] = pe, e[69] = K, e[70] = G, e[71] = me) : me = e[71], me;
}
function tkT(t) {
  const {
    name: e,
    avatarUrl: n
  } = t;
  return {
    alt: e,
    fallback: RAc(e),
    src: n
  };
}
function nkT(t) {
  return t?.trim() ? t.trim().slice(0, 1).toUpperCase() : "?";
}
var m4_,
  ikT = L({
    "pr-activity-row-chrome.react.js"() {
      "use strict";

      E(), Rt(), CXe(), hHi(), fUs(), VAc(), OF_(), AUs(), ZST(), sRc(), m4_ = new Set();
    }
  });
import { jsx as afe, Fragment as pRc, jsxs as x3e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rkT(t) {
  const e = t.label?.trim() ?? "";
  switch (t.eventType) {
    case "reviewed":
      {
        const n = e;
        return n === "approved" ? {
          icon: "check",
          tone: "success",
          verb: afe("span", {
            children: "approved these changes"
          })
        } : n === "changes_requested" ? {
          icon: "x",
          tone: "failure",
          verb: afe("span", {
            children: "requested changes"
          })
        } : n === "dismissed" ? {
          icon: "x",
          tone: "neutral",
          verb: afe("span", {
            children: "dismissed a review"
          })
        } : {
          icon: void 0,
          tone: "neutral",
          verb: afe("span", {
            children: "reviewed"
          })
        };
      }
    case "review_requested":
      return {
        icon: void 0,
        tone: "neutral",
        verb: x3e("span", {
          children: ["requested a review", e ? x3e(pRc, {
            children: [" from ", e]
          }) : null]
        })
      };
    case "review_request_removed":
      return {
        icon: "eye",
        tone: "neutral",
        verb: x3e("span", {
          children: ["removed a review request", e ? x3e(pRc, {
            children: [" from ", e]
          }) : null]
        })
      };
    case "labeled":
      return {
        icon: "tag",
        tone: "neutral",
        verb: x3e("span", {
          children: ["added the ", e ? afe("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-9odh3j glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-dj266r glass-10b3pm7 glass-at24cr glass-1hbx0hj glass-1i4c3av glass-i07v4r glass-19aaqeu glass-1wm8ruf glass-1yl5bsf glass-dod15v glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: e
          }) : "label", " ", "label"]
        })
      };
    case "unlabeled":
      return {
        icon: "tag",
        tone: "neutral",
        verb: x3e("span", {
          children: ["removed the", " ", e ? afe("span", {
            className: "glass-3nfvp2 glass-6s0dn4 glass-9odh3j glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-dj266r glass-10b3pm7 glass-at24cr glass-1hbx0hj glass-1i4c3av glass-i07v4r glass-19aaqeu glass-1wm8ruf glass-1yl5bsf glass-dod15v glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: e
          }) : "label", " label"]
        })
      };
    case "assigned":
      return {
        icon: "person-add",
        tone: "neutral",
        verb: x3e("span", {
          children: ["assigned ", e || "someone"]
        })
      };
    case "unassigned":
      return {
        icon: "person-add",
        tone: "neutral",
        verb: x3e("span", {
          children: ["unassigned ", e || "someone"]
        })
      };
    case "merged":
      return {
        icon: "git-merge",
        tone: "merged",
        verb: afe("span", {
          children: "merged this PR"
        })
      };
    case "opened":
      return {
        icon: void 0,
        tone: "neutral",
        verb: afe("span", {
          children: "opened this PR"
        })
      };
    case "closed":
      return {
        icon: "git-pull-request-closed",
        tone: "failure",
        verb: afe("span", {
          children: "closed this PR"
        })
      };
    case "reopened":
      return {
        icon: "check",
        tone: "success",
        verb: afe("span", {
          children: "reopened this PR"
        })
      };
    case "ready_for_review":
      return {
        icon: "eye",
        tone: "neutral",
        verb: afe("span", {
          children: "marked this ready for review"
        })
      };
    case "convert_to_draft":
      return {
        icon: "pencil-square",
        tone: "neutral",
        verb: afe("span", {
          children: "converted this to draft"
        })
      };
    case "renamed":
      return {
        icon: "pencil",
        tone: "neutral",
        verb: x3e("span", {
          className: "glass-1lliihq glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
          children: ["renamed this PR", e ? x3e(pRc, {
            children: [": ", e]
          }) : null]
        })
      };
    case "head_ref_force_pushed":
      return {
        icon: "git-push",
        tone: "neutral",
        verb: afe("span", {
          children: "force-pushed the branch"
        })
      };
    case "base_ref_changed":
      return {
        icon: "git-branch",
        tone: "neutral",
        verb: afe("span", {
          children: "changed the base branch"
        })
      };
    case "milestoned":
      return {
        icon: "pencil-square",
        tone: "neutral",
        verb: x3e("span", {
          children: ["added to milestone ", e || ""]
        })
      };
    case "demilestoned":
      return {
        icon: "pencil-square",
        tone: "neutral",
        verb: x3e("span", {
          children: ["removed from milestone ", e || ""]
        })
      };
    default:
      return {
        icon: "circle-dashed",
        tone: "neutral",
        verb: afe("span", {
          children: t.eventType.replace(/_/g, " ")
        })
      };
  }
}
var skT = L({
  "pr-review-event-rendering.react.js"() {
    "use strict";

    E();
  }
});
import { c as sDt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as cH, jsxs as HBn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function okT(t) {
  const e = sDt(31),
    {
      currentUserLoginSet: n,
      event: i,
      isFirst: r,
      isLast: s,
      reviewThreadActions: o
    } = t;
  switch (i.kind) {
    case "timeline":
      {
        let a;
        return e[0] !== n || e[1] !== i.event || e[2] !== i.reviewThreads || e[3] !== r || e[4] !== s || e[5] !== o ? (a = cH(lkT, {
          currentUserLoginSet: n,
          event: i.event,
          isFirst: r,
          isLast: s,
          reviewThreadActions: o,
          reviewThreads: i.reviewThreads
        }), e[0] = n, e[1] = i.event, e[2] = i.reviewThreads, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
      }
    case "openedPr":
      {
        let a;
        return e[7] !== i || e[8] !== r || e[9] !== s ? (a = cH(akT, {
          event: i,
          isFirst: r,
          isLast: s
        }), e[7] = i, e[8] = r, e[9] = s, e[10] = a) : a = e[10], a;
      }
    case "commit":
      {
        let a;
        return e[11] !== i.commit || e[12] !== r || e[13] !== s ? (a = cH(ckT, {
          commit: i.commit,
          isFirst: r,
          isLast: s
        }), e[11] = i.commit, e[12] = r, e[13] = s, e[14] = a) : a = e[14], a;
      }
    case "topLevel":
      {
        let a;
        return e[15] !== n || e[16] !== i.comment || e[17] !== r || e[18] !== s || e[19] !== o ? (a = cH(ukT, {
          comment: i.comment,
          currentUserLoginSet: n,
          isFirst: r,
          isLast: s,
          reviewThreadActions: o
        }), e[15] = n, e[16] = i.comment, e[17] = r, e[18] = s, e[19] = o, e[20] = a) : a = e[20], a;
      }
    case "groupedComments":
      {
        let a;
        return e[21] !== n || e[22] !== i.group || e[23] !== r || e[24] !== s || e[25] !== o ? (a = cH(dkT, {
          currentUserLoginSet: n,
          group: i.group,
          isFirst: r,
          isLast: s,
          reviewThreadActions: o
        }), e[21] = n, e[22] = i.group, e[23] = r, e[24] = s, e[25] = o, e[26] = a) : a = e[26], a;
      }
    case "reviewRequestGroup":
      {
        let a;
        return e[27] !== i.group || e[28] !== r || e[29] !== s ? (a = cH(hkT, {
          group: i.group,
          isFirst: r,
          isLast: s
        }), e[27] = i.group, e[28] = r, e[29] = s, e[30] = a) : a = e[30], a;
      }
    default:
      return i;
  }
}
function akT(t) {
  const e = sDt(14),
    {
      event: n,
      isFirst: i,
      isLast: r
    } = t;
  let s;
  e[0] !== n.actor.login || e[1] !== n.actor.name ? (s = j7e({
    login: n.actor.login,
    name: n.actor.name
  }), e[0] = n.actor.login, e[1] = n.actor.name, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== o || e[4] !== n.actor.avatarUrl ? (a = [{
    name: o,
    avatarUrl: n.actor.avatarUrl
  }], e[3] = o, e[4] = n.actor.avatarUrl, e[5] = a) : a = e[5];
  let l;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = cH("span", {
    children: "opened this PR"
  }), e[6] = l) : l = e[6];
  let c;
  return e[7] !== o || e[8] !== n.actor.login || e[9] !== n.createdAt || e[10] !== i || e[11] !== r || e[12] !== a ? (c = cH($Bn, {
    actor: o,
    actorLogin: n.actor.login,
    avatars: a,
    body: void 0,
    createdAt: n.createdAt,
    icon: void 0,
    isFirst: i,
    isLast: r,
    tone: "neutral",
    verb: l
  }), e[7] = o, e[8] = n.actor.login, e[9] = n.createdAt, e[10] = i, e[11] = r, e[12] = a, e[13] = c) : c = e[13], c;
}
function lkT(t) {
  const e = sDt(30),
    {
      currentUserLoginSet: n,
      event: i,
      isFirst: r,
      isLast: s,
      reviewThreadActions: o,
      reviewThreads: a
    } = t;
  let l;
  e[0] !== i ? (l = rkT(i), e[0] = i, e[1] = l) : l = e[1];
  const {
    icon: c,
    tone: u,
    verb: d
  } = l;
  let h;
  e[2] !== i.actor ? (h = i.actor ? j7e({
    login: i.actor.login,
    name: i.actor.name
  }) : "", e[2] = i.actor, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] !== i.actor?.avatarUrl ? (f = i.actor?.avatarUrl?.trim() || void 0, e[4] = i.actor?.avatarUrl, e[5] = f) : f = e[5];
  const g = f;
  let _;
  if (e[6] !== i.body) {
    const P = i.body?.trim();
    _ = P && cHi(P).trim() ? P : void 0, e[6] = i.body, e[7] = _;
  } else _ = e[7];
  const b = _,
    y = a !== void 0 && a.length > 0,
    S = i.actor?.login,
    k = p || "Reviewer";
  let w;
  e[8] !== g || e[9] !== k ? (w = [{
    name: k,
    avatarUrl: g
  }], e[8] = g, e[9] = k, e[10] = w) : w = e[10];
  let T;
  e[11] !== b || e[12] !== i.actor || e[13] !== i.createdAt ? (T = b && i.actor ? {
    authorLogin: i.actor.login,
    authorName: i.actor.name ?? void 0,
    createdAt: i.createdAt,
    kind: "review-summary"
  } : void 0, e[11] = b, e[12] = i.actor, e[13] = i.createdAt, e[14] = T) : T = e[14];
  const I = y ? a : void 0;
  let A;
  return e[15] !== p || e[16] !== b || e[17] !== n || e[18] !== i.createdAt || e[19] !== c || e[20] !== r || e[21] !== s || e[22] !== o || e[23] !== S || e[24] !== w || e[25] !== T || e[26] !== I || e[27] !== u || e[28] !== d ? (A = cH($Bn, {
    actor: p,
    actorLogin: S,
    avatars: w,
    body: b,
    commentMeta: T,
    createdAt: i.createdAt,
    icon: c,
    inlineThreads: I,
    isFirst: r,
    isLast: s,
    currentUserLoginSet: n,
    reviewThreadActions: o,
    tone: u,
    verb: d
  }), e[15] = p, e[16] = b, e[17] = n, e[18] = i.createdAt, e[19] = c, e[20] = r, e[21] = s, e[22] = o, e[23] = S, e[24] = w, e[25] = T, e[26] = I, e[27] = u, e[28] = d, e[29] = A) : A = e[29], A;
}
function ckT(t) {
  const e = sDt(15),
    {
      commit: n,
      isFirst: i,
      isLast: r
    } = t;
  let s, o;
  if (e[0] !== n) {
    const f = IAc(n);
    s = AAc(E5_(f) ?? (n.author?.name || n.author?.email || n.committer?.name || n.committer?.email || "Unknown")) || "Unknown", o = f.length > 0 ? f.map((g, _) => ({
      name: g.name ?? g.email ?? "Author",
      avatarUrl: g.avatarUrl ?? (_ === 0 ? n.author?.avatarUrl : void 0)
    })) : [{
      name: s,
      avatarUrl: n.author?.avatarUrl ?? n.committer?.avatarUrl
    }], e[0] = n, e[1] = s, e[2] = o;
  } else s = e[1], o = e[2];
  const a = o;
  let l;
  if (e[3] !== n.message) {
    const [f] = n.message.split(/\r?\n/);
    l = f?.trim(), e[3] = n.message, e[4] = l;
  } else l = e[4];
  const u = l || "(no commit message)";
  let d;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = cH("span", {
    children: "committed"
  }), e[5] = d) : d = e[5];
  let h;
  e[6] !== u ? (h = HBn("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-euugli glass-b3r6kr",
    children: [d, cH("span", {
      title: u,
      className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu",
      children: u
    })]
  }), e[6] = u, e[7] = h) : h = e[7];
  let p;
  return e[8] !== s || e[9] !== a || e[10] !== n.committedDate || e[11] !== i || e[12] !== r || e[13] !== h ? (p = cH($Bn, {
    actor: s,
    avatars: a,
    body: void 0,
    createdAt: n.committedDate,
    icon: "git-commit-horizontal",
    isFirst: i,
    isLast: r,
    tone: "neutral",
    verb: h
  }), e[8] = s, e[9] = a, e[10] = n.committedDate, e[11] = i, e[12] = r, e[13] = h, e[14] = p) : p = e[14], p;
}