!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "920ac69a-3c07-51b3-a5e4-6b15ac0d7f5a");
  } catch (e) {}
}();
var Y2 = Object.create,
  ya = Object.defineProperty,
  X2 = Object.getOwnPropertyDescriptor,
  Sa = Object.getOwnPropertyNames,
  J2 = Object.getPrototypeOf,
  Z2 = Object.prototype.hasOwnProperty,
  Eh = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Ah = e => {
    throw TypeError(e);
  },
  k = (e, t) => function () {
    return e && (t = (0, e[Sa(e)[0]])(e = 0)), t;
  },
  Q2 = (e, t) => function () {
    return t || (0, e[Sa(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  Rh = (e, t) => {
    for (var r in t) ya(e, r, {
      get: t[r],
      enumerable: !0
    });
  },
  eS = (e, t, r, n) => {
    if (t && typeof t == "object" || typeof t == "function") for (let s of Sa(t)) !Z2.call(e, s) && s !== r && ya(e, s, {
      get: () => t[s],
      enumerable: !(n = X2(t, s)) || n.enumerable
    });
    return e;
  },
  tS = (e, t, r) => (r = e != null ? Y2(J2(e)) : {}, eS(t || !e || !e.__esModule ? ya(r, "default", {
    value: e,
    enumerable: !0
  }) : r, e)),
  fr = (e, t, r) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Ah("Object expected");
      var n, s;
      r && (n = t[Eh("asyncDispose")]), n === void 0 && (n = t[Eh("dispose")], r && (s = n)), typeof n != "function" && Ah("Object not disposable"), s && (n = function () {
        try {
          s.call(this);
        } catch (i) {
          return Promise.reject(i);
        }
      }), e.push([r, n, t]);
    } else r && e.push([r]);
    return t;
  },
  pr = (e, t, r) => {
    var n = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      s = o => t = r ? new n(o, t, "An error was suppressed during disposal") : (r = !0, o),
      i = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(i, c => (s(c), i()));
        } catch (c) {
          s(c);
        }
        if (r) throw t;
      };
    return i();
  };
