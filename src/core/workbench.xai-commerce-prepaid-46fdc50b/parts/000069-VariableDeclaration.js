var eoe = mY.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      ...c
    } = t,
    s = go(),
    {
      side: m,
      align: l,
      arrowRef: u,
      arrowStyles: d,
      arrowUncentered: p,
      alignItemWithTriggerActive: h
    } = ou(),
    g = {
      open: s.useState("open"),
      side: m,
      align: l,
      uncentered: p
    },
    x = et("div", t, {
      state: g,
      ref: [u, r],
      props: [{
        style: d,
        "aria-hidden": !0
      }, c],
      stateAttributesMapping: E0
    });
  return h ? null : x;
}, "SelectArrow"));
wa(), bt(), ri(), gn(), ot(), dn();
var y8 = uY.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      direction: c,
      keepMounted: s,
      ...m
    } = t,
    l = c === "up",
    u = go(),
    {
      side: d,
      scrollDownArrowRef: p,
      scrollUpArrowRef: h
    } = ou(),
    f = l ? "scrollUpArrowVisible" : "scrollDownArrowVisible",
    g = u.useState(f),
    x = u.useState("openMethod"),
    v = g && x !== "touch",
    w = Eo(),
    y = l ? h : p,
    {
      mounted: b,
      transitionStatus: C,
      setMounted: I
    } = ka(v);
  Oe(() => (u.context.scrollArrowsMountedCountRef.current += 1, u.set("hasScrollArrows", !0), () => {
    u.context.scrollArrowsMountedCountRef.current = Math.max(0, u.context.scrollArrowsMountedCountRef.current - 1), u.context.scrollArrowsMountedCountRef.current === 0 && u.set("hasScrollArrows", !1);
  }), [u]), Ho({
    open: v,
    ref: y,
    onComplete() {
      v || I(!1);
    }
  });
  const T = et("div", t, {
    ref: [r, y],
    state: {
      direction: c,
      visible: v,
      side: d,
      transitionStatus: C
    },
    props: [{
      "aria-hidden": !0,
      children: l ? "\u25B2" : "\u25BC",
      style: {
        position: "absolute"
      },
      onMouseMove(A) {
        if (A.movementX === 0 && A.movementY === 0 || w.isStarted()) return;
        u.set("activeIndex", null);
        function M() {
          const R = u.state.listElement ?? u.context.popupRef.current;
          if (!R) return;
          u.set("activeIndex", null), u.context.handleScrollArrowVisibility(R);
          const _ = uh(R.scrollHeight, R.clientHeight),
            B = ru(R.scrollTop, _),
            G = B === (l ? 0 : _),
            j = u.context.listRef.current;
          if (B !== R.scrollTop && (R.scrollTop = B), G) {
            w.clear();
            return;
          }
          if (j.length > 0) {
            const L = y.current?.offsetHeight || 0;
            R.scrollTop = S8(j, l, B, R.clientHeight, L, _);
          }
          w.start(40, M);
        }
        a(M, "scrollNextItem"), w.start(40, M);
      },
      onMouseLeave() {
        w.clear();
      }
    }, m],
    stateAttributesMapping: jo
  });
  return b || s ? T : null;
}, "SelectScrollArrow"));
function S8(e, t, r, o, n, i) {
  if (t) {
    let u = 0;
    const d = r + n - kn;
    for (let f = 0; f < e.length; f += 1) {
      const g = e[f];
      if (g && g.offsetTop >= d) {
        u = f;
        break;
      }
    }
    const p = Math.max(0, u - 1),
      h = e[p];
    return p < u && h ? ru(h.offsetTop - n, i) : 0;
  }
  let c = e.length - 1;
  const s = r + o - n + kn;
  for (let u = 0; u < e.length; u += 1) {
    const d = e[u];
    if (d && d.offsetTop + d.offsetHeight > s) {
      c = Math.max(0, u - 1);
      break;
    }
  }
  const m = Math.min(e.length - 1, c + 1),
    l = e[m];
  return m > c && l ? ru(l.offsetTop + l.offsetHeight - o + n, i) : i;
}
a(S8, "getTargetScrollTop");
var toe = lY.forwardRef(a(function (t, r) {
    return dY(y8, {
      ...t,
      ref: r,
      direction: "down"
    });
  }, "SelectScrollDownArrow")),
  roe = pY.forwardRef(a(function (t, r) {
    return fY(y8, {
      ...t,
      ref: r,
      direction: "up"
    });
  }, "SelectScrollUpArrow"));
