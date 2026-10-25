function KE(e) {
  const {
      signal: t,
      cleanup: r
    } = SG(e.timeoutMs),
    o = yG(e.signal, t);
  return [o.signal, a(function (i) {
    const c = o.signal.aborted ? ir.from(nx(o.signal), ht.Canceled) : ir.from(i);
    return o.abort(c), r(), Promise.reject(c);
  }, "abort"), a(function () {
    r(), o.abort();
  }, "done")];
}
a(KE, "setupSignal"), Uo();
var WE = xi("CiRwcm9kL2NoYXJnZXItcHJvdG8vcHJvdG8vdHlwZXMucHJvdG8SDHByb2RfY2hhcmdlciITCgRDZW50EgsKA3ZhbBgBIAEoAyIwChpDaGVja291dFVpTG9jYXRpb25FbWJlZGRlZBISCgpyZXR1cm5fdXJsGAEgASgJIjUKHkNoZWNrb3V0VWlMb2NhdGlvblN0cmlwZUhvc3RlZBITCgtzdWNjZXNzX3VybBgBIAEoCSI2CiBDaGVja291dFVpTG9jYXRpb25TdHJpcGVFbGVtZW50cxISCgpyZXR1cm5fdXJsGAEgASgJIvABChJDaGVja291dFVpTG9jYXRpb24SPAoIZW1iZWRkZWQYCiABKAsyKC5wcm9kX2NoYXJnZXIuQ2hlY2tvdXRVaUxvY2F0aW9uRW1iZWRkZWRIABJFCg1zdHJpcGVfaG9zdGVkGBQgASgLMiwucHJvZF9jaGFyZ2VyLkNoZWNrb3V0VWlMb2NhdGlvblN0cmlwZUhvc3RlZEgAEkkKD3N0cmlwZV9lbGVtZW50cxgeIAEoCzIuLnByb2RfY2hhcmdlci5DaGVja291dFVpTG9jYXRpb25TdHJpcGVFbGVtZW50c0gAQgoKCGxvY2F0aW9uIlwKEkNoZWNrb3V0U2Vzc2lvbklkcxIQCgN1cmwYASABKAlIAIgBARIaCg1jbGllbnRfc2VjcmV0GAIgASgJSAGIAQFCBgoEX3VybEIQCg5fY2xpZW50X3NlY3JldGIGcHJvdG8z"),
  qne = sa(WE, 0),
  Zne = sa(WE, 4),
  Su = xi("CjBwcm9kL2dyb2svYmFja2VuZC9wcm90by9ncm9rX2J1aWxkX2JpbGxpbmcucHJvdG8SC2dyb2tfYXBpX3YyInEKEUdyb2tDcmVkaXRzQ29uZmlnEisKD3ByZXBhaWRfYmFsYW5jZRgMIAEoCzISLnByb2RfY2hhcmdlci5DZW50Ei8KDXRvcF91cF9tZXRob2QYDSABKA4yGC5ncm9rX2FwaV92Mi5Ub3BVcE1ldGhvZCJDChtHZXRHcm9rQ3JlZGl0c0NvbmZpZ1JlcXVlc3QSJAocZXhjbHVkZV9sZWdhY3lfbW9udGhseV91c2FnZRgBIAEoCCJOChxHZXRHcm9rQ3JlZGl0c0NvbmZpZ1Jlc3BvbnNlEi4KBmNvbmZpZxgBIAEoCzIeLmdyb2tfYXBpX3YyLkdyb2tDcmVkaXRzQ29uZmlnIqoBCiZUb3BVcE9yR2V0RXhpc3RpbmdQZW5kaW5nQ2hhbmdlUmVxdWVzdBIiCgZhbW91bnQYASABKAsyEi5wcm9kX2NoYXJnZXIuQ2VudBIeChFwYXltZW50X21ldGhvZF9pZBgCIAEoCUgAiAEBEhcKCmJlbmVmaXRfaWQYCiABKAlIAYgBAUIUChJfcGF5bWVudF9tZXRob2RfaWRCDQoLX2JlbmVmaXRfaWQiXAonVG9wVXBPckdldEV4aXN0aW5nUGVuZGluZ0NoYW5nZVJlc3BvbnNlEjEKBmNoYW5nZRgBIAEoCzIhLmdyb2tfYXBpX3YyLlByZXBhaWRCYWxhbmNlQ2hhbmdlIrIBCiRUb3BVcFVzaW5nSW5saW5lUGF5bWVudE1ldGhvZFJlcXVlc3QSIgoGYW1vdW50GAEgASgLMhIucHJvZF9jaGFyZ2VyLkNlbnQSPgoUY2hlY2tvdXRfdWlfbG9jYXRpb24YAiABKAsyIC5wcm9kX2NoYXJnZXIuQ2hlY2tvdXRVaUxvY2F0aW9uEhcKCmJlbmVmaXRfaWQYCiABKAlIAIgBAUINCgtfYmVuZWZpdF9pZCKPAQolVG9wVXBVc2luZ0lubGluZVBheW1lbnRNZXRob2RSZXNwb25zZRI+ChRjaGVja291dF9zZXNzaW9uX2lkcxgBIAEoCzIgLnByb2RfY2hhcmdlci5DaGVja291dFNlc3Npb25JZHMSFwoKaW52b2ljZV9pZBgCIAEoCUgAiAEBQg0KC19pbnZvaWNlX2lkIugEChRQcmVwYWlkQmFsYW5jZUNoYW5nZRIiCgZhbW91bnQYASABKAsyEi5wcm9kX2NoYXJnZXIuQ2VudBIXCgppbnZvaWNlX2lkGAIgASgJSACIAQESHgoRaW52b2ljZV9yZWZlcmVuY2UYAyABKAlIAYgBARIvCgtjcmVhdGVfdGltZRgEIAEoCzIaLmdvb2dsZS5wcm90b2J1Zi5UaW1lc3RhbXASSAoMdG9wdXBfc3RhdHVzGAUgASgOMi0uZ3Jva19hcGlfdjIuUHJlcGFpZEJhbGFuY2VDaGFuZ2UuVG9wVXBTdGF0dXNIAogBARJFCg1jaGFuZ2Vfb3JpZ2luGAYgASgOMi4uZ3Jva19hcGlfdjIuUHJlcGFpZEJhbGFuY2VDaGFuZ2UuQ2hhbmdlT3JpZ2luIocBCgtUb3BVcFN0YXR1cxILCgdJTlZBTElEEAASFwoTVE9fR0VORVJBVEVfSU5WT0lDRRABEh4KGkZBSUxFRF9UT19HRU5FUkFURV9JTlZPSUNFEAISDQoJVE9fQ0hBUkdFEAMSFAoQRkFJTEVEX1RPX0NIQVJHRRAEEg0KCVNVQ0NFRURFRBAFInEKDENoYW5nZU9yaWdpbhISCg5JTlZBTElEX09SSUdJThAAEgwKCFBVUkNIQVNFEAESCQoFU1BFTkQQAhIKCgZSRUZVTkQQAxIKCgZNQU5VQUwQBBIRCg1BVVRPX1BVUkNIQVNFEAUSCQoFUFJPTU8QBkINCgtfaW52b2ljZV9pZEIUChJfaW52b2ljZV9yZWZlcmVuY2VCDwoNX3RvcHVwX3N0YXR1cyJ6CiFMaXN0UHJlcGFpZEJhbGFuY2VDaGFuZ2VzUmVzcG9uc2USMgoHY2hhbmdlcxgBIAMoCzIhLmdyb2tfYXBpX3YyLlByZXBhaWRCYWxhbmNlQ2hhbmdlEiEKBXRvdGFsGAIgASgLMhIucHJvZF9jaGFyZ2VyLkNlbnQizQEKDUF1dG9Ub3B1cFJ1bGUSDwoHZW5hYmxlZBgBIAEoCBIxChVtaW5fYmVmb3JlX2hpdHRpbmdfc2wYAiABKAsyEi5wcm9kX2NoYXJnZXIuQ2VudBIoCgx0b3B1cF9hbW91bnQYAyABKAsyEi5wcm9kX2NoYXJnZXIuQ2VudBI1ChRtYXhfYW1vdW50X3Blcl9tb250aBgEIAEoCzISLnByb2RfY2hhcmdlci5DZW50SACIAQFCFwoVX21heF9hbW91bnRfcGVyX21vbnRoIlIKGEdldEF1dG9Ub3B1cFJ1bGVSZXNwb25zZRItCgRydWxlGAEgASgLMhouZ3Jva19hcGlfdjIuQXV0b1RvcHVwUnVsZUgAiAEBQgcKBV9ydWxlIkMKF1NldEF1dG9Ub3B1cFJ1bGVSZXF1ZXN0EigKBHJ1bGUYASABKAsyGi5ncm9rX2FwaV92Mi5BdXRvVG9wdXBSdWxlIhoKGFNldEF1dG9Ub3B1cFJ1bGVSZXNwb25zZSKgAQoZR2V0QXV0b1RvcHVwU3RhdHNSZXNwb25zZRImCh5jdXJyX251bV9vZl90b3B1cHNfaW5fMjRfaG91cnMYASABKAMSJQodbWF4X251bV9vZl90b3B1cHNfaW5fMjRfaG91cnMYAiABKAMSNAoYYW1vdW50X3RvcHBlZF91cF90aGlzX2JwGAMgASgLMhIucHJvZF9jaGFyZ2VyLkNlbnQqfQoLVG9wVXBNZXRob2QSHQoZVE9QX1VQX01FVEhPRF9VTlNQRUNJRklFRBAAEiYKIlRPUF9VUF9NRVRIT0RfU0FWRURfUEFZTUVOVF9NRVRIT0QQARInCiNUT1BfVVBfTUVUSE9EX0lOTElORV9QQVlNRU5UX01FVEhPRBACMpMGChBHcm9rQnVpbGRCaWxsaW5nEm0KFEdldEdyb2tDcmVkaXRzQ29uZmlnEiguZ3Jva19hcGlfdjIuR2V0R3Jva0NyZWRpdHNDb25maWdSZXF1ZXN0GikuZ3Jva19hcGlfdjIuR2V0R3Jva0NyZWRpdHNDb25maWdSZXNwb25zZSIAEmUKGUxpc3RQcmVwYWlkQmFsYW5jZUNoYW5nZXMSFi5nb29nbGUucHJvdG9idWYuRW1wdHkaLi5ncm9rX2FwaV92Mi5MaXN0UHJlcGFpZEJhbGFuY2VDaGFuZ2VzUmVzcG9uc2UiABKOAQofVG9wVXBPckdldEV4aXN0aW5nUGVuZGluZ0NoYW5nZRIzLmdyb2tfYXBpX3YyLlRvcFVwT3JHZXRFeGlzdGluZ1BlbmRpbmdDaGFuZ2VSZXF1ZXN0GjQuZ3Jva19hcGlfdjIuVG9wVXBPckdldEV4aXN0aW5nUGVuZGluZ0NoYW5nZVJlc3BvbnNlIgASiAEKHVRvcFVwVXNpbmdJbmxpbmVQYXltZW50TWV0aG9kEjEuZ3Jva19hcGlfdjIuVG9wVXBVc2luZ0lubGluZVBheW1lbnRNZXRob2RSZXF1ZXN0GjIuZ3Jva19hcGlfdjIuVG9wVXBVc2luZ0lubGluZVBheW1lbnRNZXRob2RSZXNwb25zZSIAElMKEEdldEF1dG9Ub3B1cFJ1bGUSFi5nb29nbGUucHJvdG9idWYuRW1wdHkaJS5ncm9rX2FwaV92Mi5HZXRBdXRvVG9wdXBSdWxlUmVzcG9uc2UiABJhChBTZXRBdXRvVG9wdXBSdWxlEiQuZ3Jva19hcGlfdjIuU2V0QXV0b1RvcHVwUnVsZVJlcXVlc3QaJS5ncm9rX2FwaV92Mi5TZXRBdXRvVG9wdXBSdWxlUmVzcG9uc2UiABJVChFHZXRBdXRvVG9wdXBTdGF0cxIWLmdvb2dsZS5wcm90b2J1Zi5FbXB0eRomLmdyb2tfYXBpX3YyLkdldEF1dG9Ub3B1cFN0YXRzUmVzcG9uc2UiAGIGcHJvdG8z", [Ane, kne, WE]),
  Cu = $h(Wh(Su, 7, 0)),
  dc = $h(Wh(Su, 7, 1)),
  Qne = sa(Su, 9),
  $E = $h(Wh(Su, 0)),
  Jne = IG(Su, 0);
