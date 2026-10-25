DismissStagedProjectResponse = class _DismissStagedProjectResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DismissStagedProjectResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DismissStagedProjectResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DismissStagedProjectResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DismissStagedProjectResponse, a, b2);
      }
      static $() {
        return ["DismissStagedProjectResponse"];
      }
    };
    PreviewStagedProjectsRequest = class _PreviewStagedProjectsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewStagedProjectsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewStagedProjectsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewStagedProjectsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewStagedProjectsRequest, a, b2);
      }
      static $() {
        return ["PreviewStagedProjectsRequest|1 local_evidence #0", LocalEvidencePayload];
      }
    };
    DeleteStagedProjectsRequest = class _DeleteStagedProjectsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteStagedProjectsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteStagedProjectsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteStagedProjectsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteStagedProjectsRequest, a, b2);
      }
      static $() {
        return ["DeleteStagedProjectsRequest"];
      }
    };
    DeleteStagedProjectsResponse = class _DeleteStagedProjectsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.deletedStagedProjects = 0;
        this.deletedSeeds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteStagedProjectsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteStagedProjectsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteStagedProjectsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteStagedProjectsResponse, a, b2);
      }
      static $() {
        return ["DeleteStagedProjectsResponse|1 deleted_staged_projects 13|2 deleted_seeds 13"];
      }
    };
    PreviewStagedProjectCandidate = class _PreviewStagedProjectCandidate extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.icon = "";
        this.initDescription = "";
        this.repoLabel = "";
        this.targetKey = "";
        this.evidenceAliases = [];
        this.evidenceCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewStagedProjectCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewStagedProjectCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewStagedProjectCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewStagedProjectCandidate, a, b2);
      }
      static $() {
        return ["PreviewStagedProjectCandidate|1 name 9|2 description 9|3 icon 9|4 init_description 9|5 repo_label 9|6 environment_name 9?|7 target_key 9|8 evidence_aliases 9*|9 evidence_count 13"];
      }
    };
    PreviewStagedProjectsDiagnostics = class _PreviewStagedProjectsDiagnostics extends __protoMessage3146 {
      constructor(data) {
        super();
        this.promptAttribution = "";
        this.model = "";
        this.latencyMs = 0;
        this.evidenceChatCount = 0;
        this.groupCount = 0;
        this.deniedGroupCount = 0;
        this.selectedChatCount = 0;
        this.resultTextCount = 0;
        this.rejectedCount = 0;
        this.resultTextPolicy = PreviewStagedProjectsDiagnostics_ResultTextPolicy.UNSPECIFIED;
        this.guidanceSource = PreviewStagedProjectsDiagnostics_GuidanceSource.UNSPECIFIED;
        this.hasRootProjects = false;
        this.alreadySeeded = false;
        this.malformedShape = PreviewStagedProjectsDiagnostics_MalformedShape.UNSPECIFIED;
        this.malformedHasProjectsKey = false;
        this.malformedTopLevelKeyCount = 0;
        this.replyLength = 0;
        this.replySha8 = "";
        this.rejectedUnknownGroup = 0;
        this.rejectedBadField = 0;
        this.rejectedTooFewChats = 0;
        this.rejectedOverlappingChats = 0;
        this.rejectedDuplicateName = 0;
        this.localEvidencePolicy = PreviewStagedProjectsDiagnostics_LocalEvidencePolicy.UNSPECIFIED;
        this.localPayloadRejection = PreviewStagedProjectsDiagnostics_LocalPayloadRejection.UNSPECIFIED;
        this.localChatCountReceived = 0;
        this.localChatCountAdmitted = 0;
        this.localDroppedCloudLineage = 0;
        this.localDroppedBadTitle = 0;
        this.localDroppedUnsafeText = 0;
        this.localDroppedBadRepo = 0;
        this.localDroppedStale = 0;
        this.localDroppedDuplicate = 0;
        this.localDroppedMovedToCloud = 0;
        this.localDroppedNotOwned = 0;
        this.localSelectedChatCount = 0;
        this.mixedGroupCount = 0;
        this.localOnlyGroupCount = 0;
        this.noEvidenceReason = PreviewStagedProjectsDiagnostics_NoEvidenceReason.UNSPECIFIED;
        this.privacyMode = PrivacyMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewStagedProjectsDiagnostics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewStagedProjectsDiagnostics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewStagedProjectsDiagnostics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewStagedProjectsDiagnostics, a, b2);
      }
      static $() {
        return ["PreviewStagedProjectsDiagnostics|1 prompt_attribution 9|2 model 9|3 latency_ms 13|4 evidence_chat_count 13|5 group_count 13|6 denied_group_count 13|7 selected_chat_count 13|8 result_text_count 13|9 rejected_count 13|10 result_text_policy #0|11 guidance_source #1|12 has_root_projects 8|13 already_seeded 8|14 malformed_shape #2|15 malformed_has_projects_key 8|16 malformed_top_level_key_count 13|17 reply_length 13|18 reply_sha8 9|19 rejected_unknown_group 13|20 rejected_bad_field 13|21 rejected_too_few_chats 13|22 rejected_overlapping_chats 13|23 rejected_duplicate_name 13|24 local_evidence_policy #3|25 local_payload_rejection #4|26 local_chat_count_received 13|27 local_chat_count_admitted 13|28 local_dropped_cloud_lineage 13|29 local_dropped_bad_title 13|30 local_dropped_unsafe_text 13|31 local_dropped_bad_repo 13|32 local_dropped_stale 13|33 local_dropped_duplicate 13|34 local_dropped_moved_to_cloud 13|35 local_dropped_not_owned 13|36 local_selected_chat_count 13|37 mixed_group_count 13|38 local_only_group_count 13|39 no_evidence_reason #5|40 privacy_mode #6", PreviewStagedProjectsDiagnostics_ResultTextPolicy, PreviewStagedProjectsDiagnostics_GuidanceSource, PreviewStagedProjectsDiagnostics_MalformedShape, PreviewStagedProjectsDiagnostics_LocalEvidencePolicy, PreviewStagedProjectsDiagnostics_LocalPayloadRejection, PreviewStagedProjectsDiagnostics_NoEvidenceReason, PrivacyMode];
      }
    };
    PreviewStagedProjectsDiagnostics_ResultTextPolicy = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.ResultTextPolicy", [[0, "UNSPECIFIED"], [1, "TRAINING_ALLOWED"], [2, "HEADER_ONLY"]], 1);
    PreviewStagedProjectsDiagnostics_GuidanceSource = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.GuidanceSource", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CONFIG"], [3, "MIXED"]], 1);
    PreviewStagedProjectsDiagnostics_MalformedShape = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.MalformedShape", [[0, "UNSPECIFIED"], [1, "NO_OBJECT"], [2, "UNTERMINATED_OBJECT"], [3, "INVALID_JSON"], [4, "NO_PROJECTS_ARRAY"]], 1);
    PreviewStagedProjectsDiagnostics_LocalEvidencePolicy = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.LocalEvidencePolicy", [[0, "UNSPECIFIED"], [1, "DISALLOWED"], [2, "HEADERS"]], 1);
    PreviewStagedProjectsDiagnostics_LocalPayloadRejection = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.LocalPayloadRejection", [[0, "UNSPECIFIED"], [1, "POLICY"], [2, "UNKNOWN_SCHEMA"], [3, "TOO_MANY_CHATS"], [4, "PAYLOAD_TOO_LARGE"], [5, "DEDUPE_UNAVAILABLE"]], 1);
    PreviewStagedProjectsDiagnostics_NoEvidenceReason = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsDiagnostics.NoEvidenceReason", [[0, "UNSPECIFIED"], [1, "TOO_FEW_CHATS"], [2, "NO_REPO_GROUP"], [3, "ALL_GROUPS_DENIED"]], 1);
    PreviewStagedProjectsResponse = class _PreviewStagedProjectsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = PreviewStagedProjectsResponse_Outcome.UNSPECIFIED;
        this.candidates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PreviewStagedProjectsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PreviewStagedProjectsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PreviewStagedProjectsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreviewStagedProjectsResponse, a, b2);
      }
      static $() {
        return ["PreviewStagedProjectsResponse|1 outcome #0|2 candidates #1*|3 diagnostics #2", PreviewStagedProjectsResponse_Outcome, PreviewStagedProjectCandidate, PreviewStagedProjectsDiagnostics];
      }
    };
    PreviewStagedProjectsResponse_Outcome = enumType2(proto3, __protoPackage155, "PreviewStagedProjectsResponse.Outcome", [[0, "UNSPECIFIED"], [1, "GENERATED"], [2, "NO_EVIDENCE"], [3, "MALFORMED"], [4, "INELIGIBLE_GATE"], [5, "INELIGIBLE_PRIVACY"]], 1);
    PublishBackgroundComposerTempRepoRequest = class _PublishBackgroundComposerTempRepoRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.newName = "";
        this.visibility = PublishBackgroundComposerTempRepoRequest_Visibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishBackgroundComposerTempRepoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishBackgroundComposerTempRepoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishBackgroundComposerTempRepoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishBackgroundComposerTempRepoRequest, a, b2);
      }
      static $() {
        return ["PublishBackgroundComposerTempRepoRequest|1 bc_id 9|2 new_name 9|3 visibility #0", PublishBackgroundComposerTempRepoRequest_Visibility];
      }
    };
    PublishBackgroundComposerTempRepoRequest_Visibility = enumType2(proto3, __protoPackage155, "PublishBackgroundComposerTempRepoRequest.Visibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "INTERNAL"]], 1);
    PublishBackgroundComposerTempRepoResponse = class _PublishBackgroundComposerTempRepoResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.owner = "";
        this.name = "";
        this.canonicalRepoUrl = "";
        this.published = false;
        this.visibility = PublishBackgroundComposerTempRepoRequest_Visibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublishBackgroundComposerTempRepoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublishBackgroundComposerTempRepoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublishBackgroundComposerTempRepoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishBackgroundComposerTempRepoResponse, a, b2);
      }
      static $() {
        return ["PublishBackgroundComposerTempRepoResponse|1 owner 9|2 name 9|3 canonical_repo_url 9|4 published 8|5 visibility #0", PublishBackgroundComposerTempRepoRequest_Visibility];
      }
    };
    ReparentBackgroundComposerRequest = class _ReparentBackgroundComposerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.parentAgentId = "";
        this.parentAgentType = CloudSubagentParentAgentType.UNSPECIFIED;
        this.subagentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReparentBackgroundComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReparentBackgroundComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReparentBackgroundComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReparentBackgroundComposerRequest, a, b2);
      }
      static $() {
        return ["ReparentBackgroundComposerRequest|1 bc_id 9|2 parent_agent_id 9|3 parent_agent_type #0|4 subagent_type 9", CloudSubagentParentAgentType];
      }
    };
    ReparentBackgroundComposerResponse = class _ReparentBackgroundComposerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReparentBackgroundComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReparentBackgroundComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReparentBackgroundComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReparentBackgroundComposerResponse, a, b2);
      }
      static $() {
        return ["ReparentBackgroundComposerResponse"];
      }
    };
    SetWorkerManagerRequest = class _SetWorkerManagerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.managerBcId = "";
        this.spawnKind = ManagerSpawnKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetWorkerManagerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetWorkerManagerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetWorkerManagerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetWorkerManagerRequest, a, b2);
      }
      static $() {
        return ["SetWorkerManagerRequest|1 worker_bc_id 9|2 manager_bc_id 9|3 spawn_kind #0|4 tool_call_id 9?", ManagerSpawnKind];
      }
    };
    SetWorkerManagerResponse = class _SetWorkerManagerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetWorkerManagerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetWorkerManagerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetWorkerManagerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetWorkerManagerResponse, a, b2);
      }
      static $() {
        return ["SetWorkerManagerResponse"];
      }
    };
    CreateProjectWorkerRequest = class _CreateProjectWorkerRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.managerBcId = "";
        this.creationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateProjectWorkerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateProjectWorkerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateProjectWorkerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProjectWorkerRequest, a, b2);
      }
      static $() {
        return ["CreateProjectWorkerRequest|1 manager_bc_id 9|2 creation_id 9|3 start_request #0", StartBackgroundComposerFromSnapshotRequest];
      }
    };
    CreateProjectWorkerResponse = class _CreateProjectWorkerResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateProjectWorkerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateProjectWorkerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateProjectWorkerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProjectWorkerResponse, a, b2);
      }
      static $() {
        return ["CreateProjectWorkerResponse|1 composer #0|2 was_swapped_to_default 8?|3 initial_run_id 9?", BackgroundComposer];
      }
    };
    JoinProjectRequest = class _JoinProjectRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.firstMessage = "";
        this.kickoff = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinProjectRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinProjectRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinProjectRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinProjectRequest, a, b2);
      }
      static $() {
        return ["JoinProjectRequest|1 bc_id 9|2 first_message 9|3 kickoff 8"];
      }
    };
    JoinProjectResponse = class _JoinProjectResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sessionBcId = "";
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _JoinProjectResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _JoinProjectResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _JoinProjectResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_JoinProjectResponse, a, b2);
      }
      static $() {
        return ["JoinProjectResponse|1 session_bc_id 9|2 created 8"];
      }
    };
    ListProjectSessionsRequest = class _ListProjectSessionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListProjectSessionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListProjectSessionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListProjectSessionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProjectSessionsRequest, a, b2);
      }
      static $() {
        return ["ListProjectSessionsRequest|1 bc_id 9"];
      }
    };
    ProjectSessionInfo = class _ProjectSessionInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.sessionBcId = "";
        this.displayName = "";
        this.isRoot = false;
        this.isCaller = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectSessionInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectSessionInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectSessionInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectSessionInfo, a, b2);
      }
      static $() {
        return ["ProjectSessionInfo|1 session_bc_id 9|2 display_name 9|3 is_root 8|4 is_caller 8|5 user_id 5?|6 email 9?|7 profile_picture_url 9?"];
      }
    };
    ProjectInviteeInfo = class _ProjectInviteeInfo extends __protoMessage3146 {
      constructor(data) {
        super();
        this.userId = 0;
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectInviteeInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectInviteeInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectInviteeInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectInviteeInfo, a, b2);
      }
      static $() {
        return ["ProjectInviteeInfo|1 user_id 5|2 display_name 9|3 email 9?|4 profile_picture_url 9?"];
      }
    };
    ListProjectSessionsResponse = class _ListProjectSessionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.projectBcId = "";
        this.sessions = [];
        this.joinable = false;
        this.invitees = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListProjectSessionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListProjectSessionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListProjectSessionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProjectSessionsResponse, a, b2);
      }
      static $() {
        return ["ListProjectSessionsResponse|1 project_bc_id 9|2 sessions #0*|3 joinable 8|4 not_joinable_reason #1?|5 invitees #2*", ProjectSessionInfo, ProjectNotJoinableReason, ProjectInviteeInfo];
      }
    };
    InviteToProjectRequest = class _InviteToProjectRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InviteToProjectRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InviteToProjectRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InviteToProjectRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InviteToProjectRequest, a, b2);
      }
      static $() {
        return ["InviteToProjectRequest|1 bc_id 9|2 user_id 5"];
      }
    };
    InviteToProjectResponse = class _InviteToProjectResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InviteToProjectResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InviteToProjectResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InviteToProjectResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InviteToProjectResponse, a, b2);
      }
      static $() {
        return ["InviteToProjectResponse|1 created 8"];
      }
    };
    ListMyProjectInvitesRequest = class _ListMyProjectInvitesRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMyProjectInvitesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMyProjectInvitesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMyProjectInvitesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMyProjectInvitesRequest, a, b2);
      }
      static $() {
        return ["ListMyProjectInvitesRequest"];
      }
    };
    MyProjectInvite = class _MyProjectInvite extends __protoMessage3146 {
      constructor(data) {
        super();
        this.projectBcId = "";
        this.name = "";
        this.invitedByName = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MyProjectInvite().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MyProjectInvite().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MyProjectInvite().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MyProjectInvite, a, b2);
      }
      static $() {
        return ["MyProjectInvite|1 project_bc_id 9|2 name 9|3 project_metadata #0?|4 invited_by_name 9|5 created_at_ms 3", ProjectMetadata];
      }
    };
    ListMyProjectInvitesResponse = class _ListMyProjectInvitesResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.invites = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMyProjectInvitesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMyProjectInvitesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMyProjectInvitesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMyProjectInvitesResponse, a, b2);
      }
      static $() {
        return ["ListMyProjectInvitesResponse|1 invites #0*", MyProjectInvite];
      }
    };
    DeclineProjectInviteRequest = class _DeclineProjectInviteRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.projectBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeclineProjectInviteRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeclineProjectInviteRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeclineProjectInviteRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeclineProjectInviteRequest, a, b2);
      }
      static $() {
        return ["DeclineProjectInviteRequest|1 project_bc_id 9"];
      }
    };
    DeclineProjectInviteResponse = class _DeclineProjectInviteResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeclineProjectInviteResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeclineProjectInviteResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeclineProjectInviteResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeclineProjectInviteResponse, a, b2);
      }
      static $() {
        return ["DeclineProjectInviteResponse"];
      }
    };
    RemoveFromProjectRequest = class _RemoveFromProjectRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveFromProjectRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveFromProjectRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveFromProjectRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveFromProjectRequest, a, b2);
      }
      static $() {
        return ["RemoveFromProjectRequest|1 bc_id 9|2 user_id 5"];
      }
    };
    RemoveFromProjectResponse = class _RemoveFromProjectResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.removed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveFromProjectResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveFromProjectResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveFromProjectResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveFromProjectResponse, a, b2);
      }
      static $() {
        return ["RemoveFromProjectResponse|1 removed 8"];
      }
    };
    GetProjectTrackedTasksRequest = class _GetProjectTrackedTasksRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.projectBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectTrackedTasksRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectTrackedTasksRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectTrackedTasksRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectTrackedTasksRequest, a, b2);
      }
      static $() {
        return ["GetProjectTrackedTasksRequest|1 project_bc_id 9|2 since_seq 3?"];
      }
    };
    GetProjectTrackedTasksResponse = class _GetProjectTrackedTasksResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectTrackedTasksResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectTrackedTasksResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectTrackedTasksResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectTrackedTasksResponse, a, b2);
      }
      static $() {
        return ["GetProjectTrackedTasksResponse|1 snapshot #0 result|2 not_available #1 result", ProjectTrackedTasks, TrackedTasksNotAvailable];
      }
    };
    ProjectTrackedTasks = class _ProjectTrackedTasks extends __protoMessage3146 {
      constructor(data) {
        super();
        this.asOfSeq = protoInt64.zero;
        this.full = false;
        this.keyPrefix = "";
        this.statuses = [];
        this.members = [];
        this.tasks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectTrackedTasks().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectTrackedTasks().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectTrackedTasks().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectTrackedTasks, a, b2);
      }
      static $() {
        return ["ProjectTrackedTasks|1 as_of_seq 3|2 full 8|3 key_prefix 9|4 statuses #0*|5 members #1*|6 tasks #2*", TrackedTaskStatus, TrackedTaskMember, TrackedTask];
      }
    };
    TrackedTasksNotAvailable = class _TrackedTasksNotAvailable extends __protoMessage3146 {
      constructor(data) {
        super();
        this.reason = TrackedTasksNotAvailable_Reason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTasksNotAvailable().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTasksNotAvailable().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTasksNotAvailable().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTasksNotAvailable, a, b2);
      }
      static $() {
        return ["TrackedTasksNotAvailable|1 reason #0", TrackedTasksNotAvailable_Reason];
      }
    };
    TrackedTasksNotAvailable_Reason = enumType2(proto3, __protoPackage155, "TrackedTasksNotAvailable.Reason", [[0, "UNSPECIFIED"], [1, "NOT_ENABLED"]], 1);