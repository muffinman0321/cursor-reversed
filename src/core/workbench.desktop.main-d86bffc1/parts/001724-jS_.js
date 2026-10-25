async function jS_(e, t, n, i) {
  let r;
  try {
    r = await U5n(t, e, n, {
      conversationParentAgentId: i
    });
  } catch (s) {
    if (s instanceof Error && s.message.includes("Unsupported tool type")) return;
    throw s;
  }
  return Zqt({
    ...Ef(),
    codeBlocks: [],
    type: kr.AI,
    text: "",
    capabilityType: fs.TOOL_FORMER,
    toolFormerData: r,
    createdAt: ""
  });
}
var U1h,
  Fer,
  dH = W({
    "populateConversationFromState.js"() {
      "use strict";

      I(), Sc(), Md(), T8e(), PG(), Nu(), qm(), uu(), E1(), A_(), Np(), mi(), If(), pNe(), Lb_(), W7e(), lit(), SF(), eo(), Ov(), qn(), qTo(), zTo(), XTo(), U1h = "v2", Fer = uwi(`anysphere-populate-conversation-bubble:${U1h}`, Wjc);
    }
  });
async function VS_(e, t) {
  if (typeof e.resolve != "function") return !0;
  try {
    return (await e.resolve(fl(t))).isDirectory;
  } catch {
    return !1;
  }
}
async function $1h(e) {
  const t = await VS_(e.fileService, e.fileUri),
    n = t ? Zr(fl(e.fileUri), `.${_o(e.fileUri)}.${zn()}.tmp`) : e.fileUri;
  try {
    if (await qS_(e, n), t) {
      const i = e.fileService.getProvider(e.fileUri.scheme);
      if (!i) throw new Error(`No file system provider for chat export destination: ${e.fileUri.scheme}`);
      await i.rename(n, e.fileUri, {
        overwrite: !0
      });
    }
  } catch (i) {
    if (t) try {
      await e.fileService.del(n);
    } catch {}
    throw i;
  }
}
async function qS_(e, t) {
  const n = Tyi({
    highWaterMark: 8
  });
  let i,
    r = !1,
    s;
  const o = new Promise((h, p) => {
    s = p;
  });
  o.catch(() => {});
  const a = h => {
      i || (i = h), s?.(i);
    },
    c = e.fileService.writeFile(t, n).then(() => {
      r || a(new Error("Chat export destination closed before export completed"));
    }, h => {
      n.destroy(), a(Ber(h));
    }),
    l = async h => {
      if (i) throw i;
      const p = h();
      try {
        const g = await Promise.race([p, o]);
        if (i) throw i;
        return g;
      } catch (g) {
        throw p.then(void 0, () => {}), i ?? Ber(g);
      }
    },
    u = h => l(() => Promise.resolve(n.write(Ai.fromString(h))));
  try {
    const h = vx(Ai.wrap(e.conversationState.toBinary()));
    await u(`{
  "version": 1,
  "conversationState": ${JSON.stringify(h)},
  "blobs": {
`);
    const p = await l(() => V7e(e.conversationState, e.blobStore)),
      g = Vh();
    let f = !1;
    for (const v of p) {
      const b = await l(() => e.blobStore.getBlob(g, v)),
        y = vx(Ai.wrap(b));
      await u(`${f ? `,
` : ""}    ${JSON.stringify(av(v))}: ${JSON.stringify(y)}`), f = !0, await l(() => new Promise(w => Gre(w)));
    }
    if (await u(`
  },
  "name": ${JSON.stringify(e.name)},
  "exportedAt": ${Date.now()}
}
`), r = !0, n.end(), await c, i) throw i;
  } catch (h) {
    throw i || (n.error(Ber(h)), n.end()), await c, h;
  }
}
async function zS_(e, t, n) {
  const i = await V7e(e, t),
    r = Vh(),
    s = {};
  for (const o of i) {
    const a = await t.getBlob(r, o);
    s[av(o)] = vx(Ai.wrap(a));
  }
  return {
    version: 1,
    conversationState: vx(Ai.wrap(e.toBinary())),
    blobs: s,
    name: n,
    exportedAt: Date.now()
  };
}
var Ber,
  H1h = W({
    "chatExportStreaming.js"() {
      "use strict";

      I(), E1(), Np(), Fo(), qn(), Ui(), eo(), dH(), NQi(), Ber = e => e instanceof Error ? e : new Error(String(e));
    }
  }),
  $f,
  N_ = W({
    "agentRepositoryServiceTypes.js"() {
      "use strict";

      I(), nt(), $f = Zu("agentRepositoryService");
    }
  });
