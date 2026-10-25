class pO extends tO {
      constructor(t) {
        super(), this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pO, t, r);
      }
      static $() {
        return ["RankedContext|1 context #0|2 score 2", fO];
      }
    }
    class hO extends tO {
      constructor(t) {
        super(), this.chunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hO, t, r);
      }
      static $() {
        return ["DocumentationCitation|1 chunks #0*", pA];
      }
    }
    class gO extends tO {
      constructor(t) {
        super(), this.references = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gO, t, r);
      }
      static $() {
        return ["WebCitation|1 references #0*", _O];
      }
    }
    class _O extends tO {
      constructor(t) {
        super(), this.title = "", this.url = "", this.chunk = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _O().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _O().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _O().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_O, t, r);
      }
      static $() {
        return ["WebReference|2 title 9|1 url 9|3 chunk 9"];
      }
    }
    class yO extends tO {
      constructor(t) {
        super(), this.title = "", this.url = "", this.chunk = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yO, t, r);
      }
      static $() {
        return ["DocsReference|1 title 9|2 url 9|3 chunk 9|4 name 9"];
      }
    }
    class wO extends tO {
      constructor(t) {
        super(), this.content = "", this.title = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wO, t, r);
      }
      static $() {
        return ["AiWebSearchResult|1 content 9|2 title 9"];
      }
    }
    class JO extends tO {
      constructor(t) {
        super(), this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JO, t, r);
      }
      static $() {
        return ["AiWebSearchResults|1 results #0*", wO];
      }
    }
    class SO extends tO {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SO, t, r);
      }
      static $() {
        return ["StatusUpdate|1 message 9|2 metadata 9?"];
      }
    }
    class BO extends tO {
      constructor(t) {
        super(), this.updates = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BO, t, r);
      }
      static $() {
        return ["StatusUpdates|1 updates #0*", SO];
      }
    }
    class qO extends tO {
      constructor(t) {
        super(), this.query = "", this.documents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qO, t, r);
      }
      static $() {
        return ["RerankDocumentsRequest|1 query 9|2 documents #0*", vO];
      }
    }
    class bO extends tO {
      constructor(t) {
        super(), this.documents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bO, t, r);
      }
      static $() {
        return ["RerankDocumentsResponse|1 documents #0*", kO];
      }
    }
    class vO extends tO {
      constructor(t) {
        super(), this.content = "", this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vO, t, r);
      }
      static $() {
        return ["Document|1 content 9|2 id 9"];
      }
    }
    class kO extends tO {
      constructor(t) {
        super(), this.documentId = "", this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kO, t, r);
      }
      static $() {
        return ["DocumentIdsWithScores|1 document_id 9|2 score 2"];
      }
    }
    class PO extends tO {
      constructor(t) {
        super(), this.fileName = "", this.diffHistory = [], this.diffHistoryTimestamps = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PO, t, r);
      }
      static $() {
        return ["ComposerFileDiffHistory|1 file_name 9|2 diff_history 9*|3 diff_history_timestamps 1*"];
      }
    }
    class IO extends tO {
      constructor(t) {
        super(), this.uri = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IO, t, r);
      }
      static $() {
        return ["WorkspaceFolder|1 uri 9|2 name 9"];
      }
    }
    class TO extends tO {
      constructor(t) {
        super(), this.conversation = [], this.fullConversationHeadersOnly = [], this.documentationIdentifiers = [], this.externalLinks = [], this.diffsForCompressingFiles = [], this.multiFileLinterErrors = [], this.fileDiffHistories = [], this.quotes = [], this.additionalRankedContext = [], this.isChat = !1, this.conversationId = "", this.replyingToRequestId = "", this.repositoryInfoShouldQueryStaging = !1, this.repositoryInfoShouldQueryProd = !1, this.repoQueryAuthToken = "", this.isAgentic = !1, this.supportedTools = [], this.enableYoloMode = !1, this.yoloPrompt = "", this.useUnifiedChatPrompt = !1, this.mcpTools = [], this.isHeadless = !1, this.isBackgroundComposer = !1, this.toolsRequiringAcceptedReturn = [], this.projectLayouts = [], this.supportsGitIndex = !1, this.forceIsNotDev = !1, this.allowServerSideSemanticSearch = !1, this.workspaceFolders = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest|1 conversation #0*|30 full_conversation_headers_only #1*|2 allow_long_file_scan 8?|3 explicit_context #2|4 can_handle_filenames_after_language_ids 8?|5 model_details #3|6 linter_errors #4|7 documentation_identifiers 9*|8 use_web 9?|9 external_links #5*|10 project_context #0?|11 diffs_for_compressing_files #6*|12 compress_edits 8?|13 should_cache 8?|14 multi_file_linter_errors #4*|15 current_file #7|16 recent_edits #8?|17 use_reference_composer_diff_prompt 8?|18 file_diff_histories #9*|19 use_new_compression_scheme 8?|21 quotes #10*|20 additional_ranked_context #11*|22 is_chat 8|23 conversation_id 9|72 replying_to_request_id 9|24 repository_info #12|25 repository_info_should_query_staging 8|39 repository_info_should_query_prod 8|52 query_only_repo_access #13|44 repo_query_auth_token 9|26 environment_info #14|27 is_agentic 8|28 conversation_summary #15?|29 supported_tools #16*|31 enable_yolo_mode 8|32 yolo_prompt 9|33 use_unified_chat_prompt 8|34 mcp_tools #17*|35 use_full_inputs_context 8?|36 is_resume 8?|37 allow_model_fallbacks 8?|38 number_of_times_shown_fallback_model_warning 5?|40 context_bank_session_id 9?|41 context_bank_version 5?|43 context_bank_encryption_key 12?|45 is_headless 8|68 is_background_composer 8|42 uses_codebase_results #18?|46 unified_mode #19?|47 tools_requiring_accepted_return #16*|48 should_disable_tools 8?|49 thinking_level #20?|50 should_use_chat_prompt 8?|55 background_composer_id 9?|51 uses_rules 8?|53 mode_uses_auto_apply 8?|54 unified_mode_name 9?|56 use_generate_rules_prompt 8?|57 edit_tool_supports_search_and_replace 8?|58 project_layouts #21*|59 repository_name_if_unindexed 9?|60 indexing_progress 1?|61 full_file_cmd_k_options #22?|62 indexing_phase_if_unindexed 9?|63 use_knowledge_base_prompt 8?|64 indexing_num_files_if_unindexed 5?|66 subagent_info #23?|67 supports_git_index 8|69 force_is_not_dev 8|70 disable_edit_file_timeout 8?|71 should_attach_linter_errors 8?|73 should_speculatively_route_gpt5 8?|74 force_terminal_hanging_detection 8?|75 force_summarization 8?|76 is_quick_search_query 8?|77 is_spec_mode 8?|78 allow_server_side_semantic_search 8|79 speculative_summarization_encryption_key 12?|81 workspace_folders #24*|82 does_readfile_support_images 8?|83 sandboxing_support_enabled 8?|84 custom_planning_instructions 9?|85 enable_terminal_file_persistence 8?|86 terminals_folder 9?|93 agent_transcripts_folder 9?|87 agent_notes_folder 9?|88 agent_tools_folder 9?|89 current_plan #25?|90 has_mcp_descriptors 8?|91 best_of_n_group_id 9?|92 try_use_best_of_n_promotion 8?", iN, ZO, wu, cu, gu, ju, RO, iu, CO, PO, zu, pO, mm, em, Ta, dO, AT, FR, OO, xO, EO, yM, NO, aM, IO, MO];
      }
    }
    var xO = (0, u.QT)(a.proto3, ZA, "StreamUnifiedChatRequest.UnifiedMode", [[0, "UNSPECIFIED"], [1, "CHAT"], [2, "AGENT"], [3, "EDIT"], [4, "CUSTOM"], [5, "PLAN"], [6, "DEBUG"]], 1),
      EO = (0, u.QT)(a.proto3, ZA, "StreamUnifiedChatRequest.ThinkingLevel", [[0, "UNSPECIFIED"], [1, "MEDIUM"], [2, "HIGH"]], 1);
    class RO extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.redRanges = [], this.redRangesReversed = [], this.startHash = "", this.endHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", Aa];
      }
    }
    class CO extends tO {
      constructor(t) {
        super(), this.codeBlockInfo = [], this.finalFileValues = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits|1 code_block_info #0*|2 final_file_values #1*|3 edits_belong_to_composer_generation_uuid 9?", UO, AO];
      }
    }
    class UO extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits.CodeBlockInfo|1 relative_workspace_path 9|2 content_before 9?|3 content_after 9?|4 generation_uuid 9?|5 version 5?"];
      }
    }
    class AO extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.RecentEdits.FileInfo|1 relative_workspace_path 9|2 content 9"];
      }
    }
    class OO extends tO {
      constructor(t) {
        super(), this.results = [], this.allFiles = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.CodeSearchResult|1 results #0*|2 all_files #1*", nm, Za];
      }
    }
    class NO extends tO {
      constructor(t) {
        super(), this.filePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.FullFileCmdKOptions|1 file_path 9"];
      }
    }
    class MO extends tO {
      constructor(t) {
        super(), this.content = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatRequest.CurrentPlan|1 content 9|2 name 9"];
      }
    }
    class $O extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.content = "", this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $O().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $O().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $O().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($O, t, r);
      }
      static $() {
        return ["ContextPiece|1 relative_workspace_path 9|2 content 9|3 score 2"];
      }
    }
    class DO extends tO {
      constructor(t) {
        super(), this.pieces = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DO, t, r);
      }
      static $() {
        return ["ContextPieceUpdate|1 pieces #0*", $O];
      }
    }
    class FO extends tO {
      constructor(t) {
        super(), this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponse|1 text 9|22 server_bubble_id 9?|2 debugging_only_chat_prompt 9?|3 debugging_only_token_count 5?|4 document_citation #0|5 filled_prompt 9?|6 is_big_file 8?|7 intermediate_text 9?|10 is_using_slow_request 8?|8 chunk_identity #1?|9 docs_reference #2?|11 web_citation #3?|33 ai_web_search_results #4?|12 status_updates #5?|13 tool_call #6?|36 tool_call_v2 #7?|14 should_break_ai_message 8?|15 partial_tool_call #8?|16 final_tool_result #9?|17 symbol_link #10?|19 file_link #11?|18 conversation_summary #12?|20 service_status_update #13?|21 viewable_git_context #14?|23 context_piece_update #15?|24 used_code #16?|25 thinking #17?|37 thinking_style #18?|26 stop_using_dsv3_agentic_model 8?|27 usage_uuid 9?|28 conversation_summary_starter #19?|29 subagent_return #20?|30 context_window_status #21?|31 image_description #22?|32 parallel_tool_calls_complete 8?|34 stars_feedback_request #23?|35 model_provider_request_json 9?", hO, GO, yO, gO, JO, BO, tx, rx, ZT, zO, QO, YO, dO, WO, sN, DO, LO, qN, aN, HO, oM, jO, KO, VO];
      }
    }
    class LO extends tO {
      constructor(t) {
        super(), this.codeResults = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponse.UsedCode|1 code_results #0*", nm];
      }
    }
    class GO extends tO {
      constructor(t) {
        super(), this.fileName = "", this.startLine = 0, this.endLine = 0, this.text = "", this.chunkType = rO.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponse.ChunkIdentity|1 file_name 9|2 start_line 5|3 end_line 5|4 text 9|5 chunk_type #0", rO];
      }
    }
    class zO extends tO {
      constructor(t) {
        super(), this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponse.FinalToolResult|1 tool_call_id 9|2 result #0", HT];
      }
    }
    class KO extends tO {
      constructor(t) {
        super(), this.description = "", this.imageUuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KO, t, r);
      }
      static $() {
        return ["StreamUnifiedChatResponse.ImageDescription|1 description 9|2 image_uuid 9"];
      }
    }
    class jO extends tO {
      constructor(t) {
        super(), this.percentageRemaining = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jO, t, r);
      }
      static $() {
        return ["ContextWindowStatus|1 percentage_remaining 5|2 tokens_used 5?|3 token_limit 5?|4 percentage_remaining_float 2?"];
      }
    }
    class VO extends tO {
      constructor(t) {
        super(), this.bubbleId = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VO, t, r);
      }
      static $() {
        return ["StarsFeedbackRequest|1 bubble_id 9|2 message 9"];
      }
    }
    class HO extends tO {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HO, t, r);
      }
      static $() {
        return ["ConversationSummaryStarter|1 message 9"];
      }
    }
    class WO extends tO {
      constructor(t) {
        super(), this.message = "", this.codicon = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WO, t, r);
      }
      static $() {
        return ["ServiceStatusUpdate|1 message 9|2 codicon 9|3 allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown 8?|4 action_to_run_on_status_update 9?"];
      }
    }
    class QO extends tO {
      constructor(t) {
        super(), this.symbolName = "", this.symbolSearchString = "", this.relativeWorkspacePath = "", this.roughLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QO, t, r);
      }
      static $() {
        return ["SymbolLink|1 symbol_name 9|2 symbol_search_string 9|3 relative_workspace_path 9|4 rough_line_number 5"];
      }
    }
    class YO extends tO {
      constructor(t) {
        super(), this.displayName = "", this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YO, t, r);
      }
      static $() {
        return ["FileLink|1 display_name 9|2 relative_workspace_path 9"];
      }
    }
    class XO extends tO {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.redRanges = [], this.redRangesReversed = [], this.startHash = "", this.endHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XO, t, r);
      }
      static $() {
        return ["RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", Aa];
      }
    }
    class ZO extends tO {
      constructor(t) {
        super(), this.bubbleId = "", this.type = oN.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZO().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZO().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZO().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZO, t, r);
      }
      static $() {
        return ["ConversationMessageHeader|1 bubble_id 9|2 server_bubble_id 9?|3 type #0", oN];
      }
    }
    class tN extends tO {
      constructor(t) {
        super(), this.fileDetails = "", this.fileName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tN, t, r);
      }
      static $() {
        return ["DiffFile|1 file_details 9|2 file_name 9"];
      }
    }
    class rN extends tO {
      constructor(t) {
        super(), this.description = "", this.message = "", this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rN, t, r);
      }
      static $() {
        return ["ViewableCommitProps|1 description 9|2 message 9|3 files #0*", tN];
      }
    }
    class eN extends tO {
      constructor(t) {
        super(), this.title = "", this.body = "", this.files = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eN, t, r);
      }
      static $() {
        return ["ViewablePRProps|1 title 9|2 body 9|3 files #0*", tN];
      }
    }
    class nN extends tO {
      constructor(t) {
        super(), this.files = [], this.diffPreface = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nN, t, r);
      }
      static $() {
        return ["ViewableDiffProps|1 files #0*|2 diff_preface 9", tN];
      }
    }
    class sN extends tO {
      constructor(t) {
        super(), this.diffData = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sN, t, r);
      }
      static $() {
        return ["ViewableGitContext|1 commit_data #0?|2 pull_request_data #1?|3 diff_data #2*", rN, eN, nN];
      }
    }
    class iN extends tO {
      constructor(t) {
        super(), this.text = "", this.type = oN.UNSPECIFIED, this.attachedCodeChunks = [], this.codebaseContextChunks = [], this.commits = [], this.pullRequests = [], this.gitDiffs = [], this.assistantSuggestedDiffs = [], this.interpreterResults = [], this.images = [], this.attachedFolders = [], this.approximateLintErrors = [], this.bubbleId = "", this.attachedFoldersNew = [], this.lints = [], this.userResponsesToSuggestedCodeBlocks = [], this.relevantFiles = [], this.toolResults = [], this.notepads = [], this.capabilities = [], this.editTrailContexts = [], this.suggestedCodeBlocks = [], this.diffsForCompressingFiles = [], this.multiFileLinterErrors = [], this.diffHistories = [], this.recentlyViewedFiles = [], this.recentLocationsHistory = [], this.isAgentic = !1, this.fileDiffTrajectories = [], this.existedSubsequentTerminalCommand = !1, this.existedPreviousTerminalCommand = !1, this.docsReferences = [], this.webReferences = [], this.aiWebSearchResults = [], this.attachedFoldersListDirResults = [], this.humanChanges = [], this.attachedHumanChanges = !1, this.summarizedComposers = [], this.cursorRules = [], this.contextPieces = [], this.allThinkingBlocks = [], this.diffsSinceLastApply = [], this.deletedFiles = [], this.supportedTools = [], this.consoleLogs = [], this.knowledgeItems = [], this.uiElementPicked = [], this.documentationSelections = [], this.externalLinks = [], this.projectLayouts = [], this.capabilityContexts = [], this.todos = [], this.requestId = "", this.createdAt = "", this.mcpDescriptors = [], this.workspaceUris = [], this.cursorCommands = [], this.cursorCommandsExplicitlySet = !1, this.pastChats = [], this.pastChatsExplicitlySet = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iN().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iN().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iN().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iN, t, r);
      }
      static $() {
        return ["ConversationMessage|1 text 9|2 type #0|3 attached_code_chunks #1*|4 codebase_context_chunks #2*|5 commits #3*|6 pull_requests #4*|7 git_diffs #5*|8 assistant_suggested_diffs #6*|9 interpreter_results #7*|10 images #8*|11 attached_folders 9*|12 approximate_lint_errors #9*|13 bubble_id 9|32 server_bubble_id 9?|14 attached_folders_new #10*|15 lints #11*|16 user_responses_to_suggested_code_blocks #12*|17 relevant_files 9*|18 tool_results #13*|19 notepads #14*|20 is_capability_iteration 8?|21 capabilities #15*|22 edit_trail_contexts #16*|23 suggested_code_blocks #17*|24 diffs_for_compressing_files #18*|25 multi_file_linter_errors #19*|26 diff_histories #20*|27 recently_viewed_files #1*|28 recent_locations_history #21*|29 is_agentic 8|30 file_diff_trajectories #22*|31 conversation_summary #23?|33 existed_subsequent_terminal_command 8|34 existed_previous_terminal_command 8|35 docs_references #24*|36 web_references #25*|75 ai_web_search_results #26*|37 git_context #27?|38 attached_folders_list_dir_results #28*|39 cached_conversation_summary #23?|40 human_changes #29*|41 attached_human_changes 8|42 summarized_composers #30*|43 cursor_rules #31*|44 context_pieces #32*|45 thinking #33?|46 all_thinking_blocks #33*|85 thinking_style #34?|47 unified_mode #35?|98 agent_mode #36?|48 diffs_since_last_apply #37*|49 deleted_files #38*|50 usage_uuid 9?|51 supported_tools #39*|52 current_file_location_data #40?|53 edit_tool_supports_search_and_replace 8?|54 last_terminal_cwd 9?|55 user_explicitly_asked_to_generate_cursor_rules 8?|56 console_logs #41*|57 rich_text 9?|58 knowledge_items #42*|59 ui_element_picked #43*|60 user_explicitly_asked_to_add_to_knowledge_base 8?|61 documentation_selections #44*|62 external_links #45*|63 use_web 8?|64 project_layouts #46*|65 thinking_duration_ms 5?|88 step_duration_ms 5?|66 subagent_return #47?|67 is_simple_looping_message 8?|68 capability_contexts #48*|69 checkpoint_commit_hash 9?|70 git_status_raw 9?|71 todos #49*|72 is_review_edits_followup 8?|74 request_id 9|73 ide_editors_state #50?|76 context_window_status #51?|77 is_plan_execution 8?|78 created_at 9|79 model_info #52|80 is_quick_search_query 8?|81 plan_update #53?|82 is_simulated_msg 8?|95 simulated_msg_reason #54?|97 simulated_message_metadata #55?|83 mcp_descriptors #56*|84 workspace_project_dir 9?|87 workspace_uris 9*|86 debug_mode_config #57?|89 text_blob_id 12?|90 rich_text_blob_id 12?|91 cursor_commands #58*|92 cursor_commands_explicitly_set 8|93 past_chats #59*|94 past_chats_explicitly_set 8|96 triggering_user_info #60?|99 turn_steer 8?|100 sent_by_agent_id 9?|101 sent_by_voice_call 8?|102 sender #61?|103 reply_to 9?", oN, uN, Wa, DN, FN, Oa, MN, NN, Lu, yN, AN, wN, GN, fN, pN, JA, _N, LN, XO, _u, WN, JN, PO, dO, yO, _O, wO, sN, qx, BN, hN, yu, $O, qN, aN, xO, FB, bN, vN, AT, UN, ec, kN, nc, PN, ju, yM, oM, DA, rU, IN, jO, du, xN, VB, EN, RN, yS, eB, sB, bq, vb];
      }
    }
    var oN = (0, u.QT)(a.proto3, ZA, "ConversationMessage.MessageType", [[0, "UNSPECIFIED"], [1, "HUMAN"], [2, "AI"]], 1),
      aN = (0, u.QT)(a.proto3, ZA, "ConversationMessage.ThinkingStyle", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CODEX"], [3, "GPT5"]], 1);