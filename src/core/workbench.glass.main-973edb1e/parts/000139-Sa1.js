Sa1 = L({
    "get_pr_code_tour_tool_pb.js"() {
      "use strict";

      E(), hr(), SOd = x.makeMessageType("agent.v1.GetPrCodeTourArgs", () => [{
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), kOd = x.makeMessageType("agent.v1.PrCodeTourRevisionSnapshot", () => [{
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "is_current",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "markdown",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "edited_by_bc_id",
        kind: "scalar",
        T: 9
      }]), wOd = x.makeMessageType("agent.v1.GetPrCodeTourSuccess", () => [{
        no: 1,
        name: "revisions",
        kind: "message",
        T: kOd,
        repeated: !0
      }, {
        no: 2,
        name: "section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), COd = x.makeMessageType("agent.v1.GetPrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), TOd = x.makeMessageType("agent.v1.GetPrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: wOd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: COd,
        oneof: "result"
      }]), EOd = x.makeMessageType("agent.v1.GetPrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: SOd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: TOd
      }]);
    }
  }),
  IOd,
  xOd,
  AOd,
  ROd,
  POd,
  MOd,
  ka1 = L({
    "update_pr_code_tour_tool_pb.js"() {
      "use strict";

      E(), hr(), IOd = x.makeEnum("agent.v1.UpdatePrCodeTourExecutionMode", [{
        no: 0,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SERVER_SCHEDULED",
        localName: "SERVER_SCHEDULED"
      }, {
        no: 2,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_CLIENT_REQUIRED",
        localName: "CLIENT_REQUIRED"
      }, {
        no: 3,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SKIPPED",
        localName: "SKIPPED"
      }, {
        no: 4,
        name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_EDITED",
        localName: "EDITED"
      }]), xOd = x.makeMessageType("agent.v1.UpdatePrCodeTourArgs", () => [{
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "base_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "head_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "source_revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "revision_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "markdown",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "heading",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "artifact_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "artifact_alt",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "scope_commit_hashes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 12,
        name: "explicit_user_prompt",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "pr_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), AOd = x.makeMessageType("agent.v1.UpdatePrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ROd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: POd,
        oneof: "result"
      }]), ROd = x.makeMessageType("agent.v1.UpdatePrCodeTourSuccess", () => [{
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "execution_mode",
        kind: "enum",
        T: x.getEnumType(IOd)
      }]), POd = x.makeMessageType("agent.v1.UpdatePrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), MOd = x.makeMessageType("agent.v1.UpdatePrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: xOd
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: AOd
      }]);
    }
  }),
  DOd,
  wa1 = L({
    "cursor_packages_pb.js"() {
      "use strict";

      E(), hr(), DOd = x.makeEnum("agent.v1.PackageType", [{
        no: 0,
        name: "PACKAGE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PACKAGE_TYPE_CURSOR_PROJECT",
        localName: "CURSOR_PROJECT"
      }, {
        no: 2,
        name: "PACKAGE_TYPE_CURSOR_PERSONAL",
        localName: "CURSOR_PERSONAL"
      }, {
        no: 3,
        name: "PACKAGE_TYPE_CLAUDE_SKILL",
        localName: "CLAUDE_SKILL"
      }, {
        no: 4,
        name: "PACKAGE_TYPE_CLAUDE_PLUGIN",
        localName: "CLAUDE_PLUGIN"
      }]);
    }
  }),
  NOd,
  Ca1 = L({
    "repo_pb.js"() {
      "use strict";

      E(), hr(), NOd = x.makeMessageType("agent.v1.RepositoryIndexingInfo", () => [{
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
        name: "orthogonal_transform_seed",
        kind: "scalar",
        T: 1,
        opt: !0
      }, {
        no: 9,
        name: "workspace_uri",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Kgn,
  a$o,
  UBt = L({
    "agent_skills_pb.js"() {
      "use strict";

      E(), hr(), Kgn = x.makeMessageType("agent.v1.AgentSkill", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "disable_model_invocation",
        kind: "scalar",
        T: 8
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 15,
        name: "argument_hint",
        kind: "scalar",
        T: 9
      }, {
        no: 16,
        name: "disable_user_invocation",
        kind: "scalar",
        T: 8
      }]), a$o = x.makeMessageType("agent.v1.AgentSkillMetadata", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "disable_model_invocation",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 13,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "argument_hint",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "disable_user_invocation",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  $si,
  yTr = L({
    "system_prompt_pb.js"() {
      "use strict";

      E(), hr(), $si = x.makeMessageType("agent.v1.SystemPromptSpec", () => [{
        no: 1,
        name: "replace",
        kind: "scalar",
        T: 9,
        oneof: "spec"
      }, {
        no: 2,
        name: "append",
        kind: "scalar",
        T: 9,
        oneof: "spec"
      }]);
    }
  }),
  z$e,
  Utt,
  Hsi,
  Wsi,
  LOd,
  OOd,
  STr,
  jtt,
  Gsi,
  FOd,
  Ygn,
  BOd,
  kTr,
  qsi,
  u6e,
  UOd,
  jOd,
  hZ,
  $Od,
  HOd,
  WOd,
  GOd,
  l$o,
  zsi,
  d6e,
  qOd,
  Ote = L({
    "request_context_exec_pb.js"() {
      "use strict";

      E(), hr(), wa1(), Dtt(), Ca1(), ryt(), xtt(), Dte(), UBt(), yTr(), z$e = x.makeEnum("agent.v1.MountedAgentStoreKind", [{
        no: 0,
        name: "MOUNTED_AGENT_STORE_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "MOUNTED_AGENT_STORE_KIND_SELF",
        localName: "SELF"
      }, {
        no: 2,
        name: "MOUNTED_AGENT_STORE_KIND_PEER",
        localName: "PEER"
      }, {
        no: 3,
        name: "MOUNTED_AGENT_STORE_KIND_SHARE",
        localName: "SHARE"
      }, {
        no: 4,
        name: "MOUNTED_AGENT_STORE_KIND_PRINCIPAL",
        localName: "PRINCIPAL"
      }]), Utt = x.makeMessageType("agent.v1.RequestContextArgs", () => [{
        no: 2,
        name: "notes_session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "workspace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "read_only_pinned_tree_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "read_only_plugin_cache_root",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "use_cached",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 8,
        name: "wait_for_workspace_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Hsi = x.makeMessageType("agent.v1.RequestContextResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: Wsi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: LOd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: OOd,
        oneof: "result"
      }]), Wsi = x.makeMessageType("agent.v1.RequestContextSuccess", () => [{
        no: 1,
        name: "request_context",
        kind: "message",
        T: hZ
      }, {
        no: 2,
        name: "served_from_disk_cache",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), LOd = x.makeMessageType("agent.v1.RequestContextError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), OOd = x.makeMessageType("agent.v1.RequestContextRejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), STr = x.makeMessageType("agent.v1.GitRepoInfo", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "remote_url",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "previous_branch_is_ancestor",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "is_origin_backed",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), jtt = x.makeMessageType("agent.v1.RequestContextEnv", () => [{
        no: 1,
        name: "os_version",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "shell",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "sandbox_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "terminals_folder",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "agent_shared_notes_folder",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "agent_conversation_notes_folder",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "time_zone",
        kind: "scalar",
        T: 9
      }, {
        no: 11,
        name: "project_folder",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "agent_transcripts_folder",
        kind: "scalar",
        T: 9
      }, {
        no: 13,
        name: "artifacts_folder",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "sandbox_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 16,
        name: "sandbox_network_has_defaults",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 17,
        name: "sandbox_network_explicit_allowlist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 18,
        name: "secret_redaction_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 19,
        name: "computer_use_supported",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 20,
        name: "is_working_dir_home_dir",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 21,
        name: "process_working_directory",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 22,
        name: "smart_mode_classifier_auto_mode_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 23,
        name: "dev_force_next_smart_mode_classifier_block_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 24,
        name: "dev_delay_next_smart_mode_classifier_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 25,
        name: "mounted_agent_stores",
        kind: "message",
        T: Gsi,
        repeated: !0
      }, {
        no: 26,
        name: "user_agent_store_web_context",
        kind: "message",
        T: FOd,
        opt: !0
      }, {
        no: 27,
        name: "dev_mock_prompt_time",
        kind: "message",
        T: Fs,
        opt: !0
      }, {
        no: 28,
        name: "agent_store_dynamic_mount_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Gsi = x.makeMessageType("agent.v1.MountedAgentStore", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: x.getEnumType(z$e)
      }, {
        no: 3,
        name: "alias",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "read_only",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "inherited_from_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), FOd = x.makeMessageType("agent.v1.UserAgentStoreWebContext", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "portal_base_url",
        kind: "scalar",
        T: 9
      }]), Ygn = x.makeMessageType("agent.v1.DebugModeConfig", () => [{
        no: 1,
        name: "log_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "server_endpoint",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "session_id",
        kind: "scalar",
        T: 9
      }]), BOd = x.makeMessageType("agent.v1.SkillDescriptor", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "folder_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "readme_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "package_type",
        kind: "enum",
        T: x.getEnumType(DOd)
      }]), kTr = x.makeMessageType("agent.v1.SkillOptions", () => [{
        no: 1,
        name: "skill_descriptors",
        kind: "message",
        T: BOd,
        repeated: !0
      }]), qsi = x.makeMessageType("agent.v1.HooksConfigInfo", () => [{
        no: 1,
        name: "configured_steps",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), u6e = x.makeMessageType("agent.v1.PermissionsAutoRunInstructions", () => [{
        no: 1,
        name: "allow_instructions",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "block_instructions",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), UOd = x.makeMessageType("agent.v1.PrecomputedHumanChangeRenderedDiff", () => [{
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "before_context_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "removed_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "added_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "after_context_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), jOd = x.makeMessageType("agent.v1.PrecomputedHumanChange", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "rendered_diffs",
        kind: "message",
        T: UOd,
        repeated: !0
      }, {
        no: 3,
        name: "is_new_file",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "is_deleted_file",
        kind: "scalar",
        T: 8
      }]), hZ = x.makeMessageType("agent.v1.RequestContext", () => [{
        no: 2,
        name: "rules",
        kind: "message",
        T: Kde,
        repeated: !0
      }, {
        no: 4,
        name: "env",
        kind: "message",
        T: jtt
      }, {
        no: 6,
        name: "repository_info",
        kind: "message",
        T: NOd,
        repeated: !0
      }, {
        no: 7,
        name: "tools",
        kind: "message",
        T: H$e,
        repeated: !0
      }, {
        no: 8,
        name: "conversation_notes_listing",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "shared_notes_listing",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "git_repos",
        kind: "message",
        T: STr,
        repeated: !0
      }, {
        no: 13,
        name: "project_layouts",
        kind: "message",
        T: sgn,
        repeated: !0
      }, {
        no: 14,
        name: "mcp_instructions",
        kind: "message",
        T: dsi,
        repeated: !0
      }, {
        no: 15,
        name: "debug_mode_config",
        kind: "message",
        T: Ygn,
        opt: !0
      }, {
        no: 16,
        name: "cloud_rule",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 17,
        name: "web_search_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 18,
        name: "skill_options",
        kind: "message",
        T: kTr,
        opt: !0
      }, {
        no: 19,
        name: "repository_info_should_query_prod",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 20,
        name: "file_contents",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 21,
        name: "user_intent_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 22,
        name: "custom_subagents",
        kind: "message",
        T: ign,
        repeated: !0
      }, {
        no: 23,
        name: "mcp_file_system_options",
        kind: "message",
        T: Lgn,
        opt: !0
      }, {
        no: 24,
        name: "web_fetch_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 25,
        name: "hooks_additional_context",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 26,
        name: "commit_attribution_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 27,
        name: "pr_attribution_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 28,
        name: "hooks_config",
        kind: "message",
        T: qsi,
        opt: !0
      }, {
        no: 29,
        name: "agent_skills",
        kind: "message",
        T: Kgn,
        repeated: !0
      }, {
        no: 30,
        name: "precomputed_human_changes",
        kind: "message",
        T: jOd,
        repeated: !0
      }, {
        no: 31,
        name: "recently_added_plugin",
        kind: "message",
        T: zsi,
        opt: !0
      }, {
        no: 32,
        name: "supports_mcp_auth",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 33,
        name: "git_repo_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 34,
        name: "mcp_meta_tool_options",
        kind: "message",
        T: rTr,
        opt: !0
      }, {
        no: 35,
        name: "read_lints_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 36,
        name: "mcp_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 37,
        name: "non_file_rules",
        kind: "message",
        T: Kde,
        repeated: !0
      }, {
        no: 38,
        name: "matched_installed_plugin",
        kind: "message",
        T: qOd,
        opt: !0
      }, {
        no: 39,
        name: "rules_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 40,
        name: "env_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 41,
        name: "repository_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 42,
        name: "custom_subagents_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 43,
        name: "agent_skills_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 44,
        name: "mcp_file_system_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 45,
        name: "git_status_info_complete",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 46,
        name: "user_permissions_auto_run",
        kind: "message",
        T: u6e,
        opt: !0
      }, {
        no: 47,
        name: "project_permissions_auto_run",
        kind: "message",
        T: u6e,
        opt: !0
      }, {
        no: 48,
        name: "admin_permissions_auto_run",
        kind: "message",
        T: u6e,
        opt: !0
      }, {
        no: 49,
        name: "disabled_team_rules",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 50,
        name: "search_conversations_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 51,
        name: "send_message_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 52,
        name: "admin_command_denylist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 53,
        name: "system_prompt_override",
        kind: "message",
        T: $si,
        opt: !0
      }]), $Od = x.makeMessageType("agent.v1.RequestContextRulesPart", () => [{
        no: 1,
        name: "rules",
        kind: "message",
        T: Kde,
        repeated: !0
      }, {
        no: 2,
        name: "non_file_rules",
        kind: "message",
        T: Kde,
        repeated: !0
      }, {
        no: 3,
        name: "cloud_rule",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), HOd = x.makeMessageType("agent.v1.RequestContextSkillsPart", () => [{
        no: 1,
        name: "agent_skills",
        kind: "message",
        T: Kgn,
        repeated: !0
      }, {
        no: 2,
        name: "skill_options",
        kind: "message",
        T: kTr,
        opt: !0
      }]), WOd = x.makeMessageType("agent.v1.RequestContextSubagentsPart", () => [{
        no: 1,
        name: "custom_subagents",
        kind: "message",
        T: ign,
        repeated: !0
      }]), GOd = x.makeMessageType("agent.v1.RequestContextMcpsPart", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: H$e,
        repeated: !0
      }, {
        no: 2,
        name: "mcp_instructions",
        kind: "message",
        T: dsi,
        repeated: !0
      }, {
        no: 3,
        name: "mcp_file_system_options",
        kind: "message",
        T: Lgn,
        opt: !0
      }, {
        no: 4,
        name: "mcp_meta_tool_options",
        kind: "message",
        T: rTr,
        opt: !0
      }]), l$o = x.makeMessageType("agent.v1.RequestContextPartReferences", () => [{
        no: 1,
        name: "rules_blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "rules_byte_length",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "skills_blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 4,
        name: "skills_byte_length",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "subagents_blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 6,
        name: "subagents_byte_length",
        kind: "scalar",
        T: 13
      }, {
        no: 7,
        name: "mcps_blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 8,
        name: "mcps_byte_length",
        kind: "scalar",
        T: 13
      }, {
        no: 9,
        name: "dynamic_context",
        kind: "message",
        T: hZ
      }]), zsi = x.makeMessageType("agent.v1.RecentlyAddedPlugin", () => [{
        no: 1,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "skills",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 4,
        name: "subagents",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 5,
        name: "hooks",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 6,
        name: "rules",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 7,
        name: "commands",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 8,
        name: "mcp_servers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), d6e = x.makeMessageType("agent.v1.RecentlyAddedPlugin.CapabilityDescriptor", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }], {
        localName: "RecentlyAddedPlugin_CapabilityDescriptor"
      }), qOd = x.makeMessageType("agent.v1.MatchedInstalledPlugin", () => [{
        no: 1,
        name: "display_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "matched_keyword",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "skills",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 5,
        name: "subagents",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 6,
        name: "hooks",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 7,
        name: "rules",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 8,
        name: "commands",
        kind: "message",
        T: d6e,
        repeated: !0
      }, {
        no: 9,
        name: "mcp_servers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  wTr,
  jBt,
  c$o,
  u$o,
  Vsi,
  Xgn,
  zOd,
  Ksi,
  VOd,
  d$o,
  KOd,
  YOd,
  $Bt,
  XOd,
  h$o,
  QOd,
  CTr,
  p$o,
  m$o,
  TTr,
  f$o,
  ZOd,
  g$o,
  JOd,
  V$e,
  e6d,
  Ysi,
  v$o,
  _$o,
  t6d,
  n6d,
  i6d,
  r6d,
  b$o,
  y$o,
  HBt,
  S$o,
  ETr,
  Xsi,
  k$o,
  w$o,
  s6d,
  ITr,
  Fte,
  C$o,
  Xse,
  xTr,
  o6d,
  a6d,
  l6d,
  c6d,
  T$o,
  Qgn,
  E$o,
  I$o