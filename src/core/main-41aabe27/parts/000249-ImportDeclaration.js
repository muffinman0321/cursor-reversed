import { createPublicKey as Eot, timingSafeEqual as bot } from "node:crypto";
import { createLocalJWKSet as Rot, decodeProtectedHeader as Cot, jwtVerify as Iot } from "jose";
function Bf(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Nr(e) {
  return typeof e == "string" && e.length > 0;
}
function _Se(e) {
  return typeof e == "number" && Number.isFinite(e);
}
function vSe(e, t) {
  const n = Buffer.from(e, "utf-8"),
    r = Buffer.from(t, "utf-8");
  return n.length === r.length && bot(n, r);
}
function Aot(e) {
  const t = typeof e == "string" ? JSON.parse(e) : e;
  if (!Bf(t) || !Array.isArray(t.keys)) throw new Error("JWKS must be an object with a `keys` array");
  const n = new Map();
  for (const r of t.keys) {
    if (!Bf(r) || r.kty !== "EC" || r.crv !== "P-256" || !Nr(r.kid) || !Nr(r.x) || !Nr(r.y) || r.use !== void 0 && r.use !== "sig" || r.alg !== void 0 && r.alg !== "ES256") continue;
    if (n.has(r.kid)) throw new Error(`JWKS has more than one usable key with kid ${JSON.stringify(r.kid)}`);
    const s = Eot({
      key: {
        kty: "EC",
        crv: "P-256",
        x: r.x,
        y: r.y
      },
      format: "jwk"
    });
    n.set(r.kid, s);
  }
  if (n.size === 0) throw new Error("JWKS has no EC P-256 ES256 signing keys");
  return {
    keys: n
  };
}
function Mot(e) {
  let t = W9.get(e);
  if (t === void 0) {
    const n = [...e.keys].map(([r, s]) => ({
      ...s.export({
        format: "jwk"
      }),
      kid: r,
      use: "sig",
      alg: "ES256"
    }));
    t = Rot({
      keys: n
    }), W9.set(e, t);
  }
  return t;
}
function Yn(e, t) {
  return {
    ok: !1,
    code: e,
    message: t
  };
}
function Pot(e) {
  const {
      code: t,
      claim: n,
      reason: r,
      payload: s
    } = Bf(e) ? e : {},
    i = e instanceof Error ? e.message : "token could not be verified";
  switch (t) {
    case "ERR_JOSE_ALG_NOT_ALLOWED":
    case "ERR_JOSE_NOT_SUPPORTED":
      return Yn("unsupported_alg", i);
    case "ERR_JWKS_NO_MATCHING_KEY":
    case "ERR_JWKS_MULTIPLE_MATCHING_KEYS":
      return Yn("unknown_kid", i);
    case "ERR_JWS_SIGNATURE_VERIFICATION_FAILED":
      return Yn("bad_signature", "signature does not verify");
    case "ERR_JWT_EXPIRED":
      return Yn("expired", "token is expired");
    case "ERR_JWT_CLAIM_VALIDATION_FAILED":
      return n === "iss" ? Yn("wrong_issuer", `iss ${JSON.stringify(s?.iss ?? null)} is not the pinned issuer`) : n === "aud" ? Yn("audience_mismatch", "aud does not include the expected audience") : n === "typ" ? Yn("invalid_typ", i) : (n === "nbf" || n === "iat") && r === "check_failed" ? Yn("not_yet_valid", `${n} is in the future`) : Yn("invalid_claim", i);
    default:
      return Yn("malformed", i);
  }
}
async function TSe(e, t, n) {
  if (e.length > SSe) return Yn("malformed", "token is too long");
  if (e.split(".").length !== 3) return Yn("malformed", "token is not a compact JWS");
  let r;
  try {
    r = Cot(e);
  } catch {
    return Yn("malformed", "header is not a base64url JSON object");
  }
  if (r.alg !== "ES256") return Yn("unsupported_alg", `alg ${JSON.stringify(r.alg ?? null)} is not ES256`);
  const s = n.checkHeader(r);
  if (s !== void 0) return s;
  if (r.crit !== void 0) return Yn("unsupported_header", "crit header is not supported");
  if (!Nr(r.kid)) return Yn("missing_kid", "header has no kid");
  if (!t.keys.has(r.kid)) return Yn("unknown_kid", `kid ${JSON.stringify(r.kid)} is not in the pinned JWKS`);
  let i;
  try {
    ({
      payload: i
    } = await Iot(e, Mot(t), {
      algorithms: ["ES256"],
      issuer: n.issuer,
      ...(n.audience === void 0 ? {} : {
        audience: n.audience
      }),
      ...(n.typ === void 0 ? {} : {
        typ: n.typ
      }),
      requiredClaims: ["exp", "iat"],
      clockTolerance: n.clockSkewSeconds,
      currentDate: new Date(n.nowUnixSeconds * 1e3)
    }));
  } catch (a) {
    return Pot(a);
  }
  return !_Se(i.exp) || !_Se(i.iat) ? Yn("invalid_claim", "exp or iat is not a finite number") : i.iat > n.nowUnixSeconds + n.clockSkewSeconds ? Yn("not_yet_valid", "iat is in the future") : {
    ok: !0,
    payload: i,
    expiresAtUnixSeconds: i.exp
  };
}
function kSe(e) {
  const {
    nowUnixSeconds: t,
    clockSkewSeconds: n
  } = e;
  return !Number.isFinite(n) || n < 0 ? "clockSkewSeconds must be a non-negative number" : Number.isFinite(t) ? void 0 : "nowUnixSeconds must be finite";
}
var F9,
  SSe,
  W9,
  B9 = g({
    "es256-jws.ts"() {
      "use strict";

      p(), F9 = 30, SSe = 16 * 1024, W9 = new WeakMap();
    }
  });
function Tl(e, t) {
  return {
    verified: !1,
    code: e,
    message: t
  };
}
function Not(e) {
  if (typeof e.typ != "string" || !wSe.has(e.typ.toLowerCase())) return {
    ok: !1,
    code: "invalid_typ",
    message: `typ ${JSON.stringify(e.typ ?? null)} is not at+jwt`
  };
}
function Dot(e, t, n) {
  const r = typeof t == "string" ? [t] : Array.isArray(t) ? t : [];
  return e.some(s => s === n || r.some(i => i === s));
}
function IE(e, t) {
  const n = e[t];
  return n === void 0 ? {
    ok: !0,
    value: void 0
  } : Nr(n) ? {
    ok: !0,
    value: n
  } : {
    ok: !1
  };
}
async function Oot(e, t) {
  const n = t.issuer.trim(),
    r = t.clockSkewSeconds ?? ySe,
    s = t.nowUnixSeconds ?? Date.now() / 1e3,
    i = t.audience === void 0 ? void 0 : typeof t.audience == "string" ? [t.audience] : t.audience;
  if (n === "") return Tl("invalid_options", "issuer is unset");
  const a = kSe({
    nowUnixSeconds: s,
    clockSkewSeconds: r
  });
  if (a !== void 0) return Tl("invalid_options", a);
  if (i !== void 0 && !i.some(Nr)) return Tl("invalid_options", "audience is set but empty");
  const o = await TSe(e, t.jwks, {
    issuer: n,
    checkHeader: Not,
    typ: "at+jwt",
    nowUnixSeconds: s,
    clockSkewSeconds: r
  });
  if (!o.ok) return Tl(o.code, o.message);
  const {
      payload: l
    } = o,
    d = IE(l, "client_id"),
    u = IE(l, "principal_id"),
    m = IE(l, "principal_type"),
    f = IE(l, "team_id");
  return !d.ok || !u.ok || !m.ok || !f.ok ? Tl("invalid_claim", "client_id, principal_id, principal_type, or team_id is not a string") : i !== void 0 && !Dot(i, l.aud, d.value) ? Tl("audience_mismatch", "neither aud nor client_id matches the expected audience") : Nr(l.sub) ? {
    verified: !0,
    identity: {
      userId: l.sub,
      ...(m.value === void 0 ? {} : {
        principalType: m.value
      }),
      ...(u.value === void 0 ? {} : {
        principalId: u.value
      }),
      ...(f.value === void 0 ? {} : {
        teamId: f.value
      }),
      issuer: n,
      expiresAtUnixSeconds: o.expiresAtUnixSeconds,
      ...(d.value === void 0 ? {} : {
        clientId: d.value
      })
    }
  } : Tl("missing_subject", "sub is missing");
}
var ySe,
  wSe,
  Lot = g({
    "access-token-verifier.ts"() {
      "use strict";

      p(), B9(), ySe = F9, wSe = new Set(["at+jwt", "application/at+jwt"]);
    }
  });
function aa(e, t) {
  return {
    verified: !1,
    code: e,
    message: t
  };
}
function Uot(e) {
  if (!(e.typ === void 0 || typeof e.typ == "string" && ESe.has(e.typ.toLowerCase()))) return {
    ok: !1,
    code: "invalid_typ",
    message: `typ ${JSON.stringify(e.typ)} is not JWT`
  };
}
async function xot(e, t) {
  const n = t.clockSkewSeconds ?? F9,
    r = t.nowUnixSeconds ?? Date.now() / 1e3,
    s = t.issuer.trim();
  if (s === "") return aa("invalid_options", "issuer is unset");
  if (t.clientId.trim() === "") return aa("invalid_options", "clientId is unset");
  if (t.nonce === "") return aa("invalid_options", "nonce is set but empty");
  const i = kSe({
    nowUnixSeconds: r,
    clockSkewSeconds: n
  });
  if (i !== void 0) return aa("invalid_options", i);
  const a = await TSe(e, t.jwks, {
    issuer: s,
    audience: t.clientId,
    checkHeader: Uot,
    nowUnixSeconds: r,
    clockSkewSeconds: n
  });
  if (!a.ok) return aa(a.code, a.message);
  const {
    payload: o
  } = a;
  if (o.azp !== void 0 && o.azp !== t.clientId) return aa("audience_mismatch", "azp is not the client id");
  if (t.nonce !== void 0 && (typeof o.nonce != "string" || !vSe(o.nonce, t.nonce))) return aa("nonce_mismatch", o.nonce === void 0 ? "nonce is missing" : "nonce does not match");
  if (!Nr(o.sub)) return aa("missing_subject", "sub is missing");
  if (o.email !== void 0 && !Nr(o.email)) return aa("invalid_claim", "email is not a string");
  if (o.email_verified !== void 0 && typeof o.email_verified != "boolean") return aa("invalid_claim", "email_verified is not a boolean");
  const l = Fot(o);
  return {
    verified: !0,
    identity: {
      userId: o.sub,
      ...(o.email === void 0 ? {} : {
        email: o.email
      }),
      ...(o.email_verified === void 0 ? {} : {
        emailVerified: o.email_verified
      }),
      ...(l === void 0 ? {} : {
        name: l
      })
    }
  };
}
function Fot(e) {
  if (Nr(e.name)) return e.name;
  const t = [e.given_name, e.family_name].filter(Nr);
  return t.length === 0 ? void 0 : t.join(" ");
}
var ESe,
  Wot = g({
    "id-token-verifier.ts"() {
      "use strict";

      p(), B9(), ESe = new Set(["jwt", "application/jwt"]);
    }
  });
import { createHash as Bot, randomBytes as Got } from "node:crypto";
function Vot(e) {
  return Bf(e) && e.keys instanceof Map;
}
function $ot(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    throw new Error(`issuer is not a URL: ${JSON.stringify(e)}`);
  }
  if (t.protocol !== "https:" || e !== e.trim() || t.username !== "" || t.password !== "" || t.search !== "" || t.hash !== "" || e.includes("?") || e.includes("#")) throw new Error(`issuer must be a bare https URL without credentials, query, or fragment: ${JSON.stringify(e)}`);
  return e;
}
function jot(e) {
  const t = $ot(e.issuer),
    n = e.clientId.trim();
  if (n === "" || n !== e.clientId) throw new Error("clientId must be a non-empty string without surrounding whitespace");
  const r = [];
  for (const a of e.allowedEmailDomains) {
    const o = a.trim().toLowerCase();
    if (!DSe.test(o)) throw new Error(`allowedEmailDomains entry ${JSON.stringify(a)} is not a bare domain such as example.com (no @, wildcards, or trailing dot)`);
    r.includes(o) || r.push(o);
  }
  if (r.length === 0) throw new Error("allowedEmailDomains must list at least one domain");
  const s = [...(e.scopes ?? NSe)];
  if (s.some(a => !/^[\x21\x23-\x5b\x5d-\x7e]+$/.test(a))) throw new Error("scopes must be non-empty tokens without whitespace or quotes");
  if (!s.includes("openid")) throw new Error('scopes must include "openid"; the ID token carries the email');
  const i = Vot(e.jwks) ? e.jwks : Aot(e.jwks);
  return {
    issuer: t,
    clientId: n,
    jwks: i,
    allowedEmailDomains: r,
    scopes: s
  };
}
function Hot(e) {
  return Bot("sha256").update(e, "ascii").digest("base64url");
}
function G9() {
  return Got(32).toString("base64url");
}
function qot() {
  const e = G9();
  return {
    verifier: e,
    challenge: Hot(e)
  };
}
function Kot() {
  return G9();
}
function zot() {
  return G9();
}
function Yot(e) {
  const t = new URL(e.authorizationEndpoint);
  return t.searchParams.set("response_type", "code"), t.searchParams.set("client_id", e.clientId), t.searchParams.set("redirect_uri", e.redirectUri), t.searchParams.set("scope", e.scopes.join(" ")), t.searchParams.set("state", e.state), t.searchParams.set("nonce", e.nonce), t.searchParams.set("code_challenge", e.codeChallenge), t.searchParams.set("code_challenge_method", "S256"), t.toString();
}
function V9(e) {
  const t = e.replace(/[^\x20-\x7e]/g, "?");
  return t.length > 200 ? `${t.slice(0, 200)}\u2026` : t;
}
function Jot(e) {
  if (e.state === void 0 || e.state === "") return {
    ok: !1,
    code: "missing_state",
    message: "callback has no state"
  };
  if (e.expectedState === "" || !vSe(e.state, e.expectedState)) return {
    ok: !1,
    code: "state_mismatch",
    message: "callback state does not match"
  };
  if (e.error !== void 0) {
    const t = e.errorDescription === void 0 ? "" : `: ${e.errorDescription}`;
    return {
      ok: !1,
      code: "authorization_error",
      message: `authorization server returned ${V9(e.error + t)}`
    };
  }
  return e.code === void 0 || e.code === "" ? {
    ok: !1,
    code: "missing_code",
    message: "callback has no code"
  } : {
    ok: !0,
    authorizationCode: e.code
  };
}
function Xot(e) {
  return new URLSearchParams({
    grant_type: "authorization_code",
    code: e.code,
    redirect_uri: e.redirectUri,
    client_id: e.clientId,
    code_verifier: e.codeVerifier
  });
}
function Qot(e) {
  return new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: e.refreshToken,
    client_id: e.clientId,
    ...(e.scopes === void 0 ? {} : {
      scope: e.scopes.join(" ")
    })
  });
}
function Zot(e, t) {
  const n = a => ({
      ok: !1,
      code: "invalid_token_response",
      message: a,
      ...(t === void 0 ? {} : {
        httpStatus: t
      })
    }),
    r = t === void 0 ? "" : ` (HTTP ${t})`;
  if (!Bf(e)) return n(`token response is not a JSON object${r}`);
  if (t !== void 0 && (t < 200 || t > 299) || e.error !== void 0) {
    const a = typeof e.error == "string" ? e.error : "no error code",
      o = typeof e.error_description == "string" ? `: ${e.error_description}` : "";
    return {
      ok: !1,
      code: "token_error",
      message: `token endpoint returned ${V9(a + o)}${r}`,
      ...(t === void 0 ? {} : {
        httpStatus: t
      }),
      ...(typeof e.error == "string" ? {
        oauthError: V9(e.error)
      } : {})
    };
  }
  if (!Nr(e.access_token)) return n("token response has no access_token");
  if (typeof e.token_type != "string" || e.token_type.toLowerCase() !== "bearer") return n("token response token_type is not Bearer");
  const i = e.expires_in;
  if (i !== void 0 && (typeof i != "number" || !Number.isInteger(i) || i < 0)) return n("token response expires_in is not a non-negative integer");
  for (const a of OSe) if (e[a] !== void 0 && !Nr(e[a])) return n(`token response ${a} is not a non-empty string`);
  return {
    ok: !0,
    tokens: {
      accessToken: e.access_token,
      tokenType: "Bearer",
      ...(i === void 0 ? {} : {
        expiresInSeconds: i
      }),
      ...(Nr(e.refresh_token) ? {
        refreshToken: e.refresh_token
      } : {}),
      ...(Nr(e.id_token) ? {
        idToken: e.id_token
      } : {}),
      ...(Nr(e.scope) ? {
        scope: e.scope
      } : {})
    }
  };
}
function bSe(e) {
  return e >= 300 && e <= 399;
}
function RSe(e) {
  return e >= 200 && e <= 299;
}
function ect(e) {
  try {
    return JSON.parse(e), !0;
  } catch {
    return !1;
  }
}
async function CSe(e, t, n, r) {
  let s, i;
  try {
    const o = await e(t, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: n,
      redirect: "manual",
      ...(r === void 0 ? {} : {
        signal: r
      })
    });
    s = o.status, i = await o.text();
  } catch (o) {
    return {
      ok: !1,
      code: "network_error",
      message: `token request failed: ${o instanceof Error ? o.message : String(o)}`
    };
  }
  if (bSe(s)) return {
    ok: !1,
    code: "blocked_by_proxy",
    message: `token endpoint redirected the request (HTTP ${s}); ${Gf}`,
    httpStatus: s
  };
  let a;
  try {
    a = JSON.parse(i);
  } catch {
    const o = `token endpoint returned HTTP ${s} with a non-JSON body (${i.length} bytes)`;
    return RSe(s) ? {
      ok: !1,
      code: "blocked_by_proxy",
      message: `${o}; ${Gf}`,
      httpStatus: s
    } : {
      ok: !1,
      code: "invalid_token_response",
      message: o,
      httpStatus: s
    };
  }
  return Zot(a, s);
}
function tct(e, t, n, r = {}) {
  return CSe(e, t, Xot(n), r.signal);
}
function nct(e, t, n, r = {}) {
  return CSe(e, t, Qot(n), r.signal);
}
function rct(e) {
  const t = e.split("@");
  if (!(t.length !== 2 || t[0] === "" || t[1] === "")) return t[1].toLowerCase();
}
function ISe(e) {
  return {
    ...(e.nowUnixSeconds === void 0 ? {} : {
      nowUnixSeconds: e.nowUnixSeconds
    }),
    ...(e.clockSkewSeconds === void 0 ? {} : {
      clockSkewSeconds: e.clockSkewSeconds
    })
  };
}
async function ASe(e, t, n) {
  const r = await Oot(e, {
    jwks: t.jwks,
    issuer: t.issuer,
    audience: t.clientId,
    ...n
  });
  return r.verified ? {
    ok: !0,
    identity: r.identity
  } : {
    ok: !1,
    code: r.code,
    message: r.message,
    token: "access_token"
  };
}
async function MSe(e, t, n, r) {
  const s = await xot(e, {
    jwks: t.jwks,
    issuer: t.issuer,
    clientId: t.clientId,
    ...(n === void 0 ? {} : {
      nonce: n
    }),
    ...r
  });
  return s.verified ? {
    ok: !0,
    identity: s.identity
  } : {
    ok: !1,
    code: s.code,
    message: s.message,
    token: "id_token"
  };
}
function PSe() {
  return {
    ok: !1,
    code: "subject_mismatch",
    message: "the ID token and access token name different users"
  };
}
function Qu(e, t, n) {
  if (e === void 0) return {
    ok: !1,
    code: "email_missing",
    message: "the ID token has no email"
  };
  if (t !== !0) return {
    ok: !1,
    code: "email_not_verified",
    message: "the email is not verified"
  };
  const r = rct(e);
  return r === void 0 || !n.allowedEmailDomains.includes(r) ? {
    ok: !1,
    code: "email_domain_not_allowed",
    message: `email domain ${JSON.stringify(r ?? null)} is not allowed`,
    ...(r === void 0 ? {} : {
      emailDomain: r
    })
  } : {
    ok: !0,
    email: e
  };
}
function $9(e, t, n) {
  const {
    teamId: r,
    principalType: s,
    principalId: i,
    expiresAtUnixSeconds: a
  } = e;
  return {
    userId: e.userId,
    email: t,
    ...(n === void 0 ? {} : {
      name: n
    }),
    ...(r === void 0 ? {} : {
      teamId: r
    }),
    ...(s === void 0 ? {} : {
      principalType: s
    }),
    ...(i === void 0 ? {} : {
      principalId: i
    }),
    expiresAtUnixSeconds: a
  };
}
async function sct(e, t, n) {
  const r = ISe(n),
    s = await ASe(e.accessToken, t, r);
  if (!s.ok) return s;
  const i = await MSe(e.idToken, t, n.nonce, r);
  if (!i.ok) return i;
  if (i.identity.userId !== s.identity.userId) return PSe();
  const a = Qu(i.identity.email, i.identity.emailVerified, t);
  return a.ok ? {
    ok: !0,
    identity: $9(s.identity, a.email, i.identity.name)
  } : a;
}
async function j9(e, t, n, r = {}) {
  const s = ISe(r),
    i = await ASe(e.accessToken, n, s);
  if (!i.ok) return i;
  if (i.identity.userId !== t.userId) return {
    ok: !1,
    code: "subject_mismatch",
    message: "the refreshed access token names a different user"
  };
  if (e.idToken === void 0) {
    const l = Qu(t.email, !0, n);
    return l.ok ? {
      ok: !0,
      identity: $9(i.identity, l.email, t.name)
    } : l;
  }
  const a = await MSe(e.idToken, n, void 0, s);
  if (!a.ok) return a;
  if (a.identity.userId !== t.userId) return PSe();
  const o = a.identity.email === void 0 ? Qu(t.email, !0, n) : Qu(a.identity.email, a.identity.emailVerified, n);
  return o.ok ? {
    ok: !0,
    identity: $9(i.identity, o.email, a.identity.name ?? t.name)
  } : o;
}
function ict(e) {
  return new URLSearchParams({
    token: e.token,
    token_type_hint: e.tokenTypeHint,
    client_id: e.clientId
  });
}
async function act(e, t, n, r = {}) {
  let s, i;
  try {
    const a = await e(t, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: ict(n),
      redirect: "manual",
      ...(r.signal === void 0 ? {} : {
        signal: r.signal
      })
    });
    s = a.status, i = await a.text();
  } catch (a) {
    return {
      ok: !1,
      code: "network_error",
      message: `revocation request failed: ${a instanceof Error ? a.message : String(a)}`
    };
  }
  return bSe(s) ? {
    ok: !1,
    code: "blocked_by_proxy",
    message: `revocation endpoint redirected the request (HTTP ${s}); ${Gf}`
  } : RSe(s) ? i.trim() !== "" && !ect(i) ? {
    ok: !1,
    code: "blocked_by_proxy",
    message: `revocation endpoint returned HTTP ${s} with a non-JSON body (${i.length} bytes); ${Gf}`
  } : {
    ok: !0
  } : {
    ok: !1,
    code: "revocation_failed",
    message: `revocation endpoint returned HTTP ${s}`
  };
}
var NSe,
  H9,
  DSe,
  OSe,
  Gf,
  LSe = g({
    "xai-session.ts"() {
      p(), Lot(), B9(), Wot(), NSe = ["openid", "email", "profile", "offline_access"], H9 = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", DSe = new RegExp(`^(?=.{1,253}$)${H9}(?:\\.${H9})+$`), OSe = ["refresh_token", "id_token", "scope"], Gf = "a sign-on proxy is probably intercepting it";
    }
  });
