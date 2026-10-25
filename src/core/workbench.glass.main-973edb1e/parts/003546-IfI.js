function IfI(t) {
  if (t === void 0) return iQs;
  try {
    const e = t.getDynamicConfig(YAv, {
      disableExposureLog: !0
    });
    return {
      refreshSlackMs: NYi(e.mint_refresh_slack_ms, "refreshSlackMs"),
      failureBaseMs: NYi(e.mint_failure_base_ms, "failureBaseMs"),
      failureMaxMs: NYi(e.mint_failure_max_ms, "failureMaxMs"),
      failureJitter: NYi(e.mint_failure_jitter, "failureJitter"),
      cacheMaxConversations: Math.round(NYi(e.mint_cache_max_conversations, "cacheMaxConversations"))
    };
  } catch {
    return iQs;
  }
}
function xfI(t) {
  if (typeof t != "object" || t === null || !("expiresAtMs" in t)) return 0;
  const e = Number(t.expiresAtMs);
  return Number.isFinite(e) ? e : 0;
}
var AfI = class {
    constructor(t = {}) {
      this.inFlight = new Map(), this.now = t.now ?? Date.now, this.random = t.random ?? Math.random, this.knobs = t.knobs ?? (() => iQs), this.entries = new Mv(this.knobs().cacheMaxConversations);
    }
    clear() {
      this.entries.clear(), this.inFlight.clear();
    }
    async ensure(t, e) {
      if (this.shouldSkipMint(t)) return;
      const n = this.inFlight.get(t);
      if (n !== void 0) {
        await n.catch(() => {});
        return;
      }
      const i = this.runMint(t, e).finally(() => {
        this.inFlight.get(t) === i && this.inFlight.delete(t);
      });
      return this.inFlight.set(t, i), i;
    }
    shouldSkipMint(t) {
      const e = this.entries.get(t);
      if (e === void 0) return !1;
      const n = this.now();
      return e.kind === "live" ? e.expiresAtMs - n > this.knobs().refreshSlackMs : n < e.untilMs;
    }
    async runMint(t, e) {
      try {
        const n = await e();
        this.entries.set(t, {
          kind: "live",
          expiresAtMs: n.expiresAtMs
        });
      } catch (n) {
        throw xP(n) || this.recordFailure(t, n), n;
      }
    }
    recordFailure(t, e) {
      const n = this.now(),
        i = this.entries.get(t),
        r = i?.kind === "failed" ? i.failures + 1 : 1;
      this.entries.set(t, {
        kind: "failed",
        failures: r,
        untilMs: n + Math.max(this.failureDelayMs(r), Jqe(e, n) ?? 0)
      });
    }
    failureDelayMs(t) {
      const e = this.knobs(),
        n = Math.min(e.failureBaseMs * 2 ** (t - 1), e.failureMaxMs),
        i = this.random(),
        r = Number.isFinite(i) ? Math.max(0, Math.min(i, 1)) : 0,
        s = 1 - e.failureJitter + r * 2 * e.failureJitter;
      return Math.min(e.failureMaxMs, Math.max(1, Math.floor(n * s)));
    }
  },
  DKc = class extends at {
    constructor(t, e, n, i) {
      super(), this.experimentService = n, this.logService = i, this.mintCache = new AfI({
        knobs: () => IfI(this.experimentService)
      });
      const r = () => {
        this.mintCache.clear();
      };
      e.addLoginChangedListener(r), this._register(On(() => e.removeLoginChangedListener(r))), this.backendClient = this._register(t.createInstance(gb, {
        service: w2i
      })), this.agentStoreBackendClient = this._register(t.createInstance(gb, {
        service: sQt
      })), this.dedicatedAgentStoreBackendClient = this._register(t.createInstance(gb, {
        service: X_b
      }));
    }
    async agentClient(t) {
      const e = await this.backendClient.get(t);
      return zFe(e, {
        injectTraceHeaders: !0
      });
    }
    async listLocalSubscriptionTools(t, e) {
      return (await this.agentClient(t)).listLocalSubscriptionTools(t, new ptl(), {
        signal: e,
        headers: Vat(!0)
      });
    }
    async callLocalSubscriptionTool(t, e, n) {
      return await TfI({
        isStoreSyncEnabled: this.experimentService.checkFeatureGate(tMs, {
          disableExposureLog: !0
        }),
        conversationId: e.conversationId,
        cache: this.mintCache,
        mint: async () => {
          const s = await (this.experimentService.checkFeatureGate(z_d, {
              disableExposureLog: !0
            }) ? this.dedicatedAgentStoreBackendClient : this.agentStoreBackendClient).get(t),
            a = await zFe(s, {
              injectTraceHeaders: !0
            }).mintAgentStoreToken(t, new iZr({
              source: new Iqt({
                kind: f$a.LOCAL,
                sourceId: e.conversationId
              })
            }), {
              signal: n
            });
          return {
            expiresAtMs: xfI(a)
          };
        },
        warn: (r, s) => this.logService.warn(r, s),
        signal: n
      }), (await this.agentClient(t)).callLocalSubscriptionTool(t, new mtl(e), {
        signal: n
      });
    }
    async *streamLocalAgentMailbox(t, e, n) {
      yield* (await this.agentClient(t)).streamLocalAgentMailbox(t, new ftl({
        conversations: e.map(r => new gtl(r))
      }), {
        signal: n
      });
    }
  };
