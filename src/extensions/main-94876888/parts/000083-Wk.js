class Wk extends XS {
      constructor(e) {
        super(), this.thread = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Wk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Wk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Wk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Wk, e, t);
      }
      static $() {
        return ["InvocationContext.MicrosoftTeamsThread|1 thread 9|2 channel_name 9?|3 team_name 9?|4 channel_description 9?|5 team_description 9?"];
      }
    }
    class Hk extends XS {
      constructor(e) {
        super(), this.title = "", this.description = "", this.comments = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Hk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Hk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Hk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Hk, e, t);
      }
      static $() {
        return ["InvocationContext.GithubPR|1 title 9|2 description 9|3 comments 9|4 ci_failures 9?|5 code_tour_view #0?", Yk];
      }
    }
    class Yk extends XS {
      constructor(e) {
        super(), this.headSha = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yk, e, t);
      }
      static $() {
        return ["InvocationContext.GithubPR.CodeTourView|1 head_sha 9|2 current_revision_id 9?|3 visible_section_id 9?|4 visible_step_id 9?|5 path_scope_prefix 9?"];
      }
    }
    class Zk extends XS {
      constructor(e) {
        super(), this.visibleFiles = [], this.recentlyViewedFiles = [], this.currentlyViewedPrs = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zk, e, t);
      }
      static $() {
        return ["InvocationContext.IdeState|1 visible_files #0*|2 recently_viewed_files #0*|3 currently_viewed_prs #1*", Gk, Qk];
      }
    }
    class Gk extends XS {
      constructor(e) {
        super(), this.path = "", this.totalLines = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Gk, e, t);
      }
      static $() {
        return ["InvocationContext.IdeState.File|1 path 9|2 relative_path 9?|3 cursor_position #0?|4 total_lines 5|5 active_command 9?", Xk];
      }
    }
    class Xk extends XS {
      constructor(e) {
        super(), this.line = 0, this.text = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Xk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Xk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Xk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Xk, e, t);
      }
      static $() {
        return ["InvocationContext.IdeState.File.CursorPosition|1 line 5|2 text 9"];
      }
    }
    class Qk extends XS {
      constructor(e) {
        super(), this.number = 0, this.url = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Qk().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Qk().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Qk().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Qk, e, t);
      }
      static $() {
        return ["InvocationContext.IdeState.ViewedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9?|5 summary_json 9?|6 description 9?"];
      }
    }
    const eE = "agent.v1.";
    class tE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return eE;
      }
    }
    var rE = zr(Fr.proto3, eE, "ForceBackgroundSubagentStatus", [[0, "UNSPECIFIED"], [1, "ACCEPTED"], [2, "NOT_FOUND"]], 1);
    class nE extends tE {
      constructor(e) {
        super(), this.toolCallId = "", this.subagentType = "", this.modelId = "", this.prompt = "", this.readonly = !1, this.credentials = {
          case: void 0
        }, this.mode = qw.UNSPECIFIED, this.environment = Dw.UNSPECIFIED, this.modelParameters = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nE, e, t);
      }
      static $() {
        return ["SubagentArgs|1 tool_call_id 9|2 subagent_type 9|3 model_id 9|4 prompt 9|5 readonly 8|6 resume_agent_id 9?|7 run_in_background 8?|8 continuation_config #0|9 parent_conversation_id 9?|10 api_key_credentials #1 credentials|11 azure_credentials #2 credentials|12 bedrock_credentials #3 credentials|13 interrupt 8?|14 mode #4|15 fork_agent_id 9?|16 root_parent_conversation_id 9?|17 selected_context #5?|18 direct_meta_parent_child_subagent 8?|19 environment #6|20 cloud_base_branch 9?|21 model_parameters #7*", sE, WS, HS, YS, qw, Lk, Dw, ZS];
      }
    }
    class sE extends tE {
      constructor(e) {
        super(), this.idleThreshold = 0, this.maxLoops = 0, this.nudgeMessage = "", this.escapeMessageTemplate = "", this.collectBackgroundChildren = !1, this.childrenCompletedMessageTemplate = "", this.continuationRoundDelayMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sE, e, t);
      }
      static $() {
        return ["ClientContinuationConfig|1 idle_threshold 5|2 max_loops 5|3 nudge_message 9|4 escape_message_template 9|5 collect_background_children 8|6 children_completed_message_template 9|7 continuation_round_delay_ms 5"];
      }
    }
    class oE extends tE {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new oE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new oE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new oE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(oE, e, t);
      }
      static $() {
        return ["SubagentResult|1 success #0 result|2 error #1 result", pE, fE];
      }
    }
    class iE extends tE {
      constructor(e) {
        super(), this.agentId = "", this.timeoutMs = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new iE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new iE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new iE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(iE, e, t);
      }
      static $() {
        return ["SubagentAwaitArgs|1 agent_id 9|2 timeout_ms 13"];
      }
    }
    class aE extends tE {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new aE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new aE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new aE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(aE, e, t);
      }
      static $() {
        return ["SubagentAwaitResult|1 complete #0 result|2 still_running #1 result|3 not_found #2 result|4 error #3 result", cE, uE, lE, dE];
      }
    }
    class cE extends tE {
      constructor(e) {
        super(), this.agentId = "", this.toolCallCount = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cE, e, t);
      }
      static $() {
        return ["SubagentAwaitComplete|1 agent_id 9|2 transcript_path 9?|3 tool_call_count 5|4 final_message 9?"];
      }
    }
    class uE extends tE {
      constructor(e) {
        super(), this.agentId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new uE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new uE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new uE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(uE, e, t);
      }
      static $() {
        return ["SubagentAwaitStillRunning|1 agent_id 9|2 transcript_path 9?"];
      }
    }
    class lE extends tE {
      constructor(e) {
        super(), this.agentId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lE, e, t);
      }
      static $() {
        return ["SubagentAwaitNotFound|1 agent_id 9"];
      }
    }
    class dE extends tE {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new dE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new dE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new dE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(dE, e, t);
      }
      static $() {
        return ["SubagentAwaitError|1 agent_id 9?|2 error 9"];
      }
    }
    class pE extends tE {
      constructor(e) {
        super(), this.agentId = "", this.toolCallCount = 0, this.backgroundReason = Fw.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new pE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new pE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new pE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(pE, e, t);
      }
      static $() {
        return ["SubagentSuccess|1 agent_id 9|2 final_message 9?|3 tool_call_count 5|4 background_reason #0|5 transcript_path 9?", Fw];
      }
    }
    class fE extends tE {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new fE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new fE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new fE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(fE, e, t);
      }
      static $() {
        return ["SubagentError|1 agent_id 9?|2 error 9"];
      }
    }
    class hE extends tE {
      constructor(e) {
        super(), this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hE, e, t);
      }
      static $() {
        return ["ForceBackgroundSubagentArgs|1 tool_call_id 9"];
      }
    }
    class mE extends tE {
      constructor(e) {
        super(), this.status = rE.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new mE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new mE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new mE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(mE, e, t);
      }
      static $() {
        return ["ForceBackgroundSubagentResult|1 status #0", rE];
      }
    }
    const gE = "agent.v1.";
    class yE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return gE;
      }
    }
    var _E = zr(Fr.proto3, gE, "SmartModeClassifierDecision", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"]], 1),
      vE = zr(Fr.proto3, gE, "SmartModeClassifierRuleEffect", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "ASK_FIRST"]], 1),
      wE = zr(Fr.proto3, gE, "SmartModeClassifierRuleSource", [[0, "UNSPECIFIED"], [1, "CUSTOM_RULE"], [2, "TEAM_RULE"]], 1);
    class bE extends yE {
      constructor(e) {
        super(), this.role = "", this.content = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bE, e, t);
      }
      static $() {
        return ["SmartModeClassifierConversationMessage|1 role 9|2 content 9|3 position 13?"];
      }
    }
    class SE extends yE {
      constructor(e) {
        super(), this.toolCallId = "", this.conversationContext = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new SE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new SE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new SE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(SE, e, t);
      }
      static $() {
        return ["SmartModeClassifierArgs|1 tool_call_id 9|2 parent_conversation_id 9?|3 target #0|4 conversation_context #1*", kE, bE];
      }
    }
    class kE extends yE {
      constructor(e) {
        super(), this.action = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new kE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new kE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new kE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(kE, e, t);
      }
      static $() {
        return ["SmartModeRiskTarget|1 action 9|2 arguments #0", Fr.Struct];
      }
    }
    class EE extends yE {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new EE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new EE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new EE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(EE, e, t);
      }
      static $() {
        return ["SmartModeClassifierResult|1 success #0 result|2 error #1 result", xE, IE];
      }
    }
    class xE extends yE {
      constructor(e) {
        super(), this.decision = _E.UNSPECIFIED, this.appliedRules = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new xE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new xE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new xE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(xE, e, t);
      }
      static $() {
        return ["SmartModeClassifierSuccess|1 decision #0|2 block_reason 9?|3 proposed_allow_rule 9?|4 applied_rules #1*|5 proposed_allow_rule_replaces 9?", _E, TE];
      }
    }
    class TE extends yE {
      constructor(e) {
        super(), this.effect = vE.UNSPECIFIED, this.text = "", this.source = wE.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new TE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new TE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new TE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(TE, e, t);
      }
      static $() {
        return ["SmartModeClassifierAppliedRule|1 effect #0|2 text 9|3 source #1", vE, wE];
      }
    }
    class IE extends yE {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new IE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new IE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new IE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(IE, e, t);
      }
      static $() {
        return ["SmartModeClassifierError|1 error 9"];
      }
    }
    class PE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class OE extends PE {
      constructor(e) {
        super(), this.path = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new OE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new OE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new OE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(OE, e, t);
      }
      static $() {
        return ["CanvasDiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class CE extends PE {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new CE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new CE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new CE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(CE, e, t);
      }
      static $() {
        return ["CanvasDiagnosticsResult|1 success #0 result|2 error #1 result|3 canvas_id 9?|4 title 9?|5 save_state 9?|6 save_detail 9?", AE, RE];
      }
    }
    class AE extends PE {
      constructor(e) {
        super(), this.path = "", this.diagnostics = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new AE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new AE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new AE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(AE, e, t);
      }
      static $() {
        return ["CanvasDiagnosticsSuccess|1 path 9|2 diagnostics #0*", yw];
      }
    }
    class RE extends PE {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new RE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new RE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new RE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(RE, e, t);
      }
      static $() {
        return ["CanvasDiagnosticsError|1 path 9|2 error 9"];
      }
    }
    class $E extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class NE extends $E {
      constructor(e) {
        super(), this.command = "", this.workingDirectory = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new NE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new NE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new NE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(NE, e, t);
      }
      static $() {
        return ["ShellAllowlistPrecheckArgs|1 command 9|2 working_directory 9|3 parsing_result #0|4 classifier_result #1?|5 tool_call_id 9?", F_, z_];
      }
    }
    class ME extends $E {
      constructor(e) {
        super(), this.allowlisted = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ME().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ME().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ME().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ME, e, t);
      }
      static $() {
        return ["ShellAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    class JE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class jE extends JE {
      constructor(e) {
        super(), this.providerIdentifier = "", this.toolName = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new jE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new jE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new jE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(jE, e, t);
      }
      static $() {
        return ["McpAllowlistPrecheckArgs|1 provider_identifier 9|2 tool_name 9|3 tool_call_id 9?|4 annotations_json 9?"];
      }
    }
    class DE extends JE {
      constructor(e) {
        super(), this.allowlisted = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new DE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new DE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new DE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(DE, e, t);
      }
      static $() {
        return ["McpAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    class FE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class qE extends FE {
      constructor(e) {
        super(), this.url = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new qE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new qE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new qE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(qE, e, t);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckArgs|1 url 9|2 tool_call_id 9?"];
      }
    }
    class UE extends FE {
      constructor(e) {
        super(), this.allowlisted = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new UE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new UE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new UE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(UE, e, t);
      }
      static $() {
        return ["WebFetchAllowlistPrecheckResult|1 allowlisted 8"];
      }
    }
    const BE = "aiserver.v1.";
    class zE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return BE;
      }
    }
    Fr.proto3;
    class LE extends zE {
      constructor(e) {
        super(), this.cwd = "", this.ref = "", this.baseRef = "", this.mergeBase = !1, this.targetPaths = [], this.maxUntrackedFiles = 0, this.submoduleRecurseDepth = 0, this.includeSpaceChanges = !1, this.committedOnly = !1, this.computePatchId = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new LE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new LE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new LE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(LE, e, t);
      }
      static $() {
        return ["GetDiffRequest|1 cwd 9|2 ref 9|3 base_ref 9|4 merge_base 8|5 target_paths 9*|6 unified_context_lines 5?|7 max_untracked_files 5|9 submodule_recurse_depth 5|10 include_space_changes 8|11 committed_only 8|12 compute_patch_id 8|13 return_head_sha 8?|14 max_response_bytes 5?|15 max_files_with_contents 13?|16 max_content_bytes 13?|8 output_format #0?", VE];
      }
    }
    var VE = zr(Fr.proto3, BE, "GetDiffRequest.OutputFormat", [[0, "UNSPECIFIED"], [1, "NAME_STATUS"], [2, "NAME_STATUS_AND_NUMSTAT"], [3, "FILE_DIFFS"], [4, "DIFFS_WITH_BEFORE_AND_AFTER"]], 1);
    class KE extends zE {
      constructor(e) {
        super(), this.submoduleDiffs = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new KE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new KE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new KE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(KE, e, t);
      }
      static $() {
        return ["GetDiffResponse|1 diff #0|2 submodule_diffs #1*|3 patch_id 9?|4 head_sha 9?|5 has_uncommitted_changes 8?", HE, WE];
      }
    }
    class WE extends zE {
      constructor(e) {
        super(), this.relativePath = "", this.errored = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new WE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new WE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new WE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(WE, e, t);
      }
      static $() {
        return ["GetDiffResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", HE];
      }
    }
    class HE extends zE {
      constructor(e) {
        super(), this.diffs = [], this.diffType = YE.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new HE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new HE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new HE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(HE, e, t);
      }
      static $() {
        return ["GitDiff|1 diffs #0*|2 diff_type #1|3 file_contents_omitted 8?", ZE, YE];
      }
    }
    var YE = zr(Fr.proto3, BE, "GitDiff.DiffType", [[0, "UNSPECIFIED"], [1, "DIFF_TO_HEAD"], [2, "DIFF_FROM_BRANCH_TO_MAIN"]], 1);
    class ZE extends zE {
      constructor(e) {
        super(), this.added = 0, this.removed = 0, this.from = "", this.to = "", this.chunks = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ZE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ZE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ZE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ZE, e, t);
      }
      static $() {
        return ["FileDiff|4 added 5|5 removed 5|1 from 9|2 to 9|3 chunks #0*|6 before_file_contents 9?|7 after_file_contents 9?|8 is_generated 8?|9 old_mode 9?|10 new_mode 9?", GE];
      }
    }
    class GE extends zE {
      constructor(e) {
        super(), this.content = "", this.lines = [], this.oldStart = 0, this.oldLines = 0, this.newStart = 0, this.newLines = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new GE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new GE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new GE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(GE, e, t);
      }
      static $() {
        return ["FileDiff.Chunk|1 content 9|2 lines 9*|3 old_start 5|4 old_lines 5|5 new_start 5|6 new_lines 5"];
      }
    }
    Fr.proto3;
    Fr.proto3;
    Fr.proto3;
    Fr.proto3;
    Fr.proto3, Fr.proto3;
    class XE extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class QE extends XE {
      constructor(e) {
        super(), this.truncated = !1, this.truncatedBy = "", this.totalLines = 0, this.outputLines = 0, this.outputBytes = 0, this.firstLineExceedsLimit = !1, this.lastLinePartial = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new QE().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new QE().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new QE().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(QE, e, t);
      }
      static $() {
        return ["PiTruncation|1 truncated 8|2 truncated_by 9|3 total_lines 13|4 output_lines 13|5 output_bytes 13|6 max_lines 13?|7 max_bytes 13?|8 first_line_exceeds_limit 8|9 last_line_partial 8"];
      }
    }
    class ex extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class tx extends ex {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tx, e, t);
      }
      static $() {
        return ["PiReadExecArgs|1 path 9|2 offset 5?|3 limit 5?"];
      }
    }
    class rx extends ex {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rx, e, t);
      }
      static $() {
        return ["PiReadExecResult|1 success #0 result|2 error #1 result", nx, sx];
      }
    }
    class nx extends ex {
      constructor(e) {
        super(), this.output = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nx, e, t);
      }
      static $() {
        return ["PiReadExecSuccess|1 output 9|2 truncation #0?", QE];
      }
    }
    class sx extends ex {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sx, e, t);
      }
      static $() {
        return ["PiReadExecError|1 error 9"];
      }
    }
    class ox extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class ix extends ox {
      constructor(e) {
        super(), this.command = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ix().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ix().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ix().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ix, e, t);
      }
      static $() {
        return ["PiBashExecArgs|1 command 9|2 timeout 1?"];
      }
    }
    class ax extends ox {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ax().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ax().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ax().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ax, e, t);
      }
      static $() {
        return ["PiBashExecResult|1 success #0 result|2 error #1 result", cx, ux];
      }
    }
    class cx extends ox {
      constructor(e) {
        super(), this.output = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cx().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cx().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cx().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cx, e, t);
      }
      static $() {
        return ["PiBashExecSuccess|1 output 9|2 truncation #0?|3 full_output_path 9?", QE];
      }
    }
    class ux extends ox {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ux().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ux().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ux().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ux, e, t);
      }
      static $() {
        return ["PiBashExecError|1 error 9|2 truncation #0?|3 full_output_path 9?", QE];
      }
    }
    class lx extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }