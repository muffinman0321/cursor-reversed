function _$t(r) {
  r === void 0 && (r = {});
  const {
      placement: e = "bottom",
      strategy: a = "absolute",
      middleware: s = [],
      platform: l,
      elements: {
        reference: u,
        floating: p
      } = {},
      transform: m = !0,
      whileElementsMounted: b,
      open: g
    } = r,
    [_, k] = Ey.useState({
      x: 0,
      y: 0,
      strategy: a,
      placement: e,
      middlewareData: {},
      isPositioned: !1
    }),
    [x, C] = Ey.useState(s);
  Bme(x, s) || C(s);
  const [E, A] = Ey.useState(null),
    [$, I] = Ey.useState(null),
    R = Ey.useCallback(ne => {
      ne !== L.current && (L.current = ne, A(ne));
    }, []),
    M = Ey.useCallback(ne => {
      ne !== z.current && (z.current = ne, I(ne));
    }, []),
    P = u || E,
    j = p || $,
    L = Ey.useRef(null),
    z = Ey.useRef(null),
    B = Ey.useRef(_),
    F = b != null,
    q = AIe(b),
    H = AIe(l),
    Z = AIe(g),
    V = Ey.useCallback(() => {
      if (!L.current || !z.current) return;
      const ne = {
        placement: e,
        strategy: a,
        middleware: x
      };
      H.current && (ne.platform = H.current), nnr(L.current, z.current, ne).then(ie => {
        const W = {
          ...ie,
          isPositioned: Z.current !== !1
        };
        K.current && !Bme(B.current, W) && (B.current = W, omi.flushSync(() => {
          k(W);
        }));
      });
    }, [x, e, a, H, Z]);
  qme(() => {
    g === !1 && B.current.isPositioned && (B.current.isPositioned = !1, k(ne => ({
      ...ne,
      isPositioned: !1
    })));
  }, [g]);
  const K = Ey.useRef(!1);
  qme(() => (K.current = !0, () => {
    K.current = !1;
  }), []), qme(() => {
    if (P && (L.current = P), j && (z.current = j), P && j) {
      if (q.current) return q.current(P, j, V);
      V();
    }
  }, [P, j, V, q, F]);
  const X = Ey.useMemo(() => ({
      reference: L,
      floating: z,
      setReference: R,
      setFloating: M
    }), [R, M]),
    J = Ey.useMemo(() => ({
      reference: P,
      floating: j
    }), [P, j]),
    te = Ey.useMemo(() => {
      const ne = {
        position: a,
        left: 0,
        top: 0
      };
      if (!J.floating) return ne;
      const ie = w$t(J.floating, _.x),
        W = w$t(J.floating, _.y);
      return m ? {
        ...ne,
        transform: "translate(" + ie + "px, " + W + "px)",
        ...(y$t(J.floating) >= 1.5 && {
          willChange: "transform"
        })
      } : {
        position: a,
        left: ie,
        top: W
      };
    }, [a, m, J.floating, _.x, _.y]);
  return Ey.useMemo(() => ({
    ..._,
    update: V,
    refs: X,
    elements: J,
    floatingStyles: te
  }), [_, V, X, J, te]);
}
var inr,
  anr,
  qme,
  TIe,
  $Ie,
  onr,
  IIe,
  NIe,
  RIe = Te({
    "floating-ui.react-dom.mjs"() {
      rnr(), rnr(), inr = typeof document < "u", anr = i(function () {}, "noop"), qme = inr ? ami : anr, i(Bme, "deepEqual"), i(y$t, "getDPR"), i(w$t, "roundByDPR"), i(AIe, "useLatestRef"), i(_$t, "useFloating"), TIe = i((r, e) => {
        const a = Ytr(r);
        return {
          name: a.name,
          fn: a.fn,
          options: [r, e]
        };
      }, "offset"), $Ie = i((r, e) => {
        const a = Jtr(r);
        return {
          name: a.name,
          fn: a.fn,
          options: [r, e]
        };
      }, "shift"), onr = i((r, e) => ({
        fn: tnr(r).fn,
        options: [r, e]
      }), "limitShift"), IIe = i((r, e) => {
        const a = Qtr(r);
        return {
          name: a.name,
          fn: a.fn,
          options: [r, e]
        };
      }, "flip"), NIe = i((r, e) => {
        const a = enr(r);
        return {
          name: a.name,
          fn: a.fn,
          options: [r, e]
        };
      }, "size");
    }
  });
function um(r) {
  return aP(r, "base-ui");
}
var Xm = Te({
  "useBaseUiId.mjs"() {
    "use client";

    qY(), i(um, "useBaseUiId");
  }
});
function i3(r) {
  const e = smi(3),
    a = lmi(r);
  let s, l;
  return e[0] !== r ? (s = i(() => {
    a.current = r;
  }, "t0"), l = [r], e[0] = r, e[1] = s, e[2] = l) : (s = e[1], l = e[2]), cmi(s, l), a;
}
var Ume = Te({
  "use-latest-ref.ts"() {
    "use strict";

    i(i3, "useLatestRef");
  }
});
function a3() {
  return dmi(snr).root;
}
var snr,
  yxi = Te({
    "PortalContext.tsx"() {
      "use strict";

      snr = umi({
        root: null
      }), i(a3, "usePortalRoot");
    }
  });
