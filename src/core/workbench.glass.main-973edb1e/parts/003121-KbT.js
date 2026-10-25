function KbT(t, e, n, i) {
  const r = l => {
      if (!(l instanceof Element)) return;
      const c = l.closest("a");
      if (!c || !t.contains(c)) return;
      const u = c.getAttribute("data-href") || c.getAttribute("href");
      if (!u) return;
      let d;
      try {
        d = st.parse(u);
      } catch {
        return;
      }
      const h = d.scheme === Mt.data || e(d);
      return {
        href: u,
        uri: d,
        trusted: h
      };
    },
    s = async (l, c, u, d) => {
      if (i?.({
        href: l,
        uri: c,
        ownerDocument: t.ownerDocument
      })) return;
      const h = !d && n.interceptsPullRequestHref(l);
      await ySc({
        dialogService: n.dialogService,
        forceExternal: d,
        href: l,
        isHandledByGlass: h,
        isTrusted: u,
        openerService: n.openerService,
        uri: c
      });
    },
    o = l => {
      if (l.button !== 0 && l.button !== 1) return;
      const c = r(l.target);
      if (!c) return;
      l.preventDefault(), l.stopImmediatePropagation();
      const u = l.button === 1 || (vr ? l.metaKey : l.ctrlKey);
      s(c.href, c.uri, c.trusted, u);
    },
    a = l => {
      if (l.key !== "Enter" && l.key !== " ") return;
      const c = r(l.target);
      c && (l.preventDefault(), l.stopImmediatePropagation(), s(c.href, c.uri, c.trusted, !1));
    };
  return t.addEventListener("click", o, !0), t.addEventListener("auxclick", o, !0), t.addEventListener("keydown", a, !0), () => {
    t.removeEventListener("click", o, !0), t.removeEventListener("auxclick", o, !0), t.removeEventListener("keydown", a, !0);
  };
}
function YbT(t, e, n) {
  if (e == null) return n;
  const i = t.querySelector('[data-component="glass-markdown-description-markdown"]');
  if (!i) return n;
  const r = getComputedStyle(i),
    s = r.lineHeight;
  let o;
  if (s === "normal") {
    const a = parseFloat(r.fontSize);
    o = Number.isFinite(a) ? a * 1.45 : void 0;
  } else {
    const a = parseFloat(s);
    o = Number.isFinite(a) && a > 0 ? a : void 0;
  }
  return o === void 0 ? n : Math.ceil(e * o);
}
function yAc({
  bodyVariant: t = "inline",
  className: e,
  cleanOptions: n,
  clamp: i = !0,
  collapseStyle: r = "fade",
  content: s,
  isTrusted: o = !1,
  markdownClassName: a,
  maxHeight: l = e5_,
  maxCollapsedLines: c,
  moreLabel: u = "More",
  lessLabel: d = "Less",
  onContextMenu: h,
  onCollapse: p,
  remoteImageIsAllowed: f,
  confirmUntrustedLinkClicks: g,
  interceptLinkOpen: _,
  lineBreaks: b = !1,
  supportHtml: y = !0,
  toggleAlign: S = "start",
  toggleClassName: k
}) {
  const w = ure(),
    [T, I] = _Ac(!1),
    [A, P] = _Ac(!1),
    [M, N] = _Ac(() => c != null ? Math.ceil(c * 24) : l),
    O = lHi(null),
    U = lHi(void 0),
    j = lHi(!1),
    $ = HbT(() => Z6_(s, n), [n, s]),
    H = dUs(() => {
      T && p?.(), I(ce => !ce);
    }, [T, p]),
    W = dUs(ce => {
      if (r !== "fade" || !A || T) return;
      const ae = ce.target;
      !(ae instanceof Element) || ae.closest('[data-component="glass-markdown-description-toggle"]') || ae.closest("a") || ae.closest("summary") || ae.closest('button, input, textarea, select, [role="button"], [role="link"]') || (typeof window.getSelection == "function" ? window.getSelection() : null)?.toString().trim() || H();
    }, [r, T, H, A]),
    z = dUs(() => {
      if (!i) {
        P(!1);
        return;
      }
      const ce = O.current;
      if (!ce || !$) {
        P(!1);
        return;
      }
      const de = YbT(ce, c ?? (r === "ellipsis" ? 2 : void 0), l);
      if (N(de), r === "ellipsis") {
        const ue = ce.querySelector('[data-component="glass-markdown-description-markdown"]');
        if (!ue || !(ue instanceof HTMLElement)) {
          P(!1);
          return;
        }
        ue.dataset.ellipsisMeasuring = "true", ue.offsetHeight;
        const pe = ue.scrollHeight;
        delete ue.dataset.ellipsisMeasuring, P(pe > de + 1);
        return;
      }
      P(ce.scrollHeight > de);
    }, [i, $, r, c, l]),
    K = dUs(() => {
      if (z(), j.current) return;
      const ce = U.current ??= new ei();
      ce.value = H1(() => {
        z();
      });
    }, [z]);
  if (UbT({
    cleanContent: $,
    collapseStyle: r,
    maxCollapsedLines: c,
    maxHeight: l,
    onReset: () => {
      I(!1), P(!1), N(l);
    }
  }), Q6_(() => {
    z();
  }, [$, T, z]), X6_(() => {
    const ce = O.current;
    if (!ce) return;
    const ae = new ResizeObserver(() => z());
    return ae.observe(ce), () => ae.disconnect();
  }, [$, z]), X6_(() => {
    j.current && (U.current = new ei(), j.current = !1);
    const ce = U.current ??= new ei();
    return () => {
      j.current = !0, ce.dispose(), U.current === ce && (U.current = void 0);
    };
  }, []), !$) return null;
  const G = r === "ellipsis" && A && !T,
    Y = r !== "ellipsis" || T || !A,
    Q = r === "fade" && A && !T && S === "end",
    X = A && (T || S === "start") && !G,
    ee = r === "ellipsis" ? {
      "--glass-md-collapsed-lines": String(c ?? 2)
    } : void 0,
    te = tDt(qbT, {
      bodyVariant: t,
      className: a ?? "",
      confirmUntrustedLinkClicks: g,
      content: $,
      ellipsisTruncated: G,
      interceptLinkOpen: _,
      isTrusted: o,
      lineBreaks: b,
      onRenderComplete: K,
      remoteImageIsAllowed: f,
      supportHtml: y
    }, $),
    ie = !i || T || r === "ellipsis" ? void 0 : {
      maxHeight: `${M}px`
    },
    re = FBn(bAc, {
      children: [FBn("div", {
        ...{
          0: {
            className: "glass-78zum5 glass-1q0g3np glass-uk3077 glass-ozqiw3 glass-11twubx glass-h8yej3 glass-euugli"
          },
          1: {
            className: "glass-1q0g3np glass-uk3077 glass-ozqiw3 glass-11twubx glass-h8yej3 glass-euugli glass-jp7ctv"
          }
        }[!!Y << 0],
        style: r === "ellipsis" ? ee : void 0,
        children: [te, G ? tDt(Fn, {
          className: k,
          "data-component": "glass-markdown-description-toggle",
          frame: "content",
          onClick: H,
          rootStyle: [I3e.toggleBase, I3e.toggleSurface, w === "light" && I3e.toggleOutlineLight, I3e.toggleEllipsisTail],
          size: "sm",
          variant: "ghost",
          children: u
        }) : null]
      }), r === "fade" && A && !T ? FBn(bAc, {
        children: [tDt("div", {
          className: "glass-1s85apg",
          "aria-hidden": !0
        }), tDt("button", {
          className: "glass-1s85apg",
          type: "button",
          "aria-hidden": Q ? !0 : void 0,
          "aria-label": Q ? void 0 : u,
          onClick: H,
          tabIndex: -1
        })]
      }) : null]
    }),
    se = {
      0: {
        className: "glass-b3r6kr glass-euugli glass-1n2onr6 glass-h8yej3"
      },
      4: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-7ab17h glass-1rea2x4"
      },
      2: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-b3r6kr"
      },
      6: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-7ab17h glass-b3r6kr"
      },
      1: {
        className: "glass-b3r6kr glass-euugli glass-1n2onr6 glass-h8yej3 glass-v4q4vn glass-il1axv glass-1890hsu glass-1qsw9wy glass-16fucec glass-1vluf5 glass-3b2oae"
      },
      5: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-7ab17h glass-1rea2x4 glass-v4q4vn glass-il1axv glass-1890hsu glass-1qsw9wy glass-16fucec glass-1vluf5 glass-3b2oae"
      },
      3: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-b3r6kr glass-v4q4vn glass-il1axv glass-1890hsu glass-1qsw9wy glass-16fucec glass-1vluf5 glass-3b2oae"
      },
      7: {
        className: "glass-euugli glass-1n2onr6 glass-h8yej3 glass-7ab17h glass-b3r6kr glass-v4q4vn glass-il1axv glass-1890hsu glass-1qsw9wy glass-16fucec glass-1vluf5 glass-3b2oae"
      }
    }[!!T << 2 | (r === "ellipsis" && !T) << 1 | !!(r === "fade" && A && !T) << 0],
    oe = tDt("div", {
      ...se,
      ref: O,
      style: {
        ...se.style,
        ...ie
      },
      children: re
    }),
    le = {
      className: "glass-78zum5 glass-dt5ytf glass-ehausa glass-euugli glass-h8yej3 glass-ho20lz glass-1sfjext glass-12l7xih glass-1a1mit glass-ve0i1x glass-1kigxbn glass-jxtq1z glass-y08xmy"
    };
  return FBn("div", {
    ...le,
    className: hUs("glass-markdown-description", le.className, e),
    "data-collapse-style": r,
    "data-toggle-align": S === "end" ? "end" : void 0,
    onContextMenu: h,
    children: [r === "fade" ? FBn("div", {
      ...{
        0: {
          className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-11twubx glass-h8yej3 glass-euugli"
        },
        1: {
          className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-11twubx glass-h8yej3 glass-euugli glass-1ypdohk"
        }
      }[!!(A && !T) << 0],
      onClick: W,
      children: [oe, Q ? tDt(Fn, {
        className: k,
        "data-component": "glass-markdown-description-toggle",
        frame: "content",
        onClick: H,
        rootStyle: [I3e.toggleBase, I3e.toggleSurface, w === "light" && I3e.toggleOutlineLight, I3e.toggleOverlay],
        size: "sm",
        variant: "ghost",
        children: u
      }) : null]
    }) : oe, X ? tDt(Fn, {
      align: S === "start" ? "left" : "center",
      className: k,
      "data-component": "glass-markdown-description-toggle",
      frame: "content",
      onClick: H,
      rootStyle: [I3e.toggleBase, I3e.toggleSurface, w === "light" && I3e.toggleOutlineLight],
      size: "sm",
      variant: "ghost",
      children: T ? d : u
    }) : null]
  });
}
var I3e,
  e5_,
  nDt = L({
    "glass-markdown-description.react.js"() {
      "use strict";

      E(), EL(), Rt(), CR(), Ve(), Yi(), Ri(), Sn(), Coe(), kt(), qkv(), X$(), H6_(), Yn(), Bb(), EbT(), SSc(), ObT(), jbT(), I3e = {
        toggleBase: {
          kSGwAc: "glass-kh2ocl",
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        toggleSurface: {
          kWkggS: "glass-jbqb8w glass-1y6hg4 glass-1yel33n glass-thri8c glass-vnmomv",
          kMwMTN: "glass-4b2ntj glass-1abnqxm glass-h8g02v glass-10ruuf1 glass-1khf1bh",
          kjBf7l: "glass-14ytart glass-cewxcj glass-12il65r glass-1c26fn9 glass-cjup29 glass-1725o6r",
          $$css: !0
        },
        toggleOutlineLight: {
          kjBf7l: "glass-1uczgqu glass-9ymhp5 glass-l2fy3m glass-1lvadea glass-tn71jd glass-1725o6r",
          $$css: !0
        },
        toggleEllipsisTail: {
          kmuXW: "glass-2lah0s",
          kSGwAc: "glass-pvyfi4",
          kzqmXN: "glass-14atkfc",
          ks0D6T: "glass-1y8h3ww",
          kjj79g: "glass-13a6bvl",
          $$css: !0
        },
        toggleOverlay: {
          kSGwAc: "glass-pvyfi4",
          kzqmXN: "glass-14atkfc",
          ks0D6T: "glass-1nreztq",
          kjj79g: "glass-13a6bvl",
          k71WvV: "glass-4so5ww",
          kfzvcC: "glass-67bb7w",
          kMzoRj: "glass-c342km",
          ksu8eU: "glass-ng3xce",
          kVAM5u: "glass-1r7ld26",
          $$css: !0
        }
      }, e5_ = 300;
    }
  });
function uHi(t) {
  if (t.scheme.toLowerCase() !== "https") return !1;
  const e = t.authority.toLowerCase(),
    n = e.includes("@") ? e.slice(e.indexOf("@") + 1) : e,
    i = n.includes(":") ? n.slice(0, n.indexOf(":")) : n;
  return i.length === 0 ? !1 : t5_.some(r => i === r || i.endsWith(`.${r}`));
}
var t5_,
  SAc = L({
    "pr-comment-image-trust.js"() {
      "use strict";

      E(), t5_ = ["githubusercontent.com", "cursor.com", "graphite.com", "graphite.dev"];
    }
  });
function XbT(t) {
  return Z6_(t, wAc);
}
function QbT(t) {
  return t.replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&apos;/gi, "'").replace(/&#0*39;/g, "'").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&");
}
function dHi(t, e) {
  const n = e.exec(t);
  if (!n) return;
  const i = n[1] ?? n[2] ?? n[3];
  return i === void 0 ? void 0 : QbT(i);
}
function n5_(t) {
  const e = t?.trim();
  if (!e) return;
  const n = URL.parse(e);
  if (!(n === null || n.protocol !== "https:") && !a5_.test(e)) return e;
}
function ZbT(t) {
  return t.replace(/\s+/g, " ").trim().replace(/[[\]\\]/g, "\\$&");
}
function JbT(t) {
  const e = [],
    n = dHi(t, h5_)?.trim(),
    i = dHi(t, p5_)?.trim();
  return n && /^\d+$/.test(n) && e.push(`width=${n}`), i && /^\d+$/.test(i) && e.push(`height=${i}`), e.length > 0 ? `|${e.join(",")}` : "";
}
function kAc(t) {
  const e = l5_.exec(t);
  if (!e) return t;
  const n = e[0],
    i = n5_(dHi(n, u5_));
  if (!i) return t;
  const s = `![${ZbT(dHi(n, d5_) ?? "")}](${i}${JbT(n)})`,
    o = c5_.exec(t),
    a = o ? n5_(dHi(o[0], m5_)) : void 0;
  return a ? `[${s}](${a})` : s;
}
function eyT(t) {
  return t.includes("<") ? t.replace(i5_, kAc).replace(r5_, kAc).replace(s5_, kAc) : t;
}
function tyT(t) {
  if (!t || !t.includes("<")) return t;
  const e = t.split(`
`),
    n = [];
  let i = [],
    r;
  const s = () => {
    i.length !== 0 && (n.push(eyT(i.join(`
`))), i = []);
  };
  for (const o of e) {
    const a = o.match(o5_);
    if (a) {
      const l = a[1],
        c = l[0];
      r?.marker === c && l.length >= r.length ? r = void 0 : r || (r = {
        marker: c,
        length: l.length
      }), s(), n.push(o);
      continue;
    }
    if (r) {
      n.push(o);
      continue;
    }
    i.push(o);
  }
  return s(), n.join(`
`);
}
var wAc,
  pUs,
  i5_,
  r5_,
  s5_,
  o5_,
  a5_,
  l5_,
  c5_,
  u5_,
  d5_,
  h5_,
  p5_,
  m5_,
  f5_ = L({
    "pr-tab-description-cleaning.js"() {
      "use strict";

      E(), nDt(), SAc(), wAc = {
        stripHtmlComments: !0
      }, pUs = uHi, i5_ = /<a\b[^>]*>\s*(?:<picture\b[^>]*>[\s\S]*?<\/picture>|<img\b[^>]*\/?>)\s*<\/a>/gi, r5_ = /<picture\b[^>]*>[\s\S]*?<\/picture>/gi, s5_ = /<img\b[^>]*\/?>/gi, o5_ = /^\s*(`{3,}|~{3,})/, a5_ = /[\s()<>"'`\\]/, l5_ = /<img\b[^>]*\/?>/i, c5_ = /^<a\b[^>]*>/i, u5_ = /(?<![\w-])src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i, d5_ = /(?<![\w-])alt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i, h5_ = /(?<![\w-])width\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i, p5_ = /(?<![\w-])height\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i, m5_ = /(?<![\w-])href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i;
    }
  });
import { c as nyT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as iyT } from "./react-runtime/react/esm-index-production.js";
import { jsx as wXe, jsxs as mUs, Fragment as g5_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ryT(t, e) {
  return t instanceof e.Element;
}
function v5_(t, e) {
  return t instanceof e.Node;
}
function _5_(t, e) {
  return ryT(t, e) ? t : v5_(t, e) ? t.parentElement : null;
}
function syT(t, e, n) {
  const r = _5_(t, e)?.closest("a");
  if (!r || !n.contains(r)) return;
  const s = r.getAttribute("data-href") || r.getAttribute("href");
  if (s) try {
    return {
      href: s,
      uri: st.parse(s)
    };
  } catch {
    return;
  }
}
function oyT(t, e) {
  return t.writeText(e);
}
function ayT(t, e, n) {
  const i = t.getSelection();
  if (!i || i.rangeCount === 0) return "";
  const r = i.toString().trim();
  if (!r) return "";
  const s = i.getRangeAt(0),
    a = _5_(n, t)?.closest("a") ?? (v5_(n, t) ? n : null);
  return e.contains(s.commonAncestorContainer) && a !== null && s.intersectsNode(a) ? r : "";
}
function CAc(t) {
  const e = nyT(38);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      interceptLinkOpen: i,
      linkIsTrusted: r
    } = n,
    s = r === void 0 ? pUs : r,
    o = Qe(Pye),
    a = Qe(Sb),
    l = Qe(xYe),
    c = Qe(eb),
    u = $6_(),
    [d, h] = iyT(null);
  let p;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = z => {
    const K = z.currentTarget.querySelector(".glass-markdown-description__markdown"),
      G = K?.ownerDocument.defaultView;
    if (!K || !G) return;
    const Y = ayT(G, K, z.target);
    if (Y) {
      z.preventDefault(), z.stopPropagation(), h({
        kind: "selection",
        point: {
          x: z.clientX,
          y: z.clientY
        },
        selectedText: Y,
        selectionContainer: K,
        targetWindow: G
      });
      return;
    }
    const Q = syT(z.target, G, K);
    Q && (z.preventDefault(), z.stopPropagation(), h({
      kind: "link",
      href: Q.href,
      ownerDocument: K.ownerDocument,
      point: {
        x: z.clientX,
        y: z.clientY
      },
      uri: Q.uri
    }));
  }, e[2] = p) : p = e[2];
  const f = p;
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = z => {
    z || h(null);
  }, e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== a || e[5] !== d ? (b = () => {
    d?.kind === "selection" && oyT(a, d.selectedText);
  }, e[4] = a, e[5] = d, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] !== d ? (S = () => {
    if (d?.kind !== "selection") return;
    const z = d.targetWindow.getSelection();
    if (!z) return;
    const K = d.targetWindow.document.createRange();
    K.selectNodeContents(d.selectionContainer), z.removeAllRanges(), z.addRange(K);
  }, e[7] = d, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] !== d || e[10] !== c ? (w = () => {
    d?.kind === "selection" && c.open(st.parse(`https://www.google.com/search?q=${encodeURIComponent(d.selectedText)}`), {
      openExternal: !0
    });
  }, e[9] = d, e[10] = c, e[11] = w) : w = e[11];
  const T = w;
  let I;
  e[12] !== l || e[13] !== i || e[14] !== u || e[15] !== s || e[16] !== d || e[17] !== c ? (I = z => {
    if (d?.kind !== "link" || !z && i?.({
      href: d.href,
      ownerDocument: d.ownerDocument,
      uri: d.uri
    })) return;
    const K = !z && u(d.href);
    ySc({
      dialogService: l,
      forceExternal: z,
      href: d.href,
      isHandledByGlass: K,
      isTrusted: s(d.uri),
      openerService: c,
      uri: d.uri
    });
  }, e[12] = l, e[13] = i, e[14] = u, e[15] = s, e[16] = d, e[17] = c, e[18] = I) : I = e[18];
  const A = I;
  let P;
  e[19] !== a || e[20] !== d ? (P = () => {
    d?.kind === "link" && a.writeText(d.href);
  }, e[19] = a, e[20] = d, e[21] = P) : P = e[21];
  const M = P;
  let N;
  e[22] !== o ? (N = o.lookupKeybinding("editor.action.clipboardCopyAction")?.getLabel() ?? void 0, e[22] = o, e[23] = N) : N = e[23];
  const O = N;
  let U;
  e[24] !== o ? (U = o.lookupKeybinding("editor.action.selectAll")?.getLabel() ?? void 0, e[24] = o, e[25] = U) : U = e[25];
  const j = U,
    $ = d?.point ?? null;
  let H;
  e[26] !== O || e[27] !== y || e[28] !== M || e[29] !== A || e[30] !== T || e[31] !== k || e[32] !== d || e[33] !== j ? (H = d !== null ? wXe(vl.Content, {
    "aria-label": "PR markdown actions",
    maxHeight: S5_,
    maxWidth: y5_,
    minWidth: b5_,
    width: "max-content",
    children: d.kind === "link" ? mUs(g5_, {
      children: [mUs(vl.Section, {
        children: [wXe(vl.Item, {
          onSelect: () => A(!1),
          children: "Open Link"
        }), wXe(vl.Item, {
          onSelect: () => A(!0),
          children: "Open in External Browser"
        })]
      }), wXe(vl.Section, {
        children: wXe(vl.Item, {
          onSelect: M,
          children: "Copy Link"
        })
      })]
    }) : mUs(g5_, {
      children: [wXe(vl.Section, {
        children: wXe(vl.Item, {
          onSelect: y,
          trailing: O,
          children: "Copy"
        })
      }), mUs(vl.Section, {
        children: [wXe(vl.Item, {
          onSelect: k,
          trailing: j,
          children: "Select All"
        }), wXe(vl.Item, {
          onSelect: T,
          children: "Search with Google"
        })]
      })]
    })
  }) : null, e[26] = O, e[27] = y, e[28] = M, e[29] = A, e[30] = T, e[31] = k, e[32] = d, e[33] = j, e[34] = H) : H = e[34];
  let W;
  return e[35] !== $ || e[36] !== H ? (W = {
    contextMenu: wXe(vl, {
      onOpenChange: _,
      open: $,
      children: H
    }),
    handleContextMenu: f
  }, e[35] = $, e[36] = H, e[37] = W) : W = e[37], W;
}
var b5_,
  y5_,
  S5_,
  TAc = L({
    "pr-description-text-context-menu.react.js"() {
      "use strict";

      E(), EL(), Rt(), Sn(), SDe(), H6_(), Yn(), S1(), Bb(), SSc(), f5_(), b5_ = 180, y5_ = 280, S5_ = 320;
    }
  });
