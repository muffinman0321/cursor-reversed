function Jmh(e) {
  const t = new Map();
  e.stepServerBubbleIds.forEach((l, u) => t.set(l, u));
  const n = new Mko(e.turnKey),
    i = [],
    r = {},
    s = new Map(),
    o = new Map();
  let a;
  const c = (e.userMessageId?.trim() ?? "").length > 0;
  for (const l of e.headers) {
    const u = e.conversationMap[l.bubbleId],
      h = l.serverBubbleId;
    if (h !== void 0 && h === e.userServerBubbleId) {
      if (!c && l.bubbleId !== `${e.turnKey}/u`) {
        const w = `${e.turnKey}/u`;
        a = w, o.set(w, l.bubbleId), u !== void 0 && (r[w] = {
          ...u,
          bubbleId: w
        }), i.push({
          ...l,
          bubbleId: w
        });
        continue;
      }
      a = l.bubbleId;
    }
    const p = h === void 0 ? void 0 : t.get(h);
    if (p === void 0) {
      i.push(l), u !== void 0 && (r[l.bubbleId] = u);
      continue;
    }
    let g = mc_(u, l);
    g === void 0 || g.length === 0 && u?.isPlaceholder === !0 ? g = e.recordedToolCallIds.get(p) ?? e.hints.lookup(e.turnKey, p) : g.length > 0 ? e.hints.record({
      turnKey: e.turnKey,
      stepIndex: p,
      toolCallId: g
    }) : e.hints.forget({
      turnKey: e.turnKey,
      stepIndex: p
    });
    const f = `${e.turnKey}#${p}`,
      v = e.assignedIds?.get(f);
    let b;
    if (v === void 0) b = n.next(p, g);else {
      const w = Eko(v);
      w !== void 0 && n.claim(w), b = v;
    }
    e.assignedIds?.set(f, b), s.set(b, p), o.set(b, l.bubbleId);
    const y = u?.isPlaceholder === !0 ? e.liveBubblesByEntryId?.get(b) : void 0;
    if (y !== void 0) {
      const w = {
        ...y,
        bubbleId: b,
        serverBubbleId: h
      };
      r[b] = w, i.push(jE(w));
      continue;
    }
    u !== void 0 && (r[b] = u.bubbleId === b ? u : {
      ...u,
      bubbleId: b
    }), i.push(l.bubbleId === b ? l : {
      ...l,
      bubbleId: b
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
function egh(e) {
  let t = 0;
  for (const n of e) n >= t && (t = n + 1);
  return t;
}
var xko,
  Ako,
  Rko,
  Mko,
  Dko,
  EQi,
  Pko,
  Lko,
  Vnt = W({
    "clientRowKeys.js"() {
      "use strict";

      I(), If(), xko = "u", Ako = /^t([1-9][0-9]*)?$/, Rko = /^(0|[1-9][0-9]*)$/, Mko = class {
        constructor(e) {
          this.turnKey = e, this.occurrencesByToolCallId = new Map();
        }
        next(e, t) {
          if (t === void 0 || t.length === 0) return BBn({
            turnKey: this.turnKey,
            slot: wko(e)
          });
          const n = this.occurrencesByToolCallId.get(t) ?? 0;
          return this.occurrencesByToolCallId.set(t, n + 1), BBn({
            turnKey: this.turnKey,
            slot: Cko(t, n)
          });
        }
        claim({
          toolCallId: e,
          occurrence: t
        }) {
          this.occurrencesByToolCallId.set(e, Math.max(this.occurrencesByToolCallId.get(e) ?? 0, t + 1));
        }
      }, Dko = 4e3, EQi = class {
        constructor(e = Dko) {
          this.maxEntries = e, this.owners = new Map();
        }
        keyFor(e, t) {
          const n = TQi(t);
          if (n === void 0) return Tko(e);
          const i = this.owners.get(n);
          return i === void 0 ? (this.owners.set(n, e), this.owners.size > this.maxEntries && this.dropOldestTurnClaim(), n) : i === e ? n : Tko(e);
        }
        dropOldestTurnClaim() {
          let e,
            t = Number.POSITIVE_INFINITY;
          for (const [n, i] of this.owners) i < t && (t = i, e = n);
          e !== void 0 && this.owners.delete(e);
        }
        releaseFrom(e) {
          for (const [t, n] of this.owners) n >= e && this.owners.delete(t);
        }
      }, Pko = 4e3, Lko = class {
        constructor(e = Pko) {
          this.maxEntries = e, this.hints = new Map();
        }
        get size() {
          return this.hints.size;
        }
        lookup(e, t) {
          return this.hints.get(`${e}#${t}`);
        }
        stepIndicesOf({
          turnKey: e,
          toolCallId: t
        }) {
          const n = `${e}#`,
            i = [];
          for (const [r, s] of this.hints) s === t && r.startsWith(n) && i.push(Number(r.slice(n.length)));
          return i.sort((r, s) => r - s);
        }
        stepIndicesOfTurn(e) {
          const t = `${e}#`,
            n = [];
          for (const i of this.hints.keys()) i.startsWith(t) && n.push(Number(i.slice(t.length)));
          return n.sort((i, r) => i - r);
        }
        forget({
          turnKey: e,
          stepIndex: t
        }) {
          this.hints.delete(`${e}#${t}`);
        }
        forgetTurn(e) {
          const t = `${e}#`;
          for (const n of [...this.hints.keys()]) n.startsWith(t) && this.hints.delete(n);
        }
        record({
          turnKey: e,
          stepIndex: t,
          toolCallId: n
        }) {
          if (n.length === 0) return;
          const i = `${e}#${t}`;
          for (this.hints.delete(i), this.hints.set(i, n); this.hints.size > this.maxEntries;) {
            const r = this.hints.keys().next();
            if (r.done) break;
            this.hints.delete(r.value);
          }
        }
      };
    }
  });
function IQi(e, t) {
  const n = e.findIndex(r => r.bubbleId === t);
  if (n === -1) return [];
  const i = new Set();
  for (let r = n; r < e.length; r++) {
    const s = Woe(e[r].bubbleId);
    s !== void 0 && i.add(s);
  }
  return [...i];
}
function xQi(e, t) {
  for (const n of t) e?.forgetTurn(n);
}
function gc_(e, t, n) {
  for (const i of e?.stepIndicesOfTurn(t) ?? []) i >= n && e?.forget({
    turnKey: t,
    stepIndex: i
  });
}
var AQi = W({
  "staleTranscriptTurns.js"() {
    "use strict";

    I(), Vnt();
  }
});
function Nko(e, t, n) {
  return n.has(e) || t?.serverBubbleId !== void 0 && n.has(t.serverBubbleId);
}
function tgh(e, t) {
  if (t.size === 0) return {
    restore: () => {}
  };
  const n = new Map(),
    i = e.pendingClientFollowupBubbles;
  if (i !== void 0) {
    for (const [c, l] of [...i]) Nko(c, l, t) && (n.set(c, l), i.delete(c));
    i.size === 0 && delete e.pendingClientFollowupBubbles;
  }
  const r = new Set(),
    s = e.pendingClientFollowupBubbleIds;
  if (s !== void 0) {
    for (const c of [...s]) (Nko(c, void 0, t) || n.has(c)) && (r.add(c), s.delete(c));
    s.size === 0 && delete e.pendingClientFollowupBubbleIds;
  }
  const o = new Set(),
    a = e.optimisticSteerBubbleIds;
  if (a !== void 0) {
    for (const c of [...a]) (Nko(c, void 0, t) || n.has(c)) && (o.add(c), a.delete(c));
    a.size === 0 && delete e.optimisticSteerBubbleIds;
  }
  return {
    restore: () => {
      if (n.size > 0) {
        e.pendingClientFollowupBubbles ??= new Map();
        for (const [c, l] of n) e.pendingClientFollowupBubbles.has(c) || e.pendingClientFollowupBubbles.set(c, l);
      }
      if (r.size > 0) {
        e.pendingClientFollowupBubbleIds ??= new Set();
        for (const c of r) e.pendingClientFollowupBubbleIds.add(c);
      }
      if (o.size > 0) {
        e.optimisticSteerBubbleIds ??= new Set();
        for (const c of o) e.optimisticSteerBubbleIds.add(c);
      }
    }
  };
}
function qTe(e, t, n) {
  e.setData("queueItems", n), t !== void 0 && (t.queueGeneration = (t.queueGeneration ?? 0) + 1);
}
function fc_(e, t, n) {
  const i = new Set(t.map(s => s.id)),
    r = new Set(n.filter(s => !i.has(s.id)).map(s => s.id));
  r.size !== 0 && e.setData("queueItems", (e.data.queueItems ?? []).filter(s => !r.has(s.id)));
}
function ngh(e, t, n) {
  n.add(e.bubbleId), e.serverBubbleId !== void 0 && n.add(e.serverBubbleId), t !== void 0 && n.add(t);
}
function vc_(e, t, n) {
  const i = xl(e.data.fullConversationHeadersOnly),
    r = xl(e.data.conversationMap),
    s = i.findIndex(g => g.bubbleId === t || r[g.bubbleId]?.serverBubbleId === t);
  if (s === -1 || r[i[s].bubbleId]?.type !== kr.HUMAN) return;
  const a = [...i],
    c = new Set(),
    l = new Set([t]);
  for (let g = s; g < a.length; g++) {
    const f = a[g],
      v = r[f.bubbleId]?.serverBubbleId;
    ngh(f, v, l), g !== s && ngh(f, v, c);
  }
  const u = [];
  for (let g = s; g < a.length; g++) {
    const f = a[g].bubbleId,
      v = r[f];
    v !== void 0 && u.push([f, v]);
  }
  const h = n === void 0 ? void 0 : tgh(n, l),
    p = n === void 0 ? [] : [...(e.data.queueItems ?? [])];
  return bh(() => {
    e.setData("fullConversationHeadersOnly", a.slice(0, s));
    for (const [g] of u) e.setData("conversationMap", g, void 0);
    n !== void 0 && qTe(e, n, []);
  }), {
    discardedBubbleIds: [...c],
    removedTurnKeys: IQi(a, a[s].bubbleId),
    restore: () => {
      h?.restore(), bh(() => {
        e.setData("fullConversationHeadersOnly", a);
        for (const [g, f] of u) e.setData("conversationMap", g, f);
        if (p.length > 0) {
          const g = e.data.queueItems ?? [],
            f = new Set(g.map(v => v.id));
          qTe(e, n, [...p.filter(v => !f.has(v.id)), ...g]);
        }
      });
    }
  };
}
var _c_ = W({
  "cloudAgentClientFollowupRewind.js"() {
    "use strict";

    I(), Nu(), ti(), zy(), AQi();
  }
});
function WG(e) {
  return e.createdFromBackgroundAgent !== void 0 && e.createdFromBackgroundAgent.shouldStreamMessages !== !1;
}
function Oko(e, t) {
  const n = t !== void 0 ? t : e.fsPath;
  if (e.scheme === "vscode-remote") {
    if (e.authority.startsWith("ssh-remote+")) {
      const i = e.authority.slice(11);
      try {
        const r = JSON.parse(i);
        if (r.hostName) return `[${r.hostName}] ${n}`;
      } catch {}
      return `[SSH] ${n}`;
    }
    if (e.authority.startsWith("wsl+")) {
      const i = e.authority.slice(4);
      return i.length > 0 ? `[WSL: ${i}] ${n}` : `[WSL] ${n}`;
    }
  }
  return n;
}
function igh(e) {
  if (hp(e)) return Oko(e.uri);
  if (mk(e)) return Oko(e.configPath);
}
var Kw = W({
  "localAgentRepository.js"() {
    "use strict";

    I(), di(), Q8e(), Q8e();
  }
});
function bc_(e) {
  try {
    return new URL(`https://${e}`), !1;
  } catch {
    return ggh.test(e);
  }
}
function yc_(e) {
  try {
    return new URL(e);
  } catch {
    return;
  }
}
function Sc_({
  currentTransportUrl: e,
  candidateTransportUrl: t,
  preferCandidate: n = !1
}) {
  return t.length === 0 ? e : e.length === 0 ? t : qhe({
    orderedRepoUrls: [e, t],
    preferredTransportUrls: n ? [t] : []
  })[0]?.transportUrl ?? e;
}
function rgh(e) {
  const t = e.trim(),
    n = a0(t),
    i = Doe(t);
  if (n.length === 0 || i.length === 0) return;
  const r = yc_(i),
    s = n.indexOf("/"),
    o = mgh.test(t),
    a = pgh.test(t),
    c = !o && (a || bc_(t));
  return {
    identity: n,
    comparisonKey: BM(t) || n,
    pathname: r?.pathname ?? (s >= 0 ? n.slice(s) : ""),
    protocol: o && r?.protocol === "http:" ? "http:" : "https:",
    protocolStrength: o ? ugh : c ? hgh : dgh,
    port: c ? void 0 : r?.port || void 0
  };
}
function sgh({
  current: e,
  candidate: t,
  preferCandidatePort: n
}) {
  const i = t.protocolStrength > e.protocolStrength || t.protocolStrength === e.protocolStrength && t.protocol === "http:" && e.protocol === "https:",
    r = t.port !== void 0 && (e.port === void 0 || n),
    s = i ? t : e;
  return {
    ...e,
    identity: s.identity,
    pathname: s.pathname,
    protocol: s.protocol,
    protocolStrength: s.protocolStrength,
    port: r ? t.port : e.port
  };
}
function qhe({
  orderedRepoUrls: e,
  preferredTransportUrls: t = []
}) {
  const n = new Map();
  for (const i of e) {
    const r = rgh(i);
    if (r === void 0) continue;
    const s = n.get(r.comparisonKey);
    n.set(r.comparisonKey, s === void 0 ? r : sgh({
      current: s,
      candidate: r,
      preferCandidatePort: !1
    }));
  }
  for (const i of t) {
    const r = rgh(i);
    if (r === void 0) continue;
    const s = n.get(r.comparisonKey);
    s !== void 0 && n.set(r.comparisonKey, sgh({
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
function Sqt(e, t = {}) {
  const n = t.githubNodeId?.trim();
  return n ? `${Wko}${n}` : `${$Bn}${BM(e)}`;
}
function kc_(e) {
  const t = e[0];
  if (t !== void 0) return Fko(e) ? agh(e) : Sqt(t);
}
function ogh(e) {
  const t = kc_(e.repoUrls),
    n = e.fallbackCloudTargetKey?.trim() || void 0;
  return n === void 0 ? t : t === void 0 || n === t || n.startsWith(Wko) ? n : !Fko(e.repoUrls) && Tc_(n) ? t : n.startsWith($Bn) ? e.repoUrls.some(r => Sqt(r) === n) ? n : t : n;
}
function wc_(e) {
  return `${RQi}:${e.trim()}`;
}
function Cc_(e) {
  return `${MQi}:${e.trim()}`;
}
function UBn(e) {
  if ((e.repoUrls ?? []).map(r => a0(r)).filter(r => r.length > 0).length > 0) return !0;
  const n = e.id?.trim() ?? "",
    i = e.cloudTargetKey?.trim() ?? "";
  return i.startsWith($Bn) || i.startsWith(`${Hko}:`) || i.startsWith(`${cgh}:`) ? !0 : n.startsWith(`${MQi}:`) || n.startsWith(`${RQi}:`) || n === qnt || i.startsWith(`${MQi}:`) || i.startsWith(`${RQi}:`) || i === qnt ? !1 : n.length > 0 && Doe(n).length > 0;
}
function Fko(e) {
  return Bjt(e).size > 1;
}
function agh(e) {
  const t = [...Bjt(e)].sort();
  return `${Hko}:${t.join("|")}`;
}
function Tc_(e) {
  return e.startsWith("personal:") || e.startsWith("team:");
}
function Bko(e) {
  switch (e.type) {
    case "gitRepo":
      return Sqt(e.url);
    case "personal":
      return `${e.type}:${e.id.toString()}`;
    default:
      return e;
  }
}
function Uko(e) {
  const t = e?.trim();
  return t !== void 0 && t.length > 0 && !fgh.test(t);
}
function $ko(e) {
  if (e.type === "gitRepo") return;
  const t = e.publicId?.trim();
  return Uko(t) ? t : void 0;
}
var Hko,
  cgh,
  RQi,
  MQi,
  qnt,
  lgh,
  ugh,
  dgh,
  hgh,
  pgh,
  mgh,
  ggh,
  $Bn,
  Wko,
  fgh,
  Wbe = W({
    "cloudTargetIdentity.js"() {
      "use strict";

      I(), Kw(), Hko = "dynamicMultiRepo", cgh = "logicalEnvironment", RQi = "privateWorkspace", MQi = "privateWorkerPool", qnt = "noRepoCloud", lgh = "Cloud", ugh = 2, dgh = 1, hgh = 0, pgh = /^[a-z][a-z0-9+.-]*:\/\//i, mgh = /^https?:\/\//i, ggh = /^(?:[^@/\s]+@)?[^:/\s]+:.+$/, $Bn = "gitRepo:", Wko = `${$Bn}githubNode:`, fgh = /^\d+$/;
    }
  });
function vgh(e) {
  return e.cloudSource === Rc.MAIN_BOT;
}
var _gh,
  bgh = W({
    "mainBotHeader.js"() {
      "use strict";

      I(), Sc(), Rp(), _gh = `Agents cannot be added under ${Gwn}`;
    }
  });
function HBn(e, t) {
  return `${e}.${encodeURIComponent(t)}`;
}
function Ec_(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!(typeof t != "object" || t === null || !("v" in t) || t.v !== 1 || !("owner" in t) || typeof t.owner != "string" || !("payload" in t) || typeof t.payload != "string")) return {
    v: 1,
    owner: t.owner,
    payload: t.payload
  };
}
function WBn(e, t, n, i, r) {
  if (i === void 0) return;
  const s = HBn(t, i),
    o = e.get(s, n);
  if (o !== void 0) return o;
  const a = e.get(t, n);
  if (a === void 0) return;
  const c = Ec_(a);
  if (c !== void 0) {
    if (c.owner !== i) {
      e.remove(t, n);
      return;
    }
    return e.store(s, c.payload, n, 1), e.remove(t, n), c.payload;
  }
  if (r !== void 0 && r.matchingAuthId === i) return e.store(s, a, n, 1), e.remove(t, n), a;
  e.remove(t, n);
}
function DQi(e, t, n, i, r, s) {
  r !== void 0 && e.store(HBn(t, r), s, n, i);
}
function PQi(e, t, n, i) {
  i !== void 0 && e.remove(HBn(t, i), n);
}
function ygh(e, t, n) {
  e.get(t, n) !== void 0 && e.remove(t, n);
}
var Sgh,
  kgh,
  Gko = W({
    "authSlottedStorage.js"() {
      "use strict";

      I(), Sgh = "cloudAgentRepository.agents", kgh = "glass.lastSignedInAuthId";
    }
  });
function Ic_(e, t) {
  if (t === void 0) return {
    agent: e,
    dropPending: !1
  };
  if ((e.repoUrls?.length ?? (e.repoUrl !== void 0 && e.repoUrl !== "" ? 1 : 0)) > 1) return {
    agent: e,
    dropPending: !0
  };
  const i = e.repoUrls?.[0] ?? e.repoUrl;
  return i !== void 0 && i !== "" && BM(i) === BM(t.identityRepoUrl) ? {
    agent: e,
    dropPending: !0
  } : {
    agent: {
      ...e,
      repoUrl: t.identityRepoUrl,
      repoUrls: [t.identityRepoUrl],
      transportRepoUrls: [t.transportRepoUrl],
      cloudTargetKey: Sqt(t.identityRepoUrl)
    },
    dropPending: !1
  };
}
var xc_ = W({
  "pendingPublishedRepoUrl.js"() {
    "use strict";

    I(), Il(), Wbe();
  }
});
function Ac_(e, t) {
  if (t === void 0) return {
    agent: e,
    dropPending: !1
  };
  const n = e.lastMessageActivityAtMs;
  return n !== void 0 && n > t.heldThroughActivityAtMs ? {
    agent: e,
    dropPending: !0
  } : e.isUnread === t.isUnread ? {
    agent: e,
    dropPending: !1
  } : {
    agent: {
      ...e,
      isUnread: t.isUnread
    },
    dropPending: !1
  };
}
function Rc_(e, t, n, i) {
  if (e.get(t)?.generation === n) {
    if (i === void 0) {
      e.delete(t);
      return;
    }
    e.set(t, i);
  }
}
var Mc_ = W({
  "pendingReadOverride.js"() {
    "use strict";

    I();
  }
});
function Dc_(e) {
  return `Failed to upload ${e}`;
}
function GBn() {
  const e = new Map();
  let t = !0,
    n;
  const i = s => `${s.uploadId}\0${s.s3UploadId ?? ""}`,
    r = async (s, o) => {
      e.delete(i(o)) && (await Qa_({
        transport: s,
        uploadId: o.uploadId,
        s3UploadId: o.s3UploadId
      }));
    };
  return {
    track(s, o) {
      !t || o.uploadId.length === 0 || e.set(i(o), {
        transport: s,
        upload: o
      });
    },
    abort: r,
    abortAll() {
      if (n !== void 0) return n;
      t = !1;
      const s = [...e.values()];
      return n = (async () => {
        for (const {
          transport: o,
          upload: a
        } of s) await r(o, a);
      })(), n;
    },
    disarm() {
      t = !1, e.clear();
    }
  };
}
function wgh(e) {
  return e?.cleanup ?? GBn();
}
async function Pc_(e) {
  await e.abortAll();
}
async function Lc_(e) {
  const t = e.upload,
    n = t?.enabled === !0 ? t.transport : void 0,
    i = [],
    r = wgh(t);
  try {
    for (const s of e.files) {
      const o = zn(),
        a = s.type || "application/octet-stream";
      if (n === void 0 || s.size === 0) {
        i.push(new xGt({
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
        const c = await Omh({
          file: s,
          filename: s.name,
          mimeType: a,
          transport: n,
          teamId: t?.teamId,
          signal: t?.signal,
          putPart: t?.putPart,
          onStaged: l => {
            r.track(n, l);
          }
        });
        i.push(new xGt({
          uuid: o,
          filename: s.name,
          mimeType: a,
          dataOrBlobId: {
            case: "promptUploadRef",
            value: new QNn({
              uploadId: c.uploadId
            })
          }
        }));
      } catch (c) {
        throw new MBn(Dc_(s.name), {
          filename: s.name,
          cause: c
        });
      }
    }
  } catch (s) {
    throw n !== void 0 && (await Pc_(r)), s;
  }
  return i;
}
async function Nc_(e) {
  const t = e.upload,
    n = t?.enabled === !0 ? t.transport : void 0,
    i = [],
    r = wgh(t);
  for (const s of e.files) {
    const o = zn(),
      a = s.type || "image/png",
      c = new Uint8Array(await s.arrayBuffer());
    if (n !== void 0 && c.length > 0) {
      let l;
      try {
        const u = await Omh({
          file: new Blob([c], {
            type: a
          }),
          filename: s.name,
          mimeType: a,
          transport: n,
          teamId: t?.teamId,
          signal: t?.signal,
          putPart: t?.putPart,
          onStaged: h => {
            l = h, r.track(n, h);
          }
        });
        i.push(new Pwt({
          uuid: o,
          mimeType: a,
          dataOrBlobId: {
            case: "promptUploadRef",
            value: new QNn({
              uploadId: u.uploadId
            })
          }
        }));
        continue;
      } catch {
        if (t?.signal?.aborted === !0) throw await r.abortAll(), t.signal.reason;
        l !== void 0 && (await r.abort(n, l));
      }
    }
    i.push(new Pwt({
      uuid: o,
      mimeType: a,
      dataOrBlobId: {
        case: "data",
        value: c
      }
    }));
  }
  return i;
}
var Oc_ = W({
  "cloudAgentPromptUpload.js"() {
    "use strict";

    I(), $mh(), eo(), PG();
  }
});
function LQi(e) {
  return e || Cgh;
}
var Cgh,
  NQi = W({
    "chatExportName.js"() {
      "use strict";

      I(), Cgh = "Untitled Chat";
    }
  });
import { jsx as kqt, jsxs as jko } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fc_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Bc_(e) {
  return `The preview at ${e} is not responding \u2014 restart the dev server so the preview works again.`;
}
function Vko(e) {
  const t = Tgh(e);
  if (t === void 0) return !1;
  const {
    hostname: n
  } = new URL(t.href);
  return Egh.has(n) || n.endsWith(".localhost");
}
function Tgh(e) {
  if (e === void 0) return;
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return;
  const n = t.pathname === "/" ? "" : t.pathname;
  return {
    href: t.toString(),
    display: `${t.host}${n}`
  };
}
function Uc_(e) {
  const t = Fc_(23),
    {
      url: n,
      title: i,
      description: r,
      thumbnail: s,
      onOpen: o,
      status: a,
      onStart: c
    } = e,
    l = a === void 0 ? "unknown" : a;
  let u;
  t[0] !== n ? (u = Tgh(n), t[0] = n, t[1] = u) : u = t[1];
  const h = u;
  if (h === void 0) return null;
  const p = r ?? (i !== void 0 ? h.display : void 0),
    g = l === "offline" && c !== void 0,
    f = g ? c : o;
  let v;
  t[2] !== s ? (v = s ?? kqt(ki, {
    "aria-hidden": !0,
    name: "globe"
  }), t[2] = s, t[3] = v) : v = t[3];
  let b;
  t[4] !== v ? (b = kqt(Qu.Media, {
    rootStyle: OQi.media,
    children: v
  }), t[4] = v, t[5] = b) : b = t[5];
  const y = i ?? h.display;
  let w;
  t[6] !== y ? (w = kqt(Qu.HeaderTitle, {
    tone: "primary",
    children: y
  }), t[6] = y, t[7] = w) : w = t[7];
  let E;
  t[8] !== p ? (E = p !== void 0 ? kqt(Qu.HeaderDescription, {
    children: p
  }) : null, t[8] = p, t[9] = E) : E = t[9];
  let x;
  t[10] !== w || t[11] !== E ? (x = jko(Qu.HeaderContent, {
    children: [w, E]
  }), t[10] = w, t[11] = E, t[12] = x) : x = t[12];
  let A;
  t[13] !== f || t[14] !== h || t[15] !== g ? (A = f !== void 0 ? kqt(Qu.HeaderTrailing, {
    children: kqt(Sr, {
      onClick: () => f(h.href),
      rounded: !0,
      size: "md",
      variant: "secondary",
      children: g ? "Start" : "Preview"
    })
  }) : null, t[13] = f, t[14] = h, t[15] = g, t[16] = A) : A = t[16];
  let M;
  t[17] !== x || t[18] !== A ? (M = jko(Qu.Header, {
    variant: "flat",
    rootStyle: OQi.headerInRow,
    children: [x, A]
  }), t[17] = x, t[18] = A, t[19] = M) : M = t[19];
  let D;
  return t[20] !== M || t[21] !== b ? (D = jko(Qu.Root, {
    layout: "row",
    outdent: !1,
    rootStyle: OQi.root,
    dataTestId: "artifact-preview-card",
    children: [b, M]
  }), t[20] = M, t[21] = b, t[22] = D) : D = t[22], D;
}
var OQi,
  Egh,
  $c_ = W({
    "ArtifactPreviewCard.js"() {
      "use strict";

      I(), mi(), OQi = {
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
      }, Egh = new Set(["localhost", "127.0.0.1", "0.0.0.0", "::1", "[::1]"]);
    }
  });
function Hc_() {
  if (Igh) return wqt;
  Igh = 1, Object.defineProperty(wqt, "__esModule", {
    value: !0
  }), wqt.styleq = void 0;
  var e = new WeakMap(),
    t = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var l = [], u = "", h = null, p = "", g = s ? null : e, f = new Array(arguments.length), v = 0; v < arguments.length; v++) f[v] = arguments[v];
      for (; f.length > 0;) {
        var b = f.pop();
        if (!(b == null || b === !1)) {
          if (Array.isArray(b)) {
            for (var y = 0; y < b.length; y++) f.push(b[y]);
            continue;
          }
          var w = a != null ? a(b) : b;
          if (w.$$css != null) {
            var E = "";
            if (g != null && g.has(w)) {
              var x = g.get(w);
              x != null && (E = x[0], p = x[2], l.push.apply(l, x[1]), g = x[3]);
            } else {
              var A = [];
              for (var M in w) {
                var D = w[M];
                if (M === t) {
                  var L = w[M];
                  L !== !0 && (p = p ? L + "; " + p : L);
                  continue;
                }
                typeof D == "string" || D === null ? l.includes(M) || (l.push(M), g != null && A.push(M), typeof D == "string" && (E += E ? " " + D : D)) : console.error("styleq: ".concat(M, " typeof ").concat(String(D), ' is not "string" or "null".'));
              }
              if (g != null) {
                var O = new WeakMap();
                g.set(w, [E, A, p, O]), g = O;
              }
            }
            E && (u = u ? E + " " + u : E);
          } else if (o) h == null && (h = {}), h = Object.assign({}, w, h);else {
            var F = null;
            for (var H in w) {
              var B = w[H];
              B !== void 0 && (l.includes(H) || (B != null && (h == null && (h = {}), F == null && (F = {}), F[H] = B), l.push(H), g = null));
            }
            F != null && (h = Object.assign(F, h));
          }
        }
      }
      var G = [u, h, p];
      return G;
    };
  }
  var i = wqt.styleq = n();
  return i.factory = n, wqt;
}
function dc(...e) {
  const [t, n, i] = xgh.styleq(e),
    r = {};
  return t != null && t !== "" && (r.className = t), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var wqt,
  Igh,
  xgh,
  mB = W({
    "stylex.js"() {
      I(), wqt = {}, xgh = Hc_();
    }
  });
function i9({
  rootClass: e,
  stylexStyles: t,
  markerClass: n,
  style: i
}) {
  const r = dc(t);
  return {
    className: ri(e, r.className, n),
    style: {
      ...r.style,
      ...i
    }
  };
}
var Agh = W({
  "artifact-dom-attrs.js"() {
    "use strict";

    I(), mi(), mB();
  }
});
function Wc_(e) {
  return e.startsWith(Cqt) ? e.slice(Cqt.length) : e;
}
function Rgh(e) {
  const t = e.lastIndexOf(".");
  return t === -1 ? "" : e.substring(t).toLowerCase();
}
function Mgh(e) {
  return Fgh.has(Rgh(e));
}
function Gc_(e) {
  return Bgh.has(Rgh(e));
}
function Dgh(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function jc_(e) {
  return (e.split("/").pop() ?? "artifact image").replace(/\.[^.]+$/, "");
}
function Vc_(e) {
  const t = new Set();
  for (qko.lastIndex = 0;;) {
    const n = qko.exec(e);
    if (n === null) break;
    const i = n[2];
    i.startsWith(Cqt) && t.add(i);
  }
  for (Kko.lastIndex = 0;;) {
    const n = Kko.exec(e);
    if (n === null) break;
    const i = n[1].trim();
    i.startsWith(Cqt) && t.add(i);
  }
  return t;
}
function qc_(e) {
  const t = Vc_(e),
    n = [],
    i = new Set();
  for (Yko.lastIndex = 0;;) {
    const r = Yko.exec(e);
    if (r === null) break;
    const s = r[1].trim();
    !s.startsWith(Cqt) || !Mgh(s) && !Gc_(s) || t.has(s) || i.has(s) || (i.add(s), n.push(s));
  }
  return n;
}
function zc_(e) {
  return Lgh.test(e) ? e.replace(Pgh, (t, n, i) => `<${n}${i}></${n}>`) : e;
}
function Kc_(e) {
  const t = Ggh.exec(e);
  if (t === null) return;
  const [, n, i] = t;
  if (!(n.startsWith("`") && i.includes("`"))) return {
    marker: n[0],
    length: n.length
  };
}
function Yc_(e, t) {
  const n = e.trim();
  return n.length >= t.length && n === t.marker.repeat(n.length);
}
function Xc_(e) {
  if (!Ugh.test(e)) return e;
  const t = e.split(`
`),
    n = [];
  let i, r;
  for (let s = 0; s < t.length; s += 1) {
    const o = t[s];
    if (n.push(o), i !== void 0) {
      Yc_(o, i) && (i = void 0);
      continue;
    }
    let a = !1;
    if (r !== void 0) a = r.test(o), a && (r = void 0);else {
      if (i = Kc_(o), i !== void 0) continue;
      const l = $gh.exec(o);
      if (l !== null) {
        const [, u, h] = l,
          p = Wgh.get(h.toLowerCase());
        a = u === "/" || Hgh.test(o) || p?.test(o) === !0, a || (r = p);
      }
    }
    const c = t[s + 1];
    a && c !== void 0 && c.trim() !== "" && n.push("");
  }
  return n.join(`
`);
}
function Zc_(e) {
  const t = zc_(e),
    n = qc_(t);
  if (n.length === 0) return t;
  const i = n.map(s => {
    const o = Dgh(s);
    if (Mgh(s)) {
      const a = Dgh(jc_(s));
      return `<img src="${o}" alt="${a}" />`;
    }
    return `<video src="${o}" controls></video>`;
  });
  if (t.length === 0) return i.join(`
`);
  const r = t.endsWith(`
`) ? `
` : `

`;
  return `${t}${r}${i.join(`
`)}`;
}
function Qc_(e) {
  return e.startsWith("/") && !e.startsWith("//");
}
function Jc_(e) {
  const t = e.split(`
`),
    n = [];
  let i = [],
    r = [];
  const s = () => {
    i.length > 1 ? (n.push('<div class="artifact-image-grid">'), n.push(...i), n.push("</div>")) : i.length === 1 && n.push(i[0]), i = [], n.push(...r), r = [];
  };
  for (const o of t) {
    const a = o.trim();
    Xko.lastIndex = 0;
    const c = Xko.exec(a);
    c && Qc_(c[1]) && a === c[0] ? (r = [], i.push(o)) : a === "" && i.length > 0 ? r.push(o) : (s(), n.push(o));
  }
  return s(), n.join(`
`);
}
function el_(e) {
  return Jc_(Zc_(e));
}
var jBn,
  Cqt,
  qko,
  zko,
  Pgh,
  Lgh,
  Kko,
  Yko,
  Ngh,
  Ogh,
  Fgh,
  Bgh,
  FQi,
  Ugh,
  $gh,
  Hgh,
  Wgh,
  Ggh,
  Xko,
  Zko = W({
    "artifact-media-markdown.js"() {
      "use strict";

      I(), jBn = ["video", "audio", "shell", "diff", "textreference", "preview"];
      for (const e of jBn);
      Cqt = "/opt/cursor/artifacts/", qko = /<(img|video)\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi, zko = `(?:[^>"']|"[^"]*"|'[^']*')*?`, Pgh = new RegExp(`<(textreference|preview)\\b(${zko})\\s*/>`, "gi"), Lgh = /<(?:textreference|preview)/i, Kko = /!\[[^\]]*]\(([^)]+)\)/g, Yko = /`([^`\n]+)`/g, Ngh = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".svg", ".ico"], Ogh = [".mp4", ".mov", ".avi", ".webm", ".mkv", ".flv", ".wmv", ".m4v", ".3gp", ".ogv"], Fgh = new Set(Ngh), Bgh = new Set(Ogh), FQi = jBn.join("|"), Ugh = new RegExp(`<\\/?(?:${FQi})\\b`, "i"), $gh = new RegExp(`^\\s*<(\\/?)(${FQi})(?=[\\s/>]|$)`, "i"), Hgh = new RegExp(`^\\s*<(?:${FQi})${zko}\\s*\\/>`, "i"), Wgh = new Map(jBn.map(e => [e, new RegExp(`<\\/${e}\\s*>`, "i")])), Ggh = /^\s*(`{3,}|~{3,})(.*)$/, Xko = /<img\s+[^>]*src=["']([^"']+)["'][^>]*\/?>/gi;
    }
  });
function Qko(e, t, n) {
  const i = e.split(`
`),
    r = i.length,
    s = t !== void 0 ? Math.max(0, t - 1) : 0,
    o = n !== void 0 ? Math.min(r, n) : r,
    a = i.slice(s, o),
    c = a.length === 0,
    l = c ? i : a,
    u = l.length > Jko;
  return {
    lines: l,
    displayStartLine: c ? 1 : s + 1,
    totalLines: r,
    isTruncated: u
  };
}
function jgh(e) {
  if (e == null || typeof e == "boolean") return;
  if (typeof e == "number") return Number.isFinite(e) && e >= 1 ? Math.floor(e) : void 0;
  const t = e.match(/\d+/);
  if (!t) return;
  const n = parseInt(t[0], 10);
  if (!(Number.isNaN(n) || n < 1)) return n;
}
var Jko,
  Vgh = W({
    "artifact-text-chunk-utils.js"() {
      "use strict";

      I(), Jko = 25;
    }
  });
import { jsx as MF, jsxs as Tqt, Fragment as tl_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ewo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qgh } from "./react-runtime/react/esm-index-production.js";
function nl_() {
  return wZ.root;
}
function il_() {
  return wZ.pendingPill;
}
function rl_() {
  return wZ.pendingInner;
}
function sl_() {
  return wZ.pendingLabel;
}
function ol_() {
  return wZ.loading;
}
function al_() {
  return wZ.error;
}
function cl_() {
  return wZ.codeWrap;
}
function ll_() {
  return wZ.codeRow;
}
function ul_() {
  return wZ.gutter;
}
function dl_() {
  return wZ.codeScroll;
}
function hl_() {
  return wZ.codeInner;
}
function pl_() {
  return wZ.line;
}
function ml_() {
  return wZ.expand;
}
function gl_(e) {
  return [wZ.expandIcon, e ? wZ.expandIconRotated : null];
}