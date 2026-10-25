fW = L({
    "selected_context_pb.js"() {
      "use strict";

      E(), hr(), r6e(), xtt(), Dtt(), UBt(), wTr = x.makeEnum("agent.v1.SelectedPluginCapabilityType", [{
        no: 0,
        name: "SELECTED_PLUGIN_CAPABILITY_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SELECTED_PLUGIN_CAPABILITY_TYPE_COMMAND",
        localName: "COMMAND"
      }, {
        no: 2,
        name: "SELECTED_PLUGIN_CAPABILITY_TYPE_SKILL",
        localName: "SKILL"
      }, {
        no: 3,
        name: "SELECTED_PLUGIN_CAPABILITY_TYPE_SUBAGENT",
        localName: "SUBAGENT"
      }]), jBt = x.makeMessageType("agent.v1.SelectedImage", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 8,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 9,
        name: "blob_id_with_data",
        kind: "message",
        T: c$o,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: Vsi,
        oneof: "data_or_blob_id"
      }, {
        no: 2,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "dimension",
        kind: "message",
        T: u$o
      }, {
        no: 7,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), c$o = x.makeMessageType("agent.v1.SelectedImage.BlobIdWithData", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 12
      }], {
        localName: "SelectedImage_BlobIdWithData"
      }), u$o = x.makeMessageType("agent.v1.SelectedImage.Dimension", () => [{
        no: 1,
        name: "width",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "height",
        kind: "scalar",
        T: 5
      }], {
        localName: "SelectedImage_Dimension"
      }), Vsi = x.makeMessageType("agent.v1.PromptUploadRef", () => [{
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
      }]), Xgn = x.makeMessageType("agent.v1.SelectedDocument", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 8,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 9,
        name: "blob_id_with_data",
        kind: "message",
        T: zOd,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: Vsi,
        oneof: "data_or_blob_id"
      }, {
        no: 2,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "filename",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "path",
        kind: "scalar",
        T: 9
      }]), zOd = x.makeMessageType("agent.v1.SelectedDocument.BlobIdWithData", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 12
      }], {
        localName: "SelectedDocument_BlobIdWithData"
      }), Ksi = x.makeMessageType("agent.v1.SelectedVideo", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 8,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }, {
        no: 9,
        name: "blob_id_with_data",
        kind: "message",
        T: VOd,
        oneof: "data_or_blob_id"
      }, {
        no: 11,
        name: "signed_url",
        kind: "message",
        T: d$o,
        oneof: "data_or_blob_id"
      }, {
        no: 2,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "fps",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 7,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "filename",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "materialize_to_filesystem",
        kind: "scalar",
        T: 8
      }]), VOd = x.makeMessageType("agent.v1.SelectedVideo.BlobIdWithData", () => [{
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 12
      }], {
        localName: "SelectedVideo_BlobIdWithData"
      }), d$o = x.makeMessageType("agent.v1.SelectedVideo.SignedUrl", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "expires_at_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "refresh_after_unix_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "SelectedVideo_SignedUrl"
      }), KOd = x.makeMessageType("agent.v1.ExtraContextEntry", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9,
        oneof: "data_or_blob_id"
      }, {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data_or_blob_id"
      }]), YOd = x.makeMessageType("agent.v1.SelectedFile", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), $Bt = x.makeMessageType("agent.v1.SelectedCodeSelection", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "range",
        kind: "message",
        T: i6e
      }]), XOd = x.makeMessageType("agent.v1.SelectedTerminal", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), h$o = x.makeMessageType("agent.v1.SelectedTerminalSelection", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "range",
        kind: "message",
        T: i6e
      }]), QOd = x.makeMessageType("agent.v1.SelectedFolder", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "directory_tree",
        kind: "message",
        T: sgn
      }]), CTr = x.makeMessageType("agent.v1.SelectedExternalLink", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "pdf_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "is_pdf",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "filename",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        opt: !0
      }]), p$o = x.makeMessageType("agent.v1.SelectedCursorRule", () => [{
        no: 1,
        name: "rule",
        kind: "message",
        T: Kde
      }]), m$o = x.makeMessageType("agent.v1.SelectedGitDiff", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), TTr = x.makeMessageType("agent.v1.SelectedGitDiffFromBranchToMain", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), f$o = x.makeMessageType("agent.v1.SelectedGitCommit", () => [{
        no: 1,
        name: "sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "diff",
        kind: "scalar",
        T: 9
      }]), ZOd = x.makeMessageType("agent.v1.SelectedPullRequest", () => [{
        no: 1,
        name: "number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "folder_path",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "summary_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        opt: !0
      }]), g$o = x.makeMessageType("agent.v1.SelectedGitPRDiffSelection", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "end_line",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "diff_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        opt: !0
      }]), JOd = x.makeMessageType("agent.v1.SelectedPluginCapabilityRef", () => [{
        no: 1,
        name: "plugin_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "capability_type",
        kind: "enum",
        T: x.getEnumType(wTr)
      }, {
        no: 3,
        name: "source_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "snapshot_token",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "resolved_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), V$e = x.makeMessageType("agent.v1.SelectedCursorCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "plugin_capability",
        kind: "message",
        T: JOd,
        opt: !0
      }, {
        no: 4,
        name: "full_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "display_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), e6d = x.makeMessageType("agent.v1.SelectedDocumentation", () => [{
        no: 1,
        name: "doc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), Ysi = x.makeMessageType("agent.v1.SelectedPastChat", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), v$o = x.makeMessageType("agent.v1.RecentAgent", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "overview",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), _$o = x.makeMessageType("agent.v1.RecentAgentsContext", () => [{
        no: 1,
        name: "recent_agents",
        kind: "message",
        T: v$o,
        repeated: !0
      }]), t6d = x.makeMessageType("agent.v1.CallFrame", () => [{
        no: 1,
        name: "function_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "line_number",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "column_number",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), n6d = x.makeMessageType("agent.v1.StackTrace", () => [{
        no: 1,
        name: "call_frames",
        kind: "message",
        T: t6d,
        repeated: !0
      }, {
        no: 2,
        name: "raw_stack_trace",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), i6d = x.makeMessageType("agent.v1.SelectedConsoleLog", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 1
      }, {
        no: 3,
        name: "level",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "client_name",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "stack_trace",
        kind: "message",
        T: n6d,
        opt: !0
      }, {
        no: 7,
        name: "object_data_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), r6d = x.makeMessageType("agent.v1.SelectedUIElement", () => [{
        no: 1,
        name: "element",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "xpath",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "text_content",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "extra",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "component",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "component_props_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), b$o = x.makeMessageType("agent.v1.SelectedSubagent", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), y$o = x.makeMessageType("agent.v1.SelectedBrowser", () => [{
        no: 1,
        name: "browser_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "page_title",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), HBt = x.makeMessageType("agent.v1.SelectedAgenticGitActionCommitParams", () => [{
        no: 1,
        name: "files_to_commit",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "files_to_exclude_from_commit",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "should_stage_all_changes",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "create_pr_draft",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "files_to_commit_with_status",
        kind: "message",
        T: ETr,
        repeated: !0
      }, {
        no: 6,
        name: "files_to_exclude_from_commit_with_status",
        kind: "message",
        T: ETr,
        repeated: !0
      }]), S$o = x.makeMessageType("agent.v1.SelectedAgenticGitActionCreateBranchParams", []), ETr = x.makeMessageType("agent.v1.SelectedAgenticGitFileWithStatus", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Xsi = x.makeMessageType("agent.v1.SelectedAgenticGitActionPushParams", () => [{
        no: 1,
        name: "files_to_push",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "create_pr_draft",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), k$o = x.makeMessageType("agent.v1.SelectedAgenticGitActionFixMergeConflictsParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), w$o = x.makeMessageType("agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), s6d = x.makeMessageType("agent.v1.SelectedAgenticGitActionUpdateBranchParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), ITr = x.makeMessageType("agent.v1.SelectedAgenticGitActionPullLocallyParams", () => [{
        no: 1,
        name: "remote_branch",
        kind: "scalar",
        T: 9
      }]), Fte = x.makeMessageType("agent.v1.SelectedAgenticGitAction", () => [{
        no: 2,
        name: "commit_params",
        kind: "message",
        T: HBt,
        oneof: "params"
      }, {
        no: 6,
        name: "commit_and_push_params",
        kind: "message",
        T: HBt,
        oneof: "params"
      }, {
        no: 3,
        name: "push_params",
        kind: "message",
        T: Xsi,
        oneof: "params"
      }, {
        no: 7,
        name: "create_pr_params",
        kind: "message",
        T: Xsi,
        oneof: "params"
      }, {
        no: 8,
        name: "create_pr_with_changes_params",
        kind: "message",
        T: HBt,
        oneof: "params"
      }, {
        no: 4,
        name: "fix_merge_conflicts_params",
        kind: "message",
        T: k$o,
        oneof: "params"
      }, {
        no: 11,
        name: "babysit_pr_in_cloud_params",
        kind: "message",
        T: w$o,
        oneof: "params"
      }, {
        no: 14,
        name: "apply_locally_params",
        kind: "message",
        T: ITr,
        oneof: "params"
      }, {
        no: 15,
        name: "checkout_branch_params",
        kind: "message",
        T: ITr,
        oneof: "params"
      }, {
        no: 12,
        name: "create_branch_and_commit_params",
        kind: "message",
        T: HBt,
        oneof: "params"
      }, {
        no: 13,
        name: "create_branch_commit_and_push_params",
        kind: "message",
        T: HBt,
        oneof: "params"
      }, {
        no: 16,
        name: "update_branch_params",
        kind: "message",
        T: s6d,
        oneof: "params"
      }, {
        no: 17,
        name: "create_branch_params",
        kind: "message",
        T: S$o,
        oneof: "params"
      }, {
        no: 5,
        name: "branch_context",
        kind: "message",
        T: C$o,
        opt: !0
      }, {
        no: 9,
        name: "path_to_template_file",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "path_to_template_dir",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), C$o = x.makeMessageType("agent.v1.SelectedGitBranchContext", () => [{
        no: 1,
        name: "current_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "agent_branch_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Xse = x.makeMessageType("agent.v1.SelectedContext", () => [{
        no: 1,
        name: "selected_images",
        kind: "message",
        T: jBt,
        repeated: !0
      }, {
        no: 2,
        name: "invocation_context",
        kind: "message",
        T: xTr,
        opt: !0
      }, {
        no: 3,
        name: "extra_context",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 16,
        name: "extra_context_entries",
        kind: "message",
        T: KOd,
        repeated: !0
      }, {
        no: 4,
        name: "files",
        kind: "message",
        T: YOd,
        repeated: !0
      }, {
        no: 5,
        name: "code_selections",
        kind: "message",
        T: $Bt,
        repeated: !0
      }, {
        no: 6,
        name: "terminals",
        kind: "message",
        T: XOd,
        repeated: !0
      }, {
        no: 7,
        name: "terminal_selections",
        kind: "message",
        T: h$o,
        repeated: !0
      }, {
        no: 8,
        name: "folders",
        kind: "message",
        T: QOd,
        repeated: !0
      }, {
        no: 9,
        name: "external_links",
        kind: "message",
        T: CTr,
        repeated: !0
      }, {
        no: 10,
        name: "cursor_rules",
        kind: "message",
        T: p$o,
        repeated: !0
      }, {
        no: 18,
        name: "git_diff",
        kind: "message",
        T: m$o,
        opt: !0
      }, {
        no: 11,
        name: "git_diff_from_branch_to_main",
        kind: "message",
        T: TTr,
        opt: !0
      }, {
        no: 12,
        name: "cursor_commands",
        kind: "message",
        T: V$e,
        repeated: !0
      }, {
        no: 13,
        name: "documentations",
        kind: "message",
        T: e6d,
        repeated: !0
      }, {
        no: 14,
        name: "ui_elements",
        kind: "message",
        T: r6d,
        repeated: !0
      }, {
        no: 15,
        name: "console_logs",
        kind: "message",
        T: i6d,
        repeated: !0
      }, {
        no: 17,
        name: "git_commits",
        kind: "message",
        T: f$o,
        repeated: !0
      }, {
        no: 19,
        name: "past_chats",
        kind: "message",
        T: Ysi,
        repeated: !0
      }, {
        no: 20,
        name: "git_pr_diff_selections",
        kind: "message",
        T: g$o,
        repeated: !0
      }, {
        no: 21,
        name: "selected_pull_requests",
        kind: "message",
        T: ZOd,
        repeated: !0
      }, {
        no: 22,
        name: "selected_subagents",
        kind: "message",
        T: b$o,
        repeated: !0
      }, {
        no: 23,
        name: "selected_videos",
        kind: "message",
        T: Ksi,
        repeated: !0
      }, {
        no: 24,
        name: "selected_browsers",
        kind: "message",
        T: y$o,
        repeated: !0
      }, {
        no: 25,
        name: "selected_documents",
        kind: "message",
        T: Xgn,
        repeated: !0
      }, {
        no: 26,
        name: "selected_skills",
        kind: "message",
        T: Kgn,
        repeated: !0
      }, {
        no: 27,
        name: "recent_agents_context",
        kind: "message",
        T: _$o,
        opt: !0
      }, {
        no: 34,
        name: "selected_agentic_git_action",
        kind: "message",
        T: Fte,
        opt: !0
      }]), xTr = x.makeMessageType("agent.v1.InvocationContext", () => [{
        no: 1,
        name: "slack_thread",
        kind: "message",
        T: o6d,
        oneof: "data"
      }, {
        no: 2,
        name: "github_pr",
        kind: "message",
        T: l6d,
        oneof: "data"
      }, {
        no: 3,
        name: "ide_state",
        kind: "message",
        T: T$o,
        oneof: "data"
      }, {
        no: 4,
        name: "microsoft_teams_thread",
        kind: "message",
        T: a6d,
        oneof: "data"
      }, {
        no: 10,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data"
      }]), o6d = x.makeMessageType("agent.v1.InvocationContext.SlackThread", () => [{
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "channel_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "channel_purpose",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "channel_topic",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "sender_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "sender_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "sender_type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "is_directly_addressed",
        kind: "scalar",
        T: 8,
        opt: !0
      }], {
        localName: "InvocationContext_SlackThread"
      }), a6d = x.makeMessageType("agent.v1.InvocationContext.MicrosoftTeamsThread", () => [{
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "channel_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "team_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "channel_description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "team_description",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "InvocationContext_MicrosoftTeamsThread"
      }), l6d = x.makeMessageType("agent.v1.InvocationContext.GithubPR", () => [{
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
        name: "comments",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "ci_failures",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "code_tour_view",
        kind: "message",
        T: c6d,
        opt: !0
      }], {
        localName: "InvocationContext_GithubPR"
      }), c6d = x.makeMessageType("agent.v1.InvocationContext.GithubPR.CodeTourView", () => [{
        no: 1,
        name: "head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "current_revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "visible_section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "visible_step_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "path_scope_prefix",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "InvocationContext_GithubPR_CodeTourView"
      }), T$o = x.makeMessageType("agent.v1.InvocationContext.IdeState", () => [{
        no: 1,
        name: "visible_files",
        kind: "message",
        T: Qgn,
        repeated: !0
      }, {
        no: 2,
        name: "recently_viewed_files",
        kind: "message",
        T: Qgn,
        repeated: !0
      }, {
        no: 3,
        name: "currently_viewed_prs",
        kind: "message",
        T: I$o,
        repeated: !0
      }], {
        localName: "InvocationContext_IdeState"
      }), Qgn = x.makeMessageType("agent.v1.InvocationContext.IdeState.File", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "cursor_position",
        kind: "message",
        T: E$o,
        opt: !0
      }, {
        no: 4,
        name: "total_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "active_command",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "InvocationContext_IdeState_File"
      }), E$o = x.makeMessageType("agent.v1.InvocationContext.IdeState.File.CursorPosition", () => [{
        no: 1,
        name: "line",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "InvocationContext_IdeState_File_CursorPosition"
      }), I$o = x.makeMessageType("agent.v1.InvocationContext.IdeState.ViewedPullRequest", () => [{
        no: 1,
        name: "number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "folder_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "summary_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "InvocationContext_IdeState_ViewedPullRequest"
      });
    }
  }),
  $tt,
  Htt,
  Wtt,
  mD,
  F3,
  pZ = L({
    "requested_model_pb.js"() {
      "use strict";

      E(), hr(), $tt = x.makeMessageType("agent.v1.ApiKeyCredentials", () => [{
        no: 1,
        name: "api_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "base_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Htt = x.makeMessageType("agent.v1.AzureCredentials", () => [{
        no: 1,
        name: "api_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "base_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "deployment",
        kind: "scalar",
        T: 9
      }]), Wtt = x.makeMessageType("agent.v1.BedrockCredentials", () => [{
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
        name: "session_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), mD = x.makeMessageType("agent.v1.RequestedModel", () => [{
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "max_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "parameters",
        kind: "message",
        T: F3,
        repeated: !0
      }, {
        no: 4,
        name: "api_key_credentials",
        kind: "message",
        T: $tt,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: Htt,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: Wtt,
        oneof: "credentials"
      }, {
        no: 7,
        name: "built_in_model",
        kind: "scalar",
        T: 8
      }]), F3 = x.makeMessageType("agent.v1.RequestedModel.ModelParameterValue", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
      }], {
        localName: "RequestedModel_ModelParameterValue"
      });
    }
  }),
  a2,
  Zgn,
  cyt,
  x$o,
  pP,
  u6d,
  Yde,
  Ou,
  Xde,
  Jgn,
  Qsi,
  d6d,
  WBt,
  A$o,
  h6d,
  p6d,
  m6d,
  f6d,
  g6d,
  uyt,
  Zsi,
  Kke,
  dyt,
  R$o,
  v6d,
  _6d,
  b6d,
  y6d,
  S6d,
  Xm,
  k6d,
  w6d,
  C6d,
  T6d,
  E6d,
  P$o,
  gW,
  FI,
  ATr,
  M$o,
  RTr,
  D$o,
  I6d,
  N$o,
  L$o,
  O$o,
  PTr,
  Jsi,
  F$o,
  x6d,
  A6d,
  R6d,
  MTr,
  B$o,
  P6d,
  M6d,
  D6d,
  N6d,
  L6d,
  O6d,
  F6d,
  h6e,
  U$o,
  j$o,
  evn,
  DTr,
  B6d,
  U6d,
  j6d,
  $6d,
  H6d,
  W6d,
  G6d,
  NTr,
  LTr,
  OTr,
  FTr,
  tvn,
  $$o,
  nvn,
  H$o,
  BTr,
  q6d,
  z6d,
  GBt,
  W$o,
  G$o,
  UTr,
  V6d,
  qBt,
  q$o,
  z$o,
  Qk,
  V$o,
  K$o,
  eoi,
  hyt,
  jTr,
  Y$o,
  K6d,
  $Tr,
  HTr,
  toi,
  vW,
  zBt,
  Y6d,
  X6d,
  Q6d,
  X$o,
  Z6d,
  J6d,
  Q$o,
  WTr,
  GTr,
  Z$o,
  e5d,
  J$o,
  t5d,
  n5d,
  eHo,
  i5d,
  VBt,
  tHo,
  r5d,
  mg,
  s5d,
  noi,
  Cve,
  KBt,
  nHo,
  iHo,
  YBt,
  o5d,
  XBt,
  pyt,
  qTr,
  zTr,
  ioi,
  roi,
  rHo,
  sHo,
  oHo,
  VTr,
  aHo,
  lHo,
  soi,
  KTr,
  cHo,
  uHo,
  dHo,
  hHo,
  pHo,
  a5d,
  mHo,
  l5d,
  c5d,
  u5d,
  d5d,
  h5d,
  Ik,
  p5d,
  m5d,
  f5d,
  QBt,
  iO,
  g5d,
  Gtt