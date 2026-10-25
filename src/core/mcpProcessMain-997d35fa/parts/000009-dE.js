function dE(e) {
  return e?.getKeepaliveProbeDelayMs?.() ?? a_();
}
function hE(e) {
  return e?.getKeepaliveJitterMs?.() ?? c_();
}
function fE(e) {
  return e?.getDegradedProbeDelayMs?.() ?? wl();
}
function pE(e) {
  return new Map([["stability_timer", {
    delayMs: uE(e)
  }]]);
}
function gE(e) {
  return new Map([["health_probe_timer", {
    delayMs: dE(e) + Math.floor(Math.random() * hE(e))
  }]]);
}
function _E(e) {
  return new Map([["health_probe_timer", {
    delayMs: fE(e)
  }]]);
}
var at,
  Zt,
  K_,
  Tl,
  q_ = k({
    "active-activities.ts"() {
      "use strict";

      h(), sn(), at = new Map(), Zt = new Set(), K_ = new Set(["connection_attempt"]), Tl = new Set(["health_probe"]);
    }
  });
function mE(e) {
  switch (e) {
    case "backoff_timer":
      return {
        target: "connection",
        kind: "backoff_timer_expired"
      };
    case "stability_timer":
      return {
        target: "connection",
        kind: "connection_stabilized"
      };
    case "periodic_retry_timer":
      return {
        target: "connection",
        kind: "periodic_retry_expired"
      };
    case "health_probe_timer":
      return {
        target: "connection",
        kind: "health_probe_due"
      };
    default:
      return e;
  }
}
function j_(e) {
  if (e.type === "connected" && e.stabilized && !e.probing) return "keepalive";
  if (e.type === "degraded" && !e.probing) return "degraded";
}
var V_,
  vE = k({
    "activity-reconciler.ts"() {
      "use strict";

      h(), q_(), V_ = class {
        constructor(e = W_) {
          this.resolveActivities = e, this.activeTimers = new Map(), this.activeServiceHandles = new Map(), this.activeServicePromises = new Map();
        }
        reconcile(e, t, r) {
          const n = this.resolveActivities(e),
            s = this.resolveActivities(t);
          for (const [i, o] of this.activeTimers) {
            const a = s.get(i),
              c = n.get(i),
              l = i === "health_probe_timer" && j_(e) !== j_(t),
              u = i !== "health_probe_timer" && a?.delayMs !== c?.delayMs;
            (!a || l || u) && (o.cancel(), this.activeTimers.delete(i));
          }
          for (const [i, o] of s) if (!this.activeTimers.has(i)) {
            const a = this.startTimer(i, o, r);
            this.activeTimers.set(i, a);
          }
        }
        reconcileServices(e, t, r, n) {
          const s = G_(e),
            i = G_(t),
            o = e.type === "connecting" ? e.generation : -1,
            a = t.type === "connecting" ? t.generation : -1,
            c = e.type === t.type && o !== a && a >= 0;
          for (const [l, u] of this.activeServiceHandles) (!i.has(l) || c) && (u.cancel(), this.activeServiceHandles.delete(l), this.activeServicePromises.delete(l));
          for (const l of i) if (!this.activeServiceHandles.has(l)) {
            const {
              handle: u,
              promise: d
            } = n(l, r);
            this.activeServiceHandles.set(l, u), this.activeServicePromises.set(l, d.catch(() => {}));
          }
        }
        getServicePromise(e) {
          return this.activeServicePromises.get(e);
        }
        dispose() {
          for (const [, e] of this.activeTimers) e.cancel();
          this.activeTimers.clear();
          for (const [, e] of this.activeServiceHandles) e.cancel();
          this.activeServiceHandles.clear(), this.activeServicePromises.clear();
        }
        get activeCount() {
          return this.activeTimers.size;
        }
        get activeServiceCount() {
          return this.activeServiceHandles.size;
        }
        has(e) {
          return this.activeTimers.has(e);
        }
        hasService(e) {
          return this.activeServiceHandles.has(e);
        }
        startTimer(e, t, r) {
          const n = mE(e);
          let s = !1;
          const i = setTimeout(() => {
            s || (this.activeTimers.delete(e), r([n]));
          }, t.delayMs);
          return {
            cancel: () => {
              s = !0, clearTimeout(i);
            }
          };
        }
      };
    }
  });
