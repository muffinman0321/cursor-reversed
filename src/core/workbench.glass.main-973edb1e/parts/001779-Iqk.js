async function Iqk(t, e, n, i) {
  let r;
  try {
    r = await gxi(e, t, n, {
      conversationParentAgentId: i
    });
  } catch (s) {
    if (s instanceof Error && s.message.includes("Unsupported tool type")) return;
    throw s;
  }
  return JAn({
    ...Q_(),
    codeBlocks: [],
    type: qr.AI,
    text: "",
    capabilityType: lo.TOOL_FORMER,
    toolFormerData: r,
    createdAt: ""
  });
}
var Uyf,
  hls,
  S$ = L({
    "populateConversationFromState.js"() {
      "use strict";

      E(), _a(), Su(), Ntt(), fW(), ju(), og(), Lu(), TE(), mp(), Ef(), Rt(), Vg(), v4e(), yWk(), Fbe(), rle(), KI(), ta(), Kg(), Ri(), mul(), ful(), _ul(), Uyf = "v2", hls = oti(`anysphere-populate-conversation-bubble:${Uyf}`, y_d);
    }
  });
async function xqk(t, e) {
  if (typeof t.resolve != "function") return !0;
  try {
    return (await t.resolve(Dc(e))).isDirectory;
  } catch {
    return !1;
  }
}
async function Cul(t) {
  const e = await xqk(t.fileService, t.fileUri),
    n = e ? js(Dc(t.fileUri), `.${Ta(t.fileUri)}.${xi()}.tmp`) : t.fileUri;
  try {
    if (await Aqk(t, n), e) {
      const i = t.fileService.getProvider(t.fileUri.scheme);
      if (!i) throw new Error(`No file system provider for chat export destination: ${t.fileUri.scheme}`);
      await i.rename(n, t.fileUri, {
        overwrite: !0
      });
    }
  } catch (i) {
    if (e) try {
      await t.fileService.del(n);
    } catch {}
    throw i;
  }
}
async function Aqk(t, e) {
  const n = jMo({
    highWaterMark: 8
  });
  let i,
    r = !1,
    s;
  const o = new Promise((d, h) => {
    s = h;
  });
  o.catch(() => {});
  const a = d => {
      i || (i = d), s?.(i);
    },
    l = t.fileService.writeFile(e, n).then(() => {
      r || a(new Error("Chat export destination closed before export completed"));
    }, d => {
      n.destroy(), a(pls(d));
    }),
    c = async d => {
      if (i) throw i;
      const h = d();
      try {
        const p = await Promise.race([h, o]);
        if (i) throw i;
        return p;
      } catch (p) {
        throw h.then(void 0, () => {}), i ?? pls(p);
      }
    },
    u = d => c(() => Promise.resolve(n.write(Ar.fromString(d))));
  try {
    const d = e2(Ar.wrap(t.conversationState.toBinary()));
    await u(`{
  "version": 1,
  "conversationState": ${JSON.stringify(d)},
  "blobs": {
`);
    const h = await c(() => fze(t.conversationState, t.blobStore)),
      p = Yp();
    let f = !1;
    for (const g of h) {
      const _ = await c(() => t.blobStore.getBlob(p, g)),
        b = e2(Ar.wrap(_));
      await u(`${f ? `,
` : ""}    ${JSON.stringify(av(g))}: ${JSON.stringify(b)}`), f = !0, await c(() => new Promise(y => Mde(y)));
    }
    if (await u(`
  },
  "name": ${JSON.stringify(t.name)},
  "exportedAt": ${Date.now()}
}
`), r = !0, n.end(), await l, i) throw i;
  } catch (d) {
    throw i || (n.error(pls(d)), n.end()), await l, d;
  }
}
async function jyf(t, e, n) {
  const i = await fze(t, e),
    r = Yp(),
    s = {};
  for (const o of i) {
    const a = await e.getBlob(r, o);
    s[av(o)] = e2(Ar.wrap(a));
  }
  return {
    version: 1,
    conversationState: e2(Ar.wrap(t.toBinary())),
    blobs: s,
    name: n,
    exportedAt: Date.now()
  };
}
var pls,
  Tul = L({
    "chatExportStreaming.js"() {
      "use strict";

      E(), TE(), Ef(), za(), Ri(), Rr(), ta(), S$(), mAn(), pls = t => t instanceof Error ? t : new Error(String(t));
    }
  }),
  oa,
  HCe,
  ul = L({
    "agentRepositoryServiceTypes.js"() {
      "use strict";

      E(), kt(), oa = gl("agentRepositoryService"), HCe = class extends Error {};
    }
  });
