var q4 = class {
    origins = new Map();
    live = new Map();
    closing = new Map();
    bind;
    requestCancel;
    requestClaim;
    log;
    constructor(e) {
      this.bind = e?.bind ?? EO, this.requestCancel = this.bind.cancel ?? W4, this.requestClaim = this.bind.claim ?? oa, this.log = e?.log ?? Vd;
    }
    async acquire(e, t, r, n = !0) {
      Vs(e);
      const s = e.origin,
        i = {
          handler: t,
          onPreempt: r
        };
      for (;;) {
        const o = this.closing.get(s);
        if (o != null) {
          await o;
          continue;
        }
        let a = this.origins.get(s);
        if (a == null) {
          a = this.bindOrigin(e, n), this.origins.set(s, a);
          const u = a;
          u.catch(() => {
            this.origins.get(s) === u && this.origins.delete(s);
          });
        }
        const c = await a;
        if (c.dead) throw new Error(On);
        if (this.origins.get(s) !== a || this.closing.has(s)) continue;
        c.registrations.add(i);
        let l = !1;
        return async () => {
          if (l || (l = !0, c.registrations.delete(i), c.registrations.size > 0) || (await Promise.allSettled([...c.inFlight]), c.registrations.size > 0)) return;
          if (this.origins.get(s) !== a) {
            const d = this.closing.get(s);
            d != null && (await d);
            return;
          }
          this.origins.delete(s), this.forgetLive(s, c);
          const u = this.closeServers(c, "close");
          this.closing.set(s, u);
          try {
            await u;
          } finally {
            this.closing.get(s) === u && this.closing.delete(s);
          }
        };
      }
    }
    async bindMissing(e, t = !0) {
      const r = this.live.get(e.origin);
      if (r == null || r.dead) return "incomplete";
      const n = await this.bindHosts(r, t);
      if (!r.dead && r.servers.size === r.hosts.length) return "complete";
      if (!n.some(Xd)) return "incomplete";
      const s = K4(e.hostname).includes("::1") ? "::1" : js;
      return !r.dead && r.servers.has(s) ? "reachable" : "occupied";
    }
    async foreignHolderSpeaksClaim(e) {
      const {
          port: t
        } = Vs(e),
        r = this.unboundHosts(e);
      return r.length > 0 && mO({
        hosts: r,
        port: t,
        claim: this.requestClaim
      });
    }
    async pollForeignClaim(e, t) {
      const {
          port: r
        } = Vs(e),
        n = this.unboundHosts(e);
      return n.length === 0 ? void 0 : vO({
        hosts: n,
        port: r,
        state: t,
        claim: this.requestClaim
      });
    }
    takeParkedCallback(e, t) {
      const r = this.live.get(e.origin);
      if (r == null || r.dead) return;
      const n = this.takeForeignCallback(r, t);
      return n === void 0 ? void 0 : G4(n, t);
    }
    unboundHosts(e) {
      const t = this.live.get(e.origin);
      return t == null || t.dead ? this.bind.hosts(e) : t.hosts.filter(r => !t.servers.has(r));
    }
    async dispose() {
      const e = [...this.live.values()];
      this.live.clear();
      const t = [...this.origins.values()];
      this.origins.clear();
      for (const n of e) this.killRegistrations(n), await this.closeServers(n, "destroy");
      for (const n of t) try {
        const s = await n;
        this.killRegistrations(s), await this.closeServers(s, "destroy");
      } catch {}
      const r = [...this.closing.values()];
      this.closing.clear(), await Promise.allSettled(r);
    }
    async closeServers(e, t) {
      const r = [...e.servers.values()];
      e.servers.clear(), await Promise.all(r.map(n => t === "close" ? n.close() : n.destroy()));
    }
    async bindOrigin(e, t) {
      const r = e.origin,
        n = {
          redirectUrl: e,
          hosts: this.bind.hosts(e),
          servers: new Map(),
          registrations: new Set(),
          inFlight: new Set(),
          foreignCallbacks: new Map(),
          dead: !1
        };
      this.live.set(r, n);
      try {
        const s = await this.bindHosts(n, t);
        if (n.dead) throw new Error(On);
        if (n.servers.size === 0) throw this.forgetLive(r, n), s[0] ?? new Error(`MCP OAuth loopback could not bind ${r}.`);
        return this.log.info({
          kind: "listening",
          detail: r
        }), n;
      } catch (s) {
        throw n.dead || (this.forgetLive(r, n), await this.closeServers(n, "destroy")), s;
      }
    }
    async bindOneHost(e, t, r) {
      if (e.dead) return !1;
      const n = await this.bind.bind({
        redirectUrl: e.redirectUrl,
        host: t,
        onRequest: s => this.dispatch(r, s)
      });
      return e.servers.set(t, n), e.dead || this.live.get(r) !== e ? (e.servers.delete(t), await n.destroy(), !1) : !0;
    }
    async bindHosts(e, t = !0) {
      const r = e.redirectUrl.origin,
        {
          port: n
        } = Vs(e.redirectUrl),
        s = [];
      for (const i of e.hosts) if (!e.servers.has(i)) try {
        if (!(await this.bindOneHost(e, i, r))) break;
      } catch (o) {
        const a = gO(o);
        if (t && Xd(a) && (await this.requestCancel({
          host: i,
          port: n
        }), await this.retryBindAfterCancel(e, i, r))) continue;
        s.push(a);
      }
      return s;
    }
    async retryBindAfterCancel(e, t, r) {
      for (let n = 0; n < H4; n++) try {
        return await this.bindOneHost(e, t, r);
      } catch {
        if (n === H4 - 1) return !1;
        await SO(fO);
      }
      return !1;
    }
    async dispatch(e, t) {
      const r = this.live.get(e);
      if (r == null || r.dead) return {
        statusCode: 404,
        body: "Not found."
      };
      const n = this.route(r, t);
      r.inFlight.add(n);
      try {
        return await n;
      } finally {
        r.inFlight.delete(n);
      }
    }
    async route(e, t) {
      if (t.method === "POST" && t.url.pathname === N4) return {
        statusCode: 200,
        body: U4,
        onFlushed: () => this.preemptOrigin(e)
      };
      if (t.method === "GET" && t.url.pathname === jd) {
        const n = this.takeForeignCallback(e, t.param("state"));
        return n === void 0 ? {
          statusCode: 404,
          body: $4
        } : {
          statusCode: 200,
          body: n
        };
      }
      for (const n of [...e.registrations]) try {
        const s = await n.handler(t);
        if (s !== void 0) return s;
      } catch (s) {
        this.log.warn({
          kind: "handler-failed",
          detail: Yd(s)
        });
      }
      const r = this.parkUnclaimedCallback(e, t);
      return r !== void 0 ? r : {
        statusCode: 404,
        body: "Not found."
      };
    }
    parkUnclaimedCallback(e, t) {
      const r = AO(e.redirectUrl, t);
      if (r === void 0) return;
      const n = Date.now();
      for (const [s, i] of e.foreignCallbacks) n - i.at > qd && e.foreignCallbacks.delete(s);
      if (!e.foreignCallbacks.has(r) && e.foreignCallbacks.size >= uO) {
        const s = e.foreignCallbacks.keys().next().value;
        s !== void 0 && e.foreignCallbacks.delete(s);
      }
      return e.foreignCallbacks.set(r, {
        query: t.query,
        at: n
      }), {
        statusCode: 200,
        body: cO()
      };
    }
    takeForeignCallback(e, t) {
      if (t === void 0 || t.length === 0) return;
      const r = e.foreignCallbacks.get(t);
      if (r !== void 0 && (e.foreignCallbacks.delete(t), !(Date.now() - r.at > qd))) return r.query;
    }
    forgetLive(e, t) {
      this.live.get(e) === t && this.live.delete(e);
    }
    killRegistrations(e) {
      if (e.dead) return;
      e.dead = !0, e.foreignCallbacks.clear();
      const t = [...e.registrations];
      e.registrations.clear();
      for (const r of t) r.onPreempt?.();
    }
    preemptOrigin(e) {
      if (e.dead) return;
      const t = e.redirectUrl.origin;
      if (this.killRegistrations(e), this.forgetLive(t, e), this.origins.has(t) && this.origins.delete(t), this.closing.has(t)) {
        this.closeServers(e, "destroy");
        return;
      }
      const r = this.closeServers(e, "destroy");
      this.closing.set(t, r), r.finally(() => {
        this.closing.get(t) === r && this.closing.delete(t);
      }), this.log.info({
        kind: "callback-aborted",
        detail: On
      });
    }
  },
  j4;
