function Bex(t) {
  if (t.projectIds.size === 0) return mWb;
  const e = new Map(t.agentHeaders.map(s => [s.id, s])),
    n = new Map();
  for (const s of t.agentHeaders) {
    const o = s.subagentParentId?.trim();
    o && n.set(s.id, o);
  }
  for (const [s, o] of t.runParentIdByChildId ?? []) n.has(s) || n.set(s, o);
  for (const [s, o] of t.projectWorkerIdsByProjectId ?? []) for (const a of o) n.set(a, s);
  const i = new Set(),
    r = new Set();
  for (const s of t.backgroundWorkItems) s.kind === "subagent" && (r.add(s.id), s.subagentComposerId && r.add(s.subagentComposerId));
  for (const s of t.agentHeaders) {
    if (s.isArchived.value || !$Vt({
      subagentId: s.id,
      status: s.status.value,
      hasLiveActivity: r.has(s.id)
    })) continue;
    const o = hsu(n.get(s.id), n, t.projectIds);
    o && i.add(o);
  }
  for (const s of t.backgroundWorkItems) {
    if (s.kind !== "subagent" || e.has(s.id) || s.subagentComposerId !== void 0 && e.has(s.subagentComposerId)) continue;
    const o = hsu(s.composerId, n, t.projectIds);
    o && i.add(o);
  }
  for (const s of t.activeCoordinatorWorkerIds ?? []) {
    const o = e.get(s);
    if (o !== void 0 && (o.isArchived.value || o.status.value !== "in_progress")) continue;
    const a = hsu(s, n, t.projectIds);
    a && i.add(a);
  }
  return i;
}
function Uex(t) {
  const e = new Set();
  for (const i of t.projectWorkerIdsByProjectId.values()) for (const r of i) e.add(r);
  if (e.size === 0) return fWb;
  const n = new Set();
  for (const i of t.projectHeaders) for (const r of NWk(i.conversationState.value)) e.has(r) && n.add(r);
  return n.size === 0 ? fWb : [...n].sort();
}
function jex(t, e) {
  const n = dsu(11);
  let i;
  if (n[0] !== e || n[1] !== t) {
    let d;
    n[3] !== t ? (d = h => t.has(h.id), n[3] = t, n[4] = d) : d = n[4], i = e.filter(d).sort(Wex), n[0] = e, n[1] = t, n[2] = i;
  } else i = n[2];
  const r = i;
  let s;
  n[5] !== r ? (s = d => {
    const h = r.map(p => p.conversationState.onChange(d));
    return () => Bc(h);
  }, n[5] = r, n[6] = s) : s = n[6];
  const o = s;
  let a;
  n[7] !== r ? (a = () => [...DWk(r.map(Hex))].sort($ex), n[7] = r, n[8] = a) : a = n[8];
  const c = VO(o, a);
  let u;
  return n[9] !== c ? (u = new Map(c), n[9] = c, n[10] = u) : u = n[10], u;
}
function $ex(t, e) {
  const [n] = t,
    [i] = e;
  return n.localeCompare(i);
}
function Hex(t) {
  return {
    id: t.id,
    state: t.conversationState.value
  };
}
function Wex(t, e) {
  return t.id.localeCompare(e.id);
}
function Gex(t, e, n) {
  const i = dsu(10);
  let r;
  if (i[0] !== e || i[1] !== t) {
    let u;
    i[3] !== t ? (u = d => t.has(d.id), i[3] = t, i[4] = u) : u = i[4], r = e.filter(u).sort(qex), i[0] = e, i[1] = t, i[2] = r;
  } else r = i[2];
  const s = r;
  let o;
  i[5] !== s ? (o = u => {
    const d = s.map(h => h.conversationState.onChange(u));
    return () => Bc(d);
  }, i[5] = s, i[6] = o) : o = i[6];
  const a = o;
  let l;
  return i[7] !== s || i[8] !== n ? (l = () => Uex({
    projectHeaders: s,
    projectWorkerIdsByProjectId: n
  }), i[7] = s, i[8] = n, i[9] = l) : l = i[9], VO(a, l);
}
function qex(t, e) {
  return t.id.localeCompare(e.id);
}
function vWb(t, e, n) {
  const i = dsu(42);
  let r;
  i[0] !== t ? (r = [...t].sort(), i[0] = t, i[1] = r) : r = i[1];
  const s = uDe(r);
  let o;
  i[2] !== s ? (o = new Set(s), i[2] = s, i[3] = o) : o = i[3];
  const a = o,
    l = Qe(WD),
    c = jex(a, e),
    u = jh(BC);
  let d;
  i[4] !== s ? (d = s.filter(wc), i[4] = s, i[5] = d) : d = i[5];
  const h = d;
  let p;
  i[6] !== u || i[7] !== h ? (p = ie => {
    const re = new Pt();
    if (u === void 0) return () => re.dispose();
    for (const se of h) re.add(u.subscribeToProjectWorkerMembership(se, ie));
    return () => re.dispose();
  }, i[6] = u, i[7] = h, i[8] = p) : p = i[8];
  const f = p;
  let g;
  i[9] !== u || i[10] !== h ? (g = () => u === void 0 ? Nex : new Map(h.map(ie => [ie, u.getProjectWorkerMembership(ie).workerIds])), i[9] = u, i[10] = h, i[11] = g) : g = i[11];
  const _ = g;
  let b;
  i[12] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    isEqual: Lex
  }, i[12] = b) : b = i[12];
  const y = Lp(f, _, b);
  let S;
  i[13] !== y ? (S = [...y.values()].flatMap(Yex).sort(), i[13] = y, i[14] = S) : S = i[14];
  const k = uDe(S),
    w = sZt(k, k.length > 0 ? u : void 0, "header");
  let T;
  if (i[15] !== e || i[16] !== u || i[17] !== w.headersById || i[18] !== y) {
    const ie = new Map(e.map(Kex));
    for (const re of y.values()) for (const se of re) {
      const oe = w.headersById.get(se) ?? u?.getAgentHeader(se);
      oe !== void 0 && ie.set(se, oe);
    }
    T = [...ie.values()], i[15] = e, i[16] = u, i[17] = w.headersById, i[18] = y, i[19] = T;
  } else T = i[19];
  const I = T;
  let A;
  i[20] !== l || i[21] !== a.size ? (A = ie => {
    if (a.size === 0) return Vex;
    const re = l.backgroundWorkItems.event(ie);
    return () => re.dispose();
  }, i[20] = l, i[21] = a.size, i[22] = A) : A = i[22];
  const P = A;
  let M;
  i[23] !== l || i[24] !== a.size ? (M = () => {
    if (a.size === 0) return Dex;
    const ie = [];
    for (const re of l.backgroundWorkItems.value) re.kind === "subagent" && ie.push({
      composerId: re.composerId,
      id: re.id,
      kind: "subagent",
      subagentComposerId: re.subagentComposerId,
      title: ""
    });
    return ie.sort(zex);
  }, i[23] = l, i[24] = a.size, i[25] = M) : M = i[25];
  const O = VO(P, M),
    U = Gex(a, I, y);
  let j;
  i[26] !== U ? (j = U.length === 0 ? void 0 : new Set(U), i[26] = U, i[27] = j) : j = i[27];
  const $ = j;
  let H;
  i[28] !== I ? (H = ie => Fex(I, ie), i[28] = I, i[29] = H) : H = i[29];
  const W = H;
  let z;
  i[30] !== $ || i[31] !== I || i[32] !== O || i[33] !== y || i[34] !== c || i[35] !== a ? (z = () => Bex({
    agentHeaders: I,
    backgroundWorkItems: O,
    projectIds: a,
    runParentIdByChildId: c,
    projectWorkerIdsByProjectId: y,
    activeCoordinatorWorkerIds: $
  }), i[30] = $, i[31] = I, i[32] = O, i[33] = y, i[34] = c, i[35] = a, i[36] = z) : z = i[36];
  const K = z;
  let G;
  i[37] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    isEqual: Oex
  }, i[37] = G) : G = i[37];
  const Y = Lp(W, K, G);
  let Q;
  i[38] !== Y ? (Q = [...Y].sort(), i[38] = Y, i[39] = Q) : Q = i[39];
  const ee = uDe(Q);
  let te;
  return i[40] !== ee ? (te = ee.length === 0 ? mWb : new Set(ee), i[40] = ee, i[41] = te) : te = i[41], te;
}
function zex(t, e) {
  return t.composerId.localeCompare(e.composerId) || (t.subagentComposerId ?? "").localeCompare(e.subagentComposerId ?? "") || t.id.localeCompare(e.id);
}
function Vex() {}
function Kex(t) {
  return [t.id, t];
}
function Yex(t) {
  return t;
}
s4n(), Fb(), zO(), E(), Rt(), Bh();
import { c as Xex } from "./react-runtime/react/esm-compiler-runtime-production.js";
C6s(), pu(), kd(), Yn(), ENn(), E(), i7(), pu();
import { c as Qex } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
import { c as Zex } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
var Jex = {
    state: "idle"
  },
  etx = {
    state: "loading"
  },
  psu = {
    state: "unavailable"
  };