function y1(t) {
  return t.subagentParentId !== void 0 && t.subagentTypeName === tI;
}
var eRn = L({
  "sideChatHeader.js"() {
    "use strict";

    E(), _a();
  }
});
function qat(t) {
  return t === void 0 || t.length === 0;
}
function jf(t) {
  return t.source === "cloud" && qat(t.subagentParentId) && t.isProject?.value === !0;
}
function _xi(t) {
  return (t.source === "cloud" || t.source === "draft") && qat(t.subagentParentId) && t.isProject?.value === !0;
}
function mls(t) {
  return jf(t.header) || t.parentHeader !== void 0 && jf(t.parentHeader);
}
function bxi(t) {
  let e = t.parentAgentId?.trim();
  for (let n = 0; e && n < tRn; n++) {
    const i = t.getAgentHeader(e);
    if (i === void 0 || i.isArchived.value) return;
    if (t.isStop(e, i)) return e;
    e = i.subagentParentId?.trim();
  }
}
function Eul(t) {
  return !y1(t) && !t.isArchived.value;
}
function yxi(t) {
  if (!(!t.glassProjectsEnabled || !Eul(t.header))) return bxi({
    parentAgentId: t.parentAgentId,
    getAgentHeader: t.getAgentHeader,
    isStop: (e, n) => jf(n)
  });
}
function $yf(t) {
  if (Eul(t.header)) return bxi({
    parentAgentId: t.parentAgentId,
    getAgentHeader: t.getAgentHeader,
    isStop: (e, n) => qat(n.subagentParentId)
  });
}
function Rqk(t) {
  return Eul(t.header) ? bxi({
    parentAgentId: t.parentAgentId,
    getAgentHeader: t.getAgentHeader,
    isStop: (e, n) => e === t.rootAgentId || jf(n)
  }) === t.rootAgentId : !1;
}
var tRn,
  ZB = L({
    "projectAgentHeader.js"() {
      "use strict";

      E(), eRn(), tRn = 10;
    }
  });
function Pqk(t) {
  return !Number.isFinite(t) || t < 0 ? 0 : Math.min(t, zyf);
}
function Iul(t) {
  try {
    t();
  } catch {}
}
function Mqk(t, e) {
  const n = {
    outcome: e.outcome,
    match_kind: e.matchKind,
    surface: e.surface
  };
  Iul(() => {
    t.increment({
      stat: Wyf,
      tags: n
    }), t.distribution({
      stat: Hyf,
      value: Pqk(e.durationMs),
      tags: n
    });
  });
}
function Dqk(t, e) {
  Iul(() => {
    t.increment({
      stat: Gyf,
      tags: {
        reason: e.reason,
        match_kind: e.matchKind,
        surface: e.surface
      }
    });
  });
}
function Nqk(t, e) {
  Iul(() => {
    t.increment({
      stat: qyf,
      tags: {
        reason: e.reason,
        match_kind: e.matchKind,
        resolved: e.reason === "ok" ? "true" : "false"
      }
    });
  });
}
var Hyf,
  Wyf,
  Gyf,
  qyf,
  zyf,
  xul = L({
    "agentStoreCitationMetrics.js"() {
      "use strict";

      E(), Hyf = "composer.citation_open.duration_ms", Wyf = "composer.citation_open.outcome", Gyf = "composer.citation_open.not_offered", qyf = "composer.citation_open.resolve", zyf = 600 * 1e3;
    }
  });
