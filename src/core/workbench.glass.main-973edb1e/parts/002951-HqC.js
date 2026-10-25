function HqC(t, e) {
  const i = t.ownerDocument.createElement("div");
  i.style.width = "100%", i.style.userSelect = "text", i.style.setProperty("-webkit-user-select", "text"), i.style.setProperty("--markdown-table-prose-cell-inline-size", "none"), WqC({
    from: t,
    to: i
  });
  const r = e(GqC(qqC(t)));
  return r.style.margin = "0", r.style.overflowX = "auto", r.style.overflowY = "hidden", r.style.boxSizing = "border-box", i.appendChild(r), i;
}
function WqC(t) {
  const {
      from: e,
      to: n
    } = t,
    i = e.ownerDocument.defaultView;
  if (!i) return;
  const r = i.getComputedStyle(e);
  n.style.fontFamily = r.fontFamily, n.style.fontSize = r.fontSize, n.style.lineHeight = r.lineHeight, n.style.letterSpacing = r.letterSpacing, n.style.color = r.color;
}
function GqC(t) {
  const e = t.ownerDocument;
  for (const n of t.querySelectorAll("p")) pnn(n, e) && (n.style.margin = "0", n.previousElementSibling && (n.style.marginTop = "0.5em"));
  return t;
}
function qqC(t) {
  const e = t.ownerDocument.defaultView,
    n = t.cloneNode(!0),
    i = e?.HTMLTableElement;
  if (!i || !(n instanceof i)) throw new Error("Expected a cloned table element");
  const r = t.querySelectorAll("a"),
    s = n.querySelectorAll("a");
  for (let a = 0; a < r.length; a++) {
    const l = s.item(a);
    l && nkc.set(l, r.item(a));
  }
  n.removeAttribute("contenteditable"), n.querySelectorAll("[contenteditable]").forEach(a => {
    a.removeAttribute("contenteditable");
  }), n.querySelectorAll(".column-resize-handle").forEach(a => {
    a.remove();
  }), n.querySelectorAll("colgroup").forEach(a => {
    a.remove();
  }), n.style.width = "100%", n.style.maxWidth = "100%", n.style.minWidth = "0", n.style.tableLayout = "fixed", n.style.margin = "0", n.style.boxSizing = "border-box", n.style.contentVisibility = "visible", n.style.removeProperty("--markdown-table-prose-cell-inline-size");
  const o = n.querySelectorAll("th, td");
  for (const a of o) a.style.width = "", a.style.minWidth = "", a.style.maxWidth = "", a.tagName === "TH" && (a.style.whiteSpace = "normal", a.style.overflowWrap = "break-word");
  return n;
}
function zqC(t) {
  const {
    readingTable: e,
    sourceTable: n,
    target: i
  } = t;
  if (!pnn(i, e.ownerDocument)) return;
  const r = i.closest("a");
  if (!r || !e.contains(r)) return;
  const s = nkc.get(r);
  if (!(!s || !s.isConnected || !n.contains(s) || s.href !== r.href)) return s;
}
function VqC(t) {
  return t.type === "click" && t.button === 0 && !t.altKey && !t.ctrlKey && !t.metaKey && !t.shiftKey;
}
function KqC(t) {
  const {
      source: e,
      event: n
    } = t,
    i = e.ownerDocument.defaultView;
  return !e.isConnected || !i ? !1 : VqC(n) ? (e.click(), !0) : e.dispatchEvent(new i.MouseEvent(n.type, {
    altKey: n.altKey,
    bubbles: !0,
    button: n.button,
    buttons: n.buttons,
    cancelable: !0,
    clientX: n.clientX,
    clientY: n.clientY,
    composed: n.composed,
    ctrlKey: n.ctrlKey,
    detail: n.detail,
    metaKey: n.metaKey,
    screenX: n.screenX,
    screenY: n.screenY,
    shiftKey: n.shiftKey,
    view: i
  }));
}
var nkc,
  ikc,
  K9s,
  rkc,
  Y9s,
  skc,
  X9s,
  okc,
  akc,
  Db_,
  lkc,
  ckc = L({
    "glass-markdown-table-expand.js"() {
      "use strict";

      E(), V9s(), nkc = new WeakMap(), ikc = 24, K9s = 2, rkc = 8, Y9s = 4, skc = ikc * 2 + K9s * 3, X9s = 4, okc = 40, akc = new Set(["auto", "scroll", "hidden", "clip"]), Db_ = /\b(paint|content|strict)\b/, lkc = new Set(["auto", "scroll"]);
    }
  });
