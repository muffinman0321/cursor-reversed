var Iuu = class extends at {
  constructor(t, e, n, i) {
    super(), this._textFileService = t, this._glassAlertDialogService = e, this._notificationService = n, this._logService = i, this._pendingConflictPrompts = new lZ(), this._previousSaveErrorHandler = this._textFileService.files.saveErrorHandler, this._textFileService.files.saveErrorHandler = this;
  }
  onSaveError(t, e, n) {
    if (t instanceof vA && t.fileOperationResult === Ude.FILE_MODIFIED_SINCE && this._isExplicitSave(n)) {
      this._showSaveConflictPrompt(e, n);
      return;
    }
    this._showGenericSaveError(t, e);
  }
  dispose() {
    this._textFileService.files.saveErrorHandler === this && (this._textFileService.files.saveErrorHandler = this._previousSaveErrorHandler), this._pendingConflictPrompts.clear(), super.dispose();
  }
  _isExplicitSave(t) {
    return t.reason === void 0 || t.reason === 1;
  }
  _showSaveConflictPrompt(t, e) {
    this._pendingConflictPrompts.has(t.resource) || (this._pendingConflictPrompts.add(t.resource), this._doShowSaveConflictPrompt(t, e).finally(() => {
      this._pendingConflictPrompts.delete(t.resource);
    }));
  }
  async _doShowSaveConflictPrompt(t, e) {
    const n = await this._glassAlertDialogService.prompt({
      title: D("glassSaveConflictTitle", "Failed to save '{0}'", Ta(t.resource)),
      description: D("glassSaveConflictMessage", "Failed to save '{0}': The content of the file is newer. Do you want to overwrite the file with your changes?", Ta(t.resource)),
      suggestedAction: {
        label: D("glassSaveConflictOverwrite", "Overwrite"),
        result: "overwrite"
      },
      normalAction: {
        label: D("glassSaveConflictDiscard", "Discard Changes"),
        result: "discard"
      },
      regretAction: {
        label: D("glassSaveConflictCancel", "Cancel"),
        result: "cancel"
      },
      onDismissResult: "cancel"
    });
    if (n === "overwrite") {
      await this._saveIgnoringModifiedSince(t, e);
      return;
    }
    n === "discard" && (await this._discardLocalChanges(t));
  }
  async _saveIgnoringModifiedSince(t, e) {
    try {
      await t.save({
        ...e,
        ignoreModifiedSince: !0,
        reason: 1
      });
    } catch (n) {
      this._logService.error("[GlassTextFileSaveErrorHandler] Failed to overwrite file after save conflict", t.resource.toString(), n), this._notificationService.error(D("glassSaveConflictOverwriteFailed", "Failed to overwrite '{0}': {1}", Ta(t.resource), Gg(n)));
    }
  }
  async _discardLocalChanges(t) {
    try {
      await t.revert();
    } catch (e) {
      this._logService.error("[GlassTextFileSaveErrorHandler] Failed to discard local changes after save conflict", t.resource.toString(), e), this._notificationService.error(D("glassSaveConflictDiscardFailed", "Failed to discard changes in '{0}': {1}", Ta(t.resource), Gg(e)));
    }
  }
  _showGenericSaveError(t, e) {
    this._notificationService.notify({
      severity: ii.Error,
      message: D({
        key: "glassGenericSaveError",
        comment: ["{0} is the resource that failed to save and {1} the error message"]
      }, "Failed to save '{0}': {1}", Ta(e.resource), Gg(t, !1))
    });
  }
};
Iuu = Ae([F(0, lv), F(1, zX), F(2, el), F(3, Lc)], Iuu), E(), QXt(), EYe(), EL(), _I(), s0(), vv(), kt(), YT(), Dw(), Cu(), fu(), Sd();
var xuu = class extends UQs {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(t.vscodeService, e, n.vscodeService, i.vscodeService, r.vscodeService, s.vscodeService, o, a.vscodeService, l, c.vscodeService, u.vscodeService, d.vscodeService), this._workspaceContextService = h, this._commandBridgeService = p;
  }
  revealRegisteredChannelInOutputView(t) {}
  async showChannel(t, e) {
    this.setActiveOutputChannelById(t) && UCx({
      workspaceContextService: this._workspaceContextService,
      commandBridgeService: this._commandBridgeService
    }, t, e);
  }
};
xuu = Ae([F(0, Vu), F(1, _n), F(2, Bxt), F(3, Lc), F(4, Ftc), F(5, KBe), F(6, bb), F(7, QD), F(8, Ljn), F(9, S7), F(10, a_), F(11, jC), F(12, J_), F(13, ll)], xuu), E(), Ns(), Sd(), HFi();
var EOx = class extends AYs {
  computeOwnsGlobalStyles(t) {
    return t.getWorkbenchState() === V3o.EMPTY;
  }
  initializeFileIconTheme(t) {
    return this.setFileIconTheme(EVi, void 0);
  }
  shouldRestoreColorThemeOnConfigurationChange(t) {
    return !1;
  }
  onHostColorSchemeChanged() {}
  getEffectiveColorThemeSettingsId() {
    return this._glassWorkbenchColorThemeSettingsId ?? super.getEffectiveColorThemeSettingsId();
  }
  applyGlassTheme(t) {
    return this.colorThemeSequencer.queue(async () => {
      const e = t.syntaxTheme;
      if (e !== void 0 && !(e instanceof iEe)) throw new Error("Syntax theme override must be ColorThemeData");
      e && (await e.ensureLoaded(this.extensionResourceLoaderService));
      const n = this.colorThemeRegistry.findThemeBySettingsId(t.baseSettingsId) ?? this.colorThemeSyntaxBase ?? this.currentColorTheme;
      await n.ensureLoaded(this.extensionResourceLoaderService), n.setCustomizations(this.settings), this._glassColors = t.colors, this._precomputedGlassColors = t.precomputedColors, this._glassColorScheme = t.colorScheme, this._glassWorkbenchColorThemeSettingsId = t.baseSettingsId, this.colorThemeSyntaxOverride = e, await this.applyTheme(n, void 0);
    });
  }
  applyColorCustomizations() {
    if (this._glassColors) {
      this.applyThemeColorOverrides();
      return;
    }
    super.applyColorCustomizations();
  }
  applyThemeColorOverrides() {
    this._precomputedGlassColors && (this._glassColorScheme !== void 0 && this.currentColorTheme.syncGlassColorScheme(this._glassColorScheme), this.currentColorTheme.setCustomColors(this.settings.colorCustomizations), this.currentColorTheme.mergeGlassColorOverrides(this._precomputedGlassColors));
  }
  persistColorTheme(t, e) {}
  updateDynamicCSSRules(t) {}
  applyColorThemeClassNames(t) {}
  getFileIconThemeRestoreMatch() {
    const t = this.fileIconThemeRegistry.findThemeById(EVi);
    return {
      theme: t,
      isCurrent: !!t && t.id === this.currentFileIconTheme.id
    };
  }
  getFileIconClassTarget() {
    return Ut.document.body;
  }
  applyProductIconThemeStyles(t) {}
};
E(), Ve(), Sd(), My_(), xc();
function IOx(t) {
  return !(!(t.sourceId !== void 0) || t.hasProgress || t.priority === $S.SILENT);
}
var Auu = class extends at {
  constructor(t, e, n, i) {
    super(), this._notificationRouterService = n, this._bufferService = i;
    const r = e.getWorkspace().id;
    this._register(t.onDidChangeNotification(s => {
      const o = hzb(r, s.item);
      if (IOx(s.item)) switch (s.kind) {
        case 0:
        case 1:
          this._bufferService.upsert(s.item, {
            toastKey: o,
            workspaceId: r
          });
          return;
        case 3:
          this._bufferService.evict({
            toastKey: o,
            workspaceId: r
          });
          return;
        case 2:
          return;
        default:
          {
            const a = s.kind;
            throw new Error(`Unhandled NotificationChangeType: ${a}`);
          }
      }
      (s.kind === 1 || s.kind === 3) && this._bufferService.evict({
        toastKey: o,
        workspaceId: r
      }), this._notificationRouterService.routeNotification(r, s.kind, s.item);
    })), this._register(On(() => this._bufferService.evictWorkspace(r)));
  }
};
Auu = Ae([F(1, J_), F(2, pou), F(3, Z9s)], Auu), E(), Un(), kt();
var ger = Qn("aboutSurfaceInfo"),
  xOx = class {
    constructor() {
      this.layoutLabel = "IDE";
    }
  };
