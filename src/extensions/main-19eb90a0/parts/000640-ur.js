class ur extends v {
        constructor(e) {
          super(), this.symbols = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ur().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ur().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ur().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ur, e, t);
        }
        static $() {
          return ["GetSymbolsResult|1 symbols #0*", s.Az];
        }
      }
      class dr extends v {
        constructor(e) {
          super(), this.parsingFailed = !1, this.executableCommands = [], this.hasRedirects = !1, this.hasCommandSubstitution = !1, this.redirects = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dr, e, t);
        }
        static $() {
          return ["ShellCommandParsingResult|1 parsing_failed 8|2 executable_commands #0*|3 has_redirects 8|4 has_command_substitution 8|5 all_redirects_are_dev_null 8?|6 redirects #1*", mr, hr];
        }
      }
      class pr extends v {
        constructor(e) {
          super(), this.type = "", this.value = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pr, e, t);
        }
        static $() {
          return ["ShellCommandParsingResult.ExecutableCommandArg|1 type 9|2 value 9"];
        }
      }
      class mr extends v {
        constructor(e) {
          super(), this.name = "", this.args = [], this.fullText = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mr, e, t);
        }
        static $() {
          return ["ShellCommandParsingResult.ExecutableCommand|1 name 9|2 args #0*|3 full_text 9", pr];
        }
      }
      class hr extends v {
        constructor(e) {
          super(), this.operator = "", this.destinationFds = [], this.targetNodeType = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hr, e, t);
        }
        static $() {
          return ["ShellCommandParsingResult.Redirect|1 operator 9|2 destination_fds 13*|3 target_node_type 9|4 target_text 9?"];
        }
      }
      class fr extends v {
        constructor(e) {
          super(), this.command = "", this.isBackground = !1, this.requireUserApproval = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fr, e, t);
        }
        static $() {
          return ["RunTerminalCommandV2Params|1 command 9|2 cwd 9?|3 new_session 8?|4 options #0?|5 is_background 8|6 require_user_approval 8|7 parsing_result #1?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #2?|10 file_output_threshold_bytes 3?|11 command_description 9?|12 classifier_result #3?", gr, dr, d.Mw, p.E4];
        }
      }
      class gr extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gr, e, t);
        }
        static $() {
          return ["RunTerminalCommandV2Params.ExecutionOptions|1 timeout 5?|2 skip_ai_check 8?|3 command_run_timeout_ms 5?|4 command_change_check_interval_ms 5?|5 ai_finish_check_max_attempts 5?|6 ai_finish_check_interval_ms 5?|7 delayer_interval_ms 5?|8 ai_check_for_hangs 8?"];
        }
      }
      class yr extends v {
        constructor(e) {
          super(), this.filePath = "", this.sizeBytes = n.protoInt64.zero, this.lineCount = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(yr, e, t);
        }
        static $() {
          return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
        }
      }
      class wr extends v {
        constructor(e) {
          super(), this.output = "", this.exitCode = 0, this.poppedOutIntoBackground = !1, this.isRunningInBackground = !1, this.notInterrupted = !1, this.resultingWorkingDirectory = "", this.didUserChange = !1, this.endedReason = S.UNSPECIFIED, this.outputRaw = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(wr, e, t);
        }
        static $() {
          return ["RunTerminalCommandV2Result|1 output 9|2 exit_code 5|3 rejected 8?|4 popped_out_into_background 8|5 is_running_in_background 8|6 not_interrupted 8|7 resulting_working_directory 9|8 did_user_change 8|9 ended_reason #0|10 exit_code_v2 5?|11 updated_command 9?|12 output_raw 9|13 human_review_v2 #1?|14 effective_sandbox_policy #2?|15 terminal_instance_id 5?|16 output_location #3?|17 terminal_instance_path 9?|18 background_shell_id 13?", S, te, d.Mw, yr];
        }
      }
      class vr extends v {
        constructor(e) {
          super(), this.command = "", this.isBackground = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(vr, e, t);
        }
        static $() {
          return ["RunTerminalCommandV2Stream|1 command 9|2 is_background 8|7 parsing_result #0?|8 idle_timeout_seconds 5?|9 requested_sandbox_policy #1?", dr, d.Mw];
        }
      }
      class _r extends v {
        constructor(e) {
          super(), this.ruleNames = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(_r, e, t);
        }
        static $() {
          return ["FetchRulesStream|1 rule_names 9*"];
        }
      }
      class br extends v {
        constructor(e) {
          super(), this.searchTerm = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(br, e, t);
        }
        static $() {
          return ["WebSearchParams|1 search_term 9"];
        }
      }
      class Sr extends v {
        constructor(e) {
          super(), this.references = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Sr, e, t);
        }
        static $() {
          return ["WebSearchResult|1 references #0*|2 is_final 8?|3 rejected 8?", kr];
        }
      }
      class kr extends v {
        constructor(e) {
          super(), this.title = "", this.url = "", this.chunk = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(kr, e, t);
        }
        static $() {
          return ["WebSearchResult.WebReference|1 title 9|2 url 9|3 chunk 9"];
        }
      }
      class Ir extends v {
        constructor(e) {
          super(), this.searchTerm = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Ir, e, t);
        }
        static $() {
          return ["WebSearchStream|1 search_term 9"];
        }
      }
      class xr extends v {
        constructor(e) {
          super(), this.tools = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(xr, e, t);
        }
        static $() {
          return ["MCPParams|1 tools #0*|2 file_output_threshold_bytes 3?", Er];
        }
      }
      class Er extends v {
        constructor(e) {
          super(), this.name = "", this.description = "", this.parameters = "", this.serverName = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Er, e, t);
        }
        static $() {
          return ["MCPParams.Tool|1 name 9|2 description 9|3 parameters 9|4 server_name 9|5 transcript_display #0?", Cr];
        }
      }
      class Cr extends v {
        constructor(e) {
          super(), this.loading = "", this.success = "", this.error = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Cr, e, t);
        }
        static $() {
          return ["MCPParams.TranscriptDisplay|1 loading 9|2 success 9|3 error 9"];
        }
      }
      class Tr extends v {
        constructor(e) {
          super(), this.selectedTool = "", this.result = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Tr, e, t);
        }
        static $() {
          return ["MCPResult|1 selected_tool 9|2 result 9"];
        }
      }
      class Pr extends v {
        constructor(e) {
          super(), this.tools = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Pr, e, t);
        }
        static $() {
          return ["MCPStream|1 tools #0*", Er];
        }
      }
      class Ar extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Ar, e, t);
        }
        static $() {
          return ["ListMcpResourcesParams|1 server 9?"];
        }
      }
      class Jr extends v {
        constructor(e) {
          super(), this.resources = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Jr, e, t);
        }
        static $() {
          return ["ListMcpResourcesResult|1 resources #0*", Rr];
        }
      }
      class Rr extends v {
        constructor(e) {
          super(), this.uri = "", this.server = "", this.annotations = {}, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Rr, e, t);
        }
        static $() {
          return ["ListMcpResourcesResult.MCPResource|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 server 9|6 annotations 9,9"];
        }
      }
      class Br extends v {
        constructor(e) {
          super(), this.server = "", this.uri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Br().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Br().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Br().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Br, e, t);
        }
        static $() {
          return ["ReadMcpResourceParams|1 server 9|2 uri 9|3 download_path 9?"];
        }
      }
      class Mr extends v {
        constructor(e) {
          super(), this.uri = "", this.content = {
            case: void 0
          }, this.annotations = {}, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Mr, e, t);
        }
        static $() {
          return ["ReadMcpResourceResult|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 text 9 content|6 blob 12 content|7 annotations 9,9"];
        }
      }
      class qr extends v {
        constructor(e) {
          super(), this.server = "", this.toolName = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(qr, e, t);
        }
        static $() {
          return ["CallMcpToolParams|1 server 9|2 tool_name 9|3 tool_args #0", n.Struct];
        }
      }
      class Or extends v {
        constructor(e) {
          super(), this.server = "", this.toolName = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Or, e, t);
        }
        static $() {
          return ["CallMcpToolResult|1 server 9|2 tool_name 9|3 result #0", n.Struct];
        }
      }
      class Dr extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Dr, e, t);
        }
        static $() {
          return ["GetMcpToolsParams|1 server 9?|2 tool_name 9?|3 pattern 9?"];
        }
      }
      class Nr extends v {
        constructor(e) {
          super(), this.content = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Nr, e, t);
        }
        static $() {
          return ["GetMcpToolsResult|1 content 9|2 output_file_path 9?"];
        }
      }
      class Ur extends v {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Ur, e, t);
        }
        static $() {
          return ["SearchSymbolsParams|1 query 9"];
        }
      }
      class Fr extends v {
        constructor(e) {
          super(), this.matches = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Fr, e, t);
        }
        static $() {
          return ["SearchSymbolsResult|1 matches #0*|2 rejected 8?", $r];
        }
      }
      class $r extends v {
        constructor(e) {
          super(), this.name = "", this.uri = "", this.secondaryText = "", this.labelMatches = [], this.descriptionMatches = [], this.score = 0, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals($r, e, t);
        }
        static $() {
          return ["SearchSymbolsResult.SymbolMatch|1 name 9|2 uri 9|3 range #0|4 secondary_text 9|5 label_matches #1*|6 description_matches #1*|7 score 1", bt, St];
        }
      }
      class Lr extends v {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Lr, e, t);
        }
        static $() {
          return ["SearchSymbolsStream|1 query 9"];
        }
      }
      class jr extends v {
        constructor(e) {
          super(), this.proposedFollowup = "", this.bcId = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(jr, e, t);
        }
        static $() {
          return ["BackgroundComposerFollowupParams|1 proposed_followup 9|2 bc_id 9"];
        }
      }
      class Gr extends v {
        constructor(e) {
          super(), this.proposedFollowup = "", this.isSent = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Gr, e, t);
        }
        static $() {
          return ["BackgroundComposerFollowupResult|1 proposed_followup 9|2 is_sent 8"];
        }
      }
      class zr extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(zr, e, t);
        }
        static $() {
          return ["BackgroundComposerFollowupStream"];
        }
      }
      class Hr extends v {
        constructor(e) {
          super(), this.knowledgeToStore = "", this.title = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Hr, e, t);
        }
        static $() {
          return ["KnowledgeBaseParams|1 knowledge_to_store 9|2 title 9|3 existing_knowledge_id 9?|4 action 9?"];
        }
      }
      class Wr extends v {
        constructor(e) {
          super(), this.success = !1, this.confirmationMessage = "", this.id = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Wr, e, t);
        }
        static $() {
          return ["KnowledgeBaseResult|1 success 8|2 confirmation_message 9|3 id 9"];
        }
      }
      class Kr extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Kr, e, t);
        }
        static $() {
          return ["KnowledgeBaseStream"];
        }
      }
      class Vr extends v {
        constructor(e) {
          super(), this.pullNumberOrCommitHash = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Vr, e, t);
        }
        static $() {
          return ["FetchPullRequestParams|1 pull_number_or_commit_hash 9|2 repo 9?|3 is_github 8?"];
        }
      }
      class Yr extends v {
        constructor(e) {
          super(), this.content = "", this.prNumber = 0, this.title = "", this.body = "", this.author = "", this.date = "", this.diff = "", this.comments = [], this.labels = [], this.assignees = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Yr, e, t);
        }
        static $() {
          return ["FetchPullRequestResult|1 content 9|2 pr_number 13|3 title 9|4 body 9|5 author 9|6 date 9|7 diff 9|8 sha 9?|9 external_link 9?|10 url 9?|11 comments #0*|12 labels 9*|13 assignees 9*|14 is_issue 8?|15 state 9?|16 prompt_connect_github 8?", Zr];
        }
      }
      class Zr extends v {
        constructor(e) {
          super(), this.id = 0, this.body = "", this.createdAt = "", this.updatedAt = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Zr, e, t);
        }
        static $() {
          return ["IssueComment|1 id 13|2 body 9|3 author 9?|4 created_at 9|5 updated_at 9|6 author_association 9?"];
        }
      }
      class Qr extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Qr, e, t);
        }
        static $() {
          return ["FetchPullRequestStream"];
        }
      }
      class Xr extends v {
        constructor(e) {
          super(), this.sha = "", this.score = 0, this.changedFiles = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Xr, e, t);
        }
        static $() {
          return ["PullRequestReference|1 sha 9|2 score 2|3 title 9?|4 summary 9?|5 pr_number 13?|6 author 9?|7 date 9?|8 changed_files 9*"];
        }
      }
      class en extends v {
        constructor(e) {
          super(), this.query = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(en, e, t);
        }
        static $() {
          return ["DeepSearchParams|1 query 9"];
        }
      }
      class tn extends v {
        constructor(e) {
          super(), this.success = !1, this.result = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(tn, e, t);
        }
        static $() {
          return ["DeepSearchResult|1 success 8|2 result 9"];
        }
      }
      class rn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(rn, e, t);
        }
        static $() {
          return ["DeepSearchStream"];
        }
      }
      class nn extends v {
        constructor(e) {
          super(), this.content = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(nn, e, t);
        }
        static $() {
          return ["CreateDiagramParams|1 content 9"];
        }
      }
      class sn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(sn, e, t);
        }
        static $() {
          return ["CreateDiagramResult|1 error 9?"];
        }
      }
      class on extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new on().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new on().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new on().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(on, e, t);
        }
        static $() {
          return ["CreateDiagramStream"];
        }
      }
      class an extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new an().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new an().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new an().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(an, e, t);
        }
        static $() {
          return ["FixLintsParams"];
        }
      }
      class cn extends v {
        constructor(e) {
          super(), this.fileResults = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cn, e, t);
        }
        static $() {
          return ["FixLintsResult|1 file_results #0*", ln];
        }
      }
      class ln extends v {
        constructor(e) {
          super(), this.filePath = "", this.isApplied = !1, this.applyFailed = !1, this.linterErrors = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ln, e, t);
        }
        static $() {
          return ["FixLintsResult.FileResult|1 file_path 9|2 diff #0|3 is_applied 8|4 apply_failed 8|5 error 9?|6 linter_errors #1*", K, s.bO];
        }
      }
      class un extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(un, e, t);
        }
        static $() {
          return ["FixLintsStream"];
        }
      }
      class dn extends v {
        constructor(e) {
          super(), this.path = "", this.paths = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(dn, e, t);
        }
        static $() {
          return ["ReadLintsParams|1 path 9|2 paths 9*"];
        }
      }
      class pn extends v {
        constructor(e) {
          super(), this.path = "", this.linterErrors = [], this.linterErrorsByFile = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(pn, e, t);
        }
        static $() {
          return ["ReadLintsResult|1 path 9|2 linter_errors #0*|3 linter_errors_by_file #1*", s.bO, s.wZ];
        }
      }