function ttx(t) {
  let e = 0,
    n = 0,
    i = 0,
    r = 0,
    s = 0,
    o = 0,
    a = 0;
  for (const l of t.checks) {
    if (l.status !== "completed") {
      i += 1, l.status === "in_progress" || l.status === "running" || l.status === "failing" ? r += 1 : s += 1;
      continue;
    }
    switch (l.conclusion) {
      case "success":
        e += 1;
        break;
      case "neutral":
        e += 1, o += 1;
        break;
      case "skipped":
        e += 1, a += 1;
        break;
      default:
        l.conclusion === void 0 || l.conclusion === "" ? (i += 1, s += 1) : n += 1;
        break;
    }
  }
  return {
    successCount: e,
    failureCount: n,
    pendingCount: i,
    runningCount: r,
    queuedCount: s,
    neutralCount: o,
    skippedCount: a,
    totalCount: t.checks.length
  };
}
function ntx(t) {
  if (t.state === "idle") return Jex;
  if (t.state === "unavailable") return psu;
  const e = t.liveState;
  return e.data === void 0 ? e.connection === "failed" ? psu : etx : e.connection === "failed" ? psu : {
    state: "ready",
    checkStatus: ttx(e.data)
  };
}
E();
import { c as itx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as rtx } from "./react-runtime/react/esm-index-production.js";
E(), E(), E();
var stx = {
  now: () => Date.now(),
  delay: (t, e) => new Promise(n => {
    if (e?.aborted === !0) {
      n();
      return;
    }
    const i = () => {
        clearTimeout(r), n();
      },
      r = setTimeout(() => {
        e?.removeEventListener("abort", i), n();
      }, t);
    e?.addEventListener("abort", i, {
      once: !0
    });
  })
};
E(), Gd(), E(), E(), E();
function otx(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function _Wb(t, e) {
  return typeof t == "string" && new RegExp(`^${e}_[0-7][0-9a-hjkmnp-tv-z]{25}$`).test(t);
}
function bWb(t) {
  return typeof t == "string" && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(t);
}
function Neo(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
}
function yWb(t) {
  if (!otx(t)) return;
  const e = t.commitMessage === null ? null : typeof t.commitMessage == "string" ? t.commitMessage : void 0;
  if (!(!_Wb(t.id, "v") || !_Wb(t.changeId, "pr") || !Neo(t.number) || t.number < 1 || !bWb(t.headSha) || !bWb(t.baseSha) || typeof t.kind != "string" || t.kind === "" || !Neo(t.additions) || !Neo(t.deletions) || !Neo(t.changedFiles) || e === void 0 || typeof t.createdAt != "string" || !Number.isFinite(Date.parse(t.createdAt)))) return {
    id: t.id,
    changeId: t.changeId,
    number: t.number,
    headSha: t.headSha,
    baseSha: t.baseSha,
    kind: t.kind,
    additions: t.additions,
    deletions: t.deletions,
    changedFiles: t.changedFiles,
    commitMessage: e,
    createdAt: t.createdAt
  };
}
function SWb(t, e) {
  return t.id === e.id && t.changeId === e.changeId && t.number === e.number && t.headSha === e.headSha && t.baseSha === e.baseSha && t.kind === e.kind && t.additions === e.additions && t.deletions === e.deletions && t.changedFiles === e.changedFiles && t.commitMessage === e.commitMessage && t.createdAt === e.createdAt;
}
var vue = class extends Error {
  constructor(t, e) {
    super(e === void 0 ? `malformed sync ${t}` : `malformed sync ${t}: ${e}`), this.name = "SyncWireParseError";
  }
};
function zZi(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
var atx = ["pr", "sha"];
function ltx(t, e) {
  return e.some(n => n === t);
}
function kWb(t, e = atx) {
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    throw new vue("envelope", "invalid JSON");
  }
  if (!zZi(n)) throw new vue("envelope", "not an object");
  const {
    v: i,
    streamKind: r,
    streamKey: s,
    seq: o,
    ts: a,
    eventType: l
  } = n;
  if (typeof i != "number") throw new vue("envelope", "missing v");
  if (!ltx(r, e)) throw new vue("envelope", "bad streamKind");
  if (typeof s != "string" || s === "") throw new vue("envelope", "bad streamKey");
  if (typeof o != "number" || !Number.isInteger(o) || o < 1) throw new vue("envelope", "bad seq");
  if (typeof a != "string") throw new vue("envelope", "bad ts");
  if (typeof l != "string" || l === "") throw new vue("envelope", "bad eventType");
  return {
    v: i,
    streamKind: r,
    streamKey: s,
    seq: o,
    ts: a,
    eventType: l,
    payload: n.payload
  };
}
function ctx(t) {
  if (!zZi(t)) throw new vue("snapshot", "not an object");
  const e = {
      ...t
    },
    n = TWb(t.streamSeqs);
  if (n === void 0 ? delete e.streamSeqs : e.streamSeqs = n, t.versions !== void 0) {
    if (!Array.isArray(t.versions)) throw new vue("snapshot", "bad versions");
    const i = t.versions.map(yWb);
    if (i.some(r => r === void 0)) throw new vue("snapshot", "bad version");
    e.versions = i.filter(r => r !== void 0);
  }
  return e;
}
function utx(t) {
  return ctx(wWb("snapshot", t));
}
function dtx(t) {
  const e = Oeo("commit snapshot", t),
    n = Leo(e);
  return typeof e.sha == "string" && (n.sha = e.sha), e.suites !== void 0 && (n.suites = CWb("suites", e.suites)), e.checks !== void 0 && (n.checks = CWb("checks", e.checks)), n;
}
function htx(t) {
  const e = Oeo("ref snapshot", t),
    n = Leo(e);
  return typeof e.ref == "string" && (n.ref = e.ref), n;
}
function ptx(t) {
  return Leo(Oeo("repo snapshot", t));
}
function mtx(t) {
  const e = Oeo("queue snapshot", t),
    n = Leo(e);
  return typeof e.targetRef == "string" && (n.targetRef = e.targetRef), n;
}
function Leo(t) {
  const e = {};
  typeof t.repoId == "string" && (e.repoId = t.repoId);
  const n = TWb(t.streamSeqs);
  return n !== void 0 && (e.streamSeqs = n), e;
}
function wWb(t, e) {
  try {
    return JSON.parse(e);
  } catch {
    throw new vue(t, "invalid JSON");
  }
}
function Oeo(t, e) {
  const n = wWb(t, e);
  if (!zZi(n)) throw new vue(t, "not an object");
  return n;
}
function CWb(t, e) {
  if (!Array.isArray(e) || !e.every(zZi)) throw new vue("commit snapshot", `bad ${t}`);
  return e;
}
function TWb(t) {
  if (!zZi(t)) return;
  const e = {};
  for (const [n, i] of Object.entries(t)) typeof i == "number" && Number.isInteger(i) && i >= 0 && (e[n] = i);
  return e;
}
E(), E(), E(), E(), zo(), E();
var EWb = 45e3,
  VZi = 3e4,
  ftx = 3e3;
function IWb(t, e, n = t.backoffBaseMs) {
  return t.random() * Math.min(t.backoffCapMs, n * 2 ** (e - 1));
}
var gtx = 3e5;
function xWb(t, e) {
  return e < 2 ? 0 : Math.min(gtx, t.backoffCapMs * 2 ** (e - 2));
}
E();
var msu = "refs/heads/",
  vtx = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/,
  _tx = 2147483647;
function KZi(t, e) {
  return `${t.trim().toLowerCase()}/${e.toLowerCase()}`;
}
function btx({
  org: t,
  name: e,
  changeNumber: n
}) {
  return vtx.test(t.trim().toLowerCase()) && e !== "" && Number.isSafeInteger(n) && n >= 1 && n <= _tx;
}
function ytx(t) {
  return t.startsWith(msu) || !t.startsWith("refs/");
}
function AWb(t) {
  return t.startsWith(msu) ? t : `${msu}${t}`;
}
E(), zo(), E();
var Stx = {
  checks: [],
  annotationsMoved: !1,
  removedChecks: [],
  threads: [],
  removedThreads: [],
  headMoved: !1,
  statusChanged: !1,
  mergeWhenReadyChanged: !1,
  metadataChanged: !1,
  mergeDetailsChanged: !1,
  authorChanged: !1,
  versionsChanged: !1,
  reviews: [],
  reviewRequestEvents: [],
  labelsChanged: !1,
  labelDetailsChanged: !1,
  assigneesChanged: !1,
  reviewRequestsChanged: !1,
  timelineEventsChanged: !1,
  stackChanged: !1,
  headRefPresenceChanged: !1
};
function Wmt(t, e) {
  return t?.id === e?.id && t?.kind === e?.kind && t?.displayName === e?.displayName && t?.avatarUrl === e?.avatarUrl && t?.performedVia === void 0 == (e?.performedVia === void 0) && (t?.performedVia === void 0 || Wmt(t.performedVia, e?.performedVia));
}
function ktx(t, e) {
  return t?.status === e?.status && Wmt(t?.enabledBy, e?.enabledBy) && t?.trunkBranch === e?.trunkBranch;
}
function wtx(t, e) {
  return Wmt(t.actor, e.actor) && t.content === e.content && t.createdAt === e.createdAt;
}
function Ctx(t, e) {
  return t.id !== e.id || t.threadId !== e.threadId || !Wmt(t.author, e.author) || t.body !== e.body || t.createdAt !== e.createdAt || t.updatedAt !== e.updatedAt || t.reactions.length !== e.reactions.length ? !1 : t.reactions.every((n, i) => wtx(n, e.reactions[i]));
}
function Ttx(t, e) {
  return t.id !== e.id || t.versionId !== e.versionId || t.reviewId !== e.reviewId || t.path !== e.path || t.side !== e.side || t.startLine !== e.startLine || t.endLine !== e.endLine || t.externalId !== e.externalId || t.portingStatus !== e.portingStatus || t.portedToVersionId !== e.portedToVersionId || t.portedPath !== e.portedPath || t.portedStartLine !== e.portedStartLine || t.portedEndLine !== e.portedEndLine || t.createdAt !== e.createdAt || t.resolved !== e.resolved || t.resolvedAt !== e.resolvedAt || !Wmt(t.resolvedBy, e.resolvedBy) || t.comments.length !== e.comments.length ? !1 : t.comments.every((n, i) => Ctx(n, e.comments[i]));
}
function RWb(t, e) {
  return Itx(t, e) && Atx(t, e);
}
function Etx(t, e) {
  return RWb(t, e) && t.annotationsRevision === e.annotationsRevision;
}
function Itx(t, e) {
  return t.status === e.status && t.conclusion === e.conclusion && t.startedAt === e.startedAt && t.completedAt === e.completedAt && t.detailsUrl === e.detailsUrl && t.suiteDetailsUrl === e.suiteDetailsUrl && t.externalUpdatedAt === e.externalUpdatedAt && xtx(t.output, e.output);
}
function xtx(t, e) {
  return t?.title === e?.title && t?.summary === e?.summary && t?.text === e?.text;
}
function Atx(t, e) {
  return MWb(PWb(t), PWb(e));
}
function PWb({
  identity: t,
  status: e,
  conclusion: n,
  startedAt: i,
  completedAt: r,
  detailsUrl: s,
  suiteDetailsUrl: o,
  output: a,
  externalUpdatedAt: l,
  annotationsRevision: c,
  ...u
}) {
  return u;
}
function MWb(t, e) {
  const n = DWb(t),
    i = new Map(DWb(e));
  return n.length === i.size && n.every(([r, s]) => Rtx(s, i.get(r)));
}
function Rtx(t, e) {
  return t === e || typeof t == "object" && t !== null && typeof e == "object" && e !== null && MWb(t, e);
}
function DWb(t) {
  return Object.entries(t).filter(([, e]) => e !== void 0);
}
function Ptx(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && SWb(n, r);
  });
}
function Mtx(t, e) {
  return t.id === e.id && t.versionId === e.versionId && Wmt(t.author, e.author) && t.verdict === e.verdict && t.body === e.body && t.createdAt === e.createdAt && t.submittedAt === e.submittedAt && t.dismissal?.dismissedAt === e.dismissal?.dismissedAt && Wmt(t.dismissal?.dismissedBy, e.dismissal?.dismissedBy) && t.dismissal?.dismissalMessage === e.dismissal?.dismissalMessage;
}
function Dtx(t, e) {
  if (t === void 0 || e === void 0) return Stx;
  const n = new Map(t.checks.map(d => [d.identity, d])),
    i = [];
  let r = !1;
  for (const d of e.checks) {
    const h = n.get(d.identity);
    n.delete(d.identity), (h === void 0 || !RWb(h, d)) && i.push({
      previous: h,
      current: d
    }), h !== void 0 && h.id === d.id && h.annotationsRevision !== d.annotationsRevision && (r = !0);
  }
  const s = new Map(t.threads.map(d => [d.id, d])),
    o = [];
  for (const d of e.threads) {
    const h = s.get(d.id);
    s.delete(d.id), (h === void 0 || !Ttx(h, d)) && o.push({
      previous: h,
      current: d
    });
  }
  const a = new Map(t.reviews.map(d => [d.id, d])),
    l = [];
  for (const d of e.reviews) {
    const h = a.get(d.id);
    h === void 0 ? d.dismissal === void 0 ? l.push({
      kind: "submitted",
      current: d
    }) : l.push({
      kind: "dismissed",
      previous: void 0,
      current: {
        ...d,
        dismissal: d.dismissal
      }
    }) : h.dismissal === void 0 && d.dismissal !== void 0 && l.push({
      kind: "dismissed",
      previous: h,
      current: {
        ...d,
        dismissal: d.dismissal
      }
    });
  }
  const c = new Set(t.reviewRequestEvents.map(d => d.id)),
    u = e.reviewRequestEvents.filter(d => !c.has(d.id));
  return {
    checks: i,
    annotationsMoved: r,
    removedChecks: [...n.values()],
    threads: o,
    removedThreads: [...s.values()],
    headMoved: e.headSha !== void 0 && t.headSha !== e.headSha,
    statusChanged: t.status !== e.status,
    mergeWhenReadyChanged: !ktx(t.mergeWhenReady, e.mergeWhenReady),
    metadataChanged: t.title !== e.title || t.description !== e.description || t.headRef !== e.headRef || t.baseRef !== e.baseRef,
    mergeDetailsChanged: t.mergedAt !== e.mergedAt || !Wmt(t.mergedBy, e.mergedBy) || (t.mergeCommitOid ?? void 0) !== (e.mergeCommitOid ?? void 0) || t.closedAt !== e.closedAt,
    authorChanged: !Wmt(t.author, e.author),
    versionsChanged: !Ptx(t.versions, e.versions),
    reviews: l,
    reviewRequestEvents: u,
    labelsChanged: !Feo(t.labelAssignments.map(({
      labelId: d
    }) => d), e.labelAssignments.map(({
      labelId: d
    }) => d)),
    labelDetailsChanged: Ntx(t.labelAssignments, e.labelAssignments),
    assigneesChanged: !Feo(t.assignees.map(({
      id: d
    }) => d), e.assignees.map(({
      id: d
    }) => d)),
    reviewRequestsChanged: !Feo(t.reviewRequests.map(({
      id: d
    }) => d), e.reviewRequests.map(({
      id: d
    }) => d)),
    timelineEventsChanged: !Feo(t.timelineEvents.map(({
      id: d
    }) => d), e.timelineEvents.map(({
      id: d
    }) => d)),
    stackChanged: e.stackUpdateSeq !== void 0 && t.stackUpdateSeq !== e.stackUpdateSeq,
    headRefPresenceChanged: e.headRefPresenceSeq !== void 0 && t.headRefPresenceSeq !== e.headRefPresenceSeq
  };
}
function Ntx(t, e) {
  const n = new Map(t.map(i => [i.labelId, i]));
  return e.some(({
    labelId: i,
    label: r
  }) => {
    const s = n.get(i);
    return s !== void 0 && !Ltx(s.label, r);
  });
}
function Ltx(t, e) {
  return t?.name === e?.name && t?.color === e?.color && t?.description === e?.description;
}
function Feo(t, e) {
  const n = new Set(t);
  return n.size === new Set(e).size && e.every(i => n.has(i));
}
var YZi = 50,
  Otx = 2,
  Ftx = {
    backoffBaseMs: VZi,
    backoffCapMs: VZi,
    watchdogMs: EWb,
    maxSubscriptionsPerStream: YZi,
    maxStreams: Otx
  },
  Btx = new Set(["success", "neutral", "skipped"]);