function Y(e, t, r, n) {
  var s = arguments.length,
    i = s < 3 ? t : n === null ? n = Object.getOwnPropertyDescriptor(t, r) : n,
    o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(e, t, r, n);else for (var a = e.length - 1; a >= 0; a--) (o = e[a]) && (i = (s < 3 ? o(i) : s > 3 ? o(t, r, i) : o(t, r)) || i);
  return s > 3 && i && Object.defineProperty(t, r, i), i;
}
function si(e, t) {
  return function (r, n) {
    t(r, n, e);
  };
}
var h = k({
  "tslib.es6.js"() {}
});
function Th(e) {
  const t = e.split(".");
  if (t.length !== 4) return;
  let r = oi;
  for (const n of t) {
    if (!/^\d{1,3}$/.test(n)) return;
    const s = Number(n);
    if (!Number.isInteger(s) || s < 0 || s > 255) return;
    r = r << Mh | BigInt(s);
  }
  return {
    version: 4,
    value: r
  };
}
function ba(e) {
  if (e.length === 0) return [];
  const t = [],
    r = e.split(":");
  for (let n = 0; n < r.length; n++) {
    const s = r[n];
    if (s.length === 0) return;
    if (s.includes(".")) {
      if (n !== r.length - 1) return;
      const i = Th(s);
      if (!i) return;
      t.push(Number(i.value >> ai & Ea)), t.push(Number(i.value & Ea));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(s)) return;
    t.push(Number.parseInt(s, 16));
  }
  return t;
}
function rS(e) {
  const t = Et(e);
  if (t.length === 0 || t.includes(":::")) return;
  const r = t.indexOf("::");
  if (r === -1) {
    const l = ba(t);
    return !l || l.length !== 8 ? void 0 : {
      version: 6,
      value: l.reduce((u, d) => u << ai | BigInt(d), oi)
    };
  }
  if (t.indexOf("::", r + 1) !== -1) return;
  const n = t.slice(0, r),
    s = t.slice(r + 2),
    i = ba(n),
    o = ba(s);
  if (!i || !o) return;
  const a = i.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...i, ...new Array(8 - a).fill(0), ...o].reduce((l, u) => l << ai | BigInt(u), oi)
  };
}
function kh(e) {
  return Th(e) ?? rS(e);
}
function nS(e) {
  const t = Et(e);
  if (t === "*") return {
    kind: "matchAll"
  };
  if (t.includes("/")) {
    const r = t.lastIndexOf("/");
    if (r <= 0 || r === t.length - 1) return {
      kind: "invalidCidr"
    };
    const n = kh(t.slice(0, r));
    if (!n) return {
      kind: "invalidCidr"
    };
    const s = Number(t.slice(r + 1)),
      i = n.version === 4 ? 32 : 128;
    if (!Number.isInteger(s) || s < 0 || s > i) return {
      kind: "invalidCidr"
    };
    const o = BigInt(i - s);
    return {
      kind: "cidr",
      version: n.version,
      shift: o,
      shiftedNetwork: n.value >> o
    };
  }
  return t.startsWith("*.") ? {
    kind: "subdomainOrBase",
    suffix: t.slice(2)
  } : {
    kind: "exact",
    value: t
  };
}
function sS(e) {
  const t = Fn.get(e);
  if (t) return t;
  Fn.size >= ci && Fn.clear();
  const r = nS(e);
  return Fn.set(e, r), r;
}
function iS(e) {
  if ($r.has(e)) return $r.get(e);
  $r.size >= ci && $r.clear();
  const t = kh(e);
  return $r.set(e, t), t;
}
function oS(e, t) {
  switch (t.kind) {
    case "matchAll":
      return !0;
    case "invalidCidr":
      return !1;
    case "cidr":
      {
        const r = iS(e);
        return r !== void 0 && r.version === t.version && r.value >> t.shift === t.shiftedNetwork;
      }
    case "subdomainOrBase":
      return e === t.suffix || e.endsWith(`.${t.suffix}`);
    case "exact":
      return e === t.value;
  }
}
function aS(e, t) {
  return oS(Et(e), sS(t));
}
function wt(e) {
  try {
    const t = new URL(e),
      r = new URL(t.pathname, t.origin);
    return r.search = t.search, r.pathname.endsWith("/") && r.pathname.length > 1 && (r.pathname = r.pathname.slice(0, -1)), r.pathname === "/" ? r.origin + r.search : r.toString();
  } catch {
    return e.toLowerCase().trim();
  }
}
function Ih(e) {
  return {
    transportServerUrl: e,
    canonicalServerUrl: wt(e)
  };
}
function cS(e) {
  try {
    return new URL(wt(e)).hostname.toLowerCase();
  } catch {
    return;
  }
}
function lS(e) {
  const t = e.indexOf(":");
  if (t === -1) return e;
  const r = e.slice(t + 1);
  return /^\d+$/.test(r) ? e.slice(0, t) : e;
}
function uS(e) {
  return /\s/.test(e);
}
function Ph(e) {
  const t = Et(e);
  return t.length > 0 && t.length <= 253 && Dh.test(t);
}
function dS(e) {
  const t = Et(e);
  if (!$h.test(t)) return !1;
  try {
    return new URL(`https://[${t}]`), !0;
  } catch {
    return !1;
  }
}
function Oh(e) {
  const t = Et(e);
  return Uh.test(t) || dS(t);
}
function Lh(e, t) {
  return t === "" || e === "http:" && t === "80" || e === "https:" && t === "443";
}
function hS(e) {
  const t = Et(e);
  if (!Fh.test(t)) return !1;
  const [r] = t.split("/");
  return r !== void 0 && aS(r, t);
}
function fS(e) {
  const t = e.toLowerCase();
  return !t.includes("*") && (Ph(t) || Oh(t));
}
function pS(e) {
  try {
    const t = new URL(e);
    return t.protocol !== "http:" && t.protocol !== "https:" || t.hostname.length === 0 || t.username.length > 0 || t.password.length > 0 || t.hash !== "" ? !1 : fS(t.hostname);
  } catch {
    return !1;
  }
}
function Ch(e) {
  const t = new URL(e.pathname || "/", e.origin);
  if (t.search = e.search, t.pathname.endsWith("/") && t.pathname.length > 1 && (t.pathname = t.pathname.slice(0, -1)), t.pathname === "/" && t.search === "") {
    const i = e.protocol.toLowerCase(),
      o = e.hostname.toLowerCase();
    let a = `${i}//${o}`;
    return Lh(i, e.port) || (a += `:${e.port}`), a;
  }
  const r = e.protocol.toLowerCase(),
    n = e.hostname.toLowerCase();
  let s = `${r}//${n}`;
  return Lh(r, e.port) || (s += `:${e.port}`), `${s}${t.pathname}${t.search}`;
}
function ii(e) {
  if (e.includes("://")) return pS(e);
  const t = Et(e);
  return t === "*" || Nh.test(t) ? !0 : t.includes("/") ? hS(t) : Ph(t) || Oh(t);
}
function wa(e) {
  if (Fr.has(e)) return Fr.get(e);
  Fr.size >= ci && Fr.clear();
  const t = gS(e);
  return Fr.set(e, t), t;
}
function gS(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const r = t.lastIndexOf("/");
  if (!t.includes("://") && r > 0 && /^\d+$/.test(t.slice(r + 1).trim())) {
    const o = Et(t.slice(0, r)),
      a = t.slice(r + 1).trim(),
      c = `${o}/${a}`;
    return ii(c) ? c : void 0;
  }
  if (uS(t) || t.includes("#") || t.includes("@")) return;
  const n = t.indexOf("://");
  if (n !== -1) {
    const o = t.slice(0, n).toLowerCase();
    if (o !== "http" && o !== "https") return;
    try {
      const a = new URL(t);
      if (a.hostname.length === 0 || a.username.length > 0 || a.password.length > 0) return;
      const c = a.pathname !== "/" && a.pathname !== "",
        l = a.search !== "";
      if (a.hostname.includes("*")) return;
      if (!c && !l) {
        const u = Ch(a);
        return ii(u) ? u : void 0;
      } else {
        const u = Ch(a);
        return ii(u) ? u : void 0;
      }
    } catch {
      return;
    }
  } else if (t.includes("/")) return;
  const s = t.trim().toLowerCase(),
    i = lS(s);
  if (!(i.length === 0 || !ii(i)) && !(i !== s && i === "*")) return i;
}
function _S(e) {
  return (e ?? []).flatMap(t => {
    const r = wa(t);
    return r === void 0 ? [] : [r];
  });
}
function Et(e) {
  const t = e.trim().toLowerCase();
  return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
}
function mS(e) {
  return _S(e.mcpNetworkAllowlist);
}
function xh(e) {
  if (e?.enabled === !0 && e.mcpNetworkMode !== "no_sandbox") return e;
}
var oi,
  Mh,
  ai,
  Ea,
  Fn,
  $r,
  Hn,
  Dh,
  Nh,
  Bn,
  Uh,
  $h,
  Fh,
  ci,
  Fr,
  Qe = k({
    "mcp-url-utils.ts"() {
      "use strict";

      h(), oi = BigInt(0), Mh = BigInt(8), ai = BigInt(16), Ea = BigInt(65535), Fn = new Map(), $r = new Map(), Hn = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", Dh = new RegExp(`^(?:${Hn}\\.)*${Hn}$`), Nh = new RegExp(`^\\*\\.(?:${Hn}\\.)*${Hn}$`), Bn = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", Uh = new RegExp(`^${Bn}(?:\\.${Bn}){3}$`), $h = /^[0-9a-f:]+$/, Fh = new RegExp(`^(?:${Bn}(?:\\.${Bn}){3}|[0-9a-f:]+)\\/\\d{1,3}$`), ci = 2048, Fr = new Map();
    }
  });
