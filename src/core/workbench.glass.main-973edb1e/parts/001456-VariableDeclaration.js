var T4a,
  Drk = L({
    "AvatarFallback.js"() {
      E(), fB(), Nm(), _4a(), b4a(), T4a = C4a.forwardRef(function (e, n) {
        const {
            className: i,
            render: r,
            delay: s = 0,
            style: o,
            ...a
          } = e,
          {
            imageLoadingStatus: l
          } = n$p(),
          [c, u] = C4a.useState(s === 0),
          d = $6();
        return C4a.useEffect(() => (s > 0 ? d.start(s, () => u(!0)) : u(!0), d.clear), [d, s]), Dm("span", e, {
          state: {
            imageLoadingStatus: l
          },
          ref: n,
          props: a,
          stateAttributesMapping: iKr,
          enabled: l !== "loaded" && (s === 0 || c)
        });
      }), process.env.NODE_ENV !== "production" && (T4a.displayName = "AvatarFallback");
    }
  });
import { jsx as E4a, jsxs as Nrk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Lrk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rG(t) {
  const e = Lrk(26),
    {
      alt: n,
      fallback: i,
      ref: r,
      size: s,
      src: o,
      loading: a,
      decoding: l,
      srcSet: c,
      sizes: u,
      fetchPriority: d
    } = t,
    h = s === void 0 ? r$p : s,
    p = a === void 0 ? "lazy" : a,
    f = l === void 0 ? "async" : l;
  let g;
  e[0] !== h ? (g = yn(I4a.root, I4a[h]), e[0] = h, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "ui-10l6tqk ui-10a8y8t ui-1lliihq ui-h8yej3 ui-5yr21d ui-l1xv1r ui-1pjcqnp"
  }, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== h ? (S = yn(x4a.root, x4a[h]), e[3] = h, e[4] = S) : S = e[4];
  const k = S;
  let w;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "ui-1lliihq ui-68av9p"
  }, e[5] = w) : w = e[5];
  const T = w,
    I = n.length === 0,
    A = rKr[h],
    P = I ? void 0 : n,
    M = I ? void 0 : "img",
    N = u ?? `${A}px`;
  let O;
  e[6] !== f || e[7] !== d || e[8] !== p || e[9] !== A || e[10] !== o || e[11] !== c || e[12] !== N ? (O = E4a(w4a, {
    alt: "",
    "aria-hidden": !0,
    className: y.className,
    decoding: f,
    draggable: !1,
    fetchPriority: d,
    height: A,
    loading: p,
    sizes: N,
    src: o,
    srcSet: c,
    style: y.style,
    width: A
  }), e[6] = f, e[7] = d, e[8] = p, e[9] = A, e[10] = o, e[11] = c, e[12] = N, e[13] = O) : O = e[13];
  let U;
  e[14] !== i || e[15] !== k ? (U = i !== void 0 ? E4a(T4a, {
    "aria-hidden": !0,
    className: k.className,
    style: k.style,
    children: E4a("span", {
      className: T.className,
      style: T.style,
      children: i
    })
  }) : null, e[14] = i, e[15] = k, e[16] = U) : U = e[16];
  let j;
  return e[17] !== r || e[18] !== _.className || e[19] !== _.style || e[20] !== h || e[21] !== O || e[22] !== U || e[23] !== P || e[24] !== M ? (j = Nrk(S4a, {
    "aria-label": P,
    className: _.className,
    "data-component": "avatar",
    "data-size": h,
    ref: r,
    role: M,
    style: _.style,
    children: [O, U]
  }), e[17] = r, e[18] = _.className, e[19] = _.style, e[20] = h, e[21] = O, e[22] = U, e[23] = P, e[24] = M, e[25] = j) : j = e[25], j;
}
var r$p,
  rKr,
  I4a,
  x4a,
  s$p = L({
    "avatar.js"() {
      "use strict";

      E(), Za(), Mrk(), Drk(), xrk(), r$p = "md", rKr = {
        xs: 12,
        sm: 16,
        md: 20,
        lg: 24,
        xl: 28,
        xxl: 32,
        xxxl: 48,
        profile: 64,
        hero: 96
      }, I4a = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-1i4c3av",
          kmuXW: "ui-2lah0s",
          kXLuUW: "ui-xymvpz",
          $$css: !0
        },
        xs: {
          kzqmXN: "ui-ncpac4",
          kZKoxP: "ui-1d74i34",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-1eu7oa3",
          kZKoxP: "ui-1e94bgo",
          $$css: !0
        },
        xl: {
          kzqmXN: "ui-jst10v",
          kZKoxP: "ui-170hpbr",
          $$css: !0
        },
        xxl: {
          kzqmXN: "ui-mjrt60",
          kZKoxP: "ui-t8t6p",
          $$css: !0
        },
        xxxl: {
          kzqmXN: "ui-1w4v6el",
          kZKoxP: "ui-e48kcg",
          $$css: !0
        },
        profile: {
          kzqmXN: "ui-1dm551j",
          kZKoxP: "ui-1tdb84u",
          $$css: !0
        },
        hero: {
          kzqmXN: "ui-13oubkp",
          kZKoxP: "ui-jp8j0k",
          $$css: !0
        }
      }, x4a = {
        root: {
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kWkggS: "ui-i07v4r",
          kMwMTN: "ui-4b2ntj",
          kMv6JI: "ui-1acoasx",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-o5v014",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        initials: {
          k1xSpc: "ui-1lliihq",
          k9R4zC: "ui-68av9p",
          $$css: !0
        },
        xs: {
          kGuDYH: "ui-6ijxsv",
          $$css: !0
        },
        sm: {
          kGuDYH: "ui-vwhms9",
          $$css: !0
        },
        md: {
          kGuDYH: "ui-1k6wstc",
          $$css: !0
        },
        lg: {
          kGuDYH: "ui-1k6wstc",
          $$css: !0
        },
        xl: {
          kGuDYH: "ui-if65rj",
          $$css: !0
        },
        xxl: {
          kGuDYH: "ui-1j61zf2",
          $$css: !0
        },
        xxxl: {
          kGuDYH: "ui-osj86m",
          $$css: !0
        },
        profile: {
          kGuDYH: "ui-1i1m3gp",
          $$css: !0
        },
        hero: {
          kGuDYH: "ui-1s3cmhv",
          $$css: !0
        }
      };
    }
  });