function ax(e, t) {
  const r = e?.val ?? 0n;
  if (r > BigInt(Number.MAX_SAFE_INTEGER) || r < -BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError(`Cent value ${r} exceeds the safe integer range`);
  return zp(Number(r), t);
}
a(ax, "moneyFromCent");
function pc(e) {
  return Ir(qne, {
    val: BigInt(Gp(e))
  });
}
a(pc, "centFromMoney");
function Eu(e, t) {
  const r = ax(e.amount, t),
    o = {
      id: [e.invoiceId ?? e.invoiceReference ?? "", e.originCode, e.createdAtMs, r.unitMicros].join(":"),
      kind: e.origin,
      amount: {
        currencyCode: t,
        unitMicros: 0 - r.unitMicros
      },
      createdAt: e.createdAtMs
    },
    n = MG(e.status);
  return n !== void 0 && (o.status = n), o;
}
a(Eu, "mapBalanceChange");
function NG(e) {
  const t = new Map();
  return e.map(r => {
    const o = t.get(r.id) ?? 0;
    return t.set(r.id, o + 1), o === 0 ? r : {
      ...r,
      id: `${r.id}#${o}`
    };
  });
}
a(NG, "dedupeHistoryIds");
var eae = {
  succeeded: "succeeded",
  "failed-charge": "failed",
  "failed-invoice": "failed",
  pending: "pending"
};
function MG(e) {
  return e === void 0 ? void 0 : eae[e];
}
a(MG, "mapTopUpStatus");
function YE(e, t) {
  const r = e?.amount === void 0 ? t : Eu(e, t.currencyCode).amount;
  switch (e?.status) {
    case "succeeded":
      return {
        kind: "succeeded",
        amount: r
      };
    case "pending":
      return {
        kind: "processing",
        amount: r,
        reference: e.invoiceReference ?? e.invoiceId ?? Eu(e, t.currencyCode).id
      };
    case "failed-charge":
      return {
        kind: "failed",
        amount: r,
        code: "CHARGE_FAILED",
        retriable: !0
      };
    case "failed-invoice":
      return {
        kind: "failed",
        amount: r,
        code: "INVOICE_GENERATION_FAILED",
        retriable: !0
      };
    default:
      throw new st("UNKNOWN_TOP_UP_STATUS", "The server answered with a top-up status this adapter does not know", {
        retriable: !0
      });
  }
}
a(YE, "mapTopUpOutcome");
function ku(e, t) {
  const r = ax(e, t);
  return {
    ...r,
    unitMicros: Math.abs(r.unitMicros)
  };
}
a(ku, "moneyMagnitudeFromCent");
function ix(e, t) {
  if (e === void 0) return null;
  const r = ku(e.topupAmount, t);
  if (!e.enabled && r.unitMicros === 0) return null;
  const o = ku(e.maxAmountPerMonth, t);
  return {
    enabled: e.enabled,
    threshold: ku(e.minBeforeHittingSl, t),
    amount: r,
    monthlyCap: o.unitMicros === 0 ? null : o
  };
}
a(ix, "mapAutoTopUpRule");
function _G(e, t) {
  if (e === null) {
    const r = pc({
      currencyCode: t,
      unitMicros: 0
    });
    return {
      enabled: !1,
      minBeforeHittingSl: r,
      topupAmount: r,
      maxAmountPerMonth: void 0
    };
  }
  return {
    enabled: e.enabled,
    minBeforeHittingSl: pc(e.threshold),
    topupAmount: pc(e.amount),
    maxAmountPerMonth: e.monthlyCap === null ? void 0 : pc(e.monthlyCap)
  };
}
a(_G, "mapAutoTopUpRuleRequest");
function OG(e, t) {
  return Ir(Zne, e === "stripe-hosted" ? {
    location: {
      case: "stripeHosted",
      value: {
        successUrl: t ?? ""
      }
    }
  } : {
    location: {
      case: "embedded",
      value: {
        returnUrl: t ?? ""
      }
    }
  });
}
a(OG, "mapCheckoutUiLocation");
function DG(e, t) {
  return t === "stripe-hosted" ? e.url !== void 0 && e.url !== "" ? {
    kind: "redirect",
    url: e.url
  } : void 0 : e.clientSecret !== void 0 && e.clientSecret !== "" ? {
    kind: "embedded",
    clientSecret: e.clientSecret
  } : void 0;
}
a(DG, "mapInlineHandoff");
var tae = "USD",
  rae = 20;
function LG(e) {
  return {
    minimum: Wi(5, e),
    maximum: Wi(1e4, e),
    monthlyCapMaximum: Wi(1e6, e)
  };
}
a(LG, "defaultLimits");
var oae = {
  [ht.PermissionDenied]: {
    code: "PERMISSION_DENIED",
    retriable: !1
  },
  [ht.Unauthenticated]: {
    code: "SUBJECT_REQUIRED",
    retriable: !1
  },
  [ht.FailedPrecondition]: {
    code: "PREPAID_UNAVAILABLE",
    retriable: !1
  },
  [ht.InvalidArgument]: {
    code: "INVALID_REQUEST",
    retriable: !1
  },
  [ht.ResourceExhausted]: {
    code: "RATE_LIMITED",
    retriable: !0
  },
  [ht.NotFound]: {
    code: "NOT_FOUND",
    retriable: !1
  }
};
function FG(e) {
  const t = oae[e.code];
  if (t !== void 0) return new st(t.code, e.rawMessage, {
    retriable: t.retriable
  });
}
a(FG, "businessErrorFrom");
async function Da(e) {
  try {
    return await e();
  } catch (t) {
    if (t instanceof ir) {
      const r = FG(t);
      if (r !== void 0) throw r;
    }
    throw t;
  }
}
a(Da, "call");
async function VG(e) {
  try {
    return await Da(e);
  } catch (t) {
    throw t instanceof st ? t.retriable ? new st(t.code, t.message, {
      retriable: !1
    }) : t : new st("INLINE_TOP_UP_INTERRUPTED", "The inline top-up request did not complete; a checkout session may already exist", {
      retriable: !1
    });
  }
}
a(VG, "callNonRetriable");
var nae = 6e4;
function BG(e, {
  authed: t = !0,
  currencyCode: r = tae,
  countryCode: o,
  limits: n = LG(r),
  historyLimit: i = rae,
  inlineCheckout: c = "stripe-hosted"
}) {
  function s() {
    if (!t) throw new st("SUBJECT_REQUIRED", "This operation requires an authenticated billing account", {
      retriable: !1
    });
  }
  a(s, "requireSubject");
  async function m() {
    try {
      const [x, v, w] = await Promise.all([Da(() => e.getAutoTopupRule()), Da(() => e.getAutoTopupStats()), Da(() => e.getSupportedTopUpMethod(o))]);
      return {
        permitted: !0,
        rule: ix(x, r),
        spent: ku(v.amountToppedUpThisBp, r),
        availability: w === void 0 ? {
          kind: "unavailable",
          reason: "unknown"
        } : {
          kind: "available",
          topUpMethod: w
        }
      };
    } catch (x) {
      if (x instanceof st && x.code === "PERMISSION_DENIED") return {
        permitted: !1
      };
      throw x;
    }
  }
  a(m, "readManagement");
  const l = new Map(),
    u = new Map(),
    d = new Map(),
    p = new Set();
  async function h(x) {
    let v;
    try {
      v = await e.listBalanceChanges();
    } catch {
      return {
        kind: "unknown"
      };
    }
    const w = v.rows.map(y => ({
      wireRow: y,
      row: Eu(y, r)
    })).filter(({
      row: y
    }) => y.kind === "purchase" && ai(y.amount, x.amount) && y.createdAt >= x.startedAt - nae).toSorted((y, b) => b.row.createdAt - y.row.createdAt)[0];
    return w === void 0 ? {
      kind: "no-charge"
    } : {
      kind: "recovered",
      outcome: YE(w.wireRow, x.amount)
    };
  }
  a(h, "recoverFromLedger");
  async function f(x, v) {
    const w = l.get(v);
    if (w !== void 0) {
      const C = await h(w);
      if (C.kind === "recovered") return C.outcome;
      if (C.kind === "unknown") throw new st("LEDGER_UNAVAILABLE", "Could not confirm whether the earlier top-up was charged", {
        retriable: !0
      });
    }
    const y = w ?? {
      amount: x,
      startedAt: Date.now()
    };
    l.set(v, y);
    let b;
    try {
      b = await Da(() => e.topUp(pc(x)));
    } catch (C) {
      if (C instanceof st) throw C;
      const I = await h(y);
      if (I.kind === "recovered") return I.outcome;
      throw C;
    }
    return YE(b, x);
  }
  a(f, "sendTopUp");
  async function g(x, v, w) {
    const y = DG(await VG(() => e.topUpInline(pc(x), OG(c, v), w ?? o)), c);
    if (y === void 0) throw new st("INLINE_TOP_UP_UNAVAILABLE", "The server returned no checkout session for the top-up", {
      retriable: !1
    });
    return y;
  }
  return a(g, "mintInlineSession"), {
    capabilities: {
      authed: t
    },
    async getWallet() {
      s();
      const [x, v] = await Promise.all([Da(() => e.listBalanceChanges()), m()]),
        w = NG(x.rows.map(C => Eu(C, r)).toSorted((C, I) => I.createdAt - C.createdAt)),
        y = w.filter(C => C.status === "pending").length,
        b = {
          balance: {
            currencyCode: r,
            unitMicros: 0 - ax(x.total, r).unitMicros
          },
          pendingTopUps: y,
          limits: n,
          history: w.slice(0, i)
        };
      return v.permitted ? {
        ...b,
        availability: v.availability,
        autoTopUp: v.rule,
        autoTopUpSpentThisPeriod: v.spent
      } : {
        ...b,
        availability: {
          kind: "unavailable",
          reason: "not-permitted"
        },
        autoTopUp: null,
        autoTopUpSpentThisPeriod: Wi(0, r)
      };
    },
    topUp({
      amount: x,
      idempotencyKey: v
    }) {
      s();
      const w = u.get(v);
      if (w !== void 0) return w;
      const y = f(x, v).finally(() => {
        u.delete(v);
      });
      return u.set(v, y), y;
    },
    startInlineTopUp({
      amount: x,
      idempotencyKey: v,
      returnUrl: w,
      countryCode: y
    }) {
      s();
      const b = d.get(v);
      if (b !== void 0) return b;
      if (p.has(v)) return Promise.reject(new st("INLINE_TOP_UP_INTERRUPTED", "This inline top-up already failed once and must not be sent again; a checkout session may exist", {
        retriable: !1
      }));
      if (c === "stripe-hosted" && (w === void 0 || w.trim() === "")) return Promise.reject(new st("RETURN_URL_REQUIRED", "A hosted inline top-up needs a returnUrl to send the payer back to", {
        retriable: !1
      }));
      const C = g(x, w, y);
      return d.set(v, C), C.catch(() => {
        d.delete(v), p.add(v);
      }), C;
    },
    async setAutoTopUpRule(x) {
      s();
      const v = _G(x, r);
      try {
        await Da(() => e.setAutoTopupRule(v));
      } catch (w) {
        throw x?.enabled === !0 && w instanceof st && w.code === "PREPAID_UNAVAILABLE" ? new st("PAYMENT_METHOD_REQUIRED", w.message, {
          retriable: !1
        }) : w;
      }
      try {
        return ix(await Da(() => e.getAutoTopupRule()), r);
      } catch (w) {
        if (w instanceof st) throw w;
        return ix(v, r);
      }
    }
  };
}
a(BG, "createPrepaidEdgeFromWire");
var aae = {
  [dc.INVALID_ORIGIN]: "unknown",
  [dc.PURCHASE]: "purchase",
  [dc.SPEND]: "spend",
  [dc.REFUND]: "refund",
  [dc.MANUAL]: "adjustment",
  [dc.AUTO_PURCHASE]: "auto-purchase",
  [dc.PROMO]: "adjustment"
};
function UG(e) {
  switch (e) {
    case Cu.SUCCEEDED:
      return "succeeded";
    case Cu.FAILED_TO_CHARGE:
      return "failed-charge";
    case Cu.FAILED_TO_GENERATE_INVOICE:
      return "failed-invoice";
    case Cu.TO_CHARGE:
    case Cu.TO_GENERATE_INVOICE:
      return "pending";
    default:
      return;
  }
}
a(UG, "rowStatus");
function XE(e) {
  return {
    amount: e.amount,
    createdAtMs: e.createTime === void 0 ? 0 : tz(e.createTime),
    invoiceId: e.invoiceId,
    invoiceReference: e.invoiceReference,
    origin: aae[e.changeOrigin] ?? "unknown",
    originCode: e.changeOrigin,
    status: UG(e.topupStatus)
  };
}
a(XE, "grokBillingRow");
function jG(e) {
  if (e !== void 0) return {
    enabled: e.enabled,
    minBeforeHittingSl: e.minBeforeHittingSl,
    topupAmount: e.topupAmount,
    maxAmountPerMonth: e.maxAmountPerMonth
  };
}
a(jG, "grokBillingRule");
function HG(e) {
  switch (e) {
    case $E.SAVED_PAYMENT_METHOD:
      return "saved-payment-method";
    case $E.INLINE_PAYMENT_METHOD:
      return "inline-payment-method";
    default:
      return;
  }
}
a(HG, "topUpMethod");
function zG(e, t = {}) {
  const r = xG(Jne, e);
  return BG({
    async listBalanceChanges() {
      const o = await r.listPrepaidBalanceChanges({});
      return {
        rows: o.changes.map(XE),
        total: o.total
      };
    },
    async getAutoTopupRule() {
      return jG((await r.getAutoTopupRule({})).rule);
    },
    async getAutoTopupStats() {
      return {
        amountToppedUpThisBp: (await r.getAutoTopupStats({})).amountToppedUpThisBp
      };
    },
    async getSupportedTopUpMethod() {
      return HG((await r.getGrokCreditsConfig({
        excludeLegacyMonthlyUsage: !0
      })).config?.topUpMethod ?? $E.UNSPECIFIED);
    },
    async topUp(o) {
      const n = await r.topUpOrGetExistingPendingChange({
        amount: o
      });
      return n.change === void 0 ? void 0 : XE(n.change);
    },
    async topUpInline(o, n) {
      const i = await r.topUpUsingInlinePaymentMethod({
        amount: o,
        checkoutUiLocation: n
      });
      return {
        url: i.checkoutSessionIds?.url,
        clientSecret: i.checkoutSessionIds?.clientSecret
      };
    },
    async setAutoTopupRule(o) {
      await r.setAutoTopupRule({
        rule: Ir(Qne, o)
      });
    }
  }, t);
}
a(zG, "createGrokBillingPrepaidEdge");
function GG() {
  try {
    new Headers();
  } catch {
    throw new Error("connect-web requires the fetch API. Are you running on an old version of Node.js? Node.js is not supported in Connect for Web - please stay tuned for Connect for Node.");
  }
}
a(GG, "assertFetchApi");
function qE(e, t) {
  const r = VE(e);
  if (r) throw t.forEach((o, n) => {
    r.metadata.append(n, o);
  }), r;
  if (!t.has(em) && !e.has(em)) throw new ir("protocol error: missing status", ht.Internal);
}
a(qE, "validateTrailer");
function ZE(e, t, r, o) {
  var n, i;
  const c = new Headers(r ?? {});
  c.set(jne, e ? Kne : Wne), c.set(Gne, "1");
  const s = (i = (n = c.get(EG)) !== null && n !== void 0 ? n : c.get(kG)) !== null && i !== void 0 ? i : "connect-es/2.2.0";
  return c.set(kG, s), o && c.set(EG, s), t !== void 0 && c.set(Hne, `${t}m`), c;
}
a(ZE, "requestHeader");
function KG(e) {
  switch (e) {
    case 400:
      return ht.Internal;
    case 401:
      return ht.Unauthenticated;
    case 403:
      return ht.PermissionDenied;
    case 404:
      return ht.Unimplemented;
    case 429:
      return ht.Unavailable;
    case 502:
      return ht.Unavailable;
    case 503:
      return ht.Unavailable;
    case 504:
      return ht.Unavailable;
    default:
      return ht.Unknown;
  }
}
a(KG, "codeFromHttpStatus");
function QE(e, t) {
  var r;
  if (e >= 200 && e < 300) return {
    foundStatus: t.has(em),
    headerError: VE(t)
  };
  throw new ir(decodeURIComponent((r = t.get(CG)) !== null && r !== void 0 ? r : `HTTP ${e}`), KG(e), t);
}
a(QE, "validateResponse");
var fc = function (e) {
    return this instanceof fc ? (this.v = e, this) : new fc(e);
  },
  iae = function (e, t, r) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var o = r.apply(e, t || []),
      n,
      i = [];
    return n = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), s("next"), s("throw"), s("return", c), n[Symbol.asyncIterator] = function () {
      return this;
    }, n;
    function c(h) {
      return function (f) {
        return Promise.resolve(f).then(h, d);
      };
    }
    function s(h, f) {
      o[h] && (n[h] = function (g) {
        return new Promise(function (x, v) {
          i.push([h, g, x, v]) > 1 || m(h, g);
        });
      }, f && (n[h] = f(n[h])));
    }
    function m(h, f) {
      try {
        l(o[h](f));
      } catch (g) {
        p(i[0][3], g);
      }
    }
    function l(h) {
      h.value instanceof fc ? Promise.resolve(h.value.v).then(u, d) : p(i[0][2], h);
    }
    function u(h) {
      m("next", h);
    }
    function d(h) {
      m("throw", h);
    }
    function p(h, f) {
      h(f), i.shift(), i.length && m(i[0][0], i[0][1]);
    }
  },
  WG = {
    redirect: "error"
  };