function Aa(e) {
  return e.identifier === Ia.identifier && e.serverUrl === Ia.serverUrl;
}
function Ra(e) {
  if (e === void 0) return;
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  return /^\/rest-mcp\/([^/]+)\/mcp\/?$/.exec(t.pathname)?.[1];
}
function vS(e) {
  if (typeof e != "object" || e === null) return {};
  const t = e,
    r = typeof t.cursor_client_id == "string" && t.cursor_client_id.length > 0 ? t.cursor_client_id : void 0;
  let n;
  if (typeof t.cursor_authorization_params == "object" && t.cursor_authorization_params !== null) {
    const s = Object.entries(t.cursor_authorization_params).filter(i => typeof i[1] == "string");
    s.length > 0 && (n = Object.fromEntries(s));
  }
  return {
    ...(r !== void 0 ? {
      clientId: r
    } : {}),
    ...(t.cursor_omit_resource_indicator === !0 ? {
      omitResourceIndicator: !0
    } : {}),
    ...(t.cursor_omit_consent_prompt === !0 ? {
      omitConsentPrompt: !0
    } : {}),
    ...(n !== void 0 ? {
      authorizationParams: n
    } : {}),
    ...(t.cursor_rejects_custom_scheme_redirects === !0 ? {
      rejectsCustomSchemeRedirects: !0
    } : {}),
    ...(t.cursor_unauthenticated_connect === !0 ? {
      unauthenticatedConnect: !0
    } : {}),
    ...(t.cursor_loopback_ipv4 === !0 ? {
      loopbackIpv4: !0
    } : {}),
    ...(t.cursor_backend_only_token_exchange === !0 ? {
      backendOnlyTokenExchange: !0
    } : {})
  };
}
function yS(e) {
  return Ca.get(e.toLowerCase());
}
function Ta(e) {
  if (e === void 0) return;
  let t;
  try {
    t = new URL(e).hostname;
  } catch {
    return;
  }
  return yS(t);
}
function Hh(e) {
  return e.endsWith("/") ? e : `${e}/`;
}
async function Bh(e, t) {
  if (t === void 0) return;
  const r = new URL(e),
    n = new URL(t);
  if (r.origin !== n.origin || !Hh(r.pathname).startsWith(Hh(n.pathname))) throw new Error(`Protected resource ${t} does not match expected ${r.href} (or origin)`);
  return n;
}
function SS(e) {
  return e.hostname === "login.microsoftonline.com";
}
function bS(e) {
  const t = new Set(e.searchParams.getAll("prompt").flatMap(r => r.split(" ")).filter(r => r !== "" && r !== "consent"));
  e.searchParams.delete("prompt"), t.size > 0 && e.searchParams.set("prompt", [...t].join(" "));
}
function wS(e) {
  const t = new URL(st);
  return t.port = String(e), t.toString();
}
function ES(e, t) {
  return `${e}${gr}${t}`;
}
function AS(e) {
  if (e == null) return;
  const t = e.lastIndexOf(gr);
  if (t !== -1) return Na.get(e.slice(t + gr.length));
}
function RS(e) {
  const t = e.lastIndexOf(gr);
  return t === -1 || !Na.has(e.slice(t + gr.length)) ? e : e.slice(0, t);
}
function zh(e) {
  try {
    const t = new URL(e);
    if (t.protocol !== "http:") return !1;
    const r = t.hostname;
    return r === "localhost" || r === "127.0.0.1" || r === "[::1]";
  } catch {
    return !1;
  }
}
function Wh(e) {
  const t = e.redirectUrl ?? st;
  if (e.loopbackIpv4 !== !0 || !zh(t)) return t;
  const r = new URL(t);
  return r.hostname = tf, r.toString();
}
function TS(e, t) {
  if (e === void 0 || t === void 0 || t.length === 0) return !1;
  try {
    const r = new URL(e).hostname.toLowerCase();
    return t.some(n => n.toLowerCase() === r);
  } catch {
    return !1;
  }
}
function kS(e, t = Xh) {
  const r = new Set(),
    n = e !== void 0 && zh(e);
  return e && !n && r.add(e), r.add(t.portal), e === Da && r.add(t.grokBotBounce), r.add(st), e && n && r.add(e), Array.from(r);
}
var ka,
  Ia,
  Pa,
  Oa,
  Wt,
  li,
  Gh,
  ui,
  Kh,
  qh,
  IS,
  PS,
  La,
  Ca,
  jh,
  OS,
  LS,
  Vh,
  xa,
  Ma,
  CS,
  di,
  Yh,
  Xh,
  Da,
  st,
  Jh,
  Zh,
  zn,
  Qh,
  gr,
  ef,
  xS,
  Na,
  tf,
  MS,
  rf,
  DS,
  NS = k({
    "mcp.ts"() {
      "use strict";

      h(), ka = "cursor/requiresConfirmation", Ia = {
        identifier: "cursor-origin",
        serverUrl: "https://api.origin.cursor.com/mcp"
      }, Pa = "https://grok.com/connectors-oauth-exchange-code/", Oa = "https://x.com/i/connectors/oauth_callback", Wt = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, li = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [Pa, Oa]
      }, Gh = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, ui = "x-cursor-auth", Kh = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, qh = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, IS = new Set(Object.values(Kh)), PS = new Set(Object.values(qh)), La = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, Ca = new Map([["gmailmcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ...Wt,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", li], ["mcp.money-staging.x.com", li], ["mcp.money.x.com", li], ["connectors-gateway.grok.gcp.mouseion.dev", La], ["connectors-gateway.grok.com", La], ["mcp.hubspot.com", Gh], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), jh = "https://gtm-api.corp.anysphere.co", OS = new URL(jh), LS = new Set([...Ca].filter(([, e]) => e.provider === "google-workspace").map(([e]) => e)), Vh = "https://ptht05hbb1ssoooe.public.blob.vercel-storage.com/assets/uploads/cursorlogomcpv3.svg", xa = "anysphere.cursor-mcp", Ma = "/oauth/return", CS = `cursor://${xa}${Ma}`, di = "https://www.cursor.com/agents/mcp/oauth/callback", Yh = "https://www.cursor.com/bot/mcp/oauth/callback", Xh = {
        portal: di,
        grokBotBounce: Yh
      }, Da = "grokbot://mcp/oauth/callback", st = "http://localhost:8787/callback", Jh = "gb", Zh = "gw", zn = "gd", Qh = "xa", gr = ".t", ef = [18787, 28787, 31787], xS = `${gr}${zn}`, Na = new Map([[Jh, Da], [Zh, Pa], [zn, st], [Qh, Oa], ...ef.map(e => [`${zn}${e}`, wS(e)])]), tf = "127.0.0.1", MS = Wh({
        loopbackIpv4: !0
      }), rf = "/oauth/mcp-client.json", DS = `https://cursor.com${rf}`;
    }
  }),
  nf,
  US,
  sf,
  $S,
  of,
  FS,
  af,
  HS,
  cf,
  BS,
  lf,
  zS,
  uf,
  WS,
  df,
  GS,
  hf,
  KS,
  qS = k({
    "permissions.ts"() {
      "use strict";

      h(), nf = {
        ReadSpend: "team.spend.read",
        ReadTeamMemberSpend: "team.member_spend.read",
        ReadPrivacyMode: "team.privacy_mode.read",
        ReadSsoConfiguration: "team.sso.read",
        ReadTeamRules: "team.rules.read",
        ManageTeamRules: "team.rules.manage",
        ReadTeamHooks: "team.hooks.read",
        ManageTeamHooks: "team.hooks.manage",
        ReadCommitMetrics: "team.commit_metrics.read",
        ManageDirectoryGroups: "team.directory_groups.manage",
        ManageProtectedGitScopes: "team.protected_git_scopes.manage",
        ReadBackgroundComposers: "team.background_composers.read",
        ListTeamBackgroundComposers: "team.background_composers.list",
        ManageTeamBackgroundComposers: "team.background_composers.manage",
        ManageFullSelfDriving: "team.full_self_driving.manage",
        ManagePublicProfileSettings: "team.public_profile_settings.manage",
        ManageMemberSpendLimits: "team.member_spend_limits.manage",
        ManageTeamMcpServers: "team.mcp_servers.manage",
        ManageScimConfiguration: "team.scim_configuration.manage",
        ManageBillingGroups: "team.billing_groups.manage",
        ReadGroups: "team.groups.read",
        ManageGroups: "team.groups.manage",
        ReadTeamMembers: "team.members.read",
        ManageTeamMembers: "team.members.manage",
        ReadTeamMembership: "team.membership.read",
        ReadTeamInvites: "team.invites.read",
        ManageTeamInvites: "team.invites.manage",
        ManageTeamApiKeys: "team.api_keys.manage",
        ReadTeamRepos: "team.repos.read",
        ManageTeamRepos: "team.repos.manage",
        ReadTeamSettings: "team.settings.read",
        ManageTeamSettings: "team.settings.manage",
        ReadTeamBilling: "team.billing.read",
        ManageTeamBilling: "team.billing.manage",
        ReadAuditLogs: "team.audit_logs.read",
        ReadTeamAnalytics: "team.analytics.read",
        ManageTeamAnalytics: "team.analytics.manage",
        ManageTeamPrivacy: "team.privacy.manage",
        ReadTeamCommands: "team.commands.read",
        ManageTeamCommands: "team.commands.manage",
        ReadBugbot: "team.bugbot.read",
        ManageBugbot: "team.bugbot.manage",
        ReadTeamSharingSettings: "team.sharing_settings.read",
        ManageTeamSharingSettings: "team.sharing_settings.manage",
        ManageTeamBackgroundAgentSettings: "team.background_agent_settings.manage",
        ReadTeamPlugins: "team.plugins.read",
        ManageTeamPlugins: "team.plugins.manage",
        ReadTeamIntegrations: "team.integrations.read",
        ManageTeamIntegrations: "team.integrations.manage",
        ReadDataExports: "team.data_exports.read",
        ReadGithubIdentityMappings: "team.github_identity_mappings.read"
      }, US = Object.values(nf), sf = {
        ReadMembers: "organization.members.read",
        WriteMembers: "organization.members.write",
        ManageMemberships: "organization.memberships.manage",
        ManageOrganization: "organization.manage",
        ManageTeams: "organization.teams.manage",
        ReadGroups: "organization.groups.read",
        ManageGroups: "organization.groups.manage",
        ManageApiKeys: "organization.api_keys.manage",
        ManageIdentityProviders: "organization.identity_providers.manage",
        ReadSpend: "organization.spend.read",
        ReadAuditLogs: "organization.audit_logs.read",
        ReadBilling: "organization.billing.read",
        ManagePrivateInference: "organization.private_inference.manage"
      }, $S = Object.values(sf), of = {
        ReadAgentStore: "agent_store.read",
        WriteAgentStore: "agent_store.write",
        ShareAgentStore: "agent_store.share"
      }, FS = Object.values(of), af = {
        ReadAgentStoreShare: "agent_store_share.read"
      }, HS = Object.values(af), cf = {
        ReadGrokBotTemplate: "grok_bot_template.read",
        WriteGrokBotTemplate: "grok_bot_template.write",
        ShareGrokBotTemplate: "grok_bot_template.share",
        DeleteGrokBotTemplate: "grok_bot_template.delete"
      }, BS = Object.values(cf), lf = {
        ManageGrokBotAgent: "grok_bot_agent.manage",
        UseGrokBotAgent: "grok_bot_agent.use",
        ViewGrokBotAgent: "grok_bot_agent.view",
        ShareGrokBotAgent: "grok_bot_agent.share"
      }, zS = Object.values(lf), uf = {
        ManageKeyring: "keyring.manage",
        AttachKeyring: "keyring.attach"
      }, WS = Object.values(uf), df = {
        ManageEnvironmentSecurity: "environment.security.manage",
        ManageEnvironmentWorkload: "environment.workload.manage",
        UseEnvironment: "environment.use"
      }, GS = Object.values(df), hf = {
        ReadAgentServeDeployment: "agent_serve_deployment.read",
        DeployAgentServeDeployment: "agent_serve_deployment.deploy",
        ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
        ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
      }, KS = Object.values(hf);
    }
  }),
  Be = k({
    "index.ts"() {
      h(), NS(), qS();
    }
  });
