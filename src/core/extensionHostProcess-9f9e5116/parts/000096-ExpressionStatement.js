T();
var Zdn = {
    typeName: "aiserver.v1.RepositoryService",
    methods: {
      fastRepoInitHandshake: {
        name: "FastRepoInitHandshake",
        I: dDe,
        O: uDe,
        kind: c.Unary
      },
      syncMerkleSubtree: {
        name: "SyncMerkleSubtree",
        I: yDe,
        O: CDe,
        kind: c.Unary
      },
      fastUpdateFile: {
        name: "FastUpdateFile",
        I: ODe,
        O: DDe,
        kind: c.Unary
      },
      searchRepositoryV2: {
        name: "SearchRepositoryV2",
        I: yH,
        O: CH,
        kind: c.Unary
      },
      removeRepositoryV2: {
        name: "RemoveRepositoryV2",
        I: YDe,
        O: jDe,
        kind: c.Unary
      },
      fastRepoInitHandshakeV2: {
        name: "FastRepoInitHandshakeV2",
        I: _De,
        O: vDe,
        kind: c.Unary
      },
      syncMerkleSubtreeV2: {
        name: "SyncMerkleSubtreeV2",
        I: ADe,
        O: NDe,
        kind: c.Unary
      },
      fastUpdateFileV2: {
        name: "FastUpdateFileV2",
        I: wDe,
        O: GDe,
        kind: c.Unary
      },
      fastRepoSyncComplete: {
        name: "FastRepoSyncComplete",
        I: RDe,
        O: SDe,
        kind: c.Unary
      },
      semSearchFast: {
        name: "SemSearchFast",
        I: IH,
        O: NH,
        kind: c.ServerStreaming
      },
      semSearch: {
        name: "SemSearch",
        I: IH,
        O: NH,
        kind: c.ServerStreaming
      },
      ensureIndexCreated: {
        name: "EnsureIndexCreated",
        I: mDe,
        O: cDe,
        kind: c.Unary
      },
      getHighLevelFolderDescription: {
        name: "GetHighLevelFolderDescription",
        I: oDe,
        O: lDe,
        kind: c.Unary
      },
      getEmbeddings: {
        name: "GetEmbeddings",
        I: KDe,
        O: $De,
        kind: c.Unary
      },
      getUploadLimits: {
        name: "GetUploadLimits",
        I: BDe,
        O: FDe,
        kind: c.Unary
      },
      getNumFilesToSend: {
        name: "GetNumFilesToSend",
        I: qDe,
        O: HDe,
        kind: c.Unary
      },
      getAvailableChunkingStrategies: {
        name: "GetAvailableChunkingStrategies",
        I: VDe,
        O: WDe,
        kind: c.Unary
      },
      getLineNumberClassifications: {
        name: "GetLineNumberClassifications",
        I: t9e,
        O: r9e,
        kind: c.ServerStreaming
      },
      getCopyStatus: {
        name: "GetCopyStatus",
        I: s9e,
        O: o9e,
        kind: c.Unary
      }
    }
  },
  eun = {
    typeName: "aiserver.v1.GitIndexService",
    methods: {
      repoHistoryInitHandshake: {
        name: "RepoHistoryInitHandshake",
        I: d9e,
        O: p9e,
        kind: c.Unary
      },
      repoHistorySyncOne: {
        name: "RepoHistorySyncOne",
        I: T9e,
        O: g9e,
        kind: c.Unary
      },
      repoHistorySyncComplete: {
        name: "RepoHistorySyncComplete",
        I: v9e,
        O: E9e,
        kind: c.Unary
      },
      removeRepoHistory: {
        name: "RemoveRepoHistory",
        I: I9e,
        O: A9e,
        kind: c.Unary
      },
      searchPRHistory: {
        name: "SearchPRHistory",
        I: R9e,
        O: y9e,
        kind: c.Unary
      },
      getPRIndexingStatus: {
        name: "GetPRIndexingStatus",
        I: M9e,
        O: O9e,
        kind: c.Unary
      }
    }
  };
