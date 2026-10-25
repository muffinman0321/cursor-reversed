rta = re([C(0, Jd), C(1, Gn), C(2, Ed), C(3, ita)], rta);
function AIy(e) {
  switch (e) {
    case sDn.SYSTEM:
      return "system";
    case sDn.WORKSPACE:
      return "workspace";
    case sDn.UNSPECIFIED:
    default:
      return;
  }
}
function RIy(e, t) {
  const n = "[_convertSandboxPolicy]",
    i = AIy(e?.readBoundary);
  if (t.debug(`${n} input policy: ${JSON.stringify({
    type: e?.type,
    typeString: e?.type !== void 0 ? jUe[e.type] : void 0,
    networkAccess: e?.networkAccess,
    skipStatsigDefaults: e?.skipStatsigDefaults,
    additionalReadwritePaths: e?.additionalReadwritePaths,
    additionalReadonlyPaths: e?.additionalReadonlyPaths,
    hasIgnoreMapping: !!e?.ignoreMapping,
    debugOutputDir: e?.debugOutputDir,
    readBoundary: i,
    additionalReadPaths: e?.additionalReadPaths
  })}`), !e) {
    t.debug(`${n} No policy, returning undefined`);
    return;
  }
  let r;
  if (e.ignoreMapping) try {
    r = JSON.stringify(e.ignoreMapping);
  } catch (o) {
    t.warn("[MainThreadShellExec] Failed to serialize ignoreMapping:", o);
  }
  const s = {
    type: jUe[e.type],
    networkAccess: e.networkAccess,
    skipStatsigDefaults: e.skipStatsigDefaults,
    additionalReadwritePaths: e.additionalReadwritePaths ?? [],
    additionalReadonlyPaths: e.additionalReadonlyPaths ?? [],
    ignoreMappingJson: r,
    debugOutputDir: e.debugOutputDir,
    readBoundary: i,
    additionalReadPaths: i === "workspace" ? e.additionalReadPaths ?? [] : void 0
  };
  return t.debug(`${n} converted result: ${JSON.stringify(s)}`), s;
}
function MIy(e) {
  const t = /^(\d+)\.(\d+)/.exec(e);
  if (!t) return;
  const n = parseInt(t[1], 10),
    i = parseInt(t[2], 10);
  if (!(isNaN(n) || isNaN(i))) return [n, i];
}
un(RJt, rta, 0), I(), Sc(), Np(), Fo(), Lr(), Ct(), Ov(), we(), Qt(), dye(), Xn(), Vn(), ej(), Md(), Nu(), rl(), If(), Ty(), hz(), oYt(), jrr(), Vw(), y8(), J6n(), I(), Sc(), nt(), hm(), rl(), QXe(), we(), Ls(), Mn(), eh(), di(), Qt(), Nu(), Md(), If(), TD(), t_(), Na(), cB(), CC(), hi(), qm(), uu(), fv(), Lk(), ti(), Ov(), BSn(), lc(), bA(), Nc(), wi(), vR(), EC(), uBo(), Mit(), AQi(), sYt(), WI(), Tg(), XCt(), Tp(), yi(), eo(), sVt(), fm(), upe(), ine(), HNe(), DA(), Ks(), wo(), W2(), C4n(), oYt(), I(), Np(), gn(), we(), eo(), Mn(), nt(), Vn(), Tp(), _7e(), y8(), c0();
var DIy = vn("agentClientService"),
  xHp = vn("blobUploadService"),
  PIy = 100,
  LIy = 3,
  NIy = 2e3;