DKc = Ae([F(0, _n), F(1, ts), F(2, Pr), F(3, Ni)], DKc), Cn(MKc, DKc, 1, 1), E(), dV(), uie(), Xn(), Ve(), Un(), kt(), Xi(), qx(), rp(), E(), Ef(), _a(), Xn(), qt(), Ve(), ds(), fs(), Un(), E();
var RfI = /^\d+-\d+$/;
function NKc(t) {
  return RfI.test(t);
}
function LYi(t) {
  const [e, n] = t.offset.split("-").map(BigInt),
    [i, r] = t.than.split("-").map(BigInt);
  return e !== i ? e > i : n > r;
}
function LKc(t, e) {
  return t === void 0 || e === void 0 ? t ?? e : LYi({
    offset: e,
    than: t
  }) ? e : t;
}
Xi(), rp(), pf(), ul(), bs(), bd(), p6n(), E(), XFe(), E(), Su();
var gDb = 1024 * 1024,
  PfI = 864e13,
  MfI = 1,
  vDb = /^[A-Za-z0-9._-]+$/,
  DfI = /^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z_[a-f0-9]{16}\.jsonl$/;
function _Db(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function OKc(t, e) {
  const n = t[e];
  return typeof n == "string" && n.length > 0 ? n : void 0;
}
function NfI(t) {
  const e = t.split("/");
  return e.length === 4 && e[0] === "inbox" && e[1].length > 0 && vDb.test(e[1]) && !e[1].startsWith(".") && !e[1].includes("..") && e[2].length > 0 && vDb.test(e[2]) && !e[2].startsWith(".") && !e[2].includes("..") && DfI.test(e[3]);
}
function LfI(t, e) {
  if (t.byteLength > gDb) return {
    kind: "invalid",
    reason: "record exceeds the size limit"
  };
  let n;
  try {
    n = JSON.parse(new TextDecoder().decode(t));
  } catch {
    return {
      kind: "invalid",
      reason: "record is not valid JSON"
    };
  }
  if (!_Db(n) || n.v !== MfI) return {
    kind: "invalid",
    reason: "record version is unsupported"
  };
  const i = OKc(n, "delivery_id"),
    r = OKc(n, "subscription_id"),
    s = OKc(n, "subscription_type"),
    o = n.enqueued_at_unix_ms;
  if (i === void 0 || r === void 0 || s === void 0 || typeof o != "number" || !Number.isSafeInteger(o) || o < 0 || o > PfI || !("payload" in n)) return {
    kind: "invalid",
    reason: "record has invalid required fields"
  };
  if (i !== e.mailboxEntryId) return {
    kind: "invalid",
    reason: "record delivery id does not match mailbox entry"
  };
  if (r !== e.subscriptionId) return {
    kind: "invalid",
    reason: "record subscription id does not match mailbox entry"
  };
  if (!_Db(n.notification)) return {
    kind: "invalid",
    reason: "record notification is invalid"
  };
  let a;
  try {
    a = Qk.fromJson(n.notification, {
      ignoreUnknownFields: !0
    });
  } catch {
    return {
      kind: "invalid",
      reason: "record notification could not be decoded"
    };
  }
  return {
    kind: "valid",
    record: {
      deliveryId: i,
      subscriptionId: r,
      subscriptionType: s,
      enqueuedAtUnixMs: o,
      notification: a
    }
  };
}
function OfI(t) {
  return new Qk({
    messageId: t,
    text: ['<system_notification source="subscription">', "A subscription event arrived, but its local inbox record could not be validated.", "</system_notification>"].join(`
`),
    isSimulatedMsg: !0,
    simulatedMsgReason: Ou.SUBSCRIPTION
  });
}
var FfI = {
  trimmed: "Some subscription events were dropped from this conversation's mailbox before they could be delivered; the most recent ones follow. Check the conversation's inbox/ directory for what arrived.",
  lost: "Some subscription events were not delivered before they expired from this conversation's mailbox, and are no longer retrievable from it. Check the conversation's inbox/ directory for what arrived.",
  unspecified: "Some subscription events may have been missed while this local agent was offline."
};
function BfI(t, e = "unspecified") {
  return new Qk({
    messageId: t,
    text: ['<system_notification source="subscription">', FfI[e], "</system_notification>"].join(`
`),
    isSimulatedMsg: !0,
    simulatedMsgReason: Ou.SUBSCRIPTION
  });
}
var UfI = 320,
  jfI = 64,
  $fI = {
    [bxn.UNSPECIFIED]: "unspecified",
    [bxn.NO_ACTIVE_SUBSCRIPTIONS]: "no_active_subscriptions",
    [bxn.STORE_DELETED]: "store_deleted",
    [bxn.MIGRATED_TO_CLOUD]: "migrated_to_cloud"
  },
  HfI = {
    [tEi.UNSPECIFIED]: "unspecified",
    [tEi.TRIMMED]: "trimmed",
    [tEi.LOST]: "lost"
  };
function WfI(t) {
  const e = t.message;
  switch (e.case) {
    case "heartbeat":
      return {
        kind: "heartbeat"
      };
    case "delivery":
      return {
        kind: "delivery",
        conversationId: e.value.conversationId,
        offset: e.value.offset,
        mailboxEntryId: e.value.entry?.localAgentMailboxEntryId ?? "",
        delivery: e.value
      };
    case "gap":
      return {
        kind: "gap",
        conversationId: e.value.conversationId,
        afterOffset: e.value.afterOffset,
        resumeOffset: e.value.resumeOffset,
        reason: HfI[e.value.reason] ?? "unspecified"
      };
    case "ended":
      return {
        kind: "ended",
        conversationId: e.value.conversationId,
        reason: $fI[e.value.reason] ?? "unspecified"
      };
    default:
      return {
        kind: "unknown"
      };
  }
}
function GfI() {
  return {
    gatesEnabled: !0,
    identitySettled: !1,
    conversations: new Map(),
    candidates: new Map(),
    stream: {
      status: "idle",
      generation: 0,
      request: [],
      consecutiveFailures: 0,
      redialPending: !1
    },
    catalog: void 0,
    nextExpiryAtUnixMs: void 0,
    disposed: !1
  };
}
var bDb = 30 * 6e4,
  qfI = 1e3,
  zfI = 3e4,
  VfI = 1e3,
  KfI = 6e4,
  YfI = 8,
  XfI = 5e3,
  QfI = 5 * 6e4;
function ZfI(t, e) {
  if (t.disposed) return {
    state: t,
    effects: []
  };
  const n = {
    gatesEnabled: t.gatesEnabled,
    identitySettled: t.identitySettled,
    conversations: new Map(t.conversations),
    candidates: new Map(t.candidates),
    stream: t.stream,
    catalog: t.catalog,
    nextExpiryAtUnixMs: t.nextExpiryAtUnixMs,
    disposed: !1,
    effects: [],
    redial: !1,
    revive: !1
  };
  return JfI(n, e), pgI(n, t), {
    state: {
      gatesEnabled: n.gatesEnabled,
      identitySettled: n.identitySettled,
      conversations: n.conversations,
      candidates: n.candidates,
      stream: n.stream,
      catalog: n.catalog,
      nextExpiryAtUnixMs: n.nextExpiryAtUnixMs,
      disposed: n.disposed
    },
    effects: n.effects
  };
}
function JfI(t, e) {
  switch (e.type) {
    case "candidates-loaded":
      egI(t, e.candidates, e.now);
      for (const n of e.candidates) uKi(n, e.now) && !t.conversations.has(n.conversationId) && UKc(t, n.conversationId, n.expiresAtUnixMs);
      return;
    case "hint":
      igI(t, e.conversationId, e.expiresAtUnixMs, e.now), Pjn(t, e.conversationId, "hint");
      return;
    case "candidate-remembered":
      uKi(e, e.now) && FKc(t, e.conversationId, e.expiresAtUnixMs);
      return;
    case "candidate-forgotten":
      BKc(t, e.conversationId);
      return;
    case "catalog-changed":
      rgI(t, e.catalog);
      return;
    case "claim-result":
      sgI(t, e.conversationId, e.outcome);
      return;
    case "claim-released-elsewhere":
      {
        const n = t.conversations.get(e.conversationId);
        n !== void 0 && n.ownedElsewhere && VU(t, n, {
          ownedElsewhere: !1
        });
        return;
      }
    case "conversation-retry-due":
      {
        const n = t.conversations.get(e.conversationId);
        if (n === void 0) return;
        e.kind === "claim" && n.claimRetryPending ? VU(t, n, {
          claimRetryPending: !1
        }) : e.kind === "hydration" && n.hydrationHold !== "none" && (VU(t, n, {
          hydrationHold: "none"
        }), t.effects.push({
          type: "log",
          level: "info",
          message: "Mailbox delivery hydration retry; redialing",
          data: {
            conversationId: e.conversationId
          }
        }));
        return;
      }
    case "delivery-hydration-failed":
      cgI(t, e);
      return;
    case "gates-changed":
      ngI(t, e.enabled);
      return;
    case "defer-conversation":
      {
        const n = t.conversations.get(e.conversationId);
        n?.claim !== void 0 && CDb(t, n, e.reason);
        return;
      }
    case "stream-frame":
      agI(t, e.generation, e.frame);
      return;
    case "stream-closed":
      ugI(t, e.generation, e.outcome);
      return;
    case "reconnect-due":
      t.stream.status === "waiting" && (t.redial = !0);
      return;
    case "delivery-hydrated":
      lgI(t, e.claimToken, e.delivery);
      return;
    case "commit-result":
      dgI(t, e);
      return;
    case "tick":
      for (const n of [...t.conversations.values()]) uKi(n, e.now) || TDb(t, n, "expired");
      for (const [n, i] of [...t.candidates]) uKi({
        expiresAtUnixMs: i
      }, e.now) || BKc(t, n);
      return;
    case "identity-settled":
      t.identitySettled || (t.identitySettled = !0, t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox identity settled; watches may dial",
        data: {
          conversationCount: t.conversations.size
        }
      }));
      return;
    case "clear":
      IDb(t, "cleared"), Pjn(t, void 0, "cleared"), t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox watches cleared"
      });
      return;
    case "dispose":
      IDb(t, "disposed"), t.disposed = !0;
      return;
  }
}
function Pjn(t, e, n) {
  t.effects.push({
    type: "notify-subscriptions-changed",
    conversationId: e,
    reason: n
  });
}
function FKc(t, e, n) {
  const i = t.candidates.get(e);
  t.candidates.set(e, n), i !== n && Pjn(t, e, "candidate");
}
function BKc(t, e) {
  t.candidates.delete(e) && Pjn(t, e, "candidate");
}
function egI(t, e, n) {
  for (const i of e) {
    if (!uKi(i, n)) continue;
    const r = t.candidates.get(i.conversationId);
    FKc(t, i.conversationId, r === void 0 ? i.expiresAtUnixMs : Math.max(r, i.expiresAtUnixMs));
  }
}
function tgI(t, e, n) {
  t.effects.push({
    type: "remember-candidate",
    conversationId: e,
    expiresAtUnixMs: n
  }), FKc(t, e, n);
}
function yDb(t, e) {
  t.effects.push({
    type: "forget-candidate",
    conversationId: e
  }), BKc(t, e);
}
function SDb(t, e) {
  return t === void 0 || !t.localIds.has(e) || t.watchableIds.has(e);
}
function UKc(t, e, n) {
  t.conversations.set(e, {
    conversationId: e,
    phase: "desired",
    expiresAtUnixMs: n,
    watchable: SDb(t.catalog, e),
    generation: 1,
    claimInFlight: !1,
    ownedElsewhere: !1,
    claimRetryPending: !1,
    claimFailures: 0,
    ...Mjn,
    claim: void 0,
    afterOffset: "",
    pendingOffsets: [],
    seenEntryIds: new Set()
  });
}
var Mjn = {
  hydrationHold: "none",
  hydrationFailures: 0,
  storeUnavailableRetries: 0
};
function kDb(t, e) {
  e.hydrationHold === "store-unavailable" && (VU(t, e, Mjn), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox watch released from its store-unavailable hold",
    data: {
      conversationId: e.conversationId
    }
  }));
}
function wDb(t, e, n = {}) {
  VU(t, e, {
    ...n,
    generation: e.generation + 1,
    phase: e.phase === "ending" ? "watching" : e.phase,
    pendingEndReason: void 0,
    claimRetryPending: !1,
    claimFailures: 0,
    ...(e.hydrationHold === "store-unavailable" ? Mjn : {})
  });
}
function ngI(t, e) {
  if (e !== t.gatesEnabled && (t.gatesEnabled = e, t.effects.push({
    type: "log",
    level: "info",
    message: e ? "Local subscriptions enabled for this client; resuming the mailbox" : "Local subscriptions disabled for this client; leaving the mailbox",
    data: {
      conversationCount: t.conversations.size
    }
  }), !!e)) {
    t.revive = !0;
    for (const n of [...t.conversations.values()]) kDb(t, n);
  }
}
function igI(t, e, n, i) {
  const r = t.conversations.get(e);
  if (n === void 0 || n <= i) {
    t.effects.push({
      type: "log",
      level: "info",
      message: "Mailbox watch hint reports nothing active; letting the stream settle it",
      data: {
        conversationId: e
      }
    }), t.revive = !0, r === void 0 ? UKc(t, e, i) : r.phase === "desired" && r.claimRetryPending ? VU(t, r, {
      claimRetryPending: !1,
      claimFailures: 0
    }) : kDb(t, r);
    return;
  }
  if (tgI(t, e, n), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox watch hint updated",
    data: {
      conversationId: e,
      expiresAtUnixMs: n
    }
  }), t.revive = !0, r === void 0) {
    UKc(t, e, n);
    return;
  }
  wDb(t, r, {
    expiresAtUnixMs: n
  });
}
function rgI(t, e) {
  const n = t.catalog;
  t.catalog = e;
  for (const i of [...t.conversations.values()]) {
    const r = i.conversationId;
    if (n !== void 0 && n.localIds.has(r) && !e.localIds.has(r)) {
      OYi(t, i, "deleted"), Djn(t, i), t.conversations.delete(r), yDb(t, r), t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox watch released; the conversation was deleted",
        data: {
          conversationId: r
        }
      });
      continue;
    }
    const s = SDb(e, r);
    s !== i.watchable && (s ? wDb(t, i, {
      watchable: s
    }) : (OYi(t, i, "archived"), Djn(t, i), VU(t, i, {
      watchable: s,
      phase: "desired",
      claim: void 0,
      afterOffset: "",
      pendingOffsets: [],
      seenEntryIds: new Set(),
      pendingEndReason: void 0
    }), t.effects.push({
      type: "log",
      level: "info",
      message: "Mailbox watch released; the conversation was archived",
      data: {
        conversationId: r
      }
    })));
  }
}
function sgI(t, e, n) {
  const i = t.conversations.get(e),
    r = n.kind === "claimed" && [...t.conversations.values()].some(s => s.claim?.token === n.token);
  if (i === void 0) {
    n.kind === "claimed" && !r && t.effects.push({
      type: "release",
      conversationId: e,
      claimToken: n.token
    });
    return;
  }
  switch (n.kind) {
    case "owned-elsewhere":
      VU(t, i, {
        claimInFlight: !1,
        ownedElsewhere: !0,
        claimFailures: 0
      }), t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox watch owned by another window",
        data: {
          conversationId: e
        }
      });
      return;
    case "failed":
      {
        const s = i.claimFailures + 1,
          o = Math.min(qfI * 2 ** (s - 1), zfI);
        VU(t, i, {
          claimInFlight: !1,
          claimRetryPending: !0,
          claimFailures: s
        }), t.effects.push({
          type: "schedule-conversation-retry",
          conversationId: e,
          kind: "claim",
          delayMs: o
        }), t.effects.push({
          type: "log",
          level: "warn",
          message: "Mailbox claim failed; retrying",
          data: {
            conversationId: e,
            claimFailures: s,
            delayMs: o
          }
        });
        return;
      }
    case "claimed":
      if (i.phase !== "desired" || !i.watchable || i.claim !== void 0) {
        r || t.effects.push({
          type: "release",
          conversationId: e,
          claimToken: n.token
        }), VU(t, i, {
          claimInFlight: !1
        });
        return;
      }
      VU(t, i, {
        phase: "watching",
        claimInFlight: !1,
        ownedElsewhere: !1,
        claimFailures: 0,
        ...Mjn,
        claim: {
          token: n.token
        },
        afterOffset: n.afterOffset,
        pendingOffsets: [],
        seenEntryIds: new Set()
      }), t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox watch claimed",
        data: {
          conversationId: e,
          afterOffset: n.afterOffset || "<start>"
        }
      });
      return;
  }
}
function Djn(t, e) {
  e.claim !== void 0 && t.effects.push({
    type: "release",
    conversationId: e.conversationId,
    claimToken: e.claim.token
  });
}
function OYi(t, e, n) {
  e.pendingOffsets.length > 0 && t.effects.push({
    type: "drop-pending",
    conversationId: e.conversationId,
    reason: n
  });
}
function ogI(t, e, n) {
  OYi(t, e, n), Djn(t, e), VU(t, e, {
    phase: "desired",
    claim: void 0,
    claimInFlight: !1,
    ownedElsewhere: !1,
    afterOffset: "",
    pendingOffsets: [],
    seenEntryIds: new Set(),
    pendingEndReason: void 0
  }), t.effects.push({
    type: "log",
    level: "warn",
    message: "Mailbox watch lost; reclaiming",
    data: {
      conversationId: e.conversationId,
      reason: n
    }
  });
}
function CDb(t, e, n) {
  OYi(t, e, n), Djn(t, e), VU(t, e, {
    phase: "desired",
    claim: void 0,
    claimInFlight: !1,
    ownedElsewhere: !1,
    claimRetryPending: !0,
    ...Mjn,
    afterOffset: "",
    pendingOffsets: [],
    seenEntryIds: new Set(),
    pendingEndReason: void 0
  }), t.effects.push({
    type: "schedule-conversation-retry",
    conversationId: e.conversationId,
    kind: "claim",
    delayMs: bDb
  }), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox watch deferred; the conversation cannot be served right now",
    data: {
      conversationId: e.conversationId,
      reason: n,
      retryInMs: bDb
    }
  });
}
function TDb(t, e, n) {
  t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox watch ended",
    data: {
      conversationId: e.conversationId,
      reason: n
    }
  }), e.pendingOffsets.length === 0 ? EDb(t, e, n) : e.phase !== "ending" && VU(t, e, {
    phase: "ending",
    pendingEndReason: n
  });
}
function EDb(t, e, n) {
  if (n === "store_deleted" || n === "unspecified") {
    CDb(t, e, n);
    return;
  }
  Djn(t, e), t.conversations.delete(e.conversationId), (n === "no_active_subscriptions" || n === "migrated_to_cloud") && yDb(t, e.conversationId);
}
function IDb(t, e) {
  for (const n of t.conversations.values()) OYi(t, n, e), Djn(t, n);
  t.conversations.clear();
}
function agI(t, e, n) {
  if (!(t.stream.status !== "running" || e !== t.stream.generation) && !t.stream.redialPending) switch (n.kind) {
    case "heartbeat":
      t.stream.consecutiveFailures !== 0 && (t.stream = {
        ...t.stream,
        consecutiveFailures: 0
      });
      return;
    case "unknown":
      return;
    case "delivery":
      {
        const i = t.conversations.get(n.conversationId);
        if (i?.claim === void 0 || n.mailboxEntryId.length === 0 || i.hydrationHold !== "none") return;
        if (i.seenEntryIds.has(n.mailboxEntryId)) {
          VU(t, i, {
            afterOffset: n.offset
          });
          return;
        }
        t.effects.push({
          type: "hydrate",
          generation: e,
          claimToken: i.claim.token,
          delivery: n.delivery
        });
        return;
      }
    case "gap":
      {
        const i = t.conversations.get(n.conversationId);
        if (i?.claim === void 0 || i.hydrationHold !== "none") return;
        NKc(n.afterOffset) && VU(t, i, {
          claim: {
            ...i.claim,
            gapFloor: LKc(i.claim.gapFloor, n.afterOffset)
          }
        }), t.effects.push({
          type: "commit",
          conversationId: n.conversationId,
          claimToken: i.claim.token,
          offset: n.resumeOffset,
          purpose: "gap",
          gapReason: n.reason,
          gapAfterOffset: n.afterOffset
        }), t.effects.push({
          type: "log",
          level: "warn",
          message: "Mailbox stream reported a gap",
          data: {
            conversationId: n.conversationId,
            reason: n.reason,
            afterOffset: n.afterOffset,
            resumeOffset: n.resumeOffset
          }
        });
        return;
      }
    case "ended":
      {
        const i = t.conversations.get(n.conversationId);
        if (i === void 0) return;
        if (i.hydrationHold !== "none") {
          t.effects.push({
            type: "log",
            level: "info",
            message: "Mailbox watch ended while a delivery is unread; deferring to the hydration retry",
            data: {
              conversationId: n.conversationId,
              reason: n.reason
            }
          });
          return;
        }
        const r = t.stream.request.find(s => s.conversationId === n.conversationId);
        if (n.reason === "no_active_subscriptions" && r !== void 0 && i.generation > r.generation) {
          t.effects.push({
            type: "log",
            level: "info",
            message: "Mailbox watch ended before a newer hint; redialing",
            data: {
              conversationId: n.conversationId
            }
          }), t.redial = !0;
          return;
        }
        TDb(t, i, n.reason), Pjn(t, n.conversationId, "ended");
        return;
      }
  }
}
function lgI(t, e, n) {
  const i = t.conversations.get(n.conversationId);
  if (i?.claim?.token !== e || i.seenEntryIds.has(n.mailboxEntryId)) return;
  const r = new Set(i.seenEntryIds);
  r.add(n.mailboxEntryId);
  const {
    gapFloor: s
  } = i.claim;
  if (s !== void 0 && (!LYi({
    offset: n.offset,
    than: s
  }) || NKc(i.afterOffset) && !LYi({
    offset: n.offset,
    than: i.afterOffset
  }))) {
    VU(t, i, {
      pendingOffsets: [...i.pendingOffsets, n.offset],
      seenEntryIds: r
    }), t.effects.push({
      type: "emit-delivery",
      delivery: n
    }), t.effects.push({
      type: "log",
      level: "info",
      message: "Mailbox delivery from before a gap hydrated late; delivered without moving the cursor",
      data: {
        conversationId: n.conversationId,
        offset: n.offset,
        mailboxEntryId: n.mailboxEntryId,
        gapFloor: s,
        afterOffset: i.afterOffset
      }
    });
    return;
  }
  VU(t, i, {
    afterOffset: n.offset,
    pendingOffsets: [...i.pendingOffsets, n.offset],
    seenEntryIds: r,
    ...Mjn
  }), t.effects.push({
    type: "emit-delivery",
    delivery: n
  }), Pjn(t, n.conversationId, "delivery"), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox delivery validated",
    data: {
      conversationId: n.conversationId,
      offset: n.offset,
      mailboxEntryId: n.mailboxEntryId,
      subscriptionId: n.subscriptionId,
      validationWarning: n.validationWarning,
      pendingCount: i.pendingOffsets.length + 1
    }
  });
}
function cgI(t, e) {
  const {
      conversationId: n,
      claimToken: i,
      delivery: r,
      reason: s
    } = e,
    o = t.conversations.get(n);
  if (o?.claim?.token !== i || o.hydrationHold !== "none") return;
  if (s === "store-unavailable") {
    const c = o.storeUnavailableRetries + 1,
      u = Math.min(XfI * 2 ** (c - 1), QfI);
    VU(t, o, {
      hydrationHold: s,
      storeUnavailableRetries: c
    }), t.effects.push({
      type: "schedule-conversation-retry",
      conversationId: n,
      kind: "hydration",
      delayMs: u
    }), t.effects.push({
      type: "log",
      level: "warn",
      message: "Mailbox delivery hydration failed: the store is unavailable; holding this conversation",
      data: {
        conversationId: n,
        offset: r.offset,
        storeUnavailableRetries: c,
        delayMs: u
      }
    });
    return;
  }
  const a = o.hydrationFailures + 1;
  if (a >= YfI) {
    t.effects.push({
      type: "settle-unreadable-delivery",
      claimToken: i,
      delivery: r
    }), t.effects.push({
      type: "log",
      level: "warn",
      message: "Mailbox delivery could not be read after repeated attempts; settling it as invalid so the cursor advances",
      data: {
        conversationId: n,
        offset: r.offset,
        hydrationFailures: a
      }
    });
    return;
  }
  const l = Math.min(VfI * 2 ** (a - 1), KfI);
  VU(t, o, {
    hydrationHold: s,
    hydrationFailures: a
  }), t.effects.push({
    type: "schedule-conversation-retry",
    conversationId: n,
    kind: "hydration",
    delayMs: l
  }), t.effects.push({
    type: "log",
    level: "warn",
    message: "Mailbox delivery hydration failed; retrying this conversation later",
    data: {
      conversationId: n,
      offset: r.offset,
      hydrationFailures: a,
      delayMs: l
    }
  });
}
function ugI(t, e, n) {
  if (!(e !== t.stream.generation || t.stream.status !== "running")) switch (n) {
    case "completed":
      t.stream = {
        ...t.stream,
        status: "idle",
        consecutiveFailures: 0
      }, t.redial = !0, t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox stream lifetime ended; redialing",
        data: {
          generation: e
        }
      });
      return;
    case "transient":
      {
        const i = t.stream.consecutiveFailures + 1;
        t.stream = {
          ...t.stream,
          status: "waiting",
          consecutiveFailures: i
        }, t.effects.push({
          type: "schedule-reconnect",
          attempt: i - 1
        }), t.effects.push({
          type: "log",
          level: "warn",
          message: "Mailbox stream failed; reconnecting",
          data: {
            consecutiveFailures: i
          }
        });
        return;
      }
    case "permanent":
      t.stream = {
        ...t.stream,
        status: "parked"
      }, t.effects.push({
        type: "log",
        level: "warn",
        message: "Mailbox stream failed permanently; not reconnecting"
      });
      return;
  }
}
function dgI(t, e) {
  const n = t.conversations.get(e.conversationId);
  if (n?.claim?.token !== e.claimToken) return;
  if (e.outcome !== "committed") {
    ogI(t, n, e.outcome);
    return;
  }
  if (e.purpose === "gap") {
    const s = `local-subscription-gap-${e.conversationId}-${e.offset}`,
      {
        gapFloor: o
      } = n.claim,
      a = l => o === void 0 || LYi({
        offset: l,
        than: o
      });
    VU(t, n, {
      afterOffset: LKc(e.offset, NKc(n.afterOffset) && a(n.afterOffset) ? n.afterOffset : void 0) ?? e.offset,
      pendingOffsets: [e.offset, ...n.pendingOffsets.filter(a)]
    }), t.effects.push({
      type: "emit-delivery",
      delivery: {
        kind: "gap",
        conversationId: e.conversationId,
        mailboxEntryId: s,
        subscriptionId: "",
        eventId: s,
        offset: e.offset,
        notification: BfI(s, e.gapReason),
        validationWarning: !0
      }
    });
    return;
  }
  const i = n.pendingOffsets.filter(s => LYi({
      offset: s,
      than: e.offset
    })),
    r = VU(t, n, {
      pendingOffsets: i
    });
  r.phase === "ending" && i.length === 0 && (EDb(t, r, r.pendingEndReason ?? "expired"), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox watch drained",
    data: {
      conversationId: r.conversationId
    }
  }));
}
function hgI(t) {
  return t.phase === "watching" && t.watchable && t.claim !== void 0 && t.pendingOffsets.length < UfI && t.hydrationHold === "none";
}
function pgI(t, e) {
  if (t.disposed) {
    (e.stream.status === "running" || e.stream.status === "waiting") && t.effects.push({
      type: "abort-stream",
      generation: t.stream.generation
    }), t.stream = {
      status: "idle",
      generation: t.stream.generation,
      request: [],
      consecutiveFailures: 0,
      redialPending: !1
    }, t.effects.push({
      type: "schedule-expiry",
      atUnixMs: void 0
    }), t.nextExpiryAtUnixMs = void 0;
    return;
  }
  let n = !1;
  for (const d of t.conversations.values()) t.gatesEnabled && d.phase === "desired" && d.watchable && d.claim === void 0 && !d.claimInFlight && !d.ownedElsewhere && !d.claimRetryPending && (VU(t, d, {
    claimInFlight: !0
  }), t.effects.push({
    type: "claim",
    conversationId: d.conversationId
  })), n ||= d.claimInFlight;
  const i = [...t.conversations.values()].filter(d => t.gatesEnabled && hgI(d)).sort((d, h) => h.expiresAtUnixMs - d.expiresAtUnixMs).slice(0, jfI).map(d => ({
      conversationId: d.conversationId,
      afterOffset: d.afterOffset,
      generation: d.generation
    })),
    r = t.stream.request.map(d => d.conversationId).sort(),
    s = i.map(d => d.conversationId).sort(),
    o = r.length !== s.length || r.some((d, h) => d !== s[h]),
    {
      status: a
    } = t.stream,
    l = t.redial || t.stream.redialPending;
  if (i.length === 0) (a === "running" || a === "waiting") && (t.effects.push({
    type: "abort-stream",
    generation: t.stream.generation
  }), t.effects.push({
    type: "log",
    level: "info",
    message: "Mailbox stream idle; nothing streamable",
    data: {
      generation: t.stream.generation,
      conversationCount: t.conversations.size,
      gatesEnabled: t.gatesEnabled
    }
  })), (a !== "idle" || t.stream.request.length !== 0) && (t.stream = {
    ...t.stream,
    status: "idle",
    request: [],
    consecutiveFailures: 0,
    redialPending: !1
  });else if (t.identitySettled) {
    const d = a === "idle" || a === "running" && (o || l) || a === "waiting" && (o || l) || a === "parked" && (o || t.revive || t.stream.redialPending);
    if (d && n) t.stream.redialPending || (t.stream = {
      ...t.stream,
      redialPending: !0
    });else if (d) {
      const h = t.stream.generation + 1;
      t.stream = {
        status: "running",
        generation: h,
        request: i,
        consecutiveFailures: a === "waiting" ? t.stream.consecutiveFailures : 0,
        redialPending: !1
      }, t.effects.push({
        type: "connect-stream",
        generation: h,
        request: i
      }), t.effects.push({
        type: "log",
        level: "info",
        message: "Mailbox stream connecting",
        data: {
          generation: h,
          conversationCount: i.length,
          conversations: i.map(p => ({
            conversationId: p.conversationId,
            afterOffset: p.afterOffset || "<start>"
          }))
        }
      });
    } else if (a === "running" || a === "waiting") {
      const h = new Map(t.stream.request.map(p => [p.conversationId, p.generation]));
      t.stream = {
        ...t.stream,
        request: i.map(p => ({
          ...p,
          generation: h.get(p.conversationId) ?? p.generation
        }))
      };
    }
  }
  let c;
  const u = d => {
    const h = d + NAb;
    (c === void 0 || h < c) && (c = h);
  };
  for (const d of t.conversations.values()) u(d.expiresAtUnixMs);
  for (const d of t.candidates.values()) u(d);
  c !== e.nextExpiryAtUnixMs && (t.nextExpiryAtUnixMs = c, t.effects.push({
    type: "schedule-expiry",
    atUnixMs: c
  }));
}
function VU(t, e, n) {
  const i = {
    ...e,
    ...n
  };
  return t.conversations.set(e.conversationId, i), i;
}
E(), _a(), Xn(), Sn(), Bbe();
var mgI = [0, 250, 500, 1e3, 2e3, 4e3],
  Njn = class extends Error {
    constructor(t, e, n) {
      super(e, n), this.kind = t, this.name = "LocalSubscriptionHydrationError";
    }
  };
function fgI(t) {
  return t instanceof Njn ? t.kind : "entry-unreadable";
}
function xDb(t) {
  switch (t?.payload.case) {
    case "subscriptionDelivery":
      {
        const {
          subscriptionId: e,
          inboxRelPath: n,
          eventId: i
        } = t.payload.value;
        return i.length === 0 ? void 0 : {
          kind: "event",
          subscriptionId: e,
          inboxRelPath: n,
          eventId: i
        };
      }
    case "subscriptionRemoved":
      {
        const {
          subscriptionId: e,
          inboxRelPath: n
        } = t.payload.value;
        return {
          kind: "removed",
          subscriptionId: e,
          inboxRelPath: n
        };
      }
    default:
      return;
  }
}