function EHn(t) {
  return `${KZi(t.org, t.name)}#${t.changeNumber}`;
}
function Utx(t) {
  return LWm(t) && ytx(t) ? AWb(t) : void 0;
}
function jtx(t) {
  return `ref:${KZi(t.org, t.name)}:${Utx(t.ref) ?? t.ref}`;
}
var NWb = {
  none: 0,
  unknownRerequestTime: 1,
  infinity: 2
};
function Beo(t) {
  return t.conclusion === void 0 || !Btx.has(t.conclusion) ? "none" : t.status === "completed" ? "infinity" : t.status === "rerequested" ? "unknownRerequestTime" : "none";
}
function LWb({
  held: t,
  incoming: e
}) {
  return NWb[Beo(e)] < NWb[Beo(t)];
}
function IHn(t) {
  return t.status === "completed" && t.conclusion === "cancelled";
}
function OWb(t) {
  return t.status === "rerequested";
}
function Ueo({
  held: t,
  incoming: e
}) {
  return t.externalUpdatedAt !== "" && e.externalUpdatedAt !== "" && e.externalUpdatedAt < t.externalUpdatedAt;
}
function $tx({
  held: t,
  incoming: e
}) {
  return t.externalUpdatedAt !== "" && e.externalUpdatedAt === t.externalUpdatedAt;
}
function Htx({
  held: t,
  incoming: e
}) {
  return Ueo({
    held: t,
    incoming: e
  }) ? "keep" : IHn(t) ? "take" : IHn(e) ? "repair" : OWb(t) || !LWb({
    held: t,
    incoming: e
  }) ? "take" : "repair";
}
function Wtx({
  held: t,
  incoming: e
}) {
  if (OWb(e) || $tx({
    held: t,
    incoming: e
  }) || IHn(t) && IHn(e)) return "repair";
  if (Ueo({
    held: t,
    incoming: e
  })) return Beo(e) === "infinity" ? "repair" : "keep";
  if (IHn(t)) return "take";
  if (!IHn(e)) return LWb({
    held: t,
    incoming: e
  }) ? "repair" : "take";
  switch (Beo(t)) {
    case "infinity":
      return "keep";
    case "unknownRerequestTime":
      return "repair";
    case "none":
      return "take";
  }
}
function Gtx({
  held: t,
  incoming: e
}) {
  return t.suiteId !== e.suiteId ? Ueo({
    held: t,
    incoming: e
  }) ? "keep" : "take" : t.id === e.id ? Htx({
    held: t,
    incoming: e
  }) : Wtx({
    held: t,
    incoming: e
  });
}
E(), E();
var FWb = new Set(["pull_request.metadata.updated", "pull_request.closed", "pull_request.label.assigned", "pull_request.label.unassigned", "pull_request.assignee.added", "pull_request.assignee.removed", "pull_request.review.dismissed"]),
  qtx = ["pull_request.comment.reaction.added", "pull_request.thread.resolved", "pull_request.review.submitted", "pull_request.review_request.added", "pull_request.review_request.rerequested", "pull_request.review_request.removed", "pull_request.merge_when_ready.updated", "pull_request.merged"],
  ztx = new Set(["pull_request.comment.created", ...FWb, ...qtx]);
