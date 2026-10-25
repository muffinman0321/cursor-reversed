const agr = {
      composer_gc_safety_net_1s: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      tsgo_disable_auto_imports_internal: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      grok_bot_send_to_user_reminder_delegation: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      grok_bot_task_subagent_roster: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_hide_at_mentions_ab: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_onboarding_job_role: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_local_egress_default_on_ab: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_mobile_onboarding_job_role_optional: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_mobile_notifications_ask_redesign: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_desktop_onboarding_notifications_ask: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sand_onboarding_role_use_case_bots: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      limit_hit_ui_2026_06: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      limit_hit_ui_2027_07: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      third_party_usage_nudge_2026_07: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      third_party_usage_nudge_policy_2026_07: {
        client: !0,
        fallbackValues: {
          policy: "none"
        },
        parseValue: {
          policy: ggr(["none", "90", "75_90"])
        }
      },
      sand_usage_warning_policy_2026_08: {
        client: !0,
        fallbackValues: {
          policy: "none",
          firstThresholdPercent: 75,
          secondThresholdPercent: 90
        },
        parseValue: {
          policy: ggr(["none", "single", "double"]),
          firstThresholdPercent: wgr,
          secondThresholdPercent: wgr
        }
      },
      sand_group_chat_discouragement_2026_09: {
        client: !0,
        fallbackValues: {
          policy: "control"
        },
        parseValue: {
          policy: ggr(["control", "notice", "notice_and_hide_create"])
        }
      },
      sand_invite_teammates_placement_2026_09: {
        client: !0,
        fallbackValues: {
          placement: "control"
        },
        parseValue: {
          placement: ggr(["control", "profile_menu", "settings"])
        }
      },
      third_party_on_demand_nudge_2026_08: {
        client: !0,
        fallbackValues: {
          group: "control",
          copy: "cursor_models"
        },
        parseValue: {
          group: ggr(["control", "treatment"]),
          copy: ggr(["cursor_models", "grok_45"])
        }
      },
      new_chat_first_party_switch_2026_08: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      grok_45_app_open_recent_composers_2026_08: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      automations_button_in_ide: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      grok_bot_contextual_banner: {
        client: !0,
        fallbackValues: {
          enabled: !1,
          cooldown_days: 1,
          max_shows: 5
        },
        parseValue: {
          enabled: _gr,
          cooldown_days: wgr,
          max_shows: wgr
        }
      },
      grok_bot_contextual_banner_v2: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      parallel_agents_try_cloud_nudge_glass: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "try_cloud", "educational"])
        }
      },
      dashboard_user_checklist_enterprise: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      dashboard_admin_setup_enterprise: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      dashboard_team_admin_onboarding_checklist: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      new_team_add_teammates_callout: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "callout"])
        }
      },
      new_team_name_prefill: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "domain_brand"])
        }
      },
      dashboard_member_remove_modal: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment_info", "treatment_warning"])
        }
      },
      push_mcps: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "enabled"])
        }
      },
      glass_setup_cloud_pill: {
        client: !0,
        fallbackValues: {
          enabled: !1,
          variant: "ghost"
        },
        parseValue: {
          enabled: _gr,
          variant: ggr(["ghost", "primary"])
        }
      },
      send_to_cloud_composer_glass: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      connect_repo_env_setup_pill_glass: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      ide_connect_git_repos_start: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      ide_steer_from_cloud_start: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      glass_account_menu_ios_download: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      glass_account_menu_grok_bot: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      glass_account_menu_usage_remaining: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      glass_agent_demos_setup_pill: {
        client: !0,
        fallbackValues: {
          enabled: !1,
          variant: "ghost",
          cloud_target_only: !1
        },
        parseValue: {
          enabled: _gr,
          variant: ggr(["ghost", "primary"]),
          cloud_target_only: _gr
        }
      },
      cloud_setup_cta_glass_running_agent_session: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "chat_title", "composer_pill"])
        }
      },
      set_up_env_pill_glass: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      agent_desktop_glass_env_setup: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      new_tag_cloud_runtime_glass: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      runtime_picker_discovery_nudge_glass: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      remote_control_runtime_picker_glass: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      default_web_users_cloud_in_glass: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      cloud_setup_cta_web_running_agent_session: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      suggested_prompts: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      suggested_mode_switch: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "nudge"])
        }
      },
      customize_default_manage_tab: {
        client: !0,
        fallbackValues: {
          tab: "plugins"
        },
        parseValue: {
          tab: ggr(["plugins", "mcps"])
        }
      },
      customize_grok_bot_callout: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      marketplace_card_install_cta_ab: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "card_cta"])
        }
      },
      marketplace_detail_authenticate_cta_ab: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "detail_auth_cta"])
        }
      },
      marketplace_try_in_chat_prompt_ab: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "concrete_use_case_prompt"])
        }
      },
      composer_run_button_style: {
        client: !0,
        fallbackValues: {
          buttonStyle: "primary"
        },
        parseValue: {
          buttonStyle: ggr(["primary", "secondary"])
        }
      },
      new_placeholder: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      cursor_launch_at_login: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      subscription_only_degraded_extended_usage: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      onboarding_default_layout_agent: {
        client: !0,
        fallbackValues: {
          enabled: "false"
        },
        parseValue: {
          enabled: ygr
        }
      },
      onboarding_left_right_chat: {
        client: !0,
        fallbackValues: {
          enabled: "left"
        },
        parseValue: {
          enabled: ggr(["left", "right"])
        }
      },
      separate_auto_and_api_usage_bars_for_individuals: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "test"])
        }
      },
      onboarding_skip_post_login: {
        client: !0,
        fallbackValues: {
          enabled: "control"
        },
        parseValue: {
          enabled: ggr(["control", "remove_features"])
        }
      },
      free_user_locked_model_2026_05: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "composer_2_5_fast", "composer_2_5", "grok_4_6"])
        }
      },
      free_user_composer_grok_picker_2026_07: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      model_picker_promote_first_party_v3: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "grouped_auto_expand"])
        }
      },
      model_picker_usage_display_2026_08: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "show_labels"])
        }
      },
      free_user_usage_summary_display_mode: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "always_show_percentage"])
        }
      },
      pro_auto_mode_new_users: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "pro_and_auto_default_auto", "pro_and_auto_default_pro"])
        }
      },
      pro_auto_mode_existing_users: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "pro_and_auto_default_auto_with_nudge"])
        }
      },
      premium_auto_mode: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "premium_auto_option"])
        }
      },
      terminal_tip: {
        client: !0,
        fallbackValues: {
          enabled: !1,
          message: "Install Cursor CLI?",
          action: "curl https://cursor.com/install -fsS | bash",
          show_every_hours: 0,
          show_count: 0
        },
        parseValue: {
          enabled: _gr,
          message: ygr,
          action: ygr,
          show_every_hours: wgr,
          show_count: wgr
        }
      },
      cli_install_ad: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      new_chat_auto_switch: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "popup", "inline_banner"])
        }
      },
      team_pending_cancellation_cancel_now: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      yearly_upgrade_inplace: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      portal_od_enable_limit_hit_2026_08: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      dashboard_user_menu_view_plans: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      dashboard_create_team_sidebar_cta: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      sidebar_bottom_section_cta: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "create_team", "upgrade_to_pro"])
        }
      },
      sidebar_grok_bot_cta: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      agents_grok_bot_cta: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      spending_grok_bot_cta: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      free_user_create_team_cta: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      dashboard_free_overview_cleanup: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "used_percentage", "remaining_percentage"])
        }
      },
      download_bottom_dashboard: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      web_grok_bot_launch_ad: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      web_cloud_agents_agent_window_ad: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      router_settings_disabled_info: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      onboarding_redirect_git_to_login_deep_control: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      dashboard_invite_modal_version: {
        client: !0,
        fallbackValues: {
          variant: "v2"
        },
        parseValue: {
          variant: ggr(["v2", "v3", "v3-contacts"])
        }
      },
      set_up_env_pill_web: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      completely_free_env_setup_glass_and_web: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "primary", "secondary", "tertiary"])
        }
      },
      env_setup_free_callout_web: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      completely_free_env_setup_glass: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "treatment"])
        }
      },
      dynamic_automation_templates: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      team_pinned_marketplace_plugins: {
        client: !0,
        fallbackValues: {
          group: "control"
        },
        parseValue: {
          group: ggr(["control", "treatment"])
        }
      },
      glass_ftux_wizard: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      glass_ftux_app_scan: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      terminal_agent_integration: {
        client: !0,
        fallbackValues: {
          enabled: !1
        },
        parseValue: {
          enabled: _gr
        }
      },
      ide_update_ux_exp: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "sidebar", "non_sidebar"])
        }
      },
      effort_first_model_picker: {
        client: !0,
        fallbackValues: {
          variant: "control"
        },
        parseValue: {
          variant: ggr(["control", "treatment"])
        }
      },
      effort_first_show_grok_name: {
        client: !0,
        fallbackValues: {},
        parseValue: {}
      }
    };
    Object.keys(agr);