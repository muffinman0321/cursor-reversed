function HS({
  edge: e,
  selections: t,
  platform: r,
  path: o,
  getSessionToken: n,
  preparedSession: i,
  claimPayment: c,
  handleAction: s,
  inAppPurchaseAcquireAttempts: m = 1,
  collectBillingEmail: l = !1,
  taxInclusive: u = !1,
  returnUrl: d,
  teamId: p,
  resume: h
}) {
  const f = i === void 0 ? void 0 : {
      ...i
    },
    g = o ?? VS({
      edge: e,
      selections: t,
      platform: r,
      preparedSession: f,
      getSessionToken: n ?? a(function () {
        return Promise.reject(new Error("session checkout needs getSessionToken or a path"));
      }, "missingSessionToken")
    }),
    x = new Set();
  let v = 0,
    w,
    y,
    b = {
      status: "idle"
    },
    C = 0,
    I,
    E = !1,
    S = {
      status: "idle",
      selections: t,
      cartRevision: v,
      taxEstimate: b,
      submitRefused: E,
      submitQueued: !1,
      collectBillingEmail: l,
      taxInclusive: u
    },
    T = 0,
    k,
    A = !1,
    M,
    R,
    _,
    B;
  const G = new Map();
  let j,
    L = !1,
    K = !1,
    V = !1,
    W = !1,
    ee = !1,
    Z = 0,
    z = structuredClone(h),
    ne,
    pe,
    me;
  function X(U) {
    S = {
      ...U,
      billingAddress: w,
      billingEmail: y,
      cartRevision: v,
      chargeSubmitted: L,
      collectBillingEmail: l,
      inAppPurchasePending: V,
      paymentPending: K,
      submitQueued: I !== void 0,
      submitRefused: E,
      taxEstimate: b,
      taxInclusive: u
    };
    const se = [...x];
    for (const ie of se) ie();
  }
  a(X, "emit");
  function Le() {
    if (ne !== void 0 && (clearTimeout(ne), ne = void 0), pe !== void 0 && (clearTimeout(pe), pe = void 0), me !== void 0) {
      const U = me;
      me = void 0, U();
    }
  }
  a(Le, "clearTimers");
  function we(U) {
    return new Promise(a(function (ie) {
      me = a(function () {
        me = void 0, ie();
      }, "onSleep"), pe = setTimeout(a(function () {
        pe = void 0;
        const Ie = me;
        me = void 0, Ie?.();
      }, "onDelay"), U);
    }, "scheduleDelay"));
  }
  a(we, "delay");
  function Pe() {
    return k?.abort(), k = void 0, Le(), T += 1, T;
  }
  a(Pe, "beginWork");
  function Q(U) {
    return A || U !== T;
  }
  a(Q, "isStale");
  function he(U, se, ie = {}) {
    X({
      status: "failed",
      selections: t,
      cart: S.cart,
      ...ie,
      error: {
        code: "TRANSPORT_FAILURE",
        message: Error.isError(U) ? U.message : String(U),
        retriable: !0,
        recovery: se
      }
    });
  }
  a(he, "failFromUnknown");
  function Te(U = S.cart) {
    X({
      status: "failed",
      selections: t,
      cart: U,
      error: {
        code: "OFFER_REVIEW_REQUIRED",
        message: "the prepared offer must be reviewed again",
        retriable: !1
      }
    });
  }
  a(Te, "failOfferReview");
  function Ce(U) {
    if (U instanceof st) {
      if (f !== void 0 && (jS.has(U.code) || Hs.has(U.code) || Ql.has(U.code))) {
        Te();
        return;
      }
      jS.has(U.code) && (W = !0);
      const se = jS.has(U.code) || U.retriable && !Ql.has(U.code) ? "re-mint-cart" : void 0;
      X({
        status: "failed",
        selections: t,
        cart: S.cart,
        error: {
          code: U.code,
          message: U.message,
          retriable: U.retriable,
          recovery: se
        }
      });
      return;
    }
    he(U, "re-mint-cart");
  }
  a(Ce, "failMint");
  function ge(U) {
    if (f !== void 0) {
      Te(U);
      return;
    }
    W = !0, X({
      status: "failed",
      selections: t,
      cart: U,
      error: {
        code: "CART_EXPIRED",
        message: "cart is already expired",
        retriable: !0,
        recovery: "re-mint-cart"
      }
    });
  }
  a(ge, "failCartExpired");
  function le(U, se) {
    if (K || S.status !== "cartReady") return;
    const ie = U - Date.now();
    if (ie <= 0) {
      ge(S.cart);
      return;
    }
    ne = setTimeout(a(function () {
      if (ne = void 0, !(Q(se) || S.status !== "cartReady")) {
        if (f !== void 0) {
          ge(S.cart);
          return;
        }
        fe({
          freshSession: !1
        });
      }
    }, "onCartExpiry"), ie);
  }
  a(le, "armExpiry");
  function re(U) {
    b = U, U.status !== "error" && (E = !1);
    const se = U.status === "pending" ? void 0 : I;
    se !== void 0 && (I = void 0), X(S), se !== void 0 && ze(se);
  }
  a(re, "setTaxEstimate");
  function oe() {
    return b.status === "error" && mh(b.error);
  }
  a(oe, "quoteRefused");
  function be() {
    return l && y === void 0;
  }
  a(be, "billingEmailMissing");
  function Re() {
    E = !0, X(S);
  }
  a(Re, "refuseSubmit");
  function Se(U, se) {
    ee = !1, L = !1, K = !1;
    const ie = S.cart;
    mh(se) ? (E = !0, b = {
      status: "error",
      error: se
    }, X({
      status: "cartReady",
      selections: t,
      cart: ie
    })) : X({
      status: "cartReady",
      selections: t,
      cart: ie,
      error: se
    }), !(ie === void 0 || Q(U)) && le(f === void 0 ? ie.expiresAt : Math.min(ie.expiresAt, f.expiresAt), U);
  }
  a(Se, "stayForBillingFix");
  function ue(U) {
    U === C && b.status === "pending" && re({
      status: "idle"
    });
  }
  a(ue, "settleDiscardedEstimate");
  function Y(U, se) {
    return A || U !== C || se !== v || !ZU.has(S.status);
  }
  a(Y, "isEstimateStale");
  function ce() {
    return !A && e.estimateTax !== void 0 && w !== void 0 && S.cart !== void 0 && ZU.has(S.status);
  }
  a(ce, "canEstimate");
  async function J() {
    const U = S.cart,
      se = w;
    if (!ce() || U === void 0 || se === void 0) return;
    const ie = ++C,
      xe = v;
    if (re({
      status: "pending"
    }), Y(ie, xe)) return;
    let Ie;
    try {
      const Me = await Promise.race([e.estimateTax?.({
        cartId: U.cartId,
        billingAddress: se
      }), new Promise((Tt, yt) => {
        Ie = setTimeout(() => yt(new Error("tax estimate timed out")), yre);
      })]);
      if (Me === void 0 || Y(ie, xe)) {
        ue(ie);
        return;
      }
      re({
        status: "ready",
        estimate: Me
      });
    } catch (Me) {
      if (Y(ie, xe)) {
        ue(ie);
        return;
      }
      re({
        status: "error",
        error: Me instanceof st ? {
          code: Me.code,
          message: Me.message,
          retriable: Me.retriable
        } : {
          code: "TRANSPORT_FAILURE",
          message: Error.isError(Me) ? Me.message : String(Me),
          retriable: !0
        }
      });
    } finally {
      clearTimeout(Ie);
    }
  }
  a(J, "runEstimate");
  async function $(U, se, ie) {
    if (!(Q(U) || ie.aborted)) try {
      if (f !== void 0 && (se || f.expiresAt <= Date.now())) {
        Te();
        return;
      }
      const xe = await g.mint(se, ie);
      if (Q(U)) return;
      if (f !== void 0 && f.expiresAt <= Date.now()) {
        Te(xe);
        return;
      }
      if (xe.expiresAt <= Date.now()) {
        if (f !== void 0) {
          ge(xe);
          return;
        }
        if (!se) {
          W = !0, $(U, !0, ie);
          return;
        }
        ge(xe);
        return;
      }
      if (xe.payload.platform !== r) {
        X({
          status: "failed",
          selections: t,
          cart: xe,
          error: {
            code: "CART_PLATFORM_MISMATCH",
            message: `cart payload is ${xe.payload.platform}, checkout committed ${r}`,
            retriable: !1
          }
        });
        return;
      }
      if (xe.payload.platform === "STRIPE" && xe.payload.publishableKey === void 0) {
        X({
          status: "failed",
          selections: t,
          cart: xe,
          error: {
            code: "STRIPE_PUBLISHABLE_KEY_MISSING",
            message: "STRIPE cart payload carries no publishableKey",
            retriable: !1
          }
        });
        return;
      }
      if (xe.payload.platform === "PAYPAL" && xe.payload.tokenizationKey === void 0) {
        X({
          status: "failed",
          selections: t,
          cart: xe,
          error: {
            code: "PAYPAL_TOKENIZATION_KEY_MISSING",
            message: "PAYPAL cart payload carries no tokenizationKey",
            retriable: !1
          }
        });
        return;
      }
      if (W = !1, v += 1, b = w !== void 0 && e.estimateTax !== void 0 ? {
        status: "pending"
      } : {
        status: "idle"
      }, X({
        status: "cartReady",
        selections: t,
        cart: xe
      }), Q(U)) return;
      if (z !== void 0) {
        const Ie = z;
        z = void 0;
        const Me = xe.selections[0]?.pricingId;
        if (Ie.platform === r && ai(xe.total, Ie.expected.total) && (Ie.expected.pricingId === void 0 || Me === void 0 || Me === Ie.expected.pricingId)) {
          w = Ie.billingAddress, y = Ie.billingEmail, M = Ie.attemptKey, B = Ie.attachKey, R = Ie.billingAddress, _ = Ie.billingEmail, Z = Ie.rounds, j = {
            kind: "charge",
            paymentMethodId: Ie.paymentMethodId
          }, ee = !0, $e("action");
          return;
        }
      }
      le(f === void 0 ? xe.expiresAt : Math.min(xe.expiresAt, f.expiresAt), U), J();
    } catch (xe) {
      if (Q(U)) return;
      Ce(xe);
    }
  }
  a($, "runMint");
  function fe({
    freshSession: U
  }) {
    I = void 0;
    const se = Pe(),
      ie = new AbortController();
    k = ie;
    const xe = U || W;
    W = xe, M = void 0, ee = !1, Z = 0, X({
      status: "mintingCart",
      selections: t,
      cart: S.cart
    }), $(se, xe, ie.signal);
  }
  a(fe, "mintCart");
  async function P(U, se) {
    for (let ie = 0;; ie += 1) {
      if (Q(se)) return;
      try {
        return await g.settle(U);
      } catch (xe) {
        if (xe instanceof st || ie + 1 >= m) throw xe;
        if (await we(Jl(ie)), Q(se)) return;
      }
    }
  }
  a(P, "runSettleAttempts");
  function O(U, se, ie) {
    const xe = S.cart;
    switch (U.status) {
      case "SUCCEEDED":
        {
          K = !1;
          const Ie = {
            status: "succeeded",
            selections: t,
            cart: xe,
            purchaseId: U.purchaseId,
            subscriptionId: U.subscriptionId
          };
          U.effectiveAt !== void 0 && (Ie.effectiveAt = U.effectiveAt), X(Ie);
          return;
        }
      case "PENDING":
        X({
          status: "polling",
          selections: t,
          cart: xe,
          purchaseId: U.purchaseId,
          inFlightFrom: ie
        }), Ue(U.purchaseId, se, 0, ie);
        return;
      case "REQUIRES_ACTION":
        if (Z += 1, Z > XU) {
          H(U.purchaseId);
          return;
        }
        X({
          status: "requiresAction",
          selections: t,
          cart: xe,
          purchaseId: U.purchaseId
        }), Ge(U.action, U.purchaseId, se);
        return;
      case "FAILED":
        if (U.error.code === "BILLING_EMAIL_INVALID" || U.error.code === "ADDRESS_INVALID") {
          Se(se, U.error);
          return;
        }
        if (S.status === "polling" && K && Hs.has(U.error.code)) {
          ee = !0, X({
            status: "failed",
            selections: t,
            cart: xe,
            purchaseId: U.purchaseId,
            error: {
              ...U.error,
              recovery: U.error.retriable ? "retry-payment" : void 0
            }
          });
          return;
        }
        if (K = j?.kind === "in-app-purchase", Hs.has(U.error.code) && j?.kind !== "in-app-purchase") {
          fe({
            freshSession: !0
          });
          return;
        }
        if (U.error.retriable && !Ql.has(U.error.code)) {
          ee = K, X({
            status: "failed",
            selections: t,
            cart: xe,
            purchaseId: U.purchaseId,
            error: {
              ...U.error,
              recovery: "retry-payment"
            }
          });
          return;
        }
        X({
          status: "failed",
          selections: t,
          cart: xe,
          purchaseId: U.purchaseId,
          error: U.error
        });
    }
  }
  a(O, "applyOutcome");
  function H(U) {
    Z = 0, ee = !0, X({
      status: "failed",
      selections: t,
      cart: S.cart,
      purchaseId: U,
      error: {
        code: "AUTHENTICATION_STALLED",
        message: "authentication was still required after the challenge completed",
        retriable: !0,
        recovery: "retry-payment"
      }
    });
  }
  a(H, "failAuthenticationStalled");
  function te(U) {
    K = !1, X({
      status: "failed",
      selections: t,
      cart: S.cart,
      purchaseId: U,
      error: {
        code: "AUTHENTICATION_FAILED",
        message: "the payment provider refused the authentication",
        retriable: !1,
        declineReason: "AUTHENTICATION_FAILED"
      }
    });
  }
  a(te, "failAuthenticationRefused");
  function F(U) {
    K = !1, X({
      status: "failed",
      selections: t,
      cart: S.cart,
      purchaseId: U,
      error: {
        code: "CARD_DECLINED",
        message: "the issuer declined the charge after its challenge",
        retriable: !1
      }
    });
  }
  a(F, "failDeclinedAfterAction");
  async function ae(U, se) {
    const ie = S.cart;
    if (ie === void 0 || M === void 0) {
      F(U);
      return;
    }
    for (let xe = 0; xe < wre; xe += 1) {
      if (xe > 0 && (await we(Jl(xe - 1)), Q(se))) return;
      try {
        const Ie = await g.resume({
          purchaseId: U,
          cartId: ie.cartId,
          idempotencyKey: M,
          payment: j ? lh(j) : {
            kind: "charge"
          }
        });
        if (Q(se)) return;
        if (Ie.status === "FAILED" || Ie.status === "SUCCEEDED") {
          O(Ie, se, "action");
          return;
        }
      } catch {
        if (Q(se)) return;
      }
    }
    F(U);
  }
  a(ae, "readDeclinedOutcome");
  function ke(U) {
    X({
      status: "failed",
      selections: t,
      cart: S.cart,
      purchaseId: U,
      error: {
        code: "AUTHENTICATION_UNAVAILABLE",
        message: "the required authentication step has no handler",
        retriable: !1
      }
    });
  }
  a(ke, "failAuthenticationUnavailable");
  async function Ge(U, se, ie) {
    if (!Q(ie)) {
      if (!s) {
        ke(se);
        return;
      }
      try {
        const xe = await s(U);
        if (Q(ie) || S.status !== "requiresAction") return;
        if (xe === "unhandled") {
          ke(se);
          return;
        }
        if (xe === "refused") {
          te(se);
          return;
        }
        if (xe === "declined") {
          if (se === void 0) {
            F(void 0);
            return;
          }
          const Ie = Pe();
          X({
            status: "polling",
            selections: t,
            cart: S.cart,
            purchaseId: se,
            inFlightFrom: "action"
          }), ae(se, Ie);
          return;
        }
        if (se === void 0) {
          if (ee = !0, Z > 1 && (await we(Jl(Z - 2)), Q(ie) || S.status !== "requiresAction")) return;
          $e("action");
          return;
        }
        Ne(se, "action");
      } catch (xe) {
        if (Q(ie) || S.status !== "requiresAction") return;
        ee = !0, he(xe, "retry-payment", {
          purchaseId: se,
          cart: S.cart
        });
      }
    }
  }
  a(Ge, "runHandleAction");
  async function Ue(U, se, ie, xe) {
    if (Q(se)) return;
    const Ie = S.cart;
    if (Ie === void 0 || M === void 0) {
      X({
        status: "failed",
        selections: t,
        cart: Ie,
        purchaseId: U,
        error: {
          code: "RESUME_STATE_LOST",
          message: "resume needs the cart and attempt key of the charge",
          retriable: !1,
          recovery: void 0
        }
      });
      return;
    }
    if (!(ie > 0 && (await we(Jl(ie - 1)), Q(se)))) try {
      const Me = await g.resume({
        purchaseId: U,
        cartId: Ie.cartId,
        idempotencyKey: M,
        payment: j ? lh(j) : {
          kind: "charge"
        }
      });
      if (Q(se)) return;
      if (Me.status === "PENDING") {
        Ue(U, se, ie + 1, xe);
        return;
      }
      O(Me, se, xe);
    } catch (Me) {
      if (Q(se)) return;
      if (Me instanceof st) {
        if (Hs.has(Me.code) && !K && j?.kind !== "in-app-purchase") {
          fe({
            freshSession: !0
          });
          return;
        }
        if (!Me.retriable || Hs.has(Me.code)) {
          ee = K, X({
            status: "failed",
            selections: t,
            cart: Ie,
            purchaseId: U,
            error: {
              code: Me.code,
              message: Me.message,
              retriable: Me.retriable,
              recovery: Me.retriable ? "retry-payment" : void 0,
              declineReason: Me.declineReason
            }
          });
          return;
        }
      }
      Ue(U, se, ie + 1, xe);
    }
  }
  a(Ue, "resumePending");
  function Ne(U, se) {
    const ie = Pe();
    X({
      status: "polling",
      selections: t,
      cart: S.cart,
      purchaseId: U,
      inFlightFrom: se
    }), Ue(U, ie, 0, se);
  }
  a(Ne, "startPolling");
  async function wt(U, se, ie) {
    if (Q(ie)) return;
    const xe = {
      provider: r,
      paymentMethodId: U,
      idempotencyKey: B
    };
    d !== void 0 && r === "STRIPE" && (xe.returnUrl = d), p !== void 0 && (xe.teamId = p), R !== void 0 && (xe.billingAddress = R);
    try {
      const Ie = await e.attachPaymentMethod(xe);
      if (Q(ie)) return;
      if (Ie.status === "requires-action") {
        if (Z += 1, Z > XU) {
          H(void 0);
          return;
        }
        const Tt = {
            platform: r,
            paymentMethodId: U,
            attachKey: B,
            attemptKey: M,
            rounds: Z,
            expected: {
              total: se.total
            }
          },
          yt = se.selections[0]?.pricingId;
        if (yt !== void 0 && (Tt.expected.pricingId = yt), R !== void 0 && (Tt.billingAddress = R), _ !== void 0 && (Tt.billingEmail = _), Ie.action.kind === "stripe-setup-action") {
          const Ye = Ie.action.clientSecret,
            Ze = Ye.indexOf("_secret_");
          Ye.startsWith("seti_") && Ze > 0 && (Tt.setupIntentId = Ye.slice(0, Ze));
        }
        X({
          status: "requiresAction",
          selections: t,
          cart: se,
          redirectResume: Tt
        }), Ge(Ie.action, void 0, ie);
        return;
      }
      const Me = Ie.paymentMethod.paymentMethodId;
      return G.set(U, Me), G.set(Me, Me), Me;
    } catch (Ie) {
      if (Q(ie)) return;
      if (Ie instanceof st && mh(Ie)) {
        Se(ie, {
          code: Ie.code,
          message: Ie.message,
          retriable: Ie.retriable
        });
        return;
      }
      if (Ie instanceof st) {
        ee = !1, X({
          status: "failed",
          selections: t,
          cart: S.cart,
          error: {
            code: Ie.code,
            message: Ie.message,
            retriable: Ie.retriable,
            declineReason: Ie.declineReason,
            recovery: Ie.retriable && !Ql.has(Ie.code) ? r === "PAYPAL" ? "re-mint-cart" : "retry-payment" : void 0
          }
        });
        return;
      }
      ee = !0, he(Ie, "retry-payment", {
        cart: S.cart
      });
      return;
    }
  }
  a(wt, "runAttach");
  async function Je(U, se) {
    if (Q(U)) return;
    let ie = j;
    const xe = S.cart;
    if (!ie || !xe) return;
    if (ie.kind === "charge" && ie.paymentMethodId !== void 0 && ie.alreadyVaulted !== !0) {
      const Me = G.get(ie.paymentMethodId) ?? (await wt(ie.paymentMethodId, xe, U));
      if (Me === void 0 || Q(U)) return;
      Me !== ie.paymentMethodId && (ie = {
        kind: "charge",
        paymentMethodId: Me
      }, j = ie);
    }
    const Ie = {
      cartId: xe.cartId,
      payment: lh(ie),
      idempotencyKey: M
    };
    ie.kind === "charge" && R !== void 0 && (Ie.billingAddress = R), ie.kind === "charge" && l && _ !== void 0 && (Ie.billingEmail = _);
    try {
      K = !0;
      const Me = ie.kind === "in-app-purchase" ? await P(Ie, U) : await g.settle(Ie);
      if (Me === void 0 || Q(U)) return;
      O(Me, U, se);
    } catch (Me) {
      if (Q(U)) return;
      if (Me instanceof st && (Me.code === "BILLING_EMAIL_INVALID" || Me.code === "ADDRESS_INVALID")) {
        Se(U, {
          code: Me.code,
          message: Me.message,
          retriable: Me.retriable
        });
        return;
      }
      if (Me instanceof st) {
        if (K = ie.kind === "in-app-purchase", Hs.has(Me.code) && ie.kind !== "in-app-purchase") {
          fe({
            freshSession: !0
          });
          return;
        }
        ee = K, X({
          status: "failed",
          selections: t,
          cart: xe,
          purchaseId: S.purchaseId,
          error: {
            code: Me.code,
            message: Me.message,
            retriable: Me.retriable,
            declineReason: Me.declineReason,
            recovery: Me.retriable && !Ql.has(Me.code) ? "retry-payment" : void 0
          }
        });
        return;
      }
      ee = !0, he(Me, "retry-payment", {
        purchaseId: S.purchaseId,
        cart: xe
      });
    }
  }
  a(Je, "runSubmit");
  function $e(U = "confirm") {
    if (!j || !S.cart) return;
    if (f !== void 0 && !L && (f.expiresAt <= Date.now() || S.cart.expiresAt <= Date.now())) {
      Le(), Te();
      return;
    }
    if (!V && c?.() === !1) {
      X({
        status: "failed",
        selections: t,
        cart: S.cart,
        error: {
          code: "PAYMENT_PENDING",
          message: "another checkout payment must be reconciled first",
          retriable: !1
        }
      });
      return;
    }
    L = !0, V = !1;
    const se = Pe();
    (!ee || M === void 0) && (M = crypto.randomUUID(), B = crypto.randomUUID(), R = w, _ = y, Z = 0), X({
      status: "submitting",
      selections: t,
      cart: S.cart,
      inFlightFrom: U
    }), Je(se, U);
  }
  a($e, "submit");
  function De() {
    S.status === "succeeded" || S.status === "cancelled" || (Pe(), X({
      status: "cancelled",
      selections: t,
      cart: S.cart,
      purchaseId: S.purchaseId,
      subscriptionId: S.subscriptionId
    }));
  }
  a(De, "cancel");
  function ze(U) {
    if (A) return;
    const se = S.status;
    switch (U.type) {
      case "start":
        if (se !== "idle") return;
        fe({
          freshSession: !1
        });
        return;
      case "setBillingAddress":
        {
          if (V || !qU.has(se)) return;
          const ie = US(U.address);
          if (JSON.stringify(ie) === JSON.stringify(w) && (b.status !== "error" || oe())) return;
          if (I = void 0, w = ie, C += 1, ce()) {
            J();
            return;
          }
          re({
            status: "idle"
          });
          return;
        }
      case "setBillingEmail":
        {
          if (V || !qU.has(se)) return;
          const ie = QU(U.email);
          if (ie === y) return;
          y = ie, oe() || (E = !1), X(S.error?.code === "BILLING_EMAIL_INVALID" ? {
            ...S,
            error: void 0
          } : S);
          return;
        }
      case "submitCharge":
        if (se !== "cartReady" || V) return;
        if (b.status === "pending") {
          I = U, X(S);
          return;
        }
        if (oe() || be()) {
          Re();
          return;
        }
        j = U.paymentMethodId === void 0 ? {
          kind: "charge"
        } : {
          kind: "charge",
          paymentMethodId: U.paymentMethodId
        }, ee = !1, $e();
        return;
      case "submitSavedCharge":
        if (se !== "cartReady" || V || U.paymentMethodId === "") return;
        if (b.status === "pending") {
          I = U, X(S);
          return;
        }
        if (oe() || be()) {
          Re();
          return;
        }
        j = {
          kind: "charge",
          paymentMethodId: U.paymentMethodId,
          alreadyVaulted: !0
        }, ee = !1, $e();
        return;
      case "beginInAppPurchase":
        {
          const ie = S.cart;
          if (se !== "cartReady" || ie === void 0 || V || K || r !== "APPLE" && r !== "APPLE_IAP" && r !== "GOOGLE") return;
          if (ie.expiresAt <= Date.now() || f !== void 0 && f.expiresAt <= Date.now()) {
            Le(), ge(ie);
            return;
          }
          if (c?.() === !1) {
            X({
              status: "failed",
              selections: t,
              cart: ie,
              error: {
                code: "PAYMENT_PENDING",
                message: "another checkout payment must be reconciled first",
                retriable: !1
              }
            });
            return;
          }
          Pe(), I = void 0, L = !0, K = !0, V = !0, X(S);
          return;
        }
      case "cancelInAppPurchase":
        {
          if (!V) return;
          const ie = S.cart,
            xe = Pe();
          V = !1, L = !1, K = !1, X(S), ie !== void 0 && !Q(xe) && le(f === void 0 ? ie.expiresAt : Math.min(ie.expiresAt, f.expiresAt), xe);
          return;
        }
      case "submitInAppPurchaseProof":
        if (se !== "cartReady") return;
        j = {
          kind: "in-app-purchase",
          proof: U.proof
        }, ee = !1, $e();
        return;
      case "retry":
        if (se !== "failed") return;
        if (S.error?.recovery === "retry-payment") {
          if (b.status === "pending") {
            I = U, X(S);
            return;
          }
          if (oe() || !ee && be()) {
            Re();
            return;
          }
          $e();
          return;
        }
        S.error?.recovery === "re-mint-cart" && fe({
          freshSession: !1
        });
        return;
      case "cancel":
        I = void 0, De();
    }
  }
  return a(ze, "send"), {
    subscribe(U) {
      return A ? a(function () {}, "alreadyDisposed") : (x.add(U), a(function () {
        x.delete(U);
      }, "unsubscribe"));
    },
    getSnapshot() {
      return S;
    },
    send: ze,
    dispose() {
      A = !0, Pe(), x.clear();
    }
  };
}
a(HS, "createCheckoutFlow");
function e8(e) {
  return e.taxBehavior === "inclusive" || e.taxInclusive === !0;
}
a(e8, "isTaxInclusive");
function t8(e) {
  return ["browse", e.product, e.country, e.platform, [...(e.skuIds ?? [])].sort().join(",")];
}
a(t8, "getBrowseQueryKey");
var Sre = ["country", "addressLine1", "addressLine2", "city", "state", "postalCode"];
function zS(e, t) {
  return vre.has(e) ? {
    country: "US",
    state: e
  } : {
    country: e,
    state: t
  };
}
a(zS, "formRegion");
function GS(e) {
  return {
    regionCode: e.country,
    postalCode: e.postalCode,
    administrativeAreaCode: e.state,
    addressLines: [e.addressLine1, e.addressLine2],
    locality: e.city
  };
}
a(GS, "toTaxAddress");
function r8({
  seed: e,
  defaultCountry: t,
  onChange: r
} = {}) {
  const [o] = wI(() => ({
      ...zS(e?.regionCode ?? t ?? "", e?.administrativeAreaCode ?? ""),
      addressLine1: e?.addressLines?.[0] ?? "",
      addressLine2: e?.addressLines?.[1] ?? "",
      city: e?.locality ?? "",
      postalCode: e?.postalCode ?? ""
    })),
    [n, i] = wI(o),
    c = bI(n),
    s = bI(void 0);
  function m(f, g) {
    const x = {
      ...c.current,
      ...f
    };
    (f.state === void 0 ? x.country !== c.current.country : !Object.hasOwn(WU[x.country]?.names ?? {}, x.state)) && (x.state = ""), c.current = x, g || (s.current = x), i(x), r?.(GS(x), {
      typed: g
    });
  }
  a(m, "change");
  const {
      country: l
    } = n,
    u = WU[l],
    d = gre.has(l),
    p = l === "",
    h = n.postalCode.trim() === "";
  return {
    address: GS(n),
    cityMissing: !d && n.city.trim() === "",
    cityOptional: d,
    commit() {
      c.current !== s.current && m({}, !1);
    },
    country: l,
    countryMissing: p,
    edited: Sre.some(f => n[f] !== o[f]),
    fields: n,
    postalMalformed: !p && !h && !BS(l, n.postalCode),
    postalMissing: h,
    setFields(f, {
      typed: g = !0
    } = {}) {
      m(f, g);
    },
    stateMissing: u !== void 0 && n.state === "",
    states: u,
    streetMissing: n.addressLine1.trim() === "" && n.addressLine2.trim() === ""
  };
}
a(r8, "useAddressForm"), bb();
var Cre = L$(() => Promise.resolve().then(() => (DZ(), BO)).then(e => ({
  default: e.StripeSetupPayment
})));
function o8({
  className: e,
  collectsBillingAddress: t,
  currency: r,
  onFailed: o
}) {
  const n = gr(),
    [i, c] = F$(0);
  return n.provider !== "STRIPE" || !n.canAdd ? null : yI(D$, {
    fallback: null,
    children: yI(Cre, {
      className: e,
      collectsBillingAddress: t,
      currency: r,
      onLoadFailed: a(() => o?.(() => c(s => s + 1)), "onLoadFailed")
    }, i)
  });
}
a(o8, "PaymentMethodSetupCollector");
var Ere = V$("paywall");
xr();
var kre = class extends B$ {
    static {
      a(this, "ErrorBoundary");
    }
    state = {
      failed: !1
    };
    static getDerivedStateFromError() {
      return {
        failed: !0
      };
    }
    componentDidCatch(e, t) {
      this.props.onError?.(e, t);
    }
    render() {
      return this.state.failed ? this.props.fallback : this.props.children;
    }
  },
  Ire = ["AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AQ", "AR", "AT", "AU", "AW", "AX", "AZ", "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BV", "BW", "BY", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES", "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GS", "GT", "GW", "GY", "HK", "HM", "HN", "HR", "HT", "HU", "ID", "IE", "IL", "IM", "IN", "IO", "IQ", "IR", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PS", "PT", "PW", "PY", "QA", "RE", "RO", "RS", "RU", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ", "TC", "TD", "TF", "TG", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "UM", "US", "UY", "UZ", "VA", "VC", "VE", "VG", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW"];
