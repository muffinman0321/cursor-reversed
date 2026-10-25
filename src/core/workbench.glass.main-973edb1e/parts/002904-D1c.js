function D1c(t) {
  const e = WjC(4),
    {
      children: n,
      "data-component": i,
      onWheel: r
    } = t;
  let s;
  return e[0] !== n || e[1] !== i || e[2] !== r ? (s = GjC("div", {
    "data-component": i,
    onWheel: r,
    className: "glass-10l6tqk glass-49nx5i glass-1nrll8i glass-uuh30 glass-ezivpi glass-1w9995s glass-uxw1ft glass-78zum5 glass-6s0dn4 glass-11twubx glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-1va4qhv glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1g5a2ak glass-1i4c3av glass-14cu5b6 glass-1vjfegm",
    children: n
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = s) : s = e[3], s;
}
var QUi,
  m9s = L({
    "glass-floating-toolbar.react.js"() {
      "use strict";

      E(), QUi = {
        contentClearance: {
          kGO01o: "glass-xdqlo5",
          k9lH4S: "glass-150j5g8",
          $$css: !0
        },
        outsidePanelEdge: {
          "--editor-panel-fullscreen-composer-inset": "glass-1cdtvkx",
          $$css: !0
        }
      };
    }
  });
import { c as N1c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as qjC, useRef as zjC, useState as VjC } from "./react-runtime/react/esm-index-production.js";
import { jsx as E7, jsxs as uht, Fragment as Dg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function L1c(t) {
  return `${Math.round(t * 100)}%`;
}
function Ng_(t) {
  const e = N1c(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = E7(Jt, {
    color: "tertiary",
    numeric: !0,
    size: "sm",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function Lg_(t) {
  const e = N1c(23),
    {
      "aria-label": n,
      onCommit: i,
      placement: r,
      value: s
    } = t,
    [o, a] = VjC(void 0);
  o !== void 0 && o.base !== s && a(void 0);
  const l = o?.base === s ? o.text : void 0,
    c = zjC(!1);
  let u, d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => (c.current = !1, () => {
    c.current = !0;
  }), d = [], e[0] = u, e[1] = d) : (u = e[0], d = e[1]), qjC(u, d);
  let h;
  e[2] !== i || e[3] !== l || e[4] !== s ? (h = () => {
    const N = l === void 0 ? Number.NaN : Number.parseInt(l, 10);
    Number.isFinite(N) && N !== s && i(N), a(void 0);
  }, e[2] = i, e[3] = l, e[4] = s, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== p ? (f = N => {
    c.current || !N.currentTarget.checkVisibility() ? a(void 0) : p();
  }, e[6] = p, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] !== s ? (_ = N => {
    a({
      text: N.target.value.replace(/[^0-9]/g, ""),
      base: s
    });
  }, e[8] = s, e[9] = _) : _ = e[9];
  const b = _;
  let y;
  e[10] !== p ? (y = N => {
    N.key === "Enter" ? (N.preventDefault(), p()) : N.key === "Escape" && (N.preventDefault(), a(void 0));
  }, e[10] = p, e[11] = y) : y = e[11];
  const S = y,
    k = r === "header",
    w = k ? onn.dimensionInputHeader : onn.dimensionInput,
    T = k ? "rounded" : "pill",
    I = k ? "md" : "lg",
    A = l ?? String(s);
  let P;
  e[12] !== n || e[13] !== g || e[14] !== b || e[15] !== S || e[16] !== A ? (P = E7(Fu.Input, {
    "aria-label": n,
    inputMode: "numeric",
    onBlur: g,
    onChange: b,
    onKeyDown: S,
    rootStyle: onn.dimensionText,
    spellCheck: !1,
    value: A
  }), e[12] = n, e[13] = g, e[14] = b, e[15] = S, e[16] = A, e[17] = P) : P = e[17];
  let M;
  return e[18] !== P || e[19] !== w || e[20] !== T || e[21] !== I ? (M = E7(Fu.Root, {
    rootStyle: w,
    shape: T,
    size: I,
    variant: "ghost",
    children: P
  }), e[18] = P, e[19] = w, e[20] = T, e[21] = I, e[22] = M) : M = e[22], M;
}
function KjC(t) {
  const e = N1c(66),
    {
      dispatch: n,
      layout: i,
      placement: r,
      scale: s,
      state: o
    } = t,
    a = r === "header",
    l = a ? "bottom" : "top",
    c = a ? "bottom-start" : "top-start",
    u = a ? "rounded" : "pill",
    d = a ? "md" : "lg";
  let h;
  e[0] !== n || e[1] !== o.deviceId ? (h = se => {
    se !== o.deviceId && n({
      kind: "selectDevice",
      deviceId: se
    });
  }, e[0] = n, e[1] = o.deviceId, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] !== n ? (f = se => n({
    kind: "setSize",
    width: se
  }), e[3] = n, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] !== n ? (_ = se => n({
    kind: "setSize",
    height: se
  }), e[5] = n, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== n || e[8] !== o.zoom ? (y = se => {
    se !== o.zoom && n({
      kind: "setZoom",
      zoom: se
    });
  }, e[7] = n, e[8] = o.zoom, e[9] = y) : y = e[9];
  const S = y;
  let k;
  e[10] !== n ? (k = () => n({
    kind: "rotate"
  }), e[10] = n, e[11] = k) : k = e[11];
  const w = k,
    T = d9s(o.deviceId)?.label ?? O1c;
  let I;
  e[12] !== T || e[13] !== u || e[14] !== d ? (I = E7(mn.Trigger, {
    children: E7(gne, {
      "aria-label": "Device",
      rootStyle: onn.device,
      shape: u,
      size: d,
      variant: "ghost",
      children: T
    })
  }), e[12] = T, e[13] = u, e[14] = d, e[15] = I) : I = e[15];
  const A = o.deviceId;
  let P, M;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (M = E7(mn.RadioItem, {
    closeOnSelect: !0,
    indicatorPosition: "leading",
    value: r9n,
    children: O1c
  }), P = A1c.map(XjC), e[16] = P, e[17] = M) : (P = e[16], M = e[17]);
  let N;
  e[18] !== p || e[19] !== o.deviceId ? (N = uht(mn.RadioGroup, {
    "aria-label": "Device",
    onValueChange: p,
    value: A,
    children: [M, P]
  }), e[18] = p, e[19] = o.deviceId, e[20] = N) : N = e[20];
  let O;
  e[21] !== c || e[22] !== N ? (O = E7(mn.Content, {
    "aria-label": "Device",
    placement: c,
    children: N
  }), e[21] = c, e[22] = N, e[23] = O) : O = e[23];
  let U;
  e[24] !== O || e[25] !== I ? (U = uht(mn, {
    children: [I, O]
  }), e[24] = O, e[25] = I, e[26] = U) : U = e[26];
  let j;
  e[27] !== b || e[28] !== w || e[29] !== g || e[30] !== a || e[31] !== i || e[32] !== r || e[33] !== l || e[34] !== o ? (j = i === "full" && uht("div", {
    className: "glass-jp7ctv glass-7logv7",
    children: [E7(j5e, {
      "aria-hidden": !0,
      orientation: "vertical"
    }), C1c(o) ? uht(Dg_, {
      children: [E7(Lg_, {
        "aria-label": "Viewport width",
        onCommit: g,
        placement: r,
        value: o.width
      }), E7(Jt, {
        color: "tertiary",
        rootStyle: onn.times,
        size: "sm",
        children: "\xD7"
      }), E7(Lg_, {
        "aria-label": "Viewport height",
        onCommit: b,
        placement: r,
        value: o.height
      })]
    }) : uht(Jt, {
      color: "tertiary",
      numeric: !0,
      rootStyle: onn.presetSize,
      children: [o.width, " \xD7 ", o.height]
    }), E7(Cs, {
      content: E7(to, {
        title: "Rotate"
      }),
      placement: l,
      children: E7(co, {
        "aria-label": "Rotate viewport",
        disabled: !Cg_(o),
        icon: "arrows-ccw-angular",
        onClick: w,
        rounded: !0,
        size: a ? "lg" : "md",
        iconSize: "base"
      })
    })]
  }), e[27] = b, e[28] = w, e[29] = g, e[30] = a, e[31] = i, e[32] = r, e[33] = l, e[34] = o, e[35] = j) : j = e[35];
  let $;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? ($ = E7(j5e, {
    "aria-hidden": !0,
    orientation: "vertical"
  }), e[36] = $) : $ = e[36];
  let H;
  e[37] !== o.zoom ? (H = o.zoom === "fit" ? "Fit" : L1c(o.zoom), e[37] = o.zoom, e[38] = H) : H = e[38];
  let W;
  e[39] !== H || e[40] !== u || e[41] !== d ? (W = E7(mn.Trigger, {
    children: E7(gne, {
      "aria-label": "Zoom",
      shape: u,
      size: d,
      variant: "ghost",
      children: H
    })
  }), e[39] = H, e[40] = u, e[41] = d, e[42] = W) : W = e[42];
  const z = o.zoom;
  let K;
  e[43] !== s || e[44] !== o.zoom ? (K = o.zoom === "fit" ? E7(Ng_, {
    children: L1c(s)
  }) : void 0, e[43] = s, e[44] = o.zoom, e[45] = K) : K = e[45];
  let G;
  e[46] !== K ? (G = E7(mn.RadioItem, {
    closeOnSelect: !0,
    indicatorPosition: "leading",
    trailing: K,
    value: "fit",
    children: "Fit"
  }), e[46] = K, e[47] = G) : G = e[47];
  let Y;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Y = R1c.map(YjC), e[48] = Y) : Y = e[48];
  let Q;
  e[49] !== S || e[50] !== o.zoom || e[51] !== G ? (Q = uht(mn.RadioGroup, {
    "aria-label": "Zoom",
    onValueChange: S,
    value: z,
    children: [G, Y]
  }), e[49] = S, e[50] = o.zoom, e[51] = G, e[52] = Q) : Q = e[52];
  let X;
  e[53] !== c || e[54] !== Q ? (X = E7(mn.Content, {
    "aria-label": "Zoom",
    placement: c,
    children: Q
  }), e[53] = c, e[54] = Q, e[55] = X) : X = e[55];
  let ee;
  e[56] !== W || e[57] !== X ? (ee = uht(mn, {
    children: [W, X]
  }), e[56] = W, e[57] = X, e[58] = ee) : ee = e[58];
  let te;
  e[59] !== U || e[60] !== j || e[61] !== ee ? (te = uht(Dg_, {
    children: [U, j, $, ee]
  }), e[59] = U, e[60] = j, e[61] = ee, e[62] = te) : te = e[62];
  const ie = te;
  let re;
  return e[63] !== ie || e[64] !== a ? (re = a ? E7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    "data-component": "browser-device-toolbar",
    children: ie
  }) : E7(D1c, {
    "data-component": "browser-device-toolbar",
    children: ie
  }), e[63] = ie, e[64] = a, e[65] = re) : re = e[65], re;
}
function YjC(t) {
  return E7(mn.RadioItem, {
    closeOnSelect: !0,
    indicatorPosition: "leading",
    value: t,
    children: L1c(t)
  }, t);
}
function XjC(t) {
  return E7(mn.RadioItem, {
    closeOnSelect: !0,
    indicatorPosition: "leading",
    trailing: uht(Ng_, {
      children: [t.width, " \xD7 ", t.height]
    }),
    value: t.id,
    children: t.label
  }, t.id);
}
var onn,
  O1c,
  QjC = L({
    "browser-device-toolbar.react.js"() {
      "use strict";

      E(), Rt(), XUi(), m9s(), onn = {
        device: {
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        dimensionInput: {
          kzqmXN: "glass-1247r65",
          $$css: !0
        },
        dimensionInputHeader: {
          kzqmXN: "glass-187nhsf",
          "--ui-input-group-padding-inline": "glass-2cwehn",
          "--ui-input-group-padding-block": "glass-1we15r7",
          $$css: !0
        },
        dimensionText: {
          k9WMMc: "glass-2b8uid",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        times: {
          kZCmMZ: "glass-1qdp5ne",
          kwRFfy: "glass-1czcfko",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        presetSize: {
          kZCmMZ: "glass-22095l",
          kwRFfy: "glass-196pc8s",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        }
      }, O1c = "Responsive";
    }
  });
import { c as F1c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as B1c, useLayoutEffect as Og_, useRef as U1c, useState as ZjC, useSyncExternalStore as JjC } from "./react-runtime/react/esm-index-production.js";
import { flushSync as e$C } from "./react-runtime/react-dom/esm-index-production.js";
function t$C(t) {
  return t === void 0 || t.width >= Ug_ ? "full" : t.width >= jg_ ? "compact" : "hidden";
}
function Fg_() {
  const t = F1c(2),
    e = Qe(Zr);
  let n;
  return t[0] !== e ? (n = (i, r) => {
    e.trackEvent("glass.browser.responsive_design_mode", {
      action: i,
      deviceId: r?.deviceId,
      width: r?.width,
      height: r?.height,
      zoom: typeof r?.zoom == "number" ? r.zoom : void 0
    });
  }, t[0] = e, t[1] = n) : n = t[1], n;
}
function n$C(t) {
  const e = GAe(t);
  return () => e.dispose();
}
function Bg_() {
  return E8(Ut);
}
function i$C(t, e, n) {
  const i = F1c(18),
    {
      reloadOnDeviceChange: r
    } = n;
  let s;
  i[0] !== t?.responsiveDesignMode ? (s = t?.responsiveDesignMode.map(r$C), i[0] = t?.responsiveDesignMode, i[1] = s) : s = i[1];
  const o = s,
    a = $M(() => o) ?? !1,
    l = e && a,
    c = Fg_(),
    u = U1c(t);
  let d;
  i[2] !== e || i[3] !== t || i[4] !== r ? (d = () => {
    if (u.current !== t) {
      u.current = t;
      return;
    }
    t && (!e || t.responsiveDesignMode.get() === void 0) && t.setDeviceEmulation(void 0, {
      reload: r
    });
  }, i[2] = e, i[3] = t, i[4] = r, i[5] = d) : d = i[5];
  let h;
  i[6] !== e || i[7] !== a || i[8] !== t || i[9] !== r ? (h = [e, a, t, r], i[6] = e, i[7] = a, i[8] = t, i[9] = r, i[10] = h) : h = i[10], B1c(d, h);
  let p;
  i[11] !== e || i[12] !== t || i[13] !== c ? (p = _ => {
    if (!t || !e || t.responsiveDesignMode.get() !== void 0 === _) return;
    const b = _ ? t.lastResponsiveDesignMode ?? P1c : void 0;
    t.setResponsiveDesignMode(b, {
      animate: !0
    }), c(_ ? "enter" : "exit", b);
  }, i[11] = e, i[12] = t, i[13] = c, i[14] = p) : p = i[14];
  const f = p;
  let g;
  return i[15] !== l || i[16] !== f ? (g = {
    isActive: l,
    setActive: f
  }, i[15] = l, i[16] = f, i[17] = g) : g = i[17], g;
}
function r$C(t) {
  return t !== void 0;
}
function s$C(t, e, n) {
  const i = F1c(41),
    {
      reloadOnDeviceChange: r
    } = n,
    s = $M(() => t.devtoolsDockWidth) ?? 0,
    [o, a] = ZjC(void 0),
    l = U1c(null),
    c = U1c(null);
  let u, d;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    const W = l.current;
    if (!W) return;
    const z = new ResizeObserver(K => {
      const G = K[0]?.contentRect;
      !G || G.width === 0 || G.height === 0 || e$C(() => {
        a(Y => Y && Y.width === G.width && Y.height === G.height ? Y : {
          width: G.width,
          height: G.height
        });
      });
    });
    return z.observe(W), () => z.disconnect();
  }, d = [], i[0] = u, i[1] = d) : (u = i[0], d = i[1]), B1c(u, d);
  const h = JjC(n$C, Bg_, Bg_);
  let p, f;
  i[2] !== o || i[3] !== e || i[4] !== h ? (p = o ? jjC(e, o, {
    zoomFactor: h
  }) : 1, f = o ? $jC(e, o, {
    scale: p,
    inset: _g_
  }) : void 0, i[2] = o, i[3] = e, i[4] = h, i[5] = p, i[6] = f) : (p = i[5], f = i[6]);
  const g = f,
    _ = g !== void 0;
  let b, y;
  i[7] !== _ || i[8] !== t || i[9] !== r || i[10] !== p || i[11] !== e || i[12] !== h ? (b = () => {
    _ && t.setDeviceEmulation(HjC(e, {
      scale: p,
      zoomFactor: h
    }), {
      reload: r
    });
  }, y = [_, t, r, p, e, h], i[7] = _, i[8] = t, i[9] = r, i[10] = p, i[11] = e, i[12] = h, i[13] = b, i[14] = y) : (b = i[13], y = i[14]), B1c(b, y);
  let S, k;
  i[15] !== _ || i[16] !== t ? (S = () => {
    const W = c.current;
    if (!(!_ || !W)) return t.setDeviceFrame(W), () => t.clearDeviceFrame(W);
  }, k = [t, _], i[15] = _, i[16] = t, i[17] = S, i[18] = k) : (S = i[17], k = i[18]), Og_(S, k);
  let w;
  i[19] !== t ? (w = () => {
    const W = c.current;
    W && t.setDeviceFrame(W);
  }, i[19] = t, i[20] = w) : w = i[20], Og_(w);
  const T = Fg_();
  let I;
  i[21] !== t ? (I = W => {
    const z = t.responsiveDesignMode.get();
    if (!z) return;
    const K = Tg_(z, W);
    return t.setResponsiveDesignMode(K), K;
  }, i[21] = t, i[22] = I) : I = i[22];
  const A = I;
  let P;
  i[23] !== A || i[24] !== T ? (P = W => {
    const z = A(W);
    z && T(j1c[W.kind], z);
  }, i[23] = A, i[24] = T, i[25] = P) : P = i[25];
  const M = P;
  let N;
  i[26] !== A ? (N = W => {
    A({
      kind: "setSize",
      ...W
    });
  }, i[26] = A, i[27] = N) : N = i[27];
  const O = N;
  let U;
  i[28] !== t.responsiveDesignMode || i[29] !== T ? (U = () => {
    const W = t.responsiveDesignMode.get();
    W && T(j1c.setSize, W);
  }, i[28] = t.responsiveDesignMode, i[29] = T, i[30] = U) : U = i[30];
  const j = U;
  let $;
  i[31] !== o ? ($ = t$C(o), i[31] = o, i[32] = $) : $ = i[32];
  let H;
  return i[33] !== s || i[34] !== M || i[35] !== j || i[36] !== g || i[37] !== O || i[38] !== p || i[39] !== $ ? (H = {
    scale: p,
    frame: g,
    devtoolsDockWidth: s,
    toolbarLayout: $,
    stageRef: l,
    frameRef: c,
    dispatch: M,
    resize: O,
    endResize: j
  }, i[33] = s, i[34] = M, i[35] = j, i[36] = g, i[37] = O, i[38] = p, i[39] = $, i[40] = H) : H = i[40], H;
}
var Ug_,
  jg_,
  j1c,
  $g_ = L({
    "use-browser-responsive-design-mode.react.js"() {
      "use strict";

      E(), R_(), Ns(), h7(), Ss(), Yn(), yg_(), XUi(), Ug_ = 440, jg_ = 120, j1c = {
        selectDevice: "select_device",
        setSize: "resize",
        rotate: "rotate",
        setZoom: "zoom"
      };
    }
  });
import { c as Hg_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createPortal as o$C } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as ZUi, jsxs as Wg_, Fragment as a$C } from "./react-runtime/react/esm-jsx-runtime-production.js";
function l$C(t) {
  const e = Hg_(5);
  let n;
  e[0] !== t.manager.responsiveDesignMode ? (n = () => t.manager.responsiveDesignMode, e[0] = t.manager.responsiveDesignMode, e[1] = n) : n = e[1];
  const i = $M(n);
  let r;
  return e[2] !== t || e[3] !== i ? (r = i ? ZUi(c$C, {
    ...t,
    state: i
  }) : null, e[2] = t, e[3] = i, e[4] = r) : r = e[4], r;
}
function c$C(t) {
  const e = Hg_(32),
    {
      manager: n,
      reloadOnDeviceChange: i,
      state: r,
      toolbarHost: s
    } = t;
  let o;
  e[0] !== i ? (o = {
    reloadOnDeviceChange: i
  }, e[0] = i, e[1] = o) : o = e[1];
  const {
      scale: a,
      frame: l,
      devtoolsDockWidth: c,
      toolbarLayout: u,
      stageRef: d,
      frameRef: h,
      dispatch: p,
      resize: f,
      endResize: g
    } = s$C(n, r, o),
    _ = s.kind === "floating",
    b = _ ? u : "full";
  let y;
  e[2] !== p || e[3] !== b || e[4] !== a || e[5] !== r || e[6] !== s.kind ? (y = b !== "hidden" && ZUi(KjC, {
    dispatch: p,
    layout: b,
    placement: s.kind,
    scale: a,
    state: r
  }), e[2] = p, e[3] = b, e[4] = a, e[5] = r, e[6] = s.kind, e[7] = y) : y = e[7];
  const S = y;
  let k;
  e[8] !== _ ? (k = Ma(f9s.stage, _ && QUi.contentClearance), e[8] = _, e[9] = k) : k = e[9];
  let w;
  e[10] !== g || e[11] !== l || e[12] !== h || e[13] !== f || e[14] !== a || e[15] !== r ? (w = l && ZUi("div", {
    ...Ma(f9s.deviceFrame(l)),
    "data-component": "browser-device-frame",
    ref: h,
    children: C1c(r) && ZUi(FjC, {
      height: r.height,
      onResize: f,
      onResizeEnd: g,
      scale: a,
      width: r.width
    })
  }), e[10] = g, e[11] = l, e[12] = h, e[13] = f, e[14] = a, e[15] = r, e[16] = w) : w = e[16];
  const T = _ && S;
  let I;
  e[17] !== d || e[18] !== k || e[19] !== w || e[20] !== T ? (I = Wg_("div", {
    ...k,
    ref: d,
    children: [w, T]
  }), e[17] = d, e[18] = k, e[19] = w, e[20] = T, e[21] = I) : I = e[21];
  let A;
  e[22] !== S || e[23] !== s.kind || e[24] !== s.slot ? (A = s.kind === "header" && s.slot && o$C(S, s.slot), e[22] = S, e[23] = s.kind, e[24] = s.slot, e[25] = A) : A = e[25];
  let P;
  e[26] !== c ? (P = c > 0 && ZUi("div", {
    ...Ma(f9s.devtoolsDockSpacer(c))
  }), e[26] = c, e[27] = P) : P = e[27];
  let M;
  return e[28] !== I || e[29] !== A || e[30] !== P ? (M = Wg_(a$C, {
    children: [I, A, P]
  }), e[28] = I, e[29] = A, e[30] = P, e[31] = M) : M = e[31], M;
}
var Gg_,
  qg_,
  f9s,
  u$C = L({
    "browser-device-stage.react.js"() {
      "use strict";

      E(), nf(), h7(), yg_(), QjC(), XUi(), m9s(), $g_(), Gg_ = {
        kmuXW: "glass-2lah0s",
        $$css: !0
      }, qg_ = {
        kVAEAm: "glass-1n2onr6",
        kmuXW: "glass-2lah0s",
        kWkggS: "glass-12peec7",
        kGVxlE: "glass-19r4qoi",
        $$css: !0
      }, f9s = {
        stage: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kXHlph: "glass-6ikm8r",
          kORKVm: "glass-10wlt62",
          $$css: !0
        },
        devtoolsDockSpacer: t => [Gg_, {
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        deviceFrame: t => [qg_, {
          kzqmXN: t.width != null ? "glass-5lhr3w" : t.width,
          kZKoxP: t.height != null ? "glass-16ye13r" : t.height,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.width),
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.height)
        }]
      };
    }
  });
import { c as d$C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as h$C } from "./react-runtime/react/esm-index-production.js";
import { jsx as $1c, jsxs as zg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function p$C(t) {
  const e = d$C(11),
    {
      isOpen: n,
      inspection: i,
      onDeviceSlotChange: r
    } = t,
    s = aK(),
    [o, a] = h$C(!n);
  !n && !o && a(!0);
  const l = (s || !o) && uMt.instant,
    c = !n && uMt.closed;
  let u;
  e[0] !== l || e[1] !== c ? (u = [uMt.row, l, c], e[0] = l, e[1] = c, e[2] = u) : u = e[2];
  let d;
  e[3] !== r ? (d = $1c("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-euugli glass-12h1iku glass-1eoccv6",
    ref: r
  }), e[3] = r, e[4] = d) : d = e[4];
  let h;
  e[5] !== i ? (h = i && zg_("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx",
    children: [$1c(Fn, {
      "aria-label": "Toggle X-ray mode",
      leadingIcon: "eye",
      onClick: () => i.onXrayChange(!i.xray),
      pressed: i.xray,
      rootStyle: [uMt.inspectionToggle, i.xray && uMt.inspectionTogglePressed],
      variant: "ghost",
      children: "X-ray"
    }), $1c(Fn, {
      "aria-label": "Toggle rulers",
      leadingIcon: "ruler",
      onClick: () => i.onRulersChange(!i.rulers),
      pressed: i.rulers,
      rootStyle: [uMt.inspectionToggle, i.rulers && uMt.inspectionTogglePressed],
      variant: "ghost",
      children: "Rulers"
    })]
  }), e[5] = i, e[6] = h) : h = e[6];
  let p;
  return e[7] !== u || e[8] !== d || e[9] !== h ? (p = zg_(oLs, {
    rootStyle: u,
    children: [d, h]
  }), e[7] = u, e[8] = d, e[9] = h, e[10] = p) : p = e[10], p;
}
var uMt,
  m$C = L({
    "browser-device-toolbar-row.react.js"() {
      "use strict";

      E(), Rt(), lK(), aLs(), uMt = {
        row: {
          kEafiO: "glass-972fbf",
          kL6WhQ: "glass-1g95lbd",
          kVQacm: "glass-7giv3",
          kZKoxP: "glass-12tj2o0 glass-1mwaauq",
          kSiTet: "glass-1hc1fzr glass-4itv7f",
          k1ekBW: "glass-eq3l4a",
          kIyJzY: "glass-9dyr19",
          kAMwcw: "glass-l405pv",
          kzIqYQ: "glass-d00j3c",
          $$css: !0
        },
        instant: {
          kIyJzY: "glass-1mq3mr6",
          $$css: !0
        },
        closed: {
          k1xSpc: "glass-1s85apg",
          kZKoxP: "glass-qtp20y",
          kSiTet: "glass-g01cxk",
          $$css: !0
        },
        inspectionToggle: {
          kOIVth: "glass-11twubx",
          $$css: !0
        },
        inspectionTogglePressed: {
          kWkggS: "glass-1pj7kjj",
          kMwMTN: "glass-7gtcl5",
          $$css: !0
        }
      };
    }
  });
function f$C(t) {
  return t === "localhost" || t === "127.0.0.1" || t === "0:0:0:0:0:0:0:1" || t === "[0:0:0:0:0:0:0:1]" || t === "::1" || t === "[::1]";
}
function g$C(t) {
  return t === "0.0.0.0" || t === "0:0:0:0:0:0:0:0" || t === "[0:0:0:0:0:0:0:0]" || t === "::" || t === "[::]";
}
function v$C(t) {
  if (!t) return;
  const e = URL.parse(t);
  if (e === null || !e.port || !f$C(e.hostname) && !g$C(e.hostname)) return;
  const n = Number(e.port);
  if (!(!Number.isInteger(n) || n <= 0)) return n;
}
function _$C({
  url: t,
  loadError: e,
  loadErrorDetails: n,
  displayedLocalPort: i,
  isHttpError: r
}) {
  const s = e.trim(),
    o = n?.trim(),
    a = [Kg_];
  return t && a.push(`URL: ${t}`), i !== void 0 && a.push(`Local port: ${i}`), a.push(`Category: ${r ? "HTTP error" : "Connection failure"}`), s && a.push(`Error: ${s}`), o && o !== s && a.push(`Details: ${o}`), a.push("", "Please help me figure out the most likely cause and the fastest next checks."), a.join(`
`);
}
function Vg_(t) {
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
function b$C({
  existingText: t,
  existingRichText: e,
  prompt: n
}) {
  const i = lG(e),
    r = dX(e) ?? t,
    s = r.trim().length > 0,
    o = s ? `${r.trimEnd()}

${n}` : n;
  if (!i) return {
    text: o,
    richText: o
  };
  const a = {
    ...i,
    content: s ? [...i.content] : []
  };
  s && a.content.push(Vg_(""));
  for (const c of n.split(`
`)) a.content.push(Vg_(c));
  const l = JSON.stringify(a);
  return {
    text: o,
    richText: l
  };
}
var Kg_,
  y$C = L({
    "browser-error-prompt.js"() {
      "use strict";

      E(), KI(), Kg_ = "Browser error to investigate:";
    }
  });
import { c as S$C } from "./react-runtime/react/esm-compiler-runtime-production.js";
function k$C(t) {
  const e = t.getBookmarkBarItems(qo.PROFILE);
  if (e.length === 0) return W1c;
  const n = [];
  for (const i of e) V4(i) ? n.push(...i.children) : n.push(i);
  return {
    bookmarkBarItems: e,
    favorites: n.length === 0 ? H1c : n
  };
}
function w$C(t) {
  const e = t.getHistory();
  return e.length === 0 ? G1c : e;
}
function C$C(t) {
  const e = S$C(9);
  let n;
  e[0] !== t ? (n = () => t ? k$C(t) : W1c, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    isEqual: bW
  }, e[2] = r) : r = e[2];
  const s = Lp(t?.onDidChangeBookmarkBar, i, r);
  let o;
  e[3] !== t ? (o = () => t ? w$C(t) : G1c, e[3] = t, e[4] = o) : o = e[4];
  const a = o;
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    isEqual: bW
  }, e[5] = l) : l = e[5];
  const c = Lp(t?.onDidChangeHistory, a, l);
  let u;
  return e[6] !== s || e[7] !== c ? (u = {
    bookmarkData: s,
    history: c
  }, e[6] = s, e[7] = c, e[8] = u) : u = e[8], u;
}
var Yg_,
  H1c,
  W1c,
  G1c,
  T$C = L({
    "use-browser-favorites-sidebar-data.react.js"() {
      "use strict";

      E(), x8(), sTe(), w_(), fu(), Yg_ = [], H1c = [], W1c = {
        bookmarkBarItems: Yg_,
        favorites: H1c
      }, G1c = [];
    }
  });
import { c as ann } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as E$C, useCallback as q1c, useContext as z1c, useEffect as JUi, useMemo as Xg_, useRef as Cee, useState as nXe } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ub, jsxs as rQ, Fragment as eji } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Qg_(t, e) {
  const n = e.trim();
  if (!n) return [t];
  const i = t.toLowerCase(),
    r = n.toLowerCase(),
    s = [];
  let o = 0,
    a = i.indexOf(r),
    l = 0;
  for (; a !== -1;) a > o && s.push(t.slice(o, a)), s.push(Ub("span", {
    className: "glass-1wd3ewq glass-117znxw glass-1nrfd8m glass-16gx4na glass-uvn51i glass-1v8xtx2",
    children: t.slice(a, a + n.length)
  }, l++)), o = a + n.length, a = i.indexOf(r, o);
  return o < t.length && s.push(t.slice(o)), s.length > 0 ? s : [t];
}
function Zg_(t, e = t.title || t.url) {
  return t.customName || e || t.url;
}
function I$C(t) {
  const e = new Date(),
    n = new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime(),
    i = n - v9s,
    r = n - 7 * v9s,
    s = n - 30 * v9s,
    o = new Map(),
    a = [];
  for (const l of t) {
    let c;
    l.lastVisited >= n ? c = "Today" : l.lastVisited >= i ? c = "Yesterday" : l.lastVisited >= r ? c = "Last 7 days" : l.lastVisited >= s ? c = "Last 30 days" : c = "Older";
    let u = o.get(c);
    u || (u = [], o.set(c, u), a.push(c)), u.push(l);
  }
  return a.map(l => ({
    label: l,
    entries: o.get(l) ?? []
  }));
}
function x$C(t, e) {
  let n;
  const i = [];
  for (const r of t) if (!V4(r)) r.url === e ? n = r : i.push(r);else {
    const s = [];
    for (const o of r.children) o.url === e ? n = o : s.push(o);
    i.push({
      ...r,
      children: s
    });
  }
  return {
    filtered: i,
    bookmark: n
  };
}
function g9s(t, e) {
  const n = t.getBoundingClientRect(),
    i = Array.from(t.children).filter(r => !r.dataset.dropIndicator);
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = s.getBoundingClientRect();
    if (e < o.top) return {
      kind: "between",
      index: r,
      indicatorY: o.top - n.top
    };
    const a = s.dataset.folderId;
    if (a) {
      const c = s.querySelector("[data-browser-favorites-folder-header]");
      if (c) {
        const h = c.getBoundingClientRect(),
          p = h.top + h.height / 2;
        if (e < p) return {
          kind: "between",
          index: r,
          indicatorY: h.top - n.top
        };
        if (e <= h.bottom) return {
          kind: "on-folder",
          folderId: a
        };
      }
      const u = s.querySelector("[data-browser-favorites-folder-content]"),
        d = s.querySelector("[data-browser-favorites-folder-children]");
      if (u && d && d.children.length > 0) {
        const h = u.getBoundingClientRect();
        if (h.height > 0 && e <= h.bottom) {
          const p = Array.from(d.children);
          for (let g = 0; g < p.length; g++) {
            const _ = p[g].getBoundingClientRect(),
              b = _.top + _.height / 2;
            if (e < b) return {
              kind: "in-folder",
              folderId: a,
              childIndex: g,
              indicatorY: _.top - n.top
            };
          }
          const f = p[p.length - 1];
          return {
            kind: "in-folder",
            folderId: a,
            childIndex: p.length,
            indicatorY: f.getBoundingClientRect().bottom - n.top
          };
        }
      }
      continue;
    }
    const l = o.top + o.height / 2;
    if (e < l) return {
      kind: "between",
      index: r,
      indicatorY: o.top - n.top
    };
  }
  if (i.length > 0) {
    const r = i[i.length - 1];
    return {
      kind: "between",
      index: i.length,
      indicatorY: r.getBoundingClientRect().bottom - n.top
    };
  }
  return {
    kind: "between",
    index: 0,
    indicatorY: 0
  };
}
function A$C({
  children: t,
  isPointOverPage: e,
  onDragActiveChange: n,
  onDragOverPageChange: i,
  onDropOnPage: r
}) {
  const [s, o] = nXe(null),
    a = Cee(!1),
    l = Cee(null),
    c = Cee(null),
    u = Cee(e);
  u.current = e;
  const d = Cee(r);
  d.current = r;
  const h = Cee(i);
  h.current = i;
  const p = Cee(n);
  p.current = n, JUi(() => () => {
    c.current?.(), c.current = null;
  }, []);
  const f = q1c((_, b) => {
      if (_.button !== 0) return;
      const y = _.clientX,
        S = _.clientY,
        k = _.currentTarget,
        w = k.ownerDocument,
        T = w.defaultView ?? window,
        I = k.getBoundingClientRect(),
        A = _.clientX - I.left,
        P = _.clientY - I.top;
      let M = !1,
        N = !1,
        O = null,
        U = null;
      const j = z => {
          const K = z.clientX - y,
            G = z.clientY - S;
          if (!M && Math.sqrt(K * K + G * G) > 5 && (M = !0, a.current = !0, o(b), p.current?.(!0), O = w.createElement("style"), O.textContent = "* { cursor: grabbing !important; }", w.head.appendChild(O), U = k.cloneNode(!0), U.style.position = "fixed", U.style.width = `${I.width}px`, U.style.opacity = "0.7", U.style.pointerEvents = "none", U.style.zIndex = "9999", U.style.transition = "none", U.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)", U.style.willChange = "transform", w.body.appendChild(U)), M && U && (U.style.left = `${z.clientX - A}px`, U.style.top = `${z.clientY - P}px`), M) {
            const Y = u.current(z.clientX, z.clientY);
            Y !== N && (N = Y, h.current?.(Y && b.type === "browser-url"));
          }
        },
        $ = z => {
          z.preventDefault();
        },
        H = () => {
          w.removeEventListener("mousemove", j), w.removeEventListener("mouseup", W), w.removeEventListener("selectstart", $), O?.remove(), U?.remove(), h.current?.(!1), p.current?.(!1);
        },
        W = z => {
          c.current?.(), c.current = null, M && (u.current(z.clientX, z.clientY) && b.type === "browser-url" ? d.current(b.url, z.clientY) : l.current?.(b, z.clientX, z.clientY)), o(null), T.requestAnimationFrame(() => {
            a.current = !1;
          });
        };
      w.addEventListener("mousemove", j), w.addEventListener("mouseup", W), w.addEventListener("selectstart", $), c.current = H;
    }, []),
    g = Xg_(() => ({
      onItemMouseDown: f,
      draggedData: s,
      didDragRef: a,
      dropTargetFolderId: null,
      isReordering: !1,
      internalDropRef: l
    }), [f, s]);
  return Ub(s9n.Provider, {
    value: g,
    children: t
  });
}