T(), T();
var py = t.makeEnum("aiserver.v1.AiProjectStepType", [{
    no: 0,
    name: "AI_PROJECT_STEP_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "AI_PROJECT_STEP_TYPE_READ_WRITE_FILE",
    localName: "READ_WRITE_FILE"
  }, {
    no: 2,
    name: "AI_PROJECT_STEP_TYPE_RUN_TERM",
    localName: "RUN_TERM"
  }, {
    no: 3,
    name: "AI_PROJECT_STEP_TYPE_CREATE_RM_FILES",
    localName: "CREATE_RM_FILES"
  }]),
  nun = t.makeMessageType("aiserver.v1.AiProjectAgentInitRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "prompt",
    kind: "scalar",
    T: 9
  }]),
  _y = t.makeMessageType("aiserver.v1.MessagePayload", () => [{
    no: 1,
    name: "full_user_message",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "full_bot_message",
    kind: "scalar",
    T: 9
  }]),
  aun = t.makeMessageType("aiserver.v1.AiProjectClarification", () => [{
    no: 1,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: _y,
    oneof: "response"
  }]),
  tun = t.makeMessageType("aiserver.v1.AiProjectClarificationRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "clarification_response",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: sT,
    repeated: !0
  }]),
  HJ = t.makeMessageType("aiserver.v1.AiProjectClarificationResponse", () => [{
    no: 1,
    name: "clarification",
    kind: "message",
    T: aun,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_clarification",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  run = t.makeMessageType("aiserver.v1.AiProjectAgentPlanRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 3,
    name: "previous_messages",
    kind: "message",
    T: sT,
    repeated: !0
  }]),
  VJ = t.makeMessageType("aiserver.v1.AiProjectAgentPlanResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: _y,
    oneof: "response"
  }]),
  sun = t.makeMessageType("aiserver.v1.AiProjectPlanFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: sT,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  oun = t.makeMessageType("aiserver.v1.AiProjectPlanFeedbackResponse", () => [{
    no: 1,
    name: "revised_plan",
    kind: "message",
    T: VJ,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  iun = t.makeMessageType("aiserver.v1.AiProjectBreakdownRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "spec",
    kind: "scalar",
    T: 9
  }]),
  WJ = t.makeMessageType("aiserver.v1.AiProjectBreakdownResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "step",
    kind: "message",
    T: lun,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: _y,
    oneof: "response"
  }]),
  lun = t.makeMessageType("aiserver.v1.AiProjectBreakdownResponse.Step", () => [{
    no: 1,
    name: "step_number",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "step_type",
    kind: "enum",
    T: t.getEnumType(py)
  }], {
    localName: "AiProjectBreakdownResponse_Step"
  }),
  mun = t.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "previous_messages",
    kind: "message",
    T: sT,
    repeated: !0
  }, {
    no: 3,
    name: "feedback_or_progress",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }]),
  cun = t.makeMessageType("aiserver.v1.AiProjectBreakdownFeedbackResponse", () => [{
    no: 1,
    name: "revised_breakdown",
    kind: "message",
    T: WJ,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  dun = t.makeMessageType("aiserver.v1.AiProjectStepRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: t.getEnumType(py)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: t.getEnumType(cz)
  }]),
  KJ = t.makeMessageType("aiserver.v1.AiProjectStepResponse", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 2,
    name: "output",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }, {
    no: 3,
    name: "message_payload",
    kind: "message",
    T: _y,
    oneof: "response"
  }, {
    no: 5,
    name: "step_payload",
    kind: "message",
    T: gun,
    oneof: "response"
  }, {
    no: 4,
    name: "step_type",
    kind: "enum",
    T: t.getEnumType(py)
  }]),
  uun = t.makeMessageType("aiserver.v1.AiProjectStepResponse.WriteCode", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_WriteCode"
  }),
  pun = t.makeMessageType("aiserver.v1.AiProjectStepResponse.ReviseCode", () => [{
    no: 1,
    name: "thought",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_ReviseCode"
  }),
  _un = t.makeMessageType("aiserver.v1.AiProjectStepResponse.RunTerm", () => [{
    no: 1,
    name: "command_batch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "command",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "response",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepResponse_RunTerm"
  }),
  Tun = t.makeMessageType("aiserver.v1.AiProjectStepResponse.CreatingFiles", () => [{
    no: 1,
    name: "filename",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }, {
    no: 2,
    name: "directory",
    kind: "scalar",
    T: 9,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_CreatingFiles"
  }),
  gun = t.makeMessageType("aiserver.v1.AiProjectStepResponse.StepPayload", () => [{
    no: 5,
    name: "write_code",
    kind: "message",
    T: uun,
    oneof: "payload"
  }, {
    no: 6,
    name: "run_term",
    kind: "message",
    T: _un,
    oneof: "payload"
  }, {
    no: 7,
    name: "creating_files",
    kind: "message",
    T: Tun,
    oneof: "payload"
  }, {
    no: 8,
    name: "revise_code",
    kind: "message",
    T: pun,
    oneof: "payload"
  }], {
    localName: "AiProjectStepResponse_StepPayload"
  }),
  kun = t.makeMessageType("aiserver.v1.AiProjectStepResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: KJ,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  vun = t.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest", () => [{
    no: 1,
    name: "model_details",
    kind: "message",
    T: qe
  }, {
    no: 2,
    name: "step_description",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "project_plan",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "project_breakdown",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "step_type",
    kind: "enum",
    T: t.getEnumType(py)
  }, {
    no: 6,
    name: "shell_type",
    kind: "enum",
    T: t.getEnumType(cz)
  }, {
    no: 7,
    name: "previous_feedback_messages",
    kind: "message",
    T: sT,
    repeated: !0
  }, {
    no: 8,
    name: "force_move_to_next_step",
    kind: "scalar",
    T: 8
  }, {
    no: 9,
    name: "modify_code_payload",
    kind: "message",
    T: hun,
    oneof: "feedback_payload"
  }]),
  hun = t.makeMessageType("aiserver.v1.AiProjectStepFeedbackRequest.ModifyCodePayload", () => [{
    no: 1,
    name: "files_to_modify",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "feedback_text",
    kind: "scalar",
    T: 9
  }], {
    localName: "AiProjectStepFeedbackRequest_ModifyCodePayload"
  }),
  fun = t.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponse", () => [{
    no: 1,
    name: "response_from_feedback",
    kind: "message",
    T: KJ,
    oneof: "response"
  }, {
    no: 2,
    name: "repeat_feedback",
    kind: "scalar",
    T: 8,
    oneof: "response"
  }]),
  Eun = t.makeMessageType("aiserver.v1.AiProjectStepFeedbackResponseWrapped", () => [{
    no: 1,
    name: "real_response",
    kind: "message",
    T: fun,
    oneof: "response"
  }, {
    no: 2,
    name: "background_task_uuid",
    kind: "scalar",
    T: 9,
    oneof: "response"
  }]),
  Run = {
    typeName: "aiserver.v1.AiProjectService",
    methods: {
      aiProjectAgentInit: {
        name: "AiProjectAgentInit",
        I: nun,
        O: HJ,
        kind: c.ServerStreaming
      },
      aiProjectClarification: {
        name: "AiProjectClarification",
        I: tun,
        O: HJ,
        kind: c.ServerStreaming
      },
      aiProjectPlan: {
        name: "AiProjectPlan",
        I: run,
        O: VJ,
        kind: c.ServerStreaming
      },
      aiProjectPlanFeedback: {
        name: "AiProjectPlanFeedback",
        I: sun,
        O: oun,
        kind: c.ServerStreaming
      },
      aiProjectBreakdown: {
        name: "AiProjectBreakdown",
        I: iun,
        O: WJ,
        kind: c.ServerStreaming
      },
      aiProjectBreakdownFeedback: {
        name: "AiProjectBreakdownFeedback",
        I: mun,
        O: cun,
        kind: c.ServerStreaming
      },
      aiProjectStep: {
        name: "AiProjectStep",
        I: dun,
        O: kun,
        kind: c.ServerStreaming
      },
      aiProjectStepFeedback: {
        name: "AiProjectStepFeedback",
        I: vun,
        O: Eun,
        kind: c.ServerStreaming
      }
    }
  };
