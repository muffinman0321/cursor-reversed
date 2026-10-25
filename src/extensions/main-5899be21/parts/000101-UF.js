class UF extends i$ {
      constructor(t) {
        super(), this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UF, t, r);
      }
      static $() {
        return ["BrowserEvent.Navigation|1 url 9|2 title 9?"];
      }
    }
    class AF extends i$ {
      constructor(t) {
        super(), this.toolName = "", this.argsJson = "", this.source = OF.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AF, t, r);
      }
      static $() {
        return ["BrowserEvent.ToolAction|1 tool_name 9|2 args_json 9|3 success 8?|4 post_snapshot_yaml 9?|5 post_url 9?|6 post_title 9?|7 source #0", OF];
      }
    }
    var OF = (0, u.QT)(a.proto3, s$, "BrowserEvent.ToolAction.Source", [[0, "UNSPECIFIED"], [1, "MCP_TOOL"], [2, "MANUAL_USER"]], 1);
    class NF extends i$ {
      constructor(t) {
        super(), this.originateTimestamp = 0, this.receiveTimestamp = 0, this.transmitTimestamp = 0, this.destinationTimestamp = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NF, t, r);
      }
      static $() {
        return ["NtpEvent|1 originate_timestamp 1|2 receive_timestamp 1|3 transmit_timestamp 1|4 destination_timestamp 1"];
      }
    }
    class MF extends i$ {
      constructor(t) {
        super(), this.repoOwner = "", this.repoName = "", this.eventType = $F.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MF, t, r);
      }
      static $() {
        return ["RepoEvent|1 repo_owner 9|2 repo_name 9|3 event_type #0", $F];
      }
    }
    var $F = (0, u.QT)(a.proto3, s$, "RepoEvent.Type", [[0, "UNSPECIFIED"], [1, "SYNCED"], [2, "LOADING"], [3, "INDEXING_SETUP"], [4, "INDEXING_INIT_FROM_SIMILAR_CODEBASE"], [5, "PAUSED"], [6, "INDEXING"], [7, "ERROR"], [8, "NOT_AUTO_INDEXING"], [9, "NOT_INDEXED"]], 1);
    class DF extends i$ {
      constructor(t) {
        super(), this.operationType = FF.UNSPECIFIED, this.repositoryPath = "", this.operationSuccess = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DF, t, r);
      }
      static $() {
        return ["GitEvent|1 operation_type #0|2 repository_path 9|3 operation_success 8|4 branch_name 9?|5 error_message 9?|6 is_default_branch 8?|7 default_branch_name 9?|8 commit_hash 9?|9 previous_commit_hash 9?|10 remote_url 9?", FF];
      }
    }
    var FF = (0, u.QT)(a.proto3, s$, "GitEvent.OperationType", [[0, "UNSPECIFIED"], [1, "COMMIT"], [2, "CHECKOUT"], [3, "PULL"], [4, "FETCH"], [5, "MERGE"], [6, "REBASE"], [7, "STASH"], [8, "BRANCH"], [9, "TAG"]], 1);
    class LF extends i$ {
      constructor(t) {
        super(), this.eventType = GF.UNSPECIFIED, this.allWorktreePaths = [], this.worktreeComposerMappings = [], this.backgroundAgentComposerMappings = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LF, t, r);
      }
      static $() {
        return ["WorktreeEvent|1 event_type #0|2 model_name 9?|3 best_of_n_group_id 9?|4 all_worktree_paths 9*|5 applied_worktree_path 9?|6 worktree_composer_mappings #1*|7 background_agent_composer_mappings #2*|8 applied_composer_id 9?|9 viewed_composer_id 9?", GF, zF, KF];
      }
    }
    var GF = (0, u.QT)(a.proto3, s$, "WorktreeEvent.EventType", [[0, "UNSPECIFIED"], [1, "APPLY_TO_MAIN"], [2, "UNDO_APPLY"], [3, "VIEW_SUBCOMPOSER"]], 1);
    class zF extends i$ {
      constructor(t) {
        super(), this.worktreePath = "", this.composerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zF, t, r);
      }
      static $() {
        return ["WorktreeEvent.WorktreeComposerMapping|1 worktree_path 9|2 composer_id 9"];
      }
    }
    class KF extends i$ {
      constructor(t) {
        super(), this.bcId = "", this.composerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KF, t, r);
      }
      static $() {
        return ["WorktreeEvent.BackgroundAgentComposerMapping|1 bc_id 9|2 composer_id 9"];
      }
    }
    class jF extends i$ {
      constructor(t) {
        super(), this.composerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jF, t, r);
      }
      static $() {
        return ["ReviewChangesOpenedEvent|1 composer_id 9|2 best_of_n_group_id 9?"];
      }
    }
    class VF extends i$ {
      constructor(t) {
        super(), this.toolCallId = "", this.requestId = "", this.toolName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VF, t, r);
      }
      static $() {
        return ["ToolCallEvent|1 tool_call_id 9|2 request_id 9|3 tool_name 9"];
      }
    }
    class HF extends i$ {
      constructor(t) {
        super(), this.lineNumber = 0, this.column = 0, this.matchText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HF, t, r);
      }
      static $() {
        return ["SearchMatch|1 line_number 5|2 column 5|3 match_text 9"];
      }
    }
    class WF extends i$ {
      constructor(t) {
        super(), this.filePath = "", this.matchCount = 0, this.matches = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WF, t, r);
      }
      static $() {
        return ["SearchResultFile|1 file_path 9|2 match_count 5|3 matches #0*", HF];
      }
    }
    class QF extends i$ {
      constructor(t) {
        super(), this.query = "", this.resultCount = 0, this.fileCount = 0, this.isRegex = !1, this.isCaseSensitive = !1, this.isWholeWord = !1, this.durationMs = 0, this.results = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QF, t, r);
      }
      static $() {
        return ["SearchEvent|1 query 9|2 result_count 5|3 file_count 5|4 is_regex 8|5 is_case_sensitive 8|6 is_whole_word 8|7 files_to_include 9?|8 files_to_exclude 9?|9 duration_ms 5|10 results #0*", WF];
      }
    }
    const YF = "aiserver.v1.";
    class XF extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return YF;
      }
    }
    class ZF extends XF {
      constructor(t) {
        super(), this.item = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZF().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZF().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZF().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZF, t, r);
      }
      static $() {
        return ["PotentiallyCachedContextItem|1 context_item #0 item|2 context_item_hash 9 item", sL];
      }
    }
    class tL extends XF {
      constructor(t) {
        super(), this.contextItemStatuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tL, t, r);
      }
      static $() {
        return ["ContextStatusUpdate|1 context_item_statuses #0*", eL];
      }
    }
    class rL extends XF {
      constructor(t) {
        super(), this.missingContextItemHashes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rL, t, r);
      }
      static $() {
        return ["MissingContextItems|2 missing_context_item_hashes 9*"];
      }
    }
    class eL extends XF {
      constructor(t) {
        super(), this.contextItemHash = "", this.shownToTheModel = !1, this.score = 0, this.percentageOfAvailableSpace = 0, this.postGenerationEvaluation = nL.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eL, t, r);
      }
      static $() {
        return ["ContextItemStatus|1 context_item_hash 9|2 shown_to_the_model 8|3 score 2|4 percentage_of_available_space 2|5 post_generation_evaluation #0", nL];
      }
    }
    var nL = (0, u.QT)(a.proto3, YF, "ContextItemStatus.PostGenerationEvaluation", [[0, "UNSPECIFIED"], [1, "USEFUL"], [2, "USELESS"]], 1);
    class sL extends XF {
      constructor(t) {
        super(), this.item = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sL, t, r);
      }
      static $() {
        return ["ContextItem|1 intent #0|2 file_chunk #1 item|3 outline_chunk #2 item|4 cmd_k_selection #3 item|5 cmd_k_immediate_context #4 item|6 cmd_k_query #5 item|7 cmd_k_query_history #6 item|8 custom_instructions #7 item|9 go_to_definition_result #8 item|10 documentation_chunk #9 item|11 lints #10 item|12 chat_history #11 item|13 notebook_cell_output #12 item|14 terminal_history #13 item|15 terminal_cmd_k_query #14 item|16 terminal_cmd_k_query_history #15 item|17 sparse_file_chunk #16 item|18 lsp_subgraph_chunk #17 item|19 commit_note_chunk #18 item|20 file_diff_history #19 item|21 cmd_k_query_history_in_diff_session #20 item|22 project_rule #21 item", TL, iL, uL, cL, mL, fL, gL, SL, BL, qL, bL, wL, kL, JL, pL, hL, oL, PL, IL, lL, _L, yu];
      }
    }
    class iL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.chunkContents = "", this.startLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iL, t, r);
      }
      static $() {
        return ["ContextItem.FileChunk|1 relative_workspace_path 9|2 chunk_contents 9|3 start_line_number 5"];
      }
    }
    class oL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lines = [], this.totalNumberOfLinesInFile = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oL, t, r);
      }
      static $() {
        return ["ContextItem.SparseFileChunk|1 relative_workspace_path 9|2 lines #0*|3 total_number_of_lines_in_file 5|4 cell_number 5?", aL];
      }
    }
    class aL extends XF {
      constructor(t) {
        super(), this.line = "", this.lineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aL, t, r);
      }
      static $() {
        return ["ContextItem.SparseFileChunk.Line|1 line 9|2 line_number 5"];
      }
    }
    class uL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uL, t, r);
      }
      static $() {
        return ["ContextItem.OutlineChunk|1 relative_workspace_path 9|2 contents 9|3 full_range #0", ja];
      }
    }
    class cL extends XF {
      constructor(t) {
        super(), this.lines = [], this.startLineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKSelection|1 lines 9*|2 start_line_number 5"];
      }
    }
    class lL extends XF {
      constructor(t) {
        super(), this.howManyDiffsAgo = 0, this.isVeryRecent = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lL, t, r);
      }
      static $() {
        return ["ContextItem.FileDiffHistory|1 cpp_file_diff_history #0|2 how_many_diffs_ago 5|3 is_very_recent 8", x$];
      }
    }
    class mL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lines = [], this.totalNumberOfLinesInFile = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKImmediateContext|1 relative_workspace_path 9|2 lines #0*|3 total_number_of_lines_in_file 5|4 cell_number 5?", dL];
      }
    }
    class dL extends XF {
      constructor(t) {
        super(), this.line = "", this.lineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKImmediateContext.Line|1 line 9|2 line_number 5"];
      }
    }
    class fL extends XF {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKQuery|1 query 9"];
      }
    }
    class pL extends XF {
      constructor(t) {
        super(), this.query = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pL, t, r);
      }
      static $() {
        return ["ContextItem.TerminalCmdKQuery|1 query 9"];
      }
    }
    class hL extends XF {
      constructor(t) {
        super(), this.contextItemHashes = [], this.suggestedCommand = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hL, t, r);
      }
      static $() {
        return ["ContextItem.TerminalCmdKQueryHistory|1 query #0|2 query_history #1|5 context_item_hashes 9*|6 suggested_command 9", pL, hL];
      }
    }
    class gL extends XF {
      constructor(t) {
        super(), this.contextItemHashes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKQueryHistory|1 query #0|2 immediate_context #1|3 selection #2|4 query_history #3|5 context_item_hashes 9*|6 timestamp 3?|7 timestamp_double 1?", fL, mL, cL, gL];
      }
    }
    class _L extends XF {
      constructor(t) {
        super(), this.pastCmdkQueries = [], this.currTimestampDouble = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _L().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _L().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _L().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_L, t, r);
      }
      static $() {
        return ["ContextItem.CmdKQueryHistoryInDiffSession|1 past_cmdk_queries #0*|3 curr_timestamp_double 1", yL];
      }
    }
    class yL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.timestampDouble = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yL, t, r);
      }
      static $() {
        return ["ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession|1 query #0|2 relative_workspace_path 9|5 cmdk_was_accepted 8?|6 timestamp_double 1|7 timestamp_for_diff_interleaving 1?|8 request_id 9?", fL];
      }
    }
    class wL extends XF {
      constructor(t) {
        super(), this.userMessage = "", this.assistantResponse = "", this.activeForCmdK = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wL, t, r);
      }
      static $() {
        return ["ContextItem.ChatHistory|1 user_message 9|2 assistant_response 9|3 chat_history #0|4 active_for_cmd_k 8|5 timestamp 3?|6 timestamp_double 1?", wL];
      }
    }
    class JL extends XF {
      constructor(t) {
        super(), this.history = "", this.cwdFull = "", this.cwdRelativeWorkspacePath = "", this.activeForCmdK = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JL, t, r);
      }
      static $() {
        return ["ContextItem.TerminalHistory|1 history 9|5 cwd_full 9|6 cwd_relative_workspace_path 9|4 active_for_cmd_k 8|7 timestamp 3?|8 timestamp_double 1?"];
      }
    }
    class SL extends XF {
      constructor(t) {
        super(), this.instructions = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SL, t, r);
      }
      static $() {
        return ["ContextItem.CustomInstructions|1 instructions 9"];
      }
    }
    class BL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.line = "", this.lineNumber = 0, this.columnNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BL, t, r);
      }
      static $() {
        return ["ContextItem.GoToDefinitionResult|1 relative_workspace_path 9|2 line 9|3 line_number 5|4 column_number 5|5 definition_chunk #0", iL];
      }
    }
    class qL extends XF {
      constructor(t) {
        super(), this.docName = "", this.pageUrl = "", this.documentationChunk = "", this.score = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qL, t, r);
      }
      static $() {
        return ["ContextItem.DocumentationChunk|1 doc_name 9|2 page_url 9|3 documentation_chunk 9|4 score 2"];
      }
    }
    class bL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.lints = [], this.contextLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bL, t, r);
      }
      static $() {
        return ["ContextItem.Lints|1 relative_workspace_path 9|2 lints #0*|3 context_lines #1*", nu, vL];
      }
    }
    class vL extends XF {
      constructor(t) {
        super(), this.line = "", this.lineNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vL, t, r);
      }
      static $() {
        return ["ContextItem.Lints.Line|1 line 9|2 line_number 5"];
      }
    }
    class kL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.cellOutput = "", this.cellNumber = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kL, t, r);
      }
      static $() {
        return ["ContextItem.NotebookCellOutput|1 relative_workspace_path 9|2 cell_output 9|3 cell_number 5"];
      }
    }
    class PL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PL, t, r);
      }
      static $() {
        return ["ContextItem.LspSubgraphChunk|1 lsp_subgraph_full_context #0", AM];
      }
    }
    class IL extends XF {
      constructor(t) {
        super(), this.note = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IL, t, r);
      }
      static $() {
        return ["ContextItem.CommitNoteChunk|1 note 9"];
      }
    }
    class TL extends XF {
      constructor(t) {
        super(), this.type = xL.UNSPECIFIED, this.uuid = "", this.intent = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TL, t, r);
      }
      static $() {
        return ["ContextIntent|1 type #0|15 uuid 9|2 file #1 intent|3 code_selection #2 intent|5 lints #3 intent|6 recent_locations #4 intent|8 cmd_k_current_file #5 intent|9 cmd_k_query_etc #6 intent|14 terminal_cmd_k_defaults #7 intent|10 cmd_k_definitions #8 intent|11 documentation #9 intent|12 custom_instructions #10 intent|13 chat_history #11 intent|16 terminal_history #12 intent|17 visible_tabs #13 intent|18 lsp_subgraph #14 intent|19 commit_notes #15 intent|20 diff_history #16 intent|21 past_cmdk_messages_in_diff_sessions #17 intent", xL, RL, UL, OL, $L, LL, GL, HL, KL, EL, zL, jL, WL, FL, QL, AL, VL, DL];
      }
    }
    var xL = (0, u.QT)(a.proto3, YF, "ContextIntent.Type", [[0, "UNSPECIFIED"], [1, "USER_ADDED"], [2, "AUTOMATIC"]], 1);
    class EL extends XF {
      constructor(t) {
        super(), this.documentationIdentifier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EL, t, r);
      }
      static $() {
        return ["ContextIntent.Documentation|1 documentation_identifier 9"];
      }
    }
    class RL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.mode = CL.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RL, t, r);
      }
      static $() {
        return ["ContextIntent.File|1 relative_workspace_path 9|2 mode #0", CL];
      }
    }
    var CL = (0, u.QT)(a.proto3, YF, "ContextIntent.File.Mode", [[0, "UNSPECIFIED"], [1, "FULL"], [2, "OUTLINE"], [3, "CHUNKS"]], 1);
    class UL extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UL, t, r);
      }
      static $() {
        return ["ContextIntent.CodeSelection|1 relative_workspace_path 9|2 potentially_out_of_date_range #0|3 text 9", Da];
      }
    }
    class AL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AL, t, r);
      }
      static $() {
        return ["ContextIntent.CommitNotes"];
      }
    }
    class OL extends XF {
      constructor(t) {
        super(), this.scope = {
          case: void 0
        }, this.filterToSeverities = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OL, t, r);
      }
      static $() {
        return ["ContextIntent.Lints|1 cmdk_scope #0 scope|2 file_scope #1 scope|3 filter_to_severities #2*", NL, ML, va];
      }
    }
    class NL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NL, t, r);
      }
      static $() {
        return ["ContextIntent.Lints.CmdKScope"];
      }
    }
    class ML extends XF {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ML().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ML().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ML().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ML, t, r);
      }
      static $() {
        return ["ContextIntent.Lints.FileScope|1 relative_workspace_path 9|2 filter_range #0?", ja];
      }
    }
    class $L extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $L().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $L().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $L().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($L, t, r);
      }
      static $() {
        return ["ContextIntent.RecentLocations|2 timestamp 1?"];
      }
    }
    class DL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DL, t, r);
      }
      static $() {
        return ["ContextIntent.PastCmdkConversationsInDiffSessions"];
      }
    }
    class FL extends XF {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FL().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FL().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FL().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FL, t, r);
      }
      static $() {
        return ["ContextIntent.VisibleTabs"];
      }
    }