Fz = ws.makeMessageType("aiserver.v1.ComposerEnhancerToolCall", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "tool_args",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "tool_index",
        kind: "scalar",
        T: 5
      }]),
      Lz = ws.makeMessageType("aiserver.v1.ComposerEnhancerToolResult", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "result",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_error",
        kind: "scalar",
        T: 8
      }]),
      xz = ws.makeMessageType("aiserver.v1.FindBugsRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: Di
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: xi
      }]),
      Gz = ws.makeMessageType("aiserver.v1.FindBugsResponse", () => [{
        no: 1,
        name: "bug",
        kind: "message",
        T: Bz,
        opt: !0
      }]),
      Bz = ws.makeMessageType("aiserver.v1.FindBugsResponse.Bug", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "confidence",
        kind: "scalar",
        T: 2
      }], {
        localName: "FindBugsResponse_Bug"
      }),
      qz = ws.makeMessageType("aiserver.v1.WriteGitCommitMessageRequest", () => [{
        no: 1,
        name: "diffs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "previous_commit_messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "explicit_context",
        kind: "message",
        T: Yi
      }, {
        no: 4,
        name: "api_key_credentials",
        kind: "message",
        T: MA,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: PA,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: DA,
        oneof: "credentials"
      }]),
      Vz = ws.makeMessageType("aiserver.v1.WriteGitCommitMessageResponse", () => [{
        no: 1,
        name: "commit_message",
        kind: "scalar",
        T: 9
      }]),
      Wz = ws.makeMessageType("aiserver.v1.WriteGitBranchNameRequest", () => [{
        no: 1,
        name: "diffs",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "context",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "api_key_credentials",
        kind: "message",
        T: MA,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: PA,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: DA,
        oneof: "credentials"
      }]),
      Hz = ws.makeMessageType("aiserver.v1.WriteGitBranchNameResponse", () => [{
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }]),
      $z = ws.makeMessageType("aiserver.v1.KeepComposerCacheWarmRequest", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: uY
      }, {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_composer_visible",
        kind: "scalar",
        T: 8
      }]),
      Kz = ws.makeMessageType("aiserver.v1.KeepComposerCacheWarmResponse", () => [{
        no: 1,
        name: "did_keep_warm",
        kind: "scalar",
        T: 8
      }]),
      jz = ws.makeMessageType("aiserver.v1.GetDiffReviewRequest", () => [{
        no: 1,
        name: "diffs",
        kind: "message",
        T: Yz,
        repeated: !0
      }, {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Yz = ws.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunks",
        kind: "message",
        T: Jz,
        repeated: !0
      }], {
        localName: "GetDiffReviewRequest_SimpleFileDiff"
      }),
      Jz = ws.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk", () => [{
        no: 1,
        name: "old_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "new_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "old_range",
        kind: "message",
        T: Ei
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: Ei
      }], {
        localName: "GetDiffReviewRequest_SimpleFileDiff_Chunk"
      }),
      zz = ws.makeMessageType("aiserver.v1.StreamDiffReviewResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: Xz,
        oneof: "response"
      }]),
      Xz = ws.makeMessageType("aiserver.v1.SemanticDiffGroups", () => [{
        no: 1,
        name: "groups",
        kind: "message",
        T: Qz,
        repeated: !0
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      Qz = ws.makeMessageType("aiserver.v1.SemanticDiffGroup", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: Zz,
        repeated: !0
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
      }]),
      Zz = ws.makeMessageType("aiserver.v1.SemanticDiffReference", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunk_index",
        kind: "scalar",
        T: 5
      }]),
      eX = ws.makeMessageType("aiserver.v1.StreamDiffReviewByFileResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: aX,
        oneof: "response"
      }]),
      aX = ws.makeMessageType("aiserver.v1.SemanticFileGroups", () => [{
        no: 1,
        name: "groups",
        kind: "message",
        T: nX,
        repeated: !0
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      nX = ws.makeMessageType("aiserver.v1.SemanticFileGroup", () => [{
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      tX = ws.makeMessageType("aiserver.v1.CountTokensRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: SB,
        repeated: !0
      }, {
        no: 2,
        name: "model_name",
        kind: "scalar",
        T: 9
      }]),
      sX = ws.makeMessageType("aiserver.v1.ContextItemTokenDetail", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 5
      }]),
      oX = ws.makeMessageType("aiserver.v1.CountTokensResponse", () => [{
        no: 1,
        name: "count",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "token_details",
        kind: "message",
        T: sX,
        repeated: !0
      }]),
      rX = ws.makeMessageType("aiserver.v1.GetModelLabelsRequest", []),
      iX = ws.makeMessageType("aiserver.v1.GetModelLabelsResponse", () => [{
        no: 1,
        name: "model_labels",
        kind: "message",
        T: mX,
        repeated: !0
      }]),
      mX = ws.makeMessageType("aiserver.v1.GetModelLabelsResponse.ModelLabel", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "short_label",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "supports_agent",
        kind: "scalar",
        T: 8,
        opt: !0
      }], {
        localName: "GetModelLabelsResponse_ModelLabel"
      }),
      dX = ws.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeRequest", []),
      lX = ws.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeResponse", () => [{
        no: 1,
        name: "nudge_date",
        kind: "scalar",
        T: 9
      }]),
      pX = ws.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataRequest", () => [{
        no: 1,
        name: "startup_opportunity",
        kind: "enum",
        T: ws.getEnumType(cX)
      }, {
        no: 2,
        name: "current_model",
        kind: "message",
        T: UA
      }]),
      cX = ws.makeEnum("aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity", [{
        no: 0,
        name: "STARTUP_OPPORTUNITY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "STARTUP_OPPORTUNITY_FIRST_OPEN",
        localName: "FIRST_OPEN"
      }, {
        no: 2,
        name: "STARTUP_OPPORTUNITY_REOPEN",
        localName: "REOPEN"
      }]),
      uX = ws.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse", () => [{
        no: 1,
        name: "nudge_date",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "should_default_switch_on_new_chat",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "models_with_no_default_switch",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "conversion_model_override",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "initial_model",
        kind: "message",
        T: TX
      }, {
        no: 6,
        name: "application_open_model_switch",
        kind: "message",
        T: _X
      }]),
      TX = ws.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel", () => [{
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parameters",
        kind: "message",
        T: FA,
        repeated: !0
      }], {
        localName: "GetDefaultModelNudgeDataResponse_InitialModel"
      }),
      _X = ws.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch", () => [{
        no: 1,
        name: "nudge_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "experiment_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "target_model",
        kind: "message",
        T: TX
      }], {
        localName: "GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch"
      }),
      gX = ws.makeMessageType("aiserver.v1.GetDefaultModelRequest", []),
      kX = ws.makeMessageType("aiserver.v1.GetDefaultModelResponse", () => [{
        no: 1,
        name: "model",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "thinking_model",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "max_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "next_default_set_date",
        kind: "scalar",
        T: 9
      }]),
      hX = ws.makeMessageType("aiserver.v1.CloudSetupBlockerAction", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9,
        oneof: "action"
      }, {
        no: 2,
        name: "open_privacy_settings",
        kind: "message",
        T: cr,
        oneof: "action"
      }, {
        no: 3,
        name: "open_github_connect",
        kind: "message",
        T: cr,
        oneof: "action"
      }, {
        no: 4,
        name: "open_repo_picker",
        kind: "message",
        T: cr,
        oneof: "action"
      }]),
      fX = ws.makeMessageType("aiserver.v1.CloudSetupBlocker", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "icon",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "action",
        kind: "message",
        T: hX
      }, {
        no: 4,
        name: "cta_label",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "checklist_title",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "checklist_description",
        kind: "scalar",
        T: 9
      }]),
      vX = ws.makeMessageType("aiserver.v1.GetCloudSetupBlockersRequest", () => [{
        no: 1,
        name: "selected_target_repo_url",
        kind: "scalar",
        T: 9
      }]),
      EX = ws.makeMessageType("aiserver.v1.GetCloudSetupBlockersResponse", () => [{
        no: 1,
        name: "pending",
        kind: "message",
        T: fX,
        repeated: !0
      }, {
        no: 2,
        name: "completed",
        kind: "message",
        T: fX,
        repeated: !0
      }]),
      yX = ws.makeMessageType("aiserver.v1.TestBedrockCredentialsRequest", () => [{
        no: 1,
        name: "access_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "secret_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "region",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "model_name",
        kind: "scalar",
        T: 9
      }]),
      SX = ws.makeMessageType("aiserver.v1.TestBedrockCredentialsResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      RX = ws.makeMessageType("aiserver.v1.CommitLineRange", () => [{
        no: 1,
        name: "start",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "absolute_start",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "absolute_end",
        kind: "scalar",
        T: 5,
        opt: !0
      }]),
      NX = ws.makeMessageType("aiserver.v1.RangeGroup", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "operation_type",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "ranges",
        kind: "message",
        T: RX,
        repeated: !0
      }, {
        no: 5,
        name: "request_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      CX = ws.makeMessageType("aiserver.v1.FileRangeAnnotations", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: NX,
        repeated: !0
      }]),
      IX = ws.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsRequest", () => [{
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "total_lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_lines_deleted",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "tab_lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "tab_lines_deleted",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "composer_lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "composer_lines_deleted",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "branch_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "is_primary_branch",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "repo_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "non_ai_lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 12,
        name: "non_ai_lines_deleted",
        kind: "scalar",
        T: 5
      }, {
        no: 13,
        name: "change_ids",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "commit_ts",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 16,
        name: "range_annotations",
        kind: "message",
        T: CX,
        repeated: !0
      }, {
        no: 17,
        name: "commit_source",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bX = ws.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsResponse", []),
      wX = ws.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsRequest", () => [{
        no: 1,
        name: "changes",
        kind: "message",
        T: AX,
        repeated: !0
      }]),
      AX = ws.makeMessageType("aiserver.v1.AiCodeChange", () => [{
        no: 1,
        name: "change_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "metadata",
        kind: "message",
        T: dQ,
        repeated: !0
      }, {
        no: 4,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "total_lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "total_lines_deleted",
        kind: "scalar",
        T: 5
      }]),
      OX = ws.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsResponse", []),
      MX = ws.makeMessageType("aiserver.v1.ReportProcessMetricsRequest", () => [{
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "window_seq",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "rows",
        kind: "message",
        T: PX,
        repeated: !0
      }, {
        no: 7,
        name: "os",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "os_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "arch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "client_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "client_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      PX = ws.makeMessageType("aiserver.v1.ProcessMetricsRowRequest", () => [{
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "extension_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "cpu_time_ms_sample",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 7,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 8,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 9,
        name: "process_name_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      DX = ws.makeMessageType("aiserver.v1.ReportProcessMetricsResponse", []),
      UX = ws.makeMessageType("aiserver.v1.ReportProcessMetricsV2Request", () => [{
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "rows",
        kind: "message",
        T: FX,
        repeated: !0
      }, {
        no: 6,
        name: "os",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "arch",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "client_version",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "origin",
        kind: "scalar",
        T: 9
      }]),
      FX = ws.makeMessageType("aiserver.v1.ProcessMetricsV2RowRequest", () => [{
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "process_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "extension_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "process_name_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "sample_cpu_time_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 7,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 8,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 9,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 10,
        name: "memory_during_sample_peak_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 11,
        name: "cpu_during_sample_peak_pct",
        kind: "scalar",
        T: 1
      }, {
        no: 12,
        name: "argv",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 13,
        name: "owner_agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 14,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "renderer_role",
        kind: "scalar",
        T: 9
      }]),
      LX = ws.makeMessageType("aiserver.v1.ReportProcessMetricsV2Response", []),
      xX = ws.makeMessageType("aiserver.v1.ReportSandProcessMetricsRequest", () => [{
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "sample_seqno",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "rows",
        kind: "message",
        T: GX,
        repeated: !0
      }, {
        no: 7,
        name: "os",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "os_version",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "arch",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "client_version",
        kind: "scalar",
        T: 9
      }, {
        no: 11,
        name: "client_id",
        kind: "scalar",
        T: 9
      }]),
      GX = ws.makeMessageType("aiserver.v1.SandProcessMetricsRowRequest", () => [{
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "process_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "process_name_hash",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "sample_cpu_time_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 7,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 8,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 9,
        name: "memory_during_sample_peak_mb",
        kind: "scalar",
        T: 1
      }, {
        no: 10,
        name: "cpu_during_sample_peak_pct",
        kind: "scalar",
        T: 1
      }]),
      BX = ws.makeMessageType("aiserver.v1.ReportSandProcessMetricsResponse", []),
      qX = ws.makeMessageType("aiserver.v1.ReportClientNumericMetricsRequest", () => [{
        no: 1,
        name: "metrics",
        kind: "message",
        T: VX,
        repeated: !0
      }]),
      VX = ws.makeMessageType("aiserver.v1.ClientNumericMetric", () => [{
        no: 1,
        name: "metric",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 1
      }, {
        no: 3,
        name: "session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "ff_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "timestamp_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "client_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "os",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "enabled_extensions_hash",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "ff_resolved",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "extensions_resolved",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "window_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "module_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "module_channel",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "serving",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      WX = ws.makeMessageType("aiserver.v1.ReportClientNumericMetricsResponse", []),
      HX = ws.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 3,
        name: "git_upstream_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "composer_id",
        kind: "scalar",
        T: 9
      }]),
      $X = ws.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryResponse", () => [{
        no: 1,
        name: "saved_memory",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "knowledge_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      KX = ws.makeMessageType("aiserver.v1.KnowledgeBaseAddRequest", () => [{
        no: 1,
        name: "knowledge",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "git_origin",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "composer_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      jX = ws.makeMessageType("aiserver.v1.KnowledgeBaseAddResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }]),
      YX = ws.makeMessageType("aiserver.v1.KnowledgeBaseRemoveRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }]),
      JX = ws.makeMessageType("aiserver.v1.KnowledgeBaseRemoveResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      zX = ws.makeMessageType("aiserver.v1.KnowledgeBaseUpdateRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "knowledge",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
      }]),
      XX = ws.makeMessageType("aiserver.v1.KnowledgeBaseUpdateResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      QX = ws.makeMessageType("aiserver.v1.KnowledgeBaseListRequest", () => [{
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 2,
        name: "git_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      ZX = ws.makeMessageType("aiserver.v1.KnowledgeBaseListResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "all_results",
        kind: "message",
        T: eQ,
        repeated: !0
      }]),
      eQ = ws.makeMessageType("aiserver.v1.KnowledgeBaseListResponse.Item", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "knowledge",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "is_generated",
        kind: "scalar",
        T: 8
      }], {
        localName: "KnowledgeBaseListResponse_Item"
      }),
      aQ = ws.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: mD,
        repeated: !0
      }, {
        no: 3,
        name: "git_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "tagged_filenames",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      nQ = ws.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationResponse", () => [{
        no: 1,
        name: "knowledge_items",
        kind: "message",
        T: wD,
        repeated: !0
      }]),
      tQ = ws.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest", () => [{
        no: 1,
        name: "commands",
        kind: "message",
        T: sQ,
        repeated: !0
      }]),
      sQ = ws.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest.Command", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 2
      }, {
        no: 3,
        name: "cwd",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "InferBackgroundComposerScriptsRequest_Command"
      }),
      oQ = ws.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse", () => [{
        no: 1,
        name: "install_script",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_script",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "terminals",
        kind: "message",
        T: rQ,
        repeated: !0
      }]),
      rQ = ws.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
      }], {
        localName: "InferBackgroundComposerScriptsResponse_Terminal"
      }),
      iQ = ws.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkRequest", []),
      mQ = ws.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkResponse", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }]),
      dQ = ws.makeMessageType("aiserver.v1.ScoredAiCodeMetadata", () => [{
        no: 1,
        name: "file_extension",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "lines_added",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "lines_deleted",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "change_hashes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "file_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      lQ = ws.makeMessageType("aiserver.v1.SttConfig", () => [{
        no: 1,
        name: "language",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "keyterms",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]),
      pQ = ws.makeMessageType("aiserver.v1.SttAudioChunk", () => [{
        no: 1,
        name: "pcm16",
        kind: "scalar",
        T: 12
      }]),
      cQ = ws.makeMessageType("aiserver.v1.SttControl", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: ws.getEnumType(uQ)
      }]),
      uQ = ws.makeEnum("aiserver.v1.SttControl.Type", [{
        no: 0,
        name: "TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TYPE_STOP",
        localName: "STOP"
      }, {
        no: 2,
        name: "TYPE_CANCEL",
        localName: "CANCEL"
      }]),
      TQ = ws.makeMessageType("aiserver.v1.SttClientMessage", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: lQ,
        oneof: "payload"
      }, {
        no: 2,
        name: "audio",
        kind: "message",
        T: pQ,
        oneof: "payload"
      }, {
        no: 3,
        name: "control",
        kind: "message",
        T: cQ,
        oneof: "payload"
      }]),
      _Q = ws.makeMessageType("aiserver.v1.SttServerMessage", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "is_final",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "kind",
        kind: "enum",
        T: ws.getEnumType(gQ)
      }]),
      gQ = ws.makeEnum("aiserver.v1.SttServerMessage.Kind", [{
        no: 0,
        name: "KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "KIND_PARTIAL",
        localName: "PARTIAL"
      }, {
        no: 2,
        name: "KIND_SEGMENT",
        localName: "SEGMENT"
      }, {
        no: 3,
        name: "KIND_FINAL",
        localName: "FINAL"
      }])