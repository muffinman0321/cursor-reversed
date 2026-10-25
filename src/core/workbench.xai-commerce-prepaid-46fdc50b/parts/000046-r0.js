function r0(e) {
  var t,
    r,
    o = "";
  if (typeof e == "string" || typeof e == "number") o += e;else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (r = r0(e[t])) && (o && (o += " "), o += r);
  } else for (r in e) e[r] && (o && (o += " "), o += r);
  return o;
}
function pP() {
  for (var e, t, r = 0, o = "", n = arguments.length; r < n; r++) (e = arguments[r]) && (t = r0(e)) && (o && (o += " "), o += t);
  return o;
}
var Vq = N({
    "clsx.mjs"() {
      a(r0, "r"), a(pP, "clsx");
    }
  }),
  o0,
  n0,
  Or,
  jn = N({
    "index.mjs"() {
      Vq(), o0 = a(e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, "falsyToString"), n0 = pP, Or = a((e, t) => r => {
        var o;
        if (t?.variants == null) return n0(e, r?.class, r?.className);
        const {
            variants: n,
            defaultVariants: i
          } = t,
          c = Object.keys(n).map(l => {
            const u = r?.[l],
              d = i?.[l];
            if (u === null) return null;
            const p = o0(u) || o0(d);
            return n[l][p];
          }),
          s = r && Object.entries(r).reduce((l, u) => {
            let [d, p] = u;
            return p === void 0 || (l[d] = p), l;
          }, {}),
          m = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((l, u) => {
            let {
              class: d,
              className: p,
              ...h
            } = u;
            return Object.entries(h).every(f => {
              let [g, x] = f;
              return Array.isArray(x) ? x.includes({
                ...i,
                ...s
              }[g]) : {
                ...i,
                ...s
              }[g] === x;
            }) ? [...l, d, p] : l;
          }, []);
        return n0(e, c, m, r?.class, r?.className);
      }, "cva");
    }
  }),
  a0,
  fP = N({
    "variants.js"() {
      jn(), a0 = Or("max-w-full", {
        variants: {
          size: {
            body: "text-body",
            headline1: "text-headline1",
            headline2: "text-headline2",
            inherit: "text-[length:inherit]",
            subtext1: "text-subtext1",
            subtext2: "text-subtext2",
            subtext3: "text-subtext3",
            title1: "text-title1",
            title2: "text-title2",
            title3: "text-title3",
            title4: "text-title4"
          },
          weight: {
            regular: "font-normal",
            medium: "font-medium",
            bold: "font-bold",
            heavy: "font-extrabold",
            inherit: "font-[weight:inherit]"
          },
          color: {
            brand: "text-brand",
            destructive: "text-destructive",
            inherit: "text-[color:inherit]",
            inverted: "text-inverted",
            "on-color": "text-on-color",
            primary: "text-primary",
            secondary: "text-secondary",
            success: "text-success",
            tertiary: "text-tertiary",
            warning: "text-warning",
            black: "text-black",
            white: "text-white"
          },
          align: {
            start: "text-start",
            center: "text-center",
            end: "text-end",
            justify: "text-justify"
          },
          numberOfLines: {
            1: "line-clamp-1",
            2: "line-clamp-2",
            3: "line-clamp-3",
            4: "line-clamp-4",
            5: "line-clamp-5"
          },
          whitespace: {
            normal: "whitespace-normal",
            "pre-wrap": "whitespace-pre-wrap"
          },
          decoration: {
            "line-through": "line-through"
          },
          fontStyle: {
            italic: "italic"
          },
          overflowWrap: {
            "break-word": "wrap-break-word"
          }
        },
        defaultVariants: {
          size: "body",
          weight: "regular",
          color: "primary"
        }
      });
    }
  });
function ft({
  align: e,
  as: t,
  className: r,
  color: o,
  decoration: n,
  fontStyle: i,
  numberOfLines: c,
  overflowWrap: s,
  size: m,
  weight: l,
  whitespace: u,
  ref: d,
  ...p
}) {
  const h = xK(i0),
    g = ak(t ?? (h ? xP : hP), {
      ref: d,
      className: _e(a0({
        align: e,
        color: o,
        decoration: n,
        fontStyle: i,
        numberOfLines: c,
        overflowWrap: s,
        size: m,
        weight: l,
        whitespace: u
      }), r),
      ...p
    });
  return h ? g : ak(i0, {
    value: !0,
    children: g
  });
}
var hP,
  xP,
  i0,
  Hn = N({
    "text.js"() {
      "use client";

      Tr(), fP(), hP = "div", xP = "span", i0 = hK(!1), a(ft, "Text");
    }
  });
function gP(e, t) {
  return a(function (o, ...n) {
    const i = new URL(e);
    return i.searchParams.set("code", o.toString()), n.forEach(c => i.searchParams.append("args[]", c)), `${t} error #${o}; visit ${i} for the full message.`;
  }, "formatErrorMessage");
}
var vP,
  zt,
  ur = N({
    "formatErrorMessage.mjs"() {
      a(gP, "createFormatErrorMessage"), vP = gP("https://base-ui.com/production-error", "Base UI"), zt = vP;
    }
  });
