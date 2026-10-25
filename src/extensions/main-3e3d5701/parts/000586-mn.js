class mn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(mn, e, t);
        }
        static $() {
          return ["ReadLintsStream"];
        }
      }
      class hn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(hn, e, t);
        }
        static $() {
          return ["GotodefStream"];
        }
      }
      class fn extends v {
        constructor(e) {
          super(), this.taskDescription = "", this.taskTitle = "", this.allowedWriteDirectories = [], n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(fn, e, t);
        }
        static $() {
          return ["TaskParams|1 task_description 9|4 task_title 9|2 async 8?|3 allowed_write_directories 9*|5 model_override 9?|6 max_mode_override 8?|7 default_expanded_while_running 8?"];
        }
      }
      class gn extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(gn, e, t);
        }
        static $() {
          return ["TaskResult|1 completed_task_result #0 result|2 async_task_result #1 result", yn, wn];
        }
      }
      class yn extends v {
        constructor(e) {
          super(), this.summary = "", this.fileResults = [], this.userAborted = !1, this.subagentErrored = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(yn, e, t);
        }
        static $() {
          return ["TaskResult.CompletedTaskResult|1 summary 9|2 file_results #0*|3 user_aborted 8|4 subagent_errored 8", ln];
        }
      }
      class wn extends v {
        constructor(e) {
          super(), this.taskId = "", this.userAborted = !1, this.subagentErrored = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(wn, e, t);
        }
        static $() {
          return ["TaskResult.AsyncTaskResult|1 task_id 9|2 user_aborted 8|3 subagent_errored 8"];
        }
      }
      class vn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(vn, e, t);
        }
        static $() {
          return ["TaskStream"];
        }
      }
      class _n extends v {
        constructor(e) {
          super(), this.description = "", this.prompt = "", this.subagentType = "", this.name = "", this.mode = m.FL.UNSPECIFIED, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(_n, e, t);
        }
        static $() {
          return ["TaskV2Params|1 description 9|2 prompt 9|3 subagent_type 9|4 model 9?|5 name 9|6 mode #0", m.FL];
        }
      }
      class bn extends v {
        constructor(e) {
          super(), this.isBackground = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(bn, e, t);
        }
        static $() {
          return ["TaskV2Result|1 agent_id 9?|2 is_background 8|3 cloud_agent_bc_id 9?"];
        }
      }
      class Sn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Sn, e, t);
        }
        static $() {
          return ["TaskV2Stream"];
        }
      }
      class kn extends v {
        constructor(e) {
          super(), this.pattern = "", this.ignoreGlobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchParams|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 ignore_globs 9*|15 offset 5?"];
        }
      }
      class xn extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchResult|1 success #0 result|2 error #1 result", In, En];
        }
      }
      class En extends v {
        constructor(e) {
          super(), this.error = "", n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(En, e, t);
        }
        static $() {
          return ["RipgrepRawSearchError|1 error 9"];
        }
      }
      class In extends v {
        constructor(e) {
          super(), this.pattern = "", this.path = "", this.outputMode = "", this.workspaceResults = {}, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(In, e, t);
        }
        static $() {
          return ["RipgrepRawSearchSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", Tn];
        }
      }
      class Tn extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", Cn, An, Mn];
        }
      }
      class Cn extends v {
        constructor(e) {
          super(), this.counts = [], this.totalFiles = 0, this.totalMatches = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, n.proto3.util.initPartial(e, this);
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
          return n.proto3.util.equals(Cn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?|5 ripgrep_truncated 8", Pn];
        }
      }
      class Pn extends v {
        constructor(e) {
          super(), this.file = "", this.count = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchFileCount|1 file 9|2 count 5|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?"];
        }
      }
      class An extends v {
        constructor(e) {
          super(), this.files = [], this.totalFiles = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, this.filesWithMeta = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new An().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new An().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new An().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(An, e, t);
        }
        static $() {
          return ["RipgrepRawSearchFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 files_with_meta #0*|6 head_limit_applied 5?|7 offset_applied 5?", Rn];
        }
      }
      class Rn extends v {
        constructor(e) {
          super(), this.file = "", this.isDirty = !1, this.isOutOfWorkspace = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchFilesResult.FileEntry|1 file 9|2 is_dirty 8|3 is_out_of_workspace 8|4 absolute_path 9?"];
        }
      }
      class Mn extends v {
        constructor(e) {
          super(), this.matches = [], this.totalLines = 0, this.totalMatchedLines = 0, this.clientTruncated = !1, this.ripgrepTruncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Mn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Mn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Mn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Mn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", Jn];
        }
      }
      class Jn extends v {
        constructor(e) {
          super(), this.file = "", this.matches = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchFileMatch|1 file 9|2 matches #0*|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?", On];
        }
      }
      class On extends v {
        constructor(e) {
          super(), this.lineNumber = 0, this.content = "", this.contentTruncated = !1, this.isContextLine = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new On().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new On().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new On().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(On, e, t);
        }
        static $() {
          return ["RipgrepRawSearchContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
        }
      }
      class Bn extends v {
        constructor(e) {
          super(), this.pattern = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Bn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Bn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Bn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Bn, e, t);
        }
        static $() {
          return ["RipgrepRawSearchStream|1 pattern 9"];
        }
      }
      class Dn extends v {
        constructor(e) {
          super(), this.ids = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dn, e, t);
        }
        static $() {
          return ["AwaitTaskParams|1 ids 9*"];
        }
      }
      class qn extends v {
        constructor(e) {
          super(), this.taskResults = [], this.missingTaskIds = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qn, e, t);
        }
        static $() {
          return ["AwaitTaskResult|1 task_results #0*|2 missing_task_ids 9*", Nn];
        }
      }
      class Nn extends v {
        constructor(e) {
          super(), this.taskId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Nn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Nn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Nn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Nn, e, t);
        }
        static $() {
          return ["AwaitTaskResult.TaskResultItem|1 task_id 9|2 result #0", yn];
        }
      }
      class Fn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fn, e, t);
        }
        static $() {
          return ["AwaitTaskStream"];
        }
      }
      class Un extends v {
        constructor(e) {
          super(), this.read = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Un().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Un().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Un().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Un, e, t);
        }
        static $() {
          return ["TodoReadParams|1 read 8"];
        }
      }
      class Ln extends v {
        constructor(e) {
          super(), this.content = "", this.status = "", this.id = "", this.dependencies = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ln().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ln().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ln().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ln, e, t);
        }
        static $() {
          return ["TodoItem|1 content 9|2 status 9|3 id 9|4 dependencies 9*"];
        }
      }
      class $n extends v {
        constructor(e) {
          super(), this.todos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $n().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $n().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $n().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($n, e, t);
        }
        static $() {
          return ["TodoReadResult|1 todos #0*", Ln];
        }
      }
      class jn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jn, e, t);
        }
        static $() {
          return ["TodoReadStream"];
        }
      }
      class Gn extends v {
        constructor(e) {
          super(), this.todos = [], this.merge = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gn, e, t);
        }
        static $() {
          return ["TodoWriteParams|1 todos #0*|2 merge 8", Ln];
        }
      }
      class zn extends v {
        constructor(e) {
          super(), this.success = !1, this.readyTaskIds = [], this.needsInProgressTodos = !1, this.finalTodos = [], this.initialTodos = [], this.wasMerge = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zn, e, t);
        }
        static $() {
          return ["TodoWriteResult|1 success 8|2 ready_task_ids 9*|3 needs_in_progress_todos 8|4 final_todos #0*|5 initial_todos #0*|6 was_merge 8", Ln];
        }
      }
      class Wn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wn, e, t);
        }
        static $() {
          return ["TodoWriteStream"];
        }
      }
      class Hn extends v {
        constructor(e) {
          super(), this.targetDirectory = "", this.ignoreGlobs = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hn, e, t);
        }
        static $() {
          return ["ListDirV2Params|1 target_directory 9|2 ignore_globs 9*|3 should_enrich_terminal_metadata 8?"];
        }
      }
      class Kn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Kn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Kn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Kn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Kn, e, t);
        }
        static $() {
          return ["ListDirV2Result|1 directory_tree_root #0", Vn];
        }
      }
      class Vn extends v {
        constructor(e) {
          super(), this.absPath = "", this.childrenDirs = [], this.childrenFiles = [], this.childrenWereProcessed = !1, this.fullSubtreeExtensionCounts = {}, this.numFiles = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vn, e, t);
        }
        static $() {
          return ["ListDirV2Result.DirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", Vn, Yn];
        }
      }
      class Yn extends v {
        constructor(e) {
          super(), this.name = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yn, e, t);
        }
        static $() {
          return ["ListDirV2Result.DirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", h.Y$];
        }
      }
      class Qn extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qn, e, t);
        }
        static $() {
          return ["ListDirV2Stream"];
        }
      }
      class Xn extends v {
        constructor(e) {
          super(), this.targetFile = "", this.charsLimit = 0, this.effectiveUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xn, e, t);
        }
        static $() {
          return ["ReadFileV2Params|1 target_file 9|2 offset 5?|3 limit 5?|4 chars_limit 5|5 effective_uri 9|6 enable_line_numbers 8?"];
        }
      }
      class Zn extends v {
        constructor(e) {
          super(), this.numCharactersInRequestedRange = 0, this.matchingCursorRules = [], this.images = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zn().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zn().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zn().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zn, e, t);
        }
        static $() {
          return ["ReadFileV2Result|1 contents 9?|2 num_characters_in_requested_range 5|3 offset_is_bigger_than_number_of_lines_in_file 8?|4 total_lines_in_file 5?|5 matching_cursor_rules #0*|6 images #1*", s.DX, s.UR];
        }
      }
      class es extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new es().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new es().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new es().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(es, e, t);
        }
        static $() {
          return ["ReadFileV2Stream|1 params #0?", Xn];
        }
      }
      class ts extends v {
        constructor(e) {
          super(), this.targetDirectory = "", this.globPattern = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ts().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ts().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ts().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ts, e, t);
        }
        static $() {
          return ["GlobFileSearchParams|1 target_directory 9|2 glob_pattern 9"];
        }
      }
      class rs extends v {
        constructor(e) {
          super(), this.directories = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rs, e, t);
        }
        static $() {
          return ["GlobFileSearchResult|1 directories #0*", ss];
        }
      }
      class ns extends v {
        constructor(e) {
          super(), this.relPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ns().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ns().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ns().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ns, e, t);
        }
        static $() {
          return ["GlobFileSearchResult.File|1 rel_path 9"];
        }
      }
      class ss extends v {
        constructor(e) {
          super(), this.absPath = "", this.files = [], this.totalFiles = 0, this.ripgrepTruncated = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ss().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ss().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ss().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ss, e, t);
        }
        static $() {
          return ["GlobFileSearchResult.Directory|1 abs_path 9|2 files #0*|3 total_files 5|4 ripgrep_truncated 8", ns];
        }
      }
      class os extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new os().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new os().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new os().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(os, e, t);
        }
        static $() {
          return ["GlobFileSearchStream"];
        }
      }
      class is extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new is().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new is().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new is().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(is, e, t);
        }
        static $() {
          return ["ListMcpResourcesStream"];
        }
      }
      class as extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new as().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new as().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new as().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(as, e, t);
        }
        static $() {
          return ["CallMcpToolStream"];
        }
      }
      class cs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cs, e, t);
        }
        static $() {
          return ["ReadMcpResourceStream"];
        }
      }
      class ls extends v {
        constructor(e) {
          super(), this.id = "", this.title = "", this.description = "", this.instructions = "", this.prerequisites = [], this.subComposerId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ls().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ls().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ls().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ls, e, t);
        }
        static $() {
          return ["Step|1 id 9|2 title 9|3 description 9|4 instructions 9|5 prerequisites 9*|6 sub_composer_id 9"];
        }
      }
      class us extends v {
        constructor(e) {
          super(), this.name = "", this.todos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new us().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new us().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new us().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(us, e, t);
        }
        static $() {
          return ["PlanPhase|1 name 9|2 todos #0*", Ln];
        }
      }
      class ds extends v {
        constructor(e) {
          super(), this.plan = "", this.title = "", this.summary = "", this.steps = [], this.oldStr = "", this.newStr = "", this.name = "", this.todos = [], this.overview = "", this.isSpec = !1, this.isProject = !1, this.phases = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ds().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ds().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ds().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ds, e, t);
        }
        static $() {
          return ["CreatePlanParams|1 plan 9|2 title 9|3 summary 9|4 steps #0*|5 old_str 9|6 new_str 9|7 name 9|8 todos #1*|9 overview 9|10 is_spec 8|11 is_project 8|12 phases #2*", ls, Ln, us];
        }
      }
      class ps extends v {
        constructor(e) {
          super(), this.result = {
            case: void 0
          }, this.planUri = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ps().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ps().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ps().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ps, e, t);
        }
        static $() {
          return ["CreatePlanResult|1 accepted #0 result|2 rejected #1 result|3 modified #2 result|4 plan_uri 9", ms, hs, fs];
        }
      }
      class ms extends v {
        constructor(e) {
          super(), this.finalTodos = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ms().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ms().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ms().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ms, e, t);
        }
        static $() {
          return ["CreatePlanResult.Accepted|1 final_todos #0*", Ln];
        }
      }
      class hs extends v {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hs().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hs().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hs().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hs, e, t);
        }
        static $() {
          return ["CreatePlanResult.Rejected"];
        }
      }