function RO() {
  return j4 ??= new q4(), j4;
}
async function TO(e) {
  const {
      registry: t,
      redirectUrl: r
    } = e,
    n = {
      release: void 0,
      handoff: !1,
      finished: !1
    };
  try {
    n.release = await t.acquire(r, e.handler, e.onPreempt);
  } catch (i) {
    if (!(i instanceof Error && Xd(i)) || !(await t.foreignHolderSpeaksClaim(r))) throw i;
    return n.handoff = !0, n;
  }
  const s = await t.bindMissing(r);
  return n.handoff = s !== "complete" && (await t.foreignHolderSpeaksClaim(r)), n;
}
async function kO(e, t) {
  if (t.release === void 0) {
    let r;
    try {
      r = await e.registry.acquire(e.redirectUrl, e.handler, e.onPreempt, !1);
    } catch {
      return;
    }
    if (t.finished) {
      await r();
      return;
    }
    t.release = r;
  }
  (await e.registry.bindMissing(e.redirectUrl, !1)) === "complete" && (t.handoff = !1);
}
async function IO(e, t, r) {
  for (; t.handoff && !t.finished;) {
    if (await kO(e, t), t.finished || (await r())) return;
    await yO(lO);
  }
}
function PO(e, t, r) {
  return e.ok ? (r.info({
    kind: "callback-delivered",
    detail: t
  }), {
    result: {
      code: e.code,
      state: e.state,
      query: e.query
    }
  }) : (r.warn({
    kind: "callback-failed",
    detail: e.error
  }), {
    error: new Error(e.error)
  });
}
function OO(e) {
  return {
    log: e.log ?? Vd,
    registry: e.registry ?? RO(),
    redirectUrl: e.redirectUrl ?? st,
    successPage: e.pages?.success ?? (() => Gd()),
    errorPage: e.pages?.error ?? (() => Kd()),
    timeoutMs: e.timeoutMs ?? qd
  };
}
async function V4(e) {
  const {
      log: t,
      registry: r,
      redirectUrl: n,
      successPage: s,
      errorPage: i,
      timeoutMs: o
    } = OO(e),
    a = new URL(n);
  let c;
  const l = new Promise(y => {
      c = y;
    }),
    d = {
      registry: r,
      redirectUrl: a,
      handler: async y => {
        if (y.url.pathname !== a.pathname || y.method !== "GET") return;
        const b = y.param("state");
        if (!e.claims(b)) return;
        const S = y.param("error"),
          I = y.param("code"),
          P = S !== void 0 ? new Error(S) : I === void 0 ? new Error("No authorization code provided") : void 0;
        return P !== void 0 ? (t.warn({
          kind: "callback-failed",
          detail: P.message
        }), {
          statusCode: 400,
          body: i(),
          onFlushed: () => c({
            error: P
          })
        }) : {
          statusCode: 200,
          body: s(),
          onFlushed: () => {
            t.info({
              kind: "callback-delivered",
              detail: a.origin
            }), c({
              result: {
                code: I,
                state: b,
                query: y.query
              }
            });
          }
        };
      },
      onPreempt: () => {
        c({
          error: new Error(On)
        }), t.info({
          kind: "callback-aborted",
          detail: On
        });
      }
    },
    f = await TO(d),
    p = setTimeout(() => {
      c({
        error: new Error(`Timed out waiting for the OAuth callback on ${a.href}`)
      });
    }, o);
  p.unref?.();
  let g;
  const _ = y => f.finished || y === void 0 || !e.claims(y.state) ? !1 : (c(PO(y, a.origin, t)), !0),
    m = y => {
      f.finished || g !== void 0 || y.length === 0 || (g = y, _(r.takeParkedCallback(a, y)));
    };
  f.handoff && IO(d, f, async () => g === void 0 ? !1 : _(r.takeParkedCallback(a, g)) ? !0 : _(await r.pollForeignClaim(a, g))), e.state !== void 0 && m(e.state);
  const v = async () => {
      f.finished || (f.finished = !0, clearTimeout(p), await f.release?.());
    },
    A = l.then(async y => {
      if (await v(), y.error !== void 0) throw y.error;
      return y.result;
    });
  return A.catch(() => {}), {
    redirectUrl: n,
    delivered: A,
    watchForeignClaim: m,
    cancel: async y => {
      c({
        error: new Error(y ?? "OAuth login cancelled")
      }), y !== void 0 && t.info({
        kind: "callback-aborted",
        detail: y
      }), await v();
    }
  };
}
async function LO(e) {
  const t = e.log ?? Vd,
    r = e.returnToCursorUrl;
  let n,
    s = !1,
    i;
  try {
    i = await V4({
      claims: c => s && c === n,
      redirectUrl: e.redirectUrl,
      registry: e.registry,
      pages: {
        success: () => Gd(r),
        error: () => Kd(r)
      },
      log: t
    });
  } catch (c) {
    t.warn({
      kind: "unavailable",
      detail: Yd(c)
    });
    return;
  }
  let o = !1;
  const a = () => {
    o || (o = !0, i.cancel().finally(() => e.onDispose?.()));
  };
  return i.delivered.then(async c => {
    o = !0;
    try {
      await e.onDelivered(c);
    } catch (l) {
      t.warn({
        kind: "callback-failed",
        detail: Yd(l)
      });
    }
    e.onDispose?.();
  }).catch(() => {
    o || (o = !0, e.onDispose?.());
  }), {
    redirectUrl: i.redirectUrl,
    setExpectedState: c => {
      n = c, s = !0, i.watchForeignClaim(c);
    },
    dispose: a
  };
}
var Jd,
  aa,
  ca,
  Y4 = {
    info: ({
      kind: e,
      detail: t
    }) => Jd?.info(`[McpOAuthLoopback] ${e}: ${t}`),
    warn: ({
      kind: e,
      detail: t
    }) => Jd?.warn(`[McpOAuthLoopback] ${e}: ${t}`)
  };