Cn(ger, xOx, 1), Gu(), aN(), DF(), E(), kce();
var Ruu = class {
  constructor(t) {
    this.modalService = t;
  }
  tryConfirm(t) {
    return t.kind === "streamingAgents" ? new Promise(e => {
      this.modalService.openModal("quit-streaming-agents", {
        shutdownKind: t.shutdownKind,
        onResolve: n => {
          this.modalService.closeModal("quit-streaming-agents"), e(n);
        }
      });
    }) : new Promise(e => {
      this.modalService.openModal("quit-background-terminals", {
        primaryLabel: t.primaryLabel,
        onResolve: n => {
          this.modalService.closeModal("quit-background-terminals"), e(n);
        }
      });
    });
  }
};
Ruu = Ae([F(0, Nw)], Ruu), fdt(), FPn(), A7t(), E();
var AOx = class {
  constructor() {
    this.treatsContentEditableAsNativeTextInput = !0, this.alwaysHidesInlineDiffDecorations = !0, this.positionsCppPreviewBoxFromLineLayout = !0;
  }
};
b_s(), E(), OM(), ul(), gv(), Bm();
var ROx = "side_chat";
function POx(t) {
  return t.subagentParentId !== void 0 && t.subagentTypeName === ROx;
}
function MOx(t) {
  return (t.fullConversationHeadersOnly?.length ?? 0) > 0 || (t.conversationState?.turns?.length ?? 0) > 0 || (t.conversationCheckpointLastUpdatedAt ?? 0) > 0;
}
var Puu = class {
  constructor(t, e) {
    this.glassActiveAgentService = t, this.agentRepositoryService = e, this.addToChat = {
      commandId: mle,
      label: "Add to Chat",
      keybindingLabel: "\u2318L",
      acceptsSelectionRange: !0
    }, this.secondary = {
      commandId: XZt,
      label: "Add to Side Chat",
      acceptsSelectionRange: !0,
      isAvailable: () => this.canShowAskInSideChat()
    }, this.showsQuickEdit = !1, this.hidesWhileCppSuggests = !1, this.anchorsToSelectionEnd = !0;
  }
  canShowAskInSideChat() {
    const t = this.glassActiveAgentService.getActiveAgentId();
    return t ? ult(this.agentRepositoryService, t, e => e.header.source !== "draft" && e.header.source !== "cloud" && !POx(e.header) && MOx(e.composerDataHandle.data)) ?? !1 : !1;
  }
};
Puu = Ae([F(0, Jp), F(1, oa)], Puu), E(), qt(), Ve(), Qc(), wu(), Alt(), ul(), vT(), dTe(), Hze(), zat(), i7(), Jy(), Rs(), bs(), Bh(), FO(), CEe(), zO(), UYv(), Fb(), ire(), fu(), E(), lp(), Eo(), E(), Hu();
function DOx(t) {
  return t.cloudSource === Ll.AUTOMATIONS || t.createdFromLocalScheduledTask !== void 0;
}
ZB();
var dty = new Set();
function NOx(t) {
  return t.source === "local" || t.source === "cloud" || t.source === "claude-code";
}
function LOx(t, {
  hasCapabilityNotification: e
}) {
  const n = t.status.value,
    i = RIi({
      status: n,
      source: t.source,
      isArchived: t.isArchived.value
    }),
    r = QNI({
      isRunning: i === "progress",
      hasUnreadMessages: t.hasUnreadMessages.value,
      hasCapabilityNotification: e,
      isAutomationRun: DOx(t)
    }),
    s = _hf({
      status: n,
      hasUnreadMessages: r
    }),
    o = i === "progress" ? "running" : s === "needs-attention" || s === "error" ? "needs-attention" : s === "done-unseen" ? "unread" : "seen";
  return {
    composerId: t.id,
    name: t.name.value,
    source: t.source,
    repositoryUrls: t.trackedGitRepos.value.map(a => a.repoUrl.value?.trim()).filter(a => typeof a == "string" && a.length > 0),
    agentUpdatedAt: t.lastUpdatedAt.value ?? t.createdAt,
    statusIcon: o,
    toolTip: n === "in_progress" ? "Running" : n === "needs_attention" ? "Needs attention" : n === "error" ? "Error" : void 0,
    hasNotification: r
  };
}
function OOx({
  allHeaders: t,
  threadCandidates: e,
  itemById: n,
  createItem: i
}) {
  const r = new Map(t.map(s => [s.id, s]));
  for (const s of e) {
    const o = s.subagentParentId?.trim();
    if (!o) continue;
    const a = yxi({
        glassProjectsEnabled: !0,
        header: s,
        parentAgentId: o,
        getAgentHeader: u => r.get(u)
      }),
      l = a === void 0 ? void 0 : n.get(a);
    if (a === void 0 || l === void 0) continue;
    const c = i(s);
    c.hasNotification && n.set(a, {
      ...l,
      hasNotification: !0,
      statusIcon: l.statusIcon === "seen" ? "unread" : l.statusIcon,
      agentUpdatedAt: Math.max(l.agentUpdatedAt, c.agentUpdatedAt)
    });
  }
}
function FOx({
  projectionInput: t,
  pinnedAgentIds: e,
  createItem: n
}) {
  const i = t.headers.filter(c => NOx(c) && ZNI({
      source: c.source,
      isArchived: c.isArchived.value,
      name: c.name.value
    })),
    r = new Map(i.map(c => [c.id, c])),
    s = JGb({
      ...t,
      headers: i,
      transientState: {
        hiddenAgentIds: dty,
        pinnedAgentIds: e,
        keepVisibleAgentIds: dty,
        heldNeedsAttentionAgentId: void 0
      }
    }),
    o = new Map(s.semanticSections.flatMap(c => c.headers.flatMap(u => {
      const d = r.get(u.id);
      return d ? [[u.id, d]] : [];
    }))),
    a = new Map([...o.values()].map(c => [c.id, n(c)]));
  return t.policy.projectAgentsEnabled && OOx({
    allHeaders: t.headers,
    threadCandidates: i,
    itemById: a,
    createItem: n
  }), {
    sections: s.semanticSections.flatMap(c => {
      const u = c.headers.map(d => a.get(d.id)).filter(Ym);
      return u.length > 0 ? [{
        id: c.id,
        label: c.displayName,
        items: u
      }] : [];
    }),
    notificationCandidates: [...a.values()].map(c => ({
      composerId: c.composerId,
      hasNotification: c.hasNotification,
      agentUpdatedAt: c.agentUpdatedAt
    }))
  };
}
var Muu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.experimentService = t, this.storageService = e, this.workspaceMetadataService = n, this.agentRepositoryService = i, this.cloudAgentRepositoryService = r, this.cursorAuthenticationService = s, this.branchMetadataService = o, this.prLifecycleStore = a, this.worktreeManagerService = l, this.glassWorkspacesService = c, this.adminSettingsService = u, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this.registerContentListeners();
  }
  async createContent({
    profileId: t,
    now: e
  }) {
    const n = this.resolveSourceFilterAvailability(),
      i = eUi(this.storageService),
      r = this.projectContent(i, n, e);
    return {
      producerId: `glass:${t}`,
      allowUnprojectedAdditions: !1,
      cloudDiscoveryScopes: [{
        teamId: this.cursorAuthenticationService.getTeamId(),
        allowedCloudSourceCategories: rsx(i.filter.show, n),
        includeHiddenSources: e1f(this.storageService),
        allowUnprojectedDiscovery: lOi(i.filter.show) && i.removedSectionIds.length === 0 && this.glassWorkspacesService.removedProjects.value.length === 0
      }],
      sections: r.sections,
      notificationCandidates: r.notificationCandidates
    };
  }
  projectContent(t, e, n) {
    const i = this.createAgentPrPeeker(),
      r = kZt(this.adminSettingsService);
    return FOx({
      projectionInput: {
        headers: this.agentRepositoryService.agents.value,
        sidebarProjects: this.glassWorkspacesService.sidebarProjects.value,
        removedProjects: this.glassWorkspacesService.removedProjects.value,
        settings: t,
        policy: {
          archiveToggleEnabled: this.experimentService.checkFeatureGate("glass_sidebar_archive_toggle", {
            disableExposureLog: !0
          }),
          projectAgentsEnabled: r,
          projectPinningEnabled: RWg(this.experimentService, this.adminSettingsService),
          projectAgentsSectionLabel: "Projects",
          sourceFilterAvailability: e,
          hideTeammateProjectSessions: this.experimentService.checkFeatureGate("cloud_team_projects", {
            disableExposureLog: !0
          })
        },
        draftPolicy: TGb,
        draftMembership: void 0,
        workspaceMetadataService: this.workspaceMetadataService,
        locationGroupingInfo: jsu(this.worktreeManagerService.getWorktreeMetadataSnapshot()),
        agentPrPeeker: i,
        now: n
      },
      pinnedAgentIds: new Set(this.cloudAgentRepositoryService.pinnedAgentIds.value),
      createItem: s => this.createItem(s)
    });
  }
  resolveSourceFilterAvailability() {
    const t = this.experimentService.checkFeatureGate("import_cc_conversation_default", {
      disableExposureLog: !0
    });
    return KGb({
      hasSandAgents: VGb(this.agentRepositoryService.agents.value),
      localSourceGateEnabled: this.experimentService.checkFeatureGate("web.show_local_source_filter", {
        disableExposureLog: !0
      }),
      thirdPartyImportGateEnabled: this.experimentService.checkFeatureGate("import_cc_conversation", {
        disableExposureLog: !0
      }),
      thirdPartyImportSettingEnabled: Lh(this.storageService, "importClaudeCodeAgents", t)
    });
  }
  createItem(t) {
    return LOx(t, {
      hasCapabilityNotification: cw.hasComposerNotification(t.id)
    });
  }
  createAgentPrPeeker() {
    return t => {
      const e = Okl(t, this.branchMetadataService);
      return {
        prUrl: e,
        status: e ? sme(this.prLifecycleStore.getLifecycle(e)) : void 0
      };
    };
  }
  registerContentListeners() {
    const t = () => this._onDidChangeContent.fire(),
      e = this._register(new Pt());
    this._register(this.cursorAuthenticationService.onDidChangeActiveTeamId(t)), this._register(this.adminSettingsService.onDidChange(t));
    const n = () => {
      e.clear();
      for (const r of this.agentRepositoryService.agents.value) {
        e.add(r.name.onChange(t));
        for (const s of mpC(r, t)) e.add(s);
      }
    };
    this._register(this.agentRepositoryService.agents.onChange(() => {
      n(), t();
    })), this._register(this.storageService.onDidChangeValue(qo.APPLICATION, w4n, this._store)(t)), this._register(this.cloudAgentRepositoryService.pinnedAgentIds.onChange(t));
    const i = this._register(tp(this.storageService, "importClaudeCodeAgents", this.experimentService.checkFeatureGate("import_cc_conversation_default", {
      disableExposureLog: !0
    })));
    this._register(lF(i, t)), this._register(this.glassWorkspacesService.sidebarProjects.onChange(t)), this._register(this.glassWorkspacesService.removedProjects.onChange(t)), this._register(this.branchMetadataService.onDidChangeBranchMetadata(t)), this._register(this.prLifecycleStore.onDidChangeLifecycle(t)), this._register(this.workspaceMetadataService.onDidChangeMetadata(t)), this._register(this.worktreeManagerService.onDidCreateWorktree(t)), this._register(this.worktreeManagerService.onDidRemoveWorktree(t)), this._register(this.worktreeManagerService.onDidUpdateWorktreeMetadata(t)), n();
  }
};
Muu = Ae([F(0, Pr), F(1, Vu), F(2, tg), F(3, oa), F(4, BC), F(5, ts), F(6, qEt), F(7, xle), F(8, JB), F(9, LP), F(10, fb)], Muu), ULi();
var BOx = class extends aty {
  registerErrorHandler(t) {
    const e = this.serviceCollection.get(cs);
    e instanceof qp || e.glassWorkspaceRole !== "rootWorkspace" || super.registerErrorHandler(t);
  }
  initServices(t) {
    lme.clear(1), t.set(Td, this), t.has(M$) || t.set(M$, new qp(EOx));
    for (const [n, i] of kgd()) t.has(n) || t.set(n, i);
    t.set(Uy, new qp(nuu)), t.set(ep, new qp(D3x, [], !0)), t.set(xJ, new qp(P3x)), t.set(uy, new qp(M3x)), t.set(xQc, new qp(tuu)), t.set(KT, new qp(xuu)), t.set(Zy, new qp(COx)), t.set(ger, new qp(wOx)), t.set(Pl, new qp(Euu)), t.set(vls, new qp(Suu)), t.set(t3s, new qp(Ruu)), t.set(PIt, new qp(kOx)), t.set(gzs, new qp(_mb)), t.set(x7t, new qp(AOx)), t.set(__s, new qp(Puu)), (!t.has(iZi) || t.get(iZi) instanceof qp) && t.set(iZi, new qp(Muu)), (!t.has(sNn) || t.get(sNn) instanceof qp) && t.set(sNn, new qp(ews));
    const e = this._createInstantiationService(t);
    return e.invokeFunction(n => {
      const i = n.get(Cp),
        r = n.get(fi);
      typeof r.acquireInstantiationService == "function" && r.acquireInstantiationService(e), i.phase = 2;
    }), e;
  }
  startup() {
    try {
      rty();
      const t = this.initServices(this.serviceCollection);
      return t.invokeFunction(e => {
        const n = e.get(Cp),
          i = e.get(yi),
          r = e.get(fi),
          s = e.get(Ec),
          o = e.get(iv),
          a = e.get(ud),
          l = e.get($r);
        if (!(l instanceof I8e)) throw new Error("GlassWorkbench requires INotificationService to be backed by the workbench NotificationService");
        e.get(cs).glassWorkspaceRole !== "agentWorkspace" && (qah((u, d) => t.createInstance(Knt, u, {
          instantHover: d
        }, {})), kch(o), ZXd(this.mainContainer)), e.get(cs).glassWorkspaceRole === "rootWorkspace" && (this._register(t.createInstance(PXs)), this._register(t.createInstance(Xno)), this._register(sty(e.get(Pr))), this._register(t.createInstance(Yno))), this.initLayout(e);
        const c = e.get(BUn);
        this._register(On(() => c.dispose())), Ui.as(gf.Workbench).start(e), Ui.as(Vv.EditorFactory).start(e), this._register(t.createInstance(Qno)), this.registerListeners(n, i, r, s, a), this.renderWorkbench(t, l, i, r), this.restore(n);
        try {
          const u = this._register(t.createInstance(PQs));
          u.useSimpleTrustAction = !0;
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create OpenerValidatorContributions:", u);
        }
        try {
          this._register(t.createInstance(yuu));
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create GlassResourceOpenerContribution:", u);
        }
        try {
          this._register(t.createInstance(dqc));
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create GlassAgentLinkOpenerContribution:", u);
        }
        try {
          this._register(t.createInstance(gjn));
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create CloudCanvasLinkOpenerContribution:", u);
        }
        try {
          this._register(t.createInstance(kuu));
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create GlassSignOutCleanupContribution:", u);
        }
        try {
          this._register(t.createInstance(Iuu));
        } catch (u) {
          this._logService.warn("[GlassWorkbench] Failed to create GlassTextFileSaveErrorHandler:", u);
        }
        n.when(3).then(() => {
          if (!n.willShutdown) {
            try {
              this._register(t.createInstance(zjn));
            } catch (u) {
              this._logService.warn("[GlassWorkbench] Failed to create WorkspaceWatcher:", u);
            }
            try {
              this._register(t.createInstance(A$n));
            } catch (u) {
              this._logService.warn("[GlassWorkbench] Failed to create OpenInBrowserWatcher:", u);
            }
          }
        });
      }), t;
    } catch (t) {
      throw this._logService.error("GlassWorkbench startup failed", t), Sr(t), t;
    }
  }
  _createInstantiationService(t) {
    return new LVc(t, !0, void 0, void 0, !0, this.options?.containerLabel);
  }
  restoreParts() {
    ad("code/didLayoutReady"), this.whenReadyPromise.complete(), this.restored = !0, this.whenRestoredPromise.complete();
  }
  renderWorkbench(t, e, n, i) {
    const s = xm(["monaco-workbench", La ? "windows" : n_ ? "linux" : "mac", Tyt ? "chromium" : I8 ? "firefox" : Zke ? "safari" : void 0, ...this.getLayoutClasses(), ...(this.options?.extraClasses ? this.options.extraClasses : [])]);
    this.mainContainer.classList.add(...s), this._register(t.createInstance(Auu, e.model)), this.parent.appendChild(this.mainContainer);
  }
};
E(), Un(), kt(), E(), gFl(), jp(), er(), Xi(), aFg(), Un(), Xn(), nT(), fo();
var bLt = class extends Zct {
  constructor(t, e, n) {
    super(n, e), this.nativeHostService = t, this.registerListeners();
  }
  registerListeners() {
    const t = this.nativeHostService.windowId;
    Cm.on("vscode:onBeforeUnload", async (e, n) => {
      this.logService.trace(`[lifecycle] onBeforeUnload (reason: ${n.reason})`), (await this.handleBeforeShutdown(n.reason)) ? (this.logService.trace("[lifecycle] onBeforeUnload prevented via veto"), this._onShutdownVeto.fire(), Cm.send(n.cancelChannel, t)) : (this.logService.trace("[lifecycle] onBeforeUnload continues without veto"), this.shutdownReason = n.reason, Cm.send(n.okChannel, t));
    }), Cm.on("vscode:onWillUnload", async (e, n) => {
      this.logService.trace(`[lifecycle] onWillUnload (reason: ${n.reason})`), await this.handleWillShutdown(n.reason), this._onDidShutdown.fire(), Cm.send(n.replyChannel, t);
    });
  }
  async handleBeforeShutdown(t) {
    const e = this.logService,
      n = [],
      i = new Set();
    let r, s;
    this._onBeforeShutdown.fire({
      reason: t,
      veto(a, l) {
        n.push(a), a === !0 ? e.info(`[lifecycle]: Shutdown was prevented (id: ${l})`) : a instanceof Promise && (i.add(l), a.then(c => {
          c === !0 && e.info(`[lifecycle]: Shutdown was prevented (id: ${l})`);
        }).finally(() => i.delete(l)));
      },
      finalVeto(a, l) {
        if (!r) r = a, s = l;else throw new Error(`[lifecycle]: Final veto is already defined (id: ${l})`);
      }
    });
    const o = $l(() => {
      e.warn(`[lifecycle] onBeforeShutdown is taking a long time, pending operations: ${Array.from(i).join(", ")}`);
    }, bLt.BEFORE_SHUTDOWN_WARNING_DELAY);
    try {
      let a = await fFl(n, l => this.handleBeforeShutdownError(l, t));
      if (a) return a;
      if (r) try {
        i.add(s), a = await r(), a && e.info(`[lifecycle]: Shutdown was prevented by final veto (id: ${s})`);
      } catch (l) {
        a = !0, this.handleBeforeShutdownError(l, t);
      }
      return a;
    } finally {
      o.dispose();
    }
  }
  handleBeforeShutdownError(t, e) {
    this.logService.error(`[lifecycle]: Error during before-shutdown phase (error: ${Gg(t)})`), this._onBeforeShutdownError.fire({
      reason: e,
      error: t
    });
  }
  async handleWillShutdown(t) {
    this._willShutdown = !0;
    const e = [],
      n = [],
      i = new Set(),
      r = new Al();
    this._onWillShutdown.fire({
      reason: t,
      token: r.token,
      joiners: () => Array.from(i.values()),
      join(o, a) {
        if (i.add(a), a.order === jei.Last) {
          const l = typeof o == "function" ? o : () => o;
          n.push(() => l().finally(() => i.delete(a)));
        } else {
          const l = typeof o == "function" ? o() : o;
          l.finally(() => i.delete(a)), e.push(l);
        }
      },
      force: () => {
        r.dispose(!0);
      }
    });
    const s = $l(() => {
      this.logService.warn(`[lifecycle] onWillShutdown is taking a long time, pending operations: ${Array.from(i).map(o => o.id).join(", ")}`);
    }, bLt.WILL_SHUTDOWN_WARNING_DELAY);
    try {
      await QE(x_.settled(e), r.token);
    } catch (o) {
      this.logService.error(`[lifecycle]: Error during will-shutdown phase in default joiners (error: ${Gg(o)})`);
    }
    try {
      await QE(x_.settled(n.map(o => o())), r.token);
    } catch (o) {
      this.logService.error(`[lifecycle]: Error during will-shutdown phase in last joiners (error: ${Gg(o)})`);
    }
    s.dispose();
  }
  shutdown() {
    return this.nativeHostService.closeWindow();
  }
};
bLt.BEFORE_SHUTDOWN_WARNING_DELAY = 5e3, bLt.WILL_SHUTDOWN_WARNING_DELAY = 800, bLt = Ae([F(0, Ah), F(1, yi), F(2, Ni)], bLt), Cn(Cp, bLt, 0);
var hty = gl("glassWindowLifecycleService");
Cn(hty, bLt, 0, 1), E(), Ve(), To(), sa(), E(), Ve(), qn(), Un(), Ss(), Sn(), fo(), Xn(), lf(), Pm(), Enl(), Ja(), qu(), A0(), ds(), Js(), wr(), ta(), _z(), _a(), Rs(), uI(), sU(), zv(), oT(), qc(), cC(), Cze(), kt(), rp(), tgs(), Yi(), E(), qu(), E();