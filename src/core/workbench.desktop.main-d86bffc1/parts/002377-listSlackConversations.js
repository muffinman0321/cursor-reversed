listSlackConversations: {
        name: "ListSlackConversations",
        I: _uo,
        O: $Fd,
        kind: se.Unary
      },
      listMicrosoftTeamsChannels: {
        name: "ListMicrosoftTeamsChannels",
        I: lqi,
        O: HFd,
        kind: se.Unary
      },
      getSlackConversationsByIds: {
        name: "GetSlackConversationsByIds",
        I: uqi,
        O: GFd,
        kind: se.Unary
      },
      logSlackbotAuthConversionFunnel: {
        name: "LogSlackbotAuthConversionFunnel",
        I: SPd,
        O: kPd,
        kind: se.Unary
      },
      logClickedConnectSlack: {
        name: "LogClickedConnectSlack",
        I: wPd,
        O: TPd,
        kind: se.Unary
      },
      checkUserApiKeyAccess: {
        name: "CheckUserApiKeyAccess",
        I: EPd,
        O: IPd,
        kind: se.Unary
      },
      isAllowedFreeTrialUsage: {
        name: "IsAllowedFreeTrialUsage",
        I: xPd,
        O: APd,
        kind: se.Unary
      },
      isNextSetupRunFree: {
        name: "IsNextSetupRunFree",
        I: RPd,
        O: MPd,
        kind: se.Unary
      },
      completedLinkSlackAccount: {
        name: "CompletedLinkSlackAccount",
        I: LLd,
        O: NLd,
        kind: se.Unary
      },
      notifyBugbotTeamAdmins: {
        name: "NotifyBugbotTeamAdmins",
        I: RLd,
        O: MLd,
        kind: se.Unary
      },
      getAdminNotificationStatus: {
        name: "GetAdminNotificationStatus",
        I: DLd,
        O: PLd,
        kind: se.Unary
      },
      optOutNewPricing: {
        name: "OptOutNewPricing",
        I: OLd,
        O: FLd,
        kind: se.Unary
      },
      submitFeedback: {
        name: "SubmitFeedback",
        I: Klo,
        O: Ylo,
        kind: se.Unary
      },
      submitFeedbackAnon: {
        name: "SubmitFeedbackAnon",
        I: Klo,
        O: Ylo,
        kind: se.Unary
      },
      submitRepositoryProtectionClaim: {
        name: "SubmitRepositoryProtectionClaim",
        I: $Ld,
        O: HLd,
        kind: se.Unary
      },
      activateRepositoryProtectionInvite: {
        name: "ActivateRepositoryProtectionInvite",
        I: WLd,
        O: GLd,
        kind: se.Unary
      },
      getActiveOffboardingBanner: {
        name: "GetActiveOffboardingBanner",
        I: XNd,
        O: ZNd,
        kind: se.Unary
      },
      clientAction: {
        name: "ClientAction",
        I: JNd,
        O: e2d,
        kind: se.Unary
      },
      listUsageAlerts: {
        name: "ListUsageAlerts",
        I: AFd,
        O: RFd,
        kind: se.Unary
      },
      createUsageAlerts: {
        name: "CreateUsageAlerts",
        I: MFd,
        O: DFd,
        kind: se.Unary
      },
      deleteUsageAlerts: {
        name: "DeleteUsageAlerts",
        I: PFd,
        O: LFd,
        kind: se.Unary
      },
      updateUsageAlerts: {
        name: "UpdateUsageAlerts",
        I: NFd,
        O: OFd,
        kind: se.Unary
      },
      requestIndividualLimitsOptOut: {
        name: "RequestIndividualLimitsOptOut",
        I: FFd,
        O: BFd,
        kind: se.Unary
      },
      listMarketplacePlugins: {
        name: "ListMarketplacePlugins",
        I: Ltt,
        O: KFd,
        kind: se.Unary
      },
      listPublisherPublicPlugins: {
        name: "ListPublisherPublicPlugins",
        I: YFd,
        O: XFd,
        kind: se.Unary
      },
      getUserProfile: {
        name: "GetUserProfile",
        I: r3d,
        O: s3d,
        kind: se.Unary
      },
      updateUserProfile: {
        name: "UpdateUserProfile",
        I: o3d,
        O: a3d,
        kind: se.Unary
      },
      claimUserProfileHandle: {
        name: "ClaimUserProfileHandle",
        I: c3d,
        O: l3d,
        kind: se.Unary
      },
      getPublicProfileByHandle: {
        name: "GetPublicProfileByHandle",
        I: u3d,
        O: d3d,
        kind: se.Unary
      },
      getViewableProfileByHandle: {
        name: "GetViewableProfileByHandle",
        I: h3d,
        O: p3d,
        kind: se.Unary
      },
      getTeamMemberProfileByHandle: {
        name: "GetTeamMemberProfileByHandle",
        I: m3d,
        O: g3d,
        kind: se.Unary
      },
      getPlugin: {
        name: "GetPlugin",
        I: Suo,
        O: f3d,
        kind: se.Unary
      },
      createPlugin: {
        name: "CreatePlugin",
        I: kuo,
        O: b3d,
        kind: se.Unary
      },
      updatePluginMcpConfig: {
        name: "UpdatePluginMcpConfig",
        I: wuo,
        O: y3d,
        kind: se.Unary
      },
      publishPlugin: {
        name: "PublishPlugin",
        I: vqi,
        O: S3d,
        kind: se.Unary
      },
      unpublishPlugin: {
        name: "UnpublishPlugin",
        I: Cuo,
        O: k3d,
        kind: se.Unary
      },
      parseGitHubRepoForPlugins: {
        name: "ParseGitHubRepoForPlugins",
        I: _qi,
        O: bqi,
        kind: se.Unary
      },
      parsePluginPublisherRepoInternal: {
        name: "ParsePluginPublisherRepoInternal",
        I: C3d,
        O: T3d,
        kind: se.Unary
      },
      previewReindexPluginRepoInternal: {
        name: "PreviewReindexPluginRepoInternal",
        I: x3d,
        O: I3d,
        kind: se.Unary
      },
      applyReindexPluginRepoInternal: {
        name: "ApplyReindexPluginRepoInternal",
        I: A3d,
        O: R3d,
        kind: se.Unary
      },
      previewMigrateReindexPluginRepoInternal: {
        name: "PreviewMigrateReindexPluginRepoInternal",
        I: N3d,
        O: O3d,
        kind: se.Unary
      },
      applyMigrateReindexPluginRepoInternal: {
        name: "ApplyMigrateReindexPluginRepoInternal",
        I: F3d,
        O: B3d,
        kind: se.Unary
      },
      updateTeamMarketplaceOriginDistributionInternal: {
        name: "UpdateTeamMarketplaceOriginDistributionInternal",
        I: M3d,
        O: D3d,
        kind: se.Unary
      },
      getXaiEmailEligibilityInternal: {
        name: "GetXaiEmailEligibilityInternal",
        I: P3d,
        O: L3d,
        kind: se.Unary
      },
      createSupportImpersonationSessionInternal: {
        name: "CreateSupportImpersonationSessionInternal",
        I: U3d,
        O: $3d,
        kind: se.Unary
      },
      removeOrganizationMemberInternal: {
        name: "RemoveOrganizationMemberInternal",
        I: H3d,
        O: W3d,
        kind: se.Unary
      },
      submitPluginForApproval: {
        name: "SubmitPluginForApproval",
        I: G3d,
        O: j3d,
        kind: se.Unary
      },
      approvePlugin: {
        name: "ApprovePlugin",
        I: V3d,
        O: q3d,
        kind: se.Unary
      },
      rejectPlugin: {
        name: "RejectPlugin",
        I: z3d,
        O: K3d,
        kind: se.Unary
      },
      listUserPluginInstalls: {
        name: "ListUserPluginInstalls",
        I: yqi,
        O: Y3d,
        kind: se.Unary
      },
      installUserPlugin: {
        name: "InstallUserPlugin",
        I: Ntt,
        O: X3d,
        kind: se.Unary
      },
      updateUserPluginInstall: {
        name: "UpdateUserPluginInstall",
        I: Iuo,
        O: Z3d,
        kind: se.Unary
      },
      uninstallUserPlugin: {
        name: "UninstallUserPlugin",
        I: Sqi,
        O: Q3d,
        kind: se.Unary
      },
      getTeamPluginPopularity: {
        name: "GetTeamPluginPopularity",
        I: xuo,
        O: eBd,
        kind: se.Unary
      },
      getTeamPluginPrimitiveUsage: {
        name: "GetTeamPluginPrimitiveUsage",
        I: Auo,
        O: nBd,
        kind: se.Unary
      },
      listTeamAvailableMarketplacePlugins: {
        name: "ListTeamAvailableMarketplacePlugins",
        I: iBd,
        O: rBd,
        kind: se.Unary
      },
      getTeamPinnedMarketplacePlugins: {
        name: "GetTeamPinnedMarketplacePlugins",
        I: Ruo,
        O: sBd,
        kind: se.Unary
      },
      updateTeamPinnedMarketplacePlugins: {
        name: "UpdateTeamPinnedMarketplacePlugins",
        I: oBd,
        O: aBd,
        kind: se.Unary
      },
      installTeamPlugin: {
        name: "InstallTeamPlugin",
        I: Sjt,
        O: cBd,
        kind: se.Unary
      },
      updateTeamPluginInstall: {
        name: "UpdateTeamPluginInstall",
        I: lBd,
        O: uBd,
        kind: se.Unary
      },
      uninstallTeamPlugin: {
        name: "UninstallTeamPlugin",
        I: kqi,
        O: dBd,
        kind: se.Unary
      },
      getEffectiveUserPlugins: {
        name: "GetEffectiveUserPlugins",
        I: Duo,
        O: Luo,
        kind: se.Unary
      },
      resolvePluginsByRef: {
        name: "ResolvePluginsByRef",
        I: Ouo,
        O: wqi,
        kind: se.Unary
      },
      listMarketplaces: {
        name: "ListMarketplaces",
        I: DOn,
        O: hBd,
        kind: se.Unary
      },
      addMarketplace: {
        name: "AddMarketplace",
        I: Fuo,
        O: pBd,
        kind: se.Unary
      },
      getOrCreateDefaultTeamMarketplace: {
        name: "GetOrCreateDefaultTeamMarketplace",
        I: mBd,
        O: gBd,
        kind: se.Unary
      },
      updateMarketplace: {
        name: "UpdateMarketplace",
        I: Buo,
        O: fBd,
        kind: se.Unary
      },
      removeMarketplace: {
        name: "RemoveMarketplace",
        I: Cqi,
        O: vBd,
        kind: se.Unary
      },
      refreshMarketplace: {
        name: "RefreshMarketplace",
        I: Uuo,
        O: _Bd,
        kind: se.Unary
      },
      reindexAndApplyTeamMarketplaceChanges: {
        name: "ReindexAndApplyTeamMarketplaceChanges",
        I: $uo,
        O: bBd,
        kind: se.Unary
      },
      registerMarketplaceAndPlugins: {
        name: "RegisterMarketplaceAndPlugins",
        I: fCt,
        O: yBd,
        kind: se.Unary
      },
      updateTeamMarketplaceConfig: {
        name: "UpdateTeamMarketplaceConfig",
        I: Wuo,
        O: kBd,
        kind: se.Unary
      },
      setTeamMarketplaceRepository: {
        name: "SetTeamMarketplaceRepository",
        I: wBd,
        O: CBd,
        kind: se.Unary
      },
      setMarketplaceOriginDistribution: {
        name: "SetMarketplaceOriginDistribution",
        I: Guo,
        O: TBd,
        kind: se.Unary
      },
      getMarketplaceOriginDistributionStatus: {
        name: "GetMarketplaceOriginDistributionStatus",
        I: juo,
        O: EBd,
        kind: se.Unary
      },
      setTeamMarketplacePluginPolicies: {
        name: "SetTeamMarketplacePluginPolicies",
        I: Vuo,
        O: xBd,
        kind: se.Unary
      },
      completeSharepointOauth: {
        name: "CompleteSharepointOauth",
        I: ABd,
        O: RBd,
        kind: se.Unary
      },
      getTeamSharepointConnector: {
        name: "GetTeamSharepointConnector",
        I: MBd,
        O: DBd,
        kind: se.Unary
      },
      disconnectTeamSharepoint: {
        name: "DisconnectTeamSharepoint",
        I: NBd,
        O: OBd,
        kind: se.Unary
      },
      setTeamSharepointAllowedSites: {
        name: "SetTeamSharepointAllowedSites",
        I: PBd,
        O: LBd,
        kind: se.Unary
      },
      setTeamMarketplacePluginPolicyVariables: {
        name: "SetTeamMarketplacePluginPolicyVariables",
        I: quo,
        O: FBd,
        kind: se.Unary
      },
      linkPluginsToTeamMarketplace: {
        name: "LinkPluginsToTeamMarketplace",
        I: BBd,
        O: UBd,
        kind: se.Unary
      },
      unlinkPluginsFromTeamMarketplace: {
        name: "UnlinkPluginsFromTeamMarketplace",
        I: $Bd,
        O: HBd,
        kind: se.Unary
      },
      previewTeamMarketplaceMcpImpact: {
        name: "PreviewTeamMarketplaceMcpImpact",
        I: zuo,
        O: WBd,
        kind: se.Unary
      },
      getManagedSkills: {
        name: "GetManagedSkills",
        I: Eqi,
        O: zBd,
        kind: se.Unary
      },
      getCursorUserState: {
        name: "GetCursorUserState",
        I: Xuo,
        O: KBd,
        kind: se.Unary
      },
      setJobData: {
        name: "SetJobData",
        I: YBd,
        O: XBd,
        kind: se.Unary
      },
      listFinancialConnections: {
        name: "ListFinancialConnections",
        I: L5d,
        O: O5d,
        kind: se.Unary
      },
      listFinancialAccounts: {
        name: "ListFinancialAccounts",
        I: F5d,
        O: U5d,
        kind: se.Unary
      },
      deleteFinancialConnection: {
        name: "DeleteFinancialConnection",
        I: $5d,
        O: H5d,
        kind: se.Unary
      },
      startFinancialLink: {
        name: "StartFinancialLink",
        I: W5d,
        O: G5d,
        kind: se.Unary
      },
      updateBitbucketServerInstanceOauthApp: {
        name: "UpdateBitbucketServerInstanceOauthApp",
        I: o9d,
        O: l9d,
        kind: se.Unary
      }