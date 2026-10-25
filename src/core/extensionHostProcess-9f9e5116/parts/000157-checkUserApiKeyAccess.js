checkUserApiKeyAccess: {
        name: "CheckUserApiKeyAccess",
        I: pQn,
        O: _Qn,
        kind: c.Unary
      },
      isAllowedFreeTrialUsage: {
        name: "IsAllowedFreeTrialUsage",
        I: TQn,
        O: gQn,
        kind: c.Unary
      },
      isNextSetupRunFree: {
        name: "IsNextSetupRunFree",
        I: kQn,
        O: vQn,
        kind: c.Unary
      },
      completedLinkSlackAccount: {
        name: "CompletedLinkSlackAccount",
        I: SZn,
        O: yZn,
        kind: c.Unary
      },
      notifyBugbotTeamAdmins: {
        name: "NotifyBugbotTeamAdmins",
        I: hZn,
        O: fZn,
        kind: c.Unary
      },
      getAdminNotificationStatus: {
        name: "GetAdminNotificationStatus",
        I: EZn,
        O: RZn,
        kind: c.Unary
      },
      optOutNewPricing: {
        name: "OptOutNewPricing",
        I: CZn,
        O: IZn,
        kind: c.Unary
      },
      submitFeedback: {
        name: "SubmitFeedback",
        I: ite,
        O: lte,
        kind: c.Unary
      },
      submitFeedbackAnon: {
        name: "SubmitFeedbackAnon",
        I: ite,
        O: lte,
        kind: c.Unary
      },
      submitRepositoryProtectionClaim: {
        name: "SubmitRepositoryProtectionClaim",
        I: MZn,
        O: OZn,
        kind: c.Unary
      },
      activateRepositoryProtectionInvite: {
        name: "ActivateRepositoryProtectionInvite",
        I: PZn,
        O: bZn,
        kind: c.Unary
      },
      getActiveOffboardingBanner: {
        name: "GetActiveOffboardingBanner",
        I: Bea,
        O: Fea,
        kind: c.Unary
      },
      clientAction: {
        name: "ClientAction",
        I: Hea,
        O: Vea,
        kind: c.Unary
      },
      listUsageAlerts: {
        name: "ListUsageAlerts",
        I: Gta,
        O: xta,
        kind: c.Unary
      },
      createUsageAlerts: {
        name: "CreateUsageAlerts",
        I: Bta,
        O: Fta,
        kind: c.Unary
      },
      deleteUsageAlerts: {
        name: "DeleteUsageAlerts",
        I: qta,
        O: Hta,
        kind: c.Unary
      },
      updateUsageAlerts: {
        name: "UpdateUsageAlerts",
        I: Vta,
        O: Wta,
        kind: c.Unary
      },
      requestIndividualLimitsOptOut: {
        name: "RequestIndividualLimitsOptOut",
        I: Kta,
        O: $ta,
        kind: c.Unary
      },
      listMarketplacePlugins: {
        name: "ListMarketplacePlugins",
        I: sra,
        O: ora,
        kind: c.Unary
      },
      listPublisherPublicPlugins: {
        name: "ListPublisherPublicPlugins",
        I: ira,
        O: lra,
        kind: c.Unary
      },
      getUserProfile: {
        name: "GetUserProfile",
        I: gra,
        O: kra,
        kind: c.Unary
      },
      updateUserProfile: {
        name: "UpdateUserProfile",
        I: vra,
        O: hra,
        kind: c.Unary
      },
      claimUserProfileHandle: {
        name: "ClaimUserProfileHandle",
        I: fra,
        O: Era,
        kind: c.Unary
      },
      getPublicProfileByHandle: {
        name: "GetPublicProfileByHandle",
        I: Rra,
        O: Sra,
        kind: c.Unary
      },
      getViewableProfileByHandle: {
        name: "GetViewableProfileByHandle",
        I: yra,
        O: Cra,
        kind: c.Unary
      },
      getTeamMemberProfileByHandle: {
        name: "GetTeamMemberProfileByHandle",
        I: Ira,
        O: Ara,
        kind: c.Unary
      },
      getPlugin: {
        name: "GetPlugin",
        I: Nra,
        O: Mra,
        kind: c.Unary
      },
      createPlugin: {
        name: "CreatePlugin",
        I: bra,
        O: Dra,
        kind: c.Unary
      },
      updatePluginMcpConfig: {
        name: "UpdatePluginMcpConfig",
        I: Ura,
        O: wra,
        kind: c.Unary
      },
      publishPlugin: {
        name: "PublishPlugin",
        I: Lra,
        O: Gra,
        kind: c.Unary
      },
      unpublishPlugin: {
        name: "UnpublishPlugin",
        I: xra,
        O: Bra,
        kind: c.Unary
      },
      parseGitHubRepoForPlugins: {
        name: "ParseGitHubRepoForPlugins",
        I: Fra,
        O: vte,
        kind: c.Unary
      },
      parsePluginPublisherRepoInternal: {
        name: "ParsePluginPublisherRepoInternal",
        I: Hra,
        O: Vra,
        kind: c.Unary
      },
      previewReindexPluginRepoInternal: {
        name: "PreviewReindexPluginRepoInternal",
        I: $ra,
        O: Kra,
        kind: c.Unary
      },
      applyReindexPluginRepoInternal: {
        name: "ApplyReindexPluginRepoInternal",
        I: zra,
        O: Yra,
        kind: c.Unary
      },
      previewMigrateReindexPluginRepoInternal: {
        name: "PreviewMigrateReindexPluginRepoInternal",
        I: Zra,
        O: esa,
        kind: c.Unary
      },
      applyMigrateReindexPluginRepoInternal: {
        name: "ApplyMigrateReindexPluginRepoInternal",
        I: nsa,
        O: asa,
        kind: c.Unary
      },
      updateTeamMarketplaceOriginDistributionInternal: {
        name: "UpdateTeamMarketplaceOriginDistributionInternal",
        I: jra,
        O: Xra,
        kind: c.Unary
      },
      getXaiEmailEligibilityInternal: {
        name: "GetXaiEmailEligibilityInternal",
        I: Jra,
        O: Qra,
        kind: c.Unary
      },
      createSupportImpersonationSessionInternal: {
        name: "CreateSupportImpersonationSessionInternal",
        I: tsa,
        O: rsa,
        kind: c.Unary
      },
      removeOrganizationMemberInternal: {
        name: "RemoveOrganizationMemberInternal",
        I: ssa,
        O: osa,
        kind: c.Unary
      },
      submitPluginForApproval: {
        name: "SubmitPluginForApproval",
        I: isa,
        O: lsa,
        kind: c.Unary
      },
      approvePlugin: {
        name: "ApprovePlugin",
        I: msa,
        O: csa,
        kind: c.Unary
      },
      rejectPlugin: {
        name: "RejectPlugin",
        I: dsa,
        O: usa,
        kind: c.Unary
      },
      listUserPluginInstalls: {
        name: "ListUserPluginInstalls",
        I: psa,
        O: _sa,
        kind: c.Unary
      },
      installUserPlugin: {
        name: "InstallUserPlugin",
        I: Tsa,
        O: gsa,
        kind: c.Unary
      },
      updateUserPluginInstall: {
        name: "UpdateUserPluginInstall",
        I: ksa,
        O: vsa,
        kind: c.Unary
      },
      uninstallUserPlugin: {
        name: "UninstallUserPlugin",
        I: hsa,
        O: fsa,
        kind: c.Unary
      },
      getTeamPluginPopularity: {
        name: "GetTeamPluginPopularity",
        I: Rsa,
        O: Ssa,
        kind: c.Unary
      },
      getTeamPluginPrimitiveUsage: {
        name: "GetTeamPluginPrimitiveUsage",
        I: ysa,
        O: Isa,
        kind: c.Unary
      },
      listTeamAvailableMarketplacePlugins: {
        name: "ListTeamAvailableMarketplacePlugins",
        I: Asa,
        O: Nsa,
        kind: c.Unary
      },
      getTeamPinnedMarketplacePlugins: {
        name: "GetTeamPinnedMarketplacePlugins",
        I: Msa,
        O: Osa,
        kind: c.Unary
      },
      updateTeamPinnedMarketplacePlugins: {
        name: "UpdateTeamPinnedMarketplacePlugins",
        I: Psa,
        O: bsa,
        kind: c.Unary
      },
      installTeamPlugin: {
        name: "InstallTeamPlugin",
        I: Dsa,
        O: Usa,
        kind: c.Unary
      },
      updateTeamPluginInstall: {
        name: "UpdateTeamPluginInstall",
        I: wsa,
        O: Lsa,
        kind: c.Unary
      },
      uninstallTeamPlugin: {
        name: "UninstallTeamPlugin",
        I: Gsa,
        O: xsa,
        kind: c.Unary
      },
      getEffectiveUserPlugins: {
        name: "GetEffectiveUserPlugins",
        I: Bsa,
        O: Fsa,
        kind: c.Unary
      },
      resolvePluginsByRef: {
        name: "ResolvePluginsByRef",
        I: Hsa,
        O: Vsa,
        kind: c.Unary
      },
      listMarketplaces: {
        name: "ListMarketplaces",
        I: Wsa,
        O: Ksa,
        kind: c.Unary
      },
      addMarketplace: {
        name: "AddMarketplace",
        I: $sa,
        O: zsa,
        kind: c.Unary
      },
      getOrCreateDefaultTeamMarketplace: {
        name: "GetOrCreateDefaultTeamMarketplace",
        I: Ysa,
        O: jsa,
        kind: c.Unary
      },
      updateMarketplace: {
        name: "UpdateMarketplace",
        I: Xsa,
        O: Jsa,
        kind: c.Unary
      },
      removeMarketplace: {
        name: "RemoveMarketplace",
        I: Qsa,
        O: Zsa,
        kind: c.Unary
      },
      refreshMarketplace: {
        name: "RefreshMarketplace",
        I: eoa,
        O: noa,
        kind: c.Unary
      },
      reindexAndApplyTeamMarketplaceChanges: {
        name: "ReindexAndApplyTeamMarketplaceChanges",
        I: aoa,
        O: toa,
        kind: c.Unary
      },
      registerMarketplaceAndPlugins: {
        name: "RegisterMarketplaceAndPlugins",
        I: roa,
        O: ooa,
        kind: c.Unary
      },
      updateTeamMarketplaceConfig: {
        name: "UpdateTeamMarketplaceConfig",
        I: loa,
        O: moa,
        kind: c.Unary
      },
      setTeamMarketplaceRepository: {
        name: "SetTeamMarketplaceRepository",
        I: coa,
        O: doa,
        kind: c.Unary
      },
      setMarketplaceOriginDistribution: {
        name: "SetMarketplaceOriginDistribution",
        I: uoa,
        O: poa,
        kind: c.Unary
      },
      getMarketplaceOriginDistributionStatus: {
        name: "GetMarketplaceOriginDistributionStatus",
        I: _oa,
        O: Toa,
        kind: c.Unary
      },
      setTeamMarketplacePluginPolicies: {
        name: "SetTeamMarketplacePluginPolicies",
        I: koa,
        O: voa,
        kind: c.Unary
      },
      completeSharepointOauth: {
        name: "CompleteSharepointOauth",
        I: foa,
        O: Eoa,
        kind: c.Unary
      },
      getTeamSharepointConnector: {
        name: "GetTeamSharepointConnector",
        I: Roa,
        O: Soa,
        kind: c.Unary
      },
      disconnectTeamSharepoint: {
        name: "DisconnectTeamSharepoint",
        I: Ioa,
        O: Aoa,
        kind: c.Unary
      },
      setTeamSharepointAllowedSites: {
        name: "SetTeamSharepointAllowedSites",
        I: yoa,
        O: Coa,
        kind: c.Unary
      },
      setTeamMarketplacePluginPolicyVariables: {
        name: "SetTeamMarketplacePluginPolicyVariables",
        I: hoa,
        O: Noa,
        kind: c.Unary
      },
      linkPluginsToTeamMarketplace: {
        name: "LinkPluginsToTeamMarketplace",
        I: Moa,
        O: Ooa,
        kind: c.Unary
      },
      unlinkPluginsFromTeamMarketplace: {
        name: "UnlinkPluginsFromTeamMarketplace",
        I: Poa,
        O: boa,
        kind: c.Unary
      },
      previewTeamMarketplaceMcpImpact: {
        name: "PreviewTeamMarketplaceMcpImpact",
        I: Doa,
        O: Loa,
        kind: c.Unary
      },
      getManagedSkills: {
        name: "GetManagedSkills",
        I: Foa,
        O: Hoa,
        kind: c.Unary
      },
      getCursorUserState: {
        name: "GetCursorUserState",
        I: Voa,
        O: Woa,
        kind: c.Unary
      },
      setJobData: {
        name: "SetJobData",
        I: Koa,
        O: $oa,
        kind: c.Unary
      },
      listFinancialConnections: {
        name: "ListFinancialConnections",
        I: Oia,
        O: bia,
        kind: c.Unary
      },
      listFinancialAccounts: {
        name: "ListFinancialAccounts",
        I: Dia,
        O: wia,
        kind: c.Unary
      },
      deleteFinancialConnection: {
        name: "DeleteFinancialConnection",
        I: Lia,
        O: Gia,
        kind: c.Unary
      },
      startFinancialLink: {
        name: "StartFinancialLink",
        I: xia,
        O: Bia,
        kind: c.Unary
      },
      updateBitbucketServerInstanceOauthApp: {
        name: "UpdateBitbucketServerInstanceOauthApp",
        I: ala,
        O: sla,
        kind: c.Unary
      }