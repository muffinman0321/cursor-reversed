class PW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PW, t, r);
      }
      static $() {
        return ["ServerTimeRequest"];
      }
    }
    class IW extends Pz {
      constructor(t) {
        super(), this.receiveTimestamp = 0, this.transmitTimestamp = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IW, t, r);
      }
      static $() {
        return ["ServerTimeResponse|1 receive_timestamp 1|2 transmit_timestamp 1"];
      }
    }
    class TW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TW, t, r);
      }
      static $() {
        return ["HealthCheckRequest"];
      }
    }
    class xW extends Pz {
      constructor(t) {
        super(), this.status = EW.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xW, t, r);
      }
      static $() {
        return ["HealthCheckResponse|1 status #0", EW];
      }
    }
    var EW = (0, u.QT)(a.proto3, kz, "HealthCheckResponse.Status", [[0, "UNSPECIFIED"], [1, "HEALTHY"]], 1);
    class RW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RW, t, r);
      }
      static $() {
        return ["PrivacyCheckRequest"];
      }
    }
    class CW extends Pz {
      constructor(t) {
        super(), this.isOnPrivacyPod = !1, this.isGhostModeOn = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CW, t, r);
      }
      static $() {
        return ["PrivacyCheckResponse|1 is_on_privacy_pod 8|2 is_ghost_mode_on 8"];
      }
    }
    class UW extends Pz {
      constructor(t) {
        super(), this.timeLeft = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UW, t, r);
      }
      static $() {
        return ["TimeLeftHealthCheckResponse|1 time_left 9"];
      }
    }
    class AW extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.promptCodeBlocks = [], this.sessionId = "", this.fastMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AW, t, r);
      }
      static $() {
        return ["StreamGenerateRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8", iu, iN, mm, wu, Wa, cu, gu, Fa, AW];
      }
    }
    class OW extends Pz {
      constructor(t) {
        super(), this.chunk = "", this.fileContext = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OW, t, r);
      }
      static $() {
        return ["ReviewRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 diff_string 9?|5 custom_instructions 9?", ja];
      }
    }
    class NW extends Pz {
      constructor(t) {
        super(), this.text = "", this.type = MW.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NW, t, r);
      }
      static $() {
        return ["ReviewChatMessage|1 text 9|2 type #0", MW];
      }
    }
    var MW = (0, u.QT)(a.proto3, kz, "ReviewChatMessage.ReviewChatMessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1);
    class $W extends Pz {
      constructor(t) {
        super(), this.chunk = "", this.fileContext = "", this.messages = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $W().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $W().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $W().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($W, t, r);
      }
      static $() {
        return ["ReviewChatRequest|1 chunk 9|2 file_context 9|3 chunk_range #0|4 messages #1*", ja, NW];
      }
    }
    class DW extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DW, t, r);
      }
      static $() {
        return ["ReviewChatResponse|1 text 9|2 should_resolve 8?"];
      }
    }
    class FW extends Pz {
      constructor(t) {
        super(), this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FW, t, r);
      }
      static $() {
        return ["ReviewBug|1 id 9|2 start_line 5?|3 end_line 5?|4 description 9?|5 severity 5?|6 tldr 9?"];
      }
    }
    class LW extends Pz {
      constructor(t) {
        super(), this.text = "", this.bugs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LW, t, r);
      }
      static $() {
        return ["ReviewResponse|1 text 9|2 prompt 9?|3 tldr 9?|4 is_bug 8?|5 bugs #0*", FW];
      }
    }
    class GW extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.isCmdI = !1, this.files = [], this.useFastApply = !1, this.fastApplyModelType = zW.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GW, t, r);
      }
      static $() {
        return ["SlashEditRequest|2 current_file #0|3 conversation #1*|4 explicit_context #2|7 model_details #3|8 is_cmd_i 8|11 summary 9?|12 summary_up_until_index 5?|13 should_use_turbo_debug_prompt 8?|14 edit_selection #4?|15 files #0*|16 clicked_code_block_contents 9?|17 is_an_optimistic_request_for_caching_and_linting 8?|18 specific_instructions 9?|19 use_fast_apply 8|20 fast_apply_model_type #5|25 use_chunk_speculation_for_long_files 8?|26 parent_request_id 9?|27 source #6?|28 is_reapply 8?|29 willing_to_pay_extra_for_speed 8?|30 attempt_number 5?|31 should_throw_timeout_error 8?", iu, iN, wu, cu, ja, zW, UG];
      }
    }
    var zW = (0, u.QT)(a.proto3, kz, "SlashEditRequest.FastApplyModelType", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "DEEPSEEK"], [3, "SONNET"], [4, "OPUS_DIFF"], [5, "SMART_REWRITE"], [6, "GPT4"], [7, "GPT4_NOSPEC"], [8, "SMART_REWRITE_NOSPEC"], [9, "OPUS"], [10, "HAIKU"], [11, "GPT4O_NOSPEC"], [12, "GPT4O_DIFF"], [13, "CODESTRAL_REWRITE"], [14, "DEEPSEEK_33B"], [15, "SONNET_35_DIFF"], [16, "SONNET_35_REWRITE"], [17, "PROMPTED_DEEPSEEK_V2"], [18, "CODESTRAL_REWRITE_OLD"], [19, "CODESTRAL_REWRITE_FP16"], [20, "DEEPSEEK_33B_V2"], [21, "CODESTRAL_V4"], [22, "CODESTRAL_V5"], [23, "CODESTRAL_V6"], [24, "CODESTRAL_V7"]], 1);
    class KW extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KW, t, r);
      }
      static $() {
        return ["SlashEditResponse|1 cmd_k_response #0", wG];
      }
    }
    class jW extends Pz {
      constructor(t) {
        super(), this.originalLines = [], this.newLines = [], this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jW, t, r);
      }
      static $() {
        return ["SlashEditPreviousEdit|1 original_lines 9*|2 new_lines 9*|3 relative_workspace_path 9|4 range #0", ja];
      }
    }
    class VW extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.previousEdits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VW, t, r);
      }
      static $() {
        return ["SlashEditFollowUpWithPreviousEditsRequest|1 conversation #0*|2 model_details #1|3 previous_edits #2*", iN, cu, jW];
      }
    }
    class HW extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HW, t, r);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse|1 chat #0 response|2 edits_to_update #1 response", WW, QW];
      }
    }
    class WW extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WW, t, r);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse.Chat|1 text 9"];
      }
    }
    class QW extends Pz {
      constructor(t) {
        super(), this.previousEdits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QW, t, r);
      }
      static $() {
        return ["StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate|1 previous_edits #0*", jW];
      }
    }
    class YW extends Pz {
      constructor(t) {
        super(), this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YW, t, r);
      }
      static $() {
        return ["StreamFastEditRequest|1 current_file #0|3 repositories #1*|4 explicit_context #2|5 workspace_root_path 9?|6 query 9|7 code_blocks #3*|9 model_details #4|10 documentation_identifiers 9*|11 linter_errors #5", iu, mm, wu, Wa, cu, gu];
      }
    }
    class XW extends Pz {
      constructor(t) {
        super(), this.lineNumber = 0, this.replaceNumLines = 0, this.editUuid = "", this.resetNewLines = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XW, t, r);
      }
      static $() {
        return ["StreamFastEditResponse|2 line_number 5|3 replace_num_lines 5|5 edit_uuid 9|4 done 8?|6 new_line 9?|7 reset_new_lines 8"];
      }
    }
    class ZW extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.query = "", this.codeBlocks = [], this.documentationIdentifiers = [], this.promptCodeBlocks = [], this.sessionId = "", this.fastMode = !1, this.images = [], this.links = [], this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZW().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZW().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZW().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZW, t, r);
      }
      static $() {
        return ["StreamEditRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 linter_errors #6|12 prompt_code_blocks #4*|14 session_id 9|13 cmd_k_debug_info #7|15 fast_mode 8|16 original_request #8|17 images #9*|18 links #10*|19 rules #11*", iu, iN, mm, wu, Wa, cu, gu, Fa, ZW, Lu, Vu, yu];
      }
    }
    class tQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tQ, t, r);
      }
      static $() {
        return ["PreloadEditRequest|1 req #0", ZW];
      }
    }
    class rQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rQ, t, r);
      }
      static $() {
        return ["PreloadEditResponse"];
      }
    }
    class eQ extends Pz {
      constructor(t) {
        super(), this.chunksToAnalyze = [], this.dismissedBugs = [], this.activeBugs = [], this.lintRules = [], this.clients = [], this.forceEnableDiscriminators = [], this.forceDisableDiscriminators = [], this.forceEnableGenerators = [], this.forceDisableGenerators = [], this.version = 0, this.debugMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eQ, t, r);
      }
      static $() {
        return ["StreamAiLintBugRequest|1 chunks_to_analyze #0*|4 explicit_context #1|5 workspace_root_path 9?|9 model_details #2|10 dismissed_bugs #3*|11 active_bugs #3*|12 lint_rules #4*|14 clients #5*|17 force_enable_discriminators #6*|18 force_disable_discriminators #6*|19 force_enable_generators #7*|20 force_disable_generators #7*|21 version 5|15 discriminator_options #8?|16 debug_mode 8", nQ, wu, cu, DG, LG, sQ, NG, MG, iQ];
      }
    }
    class nQ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.startLineNumber = 0, this.lines = [], this.contextLinesBefore = [], this.contextLinesAfter = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nQ, t, r);
      }
      static $() {
        return ["StreamAiLintBugRequest.CodeChunk|1 relative_workspace_path 9|2 start_line_number 5|3 lines 9*|4 context_lines_before 9*|5 context_lines_after 9*"];
      }
    }
    class sQ extends Pz {
      constructor(t) {
        super(), this.chunks = [], this.referredStartLines = [], this.referredEndLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sQ, t, r);
      }
      static $() {
        return ["StreamAiLintBugRequest.CodeChunkList|13 chunks #0*|14 referred_start_lines 5*|15 referred_end_lines 5*", nQ];
      }
    }
    class iQ extends Pz {
      constructor(t) {
        super(), this.specificRules = !1, this.compileErrors = !1, this.changeBehavior = !1, this.matchCode = !1, this.relevance = !1, this.userAwareness = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iQ, t, r);
      }
      static $() {
        return ["StreamAiLintBugRequest.DiscriminatorOptions|1 specific_rules 8|2 compile_errors 8|3 change_behavior 8|4 match_code 8|5 relevance 8|6 user_awareness 8"];
      }
    }
    class oQ extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oQ, t, r);
      }
      static $() {
        return ["StreamAiLintBugResponse|1 bug #0 response|2 background_task_uuid 9 response", DG];
      }
    }
    class aQ extends Pz {
      constructor(t) {
        super(), this.uuid = "", this.userAction = "", this.debugMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aQ, t, r);
      }
      static $() {
        return ["LogUserLintReplyRequest|1 uuid 9|2 user_action 9|3 debug_mode 8"];
      }
    }
    class uQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uQ, t, r);
      }
      static $() {
        return ["LogUserLintReplyResponse"];
      }
    }
    class cQ extends Pz {
      constructor(t) {
        super(), this.userFeedback = lQ.UNSPECIFIED, this.userFeedbackDetails = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cQ, t, r);
      }
      static $() {
        return ["LogLinterExplicitUserFeedbackRequest|1 bug #0|3 user_feedback #1|4 user_feedback_details 9", DG, lQ];
      }
    }
    var lQ = (0, u.QT)(a.proto3, kz, "LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [[0, "UNSPECIFIED"], [1, "CORRECT"], [2, "INCORRECT"], [3, "OTHER"]], 1);
    class mQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mQ, t, r);
      }
      static $() {
        return ["LogLinterExplicitUserFeedbackResponse"];
      }
    }
    class dQ extends Pz {
      constructor(t) {
        super(), this.currentRules = "", this.dismissedBug = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dQ, t, r);
      }
      static $() {
        return ["StreamNewRuleRequest|1 current_rules 9|2 dismissed_bug 9"];
      }
    }
    class fQ extends Pz {
      constructor(t) {
        super(), this.id = "", this.role = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fQ, t, r);
      }
      static $() {
        return ["CursorHelpConversationMessage|1 id 9|2 role 9|3 content 9"];
      }
    }
    class pQ extends Pz {
      constructor(t) {
        super(), this.messages = [], this.userOs = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pQ, t, r);
      }
      static $() {
        return ["StreamAiCursorHelpRequest|1 messages #0*|2 user_os 9|3 model_details #1", fQ, cu];
      }
    }
    class hQ extends Pz {
      constructor(t) {
        super(), this.text = "", this.actions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hQ, t, r);
      }
      static $() {
        return ["StreamAiCursorHelpResponse|1 text 9|2 actions 9*"];
      }
    }
    class gQ extends Pz {
      constructor(t) {
        super(), this.currentCommand = "", this.commandHistory = [], this.fileDiffHistories = [], this.commitHistory = [], this.pastResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gQ, t, r);
      }
      static $() {
        return ["StreamTerminalAutocompleteRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*", x$];
      }
    }
    class _Q extends Pz {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Q().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Q().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Q().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Q, t, r);
      }
      static $() {
        return ["PseudocodeTarget|1 range #0|2 content 9", Da];
      }
    }
    class yQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yQ, t, r);
      }
      static $() {
        return ["StreamPseudocodeGeneratorRequest|1 current_file #0|2 target #1", iu, _Q];
      }
    }
    class wQ extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wQ, t, r);
      }
      static $() {
        return ["StreamPseudocodeGeneratorResponse|1 text 9"];
      }
    }
    class JQ extends Pz {
      constructor(t) {
        super(), this.pseudocode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JQ, t, r);
      }
      static $() {
        return ["StreamPseudocodeMapperRequest|2 target #0|1 pseudocode 9", _Q];
      }
    }
    class SQ extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SQ, t, r);
      }
      static $() {
        return ["StreamPseudocodeMapperResponse|1 text 9"];
      }
    }
    class BQ extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BQ, t, r);
      }
      static $() {
        return ["StreamTerminalAutocompleteResponse|1 text 9|2 done_stream 8?"];
      }
    }
    class qQ extends Pz {
      constructor(t) {
        super(), this.callStack = [], this.history = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qQ, t, r);
      }
      static $() {
        return ["DebugInfo|1 breakpoint #0|2 call_stack #1*|3 history #2*", PQ, kQ, Wa];
      }
    }
    class bQ extends Pz {
      constructor(t) {
        super(), this.name = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bQ, t, r);
      }
      static $() {
        return ["DebugInfo.Variable|1 name 9|2 value 9|3 type 9?"];
      }
    }
    class vQ extends Pz {
      constructor(t) {
        super(), this.name = "", this.variables = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vQ, t, r);
      }
      static $() {
        return ["DebugInfo.Scope|1 name 9|2 variables #0*", bQ];
      }
    }
    class kQ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.functionName = "", this.scopes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kQ, t, r);
      }
      static $() {
        return ["DebugInfo.CallStackFrame|1 relative_workspace_path 9|2 line_number 5|3 function_name 9|4 scopes #0*", vQ];
      }
    }
    class PQ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.linesBeforeBreakpoint = [], this.linesAfterBreakpoint = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PQ, t, r);
      }
      static $() {
        return ["DebugInfo.Breakpoint|1 relative_workspace_path 9|2 line_number 5|3 lines_before_breakpoint 9*|4 lines_after_breakpoint 9*|5 exception_info 9?"];
      }
    }
    class IQ extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.requestId = "", this.conversationId = "", this.quotes = [], this.externalLinks = [], this.commitNotes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IQ, t, r);
      }
      static $() {
        return ["GetChatRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 request_id 9|10 linter_errors #6|11 summary 9?|12 summary_up_until_index 5?|13 allow_long_file_scan 8?|14 is_bash 8?|15 conversation_id 9|16 can_handle_filenames_after_language_ids 8?|17 use_web 9?|18 quotes #7*|19 debug_info #8?|20 workspace_id 9?|21 external_links #9*|23 commit_notes #10*|22 long_context_mode 8?|24 is_eval 8?|26 desired_max_tokens 5?|25 context_ast #11|27 is_composer 8?|28 runnable_code_blocks 8?|29 should_cache 8?|30 allow_model_fallbacks 8?|31 number_of_times_shown_fallback_model_warning 5?", iu, iN, mm, wu, Wa, cu, gu, zu, qQ, Ku, Hu, zG];
      }
    }
    class TQ extends Pz {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TQ, t, r);
      }
      static $() {
        return ["PotentialLocsInitialQueriesRequest|1 query 9"];
      }
    }