function Y_(e, t) {
  switch (t.kind) {
    case "auth_required":
      return {
        type: "needsUserAuth",
        authorizationUrl: t.authorizationUrl
      };
    case "tokens_saved":
      switch (e.type) {
        case "needsUserAuth":
        case "expired":
          return {
            type: "valid"
          };
        case "unknown":
        case "valid":
          return null;
        default:
          return e;
      }
    case "auth_completed":
      switch (e.type) {
        case "needsUserAuth":
          return {
            type: "valid"
          };
        case "unknown":
        case "valid":
        case "expired":
          return null;
        default:
          return e;
      }
    case "operation_auth_failed":
      switch (e.type) {
        case "valid":
        case "unknown":
          return {
            type: "expired",
            error: t.error
          };
        case "needsUserAuth":
        case "expired":
          return null;
        default:
          return e;
      }
    case "operation_succeeded":
      switch (e.type) {
        case "expired":
        case "unknown":
          return {
            type: "valid"
          };
        case "valid":
        case "needsUserAuth":
          return null;
        default:
          return e;
      }
    case "server_removed":
      return {
        type: "unknown"
      };
    default:
      return t;
  }
}
var X_ = k({
    "auth-fsm.ts"() {
      "use strict";

      h();
    }
  }),
  yE = k({
    "connect-flow-logic.ts"() {
      "use strict";

      h();
    }
  });