T(), T();
var Sun = t.makeMessageType("aiserver.v1.ReportModeSelectionRequest", () => [{
    no: 1,
    name: "mode",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "debug_info",
    kind: "message",
    T: is
  }]),
  yun = t.makeMessageType("aiserver.v1.ReportModeSelectionResponse", []),
  Cun = t.makeMessageType("aiserver.v1.RecordAcceptedPatchRequest", () => [{
    no: 1,
    name: "patch_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "debug_info",
    kind: "message",
    T: is
  }]),
  Iun = t.makeMessageType("aiserver.v1.RecordAcceptedPatchResponse", []),
  Aun = t.makeMessageType("aiserver.v1.OpusChainGetFilePathsRequest", () => [{
    no: 1,
    name: "ans",
    kind: "scalar",
    T: 9
  }]),
  Nun = t.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse", () => [{
    no: 1,
    name: "paths",
    kind: "message",
    T: Mun,
    repeated: !0
  }]),
  Mun = t.makeMessageType("aiserver.v1.OpusChainGetFilePathsResponse.Path", () => [{
    no: 1,
    name: "raw_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "OpusChainGetFilePathsResponse_Path"
  }),
  Oun = t.makeMessageType("aiserver.v1.OpusChainReflectRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "old_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "new_file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "patch_string",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "lints",
    kind: "message",
    T: ty
  }]),
  Pun = t.makeMessageType("aiserver.v1.OpusChainReflectResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "decision",
    kind: "message",
    T: wun
  }]),
  bun = t.makeMessageType("aiserver.v1.OpusChainReflectResponse.AcceptDecision", [], {
    localName: "OpusChainReflectResponse_AcceptDecision"
  }),
  Dun = t.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithoutMoreInformationDecision", [], {
    localName: "OpusChainReflectResponse_RetryWithoutMoreInformationDecision"
  }),
  Uun = t.makeMessageType("aiserver.v1.OpusChainReflectResponse.RetryWithCodebaseQuestionDecision", () => [{
    no: 1,
    name: "codebase_questions",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "OpusChainReflectResponse_RetryWithCodebaseQuestionDecision"
  }),
  wun = t.makeMessageType("aiserver.v1.OpusChainReflectResponse.Decision", () => [{
    no: 1,
    name: "accept",
    kind: "message",
    T: bun,
    oneof: "decision"
  }, {
    no: 2,
    name: "retry_without_more_information",
    kind: "message",
    T: Dun,
    oneof: "decision"
  }, {
    no: 3,
    name: "retry_with_codebase_question",
    kind: "message",
    T: Uun,
    oneof: "decision"
  }], {
    localName: "OpusChainReflectResponse_Decision"
  }),
  Lun = t.makeMessageType("aiserver.v1.OpusChainGetFileInstructionRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }]),
  Gun = t.makeMessageType("aiserver.v1.OpusChainGetFileInstructionResponse", () => [{
    no: 1,
    name: "file_instruction",
    kind: "scalar",
    T: 9
  }]),
  xun = t.makeMessageType("aiserver.v1.OpusChainGetPlanRequest", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "branch_notes",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "branch_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "high_level_ai_answer",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "originating_reflection",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "override_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "override_token_limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "scored_codebase_context",
    kind: "message",
    T: La,
    repeated: !0
  }, {
    no: 8,
    name: "codebase_information",
    kind: "message",
    T: Bun,
    opt: !0
  }]),
  Bun = t.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: Fun,
    repeated: !0
  }, {
    no: 2,
    name: "qa",
    kind: "message",
    T: qun,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation"
  }),
  Fun = t.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.File", () => [{
    no: 1,
    name: "relative_workspace_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "contents",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "interesting_lines",
    kind: "scalar",
    T: 5,
    repeated: !0
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation_File"
  }),
  qun = t.makeMessageType("aiserver.v1.OpusChainGetPlanRequest.CodebaseInformation.QA", () => [{
    no: 1,
    name: "question",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "answer",
    kind: "scalar",
    T: 9
  }], {
    localName: "OpusChainGetPlanRequest_CodebaseInformation_QA"
  }),
  Hun = t.makeMessageType("aiserver.v1.OpusChainGetPlanResponse", () => [{
    no: 1,
    name: "text",
    kind: "scalar",
    T: 9
  }]),
  Vun = {
    typeName: "aiserver.v1.AiBranchService",
    methods: {
      opusChainGetPlan: {
        name: "OpusChainGetPlan",
        I: xun,
        O: Hun,
        kind: c.ServerStreaming
      },
      opusChainGetFileInstruction: {
        name: "OpusChainGetFileInstruction",
        I: Lun,
        O: Gun,
        kind: c.Unary
      },
      opusChainReflect: {
        name: "OpusChainReflect",
        I: Oun,
        O: Pun,
        kind: c.ServerStreaming
      },
      opusChainGetFilePaths: {
        name: "OpusChainGetFilePaths",
        I: Aun,
        O: Nun,
        kind: c.Unary
      },
      recordAcceptedPatch: {
        name: "RecordAcceptedPatch",
        I: Cun,
        O: Iun,
        kind: c.Unary
      },
      reportModeSelection: {
        name: "ReportModeSelection",
        I: Sun,
        O: yun,
        kind: c.Unary
      }
    }
  };
