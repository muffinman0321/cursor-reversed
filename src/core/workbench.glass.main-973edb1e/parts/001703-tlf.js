function tlf(t) {
  const e = new Map();
  t.stepServerBubbleIds.forEach((c, u) => e.set(c, u));
  const n = new wrl(t.turnKey),
    i = [],
    r = {},
    s = new Map(),
    o = new Map();
  let a;
  const l = (t.userMessageId?.trim() ?? "").length > 0;
  for (const c of t.headers) {
    const u = t.conversationMap[c.bubbleId],
      d = c.serverBubbleId;
    if (d !== void 0 && d === t.userServerBubbleId) {
      if (!l && c.bubbleId !== `${t.turnKey}/u`) {
        const y = `${t.turnKey}/u`;
        a = y, o.set(y, c.bubbleId), u !== void 0 && (r[y] = {
          ...u,
          bubbleId: y
        }), i.push({
          ...c,
          bubbleId: y
        });
        continue;
      }
      a = c.bubbleId;
    }
    const h = d === void 0 ? void 0 : e.get(d);
    if (h === void 0) {
      i.push(c), u !== void 0 && (r[c.bubbleId] = u);
      continue;
    }
    let p = BLk(u, c);
    p === void 0 || p.length === 0 && u?.isPlaceholder === !0 ? p = t.recordedToolCallIds.get(h) ?? t.hints.lookup(t.turnKey, h) : p.length > 0 ? t.hints.record({
      turnKey: t.turnKey,
      stepIndex: h,
      toolCallId: p
    }) : t.hints.forget({
      turnKey: t.turnKey,
      stepIndex: h
    });
    const f = `${t.turnKey}#${h}`,
      g = t.assignedIds?.get(f);
    let _;
    if (g === void 0) _ = n.next(h, p);else {
      const y = _rl(g);
      y !== void 0 && n.claim(y), _ = g;
    }
    t.assignedIds?.set(f, _), s.set(_, h), o.set(_, c.bubbleId);
    const b = u?.isPlaceholder === !0 ? t.liveBubblesByEntryId?.get(_) : void 0;
    if (b !== void 0) {
      const y = {
        ...b,
        bubbleId: _,
        serverBubbleId: d
      };
      r[_] = y, i.push(_R(y));
      continue;
    }
    u !== void 0 && (r[_] = u.bubbleId === _ ? u : {
      ...u,
      bubbleId: _
    }), i.push(c.bubbleId === _ ? c : {
      ...c,
      bubbleId: _
    });
  }
  return {
    headers: i,
    conversationMap: r,
    stepIndexByBubbleId: s,
    sourceBubbleIdById: o,
    userBubbleId: a
  };
}
function nlf(t) {
  let e = 0;
  for (const n of t) n >= e && (e = n + 1);
  return e;
}
var yrl,
  Srl,
  krl,
  wrl,
  Crl,
  Fss,
  Trl,
  Erl,
  VTt = L({
    "clientRowKeys.js"() {
      "use strict";

      E(), Vg(), yrl = "u", Srl = /^t([1-9][0-9]*)?$/, krl = /^(0|[1-9][0-9]*)$/, wrl = class {
        constructor(t) {
          this.turnKey = t, this.occurrencesByToolCallId = new Map();
        }
        next(t, e) {
          if (e === void 0 || e.length === 0) return sIi({
            turnKey: this.turnKey,
            slot: frl(t)
          });
          const n = this.occurrencesByToolCallId.get(e) ?? 0;
          return this.occurrencesByToolCallId.set(e, n + 1), sIi({
            turnKey: this.turnKey,
            slot: grl(e, n)
          });
        }
        claim({
          toolCallId: t,
          occurrence: e
        }) {
          this.occurrencesByToolCallId.set(t, Math.max(this.occurrencesByToolCallId.get(t) ?? 0, e + 1));
        }
      }, Crl = 4e3, Fss = class {
        constructor(t = Crl) {
          this.maxEntries = t, this.owners = new Map();
        }
        keyFor(t, e) {
          const n = Oss(e);
          if (n === void 0) return vrl(t);
          const i = this.owners.get(n);
          return i === void 0 ? (this.owners.set(n, t), this.owners.size > this.maxEntries && this.dropOldestTurnClaim(), n) : i === t ? n : vrl(t);
        }
        dropOldestTurnClaim() {
          let t,
            e = Number.POSITIVE_INFINITY;
          for (const [n, i] of this.owners) i < e && (e = i, t = n);
          t !== void 0 && this.owners.delete(t);
        }
        releaseFrom(t) {
          for (const [e, n] of this.owners) n >= t && this.owners.delete(e);
        }
      }, Trl = 4e3, Erl = class {
        constructor(t = Trl) {
          this.maxEntries = t, this.hints = new Map();
        }
        get size() {
          return this.hints.size;
        }
        lookup(t, e) {
          return this.hints.get(`${t}#${e}`);
        }
        stepIndicesOf({
          turnKey: t,
          toolCallId: e
        }) {
          const n = `${t}#`,
            i = [];
          for (const [r, s] of this.hints) s === e && r.startsWith(n) && i.push(Number(r.slice(n.length)));
          return i.sort((r, s) => r - s);
        }
        stepIndicesOfTurn(t) {
          const e = `${t}#`,
            n = [];
          for (const i of this.hints.keys()) i.startsWith(e) && n.push(Number(i.slice(e.length)));
          return n.sort((i, r) => i - r);
        }
        forget({
          turnKey: t,
          stepIndex: e
        }) {
          this.hints.delete(`${t}#${e}`);
        }
        forgetTurn(t) {
          const e = `${t}#`;
          for (const n of [...this.hints.keys()]) n.startsWith(e) && this.hints.delete(n);
        }
        record({
          turnKey: t,
          stepIndex: e,
          toolCallId: n
        }) {
          if (n.length === 0) return;
          const i = `${t}#${e}`;
          for (this.hints.delete(i), this.hints.set(i, n); this.hints.size > this.maxEntries;) {
            const r = this.hints.keys().next();
            if (r.done) break;
            this.hints.delete(r.value);
          }
        }
      };
    }
  });