async function Aul(t, e) {
  const n = await fls(t, vti, e);
  return n.kind === "settled" ? {
    kind: "settled",
    paths: n.value
  } : n;
}
async function fls(t, e, ...n) {
  const i = t.executeCommand(e, ...n).then(r => ({
    kind: "settled",
    value: r
  }), r => ({
    kind: "failed",
    error: r
  }));
  return (await Xd(i, Mul)) ?? {
    kind: "timed-out",
    afterMs: Mul
  };
}
async function Vyf(t, e, n = "self", i) {
  const {
      resume: r,
      isProjectStore: s,
      bounded: o,
      ...a
    } = i ?? {},
    l = {
      agentId: e,
      mount: n,
      ...a,
      ...(r === !0 ? {
        resume: !0
      } : {}),
      ...(s === !0 ? {
        isProjectStore: !0
      } : {})
    };
  try {
    let c;
    if (o === !0) {
      const h = await Aul(t, l);
      if (h.kind !== "settled") return {
        status: "unavailable",
        reason: h.kind === "timed-out" ? "probe-timed-out" : "probe-failed"
      };
      c = h.paths;
    } else c = await t.executeCommand(vti, l);
    if (c === void 0) return {
      status: "unavailable",
      reason: "probe-failed"
    };
    const u = c.scopes.find(h => h.scope === "agent");
    if (u !== void 0) return {
      status: "ready",
      path: u.path
    };
    const d = c.unavailableScopes?.find(h => h.scope === "agent");
    return d !== void 0 ? {
      status: "unavailable",
      reason: d.reason
    } : {
      status: "unavailable",
      reason: rNo(e.trim()) ? "not-provisioned" : "draft-agent"
    };
  } catch {
    return {
      status: "unavailable",
      reason: "probe-failed"
    };
  }
}
async function Sxi(t, e, n = "self", i) {
  const r = await Vyf(t, e, n, i);
  return r.status === "ready" ? r.path : void 0;
}
function nRn(t) {
  return hve(t) !== void 0;
}
function Kyf(t) {
  const e = hve(t);
  return e !== void 0 && !e.trailingSeparator && e.relativePath.length > 0;
}
function Rul(t) {
  return hve(t)?.kind ?? "unknown";
}
function Pul(t) {
  return t.split("/").some(e => e.length === 0 || e === "." || e === "..");
}
function Lqk(t, e) {
  if (e.scheme !== Mt.file) return;
  const n = hve(e.path);
  if (n === void 0 || n.kind !== "agent" || n.agentId === void 0 || n.storeRelativePath !== void 0 || n.trailingSeparator || n.relativePath.length === 0 || Pul(n.relativePath)) return;
  const i = Oqk(t);
  if (i === void 0 || i.kind !== "agent" || i.storeRelativePath !== void 0 || i.trailingSeparator || i.lineSuffix.length > 0 || i.relativePath.length === 0 || Pul(i.relativePath) || i.agentId !== void 0 && i.agentId !== n.agentId) return;
  let r = e.with({
    query: null,
    fragment: null
  });
  for (let o = n.relativePath.split("/").length; o > 0; o--) r = Dc(r);
  const s = js(r, i.relativePath);
  if (t2(s, r)) return {
    agentId: n.agentId,
    relativePath: i.relativePath,
    uri: s
  };
}
function Oqk(t) {
  if (t.startsWith(`${dve}/`) && !(t.includes("?") || t.includes("#"))) return hve(t);
}
async function Fqk(t, e, n, i) {
  const {
    path: r,
    ownerAgentId: s
  } = n;
  if (!O1r(r)) return {
    status: "not-store"
  };
  const o = hve(r);
  if (o === void 0) return {
    status: "unmapped",
    reason: "no-match"
  };
  if (o.trailingSeparator) return {
    status: "unmapped",
    reason: "directory"
  };
  if (o.relativePath.length === 0) return {
    status: "unmapped",
    reason: "store-root"
  };
  const a = o.storeRelativePath ?? o.relativePath,
    l = o.storeRelativePath !== void 0 ? o.storeSourceId : o.agentId ?? s;
  if (l === void 0) return {
    status: "unmapped",
    reason: "no-store-id"
  };
  if (Pul(a)) return {
    status: "unmapped",
    reason: "unsafe-segment"
  };
  const c = await Aul(t, {
    agentId: l,
    mount: "peer",
    ...(n.sync === !0 && o.kind === "agent" ? {
      syncAgentPath: a
    } : void 0),
    ...(i?.(l) === !0 ? {
      isProjectStore: !0
    } : void 0)
  });
  if (c.kind !== "settled") return {
    status: "unmapped",
    reason: c.kind === "timed-out" ? "harness-timeout" : "harness-failed"
  };
  const u = c.paths?.scopes.find(d => d.scope === o.kind);
  if (u === void 0) return {
    status: "unmapped",
    reason: "scope-missing"
  };
  try {
    return {
      status: "ready",
      uri: js(e.resolveRelativePath(u.path), a)
    };
  } catch {
    return {
      status: "unmapped",
      reason: "join-failed"
    };
  }
}
var Mul,
  kxi,
  gls,
  Bbe = L({
    "agentStoreScopePaths.js"() {
      "use strict";

      E(), _a(), Xn(), Yi(), Rr(), ds(), Un(), kt(), wr(), ul(), ZB(), rp(), xul(), Mul = 6e4, kxi = gl("agentStorePathResolutionService"), gls = class {
        constructor(t, e, n, i) {
          this.commandService = t, this.workspaceContextService = e, this.agentRepositoryService = n, this.metricsService = i;
        }
        async resolveFileUri(t) {
          const e = await Fqk(this.commandService, this.workspaceContextService, t, n => this.isProjectStore(n));
          return e.status !== "not-store" && Nqk(this.metricsService, {
            reason: e.status === "ready" ? "ok" : e.reason,
            matchKind: Rul(t.path)
          }), e;
        }
        isProjectStore(t) {
          const e = this.agentRepositoryService.getAgentHeader(t);
          if (e === void 0) return !1;
          const n = e.subagentParentId;
          return mls({
            header: e,
            parentHeader: n === void 0 || n.length === 0 ? void 0 : this.agentRepositoryService.getAgentHeader(n)
          });
        }
      }, gls = Ae([F(0, sr), F(1, kr), F(2, oa), F(3, Mh)], gls), Cn(kxi, gls, 2, 1);
    }
  });