T();
var Wun = {
  typeName: "aiserver.v1.BidiService",
  methods: {
    bidiAppend: {
      name: "BidiAppend",
      I: Rln,
      O: Sln,
      kind: c.Unary
    }
  }
};
T();
var Kun = {
  typeName: "aiserver.v1.BugbotService",
  methods: {
    logDeeplinkEvent: {
      name: "LogDeeplinkEvent",
      I: L9e,
      O: G9e,
      kind: c.Unary
    },
    getEncryptedBugData: {
      name: "GetEncryptedBugData",
      I: x9e,
      O: B9e,
      kind: c.Unary
    },
    getEncryptedBugDataMultiple: {
      name: "GetEncryptedBugDataMultiple",
      I: F9e,
      O: q9e,
      kind: c.Unary
    },
    addBugbotFeedback: {
      name: "AddBugbotFeedback",
      I: H9e,
      O: V9e,
      kind: c.Unary
    },
    getBugBotRunEta: {
      name: "GetBugBotRunEta",
      I: W9e,
      O: K9e,
      kind: c.Unary
    }
  }
};
T(), T(), T();
var $J = t.makeMessageType("aiserver.v1.DocumentationMetadata", () => [{
    no: 1,
    name: "prefix_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "is_different_prefix_origin",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "true_prefix_url",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "public",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  zJ = t.makeMessageType("aiserver.v1.DocumentationChunk", () => [{
    no: 1,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_url",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "documentation_chunk",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "score",
    kind: "scalar",
    T: 2
  }, {
    no: 5,
    name: "page_title",
    kind: "scalar",
    T: 9
  }]),
  $un = t.makeMessageType("aiserver.v1.DocumentationQueryRequest", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "query",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "top_k",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "rerank_results",
    kind: "scalar",
    T: 8
  }]),
  zun = t.makeMessageType("aiserver.v1.DocumentationQueryResponse", () => [{
    no: 1,
    name: "doc_identifier",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "doc_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "doc_chunks",
    kind: "message",
    T: zJ,
    repeated: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: t.getEnumType(Yun)
  }]),
  Yun = t.makeEnum("aiserver.v1.DocumentationQueryResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_NOT_FOUND",
    localName: "NOT_FOUND"
  }, {
    no: 2,
    name: "STATUS_SUCCESS",
    localName: "SUCCESS"
  }, {
    no: 3,
    name: "STATUS_FAILURE",
    localName: "FAILURE"
  }]);
T();