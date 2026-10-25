RipgrepRawSearchContentMatch = class _RipgrepRawSearchContentMatch extends __protoMessage3111 {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.content = "";
        this.contentTruncated = false;
        this.isContextLine = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchContentMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchContentMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchContentMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchContentMatch, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchContentMatch|1 line_number 5|2 content 9|3 content_truncated 8|4 is_context_line 8"];
      }
    };
    RipgrepRawSearchStream = class _RipgrepRawSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchStream, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchStream|1 pattern 9"];
      }
    };
    AwaitTaskParams = class _AwaitTaskParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.ids = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskParams, a, b2);
      }
      static $() {
        return ["AwaitTaskParams|1 ids 9*"];
      }
    };
    AwaitTaskResult = class _AwaitTaskResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.taskResults = [];
        this.missingTaskIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskResult, a, b2);
      }
      static $() {
        return ["AwaitTaskResult|1 task_results #0*|2 missing_task_ids 9*", AwaitTaskResult_TaskResultItem];
      }
    };
    AwaitTaskResult_TaskResultItem = class _AwaitTaskResult_TaskResultItem extends __protoMessage3111 {
      constructor(data) {
        super();
        this.taskId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskResult_TaskResultItem, a, b2);
      }
      static $() {
        return ["AwaitTaskResult.TaskResultItem|1 task_id 9|2 result #0", TaskResult_CompletedTaskResult];
      }
    };
    AwaitTaskStream = class _AwaitTaskStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskStream, a, b2);
      }
      static $() {
        return ["AwaitTaskStream"];
      }
    };
    TodoReadParams = class _TodoReadParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.read = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadParams, a, b2);
      }
      static $() {
        return ["TodoReadParams|1 read 8"];
      }
    };
    TodoItem2 = class _TodoItem extends __protoMessage3111 {
      constructor(data) {
        super();
        this.content = "";
        this.status = "";
        this.id = "";
        this.dependencies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoItem, a, b2);
      }
      static $() {
        return ["TodoItem|1 content 9|2 status 9|3 id 9|4 dependencies 9*"];
      }
    };
    TodoReadResult = class _TodoReadResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.todos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadResult, a, b2);
      }
      static $() {
        return ["TodoReadResult|1 todos #0*", TodoItem2];
      }
    };
    TodoReadStream = class _TodoReadStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadStream, a, b2);
      }
      static $() {
        return ["TodoReadStream"];
      }
    };
    TodoWriteParams = class _TodoWriteParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.todos = [];
        this.merge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteParams, a, b2);
      }
      static $() {
        return ["TodoWriteParams|1 todos #0*|2 merge 8", TodoItem2];
      }
    };
    TodoWriteResult = class _TodoWriteResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.readyTaskIds = [];
        this.needsInProgressTodos = false;
        this.finalTodos = [];
        this.initialTodos = [];
        this.wasMerge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteResult, a, b2);
      }
      static $() {
        return ["TodoWriteResult|1 success 8|2 ready_task_ids 9*|3 needs_in_progress_todos 8|4 final_todos #0*|5 initial_todos #0*|6 was_merge 8", TodoItem2];
      }
    };
    TodoWriteStream = class _TodoWriteStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteStream, a, b2);
      }
      static $() {
        return ["TodoWriteStream"];
      }
    };
    ListDirV2Params = class _ListDirV2Params extends __protoMessage3111 {
      constructor(data) {
        super();
        this.targetDirectory = "";
        this.ignoreGlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Params, a, b2);
      }
      static $() {
        return ["ListDirV2Params|1 target_directory 9|2 ignore_globs 9*|3 should_enrich_terminal_metadata 8?"];
      }
    };
    ListDirV2Result = class _ListDirV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result, a, b2);
      }
      static $() {
        return ["ListDirV2Result|1 directory_tree_root #0", ListDirV2Result_DirectoryTreeNode];
      }
    };
    ListDirV2Result_DirectoryTreeNode = class _ListDirV2Result_DirectoryTreeNode extends __protoMessage3111 {
      constructor(data) {
        super();
        this.absPath = "";
        this.childrenDirs = [];
        this.childrenFiles = [];
        this.childrenWereProcessed = false;
        this.fullSubtreeExtensionCounts = {};
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result_DirectoryTreeNode, a, b2);
      }
      static $() {
        return ["ListDirV2Result.DirectoryTreeNode|1 abs_path 9|2 children_dirs #0*|3 children_files #1*|4 children_were_processed 8|5 full_subtree_extension_counts 9,5|6 num_files 5", _ListDirV2Result_DirectoryTreeNode, ListDirV2Result_DirectoryTreeNode_File];
      }
    };
    ListDirV2Result_DirectoryTreeNode_File = class _ListDirV2Result_DirectoryTreeNode_File extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result_DirectoryTreeNode_File, a, b2);
      }
      static $() {
        return ["ListDirV2Result.DirectoryTreeNode.File|1 name 9|2 terminal_metadata #0?", TerminalMetadata];
      }
    };
    ListDirV2Stream = class _ListDirV2Stream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Stream, a, b2);
      }
      static $() {
        return ["ListDirV2Stream"];
      }
    };
    ReadFileV2Params = class _ReadFileV2Params extends __protoMessage3111 {
      constructor(data) {
        super();
        this.targetFile = "";
        this.charsLimit = 0;
        this.effectiveUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Params, a, b2);
      }
      static $() {
        return ["ReadFileV2Params|1 target_file 9|2 offset 5?|3 limit 5?|4 chars_limit 5|5 effective_uri 9|6 enable_line_numbers 8?"];
      }
    };
    ReadFileV2Result = class _ReadFileV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        this.numCharactersInRequestedRange = 0;
        this.matchingCursorRules = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Result, a, b2);
      }
      static $() {
        return ["ReadFileV2Result|1 contents 9?|2 num_characters_in_requested_range 5|3 offset_is_bigger_than_number_of_lines_in_file 8?|4 total_lines_in_file 5?|5 matching_cursor_rules #0*|6 images #1*", CursorRule2, ImageProto];
      }
    };
    ReadFileV2Stream = class _ReadFileV2Stream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Stream, a, b2);
      }
      static $() {
        return ["ReadFileV2Stream|1 params #0?", ReadFileV2Params];
      }
    };
    GlobFileSearchParams = class _GlobFileSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.targetDirectory = "";
        this.globPattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchParams, a, b2);
      }
      static $() {
        return ["GlobFileSearchParams|1 target_directory 9|2 glob_pattern 9"];
      }
    };
    GlobFileSearchResult = class _GlobFileSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.directories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult, a, b2);
      }
      static $() {
        return ["GlobFileSearchResult|1 directories #0*", GlobFileSearchResult_Directory];
      }
    };
    GlobFileSearchResult_File = class _GlobFileSearchResult_File extends __protoMessage3111 {
      constructor(data) {
        super();
        this.relPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult_File, a, b2);
      }
      static $() {
        return ["GlobFileSearchResult.File|1 rel_path 9"];
      }
    };
    GlobFileSearchResult_Directory = class _GlobFileSearchResult_Directory extends __protoMessage3111 {
      constructor(data) {
        super();
        this.absPath = "";
        this.files = [];
        this.totalFiles = 0;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult_Directory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult_Directory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult_Directory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult_Directory, a, b2);
      }
      static $() {
        return ["GlobFileSearchResult.Directory|1 abs_path 9|2 files #0*|3 total_files 5|4 ripgrep_truncated 8", GlobFileSearchResult_File];
      }
    };
    GlobFileSearchStream = class _GlobFileSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchStream, a, b2);
      }
      static $() {
        return ["GlobFileSearchStream"];
      }
    };
    ListMcpResourcesStream = class _ListMcpResourcesStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesStream, a, b2);
      }
      static $() {
        return ["ListMcpResourcesStream"];
      }
    };
    CallMcpToolStream = class _CallMcpToolStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolStream, a, b2);
      }
      static $() {
        return ["CallMcpToolStream"];
      }
    };
    ReadMcpResourceStream = class _ReadMcpResourceStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceStream, a, b2);
      }
      static $() {
        return ["ReadMcpResourceStream"];
      }
    };
    Step = class _Step extends __protoMessage3111 {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.description = "";
        this.instructions = "";
        this.prerequisites = [];
        this.subComposerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Step().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Step().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Step().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Step, a, b2);
      }
      static $() {
        return ["Step|1 id 9|2 title 9|3 description 9|4 instructions 9|5 prerequisites 9*|6 sub_composer_id 9"];
      }
    };
    PlanPhase = class _PlanPhase extends __protoMessage3111 {
      constructor(data) {
        super();
        this.name = "";
        this.todos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlanPhase().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlanPhase().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlanPhase().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlanPhase, a, b2);
      }
      static $() {
        return ["PlanPhase|1 name 9|2 todos #0*", TodoItem2];
      }
    };
    CreatePlanParams = class _CreatePlanParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.plan = "";
        this.title = "";
        this.summary = "";
        this.steps = [];
        this.oldStr = "";
        this.newStr = "";
        this.name = "";
        this.todos = [];
        this.overview = "";
        this.isSpec = false;
        this.isProject = false;
        this.phases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanParams, a, b2);
      }
      static $() {
        return ["CreatePlanParams|1 plan 9|2 title 9|3 summary 9|4 steps #0*|5 old_str 9|6 new_str 9|7 name 9|8 todos #1*|9 overview 9|10 is_spec 8|11 is_project 8|12 phases #2*", Step, TodoItem2, PlanPhase];
      }
    };
    CreatePlanResult2 = class _CreatePlanResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        this.planUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult, a, b2);
      }
      static $() {
        return ["CreatePlanResult|1 accepted #0 result|2 rejected #1 result|3 modified #2 result|4 plan_uri 9", CreatePlanResult_Accepted, CreatePlanResult_Rejected, CreatePlanResult_Modified];
      }
    };
    CreatePlanResult_Accepted = class _CreatePlanResult_Accepted extends __protoMessage3111 {
      constructor(data) {
        super();
        this.finalTodos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Accepted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Accepted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Accepted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Accepted, a, b2);
      }
      static $() {
        return ["CreatePlanResult.Accepted|1 final_todos #0*", TodoItem2];
      }
    };
    CreatePlanResult_Rejected = class _CreatePlanResult_Rejected extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Rejected, a, b2);
      }
      static $() {
        return ["CreatePlanResult.Rejected"];
      }
    };
    CreatePlanResult_Modified = class _CreatePlanResult_Modified extends __protoMessage3111 {
      constructor(data) {
        super();
        this.newPlan = "";
        this.finalTodos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Modified().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Modified().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Modified().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Modified, a, b2);
      }
      static $() {
        return ["CreatePlanResult.Modified|1 new_plan 9|2 final_todos #0*", TodoItem2];
      }
    };
    CreatePlanStream = class _CreatePlanStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanStream, a, b2);
      }
      static $() {
        return ["CreatePlanStream"];
      }
    };
    ReadProjectParams = class _ReadProjectParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectParams, a, b2);
      }
      static $() {
        return ["ReadProjectParams"];
      }
    };
    ReadProjectResult = class _ReadProjectResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectResult, a, b2);
      }
      static $() {
        return ["ReadProjectResult|1 plan 9"];
      }
    };
    ReadProjectStream = class _ReadProjectStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectStream, a, b2);
      }
      static $() {
        return ["ReadProjectStream"];
      }
    };
    UpdateProjectStringReplacement = class _UpdateProjectStringReplacement extends __protoMessage3111 {
      constructor(data) {
        super();
        this.oldString = "";
        this.newString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectStringReplacement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectStringReplacement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectStringReplacement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectStringReplacement, a, b2);
      }
      static $() {
        return ["UpdateProjectStringReplacement|1 old_string 9|2 new_string 9"];
      }
    };
    UpdateProjectParams = class _UpdateProjectParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.stringReplacements = [];
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectParams, a, b2);
      }
      static $() {
        return ["UpdateProjectParams|1 string_replacements #0*|2 summary 9", UpdateProjectStringReplacement];
      }
    };
    UpdateProjectResult = class _UpdateProjectResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.updatedPlan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectResult, a, b2);
      }
      static $() {
        return ["UpdateProjectResult|1 success 8|2 updated_plan 9"];
      }
    };