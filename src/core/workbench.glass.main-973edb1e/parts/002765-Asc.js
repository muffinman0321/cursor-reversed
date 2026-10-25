function Asc(t, e, n) {
  const i = new Map();
  for (const s of [...wHw(t), ...CHw(n), ...THw(e, t)]) i.has(s.id) || i.set(s.id, s);
  const r = new Map(n.agents.value.map(s => [s.id, s]));
  return [...i.values()].filter(s => EHw(s.id, r.get(s.id), t));
}
function e5v(t) {
  return t === 1 ? {
    title: D(4043, null),
    detail: D(4044, null)
  } : {
    title: D(4045, null, t),
    detail: D(4046, null)
  };
}
function t5v(t, e) {
  const n = [];
  for (const i of t.backgroundWorkItems.value) i.kind === "shell" && n.push({
    id: i.id,
    terminalTitle: i.title,
    chatTitle: e.getComposerTitle(i.composerId),
    composerId: i.composerId,
    startTimeMs: i.startTimeMs
  });
  return n;
}
function Rsc(t) {
  let e = 0,
    n = 0;
  for (const i of t.backgroundWorkItems.value) switch (i.kind) {
    case "shell":
      e++;
      break;
    case "subagent":
      if (wc(i.subagentComposerId ?? i.id)) break;
      n++;
      break;
  }
  return {
    shellCount: e,
    subagentCount: n,
    totalCount: e + n
  };
}
function n5v(t) {
  return Rsc(t).totalCount > 0;
}
async function IHw(t, e, n) {
  return Asc(t, e, n).length > 0 || Rsc(e).shellCount > 0;
}
var t3s,
  i5v,
  fdt = L({
    "windowQuitConfirmation.js"() {
      "use strict";

      E(), mp(), Lt(), Un(), kt(), S_(), t3s = Qn("windowQuitConfirmationOverrideService"), i5v = class {
        tryConfirm() {}
      }, Cn(t3s, i5v, 1, 0);
    }
  }),
  Psc,
  r5v = L({
    "glass-zoom-applier-service.js"() {
      "use strict";

      E(), kt(), Psc = gl("glassZoomApplierService");
    }
  }),
  Y9i,
  s5v,
  Msc,
  X9i,
  Dsc,
  n3s,
  gdt = L({
    "constants.js"() {
      "use strict";

      E(), Ri(), Y9i = La ? "windows" : n_ ? "linux" : "mac", s5v = La ? 36 : 32, Msc = !vr, X9i = 40, Dsc = 8, n3s = 80;
    }
  }),
  r6 = L({
    "use-workspace.react.js"() {
      "use strict";

      E(), nBe();
    }
  });
