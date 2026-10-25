fGc = Ae([F(2, no), F(3, XS), F(4, RA), F(5, ia), F(6, hk), F(7, r0), F(8, FM), F(9, ob), F(10, Fv), F(11, ts), F(12, Zr), F(13, oc), F(14, Ql), F(15, Uy), F(16, L0), F(17, z4), F(18, Om), F(19, $r), F(20, kr), F(21, qh), F(22, _n), F(23, lat), F(24, Pr), F(25, Y_), F(26, ES)], fGc), dTt(lo.BACKGROUND_COMPOSER, fGc), E(), og(), FB(), hZl(), Hl(), Ss(), Nxn(), wr(), Gl(), iS(), cI();
var gGc = class extends lie {
  constructor(t, e, n, i, r, s, o) {
    super(t, e, n), this.aiCodeTrackingService = i, this.workspaceContextService = r, this.composerEventService = s, this._composerLogService = o, this.priority = 1, this.type = lo.AI_CODE_TRACKING, this.name = "Diff Hash Generator", this.schema = {}, this._register(this.composerEventService.onDidFinishAiEditToolCall(async a => {
      a.composerId === this.composerId && a.uri && a.afterContent !== void 0 && (await this.trackSingleEdit(a.composerId, a.uri, a.beforeContent ?? "", a.afterContent).catch(l => this._composerLogService.error("[DiffHashTracker] Error tracking NAL edit:", l)));
    }));
  }
  async trackSingleEdit(t, e, n, i) {
    if (n === i) return;
    const r = this.getComposerHandleIfLoaded(),
      s = r ? this.composerDataService.getComposerData(r) : void 0;
    await this.aiCodeTrackingService.storeGeneratedContent(this.workspaceContextService.asRelativePath(e), n, i, {
      source: dG.COMPOSER,
      composerId: t,
      fileExtension: ZL(e.path).slice(1),
      fileName: e.path,
      invocationID: s?.latestChatGenerationUUID,
      model: s?.modelConfig?.modelName
    }, {
      report: !0
    });
  }
};
gGc = Ae([dZl(), F(2, no), F(3, sbe), F(4, kr), F(5, Xb), F(6, ES)], gGc), dTt(lo.AI_CODE_TRACKING, gGc), E(), qt(), og(), FB(), g_(), JEt(), E(), kt();
var zIb = Qn("onlineMetricsService");
Hl(), t7(), eTe(), fs(), Lk(), ym(), Fze(), iS(), Lu(), wr(), er(), ao(), uI(), sU(), JCe(), cI();
var vGc = class extends lie {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
    super(t, e, n), this.composerCheckpointService = i, this.onlineMetricsService = r, this.composerUtilsService = s, this.composerCodeBlockService = o, this.fileService = a, this.composerTextModelService = l, this.aiServerConfigService = c, this.composerEventService = u, this.workspaceContextService = d, this.storageService = h, this.environmentService = p, this.privateInferenceEnablementService = f, this._composerLogService = g, this.priority = 1, this.type = lo.ONLINE_METRICS, this.name = "Online Metrics", this.schema = {};
    const _ = this.environmentService.isGlass ? sn.filter(this.composerEventService.onDidFinishStreamChatForWorkspace, b => b.workspaceIdentifier.id === this.workspaceContextService.getWorkspace().id) : this.composerEventService.onDidFinishStreamChat;
    this._register(_(b => {
      if (!b.isAborted || b.composerId !== this.composerId) return;
      const y = this.buildTrackingParamsFromAbortEvent(b);
      y && this.trackRequest(y);
    }));
  }
  async onComposerDone(t) {
    await this.trackRequest(t);
  }
  buildTrackingParamsFromAbortEvent(t) {
    const {
      composerId: e,
      humanBubbleId: n,
      startTime: i
    } = t;
    if (n) return {
      composerId: e,
      humanBubbleId: n,
      aiBubbleId: "",
      startTime: i,
      parentSpanCtx: Lde
    };
  }
  async trackRequest(t) {
    const {
      composerId: e,
      humanBubbleId: n
    } = t;
    if (!(Rl.localMode || !dL(this.privateInferenceEnablementService, "online-metrics") || !this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.enabled)) try {
      const r = this.composerDataService.getHandleIfLoaded(e);
      if (!r) return;
      const s = this.composerDataService.getComposerData(r);
      if (!s) return;
      const o = this.composerDataService.getComposerBubbleUntracked(r, n);
      if (!o) return;
      const a = o.requestId;
      if (!a) return;
      const l = this.composerDataService.getNextAiBubbles(r, {
          humanBubbleId: n
        }),
        c = new Map();
      for (const d of l) {
        if (d.codeBlocks) {
          for (const p of d.codeBlocks) if (p.uri && !c.has(p.uri.toString())) {
            const f = this.composerCodeBlockService.getComposerCodeBlock(r, p.uri, p.codeblockId);
            f?.diffId !== void 0 && f.lastAppliedAt !== void 0 && c.set(p.uri.toString(), {
              uri: p.uri,
              firstBubbleId: d.bubbleId
            });
          }
        }
        const h = d.toolFormerData;
        if (h?.tool === St.EDIT_FILE_V2) {
          const p = h.params,
            f = h.result;
          if (p instanceof zde && f instanceof U$e && p.noCodeblock === !0 && p.relativeWorkspacePath && f.afterContentId) {
            const g = r2n(p.relativeWorkspacePath, this.workspaceContextService, s);
            if (g) {
              const _ = g.toString();
              c.has(_) || c.set(_, {
                uri: g,
                firstBubbleId: d.bubbleId,
                noCodeblockData: {
                  beforeContentId: f.beforeContentId
                }
              });
            }
          }
        }
      }
      const u = (await Promise.all(Array.from(c.values()).map(async ({
        uri: d,
        firstBubbleId: h,
        noCodeblockData: p
      }) => {
        if (d.path.endsWith(".ipynb")) return;
        const f = await (async () => {
          if (!(await this.fileService.exists(d))) return {
            case: "contents",
            contents: null
          };
          let b;
          try {
            b = await this.composerTextModelService.createModelReference(d, s, !0);
            const y = b.object;
            return y.textEditorModel.isTooLargeForTokenization() || y.textEditorModel.isTooLargeForSyncing() || y.textEditorModel.getValueLength() > (this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.tooBigFileSizeBytes ?? 1e6) ? {
              case: "tooBig"
            } : {
              case: "contents",
              contents: y.textEditorModel.getValue()
            };
          } catch (y) {
            return this._composerLogService.error("[composer] error getting content of file", d, y), {
              case: "contents",
              contents: null
            };
          } finally {
            b?.dispose();
          }
        })();
        if (f.case === "tooBig") return {
          fsPath: d.fsPath,
          startContents: null,
          endContents: null,
          tooBig: !0
        };
        if (p) {
          const _ = p.beforeContentId ? await this.storageService.cursorDiskKVGet(p.beforeContentId) : void 0;
          return p.beforeContentId && _ === void 0 ? void 0 : {
            fsPath: d.fsPath,
            startContents: _ ?? null,
            endContents: f.contents,
            tooBig: !1
          };
        }
        const g = await this.composerCheckpointService.getFileContentsGivenBubbleId(this.composerDataService.getHandleIfLoaded(s.composerId), h, d);
        if (g.case !== "notFound") return {
          fsPath: d.fsPath,
          startContents: g.case === "contents" ? g.contents : (() => {
            const _ = g.case;
            return null;
          })(),
          endContents: f.contents,
          tooBig: !1
        };
      }))).filter(d => d !== void 0);
      this.onlineMetricsService.startTrackingRequest({
        requestId: a,
        files: u
      });
    } catch (r) {
      this._composerLogService.error("[OnlineMetricsTracker] Error tracking request:", r);
    }
  }
};
vGc = Ae([F(2, no), F(3, Slt), F(4, zIb), F(5, FM), F(6, Gbe), F(7, Vr), F(8, iMe), F(9, Fy), F(10, Xb), F(11, kr), F(12, yi), F(13, cs), F(14, zT), F(15, ES)], vGc), dTt(lo.ONLINE_METRICS, vGc), P2s(), E(), Ve(), Un(), kt(), Ja(), er(), jm(), Ss(), NA(), Jy(), Rs(), ao(), bs(), qf(), E(), Ve(), Qc(), wu(), E(), cMe(), B4e(), $4e();
var RnI = 5,
  PnI = 9e5;