import { c as Nb_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as YqC, useRef as XqC, useState as QqC } from "./react-runtime/react/esm-index-production.js";
import { jsx as gMt, jsxs as Lb_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ZqC(t) {
  const e = Nb_(4),
    {
      table: n
    } = t,
    i = XqC(null);
  let r, s;
  e[0] !== n ? (r = () => {
    const a = i.current;
    if (!a) return;
    const l = HqC(n, BHp),
      c = l.querySelector("table");
    if (a.replaceChildren(l), !c) return () => a.replaceChildren();
    const u = d => {
      if (!pnn(d.target, a.ownerDocument)) return;
      const h = d.target.closest("a");
      if (!h || !c.contains(h)) return;
      d.preventDefault(), d.stopPropagation();
      const p = zqC({
        readingTable: c,
        sourceTable: n,
        target: d.target
      });
      p && KqC({
        source: p,
        event: d
      });
    };
    return a.addEventListener("click", u), a.addEventListener("auxclick", u), () => {
      a.removeEventListener("click", u), a.removeEventListener("auxclick", u), a.replaceChildren();
    };
  }, s = [n], e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), YqC(r, s);
  let o;
  return e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = gMt("div", {
    ref: i,
    className: "glass-2lwn1j glass-w2csxc glass-1odjw0f glass-1buc1yo glass-1qg3m7i glass-ab0n8b glass-v0g687"
  }), e[3] = o) : o = e[3], o;
}
function JqC(t) {
  const e = Nb_(17),
    {
      table: n
    } = t,
    [i] = QqC(ezC),
    {
      close: r
    } = Mrt();
  let s;
  e[0] !== r ? (s = f => {
    f.ctrlKey || f.target !== f.currentTarget || r();
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = gMt(yM.Backdrop, {}), e[2] = a) : a = e[2];
  let l;
  e[3] !== n ? (l = gMt(ZqC, {
    table: n
  }), e[3] = n, e[4] = l) : l = e[4];
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = gMt(to, {
    title: "Close"
  }), e[5] = c) : c = e[5];
  let u;
  e[6] !== r ? (u = gMt(Cs, {
    content: c,
    placement: "bottom",
    children: gMt(co, {
      "aria-label": "Close",
      icon: "x",
      onClick: r,
      rootStyle: Ob_.close
    })
  }), e[6] = r, e[7] = u) : u = e[7];
  let d;
  e[8] !== l || e[9] !== u ? (d = Lb_("div", {
    "data-component": "glass-markdown-table-expand",
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-h8yej3 glass-t7dq6l glass-193iq5w glass-mz0i5r glass-euugli glass-2lwn1j glass-6ikm8r glass-10wlt62 glass-1pkpdue glass-1ys0zz1 glass-1wd3ewq",
    children: [l, u]
  }), e[8] = l, e[9] = u, e[10] = d) : d = e[10];
  let h;
  e[11] !== o || e[12] !== d ? (h = gMt("div", {
    onClick: o,
    className: "glass-lvsv26 glass-h8yej3 glass-5yr21d glass-78zum5 glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j",
    children: d
  }), e[11] = o, e[12] = d, e[13] = h) : h = e[13];
  let p;
  return e[14] !== i || e[15] !== h ? (p = Lb_(yM.Portal, {
    children: [a, gMt(yM.Popup, {
      "aria-label": "Expanded table",
      aspectRatio: i,
      closeOnBackdropClick: !0,
      fullscreenMaxWidth: null,
      fullscreenViewportPadding: okc,
      children: h
    })]
  }), e[14] = i, e[15] = h, e[16] = p) : p = e[16], p;
}
function ezC() {
  return RqC({
    width: globalThis.window.innerWidth,
    height: globalThis.window.innerHeight
  });
}
var Ob_,
  tzC = L({
    "glass-markdown-table-expand-overlay.react.js"() {
      "use strict";

      E(), Rt(), V9s(), ckc(), Ob_ = {
        close: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-rge2pg",
          kt4wiu: "glass-1wr5tk2",
          kY2c9j: "glass-1vjfegm",
          $$css: !0
        }
      };
    }
  });
