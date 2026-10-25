function v9({
  onClose: e,
  onSavingChange: t
}) {
  const {
      status: r,
      wallet: o,
      refresh: n
    } = Es(),
    {
      t: i
    } = mt();
  return o !== void 0 ? Qt(b9, {
    wallet: o,
    onClose: e,
    onSavingChange: t
  }) : Dc(HY, {
    children: [Qt(pC, {
      hideClose: !1
    }), Qt(dt.Body, {
      children: r === "error" ? Qt(aa, {
        tone: "danger",
        role: "alert",
        children: Dc("div", {
          className: "flex items-center justify-between gap-3",
          children: [Qt(ft, {
            size: "body",
            children: i("Could not load the credit balance")
          }), Qt(pt, {
            size: "sm",
            variant: "secondary",
            onClick: a(() => {
              n();
            }, "onClick"),
            children: i("Try again")
          })]
        })
      }) : Qt(jr, {
        className: "h-10 w-full",
        "aria-busy": !0
      })
    })]
  });
}
a(v9, "MonthlySpendLimitBody");
function pC({
  hideClose: e
}) {
  const {
    t
  } = mt();
  return Qt(dt.Header, {
    hideClose: e,
    children: Qt(dt.Title, {
      weight: "regular",
      children: t("Monthly spend limit")
    })
  });
}
a(pC, "MonthlySpendLimitHeader");
function b9({
  wallet: e,
  onClose: t,
  onSavingChange: r
}) {
  const {
      state: o,
      actions: n
    } = g9({
      wallet: e,
      onDone: t,
      onSavingChange: r
    }),
    {
      t: i
    } = mt(),
    c = o.saving !== null,
    s = e.availability.kind === "unavailable";
  return Dc("form", {
    className: "x-commerce contents",
    noValidate: !0,
    onSubmit: a(m => {
      m.preventDefault(), n.save();
    }, "onSubmit"),
    children: [Qt(pC, {
      hideClose: c
    }), Dc(dt.Body, {
      className: "flex flex-col gap-4",
      children: [o.failure === null ? null : Qt(aa, {
        tone: "danger",
        role: "alert",
        children: o.failure.code === "PERMISSION_DENIED" ? i("Only a billing admin can manage credits for this account") : i("The request could not be completed")
      }), Qt(w9, {
        state: o,
        actions: n
      })]
    }), Dc(dt.Footer, {
      className: "flex justify-end pt-2",
      children: [o.saved === null ? Qt(pt, {
        variant: "secondary",
        disabled: c,
        onClick: t,
        children: i("Cancel")
      }) : Qt(pt, {
        variant: "secondary",
        disabled: c || s,
        loading: o.saving === "off",
        onClick: a(() => {
          n.removeLimit();
        }, "onClick"),
        children: i("Remove limit")
      }), Qt(pt, {
        render: Qt("button", {
          type: "submit"
        }),
        disabled: c || s,
        loading: o.saving === "limit",
        children: i("Save")
      })]
    })]
  });
}
a(b9, "MonthlySpendLimitForm");
function w9({
  state: e,
  actions: t
}) {
  const {
      t: r
    } = mt(),
    {
      locale: o
    } = jt(),
    n = BY(),
    i = `${n}-issue`,
    c = `${n}-zero`,
    s = e.issue === null ? e.zeroLimit ? c : void 0 : i,
    {
      ref: m,
      onChange: l
    } = Ty({
      value: e.value,
      onValueChange: t.setValue,
      onRefuse: t.refuseInput
    }),
    {
      symbol: u,
      side: d
    } = cf(o, e.currencyCode),
    p = Qt("span", {
      "aria-hidden": !0,
      children: u
    });
  return Dc("div", {
    className: "flex flex-col gap-2",
    children: [Qt(ft, {
      as: "label",
      htmlFor: n,
      size: "subtext1",
      children: r("Set a monthly limit for usage credits")
    }), Qt(cc, {
      ref: m,
      id: n,
      name: "monthlySpendLimit",
      value: e.value,
      inputMode: "decimal",
      autoComplete: "off",
      placeholder: "0",
      disabled: e.saving !== null,
      error: e.issue !== null,
      "aria-describedby": s,
      prefix: d === "start" ? p : void 0,
      suffix: d === "end" ? p : void 0,
      onChange: l
    }), e.issue === null ? null : Qt("p", {
      id: i,
      className: "text-subtext3 text-destructive",
      role: "alert",
      children: y9(e.issue, r, o, e.currencyCode)
    }), e.issue === null && e.zeroLimit ? Qt("p", {
      id: c,
      className: "text-subtext3 text-destructive",
      role: "status",
      children: r("Setting the limit to {zeroAmount} will prevent additional spending", {
        zeroAmount: mo(Wi(0, e.currencyCode), o, {
          trailingZeroDisplay: "stripIfInteger"
        })
      })
    }) : null]
  });
}
a(w9, "MonthlySpendLimitField");
function y9(e, t, r, o) {
  switch (e.code) {
    case "AMOUNT_FORMAT":
      return t(o === "USD" ? "Enter a dollar amount" : "Enter a valid amount");
    case "BELOW_MINIMUM":
      return t("Must be at least {minimumAmount}", {
        minimumAmount: mo(e.limit, r, {
          trailingZeroDisplay: "stripIfInteger"
        })
      });
    default:
      return e;
  }
}
a(y9, "monthlySpendLimitIssueMessage"), xr(), xr(), fo(), Tr(), Hn();
function S9(e) {
  return YI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-chevron-right-sm",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: YI("path", {
      d: "M15.91 12 10 17.91 8.59 16.5l4.5-4.5-4.5-4.5L10 6.09z"
    })
  });
}
a(S9, "IconChevronRightSm");
function C9(e) {
  return XI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-refresh",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: XI("path", {
      d: "M21.45 13A9.5 9.5 0 0 1 5 18.42V21H3v-5.96L2.99 15H9v2H6.41a7.5 7.5 0 0 0 13.02-4zM12 2.5a9.5 9.5 0 0 1 7 3.08V3h2v5.96l.01.04H15V7h2.59a7.5 7.5 0 0 0-13.02 4H2.55A9.5 9.5 0 0 1 12 2.5"
    })
  });
}
a(C9, "IconRefresh"), Tr();
var Hoe = WY(null);
function E9({
  animated: e,
  bleed: t = Koe,
  className: r,
  digits: o,
  duration: n = Goe,
  format: i,
  locales: c,
  ref: s,
  render: m,
  trend: l,
  value: u,
  ...d
}) {
  const p = YY(Hoe),
    h = e ?? p?.animated ?? !0,
    [f, g] = Fn(u),
    [x, v] = Fn(0);
  let w = l ?? p?.trend ?? x;
  if (u !== f) {
    const k = u < f ? -1 : 1;
    w = l ?? p?.trend ?? k, g(u), v(k);
  }
  const y = T9(c, i),
    {
      symbols: b,
      text: C
    } = XY(() => {
      const k = y.formatToParts(u);
      return {
        symbols: k9(k),
        text: k.map(A => A.value).join("")
      };
    }, [y, u]),
    [I] = Fn(u),
    [E] = Fn(() => new Set(b.map(k => k.key))),
    S = h && u !== I,
    T = a(k => S && !E.has(k), "isEntering");
  return lf({
    defaultTagName: "span",
    ref: s,
    render: m,
    props: {
      ...d,
      className: _e("inline-flex", r),
      children: Dx(KY, {
        children: [fa("span", {
          className: "sr-only",
          children: C
        }), Dx("span", {
          "aria-hidden": !0,
          dir: "ltr",
          className: "flex select-none",
          children: [fa("span", {
            className: "invisible w-0",
            children: "0"
          }), b.map(k => k.kind === "digit" ? fa(zoe, {
            animated: h,
            bleed: t,
            digit: k.digit,
            duration: n,
            entering: T(k.key),
            max: o?.[k.place]?.max ?? 9,
            trend: w
          }, k.key) : fa("span", {
            className: _e("whitespace-pre", T(k.key) && "animate-fade-in motion-reduce:animate-none"),
            children: k.text
          }, k.key))]
        })]
      })
    }
  });
}
a(E9, "NumberFlow");
var zoe = $Y(a(function (t) {
  const r = t.entering && t.animated,
    [o, n] = Fn(r),
    [i, c] = Fn(r ? 0 : t.digit),
    [s, m] = Fn(t.digit),
    [l, u] = Fn(() => r ? 1 : 0),
    [d, p] = Fn(r ? 0 : t.digit),
    [h, f] = Fn(t.digit);
  t.digit !== h && (f(t.digit), t.animated ? (c(o ? s : d), m(t.digit), u(b => b + 1), n(!0)) : (p(t.digit), m(t.digit), n(!1))), !t.animated && o && (p(t.digit), m(t.digit), n(!1));
  const g = o && t.animated,
    {
      fade: x,
      y: v
    } = N9({
      duration: t.duration,
      enabled: g,
      from: i,
      max: t.max,
      onComplete() {
        p(t.digit), n(!1);
      },
      rollId: l,
      to: s,
      trend: t.trend
    }),
    w = t.entering ? "animate-fade-in motion-reduce:animate-none" : void 0;
  if (!g) return fa("span", {
    className: w,
    children: t.digit
  });
  const y = {
    "--x-number-flow-fade": x,
    "--x-number-flow-bleed": t.bleed
  };
  return Dx("span", {
    className: _e("relative inline-block h-[1lh]", w),
    children: [fa("span", {
      className: "invisible",
      children: t.digit
    }), fa(Zl.span, {
      className: _e("absolute inset-0 -my-(--x-number-flow-bleed) overflow-clip py-(--x-number-flow-bleed) text-center", "[--x-number-flow-fade-out:calc((1_-_var(--x-number-flow-fade))_*_var(--x-number-flow-bleed))]", "mask-[linear-gradient(to_bottom,transparent_var(--x-number-flow-fade-out),black_var(--x-number-flow-bleed),black_calc(100%_-_var(--x-number-flow-bleed)),transparent_calc(100%_-_var(--x-number-flow-fade-out)))]"),
      style: y,
      children: fa(Zl.span, {
        className: "block",
        style: {
          y: v
        },
        children: A9(t.max)
      })
    })]
  });
}, "NumberFlowDigit"));
function k9(e) {
  let t = 0,
    r = 0;
  for (const c of e) c.type === "integer" ? t += c.value.length : c.type === "group" && (r += 1);
  const o = [];
  let n = 0;
  const i = new Map();
  for (const c of e) if (c.type === "integer" || c.type === "fraction") for (const s of c.value) {
    const m = c.type === "integer",
      l = m ? t -= 1 : n -= 1,
      u = `${m ? "int" : "frac"}:${l}`,
      d = s.charCodeAt(0) - 48;
    d >= 0 && d <= 9 ? o.push({
      kind: "digit",
      key: u,
      digit: d,
      place: l
    }) : o.push({
      kind: "symbol",
      key: `${u}:${s}`,
      text: s
    });
  } else if (c.type === "group") r -= 1, o.push({
    kind: "symbol",
    key: `group:${r}`,
    text: c.value
  });else {
    const s = i.get(c.type) ?? 0;
    i.set(c.type, s + 1), o.push({
      kind: "symbol",
      key: `${c.type}:${s}:${c.value}`,
      text: c.value
    });
  }
  return o;
}
a(k9, "getFlowSymbols");
var I9 = new Map();
function T9(e, t) {
  const r = JSON.stringify([e, t]);
  let o = I9.get(r);
  return o === void 0 && (o = new Intl.NumberFormat(e, t), I9.set(r, o)), o;
}
a(T9, "getFormatter");
function gh(e) {
  return (e + 1) * 2;
}
a(gh, "getStripCellCount");
var R9 = new Map();
function A9(e) {
  let t = R9.get(e);
  return t === void 0 && (t = Array.from({
    length: gh(e)
  }, (r, o) => fa("span", {
    className: "block h-[1lh]",
    children: o % (e + 1)
  }, o)), R9.set(e, t)), t;
}
a(A9, "getStripCells");
var Goe = 350,
  Koe = "0.45em";
