uJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerToolCall", () => [{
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
      pJ = Uu.makeMessageType("aiserver.v1.ComposerEnhancerToolResult", () => [{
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
      TJ = Uu.makeMessageType("aiserver.v1.FindBugsRequest", () => [{
        no: 1,
        name: "current_file",
        kind: "message",
        T: G_
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Y_
      }]),
      _J = Uu.makeMessageType("aiserver.v1.FindBugsResponse", () => [{
        no: 1,
        name: "bug",
        kind: "message",
        T: gJ,
        opt: !0
      }]),
      gJ = Uu.makeMessageType("aiserver.v1.FindBugsResponse.Bug", () => [{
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
      kJ = Uu.makeMessageType("aiserver.v1.WriteGitCommitMessageRequest", () => [{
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
        T: X_
      }, {
        no: 4,
        name: "api_key_credentials",
        kind: "message",
        T: qb,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: jb,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: $b,
        oneof: "credentials"
      }]),
      fJ = Uu.makeMessageType("aiserver.v1.WriteGitCommitMessageResponse", () => [{
        no: 1,
        name: "commit_message",
        kind: "scalar",
        T: 9
      }]),
      hJ = Uu.makeMessageType("aiserver.v1.WriteGitBranchNameRequest", () => [{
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
        T: qb,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: jb,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: $b,
        oneof: "credentials"
      }]),
      vJ = Uu.makeMessageType("aiserver.v1.WriteGitBranchNameResponse", () => [{
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }]),
      yJ = Uu.makeMessageType("aiserver.v1.KeepComposerCacheWarmRequest", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: $$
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
      EJ = Uu.makeMessageType("aiserver.v1.KeepComposerCacheWarmResponse", () => [{
        no: 1,
        name: "did_keep_warm",
        kind: "scalar",
        T: 8
      }]),
      SJ = Uu.makeMessageType("aiserver.v1.GetDiffReviewRequest", () => [{
        no: 1,
        name: "diffs",
        kind: "message",
        T: NJ,
        repeated: !0
      }, {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      NJ = Uu.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunks",
        kind: "message",
        T: IJ,
        repeated: !0
      }], {
        localName: "GetDiffReviewRequest_SimpleFileDiff"
      }),
      IJ = Uu.makeMessageType("aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk", () => [{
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
        T: w_
      }, {
        no: 4,
        name: "new_range",
        kind: "message",
        T: w_
      }], {
        localName: "GetDiffReviewRequest_SimpleFileDiff_Chunk"
      }),
      RJ = Uu.makeMessageType("aiserver.v1.StreamDiffReviewResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: wJ,
        oneof: "response"
      }]),
      wJ = Uu.makeMessageType("aiserver.v1.SemanticDiffGroups", () => [{
        no: 1,
        name: "groups",
        kind: "message",
        T: bJ,
        repeated: !0
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      bJ = Uu.makeMessageType("aiserver.v1.SemanticDiffGroup", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diffs",
        kind: "message",
        T: CJ,
        repeated: !0
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
      }]),
      CJ = Uu.makeMessageType("aiserver.v1.SemanticDiffReference", () => [{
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
      OJ = Uu.makeMessageType("aiserver.v1.StreamDiffReviewByFileResponse", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9,
        oneof: "response"
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: MJ,
        oneof: "response"
      }]),
      MJ = Uu.makeMessageType("aiserver.v1.SemanticFileGroups", () => [{
        no: 1,
        name: "groups",
        kind: "message",
        T: PJ,
        repeated: !0
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      PJ = Uu.makeMessageType("aiserver.v1.SemanticFileGroup", () => [{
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
      AJ = Uu.makeMessageType("aiserver.v1.CountTokensRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: Qx,
        repeated: !0
      }, {
        no: 2,
        name: "model_name",
        kind: "scalar",
        T: 9
      }]),
      DJ = Uu.makeMessageType("aiserver.v1.ContextItemTokenDetail", () => [{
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
      xJ = Uu.makeMessageType("aiserver.v1.CountTokensResponse", () => [{
        no: 1,
        name: "count",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "token_details",
        kind: "message",
        T: DJ,
        repeated: !0
      }]),
      UJ = Uu.makeMessageType("aiserver.v1.GetModelLabelsRequest", []),
      FJ = Uu.makeMessageType("aiserver.v1.GetModelLabelsResponse", () => [{
        no: 1,
        name: "model_labels",
        kind: "message",
        T: LJ,
        repeated: !0
      }]),
      LJ = Uu.makeMessageType("aiserver.v1.GetModelLabelsResponse.ModelLabel", () => [{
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
      BJ = Uu.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeRequest", []),
      GJ = Uu.makeMessageType("aiserver.v1.GetLastDefaultModelNudgeResponse", () => [{
        no: 1,
        name: "nudge_date",
        kind: "scalar",
        T: 9
      }]),
      qJ = Uu.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataRequest", () => [{
        no: 1,
        name: "startup_opportunity",
        kind: "enum",
        T: Uu.getEnumType(jJ)
      }, {
        no: 2,
        name: "current_model",
        kind: "message",
        T: Yb
      }]),
      jJ = Uu.makeEnum("aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity", [{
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
      $J = Uu.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse", () => [{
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
        T: YJ
      }, {
        no: 6,
        name: "application_open_model_switch",
        kind: "message",
        T: VJ
      }]),
      YJ = Uu.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel", () => [{
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parameters",
        kind: "message",
        T: Vb,
        repeated: !0
      }], {
        localName: "GetDefaultModelNudgeDataResponse_InitialModel"
      }),
      VJ = Uu.makeMessageType("aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch", () => [{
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
        T: YJ
      }], {
        localName: "GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch"
      }),
      JJ = Uu.makeMessageType("aiserver.v1.GetDefaultModelRequest", []),
      KJ = Uu.makeMessageType("aiserver.v1.GetDefaultModelResponse", () => [{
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
      WJ = Uu.makeMessageType("aiserver.v1.CloudSetupBlockerAction", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9,
        oneof: "action"
      }, {
        no: 2,
        name: "open_privacy_settings",
        kind: "message",
        T: fT,
        oneof: "action"
      }, {
        no: 3,
        name: "open_github_connect",
        kind: "message",
        T: fT,
        oneof: "action"
      }, {
        no: 4,
        name: "open_repo_picker",
        kind: "message",
        T: fT,
        oneof: "action"
      }]),
      HJ = Uu.makeMessageType("aiserver.v1.CloudSetupBlocker", () => [{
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
        T: WJ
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
      zJ = Uu.makeMessageType("aiserver.v1.GetCloudSetupBlockersRequest", () => [{
        no: 1,
        name: "selected_target_repo_url",
        kind: "scalar",
        T: 9
      }]),
      ZJ = Uu.makeMessageType("aiserver.v1.GetCloudSetupBlockersResponse", () => [{
        no: 1,
        name: "pending",
        kind: "message",
        T: HJ,
        repeated: !0
      }, {
        no: 2,
        name: "completed",
        kind: "message",
        T: HJ,
        repeated: !0
      }]),
      XJ = Uu.makeMessageType("aiserver.v1.TestBedrockCredentialsRequest", () => [{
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
      QJ = Uu.makeMessageType("aiserver.v1.TestBedrockCredentialsResponse", () => [{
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
      eK = Uu.makeMessageType("aiserver.v1.CommitLineRange", () => [{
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
      nK = Uu.makeMessageType("aiserver.v1.RangeGroup", () => [{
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
        T: eK,
        repeated: !0
      }, {
        no: 5,
        name: "request_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      aK = Uu.makeMessageType("aiserver.v1.FileRangeAnnotations", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "groups",
        kind: "message",
        T: nK,
        repeated: !0
      }]),
      tK = Uu.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsRequest", () => [{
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
        T: aK,
        repeated: !0
      }, {
        no: 17,
        name: "commit_source",
        kind: "scalar",
        T: 9,
        opt: !0
      }]),
      sK = Uu.makeMessageType("aiserver.v1.ReportCommitAiAnalyticsResponse", []),
      oK = Uu.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsRequest", () => [{
        no: 1,
        name: "changes",
        kind: "message",
        T: rK,
        repeated: !0
      }]),
      rK = Uu.makeMessageType("aiserver.v1.AiCodeChange", () => [{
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
        T: BK,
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
      iK = Uu.makeMessageType("aiserver.v1.ReportAiCodeChangeMetricsResponse", []),
      mK = Uu.makeMessageType("aiserver.v1.ReportProcessMetricsRequest", () => [{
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
        T: lK,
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
      lK = Uu.makeMessageType("aiserver.v1.ProcessMetricsRowRequest", () => [{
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
      cK = Uu.makeMessageType("aiserver.v1.ReportProcessMetricsResponse", []),
      dK = Uu.makeMessageType("aiserver.v1.ReportProcessMetricsV2Request", () => [{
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
        T: uK,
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
      uK = Uu.makeMessageType("aiserver.v1.ProcessMetricsV2RowRequest", () => [{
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
      pK = Uu.makeMessageType("aiserver.v1.ReportProcessMetricsV2Response", []),
      TK = Uu.makeMessageType("aiserver.v1.ReportSandProcessMetricsRequest", () => [{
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
        T: _K,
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
      _K = Uu.makeMessageType("aiserver.v1.SandProcessMetricsRowRequest", () => [{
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
      gK = Uu.makeMessageType("aiserver.v1.ReportSandProcessMetricsResponse", []),
      kK = Uu.makeMessageType("aiserver.v1.ReportClientNumericMetricsRequest", () => [{
        no: 1,
        name: "metrics",
        kind: "message",
        T: fK,
        repeated: !0
      }]),
      fK = Uu.makeMessageType("aiserver.v1.ClientNumericMetric", () => [{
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
      hK = Uu.makeMessageType("aiserver.v1.ReportClientNumericMetricsResponse", []),
      vK = Uu.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: LC,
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
      yK = Uu.makeMessageType("aiserver.v1.PotentiallyGenerateMemoryResponse", () => [{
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
      EK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseAddRequest", () => [{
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
      SK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseAddResponse", () => [{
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
      NK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseRemoveRequest", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }]),
      IK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseRemoveResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      RK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseUpdateRequest", () => [{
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
      wK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseUpdateResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]),
      bK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseListRequest", () => [{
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
      CK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseListResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "all_results",
        kind: "message",
        T: OK,
        repeated: !0
      }]),
      OK = Uu.makeMessageType("aiserver.v1.KnowledgeBaseListResponse.Item", () => [{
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
      MK = Uu.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "conversation",
        kind: "message",
        T: LC,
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
      PK = Uu.makeMessageType("aiserver.v1.FetchRelevantKnowledgeForConversationResponse", () => [{
        no: 1,
        name: "knowledge_items",
        kind: "message",
        T: oO,
        repeated: !0
      }]),
      AK = Uu.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest", () => [{
        no: 1,
        name: "commands",
        kind: "message",
        T: DK,
        repeated: !0
      }]),
      DK = Uu.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsRequest.Command", () => [{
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
      xK = Uu.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse", () => [{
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
        T: UK,
        repeated: !0
      }]),
      UK = Uu.makeMessageType("aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal", () => [{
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
      FK = Uu.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkRequest", []),
      LK = Uu.makeMessageType("aiserver.v1.GetBackgroundComposerFeedbackLinkResponse", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }]),
      BK = Uu.makeMessageType("aiserver.v1.ScoredAiCodeMetadata", () => [{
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
      GK = Uu.makeMessageType("aiserver.v1.SttConfig", () => [{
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
      qK = Uu.makeMessageType("aiserver.v1.SttAudioChunk", () => [{
        no: 1,
        name: "pcm16",
        kind: "scalar",
        T: 12
      }]),
      jK = Uu.makeMessageType("aiserver.v1.SttControl", () => [{
        no: 1,
        name: "type",
        kind: "enum",
        T: Uu.getEnumType($K)
      }]),
      $K = Uu.makeEnum("aiserver.v1.SttControl.Type", [{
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
      YK = Uu.makeMessageType("aiserver.v1.SttClientMessage", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: GK,
        oneof: "payload"
      }, {
        no: 2,
        name: "audio",
        kind: "message",
        T: qK,
        oneof: "payload"
      }, {
        no: 3,
        name: "control",
        kind: "message",
        T: jK,
        oneof: "payload"
      }]),
      VK = Uu.makeMessageType("aiserver.v1.SttServerMessage", () => [{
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
        T: Uu.getEnumType(JK)
      }]),
      JK = Uu.makeEnum("aiserver.v1.SttServerMessage.Kind", [{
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