import { c as Fb_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as nzC, useLayoutEffect as Bb_, useRef as Ub_, useState as jb_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as izC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as vMt, jsxs as rzC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function szC(t) {
  const e = Fb_(9),
    {
      mount: n,
      children: i
    } = t;
  let r;
  e[0] !== n.ownerDocument ? (r = () => {
    const c = n.ownerDocument.createElement("div");
    return Object.assign(c.style, {
      position: "absolute",
      inset: "0",
      pointerEvents: "none",
      userSelect: "none"
    }), c;
  }, e[0] = n.ownerDocument, e[1] = r) : r = e[1];
  const [s] = jb_(r);
  let o, a;
  e[2] !== s || e[3] !== n ? (o = () => (n.appendChild(s), () => s.remove()), a = [s, n], e[2] = s, e[3] = n, e[4] = o, e[5] = a) : (o = e[4], a = e[5]), Bb_(o, a);
  let l;
  return e[6] !== i || e[7] !== s ? (l = izC(i, s), e[6] = i, e[7] = s, e[8] = l) : l = e[8], l;
}
function ozC(t) {
  const e = Fb_(48),
    {
      wrapperRef: n,
      table: i,
      placement: r,
      position: s,
      clip: o,
      onPointerLeave: a,
      onExpand: l
    } = t,
    c = Qe(Sb),
    {
      openFromElement: u
    } = Mrt(),
    [d, h] = jb_(!1),
    p = Ub_(void 0),
    f = Ub_(null);
  let g, _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = () => () => clearTimeout(p.current), _ = [], e[0] = g, e[1] = _) : (g = e[0], _ = e[1]), nzC(g, _);
  let b, y;
  e[2] !== o ? (b = () => {
    const ie = f.current;
    if (!ie || !o) return;
    const {
        scroller: re,
        start: se
      } = o,
      oe = () => {
        const le = re.scrollTop - se;
        ie.style.clipPath = le > 0 ? `inset(${le}px 0 0 0)` : "";
      };
    return oe(), re.addEventListener("scroll", oe, {
      passive: !0
    }), () => {
      re.removeEventListener("scroll", oe), ie.style.clipPath = "";
    };
  }, y = [o], e[2] = o, e[3] = b, e[4] = y) : (b = e[3], y = e[4]), Bb_(b, y);
  let S;
  e[5] !== c || e[6] !== i ? (S = async () => {
    const ie = Tba(i),
      re = i.ownerDocument.defaultView;
    !ie || !re || (await Eba({
      targetWindow: re,
      content: ie,
      writeText: se => c.writeText(se)
    }), clearTimeout(p.current), h(!0), p.current = setTimeout(() => h(!1), $b_));
  }, e[5] = c, e[6] = i, e[7] = S) : S = e[7];
  const k = S,
    w = r === "inside",
    T = w ? "bottom" : "right";
  let I;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    0: {},
    1: {
      className: "glass-f1vpex glass-1043rbw glass-ncjf9j"
    }
  }, e[8] = I) : I = e[8];
  const {
      className: A
    } = I[!!w << 0],
    P = w ? void 0 : `0 0 0 ${rkc}px`;
  let M;
  e[9] !== s || e[10] !== P ? (M = {
    position: "absolute",
    ...s,
    padding: P,
    pointerEvents: "auto"
  }, e[9] = s, e[10] = P, e[11] = M) : M = e[11];
  const N = w ? "row" : "column",
    O = w ? K9s : void 0;
  let U;
  e[12] !== O || e[13] !== N ? (U = {
    display: "flex",
    flexDirection: N,
    gap: K9s,
    padding: O
  }, e[12] = O, e[13] = N, e[14] = U) : U = e[14];
  let j;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (j = vMt(to, {
    title: "Expand table"
  }), e[15] = j) : j = e[15];
  let $;
  e[16] !== l || e[17] !== u || e[18] !== i ? ($ = vMt(co, {
    "aria-label": "Expand table",
    "data-component": "glass-markdown-table-expand-button",
    icon: "arrows-expand-simple",
    onClick: () => {
      l(), u(i);
    },
    tone: "tertiary"
  }), e[16] = l, e[17] = u, e[18] = i, e[19] = $) : $ = e[19];
  let H;
  e[20] !== $ || e[21] !== T ? (H = vMt(Cs, {
    content: j,
    openDelay: 400,
    placement: T,
    children: $
  }), e[20] = $, e[21] = T, e[22] = H) : H = e[22];
  const W = d ? "Copied" : "Copy table";
  let z;
  e[23] !== W ? (z = vMt(to, {
    title: W
  }), e[23] = W, e[24] = z) : z = e[24];
  const K = d ? "Copied" : "Copy table";
  let G;
  e[25] !== k ? (G = ie => {
    ie && k();
  }, e[25] = k, e[26] = G) : G = e[26];
  let Y;
  e[27] !== d || e[28] !== K || e[29] !== G ? (Y = vMt(s2e, {
    "aria-label": K,
    "data-action": "copy",
    icon: "copy",
    onPressedChange: G,
    pressed: d,
    pressedIcon: "check",
    tone: "tertiary"
  }), e[27] = d, e[28] = K, e[29] = G, e[30] = Y) : Y = e[30];
  let Q;
  e[31] !== z || e[32] !== Y || e[33] !== T ? (Q = vMt(Cs, {
    content: z,
    openDelay: 400,
    placement: T,
    children: Y
  }), e[31] = z, e[32] = Y, e[33] = T, e[34] = Q) : Q = e[34];
  let X;
  e[35] !== H || e[36] !== Q ? (X = rzC(yw, {
    iconButtonIconSize: 13,
    iconButtonSize: "md",
    children: [H, Q]
  }), e[35] = H, e[36] = Q, e[37] = X) : X = e[37];
  let ee;
  e[38] !== A || e[39] !== U || e[40] !== X ? (ee = vMt("div", {
    className: A,
    ref: f,
    style: U,
    children: X
  }), e[38] = A, e[39] = U, e[40] = X, e[41] = ee) : ee = e[41];
  let te;
  return e[42] !== a || e[43] !== r || e[44] !== ee || e[45] !== M || e[46] !== n ? (te = vMt("div", {
    "data-component": "glass-markdown-table-actions",
    "data-placement": r,
    onPointerLeave: a,
    ref: n,
    style: M,
    children: ee
  }), e[42] = a, e[43] = r, e[44] = ee, e[45] = M, e[46] = n, e[47] = te) : te = e[47], te;
}
var $b_,
  azC = L({
    "glass-markdown-table-expand-trigger.react.js"() {
      "use strict";

      E(), Rt(), Yn(), S1(), ckc(), $b_ = 2e3;
    }
  });