function P9(e) {
  return {
    type: "spring",
    visualDuration: e / 1e3,
    bounce: .18
  };
}
a(P9, "getRollTransition");
function sc(e, t) {
  return `${-e * 100 / gh(t)}%`;
}
a(sc, "getStripOffset");
function N9({
  duration: e,
  enabled: t,
  from: r,
  max: o,
  onComplete: n,
  rollId: i,
  to: c,
  trend: s
}) {
  const m = RS(),
    l = ih(sc(r, o)),
    u = ih(0),
    d = ZI(n),
    p = ZI(s);
  return qI(() => {
    d.current = n, p.current = s;
  }, [n, s]), qI(() => {
    if (!t || i === 0) return;
    if (m || r === c) {
      l.set(sc(c, o)), u.set(0), d.current();
      return;
    }
    const f = o + 1,
      g = gh(o);
    let x = -Number.parseFloat(l.get()) * g / 100;
    Number.isFinite(x) || (x = r, l.set(sc(r, o)));
    let v = p.current >= 0 ? c + f * Math.ceil((x - c) / f) : c + f * Math.floor((x - c) / f);
    if (v >= g || v < 0) {
      const b = v < 0 ? f : -f;
      x += b, v += b, l.set(sc(x, o));
    }
    const w = NU(l, sc(v, o), {
        ...P9(e),
        onComplete() {
          l.set(sc(c, o)), d.current();
        }
      }),
      y = NU(u, [null, 1, 1, 0], {
        duration: e / 1e3,
        ease: "easeOut",
        times: [0, .12, .68, 1]
      });
    return () => {
      w.stop(), y.stop();
    };
  }, [e, t, u, r, o, m, i, c, l]), {
    fade: IS(u, String),
    y: l
  };
}
a(N9, "useDigitRoll");
function M9({
  onDone: e,
  onSubmittingChange: t,
  onViewChange: r,
  returnUrl: o,
  renderEmbeddedCheckout: n
}) {
  const i = Ku($o),
    [c, s] = Wu("buy"),
    [m, l] = Wu(null),
    u = Ox(null),
    d = Ox(null);
  function p(h) {
    r?.(h === "buy" ? "add" : "auto-top-up"), i.swapStep(() => {
      s(h);
    }, () => h === "auto-top-up" ? d.current : u.current);
  }
  return a(p, "changeStep"), m !== null ? lt(i.Surface, {
    children: lt(hh, {
      settled: m,
      onDone: e,
      renderEmbeddedCheckout: n
    })
  }) : lt(i.Surface, {
    children: lt(My, {
      view: "add",
      returnUrl: o,
      onSubmittingChange: t,
      children: c === "buy" ? lt(_9, {
        setUpRef: u,
        onSetUpAutoTopUp: a(() => {
          p("auto-top-up");
        }, "onSetUpAutoTopUp"),
        onDone: e,
        renderEmbeddedCheckout: n
      }) : lt(rC, {
        titleRef: d,
        onBack: a(() => {
          p("buy");
        }, "onBack"),
        onClose: e,
        onToppedUp: l,
        onSubmittingChange: t
      })
    })
  });
}
a(M9, "TopUpPanel");
function _9({
  setUpRef: e,
  onSetUpAutoTopUp: t,
  onDone: r,
  renderEmbeddedCheckout: o
}) {
  const n = Ku($o),
    {
      state: i
    } = No(),
    {
      t: c
    } = mt(),
    {
      settled: s
    } = i;
  return s !== null && s.kind !== "rule-saved" ? lt(hh, {
    settled: s,
    onDone: r,
    renderEmbeddedCheckout: o
  }) : i.wallet.status !== "ready" ? Bo(GY, {
    children: [lt(fC, {}), lt(n.Body, {
      children: i.wallet.status === "error" ? lt(aa, {
        tone: "danger",
        role: "alert",
        children: Bo("div", {
          className: "flex items-center justify-between gap-3",
          children: [lt(ft, {
            size: "body",
            children: c("Could not load the credit balance")
          }), lt(pt, {
            size: "sm",
            variant: "secondary",
            onClick: i.wallet.retry,
            children: c("Try again")
          })]
        })
      }) : Bo("div", {
        className: "flex flex-col gap-3",
        "aria-busy": !0,
        children: [lt(jr, {
          className: "h-16 w-full rounded-lg"
        }), lt(jr, {
          className: "h-10 w-full rounded-lg"
        }), lt(jr, {
          className: "h-14 w-full rounded-lg"
        })]
      })
    })]
  }) : lt(O9, {
    wallet: i.wallet.wallet,
    setUpRef: e,
    onSetUpAutoTopUp: t
  });
}
a(_9, "BuyCreditsStep");
function fC({
  hideClose: e
}) {
  const t = Ku($o),
    {
      t: r
    } = mt();
  return Bo(t.Header, {
    hideClose: e,
    children: [lt(t.Title, {
      children: r("Buy credits")
    }), lt(t.Description, {
      className: "mt-1",
      children: r("Top up your balance to avoid interruptions.")
    })]
  });
}
a(fC, "BuyCreditsHeader");
function O9({
  wallet: e,
  setUpRef: t,
  onSetUpAutoTopUp: r
}) {
  const o = Ku($o),
    {
      state: n
    } = No(),
    {
      t: i
    } = mt(),
    [c, s] = Wu(!1),
    m = e.availability.kind === "unavailable",
    l = e.availability.kind === "available" && e.availability.topUpMethod === "saved-payment-method";
  return Bo(Ly, {
    className: "x-commerce contents",
    children: [lt(fC, {
      hideClose: n.submitting
    }), Bo(o.Body, {
      className: "flex flex-col gap-4",
      children: [m ? lt(aa, {
        tone: "warning",
        children: e.availability.kind === "unavailable" && e.availability.reason === "not-permitted" ? i("Only a billing admin can manage credits for this account") : i("Prepaid credits are not available for this account yet")
      }) : null, n.failure === null ? null : lt(aa, {
        tone: "danger",
        role: "alert",
        children: Fy(n.failure, i)
      }), Bo("div", {
        className: "flex flex-col gap-4",
        children: [lt(L9, {
          roll: c,
          onAmountEdited: a(() => {
            s(!1);
          }, "onAmountEdited")
        }), lt("div", {
          className: "flex gap-2",
          children: lt(uF, {
            children: a(({
              amount: u,
              label: d,
              selected: p,
              disabled: h,
              select: f
            }) => lt(pt, {
              variant: "custom",
              render: lt("button", {
                type: "button",
                disabled: h
              }),
              className: _e("flex-1 border border-solid duration-200 ease-out motion-reduce:transition-none", p ? "border-transparent bg-btn-secondary hover:bg-btn-secondary-hover active:bg-btn-secondary-pressed" : "border-normal bg-transparent hover:bg-btn-ghost-hover active:bg-btn-ghost-pressed"),
              "aria-pressed": p,
              disabled: h,
              onClick: a(() => {
                s(!0), f();
              }, "onClick"),
              children: d
            }, u.unitMicros), "children")
          })
        })]
      }), e.autoTopUp?.enabled === !0 ? null : lt(D9, {
        buttonRef: t,
        disabled: n.submitting || m,
        onOpen: r
      }), !m && !l ? lt(ft, {
        size: "subtext1",
        color: "tertiary",
        children: i("No card on file. Checkout collects a payment method first.")
      }) : null]
    }), lt(o.StepFooter, {
      className: "flex justify-end pt-2",
      children: lt(Dy, {
        checkoutLabel: i("Purchase Credits"),
        saveLabel: i("Purchase Credits"),
        render: a(({
          children: u,
          disabled: d
        }) => lt(pt, {
          render: lt("button", {
            type: "submit"
          }),
          className: "x-commerce-credits-primary",
          disabled: d,
          loading: n.submitting,
          children: u
        }), "render")
      })
    })]
  });
}
a(O9, "CheckoutView");
function D9({
  buttonRef: e,
  disabled: t,
  onOpen: r
}) {
  const {
      t: o
    } = mt(),
    n = zY();
  return Bo("div", {
    className: "bg-quaternary flex items-center justify-between gap-3 rounded-[12px] p-3",
    children: [Bo("div", {
      className: "flex min-w-0 items-center gap-2",
      children: [lt(C9, {
        "aria-hidden": !0,
        className: "text-secondary size-4 shrink-0"
      }), lt(ft, {
        id: n,
        children: o("Auto top-up when balance is low")
      })]
    }), lt(pt, {
      ref: e,
      variant: "secondary",
      size: "sm",
      trailing: lt(S9, {
        "aria-hidden": !0,
        className: "-ms-1 -me-2 rtl:-scale-x-100"
      }),
      "aria-describedby": n,
      disabled: t,
      onClick: r,
      children: o("Set Up")
    })]
  });
}
a(D9, "AutoTopUpRow");
function L9({
  roll: e,
  onAmountEdited: t
}) {
  const {
      state: r,
      meta: o
    } = No(),
    {
      locale: n
    } = jt(),
    {
      t: i
    } = mt(),
    {
      symbol: c,
      side: s
    } = cf(n, o.currencyCode),
    m = Po(r.canonicalValues.amount, o.currencyCode);
  return Bo("div", {
    className: "flex flex-col gap-1",
    children: [lt(_y, {
      field: "amount",
      render: a(l => lt(F9, {
        ...l,
        symbol: c,
        side: s,
        "aria-label": i("Amount"),
        locale: n,
        units: m === null ? 0 : m.unitMicros / 1e6,
        fractionDigits: vs(o.currencyCode),
        roll: e,
        onAmountEdited: t
      }), "render")
    }), lt(Oy, {
      field: "amount",
      className: "text-subtext2 text-destructive"
    })]
  });
}
a(L9, "AmountField");
function F9({
  symbol: e,
  side: t,
  locale: r,
  units: o,
  fractionDigits: n,
  roll: i,
  onAmountEdited: c,
  ref: s,
  ...m
}) {
  const l = Ox(null),
    [u, d] = Wu(!1),
    p = m["aria-invalid"] === !0,
    h = i && !u && m.value.trim() !== "";
  function f(g) {
    const x = l.current;
    if (x === null || g.target === x || g.button !== 0) return;
    g.preventDefault();
    const {
        left: v,
        right: w
      } = x.getBoundingClientRect(),
      y = g.clientX < v ? 0 : g.clientX > w ? x.value.length : null;
    x.focus(), y !== null && x.setSelectionRange(y, y);
  }
  return a(f, "handleFramePointerDown"), Bo("div", {
    className: _e("border-normal flex cursor-text items-center justify-center gap-0.5 rounded-[12px] border px-4 py-4", "hover:border-active focus-within:border-active", p && "border-destructive focus-within:border-destructive", m.disabled && "pointer-events-none opacity-50"),
    onPointerDown: f,
    children: [t === "start" ? lt(hC, {
      children: e
    }) : null, Bo("span", {
      className: "relative inline-flex items-center justify-center",
      children: [lt(E9, {
        "aria-hidden": !0,
        animated: h,
        bleed: "11px",
        className: _e("text-title1 text-primary font-normal", !h && "invisible absolute"),
        format: {
          maximumFractionDigits: n,
          trailingZeroDisplay: "stripIfInteger"
        },
        locales: r,
        value: o
      }), lt("input", {
        ...m,
        ref: a(g => (l.current = g, s(g)), "ref"),
        placeholder: "0",
        size: Math.max(1, m.value.length),
        onFocus: a(() => {
          d(!0);
        }, "onFocus"),
        onBlur: a(() => {
          d(!1);
        }, "onBlur"),
        onChange: a(g => {
          c(), m.onChange(g);
        }, "onChange"),
        className: h ? "absolute inset-0 bg-transparent p-0 text-transparent outline-hidden" : "text-title1 placeholder:text-tertiary [field-sizing:content] h-10 w-auto min-w-[1ch] border-0 bg-transparent p-0 text-start font-normal outline-hidden"
      })]
    }), t === "end" ? lt(hC, {
      children: e
    }) : null]
  });
}
a(F9, "CurrencyAmountInput");
function hC({
  children: e
}) {
  return lt("span", {
    "aria-hidden": !0,
    className: "text-title1 text-primary font-normal",
    children: e
  });
}
a(hC, "AmountSymbol");
function xC({
  open: e,
  onOpenChange: t,
  returnUrl: r,
  renderEmbeddedCheckout: o
}) {
  const [n, i] = ZY(!1),
    c = Lx(!1),
    {
      tracker: s
    } = jt(),
    m = Lx("add"),
    l = Lx(!1);
  qY(() => {
    e && (m.current = "add", l.current = !1);
  }, [e]);
  function u() {
    s.track({
      name: "top_up_dismissed",
      view: m.current,
      submitted: l.current
    }), t(!1);
  }
  a(u, "close");
  function d(h) {
    if (h) {
      t(!0);
      return;
    }
    c.current || u();
  }
  a(d, "handleOpenChange");
  function p(h) {
    c.current = h, i(h), h && (l.current = !0);
  }
  return a(p, "handleSubmittingChange"), $u(dt, {
    open: e,
    onOpenChange: d,
    size: "md",
    mobileSize: "md",
    portal: !1,
    disablePointerDismissal: n,
    children: $u(dt.Content, {
      className: "x-commerce x-commerce-modal-in x-commerce-credits-surface text-body gap-4",
      backdropClassName: "x-commerce x-commerce-fade-in",
      children: e ? $u($o, {
        value: Sy,
        children: $u(M9, {
          returnUrl: r,
          renderEmbeddedCheckout: o,
          onDone: u,
          onSubmittingChange: p,
          onViewChange: a(h => {
            m.current = h;
          }, "onViewChange")
        })
      }) : null
    })
  });
}
a(xC, "TopUpModal"), fo(), Tr(), Hn();
function V9(e) {
  return tX("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-warning",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: [JI("path", {
      d: "M12 15.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4m0-6.45c.8 0 1.4.7 1.29 1.48L12.75 14h-1.5l-.54-3.77A1.3 1.3 0 0 1 12 8.75"
    }), JI("path", {
      fillRule: "evenodd",
      d: "M9.4 3.5a3 3 0 0 1 5.2 0L22.4 17a3 3 0 0 1-2.6 4.5H4.2A3 3 0 0 1 1.6 17zm3.47 1a1 1 0 0 0-1.74 0L3.34 18a1 1 0 0 0 .87 1.5h15.58a1 1 0 0 0 .87-1.5z",
      clipRule: "evenodd"
    })]
  });
}
a(V9, "IconWarning"), jn(), Tr(), fP();
var Woe = rX(null),
  $oe = Or("rounded-xs x-link focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-70", {
    variants: {
      underline: {
        true: "hover:underline",
        false: "",
        always: "underline"
      }
    },
    defaultVariants: {
      underline: !0
    }
  });
