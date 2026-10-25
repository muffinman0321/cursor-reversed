function s9({
  edge: e,
  market: t,
  browseDefaults: r,
  sessionDefaults: o,
  catalogTtlMs: n = 3e5,
  subscriptionsTtlMs: i = 3e4,
  initialCatalog: c,
  onBackgroundError: s
}) {
  const m = new _L({
    queryCache: new iy({
      onError(P, O) {
        O.state.data !== void 0 && s?.(P);
      }
    }),
    defaultOptions: {
      queries: {
        staleTime: n,
        gcTime: 2 * n,
        retry: !1,
        networkMode: "offlineFirst"
      }
    }
  });
  m.mount();
  const l = new Set();
  c && c9(c.state) && kL(m, c.state);
  const u = new Map(),
    d = new Set(),
    p = new Map(),
    h = new Set(),
    f = new Set(),
    g = new Set();
  let x, v;
  const w = new Set();
  async function y(P) {
    const O = await e.adoptCheckoutSession(P);
    return l.add(O.token), O;
  }
  a(y, "adoptCheckoutSession");
  function b(P) {
    if (f.has(P.token)) return;
    f.add(P.token);
    for (const [H, te] of m.getQueriesData({
      queryKey: ["checkout-session"]
    })) te?.token === P.token && m.invalidateQueries({
      queryKey: H,
      exact: !0,
      refetchType: "none"
    });
    const O = [...g];
    for (const H of O) H();
  }
  a(b, "rejectCheckoutSession");
  function C(P, O) {
    if (!O) return HS(P);
    let H = !1,
      te = !1;
    const F = P.preparedSession === void 0 ? void 0 : {
        ...P.preparedSession
      },
      ae = new Set(),
      ke = new Set(),
      Ge = HS({
        ...P,
        claimPayment() {
          return x !== void 0 && x !== Ne ? !1 : (x = Ne, !0);
        }
      });
    function Ue() {
      return JU(Ge.getSnapshot());
    }
    a(Ue, "isPending");
    const Ne = {
        getSnapshot: Ge.getSnapshot,
        subscribe(Je, $e) {
          if (!h.has(Ne)) return a(function () {}, "alreadyDisposed");
          const De = $e?.retainOnDetach ? ke : ae;
          return De.add(Je), a(function () {
            De.delete(Je);
          }, "unsubscribe");
        },
        send(Je) {
          if (h.has(Ne)) {
            if (Je.type === "cancel") {
              Ue() || Ge.send(Je), Ne.dispose();
              return;
            }
            Ge.send(Je);
          }
        },
        dispose() {
          H = !0, ae.clear(), !Ue() && (ke.clear(), wt(), Ge.dispose(), h.delete(Ne), x === Ne && (x = void 0));
        }
      },
      wt = Ge.subscribe(a(function () {
        const $e = [...ae, ...ke],
          {
            status: De,
            error: ze
          } = Ge.getSnapshot(),
          U = De === "succeeded" && !te;
        U && (te = !0), !Ue() && x === Ne && (x = void 0), De === "failed" && ze !== void 0 && Doe.has(ze.code) && F !== void 0 && b(F);
        for (const se of $e) se();
        U && (m.invalidateQueries({
          queryKey: ["payment-methods"]
        }), m.invalidateQueries({
          queryKey: ["subscriptions"]
        }), v = Date.now(), m.invalidateQueries({
          queryKey: ["legacy-subscriptions"]
        }), m.invalidateQueries({
          queryKey: ["invoices"]
        }), m.invalidateQueries({
          queryKey: ["billing-info"]
        })), H && !Ue() && Ne.dispose();
      }, "observeCheckout"));
    return h.add(Ne), Ne;
  }
  a(C, "createClientCheckoutFlow");
  function I(P) {
    for (const [O, H] of u) {
      const te = P.find(F => F.subscriptionId === O && F.supersededBySubscriptionId !== void 0)?.supersededBySubscriptionId;
      H.pendingReplacementId === void 0 && te !== void 0 && u.set(O, {
        ...H,
        pendingReplacementId: te
      });
    }
    return P.flatMap(O => {
      if (d.has(O.subscriptionId)) return O.status === "TERMINATED" ? [O] : [];
      if (mC(O, u)) return [];
      const H = u.get(O.subscriptionId);
      if (H === void 0 || O.status === "TERMINATED") return [O];
      if ((O.status === "GRACE" || O.status === "EXPIRING") && O.expiresAt !== void 0) {
        const {
          scheduledChange: Ge,
          supersededBySubscriptionId: Ue,
          ...Ne
        } = O;
        return [{
          ...Ne,
          expiresAt: H.effectiveAt
        }];
      }
      const {
        nextRecurringAt: te,
        scheduledChange: F,
        supersededBySubscriptionId: ae,
        ...ke
      } = O;
      return [{
        ...ke,
        status: "EXPIRING",
        expiresAt: H.effectiveAt
      }];
    });
  }
  a(I, "reconcileConfirmedCancellations");
  const E = new Map();
  function S(P, O) {
    return P.some(H => H.subscriptionId === O);
  }
  a(S, "includesSubscription");
  function T(P, O) {
    const H = [...E.entries()].find(([, ae]) => ae.successor.subscriptionId === P);
    if (H === void 0) {
      E.set(P, {
        supersededIds: new Set([P]),
        successor: O,
        caughtUpQueryHashes: new Set()
      });
      return;
    }
    const [te, F] = H;
    E.set(te, {
      supersededIds: new Set([...F.supersededIds, P]),
      successor: O,
      caughtUpQueryHashes: new Set()
    });
  }
  a(T, "recordConfirmedSwitch");
  function k(P, O) {
    return O.has(P.subscriptionId) && P.status !== "TERMINATED";
  }
  a(k, "isLiveSupersededRow");
  function A(P) {
    let O = P;
    for (const {
      supersededIds: H,
      successor: te
    } of E.values()) {
      let F = S(O, te.subscriptionId);
      O = O.flatMap(ae => k(ae, H) ? F ? [] : (F = !0, [te]) : [ae]), F || (O = [...O, te]);
    }
    return O;
  }
  a(A, "reconcileConfirmedSwitches");
  const M = new Map();
  function R(P) {
    return P.filter(O => O.status !== "TERMINATED").flatMap(O => O.items.map(H => `${O.subscriptionId}:${H.pricingId}:${O.status}`)).sort().join("|");
  }
  a(R, "holdingsFingerprintOf");
  function _(P, O) {
    const H = M.get(O),
      te = R(P);
    M.set(O, te), H !== void 0 && H !== te && m.resetQueries({
      queryKey: ["checkout-session"]
    });
  }
  a(_, "resetCheckoutSessionsWhenHoldingsChange");
  const B = new Map();
  function G(P) {
    for (const [, O] of m.getQueriesData({
      queryKey: ["subscriptions"]
    })) {
      const H = O?.find(te => te.subscriptionId === P);
      if (H !== void 0) return H;
    }
  }
  a(G, "cachedSubscription");
  function j(P, O, H) {
    const te = P.find(ke => ke.subscriptionId === O);
    if (te === void 0) return P.length > 0;
    if (te.status === "TERMINATED" || te.status === "EXPIRING" && !p.has(O) || te.supersededBySubscriptionId !== void 0 || te.scheduledChange?.pricingId === H.pricingId && te.scheduledChange.quantity === H.quantity) return !0;
    const [F, ...ae] = te.items;
    return ae.length === 0 && F?.pricingId === H.pricingId;
  }
  a(j, "reflectsScheduledChange");
  function L(P) {
    let O = P;
    for (const [H, {
      change: te,
      heldRow: F
    }] of B) if (!j(O, H, te)) {
      if (O.length === 0 && F !== void 0 && F.subscriptionId === H) {
        O = [{
          ...F,
          scheduledChange: te
        }];
        continue;
      }
      O = O.map(ae => ae.subscriptionId === H ? {
        ...ae,
        scheduledChange: te
      } : ae);
    }
    return O;
  }
  a(L, "reconcileScheduledChanges");
  function K(P, O) {
    const H = m.getQueryCache().findAll({
      queryKey: ["subscriptions"]
    }).map(F => F.queryHash);
    function te(F) {
      return H.every(ae => F.has(ae));
    }
    a(te, "everyQueryCaughtUp");
    for (const [F, ae] of E) S(P, ae.successor.subscriptionId) && !P.some(ke => k(ke, ae.supersededIds)) && (ae.caughtUpQueryHashes.add(O), te(ae.caughtUpQueryHashes) && E.delete(F));
    for (const [F, ae] of B) j(P, F, ae.change) && (ae.caughtUpQueryHashes.add(O), te(ae.caughtUpQueryHashes) && B.delete(F));
    for (const [F, ae] of p) {
      const ke = P.find(Ge => Ge.subscriptionId === F);
      (ke === void 0 ? P.length > 0 : ke.status === "TERMINATED" || ke.status !== "EXPIRING" && ke.expiresAt === void 0 && (ae.pendingReplacementId === void 0 || ke.supersededBySubscriptionId !== ae.pendingReplacementId) && (ae.cancelledScheduledChange === void 0 || ke.scheduledChange?.pricingId !== ae.cancelledScheduledChange.pricingId || ke.scheduledChange.quantity !== ae.cancelledScheduledChange.quantity)) && (ae.caughtUpQueryHashes.add(O), te(ae.caughtUpQueryHashes) && p.delete(F));
    }
  }
  a(K, "releaseSwitchesReadBy");
  function V(P) {
    return P.flatMap(O => {
      if (mC(O, p)) return [];
      const H = p.get(O.subscriptionId);
      if (H === void 0 || O.status === "TERMINATED") return [O];
      const {
        expiresAt: te,
        ...F
      } = O;
      return F.supersededBySubscriptionId === H.pendingReplacementId && (F.supersededBySubscriptionId = void 0), H.cancelledScheduledChange !== void 0 && F.scheduledChange?.pricingId === H.cancelledScheduledChange.pricingId && F.scheduledChange.quantity === H.cancelledScheduledChange.quantity && delete F.scheduledChange, O.status !== "EXPIRING" ? [F] : [{
        ...F,
        status: "ACTIVE",
        nextRecurringAt: H.renewsAt
      }];
    });
  }
  a(V, "reconcileConfirmedReinstatements");
  function W(P) {
    return V(I(L(A(P))));
  }
  a(W, "reconcileConfirmedMutations");
  function ee(P, O) {
    (O.code === "SUBSCRIPTION_NOT_FOUND" || O.code === "SUBSCRIPTION_TERMINATED") && (u.delete(P), p.delete(P), d.add(P), Z());
  }
  a(ee, "hideUntilTerminated");
  function Z() {
    m.setQueriesData({
      queryKey: ["subscriptions"]
    }, P => P === void 0 ? void 0 : W(P)), m.invalidateQueries({
      queryKey: ["subscriptions"]
    });
  }
  a(Z, "writeConfirmedIntoCaches");
  function z(P, O) {
    return m.getQueriesData({
      queryKey: ["browse"]
    }).flatMap(([, H]) => H?.skuPricings ?? []).find(H => H.skuId === P && H.pricing.pricingId === O);
  }
  a(z, "findCachedSkuPricing");
  function ne(P) {
    const O = a9(P);
    let H;
    function te(F) {
      if (F.status !== "SUCCEEDED" || H === void 0) return F;
      M.clear(), m.resetQueries({
        queryKey: ["checkout-session"]
      });
      const ae = z(P.skuId, P.pricingId);
      if (F.subscriptionId === P.subscriptionId) {
        if (H.changeSkuTiming !== "SCHEDULED" || F.effectiveAt === void 0) return m.invalidateQueries({
          queryKey: ["subscriptions"]
        }), F;
        const Ge = {
          skuId: P.skuId,
          pricingId: P.pricingId,
          quantity: P.quantity,
          effectiveAt: F.effectiveAt
        };
        return ae !== void 0 && (Ge.skuPricing = ae), B.set(P.subscriptionId, {
          change: Ge,
          heldRow: G(P.subscriptionId),
          caughtUpQueryHashes: new Set()
        }), delete p.get(P.subscriptionId)?.cancelledScheduledChange, Z(), F;
      }
      const ke = {
        skuId: P.skuId,
        pricingId: P.pricingId,
        quantity: P.quantity
      };
      return ae !== void 0 && (ke.skuPricing = ae), T(P.subscriptionId, {
        subscriptionId: F.subscriptionId,
        status: "ACTIVE",
        items: [ke],
        components: ae?.grants ?? [],
        catalogVersion: H.catalogVersion,
        billingPlatform: P.platform,
        startsAt: Date.now(),
        supersedesSubscriptionId: P.subscriptionId
      }), Z(), F;
    }
    return a(te, "recordSwitch"), {
      async mint(F, ae) {
        return H = await O.mint(F, ae), H;
      },
      settle: a(F => O.settle(F).then(te), "settle"),
      resume: a(F => O.resume(F).then(te), "resume")
    };
  }
  a(ne, "createRecordedChangeSkuCheckoutPath");
  function pe(P, O, H) {
    const te = O.map(Ue => Ue.skuId),
      F = te.map(Ue => `${H ?? ""}:${Ue}`),
      ae = new Set();
    function ke() {
      const Ue = new Set();
      if (H === void 0) {
        for (const [, Ne] of m.getQueriesData({
          queryKey: ["subscriptions"]
        })) for (const wt of Ne ?? []) if (!(wt.status === "TERMINATED" || wt.billingPlatform === "STRIPE_LEGACY")) for (const Je of wt.items) Ue.add(Je.skuId);
      }
      if (te.some(Ne => Ue.has(Ne)) || F.some(Ne => w.has(Ne))) throw new st("ALREADY_SUBSCRIBED", "the buyer already holds this plan", {
        retriable: !1
      });
    }
    a(ke, "refuseHeldPlan");
    function Ge(Ue) {
      if (Ue.status === "SUCCEEDED") for (const Ne of F) w.add(Ne);
      return Ue;
    }
    return a(Ge, "recordPurchase"), {
      async mint(Ue, Ne) {
        return ke(), P.mint(Ue, Ne);
      },
      async settle(Ue) {
        return Ue.payment.kind === "charge" && !ae.has(Ue.idempotencyKey) && ke(), ae.add(Ue.idempotencyKey), Ge(await P.settle(Ue));
      },
      async resume(Ue) {
        return Ge(await P.resume(Ue));
      }
    };
  }
  a(pe, "refuseRepurchase");
  function me(P) {
    const O = {
        ...t,
        ...r,
        ...P
      },
      {
        product: H,
        country: te,
        platform: F,
        skuIds: ae
      } = O;
    if (H === void 0 || te === void 0 || F === void 0) {
      const ke = Noe.filter(Ge => O[Ge] === void 0);
      throw new Error(`browse request is missing ${ke.join(", ")} \u2014 supply market or browseDefaults on the client or pass the fields per call`);
    }
    return {
      product: H,
      country: te,
      platform: F,
      skuIds: ae
    };
  }
  a(me, "resolveBrowseRequest");
  function X(P) {
    return {
      queryKey: t8(P),
      queryFn: a(() => e.browse(P), "queryFn")
    };
  }
  a(X, "getBrowseQueryOptions");
  function Le(P) {
    const O = {
        country: t?.country,
        paywall: t?.product === void 0 ? void 0 : {
          productLine: t.product
        },
        platforms: t?.platform === void 0 ? void 0 : [t.platform],
        ...o,
        ...P
      },
      {
        paywall: H,
        country: te,
        platforms: F,
        teamId: ae
      } = O;
    if (H === void 0 || te === void 0 || F === void 0) {
      const ke = ["paywall", "country", "platforms"].filter(Ge => O[Ge] === void 0);
      throw new Error(`checkout-session request is missing ${ke.join(", ")} \u2014 supply market or sessionDefaults on the client or pass the fields per call`);
    }
    if (F.length === 0) throw new Error("checkout-session platforms must be non-empty");
    return ae === void 0 ? {
      paywall: H,
      country: te,
      platforms: F
    } : {
      paywall: H,
      country: te,
      platforms: F,
      teamId: ae
    };
  }
  a(Le, "resolveCheckoutSessionRequest");
  function we(P) {
    return {
      queryKey: KU(P),
      async queryFn() {
        const O = await e.createCheckoutSession(P);
        return l.add(O.token), O;
      },
      gcTime: Number.POSITIVE_INFINITY,
      staleTime: a(O => {
        const {
          data: H,
          dataUpdatedAt: te
        } = O.state;
        return H === void 0 || f.has(H.token) ? 0 : Math.max(0, H.expiresAt - sC - te);
      }, "staleTime")
    };
  }
  a(we, "getCheckoutSessionQueryOptions");
  function Pe(P) {
    return cy(m, P);
  }
  a(Pe, "observeQuery");
  function Q(P, O) {
    m.setQueryData(xh(P), H => H === void 0 ? H : {
      paymentMethods: O(H.paymentMethods)
    });
  }
  a(Q, "writeRoster");
  function he(P, O) {
    return [{
      ...O,
      isDefault: !0
    }, ...P.filter(H => H.paymentMethodId !== O.paymentMethodId).map(H => ({
      ...H,
      isDefault: !1
    }))];
  }
  a(he, "promoteToDefault");
  function Te(P, O) {
    if (O.status !== "saved") return;
    const {
      paymentMethod: H
    } = O;
    Q(P, te => {
      if (H.isDefault) return he(te, H);
      const F = te.findIndex(ae => ae.paymentMethodId === H.paymentMethodId);
      return F === -1 ? [...te, H] : te.with(F, H);
    });
  }
  a(Te, "writeSetupOutcome");
  async function Ce(P, O) {
    let H;
    try {
      H = await P();
    } catch (te) {
      throw te instanceof st && m.invalidateQueries({
        queryKey: ["payment-methods"]
      }), te;
    }
    return O(H), m.invalidateQueries({
      queryKey: ["payment-methods"]
    }), H;
  }
  a(Ce, "runPaymentMethodMutation");
  function ge(P) {
    return new Error(`commerce client: the edge does not implement ${P}`);
  }
  a(ge, "unsupportedEdgeMethod");
  const le = e.setDefaultPaymentMethod?.bind(e),
    re = e.deletePaymentMethod?.bind(e),
    oe = e.savePaymentMethod?.bind(e),
    be = e.fixPaymentMethod?.bind(e),
    Re = e.syncPaymentInfo?.bind(e),
    Se = e.reinstateSubscription?.bind(e),
    ue = e.getStripePublishableKey?.bind(e),
    Y = e.listInvoices?.bind(e),
    ce = e.getBillingInfo?.bind(e),
    J = e.setBillingInfo?.bind(e),
    $ = e.getPaymentMethodBillingAddress?.bind(e),
    fe = e.setPaymentMethodBillingAddress?.bind(e);
  return {
    capabilities: e.capabilities,
    paymentMethodActions: {
      setDefault: le !== void 0,
      delete: re !== void 0,
      save: oe !== void 0,
      fix: be !== void 0,
      sync: Re !== void 0
    },
    servesBillingInfo: ce !== void 0 && J !== void 0,
    servesInvoices: Y !== void 0,
    servesPaymentMethodBillingAddress: $ !== void 0 && fe !== void 0,
    servesStripePublishableKey: ue !== void 0,
    subscriptionActions: {
      reinstate: Se !== void 0
    },
    getAccountEmail() {
      return e.getAccountEmail?.() ?? Promise.resolve("");
    },
    getMigrationRefundAmount() {
      return Promise.resolve(null);
    },
    resolveBrowseRequest: me,
    browse(P) {
      return m.fetchQuery(X(me(P)));
    },
    prefetchBrowse(P) {
      return m.prefetchQuery(X(me(P)));
    },
    observeBrowse(P) {
      return Pe(X(me(P)));
    },
    resolveCheckoutSessionRequest: Le,
    fetchCheckoutSession(P) {
      return m.fetchQuery(we(Le(P)));
    },
    prefetchCheckoutSession(P) {
      return m.prefetchQuery(we(Le(P)));
    },
    observeCheckoutSession(P) {
      const O = Pe({
          ...we(Le(P)),
          refetchInterval(ae) {
            if (ae.state.data === void 0) return !1;
            const ke = ae.state.data.expiresAt - sC - Date.now();
            return ke > 0 ? ke : sC;
          }
        }),
        H = new Set();
      let te, F;
      return {
        ...O,
        subscribe(ae) {
          const ke = O.subscribe(ae),
            Ge = a(() => ae(), "onRejection");
          g.add(Ge);
          function Ue() {
            ke(), g.delete(Ge), H.delete(Ue);
          }
          return a(Ue, "unsubscribe"), H.add(Ue), Ue;
        },
        getSnapshot() {
          const ae = O.getSnapshot(),
            ke = ae.data !== void 0 && f.has(ae.data.token);
          return (F === void 0 || ae !== te || F.isRejected !== ke) && (te = ae, F = {
            ...ae,
            isRejected: ke
          }), F;
        },
        dispose() {
          for (const ae of H) ae();
          O.dispose();
        }
      };
    },
    rejectCheckoutSession: b,
    async invalidateCheckoutSession(P) {
      if (P?.rejectCached) {
        for (const [, O] of m.getQueriesData({
          queryKey: ["checkout-session"]
        })) O !== void 0 && b(O);
        await m.cancelQueries({
          queryKey: ["checkout-session"]
        });
      }
      return m.invalidateQueries({
        queryKey: ["checkout-session"]
      });
    },
    adoptCheckoutSession: y,
    ownsCheckoutSession(P) {
      return l.has(P.token);
    },
    observeCheckoutSessionAdoption(P) {
      return Pe({
        queryKey: ["checkout-session-adoption", P.token],
        async queryFn() {
          const O = await y({
            sessionToken: P.token
          });
          return {
            ...P,
            ...O,
            expiresAt: Math.min(P.expiresAt, O.expiresAt)
          };
        },
        staleTime: Number.POSITIVE_INFINITY,
        gcTime: Number.POSITIVE_INFINITY,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        retryOnMount: !1
      });
    },
    observeSubscriptions(P) {
      const O = i9(P);
      return Pe({
        queryKey: O,
        queryFn: a(async ({
          signal: H
        }) => {
          const te = await e.getSubscriptions(P);
          if (!H.aborted) {
            const F = Yi(O);
            K(te, F), _(W(te), F);
          }
          return W(te);
        }, "queryFn"),
        staleTime: i
      });
    },
    observeLegacySubscriptions() {
      if (e.getLegacySubscriptions !== void 0) return Pe({
        queryKey: ["legacy-subscriptions"],
        queryFn: a(async () => (await e.getLegacySubscriptions?.()) ?? [], "queryFn"),
        staleTime: i,
        refetchInterval({
          state: P
        }) {
          const O = Date.now();
          return P.data?.some(H => H.cancellationPending === !0) === !0 ? v ??= O : v !== void 0 && O - v >= _oe && (v = void 0), v !== void 0 && O - v < Ooe ? Moe : !1;
        }
      });
    },
    async cancelSubscription(P) {
      let O;
      try {
        O = await e.cancelSubscription(P);
      } catch (ke) {
        throw ke instanceof st && ee(P.subscriptionId, ke), ke;
      }
      if (O.kind === "store-managed") return O;
      const H = m.getQueriesData({
          queryKey: ["subscriptions"]
        }).flatMap(([, ke]) => ke ?? []).find(ke => ke.subscriptionId === P.subscriptionId),
        te = B.get(P.subscriptionId)?.change ?? H?.scheduledChange;
      B.delete(P.subscriptionId), d.delete(P.subscriptionId), p.delete(P.subscriptionId);
      const F = H?.supersededBySubscriptionId,
        ae = u.get(P.subscriptionId);
      return u.set(P.subscriptionId, {
        effectiveAt: O.effectiveAt,
        pendingReplacementId: ae?.pendingReplacementId ?? F,
        cancelledScheduledChange: ae?.cancelledScheduledChange ?? te
      }), Z(), O;
    },
    async reinstateSubscription(P) {
      if (Se === void 0) throw ge("reinstateSubscription");
      let O;
      try {
        O = await Se(P);
      } catch (te) {
        throw te instanceof st && ee(P.subscriptionId, te), te;
      }
      if (O.kind !== "reinstated") return O;
      B.delete(P.subscriptionId), d.delete(P.subscriptionId);
      const H = u.get(P.subscriptionId);
      return p.set(P.subscriptionId, {
        renewsAt: O.renewsAt,
        pendingReplacementId: H?.pendingReplacementId,
        cancelledScheduledChange: H?.cancelledScheduledChange,
        caughtUpQueryHashes: new Set()
      }), u.delete(P.subscriptionId), Z(), O;
    },
    async invalidateSubscriptions() {
      await Promise.all([m.invalidateQueries({
        queryKey: ["subscriptions"]
      }), m.invalidateQueries({
        queryKey: ["legacy-subscriptions"]
      })]);
    },
    observePaymentMethods(P) {
      const O = xh(P),
        H = Pe({
          queryKey: O,
          queryFn: a(() => e.listPaymentMethods(P), "queryFn"),
          staleTime: 0
        });
      return {
        ...H,
        dispose() {
          H.dispose();
          const te = m.getQueryCache().find({
            queryKey: O
          });
          te !== void 0 && te.getObserversCount() === 0 && m.removeQueries({
            queryKey: O,
            exact: !0
          });
        }
      };
    },
    invalidatePaymentMethods() {
      return m.invalidateQueries({
        queryKey: ["payment-methods"]
      });
    },
    async setDefaultPaymentMethod(P) {
      if (le === void 0) throw ge("setDefaultPaymentMethod");
      await Ce(() => le(P), () => {
        Q(P, O => {
          const H = O.find(te => te.paymentMethodId === P.paymentMethodId);
          return H === void 0 ? O : he(O, H);
        });
      });
    },
    async deletePaymentMethod(P) {
      if (re === void 0) throw ge("deletePaymentMethod");
      await Ce(() => re(P), () => {
        Q(P, O => O.filter(H => H.paymentMethodId !== P.paymentMethodId));
      });
    },
    savePaymentMethod(P) {
      if (oe === void 0) throw ge("savePaymentMethod");
      return Ce(() => oe(P), O => Te(P, O));
    },
    fixPaymentMethod(P) {
      if (be === void 0) throw ge("fixPaymentMethod");
      return Ce(() => be(P), O => {
        Te(P, O), O.status === "saved" && m.invalidateQueries({
          queryKey: ["subscriptions"]
        });
      });
    },
    async syncPaymentInfo(P) {
      if (Re === void 0) throw ge("syncPaymentInfo");
      await Re(P);
    },
    observeStripePublishableKey() {
      if (ue === void 0) throw ge("getStripePublishableKey");
      return Pe({
        queryKey: ["stripe-publishable-key"],
        queryFn: ue,
        staleTime: Number.POSITIVE_INFINITY
      });
    },
    observeInvoices(P = {}) {
      if (Y === void 0) throw ge("listInvoices");
      return Pe({
        queryKey: ["invoices", P.teamId ?? ""],
        queryFn: a(() => Y(P), "queryFn"),
        staleTime: i
      });
    },
    observeBillingInfo(P) {
      if (ce === void 0) throw ge("getBillingInfo");
      return Pe({
        queryKey: iC(P),
        queryFn: a(() => ce(P), "queryFn"),
        staleTime: i
      });
    },
    async setBillingInfo(P) {
      if (J === void 0) throw ge("setBillingInfo");
      await J(P);
      const O = iC(P);
      m.setQueryData(O, H => H === void 0 ? H : {
        ...P.billingInfo,
        address: P.billingInfo.address ?? H.address
      }), m.invalidateQueries({
        queryKey: O
      });
    },
    observePaymentMethodBillingAddress(P) {
      if ($ === void 0) throw ge("getPaymentMethodBillingAddress");
      return Pe({
        queryKey: cC(P),
        queryFn: a(() => $(P), "queryFn"),
        staleTime: i
      });
    },
    async setPaymentMethodBillingAddress(P) {
      if (fe === void 0) throw ge("setPaymentMethodBillingAddress");
      const O = await fe(P),
        H = cC(P);
      await m.cancelQueries({
        queryKey: H
      }), m.setQueryData(H, te => ({
        ...te,
        ...O
      }));
    },
    createCheckoutFlow({
      selections: P,
      session: O,
      initialSession: H,
      preparedSession: te,
      retainPending: F,
      platform: ae,
      handleAction: ke,
      inAppPurchaseAcquireAttempts: Ge,
      collectBillingEmail: Ue,
      returnUrl: Ne,
      resume: wt,
      changeSku: Je
    }) {
      if (Je !== void 0) {
        const se = P[0]?.skuId;
        if (se === void 0) throw new Error("change-sku checkout needs a sku");
        const ie = {
          ...t,
          ...r
        }.product;
        if (ie === void 0) throw new Error("change-sku checkout needs a product line \u2014 supply market or browseDefaults");
        return C({
          collectBillingEmail: Ue,
          edge: e,
          handleAction: ke,
          inAppPurchaseAcquireAttempts: Ge,
          path: ne({
            edge: e,
            subscriptionId: Je.subscriptionId,
            skuId: se,
            pricingId: Je.pricingId,
            quantity: Je.quantity,
            country: Je.country,
            platform: Je.platform,
            product: ie
          }),
          platform: Je.platform,
          resume: wt,
          returnUrl: Ne,
          selections: P,
          taxInclusive: Je.taxInclusive
        }, F);
      }
      const $e = Le(O),
        De = ae ?? ($e.platforms.length === 1 ? $e.platforms[0] : void 0);
      if (De === void 0) throw new Error("checkout is missing its committed platform \u2014 pass platform when the session pins more than one candidate");
      if (!$e.platforms.includes(De)) throw new Error(`checkout platform ${De} is not among the session's candidate platforms`);
      let ze = H;
      async function U({
        fresh: se = !1
      } = {}) {
        if (!se && ze !== void 0 && ze.expiresAt > Date.now()) return ze.token;
        const ie = we($e);
        return ze = await m.fetchQuery(se ? {
          ...ie,
          staleTime: 0
        } : ie), ze.token;
      }
      return a(U, "getSessionToken"), C({
        collectBillingEmail: Ue,
        edge: e,
        handleAction: ke,
        inAppPurchaseAcquireAttempts: Ge,
        path: pe(VS({
          edge: e,
          selections: P,
          platform: De,
          preparedSession: te,
          getSessionToken: U
        }), P, $e.teamId),
        platform: De,
        preparedSession: te,
        resume: wt,
        returnUrl: Ne,
        selections: P,
        taxInclusive: te?.skuPricings.some(se => e8(se.pricing) && se.pricing.billingPlatform === De && P.some(ie => ie.skuId === se.skuId && (ie.interval === void 0 || ie.interval === se.pricing.interval))),
        teamId: $e.teamId
      }, F);
    },
    getPendingCheckout() {
      return x;
    },
    invalidateCatalog() {
      return m.invalidateQueries({
        queryKey: ["browse"]
      });
    },
    dehydrateCatalog() {
      return {
        state: EL(m, {
          shouldDehydrateQuery: a(P => qw(P) && (P.queryKey[0] === "browse" || P.queryKey[0] === "checkout-session"), "shouldDehydrateQuery")
        })
      };
    },
    dispose() {
      for (const P of h) P.dispose();
      u.clear(), d.clear(), p.clear(), m.unmount(), m.clear();
    }
  };
}
a(s9, "createCommerceClient");
var m9 = "PREPAID_ONLY_HOST";
function qo(e) {
  return Promise.reject(new st(m9, `This host mounts only the prepaid-credit surface; ${e} is not available here.`, {
    retriable: !1
  }));
}
a(qo, "unsupported");
function lC() {
  return {
    capabilities: {
      authed: !0
    },
    browse: a(() => qo("browsing the catalog"), "browse"),
    createCheckoutSession: a(() => qo("checkout"), "createCheckoutSession"),
    adoptCheckoutSession: a(() => qo("checkout"), "adoptCheckoutSession"),
    getCartForSession: a(() => qo("checkout"), "getCartForSession"),
    attachPaymentMethod: a(() => qo("attaching a payment method"), "attachPaymentMethod"),
    acquire: a(() => qo("purchasing a subscription"), "acquire"),
    getAcquisitionStatus: a(() => qo("purchasing a subscription"), "getAcquisitionStatus"),
    getEntitlements: a(() => qo("reading entitlements"), "getEntitlements"),
    getSubscriptions: a(() => qo("reading subscriptions"), "getSubscriptions"),
    cancelSubscription: a(() => qo("cancelling a subscription"), "cancelSubscription"),
    listPaymentMethods: a(() => qo("listing payment methods"), "listPaymentMethods")
  };
}
a(lC, "createPrepaidOnlyCommerceEdge");
function uC() {
  return s9({
    edge: lC()
  });
}
a(uC, "createPrepaidOnlyCommerceClient");
var l9 = `${LA}
${Poe}`,
  Loe = "anysphere-xai-commerce-prepaid",
  Foe = "anysphere-xai-commerce-prepaid",
  Voe = a(() => {}, "NO_COMMERCE_NAVIGATION");
