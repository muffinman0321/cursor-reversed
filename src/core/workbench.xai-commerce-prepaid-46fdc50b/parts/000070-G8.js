function G8({
  className: e,
  color: t = "primary",
  error: r,
  label: o,
  ref: n,
  size: i = "md",
  ...c
}) {
  const s = PI(fh.Root, {
    ref: n,
    "aria-invalid": r || void 0,
    className: a(m => _e("group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xs border transition-colors", Eoe[i], m.checked ? "border-transparent" : r ? "border-destructive" : "border-neutral-500", m.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", "hover:opacity-90", e), "className"),
    ...c,
    children: [zu(fh.Indicator, {
      className: _e("absolute inset-0 transition-[transform,opacity] duration-100 ease-out data-ending-style:opacity-0 data-ending-style:duration-200 data-starting-style:scale-0", Soe[t])
    }), zu(fh.Indicator, {
      className: _e("[&_path]:animate-checkmark relative flex items-center justify-center transition-opacity duration-200 ease-out data-ending-style:opacity-0", koe[i], Coe[t]),
      children: zu(z8, {})
    })]
  });
  return o ? PI("label", {
    className: "flex cursor-pointer items-center gap-3",
    children: [s, zu("span", {
      className: "text-body text-primary",
      children: o
    })]
  }) : s;
}
a(G8, "Checkbox"), jn(), Tr();
var Ioe = Or("inline-flex h-5 shrink-0 items-center gap-1 rounded-sm px-2 text-subtext3 font-medium [&_svg]:size-[1em]", {
  variants: {
    variant: {
      overlay: "bg-black-80 text-on-color",
      neutral: "bg-secondary text-primary"
    }
  },
  defaultVariants: {
    variant: "overlay"
  }
});
function QS({
  children: e,
  className: t,
  icon: r,
  variant: o,
  ref: n,
  ...i
}) {
  return SY("div", {
    ref: n,
    className: _e(Ioe({
      variant: o
    }), t),
    ...i,
    children: [r, e]
  });
}
a(QS, "Chip");
function JS(e) {
  return FI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-checkmark-circle-fill",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: FI("path", {
      fillRule: "evenodd",
      d: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20m-1.37 11.54-1.96-1.78-1.34 1.48 3.54 3.22 5.41-6.84-1.56-1.24z",
      clipRule: "evenodd"
    })
  });
}
a(JS, "IconCheckmarkCircleFill");
function K8({
  mode: e = "manage",
  teamId: t,
  disabled: r = !1,
  onFixed: o,
  onRosterChange: n,
  onPendingChange: i,
  addOpen: c,
  onAddOpenChange: s,
  trackView: m = !1
}) {
  return je(dO, {
    mode: e,
    teamId: t,
    onFixed: o,
    onRosterChange: n,
    children: je(W8, {
      disabled: r,
      onPendingChange: i,
      addOpen: c,
      onAddOpenChange: s,
      trackView: m
    })
  });
}
a(K8, "PaymentMethodsPanel");
function W8({
  disabled: e,
  onPendingChange: t,
  addOpen: r,
  onAddOpenChange: o,
  trackView: n
}) {
  const {
      t: i
    } = mt(),
    {
      tracker: c
    } = jt(),
    s = gr(),
    {
      add: m,
      busy: l,
      canAdd: u,
      mode: d,
      paymentMethods: p,
      status: h
    } = s,
    {
      beginAdd: f,
      cancelAdd: g
    } = s.actions,
    x = So(t),
    v = So(o);
  Ga(() => {
    x.current = t, v.current = o;
  }), Ga(() => {
    x.current?.(l);
  }, [l]), Ga(() => () => {
    x.current?.(!1);
  }, []);
  const w = m.status === "collecting" || m.status === "submitting" || m.status === "requires-action" || m.status === "failed",
    y = r !== void 0,
    b = y ? r : w,
    [C, I] = Hu(),
    E = So(m.status),
    S = So(!1);
  Ga(() => {
    const Z = E.current;
    E.current = m.status, S.current = m.status === "added" && (Z !== "added" || S.current), S.current && !l && (S.current = !1, v.current?.(!1));
  }, [m.status, l]), Ga(() => {
    r === !0 && m.status === "idle" && u && !l && f(), r === !1 && (m.status === "collecting" || m.status === "failed") && g();
  }, [r, m.status, u, l, f, g]);
  const T = !b && u && (m.status === "idle" || m.status === "added"),
    k = So(null),
    A = So(null),
    M = So(null),
    R = So(!1),
    _ = So(!1);
  Ga(() => {
    b && !R.current && (_.current = !1, (y ? M : A).current?.focus()), !b && R.current && (_.current = !0), R.current = b, _.current && T && k.current !== null && (_.current = !1, k.current.focus());
  }, [b, T, y]);
  const [B, G] = Hu(!1);
  !B && h === "success" && !s.isRevalidating && G(!0);
  const j = h === "loading" || !B && h === "success" && p.length === 0 && s.isRevalidating;
  let L;
  h === "error" ? L = "failed" : j || (L = p.length === 0 ? "empty" : "loaded");
  const K = So(new Set());
  Ga(() => {
    !n || L === void 0 || K.current.has(L) || (K.current.add(L), c.track({
      name: "manage_view",
      surface: "payment-methods",
      state: L
    }));
  }, [c, n, L]);
  const V = s.canVault && s.publishableKeyStatus === "unavailable",
    W = s.canVault && s.publishableKeyStatus === "unconfigured",
    ee = i(d === "fix" ? "Add a card for renewal" : "Add a card");
  return br("section", {
    className: "x-commerce flex w-full flex-col gap-4",
    "aria-busy": l || void 0,
    children: [je(EO, {
      className: "sr-only"
    }), d === "fix" && !b ? je("p", {
      className: "text-secondary text-[15px]",
      children: i("Choose the card for your next renewal, or add a new one. Nothing is charged now.")
    }) : null, j && !b ? br(Mx, {
      children: [je("p", {
        role: "status",
        className: "sr-only",
        children: i("Loading your payment methods\u2026")
      }), je("div", {
        "aria-hidden": !0,
        className: "flex flex-col gap-3",
        children: br("div", {
          className: "border-normal rounded-2xl border p-5",
          children: [je(jr, {
            className: "h-6 w-40"
          }), je(jr, {
            className: "mt-3 h-4 w-28"
          })]
        })
      })]
    }) : null, h === "error" && !b ? br("div", {
      className: "x-commerce-rise flex flex-col items-start gap-4",
      children: [je("p", {
        role: "alert",
        className: "text-primary text-[15px]",
        children: i("Something went wrong while loading your payment methods.")
      }), je(pt, {
        variant: "secondary",
        size: "md",
        disabled: e,
        onClick: a(() => void s.actions.refresh(), "onClick"),
        children: i("Retry")
      })]
    }) : null, h === "success" && !j && !b && p.length === 0 ? je("p", {
      className: "text-primary x-commerce-rise text-[15px]",
      children: i("You have no saved payment methods.")
    }) : null, p.length > 0 && !b ? je("ul", {
      className: "x-commerce-subscription-list x-commerce-stagger flex list-none flex-col gap-3 p-0",
      children: p.map(Z => je(X8, {
        method: Z,
        disabled: e
      }, Z.paymentMethodId))
    }) : null, m.status === "added" && !b ? br("p", {
      role: "status",
      className: "text-primary x-commerce-rise flex items-center gap-2 text-[15px]",
      children: [je(JS, {
        "aria-hidden": !0,
        className: "text-success size-5"
      }), d === "fix" ? i("{card} will be used for your next renewal.", {
        card: kp(m.paymentMethod, i)
      }) : i("{card} was added.", {
        card: kp(m.paymentMethod, i)
      })]
    }) : null, br("div", {
      ref: M,
      tabIndex: y && b ? -1 : void 0,
      "aria-label": y && b ? ee : void 0,
      role: y && b ? "group" : void 0,
      className: b ? "x-commerce-rise flex flex-col gap-4 outline-none" : "contents",
      children: [b && !y ? je(ft, {
        ref: A,
        as: "h3",
        size: "headline2",
        weight: "bold",
        tabIndex: -1,
        children: ee
      }) : null, b && !w && (V || W) ? br("div", {
        className: "flex flex-col items-start gap-4",
        children: [je("p", {
          role: "alert",
          className: "text-primary text-[15px]",
          children: i("Adding a card is unavailable right now.")
        }), V ? je(pt, {
          variant: "secondary",
          size: "md",
          disabled: e,
          onClick: a(() => void s.actions.refresh(), "onClick"),
          children: i("Retry")
        }) : null]
      }) : null, br("div", {
        className: b && !V && !W ? "relative min-h-28" : "hidden",
        children: [!b || s.collectorReady ? null : C === void 0 ? br("div", {
          "aria-hidden": !0,
          className: "absolute inset-0 flex flex-col gap-2",
          children: [je(jr, {
            className: "h-12 w-full rounded-lg"
          }), je(jr, {
            className: "h-12 w-full rounded-lg"
          })]
        }) : br("div", {
          className: "absolute inset-0 flex flex-col items-start gap-3",
          children: [je(ft, {
            as: "p",
            color: "destructive",
            role: "alert",
            children: i("Card details couldn't load. Try again.")
          }), je(pt, {
            variant: "secondary",
            size: "sm",
            onClick: a(() => {
              I(void 0), C();
            }, "onClick"),
            children: i("Retry")
          })]
        }), je("div", {
          "aria-hidden": !s.collectorReady || void 0,
          inert: !s.collectorReady || void 0,
          className: s.collectorReady ? "opacity-100 transition-opacity duration-300" : "opacity-0",
          children: je(o8, {
            collectsBillingAddress: !0,
            onFailed: a(Z => I(() => Z), "onFailed")
          })
        })]
      }), w ? je($8, {
        disabled: e,
        controlled: y
      }) : null, b && m.status === "added" ? je(pt, {
        variant: "primary",
        size: "lg",
        fullWidth: !0,
        loading: !0,
        disabled: !0,
        children: i(d === "fix" ? "Use this card" : "Save card")
      }) : null]
    }), !b && V ? br("div", {
      className: "flex flex-col items-start gap-3",
      children: [je("p", {
        className: "text-secondary text-[15px]",
        children: i("Adding a card is unavailable right now.")
      }), je(pt, {
        variant: "secondary",
        size: "md",
        disabled: e,
        onClick: a(() => void s.actions.refresh(), "onClick"),
        children: i("Retry")
      })]
    }) : null, b ? null : je(wO, {
      render: a(Z => je(pt, {
        ...Z,
        ref: k,
        disabled: Z.disabled || e,
        variant: p.length === 0 ? "primary" : "secondary",
        size: "md",
        className: "self-start",
        onClick: a(() => {
          Z.onClick(), o?.(!0);
        }, "onClick")
      }), "render"),
      children: i(d === "fix" ? "Add a new card" : "Add payment method")
    })]
  });
}
a(W8, "PaymentMethodsPanelBody");
function $8(e) {
  const {
      teamId: t
    } = gr(),
    {
      status: r,
      billingInfo: o
    } = GU({
      teamId: t
    }),
    [n, i] = Hu();
  return n === void 0 && r !== "loading" && i({
    country: o?.address?.regionCode.trim() || void 0
  }), n !== void 0 ? je(Y8, {
    country: n.country,
    ...e
  }) : br(Mx, {
    children: [je(jr, {
      "aria-hidden": !0,
      className: "h-64 w-full rounded-2xl"
    }), e.controlled ? null : je(xb, {
      render: a(c => je(pt, {
        ...c,
        variant: "ghost",
        size: "lg",
        fullWidth: !0
      }), "render")
    })]
  });
}
a($8, "AddCardDetails");
function Y8({
  country: e,
  disabled: t,
  controlled: r
}) {
  const {
      t: o
    } = mt(),
    n = gr(),
    {
      add: i,
      mode: c,
      paymentMethods: s
    } = n,
    m = r8({
      defaultCountry: e
    }),
    [l, u] = Hu(!1),
    d = So(null),
    p = i.status === "submitting" || i.status === "requires-action",
    h = US(m.address),
    f = h === void 0 || m.countryMissing || m.streetMissing || m.cityMissing || m.stateMissing || m.postalMissing || m.postalMalformed;
  function g() {
    if (f) {
      vY(() => u(!0)), d.current?.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    n.actions.submitAdd({
      billingAddress: h
    });
  }
  return a(g, "handleSaveCard"), br(Mx, {
    children: [je("div", {
      ref: d,
      className: "flex flex-col gap-3",
      children: je(_8, {
        form: m,
        countryLocked: e !== void 0,
        disabled: t || p,
        showErrors: l
      })
    }), c === "manage" && s.length > 0 ? je(G8, {
      label: o("Use as my default payment method"),
      checked: "makeDefault" in i && i.makeDefault,
      disabled: p,
      onCheckedChange: a(x => n.actions.setAddMakeDefault(x), "onCheckedChange")
    }) : null, je(SO, {
      className: "text-destructive x-commerce-rise text-[15px]"
    }), br("div", {
      className: "flex flex-col gap-2",
      children: [je(yO, {
        render: a(x => je(pt, {
          ...x,
          disabled: x.disabled || t,
          variant: "primary",
          size: "lg",
          fullWidth: !0,
          loading: p,
          onClick: g
        }), "render")
      }), r ? null : je(xb, {
        render: a(x => je(pt, {
          ...x,
          variant: "ghost",
          size: "lg",
          fullWidth: !0
        }), "render")
      })]
    })]
  });
}
a(Y8, "AddCardDetailsForm");
function X8({
  method: e,
  disabled: t
}) {
  const {
      t: r
    } = mt(),
    {
      locale: o
    } = jt(),
    n = gr(),
    i = n.attempts[e.paymentMethodId],
    c = So(null),
    s = So(!1),
    m = i?.kind === "remove",
    l = gY(() => new Intl.DateTimeFormat(o, {
      dateStyle: "medium"
    }), [o]),
    u = fb(e),
    d = i?.status === "submitting" || i?.status === "requires-action";
  Ga(() => {
    !m && s.current && c.current?.focus(), s.current = m;
  }, [m]);
  const p = kp(e, r),
    h = cO(e, r);
  return br("li", {
    className: "border-normal bg-primary rounded-2xl border p-5 shadow-sm",
    "aria-busy": d || void 0,
    children: [br("div", {
      className: "flex flex-wrap items-center justify-between gap-x-2 gap-y-1",
      children: [je(ft, {
        ref: c,
        as: "h3",
        size: "headline1",
        weight: "bold",
        className: "min-w-0",
        tabIndex: -1,
        children: p
      }), br("div", {
        className: "flex items-center gap-2",
        children: [e.isDefault ? je(QS, {
          variant: "neutral",
          children: r("Default")
        }) : null, u ? je(QS, {
          variant: "neutral",
          children: r("Expired")
        }) : null]
      })]
    }), br("p", {
      className: "text-secondary mt-2 text-sm",
      children: [h, h !== void 0 && e.addedAt !== void 0 ? " \xB7 " : null, e.addedAt === void 0 ? null : r("Added {date}", {
        date: l.format(e.addedAt)
      })]
    }), i?.kind === "fix" && i.status === "fixed" ? je("p", {
      role: "status",
      className: "text-primary mt-3 text-sm",
      children: r("This card will be used for your next renewal.")
    }) : null, i?.kind === "fix" && i.status === "requires-action" ? je("p", {
      role: "status",
      className: "text-primary mt-3 text-sm",
      children: r("Confirm the verification from your bank to continue.")
    }) : null, je(CO, {
      paymentMethodId: e.paymentMethodId,
      className: "text-destructive mt-3 text-sm"
    }), br("div", {
      className: "mt-4 flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center",
      children: [je(bO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          disabled: f.disabled || t || u,
          variant: "primary",
          size: "md",
          loading: i?.kind === "fix" && d
        }), "render")
      }), je(pO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          disabled: f.disabled || t || u,
          variant: "secondary",
          size: "md",
          loading: i?.kind === "set-default" && d
        }), "render")
      }), je(gO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          autoFocus: i?.status === "confirming",
          variant: "secondary",
          size: "md"
        }), "render")
      }), je(xO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          disabled: f.disabled || t,
          variant: "destructive",
          size: "md",
          loading: i?.kind === "remove" && d
        }), "render")
      }), je(hO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          disabled: f.disabled || t,
          className: "border-destructive text-destructive",
          variant: "outline",
          size: "md"
        }), "render")
      }), je(vO, {
        paymentMethodId: e.paymentMethodId,
        render: a(f => je(pt, {
          ...f,
          variant: "ghost",
          size: "md"
        }), "render")
      })]
    }), n.canRemove && n.paymentMethods.length === 1 ? je("p", {
      className: "text-secondary mt-3 text-sm",
      children: r("Add another card before removing this one.")
    }) : null, m && i.status !== "failed" ? je("p", {
      className: "text-primary mt-3 text-sm",
      children: r("Removing this card does not change your subscriptions.")
    }) : null]
  });
}
a(X8, "PaymentMethodCard"), fo();
function q8({
  open: e,
  container: t,
  onClose: r,
  onRosterChange: o
}) {
  const {
      t: n
    } = mt(),
    [i, c] = EY(!1),
    s = CY(!1);
  if (t === null) return null;
  function m() {
    s.current || r();
  }
  return a(m, "close"), VI(kY, {
    children: [IY(Ai("div", {
      role: "presentation",
      "data-open": e ? "" : void 0,
      className: "x-commerce x-commerce-stacked-scrim bg-overlay-normal fixed inset-0 z-50",
      onClick: i ? void 0 : m
    }), t), Ai(dt, {
      open: e,
      onOpenChange: a(l => {
        l || m();
      }, "onOpenChange"),
      size: "md",
      container: t,
      disablePointerDismissal: i,
      children: VI(dt.Content, {
        className: "x-commerce text-body",
        backdropClassName: "x-commerce",
        children: [Ai(dt.Header, {
          hideClose: i,
          children: Ai(dt.Title, {
            children: n("Payment methods")
          })
        }), Ai(dt.Body, {
          className: "max-h-[70dvh] [scrollbar-gutter:stable] overflow-x-clip overflow-y-auto overscroll-contain",
          children: Ai("div", {
            className: "overflow-clip",
            children: Ai(K8, {
              onRosterChange: o,
              onPendingChange: a(l => {
                s.current = l, c(l);
              }, "onPendingChange")
            })
          })
        })]
      })
    })]
  });
}
a(q8, "PaymentMethodsDialog"), fo(), Tr(), Hn(), Tr();
function eC(e) {
  return UI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-info-circle-fill",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: UI("path", {
      fillRule: "evenodd",
      d: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20m-1.75 9.1v1.8h.71l-.35 2.47a.9.9 0 0 0 .89 1.03h1.75v-1.8h-.71l.35-2.47a.9.9 0 0 0-.9-1.03zM12 7.4a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2",
      clipRule: "evenodd"
    })
  });
}
a(eC, "IconInfoCircleFill");
function tC(e) {
  return jI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-warning-fill",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: jI("path", {
      fillRule: "evenodd",
      d: "M9.4 3.5a3 3 0 0 1 5.2 0L22.4 17a3 3 0 0 1-2.6 4.5H4.2A3 3 0 0 1 1.6 17zM12 15.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4m0-6.95c-.8 0-1.4.7-1.3 1.49l.55 4.01h1.5l.55-4.01A1.3 1.3 0 0 0 12 8.25",
      clipRule: "evenodd"
    })
  });
}
a(tC, "IconWarningFill"), Hn();
var Toe = {
    neutral: "text-secondary",
    info: "text-brand",
    success: "text-success",
    warning: "text-warning",
    danger: "text-destructive"
  },
  Roe = {
    neutral: Ln(eC, {}),
    info: Ln(eC, {}),
    success: Ln(JS, {}),
    warning: Ln(tC, {}),
    danger: Ln(tC, {})
  },
  Aoe = {
    neutral: "bg-secondary",
    info: "bg-brand-subtle",
    success: "bg-success",
    warning: "bg-warning",
    danger: "bg-destructive"
  };
