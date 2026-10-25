var TQ = N({
    "index.parts.mjs"() {
      ZZ(), QZ(), JZ(), oQ(), nQ(), aQ(), iQ(), cQ(), sQ(), mQ(), lQ(), uQ(), dQ(), pQ(), fQ(), hQ(), xQ(), gQ(), vQ(), bQ(), wQ(), yQ(), e3(), SQ(), CQ(), EQ(), FD(), kQ(), IQ();
    }
  }),
  RQ = N({
    "index.mjs"() {
      TQ();
    }
  });
function Lw(e) {
  return $k("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-close-sm",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: $k("path", {
      d: "M17.7 7.7 13.42 12l4.3 4.3-1.42 1.4-4.3-4.28-4.3 4.3-1.4-1.42 4.28-4.3-4.3-4.3L7.7 6.3l4.3 4.28 4.3-4.3z"
    })
  });
}
var AQ = N({
  "icon-close-sm.js"() {
    a(Lw, "IconCloseSm");
  }
});
function Mt(e) {
  return Ot(Lt.Root, {
    ...e
  });
}
function U3({
  className: e,
  error: t,
  focusEffect: r,
  pill: o,
  size: n,
  variant: i,
  ...c
}) {
  return Ot(Lt.InputGroup, {
    "data-slot": "xds-combobox-input-group",
    ...c,
    className: _e(rL({
      error: t,
      focusEffect: r,
      pill: o,
      size: n,
      variant: i
    }), "[&>svg]:text-tertiary [&>svg]:size-[18px] [&>svg]:shrink-0", e)
  });
}
function j3({
  className: e,
  ...t
}) {
  return Ot(Lt.Input, {
    "data-slot": "xds-combobox-input",
    ...t,
    className: _e(iL, e)
  });
}
function H3({
  className: e,
  ...t
}) {
  return Ot(Lt.Chips, {
    "data-slot": "xds-combobox-chips",
    ...t,
    className: _e("flex min-w-0 flex-1 flex-wrap items-center gap-1.5 [&>input]:min-w-16", e)
  });
}
function z3({
  className: e,
  ...t
}) {
  return Ot(Lt.Chip, {
    "data-slot": "xds-combobox-chip",
    ...t,
    className: _e("bg-secondary text-primary text-subtext2 inline-flex h-6 shrink-0 cursor-default items-center gap-1 rounded-sm ps-2 pe-1 font-medium outline-hidden focus-visible:bg-(--x-hover-subtle) data-highlighted:bg-(--x-hover-subtle)", e)
  });
}
function G3({
  className: e,
  ...t
}) {
  return Ot(Lt.ChipRemove, {
    "data-slot": "xds-combobox-chip-remove",
    ...t,
    className: _e("text-tertiary hover:text-primary flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full outline-hidden [&_svg]:size-3", e),
    children: Ot(Lw, {})
  });
}
function K3({
  className: e,
  ...t
}) {
  return Ot(Lt.Clear, {
    "data-slot": "xds-combobox-clear",
    ...t,
    className: _e(Fw, e),
    children: Ot(Lw, {})
  });
}
function W3({
  className: e,
  ...t
}) {
  return Ot(Lt.Trigger, {
    "data-slot": "xds-combobox-chevron",
    ...t,
    className: _e(Fw, "transition-transform data-[popup-open]:rotate-180", e),
    children: Ot(Dp, {})
  });
}
function $3({
  children: e,
  className: t,
  focusEffect: r,
  placeholder: o,
  size: n,
  variant: i,
  ...c
}) {
  return Yk(Lt.Trigger, {
    "data-slot": "xds-combobox-trigger",
    ...c,
    className: _e(oL({
      focusEffect: r,
      size: n,
      variant: i
    }), t),
    children: [e ?? Ot("span", {
      className: "min-w-0 flex-1 truncate text-start",
      children: Ot(Lt.Value, {
        placeholder: Ot("span", {
          className: "text-tertiary",
          children: o
        })
      })
    }), Ot(Lt.Icon, {
      className: "text-tertiary shrink-0 [&_svg]:size-[18px]",
      children: Ot(Dp, {})
    })]
  });
}
function Y3({
  align: e = "start",
  alignOffset: t,
  children: r,
  className: o,
  collisionBoundary: n,
  container: i,
  positionMethod: c,
  positionerClassName: s,
  side: m,
  sideOffset: l = 8,
  ...u
}) {
  return Ot(Lt.Portal, {
    ...(i ? {
      container: i
    } : {}),
    children: Ot(Lt.Positioner, {
      align: e,
      alignOffset: t,
      collisionBoundary: n,
      positionMethod: c,
      side: m,
      className: _e("z-50 outline-hidden", s),
      sideOffset: l,
      children: Ot(Lt.Popup, {
        "data-slot": "xds-combobox-content",
        ...u,
        className: _e(nL(), o),
        children: r
      })
    })
  });
}
function X3({
  className: e,
  ref: t,
  ...r
}) {
  const o = cs(t, ab());
  return Ot(Lt.List, {
    "data-slot": "xds-combobox-list",
    ...r,
    ref: o,
    className: _e("scrollbar-hide min-h-0 flex-1 overflow-y-auto p-1 empty:hidden", e)
  });
}
function q3({
  children: e,
  className: t,
  icon: r,
  ...o
}) {
  return Yk(Lt.Item, {
    "data-slot": "xds-combobox-item",
    ...o,
    className: _e(aL(), t),
    children: [r ? Ot("span", {
      className: "shrink-0 [&_svg]:size-5",
      children: r
    }) : null, Ot("span", {
      className: "min-w-0 flex-1 truncate",
      children: e
    }), Ot(Lt.ItemIndicator, {
      className: "text-primary shrink-0 [&_svg]:size-5",
      children: Ot(nw, {})
    })]
  });
}
function Z3(e) {
  return Ot(Lt.Group, {
    "data-slot": "xds-combobox-group",
    ...e
  });
}
function Q3({
  className: e,
  ...t
}) {
  return Ot(Lt.GroupLabel, {
    "data-slot": "xds-combobox-group-label",
    ...t,
    className: _e("text-secondary text-subtext2 px-3 py-1.5 font-medium", e)
  });
}
function J3({
  className: e,
  ...t
}) {
  return Ot(Lt.Separator, {
    "data-slot": "xds-combobox-separator",
    ...t,
    className: _e("border-normal mx-3 my-1 border-t-[0.5px]", e)
  });
}
function eL({
  className: e,
  ...t
}) {
  return Ot(Lt.Empty, {
    "data-slot": "xds-combobox-empty",
    ...t,
    className: _e("text-secondary text-subtext1 px-4 py-3 empty:hidden", e)
  });
}
function tL({
  className: e,
  ...t
}) {
  return Ot(Lt.Status, {
    "data-slot": "xds-combobox-status",
    ...t,
    className: _e("text-secondary text-subtext2 px-4 py-2 empty:hidden", e)
  });
}
var rL,
  oL,
  nL,
  aL,
  Fw,
  iL,
  PQ = N({
    "combobox.js"() {
      "use client";

      RQ(), jn(), nb(), Tr(), mb(), AD(), PD(), AQ(), rL = Or(["flex w-full cursor-text items-center gap-2 border text-primary", "max-sm:text-[length:max(16px,calc(16/var(--x-root-font-size,16)*1rem))]", "pointer-coarse:text-[length:max(16px,calc(16/var(--x-root-font-size,16)*1rem))]", "transition-[color,border-color,box-shadow,background-color] duration-200 ease-out", "hover:border-active", "has-disabled:pointer-events-none has-disabled:opacity-50 has-disabled:hover:border-normal"], {
        variants: {
          variant: {
            outline: "border-normal bg-transparent",
            filled: "border-transparent bg-inputs"
          },
          size: {
            sm: "min-h-9 px-3 py-1 text-subtext1",
            md: "min-h-10 px-4 py-1.5 text-body",
            "md-lg": "min-h-[43px] px-4 py-1.5 text-body",
            lg: "min-h-12 px-4 py-2 text-body"
          },
          focusEffect: {
            border: "focus-within:border-active data-[popup-open]:border-active",
            ring: "shadow-[0_0_0_0_transparent] focus-within:shadow-focus data-[popup-open]:shadow-focus"
          },
          error: {
            true: "border-destructive hover:border-destructive focus-within:border-destructive data-[popup-open]:border-destructive"
          },
          pill: {
            true: "rounded-full",
            false: "rounded-sm"
          }
        },
        defaultVariants: {
          variant: "outline",
          size: "md",
          focusEffect: "border",
          pill: !1
        }
      }), oL = Or(["flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm border text-primary outline-hidden", "transition-[color,border-color,box-shadow,background-color] duration-200 ease-out", "hover:border-active", "disabled:pointer-events-none disabled:opacity-50"], {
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
            border: "focus-visible:border-active data-[popup-open]:border-active",
            ring: "shadow-[0_0_0_0_transparent] focus-visible:shadow-focus data-[popup-open]:shadow-focus"
          }
        },
        defaultVariants: {
          variant: "outline",
          size: "md",
          focusEffect: "border"
        }
      }), nL = Or(["bg-modal border-normal relative flex max-h-(--available-height) w-(--anchor-width) min-w-[var(--anchor-width)] flex-col overflow-hidden rounded-md border-[0.5px] shadow-lg", "origin-[var(--transform-origin)] transform-gpu outline-hidden", "data-[starting-style]:scale-95 data-[starting-style]:opacity-0", "data-[ending-style]:scale-95 data-[ending-style]:opacity-0", "transition-[opacity,scale] duration-150 ease-out"]), aL = Or(["text-primary relative flex cursor-pointer items-center gap-3 rounded-md px-3 py-[10px] text-body font-medium outline-hidden transition-[background-color] duration-150 ease-out data-highlighted:bg-(--x-hover-subtle)", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"]), Fw = "text-tertiary hover:text-primary flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full outline-hidden transition-colors focus-visible:text-primary disabled:pointer-events-none [&_svg]:size-[18px]", iL = "placeholder:text-tertiary min-w-0 flex-1 border-0 bg-transparent p-0 text-inherit outline-hidden", a(Mt, "Combobox"), a(U3, "ComboboxInputGroup"), a(j3, "ComboboxInput"), a(H3, "ComboboxChips"), a(z3, "ComboboxChip"), a(G3, "ComboboxChipRemove"), a(K3, "ComboboxClear"), a(W3, "ComboboxChevron"), a($3, "ComboboxTrigger"), a(Y3, "ComboboxContent"), a(X3, "ComboboxList"), a(q3, "ComboboxItem"), a(Z3, "ComboboxGroup"), a(Q3, "ComboboxGroupLabel"), a(J3, "ComboboxSeparator"), a(eL, "ComboboxEmpty"), a(tL, "ComboboxStatus"), Mt.InputGroup = U3, Mt.Input = j3, Mt.Chips = H3, Mt.Chip = z3, Mt.ChipRemove = G3, Mt.Clear = K3, Mt.Chevron = W3, Mt.Trigger = $3, Mt.Content = Y3, Mt.List = X3, Mt.Item = q3, Mt.Group = Z3, Mt.GroupLabel = Q3, Mt.Separator = J3, Mt.Empty = eL, Mt.Status = tL, Mt.Collection = Lt.Collection, Mt.Value = Lt.Value, Mt.Row = Lt.Row, Mt.useFilter = Lt.useFilter, Mt.useFilteredItems = Lt.useFilteredItems, Mt.createItems = Lt.createItems;
    }
  }),
  cL = {};
