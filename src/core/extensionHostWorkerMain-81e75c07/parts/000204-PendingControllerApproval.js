PendingControllerApproval = proto3.makeMessageType("aiserver.v1.PendingControllerApproval", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "challenge",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  ListPendingControllerApprovalsResponse = proto3.makeMessageType("aiserver.v1.ListPendingControllerApprovalsResponse", () => [{
    no: 1,
    name: "approvals",
    kind: "message",
    T: PendingControllerApproval,
    repeated: !0
  }]),
  ApproveControllerRequest = proto3.makeMessageType("aiserver.v1.ApproveControllerRequest", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signature",
    kind: "scalar",
    T: 9
  }]),
  ApproveControllerResponse = proto3.makeMessageType("aiserver.v1.ApproveControllerResponse", () => [{
    no: 1,
    name: "controller",
    kind: "message",
    T: TrustedController
  }]),
  RejectControllerRequest = proto3.makeMessageType("aiserver.v1.RejectControllerRequest", () => [{
    no: 1,
    name: "challenge_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "signature",
    kind: "scalar",
    T: 9
  }]),
  RejectControllerResponse = proto3.makeMessageType("aiserver.v1.RejectControllerResponse", []),
  TrustedController = proto3.makeMessageType("aiserver.v1.TrustedController", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "created_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "last_used_at_unix",
    kind: "scalar",
    T: 13
  }, {
    no: 5,
    name: "paired_target_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  ListControllersRequest = proto3.makeMessageType("aiserver.v1.ListControllersRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  ListControllersResponse = proto3.makeMessageType("aiserver.v1.ListControllersResponse", () => [{
    no: 1,
    name: "controllers",
    kind: "message",
    T: TrustedController,
    repeated: !0
  }]),
  RevokeControllerRequest = proto3.makeMessageType("aiserver.v1.RevokeControllerRequest", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }]),
  RevokeControllerResponse = proto3.makeMessageType("aiserver.v1.RevokeControllerResponse", []),
  UnpairControllerRequest = proto3.makeMessageType("aiserver.v1.UnpairControllerRequest", () => [{
    no: 1,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  UnpairControllerResponse = proto3.makeMessageType("aiserver.v1.UnpairControllerResponse", []),
  RemoteAgentHostPresenceService = {
    typeName: "aiserver.v1.RemoteAgentHostPresenceService",
    methods: {
      connectTarget: {
        name: "ConnectTarget",
        I: RemoteAgentHostFrame,
        O: RemoteAgentHostFrame,
        kind: MethodKind.BiDiStreaming
      },
      listSharedTargets: {
        name: "ListSharedTargets",
        I: ListSharedTargetsRequest,
        O: ListSharedTargetsResponse,
        kind: MethodKind.Unary
      },
      revokeSharedTarget: {
        name: "RevokeSharedTarget",
        I: RevokeSharedTargetRequest,
        O: RevokeSharedTargetResponse,
        kind: MethodKind.Unary
      },
      getSharedTargetRegistrationState: {
        name: "GetSharedTargetRegistrationState",
        I: GetSharedTargetRegistrationStateRequest,
        O: GetSharedTargetRegistrationStateResponse,
        kind: MethodKind.Unary
      },
      enableSharedTarget: {
        name: "EnableSharedTarget",
        I: EnableSharedTargetRequest,
        O: EnableSharedTargetResponse,
        kind: MethodKind.Unary
      },
      callAgentHost: {
        name: "CallAgentHost",
        I: CallAgentHostRequest,
        O: CallAgentHostResponse,
        kind: MethodKind.Unary
      },
      streamAgentHost: {
        name: "StreamAgentHost",
        I: StreamAgentHostRequest,
        O: StreamAgentHostResponse,
        kind: MethodKind.ServerStreaming
      },
      trustController: {
        name: "TrustController",
        I: TrustControllerRequest,
        O: TrustControllerResponse,
        kind: MethodKind.Unary
      },
      getControllerTrustStatus: {
        name: "GetControllerTrustStatus",
        I: GetControllerTrustStatusRequest,
        O: GetControllerTrustStatusResponse,
        kind: MethodKind.Unary
      },
      listPendingControllerApprovals: {
        name: "ListPendingControllerApprovals",
        I: ListPendingControllerApprovalsRequest,
        O: ListPendingControllerApprovalsResponse,
        kind: MethodKind.Unary
      },
      approveController: {
        name: "ApproveController",
        I: ApproveControllerRequest,
        O: ApproveControllerResponse,
        kind: MethodKind.Unary
      },
      rejectController: {
        name: "RejectController",
        I: RejectControllerRequest,
        O: RejectControllerResponse,
        kind: MethodKind.Unary
      },
      listControllers: {
        name: "ListControllers",
        I: ListControllersRequest,
        O: ListControllersResponse,
        kind: MethodKind.Unary
      },
      revokeController: {
        name: "RevokeController",
        I: RevokeControllerRequest,
        O: RevokeControllerResponse,
        kind: MethodKind.Unary
      },
      unpairController: {
        name: "UnpairController",
        I: UnpairControllerRequest,
        O: UnpairControllerResponse,
        kind: MethodKind.Unary
      },
      getRemoteControlV2UserSettings: {
        name: "GetRemoteControlV2UserSettings",
        I: GetRemoteControlV2UserSettingsRequest,
        O: GetRemoteControlV2UserSettingsResponse,
        kind: MethodKind.Unary
      },
      updateRemoteControlV2UserSettings: {
        name: "UpdateRemoteControlV2UserSettings",
        I: UpdateRemoteControlV2UserSettingsRequest,
        O: UpdateRemoteControlV2UserSettingsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  RequestReplayHealthRequest = proto3.makeMessageType("aiserver.v1.RequestReplayHealthRequest", []),
  RequestReplayHealthResponse = proto3.makeMessageType("aiserver.v1.RequestReplayHealthResponse", () => [{
    no: 1,
    name: "healthy",
    kind: "scalar",
    T: 8
  }]),
  RecordRequestRequest = proto3.makeMessageType("aiserver.v1.RecordRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]),
  RecordRequestResponse = proto3.makeMessageType("aiserver.v1.RecordRequestResponse", []),
  ReplayRequestRequest = proto3.makeMessageType("aiserver.v1.ReplayRequestRequest", () => [{
    no: 1,
    name: "request_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9
  }]),
  ReplayRequestResponse = proto3.makeMessageType("aiserver.v1.ReplayRequestResponse", () => [{
    no: 1,
    name: "json_payload",
    kind: "scalar",
    T: 9
  }]),
  RequestReplayService = {
    typeName: "aiserver.v1.RequestReplayService",
    methods: {
      health: {
        name: "Health",
        I: RequestReplayHealthRequest,
        O: RequestReplayHealthResponse,
        kind: MethodKind.Unary
      },
      recordRequest: {
        name: "RecordRequest",
        I: RecordRequestRequest,
        O: RecordRequestResponse,
        kind: MethodKind.Unary
      },
      replayRequest: {
        name: "ReplayRequest",
        I: ReplayRequestRequest,
        O: ReplayRequestResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CodeTourDoneReason = proto3.makeEnum("aiserver.v1.CodeTourDoneReason", [{
    no: 0,
    name: "CODE_TOUR_DONE_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODE_TOUR_DONE_REASON_OK",
    localName: "OK"
  }, {
    no: 2,
    name: "CODE_TOUR_DONE_REASON_INVALID_REQUEST",
    localName: "INVALID_REQUEST"
  }, {
    no: 3,
    name: "CODE_TOUR_DONE_REASON_DIFF_TOO_LONG",
    localName: "DIFF_TOO_LONG"
  }, {
    no: 4,
    name: "CODE_TOUR_DONE_REASON_ERROR",
    localName: "ERROR"
  }, {
    no: 5,
    name: "CODE_TOUR_DONE_REASON_CANCELLED",
    localName: "CANCELLED"
  }]),
  BugConfigRequest = proto3.makeMessageType("aiserver.v1.BugConfigRequest", () => [{
    no: 1,
    name: "telem_enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "bug_bot_dismissed_notification_last_10_times_unix_ms",
    kind: "scalar",
    T: 1,
    repeated: !0
  }, {
    no: 3,
    name: "bug_bot_viewed_notification_last_10_times_unix_ms",
    kind: "scalar",
    T: 1,
    repeated: !0
  }]),
  BugConfigResponse = proto3.makeMessageType("aiserver.v1.BugConfigResponse", () => [{
    no: 1,
    name: "linter_strategy_v1",
    kind: "message",
    T: BugConfigResponse_LinterStrategyV1
  }, {
    no: 2,
    name: "bug_bot_v1",
    kind: "message",
    T: BugConfigResponse_BugBotV1
  }, {
    no: 3,
    name: "linter_strategy_v2",
    kind: "message",
    T: BugConfigResponse_LinterStrategyV2
  }]),
  BugConfigResponse_LinterStrategyV1 = proto3.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV1", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "try_trigger_on_save",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "wait_between_triggers_ms",
    kind: "scalar",
    T: 1
  }], {
    localName: "BugConfigResponse_LinterStrategyV1"
  }),
  BugConfigResponse_LinterStrategyV2 = proto3.makeMessageType("aiserver.v1.BugConfigResponse.LinterStrategyV2", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "wait_between_triggers_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "debounce_triggers_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 4,
    name: "keep_lines_around_chunk",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "prevent_triggering_for_files_with_this_many_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "prevent_triggering_when_lints",
    kind: "scalar",
    T: 8
  }], {
    localName: "BugConfigResponse_LinterStrategyV2"
  }),
  BugConfigResponse_BugBotV1 = proto3.makeMessageType("aiserver.v1.BugConfigResponse.BugBotV1", () => [{
    no: 1,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "is_subsidized",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "background_call_frequency_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "kill_switch",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "show_intrusive_notification_only_if_last_time_was_more_than_ms_ago",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "background_diff_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "background_diff_min_min_token_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "background_diff_min_max_token_threshold",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 9,
    name: "background_diff_last_commit_less_than_this_many_ms_ago",
    kind: "scalar",
    T: 1,
    opt: !0
  }, {
    no: 15,
    name: "background_unified_context_lines",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "background_diff_include_uncommitted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "default_diff_context_lines",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "diff_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 12,
    name: "custom_instructions_max_char_length",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 13,
    name: "default_fallback_iterations",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "threshold_for_expensive_run_modal_cents",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 17,
    name: "cheap_model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "cheap_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 19,
    name: "expensive_absolute_max_tokens",
    kind: "scalar",
    T: 5,
    opt: !0
  }], {
    localName: "BugConfigResponse_BugBotV1"
  }),
  StreamBugBotLinterRequest = proto3.makeMessageType("aiserver.v1.StreamBugBotLinterRequest", () => [{
    no: 1,
    name: "git_diff",
    kind: "message",
    T: GitDiff
  }, {
    no: 2,
    name: "active_file",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "cursor_line_number_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "telem_enabled",
    kind: "scalar",
    T: 8
  }]),
  StreamBugBotLinterResponse = proto3.makeMessageType("aiserver.v1.StreamBugBotLinterResponse", () => [{
    no: 1,
    name: "bugs",
    kind: "message",
    T: BugReport,
    repeated: !0
  }]),
  ChunkDiff = proto3.makeMessageType("aiserver.v1.ChunkDiff", () => [{
    no: 1,
    name: "diff_string",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_start",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "new_start",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "old_lines",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "new_lines",
    kind: "scalar",
    T: 5
  }]),
  ReviewRequestV2 = proto3.makeMessageType("aiserver.v1.ReviewRequestV2", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: ReviewRequestV2_FileDiff,
    repeated: !0
  }, {
    no: 2,
    name: "linter_rules",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "also_find_hard_bugs",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "save_request_as",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ReviewRequestV2_FileDiff = proto3.makeMessageType("aiserver.v1.ReviewRequestV2.FileDiff", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: File
  }, {
    no: 2,
    name: "chunk_diffs",
    kind: "message",
    T: ChunkDiff,
    repeated: !0
  }], {
    localName: "ReviewRequestV2_FileDiff"
  }),
  ReviewBugV2 = proto3.makeMessageType("aiserver.v1.ReviewBugV2", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "chunk_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "severity",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "tldr",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "diff",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "full_chunk_start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 11,
    name: "full_chunk_end_line",
    kind: "scalar",
    T: 5
  }, {
    no: 12,
    name: "full_chunk_total_lines",
    kind: "scalar",
    T: 5
  }]),
  ReviewResponseV2 = proto3.makeMessageType("aiserver.v1.ReviewResponseV2", () => [{
    no: 1,
    name: "bug",
    kind: "message",
    T: ReviewBugV2
  }]),
  ReviewChatRequestV2 = proto3.makeMessageType("aiserver.v1.ReviewChatRequestV2", () => [{
    no: 1,
    name: "file",
    kind: "message",
    T: File
  }, {
    no: 2,
    name: "bug",
    kind: "message",
    T: ReviewBugV2
  }, {
    no: 3,
    name: "linter_rules",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "messages",
    kind: "message",
    T: ReviewChatMessage,
    repeated: !0
  }]),
  ReviewChatResponseV2 = proto3.makeMessageType("aiserver.v1.ReviewChatResponseV2", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  StreamCodeTourRequest = proto3.makeMessageType("aiserver.v1.StreamCodeTourRequest", () => [{
    no: 1,
    name: "pull_request",
    kind: "message",
    T: StreamCodeTourRequest_PullRequestReference
  }, {
    no: 2,
    name: "diff",
    kind: "message",
    T: GitDiff
  }, {
    no: 3,
    name: "user_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "idempotency_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "max_steps",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "model_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "system_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "diff_references_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "prompt_construction_mode",
    kind: "enum",
    T: proto3.getEnumType(StreamCodeTourRequest_PromptConstructionMode),
    opt: !0
  }, {
    no: 11,
    name: "raw_user_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "background_composer_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "reviewer_intent",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "diff_scope",
    kind: "message",
    T: StreamCodeTourRequest_DiffScope,
    opt: !0
  }, {
    no: 15,
    name: "section_regeneration",
    kind: "message",
    T: StreamCodeTourRequest_SectionRegeneration,
    opt: !0
  }, {
    no: 16,
    name: "tour_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  StreamCodeTourRequest_PromptConstructionMode = proto3.makeEnum("aiserver.v1.StreamCodeTourRequest.PromptConstructionMode", [{
    no: 0,
    name: "PROMPT_CONSTRUCTION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROMPT_CONSTRUCTION_MODE_SERVER_COMPACT",
    localName: "SERVER_COMPACT"
  }, {
    no: 2,
    name: "PROMPT_CONSTRUCTION_MODE_CLIENT_RAW",
    localName: "CLIENT_RAW"
  }]),
  StreamCodeTourRequest_PullRequestReference = proto3.makeMessageType("aiserver.v1.StreamCodeTourRequest.PullRequestReference", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "repository",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "pull_request_number",
    kind: "scalar",
    T: 3
  }, {
    no: 5,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "body",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "base_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_PullRequestReference"
  }),
  StreamCodeTourRequest_DiffScope = proto3.makeMessageType("aiserver.v1.StreamCodeTourRequest.DiffScope", () => [{
    no: 1,
    name: "base_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "files",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "depth",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "stack",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "stack_heads",
    kind: "message",
    T: StreamCodeTourRequest_StackMemberHead,
    repeated: !0
  }, {
    no: 8,
    name: "stack_tip",
    kind: "scalar",
    T: 4,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_DiffScope"
  }),
  StreamCodeTourRequest_StackMemberHead = proto3.makeMessageType("aiserver.v1.StreamCodeTourRequest.StackMemberHead", () => [{
    no: 1,
    name: "number",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "head_sha",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourRequest_StackMemberHead"
  }),
  StreamCodeTourRequest_SectionRegeneration = proto3.makeMessageType("aiserver.v1.StreamCodeTourRequest.SectionRegeneration", () => [{
    no: 1,
    name: "heading_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "heading_text",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "instructions",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourRequest_SectionRegeneration"
  }),
  StreamCodeTourResponse = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse", () => [{
    no: 1,
    name: "status",
    kind: "message",
    T: StreamCodeTourResponse_StatusEvent,
    oneof: "event"
  }, {
    no: 2,
    name: "done",
    kind: "message",
    T: StreamCodeTourResponse_DoneEvent,
    oneof: "event"
  }, {
    no: 3,
    name: "error",
    kind: "message",
    T: StreamCodeTourResponse_ErrorEvent,
    oneof: "event"
  }, {
    no: 7,
    name: "markdown_delta",
    kind: "message",
    T: StreamCodeTourResponse_MarkdownDeltaEvent,
    oneof: "event"
  }, {
    no: 8,
    name: "thinking_delta",
    kind: "message",
    T: StreamCodeTourResponse_ThinkingDeltaEvent,
    oneof: "event"
  }, {
    no: 4,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "blame",
    kind: "message",
    T: StreamCodeTourResponse_Blame,
    opt: !0
  }]),
  StreamCodeTourResponse_StatusEvent = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.StatusEvent", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(StreamCodeTourResponse_StatusEvent_Status)
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "structured_inputs_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "depth_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "stack_scope_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "stack_heads_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "tour_type_accepted",
    kind: "scalar",
    T: 8,
    opt: !0
  }], {
    localName: "StreamCodeTourResponse_StatusEvent"
  }),
  StreamCodeTourResponse_StatusEvent_Status = proto3.makeEnum("aiserver.v1.StreamCodeTourResponse.StatusEvent.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_STARTED",
    localName: "STARTED"
  }, {
    no: 2,
    name: "STATUS_PROCESSING",
    localName: "PROCESSING"
  }]),
  StreamCodeTourResponse_DoneEvent = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.DoneEvent", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(CodeTourDoneReason)
  }, {
    no: 2,
    name: "regenerated_tour_markdown",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "base_tour_markdown_sha256",
    kind: "scalar",
    T: 9,
    opt: !0
  }], {
    localName: "StreamCodeTourResponse_DoneEvent"
  }),
  StreamCodeTourResponse_ErrorEvent = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.ErrorEvent", () => [{
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(CodeTourDoneReason)
  }], {
    localName: "StreamCodeTourResponse_ErrorEvent"
  }),
  StreamCodeTourResponse_MarkdownDeltaEvent = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.MarkdownDeltaEvent", () => [{
    no: 1,
    name: "markdown_delta",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourResponse_MarkdownDeltaEvent"
  }),
  StreamCodeTourResponse_ThinkingDeltaEvent = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.ThinkingDeltaEvent", () => [{
    no: 1,
    name: "thinking_delta",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamCodeTourResponse_ThinkingDeltaEvent"
  }),
  StreamCodeTourResponse_Blame = proto3.makeMessageType("aiserver.v1.StreamCodeTourResponse.Blame", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: CommitMetrics,
    repeated: !0
  }, {
    no: 2,
    name: "conversations",
    kind: "message",
    T: ConversationReference,
    repeated: !0
  }], {
    localName: "StreamCodeTourResponse_Blame"
  }),
  StreamBugFindingResponse = proto3.makeMessageType("aiserver.v1.StreamBugFindingResponse", () => [{
    no: 1,
    name: "bugs",
    kind: "message",
    T: StreamBugFindingResponse_Bug,
    repeated: !0
  }]),
  StreamBugFindingResponse_Bug = proto3.makeMessageType("aiserver.v1.StreamBugFindingResponse.Bug", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "end_line_inclusive",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "code_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "severity",
    kind: "scalar",
    T: 1
  }, {
    no: 6,
    name: "confidence",
    kind: "scalar",
    T: 1
  }, {
    no: 7,
    name: "description",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamBugFindingResponse_Bug"
  }),
  StreamBugFindingRequest = proto3.makeMessageType("aiserver.v1.StreamBugFindingRequest", () => [{
    no: 1,
    name: "file_diffs",
    kind: "message",
    T: StreamBugFindingRequest_FileDiff,
    repeated: !0
  }]),
  StreamBugFindingRequest_FileDiff = proto3.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "lines",
    kind: "message",
    T: StreamBugFindingRequest_FileDiff_Line,
    repeated: !0
  }, {
    no: 3,
    name: "hunks",
    kind: "message",
    T: StreamBugFindingRequest_FileDiff_Hunk,
    repeated: !0
  }, {
    no: 4,
    name: "old_relative_workspace_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "not_truncated",
    kind: "scalar",
    T: 8
  }], {
    localName: "StreamBugFindingRequest_FileDiff"
  }),
  StreamBugFindingRequest_FileDiff_Hunk = proto3.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff.Hunk", () => [{
    no: 1,
    name: "old_start_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "new_start_one_indexed",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "old_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "new_lines",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "StreamBugFindingRequest_FileDiff_Hunk"
  }),
  StreamBugFindingRequest_FileDiff_Line = proto3.makeMessageType("aiserver.v1.StreamBugFindingRequest.FileDiff.Line", () => [{
    no: 1,
    name: "one_indexed_line_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "line",
    kind: "scalar",
    T: 9
  }], {
    localName: "StreamBugFindingRequest_FileDiff_Line"
  }),
  ReviewService = {
    typeName: "aiserver.v1.ReviewService",
    methods: {
      streamReview: {
        name: "StreamReview",
        I: ReviewRequestV2,
        O: ReviewResponseV2,
        kind: MethodKind.ServerStreaming
      },
      streamReviewChat: {
        name: "StreamReviewChat",
        I: ReviewChatRequestV2,
        O: ReviewChatResponseV2,
        kind: MethodKind.ServerStreaming
      },
      streamSlowReview: {
        name: "StreamSlowReview",
        I: ReviewRequestV2,
        O: ReviewResponseV2,
        kind: MethodKind.ServerStreaming
      },
      streamCodeTour: {
        name: "StreamCodeTour",
        I: StreamCodeTourRequest,
        O: StreamCodeTourResponse,
        kind: MethodKind.ServerStreaming
      },
      bugConfig: {
        name: "BugConfig",
        I: BugConfigRequest,
        O: BugConfigResponse,
        kind: MethodKind.Unary
      },
      streamBugBotLinter: {
        name: "StreamBugBotLinter",
        I: StreamBugBotLinterRequest,
        O: StreamBugBotLinterResponse,
        kind: MethodKind.ServerStreaming
      },
      streamBugFinding: {
        name: "StreamBugFinding",
        I: StreamBugFindingRequest,
        O: StreamBugFindingResponse,
        kind: MethodKind.ServerStreaming
      }
    }
  },
  SandLimitScenario = proto3.makeEnum("aiserver.v1.SandLimitScenario", [{
    no: 0,
    name: "SAND_LIMIT_SCENARIO_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SAND_LIMIT_SCENARIO_INCLUDED_LIMIT",
    localName: "INCLUDED_LIMIT"
  }, {
    no: 2,
    name: "SAND_LIMIT_SCENARIO_ON_DEMAND_LIMIT",
    localName: "ON_DEMAND_LIMIT"
  }]),
  SandLimitSimulationData = proto3.makeMessageType("aiserver.v1.SandLimitSimulationData", () => [{
    no: 1,
    name: "scenario",
    kind: "enum",
    T: proto3.getEnumType(SandLimitScenario)
  }, {
    no: 2,
    name: "set_at_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "expires_at_ms",
    kind: "scalar",
    T: 3
  }]),
  SandLimitSimulationWithUser = proto3.makeMessageType("aiserver.v1.SandLimitSimulationWithUser", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "auth_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "simulation",
    kind: "message",
    T: SandLimitSimulationData
  }]),
  GetSandLimitSimulationRequest = proto3.makeMessageType("aiserver.v1.GetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  GetSandLimitSimulationResponse = proto3.makeMessageType("aiserver.v1.GetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "simulation",
    kind: "message",
    T: SandLimitSimulationData
  }]),
  SetSandLimitSimulationRequest = proto3.makeMessageType("aiserver.v1.SetSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "scenario",
    kind: "enum",
    T: proto3.getEnumType(SandLimitScenario)
  }]),
  SetSandLimitSimulationResponse = proto3.makeMessageType("aiserver.v1.SetSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ClearSandLimitSimulationRequest = proto3.makeMessageType("aiserver.v1.ClearSandLimitSimulationRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  ClearSandLimitSimulationResponse = proto3.makeMessageType("aiserver.v1.ClearSandLimitSimulationResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  ListSandLimitSimulationsRequest = proto3.makeMessageType("aiserver.v1.ListSandLimitSimulationsRequest", []),
  ListSandLimitSimulationsResponse = proto3.makeMessageType("aiserver.v1.ListSandLimitSimulationsResponse", () => [{
    no: 1,
    name: "simulations",
    kind: "message",
    T: SandLimitSimulationWithUser,
    repeated: !0
  }]),
  SandLimitSimulationService = {
    typeName: "aiserver.v1.SandLimitSimulationService",
    methods: {
      getSandLimitSimulation: {
        name: "GetSandLimitSimulation",
        I: GetSandLimitSimulationRequest,
        O: GetSandLimitSimulationResponse,
        kind: MethodKind.Unary
      },
      setSandLimitSimulation: {
        name: "SetSandLimitSimulation",
        I: SetSandLimitSimulationRequest,
        O: SetSandLimitSimulationResponse,
        kind: MethodKind.Unary
      },
      clearSandLimitSimulation: {
        name: "ClearSandLimitSimulation",
        I: ClearSandLimitSimulationRequest,
        O: ClearSandLimitSimulationResponse,
        kind: MethodKind.Unary
      },
      listSandLimitSimulations: {
        name: "ListSandLimitSimulations",
        I: ListSandLimitSimulationsRequest,
        O: ListSandLimitSimulationsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  SchedulerAdmissionMode = proto3.makeEnum("aiserver.v1.SchedulerAdmissionMode", [{
    no: 0,
    name: "SCHEDULER_ADMISSION_MODE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "SCHEDULER_ADMISSION_MODE_REGULAR",
    localName: "REGULAR"
  }, {
    no: 2,
    name: "SCHEDULER_ADMISSION_MODE_BYPASS_QUEUE",
    localName: "BYPASS_QUEUE"
  }]),
  RateLimitReason = proto3.makeEnum("aiserver.v1.RateLimitReason", [{
    no: 0,
    name: "RATE_LIMIT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "RATE_LIMIT_REASON_TIMEOUT",
    localName: "TIMEOUT"
  }, {
    no: 2,
    name: "RATE_LIMIT_REASON_NO_BUDGET",
    localName: "NO_BUDGET"
  }, {
    no: 3,
    name: "RATE_LIMIT_REASON_WORKLOAD_BLOCKED",
    localName: "WORKLOAD_BLOCKED"
  }, {
    no: 4,
    name: "RATE_LIMIT_REASON_QUEUE_FULL",
    localName: "QUEUE_FULL"
  }, {
    no: 5,
    name: "RATE_LIMIT_REASON_CONNECTION_ERROR",
    localName: "CONNECTION_ERROR"
  }, {
    no: 6,
    name: "RATE_LIMIT_REASON_DEPLOYMENT_DISABLED",
    localName: "DEPLOYMENT_DISABLED"
  }]),
  ProviderErrorType = proto3.makeEnum("aiserver.v1.ProviderErrorType", [{
    no: 0,
    name: "PROVIDER_ERROR_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "PROVIDER_ERROR_TYPE_RATE_LIMIT",
    localName: "RATE_LIMIT"
  }, {
    no: 2,
    name: "PROVIDER_ERROR_TYPE_SERVER",
    localName: "SERVER"
  }, {
    no: 3,
    name: "PROVIDER_ERROR_TYPE_TIMEOUT",
    localName: "TIMEOUT"
  }]),
  SchedulerStreamRequest = proto3.makeMessageType("aiserver.v1.SchedulerStreamRequest", () => [{
    no: 1,
    name: "scheduler_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "demands",
    kind: "message",
    T: DeploymentDemand,
    repeated: !0
  }, {
    no: 3,
    name: "usage_reports",
    kind: "message",
    T: UsageReport,
    repeated: !0
  }]),
  SchedulerStreamResponse = proto3.makeMessageType("aiserver.v1.SchedulerStreamResponse", () => [{
    no: 1,
    name: "grants",
    kind: "message",
    T: WorkloadGrant,
    repeated: !0
  }]),
  AcquireRequest = proto3.makeMessageType("aiserver.v1.AcquireRequest", () => [{
    no: 1,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "workload_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conversation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "timeout_ms",
    kind: "scalar",
    T: 3
  }, {
    no: 6,
    name: "model",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "conversation_group_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "is_stream",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "client_protocol",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "estimated_input_tokens",
    kind: "scalar",
    T: 3
  }, {
    no: 13,
    name: "within_job_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 14,
    name: "workload_job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 15,
    name: "within_workload_priority",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 16,
    name: "admission_mode",
    kind: "enum",
    T: proto3.getEnumType(SchedulerAdmissionMode)
  }]),
  AcquireResponse = proto3.makeMessageType("aiserver.v1.AcquireResponse", () => [{
    no: 1,
    name: "granted",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reason",
    kind: "enum",
    T: proto3.getEnumType(RateLimitReason)
  }, {
    no: 4,
    name: "route_result",
    kind: "message",
    T: RouteResult
  }, {
    no: 5,
    name: "no_deployment_config",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "admission_mode",
    kind: "enum",
    T: proto3.getEnumType(SchedulerAdmissionMode)
  }]),
  RouteResult = proto3.makeMessageType("aiserver.v1.RouteResult", () => [{
    no: 1,
    name: "deployment_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "deployment_info",
    kind: "message",
    T: DeploymentInfo
  }, {
    no: 3,
    name: "full_model_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "provider",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "canonical_model",
    kind: "scalar",
    T: 9
  }])