function n8(e) {
  const [t, r] = j$({
    theme: void 0,
    fontFamily: void 0
  });
  return U$(() => {
    const o = e.current;
    o !== null && r({
      theme: o.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0,
      fontFamily: getComputedStyle(o).fontFamily || void 0
    });
  }, [e]), t;
}
a(n8, "useHostPortalScope"), fo(), Hn(), jn(), Tr();
var a8 = Or(["w-full text-body text-primary outline-hidden", "max-sm:text-[length:max(16px,calc(16/var(--x-root-font-size,16)*1rem))]", "pointer-coarse:text-[length:max(16px,calc(16/var(--x-root-font-size,16)*1rem))]", "transition-[color,border-color,box-shadow,background-color] duration-200 ease-out", "border", "placeholder:text-tertiary", "disabled:pointer-events-none disabled:opacity-50 disabled:hover:border-normal"], {
    variants: {
      variant: {
        outline: "border-normal bg-transparent hover:border-active",
        filled: "border-transparent bg-inputs"
      },
      size: {
        sm: "h-9 px-3 text-subtext1",
        md: "h-10 px-4 text-body",
        "md-lg": "h-[43px] px-4 text-body",
        lg: "h-12 px-4 text-body"
      },
      pill: {
        true: "rounded-full",
        false: "rounded-sm"
      },
      error: {
        true: "border-destructive focus:border-destructive"
      }
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      pill: !1
    }
  }),
  eu = {
    active: "focus-within:border-active",
    destructive: "focus-within:border-destructive",
    normal: "focus-within:border-normal",
    ring: "focus-within:shadow-focus",
    ringDestructive: "focus-within:shadow-focus-destructive"
  };
