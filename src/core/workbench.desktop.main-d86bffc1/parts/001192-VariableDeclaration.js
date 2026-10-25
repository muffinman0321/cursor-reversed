var jQl,
  B8t,
  VQl = W({
    "SidebarCollapseClip.js"() {
      "use strict";

      I(), Ac(), Tf(), jQl = {
        animation: !0,
        animationDelay: !0,
        animationDirection: !0,
        animationDuration: !0,
        animationFillMode: !0,
        animationIterationCount: !0,
        animationName: !0,
        animationPlayState: !0,
        animationTimingFunction: !0,
        height: !0,
        maxHeight: !0,
        minHeight: !0,
        minWidth: !0,
        opacity: !0,
        overflow: !0,
        overflowX: !0,
        overflowY: !0,
        pointerEvents: !0,
        transform: !0,
        transition: !0,
        transitionBehavior: !0,
        transitionDelay: !0,
        transitionDuration: !0,
        transitionProperty: !0,
        transitionTimingFunction: !0,
        willChange: !0
      }, B8t = {
        root: {
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kIyJzY: "ui-1bqoo3p",
          k1ekBW: "ui-81m8l4 ui-4wkmsb",
          kAMwcw: "ui-a1l3pf",
          $$css: !0
        },
        collapsed: {
          kSiTet: "ui-g01cxk",
          kfzvcC: "ui-47corl",
          k3aq6I: "ui-1uqg51p",
          $$css: !0
        },
        collapsedZeroHeight: {
          kZKoxP: "ui-qtp20y",
          $$css: !0
        },
        collapsedCustomHeight: {
          kZKoxP: "ui-z0r7nf",
          $$css: !0
        },
        expanded: {
          kZKoxP: "ui-462h5n",
          kSiTet: "ui-1hc1fzr",
          kfzvcC: "ui-67bb7w",
          k3aq6I: "ui-nn1q72",
          $$css: !0
        }
      };
    }
  });
function qQl(e) {
  const t = e.getAttribute(YQl);
  if (t !== null && t !== "false") return !0;
  const n = e.tagName.toLowerCase();
  if (n === "a") return e.hasAttribute("href");
  if (zQl.has(n)) return !0;
  const i = e.getAttribute("contenteditable");
  if (i !== null && i !== "false") return !0;
  const r = e.getAttribute("role");
  return r !== null && KQl.has(r);
}
function xFi(e) {
  return typeof Element < "u" && e instanceof Element ? e : typeof Node < "u" && e instanceof Node ? e.parentElement : null;
}
function sHf(e) {
  const t = xFi(e.currentTarget),
    n = xFi(e.target);
  if (!t || !n || n === t || !t.contains(n)) return !1;
  let i = n;
  for (; i !== null && i !== t;) {
    if (qQl(i)) return !0;
    i = i.parentElement;
  }
  return !1;
}
var zQl,
  KQl,
  YQl,
  XQl = W({
    "interactive-child.js"() {
      "use strict";

      I(), zQl = new Set(["button", "input", "textarea", "select", "summary"]), KQl = new Set(["button", "link", "menuitem", "checkbox", "radio", "switch", "tab"]), YQl = "data-tray-interactive";
    }
  });
function wNs(e) {
  const t = {},
    n = {};
  for (const [i, r] of Object.entries(e)) {
    const s = i === "style" || i === "aria-id" || i.startsWith("data-") || i.startsWith("on");
    (s ? t : n)[i] = r;
  }
  return {
    row: t,
    control: n
  };
}
function CNs(e, t) {
  const n = e.currentTarget;
  let i = xFi(e.target);
  for (; i !== null && i !== n;) {
    if (i === t.current) return !1;
    if (qQl(i)) return !0;
    i = i.parentElement;
  }
  return !1;
}
function ZQl(e, t) {
  if (e.button !== 0 || e.defaultPrevented) return;
  const n = xFi(e.target);
  n !== null && t.current?.contains(n) || CNs(e, t) || (e.preventDefault(), t.current?.focus({
    preventScroll: !0,
    focusVisible: !1
  }));
}
var QQl = W({
  "row-control.js"() {
    "use strict";

    I(), XQl();
  }
});
import "./react-runtime/react/esm-jsx-runtime-production.js";
import "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as oHf, useContext as aHf } from "./react-runtime/react/esm-index-production.js";
function JQl(e) {
  const t = aHf(eJl);
  if (!t) throw new Error(`${e} must be used within SidebarProvider`);
  return t;
}
var eJl,
  cHf = W({
    "SidebarContext.js"() {
      "use strict";

      I(), eJl = oHf(null);
    }
  });