function Bss(t, e) {
  const n = t.findIndex(r => r.bubbleId === e);
  if (n === -1) return [];
  const i = new Set();
  for (let r = n; r < t.length; r++) {
    const s = Ibe(t[r].bubbleId);
    s !== void 0 && i.add(s);
  }
  return [...i];
}
function Uss(t, e) {
  for (const n of e) t?.forgetTurn(n);
}
function ULk(t, e, n) {
  for (const i of t?.stepIndicesOfTurn(e) ?? []) i >= n && t?.forget({
    turnKey: e,
    stepIndex: i
  });
}
var jss = L({
  "staleTranscriptTurns.js"() {
    "use strict";

    E(), VTt();
  }
});
function Irl(t, e, n) {
  return n.has(t) || e?.serverBubbleId !== void 0 && n.has(e.serverBubbleId);
}
function ilf(t, e) {
  if (e.size === 0) return {
    restore: () => {}
  };
  const n = new Map(),
    i = t.pendingClientFollowupBubbles;
  if (i !== void 0) {
    for (const [l, c] of [...i]) Irl(l, c, e) && (n.set(l, c), i.delete(l));
    i.size === 0 && delete t.pendingClientFollowupBubbles;
  }
  const r = new Set(),
    s = t.pendingClientFollowupBubbleIds;
  if (s !== void 0) {
    for (const l of [...s]) (Irl(l, void 0, e) || n.has(l)) && (r.add(l), s.delete(l));
    s.size === 0 && delete t.pendingClientFollowupBubbleIds;
  }
  const o = new Set(),
    a = t.optimisticSteerBubbleIds;
  if (a !== void 0) {
    for (const l of [...a]) (Irl(l, void 0, e) || n.has(l)) && (o.add(l), a.delete(l));
    a.size === 0 && delete t.optimisticSteerBubbleIds;
  }
  return {
    restore: () => {
      if (n.size > 0) {
        t.pendingClientFollowupBubbles ??= new Map();
        for (const [l, c] of n) t.pendingClientFollowupBubbles.has(l) || t.pendingClientFollowupBubbles.set(l, c);
      }
      if (r.size > 0) {
        t.pendingClientFollowupBubbleIds ??= new Set();
        for (const l of r) t.pendingClientFollowupBubbleIds.add(l);
      }
      if (o.size > 0) {
        t.optimisticSteerBubbleIds ??= new Set();
        for (const l of o) t.optimisticSteerBubbleIds.add(l);
      }
    }
  };
}
function u4e(t, e, n) {
  t.setData("queueItems", n), e !== void 0 && (e.queueGeneration = (e.queueGeneration ?? 0) + 1);
}
function jLk(t, e, n) {
  const i = new Set(e.map(s => s.id)),
    r = new Set(n.filter(s => !i.has(s.id)).map(s => s.id));
  r.size !== 0 && t.setData("queueItems", (t.data.queueItems ?? []).filter(s => !r.has(s.id)));
}
function rlf(t, e, n) {
  n.add(t.bubbleId), t.serverBubbleId !== void 0 && n.add(t.serverBubbleId), e !== void 0 && n.add(e);
}
function $Lk(t, e, n) {
  const i = Jc(t.data.fullConversationHeadersOnly),
    r = Jc(t.data.conversationMap),
    s = i.findIndex(p => p.bubbleId === e || r[p.bubbleId]?.serverBubbleId === e);
  if (s === -1 || r[i[s].bubbleId]?.type !== qr.HUMAN) return;
  const a = [...i],
    l = new Set(),
    c = new Set([e]);
  for (let p = s; p < a.length; p++) {
    const f = a[p],
      g = r[f.bubbleId]?.serverBubbleId;
    rlf(f, g, c), p !== s && rlf(f, g, l);
  }
  const u = [];
  for (let p = s; p < a.length; p++) {
    const f = a[p].bubbleId,
      g = r[f];
    g !== void 0 && u.push([f, g]);
  }
  const d = n === void 0 ? void 0 : ilf(n, c),
    h = n === void 0 ? [] : [...(t.data.queueItems ?? [])];
  return Am(() => {
    t.setData("fullConversationHeadersOnly", a.slice(0, s));
    for (const [p] of u) t.setData("conversationMap", p, void 0);
    n !== void 0 && u4e(t, n, []);
  }), {
    discardedBubbleIds: [...l],
    removedTurnKeys: Bss(a, a[s].bubbleId),
    restore: () => {
      d?.restore(), Am(() => {
        t.setData("fullConversationHeadersOnly", a);
        for (const [p, f] of u) t.setData("conversationMap", p, f);
        if (h.length > 0) {
          const p = t.data.queueItems ?? [],
            f = new Set(p.map(g => g.id));
          u4e(t, n, [...h.filter(g => !f.has(g.id)), ...p]);
        }
      });
    }
  };
}
var HLk = L({
  "cloudAgentClientFollowupRewind.js"() {
    "use strict";

    E(), ju(), _i(), D1(), jss();
  }
});
function mG(t) {
  return t.createdFromBackgroundAgent !== void 0 && t.createdFromBackgroundAgent.shouldStreamMessages !== !1;
}
function xrl(t, e) {
  const n = e !== void 0 ? e : t.fsPath;
  if (t.scheme === "vscode-remote") {
    if (t.authority.startsWith("ssh-remote+")) {
      const i = t.authority.slice(11);
      try {
        const r = JSON.parse(i);
        if (r.hostName) return `[${r.hostName}] ${n}`;
      } catch {}
      return `[SSH] ${n}`;
    }
    if (t.authority.startsWith("wsl+")) {
      const i = t.authority.slice(4);
      return i.length > 0 ? `[WSL: ${i}] ${n}` : `[WSL] ${n}`;
    }
  }
  return n;
}
function oIi(t) {
  if (Kl(t)) return xrl(t.uri);
  if (Eh(t)) return xrl(t.configPath);
}
function WLk(t) {
  if (Kl(t)) return t.uri.path || t.uri.fsPath;
  if (Eh(t)) return t.configPath.path || t.configPath.fsPath;
}
var S_ = L({
  "localAgentRepository.js"() {
    "use strict";

    E(), wr(), Mqe(), Mqe();
  }
});
function GLk(t) {
  try {
    return new URL(`https://${t}`), !1;
  } catch {
    return flf.test(t);
  }
}
function qLk(t) {
  try {
    return new URL(t);
  } catch {
    return;
  }
}
function zLk({
  currentTransportUrl: t,
  candidateTransportUrl: e,
  preferCandidate: n = !1
}) {
  return e.length === 0 ? t : t.length === 0 ? e : fG({
    orderedRepoUrls: [t, e],
    preferredTransportUrls: n ? [e] : []
  })[0]?.transportUrl ?? t;
}
function slf(t) {
  const e = t.trim(),
    n = cg(e),
    i = EO(e);
  if (n.length === 0 || i.length === 0) return;
  const r = qLk(i),
    s = n.indexOf("/"),
    o = mlf.test(e),
    a = plf.test(e),
    l = !o && (a || GLk(e));
  return {
    identity: n,
    comparisonKey: tf(e) || n,
    pathname: r?.pathname ?? (s >= 0 ? n.slice(s) : ""),
    protocol: o && r?.protocol === "http:" ? "http:" : "https:",
    protocolStrength: o ? ulf : l ? hlf : dlf,
    port: l ? void 0 : r?.port || void 0
  };
}
function olf({
  current: t,
  candidate: e,
  preferCandidatePort: n
}) {
  const i = e.protocolStrength > t.protocolStrength || e.protocolStrength === t.protocolStrength && e.protocol === "http:" && t.protocol === "https:",
    r = e.port !== void 0 && (t.port === void 0 || n),
    s = i ? e : t;
  return {
    ...t,
    identity: s.identity,
    pathname: s.pathname,
    protocol: s.protocol,
    protocolStrength: s.protocolStrength,
    port: r ? e.port : t.port
  };
}
function fG({
  orderedRepoUrls: t,
  preferredTransportUrls: e = []
}) {
  const n = new Map();
  for (const i of t) {
    const r = slf(i);
    if (r === void 0) continue;
    const s = n.get(r.comparisonKey);
    n.set(r.comparisonKey, s === void 0 ? r : olf({
      current: s,
      candidate: r,
      preferCandidatePort: !1
    }));
  }
  for (const i of e) {
    const r = slf(i);
    if (r === void 0) continue;
    const s = n.get(r.comparisonKey);
    s !== void 0 && n.set(r.comparisonKey, olf({
      current: s,
      candidate: r,
      preferCandidatePort: !0
    }));
  }
  return [...n.values()].map(i => {
    const r = i.identity.indexOf("/"),
      s = r >= 0 ? i.identity.slice(0, r) : i.identity,
      o = i.port ? `:${i.port}` : "";
    return {
      identity: i.identity,
      comparisonKey: i.comparisonKey,
      transportUrl: `${i.protocol}//${s}${o}${i.pathname}`
    };
  });
}
function MCe(t, e = {}) {
  const n = e.githubNodeId?.trim();
  return n ? `${Prl}${n}` : `${uIi}${tf(t)}`;
}
function VLk(t) {
  const e = t[0];
  if (e !== void 0) return hAn(t) ? vVt(t) : MCe(e);
}
function alf(t) {
  const e = VLk(t.repoUrls),
    n = t.fallbackCloudTargetKey?.trim() || void 0;
  return n === void 0 ? e : e === void 0 || n === e || n.startsWith(Prl) ? n : !hAn(t.repoUrls) && clf(n) ? e : n.startsWith(uIi) ? t.repoUrls.some(r => MCe(r) === n) ? n : e : n;
}
function $ss(t) {
  return `${Hss}:${t.trim()}`;
}
function Arl(t) {
  return `${cIi}:${t.trim()}`;
}
function aIi(t) {
  if ((t.repoUrls ?? []).map(r => cg(r)).filter(r => r.length > 0).length > 0) return !0;
  const n = t.id?.trim() ?? "",
    i = t.cloudTargetKey?.trim() ?? "";
  return i.startsWith(uIi) || i.startsWith(`${Rrl}:`) || i.startsWith(`${_Vt}:`) ? !0 : n.startsWith(`${cIi}:`) || n.startsWith(`${Hss}:`) || n === eze || i.startsWith(`${cIi}:`) || i.startsWith(`${Hss}:`) || i === eze ? !1 : n.length > 0 && EO(n).length > 0;
}
function dAn(t) {
  return `${_Vt}:${t}`;
}
function llf(t) {
  const e = `${_Vt}:`;
  if (!t.startsWith(e)) return;
  const n = t.slice(e.length).trim();
  return n.length > 0 ? n : void 0;
}
function hAn(t) {
  return Vot(t).size > 1;
}
function vVt(t) {
  const e = [...Vot(t)].sort();
  return `${Rrl}:${e.join("|")}`;
}
function clf(t) {
  return t.startsWith("personal:") || t.startsWith("team:");
}
function lIi(t) {
  switch (t.type) {
    case "gitRepo":
      return MCe(t.url);
    case "personal":
      return `${t.type}:${t.id.toString()}`;
    default:
      return t;
  }
}
function Eat(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 && !glf.test(e);
}
function d4e(t) {
  if (t.type === "gitRepo") return;
  const e = t.publicId?.trim();
  return Eat(e) ? e : void 0;
}
var Rrl,
  _Vt,
  Hss,
  cIi,
  eze,
  Wss,
  ulf,
  dlf,
  hlf,
  plf,
  mlf,
  flf,
  uIi,
  Prl,
  glf,
  fV = L({
    "cloudTargetIdentity.js"() {
      "use strict";

      E(), S_(), Rrl = "dynamicMultiRepo", _Vt = "logicalEnvironment", Hss = "privateWorkspace", cIi = "privateWorkerPool", eze = "noRepoCloud", Wss = "Cloud", ulf = 2, dlf = 1, hlf = 0, plf = /^[a-z][a-z0-9+.-]*:\/\//i, mlf = /^https?:\/\//i, flf = /^(?:[^@/\s]+@)?[^:/\s]+:.+$/, uIi = "gitRepo:", Prl = `${uIi}githubNode:`, glf = /^\d+$/;
    }
  });
