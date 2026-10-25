{
    /* @cursor-reversed:include "000014-ExpressionStatement.js" */
    /* harmony export */
    /* @cursor-reversed:include "000015-ExpressionStatement.js" */
    /* harmony import */
    /* @cursor-reversed:include "000022-VariableDeclaration.js" */

    /**
     * @generated from enum aiserver.v1.EnvironmentBuildRowSource
     */
    /* @cursor-reversed:include "000023-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateProjectAppearanceRequest
     */
    /* @cursor-reversed:include "000024-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.ListProjectSessionsResponse
     */
    /* @cursor-reversed:include "000025-VariableDeclaration.js" */

    /**
     * Kept for released PreWarmPod clients; always empty.
     *
     * @generated from message aiserver.v1.PreWarmPodResponse
     * @deprecated
     */
    /* @cursor-reversed:include "000026-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.ListCloudAgentRunEventsForDashboardRequest
     */
    /* @cursor-reversed:include "000027-VariableDeclaration.js" */

    /**
     * Cloud Agent event/timer subscription (GitHub, Slack, timers, …).
     * Args and metadata are untyped JSON passthrough; clients derive the source
     * from the subscription_type prefix (github: / slack: / cursor:).
     *
     * @generated from message aiserver.v1.EventSubscription
     */
    /* @cursor-reversed:include "000028-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.StartBackgroundComposerFromSnapshotRequest
     */
    /* @cursor-reversed:include "000029-VariableDeclaration.js" */

    /**
     * Signals when a blocking tool is waiting for the per-agent VM during read-only
     * shared pod handoff. Clients use this instead of inferring from tool names.
     *
     * @generated from message aiserver.v1.ReadOnlySharedPodLifecycleEvent
     */
    /* @cursor-reversed:include "000030-VariableDeclaration.js" */

    /**
     * Request to add followup context to a background composer
     *
     * @generated from message aiserver.v1.AddAsyncFollowupBackgroundComposerRequest
     */
    /* @cursor-reversed:include "000031-VariableDeclaration.js" */

    /**
     * Response with the repository info from a background composer
     *
     * @generated from message aiserver.v1.GetBackgroundComposerRepositoryInfoResponse
     */
    /* @cursor-reversed:include "000032-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.MigrateEnvironmentToOriginResponse
     */
    /* @cursor-reversed:include "000033-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.SetTeamEnvironmentJsonRequest
     */
    /* @cursor-reversed:include "000034-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.GetBackgroundComposerUserSettingsResponse
     */
    /* @cursor-reversed:include "000035-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.DisablePullRequestAutoMergeResponse
     */
    /* @cursor-reversed:include "000036-VariableDeclaration.js" */

    /**
     * A durably admitted mid-run context injection (steer).
     * The stored action is already converted to a UserMessageAction-shaped
     * ConversationAction at admission, so both delivery (next model-step
     * activity) and the late-race fallback (conversion into an ordinary
     * QueuedFollowup) reuse the existing user-turn machinery unchanged,
     * whether the action is inline or blob-referenced.
     *
     * @generated from message aiserver.v1.PendingContextInjection
     */
    /* @cursor-reversed:include "000037-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.AdminNamedAgent
     */
    /* @cursor-reversed:include "000038-VariableDeclaration.js" */

    /**
     * An allowed repo. Only allowed repos are listed; a repo is allowed through
     * the agent's RequestAccess, so the list can revoke one but not add one.
     *
     * @generated from message aiserver.v1.PlacementGrantRepo
     */
    /* @cursor-reversed:include "000039-VariableDeclaration.js" */

    /**
     * @generated from message aiserver.v1.UpdateKeyringSecretResponse
     */
    /* @cursor-reversed:include "000040-VariableDeclaration.js" */

    /***/
  }