function MnI(t) {
  return t.filter(_Gc).sort((e, n) => n.lastUpdatedAt - e.lastUpdatedAt).slice(0, RnI).map(e => e.id);
}
function _Gc(t) {
  return t.isLocal && !t.isArchived && !t.isSubagent;
}
function DnI(t, e, n) {
  if (t.maxMode === !0) return {
    kind: "ineligible",
    reason: "max_mode"
  };
  if (!xWc(t)) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  const i = t.selectedModels;
  if (i == null || i.length !== 1) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  const r = i[0];
  if (r === void 0) return {
    kind: "ineligible",
    reason: "not_single_model"
  };
  if (r.modelId === "default") return {
    kind: "eligible"
  };
  if (rYt(r.modelId, n)) return {
    kind: "ineligible",
    reason: "byok"
  };
  const s = e.find(l => l.name === r.modelId);
  if (s === void 0) return {
    kind: "ineligible",
    reason: "unknown_context_window"
  };
  const o = r.parameters?.find(l => l.id === "context")?.value,
    a = NnI(o) ?? s.contextTokenLimit;
  return typeof a != "number" || !Number.isFinite(a) || a <= 0 ? {
    kind: "ineligible",
    reason: "unknown_context_window"
  } : a >= PnI ? {
    kind: "ineligible",
    reason: "context_window_too_large",
    contextTokenLimit: a
  } : {
    kind: "eligible",
    contextTokenLimit: a
  };
}
function NnI(t) {
  if (t === void 0) return;
  const e = /^(\d+(?:\.\d+)?)([kmb])?$/i.exec(t.trim());
  if (e === null) return;
  const n = Number(e[1]),
    i = e[2]?.toLowerCase();
  let r = 1;
  i === "k" ? r = 1e3 : i === "m" ? r = 1e6 : i === "b" && (r = 1e9);
  const s = n * r;
  return Number.isFinite(s) && s > 0 ? s : void 0;
}
function LnI(t) {
  try {
    return OnI(t);
  } catch (e) {
    return t.structuredLogService.error("composer", "Failed to apply application-open recent composer model switch", e instanceof Error ? e : new Error(String(e)), {
      composerId: t.composerDataHandle.composerId,
      nudgeId: t.operation.nudgeId
    }), "retry";
  }
}
function OnI({
  analyticsService: t,
  byokSettings: e,
  composerDataHandle: n,
  ignoreLegacyMaxMode: i,
  isTargetBlocked: r,
  isTargetDisabled: s,
  modelConfigService: o,
  modelNudgesEnabled: a,
  operation: l,
  structuredLogService: c
}) {
  const u = o.fixupModelConfigForCurrentFlag(o.getEffectiveModelConfigForComposer(n)),
    d = LEb(u, i),
    h = d.selectedModels?.[0],
    p = l.targetModelConfig.selectedModels?.[0];
  if (p === void 0) return c.warn("composer", "Application-open recent composer model switch has no target", {
    composerId: n.composerId,
    nudgeId: l.nudgeId
  }), "permanent_skip";
  const f = p.modelId,
    g = o.getAvailableDefaultModels().some(S => S.name === f),
    b = yhs({
      modelNudgesEnabled: a,
      experimentName: l.experimentName
    }) ? Shs({
      experimentName: l.experimentName,
      isAutomaticNudge: !0,
      isTargetBlocked: r,
      isTargetDisabled: s,
      isTargetInCatalog: g
    }) : "user_opt_out";
  if (b !== void 0) return t.trackEvent("model_nudge.skipped", {
    nudgeId: l.nudgeId,
    skipReason: `recent_composer_${b}`,
    placement: "app_open_recent_composer"
  }), c.info("composer", "Skipped application-open recent composer model switch by policy", {
    composerId: n.composerId,
    nudgeId: l.nudgeId,
    reason: b,
    targetModel: f
  }), "permanent_skip";
  if (h !== void 0 && h.modelId === f && _lt(h.parameters, p.parameters) && (d.maxMode ?? !1) === (l.targetModelConfig.maxMode ?? !1)) return t.trackEvent("model_nudge.skipped", {
    nudgeId: l.nudgeId,
    skipReason: "recent_composer_already_on_target",
    placement: "app_open_recent_composer"
  }), c.info("composer", "Skipped application-open recent composer already on target", {
    composerId: n.composerId,
    nudgeId: l.nudgeId,
    targetModel: f
  }), "permanent_skip";
  const y = DnI(d, o.getAvailableDefaultModels(), e);
  return y.kind === "ineligible" ? (t.trackEvent("model_nudge.skipped", {
    nudgeId: l.nudgeId,
    skipReason: `recent_composer_${y.reason}`,
    placement: "app_open_recent_composer"
  }), c.info("composer", "Skipped application-open recent composer model switch", {
    composerId: n.composerId,
    currentModel: h?.modelId ?? d.modelName,
    contextTokenLimit: String(y.contextTokenLimit ?? "unknown"),
    nudgeId: l.nudgeId,
    reason: y.reason,
    targetModel: f
  }), y.reason === "unknown_context_window" ? "retry" : "permanent_skip") : (o.setModelConfigForComposer(n, l.targetModelConfig, void 0, {
    updateGlobalConfig: !1
  }), t.trackEvent("model_nudge.applied", {
    nudgeId: l.nudgeId,
    previousModel: h?.modelId ?? d.modelName,
    targetModel: f,
    trigger: "silent",
    placement: "app_open_recent_composer"
  }), c.info("composer", "Applied application-open recent composer model switch", {
    composerId: n.composerId,
    contextTokenLimit: String(y.contextTokenLimit ?? "unknown"),
    nudgeId: l.nudgeId,
    previousModel: h?.modelId ?? d.modelName,
    targetModel: f
  }), "applied");
}
$4e();
var VIb = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(), this.storageService = t, this.reactiveStorageService = e, this.authenticationService = n, this.experimentService = i, this.aiSettingsService = r, this.adminSettingsService = s, this.modelConfigService = o, this.analyticsService = a, this.structuredLogService = l, this.adapter = c, this.applying = new Map(), this.operation = this._register(tp(this.storageService, "applicationOpenRecentComposerModelSwitch")), this._register(Rve(this.operation, () => this.handleOperationChange())), this._register(this.authenticationService.onDidChangeAccessToken(() => this.handleOperationChange())), this._register(this.experimentService.onDidChangeGates(() => this.handleOperationChange()));
  }
  async applyPendingSwitch(t, e) {
    if (this._store.isDisposed) return;
    const n = this.getOwnedOperation();
    if (n === void 0 || !this.canProcess(n) || n.pendingAgentIds === null && (await this.ensureRecentComposersIdentified(n), this._store.isDisposed)) return;
    const i = this.getOwnedOperation();
    i === void 0 || i.pendingAgentIds === null || !i.pendingAgentIds.includes(t) || !this.canProcess(i) || (await this.applyOnce(i, t, e));
  }
  handleOperationChange() {
    const t = this.operation.get();
    if (t === null) {
      this.identification = void 0, this.newChatNudgeId = void 0;
      return;
    }
    t.surface === this.adapter.surface && this.canProcess(t) && (this.applyNewChat(t), t.pendingAgentIds === null ? this.ensureRecentComposersIdentified(t) : t.pendingAgentIds.length === 0 && this.clearOperation());
  }
  canProcess(t) {
    const e = this.authenticationService.getCurrentAuthId();
    if (e === void 0) return !1;
    if (t.authId !== e) return this.clearOperation(), !1;
    if (!this.experimentService.canEvaluateExperimentParamForIdentity(t.authId, VVi, "enabled")) return !1;
    const i = this.experimentService.getExperimentParam(VVi, "enabled", {
      disableExposureLog: !0
    });
    return i || this.clearOperation(), i;
  }
  applyNewChat(t) {
    if (this.newChatNudgeId === t.nudgeId) return;
    const e = this.adapter.getNewChatComposer?.();
    if (e === void 0) return;
    if (this.shouldPreventVisibleSwitch(t, e.composerId)) {
      this.recordVisibleComposerSkip(t, e.composerId), this.newChatNudgeId = t.nudgeId;
      return;
    }
    this.applySwitch(t, e.composerDataHandle) !== "retry" && (this.newChatNudgeId = t.nudgeId);
  }
  ensureRecentComposersIdentified(t) {
    if (t.pendingAgentIds !== null) return Promise.resolve();
    if (this.identification?.nudgeId === t.nudgeId) return this.identification.promise;
    let e;
    return e = this.identifyRecentComposers(t).catch(n => {
      this.structuredLogService.error("composer", "Failed to identify application-open recent composers", n instanceof Error ? n : new Error(String(n)), {
        nudgeId: t.nudgeId,
        surface: this.adapter.surface
      });
    }).finally(() => {
      this.identification?.promise === e && (this.identification = void 0);
    }), this.identification = {
      nudgeId: t.nudgeId,
      promise: e
    }, e;
  }
  async identifyRecentComposers(t) {
    if (await this.adapter.whenRecentComposersReady(), this._store.isDisposed) return;
    const e = this.getOwnedOperation();
    if (e === void 0 || e.nudgeId !== t.nudgeId || e.pendingAgentIds !== null || !this.canProcess(e)) return;
    const n = this.adapter.getRecentComposerHeaders(),
      i = this.adapter.getVisibleComposerId(),
      r = i !== void 0 && this.shouldPreventVisibleSwitch(e, i),
      s = n.find(c => c.id === i);
    r && i !== void 0 && s !== void 0 && _Gc(s) && this.recordVisibleComposerSkip(e, i);
    const o = r ? n.filter(c => c.id !== i) : n,
      a = MnI(o),
      l = {
        ...e,
        pendingAgentIds: a
      };
    this.setOperation(a.length === 0 ? null : l), this.structuredLogService.info("composer", "Identified application-open recent composers", {
      nudgeId: e.nudgeId,
      selectedComposerIds: a,
      surface: this.adapter.surface
    }), !r && i !== void 0 && a.includes(i) && (await this.applyOnce(l, i));
  }
  applyOnce(t, e, n) {
    const i = `${t.nudgeId}:${e}`,
      r = this.applying.get(i);
    if (r !== void 0) return r;
    let s;
    return s = this.applyIdentifiedPendingSwitch(t, e, n).finally(() => this.applying.delete(i)), this.applying.set(i, s), s;
  }
  async applyIdentifiedPendingSwitch(t, e, n) {
    const i = this.adapter.getRecentComposerHeaders().find(o => o.id === e);
    if (i === void 0 || !_Gc(i)) {
      this.consumePendingComposer(t, e);
      return;
    }
    const r = n === void 0 ? await this.adapter.loadComposer(e) : void 0;
    if (this._store.isDisposed) {
      r?.dispose();
      return;
    }
    const s = n ?? r?.composerDataHandle;
    if (s !== void 0) try {
      const o = this.getOwnedOperation();
      if (o === void 0 || o.nudgeId !== t.nudgeId || o.pendingAgentIds === null || !o.pendingAgentIds.includes(e) || !this.canProcess(o)) return;
      if (this.shouldPreventVisibleSwitch(o, e)) {
        this.recordVisibleComposerSkip(o, e), this.consumePendingComposer(o, e);
        return;
      }
      this.applySwitch(o, s) !== "retry" && this.consumePendingComposer(o, e);
    } finally {
      r?.dispose();
    }
  }
  applySwitch(t, e) {
    const n = t.targetModelConfig.selectedModels?.[0]?.modelId ?? "";
    return LnI({
      analyticsService: this.analyticsService,
      byokSettings: this.reactiveStorageService.applicationUserPersistentStorage,
      composerDataHandle: e,
      ignoreLegacyMaxMode: this.reactiveStorageService.applicationUserPersistentStorage.hasTokenBasedPricing === !0,
      isTargetBlocked: this.adminSettingsService.isModelBlocked(n),
      isTargetDisabled: this.aiSettingsService.isModelDisabled(n),
      modelConfigService: this.modelConfigService,
      modelNudgesEnabled: Lh(this.storageService, "modelNudgesEnabled"),
      operation: t,
      structuredLogService: this.structuredLogService
    });
  }
  shouldPreventVisibleSwitch(t, e) {
    return this.adapter.getVisibleComposerId() === e && n3f({
      experimentName: t.experimentName,
      gateEnabled: this.experimentService.checkFeatureGate(NEb, {
        disableExposureLog: !1
      })
    });
  }
  consumePendingComposer(t, e) {
    const n = this.getOwnedOperation();
    if (n === void 0 || n.nudgeId !== t.nudgeId || n.pendingAgentIds === null) return;
    const i = n.pendingAgentIds.filter(r => r !== e);
    this.setOperation(i.length === 0 ? null : {
      ...n,
      pendingAgentIds: i
    });
  }
  recordVisibleComposerSkip(t, e) {
    this.analyticsService.trackEvent("model_nudge.skipped", {
      nudgeId: t.nudgeId,
      skipReason: "recent_composer_already_visible",
      placement: "app_open_recent_composer"
    }), this.structuredLogService.info("composer", "Skipped application-open model switch for visible composer", {
      composerId: e,
      nudgeId: t.nudgeId,
      surface: t.surface
    });
  }
  getOwnedOperation() {
    const t = this.operation.get();
    return t?.surface === this.adapter.surface ? t : void 0;
  }
  setOperation(t) {
    gg(this.storageService, "applicationOpenRecentComposerModelSwitch", t);
  }
  clearOperation() {
    this.setOperation(null);
  }
};
Hl();
var KIb = Qn("applicationOpenRecentComposerModelSwitchService"),
  bGc = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      if (super(), this.composerDataService = n, u.isGlass) {
        this.coordinator = void 0;
        return;
      }
      this.coordinator = this._register(new VIb(t, e, i, r, s, o, a, l, c, {
        surface: "ide",
        whenRecentComposersReady: () => this.composerDataService.whenInitialComposerDataLoaded(),
        getRecentComposerHeaders: () => this.composerDataService.allComposersData.allComposers.map(BnI),
        getVisibleComposerId: () => this.composerDataService.selectedComposerIdIfAvailable,
        loadComposer: async d => {
          const h = this.composerDataService.getHandleIfLoaded(d) ?? (await this.composerDataService.getComposerHandleById(d));
          return h === void 0 ? void 0 : {
            composerDataHandle: h,
            dispose: () => {}
          };
        }
      }));
    }
    applyPendingSwitchBeforeOpen(t) {
      return this.coordinator?.applyPendingSwitch(t) ?? Promise.resolve();
    }
  };
