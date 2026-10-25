function EXk(t) {
  if (t instanceof Ts) return t.code === tr.PermissionDenied;
  if (!(t instanceof Error) || t.name !== "ConnectError") return !1;
  const e = t.code;
  return e === tr.PermissionDenied || e === "PermissionDenied";
}
var IXk = L({
  "mcpToolServiceRefusal.js"() {
    "use strict";

    E(), Gd();
  }
});
function DTf(t) {
  for (const [e, n] of kKt) t - n >= yAi && kKt.delete(e);
}
function xXk(t, e = Date.now()) {
  DTf(e), kKt.set(t, e);
}
function AXk(t = Date.now()) {
  return DTf(t), kKt.size > 0;
}
function NTf(t) {
  const e = {
    kind: "cloud-mcp",
    stateId: t
  };
  return e2(Ar.fromString(JSON.stringify(e)), !1, !0);
}
function Ycs(t) {
  let e;
  try {
    e = P3(t).toString();
  } catch {
    return;
  }
  try {
    const n = JSON.parse(e);
    return n.kind !== "cloud-mcp" || typeof n.stateId != "string" || n.stateId.length === 0 ? void 0 : n.stateId;
  } catch {
    return;
  }
}
function dml(t, e, n, i = Date.now()) {
  for (const [r, s] of SKt) i - s.rememberedAtMs >= yAi && SKt.delete(r);
  SKt.set(t, {
    serverId: e,
    serverUrl: n,
    rememberedAtMs: i
  });
}
function hml(t, {
  stateId: e,
  error: n
}) {
  const i = SKt.get(e);
  pml.fire({
    stage: t,
    stateId: e,
    serverId: i?.serverId,
    serverUrl: i?.serverUrl,
    error: n
  }), t !== "started" && (SKt.delete(e), kKt.delete(e));
}
function LTf(t) {
  hml("started", {
    stateId: t
  });
}
function OTf(t) {
  hml("completed", {
    stateId: t
  });
}
function bAi({
  stateId: t,
  error: e
}) {
  hml("failed", {
    stateId: t,
    error: e
  });
}
function RXk(t, e = Date.now()) {
  for (const [n, i] of LRn) e - i >= yAi && LRn.delete(n);
  SKt.delete(t), kKt.delete(t), LRn.set(t, e);
}
function FTf(t, e = Date.now()) {
  const n = LRn.get(t);
  return n === void 0 ? !1 : e - n >= yAi ? (LRn.delete(t), !1) : !0;
}
var BTf,
  yAi,
  SKt,
  LRn,
  Xcs,
  pml,
  rlt,
  kKt,
  KPe = L({
    "cloudMcpOAuthFlowState.js"() {
      "use strict";

      E(), qt(), za(), BTf = 1800 * 1e3, yAi = BTf, SKt = new Map(), LRn = new Map(), Xcs = "This MCP sign-in was skipped in Cursor; start it again to connect.", pml = new Ze(), rlt = pml.event, kKt = new Map();
    }
  });
function PXk(t) {
  const e = NI(t).replace(/\\\*/g, ".*");
  return new RegExp(`^${e}$`, "i");
}
function MXk({
  remoteAuthority: t,
  policyValue: e
}) {
  if (e === void 0) return {
    allowed: !0
  };
  if (!t) return {
    allowed: !1,
    message: UTf
  };
  const n = e.split(",").map(i => i.trim()).filter(Boolean);
  return n.length === 0 || n.some(i => PXk(i).test(t)) ? {
    allowed: !0
  } : {
    allowed: !1,
    message: `Agent is disabled in remote workspace "${t}" by your administrator. Open an approved remote workspace to use Agent.`
  };
}
var mml,
  UTf,
  SAi,
  Qcs,
  kAi = L({
    "agentRemoteWorkspacePolicy.js"() {
      "use strict";

      E(), Da(), ur(), Un(), kt(), ao(), mml = "cursor.agent.remoteWorkspaceAuthorities", UTf = "Agent is disabled in this local window by your administrator. Open this workspace in an approved remote workspace to use Agent.", SAi = Qn("agentRemoteWorkspacePolicyService"), Qcs = class {
        constructor(t, e) {
          this.configurationService = t, this.environmentService = e;
        }
        get decision() {
          const t = this.configurationService.inspect(mml).policyValue;
          return MXk({
            remoteAuthority: this.environmentService.remoteAuthority,
            policyValue: t
          });
        }
      }, Qcs = Ae([F(0, fi), F(1, cs)], Qcs), Cn(SAi, Qcs, 0);
    }
  }),
  Sie,
  Zcs,
  Ype = L({
    "cursorAgentHostService.js"() {
      "use strict";

      E(), Xi(), ym(), Un(), kt(), ao(), bs(), uI(), kAi(), Sie = gl("cursorAgentHostEnablementService"), Zcs = class {
        constructor(t, e, n, i, r) {
          const s = !Rl.localMode && r.enablement === "enabled";
          let o = !1;
          if (!Rl.localMode) try {
            o = t.checkFeatureGate("cursor_agent_host", {
              disableExposureLog: s
            });
          } catch (l) {
            e.error('[CursorAgentHostEnablementService] Error checking feature gate "cursor_agent_host":', l);
          }
          const a = i.isGlass === !0 || n.decision.allowed;
          this._agentHostEnabled = (o || s) && a, e.info(`[CursorAgentHostEnablementService] cursor_agent_host gate is ${o ? "enabled" : "disabled"}, private inference is ${s ? "enabled" : "disabled"}, remote-workspace policy is ${a ? "allowed" : "denied"}, effective agent-host topology is ${this._agentHostEnabled ? "enabled" : "disabled"}`);
        }
        isCursorAgentHostEnabled() {
          return this._agentHostEnabled;
        }
      }, Zcs = Ae([F(0, Pr), F(1, Ni), F(2, SAi), F(3, cs), F(4, zT)], Zcs), Cn(Sie, Zcs, 0, 1);
    }
  });
