function J1_(e) {
  if (e instanceof Wo) return e.code === ps.PermissionDenied;
  if (!(e instanceof Error) || e.name !== "ConnectError") return !1;
  const t = e.code;
  return t === ps.PermissionDenied || t === "PermissionDenied";
}
var eT_ = W({
  "mcpToolServiceRefusal.js"() {
    "use strict";

    I(), fm();
  }
});
function LMh(e) {
  for (const [t, n] of N1t) e - n >= N9n && N1t.delete(t);
}
function tT_(e, t = Date.now()) {
  LMh(t), N1t.set(e, t);
}
function nT_(e = Date.now()) {
  return LMh(e), N1t.size > 0;
}
function NMh(e) {
  const t = {
    kind: "cloud-mcp",
    stateId: e
  };
  return vx(Ai.fromString(JSON.stringify(t)), !1, !0);
}
function $Ao(e) {
  let t;
  try {
    t = iN(e).toString();
  } catch {
    return;
  }
  try {
    const n = JSON.parse(t);
    return n.kind !== "cloud-mcp" || typeof n.stateId != "string" || n.stateId.length === 0 ? void 0 : n.stateId;
  } catch {
    return;
  }
}
function HAo(e, t, n, i = Date.now()) {
  for (const [r, s] of P1t) i - s.rememberedAtMs >= N9n && P1t.delete(r);
  P1t.set(e, {
    serverId: t,
    serverUrl: n,
    rememberedAtMs: i
  });
}
function WAo(e, {
  stateId: t,
  error: n
}) {
  const i = P1t.get(t);
  GAo.fire({
    stage: e,
    stateId: t,
    serverId: i?.serverId,
    serverUrl: i?.serverUrl,
    error: n
  }), e !== "started" && (P1t.delete(t), N1t.delete(t));
}
function OMh(e) {
  WAo("started", {
    stateId: e
  });
}
function FMh(e) {
  WAo("completed", {
    stateId: e
  });
}
function L9n({
  stateId: e,
  error: t
}) {
  WAo("failed", {
    stateId: e,
    error: t
  });
}
function iT_(e, t = Date.now()) {
  for (const [n, i] of Nzt) t - i >= N9n && Nzt.delete(n);
  P1t.delete(e), N1t.delete(e), Nzt.set(e, t);
}
function BMh(e, t = Date.now()) {
  const n = Nzt.get(e);
  return n === void 0 ? !1 : t - n >= N9n ? (Nzt.delete(e), !1) : !0;
}
var UMh,
  N9n,
  P1t,
  Nzt,
  gnr,
  GAo,
  L1t,
  N1t,
  LNe = W({
    "cloudMcpOAuthFlowState.js"() {
      "use strict";

      I(), Ct(), Fo(), UMh = 1800 * 1e3, N9n = UMh, P1t = new Map(), Nzt = new Map(), gnr = "This MCP sign-in was skipped in Cursor; start it again to connect.", GAo = new be(), L1t = GAo.event, N1t = new Map();
    }
  });
function rT_(e) {
  const t = KC(e).replace(/\\\*/g, ".*");
  return new RegExp(`^${t}$`, "i");
}
function sT_({
  remoteAuthority: e,
  policyValue: t
}) {
  if (t === void 0) return {
    allowed: !0
  };
  if (!e) return {
    allowed: !1,
    message: $Mh
  };
  const n = t.split(",").map(i => i.trim()).filter(Boolean);
  return n.length === 0 || n.some(i => rT_(i).test(e)) ? {
    allowed: !0
  } : {
    allowed: !1,
    message: `Agent is disabled in remote workspace "${e}" by your administrator. Open an approved remote workspace to use Agent.`
  };
}
var jAo,
  $Mh,
  O9n,
  fnr,
  F9n = W({
    "agentRemoteWorkspacePolicy.js"() {
      "use strict";

      I(), Ls(), Sn(), Mn(), nt(), jr(), jAo = "cursor.agent.remoteWorkspaceAuthorities", $Mh = "Agent is disabled in this local window by your administrator. Open this workspace in an approved remote workspace to use Agent.", O9n = vn("agentRemoteWorkspacePolicyService"), fnr = class {
        constructor(e, t) {
          this.configurationService = e, this.environmentService = t;
        }
        get decision() {
          const e = this.configurationService.inspect(jAo).policyValue;
          return sT_({
            remoteAuthority: this.environmentService.remoteAuthority,
            policyValue: e
          });
        }
      }, fnr = re([C(0, qt), C(1, nr)], fnr), un(O9n, fnr, 0);
    }
  }),
  rpe,
  vnr,
  dEe = W({
    "cursorAgentHostService.js"() {
      "use strict";

      I(), Xn(), hm(), Mn(), nt(), jr(), Ks(), qE(), F9n(), rpe = Zu("cursorAgentHostEnablementService"), vnr = class {
        constructor(e, t, n, i, r) {
          const s = !Dc.localMode && r.enablement === "enabled";
          let o = !1;
          if (!Dc.localMode) try {
            o = e.checkFeatureGate("cursor_agent_host", {
              disableExposureLog: s
            });
          } catch (c) {
            t.error('[CursorAgentHostEnablementService] Error checking feature gate "cursor_agent_host":', c);
          }
          const a = i.isGlass === !0 || n.decision.allowed;
          this._agentHostEnabled = (o || s) && a, t.info(`[CursorAgentHostEnablementService] cursor_agent_host gate is ${o ? "enabled" : "disabled"}, private inference is ${s ? "enabled" : "disabled"}, remote-workspace policy is ${a ? "allowed" : "denied"}, effective agent-host topology is ${this._agentHostEnabled ? "enabled" : "disabled"}`);
        }
        isCursorAgentHostEnabled() {
          return this._agentHostEnabled;
        }
      }, vnr = re([C(0, zr), C(1, Gn), C(2, O9n), C(3, nr), C(4, A1)], vnr), un(rpe, vnr, 0, 1);
    }
  });
