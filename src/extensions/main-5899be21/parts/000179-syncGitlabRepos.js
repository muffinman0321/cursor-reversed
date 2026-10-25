syncGitlabRepos: {
          name: "SyncGitlabRepos",
          I: D6,
          O: F6,
          kind: a.MethodKind.Unary
        },
        getGitlabReposSyncStatus: {
          name: "GetGitlabReposSyncStatus",
          I: L6,
          O: G6,
          kind: a.MethodKind.Unary
        },
        updateRole: {
          name: "UpdateRole",
          I: ddt,
          O: fdt,
          kind: a.MethodKind.Unary
        },
        removeMember: {
          name: "RemoveMember",
          I: pdt,
          O: hdt,
          kind: a.MethodKind.Unary
        },
        getMemberRemovalInsights: {
          name: "GetMemberRemovalInsights",
          I: gdt,
          O: _dt,
          kind: a.MethodKind.Unary
        },
        getSignUpType: {
          name: "GetSignUpType",
          I: Bdt,
          O: qdt,
          kind: a.MethodKind.Unary
        },
        getHardLimit: {
          name: "GetHardLimit",
          I: Dat,
          O: Fat,
          kind: a.MethodKind.Unary
        },
        setHardLimit: {
          name: "SetHardLimit",
          I: Lat,
          O: Gat,
          kind: a.MethodKind.Unary
        },
        getSpendLimitPolicy: {
          name: "GetSpendLimitPolicy",
          I: jat,
          O: Vat,
          kind: a.MethodKind.Unary
        },
        setSpendLimitPolicy: {
          name: "SetSpendLimitPolicy",
          I: Hat,
          O: Wat,
          kind: a.MethodKind.Unary
        },
        getOrgTeamBudgets: {
          name: "GetOrgTeamBudgets",
          I: Qat,
          O: Xat,
          kind: a.MethodKind.Unary
        },
        setOrgTeamBudget: {
          name: "SetOrgTeamBudget",
          I: Zat,
          O: tut,
          kind: a.MethodKind.Unary
        },
        getOrgDailySpendByCategory: {
          name: "GetOrgDailySpendByCategory",
          I: uPt,
          O: aPt,
          kind: a.MethodKind.Unary
        },
        enableOnDemandSpend: {
          name: "EnableOnDemandSpend",
          I: rut,
          O: eut,
          kind: a.MethodKind.Unary
        },
        deleteAccount: {
          name: "DeleteAccount",
          I: t7,
          O: r7,
          kind: a.MethodKind.Unary
        },
        getAccountSettings: {
          name: "GetAccountSettings",
          I: e7,
          O: n7,
          kind: a.MethodKind.Unary
        },
        createAccountHandoff: {
          name: "CreateAccountHandoff",
          I: a7,
          O: u7,
          kind: a.MethodKind.Unary
        },
        startAccountCollapseRun: {
          name: "StartAccountCollapseRun",
          I: d7,
          O: f7,
          kind: a.MethodKind.Unary
        },
        getAccountCollapseRun: {
          name: "GetAccountCollapseRun",
          I: p7,
          O: h7,
          kind: a.MethodKind.Unary
        },
        startAccountCollapseRunInternal: {
          name: "StartAccountCollapseRunInternal",
          I: d7,
          O: f7,
          kind: a.MethodKind.Unary
        },
        getAccountCollapseRunInternal: {
          name: "GetAccountCollapseRunInternal",
          I: p7,
          O: h7,
          kind: a.MethodKind.Unary
        },
        startCursorAccountCollapse: {
          name: "StartCursorAccountCollapse",
          I: g7,
          O: _7,
          kind: a.MethodKind.Unary
        },
        getCursorAccountCollapseByTarget: {
          name: "GetCursorAccountCollapseByTarget",
          I: y7,
          O: w7,
          kind: a.MethodKind.Unary
        },
        startCursorSessionAccountCollapse: {
          name: "StartCursorSessionAccountCollapse",
          I: J7,
          O: _7,
          kind: a.MethodKind.Unary
        },
        getCursorSessionAccountCollapse: {
          name: "GetCursorSessionAccountCollapse",
          I: S7,
          O: w7,
          kind: a.MethodKind.Unary
        },
        listCursorSessionAccountCollapseCandidates: {
          name: "ListCursorSessionAccountCollapseCandidates",
          I: B7,
          O: U7,
          kind: a.MethodKind.Unary
        },
        startCursorSessionAccountCollapseProof: {
          name: "StartCursorSessionAccountCollapseProof",
          I: q7,
          O: ntt,
          kind: a.MethodKind.Unary
        },
        completeCursorSessionAccountCollapseProof: {
          name: "CompleteCursorSessionAccountCollapseProof",
          I: b7,
          O: itt,
          kind: a.MethodKind.Unary
        },
        sendDownloadEmail: {
          name: "SendDownloadEmail",
          I: hCt,
          O: gCt,
          kind: a.MethodKind.Unary
        },
        getMonthlyInvoice: {
          name: "GetMonthlyInvoice",
          I: Uat,
          O: Aat,
          kind: a.MethodKind.Unary
        },
        listInvoiceCycles: {
          name: "ListInvoiceCycles",
          I: Eat,
          O: Cat,
          kind: a.MethodKind.Unary
        },
        getDailySpendByCategory: {
          name: "GetDailySpendByCategory",
          I: iPt,
          O: aPt,
          kind: a.MethodKind.Unary
        },
        getPricingHistory: {
          name: "GetPricingHistory",
          I: Iat,
          O: Tat,
          kind: a.MethodKind.Unary
        },
        listBackgroundComposerSecrets: {
          name: "ListBackgroundComposerSecrets",
          I: qit,
          O: bit,
          kind: a.MethodKind.Unary
        },
        createBackgroundComposerSecret: {
          name: "CreateBackgroundComposerSecret",
          I: kit,
          O: Pit,
          kind: a.MethodKind.Unary
        },
        createBackgroundComposerSecretBatch: {
          name: "CreateBackgroundComposerSecretBatch",
          I: Iit,
          O: xit,
          kind: a.MethodKind.Unary
        },
        revokeBackgroundComposerSecret: {
          name: "RevokeBackgroundComposerSecret",
          I: Uit,
          O: Ait,
          kind: a.MethodKind.Unary
        },
        updateBackgroundComposerSecret: {
          name: "UpdateBackgroundComposerSecret",
          I: Oit,
          O: Nit,
          kind: a.MethodKind.Unary
        },
        getMcpConfig: {
          name: "GetMcpConfig",
          I: Mit,
          O: Dit,
          kind: a.MethodKind.Unary
        },
        getEffectiveMcpConfigForUser: {
          name: "GetEffectiveMcpConfigForUser",
          I: Fit,
          O: Lit,
          kind: a.MethodKind.Unary
        },
        getAvailableMcpServers: {
          name: "GetAvailableMcpServers",
          I: zit,
          O: Kit,
          kind: a.MethodKind.Unary
        },
        getMcpServerUsageSummary: {
          name: "GetMcpServerUsageSummary",
          I: Hit,
          O: Qit,
          kind: a.MethodKind.Unary
        },
        setMcpConfig: {
          name: "SetMcpConfig",
          I: Yit,
          O: Xit,
          kind: a.MethodKind.Unary
        },
        updateUserDefaultMcpSettings: {
          name: "UpdateUserDefaultMcpSettings",
          I: aot,
          O: uot,
          kind: a.MethodKind.Unary
        },
        markMcpServersSeen: {
          name: "MarkMcpServersSeen",
          I: cot,
          O: lot,
          kind: a.MethodKind.Unary
        },
        storeMcpOAuthToken: {
          name: "StoreMcpOAuthToken",
          I: mot,
          O: dot,
          kind: a.MethodKind.Unary
        },
        getMcpOAuthTokens: {
          name: "GetMcpOAuthTokens",
          I: fot,
          O: pot,
          kind: a.MethodKind.Unary
        },
        listSandMcpTools: {
          name: "ListSandMcpTools",
          I: got,
          O: _ot,
          kind: a.MethodKind.Unary
        },
        previewTeamMcpTools: {
          name: "PreviewTeamMcpTools",
          I: wot,
          O: Jot,
          kind: a.MethodKind.Unary
        },
        executeSandMcpTool: {
          name: "ExecuteSandMcpTool",
          I: Sot,
          O: bot,
          kind: a.MethodKind.Unary
        },
        readSandMcpResource: {
          name: "ReadSandMcpResource",
          I: vot,
          O: kot,
          kind: a.MethodKind.Unary
        },
        classifySandAutoReview: {
          name: "ClassifySandAutoReview",
          I: Bot,
          O: qot,
          kind: a.MethodKind.Unary
        },
        recordSandAuditEvents: {
          name: "RecordSandAuditEvents",
          I: Fot,
          O: Lot,
          kind: a.MethodKind.Unary
        },
        mcpOAuthRefreshLockBegin: {
          name: "McpOAuthRefreshLockBegin",
          I: Got,
          O: zot,
          kind: a.MethodKind.Unary
        },
        mcpOAuthRefreshLockRelease: {
          name: "McpOAuthRefreshLockRelease",
          I: Kot,
          O: jot,
          kind: a.MethodKind.Unary
        },
        deleteMcpOAuthToken: {
          name: "DeleteMcpOAuthToken",
          I: Vot,
          O: Hot,
          kind: a.MethodKind.Unary
        },
        validateMcpOAuthTokens: {
          name: "ValidateMcpOAuthTokens",
          I: Qot,
          O: Xot,
          kind: a.MethodKind.Unary
        },
        checkHttpMcpStatus: {
          name: "CheckHttpMcpStatus",
          I: tat,
          O: rat,
          kind: a.MethodKind.Unary
        },
        storeMcpOAuthPendingState: {
          name: "StoreMcpOAuthPendingState",
          I: nat,
          O: sat,
          kind: a.MethodKind.Unary
        },
        getMcpOAuthPendingState: {
          name: "GetMcpOAuthPendingState",
          I: iat,
          O: oat,
          kind: a.MethodKind.Unary
        },
        renameMcpOAuthAccount: {
          name: "RenameMcpOAuthAccount",
          I: cat,
          O: lat,
          kind: a.MethodKind.Unary
        },
        deleteMcpOAuthAccount: {
          name: "DeleteMcpOAuthAccount",
          I: mat,
          O: dat,
          kind: a.MethodKind.Unary
        },
        completeMcpOAuth: {
          name: "CompleteMcpOAuth",
          I: aat,
          O: uat,
          kind: a.MethodKind.Unary
        },
        getPluginMcpConfig: {
          name: "GetPluginMcpConfig",
          I: fat,
          O: pat,
          kind: a.MethodKind.Unary
        },
        batchGetPluginMcpConfig: {
          name: "BatchGetPluginMcpConfig",
          I: hat,
          O: _at,
          kind: a.MethodKind.Unary
        },
        addMcpServersFromPlugin: {
          name: "AddMcpServersFromPlugin",
          I: yat,
          O: wat,
          kind: a.MethodKind.Unary
        },
        moveUserMcpServerToTeam: {
          name: "MoveUserMcpServerToTeam",
          I: Zit,
          O: tot,
          kind: a.MethodKind.Unary
        },
        getTeamMcpPlacementDefault: {
          name: "GetTeamMcpPlacementDefault",
          I: rot,
          O: eot,
          kind: a.MethodKind.Unary
        },
        updateTeamMcpPlacementDefault: {
          name: "UpdateTeamMcpPlacementDefault",
          I: not,
          O: sot,
          kind: a.MethodKind.Unary
        },
        migrateTeamMcpServersToDefaultMarketplace: {
          name: "MigrateTeamMcpServersToDefaultMarketplace",
          I: iot,
          O: oot,
          kind: a.MethodKind.Unary
        },
        probeMcpUrl: {
          name: "ProbeMcpUrl",
          I: Jat,
          O: Sat,
          kind: a.MethodKind.Unary
        },
        createTeamWithFreeTrial: {
          name: "CreateTeamWithFreeTrial",
          I: bat,
          O: vat,
          kind: a.MethodKind.Unary
        },
        createTeamWithOrg: {
          name: "CreateTeamWithOrg",
          I: kat,
          O: Pat,
          kind: a.MethodKind.Unary
        },
        getTeamHasValidPaymentMethod: {
          name: "GetTeamHasValidPaymentMethod",
          I: Bat,
          O: qat,
          kind: a.MethodKind.Unary
        },
        getTeamPrivacyModeForced: {
          name: "GetTeamPrivacyModeForced",
          I: Jit,
          O: Sit,
          kind: a.MethodKind.Unary
        },
        switchTeamPrivacyMode: {
          name: "SwitchTeamPrivacyMode",
          I: yit,
          O: wit,
          kind: a.MethodKind.Unary
        },
        updateFastRequests: {
          name: "UpdateFastRequests",
          I: Q6,
          O: Y6,
          kind: a.MethodKind.Unary
        },
        getFastRequests: {
          name: "GetFastRequests",
          I: X6,
          O: Z6,
          kind: a.MethodKind.Unary
        },
        getDownloadLink: {
          name: "GetDownloadLink",
          I: vdt,
          O: Pdt,
          kind: a.MethodKind.Unary
        },
        getCliDownloadUrl: {
          name: "GetCliDownloadUrl",
          I: Idt,
          O: Tdt,
          kind: a.MethodKind.Unary
        },
        getSsoConfigurationLinks: {
          name: "GetSsoConfigurationLinks",
          I: xdt,
          O: Edt,
          kind: a.MethodKind.Unary
        },
        getScimConfigurationLinks: {
          name: "GetScimConfigurationLinks",
          I: Rdt,
          O: Cdt,
          kind: a.MethodKind.Unary
        },
        setAdminOnlyUsagePricing: {
          name: "SetAdminOnlyUsagePricing",
          I: Adt,
          O: Odt,
          kind: a.MethodKind.Unary
        },
        getYearlyUpgradeEligibility: {
          name: "GetYearlyUpgradeEligibility",
          I: Ndt,
          O: Mdt,
          kind: a.MethodKind.Unary
        },
        upgradeToYearly: {
          name: "UpgradeToYearly",
          I: $dt,
          O: Ddt,
          kind: a.MethodKind.Unary
        },
        getEnterpriseCTAEligibility: {
          name: "GetEnterpriseCTAEligibility",
          I: Fdt,
          O: Ldt,
          kind: a.MethodKind.Unary
        },
        getUsageBasedPremiumRequests: {
          name: "GetUsageBasedPremiumRequests",
          I: Gdt,
          O: zdt,
          kind: a.MethodKind.Unary
        },
        setUsageBasedPremiumRequests: {
          name: "SetUsageBasedPremiumRequests",
          I: Kdt,
          O: jdt,
          kind: a.MethodKind.Unary
        },
        getReferrals: {
          name: "GetReferrals",
          I: Vdt,
          O: Hdt,
          kind: a.MethodKind.Unary
        },
        getReferralCodes: {
          name: "GetReferralCodes",
          I: Wdt,
          O: Qdt,
          kind: a.MethodKind.Unary
        },
        createP2PReferralLink: {
          name: "CreateP2PReferralLink",
          I: Ydt,
          O: Xdt,
          kind: a.MethodKind.Unary
        },
        getP2PReferralStatus: {
          name: "GetP2PReferralStatus",
          I: Zdt,
          O: tft,
          kind: a.MethodKind.Unary
        },
        sendP2PReferralInvites: {
          name: "SendP2PReferralInvites",
          I: rft,
          O: eft,
          kind: a.MethodKind.Unary
        },
        getP2PReferralHistory: {
          name: "GetP2PReferralHistory",
          I: sft,
          O: ift,
          kind: a.MethodKind.Unary
        },
        checkReferralAllowlist: {
          name: "CheckReferralAllowlist",
          I: aft,
          O: uft,
          kind: a.MethodKind.Unary
        },
        checkReferralCode: {
          name: "CheckReferralCode",
          I: lft,
          O: mft,
          kind: a.MethodKind.Unary
        },
        redeemGiftCode: {
          name: "RedeemGiftCode",
          I: TTt,
          O: xTt,
          kind: a.MethodKind.Unary
        },
        getEventCodeInfo: {
          name: "GetEventCodeInfo",
          I: ETt,
          O: RTt,
          kind: a.MethodKind.Unary
        },
        redeemEventCode: {
          name: "RedeemEventCode",
          I: CTt,
          O: UTt,
          kind: a.MethodKind.Unary
        },
        getTeamRepos: {
          name: "GetTeamRepos",
          I: fft,
          O: pft,
          kind: a.MethodKind.Unary
        },
        getTeamReposOrEmptyIfNotInTeam: {
          name: "GetTeamReposOrEmptyIfNotInTeam",
          I: fft,
          O: pft,
          kind: a.MethodKind.Unary
        },
        getTeamRules: {
          name: "GetTeamRules",
          I: LTt,
          O: GTt,
          kind: a.MethodKind.Unary
        },
        createTeamRule: {
          name: "CreateTeamRule",
          I: zTt,
          O: KTt,
          kind: a.MethodKind.Unary
        },
        updateTeamRule: {
          name: "UpdateTeamRule",
          I: jTt,
          O: VTt,
          kind: a.MethodKind.Unary
        },
        deleteTeamRule: {
          name: "DeleteTeamRule",
          I: HTt,
          O: WTt,
          kind: a.MethodKind.Unary
        },
        getTeamGroupRules: {
          name: "GetTeamGroupRules",
          I: QTt,
          O: YTt,
          kind: a.MethodKind.Unary
        },
        createTeamGroupRule: {
          name: "CreateTeamGroupRule",
          I: XTt,
          O: ZTt,
          kind: a.MethodKind.Unary
        },
        updateTeamGroupRule: {
          name: "UpdateTeamGroupRule",
          I: txt,
          O: rxt,
          kind: a.MethodKind.Unary
        },
        deleteTeamGroupRule: {
          name: "DeleteTeamGroupRule",
          I: ext,
          O: nxt,
          kind: a.MethodKind.Unary
        },
        getTeamHooks: {
          name: "GetTeamHooks",
          I: ixt,
          O: oxt,
          kind: a.MethodKind.Unary
        },
        createTeamHook: {
          name: "CreateTeamHook",
          I: axt,
          O: uxt,
          kind: a.MethodKind.Unary
        },
        updateTeamHook: {
          name: "UpdateTeamHook",
          I: cxt,
          O: lxt,
          kind: a.MethodKind.Unary
        },
        deleteTeamHook: {
          name: "DeleteTeamHook",
          I: mxt,
          O: dxt,
          kind: a.MethodKind.Unary
        },
        getTeamCommands: {
          name: "GetTeamCommands",
          I: pxt,
          O: hxt,
          kind: a.MethodKind.Unary
        },
        createTeamCommand: {
          name: "CreateTeamCommand",
          I: gxt,
          O: _xt,
          kind: a.MethodKind.Unary
        },
        updateTeamCommand: {
          name: "UpdateTeamCommand",
          I: yxt,
          O: wxt,
          kind: a.MethodKind.Unary
        },
        deleteTeamCommand: {
          name: "DeleteTeamCommand",
          I: Jxt,
          O: Sxt,
          kind: a.MethodKind.Unary
        },
        getGlobalCommands: {
          name: "GetGlobalCommands",
          I: qxt,
          O: bxt,
          kind: a.MethodKind.Unary
        },
        getRepoSlashCommands: {
          name: "GetRepoSlashCommands",
          I: vxt,
          O: kxt,
          kind: a.MethodKind.Unary
        },
        getBackgroundComposerSlashCommands: {
          name: "GetBackgroundComposerSlashCommands",
          I: Pxt,
          O: Ixt,
          kind: a.MethodKind.Unary
        },
        getCloudAgentPluginsSnapshot: {
          name: "GetCloudAgentPluginsSnapshot",
          I: Txt,
          O: Ext,
          kind: a.MethodKind.Unary
        },
        getBugbotTeamRules: {
          name: "GetBugbotTeamRules",
          I: Cxt,
          O: Uxt,
          kind: a.MethodKind.Unary
        },
        createBugbotTeamRule: {
          name: "CreateBugbotTeamRule",
          I: Axt,
          O: Oxt,
          kind: a.MethodKind.Unary
        },
        updateBugbotTeamRule: {
          name: "UpdateBugbotTeamRule",
          I: Nxt,
          O: Mxt,
          kind: a.MethodKind.Unary
        },
        deleteBugbotTeamRule: {
          name: "DeleteBugbotTeamRule",
          I: $xt,
          O: Dxt,
          kind: a.MethodKind.Unary
        },
        getBugbotLearnedRules: {
          name: "GetBugbotLearnedRules",
          I: Fxt,
          O: Lxt,
          kind: a.MethodKind.Unary
        },
        updateBugbotLearnedRule: {
          name: "UpdateBugbotLearnedRule",
          I: zxt,
          O: Kxt,
          kind: a.MethodKind.Unary
        },
        deleteBugbotLearnedRule: {
          name: "DeleteBugbotLearnedRule",
          I: jxt,
          O: Vxt,
          kind: a.MethodKind.Unary
        },
        createBugbotManualRepositoryRule: {
          name: "CreateBugbotManualRepositoryRule",
          I: Wxt,
          O: Qxt,
          kind: a.MethodKind.Unary
        },
        getBugbotManualRepositoryRules: {
          name: "GetBugbotManualRepositoryRules",
          I: Yxt,
          O: Xxt,
          kind: a.MethodKind.Unary
        },
        updateBugbotManualRepositoryRule: {
          name: "UpdateBugbotManualRepositoryRule",
          I: Zxt,
          O: tEt,
          kind: a.MethodKind.Unary
        },
        deleteBugbotManualRepositoryRule: {
          name: "DeleteBugbotManualRepositoryRule",
          I: rEt,
          O: eEt,
          kind: a.MethodKind.Unary
        },
        runDiamondToBugbotMigration: {
          name: "RunDiamondToBugbotMigration",
          I: nEt,
          O: sEt,
          kind: a.MethodKind.Unary
        },
        getBugbotRuleAnalytics: {
          name: "GetBugbotRuleAnalytics",
          I: iEt,
          O: oEt,
          kind: a.MethodKind.Unary
        },
        getBugbotRuleById: {
          name: "GetBugbotRuleById",
          I: uEt,
          O: cEt,
          kind: a.MethodKind.Unary
        },
        createTeamRepo: {
          name: "CreateTeamRepo",
          I: _ft,
          O: yft,
          kind: a.MethodKind.Unary
        },
        deleteTeamRepo: {
          name: "DeleteTeamRepo",
          I: wft,
          O: Jft,
          kind: a.MethodKind.Unary
        },
        addRepoPattern: {
          name: "AddRepoPattern",
          I: Sft,
          O: Bft,
          kind: a.MethodKind.Unary
        },
        removeRepoPattern: {
          name: "RemoveRepoPattern",
          I: qft,
          O: bft,
          kind: a.MethodKind.Unary
        },
        setTeamRepoType: {
          name: "SetTeamRepoType",
          I: t_t,
          O: r_t,
          kind: a.MethodKind.Unary
        },
        getTeamAdminSettings: {
          name: "GetTeamAdminSettings",
          I: Rft,
          O: Ght,
          kind: a.MethodKind.Unary
        },
        getTeamAdminSettingsOrEmptyIfNotInTeam: {
          name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
          I: Rft,
          O: Ght,
          kind: a.MethodKind.Unary
        },
        getBaseTeamAdminSettings: {
          name: "GetBaseTeamAdminSettings",
          I: Yht,
          O: Ght,
          kind: a.MethodKind.Unary
        },
        getTeamOriginDisabled: {
          name: "GetTeamOriginDisabled",
          I: Cft,
          O: Uft,
          kind: a.MethodKind.Unary
        },
        updateTeamAdminSettings: {
          name: "UpdateTeamAdminSettings",
          I: Xht,
          O: Zht,
          kind: a.MethodKind.Unary
        },
        getTeamCustomerTelemetryDestinations: {
          name: "GetTeamCustomerTelemetryDestinations",
          I: AIt,
          O: OIt,
          kind: a.MethodKind.Unary
        },
        createTeamCustomerTelemetryDestination: {
          name: "CreateTeamCustomerTelemetryDestination",
          I: NIt,
          O: MIt,
          kind: a.MethodKind.Unary
        },
        updateTeamCustomerTelemetryDestination: {
          name: "UpdateTeamCustomerTelemetryDestination",
          I: $It,
          O: DIt,
          kind: a.MethodKind.Unary
        },
        deleteTeamCustomerTelemetryDestination: {
          name: "DeleteTeamCustomerTelemetryDestination",
          I: FIt,
          O: LIt,
          kind: a.MethodKind.Unary
        },
        testTeamCustomerTelemetryDestinationConnection: {
          name: "TestTeamCustomerTelemetryDestinationConnection",
          I: GIt,
          O: zIt,
          kind: a.MethodKind.Unary
        },
        getTeamCustomerTelemetryDestinationHealth: {
          name: "GetTeamCustomerTelemetryDestinationHealth",
          I: VIt,
          O: HIt,
          kind: a.MethodKind.Unary
        },
        getTeamCustomerTelemetryContentExportOptIn: {
          name: "GetTeamCustomerTelemetryContentExportOptIn",
          I: WIt,
          O: QIt,
          kind: a.MethodKind.Unary
        },
        updateTeamCustomerTelemetryContentExportOptIn: {
          name: "UpdateTeamCustomerTelemetryContentExportOptIn",
          I: YIt,
          O: XIt,
          kind: a.MethodKind.Unary
        },
        getTeamInferenceHookConfig: {
          name: "GetTeamInferenceHookConfig",
          I: eTt,
          O: nTt,
          kind: a.MethodKind.Unary
        },
        updateTeamInferenceHookConfig: {
          name: "UpdateTeamInferenceHookConfig",
          I: sTt,
          O: iTt,
          kind: a.MethodKind.Unary
        },
        rotateTeamInferenceHookSigningSecret: {
          name: "RotateTeamInferenceHookSigningSecret",
          I: oTt,
          O: aTt,
          kind: a.MethodKind.Unary
        },
        getTeamInferenceHookHealth: {
          name: "GetTeamInferenceHookHealth",
          I: cTt,
          O: lTt,
          kind: a.MethodKind.Unary
        },
        resetTeamInferenceHookBreaker: {
          name: "ResetTeamInferenceHookBreaker",
          I: mTt,
          O: dTt,
          kind: a.MethodKind.Unary
        },
        getTeamLlmGatewayCredentialStatus: {
          name: "GetTeamLlmGatewayCredentialStatus",
          I: Bht,
          O: qht,
          kind: a.MethodKind.Unary
        },
        setTeamLlmGatewayCredential: {
          name: "SetTeamLlmGatewayCredential",
          I: bht,
          O: vht,
          kind: a.MethodKind.Unary
        },
        replaceTeamLlmGatewayCredential: {
          name: "ReplaceTeamLlmGatewayCredential",
          I: kht,
          O: Pht,
          kind: a.MethodKind.Unary
        },
        clearTeamLlmGatewayCredential: {
          name: "ClearTeamLlmGatewayCredential",
          I: Iht,
          O: Tht,
          kind: a.MethodKind.Unary
        },
        updateTeamLlmGatewayModelDiscovery: {
          name: "UpdateTeamLlmGatewayModelDiscovery",
          I: Rht,
          O: Cht,
          kind: a.MethodKind.Unary
        },
        updateTeamLlmGatewayProviderEndpoints: {
          name: "UpdateTeamLlmGatewayProviderEndpoints",
          I: Uht,
          O: Aht,
          kind: a.MethodKind.Unary
        },
        setTeamNoZdrModelConsent: {
          name: "SetTeamNoZdrModelConsent",
          I: Aqt,
          O: Oqt,
          kind: a.MethodKind.Unary
        },
        setOrganizationNoZdrModelConsent: {
          name: "SetOrganizationNoZdrModelConsent",
          I: Nqt,
          O: Mqt,
          kind: a.MethodKind.Unary
        },
        getOrganizationPrivateInferencePolicy: {
          name: "GetOrganizationPrivateInferencePolicy",
          I: JMt,
          O: SMt,
          kind: a.MethodKind.Unary
        },
        updateOrganizationPrivateInferencePolicy: {
          name: "UpdateOrganizationPrivateInferencePolicy",
          I: BMt,
          O: qMt,
          kind: a.MethodKind.Unary
        },
        getTeamPrivateInferencePolicy: {
          name: "GetTeamPrivateInferencePolicy",
          I: bMt,
          O: vMt,
          kind: a.MethodKind.Unary
        },
        updateTeamPrivateInferencePolicy: {
          name: "UpdateTeamPrivateInferencePolicy",
          I: kMt,
          O: PMt,
          kind: a.MethodKind.Unary
        },
        getOrganizationOnDemandSpendDisabled: {
          name: "GetOrganizationOnDemandSpendDisabled",
          I: $qt,
          O: Dqt,
          kind: a.MethodKind.Unary
        },
        setOrganizationOnDemandSpendDisabled: {
          name: "SetOrganizationOnDemandSpendDisabled",
          I: Fqt,
          O: Lqt,
          kind: a.MethodKind.Unary
        },
        getOrganizationCreditRequestButtonHidden: {
          name: "GetOrganizationCreditRequestButtonHidden",
          I: Gqt,
          O: zqt,
          kind: a.MethodKind.Unary
        },
        setOrganizationCreditRequestButtonHidden: {
          name: "SetOrganizationCreditRequestButtonHidden",
          I: Kqt,
          O: jqt,
          kind: a.MethodKind.Unary
        },
        getOrganizationSsoJitAutoEnrollment: {
          name: "GetOrganizationSsoJitAutoEnrollment",
          I: Vqt,
          O: Hqt,
          kind: a.MethodKind.Unary
        },
        setOrganizationSsoJitAutoEnrollment: {
          name: "SetOrganizationSsoJitAutoEnrollment",
          I: Wqt,
          O: Qqt,
          kind: a.MethodKind.Unary
        },
        getTeamSsoJitAutoEnrollment: {
          name: "GetTeamSsoJitAutoEnrollment",
          I: Yqt,
          O: Xqt,
          kind: a.MethodKind.Unary
        },
        setTeamSsoJitAutoEnrollment: {
          name: "SetTeamSsoJitAutoEnrollment",
          I: Zqt,
          O: tbt,
          kind: a.MethodKind.Unary
        },
        getOrganizationRemoteControlSettings: {
          name: "GetOrganizationRemoteControlSettings",
          I: rbt,
          O: ebt,
          kind: a.MethodKind.Unary
        },
        updateOrganizationRemoteControlSettings: {
          name: "UpdateOrganizationRemoteControlSettings",
          I: nbt,
          O: sbt,
          kind: a.MethodKind.Unary
        },
        setUserNoZdrModelConsent: {
          name: "SetUserNoZdrModelConsent",
          I: ibt,
          O: obt,
          kind: a.MethodKind.Unary
        },
        setTeamMemberNoZdrModelConsent: {
          name: "SetTeamMemberNoZdrModelConsent",
          I: abt,
          O: ubt,
          kind: a.MethodKind.Unary
        },
        getNoZdrModelConsentStatus: {
          name: "GetNoZdrModelConsentStatus",
          I: cbt,
          O: dbt,
          kind: a.MethodKind.Unary
        },
        updateTeamInviteLinkTTLSetting: {
          name: "UpdateTeamInviteLinkTTLSetting",
          I: tgt,
          O: rgt,
          kind: a.MethodKind.Unary
        },
        updateTeamMemberInviteSetting: {
          name: "UpdateTeamMemberInviteSetting",
          I: egt,
          O: ngt,
          kind: a.MethodKind.Unary
        },
        updateTeamDefaultMemberBillingTier: {
          name: "UpdateTeamDefaultMemberBillingTier",
          I: sgt,
          O: igt,
          kind: a.MethodKind.Unary
        },
        updateTeamSandOnboardingCompleted: {
          name: "UpdateTeamSandOnboardingCompleted",
          I: ogt,
          O: agt,
          kind: a.MethodKind.Unary
        },
        updateTeamSandSetupChecklistItem: {
          name: "UpdateTeamSandSetupChecklistItem",
          I: ugt,
          O: cgt,
          kind: a.MethodKind.Unary
        },
        markTeamSandOnboardingSeen: {
          name: "MarkTeamSandOnboardingSeen",
          I: lgt,
          O: mgt,
          kind: a.MethodKind.Unary
        },
        getTeamGrokBotEligibleUserIds: {
          name: "GetTeamGrokBotEligibleUserIds",
          I: dgt,
          O: fgt,
          kind: a.MethodKind.Unary
        },
        sendTeamSandOnboardingInvites: {
          name: "SendTeamSandOnboardingInvites",
          I: pgt,
          O: hgt,
          kind: a.MethodKind.Unary
        },
        getProtectedGitScopes: {
          name: "GetProtectedGitScopes",
          I: kft,
          O: Pft,
          kind: a.MethodKind.Unary
        },
        createProtectedGitScope: {
          name: "CreateProtectedGitScope",
          I: Ift,
          O: Tft,
          kind: a.MethodKind.Unary
        },
        deleteProtectedGitScope: {
          name: "DeleteProtectedGitScope",
          I: xft,
          O: Eft,
          kind: a.MethodKind.Unary
        },
        createTeamFreeTrialCode: {
          name: "CreateTeamFreeTrialCode",
          I: ggt,
          O: _gt,
          kind: a.MethodKind.Unary
        },
        createTeamFreeTrialCodeInternal: {
          name: "CreateTeamFreeTrialCodeInternal",
          I: ggt,
          O: _gt,
          kind: a.MethodKind.Unary
        },
        setTrialSpendLimitOverrideInternal: {
          name: "SetTrialSpendLimitOverrideInternal",
          I: ygt,
          O: wgt,
          kind: a.MethodKind.Unary
        },
        getTrialSpendLimitInternal: {
          name: "GetTrialSpendLimitInternal",
          I: Jgt,
          O: Sgt,
          kind: a.MethodKind.Unary
        },
        getOrganizationEnterpriseTrialExtendContextInternal: {
          name: "GetOrganizationEnterpriseTrialExtendContextInternal",
          I: Bgt,
          O: bgt,
          kind: a.MethodKind.Unary
        },
        applyOrganizationEnterpriseTrialEndInternal: {
          name: "ApplyOrganizationEnterpriseTrialEndInternal",
          I: vgt,
          O: Pgt,
          kind: a.MethodKind.Unary
        },
        getXaiUserUsageSnapshot: {
          name: "GetXaiUserUsageSnapshot",
          I: Igt,
          O: xgt,
          kind: a.MethodKind.Unary
        },
        getXaiUserPrepaidBilling: {
          name: "GetXaiUserPrepaidBilling",
          I: Eut,
          O: Rut,
          kind: a.MethodKind.Unary
        },
        setXaiUserPrepaidAutoTopUp: {
          name: "SetXaiUserPrepaidAutoTopUp",
          I: Cut,
          O: Uut,
          kind: a.MethodKind.Unary
        },
        getXaiCommerceBearerToken: {
          name: "GetXaiCommerceBearerToken",
          I: Nut,
          O: Dut,
          kind: a.MethodKind.Unary
        },
        getTeamOffboardingConfigInternal: {
          name: "GetTeamOffboardingConfigInternal",
          I: Rgt,
          O: Cgt,
          kind: a.MethodKind.Unary
        },
        updateTeamOffboardingConfigInternal: {
          name: "UpdateTeamOffboardingConfigInternal",
          I: Ugt,
          O: Agt,
          kind: a.MethodKind.Unary
        },
        createTeamCreditGrantInternal: {
          name: "CreateTeamCreditGrantInternal",
          I: Ogt,
          O: Mgt,
          kind: a.MethodKind.Unary
        },
        listTeamCreditGrantsInternal: {
          name: "ListTeamCreditGrantsInternal",
          I: $gt,
          O: Dgt,
          kind: a.MethodKind.Unary
        },
        createTeamsTrialV2ReferralCode: {
          name: "CreateTeamsTrialV2ReferralCode",
          I: Fgt,
          O: Lgt,
          kind: a.MethodKind.Unary
        },
        getTeamAnalytics: {
          name: "GetTeamAnalytics",
          I: Ggt,
          O: zgt,
          kind: a.MethodKind.Unary
        },
        getUserAnalytics: {
          name: "GetUserAnalytics",
          I: Kgt,
          O: jgt,
          kind: a.MethodKind.Unary
        },
        getTeamRawData: {
          name: "GetTeamRawData",
          I: Vgt,
          O: Hgt,
          kind: a.MethodKind.Unary
        },
        getClientUsageData: {
          name: "GetClientUsageData",
          I: e_t,
          O: n_t,
          kind: a.MethodKind.Unary
        },
        getCurrentPeriodUsage: {
          name: "GetCurrentPeriodUsage",
          I: i_t,
          O: o_t,
          kind: a.MethodKind.Unary
        },
        useSandBankedReset: {
          name: "UseSandBankedReset",
          I: l_t,
          O: m_t,
          kind: a.MethodKind.Unary
        },
        listSandBankedResets: {
          name: "ListSandBankedResets",
          I: d_t,
          O: p_t,
          kind: a.MethodKind.Unary
        },
        getSandUsageStatus: {
          name: "GetSandUsageStatus",
          I: K_t,
          O: V_t,
          kind: a.MethodKind.Unary
        },
        startSandTrial: {
          name: "StartSandTrial",
          I: Q_t,
          O: syt,
          kind: a.MethodKind.Unary
        },
        claimSandTrialWithDeviceAttestation: {
          name: "ClaimSandTrialWithDeviceAttestation",
          I: Y_t,
          O: Z_t,
          kind: a.MethodKind.Unary
        },
        resetSandTrialDeviceAttestation: {
          name: "ResetSandTrialDeviceAttestation",
          I: ryt,
          O: eyt,
          kind: a.MethodKind.Unary
        },
        isEligibleForSandTrial: {
          name: "IsEligibleForSandTrial",
          I: ayt,
          O: uyt,
          kind: a.MethodKind.Unary
        },
        getSandTrialClaimStatus: {
          name: "GetSandTrialClaimStatus",
          I: myt,
          O: dyt,
          kind: a.MethodKind.Unary
        },
        cancelSandTrial: {
          name: "CancelSandTrial",
          I: cyt,
          O: lyt,
          kind: a.MethodKind.Unary
        },
        getSandAccessStatus: {
          name: "GetSandAccessStatus",
          I: h_t,
          O: __t,
          kind: a.MethodKind.Unary
        },
        getSandMarketingIdentity: {
          name: "GetSandMarketingIdentity",
          I: L_t,
          O: G_t,
          kind: a.MethodKind.Unary
        },
        registerSandMachine: {
          name: "RegisterSandMachine",
          I: b_t,
          O: v_t,
          kind: a.MethodKind.Unary
        },
        listSandMachines: {
          name: "ListSandMachines",
          I: k_t,
          O: I_t,
          kind: a.MethodKind.Unary
        }