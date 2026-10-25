function fl_(e) {
  const t = ewo(41),
    {
      chunk: n,
      loadState: i,
      textContent: r,
      hostErrorMessage: s,
      canDownload: o,
      onDownloadClick: a,
      onCopyText: c
    } = e,
    l = o === void 0 ? !1 : o;
  let u;
  t[0] !== n.path ? (u = Wc_(n.path), t[0] = n.path, t[1] = u) : u = t[1];
  const h = u,
    p = n.alt ?? h,
    g = `${n.path}\0${n.startLine ?? ""}\0${n.endLine ?? ""}`,
    [f, v] = qgh(!0),
    b = l && a !== void 0;
  let y;
  e: {
    if (r == null || c === void 0) {
      y = null;
      break e;
    }
    let Q;
    if (t[2] !== n.endLine || t[3] !== n.startLine || t[4] !== r) {
      const {
        lines: te
      } = Qko(r, n.startLine, n.endLine);
      Q = te.join(`
`), t[2] = n.endLine, t[3] = n.startLine, t[4] = r, t[5] = Q;
    } else Q = t[5];
    y = Q;
  }
  const w = y;
  let E;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (E = i9({
    rootClass: "ui-artifact-text-reference",
    stylexStyles: nl_(),
    markerClass: "artifact-text-reference"
  }), t[6] = E) : E = t[6];
  const x = E,
    A = b || w !== null;
  let M;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    v(vl_);
  }, t[7] = M) : M = t[7];
  const D = M,
    L = n.alt ? h : void 0,
    O = f ? "chevron-down" : "chevron-right";
  let F;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (F = Q => {
    Q.stopPropagation(), D();
  }, t[8] = F) : F = t[8];
  let H;
  t[9] !== p || t[10] !== f || t[11] !== O ? (H = MF(Qu.HeaderLeading, {
    children: MF(rp, {
      icon: O,
      "aria-label": p,
      "aria-expanded": f,
      size: "sm",
      onClick: F
    })
  }), t[9] = p, t[10] = f, t[11] = O, t[12] = H) : H = t[12];
  const B = n.alt ? h : void 0;
  let G;
  t[13] !== p || t[14] !== B ? (G = MF(Qu.HeaderContent, {
    children: MF(Qu.HeaderTitle, {
      tone: "primary",
      title: B,
      children: p
    })
  }), t[13] = p, t[14] = B, t[15] = G) : G = t[15];
  let j;
  t[16] !== w || t[17] !== A || t[18] !== b || t[19] !== c || t[20] !== a ? (j = A ? Tqt(Qu.HeaderTrailing, {
    children: [c !== void 0 && w !== null && MF(_l_, {
      onCopy: c,
      text: w
    }), b && MF(rp, {
      icon: "cloud-download",
      "aria-label": "Download artifact",
      size: "sm",
      onClick: Q => {
        Q.stopPropagation(), a?.(Q);
      }
    })]
  }) : null, t[16] = w, t[17] = A, t[18] = b, t[19] = c, t[20] = a, t[21] = j) : j = t[21];
  let q;
  t[22] !== f || t[23] !== G || t[24] !== j || t[25] !== L || t[26] !== H ? (q = Tqt(Qu.Header, {
    withDivider: f,
    onClick: D,
    title: L,
    children: [H, G, j]
  }), t[22] = f, t[23] = G, t[24] = j, t[25] = L, t[26] = H, t[27] = q) : q = t[27];
  const z = !f,
    Y = !f || void 0;
  let Z;
  t[28] !== n || t[29] !== g || t[30] !== s || t[31] !== i || t[32] !== r ? (Z = MF(Qu.Content, {
    inset: "none",
    children: MF(bl_, {
      chunk: n,
      hostErrorMessage: s,
      loadState: i,
      textContent: r
    }, g)
  }), t[28] = n, t[29] = g, t[30] = s, t[31] = i, t[32] = r, t[33] = Z) : Z = t[33];
  let X;
  t[34] !== z || t[35] !== Y || t[36] !== Z ? (X = MF("div", {
    hidden: z,
    "aria-hidden": Y,
    children: Z
  }), t[34] = z, t[35] = Y, t[36] = Z, t[37] = X) : X = t[37];
  let K;
  return t[38] !== q || t[39] !== X ? (K = MF("div", {
    className: x.className,
    style: x.style,
    children: Tqt(Qu.Root, {
      outdent: !1,
      children: [q, X]
    })
  }), t[38] = q, t[39] = X, t[40] = K) : K = t[40], K;
}
function vl_(e) {
  return !e;
}
function _l_(e) {
  const t = ewo(7),
    {
      onCopy: n,
      text: i
    } = e,
    [r, s] = L3s(),
    o = r ? "check" : "copy";
  let a;
  t[0] !== n || t[1] !== s || t[2] !== i ? (a = l => {
    l.stopPropagation(), n(i), s();
  }, t[0] = n, t[1] = s, t[2] = i, t[3] = a) : a = t[3];
  let c;
  return t[4] !== o || t[5] !== a ? (c = MF(rp, {
    icon: o,
    "aria-label": "Copy artifact",
    size: "sm",
    onClick: a
  }), t[4] = o, t[5] = a, t[6] = c) : c = t[6], c;
}
function bl_(e) {
  const t = ewo(46),
    {
      chunk: n,
      hostErrorMessage: i,
      loadState: r,
      textContent: s
    } = e,
    [o, a] = qgh(!1);
  let c;
  e: {
    if (s == null) {
      c = null;
      break e;
    }
    let de, pe, fe, me;
    if (t[0] !== n.endLine || t[1] !== n.startLine || t[2] !== o || t[3] !== s) {
      const {
        lines: ke,
        displayStartLine: Re,
        totalLines: Ne,
        isTruncated: Ke
      } = Qko(s, n.startLine, n.endLine);
      de = Re, me = Ne, pe = Ke, fe = !pe || o ? ke : ke.slice(0, Jko), t[0] = n.endLine, t[1] = n.startLine, t[2] = o, t[3] = s, t[4] = de, t[5] = pe, t[6] = fe, t[7] = me;
    } else de = t[4], pe = t[5], fe = t[6], me = t[7];
    const Ce = fe;
    let ye;
    t[8] !== Ce || t[9] !== de || t[10] !== pe || t[11] !== me ? (ye = {
      lines: Ce,
      totalLines: me,
      isTruncated: pe,
      displayStartLine: de
    }, t[8] = Ce, t[9] = de, t[10] = pe, t[11] = me, t[12] = ye) : ye = t[12], c = ye;
  }
  const l = c,
    u = r === "pending_upload",
    h = r === "loading",
    g = r === "error" ? i ?? "Failed to load artifact" : null;
  let f;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (f = i9({
    rootClass: "ui-artifact-text-reference__pending-pill",
    stylexStyles: il_(),
    markerClass: "artifact-text-reference__pending-pill"
  }), t[13] = f) : f = t[13];
  const v = f;
  let b;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (b = i9({
    rootClass: "ui-artifact-text-reference__pending-inner",
    stylexStyles: rl_(),
    markerClass: "artifact-text-reference__pending-inner"
  }), t[14] = b) : b = t[14];
  const y = b;
  let w;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (w = i9({
    rootClass: "ui-artifact-text-reference__pending-label",
    stylexStyles: sl_(),
    markerClass: "artifact-text-reference__pending-label"
  }), t[15] = w) : w = t[15];
  const E = w;
  let x;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (x = i9({
    rootClass: "ui-artifact-text-reference__loading",
    stylexStyles: ol_(),
    markerClass: "artifact-text-reference__loading"
  }), t[16] = x) : x = t[16];
  const A = x;
  let M;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (M = i9({
    rootClass: "ui-artifact-text-reference__error",
    stylexStyles: al_(),
    markerClass: "artifact-text-reference__error"
  }), t[17] = M) : M = t[17];
  const D = M;
  let L;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (L = i9({
    rootClass: "ui-artifact-text-reference__code-wrap",
    stylexStyles: cl_(),
    markerClass: "artifact-text-reference__code-wrap"
  }), t[18] = L) : L = t[18];
  const O = L;
  let F;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (F = i9({
    rootClass: "ui-artifact-text-reference__code-row",
    stylexStyles: ll_(),
    markerClass: "artifact-text-reference__code-row"
  }), t[19] = F) : F = t[19];
  const H = F;
  let B;
  t[20] === Symbol.for("react.memo_cache_sentinel") ? (B = i9({
    rootClass: "ui-artifact-text-reference__gutter",
    stylexStyles: ul_(),
    markerClass: "artifact-text-reference__gutter"
  }), t[20] = B) : B = t[20];
  const G = B;
  let j;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (j = i9({
    rootClass: "ui-artifact-text-reference__code-scroll",
    stylexStyles: dl_(),
    markerClass: "artifact-text-reference__code-scroll"
  }), t[21] = j) : j = t[21];
  const q = j;
  let z;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (z = i9({
    rootClass: "ui-artifact-text-reference__code-inner",
    stylexStyles: hl_(),
    markerClass: "artifact-text-reference__code-inner"
  }), t[22] = z) : z = t[22];
  const Y = z;
  let Z;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (Z = i9({
    rootClass: "ui-artifact-text-reference__line",
    stylexStyles: pl_(),
    markerClass: "artifact-text-reference__line"
  }), t[23] = Z) : Z = t[23];
  const X = Z;
  let K;
  t[24] === Symbol.for("react.memo_cache_sentinel") ? (K = i9({
    rootClass: "ui-artifact-text-reference__expand",
    stylexStyles: ml_(),
    markerClass: "artifact-text-reference__expand"
  }), t[24] = K) : K = t[24];
  const Q = K;
  let te;
  t[25] !== o ? (te = i9({
    rootClass: "ui-artifact-text-reference__expand-icon",
    stylexStyles: gl_(o),
    markerClass: ri("artifact-text-reference__expand-icon", o && "artifact-text-reference__expand-icon--rotated")
  }), t[25] = o, t[26] = te) : te = t[26];
  const ee = te;
  let ne;
  t[27] !== u ? (ne = u && MF("div", {
    className: v.className,
    style: v.style,
    children: MF("div", {
      className: y.className,
      style: y.style,
      children: MF("span", {
        className: E.className,
        style: E.style,
        children: "Waiting for upload..."
      })
    })
  }), t[27] = u, t[28] = ne) : ne = t[28];
  let oe;
  t[29] !== h || t[30] !== u ? (oe = h && !u && MF("div", {
    className: A.className,
    style: A.style,
    children: MF(xx, {
      variant: "ring",
      indeterminate: !0,
      size: "sm"
    })
  }), t[29] = h, t[30] = u, t[31] = oe) : oe = t[31];
  let ce;
  t[32] !== g || t[33] !== h ? (ce = g !== null && !h && MF("div", {
    className: D.className,
    style: D.style,
    children: g
  }), t[32] = g, t[33] = h, t[34] = ce) : ce = t[34];
  let le;
  t[35] !== g || t[36] !== ee || t[37] !== o || t[38] !== h || t[39] !== l ? (le = !h && g === null && l !== null && Tqt("div", {
    className: O.className,
    style: O.style,
    children: [Tqt("div", {
      className: H.className,
      style: H.style,
      children: [MF("div", {
        className: G.className,
        style: G.style,
        children: l.lines.map((de, pe) => {
          const fe = l.displayStartLine + pe;
          return MF("div", {
            children: fe
          }, fe);
        })
      }), MF(n0, {
        direction: "horizontal",
        scrollbarVisibility: "hover",
        className: q.className,
        style: q.style,
        children: MF("div", {
          className: Y.className,
          style: Y.style,
          children: l.lines.map((de, pe) => {
            const fe = l.displayStartLine + pe;
            return MF("div", {
              className: X.className,
              style: X.style,
              children: de || " "
            }, fe);
          })
        })
      })]
    }), l.isTruncated && MF("button", {
      type: "button",
      onClick: () => a(yl_),
      className: Q.className,
      style: Q.style,
      "aria-label": o ? "Collapse output" : "Expand output",
      children: MF(ki, {
        name: "chevron-down",
        size: 12,
        className: ee.className,
        style: ee.style
      })
    })]
  }), t[35] = g, t[36] = ee, t[37] = o, t[38] = h, t[39] = l, t[40] = le) : le = t[40];
  let ue;
  return t[41] !== ne || t[42] !== oe || t[43] !== ce || t[44] !== le ? (ue = Tqt(tl_, {
    children: [ne, oe, ce, le]
  }), t[41] = ne, t[42] = oe, t[43] = ce, t[44] = le, t[45] = ue) : ue = t[45], ue;
}
function yl_(e) {
  return !e;
}
var wZ,
  Sl_ = W({
    "ArtifactTextReferenceCard.js"() {
      "use strict";

      I(), mi(), Agh(), Zko(), Vgh(), wZ = {
        root: {
          kqGvvJ: "cursor-ui-i73qgi",
          $$css: !0
        },
        pendingPill: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kLKAdn: "cursor-ui-t9g0qb",
          kpe85a: "cursor-ui-10cfkro",
          kGO01o: "cursor-ui-20eq2h",
          kE3dHu: "cursor-ui-193t4r6",
          $$css: !0
        },
        pendingInner: {
          kaIpWk: "cursor-ui-1i4c3av",
          kWkggS: "cursor-ui-flfp0o",
          kLKAdn: "cursor-ui-f6zju3",
          kpe85a: "cursor-ui-1jkygx",
          kGO01o: "cursor-ui-cnij5n",
          kE3dHu: "cursor-ui-1o7kk3e",
          kKVMdj: "cursor-ui-es54gt",
          k44tkh: "cursor-ui-mg6eyc",
          kyAemX: "cursor-ui-rjyh25",
          ko0y90: "cursor-ui-a4qsjk",
          $$css: !0
        },
        pendingLabel: {
          kGuDYH: "cursor-ui-1wm8ruf",
          kMwMTN: "cursor-ui-19aaqeu",
          $$css: !0
        },
        loading: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kLKAdn: "cursor-ui-t9g0qb",
          kpe85a: "cursor-ui-10cfkro",
          kGO01o: "cursor-ui-20eq2h",
          kE3dHu: "cursor-ui-193t4r6",
          kMwMTN: "cursor-ui-1mh7f6w",
          $$css: !0
        },
        error: {
          kLKAdn: "cursor-ui-1t8xvyj",
          kpe85a: "cursor-ui-1jkygx",
          kGO01o: "cursor-ui-usxwy5",
          kE3dHu: "cursor-ui-1o7kk3e",
          kGuDYH: "cursor-ui-1wm8ruf",
          kMwMTN: "cursor-ui-1jh5svw",
          $$css: !0
        },
        codeWrap: {
          kVQacm: "cursor-ui-b3r6kr",
          $$css: !0
        },
        codeRow: {
          k1xSpc: "cursor-ui-78zum5",
          $$css: !0
        },
        gutter: {
          kmuXW: "cursor-ui-2lah0s",
          kLKAdn: "cursor-ui-uve7l6",
          kpe85a: "cursor-ui-1yxiud8",
          kGO01o: "cursor-ui-1rgtt3y",
          kE3dHu: "cursor-ui-yab65l",
          k9WMMc: "cursor-ui-1hr2gdg",
          kfSwDN: "cursor-ui-87ps6o",
          kMwMTN: "cursor-ui-1e4uaio",
          kMv6JI: "cursor-ui-ul7cyv",
          kGuDYH: "cursor-ui-y5h43f",
          kLWn49: "cursor-ui-1evy7pa",
          kWqL5O: "cursor-ui-s1s249",
          kSWEuD: "cursor-ui-32b0ac",
          k26BEO: "cursor-ui-141kqco",
          $$css: !0
        },
        codeScroll: {
          k7Eaqz: "cursor-ui-euugli",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1t1x2f9",
          $$css: !0
        },
        codeInner: {
          kzqmXN: "cursor-ui-ezivpi",
          kLKAdn: "cursor-ui-uve7l6",
          kpe85a: "cursor-ui-1jkygx",
          kGO01o: "cursor-ui-1rgtt3y",
          kE3dHu: "cursor-ui-1o7kk3e",
          kMv6JI: "cursor-ui-ul7cyv",
          kGuDYH: "cursor-ui-y5h43f",
          kLWn49: "cursor-ui-1evy7pa",
          kMwMTN: "cursor-ui-1wd3ewq",
          $$css: !0
        },
        line: {
          khDVqt: "cursor-ui-1sdyfia",
          $$css: !0
        },
        expand: {
          k1xSpc: "cursor-ui-78zum5",
          kZKoxP: "cursor-ui-1a6rlst",
          kzqmXN: "cursor-ui-h8yej3",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kMwMTN: "cursor-ui-1lbmi28 cursor-ui-5408cx",
          kEafiO: "cursor-ui-178xt8z",
          kPef9Z: "cursor-ui-13fuv20",
          kLZC3w: "cursor-ui-1aeic0j",
          kWqL5O: "cursor-ui-gfja2r",
          kSWEuD: "cursor-ui-11pwa6s",
          kt9PQ7: "cursor-ui-1qhh985",
          kfdmCh: "cursor-ui-1sy0etr",
          kZ1KPB: "cursor-ui-yj58a3",
          k4WBpm: "cursor-ui-1b16gh4",
          kWkggS: "cursor-ui-jbqb8w",
          kkrTdU: "cursor-ui-1ypdohk",
          kLKAdn: "cursor-ui-exx8yu",
          kpe85a: "cursor-ui-1xpa7k",
          kGO01o: "cursor-ui-18d9i69",
          kE3dHu: "cursor-ui-1uhho1l",
          k1ekBW: "cursor-ui-t3l3uh",
          kIyJzY: "cursor-ui-g3p6pi",
          kAMwcw: "cursor-ui-6ekqhr",
          $$css: !0
        },
        expandIcon: {
          kzqmXN: "cursor-ui-ncpac4",
          kZKoxP: "cursor-ui-1d74i34",
          k1ekBW: "cursor-ui-11xpdln",
          kIyJzY: "cursor-ui-g3p6pi",
          kAMwcw: "cursor-ui-6ekqhr",
          $$css: !0
        },
        expandIconRotated: {
          k3aq6I: "cursor-ui-19jd1h0",
          $$css: !0
        }
      };
    }
  });