import { c as o5v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as i3s, useEffectEvent as r3s, useRef as xHw } from "./react-runtime/react/esm-index-production.js";
function AHw(t) {
  return t === "activateCloudAgentRequested" || t === "sidebarActionRequested" || t === "editorPanelNewTabMenuRequested" || t === "newProjectSubagentRequested" || t === "newProjectRequested" || t === "newAgentWithCloudTargetRequested" || t === "newAgentWithWorkspaceTargetRequested" || t === "newAgentRequested" || t === "revealFolderInFileTreeRequested" ? t : void 0;
}
function RHw(t) {
  if (typeof t != "object" || t === null) return;
  const e = t.ownerAgentId;
  return typeof e == "string" ? e : void 0;
}
function a5v(t, e, n) {
  t.clearDeferredEvent(e, n);
}
function du(t, e, n) {
  const i = Qe(ll),
    r = wAv(t) ? t : void 0,
    s = r === void 0 ? t : void 0;
  PHw(r, e, i, n), c5v(s, e, i, n);
}
function l5v(t, e, n) {
  const i = Qe(ll);
  c5v(t, e, i, n);
}
function c5v(t, e, n, i) {
  const r = o5v(31),
    s = i?.enabled ?? Nsc;
  let o;
  r[0] !== t ? (o = t === void 0 ? void 0 : AHw(t), r[0] = t, r[1] = o) : o = r[1];
  const a = o,
    l = i?.agentId;
  let c;
  r[2] !== l ? (c = S => {
    const k = RHw(S);
    return k === void 0 || l === void 0 ? !0 : k === l;
  }, r[2] = l, r[3] = c) : c = r[3];
  const u = c;
  let d;
  r[4] !== e || r[5] !== n || r[6] !== a || r[7] !== s || r[8] !== u || r[9] !== t ? (d = S => {
    if (S.type !== t || !s) return;
    const k = S.payload;
    u(k) && (a !== void 0 && CAv(S) && a5v(n, a, S), e(k));
  }, r[4] = e, r[5] = n, r[6] = a, r[7] = s, r[8] = u, r[9] = t, r[10] = d) : d = r[10];
  const h = r3s(d);
  let p;
  r[11] !== e || r[12] !== n || r[13] !== a ? (p = async S => {
    if (a === void 0) return;
    const k = T => S(T.payload);
    let w = n.getDeferredEvent(a, k);
    for (; w !== void 0;) {
      const T = w.payload;
      a5v(n, a, w), await e(T), w = n.getDeferredEvent(a, k);
    }
  }, r[11] = e, r[12] = n, r[13] = a, r[14] = p) : p = r[14];
  const f = r3s(p);
  let g;
  r[15] !== n || r[16] !== h || r[17] !== t ? (g = () => {
    if (t === void 0) return;
    const S = n.onEmittedInternal(k => {
      const {
        event: w
      } = k;
      h(w);
    });
    return () => S.dispose();
  }, r[15] = n, r[16] = h, r[17] = t, r[18] = g) : g = r[18];
  let _;
  r[19] !== n || r[20] !== t ? (_ = [n, t], r[19] = n, r[20] = t, r[21] = _) : _ = r[21], i3s(g, _);
  let b;
  r[22] !== a || r[23] !== s || r[24] !== u || r[25] !== f ? (b = () => {
    a === void 0 || !s || f(u);
  }, r[22] = a, r[23] = s, r[24] = u, r[25] = f, r[26] = b) : b = r[26];
  let y;
  r[27] !== a || r[28] !== s || r[29] !== u ? (y = [a, s, u], r[27] = a, r[28] = s, r[29] = u, r[30] = y) : y = r[30], i3s(b, y);
}
function PHw(t, e, n, i) {
  const r = o5v(31),
    {
      workspace: s
    } = ox(),
    o = Qe(Jp),
    a = s.workspaceIdentifier.id,
    l = i?.agentId,
    c = i?.enabled ?? Nsc,
    u = i?.enabled !== void 0;
  let d;
  r[0] !== o || r[1] !== l || r[2] !== a ? (d = T => {
    const I = o.getActiveAgentId();
    if (T.targetAgentId !== void 0 && T.targetAgentId !== I) return "reject";
    if (T.targetAgentId !== void 0) {
      if (l === void 0 || T.targetAgentId !== l) return "skip";
    } else if (T.targetWorkspaceId !== void 0 && T.targetWorkspaceId !== a) return "skip";
    return "match";
  }, r[0] = o, r[1] = l, r[2] = a, r[3] = d) : d = r[3];
  const h = d,
    p = xHw(void 0);
  let f;
  r[4] !== e || r[5] !== n || r[6] !== c || r[7] !== h || r[8] !== t ? (f = T => {
    const I = h(T);
    if (I === "reject") {
      t !== void 0 && n.clearDeferred(t);
      return;
    }
    I === "skip" || !c || (e(void 0), p.current = T.requestId);
  }, r[4] = e, r[5] = n, r[6] = c, r[7] = h, r[8] = t, r[9] = f) : f = r[9];
  const g = r3s(f);
  let _;
  r[10] !== e || r[11] !== n || r[12] !== u || r[13] !== t ? (_ = T => {
    if (t === void 0) return;
    const I = n.getDeferredEnvelope(t);
    if (!I || p.current === I.requestId) return;
    const A = T(I);
    if (A === "reject") {
      n.clearDeferred(t);
      return;
    }
    A === "match" && (e(void 0), p.current = I.requestId, u && n.clearDeferred(t));
  }, r[10] = e, r[11] = n, r[12] = u, r[13] = t, r[14] = _) : _ = r[14];
  const b = r3s(_);
  let y;
  r[15] !== n || r[16] !== g || r[17] !== t ? (y = () => {
    if (t === void 0) return;
    const T = n.onEmittedInternal(I => {
      const {
        event: A,
        envelope: P
      } = I;
      A.type !== t || !P || g(P);
    });
    return () => T.dispose();
  }, r[15] = n, r[16] = g, r[17] = t, r[18] = y) : y = r[18];
  let S;
  r[19] !== n || r[20] !== t ? (S = [n, t], r[19] = n, r[20] = t, r[21] = S) : S = r[21], i3s(y, S);
  let k;
  r[22] !== c || r[23] !== h || r[24] !== b || r[25] !== t ? (k = () => {
    t === void 0 || !c || b(h);
  }, r[22] = c, r[23] = h, r[24] = b, r[25] = t, r[26] = k) : k = r[26];
  let w;
  r[27] !== c || r[28] !== h || r[29] !== t ? (w = [c, h, t], r[27] = c, r[28] = h, r[29] = t, r[30] = w) : w = r[30], i3s(k, w);
}
var Nsc,
  k1 = L({
    "use-command-bridge.react.js"() {
      "use strict";

      E(), gv(), Dw(), EAv(), Yn(), r6(), Nsc = !0;
    }
  }),
  pu = L({
    "use-feature-gate.react.js"() {
      "use strict";

      E(), pN();
    }
  });