function i8(e, t, r) {
  return e === "ring" ? _e("shadow-[0_0_0_0_transparent]", r ? eu.ringDestructive : eu.ring) : r ? eu.destructive : t === "filled" ? eu.normal : eu.active;
}
a(i8, "getFocusClassname");
function cc({
  className: e,
  disabled: t,
  error: r,
  focusEffect: o,
  helperText: n,
  icon: i,
  id: c,
  label: s,
  pill: m,
  prefix: l,
  ref: u,
  size: d,
  suffix: p,
  trailing: h,
  variant: f,
  ...g
}) {
  const x = $$(),
    v = c ?? x,
    w = `${v}-helper`,
    y = l != null || p != null,
    b = i8(o ?? "border", f, r),
    C = {
      "data-slot": "xds-input",
      "aria-describedby": n ? w : void 0,
      "aria-invalid": r === !0 ? !0 : void 0,
      id: v,
      ref: u,
      disabled: t
    };
  return Tx("div", {
    className: "flex flex-col gap-1.5",
    children: [s && za("label", {
      htmlFor: v,
      className: "text-subtext1 text-primary font-medium",
      children: s
    }), y ? Tx("label", {
      htmlFor: v,
      className: _e(a8({
        className: _e("flex cursor-text items-center", b, t && "pointer-events-none opacity-50"),
        error: r,
        pill: m,
        size: d,
        variant: f
      }), e),
      children: [l == null ? null : za("span", {
        className: "shrink-0",
        children: l
      }), za("input", {
        ...C,
        className: "placeholder:text-tertiary min-w-0 flex-1 border-0 bg-transparent p-0 outline-hidden",
        ...g
      }), p == null ? null : za("span", {
        className: "shrink-0",
        children: p
      })]
    }) : Tx("div", {
      className: "relative",
      children: [i && za("span", {
        className: "text-tertiary pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 [&_svg]:size-[18px]",
        children: i
      }), za("input", {
        ...C,
        className: _e(a8({
          className: _e(i ? "ps-10" : "", h ? "pe-10" : "", b),
          error: r,
          pill: m,
          size: d,
          variant: f
        }), e),
        ...g
      }), h && za("span", {
        className: "text-tertiary absolute end-3 top-1/2 -translate-y-1/2 [&_svg]:size-[18px]",
        children: h
      })]
    }), n && za("span", {
      id: w,
      className: _e("text-subtext2", r ? "text-destructive" : "text-secondary"),
      children: n
    })]
  });
}
a(cc, "Input");
var Tre = /[A-Za-z]/,
  Rre = a4(ws(), dy(a(function (t) {
    const r = t.replace(/\\./g, "");
    return !Tre.test(r) && !r.includes("-");
  }, "numericKeypadFriendly"))),
  Are = new Set(Object.entries($U).filter(([, e]) => i4(Rre, e).success).map(([e]) => e)),
  xo = {};