function Ua(e, t) {
  return t?.[ka] !== !0 ? e : {
    ...e,
    [ka]: !0
  };
}
var $a = k({
    "mcp-tool-annotations.ts"() {
      "use strict";

      h(), Be();
    }
  }),
  hi,
  ff = k({
    "async-cache.ts"() {
      "use strict";

      h(), hi = class {
        constructor(e = 1e3 * 60 * 60 * 24) {
          this.ttl = e, this.staleDirty = !1, this.refreshGeneration = 0;
        }
        async get(e) {
          const t = performance.now();
          if (this.state && this.state.expiresAt > t && !this.staleDirty) return this.state.value;
          if (this.staleDirty && this.state) {
            const n = this.state.value;
            if (!this.refreshInFlight) {
              const s = this.refreshGeneration;
              let i;
              i = (async () => {
                try {
                  const o = await e();
                  if (s !== this.refreshGeneration) return;
                  this.state = {
                    expiresAt: performance.now() + this.ttl,
                    value: o
                  }, this.staleDirty = !1;
                } catch {} finally {
                  i && this.refreshInFlight === i && (this.refreshInFlight = void 0);
                }
              })(), this.refreshInFlight = i;
            }
            return n;
          }
          const r = await e();
          return this.state = {
            expiresAt: performance.now() + this.ttl,
            value: r
          }, this.staleDirty = !1, r;
        }
        invalidate() {
          this.refreshGeneration++, this.state = void 0, this.staleDirty = !1, this.refreshInFlight = void 0;
        }
        invalidateKeepingStale() {
          this.state && (this.staleDirty = !0);
        }
      };
    }
  });
