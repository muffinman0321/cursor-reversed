function OSC(t) {
  const e = NSC(40),
    {
      open: n,
      onOpenChange: i,
      onConnectGithub: r,
      title: s,
      description: o,
      repoUrl: a,
      connectLabel: l,
      kind: c,
      repoAccessByline: u,
      onLearnMore: d
    } = t,
    h = s === void 0 ? it_ : s,
    p = o === void 0 ? rt_ : o,
    f = l === void 0 ? "Connect GitHub" : l,
    g = c === void 0 ? "connect_account" : c,
    _ = u === void 0 ? "grant" : u,
    [b, y] = LSC(!1),
    S = g === "grant_repo_access",
    k = g === "upgrade";
  let w;
  e[0] !== b || e[1] !== r ? (w = async () => {
    b || (y(!0), await r());
  }, e[0] = b, e[1] = r, e[2] = w) : w = e[2];
  const T = w,
    I = S ? null : p;
  let A;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (A = Z$(xr.Close, {}), e[3] = A) : A = e[3];
  let P;
  e[4] !== S || e[5] !== k ? (P = k ? null : Z$("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-ehausa glass-t9g0qb glass-1xpa7k glass-20eq2h glass-1uhho1l",
    children: S ? Z$("span", {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-b4o5u8 glass-1lih8cq glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1pkpdue glass-1nqczng",
      children: Z$($t, {
        "aria-hidden": !0,
        name: "github",
        size: "2xl"
      })
    }) : Stn(zmc, {
      children: [Z$("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-b4o5u8 glass-1lih8cq glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1pkpdue glass-1nqczng",
        children: Z$($t, {
          "aria-hidden": !0,
          name: "github",
          size: "2xl"
        })
      }), Z$("span", {
        "aria-hidden": !0,
        className: "glass-1n2onr6 glass-1lliihq glass-2lah0s glass-ig3iin glass-2tmxiw glass-6ikm8r glass-10wlt62 glass-42xqd7 glass-1ooh4ga",
        children: Z$("span", {
          className: "glass-10l6tqk glass-13vifvy glass-u96u03 glass-78zum5 glass-6s0dn4 glass-ezivpi glass-1kezq5f glass-1aquc0h glass-jmw2sy glass-1esw782 glass-a4qsjk",
          children: [0, 1].map(FSC)
        })
      }), Z$("span", {
        className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-b4o5u8 glass-1lih8cq glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1pkpdue glass-1nqczng",
        children: Z$($t, {
          "aria-hidden": !0,
          name: "cursor-logo",
          size: "2xl",
          variant: "filled"
        })
      })]
    })
  }), e[4] = S, e[5] = k, e[6] = P) : P = e[6];
  let M;
  e[7] !== h ? (M = Z$(Jt, {
    as: "h2",
    color: "primary",
    rootStyle: gPt.title,
    size: "2xl",
    children: h
  }), e[7] = h, e[8] = M) : M = e[8];
  let N;
  e[9] !== S || e[10] !== _ || e[11] !== a || e[12] !== I ? (N = S && a ? Z$(Jt, {
    as: "p",
    color: "secondary",
    rootStyle: gPt.subtitle,
    size: "lg",
    children: _ === "connect" ? Stn(zmc, {
      children: ["Cloud agents work from a clone of", " ", Z$(Jt, {
        as: "span",
        color: "primary",
        size: "lg",
        weight: "medium",
        children: h4v(a)
      }), " ", "in a secure, isolated sandbox. Connect to get started."]
    }) : Stn(zmc, {
      children: ["Cursor does not yet have access to the", " ", Z$(Jt, {
        as: "span",
        color: "primary",
        size: "lg",
        weight: "medium",
        children: h4v(a)
      }), " ", "repository."]
    })
  }) : Z$(Jt, {
    as: "p",
    color: "secondary",
    rootStyle: gPt.subtitle,
    size: "lg",
    children: I
  }), e[9] = S, e[10] = _, e[11] = a, e[12] = I, e[13] = N) : N = e[13];
  let O;
  e[14] !== d ? (O = d ? Z$(Fn, {
    tone: "accent",
    frame: "content",
    onClick: d,
    rootStyle: gPt.learnMore,
    size: "sm",
    variant: "text",
    children: "Learn more"
  }) : null, e[14] = d, e[15] = O) : O = e[15];
  let U;
  e[16] !== N || e[17] !== O || e[18] !== M ? (U = Stn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-13ly8rp glass-1xpa7k glass-1xlntvz glass-1uhho1l glass-2b8uid",
    children: [M, N, O]
  }), e[16] = N, e[17] = O, e[18] = M, e[19] = U) : U = e[19];
  let j;
  e[20] !== U || e[21] !== P ? (j = Stn(xr.Content, {
    rootStyle: gPt.content,
    children: [P, U]
  }), e[20] = U, e[21] = P, e[22] = j) : j = e[22];
  let $;
  e[23] !== T ? ($ = () => {
    T();
  }, e[23] = T, e[24] = $) : $ = e[24];
  let H;
  e[25] !== b || e[26] !== k ? (H = b ? Z$(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "sm",
    variant: "ring"
  }) : Z$($t, {
    "aria-hidden": !0,
    name: k ? "link-external" : "github",
    size: "base"
  }), e[25] = b, e[26] = k, e[27] = H) : H = e[27];
  const W = b ? k ? "Opening Cursor..." : "Opening GitHub..." : f;
  let z;
  e[28] !== b || e[29] !== $ || e[30] !== H || e[31] !== W ? (z = Z$("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-13a6bvl glass-1oot3zn glass-9f619 glass-exx8yu glass-jniwn5 glass-1psz5dr glass-gz2kjz glass-972fbf glass-1ejq31n glass-1b4hy2t",
    children: Z$(yw, {
      buttonSize: "xl",
      iconSize: "sm",
      children: Stn(Fn, {
        tone: "monochrome",
        disabled: b,
        onClick: $,
        rootStyle: gPt.connect,
        size: "xl",
        variant: "primary",
        children: [H, W]
      })
    })
  }), e[28] = b, e[29] = $, e[30] = H, e[31] = W, e[32] = z) : z = e[32];
  let K;
  return e[33] !== g || e[34] !== i || e[35] !== n || e[36] !== j || e[37] !== z || e[38] !== h ? (K = Stn(xr, {
    "aria-label": h,
    "data-kind": g,
    onOpenChange: i,
    open: n,
    rootStylexStyles: gPt.dialog,
    size: "sm",
    children: [A, j, z]
  }), e[33] = g, e[34] = i, e[35] = n, e[36] = j, e[37] = z, e[38] = h, e[39] = K) : K = e[39], K;
}
function FSC(t) {
  return Z$("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-2lah0s",
    children: Array.from({
      length: 8
    }, BSC)
  }, t);
}
function BSC(t, e) {
  return Z$("span", {
    className: "glass-2lah0s glass-tfhva6 glass-2tmxiw glass-1f1oiij glass-1i4c3av glass-bhuhuz"
  }, e);
}
var gPt,
  it_,
  rt_,
  USC = L({
    "github-connect-dialog.react.js"() {
      "use strict";

      E(), Rt(), w2t(), gPt = {
        dialog: {
          kzqmXN: "glass-121pien",
          $$css: !0
        },
        content: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kGNEyG: "glass-6s0dn4",
          $$css: !0
        },
        title: {
          keoZOQ: "glass-dj266r",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          $$css: !0
        },
        subtitle: {
          ks0D6T: "glass-193iq5w",
          keoZOQ: "glass-dj266r",
          k71WvV: "glass-14z9mp",
          k1K539: "glass-at24cr",
          keTefX: "glass-1lziwak",
          kHjlTd: "glass-j0a0fe",
          kE4Cay: "glass-kjl1po",
          $$css: !0
        },
        learnMore: {
          keoZOQ: "glass-vqhhvk",
          $$css: !0
        },
        connect: {
          kOIVth: "glass-ehausa",
          kzqmXN: "glass-h8yej3",
          $$css: !0
        }
      }, it_ = "Connect GitHub to Cursor", rt_ = "Cloud agents work in secure, isolated VMs with a clone of your repo. Connect to get started.";
    }
  });
