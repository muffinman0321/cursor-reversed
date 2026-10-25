async function MXC() {
  ywc || (ywc = Promise.resolve().then(() => (PXC(), J1_))), Swc || (Swc = gtg(Gp.asBrowserUri(b0_), y0_));
  const [t, e] = await Promise.all([ywc, Swc]);
  return t.GlobalWorkerOptions.workerPort = e, t;
}
async function DXC(t) {
  const e = await MXC(),
    n = new Uint8Array(t);
  return await kwc(() => e.getDocument({
    data: n,
    isEvalSupported: !1,
    disableAutoFetch: !0
  }).promise);
}
function n7s(t) {
  kwc(() => t.destroy()).catch(Sr);
}
async function _0_(t, e) {
  const {
    width: n,
    height: i
  } = (await t.getPage(e)).getViewport({
    scale: 1
  });
  return {
    width: n,
    height: i
  };
}
async function NXC(t, {
  fallback: e,
  isCancelled: n
}) {
  const i = [];
  for (let r = 1; r <= t.numPages; r++) {
    if (n()) return;
    try {
      i.push(await _0_(t, r));
    } catch {
      i.push(e);
    }
  }
  return n() ? void 0 : i;
}
function LXC(t, e) {
  const n = t.width * t.height,
    i = e.displayScale * e.devicePixelRatio,
    r = i > 0 ? i : 1;
  if (!(n > 0)) return r;
  const s = e.viewportWidth * e.viewportHeight * e.devicePixelRatio ** 2,
    o = s > 0 ? Math.min(wwc, s * S0_) : wwc;
  return Math.min(r, Math.sqrt(o / n), Cwc / t.width, Cwc / t.height);
}
function OXC(t, e) {
  const n = t.getViewport({
      scale: 1
    }),
    i = {
      width: n.width,
      height: n.height
    },
    r = t.getViewport({
      scale: LXC(i, e)
    });
  return {
    pageSize: i,
    viewport: r,
    canvasWidth: Math.max(1, Math.floor(r.width)),
    canvasHeight: Math.max(1, Math.floor(r.height))
  };
}
var b0_,
  y0_,
  ywc,
  Swc,
  kwc,
  S0_,
  wwc,
  Cwc,
  k0_ = L({
    "glass-pdfjs-loader.js"() {
      "use strict";

      E(), b9e(), bi(), Yi(), EXC(), b0_ = "vs/glass/browser/media/pdf.worker.min.mjs", y0_ = "pdfjs", kwc = TXC(), S0_ = 8, wwc = 1 << 24, Cwc = 32767;
    }
  });