function KS_(e) {
  return e.subagentParentId !== void 0 && e.subagentTypeName === gN;
}
var W1h = W({
  "sideChatHeader.js"() {
    "use strict";

    I(), Sc();
  }
});
function H5n(e) {
  return e === void 0 || e.length === 0;
}
function Kte(e) {
  return e.source === "cloud" && H5n(e.subagentParentId) && e.isProject?.value === !0;
}
function YS_(e) {
  return (e.source === "cloud" || e.source === "draft") && H5n(e.subagentParentId) && e.isProject?.value === !0;
}
function XS_(e) {
  return Kte(e.header) || e.parentHeader !== void 0 && Kte(e.parentHeader);
}
function G1h(e) {
  let t = e.parentAgentId?.trim();
  for (let n = 0; t && n < V1h; n++) {
    const i = e.getAgentHeader(t);
    if (i === void 0 || i.isArchived.value) return;
    if (e.isStop(t, i)) return t;
    t = i.subagentParentId?.trim();
  }
}
function j1h(e) {
  return !KS_(e) && !e.isArchived.value;
}
function ZS_(e) {
  if (!(!e.glassProjectsEnabled || !j1h(e.header))) return G1h({
    parentAgentId: e.parentAgentId,
    getAgentHeader: e.getAgentHeader,
    isStop: (t, n) => Kte(n)
  });
}
function QS_(e) {
  if (j1h(e.header)) return G1h({
    parentAgentId: e.parentAgentId,
    getAgentHeader: e.getAgentHeader,
    isStop: (t, n) => H5n(n.subagentParentId)
  });
}
var V1h,
  Jhe = W({
    "projectAgentHeader.js"() {
      "use strict";

      I(), W1h(), V1h = 10;
    }
  });
function JS_(e) {
  return !Number.isFinite(e) || e < 0 ? 0 : Math.min(e, X1h);
}
function iEo(e) {
  try {
    e();
  } catch {}
}
function ek_(e, t) {
  const n = {
    outcome: t.outcome,
    match_kind: t.matchKind,
    surface: t.surface
  };
  iEo(() => {
    e.increment({
      stat: z1h,
      tags: n
    }), e.distribution({
      stat: q1h,
      value: JS_(t.durationMs),
      tags: n
    });
  });
}
function tk_(e, t) {
  iEo(() => {
    e.increment({
      stat: K1h,
      tags: {
        reason: t.reason,
        match_kind: t.matchKind,
        surface: t.surface
      }
    });
  });
}
function nk_(e, t) {
  iEo(() => {
    e.increment({
      stat: Y1h,
      tags: {
        reason: t.reason,
        match_kind: t.matchKind,
        resolved: t.reason === "ok" ? "true" : "false"
      }
    });
  });
}
var q1h,
  z1h,
  K1h,
  Y1h,
  X1h,
  rEo = W({
    "agentStoreCitationMetrics.js"() {
      "use strict";

      I(), q1h = "composer.citation_open.duration_ms", z1h = "composer.citation_open.outcome", K1h = "composer.citation_open.not_offered", Y1h = "composer.citation_open.resolve", X1h = 600 * 1e3;
    }
  });
