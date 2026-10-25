const cl = $e.makeEnum("aiserver.v1.DatabaseProvider", [{
      no: 0,
      name: "DATABASE_PROVIDER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "DATABASE_PROVIDER_AURORA",
      localName: "AURORA"
    }, {
      no: 2,
      name: "DATABASE_PROVIDER_PLANETSCALE",
      localName: "PLANETSCALE"
    }]),
    Tl = $e.makeMessageType("aiserver.v1.QueryOnlyRepoAccess", () => [{
      no: 1,
      name: "owner_auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "access_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "user_repo_owner",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "user_repo_name",
      kind: "scalar",
      T: 9
    }]),
    pl = $e.makeMessageType("aiserver.v1.CodeResult", () => [{
      no: 1,
      name: "code_block",
      kind: "message",
      T: Ps
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }]),
    _l = $e.makeMessageType("aiserver.v1.RepositoryInfo", () => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "remote_urls",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "remote_names",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 4,
      name: "repo_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "repo_owner",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "is_tracked",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "is_local",
      kind: "scalar",
      T: 8
    }, {
      no: 8,
      name: "num_files",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "orthogonal_transform_seed",
      kind: "scalar",
      T: 1,
      opt: !0
    }, {
      no: 10,
      name: "preferred_embedding_model",
      kind: "enum",
      T: $e.getEnumType(Is),
      opt: !0
    }, {
      no: 11,
      name: "workspace_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "preferred_db_provider",
      kind: "enum",
      T: $e.getEnumType(cl),
      opt: !0
    }]),
    kl = $e.makeMessageType("agent.v1.SemSearchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ul
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: gl
    }]),
    ul = $e.makeMessageType("agent.v1.SemSearchToolArgs", () => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "target_directories",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "explanation",
      kind: "scalar",
      T: 9
    }]),
    gl = $e.makeMessageType("agent.v1.SemSearchToolResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: El,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: vl,
      oneof: "result"
    }]),
    El = $e.makeMessageType("agent.v1.SemSearchToolSuccess", () => [{
      no: 1,
      name: "results",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "code_results",
      kind: "message",
      T: pl,
      repeated: !0
    }]),
    vl = $e.makeMessageType("agent.v1.SemSearchToolError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    yl = $e.makeMessageType("agent.v1.CreatePlanToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Rl
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Il
    }]),
    Sl = $e.makeMessageType("agent.v1.Phase", () => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "todos",
      kind: "message",
      T: xi,
      repeated: !0
    }]),
    Rl = $e.makeMessageType("agent.v1.CreatePlanArgs", () => [{
      no: 1,
      name: "plan",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "todos",
      kind: "message",
      T: xi,
      repeated: !0
    }, {
      no: 3,
      name: "overview",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "is_project",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "phases",
      kind: "message",
      T: Sl,
      repeated: !0
    }]),
    Il = $e.makeMessageType("agent.v1.CreatePlanResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Nl,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: fl,
      oneof: "result"
    }, {
      no: 3,
      name: "plan_uri",
      kind: "scalar",
      T: 9
    }]),
    Nl = $e.makeMessageType("agent.v1.CreatePlanSuccess", []),
    fl = $e.makeMessageType("agent.v1.CreatePlanError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Ol = $e.makeMessageType("agent.v1.CreatePlanRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Rl
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    hl = $e.makeMessageType("agent.v1.CreatePlanRequestResponse", () => [{
      no: 1,
      name: "result",
      kind: "message",
      T: Il
    }]),
    Al = $e.makeMessageType("agent.v1.WebSearchArgs", () => [{
      no: 1,
      name: "search_term",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    Ml = $e.makeMessageType("agent.v1.WebSearchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Cl,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: bl,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: Ul,
      oneof: "result"
    }]),
    Cl = $e.makeMessageType("agent.v1.WebSearchSuccess", () => [{
      no: 1,
      name: "references",
      kind: "message",
      T: Pl,
      repeated: !0
    }]),
    bl = $e.makeMessageType("agent.v1.WebSearchError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Ul = $e.makeMessageType("agent.v1.WebSearchRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    Pl = $e.makeMessageType("agent.v1.WebSearchReference", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chunk",
      kind: "scalar",
      T: 9
    }]),
    Dl = $e.makeMessageType("agent.v1.WebSearchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Al
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Ml
    }]),
    Ll = $e.makeMessageType("agent.v1.WebSearchRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Al
    }]),
    Gl = $e.makeMessageType("agent.v1.WebSearchRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: wl,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Fl,
      oneof: "result"
    }]),
    wl = $e.makeMessageType("agent.v1.WebSearchRequestResponse.Approved", [], {
      localName: "WebSearchRequestResponse_Approved"
    }),
    Fl = $e.makeMessageType("agent.v1.WebSearchRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "WebSearchRequestResponse_Rejected"
    }),
    Bl = $e.makeMessageType("agent.v1.ListMcpResourcesToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Xm
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: $m
    }]),
    ql = $e.makeMessageType("agent.v1.ReadMcpResourceToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: nl
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: sl
    }]),
    xl = $e.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Vl
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Kl
    }]),
    Vl = $e.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
      no: 1,
      name: "agent_id",
      kind: "scalar",
      T: 9
    }]),
    Kl = $e.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Yl,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Hl,
      oneof: "result"
    }]),
    Yl = $e.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
      no: 1,
      name: "applied_changes",
      kind: "message",
      T: jl,
      repeated: !0
    }]),
    jl = $e.makeMessageType("agent.v1.AppliedAgentChange", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "change_type",
      kind: "enum",
      T: $e.getEnumType(Wl)
    }, {
      no: 3,
      name: "before_content",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "after_content",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "message_for_model",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Wl = $e.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
      no: 0,
      name: "CHANGE_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CHANGE_TYPE_CREATED",
      localName: "CREATED"
    }, {
      no: 2,
      name: "CHANGE_TYPE_MODIFIED",
      localName: "MODIFIED"
    }, {
      no: 3,
      name: "CHANGE_TYPE_DELETED",
      localName: "DELETED"
    }]),
    Hl = $e.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "applied_changes",
      kind: "message",
      T: jl,
      repeated: !0
    }]),
    Jl = $e.makeMessageType("agent.v1.AskQuestionToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: zl
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: Zl
    }]),
    zl = $e.makeMessageType("agent.v1.AskQuestionArgs", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "questions",
      kind: "message",
      T: Xl,
      repeated: !0
    }, {
      no: 5,
      name: "run_async",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "async_original_tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    Xl = $e.makeMessageType("agent.v1.AskQuestionArgs.Question", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: $l,
      repeated: !0
    }, {
      no: 4,
      name: "allow_multiple",
      kind: "scalar",
      T: 8
    }], {
      localName: "AskQuestionArgs_Question"
    }),
    $l = $e.makeMessageType("agent.v1.AskQuestionArgs.Option", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }], {
      localName: "AskQuestionArgs_Option"
    }),
    Ql = $e.makeMessageType("agent.v1.AskQuestionAsync", () => [{
      no: 1,
      name: "interaction_id",
      kind: "scalar",
      T: 9
    }]),
    Zl = $e.makeMessageType("agent.v1.AskQuestionResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: ed,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: nd,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: sd,
      oneof: "result"
    }, {
      no: 4,
      name: "async",
      kind: "message",
      T: Ql,
      oneof: "result"
    }]),
    ed = $e.makeMessageType("agent.v1.AskQuestionSuccess", () => [{
      no: 1,
      name: "answers",
      kind: "message",
      T: ad,
      repeated: !0
    }]),
    ad = $e.makeMessageType("agent.v1.AskQuestionSuccess.Answer", () => [{
      no: 1,
      name: "question_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "selected_option_ids",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 3,
      name: "freeform_text",
      kind: "scalar",
      T: 9
    }], {
      localName: "AskQuestionSuccess_Answer"
    }),
    nd = $e.makeMessageType("agent.v1.AskQuestionError", () => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]),
    sd = $e.makeMessageType("agent.v1.AskQuestionRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    od = $e.makeMessageType("agent.v1.FetchArgs", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    rd = $e.makeMessageType("agent.v1.FetchResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: td,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: id,
      oneof: "result"
    }]),
    td = $e.makeMessageType("agent.v1.FetchSuccess", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "status_code",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "content_type",
      kind: "scalar",
      T: 9
    }]),
    id = $e.makeMessageType("agent.v1.FetchError", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    md = $e.makeMessageType("agent.v1.FetchToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: od
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: rd
    }]),
    ld = $e.makeMessageType("agent.v1.SwitchModeArgs", () => [{
      no: 1,
      name: "target_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "explanation",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    dd = $e.makeMessageType("agent.v1.SwitchModeResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: cd,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Td,
      oneof: "result"
    }, {
      no: 3,
      name: "rejected",
      kind: "message",
      T: pd,
      oneof: "result"
    }]),
    cd = $e.makeMessageType("agent.v1.SwitchModeSuccess", () => [{
      no: 1,
      name: "from_mode_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "to_mode_id",
      kind: "scalar",
      T: 9
    }]),
    Td = $e.makeMessageType("agent.v1.SwitchModeError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    pd = $e.makeMessageType("agent.v1.SwitchModeRejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }]),
    _d = $e.makeMessageType("agent.v1.SwitchModeToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ld
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: dd
    }]),
    kd = $e.makeMessageType("agent.v1.SwitchModeRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: ld
    }]),
    ud = $e.makeMessageType("agent.v1.SwitchModeRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: gd,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: Ed,
      oneof: "result"
    }]),
    gd = $e.makeMessageType("agent.v1.SwitchModeRequestResponse.Approved", [], {
      localName: "SwitchModeRequestResponse_Approved"
    }),
    Ed = $e.makeMessageType("agent.v1.SwitchModeRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "SwitchModeRequestResponse_Rejected"
    }),
    vd = $e.makeMessageType("agent.v1.GenerateImageArgs", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "reference_image_paths",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 6,
      name: "aspect_ratio",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    yd = $e.makeMessageType("agent.v1.GenerateImageResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: Sd,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: Rd,
      oneof: "result"
    }]),
    Sd = $e.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
      no: 1,
      name: "file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "image_data",
      kind: "scalar",
      T: 9
    }]),
    Rd = $e.makeMessageType("agent.v1.GenerateImageError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Id = $e.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: vd
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: yd
    }]),
    Nd = $e.makeMessageType("agent.v1.GenerateImageRequestQuery", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: vd
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }]),
    fd = $e.makeMessageType("agent.v1.GenerateImageRequestResponse", () => [{
      no: 1,
      name: "approved",
      kind: "message",
      T: Od,
      oneof: "result"
    }, {
      no: 2,
      name: "rejected",
      kind: "message",
      T: hd,
      oneof: "result"
    }]),
    Od = $e.makeMessageType("agent.v1.GenerateImageRequestResponse.Approved", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }], {
      localName: "GenerateImageRequestResponse_Approved"
    }),
    hd = $e.makeMessageType("agent.v1.GenerateImageRequestResponse.Rejected", () => [{
      no: 1,
      name: "reason",
      kind: "scalar",
      T: 9
    }], {
      localName: "GenerateImageRequestResponse_Rejected"
    }),
    Ad = $e.makeEnum("agent.v1.RecordingMode", [{
      no: 0,
      name: "RECORDING_MODE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "RECORDING_MODE_START_RECORDING",
      localName: "START_RECORDING"
    }, {
      no: 2,
      name: "RECORDING_MODE_SAVE_RECORDING",
      localName: "SAVE_RECORDING"
    }, {
      no: 3,
      name: "RECORDING_MODE_DISCARD_RECORDING",
      localName: "DISCARD_RECORDING"
    }]),
    Md = $e.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
      no: 0,
      name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
      localName: "SLASHES_NOT_ALLOWED"
    }]),
    Cd = $e.makeMessageType("agent.v1.RecordScreenArgs", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(Ad)
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "save_as_filename",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    bd = $e.makeMessageType("agent.v1.RecordScreenResult", () => [{
      no: 1,
      name: "start_success",
      kind: "message",
      T: Ud,
      oneof: "result"
    }, {
      no: 2,
      name: "save_success",
      kind: "message",
      T: Pd,
      oneof: "result"
    }, {
      no: 3,
      name: "discard_success",
      kind: "message",
      T: Dd,
      oneof: "result"
    }, {
      no: 4,
      name: "failure",
      kind: "message",
      T: Ld,
      oneof: "result"
    }]),
    Ud = $e.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
      no: 1,
      name: "was_prior_recording_cancelled",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "was_save_as_filename_ignored",
      kind: "scalar",
      T: 8
    }]),
    Pd = $e.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
      no: 1,
      name: "path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "recording_duration_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 3,
      name: "requested_file_path_rejected_reason",
      kind: "enum",
      T: $e.getEnumType(Md),
      opt: !0
    }]),
    Dd = $e.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []),
    Ld = $e.makeMessageType("agent.v1.RecordScreenFailure", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }]),
    Gd = $e.makeMessageType("agent.v1.RecordScreenToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Cd
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: bd
    }]),
    wd = $e.makeEnum("agent.v1.MouseButton", [{
      no: 0,
      name: "MOUSE_BUTTON_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "MOUSE_BUTTON_LEFT",
      localName: "LEFT"
    }, {
      no: 2,
      name: "MOUSE_BUTTON_RIGHT",
      localName: "RIGHT"
    }, {
      no: 3,
      name: "MOUSE_BUTTON_MIDDLE",
      localName: "MIDDLE"
    }, {
      no: 4,
      name: "MOUSE_BUTTON_BACK",
      localName: "BACK"
    }, {
      no: 5,
      name: "MOUSE_BUTTON_FORWARD",
      localName: "FORWARD"
    }]),
    Fd = $e.makeEnum("agent.v1.ScrollDirection", [{
      no: 0,
      name: "SCROLL_DIRECTION_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "SCROLL_DIRECTION_UP",
      localName: "UP"
    }, {
      no: 2,
      name: "SCROLL_DIRECTION_DOWN",
      localName: "DOWN"
    }, {
      no: 3,
      name: "SCROLL_DIRECTION_LEFT",
      localName: "LEFT"
    }, {
      no: 4,
      name: "SCROLL_DIRECTION_RIGHT",
      localName: "RIGHT"
    }]),
    Bd = $e.makeEnum("agent.v1.KeyStroke", [{
      no: 0,
      name: "KEY_STROKE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "KEY_STROKE_TAP",
      localName: "TAP"
    }, {
      no: 2,
      name: "KEY_STROKE_DOWN",
      localName: "DOWN"
    }, {
      no: 3,
      name: "KEY_STROKE_UP",
      localName: "UP"
    }]),
    qd = $e.makeEnum("agent.v1.ComputerUseDriver", [{
      no: 0,
      name: "COMPUTER_USE_DRIVER_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "COMPUTER_USE_DRIVER_XDOTOOL",
      localName: "XDOTOOL"
    }, {
      no: 2,
      name: "COMPUTER_USE_DRIVER_NATIVE_X11",
      localName: "NATIVE_X11"
    }]),
    xd = $e.makeMessageType("agent.v1.Coordinate", () => [{
      no: 1,
      name: "x",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "y",
      kind: "scalar",
      T: 5
    }]),
    Vd = $e.makeMessageType("agent.v1.ComputerUseArgs", () => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "actions",
      kind: "message",
      T: Yd,
      repeated: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "bind_unmapped_characters",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "desktop_lease_actor_id",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "screenshot_settle_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 10,
      name: "native_x11_driver",
      kind: "message",
      T: Kd,
      opt: !0
    }]),
    Kd = $e.makeMessageType("agent.v1.NativeX11Driver", () => [{
      no: 1,
      name: "typing_delay_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 2,
      name: "allow_fallback",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Yd = $e.makeMessageType("agent.v1.ComputerUseAction", () => [{
      no: 1,
      name: "mouse_move",
      kind: "message",
      T: jd,
      oneof: "action"
    }, {
      no: 2,
      name: "click",
      kind: "message",
      T: Wd,
      oneof: "action"
    }, {
      no: 3,
      name: "mouse_down",
      kind: "message",
      T: Hd,
      oneof: "action"
    }, {
      no: 4,
      name: "mouse_up",
      kind: "message",
      T: Jd,
      oneof: "action"
    }, {
      no: 5,
      name: "drag",
      kind: "message",
      T: zd,
      oneof: "action"
    }, {
      no: 6,
      name: "scroll",
      kind: "message",
      T: Xd,
      oneof: "action"
    }, {
      no: 7,
      name: "type",
      kind: "message",
      T: $d,
      oneof: "action"
    }, {
      no: 8,
      name: "key",
      kind: "message",
      T: Qd,
      oneof: "action"
    }, {
      no: 9,
      name: "wait",
      kind: "message",
      T: Zd,
      oneof: "action"
    }, {
      no: 10,
      name: "screenshot",
      kind: "message",
      T: ec,
      oneof: "action"
    }, {
      no: 11,
      name: "cursor_position",
      kind: "message",
      T: ac,
      oneof: "action"
    }]),
    jd = $e.makeMessageType("agent.v1.MouseMoveAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: xd
    }]),
    Wd = $e.makeMessageType("agent.v1.ClickAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: xd,
      opt: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: $e.getEnumType(wd)
    }, {
      no: 3,
      name: "count",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Hd = $e.makeMessageType("agent.v1.MouseDownAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: $e.getEnumType(wd)
    }]),
    Jd = $e.makeMessageType("agent.v1.MouseUpAction", () => [{
      no: 1,
      name: "button",
      kind: "enum",
      T: $e.getEnumType(wd)
    }]),
    zd = $e.makeMessageType("agent.v1.DragAction", () => [{
      no: 1,
      name: "path",
      kind: "message",
      T: xd,
      repeated: !0
    }, {
      no: 2,
      name: "button",
      kind: "enum",
      T: $e.getEnumType(wd)
    }, {
      no: 3,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Xd = $e.makeMessageType("agent.v1.ScrollAction", () => [{
      no: 1,
      name: "coordinate",
      kind: "message",
      T: xd,
      opt: !0
    }, {
      no: 2,
      name: "direction",
      kind: "enum",
      T: $e.getEnumType(Fd)
    }, {
      no: 3,
      name: "amount",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "modifier_keys",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    $d = $e.makeMessageType("agent.v1.TypeAction", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]),
    Qd = $e.makeMessageType("agent.v1.KeyAction", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hold_duration_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 3,
      name: "stroke",
      kind: "enum",
      T: $e.getEnumType(Bd)
    }]),
    Zd = $e.makeMessageType("agent.v1.WaitAction", () => [{
      no: 1,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }]),
    ec = $e.makeMessageType("agent.v1.ScreenshotAction", []),
    ac = $e.makeMessageType("agent.v1.CursorPositionAction", []),
    nc = $e.makeMessageType("agent.v1.ComputerUseResult", () => [{
      no: 1,
      name: "success",
      kind: "message",
      T: sc,
      oneof: "result"
    }, {
      no: 2,
      name: "error",
      kind: "message",
      T: oc,
      oneof: "result"
    }]),
    sc = $e.makeMessageType("agent.v1.ComputerUseSuccess", () => [{
      no: 1,
      name: "action_count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "screenshot",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "log",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "screenshot_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "cursor_position",
      kind: "message",
      T: xd,
      opt: !0
    }, {
      no: 7,
      name: "settle_ms",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 9,
      name: "driver",
      kind: "enum",
      T: $e.getEnumType(qd),
      opt: !0
    }]),
    oc = $e.makeMessageType("agent.v1.ComputerUseError", () => [{
      no: 1,
      name: "error",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "action_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "duration_ms",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "log",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 5,
      name: "screenshot",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 6,
      name: "screenshot_path",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 7,
      name: "driver",
      kind: "enum",
      T: $e.getEnumType(qd),
      opt: !0
    }]),
    rc = $e.makeMessageType("agent.v1.ComputerUseToolCall", () => [{
      no: 1,
      name: "args",
      kind: "message",
      T: Vd
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: nc
    }]);