Lrt = Object.keys(tTe), nTe = {
        composer_gc_safety_net_1s: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        tsgo_disable_auto_imports_internal: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        grok_bot_send_to_user_reminder_delegation: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        grok_bot_task_subagent_roster: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_hide_at_mentions_ab: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_onboarding_job_role: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_local_egress_default_on_ab: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_mobile_onboarding_job_role_optional: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_mobile_notifications_ask_redesign: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_desktop_onboarding_notifications_ask: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sand_onboarding_role_use_case_bots: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        limit_hit_ui_2026_06: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        limit_hit_ui_2027_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        third_party_usage_nudge_2026_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        third_party_usage_nudge_policy_2026_07: {
          client: !0,
          fallbackValues: {
            policy: "none"
          },
          parseValue: {
            policy: Re(["none", "90", "75_90"])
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
            policy: Re(["none", "single", "double"]),
            firstThresholdPercent: ju,
            secondThresholdPercent: ju
          }
        },
        sand_group_chat_discouragement_2026_09: {
          client: !0,
          fallbackValues: {
            policy: "control"
          },
          parseValue: {
            policy: Re(["control", "notice", "notice_and_hide_create"])
          }
        },
        sand_invite_teammates_placement_2026_09: {
          client: !0,
          fallbackValues: {
            placement: "control"
          },
          parseValue: {
            placement: Re(["control", "profile_menu", "settings"])
          }
        },
        third_party_on_demand_nudge_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control",
            copy: "cursor_models"
          },
          parseValue: {
            group: Re(["control", "treatment"]),
            copy: Re(["cursor_models", "grok_45"])
          }
        },
        new_chat_first_party_switch_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        grok_45_app_open_recent_composers_2026_08: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        automations_button_in_ide: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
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
            enabled: we,
            cooldown_days: ju,
            max_shows: ju
          }
        },
        grok_bot_contextual_banner_v2: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        parallel_agents_try_cloud_nudge_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "try_cloud", "educational"])
          }
        },
        dashboard_user_checklist_enterprise: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        dashboard_admin_setup_enterprise: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        dashboard_team_admin_onboarding_checklist: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        new_team_add_teammates_callout: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "callout"])
          }
        },
        new_team_name_prefill: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "domain_brand"])
          }
        },
        dashboard_member_remove_modal: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment_info", "treatment_warning"])
          }
        },
        push_mcps: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "enabled"])
          }
        },
        glass_setup_cloud_pill: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            variant: "ghost"
          },
          parseValue: {
            enabled: we,
            variant: Re(["ghost", "primary"])
          }
        },
        send_to_cloud_composer_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        connect_repo_env_setup_pill_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        ide_connect_git_repos_start: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        ide_steer_from_cloud_start: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        glass_account_menu_ios_download: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        glass_account_menu_grok_bot: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        glass_account_menu_usage_remaining: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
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
            enabled: we,
            variant: Re(["ghost", "primary"]),
            cloud_target_only: we
          }
        },
        cloud_setup_cta_glass_running_agent_session: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "chat_title", "composer_pill"])
          }
        },
        set_up_env_pill_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        agent_desktop_glass_env_setup: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        new_tag_cloud_runtime_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        runtime_picker_discovery_nudge_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        remote_control_runtime_picker_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        default_web_users_cloud_in_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        cloud_setup_cta_web_running_agent_session: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        suggested_prompts: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        suggested_mode_switch: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "nudge"])
          }
        },
        customize_default_manage_tab: {
          client: !0,
          fallbackValues: {
            tab: "plugins"
          },
          parseValue: {
            tab: Re(["plugins", "mcps"])
          }
        },
        customize_grok_bot_callout: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        marketplace_card_install_cta_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "card_cta"])
          }
        },
        marketplace_detail_authenticate_cta_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "detail_auth_cta"])
          }
        },
        marketplace_try_in_chat_prompt_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "concrete_use_case_prompt"])
          }
        },
        composer_run_button_style: {
          client: !0,
          fallbackValues: {
            buttonStyle: "primary"
          },
          parseValue: {
            buttonStyle: Re(["primary", "secondary"])
          }
        },
        new_placeholder: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        cursor_launch_at_login: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        subscription_only_degraded_extended_usage: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        onboarding_default_layout_agent: {
          client: !0,
          fallbackValues: {
            enabled: "false"
          },
          parseValue: {
            enabled: Y1
          }
        },
        onboarding_left_right_chat: {
          client: !0,
          fallbackValues: {
            enabled: "left"
          },
          parseValue: {
            enabled: Re(["left", "right"])
          }
        },
        separate_auto_and_api_usage_bars_for_individuals: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "test"])
          }
        },
        onboarding_skip_post_login: {
          client: !0,
          fallbackValues: {
            enabled: "control"
          },
          parseValue: {
            enabled: Re(["control", "remove_features"])
          }
        },
        free_user_locked_model_2026_05: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "composer_2_5_fast", "composer_2_5", "grok_4_6"])
          }
        },
        free_user_composer_grok_picker_2026_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        model_picker_promote_first_party_v3: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "grouped_auto_expand"])
          }
        },
        model_picker_usage_display_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "show_labels"])
          }
        },
        free_user_usage_summary_display_mode: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "always_show_percentage"])
          }
        },
        pro_auto_mode_new_users: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "pro_and_auto_default_auto", "pro_and_auto_default_pro"])
          }
        },
        pro_auto_mode_existing_users: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "pro_and_auto_default_auto_with_nudge"])
          }
        },
        premium_auto_mode: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "premium_auto_option"])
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
            enabled: we,
            message: Y1,
            action: Y1,
            show_every_hours: ju,
            show_count: ju
          }
        },
        cli_install_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        new_chat_auto_switch: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "popup", "inline_banner"])
          }
        },
        team_pending_cancellation_cancel_now: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        yearly_upgrade_inplace: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        portal_od_enable_limit_hit_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        dashboard_user_menu_view_plans: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        dashboard_create_team_sidebar_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        sidebar_bottom_section_cta: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "create_team", "upgrade_to_pro"])
          }
        },
        sidebar_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        agents_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        spending_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        free_user_create_team_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        dashboard_free_overview_cleanup: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "used_percentage", "remaining_percentage"])
          }
        },
        download_bottom_dashboard: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        web_grok_bot_launch_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        web_cloud_agents_agent_window_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        router_settings_disabled_info: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        onboarding_redirect_git_to_login_deep_control: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        dashboard_invite_modal_version: {
          client: !0,
          fallbackValues: {
            variant: "v2"
          },
          parseValue: {
            variant: Re(["v2", "v3", "v3-contacts"])
          }
        },
        set_up_env_pill_web: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        completely_free_env_setup_glass_and_web: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "primary", "secondary", "tertiary"])
          }
        },
        env_setup_free_callout_web: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        completely_free_env_setup_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "treatment"])
          }
        },
        dynamic_automation_templates: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        team_pinned_marketplace_plugins: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: Re(["control", "treatment"])
          }
        },
        glass_ftux_wizard: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        glass_ftux_app_scan: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        terminal_agent_integration: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: we
          }
        },
        ide_update_ux_exp: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "sidebar", "non_sidebar"])
          }
        },
        effort_first_model_picker: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: Re(["control", "treatment"])
          }
        },
        effort_first_show_grok_name: {
          client: !0,
          fallbackValues: {},
          parseValue: {}
        }
      }, Urt = Object.keys(nTe), q2 = {
        fastRetryBaseDelayMs: h.number().min(1e3).max(36e5),
        fastRetryMaxDelayMs: h.number().min(1e3).max(36e5),
        fastRetryMaxAttempts: h.number().min(1).max(20).optional(),
        periodicRetryBaseDelayMs: h.number().min(3e4).max(36e5),
        periodicRetryMaxDelayMs: h.number().min(3e4).max(36e5),
        maxPeriodicCycles: h.number().min(0).max(1e4).nullish(),
        focusRetryCooldownMs: h.number().min(5 * 6e4).max(36e5),
        inlineReconnectCooldownMs: h.number().min(1e3).max(36e5).optional(),
        oauthBackendRefreshHydrationPollIntervalMs: h.number().min(200).max(5e3).optional(),
        streamableHttpSession404TombstoneThreshold: h.number().min(1).max(50).optional(),
        healthProbeTimeoutMs: h.number().min(1e3).max(12e4).optional(),
        toolCallBoundedTimeoutEnabled: h.boolean().optional(),
        toolCallIdleTimeoutMs: h.number().min(5e3).max(30 * 6e4).optional(),
        toolCallMaxTotalTimeoutMs: h.number().min(5e3).max(60 * 6e4).optional(),
        degradedProbeDelayMs: h.number().min(1e3).max(36e5).optional(),
        maxDegradedProbeFailures: h.number().min(1).max(20).optional(),
        keepaliveProbeDelayMs: h.number().min(1e4).max(36e5).optional(),
        keepaliveJitterMs: h.number().min(0).max(36e5).optional(),
        stabilityThresholdMs: h.number().min(5e3).max(6e5).optional(),
        stdioConnectFailuresAreNonRetryable: h.boolean().optional(),
        retryNonRetryableOnWake: h.boolean().optional(),
        nonRetryableWakeRetryCooldownMs: h.number().min(1e3).max(36e5).optional(),
        retryNonRetryableAutomatically: h.boolean().optional(),
        networkResumeReconnectEnabled: h.boolean().optional(),
        networkResumeReconnectDebounceMs: h.number().min(0).max(18e5).optional()
      }, rTe = h.object(q2).partial().extend({
        identifier: h.string().optional(),
        hostname: h.string().optional()
      }).refine(e => e.identifier !== void 0 || e.hostname !== void 0, {
        message: "Each mcp_reconnect_config override requires identifier and/or hostname."
      }), sTe = h.object({
        ...q2,
        overrides: h.array(rTe).nullish()
      }), iTe = 7, J1 = ["figma", "slack", "linear", "notion-workspace"], X1 = 3, aTe = h.discriminatedUnion("type", [h.object({
        type: h.literal("app"),
        app: h.enum(J1),
        title: h.string().min(1),
        description: h.string().min(1),
        prompt: h.string().min(1)
      }).strict(), h.object({
        type: h.literal("icon"),
        icon: h.string().min(1),
        title: h.string().min(1),
        description: h.string().min(1),
        prompt: h.string().min(1)
      }).strict()]), K2 = h.array(aTe).length(J1.length + X1).superRefine((e, t) => {
        const n = e.flatMap(s => s.type === "app" ? [s.app] : []),
          r = e.length - n.length;
        r !== X1 && t.addIssue({
          code: h.ZodIssueCode.custom,
          message: `Expected exactly ${X1} icon actions, got ${r}`
        });
        for (const s of J1) {
          const i = n.filter(a => a === s).length;
          i !== 1 && t.addIssue({
            code: h.ZodIssueCode.custom,
            message: `Expected exactly one "${s}" action, got ${i}`
          });
        }
      }), oTe = h.object({
        coding: K2,
        tasks: K2
      }).strict(), cTe = ["software-engineer", "designer", "product-manager", "researcher", "data-scientist", "student", "marketer", "operations", "something-else"], lTe = h.record(h.string().max(100), oTe).superRefine((e, t) => {
        const n = new Set(cTe);
        for (const r of Object.keys(e)) n.has(r) || t.addIssue({
          code: h.ZodIssueCode.custom,
          message: `Unknown FTUX first-action job role key: ${r}`,
          path: [r]
        });
      }), xrt = {
        ci: h.number().int().positive(),
        pr: h.number().int().positive(),
        diff: h.number().int().positive(),
        diff_files: h.number().int().positive(),
        timeline: h.number().int().positive(),
        threads: h.number().int().positive(),
        stack: h.number().int().positive(),
        mutations: h.number().int().positive(),
        other: h.number().int().positive(),
        git_reads: h.number().int().positive()
      }