import { c as lzC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as czC, useRef as ukc, useState as g9n } from "./react-runtime/react/esm-index-production.js";
import { jsx as dkc, jsxs as uzC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dzC(t, e) {
  const n = e.defaultView?.Node;
  return !!(n && t instanceof n);
}
function Hb_(t, e, n) {
  return !!(e && dzC(t, n) && e.contains(t));
}
function Wb_(t) {
  const {
      host: e,
      table: n,
      pinnedChromeSelector: i
    } = t,
    r = BqC(n, e);
  if (!r) return;
  const {
      mount: s,
      scroller: o
    } = r,
    a = n.getBoundingClientRect(),
    l = Pb_(n, e)?.getBoundingClientRect(),
    c = Mb_({
      tableRect: a,
      clipRect: l
    }),
    u = c.right <= OqC(e, s) + .5 ? "outside" : "inside",
    d = $qC(s),
    h = u === "inside" ? {
      top: a.top + Y9s - d.top,
      right: d.right - NqC({
        edge: c.left,
        visibleLeft: Math.max(a.left, l?.left ?? a.left),
        titlesFromLast: DqC(n)
      })
    } : {
      top: c.top - d.top,
      left: c.left - d.left,
      height: c.bottom - c.top
    },
    p = o && i ? UqC({
      table: n,
      scroller: o,
      pinned: e.querySelectorAll(i)
    }) : 0;
  return {
    table: n,
    mount: s,
    placement: u,
    position: h,
    clip: o && p > 0 ? {
      scroller: o,
      start: jqC({
        scroller: o,
        pinnedInset: p,
        railTop: d.top + h.top
      })
    } : void 0
  };
}
function Gb_(t) {
  return "left" in t ? t.left : t.right;
}
function qb_(t) {
  return "height" in t ? t.height : 0;
}
function hzC(t, e) {
  return !t || !e ? t === e : t.table === e.table && t.mount === e.mount && t.placement === e.placement && t.clip?.scroller === e.clip?.scroller && t.clip?.start === e.clip?.start && Math.abs(t.position.top - e.position.top) < 1 && Math.abs(Gb_(t.position) - Gb_(e.position)) < 1 && Math.abs(qb_(t.position) - qb_(e.position)) < 1;
}
function zb_(t) {
  const e = lzC(24),
    {
      enabled: n,
      hostElement: i,
      contentKey: r,
      pinnedChromeSelector: s
    } = t,
    o = ukc(null),
    a = ukc(void 0),
    l = ukc(void 0),
    c = vWe(),
    [u, d] = g9n(void 0),
    [h, p] = g9n(void 0),
    [f, g] = g9n(!1),
    _ = yb(Vb_, f),
    b = n ? i : null,
    [y, S] = g9n(b),
    [k, w] = g9n(r),
    [T, I] = g9n(_),
    A = y !== b || k !== r;
  (A || T !== _) && (S(b), w(r), I(_), A && g(!1), d(void 0), p(void 0));
  let M;
  e[0] !== c ? (M = () => {
    a.current = void 0, c.dispose(), d(void 0);
  }, e[0] = c, e[1] = M) : M = e[1];
  const N = M;
  let O, U;
  if (e[2] !== n || e[3] !== _ || e[4] !== f || e[5] !== N || e[6] !== i || e[7] !== c || e[8] !== s ? (O = () => {
    if (!n || !i || !_ && f) {
      a.current = void 0, c.dispose();
      return;
    }
    const K = i.ownerDocument,
      G = i.getElementsByTagName("table"),
      Y = ce => Hb_(ce, o.current, K),
      Q = (ce, ae) => {
        l.current = ce, ce && g(!0), d(de => hzC(de, ae) ? de : ae);
      },
      X = ce => {
        Q(ce, ce && Wb_({
          host: i,
          table: ce,
          pinnedChromeSelector: s
        }));
      },
      ee = ce => {
        const ae = ce && Wb_({
          host: i,
          table: ce,
          pinnedChromeSelector: s
        });
        ae?.placement === "outside" ? Q(ce, ae) : Q(void 0, void 0);
      },
      te = (ce, ae) => {
        if (ce && Y(ce)) return;
        const de = Rb_(i, ce);
        if (de) {
          X(de);
          return;
        }
        ee(LqC({
          host: i,
          target: ce,
          point: ae
        }));
      },
      ie = () => {
        c.request(() => {
          const ce = a.current;
          if (!ce) {
            d(void 0);
            return;
          }
          const ae = K.elementFromPoint(ce.x, ce.y);
          ae && Y(ae) ? X(l.current) : te(ae, ce);
        });
      },
      re = ce => {
        const ae = {
          x: ce.clientX,
          y: ce.clientY
        };
        a.current = ae, te(ce.target, ae);
      },
      se = ce => {
        a.current = {
          x: ce.clientX,
          y: ce.clientY
        };
        const ae = ce.target;
        G.length === 0 || !ae || Y(ae) || Rb_(i, ae) || ie();
      },
      oe = ce => {
        const ae = ce.relatedTarget;
        ae && Y(ae) || N();
      },
      le = () => {
        if (!a.current || G.length === 0) {
          c.dispose(), d(void 0);
          return;
        }
        ie();
      };
    return i.addEventListener("pointerover", re), i.addEventListener("pointermove", se), i.addEventListener("pointerleave", oe), i.addEventListener("scroll", le, !0), () => {
      a.current = void 0, c.dispose(), i.removeEventListener("pointerover", re), i.removeEventListener("pointermove", se), i.removeEventListener("pointerleave", oe), i.removeEventListener("scroll", le, !0);
    };
  }, U = [n, _, f, N, i, c, s], e[2] = n, e[3] = _, e[4] = f, e[5] = N, e[6] = i, e[7] = c, e[8] = s, e[9] = O, e[10] = U) : (O = e[9], U = e[10]), czC(O, U), !n || !_) return null;
  let j;
  e[11] !== N ? (j = K => {
    K || (p(void 0), N());
  }, e[11] = N, e[12] = j) : j = e[12];
  const $ = h !== void 0;
  let H;
  e[13] !== N || e[14] !== i || e[15] !== u ? (H = u ? dkc(szC, {
    mount: u.mount,
    children: dkc(ozC, {
      clip: u.clip,
      placement: u.placement,
      position: u.position,
      onExpand: () => p(u.table),
      onPointerLeave: K => {
        const G = K.relatedTarget;
        G && i && Hb_(G, i, i.ownerDocument) || N();
      },
      table: u.table,
      wrapperRef: o
    })
  }) : null, e[13] = N, e[14] = i, e[15] = u, e[16] = H) : H = e[16];
  let W;
  e[17] !== h ? (W = h ? dkc(JqC, {
    table: h
  }) : null, e[17] = h, e[18] = W) : W = e[18];
  let z;
  return e[19] !== j || e[20] !== $ || e[21] !== H || e[22] !== W ? (z = uzC(yM.Root, {
    motion: "reduced",
    onOpenChange: j,
    open: $,
    children: [H, W]
  }), e[19] = j, e[20] = $, e[21] = H, e[22] = W, e[23] = z) : z = e[23], z;
}
var Vb_,
  Kb_ = L({
    "glass-markdown-table-expand-host.react.js"() {
      "use strict";

      E(), Rt(), pu(), ckc(), tzC(), azC(), Vb_ = "glass_markdown_table_expand";
    }
  });
import { c as pzC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as hkc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mzC(t) {
  const e = pzC(10),
    {
      filePath: n,
      markdown: i
    } = t,
    {
      workspace: r
    } = _f(),
    s = ji(r, xYe),
    o = ji(r, eb);
  let a;
  e[0] !== s || e[1] !== n || e[2] !== o ? (a = (d, h) => (R__({
    dialogService: s,
    forceExternal: h.button === 1 || (vr ? h.metaKey : h.ctrlKey),
    href: d,
    openerService: o,
    sourceFilePath: n
  }), !0), e[0] = s, e[1] = n, e[2] = o, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== i || e[5] !== l ? (c = hkc("div", {
    className: "glass-9f619 glass-h8yej3 glass-wnkcuf glass-8x9d4c glass-ack27t glass-1avjwpx glass-1dbk7ps glass-v0g687 glass-1qg3m7i",
    children: hkc(hT, {
      allowMath: !0,
      gfm: !0,
      onLinkClick: l,
      children: i
    })
  }), e[4] = i, e[5] = l, e[6] = c) : c = e[6];
  let u;
  return e[7] !== n || e[8] !== c ? (u = hkc("div", {
    "data-component": "file-tab-tex-preview",
    "data-file-path": n,
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-euugli glass-h8yej3 glass-6ikm8r glass-1odjw0f",
    children: c
  }), e[7] = n, e[8] = c, e[9] = u) : u = e[9], u;
}
var fzC = L({
  "glass-tex-preview.react.js"() {
    "use strict";

    E(), EL(), Rt(), Ri(), Yn(), Bb(), Xg(), U__();
  }
});
import { c as gzC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Yb_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as pkc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Xb_(t) {
  const e = gzC(13),
    {
      videoSrc: n,
      compactInset: i,
      isActive: r
    } = t,
    s = i === void 0 ? !1 : i,
    o = r === void 0 ? !0 : r,
    [a, l] = Yb_(!1),
    [c, u] = Yb_(n);
  n !== c && (u(n), l(!1));
  let d;
  e[0] !== n ? (d = b => {
    const y = b.currentTarget,
      S = y.error;
    !S || S.code === S.MEDIA_ERR_ABORTED || (y.currentSrc || y.src) !== n || l(!0);
  }, e[0] = n, e[1] = d) : d = e[1];
  const h = d;
  if (a) {
    let b;
    e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
      0: {
        className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-dx8idz glass-9f619 glass-1n2onr6 glass-1dordt6 glass-1wm8ruf"
      },
      1: {
        className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-9f619 glass-1n2onr6 glass-15wvsb0 glass-1dordt6 glass-1wm8ruf"
      }
    }, e[2] = b) : b = e[2];
    const y = b[!!s << 0];
    let S;
    return e[3] !== y ? (S = pkc("div", {
      "data-component": "glass-video-preview",
      ...y,
      children: "Binary file not shown"
    }), e[3] = y, e[4] = S) : S = e[4], S;
  }
  let p;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-dx8idz glass-9f619 glass-1n2onr6"
    },
    1: {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-euugli glass-2lwn1j glass-9f619 glass-1n2onr6 glass-15wvsb0"
    }
  }, e[5] = p) : p = e[5];
  const f = p[!!s << 0];
  let g;
  e[6] !== h || e[7] !== o || e[8] !== n ? (g = pkc(VMa, {
    isActive: o,
    onError: h,
    videoUrl: n
  }), e[6] = h, e[7] = o, e[8] = n, e[9] = g) : g = e[9];
  let _;
  return e[10] !== f || e[11] !== g ? (_ = pkc("div", {
    "data-component": "glass-video-preview",
    ...f,
    children: g
  }), e[10] = f, e[11] = g, e[12] = _) : _ = e[12], _;
}
var Qb_ = L({
  "glass-video-preview.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as vzC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as _zC, useImperativeHandle as bzC, useRef as yzC, useState as SzC } from "./react-runtime/react/esm-index-production.js";
import { jsx as mkc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kzC(t) {
  const e = vzC(21),
    {
      onGoToLine: n,
      onClose: i,
      ref: r
    } = t,
    s = Qe(fC),
    {
      isActive: o
    } = o$(),
    a = Op(OJg),
    l = yzC(null),
    [c, u] = SzC("");
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    l.current?.focus(), l.current?.select();
  }, e[0] = d) : d = e[0];
  const h = d;
  let p, f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = () => ({
    focusAndSelect: h
  }), f = [h], e[1] = p, e[2] = f) : (p = e[1], f = e[2]), bzC(r, p, f);
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    tier: "frame",
    select: "all"
  }, e[3] = g) : g = e[3], ZNs(l, g);
  let _, b;
  e[4] !== s ? (_ = () => {
    const M = ERl.key;
    return s.setContext(M, !0), () => {
      s.setContext(M, !1);
    };
  }, b = [s], e[4] = s, e[5] = _, e[6] = b) : (_ = e[5], b = e[6]), _zC(_, b);
  let y;
  e[7] !== o ? (y = {
    enabled: o
  }, e[7] = o, e[8] = y) : y = e[8], du("fileGoToLineCloseRequested", i, y);
  let S;
  e[9] !== i || e[10] !== n || e[11] !== c ? (S = () => {
    const M = parseInt(c.trim(), 10);
    Number.isNaN(M) || n(M) && i();
  }, e[9] = i, e[10] = n, e[11] = c, e[12] = S) : S = e[12];
  const k = S;
  let w;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (w = M => {
    const N = M.replace(/[^\d]/g, "");
    u(N);
  }, e[13] = w) : w = e[13];
  const T = w;
  let I;
  e[14] !== k ? (I = M => {
    M.key === "Enter" && (M.preventDefault(), k());
  }, e[14] = k, e[15] = I) : I = e[15];
  const A = I;
  let P;
  return e[16] !== a || e[17] !== A || e[18] !== i || e[19] !== c ? (P = mkc("div", {
    "data-component": "file-tab-go-to-line-bar",
    className: "glass-10l6tqk glass-13vifvy glass-3m8u43 glass-1x85hfe glass-9f619 glass-ajt8y1 glass-13ly8rp glass-1yxiud8 glass-18d9i69 glass-yab65l glass-47corl",
    children: mkc("div", {
      className: "glass-67bb7w",
      children: mkc(TWt, {
        inputRef: l,
        query: c,
        onQueryChange: T,
        onKeyDown: A,
        onPrevious: CzC,
        onNext: wzC,
        onClose: i,
        navigationDisabled: !0,
        showNavigation: !1,
        closeShortcut: a,
        placeholder: "Line number",
        inputAriaLabel: "Line number"
      })
    })
  }), e[16] = a, e[17] = A, e[18] = i, e[19] = c, e[20] = P) : P = e[20], P;
}
function wzC() {}
function CzC() {}
var TzC = L({
  "file-go-to-line-bar.react.js"() {
    "use strict";

    E(), Rt(), Av(), Bm(), k1(), Uk(), JNs(), Yn(), ax();
  }
});
async function fkc(t, e, n, i) {
  if (!n.length) return !1;
  const r = e.get(a_),
    s = e.get(gT),
    o = e.get(zX),
    a = e.get(el),
    l = e.get(YBe).extUri,
    c = NFn(t);
  if (s.isReadonly(c)) return a.notify({
    severity: ii.Error,
    message: D("glassFileTreeDestReadonly", "Destination folder is read-only."),
    id: lm.fileTreeReadonlyParent
  }), !1;
  const u = [],
    d = [],
    h = new Set();
  try {
    for (const f of _yr([...n], g => g)) {
      if (l.isEqualOrParent(c, f)) {
        a.notify({
          severity: ii.Warning,
          message: i.move ? D("glassFileTreeMoveAncestor", "Cannot move an item into a path inside itself.") : D("glassFileTreeCopyAncestor", "Cannot copy an item into a path inside itself."),
          id: lm.fileTreePasteAncestor
        });
        continue;
      }
      if (i.move && l.isEqual(Dc(f), c)) continue;
      let g;
      try {
        g = await r.stat(f);
      } catch {
        a.notify({
          severity: ii.Warning,
          message: D("glassFileTreeSourceMissing", "Skipped an item that no longer exists."),
          id: lm.fileTreeDeleteMissing
        });
        continue;
      }
      const _ = _8(f),
        b = js(c, _);
      if (h.has(b.toString())) {
        a.notify({
          severity: ii.Warning,
          message: D("glassFileTreeNameCollision", "Skipped items with a name already used in the destination."),
          id: lm.fileTreeAlreadyExists
        });
        continue;
      }
      (await r.exists(b)) && !(await o.confirm({
        title: D("glassFileTreeOverwrite", "A file or folder '{0}' already exists. Replace it?", _),
        primaryLabel: D("glassReplace", "Replace"),
        destructive: !0
      })) || (h.add(b.toString()), i.move ? (u.push(new uB(f, b, {
        overwrite: !0,
        folder: g.isDirectory
      })), d.push({
        source: f,
        target: b
      })) : u.push(new uB(f, b, {
        copy: !0,
        overwrite: !0,
        folder: g.isDirectory
      })));
    }
    if (!u.length) return !1;
    await LFn(e, u, {
      undo: i.move ? D("glassFileTreeMove", "Move") : D("glassFileTreeCopyOp", "Copy"),
      progress: i.move ? D("glassFileTreeMoving", "Moving\u2026") : D("glassFileTreeCopying", "Copying\u2026")
    });
  } catch (f) {
    return a.error(i.move ? D("glassFileTreeMoveError", "Move failed: {0}", sg(f)) : D("glassFileTreeCopyError", "Copy failed: {0}", sg(f))), !1;
  }
  const p = HO(i0);
  for (const {
    source: f,
    target: g
  } of d) try {
    await jmc(p, {
      sourceUriString: f.toString(),
      targetUriString: g.toString()
    });
  } catch (_) {
    Sr(_);
  }
  return !0;
}
async function gkc(t, e, n) {
  const i = NFn(t),
    r = e.get(YBe).extUri,
    s = n.filter(o => o.scheme === i.scheme && !r.isEqual(o, i) && !r.isEqual(Dc(o), i));
  s.length && (await fkc(t, e, s, {
    move: !1
  }));
}
var Zb_ = L({
  "glass-file-tree-move-copy.js"() {
    "use strict";

    E(), bi(), Rr(), Wj(), Lt(), ZI(), zd(), ree(), WO(), vv(), xc(), dy(), Odt(), fPt();
  }
});
function Jb_(t, e) {
  const n = e.get(YBe).extUri;
  return t.map(i => n.getComparisonKey(i)).sort();
}
function EzC(t, e) {
  const n = uji;
  if (!_Mt || n === void 0 || t.length !== n.length) return !1;
  const i = Jb_(n, e);
  return Jb_(t, e).every((s, o) => s === i[o]);
}
function ey_() {
  return _Mt;
}
async function IzC(t, e) {
  await e.get(Sb).writeResources([...t.uris]), _Mt = !0, uji = [...t.uris];
}
async function xzC(t, e) {
  await e.get(Sb).writeResources([...t.uris]), _Mt = !1, uji = void 0;
}
async function ty_(t, e, n) {
  if (n && n.length > 0) {
    await gkc(t, e, n);
    return;
  }
  if (n && n.length === 0 && !ey_()) return;
  const i = e.get(Sb),
    r = await i.readResources();
  if (r.length === 0) return;
  const s = EzC(r, e);
  if (_Mt && !s && (_Mt = !1, uji = void 0), !s) {
    await gkc(t, e, r);
    return;
  }
  const o = NFn(t),
    a = r.filter(c => c.scheme === o.scheme);
  if (a.length === 0) return;
  (await fkc(t, e, a, {
    move: !0
  })) && (_Mt = !1, uji = void 0, await i.writeResources([]));
}
async function AzC(t, e) {
  await ty_(t, e);
}
var _Mt,
  uji,
  ny_ = L({
    "glass-file-tree-clipboard.js"() {
      "use strict";

      E(), Odt(), S1(), fPt(), Zb_(), _Mt = !1;
    }
  });