function oct(e, t) {
  if (t) return;
  const n = e[USe]?.trim();
  return n || void 0;
}
function q9(e, t, n) {
  let r;
  try {
    r = new URL(t);
  } catch {
    throw new Error(`${e} is not a URL`);
  }
  if (r.protocol !== "https:" || r.origin !== n.origin) throw new Error(`${e} must be an https URL on the issuer's origin`);
  return t;
}
function cct(e) {
  if (e.enabledPolicy !== !0) return {
    kind: "disabled"
  };
  const t = e.product;
  if (t === void 0) return {
    kind: "unavailable",
    reason: "this build has no sign-in configuration"
  };
  const n = t.clientId ?? e.devClientId;
  if (n === void 0 || n === "") return {
    kind: "unavailable",
    reason: "this build has no OAuth client id for sign-in"
  };
  try {
    const r = jot({
        issuer: t.issuer,
        clientId: n,
        jwks: t.jwks,
        allowedEmailDomains: t.allowedEmailDomains,
        ...(t.scopes === void 0 ? {} : {
          scopes: t.scopes
        })
      }),
      s = new URL(r.issuer),
      i = {
        authorizationEndpoint: q9("authorizationEndpoint", t.authorizationEndpoint, s),
        tokenEndpoint: q9("tokenEndpoint", t.tokenEndpoint, s),
        ...(t.revocationEndpoint === void 0 ? {} : {
          revocationEndpoint: q9("revocationEndpoint", t.revocationEndpoint, s)
        })
      };
    return {
      kind: "enabled",
      config: r,
      endpoints: i
    };
  } catch (r) {
    return {
      kind: "unavailable",
      reason: r instanceof Error ? r.message : String(r)
    };
  }
}
var USe,
  lct = g({
    "xaiIdentityConfig.js"() {
      "use strict";

      p(), LSe(), USe = "CURSOR_DEV_XAI_IDENTITY_CLIENT_ID";
    }
  });