Yr(cL, {
  AddressTypeahead: () => mL
});
function sL(e, t) {
  return `${e}\0${t}`;
}
function mL({
  id: e,
  "aria-describedby": t,
  autoComplete: r,
  country: o,
  disabled: n,
  helperText: i,
  invalid: c,
  onBlur: s,
  onInputChange: m,
  onPick: l,
  onManualEntry: u,
  placeholder: d,
  portalScope: p,
  size: h,
  suggestions: f,
  value: g
}) {
  const {
      t: x
    } = mt(),
    {
      locale: v
    } = jt(),
    [w, y] = Lu(void 0),
    [b, C] = Lu(!1),
    [I, E] = Lu(!1),
    S = um(void 0),
    T = um(0),
    k = um(new Set()),
    A = um(void 0),
    M = um(null),
    [R, _] = Lu(void 0),
    B = `${e}-helper`,
    G = g.trim(),
    j = o !== "" && G.length >= lL && G !== R,
    L = sL(o, G),
    K = w?.key === L;
  let V = "idle";
  j && (V = K ? w.status : "searching");
  const W = j && w?.status === "idle" ? w.rows : [];
  Xk(() => {
    if (!j || K) return;
    const me = setTimeout(() => {
      S.current === void 0 && (S.current = crypto.randomUUID());
      const X = new AbortController(),
        Le = k.current;
      Le.add(X), T.current += 1;
      const we = T.current;
      function Pe(Q, he) {
        Le.delete(X), !X.signal.aborted && y(Te => Te !== void 0 && Te.sequence > we ? Te : {
          key: L,
          sequence: we,
          status: Q,
          rows: he
        });
      }
      a(Pe, "settle"), f.suggest({
        input: G,
        regionCode: o,
        languageCode: v,
        sessionToken: S.current,
        signal: X.signal
      }).then(Q => Pe("idle", Q), () => Pe("failed", []));
    }, uL);
    return () => clearTimeout(me);
  }, [K, o, L, v, G, j, f]), Xk(() => {
    const me = k.current;
    return () => {
      for (const X of me) X.abort();
      A.current?.abort();
    };
  }, []);
  function ee(me) {
    if (me === Vw) {
      u();
      return;
    }
    A.current?.abort();
    for (const we of k.current) we.abort();
    k.current.clear();
    const X = new AbortController();
    A.current = X;
    const Le = S.current ?? crypto.randomUUID();
    S.current = void 0, E(!0), f.resolve({
      id: me.id,
      languageCode: v,
      sessionToken: Le,
      signal: X.signal
    }).then(we => {
      X.signal.aborted || (E(!1), _((we.addressLines?.[0] ?? "").trim()), l(we));
    }, () => {
      X.signal.aborted || (E(!1), _(me.mainText.trim()), m(me.mainText, void 0), u());
    });
  }
  a(ee, "pick");
  const Z = b && j && (W.length > 0 || V === "idle"),
    z = I || V === "searching";
  function ne(me) {
    const {
      relatedTarget: X
    } = me;
    X !== null && M.current?.contains(X) || s();
  }
  a(ne, "handleBlur");
  const pe = f.attribution === null ? null : ua("span", {
    translate: "no",
    className: "block px-4 pt-1 pb-2 text-end text-[12px] leading-4 font-normal text-[#5e5e5e] dark:text-white",
    children: f.attribution
  });
  return dm("div", {
    className: "flex min-w-0 flex-col gap-1.5",
    children: [dm(Mt, {
      disabled: n,
      filter: null,
      isItemEqualToValue: a((me, X) => me.id === X.id, "isItemEqualToValue"),
      itemToStringLabel: a(me => me.mainText, "itemToStringLabel"),
      inputValue: g,
      onInputValueChange: a((me, X) => {
        X.reason === "input-change" && m(me, X.event);
      }, "onInputValueChange"),
      open: Z,
      onOpenChange: C,
      openOnInputClick: !1,
      value: null,
      onValueChange: a(me => {
        me !== null && ee(me);
      }, "onValueChange"),
      children: [ua("div", {
        className: "bg-primary rounded-sm",
        children: ua(Mt.InputGroup, {
          error: c || void 0,
          size: h,
          children: ua(Mt.Input, {
            id: e,
            "aria-busy": z || void 0,
            "aria-describedby": i === void 0 ? t : B,
            "aria-invalid": c || void 0,
            "aria-required": !0,
            autoComplete: r,
            name: "addressLine1",
            placeholder: d,
            onBlur: ne
          })
        })
      }), dm(Mt.Content, {
        ref: M,
        className: "x-commerce",
        "data-theme": p?.theme,
        container: globalThis.document?.body ?? null,
        side: "bottom",
        style: {
          fontFamily: p?.fontFamily
        },
        children: [ua(Mt.Empty, {
          children: W.length === 0 ? x("No matching address") : null
        }), dm(Mt.List, {
          children: [W.map(me => dm(Mt.Item, {
            value: me,
            children: [ua("span", {
              className: "block truncate",
              children: me.mainText
            }), me.secondaryText === "" ? null : ua("span", {
              className: "text-secondary text-subtext2 block truncate",
              children: me.secondaryText
            })]
          }, me.id)), ua(Mt.Item, {
            value: Vw,
            children: x("Enter address manually")
          })]
        }), pe]
      })]
    }), i === void 0 ? null : ua(ft, {
      as: "p",
      id: B,
      size: "subtext2",
      color: "destructive",
      children: i
    })]
  });
}
var lL,
  uL,
  Vw,
  NQ = N({
    "address-typeahead.js"() {
      "use client";

      xr(), fo(), Hn(), PQ(), lL = 3, uL = 120, Vw = {
        id: "manual",
        mainText: "",
        secondaryText: ""
      }, a(sL, "queryKey"), a(mL, "AddressTypeahead");
    }
  });