function kl(e) {
  return e.maxAttempts ?? e.getMaxAttempts?.() ?? S_();
}
function J_(e) {
  return e.maxPeriodicCycles !== void 0 ? e.maxPeriodicCycles : e.getMaxPeriodicCycles?.() ?? b_();
}
function SE(e) {
  return e.getStabilityThresholdMs?.() ?? Gi();
}
function bE(e) {
  return e.getMaxDegradedProbeFailures?.() ?? o_();
}
function wE(e) {
  return e.type === "connecting" ? e.generation : 0;
}
function Il(e) {
  return wE(e) + 1;
}
function Pl() {
  return {
    state: {
      type: "idle"
    },
    commands: [{
      type: "cancel_backoff_timer"
    }]
  };
}
function on(e, t, r = 0) {
  return {
    state: {
      type: "connecting",
      attempt: t,
      generation: Il(e),
      periodicCycle: r
    },
    commands: []
  };
}
function Ki(e, t, r, n = 0) {
  return {
    state: {
      type: "connecting",
      attempt: t,
      generation: Il(e),
      periodicCycle: n
    },
    commands: r
  };
}
function qi(e, t, r = 0, n = !0) {
  return {
    state: {
      type: "failed",
      error: e,
      periodicRetryDelayMs: t.getPeriodicRetryDelay(r),
      periodicCycle: r,
      ...(n === !1 ? {
        automaticRetry: !1
      } : {})
    },
    commands: []
  };
}
function Ol(e, t, r, n = 0, s = !0) {
  return {
    state: {
      type: "failed",
      error: e,
      periodicRetryDelayMs: t.getPeriodicRetryDelay(n),
      periodicCycle: n,
      ...(s === !1 ? {
        automaticRetry: !1
      } : {})
    },
    commands: r
  };
}
function Z_(e, t, r = [], n = 0, s = !0) {
  return {
    state: {
      type: "closed",
      error: e,
      periodicRetryDelayMs: t.getPeriodicRetryDelay(n),
      periodicCycle: n,
      ...(s === !1 ? {
        automaticRetry: !1
      } : {})
    },
    commands: r
  };
}
function ji(e, t, r = 0) {
  const n = t.getBackoffDelay(e);
  return {
    state: {
      type: "transient_failure",
      attempt: e,
      nextDelayMs: n,
      periodicCycle: r
    },
    commands: [{
      type: "start_backoff_timer",
      delayMs: n
    }]
  };
}
function EE(e, t, r, n, s = 0) {
  if (!r) return qi(t, n, s, !1);
  const i = e + 1;
  return i >= kl(n) ? qi(t, n, s) : ji(i, n, s);
}
function AE(e, t, r) {
  switch (t.kind) {
    case "connect_start":
      return on(e, 0);
    case "connect_failure":
      return qi(t.error, r, 0, t.isRetryable);
    case "server_removed":
      return Ue;
    case "connect_success":
    case "transport_error":
    case "transport_closed":
    case "session_invalidated":
    case "idle_suspend":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "periodic_retry_expired":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    default:
      return t;
  }
}
function RE(e, t, r) {
  switch (t.kind) {
    case "connect_success":
      return {
        state: {
          type: "connected",
          attempt: e.attempt,
          stabilized: !1,
          probing: !1
        },
        commands: [{
          type: "cancel_backoff_timer"
        }, {
          type: "start_stability_timer",
          delayMs: SE(r)
        }]
      };
    case "connect_failure":
      return EE(e.attempt, t.error, t.isRetryable, r, e.periodicCycle);
    case "server_removed":
      return Pl();
    case "connect_start":
    case "transport_error":
    case "transport_closed":
    case "idle_suspend":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "periodic_retry_expired":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    case "session_invalidated":
      return Ki(e, 0, [{
        type: "initiate_connection"
      }]);
    default:
      return t;
  }
}
function TE(e, t, r) {
  switch (t.kind) {
    case "connect_start":
      return Ue;
    case "connection_stabilized":
      return {
        state: {
          type: "connected",
          attempt: 0,
          stabilized: !0,
          probing: !1
        },
        commands: []
      };
    case "transport_error":
      if (t.isRetryable) {
        const n = e.stabilized ? 0 : e.attempt + 1;
        return n >= kl(r) ? Ol(t.error, r, [{
          type: "cancel_stability_timer"
        }]) : {
          state: {
            type: "transient_failure",
            attempt: n,
            nextDelayMs: r.getBackoffDelay(n),
            periodicCycle: 0
          },
          commands: [{
            type: "cancel_stability_timer"
          }, {
            type: "start_backoff_timer",
            delayMs: r.getBackoffDelay(n)
          }]
        };
      }
      return Ol(t.error, r, [{
        type: "cancel_stability_timer"
      }], 0, !1);
    case "transport_closed":
      if (t.isStdio) return Z_("Client closed", r, [{
        type: "cancel_stability_timer"
      }]);
      {
        const n = e.stabilized ? 0 : e.attempt + 1;
        return n >= kl(r) ? Ol("Transport closed", r, [{
          type: "cancel_stability_timer"
        }]) : {
          state: {
            type: "transient_failure",
            attempt: n,
            nextDelayMs: r.getBackoffDelay(n),
            periodicCycle: 0
          },
          commands: [{
            type: "cancel_stability_timer"
          }, {
            type: "start_backoff_timer",
            delayMs: r.getBackoffDelay(n)
          }]
        };
      }
    case "session_invalidated":
      return Ki(e, 0, [{
        type: "cancel_backoff_timer"
      }, {
        type: "cancel_stability_timer"
      }, {
        type: "initiate_connection"
      }]);
    case "idle_suspend":
      return {
        state: {
          type: "dormant"
        },
        commands: [{
          type: "cancel_stability_timer"
        }]
      };
    case "server_removed":
      return {
        state: {
          type: "idle"
        },
        commands: [{
          type: "cancel_backoff_timer"
        }, {
          type: "cancel_stability_timer"
        }]
      };
    case "request_degraded":
      return {
        state: {
          type: "degraded",
          consecutiveFailures: 0,
          reason: t.reason,
          probing: !1
        },
        commands: [{
          type: "cancel_stability_timer"
        }]
      };
    case "health_probe_due":
      return e.probing ? Ue : {
        state: {
          ...e,
          probing: !0
        },
        commands: []
      };
    case "health_probe_succeeded":
      return e.probing ? {
        state: {
          ...e,
          probing: !1
        },
        commands: []
      } : Ue;
    case "health_probe_failed":
      return {
        state: {
          type: "degraded",
          consecutiveFailures: 1,
          reason: t.error,
          probing: !1
        },
        commands: [{
          type: "cancel_stability_timer"
        }]
      };
    case "connect_success":
    case "connect_failure":
    case "backoff_timer_expired":
    case "periodic_retry_expired":
      return Ue;
    default:
      return t;
  }
}
function kE(e, t, r) {
  switch (t.kind) {
    case "health_probe_due":
      return e.probing ? Ue : {
        state: {
          ...e,
          probing: !0
        },
        commands: []
      };
    case "health_probe_succeeded":
      return {
        state: {
          type: "connected",
          attempt: 0,
          stabilized: !0,
          probing: !1
        },
        commands: []
      };
    case "health_probe_failed":
      {
        const n = e.consecutiveFailures + 1;
        return n >= bE(r) ? ji(0, r) : {
          state: {
            type: "degraded",
            consecutiveFailures: n,
            reason: t.error,
            probing: !1
          },
          commands: []
        };
      }
    case "request_degraded":
      return {
        state: {
          type: "degraded",
          consecutiveFailures: 0,
          reason: t.reason,
          probing: e.probing
        },
        commands: []
      };
    case "transport_error":
      return t.isRetryable ? ji(0, r) : qi(t.error, r, 0, !1);
    case "transport_closed":
      return t.isStdio ? Z_("Client closed", r) : ji(0, r);
    case "session_invalidated":
      return Ki(e, 0, [{
        type: "cancel_backoff_timer"
      }, {
        type: "initiate_connection"
      }]);
    case "server_removed":
      return {
        state: {
          type: "idle"
        },
        commands: []
      };
    case "connect_start":
    case "connect_success":
    case "connect_failure":
    case "idle_suspend":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "periodic_retry_expired":
      return Ue;
    default:
      return t;
  }
}
function IE(e, t) {
  switch (t.kind) {
    case "backoff_timer_expired":
      return {
        state: {
          type: "connecting",
          attempt: e.attempt,
          generation: Il(e),
          periodicCycle: e.periodicCycle
        },
        commands: [{
          type: "initiate_connection"
        }]
      };
    case "connect_start":
      return Ki(e, 0, [{
        type: "cancel_backoff_timer"
      }]);
    case "server_removed":
      return Pl();
    case "connect_success":
    case "connect_failure":
    case "transport_error":
    case "transport_closed":
    case "session_invalidated":
    case "idle_suspend":
    case "connection_stabilized":
    case "periodic_retry_expired":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    default:
      return t;
  }
}
function PE(e, t, r) {
  switch (t.kind) {
    case "connect_start":
      return on(e, 0);
    case "periodic_retry_expired":
      {
        const n = J_(r);
        return n !== void 0 && e.periodicCycle >= n ? e.exhausted ? Ue : {
          state: {
            ...e,
            exhausted: !0
          },
          commands: []
        } : on(e, 0, e.periodicCycle + 1);
      }
    case "server_removed":
      return {
        state: {
          type: "idle"
        },
        commands: []
      };
    case "connect_success":
    case "connect_failure":
    case "transport_error":
    case "transport_closed":
    case "session_invalidated":
    case "idle_suspend":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    default:
      return t;
  }
}
function OE(e, t, r) {
  switch (t.kind) {
    case "connect_start":
      return on(e, 0);
    case "periodic_retry_expired":
      {
        const n = J_(r);
        return n !== void 0 && e.periodicCycle >= n ? e.exhausted ? Ue : {
          state: {
            ...e,
            exhausted: !0
          },
          commands: []
        } : on(e, 0, e.periodicCycle + 1);
      }
    case "server_removed":
      return {
        state: {
          type: "idle"
        },
        commands: []
      };
    case "connect_success":
    case "connect_failure":
    case "transport_error":
    case "transport_closed":
    case "session_invalidated":
    case "idle_suspend":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    default:
      return t;
  }
}
function LE(e, t) {
  switch (t.kind) {
    case "connect_start":
    case "session_invalidated":
      return on(e, 0);
    case "server_removed":
      return Pl();
    case "idle_suspend":
    case "connect_success":
    case "connect_failure":
    case "transport_error":
    case "transport_closed":
    case "backoff_timer_expired":
    case "connection_stabilized":
    case "periodic_retry_expired":
    case "request_degraded":
    case "health_probe_due":
    case "health_probe_succeeded":
    case "health_probe_failed":
      return Ue;
    default:
      return t;
  }
}
function Q_(e, t, r) {
  switch (e.type) {
    case "idle":
      return AE(e, t, r);
    case "connecting":
      return RE(e, t, r);
    case "connected":
      return TE(e, t, r);
    case "dormant":
      return LE(e, t);
    case "degraded":
      return kE(e, t, r);
    case "transient_failure":
      return IE(e, t);
    case "failed":
      return PE(e, t, r);
    case "closed":
      return OE(e, t, r);
    default:
      return e;
  }
}
var Ue,
  em = k({
    "connection-fsm.ts"() {
      "use strict";

      h(), sn(), Rl(), Ue = {
        state: null,
        commands: []
      };
    }
  });