function _7(t, e) {
  const n = Qe(Vu);
  return qO(n, t, e);
}
var uee = L({
  "use-glass-application-property.react.js"() {
    "use strict";

    E(), VJ(), fu(), Yn();
  }
});
import { c as MHw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as DHw } from "./react-runtime/react/esm-index-production.js";
function aK() {
  const t = MHw(4),
    e = Qe(Q1);
  let n;
  t[0] !== e ? (n = o => {
    const a = e.onDidChangeReducedMotion(o);
    return () => a.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e ? (r = () => e.isMotionReduced(), t[2] = e, t[3] = r) : r = t[3];
  const s = r;
  return DHw(i, s, s);
}
var lK = L({
    "use-motion-reduced.react.js"() {
      "use strict";

      E(), Cy(), Yn();
    }
  }),
  u5v = {};
fa(u5v, {
  createEffectsWorkerClient: () => NHw
});
function d5v(t, e) {
  const n = t.getBoundingClientRect();
  return {
    width: Math.max(1, n.width),
    height: Math.max(1, n.height),
    devicePixelRatio: Math.min(e.devicePixelRatio || 1, h5v)
  };
}
async function NHw(t) {
  const e = t.ownerDocument.defaultView;
  if (!e) throw new Error("EffectsWorker requires a canvas attached to a window");
  const n = await gtg(Gp.asBrowserUri(m5v), p5v);
  try {
    const i = t.transferControlToOffscreen();
    n.postMessage({
      type: "initialize",
      canvas: i,
      size: d5v(t, e)
    }, [i]);
    let r = !1;
    const s = new e.ResizeObserver(() => {
      r || n.postMessage({
        type: "resize",
        size: d5v(t, e)
      });
    });
    return s.observe(t), {
      showConfetti() {
        r || n.postMessage({
          type: "showConfetti"
        });
      },
      dispose() {
        r || (r = !0, s.disconnect(), n.terminate());
      }
    };
  } catch (i) {
    throw n.terminate(), i;
  }
}
var h5v,
  p5v,
  m5v,
  LHw = L({
    "effects-worker-client.js"() {
      "use strict";

      E(), b9e(), Yi(), h5v = 2, p5v = "EffectsWorker", m5v = "vs/glass/browser/effects/effectsWorkerMain.js";
    }
  });
function Lsc(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Q9i(t, e) {
  const n = new Set(e);
  return Object.keys(t).every(i => n.has(i));
}
function Z6n(t, e) {
  if (typeof t != "string") return null;
  const n = t.trim();
  return n.length > 0 && n.length <= e ? n : null;
}
function s3s(t, e) {
  if (t !== void 0) return Z6n(t, e);
}
function OHw(t) {
  if (!Lsc(t) || !Q9i(t, ["name", "optional"])) return null;
  const e = Z6n(t.name, wen);
  return e === null || typeof t.optional != "boolean" ? null : {
    name: e,
    optional: t.optional
  };
}
function FHw(t) {
  if (!Lsc(t) || typeof t.type != "string") return null;
  switch (t.type) {
    case "add_secrets":
      {
        if (!Q9i(t, ["type", "title", "secrets", "reason"]) || !Array.isArray(t.secrets) || t.secrets.length === 0 || t.secrets.length > w5v) return null;
        const e = s3s(t.title, wen),
          n = s3s(t.reason, l3s),
          i = t.secrets.map(OHw);
        return e === null || n === null || i.some(r => r === null) ? null : {
          type: "add_secrets",
          ...(e !== void 0 ? {
            title: e
          } : {}),
          secrets: i.filter(r => r !== null),
          ...(n !== void 0 ? {
            reason: n
          } : {})
        };
      }
    case "add_egress_allowlist_domain":
      {
        if (!Q9i(t, ["type", "domain", "title", "reason"])) return null;
        const e = Z6n(t.domain, wen),
          n = s3s(t.title, wen),
          i = s3s(t.reason, l3s);
        if (e === null || n === null || i === null) return null;
        const r = e.toLowerCase();
        try {
          const s = new URL(`https://${r}`);
          if (s.hostname !== r || s.port !== "" || s.pathname !== "/" || r.includes("*")) return null;
        } catch {
          return null;
        }
        return {
          type: "add_egress_allowlist_domain",
          domain: r,
          ...(n !== void 0 ? {
            title: n
          } : {}),
          ...(i !== void 0 ? {
            reason: i
          } : {})
        };
      }
    case "external_action":
      {
        if (!Q9i(t, ["type", "id", "title", "instructions"])) return null;
        const e = Z6n(t.id, wen),
          n = Z6n(t.title, wen),
          i = Z6n(t.instructions, l3s);
        return e === null || n === null || i === null ? null : {
          type: "external_action",
          id: e,
          title: n,
          instructions: i
        };
      }
    default:
      return null;
  }
}
function f5v(t) {
  if (!Lsc(t) || !Q9i(t, ["actions"]) || !Array.isArray(t.actions) || t.actions.length === 0 || t.actions.length > k5v) return null;
  const e = t.actions.map(FHw);
  if (e.some(r => r === null)) return null;
  const n = e.filter(r => r !== null),
    i = new Set();
  for (const r of n) if (r.type === "external_action") {
    if (i.has(r.id)) return null;
    i.add(r.id);
  }
  return {
    actions: n
  };
}
function BHw(t) {
  try {
    return f5v(JSON.parse(t));
  } catch {
    return null;
  }
}
function UHw(t) {
  if (!t.succeeded || t.providerIdentifier !== y5v || t.toolName !== S5v) return null;
  const e = typeof t.argumentsValue == "string" ? BHw(t.argumentsValue) : f5v(t.argumentsValue);
  return e === null ? null : {
    actions: e.actions,
    ...(t.toolCallId !== void 0 ? {
      toolCallId: t.toolCallId
    } : {})
  };
}
function jHw(t) {
  return t.replace(/\n{3,}/g, `

`).trim();
}
function $Hw(t, e) {
  if (e <= 0) return !0;
  const n = t.lastIndexOf(`
`, e - 1),
    i = n < 0 ? 0 : n + 1;
  for (let r = i; r < e; r++) {
    const s = t[r];
    if (s !== " " && s !== "	") return !1;
  }
  return !0;
}
function HHw(t) {
  const e = [],
    n = new RegExp(`<${C5v}\\b`, "gi");
  for (const i of t.matchAll(n)) i.index !== void 0 && e.push(i.index);
  return e;
}
function WHw(t, e) {
  const n = [];
  c3s.lastIndex = e;
  let i = !1;
  for (let r = c3s.exec(t); r; r = c3s.exec(t)) {
    const s = r[0];
    if (s.toLowerCase() === "<![cdata[") {
      i = !0;
      continue;
    }
    if (s === "]]>") {
      i = !1;
      continue;
    }
    i || n.push({
      start: r.index,
      end: r.index + s.length
    });
  }
  return n;
}
function GHw(t) {
  if (!t) return !1;
  const e = t.trim().toLowerCase();
  return e === "true" || e === "1" || e === "yes";
}
function o3s(t) {
  return t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
}
function g5v(t) {
  let e = "",
    n = 0;
  d3s.lastIndex = 0;
  for (let i = d3s.exec(t); i; i = d3s.exec(t)) {
    e += o3s(t.slice(n, i.index).replace(/<[^>]*>/g, ""));
    const r = i.index + i[0].length,
      s = t.indexOf("]]>", r);
    if (s < 0) {
      e += o3s(t.slice(i.index).replace(/<[^>]*>/g, "")), n = t.length;
      break;
    }
    e += t.slice(r, s), n = s + 3;
  }
  return e += o3s(t.slice(n).replace(/<[^>]*>/g, "")), e.trim();
}
function v5v(t) {
  const e = new Map();
  u3s.lastIndex = 0;
  for (let n = u3s.exec(t); n; n = u3s.exec(t)) e.set(n[1].toLowerCase(), o3s((n[2] ?? n[3] ?? "").trim()));
  return e;
}
function Hme(t, e) {
  return t.get(e.toLowerCase()) ?? null;
}
function qHw(t) {
  const e = /^<\s*env_setup_actions\b([^>]*)>/i.exec(t.trimStart());
  if (!e) return null;
  const n = /<\/\s*env_setup_actions\s*>\s*$/i.exec(t);
  if (!n) return null;
  const r = t.indexOf(e[0]) + e[0].length,
    s = n.index;
  return s < r ? null : {
    attributes: v5v(e[1] ?? ""),
    body: t.slice(r, s)
  };
}
function Osc(t, e) {
  const n = e.join("|"),
    i = new RegExp(`<\\s*(${n})\\b([^>]*?)(?:\\/\\s*>|>([\\s\\S]*?)<\\s*\\/\\s*\\1\\s*>)`, "gi"),
    r = [];
  for (let s = i.exec(t); s; s = i.exec(t)) r.push({
    attributes: v5v(s[2] ?? ""),
    body: s[3] ?? "",
    start: s.index,
    tagName: s[1].toLowerCase()
  });
  return r.sort((s, o) => s.start - o.start);
}
function a3s(t, e) {
  return g5v(Osc(t, [e])[0]?.body ?? "");
}
function zHw(t) {
  const e = Hme(t.attributes, "title") ?? void 0,
    n = Hme(t.attributes, "reason")?.trim() ?? "",
    i = [];
  for (const s of Osc(t.body, ["secret"])) {
    const o = Hme(s.attributes, "name")?.trim() ?? "",
      a = g5v(s.body),
      l = o || a;
    l && i.push({
      name: l,
      optional: GHw(Hme(s.attributes, "optional"))
    });
  }
  if (i.length === 0) return null;
  const r = (a3s(t.body, "reason") || n).trim();
  return {
    type: "add_secrets",
    title: e,
    secrets: i,
    reason: r.length > 0 ? r : void 0
  };
}
function VHw(t) {
  const e = Hme(t.attributes, "title") ?? void 0,
    n = Hme(t.attributes, "username_secret_name")?.trim() ?? "",
    i = Hme(t.attributes, "password_secret_name")?.trim() ?? "",
    r = Hme(t.attributes, "otp_seed_secret_name")?.trim() ?? "",
    s = Hme(t.attributes, "reason")?.trim() ?? "";
  if (!n || !i) return null;
  const o = (a3s(t.body, "reason") || s).trim();
  return {
    type: "add_test_login",
    title: e,
    usernameSecretName: n,
    passwordSecretName: i,
    otpSeedSecretName: r.length > 0 ? r : void 0,
    reason: o.length > 0 ? o : void 0
  };
}
function KHw(t) {
  const e = Hme(t.attributes, "id")?.trim() ?? "",
    n = Hme(t.attributes, "title")?.trim() ?? "";
  if (!e || !n) return null;
  const i = a3s(t.body, "instructions");
  return i ? {
    type: "external_action",
    id: e,
    title: n,
    instructions: i
  } : null;
}
function YHw(t) {
  const e = Hme(t.attributes, "domain")?.trim() ?? "";
  if (!e) return null;
  const n = Hme(t.attributes, "title")?.trim() ?? void 0,
    i = Hme(t.attributes, "reason")?.trim() ?? "",
    r = (a3s(t.body, "reason") || i).trim();
  return {
    type: "add_egress_allowlist_domain",
    domain: e,
    title: n,
    reason: r.length > 0 ? r : void 0
  };
}
function XHw(t) {
  const e = Hme(t.attributes, "version"),
    n = e ? Number.parseInt(e, 10) : null,
    i = [];
  for (const r of Osc(t.body, ["add_secrets", "add_test_login", "external_action", "add_egress_allowlist_domain"])) switch (r.tagName) {
    case "add_secrets":
      {
        const s = zHw(r);
        s && i.push(s);
        break;
      }
    case "add_test_login":
      {
        const s = VHw(r);
        s && i.push(s);
        break;
      }
    case "external_action":
      {
        const s = KHw(r);
        s && i.push(s);
        break;
      }
    case "add_egress_allowlist_domain":
      {
        const s = YHw(r);
        s && i.push(s);
        break;
      }
    default:
      break;
  }
  return {
    version: Number.isFinite(n) ? n : null,
    actions: i
  };
}
function QHw(t) {
  const e = HHw(t);
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n],
      r = $Hw(t, i);
    for (const s of WHw(t, i)) {
      const o = s.end,
        a = t.slice(i, o);
      if (!r && !T5v.test(a)) continue;
      const l = qHw(a);
      if (!l) continue;
      const {
        version: c,
        actions: u
      } = XHw(l);
      if (u.length === 0) continue;
      const d = t.slice(0, i),
        h = t.slice(o);
      return {
        version: c,
        actions: u,
        rawXml: a,
        remainingText: jHw(`${d}${h}`)
      };
    }
  }
  return null;
}
function ZHw(t) {
  const {
    scopeId: e,
    actionSignatureHash: n
  } = t;
  return [`env_setup_unblock_agent_submitted:${e}:${n}`, `env_setup_unlock_testing_submitted:${e}:${n}`, `env_setup_continue_without_unblocking_submitted:${e}:${n}`, `env_setup_continue_without_testing_submitted:${e}:${n}`];
}
function JHw(t) {
  const {
    scopeId: e,
    actionSignatureHash: n,
    getStorageItem: i
  } = t;
  return e ? ZHw({
    scopeId: e,
    actionSignatureHash: n
  }).some(r => i(r) === "true") : !1;
}
function _5v(t) {
  switch (t.type) {
    case "add_secrets":
      return `add_secrets(${[...t.secrets].map(n => `${n.name}:${n.optional ? "1" : "0"}`).sort().join(",")})`;
    case "add_test_login":
      return `add_test_login(${t.usernameSecretName},${t.passwordSecretName},${t.otpSeedSecretName ?? ""})`;
    case "external_action":
      return `external_action(${t.id})`;
    case "add_egress_allowlist_domain":
      return `add_egress_allowlist_domain(${t.domain})`;
    default:
      return t;
  }
}
function eWw(t) {
  return t.map(_5v).join("|");
}
function tWw(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) e = e * 31 + t.charCodeAt(n) >>> 0;
  return e.toString(36);
}
function nWw(t) {
  return tWw(eWw(t));
}
function b5v(t) {
  return t.text && t.text.trim().length > 0 ? t.text : t.richText ?? "";
}
function iWw(t) {
  return t.split(/\r?\n/).map(e => e.trim()).filter(e => e.length > 0);
}
function rWw(t) {
  const e = iWw(t),
    n = e.indexOf(A5v);
  if (n === -1) return null;
  const i = e.findIndex((o, a) => a > n && x5v.some(l => l === o));
  if (i === -1) return null;
  const r = e.slice(n + 1, i).filter(o => o.startsWith("- "));
  let s = !1;
  for (const o of r) {
    const a = R5v.exec(o);
    if (a) {
      if (a[1] === "not done") return "continue_without_unblocking";
      s = !0;
      continue;
    }
    const l = o.includes(":") ? o.slice(o.indexOf(":") + 1).trim() : o;
    if (M5v.some(c => l.includes(c))) return "continue_without_unblocking";
    P5v.some(c => l.includes(c)) && (s = !0);
  }
  return s ? "unblock_agent" : null;
}
function sWw(t) {
  const e = (t ?? "").trim().toLowerCase(),
    n = rWw(e);
  return n !== null ? n : E5v.some(i => e.startsWith(i)) ? "unblock_agent" : I5v.some(i => e.startsWith(i)) ? "continue_without_unblocking" : "general";
}
function oWw(t) {
  const {
    conversation: e,
    isAgentRunning: n,
    isEnvironmentSetupAgent: i,
    parseActionsFromMessageText: r,
    generalizedEnvSetupEnabled: s = !1
  } = t;
  if (!i) return [];
  const o = [],
    a = [];
  let l = 0;
  const c = (h, p, f) => {
      l += 1;
      const g = nWw(p);
      a.push({
        id: `${f}:${g}:${l}`,
        requestIndex: l,
        actionSignatureHash: g,
        messageIndex: h,
        actions: p
      });
    },
    u = h => {
      if (h.length === 0) return;
      const p = new Map();
      for (const {
        request: g
      } of h) for (const _ of g.actions) {
        const b = _5v(_);
        p.delete(b), p.set(b, _);
      }
      const f = h[h.length - 1];
      f === void 0 || p.size === 0 || c(f.messageIndex, [...p.values()], `mcp-turn-${f.messageIndex}`);
    };
  let d = [];
  for (let h = 0; h < e.length; h++) {
    const p = e[h];
    if (!p) continue;
    if (s && p.role === "human" && (u(d), d = []), p.isSetupVmEnvironmentToolResult && o.push(h), s) {
      p.envSetupMcpActionRequest !== void 0 && d.push({
        messageIndex: h,
        request: p.envSetupMcpActionRequest
      });
      continue;
    }
    if (p.role !== "ai" || p.isDone !== !0) continue;
    const f = b5v(p);
    if (f.trim().length === 0) continue;
    const g = r(f);
    if (!g?.length) continue;
    const _ = p.bubbleId?.trim().length ? p.bubbleId : `message-${h}`;
    c(h, g, _);
  }
  return s && !n && u(d), a.map(h => {
    const p = o.find(g => g > h.messageIndex) ?? e.length,
      f = e.slice(h.messageIndex + 1, p).some(g => g.role !== "human" ? !1 : sWw(b5v(g)) !== "general");
    return {
      id: h.id,
      requestIndex: h.requestIndex,
      actionSignatureHash: h.actionSignatureHash,
      actions: h.actions,
      isActive: h.requestIndex === a.length && !o.some(g => g > h.messageIndex),
      hasSubmittedProceedFollowup: f
    };
  });
}
function aWw(t) {
  const {
    actionHistory: e,
    isActionSubmissionPersisted: n
  } = t;
  return e.some(i => !i.isActive || i.hasSubmittedProceedFollowup === !0 ? !1 : !(n?.(i.actionSignatureHash) ?? !1));
}
function lWw(t) {
  const e = oWw(t),
    n = aWw({
      actionHistory: e,
      isActionSubmissionPersisted: t.isActionSubmissionPersisted
    });
  return {
    actionHistory: e,
    hasBlockingActions: n,
    isSaveEnvironmentReady: !t.isAgentRunning && !n
  };
}
var y5v,
  S5v,
  k5v,
  w5v,
  wen,
  l3s,
  C5v,
  T5v,
  c3s,
  u3s,
  d3s,
  E5v,
  I5v,
  x5v,
  A5v,
  R5v,
  P5v,
  M5v,
  D5v = L({
    "env-setup-actions.ts"() {
      E(), y5v = "cursor-cloud", S5v = "request-environment-setup-actions", k5v = 20, w5v = 50, wen = 256, l3s = 4e3, C5v = "env_setup_actions", T5v = /<(add_secrets|add_test_login|add_egress_allowlist_domain|external_action)\b/i, c3s = /<!\[CDATA\[|\]\]>|<\/\s*env_setup_actions\s*>/gi, u3s = /([A-Za-z_][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, d3s = /<!\[CDATA\[/gi, E5v = ["environment setup is unblocked. please continue with your main task and update agents.md.", "unblock agent and proceed with environment setup.", "unlock testing and proceed with environment setup."], I5v = ["environment setup is incomplete. please continue with your main task as best you can and update agents.md.", "proceed as best you can to unblock agent with incomplete setup.", "proceed as best you can to unlock testing with incomplete setup."], x5v = ["blocking actions resolved. please continue with the environment setup.", "environment setup actions are resolved. continue with the main task.", "please proceed with hello world task and update agents.md."], A5v = "env setup action status:", R5v = /^- .+:\s*(done|not done)(?:$|\s*\()/, P5v = ["the user chose to", "the user completed", "the user approved"], M5v = ["the user skipped", "the user rejected"];
    }
  });
function cWw(t) {
  if (t !== void 0) return UHw(t) ?? void 0;
}
function uWw(t) {
  return t.providerIdentifier === B5v && t.toolName === U5v;
}
function N5v(t) {
  return uWw(t) && t.succeeded;
}
function dWw(t) {
  if (!L5v(t)) return null;
  const e = mWw(h3s(t.buildId, t.build_id));
  if (e === Bsc) return null;
  const n = h3s(t.environmentJson, t.environment_json);
  if (L5v(n)) {
    const s = F5v(n.install),
      o = F5v(n.start);
    return s === null || o === null ? null : {
      installScript: s,
      startScript: o,
      buildId: e
    };
  }
  const i = O5v(h3s(t.installScript, t.install_script)),
    r = O5v(h3s(t.startScript, t.start_script));
  return i === null || r === null ? null : {
    installScript: i,
    startScript: r,
    buildId: e
  };
}
function Fsc(t) {
  return N5v(t) ? dWw(t.argumentsValue) : null;
}
function hWw(t) {
  let e = null,
    n = 0;
  for (const i of t) {
    const r = Fsc(i);
    r !== null && (n += 1, e = {
      ...r,
      proposalIndex: n,
      revision: i.toolCallId ?? `legacy:${n}:${JSON.stringify(r)}`
    });
  }
  return e;
}
function pWw(t) {
  let e = null,
    n = 0;
  for (const i of t) {
    const r = Fsc(i);
    r !== null && (n += 1, r.buildId !== void 0 && (e = {
      ...r,
      proposalIndex: n,
      revision: i.toolCallId ?? `legacy:${n}:${JSON.stringify(r)}`
    }));
  }
  return e;
}
function L5v(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function h3s(...t) {
  for (const e of t) if (e !== void 0) return e;
}
function mWw(t) {
  if (t !== void 0) return typeof t != "string" ? Bsc : t;
}
function O5v(t) {
  return typeof t == "string" ? t : null;
}
function F5v(t) {
  return t === void 0 ? "" : typeof t == "string" ? t : null;
}
var B5v,
  U5v,
  Bsc,
  fWw = L({
    "environment-json-proposal.ts"() {
      "use strict";

      E(), D5v(), B5v = "cursor-cloud", U5v = "propose-environment-json", Bsc = Symbol("invalid_string");
    }
  });
function gWw({
  composers: t,
  normalizedSelectedRepoUrl: e,
  setupRepoUrls: n,
  singleRepoCandidateUrls: i,
  selectedBranch: r,
  normalizeRepoUrl: s,
  isFailed: o,
  getHasSnapshot: a,
  nowMs: l,
  maxResumeAgeMs: c
}) {
  if (!e) return;
  const u = new Set(i.map(s)),
    d = new Set((n?.length ? n : [e]).map(s));
  let h, p;
  for (const f of t) {
    if (o(f) || f.isArchived || f.createdAtMs < l - c || a(f.bcId) === !1) continue;
    const g = f.repoUrls.length > 0 ? f.repoUrls : f.repoUrl ? [f.repoUrl] : [],
      _ = new Set(g.map(s)),
      b = d.size === 1 && _.size === 1 && u.has(_.values().next().value ?? ""),
      y = _.size === d.size && [..._].every(S => d.has(S));
    !b && !y || ((h === void 0 || f.createdAtMs > h.createdAtMs) && (h = f), r && f.branchName === r && (p === void 0 || f.createdAtMs > p.createdAtMs) && (p = f));
  }
  return p ?? h;
}
var vWw = L({
  "environment-setup-resume-run.ts"() {
    "use strict";

    E();
  }
});
function j5v(t) {
  if (!t.bcId) return {
    kind: "invalid",
    reason: "missing_background_composer_id"
  };
  if (!t.repoUrl) return {
    kind: "invalid",
    reason: "missing_repository_url"
  };
  if (t.target === "team" && !t.teamId) return {
    kind: "invalid",
    reason: "missing_team_id"
  };
  if (t.target === "team" && t.isTeamEnvironmentWriteRestricted) return {
    kind: "invalid",
    reason: "team_environment_write_restricted"
  };
  const e = t.currentEnvironment?.scope === t.target;
  if (!e && t.draftEnvironmentResolution.kind === "not_resolved") return {
    kind: "needs_draft_environment",
    target: t.target
  };
  const n = e ? t.currentEnvironment?.environmentPublicId : t.draftEnvironmentResolution.kind === "resolved" ? t.draftEnvironmentResolution.environment?.environmentPublicId : void 0,
    i = {
      bcId: t.bcId,
      repoUrl: t.repoUrl,
      installCommand: t.installCommand || void 0,
      startCommand: t.startCommand || void 0,
      environmentBuildId: t.environmentBuildId || void 0,
      environmentName: t.environmentName || void 0,
      repoConfig: _Ww(t.repoConfig),
      environmentPublicId: n,
      egressConfig: t.egressConfig
    };
  return t.target === "personal" ? {
    kind: "ready",
    plan: {
      ...i,
      target: "personal"
    }
  } : {
    kind: "ready",
    plan: {
      ...i,
      target: "team",
      scmRepoNodeId: t.scmRepoNodeId ?? "",
      gitEnterpriseUuid: t.gitEnterpriseUuid ?? void 0
    }
  };
}
function _Ww(t) {
  return t === void 0 || t.repos.length !== 1 || t.repos[0]?.scmRepoNodeId?.trim() ? t : void 0;
}
function bWw(t) {
  switch (t) {
    case "missing_background_composer_id":
      return "Missing background composer ID";
    case "missing_repository_url":
      return "Missing repository URL";
    case "missing_team_id":
      return "Missing team ID";
    case "team_environment_write_restricted":
      return $5v;
    default:
      return t;
  }
}
var $5v,
  yWw = L({
    "environment-setup-save-plan.ts"() {
      "use strict";

      E(), $5v = "Team environment edits are limited to admins by your team settings.";
    }
  });
function SWw({
  interactionState: t,
  bcId: e,
  generalizedEnvSetupEnabled: n,
  savedInstallScript: i,
  savedStartScript: r,
  savedBaselineInstallScript: s,
  savedBaselineStartScript: o,
  latestProposal: a,
  latestBuildBackedProposal: l,
  latestLegacyInstallScript: c,
  fallbackInstallScript: u
}) {
  const d = t?.bcId === e ? t : null,
    h = a?.revision ?? null,
    p = G5v(d?.installEdit ?? null, h),
    f = G5v(d?.startEdit ?? null, h),
    g = p ?? a?.installScript ?? c ?? Usc(i) ?? Usc(u) ?? "",
    _ = f ?? a?.startScript ?? Usc(r) ?? "",
    b = d?.committedScripts ?? null,
    y = l !== null && (b === null || b.proposalIndex === null || l.proposalIndex > b.proposalIndex),
    S = b?.proposalRevision === h ? b : y && l !== null ? {
      installScript: l.installScript,
      startScript: l.startScript,
      proposalRevision: l.revision,
      proposalIndex: l.proposalIndex
    } : b,
    k = n ? S?.installScript ?? l?.installScript ?? s ?? "" : s ?? S?.installScript ?? a?.installScript ?? c ?? "",
    w = S?.startScript ?? l?.startScript ?? o ?? "",
    T = a?.buildId !== void 0 && d?.handledBuildProposal?.buildId === a.buildId && d.handledBuildProposal.revision === a.revision,
    I = a?.buildId !== void 0 && EWw({
      installScript: g,
      startScript: _,
      proposal: a
    }),
    A = I && !T ? a.buildId : void 0,
    P = a?.buildId !== void 0 && !T && !I;
  return {
    installScript: g,
    startScript: _,
    baselineInstallScript: k,
    baselineStartScript: w,
    proposalRevision: h,
    originatingBuildId: A,
    hasBuildScriptChanges: P,
    isScriptDirty: g !== k || _ !== w
  };
}
function H5v(t, {
  bcId: e,
  proposalRevision: n,
  installScript: i
}) {
  return {
    ...p3s(t, e),
    installEdit: {
      proposalRevision: n,
      value: i
    }
  };
}
function W5v(t, {
  bcId: e,
  proposalRevision: n,
  startScript: i
}) {
  return {
    ...p3s(t, e),
    startEdit: {
      proposalRevision: n,
      value: i
    }
  };
}
function kWw(t, {
  bcId: e,
  proposalRevision: n,
  proposalIndex: i,
  installScript: r,
  startScript: s
}) {
  return {
    ...p3s(t, e),
    committedScripts: {
      installScript: r,
      startScript: s,
      proposalRevision: n,
      proposalIndex: i
    }
  };
}
function wWw(t, {
  bcId: e,
  proposal: n
}) {
  const i = p3s(t, e);
  return n?.buildId === void 0 ? i : {
    ...i,
    handledBuildProposal: {
      buildId: n.buildId,
      revision: n.revision
    }
  };
}
function CWw({
  isScriptDirty: t,
  originatingBuildId: e,
  hasBuildScriptChanges: n,
  generalizedEnvSetupEnabled: i,
  isSaveReady: r,
  isEnvironmentSaved: s,
  hasBeenSaveReady: o,
  hasNonScriptChanges: a
}) {
  const l = i && e !== void 0,
    c = i && (n || t && (s || r || o)),
    u = t || a || l && s;
  return {
    isSaveReady: r,
    isReadyToSave: !s && r && !u,
    isUpToDate: s && !u,
    isSettingUp: !s && !r && !o,
    isDirty: u,
    hasPendingBuild: l,
    needsBuild: c
  };
}
function TWw({
  installScript: t,
  startScript: e
}) {
  return ["Please create a new environment build using these updated scripts, then propose them with the new build_id so I can save.", "", "Install script:", "```", t, "```", "", "Start script:", "```", e, "```"].join(`
`);
}
function p3s(t, e) {
  return t?.bcId === e ? t : {
    bcId: e,
    installEdit: null,
    startEdit: null,
    committedScripts: null,
    handledBuildProposal: null
  };
}
function G5v(t, e) {
  return t?.proposalRevision === e ? t.value : null;
}
function Usc(t) {
  return typeof t == "string" && t.length > 0 ? t : null;
}
function EWw({
  installScript: t,
  startScript: e,
  proposal: n
}) {
  return t.trim() === n.installScript.trim() && e.trim() === n.startScript.trim();
}
var IWw = L({
  "environment-setup-scripts.ts"() {
    "use strict";

    E();
  }
});
function xWw(t) {
  return t.liveEgressReapplyOutcome === "applied" || t.liveEgressReapplyOutcome === "stored_not_applied" || t.liveEgressReapplyOutcome === "unspecified" ? t.trigger === "allowlist_save" || t.mode === "allow_all" ? "force_complete_and_proceed" : t.trigger === "mode_clear" ? "reset_only" : "proceed_if_satisfied" : "skip";
}
function AWw(t) {
  if (t.decision === "force_complete_and_proceed") return !0;
  if (t.decision !== "proceed_if_satisfied") return !1;
  const e = t.requestedEgressDomains.map(i => i.trim()).filter(i => i.length > 0);
  if (e.length === 0) return !1;
  const n = new Set(t.savedAllowlist.map(i => i.trim()));
  return e.every(i => n.has(i));
}
function RWw(t) {
  return t === "default_with_network_settings" || t === "network_settings_only" || t === "parent_plus_network_settings";
}
function PWw(t) {
  return t === void 0 || t.trim().length === 0 ? {} : {
    ...YYa(t)
  };
}
function MWw(t) {
  const e = PWw(t.baseEnvironmentJson);
  return t.mode !== void 0 ? (e.egressMode = t.mode, RWw(t.mode) && t.allowlist.length > 0 ? e.egressAllowlist = [...t.allowlist] : delete e.egressAllowlist) : (delete e.egressMode, delete e.egressAllowlist), JSON.stringify(e);
}
function DWw({
  draftEnvironmentJson: t,
  actualPersonalEnvironmentJson: e,
  actualTeamEnvironmentJson: n,
  panelEnvironmentJson: i
}) {
  for (const r of [t, e, n]) if (typeof r == "string" && r.trim().length > 0) return r;
  return i;
}
function NWw(t) {
  const e = xWw({
    trigger: t.trigger,
    mode: t.mode,
    liveEgressReapplyOutcome: t.outcome
  });
  return {
    completeEgressBlockingAction: AWw({
      decision: e,
      requestedEgressDomains: t.requestedEgressDomains,
      savedAllowlist: t.allowlist
    }),
    notificationKind: t.outcome === "failed" ? "reapply_failed" : t.outcome === "stored_not_applied" ? "stored_not_applied" : "saved",
    resetTerminalSessions: e !== "skip"
  };
}
var LWw = L({
  "live-egress-reapply.ts"() {
    "use strict";

    E(), zo();
  }
});
function OWw({
  isTeamAdmin: t,
  personalWrites: e,
  restrictTeamEnvironmentWritesToAdmins: n
}) {
  return t ? "allowed" : e !== "allowed" ? e : n === void 0 ? "pending" : n ? "refused" : "allowed";
}
function FWw({
  personalWrites: t,
  hasTeam: e,
  teamWrites: n
}) {
  return t === "pending" ? "pending" : t === "allowed" || !e ? "personal" : n === "pending" ? "pending" : n === "allowed" ? "team" : void 0;
}
function BWw(t, e) {
  const n = new Set(Array.from(e, r => r.trim().toLowerCase()));
  if (!n.has(t.toLowerCase())) return t;
  const i = Array.from(t);
  for (let r = 2;; r += 1) {
    const s = ` (${r})`,
      a = `${i.slice(0, jsc - s.length).join("")}${s}`;
    if (!n.has(a.toLowerCase())) return a;
  }
}
var jsc,
  q5v,
  z5v,
  UWw = L({
    "new-environment-save-scope.ts"() {
      "use strict";

      E(), jsc = 255, q5v = "Personal environments aren't available for this account.", z5v = "Your access on this team doesn't include saving team environments.";
    }
  });