bGc = Ae([F(0, yi), F(1, ia), F(2, no), F(3, ts), F(4, Pr), F(5, LE), F(6, fb), F(7, Om), F(8, Zr), F(9, qh), F(10, cs)], bGc);
function FnI(t) {
  return t.createdFromBackgroundAgent === void 0 && t.isEphemeral !== !0;
}
function BnI(t) {
  return {
    id: t.composerId,
    isArchived: t.isArchived === !0,
    isLocal: FnI(t),
    isSubagent: t.subagentInfo?.parentComposerId !== void 0 || t.isBestOfNSubcomposer === !0,
    lastUpdatedAt: t.lastUpdatedAt ?? t.createdAt
  };
}
Cn(KIb, bGc, 1), E(), I$(), UBt(), Da(), Sn(), fs(), Un(), wr(), E(), kt();
var YIb = Qn("agentHostSkillCatalogService");
L2i(), xw(), uKt();
var UnI = [H4e.USER, H4e.WORKSPACE, H4e.NESTED_WORKSPACE, H4e.BUILT_IN],
  XIb = new Set(["user", "team", "builtin"]),
  yGc = class {
    constructor(t, e, n) {
      this._agentSkillsService = t, this._workspaceContextService = e, this._fileService = n;
    }
    listSkills() {
      if (!this._agentSkillsService.hasAgentSkillsSnapshot()) return;
      const t = this._workspaceContextService.getWorkspace().folders,
        e = t.map(l => iR(l.uri, !0, !1)),
        n = e.map(zpe),
        i = WnI(n),
        r = t.map((l, c) => ({
          path: n[c],
          pathCaseSensitive: this._fileService.hasCapability(l.uri, 1024),
          index: c,
          qualifier: i[c]
        })),
        s = this._agentSkillsService.getAgentSkills().filter(l => bcs(l, "local")).map(l => {
          const c = zpe(l.fullPath),
            u = yRn(c, r);
          return {
            skill: l,
            fullPath: c,
            name: c.split("/").at(-2) ?? c,
            rootIndex: u?.index ?? -1,
            ...jnI(l, c, u)
          };
        }),
        o = $nI(s),
        a = HnI(s);
      return new _bl({
        skills: s.map((l, c) => new bbl({
          skill: new a$o(l.skill),
          qualifiedName: a[c],
          isDefault: o.get(l.name) === l,
          source: l.source
        })),
        workspacePaths: e
      });
    }
  };
