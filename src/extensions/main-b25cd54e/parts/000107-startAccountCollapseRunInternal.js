startAccountCollapseRunInternal: {
          name: "StartAccountCollapseRunInternal",
          I: MD,
          O: CD,
          kind: Ze.Unary
        },
        getAccountCollapseRunInternal: {
          name: "GetAccountCollapseRunInternal",
          I: bD,
          O: UD,
          kind: Ze.Unary
        },
        startCursorAccountCollapse: {
          name: "StartCursorAccountCollapse",
          I: PD,
          O: DD,
          kind: Ze.Unary
        },
        getCursorAccountCollapseByTarget: {
          name: "GetCursorAccountCollapseByTarget",
          I: LD,
          O: GD,
          kind: Ze.Unary
        },
        startCursorSessionAccountCollapse: {
          name: "StartCursorSessionAccountCollapse",
          I: wD,
          O: DD,
          kind: Ze.Unary
        },
        getCursorSessionAccountCollapse: {
          name: "GetCursorSessionAccountCollapse",
          I: FD,
          O: GD,
          kind: Ze.Unary
        },
        listCursorSessionAccountCollapseCandidates: {
          name: "ListCursorSessionAccountCollapseCandidates",
          I: BD,
          O: $D,
          kind: Ze.Unary
        },
        startCursorSessionAccountCollapseProof: {
          name: "StartCursorSessionAccountCollapseProof",
          I: qD,
          O: yL,
          kind: Ze.Unary
        },
        completeCursorSessionAccountCollapseProof: {
          name: "CompleteCursorSessionAccountCollapseProof",
          I: xD,
          O: RL,
          kind: Ze.Unary
        },
        sendDownloadEmail: {
          name: "SendDownloadEmail",
          I: Coe,
          O: boe,
          kind: Ze.Unary
        },
        getMonthlyInvoice: {
          name: "GetMonthlyInvoice",
          I: zV,
          O: XV,
          kind: Ze.Unary
        },
        listInvoiceCycles: {
          name: "ListInvoiceCycles",
          I: WV,
          O: JV,
          kind: Ze.Unary
        },
        getDailySpendByCategory: {
          name: "GetDailySpendByCategory",
          I: y6,
          O: R6,
          kind: Ze.Unary
        },
        getPricingHistory: {
          name: "GetPricingHistory",
          I: KV,
          O: YV,
          kind: Ze.Unary
        },
        listBackgroundComposerSecrets: {
          name: "ListBackgroundComposerSecrets",
          I: Fq,
          O: Bq,
          kind: Ze.Unary
        },
        createBackgroundComposerSecret: {
          name: "CreateBackgroundComposerSecret",
          I: xq,
          O: Vq,
          kind: Ze.Unary
        },
        createBackgroundComposerSecretBatch: {
          name: "CreateBackgroundComposerSecretBatch",
          I: Kq,
          O: jq,
          kind: Ze.Unary
        },
        revokeBackgroundComposerSecret: {
          name: "RevokeBackgroundComposerSecret",
          I: zq,
          O: Xq,
          kind: Ze.Unary
        },
        updateBackgroundComposerSecret: {
          name: "UpdateBackgroundComposerSecret",
          I: $q,
          O: Qq,
          kind: Ze.Unary
        },
        getMcpConfig: {
          name: "GetMcpConfig",
          I: Zq,
          O: ax,
          kind: Ze.Unary
        },
        getEffectiveMcpConfigForUser: {
          name: "GetEffectiveMcpConfigForUser",
          I: nx,
          O: sx,
          kind: Ze.Unary
        },
        getAvailableMcpServers: {
          name: "GetAvailableMcpServers",
          I: rx,
          O: tx,
          kind: Ze.Unary
        },
        getMcpServerUsageSummary: {
          name: "GetMcpServerUsageSummary",
          I: lx,
          O: cx,
          kind: Ze.Unary
        },
        setMcpConfig: {
          name: "SetMcpConfig",
          I: Tx,
          O: px,
          kind: Ze.Unary
        },
        updateUserDefaultMcpSettings: {
          name: "UpdateUserDefaultMcpSettings",
          I: Rx,
          O: Ix,
          kind: Ze.Unary
        },
        markMcpServersSeen: {
          name: "MarkMcpServersSeen",
          I: Nx,
          O: fx,
          kind: Ze.Unary
        },
        storeMcpOAuthToken: {
          name: "StoreMcpOAuthToken",
          I: Ox,
          O: hx,
          kind: Ze.Unary
        },
        getMcpOAuthTokens: {
          name: "GetMcpOAuthTokens",
          I: Ax,
          O: Mx,
          kind: Ze.Unary
        },
        listSandMcpTools: {
          name: "ListSandMcpTools",
          I: bx,
          O: Ux,
          kind: Ze.Unary
        },
        previewTeamMcpTools: {
          name: "PreviewTeamMcpTools",
          I: Dx,
          O: Lx,
          kind: Ze.Unary
        },
        executeSandMcpTool: {
          name: "ExecuteSandMcpTool",
          I: Gx,
          O: Bx,
          kind: Ze.Unary
        },
        readSandMcpResource: {
          name: "ReadSandMcpResource",
          I: qx,
          O: xx,
          kind: Ze.Unary
        },
        classifySandAutoReview: {
          name: "ClassifySandAutoReview",
          I: wx,
          O: Fx,
          kind: Ze.Unary
        },
        recordSandAuditEvents: {
          name: "RecordSandAuditEvents",
          I: nV,
          O: sV,
          kind: Ze.Unary
        },
        mcpOAuthRefreshLockBegin: {
          name: "McpOAuthRefreshLockBegin",
          I: oV,
          O: rV,
          kind: Ze.Unary
        },
        mcpOAuthRefreshLockRelease: {
          name: "McpOAuthRefreshLockRelease",
          I: tV,
          O: iV,
          kind: Ze.Unary
        },
        deleteMcpOAuthToken: {
          name: "DeleteMcpOAuthToken",
          I: mV,
          O: lV,
          kind: Ze.Unary
        },
        validateMcpOAuthTokens: {
          name: "ValidateMcpOAuthTokens",
          I: cV,
          O: pV,
          kind: Ze.Unary
        },
        checkHttpMcpStatus: {
          name: "CheckHttpMcpStatus",
          I: kV,
          O: uV,
          kind: Ze.Unary
        },
        storeMcpOAuthPendingState: {
          name: "StoreMcpOAuthPendingState",
          I: EV,
          O: vV,
          kind: Ze.Unary
        },
        getMcpOAuthPendingState: {
          name: "GetMcpOAuthPendingState",
          I: yV,
          O: SV,
          kind: Ze.Unary
        },
        renameMcpOAuthAccount: {
          name: "RenameMcpOAuthAccount",
          I: NV,
          O: fV,
          kind: Ze.Unary
        },
        deleteMcpOAuthAccount: {
          name: "DeleteMcpOAuthAccount",
          I: OV,
          O: hV,
          kind: Ze.Unary
        },
        completeMcpOAuth: {
          name: "CompleteMcpOAuth",
          I: RV,
          O: IV,
          kind: Ze.Unary
        },
        getPluginMcpConfig: {
          name: "GetPluginMcpConfig",
          I: AV,
          O: MV,
          kind: Ze.Unary
        },
        batchGetPluginMcpConfig: {
          name: "BatchGetPluginMcpConfig",
          I: CV,
          O: UV,
          kind: Ze.Unary
        },
        addMcpServersFromPlugin: {
          name: "AddMcpServersFromPlugin",
          I: PV,
          O: DV,
          kind: Ze.Unary
        },
        moveUserMcpServerToTeam: {
          name: "MoveUserMcpServerToTeam",
          I: _x,
          O: kx,
          kind: Ze.Unary
        },
        getTeamMcpPlacementDefault: {
          name: "GetTeamMcpPlacementDefault",
          I: ux,
          O: gx,
          kind: Ze.Unary
        },
        updateTeamMcpPlacementDefault: {
          name: "UpdateTeamMcpPlacementDefault",
          I: Ex,
          O: vx,
          kind: Ze.Unary
        },
        migrateTeamMcpServersToDefaultMarketplace: {
          name: "MigrateTeamMcpServersToDefaultMarketplace",
          I: yx,
          O: Sx,
          kind: Ze.Unary
        },
        probeMcpUrl: {
          name: "ProbeMcpUrl",
          I: LV,
          O: GV,
          kind: Ze.Unary
        },
        createTeamWithFreeTrial: {
          name: "CreateTeamWithFreeTrial",
          I: BV,
          O: qV,
          kind: Ze.Unary
        },
        createTeamWithOrg: {
          name: "CreateTeamWithOrg",
          I: xV,
          O: VV,
          kind: Ze.Unary
        },
        getTeamHasValidPaymentMethod: {
          name: "GetTeamHasValidPaymentMethod",
          I: wV,
          O: FV,
          kind: Ze.Unary
        },
        getTeamPrivacyModeForced: {
          name: "GetTeamPrivacyModeForced",
          I: Lq,
          O: Gq,
          kind: Ze.Unary
        },
        switchTeamPrivacyMode: {
          name: "SwitchTeamPrivacyMode",
          I: Pq,
          O: Dq,
          kind: Ze.Unary
        },
        updateFastRequests: {
          name: "UpdateFastRequests",
          I: pD,
          O: _D,
          kind: Ze.Unary
        },
        getFastRequests: {
          name: "GetFastRequests",
          I: kD,
          O: uD,
          kind: Ze.Unary
        },
        getDownloadLink: {
          name: "GetDownloadLink",
          I: qH,
          O: VH,
          kind: Ze.Unary
        },
        getCliDownloadUrl: {
          name: "GetCliDownloadUrl",
          I: KH,
          O: YH,
          kind: Ze.Unary
        },
        getSsoConfigurationLinks: {
          name: "GetSsoConfigurationLinks",
          I: jH,
          O: WH,
          kind: Ze.Unary
        },
        getScimConfigurationLinks: {
          name: "GetScimConfigurationLinks",
          I: HH,
          O: JH,
          kind: Ze.Unary
        },
        setAdminOnlyUsagePricing: {
          name: "SetAdminOnlyUsagePricing",
          I: XH,
          O: $H,
          kind: Ze.Unary
        },
        getYearlyUpgradeEligibility: {
          name: "GetYearlyUpgradeEligibility",
          I: QH,
          O: ZH,
          kind: Ze.Unary
        },
        upgradeToYearly: {
          name: "UpgradeToYearly",
          I: eJ,
          O: aJ,
          kind: Ze.Unary
        },
        getEnterpriseCTAEligibility: {
          name: "GetEnterpriseCTAEligibility",
          I: nJ,
          O: sJ,
          kind: Ze.Unary
        },
        getUsageBasedPremiumRequests: {
          name: "GetUsageBasedPremiumRequests",
          I: oJ,
          O: rJ,
          kind: Ze.Unary
        },
        setUsageBasedPremiumRequests: {
          name: "SetUsageBasedPremiumRequests",
          I: tJ,
          O: iJ,
          kind: Ze.Unary
        },
        getReferrals: {
          name: "GetReferrals",
          I: mJ,
          O: lJ,
          kind: Ze.Unary
        },
        getReferralCodes: {
          name: "GetReferralCodes",
          I: dJ,
          O: cJ,
          kind: Ze.Unary
        },
        createP2PReferralLink: {
          name: "CreateP2PReferralLink",
          I: TJ,
          O: pJ,
          kind: Ze.Unary
        },
        getP2PReferralStatus: {
          name: "GetP2PReferralStatus",
          I: _J,
          O: kJ,
          kind: Ze.Unary
        },
        sendP2PReferralInvites: {
          name: "SendP2PReferralInvites",
          I: uJ,
          O: gJ,
          kind: Ze.Unary
        },
        getP2PReferralHistory: {
          name: "GetP2PReferralHistory",
          I: vJ,
          O: yJ,
          kind: Ze.Unary
        },
        checkReferralAllowlist: {
          name: "CheckReferralAllowlist",
          I: RJ,
          O: IJ,
          kind: Ze.Unary
        },
        checkReferralCode: {
          name: "CheckReferralCode",
          I: fJ,
          O: OJ,
          kind: Ze.Unary
        },
        redeemGiftCode: {
          name: "RedeemGiftCode",
          I: Yee,
          O: jee,
          kind: Ze.Unary
        },
        getEventCodeInfo: {
          name: "GetEventCodeInfo",
          I: Wee,
          O: Hee,
          kind: Ze.Unary
        },
        redeemEventCode: {
          name: "RedeemEventCode",
          I: Jee,
          O: zee,
          kind: Ze.Unary
        },
        getTeamRepos: {
          name: "GetTeamRepos",
          I: AJ,
          O: MJ,
          kind: Ze.Unary
        },
        getTeamReposOrEmptyIfNotInTeam: {
          name: "GetTeamReposOrEmptyIfNotInTeam",
          I: AJ,
          O: MJ,
          kind: Ze.Unary
        },
        getTeamRules: {
          name: "GetTeamRules",
          I: sae,
          O: oae,
          kind: Ze.Unary
        },
        createTeamRule: {
          name: "CreateTeamRule",
          I: rae,
          O: tae,
          kind: Ze.Unary
        },
        updateTeamRule: {
          name: "UpdateTeamRule",
          I: iae,
          O: mae,
          kind: Ze.Unary
        },
        deleteTeamRule: {
          name: "DeleteTeamRule",
          I: lae,
          O: dae,
          kind: Ze.Unary
        },
        getTeamGroupRules: {
          name: "GetTeamGroupRules",
          I: cae,
          O: Tae,
          kind: Ze.Unary
        },
        createTeamGroupRule: {
          name: "CreateTeamGroupRule",
          I: pae,
          O: _ae,
          kind: Ze.Unary
        },
        updateTeamGroupRule: {
          name: "UpdateTeamGroupRule",
          I: kae,
          O: uae,
          kind: Ze.Unary
        },
        deleteTeamGroupRule: {
          name: "DeleteTeamGroupRule",
          I: gae,
          O: Eae,
          kind: Ze.Unary
        },
        getTeamHooks: {
          name: "GetTeamHooks",
          I: yae,
          O: Sae,
          kind: Ze.Unary
        },
        createTeamHook: {
          name: "CreateTeamHook",
          I: Rae,
          O: Iae,
          kind: Ze.Unary
        },
        updateTeamHook: {
          name: "UpdateTeamHook",
          I: Nae,
          O: fae,
          kind: Ze.Unary
        },
        deleteTeamHook: {
          name: "DeleteTeamHook",
          I: Oae,
          O: hae,
          kind: Ze.Unary
        },
        getTeamCommands: {
          name: "GetTeamCommands",
          I: Mae,
          O: Cae,
          kind: Ze.Unary
        },
        createTeamCommand: {
          name: "CreateTeamCommand",
          I: bae,
          O: Uae,
          kind: Ze.Unary
        },
        updateTeamCommand: {
          name: "UpdateTeamCommand",
          I: Pae,
          O: Dae,
          kind: Ze.Unary
        },
        deleteTeamCommand: {
          name: "DeleteTeamCommand",
          I: Lae,
          O: Gae,
          kind: Ze.Unary
        },
        getGlobalCommands: {
          name: "GetGlobalCommands",
          I: Fae,
          O: Bae,
          kind: Ze.Unary
        },
        getRepoSlashCommands: {
          name: "GetRepoSlashCommands",
          I: qae,
          O: xae,
          kind: Ze.Unary
        },
        getBackgroundComposerSlashCommands: {
          name: "GetBackgroundComposerSlashCommands",
          I: Vae,
          O: Kae,
          kind: Ze.Unary
        },
        getCloudAgentPluginsSnapshot: {
          name: "GetCloudAgentPluginsSnapshot",
          I: Yae,
          O: Wae,
          kind: Ze.Unary
        },
        getBugbotTeamRules: {
          name: "GetBugbotTeamRules",
          I: Jae,
          O: zae,
          kind: Ze.Unary
        },
        createBugbotTeamRule: {
          name: "CreateBugbotTeamRule",
          I: Xae,
          O: $ae,
          kind: Ze.Unary
        },
        updateBugbotTeamRule: {
          name: "UpdateBugbotTeamRule",
          I: Qae,
          O: Zae,
          kind: Ze.Unary
        },
        deleteBugbotTeamRule: {
          name: "DeleteBugbotTeamRule",
          I: ene,
          O: ane,
          kind: Ze.Unary
        },
        getBugbotLearnedRules: {
          name: "GetBugbotLearnedRules",
          I: nne,
          O: sne,
          kind: Ze.Unary
        },
        updateBugbotLearnedRule: {
          name: "UpdateBugbotLearnedRule",
          I: rne,
          O: tne,
          kind: Ze.Unary
        },
        deleteBugbotLearnedRule: {
          name: "DeleteBugbotLearnedRule",
          I: ine,
          O: mne,
          kind: Ze.Unary
        },
        createBugbotManualRepositoryRule: {
          name: "CreateBugbotManualRepositoryRule",
          I: dne,
          O: cne,
          kind: Ze.Unary
        },
        getBugbotManualRepositoryRules: {
          name: "GetBugbotManualRepositoryRules",
          I: Tne,
          O: pne,
          kind: Ze.Unary
        },
        updateBugbotManualRepositoryRule: {
          name: "UpdateBugbotManualRepositoryRule",
          I: _ne,
          O: kne,
          kind: Ze.Unary
        },
        deleteBugbotManualRepositoryRule: {
          name: "DeleteBugbotManualRepositoryRule",
          I: une,
          O: gne,
          kind: Ze.Unary
        },
        runDiamondToBugbotMigration: {
          name: "RunDiamondToBugbotMigration",
          I: Ene,
          O: vne,
          kind: Ze.Unary
        },
        getBugbotRuleAnalytics: {
          name: "GetBugbotRuleAnalytics",
          I: yne,
          O: Sne,
          kind: Ze.Unary
        },
        getBugbotRuleById: {
          name: "GetBugbotRuleById",
          I: Ine,
          O: Nne,
          kind: Ze.Unary
        },
        createTeamRepo: {
          name: "CreateTeamRepo",
          I: UJ,
          O: PJ,
          kind: Ze.Unary
        },
        deleteTeamRepo: {
          name: "DeleteTeamRepo",
          I: DJ,
          O: LJ,
          kind: Ze.Unary
        },
        addRepoPattern: {
          name: "AddRepoPattern",
          I: GJ,
          O: wJ,
          kind: Ze.Unary
        },
        removeRepoPattern: {
          name: "RemoveRepoPattern",
          I: FJ,
          O: BJ,
          kind: Ze.Unary
        },
        setTeamRepoType: {
          name: "SetTeamRepoType",
          I: kQ,
          O: uQ,
          kind: Ze.Unary
        },
        getTeamAdminSettings: {
          name: "GetTeamAdminSettings",
          I: HJ,
          O: o$,
          kind: Ze.Unary
        },
        getTeamAdminSettingsOrEmptyIfNotInTeam: {
          name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
          I: HJ,
          O: o$,
          kind: Ze.Unary
        },
        getBaseTeamAdminSettings: {
          name: "GetBaseTeamAdminSettings",
          I: T$,
          O: o$,
          kind: Ze.Unary
        },
        getTeamOriginDisabled: {
          name: "GetTeamOriginDisabled",
          I: JJ,
          O: zJ,
          kind: Ze.Unary
        },
        updateTeamAdminSettings: {
          name: "UpdateTeamAdminSettings",
          I: p$,
          O: _$,
          kind: Ze.Unary
        },
        getTeamCustomerTelemetryDestinations: {
          name: "GetTeamCustomerTelemetryDestinations",
          I: X7,
          O: $7,
          kind: Ze.Unary
        },
        createTeamCustomerTelemetryDestination: {
          name: "CreateTeamCustomerTelemetryDestination",
          I: Q7,
          O: Z7,
          kind: Ze.Unary
        },
        updateTeamCustomerTelemetryDestination: {
          name: "UpdateTeamCustomerTelemetryDestination",
          I: eee,
          O: aee,
          kind: Ze.Unary
        },
        deleteTeamCustomerTelemetryDestination: {
          name: "DeleteTeamCustomerTelemetryDestination",
          I: nee,
          O: see,
          kind: Ze.Unary
        },
        testTeamCustomerTelemetryDestinationConnection: {
          name: "TestTeamCustomerTelemetryDestinationConnection",
          I: oee,
          O: ree,
          kind: Ze.Unary
        },
        getTeamCustomerTelemetryDestinationHealth: {
          name: "GetTeamCustomerTelemetryDestinationHealth",
          I: mee,
          O: lee,
          kind: Ze.Unary
        },
        getTeamCustomerTelemetryContentExportOptIn: {
          name: "GetTeamCustomerTelemetryContentExportOptIn",
          I: dee,
          O: cee,
          kind: Ze.Unary
        },
        updateTeamCustomerTelemetryContentExportOptIn: {
          name: "UpdateTeamCustomerTelemetryContentExportOptIn",
          I: Tee,
          O: pee,
          kind: Ze.Unary
        },
        getTeamInferenceHookConfig: {
          name: "GetTeamInferenceHookConfig",
          I: gee,
          O: Eee,
          kind: Ze.Unary
        },
        updateTeamInferenceHookConfig: {
          name: "UpdateTeamInferenceHookConfig",
          I: vee,
          O: yee,
          kind: Ze.Unary
        },
        rotateTeamInferenceHookSigningSecret: {
          name: "RotateTeamInferenceHookSigningSecret",
          I: See,
          O: Ree,
          kind: Ze.Unary
        },
        getTeamInferenceHookHealth: {
          name: "GetTeamInferenceHookHealth",
          I: Nee,
          O: fee,
          kind: Ze.Unary
        },
        resetTeamInferenceHookBreaker: {
          name: "ResetTeamInferenceHookBreaker",
          I: Oee,
          O: hee,
          kind: Ze.Unary
        },
        getTeamLlmGatewayCredentialStatus: {
          name: "GetTeamLlmGatewayCredentialStatus",
          I: wX,
          O: FX,
          kind: Ze.Unary
        },
        setTeamLlmGatewayCredential: {
          name: "SetTeamLlmGatewayCredential",
          I: BX,
          O: qX,
          kind: Ze.Unary
        },
        replaceTeamLlmGatewayCredential: {
          name: "ReplaceTeamLlmGatewayCredential",
          I: xX,
          O: VX,
          kind: Ze.Unary
        },
        clearTeamLlmGatewayCredential: {
          name: "ClearTeamLlmGatewayCredential",
          I: KX,
          O: YX,
          kind: Ze.Unary
        },
        updateTeamLlmGatewayModelDiscovery: {
          name: "UpdateTeamLlmGatewayModelDiscovery",
          I: HX,
          O: JX,
          kind: Ze.Unary
        },
        updateTeamLlmGatewayProviderEndpoints: {
          name: "UpdateTeamLlmGatewayProviderEndpoints",
          I: zX,
          O: XX,
          kind: Ze.Unary
        },
        setTeamNoZdrModelConsent: {
          name: "SetTeamNoZdrModelConsent",
          I: X3,
          O: $3,
          kind: Ze.Unary
        },
        setOrganizationNoZdrModelConsent: {
          name: "SetOrganizationNoZdrModelConsent",
          I: Q3,
          O: Z3,
          kind: Ze.Unary
        },
        getOrganizationPrivateInferencePolicy: {
          name: "GetOrganizationPrivateInferencePolicy",
          I: Lle,
          O: Gle,
          kind: Ze.Unary
        },
        updateOrganizationPrivateInferencePolicy: {
          name: "UpdateOrganizationPrivateInferencePolicy",
          I: wle,
          O: Fle,
          kind: Ze.Unary
        },
        getTeamPrivateInferencePolicy: {
          name: "GetTeamPrivateInferencePolicy",
          I: Ble,
          O: qle,
          kind: Ze.Unary
        },
        updateTeamPrivateInferencePolicy: {
          name: "UpdateTeamPrivateInferencePolicy",
          I: xle,
          O: Vle,
          kind: Ze.Unary
        },
        getOrganizationOnDemandSpendDisabled: {
          name: "GetOrganizationOnDemandSpendDisabled",
          I: e5,
          O: a5,
          kind: Ze.Unary
        },
        setOrganizationOnDemandSpendDisabled: {
          name: "SetOrganizationOnDemandSpendDisabled",
          I: n5,
          O: s5,
          kind: Ze.Unary
        },
        getOrganizationCreditRequestButtonHidden: {
          name: "GetOrganizationCreditRequestButtonHidden",
          I: o5,
          O: r5,
          kind: Ze.Unary
        },
        setOrganizationCreditRequestButtonHidden: {
          name: "SetOrganizationCreditRequestButtonHidden",
          I: t5,
          O: i5,
          kind: Ze.Unary
        },
        getOrganizationSsoJitAutoEnrollment: {
          name: "GetOrganizationSsoJitAutoEnrollment",
          I: m5,
          O: l5,
          kind: Ze.Unary
        },
        setOrganizationSsoJitAutoEnrollment: {
          name: "SetOrganizationSsoJitAutoEnrollment",
          I: d5,
          O: c5,
          kind: Ze.Unary
        },
        getTeamSsoJitAutoEnrollment: {
          name: "GetTeamSsoJitAutoEnrollment",
          I: T5,
          O: p5,
          kind: Ze.Unary
        },
        setTeamSsoJitAutoEnrollment: {
          name: "SetTeamSsoJitAutoEnrollment",
          I: _5,
          O: k5,
          kind: Ze.Unary
        },
        getOrganizationRemoteControlSettings: {
          name: "GetOrganizationRemoteControlSettings",
          I: u5,
          O: g5,
          kind: Ze.Unary
        },
        updateOrganizationRemoteControlSettings: {
          name: "UpdateOrganizationRemoteControlSettings",
          I: E5,
          O: v5,
          kind: Ze.Unary
        },
        setUserNoZdrModelConsent: {
          name: "SetUserNoZdrModelConsent",
          I: y5,
          O: S5,
          kind: Ze.Unary
        },
        setTeamMemberNoZdrModelConsent: {
          name: "SetTeamMemberNoZdrModelConsent",
          I: R5,
          O: I5,
          kind: Ze.Unary
        },
        getNoZdrModelConsentStatus: {
          name: "GetNoZdrModelConsentStatus",
          I: N5,
          O: h5,
          kind: Ze.Unary
        },
        updateTeamInviteLinkTTLSetting: {
          name: "UpdateTeamInviteLinkTTLSetting",
          I: k$,
          O: u$,
          kind: Ze.Unary
        },
        updateTeamMemberInviteSetting: {
          name: "UpdateTeamMemberInviteSetting",
          I: g$,
          O: E$,
          kind: Ze.Unary
        },
        updateTeamDefaultMemberBillingTier: {
          name: "UpdateTeamDefaultMemberBillingTier",
          I: v$,
          O: y$,
          kind: Ze.Unary
        },
        updateTeamSandOnboardingCompleted: {
          name: "UpdateTeamSandOnboardingCompleted",
          I: S$,
          O: R$,
          kind: Ze.Unary
        },
        updateTeamSandSetupChecklistItem: {
          name: "UpdateTeamSandSetupChecklistItem",
          I: I$,
          O: N$,
          kind: Ze.Unary
        },
        markTeamSandOnboardingSeen: {
          name: "MarkTeamSandOnboardingSeen",
          I: f$,
          O: O$,
          kind: Ze.Unary
        },
        getTeamGrokBotEligibleUserIds: {
          name: "GetTeamGrokBotEligibleUserIds",
          I: h$,
          O: A$,
          kind: Ze.Unary
        },
        sendTeamSandOnboardingInvites: {
          name: "SendTeamSandOnboardingInvites",
          I: M$,
          O: C$,
          kind: Ze.Unary
        },
        getProtectedGitScopes: {
          name: "GetProtectedGitScopes",
          I: xJ,
          O: VJ,
          kind: Ze.Unary
        },
        createProtectedGitScope: {
          name: "CreateProtectedGitScope",
          I: KJ,
          O: YJ,
          kind: Ze.Unary
        },
        deleteProtectedGitScope: {
          name: "DeleteProtectedGitScope",
          I: jJ,
          O: WJ,
          kind: Ze.Unary
        },
        createTeamFreeTrialCode: {
          name: "CreateTeamFreeTrialCode",
          I: b$,
          O: U$,
          kind: Ze.Unary
        },
        createTeamFreeTrialCodeInternal: {
          name: "CreateTeamFreeTrialCodeInternal",
          I: b$,
          O: U$,
          kind: Ze.Unary
        },
        setTrialSpendLimitOverrideInternal: {
          name: "SetTrialSpendLimitOverrideInternal",
          I: P$,
          O: D$,
          kind: Ze.Unary
        },
        getTrialSpendLimitInternal: {
          name: "GetTrialSpendLimitInternal",
          I: L$,
          O: G$,
          kind: Ze.Unary
        },
        getOrganizationEnterpriseTrialExtendContextInternal: {
          name: "GetOrganizationEnterpriseTrialExtendContextInternal",
          I: w$,
          O: B$,
          kind: Ze.Unary
        },
        applyOrganizationEnterpriseTrialEndInternal: {
          name: "ApplyOrganizationEnterpriseTrialEndInternal",
          I: q$,
          O: V$,
          kind: Ze.Unary
        },
        getXaiUserUsageSnapshot: {
          name: "GetXaiUserUsageSnapshot",
          I: K$,
          O: j$,
          kind: Ze.Unary
        },
        getXaiUserPrepaidBilling: {
          name: "GetXaiUserPrepaidBilling",
          I: WK,
          O: HK,
          kind: Ze.Unary
        },
        setXaiUserPrepaidAutoTopUp: {
          name: "SetXaiUserPrepaidAutoTopUp",
          I: JK,
          O: zK,
          kind: Ze.Unary
        },
        getXaiCommerceBearerToken: {
          name: "GetXaiCommerceBearerToken",
          I: QK,
          O: aY,
          kind: Ze.Unary
        },
        getTeamOffboardingConfigInternal: {
          name: "GetTeamOffboardingConfigInternal",
          I: H$,
          O: J$,
          kind: Ze.Unary
        },
        updateTeamOffboardingConfigInternal: {
          name: "UpdateTeamOffboardingConfigInternal",
          I: z$,
          O: X$,
          kind: Ze.Unary
        },
        createTeamCreditGrantInternal: {
          name: "CreateTeamCreditGrantInternal",
          I: $$,
          O: Z$,
          kind: Ze.Unary
        },
        listTeamCreditGrantsInternal: {
          name: "ListTeamCreditGrantsInternal",
          I: eQ,
          O: aQ,
          kind: Ze.Unary
        },
        createTeamsTrialV2ReferralCode: {
          name: "CreateTeamsTrialV2ReferralCode",
          I: nQ,
          O: sQ,
          kind: Ze.Unary
        },
        getTeamAnalytics: {
          name: "GetTeamAnalytics",
          I: oQ,
          O: rQ,
          kind: Ze.Unary
        },
        getUserAnalytics: {
          name: "GetUserAnalytics",
          I: tQ,
          O: iQ,
          kind: Ze.Unary
        },
        getTeamRawData: {
          name: "GetTeamRawData",
          I: mQ,
          O: lQ,
          kind: Ze.Unary
        },
        getClientUsageData: {
          name: "GetClientUsageData",
          I: gQ,
          O: EQ,
          kind: Ze.Unary
        },
        getCurrentPeriodUsage: {
          name: "GetCurrentPeriodUsage",
          I: yQ,
          O: SQ,
          kind: Ze.Unary
        },
        useSandBankedReset: {
          name: "UseSandBankedReset",
          I: fQ,
          O: OQ,
          kind: Ze.Unary
        },
        listSandBankedResets: {
          name: "ListSandBankedResets",
          I: hQ,
          O: MQ,
          kind: Ze.Unary
        },
        getSandUsageStatus: {
          name: "GetSandUsageStatus",
          I: tZ,
          O: mZ,
          kind: Ze.Unary
        },
        startSandTrial: {
          name: "StartSandTrial",
          I: cZ,
          O: vZ,
          kind: Ze.Unary
        },
        claimSandTrialWithDeviceAttestation: {
          name: "ClaimSandTrialWithDeviceAttestation",
          I: TZ,
          O: _Z,
          kind: Ze.Unary
        },
        resetSandTrialDeviceAttestation: {
          name: "ResetSandTrialDeviceAttestation",
          I: uZ,
          O: gZ,
          kind: Ze.Unary
        },
        isEligibleForSandTrial: {
          name: "IsEligibleForSandTrial",
          I: RZ,
          O: IZ,
          kind: Ze.Unary
        },
        getSandTrialClaimStatus: {
          name: "GetSandTrialClaimStatus",
          I: OZ,
          O: hZ,
          kind: Ze.Unary
        },
        cancelSandTrial: {
          name: "CancelSandTrial",
          I: NZ,
          O: fZ,
          kind: Ze.Unary
        },
        getSandAccessStatus: {
          name: "GetSandAccessStatus",
          I: CQ,
          O: UQ,
          kind: Ze.Unary
        },
        getSandMarketingIdentity: {
          name: "GetSandMarketingIdentity",
          I: sZ,
          O: oZ,
          kind: Ze.Unary
        },
        registerSandMachine: {
          name: "RegisterSandMachine",
          I: BQ,
          O: qQ,
          kind: Ze.Unary
        },
        listSandMachines: {
          name: "ListSandMachines",
          I: xQ,
          O: KQ,
          kind: Ze.Unary
        },
        updateSandMachineLabel: {
          name: "UpdateSandMachineLabel",
          I: YQ,
          O: jQ,
          kind: Ze.Unary
        },
        updateSandMachineLocalToolPermission: {
          name: "UpdateSandMachineLocalToolPermission",
          I: WQ,
          O: HQ,
          kind: Ze.Unary
        },
        getSandMachineMessagesEnabled: {
          name: "GetSandMachineMessagesEnabled",
          I: JQ,
          O: zQ,
          kind: Ze.Unary
        },
        updateSandMachineMessagesEnabled: {
          name: "UpdateSandMachineMessagesEnabled",
          I: XQ,
          O: $Q,
          kind: Ze.Unary
        },
        removeSandMachine: {
          name: "RemoveSandMachine",
          I: ole,
          O: rle,
          kind: Ze.Unary
        },
        requestSandTeamAccess: {
          name: "RequestSandTeamAccess",
          I: QQ,
          O: ZQ,
          kind: Ze.Unary
        },
        listPendingUserAccessRequests: {
          name: "ListPendingUserAccessRequests",
          I: eZ,
          O: nZ,
          kind: Ze.Unary
        },
        getUsageSignalsProjectionSnapshot: {
          name: "GetUsageSignalsProjectionSnapshot",
          I: JNe,
          O: zNe,
          kind: Ze.Unary
        },
        getPlanInfo: {
          name: "GetPlanInfo",
          I: MZ,
          O: CZ,
          kind: Ze.Unary
        },
        verifyAppleTransaction: {
          name: "VerifyAppleTransaction",
          I: LZ,
          O: GZ,
          kind: Ze.Unary
        },
        verifyGooglePlayPurchase: {
          name: "VerifyGooglePlayPurchase",
          I: wZ,
          O: FZ,
          kind: Ze.Unary
        },
        getGooglePlayBillingAccountId: {
          name: "GetGooglePlayBillingAccountId",
          I: BZ,
          O: xZ,
          kind: Ze.Unary
        },
        inventoryGooglePlayPurchaseTokens: {
          name: "InventoryGooglePlayPurchaseTokens",
          I: WZ,
          O: HZ,
          kind: Ze.Unary
        },
        restoreCommerceStorePurchases: {
          name: "RestoreCommerceStorePurchases",
          I: VZ,
          O: YZ,
          kind: Ze.Unary
        },
        inspectGooglePlaySubscriptionInternal: {
          name: "InspectGooglePlaySubscriptionInternal",
          I: JZ,
          O: zZ,
          kind: Ze.Unary
        },
        inspectGooglePlayTransactionsInternal: {
          name: "InspectGooglePlayTransactionsInternal",
          I: XZ,
          O: $Z,
          kind: Ze.Unary
        },
        getCursorReviewEntitlement: {
          name: "GetCursorReviewEntitlement",
          I: e1,
          O: n1,
          kind: Ze.Unary
        },
        searchOriginReviewPeople: {
          name: "SearchOriginReviewPeople",
          I: r1,
          O: m1,
          kind: Ze.Unary
        },
        getOriginReviewPreferences: {
          name: "GetOriginReviewPreferences",
          I: d1,
          O: c1,
          kind: Ze.Unary
        },
        setOriginReviewPreferences: {
          name: "SetOriginReviewPreferences",
          I: T1,
          O: p1,
          kind: Ze.Unary
        },
        listRepoLearnedRules: {
          name: "ListRepoLearnedRules",
          I: XNe,
          O: $Ne,
          kind: Ze.Unary
        },
        removeRepoLearnedRule: {
          name: "RemoveRepoLearnedRule",
          I: ZNe,
          O: efe,
          kind: Ze.Unary
        },
        getUsageLimitPolicyStatus: {
          name: "GetUsageLimitPolicyStatus",
          I: _1,
          O: g1,
          kind: Ze.Unary
        },
        getUsageLimitStatusAndActiveGrants: {
          name: "GetUsageLimitStatusAndActiveGrants",
          I: E1,
          O: S1,
          kind: Ze.Unary
        },
        getCreditGrantsBalance: {
          name: "GetCreditGrantsBalance",
          I: f1,
          O: O1,
          kind: Ze.Unary
        },
        getClientVisibleCreditGrants: {
          name: "GetClientVisibleCreditGrants",
          I: h1,
          O: A1,
          kind: Ze.Unary
        },
        getAdvancedAnalyticsEnabled: {
          name: "GetAdvancedAnalyticsEnabled",
          I: C1,
          O: b1,
          kind: Ze.Unary
        },
        getTokenUsage: {
          name: "GetTokenUsage",
          I: U1,
          O: P1,
          kind: Ze.Unary
        },
        validateBedrockIamRole: {
          name: "ValidateBedrockIamRole",
          I: D1,
          O: L1,
          kind: Ze.Unary
        },
        getTeamSpend: {
          name: "GetTeamSpend",
          I: F1,
          O: q1,
          kind: Ze.Unary
        },
        getTeamSeatUpgradeRecommendations: {
          name: "GetTeamSeatUpgradeRecommendations",
          I: V1,
          O: Y1,
          kind: Ze.Unary
        },
        getPendingSeatTierUpgradeRequests: {
          name: "GetPendingSeatTierUpgradeRequests",
          I: j1,
          O: H1,
          kind: Ze.Unary
        },
        getTeamSeatCapacity: {
          name: "GetTeamSeatCapacity",
          I: J1,
          O: z1,
          kind: Ze.Unary
        }