function CE(e, t) {
  return t.type === "needsUserAuth" ? {
    type: "needsAuth",
    authorizationUrl: t.authorizationUrl
  } : t.type === "expired" ? {
    type: "error",
    error: t.error
  } : e.type === "failed" ? e.automaticRetry === !1 ? {
    type: "error",
    error: e.error,
    isRetryable: !1
  } : {
    type: "error",
    error: e.error
  } : e.type === "closed" && e.error ? e.automaticRetry === !1 ? {
    type: "error",
    error: e.error,
    isRetryable: !1
  } : {
    type: "error",
    error: e.error
  } : e.type === "connecting" ? {
    type: "initializing"
  } : e.type === "degraded" ? {
    type: "degraded",
    reason: e.reason
  } : (e.type === "connected" || e.type === "dormant") && (t.type === "valid" || t.type === "unknown") ? {
    type: "connected"
  } : e.type === "transient_failure" ? {
    type: "connected"
  } : {
    type: "disconnected"
  };
}
var tm = k({
  "projection.ts"() {
    "use strict";

    h();
  }
});
function xE(e, t, r, n) {
  let s = e,
    i = t,
    o = [];
  switch (r.target) {
    case "connection":
      {
        const c = t.type === "needsUserAuth" || t.type === "expired";
        if (!((r.kind === "backoff_timer_expired" || r.kind === "periodic_retry_expired") && c)) {
          const {
              target: l,
              ...u
            } = r,
            f = Q_(e, u, n.backoff);
          if (f.state !== null && (s = f.state), o = f.commands, r.kind === "connect_success" && t.type === "expired") {
            const p = Y_(t, {
              kind: "operation_succeeded"
            });
            p !== null && (i = p);
          }
        }
        break;
      }
    case "auth":
      {
        const c = t,
          {
            target: l,
            ...u
          } = r,
          f = Y_(t, u);
        f !== null && (i = f);
        const p = c.type === "needsUserAuth" || c.type === "expired",
          g = i.type !== "needsUserAuth" && i.type !== "expired",
          _ = s.type === "transient_failure" || s.type === "failed" || s.type === "closed";
        if (p && g && _) {
          const m = Q_(s, {
            kind: "connect_start"
          }, n.backoff);
          m.state !== null && (s = m.state), o.push(...m.commands), o.push({
            type: "initiate_connection"
          });
        }
        break;
      }
    default:
      return r;
  }
  const a = CE(s, i);
  return {
    connectionState: s,
    authState: i,
    commands: o,
    projectedStatus: a
  };
}
var ME = k({
  "coordinator.ts"() {
    "use strict";

    h(), X_(), em(), tm();
  }
});
function DE(e) {
  return e instanceof Error && e.name === "McpOAuthLoopbackUnavailableError";
}
function rm(e) {
  return e instanceof Error && e.name === Ll;
}
function NE(e) {
  if (e === null || typeof e != "object") return !1;
  const t = e.name,
    r = e.errorCode;
  if (!(t === "InvalidRequestError" || typeof r == "string" && r.toLowerCase() === "invalid_request")) return !1;
  const s = e.message;
  return typeof s == "string" && im.some(i => i.test(s));
}
function UE(e) {
  if (e === null || typeof e != "object") return !1;
  const t = e.name;
  if (typeof t == "string" && Cl.has(t)) return !0;
  const r = e.errorCode;
  return typeof r == "string" && Vi.has(r.toLowerCase()) ? !0 : NE(e);
}
var an,
  nm,
  Ll,
  Cl,
  Vi,
  sm,
  im,
  hs = k({
    "oauth-errors.ts"() {
      "use strict";

      h(), an = class extends Error {
        constructor(e) {
          super(`OAuth refresh race detected for ${e}: sibling already rotated tokens; reconnecting to use fresh credentials`), this.name = "SiblingAlreadyRefreshedError";
        }
      }, nm = class extends Error {
        constructor(e) {
          super(`OAuth loopback redirect ${e} could not be bound; it is the only redirect registered for this desktop client`), this.name = "McpOAuthLoopbackUnavailableError";
        }
      }, Ll = "OAuthRefreshTransientError", Cl = new Set(["UnauthorizedError", "InvalidGrantError", "InvalidTokenError", "InvalidClientError", "UnauthorizedClientError"]), Vi = new Set(["invalid_grant", "invalid_token", "invalid_client", "unauthorized_client"]), sm = /\btoken (?:has |is )?expired\b/i, im = [sm, /\btoken (?:was|is) invalid\b/i, /\binvalid (?:refresh[ _]?)?token\b/i, /\btoken (?:has been |was )?revoked\b/i];
    }
  });