Uo();
var Hp = 1e6,
  dL = new Map();
function vs(e) {
  const t = dL.get(e);
  if (t !== void 0) return t;
  const r = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: e
  }).resolvedOptions().maximumFractionDigits ?? 2;
  return dL.set(e, r), r;
}
a(vs, "currencyFractionDigits");
function Wi(e, t) {
  return {
    currencyCode: t,
    unitMicros: Math.round(e * Hp)
  };
}
a(Wi, "moneyFromUnits");
function zp(e, t) {
  if (!Number.isInteger(e)) throw new RangeError(`Minor units must be an integer, got ${e}`);
  const r = e * (Hp / 10 ** vs(t));
  if (!Number.isSafeInteger(r)) throw new RangeError(`${e} minor units of ${t} exceed the safe integer range in micros`);
  return {
    currencyCode: t,
    unitMicros: r
  };
}
a(zp, "moneyFromMinorUnits");
function Gp(e) {
  const t = Hp / 10 ** vs(e.currencyCode);
  return Math.round(e.unitMicros / t);
}
a(Gp, "moneyToMinorUnits");
function ai(e, t) {
  return e.currencyCode === t.currencyCode && e.unitMicros === t.unitMicros;
}
a(ai, "moneyEqual");
function mo(e, t, {
  trailingZeroDisplay: r = "auto",
  wholeUnits: o,
  minorUnits: n
} = {}) {
  const i = o === void 0 ? {
    trailingZeroDisplay: r,
    roundingMode: n
  } : {
    maximumFractionDigits: 0,
    roundingMode: o
  };
  return new Intl.NumberFormat(t, {
    style: "currency",
    currency: e.currencyCode,
    ...i
  }).format(e.unitMicros / Hp);
}
a(mo, "formatMoneyAmount");
var MQ = {
    setTimeout: a((e, t) => setTimeout(e, t), "setTimeout"),
    clearTimeout: a(e => clearTimeout(e), "clearTimeout"),
    setInterval: a((e, t) => setInterval(e, t), "setInterval"),
    clearInterval: a(e => clearInterval(e), "clearInterval")
  },
  _Q = class {
    static {
      a(this, "TimeoutManager");
    }
    #e = MQ;
    #t = !1;
    setTimeoutProvider(e) {
      this.#e = e;
    }
    setTimeout(e, t) {
      return this.#e.setTimeout(e, t);
    }
    clearTimeout(e) {
      this.#e.clearTimeout(e);
    }
    setInterval(e, t) {
      return this.#e.setInterval(e, t);
    }
    clearInterval(e) {
      this.#e.clearInterval(e);
    }
  },
  $i = new _Q();