Yr(xo, {
  Arrow: () => eoe,
  Backdrop: () => jre,
  Group: () => ooe,
  GroupLabel: () => noe,
  Icon: () => Vre,
  Item: () => qre,
  ItemIndicator: () => Zre,
  ItemText: () => Jre,
  Label: () => Nre,
  List: () => Xre,
  Popup: () => Yre,
  Portal: () => Bre,
  Positioner: () => zre,
  Root: () => d8,
  ScrollDownArrow: () => toe,
  ScrollUpArrow: () => roe,
  Separator: () => aoe,
  Trigger: () => Dre,
  Value: () => Fre
}), Xm(), Gc(), Co(), KO();
function c8(e) {
  const [t, r] = Y$.useState({
    current: e,
    previous: null
  });
  return Object.is(e, t.current) || r({
    current: e,
    previous: t.current
  }), t.previous;
}
a(c8, "usePreviousValue");
function s8(e) {
  return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
a(s8, "isElementDisabled"), Ab(), bt(), $t(), qc(), pl(), yr(), zo(), ur();
var m8 = _c.createContext(void 0),
  l8 = _c.createContext(void 0),
  u8 = _c.createContext(void 0);
function go() {
  const e = _c.useContext(m8);
  if (e === void 0) throw new Error(zt(60));
  return e;
}
a(go, "useSelectRootContext");
function tu() {
  const e = _c.useContext(l8);
  if (e === void 0) throw new Error(zt(101));
  return e;
}
a(tu, "useSelectRootPropsContext");
function KS() {
  const e = _c.useContext(u8);
  if (e === void 0) throw new Error(zt(61));
  return e;
}
a(KS, "useSelectFloatingContext"), vn(), _b(), vl(), ri(), Ia(), Ta();