function bVt(t) {
  return t.cloudSource === Ll.MAIN_BOT;
}
var Mrl,
  pAn = L({
    "mainBotHeader.js"() {
      "use strict";

      E(), _a(), Hu(), Mrl = `Agents cannot be added under ${ok}`;
    }
  });
function KTt(t, e) {
  return `${t}.${encodeURIComponent(e)}`;
}
function KLk(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (!(typeof e != "object" || e === null || !("v" in e) || e.v !== 1 || !("owner" in e) || typeof e.owner != "string" || !("payload" in e) || typeof e.payload != "string")) return {
    v: 1,
    owner: e.owner,
    payload: e.payload
  };
}
function dIi(t, e, n, i, r) {
  if (i === void 0) return;
  const s = KTt(e, i),
    o = t.get(s, n);
  if (o !== void 0) return o;
  const a = t.get(e, n);
  if (a === void 0) return;
  const l = KLk(a);
  if (l !== void 0) {
    if (l.owner !== i) {
      t.remove(e, n);
      return;
    }
    return t.store(s, l.payload, n, 1), t.remove(e, n), l.payload;
  }
  if (r !== void 0 && r.matchingAuthId === i) return t.store(s, a, n, 1), t.remove(e, n), a;
  t.remove(e, n);
}
function Gss(t, e, n, i, r, s) {
  r !== void 0 && t.store(KTt(e, r), s, n, i);
}
function qss(t, e, n, i) {
  i !== void 0 && t.remove(KTt(e, i), n);
}
function vlf(t, e, n) {
  t.get(e, n) !== void 0 && t.remove(e, n);
}
var _lf,
  zss,
  hIi,
  yVt = L({
    "authSlottedStorage.js"() {
      "use strict";

      E(), _lf = "cloudAgentRepository.agents", zss = "glass.lastSignedInAuthId", hIi = "signed-out";
    }
  });
