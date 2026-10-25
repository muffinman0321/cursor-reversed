function Xl(e) {
  if (so) return so;
  let t = "unknown";
  try {
    const n = to.join(e, "product.json");
    t = JSON.parse(I8.readFileSync(n, "utf8")).version || t;
  } catch (n) {
    ro().warn(`Failed to read Cursor version from product.json, using VSCode version as fallback: ${n instanceof Error ? n.message : String(n)}`);
  }
  const r = `${_s.platform()} ${_s.arch()}`;
  return so = `Cursor/${t} (${r})`, so;
}
function no(e, t) {
  const r = t;
  if (!r || r.length === 0) return e.split(" ").some(Xm) ? ro().warn("No workspace folders found, using current path for . expansion") : ro().debug("No workspace folders found; input has no expandable path segments"), e;
  const n = r[0].uri.fsPath,
    s = o => to.join(n, o.replace(/^\.(?:[\\/])?/, "")),
    i = e.split(" ");
  i[0].startsWith("~") ? i[0] = to.join(_s.homedir(), i[0].slice(1)) : io(i[0]) && (i[0] = s(i[0]));
  for (let o = 1; o < i.length; o++) i[o].startsWith("~") ? i[o] = to.join(_s.homedir(), i[o].slice(1)) : io(i[o]) && (i[o] = s(i[o]));
  return i.join(" ");
}
function Wm(e) {
  return Ta(e.serverUrl)?.rejectsCustomSchemeRedirects === !0 || e.restMcpProviderMetadata?.rejectsCustomSchemeRedirects === !0;
}
function Gm(e) {
  return e.hostedCallbackGate && !Wm(e) && Jl(e);
}
function Jl(e) {
  if (Wm(e)) return !0;
  if (e.config?.enabled === !1) return !1;
  const t = e.config?.denylist ?? [],
    r = wt(e.serverUrl);
  return !t.some(n => wt(n) === r);
}
function Km(e) {
  return Object.entries(e ?? {}).some(([t, r]) => t.toLowerCase() === "authorization" && r.trim().length > 0);
}
function qm(e, t, r) {
  if (!t.createHttpFetch) return;
  const n = t.createHttpFetch({
    identifier: e,
    serverUrl: r.serverUrl
  });
  if (!n) {
    fe(e).warn("Host returned no HTTP fetch for MCP server; falling back to default fetch", {
      serverUrl: r.serverUrl
    });
    return;
  }
  return n;
}
function jm(e, t) {
  if (e.cursorAuthHeaderValue === void 0 || e.cursorAuthOrigin === void 0) return t;
  const r = e.cursorAuthHeaderValue;
  return o8(() => r, e.cursorAuthOrigin, t ?? globalThis.fetch.bind(globalThis));
}
function $8(e) {
  return typeof e == "string" ? e : e.href;
}
function F8(e, t) {
  if (!e) return !1;
  try {
    const r = new URL(e),
      n = new URL(t);
    return r.origin === n.origin && r.pathname === n.pathname;
  } catch {
    return !1;
  }
}
function H8(e) {
  const t = e.statusText.trim(),
    r = t ? ` ${t}` : "",
    n = new Error(`HTTP ${e.status}${r} from MCP server while using configured Authorization header`);
  return n.name = "StaticAuthorizationHeaderUnauthorizedError", n;
}
function Zl(e, t, r) {
  return !e || !t ? e : async (...n) => {
    const s = await e(...n);
    return s.status === 401 && !t.firstError && F8($8(n[0]), r) && (t.firstError = H8(s)), s;
  };
}
function Vm(e) {
  return Km(e) ? {} : void 0;
}
function Ql(e, t, r, n, s, i = !1) {
  const o = t?.firstError;
  if (!(!o || r.hadAuthRequiredEvent)) return fe(e).error("OAuth fallback failed after MCP server returned 401 for configured Authorization header; surfacing original 401", n instanceof Error ? n : void 0, {
    transportType: s,
    fallback: i,
    oauthFallbackError: n instanceof Error ? n.message : String(n)
  }), {
    connectResult: {
      ok: !1,
      error: o.message,
      isRetryable: !1
    }
  };
}
async function eu(e) {
  const {
    identifier: t,
    authProvider: r,
    staticClientInfo: n,
    transportServerUrl: s
  } = e;
  if (!r || !n && !Um(s)) return !1;
  try {
    if (await r.tokens()) return !1;
  } catch (i) {
    return fe(t).warn(`Failed to read OAuth tokens after connect; skipping connect-phase auth for static-client server: ${i instanceof Error ? i.message : String(i)}`, {
      transportType: e.transportType
    }), !1;
  }
  try {
    const i = r.getOAuthHttpFetch?.();
    return (await P8(r, {
      serverUrl: s,
      ...(i ? {
        fetchFn: i
      } : {})
    })) === "REDIRECT" ? (fe(t).info("Server connected without stored tokens; interactive OAuth required", {
      transportType: e.transportType
    }), !0) : !1;
  } catch (i) {
    return fe(t).warn(`Connect-phase OAuth for static-client server failed; keeping unauthenticated connection: ${i instanceof Error ? i.message : String(i)}`, {
      transportType: e.transportType
    }), !1;
  }
}
async function mt(e, t, r, n, s) {
  let i = !1;
  try {
    i = !!(await e.tokens())?.refresh_token;
  } catch (c) {
    ro().warn(`Failed to snapshot OAuth tokens while building needsAuth result: ${c instanceof Error ? c.message : String(c)}`);
  }
  const o = t.authorizationUrl ?? r,
    a = e.getOAuthRefreshDiagnosticsForLog?.();
  return {
    ok: !1,
    needsAuth: !0,
    authorizationUrl: o,
    transport: n,
    refreshTokenPresent: i,
    hadAuthRequiredEvent: t.hadAuthRequiredEvent,
    needsAuthReason: s,
    oauthRefreshDiagnostics: a
  };
}
async function tu(e, t, r, n, s, i, o) {
  try {
    return t.type === "streamableHttp" ? await B8(e, t, r, n, s, i, o?.allowDeprecatedSseFallback ?? !0) : t.type === "stdio" ? await G8(e, t, r, n) : t.type === "sse" ? await W8(e, t, r, n, s) : {
      connectResult: {
        ok: !1,
        error: `Unknown server type: ${t.type}`,
        isRetryable: !1
      }
    };
  } finally {
    s.markConnectPhaseComplete();
  }
}
async function B8(e, t, r, n, s, i, o = !0) {
  const a = {
      identifier: n.getMcpPolicyTargetIdentifier?.(e) ?? e,
      serverUrl: t.serverUrl
    },
    c = Aa(a),
    {
      transportServerUrl: l,
      canonicalServerUrl: u
    } = Ih(t.serverUrl),
    {
      authProvider: d,
      staticClientInfo: f
    } = await Ym({
      identifier: e,
      serverInfo: t,
      host: n,
      authEventSink: s,
      canonicalServerUrl: u,
      transportServerUrl: l,
      suppressOAuth: c
    }),
    p = Qi({
      identifier: e,
      host: n,
      serverUrl: u
    }),
    g = Vm(t.headers),
    _ = Nl(l, t.headers),
    m = _.headers,
    v = jm(_, qm(e, n, t)),
    A = E8(a, () => n.executeCommand("mcp.cursorAccessToken", {
      serverIdentifier: e,
      serverUrl: t.serverUrl
    }), v ?? n.fetch ?? globalThis.fetch.bind(globalThis));
  if (d && f && d.saveClientInformation) try {
    await d.saveClientInformation({
      ...f,
      redirect_uris: d.clientMetadata.redirect_uris,
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"]
    });
  } catch (b) {
    fe(e).warn(`Failed to persist static OAuth client information: ${b instanceof Error ? b.message : String(b)}`);
  }
  const y = new L8(new URL(l), {
    ...(d ? {
      authProvider: d
    } : {}),
    ...(i ? {
      sessionId: i.sessionId
    } : {}),
    requestInit: {
      headers: {
        "User-Agent": Xl(n.getAppRoot()),
        ...(m ?? {})
      }
    },
    fetch: Zl(fs(n, "streamableHttp", p, A), g, l)
  });
  i?.protocolVersion && y.setProtocolVersion(i.protocolVersion);
  try {
    return await r.connect(y), (await eu({
      identifier: e,
      authProvider: d,
      staticClientInfo: f,
      transportServerUrl: l,
      transportType: "streamableHttp"
    })) ? {
      connectResult: await mt(d, s.getConnectPhaseAuthRequiredEvidence(), l, y, "connect_unauthenticated_static_client")
    } : {
      connectResult: {
        ok: !0,
        client: r,
        transport: y,
        actualType: "streamableHttp"
      }
    };
  } catch (b) {
    if (i && b instanceof Error && b.message.includes("Server already initialized")) return fe(e).warn('Streamable HTTP reconnect hit "Server already initialized"; lifecycle will retry with a fresh initialize (no cached session id)', {
      transportType: "streamableHttp",
      sessionReuse: !0
    }), {
      connectResult: {
        ok: !1,
        error: b.message,
        isRetryable: !0,
        sessionReuseRequired: !0,
        reconnectSession: i
      }
    };
    if (i && At(b instanceof Error ? b : new Error(String(b))) === 404) return fe(e).warn("Streamable HTTP reconnect: HTTP 404 with Mcp-Session-Id \u2014 session invalid/expired per MCP spec; not falling back to SSE", {
      transportType: "streamableHttp"
    }), {
      connectResult: {
        ok: !1,
        error: b instanceof Error ? b.message : String(b),
        isRetryable: !0
      }
    };
    const S = s.getConnectPhaseAuthRequiredEvidence();
    if (S.hadAuthRequiredEvent && d) {
      if (jl(b, "streamableHttp", d)) {
        const F = b instanceof Error ? b : new Error(String(b));
        return fe(e).info("Connect failed after auth_required with retryable OAuth/transport error; returning retryable failure (streamableHttp)", {
          transportType: "streamableHttp"
        }), {
          connectResult: {
            ok: !1,
            error: F.message,
            isRetryable: !0
          }
        };
      }
      return fe(e).info("Connect failed after auth_required; returning needsAuth (streamableHttp)", {
        transportType: "streamableHttp"
      }), {
        connectResult: await mt(d, S, l, y, "connect_auth_error")
      };
    }
    const I = Ql(e, g, S, b, "streamableHttp");
    if (I) return I;
    if (Qt(b) && d) return fe(e).error(`Auth-related error connecting to streamableHttp server: ${b instanceof Error ? b.message : String(b)}`, b instanceof Error ? b : void 0, {
      transportType: "streamableHttp"
    }), {
      connectResult: await mt(d, S, l, y, "connect_auth_error")
    };
    if (K8(b) && d) return fe(e).error(`OAuth config error connecting to streamableHttp server: ${b instanceof Error ? b.message : String(b)}`, b instanceof Error ? b : void 0, {
      transportType: "streamableHttp",
      retryable: !1
    }), {
      connectResult: await mt(d, S, l, y, "oauth_config_error")
    };
    if (c8(b)) {
      if (!o || c) {
        const F = Ul(b),
          H = !F;
        return fe(e).warn(F ? "Streamable HTTP connect failed with ECONNREFUSED; skipping deprecated SSE fallback and surfacing non-retryable failure" : "Known streamable HTTP server returned a backwards-compatibility status; skipping deprecated SSE fallback and retrying streamable HTTP", {
          transportType: "streamableHttp",
          retryable: H
        }), {
          connectResult: {
            ok: !1,
            error: b instanceof Error ? b.message : String(b),
            isRetryable: H
          }
        };
      }
      return fe(e).warn(`Error connecting to streamableHttp server, falling back to SSE: ${b instanceof Error ? b.message : String(b)}`, {
        transportType: "streamableHttp",
        fallback: "sse"
      }), z8(e, t, r, d, f, n, s, l, p, g, i, b, v);
    }
    const P = b instanceof Error ? b : new Error(String(b)),
      M = qe(P, "streamableHttp").retryable || ru(b);
    return fe(e).warn(`Transient error connecting to streamableHttp server: ${P.message}`, {
      transportType: "streamableHttp",
      retryable: M
    }), {
      connectResult: {
        ok: !1,
        error: P.message,
        isRetryable: M
      }
    };
  }
}
async function z8(e, t, r, n, s, i, o, a, c, l, u, d, f) {
  if (u) return fe(e).warn("Streamable HTTP reconnect using existing session ID failed; skipping SSE fallback", {
    transportType: "streamableHttp",
    sessionReuse: !0
  }), {
    connectResult: {
      ok: !1,
      error: d instanceof Error ? d.message : "Existing streamable HTTP session reconnect failed",
      isRetryable: !0
    }
  };
  let p;
  const {
    headers: g
  } = Nl(a, t.headers);
  try {
    return p = new Bm(new URL(a), {
      ...(n ? {
        authProvider: n
      } : {}),
      requestInit: {
        headers: {
          "User-Agent": Xl(i.getAppRoot()),
          ...(g ?? {})
        }
      },
      fetch: Zl(fs(i, "sse", c, f), l, a)
    }), await r.connect(p), (await eu({
      identifier: e,
      authProvider: n,
      staticClientInfo: s,
      transportServerUrl: a,
      transportType: "sse"
    })) ? {
      connectResult: await mt(n, o.getConnectPhaseAuthRequiredEvidence(), a, p, "connect_unauthenticated_static_client")
    } : {
      connectResult: {
        ok: !0,
        client: r,
        transport: p,
        actualType: "sse"
      }
    };
  } catch (_) {
    const m = o.getConnectPhaseAuthRequiredEvidence();
    if (m.hadAuthRequiredEvent && n) {
      if (jl(_, "sse", n)) {
        const b = _ instanceof Error ? _ : new Error(String(_));
        return fe(e).info("SSE fallback failed after auth_required with retryable OAuth/transport error; returning retryable failure", {
          transportType: "sse",
          fallback: !0
        }), {
          connectResult: {
            ok: !1,
            error: b.message,
            isRetryable: !0
          }
        };
      }
      return fe(e).info("SSE fallback failed after auth_required; returning needsAuth", {
        transportType: "sse",
        fallback: !0
      }), {
        connectResult: await mt(n, m, a, p, "sse_fallback_auth_error")
      };
    }
    const v = Ql(e, l, m, _, "sse", !0);
    if (v) return v;
    if (p && Qt(_) && n) return fe(e).warn("Auth-related error connecting to SSE server (fallback)"), {
      connectResult: await mt(n, m, a, p, "sse_fallback_auth_error")
    };
    r.close();
    const A = _ instanceof Error ? _ : new Error(String(_)),
      y = Ul(A) ? !1 : qe(A, "sse").retryable || ru(A);
    return fe(e).error(`Error connecting to SSE server after fallback: ${A.message}`, A, {
      transportType: "sse",
      fallback: !0,
      retryable: y
    }), {
      connectResult: {
        ok: !1,
        error: A.message,
        isRetryable: y
      }
    };
  }
}
async function W8(e, t, r, n, s) {
  const {
      transportServerUrl: i,
      canonicalServerUrl: o
    } = Ih(t.serverUrl),
    {
      authProvider: a,
      staticClientInfo: c
    } = await Ym({
      identifier: e,
      serverInfo: t,
      host: n,
      authEventSink: s,
      canonicalServerUrl: o,
      transportServerUrl: i
    }),
    l = Qi({
      identifier: e,
      host: n,
      serverUrl: o
    }),
    u = Vm(t.headers),
    d = Nl(i, t.headers),
    f = d.headers,
    p = jm(d, qm(e, n, t)),
    g = new Bm(new URL(i), {
      ...(a ? {
        authProvider: a
      } : {}),
      requestInit: {
        headers: {
          "User-Agent": Xl(n.getAppRoot()),
          ...(f ?? {})
        }
      },
      fetch: Zl(fs(n, "sse", l, p), u, i)
    });
  try {
    return await r.connect(g), (await eu({
      identifier: e,
      authProvider: a,
      staticClientInfo: c,
      transportServerUrl: i,
      transportType: "sse"
    })) ? {
      connectResult: await mt(a, s.getConnectPhaseAuthRequiredEvidence(), i, g, "connect_unauthenticated_static_client")
    } : {
      connectResult: {
        ok: !0,
        client: r,
        transport: g,
        actualType: "sse"
      }
    };
  } catch (_) {
    const m = s.getConnectPhaseAuthRequiredEvidence();
    if (m.hadAuthRequiredEvent && a) {
      if (jl(_, "sse", a)) {
        const y = _ instanceof Error ? _ : new Error(String(_));
        return fe(e).info("Connect failed after auth_required with retryable OAuth/transport error; returning retryable failure (sse)", {
          transportType: "sse"
        }), {
          connectResult: {
            ok: !1,
            error: y.message,
            isRetryable: !0
          }
        };
      }
      return {
        connectResult: await mt(a, m, i, g, "connect_auth_error")
      };
    }
    const v = _ instanceof Error ? _ : new Error(String(_)),
      A = Ql(e, u, m, v, "sse");
    return A || (Qt(_) && a ? {
      connectResult: await mt(a, m, i, g, "connect_auth_error")
    } : (r.close(), {
      connectResult: {
        ok: !1,
        error: v.message,
        isRetryable: qe(v, "sse").retryable || ru(v)
      }
    }));
  }
}
async function G8(e, t, r, n) {
  const s = n.getWorkspaceFolders(),
    i = {
      WORKSPACE_FOLDER_PATHS: s?.map(A => A.uri.fsPath).join(",") ?? "",
      npm_config_yes: "true",
      NPM_CONFIG_YES: "true"
    },
    o = no(t.command, s);
  let a, c;
  if (t.args && t.args.length > 0) a = o, c = t.args.map(A => no(A, s));else {
    const A = o.split(" ");
    a = A[0], c = A.slice(1);
  }
  const l = n.getSpawnEnv();
  let u = _s.homedir();
  if (t.cwd) u = no(t.cwd, s);else if (t.projectPath) {
    const A = t.projectPath.split("-").slice(1).join("-"),
      y = s?.find(b => A && b.uri.fsPath.endsWith(A));
    y && (u = y.uri.fsPath);
  }
  const d = {
      ...l,
      ...i,
      ...t.env
    },
    f = await n.getMcpNetworkControlsConfig?.({
      command: [t.command, ...(t.args ?? [])].join(" ")
    });
  U8(e, f);
  const p = xh(f);
  let g;
  if (p !== void 0) {
    const {
        SandboxUnsupportedError: A,
        spawnInSandbox: y
      } = await Promise.resolve().then(() => (cs(), as)),
      b = await Y9(p, u);
    fe(e).info(`MCP stdio sandbox spawn configured: mcpNetworkMode=${p.mcpNetworkMode ?? "unset"}, policyType=${b.type}`), g = (S, I, P) => {
      try {
        return y(S, I, P, b);
      } catch (M) {
        throw M instanceof A ? new Sl(e, M) : M;
      }
    };
  }
  const _ = new O8({
      cwd: u,
      command: a,
      args: c,
      env: d,
      stderr: "pipe",
      ...(g ? {
        spawn: g
      } : {})
    }),
    m = x8(_);
  let v = "";
  _.stderr?.on("data", A => {
    const y = A.toString();
    if (fe(e).error(`${y}`, void 0, void 0, {
      localOnly: !0
    }), v.length < Fa) {
      const b = Fa - v.length;
      v += y.slice(0, b);
    }
  });
  try {
    return await r.connect(_), {
      connectResult: {
        ok: !0,
        client: r,
        transport: _,
        actualType: "stdio"
      }
    };
  } catch (A) {
    try {
      await m.waitForClose();
    } catch (S) {
      fe(e).debug(`Error waiting for failed stdio transport to exit: ${S instanceof Error ? S.message : String(S)}`);
    }
    if (A instanceof Sl) {
      const {
          getLastSandboxFailureReason: S
        } = await Promise.resolve().then(() => (cs(), as)),
        I = S(),
        P = zm(I);
      return fe(e).error(`MCP stdio sandbox unavailable: ${A.message}${P ? `; sandboxFailureReasonClass=${P}` : ""}`, void 0, {
        event: "mcp_stdio_sandbox_unavailable",
        sandboxFailureReasonClass: P,
        mcpNetworkMode: p?.mcpNetworkMode
      }), {
        connectResult: {
          ok: !1,
          error: A.message,
          isRetryable: !1
        }
      };
    }
    if (p !== void 0) {
      const {
          getLastSandboxFailureReason: S
        } = await Promise.resolve().then(() => (cs(), as)),
        I = zm(S());
      fe(e).warn(`MCP stdio sandboxed connect failed: ${A.message}${I ? `; sandboxFailureReasonClass=${I}` : ""}`, {
        event: "mcp_stdio_sandbox_connect_failed",
        sandboxFailureReasonClass: I,
        stderrCaptured: v.length > 0,
        mcpNetworkMode: p.mcpNetworkMode
      });
    }
    const y = M8(e, t),
      b = XS(A, v, y, a, c);
    return {
      connectResult: {
        ok: !1,
        error: A.message,
        isRetryable: b
      }
    };
  }
}
async function Ym(e) {
  return e.suppressOAuth ? {} : Km(e.serverInfo.headers) ? {} : pm()(e);
}
function K8(e) {
  if (!(e instanceof Error)) return !1;
  const t = e.message;
  return t.includes("Redirect URI is not valid") || t.includes("redirect_uri_mismatch") || t.includes("Invalid redirect URI");
}
function ru(e) {
  if (e instanceof Error) {
    const t = At(e);
    if (t !== void 0) return t >= 500 && t < 600;
  }
  return !1;
}
var so,
  io,
  Xm,
  nu,
  su = k({
    "transport-factory.ts"() {
      h(), Be(), ot(), ln(), zr(), Fm(), un(), Vg(), Jg(), Zg(), Qe(), A8(), _r(), wm(), Em(), T8(), Bl(), xl(), io = e => e.startsWith("./") || e.startsWith(".\\") || e === ".", Xm = e => e.startsWith("~") || io(e), nu = "mcp_oauth_hosted_loopback_callback";
    }
  });
import { Client as q8 } from "@modelcontextprotocol/sdk/client/index.js";
import { ElicitRequestSchema as j8, ListRootsRequestSchema as V8, PromptListChangedNotificationSchema as Y8, ResourceListChangedNotificationSchema as X8, ResourceUpdatedNotificationSchema as J8, ToolListChangedNotificationSchema as Z8 } from "@modelcontextprotocol/sdk/types.js";
function X(e) {
  return Br(e);
}
function oo(e, t) {
  return new Promise((r, n) => {
    const s = setTimeout(() => n(new Error(`Health probe timed out after ${t}ms`)), t);
    e.then(i => {
      clearTimeout(s), r(i);
    }, i => {
      clearTimeout(s), n(i);
    });
  });
}
function Q8(e) {
  if (!(e instanceof Error)) return !1;
  const t = At(e);
  return t === 429 || t === 503;
}
function Jm(e) {
  return e.type === "failed" && e.exhausted ? "conn=failed(exhausted)" : `conn=${e.type}`;
}