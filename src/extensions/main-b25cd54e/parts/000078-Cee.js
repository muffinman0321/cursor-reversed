Cee = $e.makeMessageType("aiserver.v1.GetBugbotMergedPrScanSummaryResponse.Finding", () => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "category",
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
      name: "pr_number",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "pr_url",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 11,
      name: "code_lines",
      kind: "scalar",
      T: 9,
      repeated: !0
    }, {
      no: 12,
      name: "installation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "repo_node_id",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "pr_merged_at_epoch_millis",
      kind: "scalar",
      T: 3
    }, {
      no: 15,
      name: "pr_title",
      kind: "scalar",
      T: 9
    }, {
      no: 16,
      name: "diff_hunk",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetBugbotMergedPrScanSummaryResponse_Finding"
    }),
    bee = $e.makeMessageType("aiserver.v1.BugbotModePrompt", () => [{
      no: 1,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "sort_order",
      kind: "scalar",
      T: 5
    }]),
    Uee = $e.makeMessageType("aiserver.v1.GetBugbotModeRequest", []),
    Pee = $e.makeMessageType("aiserver.v1.GetBugbotModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }]),
    Dee = $e.makeMessageType("aiserver.v1.UpdateBugbotModeRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }, {
      no: 4,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    Lee = $e.makeMessageType("aiserver.v1.UpdateBugbotModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }]),
    Gee = $e.makeMessageType("aiserver.v1.GetBugBotProUserModeRequest", []),
    wee = $e.makeMessageType("aiserver.v1.GetBugBotProUserModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }]),
    Fee = $e.makeMessageType("aiserver.v1.UpdateBugBotProUserModeRequest", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }]),
    Bee = $e.makeMessageType("aiserver.v1.UpdateBugBotProUserModeResponse", () => [{
      no: 1,
      name: "mode",
      kind: "enum",
      T: $e.getEnumType(VU)
    }, {
      no: 2,
      name: "prompts",
      kind: "message",
      T: bee,
      repeated: !0
    }]),
    qee = $e.makeMessageType("aiserver.v1.RevokeBugBotLicensesRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "new_num_licenses",
      kind: "scalar",
      T: 5
    }]),
    xee = $e.makeMessageType("aiserver.v1.RevokeBugBotLicensesResponse", []),
    Vee = $e.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "github_user_node_id",
      kind: "scalar",
      T: 9
    }]),
    Kee = $e.makeMessageType("aiserver.v1.RevokeUserBugbotLicenseResponse", []),
    Yee = $e.makeMessageType("aiserver.v1.RedeemGiftCodeRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }]),
    jee = $e.makeMessageType("aiserver.v1.RedeemGiftCodeResponse", () => [{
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
      name: "credit_cents",
      kind: "scalar",
      T: 5,
      opt: !0
    }, {
      no: 4,
      name: "currency",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Wee = $e.makeMessageType("aiserver.v1.GetEventCodeInfoRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }]),
    Hee = $e.makeMessageType("aiserver.v1.GetEventCodeInfoResponse", () => [{
      no: 1,
      name: "found",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "event_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "credit_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 4,
      name: "claim_state",
      kind: "enum",
      T: $e.getEnumType(KU)
    }, {
      no: 5,
      name: "claim_starts_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "claim_ends_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 7,
      name: "credit_ttl_days",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "credit_destination",
      kind: "enum",
      T: $e.getEnumType(YU)
    }]),
    Jee = $e.makeMessageType("aiserver.v1.RedeemEventCodeRequest", () => [{
      no: 1,
      name: "code",
      kind: "scalar",
      T: 9
    }]),
    zee = $e.makeMessageType("aiserver.v1.RedeemEventCodeResponse", () => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "claim_state",
      kind: "enum",
      T: $e.getEnumType(KU)
    }, {
      no: 3,
      name: "already_claimed",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "credit_cents",
      kind: "scalar",
      T: 3
    }, {
      no: 5,
      name: "grant_expires_at_ms",
      kind: "scalar",
      T: 3
    }, {
      no: 6,
      name: "credit_destination",
      kind: "enum",
      T: $e.getEnumType(YU)
    }]),
    Xee = $e.makeMessageType("aiserver.v1.GetActiveOffboardingBannerRequest", () => [{
      no: 1,
      name: "team_id",
      kind: "scalar",
      T: 5,
      opt: !0
    }]),
    $ee = $e.makeMessageType("aiserver.v1.GetActiveOffboardingBannerResponse", () => [{
      no: 1,
      name: "has_banner",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "banner",
      kind: "message",
      T: Qee,
      opt: !0
    }]),
    Qee = $e.makeMessageType("aiserver.v1.OffboardingBanner", () => [{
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
    Zee = $e.makeMessageType("aiserver.v1.ClientActionRequest", () => [{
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
    eae = $e.makeMessageType("aiserver.v1.ClientActionResponse", () => [{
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
      T: aae,
      opt: !0
    }]),
    aae = $e.makeMessageType("aiserver.v1.ClientActionConfirmation", () => [{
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
      T: oo
    }]),
    nae = $e.makeMessageType("aiserver.v1.Rule", () => [{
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
      T: $e.getEnumType(jU)
    }]),
    sae = $e.makeMessageType("aiserver.v1.GetTeamRulesRequest", () => [{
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
    oae = $e.makeMessageType("aiserver.v1.GetTeamRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: nae,
      repeated: !0
    }]),
    rae = $e.makeMessageType("aiserver.v1.CreateTeamRuleRequest", () => [{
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
      T: $e.getEnumType(jU)
    }]),
    tae = $e.makeMessageType("aiserver.v1.CreateTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: nae
    }]),
    iae = $e.makeMessageType("aiserver.v1.UpdateTeamRuleRequest", () => [{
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
      T: $e.getEnumType(jU),
      opt: !0
    }]),
    mae = $e.makeMessageType("aiserver.v1.UpdateTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: nae
    }]),
    lae = $e.makeMessageType("aiserver.v1.DeleteTeamRuleRequest", () => [{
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
    dae = $e.makeMessageType("aiserver.v1.DeleteTeamRuleResponse", []),
    cae = $e.makeMessageType("aiserver.v1.GetTeamGroupRulesRequest", () => [{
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
    Tae = $e.makeMessageType("aiserver.v1.GetTeamGroupRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: nae,
      repeated: !0
    }]),
    pae = $e.makeMessageType("aiserver.v1.CreateTeamGroupRuleRequest", () => [{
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
      T: $e.getEnumType(jU)
    }]),
    _ae = $e.makeMessageType("aiserver.v1.CreateTeamGroupRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: nae
    }]),
    kae = $e.makeMessageType("aiserver.v1.UpdateTeamGroupRuleRequest", () => [{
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
      T: $e.getEnumType(jU),
      opt: !0
    }]),
    uae = $e.makeMessageType("aiserver.v1.UpdateTeamGroupRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: nae
    }]),
    gae = $e.makeMessageType("aiserver.v1.DeleteTeamGroupRuleRequest", () => [{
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
    Eae = $e.makeMessageType("aiserver.v1.DeleteTeamGroupRuleResponse", []),
    vae = $e.makeMessageType("aiserver.v1.TeamHook", () => [{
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
    yae = $e.makeMessageType("aiserver.v1.GetTeamHooksRequest", () => [{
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
    Sae = $e.makeMessageType("aiserver.v1.GetTeamHooksResponse", () => [{
      no: 1,
      name: "hooks",
      kind: "message",
      T: vae,
      repeated: !0
    }]),
    Rae = $e.makeMessageType("aiserver.v1.CreateTeamHookRequest", () => [{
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
    Iae = $e.makeMessageType("aiserver.v1.CreateTeamHookResponse", () => [{
      no: 1,
      name: "hook",
      kind: "message",
      T: vae
    }]),
    Nae = $e.makeMessageType("aiserver.v1.UpdateTeamHookRequest", () => [{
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
    fae = $e.makeMessageType("aiserver.v1.UpdateTeamHookResponse", () => [{
      no: 1,
      name: "hook",
      kind: "message",
      T: vae
    }]),
    Oae = $e.makeMessageType("aiserver.v1.DeleteTeamHookRequest", () => [{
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
    hae = $e.makeMessageType("aiserver.v1.DeleteTeamHookResponse", []),
    Aae = $e.makeMessageType("aiserver.v1.TeamCommand", () => [{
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
    Mae = $e.makeMessageType("aiserver.v1.GetTeamCommandsRequest", () => [{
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
    Cae = $e.makeMessageType("aiserver.v1.GetTeamCommandsResponse", () => [{
      no: 1,
      name: "commands",
      kind: "message",
      T: Aae,
      repeated: !0
    }]),
    bae = $e.makeMessageType("aiserver.v1.CreateTeamCommandRequest", () => [{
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
    Uae = $e.makeMessageType("aiserver.v1.CreateTeamCommandResponse", () => [{
      no: 1,
      name: "command",
      kind: "message",
      T: Aae
    }]),
    Pae = $e.makeMessageType("aiserver.v1.UpdateTeamCommandRequest", () => [{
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
    Dae = $e.makeMessageType("aiserver.v1.UpdateTeamCommandResponse", () => [{
      no: 1,
      name: "command",
      kind: "message",
      T: Aae
    }]),
    Lae = $e.makeMessageType("aiserver.v1.DeleteTeamCommandRequest", () => [{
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
    Gae = $e.makeMessageType("aiserver.v1.DeleteTeamCommandResponse", []),
    wae = $e.makeMessageType("aiserver.v1.GlobalCommand", () => [{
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
      T: $e.getEnumType(WU)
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
      T: $e.getEnumType(HU),
      repeated: !0
    }, {
      no: 7,
      name: "requires_all_workspace_folders_are_git_repos",
      kind: "scalar",
      T: 8
    }]),
    Fae = $e.makeMessageType("aiserver.v1.GetGlobalCommandsRequest", () => [{
      no: 1,
      name: "surface",
      kind: "enum",
      T: $e.getEnumType(HU)
    }]),
    Bae = $e.makeMessageType("aiserver.v1.GetGlobalCommandsResponse", () => [{
      no: 1,
      name: "commands",
      kind: "message",
      T: wae,
      repeated: !0
    }]),
    qae = $e.makeMessageType("aiserver.v1.GetRepoSlashCommandsRequest", () => [{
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
    xae = $e.makeMessageType("aiserver.v1.GetRepoSlashCommandsResponse", () => [{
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
      T: Loe,
      repeated: !0
    }]),
    Vae = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsRequest", () => [{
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
    Kae = $e.makeMessageType("aiserver.v1.GetBackgroundComposerSlashCommandsResponse", () => [{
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
      T: Loe,
      repeated: !0
    }, {
      no: 6,
      name: "commands",
      kind: "message",
      T: qoe,
      repeated: !0
    }, {
      no: 8,
      name: "machine_inventory_pending",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    Yae = $e.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotRequest", () => [{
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
    jae = $e.makeMessageType("aiserver.v1.CloudAgentPluginSnapshot", () => [{
      no: 1,
      name: "effective_plugin",
      kind: "message",
      T: Ute
    }, {
      no: 3,
      name: "git_ref",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    Wae = $e.makeMessageType("aiserver.v1.GetCloudAgentPluginsSnapshotResponse", () => [{
      no: 1,
      name: "snapshot_token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "plugins",
      kind: "message",
      T: jae,
      repeated: !0
    }, {
      no: 3,
      name: "warnings",
      kind: "scalar",
      T: 9,
      repeated: !0
    }]),
    Hae = $e.makeMessageType("aiserver.v1.BugbotRule", () => [{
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
    Jae = $e.makeMessageType("aiserver.v1.GetBugbotTeamRulesRequest", () => [{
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
    zae = $e.makeMessageType("aiserver.v1.GetBugbotTeamRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: Hae,
      repeated: !0
    }]),
    Xae = $e.makeMessageType("aiserver.v1.CreateBugbotTeamRuleRequest", () => [{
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
    $ae = $e.makeMessageType("aiserver.v1.CreateBugbotTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Hae
    }]),
    Qae = $e.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleRequest", () => [{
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
    Zae = $e.makeMessageType("aiserver.v1.UpdateBugbotTeamRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: Hae
    }]),
    ene = $e.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleRequest", () => [{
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
    ane = $e.makeMessageType("aiserver.v1.DeleteBugbotTeamRuleResponse", []),
    nne = $e.makeMessageType("aiserver.v1.GetBugbotLearnedRulesRequest", () => [{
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
    sne = $e.makeMessageType("aiserver.v1.GetBugbotLearnedRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: one,
      repeated: !0
    }]),
    one = $e.makeMessageType("aiserver.v1.BugbotLearnedRule", () => [{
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
    rne = $e.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleRequest", () => [{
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
    tne = $e.makeMessageType("aiserver.v1.UpdateBugbotLearnedRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: one
    }]),
    ine = $e.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleRequest", () => [{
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
    mne = $e.makeMessageType("aiserver.v1.DeleteBugbotLearnedRuleResponse", []),
    lne = $e.makeMessageType("aiserver.v1.BugbotManualRepositoryRule", () => [{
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
    dne = $e.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleRequest", () => [{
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
    cne = $e.makeMessageType("aiserver.v1.CreateBugbotManualRepositoryRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: lne
    }]),
    Tne = $e.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesRequest", () => [{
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
    pne = $e.makeMessageType("aiserver.v1.GetBugbotManualRepositoryRulesResponse", () => [{
      no: 1,
      name: "rules",
      kind: "message",
      T: lne,
      repeated: !0
    }]),
    _ne = $e.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleRequest", () => [{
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
    kne = $e.makeMessageType("aiserver.v1.UpdateBugbotManualRepositoryRuleResponse", () => [{
      no: 1,
      name: "rule",
      kind: "message",
      T: lne
    }]),
    une = $e.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleRequest", () => [{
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
    gne = $e.makeMessageType("aiserver.v1.DeleteBugbotManualRepositoryRuleResponse", []),
    Ene = $e.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationRequest", () => [{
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
      T: $e.getEnumType(JU)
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
      T: Fn
    }]),
    vne = $e.makeMessageType("aiserver.v1.RunDiamondToBugbotMigrationResponse", () => [{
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
    }])