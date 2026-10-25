function uO(e) {
  const {
      client: t,
      provider: r,
      teamId: o,
      mode: n,
      canAdd: i,
      refresh: c,
      setupHandler: s,
      track: m,
      store: l,
      setPendingCount: u,
      setAttempt: d,
      setAdd: p,
      setAddMakeDefault: h,
      setCollectorReady: f
    } = e,
    {
      pending: g
    } = l;
  function x(E) {
    return !l.read().mounted || g.size > 0 ? !1 : (g.add(E), u(g.size), !0);
  }
  a(x, "begin");
  function v(E) {
    g.delete(E), l.read().mounted && u(g.size);
  }
  a(v, "finish");
  async function w(E, S, T) {
    let k = await E(),
      A = 0;
    for (; k.status === "requires-action";) {
      const M = A >= TO ? null : await s.whenRegistered(IO);
      if (M === null) throw new st("SETUP_ACTION_UNAVAILABLE", "no collector can complete the verification challenge", {
        retriable: !1
      });
      A += 1, m(S, "requires-action"), T(), await M.handleAction(k.action), k = await E();
    }
    return k.paymentMethod;
  }
  a(w, "settleSetup");
  function y(E) {
    try {
      l.read().onFixed?.(E);
    } catch (S) {
      console.error("[commerce-ui] onFixed threw", S);
    }
  }
  a(y, "notifyFixed");
  async function b() {
    if (t.paymentMethodActions.sync) {
      m("sync", "started");
      try {
        await t.syncPaymentInfo({
          teamId: o
        }), m("sync", "completed");
      } catch (E) {
        m("sync", "failed", E instanceof st ? {
          code: E.code
        } : ms);
      }
    }
    try {
      l.read().onRosterChange?.();
    } catch (E) {
      console.error("[commerce-ui] onRosterChange threw", E);
    }
  }
  a(b, "syncPaymentInfo");
  async function C(E, S, T) {
    const k = `${S}:${E}`;
    if (!x(k)) return !1;
    d(E, {
      kind: S,
      status: "submitting"
    }), m(S, "started");
    try {
      await T();
    } catch (A) {
      const M = A instanceof st ? {
        code: A.code,
        retriable: A.retriable
      } : ms;
      return m(S, "failed", M), d(E, {
        kind: S,
        status: "failed",
        failure: M
      }), !1;
    } finally {
      v(k);
    }
    return m(S, "completed"), d(E, void 0), !0;
  }
  a(C, "runRowMutation");
  async function I(E, S) {
    if (n === "fix") {
      d(E.paymentMethodId, {
        kind: "fix",
        status: "fixed"
      }), y(E);
      return;
    }
    if (!S || E.isDefault) return;
    const T = a(() => t.setDefaultPaymentMethod({
      provider: r,
      teamId: o,
      paymentMethodId: E.paymentMethodId,
      idempotencyKey: crypto.randomUUID()
    }), "setDefault");
    if (l.read().mounted) {
      await C(E.paymentMethodId, "set-default", T);
      return;
    }
    m("set-default", "started");
    try {
      await T(), m("set-default", "completed");
    } catch (k) {
      m("set-default", "failed", k instanceof st ? {
        code: k.code
      } : ms);
    }
  }
  return a(I, "settleAdded"), {
    refresh: c,
    openRemove(E) {
      g.size > 0 || d(E, {
        kind: "remove",
        status: "confirming"
      });
    },
    cancelRemove(E) {
      const S = l.read().attempts[E];
      S?.kind === "remove" && S.status !== "submitting" && d(E, void 0);
    },
    async confirmRemove(E) {
      const S = l.read().attempts[E];
      S?.kind !== "remove" || S.status === "submitting" || (await C(E, "remove", () => t.deletePaymentMethod({
        provider: r,
        teamId: o,
        paymentMethodId: E,
        idempotencyKey: crypto.randomUUID()
      }))) && (await b());
    },
    async setDefault(E) {
      (await C(E, "set-default", () => t.setDefaultPaymentMethod({
        provider: r,
        teamId: o,
        paymentMethodId: E,
        idempotencyKey: crypto.randomUUID()
      }))) && (await b());
    },
    async chooseForRenewal(E) {
      const S = `fix:${E}`;
      if (!x(S)) return;
      d(E, {
        kind: "fix",
        status: "submitting"
      }), m("fix", "started");
      const T = crypto.randomUUID();
      let k;
      try {
        k = await w(() => t.fixPaymentMethod({
          provider: r,
          teamId: o,
          paymentMethodId: E,
          idempotencyKey: T
        }), "fix", () => d(E, {
          kind: "fix",
          status: "requires-action"
        }));
      } catch (A) {
        const M = A instanceof st ? {
          code: A.code,
          retriable: A.retriable,
          declineReason: A.declineReason
        } : ms;
        m("fix", "failed", M), d(E, {
          kind: "fix",
          status: "failed",
          failure: M
        });
        return;
      } finally {
        v(S);
      }
      m("fix", "completed"), d(E, {
        kind: "fix",
        status: "fixed"
      }), y(k), await b();
    },
    dismissAttempt(E) {
      const S = l.read().attempts[E];
      S !== void 0 && S.status !== "submitting" && d(E, void 0);
    },
    beginAdd() {
      !i || g.size > 0 || (f(!1), p({
        status: "collecting",
        makeDefault: !1
      }));
    },
    cancelAdd() {
      const {
        add: E
      } = l.read();
      E.status === "submitting" || E.status === "requires-action" || (f(!1), p({
        status: "idle"
      }));
    },
    setAddMakeDefault: h,
    async submitAdd({
      billingAddress: E
    } = {}) {
      const {
        add: S
      } = l.read();
      if (S.status !== "collecting" && S.status !== "failed") return;
      const T = s.handle();
      if (T === null || !x("add")) return;
      const {
          makeDefault: k
        } = S,
        A = crypto.randomUUID();
      p({
        status: "submitting",
        idempotencyKey: A,
        makeDefault: k
      });
      const M = n === "fix" ? "fix" : "add";
      let R = !1,
        _;
      try {
        const B = await T.resolvePaymentMethod({
          billingAddress: E
        });
        if (B === "invalid") {
          l.read().mounted && p({
            status: "collecting",
            makeDefault: k
          });
          return;
        }
        m(M, "started"), R = !0;
        const G = {
          provider: r,
          teamId: o,
          paymentMethodId: B.paymentMethodId,
          idempotencyKey: A
        };
        _ = await w(() => n === "fix" ? t.fixPaymentMethod(G) : t.savePaymentMethod({
          ...G,
          billingAddress: E
        }), M, () => {
          l.read().mounted && p({
            status: "requires-action",
            idempotencyKey: A,
            makeDefault: k
          });
        });
      } catch (B) {
        const G = B instanceof st ? {
          code: B.code,
          retriable: B.retriable,
          declineReason: B.declineReason
        } : ms;
        R || m(M, "started"), m(M, "failed", G), l.read().mounted && p({
          status: "failed",
          makeDefault: k,
          failure: G
        });
        return;
      } finally {
        v("add");
      }
      m(M, "completed"), l.read().mounted && (f(!1), p({
        status: "added",
        paymentMethod: _
      })), await I(_, k), await b();
    },
    setCollectorReady: f
  };
}
function dO({
  children: e,
  provider: t = "STRIPE",
  teamId: r,
  mode: o = "manage",
  onFixed: n,
  onRosterChange: i,
  stripePublishableKey: c
}) {
  const {
      client: s,
      tracker: m,
      stripePublishableKey: l
    } = jt(),
    u = tO(),
    d = u.publishableKey ?? (u.status === "error" ? c ?? l : void 0),
    [p, h] = Ci(null),
    f = p?.client === s ? p.publishableKey : void 0;
  f === void 0 && d !== void 0 && h({
    client: s,
    publishableKey: d
  });
  const g = f ?? d,
    x = Ep({
      provider: t,
      teamId: r
    }),
    [v, w] = Ci({}),
    [y, b] = Ci({
      status: "idle"
    }),
    [C, I] = Ci(!1),
    [E, S] = Ci(0),
    [T] = Ci(sO),
    [k] = Ci(lO);
  gk(() => {
    k.write({
      add: y,
      attempts: v,
      onFixed: n,
      onRosterChange: i
    });
  }), gk(() => (k.write({
    mounted: !0
  }), () => {
    k.write({
      mounted: !1
    });
  }), [k]);
  const A = new Set(x.paymentMethods.map(z => z.paymentMethodId)),
    M = Object.keys(v).filter(z => !A.has(z) && v[z]?.status !== "submitting");
  M.length > 0 && x.status === "success" && w(z => Object.fromEntries(Object.entries(z).filter(([ne]) => !M.includes(ne))));
  const R = s.paymentMethodActions,
    _ = o === "fix" ? R.fix : R.save,
    B = _ && g !== void 0;
  let G = "ready";
  g === void 0 && (u.status === "loading" ? G = "loading" : s.servesStripePublishableKey ? G = "unavailable" : G = "unconfigured");
  const j = R.fix && (g !== void 0 || u.status !== "loading"),
    {
      refresh: L
    } = x,
    {
      refresh: K
    } = u,
    V = ZK(() => Promise.all([L(), K()]).then(a(function () {}, "discardResults")), [L, K]),
    W = gx(() => uO({
      canAdd: B,
      client: s,
      mode: o,
      provider: t,
      refresh: V,
      setAdd: b,
      setAddMakeDefault(z) {
        b(ne => ne.status === "collecting" || ne.status === "failed" ? {
          ...ne,
          makeDefault: z
        } : ne);
      },
      setAttempt(z, ne) {
        k.read().mounted && w(pe => {
          const me = {
            ...pe
          };
          return ne === void 0 ? delete me[z] : me[z] = ne, me;
        });
      },
      setCollectorReady: I,
      setPendingCount: S,
      setupHandler: T,
      store: k,
      teamId: r,
      track(z, ne, pe) {
        const me = {
          name: "payment_method_action",
          action: z,
          status: ne,
          billingPlatform: t
        };
        pe !== void 0 && (me.errorCode = pe.code), pe?.declineReason !== void 0 && (me.declineReason = pe.declineReason), m.track(me);
      }
    }), [B, s, o, t, V, b, w, I, S, T, k, r, m]),
    ee = gx(() => ({
      actions: W,
      add: y,
      attempts: v,
      busy: E > 0,
      canAdd: B,
      canFix: j,
      canRemove: R.delete,
      canSetDefault: R.setDefault,
      canVault: _,
      collectorReady: C,
      error: x.error,
      isRevalidating: x.isRevalidating,
      mode: o,
      paymentMethods: x.paymentMethods,
      provider: t,
      publishableKey: g,
      publishableKeyStatus: G,
      status: x.status,
      teamId: r
    }), [R.delete, R.setDefault, W, y, v, B, j, C, o, E, t, g, G, x.error, _, x.isRevalidating, x.paymentMethods, x.status, r]),
    Z = gx(() => ({
      management: ee,
      setupHandler: T
    }), [ee, T]);
  return uo(vb.Provider, {
    value: Z,
    children: e
  });
}
function Zn({
  children: e,
  className: t,
  disabled: r,
  onClick: o,
  render: n
}) {
  return n !== void 0 ? n({
    children: e,
    disabled: r,
    onClick: o,
    type: "button"
  }) : uo("button", {
    type: "button",
    className: t,
    disabled: r,
    onClick: o,
    children: e
  });
}
function pO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.paymentMethods.find(m => m.paymentMethodId === e),
    s = i.attempts[e];
  return !i.canSetDefault || i.mode === "fix" || c === void 0 || c.isDefault || s?.kind === "remove" ? null : uo(Zn, {
    className: t,
    disabled: i.busy,
    onClick: a(() => void i.actions.setDefault(e), "onClick"),
    render: r,
    children: o ?? n("Set as default")
  });
}
function fO(e, t) {
  return t.canRemove && !e.isDefault && t.paymentMethods.length > 1;
}
function hO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.paymentMethods.find(m => m.paymentMethodId === e),
    s = i.attempts[e];
  return c === void 0 || !fO(c, i) || s?.kind === "remove" || s?.status === "submitting" || s?.status === "requires-action" ? null : uo(Zn, {
    className: t,
    disabled: i.busy,
    onClick: a(() => i.actions.openRemove(e), "onClick"),
    render: r,
    children: o ?? n("Remove")
  });
}
function xO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.attempts[e];
  return c?.kind !== "remove" || c.status === "failed" ? null : uo(Zn, {
    className: t,
    disabled: i.busy,
    onClick: a(() => void i.actions.confirmRemove(e), "onClick"),
    render: r,
    children: o ?? n("Confirm removal")
  });
}
function gO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.attempts[e];
  return c?.kind !== "remove" || c.status === "submitting" ? null : uo(Zn, {
    className: t,
    onClick: a(() => i.actions.cancelRemove(e), "onClick"),
    render: r,
    children: o ?? (c.status === "failed" ? n("Done") : n("Keep"))
  });
}
function vO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.attempts[e];
  return c?.status !== "failed" || c.kind === "remove" ? null : uo(Zn, {
    className: t,
    onClick: a(() => i.actions.dismissAttempt(e), "onClick"),
    render: r,
    children: o ?? n("Done")
  });
}
function bO({
  paymentMethodId: e,
  className: t,
  render: r,
  children: o
}) {
  const {
      t: n
    } = mt(),
    i = gr(),
    c = i.attempts[e];
  if (i.mode !== "fix" || !i.canFix || c !== void 0 && c.kind !== "fix" || c?.status === "fixed") return null;
  const s = c?.status === "submitting" || c?.status === "requires-action";
  return uo(Zn, {
    className: t,
    disabled: i.busy && !s,
    onClick: a(() => void i.actions.chooseForRenewal(e), "onClick"),
    render: r,
    children: o ?? (c?.status === "failed" ? n("Try again") : n("Use this card"))
  });
}
function wO({
  className: e,
  render: t,
  children: r
}) {
  const {
      t: o
    } = mt(),
    n = gr();
  return !n.canAdd || n.add.status !== "idle" && n.add.status !== "added" ? null : uo(Zn, {
    className: e,
    disabled: n.busy,
    onClick: n.actions.beginAdd,
    render: t,
    children: r ?? o("Add payment method")
  });
}
function yO({
  className: e,
  render: t,
  children: r
}) {
  const {
      t: o
    } = mt(),
    n = gr(),
    {
      add: i
    } = n;
  if (i.status === "idle" || i.status === "added") return null;
  const c = i.status === "submitting" || i.status === "requires-action";
  return uo(Zn, {
    className: e,
    disabled: c || !n.collectorReady || n.busy,
    onClick: a(() => void n.actions.submitAdd(), "onClick"),
    render: t,
    children: r ?? (i.status === "failed" ? o("Try again") : n.mode === "fix" ? o("Use this card") : o("Save card"))
  });
}
function xb({
  className: e,
  render: t,
  children: r
}) {
  const {
      t: o
    } = mt(),
    n = gr(),
    {
      add: i
    } = n;
  return i.status === "idle" || i.status === "added" ? null : uo(Zn, {
    className: e,
    disabled: i.status === "submitting" || i.status === "requires-action",
    onClick: n.actions.cancelAdd,
    render: t,
    children: r ?? o("Cancel")
  });
}
function SO({
  className: e
}) {
  const {
      t
    } = mt(),
    {
      add: r
    } = gr();
  return r.status !== "failed" ? null : uo("p", {
    role: "alert",
    className: e,
    children: pb(r.failure, t)
  });
}
function CO({
  paymentMethodId: e,
  className: t
}) {
  const {
      t: r
    } = mt(),
    {
      attempts: o
    } = gr(),
    n = o[e];
  return n?.status !== "failed" ? null : uo("p", {
    role: "alert",
    className: t,
    children: pb(n.failure, r)
  });
}
function EO({
  className: e
}) {
  const {
      t
    } = mt(),
    r = gr();
  if (!r.busy) return null;
  const o = r.add.status === "submitting" || r.add.status === "requires-action";
  return uo("p", {
    role: "status",
    className: e,
    children: t(o ? "Saving your payment method." : "Updating your payment methods.")
  });
}
var gb,
  kO,
  IO,
  vb,
  TO,
  ms,
  bb = N({
    "payment-methods.js"() {
      "use client";

      xr(), db(), AZ(), PZ(), fo(), Uo(), gb = {
        ADDRESS_INVALID: a(e => e("Check your address"), "ADDRESS_INVALID"),
        ADDRESS_REQUIRED: a(e => e("This card needs a billing address before it can be your default."), "ADDRESS_REQUIRED"),
        BILLING_COUNTRY_MISMATCH: a(e => e("This card's billing address must be in the country your subscription is billed in."), "BILLING_COUNTRY_MISMATCH"),
        PAYMENT_METHOD_ALREADY_ATTACHED: a(e => e("This card can't be used here. Try a different card."), "PAYMENT_METHOD_ALREADY_ATTACHED"),
        PAYMENT_METHOD_IN_USE: a(e => e("This payment method is in use by a subscription and can\u2019t be removed."), "PAYMENT_METHOD_IN_USE"),
        PAYMENT_METHOD_IS_DEFAULT: a(e => e("Set another payment method as default before removing this one."), "PAYMENT_METHOD_IS_DEFAULT"),
        PAYMENT_METHOD_NOT_FOUND: a(e => e("This payment method is no longer saved."), "PAYMENT_METHOD_NOT_FOUND"),
        PAYMENT_METHOD_NOT_VERIFIED: a(e => e("This card couldn't be verified. Try a different card."), "PAYMENT_METHOD_NOT_VERIFIED"),
        PAYMENT_METHOD_REJECTED: a(e => e("Your payment method was declined."), "PAYMENT_METHOD_REJECTED"),
        SETUP_ACTION_FAILED: a(e => e("Card verification failed. Try again or use a different card."), "SETUP_ACTION_FAILED"),
        SETUP_ACTION_UNAVAILABLE: a(e => e("This card needs verification, which isn\u2019t available right now."), "SETUP_ACTION_UNAVAILABLE"),
        SUBJECT_REQUIRED: a(e => e("Sign in to manage your payment methods."), "SUBJECT_REQUIRED")
      }, a(iO, "isPaymentMethodErrorCode"), a(pb, "describePaymentMethodFailure"), kO = {
        kakao_pay: a(e => e("Kakao Pay"), "kakao_pay"),
        naver_pay: a(e => e("Naver Pay"), "naver_pay")
      }, a(kp, "describePaymentMethod"), a(fb, "isPaymentMethodExpired"), a(cO, "describePaymentMethodExpiry"), IO = 15e3, a(sO, "createSetupHandlerSlot"), vb = XK(null), a(hb, "usePaymentMethodsContext"), a(gr, "usePaymentMethodsManagement"), a(mO, "usePaymentMethodSetupHandler"), TO = 1, ms = {
        code: "TRANSPORT_FAILURE",
        retriable: !0
      }, a(lO, "createPaymentMethodsStore"), a(uO, "createPaymentMethodsActions"), a(dO, "PaymentMethodsProvider"), a(Zn, "PaymentMethodControl"), a(pO, "PaymentMethodSetDefault"), a(fO, "isPaymentMethodRemovable"), a(hO, "PaymentMethodRemove"), a(xO, "PaymentMethodRemoveConfirm"), a(gO, "PaymentMethodRemoveCancel"), a(vO, "PaymentMethodAttemptDismiss"), a(bO, "PaymentMethodUseForRenewal"), a(wO, "PaymentMethodAdd"), a(yO, "PaymentMethodAddSubmit"), a(xb, "PaymentMethodAddCancel"), a(SO, "PaymentMethodAddError"), a(CO, "PaymentMethodRowError"), a(EO, "PaymentMethodsBusy");
    }
  }),
  RO = {};
