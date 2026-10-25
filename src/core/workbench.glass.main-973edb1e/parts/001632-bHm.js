function bHm(t) {
  return new Set([new URL(t.portalBaseUrl).hostname, new URL(t.portalWwwBaseUrl).hostname]);
}
var kes,
  yHm = L({
    "cursor-web-base-urls.ts"() {
      "use strict";

      E(), kes = {
        portalBaseUrl: "https://cursor.com",
        portalWwwBaseUrl: "https://www.cursor.com"
      };
    }
  });
function SHm(t) {
  return CHm.test(t);
}
function pCe(t) {
  return t.startsWith("bc-") && SHm(t.slice(3));
}
function RYa(t) {
  return t === "changes" || t === "desktop";
}
function Vbk(t) {
  return t.startsWith("/") && t.slice(1).split("/").every(e => e !== "" && e !== "." && e !== "..");
}
function PYa({
  path: t,
  startLine: e,
  endLine: n
}) {
  if (!Vbk(t)) return "invalid";
  if (e === void 0) return n === void 0 ? {
    path: t
  } : "invalid";
  const i = DYa.test(e) ? Number(e) : NaN,
    r = n === void 0 ? void 0 : DYa.test(n) ? Number(n) : NaN;
  return !Number.isSafeInteger(i) || i < 1 || r !== void 0 && (!Number.isSafeInteger(r) || r < i) ? "invalid" : r === void 0 ? {
    path: t,
    startLine: i
  } : {
    path: t,
    startLine: i,
    endLine: r
  };
}
function Kbk(t) {
  const e = t.split("&").map(l => {
      const c = l.indexOf("=");
      return c < 0 ? {
        key: l,
        value: void 0
      } : {
        key: l.slice(0, c),
        value: l.slice(c + 1)
      };
    }),
    n = e.filter(({
      key: l
    }) => l === "file"),
    i = e.filter(({
      key: l
    }) => l === "L"),
    [r] = n,
    [s] = i;
  if (r === void 0) return;
  if (n.length > 1 || i.length > 1 || n.length + i.length < e.length || r.value === void 0) return "invalid";
  let o;
  try {
    o = decodeURIComponent(r.value);
  } catch {
    return "invalid";
  }
  if (s === void 0) return PYa({
    path: o
  });
  const a = THm.exec(s.value ?? "");
  return a?.[1] === void 0 ? "invalid" : PYa({
    path: o,
    startLine: a[1],
    endLine: a[2]
  });
}
function Ybk(t) {
  if (t.get("app") !== "files" || !t.has("path")) return;
  const [e, ...n] = t.getAll("path"),
    [i, ...r] = t.getAll("startLine"),
    [s, ...o] = t.getAll("endLine");
  return e === void 0 || n.length + r.length + o.length > 0 ? "invalid" : PYa({
    path: e,
    startLine: i,
    endLine: s
  });
}
function kHm(t, e) {
  const n = Ybk(e);
  return n !== void 0 ? n === "invalid" ? {
    kind: "cloud",
    id: t
  } : {
    kind: "cloud",
    id: t,
    file: n
  } : wHm(t, e);
}
function wHm(t, e) {
  const n = e.get("app");
  return n === "code" ? {
    kind: "cloud",
    id: t,
    view: "changes"
  } : n === "desktop" ? {
    kind: "cloud",
    id: t,
    view: "desktop"
  } : {
    kind: "cloud",
    id: t
  };
}
function Xbk(t) {
  for (const e of ["selectedBcId", "id"]) {
    const n = t.get(e);
    if (n !== null && pCe(n)) return n;
  }
}
function Qbk(t) {
  try {
    const e = new URL(t.trim(), MYa);
    if (e.origin !== new URL(MYa).origin || e.search.length > 0) return;
    const n = e.pathname.split("/").filter(Boolean);
    if (n.length !== 1 && n.length !== 2 || e.pathname !== `/${n.join("/")}`) return;
    const [i, r] = n,
      s = e.hash.startsWith("#") ? e.hash.slice(1) : e.hash;
    if (i === void 0 || r !== void 0 && s.length > 0) return;
    const o = Kbk(s);
    if (o !== void 0) return {
      id: i,
      file: o
    };
    const a = r || s || void 0;
    return a !== void 0 && !RYa(a) ? void 0 : a === void 0 ? {
      id: i
    } : {
      id: i,
      view: a
    };
  } catch {
    return;
  }
}
function Zbk(t, e) {
  try {
    const n = t.trim(),
      i = n.startsWith("/agents") ? `${e.portalBaseUrl}${n}` : n,
      r = new URL(i);
    if (r.protocol !== "https:" || !bHm(e).has(r.hostname) || r.port.length > 0) return;
    const s = r.pathname.split("/").filter(Boolean);
    if (s.length === 1 && s[0] === "agents") {
      if (r.pathname !== "/agents") return;
      const l = Xbk(r.searchParams);
      return l === void 0 ? void 0 : kHm(l, r.searchParams);
    }
    if (s.length !== 2 || s[0] !== "agents" || r.pathname !== `/${s.join("/")}`) return;
    const o = s[1];
    if (o === void 0 || !pCe(o)) return;
    const a = r.searchParams.get("child-id");
    return a !== null && pCe(a) ? wHm(a, r.searchParams) : kHm(o, r.searchParams);
  } catch {
    return;
  }
}
function uX(t, e = kes) {
  const n = Zbk(t, e);
  if (n !== void 0) return n;
  const i = Qbk(t);
  if (i === void 0) return;
  const {
    id: r,
    view: s,
    file: o
  } = i;
  if (pCe(r)) return o !== void 0 ? o === "invalid" ? {
    kind: "cloud",
    id: r
  } : {
    kind: "cloud",
    id: r,
    file: o
  } : s === void 0 ? {
    kind: "cloud",
    id: r
  } : RYa(s) ? {
    kind: "cloud",
    id: r,
    view: s
  } : void 0;
  if (SHm(r) && s === void 0 && o === void 0) return {
    kind: "local",
    id: r
  };
}
var CHm,
  MYa,
  THm,
  DYa,
  NYa = L({
    "agent-links.ts"() {
      "use strict";

      E(), yHm(), CHm = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, MYa = "https://agent-link.invalid/", THm = /^(\d+)(?:-(\d+))?$/, DYa = /^\d+$/;
    }
  });