function jTf(t) {
  const e = t.split(".");
  if (e.length !== 4) return;
  let n = eus;
  for (const i of e) {
    if (!/^\d{1,3}$/.test(i)) return;
    const r = Number(i);
    if (!Number.isInteger(r) || r < 0 || r > 255) return;
    n = n << ZTf | BigInt(r);
  }
  return {
    version: 4,
    value: n
  };
}
function fml(t) {
  if (t.length === 0) return [];
  const e = [],
    n = t.split(":");
  for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (r.length === 0) return;
    if (r.includes(".")) {
      if (i !== n.length - 1) return;
      const s = jTf(r);
      if (!s) return;
      e.push(Number(s.value >> tus & _ml)), e.push(Number(s.value & _ml));
      continue;
    }
    if (!/^[0-9a-f]{1,4}$/i.test(r)) return;
    e.push(Number.parseInt(r, 16));
  }
  return e;
}
function DXk(t) {
  const e = Xpe(t);
  if (e.length === 0 || e.includes(":::")) return;
  const n = e.indexOf("::");
  if (n === -1) {
    const c = fml(e);
    return !c || c.length !== 8 ? void 0 : {
      version: 6,
      value: c.reduce((u, d) => u << tus | BigInt(d), eus)
    };
  }
  if (e.indexOf("::", n + 1) !== -1) return;
  const i = e.slice(0, n),
    r = e.slice(n + 2),
    s = fml(i),
    o = fml(r);
  if (!s || !o) return;
  const a = s.length + o.length;
  return a > 7 ? void 0 : {
    version: 6,
    value: [...s, ...new Array(8 - a).fill(0), ...o].reduce((c, u) => c << tus | BigInt(u), eus)
  };
}
function $Tf(t) {
  return jTf(t) ?? DXk(t);
}
function NXk(t) {
  const e = Xpe(t);
  if (e === "*") return {
    kind: "matchAll"
  };
  if (e.includes("/")) {
    const n = e.lastIndexOf("/");
    if (n <= 0 || n === e.length - 1) return {
      kind: "invalidCidr"
    };
    const i = $Tf(e.slice(0, n));
    if (!i) return {
      kind: "invalidCidr"
    };
    const r = Number(e.slice(n + 1)),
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
  return e.startsWith("*.") ? {
    kind: "subdomainOrBase",
    suffix: e.slice(2)
  } : {
    kind: "exact",
    value: e
  };
}
function LXk(t) {
  const e = TAi.get(t);
  if (e) return e;
  TAi.size >= xAi && TAi.clear();
  const n = NXk(t);
  return TAi.set(t, n), n;
}
function OXk(t) {
  if (FRn.has(t)) return FRn.get(t);
  FRn.size >= xAi && FRn.clear();
  const e = $Tf(t);
  return FRn.set(t, e), e;
}
function FXk(t, e) {
  switch (e.kind) {
    case "matchAll":
      return !0;
    case "invalidCidr":
      return !1;
    case "cidr":
      {
        const n = OXk(t);
        return n !== void 0 && n.version === e.version && n.value >> e.shift === e.shiftedNetwork;
      }
    case "subdomainOrBase":
      return t === e.suffix || t.endsWith(`.${e.suffix}`);
    case "exact":
      return t === e.value;
  }
}
function gml(t, e) {
  return FXk(Xpe(t), LXk(e));
}
function YCe(t) {
  try {
    const e = new URL(t),
      n = new URL(e.pathname, e.origin);
    return n.search = e.search, n.pathname.endsWith("/") && n.pathname.length > 1 && (n.pathname = n.pathname.slice(0, -1)), n.pathname === "/" ? n.origin + n.search : n.toString();
  } catch {
    return t.toLowerCase().trim();
  }
}
function BXk(t) {
  let e;
  try {
    e = new URL(t).hostname.toLowerCase();
  } catch {
    return "invalid";
  }
  const n = e.split(".").filter(i => i.length > 0);
  return n.length <= 2 ? n.join(".") || "invalid" : n.slice(-2).join(".");
}
function UXk(t) {
  if (t === void 0 || t.trim().length === 0) return "unknown";
  const e = BXk(t);
  return JTf.has(e) ? e : "other";
}
function jXk(t) {
  const e = t.indexOf(":");
  if (e === -1) return t;
  const n = t.slice(e + 1);
  return /^\d+$/.test(n) ? t.slice(0, e) : t;
}
function HTf(t) {
  return /\s/.test(t);
}
function WTf(t) {
  const e = Xpe(t);
  return e.length > 0 && e.length <= 253 && eEf.test(e);
}
function $Xk(t) {
  const e = Xpe(t);
  if (!iEf.test(e)) return !1;
  try {
    return new URL(`https://[${e}]`), !0;
  } catch {
    return !1;
  }
}
function GTf(t) {
  const e = Xpe(t);
  return nEf.test(e) || $Xk(e);
}
function qTf(t, e) {
  return e === "" || t === "http:" && e === "80" || t === "https:" && e === "443";
}
function HXk(t) {
  const e = Xpe(t);
  if (!rEf.test(e)) return !1;
  const [n] = e.split("/");
  return n !== void 0 && gml(n, e);
}
function WXk(t) {
  const e = t.toLowerCase();
  return !e.includes("*") && (WTf(e) || GTf(e));
}
function GXk(t) {
  try {
    const e = new URL(t);
    return e.protocol !== "http:" && e.protocol !== "https:" || e.hostname.length === 0 || e.username.length > 0 || e.password.length > 0 || e.hash !== "" ? !1 : WXk(e.hostname);
  } catch {
    return !1;
  }
}
function zTf(t) {
  const e = new URL(t.pathname || "/", t.origin);
  if (e.search = t.search, e.pathname.endsWith("/") && e.pathname.length > 1 && (e.pathname = e.pathname.slice(0, -1)), e.pathname === "/" && e.search === "") {
    const s = t.protocol.toLowerCase(),
      o = t.hostname.toLowerCase();
    let a = `${s}//${o}`;
    return qTf(s, t.port) || (a += `:${t.port}`), a;
  }
  const n = t.protocol.toLowerCase(),
    i = t.hostname.toLowerCase();
  let r = `${n}//${i}`;
  return qTf(n, t.port) || (r += `:${t.port}`), `${r}${e.pathname}${e.search}`;
}
function Jcs(t) {
  if (t.includes("://")) return GXk(t);
  const e = Xpe(t);
  return e === "*" || tEf.test(e) ? !0 : e.includes("/") ? HXk(e) : WTf(e) || GTf(e);
}
function wAi(t) {
  if (BRn.has(t)) return BRn.get(t);
  BRn.size >= xAi && BRn.clear();
  const e = qXk(t);
  return BRn.set(t, e), e;
}
function qXk(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = e.lastIndexOf("/");
  if (!e.includes("://") && n > 0 && /^\d+$/.test(e.slice(n + 1).trim())) {
    const o = Xpe(e.slice(0, n)),
      a = e.slice(n + 1).trim(),
      l = `${o}/${a}`;
    return Jcs(l) ? l : void 0;
  }
  if (HTf(e) || e.includes("#") || e.includes("@")) return;
  const i = e.indexOf("://");
  if (i !== -1) {
    const o = e.slice(0, i).toLowerCase();
    if (o !== "http" && o !== "https") return;
    try {
      const a = new URL(e);
      if (a.hostname.length === 0 || a.username.length > 0 || a.password.length > 0) return;
      const l = a.pathname !== "/" && a.pathname !== "",
        c = a.search !== "";
      if (a.hostname.includes("*")) return;
      if (!l && !c) {
        const u = zTf(a);
        return Jcs(u) ? u : void 0;
      } else {
        const u = zTf(a);
        return Jcs(u) ? u : void 0;
      }
    } catch {
      return;
    }
  } else if (e.includes("/")) return;
  const r = e.trim().toLowerCase(),
    s = jXk(r);
  if (!(s.length === 0 || !Jcs(s)) && !(s !== r && s === "*")) return s;
}
function CAi(t, e) {
  if (!t.includes("*")) return t === e;
  const i = t.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  return new RegExp(`^${i}$`).test(e);
}
function zXk(t, e) {
  return !t.includes("*") && Xpe(t) === Xpe(e);
}
function VTf(t) {
  return t.endsWith("/") && t.length > 1 ? t.slice(0, -1) : t;
}
function VXk(t, e) {
  return CAi(t, e) || CAi(VTf(t), VTf(e));
}
function KXk(t, e, n) {
  return t === "" ? n.allowRequestQueryWhenPatternOmitsQuery || e === "" : CAi(t, e);
}
function YXk(t) {
  try {
    const e = new URL(t);
    return e.username !== "" || e.password !== "" || e.pathname !== "/" || e.search !== "" || e.hash !== "" ? void 0 : `${e.protocol}//${e.host}/*`;
  } catch {
    return;
  }
}
function XXk(t, e, n) {
  const i = vml(e);
  if (!i) return !1;
  let r;
  try {
    r = new URL(t);
  } catch {
    return !1;
  }
  return r.username !== "" || r.password !== "" || i.username !== "" || i.password !== "" || r.protocol !== i.protocol || r.port !== i.port || !zXk(r.hostname, i.hostname) ? !1 : VXk(r.pathname, i.pathname) && KXk(r.search, i.search, n);
}
function KTf(t, e) {
  return XXk(t, e, {
    allowRequestQueryWhenPatternOmitsQuery: !0
  });
}
function QXk(t) {
  const e = t.indexOf("[");
  return e === -1 ? !1 : t.indexOf("]", e) === -1;
}
function vml(t) {
  const e = t.trim();
  if (e.length === 0 || HTf(e) || QXk(e)) return;
  const n = YTf(e);
  if (n && !(n.protocol !== "http:" && n.protocol !== "https:") && !(n.username !== "" || n.password !== "") && n.hostname.length !== 0 && !(Xpe(n.hostname).includes(":") && !e.includes("["))) {
    if (e.includes("[")) {
      const i = e.indexOf("["),
        r = e.indexOf("]", i);
      if (r === -1) return;
      const s = e.slice(i + 1, r);
      if (Xpe(n.hostname) !== Xpe(s)) return;
    }
    return n;
  }
}
function ZXk(t, e) {
  if (CAi(t, e)) return !0;
  let n;
  return URn.has(e) ? n = URn.get(e) : (URn.size >= xAi && URn.clear(), n = YTf(e), URn.set(e, n)), n ? gml(n.hostname, t) : !1;
}
function JXk(t, e) {
  const n = vml(e);
  if (!n) return !1;
  if (!t.includes("://")) return gml(Xpe(n.hostname), t);
  if (KTf(t, e)) return !0;
  const i = YXk(t);
  return i !== void 0 && KTf(i, e);
}
function eQk(t) {
  return (t ?? []).flatMap(e => {
    const n = wAi(e);
    return n === void 0 ? [] : [n];
  });
}
function Xpe(t) {
  const e = t.trim().toLowerCase();
  return e.startsWith("[") && e.endsWith("]") ? e.slice(1, -1) : e;
}
function YTf(t) {
  const e = t.trim();
  if (e.length === 0) return;
  const n = e.includes("://") ? e : `https://${e}`;
  try {
    return new URL(n);
  } catch {
    return;
  }
}
function tQk(t) {
  return eQk(t.mcpNetworkAllowlist);
}
function nQk(t, e) {
  if (e.enabled !== !0) return {
    allowed: !0
  };
  if (e.mcpNetworkMode === "no_sandbox") return {
    allowed: !0
  };
  if (!vml(t)) return {
    allowed: !1,
    message: e.blockMessage ?? bml
  };
  const n = tQk(e);
  return n.length > 0 && n.some(i => JXk(i, t)) ? {
    allowed: !0
  } : {
    allowed: !1,
    message: e.blockMessage ?? bml
  };
}
function iQk(t, e) {
  const n = nQk(t, e);
  return n.allowed ? void 0 : n.message;
}
function rQk(t) {
  return t === "allow_all" || t === "allowlist" || t === "deny_all" || t === "no_sandbox" ? t : void 0;
}
function ORn(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function sQk(t) {
  const e = t.indexOf("://");
  if (e === -1) return !1;
  const n = t.slice(e + 3),
    i = n.indexOf("/");
  return i === -1 ? n.includes("?") : n.slice(i).includes("*");
}
function oQk(t) {
  const e = t.trim();
  if (e.length === 0) return;
  if (sQk(e)) {
    const l = e.indexOf("://");
    if (l !== -1) {
      const c = e.slice(l + 3).split(/[/?#]/, 1)[0];
      if (c?.includes("*")) {
        const u = c.replace(/:\d+$/, ""),
          d = wAi(u);
        if (d !== void 0) return d;
      }
    }
    return;
  }
  if (!e.includes("://") && e.includes("*") && e !== "*" && !e.startsWith("*.")) return;
  const n = wAi(t);
  if (n !== void 0) return n;
  const i = t.indexOf("://");
  if (i === -1) return;
  const r = t.slice(0, i).toLowerCase();
  if (r !== "http" && r !== "https") return;
  const s = t.slice(i + 3).split(/[/?#]/, 1)[0];
  if (s === void 0 || s.includes("@")) return;
  const o = s.replace(/:\d+$/, ""),
    a = wAi(o);
  if (a !== void 0) return a;
  try {
    return wAi(new URL(t).hostname);
  } catch {
    return;
  }
}
function aQk(t) {
  if (t?.allowUserOverrideMcpServers !== !0) return;
  const e = (t.deniedMcpServers ?? []).flatMap(n => {
    const i = ORn(n.serverUrl),
      r = i === void 0 ? void 0 : oQk(i);
    return r === void 0 ? [] : [r];
  });
  return e.length > 0 ? e : void 0;
}
function XTf(t) {
  return ORn(t)?.toLowerCase();
}
function lQk(t, e) {
  const n = XTf(t.builtinServer),
    i = XTf(e.builtinServer);
  if (n !== void 0 || i !== void 0) return n !== void 0 && n === i;
  const r = ORn(t.command),
    s = ORn(t.serverUrl);
  if (r === void 0 && s === void 0) return !1;
  const o = r === void 0 || e.command !== void 0 && CAi(r, e.command),
    a = s === void 0 || e.url !== void 0 && ZXk(s, e.url);
  return o && a;
}
function cQk(t, e) {
  return t?.find(n => lQk(n, e));
}
function QTf(t, e, n) {
  return n?.command !== void 0 && n.url === void 0 && e === void 0 && t?.allowUserOverrideMcpServers === !0;
}
function uQk({
  allowedMcpConfiguration: t,
  matchedServer: e,
  server: n
}) {
  return n === void 0 ? (t?.allowedMcpServers?.length ?? 0) > 0 : e !== void 0 ? !0 : QTf(t, e, n);
}
function dQk(t, e, n) {
  return t === void 0 ? n : [...(t.networkAllowlist ?? []), ...(ORn(t.serverUrl) !== void 0 && e.url !== void 0 ? [e.url] : [])];
}
function hQk(t, e) {
  if (!(ORn(t?.command) === void 0 || e.command === void 0 || e.url !== void 0)) return rQk(t?.networkMode) ?? "no_sandbox";
}
function pQk({
  allowedMcpConfiguration: t,
  server: e,
  localAgentNetworkAllowlist: n,
  blockMessage: i,
  unmatchedServerAllowlist: r,
  aggregateManagedServerNetworkAllowlists: s = !0,
  stdioPlatform: o,
  unsandboxUserExtensionStdio: a
}) {
  const l = t?.allowedMcpServers,
    c = aQk(t),
    u = e === void 0 ? void 0 : cQk(l, e),
    d = QTf(t, u, e),
    h = uQk({
      allowedMcpConfiguration: t,
      matchedServer: u,
      server: e
    }) || (e === void 0 ? c !== void 0 : !1),
    p = e === void 0 ? s ? l?.flatMap(S => S.networkAllowlist ?? []) : void 0 : d ? [] : dQk(u, e, r),
    _ = d && o === "win32" && a === !0;
  let b;
  e === void 0 ? b = void 0 : _ ? b = "no_sandbox" : d ? b = "allow_all" : b = hQk(u, e);
  const y = e === void 0 || d ? c : void 0;
  return {
    enabled: h,
    mcpNetworkAllowlist: p,
    ...(b !== void 0 ? {
      mcpNetworkMode: b
    } : {}),
    ...(y !== void 0 ? {
      mcpNetworkDenylist: y
    } : {}),
    ...(n !== void 0 ? {
      localAgentNetworkAllowlist: n
    } : {}),
    ...(i !== void 0 ? {
      blockMessage: i
    } : {}),
    ...(_ ? {
      win32UserExtensionUnsandbox: !0
    } : {})
  };
}
var eus,
  ZTf,
  tus,
  _ml,
  TAi,
  FRn,
  JTf,
  bml,
  EAi,
  eEf,
  tEf,
  IAi,
  nEf,
  iEf,
  rEf,
  xAi,
  BRn,
  URn,
  nus = L({
    "mcp-url-utils.ts"() {
      E(), eus = BigInt(0), ZTf = BigInt(8), tus = BigInt(16), _ml = BigInt(65535), TAi = new Map(), FRn = new Map(), JTf = new Set(["airtable.com", "anysphere.co", "api.aws", "apify.com", "asana.com", "ashbyhq.com", "atlassian.com", "atlassian.net", "azuredatabricks.net", "box.com", "buildkite.com", "calendly.com", "canva.com", "clickhouse.cloud", "clickup.com", "cloudflare.com", "composio.dev", "context7.com", "cursor.com", "cursor.sh", "cursorapi.com", "databricks.com", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "dropbox.com", "elevenlabs.io", "exa.ai", "figma.com", "firecrawl.dev", "github.com", "githubcopilot.com", "gitlab.com", "google.com", "googleapis.com", "granola.ai", "hex.tech", "hubspot.com", "huggingface.co", "intercom.com", "linear.app", "monday.com", "neon.tech", "notion.com", "plain.com", "posthog.com", "prisma.io", "railway.com", "ramp.com", "render.com", "salesforce.com", "sentry.dev", "sentry.io", "slack.com", "snowflakecomputing.com", "spacelift.io", "statsig.com", "stripe.com", "supabase.com", "todoist.net", "vercel.com", "workos.com", "x.ai", "x.com", "zapier.com"]), bml = "Blocked by MCP Network Admin Server Controls", EAi = "[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?", eEf = new RegExp(`^(?:${EAi}\\.)*${EAi}$`), tEf = new RegExp(`^\\*\\.(?:${EAi}\\.)*${EAi}$`), IAi = "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)", nEf = new RegExp(`^${IAi}(?:\\.${IAi}){3}$`), iEf = /^[0-9a-f:]+$/, rEf = new RegExp(`^(?:${IAi}(?:\\.${IAi}){3}|[0-9a-f:]+)\\/\\d{1,3}$`), xAi = 2048, BRn = new Map(), URn = new Map();
    }
  });
function wKt(t) {
  const n = t.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "").replace(/\.+/g, ".");
  return n === "." || n === ".." ? n.replace(/\./g, "_") : n.length === 0 ? "_" : n;
}
var AAi = L({
    "mcpUtils.js"() {
      "use strict";

      E(), nus();
    }
  }),
  yml,
  sEf = L({
    "mcp_tool_connectweb.js"() {
      "use strict";

      E(), Aze(), hr(), yml = {
        typeName: "aiserver.v1.McpToolService",
        methods: {
          listMcpTools: {
            name: "ListMcpTools",
            I: rml,
            O: YCf,
            kind: Se.Unary
          },
          callMcpTool: {
            name: "CallMcpTool",
            I: XCf,
            O: oTf,
            kind: Se.ServerStreaming
          },
          respondToMcpElicitation: {
            name: "RespondToMcpElicitation",
            I: cTf,
            O: uTf,
            kind: Se.Unary
          },
          migrateMcpOAuthGrant: {
            name: "MigrateMcpOAuthGrant",
            I: hTf,
            O: pTf,
            kind: Se.Unary
          },
          setMcpServerPlacement: {
            name: "SetMcpServerPlacement",
            I: _Ai,
            O: kTf,
            kind: Se.Unary
          },
          addMcpServer: {
            name: "AddMcpServer",
            I: Kcs,
            O: xTf,
            kind: Se.Unary
          },
          updateMcpServer: {
            name: "UpdateMcpServer",
            I: lml,
            O: RTf,
            kind: Se.Unary
          },
          deleteMcpServer: {
            name: "DeleteMcpServer",
            I: cml,
            O: PTf,
            kind: Se.Unary
          },
          setMcpServerEnabled: {
            name: "SetMcpServerEnabled",
            I: uml,
            O: MTf,
            kind: Se.Unary
          }
        }
      };
    }
  }),
  CKt,
  ius,
  jRn = L({
    "mcpToolServiceClient.js"() {
      "use strict";

      E(), sEf(), Ve(), Un(), kt(), cC(), CKt = gl("mcpToolServiceClient"), ius = class extends at {
        constructor(t) {
          super(), this.backendClient = this._register(t.createInstance(gb, {
            service: yml
          }));
        }
        client() {
          return this.backendClient.get();
        }
      }, ius = Ae([F(0, _n)], ius), Cn(CKt, ius, 1, 1);
    }
  });
function mQk(t) {
  const e = t.split(":", 1)[0];
  return vEf.has(e) ? e : "other";
}
function fQk(t, e = wEf) {
  return !(e && t === !1);
}
function IG(t) {
  if (!(t === void 0 || t.trim().length === 0)) return YCe(t);
}
function oEf(t) {
  switch (t) {
    case "connected":
    case "needsAuth":
    case "error":
    case "loading":
      return t;
    default:
      return "loading";
  }
}
function gQk(t) {
  if (!(t === void 0 || t.length === 0)) try {
    const e = JSON.parse(t);
    return e !== null && typeof e == "object" && !Array.isArray(e) ? e : void 0;
  } catch {
    return;
  }
}
function vQk(t) {
  return {
    serverIdentifier: t.serverIdentifier,
    rowServerIdentifier: t.rowServerIdentifier || t.serverIdentifier,
    accountLabel: t.accountLabel || "default",
    url: t.url,
    normalizedUrl: IG(t.url),
    servedBy: t.servedBy,
    status: oEf(t.status),
    tools: t.tools.map(e => {
      const n = gQk(e.annotationsJson);
      return {
        name: e.toolName || e.name,
        description: e.description,
        ...(n !== void 0 ? {
          annotations: n
        } : {})
      };
    })
  };
}
function _Qk(t) {
  switch (t) {
    case VPe.SERVER:
      return "server";
    case VPe.CLIENT:
      return "client";
    default:
      return "undecided";
  }
}
function bQk(t) {
  switch (t) {
    case ilt.EXPLICIT:
      return "explicit";
    case ilt.TEAM_DEFAULT:
      return "team_default";
    case ilt.LOCAL_OVERRIDE:
      return "local_override";
    case ilt.PROBE:
      return "probe";
    case ilt.MANUAL:
      return "manual";
    case ilt.LOGIN:
      return "login";
    case ilt.CLIENT_PROBE:
      return "client_probe";
    default:
      return "none";
  }
}
function yQk(t) {
  switch (t) {
    case gAi.SERVER_CAPABLE:
      return "server_capable";
    case gAi.UNREACHABLE:
      return "unreachable";
    case gAi.INCONCLUSIVE:
      return "inconclusive";
    default:
      return "none";
  }
}
function SQk(t) {
  return typeof t == "number" ? CEf[t] ?? "unspecified" : "unspecified";
}
function kQk(t) {
  switch (t) {
    case fAi.OWNER:
      return "owner";
    case fAi.TEAM_ADMIN:
      return "team_admin";
    case fAi.NONE:
      return "none";
    default:
      return "unspecified";
  }
}
function wQk(t) {
  const e = yQk(t.placementProbe);
  return {
    rowServerIdentifier: t.rowServerIdentifier || t.serverIdentifier,
    serverIdentifier: t.serverIdentifier,
    displayName: t.displayName,
    url: t.url,
    normalizedUrl: IG(t.url),
    servedBy: t.servedBy,
    placement: _Qk(t.placement),
    source: bQk(t.placementSource),
    probe: e,
    probeReason: e === "none" ? "" : t.placementProbeReason,
    overriddenDeclared: t.overriddenDeclaredPlacement,
    rowKind: SQk(t.rowKind),
    viewerCanDecide: fQk(t.viewerCanDecide),
    localOverride: kQk(t.localOverride),
    status: oEf(t.status)
  };
}
function CQk(t) {
  const e = new Map();
  for (const n of t) {
    if (n.serverIdentifier.length === 0) continue;
    const i = n.rowServerIdentifier || n.serverIdentifier,
      r = (n.accountLabel || "default") === "default",
      s = e.get(i);
    (s === void 0 || r && !s.isDefault) && e.set(i, {
      server: n,
      isDefault: r
    });
  }
  return [...e.values()].map(n => wQk(n.server));
}
function aEf(t, e, n, i) {
  const r = new Set(),
    s = new Set();
  for (const o of t) r.add(o.serverIdentifier), r.add(o.rowServerIdentifier), o.normalizedUrl !== void 0 && s.add(o.normalizedUrl);
  return {
    source: n,
    rows: t,
    listedRows: e,
    serverPlacedIdentifiers: r,
    serverPlacedUrls: s,
    fetchedAtMs: i
  };
}
function TQk(t) {
  const e = new Map();
  for (const n of t) {
    const i = e.get(n.rowServerIdentifier);
    (i === void 0 || n.accountLabel === "default" && i.accountLabel !== "default") && e.set(n.rowServerIdentifier, n);
  }
  return [...e.values()].map(n => ({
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
function EQk(t, e) {
  const n = [];
  for (const i of t.servers) i.placement !== VPe.SERVER || i.serverIdentifier.length === 0 || n.push(vQk(i));
  return aEf(n, CQk(t.servers), "listing", e);
}
function IQk(t) {
  const e = {
    version: wml,
    fetchedAtMs: t.fetchedAtMs ?? 0,
    rows: t.rows.map(n => ({
      serverIdentifier: n.serverIdentifier,
      rowServerIdentifier: n.rowServerIdentifier,
      accountLabel: n.accountLabel,
      url: n.url,
      servedBy: n.servedBy
    }))
  };
  return JSON.stringify(e);
}
function xQk(t) {
  if (t === void 0 || t.length === 0) return;
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (e === null || typeof e != "object") return;
  const n = e;
  if (n.version !== wml || !Array.isArray(n.rows) || typeof n.fetchedAtMs != "number") return;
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
      normalizedUrl: IG(s.url),
      servedBy: typeof s.servedBy == "number" ? s.servedBy : 0,
      status: "loading",
      tools: []
    });
  }
  return aEf(i, TQk(i), "persisted", n.fetchedAtMs);
}
function Sml(t, e) {
  if (e.declaredPlacement === "client") return !1;
  if (t.serverPlacedIdentifiers.has(e.identifier)) return !0;
  const n = IG(e.url);
  return n !== void 0 && t.serverPlacedUrls.has(n);
}
function lEf(t, e) {
  const n = t.rows.filter(s => s.serverIdentifier === e.identifier || s.rowServerIdentifier === e.identifier),
    i = IG(e.url),
    r = n.length > 0 ? n : i === void 0 ? [] : t.rows.filter(s => s.normalizedUrl === i);
  return r.find(s => s.serverIdentifier === e.identifier) ?? r.find(s => s.accountLabel === "default") ?? r[0];
}
function cEf(t, e) {
  const n = t.listedRows.find(r => r.rowServerIdentifier === e.identifier || r.serverIdentifier === e.identifier);
  if (n !== void 0) return n;
  const i = IG(e.url);
  return i === void 0 ? void 0 : t.listedRows.find(r => r.normalizedUrl === i);
}
function rus(t) {
  return {
    identifier: t.identifier,
    url: t.url,
    isHttp: t.type === "streamableHttp",
    ...(t.placement !== void 0 ? {
      declaredPlacement: t.placement
    } : {})
  };
}
function AQk(t, e) {
  if (!(!e.isHttp || !Sml(t, e))) return lEf(t, e);
}
function uEf(t) {
  const e = [...t.rows].map(n => `${n.serverIdentifier}${n.rowServerIdentifier}${n.normalizedUrl ?? ""}`).sort();
  return `${t.source === "none" ? "unknown" : "known"}|${e.join("\0")}`;
}
function dEf(t) {
  return [...t.listedRows].map(e => `${e.rowServerIdentifier}${e.normalizedUrl ?? ""}${e.placement}`).sort().join("\0");
}
function hEf(t) {
  const e = [...t.rows].sort((i, r) => i.serverIdentifier.localeCompare(r.serverIdentifier)).map(i => [i.serverIdentifier, i.rowServerIdentifier, i.normalizedUrl ?? "", i.status, String(i.servedBy), i.tools.map(r => r.name).join(",")].join("")),
    n = [...t.listedRows].sort((i, r) => i.rowServerIdentifier.localeCompare(r.rowServerIdentifier)).map(i => [i.rowServerIdentifier, i.serverIdentifier, i.displayName, i.normalizedUrl ?? "", i.placement, i.source, i.probe, i.probeReason, i.overriddenDeclared ? "1" : "0", i.rowKind, i.viewerCanDecide ? "1" : "0", i.localOverride, i.status, String(i.servedBy)].join(""));
  return `${t.source}|${e.join("\0")}|${n.join("\0")}`;
}
function RQk(t) {
  return t.filter(e => e.isHttp).map(e => `${e.identifier}\0${e.url ?? ""}`).sort().join("");
}