import { UnauthorizedError as $E } from "@modelcontextprotocol/sdk/client/auth.js";
import { InvalidClientError as FE, InvalidGrantError as HE, InvalidTokenError as BE, OAuthError as zE, UnauthorizedClientError as WE } from "@modelcontextprotocol/sdk/server/auth/errors.js";
function om(e) {
  if (typeof e == "object" && e !== null && "code" in e) return e.code;
}
function GE(e) {
  return typeof e == "string" && Vi.has(e.toLowerCase());
}
function am(e) {
  return e.message.includes("Received a response for an unknown message ID");
}
function Qt(e) {
  if (e instanceof $E || e instanceof HE || e instanceof FE || e instanceof WE || e instanceof BE || e instanceof zE && GE(e.errorCode) || UE(e)) return !0;
  if (e instanceof Error) {
    const t = e.message.toLowerCase();
    if (t.includes("unauthorized") || /\b401\b/.test(t) || om(e) === 401) return !0;
  }
  return !1;
}
function cm(e) {
  return e.message.includes("SSE stream disconnected") ? !0 : !e.message.startsWith("SSE error:") || At(e) !== void 0 ? !1 : !e.message.includes("Maximum reconnection attempts");
}
function cn(e, t) {
  return t !== "streamableHttp" || !(e instanceof Error) ? !1 : At(e) === 404 || om(e) === 404 || e.message.includes("Maximum reconnection attempts") || e.message.includes("MCP error -32000: Connection closed") ? !0 : KE(e.message);
}
function KE(e) {
  const t = e.match(/MCP error -3200[01]:\s*(.+)/i);
  if (t) {
    const n = t[1];
    if (/session/i.test(n)) return !0;
  }
  const r = e.match(/\{[\s\S]*"jsonrpc"[\s\S]*\}/);
  if (r) try {
    const n = JSON.parse(r[0]),
      s = n?.error?.code;
    if ((s === -32e3 || s === -32001) && typeof n?.error?.message == "string" && /session/i.test(n.error.message)) return !0;
  } catch {}
  return !1;
}
function qE(e) {
  if (e instanceof an) return {
    reason: "sibling_refreshed",
    retryable: !0
  };
  if (rm(e)) return {
    reason: "network",
    retryable: !0
  };
  if (DE(e)) return {
    reason: "oauth_loopback_unavailable",
    retryable: !1
  };
}
function qe(e, t) {
  const r = qE(e);
  if (r !== void 0) return r;
  const n = e instanceof Error ? e.message : String(e),
    s = e instanceof Error ? gf(e) : !1,
    i = fi(n),
    o = s || i;
  if (Qt(e)) return {
    reason: "auth",
    retryable: !1
  };
  if (t !== void 0 && cn(e, t)) return {
    reason: "session_invalidated",
    retryable: !0,
    httpStatus: 404
  };
  const a = e instanceof Error ? At(e) : void 0;
  if (a !== void 0) {
    if (a >= 500) return {
      reason: "http_5xx",
      retryable: o,
      httpStatus: a
    };
    if (a >= 400) return {
      reason: "http_4xx",
      retryable: o,
      httpStatus: a
    };
  }
  return i ? {
    reason: "timeout",
    retryable: !0,
    httpStatus: a
  } : s ? {
    reason: "network",
    retryable: !0,
    httpStatus: a
  } : {
    reason: "unknown",
    retryable: o,
    httpStatus: a
  };
}
function jE(e, t, r) {
  if (cm(e) || am(e)) return "suppress";
  const n = r ?? qe(e, t);
  return n.reason === "session_invalidated" ? "warn" : n.retryable ? "debug" : "warn";
}
function VE(e, t) {
  if (t) return !0;
  switch (e.kind) {
    case "connect_failure":
    case "transport_error":
      return !e.isRetryable;
    case "transport_closed":
      return e.isStdio;
    case "session_invalidated":
      return !1;
    default:
      return e;
  }
}
var lm = k({
  "error-classification.ts"() {
    "use strict";

    h(), hs(), pi(), _r();
  }
});
function YE(e, t) {
  const {
    authState: r,
    transportType: n
  } = t;
  if (cm(e)) return [];
  if (am(e)) return [];
  if (r.type === "needsUserAuth") return [];
  const s = qe(e, n);
  if (s.reason === "auth") return [{
    target: "auth",
    kind: "operation_auth_failed",
    error: e.message
  }];
  if (s.reason === "session_invalidated") return [{
    target: "connection",
    kind: "session_invalidated"
  }];
  if (n !== "stdio") {
    const i = s.httpStatus;
    if (i === 429 || i === 503) return [{
      target: "connection",
      kind: "request_degraded",
      reason: `HTTP ${i}`
    }];
  }
  return n !== "stdio" && s.retryable ? [{
    target: "connection",
    kind: "transport_error",
    error: e.message,
    isRetryable: !0
  }] : [{
    target: "connection",
    kind: "transport_error",
    error: e.message,
    isRetryable: !1
  }];
}
function XE(e) {
  const {
    authState: t,
    transportType: r
  } = e;
  return t.type === "needsUserAuth" ? [] : [{
    target: "connection",
    kind: "transport_closed",
    isStdio: r === "stdio"
  }];
}
function um(e) {
  const {
    result: t,
    error: r,
    authState: n
  } = e;
  return r !== void 0 ? Qt(r) && n.type !== "needsUserAuth" ? [{
    target: "auth",
    kind: "operation_auth_failed",
    error: r instanceof Error ? r.message : String(r)
  }] : [] : t === void 0 ? [] : t.isError ? [{
    target: "auth",
    kind: "operation_succeeded"
  }] : [{
    target: "auth",
    kind: "operation_succeeded"
  }];
}
function dm(e) {
  const {
    authError: t,
    authState: r
  } = e;
  return t !== void 0 ? r.type !== "needsUserAuth" ? [{
    target: "auth",
    kind: "operation_auth_failed",
    error: t
  }] : [] : [{
    target: "auth",
    kind: "operation_succeeded"
  }];
}
var JE = k({
    "event-classification.ts"() {
      "use strict";

      h(), lm();
    }
  }),
  hm,
  fm,
  ZE = k({
    "event-log.ts"() {
      "use strict";

      h(), hm = 200, fm = class {
        constructor(e = hm) {
          this.head = 0, this.count = 0, this.capacity = e, this.buffer = new Array(e);
        }
        push(e) {
          this.buffer[this.head] = e, this.head = (this.head + 1) % this.capacity, this.count < this.capacity && this.count++;
        }
        getEntries() {
          return this.count === 0 ? [] : this.count < this.capacity ? this.buffer.slice(0, this.count) : [...this.buffer.slice(this.head), ...this.buffer.slice(0, this.head)];
        }
        clear() {
          this.head = 0, this.count = 0, this.buffer = new Array(this.capacity);
        }
        get size() {
          return this.count;
        }
      };
    }
  }),
  QE = k({
    "types.ts"() {
      "use strict";

      h(), sn();
    }
  });
