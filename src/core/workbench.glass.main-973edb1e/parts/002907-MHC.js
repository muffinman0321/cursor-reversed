function MHC(t) {
  const e = tSc(10),
    {
      manager: n,
      loadSnapEdges: i
    } = t;
  let r;
  e[0] !== n.deviceFrameBox ? (r = () => n.deviceFrameBox, e[0] = n.deviceFrameBox, e[1] = r) : r = e[1];
  const s = $M(r);
  let o;
  e[2] !== n ? (o = Q4v(n), e[2] = n, e[3] = o) : o = e[3];
  const a = o;
  let l;
  e[4] !== a ? (l = () => a, e[4] = a, e[5] = l) : l = e[5];
  const c = $M(l);
  let u;
  return e[6] !== s || e[7] !== i || e[8] !== c ? (u = s && c ? l9n(DHC, {
    frameBox: s,
    loadSnapEdges: i,
    viewport: c
  }) : null, e[6] = s, e[7] = i, e[8] = c, e[9] = u) : u = e[9], u;
}
function DHC(t) {
  const e = tSc(24),
    {
      frameBox: n,
      viewport: i,
      loadSnapEdges: r
    } = t,
    s = bv_(null);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = [], e[0] = o) : o = e[0];
  const [a, l] = nSc(o),
    [c, u] = nSc(null),
    [d, h] = nSc(null),
    p = bv_(null);
  let f;
  e[1] !== i.width ? (f = Math.round(i.width), e[1] = i.width, e[2] = f) : f = e[2];
  const g = Math.max(0, f);
  let _;
  e[3] !== i.height ? (_ = Math.round(i.height), e[3] = i.height, e[4] = _) : _ = e[4];
  const b = Math.max(0, _),
    y = i.scale > 0 ? i.scale : 1,
    S = Math.max(1, 1 / y);
  let k;
  e[5] !== b || e[6] !== g ? (k = Y => Y === "vertical" ? g : b, e[5] = b, e[6] = g, e[7] = k) : k = e[7];
  const w = k,
    T = (Y, Q) => {
      const X = s.current?.getBoundingClientRect();
      return X ? (Y === "vertical" ? Q.clientX - X.left : Q.clientY - X.top) / y : void 0;
    };
  let I;
  e[8] !== r ? (I = Y => {
    r().then(Q => {
      Y.pageEdges = Y.orientation === "vertical" ? Q.x : Q.y;
    }, OHC);
  }, e[8] = r, e[9] = I) : I = e[9];
  const A = I,
    P = LHC,
    M = (Y, Q) => {
      if (Q.button !== 0) return;
      Q.preventDefault(), Q.stopPropagation();
      const X = T(Y, Q);
      if (X === void 0) return;
      const ee = {
        id: xi(),
        orientation: Y,
        grabOffset: 0,
        pageEdges: []
      };
      p.current = ee, A(ee);
      const te = R1(Math.round(X), 0, w(Y));
      l(ie => [...ie, {
        id: ee.id,
        orientation: Y,
        position: te
      }]), u(ee.id), P(Q);
    },
    N = (Y, Q) => {
      if (Q.button !== 0) return;
      Q.preventDefault(), Q.stopPropagation();
      const X = T(Y.orientation, Q);
      if (X === void 0) return;
      const ee = {
        id: Y.id,
        orientation: Y.orientation,
        grabOffset: X - Y.position,
        pageEdges: []
      };
      p.current = ee, A(ee), u(Y.id), P(Q);
    },
    O = Y => {
      const Q = p.current;
      if (!Q) return;
      const X = T(Q.orientation, Y);
      if (X === void 0) return;
      const ee = w(Q.orientation),
        te = R1(Math.round(X - Q.grabOffset), 0, ee),
        ie = [0, ee, ...Q.pageEdges, ...a.filter(se => se.orientation === Q.orientation && se.id !== Q.id).map(NHC)],
        re = xHC(te, ie).position;
      l(se => se.map(oe => oe.id === Q.id ? {
        ...oe,
        position: re
      } : oe));
    };
  let U;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (U = Y => {
    l(Q => Q.filter(X => X.id !== Y)), h(Q => Q === Y ? null : Q);
  }, e[10] = U) : U = e[10];
  const j = U,
    $ = () => {
      const Y = p.current;
      Y && (p.current = null, u(null), l(Q => Q.filter(X => X.id !== Y.id || X.position >= iSc)));
    };
  let H;
  e[11] !== w ? (H = (Y, Q) => {
    if (Q.key === "Delete" || Q.key === "Backspace") {
      Q.preventDefault(), j(Y.id);
      return;
    }
    const X = Y.orientation === "vertical",
      ee = X ? "ArrowLeft" : "ArrowUp",
      te = X ? "ArrowRight" : "ArrowDown";
    if (Q.key !== ee && Q.key !== te) return;
    Q.preventDefault();
    const ie = (Q.shiftKey ? Lv_ : Nv_) * (Q.key === te ? 1 : -1),
      re = w(Y.orientation);
    l(se => se.map(oe => oe.id === Y.id ? {
      ...oe,
      position: R1(oe.position + ie, 0, re)
    } : oe));
  }, e[11] = w, e[12] = H) : H = e[12];
  const W = H;
  let z;
  e[13] !== n ? (z = Ma(nfe.clip(n)), e[13] = n, e[14] = z) : z = e[14];
  let K;
  e[15] !== b || e[16] !== S || e[17] !== y || e[18] !== g ? (K = Ma(nfe.root(g, b, y, S)), e[15] = b, e[16] = S, e[17] = y, e[18] = g, e[19] = K) : K = e[19];
  let G;
  return e[20] !== b || e[21] !== S || e[22] !== M ? (G = l9n(kv_, {
    length: b,
    mark: S,
    onStartGuide: M,
    orientation: "vertical"
  }), e[20] = b, e[21] = S, e[22] = M, e[23] = G) : G = e[23], l9n("div", {
    ...z,
    "data-component": "browser-viewport-rulers-clip",
    children: Sv_("div", {
      ...K,
      "aria-label": "Viewport rulers",
      "data-component": "browser-viewport-rulers",
      onLostPointerCapture: $,
      onPointerCancel: $,
      onPointerMove: O,
      onPointerUp: $,
      ref: s,
      role: "group",
      children: [l9n(kv_, {
        length: g,
        mark: S,
        onStartGuide: M,
        orientation: "horizontal"
      }), G, a.map(Y => {
        const Q = Y.orientation === "vertical",
          X = c === Y.id || d === Y.id;
        return yv_("button", {
          ...Ma(nfe.guide, Q ? nfe.verticalGuide(Y.position) : nfe.horizontalGuide(Y.position)),
          "aria-label": RHC(Y.orientation, Y.position),
          "data-guide-orientation": Y.orientation,
          key: Y.id,
          onDoubleClick: () => j(Y.id),
          onKeyDown: ee => W(Y, ee),
          onPointerDown: ee => N(Y, ee),
          onPointerEnter: () => h(Y.id),
          onPointerLeave: () => h(ee => ee === Y.id ? null : ee),
          title: "Drag to move \xB7 Double-click to remove",
          type: "button"
        }, l9n("span", {
          ...Ma(nfe.guideLine, Q ? nfe.verticalGuideLine(S) : nfe.horizontalGuideLine(S)),
          "aria-hidden": "true"
        }), Sv_("span", {
          ...{
            0: {
              className: "glass-10l6tqk glass-j8oexa glass-fn1xvj glass-18zih8k glass-42x0ya glass-1awj2ng glass-vwhms9 glass-k50ysn glass-o5v014 glass-ss6m8b glass-uxw1ft glass-47corl glass-g01cxk glass-wa60dl glass-1c42kn3 glass-1cb1t30"
            },
            2: {
              className: "glass-10l6tqk glass-j8oexa glass-fn1xvj glass-18zih8k glass-42x0ya glass-1awj2ng glass-vwhms9 glass-k50ysn glass-o5v014 glass-ss6m8b glass-uxw1ft glass-47corl glass-g01cxk glass-mhk92p glass-1nrll8i glass-uuh30"
            },
            1: {
              className: "glass-10l6tqk glass-j8oexa glass-fn1xvj glass-18zih8k glass-42x0ya glass-1awj2ng glass-vwhms9 glass-k50ysn glass-o5v014 glass-ss6m8b glass-uxw1ft glass-47corl glass-wa60dl glass-1c42kn3 glass-1cb1t30 glass-1hc1fzr"
            },
            3: {
              className: "glass-10l6tqk glass-j8oexa glass-fn1xvj glass-18zih8k glass-42x0ya glass-1awj2ng glass-vwhms9 glass-k50ysn glass-o5v014 glass-ss6m8b glass-uxw1ft glass-47corl glass-mhk92p glass-1nrll8i glass-uuh30 glass-1hc1fzr"
            }
          }[!!Q << 1 | !!X << 0],
          "aria-hidden": "true",
          children: [Y.position, "px"]
        }));
      })]
    })
  });
}
function NHC(t) {
  return t.position;
}
function LHC(t) {
  if (!t.currentTarget.hasPointerCapture(t.pointerId)) try {
    t.currentTarget.setPointerCapture(t.pointerId);
  } catch {}
}
function OHC() {}
function kv_(t) {
  const e = tSc(16),
    {
      orientation: n,
      length: i,
      mark: r,
      onStartGuide: s
    } = t,
    o = n === "horizontal";
  let a;
  e[0] !== r || e[1] !== o ? (a = Ma(nfe.strip, o ? nfe.topStrip(r) : nfe.leftStrip(r)), e[0] = r, e[1] = o, e[2] = a) : a = e[2];
  const l = o ? "Drag from top ruler to add horizontal guide" : "Drag from left ruler to add vertical guide";
  let c;
  e[3] !== s || e[4] !== n ? (c = h => s(n, h), e[3] = s, e[4] = n, e[5] = c) : c = e[5];
  let u;
  if (e[6] !== i || e[7] !== o) {
    let h;
    e[9] !== o ? (h = p => yv_("span", {
      ...Ma(nfe.numeral, o ? nfe.topNumeral(p) : nfe.leftNumeral(p)),
      "aria-hidden": "true",
      key: p
    }, p), e[9] = o, e[10] = h) : h = e[10], u = AHC(i).map(h), e[6] = i, e[7] = o, e[8] = u;
  } else u = e[8];
  let d;
  return e[11] !== a || e[12] !== l || e[13] !== c || e[14] !== u ? (d = l9n("button", {
    ...a,
    "aria-label": l,
    onPointerDown: c,
    tabIndex: -1,
    type: "button",
    children: u
  }), e[11] = a, e[12] = l, e[13] = c, e[14] = u, e[15] = d) : d = e[15], d;
}
var wv_,
  Cv_,
  Tv_,
  Ev_,
  Iv_,
  xv_,
  Av_,
  Rv_,
  Pv_,
  Mv_,
  iSc,
  rSc,
  Dv_,
  Nv_,
  Lv_,
  tji,
  hht,
  nji,
  nfe,
  FHC = L({
    "browser-viewport-rulers.react.js"() {
      "use strict";

      E(), nf(), aF(), ta(), h7(), I2t(), wv_ = {
        kVAEAm: "glass-10l6tqk",
        kY2c9j: "glass-1w0boku",
        kVQacm: "glass-b3r6kr",
        kfzvcC: "glass-47corl",
        $$css: !0
      }, Cv_ = {
        kVAEAm: "glass-10l6tqk",
        kbCHJM: "glass-u96u03",
        k87sOh: "glass-13vifvy",
        k3aq6I: "glass-sqj5wx",
        k3nNDw: "glass-1hj3fc7",
        kVQacm: "glass-b3r6kr",
        kfzvcC: "glass-47corl",
        kGVxlE: "glass-1iotiob",
        $$css: !0
      }, Tv_ = {
        kbCHJM: "glass-u96u03",
        kCIrl2: "glass-3m8u43",
        k87sOh: "glass-13vifvy",
        kZKoxP: "glass-1kpxq89",
        kkrTdU: "glass-yozgr7",
        kKwaWg: "glass-1e87kdn",
        kgSjnq: "glass-l6w4ww",
        kz484i: "glass-1w3jsh0",
        $$css: !0
      }, Ev_ = {
        k87sOh: "glass-13vifvy",
        krVfgx: "glass-1ey2m1c",
        kbCHJM: "glass-u96u03",
        kzqmXN: "glass-smyaan",
        kkrTdU: "glass-icojor",
        kKwaWg: "glass-1e87kdn",
        kgSjnq: "glass-1sjb3z5",
        kz484i: "glass-9wwp8f",
        $$css: !0
      }, Iv_ = {
        k87sOh: "glass-1nl0pjx",
        k3aq6I: "glass-uuh30",
        $$css: !0
      }, xv_ = {
        kbCHJM: "glass-1rgg377",
        k3aq6I: "glass-clszuv",
        $$css: !0
      }, Av_ = {
        k87sOh: "glass-13vifvy",
        krVfgx: "glass-1ey2m1c",
        kzqmXN: "glass-smyaan",
        k3aq6I: "glass-uuh30",
        kkrTdU: "glass-icojor",
        $$css: !0
      }, Rv_ = {
        kbCHJM: "glass-u96u03",
        kCIrl2: "glass-3m8u43",
        kZKoxP: "glass-1kpxq89",
        k3aq6I: "glass-1cb1t30",
        kkrTdU: "glass-yozgr7",
        $$css: !0
      }, Pv_ = {
        k87sOh: "glass-13vifvy",
        krVfgx: "glass-1ey2m1c",
        kbCHJM: "glass-1nrll8i",
        $$css: !0
      }, Mv_ = {
        kbCHJM: "glass-u96u03",
        kCIrl2: "glass-3m8u43",
        k87sOh: "glass-wa60dl",
        $$css: !0
      }, iSc = 12, rSc = 100, Dv_ = 5, Nv_ = 1, Lv_ = 10, tji = "rgb(0 0 0 / 0.4)", hht = "rgb(0 0 0 / 0.7)", nji = "rgb(0 0 0 / 0.75)", nfe = {
        clip: t => [wv_, {
          kbCHJM: t.left != null ? "glass-gq9j65" : t.left,
          k87sOh: t.top != null ? "glass-jbys53" : t.top,
          kzqmXN: t.width != null ? "glass-5lhr3w" : t.width,
          kZKoxP: t.height != null ? "glass-16ye13r" : t.height,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.left),
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.top),
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.width),
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t.height)
        }],
        root: (t, e, n, i) => [Cv_, {
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          kZKoxP: e != null ? "glass-16ye13r" : e,
          $$css: !0
        }, {
          "--x-width": (r => typeof r == "number" ? r + "px" : r ?? void 0)(t),
          "--x-height": (r => typeof r == "number" ? r + "px" : r ?? void 0)(e),
          "--x-transform": `scale(${n})` != null ? `scale(${n})` : void 0,
          "--x-boxShadow": `inset 0 ${i}px 0 ${nji}, inset ${i}px 0 0 ${nji}` != null ? `inset 0 ${i}px 0 ${nji}, inset ${i}px 0 0 ${nji}` : void 0
        }],
        strip: {
          kVAEAm: "glass-10l6tqk",
          kY2c9j: "glass-htitgo",
          kmVPX3: "glass-1717udv",
          kMzoRj: "glass-c342km",
          ksu8eU: "glass-ng3xce",
          kWkggS: "glass-12oubec",
          kfzvcC: "glass-67bb7w",
          $$css: !0
        },
        topStrip: t => [Tv_, {
          "--x-backgroundImage": `repeating-linear-gradient(to right, ${tji} 0 ${t}px, transparent ${t}px 5px), repeating-linear-gradient(to right, ${hht} 0 ${t}px, transparent ${t}px 50px), repeating-linear-gradient(to right, ${hht} 0 ${t}px, transparent ${t}px 100px)` != null ? `repeating-linear-gradient(to right, ${tji} 0 ${t}px, transparent ${t}px 5px), repeating-linear-gradient(to right, ${hht} 0 ${t}px, transparent ${t}px 50px), repeating-linear-gradient(to right, ${hht} 0 ${t}px, transparent ${t}px 100px)` : void 0
        }],
        leftStrip: t => [Ev_, {
          "--x-backgroundImage": `repeating-linear-gradient(to bottom, ${tji} 0 ${t}px, transparent ${t}px 5px), repeating-linear-gradient(to bottom, ${hht} 0 ${t}px, transparent ${t}px 50px), repeating-linear-gradient(to bottom, ${hht} 0 ${t}px, transparent ${t}px 100px)` != null ? `repeating-linear-gradient(to bottom, ${tji} 0 ${t}px, transparent ${t}px 5px), repeating-linear-gradient(to bottom, ${hht} 0 ${t}px, transparent ${t}px 50px), repeating-linear-gradient(to bottom, ${hht} 0 ${t}px, transparent ${t}px 100px)` : void 0
        }],
        numeral: {
          kVAEAm: "glass-10l6tqk",
          kGuDYH: "glass-dzlmae",
          k63SB2: "glass-k50ysn",
          kLWn49: "glass-o5v014",
          kcqcaj: "glass-ss6m8b",
          kMwMTN: "glass-2bleyh",
          kfzvcC: "glass-47corl",
          kfSwDN: "glass-87ps6o",
          $$css: !0
        },
        topNumeral: t => [Iv_, {
          kbCHJM: t != null ? "glass-gq9j65" : t,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        leftNumeral: t => [xv_, {
          k87sOh: t != null ? "glass-jbys53" : t,
          $$css: !0
        }, {
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        guide: {
          kVAEAm: "glass-10l6tqk",
          kY2c9j: "glass-1vjfegm",
          k1xSpc: "glass-1lliihq",
          kmVPX3: "glass-1717udv",
          kMzoRj: "glass-c342km",
          ksu8eU: "glass-ng3xce",
          kWkggS: "glass-jbqb8w",
          kfzvcC: "glass-67bb7w",
          kI3sdo: "glass-1a2a7pz glass-6btj9b",
          $$css: !0
        },
        verticalGuide: t => [Av_, {
          kbCHJM: t != null ? "glass-gq9j65" : t,
          $$css: !0
        }, {
          "--x-left": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        horizontalGuide: t => [Rv_, {
          k87sOh: t != null ? "glass-jbys53" : t,
          $$css: !0
        }, {
          "--x-top": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        guideLine: {
          kVAEAm: "glass-10l6tqk",
          kWkggS: "glass-1xydgpv",
          kfzvcC: "glass-47corl",
          $$css: !0
        },
        verticalGuideLine: t => [Pv_, {
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        horizontalGuideLine: t => [Mv_, {
          kZKoxP: t != null ? "glass-16ye13r" : t,
          $$css: !0
        }, {
          "--x-height": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      };
    }
  });
function BHC() {
  const t = Ut.getComputedStyle(Ut.document.documentElement),
    e = t.getPropertyValue("--vscode-scrollbarSlider-background").trim() || "rgba(121,121,121,0.4)",
    n = t.getPropertyValue("--vscode-scrollbarSlider-hoverBackground").trim() || "rgba(121,121,121,0.7)";
  return {
    thumb: e,
    thumbHover: n
  };
}
function Ov_() {
  const {
    thumb: t,
    thumbHover: e
  } = BHC();
  return ["(function(){", "var e=document.getElementById('cursor-scrollbar-override');", "if(e)e.remove();", "var s=document.createElement('style');", "s.id='cursor-scrollbar-override';", `s.textContent=${JSON.stringify([`*{scrollbar-width:thin!important;scrollbar-color:${t} transparent!important}`, "::-webkit-scrollbar{width:8px!important;height:8px!important;background:transparent!important}", "::-webkit-scrollbar-track{background:transparent!important}", `::-webkit-scrollbar-thumb{background:${t}!important;border-radius:4px!important}`, `::-webkit-scrollbar-thumb:hover{background:${e}!important}`, "::-webkit-scrollbar-corner{background:transparent!important}"].join(""))};`, "(document.head||document.documentElement).appendChild(s)", "})()"].join("");
}
var UHC = L({
  "browser-webview-scrollbar.js"() {
    "use strict";

    E(), Ns();
  }
});
import { createContext as jHC, useContext as $HC } from "./react-runtime/react/esm-index-production.js";
function sSc() {
  return $HC(oSc) ?? Fv_;
}
var oSc,
  Fv_,
  aSc,
  y9s = L({
    "editor-panel-content-interaction.js"() {
      "use strict";

      E(), oSc = jHC(void 0), Fv_ = () => {}, aSc = "--editor-panel-fullscreen-composer-inset";
    }
  });
import { c as HHC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as WHC } from "./react-runtime/react/esm-index-production.js";
function GHC(t) {
  const e = HHC(13);
  let n;
  e[0] !== t ? (n = f => {
    const g = t.onDidChangeBookmarkBarVisible(f);
    return () => g.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = () => t.getIsBookmarkBarVisible(qo.PROFILE), e[2] = t, e[3] = r) : r = e[3];
  const o = WHC(i, r);
  let a;
  e[4] !== t ? (a = () => t.getBookmarkBarItems(qo.PROFILE), e[4] = t, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    isEqual: bW
  }, e[6] = c) : c = e[6];
  const u = Lp(t.onDidChangeBookmarkBar, l, c);
  let d;
  e[7] !== t ? (d = f => {
    t.setIsBookmarkBarVisible(f, qo.PROFILE);
  }, e[7] = t, e[8] = d) : d = e[8];
  const h = d;
  let p;
  return e[9] !== o || e[10] !== u || e[11] !== h ? (p = {
    items: u,
    isVisible: o,
    setVisible: h
  }, e[9] = o, e[10] = u, e[11] = h, e[12] = p) : p = e[12], p;
}
var qHC = L({
  "use-bookmark-bar-state.react.js"() {
    "use strict";

    E(), x8(), w_(), fu();
  }
});
function zHC(t) {
  return `(() => {
  const root = document.documentElement;
  if (!root) return false;
  let sheet = window.__cursorDesignXraySheet;
  if (${t}) {
    if (!sheet) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(${JSON.stringify(jv_)});
      window.__cursorDesignXraySheet = sheet;
    }
    if (!document.adoptedStyleSheets.includes(sheet)) {
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    }
    root.setAttribute(${JSON.stringify(iji)}, "true");
    return true;
  }
  root.removeAttribute(${JSON.stringify(iji)});
  if (sheet) {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
  }
  return false;
})()`;
}
function VHC() {
  return `(() => {
  const vv = window.visualViewport;
  const scale = vv ? vv.scale : 1;
  const offsetLeft = vv ? vv.offsetLeft : 0;
  const offsetTop = vv ? vv.offsetTop : 0;
  const visibleRight = offsetLeft + (vv ? vv.width : window.innerWidth);
  const visibleBottom = offsetTop + (vv ? vv.height : window.innerHeight);
  const x = new Set();
  const y = new Set();
  const nodes = document.querySelectorAll(${JSON.stringify($v_)});
  let counted = 0;
  for (let index = 0; index < nodes.length && counted < ${Hv_}; index++) {
    const box = nodes[index].getBoundingClientRect();
    if (box.width < 2 || box.height < 2) continue;
    // A scrolled page's first boxes in document order are off screen.
    if (box.right <= offsetLeft || box.left >= visibleRight || box.bottom <= offsetTop || box.top >= visibleBottom) continue;
    counted++;
    x.add(Math.round((box.left - offsetLeft) * scale));
    x.add(Math.round((box.right - offsetLeft) * scale));
    y.add(Math.round((box.top - offsetTop) * scale));
    y.add(Math.round((box.bottom - offsetTop) * scale));
  }
  return { x: [...x], y: [...y] };
})()`;
}
function Bv_(t) {
  return Array.isArray(t) ? t.filter(e => typeof e == "number" && Number.isFinite(e)) : [];
}
function KHC(t) {
  if (typeof t != "object" || t === null) return {
    x: [],
    y: []
  };
  const {
    x: e,
    y: n
  } = t;
  return {
    x: Bv_(e),
    y: Bv_(n)
  };
}
var iji,
  lSc,
  Uv_,
  jv_,
  $v_,
  Hv_,
  Wv_ = L({
    "design-inspection-scripts.js"() {
      "use strict";

      E(), iji = "data-cursor-design-xray", lSc = ["[data-cursor-picker-highlight]", "[data-cursor-picker-pill]", "[data-cursor-picker-hover-preview]", "[data-cursor-picker-multiselect]", "[data-cursor-picker-shimmer]", "[data-cursor-picker-shimmer-sweep]"], Uv_ = lSc.flatMap(t => [t, `${t} *`]).join(", "), jv_ = `[${iji}="true"], [${iji}="true"] *:not(${Uv_}) {
  /* glass-important-ok: guest page CSS we do not own commonly clears outline on focusable elements */
  outline: 1px solid rgb(58 150 221 / 0.72) !important;
  /* glass-important-ok: guest page CSS we do not own can set its own outline-offset */
  outline-offset: -1px !important;
}`, $v_ = "div, section, header, main, nav, footer, article, aside, button, img, svg, h1, h2, h3, h4, p, li, ul, ol", Hv_ = 400;
    }
  });
import { c as Gv_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as YHC, useState as qv_ } from "./react-runtime/react/esm-index-production.js";
function XHC(t, e) {
  const n = Gv_(9),
    [i, r] = qv_(!1),
    [s, o] = qv_(!1);
  !e && (i || s) && (r(!1), o(!1)), QHC(t, e && i);
  let a;
  n[0] !== t ? (a = async () => KHC(await t?.executeJavaScriptInIsolatedWorld(VHC())), n[0] = t, n[1] = a) : a = n[1];
  const l = a;
  let c;
  n[2] !== e || n[3] !== s || n[4] !== i ? (c = e ? {
    xray: i,
    rulers: s,
    onXrayChange: r,
    onRulersChange: o
  } : void 0, n[2] = e, n[3] = s, n[4] = i, n[5] = c) : c = n[5];
  let u;
  return n[6] !== l || n[7] !== c ? (u = {
    toggles: c,
    loadSnapEdges: l
  }, n[6] = l, n[7] = c, n[8] = u) : u = n[8], u;
}
function QHC(t, e) {
  const n = Gv_(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    if (!t || !e) return;
    const s = a => {
      t.executeJavaScriptInIsolatedWorld(zHC(a)).catch(ZHC);
    };
    s(!0);
    const o = t.onDidFinishLoad(() => s(!0));
    return () => {
      o.dispose(), s(!1);
    };
  }, r = [e, t], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), YHC(i, r);
}
function ZHC() {}