Yr(RO, {
  Elements: () => wb,
  ExpressCheckoutElement: () => AO,
  PaymentElement: () => yb,
  loadStripe: () => PO,
  useElements: () => Sb,
  useStripe: () => Cb
});
function wb() {
  return null;
}
function AO() {
  return null;
}
function yb() {
  return null;
}
function Sb() {
  return null;
}
function Cb() {
  return null;
}
async function PO() {
  return null;
}
var NO = N({
  "stripe-stub.js"() {
    "use strict";

    a(wb, "Elements"), a(AO, "ExpressCheckoutElement"), a(yb, "PaymentElement"), a(Sb, "useElements"), a(Cb, "useStripe"), a(PO, "loadStripe");
  }
});
async function MO(e) {
  try {
    const {
      loadStripe: t
    } = await Promise.resolve().then(() => (NO(), RO));
    return await t(e);
  } catch (t) {
    return console.error("[commerce-ui] Stripe.js failed to load", t), null;
  }
}
function _O(e, t) {
  const [r] = e7(() => MO(e)),
    o = JK(t);
  return vk(() => {
    o.current = t;
  }), vk(() => {
    let n = !0;
    return r.then(a(function (c) {
      c === null && n && o.current?.();
    }, "reportMissingStripe")), a(function () {
      n = !1;
    }, "unmount");
  }, [r]), r;
}
var NZ = N({
    "use-stripe-js.js"() {
      "use client";

      a(MO, "loadStripeJs"), a(_O, "useStripeJs");
    }
  }),
  OO,
  MZ = N({
    "phone-viewport.js"() {
      OO = "(width < 512px)";
    }
  }),
  DO,
  _Z = N({
    "use-media-query.js"() {
      "use client";

      DO = a((e, t = !1) => {
        const r = t7(i => {
          if (globalThis.window?.matchMedia == null) return () => {};
          const c = globalThis.window.matchMedia(e);
          return c.addEventListener("change", i), () => {
            c.removeEventListener("change", i);
          };
        }, [e]);
        return r7(r, a(() => globalThis.window?.matchMedia == null ? t : globalThis.window.matchMedia(e).matches, "getSnapshot"), a(() => t, "getServerSnapshot"));
      }, "useMediaQuery");
    }
  });