function e8(e) {
  return !e.ok && e.needsAuth !== !0 && e.sessionReuseRequired === !0;
}
var t8 = k({
    "v2-types.ts"() {
      "use strict";

      h();
    }
  }),
  ln = k({
    "index.ts"() {
      "use strict";

      h(), q_(), vE(), X_(), yE(), em(), ME(), lm(), JE(), ZE(), tm(), QE(), t8();
    }
  });
function r8(e) {
  Yi = e;
}
function n8() {
  return Yi;
}
function pm() {
  if (!Yi) throw new Error("McpLifecycleOAuthClientProviderFactory has not been registered. The host (cursor-mcp or mcpProcess) must call setMcpLifecycleOAuthClientProviderFactory() at activation.");
  return Yi;
}
var Yi,
  xl = k({
    "oauth-client-provider.ts"() {
      "use strict";

      h();
    }
  });
function s8() {
  return Ml;
}
function er(e, t, r = "distribution", n = []) {
  if (!mm) return;
  const s = [`lease_connection:${Ml}`, ...n];
  try {
    mm.emit(e, t, r, s);
  } catch {}
}
function Xi() {
  return vm;
}
function gm(e) {
  return ym ? ym(e) : {
    mcpAuthMeta: e
  };
}
function _m(e) {
  const t = [`failure_reason:${e.reason}`, `retryable:${String(e.retryable)}`];
  return e.httpStatus !== void 0 && t.push(`status_code:${String(e.httpStatus)}`), t;
}
function Ji({
  identifier: e,
  phase: t,
  error: r,
  serverType: n,
  classification: s,
  captureException: i = !0,
  extraData: o
}) {
  const a = s ?? qe(r, n),
    c = r instanceof Error ? r.message : String(r),
    l = {
      identifier: e,
      phase: t,
      reason: a.reason,
      retryable: a.retryable,
      http_status: a.httpStatus,
      server_type: n,
      ...o
    };
  if (Dl && (Dl.addBreadcrumb({
    category: "mcp.v2.failure",
    level: "error",
    message: c,
    data: l
  }), i)) {
    const u = new Error(c);
    u.name = "McpV2Error", u.stack = r instanceof Error ? r.stack : void 0, u.mcpFailure = l, Dl.captureException(u);
  }
  return a;
}
var mm,
  Ml,
  Dl,
  vm,
  ym,
  un = k({
    "observability.ts"() {
      "use strict";

      h(), ln(), Ml = "local", vm = "v1";
    }
  });
