MFe,
  UCt,
  xqt,
  oL,
  Aqt,
  Yim,
  fHa,
  Xim,
  gHa,
  vHa,
  _Ha,
  bHa,
  Qim,
  Zim,
  Jim,
  erm,
  lwi = L({
    "waterfall_update_pb.js"() {
      "use strict";

      E(), hr(), MFe = x.makeEnum("aiserver.v1.WaterfallLogLevel", [{
        no: 0,
        name: "WATERFALL_LOG_LEVEL_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_LOG_LEVEL_DEBUG",
        localName: "DEBUG"
      }, {
        no: 2,
        name: "WATERFALL_LOG_LEVEL_INFO",
        localName: "INFO"
      }, {
        no: 3,
        name: "WATERFALL_LOG_LEVEL_WARN",
        localName: "WARN"
      }, {
        no: 4,
        name: "WATERFALL_LOG_LEVEL_ERROR",
        localName: "ERROR"
      }]), UCt = x.makeEnum("aiserver.v1.WaterfallSpanStatusType", [{
        no: 0,
        name: "WATERFALL_SPAN_STATUS_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_SPAN_STATUS_TYPE_MESSAGE",
        localName: "MESSAGE"
      }, {
        no: 2,
        name: "WATERFALL_SPAN_STATUS_TYPE_WARN",
        localName: "WARN"
      }, {
        no: 3,
        name: "WATERFALL_SPAN_STATUS_TYPE_ERROR",
        localName: "ERROR"
      }]), xqt = x.makeEnum("aiserver.v1.WaterfallSpanEndStatus", [{
        no: 0,
        name: "WATERFALL_SPAN_END_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_SPAN_END_STATUS_SUCCESS",
        localName: "SUCCESS"
      }, {
        no: 2,
        name: "WATERFALL_SPAN_END_STATUS_FAILURE",
        localName: "FAILURE"
      }, {
        no: 3,
        name: "WATERFALL_SPAN_END_STATUS_SKIPPED",
        localName: "SKIPPED"
      }]), oL = x.makeEnum("aiserver.v1.WaterfallPhaseType", [{
        no: 0,
        name: "WATERFALL_PHASE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WATERFALL_PHASE_TYPE_ENVIRONMENT",
        localName: "ENVIRONMENT"
      }, {
        no: 2,
        name: "WATERFALL_PHASE_TYPE_CREATE_CLOUD_WORKSPACE",
        localName: "CREATE_CLOUD_WORKSPACE"
      }, {
        no: 3,
        name: "WATERFALL_PHASE_TYPE_PROVISION_SANDBOX",
        localName: "PROVISION_SANDBOX"
      }, {
        no: 4,
        name: "WATERFALL_PHASE_TYPE_RESTORE_WORKSPACE_FILES",
        localName: "RESTORE_WORKSPACE_FILES"
      }, {
        no: 5,
        name: "WATERFALL_PHASE_TYPE_DOCKER_BUILD",
        localName: "DOCKER_BUILD"
      }, {
        no: 6,
        name: "WATERFALL_PHASE_TYPE_SETUP_REPOSITORY",
        localName: "SETUP_REPOSITORY"
      }, {
        no: 7,
        name: "WATERFALL_PHASE_TYPE_INSTALL_DEPENDENCIES",
        localName: "INSTALL_DEPENDENCIES"
      }, {
        no: 8,
        name: "WATERFALL_PHASE_TYPE_RUN_WORKSPACE_SETUP",
        localName: "RUN_WORKSPACE_SETUP"
      }, {
        no: 9,
        name: "WATERFALL_PHASE_TYPE_START_AGENT_SERVICES",
        localName: "START_AGENT_SERVICES"
      }, {
        no: 10,
        name: "WATERFALL_PHASE_TYPE_INSTALL_EXTENSIONS",
        localName: "INSTALL_EXTENSIONS"
      }, {
        no: 11,
        name: "WATERFALL_PHASE_TYPE_COMPLETE",
        localName: "COMPLETE"
      }, {
        no: 12,
        name: "WATERFALL_PHASE_TYPE_ACQUIRE_POD",
        localName: "ACQUIRE_POD"
      }, {
        no: 13,
        name: "WATERFALL_PHASE_TYPE_HYDRATE",
        localName: "HYDRATE"
      }]), Aqt = x.makeMessageType("aiserver.v1.WaterfallUpdate", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 2,
        name: "span_start",
        kind: "message",
        T: fHa,
        oneof: "update"
      }, {
        no: 3,
        name: "span_end",
        kind: "message",
        T: gHa,
        oneof: "update"
      }, {
        no: 4,
        name: "span_log",
        kind: "message",
        T: vHa,
        oneof: "update"
      }, {
        no: 5,
        name: "span_status_update",
        kind: "message",
        T: _Ha,
        oneof: "update"
      }, {
        no: 6,
        name: "span_update",
        kind: "message",
        T: Xim,
        oneof: "update"
      }, {
        no: 8,
        name: "sentinel",
        kind: "message",
        T: Yim,
        oneof: "update"
      }]), Yim = x.makeMessageType("aiserver.v1.SetupWaterfallSentinel", []), fHa = x.makeMessageType("aiserver.v1.SpanStart", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "parent_span_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "phase_type",
        kind: "enum",
        T: x.getEnumType(oL)
      }, {
        no: 6,
        name: "fallback_phase_label",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "git_repos_setup",
        kind: "message",
        T: Zim,
        oneof: "span_details"
      }, {
        no: 4,
        name: "git_repo_setup",
        kind: "message",
        T: Jim,
        oneof: "span_details"
      }]), Xim = x.makeMessageType("aiserver.v1.SpanUpdate", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "generic_log",
        kind: "message",
        T: erm,
        oneof: "span_update"
      }]), gHa = x.makeMessageType("aiserver.v1.SpanEnd", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "end_status",
        kind: "enum",
        T: x.getEnumType(xqt)
      }]), vHa = x.makeMessageType("aiserver.v1.SpanLog", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "level",
        kind: "enum",
        T: x.getEnumType(MFe)
      }]), _Ha = x.makeMessageType("aiserver.v1.SpanStatusUpdate", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 3,
        name: "status_type",
        kind: "enum",
        T: x.getEnumType(UCt)
      }, {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "call_to_action",
        kind: "message",
        T: bHa,
        opt: !0
      }]), bHa = x.makeMessageType("aiserver.v1.CallToAction", () => [{
        no: 1,
        name: "open_url",
        kind: "message",
        T: Qim,
        oneof: "call_to_action"
      }]), Qim = x.makeMessageType("aiserver.v1.OpenUrlCallToAction", () => [{
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "button_text",
        kind: "scalar",
        T: 9
      }]), Zim = x.makeMessageType("aiserver.v1.GitReposSetupSpanDetails", []), Jim = x.makeMessageType("aiserver.v1.GitRepoSetupSpanDetails", () => [{
        no: 1,
        name: "repo_display_name",
        kind: "scalar",
        T: 9
      }]), erm = x.makeMessageType("aiserver.v1.GenericLogSpanUpdate", () => [{
        no: 1,
        name: "timestamp",
        kind: "message",
        T: Fs
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "level",
        kind: "enum",
        T: x.getEnumType(MFe)
      }]);
    }
  }),
  trm,
  nrm,
  yHa,
  irm,
  Gbk = L({
    "blob_pb.js"() {
      "use strict";

      E(), hr(), trm = x.makeEnum("internapi.v1.BlobType", [{
        no: 0,
        name: "BLOB_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BLOB_TYPE_IMAGE",
        localName: "IMAGE"
      }, {
        no: 2,
        name: "BLOB_TYPE_INVOCATION_CONTEXT",
        localName: "INVOCATION_CONTEXT"
      }, {
        no: 3,
        name: "BLOB_TYPE_EXTRA_CONTEXT",
        localName: "EXTRA_CONTEXT"
      }, {
        no: 4,
        name: "BLOB_TYPE_GIT_PR_DIFF_SELECTION",
        localName: "GIT_PR_DIFF_SELECTION"
      }, {
        no: 5,
        name: "BLOB_TYPE_SELECTED_PULL_REQUEST",
        localName: "SELECTED_PULL_REQUEST"
      }, {
        no: 6,
        name: "BLOB_TYPE_TEXT",
        localName: "TEXT"
      }, {
        no: 7,
        name: "BLOB_TYPE_RICH_TEXT",
        localName: "RICH_TEXT"
      }, {
        no: 8,
        name: "BLOB_TYPE_EXTERNAL_LINK_PDF",
        localName: "EXTERNAL_LINK_PDF"
      }, {
        no: 9,
        name: "BLOB_TYPE_DOCUMENT",
        localName: "DOCUMENT"
      }, {
        no: 10,
        name: "BLOB_TYPE_VIDEO",
        localName: "VIDEO"
      }]), nrm = x.makeMessageType("internapi.v1.ImageBlobData", () => [{
        no: 1,
        name: "mime_type",
        kind: "scalar",
        T: 9
      }]), yHa = x.makeMessageType("internapi.v1.BlobData", () => [{
        no: 1,
        name: "blob_type",
        kind: "enum",
        T: x.getEnumType(trm)
      }, {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12
      }, {
        no: 3,
        name: "index",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "image_data",
        kind: "message",
        T: nrm,
        oneof: "type_specific_data"
      }]), irm = x.makeMessageType("internapi.v1.BlobDataPerMessage", () => [{
        no: 1,
        name: "blob_data",
        kind: "message",
        T: yHa,
        repeated: !0
      }]);
    }
  }),
  rrm,
  srm,
  SHa,
  orm,
  arm,
  lrm,
  aZr = L({
    "mcp_pb.js"() {
      "use strict";

      E(), hr(), rrm = x.makeMessageType("aiserver.v1.McpOAuthStoredData", () => [{
        no: 1,
        name: "refresh_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "client_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "client_secret",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "redirect_uris",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "access_token",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), srm = x.makeMessageType("aiserver.v1.McpOAuthStoredClientInfo", () => [{
        no: 1,
        name: "client_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "client_secret",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "redirect_uris",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), SHa = x.makeMessageType("aiserver.v1.MCPKnownServerInfo", () => [{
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
        name: "icon",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "endpoint",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "is_featured",
        kind: "scalar",
        T: 8
      }]), orm = x.makeMessageType("aiserver.v1.MCPServerRegistration", () => [{
        no: 1,
        name: "domains",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "info",
        kind: "message",
        T: SHa
      }]), arm = x.makeMessageType("aiserver.v1.GetKnownServersRequest", []), lrm = x.makeMessageType("aiserver.v1.GetKnownServersResponse", () => [{
        no: 1,
        name: "servers",
        kind: "message",
        T: orm,
        repeated: !0
      }]);
    }
  }),
  kHa,
  crm,
  urm,
  wHa,
  lZr,
  CHa,
  drm = L({
    "grok_bot_access_pb.js"() {
      "use strict";

      E(), hr(), kHa = x.makeEnum("aiserver.v1.GrokBotAccessRole", [{
        no: 0,
        name: "GROK_BOT_ACCESS_ROLE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "GROK_BOT_ACCESS_ROLE_USER",
        localName: "USER"
      }, {
        no: 2,
        name: "GROK_BOT_ACCESS_ROLE_MANAGER",
        localName: "MANAGER"
      }]), crm = x.makeMessageType("aiserver.v1.GrokBotAccessTeamPrincipal", []), urm = x.makeMessageType("aiserver.v1.GrokBotAccessOrganizationPrincipal", []), wHa = x.makeMessageType("aiserver.v1.GrokBotAccessPrincipal", () => [{
        no: 1,
        name: "team",
        kind: "message",
        T: crm,
        oneof: "principal"
      }, {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 5,
        oneof: "principal"
      }, {
        no: 3,
        name: "group_id",
        kind: "scalar",
        T: 3,
        oneof: "principal"
      }, {
        no: 5,
        name: "other_team_id",
        kind: "scalar",
        T: 5,
        oneof: "principal"
      }, {
        no: 6,
        name: "organization",
        kind: "message",
        T: urm,
        oneof: "principal"
      }, {
        no: 4,
        name: "role",
        kind: "enum",
        T: x.getEnumType(kHa)
      }]), lZr = x.makeMessageType("aiserver.v1.GrokBotAgentAccessState", () => [{
        no: 1,
        name: "principals",
        kind: "message",
        T: wHa,
        repeated: !0
      }, {
        no: 2,
        name: "team_row_on",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "available_roles",
        kind: "enum",
        T: x.getEnumType(kHa),
        repeated: !0
      }, {
        no: 4,
        name: "expected_state_token",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "groups_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "team_row_off_allowed",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "cross_team_sharing_enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 8,
        name: "caller_may_edit_cross_team_rows",
        kind: "scalar",
        T: 8
      }]), CHa = x.makeMessageType("aiserver.v1.GrokBotAgentAccessUpdate", () => [{
        no: 1,
        name: "principals",
        kind: "message",
        T: wHa,
        repeated: !0
      }, {
        no: 2,
        name: "expected_state_token",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "lists_cross_tier_principals",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  THa,
  cZr,
  uZr,
  hrm = L({
    "remote_control_settings_pb.js"() {
      "use strict";

      E(), hr(), THa = x.makeMessageType("aiserver.v1.RemoteControlV2AdminSettings", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "automatic_registration_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), cZr = x.makeMessageType("aiserver.v1.RemoteControlV2Policy", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "automatic_registration_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 3,
        name: "available",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 4,
        name: "automatic_registration_released",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "remote_control_denying_org_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "automatic_registration_denying_org_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), uZr = x.makeMessageType("aiserver.v1.RemoteControlV2UserSettings", () => [{
        no: 2,
        name: "automatic_registration_enabled",
        kind: "scalar",
        T: 8,
        opt: !0
      }]);
    }
  }),
  obe,
  prm,
  mrm,
  frm,
  grm,
  vrm,
  _rm,
  brm,
  yrm,
  Srm,
  krm,
  wrm,
  tIn,
  Crm,
  Trm,
  Erm,
  Irm,
  xrm,
  Arm,
  Rrm,
  Prm,
  Mrm,
  Drm,
  Nrm,
  Lrm,
  Orm,
  Frm,
  Brm,
  Urm,
  jrm,
  $rm,
  cwi,
  Hrm,
  Wrm,
  Grm,
  qrm,
  zrm,
  Vrm,
  Krm,
  Yrm,
  EHa,
  Xrm,
  Qrm,
  Zrm,
  Jrm,
  esm,
  tsm,
  nsm = L({
    "full_self_driving_pb.js"() {
      "use strict";

      E(), hr(), obe = x.makeEnum("aiserver.v1.FullSelfDrivingMode", [{
        no: 0,
        name: "FULL_SELF_DRIVING_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FULL_SELF_DRIVING_MODE_SUGGEST",
        localName: "SUGGEST"
      }, {
        no: 2,
        name: "FULL_SELF_DRIVING_MODE_APPLY",
        localName: "APPLY"
      }]), prm = x.makeEnum("aiserver.v1.FullSelfDrivingRunSuggestionState", [{
        no: 0,
        name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_RUNNING",
        localName: "RUNNING"
      }, {
        no: 2,
        name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NO_CHANGES",
        localName: "NO_CHANGES"
      }, {
        no: 3,
        name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_READY",
        localName: "READY"
      }, {
        no: 4,
        name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NOT_SUGGEST_MODE",
        localName: "NOT_SUGGEST_MODE"
      }]), mrm = x.makeEnum("aiserver.v1.FullSelfDrivingCloudCommandAction", [{
        no: 0,
        name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_SPAWNED",
        localName: "SPAWNED"
      }, {
        no: 2,
        name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_FOLLOWED_UP",
        localName: "FOLLOWED_UP"
      }]), frm = x.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }]), grm = x.makeMessageType("aiserver.v1.SetFullSelfDrivingConfigResponse", () => [{
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }, {
        no: 3,
        name: "spawned_bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "auto_started",
        kind: "scalar",
        T: 8
      }]), vrm = x.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }]), _rm = x.makeMessageType("aiserver.v1.GetFullSelfDrivingConfigResponse", () => [{
        no: 1,
        name: "has_config",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "enabled",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }, {
        no: 4,
        name: "auto_started",
        kind: "scalar",
        T: 8
      }]), brm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), yrm = x.makeMessageType("aiserver.v1.FullSelfDrivingRunLiveStatus", () => [{
        no: 1,
        name: "state",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "loading_messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "updated_at",
        kind: "message",
        T: Fs
      }]), Srm = x.makeMessageType("aiserver.v1.FullSelfDrivingRun", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "created_at",
        kind: "message",
        T: Fs
      }, {
        no: 4,
        name: "first_finished_at",
        kind: "message",
        T: Fs
      }, {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "auto_branch",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "files_changed",
        kind: "scalar",
        T: 5
      }, {
        no: 8,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "active_run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "latest_status_update",
        kind: "message",
        T: yrm,
        opt: !0
      }]), krm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingRunsResponse", () => [{
        no: 1,
        name: "runs",
        kind: "message",
        T: Srm,
        repeated: !0
      }]), wrm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "include_superseded",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "kinds",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), tIn = x.makeMessageType("aiserver.v1.FullSelfDrivingFinding", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "last_updated_at",
        kind: "message",
        T: Fs
      }, {
        no: 3,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "body",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 10,
        name: "payload",
        kind: "message",
        T: _h
      }, {
        no: 11,
        name: "superseded_by_stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 12,
        name: "superseded_reason",
        kind: "scalar",
        T: 9
      }, {
        no: 13,
        name: "dismissed_reason",
        kind: "scalar",
        T: 9
      }, {
        no: 14,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 16,
        name: "dedupe_key",
        kind: "scalar",
        T: 9
      }]), Crm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingFindingsResponse", () => [{
        no: 1,
        name: "findings",
        kind: "message",
        T: tIn,
        repeated: !0
      }]), Trm = x.makeMessageType("aiserver.v1.FullSelfDrivingOutputInput", () => [{
        no: 1,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "title",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "body",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "action",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "payload",
        kind: "message",
        T: _h
      }]), Erm = x.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Irm = x.makeMessageType("aiserver.v1.DismissFullSelfDrivingOutputResponse", () => [{
        no: 1,
        name: "finding",
        kind: "message",
        T: tIn
      }]), xrm = x.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }]), Arm = x.makeMessageType("aiserver.v1.UndoFullSelfDrivingOutputResponse", () => [{
        no: 1,
        name: "finding",
        kind: "message",
        T: tIn
      }]), Rrm = x.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }]), Prm = x.makeMessageType("aiserver.v1.GetFullSelfDrivingRunSuggestionResponse", () => [{
        no: 1,
        name: "state",
        kind: "enum",
        T: x.getEnumType(prm)
      }, {
        no: 2,
        name: "side_branch_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "create_pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "already_applied",
        kind: "scalar",
        T: 8
      }]), Mrm = x.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "preview_base_commit_sha",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Drm = x.makeMessageType("aiserver.v1.ApplyFullSelfDrivingSuggestionResponse", () => [{
        no: 1,
        name: "new_pr_head_sha",
        kind: "scalar",
        T: 9
      }]), Nrm = x.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "status",
        kind: "scalar",
        T: 9
      }]), Lrm = x.makeMessageType("aiserver.v1.UpdateFullSelfDrivingFindingStatusResponse", () => [{
        no: 1,
        name: "finding",
        kind: "message",
        T: tIn
      }]), Orm = x.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "event_id",
        kind: "scalar",
        T: 9
      }]), Frm = x.makeMessageType("aiserver.v1.RunFullSelfDrivingWorkflowSuggestionResponse", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "spawned_new_run",
        kind: "scalar",
        T: 8
      }]), Brm = x.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }, {
        no: 3,
        name: "user_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "trigger_description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "model_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Urm = x.makeMessageType("aiserver.v1.RunFullSelfDrivingCloudCommandResponse", () => [{
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "action",
        kind: "enum",
        T: x.getEnumType(mrm)
      }, {
        no: 3,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }]), jrm = x.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(obe)
      }, {
        no: 4,
        name: "enable_config",
        kind: "scalar",
        T: 8
      }]), $rm = x.makeMessageType("aiserver.v1.EnrollExternalFullSelfDrivingRunResponse", () => [{
        no: 1,
        name: "enrolled",
        kind: "scalar",
        T: 8
      }]), cwi = x.makeMessageType("aiserver.v1.FullSelfDrivingPrScopedSuggestion", () => [{
        no: 1,
        name: "finding",
        kind: "message",
        T: tIn
      }, {
        no: 2,
        name: "producer",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "producer_run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "created_by_user_id",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "created_by_team_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }]), Hrm = x.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "producer",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "producer_run_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "output",
        kind: "message",
        T: Trm
      }]), Wrm = x.makeMessageType("aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionResponse", () => [{
        no: 1,
        name: "suggestion",
        kind: "message",
        T: cwi
      }]), Grm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "include_superseded",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "kinds",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), qrm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsResponse", () => [{
        no: 1,
        name: "suggestions",
        kind: "message",
        T: cwi,
        repeated: !0
      }]), zrm = x.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "reason",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Vrm = x.makeMessageType("aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusResponse", () => [{
        no: 1,
        name: "suggestion",
        kind: "message",
        T: cwi
      }]), Krm = x.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionRequest", () => [{
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "stable_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "event_id",
        kind: "scalar",
        T: 9
      }]), Yrm = x.makeMessageType("aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionResponse", () => [{
        no: 1,
        name: "new_pr_head_sha",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "suggestion",
        kind: "message",
        T: cwi
      }]), EHa = x.makeMessageType("aiserver.v1.FullSelfDrivingAutoApplyConfig", () => [{
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "created_at",
        kind: "message",
        T: Fs
      }, {
        no: 7,
        name: "producer",
        kind: "scalar",
        T: 9
      }]), Xrm = x.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigRequest", () => [{
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "producer",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Qrm = x.makeMessageType("aiserver.v1.RecordFullSelfDrivingAutoApplyConfigResponse", () => [{
        no: 1,
        name: "config",
        kind: "message",
        T: EHa
      }]), Zrm = x.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigRequest", () => [{
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "producer",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Jrm = x.makeMessageType("aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigResponse", () => [{
        no: 1,
        name: "deleted",
        kind: "scalar",
        T: 8
      }]), esm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsRequest", () => [{
        no: 1,
        name: "repo_owner",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "repo_name",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "producer",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), tsm = x.makeMessageType("aiserver.v1.ListFullSelfDrivingAutoApplyConfigsResponse", () => [{
        no: 1,
        name: "configs",
        kind: "message",
        T: EHa,
        repeated: !0
      }]);
    }
  }),
  IHa