function HMh(e) {
  const t = e.split(".");
  if (t.length !== 4) return;
  let n = bnr;
  for (const i of t) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << JMh | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function VAo(e) {
  if (e.length === 0) return [];
  const t = [],
    n = e.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = HMh(r);
      if (!s) return;
      t.push(Number(s.value >> ynr & KAo)), t.push(Number(s.value & KAo));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    t.push(Number.parseInt(r, 16));
  }
  return t;
}
function oT_(e) {
  const t = tne(e);
  if (t.length === 0 || t.includes(":::")) return;
  const n = t.indexOf("::");
  if (n === -1) {
    const l = VAo(t);
    return !l || l.length !== 8 ? void 0 : {
      version: 6,
      value: l.reduce((u, h) => u << ynr | BigInt(h), bnr)
    };
  }
  if (t.indexOf("::", n + 1) !== -1) return;
  const i = t.slice(0, n),
    r = t.slice(n + 2),
    s = VAo(i),
    o = VAo(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((l, u) => l << ynr | BigInt(u), bnr)
  };
}
function WMh(e) {
  return HMh(e) ?? oT_(e);
}
function aT_(e) {
  const t = tne(e);
  if (t === "*") return {
    kind: "matchAll"
  };
  if (t.includes("/")) {
    const n = t.lastIndexOf("/");
    if (n <= 0 || n === t.length - 1) return {
      kind: "invalidCidr"
    };
    const i = WMh(t.slice(0, n));
    if (!i) return {
      kind: "invalidCidr"
    };
    const r = Number(t.slice(n + 1)),
      s = i.version === 4 ? 32 : 128;
    if (!Number.isInteger(r) || r < 0 || r > s) return {
      kind: "invalidCidr"
    };
    const o = BigInt(s - r);
    return {
      kind: "cidr",
      version: i.version,
      shift: o,
      shiftedNetwork: i.value >> o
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
function cT_(e) {
  const t = $9n.get(e);
  if (t) return t;
  $9n.size >= G9n && $9n.clear();
  const n = aT_(e);
  return $9n.set(e, n), n;
}
function lT_(e) {
  if (Fzt.has(e)) return Fzt.get(e);
  Fzt.size >= G9n && Fzt.clear();
  const t = WMh(e);
  return Fzt.set(e, t), t;
}
function uT_(e, t) {
  switch (t.kind) {
    case "matchAll":
      return !0;
    case "invalidCidr":
      return !1;
    case "cidr":
      {
        const n = lT_(e);
        return n !== void 0 && n.version === t.version && n.value >> t.shift === t.shiftedNetwork;
      }
    case "subdomainOrBase":
      return e === t.suffix || e.endsWith(`.${t.suffix}`);
    case "exact":
      return e === t.value;
  }
}
function qAo(e, t) {
  return uT_(tne(e), cT_(t));
}
function hEe(e) {
  try {
    const t = new URL(e),
      n = new URL(t.pathname, t.origin);
    return n.search = t.search, n.pathname.endsWith("/") && n.pathname.length > 1 && (n.pathname = n.pathname.slice(0, -1)), n.pathname === "/" ? n.origin + n.search : n.toString();
  } catch {
    return e.toLowerCase().trim();
  }
}
function dT_(e) {
  let t;
  try {
    t = new URL(e).hostname.toLowerCase();
  } catch {
    return "invalid";
  }
  const n = t.split(".").filter(i => i.length > 0);
  return n.length <= 2 ? n.join(".") || "invalid" : n.slice(-2).join(".");
}
function hT_(e) {
  if (e === void 0 || e.trim().length === 0) return "unknown";
  const t = dT_(e);
  return eDh.has(t) ? t : "other";
}
function pT_(e) {
  const t = e.indexOf(":");
  if (t === -1) return e;
  const n = e.slice(t + 1);
  return /^\d+$/.test(n) ? e.slice(0, t) : e;
}
function GMh(e) {
  return /\s/.test(e);
}
function jMh(e) {
  const t = tne(e);
  return t.length > 0 && t.length <= 253 && tDh.test(t);
}
function mT_(e) {
  const t = tne(e);
  if (!rDh.test(t)) return !1;
  try {
    return new URL(`https://[${t}]`), !0;
  } catch {
    return !1;
  }
}
function VMh(e) {
  const t = tne(e);
  return iDh.test(t) || mT_(t);
}
function qMh(e, t) {
  return t === "" || e === "http:" && t === "80" || e === "https:" && t === "443";
}
function gT_(e) {
  const t = tne(e);
  if (!sDh.test(t)) return !1;
  const [n] = t.split("/");
  return n !== void 0 && qAo(n, t);
}
function fT_(e) {
  const t = e.toLowerCase();
  return !t.includes("*") && (jMh(t) || VMh(t));
}
function vT_(e) {
  try {
    const t = new URL(e);
    return t.protocol !== "http:" && t.protocol !== "https:" || t.hostname.length === 0 || t.username.length > 0 || t.password.length > 0 || t.hash !== "" ? !1 : fT_(t.hostname);
  } catch {
    return !1;
  }
}
function zMh(e) {
  const t = new URL(e.pathname || "/", e.origin);
  if (t.search = e.search, t.pathname.endsWith("/") && t.pathname.length > 1 && (t.pathname = t.pathname.slice(0, -1)), t.pathname === "/" && t.search === "") {
    const s = e.protocol.toLowerCase(),
      o = e.hostname.toLowerCase();
    let a = `${s}//${o}`;
    return qMh(s, e.port) || (a += `:${e.port}`), a;
  }
  const n = e.protocol.toLowerCase(),
    i = e.hostname.toLowerCase();
  let r = `${n}//${i}`;
  return qMh(n, e.port) || (r += `:${e.port}`), `${r}${t.pathname}${t.search}`;
}
function _nr(e) {
  if (e.includes("://")) return vT_(e);
  const t = tne(e);
  return t === "*" || nDh.test(t) ? !0 : t.includes("/") ? gT_(t) : jMh(t) || VMh(t);
}
function B9n(e) {
  if (Bzt.has(e)) return Bzt.get(e);
  Bzt.size >= G9n && Bzt.clear();
  const t = _T_(e);
  return Bzt.set(e, t), t;
}
function _T_(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const n = t.lastIndexOf("/");
  if (!t.includes("://") && n > 0 && /^\d+$/.test(t.slice(n + 1).trim())) {
    const o = tne(t.slice(0, n)),
      a = t.slice(n + 1).trim(),
      c = `${o}/${a}`;
    return _nr(c) ? c : void 0;
  }
  if (GMh(t) || t.includes("#") || t.includes("@")) return;
  const i = t.indexOf("://");
  if (i !== -1) {
    const o = t.slice(0, i).toLowerCase();
    if (o !== "http" && o !== "https") return;
    try {
      const a = new URL(t);
      if (a.hostname.length === 0 || a.username.length > 0 || a.password.length > 0) return;
      const c = a.pathname !== "/" && a.pathname !== "",
        l = a.search !== "";
      if (a.hostname.includes("*")) return;
      if (!c && !l) {
        const u = zMh(a);
        return _nr(u) ? u : void 0;
      } else {
        const u = zMh(a);
        return _nr(u) ? u : void 0;
      }
    } catch {
      return;
    }
  } else if (t.includes("/")) return;
  const r = t.trim().toLowerCase(),
    s = pT_(r);
  if (!(s.length === 0 || !_nr(s)) && !(s !== r && s === "*")) return s;
}
function U9n(e, t) {
  if (!e.includes("*")) return e === t;
  const i = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(t);
}
function bT_(e, t) {
  return !e.includes("*") && tne(e) === tne(t);
}
function KMh(e) {
  return e.endsWith("/") && e.length > 1 ? e.slice(0, -1) : e;
}
function yT_(e, t) {
  return U9n(e, t) || U9n(KMh(e), KMh(t));
}
function ST_(e, t, n) {
  return e === "" ? n.allowRequestQueryWhenPatternOmitsQuery || t === "" : U9n(e, t);
}
function kT_(e) {
  try {
    const t = new URL(e);
    return t.username !== "" || t.password !== "" || t.pathname !== "/" || t.search !== "" || t.hash !== "" ? void 0 : `${t.protocol}//${t.host}/*`;
  } catch {
    return;
  }
}
function wT_(e, t, n) {
  const i = zAo(t);
  if (!i) return !1;
  let r;
  try {
    r = new URL(e);
  } catch {
    return !1;
  }
  return r.username !== "" || r.password !== "" || i.username !== "" || i.password !== "" || r.protocol !== i.protocol || r.port !== i.port || !bT_(r.hostname, i.hostname) ? !1 : yT_(r.pathname, i.pathname) && ST_(r.search, i.search, n);
}
function YMh(e, t) {
  return wT_(e, t, {
    allowRequestQueryWhenPatternOmitsQuery: !0
  });
}
function CT_(e) {
  const t = e.indexOf("[");
  return t === -1 ? !1 : e.indexOf("]", t) === -1;
}
function zAo(e) {
  const t = e.trim();
  if (t.length === 0 || GMh(t) || CT_(t)) return;
  const n = XMh(t);
  if (n && !(n.protocol !== "http:" && n.protocol !== "https:") && !(n.username !== "" || n.password !== "") && n.hostname.length !== 0 && !(tne(n.hostname).includes(":") && !t.includes("["))) {
    if (t.includes("[")) {
      const i = t.indexOf("["),
        r = t.indexOf("]", i);
      if (r === -1) return;
      const s = t.slice(i + 1, r);
      if (tne(n.hostname) !== tne(s)) return;
    }
    return n;
  }
}
function TT_(e, t) {
  if (U9n(e, t)) return !0;
  let n;
  return Uzt.has(t) ? n = Uzt.get(t) : (Uzt.size >= G9n && Uzt.clear(), n = XMh(t), Uzt.set(t, n)), n ? qAo(n.hostname, e) : !1;
}
function ET_(e, t) {
  const n = zAo(t);
  if (!n) return !1;
  if (!e.includes("://")) return qAo(tne(n.hostname), e);
  if (YMh(e, t)) return !0;
  const i = kT_(e);
  return i !== void 0 && YMh(i, t);
}
function IT_(e) {
  return (e ?? []).flatMap(t => {
    const n = B9n(t);
    return n === void 0 ? [] : [n];
  });
}
function tne(e) {
  const t = e.trim().toLowerCase();
  return t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t;
}
function XMh(e) {
  const t = e.trim();
  if (t.length === 0) return;
  const n = t.includes("://") ? t : `https://${t}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
function xT_(e) {
  return IT_(e.mcpNetworkAllowlist);
}
function AT_(e, t) {
  if (t.enabled !== !0) return {
    allowed: !0
  };
  if (t.mcpNetworkMode === "no_sandbox") return {
    allowed: !0
  };
  if (!zAo(e)) return {
    allowed: !1,
    message: t.blockMessage ?? YAo
  };
  const n = xT_(t);
  return n.length > 0 && n.some(i => ET_(i, e)) ? {
    allowed: !0
  } : {
    allowed: !1,
    message: t.blockMessage ?? YAo
  };
}
function RT_(e, t) {
  const n = AT_(e, t);
  return n.allowed ? void 0 : n.message;
}
function MT_(e) {
  return e === "allow_all" || e === "allowlist" || e === "deny_all" || e === "no_sandbox" ? e : void 0;
}
function Ozt(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function DT_(e) {
  const t = e.indexOf("://");
  if (t === -1) return !1;
  const n = e.slice(t + 3),
    i = n.indexOf("/");
  return i === -1 ? n.includes("?") : n.slice(i).includes("*");
}
function PT_(e) {
  const t = e.trim();
  if (t.length === 0) return;
  if (DT_(t)) {
    const c = t.indexOf("://");
    if (c !== -1) {
      const l = t.slice(c + 3).split(/[/?#]/, 1)[0];
      if (l?.includes("*")) {
        const u = l.replace(/:\d+$/, ""),
          h = B9n(u);
        if (h !== void 0) return h;
      }
    }
    return;
  }
  if (!t.includes("://") && t.includes("*") && t !== "*" && !t.startsWith("*.")) return;
  const n = B9n(e);
  if (n !== void 0) return n;
  const i = e.indexOf("://");
  if (i === -1) return;
  const r = e.slice(0, i).toLowerCase();
  if (r !== "http" && r !== "https") return;
  const s = e.slice(i + 3).split(/[/?#]/, 1)[0];
  if (s === void 0 || s.includes("@")) return;
  const o = s.replace(/:\d+$/, ""),
    a = B9n(o);
  if (a !== void 0) return a;
  try {
    return B9n(new URL(e).hostname);
  } catch {
    return;
  }
}
function LT_(e) {
  if (e?.allowUserOverrideMcpServers !== !0) return;
  const t = (e.deniedMcpServers ?? []).flatMap(n => {
    const i = Ozt(n.serverUrl),
      r = i === void 0 ? void 0 : PT_(i);
    return r === void 0 ? [] : [r];
  });
  return t.length > 0 ? t : void 0;
}
function ZMh(e) {
  return Ozt(e)?.toLowerCase();
}
function NT_(e, t) {
  const n = ZMh(e.builtinServer),
    i = ZMh(t.builtinServer);
  if (n !== void 0 || i !== void 0) return n !== void 0 && n === i;
  const r = Ozt(e.command),
    s = Ozt(e.serverUrl);
  if (r === void 0 && s === void 0) return !1;
  const o = r === void 0 || t.command !== void 0 && U9n(r, t.command),
    a = s === void 0 || t.url !== void 0 && TT_(s, t.url);
  return o && a;
}
function OT_(e, t) {
  return e?.find(n => NT_(n, t));
}
function QMh(e, t, n) {
  return n?.command !== void 0 && n.url === void 0 && t === void 0 && e?.allowUserOverrideMcpServers === !0;
}
function FT_({
  allowedMcpConfiguration: e,
  matchedServer: t,
  server: n
}) {
  return n === void 0 ? (e?.allowedMcpServers?.length ?? 0) > 0 : t !== void 0 ? !0 : QMh(e, t, n);
}
function BT_(e, t, n) {
  return e === void 0 ? n : [...(e.networkAllowlist ?? []), ...(Ozt(e.serverUrl) !== void 0 && t.url !== void 0 ? [t.url] : [])];
}
function UT_(e, t) {
  if (!(Ozt(e?.command) === void 0 || t.command === void 0 || t.url !== void 0)) return MT_(e?.networkMode) ?? "no_sandbox";
}
function $T_({
  allowedMcpConfiguration: e,
  server: t,
  localAgentNetworkAllowlist: n,
  blockMessage: i,
  unmatchedServerAllowlist: r,
  aggregateManagedServerNetworkAllowlists: s = !0,
  stdioPlatform: o,
  unsandboxUserExtensionStdio: a
}) {
  const c = e?.allowedMcpServers,
    l = LT_(e),
    u = t === void 0 ? void 0 : OT_(c, t),
    h = QMh(e, u, t),
    p = FT_({
      allowedMcpConfiguration: e,
      matchedServer: u,
      server: t
    }) || (t === void 0 ? l !== void 0 : !1),
    g = t === void 0 ? s ? c?.flatMap(E => E.networkAllowlist ?? []) : void 0 : h ? [] : BT_(u, t, r),
    b = h && o === "win32" && a === !0;
  let y;
  t === void 0 ? y = void 0 : b ? y = "no_sandbox" : h ? y = "allow_all" : y = UT_(u, t);
  const w = t === void 0 || h ? l : void 0;
  return {
    enabled: p,
    mcpNetworkAllowlist: g,
    ...(y !== void 0 ? {
      mcpNetworkMode: y
    } : {}),
    ...(w !== void 0 ? {
      mcpNetworkDenylist: w
    } : {}),
    ...(n !== void 0 ? {
      localAgentNetworkAllowlist: n
    } : {}),
    ...(i !== void 0 ? {
      blockMessage: i
    } : {}),
    ...(b ? {
      win32UserExtensionUnsandbox: !0
    } : {})
  };
}
var bnr,
  JMh,
  ynr,
  KAo,
  $9n,
  Fzt,
  eDh,
  YAo,
  H9n,
  tDh,
  nDh,
  W9n,
  iDh,
  rDh,
  sDh,
  G9n,
  Bzt,
  Uzt,
  Snr = W({
    "mcp-url-utils.ts"() {
      I(), bnr = BigInt(0), JMh = BigInt(8), ynr = BigInt(16), KAo = BigInt(65535), $9n = new Map(), Fzt = new Map(), eDh = new Set(["airtable.com", "anysphere.co", "api.aws", "apify.com", "asana.com", "ashbyhq.com", "atlassian.com", "atlassian.net", "azuredatabricks.net", "box.com", "buildkite.com", "calendly.com", "canva.com", "clickhouse.cloud", "clickup.com", "cloudflare.com", "composio.dev", "context7.com", "cursor.com", "cursor.sh", "cursorapi.com", "databricks.com", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "dropbox.com", "elevenlabs.io", "exa.ai", "figma.com", "firecrawl.dev", "github.com", "githubcopilot.com", "gitlab.com", "google.com", "googleapis.com", "granola.ai", "hex.tech", "hubspot.com", "huggingface.co", "intercom.com", "linear.app", "monday.com", "neon.tech", "notion.com", "plain.com", "posthog.com", "prisma.io", "railway.com", "ramp.com", "render.com", "salesforce.com", "sentry.dev", "sentry.io", "slack.com", "snowflakecomputing.com", "spacelift.io", "statsig.com", "stripe.com", "supabase.com", "todoist.net", "vercel.com", "workos.com", "x.ai", "x.com", "zapier.com"]), YAo = "Blocked by MCP Network Admin Server Controls", H9n = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", tDh = new RegExp(`^(?:${H9n}\\.)*${H9n}$`), nDh = new RegExp(`^\\*\\.(?:${H9n}\\.)*${H9n}$`), W9n = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", iDh = new RegExp(`^${W9n}(?:\\.${W9n}){3}$`), rDh = /^[0-9a-f:]+$/, sDh = new RegExp(`^(?:${W9n}(?:\\.${W9n}){3}|[0-9a-f:]+)\\/\\d{1,3}$`), G9n = 2048, Bzt = new Map(), Uzt = new Map();
    }
  });
function O1t(e) {
  const n = e.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "").replace(/\.+/g, ".");
  return n === "." || n === ".." ? n.replace(/\./g, "_") : n.length === 0 ? "_" : n;
}
var j9n = W({
    "mcpUtils.js"() {
      "use strict";

      I(), Snr();
    }
  }),
  XAo,
  oDh = W({
    "mcp_tool_connectweb.js"() {
      "use strict";

      I(), PNe(), yi(), XAo = {
        typeName: "aiserver.v1.McpToolService",
        methods: {
          listMcpTools: {
            name: "ListMcpTools",
            I: PAo,
            O: XRh,
            kind: se.Unary
          },
          callMcpTool: {
            name: "CallMcpTool",
            I: ZRh,
            O: aMh,
            kind: se.ServerStreaming
          },
          respondToMcpElicitation: {
            name: "RespondToMcpElicitation",
            I: uMh,
            O: dMh,
            kind: se.Unary
          },
          migrateMcpOAuthGrant: {
            name: "MigrateMcpOAuthGrant",
            I: pMh,
            O: mMh,
            kind: se.Unary
          },
          setMcpServerPlacement: {
            name: "SetMcpServerPlacement",
            I: P9n,
            O: wMh,
            kind: se.Unary
          },
          addMcpServer: {
            name: "AddMcpServer",
            I: mnr,
            O: AMh,
            kind: se.Unary
          },
          updateMcpServer: {
            name: "UpdateMcpServer",
            I: FAo,
            O: MMh,
            kind: se.Unary
          },
          deleteMcpServer: {
            name: "DeleteMcpServer",
            I: BAo,
            O: DMh,
            kind: se.Unary
          },
          setMcpServerEnabled: {
            name: "SetMcpServerEnabled",
            I: UAo,
            O: PMh,
            kind: se.Unary
          }
        }
      };
    }
  }),
  F1t,
  knr,
  $zt = W({
    "mcpToolServiceClient.js"() {
      "use strict";

      I(), oDh(), we(), Mn(), nt(), lT(), F1t = Zu("mcpToolServiceClient"), knr = class extends Ee {
        constructor(e) {
          super(), this.backendClient = this._register(e.createInstance(fb, {
            service: XAo
          }));
        }
        client() {
          return this.backendClient.get();
        }
      }, knr = re([C(0, wt)], knr), un(F1t, knr, 1, 1);
    }
  });
function HT_(e) {
  const t = e.split(":", 1)[0];
  return _Dh.has(t) ? t : "other";
}
function WT_(e, t = CDh) {
  return !(t && e === !1);
}
function y4(e) {
  if (!(e === void 0 || e.trim().length === 0)) return hEe(e);
}
function aDh(e) {
  switch (e) {
    case "connected":
    case "needsAuth":
    case "error":
    case "loading":
      return e;
    default:
      return "loading";
  }
}
function GT_(e) {
  if (!(e === void 0 || e.length === 0)) try {
    const t = JSON.parse(e);
    return t !== null && typeof t == "object" && !Array.isArray(t) ? t : void 0;
  } catch {
    return;
  }
}
function jT_(e) {
  return {
    serverIdentifier: e.serverIdentifier,
    rowServerIdentifier: e.rowServerIdentifier || e.serverIdentifier,
    accountLabel: e.accountLabel || "default",
    url: e.url,
    normalizedUrl: y4(e.url),
    servedBy: e.servedBy,
    status: aDh(e.status),
    tools: e.tools.map(t => {
      const n = GT_(t.annotationsJson);
      return {
        name: t.toolName || t.name,
        description: t.description,
        ...(n !== void 0 ? {
          annotations: n
        } : {})
      };
    })
  };
}
function VT_(e) {
  switch (e) {
    case rye.SERVER:
      return "server";
    case rye.CLIENT:
      return "client";
    default:
      return "undecided";
  }
}
function qT_(e) {
  switch (e) {
    case i$e.EXPLICIT:
      return "explicit";
    case i$e.TEAM_DEFAULT:
      return "team_default";
    case i$e.LOCAL_OVERRIDE:
      return "local_override";
    case i$e.PROBE:
      return "probe";
    case i$e.MANUAL:
      return "manual";
    case i$e.LOGIN:
      return "login";
    case i$e.CLIENT_PROBE:
      return "client_probe";
    default:
      return "none";
  }
}
function zT_(e) {
  switch (e) {
    case M9n.SERVER_CAPABLE:
      return "server_capable";
    case M9n.UNREACHABLE:
      return "unreachable";
    case M9n.INCONCLUSIVE:
      return "inconclusive";
    default:
      return "none";
  }
}
function KT_(e) {
  return typeof e == "number" ? TDh[e] ?? "unspecified" : "unspecified";
}
function YT_(e) {
  switch (e) {
    case R9n.OWNER:
      return "owner";
    case R9n.TEAM_ADMIN:
      return "team_admin";
    case R9n.NONE:
      return "none";
    default:
      return "unspecified";
  }
}
function XT_(e) {
  const t = zT_(e.placementProbe);
  return {
    rowServerIdentifier: e.rowServerIdentifier || e.serverIdentifier,
    serverIdentifier: e.serverIdentifier,
    displayName: e.displayName,
    url: e.url,
    normalizedUrl: y4(e.url),
    servedBy: e.servedBy,
    placement: VT_(e.placement),
    source: qT_(e.placementSource),
    probe: t,
    probeReason: t === "none" ? "" : e.placementProbeReason,
    overriddenDeclared: e.overriddenDeclaredPlacement,
    rowKind: KT_(e.rowKind),
    viewerCanDecide: WT_(e.viewerCanDecide),
    localOverride: YT_(e.localOverride),
    status: aDh(e.status)
  };
}
function ZT_(e) {
  const t = new Map();
  for (const n of e) {
    if (n.serverIdentifier.length === 0) continue;
    const i = n.rowServerIdentifier || n.serverIdentifier,
      r = (n.accountLabel || "default") === "default",
      s = t.get(i);
    (s === void 0 || r && !s.isDefault) && t.set(i, {
      server: n,
      isDefault: r
    });
  }
  return [...t.values()].map(n => XT_(n.server));
}
function cDh(e, t, n, i) {
  const r = new Set(),
    s = new Set();
  for (const o of e) r.add(o.serverIdentifier), r.add(o.rowServerIdentifier), o.normalizedUrl !== void 0 && s.add(o.normalizedUrl);
  return {
    source: n,
    rows: e,
    listedRows: t,
    serverPlacedIdentifiers: r,
    serverPlacedUrls: s,
    fetchedAtMs: i
  };
}
function QT_(e) {
  const t = new Map();
  for (const n of e) {
    const i = t.get(n.rowServerIdentifier);
    (i === void 0 || n.accountLabel === "default" && i.accountLabel !== "default") && t.set(n.rowServerIdentifier, n);
  }
  return [...t.values()].map(n => ({
    rowServerIdentifier: n.rowServerIdentifier,
    serverIdentifier: n.serverIdentifier,
    displayName: "",
    url: n.url,
    normalizedUrl: n.normalizedUrl,
    servedBy: n.servedBy,
    placement: "server",
    source: "none",
    probe: "none",
    probeReason: "",
    overriddenDeclared: !1,
    rowKind: "unspecified",
    viewerCanDecide: !0,
    localOverride: "unspecified",
    status: n.status
  }));
}
function JT_(e, t) {
  const n = [];
  for (const i of e.servers) i.placement !== rye.SERVER || i.serverIdentifier.length === 0 || n.push(jT_(i));
  return cDh(n, ZT_(e.servers), "listing", t);
}
function eE_(e) {
  const t = {
    version: JAo,
    fetchedAtMs: e.fetchedAtMs ?? 0,
    rows: e.rows.map(n => ({
      serverIdentifier: n.serverIdentifier,
      rowServerIdentifier: n.rowServerIdentifier,
      accountLabel: n.accountLabel,
      url: n.url,
      servedBy: n.servedBy
    }))
  };
  return JSON.stringify(t);
}
function tE_(e) {
  if (e === void 0 || e.length === 0) return;
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (t === null || typeof t != "object") return;
  const n = t;
  if (n.version !== JAo || !Array.isArray(n.rows) || typeof n.fetchedAtMs != "number") return;
  const i = [];
  for (const r of n.rows) {
    if (r === null || typeof r != "object") return;
    const s = r;
    if (typeof s.serverIdentifier != "string" || s.serverIdentifier.length === 0 || typeof s.url != "string") return;
    i.push({
      serverIdentifier: s.serverIdentifier,
      rowServerIdentifier: typeof s.rowServerIdentifier == "string" && s.rowServerIdentifier.length > 0 ? s.rowServerIdentifier : s.serverIdentifier,
      accountLabel: typeof s.accountLabel == "string" && s.accountLabel.length > 0 ? s.accountLabel : "default",
      url: s.url,
      normalizedUrl: y4(s.url),
      servedBy: typeof s.servedBy == "number" ? s.servedBy : 0,
      status: "loading",
      tools: []
    });
  }
  return cDh(i, QT_(i), "persisted", n.fetchedAtMs);
}
function ZAo(e, t) {
  if (t.declaredPlacement === "client") return !1;
  if (e.serverPlacedIdentifiers.has(t.identifier)) return !0;
  const n = y4(t.url);
  return n !== void 0 && e.serverPlacedUrls.has(n);
}
function lDh(e, t) {
  const n = e.rows.filter(s => s.serverIdentifier === t.identifier || s.rowServerIdentifier === t.identifier),
    i = y4(t.url),
    r = n.length > 0 ? n : i === void 0 ? [] : e.rows.filter(s => s.normalizedUrl === i);
  return r.find(s => s.serverIdentifier === t.identifier) ?? r.find(s => s.accountLabel === "default") ?? r[0];
}
function uDh(e, t) {
  const n = e.listedRows.find(r => r.rowServerIdentifier === t.identifier || r.serverIdentifier === t.identifier);
  if (n !== void 0) return n;
  const i = y4(t.url);
  return i === void 0 ? void 0 : e.listedRows.find(r => r.normalizedUrl === i);
}
function wnr(e) {
  return {
    identifier: e.identifier,
    url: e.url,
    isHttp: e.type === "streamableHttp",
    ...(e.placement !== void 0 ? {
      declaredPlacement: e.placement
    } : {})
  };
}
function nE_(e, t) {
  if (!(!t.isHttp || !ZAo(e, t))) return lDh(e, t);
}
function dDh(e) {
  const t = [...e.rows].map(n => `${n.serverIdentifier}${n.rowServerIdentifier}${n.normalizedUrl ?? ""}`).sort();
  return `${e.source === "none" ? "unknown" : "known"}|${t.join("\0")}`;
}
function hDh(e) {
  return [...e.listedRows].map(t => `${t.rowServerIdentifier}${t.normalizedUrl ?? ""}${t.placement}`).sort().join("\0");
}
function pDh(e) {
  const t = [...e.rows].sort((i, r) => i.serverIdentifier.localeCompare(r.serverIdentifier)).map(i => [i.serverIdentifier, i.rowServerIdentifier, i.normalizedUrl ?? "", i.status, String(i.servedBy), i.tools.map(r => r.name).join(",")].join("")),
    n = [...e.listedRows].sort((i, r) => i.rowServerIdentifier.localeCompare(r.rowServerIdentifier)).map(i => [i.rowServerIdentifier, i.serverIdentifier, i.displayName, i.normalizedUrl ?? "", i.placement, i.source, i.probe, i.probeReason, i.overriddenDeclared ? "1" : "0", i.rowKind, i.viewerCanDecide ? "1" : "0", i.localOverride, i.status, String(i.servedBy)].join(""));
  return `${e.source}|${t.join("\0")}|${n.join("\0")}`;
}
function iE_(e) {
  return e.filter(t => t.isHttp).map(t => `${t.identifier}\0${t.url ?? ""}`).sort().join("");
}