import { jsx as G0t, jsxs as two } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kl_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function BQi(e) {
  const t = kl_(31),
    {
      thumbnail: n,
      title: i,
      subtitle: r,
      onPlay: s,
      ariaLabel: o,
      loading: a,
      playControl: c,
      wrapTitle: l
    } = e,
    u = a === void 0 ? !1 : a,
    h = l === void 0 ? !1 : l;
  let p, g, f, v, b;
  if (t[0] !== u || t[1] !== s || t[2] !== c || t[3] !== r || t[4] !== i || t[5] !== h) {
    const F = {
        className: "cursor-ui-9f619 cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-1th6cxs cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e cursor-ui-jb2p0i cursor-ui-11wthnw cursor-ui-k50ysn cursor-ui-o5v014 cursor-ui-1wd3ewq cursor-ui-i07v4r cursor-ui-1kj6vsg cursor-ui-972fbf cursor-ui-1ejq31n cursor-ui-gfja2r cursor-ui-11pwa6s cursor-ui-1qhh985 cursor-ui-1sy0etr cursor-ui-yj58a3 cursor-ui-1b16gh4 cursor-ui-1i4c3av cursor-ui-1ypdohk cursor-ui-s2xxs2 cursor-ui-g3p6pi cursor-ui-1bt1wk1"
      },
      H = {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-h8yej3 cursor-ui-euugli"
      };
    p = s !== void 0 && !u, b = !h && typeof i == "string", g = c !== void 0 ? c : p ? G0t("span", {
      className: ri("ui-artifact-video-play-button", F.className, "artifact-video-play-button"),
      style: F.style,
      "aria-hidden": "true",
      children: "Play"
    }) : null, v = typeof i == "string" ? i : G0t("span", {
      className: ri("ui-artifact-video-title", H.className, "artifact-video-title"),
      "data-testid": "artifact-video-title",
      style: H.style,
      children: i
    }), f = r == null || r === "" ? null : typeof r == "string" ? r : G0t("span", {
      className: ri("ui-artifact-video-subtitle", H.className, "artifact-video-subtitle"),
      style: H.style,
      children: r
    }), t[0] = u, t[1] = s, t[2] = c, t[3] = r, t[4] = i, t[5] = h, t[6] = p, t[7] = g, t[8] = f, t[9] = v, t[10] = b;
  } else p = t[6], g = t[7], f = t[8], v = t[9], b = t[10];
  const y = f,
    w = p ? s : void 0;
  let E;
  t[11] !== n ? (E = G0t(Qu.Media, {
    rootStyle: UQi.mediaPad,
    children: n
  }), t[11] = n, t[12] = E) : E = t[12];
  let x;
  t[13] !== v || t[14] !== b ? (x = G0t(Qu.HeaderTitle, {
    tone: "primary",
    truncate: b,
    children: v
  }), t[13] = v, t[14] = b, t[15] = x) : x = t[15];
  let A;
  t[16] !== y ? (A = y != null ? G0t(Qu.HeaderDescription, {
    children: y
  }) : null, t[16] = y, t[17] = A) : A = t[17];
  let M;
  t[18] !== x || t[19] !== A ? (M = two(Qu.HeaderContent, {
    children: [x, A]
  }), t[18] = x, t[19] = A, t[20] = M) : M = t[20];
  let D;
  t[21] !== g ? (D = g != null ? G0t(Qu.HeaderTrailing, {
    children: g
  }) : null, t[21] = g, t[22] = D) : D = t[22];
  let L;
  t[23] !== M || t[24] !== D ? (L = two(Qu.Header, {
    variant: "flat",
    rootStyle: UQi.headerInRow,
    children: [M, D]
  }), t[23] = M, t[24] = D, t[25] = L) : L = t[25];
  let O;
  return t[26] !== o || t[27] !== L || t[28] !== w || t[29] !== E ? (O = two(Qu.Root, {
    layout: "row",
    outdent: !1,
    rootStyle: UQi.cardLayout,
    onClick: w,
    ariaLabel: o,
    dataTestId: "artifact-video-card",
    children: [E, L]
  }), t[26] = o, t[27] = L, t[28] = w, t[29] = E, t[30] = O) : O = t[30], O;
}
var UQi,
  wl_ = W({
    "ArtifactVideoCard.js"() {
      "use strict";

      I(), mi(), UQi = {
        cardLayout: {
          kMv6JI: "cursor-ui-111yc6f",
          kaIpWk: "cursor-ui-1pkpdue",
          k1C7PZ: "cursor-ui-vptqrk",
          khm7nJ: "cursor-ui-ub5gp9",
          $$css: !0
        },
        mediaPad: {
          kLKAdn: "cursor-ui-13ly8rp",
          kpe85a: "cursor-ui-1yxiud8",
          kGO01o: "cursor-ui-1xlntvz",
          kE3dHu: "cursor-ui-yab65l",
          kIxVMA: "cursor-ui-1ia1hqs",
          ksF3WI: "cursor-ui-1a2w583",
          kqGeR4: "cursor-ui-frllxf",
          kYm2EN: "cursor-ui-jppbhk",
          kVQacm: "cursor-ui-1rea2x4",
          $$css: !0
        },
        headerInRow: {
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1t1x2f9",
          k7Eaqz: "cursor-ui-euugli",
          kzqmXN: "cursor-ui-14atkfc",
          kGNEyG: "cursor-ui-6s0dn4",
          kSGwAc: "cursor-ui-kh2ocl",
          kE3dHu: "cursor-ui-1uhho1l",
          $$css: !0
        }
      };
    }
  });
