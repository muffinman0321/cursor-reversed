rotateGitlabEnterpriseWebhookSecret: {
          name: "RotateGitlabEnterpriseWebhookSecret",
          I: j.eor,
          O: j.oTi,
          kind: vt.MethodKind.Unary
        },
        deleteGitlabEnterpriseInstance: {
          name: "DeleteGitlabEnterpriseInstance",
          I: j.iVu,
          O: j.wuD,
          kind: vt.MethodKind.Unary
        },
        setupBitbucketServerInstance: {
          name: "SetupBitbucketServerInstance",
          I: j.w9j,
          O: j.c1o,
          kind: vt.MethodKind.Unary
        },
        listBitbucketServerInstances: {
          name: "ListBitbucketServerInstances",
          I: j.Q3t,
          O: j.Oef,
          kind: vt.MethodKind.Unary
        },
        updateBitbucketServerInstanceToken: {
          name: "UpdateBitbucketServerInstanceToken",
          I: j.fKS,
          O: j.tkR,
          kind: vt.MethodKind.Unary
        },
        deleteBitbucketServerInstance: {
          name: "DeleteBitbucketServerInstance",
          I: j.opt,
          O: j.ABq,
          kind: vt.MethodKind.Unary
        },
        syncGitlabRepos: {
          name: "SyncGitlabRepos",
          I: j.ZrD,
          O: j.ffl,
          kind: vt.MethodKind.Unary
        },
        getGitlabReposSyncStatus: {
          name: "GetGitlabReposSyncStatus",
          I: j.jp5,
          O: j.dpH,
          kind: vt.MethodKind.Unary
        },
        updateRole: {
          name: "UpdateRole",
          I: j.$ht,
          O: j.BrS,
          kind: vt.MethodKind.Unary
        },
        removeMember: {
          name: "RemoveMember",
          I: j.mig,
          O: j.sX9,
          kind: vt.MethodKind.Unary
        },
        getMemberRemovalInsights: {
          name: "GetMemberRemovalInsights",
          I: j.BF8,
          O: j.t__,
          kind: vt.MethodKind.Unary
        },
        getSignUpType: {
          name: "GetSignUpType",
          I: j.u_Q,
          O: j.WsA,
          kind: vt.MethodKind.Unary
        },
        getHardLimit: {
          name: "GetHardLimit",
          I: j.g6R,
          O: j.oyU,
          kind: vt.MethodKind.Unary
        },
        setHardLimit: {
          name: "SetHardLimit",
          I: j.yL5,
          O: j.se9,
          kind: vt.MethodKind.Unary
        },
        getSpendLimitPolicy: {
          name: "GetSpendLimitPolicy",
          I: j.zEV,
          O: j.pig,
          kind: vt.MethodKind.Unary
        },
        setSpendLimitPolicy: {
          name: "SetSpendLimitPolicy",
          I: j.LMY,
          O: j.LLB,
          kind: vt.MethodKind.Unary
        },
        getOrgTeamBudgets: {
          name: "GetOrgTeamBudgets",
          I: j.DXb,
          O: j.D42,
          kind: vt.MethodKind.Unary
        },
        setOrgTeamBudget: {
          name: "SetOrgTeamBudget",
          I: j.yWy,
          O: j.as5,
          kind: vt.MethodKind.Unary
        },
        getOrgDailySpendByCategory: {
          name: "GetOrgDailySpendByCategory",
          I: j.ubJ,
          O: j.GlZ,
          kind: vt.MethodKind.Unary
        },
        enableOnDemandSpend: {
          name: "EnableOnDemandSpend",
          I: j.toG,
          O: j.V$m,
          kind: vt.MethodKind.Unary
        },
        deleteAccount: {
          name: "DeleteAccount",
          I: j.gqj,
          O: j.wER,
          kind: vt.MethodKind.Unary
        },
        getAccountSettings: {
          name: "GetAccountSettings",
          I: j.oNu,
          O: j.Hdf,
          kind: vt.MethodKind.Unary
        },
        createAccountHandoff: {
          name: "CreateAccountHandoff",
          I: j.vaB,
          O: j.rzz,
          kind: vt.MethodKind.Unary
        },
        startAccountCollapseRun: {
          name: "StartAccountCollapseRun",
          I: j.Dyp,
          O: j.V4V,
          kind: vt.MethodKind.Unary
        },
        getAccountCollapseRun: {
          name: "GetAccountCollapseRun",
          I: j.DSj,
          O: j.LZR,
          kind: vt.MethodKind.Unary
        },
        startAccountCollapseRunInternal: {
          name: "StartAccountCollapseRunInternal",
          I: j.Dyp,
          O: j.V4V,
          kind: vt.MethodKind.Unary
        },
        getAccountCollapseRunInternal: {
          name: "GetAccountCollapseRunInternal",
          I: j.DSj,
          O: j.LZR,
          kind: vt.MethodKind.Unary
        },
        startCursorAccountCollapse: {
          name: "StartCursorAccountCollapse",
          I: j.o9R,
          O: j.Kot,
          kind: vt.MethodKind.Unary
        },
        getCursorAccountCollapseByTarget: {
          name: "GetCursorAccountCollapseByTarget",
          I: j.EBP,
          O: j.m85,
          kind: vt.MethodKind.Unary
        },
        startCursorSessionAccountCollapse: {
          name: "StartCursorSessionAccountCollapse",
          I: j.kgd,
          O: j.Kot,
          kind: vt.MethodKind.Unary
        },
        getCursorSessionAccountCollapse: {
          name: "GetCursorSessionAccountCollapse",
          I: j.kYK,
          O: j.m85,
          kind: vt.MethodKind.Unary
        },
        listCursorSessionAccountCollapseCandidates: {
          name: "ListCursorSessionAccountCollapseCandidates",
          I: j.SFZ,
          O: j.xL7,
          kind: vt.MethodKind.Unary
        },
        startCursorSessionAccountCollapseProof: {
          name: "StartCursorSessionAccountCollapseProof",
          I: j.CHM,
          O: j.G$Z,
          kind: vt.MethodKind.Unary
        },
        completeCursorSessionAccountCollapseProof: {
          name: "CompleteCursorSessionAccountCollapseProof",
          I: j.baZ,
          O: j.N_h,
          kind: vt.MethodKind.Unary
        },
        sendDownloadEmail: {
          name: "SendDownloadEmail",
          I: j.e5r,
          O: j.C3d,
          kind: vt.MethodKind.Unary
        },
        getMonthlyInvoice: {
          name: "GetMonthlyInvoice",
          I: j.yO3,
          O: j.Si_,
          kind: vt.MethodKind.Unary
        },
        listInvoiceCycles: {
          name: "ListInvoiceCycles",
          I: j.yMo,
          O: j.G8V,
          kind: vt.MethodKind.Unary
        },
        getDailySpendByCategory: {
          name: "GetDailySpendByCategory",
          I: j.irI,
          O: j.GlZ,
          kind: vt.MethodKind.Unary
        },
        getPricingHistory: {
          name: "GetPricingHistory",
          I: j.Akd,
          O: j.i7t,
          kind: vt.MethodKind.Unary
        },
        listBackgroundComposerSecrets: {
          name: "ListBackgroundComposerSecrets",
          I: j.$F$,
          O: j.dnq,
          kind: vt.MethodKind.Unary
        },
        createBackgroundComposerSecret: {
          name: "CreateBackgroundComposerSecret",
          I: j.sJl,
          O: j.ukh,
          kind: vt.MethodKind.Unary
        },
        createBackgroundComposerSecretBatch: {
          name: "CreateBackgroundComposerSecretBatch",
          I: j.S3E,
          O: j.o6Z,
          kind: vt.MethodKind.Unary
        },
        revokeBackgroundComposerSecret: {
          name: "RevokeBackgroundComposerSecret",
          I: j.AU3,
          O: j.keR,
          kind: vt.MethodKind.Unary
        },
        updateBackgroundComposerSecret: {
          name: "UpdateBackgroundComposerSecret",
          I: j.zYv,
          O: j.FmW,
          kind: vt.MethodKind.Unary
        },
        getMcpConfig: {
          name: "GetMcpConfig",
          I: j.glW,
          O: j.o9t,
          kind: vt.MethodKind.Unary
        },
        getEffectiveMcpConfigForUser: {
          name: "GetEffectiveMcpConfigForUser",
          I: j.trz,
          O: j.J43,
          kind: vt.MethodKind.Unary
        },
        getAvailableMcpServers: {
          name: "GetAvailableMcpServers",
          I: j.J$f,
          O: j.Bw0,
          kind: vt.MethodKind.Unary
        },
        getMcpServerUsageSummary: {
          name: "GetMcpServerUsageSummary",
          I: j.YVG,
          O: j.czg,
          kind: vt.MethodKind.Unary
        },
        setMcpConfig: {
          name: "SetMcpConfig",
          I: j.mK6,
          O: j.EZs,
          kind: vt.MethodKind.Unary
        },
        updateUserDefaultMcpSettings: {
          name: "UpdateUserDefaultMcpSettings",
          I: j.osn,
          O: j.Acq,
          kind: vt.MethodKind.Unary
        },
        markMcpServersSeen: {
          name: "MarkMcpServersSeen",
          I: j.umz,
          O: j.Mdf,
          kind: vt.MethodKind.Unary
        },
        storeMcpOAuthToken: {
          name: "StoreMcpOAuthToken",
          I: j.vg1,
          O: j.dWE,
          kind: vt.MethodKind.Unary
        },
        getMcpOAuthTokens: {
          name: "GetMcpOAuthTokens",
          I: j.h3R,
          O: j.bhd,
          kind: vt.MethodKind.Unary
        },
        listSandMcpTools: {
          name: "ListSandMcpTools",
          I: j.Hrg,
          O: j.ZbR,
          kind: vt.MethodKind.Unary
        },
        previewTeamMcpTools: {
          name: "PreviewTeamMcpTools",
          I: j.wCe,
          O: j.Q87,
          kind: vt.MethodKind.Unary
        },
        executeSandMcpTool: {
          name: "ExecuteSandMcpTool",
          I: j.BCh,
          O: j.xPw,
          kind: vt.MethodKind.Unary
        },
        readSandMcpResource: {
          name: "ReadSandMcpResource",
          I: j.cOC,
          O: j.wu6,
          kind: vt.MethodKind.Unary
        },
        classifySandAutoReview: {
          name: "ClassifySandAutoReview",
          I: j.jaI,
          O: j.lSE,
          kind: vt.MethodKind.Unary
        },
        recordSandAuditEvents: {
          name: "RecordSandAuditEvents",
          I: j.b7M,
          O: j.J$G,
          kind: vt.MethodKind.Unary
        },
        mcpOAuthRefreshLockBegin: {
          name: "McpOAuthRefreshLockBegin",
          I: j.yoJ,
          O: j.mIz,
          kind: vt.MethodKind.Unary
        },
        mcpOAuthRefreshLockRelease: {
          name: "McpOAuthRefreshLockRelease",
          I: j.iCJ,
          O: j.sZ0,
          kind: vt.MethodKind.Unary
        },
        deleteMcpOAuthToken: {
          name: "DeleteMcpOAuthToken",
          I: j.f8d,
          O: j.pO3,
          kind: vt.MethodKind.Unary
        },
        validateMcpOAuthTokens: {
          name: "ValidateMcpOAuthTokens",
          I: j.jQX,
          O: j.ANG,
          kind: vt.MethodKind.Unary
        },
        checkHttpMcpStatus: {
          name: "CheckHttpMcpStatus",
          I: j.esH,
          O: j.A3J,
          kind: vt.MethodKind.Unary
        },
        storeMcpOAuthPendingState: {
          name: "StoreMcpOAuthPendingState",
          I: j._tH,
          O: j.IeM,
          kind: vt.MethodKind.Unary
        },
        getMcpOAuthPendingState: {
          name: "GetMcpOAuthPendingState",
          I: j.RSA,
          O: j.veH,
          kind: vt.MethodKind.Unary
        },
        renameMcpOAuthAccount: {
          name: "RenameMcpOAuthAccount",
          I: j.kX,
          O: j.qon,
          kind: vt.MethodKind.Unary
        },
        deleteMcpOAuthAccount: {
          name: "DeleteMcpOAuthAccount",
          I: j.Bg_,
          O: j.nEl,
          kind: vt.MethodKind.Unary
        },
        completeMcpOAuth: {
          name: "CompleteMcpOAuth",
          I: j.Ag,
          O: j.qdS,
          kind: vt.MethodKind.Unary
        },
        getPluginMcpConfig: {
          name: "GetPluginMcpConfig",
          I: j.RTM,
          O: j.v90,
          kind: vt.MethodKind.Unary
        },
        batchGetPluginMcpConfig: {
          name: "BatchGetPluginMcpConfig",
          I: j.XRL,
          O: j.Jxy,
          kind: vt.MethodKind.Unary
        },
        addMcpServersFromPlugin: {
          name: "AddMcpServersFromPlugin",
          I: j.awl,
          O: j.GG3,
          kind: vt.MethodKind.Unary
        },
        moveUserMcpServerToTeam: {
          name: "MoveUserMcpServerToTeam",
          I: j.Jfv,
          O: j.FcC,
          kind: vt.MethodKind.Unary
        },
        getTeamMcpPlacementDefault: {
          name: "GetTeamMcpPlacementDefault",
          I: j.dXJ,
          O: j.D5E,
          kind: vt.MethodKind.Unary
        },
        updateTeamMcpPlacementDefault: {
          name: "UpdateTeamMcpPlacementDefault",
          I: j.eEB,
          O: j.yEd,
          kind: vt.MethodKind.Unary
        },
        migrateTeamMcpServersToDefaultMarketplace: {
          name: "MigrateTeamMcpServersToDefaultMarketplace",
          I: j.dLd,
          O: j.lWb,
          kind: vt.MethodKind.Unary
        },
        probeMcpUrl: {
          name: "ProbeMcpUrl",
          I: j.due,
          O: j.BpA,
          kind: vt.MethodKind.Unary
        },
        createTeamWithFreeTrial: {
          name: "CreateTeamWithFreeTrial",
          I: j.LAq,
          O: j.x2A,
          kind: vt.MethodKind.Unary
        },
        createTeamWithOrg: {
          name: "CreateTeamWithOrg",
          I: j.BlC,
          O: j.Dd7,
          kind: vt.MethodKind.Unary
        },
        getTeamHasValidPaymentMethod: {
          name: "GetTeamHasValidPaymentMethod",
          I: j.MrA,
          O: j.gJp,
          kind: vt.MethodKind.Unary
        },
        getTeamPrivacyModeForced: {
          name: "GetTeamPrivacyModeForced",
          I: j.lKh,
          O: j.rsP,
          kind: vt.MethodKind.Unary
        },
        switchTeamPrivacyMode: {
          name: "SwitchTeamPrivacyMode",
          I: j.SmK,
          O: j.kjp,
          kind: vt.MethodKind.Unary
        },
        updateFastRequests: {
          name: "UpdateFastRequests",
          I: j.rjZ,
          O: j.FFm,
          kind: vt.MethodKind.Unary
        },
        getFastRequests: {
          name: "GetFastRequests",
          I: j.iSm,
          O: j.aUJ,
          kind: vt.MethodKind.Unary
        },
        getDownloadLink: {
          name: "GetDownloadLink",
          I: j.Upy,
          O: j.AlS,
          kind: vt.MethodKind.Unary
        },
        getCliDownloadUrl: {
          name: "GetCliDownloadUrl",
          I: j.Xhp,
          O: j.JRd,
          kind: vt.MethodKind.Unary
        },
        getSsoConfigurationLinks: {
          name: "GetSsoConfigurationLinks",
          I: j._$o,
          O: j.Opj,
          kind: vt.MethodKind.Unary
        },
        getScimConfigurationLinks: {
          name: "GetScimConfigurationLinks",
          I: j.n$I,
          O: j.fMg,
          kind: vt.MethodKind.Unary
        },
        setAdminOnlyUsagePricing: {
          name: "SetAdminOnlyUsagePricing",
          I: j.SAF,
          O: j.Ix8,
          kind: vt.MethodKind.Unary
        },
        getYearlyUpgradeEligibility: {
          name: "GetYearlyUpgradeEligibility",
          I: j.DLp,
          O: j.R$$,
          kind: vt.MethodKind.Unary
        },
        upgradeToYearly: {
          name: "UpgradeToYearly",
          I: j.bBp,
          O: j.rk2,
          kind: vt.MethodKind.Unary
        },
        getEnterpriseCTAEligibility: {
          name: "GetEnterpriseCTAEligibility",
          I: j.i6G,
          O: j.i0P,
          kind: vt.MethodKind.Unary
        },
        getUsageBasedPremiumRequests: {
          name: "GetUsageBasedPremiumRequests",
          I: j.nDb,
          O: j.n8L,
          kind: vt.MethodKind.Unary
        },
        setUsageBasedPremiumRequests: {
          name: "SetUsageBasedPremiumRequests",
          I: j.ZU_,
          O: j.X8H,
          kind: vt.MethodKind.Unary
        },
        getReferrals: {
          name: "GetReferrals",
          I: j.Gch,
          O: j.gBX,
          kind: vt.MethodKind.Unary
        },
        getReferralCodes: {
          name: "GetReferralCodes",
          I: j.bT6,
          O: j.D2n,
          kind: vt.MethodKind.Unary
        },
        createP2PReferralLink: {
          name: "CreateP2PReferralLink",
          I: j.bhY,
          O: j.XEQ,
          kind: vt.MethodKind.Unary
        },
        getP2PReferralStatus: {
          name: "GetP2PReferralStatus",
          I: j.pGh,
          O: j.XWY,
          kind: vt.MethodKind.Unary
        },
        sendP2PReferralInvites: {
          name: "SendP2PReferralInvites",
          I: j.ZKX,
          O: j.tZb,
          kind: vt.MethodKind.Unary
        },
        getP2PReferralHistory: {
          name: "GetP2PReferralHistory",
          I: j.EcQ,
          O: j.nd7,
          kind: vt.MethodKind.Unary
        },
        checkReferralAllowlist: {
          name: "CheckReferralAllowlist",
          I: j.ukN,
          O: j.cRU,
          kind: vt.MethodKind.Unary
        },
        checkReferralCode: {
          name: "CheckReferralCode",
          I: j.MRM,
          O: j.wb2,
          kind: vt.MethodKind.Unary
        },
        redeemGiftCode: {
          name: "RedeemGiftCode",
          I: j.ziV,
          O: j.lme,
          kind: vt.MethodKind.Unary
        },
        getEventCodeInfo: {
          name: "GetEventCodeInfo",
          I: j.RiQ,
          O: j.XUY,
          kind: vt.MethodKind.Unary
        },
        redeemEventCode: {
          name: "RedeemEventCode",
          I: j.VF8,
          O: j.Djf,
          kind: vt.MethodKind.Unary
        },
        getTeamRepos: {
          name: "GetTeamRepos",
          I: j.aYW,
          O: j.k1F,
          kind: vt.MethodKind.Unary
        },
        getTeamReposOrEmptyIfNotInTeam: {
          name: "GetTeamReposOrEmptyIfNotInTeam",
          I: j.aYW,
          O: j.k1F,
          kind: vt.MethodKind.Unary
        },
        getTeamRules: {
          name: "GetTeamRules",
          I: j.yds,
          O: j.KZ$,
          kind: vt.MethodKind.Unary
        },
        createTeamRule: {
          name: "CreateTeamRule",
          I: j.J7F,
          O: j.vZv,
          kind: vt.MethodKind.Unary
        },
        updateTeamRule: {
          name: "UpdateTeamRule",
          I: j.qEG,
          O: j.CMB,
          kind: vt.MethodKind.Unary
        },
        deleteTeamRule: {
          name: "DeleteTeamRule",
          I: j.Ch8,
          O: j.uzD,
          kind: vt.MethodKind.Unary
        },
        getTeamGroupRules: {
          name: "GetTeamGroupRules",
          I: j.vdM,
          O: j.Xu9,
          kind: vt.MethodKind.Unary
        },
        createTeamGroupRule: {
          name: "CreateTeamGroupRule",
          I: j.WxI,
          O: j.AkX,
          kind: vt.MethodKind.Unary
        },
        updateTeamGroupRule: {
          name: "UpdateTeamGroupRule",
          I: j.dpZ,
          O: j.Lxb,
          kind: vt.MethodKind.Unary
        },
        deleteTeamGroupRule: {
          name: "DeleteTeamGroupRule",
          I: j.lIO,
          O: j.jqE,
          kind: vt.MethodKind.Unary
        },
        getTeamHooks: {
          name: "GetTeamHooks",
          I: j.$kg,
          O: j.PtB,
          kind: vt.MethodKind.Unary
        },
        createTeamHook: {
          name: "CreateTeamHook",
          I: j.wT7,
          O: j.a4I,
          kind: vt.MethodKind.Unary
        },
        updateTeamHook: {
          name: "UpdateTeamHook",
          I: j.TeW,
          O: j.$lk,
          kind: vt.MethodKind.Unary
        },
        deleteTeamHook: {
          name: "DeleteTeamHook",
          I: j.x4u,
          O: j.FNs,
          kind: vt.MethodKind.Unary
        },
        getTeamCommands: {
          name: "GetTeamCommands",
          I: j.XDt,
          O: j.lzR,
          kind: vt.MethodKind.Unary
        },
        createTeamCommand: {
          name: "CreateTeamCommand",
          I: j.Ctq,
          O: j.CXw,
          kind: vt.MethodKind.Unary
        },
        updateTeamCommand: {
          name: "UpdateTeamCommand",
          I: j.XQ_,
          O: j.DZr,
          kind: vt.MethodKind.Unary
        },
        deleteTeamCommand: {
          name: "DeleteTeamCommand",
          I: j.xo6,
          O: j.atP,
          kind: vt.MethodKind.Unary
        },
        getGlobalCommands: {
          name: "GetGlobalCommands",
          I: j.YSR,
          O: j.rL_,
          kind: vt.MethodKind.Unary
        },
        getRepoSlashCommands: {
          name: "GetRepoSlashCommands",
          I: j.LM4,
          O: j.hcQ,
          kind: vt.MethodKind.Unary
        },
        getBackgroundComposerSlashCommands: {
          name: "GetBackgroundComposerSlashCommands",
          I: j.T1q,
          O: j.RNi,
          kind: vt.MethodKind.Unary
        },
        getCloudAgentPluginsSnapshot: {
          name: "GetCloudAgentPluginsSnapshot",
          I: j.G24,
          O: j.gNl,
          kind: vt.MethodKind.Unary
        },
        getBugbotTeamRules: {
          name: "GetBugbotTeamRules",
          I: j.N8K,
          O: j.RP_,
          kind: vt.MethodKind.Unary
        },
        createBugbotTeamRule: {
          name: "CreateBugbotTeamRule",
          I: j.CHh,
          O: j.GL9,
          kind: vt.MethodKind.Unary
        },
        updateBugbotTeamRule: {
          name: "UpdateBugbotTeamRule",
          I: j.rtb,
          O: j.v0c,
          kind: vt.MethodKind.Unary
        },
        deleteBugbotTeamRule: {
          name: "DeleteBugbotTeamRule",
          I: j.pj7,
          O: j.rP9,
          kind: vt.MethodKind.Unary
        },
        getBugbotLearnedRules: {
          name: "GetBugbotLearnedRules",
          I: j.hp9,
          O: j.z7W,
          kind: vt.MethodKind.Unary
        },
        updateBugbotLearnedRule: {
          name: "UpdateBugbotLearnedRule",
          I: j.BIT,
          O: j.Xmf,
          kind: vt.MethodKind.Unary
        },
        deleteBugbotLearnedRule: {
          name: "DeleteBugbotLearnedRule",
          I: j.hnR,
          O: j.Ld4,
          kind: vt.MethodKind.Unary
        },
        createBugbotManualRepositoryRule: {
          name: "CreateBugbotManualRepositoryRule",
          I: j.Bdx,
          O: j.Zk6,
          kind: vt.MethodKind.Unary
        },
        getBugbotManualRepositoryRules: {
          name: "GetBugbotManualRepositoryRules",
          I: j.qF$,
          O: j.azW,
          kind: vt.MethodKind.Unary
        },
        updateBugbotManualRepositoryRule: {
          name: "UpdateBugbotManualRepositoryRule",
          I: j.UBx,
          O: j.ead,
          kind: vt.MethodKind.Unary
        },
        deleteBugbotManualRepositoryRule: {
          name: "DeleteBugbotManualRepositoryRule",
          I: j.ONG,
          O: j.YYN,
          kind: vt.MethodKind.Unary
        },
        runDiamondToBugbotMigration: {
          name: "RunDiamondToBugbotMigration",
          I: j.rb7,
          O: j.DkK,
          kind: vt.MethodKind.Unary
        },
        getBugbotRuleAnalytics: {
          name: "GetBugbotRuleAnalytics",
          I: j.lvI,
          O: j.RK5,
          kind: vt.MethodKind.Unary
        },
        getBugbotRuleById: {
          name: "GetBugbotRuleById",
          I: j.TOm,
          O: j.tkD,
          kind: vt.MethodKind.Unary
        },
        createTeamRepo: {
          name: "CreateTeamRepo",
          I: j.J4c,
          O: j.fCO,
          kind: vt.MethodKind.Unary
        },
        deleteTeamRepo: {
          name: "DeleteTeamRepo",
          I: j.m0x,
          O: j.Cw0,
          kind: vt.MethodKind.Unary
        },
        addRepoPattern: {
          name: "AddRepoPattern",
          I: j.pji,
          O: j.D3c,
          kind: vt.MethodKind.Unary
        },
        removeRepoPattern: {
          name: "RemoveRepoPattern",
          I: j.MEU,
          O: j.U0s,
          kind: vt.MethodKind.Unary
        },
        setTeamRepoType: {
          name: "SetTeamRepoType",
          I: j.HeY,
          O: j.V_5,
          kind: vt.MethodKind.Unary
        },
        getTeamAdminSettings: {
          name: "GetTeamAdminSettings",
          I: j.Byz,
          O: j.V5U,
          kind: vt.MethodKind.Unary
        },
        getTeamAdminSettingsOrEmptyIfNotInTeam: {
          name: "GetTeamAdminSettingsOrEmptyIfNotInTeam",
          I: j.Byz,
          O: j.V5U,
          kind: vt.MethodKind.Unary
        },
        getBaseTeamAdminSettings: {
          name: "GetBaseTeamAdminSettings",
          I: j.Qrr,
          O: j.V5U,
          kind: vt.MethodKind.Unary
        },
        getTeamOriginDisabled: {
          name: "GetTeamOriginDisabled",
          I: j.NES,
          O: j.Fj9,
          kind: vt.MethodKind.Unary
        },
        updateTeamAdminSettings: {
          name: "UpdateTeamAdminSettings",
          I: j.sCz,
          O: j.aP5,
          kind: vt.MethodKind.Unary
        },
        getTeamCustomerTelemetryDestinations: {
          name: "GetTeamCustomerTelemetryDestinations",
          I: j.n$w,
          O: j.R9K,
          kind: vt.MethodKind.Unary
        },
        createTeamCustomerTelemetryDestination: {
          name: "CreateTeamCustomerTelemetryDestination",
          I: j.qxp,
          O: j.uts,
          kind: vt.MethodKind.Unary
        },
        updateTeamCustomerTelemetryDestination: {
          name: "UpdateTeamCustomerTelemetryDestination",
          I: j.LJ3,
          O: j.Hen,
          kind: vt.MethodKind.Unary
        },
        deleteTeamCustomerTelemetryDestination: {
          name: "DeleteTeamCustomerTelemetryDestination",
          I: j.t1u,
          O: j.rFi,
          kind: vt.MethodKind.Unary
        },
        testTeamCustomerTelemetryDestinationConnection: {
          name: "TestTeamCustomerTelemetryDestinationConnection",
          I: j.ybE,
          O: j.YiF,
          kind: vt.MethodKind.Unary
        },
        getTeamCustomerTelemetryDestinationHealth: {
          name: "GetTeamCustomerTelemetryDestinationHealth",
          I: j.mD_,
          O: j.wGo,
          kind: vt.MethodKind.Unary
        },
        getTeamCustomerTelemetryContentExportOptIn: {
          name: "GetTeamCustomerTelemetryContentExportOptIn",
          I: j.LWe,
          O: j.F8Y,
          kind: vt.MethodKind.Unary
        },
        updateTeamCustomerTelemetryContentExportOptIn: {
          name: "UpdateTeamCustomerTelemetryContentExportOptIn",
          I: j.UvX,
          O: j.G8P,
          kind: vt.MethodKind.Unary
        },
        getTeamInferenceHookConfig: {
          name: "GetTeamInferenceHookConfig",
          I: j.TB_,
          O: j.nE8,
          kind: vt.MethodKind.Unary
        },
        updateTeamInferenceHookConfig: {
          name: "UpdateTeamInferenceHookConfig",
          I: j.qJd,
          O: j.IIB,
          kind: vt.MethodKind.Unary
        },
        rotateTeamInferenceHookSigningSecret: {
          name: "RotateTeamInferenceHookSigningSecret",
          I: j.B8P,
          O: j.HQR,
          kind: vt.MethodKind.Unary
        },
        getTeamInferenceHookHealth: {
          name: "GetTeamInferenceHookHealth",
          I: j.lax,
          O: j.rM7,
          kind: vt.MethodKind.Unary
        },
        resetTeamInferenceHookBreaker: {
          name: "ResetTeamInferenceHookBreaker",
          I: j._dj,
          O: j.Mob,
          kind: vt.MethodKind.Unary
        },
        getTeamLlmGatewayCredentialStatus: {
          name: "GetTeamLlmGatewayCredentialStatus",
          I: j.v8R,
          O: j.dsv,
          kind: vt.MethodKind.Unary
        },
        setTeamLlmGatewayCredential: {
          name: "SetTeamLlmGatewayCredential",
          I: j.JQv,
          O: j.LQe,
          kind: vt.MethodKind.Unary
        },
        replaceTeamLlmGatewayCredential: {
          name: "ReplaceTeamLlmGatewayCredential",
          I: j.Bwq,
          O: j.nUL,
          kind: vt.MethodKind.Unary
        },
        clearTeamLlmGatewayCredential: {
          name: "ClearTeamLlmGatewayCredential",
          I: j.uBx,
          O: j._rf,
          kind: vt.MethodKind.Unary
        },
        updateTeamLlmGatewayModelDiscovery: {
          name: "UpdateTeamLlmGatewayModelDiscovery",
          I: j.i_X,
          O: j.wBS,
          kind: vt.MethodKind.Unary
        },
        updateTeamLlmGatewayProviderEndpoints: {
          name: "UpdateTeamLlmGatewayProviderEndpoints",
          I: j.moj,
          O: j.k3$,
          kind: vt.MethodKind.Unary
        },
        setTeamNoZdrModelConsent: {
          name: "SetTeamNoZdrModelConsent",
          I: j.HOq,
          O: j.xEn,
          kind: vt.MethodKind.Unary
        },
        setOrganizationNoZdrModelConsent: {
          name: "SetOrganizationNoZdrModelConsent",
          I: j.xO$,
          O: j.b07,
          kind: vt.MethodKind.Unary
        },
        getOrganizationPrivateInferencePolicy: {
          name: "GetOrganizationPrivateInferencePolicy",
          I: j.Vie,
          O: j.vsf,
          kind: vt.MethodKind.Unary
        },
        updateOrganizationPrivateInferencePolicy: {
          name: "UpdateOrganizationPrivateInferencePolicy",
          I: j.Tjf,
          O: j.eWF,
          kind: vt.MethodKind.Unary
        },
        getTeamPrivateInferencePolicy: {
          name: "GetTeamPrivateInferencePolicy",
          I: j.VNQ,
          O: j.NYc,
          kind: vt.MethodKind.Unary
        },
        updateTeamPrivateInferencePolicy: {
          name: "UpdateTeamPrivateInferencePolicy",
          I: j.Ozh,
          O: j.wcT,
          kind: vt.MethodKind.Unary
        },
        getOrganizationOnDemandSpendDisabled: {
          name: "GetOrganizationOnDemandSpendDisabled",
          I: j.Twg,
          O: j.$H2,
          kind: vt.MethodKind.Unary
        },
        setOrganizationOnDemandSpendDisabled: {
          name: "SetOrganizationOnDemandSpendDisabled",
          I: j.zYy,
          O: j.dwD,
          kind: vt.MethodKind.Unary
        },
        getOrganizationCreditRequestButtonHidden: {
          name: "GetOrganizationCreditRequestButtonHidden",
          I: j.jIe,
          O: j.JEj,
          kind: vt.MethodKind.Unary
        },
        setOrganizationCreditRequestButtonHidden: {
          name: "SetOrganizationCreditRequestButtonHidden",
          I: j.v_8,
          O: j.VgQ,
          kind: vt.MethodKind.Unary
        },
        getOrganizationSsoJitAutoEnrollment: {
          name: "GetOrganizationSsoJitAutoEnrollment",
          I: j._v$,
          O: j.yj0,
          kind: vt.MethodKind.Unary
        },
        setOrganizationSsoJitAutoEnrollment: {
          name: "SetOrganizationSsoJitAutoEnrollment",
          I: j.yjV,
          O: j.c4k,
          kind: vt.MethodKind.Unary
        },
        getTeamSsoJitAutoEnrollment: {
          name: "GetTeamSsoJitAutoEnrollment",
          I: j.WsN,
          O: j.Afl,
          kind: vt.MethodKind.Unary
        },
        setTeamSsoJitAutoEnrollment: {
          name: "SetTeamSsoJitAutoEnrollment",
          I: j.O8H,
          O: j.wDw,
          kind: vt.MethodKind.Unary
        },
        getOrganizationRemoteControlSettings: {
          name: "GetOrganizationRemoteControlSettings",
          I: j.ZPB,
          O: j.vfT,
          kind: vt.MethodKind.Unary
        },
        updateOrganizationRemoteControlSettings: {
          name: "UpdateOrganizationRemoteControlSettings",
          I: j.AL,
          O: j.EDv,
          kind: vt.MethodKind.Unary
        },
        setUserNoZdrModelConsent: {
          name: "SetUserNoZdrModelConsent",
          I: j.hk4,
          O: j.ZpC,
          kind: vt.MethodKind.Unary
        },
        setTeamMemberNoZdrModelConsent: {
          name: "SetTeamMemberNoZdrModelConsent",
          I: j.npU,
          O: j.PGd,
          kind: vt.MethodKind.Unary
        },
        getNoZdrModelConsentStatus: {
          name: "GetNoZdrModelConsentStatus",
          I: j.Udp,
          O: j._am,
          kind: vt.MethodKind.Unary
        },
        updateTeamInviteLinkTTLSetting: {
          name: "UpdateTeamInviteLinkTTLSetting",
          I: j.Lr1,
          O: j.Bpu,
          kind: vt.MethodKind.Unary
        },
        updateTeamMemberInviteSetting: {
          name: "UpdateTeamMemberInviteSetting",
          I: j.tdz,
          O: j.N4Y,
          kind: vt.MethodKind.Unary
        },
        updateTeamDefaultMemberBillingTier: {
          name: "UpdateTeamDefaultMemberBillingTier",
          I: j.gPk,
          O: j.wZY,
          kind: vt.MethodKind.Unary
        },
        updateTeamSandOnboardingCompleted: {
          name: "UpdateTeamSandOnboardingCompleted",
          I: j.s9W,
          O: j.sZP,
          kind: vt.MethodKind.Unary
        },
        updateTeamSandSetupChecklistItem: {
          name: "UpdateTeamSandSetupChecklistItem",
          I: j.aQI,
          O: j.sHw,
          kind: vt.MethodKind.Unary
        },
        markTeamSandOnboardingSeen: {
          name: "MarkTeamSandOnboardingSeen",
          I: j.mNt,
          O: j.mnS,
          kind: vt.MethodKind.Unary
        },
        getTeamGrokBotEligibleUserIds: {
          name: "GetTeamGrokBotEligibleUserIds",
          I: j.R$Q,
          O: j.LRw,
          kind: vt.MethodKind.Unary
        },
        sendTeamSandOnboardingInvites: {
          name: "SendTeamSandOnboardingInvites",
          I: j.u$0,
          O: j.CrU,
          kind: vt.MethodKind.Unary
        },
        getProtectedGitScopes: {
          name: "GetProtectedGitScopes",
          I: j.TXH,
          O: j.P_k,
          kind: vt.MethodKind.Unary
        },
        createProtectedGitScope: {
          name: "CreateProtectedGitScope",
          I: j.IW3,
          O: j.wmn,
          kind: vt.MethodKind.Unary
        },
        deleteProtectedGitScope: {
          name: "DeleteProtectedGitScope",
          I: j.tE7,
          O: j.R1c,
          kind: vt.MethodKind.Unary
        },
        createTeamFreeTrialCode: {
          name: "CreateTeamFreeTrialCode",
          I: j.Qx5,
          O: j.M3e,
          kind: vt.MethodKind.Unary
        },
        createTeamFreeTrialCodeInternal: {
          name: "CreateTeamFreeTrialCodeInternal",
          I: j.Qx5,
          O: j.M3e,
          kind: vt.MethodKind.Unary
        },
        setTrialSpendLimitOverrideInternal: {
          name: "SetTrialSpendLimitOverrideInternal",
          I: j.IHq,
          O: j.qks,
          kind: vt.MethodKind.Unary
        },
        getTrialSpendLimitInternal: {
          name: "GetTrialSpendLimitInternal",
          I: j.yIy,
          O: j.C2K,
          kind: vt.MethodKind.Unary
        },
        getOrganizationEnterpriseTrialExtendContextInternal: {
          name: "GetOrganizationEnterpriseTrialExtendContextInternal",
          I: j.Yeg,
          O: j.eBq,
          kind: vt.MethodKind.Unary
        },
        applyOrganizationEnterpriseTrialEndInternal: {
          name: "ApplyOrganizationEnterpriseTrialEndInternal",
          I: j.mi9,
          O: j.Izq,
          kind: vt.MethodKind.Unary
        },
        getXaiUserUsageSnapshot: {
          name: "GetXaiUserUsageSnapshot",
          I: j.WAE,
          O: j.qSX,
          kind: vt.MethodKind.Unary
        },
        getXaiUserPrepaidBilling: {
          name: "GetXaiUserPrepaidBilling",
          I: j.b4u,
          O: j.$H_,
          kind: vt.MethodKind.Unary
        },
        setXaiUserPrepaidAutoTopUp: {
          name: "SetXaiUserPrepaidAutoTopUp",
          I: j.h3x,
          O: j.D9s,
          kind: vt.MethodKind.Unary
        },
        getXaiCommerceBearerToken: {
          name: "GetXaiCommerceBearerToken",
          I: j.hD2,
          O: j.ZoF,
          kind: vt.MethodKind.Unary
        },
        getTeamOffboardingConfigInternal: {
          name: "GetTeamOffboardingConfigInternal",
          I: j.XRZ,
          O: j.pv1,
          kind: vt.MethodKind.Unary
        },
        updateTeamOffboardingConfigInternal: {
          name: "UpdateTeamOffboardingConfigInternal",
          I: j.AKO,
          O: j.C7S,
          kind: vt.MethodKind.Unary
        },
        createTeamCreditGrantInternal: {
          name: "CreateTeamCreditGrantInternal",
          I: j.BEg,
          O: j.Rz7,
          kind: vt.MethodKind.Unary
        },
        listTeamCreditGrantsInternal: {
          name: "ListTeamCreditGrantsInternal",
          I: j.CAc,
          O: j.GYk,
          kind: vt.MethodKind.Unary
        },
        createTeamsTrialV2ReferralCode: {
          name: "CreateTeamsTrialV2ReferralCode",
          I: j.cj_,
          O: j.SyP,
          kind: vt.MethodKind.Unary
        },
        getTeamAnalytics: {
          name: "GetTeamAnalytics",
          I: j.FFq,
          O: j.LLA,
          kind: vt.MethodKind.Unary
        },
        getUserAnalytics: {
          name: "GetUserAnalytics",
          I: j.dcL,
          O: j.n24,
          kind: vt.MethodKind.Unary
        },
        getTeamRawData: {
          name: "GetTeamRawData",
          I: j.hUh,
          O: j.dZ5,
          kind: vt.MethodKind.Unary
        },
        getClientUsageData: {
          name: "GetClientUsageData",
          I: j.u_0,
          O: j.gHM,
          kind: vt.MethodKind.Unary
        }