function dct(e) {
  return new RegExp(`(?:^|&)${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^&]*)`);
}
function uct(e) {
  return e.query.match(dct(e.key))?.[1];
}
function mct(e) {
  if (e !== void 0) try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}
function pct(e) {
  return mct(uct(e));
}
function hct(e) {
  return e.startsWith("?") ? e.slice(1) : e;
}
var gct = g({
  "callback-query.ts"() {
    "use strict";

    p();
  }
});
function Vf(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fct(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
function _ct(e) {
  const t = e.returnUrl;
  return ["<!doctype html>", '<html lang="en">', "<head>", '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${Vf(e.title ?? xSe)}</title>`, "<style>", WSe, "</style>", "</head>", "<body>", '<main class="page">', '<div class="content">', `<p class="message">${Vf(e.message)}</p>`, `<p class="hint">${Vf(e.hint)}</p>`, t !== void 0 ? `<a class="return-link" href="${Vf(t)}">${Vf(e.returnLabel ?? FSe)}</a>` : "", "</div>", "</main>", e.autoRedirect === !0 && t !== void 0 ? `<script>setTimeout(function(){ window.location.href = ${fct(t)}; }, 500);</script>` : "", "</body>", "</html>"].join("");
}
var xSe,
  FSe,
  WSe,
  K9 = g({
    "loopback-page.ts"() {
      p(), xSe = "Cursor Agent - Turn your ideas into code", FSe = "Return to Cursor", WSe = ["html,body{margin:0;min-height:100%;}", 'body{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0c0c0d;color:#f4f4f5;}', ".page{display:flex;min-height:100vh;flex:1;align-items:center;justify-content:center;}", ".content{text-align:center;}", ".message{font-size:1.125rem;line-height:1.75rem;margin:0;font-weight:400;}", ".hint{margin:0.5rem 0 0;font-size:1rem;line-height:1.5rem;color:#a1a1aa;}", ".return-link{display:inline-block;margin-top:1rem;font-size:1rem;line-height:1.5rem;color:#f4f4f5;text-decoration:underline;text-underline-offset:4px;}"].join("");
    }
  }),
  vct = g({
    "mcp-oauth-state.ts"() {
      "use strict";

      p(), Hs(), tP();
    }
  });
import "node:http";
function Tct(e, t) {
  const n = hct(t.search);
  return {
    method: e,
    url: t,
    query: n,
    param: r => pct({
      query: n,
      key: r
    })
  };
}
var kct,
  Sct,
  yct = g({
    "loopback.ts"() {
      p(), Hs(), gct(), K9(), vct(), K9(), kct = 120 * 1e3, Sct = new URL(hh).hostname;
    }
  });
import { createServer as wct } from "http";
function z9(e, t, n) {
  e.writeHead(t, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    Connection: "close"
  }), e.end(_ct({
    title: BSe,
    message: n.message,
    hint: n.hint
  }));
}
async function Ect(e = {}) {
  const t = e.responseTimeoutMs ?? GSe,
    n = [],
    r = new Set();
  let s,
    i = !1;
  const a = wct((l, d) => {
    const u = new URL(l.url ?? "/", "http://127.0.0.1");
    if (l.method !== "GET" || u.pathname !== Y9) {
      z9(d, 404, {
        message: "Not found.",
        hint: "This address only answers the sign-in callback."
      });
      return;
    }
    if (i || s === void 0 && n.length >= VSe) {
      z9(d, 200, J9);
      return;
    }
    let m = !1;
    const f = k => {
        m || (m = !0, clearTimeout(v), r.delete(f), z9(d, 200, k));
      },
      v = setTimeout(() => f($Se), t);
    r.add(f);
    const T = Tct(l.method, u),
      S = {
        params: {
          state: T.param("state"),
          code: T.param("code"),
          error: T.param("error"),
          errorDescription: T.param("error_description")
        },
        respond: f
      };
    if (s !== void 0) {
      const k = s;
      s = void 0, k(S);
    } else n.push(S);
  });
  await new Promise((l, d) => {
    a.once("error", d), a.listen(0, "127.0.0.1", () => {
      a.off("error", d), l();
    });
  });
  const {
    port: o
  } = a.address();
  return {
    redirectUri: `http://127.0.0.1:${o}${Y9}`,
    nextCallback(l) {
      if (l.aborted) return Promise.reject(l.reason);
      const d = n.shift();
      return d !== void 0 ? Promise.resolve(d) : s !== void 0 ? Promise.reject(new Error("another caller is already waiting for a callback")) : new Promise((u, m) => {
        const f = () => {
          s = void 0, m(l.reason);
        };
        l.addEventListener("abort", f, {
          once: !0
        }), s = v => {
          l.removeEventListener("abort", f), u(v);
        };
      });
    },
    close() {
      if (i) return Promise.resolve();
      i = !0;
      for (const l of [...r]) l(J9);
      return n.length = 0, new Promise(l => {
        a.close(() => l()), a.closeAllConnections();
      });
    }
  };
}
var Y9,
  BSe,
  GSe,
  VSe,
  $Se,
  J9,
  bct = g({
    "xaiLoopbackServer.js"() {
      "use strict";

      p(), yct(), K9(), Y9 = "/callback", BSe = "Cursor - Sign in", GSe = 3e4, VSe = 8, $Se = {
        message: "Return to Cursor to finish signing in.",
        hint: "You can close this tab."
      }, J9 = {
        message: "This sign-in attempt has ended.",
        hint: "Return to Cursor and sign in again."
      };
    }
  });
function Rct(e) {
  return Math.min(zSe, Math.max(Z9, Math.floor(e / 4)));
}
function X9(e) {
  return {
    userId: e.userId,
    email: e.email,
    ...(e.name === void 0 ? {} : {
      name: e.name
    }),
    ...(e.teamId === void 0 ? {} : {
      teamId: e.teamId
    })
  };
}
function Cct(e) {
  try {
    const t = JSON.parse(e);
    if (t?.v === 1 && typeof t.issuer == "string" && typeof t.clientId == "string" && typeof t.accessToken == "string" && (t.refreshToken === void 0 || typeof t.refreshToken == "string") && typeof t.issuedAtMs == "number" && typeof t.account?.userId == "string" && typeof t.account.email == "string") return t;
  } catch {}
}
function Ict(e, t) {
  const n = t.allowedEmailDomains.join(", ");
  return e.emailDomain === void 0 ? `This account can't sign in to Cursor on this device. Use an account with a verified email at: ${n}.` : `Accounts at ${e.emailDomain} can't sign in to Cursor on this device. Use an account with a verified email at: ${n}.`;
}
function Q9(e, t) {
  switch (e.code) {
    case "email_domain_not_allowed":
      return {
        code: "domain_not_allowed",
        message: Ict(e, t)
      };
    case "email_missing":
    case "email_not_verified":
      return {
        code: "domain_not_allowed",
        message: `This account has no verified email, so it can't sign in to Cursor. (${e.message})`
      };
    default:
      return {
        code: "session_rejected",
        message: `Cursor could not verify the sign-in (${e.code}).`
      };
  }
}
function jSe(e) {
  return {
    kind: "signedIn",
    account: e.account,
    accessTokenExpiresAtMs: e.expiresAtMs
  };
}