function Eb({
  dark: e,
  read: t,
  cardOnly: r = !1,
  largeInputText: o = !1,
  inputSize: n = "md"
}) {
  function i(p) {
    const h = t(p).trim();
    return h === "" ? void 0 : h;
  }
  a(i, "token");
  const c = Number.parseFloat(t("--x-radius-m")) || 1;
  function s(p) {
    return `${Math.round(p * c)}px`;
  }
  a(s, "radius");
  const m = {
    fontSizeBase: o ? "16px" : "15px",
    fontSizeSm: "13px",
    fontFamily: "ui-sans-serif, system-ui, sans-serif",
    borderRadius: s(8),
    gridColumnSpacing: "8px"
  };
  r && (m.labelSpacing = "0px");
  for (const [p, h] of Object.entries({
    colorPrimary: "--x-ring",
    colorText: "--x-fg-primary",
    accordionItemLabelColorText: "--x-fg-primary",
    accordionItemLabelSelectedColorText: "--x-fg-primary",
    iconColor: "--x-fg-primary",
    colorTextSecondary: "--x-fg-secondary",
    colorTextPlaceholder: "--x-fg-tertiary",
    colorDanger: "--x-fg-destructive",
    colorBackground: "--x-bg-modal"
  })) {
    const f = i(h);
    f !== void 0 && (m[p] = f);
  }
  const l = i("--x-border-normal"),
    u = i("--x-fg-destructive"),
    d = {
      ".PickerItem": {
        fontSize: "13px",
        padding: "8px 10px"
      },
      ".AccordionItem": {
        padding: "16px"
      }
    };
  return l !== void 0 && r && (d[".Label"] = {
    fontSize: "1px",
    lineHeight: "0px",
    margin: "0px",
    opacity: "0",
    padding: "0px"
  }), l !== void 0 && (d[".Input"] = {
    backgroundColor: i("--x-bg-primary") ?? "transparent",
    border: `1px solid ${l}`,
    borderRadius: s(8),
    boxShadow: "none",
    ...VO[n]
  }, d[".Input:focus"] = {
    borderColor: i("--x-fg-alpha-20") ?? l,
    boxShadow: "none",
    outline: "none"
  }, d[".AccordionItem"] = {
    ...d[".AccordionItem"],
    backgroundColor: "transparent",
    border: `1px solid ${l}`,
    borderRadius: s(12),
    boxShadow: "none",
    fontSize: "15px",
    fontWeight: "500"
  }, m.accordionItemSpacing = "8px", d[".AccordionItem--selected"] = {
    color: i("--x-fg-primary") ?? "inherit"
  }, d[".Block"] = {
    backgroundColor: "transparent",
    border: `1px solid ${l}`,
    borderRadius: s(12),
    boxShadow: "none"
  }), u !== void 0 && (d[".Input--invalid"] = {
    borderColor: u,
    boxShadow: "none"
  }), {
    theme: e ? "night" : "stripe",
    labels: "above",
    variables: m,
    rules: d
  };
}
function kb(e, t) {
  const r = getComputedStyle(e);
  return Eb({
    ...t,
    dark: e.closest("[data-theme]")?.getAttribute("data-theme") === "dark",
    read: a(o => r.getPropertyValue(o), "read")
  });
}
function Ib(e, t) {
  return JSON.stringify(e) === JSON.stringify(t) ? e : t;
}
function LO({
  cardOnly: e = !1,
  inputSize: t = "md"
} = {}) {
  const r = n7(null),
    o = DO(FO),
    [n, i] = a7(() => Eb({
      cardOnly: e,
      dark: !1,
      inputSize: t,
      largeInputText: o,
      read: a(() => "", "read")
    }));
  function c(s) {
    r.current = s, s !== null && i(m => Ib(m, kb(s, {
      cardOnly: e,
      inputSize: t,
      largeInputText: o
    })));
  }
  return a(c, "attachContainer"), o7(() => {
    const s = new MutationObserver(() => {
      const m = r.current;
      m !== null && i(l => Ib(l, kb(m, {
        cardOnly: e,
        inputSize: t,
        largeInputText: o
      })));
    });
    return s.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme"],
      subtree: !0
    }), () => s.disconnect();
  }, [e, t, o]), {
    appearance: n,
    attachContainer: c
  };
}
var FO,
  VO,
  OZ = N({
    "use-stripe-scope-appearance.js"() {
      "use client";

      MZ(), _Z(), FO = `${OO}, (pointer: coarse)`, VO = {
        md: {
          lineHeight: "20px",
          padding: "9px 16px"
        },
        "md-lg": {
          lineHeight: "21px",
          padding: "10px 16px"
        }
      }, a(Eb, "buildStripeAppearance"), a(kb, "resolveScopeAppearance"), a(Ib, "unchangedAppearance"), a(LO, "useStripeScopeAppearance");
    }
  }),
  BO = {};
