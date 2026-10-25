listSlackConversations: {
        name: "ListSlackConversations",
        I: _za,
        O: NDm,
        kind: Se.Unary
      },
      listMicrosoftTeamsChannels: {
        name: "ListMicrosoftTeamsChannels",
        I: hJr,
        O: LDm,
        kind: Se.Unary
      },
      getSlackConversationsByIds: {
        name: "GetSlackConversationsByIds",
        I: pJr,
        O: FDm,
        kind: Se.Unary
      },
      logSlackbotAuthConversionFunnel: {
        name: "LogSlackbotAuthConversionFunnel",
        I: gAm,
        O: vAm,
        kind: Se.Unary
      },
      logClickedConnectSlack: {
        name: "LogClickedConnectSlack",
        I: _Am,
        O: yAm,
        kind: Se.Unary
      },
      checkUserApiKeyAccess: {
        name: "CheckUserApiKeyAccess",
        I: SAm,
        O: kAm,
        kind: Se.Unary
      },
      isAllowedFreeTrialUsage: {
        name: "IsAllowedFreeTrialUsage",
        I: wAm,
        O: CAm,
        kind: Se.Unary
      },
      isNextSetupRunFree: {
        name: "IsNextSetupRunFree",
        I: TAm,
        O: EAm,
        kind: Se.Unary
      },
      completedLinkSlackAccount: {
        name: "CompletedLinkSlackAccount",
        I: ARm,
        O: RRm,
        kind: Se.Unary
      },
      notifyBugbotTeamAdmins: {
        name: "NotifyBugbotTeamAdmins",
        I: TRm,
        O: ERm,
        kind: Se.Unary
      },
      getAdminNotificationStatus: {
        name: "GetAdminNotificationStatus",
        I: IRm,
        O: xRm,
        kind: Se.Unary
      },
      optOutNewPricing: {
        name: "OptOutNewPricing",
        I: PRm,
        O: MRm,
        kind: Se.Unary
      },
      submitFeedback: {
        name: "SubmitFeedback",
        I: Yqa,
        O: Xqa,
        kind: Se.Unary
      },
      submitFeedbackAnon: {
        name: "SubmitFeedbackAnon",
        I: Yqa,
        O: Xqa,
        kind: Se.Unary
      },
      submitRepositoryProtectionClaim: {
        name: "SubmitRepositoryProtectionClaim",
        I: LRm,
        O: ORm,
        kind: Se.Unary
      },
      activateRepositoryProtectionInvite: {
        name: "ActivateRepositoryProtectionInvite",
        I: FRm,
        O: BRm,
        kind: Se.Unary
      },
      getActiveOffboardingBanner: {
        name: "GetActiveOffboardingBanner",
        I: q2m,
        O: z2m,
        kind: Se.Unary
      },
      clientAction: {
        name: "ClientAction",
        I: Qqa,
        O: K2m,
        kind: Se.Unary
      },
      listUsageAlerts: {
        name: "ListUsageAlerts",
        I: wDm,
        O: CDm,
        kind: Se.Unary
      },
      createUsageAlerts: {
        name: "CreateUsageAlerts",
        I: TDm,
        O: EDm,
        kind: Se.Unary
      },
      deleteUsageAlerts: {
        name: "DeleteUsageAlerts",
        I: IDm,
        O: xDm,
        kind: Se.Unary
      },
      updateUsageAlerts: {
        name: "UpdateUsageAlerts",
        I: ADm,
        O: RDm,
        kind: Se.Unary
      },
      requestIndividualLimitsOptOut: {
        name: "RequestIndividualLimitsOptOut",
        I: PDm,
        O: MDm,
        kind: Se.Unary
      },
      listMarketplacePlugins: {
        name: "ListMarketplacePlugins",
        I: VCt,
        O: HDm,
        kind: Se.Unary
      },
      listPublisherPublicPlugins: {
        name: "ListPublisherPublicPlugins",
        I: WDm,
        O: GDm,
        kind: Se.Unary
      },
      getUserProfile: {
        name: "GetUserProfile",
        I: yJr,
        O: ZDm,
        kind: Se.Unary
      },
      updateUserProfile: {
        name: "UpdateUserProfile",
        I: Sza,
        O: JDm,
        kind: Se.Unary
      },
      claimUserProfileHandle: {
        name: "ClaimUserProfileHandle",
        I: e3m,
        O: t3m,
        kind: Se.Unary
      },
      getPublicProfileByHandle: {
        name: "GetPublicProfileByHandle",
        I: n3m,
        O: i3m,
        kind: Se.Unary
      },
      getViewableProfileByHandle: {
        name: "GetViewableProfileByHandle",
        I: r3m,
        O: s3m,
        kind: Se.Unary
      },
      getTeamMemberProfileByHandle: {
        name: "GetTeamMemberProfileByHandle",
        I: o3m,
        O: a3m,
        kind: Se.Unary
      },
      getPlugin: {
        name: "GetPlugin",
        I: kza,
        O: l3m,
        kind: Se.Unary
      },
      createPlugin: {
        name: "CreatePlugin",
        I: wza,
        O: d3m,
        kind: Se.Unary
      },
      updatePluginMcpConfig: {
        name: "UpdatePluginMcpConfig",
        I: Cza,
        O: h3m,
        kind: Se.Unary
      },
      publishPlugin: {
        name: "PublishPlugin",
        I: SJr,
        O: p3m,
        kind: Se.Unary
      },
      unpublishPlugin: {
        name: "UnpublishPlugin",
        I: Tza,
        O: m3m,
        kind: Se.Unary
      },
      parseGitHubRepoForPlugins: {
        name: "ParseGitHubRepoForPlugins",
        I: kJr,
        O: wJr,
        kind: Se.Unary
      },
      parsePluginPublisherRepoInternal: {
        name: "ParsePluginPublisherRepoInternal",
        I: g3m,
        O: v3m,
        kind: Se.Unary
      },
      previewReindexPluginRepoInternal: {
        name: "PreviewReindexPluginRepoInternal",
        I: y3m,
        O: b3m,
        kind: Se.Unary
      },
      applyReindexPluginRepoInternal: {
        name: "ApplyReindexPluginRepoInternal",
        I: S3m,
        O: k3m,
        kind: Se.Unary
      },
      previewMigrateReindexPluginRepoInternal: {
        name: "PreviewMigrateReindexPluginRepoInternal",
        I: I3m,
        O: x3m,
        kind: Se.Unary
      },
      applyMigrateReindexPluginRepoInternal: {
        name: "ApplyMigrateReindexPluginRepoInternal",
        I: A3m,
        O: R3m,
        kind: Se.Unary
      },
      updateTeamMarketplaceOriginDistributionInternal: {
        name: "UpdateTeamMarketplaceOriginDistributionInternal",
        I: w3m,
        O: C3m,
        kind: Se.Unary
      },
      getXaiEmailEligibilityInternal: {
        name: "GetXaiEmailEligibilityInternal",
        I: T3m,
        O: E3m,
        kind: Se.Unary
      },
      createSupportImpersonationSessionInternal: {
        name: "CreateSupportImpersonationSessionInternal",
        I: P3m,
        O: M3m,
        kind: Se.Unary
      },
      removeOrganizationMemberInternal: {
        name: "RemoveOrganizationMemberInternal",
        I: D3m,
        O: N3m,
        kind: Se.Unary
      },
      submitPluginForApproval: {
        name: "SubmitPluginForApproval",
        I: L3m,
        O: O3m,
        kind: Se.Unary
      },
      approvePlugin: {
        name: "ApprovePlugin",
        I: F3m,
        O: B3m,
        kind: Se.Unary
      },
      rejectPlugin: {
        name: "RejectPlugin",
        I: U3m,
        O: j3m,
        kind: Se.Unary
      },
      listUserPluginInstalls: {
        name: "ListUserPluginInstalls",
        I: CJr,
        O: $3m,
        kind: Se.Unary
      },
      installUserPlugin: {
        name: "InstallUserPlugin",
        I: Uot,
        O: H3m,
        kind: Se.Unary
      },
      updateUserPluginInstall: {
        name: "UpdateUserPluginInstall",
        I: xza,
        O: W3m,
        kind: Se.Unary
      },
      uninstallUserPlugin: {
        name: "UninstallUserPlugin",
        I: TJr,
        O: G3m,
        kind: Se.Unary
      },
      getTeamPluginPopularity: {
        name: "GetTeamPluginPopularity",
        I: Aza,
        O: z3m,
        kind: Se.Unary
      },
      getTeamPluginPrimitiveUsage: {
        name: "GetTeamPluginPrimitiveUsage",
        I: Rza,
        O: K3m,
        kind: Se.Unary
      },
      listTeamAvailableMarketplacePlugins: {
        name: "ListTeamAvailableMarketplacePlugins",
        I: Y3m,
        O: X3m,
        kind: Se.Unary
      },
      getTeamPinnedMarketplacePlugins: {
        name: "GetTeamPinnedMarketplacePlugins",
        I: Pza,
        O: Q3m,
        kind: Se.Unary
      },
      updateTeamPinnedMarketplacePlugins: {
        name: "UpdateTeamPinnedMarketplacePlugins",
        I: Z3m,
        O: J3m,
        kind: Se.Unary
      },
      installTeamPlugin: {
        name: "InstallTeamPlugin",
        I: vIn,
        O: eNm,
        kind: Se.Unary
      },
      updateTeamPluginInstall: {
        name: "UpdateTeamPluginInstall",
        I: tNm,
        O: nNm,
        kind: Se.Unary
      },
      uninstallTeamPlugin: {
        name: "UninstallTeamPlugin",
        I: EJr,
        O: iNm,
        kind: Se.Unary
      },
      getEffectiveUserPlugins: {
        name: "GetEffectiveUserPlugins",
        I: Dza,
        O: Lza,
        kind: Se.Unary
      },
      resolvePluginsByRef: {
        name: "ResolvePluginsByRef",
        I: Fza,
        O: IJr,
        kind: Se.Unary
      },
      listMarketplaces: {
        name: "ListMarketplaces",
        I: Qwi,
        O: rNm,
        kind: Se.Unary
      },
      addMarketplace: {
        name: "AddMarketplace",
        I: Bza,
        O: sNm,
        kind: Se.Unary
      },
      getOrCreateDefaultTeamMarketplace: {
        name: "GetOrCreateDefaultTeamMarketplace",
        I: oNm,
        O: aNm,
        kind: Se.Unary
      },
      updateMarketplace: {
        name: "UpdateMarketplace",
        I: Uza,
        O: lNm,
        kind: Se.Unary
      },
      removeMarketplace: {
        name: "RemoveMarketplace",
        I: xJr,
        O: cNm,
        kind: Se.Unary
      },
      refreshMarketplace: {
        name: "RefreshMarketplace",
        I: jza,
        O: uNm,
        kind: Se.Unary
      },
      reindexAndApplyTeamMarketplaceChanges: {
        name: "ReindexAndApplyTeamMarketplaceChanges",
        I: $za,
        O: dNm,
        kind: Se.Unary
      },
      registerMarketplaceAndPlugins: {
        name: "RegisterMarketplaceAndPlugins",
        I: Xqt,
        O: hNm,
        kind: Se.Unary
      },
      updateTeamMarketplaceConfig: {
        name: "UpdateTeamMarketplaceConfig",
        I: Wza,
        O: mNm,
        kind: Se.Unary
      },
      setTeamMarketplaceRepository: {
        name: "SetTeamMarketplaceRepository",
        I: fNm,
        O: gNm,
        kind: Se.Unary
      },
      setMarketplaceOriginDistribution: {
        name: "SetMarketplaceOriginDistribution",
        I: Gza,
        O: vNm,
        kind: Se.Unary
      },
      getMarketplaceOriginDistributionStatus: {
        name: "GetMarketplaceOriginDistributionStatus",
        I: qza,
        O: _Nm,
        kind: Se.Unary
      },
      setTeamMarketplacePluginPolicies: {
        name: "SetTeamMarketplacePluginPolicies",
        I: zza,
        O: yNm,
        kind: Se.Unary
      },
      completeSharepointOauth: {
        name: "CompleteSharepointOauth",
        I: SNm,
        O: kNm,
        kind: Se.Unary
      },
      getTeamSharepointConnector: {
        name: "GetTeamSharepointConnector",
        I: wNm,
        O: CNm,
        kind: Se.Unary
      },
      disconnectTeamSharepoint: {
        name: "DisconnectTeamSharepoint",
        I: INm,
        O: xNm,
        kind: Se.Unary
      },
      setTeamSharepointAllowedSites: {
        name: "SetTeamSharepointAllowedSites",
        I: TNm,
        O: ENm,
        kind: Se.Unary
      },
      setTeamMarketplacePluginPolicyVariables: {
        name: "SetTeamMarketplacePluginPolicyVariables",
        I: Vza,
        O: ANm,
        kind: Se.Unary
      },
      linkPluginsToTeamMarketplace: {
        name: "LinkPluginsToTeamMarketplace",
        I: RNm,
        O: PNm,
        kind: Se.Unary
      },
      unlinkPluginsFromTeamMarketplace: {
        name: "UnlinkPluginsFromTeamMarketplace",
        I: MNm,
        O: DNm,
        kind: Se.Unary
      },
      previewTeamMarketplaceMcpImpact: {
        name: "PreviewTeamMarketplaceMcpImpact",
        I: Kza,
        O: NNm,
        kind: Se.Unary
      },
      getManagedSkills: {
        name: "GetManagedSkills",
        I: RJr,
        O: UNm,
        kind: Se.Unary
      },
      getCursorUserState: {
        name: "GetCursorUserState",
        I: Qza,
        O: jNm,
        kind: Se.Unary
      },
      setJobData: {
        name: "SetJobData",
        I: Zza,
        O: $Nm,
        kind: Se.Unary
      },
      listFinancialConnections: {
        name: "ListFinancialConnections",
        I: TLm,
        O: ILm,
        kind: Se.Unary
      },
      listFinancialAccounts: {
        name: "ListFinancialAccounts",
        I: xLm,
        O: RLm,
        kind: Se.Unary
      },
      deleteFinancialConnection: {
        name: "DeleteFinancialConnection",
        I: PLm,
        O: MLm,
        kind: Se.Unary
      },
      startFinancialLink: {
        name: "StartFinancialLink",
        I: DLm,
        O: NLm,
        kind: Se.Unary
      },
      updateBitbucketServerInstanceOauthApp: {
        name: "UpdateBitbucketServerInstanceOauthApp",
        I: QLm,
        O: eOm,
        kind: Se.Unary
      }