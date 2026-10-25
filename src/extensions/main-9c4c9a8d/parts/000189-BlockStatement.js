{
    /* @cursor-reversed:include "000190-ExpressionStatement.js" */
    /* harmony export */
    /* @cursor-reversed:include "000191-ExpressionStatement.js" */
    /* harmony import */
    /* @cursor-reversed:include "000203-VariableDeclaration.js" */

    /**
     * Tri-state opinion a GROUP owner holds on a boolean Grok Bot capability.
     * UNSPECIFIED means "leave the stored value alone" on write and never appears
     * on read; INHERIT is the stored "no opinion" (the group contributes nothing
     * to the fold); ON / OFF are explicit votes. Distinct from `optional bool`,
     * which cannot express clearing an opinion back to INHERIT.
     *
     * @generated from enum aiserver.v1.GrokBotGroupTriState
     */
    /* @cursor-reversed:include "000204-VariableDeclaration.js" */

    /**
     * @generated from enum aiserver.v1.SandboxReadBoundaryMode
     */
    /* @cursor-reversed:include "000205-VariableDeclaration.js" */

    /**
     * @generated from enum aiserver.v1.GroupMemberChangeType
     */
    /* @cursor-reversed:include "000206-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.PrepareGithubConnectFlowRequest
     */
    /* @cursor-reversed:include "000207-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.AccountCollapseRunSource
     */
    /* @cursor-reversed:include "000208-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.CompleteCollapseSourceProofResponse
     */
    /* @cursor-reversed:include "000209-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.ListOrganizationIdentityProvidersRequest
     */
    /* @cursor-reversed:include "000210-VariableDeclaration.js" */

    /**
     * One requirement an organization fails for migrating into Grok.
     *
     * @generated from message aiserver.v1.EnterpriseGrokMigrationIssue
     */
    /* @cursor-reversed:include "000211-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetOrganizationGroupSmartAutoSettingsResponse
     */
    /* @cursor-reversed:include "000212-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.ImportTeamGroupMcpAllowlistRequest
     */
    /* @cursor-reversed:include "000213-VariableDeclaration.js" */

    /**
     * Discriminated selector for the owner of a background-composer secret.
     * Exactly one variant should be set. `user` / `team` are bool discriminators
     * (value ignored); `environment_id` carries the env publicId.
     *
     * @generated from message aiserver.v1.BackgroundComposerSecretOwner
     */
    /* @cursor-reversed:include "000214-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.PreviewTeamMcpToolsResponse
     */
    /* @cursor-reversed:include "000215-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.CheckHttpMcpStatusResponse.ServerStatus
     */
    /* @cursor-reversed:include "000216-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.SetOrgTeamBudgetRequest
     */
    /* @cursor-reversed:include "000217-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetSlackInstallUrlRequest
     */
    /* @cursor-reversed:include "000218-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GrokAdminFeatureControls
     */
    /* @cursor-reversed:include "000219-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.CreateXaiManagementApiKeyResponse
     */
    /* @cursor-reversed:include "000220-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateRoleRequest
     */
    /* @cursor-reversed:include "000221-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.DeleteProtectedGitScopeRequest
     */
    /* @cursor-reversed:include "000222-VariableDeclaration.js" */

    /**
     * A single pinned parameter value (`{ id, value }`) for a model. Kept nested
     * here (rather than promoted to a top-level message) to preserve wire
     * compatibility on `parameters` below — Buf's breaking-change check flags a
     * field type rename even though it is binary/JSON safe. Reused by
     * `ModelAllowlistModelEntry.default_parameter_values`.
     *
     * @generated from message aiserver.v1.TeamAdminModelRef.ModelParameterValue
     */
    /* @cursor-reversed:include "000223-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateTeamLlmGatewayModelDiscoveryResponse
     */
    /* @cursor-reversed:include "000224-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateTeamDefaultMemberBillingTierResponse
     */
    /* @cursor-reversed:include "000225-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.DailyMetrics
     */
    /* @cursor-reversed:include "000226-VariableDeclaration.js" */

    /**
     * One path that restores Sand usage once the caller's allowance or trial is
     * finished. Server-owned and deliberately generic: the CTA is the shared
     * `aiserver.v1.ErrorButton` primitive (label + url / dashboardAction /
     * upgrade ... action variants, the same contract as
     * UsageLimitPolicyStatus.primary_button), so a new upgrade flow is a new
     * button from the server, never a schema or client change. In today's plan
     * matrix the server emits: the SuperGrok Heavy account link and the Ultra
     * checkout for individual plans (the general plan ladder's next_upgrade in
     * GetPlanInfoResponse deliberately does not apply here — Ultra is the only
     * individual plan with a standalone Sand allowance), and the SuperGrok
     * Heavy link plus the premium-seat upgrade or admin request for standard
     * seats on tiered self-serve teams.
     *
     * @generated from message aiserver.v1.SandUpgradeRecommendation
     */
    /* @cursor-reversed:include "000227-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetCursorReviewEntitlementResponse
     */
    /* @cursor-reversed:include "000228-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetTeamSpendResponse.TeamMemberSpend
     */
    /* @cursor-reversed:include "000229-VariableDeclaration.js" */

    /**
     * Lightweight check for whether the user has a connected SCM account.
     * Returns only a boolean — no installations, repos, or settings.
     * Used by useScmConnectionsQuery to avoid the full GitHub API fanout.
     *
     * @generated from message aiserver.v1.GetScmConnectionStatusRequest
     */
    /* @cursor-reversed:include "000230-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetInstallationGithubUsersRequest
     */
    /* @cursor-reversed:include "000231-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.FullSelfDrivingActiveAgent
     */
    /* @cursor-reversed:include "000232-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateUserProfilePictureRequest
     */
    /* @cursor-reversed:include "000233-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.NoZdrModelConsentStatusEntry
     */
    /* @cursor-reversed:include "000234-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.PrepareXaiCursorTeamMergeCheckoutResponse
     */
    /* @cursor-reversed:include "000235-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateSlackUserSettingsRequest
     */
    /* @cursor-reversed:include "000236-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.AddGroupMembersRequest
     */
    /* @cursor-reversed:include "000237-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetTeamBugbotSettingsResponse
     */
    /* @cursor-reversed:include "000238-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.ResetTeamInferenceHookBreakerRequest
     */
    /* @cursor-reversed:include "000239-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetTeamCommandsRequest
     */
    /* @cursor-reversed:include "000240-VariableDeclaration.js" */

    /**
     * Snapshot stored in S3 for shared canvases. Holds the gzip-compressed
     * self-contained ESM bundle (`app_js`) and the persisted canvas data
     * sidecar (`data_json`). The snapshot is intentionally minimal —
     * viewer-side metadata lives on the `SharedCanvasMetadata` returned
     * alongside it. The full RPC family (ShareCanvas / GetSharedCanvas /
     * ...) is added in U2; this message is defined now so
     * `DbSharedCanvasService` can serialize without inventing a throwaway
     * local format.
     *
     * @generated from message aiserver.v1.SharedCanvasSnapshot
     */
    /* @cursor-reversed:include "000241-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetTeamSmartAutoSettingsResponse
     */
    /* @cursor-reversed:include "000242-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.SubagentDescriptor
     */
    /* @cursor-reversed:include "000243-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UnpublishPluginResponse
     */
    /* @cursor-reversed:include "000244-VariableDeclaration.js" */

    /**
     * Install a plugin for the team
     *
     * @generated from message aiserver.v1.InstallTeamPluginRequest
     */
    /* @cursor-reversed:include "000245-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UnlinkPluginsFromTeamMarketplaceRequest
     */
    /* @cursor-reversed:include "000246-VariableDeclaration.js" */

    /**
     * @generated from enum aiserver.v1.StartUnifiedCheckoutResponse.Outcome
     */
    /* @cursor-reversed:include "000247-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.SetSlackCursorTeamRequest
     */
    /* @cursor-reversed:include "000248-VariableDeclaration.js" */

    /***/
  }