import { c as k5_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as w5_, jsxs as C5_, Fragment as lyT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T5_(t) {
  const e = k5_(5),
    {
      children: n,
      className: i,
      variant: r
    } = t,
    s = r === void 0 ? "default" : r;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-9f619 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1pkpdue glass-14n70vg glass-gv0goc glass-1gnnqk1 glass-b3r6kr glass-1hx0egp glass-1rh3ycu glass-1wd3ewq glass-11wthnw glass-1evy7pa glass-1yf7rl7 glass-at24cr glass-4zzdja glass-18rradj glass-30pybo glass-lmbzz6 glass-1cukts glass-1eswqpl glass-11qqepr glass-u4je2i glass-gp54zk glass-aacc4m glass-zn1swp glass-zjac6x glass-8h7d86 glass-18puv4w glass-1l08vn0 glass-17nhc4k glass-1agqhaw glass-1ynuu5v glass-1wiel2y glass-shg7ol glass-shno9n glass-1kgddf5 glass-573pfm glass-13oobuv glass-1tciarb glass-a0kghp glass-1c95ow7 glass-vf3z2o glass-1qufmmx glass-ecte5m glass-yu01an glass-1nte0sa glass-1n2ffmb glass-w53zhj glass-7a51av glass-ljq91f glass-1gnrfgr glass-147lrom glass-1hkwzty glass-grqp8 glass-ul7tcu glass-mi89q3 glass-1jxt8m3 glass-8plij6 glass-r25e4e glass-tktzu1 glass-6yhtqt glass-phjhd glass-ncx64p glass-5xujgh glass-1dkuvdr glass-bcabyo glass-1cqov40 glass-19wa0g1 glass-1mq5iqj glass-95zerv glass-1ohxspg glass-2qjd2o glass-1265urj glass-1cuj7hr glass-vnu167 glass-1ts5qvm glass-e2vojq glass-1y0rg35 glass-t1133o glass-zunnwn glass-d9ydm7 glass-1fkbdfg glass-vzndr6 glass-14exa1e glass-j81o55 glass-1x8jxpl glass-fr4ht1 glass-1hphfjy glass-zudzai glass-1mcltib glass-1ofglej glass-s6r8kx glass-1hoex2y glass-ry86ng glass-mctdqn glass-wo0n6h glass-1ej8z17 glass-1i1dqwl glass-1vm7s5w glass-xwicly glass-czqxc1 glass-16h11p9 glass-1lkuhtw glass-yf6lzw glass-fckzbz glass-n1fpdg glass-ute1pc glass-i0k8j3 glass-17dpijc glass-vk21zz glass-1f7hoax glass-gke0s3 glass-f6j3k8 glass-iizwu3 glass-1rb4jij glass-azynk6 glass-qen0sz glass-s7m0yh glass-netadk glass-blsct7 glass-cts2z0 glass-1fqvkpu glass-1xvnmzp glass-w2v7jp glass-1qqybkl glass-11jkyr8 glass-9irdh glass-1hhfafm glass-1xywkau glass-cgiltw glass-179q89y glass-j0fg6s glass-1nu657p glass-e7i5h3 glass-1cl0rmb glass-m0m7fs glass-1tggnwj glass-lru5yy glass-5vvl0s glass-1kphgrl glass-17azd6o glass-1xtmw16 glass-1gl7e71 glass-9gc2vo glass-h43uey glass-46o270 glass-390rb0 glass-1qt9rsv glass-alaa0c glass-1hpqp0d glass-13s8bpj glass-1qnvhok glass-1pnquhx glass-wgfbu9 glass-1onxjf3 glass-aqwg3 glass-1ig52do glass-1fwxapj glass-80cyia glass-1duze4w glass-14a6gnh glass-1uucc1m glass-1j510dm glass-38lcsh glass-1szp366 glass-f3uqz9 glass-1b29x3w glass-1g2k1b0 glass-1qa1ih6 glass-onqtib glass-170jfzn glass-wuzzp2 glass-1os05sc glass-ysh1oj glass-1rbdiin glass-1sv1ceh glass-mh838 glass-lpi64i glass-11trcr glass-xuvco1 glass-gb9b19 glass-1dhwkxw glass-1slv1or glass-1om1abp glass-2450tk"
    },
    1: {
      className: "glass-9f619 glass-qz0629 glass-1hx0egp glass-1rh3ycu glass-1wd3ewq glass-11wthnw glass-1evy7pa glass-1yf7rl7 glass-at24cr glass-4zzdja glass-18rradj glass-30pybo glass-lmbzz6 glass-1cukts glass-1eswqpl glass-11qqepr glass-u4je2i glass-gp54zk glass-aacc4m glass-zn1swp glass-zjac6x glass-8h7d86 glass-18puv4w glass-1l08vn0 glass-17nhc4k glass-1agqhaw glass-1ynuu5v glass-1wiel2y glass-shg7ol glass-shno9n glass-1kgddf5 glass-573pfm glass-13oobuv glass-1tciarb glass-a0kghp glass-1c95ow7 glass-vf3z2o glass-1qufmmx glass-ecte5m glass-yu01an glass-1nte0sa glass-1n2ffmb glass-w53zhj glass-7a51av glass-ljq91f glass-1gnrfgr glass-147lrom glass-1hkwzty glass-grqp8 glass-ul7tcu glass-mi89q3 glass-1jxt8m3 glass-8plij6 glass-r25e4e glass-tktzu1 glass-6yhtqt glass-phjhd glass-ncx64p glass-5xujgh glass-1dkuvdr glass-bcabyo glass-1cqov40 glass-19wa0g1 glass-1mq5iqj glass-95zerv glass-1ohxspg glass-2qjd2o glass-1265urj glass-1cuj7hr glass-vnu167 glass-1ts5qvm glass-e2vojq glass-1y0rg35 glass-t1133o glass-zunnwn glass-d9ydm7 glass-1fkbdfg glass-vzndr6 glass-14exa1e glass-j81o55 glass-1x8jxpl glass-fr4ht1 glass-1hphfjy glass-zudzai glass-1mcltib glass-1ofglej glass-s6r8kx glass-1hoex2y glass-ry86ng glass-mctdqn glass-wo0n6h glass-1ej8z17 glass-1i1dqwl glass-1vm7s5w glass-xwicly glass-czqxc1 glass-16h11p9 glass-1lkuhtw glass-yf6lzw glass-fckzbz glass-n1fpdg glass-ute1pc glass-i0k8j3 glass-17dpijc glass-vk21zz glass-1f7hoax glass-gke0s3 glass-f6j3k8 glass-iizwu3 glass-1rb4jij glass-azynk6 glass-qen0sz glass-s7m0yh glass-netadk glass-blsct7 glass-cts2z0 glass-1fqvkpu glass-1xvnmzp glass-w2v7jp glass-1qqybkl glass-11jkyr8 glass-9irdh glass-1hhfafm glass-1xywkau glass-cgiltw glass-179q89y glass-j0fg6s glass-1nu657p glass-e7i5h3 glass-1cl0rmb glass-m0m7fs glass-1tggnwj glass-lru5yy glass-5vvl0s glass-1kphgrl glass-17azd6o glass-1xtmw16 glass-1gl7e71 glass-9gc2vo glass-h43uey glass-46o270 glass-390rb0 glass-1qt9rsv glass-alaa0c glass-1hpqp0d glass-13s8bpj glass-1qnvhok glass-1pnquhx glass-wgfbu9 glass-1onxjf3 glass-aqwg3 glass-1ig52do glass-1fwxapj glass-80cyia glass-1duze4w glass-14a6gnh glass-1uucc1m glass-1j510dm glass-38lcsh glass-1szp366 glass-f3uqz9 glass-1b29x3w glass-1g2k1b0 glass-1qa1ih6 glass-onqtib glass-170jfzn glass-wuzzp2 glass-1os05sc glass-ysh1oj glass-1rbdiin glass-1sv1ceh glass-mh838 glass-lpi64i glass-11trcr glass-xuvco1 glass-gb9b19 glass-1dhwkxw glass-1slv1or glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-ng3xce glass-2u8bby glass-jbqb8w glass-1t853zo glass-1gnnqk1 glass-1rea2x4"
    }
  }, e[0] = o) : o = e[0];
  const a = o[(s === "embedded") << 0],
    l = i ? `${a.className} ${i}` : a.className;
  let c;
  return e[1] !== n || e[2] !== a || e[3] !== l ? (c = w5_("div", {
    ...a,
    className: l,
    children: n
  }), e[1] = n, e[2] = a, e[3] = l, e[4] = c) : c = e[4], c;
}
function EAc(t) {
  const e = k5_(18);
  let n, i, r, s;
  e[0] !== t ? ({
    className: n,
    footer: i,
    variant: s,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  e[5] !== r.confirmUntrustedLinkClicks ? (o = {
    linkIsTrusted: r.confirmUntrustedLinkClicks
  }, e[5] = r.confirmUntrustedLinkClicks, e[6] = o) : o = e[6];
  const {
    contextMenu: a,
    handleContextMenu: l
  } = CAc(o);
  let c;
  e[7] !== l || e[8] !== r ? (c = w5_(yAc, {
    bodyVariant: "block",
    ...r,
    className: "pr-comment-card__markdown",
    onContextMenu: l
  }), e[7] = l, e[8] = r, e[9] = c) : c = e[9];
  let u;
  e[10] !== n || e[11] !== i || e[12] !== c || e[13] !== s ? (u = C5_(T5_, {
    className: n,
    variant: s,
    children: [c, i]
  }), e[10] = n, e[11] = i, e[12] = c, e[13] = s, e[14] = u) : u = e[14];
  let d;
  return e[15] !== a || e[16] !== u ? (d = C5_(lyT, {
    children: [u, a]
  }), e[15] = a, e[16] = u, e[17] = d) : d = e[17], d;
}
var fUs = L({
  "pr-comment-card.react.js"() {
    "use strict";

    E(), nDt(), TAc();
  }
});
function IAc(t) {
  return t.authors !== void 0 && t.authors.length > 0 ? t.authors : u1k({
    message: t.message,
    author: t.author ?? t.committer
  });
}
function E5_(t) {
  const e = t.map(n => n.name ?? n.email).filter(n => !!(n && n.trim()));
  if (e.length !== 0) return e.length === 1 ? e[0] : e.length === 2 ? `${e[0]} and ${e[1]}` : `${e[0]} and ${e.length - 1} others`;
}
var xAc = L({
  "pr-commit-authors.js"() {
    "use strict";

    E(), zo();
  }
});
function I5_(t) {
  return A5_.get(t.toLowerCase());
}
function cyT(t) {
  return I5_(t) !== void 0;
}
function x5_(t) {
  return t.replace(gUs, "").replace(/\W+/g, "").toLowerCase();
}
function uyT({
  login: t,
  name: e
}) {
  const n = e?.trim();
  if (!n) return;
  const i = t.replace(gUs, "");
  if (!(n === t || n === i)) return n;
}
function AAc(t) {
  return t.trim();
}
function RAc(t) {
  if (!t) return "?";
  const e = t.trim();
  if (!e) return "?";
  const n = e.split(/\s+/).filter(Boolean),
    i = n[0]?.[0] ?? "",
    r = n.length > 1 ? n[n.length - 1]?.[0] ?? "" : "";
  return (i + r).toUpperCase() || e[0].toUpperCase();
}
function j7e({
  login: t,
  name: e
}) {
  const n = t.replace(gUs, ""),
    i = cyT(n) ? I5_(n) : void 0,
    r = e?.trim();
  return r && r !== t && r !== n ? i ?? AAc(r) : i ?? AAc(n);
}
function dyT({
  commits: t,
  threads: e,
  topLevelComments: n,
  events: i,
  extraActors: r = []
}) {
  const s = new Map(),
    o = new Map(),
    a = h => {
      const p = h.login.trim();
      if (!p) return;
      const f = p.toLowerCase(),
        g = s.get(f);
      s.set(f, {
        login: g?.login ?? p,
        name: g?.name ?? uyT({
          login: p,
          name: h.name
        }),
        avatarUrl: (g?.avatarUrl ?? h.avatarUrl?.trim()) || void 0
      });
      const _ = x5_(p);
      _ && o.set(_, f);
    },
    l = h => {
      for (const p of h) {
        if (!p) continue;
        const f = s.get(p.trim().toLowerCase());
        if (f) return f;
        const g = o.get(x5_(p)),
          _ = g ? s.get(g) : void 0;
        if (_) return _;
      }
    },
    c = h => {
      const [p, f] = h.email?.split("@") ?? [],
        g = p?.lastIndexOf("+") ?? -1,
        _ = p && f?.toLowerCase() === "users.noreply.github.com" && g >= 0 ? p.slice(g + 1) : void 0;
      return l([_, p]) ?? l([h.name]);
    };
  for (const h of i) h.actor && a(h.actor);
  for (const h of e) for (const p of h.comments) a({
    login: p.authorLogin,
    name: p.authorName,
    avatarUrl: p.avatarUrl
  });
  for (const h of n) a({
    login: h.authorLogin,
    name: h.authorName,
    avatarUrl: h.avatarUrl
  });
  for (const h of r) a(h);
  for (const h of t) {
    const p = [...IAc(h), h.author, h.committer];
    for (const f of p) {
      if (!f) continue;
      const g = c(f);
      g && a({
        login: g.login,
        name: f.name,
        avatarUrl: f.avatarUrl
      });
    }
  }
  const u = h => {
    if (h === void 0 || h.avatarUrl?.trim()) return h;
    const p = c(h)?.avatarUrl;
    return p ? {
      ...h,
      avatarUrl: p
    } : h;
  };
  return {
    resolveByLogin: h => s.get(h.trim().toLowerCase()),
    enrichCommitAvatars: h => ({
      ...h,
      author: u(h.author),
      committer: u(h.committer),
      authors: h.authors?.map(p => u(p) ?? p)
    })
  };
}
var gUs,
  A5_,
  CXe = L({
    "pr-author-display.js"() {
      "use strict";

      E(), xAc(), gUs = /\[bot\]$/, A5_ = new Map([["cursor", "Cursor"], ["cursor agent", "Cursor"], ["cursor-agent", "Cursor"], ["graphite-app", "Graphite"]]);
    }
  });
function R5_(t) {
  return t.length > 0 ? {
    type: "paragraph",
    content: [{
      type: "text",
      text: t
    }]
  } : {
    type: "paragraph",
    content: []
  };
}
function hyT({
  composerHandle: t,
  text: e
}) {
  const n = dX(t.data.richText) ?? t.data.text ?? "",
    i = n.trim().length > 0,
    r = i ? `${n.trimEnd()}

${e}` : e,
    s = lG(t.data.richText);
  if (!s) return {
    text: r,
    richText: r
  };
  const o = {
    ...s,
    content: i ? [...s.content] : []
  };
  i && o.content.push(R5_(""));
  for (const l of e.split(`
`)) o.content.push(R5_(l));
  const a = JSON.stringify(o);
  return {
    text: dX(a) ?? r,
    richText: a
  };
}
function P5_({
  composerEventService: t,
  composerHandle: e,
  text: n
}) {
  const i = n.trim();
  if (!i) return;
  const r = hyT({
    composerHandle: e,
    text: i
  });
  e.setData({
    text: r.text,
    richText: r.richText,
    inputEditSession: void 0,
    editingQueueItemId: void 0,
    editingQueueItemSnapshot: void 0
  }), t.fireShouldForceText({
    composerId: e.composerId
  }), (y6i(e.composerId) ?? but(e.composerId))?.focus({
    focusMode: "instant"
  });
}
var M5_ = L({
  "pr-cursor-comment-add-to-chat.js"() {
    "use strict";

    E(), KI(), nce();
  }
});
import { c as PAc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as MAc, jsxs as pyT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DAc(t) {
  const e = PAc(8),
    {
      actions: n,
      embedded: i,
      meta: r
    } = t,
    s = i === void 0 ? !1 : i;
  if (!n && !r) return null;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-t9g0qb glass-3ivq8u glass-1qaq26d glass-1csmfyj"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-exx8yu glass-3ivq8u glass-at24cr glass-1csmfyj"
    }
  }, e[0] = o) : o = e[0];
  const a = o[!!s << 0],
    l = `pr-cursor-comment-footer${s ? " pr-cursor-comment-footer--embedded" : ""} ${a.className ?? ""}`;
  let c;
  e[1] !== n ? (c = n && MAc(myT, {
    children: n
  }), e[1] = n, e[2] = c) : c = e[2];
  let u;
  return e[3] !== a || e[4] !== r || e[5] !== l || e[6] !== c ? (u = pyT("div", {
    ...a,
    className: l,
    children: [c, r]
  }), e[3] = a, e[4] = r, e[5] = l, e[6] = c, e[7] = u) : u = e[7], u;
}
function myT(t) {
  const e = PAc(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = MAc("div", {
    className: "glass-78zum5 glass-1a02dak glass-11twubx",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function vUs(t) {
  const e = PAc(11);
  let n, i, r, s;
  e[0] !== t ? ({
    children: i,
    onClick: r,
    size: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? "md" : s;
  let a;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "glass-2lah0s"
  }, e[5] = a) : a = e[5];
  let l;
  return e[6] !== n || e[7] !== i || e[8] !== r || e[9] !== o ? (l = MAc(Fn, {
    ...n,
    className: a.className,
    onClick: r,
    size: o,
    children: i
  }), e[6] = n, e[7] = i, e[8] = r, e[9] = o, e[10] = l) : l = e[10], l;
}
var NAc = L({
  "pr-cursor-comment-footer.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as D5_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as fyT, useContext as N5_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as LAc, jsxs as gyT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vyT(t) {
  const e = D5_(8),
    {
      children: n,
      prUrl: i
    } = t;
  let r;
  e[0] !== i ? (r = i ? lI(i)?.provider : void 0, e[0] = i, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== r ? (s = {
    prUrl: i,
    provider: r
  }, e[2] = i, e[3] = r, e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] !== n || e[6] !== o ? (a = LAc(_Us.Provider, {
    value: o,
    children: n
  }), e[5] = n, e[6] = o, e[7] = a) : a = e[7], a;
}
function L5_() {
  return N5_(_Us).prUrl;
}
function OAc() {
  return N5_(_Us).provider;
}
function _yT(t) {
  return t.replace(/\[bot\]$/, "");
}
function byT(t) {
  switch (t) {
    case "inline-review-comment":
      return "Inline PR review comment";
    case "review-summary":
      return "PR review";
    case "top-level-comment":
      return "PR comment";
  }
}
function yyT({
  start: t,
  end: e
}) {
  if (!(t === void 0 && e === void 0)) return t === void 0 || e === void 0 || t === e ? `L${t ?? e}` : `L${t}-L${e}`;
}
function O5_({
  meta: t,
  prUrl: e
}) {
  const n = NZt(j7e({
      login: t.authorLogin,
      name: t.authorName
    })),
    i = NZt(_yT(t.authorLogin)),
    r = i ? n && n !== i ? `${n} (@${i})` : `@${i}` : n ?? "an unknown author",
    s = [`${byT(t.kind)} by ${r}`],
    o = NZt(t.filePath);
  if (o) {
    const c = yyT({
      start: t.startLine,
      end: t.line
    });
    s.push(c ? `Location: ${o} ${c}` : `Location: ${o}`);
  }
  const a = NZt(t.createdAt);
  a && s.push(`Posted: ${a}`);
  const l = NZt(e);
  return l && s.push(`Pull request: ${l}`), s.join(`
`);
}
function SyT({
  body: t,
  meta: e,
  prUrl: n
}) {
  const i = cHi(t).trim();
  if (!i) return "";
  const r = O5_({
      meta: e,
      prUrl: n
    }),
    s = i.replace(/\r\n?/g, `
`).split(`
`).map(o => `> ${o}`).join(`
`);
  return `${r}

${s}`;
}