async function Z1h(e, t) {
  const n = await Q1h(e, mEi, t);
  return n.kind === "settled" ? {
    kind: "settled",
    paths: n.value
  } : n;
}
async function Q1h(e, t, ...n) {
  const i = e.executeCommand(t, ...n).then(r => ({
    kind: "settled",
    value: r
  }), r => ({
    kind: "failed",
    error: r
  }));
  return (await op(i, aEo)) ?? {
    kind: "timed-out",
    afterMs: aEo
  };
}
async function J1h(e, t, n = "self", i) {
  const {
      resume: r,
      isProjectStore: s,
      bounded: o,
      ...a
    } = i ?? {},
    c = {
      agentId: t,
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
    let l;
    if (o === !0) {
      const p = await Z1h(e, c);
      if (p.kind !== "settled") return {
        status: "unavailable",
        reason: p.kind === "timed-out" ? "probe-timed-out" : "probe-failed"
      };
      l = p.paths;
    } else l = await e.executeCommand(mEi, c);
    if (l === void 0) return {
      status: "unavailable",
      reason: "probe-failed"
    };
    const u = l.scopes.find(p => p.scope === "agent");
    if (u !== void 0) return {
      status: "ready",
      path: u.path
    };
    const h = l.unavailableScopes?.find(p => p.scope === "agent");
    return h !== void 0 ? {
      status: "unavailable",
      reason: h.reason
    } : {
      status: "unavailable",
      reason: Dms(t.trim()) ? "not-provisioned" : "draft-agent"
    };
  } catch {
    return {
      status: "unavailable",
      reason: "probe-failed"
    };
  }
}
async function Uer(e, t, n = "self", i) {
  const r = await J1h(e, t, n, i);
  return r.status === "ready" ? r.path : void 0;
}
function Qqt(e) {
  return aDe(e) !== void 0;
}
function eTh(e) {
  const t = aDe(e);
  return t !== void 0 && !t.trailingSeparator && t.relativePath.length > 0;
}
function sEo(e) {
  return aDe(e)?.kind ?? "unknown";
}
function oEo(e) {
  return e.split("/").some(t => t.length === 0 || t === "." || t === "..");
}
function ik_(e, t) {
  if (t.scheme !== ft.file) return;
  const n = aDe(t.path);
  if (n === void 0 || n.kind !== "agent" || n.agentId === void 0 || n.storeRelativePath !== void 0 || n.trailingSeparator || n.relativePath.length === 0 || oEo(n.relativePath)) return;
  const i = rk_(e);
  if (i === void 0 || i.kind !== "agent" || i.storeRelativePath !== void 0 || i.trailingSeparator || i.lineSuffix.length > 0 || i.relativePath.length === 0 || oEo(i.relativePath) || i.agentId !== void 0 && i.agentId !== n.agentId) return;
  let r = t.with({
    query: null,
    fragment: null
  });
  for (let o = n.relativePath.split("/").length; o > 0; o--) r = fl(r);
  const s = Zr(r, i.relativePath);
  if (P3(s, r)) return {
    agentId: n.agentId,
    relativePath: i.relativePath,
    uri: s
  };
}
function rk_(e) {
  if (e.startsWith(`${Ise}/`) && !(e.includes("?") || e.includes("#"))) return aDe(e);
}
async function sk_(e, t, n, i) {
  const {
    path: r,
    ownerAgentId: s
  } = n;
  if (!fEi(r)) return {
    status: "not-store"
  };
  const o = aDe(r);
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
    c = o.storeRelativePath !== void 0 ? o.storeSourceId : o.agentId ?? s;
  if (c === void 0) return {
    status: "unmapped",
    reason: "no-store-id"
  };
  if (oEo(a)) return {
    status: "unmapped",
    reason: "unsafe-segment"
  };
  const l = await Z1h(e, {
    agentId: c,
    mount: "peer",
    ...(n.sync === !0 && o.kind === "agent" ? {
      syncAgentPath: a
    } : void 0),
    ...(i?.(c) === !0 ? {
      isProjectStore: !0
    } : void 0)
  });
  if (l.kind !== "settled") return {
    status: "unmapped",
    reason: l.kind === "timed-out" ? "harness-timeout" : "harness-failed"
  };
  const u = l.paths?.scopes.find(h => h.scope === o.kind);
  if (u === void 0) return {
    status: "unmapped",
    reason: "scope-missing"
  };
  try {
    return {
      status: "ready",
      uri: Zr(t.resolveRelativePath(u.path), a)
    };
  } catch {
    return {
      status: "unmapped",
      reason: "join-failed"
    };
  }
}
var aEo,
  cEo,
  $er,
  bNe = W({
    "agentStoreScopePaths.js"() {
      "use strict";

      I(), Sc(), gn(), hi(), Ui(), wi(), Mn(), nt(), di(), N_(), Jhe(), Tp(), rEo(), aEo = 6e4, cEo = Zu("agentStorePathResolutionService"), $er = class {
        constructor(e, t, n, i) {
          this.commandService = e, this.workspaceContextService = t, this.agentRepositoryService = n, this.metricsService = i;
        }
        async resolveFileUri(e) {
          const t = await sk_(this.commandService, this.workspaceContextService, e, n => this.isProjectStore(n));
          return t.status !== "not-store" && nk_(this.metricsService, {
            reason: t.status === "ready" ? "ok" : t.reason,
            matchKind: sEo(e.path)
          }), t;
        }
        isProjectStore(e) {
          const t = this.agentRepositoryService.getAgentHeader(e);
          if (t === void 0) return !1;
          const n = t.subagentParentId;
          return XS_({
            header: t,
            parentHeader: n === void 0 || n.length === 0 ? void 0 : this.agentRepositoryService.getAgentHeader(n)
          });
        }
      }, $er = re([C(0, Wn), C(1, ei), C(2, $f), C(3, yp)], $er), un(cEo, $er, 2, 1);
    }
  });
