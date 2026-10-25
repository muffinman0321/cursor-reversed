function n$_(t, e) {
  const n = t.negate;
  switch (t.fact) {
    case v6e.STARTED_AS_NEW_PROJECT:
      return {
        fact: "started-as-new-project",
        negate: n
      };
    case v6e.REPO_IS_STANDARD_ORIGIN:
      return {
        fact: "repo-is-standard-origin",
        negate: n
      };
    case v6e.IS_SUBAGENT_CONVERSATION:
      return {
        fact: "is-subagent-conversation",
        negate: n
      };
    case v6e.PLUGIN_INSTALLED:
      return t.param !== "" ? {
        fact: "plugin-installed",
        pluginName: t.param,
        negate: n
      } : void 0;
    case v6e.PROBE_RESULT:
      {
        if (!e.has(t.param)) return;
        const i = t.expectedValue === "" ? "linked" : t.expectedValue;
        return i !== "linked" && i !== "not-linked" && i !== "unknown" ? void 0 : {
          fact: "probe-result",
          probeId: t.param,
          expectedResult: i,
          negate: n
        };
      }
    case v6e.STEP_LATCHED:
      return t.param !== "" ? {
        fact: "step-latched",
        latchKey: t.param,
        negate: n
      } : void 0;
    case v6e.SERVER_FACT:
      return t.param !== "" ? {
        fact: "server-fact",
        key: t.param,
        expectedValue: t.expectedValue,
        negate: n
      } : void 0;
    case v6e.PROBE_LINKED_WITH_LATCH_FALLBACK:
      return !e.has(t.param) || t.expectedValue === "" ? void 0 : {
        fact: "probe-linked-with-latch-fallback",
        probeId: t.param,
        latchKey: t.expectedValue,
        negate: n
      };
    case v6e.MCP_NEEDS_AUTH:
      return t.param !== "" ? {
        fact: "mcp-needs-auth",
        serverNameMatch: t.param,
        negate: n
      } : void 0;
    default:
      return;
  }
}
function CNT(t, e) {
  if (t.id === "") return;
  let n;
  switch (t.presentation) {
    case Boi.PILL:
      n = "pill";
      break;
    case Boi.PLUGIN_NUDGE:
      n = "plugin-nudge";
      break;
    case Boi.BLOCKING_TRAY:
      n = "blocking-tray";
      break;
    default:
      return;
  }
  const i = [];
  for (const o of t.buttons) {
    const a = wNT(o);
    if (a === void 0) return;
    i.push(a);
  }
  const r = [];
  for (const o of t.visibleWhen) {
    const a = n$_(o, e);
    if (a === void 0) return;
    r.push(a);
  }
  const s = TNT(t, e);
  switch (n) {
    case "pill":
      {
        const o = i[0]?.action.kind;
        if (t.pillLabel === "" || o !== "submit-followup" && o !== "external-url") return;
        break;
      }
    case "plugin-nudge":
      if (i[0]?.action.kind !== "install-plugin") return;
      break;
    case "blocking-tray":
      if (t.title === "" || i.some(o => o.action.kind === "install-plugin" || o.label === "")) return;
      break;
  }
  return {
    id: t.id,
    presentation: n,
    title: t.title,
    bodyMarkdown: t.bodyMarkdown,
    pillLabel: t.pillLabel,
    buttons: i,
    visibleWhen: r,
    dismissible: t.dismissible,
    brandPluginName: t.brandPluginName !== "" ? t.brandPluginName : void 0,
    disabled: s
  };
}
function TNT(t, e) {
  if (t.disabledReason === "") return;
  const n = [];
  for (const s of t.disabledWhen) {
    const o = n$_(s, e);
    if (o === void 0) return;
    n.push(o);
  }
  const [i, ...r] = n;
  return i === void 0 ? void 0 : {
    when: [i, ...r],
    reason: t.disabledReason
  };
}
function ENT(t) {
  if (t === void 0) return;
  const e = [];
  for (const r of t.probes) {
    const s = yNT(r);
    s !== void 0 && !e.some(o => o.id === s.id) && e.push(s);
  }
  const n = new Set(e.map(r => r.id)),
    i = [];
  for (const r of t.steps) {
    const s = CNT(r, n);
    s !== void 0 && !i.some(o => o.id === s.id) && i.push(s);
  }
  return {
    configVersion: t.configVersion,
    probes: e,
    steps: i,
    serverFacts: new Map(Object.entries(t.serverFacts))
  };
}
var INT = L({
  "parse.js"() {
    "use strict";

    E(), Qke(), rMc();
  }
});
function oWi(t, e) {
  const n = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    i = new RegExp(`(^|[^a-zA-Z0-9_])${n}([^a-zA-Z0-9_]|$)`, "i");
  return t.find(r => i.test(r.name) || i.test(r.identifier))?.identifier;
}
function xNT(t, e) {
  const n = i => typeof i == "string" ? i.replaceAll("{repoName}", e) : Array.isArray(i) ? i.map(n) : typeof i == "object" && i !== null ? Object.fromEntries(Object.entries(i).map(([r, s]) => [r, n(s)])) : i;
  return n(t);
}
function ANT(t) {
  if (typeof t == "string") return t;
  if (typeof t != "object" || t === null) return;
  const e = t;
  if (e.isError === !0 || !Array.isArray(e.content)) return;
  const n = e.content.map(i => typeof i == "object" && i !== null && typeof i.text == "string" ? i.text : void 0).filter(i => i !== void 0);
  return n.length > 0 ? n.join(`
`) : void 0;
}
function i$_(t, e) {
  let n = t;
  for (const i of e.split(".")) {
    if (typeof n != "object" || n === null) return;
    n = n[i];
  }
  return n;
}
function r$_(t) {
  switch (t.interpreter.kind) {
    case "vercel-project-link-match":
      return oNT({
        payloadText: t.payloadText,
        repoName: t.repoName,
        previousRepoName: t.previousRepoName
      });
    case "json-path-equals":
      {
        let e;
        try {
          e = JSON.parse(t.payloadText);
        } catch {
          return "unknown";
        }
        const n = i$_(e, t.interpreter.path);
        return typeof n != "string" && typeof n != "number" && typeof n != "boolean" ? "unknown" : String(n) === t.interpreter.expectedValue ? "linked" : "not-linked";
      }
    case "boolean-field":
      {
        let e;
        try {
          e = JSON.parse(t.payloadText);
        } catch {
          return "unknown";
        }
        const n = i$_(e, t.interpreter.path);
        return typeof n != "boolean" ? "unknown" : n ? "linked" : "not-linked";
      }
  }
}
var RNT = L({
    "probes.js"() {
      "use strict";

      E(), Xj_();
    }
  }),
  aWi = L({
    "index.js"() {
      "use strict";

      E(), _NT(), rMc(), INT(), RNT();
    }
  });