import { c as jSC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as $SC, useSyncExternalStore as HSC } from "./react-runtime/react/esm-index-production.js";
function st_() {
  for (const t of m5s) t();
}
function WSC(t) {
  return vPt.set(t, (vPt.get(t) ?? 0) + 1), () => {
    const e = (vPt.get(t) ?? 1) - 1;
    return e <= 0 ? (vPt.delete(t), !0) : (vPt.set(t, e), !1);
  };
}
function Vmc(t) {
  if (!FFn.has(t)) return;
  const e = new Set(FFn);
  e.delete(t), FFn = e, st_();
}
function GSC(t) {
  return m5s.add(t), () => {
    m5s.delete(t);
  };
}
function ot_() {
  return FFn;
}
function qSC() {
  vPt.size !== 0 && (FFn = new Set(vPt.keys()), st_());
}
function zSC(t) {
  const e = jSC(6),
    n = HSC(GSC, ot_, ot_);
  let i;
  e[0] !== n || e[1] !== t ? (i = n.has(t), e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s, o;
  return e[3] !== t ? (s = () => {
    const a = WSC(t),
      l = u => {
        (u.metaKey || u.ctrlKey) && !u.shiftKey && !u.altKey && (u.key.toLowerCase() === "n" || u.code === "KeyN") && queueMicrotask(() => Vmc(t));
      },
      c = u => {
        const d = u.target;
        if (!(d instanceof Element)) return;
        const p = (d.closest("button, [role='button']")?.textContent ?? "").replace(/\s+/g, " ").trim();
        /^new chat\b/i.test(p) && queueMicrotask(() => Vmc(t));
      };
    return window.addEventListener("keydown", l, !0), window.addEventListener("click", c, !0), () => {
      window.removeEventListener("keydown", l, !0), window.removeEventListener("click", c, !0), a() && Vmc(t);
    };
  }, o = [t], e[3] = t, e[4] = s, e[5] = o) : (s = e[4], o = e[5]), $SC(s, o), r;
}
var vPt,
  FFn,
  m5s,
  at_ = L({
    "claude-code-import-cta-session.react.js"() {
      "use strict";

      E(), vPt = new Map(), FFn = new Set(), m5s = new Set();
    }
  });
import { c as b8i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as SN, jsxs as _Pt, Fragment as lt_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ct_(t) {
  const e = b8i(7),
    {
      width: n,
      height: i,
      fill: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    display: "block"
  }, e[0] = s) : s = e[0];
  let o;
  e[1] !== r ? (o = SN("path", {
    d: ktn,
    fill: r
  }), e[1] = r, e[2] = o) : o = e[2];
  let a;
  return e[3] !== i || e[4] !== o || e[5] !== n ? (a = SN("svg", {
    "aria-hidden": "true",
    fill: "none",
    height: i,
    preserveAspectRatio: "xMidYMid meet",
    style: s,
    viewBox: f5s,
    width: n,
    xmlns: "http://www.w3.org/2000/svg",
    children: o
  }), e[3] = i, e[4] = o, e[5] = n, e[6] = a) : a = e[6], a;
}
function VSC(t) {
  const e = b8i(15),
    {
      size: n,
      theme: i
    } = t,
    r = Kmc[n],
    s = i === "dark" ? St_ : kt_;
  let o;
  e[0] !== r.wrap ? (o = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    height: r.wrap
  }, e[0] = r.wrap, e[1] = o) : o = e[1];
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    display: "block"
  }, e[2] = a) : a = e[2];
  const l = r.dotsViewBox,
    c = r.dotsW;
  let u;
  if (e[3] !== s || e[4] !== r.dotsCenters) {
    let p;
    e[6] !== s ? (p = (f, g) => SN("circle", {
      cx: f,
      cy: 1.5,
      fill: s[g],
      fillOpacity: wt_[g],
      r: 1
    }, f), e[6] = s, e[7] = p) : p = e[7], u = r.dotsCenters.map(p), e[3] = s, e[4] = r.dotsCenters, e[5] = u;
  } else u = e[5];
  let d;
  e[8] !== r.dotsViewBox || e[9] !== r.dotsW || e[10] !== u ? (d = SN("svg", {
    "aria-hidden": "true",
    fill: "none",
    height: 3,
    style: a,
    viewBox: l,
    width: c,
    xmlns: "http://www.w3.org/2000/svg",
    children: u
  }), e[8] = r.dotsViewBox, e[9] = r.dotsW, e[10] = u, e[11] = d) : d = e[11];
  let h;
  return e[12] !== o || e[13] !== d ? (h = SN("div", {
    style: o,
    children: d
  }), e[12] = o, e[13] = d, e[14] = h) : h = e[14], h;
}
function KSC(t) {
  const e = b8i(18),
    {
      width: n,
      height: i,
      theme: r
    } = t,
    s = `claudeImportClaudeTileStroke-${r}-${n}`,
    o = r === "light",
    a = o ? S8i : k8i,
    l = o ? ht_ : dt_;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    display: "block",
    overflow: "visible"
  }, e[0] = c) : c = e[0];
  let u;
  e[1] !== a ? (u = SN("path", {
    d: ktn,
    fill: a
  }), e[1] = a, e[2] = u) : u = e[2];
  let d;
  e[3] !== o || e[4] !== s ? (d = o ? SN("path", {
    d: ktn,
    stroke: mt_,
    strokeWidth: .75
  }) : SN("path", {
    d: ktn,
    stroke: `url(#${s})`,
    strokeOpacity: 1,
    strokeWidth: .75
  }), e[3] = o, e[4] = s, e[5] = d) : d = e[5];
  let h;
  e[6] !== l ? (h = SN("image", {
    height: y8i.h,
    href: l,
    preserveAspectRatio: "xMidYMid meet",
    width: y8i.w,
    x: y8i.x,
    y: y8i.y
  }), e[6] = l, e[7] = h) : h = e[7];
  let p;
  e[8] !== o || e[9] !== s ? (p = !o && SN("defs", {
    children: _Pt("linearGradient", {
      gradientUnits: "userSpaceOnUse",
      id: s,
      x1: "0.073442",
      x2: "27.5254",
      y1: "16.258",
      y2: "14.7234",
      children: [SN("stop", {
        stopColor: S8i,
        stopOpacity: .02
      }), SN("stop", {
        offset: "1",
        stopColor: "#C4896A",
        stopOpacity: .5
      })]
    })
  }), e[8] = o, e[9] = s, e[10] = p) : p = e[10];
  let f;
  return e[11] !== i || e[12] !== u || e[13] !== d || e[14] !== h || e[15] !== p || e[16] !== n ? (f = _Pt("svg", {
    "aria-hidden": "true",
    fill: "none",
    height: i,
    preserveAspectRatio: "xMidYMid meet",
    style: c,
    viewBox: f5s,
    width: n,
    xmlns: "http://www.w3.org/2000/svg",
    children: [u, d, h, p]
  }), e[11] = i, e[12] = u, e[13] = d, e[14] = h, e[15] = p, e[16] = n, e[17] = f) : f = e[17], f;
}
function YSC(t) {
  const e = b8i(20),
    {
      width: n,
      height: i,
      theme: r
    } = t,
    s = `claudeImportCursorTileStroke-${r}-${n}`,
    o = r === "light",
    a = o ? Ymc : k8i,
    l = o ? ft_ : gt_;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    display: "block",
    overflow: "visible"
  }, e[0] = c) : c = e[0];
  let u;
  e[1] !== a ? (u = SN("path", {
    d: ktn,
    fill: a
  }), e[1] = a, e[2] = u) : u = e[2];
  const d = `url(#${s})`,
    h = o ? .5 : 1;
  let p;
  e[3] !== d || e[4] !== h ? (p = SN("path", {
    d: ktn,
    stroke: d,
    strokeOpacity: h,
    strokeWidth: .75
  }), e[3] = d, e[4] = h, e[5] = p) : p = e[5];
  let f;
  e[6] !== l ? (f = SN("path", {
    d: pt_,
    fill: l
  }), e[6] = l, e[7] = f) : f = e[7];
  let g;
  e[8] !== o ? (g = o ? _Pt(lt_, {
    children: [SN("stop", {
      stopColor: "#7C818E"
    }), SN("stop", {
      offset: "1",
      stopColor: "#C1C2C3"
    })]
  }) : _Pt(lt_, {
    children: [SN("stop", {
      stopColor: "white",
      stopOpacity: .4
    }), SN("stop", {
      offset: "1",
      stopColor: "white",
      stopOpacity: .02
    })]
  }), e[8] = o, e[9] = g) : g = e[9];
  let _;
  e[10] !== s || e[11] !== g ? (_ = SN("defs", {
    children: SN("linearGradient", {
      gradientUnits: "userSpaceOnUse",
      id: s,
      x1: "0.073442",
      x2: "27.5254",
      y1: "16.258",
      y2: "14.7234",
      children: g
    })
  }), e[10] = s, e[11] = g, e[12] = _) : _ = e[12];
  let b;
  return e[13] !== i || e[14] !== u || e[15] !== p || e[16] !== f || e[17] !== _ || e[18] !== n ? (b = _Pt("svg", {
    "aria-hidden": "true",
    fill: "none",
    height: i,
    preserveAspectRatio: "xMidYMid meet",
    style: c,
    viewBox: f5s,
    width: n,
    xmlns: "http://www.w3.org/2000/svg",
    children: [u, p, f, _]
  }), e[13] = i, e[14] = u, e[15] = p, e[16] = f, e[17] = _, e[18] = n, e[19] = b) : b = e[19], b;
}
function ut_(t) {
  const e = b8i(45),
    {
      size: n
    } = t,
    i = n === void 0 ? "sm" : n,
    s = ure() === "light" ? "light" : "dark",
    o = Kmc[i],
    a = s === "light" ? S8i : k8i,
    l = s === "light" ? Ymc : k8i,
    c = s === "light" ? _t_ : vt_,
    u = s === "light" ? yt_ : bt_;
  let d;
  e[0] !== o.gap ? (d = {
    display: "flex",
    alignItems: "center",
    gap: o.gap
  }, e[0] = o.gap, e[1] = d) : d = e[1];
  const h = d,
    p = QSC,
    f = XSC;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 0
  }, e[2] = g) : g = e[2];
  const _ = g;
  let b;
  e[3] !== o.wrap ? (b = p("rotate(-3deg)", o.wrap), e[3] = o.wrap, e[4] = b) : b = e[4];
  let y;
  e[5] !== c ? (y = f(c), e[5] = c, e[6] = y) : y = e[6];
  let S;
  e[7] !== a || e[8] !== o.tile ? (S = SN(ct_, {
    fill: a,
    height: o.tile,
    width: o.tile
  }), e[7] = a, e[8] = o.tile, e[9] = S) : S = e[9];
  let k;
  e[10] !== y || e[11] !== S ? (k = SN("div", {
    style: y,
    children: S
  }), e[10] = y, e[11] = S, e[12] = k) : k = e[12];
  let w;
  e[13] !== o.tile || e[14] !== s ? (w = SN("div", {
    style: _,
    children: SN(KSC, {
      height: o.tile,
      theme: s,
      width: o.tile
    })
  }), e[13] = o.tile, e[14] = s, e[15] = w) : w = e[15];
  let T;
  e[16] !== b || e[17] !== k || e[18] !== w ? (T = _Pt("div", {
    style: b,
    children: [k, w]
  }), e[16] = b, e[17] = k, e[18] = w, e[19] = T) : T = e[19];
  let I;
  e[20] !== i || e[21] !== s ? (I = SN(VSC, {
    size: i,
    theme: s
  }), e[20] = i, e[21] = s, e[22] = I) : I = e[22];
  let A;
  e[23] !== o.cursorW ? (A = p("rotate(3deg)", o.cursorW), e[23] = o.cursorW, e[24] = A) : A = e[24];
  let P;
  e[25] !== u ? (P = f(u), e[25] = u, e[26] = P) : P = e[26];
  let M;
  e[27] !== l || e[28] !== o.tile ? (M = SN(ct_, {
    fill: l,
    height: o.tile,
    width: o.tile
  }), e[27] = l, e[28] = o.tile, e[29] = M) : M = e[29];
  let N;
  e[30] !== P || e[31] !== M ? (N = SN("div", {
    style: P,
    children: M
  }), e[30] = P, e[31] = M, e[32] = N) : N = e[32];
  let O;
  e[33] !== o.tile || e[34] !== s ? (O = SN("div", {
    style: _,
    children: SN(YSC, {
      height: o.tile,
      theme: s,
      width: o.tile
    })
  }), e[33] = o.tile, e[34] = s, e[35] = O) : O = e[35];
  let U;
  e[36] !== A || e[37] !== N || e[38] !== O ? (U = _Pt("div", {
    style: A,
    children: [N, O]
  }), e[36] = A, e[37] = N, e[38] = O, e[39] = U) : U = e[39];
  let j;
  return e[40] !== h || e[41] !== I || e[42] !== U || e[43] !== T ? (j = _Pt("div", {
    style: h,
    children: [T, I, U]
  }), e[40] = h, e[41] = I, e[42] = U, e[43] = T, e[44] = j) : j = e[44], j;
}
function XSC(t) {
  return {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 0,
    pointerEvents: "none",
    filter: t
  };
}
function QSC(t, e) {
  return {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: e,
    height: e,
    transform: t
  };
}
var dt_,
  ht_,
  Kmc,
  ktn,
  f5s,
  pt_,
  y8i,
  S8i,
  mt_,
  k8i,
  Ymc,
  ft_,
  gt_,
  vt_,
  _t_,
  bt_,
  yt_,
  St_,
  kt_,
  wt_,
  Ct_ = L({
    "claude-code-import-lockup.react.js"() {
      "use strict";

      E(), Yi(), X$(), dt_ = Gp.asBrowserUri("vs/glass/browser/media/claude-code-import-claude-mark.png").toString(!0), ht_ = Gp.asBrowserUri("vs/glass/browser/media/claude-code-import-claude-mark-light.png").toString(!0), Kmc = {
        sm: {
          wrap: 32,
          tile: 30,
          dotsW: 10,
          dotsCenters: [1, 5, 9],
          dotsViewBox: "0 0 10 3",
          gap: 4,
          cursorW: 32,
          cursorH: 32
        },
        md: {
          wrap: 40,
          tile: 36,
          dotsW: 14,
          dotsCenters: [1, 7, 13],
          dotsViewBox: "0 0 14 3",
          gap: 4,
          cursorW: 40,
          cursorH: 40
        }
      }, ktn = "M0.5 8.83333C0.5 4.23096 4.23096 0.5 8.83333 0.5H22.1667C26.769 0.5 30.5 4.23096 30.5 8.83333V22.1667C30.5 26.769 26.769 30.5 22.1667 30.5H8.83333C4.23096 30.5 0.5 26.769 0.5 22.1667V8.83333Z", f5s = "0 0 31 31", pt_ = "M22.2207 11.2871L15.8314 7.58908C15.6263 7.47031 15.3731 7.47031 15.168 7.58908L8.77896 11.2871C8.60648 11.3869 8.5 11.5715 8.5 11.7715L8.5 19.2285C8.5 19.4285 8.60648 19.6131 8.77896 19.7129L15.1683 23.4109C15.3734 23.5297 15.6266 23.5297 15.8317 23.4109L22.221 19.7129C22.3935 19.6131 22.5 19.4285 22.5 19.2285L22.5 11.7715C22.5 11.5715 22.3935 11.3869 22.221 11.2871L22.2207 11.2871ZM21.8194 12.0704L15.6515 22.7801C15.6098 22.8522 15.4997 22.8228 15.4997 22.7392L15.4997 15.7266C15.4997 15.5865 15.425 15.4569 15.3038 15.3865L9.24598 11.8803C9.17399 11.8385 9.20339 11.7282 9.28678 11.7282L21.6226 11.7282C21.7978 11.7282 21.9073 11.9185 21.8197 12.0707L21.8194 12.0707L21.8194 12.0704Z", y8i = {
        x: 7.5,
        y: 7.5,
        w: 16,
        h: 16
      }, S8i = "#D97757", mt_ = "#DC8F77", k8i = "#1A1A1A", Ymc = "var(--cursor-base)", ft_ = "var(--cursor-editor)", gt_ = "#EDECEC", vt_ = "none", _t_ = "drop-shadow(0 0 1.5px rgba(217, 119, 87, 0.28)) drop-shadow(0 0 0.5px rgba(217, 119, 87, 0.21))", bt_ = "none", yt_ = "drop-shadow(0 0 1.5px rgba(0, 0, 0, 0.1)) drop-shadow(0 0 0.5px rgba(0, 0, 0, 0.06))", St_ = [S8i, "#E89274", "#F0A88A"], kt_ = ["#D07050", "#E08A6A", "#F09A7A"], wt_ = [.85, .95, 1];
    }
  });
