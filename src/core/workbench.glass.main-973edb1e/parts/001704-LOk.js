function LOk(t) {
  const e = Wrl(41),
    {
      chunk: n,
      loadState: i,
      textContent: r,
      hostErrorMessage: s,
      canDownload: o,
      onDownloadClick: a,
      onCopyText: l
    } = t,
    c = o === void 0 ? !1 : o;
  let u;
  e[0] !== n.path ? (u = uOk(n.path), e[0] = n.path, e[1] = u) : u = e[1];
  const d = u,
    h = n.alt ?? d,
    p = `${n.path}\0${n.startLine ?? ""}\0${n.endLine ?? ""}`,
    [f, g] = qlf(!0),
    _ = c && a !== void 0;
  let b;
  e: {
    if (r == null || l === void 0) {
      b = null;
      break e;
    }
    let Y;
    if (e[2] !== n.endLine || e[3] !== n.startLine || e[4] !== r) {
      const {
        lines: Q
      } = $rl(r, n.startLine, n.endLine);
      Y = Q.join(`
`), e[2] = n.endLine, e[3] = n.startLine, e[4] = r, e[5] = Y;
    } else Y = e[5];
    b = Y;
  }
  const y = b;
  let S;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (S = _$({
    rootClass: "ui-artifact-text-reference",
    stylexStyles: SOk(),
    markerClass: "artifact-text-reference"
  }), e[6] = S) : S = e[6];
  const k = S,
    w = _ || y !== null;
  let T;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (T = () => {
    g(OOk);
  }, e[7] = T) : T = e[7];
  const I = T,
    A = n.alt ? d : void 0,
    P = f ? "chevron-down" : "chevron-right";
  let M;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (M = Y => {
    Y.stopPropagation(), I();
  }, e[8] = M) : M = e[8];
  let N;
  e[9] !== h || e[10] !== f || e[11] !== P ? (N = YB(Bd.HeaderLeading, {
    children: YB(co, {
      icon: P,
      "aria-label": h,
      "aria-expanded": f,
      size: "sm",
      onClick: M
    })
  }), e[9] = h, e[10] = f, e[11] = P, e[12] = N) : N = e[12];
  const O = n.alt ? d : void 0;
  let U;
  e[13] !== h || e[14] !== O ? (U = YB(Bd.HeaderContent, {
    children: YB(Bd.HeaderTitle, {
      tone: "primary",
      title: O,
      children: h
    })
  }), e[13] = h, e[14] = O, e[15] = U) : U = e[15];
  let j;
  e[16] !== y || e[17] !== w || e[18] !== _ || e[19] !== l || e[20] !== a ? (j = w ? _An(Bd.HeaderTrailing, {
    children: [l !== void 0 && y !== null && YB(FOk, {
      onCopy: l,
      text: y
    }), _ && YB(co, {
      icon: "cloud-download",
      "aria-label": "Download artifact",
      size: "sm",
      onClick: Y => {
        Y.stopPropagation(), a?.(Y);
      }
    })]
  }) : null, e[16] = y, e[17] = w, e[18] = _, e[19] = l, e[20] = a, e[21] = j) : j = e[21];
  let $;
  e[22] !== f || e[23] !== U || e[24] !== j || e[25] !== A || e[26] !== N ? ($ = _An(Bd.Header, {
    withDivider: f,
    onClick: I,
    title: A,
    children: [N, U, j]
  }), e[22] = f, e[23] = U, e[24] = j, e[25] = A, e[26] = N, e[27] = $) : $ = e[27];
  const H = !f,
    W = !f || void 0;
  let z;
  e[28] !== n || e[29] !== p || e[30] !== s || e[31] !== i || e[32] !== r ? (z = YB(Bd.Content, {
    inset: "none",
    children: YB(BOk, {
      chunk: n,
      hostErrorMessage: s,
      loadState: i,
      textContent: r
    }, p)
  }), e[28] = n, e[29] = p, e[30] = s, e[31] = i, e[32] = r, e[33] = z) : z = e[33];
  let K;
  e[34] !== H || e[35] !== W || e[36] !== z ? (K = YB("div", {
    hidden: H,
    "aria-hidden": W,
    children: z
  }), e[34] = H, e[35] = W, e[36] = z, e[37] = K) : K = e[37];
  let G;
  return e[38] !== $ || e[39] !== K ? (G = YB("div", {
    className: k.className,
    style: k.style,
    children: _An(Bd.Root, {
      outdent: !1,
      children: [$, K]
    })
  }), e[38] = $, e[39] = K, e[40] = G) : G = e[40], G;
}
function OOk(t) {
  return !t;
}
function FOk(t) {
  const e = Wrl(7),
    {
      onCopy: n,
      text: i
    } = t,
    [r, s] = nwn(),
    o = r ? "check" : "copy";
  let a;
  e[0] !== n || e[1] !== s || e[2] !== i ? (a = c => {
    c.stopPropagation(), n(i), s();
  }, e[0] = n, e[1] = s, e[2] = i, e[3] = a) : a = e[3];
  let l;
  return e[4] !== o || e[5] !== a ? (l = YB(co, {
    icon: o,
    "aria-label": "Copy artifact",
    size: "sm",
    onClick: a
  }), e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
function BOk(t) {
  const e = Wrl(46),
    {
      chunk: n,
      hostErrorMessage: i,
      loadState: r,
      textContent: s
    } = t,
    [o, a] = qlf(!1);
  let l;
  e: {
    if (s == null) {
      l = null;
      break e;
    }
    let oe, le, ce, ae;
    if (e[0] !== n.endLine || e[1] !== n.startLine || e[2] !== o || e[3] !== s) {
      const {
        lines: pe,
        displayStartLine: me,
        totalLines: fe,
        isTruncated: be
      } = $rl(s, n.startLine, n.endLine);
      oe = me, ae = fe, le = be, ce = !le || o ? pe : pe.slice(0, Hrl), e[0] = n.endLine, e[1] = n.startLine, e[2] = o, e[3] = s, e[4] = oe, e[5] = le, e[6] = ce, e[7] = ae;
    } else oe = e[4], le = e[5], ce = e[6], ae = e[7];
    const de = ce;
    let ue;
    e[8] !== de || e[9] !== oe || e[10] !== le || e[11] !== ae ? (ue = {
      lines: de,
      totalLines: ae,
      isTruncated: le,
      displayStartLine: oe
    }, e[8] = de, e[9] = oe, e[10] = le, e[11] = ae, e[12] = ue) : ue = e[12], l = ue;
  }
  const c = l,
    u = r === "pending_upload",
    d = r === "loading",
    p = r === "error" ? i ?? "Failed to load artifact" : null;
  let f;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (f = _$({
    rootClass: "ui-artifact-text-reference__pending-pill",
    stylexStyles: kOk(),
    markerClass: "artifact-text-reference__pending-pill"
  }), e[13] = f) : f = e[13];
  const g = f;
  let _;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (_ = _$({
    rootClass: "ui-artifact-text-reference__pending-inner",
    stylexStyles: wOk(),
    markerClass: "artifact-text-reference__pending-inner"
  }), e[14] = _) : _ = e[14];
  const b = _;
  let y;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (y = _$({
    rootClass: "ui-artifact-text-reference__pending-label",
    stylexStyles: COk(),
    markerClass: "artifact-text-reference__pending-label"
  }), e[15] = y) : y = e[15];
  const S = y;
  let k;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (k = _$({
    rootClass: "ui-artifact-text-reference__loading",
    stylexStyles: TOk(),
    markerClass: "artifact-text-reference__loading"
  }), e[16] = k) : k = e[16];
  const w = k;
  let T;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (T = _$({
    rootClass: "ui-artifact-text-reference__error",
    stylexStyles: EOk(),
    markerClass: "artifact-text-reference__error"
  }), e[17] = T) : T = e[17];
  const I = T;
  let A;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (A = _$({
    rootClass: "ui-artifact-text-reference__code-wrap",
    stylexStyles: IOk(),
    markerClass: "artifact-text-reference__code-wrap"
  }), e[18] = A) : A = e[18];
  const P = A;
  let M;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (M = _$({
    rootClass: "ui-artifact-text-reference__code-row",
    stylexStyles: xOk(),
    markerClass: "artifact-text-reference__code-row"
  }), e[19] = M) : M = e[19];
  const N = M;
  let O;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (O = _$({
    rootClass: "ui-artifact-text-reference__gutter",
    stylexStyles: AOk(),
    markerClass: "artifact-text-reference__gutter"
  }), e[20] = O) : O = e[20];
  const U = O;
  let j;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (j = _$({
    rootClass: "ui-artifact-text-reference__code-scroll",
    stylexStyles: ROk(),
    markerClass: "artifact-text-reference__code-scroll"
  }), e[21] = j) : j = e[21];
  const $ = j;
  let H;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (H = _$({
    rootClass: "ui-artifact-text-reference__code-inner",
    stylexStyles: POk(),
    markerClass: "artifact-text-reference__code-inner"
  }), e[22] = H) : H = e[22];
  const W = H;
  let z;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (z = _$({
    rootClass: "ui-artifact-text-reference__line",
    stylexStyles: MOk(),
    markerClass: "artifact-text-reference__line"
  }), e[23] = z) : z = e[23];
  const K = z;
  let G;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (G = _$({
    rootClass: "ui-artifact-text-reference__expand",
    stylexStyles: DOk(),
    markerClass: "artifact-text-reference__expand"
  }), e[24] = G) : G = e[24];
  const Y = G;
  let Q;
  e[25] !== o ? (Q = _$({
    rootClass: "ui-artifact-text-reference__expand-icon",
    stylexStyles: NOk(o),
    markerClass: pi("artifact-text-reference__expand-icon", o && "artifact-text-reference__expand-icon--rotated")
  }), e[25] = o, e[26] = Q) : Q = e[26];
  const X = Q;
  let ee;
  e[27] !== u ? (ee = u && YB("div", {
    className: g.className,
    style: g.style,
    children: YB("div", {
      className: b.className,
      style: b.style,
      children: YB("span", {
        className: S.className,
        style: S.style,
        children: "Waiting for upload..."
      })
    })
  }), e[27] = u, e[28] = ee) : ee = e[28];
  let te;
  e[29] !== d || e[30] !== u ? (te = d && !u && YB("div", {
    className: w.className,
    style: w.style,
    children: YB(Ig, {
      variant: "ring",
      indeterminate: !0,
      size: "sm"
    })
  }), e[29] = d, e[30] = u, e[31] = te) : te = e[31];
  let ie;
  e[32] !== p || e[33] !== d ? (ie = p !== null && !d && YB("div", {
    className: I.className,
    style: I.style,
    children: p
  }), e[32] = p, e[33] = d, e[34] = ie) : ie = e[34];
  let re;
  e[35] !== p || e[36] !== X || e[37] !== o || e[38] !== d || e[39] !== c ? (re = !d && p === null && c !== null && _An("div", {
    className: P.className,
    style: P.style,
    children: [_An("div", {
      className: N.className,
      style: N.style,
      children: [YB("div", {
        className: U.className,
        style: U.style,
        children: c.lines.map((oe, le) => {
          const ce = c.displayStartLine + le;
          return YB("div", {
            children: ce
          }, ce);
        })
      }), YB(Uf, {
        direction: "horizontal",
        scrollbarVisibility: "hover",
        className: $.className,
        style: $.style,
        children: YB("div", {
          className: W.className,
          style: W.style,
          children: c.lines.map((oe, le) => {
            const ce = c.displayStartLine + le;
            return YB("div", {
              className: K.className,
              style: K.style,
              children: oe || " "
            }, ce);
          })
        })
      })]
    }), c.isTruncated && YB("button", {
      type: "button",
      onClick: () => a(UOk),
      className: Y.className,
      style: Y.style,
      "aria-label": o ? "Collapse output" : "Expand output",
      children: YB($t, {
        name: "chevron-down",
        size: 12,
        className: X.className,
        style: X.style
      })
    })]
  }), e[35] = p, e[36] = X, e[37] = o, e[38] = d, e[39] = c, e[40] = re) : re = e[40];
  let se;
  return e[41] !== ee || e[42] !== te || e[43] !== ie || e[44] !== re ? (se = _An(yOk, {
    children: [ee, te, ie, re]
  }), e[41] = ee, e[42] = te, e[43] = ie, e[44] = re, e[45] = se) : se = e[45], se;
}
function UOk(t) {
  return !t;
}
var Xae,
  jOk = L({
    "ArtifactTextReferenceCard.js"() {
      "use strict";

      E(), Rt(), Tlf(), jrl(), Glf(), Xae = {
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
import { jsx as SVt, jsxs as Grl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $Ok } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Yss(t) {
  const e = $Ok(31),
    {
      thumbnail: n,
      title: i,
      subtitle: r,
      onPlay: s,
      ariaLabel: o,
      loading: a,
      playControl: l,
      wrapTitle: c
    } = t,
    u = a === void 0 ? !1 : a,
    d = c === void 0 ? !1 : c;
  let h, p, f, g, _;
  if (e[0] !== u || e[1] !== s || e[2] !== l || e[3] !== r || e[4] !== i || e[5] !== d) {
    const M = {
        className: "cursor-ui-9f619 cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-1th6cxs cursor-ui-exx8yu cursor-ui-1jkygx cursor-ui-18d9i69 cursor-ui-1o7kk3e cursor-ui-jb2p0i cursor-ui-11wthnw cursor-ui-k50ysn cursor-ui-o5v014 cursor-ui-1wd3ewq cursor-ui-i07v4r cursor-ui-1kj6vsg cursor-ui-972fbf cursor-ui-1ejq31n cursor-ui-gfja2r cursor-ui-11pwa6s cursor-ui-1qhh985 cursor-ui-1sy0etr cursor-ui-yj58a3 cursor-ui-1b16gh4 cursor-ui-1i4c3av cursor-ui-1ypdohk cursor-ui-s2xxs2 cursor-ui-g3p6pi cursor-ui-1bt1wk1"
      },
      N = {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-h8yej3 cursor-ui-euugli"
      };
    h = s !== void 0 && !u, _ = !d && typeof i == "string", p = l !== void 0 ? l : h ? SVt("span", {
      className: pi("ui-artifact-video-play-button", M.className, "artifact-video-play-button"),
      style: M.style,
      "aria-hidden": "true",
      children: "Play"
    }) : null, g = typeof i == "string" ? i : SVt("span", {
      className: pi("ui-artifact-video-title", N.className, "artifact-video-title"),
      "data-testid": "artifact-video-title",
      style: N.style,
      children: i
    }), f = r == null || r === "" ? null : typeof r == "string" ? r : SVt("span", {
      className: pi("ui-artifact-video-subtitle", N.className, "artifact-video-subtitle"),
      style: N.style,
      children: r
    }), e[0] = u, e[1] = s, e[2] = l, e[3] = r, e[4] = i, e[5] = d, e[6] = h, e[7] = p, e[8] = f, e[9] = g, e[10] = _;
  } else h = e[6], p = e[7], f = e[8], g = e[9], _ = e[10];
  const b = f,
    y = h ? s : void 0;
  let S;
  e[11] !== n ? (S = SVt(Bd.Media, {
    rootStyle: Xss.mediaPad,
    children: n
  }), e[11] = n, e[12] = S) : S = e[12];
  let k;
  e[13] !== g || e[14] !== _ ? (k = SVt(Bd.HeaderTitle, {
    tone: "primary",
    truncate: _,
    children: g
  }), e[13] = g, e[14] = _, e[15] = k) : k = e[15];
  let w;
  e[16] !== b ? (w = b != null ? SVt(Bd.HeaderDescription, {
    children: b
  }) : null, e[16] = b, e[17] = w) : w = e[17];
  let T;
  e[18] !== k || e[19] !== w ? (T = Grl(Bd.HeaderContent, {
    children: [k, w]
  }), e[18] = k, e[19] = w, e[20] = T) : T = e[20];
  let I;
  e[21] !== p ? (I = p != null ? SVt(Bd.HeaderTrailing, {
    children: p
  }) : null, e[21] = p, e[22] = I) : I = e[22];
  let A;
  e[23] !== T || e[24] !== I ? (A = Grl(Bd.Header, {
    variant: "flat",
    rootStyle: Xss.headerInRow,
    children: [T, I]
  }), e[23] = T, e[24] = I, e[25] = A) : A = e[25];
  let P;
  return e[26] !== o || e[27] !== A || e[28] !== y || e[29] !== S ? (P = Grl(Bd.Root, {
    layout: "row",
    outdent: !1,
    rootStyle: Xss.cardLayout,
    onClick: y,
    ariaLabel: o,
    dataTestId: "artifact-video-card",
    children: [S, A]
  }), e[26] = o, e[27] = A, e[28] = y, e[29] = S, e[30] = P) : P = e[30], P;
}
var Xss,
  HOk = L({
    "ArtifactVideoCard.js"() {
      "use strict";

      E(), Rt(), Xss = {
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
function WOk() {
  return _$({
    rootClass: "ui-artifact-video",
    stylexStyles: DCe.container,
    markerClass: "artifact-video-container"
  });
}
function GOk() {
  return _$({
    rootClass: "ui-artifact-video-thumbnail",
    stylexStyles: DCe.thumbnail,
    markerClass: "artifact-video-thumbnail"
  });
}
function qOk(t) {
  return _$({
    rootClass: "ui-artifact-video-thumbnail-video",
    stylexStyles: DCe.thumbnailVideo,
    style: t?.style
  });
}
function zOk() {
  return _$({
    rootClass: "ui-artifact-video-thumbnail-skeleton",
    stylexStyles: [DCe.skeletonSurface, DCe.skeleton],
    markerClass: "artifact-video-thumbnail-skeleton"
  });
}
function VOk() {
  return _$({
    rootClass: "ui-artifact-video-play-icon",
    stylexStyles: DCe.playIcon,
    markerClass: "artifact-video-play-icon"
  });
}
function KOk() {
  return {
    className: "cursor-ui-16bvwqk cursor-ui-1a6rlst cursor-ui-166svh4"
  };
}
function YOk() {
  return _$({
    rootClass: "ui-artifact-video-title-skeleton",
    stylexStyles: [DCe.titleSkeleton, DCe.skeletonSurface],
    markerClass: "artifact-video-title-skeleton"
  });
}
function XOk() {
  return _$({
    rootClass: "ui-artifact-video-subtitle-skeleton",
    stylexStyles: [DCe.subtitleSkeleton, DCe.skeletonSurface],
    markerClass: "artifact-video-subtitle-skeleton"
  });
}
function QOk() {
  return _$({
    rootClass: "ui-artifact-video-play-button-skeleton",
    stylexStyles: [DCe.playButtonSkeleton, DCe.skeletonSurface],
    markerClass: "artifact-video-play-button-skeleton"
  });
}
var DCe,
  ZOk = L({
    "artifact-video-dom-attrs.js"() {
      "use strict";

      E(), Tlf(), DCe = {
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
import { jsx as xbe, jsxs as bAn, Fragment as JOk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zlf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Qss, useState as Vlf, useEffect as Klf } from "./react-runtime/react/esm-index-production.js";
function Dpe(t, e, n) {
  const i = Cc(e);
  return pi(t, i.className, n);
}
function e6k() {
  return Xlf.base;
}
function t6k() {
  return Qlf.base;
}
function n6k() {
  return Zlf.base;
}
function Ylf() {
  return Jlf.base;
}
function i6k() {
  return ecf.base;
}
function r6k() {
  return tcf.base;
}
function s6k() {
  return ncf.base;
}
function o6k() {
  return icf.base;
}
function a6k() {
  return rcf.base;
}
function l6k() {
  return scf.base;
}
function c6k() {
  return ocf.base;
}
function u6k() {
  return acf.base;
}
function d6k() {
  return lcf.base;
}
function h6k() {
  return ccf.base;
}
function p6k() {
  return ucf.base;
}
function m6k(t) {
  const e = zlf(5),
    {
      href: n,
      className: i,
      onClick: r,
      children: s
    } = t;
  let o;
  return e[0] !== s || e[1] !== i || e[2] !== n || e[3] !== r ? (o = xbe("a", {
    href: n,
    className: i,
    onClick: r,
    children: s
  }), e[0] = s, e[1] = i, e[2] = n, e[3] = r, e[4] = o) : o = e[4], o;
}
function kVt(t) {
  const e = zlf(61),
    {
      currentLabel: n,
      parents: i,
      suffix: r,
      rootLabel: s,
      rootHref: o,
      onRootClick: a,
      LinkComponent: l,
      chevronSize: c
    } = t;
  let u;
  e[0] !== i ? (u = i === void 0 ? [] : i, e[0] = i, e[1] = u) : u = e[1];
  const d = u,
    h = s === void 0 ? "Automations" : s,
    p = o === void 0 ? "/automations" : o,
    f = l === void 0 ? m6k : l,
    g = c === void 0 ? "base" : c,
    _ = Qss(null),
    b = Qss(null),
    [y, S] = Vlf(!1),
    [k, w] = Vlf(!1),
    T = Qss(null),
    I = Qss(null);
  let A, P;
  e[2] !== k ? (A = () => {
    if (!k) return;
    const ae = de => {
      T.current !== null && !T.current.contains(de.target) && I.current !== null && !I.current.contains(de.target) && w(!1);
    };
    return document.addEventListener("mousedown", ae), () => document.removeEventListener("mousedown", ae);
  }, P = [k], e[2] = k, e[3] = A, e[4] = P) : (A = e[3], P = e[4]), Klf(A, P);
  let M;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    const ae = _.current,
      de = b.current;
    if (ae === null || de === null) return;
    const ue = () => {
      S(de.scrollWidth > ae.clientWidth);
    };
    ue();
    const pe = new ResizeObserver(ue);
    return pe.observe(ae), () => pe.disconnect();
  }, e[5] = M) : M = e[5];
  let N;
  e[6] !== n || e[7] !== d || e[8] !== r ? (N = [d, n, r], e[6] = n, e[7] = d, e[8] = r, e[9] = N) : N = e[9], Klf(M, N);
  let O;
  e[10] !== g ? (O = () => xbe($t, {
    name: "chevron-right",
    size: g,
    color: "tertiary",
    className: Dpe("ui-automations-breadcrumb__chevron", n6k(), "automations-breadcrumb__chevron")
  }), e[10] = g, e[11] = O) : O = e[11];
  const U = O,
    j = d.length > 0;
  let $;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? ($ = Dpe("ui-automations-breadcrumb", t6k(), "automations-breadcrumb"), e[12] = $) : $ = e[12];
  let H;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (H = Dpe("ui-automations-breadcrumb__measure", l6k(), "automations-breadcrumb__measure"), e[13] = H) : H = e[13];
  let W;
  e[14] !== h ? (W = xbe("span", {
    children: h
  }), e[14] = h, e[15] = W) : W = e[15];
  let z;
  if (e[16] !== g || e[17] !== d) {
    let ae;
    e[19] !== g ? (ae = de => bAn("span", {
      children: [xbe($t, {
        name: "chevron-right",
        size: g,
        color: "tertiary",
        className: Dpe("ui-automations-breadcrumb__chevron-inline", Ylf(), "automations-breadcrumb__chevron-inline")
      }), de.label]
    }, de.href), e[19] = g, e[20] = ae) : ae = e[20], z = d.map(ae), e[16] = g, e[17] = d, e[18] = z;
  } else z = e[18];
  let K;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (K = Dpe("ui-automations-breadcrumb__chevron-inline", Ylf(), "automations-breadcrumb__chevron-inline"), e[21] = K) : K = e[21];
  let G;
  e[22] !== g ? (G = xbe($t, {
    name: "chevron-right",
    size: g,
    color: "tertiary",
    className: K
  }), e[22] = g, e[23] = G) : G = e[23];
  let Y;
  e[24] !== n ? (Y = xbe("span", {
    children: n
  }), e[24] = n, e[25] = Y) : Y = e[25];
  let Q;
  e[26] !== r ? (Q = r !== void 0 && xbe("span", {
    className: Dpe("ui-automations-breadcrumb__suffix", h6k(), "automations-breadcrumb__suffix"),
    children: r
  }), e[26] = r, e[27] = Q) : Q = e[27];
  let X;
  e[28] !== W || e[29] !== z || e[30] !== G || e[31] !== Y || e[32] !== Q ? (X = bAn("div", {
    ref: b,
    className: H,
    "aria-hidden": !0,
    children: [W, z, G, Y, Q]
  }), e[28] = W, e[29] = z, e[30] = G, e[31] = Y, e[32] = Q, e[33] = X) : X = e[33];
  let ee;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (ee = Dpe("ui-automations-breadcrumb__root", d6k(), "automations-breadcrumb__root"), e[34] = ee) : ee = e[34];
  let te;
  e[35] !== f || e[36] !== a || e[37] !== p || e[38] !== h ? (te = xbe(f, {
    href: p,
    className: ee,
    onClick: a,
    children: h
  }), e[35] = f, e[36] = a, e[37] = p, e[38] = h, e[39] = te) : te = e[39];
  let ie;
  e[40] !== f || e[41] !== U || e[42] !== y || e[43] !== k || e[44] !== j || e[45] !== d ? (ie = y && j ? bAn(JOk, {
    children: [U(), bAn("div", {
      className: Dpe("ui-automations-breadcrumb__group", a6k(), "automations-breadcrumb__group"),
      children: [xbe("button", {
        ref: I,
        type: "button",
        onClick: () => w(f6k),
        className: Dpe("ui-automations-button-reset", [e6k(), o6k()], "automations-button-reset automations-breadcrumb__ellipsis"),
        "aria-label": "Show hidden breadcrumb items",
        "aria-expanded": k,
        children: "..."
      }), k && xbe("div", {
        ref: T,
        className: Dpe("ui-automations-breadcrumb__dropdown", r6k(), "automations-breadcrumb__dropdown"),
        children: d.map(ae => xbe(f, {
          href: ae.href,
          onClick: de => {
            w(!1), ae.onClick?.(de);
          },
          className: Dpe("ui-automations-breadcrumb__dropdown-item", s6k(), "automations-breadcrumb__dropdown-item"),
          children: ae.label
        }, ae.href))
      })]
    })]
  }) : d.map(ae => bAn("span", {
    className: Dpe("ui-automations-breadcrumb__parent", c6k(), "automations-breadcrumb__parent"),
    children: [U(), xbe(f, {
      href: ae.href,
      onClick: ae.onClick,
      className: Dpe("ui-automations-breadcrumb__parent-link", u6k(), "automations-breadcrumb__parent-link"),
      children: ae.label
    })]
  }, ae.href)), e[40] = f, e[41] = U, e[42] = y, e[43] = k, e[44] = j, e[45] = d, e[46] = ie) : ie = e[46];
  let re;
  e[47] !== U ? (re = U(), e[47] = U, e[48] = re) : re = e[48];
  let se;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (se = Dpe("ui-automations-breadcrumb__current", i6k(), "automations-breadcrumb__current"), e[49] = se) : se = e[49];
  let oe;
  e[50] !== n ? (oe = xbe("span", {
    className: se,
    children: n
  }), e[50] = n, e[51] = oe) : oe = e[51];
  let le;
  e[52] !== r ? (le = r !== void 0 && xbe("span", {
    className: Dpe("ui-automations-breadcrumb__suffix-end", p6k(), "automations-breadcrumb__suffix-end"),
    children: r
  }), e[52] = r, e[53] = le) : le = e[53];
  let ce;
  return e[54] !== X || e[55] !== te || e[56] !== ie || e[57] !== re || e[58] !== oe || e[59] !== le ? (ce = bAn("nav", {
    ref: _,
    className: $,
    "aria-label": "Breadcrumb",
    children: [X, te, ie, re, oe, le]
  }), e[54] = X, e[55] = te, e[56] = ie, e[57] = re, e[58] = oe, e[59] = le, e[60] = ce) : ce = e[60], ce;
}
function f6k(t) {
  return !t;
}