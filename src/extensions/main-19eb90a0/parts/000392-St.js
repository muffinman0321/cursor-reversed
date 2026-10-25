class St extends Ye {
        constructor(e) {
          super(), this.key = {
            case: void 0
          }, this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new St().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new St().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new St().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(St, e, t);
        }
        static $() {
          return ["GetControllerTrustStatusRequest|1 public_key_jwk 9 key|2 thumbprint 9 key|3 target_id 9"];
        }
      }
      class kt extends Ye {
        constructor(e) {
          super(), this.status = rt.UNSPECIFIED, this.thumbprint = "", this.verificationCode = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(kt, e, t);
        }
        static $() {
          return ["GetControllerTrustStatusResponse|1 status #0|2 thumbprint 9|3 challenge_id 9?|4 verification_code 9", rt];
        }
      }
      class It extends Ye {
        constructor(e) {
          super(), this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new It().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new It().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new It().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(It, e, t);
        }
        static $() {
          return ["ListPendingControllerApprovalsRequest|1 target_id 9"];
        }
      }
      class xt extends Ye {
        constructor(e) {
          super(), this.challengeId = "", this.challenge = "", this.label = "", this.thumbprint = "", this.createdAtUnix = 0, this.verificationCode = "", this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(xt, e, t);
        }
        static $() {
          return ["PendingControllerApproval|1 challenge_id 9|2 challenge 9|3 label 9|4 thumbprint 9|5 created_at_unix 13|6 verification_code 9|7 target_id 9"];
        }
      }
      class Et extends Ye {
        constructor(e) {
          super(), this.approvals = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Et().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Et().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Et().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Et, e, t);
        }
        static $() {
          return ["ListPendingControllerApprovalsResponse|1 approvals #0*", xt];
        }
      }
      class Ct extends Ye {
        constructor(e) {
          super(), this.challengeId = "", this.signature = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ct, e, t);
        }
        static $() {
          return ["ApproveControllerRequest|1 challenge_id 9|2 signature 9"];
        }
      }
      class Tt extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Tt, e, t);
        }
        static $() {
          return ["ApproveControllerResponse|1 controller #0", Jt];
        }
      }
      class Pt extends Ye {
        constructor(e) {
          super(), this.challengeId = "", this.signature = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Pt, e, t);
        }
        static $() {
          return ["RejectControllerRequest|1 challenge_id 9|2 signature 9"];
        }
      }
      class At extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new At().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new At().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new At().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(At, e, t);
        }
        static $() {
          return ["RejectControllerResponse"];
        }
      }
      class Jt extends Ye {
        constructor(e) {
          super(), this.thumbprint = "", this.label = "", this.createdAtUnix = 0, this.lastUsedAtUnix = 0, this.pairedTargetIds = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Jt, e, t);
        }
        static $() {
          return ["TrustedController|1 thumbprint 9|2 label 9|3 created_at_unix 13|4 last_used_at_unix 13|5 paired_target_ids 9*"];
        }
      }
      class Rt extends Ye {
        constructor(e) {
          super(), this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Rt, e, t);
        }
        static $() {
          return ["ListControllersRequest|1 target_id 9"];
        }
      }
      class Bt extends Ye {
        constructor(e) {
          super(), this.controllers = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Bt, e, t);
        }
        static $() {
          return ["ListControllersResponse|1 controllers #0*", Jt];
        }
      }
      class Mt extends Ye {
        constructor(e) {
          super(), this.thumbprint = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Mt, e, t);
        }
        static $() {
          return ["RevokeControllerRequest|1 thumbprint 9"];
        }
      }
      class qt extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(qt, e, t);
        }
        static $() {
          return ["RevokeControllerResponse"];
        }
      }
      class Ot extends Ye {
        constructor(e) {
          super(), this.thumbprint = "", this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ot, e, t);
        }
        static $() {
          return ["UnpairControllerRequest|1 thumbprint 9|2 target_id 9"];
        }
      }
      class Dt extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Dt, e, t);
        }
        static $() {
          return ["UnpairControllerResponse"];
        }
      }
      const Nt = "aiserver.v1.RemoteAgentHostPresenceService";
      L.MethodKind.BiDiStreaming, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.ServerStreaming, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary, L.MethodKind.Unary;
      var Ut = r(76263),
        Ft = r(67918);
      r(21934), r(58072);
      j.HL;
      const $t = "aiserver.v1.";
      class Lt extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return $t;
        }
      }
      L.proto3;
      class jt extends Lt {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(jt, e, t);
        }
        static $() {
          return ["BugConfigResponse|1 linter_strategy_v1 #0|2 bug_bot_v1 #1|3 linter_strategy_v2 #2", Gt, Ht, zt];
        }
      }
      class Gt extends Lt {
        constructor(e) {
          super(), this.enabled = !1, this.tryTriggerOnSave = !1, this.waitBetweenTriggersMs = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Gt, e, t);
        }
        static $() {
          return ["BugConfigResponse.LinterStrategyV1|1 enabled 8|2 try_trigger_on_save 8|3 wait_between_triggers_ms 1"];
        }
      }
      class zt extends Lt {
        constructor(e) {
          super(), this.enabled = !1, this.waitBetweenTriggersMs = 0, this.debounceTriggersMs = 0, this.keepLinesAroundChunk = 0, this.preventTriggeringForFilesWithThisManyLines = 0, this.preventTriggeringWhenLints = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(zt, e, t);
        }
        static $() {
          return ["BugConfigResponse.LinterStrategyV2|1 enabled 8|2 wait_between_triggers_ms 1|3 debounce_triggers_ms 1|4 keep_lines_around_chunk 5|5 prevent_triggering_for_files_with_this_many_lines 5|6 prevent_triggering_when_lints 8"];
        }
      }
      class Ht extends Lt {
        constructor(e) {
          super(), this.enabled = !1, this.isSubsidized = !1, this.backgroundCallFrequencyMs = 0, this.killSwitch = !1, this.showIntrusiveNotificationOnlyIfLastTimeWasMoreThanMsAgo = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ht, e, t);
        }
        static $() {
          return ["BugConfigResponse.BugBotV1|1 enabled 8|2 is_subsidized 8|3 background_call_frequency_ms 5|4 kill_switch 8|5 show_intrusive_notification_only_if_last_time_was_more_than_ms_ago 1|6 background_diff_absolute_max_tokens 5?|7 background_diff_min_min_token_threshold 5?|8 background_diff_min_max_token_threshold 5?|9 background_diff_last_commit_less_than_this_many_ms_ago 1?|15 background_unified_context_lines 5?|16 background_diff_include_uncommitted 8?|10 default_diff_context_lines 5?|11 diff_absolute_max_tokens 5?|12 custom_instructions_max_char_length 5?|13 default_fallback_iterations 5?|14 threshold_for_expensive_run_modal_cents 5?|17 cheap_model_name 9?|18 cheap_absolute_max_tokens 5?|19 expensive_absolute_max_tokens 5?"];
        }
      }
      L.proto3;
      L.proto3;
      class Wt extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class Kt extends Wt {
        constructor(e) {
          super(), this.samplingInterval = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Kt, e, t);
        }
        static $() {
          return ["HeapProfileConfig|1 sampling_interval 5|2 include_objects_collected_by_major_gc 8?|3 include_objects_collected_by_minor_gc 8?"];
        }
      }
      class Vt extends Wt {
        constructor(e) {
          super(), this.interval = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Vt, e, t);
        }
        static $() {
          return ["CpuProfileConfig|1 interval 5"];
        }
      }
      class Yt extends Wt {
        constructor(e) {
          super(), this.id = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Yt, e, t);
        }
        static $() {
          return ["ProfileConfig|1 id 9|2 heap #0?|3 cpu #1?", Kt, Vt];
        }
      }
      class Zt extends Wt {
        constructor(e) {
          super(), this.id = "", this.process = "", this.configId = "", this.activityTimeout = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Zt, e, t);
        }
        static $() {
          return ["ProfileScheduleConfig|1 id 9|2 process 9|3 config_id 9|4 schedule #0|5 activity_timeout 5", Qt];
        }
      }
      class Qt extends Wt {
        constructor(e) {
          super(), this.interval = 0, this.duration = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Qt, e, t);
        }
        static $() {
          return ["ProfileScheduleConfig.ScheduleConfig|1 interval 5|2 duration 5"];
        }
      }
      class Xt extends Wt {
        constructor(e) {
          super(), this.enabled = !1, this.configs = [], this.schedules = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Xt, e, t);
        }
        static $() {
          return ["ProfilingConfig|1 enabled 8|2 configs #0*|3 schedules #1*", Yt, Zt];
        }
      }
      const er = "aiserver.v1.";
      class tr extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return er;
        }
      }
      L.proto3;
      class rr extends tr {
        constructor(e) {
          super(), this.enabled = !1, this.maxRequestsTracked = 0, this.maxRequestsTrackedMb = 0, this.maxRequestRetentionSeconds = 0, this.sendOriginalFileContentsForInitialSnapshot = !1, this.sendFullAddedLinesInDiffChanges = !1, this.numCommitsTracked = 0, this.timeIntervalsTrackedMinutes = [], this.tooBigFileSizeBytes = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(rr, e, t);
        }
        static $() {
          return ["OnlineMetricsConfig|1 enabled 8|2 max_requests_tracked 5|3 max_requests_tracked_mb 5|4 max_request_retention_seconds 1|5 send_original_file_contents_for_initial_snapshot 8|6 send_full_added_lines_in_diff_changes 8|7 num_commits_tracked 5|8 time_intervals_tracked_minutes 5*|9 too_big_file_size_bytes 5"];
        }
      }
      const nr = "aiserver.v1.";
      class sr extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return nr;
        }
      }
      var or = (0, j.QT)(L.proto3, nr, "ButtonType", [[0, "UNSPECIFIED"], [1, "LEADING"], [2, "PRIMARY"], [3, "SECONDARY"]], 1),
        ir = (0, j.QT)(L.proto3, nr, "DisplayMode", [[0, "UNSPECIFIED"], [1, "TOAST"], [2, "MODAL"]], 1),
        ar = (0, j.QT)(L.proto3, nr, "ClientUpdateLevel", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "RECOMMENDED"], [3, "REQUIRED"]], 1),
        cr = (L.proto3, (0, j.QT)(L.proto3, nr, "ClientSurface", [[0, "UNSPECIFIED"], [1, "EDITOR"], [2, "GLASS"]], 1)),
        lr = (L.proto3, L.proto3, L.proto3, (0, j.QT)(L.proto3, nr, "Http2Config", [[0, "UNSPECIFIED"], [1, "FORCE_ALL_DISABLED"], [2, "FORCE_ALL_ENABLED"], [3, "FORCE_BIDI_DISABLED"], [4, "FORCE_BIDI_ENABLED"]], 1)),
        ur = (0, j.QT)(L.proto3, nr, "RetrievalKeepAliveConfig", [[0, "UNSPECIFIED"], [1, "FORCE_DISABLED"], [2, "FORCE_ENABLED"]], 1),
        dr = (0, j.QT)(L.proto3, nr, "BugbotPlanType", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1),
        pr = (0, j.QT)(L.proto3, nr, "NewRepoFlowProbeInterpreter", [[0, "UNSPECIFIED"], [1, "VERCEL_PROJECT_LINK_MATCH"], [2, "JSON_PATH_EQUALS"], [3, "BOOLEAN_FIELD"]], 1),
        mr = (0, j.QT)(L.proto3, nr, "NewRepoFlowFact", [[0, "UNSPECIFIED"], [1, "STARTED_AS_NEW_PROJECT"], [2, "REPO_IS_STANDARD_ORIGIN"], [3, "IS_SUBAGENT_CONVERSATION"], [4, "PLUGIN_INSTALLED"], [5, "PROBE_RESULT"], [6, "STEP_LATCHED"], [7, "SERVER_FACT"], [8, "PROBE_LINKED_WITH_LATCH_FALLBACK"], [9, "MCP_NEEDS_AUTH"]], 1),
        hr = (0, j.QT)(L.proto3, nr, "NewRepoFlowStepPresentation", [[0, "UNSPECIFIED"], [1, "PILL"], [2, "PLUGIN_NUDGE"], [3, "BLOCKING_TRAY"]], 1),
        fr = (0, j.QT)(L.proto3, nr, "NewRepoFlowPluginAuthTarget", [[0, "UNSPECIFIED"], [1, "CLOUD"], [2, "LOCAL"]], 1),
        gr = (0, j.QT)(L.proto3, nr, "InferenceProviderWarningTrigger", [[0, "UNSPECIFIED"], [1, "ON_SELECT"], [2, "ON_ERROR"]], 1);
      class yr extends sr {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(yr, e, t);
        }
        static $() {
          return ["ModalDisplayConfig|1 background_gradient 9?|2 description 9?|3 background_gradient_light 9?|4 background_gradient_dark 9?"];
        }
      }
      class wr extends sr {
        constructor(e) {
          super(), this.id = "", this.buttons = [], this.displayMode = ir.UNSPECIFIED, this.targetSurfaces = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(wr, e, t);
        }
        static $() {
          return ["InAppAd|1 id 9|2 header #0|3 content #1|4 buttons #2*|5 force_dark_close_button 8?|6 display_mode #3|7 analytics_variant 9?|8 modal_display_config #4?|9 target_surfaces #5*", vr, _r, Sr, ir, yr, cr];
        }
      }
      class vr extends sr {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(vr, e, t);
        }
        static $() {
          return ["AdHeader|1 banner_url 9?|2 banner_url_light 9?|3 banner_url_dark 9?"];
        }
      }
      class _r extends sr {
        constructor(e) {
          super(), this.title = "", this.sections = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _r().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _r().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _r().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(_r, e, t);
        }
        static $() {
          return ["AdContent|1 tag 9?|2 title 9|3 sections #0*|4 center_title 8?", br];
        }
      }
      class br extends sr {
        constructor(e) {
          super(), this.iconSvg = "", this.title = "", this.description = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(br, e, t);
        }
        static $() {
          return ["AdSection|1 icon_svg 9|2 title 9|3 description 9|4 is_beta 8?"];
        }
      }
      class Sr extends sr {
        constructor(e) {
          super(), this.text = "", this.buttonType = or.UNSPECIFIED, this.action = {
            case: void 0
          }, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Sr, e, t);
        }
        static $() {
          return ["AdButton|1 text 9|2 button_type #0|3 external_url 9 action|4 command_id 9 action|5 client_action #1 action", or, Ft.O2];
        }
      }
      class kr extends sr {
        constructor(e) {
          super(), this.updateLevel = ar.UNSPECIFIED, this.currentClientVersion = "", this.minSupportedClientVersion = "", this.minAllowedClientVersion = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(kr, e, t);
        }
        static $() {
          return ["ClientVersionStatus|1 update_level #0|2 current_client_version 9|3 min_supported_client_version 9|4 min_allowed_client_version 9|5 message 9?", ar];
        }
      }
      class Ir extends sr {
        constructor(e) {
          super(), this.maxConcurrentUploads = 0, this.absoluteMaxNumberFiles = 0, this.maxFileRetries = 0, this.syncConcurrency = 0, this.autoIndexingMaxNumFiles = 0, this.indexingPeriodSeconds = 0, this.repo42AuthToken = "", this.copyStatusCheckPeriodSeconds = 0, this.copyTimeoutSeconds = 0, this.maxBatchBytes = 0, this.maxBatchNumRequests = 0, this.maxSyncMerkleBatchSize = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ir().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ir().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ir().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ir, e, t);
        }
        static $() {
          return ["IndexingConfig|1 max_concurrent_uploads 5|2 absolute_max_number_files 5|3 max_file_retries 5|4 sync_concurrency 5|5 auto_indexing_max_num_files 5|6 indexing_period_seconds 5|7 repo42_auth_token 9|8 incremental 8?|9 default_user_path_encryption_key 9?|10 default_team_path_encryption_key 9?|11 multi_root_indexing_enabled 8?|12 copy_status_check_period_seconds 1|13 copy_timeout_seconds 5|14 max_batch_bytes 5|15 max_batch_num_requests 5|16 max_sync_merkle_batch_size 5"];
        }
      }
      class xr extends sr {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(xr, e, t);
        }
        static $() {
          return ["GitIndexingConfig|1 enabled 8?|2 max_pr_count 5?|3 max_pr_size 5?|4 pr_embedding_context 5?|5 js_concurrency 5?|6 js_chunk_size 5?|7 cpu_concurrency 5?|8 indexing_period_seconds 5?|9 max_attempts_per_pr 5?|10 allow_index_copy_from_server 8?"];
        }
      }
      class Er extends sr {
        constructor(e) {
          super(), this.globalSampleRate = 0, this.tracesSampleRate = 0, this.loggerSampleRate = 0, this.minidumpSampleRate = 0, this.errorRateLimit = 0, this.performanceUnitRateLimit = 0, this.profilesSampleRate = 0, this.jsonStringifySampleRate = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Er().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Er().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Er().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Er, e, t);
        }
        static $() {
          return ["ClientTracingConfig|1 global_sample_rate 1|2 traces_sample_rate 1|3 logger_sample_rate 1|4 minidump_sample_rate 1|5 error_rate_limit 1|6 performance_unit_rate_limit 1|7 profiles_sample_rate 1|8 json_stringify_sample_rate 1"];
        }
      }
      class Cr extends sr {
        constructor(e) {
          super(), this.disableUnification = !1, this.fullContextTokenLimit = 0, this.disableYoloMode = !1, this.maxRuleLength = 0, this.maxMcpTools = 0, this.warnMcpTools = 0, this.summarizationMessage = "", this.numFilesForMemoryGeneration = 0, this.memoryDefaultEnabled = !1, this.numSummarizationsBeforeWarningShown = 0, this.cursorRulesReadFileFixEnabled = !1, this.dontSendCtrlCBeforeCommand = !1, this.clientStatsigPollIntervalMs = 0, this.disableStatsig = !1, this.listDirV2PredefinedIgnoreGlobs = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Cr, e, t);
        }
        static $() {
          return ["ChatConfig|1 disable_unification 8|2 full_context_token_limit 5|3 disable_yolo_mode 8|4 max_rule_length 5|5 max_mcp_tools 5|6 warn_mcp_tools 5|7 summarization_message 9|8 num_files_for_memory_generation 5|9 memory_default_enabled 8|10 num_summarizations_before_warning_shown 5|11 cursor_rules_read_file_fix_enabled 8|12 dont_send_ctrl_c_before_command 8|13 client_statsig_poll_interval_ms 5|14 disable_statsig 8|15 list_dir_v2_predefined_ignore_globs 9*"];
        }
      }
      class Tr extends sr {
        constructor(e) {
          super(), this.enabledInPrivacyMode = !1, this.enabledInNonPrivacyMode = !1, this.excludedAgentHostModuleTagKeys = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Tr, e, t);
        }
        static $() {
          return ["MetricsConfig|2 enabled_in_privacy_mode 8|3 enabled_in_non_privacy_mode 8|4 excluded_agent_host_module_tag_keys 9*"];
        }
      }
      class Pr extends sr {
        constructor(e) {
          super(), this.enableBackgroundAgent = !1, this.showBackgroundAgentInBetaSettings = !1, this.showBackgroundAgentHistoryAction = !1, this.useModalExperience = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Pr, e, t);
        }
        static $() {
          return ["BackgroundComposerConfig|1 enable_background_agent 8|2 show_background_agent_in_beta_settings 8|3 window_in_window_preload_count 5?|4 window_in_window_ping_interval_ms 1?|5 show_background_agent_disclaimer 8?|6 show_background_agent_slack_ad 8?|7 show_background_agent_history_action 8|8 max_window_in_windows 5?|9 use_modal_experience 8|10 max_multi_repo_environment_repos 5?"];
        }
      }
      class Ar extends sr {
        constructor(e) {
          super(), this.enabled = !1, this.enabledFallback = !1, this.enabledGitGraph = !1, this.enabledSemSearch = !1, this.enabledV2 = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ar().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ar().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ar().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ar, e, t);
        }
        static $() {
          return ["AutoContextConfig|1 enabled 8|2 enabled_fallback 8|3 enabled_git_graph 8|4 enabled_sem_search 8|5 enabled_v2 8"];
        }
      }
      class Jr extends sr {
        constructor(e) {
          super(), this.enabled = !1, this.showStatusEntry = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Jr, e, t);
        }
        static $() {
          return ["MemoryMonitorConfig|1 enabled 8|2 show_status_entry 8|3 base_threshold_mb 5?|4 critical_offset_mb 5?|5 process_memory_interval_sec 5?"];
        }
      }
      class Rr extends sr {
        constructor(e) {
          super(), this.releaseTrack = "", this.mode = Br.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Rr, e, t);
        }
        static $() {
          return ["UpdateConfig|1 release_track 9|2 mode #0|3 applied_at 5?", Br];
        }
      }
      var Br = (0, j.QT)(L.proto3, nr, "UpdateConfig.UpdateMode", [[0, "UNSPECIFIED"], [1, "ONE_TIME"]], 1);
      class Mr extends sr {
        constructor(e) {
          super(), this.enabled = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Mr, e, t);
        }
        static $() {
          return ["PerformanceEventsConfig|1 enabled 8|2 buffer_size 5?|3 flush_interval_ms 5?"];
        }
      }