function Yyf(t) {
  const e = t.trim();
  e.length > 0 && Oul.add(e);
}
function Xyf(t) {
  const e = t?.trim() ?? "";
  e.length > 0 && Ful.add(e);
}
function Dul(t) {
  const e = t.subagentParentId?.trim();
  if (!(e === void 0 || e.length === 0 || !(t.subagentTypeName === Oke || t.subagentTypeName === tI || t.source === "cloud"))) return Xyf(e), e;
}
function wxi(t, e) {
  const n = t?.trim() ?? "";
  if (n.length === 0) return;
  Xyf(n);
  const i = e(n);
  i !== void 0 && i.hasInteractiveChildInboxActivity !== !0 && i.stamp();
}
function Bqk(t) {
  if (Oul.has(t.composerId) || Ful.has(t.composerId) || t.hasInteractiveChildInboxActivity === !0 || (t.subagentComposerIds?.length ?? 0) > 0) return !0;
  const e = t.interactiveChildInboxLastPresentedKey?.trim();
  return e !== void 0 && e.length > 0;
}
function Uqk(t) {
  const e = t.subagentTypeName === Oke || t.subagentTypeName === tI,
    n = t.isTaskOrigin === !0 && t.currentTurnIsDirectUserEntered === !0 && t.parentComposerId !== void 0 && t.parentComposerId === t.owningProjectAgentId;
  return (e || n) && t.parentComposerId !== void 0 && t.parentComposerId.trim().length > 0 && !t.isSimulatedTurn && !t.isBestOfNTurn;
}
function jqk(t) {
  return !t.inboxGateEnabled || !Uqk(t) ? "none" : t.wakeEnabled && t.parentComposerId === t.owningProjectAgentId ? "background-task" : "file-inbox";
}
function $qk(t) {
  const e = t.turnId?.trim() || t.runId.trim(),
    n = `${V_d({
      parentId: t.parentComposerId,
      childId: t.childComposerId
    })}:${e}`,
    r = (t.status === "success" ? t.resultText : t.errorText)?.trim();
  return {
    conversationId: t.parentComposerId,
    id: t.runId,
    groupKey: n,
    source: "interactive-child",
    payload: {
      composerId: t.parentComposerId,
      taskId: n,
      kind: "subagent",
      status: t.status,
      title: t.title,
      ...(r !== void 0 && r.length > 0 ? {
        detail: r
      } : {}),
      reason: "task_finished",
      subagentId: t.childComposerId,
      ...(t.currentTurnIsDirectUserEntered ? {
        notificationContext: "user_driven_interactive_child"
      } : {})
    }
  };
}
function Hqk(t) {
  const e = V_d({
      parentId: t.parentComposerId,
      childId: t.childComposerId
    }),
    n = K_d({
      routeId: e,
      runId: t.runId,
      finishedAt: t.pathTimestamp ?? t.finishedAt
    }),
    i = t.resultText?.trim().slice(0, Bul),
    r = t.errorText?.trim().slice(0, Uul),
    s = {
      source: gti,
      childComposerId: t.childComposerId,
      runId: t.runId,
      routeId: e,
      status: t.status,
      finishedAt: t.finishedAt.toISOString(),
      ...(r !== void 0 && r.length > 0 ? {
        errorCode: r
      } : {}),
      ...(i !== void 0 && i.length > 0 ? {
        resultText: i
      } : {})
    };
  return {
    relPath: n,
    contents: `${JSON.stringify(s)}
`
  };
}
function Nul(t, e) {
  return st.joinPath(st.file(t), ...e.split("/"));
}
async function Wqk(t, e) {
  Yyf(e.turn.parentComposerId);
  const n = Hqk(e.turn);
  await t.writeFile(Nul(e.parentStoreFilesDir, n.relPath), Ar.fromString(n.contents));
}
async function Gqk(t, e) {
  Yyf(e.parentComposerId);
  const n = TJy({
      parentId: e.parentComposerId,
      childId: e.childBcId
    }),
    i = K_d({
      routeId: n,
      runId: e.runId,
      finishedAt: e.finishedAt
    }),
    s = e.detail?.trim()?.slice(0, e.status === "success" ? Bul : Uul),
    o = {
      source: gti,
      childBcId: e.childBcId,
      runId: e.runId,
      routeId: n,
      routeKind: "child_turn",
      status: e.status,
      finishedAt: e.finishedAt.toISOString(),
      ...(s !== void 0 && s.length > 0 ? e.status === "success" ? {
        resultText: s
      } : {
        errorCode: s
      } : {})
    };
  return await t.writeFile(Nul(e.parentStoreFilesDir, i), Ar.fromString(`${JSON.stringify(o)}
`)), i;
}
async function Qyf(t, e) {
  let n;
  try {
    n = (await t.resolve(Nul(e.parentStoreFilesDir, R9t.replace(/\/$/, "")))).children ?? [];
  } catch (s) {
    if (s instanceof Error && aM(s) === 1) return;
    throw s;
  }
  const i = n.filter(s => !s.isDirectory).map(s => `${R9t}${s.name}`).filter(s => IJy(s.slice(R9t.length)) || Y_d(s)).filter(s => e.cursor === void 0 || s > e.cursor).sort(),
    r = i[i.length - 1];
  if (r !== void 0) return {
    entryRelPaths: i,
    maxKey: r
  };
}
function qqk(t, e) {
  const n = t?.trim();
  return e === void 0 || e.length === 0 ? t : n !== void 0 && n.length > 0 ? `${n}

${e}` : e;
}
function zqk(t, e) {
  return t === void 0 || t < e ? e : void 0;
}
var Lul,
  Oul,
  Ful,
  Bul,
  Uul,
  Cxi = L({
    "interactiveChildInbox.js"() {
      "use strict";

      E(), _a(), za(), Sn(), fs(), Lul = "local_interactive_child_inbox", Oul = new Set(), Ful = new Set(), Bul = 2e3, Uul = 500;
    }
  }),
  k4e,
  Zyf,
  gze = L({
    "cloudMcpOAuthLoopbackService.js"() {
      "use strict";

      E(), Ri(), kt(), Un(), k4e = Qn("cloudMcpOAuthLoopbackService"), Zyf = class {
        isEnabled() {
          return !1;
        }
        async arm(t) {
          return {
            kind: "unavailable",
            reason: "unsupported"
          };
        }
        async waitForCallback(t) {
          return {
            kind: "failed",
            reason: "unsupported"
          };
        }
        async cancel(t) {}
      }, Lpn || Cn(k4e, Zyf, 1);
    }
  }),
  _ie,
  Jyf,
  vls,
  Wpe = L({
    "workspaceConnectionService.js"() {
      "use strict";

      E(), kt(), _ie = Qn("workspaceConnectionService"), Jyf = class {
        getRepairCapability(t) {
          return {
            type: "unsupported"
          };
        }
        canCancelConnecting(t) {
          return !1;
        }
        canCancelTransportReconnect(t) {
          return !1;
        }
        getAutomaticResolverRetryRepairThreshold(t) {}
        requiresTransportReadiness(t) {
          return !1;
        }
        isTransportReconcileEnabled(t) {
          return !1;
        }
        shouldDeferInitialConnection(t) {
          return !1;
        }
      }, vls = Qn("workspaceConnectionRepairPolicy");
    }
  });
