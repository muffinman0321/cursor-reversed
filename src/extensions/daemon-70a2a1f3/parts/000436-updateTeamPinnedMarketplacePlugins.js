updateTeamPinnedMarketplacePlugins: {
          name: "UpdateTeamPinnedMarketplacePlugins",
          I: UpdateTeamPinnedMarketplacePluginsRequest,
          O: UpdateTeamPinnedMarketplacePluginsResponse,
          kind: MethodKind.Unary
        },
        installTeamPlugin: {
          name: "InstallTeamPlugin",
          I: InstallTeamPluginRequest,
          O: InstallTeamPluginResponse,
          kind: MethodKind.Unary
        },
        updateTeamPluginInstall: {
          name: "UpdateTeamPluginInstall",
          I: UpdateTeamPluginInstallRequest,
          O: UpdateTeamPluginInstallResponse,
          kind: MethodKind.Unary
        },
        uninstallTeamPlugin: {
          name: "UninstallTeamPlugin",
          I: UninstallTeamPluginRequest,
          O: UninstallTeamPluginResponse,
          kind: MethodKind.Unary
        },
        getEffectiveUserPlugins: {
          name: "GetEffectiveUserPlugins",
          I: GetEffectiveUserPluginsRequest,
          O: GetEffectiveUserPluginsResponse,
          kind: MethodKind.Unary
        },
        resolvePluginsByRef: {
          name: "ResolvePluginsByRef",
          I: ResolvePluginsByRefRequest,
          O: ResolvePluginsByRefResponse,
          kind: MethodKind.Unary
        },
        listMarketplaces: {
          name: "ListMarketplaces",
          I: ListMarketplacesRequest,
          O: ListMarketplacesResponse,
          kind: MethodKind.Unary
        },
        addMarketplace: {
          name: "AddMarketplace",
          I: AddMarketplaceRequest,
          O: AddMarketplaceResponse,
          kind: MethodKind.Unary
        },
        getOrCreateDefaultTeamMarketplace: {
          name: "GetOrCreateDefaultTeamMarketplace",
          I: GetOrCreateDefaultTeamMarketplaceRequest,
          O: GetOrCreateDefaultTeamMarketplaceResponse,
          kind: MethodKind.Unary
        },
        updateMarketplace: {
          name: "UpdateMarketplace",
          I: UpdateMarketplaceRequest,
          O: UpdateMarketplaceResponse,
          kind: MethodKind.Unary
        },
        removeMarketplace: {
          name: "RemoveMarketplace",
          I: RemoveMarketplaceRequest,
          O: RemoveMarketplaceResponse,
          kind: MethodKind.Unary
        },
        refreshMarketplace: {
          name: "RefreshMarketplace",
          I: RefreshMarketplaceRequest,
          O: RefreshMarketplaceResponse,
          kind: MethodKind.Unary
        },
        reindexAndApplyTeamMarketplaceChanges: {
          name: "ReindexAndApplyTeamMarketplaceChanges",
          I: ReindexAndApplyTeamMarketplaceChangesRequest,
          O: ReindexAndApplyTeamMarketplaceChangesResponse,
          kind: MethodKind.Unary
        },
        registerMarketplaceAndPlugins: {
          name: "RegisterMarketplaceAndPlugins",
          I: RegisterMarketplaceAndPluginsRequest,
          O: RegisterMarketplaceAndPluginsResponse,
          kind: MethodKind.Unary
        },
        updateTeamMarketplaceConfig: {
          name: "UpdateTeamMarketplaceConfig",
          I: UpdateTeamMarketplaceConfigRequest,
          O: UpdateTeamMarketplaceConfigResponse,
          kind: MethodKind.Unary
        },
        setTeamMarketplaceRepository: {
          name: "SetTeamMarketplaceRepository",
          I: SetTeamMarketplaceRepositoryRequest,
          O: SetTeamMarketplaceRepositoryResponse,
          kind: MethodKind.Unary
        },
        setMarketplaceOriginDistribution: {
          name: "SetMarketplaceOriginDistribution",
          I: SetMarketplaceOriginDistributionRequest,
          O: SetMarketplaceOriginDistributionResponse,
          kind: MethodKind.Unary
        },
        getMarketplaceOriginDistributionStatus: {
          name: "GetMarketplaceOriginDistributionStatus",
          I: GetMarketplaceOriginDistributionStatusRequest,
          O: GetMarketplaceOriginDistributionStatusResponse,
          kind: MethodKind.Unary
        },
        setTeamMarketplacePluginPolicies: {
          name: "SetTeamMarketplacePluginPolicies",
          I: SetTeamMarketplacePluginPoliciesRequest,
          O: SetTeamMarketplacePluginPoliciesResponse,
          kind: MethodKind.Unary
        },
        completeSharepointOauth: {
          name: "CompleteSharepointOauth",
          I: CompleteSharepointOauthRequest,
          O: CompleteSharepointOauthResponse,
          kind: MethodKind.Unary
        },
        getTeamSharepointConnector: {
          name: "GetTeamSharepointConnector",
          I: GetTeamSharepointConnectorRequest,
          O: GetTeamSharepointConnectorResponse,
          kind: MethodKind.Unary
        },
        disconnectTeamSharepoint: {
          name: "DisconnectTeamSharepoint",
          I: DisconnectTeamSharepointRequest,
          O: DisconnectTeamSharepointResponse,
          kind: MethodKind.Unary
        },
        setTeamSharepointAllowedSites: {
          name: "SetTeamSharepointAllowedSites",
          I: SetTeamSharepointAllowedSitesRequest,
          O: SetTeamSharepointAllowedSitesResponse,
          kind: MethodKind.Unary
        },
        setTeamMarketplacePluginPolicyVariables: {
          name: "SetTeamMarketplacePluginPolicyVariables",
          I: SetTeamMarketplacePluginPolicyVariablesRequest,
          O: SetTeamMarketplacePluginPolicyVariablesResponse,
          kind: MethodKind.Unary
        },
        linkPluginsToTeamMarketplace: {
          name: "LinkPluginsToTeamMarketplace",
          I: LinkPluginsToTeamMarketplaceRequest,
          O: LinkPluginsToTeamMarketplaceResponse,
          kind: MethodKind.Unary
        },
        unlinkPluginsFromTeamMarketplace: {
          name: "UnlinkPluginsFromTeamMarketplace",
          I: UnlinkPluginsFromTeamMarketplaceRequest,
          O: UnlinkPluginsFromTeamMarketplaceResponse,
          kind: MethodKind.Unary
        },
        previewTeamMarketplaceMcpImpact: {
          name: "PreviewTeamMarketplaceMcpImpact",
          I: PreviewTeamMarketplaceMcpImpactRequest,
          O: PreviewTeamMarketplaceMcpImpactResponse,
          kind: MethodKind.Unary
        },
        getManagedSkills: {
          name: "GetManagedSkills",
          I: GetManagedSkillsRequest,
          O: GetManagedSkillsResponse,
          kind: MethodKind.Unary
        },
        getCursorUserState: {
          name: "GetCursorUserState",
          I: GetCursorUserStateRequest,
          O: GetCursorUserStateResponse,
          kind: MethodKind.Unary
        },
        setJobData: {
          name: "SetJobData",
          I: SetJobDataRequest,
          O: SetJobDataResponse,
          kind: MethodKind.Unary
        },
        listFinancialConnections: {
          name: "ListFinancialConnections",
          I: ListFinancialConnectionsRequest,
          O: ListFinancialConnectionsResponse,
          kind: MethodKind.Unary
        },
        listFinancialAccounts: {
          name: "ListFinancialAccounts",
          I: ListFinancialAccountsRequest,
          O: ListFinancialAccountsResponse,
          kind: MethodKind.Unary
        },
        deleteFinancialConnection: {
          name: "DeleteFinancialConnection",
          I: DeleteFinancialConnectionRequest,
          O: DeleteFinancialConnectionResponse,
          kind: MethodKind.Unary
        },
        startFinancialLink: {
          name: "StartFinancialLink",
          I: StartFinancialLinkRequest,
          O: StartFinancialLinkResponse,
          kind: MethodKind.Unary
        },
        updateBitbucketServerInstanceOauthApp: {
          name: "UpdateBitbucketServerInstanceOauthApp",
          I: UpdateBitbucketServerInstanceOauthAppRequest,
          O: UpdateBitbucketServerInstanceOauthAppResponse,
          kind: MethodKind.Unary
        }