import { c as PNT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as MNT, useEffectEvent as DNT, useRef as NNT, useState as LNT } from "./react-runtime/react/esm-index-production.js";
function ONT(t) {
  const e = PNT(30),
    {
      enabled: n,
      cursorAuthenticationService: i,
      productService: r,
      logService: s,
      serverNameMatches: o,
      onOAuthEvent: a
    } = t,
    [l, c] = LNT(void 0),
    u = NNT(0);
  let d;
  e[0] !== a ? (d = (M, N) => {
    a?.(M, N);
  }, e[0] = a, e[1] = d) : d = e[1];
  const h = DNT(d);
  let p;
  e[2] !== o ? (p = o?.join("\0"), e[2] = o, e[3] = p) : p = e[3];
  const f = p;
  let g;
  e: {
    if (f === void 0) {
      g = void 0;
      break e;
    }
    let M;
    e[4] !== f ? (M = f.split("\0"), e[4] = f, e[5] = M) : M = e[5];
    const N = M;
    let O;
    e[6] !== N ? (O = U => N.some(j => oWi([{
      identifier: String(U.id),
      name: U.name
    }], j) !== void 0), e[6] = N, e[7] = O) : O = e[7], g = O;
  }
  const _ = g;
  let b;
  e[8] !== i || e[9] !== n || e[10] !== s || e[11] !== r || e[12] !== _ ? (b = () => {
    if (!n) return Promise.resolve();
    const M = u.current = u.current + 1;
    return Q$w({
      cursorAuthenticationService: i,
      productService: r
    }, {
      serverFilter: _
    }).then(N => {
      M === u.current && c(N);
    }, N => {
      s.warn("[NewRepoFlow] Cloud MCP auth state fetch failed:", N instanceof Error ? N.message : String(N));
    });
  }, e[8] = i, e[9] = n, e[10] = s, e[11] = r, e[12] = _, e[13] = b) : b = e[13];
  const y = b;
  let S;
  e[14] !== n || e[15] !== h || e[16] !== y ? (S = () => {
    if (!n) return;
    y();
    const M = rlt(N => {
      const O = N.stage === "completed" || N.stage === "failed" ? y() : Promise.resolve();
      h(N, O);
    });
    return () => {
      M.dispose();
    };
  }, e[14] = n, e[15] = h, e[16] = y, e[17] = S) : S = e[17];
  let k;
  e[18] !== n || e[19] !== y ? (k = [n, y], e[18] = n, e[19] = y, e[20] = k) : k = e[20], MNT(S, k);
  let w;
  e[21] !== l ? (w = M => {
    if (l === void 0) return;
    const N = oWi(l.map(FNT), M);
    return N === void 0 ? void 0 : l.find(O => String(O.serverId) === N);
  }, e[21] = l, e[22] = w) : w = e[22];
  const T = w;
  let I;
  e[23] !== l || e[24] !== T ? (I = M => {
    if (l === void 0) return "unknown";
    const N = T(M);
    return N === void 0 ? "unknown" : N.requiresAuth && !N.hasValidToken;
  }, e[23] = l, e[24] = T, e[25] = I) : I = e[25];
  const A = I;
  let P;
  return e[26] !== T || e[27] !== A || e[28] !== y ? (P = {
    refresh: y,
    findEntry: T,
    needsAuth: A
  }, e[26] = T, e[27] = A, e[28] = y, e[29] = P) : P = e[29], P;
}
function FNT(t) {
  return {
    identifier: String(t.serverId),
    name: t.serverName
  };
}
var BNT = L({
  "use-cloud-mcp-auth-state.react.js"() {
    "use strict";

    E(), msc(), KPe(), aWi();
  }
});
import { c as UNT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as jNT } from "./react-runtime/react/esm-index-production.js";
function $NT() {
  const t = UNT(6),
    e = Qe(Fy);
  let n;
  t[0] !== e ? (n = a => {
    const l = e.onDidRefreshServerConfig(a);
    return () => l.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e.cachedServerConfig.newRepoFlowConfig ? (r = () => e.cachedServerConfig.newRepoFlowConfig, t[2] = e.cachedServerConfig.newRepoFlowConfig, t[3] = r) : r = t[3];
  const s = jNT(i, r);
  let o;
  return t[4] !== s ? (o = ENT(s), t[4] = s, t[5] = o) : o = t[5], o;
}
var HNT = L({
  "use-new-repo-flow-config.react.js"() {
    "use strict";

    E(), Lk(), aWi(), Yn();
  }
});
import { c as WNT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as GNT, useSyncExternalStore as qNT } from "./react-runtime/react/esm-index-production.js";
function oMc(t) {
  return `${t.agentId}\0${t.latchKey}`;
}
function aMc() {
  for (const t of m$s) t();
}
function s$_({
  agentId: t,
  latchKey: e
}) {
  switch (e) {
    case "add-vercel":
      return Ex0(t);
    case "publish-requested":
      return Ix0(t);
    case vDt("publish"):
      return xx0(t);
    default:
      return Ax0({
        agentId: t,
        latchKey: e
      });
  }
}
function zNT(t, e) {
  const n = WNT(15),
    i = GNT(0);
  let r;
  n[0] !== t ? (r = p => {
    const f = new Pt(),
      g = () => {
        i.current = i.current + 1, p();
      };
    return m$s.add(g), f.add({
      dispose: () => m$s.delete(g)
    }), f.add(t.onDidChangeValue(qo.APPLICATION, void 0, f)(_ => {
      (_.key.startsWith(Uh.NEW_REPO_FLOW_LATCH) || _.key.startsWith(Uh.CONNECT_VERCEL_PILL_USED) || _.key.startsWith(Uh.CONNECT_VERCEL_PUBLISH_REQUESTED) || _.key.startsWith(Uh.CONNECT_VERCEL_PUBLISH_DISMISSED)) && (i.current = i.current + 1, p());
    })), () => f.dispose();
  }, n[0] = t, n[1] = r) : r = n[1];
  const s = r;
  let o;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (o = () => i.current, n[2] = o) : o = n[2];
  const a = qNT(s, o);
  let l, c;
  n[3] !== e || n[4] !== t ? (l = p => {
    if (e !== void 0 && p$s.has(oMc({
      agentId: e,
      latchKey: p
    }))) return !0;
    const f = s$_({
      agentId: e,
      latchKey: p
    });
    return f === void 0 ? !1 : t.get(f, qo.APPLICATION) === JSON.stringify(!0);
  }, c = p => {
    const f = s$_({
      agentId: e,
      latchKey: p
    });
    f !== void 0 && (t.store(f, JSON.stringify(!0), qo.APPLICATION, qg.USER), aMc());
  }, n[3] = e, n[4] = t, n[5] = l, n[6] = c) : (l = n[5], c = n[6]);
  let u, d;
  n[7] !== e ? (u = p => {
    e !== void 0 && (p$s.add(oMc({
      agentId: e,
      latchKey: p
    })), aMc());
  }, d = p => {
    e !== void 0 && p$s.delete(oMc({
      agentId: e,
      latchKey: p
    })) && aMc();
  }, n[7] = e, n[8] = u, n[9] = d) : (u = n[8], d = n[9]);
  let h;
  return n[10] !== l || n[11] !== c || n[12] !== u || n[13] !== d ? (h = {
    isLatched: l,
    latch: c,
    latchForSession: u,
    unlatchForSession: d
  }, n[10] = l, n[11] = c, n[12] = u, n[13] = d, n[14] = h) : h = n[14], h;
}
var p$s,
  m$s,
  VNT = L({
    "use-new-repo-flow-latches.react.js"() {
      "use strict";

      E(), Ve(), F_(), fu(), aWi(), p$s = new Set(), m$s = new Set();
    }
  });
import { useCallback as lMc, useEffect as o$_, useReducer as KNT, useRef as YNT } from "./react-runtime/react/esm-index-production.js";
function cMc(t, e) {
  return `${t}\0${e}`;
}
function f$s(t) {
  return uMc.get(t) ?? 0;
}
function a$_(t) {
  uMc.set(t, f$s(t) + 1);
}
function XNT({
  mcpService: t,
  logService: e,
  enabled: n,
  probes: i,
  demandedProbeIds: r,
  repoUrl: s,
  repoName: o,
  previousRepoName: a,
  isAgentGenerating: l,
  fetchBackendProbePayload: c
}) {
  const [, u] = KNT(_ => _ + 1, 0),
    d = YNT(l);
  o$_(() => {
    const _ = d.current;
    d.current = l, _ && !l && s !== void 0 && (a$_(s), u());
  }, [l, s]);
  const h = s !== void 0 ? f$s(s) : 0;
  o$_(() => {
    if (!n || s === void 0 || o === void 0 || l || r.size === 0) return;
    let _ = !1;
    for (const b of i) {
      if (!r.has(b.id)) continue;
      const y = cMc(s, b.id),
        S = _7n.get(y);
      if (S !== void 0 && S.epoch === h) continue;
      const k = lWi.get(y);
      if (k !== void 0 && k.epoch === h) {
        k.promise.then(() => {
          _ || u();
        });
        continue;
      }
      const w = k?.promise,
        T = (async () => {
          if (w !== void 0 && (await w.catch(() => {}), f$s(s) !== h)) return;
          let I = "unknown";
          try {
            if (b.backendMethod !== void 0) {
              const N = await c({
                method: b.backendMethod,
                repoName: o,
                repoUrl: s,
                previousRepoName: a
              });
              N !== void 0 && (I = r$_({
                interpreter: b.interpreter,
                payloadText: N,
                repoName: o,
                previousRepoName: a
              })), _7n.set(y, {
                epoch: h,
                result: I
              });
              return;
            }
            await t.whenInitialized;
            const A = oWi(t.allServers(), b.mcpServerNameMatch),
              P = A !== void 0 ? t.toolsCache()[A] : void 0;
            if (A !== void 0 && (P === void 0 || P.some(N => N.name === b.toolName))) {
              const N = await t.callTool(b.toolName, xNT(b.args, o), void 0, void 0, void 0, A),
                O = ANT(N);
              O !== void 0 && (I = r$_({
                interpreter: b.interpreter,
                payloadText: O,
                repoName: o,
                previousRepoName: a
              }));
            }
          } catch (A) {
            e.debug(`[NewRepoFlow] Probe "${b.id}" failed (treating as unknown):`, A);
          }
          _7n.set(y, {
            epoch: h,
            result: I
          });
        })().finally(() => {
          lWi.get(y)?.epoch === h && lWi.delete(y), _ || u();
        });
      lWi.set(y, {
        epoch: h,
        promise: T
      });
    }
    return () => {
      _ = !0;
    };
  }, [r, n, h, c, l, e, t, a, i, o, s]);
  const p = lMc(_ => !n || s === void 0 || o === void 0 ? "unknown" : _7n.get(cMc(s, _))?.result ?? "unknown", [n, o, s]),
    f = lMc(_ => {
      if (!n || s === void 0 || o === void 0) return "unknown";
      const b = _7n.get(cMc(s, _));
      return b !== void 0 && b.epoch === f$s(s) ? b.result : "unknown";
    }, [n, o, s]),
    g = lMc(() => {
      s !== void 0 && (a$_(s), u());
    }, [s]);
  return {
    getProbeResult: p,
    getProbeResultStrict: f,
    refreshProbes: g
  };
}
var _7n,
  uMc,
  lWi,
  QNT = L({
    "use-new-repo-flow-probes.react.js"() {
      "use strict";

      E(), aWi(), _7n = new Map(), uMc = new Map(), lWi = new Map();
    }
  });
import { useCallback as Dee, useEffect as GEe, useMemo as Vht, useRef as qEe, useState as g$s, useSyncExternalStore as l$_ } from "./react-runtime/react/esm-index-production.js";
function ZNT(t, e) {
  const n = t.allServers().map(s => ({
      identifier: s.identifier,
      name: s.name
    })),
    i = t.statusCache(),
    r = new Map();
  for (const s of e) {
    const o = oWi(n, s);
    r.set(s, o !== void 0 && i[o]?.type === "needsAuth");
  }
  return {
    servers: n,
    needsAuthByMatch: r
  };
}
function JNT(t, e) {
  const n = t.servers.length === e.servers.length && e.servers.every((r, s) => r.identifier === t.servers[s]?.identifier && r.name === t.servers[s]?.name),
    i = t.needsAuthByMatch.size === e.needsAuthByMatch.size && [...e.needsAuthByMatch].every(([r, s]) => t.needsAuthByMatch.get(r) === s);
  return n && i ? t : {
    servers: n ? t.servers : e.servers,
    needsAuthByMatch: i ? t.needsAuthByMatch : e.needsAuthByMatch
  };
}