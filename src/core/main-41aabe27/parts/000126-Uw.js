Uw = g({
    "selected_context_pb.js"() {
      "use strict";

      p(), U(), Io(), Zg(), uD(), ND(), ble = c.makeEnum("agent.v1.SelectedPluginCapabilityType", [{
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
      }]), Rle = c.makeMessageType("agent.v1.SelectedImage", () => [{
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
        T: Cle,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: xD,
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
        T: Ile
      }, {
        no: 7,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), Cle = c.makeMessageType("agent.v1.SelectedImage.BlobIdWithData", () => [{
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
      }), Ile = c.makeMessageType("agent.v1.SelectedImage.Dimension", () => [{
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
      }), xD = c.makeMessageType("agent.v1.PromptUploadRef", () => [{
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
      }]), Ale = c.makeMessageType("agent.v1.SelectedDocument", () => [{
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
        T: Mle,
        oneof: "data_or_blob_id"
      }, {
        no: 10,
        name: "prompt_upload_ref",
        kind: "message",
        T: xD,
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
      }]), Mle = c.makeMessageType("agent.v1.SelectedDocument.BlobIdWithData", () => [{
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
      }), Ple = c.makeMessageType("agent.v1.SelectedVideo", () => [{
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
        T: Nle,
        oneof: "data_or_blob_id"
      }, {
        no: 11,
        name: "signed_url",
        kind: "message",
        T: Dle,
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
      }]), Nle = c.makeMessageType("agent.v1.SelectedVideo.BlobIdWithData", () => [{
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
      }), Dle = c.makeMessageType("agent.v1.SelectedVideo.SignedUrl", () => [{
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
      }), Ole = c.makeMessageType("agent.v1.ExtraContextEntry", () => [{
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
      }]), Lle = c.makeMessageType("agent.v1.SelectedFile", () => [{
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
      }]), Ule = c.makeMessageType("agent.v1.SelectedCodeSelection", () => [{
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
        T: QP
      }]), xle = c.makeMessageType("agent.v1.SelectedTerminal", () => [{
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
      }]), Fle = c.makeMessageType("agent.v1.SelectedTerminalSelection", () => [{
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
        T: QP
      }]), Wle = c.makeMessageType("agent.v1.SelectedFolder", () => [{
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
        T: Cu
      }]), Ble = c.makeMessageType("agent.v1.SelectedExternalLink", () => [{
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
      }]), Gle = c.makeMessageType("agent.v1.SelectedCursorRule", () => [{
        no: 1,
        name: "rule",
        kind: "message",
        T: nf
      }]), Vle = c.makeMessageType("agent.v1.SelectedGitDiff", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), $le = c.makeMessageType("agent.v1.SelectedGitDiffFromBranchToMain", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "full_content_length_char_count",
        kind: "scalar",
        T: 5
      }]), jle = c.makeMessageType("agent.v1.SelectedGitCommit", () => [{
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
      }]), Hle = c.makeMessageType("agent.v1.SelectedPullRequest", () => [{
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
      }]), qle = c.makeMessageType("agent.v1.SelectedGitPRDiffSelection", () => [{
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
      }]), Kle = c.makeMessageType("agent.v1.SelectedPluginCapabilityRef", () => [{
        no: 1,
        name: "plugin_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "capability_type",
        kind: "enum",
        T: c.getEnumType(ble)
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
      }]), Ow = c.makeMessageType("agent.v1.SelectedCursorCommand", () => [{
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
        T: Kle,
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
      }]), zle = c.makeMessageType("agent.v1.SelectedDocumentation", () => [{
        no: 1,
        name: "doc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), Lw = c.makeMessageType("agent.v1.SelectedPastChat", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }]), Yle = c.makeMessageType("agent.v1.RecentAgent", () => [{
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
      }]), Jle = c.makeMessageType("agent.v1.RecentAgentsContext", () => [{
        no: 1,
        name: "recent_agents",
        kind: "message",
        T: Yle,
        repeated: !0
      }]), Xle = c.makeMessageType("agent.v1.CallFrame", () => [{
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
      }]), Qle = c.makeMessageType("agent.v1.StackTrace", () => [{
        no: 1,
        name: "call_frames",
        kind: "message",
        T: Xle,
        repeated: !0
      }, {
        no: 2,
        name: "raw_stack_trace",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Zle = c.makeMessageType("agent.v1.SelectedConsoleLog", () => [{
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
        T: Qle,
        opt: !0
      }, {
        no: 7,
        name: "object_data_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), ede = c.makeMessageType("agent.v1.SelectedUIElement", () => [{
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
      }]), tde = c.makeMessageType("agent.v1.SelectedSubagent", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }]), nde = c.makeMessageType("agent.v1.SelectedBrowser", () => [{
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
      }]), Pu = c.makeMessageType("agent.v1.SelectedAgenticGitActionCommitParams", () => [{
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
        T: FD,
        repeated: !0
      }, {
        no: 6,
        name: "files_to_exclude_from_commit_with_status",
        kind: "message",
        T: FD,
        repeated: !0
      }]), rde = c.makeMessageType("agent.v1.SelectedAgenticGitActionCreateBranchParams", []), FD = c.makeMessageType("agent.v1.SelectedAgenticGitFileWithStatus", () => [{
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
      }]), WD = c.makeMessageType("agent.v1.SelectedAgenticGitActionPushParams", () => [{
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
      }]), sde = c.makeMessageType("agent.v1.SelectedAgenticGitActionFixMergeConflictsParams", () => [{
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
      }]), ide = c.makeMessageType("agent.v1.SelectedAgenticGitActionBabysitPrInCloudParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), ade = c.makeMessageType("agent.v1.SelectedAgenticGitActionUpdateBranchParams", () => [{
        no: 1,
        name: "base_branch",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), BD = c.makeMessageType("agent.v1.SelectedAgenticGitActionPullLocallyParams", () => [{
        no: 1,
        name: "remote_branch",
        kind: "scalar",
        T: 9
      }]), ode = c.makeMessageType("agent.v1.SelectedAgenticGitAction", () => [{
        no: 2,
        name: "commit_params",
        kind: "message",
        T: Pu,
        oneof: "params"
      }, {
        no: 6,
        name: "commit_and_push_params",
        kind: "message",
        T: Pu,
        oneof: "params"
      }, {
        no: 3,
        name: "push_params",
        kind: "message",
        T: WD,
        oneof: "params"
      }, {
        no: 7,
        name: "create_pr_params",
        kind: "message",
        T: WD,
        oneof: "params"
      }, {
        no: 8,
        name: "create_pr_with_changes_params",
        kind: "message",
        T: Pu,
        oneof: "params"
      }, {
        no: 4,
        name: "fix_merge_conflicts_params",
        kind: "message",
        T: sde,
        oneof: "params"
      }, {
        no: 11,
        name: "babysit_pr_in_cloud_params",
        kind: "message",
        T: ide,
        oneof: "params"
      }, {
        no: 14,
        name: "apply_locally_params",
        kind: "message",
        T: BD,
        oneof: "params"
      }, {
        no: 15,
        name: "checkout_branch_params",
        kind: "message",
        T: BD,
        oneof: "params"
      }, {
        no: 12,
        name: "create_branch_and_commit_params",
        kind: "message",
        T: Pu,
        oneof: "params"
      }, {
        no: 13,
        name: "create_branch_commit_and_push_params",
        kind: "message",
        T: Pu,
        oneof: "params"
      }, {
        no: 16,
        name: "update_branch_params",
        kind: "message",
        T: ade,
        oneof: "params"
      }, {
        no: 17,
        name: "create_branch_params",
        kind: "message",
        T: rde,
        oneof: "params"
      }, {
        no: 5,
        name: "branch_context",
        kind: "message",
        T: cde,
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
      }]), cde = c.makeMessageType("agent.v1.SelectedGitBranchContext", () => [{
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
      }]), lde = c.makeMessageType("agent.v1.SelectedContext", () => [{
        no: 1,
        name: "selected_images",
        kind: "message",
        T: Rle,
        repeated: !0
      }, {
        no: 2,
        name: "invocation_context",
        kind: "message",
        T: dde,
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
        T: Ole,
        repeated: !0
      }, {
        no: 4,
        name: "files",
        kind: "message",
        T: Lle,
        repeated: !0
      }, {
        no: 5,
        name: "code_selections",
        kind: "message",
        T: Ule,
        repeated: !0
      }, {
        no: 6,
        name: "terminals",
        kind: "message",
        T: xle,
        repeated: !0
      }, {
        no: 7,
        name: "terminal_selections",
        kind: "message",
        T: Fle,
        repeated: !0
      }, {
        no: 8,
        name: "folders",
        kind: "message",
        T: Wle,
        repeated: !0
      }, {
        no: 9,
        name: "external_links",
        kind: "message",
        T: Ble,
        repeated: !0
      }, {
        no: 10,
        name: "cursor_rules",
        kind: "message",
        T: Gle,
        repeated: !0
      }, {
        no: 18,
        name: "git_diff",
        kind: "message",
        T: Vle,
        opt: !0
      }, {
        no: 11,
        name: "git_diff_from_branch_to_main",
        kind: "message",
        T: $le,
        opt: !0
      }, {
        no: 12,
        name: "cursor_commands",
        kind: "message",
        T: Ow,
        repeated: !0
      }, {
        no: 13,
        name: "documentations",
        kind: "message",
        T: zle,
        repeated: !0
      }, {
        no: 14,
        name: "ui_elements",
        kind: "message",
        T: ede,
        repeated: !0
      }, {
        no: 15,
        name: "console_logs",
        kind: "message",
        T: Zle,
        repeated: !0
      }, {
        no: 17,
        name: "git_commits",
        kind: "message",
        T: jle,
        repeated: !0
      }, {
        no: 19,
        name: "past_chats",
        kind: "message",
        T: Lw,
        repeated: !0
      }, {
        no: 20,
        name: "git_pr_diff_selections",
        kind: "message",
        T: qle,
        repeated: !0
      }, {
        no: 21,
        name: "selected_pull_requests",
        kind: "message",
        T: Hle,
        repeated: !0
      }, {
        no: 22,
        name: "selected_subagents",
        kind: "message",
        T: tde,
        repeated: !0
      }, {
        no: 23,
        name: "selected_videos",
        kind: "message",
        T: Ple,
        repeated: !0
      }, {
        no: 24,
        name: "selected_browsers",
        kind: "message",
        T: nde,
        repeated: !0
      }, {
        no: 25,
        name: "selected_documents",
        kind: "message",
        T: Ale,
        repeated: !0
      }, {
        no: 26,
        name: "selected_skills",
        kind: "message",
        T: Nw,
        repeated: !0
      }, {
        no: 27,
        name: "recent_agents_context",
        kind: "message",
        T: Jle,
        opt: !0
      }, {
        no: 34,
        name: "selected_agentic_git_action",
        kind: "message",
        T: ode,
        opt: !0
      }]), dde = c.makeMessageType("agent.v1.InvocationContext", () => [{
        no: 1,
        name: "slack_thread",
        kind: "message",
        T: ude,
        oneof: "data"
      }, {
        no: 2,
        name: "github_pr",
        kind: "message",
        T: pde,
        oneof: "data"
      }, {
        no: 3,
        name: "ide_state",
        kind: "message",
        T: gde,
        oneof: "data"
      }, {
        no: 4,
        name: "microsoft_teams_thread",
        kind: "message",
        T: mde,
        oneof: "data"
      }, {
        no: 10,
        name: "blob_id",
        kind: "scalar",
        T: 12,
        oneof: "data"
      }]), ude = c.makeMessageType("agent.v1.InvocationContext.SlackThread", () => [{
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
      }), mde = c.makeMessageType("agent.v1.InvocationContext.MicrosoftTeamsThread", () => [{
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
      }), pde = c.makeMessageType("agent.v1.InvocationContext.GithubPR", () => [{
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
        T: hde,
        opt: !0
      }], {
        localName: "InvocationContext_GithubPR"
      }), hde = c.makeMessageType("agent.v1.InvocationContext.GithubPR.CodeTourView", () => [{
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
      }), gde = c.makeMessageType("agent.v1.InvocationContext.IdeState", () => [{
        no: 1,
        name: "visible_files",
        kind: "message",
        T: GD,
        repeated: !0
      }, {
        no: 2,
        name: "recently_viewed_files",
        kind: "message",
        T: GD,
        repeated: !0
      }, {
        no: 3,
        name: "currently_viewed_prs",
        kind: "message",
        T: _de,
        repeated: !0
      }], {
        localName: "InvocationContext_IdeState"
      }), GD = c.makeMessageType("agent.v1.InvocationContext.IdeState.File", () => [{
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
        T: fde,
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
      }), fde = c.makeMessageType("agent.v1.InvocationContext.IdeState.File.CursorPosition", () => [{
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
      }), _de = c.makeMessageType("agent.v1.InvocationContext.IdeState.ViewedPullRequest", () => [{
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
  Nu,
  vde,
  Tde,
  kde,
  Sde,
  VD,
  $D,
  jD,
  yde,
  wde,
  Ede,
  bde,
  HD,
  Rde,
  Cde,
  Ide,
  Ade,
  Mde,
  Pde,
  Nde,
  qD,
  Dde,
  Ode,
  Lde,
  Ude,
  xde,
  Fde,
  Wde,
  Du,
  Bde,
  Gde,
  Vde,
  $de,
  jde,
  Hde,
  qde,
  rf,
  xw,
  Kde,
  zde,
  Yde,
  Jde,
  Xde,
  Qde,
  Zde,
  KD,
  zD,
  eue,
  tue,
  nue,
  Fw,
  YD,
  rue,
  sue,
  iue,
  aue,
  oue,
  cue,
  lue,
  due,
  uue,
  mue,
  JD,
  pue,
  hue,
  gue,
  fue,
  _ue,
  vue,
  Tue,
  kue,
  Sue,
  yue,
  wue,
  Eue,
  bue,
  Rue,
  Cue,
  Iue,
  Aue,
  Mue,
  Pue,
  Nue,
  XD,
  QD,
  Ww,
  Due,
  Bw,
  Oue,
  Lue,
  il,
  Uue,
  ZD,
  xue,
  Fue,
  Wue,
  Bue,
  Gue,
  Vue,
  $ue,
  jue,
  Hue,
  que,
  Kue,
  zue,
  Yue,
  Jue,
  Xue,
  Que,
  eO,
  Zue,
  eme,
  tme,
  nme,
  sf,
  rme,
  sme,
  ime,
  ame,
  ome,
  cme,
  lme,
  dme,
  ume,
  mme,
  pme,
  hme,
  gme,
  fme,
  _me,
  vme,
  Tme,
  kme,
  Sme,
  yme,
  tO,
  wme,
  Eme,
  bme,
  Rme,
  Cme,
  Ime,
  Ame,
  nO,
  Mme,
  Pme,
  Nme,
  Dme,
  rO,
  Ome,
  Lme