function su({
  prepaidClient: e,
  themeType: t,
  skin: r,
  locale: o = "en",
  onOpenUrl: n,
  className: i,
  children: c
}) {
  const [s] = DY(uC);
  OY(() => () => s.dispose(), [s]);
  const m = _Y(l => {
    const u = u9(l.target);
    u === null || u.href === "" || (l.preventDefault(), !(l.type === "auxclick" && l.button !== 1) && n(u.href));
  }, [n]);
  return FY(LY, {
    children: [Gu("style", {
      href: Loe,
      precedence: Foe,
      children: l9
    }), Gu("div", {
      className: i === void 0 ? "cursor-commerce" : `cursor-commerce ${i}`,
      "data-skin": r,
      "data-theme": t,
      onAuxClickCapture: m,
      onClickCapture: m,
      children: Gu(OA, {
        client: s,
        locale: o,
        navigate: Voe,
        children: Gu(q4, {
          client: e,
          children: c
        })
      })
    })]
  });
}
a(su, "CursorPrepaidSurface");
function u9(e) {
  return e === null || typeof e.closest != "function" ? null : e.closest("a[href]");
}
a(u9, "anchorOf");
function d9({
  prepaidClient: e,
  open: t,
  onOpenChange: r,
  themeType: o,
  skin: n,
  locale: i,
  onOpenUrl: c
}) {
  return $I(su, {
    locale: i,
    onOpenUrl: c,
    prepaidClient: e,
    skin: n,
    themeType: o,
    children: $I(aC, {
      onOpenChange: r,
      open: t
    })
  });
}
a(d9, "CursorAutoTopUpModal"), NA();
var p9 = ["Buy credits", "Auto top-up when balance is low", "Set Up", "Purchase Credits", "Automatic top-ups", "Top up amount", "Top up when balance is below", "Turn Off", "Save", "Cancel", "Done", "Extra usage credits", "Buy Credits", "Set Auto Top-Up", "Monthly usage", "Monthly spend limit", "Edit monthly spend limit", "Monthly spend limit reached. Increase your limit to continue working.", "Set a monthly limit for usage credits"],
  Boe = {
    "Extra usage credits": "Additional usage credits",
    "Monthly usage": "Monthly additional usage",
    "Monthly spend limit": "Monthly additional usage limit",
    "Buy Credits": "Buy credits",
    "Set Auto Top-Up": "Set auto top-up",
    "Edit monthly spend limit": "Edit monthly additional usage limit",
    "Monthly spend limit reached. Increase your limit to continue working.": "Monthly additional usage limit reached. Increase your limit to continue working.",
    "Set a monthly limit for usage credits": "A monthly spend limit for your additional usage."
  },
  Uoe = "translation";