import "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lHf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as tJl, useContext as nJl, useEffect as uHf, useSyncExternalStore as dHf } from "./react-runtime/react/esm-index-production.js";
function hHf() {
  return nJl(iJl);
}
function pHf() {}
function mHf(e) {
  const t = lHf(16),
    {
      disabled: n,
      id: i,
      isHighlightControlled: r,
      ref: s
    } = e,
    o = nJl(rJl);
  let a, c;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== s ? (a = () => {
    if (!(!o || n)) return o.registerItem(i, s), () => {
      o.unregisterItem(i);
    };
  }, c = [n, i, o, s], t[0] = n, t[1] = i, t[2] = o, t[3] = s, t[4] = a, t[5] = c) : (a = t[4], c = t[5]), uHf(a, c);
  let l;
  t[6] !== n || t[7] !== i || t[8] !== r || t[9] !== o ? (l = g => !o || n || r ? pHf : o.subscribeToItem(i, g), t[6] = n, t[7] = i, t[8] = r, t[9] = o, t[10] = l) : l = t[10];
  const u = l;
  let h;
  t[11] !== n || t[12] !== i || t[13] !== r || t[14] !== o ? (h = () => !o || n || r ? !1 : o.isItemHighlighted(i), t[11] = n, t[12] = i, t[13] = r, t[14] = o, t[15] = h) : h = t[15];
  const p = h;
  return dHf(u, p, p);
}
var iJl,
  rJl,
  gHf = W({
    "SidebarNavigationContext.js"() {
      "use strict";

      I(), iJl = tJl(null), rJl = tJl(null);
    }
  });