function Vtx(t) {
  const e = t.payload;
  if (typeof e != "object" || e === null) return !1;
  const n = e.timelineEvent;
  if (typeof n != "object" || n === null || Array.isArray(n)) return !1;
  const {
    id: i,
    eventType: r,
    createdAt: s
  } = n;
  return xHn(i) && xHn(r) && xHn(s);
}
function xHn(t) {
  return typeof t == "string" && t !== "";
}
function Ktx(t) {
  if (t.eventType !== "pull_request.comment.created") return !1;
  const e = t.payload;
  if (typeof e != "object" || e === null) return !1;
  const n = e.comment;
  return typeof n != "object" || n === null ? !1 : xHn(n.updatedAt);
}
function BWb(t) {
  return typeof t == "object" && t !== null && xHn(t.displayName);
}
function Ytx(t) {
  const e = t.payload;
  if (typeof e != "object" || e === null) return !1;
  const {
    reviewRequest: n,
    actor: i
  } = e;
  switch (t.eventType) {
    case "pull_request.review_request.added":
      return typeof n == "object" && n !== null && n.assignedUser !== void 0 && BWb(i);
    case "pull_request.review_request.removed":
      return BWb(i);
    default:
      return !1;
  }
}
function Xtx(t, e) {
  if (FWb.has(t.eventType) && Vtx(t) || Ytx(t) || Ktx(t)) return !1;
  if (ztx.has(t.eventType)) return !0;
  if (t.eventType !== "pull_request.version.created") return !1;
  const n = Qtx(t.payload);
  return n !== void 0 && n !== e.baseRef;
}
function Qtx(t) {
  if (typeof t != "object" || t === null) return;
  const e = t.baseRef;
  return xHn(e) ? e : void 0;
}
var Ztx = class {
    streamsFoldedFromStart = new Set();
    invalid = !1;
    reset(t) {
      this.streamsFoldedFromStart.clear(), this.invalid = t === void 0;
      for (const e of Object.keys(t ?? {})) this.streamsFoldedFromStart.add(e);
    }
    noteApplied(t, e) {
      e.startsStream && this.streamsFoldedFromStart.add(t.streamKey), (e.headMoved || !e.folded || Xtx(t, {
        baseRef: e.baseRef
      })) && (this.invalid = !0);
    }
    invalidate() {
      this.invalid = !0;
    }
    cursor(t, e) {
      if (this.invalid || e.sha === void 0 || e.version === void 0) return;
      const n = {};
      for (const i of this.streamsFoldedFromStart) {
        const r = t.get(i);
        r !== void 0 && (n[i] = r);
      }
      return {
        streamSeqs: n,
        headSha: e.sha,
        headVersionNumber: e.version
      };
    }
  },
  UWb = {
    "check.updated": {
      kind: "folded",
      reads: ["repoId", "sha", "baseSha", "suiteId", "check", "currentCheckId", "currentCheck"]
    },
    "suite.updated": {
      kind: "folded",
      reads: ["baseSha", "suite"]
    },
    "ref.updated": {
      kind: "deferred",
      reason: "ref streams ride their own watch target and never reach a pull request fold",
      reads: []
    },
    "pull_request.version.created": {
      kind: "folded",
      reads: ["headSha", "baseSha", "versionNumber", "headRef", "baseRef", "version"]
    },
    "pull_request.metadata.updated": {
      kind: "folded",
      reads: ["title", "description", "status", "headRef", "baseRef", "timelineEvent"]
    },
    "pull_request.merged": {
      kind: "folded",
      reads: ["mergedAt", "mergedBy", "mergeCommitOid"]
    },
    "pull_request.closed": {
      kind: "folded",
      reads: ["closedAt", "timelineEvent"]
    },
    "pull_request.label.assigned": {
      kind: "folded",
      reads: ["assignment", "timelineEvent"]
    },
    "pull_request.label.unassigned": {
      kind: "folded",
      reads: ["labelId", "timelineEvent"]
    },
    "pull_request.merge_when_ready.updated": {
      kind: "folded",
      reads: ["mergeWhenReady"]
    },
    "pull_request.mergeability.updated": {
      kind: "folded",
      reads: ["verdict", "headSha", "baseSha", "evaluatedAt"]
    },
    "pull_request.review_request.added": {
      kind: "folded",
      reads: ["reviewRequest", "reviewRequestEventId", "actor", "createdAt"]
    },
    "pull_request.review_request.rerequested": {
      kind: "folded",
      reads: ["reviewRequest", "reviewRequestEventId", "actor", "createdAt"]
    },
    "pull_request.review_request.removed": {
      kind: "folded",
      reads: ["reviewRequestId", "reviewRequestEventId", "target", "actor", "createdVia", "createdAt"]
    },
    "pull_request.assignee.added": {
      kind: "folded",
      reads: ["assignee", "timelineEvent"]
    },
    "pull_request.assignee.removed": {
      kind: "folded",
      reads: ["assigneeId", "timelineEvent"]
    },
    "pull_request.review.submitted": {
      kind: "folded",
      reads: ["review"]
    },
    "pull_request.review.dismissed": {
      kind: "folded",
      reads: ["review", "timelineEvent"]
    },
    "pull_request.thread.created": {
      kind: "folded",
      reads: ["thread"]
    },
    "pull_request.threads.ported": {
      kind: "folded",
      reads: ["portedToVersionId", "entries"]
    },
    "pull_request.comment.created": {
      kind: "folded",
      reads: ["comment"]
    },
    "pull_request.comment.updated": {
      kind: "folded",
      reads: ["comment"]
    },
    "pull_request.comment.deleted": {
      kind: "folded",
      reads: ["commentId", "threadId"]
    },
    "pull_request.thread.resolved": {
      kind: "folded",
      reads: ["threadId", "resolvedBy", "resolvedAt"]
    },
    "pull_request.thread.reopened": {
      kind: "folded",
      reads: ["threadId"]
    },
    "pull_request.comment.reaction.added": {
      kind: "folded",
      reads: ["commentId", "threadId", "actor", "content", "createdAt"]
    },
    "pull_request.comment.reaction.removed": {
      kind: "folded",
      reads: ["commentId", "threadId", "actor", "content"]
    },
    "pull_request.head_ref.deleted": {
      kind: "folded",
      reads: ["timelineEvent"]
    },
    "pull_request.head_ref.restored": {
      kind: "folded",
      reads: ["timelineEvent"]
    },
    "pull_request.head_ref.force_pushed": {
      kind: "folded",
      reads: ["timelineEvent"]
    },
    "pull_request.reverted": {
      kind: "folded",
      reads: ["timelineEvent"]
    },
    "pull_request.merge_queue.membership_changed": {
      kind: "folded",
      reads: ["timelineEvent"]
    },
    "pull_request.stack.updated": {
      kind: "folded",
      reads: []
    },
    "pull_request.head_ref.presence_changed": {
      kind: "folded",
      reads: []
    },
    "repository.ruleset.changed": {
      kind: "deferred",
      reason: "Repo-stream hint; a PR fold never sees it. Target watches count it instead.",
      reads: []
    },
    "repository.settings.changed": {
      kind: "deferred",
      reason: "Repo-stream hint; a PR fold never sees it. Target watches count it instead.",
      reads: []
    },
    "merge_queue.changed": {
      kind: "deferred",
      reason: "queue-stream hint; never written to a pull request stream",
      reads: []
    }
  };