function CO(e) {
  Jd = e;
}
function xO(e) {
  return aa = e, {
    dispose: () => {
      aa === e && (aa = void 0);
    }
  };
}
function X4() {
  return ca ??= new q4({
    log: Y4
  }), ca;
}
async function MO(e) {
  return LO({
    ...e,
    redirectUrl: st,
    registry: X4(),
    log: Y4,
    onDelivered: async ({
      query: t
    }) => {
      await aa?.(t);
    }
  });
}
async function DO() {
  await ca?.dispose(), ca = void 0;
}
h();
var NO = "::mcpScope:",
  UO = "MCP: ";
function _e(e) {
  const t = e.lastIndexOf(NO);
  return t === -1 ? e : e.slice(0, t);
}
function $O(e) {
  return `${UO}${_e(e)}`;
}
function J4(e) {
  return {
    id: Qd(e),
    name: $O(e)
  };
}
function Zd(e) {
  const t = _e(e);
  return t.startsWith("project-") ? `project-${Z4(t)}` : t;
}
function Z4(e) {
  return (Lu(e, 0) >>> 0).toString(16);
}
function Qd(e) {
  return `mcp-server-${encodeURIComponent(_e(e))}`;
}
h();
var Q4 = "mcp",
  FO = "cursor_mcp",
  HO = "mcp_process",
  BO = "shared_process";