yGc = Ae([F(0, aPn), F(1, kr), F(2, Vr)], yGc);
function jnI(t, e, n) {
  if (n === void 0 && t.plugin === void 0 && $be(e)) return {
    source: H4e.BUILT_IN,
    qualifiers: ["builtin"]
  };
  if (t.plugin !== void 0 || t.pluginId !== void 0) return {
    source: H4e.PLUGIN,
    qualifiers: QIb([t.plugin ?? "plugin"])
  };
  if (n === void 0) return {
    source: H4e.USER,
    qualifiers: ["user"]
  };
  const i = /^(?:(.+?)\/)?\.[^/]+\/skills\//i.exec(e.slice(n.path.length + 1));
  if (i !== null && i[1] === void 0) return {
    source: H4e.WORKSPACE,
    qualifiers: [n.qualifier]
  };
  const r = i?.[1];
  return {
    source: H4e.NESTED_WORKSPACE,
    qualifiers: r === void 0 ? [] : QIb([r, `${n.qualifier}/${r}`])
  };
}
function QIb(t) {
  return t.filter(e => !XIb.has(e));
}
function $nI(t) {
  const e = [...t].sort((i, r) => i.rootIndex - r.rootIndex || cZ(i.fullPath, r.fullPath)),
    n = new Map();
  for (const i of UnI) for (const r of e) r.source === i && !n.has(r.name) && r.skill.parseError === void 0 && !r.skill.disableUserInvocation && n.set(r.name, r);
  return n;
}
function HnI(t) {
  const e = t.map(i => {
      const r = i.fullPath.slice(0, i.fullPath.lastIndexOf("/"));
      return [...new Set([...i.qualifiers, r.slice(0, r.lastIndexOf("/"))])];
    }),
    n = t.map(() => 0);
  for (;;) {
    const i = t.map((o, a) => `${e[a][n[a]]}:${o.name}`),
      r = new Map();
    for (const o of i) r.set(o, (r.get(o) ?? 0) + 1);
    const s = i.flatMap((o, a) => (r.get(o) ?? 0) > 1 && n[a] < e[a].length - 1 ? [a] : []);
    if (s.length === 0) return i;
    for (const o of s) n[o]++;
  }
}
function WnI(t) {
  const e = t.map(n => n.split("/").filter(i => i.length > 0));
  return e.map((n, i) => {
    for (let r = 1; r <= n.length; r++) {
      const s = n.slice(-r).join("/"),
        o = e.some((a, l) => l !== i && `/${a.join("/")}`.endsWith(`/${s}`));
      if (!XIb.has(s) && !o) return s;
    }
    return t[i];
  });
}
Cn(YIb, yGc, 1), E(), ju(), og(), Mu(), Lu(), qn(), l2(), Ns(), gu(), za(), fo(), vs(), ba(), Oa(), Yi(), Gl(), Ri(), Eo(), Sn(), ta(), Fd(), lf(), Js(), hf(), Vp(), NB(), Ep(), Wm(), ss(), M_(), ds(), Vi(), A_(), wg(), _d(), hb(), fs(), kt(), nu(), g2(), E(), kt();
var $sn = Qn("localAgentStorageService");
Xi(), cI(), oT(), Gs(), kc(), au(), Gu(), Ja(), Fae(), wu(), er(), g_(), wr(), $J(), ug(), cd(), OV(), D4e(), Ss(), tat(), j1(), E(), qu(), fo(), qc(), Bf(), Pm(), cCt(), uSt(), Un(), kt(), wr(), Js(), Ve();
var ZIb = Qn("symbolContextService");
async function JIb(t) {
  const e = await t(),
    n = new Zve(e, ""),
    i = n.references.map(r => r.link);
  return n.dispose(), i;
}
var SGc = class {
  constructor(t, e, n) {
    this._textModelService = t, this._workspaceContextService = e, this._languageFeaturesService = n, this.DEFAULT_TIMEOUT = 1e4;
  }
  async getSymbolContextForSymbolAtThisPositionProto({
    symbol: t,
    model: e,
    ctxtInfo: n,
    cancellationOptions: i
  }) {
    const r = new Al(),
      s = i?.token ?? r.token,
      o = i?.timeout ?? this.DEFAULT_TIMEOUT;
    let a;
    try {
      e || (a = await this._textModelService.createModelReference(t.uri));
      const l = e ?? a.object.textEditorModel,
        c = new rr(t.position.lineNumber, t.position.column),
        [u, d, h] = await Promise.all([this.getDefinitions(l, c, s), this.getImplementations(l, c, s), this.getHover(l, c, s)]);
      if (u.length === 0) return;
      const p = this.findOriginalSymbolRange(u),
        f = p ? l.getValueInRange(p) : "",
        g = this.filterImplementations(u, d),
        [_, b] = await Promise.all([this.processSymbols(u, h, f, s), this.processSymbols(g, null, f, s)]);
      return {
        originalSymbolNameAndSymbolRange: {
          name: f,
          range: p ?? new zt(0, 0, 0, 0)
        },
        definitions: _,
        hoverDetails: h ? this.parseHoverDetails(h) : void 0,
        implementations: b
      };
    } finally {
      x1(r, a);
    }
  }
  async getDefinitions(t, e, n) {
    return JIb(() => mot(this._languageFeaturesService.definitionProvider, t, e, !1, n));
  }
  async getImplementations(t, e, n) {
    return JIb(() => e0i(this._languageFeaturesService.implementationProvider, t, e, !1, n));
  }
  async getHover(t, e, n) {
    const i = this._languageFeaturesService.hoverProvider.ordered(t);
    for (let r = 0; r < i.length; r += 3) {
      const s = i.slice(r, r + 3),
        a = (await Promise.all(s.map(l => l.provideHover(t, e, n)))).find(l => l !== void 0);
      if (a) return a;
    }
  }
  findOriginalSymbolRange(t) {
    return t.find(e => e.originSelectionRange)?.originSelectionRange;
  }
  filterImplementations(t, e) {
    return e.filter(n => !t.some(i => zt.areIntersecting(i.range, n.range))).slice(0, 10);
  }
  async processSymbols(t, e, n, i) {
    return Promise.all(t.map(async r => {
      let s;
      try {
        s = await this._textModelService.createModelReference(r.uri);
        const o = this.getExpandedRange(r.range, e),
          a = s.object.textEditorModel.getValueInRange(o),
          c = `\`\`\`${s.object.textEditorModel.getLanguageId()}
${a}
\`\`\``;
        return new Zii({
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(r.uri),
          textInSymbolRange: c,
          symbol: new Qii({
            name: n,
            range: r.range
          }),
          uriComponents: r.uri
        });
      } finally {
        s?.dispose();
      }
    }));
  }
  getExpandedRange(t, e) {
    return e ? new zt(t.startLineNumber, 1, t.endLineNumber + 4, 1) : new zt(t.startLineNumber - 8, 1, t.endLineNumber + 2, 8);
  }
  parseHoverDetails(t) {
    const e = t.contents[0].value ?? "",
      n = t.contents.slice(1).map(i => i.value);
    return new S9o({
      codeDetails: e,
      markdownBlocks: n
    });
  }
};
SGc = Ae([F(0, zh), F(1, kr), F(2, Dd)], SGc), Cn(ZIb, SGc, 1), Rs(), Iie(), uI(), E(), Xn();
var GnI = 5e3;
function exb(t) {
  return t === "enabled";
}
function qnI(t, e) {
  const n = t.endsWith(`

`) ? "" : t.endsWith(`
`) ? `
` : `

`;
  return `${t}${n}---

${e.markdown}`;
}
function txb(t) {
  const e = t.path.replace(/\.(md|json)$/i, "");
  return t.with({
    path: `${e}.prompt-quality.json`
  });
}
async function nxb({
  agentHostProviderService: t,
  conversationId: e,
  logService: n,
  logPrefix: i
}) {
  try {
    return await Xd(t.fetchPromptQualityReport({
      conversationId: e
    }), GnI, () => n.warn(`${i}: agent host did not answer for the prompt-quality report; exporting without it`));
  } catch (r) {
    n.warn(`${i}: prompt-quality report unavailable`, r);
    return;
  }
}
kie(), x2(), xw(), Nd(), $o(), ao(), bd(), Iv(), qf(), sh(), Yy(), A2(), TE(), hle(), jm(), Tul(), mAn(), cVe(), ul(), E(), TE(), Ef(), Su(), za(), ta(), S$(), cG();
async function ixb(t, e, n) {
  if (t.version !== 1) throw new Error(`Unsupported export version: ${t.version}`);
  const {
      storageService: i,
      composerService: r,
      composerDataService: s,
      instantiationService: o,
      selectedContextService: a,
      structuredLogService: l
    } = n,
    c = xi(),
    u = t.name || "Chat",
    d = u.match(/^\((\d+)\)\s+(.+)$/),
    h = d ? `(${parseInt(d[1], 10) + 1}) ${d[2]}` : `(1) ${u}`,
    p = mg.fromBinary(P3(t.conversationState).buffer);
  p.goalState = void 0;
  const f = new Map();
  for (const [w, T] of Object.entries(t.blobs)) f.set(w, new Uint8Array(P3(T).buffer));
  const g = {
      getBlob: async (w, T) => {
        const I = f.get(av(T));
        if (!I) throw new Error(`Missing blob in import payload: ${av(T)}`);
        return I;
      },
      hasBlobCached: w => f.has(av(w))
    },
    _ = new UD(i, c),
    b = Yp(),
    y = await fze(p, g);
  await Promise.all(y.map(async w => {
    const T = await g.getBlob(b, w);
    await _.setBlob(b, w, T);
  }));
  const S = await r.createComposer({
    skipSelect: !0,
    partialState: {
      composerId: c,
      workspaceIdentifier: e
    }
  });
  if (!S) throw new Error("Failed to create composer for imported chat");
  const k = await Hpe({
    conversationState: p,
    blobStore: g,
    instantiationService: o,
    selectedContextService: a,
    structuredLogService: l,
    enableLazyStepLoading: !0,
    onlyLastStepForCompletedTurns: !1,
    lastTurnPending: !0
  });
  return S.weakHandle.setData("conversationState", p), S.weakHandle.setData("conversationMap", k.conversationMap), S.weakHandle.setData("fullConversationHeadersOnly", k.conversationHeaders), S.weakHandle.setData("todos", k.todos), S.weakHandle.setData("status", "completed"), S.weakHandle.setData("name", h), await s.saveComposers(), await i.flush(), {
    composerId: c,
    importName: h
  };
}
tDe(), uss(), mI(), jB(), E(), Un(), kt(), ds(), ED(), Ve();
var sKi = Qn("AIFeedbackOpenService"),
  kGc = class extends at {
    constructor(t, e, n) {
      super(), this.layoutService = t, this.instantiationService = e, this.commandService = n, this.storageId = "aiFeedback.open.service", this.popupListeners = [], this.closePopupListeners = [], this.openPopup = () => {
        for (let i of this.popupListeners) i(this.layoutService, this.instantiationService, this.commandService);
      }, this.closePopup = () => {
        for (let i of this.closePopupListeners) i();
      }, this.addPopupListener = i => {
        this.popupListeners.push(i);
      }, this.addClosePopupListener = i => {
        this.closePopupListeners.push(i);
      };
    }
    dispose() {
      super.dispose();
    }
  };