async function RzC(t, e) {
  const n = e.get(a_),
    i = e.get(NX),
    r = e.get(zX),
    s = e.get(r0),
    o = e.get(gT),
    a = e.get(el),
    l = [];
  for (const y of _yr([...t.uris], S => S)) try {
    const S = await n.stat(y);
    l.push({
      uri: y,
      isDirectory: S.isDirectory
    });
  } catch {}
  if (!l.length) {
    a.notify({
      severity: ii.Error,
      message: D("glassFileTreeDeleteMissing", "File or folder no longer exists."),
      id: lm.fileTreeDeleteMissing
    });
    return;
  }
  const c = l.length === 1 ? l[0] : void 0,
    d = !!e.get(bL).getValue()?.files?.enableTrash && l.every(({
      uri: y
    }) => n.hasCapability(y, stt.Trash)),
    h = l.reduce((y, {
      uri: S
    }) => y + i.getDirty(S).length, 0),
    p = d ? La ? D("glassRecycle", "Move to Recycle Bin") : D("glassTrash", "Move to Trash") : D("glassDelete", "Delete");
  if (h > 0) {
    const y = c ? c.isDirectory ? D("glassFileTreeDeleteDirtyFolder", "Delete folder with unsaved changes in {0} file(s)?", h) : D("glassFileTreeDeleteDirtyFile", "Delete file with unsaved changes?") : D("glassFileTreeDeleteDirtyMulti", "Delete {0} items with unsaved changes in {1} file(s)?", l.length, h);
    if (!(await r.confirm({
      title: y,
      description: D("glassFileTreeDeleteDirtyDetail", "Your changes will be lost if you continue."),
      primaryLabel: p,
      destructive: !0
    }))) return;
  }
  if (l.some(({
    uri: y
  }) => o.isReadonly(y)) && !(await r.confirm({
    title: c ? D("glassFileTreeDeleteReadonly", "This path is read-only. Delete anyway?") : D("glassFileTreeDeleteReadonlyMulti", "Some of these paths are read-only. Delete anyway?"),
    primaryLabel: D("glassContinue", "Continue"),
    destructive: !0
  }))) return;
  let f = h > 0;
  if (!f) {
    const y = d ? La ? D("glassUndoBin", "You can restore from the Recycle Bin.") : D("glassUndoTrash", "You can restore from the Trash.") : D("glassUndoNone", "This action cannot be undone."),
      S = c ? c.isDirectory ? D("glassFileTreeDeleteFolderMsg", "Delete '{0}' and its contents?", _8(c.uri)) : D("glassFileTreeDeleteFileMsg", "Delete '{0}'?", _8(c.uri)) : D("glassFileTreeDeleteMultiMsg", "Delete {0} items?", l.length);
    f = (await s.openDialog({
      title: S,
      message: y,
      primaryButton: {
        id: vkc,
        label: p
      },
      cancelButton: {
        id: "cancel",
        label: D("glassCancel", "Cancel")
      },
      dialogKey: d ? iy_ : void 0,
      shouldShowDontAskAgain: d,
      dontAskAgainLabel: D("glassDoNotAskAgain", "Don't ask again")
    })) === vkc;
  }
  if (!f) return;
  const g = y => l.map(({
      uri: S,
      isDirectory: k
    }) => new uB(S, void 0, {
      recursive: !0,
      folder: k,
      skipTrashBin: y.skipTrashBin,
      maxSize: ry_,
      ignoreIfNotExists: y.ignoreIfNotExists
    })),
    _ = {
      undo: c ? D("glassFileTreeDeleteUndo", "Delete {0}", _8(c.uri)) : D("glassFileTreeDeleteMultiUndo", "Delete {0} items", l.length),
      progress: D("glassFileTreeDeleting", "Deleting\u2026")
    },
    b = () => {
      for (const {
        uri: y
      } of l) Qe_({
        deletedUriString: y.toString()
      });
    };
  try {
    await LFn(e, g({
      skipTrashBin: !d,
      ignoreIfNotExists: !1
    }), _), b();
  } catch (y) {
    if (d) {
      if (await r.confirm({
        title: La ? D("glassTrashFailWin", "Recycle Bin failed. Delete permanently instead?") : D("glassTrashFail", "Trash failed. Delete permanently instead?"),
        primaryLabel: D("glassPermDelete", "Delete Permanently"),
        destructive: !0
      })) try {
        await LFn(e, g({
          skipTrashBin: !0,
          ignoreIfNotExists: !0
        }), _), b();
      } catch (k) {
        a.error(sg(k));
      }
    } else a.error(sg(y));
  }
}
var iy_,
  vkc,
  ry_,
  PzC = L({
    "glass-file-tree-delete.js"() {
      "use strict";

      E(), bi(), Ri(), Rr(), Wj(), Lt(), OE(), ZI(), Hle(), ree(), KO(), vv(), xc(), dy(), fPt(), iy_ = "glass.fileTree.confirmDelete", vkc = "delete", ry_ = 5e6;
    }
  });