function YLk(t, e) {
  if (e === void 0) return {
    agent: t,
    dropPending: !1
  };
  if ((t.repoUrls?.length ?? (t.repoUrl !== void 0 && t.repoUrl !== "" ? 1 : 0)) > 1) return {
    agent: t,
    dropPending: !0
  };
  const i = t.repoUrls?.[0] ?? t.repoUrl;
  return i !== void 0 && i !== "" && tf(i) === tf(e.identityRepoUrl) ? {
    agent: t,
    dropPending: !0
  } : {
    agent: {
      ...t,
      repoUrl: e.identityRepoUrl,
      repoUrls: [e.identityRepoUrl],
      transportRepoUrls: [e.transportRepoUrl],
      cloudTargetKey: MCe(e.identityRepoUrl)
    },
    dropPending: !1
  };
}
var XLk = L({
  "pendingPublishedRepoUrl.js"() {
    "use strict";

    E(), zo(), fV();
  }
});
function QLk(t, e) {
  if (e === void 0) return {
    agent: t,
    dropPending: !1
  };
  const n = t.lastMessageActivityAtMs;
  return n !== void 0 && n > e.heldThroughActivityAtMs ? {
    agent: t,
    dropPending: !0
  } : t.isUnread === e.isUnread ? {
    agent: t,
    dropPending: !1
  } : {
    agent: {
      ...t,
      isUnread: e.isUnread
    },
    dropPending: !1
  };
}
function ZLk(t, e, n, i) {
  if (t.get(e)?.generation === n) {
    if (i === void 0) {
      t.delete(e);
      return;
    }
    t.set(e, i);
  }
}
var JLk = L({
  "pendingReadOverride.js"() {
    "use strict";

    E();
  }
});
function eOk(t) {
  return `Failed to upload ${t}`;
}
function pIi() {
  const t = new Map();
  let e = !0,
    n;
  const i = s => `${s.uploadId}\0${s.s3UploadId ?? ""}`,
    r = async (s, o) => {
      t.delete(i(o)) && (await xLk({
        transport: s,
        uploadId: o.uploadId,
        s3UploadId: o.s3UploadId
      }));
    };
  return {
    track(s, o) {
      !e || o.uploadId.length === 0 || t.set(i(o), {
        transport: s,
        upload: o
      });
    },
    abort: r,
    abortAll() {
      if (n !== void 0) return n;
      e = !1;
      const s = [...t.values()];
      return n = (async () => {
        for (const {
          transport: o,
          upload: a
        } of s) await r(o, a);
      })(), n;
    },
    disarm() {
      e = !1, t.clear();
    }
  };
}
function blf(t) {
  return t?.cleanup ?? pIi();
}
async function tOk(t) {
  await t.abortAll();
}
async function nOk(t) {
  const e = t.upload,
    n = e?.enabled === !0 ? e.transport : void 0,
    i = [],
    r = blf(e);
  try {
    for (const s of t.files) {
      const o = xi(),
        a = s.type || "application/octet-stream";
      if (n === void 0 || s.size === 0) {
        i.push(new Xgn({
          uuid: o,
          filename: s.name,
          mimeType: a,
          dataOrBlobId: {
            case: "data",
            value: new Uint8Array(await s.arrayBuffer())
          }
        }));
        continue;
      }
      try {
        const l = await Daf({
          file: s,
          filename: s.name,
          mimeType: a,
          transport: n,
          teamId: e?.teamId,
          signal: e?.signal,
          putPart: e?.putPart,
          onStaged: c => {
            r.track(n, c);
          }
        });
        i.push(new Xgn({
          uuid: o,
          filename: s.name,
          mimeType: a,
          dataOrBlobId: {
            case: "promptUploadRef",
            value: new Vsi({
              uploadId: l.uploadId
            })
          }
        }));
      } catch (l) {
        throw new eIi(eOk(s.name), {
          filename: s.name,
          cause: l
        });
      }
    }
  } catch (s) {
    throw n !== void 0 && (await tOk(r)), s;
  }
  return i;
}
async function iOk(t) {
  const e = t.upload,
    n = e?.enabled === !0 ? e.transport : void 0,
    i = [],
    r = blf(e);
  for (const s of t.files) {
    const o = xi(),
      a = s.type || "image/png",
      l = new Uint8Array(await s.arrayBuffer());
    if (n !== void 0 && l.length > 0) {
      let c;
      try {
        const u = await Daf({
          file: new Blob([l], {
            type: a
          }),
          filename: s.name,
          mimeType: a,
          transport: n,
          teamId: e?.teamId,
          signal: e?.signal,
          putPart: e?.putPart,
          onStaged: d => {
            c = d, r.track(n, d);
          }
        });
        i.push(new jBt({
          uuid: o,
          mimeType: a,
          dataOrBlobId: {
            case: "promptUploadRef",
            value: new Vsi({
              uploadId: u.uploadId
            })
          }
        }));
        continue;
      } catch {
        if (e?.signal?.aborted === !0) throw await r.abortAll(), e.signal.reason;
        c !== void 0 && (await r.abort(n, c));
      }
    }
    i.push(new jBt({
      uuid: o,
      mimeType: a,
      dataOrBlobId: {
        case: "data",
        value: l
      }
    }));
  }
  return i;
}
var rOk = L({
  "cloudAgentPromptUpload.js"() {
    "use strict";

    E(), Faf(), ta(), fW();
  }
});
function Iat(t) {
  return t || ylf;
}
var ylf,
  mAn = L({
    "chatExportName.js"() {
      "use strict";

      E(), ylf = "Untitled Chat";
    }
  });