function tTh(e) {
  const t = e.trim();
  t.length > 0 && dEo.add(t);
}
function nTh(e) {
  const t = e?.trim() ?? "";
  t.length > 0 && hEo.add(t);
}
function ok_(e) {
  const t = e.subagentParentId?.trim();
  if (!(t === void 0 || t.length === 0 || !(e.subagentTypeName === XXe || e.subagentTypeName === gN || e.source === "cloud"))) return nTh(t), t;
}
function iTh(e, t) {
  const n = e?.trim() ?? "";
  if (n.length === 0) return;
  nTh(n);
  const i = t(n);
  i !== void 0 && i.hasInteractiveChildInboxActivity !== !0 && i.stamp();
}
function ak_(e) {
  if (dEo.has(e.composerId) || hEo.has(e.composerId) || e.hasInteractiveChildInboxActivity === !0 || (e.subagentComposerIds?.length ?? 0) > 0) return !0;
  const t = e.interactiveChildInboxLastPresentedKey?.trim();
  return t !== void 0 && t.length > 0;
}
function ck_(e) {
  const t = e.subagentTypeName === XXe || e.subagentTypeName === gN,
    n = e.isTaskOrigin === !0 && e.currentTurnIsDirectUserEntered === !0 && e.parentComposerId !== void 0 && e.parentComposerId === e.owningProjectAgentId;
  return (t || n) && e.parentComposerId !== void 0 && e.parentComposerId.trim().length > 0 && !e.isSimulatedTurn && !e.isBestOfNTurn;
}
function lk_(e) {
  return !e.inboxGateEnabled || !ck_(e) ? "none" : e.wakeEnabled && e.parentComposerId === e.owningProjectAgentId ? "background-task" : "file-inbox";
}
function uk_(e) {
  const t = e.turnId?.trim() || e.runId.trim(),
    n = `${qal({
      parentId: e.parentComposerId,
      childId: e.childComposerId
    })}:${t}`,
    r = (e.status === "success" ? e.resultText : e.errorText)?.trim();
  return {
    conversationId: e.parentComposerId,
    id: e.runId,
    groupKey: n,
    source: "interactive-child",
    payload: {
      composerId: e.parentComposerId,
      taskId: n,
      kind: "subagent",
      status: e.status,
      title: e.title,
      ...(r !== void 0 && r.length > 0 ? {
        detail: r
      } : {}),
      reason: "task_finished",
      subagentId: e.childComposerId,
      ...(e.currentTurnIsDirectUserEntered ? {
        notificationContext: "user_driven_interactive_child"
      } : {})
    }
  };
}
function dk_(e) {
  const t = qal({
      parentId: e.parentComposerId,
      childId: e.childComposerId
    }),
    n = zal({
      routeId: t,
      runId: e.runId,
      finishedAt: e.pathTimestamp ?? e.finishedAt
    }),
    i = e.resultText?.trim().slice(0, pEo),
    r = e.errorText?.trim().slice(0, mEo),
    s = {
      source: $wn,
      childComposerId: e.childComposerId,
      runId: e.runId,
      routeId: t,
      status: e.status,
      finishedAt: e.finishedAt.toISOString(),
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
function lEo(e, t) {
  return Ae.joinPath(Ae.file(e), ...t.split("/"));
}
async function hk_(e, t) {
  tTh(t.turn.parentComposerId);
  const n = dk_(t.turn);
  await e.writeFile(lEo(t.parentStoreFilesDir, n.relPath), Ai.fromString(n.contents));
}
async function pk_(e, t) {
  tTh(t.parentComposerId);
  const n = LXg({
      parentId: t.parentComposerId,
      childId: t.childBcId
    }),
    i = zal({
      routeId: n,
      runId: t.runId,
      finishedAt: t.finishedAt
    }),
    s = t.detail?.trim()?.slice(0, t.status === "success" ? pEo : mEo),
    o = {
      source: $wn,
      childBcId: t.childBcId,
      runId: t.runId,
      routeId: n,
      routeKind: "child_turn",
      status: t.status,
      finishedAt: t.finishedAt.toISOString(),
      ...(s !== void 0 && s.length > 0 ? t.status === "success" ? {
        resultText: s
      } : {
        errorCode: s
      } : {})
    };
  return await e.writeFile(lEo(t.parentStoreFilesDir, i), Ai.fromString(`${JSON.stringify(o)}
`)), i;
}
async function rTh(e, t) {
  let n;
  try {
    n = (await e.resolve(lEo(t.parentStoreFilesDir, Evt.replace(/\/$/, "")))).children ?? [];
  } catch (s) {
    if (s instanceof Error && ZO(s) === 1) return;
    throw s;
  }
  const i = n.filter(s => !s.isDirectory).map(s => `${Evt}${s.name}`).filter(s => OXg(s.slice(Evt.length)) || Kal(s)).filter(s => t.cursor === void 0 || s > t.cursor).sort(),
    r = i[i.length - 1];
  if (r !== void 0) return {
    entryRelPaths: i,
    maxKey: r
  };
}
function mk_(e, t) {
  const n = e?.trim();
  return t === void 0 || t.length === 0 ? e : n !== void 0 && n.length > 0 ? `${n}

${t}` : t;
}
function gk_(e, t) {
  return e === void 0 || e < t ? t : void 0;
}
var uEo,
  dEo,
  hEo,
  pEo,
  mEo,
  Her = W({
    "interactiveChildInbox.js"() {
      "use strict";

      I(), Sc(), Fo(), Qt(), Wi(), uEo = "local_interactive_child_inbox", dEo = new Set(), hEo = new Set(), pEo = 2e3, mEo = 500;
    }
  }),
  z7e,
  sTh,
  K7e = W({
    "cloudMcpOAuthLoopbackService.js"() {
      "use strict";

      I(), qn(), nt(), Mn(), z7e = vn("cloudMcpOAuthLoopbackService"), sTh = class {
        isEnabled() {
          return !1;
        }
        async arm(e) {
          return {
            kind: "unavailable",
            reason: "unsupported"
          };
        }
        async waitForCallback(e) {
          return {
            kind: "failed",
            reason: "unsupported"
          };
        }
        async cancel(e) {}
      }, IFt || un(z7e, sTh, 1);
    }
  }),
  Y7e,
  oTh,
  gEo,
  Jqt = W({
    "workspaceConnectionService.js"() {
      "use strict";

      I(), nt(), Y7e = vn("workspaceConnectionService"), oTh = class {
        getRepairCapability(e) {
          return {
            type: "unsupported"
          };
        }
        canCancelConnecting(e) {
          return !1;
        }
        canCancelTransportReconnect(e) {
          return !1;
        }
        getAutomaticResolverRetryRepairThreshold(e) {}
        requiresTransportReadiness(e) {
          return !1;
        }
        isTransportReconcileEnabled(e) {
          return !1;
        }
        shouldDeferInitialConnection(e) {
          return !1;
        }
      }, gEo = vn("workspaceConnectionRepairPolicy");
    }
  });
function aTh() {
  return Array.from(fEo).sort((e, t) => e - t);
}
function fk_(e) {
  return e?.cloudSource === Rc.MAIN_BOT;
}
function vk_(e) {
  const t = new Set(e),
    n = new Set();
  for (const i of t) {
    const r = cTh[i];
    if (r !== void 0) for (const s of r) fEo.has(s) && n.add(s);
  }
  return Array.from(n).sort((i, r) => i - r);
}
function _k_(e) {
  const t = e.get(W5n, -1);
  if (t == null || t === "") return [];
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return [];
  }
  if (typeof n != "object" || n === null || !("filter" in n)) return [];
  const i = n.filter;
  if (typeof i != "object" || i === null || !("show" in i)) return [];
  const r = i.show;
  return Array.isArray(r) ? r.filter(s => typeof s == "string") : [];
}
function bk_(e) {
  return vk_(_k_(e));
}
var fEo,
  cTh,
  W5n,
  vEo = W({
    "cloudAgentSourceVisibility.js"() {
      "use strict";

      I(), Rp(), fEo = new Set([Rc.AUTOMATIONS, Rc.GITHUB_CI_AUTOFIX, Rc.BUGBOT_AUTOFIX, Rc.GRAPHITE_FULL_SELF_DRIVING, Rc.FULL_SELF_DRIVING, Rc.QABOT_FRONTEND, Rc.AS_SUBAGENT_FROM_LOCAL, Rc.MAIN_BOT]), cTh = {
        "source:sdk": [Rc.SDK],
        "source:automations": [Rc.AUTOMATIONS],
        "source:api": [Rc.API],
        "source:bugbot_autofix": [Rc.GITHUB_CI_AUTOFIX, Rc.BUGBOT_AUTOFIX],
        "source:qabot_frontend": [Rc.QABOT_FRONTEND],
        "source:local": [Rc.LOCAL]
      }, W5n = "cursor/glassSidebarSettings";
    }
  });
function lTh(e, t) {
  return `${m1t}${t}${Ger}${e}`;
}
function Wer(e) {
  if (!e.startsWith(m1t)) return;
  const t = e.indexOf(Ger, m1t.length);
  if (t === -1) return;
  const n = e.slice(m1t.length, t),
    i = Number(n);
  if (!(!Number.isFinite(i) || String(i) !== n)) return {
    valueOffset: t + Ger.length,
    expiresAt: i
  };
}
var m1t,
  Ger,
  uTh = W({
    "cacheStorageEnvelope.js"() {
      "use strict";

      I(), m1t = "v2:", Ger = `
`;
    }
  }),
  g1t,
  dTh,
  jer,
  G5n,
  hTh,
  pTh,
  mTh,
  gTh,
  _Eo,
  bEo,
  Ver,
  ezt = W({
    "cacheStorageService.js"() {
      "use strict";

      I(), gn(), we(), Mn(), wm(), nt(), Vn(), uTh(), g1t = "agentData.cacheStorage.", dTh = 300 * 1e3, jer = "::", G5n = 1e6, hTh = [-1, 0, 1], pTh = [0, 1], mTh = 10080 * 60 * 1e3, gTh = '{"value":', _Eo = ',"expiresAt":', bEo = vn("cacheStorageService"), Ver = class extends Ee {
        constructor(e, t) {
          super(), this._storageService = e, this._storageExpiryByScopedKey = new Map(), this._storageIndexHydrated = !1, this._defaultTtlMs = Math.max(1, Math.floor(t?.defaultTtlMs ?? mTh)), this._cleanupIntervalMs = Math.max(1, Math.floor(t?.cleanupIntervalMs ?? dTh)), this._now = t?.now ?? (() => Date.now()), this._cleanupScheduler = this._register(new sc(() => this._runCleanupCycle(), this._cleanupIntervalMs)), this._cleanupScheduler.schedule();
          const n = this._register(new We());
          this._register(this._storageService.onDidChangeValue(-1, void 0, n)(i => this._onStorageValueChanged(i))), this._register(this._storageService.onDidChangeValue(0, void 0, n)(i => this._onStorageValueChanged(i))), this._register(this._storageService.onDidChangeValue(1, void 0, n)(i => this._onStorageValueChanged(i)));
        }
        get(e, t) {
          const n = this._toStorageKey(e),
            i = this._storageService.get(n, t);
          if (i === void 0) {
            this._untrackStorageEntry(t, n);
            return;
          }
          const r = this._parsePayload(i);
          if (!r || r.expiresAt <= this._now()) {
            this._storageService.remove(n, t), this._untrackStorageEntry(t, n);
            return;
          }
          return this._trackStorageEntry(t, n, r.expiresAt), r.value;
        }
        store(e, t, n, i, r = this._defaultTtlMs) {
          const s = Math.floor(r);
          if (!Number.isFinite(s) || s <= 0) {
            this.remove(e, n);
            return;
          }
          const o = this._toStorageKey(e);
          if (t.length > G5n) {
            this.remove(e, n);
            return;
          }
          const a = this._now(),
            c = this._storageService.get(o, n),
            l = c === void 0 ? void 0 : this._identicalV2StoredValueExpiry(c, t);
          if (l !== void 0 && l - a > s / 2 && this._storageService.keys(n, i).includes(o)) {
            this._trackStorageEntry(n, o, l);
            return;
          }
          const u = c === void 0 ? void 0 : this._identicalLegacyStoredValueExpiry(c, t);
          if (u !== void 0 && u - a > s / 2 && this._storageService.keys(n, i).includes(o)) {
            this._trackStorageEntry(n, o, u);
            return;
          }
          const h = a + s,
            p = lTh(t, h);
          if (p.length > G5n) {
            this.remove(e, n);
            return;
          }
          this._storageService.store(o, p, n, i), this._trackStorageEntry(n, o, h);
        }
        _identicalLegacyStoredValueExpiry(e, t) {
          const n = this._parsePayload(e);
          if (!(!n || n.value !== t)) return n.expiresAt;
        }
        _identicalV2StoredValueExpiry(e, t) {
          const n = Wer(e);
          if (!(n === void 0 || e.length !== n.valueOffset + t.length || !e.startsWith(t, n.valueOffset))) return n.expiresAt;
        }
        remove(e, t) {
          const n = this._toStorageKey(e);
          this._untrackStorageEntry(t, n), this._storageService.remove(n, t);
        }
        _runCleanupCycle() {
          this._evictExpiredInStorage(), this._cleanupScheduler.schedule();
        }
        _evictExpiredInStorage() {
          this._hydrateStorageIndex();
          const e = this._now(),
            t = [];
          for (const [n, i] of this._storageExpiryByScopedKey) i <= e && t.push(n);
          for (const n of t) {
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
          const e = this._now();
          for (const t of hTh) for (const n of pTh) for (const i of this._storageService.keys(t, n)) {
            if (!i.startsWith(g1t)) continue;
            const r = this._storageService.get(i, t);
            if (r === void 0) {
              this._untrackStorageEntry(t, i);
              continue;
            }
            const s = this._parseExpiresAt(r);
            if (s === void 0 || s <= e) {
              this._storageService.remove(i, t), this._untrackStorageEntry(t, i);
              continue;
            }
            this._trackStorageEntry(t, i, s);
          }
        }
        _parsePayload(e) {
          if (e.length > G5n) return;
          const t = Wer(e);
          if (t !== void 0) return {
            value: e.slice(t.valueOffset),
            expiresAt: t.expiresAt
          };
          if (!e.startsWith(m1t)) try {
            const n = JSON.parse(e);
            return typeof n.value != "string" || typeof n.expiresAt != "number" || !Number.isFinite(n.expiresAt) ? void 0 : {
              value: n.value,
              expiresAt: n.expiresAt
            };
          } catch {
            return;
          }
        }
        _parseExpiresAt(e) {
          if (e.length > G5n) return;
          const t = Wer(e);
          if (t !== void 0) return t.expiresAt;
          if (!e.startsWith(m1t)) {
            if (e.startsWith(gTh) && e.endsWith("}")) {
              const n = e.lastIndexOf(_Eo);
              if (n !== -1) {
                const i = Number(e.slice(n + _Eo.length, -1));
                if (Number.isFinite(i)) return i;
              }
            }
            return this._parsePayload(e)?.expiresAt;
          }
        }
        _onStorageValueChanged(e) {
          if (!e.key.startsWith(g1t)) return;
          if (e.target === void 0) {
            this._untrackStorageEntry(e.scope, e.key);
            return;
          }
          const t = this._storageService.get(e.key, e.scope);
          if (t === void 0) {
            this._untrackStorageEntry(e.scope, e.key);
            return;
          }
          const n = this._parseExpiresAt(t);
          if (n === void 0 || n <= this._now()) {
            this._storageService.remove(e.key, e.scope), this._untrackStorageEntry(e.scope, e.key);
            return;
          }
          this._trackStorageEntry(e.scope, e.key, n);
        }
        _trackStorageEntry(e, t, n) {
          this._storageExpiryByScopedKey.set(this._toScopedStorageKey(e, t), n);
        }
        _untrackStorageEntry(e, t) {
          this._storageExpiryByScopedKey.delete(this._toScopedStorageKey(e, t));
        }
        _toStorageKey(e) {
          return `${g1t}${e}`;
        }
        _toScopedStorageKey(e, t) {
          return `${e}${jer}${t}`;
        }
        _fromScopedStorageKey(e) {
          const t = e.indexOf(jer);
          if (t === -1) throw new Error(`Invalid scoped storage key: ${e}`);
          const n = Number(e.slice(0, t)),
            i = e.slice(t + jer.length);
          return {
            scope: n,
            storageKey: i
          };
        }
      }, Ver = re([C(0, _n)], Ver), un(bEo, new uc(Ver, [], !0));
    }
  });
function yEo(e) {
  return {
    id: yk_(e),
    uri: e
  };
}
function yk_(e) {
  return vC(e.toString()).toString(16);
}
var j5n = W({
  "workspaces.js"() {
    "use strict";

    I(), t_();
  }
});
function V5n(e) {
  const t = e;
  return typeof t?.location?.id == "string" && typeof t.alignment == "number";
}
function Sk_(e) {
  const t = e;
  return (typeof t?.primary == "number" || V5n(t?.primary)) && typeof t?.secondary == "number";
}
function kk_(e) {
  const t = e;
  return !!t?.content && Array.isArray(t?.commands);
}
var CS,
  tzt,
  fTh,
  M1 = W({
    "statusbar.js"() {
      "use strict";

      I(), nt(), CS = vn("statusbarService"), tzt = {
        id: "statusBar.entry.showTooltip",
        title: ""
      }, fTh = ["standard", "warning", "error", "prominent", "remote", "offline"];
    }
  });
function SEo(e) {
  return e.includes("localhost") || e.includes("lclhst.build");
}
var kEo,
  wEo = W({
    "backendUrl.js"() {
      "use strict";

      I(), ut(), dn(), kEo = new Mt("isLocalBackend", !1, k(12226, null));
    }
  });
function wk_(e) {
  return e !== void 0 && _Th.has(e);
}
function Ck_(e, t, ...n) {
  const i = t.get(D1),
    r = i.getAuth0ClientId();
  switch (e) {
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
        const s = e;
        throw new Error(`Invalid backend: ${s}`);
      }
  }
  i.reloginIfNeeded(r);
}
function Tk_() {
  return Object.values(CEo).map(e => class extends vt {
    constructor() {
      super({
        id: `debug.switchTo${e}Backend`,
        title: {
          value: `Switch to ${e} Backend`,
          original: `Switch to ${e} Backend`
        },
        f1: !0,
        precondition: he.or(wg, sy),
        keybinding: {
          primary: bTh[e],
          weight: 200
        }
      });
    }
    run(t, ...n) {
      Ck_(e, t, ...n);
    }
  });
}