function wes(t) {
  const e = t.trim().replace(/\\/g, "/").split("/").filter(n => n !== "" && n !== ".");
  return e.length === 0 ? "." : e.join("/");
}
function Jbk(t, e) {
  let n;
  const i = () => (n ??= e.resolve().then(s => s.kind === "resolved" && !s.draft ? {
      kind: "refused",
      message: EHm
    } : s, s => ({
      kind: "refused",
      message: s instanceof Error ? s.message : String(s)
    })).then(s => (s.kind === "refused" && (n = void 0), s)), n),
    r = async s => {
      const o = await i();
      return o.kind === "refused" ? o : s(o.appId);
    };
  return {
    openingKey: t,
    list: () => r(s => e.list(s)),
    sync: void 0,
    apply: void 0,
    set: s => r(o => e.set(o, s)),
    remove: s => r(o => e.remove(o, {
      name: s
    }))
  };
}
var EHm,
  IHm = L({
    "app-secrets-drafts.ts"() {
      "use strict";

      E(), EHm = "This folder already has a published app. Manage its secrets from the app's Publish Settings.";
    }
  });
function eyk(t) {
  return Kbd.test(t) && t.length <= MHm;
}
function tyk(t) {
  const e = (t ?? "").trim().replace(/\\/g, "/");
  return e.length > NHm || LHm.test(e) || e.startsWith("/") || /^[a-zA-Z]:/.test(e) || e.split("/").includes("..") ? null : wes(e);
}
function xHm(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function AHm(t, e) {
  const n = new Set(e);
  return Object.keys(t).every(i => n.has(i));
}
function nyk(t) {
  if (!xHm(t) || !AHm(t, ["name", "reason"])) return null;
  const {
    name: e,
    reason: n
  } = t;
  if (typeof e != "string" || !eyk(e)) return null;
  if (n === void 0) return {
    name: e
  };
  if (typeof n != "string") return null;
  const i = n.trim();
  return i.length > DHm ? null : i === "" ? {
    name: e
  } : {
    name: e,
    reason: i
  };
}
function iyk(t) {
  if (!xHm(t) || !AHm(t, ["project_dir", "secrets"])) return null;
  const {
    project_dir: e,
    secrets: n
  } = t;
  if (e !== void 0 && typeof e != "string") return null;
  const i = tyk(e);
  if (i === null || !Array.isArray(n) || n.length === 0 || n.length > PHm) return null;
  const r = [],
    s = new Set();
  for (const o of n) {
    const a = nyk(o);
    if (a === null || s.has(a.name)) return null;
    s.add(a.name), r.push(a);
  }
  return {
    projectDir: i,
    secrets: r
  };
}
function ryk(t) {
  if (!t.succeeded || t.providerIdentifier !== RHm || t.toolName !== Ces) return null;
  let e = t.argumentsValue;
  if (typeof e == "string") try {
    e = JSON.parse(e);
  } catch {
    return null;
  }
  return iyk(e);
}
var RHm,
  Ces,
  PHm,
  MHm,
  DHm,
  NHm,
  LYa,
  syk,
  LHm,
  oyk = L({
    "app-secrets-request.ts"() {
      "use strict";

      E(), _a(), IHm(), RHm = "cursor-cloud", Ces = "request-app-secrets", PHm = 32, MHm = 255, DHm = 500, NHm = 1024, LYa = "._-/()@+~,=&#'!", syk = [...LYa].join(" "), LHm = new RegExp(`[^\\p{L}\\p{N}\\p{M} ${LYa.replace(/[\\\]^-]/g, "\\$&")}]`, "u");
    }
  });
function ayk(t) {
  const e = new Map();
  return t.forEach((n, i) => {
    let r = e.get(n.projectDir);
    r === void 0 && (r = {
      requestCount: 0,
      lastIndex: i,
      secrets: new Map()
    }, e.set(n.projectDir, r)), r.requestCount++, r.lastIndex = i;
    for (const s of n.secrets) r.secrets.set(s.name, s.reason ?? r.secrets.get(s.name));
  }), [...e.entries()].sort(([, n], [, i]) => i.lastIndex - n.lastIndex).map(([n, i]) => ({
    key: n,
    projectDir: n,
    requestCount: i.requestCount,
    secrets: [...i.secrets.entries()].map(([r, s]) => ({
      name: r,
      reason: s
    }))
  }));
}
function lyk({
  groups: t,
  listingOf: e,
  submission: n,
  isHeld: i,
  isUnpublished: r
}) {
  for (const s of t) {
    const o = OHm(e(s.projectDir)),
      a = s.secrets.map(({
        name: c,
        reason: u
      }) => ({
        name: c,
        reason: u,
        state: o.has(c) ? "set" : "requested"
      })),
      l = a.filter(c => c.state === "requested").length;
    if (!(l === 0 && i?.(s.projectDir) !== !0)) return {
      kind: "card",
      key: s.key,
      projectDir: s.projectDir,
      rows: a,
      pendingCount: l,
      submission: n,
      unpublished: r?.(s.projectDir) === !0
    };
  }
  return {
    kind: "hidden"
  };
}
function bCi(t, e) {
  return `${t}\0${e}`;
}
function cyk(t, e) {
  return t.rows.filter(n => n.state === "requested").map(n => ({
    name: n.name,
    value: e[bCi(t.projectDir, n.name)] ?? ""
  })).filter(n => n.value !== "");
}
function OHm(t) {
  return new Set(t?.kind === "listed" ? t.secrets.filter(e => e.state === "set" && e.valueUnsaved !== !0).map(e => e.name) : []);
}
function FHm({
  names: t,
  refused: e
}) {
  const n = new Set(e.filter(i => i.kind === "value_not_saved").map(i => i.name));
  return t.filter(i => !n.has(i));
}
function uyk({
  refused: t,
  applyNeeded: e
}) {
  const n = s => s.map(o => `${o.name} (${o.message})`).join(", "),
    i = t.filter(s => s.kind === "value_not_saved"),
    r = t.filter(s => s.kind !== "value_not_saved");
  return [...(i.length === 0 ? [] : [`The value of ${n(i)} was not saved.`]), ...(r.length === 0 ? [] : [`The hosting project did not take ${n(r)}.`]), e ? "The published app does not serve the values yet; they go live as process.env.NAME once the user applies them from the app's secrets settings, or at its next publish." : "The values reach the app's environment as process.env.NAME with its next publish."].join(" ");
}
function dyk({
  names: t,
  projectDir: e,
  ...n
}) {
  const i = e === "." ? "the workspace" : `the folder "${e}"`;
  return `[The user securely provided the app ${t.length === 1 ? "secret" : "secrets"} ${t.join(", ")} for the app in ${i}. ${uyk(n)} You never see the values and they are not in this conversation.]`;
}
var BHm,
  UHm = L({
    "app-secrets-request-model.ts"() {
      "use strict";

      E(), BHm = "App Secrets";
    }
  });
function hyk(t, e) {
  const n = new Set(t);
  return e.length === n.size && e.every(i => n.has(i));
}
function pyk(t, e) {
  const n = new Set(e.names),
    i = new Map(e.secrets.map(s => [s.name, s])),
    r = new Set(t.map(s => s.name));
  return [...t.map(s => {
    const o = i.get(s.name);
    return o === void 0 ? s : n.has(s.name) ? o : s.state === "set" && s.valueUnsaved !== !0 ? s : o;
  }), ...e.secrets.filter(s => !r.has(s.name))];
}
function lbe({
  bcId: t,
  projectDir: e
}) {
  return `${t}\0${e}`;
}
function jHm(t, e) {
  return t.startsWith(`${e}\0`);
}
function myk(t) {
  const e = new Set(),
    n = new Map(),
    i = new Map(),
    r = new Map(),
    s = new Map(),
    o = new Map(),
    a = new Map(),
    l = new Map(),
    c = new Map(),
    u = new Set(),
    d = new Map(),
    h = (W, z) => d.get(W) !== z,
    p = new Map(),
    f = new Map();
  let g = !1;
  const _ = ({
      bcId: W,
      groups: z
    }) => {
      if (W === void 0) return {
        card: {
          kind: "hidden"
        },
        values: lzt
      };
      const K = lyk({
        groups: z,
        listingOf: G => n.get(lbe({
          bcId: W,
          projectDir: G
        })) ?? $Hm,
        submission: FYa,
        isHeld: G => {
          const Y = lbe({
            bcId: W,
            projectDir: G
          });
          return A(Y) || c.has(Y);
        },
        isUnpublished: G => u.has(lbe({
          bcId: W,
          projectDir: G
        }))
      });
      return {
        card: K.kind === "card" ? {
          ...K,
          submission: P(lbe({
            bcId: W,
            projectDir: K.projectDir
          }))
        } : K,
        values: p.get(W) ?? lzt
      };
    },
    b = () => ({
      view: _
    });
  let y = b();
  const S = () => {
      if (!g) {
        y = b();
        for (const W of e) W();
      }
    },
    k = W => {
      const z = (r.get(W) ?? 0) + 1;
      return r.set(W, z), z;
    },
    w = (W, z, K) => {
      k(W);
      const G = n.get(W);
      n.set(W, {
        kind: "listed",
        secrets: G?.kind === "listed" ? pyk(G.secrets, z) : z.secrets
      }), i.set(W, new Set([...(i.get(W) ?? []), ...K]));
    },
    T = async W => {
      const z = lbe(W),
        K = k(z);
      let G;
      try {
        G = await t.list(W);
      } catch (Y) {
        t.onError?.("Failed to list the run's secrets", Y), G = HHm;
      }
      return g || r.get(z) !== K || (n.set(z, G), G.kind === "unreachable" && s.delete(z), S()), G;
    },
    I = W => (a.get(W) ?? 0) > 0,
    A = W => o.has(W) || I(W),
    P = W => {
      if (o.has(W)) return {
        kind: "saving"
      };
      const z = l.get(W);
      if (z !== void 0) return {
        kind: "refused",
        ...z
      };
      const K = c.get(W);
      return K !== void 0 ? {
        kind: "untold",
        names: K.names,
        isTelling: I(W)
      } : FYa;
    },
    M = (W, z) => {
      const K = i.get(W),
        G = c.get(W)?.names ?? [];
      return z.filter(Y => K?.has(Y) !== !0 && !G.includes(Y));
    },
    N = (W, z, K) => {
      const G = [...(c.get(W)?.names ?? [])];
      for (const Y of z) G.includes(Y) || G.push(Y);
      c.set(W, {
        ...K,
        names: G
      });
    },
    O = (W, z) => {
      const G = {
        ...(p.get(W.bcId) ?? lzt)
      };
      for (const Y of z) delete G[bCi(W.projectDir, Y)];
      p.set(W.bcId, G);
    },
    U = (W, z) => {
      const K = lbe(W),
        G = o.get(K);
      if (o.delete(K), G === void 0) return !1;
      G.echoed && z === void 0 && (G.written = !0, G.news.push(...M(K, G.names ?? []).filter(Q => !G.news.includes(Q))));
      const Y = G.news.filter(Q => !(c.get(K)?.names ?? []).includes(Q));
      return z !== void 0 ? N(K, [...z.names, ...Y], czt(z)) : Y.length > 0 && N(K, Y, G.newsOutcome), G.written ? (T(W), !0) : !1;
    },
    j = async W => {
      const z = lbe(W),
        K = c.get(z);
      if (K === void 0) {
        S();
        return;
      }
      a.set(z, (a.get(z) ?? 0) + 1);
      const G = d.get(z);
      S();
      const Y = await $(W, K),
        Q = (a.get(z) ?? 1) - 1;
      if (Q === 0 ? a.delete(z) : a.set(z, Q), !g) {
        if (Y && !h(z, G)) {
          const X = c.get(z),
            ee = (X?.names ?? []).filter(te => !K.names.includes(te));
          ee.length === 0 ? c.delete(z) : c.set(z, {
            ...(X ?? BYa),
            names: ee
          });
        }
        S();
      }
    },
    $ = async (W, z) => {
      const K = f.get(W.bcId)?.at(-1);
      if (K === void 0) return !1;
      try {
        return await K.tell(W, z);
      } catch (G) {
        return t.onError?.("Failed to tell the agent the secrets were set", G), !1;
      }
    },
    H = W => {
      for (const z of [...s.keys()]) jHm(z, W) && s.delete(z);
      for (const z of [...l.keys()]) jHm(z, W) && !A(z) && l.delete(z);
      p.delete(W), S();
    };
  return {
    subscribe: W => (e.add(W), () => e.delete(W)),
    getSnapshot: () => y,
    view: _,
    attachRun: (W, z) => {
      const K = {
        tell: z
      };
      f.set(W, [...(f.get(W) ?? []), K]);
      let G = !1;
      return () => {
        if (G) return;
        G = !0;
        const Y = (f.get(W) ?? []).filter(Q => Q !== K);
        if (Y.length > 0) {
          f.set(W, Y);
          return;
        }
        f.delete(W), H(W);
      };
    },
    setGroups: (W, z) => {
      for (const K of z) {
        const G = {
            bcId: W,
            projectDir: K.projectDir
          },
          Y = lbe(G);
        (s.get(Y) ?? 0) >= K.requestCount || (s.set(Y, K.requestCount), T(G));
      }
    },
    setValue: (W, z, K) => {
      const G = p.get(W.bcId) ?? lzt;
      p.set(W.bcId, {
        ...G,
        [bCi(W.projectDir, z)]: K
      }), S();
    },
    discard: W => {
      const z = bCi(W.projectDir, ""),
        K = p.get(W.bcId) ?? lzt;
      p.set(W.bcId, Object.fromEntries(Object.entries(K).filter(([G]) => !G.startsWith(z)))), l.delete(lbe(W)), S();
    },
    save: async (W, z) => {
      const K = {
          bcId: W,
          projectDir: z.projectDir
        },
        G = lbe(K);
      if (o.has(G)) return;
      let Y = cyk(z, p.get(W) ?? lzt);
      if (Y.length === 0) return;
      const Q = {
        names: void 0,
        echoed: !1,
        written: !1,
        news: [],
        newsOutcome: BYa
      };
      if (o.set(G, Q), S(), n.get(G)?.kind !== "listed") {
        const se = await T(K);
        if (g) return;
        if (se.kind !== "listed") {
          U(K, void 0), l.set(G, {
            message: OYa,
            names: []
          }), S();
          return;
        }
        const oe = OHm(se);
        if (Y = Y.filter(le => !oe.has(le.name)), Y.length === 0) {
          U(K, void 0), l.delete(G), await j(K);
          return;
        }
      }
      const X = Y.map(se => se.name);
      Q.names = X;
      const ee = d.get(G);
      let te;
      try {
        te = await t.save(K, Y);
      } catch (se) {
        t.onError?.("Failed to save the run's secrets", se), te = {
          kind: "refused",
          message: OYa
        };
      }
      if (g) return;
      if (h(G, ee)) {
        o.delete(G), l.delete(G), S();
        return;
      }
      if (te.kind === "refused") {
        const se = U(K, void 0),
          oe = new Set(te.names ?? []);
        l.set(G, {
          message: te.message,
          names: X.filter(le => oe.has(le))
        }), S(), se || T(K);
        return;
      }
      const ie = FHm({
        ...te,
        names: X
      });
      w(G, {
        names: X,
        secrets: te.secrets
      }, ie), O(K, ie);
      const re = te.refused.filter(se => se.kind === "value_not_saved");
      re.length === 0 ? l.delete(G) : l.set(G, {
        message: re.map(se => se.message).join(" "),
        names: re.map(se => se.name)
      }), U(K, ie.length === 0 ? void 0 : {
        ...czt(te),
        names: ie
      }), await j(K);
    },
    tell: async W => {
      const z = P(lbe(W));
      z.kind !== "untold" || z.isTelling || (await j(W));
    },
    noteUnpublished: W => {
      const z = lbe(W);
      g || u.has(z) || (u.add(z), d.set(z, (d.get(z) ?? 0) + 1), n.delete(z), i.delete(z), o.has(z) || l.delete(z), c.delete(z), T(W), S());
    },
    notePublished: W => {
      u.delete(lbe(W)) && S();
    },
    noteWritten: async (W, z) => {
      const K = lbe(W);
      if (g) return;
      const G = o.get(K),
        Y = FHm(z);
      if (G !== void 0) {
        if (G.names !== void 0 && !G.echoed && hyk(G.names, z.names)) {
          G.echoed = !0, G.newsOutcome = czt(z);
          return;
        }
        G.written = !0, G.newsOutcome = czt(z), G.news.push(...M(K, Y).filter(X => !G.news.includes(X))), O(W, Y);
        return;
      }
      const Q = M(K, Y);
      if (w(K, z, Y), l.delete(K), O(W, Y), Q.length === 0) {
        const X = c.get(K);
        X !== void 0 && c.set(K, {
          ...czt(z),
          names: X.names
        }), S();
        return;
      }
      N(K, Q, czt(z)), await j(W);
    },
    dispose: () => {
      g = !0, e.clear();
    }
  };
}
var OYa,
  $Hm,
  HHm,
  FYa,
  lzt,
  BYa,
  czt,
  fyk = L({
    "app-secrets-request-controller.ts"() {
      "use strict";

      E(), UHm(), OYa = "Couldn't reach the publish service. Try again.", $Hm = {
        kind: "loading"
      }, HHm = {
        kind: "unreachable"
      }, FYa = {
        kind: "idle"
      }, lzt = {}, BYa = {
        refused: [],
        applyNeeded: !1
      }, czt = ({
        refused: t,
        applyNeeded: e
      }) => ({
        refused: t,
        applyNeeded: e
      });
    }
  });
function gyk(t) {
  return WHm.test(t);
}
var WHm,
  vyk = L({
    "gateway-request-id.ts"() {
      "use strict";

      E(), WHm = /^[0-9A-Za-z_-]{1,128}$/;
    }
  });
function GHm(t) {
  const e = Rqe(t.serverFirstTokenMs) && Rqe(t.preStreamSetupMs) && Rqe(t.waitForFirstEventMs) && Rqe(t.providerTtftMs) && Rqe(t.slowPoolWaitMs),
    n = t.waitForFirstEventMs <= t.preStreamSetupMs && t.preStreamSetupMs <= t.serverFirstTokenMs && (t.providerTtftMs === void 0 || t.providerTtftMs <= t.serverFirstTokenMs);
  return e && n;
}
function qHm(t) {
  const e = Rqe(t.firstTokenMs) && Rqe(t.setupMs) && Rqe(t.prepMs) && Rqe(t.modelCallMs),
    n = t.setupMs <= t.firstTokenMs && (t.prepMs === void 0 || t.prepMs <= t.firstTokenMs) && t.modelCallMs <= t.firstTokenMs;
  return e && n;
}
function _yk(t) {
  const {
      ttftMs: e,
      preNetworkMs: n,
      breakdown: i
    } = t,
    r = i.prepMs ?? 0,
    s = e - n - i.setupMs - r - i.modelCallMs;
  return {
    clientMs: n,
    residualMs: Math.max(0, s),
    loopSetupMs: i.setupMs,
    loopPrepMs: r,
    modelCallMs: i.modelCallMs,
    residualClamped: s < 0
  };
}
function zHm(t) {
  const {
      ttftMs: e,
      preNetworkMs: n,
      breakdown: i
    } = t,
    r = n + (i.prepMs ?? 0),
    s = i.setupMs,
    o = i.modelCallMs,
    a = e - r - s - o;
  return {
    clientMs: r,
    residualMs: Math.max(0, a),
    serverMs: s,
    inferenceMs: o,
    residualClamped: a < 0
  };
}
function byk(t) {
  const {
    existingUserTurnCount: e,
    isResumeOfExistingUserTurn: n = !1
  } = t;
  if (!(!Number.isInteger(e) || e < 0)) return n ? e > 0 ? e : void 0 : e + 1;
}
function VHm(t) {
  const {
    ttftMs: e,
    preNetworkMs: n,
    breakdown: i
  } = t;
  if (i.providerTtftMs === void 0) return;
  const r = i.providerTtftMs,
    s = Math.max(0, i.serverFirstTokenMs - i.waitForFirstEventMs - r),
    o = n,
    a = e - o - s - r;
  return {
    clientMs: o,
    residualMs: Math.max(0, a),
    serverMs: s,
    inferenceMs: r,
    residualClamped: a < 0
  };
}
function yyk(t) {
  const e = c => c !== void 0 && Number.isFinite(c) && c >= 0,
    n = c => e(c) ? String(Math.round(c)) : void 0,
    i = c => e(c) && Number.isInteger(c) ? String(c) : void 0,
    {
      httpStatus: r,
      modelId: s,
      gatewayRequestId: o,
      outputTokensPerSecond: a
    } = t,
    l = {
      gateway_request_sent_ms: n(t.requestSentMs),
      gateway_ttfb_ms: n(t.ttfbMs),
      gateway_first_event_ms: n(t.firstEventMs),
      gateway_first_content_ms: n(t.firstContentMs),
      gateway_stream_ms: n(t.streamMs),
      gateway_output_tokens_per_s: e(a) ? String(Math.round(a * 10) / 10) : void 0,
      gateway_http_status: r !== void 0 && Number.isInteger(r) && r >= 100 && r <= 599 ? String(r) : void 0,
      gateway_model_id: s !== void 0 && /^\S{1,149}$/.test(s) ? s : void 0,
      gateway_request_id: o !== void 0 && gyk(o) ? o : void 0,
      gateway_request_count: i(t.requestCount),
      gateway_error_count: i(t.errorCount)
    };
  return Object.fromEntries(Object.entries(l).filter(c => c[1] !== void 0));
}