function $G(e) {
  var t;
  GG();
  const r = (t = e.useBinaryFormat) !== null && t !== void 0 ? t : !0;
  return {
    async unary(o, n, i, c, s, m) {
      const {
        serialize: l,
        parse: u
      } = HE(o, r, e.jsonOptions, e.binaryOptions);
      return i = i === void 0 ? e.defaultTimeoutMs : i <= 0 ? void 0 : i, await AG({
        interceptors: e.interceptors,
        signal: n,
        timeoutMs: i,
        req: {
          stream: !1,
          service: o.parent,
          method: o,
          requestMethod: "POST",
          url: BE(e.baseUrl, o),
          header: ZE(r, i, c, !1),
          contextValues: m ?? DE(),
          message: s
        },
        next: a(async d => {
          var p;
          const f = await ((p = e.fetch) !== null && p !== void 0 ? p : globalThis.fetch)(d.url, Object.assign(Object.assign({}, WG), {
              method: d.requestMethod,
              headers: d.header,
              signal: d.signal,
              body: _E(0, l(d.message))
            })),
            {
              headerError: g
            } = QE(f.status, f.headers);
          if (!f.body) throw g !== void 0 ? g : "missing response body";
          const x = ME(f.body).getReader();
          let v, w;
          for (;;) {
            const y = await x.read();
            if (y.done) break;
            const {
              flags: b,
              data: C
            } = y.value;
            if ((b & uG) === uG) throw new ir("protocol error: received unsupported compressed output", ht.Internal);
            if (b === LE) {
              if (v !== void 0) throw "extra trailer";
              v = FE(C);
              continue;
            }
            if (w !== void 0) throw new ir("extra message", ht.Unimplemented);
            w = u(C);
          }
          if (v === void 0) throw g !== void 0 ? g : new ir("missing trailer", f.headers.has(em) ? ht.Unimplemented : ht.Unknown);
          if (qE(v, f.headers), w === void 0) throw new ir("missing message", v.has(em) ? ht.Unimplemented : ht.Unknown);
          return {
            stream: !1,
            service: o.parent,
            method: o,
            header: f.headers,
            message: w,
            trailer: v
          };
        }, "next")
      });
    },
    async stream(o, n, i, c, s, m) {
      const {
        serialize: l,
        parse: u
      } = HE(o, r, e.jsonOptions, e.binaryOptions);
      function d(h, f, g, x, v) {
        return iae(this, arguments, a(function* () {
          const y = ME(h).getReader();
          if (f) {
            if (!(yield fc(y.read())).done) throw "extra data for trailers-only";
            return yield fc(void 0);
          }
          let b = !1;
          for (;;) {
            const C = yield fc(y.read());
            if (C.done) break;
            const {
              flags: I,
              data: E
            } = C.value;
            if ((I & LE) === LE) {
              if (b) throw "extra trailer";
              b = !0;
              const S = FE(E);
              qE(S, x), S.forEach((T, k) => g.set(k, T));
              continue;
            }
            if (b) throw "extra message";
            yield yield fc(u(E));
          }
          if ("throwIfAborted" in v && v.throwIfAborted(), !b) throw "missing trailer";
        }, "parseResponseBody_1"));
      }
      a(d, "parseResponseBody");
      async function p(h) {
        if (o.methodKind != "server_streaming") throw "The fetch API does not support streaming request bodies";
        const f = await h[Symbol.asyncIterator]().next();
        if (f.done == !0) throw "missing request message";
        return _E(0, l(f.value));
      }
      return a(p, "createRequestBody"), i = i === void 0 ? e.defaultTimeoutMs : i <= 0 ? void 0 : i, PG({
        interceptors: e.interceptors,
        signal: n,
        timeoutMs: i,
        req: {
          stream: !0,
          service: o.parent,
          method: o,
          requestMethod: "POST",
          url: BE(e.baseUrl, o),
          header: ZE(r, i, c, !1),
          contextValues: m ?? DE(),
          message: s
        },
        next: a(async h => {
          var f;
          const x = await ((f = e.fetch) !== null && f !== void 0 ? f : globalThis.fetch)(h.url, Object.assign(Object.assign({}, WG), {
              method: h.requestMethod,
              headers: h.header,
              signal: h.signal,
              body: await p(h.message)
            })),
            {
              foundStatus: v,
              headerError: w
            } = QE(x.status, x.headers);
          if (w != null) throw w;
          if (!x.body) throw "missing response body";
          const y = new Headers();
          return Object.assign(Object.assign({}, h), {
            header: x.headers,
            trailer: y,
            message: d(x.body, v, y, x.headers, h.signal)
          });
        }, "next")
      });
    }
  };
}
a($G, "createGrpcWebTransport");
var cae = 3e4;
function YG(e) {
  return t => async r => (r.header.set("Authorization", `Bearer ${await e()}`), t(r));
}
a(YG, "createXaiBearerInterceptor");
function XG(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    throw new Error("xai-commerce-prepaid: baseUrl is not a URL");
  }
  if (t.protocol !== "https:" || t.pathname !== "/" || t.search !== "" || t.hash !== "" || t.username !== "" || t.password !== "") throw new Error("xai-commerce-prepaid: baseUrl must be a bare https origin");
}
a(XG, "assertBareHttpsOrigin");
function qG({
  baseUrl: e,
  getBearer: t,
  edge: r,
  defaultTimeoutMs: o = cae
}) {
  if (XG(e), !Number.isFinite(o) || o <= 0) throw new Error("xai-commerce-prepaid: defaultTimeoutMs must be a positive number");
  const n = $G({
    baseUrl: e,
    defaultTimeoutMs: o,
    interceptors: [YG(t)]
  });
  return zG(n, {
    inlineCheckout: "stripe-hosted",
    ...r
  });
}
a(qG, "createXaiPrepaidEdge");
export { p9 as CURSOR_COMMERCE_COPY_KEYS, l9 as CURSOR_COMMERCE_STYLESHEET, Boe as CURSOR_DASHBOARD_COPY, ej as CURSOR_SETTINGS_LIMIT_PIN_MS, CC as CURSOR_SETTINGS_READ_CACHE_MS, J9 as CURSOR_SETTINGS_READ_TIMEOUT_MS, st as CommerceBusinessError, d9 as CursorAutoTopUpModal, Y9 as CursorCreditsCard, Q9 as CursorMonthlySpendLimitModal, nj as CursorTopUpModal, m9 as PREPAID_ONLY_COMMERCE_CODE, h9 as applyCursorCommerceCopy, Rl as autoTopUpRulesEqual, OL as createPrepaidClient, uC as createPrepaidOnlyCommerceClient, lC as createPrepaidOnlyCommerceEdge, qG as createXaiPrepaidEdge, Z9 as cursorSettingsFromReads, mo as formatMoneyAmount, q9 as hardLimitWriteFromLimitCents, SC as limitCentsFromHardLimit, ai as moneyEqual, zp as moneyFromMinorUnits, Wi as moneyFromUnits, Gp as moneyToMinorUnits, oj as withCursorOwnedSettings };