import { c as FXC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Twc, useState as w0_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as BXC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C0_(t) {
  t.width = 0, t.height = 0;
}
function UXC(t, e) {
  return Hji.get(t)?.scale === e;
}
function Ewc(t) {
  const e = Hji.get(t);
  e && (Hji.delete(t), e.canvas.remove(), C0_(e.canvas));
}
function jXC(t, e) {
  Ewc(t), e.canvas.className = T0_, t.replaceChildren(e.canvas), Hji.set(t, e);
}
function $XC(t, e) {
  t.getPage(e).then(n => n.cleanup(), () => {});
}
function HXC({
  doc: t,
  pageNumber: e,
  scale: n,
  page: i,
  viewport: r
}) {
  let s = !1,
    o;
  return (async () => {
    const a = i.ownerDocument.createElement("canvas");
    let l = !1;
    try {
      const c = await t.getPage(e);
      if (s) return;
      const u = i.ownerDocument.defaultView,
        d = OXC(c, {
          displayScale: n,
          devicePixelRatio: u && u.devicePixelRatio > 0 ? u.devicePixelRatio : 1,
          viewportWidth: r.clientWidth || 800,
          viewportHeight: r.clientHeight || 600
        });
      a.width = d.canvasWidth, a.height = d.canvasHeight;
      const h = a.getContext("2d", {
        alpha: !1
      });
      if (!h || (xwc.add(i), o = c.render({
        canvasContext: h,
        viewport: d.viewport,
        canvas: a
      }), await o.promise, s)) return;
      jXC(i, {
        canvas: a,
        scale: n
      }), l = !0;
    } catch {} finally {
      l || C0_(a);
    }
  })(), () => {
    s = !0, o?.cancel();
  };
}
function WXC(t) {
  const e = FXC(22),
    {
      doc: n,
      pageNumber: i,
      width: r,
      height: s,
      scale: o,
      visibility: a,
      viewport: l,
      isActive: c
    } = t,
    [u, d] = w0_(null),
    [h, p] = w0_("release");
  let f, g;
  e[0] !== u || e[1] !== a ? (f = () => {
    if (u) return a.observe(u, p);
  }, g = [u, a], e[0] = u, e[1] = a, e[2] = f, e[3] = g) : (f = e[2], g = e[3]), Twc(f, g);
  let _, b;
  e[4] !== h || e[5] !== n || e[6] !== c || e[7] !== u || e[8] !== i || e[9] !== o || e[10] !== l ? (_ = () => {
    if (u) {
      if (h === "release") {
        Ewc(u), xwc.delete(u) && $XC(n, i);
        return;
      }
      if (!(h === "retain" || !c || UXC(u, o))) return HXC({
        doc: n,
        pageNumber: i,
        scale: o,
        page: u,
        viewport: l
      });
    }
  }, b = [h, n, c, u, i, o, l], e[4] = h, e[5] = n, e[6] = c, e[7] = u, e[8] = i, e[9] = o, e[10] = l, e[11] = _, e[12] = b) : (_ = e[11], b = e[12]), Twc(_, b);
  let y, S;
  e[13] !== u ? (y = () => {
    if (u) return () => {
      Ewc(u);
    };
  }, S = [u], e[13] = u, e[14] = y, e[15] = S) : (y = e[14], S = e[15]), Twc(y, S);
  let k;
  e[16] !== s || e[17] !== r ? (k = Ma(Iwc.page, Iwc.size(r, s)), e[16] = s, e[17] = r, e[18] = k) : k = e[18];
  let w;
  return e[19] !== i || e[20] !== k ? (w = BXC("div", {
    ref: d,
    "data-page-number": i,
    ...k
  }), e[19] = i, e[20] = k, e[21] = w) : w = e[21], w;
}
var Iwc,
  T0_,
  Hji,
  xwc,
  GXC = L({
    "glass-pdf-page.react.js"() {
      "use strict";

      E(), nf(), k0_(), Iwc = {
        page: {
          kmuXW: "glass-2lah0s",
          keTefX: "glass-vc5jky",
          k71WvV: "glass-11t971q",
          kLWn49: "glass-14ju556",
          kWkggS: "glass-cq4si4",
          kGVxlE: "glass-cxb6k5",
          $$css: !0
        },
        size: (t, e) => [{
          kzqmXN: t != null ? "glass-5lhr3w" : t,
          kZKoxP: e != null ? "glass-16ye13r" : e,
          $$css: !0
        }, {
          "--x-width": (n => typeof n == "number" ? n + "px" : n ?? void 0)(t),
          "--x-height": (n => typeof n == "number" ? n + "px" : n ?? void 0)(e)
        }]
      }, T0_ = "glass-1lliihq glass-h8yej3 glass-5yr21d", Hji = new WeakMap(), xwc = new WeakSet();
    }
  }),
  E0_,
  I0_,
  x0_,
  qXC = L({
    "glass-pdf-page-visibility.js"() {
      "use strict";

      E(), Ve(), E0_ = "50% 0px", I0_ = "150% 0px", x0_ = class {
        constructor() {
          this._pages = new Map(), this._observers = [];
        }
        attach(t) {
          const e = t.ownerDocument.defaultView;
          if (!e?.IntersectionObserver) return at.None;
          const n = [new e.IntersectionObserver(i => this._update(i, "render"), {
            root: t,
            rootMargin: E0_
          }), new e.IntersectionObserver(i => this._update(i, "retain"), {
            root: t,
            rootMargin: I0_
          })];
          this._observers = n;
          for (const i of this._pages.keys()) for (const r of n) r.observe(i);
          return On(() => {
            for (const i of n) i.disconnect();
            this._observers === n && (this._observers = []);
          });
        }
        observe(t, e) {
          this._pages.set(t, {
            render: !1,
            retain: !1,
            demand: "release",
            onDidChangeDemand: e
          });
          for (const n of this._observers) n.observe(t);
          return () => {
            this._pages.delete(t);
            for (const n of this._observers) n.unobserve(t);
          };
        }
        _update(t, e) {
          for (const n of t) {
            if (!n.rootBounds || n.rootBounds.height === 0) continue;
            const i = this._pages.get(n.target);
            if (!i) continue;
            i[e] = n.isIntersecting;
            const r = i.render ? "render" : i.retain ? "retain" : "release";
            r !== i.demand && (i.demand = r, i.onDidChangeDemand(r));
          }
        }
      };
    }
  });
import { c as zXC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as A0_, useEffectEvent as R0_, useLayoutEffect as VXC, useRef as Awc, useState as Wji } from "./react-runtime/react/esm-index-production.js";
import { jsx as bK, jsxs as P0_, Fragment as KXC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function M0_(t) {
  return Math.min(Mwc, Math.max(Pwc, t));
}
function YXC(t, e, n) {
  t.scrollLeft += e, t.scrollTop += n;
}
function Rwc(t, {
  top: e,
  left: n
}) {
  t.scrollTop = e, n !== void 0 && (t.scrollLeft = n);
}
function XXC(t) {
  return {
    scrollTop: t.scrollTop,
    viewportHeight: t.clientHeight,
    maxScrollTop: t.scrollHeight - t.clientHeight
  };
}
function QXC(t) {
  const e = zXC(90),
    {
      doc: n,
      pageSizes: i,
      isActive: r
    } = t,
    [s, o] = Wji(1),
    [a, l] = Wji(0),
    [c, u] = Wji(1),
    [d, h] = Wji(null),
    [p] = Wji(eQC),
    f = Awc(a0c),
    g = Awc(!1),
    _ = Awc(null),
    b = i.length,
    y = a > 0 ? yXC(i, a) * s : 0;
  let S;
  e[0] !== i || e[1] !== y ? (S = y > 0 ? X1_({
    pageSizes: i,
    scale: y,
    gap: Nwc
  }) : void 0, e[0] = i, e[1] = y, e[2] = S) : S = e[2];
  const k = S;
  let w;
  e[3] !== k || e[4] !== d ? (w = () => {
    if (!d || !k || d.clientHeight === 0) return;
    const Pe = XXC(d);
    f.current = wXC(k, {
      scrollTop: Pe.scrollTop,
      scrollLeft: d.scrollLeft
    });
    const Oe = _.current;
    if (Oe !== null && kXC(k, Oe - 1, Pe)) {
      u(Oe);
      return;
    }
    _.current = null, u(SXC(k, Pe) + 1);
  }, e[3] = k, e[4] = d, e[5] = w) : w = e[5];
  const T = R0_(w);
  let I;
  e[6] !== k || e[7] !== d ? (I = () => {
    d && k && Rwc(d, Z1_(k, f.current));
  }, e[6] = k, e[7] = d, e[8] = I) : I = e[8];
  const A = R0_(I);
  let P, M;
  e[9] !== d || e[10] !== p ? (P = Pe => {
    d && Pe.add(p.attach(d));
  }, M = [d, p], e[9] = d, e[10] = p, e[11] = P, e[12] = M) : (P = e[11], M = e[12]), cx(P, M);
  let N;
  e[13] !== d || e[14] !== T ? (N = () => {
    if (!d) return;
    const Pe = () => T();
    return d.addEventListener("scroll", Pe, {
      passive: !0
    }), () => {
      d.removeEventListener("scroll", Pe);
    };
  }, e[13] = d, e[14] = T, e[15] = N) : N = e[15];
  let O;
  e[16] !== d ? (O = [d], e[16] = d, e[17] = O) : O = e[17], A0_(N, O);
  let U;
  e[18] !== A || e[19] !== d || e[20] !== T ? (U = () => {
    if (!d) return;
    const Pe = d.ownerDocument.defaultView;
    if (!Pe?.ResizeObserver) return;
    const Oe = new Pe.ResizeObserver(Je => {
      const it = Math.floor(Je[0]?.contentRect.width ?? 0);
      it > 0 && (l(it), g.current && (g.current = !1, A()), T());
    });
    return Oe.observe(d), () => {
      Oe.disconnect();
    };
  }, e[18] = A, e[19] = d, e[20] = T, e[21] = U) : U = e[21];
  let j;
  e[22] !== d ? (j = [d], e[22] = d, e[23] = j) : j = e[23], A0_(U, j);
  let $, H;
  e[24] !== i || e[25] !== y || e[26] !== d ? ($ = () => {
    if (!d || y <= 0) return;
    const Pe = X1_({
      pageSizes: i,
      scale: y,
      gap: Nwc
    });
    Rwc(d, Z1_(Pe, f.current)), g.current = d.clientHeight === 0;
  }, H = [i, y, d], e[24] = i, e[25] = y, e[26] = d, e[27] = $, e[28] = H) : ($ = e[27], H = e[28]), VXC($, H);
  let W;
  e[29] !== k?.pages || e[30] !== d ? (W = Pe => {
    const Oe = k?.pages[Pe - 1];
    !d || !Oe || (_.current = Pe, u(Pe), Rwc(d, {
      top: Oe.top
    }));
  }, e[29] = k?.pages, e[30] = d, e[31] = W) : W = e[31];
  const z = W;
  let K;
  e[32] !== c || e[33] !== z ? (K = () => {
    z(c - 1);
  }, e[32] = c, e[33] = z, e[34] = K) : K = e[34];
  const G = K;
  let Y;
  e[35] !== c || e[36] !== z ? (Y = () => {
    z(c + 1);
  }, e[35] = c, e[36] = z, e[37] = Y) : Y = e[37];
  const Q = Y;
  let X;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (X = () => {
    o(JXC);
  }, e[38] = X) : X = e[38];
  const ee = X;
  let te;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (te = () => {
    o(ZXC);
  }, e[39] = te) : te = e[39];
  const ie = te;
  let re;
  e[40] !== d ? (re = Pe => {
    !d || Pe.deltaX === 0 && Pe.deltaY === 0 || YXC(d, Pe.deltaX, Pe.deltaY);
  }, e[40] = d, e[41] = re) : re = e[41];
  const se = re;
  let oe;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (oe = Ma(N9n.stage, QUi.contentClearance), e[42] = oe) : oe = e[42];
  let le;
  e[43] !== n || e[44] !== r || e[45] !== k || e[46] !== y || e[47] !== d || e[48] !== p ? (le = d && k ? bK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-3pnbk8 glass-2lah0s glass-ezivpi glass-gqtt45",
    children: k.pages.map((Pe, Oe) => bK(WXC, {
      doc: n,
      height: Pe.height,
      isActive: r,
      pageNumber: Oe + 1,
      scale: y,
      viewport: d,
      visibility: p,
      width: Pe.width
    }, Oe))
  }) : null, e[43] = n, e[44] = r, e[45] = k, e[46] = y, e[47] = d, e[48] = p, e[49] = le) : le = e[49];
  let ce;
  e[50] !== le ? (ce = bK("div", {
    ref: h,
    "data-native-scrollbar": "none",
    ...oe,
    children: le
  }), e[50] = le, e[51] = ce) : ce = e[51];
  let ae, de;
  e[52] !== k || e[53] !== d ? (ae = bK(kYr, {
    contentKey: k,
    scroller: d,
    style: N9n.overlayVertical
  }), de = bK(kYr, {
    contentKey: k,
    direction: "horizontal",
    scroller: d,
    style: N9n.overlayHorizontal
  }), e[52] = k, e[53] = d, e[54] = ae, e[55] = de) : (ae = e[54], de = e[55]);
  let ue;
  e[56] === Symbol.for("react.memo_cache_sentinel") ? (ue = bK(to, {
    title: "Previous page"
  }), e[56] = ue) : ue = e[56];
  const pe = c <= 1;
  let me;
  e[57] !== G || e[58] !== pe ? (me = bK(Cs, {
    content: ue,
    placement: "top",
    children: bK(co, {
      "aria-label": "Previous page",
      disabled: pe,
      icon: "chevron-up",
      onClick: G,
      rounded: !0,
      size: "md"
    })
  }), e[57] = G, e[58] = pe, e[59] = me) : me = e[59];
  const fe = `${c} / ${b}`;
  let be;
  e[60] !== fe ? (be = bK(Jt, {
    color: "secondary",
    numeric: !0,
    rootStyle: N9n.pageIndicator,
    size: "sm",
    children: fe
  }), e[60] = fe, e[61] = be) : be = e[61];
  let ge;
  e[62] === Symbol.for("react.memo_cache_sentinel") ? (ge = bK(to, {
    title: "Next page"
  }), e[62] = ge) : ge = e[62];
  const _e = c >= b;
  let Ee;
  e[63] !== Q || e[64] !== _e ? (Ee = bK(Cs, {
    content: ge,
    placement: "top",
    children: bK(co, {
      "aria-label": "Next page",
      disabled: _e,
      icon: "chevron-down",
      onClick: Q,
      rounded: !0,
      size: "md",
      iconSize: "base"
    })
  }), e[63] = Q, e[64] = _e, e[65] = Ee) : Ee = e[65];
  let ye;
  e[66] === Symbol.for("react.memo_cache_sentinel") ? (ye = bK(j5e, {
    "aria-hidden": !0,
    orientation: "vertical"
  }), e[66] = ye) : ye = e[66];
  let Te;
  e[67] === Symbol.for("react.memo_cache_sentinel") ? (Te = bK(to, {
    title: "Zoom out"
  }), e[67] = Te) : Te = e[67];
  const Ce = s <= Pwc;
  let De;
  e[68] !== Ce ? (De = bK(Cs, {
    content: Te,
    placement: "top",
    children: bK(co, {
      "aria-label": "Zoom out",
      disabled: Ce,
      icon: "magnifying-glass-minus",
      onClick: ie,
      rounded: !0,
      size: "md"
    })
  }), e[68] = Ce, e[69] = De) : De = e[69];
  let Re;
  e[70] === Symbol.for("react.memo_cache_sentinel") ? (Re = bK(to, {
    title: "Zoom in"
  }), e[70] = Re) : Re = e[70];
  const Me = s >= Mwc;
  let Fe;
  e[71] !== Me ? (Fe = bK(Cs, {
    content: Re,
    placement: "top",
    children: bK(co, {
      "aria-label": "Zoom in",
      disabled: Me,
      icon: "magnifying-glass-plus",
      onClick: ee,
      rounded: !0,
      size: "md",
      iconSize: "base"
    })
  }), e[71] = Me, e[72] = Fe) : Fe = e[72];
  let we;
  e[73] !== s ? (we = Math.round(s * 100), e[73] = s, e[74] = we) : we = e[74];
  const $e = `${we}%`;
  let Le;
  e[75] !== $e ? (Le = bK(Jt, {
    color: "secondary",
    numeric: !0,
    rootStyle: N9n.zoomLabel,
    size: "sm",
    children: $e
  }), e[75] = $e, e[76] = Le) : Le = e[76];
  let qe;
  e[77] !== se || e[78] !== me || e[79] !== be || e[80] !== Ee || e[81] !== De || e[82] !== Fe || e[83] !== Le ? (qe = P0_(D1c, {
    "data-component": "glass-pdf-preview-toolbar",
    onWheel: se,
    children: [me, be, Ee, ye, De, Fe, Le]
  }), e[77] = se, e[78] = me, e[79] = be, e[80] = Ee, e[81] = De, e[82] = Fe, e[83] = Le, e[84] = qe) : qe = e[84];
  let Ue;
  return e[85] !== ce || e[86] !== ae || e[87] !== de || e[88] !== qe ? (Ue = P0_(KXC, {
    children: [ce, ae, de, qe]
  }), e[85] = ce, e[86] = ae, e[87] = de, e[88] = qe, e[89] = Ue) : Ue = e[89], Ue;
}
function ZXC(t) {
  return M0_(t - Dwc);
}
function JXC(t) {
  return M0_(t + Dwc);
}
function eQC() {
  return new x0_();
}
var Pwc,
  Mwc,
  Dwc,
  Nwc,
  N9n,
  tQC = L({
    "glass-pdf-reader.react.js"() {
      "use strict";

      E(), Rt(), nf(), WA(), m9s(), CXC(), GXC(), qXC(), Pwc = .5, Mwc = 4, Dwc = .25, Nwc = 8, N9n = {
        pageIndicator: {
          k1xSpc: "glass-1rg5ohu",
          k7Eaqz: "glass-kh4otc",
          k9WMMc: "glass-2b8uid",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        zoomLabel: {
          k1xSpc: "glass-1rg5ohu",
          k7Eaqz: "glass-pa27vx",
          kZCmMZ: "glass-tw3t59",
          kwRFfy: "glass-1tlft3r",
          k9WMMc: "glass-2b8uid",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        stage: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          kVQacm: "glass-ysyzu8",
          kGNEyG: "glass-1cy8zhl",
          kB7OPa: "glass-9f619",
          kSOgLn: "glass-1xzczws",
          $$css: !0
        },
        overlayVertical: {
          krVfgx: "glass-1143y87",
          $$css: !0
        },
        overlayHorizontal: {
          kt4wiu: "glass-13kbk1n",
          $$css: !0
        }
      };
    }
  }),
  D0_ = {};
fa(D0_, {
  GlassPdfPreview: () => rQC
});
import { useEffect as N0_, useRef as L0_, useState as nQC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Gji } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iQC(t, e) {
  return t.width === e.width && t.height === e.height;
}
function rQC({
  pdfBytesGeneration: t,
  getPdfBytes: e,
  isActive: n = !0
}) {
  const [i, r] = nQC({
      status: "loading"
    }),
    s = L0_(null),
    o = L0_(e);
  return N0_(() => {
    o.current = e;
  }, [e]), N0_(() => {
    let a = !1;
    const l = o.current();
    if (!l) {
      r({
        status: "error",
        message: "PDF bytes unavailable"
      });
      return;
    }
    return r({
      status: "loading"
    }), (async () => {
      let c = null;
      try {
        if (c = await DXC(l), a) {
          n7s(c);
          return;
        }
        const u = await _0_(c, 1);
        if (a) {
          n7s(c);
          return;
        }
        const d = c;
        s.current = d, c = null, r({
          status: "ready",
          doc: d,
          pageSizes: Array.from({
            length: d.numPages
          }, () => u)
        });
        const h = await NXC(d, {
          fallback: u,
          isCancelled: () => a
        });
        if (!h || h.every(p => iQC(p, u))) return;
        r(p => p.status === "ready" && p.doc === d ? {
          ...p,
          pageSizes: h
        } : p);
      } catch (u) {
        if (c && n7s(c), a) return;
        r({
          status: "error",
          message: u instanceof Error ? u.message : "Failed to open PDF"
        });
      }
    })(), () => {
      a = !0;
      const c = s.current;
      s.current = null, c && n7s(c);
    };
  }, [t]), i.status === "error" ? Gji("div", {
    "data-component": "glass-pdf-preview",
    "data-status": "error",
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-1n2onr6 glass-1ua6jya",
    children: Gji("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-6s0dn4 glass-l56j7k glass-4b2ntj glass-1wm8ruf glass-dx8idz",
      children: i.message
    })
  }) : Gji("div", {
    "data-component": "glass-pdf-preview",
    "data-status": i.status,
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-1n2onr6 glass-1ua6jya",
    children: i.status === "loading" ? Gji("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-6s0dn4 glass-l56j7k glass-4b2ntj glass-1wm8ruf glass-dx8idz",
      children: "Loading PDF\u2026"
    }) : Gji(QXC, {
      doc: i.doc,
      isActive: n,
      pageSizes: i.pageSizes
    })
  });
}
var sQC = L({
    "glass-pdf-preview.react.js"() {
      "use strict";

      E(), tQC(), k0_();
    }
  }),
  O0_ = {};