import { jsx as Tde, jsxs as AFi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RFi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as fHf, useContext as vHf, useRef as _Hf, useId as bHf, cloneElement as yHf } from "./react-runtime/react/esm-index-production.js";
function sJl(e) {
  const t = vHf(TNs);
  if (!t) throw new Error(`${e} must be used within Sidebar.Section`);
  return t;
}
function SHf(e) {
  return typeof e == "object" && "element" in e;
}
function kHf(e) {
  const t = RFi(22);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    children: n,
    className: i,
    expanded: r,
    onExpandedChange: s,
    ref: o,
    ...a
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  let c;
  t[7] !== r || t[8] !== s ? (c = {
    expanded: r,
    onExpandedChange: s
  }, t[7] = r, t[8] = s, t[9] = c) : c = t[9];
  const l = c;
  let u;
  t[10] !== i ? (u = qr({
    rootClass: "ui-sidebar-section",
    stylexStyles: X$f(),
    className: i
  }), t[10] = i, t[11] = u) : u = t[11];
  const h = u,
    p = r || void 0;
  let g;
  t[12] !== n || t[13] !== l ? (g = Tde(TNs.Provider, {
    value: l,
    children: n
  }), t[12] = n, t[13] = l, t[14] = g) : g = t[14];
  let f;
  return t[15] !== o || t[16] !== h.className || t[17] !== h.style || t[18] !== a || t[19] !== p || t[20] !== g ? (f = Tde("section", {
    ref: o,
    className: h.className,
    style: h.style,
    "data-expanded": p,
    ...a,
    children: g
  }), t[15] = o, t[16] = h.className, t[17] = h.style, t[18] = a, t[19] = p, t[20] = g, t[21] = f) : f = t[21], f;
}
function wHf(e) {
  const t = RFi(53),
    {
      actions: n,
      actionsClassName: i,
      className: r,
      icon: s,
      onClick: o,
      onKeyDown: a,
      onMouseDown: c,
      ref: l,
      subtitle: u,
      title: h,
      trailingBand: p,
      ...g
    } = e,
    f = p === void 0 ? "default" : p,
    {
      expanded: v,
      onExpandedChange: b
    } = sJl("Sidebar.SectionHead"),
    y = IM(),
    w = !!n;
  let E;
  t[0] !== u ? (E = u?.trim(), t[0] = u, t[1] = E) : E = t[1];
  const x = E,
    A = x !== void 0 && x.length > 0,
    M = _Hf(null),
    D = bHf(),
    L = wNs(g),
    F = g["aria-label"] !== void 0 || g["aria-labelledby"] !== void 0 ? void 0 : D;
  let H;
  t[2] !== v || t[3] !== o || t[4] !== b ? (H = K => {
    b?.(!v), o?.(K);
  }, t[2] = v, t[3] = o, t[4] = b, t[5] = H) : H = t[5];
  const B = H;
  let G;
  t[6] !== v || t[7] !== b || t[8] !== a ? (G = K => {
    !CNs(K, M) && (K.key === "Enter" || K.key === " ") && (K.preventDefault(), b?.(!v)), a?.(K);
  }, t[6] = v, t[7] = b, t[8] = a, t[9] = G) : G = t[9];
  const j = G;
  let q;
  t[10] !== c ? (q = K => {
    c?.(K), ZQl(K, M);
  }, t[10] = c, t[11] = q) : q = t[11];
  const z = q;
  let Y;
  t[12] !== l ? (Y = [M, l], t[12] = l, t[13] = Y) : Y = t[13];
  const Z = sq(Y);
  let X;
  if (t[14] !== n || t[15] !== i || t[16] !== r || t[17] !== y || t[18] !== v || t[19] !== B || t[20] !== j || t[21] !== z || t[22] !== w || t[23] !== A || t[24] !== s || t[25] !== D || t[26] !== F || t[27] !== Z || t[28] !== L.control || t[29] !== L.row || t[30] !== h || t[31] !== f || t[32] !== x) {
    const K = Pn(Zee.marker, Zee.root, qQe.marker),
      Q = Pn(oJl, Zee.trigger),
      te = Pn(Zee.iconWrapper, qQe.iconWrapper),
      ee = Pn(qQe.icon, qQe.iconSwapHidden),
      ne = Pn(qQe.leadingFoldIcon, y === "rtl" && zEi.root),
      oe = Pn(Zee.content, qQe.content),
      ce = Pn(Zee.label, Dyt.text, qQe.label),
      le = Pn(Dyt.title),
      ue = Pn(Dyt.inlineSubtitle),
      de = Pn(Zee.end, f === "collection" ? Zee.endCollection : null),
      pe = Pn(Zee.actions, f === "collection" ? Zee.actionsCollection : null),
      fe = L.row,
      me = ri("ui-button ui-sidebar-menu-button ui-sidebar-section-head", K.className, r),
      Ce = K.style,
      ye = ri("ui-sidebar-menu-button-trigger", Q.className),
      ke = Q.style,
      Re = L.control,
      Ne = ri("ui-sidebar-menu-button-icon-wrapper", te.className),
      Ke = te.style,
      qe = SHf(s) ? yHf(s.element, {
        "aria-hidden": !0,
        className: ri("ui-sidebar-section-head-icon", ee.className, s.element.props.className)
      }) : Tde(ki, {
        name: typeof s == "string" ? s : v ? s.expanded : s.folded,
        "aria-hidden": "true",
        className: ri("ui-sidebar-section-head-icon", ee.className),
        style: ee.style
      }),
      je = ri("ui-sidebar-section-head-leading-fold-icon", ne.className);
    let it;
    t[34] !== ne || t[35] !== je ? (it = Tde(ki, {
      name: "chevron-down",
      "aria-hidden": "true",
      className: je,
      style: ne.style
    }), t[34] = ne, t[35] = je, t[36] = it) : it = t[36];
    let Ge;
    t[37] !== qe || t[38] !== it ? (Ge = AFi("div", {
      className: Ne,
      style: Ke,
      children: [qe, it]
    }), t[37] = qe, t[38] = it, t[39] = Ge) : Ge = t[39];
    let Xe;
    t[40] !== h ? (Xe = Tde("span", {
      className: ri("ui-sidebar-label-row-title", le.className),
      style: le.style,
      children: h
    }), t[40] = h, t[41] = Xe) : Xe = t[41];
    const Be = A ? Tde("span", {
      className: ri("ui-sidebar-label-row-inline-subtitle", ue.className),
      style: ue.style,
      children: x
    }) : null;
    let dt;
    t[42] !== D || t[43] !== Xe || t[44] !== Be ? (dt = Tde("div", {
      className: ri("ui-sidebar-menu-button-content", oe.className),
      style: oe.style,
      children: AFi($s, {
        id: D,
        size: "md",
        rootStyle: Zee.labelText,
        className: ri("ui-sidebar-menu-button-label", "ui-sidebar-label-row-text", ce.className),
        style: ce.style,
        children: [Xe, Be]
      })
    }), t[42] = D, t[43] = Xe, t[44] = Be, t[45] = dt) : dt = t[45];
    let et;
    t[46] !== v || t[47] !== F || t[48] !== Z || t[49] !== L.control || t[50] !== Ge || t[51] !== dt ? (et = AFi("div", {
      ref: Z,
      role: "button",
      tabIndex: 0,
      "aria-expanded": v,
      "aria-labelledby": F,
      className: ye,
      style: ke,
      "data-sidebar-row-trigger": "",
      ...Re,
      children: [Ge, dt]
    }), t[46] = v, t[47] = F, t[48] = Z, t[49] = L.control, t[50] = Ge, t[51] = dt, t[52] = et) : et = t[52], X = AFi("div", {
      ...fe,
      className: me,
      style: Ce,
      "data-sidebar-menu-button": "",
      "data-variant": "ghost",
      "data-section-head": "",
      "data-section-expanded": v || void 0,
      "data-has-actions": w || void 0,
      "data-trailing-band": f === "default" ? void 0 : f,
      onClick: B,
      onKeyDown: j,
      onMouseDown: z,
      children: [et, n ? Tde("div", {
        className: ri("ui-sidebar-menu-button-end", de.className),
        style: de.style,
        children: Tde("div", {
          className: ri("ui-sidebar-menu-button-actions", pe.className, i),
          style: pe.style,
          role: "presentation",
          onClick: THf,
          onKeyDown: CHf,
          children: Tde(LI, {
            buttonRootStyle: Zee.actionsControl,
            iconButtonIconSize: CFi,
            iconButtonRootStyle: Zee.actionsControl,
            iconButtonSize: "sm",
            iconButtonVariant: "text",
            children: n
          })
        })
      }) : null]
    }), t[14] = n, t[15] = i, t[16] = r, t[17] = y, t[18] = v, t[19] = B, t[20] = j, t[21] = z, t[22] = w, t[23] = A, t[24] = s, t[25] = D, t[26] = F, t[27] = Z, t[28] = L.control, t[29] = L.row, t[30] = h, t[31] = f, t[32] = x, t[33] = X;
  } else X = t[33];
  return X;
}
function CHf(e) {
  return e.stopPropagation();
}
function THf(e) {
  return e.stopPropagation();
}
function EHf(e) {
  const t = RFi(29);
  let n, i, r, s;
  t[0] !== e ? ({
    children: n,
    className: i,
    ref: s,
    ...r
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s) : (n = t[1], i = t[2], r = t[3], s = t[4]);
  const {
    expanded: o
  } = sJl("Sidebar.SectionContent");
  let a, c, l, u, h, p, g;
  t[5] !== i || t[6] !== r || t[7] !== o || t[8] !== s ? (c = Pn(Z$f()), a = GQl, u = r, h = s, t[16] !== i ? (p = ri("ui-sidebar-section-content-clip", i), t[16] = i, t[17] = p) : p = t[17], g = o, l = ri("ui-sidebar-section-content", c.className), t[5] = i, t[6] = r, t[7] = o, t[8] = s, t[9] = a, t[10] = c, t[11] = l, t[12] = u, t[13] = h, t[14] = p, t[15] = g) : (a = t[9], c = t[10], l = t[11], u = t[12], h = t[13], p = t[14], g = t[15]);
  let f;
  t[18] !== n || t[19] !== c.style || t[20] !== l ? (f = Tde("div", {
    className: l,
    style: c.style,
    children: n
  }), t[18] = n, t[19] = c.style, t[20] = l, t[21] = f) : f = t[21];
  let v;
  return t[22] !== a || t[23] !== u || t[24] !== h || t[25] !== p || t[26] !== g || t[27] !== f ? (v = Tde(a, {
    ...u,
    ref: h,
    className: p,
    expanded: g,
    children: f
  }), t[22] = a, t[23] = u, t[24] = h, t[25] = p, t[26] = g, t[27] = f, t[28] = v) : v = t[28], v;
}
function IHf(e) {
  const t = RFi(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = Tde("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-rbi8q3",
    "data-sidebar-nested-rows": "",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
var oJl,
  TNs,
  xHf = W({
    "SidebarSection.js"() {
      "use strict";

      I(), G5(), Ac(), mw(), ifs(), Tf(), QQl(), WQl(), VQl(), yh(), JU(), ip(), xM(), oJl = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, TNs = fHf(null);
    }
  });
import { c as AHf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function RHf(e) {
  const t = e.map(({
    target: n
  }) => n.scrollWidth > n.clientWidth);
  e.forEach(({
    target: n
  }, i) => {
    n.toggleAttribute("data-overflowing", t[i]);
  });
}
function MHf(e) {
  const t = e?.ownerDocument.defaultView?.ResizeObserver;
  if (!e || !t) return;
  let n = ENs.get(t);
  return n || (n = new t(RHf), ENs.set(t, n)), n.observe(e), () => n.unobserve(e);
}
function aJl() {
  return lJl.root;
}
function cJl(e) {
  const t = AHf(2);
  let n;
  return t[0] !== e ? (n = DHf(e), t[0] = e, t[1] = n) : n = t[1], n;
}
function DHf(e) {
  return t => MHf(t);
}
var lJl,
  ENs,
  PHf = W({
    "OverflowFade.js"() {
      "use strict";

      I(), lJl = {
        root: {
          "--overflow-fade-direction": "ui-1af040w ui-sltljf",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          khDVqt: "ui-uxw1ft",
          kg5iWk: "ui-brixnn",
          kX1K2I: "ui-1lfn0t3",
          $$css: !0
        }
      }, ENs = new WeakMap();
    }
  });
import { jsx as yk, jsxs as R_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NX } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as LHf, useContext as NHf, forwardRef as Ede, useState as MFi, useRef as DFi, useEffect as OHf, useId as Pyt } from "./react-runtime/react/esm-index-production.js";
function uJl() {
  return NHf(xNs);
}
function INs(e, t) {
  if (e === void 0) return t;
  if (typeof e == "number") return e;
  const n = parseFloat(e);
  return Number.isNaN(n) ? t : n;
}
function FHf(e) {
  const t = NX(8),
    {
      side: n,
      currentWidth: i,
      onMouseDown: r
    } = e;
  let s, o;
  t[0] !== n ? (s = Pn(IFi.root, n === "left" ? IFi.sideLeft : IFi.sideRight), o = ri("ui-sidebar-resize-handle", s.className), t[0] = n, t[1] = s, t[2] = o) : (s = t[1], o = t[2]);
  let a;
  return t[3] !== i || t[4] !== s.style || t[5] !== r || t[6] !== o ? (a = yk("div", {
    className: o,
    style: s.style,
    onMouseDown: r,
    role: "separator",
    tabIndex: 0,
    "aria-orientation": "vertical",
    "aria-valuenow": i,
    "aria-label": "Resize sidebar"
  }), t[3] = i, t[4] = s.style, t[5] = r, t[6] = o, t[7] = a) : a = t[7], a;
}
function BHf(e) {
  const t = NX(26);
  let n, i, r, s, o, a;
  if (t[0] !== e) {
    const {
      envIcon: p,
      envLabel: g,
      isActive: f,
      variant: v,
      className: b,
      ref: y,
      ...w
    } = e;
    i = p, r = g, a = v, n = b, o = y, s = w, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6];
  if (!i) return null;
  const c = a === "inline" ? Myt.inlineInMenuButton : Myt.trailingInMenuButton;
  let l;
  t[7] !== n || t[8] !== c ? (l = qr({
    rootClass: "ui-sidebar-environment-indicator",
    stylexStyles: [Myt.root, c],
    className: n
  }), t[7] = n, t[8] = c, t[9] = l) : l = t[9];
  const u = l;
  let h;
  if (t[10] !== i || t[11] !== r || t[12] !== s || t[13] !== o || t[14] !== u.className || t[15] !== u.style || t[16] !== a) {
    const p = Pn(Myt.iconWrap),
      g = Pn(Myt.icon),
      f = Pn(Myt.label),
      v = u.className,
      b = u.style,
      y = ri("ui-sidebar-environment-indicator__icon-wrap", p.className),
      w = p.style,
      E = ri("ui-sidebar-environment-indicator__icon", g.className);
    let x;
    t[18] !== i || t[19] !== g || t[20] !== E ? (x = yk(ki, {
      className: E,
      style: g.style,
      color: "tertiary",
      name: i
    }), t[18] = i, t[19] = g, t[20] = E, t[21] = x) : x = t[21];
    let A;
    t[22] !== p || t[23] !== y || t[24] !== x ? (A = yk("span", {
      className: y,
      style: w,
      children: x
    }), t[22] = p, t[23] = y, t[24] = x, t[25] = A) : A = t[25], h = R_e("span", {
      ref: o,
      className: v,
      style: b,
      "data-variant": a,
      ...s,
      children: [A, r ? yk("span", {
        className: ri("ui-sidebar-environment-indicator__label", f.className),
        style: f.style,
        children: r
      }) : null]
    }), t[10] = i, t[11] = r, t[12] = s, t[13] = o, t[14] = u.className, t[15] = u.style, t[16] = a, t[17] = h;
  } else h = t[17];
  return h;
}
function UHf() {
  const e = NX(1);
  let t;
  if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
    const n = Pn(J$f());
    t = yk(_Ns, {
      className: ri("ui-sidebar-separator", n.className)
    }), e[0] = t;
  } else t = e[0];
  return t;
}
function $Hf(e) {
  return e.stopPropagation();
}
function HHf(e) {
  return e.stopPropagation();
}
function WHf(e) {
  return e.stopPropagation();
}
function GHf(e) {
  return e.stopPropagation();
}