function fi(e) {
  return /\b(timeout|timed out|deadline exceeded)\b/i.test(e);
}
var pi = k({
  "error-message-utils.ts"() {
    "use strict";

    h();
  }
});
function jS(e) {
  return /Failed to open SSE stream:?\s*$/i.test(e.trim());
}
function pf(e) {
  const t = e.code,
    n = (e instanceof Error || typeof e.message == "string" ? e.message : "").match(/\(HTTP (\d+)\)|Non-200 status code \((\d+)\)|\bHTTP\s+(\d{3})\b/i),
    s = n?.[1] ?? n?.[2] ?? n?.[3],
    i = s !== void 0 ? parseInt(s, 10) : void 0;
  if (typeof t == "number" && t >= 100) return i !== void 0 && Hr.has(i) && !Hr.has(t) ? i : t;
  if (typeof t == "string" && /^\d{3}$/.test(t)) {
    const o = Number.parseInt(t, 10);
    return o >= 100 && o <= 599 ? o : i;
  }
  return i;
}
function At(e) {
  if (!e || typeof e != "object") return;
  const t = pf(e);
  if (t !== void 0) return t;
  const r = e.cause;
  if (r && typeof r == "object") return pf(r);
}
function gf(e) {
  const t = e.message ?? "",
    r = At(e);
  if (jS(t)) return r !== void 0 && Hr.has(r);
  if (yf.test(t)) return !1;
  const s = e.code ?? e.cause?.code;
  return typeof s == "string" && gi.has(s) || r !== void 0 && Hr.has(r) ? !0 : _i.some(i => i.test(t));
}
function VS(e) {
  return Ef.some(t => t.test(e));
}
function YS(e) {
  for (const t of gi) if (e.includes(t)) return !0;
  return _i.some(t => t.test(e));
}
function _f(e) {
  return /MCP error -32000:\s*Connection closed/i.test(e.message ?? "");
}
function mf(e, t) {
  return [e, ...t].map(n => n.toLowerCase()).some(n => n.includes("mcp-remote"));
}
function XS(e, t, r, n, s) {
  if (e instanceof Error) {
    const a = e.code ?? e.cause?.code;
    if (typeof a == "string" && wf.has(a)) return !1;
    if (mf(n, s) && fi(e.message ?? "") || !_f(e) && gf(e)) return !0;
  }
  const i = t;
  if (i.trim().length > 0) {
    if (VS(i)) return !1;
    if (YS(i)) return !0;
  }
  return e instanceof Error && _f(e) && i.trim().length === 0 && !mf(n, s) ? !1 : !r;
}
function JS(e) {
  const r = e.code ?? e.cause?.code;
  if (typeof r == "string" && Sf.has(r)) return !0;
  const n = e.message ?? "";
  return bf.some(s => s.test(n));
}
var gi,
  vf,
  yf,
  _i,
  Sf,
  bf,
  Hr,
  Fa,
  wf,
  Ef,
  _r = k({
    "reconnect-manager.ts"() {
      "use strict";

      h(), Be(), pi(), gi = new Set(["EAI_AGAIN", "ECONNABORTED", "ECONNREFUSED", "ECONNRESET", "EHOSTUNREACH", "ENETDOWN", "ENETUNREACH", "ENOTFOUND", "EPIPE", "ETIMEDOUT", "EADDRNOTAVAIL", "UND_ERR_CONNECT_TIMEOUT"]), vf = /net::ERR_(?:NETWORK_CHANGED|NETWORK_IO_SUSPENDED|INTERNET_DISCONNECTED|CONNECTION_(?:RESET|CLOSED|ABORTED|FAILED|REFUSED|TIMED_OUT)|TIMED_OUT|ABORTED|NAME_NOT_RESOLVED|NAME_RESOLUTION_FAILED|DNS_TIMED_OUT|SOCKET_NOT_CONNECTED|ADDRESS_UNREACHABLE|TUNNEL_CONNECTION_FAILED|EMPTY_RESPONSE|HTTP2_(?:PROTOCOL_ERROR|PING_FAILED)|QUIC_PROTOCOL_ERROR)\b/, yf = /net::ERR_(?:CERT_[A-Z_]+|SSL_[A-Z_]+|BAD_SSL_[A-Z_]+|BLOCKED_BY_[A-Z_]+|DISALLOWED_URL_SCHEME|UNKNOWN_URL_SCHEME|INVALID_[A-Z_]+|ACCESS_DENIED|NETWORK_ACCESS_DENIED|PROXY_AUTH_[A-Z_]+|INSUFFICIENT_RESOURCES|OUT_OF_MEMORY)\b/, _i = [/fetch failed/i, /network error/i, /socket hang up/i, /client network socket disconnected/i, /connection (?:timed out|timeout|closed|terminated)/i, /request timed out/i, vf], Sf = new Set(["ECONNRESET", "EPIPE"]), bf = [/socket hang up/i, /client network socket disconnected/i, /connection (?:closed|terminated)/i, /ERR_STREAM_PREMATURE_CLOSE/i, /premature close/i, /net::ERR_(?:NETWORK_CHANGED|NETWORK_IO_SUSPENDED|CONNECTION_(?:RESET|CLOSED|ABORTED)|HTTP2_(?:PROTOCOL_ERROR|PING_FAILED)|QUIC_PROTOCOL_ERROR|EMPTY_RESPONSE)\b/], Hr = new Set([429, 502, 503, 504]), Fa = 8192, wf = new Set(["ENOENT", "EACCES", "ENOTDIR", "EPERM"]), Ef = [/cannot find module/i, /module not found/i, /syntaxerror/i, /command not found/i, /is not recognized as an internal or external command/i, /no such file or directory/i, /err_module_not_found/i];
    }
  });