import { jsx as sKr, jsxs as Ork } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Frk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oKr(t) {
  const e = Frk(20),
    {
      avatars: n,
      max: i,
      size: r,
      spacing: s
    } = t,
    o = i === void 0 ? a$p : i,
    a = r === void 0 ? o$p : r,
    l = s === void 0 ? "default" : s;
  if (n.length === 0) return null;
  let c, u, d, h, p;
  if (e[0] !== n || e[1] !== o || e[2] !== a || e[3] !== l) {
    const _ = n.slice(0, Math.max(o, 1));
    c = n.length - _.length, u = "avatar-stack", d = a, h = "ui-3nfvp2 ui-6s0dn4 ui-2lah0s ui-xymvpz";
    let b;
    e[9] !== a || e[10] !== l ? (b = (y, S) => sKr("span", {
      ...yn(V2e.item, S > 0 && l$p[l][a]),
      children: sKr(rG, {
        alt: y.alt,
        fallback: y.fallback,
        size: a,
        src: y.src
      })
    }, `${y.alt}\0${y.src ?? ""}`), e[9] = a, e[10] = l, e[11] = b) : b = e[11], p = _.map(b), e[0] = n, e[1] = o, e[2] = a, e[3] = l, e[4] = c, e[5] = u, e[6] = d, e[7] = h, e[8] = p;
  } else c = e[4], u = e[5], d = e[6], h = e[7], p = e[8];
  let f;
  e[12] !== c ? (f = c > 0 ? sKr("span", {
    className: "ui-3nfvp2 ui-7cu23a",
    children: sKr(Jt, {
      color: "tertiary",
      numeric: !0,
      size: "xs",
      children: `+${c}`
    })
  }) : null, e[12] = c, e[13] = f) : f = e[13];
  let g;
  return e[14] !== u || e[15] !== d || e[16] !== h || e[17] !== p || e[18] !== f ? (g = Ork("span", {
    "data-component": u,
    "data-size": d,
    className: h,
    children: [p, f]
  }), e[14] = u, e[15] = d, e[16] = h, e[17] = p, e[18] = f, e[19] = g) : g = e[19], g;
}
var o$p,
  a$p,
  V2e,
  l$p,
  Brk = L({
    "avatar-stack.js"() {
      "use strict";

      E(), Za(), Ob(), s$p(), o$p = "md", a$p = 3, V2e = {
        item: {
          k1xSpc: "ui-3nfvp2",
          $$css: !0
        },
        overlapXs: {
          koQZXg: "ui-1xr3403",
          kX1K2I: "ui-iplbvs",
          $$css: !0
        },
        overlapSm: {
          koQZXg: "ui-1mazlvb",
          kX1K2I: "ui-nph2s2",
          $$css: !0
        },
        overlapMd: {
          koQZXg: "ui-iz41ja",
          kX1K2I: "ui-1o182kh",
          $$css: !0
        },
        overlapLg: {
          koQZXg: "ui-1b973y9",
          kX1K2I: "ui-18wvcce",
          $$css: !0
        },
        overlapXl: {
          koQZXg: "ui-125l10s",
          kX1K2I: "ui-1h5hy2n",
          $$css: !0
        },
        looseXs: {
          koQZXg: "ui-h9i6ac",
          kX1K2I: "ui-ea5vyh",
          $$css: !0
        },
        looseSm: {
          koQZXg: "ui-1xr3403",
          kX1K2I: "ui-t50zu9",
          $$css: !0
        },
        looseMd: {
          koQZXg: "ui-11yfylt",
          kX1K2I: "ui-1nvhe4g",
          $$css: !0
        },
        looseLg: {
          koQZXg: "ui-1mazlvb",
          kX1K2I: "ui-1h00032",
          $$css: !0
        },
        looseXl: {
          koQZXg: "ui-1b973y9",
          kX1K2I: "ui-ak6aaq",
          $$css: !0
        }
      }, l$p = {
        default: {
          xs: V2e.overlapXs,
          sm: V2e.overlapSm,
          md: V2e.overlapMd,
          lg: V2e.overlapLg,
          xl: V2e.overlapXl
        },
        loose: {
          xs: V2e.looseXs,
          sm: V2e.looseSm,
          md: V2e.looseMd,
          lg: V2e.looseLg,
          xl: V2e.looseXl
        }
      };
    }
  });