function f9(e) {
  return p9.includes(e);
}
a(f9, "isCopyKey");
async function h9(e, t) {
  const {
    instance: r,
    ready: o
  } = $g(e);
  if (await o, !r.isInitialized) return;
  const n = {};
  for (const [s, m] of Object.entries(t)) f9(s) && typeof m == "string" && m.length > 0 && (n[s] = m);
  if (Object.keys(n).length === 0) return;
  const i = r.resolvedLanguage ?? r.language;
  r.addResourceBundle(i, Uoe, n, !0, !0), r.services.i18nFormat?.clearCache?.();
}
a(h9, "applyCursorCommerceCopy"), xr(), xr(), xr(), Uo();
var joe = 1e6;
function x9(e, t, r) {
  const o = {
    currencyCode: r,
    unitMicros: joe
  };
  if (e.trim() === "") return t === null ? {
    kind: "unchanged"
  } : {
    kind: "invalid",
    issue: {
      code: "AMOUNT_FORMAT"
    }
  };
  const n = Po(e, r);
  return n === null ? {
    kind: "invalid",
    issue: {
      code: "AMOUNT_FORMAT"
    }
  } : n.unitMicros > 0 && n.unitMicros < o.unitMicros ? {
    kind: "invalid",
    issue: {
      code: "BELOW_MINIMUM",
      limit: o
    }
  } : t !== null && ai(n, t) ? {
    kind: "unchanged"
  } : {
    kind: "ready",
    limit: n
  };
}
a(x9, "planMonthlySpendLimit");
function g9({
  wallet: e,
  onDone: t,
  onSavingChange: r
}) {
  const {
      client: o
    } = sf(),
    {
      locale: n
    } = jt(),
    [i] = xm(() => e.monthlySpendLimit ?? null),
    [c, s] = xm(() => i === null ? "" : af(Qi(i), n)),
    [m, l] = xm(null),
    [u, d] = xm(null),
    [p, h] = xm(null),
    f = i?.currencyCode ?? e.balance.currencyCode,
    g = e.availability.kind === "unavailable",
    x = nf(c, n),
    v = x9(x, i, f),
    w = VY(a(function () {
      l(C => C?.code === "AMOUNT_FORMAT" ? C : {
        code: "AMOUNT_FORMAT"
      });
    }, "refuseInput"), []);
  async function y(b, C) {
    h(null), d(b), r?.(!0);
    try {
      await o.setMonthlySpendLimit(C);
    } catch (I) {
      h({
        code: I instanceof st ? I.code : void 0
      }), d(null), r?.(!1);
      return;
    }
    d(null), r?.(!1), t();
  }
  return a(y, "write"), {
    state: {
      currencyCode: f,
      failure: p,
      issue: m,
      saved: i,
      saving: u,
      value: c,
      zeroLimit: Po(x, f)?.unitMicros === 0
    },
    actions: {
      refuseInput: w,
      async save() {
        if (!(u !== null || g)) {
          if (v.kind === "invalid") {
            l(v.issue);
            return;
          }
          if (v.kind === "unchanged") {
            t();
            return;
          }
          await y("limit", v.limit);
        }
      },
      setValue(b) {
        s(b), l(null);
      },
      async removeLimit() {
        u !== null || g || i === null || (l(null), await y("off", null));
      }
    }
  };
}
a(g9, "useMonthlySpendLimitForm"), fo(), Hn();
function dC({
  open: e,
  onOpenChange: t
}) {
  const [r, o] = jY(!1),
    n = UY(!1);
  function i(c) {
    !c && n.current || t(c);
  }
  return a(i, "handleOpenChange"), Qt(dt, {
    open: e,
    onOpenChange: i,
    size: "md",
    mobileSize: "md",
    portal: !1,
    disablePointerDismissal: r,
    children: Qt(dt.Content, {
      className: "x-commerce x-commerce-modal-in text-body gap-4",
      backdropClassName: "x-commerce x-commerce-fade-in",
      children: e ? Qt(v9, {
        onClose: a(() => {
          t(!1);
        }, "onClose"),
        onSavingChange: a(c => {
          n.current = c, o(c);
        }, "onSavingChange")
      }) : null
    })
  });
}
a(dC, "MonthlySpendLimitModal");