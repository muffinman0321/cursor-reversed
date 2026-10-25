function rQs() {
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
function UHv(e) {
  return e === ywt ? void 0 : e;
}
function mUu(e) {
  return typeof e == "object" && e !== null && "type" in e && vUu.includes(e.type);
}
function $Hv(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return typeof t.displayName == "string" && typeof t.lastUsedAtUnixMs == "number" && mUu(t.selection);
}
function Rh(e, t, n) {
  const i = Swt[t],
    r = n ?? i.defaultValue;
  return N7v({
    key: cGt(t),
    defaultValue: r,
    fromStorage: i.fromStorage,
    toStorage: i.toStorage
  })(i.storageScope, i.storageTarget, e);
}
function ph(e, t, n) {
  const i = Swt[t],
    r = e.get(cGt(t), i.storageScope);
  return r ? i.fromStorage(r) : n ?? i.defaultValue;
}
function Lv(e, t, n) {
  const i = Swt[t];
  e.store(cGt(t), i.toStorage(n), i.storageScope, i.storageTarget);
}
function Jh(e, t = -1, n = 0) {
  return {
    fromStorage: i => i === "true",
    toStorage: i => i ? "true" : "false",
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function BWi(e, t = -1, n = 0) {
  return {
    fromStorage: i => i === "true" ? !0 : i === "false" ? !1 : null,
    toStorage: i => i === !0 ? "true" : i === !1 ? "false" : "null",
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function cZ(e, t = -1, n = 0) {
  return {
    fromStorage: i => Number(i),
    toStorage: i => String(i),
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function pbe(e, t = -1, n = 0) {
  return {
    fromStorage: i => i,
    toStorage: i => i,
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function ett(e, t = -1, n = 0) {
  return {
    fromStorage: i => i,
    toStorage: i => i,
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function J1e(e, t = -1, n = 0) {
  return {
    fromStorage: i => {
      try {
        const r = JSON.parse(i);
        if (Array.isArray(r)) return r;
      } catch {}
      return e;
    },
    toStorage: i => JSON.stringify(i),
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function Rq(e, t = -1, n = 0) {
  return {
    fromStorage: i => {
      try {
        const r = JSON.parse(i);
        if (typeof r == "object" && r !== null) return r;
      } catch {}
      return e;
    },
    toStorage: i => JSON.stringify(i),
    defaultValue: e,
    storageScope: t,
    storageTarget: n
  };
}
function HHv(e) {
  return (t, n) => {
    if (n[e] === void 0) return n;
    const i = t.get(_n),
      r = Swt[e];
    return i.store(cGt(e), r.toStorage(n[e]), r.storageScope, r.storageTarget), delete n[e], n;
  };
}
function gUu(e, t, n) {
  e === 1 && (n.workspaceEligibleForSnippetLearning = n.eligibleForSnippetLearning, delete n.eligibleForSnippetLearning), e === -1 && n.availableDefaultModels2 === void 0 && (n.availableDefaultModels2 = rQs()), n.copyPasteMentions = n.aiFeaturesCopyPasteState?.mentions, delete n.aiFeaturesCopyPasteState, n.oneTimeSettings?.confirmedModelDialogueKeys !== void 0 && (n.confirmedModelDialogueKeys = n.oneTimeSettings.confirmedModelDialogueKeys, delete n.oneTimeSettings.confirmedModelDialogueKeys);
  for (const i in Swt) n = HHv(i)(t, n);
  if (e === 1) {
    const i = ["isComposerBarChatCollapsed", "composerBarPosition", "devToolsPosition", "shouldExplicitlyShowFgComposerInBg", "enableDataHandleDebugging"];
    for (const r of i) {
      const s = n.composerState?.[r];
      if (s !== void 0) {
        const o = t.get(_n),
          a = Swt[r];
        o.store(cGt(r), a.toStorage(s), a.storageScope, a.storageTarget), delete n.composerState[r];
      }
    }
  }
  return x7v(t), n;
}
function cNn(e) {
  return cGt(e);
}
function cGt(e) {
  return "cursor/" + e;
}
var ywt,
  fUu,
  vUu,
  _Uu,
  Swt,
  sd = W({
    "utilities.js"() {
      "use strict";

      I(), Su(), xo(), hm(), Vn(), L7v(), O7v(), aZ(), ywt = "", fUu = ["last-used", "cloud", "local", "new-worktree", "shared-pool", "remote-control"], vUu = [C1.Code, C1.File, C1.Folder, C1.GitDiff], _Uu = 10080 * 60 * 1e3, Swt = {
        lastUpdateHiddenTimeInUnixSeconds: cZ(0),
        lastUpdateHiddenVersion: pbe(""),
        updatePromptLastPromptTime: cZ(0),
        updatePromptPromptsShownForVersion: Rq({}),
        updatePromptPromptsShownToday: cZ(0),
        updatePromptPromptsShownTodayDate: pbe(""),
        updatePromptSnoozedUntilTime: cZ(0),
        updatePromptForceUpdate: Jh(!1),
        settingsDismissedOpenAIKeyWarning: Jh(!1),
        settingsDismissedClaudeKeyWarning: Jh(!1),
        settingsDismissedGoogleKeyWarning: Jh(!1),
        settingsDismissedBedrockKeyWarning: Jh(!1),
        dismissedGeneralCustomizeBanner: Jh(!1),
        dismissedP2PReferralCta: Jh(!1),
        dismissedClaudeCodeImportCta: Jh(!1),
        dismissedGrokBotTopBarCta: Jh(!1),
        perfVoteCollapsed: Jh(!1),
        annotateEntered: Jh(!1),
        annotateUseCount: cZ(0),
        annotateSendImmediately: Jh(!0),
        lastSingleModelPreference: pbe("{}"),
        lastTimeClosedPaymentFailed: cZ(0),
        lastPaymentFailed: Jh(!1),
        paymentRecoveryAction: pbe(""),
        pendingCancellationDate: pbe(""),
        hasClickedSlackConnect: Jh(!1),
        grokBotInstalled: Jh(!1),
        claudeMdEnabled: Jh(!1),
        thirdPartyExtensibilityEnabled: Jh(!0),
        importPluginsFromClaudeOnBoot: Jh(!0),
        importClaudeCodeAgents: Jh(!1),
        useDedicatedLocalAgentRuntimeHost: Jh(!1),
        composerAutocompleteHeuristicsEnabled: Jh(!1),
        composerAutocompleteHeuristicsAutoApplied: Jh(!1),
        newAgentDefaultEnvironment: {
          fromStorage: e => fUu.includes(e) ? e : "last-used",
          toStorage: e => e,
          defaultValue: "last-used",
          storageScope: -1,
          storageTarget: 0
        },
        agentAutorunBrandNewDefaultAttempted: Jh(!1),
        localAgentTeamDefaultRunModeApplied: Jh(!1),
        appliedAutoReviewRunModeResetByTeam: Rq({}),
        steerQueuedMessagesNuxDismissed: Jh(!1),
        firstSteerNoticeShown: Jh(!1),
        jumpOnDiffAccept: Jh(!0),
        cloudAgentApprovalNotificationsWhileFocused: Jh(!0),
        chatSubmitOnCmdEnter: Jh(!1),
        collapseAutoRunCommands: Jh(!0),
        allowModelFallbacks: Jh(!0),
        modelNudgesEnabled: Jh(!0, -1, 0),
        numberOfTimesShownFallbackModelWarning: cZ(0),
        isCursorDevToolsEnabled: Jh(!1),
        glassDevSimulatePrScmRateLimitPct: cZ(0),
        shouldUseZeroAgentExecStreamStartTimeout: Jh(!1),
        shouldShowComposerVirtualizationMap: Jh(!1),
        videoPlayerMuted: Jh(!1),
        needsComposerInitialOpening: Jh(!0, 1, 0),
        shouldMockCursorPrediction: Jh(!1, 1, 0),
        isRcpInternalExtensionEnabled: Jh(!1, 1, 0),
        indexingData: Rq({
          preferredEmbeddingModel: eL.UNSPECIFIED
        }, 1, 0),
        uniqueCppWorkspaceId: pbe("", 1, 0),
        isComposerBarChatCollapsed: Jh(!1, 1, 0),
        shouldShowAgentWindowTitleHelperText: Jh(!0, 0, 0),
        composerBarPosition: Rq(null, 1, 0),
        devToolsPosition: Rq({
          x: 0,
          y: 0
        }, 1, 0),
        shouldExplicitlyShowFgComposerInBg: Jh(!1, 1, 0),
        enableDataHandleDebugging: Jh(!1, 1, 0),
        visualizeLoadedHandles: Jh(!1, 1, 0),
        approvedProjectMcpServers: J1e([], -1, 0),
        disabledMcpServers: J1e([], 1, 0),
        disabledGlobalMcpServers: J1e([], 0, 0),
        workspaceEligibleForSnippetLearning: Jh(!1, 1, 0),
        releaseTrackAppliedAt: cZ(0, -1, 0),
        copyPasteMentions: {
          ...J1e([], -1, 0),
          fromStorage: e => {
            try {
              const t = JSON.parse(e);
              return Array.isArray(t) ? t.filter($Hv) : [];
            } catch {
              return [];
            }
          }
        },
        disposableTrackingEnabled: {
          ...Jh(!1, -1, 0),
          get defaultValue() {
            return Dc.developmentTooling;
          }
        },
        autoRunBugbotOnCommit: Jh(!1, -1, 0),
        allowPromotionalAgentReviewRuns: Jh(!0, -1, 0),
        lastCloudHandoffUpsellAtUnixMs: cZ(0, -1, 0),
        worktreeCleanupIntervalHours: cZ(6, -1, 0),
        worktreeMaxCount: cZ(25, -1, 0),
        worktreesGlobalMaxSizeGb: cZ(50, -1, 0),
        voiceInputLanguage: pbe(ywt, -1, 0),
        voiceModeSpeed: cZ(1.2, -1, 0),
        voiceModeLanguage: pbe("auto", -1, 0),
        voiceModeInputDeviceId: pbe("", -1, 0),
        bugbotIncludeSubmodules: Jh(!0, -1, 0),
        bugbotIncludeUntrackedFiles: Jh(!0, -1, 0),
        bugbotDeepReviewDefault: Jh(!1, -1, 0),
        attributeCommitsToAgent: Jh(!0, -1, 0),
        attributePRsToAgent: Jh(!0, -1, 0),
        agentBranchPrefix: pbe("", -1, 0),
        disabledTeamRules: J1e([], -1, 0),
        agentLayoutDiffViewMode: ett(vY.Default, -1, 0),
        unifiedAppLayout: ett(N3.Editor, -1, 0),
        extensionSigningVerificationEnabled: Jh(!1, -1, 0),
        extensionSigningEnabledAt: cZ(0, -1, 0),
        grandfatheredExtensionHashes: Rq({}, -1, 0),
        autoHideEditorWhenEmpty: Jh(!1, -1, 0),
        chatEditorGroupEnabled: Jh(!1, -1, 0),
        reviewControlLocation: ett("breadcrumb", -1, 0),
        globalLayoutState: Rq(null, -1, 0),
        sandboxSupported: Jh(!1, 1, 0),
        sandboxNetworkDefault: {
          fromStorage: e => e === "ask" ? "user_config_with_defaults" : e === "enabled" ? "allow_all" : e === "user_config_only" || e === "user_config_with_defaults" || e === "allow_all" ? e : "user_config_with_defaults",
          toStorage: e => e,
          defaultValue: "user_config_with_defaults",
          storageScope: -1,
          storageTarget: 0
        },
        sandboxAutoRunSettingEnabled: Jh(!0, -1, 0),
        agentReadBoundary: {
          fromStorage: e => e === "workspace" ? "workspace" : "system",
          toStorage: e => e,
          defaultValue: "system",
          storageScope: -1,
          storageTarget: 0
        },
        agentReadAllowlist: J1e([], -1, 0),
        sandboxingSeen: Jh(!1, -1, 0),
        sandboxPromoVersionSeen: cZ(0, -1, 0),
        sandboxDebugOutputDir: pbe("", -1, 0),
        devSimulateTerminalSandboxDisabled: Jh(!1, -1, 0),
        terminalExecutionServiceV3HealthCheckResult: ett("untested", -1, 0),
        planExecUseChatModel: Jh(!0, -1, 0),
        planExecMode: ett("agent", -1, 0),
        indexingGrepEnabled: Jh(!0, 1, 0),
        debugGlassNavEntries: Jh(!1, -1, 0),
        showFpsMeter: {
          ...Jh(!1, -1, 0),
          get defaultValue() {
            return Dc.developmentTooling;
          }
        },
        showWorkbenchLifecycleMetric: Jh(!1, -1, 0),
        diffMeterPanelOpen: Jh(!1, -1, 0),
        showLeakedDisposables: Jh(!1, -1, 0),
        autoOpenLocalhostUrls: Jh(!0, -1, 0),
        glassOpenWebLinksInBrowser: Jh(!1, -1, 0),
        glassWorkspaceLspEnabled: Jh(!0, -1, 0),
        glassWorkspaceLspWorktreesEnabled: Jh(!1, -1, 0),
        glassRemoteControlKeepAwakeWhilePluggedIn: Jh(!1, -1, 0),
        remoteControlMachineName: pbe("", -1, 1),
        glassShowChatStatusBar: Jh(!0, -1, 0),
        showConversationMinimap: Jh(!1, -1, 0),
        glassAutoContinueInterruptedAgents: Jh(!0, -1, 0),
        glassUseSendMessageTool: Jh(!1, -1, 0),
        glassUnifiedProjectPillLastTabByProject: Rq({}, -1, 0),
        agentConfettiCannonEnabled: Jh(!1, -1, 0),
        desktopBridgeUserEnabled: Jh(!1, -1, 0),
        mcpSettingsViewGroupBy: ett("scope", 0, 0),
        mcpSettingsViewSortBy: ett("name", 0, 0),
        mainBotSelected: Jh(!1, 0, 0),
        composerFileListExpanded: Jh(!0, 1, 0),
        browserUrlPopupDismissed: Jh(!1, -1, 0),
        pinnedComposers: J1e([], 1, 0),
        dismissedAutoOpenDialog: Jh(!1, -1, 0),
        markdownEditorModePreferences: Rq({}, -1, 0),
        csvTableModePreferences: Rq({}, -1, 0),
        csvTableDefaultMode: {
          fromStorage: e => e === "table" || e === "raw" ? e : null,
          toStorage: e => e ?? "",
          defaultValue: null,
          storageScope: -1,
          storageTarget: 0
        },
        noInlineDiffs: BWi(null, -1, 0),
        autoFormatOnAgentFinish: BWi(null, -1, 0),
        isPostOnboardingFirstLanding: Jh(!1, -1, 0),
        newChatAutoSwitchApplied: Jh(!1, -1, 0),
        steerFromCloudModalOpened: Jh(!1, -1, 0),
        initialModelState: ett("applied", -1, 0),
        initialModelAppliedConfig: Rq(null, -1, 0),
        initialModelNeedsGlassDraftSync: Jh(!1, -1, 0),
        applicationOpenModelAppliedConfig: Rq(null, -1, 0),
        applicationOpenModelNeedsGlassDraftSync: Jh(!1, -1, 0),
        applicationOpenRecentComposerModelSwitch: Rq(null, -1, 0),
        confirmedModelDialogueKeys: J1e([], -1, 0),
        shownPostPickerModelWarningKeysByConversation: Rq({}, -1, 0),
        seenNewModelBadgeModelNames: J1e([], -1, 0),
        seenNewParameterValueKeys: J1e([], -1, 0),
        selectedDismissibleModelBadgeKeys: J1e([], -1, 0),
        pendingModelConfirmation: Rq(null, -1, 0),
        subagentModelOverrides: Rq({}, -1, 0),
        userAgentStoreSkillsMigration: Rq(null, -1, 0),
        privateInferenceUseCursorModels: BWi(null, -1, 1),
        privateInferenceEnabled: BWi(null, -1, 1),
        userAgentStoreSkillsMigrationDevOverride: Jh(!1, -1, 0)
      };
    }
  }),
  bUu = {};
rc(bUu, {
  CppSuggestionType: () => ttt,
  IAiCodeTrackingService: () => Soe,
  IAiCodeTrackingServiceWorkbenchBackend: () => $Wi,
  IAnalyticsService: () => Yo,
  ICppService: () => D2,
  ICppSuggestionService: () => yUu,
  ICursorPredictionService: () => ntt,
  IHumanEditTrackerService: () => HWi,
  IImportPredictionService: () => itt,
  IReactiveContextKeyService: () => UWi,
  ITelemService: () => lZ,
  IVoiceInputService: () => vLe,
  IVoiceOutputService: () => WWi,
  VOICE_INPUT_LANGUAGE_AUTO: () => ywt
});