function B9({
  className: e,
  color: t = "brand",
  render: r,
  size: o = "inherit",
  underline: n,
  weight: i = "inherit",
  ref: c,
  ...s
}) {
  const m = oX(Woe);
  return lf({
    defaultTagName: "a",
    props: {
      className: _e($oe({
        underline: n
      }), a0({
        color: t === "inherit" ? null : t,
        size: o === "inherit" ? null : o,
        weight: i === "inherit" ? null : i
      }), e),
      ...s
    },
    ref: c,
    render: r ?? m ?? void 0
  });
}
a(B9, "Link");
function U9(e) {
  return e !== null && e.enabled ? e : null;
}
a(U9, "activeRule");
function gC({
  balance: e,
  monthlyUsage: t,
  monthlySpendLimit: r
}) {
  return t !== void 0 && r !== void 0 && r !== null && e.unitMicros <= 0 && t.currencyCode === r.currencyCode && t.unitMicros >= r.unitMicros;
}
a(gC, "spendLimitReached");
function j9({
  className: e,
  returnUrl: t,
  renderEmbeddedCheckout: r
}) {
  const {
      status: o,
      wallet: n,
      refresh: i
    } = Es(),
    [c, s] = eX(null),
    {
      t: m
    } = mt(),
    l = H9(c),
    {
      tracker: u
    } = jt();
  let d;
  n !== void 0 ? d = n.availability.kind === "unavailable" ? "unavailable" : "ready" : o === "error" && (d = "failed");
  const p = n === void 0 ? void 0 : n.autoTopUp?.enabled === !0,
    h = Yu(new Set());
  QI(() => {
    if (d === void 0 || h.current.has(d)) return;
    h.current.add(d);
    const g = {
      name: "credits_view",
      state: d
    };
    p !== void 0 && (g.autoTopUpEnabled = p), u.track(g);
  }, [p, u, d]);
  function f(g) {
    g || s(null);
  }
  return a(f, "close"), po("section", {
    className: "x-commerce",
    "aria-label": m("Credits"),
    "data-slot": "credits-card",
    children: [Qe(z9, {
      className: e,
      limitReached: n !== void 0 && gC(n),
      children: o === "error" && n === void 0 ? Qe(aa, {
        tone: "danger",
        role: "alert",
        children: po("div", {
          className: "flex items-center justify-between gap-3",
          children: [Qe(ft, {
            size: "body",
            children: m("Could not load the credit balance")
          }), Qe(pt, {
            size: "sm",
            variant: "secondary",
            onClick: a(() => {
              i();
            }, "onClick"),
            children: m("Try again")
          })]
        })
      }) : n === void 0 ? Qe(G9, {}) : Qe(W9, {
        wallet: n,
        autoTopUpControlRef: l,
        onAddCredits: a(() => {
          s("buy");
        }, "onAddCredits"),
        onEditAutoTopUp: a(() => {
          s("auto-top-up");
        }, "onEditAutoTopUp"),
        onEditMonthlySpendLimit: a(() => {
          s("monthly-spend-limit");
        }, "onEditMonthlySpendLimit")
      })
    }), Qe(xC, {
      open: c === "buy",
      onOpenChange: f,
      returnUrl: t,
      renderEmbeddedCheckout: r
    }), Qe(aC, {
      open: c === "auto-top-up",
      onOpenChange: f
    }), Qe(dC, {
      open: c === "monthly-spend-limit",
      onOpenChange: f
    })]
  });
}
a(j9, "CreditsCard");
function H9(e) {
  const t = Yu(null),
    r = Yu(!1),
    o = Yu(e);
  return QI(() => {
    const n = o.current;
    o.current = e, !(e !== null || n !== "auto-top-up") && document.activeElement === document.body && t.current?.focus();
  }, [e]), QY(a(function (i) {
    if (i !== null) return t.current = i, r.current && (r.current = !1, i.focus()), () => {
      t.current === i && (t.current = null), document.activeElement === i && (r.current = !0, queueMicrotask(() => {
        r.current = !1;
      }));
    };
  }, "attach"), []);
}
a(H9, "useAutoTopUpControlFocus");
function z9({
  className: e,
  limitReached: t,
  children: r
}) {
  const {
    t: o
  } = mt();
  return po(Xu, {
    children: [Qe("div", {
      className: _e("rounded-2xl border p-4", e, t ? "border-destructive/60 bg-destructive/30" : "border-normal bg-primary"),
      children: r
    }), Qe(ft, {
      as: "p",
      size: "subtext2",
      color: t ? "destructive" : "tertiary",
      className: "mx-1.5 mt-2",
      children: o(t ? "Monthly spend limit reached. Increase your limit to continue working." : "Credits expire after two years")
    })]
  });
}
a(z9, "CreditsCardFrame");
function G9() {
  return po("div", {
    className: "flex flex-col gap-4",
    "aria-busy": !0,
    children: [Qe(jr, {
      className: "h-4 w-24"
    }), Qe(jr, {
      className: "h-8 w-32"
    }), Qe(jr, {
      className: "h-5 w-full"
    }), Qe(jr, {
      className: "h-5 w-full"
    })]
  });
}
a(G9, "CreditsCardSkeleton");
var K9 = {
    autoTopUpOff: {
      header: "@max-[401px]:contents",
      buttons: "@max-[401px]:order-last",
      share: "@max-[401px]:flex-1"
    },
    autoTopUpOn: {
      header: "@max-[200px]:contents",
      buttons: "@max-[200px]:order-last",
      share: "@max-[200px]:flex-1"
    }
  },
  Yoe = "@max-[200px]:flex-col @max-[200px]:items-start @max-[200px]:gap-0.5";