Yr(BO, {
  StripeSetupPayment: () => UO
});
function UO({
  className: e,
  collectsBillingAddress: t = !1,
  currency: r,
  onLoadFailed: o
}) {
  const n = gr(),
    {
      appearance: i,
      attachContainer: c
    } = LO(),
    {
      publishableKey: s
    } = n;
  return s === void 0 ? null : Tc(HO, {
    publishableKey: s,
    currency: r,
    appearance: i,
    onLoadFailed: o,
    children: Tc(jO, {
      className: e,
      collectsBillingAddress: t,
      containerRef: c,
      onLoadFailed: o
    })
  }, s);
}
function jO({
  className: e,
  collectsBillingAddress: t,
  containerRef: r,
  onLoadFailed: o
}) {
  const [n, i] = s7(null),
    c = gr(),
    {
      add: s
    } = c,
    {
      setCollectorReady: m
    } = c.actions,
    l = s.status === "collecting" || s.status === "submitting" || s.status === "requires-action" || s.status === "failed";
  return !l && n !== null && i(null), i7(() => {
    if (l) return a(function () {
      m(!1);
    }, "unmountedWhileCollecting");
  }, [m, l]), bk(m7, {
    children: [Tc(zO, {
      collectsBillingAddress: t,
      onTokenizeError: i
    }), l ? bk("div", {
      ref: r,
      className: e,
      children: [Tc(yb, {
        options: t ? GO : Tb,
        onReady: a(() => m(!0), "onReady"),
        onLoadError: a(() => o?.(), "onLoadError")
      }), n === null ? null : Tc("p", {
        role: "alert",
        children: n
      })]
    }) : null]
  });
}
function HO({
  children: e,
  currency: t,
  appearance: r,
  publishableKey: o,
  onLoadFailed: n
}) {
  const i = _O(o, n),
    c = {
      mode: "setup",
      paymentMethodCreation: "manual",
      paymentMethodTypes: ["card"],
      loader: "never",
      appearance: r
    };
  return t !== void 0 && (c.currency = t.toLowerCase()), Tc(wb, {
    stripe: i,
    options: c,
    children: e
  });
}
function zO({
  collectsBillingAddress: e,
  onTokenizeError: t
}) {
  const r = Cb(),
    o = Sb(),
    {
      t: n
    } = mt(),
    i = c7(() => r === null ? null : {
      async resolvePaymentMethod({
        billingAddress: c
      } = {}) {
        if (t(null), o === null || e && c === void 0) return "invalid";
        const s = await o.submit();
        if (s.error !== void 0) return s.error.type !== "validation_error" && t(s.error.message ?? n("Something went wrong. Try again.")), "invalid";
        const m = await r.createPaymentMethod(c === void 0 ? {
          elements: o
        } : {
          elements: o,
          params: {
            billing_details: {
              address: {
                country: c.regionCode,
                postal_code: c.postalCode,
                state: c.administrativeAreaCode,
                line1: c.addressLines?.[0],
                line2: c.addressLines?.[1],
                city: c.locality
              }
            }
          }
        });
        return m.error !== void 0 ? (m.error.type !== "validation_error" && t(m.error.message ?? n("Something went wrong. Try again.")), "invalid") : {
          paymentMethodId: m.paymentMethod.id
        };
      },
      async handleAction(c) {
        if (c.kind !== "stripe-setup-action") throw new Error(`Stripe setup handler cannot handle a '${c.kind}' action`);
        const {
          error: s
        } = await r.handleNextAction({
          clientSecret: c.clientSecret
        });
        if (s !== void 0) throw new st("SETUP_ACTION_FAILED", s.message ?? "Stripe setup action failed", {
          retriable: !0
        });
      }
    }, [e, o, t, r, n]);
  return mO(i), null;
}
var Tb,
  GO,
  DZ = N({
    "stripe-setup-payment.js"() {
      "use client";

      NZ(), OZ(), bb(), fo(), Uo(), NO(), a(UO, "StripeSetupPayment"), Tb = {
        wallets: {
          link: "never"
        }
      }, GO = {
        ...Tb,
        fields: {
          billingDetails: {
            address: {
              country: "never",
              postalCode: "never"
            }
          }
        }
      }, a(jO, "StripeSetupCollection"), a(HO, "LoadedStripeElements"), a(zO, "RegisterStripeAsSetupHandler");
    }
  });