ur();
var C8 = AI.createContext(void 0);
function E8() {
  const e = AI.useContext(C8);
  if (e === void 0) throw new Error(zt(56));
  return e;
}
a(E8, "useSelectGroupContext"), ot();
var ooe = Nx.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      ...c
    } = t,
    [s, m] = Nx.useState(),
    l = Nx.useMemo(() => ({
      labelId: s,
      setLabelId: m
    }), [s, m]),
    u = et("div", t, {
      ref: r,
      props: [{
        role: "group",
        "aria-labelledby": s
      }, c]
    });
  return hY(C8.Provider, {
    value: l,
    children: u
  });
}, "SelectGroup"));
bt(), Kn(), ot();
var noe = xY.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      id: c,
      ...s
    } = t,
    {
      setLabelId: m
    } = E8(),
    l = fn(c);
  return Oe(() => (m(l), () => {
    m(d => d === l ? void 0 : d);
  }), [l, m]), et("div", t, {
    ref: r,
    props: [{
      id: l,
      "aria-hidden": !0
    }, s]
  });
}, "SelectGroupLabel"));
RD();
var aoe = ow;
jn(), Tr(), AD(), PD();
var ioe = Or(["flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm border text-primary outline-hidden", "transition-[color,border-color,box-shadow,background-color] duration-200 ease-out", "hover:border-active", "disabled:pointer-events-none disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:hover:border-destructive"], {
    variants: {
      variant: {
        outline: "border-normal bg-transparent",
        filled: "border-transparent bg-inputs"
      },
      size: {
        sm: "h-9 px-3 text-subtext1",
        md: "h-10 px-4 text-body",
        "md-lg": "h-[43px] px-4 text-body",
        lg: "h-12 px-4 text-body"
      },
      focusEffect: {
        border: "focus-visible:border-active data-[popup-open]:border-active aria-invalid:focus-visible:border-destructive aria-invalid:data-[popup-open]:border-destructive",
        ring: "shadow-[0_0_0_0_transparent] focus-visible:shadow-focus data-[popup-open]:shadow-focus aria-invalid:focus-visible:shadow-focus-destructive aria-invalid:data-[popup-open]:shadow-focus-destructive"
      }
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      focusEffect: "border"
    }
  }),
  coe = Or(["bg-modal border-normal relative min-w-[var(--anchor-width)] overflow-hidden rounded-md border-[0.5px] shadow-lg", "origin-[var(--transform-origin)] transform-gpu outline-hidden", "data-[starting-style]:scale-95 data-[starting-style]:opacity-0", "data-[ending-style]:scale-95 data-[ending-style]:opacity-0", "transition-[opacity,scale] duration-150 ease-out"]),
  k8 = Or("pointer-events-none absolute inset-x-0 z-10 h-6 bg-modal transition-opacity duration-150 ease-out", {
    variants: {
      edge: {
        top: "top-0 [mask-image:linear-gradient(to_bottom,black,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)]",
        bottom: "bottom-0 [mask-image:linear-gradient(to_top,black,transparent)] [-webkit-mask-image:linear-gradient(to_top,black,transparent)]"
      }
    }
  }),
  soe = Or(["text-primary relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-[10px] text-body font-medium outline-hidden transition-[background-color] duration-150 ease-out data-highlighted:hover:bg-(--x-hover-subtle) focus-visible:bg-(--x-hover-subtle)", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"]);
function Ur(e) {
  return _r(xo.Root, {
    ...e
  });
}
a(Ur, "Select");
function XS({
  children: e,
  className: t,
  placeholder: r,
  ...o
}) {
  return _r(xo.Value, {
    "data-slot": "xds-select-value",
    ...o,
    className: _e("data-placeholder:text-tertiary min-w-0 flex-1 truncate text-start", t),
    placeholder: r,
    children: ea(qi(), e) ? n => n == null || Array.isArray(n) && n.length === 0 ? _r("span", {
      className: "text-tertiary",
      children: r
    }) : e(n) : e
  });
}
a(XS, "SelectValue");
function I8({
  children: e,
  className: t,
  focusEffect: r,
  placeholder: o,
  size: n,
  variant: i,
  ...c
}) {
  return Rx(xo.Trigger, {
    "data-slot": "xds-select-trigger",
    ...c,
    className: _e(ioe({
      focusEffect: r,
      size: n,
      variant: i
    }), t),
    children: [e ?? _r(XS, {
      placeholder: o
    }), _r(xo.Icon, {
      className: "text-tertiary shrink-0 [&_svg]:size-[18px]",
      children: _r(Dp, {})
    })]
  });
}
a(I8, "SelectTrigger");
function T8({
  align: e = "start",
  alignItemWithTrigger: t = !1,
  alignOffset: r,
  children: o,
  className: n,
  collisionBoundary: i,
  container: c,
  positionMethod: s,
  positionerClassName: m,
  side: l,
  sideOffset: u = 8,
  ...d
}) {
  const p = hy("y");
  return _r(xo.Portal, {
    ...(c ? {
      container: c
    } : {}),
    children: _r(xo.Positioner, {
      align: e,
      alignItemWithTrigger: t,
      alignOffset: r,
      collisionBoundary: i,
      positionMethod: s,
      side: l,
      className: _e("z-50 outline-hidden", m),
      sideOffset: u,
      children: Rx(xo.Popup, {
        "data-slot": "xds-select-content",
        ...d,
        className: _e(coe(), n),
        children: [_r(xo.List, {
          "data-slot": "xds-select-list",
          ref: p,
          className: "peer scrollbar-hide relative max-h-(--available-height) overflow-y-auto p-1 [&::-webkit-scrollbar]:hidden",
          children: o
        }), _r("div", {
          "aria-hidden": !0,
          className: _e(k8({
            edge: "top"
          }), "opacity-0 peer-data-[scroll-fade=both]:opacity-100 peer-data-[scroll-fade=start]:opacity-100")
        }), _r("div", {
          "aria-hidden": !0,
          className: _e(k8({
            edge: "bottom"
          }), "opacity-0 peer-data-[scroll-fade=both]:opacity-100 peer-data-[scroll-fade=end]:opacity-100")
        })]
      })
    })
  });
}
a(T8, "SelectContent");
function R8({
  children: e,
  className: t,
  icon: r,
  ...o
}) {
  return Rx(xo.Item, {
    "data-slot": "xds-select-item",
    ...o,
    className: _e(soe(), t),
    children: [r && _r("span", {
      className: "shrink-0 [&_svg]:size-5",
      children: r
    }), _r(xo.ItemText, {
      className: "flex-1",
      children: e
    }), _r(xo.ItemIndicator, {
      className: "text-primary shrink-0 [&_svg]:size-5",
      children: _r(nw, {})
    })]
  });
}
a(R8, "SelectItem");
function A8(e) {
  return _r(xo.Group, {
    "data-slot": "xds-select-group",
    ...e
  });
}
a(A8, "SelectGroup");
function P8({
  children: e,
  className: t,
  ...r
}) {
  return _r(xo.GroupLabel, {
    "data-slot": "xds-select-label",
    ...r,
    className: _e("text-secondary text-subtext2 px-3 py-1.5 font-medium", t),
    children: e
  });
}
a(P8, "SelectGroupLabel"), Ur.Trigger = I8, Ur.Value = XS, Ur.Content = T8, Ur.Item = R8, Ur.Group = A8, Ur.GroupLabel = P8;
function N8() {
  return Promise.resolve().then(() => (NQ(), cL)).then(e => ({
    default: e.AddressTypeahead
  }));
}
a(N8, "loadAddressTypeahead");
var moe = z$(N8),
  loe = {
    paywall: "md",
    unification: "md-lg"
  },
  M8 = {
    area: a(e => e("Area"), "area"),
    county: a(e => e("County"), "county"),
    department: a(e => e("Department"), "department"),
    district: a(e => e("District"), "district"),
    do_si: a(e => e("Do/Si"), "do_si"),
    emirate: a(e => e("Emirate"), "emirate"),
    island: a(e => e("Island"), "island"),
    oblast: a(e => e("Oblast"), "oblast"),
    parish: a(e => e("Parish"), "parish"),
    prefecture: a(e => e("Prefecture"), "prefecture"),
    province: a(e => e("Province"), "province"),
    state: a(e => e("State"), "state")
  },
  uoe = {
    area: a(e => e("Area is required"), "area"),
    county: a(e => e("County is required"), "county"),
    department: a(e => e("Department is required"), "department"),
    district: a(e => e("District is required"), "district"),
    do_si: a(e => e("Do/Si is required"), "do_si"),
    emirate: a(e => e("Emirate is required"), "emirate"),
    island: a(e => e("Island is required"), "island"),
    oblast: a(e => e("Oblast is required"), "oblast"),
    parish: a(e => e("Parish is required"), "parish"),
    prefecture: a(e => e("Prefecture is required"), "prefecture"),
    province: a(e => e("Province is required"), "province"),
    state: a(e => e("State is required"), "state")
  },
  doe = {
    addressLine1: a(e => e("Check your street address"), "addressLine1"),
    city: a(e => e("Check your city"), "city"),
    country: a(e => e("Check your country or region"), "country"),
    postalCode: a(e => e("Check your postal code"), "postalCode")
  },
  poe = {
    area: a(e => e("Check your area"), "area"),
    county: a(e => e("Check your county"), "county"),
    department: a(e => e("Check your department"), "department"),
    district: a(e => e("Check your district"), "district"),
    do_si: a(e => e("Check your Do/Si"), "do_si"),
    emirate: a(e => e("Check your emirate"), "emirate"),
    island: a(e => e("Check your island"), "island"),
    oblast: a(e => e("Check your oblast"), "oblast"),
    parish: a(e => e("Check your parish"), "parish"),
    prefecture: a(e => e("Check your prefecture"), "prefecture"),
    province: a(e => e("Check your province"), "province"),
    state: a(e => e("Check your state"), "state")
  };
function qS(e) {
  if (!(e instanceof InputEvent)) return !1;
  const {
    inputType: t
  } = e;
  return t === "insertText" || t.startsWith("delete") || t.includes("Composition");
}
a(qS, "isKeystroke");
function _8({
  form: {
    cityMissing: e,
    cityOptional: t,
    commit: r,
    country: o,
    countryMissing: n,
    fields: i,
    postalMalformed: c,
    postalMissing: s,
    setFields: m,
    stateMissing: l,
    states: u,
    streetMissing: d
  },
  addressRefused: p = !1,
  countryLocked: h = !1,
  countryMismatch: f = !1,
  disabled: g = !1,
  entry: x = "search",
  labels: v = "above",
  refusedField: w,
  showErrors: y,
  withAddress: b = !0
}) {
  const {
      t: C
    } = mt(),
    I = v === "placeholder",
    E = loe[G$(Ere)],
    S = I ? E : "lg",
    T = I ? {
      className: "sr-only"
    } : {
      size: "subtext1",
      weight: "medium"
    },
    {
      addressSuggestions: k,
      locale: A,
      tracker: M
    } = jt(),
    R = W$(null),
    _ = n8(R),
    B = K$(),
    G = `${B}-country`,
    j = `${B}-country-error`,
    L = `${B}-address`,
    K = `${B}-address-line2`,
    V = `${B}-street-error`,
    W = `${B}-city`,
    ee = `${B}-city-error`,
    Z = `${B}-state`,
    z = `${B}-state-error`,
    ne = `${B}-postal`,
    pe = `${B}-postal-error`,
    me = `${B}-refused`,
    X = SI(() => {
      const F = new Intl.DisplayNames([A], {
        type: "region"
      });
      return Ire.map(ae => ({
        label: F.of(ae) ?? ae,
        value: ae
      })).sort((ae, ke) => ae.label.localeCompare(ke.label, A));
    }, [A]),
    Le = SI(() => Object.entries(u?.names ?? {}).map(([F, ae]) => ({
      label: ae,
      value: F
    })).sort((F, ae) => F.label.localeCompare(ae.label, A)), [u, A]);
  function we(F) {
    return a(function (ke) {
      m({
        [F]: ke.target.value
      }, {
        typed: qS(ke.nativeEvent)
      });
    }, "handleChange");
  }
  a(we, "changeHandler");
  const [Pe, Q] = CI(!1),
    [he] = CI(() => i.addressLine2 !== "" || i.city !== "" || i.state !== "" || i.postalCode !== ""),
    Te = !I || k === void 0 || x === "full" || y || Pe || he;
  function Ce(F) {
    m({
      ...zS(F.regionCode === "" ? o : F.regionCode, F.administrativeAreaCode ?? ""),
      addressLine1: F.addressLines?.[0] ?? "",
      addressLine2: F.addressLines?.[1] ?? "",
      city: F.locality ?? "",
      postalCode: F.postalCode
    }, {
      typed: !1
    }), Q(!0);
  }
  a(Ce, "fillFromPick");
  const ge = y && n,
    le = y && p,
    re = w === "state" && u === void 0 ? void 0 : w;
  function oe(F) {
    return le ? re === void 0 ? F !== "country" && F !== "addressLine2" : F === re : !1;
  }
  a(oe, "isRefused");
  const be = y && d,
    Re = y && e,
    Se = y && l,
    ue = y && (s || c),
    Y = C(t ? "City (optional)" : "City"),
    ce = C(s ? "Postal code is required" : "Enter a valid postal code.");
  let J = C("Check your address");
  f ? J = C("Your billing address must be in the country your subscription is billed in.") : re === "state" && u !== void 0 ? J = poe[u.kind](C) : re !== void 0 && re !== "state" && (J = doe[re](C));
  const $ = [...(ge ? [{
      id: j,
      text: C("Country is required")
    }] : []), ...(be ? [{
      id: V,
      text: C("Address is required")
    }] : []), ...(Re ? [{
      id: ee,
      text: C("City is required")
    }] : []), ...(Se && u !== void 0 ? [{
      id: z,
      text: uoe[u.kind](C)
    }] : []), ...(ue ? [{
      id: pe,
      text: ce
    }] : [])],
    fe = {
      addressLine1: V,
      city: ee,
      country: j,
      postalCode: pe,
      state: z
    };
  let P = $;
  if (le) {
    const F = {
      id: me,
      text: J
    };
    P = re === void 0 ? [F] : [F, ...$.filter(ae => ae.id !== fe[re])];
  }
  function O(F) {
    return I ? void 0 : P.find(ae => ae.id === F)?.text;
  }
  a(O, "fieldReason");
  function H(F, ae, ke, {
    viaHelperText: Ge = !1
  } = {}) {
    return oe(F) ? {
      "aria-describedby": me
    } : Ge && !I ? {} : ke ? {
      "aria-describedby": ae
    } : {};
  }
  a(H, "describedBy");
  const te = Rt("div", {
    className: "bg-primary rounded-sm",
    children: Rt(cc, {
      id: L,
      size: S,
      disabled: g,
      placeholder: I ? C("Address") : void 0,
      name: "addressLine1",
      autoComplete: "billing address-line1",
      value: i.addressLine1,
      "aria-required": !0,
      ...H("addressLine1", V, be, {
        viaHelperText: !0
      }),
      helperText: O(V),
      error: be || oe("addressLine1"),
      onChange: we("addressLine1"),
      onBlur: r
    })
  });
  return cn("div", {
    ref: R,
    className: "contents",
    children: [cn("div", {
      className: "flex min-w-0 flex-col gap-1.5",
      children: [Rt(ft, {
        as: "label",
        htmlFor: G,
        ...T,
        children: C("Country or region")
      }), Rt("div", {
        className: "bg-primary rounded-sm",
        children: cn(Ur, {
          name: "country",
          autoComplete: "billing country",
          disabled: g || h,
          items: X,
          value: n ? null : o,
          onValueChange: a(F => {
            F === null || Array.isArray(F) || m({
              country: F
            }, {
              typed: !1
            });
          }, "onValueChange"),
          children: [Rt(Ur.Trigger, {
            id: G,
            size: S,
            "aria-invalid": ge || oe("country") || void 0,
            ...H("country", j, ge),
            children: Rt(Ur.Value, {
              placeholder: C(I ? "Country or region" : "Select country"),
              children: a(F => X.find(ae => ae.value === F)?.label ?? String(F), "children")
            })
          }), Rt(Ur.Content, {
            align: "start",
            side: "bottom",
            className: "x-commerce",
            "data-theme": _.theme,
            container: globalThis.document?.body ?? null,
            style: {
              fontFamily: _.fontFamily,
              width: "var(--anchor-width)",
              minWidth: "var(--anchor-width)"
            },
            children: X.map(F => Rt(Ur.Item, {
              value: F.value,
              children: F.label
            }, F.value))
          })]
        })
      }), O(j) === void 0 ? null : Rt(ft, {
        as: "p",
        id: j,
        size: "subtext2",
        color: "destructive",
        children: O(j)
      })]
    }), b ? cn("div", {
      className: "flex min-w-0 flex-col gap-1.5",
      children: [Rt(ft, {
        as: "label",
        htmlFor: L,
        ...T,
        children: C("Address")
      }), k === void 0 ? te : Rt(kre, {
        fallback: te,
        onError: a(F => M.track({
          name: "render_error",
          area: "address-typeahead",
          errorName: F.name
        }), "onError"),
        children: Rt(H$, {
          fallback: te,
          children: Rt(moe, {
            id: L,
            ...H("addressLine1", V, be, {
              viaHelperText: !0
            }),
            autoComplete: "billing address-line1",
            country: o,
            disabled: g,
            helperText: O(V),
            invalid: be || oe("addressLine1"),
            placeholder: I ? C("Address") : void 0,
            portalScope: _,
            size: S,
            suggestions: k,
            value: i.addressLine1,
            onBlur: a(() => {
              r(), i.addressLine1.trim() !== "" && Q(!0);
            }, "onBlur"),
            onInputChange: a((F, ae) => {
              const ke = qS(ae);
              m({
                addressLine1: F
              }, {
                typed: ke
              }), ke || Q(!0);
            }, "onInputChange"),
            onManualEntry: a(() => Q(!0), "onManualEntry"),
            onPick: Ce
          })
        })
      })]
    }) : null, b && Te ? cn("div", {
      className: "flex min-w-0 flex-col gap-1.5",
      children: [Rt(ft, {
        as: "label",
        htmlFor: K,
        ...T,
        children: C("Address line 2 (optional)")
      }), Rt("div", {
        className: "bg-primary rounded-sm",
        children: Rt(cc, {
          id: K,
          size: S,
          disabled: g,
          placeholder: I ? C("Address line 2 (optional)") : void 0,
          name: "addressLine2",
          autoComplete: "billing address-line2",
          value: i.addressLine2,
          onChange: we("addressLine2"),
          onBlur: r
        })
      })]
    }) : null, b && Te ? cn("div", {
      className: u === void 0 ? "grid grid-cols-2 gap-2" : "grid grid-cols-2 gap-2 @min-[880px]:grid-cols-3",
      children: [cn("div", {
        className: u === void 0 ? "flex min-w-0 flex-col gap-1.5" : "col-span-2 flex min-w-0 flex-col gap-1.5 @min-[880px]:col-span-1",
        children: [Rt(ft, {
          as: "label",
          htmlFor: W,
          ...T,
          children: Y
        }), Rt("div", {
          className: "bg-primary rounded-sm",
          children: Rt(cc, {
            id: W,
            size: S,
            disabled: g,
            placeholder: I ? Y : void 0,
            name: "city",
            autoComplete: "billing address-level2",
            value: i.city,
            "aria-required": !t || void 0,
            ...H("city", ee, Re, {
              viaHelperText: !0
            }),
            helperText: O(ee),
            error: Re || oe("city"),
            onChange: we("city"),
            onBlur: r
          })
        })]
      }), u === void 0 ? null : cn("div", {
        className: "flex min-w-0 flex-col gap-1.5",
        children: [Rt(ft, {
          as: "label",
          htmlFor: Z,
          ...T,
          children: M8[u.kind](C)
        }), Rt("div", {
          className: "bg-primary rounded-sm",
          children: cn(Ur, {
            name: "state",
            autoComplete: "billing address-level1",
            disabled: g,
            items: Le,
            value: i.state === "" ? null : i.state,
            onValueChange: a(F => {
              F === null || Array.isArray(F) || m({
                state: F
              }, {
                typed: !1
              });
            }, "onValueChange"),
            children: [Rt(Ur.Trigger, {
              id: Z,
              size: S,
              "aria-required": !0,
              "aria-invalid": Se || oe("state") || void 0,
              ...H("state", z, Se),
              children: Rt(Ur.Value, {
                placeholder: I ? M8[u.kind](C) : C("Select"),
                children: a(F => Le.find(ae => ae.value === F)?.label ?? String(F), "children")
              })
            }), Rt(Ur.Content, {
              align: "start",
              side: "bottom",
              className: "x-commerce",
              "data-theme": _.theme,
              container: globalThis.document?.body ?? null,
              style: {
                fontFamily: _.fontFamily,
                width: "var(--anchor-width)",
                minWidth: "var(--anchor-width)"
              },
              children: Le.map(F => Rt(Ur.Item, {
                value: F.value,
                children: F.label
              }, F.value))
            })]
          })
        }), O(z) === void 0 ? null : Rt(ft, {
          as: "p",
          id: z,
          size: "subtext2",
          color: "destructive",
          children: O(z)
        })]
      }), cn("div", {
        className: "flex min-w-0 flex-col gap-1.5",
        children: [Rt(ft, {
          as: "label",
          htmlFor: ne,
          ...T,
          children: C("Postal code")
        }), Rt("div", {
          className: "bg-primary rounded-sm",
          children: Rt(cc, {
            id: ne,
            size: S,
            disabled: g,
            placeholder: C(I ? "Postal code" : "e.g. 94103"),
            name: "postalCode",
            autoComplete: "billing postal-code",
            autoCapitalize: "characters",
            spellCheck: !1,
            enterKeyHint: "done",
            inputMode: Are.has(o) ? "numeric" : "text",
            value: i.postalCode,
            "aria-required": !0,
            ...H("postalCode", pe, ue, {
              viaHelperText: !0
            }),
            helperText: O(pe),
            error: ue || oe("postalCode"),
            onChange: we("postalCode"),
            onBlur: r
          })
        })]
      })]
    }) : null, I && P.length > 0 ? Rt(ft, {
      as: "p",
      role: "alert",
      size: "subtext2",
      color: "destructive",
      children: P.map((F, ae) => cn("span", {
        children: [ae === 0 ? null : " \xB7 ", Rt("span", {
          id: F.id,
          children: F.text
        })]
      }, F.id))
    }) : null, !I && le ? Rt(ft, {
      as: "p",
      id: me,
      role: "alert",
      size: "subtext2",
      color: "destructive",
      children: J
    }) : null]
  });
}
a(_8, "AddressFields"), fo(), Hn(), jn(), Tr();
var foe = Or("bg-fg-alpha-08 block", {
  variants: {
    radius: {
      sm: "rounded-sm",
      full: "rounded-full"
    }
  },
  defaultVariants: {
    radius: "sm"
  }
});
function jr({
  className: e,
  radius: t,
  withShimmer: r = !0,
  ref: o,
  ...n
}) {
  return bY("div", {
    ref: o,
    "aria-hidden": !0,
    className: _e(foe({
      radius: t
    }), r && "motion-safe:x-skeleton-shimmer", e),
    ...n
  });
}
a(jr, "Skeleton");
var fh = {};
Yr(fh, {
  Indicator: () => yoe,
  Root: () => woe
}), yr(), Ab(), bt(), Gc(), Xm(), so();
function O8(e) {
  if (!e) return null;
  for (const t of e.elements) {
    const r = t.tagName;
    if (r === "BUTTON" || r === "INPUT") {
      const o = t;
      if (o.type === "submit") return o;
    }
  }
  return null;
}
a(O8, "getDefaultFormSubmitter"), Hi();
var hoe = "data-checked",
  xoe = "data-unchecked";
function ZS(e) {
  return {
    checked(t) {
      return e.indeterminate ? {} : t ? {
        [hoe]: ""
      } : {
        [xoe]: ""
      };
    },
    ...us
  };
}
a(ZS, "getCheckboxStateAttributesMapping"), iN(), ot(), Kn(), Wc(), T0(), vn(), _b();
var goe = NI.createContext({
  disabled: !1
});
function D8() {
  return NI.useContext(goe);
}
a(D8, "useFieldItemContext"), Bb(), ds(), bt(), Kn();
function L8(e, t, r, o = !0, n) {
  const [i, c] = wY.useState(),
    s = fn(n ? `${n}-label` : void 0),
    m = e ?? t ?? i;
  return Oe(() => {
    const l = e || t || !o ? void 0 : F8(r.current, s);
    i !== l && c(l);
  }), m;
}
a(L8, "useAriaLabelledBy");
function F8(e, t) {
  const r = V8(e);
  if (r) return !r.id && t && (r.id = t), r.id || void 0;
}
a(F8, "getAriaLabelledBy");
function V8(e) {
  if (!e) return;
  const t = e.parentElement;
  if (t && t.tagName === "LABEL") return t;
  const r = e.id;
  if (r) {
    const n = e.nextElementSibling;
    if (n && n.htmlFor === r) return n;
  }
  const o = e.labels;
  return o && o[0];
}
a(V8, "findAssociatedLabel"), vl();
var voe = MI.createContext(void 0);
function B8() {
  return MI.useContext(voe);
}
a(B8, "useCheckboxGroupContext"), ur();
var U8 = _I.createContext(void 0);
function j8() {
  const e = _I.useContext(U8);
  if (e === void 0) throw new Error(zt(14));
  return e;
}
a(j8, "useCheckboxRootContext"), Xt(), Yt(), Sp();
var boe = "data-parent",
  woe = Oc.forwardRef(a(function (t, r) {
    const {
        checked: o,
        className: n,
        defaultChecked: i = !1,
        "aria-labelledby": c,
        disabled: s = !1,
        form: m,
        id: l,
        indeterminate: u = !1,
        inputRef: d,
        name: p,
        onCheckedChange: h,
        parent: f = !1,
        readOnly: g = !1,
        render: x,
        required: v = !1,
        uncheckedValue: w,
        value: y,
        nativeButton: b = !1,
        style: C,
        ...I
      } = t,
      {
        clearErrors: E
      } = Pp(),
      {
        disabled: S,
        name: T,
        setDirty: k,
        setFilled: A,
        setFocused: M,
        setTouched: R,
        state: _,
        validationMode: B,
        validityData: G,
        validation: j
      } = Go(),
      L = D8(),
      {
        labelId: K,
        registerControlId: V,
        getDescriptionProps: W
      } = zi(),
      ee = B8(),
      Z = ee?.allValues === void 0 ? void 0 : ee.parent,
      z = Z !== void 0,
      ne = S || L.disabled || ee?.disabled || s,
      pe = T ?? p,
      me = y ?? pe,
      X = fn(),
      Le = ee?.registerControlId !== V,
      we = ps({
        id: l || void 0,
        enabled: Le
      }),
      Pe = b ? we : X;
    let Q = {};
    z && (f ? Q = Z.getParentProps() : me !== void 0 && (Q = Z.getChildProps(me)));
    const {
        checked: he = o,
        indeterminate: Te = u,
        onCheckedChange: Ce,
        ...ge
      } = Q,
      le = ee?.value,
      re = Oc.useRef(null),
      {
        getButtonProps: oe,
        buttonRef: be
      } = pn({
        disabled: ne,
        native: b
      }),
      Re = ee?.validation ?? j,
      [Se, ue] = ji({
        controlled: me !== void 0 && le !== void 0 && !f ? le.includes(me) : he,
        default: i,
        name: "Checkbox",
        state: "checked"
      }),
      Y = z ? !!he : Se,
      ce = z && Te || u;
    Ip(re, X, Se, void 0, !ee && !ne, p);
    const J = Z?.registerChildId,
      $ = Oc.useRef(null),
      fe = Re.registerInput,
      P = ee ? me : void 0,
      O = Oc.useCallback(Ne => fe(Ne, {
        controlRef: re,
        value: P
      }), [fe, P]),
      H = xa(d, $, f ? void 0 : O),
      te = L8(c, K, $, !b, we);
    Oe(() => {
      $.current && ($.current.indeterminate = ce), ee || A(Se);
    }, [Se, ce, ee, A]), qn(Se, () => {
      ee || (E(pe), k(Se !== G.initialValue), Re.change(Se));
    });
    const F = un({
      checked: Se,
      disabled: ne,
      form: m,
      name: f ? void 0 : pe,
      id: b ? void 0 : we,
      required: v,
      ref: H,
      style: pe ? Ym : $m,
      tabIndex: -1,
      type: "checkbox",
      "aria-hidden": !0,
      onChange(Ne) {
        if (Ne.nativeEvent.defaultPrevented) return;
        if (g) {
          Ne.preventDefault();
          return;
        }
        const wt = Ne.currentTarget.checked,
          Je = We(Ee.none, Ne.nativeEvent);
        if (h?.(wt, Je), !Je.isCanceled && (Ce?.(wt, Je), !Je.isCanceled && (ue(wt), me !== void 0 && ee !== void 0 && !f && !z))) {
          const $e = wt ? [...ee.value, me] : ee.value.filter(De => De !== me);
          ee.setValue($e, Je);
        }
      },
      onClick(Ne) {
        Ne.stopPropagation();
      },
      onFocus() {
        re.current?.focus();
      }
    }, y !== void 0 ? {
      value: (ee ? Se && y : y) || ""
    } : Wt, W, Ne => Re.getValidationProps(ne, Ne));
    Oc.useEffect(() => {
      if (!Z || me === void 0) return;
      const Ne = Z.disabledStatesRef.current;
      return Ne.set(me, ne), () => {
        Ne.delete(me);
      };
    }, [Z, ne, me]);
    const ae = Oc.useMemo(() => ({
        ..._,
        checked: Y,
        disabled: ne,
        readOnly: g,
        required: v,
        indeterminate: ce
      }), [_, Y, ne, g, v, ce]),
      ke = ZS(ae),
      Ge = et("span", t, {
        state: ae,
        ref: [be, re, r],
        props: [{
          id: Pe,
          role: "checkbox",
          "aria-checked": ce ? "mixed" : Y,
          "aria-readonly": g || void 0,
          "aria-required": v || void 0,
          "aria-labelledby": te,
          [boe]: f ? "" : void 0,
          onFocus() {
            ne || M(!0);
          },
          onBlur() {
            const Ne = $.current;
            Ne && (R(!0), M(!1), B === "onBlur" && Re.commit(ee ? le : Ne.checked));
          },
          onKeyDown(Ne) {
            if (Ne.key !== "Enter" || (Ne.preventBaseUIHandler(), Ne.defaultPrevented)) return;
            const wt = $.current?.form ?? null,
              Je = Ne.currentTarget,
              $e = Ne.nativeEvent,
              De = Ne.preventDefault,
              ze = $e.preventDefault;
            let U = !1;
            Ne.preventDefault = () => {
              U = !0, De.call(Ne);
            }, $e.preventDefault = () => {
              U = !0, ze.call($e);
            }, ze.call($e), Gt(Je).queueMicrotask(() => {
              Ne.preventDefault = De, $e.preventDefault = ze, U || O8(wt)?.click();
            });
          },
          onClick(Ne) {
            if (g || ne) return;
            Ne.preventDefault();
            const wt = $.current;
            wt && Vm(wt, Ne);
          }
        }, I, ge, oe, W, Ne => Re.getValidationProps(ne, Ne)],
        stateAttributesMapping: ke
      }),
      Ue = Ge.props.id;
    return Oe(() => {
      if (!(!J || f || me === void 0 || Ue === void 0)) return J(me, Ue);
    }, [J, f, me, Ue]), yY(U8.Provider, {
      value: ae,
      children: [Ge, !Se && !ee && pe && !f && w !== void 0 && OI("input", {
        type: "hidden",
        form: m,
        name: pe,
        value: w,
        disabled: ne
      }), OI("input", {
        ...F,
        suppressHydrationWarning: !0
      })]
    });
  }, "CheckboxRoot"));
ot(), gn(), ri(), dn();
var yoe = DI.forwardRef(a(function (t, r) {
  const {
      render: o,
      className: n,
      style: i,
      keepMounted: c = !1,
      ...s
    } = t,
    m = j8(),
    l = m.checked || m.indeterminate,
    {
      mounted: u,
      transitionStatus: d,
      setMounted: p
    } = ka(l),
    h = DI.useRef(null),
    f = {
      ...m,
      transitionStatus: d
    };
  Ho({
    batch: !0,
    enabled: !l,
    open: l,
    ref: h,
    onComplete() {
      l || p(!1);
    }
  });
  const x = {
      ...ZS(m),
      ...jo
    },
    v = c || u,
    w = et("span", t, {
      ref: [r, h],
      state: f,
      stateAttributesMapping: x,
      props: s
    });
  return v ? w : null;
}, "CheckboxIndicator"));
Tr();
var H8 = 24;
function z8(e) {
  return LI("svg", {
    fill: "none",
    height: "1em",
    viewBox: "0 0 24 24",
    width: "1em",
    xmlns: "http://www.w3.org/2000/svg",
    ...e,
    children: LI("path", {
      d: "M6.5 12.5L10.5 16.5L17.5 8",
      pathLength: H8,
      stroke: "currentColor",
      strokeDasharray: H8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: 3
    })
  });
}
a(z8, "CheckmarkThick");
var Soe = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    magenta: "bg-magenta-500",
    neutral: "bg-neutral-600",
    orange: "bg-orange-500",
    plum: "bg-plum-500",
    primary: "bg-btn-primary",
    purple: "bg-purple-500",
    red: "bg-red-500",
    teal: "bg-teal-500",
    yellow: "bg-yellow-500"
  },
  Coe = {
    blue: "text-white",
    green: "text-neutral-1100",
    magenta: "text-white",
    neutral: "text-white",
    orange: "text-neutral-1100",
    plum: "text-white",
    primary: "text-inverted",
    purple: "text-white",
    red: "text-white",
    teal: "text-neutral-1100",
    yellow: "text-neutral-1100"
  },
  Eoe = {
    md: "size-5",
    sm: "size-4"
  },
  koe = {
    md: "[&_svg]:size-5",
    sm: "[&_svg]:size-4"
  };