function cnr() {
  const r = v$t;
  return v$t += mnr, {
    zIndex: r,
    release: i(() => {}, "release")
  };
}
function lnr() {
  return fmi(fnr);
}
function o3(r, e) {
  const a = pmi(10),
    s = lnr(),
    [l, u] = gmi(null);
  let p, m;
  a[0] !== e || a[1] !== s ? (p = i(() => {
    if (!e) {
      u(null);
      return;
    }
    const k = s?.claimZIndex() ?? cnr();
    return u(k.zIndex), () => {
      k.release();
    };
  }, "t0"), m = [e, s], a[0] = e, a[1] = s, a[2] = p, a[3] = m) : (p = a[2], m = a[3]), hmi(p, m);
  let b;
  e: {
    if (l === null) {
      b = dnr;
      break e;
    }
    const k = unr[r],
      x = String(l);
    let C;
    a[4] !== k || a[5] !== x ? (C = {
      [k]: x
    }, a[4] = k, a[5] = x, a[6] = C) : C = a[6], b = C;
  }
  const g = b;
  let _;
  return a[7] !== l || a[8] !== g ? (_ = {
    zIndex: l,
    portalLayerStyles: g
  }, a[7] = l, a[8] = g, a[9] = _) : _ = a[9], _;
}
var unr,
  dnr,
  pnr,
  mnr,
  v$t,
  fnr,
  wxi = Te({
    "PortalLayeringContext.tsx"() {
      "use strict";

      unr = {
        dropdown: "--ui-portal-layer-z-index-dropdown",
        tooltip: "--ui-portal-layer-z-index-tooltip",
        modal: "--ui-portal-layer-z-index-modal",
        popover: "--ui-portal-layer-z-index-popover"
      }, dnr = {}, pnr = 3e3, mnr = 10, v$t = pnr, i(cnr, "claimFallbackPortalZIndex"), fnr = mmi(null), i(lnr, "usePortalLayeringContext"), i(o3, "usePortalLayerClaim");
    }
  }),
  s3 = Te({
    "index.ts"() {
      "use strict";

      yxi(), wxi();
    }
  }),
  OS,
  UY = Te({
    "error.mjs"() {
      mtr(), OS = a$t("error", "Base UI");
    }
  });
function c3({
  controlled: r,
  default: e,
  name: a,
  state: s = "value"
}) {
  const {
      current: l
    } = AX.useRef(r !== void 0),
    [u, p] = AX.useState(e),
    m = l && r !== void 0 ? r : u;
  {
    AX.useEffect(() => {
      l !== (r !== void 0) && OS([`A component is changing the ${l ? "" : "un"}controlled ${s} state of ${a} to be ${l ? "un" : ""}controlled.`, "Elements should not switch from uncontrolled to controlled (or vice versa).", `Decide between using a controlled or uncontrolled ${a} element for the lifetime of the component.`, "The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.", "More info: https://fb.me/react-controlled-components"].join(`
`));
    }, [s, a, r]);
    const {
      current: g
    } = AX.useRef(e);
    AX.useEffect(() => {
      !l && k$t(g) !== k$t(e) && OS([`A component is changing the default ${s} state of an uncontrolled ${a} after being initialized. To suppress this warning opt to use a controlled ${a}.`].join(`
`));
    }, [e]);
  }
  const b = AX.useCallback(g => {
    l || p(g);
  }, []);
  return [m, b];
}
function k$t(r) {
  let e = 0;
  const a = new WeakMap();
  try {
    return JSON.stringify(r, i(function (u, p) {
      if (!(u === "_owner" && this != null && typeof this == "object" && "$$typeof" in this)) {
        if (typeof p == "bigint") return `__bigint__:${p}`;
        if (p !== null && typeof p == "object") {
          const m = a.get(p);
          if (m !== void 0) return `__object__:${m}`;
          a.set(p, e), e += 1;
        }
        return p;
      }
    }, "replacer")) ?? `__top__:${typeof r}`;
  } catch {
    return "__unserializable__";
  }
}
var OT = Te({
  "useControlled.mjs"() {
    "use client";

    UY(), i(c3, "useControlled"), i(k$t, "serializeToDevModeString");
  }
});
function hnr() {
  return mVn.useContext(MIe);
}
var MIe,
  gnr = Te({
    "CompositeListContext.mjs"() {
      "use client";

      MIe = mVn.createContext({
        register: i(() => {}, "register"),
        unregister: i(() => {}, "unregister"),
        subscribeMapChange: i(() => () => {}, "subscribeMapChange"),
        nextIndexRef: {
          current: 0
        }
      }), MIe.displayName = "CompositeListContext", i(hnr, "useCompositeListContext");
    }
  });
function Gme(r = !1) {
  const e = fVn.useContext(PIe);
  if (e === void 0 && !r) throw new Error("Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>.");
  return e;
}
var PIe,
  Wme = Te({
    "CompositeRootContext.mjs"() {
      "use client";

      PIe = fVn.createContext(void 0), PIe.displayName = "CompositeRootContext", i(Gme, "useCompositeRootContext");
    }
  });