function Rb(e) {
  const t = l7.useRef(!0);
  t.current && (t.current = !1, e());
}
var KO = N({
  "useOnFirstRender.mjs"() {
    "use client";

    a(Rb, "useOnFirstRender");
  }
});
function ji({
  controlled: e,
  default: t,
  name: r,
  state: o = "value"
}) {
  const {
      current: n
    } = vx.useRef(e !== void 0),
    [i, c] = vx.useState(t),
    s = n && e !== void 0 ? e : i,
    m = vx.useCallback(l => {
      n || c(l);
    }, []);
  return [s, m];
}
var Ab = N({
    "useControlled.mjs"() {
      "use client";

      a(ji, "useControlled");
    }
  }),
  ls = N({
    "noop.mjs"() {
      yr();
    }
  }),
  WO,
  $O,
  LZ = N({
    "FieldControlDataAttributes.mjs"() {
      WO = "data-valid", $O = "data-invalid";
    }
  }),
  YO,
  Pb,
  XO,
  us,
  Hi = N({
    "constants.mjs"() {
      LZ(), YO = {
        badInput: !1,
        customError: !1,
        patternMismatch: !1,
        rangeOverflow: !1,
        rangeUnderflow: !1,
        stepMismatch: !1,
        tooLong: !1,
        tooShort: !1,
        typeMismatch: !1,
        valid: null,
        valueMissing: !1
      }, Pb = {
        valid: null,
        touched: !1,
        dirty: !1,
        filled: !1,
        focused: !1
      }, XO = {
        disabled: !1,
        ...Pb
      }, us = {
        valid(e) {
          return e === null ? null : e ? {
            [WO]: ""
          } : {
            [$O]: ""
          };
        }
      };
    }
  });
