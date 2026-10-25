var x8S = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.storageService = e, this.reactiveStorageService = t, this.authenticationService = n, this.experimentService = i, this.aiSettingsService = r, this.adminSettingsService = s, this.modelConfigService = o, this.analyticsService = a, this.structuredLogService = c, this.adapter = l, this.applying = new Map(), this.operation = this._register(Rh(this.storageService, "applicationOpenRecentComposerModelSwitch")), this._register(f9e(this.operation, () => this.handleOperationChange())), this._register(this.authenticationService.onDidChangeAccessToken(() => this.handleOperationChange())), this._register(this.experimentService.onDidChangeGates(() => this.handleOperationChange()));
  }
  async applyPendingSwitch(e, t) {
    if (this._store.isDisposed) return;
    const n = this.getOwnedOperation();
    if (n === void 0 || !this.canProcess(n) || n.pendingAgentIds === null && (await this.ensureRecentComposersIdentified(n), this._store.isDisposed)) return;
    const i = this.getOwnedOperation();
    i === void 0 || i.pendingAgentIds === null || !i.pendingAgentIds.includes(e) || !this.canProcess(i) || (await this.applyOnce(i, e, t));
  }
  handleOperationChange() {
    const e = this.operation.get();
    if (e === null) {
      this.identification = void 0, this.newChatNudgeId = void 0;
      return;
    }
    e.surface === this.adapter.surface && this.canProcess(e) && (this.applyNewChat(e), e.pendingAgentIds === null ? this.ensureRecentComposersIdentified(e) : e.pendingAgentIds.length === 0 && this.clearOperation());
  }
  canProcess(e) {
    const t = this.authenticationService.getCurrentAuthId();
    if (t === void 0) return !1;
    if (e.authId !== t) return this.clearOperation(), !1;
    if (!this.experimentService.canEvaluateExperimentParamForIdentity(e.authId, wzn, "enabled")) return !1;
    const i = this.experimentService.getExperimentParam(wzn, "enabled", {
      disableExposureLog: !0
    });
    return i || this.clearOperation(), i;
  }
  applyNewChat(e) {
    if (this.newChatNudgeId === e.nudgeId) return;
    const t = this.adapter.getNewChatComposer?.();
    if (t === void 0) return;
    if (this.shouldPreventVisibleSwitch(e, t.composerId)) {
      this.recordVisibleComposerSkip(e, t.composerId), this.newChatNudgeId = e.nudgeId;
      return;
    }
    this.applySwitch(e, t.composerDataHandle) !== "retry" && (this.newChatNudgeId = e.nudgeId);
  }
  ensureRecentComposersIdentified(e) {
    if (e.pendingAgentIds !== null) return Promise.resolve();
    if (this.identification?.nudgeId === e.nudgeId) return this.identification.promise;
    let t;
    return t = this.identifyRecentComposers(e).catch(n => {
      this.structuredLogService.error("composer", "Failed to identify application-open recent composers", n instanceof Error ? n : new Error(String(n)), {
        nudgeId: e.nudgeId,
        surface: this.adapter.surface
      });
    }).finally(() => {
      this.identification?.promise === t && (this.identification = void 0);
    }), this.identification = {
      nudgeId: e.nudgeId,
      promise: t
    }, t;
  }
  async identifyRecentComposers(e) {
    if (await this.adapter.whenRecentComposersReady(), this._store.isDisposed) return;
    const t = this.getOwnedOperation();
    if (t === void 0 || t.nudgeId !== e.nudgeId || t.pendingAgentIds !== null || !this.canProcess(t)) return;
    const n = this.adapter.getRecentComposerHeaders(),
      i = this.adapter.getVisibleComposerId(),
      r = i !== void 0 && this.shouldPreventVisibleSwitch(t, i),
      s = n.find(l => l.id === i);
    r && i !== void 0 && s !== void 0 && uva(s) && this.recordVisibleComposerSkip(t, i);
    const o = r ? n.filter(l => l.id !== i) : n,
      a = w8S(o),
      c = {
        ...t,
        pendingAgentIds: a
      };
    this.setOperation(a.length === 0 ? null : c), this.structuredLogService.info("composer", "Identified application-open recent composers", {
      nudgeId: t.nudgeId,
      selectedComposerIds: a,
      surface: this.adapter.surface
    }), !r && i !== void 0 && a.includes(i) && (await this.applyOnce(c, i));
  }
  applyOnce(e, t, n) {
    const i = `${e.nudgeId}:${t}`,
      r = this.applying.get(i);
    if (r !== void 0) return r;
    let s;
    return s = this.applyIdentifiedPendingSwitch(e, t, n).finally(() => this.applying.delete(i)), this.applying.set(i, s), s;
  }
  async applyIdentifiedPendingSwitch(e, t, n) {
    const i = this.adapter.getRecentComposerHeaders().find(o => o.id === t);
    if (i === void 0 || !uva(i)) {
      this.consumePendingComposer(e, t);
      return;
    }
    const r = n === void 0 ? await this.adapter.loadComposer(t) : void 0;
    if (this._store.isDisposed) {
      r?.dispose();
      return;
    }
    const s = n ?? r?.composerDataHandle;
    if (s !== void 0) try {
      const o = this.getOwnedOperation();
      if (o === void 0 || o.nudgeId !== e.nudgeId || o.pendingAgentIds === null || !o.pendingAgentIds.includes(t) || !this.canProcess(o)) return;
      if (this.shouldPreventVisibleSwitch(o, t)) {
        this.recordVisibleComposerSkip(o, t), this.consumePendingComposer(o, t);
        return;
      }
      this.applySwitch(o, s) !== "retry" && this.consumePendingComposer(o, t);
    } finally {
      r?.dispose();
    }
  }
  applySwitch(e, t) {
    const n = e.targetModelConfig.selectedModels?.[0]?.modelId ?? "";
    return E8S({
      analyticsService: this.analyticsService,
      byokSettings: this.reactiveStorageService.applicationUserPersistentStorage,
      composerDataHandle: t,
      ignoreLegacyMaxMode: this.reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0,
      isTargetBlocked: this.adminSettingsService.isModelBlocked(n),
      isTargetDisabled: this.aiSettingsService.isModelDisabled(n),
      modelConfigService: this.modelConfigService,
      modelNudgesEnabled: ph(this.storageService, "modelNudgesEnabled"),
      operation: e,
      structuredLogService: this.structuredLogService
    });
  }
  shouldPreventVisibleSwitch(e, t) {
    return this.adapter.getVisibleComposerId() === t && x5h({
      experimentName: e.experimentName,
      gateEnabled: this.experimentService.checkFeatureGate(kbm, {
        disableExposureLog: !1
      })
    });
  }
  consumePendingComposer(e, t) {
    const n = this.getOwnedOperation();
    if (n === void 0 || n.nudgeId !== e.nudgeId || n.pendingAgentIds === null) return;
    const i = n.pendingAgentIds.filter(r => r !== t);
    this.setOperation(i.length === 0 ? null : {
      ...n,
      pendingAgentIds: i
    });
  }
  recordVisibleComposerSkip(e, t) {
    this.analyticsService.trackEvent("model_nudge.skipped", {
      nudgeId: e.nudgeId,
      skipReason: "recent_composer_already_visible",
      placement: "app_open_recent_composer"
    }), this.structuredLogService.info("composer", "Skipped application-open model switch for visible composer", {
      composerId: t,
      nudgeId: e.nudgeId,
      surface: e.surface
    });
  }
  getOwnedOperation() {
    const e = this.operation.get();
    return e?.surface === this.adapter.surface ? e : void 0;
  }
  setOperation(e) {
    Lv(this.storageService, "applicationOpenRecentComposerModelSwitch", e);
  }
  clearOperation() {
    this.setOperation(null);
  }
};
rl();
var Qym = vn("applicationOpenRecentComposerModelSwitchService"),
  dva = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      if (super(), this.composerDataService = n, u.isGlass) {
        this.coordinator = void 0;
        return;
      }
      this.coordinator = this._register(new x8S(e, t, i, r, s, o, a, c, l, {
        surface: "ide",
        whenRecentComposersReady: () => this.composerDataService.whenInitialComposerDataLoaded(),
        getRecentComposerHeaders: () => this.composerDataService.allComposersData.allComposers.map(R8S),
        getVisibleComposerId: () => this.composerDataService.selectedComposerIdIfAvailable,
        loadComposer: async h => {
          const p = this.composerDataService.getHandleIfLoaded(h) ?? (await this.composerDataService.getComposerHandleById(h));
          return p === void 0 ? void 0 : {
            composerDataHandle: p,
            dispose: () => {}
          };
        }
      }));
    }
    applyPendingSwitchBeforeOpen(e) {
      return this.coordinator?.applyPendingSwitch(e) ?? Promise.resolve();
    }
  };
