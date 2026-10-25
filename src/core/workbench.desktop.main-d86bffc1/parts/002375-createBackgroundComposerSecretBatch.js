createBackgroundComposerSecretBatch: {
        name: "CreateBackgroundComposerSecretBatch",
        I: ovd,
        O: cvd,
        kind: se.Unary
      },
      revokeBackgroundComposerSecret: {
        name: "RevokeBackgroundComposerSecret",
        I: hvd,
        O: pvd,
        kind: se.Unary
      },
      updateBackgroundComposerSecret: {
        name: "UpdateBackgroundComposerSecret",
        I: mvd,
        O: gvd,
        kind: se.Unary
      },
      getMcpConfig: {
        name: "GetMcpConfig",
        I: fvd,
        O: _vd,
        kind: se.Unary
      },
      getEffectiveMcpConfigForUser: {
        name: "GetEffectiveMcpConfigForUser",
        I: bvd,
        O: yvd,
        kind: se.Unary
      },
      getAvailableMcpServers: {
        name: "GetAvailableMcpServers",
        I: jao,
        O: IVi,
        kind: se.Unary
      },
      getMcpServerUsageSummary: {
        name: "GetMcpServerUsageSummary",
        I: kvd,
        O: Cvd,
        kind: se.Unary
      },
      setMcpConfig: {
        name: "SetMcpConfig",
        I: Tvd,
        O: Evd,
        kind: se.Unary
      },
      updateUserDefaultMcpSettings: {
        name: "UpdateUserDefaultMcpSettings",
        I: Nvd,
        O: Ovd,
        kind: se.Unary
      },
      markMcpServersSeen: {
        name: "MarkMcpServersSeen",
        I: Fvd,
        O: Bvd,
        kind: se.Unary
      },
      storeMcpOAuthToken: {
        name: "StoreMcpOAuthToken",
        I: Uvd,
        O: $vd,
        kind: se.Unary
      },
      getMcpOAuthTokens: {
        name: "GetMcpOAuthTokens",
        I: Hvd,
        O: Wvd,
        kind: se.Unary
      },
      listSandMcpTools: {
        name: "ListSandMcpTools",
        I: jvd,
        O: Vvd,
        kind: se.Unary
      },
      previewTeamMcpTools: {
        name: "PreviewTeamMcpTools",
        I: zvd,
        O: Kvd,
        kind: se.Unary
      },
      executeSandMcpTool: {
        name: "ExecuteSandMcpTool",
        I: Yvd,
        O: Qvd,
        kind: se.Unary
      },
      readSandMcpResource: {
        name: "ReadSandMcpResource",
        I: Jvd,
        O: e_d,
        kind: se.Unary
      },
      classifySandAutoReview: {
        name: "ClassifySandAutoReview",
        I: Xvd,
        O: Zvd,
        kind: se.Unary
      },
      recordSandAuditEvents: {
        name: "RecordSandAuditEvents",
        I: g_d,
        O: f_d,
        kind: se.Unary
      },
      mcpOAuthRefreshLockBegin: {
        name: "McpOAuthRefreshLockBegin",
        I: v_d,
        O: __d,
        kind: se.Unary
      },
      mcpOAuthRefreshLockRelease: {
        name: "McpOAuthRefreshLockRelease",
        I: b_d,
        O: y_d,
        kind: se.Unary
      },
      deleteMcpOAuthToken: {
        name: "DeleteMcpOAuthToken",
        I: qao,
        O: S_d,
        kind: se.Unary
      },
      validateMcpOAuthTokens: {
        name: "ValidateMcpOAuthTokens",
        I: w_d,
        O: T_d,
        kind: se.Unary
      },
      checkHttpMcpStatus: {
        name: "CheckHttpMcpStatus",
        I: xVi,
        O: I_d,
        kind: se.Unary
      },
      storeMcpOAuthPendingState: {
        name: "StoreMcpOAuthPendingState",
        I: A_d,
        O: R_d,
        kind: se.Unary
      },
      getMcpOAuthPendingState: {
        name: "GetMcpOAuthPendingState",
        I: M_d,
        O: D_d,
        kind: se.Unary
      },
      renameMcpOAuthAccount: {
        name: "RenameMcpOAuthAccount",
        I: L_d,
        O: N_d,
        kind: se.Unary
      },
      deleteMcpOAuthAccount: {
        name: "DeleteMcpOAuthAccount",
        I: O_d,
        O: F_d,
        kind: se.Unary
      },
      completeMcpOAuth: {
        name: "CompleteMcpOAuth",
        I: AVi,
        O: P_d,
        kind: se.Unary
      },
      getPluginMcpConfig: {
        name: "GetPluginMcpConfig",
        I: zao,
        O: B_d,
        kind: se.Unary
      },
      batchGetPluginMcpConfig: {
        name: "BatchGetPluginMcpConfig",
        I: U_d,
        O: H_d,
        kind: se.Unary
      },
      addMcpServersFromPlugin: {
        name: "AddMcpServersFromPlugin",
        I: W_d,
        O: G_d,
        kind: se.Unary
      },
      moveUserMcpServerToTeam: {
        name: "MoveUserMcpServerToTeam",
        I: Ivd,
        O: xvd,
        kind: se.Unary
      },
      getTeamMcpPlacementDefault: {
        name: "GetTeamMcpPlacementDefault",
        I: Avd,
        O: Rvd,
        kind: se.Unary
      },
      updateTeamMcpPlacementDefault: {
        name: "UpdateTeamMcpPlacementDefault",
        I: Mvd,
        O: Dvd,
        kind: se.Unary
      },
      migrateTeamMcpServersToDefaultMarketplace: {
        name: "MigrateTeamMcpServersToDefaultMarketplace",
        I: Pvd,
        O: Lvd,
        kind: se.Unary
      },
      probeMcpUrl: {
        name: "ProbeMcpUrl",
        I: j_d,
        O: V_d,
        kind: se.Unary
      },
      createTeamWithFreeTrial: {
        name: "CreateTeamWithFreeTrial",
        I: K_d,
        O: Y_d,
        kind: se.Unary
      },
      createTeamWithOrg: {
        name: "CreateTeamWithOrg",
        I: X_d,
        O: Z_d,
        kind: se.Unary
      },
      getTeamHasValidPaymentMethod: {
        name: "GetTeamHasValidPaymentMethod",
        I: q_d,
        O: z_d,
        kind: se.Unary
      },
      getTeamPrivacyModeForced: {
        name: "GetTeamPrivacyModeForced",
        I: Gao,
        O: evd,
        kind: se.Unary
      },
      switchTeamPrivacyMode: {
        name: "SwitchTeamPrivacyMode",
        I: Qfd,
        O: Jfd,
        kind: se.Unary
      },
      updateFastRequests: {
        name: "UpdateFastRequests",
        I: vao,
        O: bdd,
        kind: se.Unary
      },
      getFastRequests: {
        name: "GetFastRequests",
        I: _ao,
        O: ydd,
        kind: se.Unary
      },
      getDownloadLink: {
        name: "GetDownloadLink",
        I: wwd,
        O: Twd,
        kind: se.Unary
      },
      getCliDownloadUrl: {
        name: "GetCliDownloadUrl",
        I: Ewd,
        O: Iwd,
        kind: se.Unary
      },
      getSsoConfigurationLinks: {
        name: "GetSsoConfigurationLinks",
        I: xwd,
        O: Awd,
        kind: se.Unary
      },
      getScimConfigurationLinks: {
        name: "GetScimConfigurationLinks",
        I: Rwd,
        O: Mwd,
        kind: se.Unary
      },
      setAdminOnlyUsagePricing: {
        name: "SetAdminOnlyUsagePricing",
        I: Pwd,
        O: Lwd,
        kind: se.Unary
      },
      getYearlyUpgradeEligibility: {
        name: "GetYearlyUpgradeEligibility",
        I: Nwd,
        O: Owd,
        kind: se.Unary
      },
      upgradeToYearly: {
        name: "UpgradeToYearly",
        I: Fwd,
        O: Bwd,
        kind: se.Unary
      },
      getEnterpriseCTAEligibility: {
        name: "GetEnterpriseCTAEligibility",
        I: Uwd,
        O: $wd,
        kind: se.Unary
      },
      getUsageBasedPremiumRequests: {
        name: "GetUsageBasedPremiumRequests",
        I: Hwd,
        O: Wwd,
        kind: se.Unary
      },
      setUsageBasedPremiumRequests: {
        name: "SetUsageBasedPremiumRequests",
        I: Gwd,
        O: jwd,
        kind: se.Unary
      },
      getReferrals: {
        name: "GetReferrals",
        I: Vwd,
        O: qwd,
        kind: se.Unary
      },
      getReferralCodes: {
        name: "GetReferralCodes",
        I: zwd,
        O: Kwd,
        kind: se.Unary
      },
      createP2PReferralLink: {
        name: "CreateP2PReferralLink",
        I: dco,
        O: Ywd,
        kind: se.Unary
      },
      getP2PReferralStatus: {
        name: "GetP2PReferralStatus",
        I: hco,
        O: Xwd,
        kind: se.Unary
      },
      sendP2PReferralInvites: {
        name: "SendP2PReferralInvites",
        I: pco,
        O: Zwd,
        kind: se.Unary
      },
      getP2PReferralHistory: {
        name: "GetP2PReferralHistory",
        I: Jwd,
        O: eCd,
        kind: se.Unary
      },
      checkReferralAllowlist: {
        name: "CheckReferralAllowlist",
        I: nCd,
        O: iCd,
        kind: se.Unary
      },
      checkReferralCode: {
        name: "CheckReferralCode",
        I: sCd,
        O: oCd,
        kind: se.Unary
      },
      redeemGiftCode: {
        name: "RedeemGiftCode",
        I: jNd,
        O: VNd,
        kind: se.Unary
      },
      getEventCodeInfo: {
        name: "GetEventCodeInfo",
        I: qNd,
        O: zNd,
        kind: se.Unary
      },
      redeemEventCode: {
        name: "RedeemEventCode",
        I: KNd,
        O: YNd,
        kind: se.Unary
      },
      getTeamRepos: {
        name: "GetTeamRepos",
        I: LVi,
        O: mco,
        kind: se.Unary
      },
      getTeamReposOrEmptyIfNotInTeam: {
        name: "GetTeamReposOrEmptyIfNotInTeam",
        I: LVi,
        O: mco,
        kind: se.Unary
      },
      getTeamRules: {
        name: "GetTeamRules",
        I: n2d,
        O: i2d,
        kind: se.Unary
      },
      createTeamRule: {
        name: "CreateTeamRule",
        I: r2d,
        O: s2d,
        kind: se.Unary
      },
      updateTeamRule: {
        name: "UpdateTeamRule",
        I: o2d,
        O: a2d,
        kind: se.Unary
      },
      deleteTeamRule: {
        name: "DeleteTeamRule",
        I: c2d,
        O: l2d,
        kind: se.Unary
      },
      getTeamGroupRules: {
        name: "GetTeamGroupRules",
        I: u2d,
        O: d2d,
        kind: se.Unary
      },
      createTeamGroupRule: {
        name: "CreateTeamGroupRule",
        I: h2d,
        O: p2d,
        kind: se.Unary
      },
      updateTeamGroupRule: {
        name: "UpdateTeamGroupRule",
        I: m2d,
        O: g2d,
        kind: se.Unary
      },
      deleteTeamGroupRule: {
        name: "DeleteTeamGroupRule",
        I: f2d,
        O: v2d,
        kind: se.Unary
      },
      getTeamHooks: {
        name: "GetTeamHooks",
        I: _2d,
        O: b2d,
        kind: se.Unary
      },
      createTeamHook: {
        name: "CreateTeamHook",
        I: y2d,
        O: S2d,
        kind: se.Unary
      },
      updateTeamHook: {
        name: "UpdateTeamHook",
        I: k2d,
        O: w2d,
        kind: se.Unary
      },
      deleteTeamHook: {
        name: "DeleteTeamHook",
        I: C2d,
        O: T2d,
        kind: se.Unary
      },
      getTeamCommands: {
        name: "GetTeamCommands",
        I: tqi,
        O: E2d,
        kind: se.Unary
      },
      createTeamCommand: {
        name: "CreateTeamCommand",
        I: I2d,
        O: x2d,
        kind: se.Unary
      },
      updateTeamCommand: {
        name: "UpdateTeamCommand",
        I: A2d,
        O: R2d,
        kind: se.Unary
      },
      deleteTeamCommand: {
        name: "DeleteTeamCommand",
        I: M2d,
        O: D2d,
        kind: se.Unary
      },
      getGlobalCommands: {
        name: "GetGlobalCommands",
        I: nqi,
        O: L2d,
        kind: se.Unary
      },
      getRepoSlashCommands: {
        name: "GetRepoSlashCommands",
        I: Xlo,
        O: N2d,
        kind: se.Unary
      },
      getBackgroundComposerSlashCommands: {
        name: "GetBackgroundComposerSlashCommands",
        I: Zlo,
        O: O2d,
        kind: se.Unary
      },
      getCloudAgentPluginsSnapshot: {
        name: "GetCloudAgentPluginsSnapshot",
        I: Qlo,
        O: B2d,
        kind: se.Unary
      },
      getBugbotTeamRules: {
        name: "GetBugbotTeamRules",
        I: U2d,
        O: $2d,
        kind: se.Unary
      },
      createBugbotTeamRule: {
        name: "CreateBugbotTeamRule",
        I: H2d,
        O: W2d,
        kind: se.Unary
      },
      updateBugbotTeamRule: {
        name: "UpdateBugbotTeamRule",
        I: G2d,
        O: j2d,
        kind: se.Unary
      },
      deleteBugbotTeamRule: {
        name: "DeleteBugbotTeamRule",
        I: V2d,
        O: q2d,
        kind: se.Unary
      },
      getBugbotLearnedRules: {
        name: "GetBugbotLearnedRules",
        I: z2d,
        O: K2d,
        kind: se.Unary
      },
      updateBugbotLearnedRule: {
        name: "UpdateBugbotLearnedRule",
        I: Y2d,
        O: X2d,
        kind: se.Unary
      },
      deleteBugbotLearnedRule: {
        name: "DeleteBugbotLearnedRule",
        I: Z2d,
        O: Q2d,
        kind: se.Unary
      },
      createBugbotManualRepositoryRule: {
        name: "CreateBugbotManualRepositoryRule",
        I: J2d,
        O: eOd,
        kind: se.Unary
      },
      getBugbotManualRepositoryRules: {
        name: "GetBugbotManualRepositoryRules",
        I: tOd,
        O: nOd,
        kind: se.Unary
      },
      updateBugbotManualRepositoryRule: {
        name: "UpdateBugbotManualRepositoryRule",
        I: iOd,
        O: rOd,
        kind: se.Unary
      },
      deleteBugbotManualRepositoryRule: {
        name: "DeleteBugbotManualRepositoryRule",
        I: sOd,
        O: oOd,
        kind: se.Unary
      },
      runDiamondToBugbotMigration: {
        name: "RunDiamondToBugbotMigration",
        I: aOd,
        O: cOd,
        kind: se.Unary
      },
      getBugbotRuleAnalytics: {
        name: "GetBugbotRuleAnalytics",
        I: lOd,
        O: uOd,
        kind: se.Unary
      },
      getBugbotRuleById: {
        name: "GetBugbotRuleById",
        I: dOd,
        O: hOd,
        kind: se.Unary
      },
      createTeamRepo: {
        name: "CreateTeamRepo",
        I: lCd,
        O: uCd,
        kind: se.Unary
      },
      deleteTeamRepo: {
        name: "DeleteTeamRepo",
        I: dCd,
        O: hCd,
        kind: se.Unary
      },
      addRepoPattern: {
        name: "AddRepoPattern",
        I: pCd,
        O: mCd,
        kind: se.Unary
      },
      removeRepoPattern: {
        name: "RemoveRepoPattern",
        I: gCd,
        O: fCd,
        kind: se.Unary
      },
      setTeamRepoType: {
        name: "SetTeamRepoType",
        I: B1d,
        O: U1d,
        kind: se.Unary
      },
      getTeamAdminSettings: {
        name: "GetTeamAdminSettings",
        I: NVi,
        O: hCt,
        kind: se.Unary
      },
      getTeamAdminSettingsOrEmptyIfNotInTeam: {
        name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
        I: NVi,
        O: hCt,
        kind: se.Unary
      },
      getBaseTeamAdminSettings: {
        name: "GetBaseTeamAdminSettings",
        I: W0d,
        O: hCt,
        kind: se.Unary
      },
      getTeamOriginDisabled: {
        name: "GetTeamOriginDisabled",
        I: wCd,
        O: CCd,
        kind: se.Unary
      },
      updateTeamAdminSettings: {
        name: "UpdateTeamAdminSettings",
        I: G0d,
        O: j0d,
        kind: se.Unary
      },
      getTeamCustomerTelemetryDestinations: {
        name: "GetTeamCustomerTelemetryDestinations",
        I: QLd,
        O: JLd,
        kind: se.Unary
      },
      createTeamCustomerTelemetryDestination: {
        name: "CreateTeamCustomerTelemetryDestination",
        I: eNd,
        O: tNd,
        kind: se.Unary
      },
      updateTeamCustomerTelemetryDestination: {
        name: "UpdateTeamCustomerTelemetryDestination",
        I: nNd,
        O: iNd,
        kind: se.Unary
      },
      deleteTeamCustomerTelemetryDestination: {
        name: "DeleteTeamCustomerTelemetryDestination",
        I: rNd,
        O: sNd,
        kind: se.Unary
      },
      testTeamCustomerTelemetryDestinationConnection: {
        name: "TestTeamCustomerTelemetryDestinationConnection",
        I: oNd,
        O: aNd,
        kind: se.Unary
      },
      getTeamCustomerTelemetryDestinationHealth: {
        name: "GetTeamCustomerTelemetryDestinationHealth",
        I: uNd,
        O: dNd,
        kind: se.Unary
      },
      getTeamCustomerTelemetryContentExportOptIn: {
        name: "GetTeamCustomerTelemetryContentExportOptIn",
        I: hNd,
        O: pNd,
        kind: se.Unary
      },
      updateTeamCustomerTelemetryContentExportOptIn: {
        name: "UpdateTeamCustomerTelemetryContentExportOptIn",
        I: mNd,
        O: gNd,
        kind: se.Unary
      },
      getTeamInferenceHookConfig: {
        name: "GetTeamInferenceHookConfig",
        I: _Nd,
        O: bNd,
        kind: se.Unary
      },
      updateTeamInferenceHookConfig: {
        name: "UpdateTeamInferenceHookConfig",
        I: yNd,
        O: SNd,
        kind: se.Unary
      },
      rotateTeamInferenceHookSigningSecret: {
        name: "RotateTeamInferenceHookSigningSecret",
        I: kNd,
        O: wNd,
        kind: se.Unary
      },
      getTeamInferenceHookHealth: {
        name: "GetTeamInferenceHookHealth",
        I: TNd,
        O: ENd,
        kind: se.Unary
      },
      resetTeamInferenceHookBreaker: {
        name: "ResetTeamInferenceHookBreaker",
        I: INd,
        O: xNd,
        kind: se.Unary
      },
      getTeamLlmGatewayCredentialStatus: {
        name: "GetTeamLlmGatewayCredentialStatus",
        I: v0d,
        O: _0d,
        kind: se.Unary
      },
      setTeamLlmGatewayCredential: {
        name: "SetTeamLlmGatewayCredential",
        I: b0d,
        O: y0d,
        kind: se.Unary
      },
      replaceTeamLlmGatewayCredential: {
        name: "ReplaceTeamLlmGatewayCredential",
        I: S0d,
        O: k0d,
        kind: se.Unary
      },
      clearTeamLlmGatewayCredential: {
        name: "ClearTeamLlmGatewayCredential",
        I: w0d,
        O: C0d,
        kind: se.Unary
      },
      updateTeamLlmGatewayModelDiscovery: {
        name: "UpdateTeamLlmGatewayModelDiscovery",
        I: E0d,
        O: I0d,
        kind: se.Unary
      },
      updateTeamLlmGatewayProviderEndpoints: {
        name: "UpdateTeamLlmGatewayProviderEndpoints",
        I: x0d,
        O: A0d,
        kind: se.Unary
      },
      setTeamNoZdrModelConsent: {
        name: "SetTeamNoZdrModelConsent",
        I: MRd,
        O: DRd,
        kind: se.Unary
      },
      setOrganizationNoZdrModelConsent: {
        name: "SetOrganizationNoZdrModelConsent",
        I: PRd,
        O: LRd,
        kind: se.Unary
      },
      getOrganizationPrivateInferencePolicy: {
        name: "GetOrganizationPrivateInferencePolicy",
        I: O9d,
        O: F9d,
        kind: se.Unary
      },
      updateOrganizationPrivateInferencePolicy: {
        name: "UpdateOrganizationPrivateInferencePolicy",
        I: B9d,
        O: U9d,
        kind: se.Unary
      },
      getTeamPrivateInferencePolicy: {
        name: "GetTeamPrivateInferencePolicy",
        I: $9d,
        O: H9d,
        kind: se.Unary
      },
      updateTeamPrivateInferencePolicy: {
        name: "UpdateTeamPrivateInferencePolicy",
        I: W9d,
        O: G9d,
        kind: se.Unary
      },
      getOrganizationOnDemandSpendDisabled: {
        name: "GetOrganizationOnDemandSpendDisabled",
        I: NRd,
        O: ORd,
        kind: se.Unary
      },
      setOrganizationOnDemandSpendDisabled: {
        name: "SetOrganizationOnDemandSpendDisabled",
        I: FRd,
        O: BRd,
        kind: se.Unary
      },
      getOrganizationCreditRequestButtonHidden: {
        name: "GetOrganizationCreditRequestButtonHidden",
        I: URd,
        O: $Rd,
        kind: se.Unary
      },
      setOrganizationCreditRequestButtonHidden: {
        name: "SetOrganizationCreditRequestButtonHidden",
        I: HRd,
        O: WRd,
        kind: se.Unary
      },
      getOrganizationSsoJitAutoEnrollment: {
        name: "GetOrganizationSsoJitAutoEnrollment",
        I: GRd,
        O: jRd,
        kind: se.Unary
      },
      setOrganizationSsoJitAutoEnrollment: {
        name: "SetOrganizationSsoJitAutoEnrollment",
        I: VRd,
        O: qRd,
        kind: se.Unary
      },
      getTeamSsoJitAutoEnrollment: {
        name: "GetTeamSsoJitAutoEnrollment",
        I: zRd,
        O: KRd,
        kind: se.Unary
      },
      setTeamSsoJitAutoEnrollment: {
        name: "SetTeamSsoJitAutoEnrollment",
        I: YRd,
        O: XRd,
        kind: se.Unary
      },
      getOrganizationRemoteControlSettings: {
        name: "GetOrganizationRemoteControlSettings",
        I: ZRd,
        O: QRd,
        kind: se.Unary
      },
      updateOrganizationRemoteControlSettings: {
        name: "UpdateOrganizationRemoteControlSettings",
        I: JRd,
        O: eMd,
        kind: se.Unary
      },
      setUserNoZdrModelConsent: {
        name: "SetUserNoZdrModelConsent",
        I: tMd,
        O: nMd,
        kind: se.Unary
      },
      setTeamMemberNoZdrModelConsent: {
        name: "SetTeamMemberNoZdrModelConsent",
        I: iMd,
        O: rMd,
        kind: se.Unary
      },
      getNoZdrModelConsentStatus: {
        name: "GetNoZdrModelConsentStatus",
        I: sMd,
        O: cMd,
        kind: se.Unary
      },
      updateTeamInviteLinkTTLSetting: {
        name: "UpdateTeamInviteLinkTTLSetting",
        I: V0d,
        O: q0d,
        kind: se.Unary
      },
      updateTeamMemberInviteSetting: {
        name: "UpdateTeamMemberInviteSetting",
        I: z0d,
        O: K0d,
        kind: se.Unary
      },
      updateTeamDefaultMemberBillingTier: {
        name: "UpdateTeamDefaultMemberBillingTier",
        I: Y0d,
        O: X0d,
        kind: se.Unary
      },
      updateTeamSandOnboardingCompleted: {
        name: "UpdateTeamSandOnboardingCompleted",
        I: Z0d,
        O: Q0d,
        kind: se.Unary
      },
      updateTeamSandSetupChecklistItem: {
        name: "UpdateTeamSandSetupChecklistItem",
        I: J0d,
        O: e1d,
        kind: se.Unary
      },
      markTeamSandOnboardingSeen: {
        name: "MarkTeamSandOnboardingSeen",
        I: t1d,
        O: n1d,
        kind: se.Unary
      },
      getTeamGrokBotEligibleUserIds: {
        name: "GetTeamGrokBotEligibleUserIds",
        I: i1d,
        O: r1d,
        kind: se.Unary
      },
      sendTeamSandOnboardingInvites: {
        name: "SendTeamSandOnboardingInvites",
        I: s1d,
        O: o1d,
        kind: se.Unary
      },
      getProtectedGitScopes: {
        name: "GetProtectedGitScopes",
        I: vCd,
        O: _Cd,
        kind: se.Unary
      },
      createProtectedGitScope: {
        name: "CreateProtectedGitScope",
        I: bCd,
        O: yCd,
        kind: se.Unary
      },
      deleteProtectedGitScope: {
        name: "DeleteProtectedGitScope",
        I: SCd,
        O: kCd,
        kind: se.Unary
      },
      createTeamFreeTrialCode: {
        name: "CreateTeamFreeTrialCode",
        I: Zco,
        O: Qco,
        kind: se.Unary
      },
      createTeamFreeTrialCodeInternal: {
        name: "CreateTeamFreeTrialCodeInternal",
        I: Zco,
        O: Qco,
        kind: se.Unary
      },
      setTrialSpendLimitOverrideInternal: {
        name: "SetTrialSpendLimitOverrideInternal",
        I: a1d,
        O: c1d,
        kind: se.Unary
      },
      getTrialSpendLimitInternal: {
        name: "GetTrialSpendLimitInternal",
        I: l1d,
        O: u1d,
        kind: se.Unary
      },
      getOrganizationEnterpriseTrialExtendContextInternal: {
        name: "GetOrganizationEnterpriseTrialExtendContextInternal",
        I: d1d,
        O: p1d,
        kind: se.Unary
      },
      applyOrganizationEnterpriseTrialEndInternal: {
        name: "ApplyOrganizationEnterpriseTrialEndInternal",
        I: m1d,
        O: f1d,
        kind: se.Unary
      },
      getXaiUserUsageSnapshot: {
        name: "GetXaiUserUsageSnapshot",
        I: v1d,
        O: b1d,
        kind: se.Unary
      },
      getXaiUserPrepaidBilling: {
        name: "GetXaiUserPrepaidBilling",
        I: Qao,
        O: Jao,
        kind: se.Unary
      },
      setXaiUserPrepaidAutoTopUp: {
        name: "SetXaiUserPrepaidAutoTopUp",
        I: eco,
        O: tco,
        kind: se.Unary
      },
      getXaiCommerceBearerToken: {
        name: "GetXaiCommerceBearerToken",
        I: Xbd,
        O: Jbd,
        kind: se.Unary
      },
      getTeamOffboardingConfigInternal: {
        name: "GetTeamOffboardingConfigInternal",
        I: y1d,
        O: S1d,
        kind: se.Unary
      },
      updateTeamOffboardingConfigInternal: {
        name: "UpdateTeamOffboardingConfigInternal",
        I: k1d,
        O: w1d,
        kind: se.Unary
      },
      createTeamCreditGrantInternal: {
        name: "CreateTeamCreditGrantInternal",
        I: C1d,
        O: T1d,
        kind: se.Unary
      },
      listTeamCreditGrantsInternal: {
        name: "ListTeamCreditGrantsInternal",
        I: E1d,
        O: I1d,
        kind: se.Unary
      },
      createTeamsTrialV2ReferralCode: {
        name: "CreateTeamsTrialV2ReferralCode",
        I: x1d,
        O: A1d,
        kind: se.Unary
      },
      getTeamAnalytics: {
        name: "GetTeamAnalytics",
        I: R1d,
        O: M1d,
        kind: se.Unary
      },
      getUserAnalytics: {
        name: "GetUserAnalytics",
        I: D1d,
        O: P1d,
        kind: se.Unary
      },
      getTeamRawData: {
        name: "GetTeamRawData",
        I: L1d,
        O: N1d,
        kind: se.Unary
      },
      getClientUsageData: {
        name: "GetClientUsageData",
        I: $1d,
        O: H1d,
        kind: se.Unary
      },
      getCurrentPeriodUsage: {
        name: "GetCurrentPeriodUsage",
        I: $Vi,
        O: G1d,
        kind: se.Unary
      },
      useSandBankedReset: {
        name: "UseSandBankedReset",
        I: z1d,
        O: K1d,
        kind: se.Unary
      },
      listSandBankedResets: {
        name: "ListSandBankedResets",
        I: Y1d,
        O: Z1d,
        kind: se.Unary
      },
      getSandUsageStatus: {
        name: "GetSandUsageStatus",
        I: ITd,
        O: xTd,
        kind: se.Unary
      },
      startSandTrial: {
        name: "StartSandTrial",
        I: MTd,
        O: BTd,
        kind: se.Unary
      },
      claimSandTrialWithDeviceAttestation: {
        name: "ClaimSandTrialWithDeviceAttestation",
        I: DTd,
        O: PTd,
        kind: se.Unary
      },
      resetSandTrialDeviceAttestation: {
        name: "ResetSandTrialDeviceAttestation",
        I: NTd,
        O: OTd,
        kind: se.Unary
      },
      isEligibleForSandTrial: {
        name: "IsEligibleForSandTrial",
        I: HTd,
        O: WTd,
        kind: se.Unary
      },
      getSandTrialClaimStatus: {
        name: "GetSandTrialClaimStatus",
        I: VTd,
        O: qTd,
        kind: se.Unary
      },
      cancelSandTrial: {
        name: "CancelSandTrial",
        I: GTd,
        O: jTd,
        kind: se.Unary
      },
      getSandAccessStatus: {
        name: "GetSandAccessStatus",
        I: Q1d,
        O: eTd,
        kind: se.Unary
      },
      getSandMarketingIdentity: {
        name: "GetSandMarketingIdentity",
        I: CTd,
        O: TTd,
        kind: se.Unary
      },
      registerSandMachine: {
        name: "RegisterSandMachine",
        I: aTd,
        O: cTd,
        kind: se.Unary
      },
      listSandMachines: {
        name: "ListSandMachines",
        I: lTd,
        O: uTd,
        kind: se.Unary
      },
      updateSandMachineLabel: {
        name: "UpdateSandMachineLabel",
        I: dTd,
        O: hTd,
        kind: se.Unary
      },
      updateSandMachineLocalToolPermission: {
        name: "UpdateSandMachineLocalToolPermission",
        I: pTd,
        O: mTd,
        kind: se.Unary
      },
      getSandMachineMessagesEnabled: {
        name: "GetSandMachineMessagesEnabled",
        I: gTd,
        O: fTd,
        kind: se.Unary
      },
      updateSandMachineMessagesEnabled: {
        name: "UpdateSandMachineMessagesEnabled",
        I: vTd,
        O: _Td,
        kind: se.Unary
      },
      removeSandMachine: {
        name: "RemoveSandMachine",
        I: u9d,
        O: d9d,
        kind: se.Unary
      },
      requestSandTeamAccess: {
        name: "RequestSandTeamAccess",
        I: bTd,
        O: yTd,
        kind: se.Unary
      },
      listPendingUserAccessRequests: {
        name: "ListPendingUserAccessRequests",
        I: STd,
        O: wTd,
        kind: se.Unary
      },
      getUsageSignalsProjectionSnapshot: {
        name: "GetUsageSignalsProjectionSnapshot",
        I: LNp,
        O: KPb,
        kind: se.Unary
      },
      getPlanInfo: {
        name: "GetPlanInfo",
        I: rlo,
        O: KTd,
        kind: se.Unary
      },
      verifyAppleTransaction: {
        name: "VerifyAppleTransaction",
        I: QTd,
        O: JTd,
        kind: se.Unary
      },
      verifyGooglePlayPurchase: {
        name: "VerifyGooglePlayPurchase",
        I: eEd,
        O: tEd,
        kind: se.Unary
      },
      getGooglePlayBillingAccountId: {
        name: "GetGooglePlayBillingAccountId",
        I: nEd,
        O: rEd,
        kind: se.Unary
      },
      inventoryGooglePlayPurchaseTokens: {
        name: "InventoryGooglePlayPurchaseTokens",
        I: lEd,
        O: uEd,
        kind: se.Unary
      },
      restoreCommerceStorePurchases: {
        name: "RestoreCommerceStorePurchases",
        I: sEd,
        O: aEd,
        kind: se.Unary
      },
      inspectGooglePlaySubscriptionInternal: {
        name: "InspectGooglePlaySubscriptionInternal",
        I: dEd,
        O: hEd,
        kind: se.Unary
      },
      inspectGooglePlayTransactionsInternal: {
        name: "InspectGooglePlayTransactionsInternal",
        I: pEd,
        O: mEd,
        kind: se.Unary
      },
      getCursorReviewEntitlement: {
        name: "GetCursorReviewEntitlement",
        I: fEd,
        O: _Ed,
        kind: se.Unary
      },
      searchOriginReviewPeople: {
        name: "SearchOriginReviewPeople",
        I: SEd,
        O: CEd,
        kind: se.Unary
      },
      getOriginReviewPreferences: {
        name: "GetOriginReviewPreferences",
        I: TEd,
        O: EEd,
        kind: se.Unary
      },
      setOriginReviewPreferences: {
        name: "SetOriginReviewPreferences",
        I: IEd,
        O: xEd,
        kind: se.Unary
      },
      listRepoLearnedRules: {
        name: "ListRepoLearnedRules",
        I: YPb,
        O: XPb,
        kind: se.Unary
      },
      removeRepoLearnedRule: {
        name: "RemoveRepoLearnedRule",
        I: QPb,
        O: JPb,
        kind: se.Unary
      },
      getUsageLimitPolicyStatus: {
        name: "GetUsageLimitPolicyStatus",
        I: AEd,
        O: MEd,
        kind: se.Unary
      },
      getUsageLimitStatusAndActiveGrants: {
        name: "GetUsageLimitStatusAndActiveGrants",
        I: WVi,
        O: PEd,
        kind: se.Unary
      },
      getCreditGrantsBalance: {
        name: "GetCreditGrantsBalance",
        I: FEd,
        O: BEd,
        kind: se.Unary
      },
      getClientVisibleCreditGrants: {
        name: "GetClientVisibleCreditGrants",
        I: UEd,
        O: $Ed,
        kind: se.Unary
      },
      getAdvancedAnalyticsEnabled: {
        name: "GetAdvancedAnalyticsEnabled",
        I: WEd,
        O: GEd,
        kind: se.Unary
      },
      getTokenUsage: {
        name: "GetTokenUsage",
        I: jEd,
        O: VEd,
        kind: se.Unary
      },
      validateBedrockIamRole: {
        name: "ValidateBedrockIamRole",
        I: qEd,
        O: zEd,
        kind: se.Unary
      },
      getTeamSpend: {
        name: "GetTeamSpend",
        I: XEd,
        O: QEd,
        kind: se.Unary
      },
      getTeamSeatUpgradeRecommendations: {
        name: "GetTeamSeatUpgradeRecommendations",
        I: eId,
        O: nId,
        kind: se.Unary
      },
      getPendingSeatTierUpgradeRequests: {
        name: "GetPendingSeatTierUpgradeRequests",
        I: iId,
        O: sId,
        kind: se.Unary
      },
      getTeamSeatCapacity: {
        name: "GetTeamSeatCapacity",
        I: oId,
        O: aId,
        kind: se.Unary
      },
      startMergedTeamSeatChange: {
        name: "StartMergedTeamSeatChange",
        I: cId,
        O: lId,
        kind: se.Unary
      },
      changeMergedTeamSeat: {
        name: "ChangeMergedTeamSeat",
        I: uId,
        O: hId,
        kind: se.Unary
      },
      getMergedTeamSeatChanges: {
        name: "GetMergedTeamSeatChanges",
        I: pId,
        O: gId,
        kind: se.Unary
      },
      getXaiTeamPlanManagement: {
        name: "GetXaiTeamPlanManagement",
        I: fId,
        O: bId,
        kind: se.Unary
      },
      changeXaiTeamPlan: {
        name: "ChangeXaiTeamPlan",
        I: yId,
        O: EId,
        kind: se.Unary
      },
      getCurrentBillingCycle: {
        name: "GetCurrentBillingCycle",
        I: IId,
        O: xId,
        kind: se.Unary
      },
      getMonthlyBillingCycle: {
        name: "GetMonthlyBillingCycle",
        I: clo,
        O: AId,
        kind: se.Unary
      },
      getBugbotSettings: {
        name: "GetBugbotSettings",
        I: RId,
        O: MId,
        kind: se.Unary
      },
      getBugbotAnalyticsV2: {
        name: "GetBugbotAnalyticsV2",
        I: DId,
        O: PId,
        kind: se.Unary
      },
      getBugBotPRAnalytics: {
        name: "GetBugBotPRAnalytics",
        I: LId,
        O: NId,
        kind: se.Unary
      },
      getGithubInstallations: {
        name: "GetGithubInstallations",
        I: jVi,
        O: ulo,
        kind: se.Unary
      },
      getGithubInstallationTenantGrants: {
        name: "GetGithubInstallationTenantGrants",
        I: KId,
        O: YId,
        kind: se.Unary
      },
      grantGithubInstallationTenant: {
        name: "GrantGithubInstallationTenant",
        I: ZId,
        O: QId,
        kind: se.Unary
      },
      revokeGithubInstallationTenant: {
        name: "RevokeGithubInstallationTenant",
        I: JId,
        O: exd,
        kind: se.Unary
      },
      getBugbotSuggestedRepos: {
        name: "GetBugbotSuggestedRepos",
        I: txd,
        O: nxd,
        kind: se.Unary
      },
      getScmConnectionStatus: {
        name: "GetScmConnectionStatus",
        I: pCt,
        O: BId,
        kind: se.Unary
      },
      getGithubRepoAccessStatus: {
        name: "GetGithubRepoAccessStatus",
        I: llo,
        O: GId,
        kind: se.Unary
      },
      getScmConnectionStatuses: {
        name: "GetScmConnectionStatuses",
        I: $Id,
        O: HId,
        kind: se.Unary
      },
      getInstallationRepos: {
        name: "GetInstallationRepos",
        I: yOn,
        O: kxd,
        kind: se.Unary
      },
      fetchAllInstallationRepos: {
        name: "FetchAllInstallationRepos",
        I: qVi,
        O: mlo,
        kind: se.Unary
      },
      getInstallationGithubUsers: {
        name: "GetInstallationGithubUsers",
        I: glo,
        O: Cxd,
        kind: se.Unary
      },
      getUserAdminOrganizations: {
        name: "GetUserAdminOrganizations",
        I: Txd,
        O: Exd,
        kind: se.Unary
      },
      getTeamGithubUsers: {
        name: "GetTeamGithubUsers",
        I: flo,
        O: xxd,
        kind: se.Unary
      },
      addGithubUsersToTeam: {
        name: "AddGithubUsersToTeam",
        I: Axd,
        O: Rxd,
        kind: se.Unary
      },
      resolveGithubIdentities: {
        name: "ResolveGithubIdentities",
        I: Mxd,
        O: Dxd,
        kind: se.Unary
      },
      getUserPullRequests: {
        name: "GetUserPullRequests",
        I: Oxd,
        O: Fxd,
        kind: se.Unary
      },
      getUserReviewRequests: {
        name: "GetUserReviewRequests",
        I: Uxd,
        O: $xd,
        kind: se.Unary
      },
      getPullRequestForBranch: {
        name: "GetPullRequestForBranch",
        I: jBd,
        O: VBd,
        kind: se.Unary
      },
      updateGithubRepoSettings: {
        name: "UpdateGithubRepoSettings",
        I: sxd,
        O: oxd,
        kind: se.Unary
      },
      updateGithubInstallationSettings: {
        name: "UpdateGithubInstallationSettings",
        I: axd,
        O: cxd,
        kind: se.Unary
      },
      updateAllGithubRepoSettings: {
        name: "UpdateAllGithubRepoSettings",
        I: gxd,
        O: _xd,
        kind: se.Unary
      },
      updateGithubInstallationTeamScope: {
        name: "UpdateGithubInstallationTeamScope",
        I: lxd,
        O: uxd,
        kind: se.Unary
      },
      updateSelfGithubAllowlist: {
        name: "UpdateSelfGithubAllowlist",
        I: bxd,
        O: Sxd,
        kind: se.Unary
      },
      getTeamBugbotSettings: {
        name: "GetTeamBugbotSettings",
        I: jLd,
        O: qLd,
        kind: se.Unary
      },
      updateTeamBugbotSettings: {
        name: "UpdateTeamBugbotSettings",
        I: zLd,
        O: KLd,
        kind: se.Unary
      },
      migrateTeamBugbotToUsageBasedBilling: {
        name: "MigrateTeamBugbotToUsageBasedBilling",
        I: YLd,
        O: XLd,
        kind: se.Unary
      }