function Go(e = !0) {
  const t = wk.useContext(Mb);
  if (t.setValidityData === At && !e) throw new Error(zt(28));
  return t;
}
var Nb,
  Mb,
  vn = N({
    "FieldRootContext.mjs"() {
      "use client";

      ur(), yr(), ls(), Hi(), Nb = {
        invalid: void 0,
        name: void 0,
        validityData: {
          state: YO,
          errors: [],
          error: "",
          value: "",
          initialValue: null
        },
        setValidityData: At,
        disabled: void 0,
        setTouched: At,
        setDirty: At,
        setFilled: At,
        setFocused: At,
        validationMode: "onSubmit",
        shouldValidateOnChange: a(() => !1, "shouldValidateOnChange"),
        state: XO,
        registerFieldControl: At,
        validation: {
          getValidationProps: a((e, t = Wt) => t, "getValidationProps"),
          inputRef: {
            current: null
          },
          registeredInputs: new Map(),
          registerInput: At,
          getInputControl: a(() => null, "getInputControl"),
          commit: a(async () => {}, "commit"),
          change: At
        }
      }, Mb = wk.createContext(Nb), a(Go, "useFieldRootContext");
    }
  });
function Ip(e, t, r, o, n = !0, i) {
  const {
      registerFieldControl: c
    } = Go(),
    s = Dr(() => Symbol());
  Oe(() => {
    const m = s.current;
    if (!n) {
      c(m, void 0);
      return;
    }
    c(m, {
      controlRef: e,
      getValue: o,
      id: t,
      name: i,
      value: r
    });
  }, [e, n, o, t, i, c, s, r]), Oe(() => {
    const m = s.current;
    return () => {
      c(m, void 0);
    };
  }, [c, s]);
}
var _b = N({
  "useRegisterFieldControl.mjs"() {
    "use client";

    bt(), Co(), vn(), a(Ip, "useRegisterFieldControl");
  }
});
function zi() {
  return yk.useContext(qO);
}
var qO,
  ds = N({
    "LabelableContext.mjs"() {
      "use client";

      ls(), qO = yk.createContext({
        controlId: void 0,
        registerControlId: At,
        resetControlId: At,
        labelId: void 0,
        setLabelId: At,
        messageIds: [],
        setMessageIds: At,
        getDescriptionProps: a(e => e, "getDescriptionProps")
      }), a(zi, "useLabelableContext");
    }
  });