function i8(e, t) {
  return e instanceof Sm || t?.aborted === !0;
}
var Sm,
  bm = k({
    "abort-signal.ts"() {
      "use strict";

      h(), Sm = class extends Error {
        constructor() {
          super("MCP operation aborted"), this.isMcpAbortError = !0, this.name = "McpAbortError";
        }
      };
    }
  });
function Nl(e, t) {
  if (t === void 0) return {
    headers: t,
    cursorAuthHeaderValue: void 0,
    cursorAuthOrigin: void 0
  };
  const r = Object.entries(t),
    n = r.find(([i]) => i.toLowerCase() === ui);
  if (n === void 0) return {
    headers: t,
    cursorAuthHeaderValue: void 0,
    cursorAuthOrigin: void 0
  };
  let s;
  try {
    s = new URL(e).origin;
  } catch {
    s = void 0;
  }
  return {
    headers: Object.fromEntries(r.filter(([i]) => i.toLowerCase() !== ui)),
    cursorAuthHeaderValue: n[1],
    cursorAuthOrigin: s
  };
}
function o8(e, t, r) {
  return async (n, s) => {
    let i;
    try {
      i = new URL(typeof n == "string" ? n : n.toString()).origin;
    } catch {
      return r(n, s);
    }
    if (i !== t) return r(n, s);
    const o = await e();
    if (o === void 0 || o.length === 0) return r(n, s);
    const a = new Headers(s?.headers);
    return a.set(ui, o), r(n, {
      ...s,
      headers: a,
      redirect: "manual"
    });
  };
}
var wm = k({
  "rest-mcp-cursor-auth.ts"() {
    "use strict";

    h(), Be();
  }
});
function Ul(e) {
  if (!(e instanceof Error)) return !1;
  const t = e,
    r = e.cause?.code;
  return t.code === "ECONNREFUSED" || r === "ECONNREFUSED" ? !0 : e.message.includes("ECONNREFUSED");
}
function a8(e) {
  if (!e || typeof e != "object") return;
  const t = e.code;
  if (typeof t == "number" && t >= 100 && t <= 599) return t;
  if (typeof t == "string" && /^\d{3}$/.test(t) && Number(t) >= 100 && Number(t) <= 599) return Number(t);
  const r = e instanceof Error || typeof e.message == "string" ? e.message : void 0;
  if (!r) return;
  const n = r.match(/\bHTTP\s+(\d{3})\b/i);
  if (!n?.[1]) return;
  const s = Number.parseInt(n[1], 10);
  return Number.isNaN(s) ? void 0 : s;
}
function c8(e) {
  const t = a8(e);
  return t !== void 0 ? t === 400 || t === 404 || t === 405 : e instanceof Error && e.message.toLowerCase().includes("sessionid must be provided") ? !0 : Ul(e);
}
var Em = k({
  "sse-fallback.ts"() {
    "use strict";

    h();
  }
});
function $l(e) {
  const t = dn.get(e);
  if (t === void 0) return;
  const r = t - Date.now();
  if (r <= 0) {
    dn.delete(e);
    return;
  }
  return r;
}
function l8(e) {
  if (!e) return;
  const t = Number(e);
  if (Number.isFinite(t) && t > 0) return Math.ceil(t * 1e3);
  const r = Date.parse(e);
  if (Number.isFinite(r)) return Math.max(0, r - Date.now());
}
function u8(e) {
  dn.delete(e);
}
function Am(e, t) {
  return async (r, n) => {
    if (e !== void 0) {
      const i = dn.get(e);
      if (i !== void 0 && Date.now() < i) {
        const o = Math.max(1, Math.ceil((i - Date.now()) / 1e3));
        return new Response(JSON.stringify({
          jsonrpc: "2.0",
          error: {
            code: -32004,
            message: "Too many requests. Please try again later."
          }
        }), {
          status: 429,
          headers: {
            "content-type": "application/json",
            "retry-after": String(o)
          }
        });
      }
    }
    const s = await t(r, n);
    if (e !== void 0 && s.status === 429) {
      const i = l8(s.headers.get("retry-after"));
      i !== void 0 && i > 0 && dn.set(e, Date.now() + Math.min(i, Rm));
    }
    return s;
  };
}
var Rm,
  dn,
  Zi = k({
    "retry-after-cooldown.ts"() {
      "use strict";

      h(), Rm = 5 * 6e4, dn = new Map();
    }
  });