function jul() {
  return Array.from($ul).sort((t, e) => t - e);
}
function iRn(t) {
  return t?.cloudSource === Ll.MAIN_BOT;
}
function Vqk(t) {
  const e = new Set(t),
    n = new Set();
  for (const i of e) {
    const r = t1f[i];
    if (r !== void 0) for (const s of r) $ul.has(s) && n.add(s);
  }
  return Array.from(n).sort((i, r) => i - r);
}
function Kqk(t) {
  const e = t.get(Txi, -1);
  if (e == null || e === "") return [];
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return [];
  }
  if (typeof n != "object" || n === null || !("filter" in n)) return [];
  const i = n.filter;
  if (typeof i != "object" || i === null || !("show" in i)) return [];
  const r = i.show;
  return Array.isArray(r) ? r.filter(s => typeof s == "string") : [];
}
function e1f(t) {
  return Vqk(Kqk(t));
}
var $ul,
  t1f,
  Txi,
  zat = L({
    "cloudAgentSourceVisibility.js"() {
      "use strict";

      E(), Hu(), $ul = new Set([Ll.AUTOMATIONS, Ll.GITHUB_CI_AUTOFIX, Ll.BUGBOT_AUTOFIX, Ll.GRAPHITE_FULL_SELF_DRIVING, Ll.FULL_SELF_DRIVING, Ll.QABOT_FRONTEND, Ll.AS_SUBAGENT_FROM_LOCAL, Ll.MAIN_BOT]), t1f = {
        "source:sdk": [Ll.SDK],
        "source:automations": [Ll.AUTOMATIONS],
        "source:api": [Ll.API],
        "source:bugbot_autofix": [Ll.GITHUB_CI_AUTOFIX, Ll.BUGBOT_AUTOFIX],
        "source:qabot_frontend": [Ll.QABOT_FRONTEND],
        "source:local": [Ll.LOCAL]
      }, Txi = "cursor/glassSidebarSettings";
    }
  });
