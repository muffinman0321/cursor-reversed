const UnlinkPluginsFromTeamMarketplaceRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceRequest", () => [{
      no: 1,
      name: "plugin_ids",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 2,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UnlinkPluginsFromTeamMarketplaceResponse
     */
    const UnlinkPluginsFromTeamMarketplaceResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkPluginsFromTeamMarketplaceResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest
     */
    const PreviewTeamMarketplaceMcpImpactRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest", () => [{
      no: 1,
      name: "marketplace_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */,
      opt: true
    }, {
      no: 3,
      name: "set_policies",
      kind: "message",
      T: PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview,
      oneof: "action"
    }, {
      no: 4,
      name: "remove_marketplace",
      kind: "message",
      T: PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview,
      oneof: "action"
    }]);

    /**
     * Preview the impact of saving this policy set (mirrors
     * SetTeamMarketplacePluginPoliciesRequest). Reuses the existing Policy shape.
     *
     * @generated from message aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview
     */
    const PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.SetPoliciesPreview", () => [{
      no: 1,
      name: "policies",
      kind: "message",
      T: SetTeamMarketplacePluginPoliciesRequest_Policy,
      repeated: true
    }], {
      localName: "PreviewTeamMarketplaceMcpImpactRequest_SetPoliciesPreview"
    });

    /**
     * Preview the impact of removing the entire marketplace.
     *
     * @generated from message aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview
     */
    const PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactRequest.RemoveMarketplacePreview", [], {
      localName: "PreviewTeamMarketplaceMcpImpactRequest_RemoveMarketplacePreview"
    });

    /**
     * @generated from message aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse
     */
    const PreviewTeamMarketplaceMcpImpactResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse", () => [{
      no: 1,
      name: "impacted_plugins",
      kind: "message",
      T: PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin
     */
    const PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.PreviewTeamMarketplaceMcpImpactResponse.ImpactedPlugin", () => [{
      no: 1,
      name: "plugin_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "plugin_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "mcp_server_names",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }], {
      localName: "PreviewTeamMarketplaceMcpImpactResponse_ImpactedPlugin"
    });

    /**
     * Get the pull request URL for a given repo URL and branch name
     *
     * @generated from message aiserver.v1.GetPullRequestForBranchRequest
     */
    const GetPullRequestForBranchRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestForBranchRequest", () => [{
      no: 1,
      name: "repo_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "branch_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "skip_cache",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetPullRequestForBranchResponse
     */
    const GetPullRequestForBranchResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetPullRequestForBranchResponse", () => [{
      no: 1,
      name: "pr_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "pr_urls",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetManagedSkillsRequest
     */
    const GetManagedSkillsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetManagedSkillsRequest", []);

    /**
     * A skill managed and served by the Cursor backend.
     * Aligns with agent.v1.AgentSkill for client-side compatibility.
     *
     * @generated from message aiserver.v1.ManagedSkill
     */
    const ManagedSkill = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ManagedSkill", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "description",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "disable_model_invocation",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 5,
      name: "environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 6,
      name: "disabled_environments",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      repeated: true
    }, {
      no: 7,
      name: "enabled",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 8,
      name: "custom_mode",
      kind: "message",
      T: _agent_v1_agent_pb_js__WEBPACK_IMPORTED_MODULE_13__.CustomModeDescriptor,
      opt: true
    }, {
      no: 9,
      name: "resources",
      kind: "map",
      K: 9 /* ScalarType.STRING */,
      V: {
        kind: "scalar",
        T: 9 /* ScalarType.STRING */
      }
    }]);

    /**
     * @generated from message aiserver.v1.GetManagedSkillsResponse
     */
    const GetManagedSkillsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetManagedSkillsResponse", () => [{
      no: 1,
      name: "skills",
      kind: "message",
      T: ManagedSkill,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetCursorUserStateRequest
     */
    const GetCursorUserStateRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorUserStateRequest", []);

    /**
     * @generated from message aiserver.v1.GetCursorUserStateResponse
     */
    const GetCursorUserStateResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetCursorUserStateResponse", () => [{
      no: 1,
      name: "state",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Struct
    }]);

    /**
     * @generated from message aiserver.v1.SetJobDataRequest
     */
    const SetJobDataRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetJobDataRequest", () => [{
      no: 1,
      name: "job_role",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "use_case",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.SetJobDataResponse
     */
    const SetJobDataResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.SetJobDataResponse", []);

    /**
     * @generated from message aiserver.v1.GetJiraInstallUrlRequest
     */
    const GetJiraInstallUrlRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraInstallUrlRequest", []);

    /**
     * @generated from message aiserver.v1.GetJiraInstallUrlResponse
     */
    const GetJiraInstallUrlResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraInstallUrlResponse", () => [{
      no: 1,
      name: "install_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinkJiraInstallationRequest
     */
    const LinkJiraInstallationRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkJiraInstallationRequest", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 3,
      name: "install_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "setup_code",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinkJiraInstallationResponse
     */
    const LinkJiraInstallationResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkJiraInstallationResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * Deprecated: see GetJiraStatus RPC above.
     *
     * @generated from message aiserver.v1.GetJiraStatusRequest
     * @deprecated
     */
    const GetJiraStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * Deprecated: see GetJiraStatus RPC above.
     *
     * @generated from message aiserver.v1.GetJiraStatusResponse
     * @deprecated
     */
    const GetJiraStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "site_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * One row per Atlassian Jira installation linked to a Cursor team.
     * Returned by ListJiraInstallations. `linked_user_count` counts the rows
     * in `jira_to_cursor_user_mapping` scoped to this installation's cloudId.
     * `active_task_count` counts non-terminal rows in `jira_agent_task`
     * scoped to (teamId, cloudId, product).
     *
     * @generated from message aiserver.v1.JiraInstallation
     */
    const JiraInstallation = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JiraInstallation", () => [{
      no: 1,
      name: "installation_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "site_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "linked_user_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 6,
      name: "active_task_count",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListJiraInstallationsRequest
     */
    const ListJiraInstallationsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListJiraInstallationsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.ListJiraInstallationsResponse
     */
    const ListJiraInstallationsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListJiraInstallationsResponse", () => [{
      no: 1,
      name: "installations",
      kind: "message",
      T: JiraInstallation,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.GetBitbucketForgeStatusRequest
     */
    const GetBitbucketForgeStatusRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBitbucketForgeStatusRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetBitbucketForgeStatusResponse
     */
    const GetBitbucketForgeStatusResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetBitbucketForgeStatusResponse", () => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "workspace_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 3,
      name: "base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 4,
      name: "workspace_settings_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectJiraRequest
     */
    const DisconnectJiraRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectJiraRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectJiraResponse
     */
    const DisconnectJiraResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectJiraResponse", []);

    /**
     * @generated from message aiserver.v1.DisconnectBitbucketForgeRequest
     */
    const DisconnectBitbucketForgeRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectBitbucketForgeRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.DisconnectBitbucketForgeResponse
     */
    const DisconnectBitbucketForgeResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DisconnectBitbucketForgeResponse", []);

    /**
     * @generated from message aiserver.v1.JiraProject
     */
    const JiraProject = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JiraProject", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "key",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetJiraProjectsRequest
     */
    const GetJiraProjectsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraProjectsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetJiraProjectsResponse
     */
    const GetJiraProjectsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraProjectsResponse", () => [{
      no: 1,
      name: "projects",
      kind: "message",
      T: JiraProject,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * Team-level Jira auth settings. `require_user_auth` also gates open-chat /
     * side-chat invocations that carry no work-item project id.
     *
     * @generated from message aiserver.v1.GetJiraTeamSettingsRequest
     */
    const GetJiraTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.GetJiraTeamSettingsResponse
     */
    const GetJiraTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraTeamSettingsResponse", () => [{
      no: 1,
      name: "require_user_auth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateJiraTeamSettingsRequest
     */
    const UpdateJiraTeamSettingsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "require_user_auth",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */,
      opt: true
    }, {
      no: 7,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.UpdateJiraTeamSettingsResponse
     */
    const UpdateJiraTeamSettingsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateJiraTeamSettingsResponse", []);

    /**
     * Deprecated: Jira-specific routing rules are not used by the Jira Cloud
     * Agent router. Server stubs throw `FailedPrecondition`. Use the shared
     * Cloud Agents / Slack repo-routing-rule APIs instead.
     *
     * @generated from message aiserver.v1.JiraRoutingRule
     */
    const JiraRoutingRule = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JiraRoutingRule", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "rule_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.GetJiraRoutingRulesRequest
     */
    const GetJiraRoutingRulesRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraRoutingRulesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }]);

    /**
     * @generated from message aiserver.v1.GetJiraRoutingRulesResponse
     */
    const GetJiraRoutingRulesResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.GetJiraRoutingRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: JiraRoutingRule,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.CreateJiraRoutingRuleRequest
     */
    const CreateJiraRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "rule_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.CreateJiraRoutingRuleResponse
     */
    const CreateJiraRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.CreateJiraRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: JiraRoutingRule
    }]);

    /**
     * @generated from message aiserver.v1.UpdateJiraRoutingRuleRequest
     */
    const UpdateJiraRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }, {
      no: 3,
      name: "repo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "rule_text",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UpdateJiraRoutingRuleResponse
     */
    const UpdateJiraRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UpdateJiraRoutingRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: JiraRoutingRule
    }]);

    /**
     * @generated from message aiserver.v1.DeleteJiraRoutingRuleRequest
     */
    const DeleteJiraRoutingRuleRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5 /* ScalarType.INT32 */
    }, {
      no: 2,
      name: "rule_id",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteJiraRoutingRuleResponse
     */
    const DeleteJiraRoutingRuleResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteJiraRoutingRuleResponse", []);

    /**
     * Proof-of-possession link request. `link_token` is an HS256 JWT minted by
     * the Forge app's `getLinkAccountUrl` resolver with the current Atlassian
     * user's `cloud_id` / `account_id` / `product`; the backend verifies the
     * signature + expiry and derives the trusted Jira identity from its
     * claims. `cloud_id` / `jira_account_id` are retained on the wire for
     * UI display purposes only — they are ignored by the backend, which
     * always uses the values baked into the signed token.
     *
     * @generated from message aiserver.v1.LinkJiraUserRequest
     */
    const LinkJiraUserRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkJiraUserRequest", () => [{
      no: 1,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "jira_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "link_token",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.LinkJiraUserResponse
     */
    const LinkJiraUserResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.LinkJiraUserResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListJiraUserLinksRequest
     */
    const ListJiraUserLinksRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListJiraUserLinksRequest", []);

    /**
     * @generated from message aiserver.v1.ListJiraUserLinksResponse
     */
    const ListJiraUserLinksResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListJiraUserLinksResponse", () => [{
      no: 1,
      name: "links",
      kind: "message",
      T: JiraUserLink,
      repeated: true
    }]);

    /**
     * One row per Jira-account-to-Cursor-user mapping for the current user.
     * `site_name` and `base_url` are hydrated from the matching
     * `atlassian_installation` row so the UI can render the site the link
     * belongs to without a second round-trip.
     *
     * @generated from message aiserver.v1.JiraUserLink
     */
    const JiraUserLink = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.JiraUserLink", () => [{
      no: 1,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "jira_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "site_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "base_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "linked_at_ms",
      kind: "scalar",
      T: 3 /* ScalarType.INT64 */
    }]);

    /**
     * @generated from message aiserver.v1.UnlinkJiraUserRequest
     */
    const UnlinkJiraUserRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkJiraUserRequest", () => [{
      no: 1,
      name: "cloud_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "jira_account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.UnlinkJiraUserResponse
     */
    const UnlinkJiraUserResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.UnlinkJiraUserResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListFinancialConnectionsRequest
     */
    const ListFinancialConnectionsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFinancialConnectionsRequest", []);

    /**
     * One linked bank / brokerage institution. Field names match the xAI
     * ConnectorFinance FinancialConnectionInfo the dashboard proxies.
     *
     * @generated from message aiserver.v1.FinancialConnection
     */
    const FinancialConnection = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinancialConnection", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "provider",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "provider_connection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 5,
      name: "created_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 6,
      name: "updated_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp
    }, {
      no: 7,
      name: "has_synced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }, {
      no: 8,
      name: "institution_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "institution_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "institution_logo",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "institution_primary_color",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "institution_icon_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListFinancialConnectionsResponse
     */
    const ListFinancialConnectionsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFinancialConnectionsResponse", () => [{
      no: 1,
      name: "connections",
      kind: "message",
      T: FinancialConnection,
      repeated: true
    }, {
      no: 2,
      name: "pending_link_sessions",
      kind: "scalar",
      T: 13 /* ScalarType.UINT32 */
    }, {
      no: 3,
      name: "connect_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.ListFinancialAccountsRequest
     */
    const ListFinancialAccountsRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFinancialAccountsRequest", []);

    /**
     * One cash / investment / liability account under a financial connection.
     *
     * @generated from message aiserver.v1.FinancialAccount
     */
    const FinancialAccount = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.FinancialAccount", () => [{
      no: 1,
      name: "account_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "connection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 3,
      name: "account_class",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 5,
      name: "official_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 6,
      name: "mask",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 7,
      name: "type",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 8,
      name: "subtype",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 9,
      name: "current_balance",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 10,
      name: "available_balance",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 11,
      name: "currency",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 12,
      name: "institution_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 13,
      name: "institution_name",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */,
      opt: true
    }, {
      no: 14,
      name: "connection_status",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 15,
      name: "has_synced",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.ListFinancialAccountsResponse
     */
    const ListFinancialAccountsResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.ListFinancialAccountsResponse", () => [{
      no: 1,
      name: "accounts",
      kind: "message",
      T: FinancialAccount,
      repeated: true
    }]);

    /**
     * @generated from message aiserver.v1.DeleteFinancialConnectionRequest
     */
    const DeleteFinancialConnectionRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteFinancialConnectionRequest", () => [{
      no: 1,
      name: "connection_id",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);

    /**
     * @generated from message aiserver.v1.DeleteFinancialConnectionResponse
     */
    const DeleteFinancialConnectionResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.DeleteFinancialConnectionResponse", []);

    /**
     * @generated from message aiserver.v1.StartFinancialLinkRequest
     */
    const StartFinancialLinkRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartFinancialLinkRequest", () => [{
      no: 1,
      name: "return_to",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "repair_linked_bank",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartFinancialLinkResponse
     */
    const StartFinancialLinkResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartFinancialLinkResponse", () => [{
      no: 1,
      name: "hosted_link_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "expires_at",
      kind: "message",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.Timestamp,
      opt: true
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifiedCheckoutRequest
     */
    const StartUnifiedCheckoutRequest = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifiedCheckoutRequest", () => [{
      no: 1,
      name: "tier",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }, {
      no: 2,
      name: "yearly",
      kind: "scalar",
      T: 8 /* ScalarType.BOOL */
    }]);

    /**
     * @generated from message aiserver.v1.StartUnifiedCheckoutResponse
     */
    const StartUnifiedCheckoutResponse = /*@__PURE__*/_external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.makeMessageType("aiserver.v1.StartUnifiedCheckoutResponse", () => [{
      no: 1,
      name: "outcome",
      kind: "enum",
      T: _external_bufbuild_protobuf_js__WEBPACK_IMPORTED_MODULE_0__.proto3.getEnumType(StartUnifiedCheckoutResponse_Outcome)
    }, {
      no: 2,
      name: "checkout_url",
      kind: "scalar",
      T: 9 /* ScalarType.STRING */
    }]);