function pL(e) {
  setTimeout(e, 0);
}
a(pL, "systemSetTimeoutZero");
var OQ = typeof window > "u" || "Deno" in globalThis;
function Ar() {}
a(Ar, "noop");
function fL(e, t) {
  return typeof e == "function" ? e(t) : e;
}
a(fL, "functionalUpdate");
function Bw(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
a(Bw, "isValidTimeout");
function Uw(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
a(Uw, "timeUntilStale");
function qt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
a(qt, "resolveQueryValue");
function jw(e, t) {
  const {
    type: r = "all",
    exact: o,
    fetchStatus: n,
    predicate: i,
    queryKey: c,
    stale: s
  } = e;
  if (c) {
    if (o) {
      if (t.queryHash !== Kp(c, t.options)) return !1;
    } else if (!Xi(t.queryKey, c)) return !1;
  }
  if (r !== "all") {
    const m = t.isActive();
    if (r === "active" && !m || r === "inactive" && m) return !1;
  }
  return !(typeof s == "boolean" && t.isStale() !== s || n && n !== t.state.fetchStatus || i && !i(t));
}
a(jw, "matchQuery");
function Hw(e, t) {
  const {
    exact: r,
    status: o,
    predicate: n,
    mutationKey: i
  } = e;
  if (i) {
    if (!t.options.mutationKey) return !1;
    if (r) {
      if (Yi(t.options.mutationKey) !== Yi(i)) return !1;
    } else if (!Xi(t.options.mutationKey, i)) return !1;
  }
  return !(o && t.state.status !== o || n && !n(t));
}
a(Hw, "matchMutation");
function Kp(e, t) {
  return (t?.queryKeyHashFn || Yi)(e);
}
a(Kp, "hashQueryKeyByOptions");
function Yi(e) {
  return JSON.stringify(e, (t, r) => $p(r) ? Object.keys(r).sort().reduce((o, n) => (o[n] = r[n], o), {}) : r);
}
a(Yi, "hashKey");
function Xi(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (e && t && typeof e == "object" && typeof t == "object") {
    if (Array.isArray(e) && Array.isArray(t)) {
      if (t.length > e.length) return !1;
      for (let o = 0; o < t.length; o++) if (!Xi(e[o], t[o])) return !1;
      return !0;
    }
    const r = Object.keys(t);
    for (const o of r) if (!Xi(e[o], t[o])) return !1;
    return !0;
  }
  return !1;
}
a(Xi, "partialMatchKey");
var DQ = Object.prototype.hasOwnProperty;
function zw(e, t, r = 0) {
  if (e === t) return e;
  if (r > 500) return t;
  const o = Gw(e) && Gw(t);
  if (!o && !($p(e) && $p(t))) return t;
  const n = (o ? e : Object.keys(e)).length,
    i = o ? t : Object.keys(t),
    c = i.length,
    s = o ? new Array(c) : {};
  let m = 0;
  for (let l = 0; l < c; l++) {
    const u = o ? l : i[l],
      d = e[u],
      p = t[u];
    if (d === p) {
      s[u] = d, (o ? l < n : DQ.call(e, u)) && m++;
      continue;
    }
    if (d === null || p === null || typeof d != "object" || typeof p != "object") {
      s[u] = p;
      continue;
    }
    const h = zw(d, p, r + 1);
    s[u] = h, h === d && m++;
  }
  return n === c && m === n ? e : s;
}
a(zw, "replaceEqualDeep");
function Wp(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const r in e) if (e[r] !== t[r]) return !1;
  return !0;
}
a(Wp, "shallowEqualObjects");
function Gw(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
a(Gw, "isPlainArray");
function $p(e) {
  if (!Kw(e)) return !1;
  const t = Object.getPrototypeOf(e),
    r = t?.constructor;
  if (r === void 0) return !0;
  if (typeof r != "function") return !1;
  const o = r.prototype;
  return !(!Kw(o) || !o.hasOwnProperty("isPrototypeOf") || t !== Object.prototype);
}
a($p, "isPlainObject");
function Kw(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
a(Kw, "hasObjectPrototype");
function hL(e) {
  return new Promise(t => {
    $i.setTimeout(t, e);
  });
}
a(hL, "sleep");
function Yp(e, t, r) {
  return typeof r.structuralSharing == "function" ? r.structuralSharing(e, t) : r.structuralSharing !== !1 ? zw(e, t) : t;
}
a(Yp, "replaceData");
function xL(e, t, r = 0) {
  const o = [...e, t];
  return r && o.length > r ? o.slice(1) : o;
}
a(xL, "addToEnd");
function gL(e, t, r = 0) {
  const o = [t, ...e];
  return r && o.length > r ? o.slice(0, -1) : o;
}
a(gL, "addToStart");
var Ww = Symbol();
function $w(e, t) {
  return !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === Ww ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
a($w, "ensureQueryFn");
function vL(e, t, r) {
  let o = !1,
    n;
  return Object.defineProperty(e, "signal", {
    enumerable: !0,
    get: a(() => (n ??= t(), o || (o = !0, n.aborted ? r() : n.addEventListener("abort", r, {
      once: !0
    })), n), "get")
  }), e;
}
a(vL, "addConsumeAwareSignal");
var LQ = a(() => OQ, "isServerFn"),
  Yw = a(() => LQ(), "isServer"),
  Il = class {
    static {
      a(this, "Subscribable");
    }
    constructor() {
      this.listeners = new Set(), this.subscribe = this.subscribe.bind(this);
    }
    subscribe(e) {
      return this.listeners.add(e), this.onSubscribe(), () => {
        this.listeners.delete(e), this.onUnsubscribe();
      };
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  FQ = class extends Il {
    static {
      a(this, "FocusManager");
    }
    #e;
    #t;
    #r;
    constructor() {
      super(), this.#r = e => {
        if (typeof window < "u" && window.addEventListener) {
          const t = a(() => e(), "listener");
          return window.addEventListener("visibilitychange", t, !1), () => {
            window.removeEventListener("visibilitychange", t);
          };
        }
      };
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#r);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), this.#t = void 0);
    }
    setEventListener(e) {
      this.#r = e, this.#t?.(), this.#t = e(t => {
        typeof t == "boolean" ? this.setFocused(t) : this.onFocus();
      });
    }
    setFocused(e) {
      this.#e !== e && (this.#e = e, this.onFocus());
    }
    onFocus() {
      const e = this.isFocused();
      this.listeners.forEach(t => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == "boolean" ? this.#e : globalThis.document?.visibilityState !== "hidden";
    }
  },
  Xw = new FQ();
function bL(e) {
  let t;
  if (e.then(r => (t = r, r), Ar)?.catch?.(Ar), t !== void 0) return {
    data: t
  };
}
a(bL, "tryResolveSync");
function wL(e) {
  return {
    mutationKey: e.options.mutationKey,
    state: e.state,
    ...(e.options.scope && {
      scope: e.options.scope
    }),
    ...(e.meta && {
      meta: e.meta
    })
  };
}
a(wL, "dehydrateMutation");
function yL(e, t, r) {
  const o = e.promise?.then(t).catch(n => r?.(n) === !1 ? Promise.reject(n) : Promise.reject(new Error("redacted")));
  return o?.catch(Ar), o;
}
a(yL, "dehydratePromise");
function SL(e, t, r) {
  return {
    dehydratedAt: Date.now(),
    state: {
      ...e.state,
      ...(e.state.data !== void 0 && {
        data: t ? t(e.state.data) : e.state.data
      })
    },
    queryKey: e.queryKey,
    queryHash: e.queryHash,
    ...(e.state.status === "pending" && {
      promise: yL(e, t, r)
    }),
    ...(e.meta && {
      meta: e.meta
    }),
    ...(e.queryType && {
      queryType: e.queryType
    })
  };
}
a(SL, "dehydrateQuery");
function CL(e) {
  return e.state.isPaused;
}
a(CL, "defaultShouldDehydrateMutation");
function qw(e) {
  return e.state.status === "success";
}
a(qw, "defaultShouldDehydrateQuery");
function EL(e, t = {}) {
  const r = t.shouldDehydrateMutation ?? e.getDefaultOptions().dehydrate?.shouldDehydrateMutation ?? CL,
    o = e.getMutationCache().getAll().flatMap(s => r(s) ? [wL(s)] : []),
    n = t.shouldDehydrateQuery ?? e.getDefaultOptions().dehydrate?.shouldDehydrateQuery ?? qw,
    i = t.shouldRedactErrors ?? e.getDefaultOptions().dehydrate?.shouldRedactErrors,
    c = t.serializeData ?? e.getDefaultOptions().dehydrate?.serializeData;
  return {
    mutations: o,
    queries: e.getQueryCache().getAll().flatMap(s => n(s) ? [SL(s, c, i)] : [])
  };
}
a(EL, "dehydrate");
function kL(e, t, r) {
  const o = e.getMutationCache(),
    n = e.getQueryCache(),
    i = r?.defaultOptions?.deserializeData ?? e.getDefaultOptions().hydrate?.deserializeData;
  t.mutations?.forEach(({
    state: c,
    ...s
  }) => {
    o.build(e, {
      ...e.getDefaultOptions().hydrate?.mutations,
      ...r?.defaultOptions?.mutations,
      ...s
    }, c);
  }), t.queries?.forEach(({
    queryKey: c,
    state: s,
    queryHash: m,
    meta: l,
    promise: u,
    dehydratedAt: d,
    queryType: p
  }) => {
    const h = u ? bL(u) : void 0,
      f = s.data === void 0 ? h?.data : s.data,
      g = f === void 0 ? f : i ? i(f) : f;
    let x = n.get(m);
    const v = x?.state.status === "pending",
      w = x?.state.fetchStatus === "fetching";
    if (x) {
      const y = h && d > x.state.dataUpdatedAt;
      if (s.dataUpdatedAt > x.state.dataUpdatedAt || y) {
        const {
          fetchStatus: b,
          ...C
        } = s;
        x.setState({
          ...C,
          data: g,
          ...(s.status === "pending" && g !== void 0 && {
            status: "success",
            dataUpdatedAt: d,
            ...(!w && {
              fetchStatus: "idle"
            })
          })
        });
      }
    } else x = n.build(e, {
      ...e.getDefaultOptions().hydrate?.queries,
      ...r?.defaultOptions?.queries,
      queryKey: c,
      queryHash: m,
      meta: l,
      _type: p
    }, {
      ...s,
      data: g,
      fetchStatus: "idle",
      status: s.status === "pending" && g !== void 0 ? "success" : s.status,
      ...(s.status === "pending" && g !== void 0 && {
        dataUpdatedAt: d
      })
    });
    u && !h && !v && !w && d > x.state.dataUpdatedAt && x.fetch(void 0, {
      initialPromise: Promise.resolve(u).then(i)
    }).catch(Ar);
  });
}
a(kL, "hydrate");
var VQ = pL;
function IL() {
  let e = [],
    t = 0,
    r = a(s => {
      s();
    }, "notifyFn"),
    o = a(s => {
      s();
    }, "batchNotifyFn"),
    n = VQ;
  const i = a(s => {
      t ? e.push(s) : n(() => {
        r(s);
      });
    }, "schedule"),
    c = a(() => {
      const s = e;
      e = [], s.length && n(() => {
        o(() => {
          s.forEach(m => {
            r(m);
          });
        });
      });
    }, "flush");
  return {
    batch: a(s => {
      let m;
      t++;
      try {
        m = s();
      } finally {
        t--, t || c();
      }
      return m;
    }, "batch"),
    batchCalls: a(s => (...m) => {
      i(() => {
        s(...m);
      });
    }, "batchCalls"),
    schedule: i,
    setNotifyFunction: a(s => {
      r = s;
    }, "setNotifyFunction"),
    setBatchNotifyFunction: a(s => {
      o = s;
    }, "setBatchNotifyFunction"),
    setScheduler: a(s => {
      n = s;
    }, "setScheduler")
  };
}
a(IL, "createNotifyManager");
var Zr = IL(),
  BQ = class extends Il {
    static {
      a(this, "OnlineManager");
    }
    #e = !0;
    #t;
    #r;
    constructor() {
      super(), this.#r = e => {
        if (typeof window < "u" && window.addEventListener) {
          const t = a(() => e(!0), "onlineListener"),
            r = a(() => e(!1), "offlineListener");
          return window.addEventListener("online", t, !1), window.addEventListener("offline", r, !1), () => {
            window.removeEventListener("online", t), window.removeEventListener("offline", r);
          };
        }
      };
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#r);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), this.#t = void 0);
    }
    setEventListener(e) {
      this.#r = e, this.#t?.(), this.#t = e(this.setOnline.bind(this));
    }
    setOnline(e) {
      this.#e !== e && (this.#e = e, this.listeners.forEach(t => {
        t(e);
      }));
    }
    isOnline() {
      return this.#e;
    }
  },
  Xp = new BQ();
