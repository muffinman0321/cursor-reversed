function Dpt(e) {
  return e !== _e.LOCAL && e !== _e.AS_SUBAGENT_FROM_LOCAL && e !== _e.AS_SUBAGENT_FROM_CLOUD && e !== _e.CLOUD_META_AGENT && e !== _e.MAIN_BOT;
}
function Opt(e) {
  return (e.source === _e.SAND_CODING_SUBAGENT || e.source === _e.GROK_BOT || (e.owningServiceAccount?.trim().length ?? 0) === 0) && Dpt(e.source);
}
var Lpt = g({
  "trayCloudVisibility.js"() {
    "use strict";

    p(), dm();
  }
});
function Upt(e) {
  switch (e) {
    case kr.RUNNING:
    case kr.CREATING:
      return "running";
    case kr.ERROR:
      return "error";
    case kr.FINISHED:
    case kr.EXPIRED:
    case kr.UNSPECIFIED:
      return "done";
    default:
      return e;
  }
}
async function xpt(e) {
  const t = Yw(e.accessToken, e.nowMs ?? Date.now());
  if (!t) return {
    kind: "unavailable"
  };
  const {
      client: n,
      headers: r
    } = MUe(e, t),
    s = e.discoveryScopes?.length ? e.discoveryScopes : [{
      allowedCloudSourceCategories: gb,
      includeHiddenSources: [],
      allowUnprojectedDiscovery: !0
    }],
    i = await Promise.all(s.map(d => n.listBackgroundComposers(new xU({
      n: kx,
      includeStatus: !0,
      includeArchived: !1,
      teamId: d.teamId,
      shouldIncludeCollaborators: d.teamId !== void 0,
      includeHiddenSources: [...d.includeHiddenSources]
    }), {
      headers: vx(r, d),
      timeoutMs: fb
    }))),
    a = [...new Set(e.knownComposerIds ?? [])],
    o = await Promise.all(s.flatMap(d => Bpt(a, kx).map(u => n.listDetailedBackgroundComposers(new DU({
      bcIds: u,
      includeTeamWide: d.teamId !== void 0,
      includeArchived: !1
    }), {
      headers: vx(r, d),
      timeoutMs: fb
    })))),
    l = new Map();
  for (const [d, u] of i.entries()) {
    const m = s[d];
    for (const f of u.composers) NUe(l, PUe(f, {
      status: f.status,
      isUnread: f.isUnread,
      isEligibleForDiscovery: m.allowUnprojectedDiscovery && m.allowedCloudSourceCategories.includes(EUe(f.source)) && Opt(f)
    }));
  }
  for (const d of o.flatMap(u => u.composers)) {
    const u = d.composer;
    u && NUe(l, PUe(u, {
      status: d.status,
      isUnread: d.unread,
      isEligibleForDiscovery: !1
    }));
  }
  return {
    kind: "success",
    composers: [...l.values()],
    missingKnownComposerIds: new Set(a.filter(d => !l.has(d)))
  };
}
function Fpt(e, t = Date.now()) {
  if (!(!(e instanceof Et) || e.code !== Ve.ResourceExhausted)) return rpt(e.metadata.get("retry-after"), t);
}
async function Wpt(e) {
  const t = Yw(e.accessToken, e.nowMs ?? Date.now());
  if (!t) return !1;
  const n = [...new Set(e.composerIds)];
  if (n.length === 0) return !0;
  const {
      client: r,
      headers: s
    } = MUe(e, t),
    i = e.discoveryScopes?.length ? e.discoveryScopes : [{
      allowedCloudSourceCategories: gb,
      includeHiddenSources: [],
      allowUnprojectedDiscovery: !1
    }];
  return await Promise.all(n.map(async a => {
    const o = await Promise.allSettled(i.map(l => r.markBackgroundComposerRead({
      bcId: a
    }, {
      headers: vx(s, l),
      timeoutMs: fb
    })));
    if (o.every(l => l.status === "rejected")) throw o.find(d => d.status === "rejected")?.reason;
  })), !0;
}
function MUe(e, t) {
  const n = e.fetchFn ?? globalThis.fetch.bind(globalThis),
    r = DP(AUe, qP({
      httpClient: Gpt(n),
      baseUrl: e.backendUrl && e.backendUrl.length > 0 ? e.backendUrl : DUe,
      useBinaryFormat: !1,
      interceptors: [],
      acceptCompression: [],
      sendCompression: null,
      compressMinBytes: Number.MAX_SAFE_INTEGER,
      readMaxBytes: Number.MAX_SAFE_INTEGER,
      writeMaxBytes: Number.MAX_SAFE_INTEGER
    })),
    s = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${t}`,
      "x-cursor-client-type": "ide",
      "x-cursor-client-version": e.clientVersion
    };
  return e.machineId && (s["x-cursor-checksum"] = e.macMachineId === void 0 ? `${Tx}${e.machineId}` : `${Tx}${e.machineId}/${e.macMachineId}`), {
    client: r,
    headers: s
  };
}
function PUe(e, t = {}) {
  const n = t.status ?? e.status,
    r = t.isUnread ?? e.isUnread,
    s = t.isEligibleForDiscovery ?? !1;
  return {
    composerId: e.bcId,
    name: e.name,
    isArchived: e.isArchived || e.isKilled,
    isUnread: r,
    status: Upt(n),
    updatedAtMs: e.updatedAtMs || e.createdAtMs || 0,
    source: e.source,
    isEligibleForDiscovery: s,
    repositoryUrls: e.repoUrls.length > 0 ? e.repoUrls : e.repoUrl ? [e.repoUrl] : []
  };
}
function NUe(e, t) {
  const n = e.get(t.composerId);
  !n || t.updatedAtMs >= n.updatedAtMs ? e.set(t.composerId, {
    ...t,
    isEligibleForDiscovery: t.isEligibleForDiscovery || n?.isEligibleForDiscovery === !0
  }) : t.isEligibleForDiscovery && !n.isEligibleForDiscovery && e.set(t.composerId, {
    ...n,
    isEligibleForDiscovery: !0
  });
}
function vx(e, t) {
  return t.teamId === void 0 ? {
    ...e
  } : {
    ...e,
    "x-cursor-team-id": String(t.teamId)
  };
}
function Bpt(e, t) {
  const n = [];
  for (let r = 0; r < e.length; r += t) n.push(e.slice(r, r + t));
  return n;
}
function Gpt(e) {
  return async t => {
    const n = new Headers(t.header);
    n.set("Accept-Encoding", "identity");
    const r = await e(t.url, {
        method: t.method,
        headers: n,
        signal: t.signal,
        body: t.body ? await Vpt(t.body) : void 0
      }),
      s = new Headers(r.headers);
    return s.delete("content-encoding"), s.delete("content-length"), {
      status: r.status,
      header: s,
      body: $pt(r),
      trailer: new Headers()
    };
  };
}
async function Vpt(e) {
  const t = [];
  let n = 0;
  for await (const i of e) t.push(i), n += i.byteLength;
  if (n === 0) return;
  const r = new Uint8Array(n);
  let s = 0;
  for (const i of t) r.set(i, s), s += i.byteLength;
  return r.buffer;
}
async function* $pt(e) {
  const t = new Uint8Array(await e.arrayBuffer());
  t.byteLength > 0 && (yield t);
}
var DUe,
  Tx,
  fb,
  kx,
  jpt = g({
    "trayCloudListMain.js"() {
      "use strict";

      p(), _w(), Mpt(), Npt(), dm(), Ou(), pb(), Lpt(), DUe = "https://api2.cursor.sh", Tx = "00000000", fb = 15e3, kx = 100;
    }
  });
function OUe() {
  return {
    composers: [],
    missingComposerIds: new Set(),
    admittedComposerIds: new Set(),
    readAtByComposerId: new Map()
  };
}
function Hpt(e) {
  const t = mb(e).sort((n, r) => (n.teamId ?? Number.MIN_SAFE_INTEGER) - (r.teamId ?? Number.MIN_SAFE_INTEGER));
  return JSON.stringify(t);
}
function LUe(e, t) {
  return mx(e.filter(r => r.ownerWindowId !== void 0))?.contribution?.mainProcessCloudRefreshEnabled ?? t;
}
function qpt(e, t) {
  const n = new Set();
  for (const r of e) for (const s of r.contribution.sections) for (const i of s.items) i.source === "cloud" && n.add(i.composerId);
  for (const r of t.composers) n.add(r.composerId);
  return [...n];
}
function Kpt(e, t) {
  const n = new Map(t.composers.map(i => [i.composerId, i])),
    r = new Set([...e.admittedComposerIds].filter(i => {
      const a = n.get(i);
      return a !== void 0 && !a.isArchived && !t.missingKnownComposerIds.has(i);
    })),
    s = new Map(e.readAtByComposerId);
  for (const i of t.composers) {
    i.isEligibleForDiscovery && i.status === "running" && r.add(i.composerId);
    const a = s.get(i.composerId);
    a !== void 0 && i.updatedAtMs > a && s.delete(i.composerId);
  }
  for (const i of t.missingKnownComposerIds) s.delete(i);
  return {
    composers: t.composers,
    missingComposerIds: t.missingKnownComposerIds,
    admittedComposerIds: r,
    readAtByComposerId: s
  };
}
function zpt(e, t, n) {
  const r = new Map(e.readAtByComposerId);
  for (const s of t) r.set(s, n);
  return {
    ...e,
    composers: e.composers.map(s => t.has(s.composerId) ? {
      ...s,
      isUnread: !1
    } : s),
    readAtByComposerId: r
  };
}
var Ypt = g({
  "trayCloudRefreshMain.js"() {
    "use strict";

    p(), pb();
  }
});
import { app as mm, Menu as UUe, nativeImage as xUe, Tray as Jpt, nativeTheme as _b, powerMonitor as vb, screen as FUe, shell as Xpt, systemPreferences as Qpt } from "electron";
import { existsSync as Il } from "fs";