createBackgroundComposerSecretBatch: {
        name: "CreateBackgroundComposerSecretBatch",
        I: jWa,
        O: cpm,
        kind: Se.Unary
      },
      revokeBackgroundComposerSecret: {
        name: "RevokeBackgroundComposerSecret",
        I: HWa,
        O: hpm,
        kind: Se.Unary
      },
      updateBackgroundComposerSecret: {
        name: "UpdateBackgroundComposerSecret",
        I: WWa,
        O: ppm,
        kind: Se.Unary
      },
      getMcpConfig: {
        name: "GetMcpConfig",
        I: mpm,
        O: gpm,
        kind: Se.Unary
      },
      getEffectiveMcpConfigForUser: {
        name: "GetEffectiveMcpConfigForUser",
        I: vpm,
        O: _pm,
        kind: Se.Unary
      },
      getAvailableMcpServers: {
        name: "GetAvailableMcpServers",
        I: GWa,
        O: xZr,
        kind: Se.Unary
      },
      getMcpServerUsageSummary: {
        name: "GetMcpServerUsageSummary",
        I: ypm,
        O: kpm,
        kind: Se.Unary
      },
      setMcpConfig: {
        name: "SetMcpConfig",
        I: wpm,
        O: Cpm,
        kind: Se.Unary
      },
      updateUserDefaultMcpSettings: {
        name: "UpdateUserDefaultMcpSettings",
        I: Dpm,
        O: Npm,
        kind: Se.Unary
      },
      markMcpServersSeen: {
        name: "MarkMcpServersSeen",
        I: Lpm,
        O: Opm,
        kind: Se.Unary
      },
      storeMcpOAuthToken: {
        name: "StoreMcpOAuthToken",
        I: Fpm,
        O: Bpm,
        kind: Se.Unary
      },
      getMcpOAuthTokens: {
        name: "GetMcpOAuthTokens",
        I: Upm,
        O: jpm,
        kind: Se.Unary
      },
      listSandMcpTools: {
        name: "ListSandMcpTools",
        I: Hpm,
        O: Wpm,
        kind: Se.Unary
      },
      previewTeamMcpTools: {
        name: "PreviewTeamMcpTools",
        I: qpm,
        O: zpm,
        kind: Se.Unary
      },
      executeSandMcpTool: {
        name: "ExecuteSandMcpTool",
        I: Vpm,
        O: Xpm,
        kind: Se.Unary
      },
      readSandMcpResource: {
        name: "ReadSandMcpResource",
        I: Qpm,
        O: Zpm,
        kind: Se.Unary
      },
      classifySandAutoReview: {
        name: "ClassifySandAutoReview",
        I: Kpm,
        O: Ypm,
        kind: Se.Unary
      },
      recordSandAuditEvents: {
        name: "RecordSandAuditEvents",
        I: pmm,
        O: mmm,
        kind: Se.Unary
      },
      mcpOAuthRefreshLockBegin: {
        name: "McpOAuthRefreshLockBegin",
        I: fmm,
        O: gmm,
        kind: Se.Unary
      },
      mcpOAuthRefreshLockRelease: {
        name: "McpOAuthRefreshLockRelease",
        I: vmm,
        O: _mm,
        kind: Se.Unary
      },
      deleteMcpOAuthToken: {
        name: "DeleteMcpOAuthToken",
        I: zWa,
        O: bmm,
        kind: Se.Unary
      },
      validateMcpOAuthTokens: {
        name: "ValidateMcpOAuthTokens",
        I: Smm,
        O: wmm,
        kind: Se.Unary
      },
      checkHttpMcpStatus: {
        name: "CheckHttpMcpStatus",
        I: AZr,
        O: Tmm,
        kind: Se.Unary
      },
      storeMcpOAuthPendingState: {
        name: "StoreMcpOAuthPendingState",
        I: Imm,
        O: xmm,
        kind: Se.Unary
      },
      getMcpOAuthPendingState: {
        name: "GetMcpOAuthPendingState",
        I: Amm,
        O: Rmm,
        kind: Se.Unary
      },
      renameMcpOAuthAccount: {
        name: "RenameMcpOAuthAccount",
        I: Mmm,
        O: Dmm,
        kind: Se.Unary
      },
      deleteMcpOAuthAccount: {
        name: "DeleteMcpOAuthAccount",
        I: Nmm,
        O: Lmm,
        kind: Se.Unary
      },
      completeMcpOAuth: {
        name: "CompleteMcpOAuth",
        I: RZr,
        O: Pmm,
        kind: Se.Unary
      },
      getPluginMcpConfig: {
        name: "GetPluginMcpConfig",
        I: VWa,
        O: Omm,
        kind: Se.Unary
      },
      batchGetPluginMcpConfig: {
        name: "BatchGetPluginMcpConfig",
        I: Fmm,
        O: Umm,
        kind: Se.Unary
      },
      addMcpServersFromPlugin: {
        name: "AddMcpServersFromPlugin",
        I: jmm,
        O: $mm,
        kind: Se.Unary
      },
      moveUserMcpServerToTeam: {
        name: "MoveUserMcpServerToTeam",
        I: Tpm,
        O: Epm,
        kind: Se.Unary
      },
      getTeamMcpPlacementDefault: {
        name: "GetTeamMcpPlacementDefault",
        I: Ipm,
        O: xpm,
        kind: Se.Unary
      },
      updateTeamMcpPlacementDefault: {
        name: "UpdateTeamMcpPlacementDefault",
        I: Apm,
        O: Rpm,
        kind: Se.Unary
      },
      migrateTeamMcpServersToDefaultMarketplace: {
        name: "MigrateTeamMcpServersToDefaultMarketplace",
        I: Ppm,
        O: Mpm,
        kind: Se.Unary
      },
      probeMcpUrl: {
        name: "ProbeMcpUrl",
        I: Hmm,
        O: Wmm,
        kind: Se.Unary
      },
      createTeamWithFreeTrial: {
        name: "CreateTeamWithFreeTrial",
        I: zmm,
        O: Vmm,
        kind: Se.Unary
      },
      createTeamWithOrg: {
        name: "CreateTeamWithOrg",
        I: Kmm,
        O: Ymm,
        kind: Se.Unary
      },
      getTeamHasValidPaymentMethod: {
        name: "GetTeamHasValidPaymentMethod",
        I: Gmm,
        O: qmm,
        kind: Se.Unary
      },
      getTeamPrivacyModeForced: {
        name: "GetTeamPrivacyModeForced",
        I: BWa,
        O: ipm,
        kind: Se.Unary
      },
      switchTeamPrivacyMode: {
        name: "SwitchTeamPrivacyMode",
        I: tpm,
        O: npm,
        kind: Se.Unary
      },
      updateFastRequests: {
        name: "UpdateFastRequests",
        I: hWa,
        O: kam,
        kind: Se.Unary
      },
      getFastRequests: {
        name: "GetFastRequests",
        I: pWa,
        O: wam,
        kind: Se.Unary
      },
      getDownloadLink: {
        name: "GetDownloadLink",
        I: Sbm,
        O: wbm,
        kind: Se.Unary
      },
      getCliDownloadUrl: {
        name: "GetCliDownloadUrl",
        I: Cbm,
        O: Tbm,
        kind: Se.Unary
      },
      getSsoConfigurationLinks: {
        name: "GetSsoConfigurationLinks",
        I: Ebm,
        O: Ibm,
        kind: Se.Unary
      },
      getScimConfigurationLinks: {
        name: "GetScimConfigurationLinks",
        I: xbm,
        O: Abm,
        kind: Se.Unary
      },
      setAdminOnlyUsagePricing: {
        name: "SetAdminOnlyUsagePricing",
        I: Pbm,
        O: Mbm,
        kind: Se.Unary
      },
      getYearlyUpgradeEligibility: {
        name: "GetYearlyUpgradeEligibility",
        I: Dbm,
        O: Nbm,
        kind: Se.Unary
      },
      upgradeToYearly: {
        name: "UpgradeToYearly",
        I: Lbm,
        O: Obm,
        kind: Se.Unary
      },
      getEnterpriseCTAEligibility: {
        name: "GetEnterpriseCTAEligibility",
        I: Fbm,
        O: Bbm,
        kind: Se.Unary
      },
      getUsageBasedPremiumRequests: {
        name: "GetUsageBasedPremiumRequests",
        I: Ubm,
        O: jbm,
        kind: Se.Unary
      },
      setUsageBasedPremiumRequests: {
        name: "SetUsageBasedPremiumRequests",
        I: $bm,
        O: Hbm,
        kind: Se.Unary
      },
      getReferrals: {
        name: "GetReferrals",
        I: Wbm,
        O: Gbm,
        kind: Se.Unary
      },
      getReferralCodes: {
        name: "GetReferralCodes",
        I: qbm,
        O: zbm,
        kind: Se.Unary
      },
      createP2PReferralLink: {
        name: "CreateP2PReferralLink",
        I: uGa,
        O: Vbm,
        kind: Se.Unary
      },
      getP2PReferralStatus: {
        name: "GetP2PReferralStatus",
        I: dGa,
        O: Kbm,
        kind: Se.Unary
      },
      sendP2PReferralInvites: {
        name: "SendP2PReferralInvites",
        I: hGa,
        O: Ybm,
        kind: Se.Unary
      },
      getP2PReferralHistory: {
        name: "GetP2PReferralHistory",
        I: Qbm,
        O: Zbm,
        kind: Se.Unary
      },
      checkReferralAllowlist: {
        name: "CheckReferralAllowlist",
        I: eym,
        O: tym,
        kind: Se.Unary
      },
      checkReferralCode: {
        name: "CheckReferralCode",
        I: iym,
        O: rym,
        kind: Se.Unary
      },
      redeemGiftCode: {
        name: "RedeemGiftCode",
        I: U2m,
        O: j2m,
        kind: Se.Unary
      },
      getEventCodeInfo: {
        name: "GetEventCodeInfo",
        I: $2m,
        O: H2m,
        kind: Se.Unary
      },
      redeemEventCode: {
        name: "RedeemEventCode",
        I: W2m,
        O: G2m,
        kind: Se.Unary
      },
      getTeamRepos: {
        name: "GetTeamRepos",
        I: OZr,
        O: pGa,
        kind: Se.Unary
      },
      getTeamReposOrEmptyIfNotInTeam: {
        name: "GetTeamReposOrEmptyIfNotInTeam",
        I: OZr,
        O: pGa,
        kind: Se.Unary
      },
      getTeamRules: {
        name: "GetTeamRules",
        I: X2m,
        O: Q2m,
        kind: Se.Unary
      },
      createTeamRule: {
        name: "CreateTeamRule",
        I: Z2m,
        O: J2m,
        kind: Se.Unary
      },
      updateTeamRule: {
        name: "UpdateTeamRule",
        I: ePm,
        O: tPm,
        kind: Se.Unary
      },
      deleteTeamRule: {
        name: "DeleteTeamRule",
        I: nPm,
        O: iPm,
        kind: Se.Unary
      },
      getTeamGroupRules: {
        name: "GetTeamGroupRules",
        I: rPm,
        O: sPm,
        kind: Se.Unary
      },
      createTeamGroupRule: {
        name: "CreateTeamGroupRule",
        I: oPm,
        O: aPm,
        kind: Se.Unary
      },
      updateTeamGroupRule: {
        name: "UpdateTeamGroupRule",
        I: lPm,
        O: cPm,
        kind: Se.Unary
      },
      deleteTeamGroupRule: {
        name: "DeleteTeamGroupRule",
        I: uPm,
        O: dPm,
        kind: Se.Unary
      },
      getTeamHooks: {
        name: "GetTeamHooks",
        I: hPm,
        O: pPm,
        kind: Se.Unary
      },
      createTeamHook: {
        name: "CreateTeamHook",
        I: mPm,
        O: fPm,
        kind: Se.Unary
      },
      updateTeamHook: {
        name: "UpdateTeamHook",
        I: gPm,
        O: vPm,
        kind: Se.Unary
      },
      deleteTeamHook: {
        name: "DeleteTeamHook",
        I: _Pm,
        O: bPm,
        kind: Se.Unary
      },
      getTeamCommands: {
        name: "GetTeamCommands",
        I: nJr,
        O: yPm,
        kind: Se.Unary
      },
      createTeamCommand: {
        name: "CreateTeamCommand",
        I: SPm,
        O: kPm,
        kind: Se.Unary
      },
      updateTeamCommand: {
        name: "UpdateTeamCommand",
        I: wPm,
        O: CPm,
        kind: Se.Unary
      },
      deleteTeamCommand: {
        name: "DeleteTeamCommand",
        I: TPm,
        O: EPm,
        kind: Se.Unary
      },
      getGlobalCommands: {
        name: "GetGlobalCommands",
        I: iJr,
        O: xPm,
        kind: Se.Unary
      },
      getRepoSlashCommands: {
        name: "GetRepoSlashCommands",
        I: Zqa,
        O: APm,
        kind: Se.Unary
      },
      getBackgroundComposerSlashCommands: {
        name: "GetBackgroundComposerSlashCommands",
        I: Jqa,
        O: RPm,
        kind: Se.Unary
      },
      getCloudAgentPluginsSnapshot: {
        name: "GetCloudAgentPluginsSnapshot",
        I: rJr,
        O: MPm,
        kind: Se.Unary
      },
      getBugbotTeamRules: {
        name: "GetBugbotTeamRules",
        I: DPm,
        O: NPm,
        kind: Se.Unary
      },
      createBugbotTeamRule: {
        name: "CreateBugbotTeamRule",
        I: LPm,
        O: OPm,
        kind: Se.Unary
      },
      updateBugbotTeamRule: {
        name: "UpdateBugbotTeamRule",
        I: FPm,
        O: BPm,
        kind: Se.Unary
      },
      deleteBugbotTeamRule: {
        name: "DeleteBugbotTeamRule",
        I: UPm,
        O: jPm,
        kind: Se.Unary
      },
      getBugbotLearnedRules: {
        name: "GetBugbotLearnedRules",
        I: $Pm,
        O: HPm,
        kind: Se.Unary
      },
      updateBugbotLearnedRule: {
        name: "UpdateBugbotLearnedRule",
        I: WPm,
        O: GPm,
        kind: Se.Unary
      },
      deleteBugbotLearnedRule: {
        name: "DeleteBugbotLearnedRule",
        I: qPm,
        O: zPm,
        kind: Se.Unary
      },
      createBugbotManualRepositoryRule: {
        name: "CreateBugbotManualRepositoryRule",
        I: VPm,
        O: KPm,
        kind: Se.Unary
      },
      getBugbotManualRepositoryRules: {
        name: "GetBugbotManualRepositoryRules",
        I: YPm,
        O: XPm,
        kind: Se.Unary
      },
      updateBugbotManualRepositoryRule: {
        name: "UpdateBugbotManualRepositoryRule",
        I: QPm,
        O: ZPm,
        kind: Se.Unary
      },
      deleteBugbotManualRepositoryRule: {
        name: "DeleteBugbotManualRepositoryRule",
        I: JPm,
        O: eMm,
        kind: Se.Unary
      },
      runDiamondToBugbotMigration: {
        name: "RunDiamondToBugbotMigration",
        I: tMm,
        O: nMm,
        kind: Se.Unary
      },
      getBugbotRuleAnalytics: {
        name: "GetBugbotRuleAnalytics",
        I: iMm,
        O: rMm,
        kind: Se.Unary
      },
      getBugbotRuleById: {
        name: "GetBugbotRuleById",
        I: sMm,
        O: oMm,
        kind: Se.Unary
      },
      createTeamRepo: {
        name: "CreateTeamRepo",
        I: aym,
        O: lym,
        kind: Se.Unary
      },
      deleteTeamRepo: {
        name: "DeleteTeamRepo",
        I: cym,
        O: uym,
        kind: Se.Unary
      },
      addRepoPattern: {
        name: "AddRepoPattern",
        I: dym,
        O: hym,
        kind: Se.Unary
      },
      removeRepoPattern: {
        name: "RemoveRepoPattern",
        I: pym,
        O: mym,
        kind: Se.Unary
      },
      setTeamRepoType: {
        name: "SetTeamRepoType",
        I: OSm,
        O: FSm,
        kind: Se.Unary
      },
      getTeamAdminSettings: {
        name: "GetTeamAdminSettings",
        I: FZr,
        O: qqt,
        kind: Se.Unary
      },
      getTeamAdminSettingsOrEmptyIfNotInTeam: {
        name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
        I: FZr,
        O: qqt,
        kind: Se.Unary
      },
      getBaseTeamAdminSettings: {
        name: "GetBaseTeamAdminSettings",
        I: j1m,
        O: qqt,
        kind: Se.Unary
      },
      getTeamOriginDisabled: {
        name: "GetTeamOriginDisabled",
        I: Sym,
        O: kym,
        kind: Se.Unary
      },
      updateTeamAdminSettings: {
        name: "UpdateTeamAdminSettings",
        I: $1m,
        O: H1m,
        kind: Se.Unary
      },
      getTeamCustomerTelemetryDestinations: {
        name: "GetTeamCustomerTelemetryDestinations",
        I: VRm,
        O: KRm,
        kind: Se.Unary
      },
      createTeamCustomerTelemetryDestination: {
        name: "CreateTeamCustomerTelemetryDestination",
        I: YRm,
        O: XRm,
        kind: Se.Unary
      },
      updateTeamCustomerTelemetryDestination: {
        name: "UpdateTeamCustomerTelemetryDestination",
        I: QRm,
        O: ZRm,
        kind: Se.Unary
      },
      deleteTeamCustomerTelemetryDestination: {
        name: "DeleteTeamCustomerTelemetryDestination",
        I: JRm,
        O: e2m,
        kind: Se.Unary
      },
      testTeamCustomerTelemetryDestinationConnection: {
        name: "TestTeamCustomerTelemetryDestinationConnection",
        I: t2m,
        O: n2m,
        kind: Se.Unary
      },
      getTeamCustomerTelemetryDestinationHealth: {
        name: "GetTeamCustomerTelemetryDestinationHealth",
        I: s2m,
        O: o2m,
        kind: Se.Unary
      },
      getTeamCustomerTelemetryContentExportOptIn: {
        name: "GetTeamCustomerTelemetryContentExportOptIn",
        I: a2m,
        O: l2m,
        kind: Se.Unary
      },
      updateTeamCustomerTelemetryContentExportOptIn: {
        name: "UpdateTeamCustomerTelemetryContentExportOptIn",
        I: c2m,
        O: u2m,
        kind: Se.Unary
      },
      getTeamInferenceHookConfig: {
        name: "GetTeamInferenceHookConfig",
        I: p2m,
        O: m2m,
        kind: Se.Unary
      },
      updateTeamInferenceHookConfig: {
        name: "UpdateTeamInferenceHookConfig",
        I: f2m,
        O: g2m,
        kind: Se.Unary
      },
      rotateTeamInferenceHookSigningSecret: {
        name: "RotateTeamInferenceHookSigningSecret",
        I: v2m,
        O: _2m,
        kind: Se.Unary
      },
      getTeamInferenceHookHealth: {
        name: "GetTeamInferenceHookHealth",
        I: y2m,
        O: S2m,
        kind: Se.Unary
      },
      resetTeamInferenceHookBreaker: {
        name: "ResetTeamInferenceHookBreaker",
        I: k2m,
        O: w2m,
        kind: Se.Unary
      },
      getTeamLlmGatewayCredentialStatus: {
        name: "GetTeamLlmGatewayCredentialStatus",
        I: f1m,
        O: g1m,
        kind: Se.Unary
      },
      setTeamLlmGatewayCredential: {
        name: "SetTeamLlmGatewayCredential",
        I: v1m,
        O: _1m,
        kind: Se.Unary
      },
      replaceTeamLlmGatewayCredential: {
        name: "ReplaceTeamLlmGatewayCredential",
        I: b1m,
        O: y1m,
        kind: Se.Unary
      },
      clearTeamLlmGatewayCredential: {
        name: "ClearTeamLlmGatewayCredential",
        I: S1m,
        O: k1m,
        kind: Se.Unary
      },
      updateTeamLlmGatewayModelDiscovery: {
        name: "UpdateTeamLlmGatewayModelDiscovery",
        I: C1m,
        O: T1m,
        kind: Se.Unary
      },
      updateTeamLlmGatewayProviderEndpoints: {
        name: "UpdateTeamLlmGatewayProviderEndpoints",
        I: E1m,
        O: I1m,
        kind: Se.Unary
      },
      setTeamNoZdrModelConsent: {
        name: "SetTeamNoZdrModelConsent",
        I: EEm,
        O: IEm,
        kind: Se.Unary
      },
      setOrganizationNoZdrModelConsent: {
        name: "SetOrganizationNoZdrModelConsent",
        I: xEm,
        O: AEm,
        kind: Se.Unary
      },
      getOrganizationPrivateInferencePolicy: {
        name: "GetOrganizationPrivateInferencePolicy",
        I: IOm,
        O: xOm,
        kind: Se.Unary
      },
      updateOrganizationPrivateInferencePolicy: {
        name: "UpdateOrganizationPrivateInferencePolicy",
        I: AOm,
        O: ROm,
        kind: Se.Unary
      },
      getTeamPrivateInferencePolicy: {
        name: "GetTeamPrivateInferencePolicy",
        I: POm,
        O: MOm,
        kind: Se.Unary
      },
      updateTeamPrivateInferencePolicy: {
        name: "UpdateTeamPrivateInferencePolicy",
        I: DOm,
        O: NOm,
        kind: Se.Unary
      },
      getOrganizationOnDemandSpendDisabled: {
        name: "GetOrganizationOnDemandSpendDisabled",
        I: REm,
        O: PEm,
        kind: Se.Unary
      },
      setOrganizationOnDemandSpendDisabled: {
        name: "SetOrganizationOnDemandSpendDisabled",
        I: MEm,
        O: DEm,
        kind: Se.Unary
      },
      getOrganizationCreditRequestButtonHidden: {
        name: "GetOrganizationCreditRequestButtonHidden",
        I: NEm,
        O: LEm,
        kind: Se.Unary
      },
      setOrganizationCreditRequestButtonHidden: {
        name: "SetOrganizationCreditRequestButtonHidden",
        I: OEm,
        O: FEm,
        kind: Se.Unary
      },
      getOrganizationSsoJitAutoEnrollment: {
        name: "GetOrganizationSsoJitAutoEnrollment",
        I: BEm,
        O: UEm,
        kind: Se.Unary
      },
      setOrganizationSsoJitAutoEnrollment: {
        name: "SetOrganizationSsoJitAutoEnrollment",
        I: jEm,
        O: $Em,
        kind: Se.Unary
      },
      getTeamSsoJitAutoEnrollment: {
        name: "GetTeamSsoJitAutoEnrollment",
        I: HEm,
        O: WEm,
        kind: Se.Unary
      },
      setTeamSsoJitAutoEnrollment: {
        name: "SetTeamSsoJitAutoEnrollment",
        I: GEm,
        O: qEm,
        kind: Se.Unary
      },
      getOrganizationRemoteControlSettings: {
        name: "GetOrganizationRemoteControlSettings",
        I: zEm,
        O: VEm,
        kind: Se.Unary
      },
      updateOrganizationRemoteControlSettings: {
        name: "UpdateOrganizationRemoteControlSettings",
        I: KEm,
        O: YEm,
        kind: Se.Unary
      },
      setUserNoZdrModelConsent: {
        name: "SetUserNoZdrModelConsent",
        I: XEm,
        O: QEm,
        kind: Se.Unary
      },
      setTeamMemberNoZdrModelConsent: {
        name: "SetTeamMemberNoZdrModelConsent",
        I: ZEm,
        O: JEm,
        kind: Se.Unary
      },
      getNoZdrModelConsentStatus: {
        name: "GetNoZdrModelConsentStatus",
        I: eIm,
        O: iIm,
        kind: Se.Unary
      },
      updateTeamInviteLinkTTLSetting: {
        name: "UpdateTeamInviteLinkTTLSetting",
        I: W1m,
        O: G1m,
        kind: Se.Unary
      },
      updateTeamMemberInviteSetting: {
        name: "UpdateTeamMemberInviteSetting",
        I: q1m,
        O: z1m,
        kind: Se.Unary
      },
      updateTeamDefaultMemberBillingTier: {
        name: "UpdateTeamDefaultMemberBillingTier",
        I: V1m,
        O: K1m,
        kind: Se.Unary
      },
      updateTeamSandOnboardingCompleted: {
        name: "UpdateTeamSandOnboardingCompleted",
        I: Y1m,
        O: X1m,
        kind: Se.Unary
      },
      updateTeamSandSetupChecklistItem: {
        name: "UpdateTeamSandSetupChecklistItem",
        I: Q1m,
        O: Z1m,
        kind: Se.Unary
      },
      markTeamSandOnboardingSeen: {
        name: "MarkTeamSandOnboardingSeen",
        I: J1m,
        O: eSm,
        kind: Se.Unary
      },
      getTeamGrokBotEligibleUserIds: {
        name: "GetTeamGrokBotEligibleUserIds",
        I: tSm,
        O: nSm,
        kind: Se.Unary
      },
      sendTeamSandOnboardingInvites: {
        name: "SendTeamSandOnboardingInvites",
        I: iSm,
        O: rSm,
        kind: Se.Unary
      },
      getProtectedGitScopes: {
        name: "GetProtectedGitScopes",
        I: fym,
        O: gym,
        kind: Se.Unary
      },
      createProtectedGitScope: {
        name: "CreateProtectedGitScope",
        I: vym,
        O: _ym,
        kind: Se.Unary
      },
      deleteProtectedGitScope: {
        name: "DeleteProtectedGitScope",
        I: bym,
        O: yym,
        kind: Se.Unary
      },
      createTeamFreeTrialCode: {
        name: "CreateTeamFreeTrialCode",
        I: XGa,
        O: QGa,
        kind: Se.Unary
      },
      createTeamFreeTrialCodeInternal: {
        name: "CreateTeamFreeTrialCodeInternal",
        I: XGa,
        O: QGa,
        kind: Se.Unary
      },
      setTrialSpendLimitOverrideInternal: {
        name: "SetTrialSpendLimitOverrideInternal",
        I: sSm,
        O: oSm,
        kind: Se.Unary
      },
      getTrialSpendLimitInternal: {
        name: "GetTrialSpendLimitInternal",
        I: aSm,
        O: lSm,
        kind: Se.Unary
      },
      getOrganizationEnterpriseTrialExtendContextInternal: {
        name: "GetOrganizationEnterpriseTrialExtendContextInternal",
        I: cSm,
        O: dSm,
        kind: Se.Unary
      },
      applyOrganizationEnterpriseTrialEndInternal: {
        name: "ApplyOrganizationEnterpriseTrialEndInternal",
        I: hSm,
        O: mSm,
        kind: Se.Unary
      },
      getXaiUserUsageSnapshot: {
        name: "GetXaiUserUsageSnapshot",
        I: fSm,
        O: vSm,
        kind: Se.Unary
      },
      getXaiUserPrepaidBilling: {
        name: "GetXaiUserPrepaidBilling",
        I: ZWa,
        O: JWa,
        kind: Se.Unary
      },
      setXaiUserPrepaidAutoTopUp: {
        name: "SetXaiUserPrepaidAutoTopUp",
        I: eGa,
        O: tGa,
        kind: Se.Unary
      },
      getXaiCommerceBearerToken: {
        name: "GetXaiCommerceBearerToken",
        I: Kfm,
        O: Qfm,
        kind: Se.Unary
      },
      getTeamOffboardingConfigInternal: {
        name: "GetTeamOffboardingConfigInternal",
        I: _Sm,
        O: bSm,
        kind: Se.Unary
      },
      updateTeamOffboardingConfigInternal: {
        name: "UpdateTeamOffboardingConfigInternal",
        I: ySm,
        O: SSm,
        kind: Se.Unary
      },
      createTeamCreditGrantInternal: {
        name: "CreateTeamCreditGrantInternal",
        I: kSm,
        O: wSm,
        kind: Se.Unary
      },
      listTeamCreditGrantsInternal: {
        name: "ListTeamCreditGrantsInternal",
        I: CSm,
        O: TSm,
        kind: Se.Unary
      },
      createTeamsTrialV2ReferralCode: {
        name: "CreateTeamsTrialV2ReferralCode",
        I: ESm,
        O: ISm,
        kind: Se.Unary
      },
      getTeamAnalytics: {
        name: "GetTeamAnalytics",
        I: xSm,
        O: ASm,
        kind: Se.Unary
      },
      getUserAnalytics: {
        name: "GetUserAnalytics",
        I: RSm,
        O: PSm,
        kind: Se.Unary
      },
      getTeamRawData: {
        name: "GetTeamRawData",
        I: MSm,
        O: DSm,
        kind: Se.Unary
      },
      getClientUsageData: {
        name: "GetClientUsageData",
        I: BSm,
        O: USm,
        kind: Se.Unary
      },
      getCurrentPeriodUsage: {
        name: "GetCurrentPeriodUsage",
        I: HZr,
        O: $Sm,
        kind: Se.Unary
      },
      useSandBankedReset: {
        name: "UseSandBankedReset",
        I: qSm,
        O: zSm,
        kind: Se.Unary
      },
      listSandBankedResets: {
        name: "ListSandBankedResets",
        I: VSm,
        O: YSm,
        kind: Se.Unary
      },
      getSandUsageStatus: {
        name: "GetSandUsageStatus",
        I: Tkm,
        O: Ekm,
        kind: Se.Unary
      },
      startSandTrial: {
        name: "StartSandTrial",
        I: Akm,
        O: Okm,
        kind: Se.Unary
      },
      claimSandTrialWithDeviceAttestation: {
        name: "ClaimSandTrialWithDeviceAttestation",
        I: Rkm,
        O: Pkm,
        kind: Se.Unary
      },
      resetSandTrialDeviceAttestation: {
        name: "ResetSandTrialDeviceAttestation",
        I: Dkm,
        O: Nkm,
        kind: Se.Unary
      },
      isEligibleForSandTrial: {
        name: "IsEligibleForSandTrial",
        I: Ukm,
        O: jkm,
        kind: Se.Unary
      },
      getSandTrialClaimStatus: {
        name: "GetSandTrialClaimStatus",
        I: Wkm,
        O: Gkm,
        kind: Se.Unary
      },
      cancelSandTrial: {
        name: "CancelSandTrial",
        I: $km,
        O: Hkm,
        kind: Se.Unary
      },
      getSandAccessStatus: {
        name: "GetSandAccessStatus",
        I: XSm,
        O: ZSm,
        kind: Se.Unary
      },
      getSandMarketingIdentity: {
        name: "GetSandMarketingIdentity",
        I: kkm,
        O: wkm,
        kind: Se.Unary
      },
      registerSandMachine: {
        name: "RegisterSandMachine",
        I: skm,
        O: okm,
        kind: Se.Unary
      },
      listSandMachines: {
        name: "ListSandMachines",
        I: akm,
        O: lkm,
        kind: Se.Unary
      },
      updateSandMachineLabel: {
        name: "UpdateSandMachineLabel",
        I: ckm,
        O: ukm,
        kind: Se.Unary
      },
      updateSandMachineLocalToolPermission: {
        name: "UpdateSandMachineLocalToolPermission",
        I: dkm,
        O: hkm,
        kind: Se.Unary
      },
      getSandMachineMessagesEnabled: {
        name: "GetSandMachineMessagesEnabled",
        I: pkm,
        O: mkm,
        kind: Se.Unary
      },
      updateSandMachineMessagesEnabled: {
        name: "UpdateSandMachineMessagesEnabled",
        I: fkm,
        O: gkm,
        kind: Se.Unary
      },
      removeSandMachine: {
        name: "RemoveSandMachine",
        I: tOm,
        O: nOm,
        kind: Se.Unary
      },
      requestSandTeamAccess: {
        name: "RequestSandTeamAccess",
        I: vkm,
        O: _km,
        kind: Se.Unary
      },
      listPendingUserAccessRequests: {
        name: "ListPendingUserAccessRequests",
        I: bkm,
        O: Skm,
        kind: Se.Unary
      },
      getUsageSignalsProjectionSnapshot: {
        name: "GetUsageSignalsProjectionSnapshot",
        I: Vpb,
        O: fyE,
        kind: Se.Unary
      },
      getPlanInfo: {
        name: "GetPlanInfo",
        I: iqa,
        O: zkm,
        kind: Se.Unary
      },
      verifyAppleTransaction: {
        name: "VerifyAppleTransaction",
        I: Xkm,
        O: Qkm,
        kind: Se.Unary
      },
      verifyGooglePlayPurchase: {
        name: "VerifyGooglePlayPurchase",
        I: Zkm,
        O: Jkm,
        kind: Se.Unary
      },
      getGooglePlayBillingAccountId: {
        name: "GetGooglePlayBillingAccountId",
        I: e0m,
        O: n0m,
        kind: Se.Unary
      },
      inventoryGooglePlayPurchaseTokens: {
        name: "InventoryGooglePlayPurchaseTokens",
        I: a0m,
        O: l0m,
        kind: Se.Unary
      },
      restoreCommerceStorePurchases: {
        name: "RestoreCommerceStorePurchases",
        I: i0m,
        O: s0m,
        kind: Se.Unary
      },
      inspectGooglePlaySubscriptionInternal: {
        name: "InspectGooglePlaySubscriptionInternal",
        I: c0m,
        O: u0m,
        kind: Se.Unary
      },
      inspectGooglePlayTransactionsInternal: {
        name: "InspectGooglePlayTransactionsInternal",
        I: d0m,
        O: h0m,
        kind: Se.Unary
      },
      getCursorReviewEntitlement: {
        name: "GetCursorReviewEntitlement",
        I: m0m,
        O: g0m,
        kind: Se.Unary
      },
      searchOriginReviewPeople: {
        name: "SearchOriginReviewPeople",
        I: b0m,
        O: k0m,
        kind: Se.Unary
      },
      getOriginReviewPreferences: {
        name: "GetOriginReviewPreferences",
        I: w0m,
        O: C0m,
        kind: Se.Unary
      },
      setOriginReviewPreferences: {
        name: "SetOriginReviewPreferences",
        I: T0m,
        O: E0m,
        kind: Se.Unary
      },
      listRepoLearnedRules: {
        name: "ListRepoLearnedRules",
        I: gyE,
        O: vyE,
        kind: Se.Unary
      },
      removeRepoLearnedRule: {
        name: "RemoveRepoLearnedRule",
        I: byE,
        O: yyE,
        kind: Se.Unary
      },
      getUsageLimitPolicyStatus: {
        name: "GetUsageLimitPolicyStatus",
        I: I0m,
        O: A0m,
        kind: Se.Unary
      },
      getUsageLimitStatusAndActiveGrants: {
        name: "GetUsageLimitStatusAndActiveGrants",
        I: GZr,
        O: P0m,
        kind: Se.Unary
      },
      getCreditGrantsBalance: {
        name: "GetCreditGrantsBalance",
        I: L0m,
        O: O0m,
        kind: Se.Unary
      },
      getClientVisibleCreditGrants: {
        name: "GetClientVisibleCreditGrants",
        I: F0m,
        O: B0m,
        kind: Se.Unary
      },
      getAdvancedAnalyticsEnabled: {
        name: "GetAdvancedAnalyticsEnabled",
        I: j0m,
        O: $0m,
        kind: Se.Unary
      },
      getTokenUsage: {
        name: "GetTokenUsage",
        I: H0m,
        O: W0m,
        kind: Se.Unary
      },
      validateBedrockIamRole: {
        name: "ValidateBedrockIamRole",
        I: G0m,
        O: q0m,
        kind: Se.Unary
      },
      getTeamSpend: {
        name: "GetTeamSpend",
        I: K0m,
        O: X0m,
        kind: Se.Unary
      },
      getTeamSeatUpgradeRecommendations: {
        name: "GetTeamSeatUpgradeRecommendations",
        I: Z0m,
        O: ewm,
        kind: Se.Unary
      },
      getPendingSeatTierUpgradeRequests: {
        name: "GetPendingSeatTierUpgradeRequests",
        I: twm,
        O: iwm,
        kind: Se.Unary
      },
      getTeamSeatCapacity: {
        name: "GetTeamSeatCapacity",
        I: rwm,
        O: swm,
        kind: Se.Unary
      },
      startMergedTeamSeatChange: {
        name: "StartMergedTeamSeatChange",
        I: owm,
        O: awm,
        kind: Se.Unary
      },
      changeMergedTeamSeat: {
        name: "ChangeMergedTeamSeat",
        I: lwm,
        O: uwm,
        kind: Se.Unary
      },
      getMergedTeamSeatChanges: {
        name: "GetMergedTeamSeatChanges",
        I: dwm,
        O: pwm,
        kind: Se.Unary
      },
      getXaiTeamPlanManagement: {
        name: "GetXaiTeamPlanManagement",
        I: mwm,
        O: vwm,
        kind: Se.Unary
      },
      changeXaiTeamPlan: {
        name: "ChangeXaiTeamPlan",
        I: _wm,
        O: Cwm,
        kind: Se.Unary
      },
      getCurrentBillingCycle: {
        name: "GetCurrentBillingCycle",
        I: Twm,
        O: Ewm,
        kind: Se.Unary
      },
      getMonthlyBillingCycle: {
        name: "GetMonthlyBillingCycle",
        I: aqa,
        O: Iwm,
        kind: Se.Unary
      },
      getBugbotSettings: {
        name: "GetBugbotSettings",
        I: xwm,
        O: Awm,
        kind: Se.Unary
      },
      getBugbotAnalyticsV2: {
        name: "GetBugbotAnalyticsV2",
        I: Rwm,
        O: Pwm,
        kind: Se.Unary
      },
      getBugBotPRAnalytics: {
        name: "GetBugBotPRAnalytics",
        I: Mwm,
        O: Dwm,
        kind: Se.Unary
      },
      getGithubInstallations: {
        name: "GetGithubInstallations",
        I: zqt,
        O: cqa,
        kind: Se.Unary
      },
      getGithubInstallationTenantGrants: {
        name: "GetGithubInstallationTenantGrants",
        I: zwm,
        O: Vwm,
        kind: Se.Unary
      },
      grantGithubInstallationTenant: {
        name: "GrantGithubInstallationTenant",
        I: Ywm,
        O: Xwm,
        kind: Se.Unary
      },
      revokeGithubInstallationTenant: {
        name: "RevokeGithubInstallationTenant",
        I: Qwm,
        O: Zwm,
        kind: Se.Unary
      },
      getBugbotSuggestedRepos: {
        name: "GetBugbotSuggestedRepos",
        I: Jwm,
        O: eCm,
        kind: Se.Unary
      },
      getScmConnectionStatus: {
        name: "GetScmConnectionStatus",
        I: Vqt,
        O: Owm,
        kind: Se.Unary
      },
      getGithubRepoAccessStatus: {
        name: "GetGithubRepoAccessStatus",
        I: lqa,
        O: $wm,
        kind: Se.Unary
      },
      getScmConnectionStatuses: {
        name: "GetScmConnectionStatuses",
        I: Bwm,
        O: Uwm,
        kind: Se.Unary
      },
      getInstallationRepos: {
        name: "GetInstallationRepos",
        I: Bwi,
        O: yCm,
        kind: Se.Unary
      },
      fetchAllInstallationRepos: {
        name: "FetchAllInstallationRepos",
        I: Uwi,
        O: hqa,
        kind: Se.Unary
      },
      getInstallationGithubUsers: {
        name: "GetInstallationGithubUsers",
        I: pqa,
        O: kCm,
        kind: Se.Unary
      },
      getUserAdminOrganizations: {
        name: "GetUserAdminOrganizations",
        I: wCm,
        O: CCm,
        kind: Se.Unary
      },
      getTeamGithubUsers: {
        name: "GetTeamGithubUsers",
        I: mqa,
        O: ECm,
        kind: Se.Unary
      },
      addGithubUsersToTeam: {
        name: "AddGithubUsersToTeam",
        I: ICm,
        O: xCm,
        kind: Se.Unary
      },
      resolveGithubIdentities: {
        name: "ResolveGithubIdentities",
        I: ACm,
        O: RCm,
        kind: Se.Unary
      },
      getUserPullRequests: {
        name: "GetUserPullRequests",
        I: NCm,
        O: LCm,
        kind: Se.Unary
      },
      getUserReviewRequests: {
        name: "GetUserReviewRequests",
        I: FCm,
        O: BCm,
        kind: Se.Unary
      },
      getPullRequestForBranch: {
        name: "GetPullRequestForBranch",
        I: ONm,
        O: FNm,
        kind: Se.Unary
      },
      updateGithubRepoSettings: {
        name: "UpdateGithubRepoSettings",
        I: iCm,
        O: rCm,
        kind: Se.Unary
      },
      updateGithubInstallationSettings: {
        name: "UpdateGithubInstallationSettings",
        I: sCm,
        O: oCm,
        kind: Se.Unary
      },
      updateAllGithubRepoSettings: {
        name: "UpdateAllGithubRepoSettings",
        I: pCm,
        O: gCm,
        kind: Se.Unary
      },
      updateGithubInstallationTeamScope: {
        name: "UpdateGithubInstallationTeamScope",
        I: aCm,
        O: lCm,
        kind: Se.Unary
      },
      updateSelfGithubAllowlist: {
        name: "UpdateSelfGithubAllowlist",
        I: vCm,
        O: bCm,
        kind: Se.Unary
      },
      getTeamBugbotSettings: {
        name: "GetTeamBugbotSettings",
        I: URm,
        O: $Rm,
        kind: Se.Unary
      },
      updateTeamBugbotSettings: {
        name: "UpdateTeamBugbotSettings",
        I: HRm,
        O: WRm,
        kind: Se.Unary
      },
      migrateTeamBugbotToUsageBasedBilling: {
        name: "MigrateTeamBugbotToUsageBasedBilling",
        I: GRm,
        O: qRm,
        kind: Se.Unary
      }