function Dr(e, t) {
  const r = gK.useRef(c0);
  return r.current === c0 && (r.current = e(t)), r;
}
var c0,
  Co = N({
    "useRefWithInit.mjs"() {
      "use client";

      c0 = {}, a(Dr, "useRefWithInit");
    }
  });
function xa(e, t, r, o) {
  const n = Dr(s0).current;
  return wP(n, e, t, r, o) && m0(n, [e, t, r, o]), n.callback;
}
function bP(e) {
  const t = Dr(s0).current;
  return yP(t, e) && m0(t, e), t.callback;
}
function s0() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function wP(e, t, r, o, n) {
  return e.refs[0] !== t || e.refs[1] !== r || e.refs[2] !== o || e.refs[3] !== n;
}
function yP(e, t) {
  return e.refs.length !== t.length || e.refs.some((r, o) => r !== t[o]);
}
function m0(e, t) {
  if (e.refs = t, t.every(r => r == null)) {
    e.callback = null;
    return;
  }
  e.callback = r => {
    if (e.cleanup && (e.cleanup(), e.cleanup = null), r != null) {
      const o = Array(t.length).fill(null);
      for (let n = 0; n < t.length; n += 1) {
        const i = t[n];
        if (i != null) switch (typeof i) {
          case "function":
            {
              const c = i(r);
              typeof c == "function" && (o[n] = c);
              break;
            }
          case "object":
            {
              i.current = r;
              break;
            }
          default:
        }
      }
      e.cleanup = () => {
        for (let n = 0; n < t.length; n += 1) {
          const i = t[n];
          if (i != null) switch (typeof i) {
            case "function":
              {
                const c = o[n];
                typeof c == "function" ? c() : i(null);
                break;
              }
            case "object":
              {
                i.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
var Gc = N({
  "useMergedRefs.mjs"() {
    Co(), a(xa, "useMergedRefs"), a(bP, "useMergedRefsN"), a(s0, "createForkRef"), a(wP, "didChange"), a(yP, "didChangeN"), a(m0, "update");
  }
});
function Cd(e) {
  return SP >= e;
}
var SP,
  l0 = N({
    "reactVersion.mjs"() {
      SP = parseInt(vK.version, 10), a(Cd, "isReactVersionAtLeast");
    }
  });
function u0(e) {
  if (!bK.isValidElement(e)) return null;
  const t = e,
    r = t.props;
  return (Cd(19) ? r?.ref : t.ref) ?? null;
}
var Bq = N({
  "getReactElementRef.mjs"() {
    l0(), a(u0, "getReactElementRef");
  }
});
function Ed(e, t) {
  if (e && !t) return e;
  if (!e && t) return t;
  if (e || t) return {
    ...e,
    ...t
  };
}
var CP = N({
  "mergeObjects.mjs"() {
    a(Ed, "mergeObjects");
  }
});
function At() {}
var zn,
  Wt,
  yr = N({
    "empty.mjs"() {
      a(At, "NOOP"), zn = Object.freeze([]), Wt = Object.freeze({});
    }
  });
function EP(e, t) {
  const r = {};
  for (const o in e) {
    const n = e[o];
    if (t?.hasOwnProperty(o)) {
      const i = t[o](n);
      i != null && Object.assign(r, i);
      continue;
    }
    n === !0 ? r[`data-${o.toLowerCase()}`] = "" : n && (r[`data-${o.toLowerCase()}`] = n.toString());
  }
  return r;
}
var Uq = N({
  "getStateAttributesProps.mjs"() {
    a(EP, "getStateAttributesProps");
  }
});
function kP(e, t) {
  return typeof e == "function" ? e(t) : e;
}
var jq = N({
  "resolveClassName.mjs"() {
    a(kP, "resolveClassName");
  }
});
function IP(e, t) {
  return typeof e == "function" ? e(t) : e;
}
var Hq = N({
  "resolveStyle.mjs"() {
    a(IP, "resolveStyle");
  }
});
function un(e, t, r, o, n) {
  if (!r && !o && !n && !e) return Nm(t);
  let i = Nm(e);
  return t && (i = Kc(i, t)), r && (i = Kc(i, r)), o && (i = Kc(i, o)), n && (i = Kc(i, n)), i;
}
function TP(e) {
  if (e.length === 0) return Id;
  if (e.length === 1) return Nm(e[0]);
  let t = Nm(e[0]);
  for (let r = 1; r < e.length; r += 1) t = Kc(t, e[r]);
  return t;
}
function Nm(e) {
  return kd(e) ? {
    ...p0(e, Id)
  } : RP(e);
}
function Kc(e, t) {
  return kd(t) ? p0(t, e) : AP(e, t);
}
function RP(e) {
  const t = {
    ...e
  };
  for (const r in t) {
    const o = t[r];
    d0(r, o) && (t[r] = f0(o));
  }
  return t;
}
function AP(e, t) {
  if (!t) return e;
  for (const r in t) {
    const o = t[r];
    switch (r) {
      case "style":
        {
          e[r] = Ed(e.style, o);
          break;
        }
      case "className":
        {
          e[r] = h0(e.className, o);
          break;
        }
      default:
        d0(r, o) ? e[r] = PP(e[r], o) : e[r] = o;
    }
  }
  return e;
}
function d0(e, t) {
  const r = e.charCodeAt(0),
    o = e.charCodeAt(1),
    n = e.charCodeAt(2);
  return r === 111 && o === 110 && n >= 65 && n <= 90 && (typeof t == "function" || typeof t > "u");
}
function kd(e) {
  return typeof e == "function";
}
function p0(e, t) {
  return kd(e) ? e(t) : e ?? Id;
}
function PP(e, t) {
  return t ? e ? (...r) => {
    const o = r[0];
    if (x0(o)) {
      const i = o;
      Mm(i);
      const c = t(...r);
      return i.baseUIHandlerPrevented || e?.(...r), c;
    }
    const n = t(...r);
    return e?.(...r), n;
  } : f0(t) : e;
}
function f0(e) {
  return e && ((...t) => {
    const r = t[0];
    return x0(r) && Mm(r), e(...t);
  });
}
function Mm(e) {
  return e.preventBaseUIHandler = () => {
    e.baseUIHandlerPrevented = !0;
  }, e;
}
function h0(e, t) {
  return t ? e ? t + " " + e : t : e;
}
function x0(e) {
  return e != null && typeof e == "object" && "nativeEvent" in e;
}
var Id,
  zq = N({
    "mergeProps.mjs"() {
      CP(), Id = {}, a(un, "mergeProps"), a(TP, "mergePropsN"), a(Nm, "createInitialMergedProps"), a(Kc, "mergeInto"), a(RP, "copyInitialProps"), a(AP, "mutablyMergeInto"), a(d0, "isEventHandler"), a(kd, "isPropsGetter"), a(p0, "resolvePropsGetter"), a(PP, "mergeEventHandlers"), a(f0, "wrapEventHandler"), a(Mm, "makeEventPreventable"), a(h0, "mergeClassNames"), a(x0, "isSyntheticEvent");
    }
  }),
  Wc = N({
    "index.mjs"() {
      zq();
    }
  });
function et(e, t, r = {}) {
  let o = t.render;
  r.enabled !== !1 && (o = _P(o));
  const n = NP(t, r, o);
  if (r.enabled === !1) return null;
  const i = r.state ?? Wt;
  return OP(e, o, n, i);
}
function NP(e, t, r) {
  const {
      className: o,
      style: n
    } = e,
    {
      state: i = Wt,
      ref: c,
      props: s,
      stateAttributesMapping: m,
      enabled: l = !0
    } = t,
    u = l ? kP(o, i) : void 0,
    d = l ? IP(n, i) : void 0,
    p = l ? EP(i, m) : Wt,
    h = l && s ? MP(s) : void 0,
    f = l ? Ed(p, h) ?? {} : Wt;
  return typeof document < "u" && (l ? Array.isArray(c) ? f.ref = bP([f.ref, u0(r), ...c]) : f.ref = xa(f.ref, u0(r), c) : xa(null, null)), l ? (u !== void 0 && (f.className = h0(f.className, u)), d !== void 0 && (f.style = Ed(f.style, d)), f) : Wt;
}
function MP(e) {
  return Array.isArray(e) ? TP(e) : un(void 0, e);
}
function _P(e) {
  if (e?.$$typeof !== LP) return e;
  const t = Pu.Children.toArray(e)[0];
  return Pu.isValidElement(t) ? t : e;
}
function OP(e, t, r, o) {
  if (t) {
    if (typeof t == "function") return t(r, o);
    const n = un(r, t.props);
    return n.ref = r.ref, Pu.cloneElement(t, n);
  }
  if (e && typeof e == "string") return DP(e, r);
  throw new Error(zt(8));
}
function DP(e, t) {
  return e === "button" ? ik("button", {
    type: "button",
    ...t,
    key: t.key
  }) : e === "img" ? ik("img", {
    alt: "",
    ...t,
    key: t.key
  }) : Pu.createElement(e, t);
}
var LP,
  ot = N({
    "useRenderElement.mjs"() {
      ur(), Gc(), Bq(), CP(), yr(), Uq(), jq(), Hq(), Wc(), a(et, "useRenderElement"), a(NP, "useRenderElementProps"), a(MP, "resolveRenderFunctionProps"), LP = Symbol.for("react.lazy"), a(_P, "unwrapLazyRenderProp"), a(OP, "evaluateRenderProp"), a(DP, "renderTag");
    }
  }),
  Td,
  g0,
  v0 = N({
    "TransitionStatusDataAttributes.mjs"() {
      Td = "data-starting-style", g0 = "data-ending-style";
    }
  }),
  FP,
  VP,
  jo,
  dn = N({
    "stateAttributesMapping.mjs"() {
      v0(), FP = {
        [Td]: ""
      }, VP = {
        [g0]: ""
      }, jo = {
        transitionStatus(e) {
          return e === "starting" ? FP : e === "ending" ? VP : null;
        }
      };
    }
  }),
  _m = {};
Yr(_m, {
  align: () => HP,
  anchorHidden: () => y0,
  closed: () => w0,
  endingStyle: () => UP,
  open: () => b0,
  side: () => jP,
  startingStyle: () => BP
});
var b0,
  w0,
  BP,
  UP,
  y0,
  jP,
  HP,
  Gq = N({
    "CommonPopupDataAttributes.mjs"() {
      v0(), b0 = "data-open", w0 = "data-closed", BP = Td, UP = g0, y0 = "data-anchor-hidden", jP = "data-side", HP = "data-align";
    }
  }),
  Om = {};
Yr(Om, {
  popupOpen: () => Rd,
  pressed: () => S0
});
var Rd,
  S0,
  Kq = N({
    "CommonTriggerDataAttributes.mjs"() {
      Rd = "data-popup-open", S0 = "data-pressed";
    }
  }),
  zP,
  GP,
  KP,
  WP,
  $P,
  Ad,
  C0,
  ga,
  E0,
  Lr = N({
    "popupStateMapping.mjs"() {
      dn(), Gq(), Kq(), zP = {
        [Rd]: ""
      }, GP = {
        [Rd]: "",
        [S0]: ""
      }, KP = {
        [b0]: ""
      }, WP = {
        [w0]: ""
      }, $P = {
        [y0]: ""
      }, Ad = {
        open(e) {
          return e ? zP : null;
        }
      }, C0 = {
        open(e) {
          return e ? GP : null;
        }
      }, ga = {
        open(e) {
          return e ? KP : WP;
        },
        anchorHidden(e) {
          return e ? $P : null;
        }
      }, E0 = {
        ...ga,
        ...jo
      };
    }
  });
function Dm() {
  return typeof window < "u";
}
function Rr(e) {
  return Pd(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Gt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Gn(e) {
  var t;
  return (t = (Pd(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Pd(e) {
  return Dm() ? e instanceof Node || e instanceof Gt(e).Node : !1;
}
function tr(e) {
  return Dm() ? e instanceof Element || e instanceof Gt(e).Element : !1;
}
function Ht(e) {
  return Dm() ? e instanceof HTMLElement || e instanceof Gt(e).HTMLElement : !1;
}
function Mi(e) {
  return !Dm() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Gt(e).ShadowRoot;
}
function $c(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: o,
    display: n
  } = co(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + o + r) && n !== "inline" && n !== "contents";
}
function YP(e) {
  return /^(table|td|th)$/.test(Rr(e));
}
function Lm(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
function Nd(e) {
  const t = tr(e) ? co(e) : e;
  return Xa(t.transform) || Xa(t.translate) || Xa(t.scale) || Xa(t.rotate) || Xa(t.perspective) || !Md() && (Xa(t.backdropFilter) || Xa(t.filter)) || qP.test(t.willChange || "") || ZP.test(t.contain || "");
}
function XP(e) {
  let t = ba(e);
  for (; Ht(t) && !va(t);) {
    if (Nd(t)) return t;
    if (Lm(t)) return null;
    t = ba(t);
  }
  return null;
}
function Md() {
  return I0 == null && (I0 = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), I0;
}
function va(e) {
  return /^(html|body|#document)$/.test(Rr(e));
}
function co(e) {
  return Gt(e).getComputedStyle(e);
}
function Fm(e) {
  return tr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function ba(e) {
  if (Rr(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || Mi(e) && e.host || Gn(e);
  return Mi(t) ? t.host : t;
}
function k0(e) {
  const t = ba(e);
  return va(t) ? (e.ownerDocument || e).body : Ht(t) && $c(t) ? t : k0(t);
}
function _i(e, t, r) {
  var o;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const n = k0(e),
    i = n === ((o = e.ownerDocument) == null ? void 0 : o.body),
    c = Gt(n);
  if (i) {
    const s = _d(c);
    return t.concat(c, c.visualViewport || [], $c(n) ? n : [], s && r ? _i(s) : []);
  } else return t.concat(n, _i(n, [], r));
}
function _d(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
var qP,
  ZP,
  Xa,
  I0,
  dr = N({
    "floating-ui.utils.dom.mjs"() {
      a(Dm, "hasWindow"), a(Rr, "getNodeName"), a(Gt, "getWindow"), a(Gn, "getDocumentElement"), a(Pd, "isNode"), a(tr, "isElement"), a(Ht, "isHTMLElement"), a(Mi, "isShadowRoot"), a($c, "isOverflowElement"), a(YP, "isTableElement"), a(Lm, "isTopLayer"), qP = /transform|translate|scale|rotate|perspective|filter/, ZP = /paint|layout|strict|content/, Xa = a(e => !!e && e !== "none", "isNotNone"), a(Nd, "isContainingBlock"), a(XP, "getContainingBlock"), a(Md, "isWebKit"), a(va, "isLastTraversableNode"), a(co, "getComputedStyle"), a(Fm, "getNodeScroll"), a(ba, "getParentNode"), a(k0, "getNearestOverflowAncestor"), a(_i, "getOverflowAncestors"), a(_d, "getFrameElement");
    }
  }),
  Od,
  QP = N({
    "safeReact.mjs"() {
      Od = {
        ...wK
      };
    }
  });
function Fe(e) {
  const t = Dr(JP).current;
  return t.next = e, tN(t.effect), t.trampoline;
}
function JP() {
  const e = {
    next: void 0,
    callback: eN,
    trampoline: a((...t) => e.callback?.(...t), "trampoline"),
    effect: a(() => {
      e.callback = e.next;
    }, "effect")
  };
  return e;
}
function eN() {}
var Dd,
  tN,
  $t = N({
    "useStableCallback.mjs"() {
      "use client";

      QP(), Co(), Dd = Od.useInsertionEffect, tN = Dd && Dd !== Od.useLayoutEffect ? Dd : e => e(), a(Fe, "useStableCallback"), a(JP, "createStableCallback"), a(eN, "assertNotCalled");
    }
  }),
  rN,
  Oe,
  bt = N({
    "useIsoLayoutEffect.mjs"() {
      "use client";

      rN = a(() => {}, "noop"), Oe = typeof document < "u" ? yK.useLayoutEffect : rN;
    }
  });
function oN(e = !1) {
  const t = ck.useContext(nN);
  if (t === void 0 && !e) throw new Error(zt(16));
  return t;
}
var nN,
  Wq = N({
    "CompositeRootContext.mjs"() {
      "use client";

      ur(), nN = ck.createContext(void 0), a(oN, "useCompositeRootContext");
    }
  });
function aN(e) {
  const {
      focusableWhenDisabled: t,
      disabled: r,
      composite: o = !1,
      tabIndex: n = 0,
      isNativeButton: i
    } = e,
    c = o && t !== !1,
    s = o && t === !1;
  return {
    props: SK.useMemo(() => {
      const l = {
        onKeyDown(u) {
          r && t && u.key !== "Tab" && u.preventDefault();
        }
      };
      return o || (l.tabIndex = n, !i && r && (l.tabIndex = t ? n : -1)), (i && (t || c) || !i && r) && (l["aria-disabled"] = r), i && (!t || s) && (l.disabled = r), l;
    }, [o, r, t, c, s, i, n])
  };
}
var $q = N({
  "useFocusableWhenDisabled.mjs"() {
    "use client";

    a(aN, "useFocusableWhenDisabled");
  }
});
function Dt(e) {
  return e?.ownerDocument || document;
}
var so = N({
  "owner.mjs"() {
    dr(), a(Dt, "ownerDocument");
  }
});
function Vm(e, t, {
  detail: r = 0
} = {}) {
  e.dispatchEvent(new (Gt(e).PointerEvent)("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: r,
    shiftKey: t.shiftKey,
    ctrlKey: t.ctrlKey,
    altKey: t.altKey,
    metaKey: t.metaKey
  }));
}
var iN = N({
  "dispatchClickWithModifiers.mjs"() {
    so(), a(Vm, "dispatchClickWithModifiers");
  }
});
function pn(e = {}) {
  const {
      disabled: t = !1,
      focusableWhenDisabled: r,
      tabIndex: o = 0,
      native: n = !0,
      composite: i
    } = e,
    c = dx.useRef(null),
    s = oN(!0),
    m = i ?? s !== void 0,
    {
      props: l
    } = aN({
      focusableWhenDisabled: r,
      disabled: t,
      composite: m,
      tabIndex: o,
      isNativeButton: n
    }),
    u = dx.useCallback(() => {
      const h = c.current;
      Ld(h) && m && t && l.disabled === void 0 && h.disabled && (h.disabled = !1);
    }, [t, l.disabled, m]);
  Oe(u, [u]);
  const d = dx.useCallback((h = {}) => {
      const {
        onClick: f,
        onMouseDown: g,
        onKeyUp: x,
        onKeyDown: v,
        onPointerDown: w,
        ...y
      } = h;
      return un({
        onClick(b) {
          if (t) {
            b.preventDefault();
            return;
          }
          f?.(b);
        },
        onMouseDown(b) {
          t || g?.(b);
        },
        onKeyDown(b) {
          if (t || (Mm(b), v?.(b), b.baseUIHandlerPrevented)) return;
          const C = b.target === b.currentTarget,
            I = b.currentTarget,
            E = Ld(I),
            S = !n && cN(I),
            T = C && (n ? E : !S),
            k = b.key === "Enter",
            A = b.key === " ",
            M = I.getAttribute("role"),
            R = M?.startsWith("menuitem") || M === "option" || M === "gridcell";
          if (C && m && A) {
            if (b.defaultPrevented && R) return;
            b.preventDefault(), (!n || E) && (b.preventBaseUIHandler(), Vm(I, b));
            return;
          }
          if (!T || n || !A && !k) {
            C && S && A && b.preventDefault();
            return;
          }
          b.defaultPrevented || (b.preventDefault(), k && (b.preventBaseUIHandler(), Vm(I, b)));
        },
        onKeyUp(b) {
          if (!t) {
            if (Mm(b), x?.(b), b.target === b.currentTarget && n && m && Ld(b.currentTarget) && b.key === " ") {
              b.preventDefault();
              return;
            }
            b.baseUIHandlerPrevented || b.target === b.currentTarget && !n && !m && !b.defaultPrevented && b.key === " " && (b.preventBaseUIHandler(), Vm(b.currentTarget, b));
          }
        },
        onPointerDown(b) {
          if (t) {
            b.preventDefault();
            return;
          }
          w?.(b);
        }
      }, n ? {
        type: "button"
      } : {
        role: "button"
      }, l, y);
    }, [t, l, m, n]),
    p = Fe(h => {
      c.current = h, u();
    });
  return {
    getButtonProps: d,
    buttonRef: p
  };
}
function Ld(e) {
  return Ht(e) && e.tagName === "BUTTON";
}
function cN(e) {
  return Ht(e) && e.tagName === "A" && !!e.href;
}
var T0 = N({
    "useButton.mjs"() {
      "use client";

      dr(), $t(), bt(), Wc(), Wq(), $q(), iN(), a(pn, "useButton"), a(Ld, "isButtonElement"), a(cN, "isValidLinkElement");
    }
  }),
  qa = N({
    "index.mjs"() {
      T0();
    }
  }),
  Ee = {};
Yr(Ee, {
  cancelOpen: () => DN,
  chipRemovePress: () => gN,
  clearPress: () => xN,
  closePress: () => fN,
  closeWatcher: () => RN,
  decrementPress: () => wN,
  disabled: () => FN,
  drag: () => MN,
  escapeKey: () => TN,
  focusOut: () => IN,
  imperativeAction: () => UN,
  incrementPress: () => bN,
  initial: () => BN,
  inputBlur: () => CN,
  inputChange: () => yN,
  inputClear: () => SN,
  inputPaste: () => EN,
  inputPress: () => kN,
  itemPress: () => pN,
  keyboard: () => PN,
  linkPress: () => hN,
  listNavigation: () => AN,
  missing: () => VN,
  none: () => sN,
  outsidePress: () => dN,
  pointer: () => NN,
  scrub: () => ON,
  siblingOpen: () => LN,
  swipe: () => jN,
  trackPress: () => vN,
  triggerFocus: () => uN,
  triggerHover: () => lN,
  triggerPress: () => mN,
  wheel: () => _N,
  windowResize: () => HN
});
var sN,
  mN,
  lN,
  uN,
  dN,
  pN,
  fN,
  hN,
  xN,
  gN,
  vN,
  bN,
  wN,
  yN,
  SN,
  CN,
  EN,
  kN,
  IN,
  TN,
  RN,
  AN,
  PN,
  NN,
  MN,
  _N,
  ON,
  DN,
  LN,
  FN,
  VN,
  BN,
  UN,
  jN,
  HN,
  Yq = N({
    "reason-parts.mjs"() {
      sN = "none", mN = "trigger-press", lN = "trigger-hover", uN = "trigger-focus", dN = "outside-press", pN = "item-press", fN = "close-press", hN = "link-press", xN = "clear-press", gN = "chip-remove-press", vN = "track-press", bN = "increment-press", wN = "decrement-press", yN = "input-change", SN = "input-clear", CN = "input-blur", EN = "input-paste", kN = "input-press", IN = "focus-out", TN = "escape-key", RN = "close-watcher", AN = "list-navigation", PN = "keyboard", NN = "pointer", MN = "drag", _N = "wheel", ON = "scrub", DN = "cancel-open", LN = "sibling-open", FN = "disabled", VN = "missing", BN = "initial", UN = "imperative-action", jN = "swipe", HN = "window-resize";
    }
  }),
  Yt = N({
    "reasons.mjs"() {
      Yq();
    }
  });
function We(e, t, r, o) {
  let n = !1,
    i = !1;
  const c = o ?? Wt;
  return {
    reason: e,
    event: t ?? new Event("base-ui"),
    cancel() {
      n = !0;
    },
    allowPropagation() {
      i = !0;
    },
    get isCanceled() {
      return n;
    },
    get isPropagationAllowed() {
      return i;
    },
    trigger: r,
    ...c
  };
}
function zN(e, t, r) {
  const o = r ?? Wt;
  return {
    reason: e,
    event: t ?? new Event("base-ui"),
    ...o
  };
}
var Xt = N({
  "createBaseUIEventDetails.mjs"() {
    yr(), a(We, "createChangeEventDetails"), a(zN, "createGenericEventDetails");
  }
});
function GN(e, t = "mui") {
  const [r, o] = sk.useState(e),
    n = e || r;
  return sk.useEffect(() => {
    r == null && (R0 += 1, o(`${t}-${R0}`));
  }, [r, t]), n;
}
function Bm(e, t) {
  if (A0 !== void 0) {
    const r = A0();
    return e ?? (t ? `${t}-${r}` : r);
  }
  return GN(e, t);
}
var R0,
  A0,
  Fd = N({
    "useId.mjs"() {
      "use client";

      QP(), R0 = 0, a(GN, "useGlobalId"), A0 = Od.useId, a(Bm, "useId");
    }
  });
function fn(e) {
  return Bm(e, "base-ui");
}
var Kn = N({
  "useBaseUiId.mjs"() {
    "use client";

    Fd(), a(fn, "useBaseUiId");
  }
});
function P0(e) {
  CK.useEffect(e, zn);
}
var KN = N({
  "useOnMount.mjs"() {
    "use client";

    yr(), a(P0, "useOnMount");
  }
});
function Eo() {
  const e = Dr(Xc.create).current;
  return P0(e.disposeEffect), e;
}
var Yc,
  Xc,
  wa = N({
    "useTimeout.mjs"() {
      "use client";

      Co(), KN(), Yc = 0, Xc = class JG {
        static {
          a(this, "Timeout");
        }
        static create() {
          return new JG();
        }
        currentId = Yc;
        start(t, r) {
          this.clear(), this.currentId = setTimeout(() => {
            this.currentId = Yc, r();
          }, t);
        }
        isStarted() {
          return this.currentId !== Yc;
        }
        clear = a(() => {
          this.currentId !== Yc && (clearTimeout(this.currentId), this.currentId = Yc);
        }, "clear");
        disposeEffect = a(() => this.clear, "disposeEffect");
      }, a(Eo, "useTimeout");
    }
  });
function WN() {
  return typeof navigator > "u" ? {
    userAgent: "",
    platform: "",
    maxTouchPoints: 0
  } : {
    userAgent: navigator.userAgent,
    platform: navigator.platform ?? "",
    maxTouchPoints: navigator.maxTouchPoints ?? 0
  };
}
var $N,
  YN,
  XN,
  Um,
  Oi,
  N0 = N({
    "shared.mjs"() {
      a(WN, "readRawData"), {
        userAgent: $N,
        platform: YN,
        maxTouchPoints: XN
      } = WN(), Um = $N.toLowerCase(), Oi = YN.toLowerCase();
    }
  }),
  qN = {};
Yr(qN, {
  android: () => _0,
  apple: () => D0,
  ios: () => Vd,
  linux: () => QN,
  mac: () => O0,
  windows: () => ZN
});
var Vd,
  M0,
  _0,
  O0,
  ZN,
  QN,
  D0,
  JN = N({
    "os.mjs"() {
      N0(), Vd = /^i(os$|p)/.test(Oi) || Oi === "macintel" && XN > 1, M0 = "android", _0 = Oi === M0 || Um.includes(M0), O0 = !Vd && Oi.startsWith("mac"), ZN = Oi.startsWith("win"), QN = !_0 && /^(linux|chrome os)/.test(Oi), D0 = O0 || Vd;
    }
  }),
  e5 = {};
Yr(e5, {
  blink: () => r5,
  gecko: () => t5,
  webkit: () => Bd
});
var Bd,
  t5,
  r5,
  Xq = N({
    "engine.mjs"() {
      N0(), Bd = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), t5 = !Bd && Um.includes("firefox"), r5 = !Bd && Um.includes("chrom");
    }
  }),
  o5 = {};
Yr(o5, {
  voiceOver: () => n5
});
var n5,
  qq = N({
    "screen-reader.mjs"() {
      JN(), n5 = D0;
    }
  }),
  a5 = {};
Yr(a5, {
  jsdom: () => i5
});
var i5,
  Zq = N({
    "env.mjs"() {
      N0(), i5 = /jsdom|happydom/.test(Um);
    }
  }),
  c5 = {};
Yr(c5, {
  iOS: () => s5
});
var s5,
  Qq = N({
    "media-query.mjs"() {
      s5 = "@supports (-webkit-touch-callout: none)";
    }
  }),
  Sr = {};
Yr(Sr, {
  engine: () => e5,
  env: () => a5,
  mediaQuery: () => c5,
  os: () => qN,
  screenReader: () => o5
});
var Jq = N({
    "parts.mjs"() {
      JN(), Xq(), qq(), Zq(), Qq();
    }
  }),
  hn = N({
    "index.mjs"() {
      Jq();
    }
  });
function Jt(e) {
  e.preventDefault(), e.stopPropagation();
}
function m5(e) {
  return "nativeEvent" in e;
}
function jm(e) {
  return e.pointerType === "" && e.isTrusted ? !0 : Sr.os.android && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Ud(e) {
  return Sr.env.jsdom ? !1 : !Sr.os.android && e.width === 0 && e.height === 0 || Sr.os.android && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function jd(e, t) {
  const r = ["mouse", "pen"];
  return t || r.push("", void 0), r.includes(e);
}
function l5(e) {
  const t = e.type;
  return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
var Za = N({
  "event.mjs"() {
    hn(), a(Jt, "stopEvent"), a(m5, "isReactEvent"), a(jm, "isVirtualClick"), a(Ud, "isVirtualPointerEvent"), a(jd, "isMouseLikePointerType"), a(l5, "isClickLikeEvent");
  }
});
function ko(e) {
  let t = e.activeElement;
  for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
  return t;
}
function tt(e, t) {
  if (!e || !t) return !1;
  const r = t.getRootNode?.();
  if (e.contains(t)) return !0;
  if (r && Mi(r)) {
    let o = t;
    for (; o;) {
      if (e === o) return !0;
      o = o.parentNode || o.host;
    }
  }
  return !1;
}
function Fr(e) {
  return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
var eZ = N({
    "shadowDom.mjs"() {
      dr(), a(ko, "activeElement"), a(tt, "contains"), a(Fr, "getTarget");
    }
  }),
  Hd,
  L0,
  Qa,
  Ja,
  zd,
  Hm,
  Gd = N({
    "constants.mjs"() {
      Hd = "data-base-ui-focusable", L0 = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", Qa = "ArrowLeft", Ja = "ArrowRight", zd = "ArrowUp", Hm = "ArrowDown";
    }
  });
function Kd(e, t) {
  if (t == null) return !1;
  if ("composedPath" in e) return e.composedPath().includes(t);
  const r = e;
  return r.target != null && t.contains(r.target);
}
function u5(e) {
  return e.matches("html,body");
}
function Wd(e) {
  return Ht(e) && e.matches(L0);
}
function d5(e) {
  return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${L0}`) != null;
}
function $d(e) {
  return e ? e.getAttribute("role") === "combobox" && Wd(e) : !1;
}
function zm(e) {
  return e ? e.hasAttribute(Hd) ? e : e.querySelector(`[${Hd}]`) || e : null;
}
var ya = N({
  "element.mjs"() {
    dr(), eZ(), Gd(), a(Kd, "isEventTargetWithin"), a(u5, "isRootElement"), a(Wd, "isTypeableElement"), a(d5, "isInteractiveElement"), a($d, "isTypeableCombobox"), a(zm, "getFloatingFocusElement");
  }
});
function Vt(e, t, r, o) {
  return e.addEventListener(t, r, o), () => {
    e.removeEventListener(t, r, o);
  };
}
var Gm = N({
  "addEventListener.mjs"() {
    a(Vt, "addEventListener");
  }
});
function Di(...e) {
  return () => {
    for (let t = 0; t < e.length; t += 1) {
      const r = e[t];
      r && r();
    }
  };
}
var F0 = N({
  "mergeCleanups.mjs"() {
    a(Di, "mergeCleanups");
  }
});
function Vr(e) {
  const t = Dr(p5, e).current;
  return t.next = e, Oe(t.effect), t;
}
function p5(e) {
  const t = {
    current: e,
    next: e,
    effect: a(() => {
      t.current = t.next;
    }, "effect")
  };
  return t;
}
var qc = N({
  "useValueAsRef.mjs"() {
    "use client";

    bt(), Co(), a(Vr, "useValueAsRef"), a(p5, "createLatestRef");
  }
});
function Li() {
  const e = Dr(Sa.create).current;
  return P0(e.disposeEffect), e;
}
var Km,
  tZ,
  f5,
  Wm,
  Sa,
  Fi = N({
    "useAnimationFrame.mjs"() {
      "use client";

      Co(), KN(), Km = null, tZ = globalThis.requestAnimationFrame, f5 = class {
        static {
          a(this, "Scheduler");
        }
        callbacks = [];
        callbacksCount = 0;
        nextId = 1;
        startId = 1;
        isScheduled = !1;
        tick = a(e => {
          this.isScheduled = !1;
          const t = this.callbacks,
            r = this.callbacksCount;
          if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, r > 0) for (let o = 0; o < t.length; o += 1) t[o]?.(e);
        }, "tick");
        request(e) {
          const t = this.nextId;
          return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, (!this.isScheduled || !1) && (requestAnimationFrame(this.tick), this.isScheduled = !0), t;
        }
        cancel(e) {
          const t = e - this.startId;
          t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, this.callbacksCount -= 1);
        }
      }, Wm = new f5(), Sa = class eK {
        static {
          a(this, "AnimationFrame");
        }
        static create() {
          return new eK();
        }
        static request(t) {
          return Wm.request(t);
        }
        static cancel(t) {
          return Wm.cancel(t);
        }
        currentId = Km;
        request(t) {
          this.cancel(), this.currentId = Wm.request(() => {
            this.currentId = Km, t();
          });
        }
        cancel = a(() => {
          this.currentId !== Km && (Wm.cancel(this.currentId), this.currentId = Km);
        }, "cancel");
        disposeEffect = a(() => this.cancel, "disposeEffect");
      }, a(Li, "useAnimationFrame");
    }
  }),
  V0,
  $m,
  Ym,
  Xm = N({
    "visuallyHidden.mjs"() {
      V0 = {
        clipPath: "inset(50%)",
        overflow: "hidden",
        whiteSpace: "nowrap",
        border: 0,
        padding: 0,
        width: 1,
        height: 1,
        margin: -1
      }, $m = {
        ...V0,
        position: "fixed",
        top: 0,
        left: 0
      }, Ym = {
        ...V0,
        position: "absolute"
      };
    }
  }),
  qm,
  h5 = N({
    "FocusGuard.mjs"() {
      "use client";

      bt(), hn(), Xm(), qm = mk.forwardRef(a(function (t, r) {
        const [o, n] = mk.useState();
        return Oe(() => {
          Sr.screenReader.voiceOver && Sr.engine.webkit && n("button");
        }, []), EK("span", {
          ...t,
          ref: r,
          style: $m,
          "aria-hidden": o ? void 0 : !0,
          ...{
            tabIndex: 0,
            role: o
          },
          "data-base-ui-focus-guard": ""
        });
      }, "FocusGuard"));
    }
  });
function B0(e, t, r) {
  return $n(e, Vi(t, r));
}
function Ca(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Io(e) {
  return e.split("-")[0];
}
function Wn(e) {
  return e.split("-")[1];
}
function Yd(e) {
  return e === "x" ? "y" : "x";
}
function Xd(e) {
  return e === "y" ? "height" : "width";
}
function To(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function qd(e) {
  return Yd(To(e));
}
function x5(e, t, r) {
  r === void 0 && (r = !1);
  const o = Wn(e),
    n = qd(e),
    i = Xd(n);
  let c = n === "x" ? o === (r ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
  return t.reference[i] > t.floating[i] && (c = Zm(c)), [c, Zm(c)];
}
function g5(e) {
  const t = Zm(e);
  return [Zd(e), t, Zd(t)];
}
function Zd(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}