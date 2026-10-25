m3n = Object.keys(KLe), PTe = {
        composer_gc_safety_net_1s: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        tsgo_disable_auto_imports_internal: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        grok_bot_send_to_user_reminder_delegation: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        grok_bot_task_subagent_roster: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_hide_at_mentions_ab: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_onboarding_job_role: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_local_egress_default_on_ab: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_mobile_onboarding_job_role_optional: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_mobile_notifications_ask_redesign: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_desktop_onboarding_notifications_ask: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sand_onboarding_role_use_case_bots: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        limit_hit_ui_2026_06: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        limit_hit_ui_2027_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        third_party_usage_nudge_2026_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        third_party_usage_nudge_policy_2026_07: {
          client: !0,
          fallbackValues: {
            policy: "none"
          },
          parseValue: {
            policy: z_(["none", "90", "75_90"])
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
            policy: z_(["none", "single", "double"]),
            firstThresholdPercent: kVt,
            secondThresholdPercent: kVt
          }
        },
        sand_group_chat_discouragement_2026_09: {
          client: !0,
          fallbackValues: {
            policy: "control"
          },
          parseValue: {
            policy: z_(["control", "notice", "notice_and_hide_create"])
          }
        },
        sand_invite_teammates_placement_2026_09: {
          client: !0,
          fallbackValues: {
            placement: "control"
          },
          parseValue: {
            placement: z_(["control", "profile_menu", "settings"])
          }
        },
        third_party_on_demand_nudge_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control",
            copy: "cursor_models"
          },
          parseValue: {
            group: z_(["control", "treatment"]),
            copy: z_(["cursor_models", "grok_45"])
          }
        },
        new_chat_first_party_switch_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        grok_45_app_open_recent_composers_2026_08: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        automations_button_in_ide: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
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
            enabled: f_,
            cooldown_days: kVt,
            max_shows: kVt
          }
        },
        grok_bot_contextual_banner_v2: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        parallel_agents_try_cloud_nudge_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "try_cloud", "educational"])
          }
        },
        dashboard_user_checklist_enterprise: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        dashboard_admin_setup_enterprise: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        dashboard_team_admin_onboarding_checklist: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        new_team_add_teammates_callout: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "callout"])
          }
        },
        new_team_name_prefill: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "domain_brand"])
          }
        },
        dashboard_member_remove_modal: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment_info", "treatment_warning"])
          }
        },
        push_mcps: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "enabled"])
          }
        },
        glass_setup_cloud_pill: {
          client: !0,
          fallbackValues: {
            enabled: !1,
            variant: "ghost"
          },
          parseValue: {
            enabled: f_,
            variant: z_(["ghost", "primary"])
          }
        },
        send_to_cloud_composer_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        connect_repo_env_setup_pill_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        ide_connect_git_repos_start: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        ide_steer_from_cloud_start: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        glass_account_menu_ios_download: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        glass_account_menu_grok_bot: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        glass_account_menu_usage_remaining: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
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
            enabled: f_,
            variant: z_(["ghost", "primary"]),
            cloud_target_only: f_
          }
        },
        cloud_setup_cta_glass_running_agent_session: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "chat_title", "composer_pill"])
          }
        },
        set_up_env_pill_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        agent_desktop_glass_env_setup: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        new_tag_cloud_runtime_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        runtime_picker_discovery_nudge_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        remote_control_runtime_picker_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        default_web_users_cloud_in_glass: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        cloud_setup_cta_web_running_agent_session: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        suggested_prompts: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        suggested_mode_switch: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "nudge"])
          }
        },
        customize_default_manage_tab: {
          client: !0,
          fallbackValues: {
            tab: "plugins"
          },
          parseValue: {
            tab: z_(["plugins", "mcps"])
          }
        },
        customize_grok_bot_callout: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        marketplace_card_install_cta_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "card_cta"])
          }
        },
        marketplace_detail_authenticate_cta_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "detail_auth_cta"])
          }
        },
        marketplace_try_in_chat_prompt_ab: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "concrete_use_case_prompt"])
          }
        },
        composer_run_button_style: {
          client: !0,
          fallbackValues: {
            buttonStyle: "primary"
          },
          parseValue: {
            buttonStyle: z_(["primary", "secondary"])
          }
        },
        new_placeholder: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        cursor_launch_at_login: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        subscription_only_degraded_extended_usage: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        onboarding_default_layout_agent: {
          client: !0,
          fallbackValues: {
            enabled: "false"
          },
          parseValue: {
            enabled: $Yi
          }
        },
        onboarding_left_right_chat: {
          client: !0,
          fallbackValues: {
            enabled: "left"
          },
          parseValue: {
            enabled: z_(["left", "right"])
          }
        },
        separate_auto_and_api_usage_bars_for_individuals: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "test"])
          }
        },
        onboarding_skip_post_login: {
          client: !0,
          fallbackValues: {
            enabled: "control"
          },
          parseValue: {
            enabled: z_(["control", "remove_features"])
          }
        },
        free_user_locked_model_2026_05: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "composer_2_5_fast", "composer_2_5", "grok_4_6"])
          }
        },
        free_user_composer_grok_picker_2026_07: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        model_picker_promote_first_party_v3: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "grouped_auto_expand"])
          }
        },
        model_picker_usage_display_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "show_labels"])
          }
        },
        free_user_usage_summary_display_mode: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "always_show_percentage"])
          }
        },
        pro_auto_mode_new_users: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "pro_and_auto_default_auto", "pro_and_auto_default_pro"])
          }
        },
        pro_auto_mode_existing_users: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "pro_and_auto_default_auto_with_nudge"])
          }
        },
        premium_auto_mode: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "premium_auto_option"])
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
            enabled: f_,
            message: $Yi,
            action: $Yi,
            show_every_hours: kVt,
            show_count: kVt
          }
        },
        cli_install_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        new_chat_auto_switch: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "popup", "inline_banner"])
          }
        },
        team_pending_cancellation_cancel_now: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        yearly_upgrade_inplace: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        portal_od_enable_limit_hit_2026_08: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        dashboard_user_menu_view_plans: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        dashboard_create_team_sidebar_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        sidebar_bottom_section_cta: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "create_team", "upgrade_to_pro"])
          }
        },
        sidebar_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        agents_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        spending_grok_bot_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        free_user_create_team_cta: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        dashboard_free_overview_cleanup: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "used_percentage", "remaining_percentage"])
          }
        },
        download_bottom_dashboard: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        web_grok_bot_launch_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        web_cloud_agents_agent_window_ad: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        router_settings_disabled_info: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        onboarding_redirect_git_to_login_deep_control: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        dashboard_invite_modal_version: {
          client: !0,
          fallbackValues: {
            variant: "v2"
          },
          parseValue: {
            variant: z_(["v2", "v3", "v3-contacts"])
          }
        },
        set_up_env_pill_web: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        completely_free_env_setup_glass_and_web: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "primary", "secondary", "tertiary"])
          }
        },
        env_setup_free_callout_web: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        completely_free_env_setup_glass: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "treatment"])
          }
        },
        dynamic_automation_templates: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        team_pinned_marketplace_plugins: {
          client: !0,
          fallbackValues: {
            group: "control"
          },
          parseValue: {
            group: z_(["control", "treatment"])
          }
        },
        glass_ftux_wizard: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        glass_ftux_app_scan: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        terminal_agent_integration: {
          client: !0,
          fallbackValues: {
            enabled: !1
          },
          parseValue: {
            enabled: f_
          }
        },
        ide_update_ux_exp: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "sidebar", "non_sidebar"])
          }
        },
        effort_first_model_picker: {
          client: !0,
          fallbackValues: {
            variant: "control"
          },
          parseValue: {
            variant: z_(["control", "treatment"])
          }
        },
        effort_first_show_grok_name: {
          client: !0,
          fallbackValues: {},
          parseValue: {}
        }
      }, HYi = Object.keys(PTe), Ivo = {
        fastRetryBaseDelayMs: Pe.number().min(1e3).max(36e5),
        fastRetryMaxDelayMs: Pe.number().min(1e3).max(36e5),
        fastRetryMaxAttempts: Pe.number().min(1).max(20).optional(),
        periodicRetryBaseDelayMs: Pe.number().min(3e4).max(36e5),
        periodicRetryMaxDelayMs: Pe.number().min(3e4).max(36e5),
        maxPeriodicCycles: Pe.number().min(0).max(1e4).nullish(),
        focusRetryCooldownMs: Pe.number().min(5 * 6e4).max(36e5),
        inlineReconnectCooldownMs: Pe.number().min(1e3).max(36e5).optional(),
        oauthBackendRefreshHydrationPollIntervalMs: Pe.number().min(200).max(5e3).optional(),
        streamableHttpSession404TombstoneThreshold: Pe.number().min(1).max(50).optional(),
        healthProbeTimeoutMs: Pe.number().min(1e3).max(12e4).optional(),
        toolCallBoundedTimeoutEnabled: Pe.boolean().optional(),
        toolCallIdleTimeoutMs: Pe.number().min(5e3).max(30 * 6e4).optional(),
        toolCallMaxTotalTimeoutMs: Pe.number().min(5e3).max(60 * 6e4).optional(),
        degradedProbeDelayMs: Pe.number().min(1e3).max(36e5).optional(),
        maxDegradedProbeFailures: Pe.number().min(1).max(20).optional(),
        keepaliveProbeDelayMs: Pe.number().min(1e4).max(36e5).optional(),
        keepaliveJitterMs: Pe.number().min(0).max(36e5).optional(),
        stabilityThresholdMs: Pe.number().min(5e3).max(6e5).optional(),
        stdioConnectFailuresAreNonRetryable: Pe.boolean().optional(),
        retryNonRetryableOnWake: Pe.boolean().optional(),
        nonRetryableWakeRetryCooldownMs: Pe.number().min(1e3).max(36e5).optional(),
        retryNonRetryableAutomatically: Pe.boolean().optional(),
        networkResumeReconnectEnabled: Pe.boolean().optional(),
        networkResumeReconnectDebounceMs: Pe.number().min(0).max(18e5).optional()
      }, Dnh = Pe.object(Ivo).partial().extend({
        identifier: Pe.string().optional(),
        hostname: Pe.string().optional()
      }).refine(e => e.identifier !== void 0 || e.hostname !== void 0, {
        message: "Each mcp_reconnect_config override requires identifier and/or hostname."
      }), Pnh = Pe.object({
        ...Ivo,
        overrides: Pe.array(Dnh).nullish()
      }), Lnh = 7, WYi = ["figma", "slack", "linear", "notion-workspace"], GYi = 3, Nnh = Pe.discriminatedUnion("type", [Pe.object({
        type: Pe.literal("app"),
        app: Pe.enum(WYi),
        title: Pe.string().min(1),
        description: Pe.string().min(1),
        prompt: Pe.string().min(1)
      }).strict(), Pe.object({
        type: Pe.literal("icon"),
        icon: Pe.string().min(1),
        title: Pe.string().min(1),
        description: Pe.string().min(1),
        prompt: Pe.string().min(1)
      }).strict()]), xvo = Pe.array(Nnh).length(WYi.length + GYi).superRefine((e, t) => {
        const n = e.flatMap(r => r.type === "app" ? [r.app] : []),
          i = e.length - n.length;
        i !== GYi && t.addIssue({
          code: Pe.ZodIssueCode.custom,
          message: `Expected exactly ${GYi} icon actions, got ${i}`
        });
        for (const r of WYi) {
          const s = n.filter(o => o === r).length;
          s !== 1 && t.addIssue({
            code: Pe.ZodIssueCode.custom,
            message: `Expected exactly one "${r}" action, got ${s}`
          });
        }
      }), Onh = Pe.object({
        coding: xvo,
        tasks: xvo
      }).strict(), Fnh = ["software-engineer", "designer", "product-manager", "researcher", "data-scientist", "student", "marketer", "operations", "something-else"], Bnh = Pe.record(Pe.string().max(100), Onh).superRefine((e, t) => {
        const n = new Set(Fnh);
        for (const i of Object.keys(e)) n.has(i) || t.addIssue({
          code: Pe.ZodIssueCode.custom,
          message: `Unknown FTUX first-action job role key: ${i}`,
          path: [i]
        });
      }), BQv = {
        ci: Pe.number().int().positive(),
        pr: Pe.number().int().positive(),
        diff: Pe.number().int().positive(),
        diff_files: Pe.number().int().positive(),
        timeline: Pe.number().int().positive(),
        threads: Pe.number().int().positive(),
        stack: Pe.number().int().positive(),
        mutations: Pe.number().int().positive(),
        other: Pe.number().int().positive(),
        git_reads: Pe.number().int().positive()
      }