fa(O0_, {
  EmbeddedFileViewer: () => $0_,
  FileTabContent: () => SQC
});
import { c as E7e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as oQC, Suspense as aQC, useCallback as xMt, useEffect as kht, useMemo as lQC, useRef as Lwc, useState as L9n, useSyncExternalStore as AMt } from "./react-runtime/react/esm-index-production.js";
import { createPortal as cQC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as w1, jsxs as vXe, Fragment as Owc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function uQC(t, e, n) {
  const i = E7e(6);
  let r;
  i[0] !== e || i[1] !== t ? (r = () => {
    if (!e) return !1;
    let l;
    try {
      l = st.parse(e);
    } catch {
      return !1;
    }
    return $6v({
      fileUri: l,
      scmService: t
    });
  }, i[0] = e, i[1] = t, i[2] = r) : r = i[2];
  const s = r;
  let o;
  return i[3] !== n || i[4] !== t ? (o = l => {
    const c = [t.onDidAddRepository(l), t.onDidRemoveRepository(l)],
      u = n.onDidChange(l);
    return () => {
      for (const d of c) d.dispose();
      u.dispose();
    };
  }, i[3] = n, i[4] = t, i[5] = o) : o = i[5], AMt(o, s);
}
async function dQC(t, e, n) {
  if (t.scheme !== Mt.file) return !0;
  const i = n.getWorkspace().folders.find(r => Xc(t, r.uri) || t2(t, r.uri));
  if (!i) return !1;
  try {
    const [r, s] = await Promise.all([e.realpath(t), e.realpath(i.uri)]);
    return Xc(r, s) || t2(r, s);
  } catch {
    return !1;
  }
}
function F0_(t, e) {
  const n = E7e(147),
    {
      filePath: i,
      ownerAgentId: r,
      selection: s,
      editorType: o,
      preview: a,
      migrationRequiresWorkspaceContainment: l
    } = t,
    c = e !== void 0,
    u = e?.requestId,
    d = e?.onFileDeleted,
    {
      workspace: h,
      resolvedAgentReference: p
    } = _f(),
    f = ji(h, p3e),
    g = ji(h, aji),
    _ = ji(h, oXe),
    b = Qe(Kce),
    y = Qe(Sb),
    S = ji(h, Q2t),
    k = ji(h, a_),
    w = ji(h, J_),
    T = ji(h, dh),
    {
      manager: I,
      groupId: A,
      tabId: P,
      isActive: M
    } = o$(),
    N = bA(zu(p.header.environment)),
    O = Fzw(o, N);
  let U;
  n[0] !== r ? (U = ab_(r), n[0] = r, n[1] = U) : U = n[1];
  const j = U;
  let $;
  n[2] !== A || n[3] !== c || n[4] !== I || n[5] !== r || n[6] !== P ? ($ = mt => {
    c || I.replace({
      groupId: A,
      tabId: P,
      kind: Ot.File,
      props: {
        ...mt,
        ...(r ? {
          ownerAgentId: r
        } : {})
      }
    });
  }, n[2] = A, n[3] = c, n[4] = I, n[5] = r, n[6] = P, n[7] = $) : $ = n[7];
  const H = $;
  let W;
  n[8] !== O || n[9] !== f || n[10] !== P ? (W = f.createHandle(P), W.syncEditorType(O), O === "diff" && W.syncDiffScope("unstaged"), n[8] = O, n[9] = f, n[10] = P, n[11] = W) : W = n[11];
  const z = W;
  let K;
  n[12] !== b || n[13] !== r ? (K = mt => {
    if (!r) return fQC;
    const bt = b.inflightMigrationSourceAgentIds.onChange(mt);
    return () => bt.dispose();
  }, n[12] = b, n[13] = r, n[14] = K) : K = n[14];
  let G;
  n[15] !== b || n[16] !== r ? (G = () => r !== void 0 && b.inflightMigrationSourceAgentIds.value.has(r), n[15] = b, n[16] = r, n[17] = G) : G = n[17];
  const Y = AMt(K, G, mQC);
  let Q;
  n[18] !== r || n[19] !== T ? (Q = mt => {
    if (!r) return pQC;
    const bt = T.onDidChangeMigrationHandoffReadOnlyState(mt);
    return () => bt.dispose();
  }, n[18] = r, n[19] = T, n[20] = Q) : Q = n[20];
  let X;
  n[21] !== r || n[22] !== P || n[23] !== T ? (X = () => r !== void 0 && T.isTabReadOnlyForMigrationHandoff(P, r), n[21] = r, n[22] = P, n[23] = T, n[24] = X) : X = n[24];
  const ee = AMt(Q, X, hQC);
  let te, ie;
  n[25] !== z || n[26] !== c || n[27] !== Y || n[28] !== ee ? (te = () => (z.setReadOnly(c || Y || ee), () => {
    z.setReadOnly(!1);
  }), ie = [z, c, Y, ee], n[25] = z, n[26] = c, n[27] = Y, n[28] = ee, n[29] = te, n[30] = ie) : (te = n[29], ie = n[30]), kht(te, ie);
  let re, se;
  n[31] !== z || n[32] !== A || n[33] !== c || n[34] !== I || n[35] !== P || n[36] !== T ? (se = () => {
    if (c) return;
    const mt = UGC({
      editorHandle: z,
      groupId: A,
      manager: I,
      tabId: P,
      tabPersistenceService: T
    });
    return () => mt.dispose();
  }, re = [z, A, c, P, I, T], n[31] = z, n[32] = A, n[33] = c, n[34] = I, n[35] = P, n[36] = T, n[37] = re, n[38] = se) : (re = n[37], se = n[38]), kht(se, re);
  let oe;
  n[39] !== z ? (oe = mt => z.subscribe("snapshotChanged", mt), n[39] = z, n[40] = oe) : oe = n[40];
  const le = oe;
  let ce;
  n[41] !== z ? (ce = () => z.getSnapshot(), n[41] = z, n[42] = ce) : ce = n[42];
  const de = AMt(le, ce),
    ue = de.currentFilePath !== i || de.isLoading || de.largeFileGate !== void 0;
  let pe;
  n[43] !== O || n[44] !== z || n[45] !== i || n[46] !== M || n[47] !== ue ? (pe = {
    editorHandle: z,
    filePath: i,
    editorType: O,
    isActiveTab: M,
    isPreviewHostUnavailable: ue
  }, n[43] = O, n[44] = z, n[45] = i, n[46] = M, n[47] = ue, n[48] = pe) : pe = n[48];
  const me = OWC(pe);
  let fe;
  n[49] !== O || n[50] !== z || n[51] !== de || n[52] !== i ? (fe = {
    editorHandle: z,
    filePath: i,
    editorType: O,
    editorSnapshot: de
  }, n[49] = O, n[50] = z, n[51] = de, n[52] = i, n[53] = fe) : fe = n[53];
  const be = WWC(fe);
  let ge;
  n[54] !== O || n[55] !== i ? (ge = {
    filePath: i,
    editorType: O
  }, n[54] = O, n[55] = i, n[56] = ge) : ge = n[56];
  const _e = PWC(ge);
  let Ee;
  n[57] !== O || n[58] !== z || n[59] !== de || n[60] !== i ? (Ee = {
    editorHandle: z,
    filePath: i,
    editorType: O,
    editorSnapshot: de
  }, n[57] = O, n[58] = z, n[59] = de, n[60] = i, n[61] = Ee) : Ee = n[61];
  const ye = ZWC(Ee);
  let Te;
  n[62] !== O || n[63] !== z || n[64] !== de || n[65] !== i ? (Te = {
    editorHandle: z,
    filePath: i,
    editorType: O,
    editorSnapshot: de
  }, n[62] = O, n[63] = z, n[64] = de, n[65] = i, n[66] = Te) : Te = n[66];
  const Ce = vGC(Te);
  let De;
  n[67] !== u || n[68] !== A || n[69] !== I || n[70] !== d || n[71] !== P || n[72] !== T ? (De = mt => {
    if (d) {
      u !== void 0 && d(u);
      return;
    }
    const bt = I.getTab({
      groupId: A,
      tabId: P
    });
    bt?.kind !== "file" || bt.props.filePath !== mt || T.closeOpenFileTabsOnDelete({
      deletedUriString: mt
    });
  }, n[67] = u, n[68] = A, n[69] = I, n[70] = d, n[71] = P, n[72] = T, n[73] = De) : De = n[73];
  const Re = De,
    Me = de.isFileNotFound === !0 && de.currentFilePath === i;
  let Fe, we;
  n[74] !== Re || n[75] !== i || n[76] !== Me || n[77] !== c ? (Fe = () => {
    c && i && Me && Re(i);
  }, we = [Re, i, Me, c], n[74] = Re, n[75] = i, n[76] = Me, n[77] = c, n[78] = Fe, n[79] = we) : (Fe = n[78], we = n[79]), kht(Fe, we);
  let $e, Le;
  n[80] !== Re || n[81] !== i || n[82] !== k ? ($e = () => {
    if (!i) return;
    let mt;
    try {
      mt = st.parse(i);
    } catch {
      return;
    }
    if (mt.scheme === Mt.untitled) return;
    const bt = $GC({
      fileService: k,
      resource: mt,
      onDeleted: () => Re(i)
    });
    return () => bt.dispose();
  }, Le = [Re, i, k], n[80] = Re, n[81] = i, n[82] = k, n[83] = $e, n[84] = Le) : ($e = n[83], Le = n[84]), kht($e, Le);
  let qe, Ue;
  n[85] !== Re || n[86] !== z || n[87] !== o || n[88] !== i || n[89] !== k || n[90] !== c || n[91] !== l || n[92] !== r || n[93] !== a || n[94] !== H || n[95] !== s || n[96] !== w ? (qe = () => {
    let mt = !1;
    return (async () => {
      if (l && i) {
        let bt;
        try {
          bt = st.parse(i);
        } catch {
          return;
        }
        if (!(await dQC(bt, k, w))) {
          mt || Re(i);
          return;
        }
      }
      await z.setFile(i, s, {
        preserveFocus: c || a
      }), !(mt || !s || c) && H({
        filePath: i,
        ownerAgentId: r,
        editorType: o,
        preview: a,
        migrationRequiresWorkspaceContainment: l
      });
    })(), () => {
      mt = !0;
    };
  }, Ue = [z, i, k, Re, c, l, r, a, H, s, o, w], n[85] = Re, n[86] = z, n[87] = o, n[88] = i, n[89] = k, n[90] = c, n[91] = l, n[92] = r, n[93] = a, n[94] = H, n[95] = s, n[96] = w, n[97] = qe, n[98] = Ue) : (qe = n[97], Ue = n[98]), kht(qe, Ue);
  let Pe;
  n[99] !== O || n[100] !== i || n[101] !== r || n[102] !== a || n[103] !== H ? (Pe = () => {
    H({
      filePath: i,
      ownerAgentId: r,
      editorType: O === "code" ? "diff" : "code",
      preview: a
    });
  }, n[99] = O, n[100] = i, n[101] = r, n[102] = a, n[103] = H, n[104] = Pe) : Pe = n[104];
  const Oe = Pe;
  let Je;
  n[105] !== i || n[106] !== _ ? (Je = _.computeDisplayPath(i), n[105] = i, n[106] = _, n[107] = Je) : Je = n[107];
  const it = Je;
  let rt;
  n[108] !== g ? (rt = mt => {
    const bt = g.onDidChange(mt);
    return () => bt.dispose();
  }, n[108] = g, n[109] = rt) : rt = n[109];
  const Ke = rt;
  let nt;
  n[110] !== i || n[111] !== g ? (nt = () => g.resolveRemoteFileUrl(i), n[110] = i, n[111] = g, n[112] = nt) : nt = n[112];
  const ct = AMt(Ke, nt),
    ht = uQC(S, i, g);
  let xe;
  n[113] !== z || n[114] !== M ? (xe = () => {
    M && z.focus();
  }, n[113] = z, n[114] = M, n[115] = xe) : xe = n[115];
  const lt = xe;
  du("focusInEditorRequested", lt);
  let He;
  n[116] !== z ? (He = () => {
    z.focus();
  }, n[116] = z, n[117] = He) : He = n[117], Y1i(He);
  let tt;
  n[118] !== z || n[119] !== M || n[120] !== c ? (tt = async () => {
    !M || c || (await z.save());
  }, n[118] = z, n[119] = M, n[120] = c, n[121] = tt) : tt = n[121], du("saveActiveEditorRequested", tt);
  const gt = !N;
  let pt;
  return n[122] !== y || n[123] !== _e || n[124] !== O || n[125] !== it || n[126] !== z || n[127] !== de || n[128] !== i || n[129] !== k || n[130] !== lt || n[131] !== Oe || n[132] !== M || n[133] !== ue || n[134] !== me || n[135] !== be || n[136] !== j || n[137] !== ct || n[138] !== H || n[139] !== S || n[140] !== s || n[141] !== ht || n[142] !== ye || n[143] !== gt || n[144] !== P || n[145] !== Ce ? (pt = {
    clipboardService: y,
    currentEditorType: O,
    displayPath: it,
    editorHandle: z,
    editorSnapshot: de,
    fileService: k,
    filePath: i,
    handleFocusInEditorRequested: lt,
    handleToggleEditorType: Oe,
    isActiveTab: M,
    isPreviewHostUnavailable: ue,
    markdownOverlay: me,
    mermaidPreview: be,
    csvTable: _e,
    svgPreview: ye,
    texPreview: Ce,
    navigationAgentId: j,
    remoteFileUrl: ct,
    scmService: S,
    selection: s,
    shouldOfferCursorOriginLink: ht,
    replaceFileTab: H,
    showDiffViewToggle: gt,
    tabId: P
  }, n[122] = y, n[123] = _e, n[124] = O, n[125] = it, n[126] = z, n[127] = de, n[128] = i, n[129] = k, n[130] = lt, n[131] = Oe, n[132] = M, n[133] = ue, n[134] = me, n[135] = be, n[136] = j, n[137] = ct, n[138] = H, n[139] = S, n[140] = s, n[141] = ht, n[142] = ye, n[143] = gt, n[144] = P, n[145] = Ce, n[146] = pt) : pt = n[146], pt;
}
function hQC() {
  return !1;
}
function pQC() {}
function mQC() {
  return !1;
}
function fQC() {}
function gQC(t) {
  const {
      workspace: e
    } = _f(),
    n = ji(e, dnn),
    i = xMt(l => {
      const c = n.onDidChange(l);
      return () => c.dispose();
    }, [n]),
    r = xMt(() => (n.isEnabled() ? Fwc : 0) | (n.isEnabling() ? Bwc : 0) | (n.isDisabling() ? Uwc : 0), [n]),
    s = AMt(i, r),
    o = xMt(() => {
      n.enable();
    }, [n]),
    a = xMt(() => {
      n.disable();
    }, [n]);
  return lQC(() => AKC({
    filePath: t.filePath,
    editorType: t.currentEditorType,
    hasMediaPreview: i7v(t.editorSnapshot),
    isWorkspaceLspEnabled: (s & Fwc) !== 0,
    isWorkspaceLspEnabling: (s & Bwc) !== 0,
    isWorkspaceLspDisabling: (s & Uwc) !== 0,
    onEnableWorkspaceLsp: o,
    onDisableWorkspaceLsp: a
  }), [t.currentEditorType, t.editorSnapshot.contentType, t.editorSnapshot.imageDataUrl, t.editorSnapshot.pdfBytesGeneration, t.editorSnapshot.videoDataUrl, t.editorSnapshot.audioDataUrl, t.filePath, a, o, s]);
}
function vQC(t, e, n, i) {
  const r = E7e(16),
    {
      workspace: s
    } = _f(),
    o = ji(s, dnn);
  let a;
  r[0] !== n || r[1] !== e || r[2] !== t ? (a = t !== void 0 && e === "code" && !n.isLoading && n.currentFilePath === t && n.contentType === "text" && !i7v(n) && n.largeFileGate === void 0, r[0] = n, r[1] = e, r[2] = t, r[3] = a) : a = r[3];
  const l = a;
  let c;
  r[4] !== l || r[5] !== o ? (c = () => {
    if (l) return o.onCodeFileMount(), o.enableUnlessExplicitlyDisabled(), () => {
      o.onCodeFileUnmount();
    };
  }, r[4] = l, r[5] = o, r[6] = c) : c = r[6];
  let u;
  r[7] !== t || r[8] !== l || r[9] !== o ? (u = [t, l, o], r[7] = t, r[8] = l, r[9] = o, r[10] = u) : u = r[10], kht(c, u);
  let d, h;
  r[11] !== i || r[12] !== l || r[13] !== o ? (d = () => {
    !i || !l || (o.onCodeFileActivate(), o.enableUnlessExplicitlyDisabled());
  }, h = [i, l, o], r[11] = i, r[12] = l, r[13] = o, r[14] = d, r[15] = h) : (d = r[14], h = r[15]), kht(d, h);
}
function _QC({
  tabId: t,
  filePath: e,
  initialSelection: n,
  editorHandle: i,
  editorCurrentFilePath: r,
  isLoading: s,
  isGated: o,
  isMonacoMounted: a,
  agentId: l
}) {
  const {
      workspace: c
    } = _f(),
    u = ji(c, O9s),
    d = !!e && !s && !o && a && r === e,
    h = Lwc(void 0);
  e && n ? h.current = {
    filePath: e,
    selection: n
  } : e && h.current?.filePath !== e && (h.current = void 0), kht(() => {
    if (!d) return;
    const b = i.getEditorControl();
    if (!b || !Z1(b)) return;
    const y = h.current?.filePath === e ? h.current.selection : void 0;
    return u.setActiveEditor({
      agentId: l,
      tabId: t,
      uriString: e,
      editor: b,
      initialSelection: y
    }), h.current = void 0, () => {
      u.clearActiveEditor({
        agentId: l,
        tabId: t
      });
    };
  }, [d, t, e, i, l, a, u]);
  const p = xMt(b => {
      const y = u.subscribeToAgent(l, b);
      return () => y.dispose();
    }, [u, l]),
    f = xMt(() => u.getStateToken({
      agentId: l,
      tabId: t
    }), [u, l, t]);
  AMt(p, f);
  const g = xMt(() => {
      u.goBack({
        agentId: l,
        tabId: t
      });
    }, [u, l, t]),
    _ = xMt(() => {
      u.goForward({
        agentId: l,
        tabId: t
      });
    }, [u, l, t]);
  return {
    canNavigateBack: u.canGoBack({
      agentId: l,
      tabId: t
    }),
    canNavigateForward: u.canGoForward({
      agentId: l,
      tabId: t
    }),
    onNavigateBack: g,
    onNavigateForward: _,
    debugSnapshot: u.getDebugSnapshot({
      agentId: l,
      tabId: t
    })
  };
}
function bQC(t, e) {
  const n = Math.floor(t);
  return !Number.isFinite(n) || e < 1 ? 1 : Math.max(1, Math.min(n, e));
}