function a$a() {
  return [{
    defaultOn: !0,
    name: "default",
    clientDisplayName: "Auto",
    inputboxShortModelName: "Auto",
    supportsAgent: !0,
    isRecommendedForBackgroundComposer: !0,
    idAliases: [],
    cloudAgentEffortModes: [],
    modelPickerBadges: [],
    parameterDefinitions: [],
    variants: [],
    legacySlugs: []
  }];
}
function Fbk(t) {
  return t === Tqt ? void 0 : t;
}
function xnm(t) {
  return typeof t == "object" && t !== null && "type" in t && Pnm.includes(t.type);
}
function Bbk(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return typeof e.displayName == "string" && typeof e.lastUsedAtUnixMs == "number" && xnm(e.selection);
}
function tp(t, e, n) {
  const i = Eqt[e],
    r = n ?? i.defaultValue;
  return Dvk({
    key: ZEn(e),
    defaultValue: r,
    fromStorage: i.fromStorage,
    toStorage: i.toStorage
  })(i.storageScope, i.storageTarget, t);
}
function Lh(t, e, n) {
  const i = Eqt[e],
    r = t.get(ZEn(e), i.storageScope);
  return r ? i.fromStorage(r) : n ?? i.defaultValue;
}
function gg(t, e, n) {
  const i = Eqt[e];
  t.store(ZEn(e), i.toStorage(n), i.storageScope, i.storageTarget);
}
function ef(t, e = -1, n = 0) {
  return {
    fromStorage: i => i === "true",
    toStorage: i => i ? "true" : "false",
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function VQr(t, e = -1, n = 0) {
  return {
    fromStorage: i => i === "true" ? !0 : i === "false" ? !1 : null,
    toStorage: i => i === !0 ? "true" : i === !1 ? "false" : "null",
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function Bae(t, e = -1, n = 0) {
  return {
    fromStorage: i => Number(i),
    toStorage: i => String(i),
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function oPe(t, e = -1, n = 0) {
  return {
    fromStorage: i => i,
    toStorage: i => i,
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function LCt(t, e = -1, n = 0) {
  return {
    fromStorage: i => i,
    toStorage: i => i,
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function PFe(t, e = -1, n = 0) {
  return {
    fromStorage: i => {
      try {
        const r = JSON.parse(i);
        if (Array.isArray(r)) return r;
      } catch {}
      return t;
    },
    toStorage: i => JSON.stringify(i),
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function eie(t, e = -1, n = 0) {
  return {
    fromStorage: i => {
      try {
        const r = JSON.parse(i);
        if (typeof r == "object" && r !== null) return r;
      } catch {}
      return t;
    },
    toStorage: i => JSON.stringify(i),
    defaultValue: t,
    storageScope: e,
    storageTarget: n
  };
}
function Ubk(t) {
  return (e, n) => {
    if (n[t] === void 0) return n;
    const i = e.get(yi),
      r = Eqt[t];
    return i.store(ZEn(t), r.toStorage(n[t]), r.storageScope, r.storageTarget), delete n[t], n;
  };
}
function Anm(t, e, n) {
  t === 1 && (n.workspaceEligibleForSnippetLearning = n.eligibleForSnippetLearning, delete n.eligibleForSnippetLearning), t === -1 && n.availableDefaultModels2 === void 0 && (n.availableDefaultModels2 = a$a()), n.copyPasteMentions = n.aiFeaturesCopyPasteState?.mentions, delete n.aiFeaturesCopyPasteState, n.oneTimeSettings?.confirmedModelDialogueKeys !== void 0 && (n.confirmedModelDialogueKeys = n.oneTimeSettings.confirmedModelDialogueKeys, delete n.oneTimeSettings.confirmedModelDialogueKeys);
  for (const i in Eqt) n = Ubk(i)(e, n);
  if (t === 1) {
    const i = ["isComposerBarChatCollapsed", "composerBarPosition", "devToolsPosition", "shouldExplicitlyShowFgComposerInBg", "enableDataHandleDebugging"];
    for (const r of i) {
      const s = n.composerState?.[r];
      if (s !== void 0) {
        const o = e.get(yi),
          a = Eqt[r];
        o.store(ZEn(r), a.toStorage(s), a.storageScope, a.storageTarget), delete n.composerState[r];
      }
    }
  }
  return Evk(e), n;
}
function rwi(t) {
  return ZEn(t);
}
function ZEn(t) {
  return "cursor/" + t;
}
var Tqt,
  Rnm,
  Pnm,
  Mnm,
  Eqt,
  wu = L({
    "utilities.js"() {
      "use strict";

      E(), qu(), ba(), ym(), er(), Mvk(), Nvk(), Fae(), Tqt = "", Rnm = ["last-used", "cloud", "local", "new-worktree", "shared-pool", "remote-control"], Pnm = [Hx.Code, Hx.File, Hx.Folder, Hx.GitDiff], Mnm = 10080 * 60 * 1e3, Eqt = {
        lastUpdateHiddenTimeInUnixSeconds: Bae(0),
        lastUpdateHiddenVersion: oPe(""),
        updatePromptLastPromptTime: Bae(0),
        updatePromptPromptsShownForVersion: eie({}),
        updatePromptPromptsShownToday: Bae(0),
        updatePromptPromptsShownTodayDate: oPe(""),
        updatePromptSnoozedUntilTime: Bae(0),
        updatePromptForceUpdate: ef(!1),
        settingsDismissedOpenAIKeyWarning: ef(!1),
        settingsDismissedClaudeKeyWarning: ef(!1),
        settingsDismissedGoogleKeyWarning: ef(!1),
        settingsDismissedBedrockKeyWarning: ef(!1),
        dismissedGeneralCustomizeBanner: ef(!1),
        dismissedP2PReferralCta: ef(!1),
        dismissedClaudeCodeImportCta: ef(!1),
        dismissedGrokBotTopBarCta: ef(!1),
        perfVoteCollapsed: ef(!1),
        annotateEntered: ef(!1),
        annotateUseCount: Bae(0),
        annotateSendImmediately: ef(!0),
        lastSingleModelPreference: oPe("{}"),
        lastTimeClosedPaymentFailed: Bae(0),
        lastPaymentFailed: ef(!1),
        paymentRecoveryAction: oPe(""),
        pendingCancellationDate: oPe(""),
        hasClickedSlackConnect: ef(!1),
        grokBotInstalled: ef(!1),
        claudeMdEnabled: ef(!1),
        thirdPartyExtensibilityEnabled: ef(!0),
        importPluginsFromClaudeOnBoot: ef(!0),
        importClaudeCodeAgents: ef(!1),
        useDedicatedLocalAgentRuntimeHost: ef(!1),
        composerAutocompleteHeuristicsEnabled: ef(!1),
        composerAutocompleteHeuristicsAutoApplied: ef(!1),
        newAgentDefaultEnvironment: {
          fromStorage: t => Rnm.includes(t) ? t : "last-used",
          toStorage: t => t,
          defaultValue: "last-used",
          storageScope: -1,
          storageTarget: 0
        },
        agentAutorunBrandNewDefaultAttempted: ef(!1),
        localAgentTeamDefaultRunModeApplied: ef(!1),
        appliedAutoReviewRunModeResetByTeam: eie({}),
        steerQueuedMessagesNuxDismissed: ef(!1),
        firstSteerNoticeShown: ef(!1),
        jumpOnDiffAccept: ef(!0),
        cloudAgentApprovalNotificationsWhileFocused: ef(!0),
        chatSubmitOnCmdEnter: ef(!1),
        collapseAutoRunCommands: ef(!0),
        allowModelFallbacks: ef(!0),
        modelNudgesEnabled: ef(!0, -1, 0),
        numberOfTimesShownFallbackModelWarning: Bae(0),
        isCursorDevToolsEnabled: ef(!1),
        glassDevSimulatePrScmRateLimitPct: Bae(0),
        shouldUseZeroAgentExecStreamStartTimeout: ef(!1),
        shouldShowComposerVirtualizationMap: ef(!1),
        videoPlayerMuted: ef(!1),
        needsComposerInitialOpening: ef(!0, 1, 0),
        shouldMockCursorPrediction: ef(!1, 1, 0),
        isRcpInternalExtensionEnabled: ef(!1, 1, 0),
        indexingData: eie({
          preferredEmbeddingModel: M6.UNSPECIFIED
        }, 1, 0),
        uniqueCppWorkspaceId: oPe("", 1, 0),
        isComposerBarChatCollapsed: ef(!1, 1, 0),
        shouldShowAgentWindowTitleHelperText: ef(!0, 0, 0),
        composerBarPosition: eie(null, 1, 0),
        devToolsPosition: eie({
          x: 0,
          y: 0
        }, 1, 0),
        shouldExplicitlyShowFgComposerInBg: ef(!1, 1, 0),
        enableDataHandleDebugging: ef(!1, 1, 0),
        visualizeLoadedHandles: ef(!1, 1, 0),
        approvedProjectMcpServers: PFe([], -1, 0),
        disabledMcpServers: PFe([], 1, 0),
        disabledGlobalMcpServers: PFe([], 0, 0),
        workspaceEligibleForSnippetLearning: ef(!1, 1, 0),
        releaseTrackAppliedAt: Bae(0, -1, 0),
        copyPasteMentions: {
          ...PFe([], -1, 0),
          fromStorage: t => {
            try {
              const e = JSON.parse(t);
              return Array.isArray(e) ? e.filter(Bbk) : [];
            } catch {
              return [];
            }
          }
        },
        disposableTrackingEnabled: {
          ...ef(!1, -1, 0),
          get defaultValue() {
            return Rl.developmentTooling;
          }
        },
        autoRunBugbotOnCommit: ef(!1, -1, 0),
        allowPromotionalAgentReviewRuns: ef(!0, -1, 0),
        lastCloudHandoffUpsellAtUnixMs: Bae(0, -1, 0),
        worktreeCleanupIntervalHours: Bae(6, -1, 0),
        worktreeMaxCount: Bae(25, -1, 0),
        worktreesGlobalMaxSizeGb: Bae(50, -1, 0),
        voiceInputLanguage: oPe(Tqt, -1, 0),
        voiceModeSpeed: Bae(1.2, -1, 0),
        voiceModeLanguage: oPe("auto", -1, 0),
        voiceModeInputDeviceId: oPe("", -1, 0),
        bugbotIncludeSubmodules: ef(!0, -1, 0),
        bugbotIncludeUntrackedFiles: ef(!0, -1, 0),
        bugbotDeepReviewDefault: ef(!1, -1, 0),
        attributeCommitsToAgent: ef(!0, -1, 0),
        attributePRsToAgent: ef(!0, -1, 0),
        agentBranchPrefix: oPe("", -1, 0),
        disabledTeamRules: PFe([], -1, 0),
        agentLayoutDiffViewMode: LCt(qse.Default, -1, 0),
        unifiedAppLayout: LCt(Mj.Editor, -1, 0),
        extensionSigningVerificationEnabled: ef(!1, -1, 0),
        extensionSigningEnabledAt: Bae(0, -1, 0),
        grandfatheredExtensionHashes: eie({}, -1, 0),
        autoHideEditorWhenEmpty: ef(!1, -1, 0),
        chatEditorGroupEnabled: ef(!1, -1, 0),
        reviewControlLocation: LCt("breadcrumb", -1, 0),
        globalLayoutState: eie(null, -1, 0),
        sandboxSupported: ef(!1, 1, 0),
        sandboxNetworkDefault: {
          fromStorage: t => t === "ask" ? "user_config_with_defaults" : t === "enabled" ? "allow_all" : t === "user_config_only" || t === "user_config_with_defaults" || t === "allow_all" ? t : "user_config_with_defaults",
          toStorage: t => t,
          defaultValue: "user_config_with_defaults",
          storageScope: -1,
          storageTarget: 0
        },
        sandboxAutoRunSettingEnabled: ef(!0, -1, 0),
        agentReadBoundary: {
          fromStorage: t => t === "workspace" ? "workspace" : "system",
          toStorage: t => t,
          defaultValue: "system",
          storageScope: -1,
          storageTarget: 0
        },
        agentReadAllowlist: PFe([], -1, 0),
        sandboxingSeen: ef(!1, -1, 0),
        sandboxPromoVersionSeen: Bae(0, -1, 0),
        sandboxDebugOutputDir: oPe("", -1, 0),
        devSimulateTerminalSandboxDisabled: ef(!1, -1, 0),
        terminalExecutionServiceV3HealthCheckResult: LCt("untested", -1, 0),
        planExecUseChatModel: ef(!0, -1, 0),
        planExecMode: LCt("agent", -1, 0),
        indexingGrepEnabled: ef(!0, 1, 0),
        debugGlassNavEntries: ef(!1, -1, 0),
        showFpsMeter: {
          ...ef(!1, -1, 0),
          get defaultValue() {
            return Rl.developmentTooling;
          }
        },
        showWorkbenchLifecycleMetric: ef(!1, -1, 0),
        diffMeterPanelOpen: ef(!1, -1, 0),
        showLeakedDisposables: ef(!1, -1, 0),
        autoOpenLocalhostUrls: ef(!0, -1, 0),
        glassOpenWebLinksInBrowser: ef(!1, -1, 0),
        glassWorkspaceLspEnabled: ef(!0, -1, 0),
        glassWorkspaceLspWorktreesEnabled: ef(!1, -1, 0),
        glassRemoteControlKeepAwakeWhilePluggedIn: ef(!1, -1, 0),
        remoteControlMachineName: oPe("", -1, 1),
        glassShowChatStatusBar: ef(!0, -1, 0),
        showConversationMinimap: ef(!1, -1, 0),
        glassAutoContinueInterruptedAgents: ef(!0, -1, 0),
        glassUseSendMessageTool: ef(!1, -1, 0),
        glassUnifiedProjectPillLastTabByProject: eie({}, -1, 0),
        agentConfettiCannonEnabled: ef(!1, -1, 0),
        desktopBridgeUserEnabled: ef(!1, -1, 0),
        mcpSettingsViewGroupBy: LCt("scope", 0, 0),
        mcpSettingsViewSortBy: LCt("name", 0, 0),
        mainBotSelected: ef(!1, 0, 0),
        composerFileListExpanded: ef(!0, 1, 0),
        browserUrlPopupDismissed: ef(!1, -1, 0),
        pinnedComposers: PFe([], 1, 0),
        dismissedAutoOpenDialog: ef(!1, -1, 0),
        markdownEditorModePreferences: eie({}, -1, 0),
        csvTableModePreferences: eie({}, -1, 0),
        csvTableDefaultMode: {
          fromStorage: t => t === "table" || t === "raw" ? t : null,
          toStorage: t => t ?? "",
          defaultValue: null,
          storageScope: -1,
          storageTarget: 0
        },
        noInlineDiffs: VQr(null, -1, 0),
        autoFormatOnAgentFinish: VQr(null, -1, 0),
        isPostOnboardingFirstLanding: ef(!1, -1, 0),
        newChatAutoSwitchApplied: ef(!1, -1, 0),
        steerFromCloudModalOpened: ef(!1, -1, 0),
        initialModelState: LCt("applied", -1, 0),
        initialModelAppliedConfig: eie(null, -1, 0),
        initialModelNeedsGlassDraftSync: ef(!1, -1, 0),
        applicationOpenModelAppliedConfig: eie(null, -1, 0),
        applicationOpenModelNeedsGlassDraftSync: ef(!1, -1, 0),
        applicationOpenRecentComposerModelSwitch: eie(null, -1, 0),
        confirmedModelDialogueKeys: PFe([], -1, 0),
        shownPostPickerModelWarningKeysByConversation: eie({}, -1, 0),
        seenNewModelBadgeModelNames: PFe([], -1, 0),
        seenNewParameterValueKeys: PFe([], -1, 0),
        selectedDismissibleModelBadgeKeys: PFe([], -1, 0),
        pendingModelConfirmation: eie(null, -1, 0),
        subagentModelOverrides: eie({}, -1, 0),
        userAgentStoreSkillsMigration: eie(null, -1, 0),
        privateInferenceUseCursorModels: VQr(null, -1, 1),
        privateInferenceEnabled: VQr(null, -1, 1),
        userAgentStoreSkillsMigrationDevOverride: ef(!1, -1, 0)
      };
    }
  }),
  Dnm = {};
fa(Dnm, {
  CppSuggestionType: () => OCt,
  IAiCodeTrackingService: () => sbe,
  IAiCodeTrackingServiceWorkbenchBackend: () => YQr,
  IAnalyticsService: () => Zr,
  ICppService: () => p$,
  ICppSuggestionService: () => Nnm,
  ICursorPredictionService: () => FCt,
  IHumanEditTrackerService: () => XQr,
  IImportPredictionService: () => BCt,
  IReactiveContextKeyService: () => KQr,
  ITelemService: () => Uae,
  IVoiceInputService: () => oCe,
  IVoiceOutputService: () => QQr,
  VOICE_INPUT_LANGUAGE_AUTO: () => Tqt
});
var OCt,
  Uae,
  Zr,
  p$,
  FCt,
  BCt,
  KQr,
  Nnm,
  sbe,
  YQr,
  XQr,
  oCe,
  QQr,
  Ss = L({
    "aiMiscServices.js"() {
      "use strict";

      E(), kt(), wu(), OCt = (t => (t.GhostText = "ghostText", t.PreviewBox = "previewBox", t))(OCt || {}), Uae = Qn("telemService"), Zr = Qn("analyticsService"), p$ = Qn("cppService"), FCt = Qn("cursorPredictionService"), BCt = Qn("importPredictionService"), KQr = Qn("reactiveContextKeyService"), Nnm = Qn("cppSuggestionService"), sbe = Qn("aiCodeTrackingService"), YQr = Qn("aiCodeTrackingServiceWorkbenchBackend"), XQr = Qn("humanEditTrackerService"), oCe = gl("voiceInputService"), QQr = gl("voiceOutputService");
    }
  });
function ZQr() {
  return Ut.document.body?.getAttribute("data-cursor-glass-mode") === "true" ? Lnm : Onm;
}