function ps(e = {}) {
  const {
      id: t,
      enabled: r = !0
    } = e,
    {
      controlId: o,
      registerControlId: n,
      resetControlId: i
    } = zi(),
    c = fn(),
    s = Dr(() => Symbol()),
    m = Sk.useRef(!1),
    l = Sk.useRef(!1),
    u = Fe(() => {
      !m.current || n === At || (m.current = !1, n(s.current, void 0));
    });
  return Oe(() => {
    if (!r || n === At) {
      u();
      return;
    }
    let d;
    if (t !== void 0) l.current = !0, d = t;else if (l.current) d = c;else {
      i();
      return;
    }
    if (d === void 0) {
      u();
      return;
    }
    m.current = !0, n(s.current, d);
  }, [t, r, n, i, c, s, u]), Oe(() => u, [u]), (r ? o : void 0) ?? t ?? c;
}
var vl = N({
  "useLabelableId.mjs"() {
    "use client";

    bt(), $t(), Co(), ls(), Kn(), ds(), a(ps, "useLabelableId");
  }
});
function ZO(e, t, r = Object.is) {
  const {
    length: o
  } = e;
  if (o !== t.length) return !1;
  for (let n = 0; n < o; n += 1) if (!r(e[n], t[n])) return !1;
  return !0;
}
var FZ = N({
  "areArraysEqual.mjs"() {
    a(ZO, "areArraysEqual");
  }
});
function Ro(e, t, r) {
  return e == null || t == null ? Object.is(e, t) : r(e, t);
}
function Ob(e, t, r) {
  return Array.isArray(e) && Array.isArray(t) ? !ZO(e, t, (o, n) => Ro(o, n, r)) : e !== t;
}
function bl(e, t, r) {
  return e ? e.some(o => o === void 0 ? !1 : Ro(t, o, r)) : !1;
}
function ni(e, t, r) {
  return e ? e.findIndex(o => o === void 0 ? !1 : Ro(o, t, r)) : -1;
}
function QO(e, t) {
  if (t !== wl) return o => bl(e, o, t);
  const r = new Set(e);
  return r.delete(void 0), o => r.has(o) && (o !== 0 || e.some(n => Object.is(o, n)));
}
function fs(e, t, r, o) {
  const n = o && Array.isArray(t) ? e.findIndex(QO(t, r)) : ni(e, t, r);
  return n === -1 ? null : n;
}
function Db(e, t, r, o, n, i) {
  return bl(o, t, n) ? i != null && e > i && bl(o, r[i], n) ? i : e : e === i ? fs(r, o, n, !0) : i;
}
function Lb(e, t, r) {
  return e.filter(o => !Ro(t, o, r));
}
var wl,
  Ia = N({
    "itemEquality.mjs"() {
      FZ(), wl = a((e, t) => Object.is(e, t), "defaultItemEquality"), a(Ro, "compareItemEquality"), a(Ob, "isSelectedValueDirty"), a(bl, "selectedValueIncludes"), a(ni, "findItemIndex"), a(QO, "createSelectionMatcher"), a(fs, "findSelectionIndex"), a(Db, "resolveSelectedIndex"), a(Lb, "removeItem");
    }
  });