function n1f(t, e) {
  return `${XVt}${e}${bls}${t}`;
}
function _ls(t) {
  if (!t.startsWith(XVt)) return;
  const e = t.indexOf(bls, XVt.length);
  if (e === -1) return;
  const n = t.slice(XVt.length, e),
    i = Number(n);
  if (!(!Number.isFinite(i) || String(i) !== n)) return {
    valueOffset: e + bls.length,
    expiresAt: i
  };
}
var XVt,
  bls,
  i1f = L({
    "cacheStorageEnvelope.js"() {
      "use strict";

      E(), XVt = "v2:", bls = `
`;
    }
  }),
  QVt,
  r1f,
  yls,
  Exi,
  s1f,
  o1f,
  a1f,
  l1f,
  Hul,
  Sls,
  kls,
  rRn = L({
    "cacheStorageService.js"() {
      "use strict";

      E(), Xn(), Ve(), Un(), US(), kt(), er(), i1f(), QVt = "agentData.cacheStorage.", r1f = 300 * 1e3, yls = "::", Exi = 1e6, s1f = [-1, 0, 1], o1f = [0, 1], a1f = 10080 * 60 * 1e3, l1f = '{"value":', Hul = ',"expiresAt":', Sls = Qn("cacheStorageService"), kls = class extends at {
        constructor(t, e) {
          super(), this._storageService = t, this._storageExpiryByScopedKey = new Map(), this._storageIndexHydrated = !1, this._defaultTtlMs = Math.max(1, Math.floor(e?.defaultTtlMs ?? a1f)), this._cleanupIntervalMs = Math.max(1, Math.floor(e?.cleanupIntervalMs ?? r1f)), this._now = e?.now ?? (() => Date.now()), this._cleanupScheduler = this._register(new Wu(() => this._runCleanupCycle(), this._cleanupIntervalMs)), this._cleanupScheduler.schedule();
          const n = this._register(new Pt());
          this._register(this._storageService.onDidChangeValue(-1, void 0, n)(i => this._onStorageValueChanged(i))), this._register(this._storageService.onDidChangeValue(0, void 0, n)(i => this._onStorageValueChanged(i))), this._register(this._storageService.onDidChangeValue(1, void 0, n)(i => this._onStorageValueChanged(i)));
        }
        get(t, e) {
          const n = this._toStorageKey(t),
            i = this._storageService.get(n, e);
          if (i === void 0) {
            this._untrackStorageEntry(e, n);
            return;
          }
          const r = this._parsePayload(i);
          if (!r || r.expiresAt <= this._now()) {
            this._storageService.remove(n, e), this._untrackStorageEntry(e, n);
            return;
          }
          return this._trackStorageEntry(e, n, r.expiresAt), r.value;
        }
        store(t, e, n, i, r = this._defaultTtlMs) {
          const s = Math.floor(r);
          if (!Number.isFinite(s) || s <= 0) {
            this.remove(t, n);
            return;
          }
          const o = this._toStorageKey(t);
          if (e.length > Exi) {
            this.remove(t, n);
            return;
          }
          const a = this._now(),
            l = this._storageService.get(o, n),
            c = l === void 0 ? void 0 : this._identicalV2StoredValueExpiry(l, e);
          if (c !== void 0 && c - a > s / 2 && this._storageService.keys(n, i).includes(o)) {
            this._trackStorageEntry(n, o, c);
            return;
          }
          const u = l === void 0 ? void 0 : this._identicalLegacyStoredValueExpiry(l, e);
          if (u !== void 0 && u - a > s / 2 && this._storageService.keys(n, i).includes(o)) {
            this._trackStorageEntry(n, o, u);
            return;
          }
          const d = a + s,
            h = n1f(e, d);
          if (h.length > Exi) {
            this.remove(t, n);
            return;
          }
          this._storageService.store(o, h, n, i), this._trackStorageEntry(n, o, d);
        }
        _identicalLegacyStoredValueExpiry(t, e) {
          const n = this._parsePayload(t);
          if (!(!n || n.value !== e)) return n.expiresAt;
        }
        _identicalV2StoredValueExpiry(t, e) {
          const n = _ls(t);
          if (!(n === void 0 || t.length !== n.valueOffset + e.length || !t.startsWith(e, n.valueOffset))) return n.expiresAt;
        }
        remove(t, e) {
          const n = this._toStorageKey(t);
          this._untrackStorageEntry(e, n), this._storageService.remove(n, e);
        }
        _runCleanupCycle() {
          this._evictExpiredInStorage(), this._cleanupScheduler.schedule();
        }
        _evictExpiredInStorage() {
          this._hydrateStorageIndex();
          const t = this._now(),
            e = [];
          for (const [n, i] of this._storageExpiryByScopedKey) i <= t && e.push(n);
          for (const n of e) {
            const {
              scope: i,
              storageKey: r
            } = this._fromScopedStorageKey(n);
            this._storageService.remove(r, i), this._storageExpiryByScopedKey.delete(n);
          }
        }
        _hydrateStorageIndex() {
          if (this._storageIndexHydrated) return;
          this._storageIndexHydrated = !0;
          const t = this._now();
          for (const e of s1f) for (const n of o1f) for (const i of this._storageService.keys(e, n)) {
            if (!i.startsWith(QVt)) continue;
            const r = this._storageService.get(i, e);
            if (r === void 0) {
              this._untrackStorageEntry(e, i);
              continue;
            }
            const s = this._parseExpiresAt(r);
            if (s === void 0 || s <= t) {
              this._storageService.remove(i, e), this._untrackStorageEntry(e, i);
              continue;
            }
            this._trackStorageEntry(e, i, s);
          }
        }
        _parsePayload(t) {
          if (t.length > Exi) return;
          const e = _ls(t);
          if (e !== void 0) return {
            value: t.slice(e.valueOffset),
            expiresAt: e.expiresAt
          };
          if (!t.startsWith(XVt)) try {
            const n = JSON.parse(t);
            return typeof n.value != "string" || typeof n.expiresAt != "number" || !Number.isFinite(n.expiresAt) ? void 0 : {
              value: n.value,
              expiresAt: n.expiresAt
            };
          } catch {
            return;
          }
        }
        _parseExpiresAt(t) {
          if (t.length > Exi) return;
          const e = _ls(t);
          if (e !== void 0) return e.expiresAt;
          if (!t.startsWith(XVt)) {
            if (t.startsWith(l1f) && t.endsWith("}")) {
              const n = t.lastIndexOf(Hul);
              if (n !== -1) {
                const i = Number(t.slice(n + Hul.length, -1));
                if (Number.isFinite(i)) return i;
              }
            }
            return this._parsePayload(t)?.expiresAt;
          }
        }
        _onStorageValueChanged(t) {
          if (!t.key.startsWith(QVt)) return;
          if (t.target === void 0) {
            this._untrackStorageEntry(t.scope, t.key);
            return;
          }
          const e = this._storageService.get(t.key, t.scope);
          if (e === void 0) {
            this._untrackStorageEntry(t.scope, t.key);
            return;
          }
          const n = this._parseExpiresAt(e);
          if (n === void 0 || n <= this._now()) {
            this._storageService.remove(t.key, t.scope), this._untrackStorageEntry(t.scope, t.key);
            return;
          }
          this._trackStorageEntry(t.scope, t.key, n);
        }
        _trackStorageEntry(t, e, n) {
          this._storageExpiryByScopedKey.set(this._toScopedStorageKey(t, e), n);
        }
        _untrackStorageEntry(t, e) {
          this._storageExpiryByScopedKey.delete(this._toScopedStorageKey(t, e));
        }
        _toStorageKey(t) {
          return `${QVt}${t}`;
        }
        _toScopedStorageKey(t, e) {
          return `${t}${yls}${e}`;
        }
        _fromScopedStorageKey(t) {
          const e = t.indexOf(yls);
          if (e === -1) throw new Error(`Invalid scoped storage key: ${t}`);
          const n = Number(t.slice(0, e)),
            i = t.slice(e + yls.length);
          return {
            scope: n,
            storageKey: i
          };
        }
      }, kls = Ae([F(0, yi)], kls), Cn(Sls, new qp(kls, [], !0));
    }
  });