function Cl_() {
  return i9({
    rootClass: "ui-artifact-video",
    stylexStyles: zhe.container,
    markerClass: "artifact-video-container"
  });
}
function Tl_() {
  return i9({
    rootClass: "ui-artifact-video-thumbnail",
    stylexStyles: zhe.thumbnail,
    markerClass: "artifact-video-thumbnail"
  });
}
function El_(e) {
  return i9({
    rootClass: "ui-artifact-video-thumbnail-video",
    stylexStyles: zhe.thumbnailVideo,
    style: e?.style
  });
}
function Il_() {
  return i9({
    rootClass: "ui-artifact-video-thumbnail-skeleton",
    stylexStyles: [zhe.skeletonSurface, zhe.skeleton],
    markerClass: "artifact-video-thumbnail-skeleton"
  });
}
function xl_() {
  return i9({
    rootClass: "ui-artifact-video-play-icon",
    stylexStyles: zhe.playIcon,
    markerClass: "artifact-video-play-icon"
  });
}
function Al_() {
  return {
    className: "cursor-ui-16bvwqk cursor-ui-1a6rlst cursor-ui-166svh4"
  };
}
function Rl_() {
  return i9({
    rootClass: "ui-artifact-video-title-skeleton",
    stylexStyles: [zhe.titleSkeleton, zhe.skeletonSurface],
    markerClass: "artifact-video-title-skeleton"
  });
}
function Ml_() {
  return i9({
    rootClass: "ui-artifact-video-subtitle-skeleton",
    stylexStyles: [zhe.subtitleSkeleton, zhe.skeletonSurface],
    markerClass: "artifact-video-subtitle-skeleton"
  });
}
function Dl_() {
  return i9({
    rootClass: "ui-artifact-video-play-button-skeleton",
    stylexStyles: [zhe.playButtonSkeleton, zhe.skeletonSurface],
    markerClass: "artifact-video-play-button-skeleton"
  });
}
var zhe,
  Pl_ = W({
    "artifact-video-dom-attrs.js"() {
      "use strict";

      I(), Agh(), zhe = {
        container: {
          keoZOQ: "cursor-ui-1e66mq1",
          km5ZXQ: "cursor-ui-1yf7rl7",
          k1K539: "cursor-ui-1vnbkiq",
          koQZXg: "cursor-ui-j3b58b",
          k9g6sI: "cursor-ui-12h1iku",
          $$css: !0
        },
        thumbnail: {
          kVAEAm: "cursor-ui-1n2onr6",
          kmuXW: "cursor-ui-2lah0s",
          kzqmXN: "cursor-ui-upz64d cursor-ui-1mm9u0k",
          kZKoxP: "cursor-ui-pgsqhg cursor-ui-h2ylfo",
          kOBAk4: "cursor-ui-11fneen cursor-ui-1mds6oj",
          kaIpWk: "cursor-ui-1e1y6u3",
          kVQacm: "cursor-ui-b3r6kr",
          kWkggS: "cursor-ui-i07v4r",
          $$css: !0
        },
        thumbnailVideo: {
          kzqmXN: "cursor-ui-h8yej3",
          kZKoxP: "cursor-ui-5yr21d",
          kVIFPx: "cursor-ui-l1xv1r",
          k1xSpc: "cursor-ui-1lliihq",
          kaIpWk: "cursor-ui-1e1y6u3",
          k1ekBW: "cursor-ui-19991ni",
          kIyJzY: "cursor-ui-1bqoo3p",
          kAMwcw: "cursor-ui-1bt1wk1",
          $$css: !0
        },
        skeleton: {
          kVAEAm: "cursor-ui-10l6tqk",
          k87sOh: "cursor-ui-13vifvy",
          kCIrl2: "cursor-ui-3m8u43",
          krVfgx: "cursor-ui-1ey2m1c",
          kbCHJM: "cursor-ui-u96u03",
          kaIpWk: "cursor-ui-1e1y6u3",
          $$css: !0
        },
        playIcon: {
          kVAEAm: "cursor-ui-10l6tqk",
          k87sOh: "cursor-ui-wa60dl",
          kbCHJM: "cursor-ui-1nrll8i",
          k3aq6I: "cursor-ui-11lhmoz",
          kzqmXN: "cursor-ui-1eu7oa3",
          kZKoxP: "cursor-ui-1e94bgo",
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kWkggS: "cursor-ui-20rimb",
          kaIpWk: "cursor-ui-1i4c3av",
          kGVxlE: "cursor-ui-1yrga6n",
          $$css: !0
        },
        titleSkeleton: {
          kZKoxP: "cursor-ui-px1j5t",
          kzqmXN: "cursor-ui-65xoit",
          kaIpWk: "cursor-ui-1e1y6u3",
          $$css: !0
        },
        subtitleSkeleton: {
          kZKoxP: "cursor-ui-18fp285",
          kzqmXN: "cursor-ui-z84dc7",
          keoZOQ: "cursor-ui-1mdx765",
          kaIpWk: "cursor-ui-1e1y6u3",
          $$css: !0
        },
        playButtonSkeleton: {
          kmuXW: "cursor-ui-2lah0s",
          kzqmXN: "cursor-ui-8c0t0h",
          kZKoxP: "cursor-ui-1th6cxs",
          kaIpWk: "cursor-ui-1i4c3av",
          $$css: !0
        },
        skeletonSurface: {
          kVAEAm: "cursor-ui-1n2onr6",
          kVQacm: "cursor-ui-b3r6kr",
          kWkggS: "cursor-ui-i07v4r",
          k5JduY: "cursor-ui-1s928wv",
          kwXMNM: "cursor-ui-1j6awrg",
          kv0HGH: "cursor-ui-arstr8",
          kNctxI: "cursor-ui-aglvbq",
          kLigFv: "cursor-ui-vs0bi2",
          kWkaDd: "cursor-ui-1i83b49",
          kFguJn: "cursor-ui-d1mj5j",
          kh3gPk: "cursor-ui-1ui9q4k",
          kYqdJW: "cursor-ui-jkto4i",
          kVUETb: "cursor-ui-13ee8us",
          $$css: !0
        }
      };
    }
  });