import { jsx as fAn, jsxs as Drl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as sOk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oOk(t) {
  return `The preview at ${t} is not responding \u2014 restart the dev server so the preview works again.`;
}
function Nrl(t) {
  const e = Slf(t);
  if (e === void 0) return !1;
  const {
    hostname: n
  } = new URL(e.href);
  return klf.has(n) || n.endsWith(".localhost");
}
function Slf(t) {
  if (t === void 0) return;
  let e;
  try {
    e = new URL(t.trim());
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return;
  const n = e.pathname === "/" ? "" : e.pathname;
  return {
    href: e.toString(),
    display: `${e.host}${n}`
  };
}
function aOk(t) {
  const e = sOk(23),
    {
      url: n,
      title: i,
      description: r,
      thumbnail: s,
      onOpen: o,
      status: a,
      onStart: l
    } = t,
    c = a === void 0 ? "unknown" : a;
  let u;
  e[0] !== n ? (u = Slf(n), e[0] = n, e[1] = u) : u = e[1];
  const d = u;
  if (d === void 0) return null;
  const h = r ?? (i !== void 0 ? d.display : void 0),
    p = c === "offline" && l !== void 0,
    f = p ? l : o;
  let g;
  e[2] !== s ? (g = s ?? fAn($t, {
    "aria-hidden": !0,
    name: "globe"
  }), e[2] = s, e[3] = g) : g = e[3];
  let _;
  e[4] !== g ? (_ = fAn(Bd.Media, {
    rootStyle: Vss.media,
    children: g
  }), e[4] = g, e[5] = _) : _ = e[5];
  const b = i ?? d.display;
  let y;
  e[6] !== b ? (y = fAn(Bd.HeaderTitle, {
    tone: "primary",
    children: b
  }), e[6] = b, e[7] = y) : y = e[7];
  let S;
  e[8] !== h ? (S = h !== void 0 ? fAn(Bd.HeaderDescription, {
    children: h
  }) : null, e[8] = h, e[9] = S) : S = e[9];
  let k;
  e[10] !== y || e[11] !== S ? (k = Drl(Bd.HeaderContent, {
    children: [y, S]
  }), e[10] = y, e[11] = S, e[12] = k) : k = e[12];
  let w;
  e[13] !== f || e[14] !== d || e[15] !== p ? (w = f !== void 0 ? fAn(Bd.HeaderTrailing, {
    children: fAn(Fn, {
      onClick: () => f(d.href),
      rounded: !0,
      size: "md",
      variant: "secondary",
      children: p ? "Start" : "Preview"
    })
  }) : null, e[13] = f, e[14] = d, e[15] = p, e[16] = w) : w = e[16];
  let T;
  e[17] !== k || e[18] !== w ? (T = Drl(Bd.Header, {
    variant: "flat",
    rootStyle: Vss.headerInRow,
    children: [k, w]
  }), e[17] = k, e[18] = w, e[19] = T) : T = e[19];
  let I;
  return e[20] !== T || e[21] !== _ ? (I = Drl(Bd.Root, {
    layout: "row",
    outdent: !1,
    rootStyle: Vss.root,
    dataTestId: "artifact-preview-card",
    children: [_, T]
  }), e[20] = T, e[21] = _, e[22] = I) : I = e[22], I;
}
var Vss,
  klf,
  lOk = L({
    "ArtifactPreviewCard.js"() {
      "use strict";

      E(), Rt(), Vss = {
        root: {
          kqGvvJ: "cursor-ui-1bxj7xt",
          k1C7PZ: "cursor-ui-4r3nzd",
          $$css: !0
        },
        media: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kSGwAc: "cursor-ui-amitd3",
          kjj79g: "cursor-ui-l56j7k",
          kzqmXN: "cursor-ui-29ncy0",
          kZKoxP: "cursor-ui-dd8jsf",
          kVQacm: "cursor-ui-b3r6kr",
          kIxVMA: "cursor-ui-1njmyyh",
          ksF3WI: "cursor-ui-y7i79c",
          kqGeR4: "cursor-ui-famn59",
          kYm2EN: "cursor-ui-1talola",
          kWkggS: "cursor-ui-flfp0o",
          kMwMTN: "cursor-ui-1mh7f6w",
          keoZOQ: "cursor-ui-1e66mq1",
          k1K539: "cursor-ui-1vnbkiq",
          koQZXg: "cursor-ui-v5sl7z",
          $$css: !0
        },
        headerInRow: {
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1t1x2f9",
          k7Eaqz: "cursor-ui-euugli",
          kzqmXN: "cursor-ui-14atkfc",
          kGNEyG: "cursor-ui-6s0dn4",
          kSGwAc: "cursor-ui-kh2ocl",
          kE3dHu: "cursor-ui-1uhho1l",
          $$css: !0
        }
      }, klf = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1", "[::1]"]);
    }
  });
function cOk() {
  if (wlf) return gAn;
  wlf = 1, Object.defineProperty(gAn, "__esModule", {
    value: !0
  }), gAn.styleq = void 0;
  var t = new WeakMap(),
    e = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var c = [], u = "", d = null, h = "", p = s ? null : t, f = new Array(arguments.length), g = 0; g < arguments.length; g++) f[g] = arguments[g];
      for (; f.length > 0;) {
        var _ = f.pop();
        if (!(_ == null || _ === !1)) {
          if (Array.isArray(_)) {
            for (var b = 0; b < _.length; b++) f.push(_[b]);
            continue;
          }
          var y = a != null ? a(_) : _;
          if (y.$$css != null) {
            var S = "";
            if (p != null && p.has(y)) {
              var k = p.get(y);
              k != null && (S = k[0], h = k[2], c.push.apply(c, k[1]), p = k[3]);
            } else {
              var w = [];
              for (var T in y) {
                var I = y[T];
                if (T === e) {
                  var A = y[T];
                  A !== !0 && (h = h ? A + "; " + h : A);
                  continue;
                }
                typeof I == "string" || I === null ? c.includes(T) || (c.push(T), p != null && w.push(T), typeof I == "string" && (S += S ? " " + I : I)) : console.error("styleq: ".concat(T, " typeof ").concat(String(I), ' is not "string" or "null".'));
              }
              if (p != null) {
                var P = new WeakMap();
                p.set(y, [S, w, h, P]), p = P;
              }
            }
            S && (u = u ? S + " " + u : S);
          } else if (o) d == null && (d = {}), d = Object.assign({}, y, d);else {
            var M = null;
            for (var N in y) {
              var O = y[N];
              O !== void 0 && (c.includes(N) || (O != null && (d == null && (d = {}), M == null && (M = {}), M[N] = O), c.push(N), p = null));
            }
            M != null && (d = Object.assign(M, d));
          }
        }
      }
      var U = [u, d, h];
      return U;
    };
  }
  var i = gAn.styleq = n();
  return i.factory = n, gAn;
}
function Cc(...t) {
  const [e, n, i] = Clf.styleq(t),
    r = {};
  return e != null && e !== "" && (r.className = e), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var gAn,
  wlf,
  Clf,
  H4 = L({
    "stylex.js"() {
      E(), gAn = {}, Clf = cOk();
    }
  });
function _$({
  rootClass: t,
  stylexStyles: e,
  markerClass: n,
  style: i
}) {
  const r = Cc(e);
  return {
    className: pi(t, r.className, n),
    style: {
      ...r.style,
      ...i
    }
  };
}
var Tlf = L({
  "artifact-dom-attrs.js"() {
    "use strict";

    E(), Rt(), H4();
  }
});
function uOk(t) {
  return t.startsWith(vAn) ? t.slice(vAn.length) : t;
}
function Elf(t) {
  const e = t.lastIndexOf(".");
  return e === -1 ? "" : t.substring(e).toLowerCase();
}
function Ilf(t) {
  return Olf.has(Elf(t));
}
function dOk(t) {
  return Flf.has(Elf(t));
}
function xlf(t) {
  return t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function hOk(t) {
  return (t.split("/").pop() ?? "artifact image").replace(/\.[^.]+$/, "");
}
function pOk(t) {
  const e = new Set();
  for (Lrl.lastIndex = 0;;) {
    const n = Lrl.exec(t);
    if (n === null) break;
    const i = n[2];
    i.startsWith(vAn) && e.add(i);
  }
  for (Frl.lastIndex = 0;;) {
    const n = Frl.exec(t);
    if (n === null) break;
    const i = n[1].trim();
    i.startsWith(vAn) && e.add(i);
  }
  return e;
}
function mOk(t) {
  const e = pOk(t),
    n = [],
    i = new Set();
  for (Brl.lastIndex = 0;;) {
    const r = Brl.exec(t);
    if (r === null) break;
    const s = r[1].trim();
    !s.startsWith(vAn) || !Ilf(s) && !dOk(s) || e.has(s) || i.has(s) || (i.add(s), n.push(s));
  }
  return n;
}
function fOk(t) {
  return Dlf.test(t) ? t.replace(Mlf, (e, n, i) => `<${n}${i}></${n}>`) : t;
}
function gOk(t) {
  const e = Hlf.exec(t);
  if (e === null) return;
  const [, n, i] = e;
  if (!(n.startsWith("`") && i.includes("`"))) return {
    marker: n[0],
    length: n.length
  };
}
function vOk(t, e) {
  const n = t.trim();
  return n.length >= e.length && n === e.marker.repeat(n.length);
}
function _Ok(t) {
  if (!Blf.test(t)) return t;
  const e = t.split(`
`),
    n = [];
  let i, r;
  for (let s = 0; s < e.length; s += 1) {
    const o = e[s];
    if (n.push(o), i !== void 0) {
      vOk(o, i) && (i = void 0);
      continue;
    }
    let a = !1;
    if (r !== void 0) a = r.test(o), a && (r = void 0);else {
      if (i = gOk(o), i !== void 0) continue;
      const c = Ulf.exec(o);
      if (c !== null) {
        const [, u, d] = c,
          h = $lf.get(d.toLowerCase());
        a = u === "/" || jlf.test(o) || h?.test(o) === !0, a || (r = h);
      }
    }
    const l = e[s + 1];
    a && l !== void 0 && l.trim() !== "" && n.push("");
  }
  return n.join(`
`);
}
function Alf(t) {
  const e = fOk(t),
    n = mOk(e);
  if (n.length === 0) return e;
  const i = n.map(s => {
    const o = xlf(s);
    if (Ilf(s)) {
      const a = xlf(hOk(s));
      return `<img src="${o}" alt="${a}" />`;
    }
    return `<video src="${o}" controls></video>`;
  });
  if (e.length === 0) return i.join(`
`);
  const r = e.endsWith(`
`) ? `
` : `

`;
  return `${e}${r}${i.join(`
`)}`;
}
function bOk(t) {
  return t.startsWith("/") && !t.startsWith("//");
}
function Rlf(t) {
  const e = t.split(`
`),
    n = [];
  let i = [],
    r = [];
  const s = () => {
    i.length > 1 ? (n.push('<div class="artifact-image-grid">'), n.push(...i), n.push("</div>")) : i.length === 1 && n.push(i[0]), i = [], n.push(...r), r = [];
  };
  for (const o of e) {
    const a = o.trim();
    Url.lastIndex = 0;
    const l = Url.exec(a);
    l && bOk(l[1]) && a === l[0] ? (r = [], i.push(o)) : a === "" && i.length > 0 ? r.push(o) : (s(), n.push(o));
  }
  return s(), n.join(`
`);
}
function Plf(t) {
  return Rlf(Alf(t));
}
var mIi,
  vAn,
  Lrl,
  Orl,
  Mlf,
  Dlf,
  Frl,
  Brl,
  Nlf,
  Llf,
  Olf,
  Flf,
  Kss,
  Blf,
  Ulf,
  jlf,
  $lf,
  Hlf,
  Url,
  jrl = L({
    "artifact-media-markdown.js"() {
      "use strict";

      E(), mIi = ["video", "audio", "shell", "diff", "textreference", "preview"];
      for (const t of mIi);
      vAn = "/opt/cursor/artifacts/", Lrl = /<(img|video)\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi, Orl = `(?:[^>"']|"[^"]*"|'[^']*')*?`, Mlf = new RegExp(`<(textreference|preview)\\b(${Orl})\\s*/>`, "gi"), Dlf = /<(?:textreference|preview)/i, Frl = /!\[[^\]]*]\(([^)]+)\)/g, Brl = /`([^`\n]+)`/g, Nlf = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".svg", ".ico"], Llf = [".mp4", ".mov", ".avi", ".webm", ".mkv", ".flv", ".wmv", ".m4v", ".3gp", ".ogv"], Olf = new Set(Nlf), Flf = new Set(Llf), Kss = mIi.join("|"), Blf = new RegExp(`<\\/?(?:${Kss})\\b`, "i"), Ulf = new RegExp(`^\\s*<(\\/?)(${Kss})(?=[\\s/>]|$)`, "i"), jlf = new RegExp(`^\\s*<(?:${Kss})${Orl}\\s*\\/>`, "i"), $lf = new Map(mIi.map(t => [t, new RegExp(`<\\/${t}\\s*>`, "i")])), Hlf = /^\s*(`{3,}|~{3,})(.*)$/, Url = /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi;
    }
  });
