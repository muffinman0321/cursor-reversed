OffboardingBanner = proto3.makeMessageType("aiserver.v1.OffboardingBanner", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "severity",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "countdown_date_epoch_millis",
    kind: "scalar",
    T: 3,
    opt: !0
  }, {
    no: 5,
    name: "dismissible",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "flow_type",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "phase_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "action_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ClientActionRequest = proto3.makeMessageType("aiserver.v1.ClientActionRequest", () => [{
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "args",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }]),
  ClientActionResponse = proto3.makeMessageType("aiserver.v1.ClientActionResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "info_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "open_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "confirmation",
    kind: "message",
    T: ClientActionConfirmation,
    opt: !0
  }]),
  ClientActionConfirmation = proto3.makeMessageType("aiserver.v1.ClientActionConfirmation", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "confirm_label",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "action",
    kind: "message",
    T: DashboardAction
  }]),
  Rule = proto3.makeMessageType("aiserver.v1.Rule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "agent_type",
    kind: "enum",
    T: proto3.getEnumType(TeamRuleAgentType)
  }]),
  GetTeamRulesRequest = proto3.makeMessageType("aiserver.v1.GetTeamRulesRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "include_member_group_rules",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetTeamRulesResponse = proto3.makeMessageType("aiserver.v1.GetTeamRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: Rule,
    repeated: !0
  }]),
  CreateTeamRuleRequest = proto3.makeMessageType("aiserver.v1.CreateTeamRuleRequest", () => [{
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
    no: 5,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "agent_type",
    kind: "enum",
    T: proto3.getEnumType(TeamRuleAgentType)
  }]),
  CreateTeamRuleResponse = proto3.makeMessageType("aiserver.v1.CreateTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: Rule
  }]),
  UpdateTeamRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "agent_type",
    kind: "enum",
    T: proto3.getEnumType(TeamRuleAgentType),
    opt: !0
  }]),
  UpdateTeamRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: Rule
  }]),
  DeleteTeamRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DeleteTeamRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamRuleResponse", []),
  GetTeamGroupRulesRequest = proto3.makeMessageType("aiserver.v1.GetTeamGroupRulesRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_public_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetTeamGroupRulesResponse = proto3.makeMessageType("aiserver.v1.GetTeamGroupRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: Rule,
    repeated: !0
  }]),
  CreateTeamGroupRuleRequest = proto3.makeMessageType("aiserver.v1.CreateTeamGroupRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 8,
    name: "agent_type",
    kind: "enum",
    T: proto3.getEnumType(TeamRuleAgentType)
  }]),
  CreateTeamGroupRuleResponse = proto3.makeMessageType("aiserver.v1.CreateTeamGroupRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: Rule
  }]),
  UpdateTeamGroupRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "globs",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 9,
    name: "agent_type",
    kind: "enum",
    T: proto3.getEnumType(TeamRuleAgentType),
    opt: !0
  }]),
  UpdateTeamGroupRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamGroupRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: Rule
  }]),
  DeleteTeamGroupRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRuleRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "group_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteTeamGroupRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamGroupRuleResponse", []),
  TeamHook = proto3.makeMessageType("aiserver.v1.TeamHook", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "hook_step",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "script_name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetTeamHooksRequest = proto3.makeMessageType("aiserver.v1.GetTeamHooksRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamHooksResponse = proto3.makeMessageType("aiserver.v1.GetTeamHooksResponse", () => [{
    no: 1,
    name: "hooks",
    kind: "message",
    T: TeamHook,
    repeated: !0
  }]),
  CreateTeamHookRequest = proto3.makeMessageType("aiserver.v1.CreateTeamHookRequest", () => [{
    no: 1,
    name: "hook_step",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "script_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CreateTeamHookResponse = proto3.makeMessageType("aiserver.v1.CreateTeamHookResponse", () => [{
    no: 1,
    name: "hook",
    kind: "message",
    T: TeamHook
  }]),
  UpdateTeamHookRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamHookRequest", () => [{
    no: 1,
    name: "hook_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "script_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "operating_systems",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "script_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "hook_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "prompt_content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "prompt_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateTeamHookResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamHookResponse", () => [{
    no: 1,
    name: "hook",
    kind: "message",
    T: TeamHook
  }]),
  DeleteTeamHookRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamHookRequest", () => [{
    no: 1,
    name: "hook_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DeleteTeamHookResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamHookResponse", []),
  TeamCommand = proto3.makeMessageType("aiserver.v1.TeamCommand", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8
  }]),
  GetTeamCommandsRequest = proto3.makeMessageType("aiserver.v1.GetTeamCommandsRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetTeamCommandsResponse = proto3.makeMessageType("aiserver.v1.GetTeamCommandsResponse", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: TeamCommand,
    repeated: !0
  }]),
  CreateTeamCommandRequest = proto3.makeMessageType("aiserver.v1.CreateTeamCommandRequest", () => [{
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
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CreateTeamCommandResponse = proto3.makeMessageType("aiserver.v1.CreateTeamCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "message",
    T: TeamCommand
  }]),
  UpdateTeamCommandRequest = proto3.makeMessageType("aiserver.v1.UpdateTeamCommandRequest", () => [{
    no: 1,
    name: "command_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateTeamCommandResponse = proto3.makeMessageType("aiserver.v1.UpdateTeamCommandResponse", () => [{
    no: 1,
    name: "command",
    kind: "message",
    T: TeamCommand
  }]),
  DeleteTeamCommandRequest = proto3.makeMessageType("aiserver.v1.DeleteTeamCommandRequest", () => [{
    no: 1,
    name: "command_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DeleteTeamCommandResponse = proto3.makeMessageType("aiserver.v1.DeleteTeamCommandResponse", []),
  GlobalCommand = proto3.makeMessageType("aiserver.v1.GlobalCommand", () => [{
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
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "availability",
    kind: "enum",
    T: proto3.getEnumType(GlobalCommandAvailability)
  }, {
    no: 5,
    name: "argument_hint",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "disabled_surfaces",
    kind: "enum",
    T: proto3.getEnumType(GlobalCommandSurface),
    repeated: !0
  }, {
    no: 7,
    name: "requires_all_workspace_folders_are_git_repos",
    kind: "scalar",
    T: 8
  }]),
  GetGlobalCommandsRequest = proto3.makeMessageType("aiserver.v1.GetGlobalCommandsRequest", () => [{
    no: 1,
    name: "surface",
    kind: "enum",
    T: proto3.getEnumType(GlobalCommandSurface)
  }]),
  GetGlobalCommandsResponse = proto3.makeMessageType("aiserver.v1.GetGlobalCommandsResponse", () => [{
    no: 1,
    name: "commands",
    kind: "message",
    T: GlobalCommand,
    repeated: !0
  }]),
  GetRepoSlashCommandsRequest = proto3.makeMessageType("aiserver.v1.GetRepoSlashCommandsRequest", () => [{
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "include_project_plugin_skills",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetRepoSlashCommandsResponse = proto3.makeMessageType("aiserver.v1.GetRepoSlashCommandsResponse", () => [{
    no: 3,
    name: "skill_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "command_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "skills",
    kind: "message",
    T: SkillDescriptor2,
    repeated: !0
  }]),
  GetBackgroundComposerSlashCommandsRequest = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsRequest", () => [{
    no: 1,
    name: "bc_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetBackgroundComposerSlashCommandsResponse = proto3.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsResponse", () => [{
    no: 3,
    name: "skill_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 4,
    name: "command_names",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "skills",
    kind: "message",
    T: SkillDescriptor2,
    repeated: !0
  }, {
    no: 6,
    name: "commands",
    kind: "message",
    T: CommandDescriptor,
    repeated: !0
  }, {
    no: 8,
    name: "machine_inventory_pending",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  GetCloudAgentPluginsSnapshotRequest = proto3.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotRequest", () => [{
    no: 1,
    name: "use_replica",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CloudAgentPluginSnapshot = proto3.makeMessageType("aiserver.v1.CloudAgentPluginSnapshot", () => [{
    no: 1,
    name: "effective_plugin",
    kind: "message",
    T: EffectivePlugin
  }, {
    no: 3,
    name: "git_ref",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCloudAgentPluginsSnapshotResponse = proto3.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotResponse", () => [{
    no: 1,
    name: "snapshot_token",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "plugins",
    kind: "message",
    T: CloudAgentPluginSnapshot,
    repeated: !0
  }, {
    no: 3,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  BugbotRule = proto3.makeMessageType("aiserver.v1.BugbotRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }]),
  GetBugbotTeamRulesRequest = proto3.makeMessageType("aiserver.v1.GetBugbotTeamRulesRequest", () => [{
    no: 1,
    name: "active_only",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetBugbotTeamRulesResponse = proto3.makeMessageType("aiserver.v1.GetBugbotTeamRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: BugbotRule,
    repeated: !0
  }]),
  CreateBugbotTeamRuleRequest = proto3.makeMessageType("aiserver.v1.CreateBugbotTeamRuleRequest", () => [{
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
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CreateBugbotTeamRuleResponse = proto3.makeMessageType("aiserver.v1.CreateBugbotTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: BugbotRule
  }]),
  UpdateBugbotTeamRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "is_active",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "is_required",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  UpdateBugbotTeamRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: BugbotRule
  }]),
  DeleteBugbotTeamRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  DeleteBugbotTeamRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleResponse", []),
  GetBugbotLearnedRulesRequest = proto3.makeMessageType("aiserver.v1.GetBugbotLearnedRulesRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetBugbotLearnedRulesResponse = proto3.makeMessageType("aiserver.v1.GetBugbotLearnedRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: BugbotLearnedRule,
    repeated: !0
  }]),
  BugbotLearnedRule = proto3.makeMessageType("aiserver.v1.BugbotLearnedRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "example_pr_numbers",
    kind: "scalar",
    T: 5,
    repeated: !0
  }, {
    no: 11,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 12,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateBugbotLearnedRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateBugbotLearnedRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: BugbotLearnedRule
  }]),
  DeleteBugbotLearnedRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteBugbotLearnedRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleResponse", []),
  BugbotManualRepositoryRule = proto3.makeMessageType("aiserver.v1.BugbotManualRepositoryRule", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "repo_owner",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CreateBugbotManualRepositoryRuleRequest = proto3.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  CreateBugbotManualRepositoryRuleResponse = proto3.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: BugbotManualRepositoryRule
  }]),
  GetBugbotManualRepositoryRulesRequest = proto3.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesRequest", () => [{
    no: 1,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 2,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "repo_node_id_filter",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetBugbotManualRepositoryRulesResponse = proto3.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: BugbotManualRepositoryRule,
    repeated: !0
  }]),
  UpdateBugbotManualRepositoryRuleRequest = proto3.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "scoped_paths",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  UpdateBugbotManualRepositoryRuleResponse = proto3.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleResponse", () => [{
    no: 1,
    name: "rule",
    kind: "message",
    T: BugbotManualRepositoryRule
  }]),
  DeleteBugbotManualRepositoryRuleRequest = proto3.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  DeleteBugbotManualRepositoryRuleResponse = proto3.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleResponse", []),
  RunDiamondToBugbotMigrationRequest = proto3.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 3
  }, {
    no: 3,
    name: "ghe_application",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "graphite_workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "mode",
    kind: "enum",
    T: proto3.getEnumType(DiamondToBugbotMigrationMode)
  }, {
    no: 6,
    name: "approved_preview_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "extracted_settings",
    kind: "message",
    T: Struct
  }]),
  RunDiamondToBugbotMigrationResponse = proto3.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationResponse", () => [{
    no: 1,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "preview_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "preview_json",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "repository_rules_json",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "apply_plan_json",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "audit_json",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 8,
    name: "blockers",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 9,
    name: "applied_operation_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 10,
    name: "skipped_operation_ids",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 11,
    name: "resolved_team_id",
    kind: "scalar",
    T: 5
  }]),
  GetBugbotRuleAnalyticsRequest = proto3.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsRequest", () => [{
    no: 1,
    name: "date_range_start",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "date_range_end",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetBugbotRuleAnalyticsResponse = proto3.makeMessageType("aiserver.v1.GetBugbotRuleAnalyticsResponse", () => [{
    no: 1,
    name: "rules",
    kind: "message",
    T: BugbotRuleAnalytics,
    repeated: !0
  }]),
  BugbotRuleAnalytics = proto3.makeMessageType("aiserver.v1.BugbotRuleAnalytics", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "rule_type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "content",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "repositories",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "issues_found",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "prs_reviewed",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "accepted_issues",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "acceptance_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 10,
    name: "upvote_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 11,
    name: "downvote_rate",
    kind: "scalar",
    T: 1
  }, {
    no: 12,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "created_at",
    kind: "scalar",
    T: 9
  }]),
  GetBugbotRuleByIdRequest = proto3.makeMessageType("aiserver.v1.GetBugbotRuleByIdRequest", () => [{
    no: 1,
    name: "rule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetBugbotRuleByIdResponse = proto3.makeMessageType("aiserver.v1.GetBugbotRuleByIdResponse", () => [{
    no: 1,
    name: "team_rule",
    kind: "message",
    T: BugbotRule,
    opt: !0
  }, {
    no: 2,
    name: "learned_rule",
    kind: "message",
    T: BugbotLearnedRule,
    opt: !0
  }, {
    no: 3,
    name: "analytics",
    kind: "message",
    T: BugbotRuleAnalytics
  }, {
    no: 4,
    name: "manual_rule",
    kind: "message",
    T: BugbotManualRepositoryRule,
    opt: !0
  }]),
  SharedConversationCreator = proto3.makeMessageType("aiserver.v1.SharedConversationCreator", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SharedConversationMetadata = proto3.makeMessageType("aiserver.v1.SharedConversationMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedConversationVisibility)
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "creator",
    kind: "message",
    T: SharedConversationCreator
  }, {
    no: 6,
    name: "conversation_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SharedConversationLatestPlan = proto3.makeMessageType("aiserver.v1.SharedConversationLatestPlan", () => [{
    no: 1,
    name: "plan_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
  }]),
  SharedCanvasCreator = proto3.makeMessageType("aiserver.v1.SharedCanvasCreator", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "first_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  SharedCanvasMetadata = proto3.makeMessageType("aiserver.v1.SharedCanvasMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedCanvasVisibility)
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "creator",
    kind: "message",
    T: SharedCanvasCreator
  }, {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 9
  }]),
  ShareCanvasRequest = proto3.makeMessageType("aiserver.v1.ShareCanvasRequest", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visibility",
    kind: "enum",
    T: proto3.getEnumType(SharedCanvasVisibility)
  }, {
    no: 3,
    name: "app_js",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "data_json",
    kind: "scalar",
    T: 12
  }, {
    no: 6,
    name: "canvas_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ShareCanvasResponse = proto3.makeMessageType("aiserver.v1.ShareCanvasResponse", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "share_url",
    kind: "scalar",
    T: 9
  }]),
  GetSharedCanvasRequest = proto3.makeMessageType("aiserver.v1.GetSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "metadata_only",
    kind: "scalar",
    T: 8
  }]),
  GetSharedCanvasResponse = proto3.makeMessageType("aiserver.v1.GetSharedCanvasResponse", () => [{
    no: 1,
    name: "metadata",
    kind: "message",
    T: SharedCanvasMetadata
  }, {
    no: 2,
    name: "app_js",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "data_json",
    kind: "scalar",
    T: 12
  }]),
  GetPublicSharedCanvasRequest = proto3.makeMessageType("aiserver.v1.GetPublicSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  PublicSharedCanvasPreview = proto3.makeMessageType("aiserver.v1.PublicSharedCanvasPreview", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9
  }]),
  GetPublicSharedCanvasResponse = proto3.makeMessageType("aiserver.v1.GetPublicSharedCanvasResponse", () => [{
    no: 1,
    name: "preview",
    kind: "message",
    T: PublicSharedCanvasPreview
  }]),
  ListSharedCanvasesRequest = proto3.makeMessageType("aiserver.v1.ListSharedCanvasesRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 13,
    opt: !0
  }, {
    no: 2,
    name: "created_before",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "creator_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListSharedCanvasesResponse = proto3.makeMessageType("aiserver.v1.ListSharedCanvasesResponse", () => [{
    no: 1,
    name: "canvases",
    kind: "message",
    T: SharedCanvasMetadata,
    repeated: !0
  }, {
    no: 2,
    name: "has_more",
    kind: "scalar",
    T: 8
  }]),
  DeleteSharedCanvasRequest = proto3.makeMessageType("aiserver.v1.DeleteSharedCanvasRequest", () => [{
    no: 1,
    name: "share_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteSharedCanvasResponse = proto3.makeMessageType("aiserver.v1.DeleteSharedCanvasResponse", []),
  LookupSharedCanvasByKeyRequest = proto3.makeMessageType("aiserver.v1.LookupSharedCanvasByKeyRequest", () => [{
    no: 1,
    name: "canvas_key",
    kind: "scalar",
    T: 9
  }])