function TL(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
a(TL, "defaultRetryDelay");
function Zw(e) {
  return (e ?? "online") === "online" ? Xp.isOnline() : !0;
}
a(Zw, "canFetch");
var Qw = class extends Error {
  static {
    a(this, "CancelledError");
  }
  constructor(e) {
    super("CancelledError"), this.revert = e?.revert, this.silent = e?.silent;
  }
};
function Jw(e) {
  let t = !1,
    r = 0,
    o,
    n = "pending",
    i,
    c;
  const s = new Promise((w, y) => {
    i = w, c = y;
  });
  s.catch(Ar);
  const m = a(() => n !== "pending", "isResolved"),
    l = a(w => {
      if (!m()) {
        const y = new Qw(w);
        g(y), e.onCancel?.(y);
      }
    }, "cancel"),
    u = a(() => {
      t = !0;
    }, "cancelRetry"),
    d = a(() => {
      t = !1;
    }, "continueRetry"),
    p = a(() => Xw.isFocused() && (e.networkMode === "always" || Xp.isOnline()) && e.canRun(), "canContinue"),
    h = a(() => Zw(e.networkMode) && e.canRun(), "canStart"),
    f = a(w => {
      m() || (o?.(), n = "resolved", i(w));
    }, "resolve"),
    g = a(w => {
      m() || (o?.(), n = "rejected", c(w));
    }, "reject"),
    x = a(() => new Promise(w => {
      o = a(y => {
        (m() || p()) && w(y);
      }, "continueFn"), e.onPause?.();
    }).then(() => {
      o = void 0, m() || e.onContinue?.();
    }), "pause"),
    v = a(() => {
      if (m()) return;
      let w;
      const y = r === 0 ? e.initialPromise : void 0;
      try {
        w = y ?? e.fn();
      } catch (b) {
        w = Promise.reject(b);
      }
      Promise.resolve(w).then(f).catch(b => {
        if (m()) return;
        const C = e.retry ?? (Yw() ? 0 : 3),
          I = e.retryDelay ?? TL,
          E = typeof I == "function" ? I(r, b) : I,
          S = C === !0 || typeof C == "number" && r < C || typeof C == "function" && C(r, b);
        if (t || !S) {
          g(b);
          return;
        }
        r++, e.onFail?.(r, b), hL(E).then(() => p() ? void 0 : x()).then(() => {
          t ? g(b) : v();
        });
      });
    }, "run");
  return {
    promise: s,
    status: a(() => n, "status"),
    cancel: l,
    continue: a(() => (o?.(), s), "continue"),
    cancelRetry: u,
    continueRetry: d,
    canStart: h,
    start: a(() => (h() ? v() : x().then(v), s), "start")
  };
}
a(Jw, "createRetryer");
var RL = class {
  static {
    a(this, "Removable");
  }
  #e;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout(), Bw(this.gcTime) && (this.#e = $i.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime));
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (Yw() ? 1 / 0 : 3e5));
  }
  clearGcTimeout() {
    this.#e !== void 0 && ($i.clearTimeout(this.#e), this.#e = void 0);
  }
};
function AL(e) {
  return {
    onFetch: a((t, r) => {
      const o = t.options,
        n = t.fetchOptions?.meta?.fetchMore?.direction,
        i = t.state.data?.pages || [],
        c = t.state.data?.pageParams || [];
      let s = {
          pages: [],
          pageParams: []
        },
        m = 0;
      const l = a(async () => {
        let u = !1;
        const d = a(f => {
            vL(f, () => t.signal, () => u = !0);
          }, "addSignalProperty"),
          p = $w(t.options, t.fetchOptions),
          h = a(async (f, g, x) => {
            if (u) return Promise.reject(t.signal.reason);
            if (g == null && f.pages.length) return Promise.resolve(f);
            const w = a(() => {
                const I = {
                  client: t.client,
                  queryKey: t.queryKey,
                  pageParam: g,
                  direction: x ? "backward" : "forward",
                  meta: t.options.meta
                };
                return d(I), I;
              }, "createQueryFnContext")(),
              y = await p(w),
              {
                maxPages: b
              } = t.options,
              C = x ? gL : xL;
            return {
              pages: C(f.pages, y, b),
              pageParams: C(f.pageParams, g, b)
            };
          }, "fetchPage");
        if (n && i.length) {
          const f = n === "backward",
            g = f ? PL : ey,
            x = {
              pages: i,
              pageParams: c
            };
          s = await h(x, g(o, x), f);
        } else {
          const f = e ?? i.length;
          do {
            const g = m === 0 ? c[0] ?? o.initialPageParam : ey(o, s);
            if (m > 0 && g == null) break;
            s = await h(s, g), m++;
          } while (m < f);
        }
        return s;
      }, "fetchFn");
      t.options.persister ? t.fetchFn = () => t.options.persister?.(l, {
        client: t.client,
        queryKey: t.queryKey,
        meta: t.options.meta,
        signal: t.signal
      }, r) : t.fetchFn = l;
    }, "onFetch")
  };
}
a(AL, "infiniteQueryBehavior");
function ey(e, {
  pages: t,
  pageParams: r
}) {
  const o = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[o], t, r[o], r) : void 0;
}
a(ey, "getNextPageParam");
function PL(e, {
  pages: t,
  pageParams: r
}) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, r[0], r) : void 0;
}
a(PL, "getPreviousPageParam");