function $rl(t, e, n) {
  const i = t.split(`
`),
    r = i.length,
    s = e !== void 0 ? Math.max(0, e - 1) : 0,
    o = n !== void 0 ? Math.min(r, n) : r,
    a = i.slice(s, o),
    l = a.length === 0,
    c = l ? i : a,
    u = c.length > Hrl;
  return {
    lines: c,
    displayStartLine: l ? 1 : s + 1,
    totalLines: r,
    isTruncated: u
  };
}
function Wlf(t) {
  if (t == null || typeof t == "boolean") return;
  if (typeof t == "number") return Number.isFinite(t) && t >= 1 ? Math.floor(t) : void 0;
  const e = t.match(/\d+/);
  if (!e) return;
  const n = parseInt(e[0], 10);
  if (!(Number.isNaN(n) || n < 1)) return n;
}
var Hrl,
  Glf = L({
    "artifact-text-chunk-utils.js"() {
      "use strict";

      E(), Hrl = 25;
    }
  });
import { jsx as YB, jsxs as _An, Fragment as yOk } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Wrl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qlf } from "./react-runtime/react/esm-index-production.js";
function SOk() {
  return Xae.root;
}
function kOk() {
  return Xae.pendingPill;
}
function wOk() {
  return Xae.pendingInner;
}
function COk() {
  return Xae.pendingLabel;
}
function TOk() {
  return Xae.loading;
}
function EOk() {
  return Xae.error;
}
function IOk() {
  return Xae.codeWrap;
}
function xOk() {
  return Xae.codeRow;
}
function AOk() {
  return Xae.gutter;
}
function ROk() {
  return Xae.codeScroll;
}
function POk() {
  return Xae.codeInner;
}
function MOk() {
  return Xae.line;
}
function DOk() {
  return Xae.expand;
}
function NOk(t) {
  return [Xae.expandIcon, t ? Xae.expandIconRotated : null];
}