kGc = Ae([F(0, WI), F(1, _n), F(2, sr)], kGc), Cn(sKi, kGc, 1), MTt(), nme(), j4(), sDe(), OE(), xv(), KIt(), ex(), eXt(), sTe(), zIt(), D$(), g1(), E(), Ve(), Rr(), Js(), Vi(), oT();
var rxb = new pn("composer.isCursorOnLint", !1),
  znI = new Map([[Qu.Error, 0], [Qu.Warning, 1], [Qu.AI, 2]]);
function sxb(t, e) {
  const n = t.getModel(),
    i = t.getPosition();
  if (!n || !i) return;
  let r,
    s = 1 / 0;
  for (const o of e.read({
    resource: n.uri
  })) {
    const a = znI.get(o.severity);
    a !== void 0 && a < s && zt.containsPosition(o, i) && (r = o, s = a);
  }
  return r;
}
var oKi = class extends at {
  constructor(t, e, n) {
    super(), this.editor = t, this.markerService = n, this.cursorOnLint = rxb.bindTo(e), this._register(t.onDidChangeCursorPosition(() => this.update())), this._register(t.onDidChangeModel(() => this.update())), this._register(n.onMarkerChanged(i => {
      const r = t.getModel();
      r && i.some(s => Xc(s, r.uri)) && this.update();
    })), this.update();
  }
  update() {
    this.cursorOnLint.set(sxb(this.editor, this.markerService) !== void 0);
  }
};
oKi.ID = "editor.contrib.composerCursorOnLint", oKi = Ae([F(1, Dr), F(2, q3)], oKi), PJ(), JEt(), E(), TE(), Ef(), Su(), Hu(), Xn(), za(), ba(), yy(), Smn(), QQa(), S$(), eaf(), cG(), dTi();
var VnI = 1440 * 60 * 1e3,
  KnI = 10080 * 60 * 1e3,
  wGc = "agentKvGC:rootlessMessageRows",
  tXs = 500,
  aKi = "bubbleId:",
  YnI = 128 * 1024 * 1024,
  XnI = 1e6;
