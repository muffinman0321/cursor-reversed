function dR0(t, e) {
  const n = [];
  for (let i = 0; i < t.length; i += e) n.push(t.slice(i, i + e));
  return n;
}
var QAg,
  tNl,
  ZAg,
  JAg,
  eRg,
  zSs,
  tRg = L({
    "blobUploadService.js"() {
      "use strict";

      E(), Ef(), Xn(), Ve(), ta(), Un(), kt(), er(), rp(), XFe(), cG(), cI(), QAg = Qn("agentClientService"), tNl = Qn("blobUploadService"), ZAg = 100, JAg = 3, eRg = 2e3, zSs = class extends at {
        constructor(t, e, n, i) {
          super(), this._agentClientService = t, this._storageService = e, this._metricsService = n, this._composerLogService = i, this._queue = [], this._draining = !1, this._drainScheduler = this._register(new Wu(() => this._drain(), eRg));
        }
        enqueue(t) {
          const e = dR0(t.blobIds, ZAg),
            n = e.length,
            i = `fork-${xi()}`;
          for (let r = 0; r < e.length; r++) this._queue.push({
            conversationId: t.conversationId,
            forkRequestId: i,
            blobIds: e[r],
            chunkIndex: r,
            totalChunks: n,
            attempts: 0
          });
          this._draining || this._drainScheduler.schedule();
        }
        notifyClone(t) {
          this._agentClientService.notifyConversationClone(Yp(), {
            conversationId: t.conversationId,
            sourceConversationId: t.sourceConversationId,
            sourceRequestId: t.sourceRequestId
          }).catch(e => {
            this._composerLogService.error("[BlobUploadService] notifyConversationClone failed:", e);
          });
        }
        async _drain() {
          if (!this._draining) {
            this._draining = !0;
            try {
              for (; this._queue.length > 0;) {
                const t = this._queue.shift();
                await this._processJob(t);
              }
            } finally {
              this._draining = !1;
            }
          }
        }
        async _processJob(t) {
          const e = performance.now();
          try {
            const n = new UD(this._storageService, t.conversationId),
              i = Yp(),
              r = [];
            for (const s of t.blobIds) {
              const o = await n.getBlob(i, s);
              o && r.push(new rtl({
                id: s,
                value: o
              }));
            }
            r.length > 0 && (await this._agentClientService.uploadConversationBlobs(Yp(), {
              conversationId: t.conversationId,
              blobs: r,
              forkRequestId: t.forkRequestId,
              chunkIndex: t.chunkIndex,
              totalChunks: t.totalChunks
            }), this._metricsService.increment({
              stat: "composer.blobUpload.uploaded",
              tags: {
                success: "true"
              }
            }), this._metricsService.distribution({
              stat: "composer.blobUpload.uploadDuration",
              value: performance.now() - e
            }), this._metricsService.distribution({
              stat: "composer.blobUpload.blobCount",
              value: r.length
            }));
          } catch (n) {
            t.attempts++, t.attempts < JAg ? this._queue.push(t) : (this._composerLogService.error("[BlobUploadService] chunk upload failed:", n), this._metricsService.increment({
              stat: "composer.blobUpload.uploaded",
              tags: {
                success: "false"
              }
            }));
          }
        }
      }, zSs = Ae([F(0, QAg), F(1, yi), F(2, Mh), F(3, ES)], zSs), Cn(tNl, zSs, 2);
    }
  });