function OIy(e, t) {
  const n = [];
  for (let i = 0; i < e.length; i += t) n.push(e.slice(i, i + t));
  return n;
}
var sta = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._agentClientService = e, this._storageService = t, this._metricsService = n, this._composerLogService = i, this._queue = [], this._draining = !1, this._drainScheduler = this._register(new sc(() => this._drain(), NIy));
  }
  enqueue(e) {
    const t = OIy(e.blobIds, PIy),
      n = t.length,
      i = `fork-${zn()}`;
    for (let r = 0; r < t.length; r++) this._queue.push({
      conversationId: e.conversationId,
      forkRequestId: i,
      blobIds: t[r],
      chunkIndex: r,
      totalChunks: n,
      attempts: 0
    });
    this._draining || this._drainScheduler.schedule();
  }
  notifyClone(e) {
    this._agentClientService.notifyConversationClone(Vh(), {
      conversationId: e.conversationId,
      sourceConversationId: e.sourceConversationId,
      sourceRequestId: e.sourceRequestId
    }).catch(t => {
      this._composerLogService.error("[BlobUploadService] notifyConversationClone failed:", t);
    });
  }
  async _drain() {
    if (!this._draining) {
      this._draining = !0;
      try {
        for (; this._queue.length > 0;) {
          const e = this._queue.shift();
          await this._processJob(e);
        }
      } finally {
        this._draining = !1;
      }
    }
  }
  async _processJob(e) {
    const t = performance.now();
    try {
      const n = new AN(this._storageService, e.conversationId),
        i = Vh(),
        r = [];
      for (const s of e.blobIds) {
        const o = await n.getBlob(i, s);
        o && r.push(new wbo({
          id: s,
          value: o
        }));
      }
      r.length > 0 && (await this._agentClientService.uploadConversationBlobs(Vh(), {
        conversationId: e.conversationId,
        blobs: r,
        forkRequestId: e.forkRequestId,
        chunkIndex: e.chunkIndex,
        totalChunks: e.totalChunks
      }), this._metricsService.increment({
        stat: "composer.blobUpload.uploaded",
        tags: {
          success: "true"
        }
      }), this._metricsService.distribution({
        stat: "composer.blobUpload.uploadDuration",
        value: performance.now() - t
      }), this._metricsService.distribution({
        stat: "composer.blobUpload.blobCount",
        value: r.length
      }));
    } catch (n) {
      e.attempts++, e.attempts < LIy ? this._queue.push(e) : (this._composerLogService.error("[BlobUploadService] chunk upload failed:", n), this._metricsService.increment({
        stat: "composer.blobUpload.uploaded",
        tags: {
          success: "false"
        }
      }));
    }
  }
};
sta = re([C(0, DIy), C(1, _n), C(2, yp), C(3, gb)], sta), un(xHp, sta, 2), wF(), rnt(), Oit(), dTt(), p9(), c0();
var AHp = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  RHp = e => {
    throw TypeError(e);
  },
  YF = (e, t) => (n, i) => t(n, i, e),
  gWe = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && RHp("Object expected");
      var i, r;
      n && (i = t[AHp("asyncDispose")]), i === void 0 && (i = t[AHp("dispose")], n && (r = i)), typeof i != "function" && RHp("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  fWe = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  FIy = 5,
  $br = 2,
  BIy = 12,
  UIy = vn("composerPlanService"),
  MHp = new Set(),
  $Iy = 20;
function HIy(e, t, n) {
  if (MHp.has(e)) return;
  MHp.add(e);
  const i = t.slice(0, $Iy);
  Jm(new Error(`[composer] Cloned past ${t.length} message(s) with no stored body`), {
    tags: {
      client_error_type: "composer_orphaned_bubble_headers",
      force_upload: "forced"
    },
    extra: {
      composerId: e,
      orphanedBubbleIds: i.join(", "),
      orphanedBubbleIdsTruncated: t.length > i.length,
      orphanedCount: t.length,
      sourceBubbleCount: n
    }
  });
}
function DHp(e) {
  const t = e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-zA-Z0-9_])${t}([^a-zA-Z0-9_]|$)`, "i");
}
function PHp(e, t) {
  return DHp(t).test(e);
}
var WIy = new Map([["grok-voice", ["grok voice", "voice agent", "voice assistant", "voice mode", "text to speech", "text-to-speech", "speech to text", "speech-to-text", "speech to speech", "speech-to-speech", "read aloud", "transcription", "transcribe", "dictation", "voice", "tts", "stt", "sts"]]]),
  LHp = new WeakMap();
function GIy(e) {
  const t = LHp.get(e);
  if (t !== void 0) return t;
  const n = [];
  for (const i of e) {
    if (!qIy(i)) continue;
    const r = [],
      s = new Set(),
      o = [...(i.tags ?? []), ...(WIy.get(i.name.toLowerCase()) ?? [])];
    for (const a of o) {
      const c = a.trim();
      if (c.length < 2) continue;
      const l = c.toLowerCase();
      s.has(l) || (s.add(l), r.push({
        keyword: c,
        regex: DHp(c)
      }));
    }
    r.length > 0 && n.push({
      plugin: i,
      keywords: r
    });
  }
  return LHp.set(e, n), n;
}
var jIy = new Set(),
  NHp = new WeakMap();
function VIy(e) {
  if (!e || e.length === 0) return jIy;
  let t = NHp.get(e);
  return t === void 0 && (t = new Set(e.map(n => n.plugin.id)), NHp.set(e, t)), t;
}
function qIy(e) {
  return e.marketplace?.name === "cursor-public";
}
function zIy(e, t) {
  const n = t.trim();
  return n.length < 2 ? !1 : PHp(e.name, n) || PHp(e.identifier, n);
}
function KIy(e, t, n, i) {
  return {
    pluginId: e.id,
    pluginName: e.name,
    pluginDisplayName: e.displayName || e.name,
    pluginKeyword: t,
    pluginLogoUrl: xEi([e]),
    matchStart: n,
    matchEnd: i
  };
}
function YIy(e, t, n) {
  return n.length === 0 ? !1 : [t, e.name, e.displayName, ...(e.mcpServers ?? []).map(r => r.name)].some(r => n.some(s => zIy(s, r)));
}
function XIy(e, t, n, i = []) {
  const r = e.trim();
  if (r.length === 0 || t.length === 0) return [];
  const s = e.length - e.trimStart().length,
    o = [];
  for (const {
    plugin: c,
    keywords: l
  } of GIy(t)) {
    if (n.has(c.id)) continue;
    let u,
      h = -1;
    for (const {
      keyword: p,
      regex: g
    } of l) {
      const f = g.exec(r);
      if (!f) continue;
      const v = f[1]?.length ?? 0;
      u = p, h = s + f.index + v;
      break;
    }
    u !== void 0 && (YIy(c, u, i) || o.push(KIy(c, u, h, h + u.length)));
  }
  if (o.length === 0) return [];
  o.sort((c, l) => {
    if (l.pluginKeyword.length !== c.pluginKeyword.length) return l.pluginKeyword.length - c.pluginKeyword.length;
    const u = c.pluginDisplayName.localeCompare(l.pluginDisplayName);
    return u !== 0 ? u : c.pluginId.localeCompare(l.pluginId);
  });
  const a = [];
  for (const c of o) a.some(u => c.matchStart < u.matchEnd && c.matchEnd > u.matchStart) || a.push(c);
  return a;
}
function ZIy(e, t, n, i = []) {
  return XIy(e, t, n, i)[0];
}
function IIe(e) {
  return (e?.turns?.length ?? 0) > 0;
}
function OHp(e, t, n) {
  const i = n ? e.findIndex(s => s.bubbleId === n) : e.length,
    r = i === -1 ? e.length : i;
  for (let s = r - 1; s >= 0; s--) {
    const o = e[s];
    if (o?.type === kr.HUMAN && t[o.bubbleId]) return o.bubbleId;
  }
}
function FHp(e) {
  const t = e.sourceConversationMap ?? e.retainedConversationMap,
    n = OHp(e.retainedHeaders, e.retainedConversationMap);
  if (e.forkBubbleId) {
    const s = e.allHeaders.findIndex(o => o.bubbleId === e.forkBubbleId);
    if (s !== -1) {
      const o = e.allHeaders.slice(s + 1).find(c => c.type === kr.HUMAN),
        a = o ? t[o.bubbleId] : void 0;
      if (IIe(a?.conversationState)) return {
        conversationState: a.conversationState,
        latestRetainedHumanBubbleId: n,
        source: "exact-post-turn"
      };
    }
  }
  const i = e.retainedHeaders.at(-1)?.bubbleId,
    r = e.allHeaders.at(-1)?.bubbleId;
  if (i !== void 0 && i === r && IIe(e.topLevelConversationState)) return {
    conversationState: e.topLevelConversationState,
    latestRetainedHumanBubbleId: n,
    source: "top-level-tail"
  };
  if (n) {
    const s = e.retainedConversationMap[n];
    if (IIe(s?.conversationState)) return {
      conversationState: s.conversationState,
      latestRetainedHumanBubbleId: n,
      source: "latest-retained-human"
    };
  }
  return {
    conversationState: e.topLevelConversationState,
    latestRetainedHumanBubbleId: n,
    source: "top-level-fallback"
  };
}
function QIy(e) {
  if (IIe(e.topLevelConversationState)) return {
    conversationState: e.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !1
  };
  const t = e.conversationHeaders.findIndex(s => s.bubbleId === e.currentMessageId),
    n = t === -1 ? e.conversationHeaders.length : t;
  if (!e.conversationHeaders.slice(0, n).some(s => s.type === kr.AI)) return {
    conversationState: e.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !1
  };
  const r = OHp(e.conversationHeaders, e.conversationMap, e.currentMessageId);
  if (r) {
    const s = e.conversationMap[r]?.conversationState;
    if (IIe(s)) return {
      conversationState: s,
      recoveredFromBubbleId: r,
      hadTranscriptStateMismatch: !0
    };
  }
  return {
    conversationState: e.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !0
  };
}
function JIy(e, t) {
  if (!e?.length) return [];
  const n = [];
  for (const i of e) {
    const r = t.get(i) ?? i;
    n.includes(r) || n.push(r);
  }
  return n;
}
function exy(e, t) {
  e && (e.includes(t) || e.push(t));
}
function ota(e, t) {
  return Object.fromEntries(Object.entries(e).map(([n, i]) => [t.get(n) ?? n, i]));
}
function BHp(e, t) {
  if (e) {
    e.subagentStates && (e.subagentStates = ota(e.subagentStates, t)), e.subagentStateRefs && (e.subagentStateRefs = ota(e.subagentStateRefs, t)), e.subagentThreads && (e.subagentThreads = ota(e.subagentThreads, t));
    for (const n of Object.values(e.subagentRunsByParentToolCallId ?? {})) n.subagentId && (n.subagentId = t.get(n.subagentId) ?? n.subagentId);
  }
}
function txy(e, t) {
  for (const n of Object.values(e)) for (const i of Object.values(n)) i.fromSubagentCodeBlockInfo && (i.fromSubagentCodeBlockInfo.composerId = t.get(i.fromSubagentCodeBlockInfo.composerId) ?? i.fromSubagentCodeBlockInfo.composerId), i.chainedInfo?.composerId && (i.chainedInfo.composerId = t.get(i.chainedInfo.composerId) ?? i.chainedInfo.composerId);
}
function nxy(e, t) {
  if (!e) return !1;
  if (e.goalState) return !0;
  for (const n of Object.keys(e.subagentStates ?? {})) if (t.has(n)) return !0;
  for (const n of Object.keys(e.subagentStateRefs ?? {})) if (t.has(n)) return !0;
  for (const n of Object.keys(e.subagentThreads ?? {})) if (t.has(n)) return !0;
  for (const n of Object.values(e.subagentRunsByParentToolCallId ?? {})) if (n.subagentId && t.has(n.subagentId)) return !0;
  return !1;
}