dva = re([C(0, _n), C(1, Co), C(2, Qs), C(3, Xs), C(4, zr), C(5, oP), C(6, kw), C(7, Jy), C(8, Yo), C(9, Yh), C(10, nr)], dva);
function A8S(e) {
  return e.createdFromBackgroundAgent === void 0 && e.isEphemeral !== !0;
}
function R8S(e) {
  return {
    id: e.composerId,
    isArchived: e.isArchived === !0,
    isLocal: A8S(e),
    isSubagent: e.subagentInfo?.parentComposerId !== void 0 || e.isBestOfNSubcomposer === !0,
    lastUpdatedAt: e.lastUpdatedAt ?? e.createdAt
  };
}
un(Qym, dva, 1), I(), ej(), Dwt(), Ls(), Qt(), Wi(), Mn(), di(), I(), nt();
var M8S = vn("agentHostSkillCatalogService");
O4n(), NC(), T1t();
var D8S = [kEe.USER, kEe.WORKSPACE, kEe.NESTED_WORKSPACE, kEe.BUILT_IN],
  Jym = new Set(["user", "team", "builtin"]),
  hva = class {
    constructor(e, t, n) {
      this._agentSkillsService = e, this._workspaceContextService = t, this._fileService = n;
    }
    listSkills() {
      if (!this._agentSkillsService.hasAgentSkillsSnapshot()) return;
      const e = this._workspaceContextService.getWorkspace().folders,
        t = e.map(c => aR(c.uri, !0, !1)),
        n = t.map(Qte),
        i = O8S(n),
        r = e.map((c, l) => ({
          path: n[l],
          pathCaseSensitive: this._fileService.hasCapability(c.uri, 1024),
          index: l,
          qualifier: i[l]
        })),
        s = this._agentSkillsService.getAgentSkills().filter(c => Btr(c, "local")).map(c => {
          const l = Qte(c.fullPath),
            u = bzt(l, r);
          return {
            skill: c,
            fullPath: l,
            name: l.split("/").at(-2) ?? l,
            rootIndex: u?.index ?? -1,
            ...P8S(c, l, u)
          };
        }),
        o = L8S(s),
        a = N8S(s);
      return new pLo({
        skills: s.map((c, l) => new mLo({
          skill: new FJs(c.skill),
          qualifiedName: a[l],
          isDefault: o.get(c.name) === c,
          source: c.source
        })),
        workspacePaths: t
      });
    }
  };
