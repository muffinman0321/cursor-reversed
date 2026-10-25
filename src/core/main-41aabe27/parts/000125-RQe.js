RQe = g({
    "get_pr_code_tour_tool_pb.js"() {
      "use strict";

      p(), U(), Qce = c.makeMessageType("agent.v1.GetPrCodeTourArgs", () => [{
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
      }]), Zce = c.makeMessageType("agent.v1.PrCodeTourRevisionSnapshot", () => [{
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
      }]), ele = c.makeMessageType("agent.v1.GetPrCodeTourSuccess", () => [{
        no: 1,
        name: "revisions",
        kind: "message",
        T: Zce,
        repeated: !0
      }, {
        no: 2,
        name: "section_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), tle = c.makeMessageType("agent.v1.GetPrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), nle = c.makeMessageType("agent.v1.GetPrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ele,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: tle,
        oneof: "result"
      }]), rle = c.makeMessageType("agent.v1.GetPrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Qce
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: nle
      }]);
    }
  }),
  sle,
  ile,
  ale,
  ole,
  cle,
  lle,
  CQe = g({
    "update_pr_code_tour_tool_pb.js"() {
      "use strict";

      p(), U(), sle = c.makeEnum("agent.v1.UpdatePrCodeTourExecutionMode", [{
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
      }]), ile = c.makeMessageType("agent.v1.UpdatePrCodeTourArgs", () => [{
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
      }]), ale = c.makeMessageType("agent.v1.UpdatePrCodeTourResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: ole,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: cle,
        oneof: "result"
      }]), ole = c.makeMessageType("agent.v1.UpdatePrCodeTourSuccess", () => [{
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
        T: c.getEnumType(sle)
      }]), cle = c.makeMessageType("agent.v1.UpdatePrCodeTourError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), lle = c.makeMessageType("agent.v1.UpdatePrCodeTourToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: ile
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: ale
      }]);
    }
  }),
  dle,
  IQe = g({
    "cursor_packages_pb.js"() {
      "use strict";

      p(), U(), dle = c.makeEnum("agent.v1.PackageType", [{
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
  ule,
  AQe = g({
    "repo_pb.js"() {
      "use strict";

      p(), U(), ule = c.makeMessageType("agent.v1.RepositoryIndexingInfo", () => [{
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
  Nw,
  ND = g({
    "agent_skills_pb.js"() {
      "use strict";

      p(), U(), Nw = c.makeMessageType("agent.v1.AgentSkill", () => [{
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
      }]);
    }
  }),
  DD,
  OD = g({
    "system_prompt_pb.js"() {
      "use strict";

      p(), U(), DD = c.makeMessageType("agent.v1.SystemPromptSpec", () => [{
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
  mle,
  ple,
  hle,
  gle,
  fle,
  LD,
  _le,
  vle,
  Tle,
  Dw,
  kle,
  Sle,
  ta,
  yle,
  wle,
  vi,
  Ele,
  UD = g({
    "request_context_exec_pb.js"() {
      "use strict";

      p(), U(), IQe(), uD(), AQe(), Vg(), Zg(), Qg(), ND(), OD(), mle = c.makeEnum("agent.v1.MountedAgentStoreKind", [{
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
      }]), ple = c.makeMessageType("agent.v1.GitRepoInfo", () => [{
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
      }]), hle = c.makeMessageType("agent.v1.RequestContextEnv", () => [{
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
        T: gle,
        repeated: !0
      }, {
        no: 26,
        name: "user_agent_store_web_context",
        kind: "message",
        T: fle,
        opt: !0
      }, {
        no: 27,
        name: "dev_mock_prompt_time",
        kind: "message",
        T: zc,
        opt: !0
      }, {
        no: 28,
        name: "agent_store_dynamic_mount_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), gle = c.makeMessageType("agent.v1.MountedAgentStore", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "enum",
        T: c.getEnumType(mle)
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
      }]), fle = c.makeMessageType("agent.v1.UserAgentStoreWebContext", () => [{
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "portal_base_url",
        kind: "scalar",
        T: 9
      }]), LD = c.makeMessageType("agent.v1.DebugModeConfig", () => [{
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
      }]), _le = c.makeMessageType("agent.v1.SkillDescriptor", () => [{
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
        T: c.getEnumType(dle)
      }]), vle = c.makeMessageType("agent.v1.SkillOptions", () => [{
        no: 1,
        name: "skill_descriptors",
        kind: "message",
        T: _le,
        repeated: !0
      }]), Tle = c.makeMessageType("agent.v1.HooksConfigInfo", () => [{
        no: 1,
        name: "configured_steps",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Dw = c.makeMessageType("agent.v1.PermissionsAutoRunInstructions", () => [{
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
      }]), kle = c.makeMessageType("agent.v1.PrecomputedHumanChangeRenderedDiff", () => [{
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
      }]), Sle = c.makeMessageType("agent.v1.PrecomputedHumanChange", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "rendered_diffs",
        kind: "message",
        T: kle,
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
      }]), ta = c.makeMessageType("agent.v1.RequestContext", () => [{
        no: 2,
        name: "rules",
        kind: "message",
        T: nf,
        repeated: !0
      }, {
        no: 4,
        name: "env",
        kind: "message",
        T: hle
      }, {
        no: 6,
        name: "repository_info",
        kind: "message",
        T: ule,
        repeated: !0
      }, {
        no: 7,
        name: "tools",
        kind: "message",
        T: KP,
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
        T: ple,
        repeated: !0
      }, {
        no: 13,
        name: "project_layouts",
        kind: "message",
        T: Cu,
        repeated: !0
      }, {
        no: 14,
        name: "mcp_instructions",
        kind: "message",
        T: JK,
        repeated: !0
      }, {
        no: 15,
        name: "debug_mode_config",
        kind: "message",
        T: LD,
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
        T: vle,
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
        T: MN,
        repeated: !0
      }, {
        no: 23,
        name: "mcp_file_system_options",
        kind: "message",
        T: QK,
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
        T: Tle,
        opt: !0
      }, {
        no: 29,
        name: "agent_skills",
        kind: "message",
        T: Nw,
        repeated: !0
      }, {
        no: 30,
        name: "precomputed_human_changes",
        kind: "message",
        T: Sle,
        repeated: !0
      }, {
        no: 31,
        name: "recently_added_plugin",
        kind: "message",
        T: wle,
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
        T: ZK,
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
        T: nf,
        repeated: !0
      }, {
        no: 38,
        name: "matched_installed_plugin",
        kind: "message",
        T: Ele,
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
        T: Dw,
        opt: !0
      }, {
        no: 47,
        name: "project_permissions_auto_run",
        kind: "message",
        T: Dw,
        opt: !0
      }, {
        no: 48,
        name: "admin_permissions_auto_run",
        kind: "message",
        T: Dw,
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
        T: DD,
        opt: !0
      }]), yle = c.makeMessageType("agent.v1.RequestContextPartReferences", () => [{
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
        T: ta
      }]), wle = c.makeMessageType("agent.v1.RecentlyAddedPlugin", () => [{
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
        T: vi,
        repeated: !0
      }, {
        no: 4,
        name: "subagents",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 5,
        name: "hooks",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 6,
        name: "rules",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 7,
        name: "commands",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 8,
        name: "mcp_servers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), vi = c.makeMessageType("agent.v1.RecentlyAddedPlugin.CapabilityDescriptor", () => [{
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
      }), Ele = c.makeMessageType("agent.v1.MatchedInstalledPlugin", () => [{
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
        T: vi,
        repeated: !0
      }, {
        no: 5,
        name: "subagents",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 6,
        name: "hooks",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 7,
        name: "rules",
        kind: "message",
        T: vi,
        repeated: !0
      }, {
        no: 8,
        name: "commands",
        kind: "message",
        T: vi,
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
  ble,
  Rle,
  Cle,
  Ile,
  xD,
  Ale,
  Mle,
  Ple,
  Nle,
  Dle,
  Ole,
  Lle,
  Ule,
  xle,
  Fle,
  Wle,
  Ble,
  Gle,
  Vle,
  $le,
  jle,
  Hle,
  qle,
  Kle,
  Ow,
  zle,
  Lw,
  Yle,
  Jle,
  Xle,
  Qle,
  Zle,
  ede,
  tde,
  nde,
  Pu,
  rde,
  FD,
  WD,
  sde,
  ide,
  ade,
  BD,
  ode,
  cde,
  lde,
  dde,
  ude,
  mde,
  pde,
  hde,
  gde,
  GD,
  fde,
  _de