function ZVt(t) {
  return {
    id: Yqk(t),
    uri: t
  };
}
function Yqk(t) {
  return sR(t.toString()).toString(16);
}
var JVt = L({
  "workspaces.js"() {
    "use strict";

    E(), yy();
  }
});
function Wul(t) {
  const e = t;
  return typeof e?.location?.id == "string" && typeof e.alignment == "number";
}
var zD,
  Gul,
  fL = L({
    "statusbar.js"() {
      "use strict";

      E(), kt(), zD = Qn("statusbarService"), Gul = {
        id: "statusBar.entry.showTooltip",
        title: ""
      };
    }
  });
function qul(t) {
  return t.includes("localhost") || t.includes("lclhst.build");
}
var wls,
  Cls = L({
    "backendUrl.js"() {
      "use strict";

      E(), Lt(), Vi(), wls = new pn("isLocalBackend", !1, D(12226, null));
    }
  });
function c1f(t) {
  return t !== void 0 && d1f.has(t);
}
function Xqk(t, e, ...n) {
  const i = e.get(Fv),
    r = i.getAuth0ClientId();
  switch (t) {
    case "prod":
      i.switchToProdServer();
      break;
    case "staging":
      i.switchToStagingServer();
      break;
    case "stagingLocalWebsite":
      i.switchToStagingServerLocalWebsite();
      break;
    case "local":
      i.switchToLocalExceptCppAndEmbeddingsServer();
      break;
    case "fullLocal":
      i.switchToLocalExceptCppServer();
      break;
    case "fullLocalincludingcpp":
      i.switchToFullLocalServer();
      break;
    case "localExceptEmbeddings":
      i.switchToLocalExceptEmbeddingsServer();
      break;
    case "devStagingEverything":
      i.switchToDevStagingServer();
      break;
    case "localStaging":
      i.switchToLocalExceptCppAndEmbeddingsServerStagingProd();
      break;
    default:
      {
        const s = t;
        throw new Error(`Invalid backend: ${s}`);
      }
  }
  i.reloginIfNeeded(r);
}
function Qqk() {
  return Object.values(zul).map(t => class extends ln {
    constructor() {
      super({
        id: `debug.switchTo${t}Backend`,
        title: {
          value: `Switch to ${t} Backend`,
          original: `Switch to ${t} Backend`
        },
        f1: !0,
        precondition: ft.or(ch, Sm),
        keybinding: {
          primary: h1f[t],
          weight: 200
        }
      });
    }
    run(e, ...n) {
      Xqk(t, e, ...n);
    }
  });
}