function d8(e) {
  const t = Br(e);
  return {
    debug: (r, n) => t.debug(r, n),
    info: (r, n) => t.info(r, n),
    warn: (r, n) => t.warn(r, n),
    error: (r, n, s) => t.error(r, n instanceof Error ? n : void 0, s)
  };
}
function Fl(e) {
  return {
    logger: d8(e.identifier),
    metadata: {
      identifier: e.identifier,
      source: "mcp-oauth",
      oauthFlow: !0,
      commandsVersion: e.commandsVersion ?? "v2",
      transportType: e.transportType ?? "oauth",
      ...(e.serverUrl ? {
        serverUrl: If(e.serverUrl, {
          includePath: !1
        })
      } : {}),
      ...(e.clientSurface !== void 0 ? {
        clientSurface: e.clientSurface
      } : {}),
      ...(e.processRegistryKey !== void 0 ? {
        processRegistryKey: e.processRegistryKey
      } : {}),
      ...(e.resolvedConfigHash !== void 0 ? {
        resolvedConfigHash: e.resolvedConfigHash
      } : {}),
      ...e.extraMetadata
    }
  };
}
function Hl(e) {
  const t = Fl(e);
  return C5({
    fetch: Am(e.identifier, e.baseFetch),
    logger: t.logger,
    metadata: t.metadata,
    logSuccessfulExchanges: !1
  });
}
function Qi(e) {
  return Fl({
    identifier: e.identifier,
    serverUrl: e.serverUrl,
    transportType: e.transportType,
    commandsVersion: e.commandsVersion,
    clientSurface: e.host ? e.host.isGlass() ? "glass" : "ide" : void 0,
    extraMetadata: {
      source: "cursor-mcp",
      configuredServerType: e.serverInfo?.type,
      ...e.extraMetadata
    }
  });
}
function fs(e, t, r, n) {
  const s = n ?? e?.fetch ?? (globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0);
  if (s === void 0) return;
  const i = typeof r.metadata.identifier == "string" ? r.metadata.identifier : void 0;
  if (i === void 0) return;
  const {
    identifier: o,
    transportType: a,
    commandsVersion: c,
    clientSurface: l,
    ...u
  } = r.metadata;
  return Hl({
    identifier: i,
    baseFetch: s,
    transportType: t,
    commandsVersion: c,
    clientSurface: l,
    extraMetadata: u
  });
}