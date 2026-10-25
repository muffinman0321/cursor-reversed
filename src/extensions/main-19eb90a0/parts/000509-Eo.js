class Eo extends H {
        constructor(e) {
          super(), this.specificRules = !1, this.compileErrors = !1, this.changeBehavior = !1, this.matchCode = !1, this.relevance = !1, this.userAwareness = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Eo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Eo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Eo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Eo, e, t);
        }
        static $() {
          return ["StreamAiLintBugRequest.DiscriminatorOptions|1 specific_rules 8|2 compile_errors 8|3 change_behavior 8|4 match_code 8|5 relevance 8|6 user_awareness 8"];
        }
      }
      class Co extends H {
        constructor(e) {
          super(), this.response = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Co().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Co().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Co().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Co, e, t);
        }
        static $() {
          return ["StreamAiLintBugResponse|1 bug #0 response|2 background_task_uuid 9 response", C];
        }
      }
      class To extends H {
        constructor(e) {
          super(), this.uuid = "", this.userAction = "", this.debugMode = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new To().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new To().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new To().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(To, e, t);
        }
        static $() {
          return ["LogUserLintReplyRequest|1 uuid 9|2 user_action 9|3 debug_mode 8"];
        }
      }
      class Po extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Po().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Po().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Po().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Po, e, t);
        }
        static $() {
          return ["LogUserLintReplyResponse"];
        }
      }
      class Ao extends H {
        constructor(e) {
          super(), this.userFeedback = Jo.UNSPECIFIED, this.userFeedbackDetails = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ao().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ao().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ao().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ao, e, t);
        }
        static $() {
          return ["LogLinterExplicitUserFeedbackRequest|1 bug #0|3 user_feedback #1|4 user_feedback_details 9", C, Jo];
        }
      }
      var Jo = (0, v.QT)(n.proto3, z, "LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [[0, "UNSPECIFIED"], [1, "CORRECT"], [2, "INCORRECT"], [3, "OTHER"]], 1);
      class Ro extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ro().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ro().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ro().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ro, e, t);
        }
        static $() {
          return ["LogLinterExplicitUserFeedbackResponse"];
        }
      }
      class Bo extends H {
        constructor(e) {
          super(), this.currentRules = "", this.dismissedBug = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bo, e, t);
        }
        static $() {
          return ["StreamNewRuleRequest|1 current_rules 9|2 dismissed_bug 9"];
        }
      }
      class Mo extends H {
        constructor(e) {
          super(), this.id = "", this.role = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mo, e, t);
        }
        static $() {
          return ["CursorHelpConversationMessage|1 id 9|2 role 9|3 content 9"];
        }
      }
      class qo extends H {
        constructor(e) {
          super(), this.messages = [], this.userOs = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qo, e, t);
        }
        static $() {
          return ["StreamAiCursorHelpRequest|1 messages #0*|2 user_os 9|3 model_details #1", Mo, i.Gm];
        }
      }
      class Oo extends H {
        constructor(e) {
          super(), this.text = "", this.actions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oo, e, t);
        }
        static $() {
          return ["StreamAiCursorHelpResponse|1 text 9|2 actions 9*"];
        }
      }
      class Do extends H {
        constructor(e) {
          super(), this.currentCommand = "", this.commandHistory = [], this.fileDiffHistories = [], this.commitHistory = [], this.pastResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Do().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Do().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Do().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Do, e, t);
        }
        static $() {
          return ["StreamTerminalAutocompleteRequest|1 current_command 9|2 command_history 9*|3 model_name 9?|4 file_diff_histories #0*|5 git_diff 9?|6 commit_history 9*|7 past_results 9*", l.lIu];
        }
      }
      class No extends H {
        constructor(e) {
          super(), this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new No().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new No().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new No().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(No, e, t);
        }
        static $() {
          return ["PseudocodeTarget|1 range #0|2 content 9", i._u];
        }
      }
      class Uo extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uo, e, t);
        }
        static $() {
          return ["StreamPseudocodeGeneratorRequest|1 current_file #0|2 target #1", i.qW, No];
        }
      }
      class Fo extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fo, e, t);
        }
        static $() {
          return ["StreamPseudocodeGeneratorResponse|1 text 9"];
        }
      }
      class $o extends H {
        constructor(e) {
          super(), this.pseudocode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $o().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $o().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $o().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($o, e, t);
        }
        static $() {
          return ["StreamPseudocodeMapperRequest|2 target #0|1 pseudocode 9", No];
        }
      }
      class Lo extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Lo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Lo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Lo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Lo, e, t);
        }
        static $() {
          return ["StreamPseudocodeMapperResponse|1 text 9"];
        }
      }
      class jo extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jo, e, t);
        }
        static $() {
          return ["StreamTerminalAutocompleteResponse|1 text 9|2 done_stream 8?"];
        }
      }
      class Go extends H {
        constructor(e) {
          super(), this.callStack = [], this.history = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Go().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Go().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Go().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Go, e, t);
        }
        static $() {
          return ["DebugInfo|1 breakpoint #0|2 call_stack #1*|3 history #2*", Ko, Wo, i.NG];
        }
      }
      class zo extends H {
        constructor(e) {
          super(), this.name = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zo, e, t);
        }
        static $() {
          return ["DebugInfo.Variable|1 name 9|2 value 9|3 type 9?"];
        }
      }
      class Ho extends H {
        constructor(e) {
          super(), this.name = "", this.variables = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ho().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ho().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ho().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ho, e, t);
        }
        static $() {
          return ["DebugInfo.Scope|1 name 9|2 variables #0*", zo];
        }
      }
      class Wo extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.functionName = "", this.scopes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wo, e, t);
        }
        static $() {
          return ["DebugInfo.CallStackFrame|1 relative_workspace_path 9|2 line_number 5|3 function_name 9|4 scopes #0*", Ho];
        }
      }
      class Ko extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.lineNumber = 0, this.linesBeforeBreakpoint = [], this.linesAfterBreakpoint = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ko().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ko().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ko().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ko, e, t);
        }
        static $() {
          return ["DebugInfo.Breakpoint|1 relative_workspace_path 9|2 line_number 5|3 lines_before_breakpoint 9*|4 lines_after_breakpoint 9*|5 exception_info 9?"];
        }
      }
      class Vo extends H {
        constructor(e) {
          super(), this.conversation = [], this.repositories = [], this.codeBlocks = [], this.documentationIdentifiers = [], this.requestId = "", this.conversationId = "", this.quotes = [], this.externalLinks = [], this.commitNotes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vo, e, t);
        }
        static $() {
          return ["GetChatRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 code_blocks #4*|7 model_details #5|8 documentation_identifiers 9*|9 request_id 9|10 linter_errors #6|11 summary 9?|12 summary_up_until_index 5?|13 allow_long_file_scan 8?|14 is_bash 8?|15 conversation_id 9|16 can_handle_filenames_after_language_ids 8?|17 use_web 9?|18 quotes #7*|19 debug_info #8?|20 workspace_id 9?|21 external_links #9*|23 commit_notes #10*|22 long_context_mode 8?|24 is_eval 8?|26 desired_max_tokens 5?|25 context_ast #11|27 is_composer 8?|28 runnable_code_blocks 8?|29 should_cache 8?|30 allow_model_fallbacks 8?|31 number_of_times_shown_fallback_model_warning 5?", i.qW, s.hS, h.bn, i.Y1, i.NG, i.Gm, i.wZ, i.Xr, Go, i.sr, i.Q9, J];
        }
      }
      class Yo extends H {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yo, e, t);
        }
        static $() {
          return ["PotentialLocsInitialQueriesRequest|1 query 9"];
        }
      }
      class Zo extends H {
        constructor(e) {
          super(), this.hydeQuery = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zo, e, t);
        }
        static $() {
          return ["PotentialLocsInitialQueriesResponse|1 hyde_query 9"];
        }
      }
      class Qo extends H {
        constructor(e) {
          super(), this.file = "", this.ranges = [], this.query = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qo, e, t);
        }
        static $() {
          return ["PotentialLocsUnderneathRequest|1 file 9|2 ranges #0*|3 query 9", i.l2];
        }
      }
      class Xo extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xo().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xo().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xo().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xo, e, t);
        }
        static $() {
          return ["PotentialLocsUnderneathResponse|1 text 9"];
        }
      }
      class ei extends H {
        constructor(e) {
          super(), this.text = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ei().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ei().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ei().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ei, e, t);
        }
        static $() {
          return ["PotentialLocsRequest|1 text 9"];
        }
      }
      class ti extends H {
        constructor(e) {
          super(), this.potentialLoc = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ti().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ti().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ti().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ti, e, t);
        }
        static $() {
          return ["PotentialLocsResponse|1 potential_loc 9"];
        }
      }
      class ri extends H {
        constructor(e) {
          super(), this.conversation = [], this.documentationIdentifiers = [], this.externalLinks = [], this.diffsForCompressingFiles = [], this.multiFileLinterErrors = [], this.fileDiffHistories = [], this.additionalRankedContext = [], this.quotes = [], this.conversationId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ri().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ri().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ri().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ri, e, t);
        }
        static $() {
          return ["GetComposerChatRequest|1 conversation #0*|2 allow_long_file_scan 8?|3 explicit_context #1|4 can_handle_filenames_after_language_ids 8?|5 model_details #2|6 linter_errors #3|7 documentation_identifiers 9*|8 use_web 9?|9 external_links #4*|10 project_context #0?|11 diffs_for_compressing_files #5*|12 compress_edits 8?|13 should_cache 8?|14 multi_file_linter_errors #3*|15 current_file #6|16 recent_edits #7?|17 use_reference_composer_diff_prompt 8?|18 file_diff_histories #8*|19 use_new_compression_scheme 8?|20 additional_ranked_context #9*|21 quotes #10*|22 willing_to_pay_extra_for_speed 8?|23 conversation_id 9|24 use_unified_chat_prompt 8?|25 use_full_inputs_context 8?|26 is_resume 8?|27 context_bank_session_id 9?|28 context_bank_version 5?|31 context_bank_encryption_key 12?|29 uses_codebase_results #11", s.hS, i.Y1, i.Gm, i.wZ, i.ot, ni, i.qW, si, s.yf, s.jp, i.Xr, wn];
        }
      }
      class ni extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.redRanges = [], this.redRangesReversed = [], this.startHash = "", this.endHash = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ni().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ni().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ni().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ni, e, t);
        }
        static $() {
          return ["GetComposerChatRequest.RedDiff|1 relative_workspace_path 9|2 red_ranges #0*|3 red_ranges_reversed #0*|4 start_hash 9|5 end_hash 9", i.l2];
        }
      }
      class si extends H {
        constructor(e) {
          super(), this.codeBlockInfo = [], this.finalFileValues = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(si, e, t);
        }
        static $() {
          return ["GetComposerChatRequest.RecentEdits|1 code_block_info #0*|2 final_file_values #1*|3 edits_belong_to_composer_generation_uuid 9?", oi, ii];
        }
      }
      class oi extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oi, e, t);
        }
        static $() {
          return ["GetComposerChatRequest.RecentEdits.CodeBlockInfo|1 relative_workspace_path 9|2 content_before 9?|3 content_after 9?|4 generation_uuid 9?|5 version 5?"];
        }
      }
      class ii extends H {
        constructor(e) {
          super(), this.relativeWorkspacePath = "", this.content = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ii, e, t);
        }
        static $() {
          return ["GetComposerChatRequest.RecentEdits.FileInfo|1 relative_workspace_path 9|2 content 9"];
        }
      }
      class ai extends H {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ai().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ai().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ai().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ai, e, t);
        }
        static $() {
          return ["CheckUsageBasedPriceRequest|1 usage_event_details #0", N.kK];
        }
      }
      class ci extends H {
        constructor(e) {
          super(), this.markdownResponse = "", this.cents = 0, this.priceId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ci().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ci().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ci().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ci, e, t);
        }
        static $() {
          return ["CheckUsageBasedPriceResponse|1 markdown_response 9|2 cents 5|3 price_id 9"];
        }
      }
      class li extends H {
        constructor(e) {
          super(), this.origRequestId = "", this.usageUuid = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new li().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new li().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new li().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(li, e, t);
        }
        static $() {
          return ["CheckQueuePositionRequest|1 orig_request_id 9|2 model_details #0|3 usage_uuid 9", i.Gm];
        }
      }
      class ui extends H {
        constructor(e) {
          super(), this.position = 0, this.hitHardLimit = !1, this.couldEnableUsageBasedPricingToSkip = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ui().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ui().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ui().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ui, e, t);
        }
        static $() {
          return ["CheckQueuePositionResponse|1 position 5|2 seconds_left_to_wait 5?|7 new_queue_position 5?|3 hit_hard_limit 8|4 could_enable_usage_based_pricing_to_skip 8|5 usage_event_details #0|6 custom_link #1|8 model_for_slow_pool_nudge_data #2?", N.kK, di, pi];
        }
      }
      class di extends H {
        constructor(e) {
          super(), this.address = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new di().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new di().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new di().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(di, e, t);
        }
        static $() {
          return ["CheckQueuePositionResponse.CustomLink|1 address 9|2 message 9"];
        }
      }
      class pi extends H {
        constructor(e) {
          super(), this.model = "", this.message = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pi, e, t);
        }
        static $() {
          return ["CheckQueuePositionResponse.ModelForSlowPoolNudgeData|1 model 9|2 message 9"];
        }
      }
      class mi extends H {
        constructor(e) {
          super(), this.fileContent = "", this.languageId = "", this.commandId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mi, e, t);
        }
        static $() {
          return ["IsolatedTreesitterRequest|1 file_content 9|2 language_id 9|3 command_id 9"];
        }
      }
      class hi extends H {
        constructor(e) {
          super(), this.items = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hi, e, t);
        }
        static $() {
          return ["IsolatedTreesitterResponse|1 items #0*", gi];
        }
      }
      class fi extends H {
        constructor(e) {
          super(), this.row = 0, this.column = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fi, e, t);
        }
        static $() {
          return ["IsolatedTreesitterResponse.TreeSitterPosition|1 row 5|2 column 5"];
        }
      }
      class gi extends H {
        constructor(e) {
          super(), this.symbolName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gi, e, t);
        }
        static $() {
          return ["IsolatedTreesitterResponse.TreesitterSymbolNameItem|1 symbol_name 9|2 start_position #0?|3 end_position #0?", fi];
        }
      }
      class yi extends H {
        constructor(e) {
          super(), this.query = "", this.answerPlaceholder = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yi, e, t);
        }
        static $() {
          return ["GetSimplePromptRequest|1 query 9|2 answer_placeholder 9"];
        }
      }
      class wi extends H {
        constructor(e) {
          super(), this.result = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wi, e, t);
        }
        static $() {
          return ["GetSimplePromptResponse|1 result 9"];
        }
      }
      class vi extends H {
        constructor(e) {
          super(), this.candidates = [], this.lastUserMessage = "", this.lastAssistantMessage = "", this.recentlyUsedSkillIds = [], this.includeSkills = !1, this.includeText = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vi, e, t);
        }
        static $() {
          return ["SuggestQuickActionsRequest|1 candidates #0*|2 last_user_message 9|3 last_assistant_message 9|4 max_suggestions 5?|5 recently_used_skill_ids 9*|6 include_skills 8|7 include_text 8", _i];
        }
      }
      class _i extends H {
        constructor(e) {
          super(), this.id = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _i().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _i().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _i().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_i, e, t);
        }
        static $() {
          return ["QuickActionCandidate|1 id 9|2 description 9"];
        }
      }
      class bi extends H {
        constructor(e) {
          super(), this.suggestions = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bi, e, t);
        }
        static $() {
          return ["SuggestQuickActionsResponse|1 suggestions #0*", Si];
        }
      }
      class Si extends H {
        constructor(e) {
          super(), this.id = "", this.label = "", this.type = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Si().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Si().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Si().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Si, e, t);
        }
        static $() {
          return ["SuggestedQuickAction|1 id 9|2 label 9|3 type 9"];
        }
      }
      class ki extends H {
        constructor(e) {
          super(), this.query = "", this.modelName = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ki().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ki().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ki().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ki, e, t);
        }
        static $() {
          return ["GetPassthroughPromptRequest|1 query 9|2 model_name 9"];
        }
      }
      class Ii extends H {
        constructor(e) {
          super(), this.result = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ii().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ii().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ii().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ii, e, t);
        }
        static $() {
          return ["GetPassthroughPromptResponse|1 result 9"];
        }
      }
      class xi extends H {
        constructor(e) {
          super(), this.didFit = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xi().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xi().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xi().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xi, e, t);
        }
        static $() {
          return ["CheckLongFilesFitResponse|1 did_fit 8"];
        }
      }