function Tp(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
var VZ = N({
  "serializeValue.mjs"() {
    a(Tp, "serializeValue");
  }
});
function JO(e) {
  return typeof e == "object" && e != null && Array.isArray(e.items);
}
function Rp(e) {
  return JO(e?.[0]);
}
function hs(e) {
  return Rp(e) ? e.flatMap(t => t.items) : e;
}
function Fb(e) {
  if (!Array.isArray(e)) return e != null && "null" in e;
  const t = e;
  if (Rp(t)) {
    for (const r of t) for (const o of r.items) if (o && o.value == null && o.label != null) return !0;
    return !1;
  }
  for (const r of t) if (r && r.value == null && r.label != null) return !0;
  return !1;
}
function bn(e, t) {
  if (t && e != null) return t(e) ?? "";
  if (e && typeof e == "object") {
    if ("label" in e && e.label != null) return String(e.label);
    if ("value" in e) return String(e.value);
  }
  return Tp(e);
}
function Ko(e, t) {
  return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Tp(e.value) : Tp(e);
}
function Ap(e, t, r) {
  function o() {
    return bn(e, r);
  }
  if (a(o, "fallback"), r && e != null) return r(e);
  if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
  if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? o();
  if (Array.isArray(t)) {
    const i = hs(t);
    if (e == null || typeof e != "object") {
      const c = i.find(s => s.value === e);
      return c && c.label != null ? c.label : o();
    }
    if ("value" in e) {
      const c = i.find(s => s && s.value === e.value);
      if (c && c.label != null) return c.label;
    }
  }
  return o();
}
function Vb(e, t, r) {
  return e.reduce((o, n, i) => (i > 0 && o.push(", "), o.push(d7(u7.Fragment, {
    children: Ap(n, t, r)
  }, i)), o), []);
}
var Ta = N({
  "resolveValueLabel.mjs"() {
    "use client";

    VZ(), a(JO, "isGroup"), a(Rp, "isGroupedItems"), a(hs, "flattenLeafItems"), a(Fb, "hasNullItemLabel"), a(bn, "stringifyAsLabel"), a(Ko, "stringifyAsValue"), a(Ap, "resolveSelectedLabel"), a(Vb, "resolveMultipleLabels");
  }
});
function Pp() {
  return Ck.useContext(eD);
}