async function ZS(e) {
  const t = [],
    r = new Set();
  let n;
  for (let s = 1;; s++) {
    const i = await e.fetchPage(n),
      o = e.itemsOf(i);
    t.push(...o);
    const a = e.nextCursorOf(i);
    if (!a || r.has(a)) return t;
    if (s >= Ha) throw new Error(`MCP list did not end after ${Ha} pages; refusing to keep paging`);
    r.add(a), n = a;
  }
}
var Ha,
  Af = k({
    "collect-paginated-mcp-list.ts"() {
      "use strict";

      h(), Ha = 1e3;
    }
  });
function QS(e) {
  Rf = e;
}
function Br(e) {
  return Rf?.getLogger(e) ?? Tf;
}
var Rf,
  Tf,
  zr = k({
    "logger.ts"() {
      "use strict";

      h(), Tf = {
        info: () => {},
        warn: () => {},
        error: () => {},
        debug: () => {}
      };
    }
  });
function e5(e) {
  const t = Br(e.identifier);
  if (e.level === "error") {
    const r = e.error instanceof Error ? e.error : e.error !== void 0 ? new Error(String(e.error)) : void 0;
    t.error(e.message, r, e.metadata);
    return;
  }
  if (e.level === "warn") {
    t.warn(e.message, e.metadata);
    return;
  }
  if (e.level === "debug") {
    t.debug?.(e.message, e.metadata);
    return;
  }
  t.info(e.message, e.metadata);
}
function Ba(e) {
  return Object.fromEntries(Object.entries(e).filter(([, t]) => t !== void 0));
}
function t5(e) {
  try {
    const t = new URL(e);
    return {
      host: t.host,
      origin: t.origin,
      pathname: t.pathname
    };
  } catch {
    return {
      host: null,
      origin: null,
      pathname: null
    };
  }
}
function Wn(e, t) {
  const r = t5(e),
    n = t?.includePath !== !1;
  return {
    host: r.host,
    origin: r.origin,
    path: n ? r.pathname : null
  };
}
function kf(e, t) {
  const r = Wn(e, t),
    n = {
      host: r.host,
      origin: r.origin
    };
  for (const s of t?.duplicateHostAs ?? []) n[s] = r.host;
  return n;
}
function If(e, t) {
  return Wn(e, t);
}
function Pf(e, t) {
  return Wn(e, t);
}
function r5(e) {
  return {
    mcpAuthMeta: e
  };
}
var Gt = k({
  "log-metadata.ts"() {
    "use strict";

    h(), zr();
  }
});
function Of(e) {
  const t = new TextEncoder().encode(e);
  let r = "";
  for (const s of t) r += String.fromCharCode(s);
  return (typeof btoa == "function" ? btoa(r) : Buffer.from(t).toString("base64")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");
}
function n5(e) {
  const t = e.padEnd(Math.ceil(e.length / 4) * 4, "=").replace(/-/g, "+").replace(/_/g, "/"),
    r = typeof atob == "function" ? atob(t) : Buffer.from(t, "base64").toString("binary"),
    n = Uint8Array.from(r, s => s.charCodeAt(0));
  return new TextDecoder().decode(n);
}
var za = k({
  "base64url.ts"() {
    "use strict";

    h();
  }
});
function ke({
  baseKey: e,
  identifier: t
}) {
  return `[${t}] ${e}`;
}
function mi({
  baseKey: e,
  serverUrl: t
}) {
  const r = wt(t);
  return `[url:${Of(r)}] ${e}`;
}
function Wa(e) {
  return `[oauth-attempt:${e}] ${ee.OAUTH_ATTEMPT_CLIENT_SECRET}`;
}
function Wr(e) {
  return `[oauth-attempt:${e}] ${ee.CODE_VERIFIER}`;
}
var ee,
  Ga = k({
    "mcp-oauth-keys.ts"() {
      "use strict";

      h(), Qe(), za(), za(), ee = {
        CODE_VERIFIER: "mcp_code_verifier",
        SERVER_URL: "mcp_server_url",
        TOKENS: "mcp_tokens",
        CLIENT_INFORMATION: "mcp_client_information",
        OAUTH_RETENTION: "mcp_oauth_retention",
        OAUTH_ATTEMPT: "mcp_oauth_attempt",
        OAUTH_ATTEMPT_CLIENT_SECRET: "mcp_oauth_attempt_client_secret",
        UPDATED_AT: "mcp_oauth_updated_at_ms",
        GRANT_HOLD: "mcp_grant_hold"
      };
    }
  });
function Lf(e, t) {
  const r = e?.access_token,
    n = typeof r == "string" ? r.length : 0,
    s = !!e?.refresh_token,
    i = typeof e?.expires_in == "number" && Number.isFinite(e.expires_in) ? e.expires_in : null,
    o = t?.expiresInIsFresh && i !== null ? Date.now() + Math.round(i * 1e3) : null,
    a = typeof e?.scope == "string" && e.scope.length > 0 ? e.scope : null;
  return {
    accessTokenLen: n,
    refreshTokenPresent: s,
    expiresAtTimestamp: o,
    grantedScope: a
  };
}
function Cf(e) {
  return kf(e, {
    includePath: !1,
    duplicateHostAs: ["serverUrlHost"]
  });
}
function s5(e) {
  return kf(e, {
    includePath: !1,
    duplicateHostAs: ["authUrlHost"]
  });
}
function i5(e) {
  const t = {};
  return e.processRegistryKey && (t.processRegistryKey = e.processRegistryKey), e.activeIdentifier && (t.activeIdentifier = e.activeIdentifier), e.resolvedConfigHash && (t.resolvedConfigHash = e.resolvedConfigHash), t;
}
function o5(e) {
  return e.isDefaultProfile || !e.profileId ? "profile:default" : `profile:${e.profileId}`;
}
function xf(e) {
  const r = (e.startsWith("[profile:") ? e.replace(/^\[profile:[^\]]+\] /, "") : e).match(/^\[([^\]]+)\] /);
  if (!r) return;
  const n = r[1];
  if (!(n.startsWith("url:") || n.startsWith("oauth-attempt:"))) return n;
}
function a5(e) {
  return (e.startsWith("[profile:") ? e.replace(/^\[profile:[^\]]+\] /, "") : e).match(/^\[url:([^\]]+)\] /)?.[1];
}
function c5(e) {
  const t = xf(e);
  if (t) return t;
  const r = a5(e);
  return r ? `url:${r}` : "unknown";
}
function Mf(e) {
  return e.includes(ee.TOKENS) ? "tokens" : e.includes(ee.CLIENT_INFORMATION) ? "client_information" : e.includes(ee.CODE_VERIFIER) ? "verifier" : "multiple";
}
function ye(e) {
  e5({
    identifier: e.identifier,
    level: e.level ?? "info",
    message: e.message ?? Df[e.event],
    metadata: r5({
      event: e.event,
      commandsVersion: e.commandsVersion ?? "process",
      mcpOAuthOwner: e.mcpOAuthOwner ?? "mcp_process",
      ...(e.fields ?? {})
    }),
    error: e.error
  });
}
function Gr(e) {
  ye({
    identifier: e.identifier,
    event: "mcp_oauth_credentials_cleared",
    level: e.level ?? "debug",
    commandsVersion: e.commandsVersion,
    mcpOAuthOwner: e.mcpOAuthOwner,
    fields: {
      reason: e.reason,
      clearScope: e.clearScope,
      storageKey: e.storageKey,
      hadRefreshToken: e.hadRefreshToken,
      ...(e.fields ?? {})
    }
  });
}