function Mr(e) {
  return e.replace(/\bauthorization\s*[:=]\s*(Bearer|Basic)\s+[A-Za-z0-9._~+/-]+=*/gi, "authorization=[REDACTED]").replace(/\b(Bearer|Basic)\s+[A-Za-z0-9._~+/-]+=*/gi, "$1 [REDACTED]").replace(/\b(authorization|access_token|refresh_token|id_token|client_secret|code|token)=([^&\s]+)/gi, "$1=[REDACTED]").replace(/\b(authorization|access_token|refresh_token|id_token|client_secret|api[_-]?key|token)["']?\s*[:=]\s*["']?[^"',\s}]+["']?/gi, "$1=[REDACTED]").replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, "[REDACTED_JWT]");
}
function eh(e) {
  if (typeof e == "string") return Mr(e);
  if (Array.isArray(e)) return e.map(eh);
  if (e && typeof e == "object") {
    const t = {};
    for (const [r, n] of Object.entries(e)) t[r] = eh(n);
    return t;
  }
  return e;
}
function zO(e) {
  return eh(e);
}
function e2(e, t) {
  return {
    mcpMeta: {
      subkey: FO,
      source: HO,
      mcp_version: BO,
      identifier: Zd(e),
      scopedIdentifierHash: Z4(e),
      ...zO(t)
    }
  };
}
h();
function WO(e) {
  switch (e.type) {
    case "connected":
      return {
        type: "connected"
      };
    case "degraded":
      return {
        type: "degraded",
        reason: e.reason
      };
    case "disconnected":
      return {
        type: "disconnected"
      };
    case "error":
      return {
        type: "error",
        error: e.error,
        isRetryable: e.isRetryable
      };
    case "initializing":
      return {
        type: "initializing"
      };
    case "needsAuth":
      return {
        type: "needsAuth",
        authorizationUrl: e.authorizationUrl
      };
    default:
      return {
        type: "disconnected"
      };
  }
}
function GO(e, t, r) {
  const n = WO(e);
  return n.type === "connected" && t.type !== "connected" && t.type !== "dormant" && !r ? {
    type: "initializing"
  } : n;
}
o0(), su();
var t2 = "mcp_oauth_loopback_redirect",
  KO = 900 * 1e3,
  qO = 5e3,
  jO = 6e4,
  VO = 5 * 6e4,
  YO = 30 * 6e4;
function XO(e, t) {
  const r = _e(e),
    n = Zd(e),
    s = r === n ? t : t.replaceAll(r, n);
  return Mr(s);
}
function JO(e) {
  if (e instanceof Error) return {
    name: Mr(e.name),
    message: Mr(e.message),
    stack: e.stack ? Mr(e.stack) : void 0
  };
  if (typeof e == "string") return {
    message: Mr(e)
  };
}
function la({
  raw: e,
  minDelayMs: t,
  maxDelayMs: r
}) {
  return Math.max(t, Math.min(e, r));
}
function r2(e, t) {
  const r = la({
      raw: e.getMcpReconnectConfigValue("fastRetryBaseDelayMs", t) ?? qO,
      minDelayMs: 1e3,
      maxDelayMs: 36e5
    }),
    n = la({
      raw: e.getMcpReconnectConfigValue("fastRetryMaxDelayMs", t) ?? jO,
      minDelayMs: r,
      maxDelayMs: 36e5
    }),
    s = la({
      raw: e.getMcpReconnectConfigValue("periodicRetryBaseDelayMs", t) ?? VO,
      minDelayMs: 3e4,
      maxDelayMs: 36e5
    }),
    i = la({
      raw: e.getMcpReconnectConfigValue("periodicRetryMaxDelayMs", t) ?? YO,
      minDelayMs: s,
      maxDelayMs: 36e5
    });
  return {
    fastRetryBaseDelayMs: r,
    fastRetryMaxDelayMs: n,
    periodicRetryBaseDelayMs: s,
    periodicRetryMaxDelayMs: i
  };
}
function n2({
  attempt: e,
  baseDelayMs: t,
  maxDelayMs: r
}) {
  const n = Math.min(t * 2 ** e, r);
  return n <= t ? t : t + Math.random() * (n - t);
}
function ZO(e, t, r) {
  const n = r2(e, r);
  return n2({
    attempt: t,
    baseDelayMs: n.fastRetryBaseDelayMs,
    maxDelayMs: n.fastRetryMaxDelayMs
  });
}
function QO(e, t = 0, r) {
  const n = r2(e, r);
  return n2({
    attempt: t,
    baseDelayMs: n.periodicRetryBaseDelayMs,
    maxDelayMs: n.periodicRetryMaxDelayMs
  });
}
function eL(e, t, r) {
  const n = {
    identifier: t,
    serverInfo: r
  };
  return {
    backoff: {
      getBackoffDelay: s => ZO(e, s, n),
      getPeriodicRetryDelay: s => QO(e, s, n),
      getMaxAttempts: () => e.getFastRetryMaxAttempts(n),
      getMaxPeriodicCycles: () => e.getMaxPeriodicCycles(n),
      getStabilityThresholdMs: () => e.getStabilityThresholdMs(n),
      getMaxDegradedProbeFailures: () => e.getMaxDegradedProbeFailures(n)
    }
  };
}
function s2(e) {
  const t = e.projectPath;
  switch (e.transport.type) {
    case "stdio":
      return {
        type: "stdio",
        command: e.transport.command,
        args: e.transport.args ? [...e.transport.args] : void 0,
        env: e.transport.env ? {
          ...e.transport.env
        } : void 0,
        cwd: e.transport.cwd,
        projectPath: t
      };
    case "sse":
      return {
        type: "sse",
        serverUrl: e.transport.serverUrl,
        headers: e.transport.headers ? {
          ...e.transport.headers
        } : void 0,
        auth: e.transport.auth ? {
          ...e.transport.auth,
          scopes: e.transport.auth.scopes ? [...e.transport.auth.scopes] : void 0
        } : void 0,
        projectPath: t
      };
    case "streamableHttp":
      return {
        type: "streamableHttp",
        serverUrl: e.transport.serverUrl,
        headers: e.transport.headers ? {
          ...e.transport.headers
        } : void 0,
        auth: e.transport.auth ? {
          ...e.transport.auth,
          scopes: e.transport.auth.scopes ? [...e.transport.auth.scopes] : void 0
        } : void 0,
        projectPath: t
      };
    default:
      return e.transport;
  }
}
async function tL(e, t, r) {
  let n;
  const s = new Promise((i, o) => {
    n = setTimeout(() => o(new Error(r)), t);
  });
  try {
    return await Promise.race([e, s]);
  } finally {
    n !== void 0 && clearTimeout(n);
  }
}
function i2(e) {
  const t = e.host?.createHttpFetch({
    identifier: e.identifier,
    serverUrl: e.serverUrl
  });
  return t || (e.host?.fetch ? e.host.fetch : typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : void 0);
}
function rL(e) {
  const t = [e.outcomes.tools, e.outcomes.prompts, e.outcomes.resources];
  for (const r of t) if (r.kind === "failure" && r.authRelated) return r.message;
}
function nL(e) {
  const t = e.toLowerCase();
  return t.includes("unknown tool") || t.includes("tool not found") || t.includes("no such tool") || t.includes("method not found") || t.includes("-32601");
}