function jWb(t) {
  return Object.hasOwn(UWb, t) ? UWb[t] : void 0;
}
function Jtx(t) {
  return jWb(t)?.kind === "folded";
}
function Ww(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function gd(t) {
  return typeof t == "string" ? t : void 0;
}
function wH(t) {
  if (!Ww(t)) return;
  const e = $Wb(t);
  if (e === void 0) return;
  const n = $Wb(t.performedVia);
  return {
    ...e,
    ...(n === void 0 ? {} : {
      performedVia: n
    })
  };
}
function $Wb(t) {
  if (!Ww(t)) return;
  const e = gd(t.id),
    n = gd(t.kind);
  if (!(e === void 0 || e === "" || n === void 0 || n === "")) return {
    id: e,
    kind: n,
    displayName: gd(t.displayName) ?? "",
    avatarUrl: gd(t.avatarUrl) ?? ""
  };
}
function qon(t, e) {
  return t?.id === e?.id && t?.kind === e?.kind && t?.displayName === e?.displayName && t?.avatarUrl === e?.avatarUrl && t?.performedVia === void 0 == (e?.performedVia === void 0) && (t?.performedVia === void 0 || qon(t.performedVia, e?.performedVia));
}
function HWb(t, e) {
  if (t?.id !== e.id || t.kind !== e.kind) return e;
  const {
      performedVia: n,
      ...i
    } = e,
    r = e.performedVia === void 0 ? void 0 : HWb(t.performedVia, e.performedVia);
  return {
    ...i,
    displayName: e.displayName === "" ? t.displayName : e.displayName,
    avatarUrl: e.avatarUrl === "" ? t.avatarUrl : e.avatarUrl,
    ...(r === void 0 ? {} : {
      performedVia: r
    })
  };
}
function zon(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function enx(t) {
  return Array.isArray(t) && t.every(e => typeof e == "string") ? [...t] : void 0;
}
function WWb(t) {
  return t === "PORTED" || t === "ORPHANED" ? t : void 0;
}
function fsu(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 1 ? t : void 0;
}
function jeo(t, e) {
  return Object.hasOwn(t, e) && t[e] !== void 0;
}
function tnx(t) {
  const e = fsu(t.startLine),
    n = fsu(t.endLine);
  if (e !== void 0 && n !== void 0 && n > e) return "line-range";
  if (e !== void 0) return "line-single";
  if (n !== void 0) return "line-range";
  const i = gd(t.path);
  return i !== void 0 && i !== "" ? "file" : "none";
}
function GWb(t, e) {
  if (!jeo(t, e)) return {
    ok: !0,
    line: void 0
  };
  const n = fsu(t[e]);
  return n === void 0 ? {
    ok: !1
  } : {
    ok: !0,
    line: n
  };
}
function nnx(t, e) {
  const n = WWb(t.portingStatus);
  if (n === void 0) return;
  if (n === "ORPHANED") return jeo(t, "portedPath") || jeo(t, "portedStartLine") || jeo(t, "portedEndLine") ? void 0 : {
    portingStatus: "ORPHANED"
  };
  const i = gd(t.portedPath);
  if (i === void 0 || i === "") return;
  const r = GWb(t, "portedStartLine"),
    s = GWb(t, "portedEndLine");
  if (!r.ok || !s.ok) return;
  const o = r.line,
    a = s.line,
    l = tnx(e);
  switch (l) {
    case "file":
      return o !== void 0 || a !== void 0 ? void 0 : {
        portingStatus: "PORTED",
        portedPath: i
      };
    case "line-single":
      return o === void 0 || a !== void 0 && a !== o ? void 0 : {
        portingStatus: "PORTED",
        portedPath: i,
        portedStartLine: o,
        portedEndLine: a
      };
    case "line-range":
      return o === void 0 || a === void 0 || o > a ? void 0 : {
        portingStatus: "PORTED",
        portedPath: i,
        portedStartLine: o,
        portedEndLine: a
      };
    case "none":
      return a !== void 0 && o === void 0 || o !== void 0 && a !== void 0 && o > a ? void 0 : {
        portingStatus: "PORTED",
        portedPath: i,
        portedStartLine: o,
        portedEndLine: a
      };
    default:
      return l;
  }
}
function qWb(t) {
  return `${t.actor.kind}\0${t.actor.id}\0${t.content}`;
}
function zWb(t) {
  const e = wH(t.actor);
  if (e !== void 0) return {
    id: gd(t.id),
    actor: e,
    key: gd(t.key),
    externalId: gd(t.externalId),
    name: gd(t.name),
    detailsUrl: gd(t.detailsUrl)
  };
}
function VWb(t) {
  if (t.key !== void 0) return [t.actor.kind, t.actor.id, t.key].join("\0");
}
var inx = ["portingStatus", "portedToVersionId", "portedPath", "portedStartLine", "portedEndLine"];
function Von(t, e) {
  const n = [];
  for (const i of t) {
    const r = e(i);
    r !== void 0 && n.push(r);
  }
  return n;
}
function $eo(t, e) {
  return t === void 0 ? void 0 : Von(t, e);
}
function rnx(t) {
  const e = gd(t.id);
  if (e === void 0) return;
  const n = Von(t.comments ?? [], r => snx(e, r)),
    i = t.resolvedAt !== void 0 || t.resolvedBy !== void 0;
  return {
    id: e,
    wire: t,
    comments: n,
    resolved: i,
    resolvedAt: i ? gd(t.resolvedAt) : void 0,
    resolvedBy: i ? wH(t.resolvedBy) : void 0
  };
}
function snx(t, e) {
  const n = gd(e.id),
    i = wH(e.author);
  if (n === void 0 || i === void 0) return;
  const r = new Map();
  for (const s of e.reactions ?? []) {
    const o = wH(s.actor),
      a = gd(s.content);
    o === void 0 || a === void 0 || r.set(qWb({
      actor: o,
      content: a
    }), {
      actor: o,
      content: a,
      createdAt: gd(s.createdAt) ?? ""
    });
  }
  return {
    id: n,
    threadId: t,
    author: i,
    body: gd(e.body) ?? "",
    createdAt: gd(e.createdAt) ?? "",
    updatedAt: gd(e.updatedAt) ?? gd(e.createdAt) ?? "",
    reactions: r
  };
}