function QnI(t) {
  const e = new Map();
  let n = 0;
  return {
    getBlob: async (i, r) => {
      const s = av(r),
        o = e.get(s);
      if (o !== void 0) return e.delete(s), e.set(s, o), o;
      const a = await t.getBlob(i, r);
      if (a === void 0) return new Uint8Array(0);
      const l = e.get(s);
      e.set(s, a), n += a.byteLength - (l?.byteLength ?? 0);
      for (const [c, u] of e) {
        if (n <= YnI) break;
        e.delete(c), n -= u.byteLength;
      }
      return a;
    }
  };
}
var djn = Array.from({
    length: 256
  }, (t, e) => e.toString(16).padStart(2, "0")),
  oxb = /^[0-9a-f]{64}$/,
  Ypt = 31,
  ZnI = 16;
function axb(t) {
  return t <= 57 ? t - 48 : t - 87;
}
function lxb(t, e, n) {
  for (let i = 0; i < Ypt; i++) e[n + i] = axb(t.charCodeAt(2 + 2 * i)) << 4 | axb(t.charCodeAt(3 + 2 * i));
}
function JnI(t, e, n) {
  for (let i = 0; i < Ypt; i++) {
    const r = t[e + i] - n[i];
    if (r !== 0) return r;
  }
  return 0;
}
var eiI = class hfy {
  constructor() {
    this.packedBySlice = [], this.otherIds = new Set(), this.count = 0;
  }
  static async take(e, n) {
    const i = new hfy();
    for (let r = 0; r < djn.length; r++) n(r, djn.length), i.addSlice(r, await e.cursorDiskKVGetPrefixKeys(nxn + djn[r]));
    return i;
  }
  get size() {
    return this.count;
  }
  get sliceCount() {
    return djn.length + 1;
  }
  has(e) {
    if (!oxb.test(e)) return this.otherIds.has(e);
    const n = this.packedBySlice[parseInt(e.slice(0, 2), 16)];
    if (n === void 0) return !1;
    const i = new Uint8Array(Ypt);
    lxb(e, i, 0);
    let r = 0,
      s = n.length / Ypt - 1;
    for (; r <= s;) {
      const o = r + s >>> 1,
        a = JnI(n, o * Ypt, i);
      if (a === 0) return !0;
      a < 0 ? r = o + 1 : s = o - 1;
    }
    return !1;
  }
  idsOf(e) {
    if (e === djn.length) return [...this.otherIds];
    const n = this.packedBySlice[e],
      i = [];
    for (let r = 0; n !== void 0 && r < n.length; r += Ypt) i.push(djn[e] + av(n.subarray(r, r + Ypt)));
    return i;
  }
  addSlice(e, n) {
    const i = [];
    for (const s of n) {
      const o = s.slice(nxn.length);
      oxb.test(o) ? i.push(o) : this.otherIds.add(o);
    }
    i.sort();
    const r = new Uint8Array(i.length * Ypt);
    for (let s = 0; s < i.length; s++) lxb(i[s], r, s * Ypt);
    this.packedBySlice[e] = r, this.count += n.length;
  }
};