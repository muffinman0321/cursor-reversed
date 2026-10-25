var Df,
  Nf = k({
    "oauth-log-events.ts"() {
      "use strict";

      h(), Gt(), Ga(), Df = {
        mcp_oauth_callback_completion: "MCP OAuth callback exchange completed",
        mcp_oauth_token_save: "MCP OAuth tokens persisted",
        mcp_oauth_token_client_binding_mismatch: "MCP OAuth token client binding mismatch",
        mcp_oauth_tokens_returned: "MCP OAuth tokens returned to SDK",
        mcp_oauth_refresh_prepare: "MCP OAuth refresh prepared",
        mcp_oauth_refresh_error: "MCP OAuth refresh error",
        mcp_oauth_refresh_result: "MCP OAuth refresh result",
        mcp_oauth_refresh_lease_acquired: "MCP OAuth refresh lock acquired",
        mcp_oauth_refresh_lease_waiting: "MCP OAuth refresh lock held by sibling",
        mcp_oauth_refresh_lease_wait_complete: "MCP OAuth refresh lock released by sibling",
        mcp_oauth_refresh_lease_released: "MCP OAuth refresh lock released",
        mcp_oauth_refresh_lease_heartbeat_renewed: "MCP OAuth refresh lock heartbeat renewed",
        mcp_oauth_refresh_lease_heartbeat_lost: "MCP OAuth refresh lock heartbeat lost",
        mcp_oauth_sibling_refresh_detected: "MCP OAuth sibling already refreshed",
        mcp_oauth_invalidate_credentials_skipped: "MCP OAuth invalidate skipped \u2014 preserving tokens",
        mcp_oauth_sdk_refresh_catch_branch: "MCP OAuth SDK refresh catch branch",
        mcp_oauth_invalidate_credentials: "MCP OAuth credentials invalidated",
        mcp_oauth_credentials_cleared: "MCP OAuth credentials cleared (local housekeeping)",
        mcp_oauth_redirect: "MCP OAuth redirect"
      };
    }
  });