function ZSC(t) {
  const e = [{
    key: "importClaudeCodeAgents",
    value: t.chatsSelected
  }];
  let n = !1;
  return t.pluginsAlreadyOn || (e.push({
    key: "thirdPartyExtensibilityEnabled",
    value: t.pluginsSelected
  }), n = !0), e.push({
    key: "dismissedClaudeCodeImportCta",
    value: !0
  }), {
    writes: e,
    refreshCursorRules: n
  };
}
var JSC = L({
    "claude-code-import-apply.js"() {
      "use strict";

      E();
    }
  }),
  Tt_,
  Xmc,
  Et_ = L({
    "blob-store.ts"() {
      "use strict";

      E(), TE(), Tt_ = class extends Error {
        constructor(t) {
          super(`Claude Code blob not found: ${av(t)}`), this.name = "ClaudeCodeBlobNotFoundError";
        }
      }, Xmc = class {
        constructor() {
          this.blobsByIdHex = new Map();
        }
        async addBlob(t) {
          const e = await Spe(t);
          return this.blobsByIdHex.set(av(e), new Uint8Array(t)), e;
        }
        async getBlob(t, e) {
          const n = this.blobsByIdHex.get(av(e));
          if (!n) throw new Tt_(e);
          return n;
        }
        hasBlobCached(t) {
          return this.blobsByIdHex.has(av(t));
        }
        snapshotEntries() {
          return Array.from(this.blobsByIdHex.entries()).map(([t, e]) => [t, new Uint8Array(e)]);
        }
      };
    }
  });
