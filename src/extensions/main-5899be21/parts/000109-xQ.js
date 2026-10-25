class xQ extends Pz {
      constructor(t) {
        super(), this.hydeQuery = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xQ, t, r);
      }
      static $() {
        return ["PotentialLocsInitialQueriesResponse|1 hyde_query 9"];
      }
    }
    class EQ extends Pz {
      constructor(t) {
        super(), this.file = "", this.ranges = [], this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EQ, t, r);
      }
      static $() {
        return ["PotentialLocsUnderneathRequest|1 file 9|2 ranges #0*|3 query 9", Aa];
      }
    }
    class RQ extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RQ, t, r);
      }
      static $() {
        return ["PotentialLocsUnderneathResponse|1 text 9"];
      }
    }
    class CQ extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CQ, t, r);
      }
      static $() {
        return ["PotentialLocsRequest|1 text 9"];
      }
    }
    class UQ extends Pz {
      constructor(t) {
        super(), this.potentialLoc = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UQ, t, r);
      }
      static $() {
        return ["PotentialLocsResponse|1 potential_loc 9"];
      }
    }
    class AQ extends Pz {
      constructor(t) {
        super(), this.conversation = [], this.documentationIdentifiers = [], this.externalLinks = [], this.diffsForCompressingFiles = [], this.multiFileLinterErrors = [], this.fileDiffHistories = [], this.additionalRankedContext = [], this.quotes = [], this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AQ, t, r);
      }
      static $() {
        return ["GetComposerChatRequest|1 conversation #0*|2 allow_long_file_scan 8?|3 explicit_context #1|4 can_handle_filenames_after_language_ids 8?|5 model_details #2|6 linter_errors #3|7 documentation_identifiers 9*|8 use_web 9?|9 external_links #4*|10 project_context #0?|11 diffs_for_compressing_files #5*|12 compress_edits 8?|13 should_cache 8?|14 multi_file_linter_errors #3*|15 current_file #6|16 recent_edits #7?|17 use_reference_composer_diff_prompt 8?|18 file_diff_histories #8*|19 use_new_compression_scheme 8?|20 additional_ranked_context #9*|21 quotes #10*|22 willing_to_pay_extra_for_speed 8?|23 conversation_id 9|24 use_unified_chat_prompt 8?|25 use_full_inputs_context 8?|26 is_resume 8?|27 context_bank_session_id 9?|28 context_bank_version 5?|31 context_bank_encryption_key 12?|29 uses_codebase_results #11", iN, wu, cu, gu, ju, OQ, iu, NQ, PO, pO, zu, XV];
      }
    }
    class OQ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.redRanges = [], this.redRangesReversed = [], this.startHash = "", this.endHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OQ, t, r);
      }
      static $() {
        return ["GetComposerChatRequest.RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", Aa];
      }
    }
    class NQ extends Pz {
      constructor(t) {
        super(), this.codeBlockInfo = [], this.finalFileValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NQ, t, r);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits|1 code_block_info #0*|2 final_file_values #1*|3 edits_belong_to_composer_generation_uuid 9?", MQ, $Q];
      }
    }
    class MQ extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MQ, t, r);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits.CodeBlockInfo|1 relative_workspace_path 9|2 content_before 9?|3 content_after 9?|4 generation_uuid 9?|5 version 5?"];
      }
    }
    class $Q extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $Q().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $Q().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $Q().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($Q, t, r);
      }
      static $() {
        return ["GetComposerChatRequest.RecentEdits.FileInfo|1 relative_workspace_path 9|2 content 9"];
      }
    }
    class DQ extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DQ, t, r);
      }
      static $() {
        return ["CheckUsageBasedPriceRequest|1 usage_event_details #0", ez];
      }
    }
    class FQ extends Pz {
      constructor(t) {
        super(), this.markdownResponse = "", this.cents = 0, this.priceId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FQ, t, r);
      }
      static $() {
        return ["CheckUsageBasedPriceResponse|1 markdown_response 9|2 cents 5|3 price_id 9"];
      }
    }
    class LQ extends Pz {
      constructor(t) {
        super(), this.origRequestId = "", this.usageUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LQ, t, r);
      }
      static $() {
        return ["CheckQueuePositionRequest|1 orig_request_id 9|2 model_details #0|3 usage_uuid 9", cu];
      }
    }
    class GQ extends Pz {
      constructor(t) {
        super(), this.position = 0, this.hitHardLimit = !1, this.couldEnableUsageBasedPricingToSkip = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GQ, t, r);
      }
      static $() {
        return ["CheckQueuePositionResponse|1 position 5|2 seconds_left_to_wait 5?|7 new_queue_position 5?|3 hit_hard_limit 8|4 could_enable_usage_based_pricing_to_skip 8|5 usage_event_details #0|6 custom_link #1|8 model_for_slow_pool_nudge_data #2?", ez, zQ, KQ];
      }
    }
    class zQ extends Pz {
      constructor(t) {
        super(), this.address = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zQ, t, r);
      }
      static $() {
        return ["CheckQueuePositionResponse.CustomLink|1 address 9|2 message 9"];
      }
    }
    class KQ extends Pz {
      constructor(t) {
        super(), this.model = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KQ, t, r);
      }
      static $() {
        return ["CheckQueuePositionResponse.ModelForSlowPoolNudgeData|1 model 9|2 message 9"];
      }
    }
    class jQ extends Pz {
      constructor(t) {
        super(), this.fileContent = "", this.languageId = "", this.commandId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jQ, t, r);
      }
      static $() {
        return ["IsolatedTreesitterRequest|1 file_content 9|2 language_id 9|3 command_id 9"];
      }
    }
    class VQ extends Pz {
      constructor(t) {
        super(), this.items = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VQ, t, r);
      }
      static $() {
        return ["IsolatedTreesitterResponse|1 items #0*", WQ];
      }
    }
    class HQ extends Pz {
      constructor(t) {
        super(), this.row = 0, this.column = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HQ, t, r);
      }
      static $() {
        return ["IsolatedTreesitterResponse.TreeSitterPosition|1 row 5|2 column 5"];
      }
    }
    class WQ extends Pz {
      constructor(t) {
        super(), this.symbolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WQ, t, r);
      }
      static $() {
        return ["IsolatedTreesitterResponse.TreesitterSymbolNameItem|1 symbol_name 9|2 start_position #0?|3 end_position #0?", HQ];
      }
    }
    class QQ extends Pz {
      constructor(t) {
        super(), this.query = "", this.answerPlaceholder = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QQ, t, r);
      }
      static $() {
        return ["GetSimplePromptRequest|1 query 9|2 answer_placeholder 9"];
      }
    }
    class YQ extends Pz {
      constructor(t) {
        super(), this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YQ, t, r);
      }
      static $() {
        return ["GetSimplePromptResponse|1 result 9"];
      }
    }
    class XQ extends Pz {
      constructor(t) {
        super(), this.candidates = [], this.lastUserMessage = "", this.lastAssistantMessage = "", this.recentlyUsedSkillIds = [], this.includeSkills = !1, this.includeText = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XQ, t, r);
      }
      static $() {
        return ["SuggestQuickActionsRequest|1 candidates #0*|2 last_user_message 9|3 last_assistant_message 9|4 max_suggestions 5?|5 recently_used_skill_ids 9*|6 include_skills 8|7 include_text 8", ZQ];
      }
    }
    class ZQ extends Pz {
      constructor(t) {
        super(), this.id = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZQ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZQ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZQ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZQ, t, r);
      }
      static $() {
        return ["QuickActionCandidate|1 id 9|2 description 9"];
      }
    }
    class tY extends Pz {
      constructor(t) {
        super(), this.suggestions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tY, t, r);
      }
      static $() {
        return ["SuggestQuickActionsResponse|1 suggestions #0*", rY];
      }
    }
    class rY extends Pz {
      constructor(t) {
        super(), this.id = "", this.label = "", this.type = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rY, t, r);
      }
      static $() {
        return ["SuggestedQuickAction|1 id 9|2 label 9|3 type 9"];
      }
    }
    class eY extends Pz {
      constructor(t) {
        super(), this.query = "", this.modelName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eY, t, r);
      }
      static $() {
        return ["GetPassthroughPromptRequest|1 query 9|2 model_name 9"];
      }
    }
    class nY extends Pz {
      constructor(t) {
        super(), this.result = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nY, t, r);
      }
      static $() {
        return ["GetPassthroughPromptResponse|1 result 9"];
      }
    }
    class sY extends Pz {
      constructor(t) {
        super(), this.didFit = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sY, t, r);
      }
      static $() {
        return ["CheckLongFilesFitResponse|1 did_fit 8"];
      }
    }
    class iY extends Pz {
      constructor(t) {
        super(), this.promptType = oY.UNSPECIFIED, this.query = "", this.bucketId = "", this.queryStrategy = "", this.tokenLimit = 0, this.rerankingStrategy = aY.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iY, t, r);
      }
      static $() {
        return ["GetEvaluationPromptRequest|1 prompt_type #0|2 current_file #1|3 query 9|4 bucket_id 9|5 query_strategy 9|6 token_limit 5|7 reranking_strategy #2", oY, iu, aY];
      }
    }
    var oY = (0, u.QT)(a.proto3, kz, "GetEvaluationPromptRequest.EvaluationPromptType", [[0, "UNSPECIFIED"], [1, "GENERATE"], [2, "CHAT"]], 1),
      aY = (0, u.QT)(a.proto3, kz, "GetEvaluationPromptRequest.RerankingStrategy", [[0, "UNSPECIFIED"], [1, "DISTANCE_ONLY"], [2, "GPT4_RELEVANCE"]], 1);
    class uY extends Pz {
      constructor(t) {
        super(), this.prompt = "", this.tokenCount = 0, this.estimatedTokenCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uY, t, r);
      }
      static $() {
        return ["GetEvaluationPromptResponse|1 prompt 9|2 token_count 5|3 estimated_token_count 5"];
      }
    }
    class cY extends Pz {
      constructor(t) {
        super(), this.conversation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cY, t, r);
      }
      static $() {
        return ["GetChatTitleRequest|2 conversation #0*", iN];
      }
    }
    class lY extends Pz {
      constructor(t) {
        super(), this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lY, t, r);
      }
      static $() {
        return ["GetChatTitleResponse|1 title 9"];
      }
    }
    class mY extends Pz {
      constructor(t) {
        super(), this.serverStartTime = 0, this.serverFirstTokenTime = 0, this.serverRequestSentTime = 0, this.serverEndTime = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mY, t, r);
      }
      static $() {
        return ["ServerTimingInfo|1 server_start_time 1|2 server_first_token_time 1|3 server_request_sent_time 1|4 server_end_time 1"];
      }
    }
    class dY extends Pz {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dY, t, r);
      }
      static $() {
        return ["StreamChatResponse|1 text 9|22 server_bubble_id 9?|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 is_big_file 8?|7 intermediate_text 9?|10 is_using_slow_request 8?|8 chunk_identity #1?|9 docs_reference #2?|11 web_citation #3?|12 status_updates #4?|13 timing_info #5?|14 symbol_link #6?|15 file_link #7?|16 conversation_summary #8?|17 service_status_update #9?|18 used_code #10?|26 stop_using_dsv3_agentic_model 8?|27 usage_uuid 9?", hO, pY, yO, gO, BO, mY, QO, YO, dO, WO, fY];
      }
    }
    class fY extends Pz {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fY, t, r);
      }
      static $() {
        return ["StreamChatResponse.UsedCode|1 code_results #0*", nm];
      }
    }
    class pY extends Pz {
      constructor(t) {
        super(), this.fileName = "", this.startLine = 0, this.endLine = 0, this.text = "", this.chunkType = rO.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pY, t, r);
      }
      static $() {
        return ["StreamChatResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", rO];
      }
    }
    class hY extends Pz {
      constructor(t) {
        super(), this.didWarmCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hY, t, r);
      }
      static $() {
        return ["WarmComposerCacheResponse|1 did_warm_cache 8"];
      }
    }
    class gY extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gY, t, r);
      }
      static $() {
        return ["WarmChatCacheRequest|1 request #0", IQ];
      }
    }
    class _Y extends Pz {
      constructor(t) {
        super(), this.didWarmCache = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _Y().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _Y().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _Y().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_Y, t, r);
      }
      static $() {
        return ["WarmChatCacheResponse|1 did_warm_cache 8"];
      }
    }
    class yY extends Pz {
      constructor(t) {
        super(), this.startLine = 0, this.lines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yY, t, r);
      }
      static $() {
        return ["SurroundingLines|1 start_line 5|2 lines 9*"];
      }
    }
    class wY extends Pz {
      constructor(t) {
        super(), this.suggestionsFromEditor = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wY, t, r);
      }
      static $() {
        return ["GetCompletionRequest|1 file_identifier #0|2 cursor_position #1|3 surrounding_lines #2|4 explicit_context #3|5 suggestions_from_editor 9*", SY, Ia, yY, wu];
      }
    }
    class JY extends Pz {
      constructor(t) {
        super(), this.completion = "", this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JY, t, r);
      }
      static $() {
        return ["GetCompletionResponse|1 completion 9|2 score 2|3 debugging_only_completion_prompt 9?"];
      }
    }
    class SY extends Pz {
      constructor(t) {
        super(), this.projectUuid = "", this.relativePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SY, t, r);
      }
      static $() {
        return ["UniqueFileIdentifier|1 project_uuid 9|2 relative_path 9|3 language_id 9?"];
      }
    }
    class BY extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BY, t, r);
      }
      static $() {
        return ["GetUserInfoRequest"];
      }
    }
    class qY extends Pz {
      constructor(t) {
        super(), this.gpt4Requests = 0, this.gpt4MaxRequests = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qY, t, r);
      }
      static $() {
        return ["UsageData|2 gpt4_requests 5|3 gpt4_max_requests 5"];
      }
    }
    class bY extends Pz {
      constructor(t) {
        super(), this.userId = "", this.jupyterToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bY, t, r);
      }
      static $() {
        return ["GetUserInfoResponse|1 user_id 9|2 jupyter_token 9|3 usage #0", qY];
      }
    }
    class vY extends Pz {
      constructor(t) {
        super(), this.generationUuid = "", this.completion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckRequest|1 generation_uuid 9|2 completion 9"];
      }
    }
    class kY extends Pz {
      constructor(t) {
        super(), this.action = {
          case: void 0
        }, this.reasoning = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckResponse|1 skip_action #0 action|2 edit_action #1 action|3 create_action #2 action|4 run_action #3 action|5 reasoning 9", PY, IY, TY, xY];
      }
    }
    class PY extends Pz {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckResponse.SkipAction"];
      }
    }
    class IY extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckResponse.EditAction|1 relative_workspace_path 9"];
      }
    }
    class TY extends Pz {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckResponse.CreateAction|1 relative_workspace_path 9"];
      }
    }
    class xY extends Pz {
      constructor(t) {
        super(), this.command = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xY, t, r);
      }
      static $() {
        return ["DoThisForMeCheckResponse.RunAction|1 command 9"];
      }
    }
    class EY extends Pz {
      constructor(t) {
        super(), this.generationUuid = "", this.completion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EY, t, r);
      }
      static $() {
        return ["DoThisForMeRequest|1 generation_uuid 9|2 completion 9|3 action #0", kY];
      }
    }
    class RY extends Pz {
      constructor(t) {
        super(), this.event = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RY, t, r);
      }
      static $() {
        return ["DoThisForMeResponse|1 update_status #0 event", CY];
      }
    }
    class CY extends Pz {
      constructor(t) {
        super(), this.status = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CY, t, r);
      }
      static $() {
        return ["DoThisForMeResponse.UpdateStatus|1 status 9"];
      }
    }
    class UY extends Pz {
      constructor(t) {
        super(), this.response = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UY().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UY().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UY().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UY, t, r);
      }
      static $() {
        return ["DoThisForMeResponseWrapped|1 real_response #0 response|2 background_task_uuid 9 response", RY];
      }
    }