function bnr(r) {
  const {
      focusableWhenDisabled: e,
      disabled: a,
      composite: s = !1,
      tabIndex: l = 0,
      isNativeButton: u
    } = r,
    p = s && e !== !1,
    m = s && e === !1;
  return {
    props: bmi.useMemo(() => {
      const g = {
        onKeyDown(_) {
          a && e && _.key !== "Tab" && _.preventDefault();
        }
      };
      return s || (g.tabIndex = l, !u && a && (g.tabIndex = e ? l : -1)), (u && (e || p) || !u && a) && (g["aria-disabled"] = a), u && (!e || m) && (g.disabled = a), g;
    }, [s, a, e, p, m, u, l])
  };
}
var _xi = Te({
  "useFocusableWhenDisabled.mjs"() {
    "use client";

    i(bnr, "useFocusableWhenDisabled");
  }
});
function sP(r, e, {
  detail: a = 0
} = {}) {
  r.dispatchEvent(new (nd(r).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: a,
    shiftKey: e.shiftKey,
    ctrlKey: e.ctrlKey,
    altKey: e.altKey,
    metaKey: e.metaKey
  }));
}
var Hme = Te({
  "dispatchClickWithModifiers.mjs"() {
    Gp(), i(sP, "dispatchClickWithModifiers");
  }
});
function v0(r = {}) {
  const {
      disabled: e = !1,
      focusableWhenDisabled: a,
      tabIndex: s = 0,
      native: l = !0,
      composite: u
    } = r,
    p = fTe.useRef(null),
    m = Gme(!0),
    b = u ?? m !== void 0,
    {
      props: g
    } = bnr({
      focusableWhenDisabled: a,
      disabled: e,
      composite: b,
      tabIndex: s,
      isNativeButton: l
    });
  fTe.useEffect(() => {
    if (!p.current) return;
    const C = Vme(p.current);
    if (l) {
      if (!C) {
        const E = MS.captureOwnerStack?.() || "";
        OS(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${E}`);
      }
    } else if (C) {
      const E = MS.captureOwnerStack?.() || "";
      OS(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${E}`);
    }
  }, [l]);
  const _ = fTe.useCallback(() => {
    const C = p.current;
    Vme(C) && b && e && g.disabled === void 0 && C.disabled && (C.disabled = !1);
  }, [e, g.disabled, b]);
  Lr(_, [_]);
  const k = fTe.useCallback((C = {}) => {
      const {
        onClick: E,
        onMouseDown: A,
        onKeyUp: $,
        onKeyDown: I,
        onPointerDown: R,
        ...M
      } = C;
      return Xh({
        onClick(P) {
          if (e) {
            P.preventDefault();
            return;
          }
          E?.(P);
        },
        onMouseDown(P) {
          e || A?.(P);
        },
        onKeyDown(P) {
          if (e || (Rme(P), I?.(P), P.baseUIHandlerPrevented)) return;
          const j = P.target === P.currentTarget,
            L = P.currentTarget,
            z = Vme(L),
            B = !l && ynr(L),
            F = j && (l ? z : !B),
            q = P.key === "Enter",
            H = P.key === " ",
            Z = L.getAttribute("role"),
            V = Z?.startsWith("menuitem") || Z === "option" || Z === "gridcell";
          if (j && b && H) {
            if (P.defaultPrevented && V) return;
            P.preventDefault(), (!l || z) && (P.preventBaseUIHandler(), sP(L, P));
            return;
          }
          if (!F || l || !H && !q) {
            j && B && H && P.preventDefault();
            return;
          }
          P.defaultPrevented || (P.preventDefault(), q && (P.preventBaseUIHandler(), sP(L, P)));
        },
        onKeyUp(P) {
          if (!e) {
            if (Rme(P), $?.(P), P.target === P.currentTarget && l && b && Vme(P.currentTarget) && P.key === " ") {
              P.preventDefault();
              return;
            }
            P.baseUIHandlerPrevented || P.target === P.currentTarget && !l && !b && !P.defaultPrevented && P.key === " " && (P.preventBaseUIHandler(), sP(P.currentTarget, P));
          }
        },
        onPointerDown(P) {
          if (e) {
            P.preventDefault();
            return;
          }
          R?.(P);
        }
      }, l ? {
        type: "button"
      } : {
        role: "button"
      }, g, M);
    }, [e, g, b, l]),
    x = Hr(C => {
      p.current = C, _();
    });
  return {
    getButtonProps: k,
    buttonRef: x
  };
}
function Vme(r) {
  return bc(r) && r.tagName === "BUTTON";
}
function ynr(r) {
  return bc(r) && r.tagName === "A" && !!r.href;
}
var Zme = Te({
  "useButton.mjs"() {
    "use client";

    ou(), yc(), UY(), zY(), Co(), X_(), Wme(), _xi(), Hme(), i(v0, "useButton"), i(Vme, "isButtonElement"), i(ynr, "isValidLinkElement");
  }
});
function vC(r = {}) {
  const {
      guess: e,
      label: a,
      metadata: s,
      textRef: l,
      index: u
    } = r,
    {
      register: p,
      unregister: m,
      subscribeMapChange: b,
      nextIndexRef: g
    } = hnr(),
    _ = hTe.useRef(-1),
    [k, x] = hTe.useState(u == null && e ? () => {
      if (_.current === -1) {
        const $ = g.current;
        g.current += 1, _.current = $;
      }
      return _.current;
    } : -1),
    C = u ?? k,
    E = hTe.useRef(null),
    A = hTe.useCallback($ => {
      const I = E.current;
      I && m(I), E.current = $, $ && p($, {
        metadata: s ?? null,
        index: u ?? null,
        label: a,
        textRef: l
      });
    }, [u, p, m, s, a, l]);
  return Lr(() => {
    if (u == null) return b($ => {
      const I = E.current ? $.get(E.current)?.index : null;
      I != null && x(I);
    });
  }, [u, b]), {
    ref: A,
    index: C
  };
}
var zS = Te({
  "useCompositeListItem.mjs"() {
    "use client";

    Co(), gnr(), i(vC, "useCompositeListItem");
  }
});
function x$t(r = {}) {
  const {
      highlightItemOnHover: e,
      highlightedIndex: a,
      onHighlightedIndexChange: s
    } = Gme(),
    {
      ref: l,
      index: u
    } = vC(r),
    p = a === u,
    m = ymi.useRef(null),
    b = J_(l, m);
  return {
    compositeProps: {
      tabIndex: p ? 0 : -1,
      onFocus() {
        s(u);
      },
      onMouseMove() {
        const _ = m.current;
        if (!e || !_) return;
        const k = _.hasAttribute("disabled") || _.ariaDisabled === "true";
        !p && !k && _.focus();
      }
    },
    compositeRef: b,
    index: u
  };
}
var wnr = Te({
    "useCompositeItem.mjs"() {
      "use client";

      _C(), Wme(), zS(), i(x$t, "useCompositeItem");
    }
  }),
  Kme,
  vxi = Te({
    "Button.mjs"() {
      "use client";

      Zme(), Gi(), Kme = wmi.forwardRef(i(function (e, a) {
        const {
            render: s,
            className: l,
            disabled: u = !1,
            focusableWhenDisabled: p = !1,
            nativeButton: m = !0,
            style: b,
            ...g
          } = e,
          {
            getButtonProps: _,
            buttonRef: k
          } = v0({
            disabled: u,
            focusableWhenDisabled: p,
            native: m
          });
        return Ui("button", e, {
          state: {
            disabled: u
          },
          ref: [a, k],
          props: [g, _]
        });
      }, "Button")), Kme.displayName = "Button";
    }
  }),
  C$t = Te({
    "index.mjs"() {
      vxi();
    }
  }),
  jIe,
  S$t,
  _nr,
  E$t = Te({
    "control-tone.stylex.ts"() {
      "use strict";

      jIe = {
        foreground: {
          "--ui-button-fg": "ui-1h31wig ui-qalphj ui-alrmhx ui-1e1xjh9 ui-1eont2s ui-qygd40 ui-1ucl2ju ui-111ni6s ui-3id928 ui-wqjwyh ui-v6bjuk ui-17og37h ui-1mruliz ui-10ch5e ui-1xnt5ni ui-bcxwum",
          "--ui-button-fg-hover": "ui-ve8a38 ui-572mpw ui-vp5bk3 ui-16shgaf ui-mjj3su ui-1v3oqsu ui-2ngaw7 ui-28dmf3",
          $$css: !0
        }
      }, S$t = {
        secondary: {
          "--ui-button-fg": "ui-1j8p2m6",
          "--ui-button-fg-hover": "ui-e6ovir",
          $$css: !0
        },
        tertiary: {
          "--ui-button-fg": "ui-1fwx157",
          "--ui-button-fg-hover": "ui-111fdx3",
          $$css: !0
        },
        accent: {
          "--ui-button-fg": "ui-1f79f0m",
          "--ui-button-fg-hover": "ui-1sd9hjt",
          $$css: !0
        },
        monochrome: {
          "--ui-button-fg": "ui-4zyimg",
          "--ui-button-fg-hover": "ui-l1tqj1",
          $$css: !0
        },
        success: {
          "--ui-button-fg": "ui-1091cms",
          "--ui-button-fg-hover": "ui-qejad5",
          $$css: !0
        },
        warning: {
          "--ui-button-fg": "ui-90x234",
          "--ui-button-fg-hover": "ui-v3sia6",
          $$css: !0
        },
        danger: {
          "--ui-button-fg": "ui-1jtauhq",
          "--ui-button-fg-hover": "ui-1iqdewe",
          $$css: !0
        }
      }, _nr = {
        secondary: {
          "--ui-button-fg": "ui-zinbld",
          "--ui-button-fg-hover": "ui-l1tqj1",
          $$css: !0
        },
        tertiary: {
          "--ui-button-fg": "ui-1mn641q",
          "--ui-button-fg-hover": "ui-17wn194",
          $$css: !0
        }
      };
    }
  }),
  A$t,
  vnr = Te({
    "control-icon-size.ts"() {
      "use strict";

      A$t = {
        sm: "sm",
        md: "sm",
        lg: "base",
        xl: "lg"
      };
    }
  });
function knr(r) {
  const e = r.currentTarget;
  r.key === " " && e instanceof HTMLAnchorElement && e.href !== "" && r.preventBaseUIHandler();
}
function Xme(r) {
  return e => {
    r?.(e), knr(e);
  };
}
var xnr = Te({
    "link-space-key.ts"() {
      "use strict";

      i(knr, "keepLinkSpaceNative"), i(Xme, "withNativeLinkSpace");
    }
  }),
  LIe,
  T$t = Te({
    "native-pressable.stylex.ts"() {
      "use strict";

      LIe = {
        root: {
          kFalU9: "ui-ggy1nq",
          kSiTet: "ui-1szrgyu",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          $$css: !0
        }
      };
    }
  }),
  BS,
  $$t = Te({
    "control-radius.stylex.ts"() {
      "use strict";

      BS = {
        sm: {
          kaIpWk: "ui-1e1y6u3",
          $$css: !0
        },
        md: {
          kaIpWk: "ui-1043rbw",
          $$css: !0
        },
        lg: {
          kaIpWk: "ui-1m7fhj7",
          $$css: !0
        },
        xl: {
          kaIpWk: "ui-1q4ynmn",
          $$css: !0
        }
      };
    }
  }),
  kC,
  DIe = Te({
    "control-size.stylex.ts"() {
      "use strict";

      kC = {
        sm: {
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        md: {
          kZKoxP: "ui-1e94bgo",
          $$css: !0
        },
        lg: {
          kZKoxP: "ui-170hpbr",
          $$css: !0
        },
        xl: {
          kZKoxP: "ui-t8t6p",
          $$css: !0
        }
      };
    }
  });
function Cnr(r) {
  return [FIe.base, r === "green" ? FIe.colorGreen : FIe.colorBlue];
}
function Snr(r) {
  const e = _mi(7),
    {
      color: a,
      className: s
    } = r,
    l = a === void 0 ? "blue" : a;
  let u;
  e[0] !== s || e[1] !== l ? (u = Ne({
    rootClass: "ui-indicator-dot",
    stylexStyles: Cnr(l),
    className: s
  }), e[0] = s, e[1] = l, e[2] = u) : u = e[2];
  const p = u;
  let m;
  return e[3] !== p.className || e[4] !== p.style || e[5] !== l ? (m = vmi("span", {
    "aria-hidden": !0,
    className: p.className,
    "data-color": l,
    style: p.style
  }), e[3] = p.className, e[4] = p.style, e[5] = l, e[6] = m) : m = e[6], m;
}
var FIe,
  kxi = Te({
    "IndicatorDot.tsx"() {
      "use strict";

      Li(), FIe = {
        base: {
          kVAEAm: "ui-10l6tqk",
          krVfgx: "ui-r0fw0u",
          kCIrl2: "ui-7zl9wm",
          kzqmXN: "ui-jwey39",
          kZKoxP: "ui-wbbb81",
          kaIpWk: "ui-16rqkct",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-1b558e3",
          $$css: !0
        },
        colorGreen: {
          kWkggS: "ui-15xcjd2",
          $$css: !0
        }
      }, i(Cnr, "indicatorDotStyleForProps"), i(Snr, "IndicatorDot");
    }
  }),
  Enr,
  Yme,
  Anr,
  Tnr,
  Jme,
  xxi = Te({
    "icon-button.stylex.ts"() {
      "use strict";

      $$t(), DIe(), T$t(), Enr = {
        root: {
          kysU6D: "ui-jyslct",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kB7OPa: "ui-9f619",
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          keoZOQ: "ui-dj266r",
          k71WvV: "ui-14z9mp",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kkrTdU: "ui-1ypdohk ui-1j1ks5o",
          kSiTet: null,
          kfzvcC: "ui-67bb7w ui-7gqb9v",
          kVAEAm: "ui-1fxuinm",
          $$css: !0
        }
      }, Yme = {
        sm: {
          kzqmXN: "ui-16bvwqk",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-1eu7oa3",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-jst10v",
          $$css: !0
        },
        xl: {
          kzqmXN: "ui-mjrt60",
          $$css: !0
        }
      }, Anr = {
        rounded: {
          kaIpWk: "ui-1i4c3av",
          $$css: !0
        }
      }, Tnr = {
        sm: {
          keoZOQ: "ui-vqhhvk",
          k71WvV: "ui-1bk7dnq",
          k1K539: "ui-1dy9ubm",
          keTefX: "ui-1fesk1l",
          $$css: !0
        },
        md: {
          keoZOQ: "ui-kv60qn",
          k71WvV: "ui-xku7nj",
          k1K539: "ui-1hi8m59",
          keTefX: "ui-13srazm",
          $$css: !0
        },
        lg: {
          keoZOQ: "ui-4xtw7q",
          k71WvV: "ui-7quaee",
          k1K539: "ui-eci9o5",
          keTefX: "ui-1na8g2l",
          $$css: !0
        },
        xl: {
          keoZOQ: "ui-1fm9hdn",
          k71WvV: "ui-tyhy2u",
          k1K539: "ui-foffu7",
          keTefX: "ui-1tnioq7",
          $$css: !0
        }
      }, Jme = {
        root: [Enr.root, LIe.root],
        size: {
          sm: [kC.sm, BS.sm, Yme.sm],
          md: [kC.md, BS.md, Yme.md],
          lg: [kC.lg, BS.lg, Yme.lg],
          xl: [kC.xl, BS.xl, Yme.xl]
        },
        contentFrame: Tnr,
        rounded: Anr.rounded
      };
    }
  }),
  $nr,
  Inr,
  Cxi = Te({
    "IconButton.types.ts"() {
      "use strict";

      $nr = "md", Inr = "ghost";
    }
  });
function I$t(r, e) {
  if (r !== void 0 && lIe(r)) return _n(j$t.root, TTt(r), e);
  const a = _n(j$t.root, e);
  return r === void 0 ? a : {
    ...a,
    style: {
      ...a.style,
      "--icon-size": typeof r == "number" ? `${r}px` : r
    }
  };
}
function N$t(r, e, a, s, l) {
  if (s || l) return;
  const u = `${r}-${typeof e == "string" ? e : "custom"}-${a}`;
  if (P$t.has(u)) return;
  P$t.add(u);
  const p = r === "IconButton" ? "button" : "toggle";
  console.warn(`[${r}] Icon-only ${p} with icon="${typeof e == "string" ? e : "custom"}" is missing an accessible name. Add aria-label or aria-labelledby to ensure screen reader users can understand the ${p}'s purpose.`);
}
function Nnr({
  variant: r,
  rounded: e,
  frame: a,
  size: s,
  tone: l,
  indicatorDot: u
}) {
  return {
    "data-variant": r,
    "data-rounded": e || void 0,
    "data-frame": a,
    "data-size": s,
    "data-tone": l,
    "data-fg-channel": "icon",
    "data-indicator-dot": u || void 0
  };
}
function R$t({
  enforcedRootStyle: r,
  frame: e,
  indicatorDot: a,
  rootStyle: s,
  rounded: l,
  size: u,
  tone: p,
  variant: m
}) {
  const b = dIe(m, p);
  return {
    dataAttrs: Nnr({
      frame: e,
      indicatorDot: a,
      rounded: l,
      size: u,
      tone: p,
      variant: m
    }),
    rootAttrs: _n(Jme.root, O4.appearance, b.applyControlTone && jIe.foreground, b.applyControlTone && p !== void 0 && S$t[p], m === "ghost" && (p === "secondary" || p === "tertiary") && _nr[p], b.applyFilledColors && O4.colors, b.applyNonFilledBackground && wB.background, (m === "outline" || m === "ghost") && Ime(p) && jTt[p], m === "outline" && wB.outline, m === "outline" && Ime(p) && LTt[p], m === "media" && O4.media, O4.press, u !== "xs" && Jme.size[u], l && Jme.rounded, e === "content" && u !== "xs" && Jme.contentFrame[u], r, s)
  };
}
function M$t({
  size: r,
  iconSize: e,
  disabled: a,
  variant: s,
  tone: l,
  frame: u,
  enforced: p
}) {
  const m = r ?? p?.iconButtonSize ?? $nr,
    b = s ?? p?.iconButtonVariant ?? Inr,
    g = m === "xs" ? void 0 : A$t[m];
  return {
    size: m,
    innerIconSize: e ?? p?.iconButtonIconSize ?? g,
    disabled: a ?? p?.disabled,
    variant: b,
    frame: u ?? p?.iconButtonFrame ?? "container",
    tone: $Tt(l ?? p?.iconButtonTone ?? (b === "primary" ? RTt : void 0))
  };
}
var P$t,
  j$t,
  Rnr = Te({
    "IconButton.chrome.ts"() {
      "use strict";

      zo(), MTt(), E$t(), PTt(), xxi(), DTt(), vnr(), uIe(), DQn(), Cxi(), P$t = new Set(), j$t = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-1oai4fc",
          kZKoxP: "ui-higkf7",
          kGuDYH: "ui-1tachi3",
          kLWn49: "ui-o5v014",
          $$css: !0
        }
      }, i(I$t, "iconButtonCustomIconAttrs"), i(N$t, "warnMissingIconButtonLabel"), i(Nnr, "iconButtonChromeDataAttrs"), i(R$t, "resolveIconButtonSurface"), i(M$t, "resolveIconButtonProps");
    }
  });