function hR0(t, e, n) {
  if (oNl.has(t)) return;
  oNl.add(t);
  const i = e.slice(0, gRg);
  mv(new Error(`[composer] Cloned past ${e.length} message(s) with no stored body`), {
    tags: {
      client_error_type: "composer_orphaned_bubble_headers",
      force_upload: "forced"
    },
    extra: {
      composerId: t,
      orphanedBubbleIds: i.join(", "),
      orphanedBubbleIdsTruncated: e.length > i.length,
      orphanedCount: e.length,
      sourceBubbleCount: n
    }
  });
}
function nRg(t) {
  const e = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-zA-Z0-9_])${e}([^a-zA-Z0-9_]|$)`, "i");
}
function iRg(t, e) {
  return nRg(e).test(t);
}
function pR0(t) {
  const e = aNl.get(t);
  if (e !== void 0) return e;
  const n = [];
  for (const i of t) {
    if (!rRg(i)) continue;
    const r = [],
      s = new Set(),
      o = [...(i.tags ?? []), ...(vRg.get(i.name.toLowerCase()) ?? [])];
    for (const a of o) {
      const l = a.trim();
      if (l.length < 2) continue;
      const c = l.toLowerCase();
      s.has(c) || (s.add(c), r.push({
        keyword: l,
        regex: nRg(l)
      }));
    }
    r.length > 0 && n.push({
      plugin: i,
      keywords: r
    });
  }
  return aNl.set(t, n), n;
}
function mR0(t) {
  if (!t || t.length === 0) return _Rg;
  let e = lNl.get(t);
  return e === void 0 && (e = new Set(t.map(n => n.plugin.id)), lNl.set(t, e)), e;
}
function rRg(t) {
  return t.marketplace?.name === "cursor-public";
}
function fR0(t, e) {
  const n = e.trim();
  return n.length < 2 ? !1 : iRg(t.name, n) || iRg(t.identifier, n);
}
function sRg(t, e, n, i) {
  return {
    pluginId: t.id,
    pluginName: t.name,
    pluginDisplayName: t.displayName || t.name,
    pluginKeyword: e,
    pluginLogoUrl: Dmn([t]),
    matchStart: n,
    matchEnd: i
  };
}
function oRg(t, e, n) {
  return n.length === 0 ? !1 : [e, t.name, t.displayName, ...(t.mcpServers ?? []).map(r => r.name)].some(r => n.some(s => fR0(s, r)));
}
function aRg(t, e, n, i = []) {
  const r = t.trim();
  if (r.length === 0 || e.length === 0) return [];
  const s = t.length - t.trimStart().length,
    o = [];
  for (const {
    plugin: l,
    keywords: c
  } of pR0(e)) {
    if (n.has(l.id)) continue;
    let u,
      d = -1;
    for (const {
      keyword: h,
      regex: p
    } of c) {
      const f = p.exec(r);
      if (!f) continue;
      const g = f[1]?.length ?? 0;
      u = h, d = s + f.index + g;
      break;
    }
    u !== void 0 && (oRg(l, u, i) || o.push(sRg(l, u, d, d + u.length)));
  }
  if (o.length === 0) return [];
  o.sort((l, c) => {
    if (c.pluginKeyword.length !== l.pluginKeyword.length) return c.pluginKeyword.length - l.pluginKeyword.length;
    const u = l.pluginDisplayName.localeCompare(c.pluginDisplayName);
    return u !== 0 ? u : l.pluginId.localeCompare(c.pluginId);
  });
  const a = [];
  for (const l of o) a.some(u => l.matchStart < u.matchEnd && l.matchEnd > u.matchStart) || a.push(l);
  return a;
}
function gR0(t, e, n, i = []) {
  return aRg(t, e, n, i)[0];
}
function vR0(t, e, n, i = []) {
  const r = lRg(t, e);
  if (!(!r || n.has(r.id) || oRg(r, r.name, i))) return sRg(r, r.name, 0, 0);
}
function lRg(t, e) {
  const n = t.trim().toLowerCase();
  if (n.length !== 0) return e.find(i => rRg(i) && i.name.toLowerCase() === n);
}
function nNl(t, e, n) {
  const i = lRg(t, e);
  if (!(!i || !n.has(i.id))) return {
    pluginId: i.id,
    pluginDisplayName: i.displayName || i.name,
    pluginLogoUrl: Dmn([i])
  };
}
function KMe(t) {
  return (t?.turns?.length ?? 0) > 0;
}
function cRg(t, e, n) {
  const i = n ? t.findIndex(s => s.bubbleId === n) : t.length,
    r = i === -1 ? t.length : i;
  for (let s = r - 1; s >= 0; s--) {
    const o = t[s];
    if (o?.type === qr.HUMAN && e[o.bubbleId]) return o.bubbleId;
  }
}
function uRg(t) {
  const e = t.sourceConversationMap ?? t.retainedConversationMap,
    n = cRg(t.retainedHeaders, t.retainedConversationMap);
  if (t.forkBubbleId) {
    const s = t.allHeaders.findIndex(o => o.bubbleId === t.forkBubbleId);
    if (s !== -1) {
      const o = t.allHeaders.slice(s + 1).find(l => l.type === qr.HUMAN),
        a = o ? e[o.bubbleId] : void 0;
      if (KMe(a?.conversationState)) return {
        conversationState: a.conversationState,
        latestRetainedHumanBubbleId: n,
        source: "exact-post-turn"
      };
    }
  }
  const i = t.retainedHeaders.at(-1)?.bubbleId,
    r = t.allHeaders.at(-1)?.bubbleId;
  if (i !== void 0 && i === r && KMe(t.topLevelConversationState)) return {
    conversationState: t.topLevelConversationState,
    latestRetainedHumanBubbleId: n,
    source: "top-level-tail"
  };
  if (n) {
    const s = t.retainedConversationMap[n];
    if (KMe(s?.conversationState)) return {
      conversationState: s.conversationState,
      latestRetainedHumanBubbleId: n,
      source: "latest-retained-human"
    };
  }
  return {
    conversationState: t.topLevelConversationState,
    latestRetainedHumanBubbleId: n,
    source: "top-level-fallback"
  };
}
function dRg(t) {
  if (KMe(t.topLevelConversationState)) return {
    conversationState: t.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !1
  };
  const e = t.conversationHeaders.findIndex(s => s.bubbleId === t.currentMessageId),
    n = e === -1 ? t.conversationHeaders.length : e;
  if (!t.conversationHeaders.slice(0, n).some(s => s.type === qr.AI)) return {
    conversationState: t.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !1
  };
  const r = cRg(t.conversationHeaders, t.conversationMap, t.currentMessageId);
  if (r) {
    const s = t.conversationMap[r]?.conversationState;
    if (KMe(s)) return {
      conversationState: s,
      recoveredFromBubbleId: r,
      hadTranscriptStateMismatch: !0
    };
  }
  return {
    conversationState: t.topLevelConversationState,
    recoveredFromBubbleId: void 0,
    hadTranscriptStateMismatch: !0
  };
}
function _R0(t, e) {
  if (!t?.length) return [];
  const n = [];
  for (const i of t) {
    const r = e.get(i) ?? i;
    n.includes(r) || n.push(r);
  }
  return n;
}
function bR0(t, e) {
  t && (t.includes(e) || t.push(e));
}
function iNl(t, e) {
  return Object.fromEntries(Object.entries(t).map(([n, i]) => [e.get(n) ?? n, i]));
}
function hRg(t, e) {
  if (t) {
    t.subagentStates && (t.subagentStates = iNl(t.subagentStates, e)), t.subagentStateRefs && (t.subagentStateRefs = iNl(t.subagentStateRefs, e)), t.subagentThreads && (t.subagentThreads = iNl(t.subagentThreads, e));
    for (const n of Object.values(t.subagentRunsByParentToolCallId ?? {})) n.subagentId && (n.subagentId = e.get(n.subagentId) ?? n.subagentId);
  }
}
function yR0(t, e) {
  for (const n of Object.values(t)) for (const i of Object.values(n)) i.fromSubagentCodeBlockInfo && (i.fromSubagentCodeBlockInfo.composerId = e.get(i.fromSubagentCodeBlockInfo.composerId) ?? i.fromSubagentCodeBlockInfo.composerId), i.chainedInfo?.composerId && (i.chainedInfo.composerId = e.get(i.chainedInfo.composerId) ?? i.chainedInfo.composerId);
}
function SR0(t, e) {
  if (!t) return !1;
  if (t.goalState) return !0;
  for (const n of Object.keys(t.subagentStates ?? {})) if (e.has(n)) return !0;
  for (const n of Object.keys(t.subagentStateRefs ?? {})) if (e.has(n)) return !0;
  for (const n of Object.keys(t.subagentThreads ?? {})) if (e.has(n)) return !0;
  for (const n of Object.values(t.subagentRunsByParentToolCallId ?? {})) if (n.subagentId && e.has(n.subagentId)) return !0;
  return !1;
}