import { createHash as l5 } from "crypto";
function Gn(e) {
  if (e) return l5("sha256").update(e).digest("hex").slice(0, 12);
}
function u5(e) {
  const t = e.message?.toLowerCase(),
    r = e.code?.toLowerCase();
  if (t?.includes("timed out") || t?.includes("timeout") || t?.includes("etimedout") || r === "etimedout") return "timeout";
  if (t?.includes("enotfound") || t?.includes("eai_again") || t?.includes("dns") || r === "enotfound" || r === "eai_again") return "dns";
  if (t?.includes("certificate") || t?.includes("tls") || t?.includes("ssl")) return "tls";
  if (t?.includes("econnreset") || t?.includes("connection reset") || r === "econnreset") return "connection_reset";
  if (t?.includes("econnrefused") || t?.includes("connection refused") || r === "econnrefused") return "connection_refused";
}
function Kt(e, t) {
  let r = e;
  for (const n of t) {
    if (typeof r != "object" || r === null || !(n in r)) return;
    r = r[n];
  }
  return r;
}
function Uf(e, t) {
  for (const r of t) if (typeof Kt(e, r.split(".")) == "string") return Kt(e, r.split("."));
}
function $f(e) {
  if (!e || typeof e != "object") return;
  const t = e.errorCode;
  return typeof t == "string" ? t : void 0;
}
function d5(e, t) {
  for (const r of t) {
    const n = Kt(e, r.split("."));
    if (typeof n == "number" && Number.isFinite(n)) return n;
  }
}
function Ff(e) {
  if (!e) return;
  const t = e.match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
    r = t?.[1] ?? t?.[2] ?? t?.[3];
  if (!r) return;
  const n = Number.parseInt(r, 10);
  return Number.isNaN(n) ? void 0 : n;
}
function Ka(e) {
  if (e instanceof Error) {
    const t = e.message;
    return t && t !== e.name ? Kr(t) : void 0;
  }
  if (e != null) {
    const t = String(e);
    return t ? Kr(t) : void 0;
  }
}
function Hf(e) {
  if (!(!e || typeof e != "object")) return e.cause;
}
function h5(e, t = 4) {
  const r = [];
  let n = e;
  for (let s = 0; s < t && n != null; s++) {
    if (n instanceof Error) {
      const i = Ka(n);
      r.push(i ? `${n.name}: ${i}` : n.name), n = Hf(n);
      continue;
    }
    r.push(Kr(String(n)));
    break;
  }
  return r.length > 1 ? r.join(" > ") : void 0;
}
function f5(e) {
  const t = e.toLowerCase();
  return t === "code" || t === "authorization" || t.includes("token") || t.includes("secret") || t.includes("password") || t.includes("assertion") || t.includes("verifier") || t.includes("challenge") || zf.test(t);
}
function qa(e) {
  return e.replace(/(authorization[^:=\r\n]{0,32}[:=]\s*["']?)(?:[A-Za-z][\w.~+/-]*[ \t]+)?[^"',\s&}]+/gi, `$1${Kn}`).replace(/((?:access_token|refresh_token|id_token|client_secret|code|password|assertion|token|secret)[^:=\r\n]{0,32}[:=]\s*["']?)([^"',\s&}]+)/gi, `$1${Kn}`).replace(/(\bBearer\s+)([A-Za-z0-9\-._~+/]+=*)/gi, `$1${Kn}`);
}
function ja(e, t = 256) {
  return e.length > t ? `${e.slice(0, Math.max(0, t - 3))}...` : e;
}
function Kr(e, t) {
  return ja(qa(e), t?.maxLength);
}
function p5(e) {
  return Bf(e);
}
function Bf(e) {
  if (typeof e == "string") return ja(qa(e));
  if (e !== void 0) try {
    const t = JSON.stringify(e, (r, n) => r && f5(r) ? Kn : typeof n == "string" ? qa(n) : n);
    return t ? ja(t) : void 0;
  } catch {
    return;
  }
}
function g5(e) {
  if (!e || typeof e != "object") return;
  const t = [e.response, e.cause?.response];
  for (const r of t) if (r && typeof r == "object" && "status" in r && typeof r.status == "number" && "headers" in r && typeof r.headers?.get == "function") return r;
}
function Va(e) {
  const t = Hf(e),
    r = e instanceof Error ? e.name : e != null ? typeof e : void 0,
    n = t instanceof Error ? t.name : void 0,
    s = Ka(t),
    i = Ka(e) ?? s,
    o = Uf(e, ["code", "cause.code"]),
    a = $f(e) ?? $f(t) ?? Uf(e, ["errorCode", "error", "cause.errorCode", "cause.error", "body.error", "response.body.error"]),
    c = d5(e, ["status", "statusCode", "response.status", "response.statusCode", "cause.status", "cause.statusCode", "cause.response.status", "cause.response.statusCode"]) ?? Ff(i) ?? Ff(s),
    l = Bf(Kt(e, ["response", "body"]) ?? Kt(e, ["body"]) ?? Kt(e, ["data"]) ?? Kt(e, ["cause", "body"]) ?? Kt(e, ["cause", "response", "body"])),
    u = u5({
      message: i,
      code: o
    }),
    d = a ? "oauth_error" : u ? "auth_transport_error" : i ? "generic_error" : void 0;
  return Ba({
    errorName: r,
    errorMessage: i,
    errorType: e != null ? typeof e : void 0,
    httpStatus: c,
    oauthErrorCode: a,
    errorResponseSummary: l,
    networkClassification: u,
    causeName: n,
    causeMessage: s,
    causeChain: h5(e),
    sdkErrorKind: d
  });
}
var Kn,
  zf,
  Ya = k({
    "oauth-logging.ts"() {
      "use strict";

      h(), Gt(), Gt(), Nf(), Kn = "[REDACTED]", zf = /(^|_|-)(token|secret|password|assertion|authorization|verifier|challenge|code)(_|-|$)/i;
    }
  });
function Wf(e) {
  return typeof e == "object" && e !== null && "url" in e && typeof e.url == "string";
}
function Gf(e) {
  return typeof e == "string" ? e : e instanceof URL ? e.toString() : e.url;
}
function _5(e, t) {
  const r = new Headers(Wf(e) ? e.headers : void 0);
  return new Headers(t?.headers).forEach((s, i) => {
    r.set(i, s);
  }), r;
}
function Kf(e) {
  const t = [];
  return e.forEach((r, n) => {
    t.push(n);
  }), t.sort();
}
function Rt(e) {
  if (e === null) return null;
  const t = Number.parseInt(e, 10);
  return Number.isNaN(t) ? null : t;
}
function m5(e, t) {
  if (e == null) return {
    kind: "none",
    bytes: 0,
    contentLength: Rt(t.get("content-length"))
  };
  if (typeof e == "string") {
    const r = new TextEncoder().encode(e).length;
    return {
      kind: "text",
      bytes: r,
      contentLength: Rt(t.get("content-length")) ?? r
    };
  }
  if (e instanceof URLSearchParams) {
    const r = e.toString(),
      n = new TextEncoder().encode(r).length;
    return {
      kind: "text",
      bytes: n,
      contentLength: Rt(t.get("content-length")) ?? n
    };
  }
  return e instanceof Blob ? {
    kind: "blob",
    bytes: e.size,
    contentLength: Rt(t.get("content-length")) ?? e.size
  } : e instanceof ArrayBuffer ? {
    kind: "binary",
    bytes: e.byteLength,
    contentLength: Rt(t.get("content-length")) ?? e.byteLength
  } : ArrayBuffer.isView(e) ? {
    kind: "binary",
    bytes: e.byteLength,
    contentLength: Rt(t.get("content-length")) ?? e.byteLength
  } : typeof e == "object" && e !== null && ("getReader" in e || Symbol.asyncIterator in e) ? {
    kind: "stream",
    bytes: null,
    contentLength: Rt(t.get("content-length"))
  } : {
    kind: "unknown",
    bytes: null,
    contentLength: Rt(t.get("content-length"))
  };
}
function v5(e, t) {
  for (const r of e.split("&")) {
    const n = r.indexOf("="),
      s = n >= 0 ? r.slice(0, n) : r;
    let i;
    try {
      i = decodeURIComponent(s.replaceAll("+", " "));
    } catch {
      return;
    }
    if (i !== t) continue;
    const o = n >= 0 ? r.slice(n + 1) : "";
    try {
      return decodeURIComponent(o.replaceAll("+", " "));
    } catch {
      return;
    }
  }
}
function y5(e) {
  switch (e) {
    case "authorization_code":
    case "refresh_token":
    case "client_credentials":
    case "urn:ietf:params:oauth:grant-type:jwt-bearer":
    case "urn:ietf:params:oauth:grant-type:token-exchange":
      return e;
    default:
      return "other";
  }
}
function Xa(e, t) {
  if (e === null || !e.toLowerCase().startsWith("application/x-www-form-urlencoded")) return;
  const r = typeof t == "string" ? v5(t, "grant_type") : t instanceof URLSearchParams ? t.get("grant_type") ?? void 0 : void 0;
  return r ? y5(r) : void 0;
}
function S5(e) {
  if (!e) return null;
  const t = e.trim().split(/\s+/, 1)[0] ?? "";
  return Qf.get(t.toLowerCase()) ?? "unrecognized";
}
function Ja(e) {
  const {
      input: t,
      init: r
    } = e,
    n = Gf(t),
    s = Wn(n),
    i = _5(t, r),
    o = Kf(i),
    a = i.get("content-type"),
    c = Gn(i.get("mcp-session-id") ?? void 0),
    l = S5(i.get("authorization"));
  return {
    method: (r?.method ?? (Wf(t) ? t.method : void 0) ?? "GET").toUpperCase(),
    url: s,
    headers: {
      names: o,
      count: o.length
    },
    contentType: a,
    body: m5(r?.body, i),
    sessionIdHash: c ?? null,
    authorizationScheme: l
  };
}
function qf(e, t) {
  const r = Kf(e.headers),
    n = Rt(e.headers.get("content-length"));
  return {
    status: e.status,
    ok: e.ok,
    headers: {
      names: r,
      count: r.length
    },
    contentType: e.headers.get("content-type"),
    body: {
      kind: e.body === null ? "none" : "stream",
      bytes: e.body === null ? 0 : n,
      contentLength: n,
      ...(t !== void 0 ? {
        errorSummary: t
      } : {})
    },
    sessionIdHash: Gn(e.headers.get("mcp-session-id") ?? void 0) ?? null,
    wwwAuthenticateHash: Gn(e.headers.get("www-authenticate") ?? void 0) ?? null,
    mcpProtocolVersion: e.headers.get("mcp-protocol-version") ?? null,
    requestId: e.headers.get("x-request-id") ?? null,
    retryAfter: jf(e.headers, "retry-after"),
    slackRateLimitType: jf(e.headers, "x-slack-ratelimit-type")
  };
}
function jf(e, t) {
  return e.get(t)?.slice(0, ep) ?? null;
}
function b5(e) {
  const t = {};
  return e.errorName !== void 0 && (t.name = e.errorName), e.errorMessage !== void 0 && (t.message = e.errorMessage), e.errorType !== void 0 && (t.type = e.errorType), e.oauthErrorCode !== void 0 && (t.oauthErrorCode = e.oauthErrorCode), e.errorResponseSummary !== void 0 && (t.responseSummary = e.errorResponseSummary), e.networkClassification !== void 0 && (t.networkClassification = e.networkClassification), e.sdkErrorKind !== void 0 && (t.sdkErrorKind = e.sdkErrorKind), t;
}
function w5(e) {
  const {
      input: t,
      init: r,
      response: n,
      durationMs: s,
      metadata: i,
      responseErrorSummary: o,
      oauthTokenErrorBodySummary: a
    } = e,
    c = Ja({
      input: t,
      init: r
    }),
    l = Xa(c.contentType, r?.body);
  return {
    event: "mcp_http_exchange",
    outcome: n.ok ? "success" : "http_error",
    durationMs: s,
    cursorMcp: {
      transport: {
        ...i,
        request: c,
        response: qf(n, o),
        ...(l !== void 0 ? {
          oauth: {
            grantType: l
          }
        } : {}),
        ...(a !== void 0 ? {
          oauthTokenErrorBodySummary: a
        } : {})
      }
    }
  };
}
function Vf(e, t) {
  const r = Ja({
    input: e,
    init: t
  });
  if (Xa(r.contentType, t?.body) !== void 0) return !0;
  const n = r.url.path?.toLowerCase() ?? "";
  return n.endsWith("/token") || n.includes("/oauth/token") || n.includes("/connect/token");
}
async function Yf(e, t) {
  try {
    const r = await e.clone().text();
    return r.length > t ? r.slice(0, t) : r;
  } catch {
    return;
  }
}
function E5(e) {
  const t = Wn(Gf(e.input)).path;
  if (!P5(t)) return Kr(e.rawText, {
    maxLength: qr
  });
  try {
    const r = JSON.parse(e.rawText);
    return typeof r == "object" && r !== null ? O5(r) : void 0;
  } catch {
    return;
  }
}
async function A5(e) {
  if (!Vf(e.input, e.init)) return;
  const t = await Yf(e.response, qr);
  if (t !== void 0) try {
    return p5(JSON.parse(t));
  } catch {
    return Kr(t, {
      maxLength: qr
    });
  }
}
async function Xf(e) {
  const t = await L5(e.input, e.response),
    r = t === void 0 ? await A5({
      input: e.input,
      response: e.response,
      init: e.init
    }) : void 0;
  return {
    responseErrorSummary: t,
    oauthTokenErrorBodySummary: r
  };
}
function R5(e) {
  const {
      input: t,
      init: r,
      error: n,
      durationMs: s,
      metadata: i,
      responseFromError: o,
      responseErrorSummary: a,
      oauthTokenErrorBodySummary: c
    } = e,
    l = Va(n),
    u = Ja({
      input: t,
      init: r
    }),
    d = Xa(u.contentType, r?.body),
    f = o !== void 0 ? qf(o, a) : {
      status: l.httpStatus ?? null,
      ok: null,
      headers: {
        names: [],
        count: 0
      },
      contentType: null,
      body: {
        kind: "none",
        bytes: null,
        contentLength: null,
        ...(a !== void 0 ? {
          errorSummary: a
        } : {})
      },
      requestId: null,
      sessionIdHash: null,
      wwwAuthenticateHash: null,
      mcpProtocolVersion: null,
      retryAfter: null,
      slackRateLimitType: null
    };
  return {
    event: "mcp_http_exchange",
    outcome: "error",
    durationMs: s,
    cursorMcp: {
      transport: {
        ...i,
        request: u,
        response: f,
        ...(d !== void 0 ? {
          oauth: {
            grantType: d
          }
        } : {}),
        ...(c !== void 0 ? {
          oauthTokenErrorBodySummary: c
        } : {}),
        error: b5(l)
      }
    }
  };
}
function T5(e) {
  const {
      logger: t,
      response: r
    } = e,
    n = w5(e);
  r.ok ? t.info?.("MCP HTTP exchange completed", n) : k5({
    response: r,
    request: n.cursorMcp.transport.request,
    input: e.input,
    init: e.init
  }) ? t.debug?.("MCP HTTP exchange completed", n) : t.warn?.("MCP HTTP exchange completed", n);
}
function k5(e) {
  return e.response.status === 401 && e.request.authorizationScheme === null && e.response.headers.has("www-authenticate") && !Vf(e.input, e.init);
}
function I5(e) {
  const {
    logger: t
  } = e;
  t.warn?.("MCP HTTP exchange failed", R5(e));
}
function P5(e) {
  return e === "/mcp" || e?.endsWith("/mcp") === !0;
}
function O5(e) {
  const t = e.error;
  if (typeof t == "string") return JSON.stringify({
    error: t
  });
  if (typeof t != "object" || t === null) return;
  const r = t,
    n = typeof r.code == "number" || typeof r.code == "string" ? r.code : void 0,
    s = typeof r.message == "string" ? Kr(r.message, {
      maxLength: qr
    }) : void 0;
  if (!(n === void 0 && s === void 0)) return JSON.stringify({
    ...(n !== void 0 ? {
      code: n
    } : {}),
    ...(s !== void 0 ? {
      message: s
    } : {})
  });
}
async function L5(e, t) {
  try {
    if (t.ok) return;
    const r = t.headers.get("content-type")?.toLowerCase() ?? "";
    if (!r.includes("json") && !r.includes("text")) return;
    const n = await Yf(t, qr);
    return n === void 0 ? void 0 : E5({
      input: e,
      rawText: n
    });
  } catch {
    return;
  }
}
function Jf(e, t, r) {
  try {
    e();
  } catch {
    t.warn?.("MCP HTTP exchange logging failed", {
      event: "mcp_http_exchange_logging_failure",
      phase: r
    });
  }
}
function C5(e) {
  const {
    fetch: t,
    logger: r,
    metadata: n,
    logSuccessfulExchanges: s = !0
  } = e;
  return async (i, o) => {
    const a = Date.now();
    try {
      const c = await t(i, o),
        {
          responseErrorSummary: l,
          oauthTokenErrorBodySummary: u
        } = c.ok ? {} : await Xf({
          input: i,
          init: o,
          response: c
        });
      return (s || !c.ok) && Jf(() => {
        T5({
          logger: r,
          input: i,
          init: o,
          response: c,
          durationMs: Date.now() - a,
          metadata: n,
          responseErrorSummary: l,
          oauthTokenErrorBodySummary: u
        });
      }, r, "success"), c;
    } catch (c) {
      const l = g5(c),
        {
          responseErrorSummary: u,
          oauthTokenErrorBodySummary: d
        } = l ? await Xf({
          input: i,
          init: o,
          response: l
        }) : {};
      throw Jf(() => {
        I5({
          logger: r,
          input: i,
          init: o,
          error: c,
          durationMs: Date.now() - a,
          metadata: n,
          responseFromError: l,
          responseErrorSummary: u,
          oauthTokenErrorBodySummary: d
        });
      }, r, "failure"), c;
    }
  };
}
var Zf,
  Qf,
  qr,
  ep,
  tp = k({
    "http-logging.ts"() {
      "use strict";

      h(), Gt(), Ya(), Zf = ["AWS4-HMAC-SHA256", "Api-Key", "ApiKey", "Basic", "Bearer", "Bot", "DPoP", "Digest", "GNAP", "HOBA", "Key", "Mutual", "NTLM", "Negotiate", "OAuth", "PrivateToken", "SCRAM-SHA-1", "SCRAM-SHA-256", "Token", "vapid"], Qf = new Map(Zf.map(e => [e.toLowerCase(), e])), qr = 4096, ep = 64;
    }
  });
function x5(e) {
  if (e instanceof Error || e !== null && typeof e == "object") return e;
}
function M5(e) {
  return typeof e == "string" ? e.toLowerCase().trim() : "";
}
function D5(e) {
  const {
    name: t,
    message: r
  } = e;
  if (t !== "ServerError") return;
  const n = lp.exec(r)?.[1];
  if (n === void 0) return;
  const s = up.find(({
    needle: i
  }) => n.includes(i));
  return s === void 0 ? void 0 : {
    reason: s.reason,
    matchedMessage: s.needle
  };
}
function N5(e) {
  const t = /^aadsts(\d+)\b/.exec(e)?.[1];
  return t !== void 0 && ip.has(t) ? {
    reason: "admin_blocked",
    matchedMessage: `aadsts${t}`
  } : void 0;
}
function U5(e) {
  const {
    code: t,
    message: r
  } = e;
  return t === "unauthorized_user" || t === "access_denied" && r === ap ? {
    reason: "user_access_revoked",
    matchedMessage: t
  } : void 0;
}
function $5(e) {
  const {
    code: t,
    message: r
  } = e;
  if (t !== void 0) return np.has(t) ? {
    reason: "admin_blocked",
    matchedMessage: t
  } : sp.has(t) ? N5(r) : e.allowNonRfcDeadGrant ? U5({
    code: t,
    message: r
  }) : void 0;
}
function F5(e) {
  const t = dp.find(({
    needle: r
  }) => e.includes(r));
  return t === void 0 ? void 0 : {
    reason: t.reason,
    matchedMessage: e
  };
}
function H5(e) {
  if (e.name !== "InvalidGrantError") return;
  const t = /^aadsts(\d+)\b/.exec(e.message)?.[1],
    r = t === void 0 ? void 0 : op.get(t);
  return r === void 0 ? void 0 : {
    reason: r,
    matchedMessage: `aadsts${t}`
  };
}
function B5(e) {
  return e.name === "InvalidGrantError" && e.message.includes(Za) ? {
    reason: "refresh_token_revoked",
    matchedMessage: Za
  } : void 0;
}
function z5(e) {
  return hp.some(t => e.includes(t)) ? {
    reason: "invalid_grant_generic",
    matchedMessage: e
  } : void 0;
}
function rp(e, t) {
  const r = x5(e);
  if (r === void 0) return;
  const n = t ?? {},
    s = M5(r.message),
    i = n.allowNonRfcDeadGrant === !0,
    o = $5({
      code: n.tokenEndpointErrorCode?.toLowerCase(),
      message: s,
      allowNonRfcDeadGrant: i
    });
  if (o !== void 0) return o;
  const a = typeof r.name == "string" ? r.name : "";
  return cp.has(a) ? F5(s) ?? (n.allowInvalidGrantGeneric === !0 ? H5({
    name: a,
    message: s
  }) ?? B5({
    name: a,
    message: s
  }) ?? z5(s) : void 0) : i ? D5({
    name: a,
    message: s
  }) : void 0;
}
var np,
  sp,
  ip,
  op,
  Za,
  ap,
  cp,
  lp,
  up,
  dp,
  hp,
  Qa = k({
    "permanent-grant-failure.ts"() {
      "use strict";

      h(), np = new Set(["admin_policy_enforced", "policy_enforced"]), sp = new Set(["invalid_grant", "interaction_required", "unauthorized_client", "invalid_resource"]), ip = new Set(["50105", "53000", "53001", "53002", "53003", "53004", "530032", "90094", "7000112", "500014"]), op = new Map([["50173", "refresh_token_revoked"], ["50076", "mfa_required"], ["50078", "mfa_required"], ["50079", "mfa_required"], ["50057", "account_disabled"], ["65001", "consent_required"]]), Za = "expired or revoked", ap = "missing or unknown user", cp = new Set(["InvalidGrantError", "InvalidRequestError"]), lp = /^http 4\d\d: invalid oauth error response\b.*\braw body: (.*)$/s, up = [{
        reason: "refresh_token_does_not_exist",
        needle: "no such refresh token"
      }, {
        reason: "refresh_token_does_not_exist",
        needle: "refresh token not found"
      }, {
        reason: "refresh_token_invalid",
        needle: "refresh token is invalid"
      }], dp = [{
        reason: "client_id_mismatch",
        needle: "client id mismatch"
      }, {
        reason: "client_id_mismatch",
        needle: "client_id mismatch"
      }, {
        reason: "issued_to_different_client",
        needle: "issued to different client"
      }, {
        reason: "issued_to_different_client",
        needle: "issued to another client"
      }, {
        reason: "grant_not_found",
        needle: "grant not found"
      }, {
        reason: "refresh_token_revoked",
        needle: "has been revoked"
      }, {
        reason: "refresh_token_revoked",
        needle: "token revoked"
      }, {
        reason: "refresh_token_does_not_exist",
        needle: "refresh token does not exist"
      }, {
        reason: "refresh_token_expired",
        needle: "token has expired"
      }, {
        reason: "refresh_token_expired",
        needle: "token is expired"
      }, {
        reason: "refresh_token_expired",
        needle: "token expired"
      }, {
        reason: "refresh_token_invalid",
        needle: "token was invalid"
      }, {
        reason: "refresh_token_invalid",
        needle: "token is invalid"
      }], hp = ["invalid refresh token", "refresh token is invalid", "invalid or expired refresh token", "failed to refresh token", "invalid_grant"];
    }
  });
function ec(e) {
  const t = e || process.env,
    {
      ELECTRON_RUN_AS_NODE: r,
      ...n
    } = t;
  return n;
}
function fp(e) {
  const t = {
    ...e
  };
  for (const r of pp) delete t[r];
  return t;
}
var pp,
  W5 = k({
    "env-filter.ts"() {
      "use strict";

      h(), pp = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
    }
  });
function G5(e, t) {
  if (!e || e.length === 0) return {};
  const r = e.map(n => n.trim()).filter(n => n !== "" && !n.startsWith("#"));
  return r.length === 0 ? {} : {
    [t]: r
  };
}
var K5 = k({
  "ignore-mapping.ts"() {
    "use strict";

    h();
  }
});
import { monitorEventLoopDelay as q5, performance as j5 } from "node:perf_hooks";
function V5() {
  yi++, jr === void 0 && (jr = new _p());
  const e = jr;
  let t = !1;
  return {
    isUnderPressure: () => e.isUnderPressure(),
    formatSuppressionSection: () => e.formatSuppressionSection(),
    dispose: () => {
      t || (t = !0, yi--, yi === 0 && jr !== void 0 && (jr.dispose(), jr = void 0));
    }
  };
}
var vi,
  gp,
  jr,
  yi,
  _p,
  Y5 = k({
    "event-loop-pressure.ts"() {
      "use strict";

      h(), vi = {
        eventLoopDelayP95Ms: 0,
        eventLoopUtilization: 0
      }, gp = {
        monitorEventLoopDelay: q5,
        eventLoopUtilization: () => j5.eventLoopUtilization(),
        now: () => Date.now()
      }, yi = 0, _p = class {
        constructor(e = gp) {
          this.deps = e, this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor = this.deps.monitorEventLoopDelay({
            resolution: 20
          }), this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor.enable(), this.sample(), this.sampleTimer = setInterval(() => {
            this.sample();
          }, 250), this.sampleTimer.unref?.();
        }
        eventLoopMonitor;
        sampleTimer;
        lastEventLoopUtilization;
        latestSnapshot = vi;
        dispose() {
          this.sampleTimer !== void 0 && (clearInterval(this.sampleTimer), this.sampleTimer = void 0, this.eventLoopMonitor.disable(), this.latestSnapshot = vi, this.lastEventLoopUtilization = this.deps.eventLoopUtilization());
        }
        isUnderPressure() {
          return this.latestSnapshot.eventLoopDelayP95Ms >= 50 || this.latestSnapshot.eventLoopUtilization >= .7;
        }
        formatSuppressionSection() {
          const e = this.latestSnapshot,
            t = [`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms (threshold 50ms)`, `event loop utilization ${(e.eventLoopUtilization * 100).toFixed(1)}% (threshold ${(.7 * 100).toFixed(1)}%)`].join(", "),
            r = this.getPressureTriggerReasons(e);
          return `event loop pressure gate enabled; ${r.length > 0 ? `event loop under pressure (${r.join(", ")})` : "event loop not under pressure"}; event loop metrics: ${t}`;
        }
        getPressureTriggerReasons(e) {
          const t = [];
          return e.eventLoopDelayP95Ms >= 50 && t.push(`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms >= 50ms`), e.eventLoopUtilization >= .7 && t.push(`event loop utilization ${(e.eventLoopUtilization * 100).toFixed(1)}% >= ${(.7 * 100).toFixed(1)}%`), t;
        }
        sample() {
          const e = this.deps.now();
          if (!Number.isFinite(e)) {
            this.latestSnapshot = vi;
            return;
          }
          this.latestSnapshot = {
            eventLoopDelayP95Ms: this.computeEventLoopDelayP95Ms(),
            eventLoopUtilization: this.computeEventLoopUtilization()
          };
        }
        computeEventLoopDelayP95Ms() {
          const e = this.eventLoopMonitor.percentile(95);
          if (this.eventLoopMonitor.reset(), !Number.isFinite(e)) return 0;
          const t = e / 1e6;
          return Math.max(0, t - 20);
        }
        computeEventLoopUtilization() {
          const e = this.deps.eventLoopUtilization(),
            t = e.active - this.lastEventLoopUtilization.active,
            r = e.idle - this.lastEventLoopUtilization.idle,
            n = t + r;
          return this.lastEventLoopUtilization = e, n <= 0 || !Number.isFinite(n) ? 0 : t / n;
        }
      };
    }
  });
function X5(e) {
  const r = `volume thresholds met (${[`output volume ${e.charsInWindow} chars in window >= min ${e.minChars}`, `output rate ${Math.round(e.charsPerSecond)} chars/s >= threshold ${e.triggeredThresholdCharsPerSecond} chars/s`].join("; ")})`,
    n = e.suppressWithoutPressure ? "event loop pressure gate bypassed due to extreme output rate" : e.eventLoopPressureTracker.formatSuppressionSection();
  return `${r}; ${n}`;
}