hva = re([C(0, nYt), C(1, ei), C(2, Mi)], hva);
function P8S(e, t, n) {
  if (n === void 0 && e.plugin === void 0 && epe(t)) return {
    source: kEe.BUILT_IN,
    qualifiers: ["builtin"]
  };
  if (e.plugin !== void 0 || e.pluginId !== void 0) return {
    source: kEe.PLUGIN,
    qualifiers: eSm([e.plugin ?? "plugin"])
  };
  if (n === void 0) return {
    source: kEe.USER,
    qualifiers: ["user"]
  };
  const i = /^(?:(.+?)\/)?\.[^/]+\/skills\//i.exec(t.slice(n.path.length + 1));
  if (i !== null && i[1] === void 0) return {
    source: kEe.WORKSPACE,
    qualifiers: [n.qualifier]
  };
  const r = i?.[1];
  return {
    source: kEe.NESTED_WORKSPACE,
    qualifiers: r === void 0 ? [] : eSm([r, `${n.qualifier}/${r}`])
  };
}
function eSm(e) {
  return e.filter(t => !Jym.has(t));
}
function L8S(e) {
  const t = [...e].sort((i, r) => i.rootIndex - r.rootIndex || k5(i.fullPath, r.fullPath)),
    n = new Map();
  for (const i of D8S) for (const r of t) r.source === i && !n.has(r.name) && r.skill.parseError === void 0 && !r.skill.disableUserInvocation && n.set(r.name, r);
  return n;
}
function N8S(e) {
  const t = e.map(i => {
      const r = i.fullPath.slice(0, i.fullPath.lastIndexOf("/"));
      return [...new Set([...i.qualifiers, r.slice(0, r.lastIndexOf("/"))])];
    }),
    n = e.map(() => 0);
  for (;;) {
    const i = e.map((o, a) => `${t[a][n[a]]}:${o.name}`),
      r = new Map();
    for (const o of i) r.set(o, (r.get(o) ?? 0) + 1);
    const s = i.flatMap((o, a) => (r.get(o) ?? 0) > 1 && n[a] < t[a].length - 1 ? [a] : []);
    if (s.length === 0) return i;
    for (const o of s) n[o]++;
  }
}
function O8S(e) {
  const t = e.map(n => n.split("/").filter(i => i.length > 0));
  return t.map((n, i) => {
    for (let r = 1; r <= n.length; r++) {
      const s = n.slice(-r).join("/"),
        o = t.some((a, c) => c !== i && `/${a.join("/")}`.endsWith(`/${s}`));
      if (!Jym.has(s) && !o) return s;
    }
    return e[i];
  });
}
un(M8S, hva, 1), I(), Sc(), gn(), we(), ni(), I();
var tSm = "cursor.desktopBridge.enabled";
function F8S(e) {
  return e.isBuilt ? e.featureGateEnabled && e.userEnabled : !0;
}
var r1r = "cursor.desktopBridge.rendererInvocationToken",
  B8S = "bridgeInvocationToken",
  U8S = "composer.desktopBridge.listThreads",
  $8S = "composer.desktopBridge.sendMessage",
  H8S = "Desktop bridge list invocation is not authorized",
  W8S = class extends Error {
    constructor() {
      super(H8S), this.name = "DesktopBridgeListUnauthorizedError";
    }
  };