function ekC(t) {
  try {
    return JSON.parse(t);
  } catch {
    return t;
  }
}
function It_(t) {
  return Rt_.parse(t);
}
function xt_(t) {
  return t.trim().toLowerCase();
}
function tkC(t) {
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function nkC(t) {
  return typeof t == "string" ? t : t == null ? "" : tkC(t);
}
function At_(t) {
  const e = t.trim();
  return e.length === 0 || e === "No files found";
}
var g5s,
  Rt_,
  Qmc = L({
    "arg-helpers.ts"() {
      "use strict";

      E(), Ng(), g5s = Ge.lazy(() => Ge.union([Ge.string(), Ge.number(), Ge.boolean(), Ge.null(), Ge.array(g5s), Ge.record(Ge.string(), g5s)])), Rt_ = Ge.preprocess(t => {
        if (t === void 0) return null;
        try {
          const e = JSON.stringify(t);
          return e === void 0 ? String(t) : JSON.parse(e);
        } catch {
          return String(t);
        }
      }, g5s.catch(null));
    }
  });
function ikC(t) {
  const e = t.replace(/[^a-zA-Z0-9_-]/g, "_");
  return e.length === 0 ? "unknown" : e.length > Zmc ? e.slice(0, Zmc) : e;
}
function rkC(t, e, n) {
  switch (t.kind) {
    case "text":
      {
        t.text.length > 0 && e.push({
          type: "text",
          text: t.text
        });
        return;
      }
    case "thinking":
      {
        const i = t.signature !== void 0 && t.signature.length > 0 ? t.signature : void 0;
        if (t.thinking.length > 0 || i !== void 0) {
          const r = {
            type: "reasoning",
            text: t.thinking
          };
          i !== void 0 && (r.signature = i), e.push(r);
        }
        return;
      }
    case "tool_use":
      {
        const i = ikC(t.name);
        e.push({
          type: "tool-call",
          toolCallId: t.id,
          toolName: i,
          args: skC(t.input)
        }), t.result ? n.push({
          type: "tool-result",
          toolCallId: t.result.toolUseId,
          toolName: i,
          result: t.result.content,
          ...(t.result.isError ? {
            isError: !0
          } : {})
        }) : n.push({
          type: "tool-result",
          toolCallId: t.id,
          toolName: i,
          result: Pt_,
          isError: !0
        });
        return;
      }
    default:
      okC(t);
  }
}
function skC(t) {
  const e = typeof t == "string" ? ekC(t) : t,
    n = It_(e);
  return n !== null && typeof n == "object" && !Array.isArray(n) ? n : {
    input: n
  };
}
function okC(t) {
  throw new Error(`Unexpected CC block kind: ${JSON.stringify(t)}`);
}
var Pt_,
  Zmc,
  akC = L({
    "prompt-parts.ts"() {
      "use strict";

      E(), Qmc(), Pt_ = "interrupted, no result captured", Zmc = 64;
    }
  });
function Mt_(t) {
  const e = xt_(t);
  return Dt_.has(e) || Nt_.has(e);
}
function lkC(t) {
  const {
    toolName: e,
    sessionId: n,
    recorder: i
  } = t;
  if (i === void 0 || Mt_(e)) return;
  let r;
  try {
    r = i({
      toolName: e,
      sessionId: n
    });
  } catch {
    return;
  }
  Promise.resolve(r).catch(() => {});
}
var Dt_,
  Nt_,
  Lt_ = L({
    "tool-coverage.ts"() {
      "use strict";

      E(), Qmc(), Dt_ = new Set(["bash", "shell", "grep", "rg", "search", "read", "readfile", "read_file", "readfiletool", "write", "edit", "multiedit", "webfetch", "web_fetch", "websearch", "web_search", "glob"]), Nt_ = new Set(["applypatch", "ls", "todowrite", "task"]);
    }
  });
function i1e(...t) {
  for (const e of t) {
    if (e === void 0) continue;
    const n = e.trim();
    if (n.length > 0) return n;
  }
}
function w8i(...t) {
  for (const e of t) if (e !== void 0 && e.length > 0) return e;
}
function wtn(t) {
  if (typeof t == "number" && Number.isFinite(t)) return t;
  if (typeof t == "string") {
    const e = Number(t);
    if (Number.isFinite(e)) return e;
  }
}
var U2,
  bPt,
  Jmc,
  Ot_,
  Ft_,
  Bt_,
  Ut_,
  jt_,
  $t_,
  Ht_,
  Wt_,
  Gt_,
  qt_,
  ckC = L({
    "tool-input-schemas.ts"() {
      "use strict";

      E(), Ng(), U2 = Ge.string().optional(), bPt = Ge.union([Ge.number(), Ge.string()]).optional(), Jmc = Ge.boolean().optional(), Ot_ = Ge.object({
        command: U2
      }).catch(() => ({})), Ft_ = Ge.object({
        pattern: U2,
        path: U2,
        glob: U2,
        output_mode: U2,
        type: U2,
        "-A": bPt,
        "-B": bPt,
        "-C": bPt,
        head_limit: bPt,
        offset: bPt,
        "-i": Jmc,
        multiline: Jmc
      }).catch(() => ({})), Bt_ = Ge.object({
        file_path: U2,
        path: U2,
        target_file: U2,
        offset: bPt,
        limit: bPt
      }).catch(() => ({})), Ut_ = Ge.object({
        file_path: U2,
        path: U2,
        target_file: U2,
        content: U2,
        file_text: U2
      }).catch(() => ({})), jt_ = Ge.object({
        file_path: U2,
        path: U2,
        target_file: U2,
        old_string: U2,
        new_string: U2
      }).catch(() => ({})), $t_ = Ge.object({
        old_string: U2,
        new_string: U2
      }), Ht_ = Ge.object({
        file_path: U2,
        path: U2,
        target_file: U2,
        edits: Ge.array($t_).optional()
      }).catch(() => ({})), Wt_ = Ge.object({
        url: U2
      }).catch(() => ({})), Gt_ = Ge.object({
        query: U2,
        search_term: U2,
        q: U2
      }).catch(() => ({})), qt_ = Ge.object({
        pattern: U2,
        glob_pattern: U2,
        glob: U2,
        path: U2,
        target_directory: U2
      }).catch(() => ({}));
    }
  });
function ukC(t) {
  if (t.result !== void 0) {
    const e = dkC(t, t.result);
    if (e !== void 0) return e;
  }
  return EkC(t);
}
function dkC(t, e) {
  switch (xt_(t.name)) {
    case "bash":
    case "shell":
      return hkC(t, e);
    case "grep":
    case "rg":
    case "search":
      return pkC(t, e);
    case "read":
    case "readfile":
    case "read_file":
    case "readfiletool":
      return bkC(t, e);
    case "write":
      return ykC(t, e);
    case "edit":
      return SkC(t, e);
    case "multiedit":
      return kkC(t, e);
    case "webfetch":
    case "web_fetch":
      return wkC(t, e);
    case "websearch":
    case "web_search":
      return CkC(t, e);
    case "glob":
      return TkC(t, e);
    default:
      return;
  }
}
function hkC(t, e) {
  const n = Ot_.parse(t.input),
    i = i1e(n.command) ?? nkC(t.input),
    r = e.isError ? new Fj({
      result: {
        case: "failure",
        value: new Jfn({
          command: i,
          exitCode: 1,
          stderr: e.content,
          executionTime: 0
        })
      }
    }) : new Fj({
      result: {
        case: "success",
        value: new Ttt({
          command: i,
          exitCode: 0,
          stdout: e.content,
          executionTime: 0
        })
      }
    });
  return new Xm({
    tool: {
      case: "shellToolCall",
      value: new Yse({
        args: new B$e({
          command: i
        }),
        result: r
      })
    }
  });
}
function pkC(t, e) {
  const n = Ft_.parse(t.input),
    i = i1e(n.pattern) ?? "",
    r = i1e(n.path) ?? "",
    s = i1e(n.glob),
    o = i1e(n.output_mode) ?? "content",
    a = wtn(n["-B"]),
    l = wtn(n["-A"]),
    c = wtn(n["-C"]),
    u = i1e(n.type),
    d = wtn(n.head_limit),
    h = wtn(n.offset),
    p = n["-i"],
    f = n.multiline,
    g = new Jbt({
      pattern: i,
      ...(r.length > 0 ? {
        path: r
      } : {}),
      ...(s !== void 0 ? {
        glob: s
      } : {}),
      outputMode: o,
      ...(a !== void 0 ? {
        contextBefore: Math.trunc(a)
      } : {}),
      ...(l !== void 0 ? {
        contextAfter: Math.trunc(l)
      } : {}),
      ...(c !== void 0 ? {
        context: Math.trunc(c)
      } : {}),
      ...(u !== void 0 ? {
        type: u
      } : {}),
      ...(d !== void 0 ? {
        headLimit: Math.trunc(d)
      } : {}),
      ...(h !== void 0 ? {
        offset: Math.trunc(h)
      } : {}),
      ...(p !== void 0 ? {
        caseInsensitive: p
      } : {}),
      ...(f !== void 0 ? {
        multiline: f
      } : {}),
      toolCallId: t.id
    });
  return new Xm({
    tool: {
      case: "grepToolCall",
      value: new a6e({
        args: g,
        result: mkC({
          pattern: i,
          path: r,
          outputMode: o,
          content: e.content,
          isError: e.isError,
          toolName: t.name
        })
      })
    }
  });
}
function mkC(t) {
  if (t.isError) return new o6e({
    result: {
      case: "error",
      value: new asi({
        error: t.content.length > 0 ? t.content : `Tool ${t.toolName} failed`
      })
    }
  });
  const e = At_(t.content) ? [] : t.content.split(`
`).map(r => r.trimEnd()).filter(r => r.length > 0),
    n = t.path.length > 0 ? t.path : "workspace";
  if (t.outputMode === "files_with_matches") return new o6e({
    result: {
      case: "success",
      value: new Pgn({
        pattern: t.pattern,
        path: n,
        outputMode: "files_with_matches",
        workspaceResults: {
          [n]: new eyt({
            result: {
              case: "files",
              value: new qCr({
                files: e,
                totalFiles: e.length,
                clientTruncated: !1,
                ripgrepTruncated: !1
              })
            }
          })
        }
      })
    }
  });
  if (t.outputMode === "count") {
    const r = fkC(e),
      s = r.reduce((o, a) => o + a.count, 0);
    return new o6e({
      result: {
        case: "success",
        value: new Pgn({
          pattern: t.pattern,
          path: n,
          outputMode: "count",
          workspaceResults: {
            [n]: new eyt({
              result: {
                case: "count",
                value: new HUo({
                  counts: r,
                  totalFiles: r.length,
                  totalMatches: s,
                  clientTruncated: !1,
                  ripgrepTruncated: !1
                })
              }
            })
          }
        })
      }
    });
  }
  const i = gkC(e, n);
  return new o6e({
    result: {
      case: "success",
      value: new Pgn({
        pattern: t.pattern,
        path: n,
        outputMode: "content",
        workspaceResults: {
          [n]: new eyt({
            result: {
              case: "content",
              value: new zCr({
                matches: i.matches,
                totalLines: i.totalLines,
                totalMatchedLines: i.totalMatchedLines,
                clientTruncated: !1,
                ripgrepTruncated: !1
              })
            }
          })
        }
      })
    }
  });
}
function fkC(t) {
  return t.map(e => {
    const n = e.lastIndexOf(":"),
      i = n >= 0 ? e.slice(0, n).trim() : e,
      r = n >= 0 ? e.slice(n + 1).trim() : "",
      s = /^\d+$/.test(r) ? Number.parseInt(r, 10) : Number.NaN;
    return new WUo({
      file: i.length > 0 ? i : e,
      count: Number.isFinite(s) ? s : 1
    });
  });
}
function gkC(t, e) {
  const n = new Map();
  let i = 0;
  for (const [r, s] of t.entries()) {
    const o = vkC(s),
      a = o?.file ?? e,
      l = o?.isContextLine ?? !1,
      c = n.get(a) ?? [];
    c.push(new KCr({
      lineNumber: o?.lineNumber ?? r + 1,
      content: o?.content ?? s,
      contentTruncated: !1,
      isContextLine: l
    })), n.set(a, c), l || i++;
  }
  return {
    matches: Array.from(n.entries()).map(([r, s]) => new VCr({
      file: r,
      matches: s
    })),
    totalLines: t.length,
    totalMatchedLines: i
  };
}
function vkC(t) {
  for (const e of Kt_) {
    const n = _kC(t, e);
    if (n !== void 0) return n;
  }
}
function _kC(t, e) {
  let n = t.indexOf(e);
  for (; n >= 0;) {
    const i = t.indexOf(e, n + 1);
    if (i < 0) return;
    const r = t.slice(0, n),
      s = t.slice(n + 1, i);
    if (r.length > 0 && /^\d+$/.test(s)) return {
      file: r,
      lineNumber: Number.parseInt(s, 10),
      content: t.slice(i + 1),
      isContextLine: e === "-"
    };
    n = t.indexOf(e, n + 1);
  }
}
function bkC(t, e) {
  const n = Bt_.parse(t.input),
    i = i1e(n.path, n.file_path, n.target_file) ?? "unknown",
    r = wtn(n.offset),
    s = wtn(n.limit),
    o = new Ngn({
      path: i,
      ...(r !== void 0 ? {
        offset: Math.trunc(r)
      } : {}),
      ...(s !== void 0 ? {
        limit: Math.trunc(s)
      } : {})
    }),
    a = e.isError ? new qke({
      result: {
        case: "error",
        value: new PBt({
          errorMessage: e.content
        })
      }
    }) : new qke({
      result: {
        case: "success",
        value: new lsi({
          output: {
            case: "content",
            value: e.content
          },
          isEmpty: e.content.trim().length === 0,
          exceededLimit: !1,
          totalLines: e.content.length === 0 ? 0 : e.content.split(`
`).length,
          fileSize: e.content.length,
          path: i
        })
      }
    });
  return new Xm({
    tool: {
      case: "readToolCall",
      value: new UAe({
        args: o,
        result: a
      })
    }
  });
}
function ykC(t, e) {
  const n = Ut_.parse(t.input),
    i = i1e(n.path, n.file_path, n.target_file) ?? "unknown",
    r = w8i(n.content, n.file_text) ?? "",
    s = new Ltt({
      path: i,
      ...(r.length > 0 ? {
        streamContent: r
      } : {})
    }),
    o = e.isError ? new dZ({
      result: {
        case: "error",
        value: new $$e({
          path: i,
          error: e.content.length > 0 ? e.content : `Tool ${t.name} failed`
        })
      }
    }) : new dZ({
      result: {
        case: "success",
        value: new Ott({
          path: i,
          afterFullFileContent: r,
          ...(e.content.length > 0 ? {
            message: e.content
          } : {})
        })
      }
    });
  return new Xm({
    tool: {
      case: "editToolCall",
      value: new Lte({
        args: s,
        result: o
      })
    }
  });
}
function SkC(t, e) {
  const n = jt_.parse(t.input),
    i = i1e(n.path, n.file_path, n.target_file) ?? "unknown";
  return zt_(t, e, i, [{
    oldString: w8i(n.old_string) ?? "",
    newString: w8i(n.new_string) ?? ""
  }]);
}
function kkC(t, e) {
  const n = Ht_.parse(t.input),
    i = i1e(n.path, n.file_path, n.target_file) ?? "unknown",
    r = (n.edits ?? []).map(s => ({
      oldString: w8i(s.old_string) ?? "",
      newString: w8i(s.new_string) ?? ""
    })).filter(s => s.oldString.length > 0 || s.newString.length > 0);
  return zt_(t, e, i, r);
}