function Mnr(r) {
  switch (r) {
    case "accent":
      return zT.colorAccent;
    case "blue":
      return zT.colorBlue;
    default:
      return r;
  }
}
function Pnr(r) {
  const e = kmi(12),
    {
      badge: a,
      color: s,
      children: l
    } = r,
    u = a === !0 ? void 0 : String(a);
  let p;
  e[0] !== u ? (p = _n(zT.glyph, u === void 0 ? zT.dot : zT.count, zT.chars(u?.length ?? 1)), e[0] = u, e[1] = p) : p = e[1];
  let m;
  e[2] !== s ? (m = _n(zT.badge, Mnr(s)), e[2] = s, e[3] = m) : m = e[3];
  const b = u === void 0 ? "dot" : "count";
  let g;
  e[4] !== u || e[5] !== m || e[6] !== b ? (g = xmi("span", {
    ...m,
    "aria-hidden": "true",
    "data-icon-button-badge": b,
    children: u
  }), e[4] = u, e[5] = m, e[6] = b, e[7] = g) : g = e[7];
  let _;
  return e[8] !== l || e[9] !== p || e[10] !== g ? (_ = Cmi("span", {
    ...p,
    children: [l, g]
  }), e[8] = l, e[9] = p, e[10] = g, e[11] = _) : _ = e[11], _;
}
var zT,
  jnr,
  Sxi = Te({
    "IconButtonBadge.tsx"() {
      "use strict";

      zo(), zT = {
        glyph: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          $$css: !0
        },
        count: {
          "--ui-icon-button-badge-height": "ui-1kyyedk",
          "--ui-icon-button-badge-gap": "ui-1fyrpc2",
          "--ui-icon-button-badge-outset": "ui-b7p1k1",
          $$css: !0
        },
        dot: {
          "--ui-icon-button-badge-height": "ui-82jrga",
          "--ui-icon-button-badge-gap": "ui-ehowfr",
          "--ui-icon-button-badge-outset": "ui-13iyukj",
          $$css: !0
        },
        chars: i(r => [{
          "--ui-icon-button-badge-chars": String(r) != null ? "ui-1naywus" : String(r),
          $$css: !0
        }, {
          "--x---ui-icon-button-badge-chars": String(r) != null ? String(r) : void 0
        }], "chars"),
        notched: {
          kX1K2I: "ui-1wq3i2t",
          kn1fP1: "ui-6b3u3w",
          k2A1W4: "ui-1ukwzbd",
          kJcbqH: "ui-16fucec",
          kQB4zb: "ui-1xf347a",
          $$css: !0
        },
        badge: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-1df8gz1",
          kCIrl2: "ui-14d9e37",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-1cs09ro",
          kZKoxP: "ui-1b77v56",
          kaIpWk: "ui-1i4c3av",
          kMwMTN: "ui-70xvah",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-vwhms9",
          k63SB2: "ui-1yl5bsf",
          kLWn49: "ui-o5v014",
          kb6lSQ: "ui-o2cfqc",
          khDVqt: "ui-uxw1ft",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        colorAccent: {
          kWkggS: "ui-1nawb4t",
          $$css: !0
        },
        colorBlue: {
          kWkggS: "ui-1hnk832",
          $$css: !0
        }
      }, jnr = zT.notched, i(Mnr, "badgeColorStyle"), i(Pnr, "IconButtonBadgedGlyph");
    }
  });
