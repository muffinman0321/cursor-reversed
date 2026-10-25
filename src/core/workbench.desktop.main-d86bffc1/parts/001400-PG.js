PG = W({
    "selected_context_pb.js"() {
      "use strict";

      I(), yi(), j1e(), YUe(), C8e(), Dwt(), UJs = S.makeEnum("agent.v1.SelectedPluginCapabilityType", [{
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
      }]), Pwt = S.makeMessageType("agent.v1.SelectedImage", () => [{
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
        T: $Js,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: QNn,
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
        T: HJs
      }, {
        no: 7,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), $Js = S.makeMessageType("agent.v1.SelectedImage.BlobIdWithData", () => [{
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
      }), HJs = S.makeMessageType("agent.v1.SelectedImage.Dimension", () => [{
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
      }), QNn = S.makeMessageType("agent.v1.PromptUploadRef", () => [{
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
      }]), xGt = S.makeMessageType("agent.v1.SelectedDocument", () => [{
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
        T: CGu,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: QNn,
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
      }]), CGu = S.makeMessageType("agent.v1.SelectedDocument.BlobIdWithData", () => [{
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
      }), JNn = S.makeMessageType("agent.v1.SelectedVideo", () => [{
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
        T: TGu,
        oneof: "data_or_blob_id"
      }, {
        no: 11,
        name: "signed_url",
        kind: "message",
        T: WJs,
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
      }]), TGu = S.makeMessageType("agent.v1.SelectedVideo.BlobIdWithData", () => [{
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
      }), WJs = S.makeMessageType("agent.v1.SelectedVideo.SignedUrl", () => [{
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
      }), EGu = S.makeMessageType("agent.v1.ExtraContextEntry", () => [{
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
      }]), IGu = S.makeMessageType("agent.v1.SelectedFile", () => [{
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
      }]), Lwt = S.makeMessageType("agent.v1.SelectedCodeSelection", () => [{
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
        T: G1e
      }]), xGu = S.makeMessageType("agent.v1.SelectedTerminal", () => [{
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
      }]), GJs = S.makeMessageType("agent.v1.SelectedTerminalSelection", () => [{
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
        T: G1e
      }]), AGu = S.makeMessageType("agent.v1.SelectedFolder", () => [{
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
        T: _Ht
      }]), CGi = S.makeMessageType("agent.v1.SelectedExternalLink", () => [{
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
      }]), jJs = S.makeMessageType("agent.v1.SelectedCursorRule", () => [{
        no: 1,
        name: "rule",
        kind: "message",
        T: yte
      }]), VJs = S.makeMessageType("agent.v1.SelectedGitDiff", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), TGi = S.makeMessageType("agent.v1.SelectedGitDiffFromBranchToMain", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), qJs = S.makeMessageType("agent.v1.SelectedGitCommit", () => [{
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
      }]), RGu = S.makeMessageType("agent.v1.SelectedPullRequest", () => [{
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
      }]), zJs = S.makeMessageType("agent.v1.SelectedGitPRDiffSelection", () => [{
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
      }]), MGu = S.makeMessageType("agent.v1.SelectedPluginCapabilityRef", () => [{
        no: 1,
        name: "plugin_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "capability_type",
        kind: "enum",
        T: S.getEnumType(UJs)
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
      }]), wLe = S.makeMessageType("agent.v1.SelectedCursorCommand", () => [{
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
        T: MGu,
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
      }]), DGu = S.makeMessageType("agent.v1.SelectedDocumentation", () => [{
        no: 1,
        name: "doc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), e2n = S.makeMessageType("agent.v1.SelectedPastChat", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), KJs = S.makeMessageType("agent.v1.RecentAgent", () => [{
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
      }]), YJs = S.makeMessageType("agent.v1.RecentAgentsContext", () => [{
        no: 1,
        name: "recent_agents",
        kind: "message",
        T: KJs,
        repeated: !0
      }]), PGu = S.makeMessageType("agent.v1.CallFrame", () => [{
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
      }]), LGu = S.makeMessageType("agent.v1.StackTrace", () => [{
        no: 1,
        name: "call_frames",
        kind: "message",
        T: PGu,
        repeated: !0
      }, {
        no: 2,
        name: "raw_stack_trace",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), NGu = S.makeMessageType("agent.v1.SelectedConsoleLog", () => [{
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
        T: LGu,
        opt: !0
      }, {
        no: 7,
        name: "object_data_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), OGu = S.makeMessageType("agent.v1.SelectedUIElement", () => [{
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
      }]), XJs = S.makeMessageType("agent.v1.SelectedSubagent", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), ZJs = S.makeMessageType("agent.v1.SelectedBrowser", () => [{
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
      }]), AGt = S.makeMessageType("agent.v1.SelectedAgenticGitActionCommitParams", () => [{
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
        T: QJs,
        repeated: !0
      }, {
        no: 6,
        name: "files_to_exclude_from_commit_with_status",
        kind: "message",
        T: QJs,
        repeated: !0
      }]), FGu = S.makeMessageType("agent.v1.SelectedAgenticGitActionCreateBranchParams", []), QJs = S.makeMessageType("agent.v1.SelectedAgenticGitFileWithStatus", () => [{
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
      }]), JJs = S.makeMessageType("agent.v1.SelectedAgenticGitActionPushParams", () => [{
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
      }]), BGu = S.makeMessageType("agent.v1.SelectedAgenticGitActionFixMergeConflictsParams", () => [{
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
      }]), UGu = S.makeMessageType("agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), $Gu = S.makeMessageType("agent.v1.SelectedAgenticGitActionUpdateBranchParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), eeo = S.makeMessageType("agent.v1.SelectedAgenticGitActionPullLocallyParams", () => [{
        no: 1,
        name: "remote_branch",
        kind: "scalar",
        T: 9
      }]), t2n = S.makeMessageType("agent.v1.SelectedAgenticGitAction", () => [{
        no: 2,
        name: "commit_params",
        kind: "message",
        T: AGt,
        oneof: "params"
      }, {
        no: 6,
        name: "commit_and_push_params",
        kind: "message",
        T: AGt,
        oneof: "params"
      }, {
        no: 3,
        name: "push_params",
        kind: "message",
        T: JJs,
        oneof: "params"
      }, {
        no: 7,
        name: "create_pr_params",
        kind: "message",
        T: JJs,
        oneof: "params"
      }, {
        no: 8,
        name: "create_pr_with_changes_params",
        kind: "message",
        T: AGt,
        oneof: "params"
      }, {
        no: 4,
        name: "fix_merge_conflicts_params",
        kind: "message",
        T: BGu,
        oneof: "params"
      }, {
        no: 11,
        name: "babysit_pr_in_cloud_params",
        kind: "message",
        T: UGu,
        oneof: "params"
      }, {
        no: 14,
        name: "apply_locally_params",
        kind: "message",
        T: eeo,
        oneof: "params"
      }, {
        no: 15,
        name: "checkout_branch_params",
        kind: "message",
        T: eeo,
        oneof: "params"
      }, {
        no: 12,
        name: "create_branch_and_commit_params",
        kind: "message",
        T: AGt,
        oneof: "params"
      }, {
        no: 13,
        name: "create_branch_commit_and_push_params",
        kind: "message",
        T: AGt,
        oneof: "params"
      }, {
        no: 16,
        name: "update_branch_params",
        kind: "message",
        T: $Gu,
        oneof: "params"
      }, {
        no: 17,
        name: "create_branch_params",
        kind: "message",
        T: FGu,
        oneof: "params"
      }, {
        no: 5,
        name: "branch_context",
        kind: "message",
        T: HGu,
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
      }]), HGu = S.makeMessageType("agent.v1.SelectedGitBranchContext", () => [{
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
      }]), Ste = S.makeMessageType("agent.v1.SelectedContext", () => [{
        no: 1,
        name: "selected_images",
        kind: "message",
        T: Pwt,
        repeated: !0
      }, {
        no: 2,
        name: "invocation_context",
        kind: "message",
        T: EGi,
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
        T: EGu,
        repeated: !0
      }, {
        no: 4,
        name: "files",
        kind: "message",
        T: IGu,
        repeated: !0
      }, {
        no: 5,
        name: "code_selections",
        kind: "message",
        T: Lwt,
        repeated: !0
      }, {
        no: 6,
        name: "terminals",
        kind: "message",
        T: xGu,
        repeated: !0
      }, {
        no: 7,
        name: "terminal_selections",
        kind: "message",
        T: GJs,
        repeated: !0
      }, {
        no: 8,
        name: "folders",
        kind: "message",
        T: AGu,
        repeated: !0
      }, {
        no: 9,
        name: "external_links",
        kind: "message",
        T: CGi,
        repeated: !0
      }, {
        no: 10,
        name: "cursor_rules",
        kind: "message",
        T: jJs,
        repeated: !0
      }, {
        no: 18,
        name: "git_diff",
        kind: "message",
        T: VJs,
        opt: !0
      }, {
        no: 11,
        name: "git_diff_from_branch_to_main",
        kind: "message",
        T: TGi,
        opt: !0
      }, {
        no: 12,
        name: "cursor_commands",
        kind: "message",
        T: wLe,
        repeated: !0
      }, {
        no: 13,
        name: "documentations",
        kind: "message",
        T: DGu,
        repeated: !0
      }, {
        no: 14,
        name: "ui_elements",
        kind: "message",
        T: OGu,
        repeated: !0
      }, {
        no: 15,
        name: "console_logs",
        kind: "message",
        T: NGu,
        repeated: !0
      }, {
        no: 17,
        name: "git_commits",
        kind: "message",
        T: qJs,
        repeated: !0
      }, {
        no: 19,
        name: "past_chats",
        kind: "message",
        T: e2n,
        repeated: !0
      }, {
        no: 20,
        name: "git_pr_diff_selections",
        kind: "message",
        T: zJs,
        repeated: !0
      }, {
        no: 21,
        name: "selected_pull_requests",
        kind: "message",
        T: RGu,
        repeated: !0
      }, {
        no: 22,
        name: "selected_subagents",
        kind: "message",
        T: XJs,
        repeated: !0
      }, {
        no: 23,
        name: "selected_videos",
        kind: "message",
        T: JNn,
        repeated: !0
      }, {
        no: 24,
        name: "selected_browsers",
        kind: "message",
        T: ZJs,
        repeated: !0
      }, {
        no: 25,
        name: "selected_documents",
        kind: "message",
        T: xGt,
        repeated: !0
      }, {
        no: 26,
        name: "selected_skills",
        kind: "message",
        T: EGt,
        repeated: !0
      }, {
        no: 27,
        name: "recent_agents_context",
        kind: "message",
        T: YJs,
        opt: !0
      }, {
        no: 34,
        name: "selected_agentic_git_action",
        kind: "message",
        T: t2n,
        opt: !0
      }]), EGi = S.makeMessageType("agent.v1.InvocationContext", () => [{
        no: 1,
        name: "slack_thread",
        kind: "message",
        T: WGu,
        oneof: "data"
      }, {
        no: 2,
        name: "github_pr",
        kind: "message",
        T: jGu,
        oneof: "data"
      }, {
        no: 3,
        name: "ide_state",
        kind: "message",
        T: teo,
        oneof: "data"
      }, {
        no: 4,
        name: "microsoft_teams_thread",
        kind: "message",
        T: GGu,
        oneof: "data"
      }, {
        no: 10,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data"
      }]), WGu = S.makeMessageType("agent.v1.InvocationContext.SlackThread", () => [{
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
      }), GGu = S.makeMessageType("agent.v1.InvocationContext.MicrosoftTeamsThread", () => [{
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
      }), jGu = S.makeMessageType("agent.v1.InvocationContext.GithubPR", () => [{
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
        T: VGu,
        opt: !0
      }], {
        localName: "InvocationContext_GithubPR"
      }), VGu = S.makeMessageType("agent.v1.InvocationContext.GithubPR.CodeTourView", () => [{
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
      }), teo = S.makeMessageType("agent.v1.InvocationContext.IdeState", () => [{
        no: 1,
        name: "visible_files",
        kind: "message",
        T: RGt,
        repeated: !0
      }, {
        no: 2,
        name: "recently_viewed_files",
        kind: "message",
        T: RGt,
        repeated: !0
      }, {
        no: 3,
        name: "currently_viewed_prs",
        kind: "message",
        T: ieo,
        repeated: !0
      }], {
        localName: "InvocationContext_IdeState"
      }), RGt = S.makeMessageType("agent.v1.InvocationContext.IdeState.File", () => [{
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
        T: neo,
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
      }), neo = S.makeMessageType("agent.v1.InvocationContext.IdeState.File.CursorPosition", () => [{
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
      }), ieo = S.makeMessageType("agent.v1.InvocationContext.IdeState.ViewedPullRequest", () => [{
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
  A8e,
  R8e,
  M8e,
  LM,
  NM,
  Dq = W({
    "requested_model_pb.js"() {
      "use strict";

      I(), yi(), A8e = S.makeMessageType("agent.v1.ApiKeyCredentials", () => [{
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
      }]), R8e = S.makeMessageType("agent.v1.AzureCredentials", () => [{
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
      }]), M8e = S.makeMessageType("agent.v1.BedrockCredentials", () => [{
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
      }]), LM = S.makeMessageType("agent.v1.RequestedModel", () => [{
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
        T: NM,
        repeated: !0
      }, {
        no: 4,
        name: "api_key_credentials",
        kind: "message",
        T: A8e,
        oneof: "credentials"
      }, {
        no: 5,
        name: "azure_credentials",
        kind: "message",
        T: R8e,
        oneof: "credentials"
      }, {
        no: 6,
        name: "bedrock_credentials",
        kind: "message",
        T: M8e,
        oneof: "credentials"
      }, {
        no: 7,
        name: "built_in_model",
        kind: "scalar",
        T: 8
      }]), NM = S.makeMessageType("agent.v1.RequestedModel.ModelParameterValue", () => [{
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
  GE,
  MGt,
  htt,
  reo,
  UI,
  qGu,
  oTe,
  Jp,
  kte,
  DGt,
  n2n,
  zGu,
  Nwt,
  seo,
  KGu,
  YGu,
  XGu,
  ZGu,
  QGu,
  ptt,
  i2n,
  fhe,
  mtt,
  oeo,
  JGu,
  eju,
  tju,
  nju,
  iju,
  ng,
  rju,
  sju,
  oju,
  aju,
  cju,
  aeo,
  Pq,
  T1,
  IGi,
  ceo,
  xGi,
  leo,
  lju,
  ueo,
  deo,
  heo,
  AGi,
  r2n,
  peo,
  uju,
  dju,
  hju,
  RGi,
  meo,
  pju,
  mju,
  gju,
  fju,
  vju,
  _ju,
  bju,
  CLe,
  geo,
  feo,
  PGt,
  MGi,
  yju,
  Sju,
  kju,
  wju,
  Cju,
  Tju,
  Eju,
  DGi,
  PGi,
  LGi,
  NGi,
  LGt,
  veo,
  NGt,
  _eo,
  OGi,
  Iju,
  xju,
  Owt,
  beo,
  yeo,
  FGi,
  Aju,
  Fwt,
  Seo,
  keo,
  o0,
  Rju,
  weo,
  Ceo,
  Bwt,
  Teo,
  Eeo,
  Mju,
  BGi,
  UGi,
  s2n,
  LG,
  o2n,
  Dju,
  Pju,
  Lju,
  Ieo,
  Nju,
  Oju,
  xeo,
  $Gi,
  HGi,
  Aeo,
  Fju,
  Reo,
  Bju,
  Uju,
  Meo,
  $ju,
  OGt,
  Deo,
  Hju,
  ig,
  Wju,
  a2n,
  vhe,
  FGt,
  Peo,
  Leo,
  Uwt,
  Gju,
  $wt,
  gtt,
  WGi,
  GGi,
  c2n,
  l2n,
  Neo,
  Oeo,
  Feo,
  jGi,
  Beo,
  Ueo,
  u2n,
  VGi,
  $eo,
  Heo,
  Weo,
  Geo,
  jeo,
  jju,
  Veo,
  Vju,
  qju,
  zju,
  Kju,
  Yju,
  dy,
  Xju,
  Zju,
  Qju,
  Hwt,
  qD,
  Jju,
  D8e