import * as c$p from "./react-runtime/react/esm-index-production.js";
function Vst(t) {
  const e = c$p.useContext(aKr);
  if (!t && e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: DialogRootContext is missing. Dialog parts must be placed within <Dialog.Root>." : N1(27));
  return e;
}
var aKr,
  Kst = L({
    "DialogRootContext.js"() {
      E(), Mk(), aKr = c$p.createContext(void 0), process.env.NODE_ENV !== "production" && (aKr.displayName = "DialogRootContext");
    }
  });
import * as Urk from "./react-runtime/react/esm-index-production.js";
var A4a,
  jrk = L({
    "DialogBackdrop.js"() {
      E(), Kst(), Nm(), OW(), A4a = Urk.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            forceRender: o = !1,
            ...a
          } = e,
          l = Vst(),
          c = l.useState("open"),
          u = l.useState("nested"),
          d = l.useState("mounted"),
          h = l.useState("transitionStatus");
        return Dm("div", e, {
          state: {
            open: c,
            transitionStatus: h
          },
          ref: [l.context.backdropRef, n],
          stateAttributesMapping: jUt,
          props: [{
            role: "presentation",
            hidden: !d,
            style: {
              userSelect: "none",
              WebkitUserSelect: "none"
            }
          }, a],
          enabled: o || !u
        });
      }), process.env.NODE_ENV !== "production" && (A4a.displayName = "DialogBackdrop");
    }
  });
import * as $rk from "./react-runtime/react/esm-index-production.js";
var R4a,
  Hrk = L({
    "DialogClose.js"() {
      E(), Kst(), Nm(), WS(), Lz(), Kb(), R4a = $rk.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            ...l
          } = e,
          c = Vst(),
          u = c.useState("open"),
          {
            getButtonProps: d,
            buttonRef: h
          } = Nz({
            disabled: o,
            native: a
          }),
          p = {
            disabled: o
          };
        function f(g) {
          u && c.setOpen(!1, fp(thi, g.nativeEvent));
        }
        return Dm("button", e, {
          state: p,
          ref: [n, h],
          props: [{
            onClick: f
          }, l, d]
        });
      }), process.env.NODE_ENV !== "production" && (R4a.displayName = "DialogClose");
    }
  });