function W9({
  wallet: e,
  onAddCredits: t,
  onEditAutoTopUp: r,
  onEditMonthlySpendLimit: o,
  autoTopUpControlRef: n
}) {
  const {
      t: i
    } = mt(),
    {
      locale: c
    } = jt(),
    s = U9(e.autoTopUp),
    {
      monthlyUsage: m,
      monthlySpendLimit: l
    } = e,
    u = gC(e),
    d = e.availability.kind === "available",
    p = mo(e.balance, c, {
      minorUnits: "floor"
    }),
    h = m === void 0 ? null : mo(m, c, {
      minorUnits: "floor"
    }),
    f = s === null ? K9.autoTopUpOff : K9.autoTopUpOn;
  return po("div", {
    className: "@container flex flex-col gap-4",
    children: [po("div", {
      className: _e("flex flex-wrap items-center gap-2", f.header),
      children: [Qe(ft, {
        size: "body",
        className: "min-w-[76px] flex-1",
        children: i("Extra usage credits")
      }), po("div", {
        className: _e("flex flex-wrap gap-2", f.buttons),
        children: [Qe("div", {
          className: f.share,
          children: Qe(pt, {
            variant: "outline",
            size: "sm",
            fullWidth: !0,
            disabled: !d,
            onClick: t,
            children: i("Buy Credits")
          })
        }), s === null ? Qe("div", {
          className: f.share,
          children: Qe(pt, {
            ref: n,
            variant: "primary",
            size: "sm",
            fullWidth: !0,
            disabled: !d,
            onClick: r,
            children: i("Set Auto Top-Up")
          })
        }) : null]
      })]
    }), po("div", {
      className: "flex flex-col gap-1",
      children: [Qe(ft, {
        size: "body",
        color: "secondary",
        children: Qe(Hg, {
          i18nKey: "<balance>{balance}</balance> remaining",
          values: {
            balance: p
          },
          components: {
            balance: Qe(ft, {
              size: "title1",
              color: "primary",
              className: "me-0.5"
            })
          }
        })
      }), e.pendingTopUps > 0 ? Qe(ft, {
        size: "subtext2",
        color: "secondary",
        children: i("{count, plural, one {# top-up} other {# top-ups}} pending", {
          count: e.pendingTopUps
        })
      }) : null]
    }), s === null && m === void 0 && l === void 0 ? null : po("dl", {
      className: "m-0 flex flex-col gap-2",
      children: [m === void 0 ? null : Qe(vh, {
        label: i("Monthly usage"),
        danger: u,
        children: Qe(ft, {
          size: "body",
          color: u ? "destructive" : "secondary",
          children: h
        })
      }), l === void 0 ? null : Qe(vh, {
        label: i("Monthly spend limit"),
        danger: u,
        children: d && o !== void 0 ? Qe(vC, {
          hint: i("Edit monthly spend limit"),
          danger: u,
          onClick: o,
          children: Qe(wC, {
            limit: l
          })
        }) : po("span", {
          className: "flex items-center gap-1",
          children: [u ? $9 : null, Qe(ft, {
            size: "body",
            color: u ? "destructive" : "secondary",
            children: Qe(wC, {
              limit: l
            })
          })]
        })
      }), s === null ? null : Qe(vh, {
        label: i("Auto top-up"),
        children: d ? Qe(vC, {
          hint: i("Edit auto top-up"),
          controlRef: n,
          onClick: r,
          children: Qe(bC, {
            rule: s
          })
        }) : Qe(ft, {
          size: "body",
          color: "secondary",
          children: Qe(bC, {
            rule: s
          })
        })
      })]
    }), e.availability.kind === "unavailable" ? Qe(ft, {
      size: "subtext1",
      color: "tertiary",
      children: e.availability.reason === "not-permitted" ? i("Only a billing admin can manage credits for this account") : i("Prepaid credits are not available for this account yet")
    }) : null]
  });
}
a(W9, "CreditsCardView");
function vh({
  label: e,
  danger: t = !1,
  children: r
}) {
  return po("div", {
    className: _e("flex items-center justify-between gap-3", Yoe),
    children: [Qe(ft, {
      as: "dt",
      size: "body",
      color: t ? "destructive" : "secondary",
      className: "shrink-0",
      children: e
    }), Qe("dd", {
      className: "m-0 flex min-w-0 items-center gap-1",
      children: r
    })]
  });
}
a(vh, "SummaryRow");
var $9 = Qe("span", {
    className: "text-destructive flex shrink-0",
    children: Qe(V9, {
      "aria-hidden": !0,
      className: "size-3.5"
    })
  }),
  Xoe = "text-secondary group-hover:text-primary group-active:text-primary",
  qoe = "text-tertiary group-hover:text-primary group-active:text-primary";