Xn(), sd(), Vn(), ms(), N_(), vEe(), jr(), Ks(), tH(), rl(), vz();
function pva(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function nSm(e, t, n) {
  return F8S({
    isBuilt: e.isBuilt,
    featureGateEnabled: t.checkFeatureGate("desktop_bridge", {
      disableExposureLog: !0
    }),
    userEnabled: ph(n, "desktopBridgeUserEnabled")
  });
}
var G8S = 750;
function Uzn(e, t) {
  if (e.length !== t.length) return !1;
  let n = 0;
  for (let i = 0; i < e.length; i++) n |= e.charCodeAt(i) ^ t.charCodeAt(i);
  return n === 0;
}
async function j8S(e, t) {
  const n = e.get(r1r, -1);
  if (typeof n == "string" && Uzn(n, t)) return n;
  const i = new We();
  try {
    const r = await op(new Promise(o => {
      i.add(e.onDidChangeValue(-1, r1r, i)(() => {
        const a = e.get(r1r, -1);
        typeof a == "string" && Uzn(a, t) && o(a);
      }));
    }), G8S);
    if (typeof r == "string" && Uzn(r, t)) return r;
    const s = e.get(r1r, -1);
    return typeof s == "string" && Uzn(s, t) ? s : void 0;
  } finally {
    i.dispose();
  }
}
async function V8S(e, t) {
  if (!pva(t)) return !1;
  const n = t[B8S];
  if (typeof n != "string" || n.length === 0) return !1;
  const i = await j8S(e, n);
  return typeof i == "string" && i.length > 0 && Uzn(n, i);
}
async function iSm(e, t) {
  if ((await V8S(t, e)) && !(!pva(e) || typeof e.windowId != "number" || !Number.isInteger(e.windowId))) return {
    windowId: e.windowId
  };
}
async function q8S(e, t) {
  const n = await iSm(e, t);
  if (!n || !pva(e)) return;
  const i = $Zg({
    type: "sendMessage",
    threadId: e.threadId,
    text: e.text,
    force: e.force
  });
  if (i?.type === "sendMessage") return {
    ...n,
    ...i
  };
}
function z8S(e) {
  switch (e) {
    case "local":
      return "local";
    case "cloud":
      return "cloud";
    case "draft":
      return "draft";
    case "claude-code":
      return "claude-code";
    default:
      return e;
  }
}
function K8S(e) {
  switch (e) {
    case "in_progress":
      return "running";
    case "needs_attention":
      return "idle";
    case "error":
      return "error";
    case "done":
      return "completed";
    default:
      return e;
  }
}
function Y8S(e) {
  switch (e) {
    case "none":
      return "idle";
    case "generating":
      return "running";
    case "aborted":
      return "error";
    case "completed":
      return "completed";
    default:
      return e;
  }
}
function mva(e, t) {
  e.error("[desktop bridge] Thread submission failed", t instanceof Error ? t.name : "Unknown error");
}
function X8S(e, t) {
  const n = [];
  for (const i of e) !Xms(i.id) || cKt(i.id) || n.push({
    id: i.id,
    title: i.name.value || "New Agent",
    source: z8S(i.source),
    status: K8S(i.status.value),
    lastUpdatedAt: i.lastUpdatedAt.value,
    windowId: t
  });
  return n.sort((i, r) => r.lastUpdatedAt - i.lastUpdatedAt).slice(0, Zms);
}
var Z8S = class extends vt {
    constructor() {
      super({
        id: U8S,
        title: {
          value: "List Desktop Bridge Threads",
          original: "List Desktop Bridge Threads"
        }
      });
    }
    async run(e, t) {
      const n = e.get(nr),
        i = e.get(zr),
        r = e.get(_n);
      if (!nSm(n, i, r)) return [];
      const s = e.get($f),
        o = e.get(Qs),
        a = await iSm(t, r);
      if (!a) throw new W8S();
      const c = s.agents.value;
      if (n.isGlass || c.length > 0) return X8S(c, a.windowId);
      const l = [];
      for (const u of o.allComposersData.allComposers) {
        if (!Xms(u.composerId) || u.isDraft === !0 || cKt(u.composerId)) continue;
        const h = o.getHandleIfLoaded(u.composerId);
        l.push({
          id: u.composerId,
          title: u.name || "New Agent",
          source: u.createdFromBackgroundAgent?.bcId ? "cloud" : "local",
          status: h === void 0 ? "unknown" : Y8S(h.data.status),
          lastUpdatedAt: u.lastUpdatedAt ?? u.createdAt,
          windowId: a.windowId
        });
      }
      return l.sort((u, h) => h.lastUpdatedAt - u.lastUpdatedAt).slice(0, Zms);
    }
  },
  Q8S = class extends vt {
    constructor() {
      super({
        id: $8S,
        title: {
          value: "Send Desktop Bridge Message",
          original: "Send Desktop Bridge Message"
        }
      });
    }
    async run(e, t) {
      const n = e.get(nr),
        i = e.get(zr),
        r = e.get(_n);
      if (!nSm(n, i, r)) return {
        outcome: "error",
        message: "Desktop bridge is disabled."
      };
      const s = e.get($f),
        o = e.get(Qs),
        a = e.get($R),
        c = e.get(Gn),
        l = await q8S(t, r);
      if (!l) return {
        outcome: "error",
        message: "Invalid desktop bridge action arguments."
      };
      const u = s.getAgentHeader(l.threadId);
      if (u) return this.sendThroughAgentRepository({
        args: l,
        agentHeader: u,
        agentRepositoryService: s,
        logService: c
      });
      if (n.isGlass) return {
        outcome: "not-found"
      };
      const h = o.allComposersData.allComposers.find(v => v.composerId === l.threadId);
      if (!h) return {
        outcome: "not-found"
      };
      if (h.isDraft === !0 || cKt(l.threadId)) return {
        outcome: "not-sendable",
        reason: "Draft threads cannot accept messages."
      };
      const g = o.getHandleIfLoaded(l.threadId) ?? (await o.getComposerHandleById(l.threadId)),
        f = g?.data.status === "generating" && l.force !== !0 ? "queued" : "submitted";
      return (async () => (g ?? (await o.getComposerHandleById(l.threadId))) && (await a.submitChatMaybeAbortCurrent(l.threadId, l.text, {
        skipFocusAfterSubmission: !0,
        submitEventCtx: {
          source: "desktop_bridge"
        },
        ...(l.force === !0 ? {
          ignoreQueuing: !0
        } : {})
      }).catch(b => mva(c, b))))(), {
        outcome: f,
        threadTitle: h.name || "New Agent"
      };
    }
    sendThroughAgentRepository(e) {
      const {
        args: t,
        agentHeader: n,
        agentRepositoryService: i,
        logService: r
      } = e;
      if (n.source === "draft") return {
        outcome: "not-sendable",
        reason: "Draft threads cannot accept messages."
      };
      if (n.source === "claude-code") return {
        outcome: "not-sendable",
        reason: "Claude Code threads cannot accept messages."
      };
      const s = i.getAgent(t.threadId),
        a = t.force !== !0 && (n.status.value === "in_progress" || s?.composerDataHandle.data.status === "generating") ? "queued" : "submitted",
        c = n.name.value || "New Agent",
        l = u => {
          u.submitMessage(t.text, {
            skipFocusAfterSubmission: !0,
            submitEventCtx: {
              source: "desktop_bridge"
            },
            ...(t.force === !0 ? {
              forceSubmit: !0
            } : {})
          }).catch(h => mva(r, h)).finally(() => u.dispose());
        };
      return s ? (l(s), {
        outcome: a,
        threadTitle: c
      }) : (i.loadAgent(t.threadId).then(l).catch(u => mva(r, u)), {
        outcome: a,
        threadTitle: c
      });
    }
  },
  gva = class extends Ee {
    constructor(e, t, n) {
      super(), this.experimentService = e, this.experimentRefreshService = t, this.storageService = n;
      const i = l => {
          this.storageService.getBoolean(tSm, -1) !== l && this.storageService.store(tSm, l, -1, 1);
        },
        r = () => {
          if (!this.experimentService.isInitialized()) return;
          const l = this.experimentService.checkFeatureGate("desktop_bridge", {
            disableExposureLog: !0
          });
          i(l);
        },
        s = () => {
          if (this.experimentService.isInitialized()) {
            r();
            return;
          }
          try {
            i(!1);
          } catch {}
        },
        o = () => {
          this.experimentRefreshService.whenStartupRefreshComplete().then(() => {
            s();
          });
        };
      this._register(this.experimentService.onDidChangeGates(l => {
        (!l.changedGates || l.changedGates.has("desktop_bridge")) && r();
      })), (this.storageService.initialize?.() ?? Promise.resolve()).then(() => {
        r(), o();
      }).catch(() => {
        o();
      });
    }
  };
gva = re([C(0, zr), C(1, w8), C(2, _n)], gva), Ye(Z8S), Ye(Q8S), ls("composer.desktopBridgeGateMirror", gva, ds.BlockRestore), cB(), vz(), c0(), pTt(), XCt(), upe(), I(), we(), ga(), Qt(), eo(), Mn(), Na(), VD(), rae(), lL(), rl(), EC(), DA(), CC(), H2(), ea(), XYt(), nne(), Gl(), El(), rg(), di(), zy(), Vw(), VY(), oae(), c0(), oae();