import * as Wrk from "./react-runtime/react/esm-index-production.js";
var P4a,
  Grk = L({
    "DialogDescription.js"() {
      E(), Kst(), Nm(), b2(), P4a = Wrk.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = e,
          l = Vst(),
          c = pR(o);
        return l.useSyncedValueWithCleanup("descriptionElementId", c), Dm("p", e, {
          ref: n,
          props: [{
            id: c
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (P4a.displayName = "DialogDescription");
    }
  });
import * as u$p from "./react-runtime/react/esm-index-production.js";
function d$p() {
  const t = u$p.useContext(lKr);
  if (t === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Dialog.Portal> is missing." : N1(26));
  return t;
}
var lKr,
  M4a = L({
    "DialogPortalContext.js"() {
      E(), Mk(), lKr = u$p.createContext(void 0), process.env.NODE_ENV !== "production" && (lKr.displayName = "DialogPortalContext");
    }
  }),
  h$p,
  qrk = L({
    "DialogPopupCssVars.js"() {
      E(), h$p = "--nested-dialogs";
    }
  }),
  p$p,
  zrk = L({
    "DialogPopupDataAttributes.js"() {
      E(), p$p = "data-nested-dialog-open";
    }
  }),
  D4a,
  m$p = L({
    "stateAttributesMapping.js"() {
      E(), Noe(), OW(), zrk(), D4a = {
        ...jSt,
        ...mne,
        nestedDialogOpen(t) {
          return t ? {
            [p$p]: ""
          } : null;
        }
      };
    }
  });
import * as Vrk from "./react-runtime/react/esm-index-production.js";
import { jsx as Krk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var N4a,
  Yrk = L({
    "DialogPopup.js"() {
      E(), Kst(), Nm(), M4a(), FZ(), ajt(), qrk(), m$p(), Xj(), lhi(), N4a = Vrk.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            finalFocus: o,
            initialFocus: a,
            ...l
          } = e,
          c = Vst(),
          u = c.useState("descriptionElementId"),
          d = c.useState("disablePointerDismissal"),
          h = c.useState("floatingRootContext"),
          p = c.useState("popupProps"),
          f = c.useState("modal"),
          g = c.useState("mounted"),
          _ = c.useState("nested"),
          b = c.useState("nestedOpenDialogCount"),
          y = c.useState("open"),
          S = c.useState("openMethod"),
          k = c.useState("titleElementId"),
          w = c.useState("transitionStatus"),
          T = c.useState("role"),
          I = h.useState("floatingId");
        d$p(), OZ({
          open: y,
          ref: c.context.popupRef,
          onComplete() {
            y && c.context.onOpenChangeComplete?.(!0);
          }
        });
        const A = a === void 0 ? bTh(c.context.popupRef) : a,
          P = b > 0,
          M = c.useStateSetter("popupElement"),
          O = Dm("div", e, {
            state: {
              open: y,
              nested: _,
              transitionStatus: w,
              nestedDialogOpen: P
            },
            props: [p, {
              id: I,
              "aria-labelledby": k,
              "aria-describedby": u,
              role: T,
              ...YSt,
              hidden: !g,
              onKeyDown(U) {
                QSt.has(U.key) && U.stopPropagation();
              },
              style: {
                [h$p]: b
              }
            }, l],
            ref: [n, c.context.popupRef, M],
            stateAttributesMapping: D4a
          });
        return Krk(ahi, {
          context: h,
          openInteractionType: S,
          disabled: !g,
          closeOnFocusOut: !d,
          initialFocus: A,
          returnFocus: o,
          modal: f !== !1,
          restoreFocus: "popup",
          children: O
        });
      }), process.env.NODE_ENV !== "production" && (N4a.displayName = "DialogPopup");
    }
  });
import * as Xrk from "./react-runtime/react/esm-index-production.js";
import { jsx as f$p, jsxs as Qrk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var L4a,
  Zrk = L({
    "DialogPortal.js"() {
      E(), A1n(), Kst(), M4a(), jhi(), KUt(), L4a = Xrk.forwardRef(function (e, n) {
        const {
            keepMounted: i = !1,
            ...r
          } = e,
          s = Vst(),
          o = s.useState("mounted"),
          a = s.useState("modal"),
          l = s.useState("open");
        return o || i ? f$p(lKr.Provider, {
          value: i,
          children: Qrk(VUt, {
            ref: n,
            ...r,
            children: [o && a === !0 && f$p(njt, {
              ref: s.context.internalBackdropRef,
              inert: x1n(!l)
            }), e.children]
          })
        }) : null;
      }), process.env.NODE_ENV !== "production" && (L4a.displayName = "DialogPortal");
    }
  });
import * as g$p from "./react-runtime/react/esm-index-production.js";
function Jrk({
  store: t,
  parentContext: e,
  isDrawer: n
}) {
  const i = t.useState("open"),
    r = t.useState("disablePointerDismissal"),
    s = t.useState("modal"),
    o = t.useState("popupElement"),
    a = t.useState("floatingRootContext"),
    [l, c] = g$p.useState(0),
    [u, d] = g$p.useState(0),
    h = l === 0,
    p = QUt(a, {
      outsidePressEvent() {
        return t.context.internalBackdropRef.current || t.context.backdropRef.current ? "intentional" : {
          mouse: s === "trap-focus" ? "sloppy" : "intentional",
          touch: "sloppy"
        };
      },
      outsidePress(f) {
        if (!t.context.outsidePressEnabledRef.current || "button" in f && f.button !== 0) return !1;
        if ("touches" in f) {
          if (f.type === "touchend") {
            if (f.changedTouches.length !== 1 || f.touches.length !== 0) return !1;
          } else if (f.touches.length !== 1) return !1;
        }
        const g = U6(f);
        if (h && !r) {
          if (s) {
            const _ = t.context.internalBackdropRef.current,
              b = t.context.backdropRef.current;
            return _ || b ? _ === g || b === g || lg(g, o) && !g?.hasAttribute("data-base-ui-portal") : !0;
          }
          return !0;
        }
        return !1;
      },
      escapeKey: h
    });
  return SEh(i && s === !0, o), t.useContextCallback("onNestedDialogOpen", (f, g) => {
    c(f), d(g);
  }), Ru(() => (e?.onNestedDialogOpen && (i ? e.onNestedDialogOpen(l + 1, u + (n ? 1 : 0)) : e.onNestedDialogOpen(0, 0)), () => {
    e?.onNestedDialogOpen && i && e.onNestedDialogOpen(0, 0);
  }), [n, i, l, u, e]), Shi(t, {
    activeTriggerProps: p.reference,
    inactiveTriggerProps: p.trigger,
    popupProps: p.floating,
    nestedOpenDialogCount: l,
    nestedOpenDrawerCount: u
  }), null;
}
var esk = L({
  "useDialogRoot.js"() {
    E(), Kv(), EEh(), ZUt(), fM(), Xj();
  }
});
import * as O4a from "./react-runtime/react/esm-index-production.js";
function tsk() {
  const t = new n5e();
  return new Dpi(Object.freeze(v$p(void 0, t)), Object.freeze(_$p(t)), F4a);
}
function v$p(t, e, n, i = !1) {
  return {
    ...whi(e, n, i),
    modal: !0,
    disablePointerDismissal: !1,
    viewportElement: null,
    descriptionElementId: void 0,
    titleElementId: void 0,
    openMethod: null,
    nested: !1,
    nestedOpenDialogCount: 0,
    nestedOpenDrawerCount: 0,
    role: "dialog",
    ...t
  };
}
function _$p(t) {
  return {
    popupRef: O4a.createRef(),
    backdropRef: O4a.createRef(),
    internalBackdropRef: O4a.createRef(),
    outsidePressEnabledRef: {
      current: !0
    },
    triggerElements: t,
    onOpenChange: void 0,
    onOpenChangeComplete: void 0
  };
}
var b$p,
  y$p,
  S$p,
  F4a,
  k$p,
  w$p = L({
    "DialogStore.js"() {
      E(), uOr(), Chi(), Ait(), w1n(), Xj(), b$p = Object.defineProperty, y$p = (t, e, n) => e in t ? b$p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, S$p = (t, e, n) => y$p(t, typeof e != "symbol" ? e + "" : e, n), F4a = {
        ...T1n,
        modal: t => t.modal,
        nested: t => t.nested,
        nestedOpenDialogCount: t => t.nestedOpenDialogCount,
        nestedOpenDrawerCount: t => t.nestedOpenDrawerCount,
        disablePointerDismissal: t => t.disablePointerDismissal,
        openMethod: t => t.openMethod,
        descriptionElementId: t => t.descriptionElementId,
        titleElementId: t => t.titleElementId,
        viewportElement: t => t.viewportElement,
        role: t => t.role
      }, k$p = class extends ZHe {
        constructor(t, e, n) {
          const i = new n5e(),
            r = v$p(t, i, e, n);
          super(r, _$p(i), F4a), S$p(this, "setOpen", (s, o) => {
            o.preventUnmountOnClose = () => {
              this.set("preventUnmountingOnClose", !0);
            }, !s && o.trigger == null && this.state.activeTriggerId != null && (o.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(s, o), !o.isCanceled && (this.state.floatingRootContext.dispatchOpenChange(s, o), this.update(KNr(this.state, s, o.trigger)));
          });
        }
      };
    }
  });
import * as nsk from "./react-runtime/react/esm-index-production.js";
import { jsxs as isk, jsx as C$p } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rsk(t, e) {
  const {
      children: n,
      open: i,
      defaultOpen: r = !1,
      onOpenChange: s,
      onOpenChangeComplete: o,
      disablePointerDismissal: a = !1,
      modal: l = !0,
      actionsRef: c,
      handle: u,
      triggerId: d,
      defaultTriggerId: h = null
    } = e,
    p = t === "drawer",
    f = t === "alert-dialog",
    g = f ? !0 : l,
    _ = f || a,
    b = f ? "alertdialog" : "dialog",
    y = Vst(!0),
    S = y != null,
    k = {
      modal: g,
      disablePointerDismissal: _,
      nested: S,
      role: b
    },
    w = VNr((N, O) => new k$p({
      open: r,
      openProp: i,
      activeTriggerId: h,
      triggerIdProp: d,
      ...k
    }, N, O), !0);
  w.useControlledProp("openProp", i), w.useControlledProp("triggerIdProp", d), w.useSyncedValues(k), w.useContextCallback("onOpenChange", s), w.useContextCallback("onOpenChangeComplete", o);
  const T = w.useState("open"),
    I = w.useState("mounted"),
    A = w.useState("payload");
  wTh(w, T), bhi(w);
  const {
    forceUnmount: P
  } = yhi(T, w);
  nsk.useImperativeHandle(c, () => ({
    unmount: P,
    close: () => w.setOpen(!1, fp(Rit))
  }), [P, w]);
  const M = T || I;
  return isk(aKr.Provider, {
    value: w,
    children: [u && C$p(vhi, {
      handle: u,
      store: w
    }), M && C$p(Jrk, {
      store: w,
      parentContext: y?.context,
      isDrawer: p
    }), typeof n == "function" ? n({
      payload: A
    }) : n]
  });
}
var ssk = L({
    "useRenderDialogRoot.js"() {
      E(), esk(), Kst(), w$p(), WS(), Xj(), Kb();
    }
  }),
  B4a,
  osk = L({
    "DialogRoot.js"() {
      E(), t5e(), ssk(), B4a = p1n(function (e) {
        return rsk("dialog", e);
      }), process.env.NODE_ENV !== "production" && (B4a.displayName = "DialogRoot");
    }
  });
import * as ask from "./react-runtime/react/esm-index-production.js";
var U4a,
  lsk = L({
    "DialogViewport.js"() {
      E(), Nm(), Kst(), M4a(), m$p(), U4a = ask.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            children: o,
            ...a
          } = e,
          l = d$p(),
          c = Vst(),
          u = c.useState("open"),
          d = c.useState("nested"),
          h = c.useState("transitionStatus"),
          p = c.useState("nestedOpenDialogCount"),
          f = c.useState("mounted"),
          g = c.useStateSetter("viewportElement"),
          _ = p > 0;
        return Dm("div", e, {
          enabled: l || f,
          state: {
            open: u,
            nested: d,
            transitionStatus: h,
            nestedDialogOpen: _
          },
          ref: [n, g],
          stateAttributesMapping: D4a,
          props: [{
            role: "presentation",
            hidden: !f,
            style: {
              pointerEvents: u ? void 0 : "none"
            },
            children: o
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (U4a.displayName = "DialogViewport");
    }
  });
import * as csk from "./react-runtime/react/esm-index-production.js";
var j4a,
  usk = L({
    "DialogTitle.js"() {
      E(), Kst(), Nm(), b2(), j4a = csk.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = e,
          l = Vst(),
          c = pR(o);
        return l.useSyncedValueWithCleanup("titleElementId", c), Dm("h2", e, {
          ref: n,
          props: [{
            id: c
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (j4a.displayName = "DialogTitle");
    }
  });
import * as dsk from "./react-runtime/react/esm-index-production.js";
var $4a,
  hsk = L({
    "DialogTrigger.js"() {
      E(), Mk(), t5e(), Kst(), Lz(), Nm(), OW(), l_e(), b2(), Bhi(), Ehi(), Xj(), XUt(), $4a = Zdi(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            nativeButton: a = !0,
            id: l,
            payload: c,
            handle: u,
            ...d
          } = e,
          h = Vst(!0),
          f = Thi(u) ?? h;
        if (!f) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: <Dialog.Trigger> must be used within <Dialog.Root> or provided with a handle." : N1(79));
        const g = pR(l),
          _ = f.useState("floatingRootContext"),
          b = f.useState("isOpenedByTrigger", g),
          y = f.useState("triggerPopupId", g),
          S = dsk.useRef(null),
          {
            registerTrigger: k,
            isMountedByThisTrigger: w
          } = _hi(g, S, f, {
            payload: c
          }),
          {
            getButtonProps: T,
            buttonRef: I
          } = Nz({
            disabled: o,
            native: a
          }),
          A = YUt(_),
          P = $la(() => f.select("open"), O => {
            f.set("openMethod", O);
          }),
          M = {
            disabled: o,
            open: b
          },
          N = f.useState("triggerProps", w);
        return Dm("button", e, {
          state: M,
          ref: [I, n, k, S],
          props: [A.reference, N, P, {
            [INr]: "",
            id: g,
            "aria-haspopup": "dialog",
            "aria-expanded": b,
            "aria-controls": y
          }, d, T],
          stateAttributesMapping: c1n
        });
      }), process.env.NODE_ENV !== "production" && ($4a.displayName = "DialogTrigger");
    }
  });
function psk() {
  return new H4a();
}
var H4a,
  msk = L({
    "DialogHandle.js"() {
      E(), w$p(), WS(), GNr(), Kb(), H4a = class extends phi {
        constructor() {
          super(tsk(), "Dialog", !1);
        }
        open(t) {
          this.openByTrigger(t);
        }
        openWithPayload(t) {
          const e = this.attachedStore;
          if (e === null) {
            process.env.NODE_ENV !== "production" && console.warn("Base UI: DialogHandle.openWithPayload() was called while no root using this handle is mounted. The call and its payload were ignored; mount a root with this handle before opening it imperatively.");
            return;
          }
          e.set("payload", t), e.setOpen(!0, fp(Rit));
        }
        close() {
          this.closePopup();
        }
        get isOpen() {
          return this.attachedStore?.select("open") ?? !1;
        }
      };
    }
  });
import { jsx as Rae, jsxs as T$p } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Vwe } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as fsk, useContext as gsk, useState as E$p, useLayoutEffect as vsk } from "./react-runtime/react/esm-index-production.js";
function _sk(t) {
  const e = gsk(G4a);
  if (e === null) throw new Error(`${t} must be used within DialogNew.Root`);
  return e;
}
function bsk(t) {
  const e = Vwe(27);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    open: s,
    defaultOpen: a,
    onOpenChange: i,
    onOpenChangeComplete: r,
    children: n,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = a === void 0 ? !1 : a,
    [c, u] = E$p(l),
    d = s ?? c,
    [h, p] = E$p(d);
  let f, g;
  e[7] !== d ? (f = () => {
    d && p(!0);
  }, g = [d], e[7] = d, e[8] = f, e[9] = g) : (f = e[8], g = e[9]), vsk(f, g);
  let _;
  e[10] !== i || e[11] !== s ? (_ = (A, P) => {
    i?.(A, P), s === void 0 && !P.isCanceled && u(A);
  }, e[10] = i, e[11] = s, e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] !== r ? (y = A => {
    p(A), r?.(A);
  }, e[13] = r, e[14] = y) : y = e[14];
  const S = y;
  let k;
  e[15] !== h ? (k = {
    layerActive: h
  }, e[15] = h, e[16] = k) : k = e[16];
  const w = k;
  let T;
  e[17] !== n || e[18] !== l || e[19] !== b || e[20] !== S || e[21] !== s || e[22] !== o ? (T = Rae(B4a, {
    ...o,
    open: s,
    defaultOpen: l,
    onOpenChange: b,
    onOpenChangeComplete: S,
    children: n
  }), e[17] = n, e[18] = l, e[19] = b, e[20] = S, e[21] = s, e[22] = o, e[23] = T) : T = e[23];
  let I;
  return e[24] !== w || e[25] !== T ? (I = Rae(G4a.Provider, {
    value: w,
    children: T
  }), e[24] = w, e[25] = T, e[26] = I) : I = e[26], I;
}
function ysk(t) {
  const e = Vwe(6);
  let n, i;
  e[0] !== t ? ({
    ref: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = Rae($4a, {
    ...i,
    ref: n,
    "data-component": "base-dialog-trigger"
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function Ssk(t) {
  const e = Vwe(9);
  let n, i, r;
  e[0] !== t ? ({
    container: n,
    ref: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = eL(),
    {
      layerActive: o
    } = _sk("DialogNew.Portal"),
    {
      portalLayerStyles: a
    } = Zj("modal", o),
    l = n === void 0 ? s ?? void 0 : n;
  let c;
  return e[4] !== a || e[5] !== i || e[6] !== r || e[7] !== l ? (c = Rae(L4a, {
    ...r,
    ref: i,
    container: l,
    "data-component": "base-dialog-portal",
    style: a
  }), e[4] = a, e[5] = i, e[6] = r, e[7] = l, e[8] = c) : c = e[8], c;
}
function ksk(t) {
  const e = Vwe(10);
  let n, i, r;
  e[0] !== t ? ({
    ref: n,
    stylexStyles: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== r ? (s = yn(Yst.backdrop, r), e[4] = r, e[5] = s) : s = e[5];
  let o;
  return e[6] !== n || e[7] !== i || e[8] !== s ? (o = Rae(A4a, {
    ...i,
    ref: n,
    "data-component": "base-dialog-backdrop",
    ...s
  }), e[6] = n, e[7] = i, e[8] = s, e[9] = o) : o = e[9], o;
}
function wsk(t) {
  const e = Vwe(10);
  let n, i, r;
  e[0] !== t ? ({
    ref: n,
    stylexStyles: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s;
  e[4] !== r ? (s = yn(Yst.viewport, r), e[4] = r, e[5] = s) : s = e[5];
  let o;
  return e[6] !== n || e[7] !== i || e[8] !== s ? (o = Rae(U4a, {
    ...i,
    ref: n,
    "data-component": "base-dialog-viewport",
    ...s
  }), e[6] = n, e[7] = i, e[8] = s, e[9] = o) : o = e[9], o;
}
function Csk(t) {
  const e = Vwe(13);
  let n, i, r, s;
  e[0] !== t ? ({
    ref: n,
    size: s,
    stylexStyles: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? "md" : s;
  let a;
  e[5] !== o || e[6] !== r ? (a = yn(Yst.popup, A$p[o], r), e[5] = o, e[6] = r, e[7] = a) : a = e[7];
  let l;
  return e[8] !== n || e[9] !== i || e[10] !== o || e[11] !== a ? (l = Rae(N4a, {
    ...i,
    ref: n,
    "data-component": "base-dialog-popup",
    "data-size": o,
    ...a
  }), e[8] = n, e[9] = i, e[10] = o, e[11] = a, e[12] = l) : l = e[12], l;
}
function Tsk(t) {
  const e = Vwe(15);
  let n, i, r, s, o;
  e[0] !== t ? ({
    ref: r,
    title: o,
    description: i,
    children: n,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = o !== void 0 || i !== void 0;
  let l;
  e[6] !== i || e[7] !== a || e[8] !== o ? (l = a ? T$p(W4a, {
    children: [o !== void 0 ? Rae(I$p, {
      children: o
    }) : null, i !== void 0 ? Rae(x$p, {
      children: i
    }) : null]
  }) : null, e[6] = i, e[7] = a, e[8] = o, e[9] = l) : l = e[9];
  let c;
  return e[10] !== n || e[11] !== r || e[12] !== s || e[13] !== l ? (c = T$p("div", {
    ...s,
    ref: r,
    "data-component": "base-dialog-header",
    className: "ui-1n2onr6 ui-78zum5 ui-1cy8zhl ui-1qughib ui-ehausa ui-1t8xvyj ui-10cfkro ui-usxwy5 ui-193t4r6",
    children: [l, n]
  }), e[10] = n, e[11] = r, e[12] = s, e[13] = l, e[14] = c) : c = e[14], c;
}
function W4a(t) {
  const e = Vwe(6);
  let n, i;
  e[0] !== t ? ({
    ref: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  return e[3] !== n || e[4] !== i ? (r = Rae("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-header-lead",
    className: "ui-78zum5 ui-dt5ytf ui-1iyjqo2 ui-euugli ui-11twubx"
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function Esk(t) {
  const e = Vwe(11);
  let n, i, r, s;
  e[0] !== t ? ({
    ref: n,
    scrollable: r,
    topInset: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = r === void 0 ? !1 : r,
    a = s === void 0 ? "compact" : s,
    l = o || void 0;
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-t9g0qb"
    },
    2: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-exx8yu"
    },
    1: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-t9g0qb ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1odjw0f"
    },
    3: {
      className: "ui-euugli ui-2lwn1j ui-10cfkro ui-20eq2h ui-193t4r6 ui-1wd3ewq ui-11wthnw ui-1ja60sm ui-exx8yu ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1odjw0f"
    }
  }, e[5] = c) : c = e[5];
  const u = c[(a === "compact") << 1 | !!o << 0];
  let d;
  return e[6] !== n || e[7] !== i || e[8] !== l || e[9] !== u ? (d = Rae("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-content",
    "data-scrollable": l,
    ...u
  }), e[6] = n, e[7] = i, e[8] = l, e[9] = u, e[10] = d) : d = e[10], d;
}
function Isk(t) {
  const e = Vwe(10);
  let n, i, r;
  e[0] !== t ? ({
    ref: n,
    justify: r,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === void 0 ? "end" : r;
  let o;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j"
    },
    4: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1nhvcw1"
    },
    2: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-13a6bvl"
    },
    6: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-13a6bvl"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    5: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    3: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    },
    7: {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-a0y8cy ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1qughib"
    }
  }, e[4] = o) : o = e[4];
  const a = o[(s === "start") << 2 | (s === "end") << 1 | (s === "between") << 0];
  let l;
  return e[5] !== s || e[6] !== n || e[7] !== i || e[8] !== a ? (l = Rae("div", {
    ...i,
    ref: n,
    "data-component": "base-dialog-footer",
    "data-justify": s,
    ...a
  }), e[5] = s, e[6] = n, e[7] = i, e[8] = a, e[9] = l) : l = e[9], l;
}