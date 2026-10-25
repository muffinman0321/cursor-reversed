class qr extends sr {
        constructor(e) {
          super(), this.profilingEnabled = !1, this.metricsEnabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(qr, e, t);
        }
        static $() {
          return ["InteractionConfig|1 profiling_enabled 8|2 metrics_enabled 8|3 profiling_interval_sec 5?|4 metrics_interval_sec 5?|5 profiling_max_buffer_size 5?|6 profiling_interaction_duration_threshold_ms 5?|7 profiling_sample_interval_ms 5?|8 metrics_min_interactions_for_loaf 5?|9 metrics_min_foreground_time_ms 5?|10 metrics_combined_inp_drop_highest_count 5?|11 metrics_click_inp_drop_highest_count 5?|12 metrics_keypress_inp_drop_highest_count 5?|13 metrics_startup_threshold_sec 5?|14 analytics_summary_every_n_windows 5?|15 ext_host_lag_summary_interval_sec 5?"];
        }
      }
      class Or extends sr {
        constructor(e) {
          super(), this.enabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Or().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Or().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Or().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Or, e, t);
        }
        static $() {
          return ["AgentTelemetryConfig|1 enabled 8"];
        }
      }
      class Dr extends sr {
        constructor(e) {
          super(), this.enabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Dr, e, t);
        }
        static $() {
          return ["TraceConfig|1 enabled 8|2 buffer_size 5?|3 flush_interval_ms 5?|4 sample_rate 1?|5 internal_sample_rate 1?|6 internal_ext_host_sample_rate 1?"];
        }
      }
      class Nr extends sr {
        constructor(e) {
          super(), this.id = "", this.modelSetting = "", this.targetModel = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Nr, e, t);
        }
        static $() {
          return ["ModelMigration|1 id 9|2 model_setting 9|3 target_model 9|4 previous_model 9?|5 migrate_mode_models 8?|6 remove_previous_model 8?|7 max_mode 8?|8 migrate_old_composers_and_current_composer 8?"];
        }
      }
      class Ur extends sr {
        constructor(e) {
          super(), this.maxTotalBytes = 0, this.maxNumFiles = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ur, e, t);
        }
        static $() {
          return ["FolderSizeLimit|1 max_total_bytes 5|2 max_num_files 5"];
        }
      }
      class Fr extends sr {
        constructor(e) {
          super(), this.compositeShellCommands = [], this.safeShellCommands = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Fr, e, t);
        }
        static $() {
          return ["RunTerminalServerConfig|1 composite_shell_commands 9*|2 safe_shell_commands 9*"];
        }
      }
      class $r extends sr {
        constructor(e) {
          super(), this.allowedActionIds = [], this.deniedActionIds = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals($r, e, t);
        }
        static $() {
          return ["AgentLayoutPolicy|1 allowed_action_ids 9*|2 denied_action_ids 9*"];
        }
      }
      class Lr extends sr {
        constructor(e) {
          super(), this.message = "", this.enabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Lr, e, t);
        }
        static $() {
          return ["TerminalTipConfig|1 message 9|2 enabled 8"];
        }
      }
      class jr extends sr {
        constructor(e) {
          super(), this.marketplacePluginNames = [], this.agenticOnboardingEnabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(jr, e, t);
        }
        static $() {
          return ["OnboardingConfig|1 marketplace_plugin_names 9*|2 agentic_onboarding_enabled 8"];
        }
      }
      class Gr extends sr {
        constructor(e) {
          super(), this.bugbotPlanEnabled = !1, this.bugbotPlanType = dr.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Gr, e, t);
        }
        static $() {
          return ["BugbotConfig|1 bugbot_plan_enabled 8|2 bugbot_plan_type #0", dr];
        }
      }
      class zr extends sr {
        constructor(e) {
          super(), this.enabled = !1, this.resetToken = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(zr, e, t);
        }
        static $() {
          return ["CodebaseTelemetryConfig|1 enabled 8|2 reset_token 9"];
        }
      }
      class Hr extends sr {
        constructor(e) {
          super(), this.id = "", this.mcpServerNameMatch = "", this.toolName = "", this.argsJson = "", this.interpreter = pr.UNSPECIFIED, this.interpreterParam = "", this.interpreterExpectedValue = "", this.backendMethod = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Hr, e, t);
        }
        static $() {
          return ["NewRepoFlowProbe|1 id 9|2 mcp_server_name_match 9|3 tool_name 9|4 args_json 9|5 interpreter #0|6 interpreter_param 9|7 interpreter_expected_value 9|8 backend_method 9", pr];
        }
      }
      class Wr extends sr {
        constructor(e) {
          super(), this.fact = mr.UNSPECIFIED, this.param = "", this.expectedValue = "", this.negate = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Wr, e, t);
        }
        static $() {
          return ["NewRepoFlowCondition|1 fact #0|2 param 9|3 expected_value 9|4 negate 8", mr];
        }
      }
      class Kr extends sr {
        constructor(e) {
          super(), this.pluginName = "", this.authTarget = fr.UNSPECIFIED, this.redirectMetadata = {}, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Kr, e, t);
        }
        static $() {
          return ["NewRepoFlowInstallPluginAction|1 plugin_name 9|2 auth_target #0|3 redirect_metadata 9,9", fr];
        }
      }
      class Vr extends sr {
        constructor(e) {
          super(), this.slashCommand = "", this.promptBody = "", this.compactTitle = "", this.latchKey = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Vr, e, t);
        }
        static $() {
          return ["NewRepoFlowSubmitFollowupAction|1 slash_command 9|2 prompt_body 9|3 compact_title 9|4 latch_key 9"];
        }
      }
      class Yr extends sr {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Yr, e, t);
        }
        static $() {
          return ["NewRepoFlowDismissAction"];
        }
      }
      class Zr extends sr {
        constructor(e) {
          super(), this.serverNameMatch = "", this.postAuthReturnPathTemplate = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Zr, e, t);
        }
        static $() {
          return ["NewRepoFlowMcpAuthenticateAction|1 server_name_match 9|2 post_auth_return_path_template 9"];
        }
      }
      class Qr extends sr {
        constructor(e) {
          super(), this.label = "", this.buttonType = or.UNSPECIFIED, this.action = {
            case: void 0
          }, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Qr, e, t);
        }
        static $() {
          return ["NewRepoFlowStepButton|1 label 9|2 button_type #0|3 external_url 9 action|4 install_plugin #1 action|5 submit_followup #2 action|6 client_action #3 action|7 dismiss #4 action|8 mcp_authenticate #5 action", or, Kr, Vr, Ft.O2, Yr, Zr];
        }
      }
      class Xr extends sr {
        constructor(e) {
          super(), this.id = "", this.presentation = hr.UNSPECIFIED, this.title = "", this.bodyMarkdown = "", this.pillLabel = "", this.buttons = [], this.visibleWhen = [], this.dismissible = !1, this.brandPluginName = "", this.disabledWhen = [], this.disabledReason = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Xr, e, t);
        }
        static $() {
          return ["NewRepoFlowStep|1 id 9|2 presentation #0|3 title 9|4 body_markdown 9|5 pill_label 9|6 buttons #1*|7 visible_when #2*|8 dismissible 8|9 brand_plugin_name 9|10 disabled_when #2*|11 disabled_reason 9", hr, Qr, Wr];
        }
      }
      class en extends sr {
        constructor(e) {
          super(), this.configVersion = "", this.probes = [], this.steps = [], this.serverFacts = {}, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new en().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new en().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new en().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(en, e, t);
        }
        static $() {
          return ["NewRepoFlowConfig|1 config_version 9|2 probes #0*|3 steps #1*|4 server_facts 9,9", Hr, Xr];
        }
      }
      class tn extends sr {
        constructor(e) {
          super(), this.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers = !1, this.configVersion = "", this.http2Config = lr.UNSPECIFIED, this.modelMigrations = [], this.useNlbForNal = !1, this.inferenceProviderWarnings = [], this.retrievalKeepAliveConfig = ur.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(tn, e, t);
        }
        static $() {
          return ["GetServerConfigResponse|1 bug_config_response #0|2 is_dev_do_not_use_for_secret_things_because_can_be_spoofed_by_users 8|3 indexing_config #1|4 client_tracing_config #2|5 chat_config #3|6 config_version 9|7 http2_config #4|8 profiling_config #5|9 metrics_config #6|10 background_composer_config #7|11 auto_context_config #8|12 model_migrations #9*|13 memory_monitor_config #10|14 folder_size_limit #11|20 online_metrics_config #12|15 git_indexing_config #13|16 performance_events_config #14|17 current_in_app_ad #15?|18 trace_config #16|19 run_terminal_server_config #17?|21 interaction_config #18|22 agent_telemetry_config #19|23 client_version_status #20?|24 update_config #21?|25 agent_layout_policy #22?|26 use_nlb_for_nal 8|27 agent_url_config #23|28 cli_sandbox_default_enabled 8?|30 terminal_tip_config #24?|31 model_picker_nudge 9?|32 inference_provider_warnings #25*|33 onboarding_config #26?|34 bugbot_config #27?|35 codebase_telemetry_config #28?|36 retrieval_keep_alive_config #29|37 google_workspace_mcp_oauth_client #30?|38 new_repo_flow_config #31?", jt, Ir, Er, Cr, lr, Xt, Tr, Pr, Ar, Nr, Jr, Ur, rr, xr, Mr, wr, Dr, Fr, qr, Or, kr, Rr, $r, sn, Lr, nn, jr, Gr, zr, ur, rn, en];
        }
      }
      class rn extends sr {
        constructor(e) {
          super(), this.clientId = "", this.clientSecret = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(rn, e, t);
        }
        static $() {
          return ["GoogleWorkspaceMcpOAuthClient|1 client_id 9|2 client_secret 9"];
        }
      }
      class nn extends sr {
        constructor(e) {
          super(), this.message = "", this.affectedModels = [], this.trigger = gr.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(nn, e, t);
        }
        static $() {
          return ["InferenceProviderWarning|1 message 9|2 affected_models 9*|3 fallback_model 9?|4 trigger #0", gr];
        }
      }
      class sn extends sr {
        constructor(e) {
          super(), this.agentUrl = "", this.agentnUrl = "", this.localLoopInferenceUrl = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(sn, e, t);
        }
        static $() {
          return ["AgentUrlConfig|1 agent_url 9|2 agentn_url 9|3 local_loop_inference_url 9"];
        }
      }
      var on = r(65610);
      const an = "aiserver.v1.";
      class cn extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return an;
        }
      }
      var ln = (0, j.QT)(L.proto3, an, "UploadStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "NOT_FOUND"]], 1);
      class un extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(un, e, t);
        }
        static $() {
          return ["RescrapeDocsRequest|1 doc_identifier 9|2 force_reupload 8?"];
        }
      }
      class dn extends cn {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(dn, e, t);
        }
        static $() {
          return ["RescrapeDocsRequestV2|1 new_doc_req #0|2 force_reupload 8?", bn];
        }
      }
      class pn extends cn {
        constructor(e) {
          super(), this.success = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(pn, e, t);
        }
        static $() {
          return ["RescrapeDocsResponse|1 success 8|2 new_doc_identifier 9?"];
        }
      }
      class mn extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(mn, e, t);
        }
        static $() {
          return ["UploadedStatusRequest|1 doc_identifier 9"];
        }
      }
      class hn extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["UploadDocumentationRequest|1 doc_identifier 9"];
        }
      }
      class fn extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["GetPagesRequest|1 doc_identifier 9"];
        }
      }
      class gn extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["GetDocRequest|1 doc_identifier 9"];
        }
      }
      class yn extends cn {
        constructor(e) {
          super(), this.id = 0, this.uuid = "", this.docIdentifier = "", this.docName = "", this.docUrlRoot = "", this.docUrlPrefix = "", this.isDifferentPrefix = !1, this.createdAt = "", this.updatedAt = "", this.lastUploadedAt = "", this.showToAllUsers = !1, this.teamId = 0, this.customInstructions = "", this.pages = [], this.publishToTeam = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["ProtoDoc|1 id 5|2 uuid 9|3 doc_identifier 9|4 doc_name 9|5 doc_url_root 9|6 doc_url_prefix 9|7 is_different_prefix 8|8 created_at 9|9 updated_at 9|10 last_uploaded_at 9|11 upload_status #0|12 show_to_all_users 8|13 team_id 5|14 custom_instructions 9|15 pages #1*|16 publish_to_team 8", In, wn];
        }
      }
      class wn extends cn {
        constructor(e) {
          super(), this.url = "", this.title = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["ProtoDocPage|1 url 9|2 title 9"];
        }
      }
      class vn extends cn {
        constructor(e) {
          super(), this.pages = [], this.pageUrls = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["Pages|1 pages 9*|2 page_urls 9*"];
        }
      }
      class _n extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", this.password = "", this.docName = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["MarkAsPublicRequest|1 doc_identifier 9|2 password 9|3 doc_name 9"];
        }
      }
      class bn extends cn {
        constructor(e) {
          super(), this.docIdentifier = "", this.ignorePrefixes = [], this.ignoreUrls = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["NewDocumentationRequest|1 doc_identifier 9|2 metadata #0|4 ignore_prefixes 9*|5 ignore_urls 9*|6 custom_instructions 9?|7 publish_to_team 8?|8 client_handles_uuid 8?", on.KC];
        }
      }
      class Sn extends cn {
        constructor(e) {
          super(), this.status = kn.UNSPECIFIED, this.progress = 0, this.similarDocIdentifier = "", this.uploadedPages = [], this.docUuid = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["UploadResponse|1 status #0|2 progress 2|3 similar_doc_identifier 9|4 uploaded_pages 9*|5 doc_uuid 9", kn];
        }
      }
      var kn = (0, j.QT)(L.proto3, an, "UploadResponse.Status", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "ALREADY_EXISTS"], [4, "SIMILAR_ALREADY_EXISTS"]], 1);
      class In extends cn {
        constructor(e) {
          super(), this.status = xn.UNSPECIFIED, this.uploadedPages = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new In().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new In().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new In().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["UploadedStatus|1 status #0|2 uploaded_pages 9*", xn];
        }
      }
      var xn = (0, j.QT)(L.proto3, an, "UploadedStatus.Status", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "SUCCEEDED"], [3, "FAILED"], [4, "NOT_FOUND"]], 1);
      class En extends cn {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new En().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new En().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new En().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["UpsertDocsRequest|1 upload_status #0?|2 ignore_index_prefix 9?|3 doc_id 5?", ln];
        }
      }
      class Cn extends cn {
        constructor(e) {
          super(), this.responses = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["UpsertDocsResponse|1 responses #0*", Sn];
        }
      }
      const Tn = "aiserver.v1.UploadService";
      L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary;
      var Pn = r(58485),
        An = r(64991),
        Jn = r(57975),
        Rn = r(38522);
      const Bn = (0, Jn.promisify)(Rn.gzip),
        Mn = {
          ...n.JY,
          compress(e) {
            const t = function (e) {
              const t = e.subarray(0, 4096);
              return Rn.deflateRawSync(t, {
                level: Rn.constants.Z_BEST_SPEED
              }).byteLength < .9 * t.byteLength;
            }(e) ? Rn.constants.Z_DEFAULT_COMPRESSION : Rn.constants.Z_NO_COMPRESSION;
            return Bn(e, {
              level: t
            });
          }
        };
      var qn = r(14170);
      const On = "nal_websocket_client",
        Dn = "nal_websocket_client_pool",
        Nn = new Set(["https://api.playground.cursor.sh", "https://api2.cursor.sh"]);
      function Un(e) {
        let t;
        try {
          t = new URL(e);
        } catch {
          return;
        }
        if (!("https:" === t.protocol && Nn.has(t.origin) && "" === t.port && "" === t.username && "" === t.password && ("" === t.pathname || "/" === t.pathname) && "" === t.search && "" === t.hash && (e === t.origin || e === `${t.origin}/`))) return;
        const r = new URL("/agent/v1/run", t);
        return r.protocol = "wss:", r.toString();
      }
      function Fn(e, t) {
        return "number" == typeof e && Number.isInteger(e) && e >= t && e <= 6e4 ? e : void 0;
      }
      function $n(e) {
        const t = new Headers();
        if (void 0 === e) return t;
        if (e instanceof Headers) return e.forEach((e, r) => {
          t.append(r, e);
        }), t;
        if (Array.isArray(e)) {
          for (const [r, n] of e) t.append(r, n);
          return t;
        }
        for (const [r, n] of Object.entries(e)) for (const e of Array.isArray(n) ? n : [n]) t.append(r, e);
        return t;
      }
      async function* Ln(e, t) {
        for await (const r of e) yield r instanceof t ? r.toBinary() : new t(r).toBinary();
      }
      async function* jn(e, t, r) {
        try {
          for await (const r of e) yield t.fromBinary(r);
        } finally {
          r();
        }
      }
      class Gn extends p.T {
        constructor() {
          super("Agent WebSocket transport was closed", m.C.Canceled);
        }
      }
      function zn(e) {
        return e.reason instanceof Error ? e.reason : new p.T("Request canceled", m.C.Canceled);
      }
      function Hn(e, t) {
        const r = t.filter(e => void 0 !== e),
          n = r.find(e => e.aborted);
        return void 0 !== n ? Promise.reject(zn(n)) : 0 === r.length ? e : new Promise((t, n) => {
          let s = !1;
          const o = new Map(),
            i = e => {
              if (!s) {
                s = !0;
                for (const [e, t] of o) e.removeEventListener("abort", t);
                e();
              }
            };
          for (const e of r) {
            const t = () => i(() => n(zn(e)));
            o.set(e, t), e.addEventListener("abort", t, {
              once: !0
            });
          }
          e.then(e => i(() => t(e)), e => i(() => n(e)));
        });
      }