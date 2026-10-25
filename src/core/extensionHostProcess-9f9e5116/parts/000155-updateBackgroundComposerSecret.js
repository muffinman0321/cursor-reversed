updateBackgroundComposerSecret: {
        name: "UpdateBackgroundComposerSecret",
        I: _3n,
        O: T3n,
        kind: c.Unary
      },
      getMcpConfig: {
        name: "GetMcpConfig",
        I: g3n,
        O: v3n,
        kind: c.Unary
      },
      getEffectiveMcpConfigForUser: {
        name: "GetEffectiveMcpConfigForUser",
        I: h3n,
        O: f3n,
        kind: c.Unary
      },
      getAvailableMcpServers: {
        name: "GetAvailableMcpServers",
        I: E3n,
        O: R3n,
        kind: c.Unary
      },
      getMcpServerUsageSummary: {
        name: "GetMcpServerUsageSummary",
        I: C3n,
        O: A3n,
        kind: c.Unary
      },
      setMcpConfig: {
        name: "SetMcpConfig",
        I: N3n,
        O: M3n,
        kind: c.Unary
      },
      updateUserDefaultMcpSettings: {
        name: "UpdateUserDefaultMcpSettings",
        I: x3n,
        O: B3n,
        kind: c.Unary
      },
      markMcpServersSeen: {
        name: "MarkMcpServersSeen",
        I: F3n,
        O: q3n,
        kind: c.Unary
      },
      storeMcpOAuthToken: {
        name: "StoreMcpOAuthToken",
        I: H3n,
        O: V3n,
        kind: c.Unary
      },
      getMcpOAuthTokens: {
        name: "GetMcpOAuthTokens",
        I: W3n,
        O: K3n,
        kind: c.Unary
      },
      listSandMcpTools: {
        name: "ListSandMcpTools",
        I: z3n,
        O: Y3n,
        kind: c.Unary
      },
      previewTeamMcpTools: {
        name: "PreviewTeamMcpTools",
        I: X3n,
        O: J3n,
        kind: c.Unary
      },
      executeSandMcpTool: {
        name: "ExecuteSandMcpTool",
        I: Q3n,
        O: nBn,
        kind: c.Unary
      },
      readSandMcpResource: {
        name: "ReadSandMcpResource",
        I: aBn,
        O: tBn,
        kind: c.Unary
      },
      classifySandAutoReview: {
        name: "ClassifySandAutoReview",
        I: Z3n,
        O: eBn,
        kind: c.Unary
      },
      recordSandAuditEvents: {
        name: "RecordSandAuditEvents",
        I: vBn,
        O: hBn,
        kind: c.Unary
      },
      mcpOAuthRefreshLockBegin: {
        name: "McpOAuthRefreshLockBegin",
        I: fBn,
        O: EBn,
        kind: c.Unary
      },
      mcpOAuthRefreshLockRelease: {
        name: "McpOAuthRefreshLockRelease",
        I: RBn,
        O: SBn,
        kind: c.Unary
      },
      deleteMcpOAuthToken: {
        name: "DeleteMcpOAuthToken",
        I: yBn,
        O: CBn,
        kind: c.Unary
      },
      validateMcpOAuthTokens: {
        name: "ValidateMcpOAuthTokens",
        I: ABn,
        O: MBn,
        kind: c.Unary
      },
      checkHttpMcpStatus: {
        name: "CheckHttpMcpStatus",
        I: PBn,
        O: bBn,
        kind: c.Unary
      },
      storeMcpOAuthPendingState: {
        name: "StoreMcpOAuthPendingState",
        I: UBn,
        O: wBn,
        kind: c.Unary
      },
      getMcpOAuthPendingState: {
        name: "GetMcpOAuthPendingState",
        I: LBn,
        O: GBn,
        kind: c.Unary
      },
      renameMcpOAuthAccount: {
        name: "RenameMcpOAuthAccount",
        I: FBn,
        O: qBn,
        kind: c.Unary
      },
      deleteMcpOAuthAccount: {
        name: "DeleteMcpOAuthAccount",
        I: HBn,
        O: VBn,
        kind: c.Unary
      },
      completeMcpOAuth: {
        name: "CompleteMcpOAuth",
        I: xBn,
        O: BBn,
        kind: c.Unary
      },
      getPluginMcpConfig: {
        name: "GetPluginMcpConfig",
        I: WBn,
        O: KBn,
        kind: c.Unary
      },
      batchGetPluginMcpConfig: {
        name: "BatchGetPluginMcpConfig",
        I: $Bn,
        O: YBn,
        kind: c.Unary
      },
      addMcpServersFromPlugin: {
        name: "AddMcpServersFromPlugin",
        I: jBn,
        O: XBn,
        kind: c.Unary
      },
      moveUserMcpServerToTeam: {
        name: "MoveUserMcpServerToTeam",
        I: O3n,
        O: P3n,
        kind: c.Unary
      },
      getTeamMcpPlacementDefault: {
        name: "GetTeamMcpPlacementDefault",
        I: b3n,
        O: D3n,
        kind: c.Unary
      },
      updateTeamMcpPlacementDefault: {
        name: "UpdateTeamMcpPlacementDefault",
        I: U3n,
        O: w3n,
        kind: c.Unary
      },
      migrateTeamMcpServersToDefaultMarketplace: {
        name: "MigrateTeamMcpServersToDefaultMarketplace",
        I: L3n,
        O: G3n,
        kind: c.Unary
      },
      probeMcpUrl: {
        name: "ProbeMcpUrl",
        I: JBn,
        O: QBn,
        kind: c.Unary
      },
      createTeamWithFreeTrial: {
        name: "CreateTeamWithFreeTrial",
        I: nFn,
        O: aFn,
        kind: c.Unary
      },
      createTeamWithOrg: {
        name: "CreateTeamWithOrg",
        I: tFn,
        O: rFn,
        kind: c.Unary
      },
      getTeamHasValidPaymentMethod: {
        name: "GetTeamHasValidPaymentMethod",
        I: ZBn,
        O: eFn,
        kind: c.Unary
      },
      getTeamPrivacyModeForced: {
        name: "GetTeamPrivacyModeForced",
        I: Z2n,
        O: e3n,
        kind: c.Unary
      },
      switchTeamPrivacyMode: {
        name: "SwitchTeamPrivacyMode",
        I: J2n,
        O: Q2n,
        kind: c.Unary
      },
      updateFastRequests: {
        name: "UpdateFastRequests",
        I: _wn,
        O: Twn,
        kind: c.Unary
      },
      getFastRequests: {
        name: "GetFastRequests",
        I: gwn,
        O: kwn,
        kind: c.Unary
      },
      getDownloadLink: {
        name: "GetDownloadLink",
        I: wqn,
        O: Gqn,
        kind: c.Unary
      },
      getCliDownloadUrl: {
        name: "GetCliDownloadUrl",
        I: xqn,
        O: Bqn,
        kind: c.Unary
      },
      getSsoConfigurationLinks: {
        name: "GetSsoConfigurationLinks",
        I: Fqn,
        O: qqn,
        kind: c.Unary
      },
      getScimConfigurationLinks: {
        name: "GetScimConfigurationLinks",
        I: Hqn,
        O: Vqn,
        kind: c.Unary
      },
      setAdminOnlyUsagePricing: {
        name: "SetAdminOnlyUsagePricing",
        I: Kqn,
        O: $qn,
        kind: c.Unary
      },
      getYearlyUpgradeEligibility: {
        name: "GetYearlyUpgradeEligibility",
        I: zqn,
        O: Yqn,
        kind: c.Unary
      },
      upgradeToYearly: {
        name: "UpgradeToYearly",
        I: jqn,
        O: Xqn,
        kind: c.Unary
      },
      getEnterpriseCTAEligibility: {
        name: "GetEnterpriseCTAEligibility",
        I: Jqn,
        O: Qqn,
        kind: c.Unary
      },
      getUsageBasedPremiumRequests: {
        name: "GetUsageBasedPremiumRequests",
        I: Zqn,
        O: e6n,
        kind: c.Unary
      },
      setUsageBasedPremiumRequests: {
        name: "SetUsageBasedPremiumRequests",
        I: n6n,
        O: a6n,
        kind: c.Unary
      },
      getReferrals: {
        name: "GetReferrals",
        I: t6n,
        O: r6n,
        kind: c.Unary
      },
      getReferralCodes: {
        name: "GetReferralCodes",
        I: s6n,
        O: o6n,
        kind: c.Unary
      },
      createP2PReferralLink: {
        name: "CreateP2PReferralLink",
        I: i6n,
        O: l6n,
        kind: c.Unary
      },
      getP2PReferralStatus: {
        name: "GetP2PReferralStatus",
        I: m6n,
        O: c6n,
        kind: c.Unary
      },
      sendP2PReferralInvites: {
        name: "SendP2PReferralInvites",
        I: d6n,
        O: u6n,
        kind: c.Unary
      },
      getP2PReferralHistory: {
        name: "GetP2PReferralHistory",
        I: _6n,
        O: T6n,
        kind: c.Unary
      },
      checkReferralAllowlist: {
        name: "CheckReferralAllowlist",
        I: k6n,
        O: v6n,
        kind: c.Unary
      },
      checkReferralCode: {
        name: "CheckReferralCode",
        I: f6n,
        O: E6n,
        kind: c.Unary
      },
      redeemGiftCode: {
        name: "RedeemGiftCode",
        I: Dea,
        O: Uea,
        kind: c.Unary
      },
      getEventCodeInfo: {
        name: "GetEventCodeInfo",
        I: wea,
        O: Lea,
        kind: c.Unary
      },
      redeemEventCode: {
        name: "RedeemEventCode",
        I: Gea,
        O: xea,
        kind: c.Unary
      },
      getTeamRepos: {
        name: "GetTeamRepos",
        I: qne,
        O: Hne,
        kind: c.Unary
      },
      getTeamReposOrEmptyIfNotInTeam: {
        name: "GetTeamReposOrEmptyIfNotInTeam",
        I: qne,
        O: Hne,
        kind: c.Unary
      },
      getTeamRules: {
        name: "GetTeamRules",
        I: Kea,
        O: $ea,
        kind: c.Unary
      },
      createTeamRule: {
        name: "CreateTeamRule",
        I: zea,
        O: Yea,
        kind: c.Unary
      },
      updateTeamRule: {
        name: "UpdateTeamRule",
        I: jea,
        O: Xea,
        kind: c.Unary
      },
      deleteTeamRule: {
        name: "DeleteTeamRule",
        I: Jea,
        O: Qea,
        kind: c.Unary
      },
      getTeamGroupRules: {
        name: "GetTeamGroupRules",
        I: Zea,
        O: ena,
        kind: c.Unary
      },
      createTeamGroupRule: {
        name: "CreateTeamGroupRule",
        I: nna,
        O: ana,
        kind: c.Unary
      },
      updateTeamGroupRule: {
        name: "UpdateTeamGroupRule",
        I: tna,
        O: rna,
        kind: c.Unary
      },
      deleteTeamGroupRule: {
        name: "DeleteTeamGroupRule",
        I: sna,
        O: ona,
        kind: c.Unary
      },
      getTeamHooks: {
        name: "GetTeamHooks",
        I: ina,
        O: lna,
        kind: c.Unary
      },
      createTeamHook: {
        name: "CreateTeamHook",
        I: mna,
        O: cna,
        kind: c.Unary
      },
      updateTeamHook: {
        name: "UpdateTeamHook",
        I: dna,
        O: una,
        kind: c.Unary
      },
      deleteTeamHook: {
        name: "DeleteTeamHook",
        I: pna,
        O: _na,
        kind: c.Unary
      },
      getTeamCommands: {
        name: "GetTeamCommands",
        I: Tna,
        O: gna,
        kind: c.Unary
      },
      createTeamCommand: {
        name: "CreateTeamCommand",
        I: kna,
        O: vna,
        kind: c.Unary
      },
      updateTeamCommand: {
        name: "UpdateTeamCommand",
        I: hna,
        O: fna,
        kind: c.Unary
      },
      deleteTeamCommand: {
        name: "DeleteTeamCommand",
        I: Ena,
        O: Rna,
        kind: c.Unary
      },
      getGlobalCommands: {
        name: "GetGlobalCommands",
        I: yna,
        O: Cna,
        kind: c.Unary
      },
      getRepoSlashCommands: {
        name: "GetRepoSlashCommands",
        I: Ina,
        O: Ana,
        kind: c.Unary
      },
      getBackgroundComposerSlashCommands: {
        name: "GetBackgroundComposerSlashCommands",
        I: Nna,
        O: Mna,
        kind: c.Unary
      },
      getCloudAgentPluginsSnapshot: {
        name: "GetCloudAgentPluginsSnapshot",
        I: Ona,
        O: bna,
        kind: c.Unary
      },
      getBugbotTeamRules: {
        name: "GetBugbotTeamRules",
        I: Dna,
        O: Una,
        kind: c.Unary
      },
      createBugbotTeamRule: {
        name: "CreateBugbotTeamRule",
        I: wna,
        O: Lna,
        kind: c.Unary
      },
      updateBugbotTeamRule: {
        name: "UpdateBugbotTeamRule",
        I: Gna,
        O: xna,
        kind: c.Unary
      },
      deleteBugbotTeamRule: {
        name: "DeleteBugbotTeamRule",
        I: Bna,
        O: Fna,
        kind: c.Unary
      },
      getBugbotLearnedRules: {
        name: "GetBugbotLearnedRules",
        I: qna,
        O: Hna,
        kind: c.Unary
      },
      updateBugbotLearnedRule: {
        name: "UpdateBugbotLearnedRule",
        I: Vna,
        O: Wna,
        kind: c.Unary
      },
      deleteBugbotLearnedRule: {
        name: "DeleteBugbotLearnedRule",
        I: Kna,
        O: $na,
        kind: c.Unary
      },
      createBugbotManualRepositoryRule: {
        name: "CreateBugbotManualRepositoryRule",
        I: zna,
        O: Yna,
        kind: c.Unary
      },
      getBugbotManualRepositoryRules: {
        name: "GetBugbotManualRepositoryRules",
        I: jna,
        O: Xna,
        kind: c.Unary
      },
      updateBugbotManualRepositoryRule: {
        name: "UpdateBugbotManualRepositoryRule",
        I: Jna,
        O: Qna,
        kind: c.Unary
      },
      deleteBugbotManualRepositoryRule: {
        name: "DeleteBugbotManualRepositoryRule",
        I: Zna,
        O: eaa,
        kind: c.Unary
      },
      runDiamondToBugbotMigration: {
        name: "RunDiamondToBugbotMigration",
        I: naa,
        O: aaa,
        kind: c.Unary
      },
      getBugbotRuleAnalytics: {
        name: "GetBugbotRuleAnalytics",
        I: taa,
        O: raa,
        kind: c.Unary
      },
      getBugbotRuleById: {
        name: "GetBugbotRuleById",
        I: saa,
        O: oaa,
        kind: c.Unary
      },
      createTeamRepo: {
        name: "CreateTeamRepo",
        I: y6n,
        O: C6n,
        kind: c.Unary
      },
      deleteTeamRepo: {
        name: "DeleteTeamRepo",
        I: I6n,
        O: A6n,
        kind: c.Unary
      },
      addRepoPattern: {
        name: "AddRepoPattern",
        I: N6n,
        O: M6n,
        kind: c.Unary
      },
      removeRepoPattern: {
        name: "RemoveRepoPattern",
        I: O6n,
        O: P6n,
        kind: c.Unary
      },
      setTeamRepoType: {
        name: "SetTeamRepoType",
        I: aVn,
        O: tVn,
        kind: c.Unary
      },
      getTeamAdminSettings: {
        name: "GetTeamAdminSettings",
        I: Kne,
        O: eL,
        kind: c.Unary
      },
      getTeamAdminSettingsOrEmptyIfNotInTeam: {
        name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
        I: Kne,
        O: eL,
        kind: c.Unary
      },
      getBaseTeamAdminSettings: {
        name: "GetBaseTeamAdminSettings",
        I: oHn,
        O: eL,
        kind: c.Unary
      },
      getTeamOriginDisabled: {
        name: "GetTeamOriginDisabled",
        I: x6n,
        O: B6n,
        kind: c.Unary
      },
      updateTeamAdminSettings: {
        name: "UpdateTeamAdminSettings",
        I: iHn,
        O: lHn,
        kind: c.Unary
      },
      getTeamCustomerTelemetryDestinations: {
        name: "GetTeamCustomerTelemetryDestinations",
        I: qZn,
        O: HZn,
        kind: c.Unary
      },
      createTeamCustomerTelemetryDestination: {
        name: "CreateTeamCustomerTelemetryDestination",
        I: VZn,
        O: WZn,
        kind: c.Unary
      },
      updateTeamCustomerTelemetryDestination: {
        name: "UpdateTeamCustomerTelemetryDestination",
        I: KZn,
        O: $Zn,
        kind: c.Unary
      },
      deleteTeamCustomerTelemetryDestination: {
        name: "DeleteTeamCustomerTelemetryDestination",
        I: zZn,
        O: YZn,
        kind: c.Unary
      },
      testTeamCustomerTelemetryDestinationConnection: {
        name: "TestTeamCustomerTelemetryDestinationConnection",
        I: jZn,
        O: XZn,
        kind: c.Unary
      },
      getTeamCustomerTelemetryDestinationHealth: {
        name: "GetTeamCustomerTelemetryDestinationHealth",
        I: ZZn,
        O: eea,
        kind: c.Unary
      },
      getTeamCustomerTelemetryContentExportOptIn: {
        name: "GetTeamCustomerTelemetryContentExportOptIn",
        I: nea,
        O: aea,
        kind: c.Unary
      },
      updateTeamCustomerTelemetryContentExportOptIn: {
        name: "UpdateTeamCustomerTelemetryContentExportOptIn",
        I: tea,
        O: rea,
        kind: c.Unary
      },
      getTeamInferenceHookConfig: {
        name: "GetTeamInferenceHookConfig",
        I: iea,
        O: lea,
        kind: c.Unary
      },
      updateTeamInferenceHookConfig: {
        name: "UpdateTeamInferenceHookConfig",
        I: mea,
        O: cea,
        kind: c.Unary
      },
      rotateTeamInferenceHookSigningSecret: {
        name: "RotateTeamInferenceHookSigningSecret",
        I: dea,
        O: uea,
        kind: c.Unary
      },
      getTeamInferenceHookHealth: {
        name: "GetTeamInferenceHookHealth",
        I: _ea,
        O: Tea,
        kind: c.Unary
      },
      resetTeamInferenceHookBreaker: {
        name: "ResetTeamInferenceHookBreaker",
        I: gea,
        O: kea,
        kind: c.Unary
      },
      getTeamLlmGatewayCredentialStatus: {
        name: "GetTeamLlmGatewayCredentialStatus",
        I: w7n,
        O: L7n,
        kind: c.Unary
      },
      setTeamLlmGatewayCredential: {
        name: "SetTeamLlmGatewayCredential",
        I: G7n,
        O: x7n,
        kind: c.Unary
      },
      replaceTeamLlmGatewayCredential: {
        name: "ReplaceTeamLlmGatewayCredential",
        I: B7n,
        O: F7n,
        kind: c.Unary
      },
      clearTeamLlmGatewayCredential: {
        name: "ClearTeamLlmGatewayCredential",
        I: q7n,
        O: H7n,
        kind: c.Unary
      },
      updateTeamLlmGatewayModelDiscovery: {
        name: "UpdateTeamLlmGatewayModelDiscovery",
        I: W7n,
        O: K7n,
        kind: c.Unary
      },
      updateTeamLlmGatewayProviderEndpoints: {
        name: "UpdateTeamLlmGatewayProviderEndpoints",
        I: $7n,
        O: z7n,
        kind: c.Unary
      },
      setTeamNoZdrModelConsent: {
        name: "SetTeamNoZdrModelConsent",
        I: cjn,
        O: djn,
        kind: c.Unary
      },
      setOrganizationNoZdrModelConsent: {
        name: "SetOrganizationNoZdrModelConsent",
        I: ujn,
        O: pjn,
        kind: c.Unary
      },
      getOrganizationPrivateInferencePolicy: {
        name: "GetOrganizationPrivateInferencePolicy",
        I: bla,
        O: Dla,
        kind: c.Unary
      },
      updateOrganizationPrivateInferencePolicy: {
        name: "UpdateOrganizationPrivateInferencePolicy",
        I: Ula,
        O: wla,
        kind: c.Unary
      },
      getTeamPrivateInferencePolicy: {
        name: "GetTeamPrivateInferencePolicy",
        I: Lla,
        O: Gla,
        kind: c.Unary
      },
      updateTeamPrivateInferencePolicy: {
        name: "UpdateTeamPrivateInferencePolicy",
        I: xla,
        O: Bla,
        kind: c.Unary
      },
      getOrganizationOnDemandSpendDisabled: {
        name: "GetOrganizationOnDemandSpendDisabled",
        I: _jn,
        O: Tjn,
        kind: c.Unary
      },
      setOrganizationOnDemandSpendDisabled: {
        name: "SetOrganizationOnDemandSpendDisabled",
        I: gjn,
        O: kjn,
        kind: c.Unary
      },
      getOrganizationCreditRequestButtonHidden: {
        name: "GetOrganizationCreditRequestButtonHidden",
        I: vjn,
        O: hjn,
        kind: c.Unary
      },
      setOrganizationCreditRequestButtonHidden: {
        name: "SetOrganizationCreditRequestButtonHidden",
        I: fjn,
        O: Ejn,
        kind: c.Unary
      },
      getOrganizationSsoJitAutoEnrollment: {
        name: "GetOrganizationSsoJitAutoEnrollment",
        I: Rjn,
        O: Sjn,
        kind: c.Unary
      },
      setOrganizationSsoJitAutoEnrollment: {
        name: "SetOrganizationSsoJitAutoEnrollment",
        I: yjn,
        O: Cjn,
        kind: c.Unary
      },
      getTeamSsoJitAutoEnrollment: {
        name: "GetTeamSsoJitAutoEnrollment",
        I: Ijn,
        O: Ajn,
        kind: c.Unary
      },
      setTeamSsoJitAutoEnrollment: {
        name: "SetTeamSsoJitAutoEnrollment",
        I: Njn,
        O: Mjn,
        kind: c.Unary
      },
      getOrganizationRemoteControlSettings: {
        name: "GetOrganizationRemoteControlSettings",
        I: Ojn,
        O: Pjn,
        kind: c.Unary
      },
      updateOrganizationRemoteControlSettings: {
        name: "UpdateOrganizationRemoteControlSettings",
        I: bjn,
        O: Djn,
        kind: c.Unary
      },
      setUserNoZdrModelConsent: {
        name: "SetUserNoZdrModelConsent",
        I: Ujn,
        O: wjn,
        kind: c.Unary
      },
      setTeamMemberNoZdrModelConsent: {
        name: "SetTeamMemberNoZdrModelConsent",
        I: Ljn,
        O: Gjn,
        kind: c.Unary
      },
      getNoZdrModelConsentStatus: {
        name: "GetNoZdrModelConsentStatus",
        I: xjn,
        O: qjn,
        kind: c.Unary
      },
      updateTeamInviteLinkTTLSetting: {
        name: "UpdateTeamInviteLinkTTLSetting",
        I: mHn,
        O: cHn,
        kind: c.Unary
      },
      updateTeamMemberInviteSetting: {
        name: "UpdateTeamMemberInviteSetting",
        I: dHn,
        O: uHn,
        kind: c.Unary
      },
      updateTeamDefaultMemberBillingTier: {
        name: "UpdateTeamDefaultMemberBillingTier",
        I: pHn,
        O: _Hn,
        kind: c.Unary
      },
      updateTeamSandOnboardingCompleted: {
        name: "UpdateTeamSandOnboardingCompleted",
        I: THn,
        O: gHn,
        kind: c.Unary
      },
      updateTeamSandSetupChecklistItem: {
        name: "UpdateTeamSandSetupChecklistItem",
        I: kHn,
        O: vHn,
        kind: c.Unary
      },
      markTeamSandOnboardingSeen: {
        name: "MarkTeamSandOnboardingSeen",
        I: hHn,
        O: fHn,
        kind: c.Unary
      },
      getTeamGrokBotEligibleUserIds: {
        name: "GetTeamGrokBotEligibleUserIds",
        I: EHn,
        O: RHn,
        kind: c.Unary
      },
      sendTeamSandOnboardingInvites: {
        name: "SendTeamSandOnboardingInvites",
        I: SHn,
        O: yHn,
        kind: c.Unary
      },
      getProtectedGitScopes: {
        name: "GetProtectedGitScopes",
        I: b6n,
        O: D6n,
        kind: c.Unary
      },
      createProtectedGitScope: {
        name: "CreateProtectedGitScope",
        I: U6n,
        O: w6n,
        kind: c.Unary
      },
      deleteProtectedGitScope: {
        name: "DeleteProtectedGitScope",
        I: L6n,
        O: G6n,
        kind: c.Unary
      },
      createTeamFreeTrialCode: {
        name: "CreateTeamFreeTrialCode",
        I: yae,
        O: Cae,
        kind: c.Unary
      },
      createTeamFreeTrialCodeInternal: {
        name: "CreateTeamFreeTrialCodeInternal",
        I: yae,
        O: Cae,
        kind: c.Unary
      },
      setTrialSpendLimitOverrideInternal: {
        name: "SetTrialSpendLimitOverrideInternal",
        I: CHn,
        O: IHn,
        kind: c.Unary
      },
      getTrialSpendLimitInternal: {
        name: "GetTrialSpendLimitInternal",
        I: AHn,
        O: NHn,
        kind: c.Unary
      },
      getOrganizationEnterpriseTrialExtendContextInternal: {
        name: "GetOrganizationEnterpriseTrialExtendContextInternal",
        I: MHn,
        O: PHn,
        kind: c.Unary
      },
      applyOrganizationEnterpriseTrialEndInternal: {
        name: "ApplyOrganizationEnterpriseTrialEndInternal",
        I: bHn,
        O: UHn,
        kind: c.Unary
      },
      getXaiUserUsageSnapshot: {
        name: "GetXaiUserUsageSnapshot",
        I: wHn,
        O: GHn,
        kind: c.Unary
      },
      getXaiUserPrepaidBilling: {
        name: "GetXaiUserPrepaidBilling",
        I: Pne,
        O: bne,
        kind: c.Unary
      },
      setXaiUserPrepaidAutoTopUp: {
        name: "SetXaiUserPrepaidAutoTopUp",
        I: Dne,
        O: Une,
        kind: c.Unary
      },
      getXaiCommerceBearerToken: {
        name: "GetXaiCommerceBearerToken",
        I: s5n,
        O: l5n,
        kind: c.Unary
      },
      getTeamOffboardingConfigInternal: {
        name: "GetTeamOffboardingConfigInternal",
        I: xHn,
        O: BHn,
        kind: c.Unary
      },
      updateTeamOffboardingConfigInternal: {
        name: "UpdateTeamOffboardingConfigInternal",
        I: FHn,
        O: qHn,
        kind: c.Unary
      },
      createTeamCreditGrantInternal: {
        name: "CreateTeamCreditGrantInternal",
        I: HHn,
        O: VHn,
        kind: c.Unary
      },
      listTeamCreditGrantsInternal: {
        name: "ListTeamCreditGrantsInternal",
        I: WHn,
        O: KHn,
        kind: c.Unary
      },
      createTeamsTrialV2ReferralCode: {
        name: "CreateTeamsTrialV2ReferralCode",
        I: $Hn,
        O: zHn,
        kind: c.Unary
      },
      getTeamAnalytics: {
        name: "GetTeamAnalytics",
        I: YHn,
        O: jHn,
        kind: c.Unary
      },
      getUserAnalytics: {
        name: "GetUserAnalytics",
        I: XHn,
        O: JHn,
        kind: c.Unary
      },
      getTeamRawData: {
        name: "GetTeamRawData",
        I: QHn,
        O: ZHn,
        kind: c.Unary
      },
      getClientUsageData: {
        name: "GetClientUsageData",
        I: rVn,
        O: sVn,
        kind: c.Unary
      },
      getCurrentPeriodUsage: {
        name: "GetCurrentPeriodUsage",
        I: iVn,
        O: lVn,
        kind: c.Unary
      },
      useSandBankedReset: {
        name: "UseSandBankedReset",
        I: uVn,
        O: pVn,
        kind: c.Unary
      },
      listSandBankedResets: {
        name: "ListSandBankedResets",
        I: _Vn,
        O: gVn,
        kind: c.Unary
      },
      getSandUsageStatus: {
        name: "GetSandUsageStatus",
        I: $Vn,
        O: zVn,
        kind: c.Unary
      },
      startSandTrial: {
        name: "StartSandTrial",
        I: XVn,
        O: tWn,
        kind: c.Unary
      },
      claimSandTrialWithDeviceAttestation: {
        name: "ClaimSandTrialWithDeviceAttestation",
        I: JVn,
        O: QVn,
        kind: c.Unary
      },
      resetSandTrialDeviceAttestation: {
        name: "ResetSandTrialDeviceAttestation",
        I: eWn,
        O: nWn,
        kind: c.Unary
      },
      isEligibleForSandTrial: {
        name: "IsEligibleForSandTrial",
        I: oWn,
        O: iWn,
        kind: c.Unary
      },
      getSandTrialClaimStatus: {
        name: "GetSandTrialClaimStatus",
        I: cWn,
        O: dWn,
        kind: c.Unary
      },
      cancelSandTrial: {
        name: "CancelSandTrial",
        I: lWn,
        O: mWn,
        kind: c.Unary
      },
      getSandAccessStatus: {
        name: "GetSandAccessStatus",
        I: kVn,
        O: hVn,
        kind: c.Unary
      },
      getSandMarketingIdentity: {
        name: "GetSandMarketingIdentity",
        I: VVn,
        O: WVn,
        kind: c.Unary
      },
      registerSandMachine: {
        name: "RegisterSandMachine",
        I: IVn,
        O: AVn,
        kind: c.Unary
      },
      listSandMachines: {
        name: "ListSandMachines",
        I: NVn,
        O: MVn,
        kind: c.Unary
      },
      updateSandMachineLabel: {
        name: "UpdateSandMachineLabel",
        I: OVn,
        O: PVn,
        kind: c.Unary
      },
      updateSandMachineLocalToolPermission: {
        name: "UpdateSandMachineLocalToolPermission",
        I: bVn,
        O: DVn,
        kind: c.Unary
      },
      getSandMachineMessagesEnabled: {
        name: "GetSandMachineMessagesEnabled",
        I: UVn,
        O: wVn,
        kind: c.Unary
      },
      updateSandMachineMessagesEnabled: {
        name: "UpdateSandMachineMessagesEnabled",
        I: LVn,
        O: GVn,
        kind: c.Unary
      },
      removeSandMachine: {
        name: "RemoveSandMachine",
        I: ola,
        O: ila,
        kind: c.Unary
      },
      requestSandTeamAccess: {
        name: "RequestSandTeamAccess",
        I: xVn,
        O: BVn,
        kind: c.Unary
      },
      listPendingUserAccessRequests: {
        name: "ListPendingUserAccessRequests",
        I: FVn,
        O: HVn,
        kind: c.Unary
      },
      getUsageSignalsProjectionSnapshot: {
        name: "GetUsageSignalsProjectionSnapshot",
        I: jla,
        O: Xla,
        kind: c.Unary
      },
      getPlanInfo: {
        name: "GetPlanInfo",
        I: pWn,
        O: _Wn,
        kind: c.Unary
      },
      verifyAppleTransaction: {
        name: "VerifyAppleTransaction",
        I: vWn,
        O: hWn,
        kind: c.Unary
      },
      verifyGooglePlayPurchase: {
        name: "VerifyGooglePlayPurchase",
        I: fWn,
        O: EWn,
        kind: c.Unary
      },
      getGooglePlayBillingAccountId: {
        name: "GetGooglePlayBillingAccountId",
        I: RWn,
        O: yWn,
        kind: c.Unary
      },
      inventoryGooglePlayPurchaseTokens: {
        name: "InventoryGooglePlayPurchaseTokens",
        I: MWn,
        O: OWn,
        kind: c.Unary
      },
      restoreCommerceStorePurchases: {
        name: "RestoreCommerceStorePurchases",
        I: CWn,
        O: AWn,
        kind: c.Unary
      },
      inspectGooglePlaySubscriptionInternal: {
        name: "InspectGooglePlaySubscriptionInternal",
        I: PWn,
        O: bWn,
        kind: c.Unary
      },
      inspectGooglePlayTransactionsInternal: {
        name: "InspectGooglePlayTransactionsInternal",
        I: DWn,
        O: UWn,
        kind: c.Unary
      },
      getCursorReviewEntitlement: {
        name: "GetCursorReviewEntitlement",
        I: LWn,
        O: xWn,
        kind: c.Unary
      },
      searchOriginReviewPeople: {
        name: "SearchOriginReviewPeople",
        I: qWn,
        O: WWn,
        kind: c.Unary
      },
      getOriginReviewPreferences: {
        name: "GetOriginReviewPreferences",
        I: KWn,
        O: $Wn,
        kind: c.Unary
      },
      setOriginReviewPreferences: {
        name: "SetOriginReviewPreferences",
        I: zWn,
        O: YWn,
        kind: c.Unary
      },
      listRepoLearnedRules: {
        name: "ListRepoLearnedRules",
        I: Jla,
        O: Qla,
        kind: c.Unary
      },
      removeRepoLearnedRule: {
        name: "RemoveRepoLearnedRule",
        I: ema,
        O: nma,
        kind: c.Unary
      },
      getUsageLimitPolicyStatus: {
        name: "GetUsageLimitPolicyStatus",
        I: jWn,
        O: JWn,
        kind: c.Unary
      },
      getUsageLimitStatusAndActiveGrants: {
        name: "GetUsageLimitStatusAndActiveGrants",
        I: QWn,
        O: nKn,
        kind: c.Unary
      },
      getCreditGrantsBalance: {
        name: "GetCreditGrantsBalance",
        I: sKn,
        O: oKn,
        kind: c.Unary
      },
      getClientVisibleCreditGrants: {
        name: "GetClientVisibleCreditGrants",
        I: iKn,
        O: lKn,
        kind: c.Unary
      },
      getAdvancedAnalyticsEnabled: {
        name: "GetAdvancedAnalyticsEnabled",
        I: cKn,
        O: dKn,
        kind: c.Unary
      },
      getTokenUsage: {
        name: "GetTokenUsage",
        I: uKn,
        O: pKn,
        kind: c.Unary
      },
      validateBedrockIamRole: {
        name: "ValidateBedrockIamRole",
        I: _Kn,
        O: TKn,
        kind: c.Unary
      },
      getTeamSpend: {
        name: "GetTeamSpend",
        I: vKn,
        O: fKn,
        kind: c.Unary
      },
      getTeamSeatUpgradeRecommendations: {
        name: "GetTeamSeatUpgradeRecommendations",
        I: RKn,
        O: yKn,
        kind: c.Unary
      },
      getPendingSeatTierUpgradeRequests: {
        name: "GetPendingSeatTierUpgradeRequests",
        I: CKn,
        O: AKn,
        kind: c.Unary
      },
      getTeamSeatCapacity: {
        name: "GetTeamSeatCapacity",
        I: NKn,
        O: MKn,
        kind: c.Unary
      },
      startMergedTeamSeatChange: {
        name: "StartMergedTeamSeatChange",
        I: OKn,
        O: PKn,
        kind: c.Unary
      },
      changeMergedTeamSeat: {
        name: "ChangeMergedTeamSeat",
        I: bKn,
        O: UKn,
        kind: c.Unary
      },
      getMergedTeamSeatChanges: {
        name: "GetMergedTeamSeatChanges",
        I: wKn,
        O: GKn,
        kind: c.Unary
      },
      getXaiTeamPlanManagement: {
        name: "GetXaiTeamPlanManagement",
        I: xKn,
        O: qKn,
        kind: c.Unary
      },
      changeXaiTeamPlan: {
        name: "ChangeXaiTeamPlan",
        I: HKn,
        O: YKn,
        kind: c.Unary
      },
      getCurrentBillingCycle: {
        name: "GetCurrentBillingCycle",
        I: jKn,
        O: XKn,
        kind: c.Unary
      },
      getMonthlyBillingCycle: {
        name: "GetMonthlyBillingCycle",
        I: JKn,
        O: QKn,
        kind: c.Unary
      },
      getBugbotSettings: {
        name: "GetBugbotSettings",
        I: ZKn,
        O: e$n,
        kind: c.Unary
      },
      getBugbotAnalyticsV2: {
        name: "GetBugbotAnalyticsV2",
        I: n$n,
        O: a$n,
        kind: c.Unary
      },
      getBugBotPRAnalytics: {
        name: "GetBugBotPRAnalytics",
        I: t$n,
        O: r$n,
        kind: c.Unary
      },
      getGithubInstallations: {
        name: "GetGithubInstallations",
        I: wae,
        O: Lae,
        kind: c.Unary
      },
      getGithubInstallationTenantGrants: {
        name: "GetGithubInstallationTenantGrants",
        I: f$n,
        O: E$n,
        kind: c.Unary
      },
      grantGithubInstallationTenant: {
        name: "GrantGithubInstallationTenant",
        I: S$n,
        O: y$n,
        kind: c.Unary
      },
      revokeGithubInstallationTenant: {
        name: "RevokeGithubInstallationTenant",
        I: C$n,
        O: I$n,
        kind: c.Unary
      },
      getBugbotSuggestedRepos: {
        name: "GetBugbotSuggestedRepos",
        I: A$n,
        O: N$n,
        kind: c.Unary
      },
      getScmConnectionStatus: {
        name: "GetScmConnectionStatus",
        I: i$n,
        O: l$n,
        kind: c.Unary
      },
      getGithubRepoAccessStatus: {
        name: "GetGithubRepoAccessStatus",
        I: p$n,
        O: _$n,
        kind: c.Unary
      },
      getScmConnectionStatuses: {
        name: "GetScmConnectionStatuses",
        I: c$n,
        O: d$n,
        kind: c.Unary
      },
      getInstallationRepos: {
        name: "GetInstallationRepos",
        I: Y$n,
        O: j$n,
        kind: c.Unary
      },
      fetchAllInstallationRepos: {
        name: "FetchAllInstallationRepos",
        I: Bae,
        O: Fae,
        kind: c.Unary
      },
      getInstallationGithubUsers: {
        name: "GetInstallationGithubUsers",
        I: X$n,
        O: Q$n,
        kind: c.Unary
      },
      getUserAdminOrganizations: {
        name: "GetUserAdminOrganizations",
        I: Z$n,
        O: ezn,
        kind: c.Unary
      },
      getTeamGithubUsers: {
        name: "GetTeamGithubUsers",
        I: azn,
        O: tzn,
        kind: c.Unary
      },
      addGithubUsersToTeam: {
        name: "AddGithubUsersToTeam",
        I: rzn,
        O: szn,
        kind: c.Unary
      },
      resolveGithubIdentities: {
        name: "ResolveGithubIdentities",
        I: ozn,
        O: izn,
        kind: c.Unary
      },
      getUserPullRequests: {
        name: "GetUserPullRequests",
        I: dzn,
        O: uzn,
        kind: c.Unary
      },
      getUserReviewRequests: {
        name: "GetUserReviewRequests",
        I: _zn,
        O: Tzn,
        kind: c.Unary
      },
      getPullRequestForBranch: {
        name: "GetPullRequestForBranch",
        I: xoa,
        O: Boa,
        kind: c.Unary
      },
      updateGithubRepoSettings: {
        name: "UpdateGithubRepoSettings",
        I: P$n,
        O: b$n,
        kind: c.Unary
      },
      updateGithubInstallationSettings: {
        name: "UpdateGithubInstallationSettings",
        I: D$n,
        O: U$n,
        kind: c.Unary
      },
      updateAllGithubRepoSettings: {
        name: "UpdateAllGithubRepoSettings",
        I: q$n,
        O: W$n,
        kind: c.Unary
      },
      updateGithubInstallationTeamScope: {
        name: "UpdateGithubInstallationTeamScope",
        I: w$n,
        O: L$n,
        kind: c.Unary
      },
      updateSelfGithubAllowlist: {
        name: "UpdateSelfGithubAllowlist",
        I: K$n,
        O: z$n,
        kind: c.Unary
      },
      getTeamBugbotSettings: {
        name: "GetTeamBugbotSettings",
        I: DZn,
        O: wZn,
        kind: c.Unary
      },
      updateTeamBugbotSettings: {
        name: "UpdateTeamBugbotSettings",
        I: LZn,
        O: GZn,
        kind: c.Unary
      },
      migrateTeamBugbotToUsageBasedBilling: {
        name: "MigrateTeamBugbotToUsageBasedBilling",
        I: xZn,
        O: BZn,
        kind: c.Unary
      },
      getBugbotMergedPrScanSummary: {
        name: "GetBugbotMergedPrScanSummary",
        I: vea,
        O: hea,
        kind: c.Unary
      },
      getBugbotMode: {
        name: "GetBugbotMode",
        I: Eea,
        O: Rea,
        kind: c.Unary
      },
      updateBugbotMode: {
        name: "UpdateBugbotMode",
        I: Sea,
        O: yea,
        kind: c.Unary
      },
      getBugBotProUserMode: {
        name: "GetBugBotProUserMode",
        I: Cea,
        O: Iea,
        kind: c.Unary
      }