function vC({
  hint: e,
  danger: t = !1,
  controlRef: r,
  onClick: o,
  children: n
}) {
  const {
      t: i
    } = mt(),
    c = JY();
  return po(Xu, {
    children: [Qe(B9, {
      render: Qe("button", {
        type: "button",
        ref: r
      }),
      color: "primary",
      size: "body",
      underline: !1,
      "aria-describedby": c,
      onClick: o,
      children: po("span", {
        className: "group flex cursor-pointer items-center gap-1 text-start",
        children: [t ? $9 : null, po("span", {
          className: _e("group-hover:underline group-active:underline", t ? "text-destructive" : qoe),
          children: [Qe("span", {
            className: t ? void 0 : Xoe,
            children: n
          }), " ", Qe("span", {
            "aria-hidden": !0,
            className: t ? "text-tertiary" : void 0,
            children: "\xB7"
          }), " ", i("Edit")]
        })]
      })
    }), Qe("span", {
      id: c,
      hidden: !0,
      children: e
    })]
  });
}
a(vC, "EditSummaryLink");
function bC({
  rule: e
}) {
  const {
      t
    } = mt(),
    {
      locale: r
    } = jt();
  function o(n) {
    return mo(n, r, {
      trailingZeroDisplay: "stripIfInteger"
    });
  }
  return a(o, "money"), Qe(Xu, {
    children: t("{topUpAmount} when below {thresholdAmount}", {
      topUpAmount: o(e.amount),
      thresholdAmount: o(e.threshold)
    })
  });
}
a(bC, "AutoTopUpSummary");
function wC({
  limit: e
}) {
  const {
      t
    } = mt(),
    {
      locale: r
    } = jt();
  return e === null ? Qe("span", {
    className: "text-tertiary group-hover:text-primary group-active:text-primary",
    children: t("Not set")
  }) : Qe(Xu, {
    children: mo(e, r, {
      trailingZeroDisplay: "stripIfInteger"
    })
  });
}
a(wC, "MonthlySpendLimitSummary");
function Y9({
  prepaidClient: e,
  themeType: t,
  skin: r,
  locale: o,
  onOpenUrl: n,
  returnUrl: i,
  className: c
}) {
  return eT(su, {
    className: c,
    locale: o,
    onOpenUrl: n,
    prepaidClient: e,
    skin: r,
    themeType: t,
    children: eT(j9, {
      returnUrl: i
    })
  });
}
a(Y9, "CursorCreditsCard");
var yC = 2147483647;
function bh(e) {
  return {
    kind: "refused",
    code: "INVALID_ARGUMENT",
    message: e
  };
}
a(bh, "refused");
function X9(e) {
  if (e === void 0) return null;
  const t = Number(e);
  return Number.isSafeInteger(t) ? t : null;
}
a(X9, "knownCents");
function SC({
  hardLimit: e,
  noUsageBasedAllowed: t
}) {
  return t || e <= 0 ? 0 : e >= yC ? null : e * 100;
}
a(SC, "limitCentsFromHardLimit");