function sy_() {
  return `glass-file-tree-download:${xi()}`;
}
function MzC(t) {
  if (t.uris.length !== 1) return !1;
  const e = t.uri.scheme;
  return e === Mt.vscodeRemote ? !0 : e === Mt.cursorWorker && !t.isDirectory;
}
async function DzC(t, e) {
  const n = e.get(S7),
    i = e.get(a_),
    r = e.get(el),
    s = e.get(r9),
    o = Ta(t.uri),
    a = await s.userHome({
      preferLocal: !0
    }),
    l = st.joinPath(a, "Downloads", o),
    c = await n.showSaveDialog({
      availableFileSystems: [Mt.file],
      saveLabel: D("glassFileTreeDownloadButton", "Download"),
      title: D("glassFileTreeDownloadTitle", "Choose Where to Download"),
      defaultUri: l
    });
  if (c) try {
    await i.copy(t.uri, c, !0);
    const u = oy_;
    oy_ = r.notify({
      severity: ii.Info,
      message: D("glassFileTreeDownloaded", "Downloaded {0} to {1}", o, tbe(c.fsPath, a.fsPath)),
      id: sy_(),
      closeNotificationOnToastDismiss: !0
    }), u?.close();
  } catch (u) {
    r.notify({
      severity: ii.Error,
      message: D("glassFileTreeDownloadFailed", "Failed to download {0}: {1}", o, sg(u)),
      id: sy_(),
      sticky: !0,
      closeNotificationOnToastDismiss: !0
    });
  }
}
var oy_,
  NzC = L({
    "glass-file-tree-download.js"() {
      "use strict";

      E(), EL(), q$(), bi(), jx(), Yi(), Rr(), Sn(), ta(), Lt(), vv(), xc();
    }
  });
function ay_(t) {
  if (t.isDirectory || t.uris.length !== 1) return !1;
  const e = dg(t.activeWorkspace, _Ee);
  return cy_.has(t.uri.scheme) && e.guessLanguageIdByFilepathOrFirstLine(t.uri) === "html";
}
function ly_(t) {
  return Ra(t) ? Ude.FILE_CANCELED : t instanceof Error ? aM(t) : Ude.FILE_OTHER_ERROR;
}
async function LzC(t, e) {
  const n = e.workspaceConnectionService.connectionState;
  if (n.value !== "connected") return {
    kind: "unavailable"
  };
  const i = new Pt(),
    r = i.add(new Al());
  try {
    return await new Promise(s => {
      const o = () => {
        r.cancel(), s({
          kind: "unavailable"
        });
      };
      i.add(n.onChange(a => {
        a !== "connected" && o();
      })), i.add($l(o, dy_)), e.fileService.readFile(t, {
        limits: {
          size: hy_
        }
      }, r.token).then(a => s({
        kind: "read",
        content: a.value
      }), a => s(ly_(a) === Ude.FILE_CANCELED ? {
        kind: "unavailable"
      } : {
        kind: "readFailed",
        error: a
      }));
    });
  } finally {
    i.dispose();
  }
}