function $b(r) {
  const e = Smi(80);
  let a, s, l, u, p, m, b, g, _, k, x, C, E, A, $, I, R, M, P, j, L, z;
  e[0] !== r ? ({
    icon: g,
    iconVariant: R,
    variant: z,
    rounded: A,
    frame: b,
    size: $,
    iconSize: _,
    tone: L,
    className: p,
    style: I,
    rootStyle: E,
    iconStyle: k,
    disabled: m,
    indicatorDot: M,
    indicatorDotColor: P,
    badge: l,
    badgeColor: j,
    "aria-label": a,
    "aria-labelledby": s,
    onKeyDown: x,
    onKeyUp: C,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C, e[13] = E, e[14] = A, e[15] = $, e[16] = I, e[17] = R, e[18] = M, e[19] = P, e[20] = j, e[21] = L, e[22] = z) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12], E = e[13], A = e[14], $ = e[15], I = e[16], R = e[17], M = e[18], P = e[19], j = e[20], L = e[21], z = e[22]);
  const B = R === void 0 ? "outline" : R,
    F = M === void 0 ? !1 : M,
    q = P === void 0 ? "blue" : P,
    H = j === void 0 ? "accent" : j,
    Z = rP();
  let V, K, X, J, te, ne, ie, W, oe;
  if (e[23] !== a || e[24] !== s || e[25] !== l || e[26] !== u || e[27] !== p || e[28] !== m || e[29] !== Z || e[30] !== b || e[31] !== g || e[32] !== _ || e[33] !== k || e[34] !== B || e[35] !== F || e[36] !== x || e[37] !== C || e[38] !== E || e[39] !== A || e[40] !== $ || e[41] !== L || e[42] !== z) {
    const {
      size: pe,
      innerIconSize: ye,
      disabled: ue,
      variant: ge,
      tone: we,
      frame: Ce
    } = M$t({
      disabled: m,
      enforced: Z,
      frame: b,
      iconSize: _,
      size: $,
      tone: L,
      variant: z
    });
    K = ue, N$t("IconButton", g, ge, a, s), te = R$t({
      enforcedRootStyle: Z?.iconButtonRootStyle,
      frame: Ce,
      indicatorDot: F,
      rootStyle: E,
      rounded: A,
      size: pe,
      tone: we,
      variant: ge
    }), J = l !== void 0 && l !== !1;
    const Ae = J ? jnr : void 0;
    X = typeof g == "string" ? gTe(Mn, {
      name: g,
      rootStyle: [Z?.iconButtonIconStyle, k, Ae],
      variant: B,
      size: ye,
      "aria-hidden": "true"
    }) : gTe("span", {
      ...I$t(ye, Ae),
      "aria-hidden": "true",
      children: g
    }), V = Kme, ne = u, e[52] !== x ? (ie = Xme(x), e[52] = x, e[53] = ie) : ie = e[53], e[54] !== C ? (W = Xme(C), e[54] = C, e[55] = W) : W = e[55], oe = Wr("ui-icon-button", te.rootAttrs.className, p), e[23] = a, e[24] = s, e[25] = l, e[26] = u, e[27] = p, e[28] = m, e[29] = Z, e[30] = b, e[31] = g, e[32] = _, e[33] = k, e[34] = B, e[35] = F, e[36] = x, e[37] = C, e[38] = E, e[39] = A, e[40] = $, e[41] = L, e[42] = z, e[43] = V, e[44] = K, e[45] = X, e[46] = J, e[47] = te, e[48] = ne, e[49] = ie, e[50] = W, e[51] = oe;
  } else V = e[43], K = e[44], X = e[45], J = e[46], te = e[47], ne = e[48], ie = e[49], W = e[50], oe = e[51];
  let le;
  e[56] !== I || e[57] !== te.rootAttrs.style ? (le = {
    ...te.rootAttrs.style,
    ...I
  }, e[56] = I, e[57] = te.rootAttrs.style, e[58] = le) : le = e[58];
  let Q;
  e[59] !== l || e[60] !== H || e[61] !== X || e[62] !== J ? (Q = J ? gTe(Pnr, {
    badge: l,
    color: H,
    children: X
  }) : X, e[59] = l, e[60] = H, e[61] = X, e[62] = J, e[63] = Q) : Q = e[63];
  let ce;
  e[64] !== F || e[65] !== q ? (ce = F ? gTe(Snr, {
    color: q
  }) : null, e[64] = F, e[65] = q, e[66] = ce) : ce = e[66];
  let de;
  return e[67] !== V || e[68] !== a || e[69] !== s || e[70] !== K || e[71] !== te.dataAttrs || e[72] !== Q || e[73] !== ce || e[74] !== ne || e[75] !== ie || e[76] !== W || e[77] !== oe || e[78] !== le ? (de = Emi(V, {
    ...ne,
    onKeyDown: ie,
    onKeyUp: W,
    className: oe,
    style: le,
    ...te.dataAttrs,
    disabled: K,
    "aria-label": a,
    "aria-labelledby": s,
    children: [Q, ce]
  }), e[67] = V, e[68] = a, e[69] = s, e[70] = K, e[71] = te.dataAttrs, e[72] = Q, e[73] = ce, e[74] = ne, e[75] = ie, e[76] = W, e[77] = oe, e[78] = le, e[79] = de) : de = e[79], de;
}
var OIe = Te({
  "IconButton.tsx"() {
    "use strict";

    C$t(), td(), Aa(), kxi(), xnr(), K_(), Rnr(), Sxi(), i($b, "IconButton");
  }
});
function zIe(r) {
  const {
      render: e,
      className: a,
      style: s,
      state: l = yl,
      props: u = w0,
      refs: p = w0,
      metadata: m,
      stateAttributesMapping: b,
      tag: g = "div",
      ..._
    } = r,
    {
      compositeProps: k,
      compositeRef: x
    } = x$t({
      metadata: m
    });
  return Ui(g, r, {
    state: l,
    ref: [x, ...p],
    props: [k, ...u, _],
    stateAttributesMapping: b
  });
}
var L$t = Te({
  "CompositeItem.mjs"() {
    "use client";

    Ol(), Gi(), wnr(), i(zIe, "CompositeItem");
  }
});
function Lnr() {
  const r = Ami(5),
    e = $mi(void 0);
  let a;
  r[0] === Symbol.for("react.memo_cache_sentinel") ? (a = i(() => {
    const g = e.current;
    g !== void 0 && (e.current = void 0, cancelAnimationFrame(g));
  }, "t0"), r[0] = a) : a = r[0];
  const s = a;
  let l;
  r[1] === Symbol.for("react.memo_cache_sentinel") ? (l = i(g => {
    s(), e.current = requestAnimationFrame(_ => {
      e.current = void 0, g(_);
    });
  }, "t1"), r[1] = l) : l = r[1];
  const u = l;
  let p, m;
  r[2] === Symbol.for("react.memo_cache_sentinel") ? (p = i(() => s, "t2"), m = [s], r[2] = p, r[3] = m) : (p = r[2], m = r[3]), Tmi(p, m);
  let b;
  return r[4] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    dispose: s,
    request: u
  }, r[4] = b) : b = r[4], b;
}
var Exi = Te({
  "use-animation-frame.ts"() {
    "use strict";

    i(Lnr, "useAnimationFrame");
  }
});
function D$t(r) {
  return typeof ResizeObserver > "u" ? null : new ResizeObserver(r);
}
var Dnr = Te({
  "create-resize-observer.ts"() {
    "use strict";

    i(D$t, "createResizeObserver");
  }
});
function BIe({
  deltaX: r,
  deltaY: e,
  mapVerticalWheelToHorizontal: a,
  axisBehavior: s = "dominant",
  mappedBehavior: l = "dominant"
}) {
  if (a) {
    let m;
    return l === "dominant" && Math.abs(e) > Math.abs(r) ? m = e : m = r || e, m === 0 ? null : m;
  }
  if (s === "raw") return r === 0 ? null : r;
  const u = Math.abs(r),
    p = Math.abs(e);
  return r === 0 || u <= p ? null : r;
}
var Fnr = Te({
    "horizontal-wheel-delta.ts"() {
      "use strict";

      i(BIe, "getHorizontalWheelDelta");
    }
  }),
  Onr,
  znr,
  Axi = Te({
    "scroll-area.types.ts"() {
      "use strict";

      Onr = "hover", znr = 4;
    }
  });
function F$t(r) {
  const {
    scrollTop: e,
    scrollHeight: a,
    clientHeight: s,
    threshold: l
  } = r;
  return {
    isAtTop: e <= l,
    isAtBottom: e + s >= a - l
  };
}
function Bnr(r) {
  const {
      scrollLeft: e,
      scrollWidth: a,
      clientWidth: s,
      threshold: l
    } = r,
    u = Math.abs(e);
  return {
    isAtStart: u <= l,
    isAtEnd: u + s >= a - l
  };
}