import { jsx as Goe, jsxs as Eqt, Fragment as Ll_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zgh } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as $Qi, useState as Kgh, useEffect as Ygh } from "./react-runtime/react/esm-index-production.js";
function Ute(e, t, n) {
  const i = dc(t);
  return ri(e, i.className, n);
}
function Nl_() {
  return Zgh.base;
}
function Ol_() {
  return Qgh.base;
}
function Fl_() {
  return Jgh.base;
}
function Xgh() {
  return efh.base;
}
function Bl_() {
  return tfh.base;
}
function Ul_() {
  return nfh.base;
}
function $l_() {
  return ifh.base;
}
function Hl_() {
  return rfh.base;
}
function Wl_() {
  return sfh.base;
}
function Gl_() {
  return ofh.base;
}
function jl_() {
  return afh.base;
}
function Vl_() {
  return cfh.base;
}
function ql_() {
  return lfh.base;
}
function zl_() {
  return ufh.base;
}
function Kl_() {
  return dfh.base;
}
function Yl_(e) {
  const t = zgh(5),
    {
      href: n,
      className: i,
      onClick: r,
      children: s
    } = e;
  let o;
  return t[0] !== s || t[1] !== i || t[2] !== n || t[3] !== r ? (o = Goe("a", {
    href: n,
    className: i,
    onClick: r,
    children: s
  }), t[0] = s, t[1] = i, t[2] = n, t[3] = r, t[4] = o) : o = t[4], o;
}
function nwo(e) {
  const t = zgh(61),
    {
      currentLabel: n,
      parents: i,
      suffix: r,
      rootLabel: s,
      rootHref: o,
      onRootClick: a,
      LinkComponent: c,
      chevronSize: l
    } = e;
  let u;
  t[0] !== i ? (u = i === void 0 ? [] : i, t[0] = i, t[1] = u) : u = t[1];
  const h = u,
    p = s === void 0 ? "Automations" : s,
    g = o === void 0 ? "/automations" : o,
    f = c === void 0 ? Yl_ : c,
    v = l === void 0 ? "base" : l,
    b = $Qi(null),
    y = $Qi(null),
    [w, E] = Kgh(!1),
    [x, A] = Kgh(!1),
    M = $Qi(null),
    D = $Qi(null);
  let L, O;
  t[2] !== x ? (L = () => {
    if (!x) return;
    const me = Ce => {
      M.current !== null && !M.current.contains(Ce.target) && D.current !== null && !D.current.contains(Ce.target) && A(!1);
    };
    return document.addEventListener("mousedown", me), () => document.removeEventListener("mousedown", me);
  }, O = [x], t[2] = x, t[3] = L, t[4] = O) : (L = t[3], O = t[4]), Ygh(L, O);
  let F;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (F = () => {
    const me = b.current,
      Ce = y.current;
    if (me === null || Ce === null) return;
    const ye = () => {
      E(Ce.scrollWidth > me.clientWidth);
    };
    ye();
    const ke = new ResizeObserver(ye);
    return ke.observe(me), () => ke.disconnect();
  }, t[5] = F) : F = t[5];
  let H;
  t[6] !== n || t[7] !== h || t[8] !== r ? (H = [h, n, r], t[6] = n, t[7] = h, t[8] = r, t[9] = H) : H = t[9], Ygh(F, H);
  let B;
  t[10] !== v ? (B = () => Goe(ki, {
    name: "chevron-right",
    size: v,
    color: "tertiary",
    className: Ute("ui-automations-breadcrumb__chevron", Fl_(), "automations-breadcrumb__chevron")
  }), t[10] = v, t[11] = B) : B = t[11];
  const G = B,
    j = h.length > 0;
  let q;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (q = Ute("ui-automations-breadcrumb", Ol_(), "automations-breadcrumb"), t[12] = q) : q = t[12];
  let z;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (z = Ute("ui-automations-breadcrumb__measure", Gl_(), "automations-breadcrumb__measure"), t[13] = z) : z = t[13];
  let Y;
  t[14] !== p ? (Y = Goe("span", {
    children: p
  }), t[14] = p, t[15] = Y) : Y = t[15];
  let Z;
  if (t[16] !== v || t[17] !== h) {
    let me;
    t[19] !== v ? (me = Ce => Eqt("span", {
      children: [Goe(ki, {
        name: "chevron-right",
        size: v,
        color: "tertiary",
        className: Ute("ui-automations-breadcrumb__chevron-inline", Xgh(), "automations-breadcrumb__chevron-inline")
      }), Ce.label]
    }, Ce.href), t[19] = v, t[20] = me) : me = t[20], Z = h.map(me), t[16] = v, t[17] = h, t[18] = Z;
  } else Z = t[18];
  let X;
  t[21] === Symbol.for("react.memo_cache_sentinel") ? (X = Ute("ui-automations-breadcrumb__chevron-inline", Xgh(), "automations-breadcrumb__chevron-inline"), t[21] = X) : X = t[21];
  let K;
  t[22] !== v ? (K = Goe(ki, {
    name: "chevron-right",
    size: v,
    color: "tertiary",
    className: X
  }), t[22] = v, t[23] = K) : K = t[23];
  let Q;
  t[24] !== n ? (Q = Goe("span", {
    children: n
  }), t[24] = n, t[25] = Q) : Q = t[25];
  let te;
  t[26] !== r ? (te = r !== void 0 && Goe("span", {
    className: Ute("ui-automations-breadcrumb__suffix", zl_(), "automations-breadcrumb__suffix"),
    children: r
  }), t[26] = r, t[27] = te) : te = t[27];
  let ee;
  t[28] !== Y || t[29] !== Z || t[30] !== K || t[31] !== Q || t[32] !== te ? (ee = Eqt("div", {
    ref: y,
    className: z,
    "aria-hidden": !0,
    children: [Y, Z, K, Q, te]
  }), t[28] = Y, t[29] = Z, t[30] = K, t[31] = Q, t[32] = te, t[33] = ee) : ee = t[33];
  let ne;
  t[34] === Symbol.for("react.memo_cache_sentinel") ? (ne = Ute("ui-automations-breadcrumb__root", ql_(), "automations-breadcrumb__root"), t[34] = ne) : ne = t[34];
  let oe;
  t[35] !== f || t[36] !== a || t[37] !== g || t[38] !== p ? (oe = Goe(f, {
    href: g,
    className: ne,
    onClick: a,
    children: p
  }), t[35] = f, t[36] = a, t[37] = g, t[38] = p, t[39] = oe) : oe = t[39];
  let ce;
  t[40] !== f || t[41] !== G || t[42] !== w || t[43] !== x || t[44] !== j || t[45] !== h ? (ce = w && j ? Eqt(Ll_, {
    children: [G(), Eqt("div", {
      className: Ute("ui-automations-breadcrumb__group", Wl_(), "automations-breadcrumb__group"),
      children: [Goe("button", {
        ref: D,
        type: "button",
        onClick: () => A(Xl_),
        className: Ute("ui-automations-button-reset", [Nl_(), Hl_()], "automations-button-reset automations-breadcrumb__ellipsis"),
        "aria-label": "Show hidden breadcrumb items",
        "aria-expanded": x,
        children: "..."
      }), x && Goe("div", {
        ref: M,
        className: Ute("ui-automations-breadcrumb__dropdown", Ul_(), "automations-breadcrumb__dropdown"),
        children: h.map(me => Goe(f, {
          href: me.href,
          onClick: Ce => {
            A(!1), me.onClick?.(Ce);
          },
          className: Ute("ui-automations-breadcrumb__dropdown-item", $l_(), "automations-breadcrumb__dropdown-item"),
          children: me.label
        }, me.href))
      })]
    })]
  }) : h.map(me => Eqt("span", {
    className: Ute("ui-automations-breadcrumb__parent", jl_(), "automations-breadcrumb__parent"),
    children: [G(), Goe(f, {
      href: me.href,
      onClick: me.onClick,
      className: Ute("ui-automations-breadcrumb__parent-link", Vl_(), "automations-breadcrumb__parent-link"),
      children: me.label
    })]
  }, me.href)), t[40] = f, t[41] = G, t[42] = w, t[43] = x, t[44] = j, t[45] = h, t[46] = ce) : ce = t[46];
  let le;
  t[47] !== G ? (le = G(), t[47] = G, t[48] = le) : le = t[48];
  let ue;
  t[49] === Symbol.for("react.memo_cache_sentinel") ? (ue = Ute("ui-automations-breadcrumb__current", Bl_(), "automations-breadcrumb__current"), t[49] = ue) : ue = t[49];
  let de;
  t[50] !== n ? (de = Goe("span", {
    className: ue,
    children: n
  }), t[50] = n, t[51] = de) : de = t[51];
  let pe;
  t[52] !== r ? (pe = r !== void 0 && Goe("span", {
    className: Ute("ui-automations-breadcrumb__suffix-end", Kl_(), "automations-breadcrumb__suffix-end"),
    children: r
  }), t[52] = r, t[53] = pe) : pe = t[53];
  let fe;
  return t[54] !== ee || t[55] !== oe || t[56] !== ce || t[57] !== le || t[58] !== de || t[59] !== pe ? (fe = Eqt("nav", {
    ref: b,
    className: q,
    "aria-label": "Breadcrumb",
    children: [ee, oe, ce, le, de, pe]
  }), t[54] = ee, t[55] = oe, t[56] = ce, t[57] = le, t[58] = de, t[59] = pe, t[60] = fe) : fe = t[60], fe;
}
function Xl_(e) {
  return !e;
}