function Z8({
  children: e,
  className: t,
  icon: r,
  ref: o,
  tone: n = "neutral",
  variant: i = "default",
  ...c
}) {
  const s = r === void 0 ? Roe[n] : r;
  return AY("div", {
    ref: o,
    "data-slot": "xds-callout",
    role: "status",
    "aria-live": n === "danger" ? "assertive" : "polite",
    className: _e("text-primary flex w-full items-start gap-2 rounded-md p-3 text-start", i === "tint" ? Aoe[n] : "bg-secondary", t),
    ...c,
    children: [s != null && Ln("span", {
      "aria-hidden": !0,
      className: _e("flex h-5 shrink-0 items-center [&_svg]:size-6", Toe[n]),
      children: s
    }), Ln("div", {
      className: "grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-center [&>:not([data-slot=xds-callout-action])]:col-start-1",
      children: e
    })]
  });
}
a(Z8, "CalloutRoot");
function Q8({
  ref: e,
  ...t
}) {
  return Ln(ft, {
    ref: e,
    as: "p",
    weight: "medium",
    ...t
  });
}
a(Q8, "CalloutTitle");
function J8({
  ref: e,
  ...t
}) {
  return Ln(ft, {
    ref: e,
    as: "p",
    size: "subtext1",
    color: "secondary",
    ...t
  });
}
a(J8, "CalloutDescription");
function e9({
  className: e,
  ref: t,
  ...r
}) {
  return Ln("div", {
    ref: t,
    "data-slot": "xds-callout-action",
    className: _e("col-start-2 row-start-1 -my-1.5 ms-3 flex shrink-0 items-center gap-2", e),
    ...r
  });
}
a(e9, "CalloutAction");
var aa = Object.assign(Z8, {
  Title: Q8,
  Description: J8,
  Action: e9
});
function t9(e) {
  return HI("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    fill: "currentColor",
    "data-icon": "icon-chevron-left-sm",
    viewBox: "0 0 24 24",
    display: "flex",
    role: "img",
    width: "1em",
    height: "1em",
    ...e,
    children: HI("path", {
      d: "M13.91 7.5 9.41 12l4.5 4.5-1.41 1.41L6.59 12l5.91-5.91z"
    })
  });
}
a(t9, "IconChevronLeftSm");
function rC({
  onClose: e,
  onToppedUp: t,
  onBack: r,
  onSubmittingChange: o,
  titleRef: n
}) {
  return gt(My, {
    view: "auto-top-up",
    holdDueTopUp: !0,
    onSubmittingChange: o,
    onSettled: a(i => {
      i.kind === "rule-saved" ? e() : t(i);
    }, "onSettled"),
    children: gt(r9, {
      onClose: e,
      onBack: r,
      titleRef: n
    })
  });
}
a(rC, "AutoTopUpStep");
function r9({
  onClose: e,
  onBack: t,
  titleRef: r
}) {
  const o = _x($o),
    {
      state: n
    } = No(),
    {
      t: i
    } = mt();
  return n.wallet.status === "ready" ? gt(o9, {
    wallet: n.wallet.wallet,
    onClose: e,
    onBack: t,
    titleRef: r
  }) : pa(RY, {
    children: [gt(oC, {
      titleRef: r
    }), gt(o.Body, {
      children: n.wallet.status === "error" ? gt(aa, {
        tone: "danger",
        role: "alert",
        children: pa("div", {
          className: "flex items-center justify-between gap-3",
          children: [gt(ft, {
            size: "body",
            children: i("Could not load the credit balance")
          }), gt(pt, {
            size: "sm",
            variant: "secondary",
            onClick: n.wallet.retry,
            children: i("Try again")
          })]
        })
      }) : pa("div", {
        className: "flex flex-col gap-4",
        "aria-busy": !0,
        children: [gt(jr, {
          className: "h-10 w-full"
        }), gt(jr, {
          className: "h-10 w-full"
        }), gt(jr, {
          className: "h-10 w-full"
        })]
      })
    })]
  });
}
a(r9, "AutoTopUpBody");
function oC({
  hideClose: e,
  titleRef: t
}) {
  const r = _x($o),
    {
      t: o
    } = mt();
  return pa(r.Header, {
    hideClose: e,
    children: [gt(r.Title, {
      ref: t,
      tabIndex: t === void 0 ? void 0 : -1,
      children: o("Automatic top-ups")
    }), gt(r.Description, {
      className: "mt-1",
      children: o("Add credits when your balance is low.")
    })]
  });
}
a(oC, "AutoTopUpHeader");
function o9({
  wallet: e,
  onClose: t,
  onBack: r,
  titleRef: o
}) {
  const n = _x($o),
    {
      state: i,
      actions: c
    } = No(),
    {
      t: s
    } = mt(),
    {
      locale: m,
      client: l
    } = jt(),
    {
      refresh: u
    } = Es(),
    [d, p] = fm(!1),
    [h, f] = fm(!1),
    g = BI(null),
    [x, v] = fm(null);
  TY(() => {
    v(g.current?.closest('[role="dialog"]')?.parentElement ?? document.body);
  }, []);
  const w = e.availability.kind === "unavailable",
    y = l.capabilities.authed,
    b = Ep({
      provider: "STRIPE"
    }),
    C = b.status === "success" || b.status === "error",
    I = y && !w && b.status === "success" && b.paymentMethods.length === 0,
    E = BI(0),
    [S, T] = fm(!1),
    k = y && !w && !I && (!C || S);
  function A() {
    const K = E.current + 1;
    E.current = K, T(!0), u().finally(() => {
      E.current === K && T(!1);
    });
  }
  a(A, "handleRosterChange");
  const M = i.baselineRule?.enabled === !0,
    [R, _] = fm(null),
    B = i.failure === R ? null : i.failure,
    G = B === null ? null : n9(B, i.baselineRule, m, s),
    j = !I && B?.kind === "error" && B.code === "PAYMENT_METHOD_REQUIRED";
  async function L() {
    p(!0), await c.disable(), p(!1);
  }
  return a(L, "handleDisable"), pa(Ly, {
    className: "x-commerce contents",
    children: [gt(oC, {
      hideClose: i.submitting,
      titleRef: o
    }), pa(n.Body, {
      ref: g,
      className: "flex flex-col gap-4",
      children: [e.availability.kind === "unavailable" ? gt(aa, {
        tone: "warning",
        children: e.availability.reason === "not-permitted" ? s("Only a billing admin can manage credits for this account") : s("Prepaid credits are not available for this account yet")
      }) : null, G === null ? null : gt(aa, {
        tone: "danger",
        role: "alert",
        children: j ? pa("div", {
          className: "flex items-center justify-between gap-3",
          children: [gt(ft, {
            size: "body",
            children: G
          }), gt(pt, {
            size: "sm",
            variant: "secondary",
            onClick: a(() => {
              f(!0);
            }, "onClick"),
            children: s("Add Payment Method")
          })]
        }) : G
      }), I ? gt(ft, {
        size: "subtext1",
        color: "tertiary",
        children: s("Auto top-up charges the saved payment method. Add a payment method first.")
      }) : null, gt(nC, {
        field: "threshold",
        label: s("Top up when balance is below")
      }), gt(nC, {
        field: "autoTopUpAmount",
        label: s("Top up amount")
      })]
    }), pa(n.StepFooter, {
      className: "flex justify-end pt-2",
      children: [r === void 0 ? null : gt(pt, {
        variant: "ghost",
        className: _e(!M && "me-auto"),
        leading: gt(t9, {
          "aria-hidden": !0,
          className: "-ms-2 -me-1 rtl:-scale-x-100"
        }),
        disabled: i.submitting,
        onClick: r,
        children: s("Back")
      }), M ? gt(pt, {
        variant: "ghost",
        className: "me-auto",
        disabled: i.submitting || w,
        loading: d,
        onClick: a(() => {
          L();
        }, "onClick"),
        children: gt(ft, {
          as: "span",
          size: "inherit",
          weight: "inherit",
          color: "destructive",
          children: s("Turn Off")
        })
      }) : null, M || r !== void 0 ? null : gt(pt, {
        variant: "secondary",
        disabled: i.submitting,
        onClick: t,
        children: s("Cancel")
      }), I ? gt(pt, {
        className: "x-commerce-credits-primary",
        disabled: i.submitting,
        onClick: a(() => {
          f(!0);
        }, "onClick"),
        children: s("Add Payment Method")
      }) : k ? gt(pt, {
        className: "x-commerce-credits-primary",
        loading: !0,
        disabled: !0,
        children: s("Save")
      }) : gt(Dy, {
        render: a(({
          children: K,
          disabled: V
        }) => gt(pt, {
          render: gt("button", {
            type: "submit"
          }),
          className: "x-commerce-credits-primary",
          disabled: V,
          loading: i.submitting && !d,
          children: K
        }), "render")
      })]
    }), gt(HU, {
      container: x
    }), gt(q8, {
      open: h,
      container: x,
      onClose: a(() => {
        f(!1), j && _(i.failure);
      }, "onClose"),
      onRosterChange: A
    })]
  });
}
a(o9, "RuleView");
function n9(e, t, r, o) {
  if (e.kind === "rule-issue" || !e.ruleSaved || t === null) return Fy(e, o);
  const n = mo(t.amount, r, {
    trailingZeroDisplay: "stripIfInteger"
  });
  return e.kind === "declined" ? o("Auto top-up is set, but the {topUpAmount} charge failed. Try another card to add credits.", {
    topUpAmount: n
  }) : o("Auto top-up is set, but the {topUpAmount} charge failed. Try again later to add credits.", {
    topUpAmount: n
  });
}
a(n9, "ruleFailureMessage");
function nC({
  field: e,
  label: t
}) {
  const {
      meta: r
    } = No(),
    {
      locale: o
    } = jt(),
    {
      symbol: n,
      side: i
    } = cf(o, r.currencyCode),
    c = gt("span", {
      "aria-hidden": !0,
      children: n
    });
  return pa("div", {
    className: "flex flex-col gap-1.5",
    children: [gt(ft, {
      as: "label",
      htmlFor: r.fieldId(e),
      size: "subtext1",
      children: t
    }), gt(_y, {
      field: e,
      render: a(s => gt(cc, {
        ...s,
        error: s["aria-invalid"] === !0,
        placeholder: "0",
        prefix: i === "start" ? c : void 0,
        suffix: i === "end" ? c : void 0
      }), "render")
    }), gt(Oy, {
      field: e,
      className: "text-subtext3 text-destructive"
    })]
  });
}
a(nC, "RuleField"), xr(), fo();
function hh({
  settled: e,
  onDone: t,
  renderEmbeddedCheckout: r
}) {
  const o = zI($o),
    {
      t: n
    } = mt(),
    {
      locale: i
    } = jt(),
    c = NY(null);
  PY(() => {
    c.current?.focus();
  }, []);
  const {
      wallet: s,
      error: m
    } = Es(),
    l = a(g => mo(g, i, {
      trailingZeroDisplay: "stripIfInteger"
    }), "money"),
    u = s === void 0 || m !== void 0 ? null : mo(s.balance, i, {
      minorUnits: "floor"
    }),
    d = wr(pt, {
      variant: "primary",
      ref: c,
      onClick: t,
      children: n("Done")
    }),
    p = wr(pt, {
      variant: "secondary",
      onClick: t,
      children: n("Close")
    });
  if (e.kind === "inline") {
    const g = l(e.amount);
    return e.handoff.kind === "redirect" ? hm(cu, {
      title: n("Continue to payment"),
      description: n("Add a payment method to complete the {amount} top-up.", {
        amount: g
      }),
      children: [p, wr(pt, {
        variant: "primary",
        ref: c,
        render: wr("a", {
          href: e.handoff.url,
          rel: "noreferrer"
        }),
        children: n("Continue to payment")
      })]
    }) : hm(GI, {
      children: [hm(o.Header, {
        children: [wr(o.Title, {
          children: n("Add a payment method")
        }), wr(o.Description, {
          className: "mt-1",
          children: n("Complete the {amount} top-up below.", {
            amount: g
          })
        })]
      }), wr(o.Body, {
        children: r?.(e.handoff) ?? wr(aa, {
          tone: "info",
          children: n("This surface cannot collect a payment method inline yet.")
        })
      }), wr(o.Footer, {
        children: wr(pt, {
          variant: "ghost",
          ref: c,
          onClick: t,
          children: n("Close")
        })
      })]
    });
  }
  const {
      outcome: h
    } = e,
    f = l(h.amount);
  switch (h.kind) {
    case "succeeded":
      return wr(cu, {
        title: n("Credits added"),
        description: u === null ? n("Added {amount}.", {
          amount: f
        }) : n("Added {amount}. Your balance is now {balance}.", {
          amount: f,
          balance: u
        }),
        children: d
      });
    case "processing":
      return wr(cu, {
        title: n("Payment processing"),
        description: n("The {amount} charge is still being confirmed. The balance updates as soon as it settles.", {
          amount: f
        }),
        children: d
      });
    case "invoice":
      return hm(cu, {
        title: n("Pay the invoice to add credits"),
        description: n("An invoice for {amount} is on its way. The balance updates as soon as it is paid.", {
          amount: f
        }),
        children: [p, wr(pt, {
          variant: "primary",
          ref: c,
          render: wr("a", {
            href: h.invoiceUrl,
            target: "_blank",
            rel: "noreferrer"
          }),
          children: n("Open invoice")
        })]
      });
    default:
      return h;
  }
}
a(hh, "TopUpSettledView");
function cu({
  title: e,
  description: t,
  children: r
}) {
  const o = zI($o);
  return hm(GI, {
    children: [wr(o.Header, {
      children: wr(o.Title, {
        children: e
      })
    }), wr(o.Body, {
      className: "x-commerce pt-2",
      children: wr(o.Description, {
        children: t
      })
    }), wr(o.Footer, {
      className: "justify-end pt-2",
      children: r
    })]
  });
}
a(cu, "SettledLayout");
function aC({
  open: e,
  onOpenChange: t
}) {
  const [r, o] = WI(!1),
    n = KI(!1),
    {
      tracker: i
    } = jt(),
    c = KI(!1);
  MY(() => {
    e && (c.current = !1);
  }, [e]);
  const [s, m] = WI(null);
  !e && s !== null && m(null);
  function l() {
    i.track({
      name: "top_up_dismissed",
      view: "auto-top-up",
      submitted: c.current
    }), t(!1);
  }
  a(l, "close");
  function u(d) {
    if (d) {
      t(!0);
      return;
    }
    n.current || l();
  }
  return a(u, "handleOpenChange"), Pi(dt, {
    open: e,
    onOpenChange: u,
    size: "md",
    mobileSize: "md",
    portal: !1,
    disablePointerDismissal: r,
    children: s === null ? Pi(dt.Content, {
      className: "x-commerce x-commerce-modal-in text-body gap-4",
      backdropClassName: "x-commerce x-commerce-fade-in",
      children: e ? Pi($o, {
        value: Sy,
        children: Pi(rC, {
          onClose: l,
          onToppedUp: m,
          onSubmittingChange: a(d => {
            n.current = d, o(d), d && (c.current = !0);
          }, "onSubmittingChange")
        })
      }) : null
    }) : Pi(dt.Content, {
      className: "x-commerce x-commerce-modal-in text-body gap-4",
      backdropClassName: "x-commerce",
      children: Pi($o, {
        value: Sy,
        children: Pi(hh, {
          settled: s,
          onDone: l,
          renderEmbeddedCheckout: void 0
        })
      })
    })
  });
}
a(aC, "AutoTopUpModal"), Dq(), xr();