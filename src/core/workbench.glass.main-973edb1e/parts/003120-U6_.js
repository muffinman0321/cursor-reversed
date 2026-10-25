function U6_(t) {
  const e = pbT(29),
    {
      expanded: n,
      onToggle: i,
      label: r,
      count: s,
      trailing: o,
      sticky: a,
      keylineInset: l,
      stickyHairline: c,
      divider: u,
      "aria-label": d
    } = t,
    h = a === void 0 ? !1 : a,
    p = l === void 0 ? !1 : l,
    f = u === void 0 ? !1 : u;
  let g;
  e[0] !== i ? (g = $ => {
    $.target === $.currentTarget && ($.key === "Enter" || $.key === " ") && ($.preventDefault(), i());
  }, e[0] = i, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] !== i ? (b = $ => {
    const H = $.target;
    $.currentTarget.querySelector("[data-collapsible-section-trailing]")?.contains(H) || i();
  }, e[2] = i, e[3] = b) : b = e[3];
  const y = b,
    S = h || void 0;
  let k;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    0: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx"
    },
    8: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2"
    },
    4: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-c5sizd"
    },
    12: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-c5sizd"
    },
    2: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d"
    },
    10: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d"
    },
    6: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-c5sizd glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d"
    },
    14: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-c5sizd glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d"
    },
    1: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    9: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    5: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-c5sizd glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    13: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-c5sizd glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    3: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    11: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1o7kk3e glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    7: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-h9taan glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-c5sizd glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d glass-so031l glass-1q0q8m5 glass-17fyfba"
    },
    15: {
      className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-1qughib glass-1dbef6d glass-1leqhh2 glass-uve7l6 glass-1jkygx glass-1rgtt3y glass-1ypdohk glass-87ps6o glass-4xl6zf glass-9v5kkp glass-1725o6r glass-y9f4xx glass-7wzq59 glass-13vifvy glass-1vjfegm glass-1ys0zz1 glass-vdofb2 glass-c5sizd glass-1s928wv glass-1j6awrg glass-17cx49 glass-nbfe2x glass-1te75w5 glass-cock1l glass-2q1x1w glass-dpb96d glass-so031l glass-1q0q8m5 glass-17fyfba"
    }
  }, e[4] = k) : k = e[4];
  const w = k[!!h << 3 | !!p << 2 | (c === !0) << 1 | !!f << 0];
  let T;
  e[5] !== r ? (T = aHi("span", {
    className: "glass-1n2onr6 glass-1pdr0v7 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-4b2ntj glass-2lah0s",
    children: r
  }), e[5] = r, e[6] = T) : T = e[6];
  let I;
  e[7] !== s ? (I = aHi("span", {
    className: "glass-1n2onr6 glass-1pdr0v7 glass-11wthnw glass-1ja60sm glass-vu1jfw glass-ss6m8b glass-1e4uaio glass-2lah0s",
    children: s
  }), e[7] = s, e[8] = I) : I = e[8];
  let A;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    0: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-1lbmi28 glass-g01cxk glass-nfsytq glass-sa2yod glass-jj5aeq glass-11xpdln glass-7pq1vu glass-6ekqhr"
    },
    1: {
      className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4 glass-1lbmi28 glass-g01cxk glass-nfsytq glass-sa2yod glass-jj5aeq glass-11xpdln glass-7pq1vu glass-6ekqhr glass-9tu13d"
    }
  }, e[9] = A) : A = e[9];
  const P = A[!n << 0];
  let M;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (M = aHi($t, {
    name: "chevron-down",
    size: "sm"
  }), e[10] = M) : M = e[10];
  let N;
  e[11] !== n || e[12] !== P ? (N = aHi("span", {
    "aria-hidden": !0,
    "data-expanded": n,
    ...P,
    children: M
  }), e[11] = n, e[12] = P, e[13] = N) : N = e[13];
  let O;
  e[14] !== I || e[15] !== N || e[16] !== T ? (O = B6_("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9",
    children: [T, I, N]
  }), e[14] = I, e[15] = N, e[16] = T, e[17] = O) : O = e[17];
  let U;
  e[18] !== o ? (U = o ? aHi("div", {
    "data-collapsible-section-trailing": !0,
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-2lah0s",
    children: o
  }) : null, e[18] = o, e[19] = U) : U = e[19];
  let j;
  return e[20] !== d || e[21] !== n || e[22] !== y || e[23] !== _ || e[24] !== O || e[25] !== U || e[26] !== S || e[27] !== w ? (j = B6_("div", {
    "aria-expanded": n,
    "aria-label": d,
    "data-component": "collapsible-section-header",
    "data-collapsible-section-header": !0,
    "data-sticky": S,
    role: "button",
    tabIndex: 0,
    onClick: y,
    onKeyDown: _,
    ...w,
    children: [O, U]
  }), e[20] = d, e[21] = n, e[22] = y, e[23] = _, e[24] = O, e[25] = U, e[26] = S, e[27] = w, e[28] = j) : j = e[28], j;
}
var j6_ = L({
  "collapsible-section-header.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as mbT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $6_() {
  const t = mbT(4),
    e = jh(oa),
    n = jh(Jp),
    i = jh($1);
  let r;
  return t[0] !== e || t[1] !== i || t[2] !== n ? (r = s => MAv({
    agentRepositoryService: e,
    glassActiveAgentService: n,
    cloudEnvironmentTemplateService: i
  }, {
    href: s
  }), t[0] = e, t[1] = i, t[2] = n, t[3] = r) : r = t[3], r;
}
var H6_ = L({
    "use-glass-pull-request-href-intercept.react.js"() {
      "use strict";

      E(), xS(), ul(), gv(), xtc(), Yn();
    }
  }),
  vAc,
  W6_ = L({
    "remoteImageService.js"() {
      "use strict";

      E(), kt(), vAc = Qn("remoteImageService");
    }
  });
function lUs(t, e, n) {
  n === null ? t.removeAttribute(e) : t.setAttribute(e, n);
}
function G6_(t, e) {
  if (!pnn(e, t.ownerDocument)) return;
  const n = e.closest("img"),
    i = t.ownerDocument.defaultView?.HTMLImageElement;
  if (!(!n || !i || !(n instanceof i) || !t.contains(n))) return n;
}
function q6_(t) {
  const e = t.currentSrc || t.src || t.getAttribute("src");
  if (e) return {
    alt: t.getAttribute("alt") ?? "",
    src: e
  };
}
function fbT(t) {
  return t.closest('a, button, summary, [role="button"], [role="link"], [data-no-image-expand]') === null;
}
function gbT({
  expandableImageClassNames: t,
  onContextMenu: e,
  onOpen: n,
  root: i
}) {
  const r = i.querySelectorAll("img");
  if (r.length === 0) return () => {};
  const s = new Map();
  for (const u of r) fbT(u) && (s.set(u, {
    ariaHasPopup: u.getAttribute("aria-haspopup"),
    ariaLabel: u.getAttribute("aria-label"),
    role: u.getAttribute("role"),
    tabIndex: u.getAttribute("tabindex")
  }), u.classList.add(...t), u.setAttribute("aria-haspopup", "dialog"), u.setAttribute("aria-label", u.alt ? `Open image preview: ${u.alt}` : "Open image preview"), u.setAttribute("role", "button"), u.tabIndex = 0);
  const o = u => {
      const d = G6_(i, u.target);
      if (!d || !s.has(d)) return;
      const h = q6_(d);
      h && (u.preventDefault(), u.stopImmediatePropagation(), n(h, d));
    },
    a = u => {
      u.button === 0 && o(u);
    },
    l = u => {
      (u.key === "Enter" || u.key === " ") && o(u);
    },
    c = u => {
      const d = G6_(i, u.target);
      if (!d) return;
      const h = q6_(d);
      if (!h) return;
      u.preventDefault(), u.stopImmediatePropagation();
      const p = u.clientX === 0 && u.clientY === 0;
      let f;
      if (p) {
        const g = d.getBoundingClientRect();
        f = {
          x: g.left + g.width / 2,
          y: g.top + g.height / 2
        };
      } else f = {
        x: u.clientX,
        y: u.clientY
      };
      e(h, f);
    };
  return i.addEventListener("click", a, !0), i.addEventListener("contextmenu", c, !0), i.addEventListener("keydown", l, !0), () => {
    i.removeEventListener("click", a, !0), i.removeEventListener("contextmenu", c, !0), i.removeEventListener("keydown", l, !0);
    for (const [u, d] of s) u.classList.remove(...t), lUs(u, "aria-haspopup", d.ariaHasPopup), lUs(u, "aria-label", d.ariaLabel), lUs(u, "role", d.role), lUs(u, "tabindex", d.tabIndex);
  };
}
var vbT = L({
  "glass-markdown-image-interactions.js"() {
    "use strict";

    E(), V9s();
  }
});
import { c as z6_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _bT, useRef as bbT, useState as ybT } from "./react-runtime/react/esm-index-production.js";
import { jsx as eDt, Fragment as SbT, jsxs as V6_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kbT(t) {
  const e = z6_(4),
    {
      openFromElementRef: n
    } = t,
    {
      openFromElement: i
    } = Mrt();
  let r, s;
  return e[0] !== i || e[1] !== n ? (r = () => (n.current = i, () => {
    n.current === i && (n.current = null);
  }), s = [i, n], e[0] = i, e[1] = n, e[2] = r, e[3] = s) : (r = e[2], s = e[3]), _bT(r, s), null;
}
function wbT() {
  const t = z6_(56),
    e = Qe(Sb),
    n = Qe(S7),
    i = Qe(a_),
    r = jh(vAc),
    s = Qe(el),
    o = Qe(Vu),
    [a, l] = ybT(cUs),
    c = bbT(null);
  let u;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (u = (G, Y) => {
    const Q = c.current;
    Q && (l({
      image: G,
      kind: "lightbox"
    }), Q(Y));
  }, t[0] = u) : u = t[0];
  const d = u;
  let h;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (h = (G, Y) => {
    l({
      image: G,
      kind: "contextMenu",
      point: Y,
      returnTo: "closed"
    });
  }, t[1] = h) : h = t[1];
  const p = h;
  let f;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (f = G => gbT({
    expandableImageClassNames: K6_,
    onContextMenu: p,
    onOpen: d,
    root: G
  }), t[2] = f) : f = t[2];
  const g = f,
    _ = a.kind === "closed" ? void 0 : a.image,
    b = a.kind === "lightbox" || a.kind === "contextMenu" && a.returnTo === "lightbox",
    y = a.kind === "contextMenu" ? a.point : null;
  let S, k, w, T, I, A, P, M, N, O, U, j, $;
  if (t[3] !== _ || t[4] !== e || t[5] !== n || t[6] !== i || t[7] !== b || t[8] !== y || t[9] !== s || t[10] !== r || t[11] !== o) {
    const G = _ ? PQt({
      services: {
        clipboardService: e,
        fileDialogService: n,
        fileService: i,
        notificationService: s,
        remoteImageReader: r,
        storageService: o
      },
      source: _
    }) : [];
    let Y;
    t[25] === Symbol.for("react.memo_cache_sentinel") ? (Y = se => {
      se || l(cUs);
    }, t[25] = Y) : Y = t[25];
    const Q = Y;
    let X;
    t[26] !== _ ? (X = se => {
      _ && (se.preventDefault(), se.stopPropagation(), l({
        image: _,
        kind: "contextMenu",
        point: {
          x: se.clientX,
          y: se.clientY
        },
        returnTo: "lightbox"
      }));
    }, t[26] = _, t[27] = X) : X = t[27];
    const ee = X;
    let te;
    t[28] === Symbol.for("react.memo_cache_sentinel") ? (te = se => {
      se || l(TbT);
    }, t[28] = te) : te = t[28];
    const ie = te;
    A = g, w = yM.Root, U = "smooth", j = Q, $ = b, t[29] === Symbol.for("react.memo_cache_sentinel") ? (T = eDt(kbT, {
      openFromElementRef: c
    }), t[29] = T) : T = t[29];
    let re;
    t[30] !== _ || t[31] !== ee || t[32] !== b ? (re = b && _ ? V6_(SbT, {
      children: [eDt(yM.Backdrop, {}), eDt(yM.Popup, {
        "aria-label": _.alt || "Image preview",
        closeOnBackdropClick: !0,
        fullscreenMaxWidth: null,
        children: eDt("img", {
          className: "glass-1lliihq glass-14atkfc glass-t7dq6l glass-193iq5w glass-mz0i5r glass-19kjcj4 glass-87ps6o",
          alt: _.alt,
          onContextMenu: ee,
          src: _.src
        })
      })]
    }) : null, t[30] = _, t[31] = ee, t[32] = b, t[33] = re) : re = t[33], t[34] !== re ? (I = eDt(yM.Portal, {
      children: re
    }), t[34] = re, t[35] = I) : I = t[35], k = vl, N = ie, O = y, S = vl.Content, P = "Image actions", M = G.map(CbT), t[3] = _, t[4] = e, t[5] = n, t[6] = i, t[7] = b, t[8] = y, t[9] = s, t[10] = r, t[11] = o, t[12] = S, t[13] = k, t[14] = w, t[15] = T, t[16] = I, t[17] = A, t[18] = P, t[19] = M, t[20] = N, t[21] = O, t[22] = U, t[23] = j, t[24] = $;
  } else S = t[12], k = t[13], w = t[14], T = t[15], I = t[16], A = t[17], P = t[18], M = t[19], N = t[20], O = t[21], U = t[22], j = t[23], $ = t[24];
  let H;
  t[36] !== S || t[37] !== P || t[38] !== M ? (H = eDt(S, {
    "aria-label": P,
    children: M
  }), t[36] = S, t[37] = P, t[38] = M, t[39] = H) : H = t[39];
  let W;
  t[40] !== k || t[41] !== H || t[42] !== N || t[43] !== O ? (W = eDt(k, {
    onOpenChange: N,
    open: O,
    children: H
  }), t[40] = k, t[41] = H, t[42] = N, t[43] = O, t[44] = W) : W = t[44];
  let z;
  t[45] !== w || t[46] !== T || t[47] !== I || t[48] !== W || t[49] !== U || t[50] !== j || t[51] !== $ ? (z = V6_(w, {
    motion: U,
    onOpenChange: j,
    open: $,
    children: [T, I, W]
  }), t[45] = w, t[46] = T, t[47] = I, t[48] = W, t[49] = U, t[50] = j, t[51] = $, t[52] = z) : z = t[52];
  let K;
  return t[53] !== A || t[54] !== z ? (K = {
    attachInteractions: A,
    imageViewer: z
  }, t[53] = A, t[54] = z, t[55] = K) : K = t[55], K;
}
function CbT(t) {
  return eDt(vl.Item, {
    onSelect: () => {
      t.run();
    },
    children: t.label
  }, t.id);
}
function TbT(t) {
  return t.kind !== "contextMenu" ? t : t.returnTo === "lightbox" ? {
    image: t.image,
    kind: "lightbox"
  } : cUs;
}
var K6_,
  cUs,
  EbT = L({
    "glass-markdown-image-viewer.react.js"() {
      "use strict";

      E(), EL(), Rt(), Wct(), W6_(), Yn(), S1(), vv(), xc(), fu(), vbT(), K6_ = "glass-1e1y6u3 glass-1huxd7x glass-1uczgqu glass-eys5cy glass-19h8765 glass-aatb59 glass-1k57tk5 glass-4xl6zf"?.split(/\s+/).filter(Boolean) ?? [], cUs = {
        kind: "closed"
      };
    }
  });
function IbT(t) {
  if (!(t.length === 0 || t.length % 2 !== 0)) try {
    const e = new Uint8Array(t.length / 2);
    for (let n = 0; n < t.length; n += 2) {
      const i = Number.parseInt(t.slice(n, n + 2), 16);
      if (Number.isNaN(i)) return;
      e[n / 2] = i;
    }
    return new TextDecoder().decode(e);
  } catch {
    return;
  }
}
function xbT(t) {
  if (t.authority.toLowerCase() !== "camo.githubusercontent.com") return !1;
  const e = t.path.split("/").filter(Boolean).at(-1);
  if (!e) return !1;
  const n = IbT(e);
  if (!n) return !1;
  try {
    return st.parse(n).path.toLowerCase().endsWith(".svg");
  } catch {
    return /\.svg(?:$|[?#])/i.test(n);
  }
}
function AbT(t) {
  try {
    const e = st.parse(t);
    return e.path.toLowerCase().endsWith(".svg") || xbT(e);
  } catch {
    return /\.svg(?:$|[?#])/i.test(t);
  }
}
async function RbT(t, e) {
  const n = t.headers.get("content-length");
  if (n !== null && Number.parseInt(n, 10) > uUs) return;
  const i = t.body?.getReader();
  if (!i) {
    const o = await t.text();
    return o.length <= uUs ? o : void 0;
  }
  const r = [];
  let s = 0;
  for (; !e.aborted;) {
    const {
      done: o,
      value: a
    } = await i.read();
    if (o) {
      const l = new Uint8Array(s);
      let c = 0;
      for (const u of r) l.set(u, c), c += u.byteLength;
      return new TextDecoder().decode(l);
    }
    if (a) {
      if (s += a.byteLength, s > uUs) {
        await i.cancel();
        return;
      }
      r.push(a);
    }
  }
  await i.cancel();
}
function PbT(t, e) {
  for (OBn.set(t, e); OBn.size > Y6_;) {
    const n = OBn.keys().next().value;
    if (n === void 0) return;
    OBn.delete(n);
  }
}
function MbT(t) {
  if (!(typeof document > "u" || typeof ioe.sanitize != "function")) return ioe.sanitize(t, {
    USE_PROFILES: {
      svg: !0,
      svgFilters: !0
    },
    FORBID_TAGS: ["script", "foreignObject", "image", "feImage", "use", "style"],
    FORBID_ATTR: ["href", "xlink:href", "src"]
  });
}
function DbT(t) {
  const e = MbT(t)?.trim();
  if (e) return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
}
async function NbT(t, e, n) {
  const i = t.getAttribute("src");
  if (!i || i.startsWith("data:") || i.startsWith("blob:") || !AbT(i)) return;
  let r;
  try {
    r = st.parse(i);
  } catch {
    return;
  }
  if (!e(r)) return;
  const s = OBn.get(i);
  if (s) {
    t.setAttribute("src", s);
    return;
  }
  const o = await fetch(i, {
    credentials: "omit",
    signal: n
  });
  if (!o.ok) return;
  const a = await RbT(o, n);
  if (n.aborted || !a) return;
  const l = DbT(a);
  l && (PbT(i, l), t.setAttribute("src", l));
}
async function LbT(t, e, n) {
  const i = Array.from(t.querySelectorAll("img")).filter(r => r instanceof HTMLImageElement);
  await Promise.all(i.map(r => NbT(r, e, n).catch(() => {})));
}
var OBn,
  uUs,
  Y6_,
  ObT = L({
    "glass-markdown-remote-svg.js"() {
      "use strict";

      E(), Iyt(), Sn(), OBn = new Map(), uUs = 256 * 1024, Y6_ = 100;
    }
  });
import { c as FbT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as BbT } from "./react-runtime/react/esm-index-production.js";
function UbT(t) {
  const e = FbT(5),
    {
      cleanContent: n,
      collapseStyle: i,
      maxCollapsedLines: r,
      maxHeight: s,
      onReset: o
    } = t;
  let a;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s ? (a = {
    cleanContent: n,
    collapseStyle: i,
    maxCollapsedLines: r,
    maxHeight: s
  }, e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = a) : a = e[4];
  const [l, c] = BbT(a);
  (l.cleanContent !== n || l.collapseStyle !== i || l.maxCollapsedLines !== r || l.maxHeight !== s) && (c({
    cleanContent: n,
    collapseStyle: i,
    maxCollapsedLines: r,
    maxHeight: s
  }), o());
}
var jbT = L({
  "use-reset-glass-markdown-collapse-state.react.js"() {
    "use strict";

    E();
  }
});
import { c as $bT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as dUs, useEffect as X6_, useLayoutEffect as Q6_, useMemo as HbT, useRef as lHi, useState as _Ac } from "./react-runtime/react/esm-index-production.js";
import { jsx as tDt, Fragment as bAc, jsxs as FBn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hUs(...t) {
  return t.filter(Boolean).join(" ");
}
function sin(t, e, ...n) {
  t.className = hUs(...n, e.className), e.style && Object.assign(t.style, e.style);
}
function cHi(t) {
  const e = t.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
  let n,
    i = !1;
  return e.split(`
`).map(r => {
    if (!i) {
      const a = r.match(/^\s*(`{3,}|~{3,})/);
      if (a) {
        const l = a[1],
          c = l[0];
        return n?.marker === c && l.length >= n.length ? n = void 0 : n || (n = {
          marker: c,
          length: l.length
        }), r;
      }
    }
    if (n) return r;
    let s = r,
      o = "";
    for (; s.length > 0;) {
      if (i) {
        const l = s.match(/-->|--&gt;/i);
        if (!l || l.index === void 0) return o;
        s = s.slice(l.index + l[0].length), i = !1;
        continue;
      }
      const a = s.match(/<!--|&lt;!--/i);
      if (!a || a.index === void 0) return o + s;
      o += s.slice(0, a.index), s = s.slice(a.index + a[0].length), i = !0;
    }
    return o;
  }).join(`
`);
}
function WbT(t) {
  const e = t.split(`
`),
    n = [];
  let i;
  const r = a => /^\s*$/.test(a),
    s = a => /^\s*(?:>\s*)*-{3,}\s*$/.test(a);
  let o = 0;
  for (; o < e.length;) {
    const a = e[o],
      l = a.match(/^\s*(`{3,}|~{3,})/);
    if (l) {
      const c = l[1],
        u = c[0];
      i?.marker === u && c.length >= i.length ? i = void 0 : i || (i = {
        marker: u,
        length: c.length
      }), n.push(a), o++;
      continue;
    }
    if (i) {
      n.push(a), o++;
      continue;
    }
    if (s(a)) {
      let c = o + 1;
      for (; c < e.length;) {
        const u = e[c];
        if (/^\s*(`{3,}|~{3,})/.test(u) || !s(u) && !r(u)) break;
        c++;
      }
      n.push("---"), o = c;
      continue;
    }
    n.push(a), o++;
  }
  return n.join(`
`);
}
function GbT(t) {
  const e = t.split(`
`),
    n = [];
  let i;
  const r = s => /^\s*(?:>\s*)*-{3,}\s*$/.test(s);
  for (const s of e) {
    const o = s.match(/^\s*(`{3,}|~{3,})/);
    if (o) {
      const a = o[1],
        l = a[0];
      i?.marker === l && a.length >= i.length ? i = void 0 : i || (i = {
        marker: l,
        length: a.length
      }), n.push(s);
      continue;
    }
    if (i) {
      n.push(s);
      continue;
    }
    r(s) || n.push(s);
  }
  return n.join(`
`);
}
function Z6_(t, e = {}) {
  if (!t) return t;
  const {
    collapseDividers: n = !0,
    removeDividers: i = !1,
    normalizeCursorSummary: r = !0,
    removeCursorAnchors: s = !0,
    stripHtmlComments: o = !1
  } = e;
  let a = t.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
  return s && (a = a.replace(/(&nbsp;|\s)*<a[^>]*cursor\.com[^>]*>[\s\S]*?<\/a>(&nbsp;|\s)*/gi, "")), r && (a = Hkv(a)), o && (a = cHi(a)), i ? a = GbT(a) : n && (a = WbT(a)), a.trim();
}
function qbT(t) {
  const e = $bT(26),
    {
      bodyVariant: n,
      className: i,
      content: r,
      ellipsisTruncated: s,
      isTrusted: o,
      lineBreaks: a,
      onRenderComplete: l,
      remoteImageIsAllowed: c,
      confirmUntrustedLinkClicks: u,
      interceptLinkOpen: d,
      supportHtml: h
    } = t,
    p = Qe(_n),
    f = Qe(xYe),
    g = Qe(eb),
    _ = $6_(),
    {
      attachInteractions: b,
      imageViewer: y
    } = wbT(),
    S = lHi(null),
    k = lHi(null);
  let w, T;
  e[0] !== b || e[1] !== u || e[2] !== r || e[3] !== f || e[4] !== p || e[5] !== d || e[6] !== _ || e[7] !== o || e[8] !== a || e[9] !== l || e[10] !== g || e[11] !== c || e[12] !== h ? (w = () => {
    const N = S.current;
    if (!N) return;
    k.current?.dispose(), k.current = null, N.replaceChildren();
    const O = p.createInstance(FY, {}),
      U = "glass-14l7nz5 glass-zboxd6",
      j = "glass-1e66mq1 glass-1vnbkiq",
      $ = O.render({
        value: r,
        supportThemeIcons: !0,
        supportHtml: h,
        isTrusted: o
      }, {
        remoteImageIsAllowed: c,
        generatedElementClassName: G => hUs(G.localName === "h3" ? j : void 0, G.parentElement?.localName === "details" && G.localName !== "summary" ? U : void 0)
      }, {
        breaks: a
      });
    c && VbT($.element, c);
    const H = zbT($.element, l),
      W = b($.element);
    k.current = $, N.appendChild($.element);
    const z = u ? KbT($.element, u, {
        dialogService: f,
        interceptsPullRequestHref: _,
        openerService: g
      }, d) : void 0,
      K = new AbortController();
    return l(), c && LbT($.element, c, K.signal).then(() => {
      K.signal.aborted || l();
    }), () => {
      K.abort(), H(), W(), z?.(), k.current === $ && (k.current = null), $.dispose();
    };
  }, T = [r, o, a, l, b, c, u, d, h, f, _, g, p], e[0] = b, e[1] = u, e[2] = r, e[3] = f, e[4] = p, e[5] = d, e[6] = _, e[7] = o, e[8] = a, e[9] = l, e[10] = g, e[11] = c, e[12] = h, e[13] = w, e[14] = T) : (w = e[13], T = e[14]), Q6_(w, T);
  let I, A;
  if (e[15] !== n || e[16] !== i || e[17] !== s) {
    const N = {
      0: {
        className: "glass-1wm8ruf glass-frs9s4"
      },
      4: {
        className: "glass-1wm8ruf glass-frs9s4 glass-h8yej3 glass-1mzt3pk"
      },
      2: {
        className: "glass-1wm8ruf glass-frs9s4 glass-104kibb glass-1b10lbh glass-1ua5tub glass-ur6p83 glass-xvd2gr glass-1btys1c glass-b3r6kr glass-1nusjwr glass-lefkgb glass-13faqbe glass-euugli"
      },
      6: {
        className: "glass-1wm8ruf glass-frs9s4 glass-h8yej3 glass-1mzt3pk glass-104kibb glass-1b10lbh glass-1ua5tub glass-ur6p83 glass-xvd2gr glass-1btys1c glass-b3r6kr glass-1nusjwr glass-lefkgb glass-13faqbe glass-euugli"
      },
      1: {
        className: "glass-1wm8ruf glass-frs9s4 glass-1iyjqo2 glass-s83m0k glass-dl72j9"
      },
      5: {
        className: "glass-1wm8ruf glass-frs9s4 glass-h8yej3 glass-1mzt3pk glass-1iyjqo2 glass-s83m0k glass-dl72j9"
      },
      3: {
        className: "glass-1wm8ruf glass-frs9s4 glass-104kibb glass-1b10lbh glass-1ua5tub glass-ur6p83 glass-xvd2gr glass-1btys1c glass-b3r6kr glass-1nusjwr glass-lefkgb glass-13faqbe glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9"
      },
      7: {
        className: "glass-1wm8ruf glass-frs9s4 glass-h8yej3 glass-1mzt3pk glass-104kibb glass-1b10lbh glass-1ua5tub glass-ur6p83 glass-xvd2gr glass-1btys1c glass-b3r6kr glass-1nusjwr glass-lefkgb glass-13faqbe glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9"
      }
    }[(n === "block") << 2 | !!s << 1 | !!s << 0];
    I = N, A = hUs("glass-markdown-description__markdown", N.className, i), e[15] = n, e[16] = i, e[17] = s, e[18] = I, e[19] = A;
  } else I = e[18], A = e[19];
  let P;
  e[20] !== I || e[21] !== A ? (P = tDt("div", {
    ...I,
    className: A,
    "data-component": "glass-markdown-description-markdown",
    ref: S
  }), e[20] = I, e[21] = A, e[22] = P) : P = e[22];
  let M;
  return e[23] !== y || e[24] !== P ? (M = FBn(bAc, {
    children: [P, y]
  }), e[23] = y, e[24] = P, e[25] = M) : M = e[25], M;
}
function zbT(t, e) {
  const n = [],
    i = new Pt(),
    r = Array.from(t.querySelectorAll("details")),
    s = new Set(r.filter(o => o.parentElement?.localName === "details"));
  for (const o of r) {
    const a = o.ownerDocument,
      l = Array.from(o.children).find(S => S.tagName.toLowerCase() === "summary"),
      c = o.hasAttribute("open"),
      u = a.createElement("div");
    sin(u, {
      0: {
        className: "glass-1e66mq1 glass-1yf7rl7 glass-1vnbkiq glass-j3b58b"
      },
      1: {
        className: "glass-1yf7rl7 glass-j3b58b glass-14l7nz5 glass-zboxd6"
      }
    }[!!s.has(o) << 0], "glass-markdown-description__details"), u.dataset.component = "glass-markdown-details", u.dataset.open = c ? "true" : "false", u.dataset.expandable = "true";
    const d = a.createElement("div");
    d.dataset.component = "glass-markdown-details-trigger", d.role = "button", d.tabIndex = 0, d.setAttribute("aria-expanded", c ? "true" : "false");
    const h = a.createElement("i");
    h.dataset.iconName = "chevron-right", h.style.setProperty("--cursor-icon-content", `"${ane("chevron-right")}"`), h.style.setProperty("--icon-size", "10px"), h.setAttribute("aria-hidden", "true");
    const p = S => {
      sin(d, {
        0: {
          className: "glass-78zum5 glass-1cy8zhl glass-11twubx glass-h8yej3 glass-f6zju3 glass-1xpa7k glass-cnij5n glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-jbqb8w glass-1heor9g glass-7gh5u8 glass-vvdyaj glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1xh6y1q glass-15bjb6t glass-1yl5bsf glass-dpxx8g glass-1ypdohk glass-87ps6o glass-1k57tk5 glass-1t137rt glass-1gnnqk1 glass-x8c0en glass--default-marker"
        },
        1: {
          className: "glass-78zum5 glass-1cy8zhl glass-11twubx glass-h8yej3 glass-f6zju3 glass-1xpa7k glass-cnij5n glass-1uhho1l glass-972fbf glass-gfja2r glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1pjslub glass-jbqb8w glass-1heor9g glass-7gh5u8 glass-vvdyaj glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1aazh3f glass-1xh6y1q glass-15bjb6t glass-1yl5bsf glass-dpxx8g glass-1ypdohk glass-87ps6o glass-1k57tk5 glass-1t137rt glass-1gnnqk1 glass-x8c0en glass-so031l glass-1q0q8m5 glass-17fyfba glass--default-marker"
        }
      }[!!S << 0], "glass-markdown-description__details-trigger"), sin(h, {
        0: {
          className: "glass-2lah0s glass-1om1abp glass-j3b58b glass-4b2ntj glass-1lr6civ glass-1hc1fzr glass-1c071of glass-p33vsb glass-4f0zl0 glass-fci1ea"
        },
        1: {
          className: "glass-2lah0s glass-1om1abp glass-j3b58b glass-4b2ntj glass-1lr6civ glass-1hc1fzr glass-p33vsb glass-4f0zl0 glass-fci1ea glass-1iffjtl"
        }
      }[!!S << 0], "cursor-icon", "ui-icon");
    };
    p(c);
    const f = a.createElement("span");
    if (sin(f, {
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-87ps6o"
    }), l) {
      for (; l.firstChild;) f.appendChild(l.firstChild);
      l.remove();
    } else f.textContent = "Details";
    const g = a.createElement("div");
    for (sin(g, {
      className: "glass-78zum5 glass-1kd3hbs glass-dt5ytf glass-11twubx glass-f6zju3 glass-1hc1fzr glass-19991ni glass-g3p6pi glass-1bt1wk1"
    }), g.hidden = !c; o.firstChild;) g.appendChild(o.firstChild);
    const _ = S => {
        u.dataset.open = S ? "true" : "false", d.setAttribute("aria-expanded", S ? "true" : "false"), g.hidden = !S, p(S), e(), i.add(H1(e));
      },
      b = () => {
        _(!!g.hidden);
      },
      y = S => {
        S.key !== "Enter" && S.key !== " " || (S.preventDefault(), _(!!g.hidden));
      };
    d.addEventListener("click", b), d.addEventListener("keydown", y), n.push(() => d.removeEventListener("click", b)), n.push(() => d.removeEventListener("keydown", y)), d.append(h, f), u.append(d, g), o.replaceWith(u);
  }
  return () => {
    i.dispose();
    for (const o of n) o();
  };
}
function VbT(t, e) {
  const n = t.ownerDocument,
    i = l => {
      if (!l) return !0;
      let c;
      try {
        c = st.parse(l);
      } catch {
        return !1;
      }
      return c.scheme === Mt.data ? !0 : e(c);
    },
    r = l => {
      if (!l) return !0;
      for (const c of l.split(",")) {
        const u = c.trim().split(/\s+/, 1)[0];
        if (u && !i(u)) return !1;
      }
      return !0;
    };
  for (const l of Array.from(t.querySelectorAll("img"))) {
    const c = l.getAttribute("src");
    if (c && !i(c)) {
      l.removeAttribute("src"), l.removeAttribute("srcset"), l.replaceWith(J6_({
        ownerDocument: n,
        alt: l.getAttribute("alt") ?? "",
        href: c
      }));
      continue;
    }
    l.hasAttribute("srcset") && !r(l.getAttribute("srcset")) && l.removeAttribute("srcset");
  }
  for (const l of Array.from(t.querySelectorAll("video, audio"))) {
    const c = !i(l.getAttribute("src")) || !r(l.getAttribute("srcset")) || !i(l.getAttribute("poster")),
      d = Array.from(l.querySelectorAll("source")).some(h => !i(h.getAttribute("src")) || !r(h.getAttribute("srcset")));
    (c || d) && l.remove();
  }
  for (const l of Array.from(t.querySelectorAll("source"))) {
    const c = l.getAttribute("src");
    c && !i(c) && l.removeAttribute("src"), l.hasAttribute("srcset") && !r(l.getAttribute("srcset")) && l.removeAttribute("srcset");
  }
  const s = /^<img\b([\s\S]*?)\/?>(?:\s*<\/img>)?\s*$/i,
    o = /\bsrc\s*=\s*"([^"]*)"|\bsrc\s*=\s*'([^']*)'/i,
    a = /\balt\s*=\s*"([^"]*)"|\balt\s*=\s*'([^']*)'/i;
  for (const l of Array.from(t.querySelectorAll("div"))) {
    if (l.children.length !== 0 || l.childNodes.length !== 1) continue;
    const c = l.textContent?.trim();
    if (!c) continue;
    const u = s.exec(c);
    if (!u) continue;
    const d = u[1] ?? "",
      h = o.exec(d);
    if (!h) continue;
    const p = a.exec(d);
    l.replaceWith(J6_({
      ownerDocument: n,
      alt: p?.[1] ?? p?.[2] ?? "",
      href: h[1] ?? h[2] ?? ""
    }));
  }
}
function J6_({
  ownerDocument: t,
  alt: e,
  href: n
}) {
  const i = t.createElement("span");
  sin(i, {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-493x5y glass-17v7654 glass-b6dno7 glass-1lfpczk glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-lya59e glass-cti19x glass-pvcztv glass-sxj2vf glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1e1y6u3 glass-jbqb8w glass-4b2ntj glass-y5h43f glass-1ja60sm glass-xymvpz glass-87ps6o glass-1146j2 glass-daui4a glass-1tne634 glass-19afmco glass-181493e glass-e8thfh glass-7eiuy5 glass-4jsscq glass-uwqecn glass-iauyxc glass-wro64b glass-6468pc glass-16av9n4 glass-tbmc8j"
  });
  const r = e.trim();
  i.title = r ? `Image not shown (${r}): ${n}` : `Image not shown: ${n}`;
  const s = t.createElement("span");
  return sin(s, {
    className: "glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft glass-1jkqq1h"
  }), s.textContent = r || "Image not shown", i.appendChild(s), i;
}