BackgroundComposerFollowupStream = class _BackgroundComposerFollowupStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupStream, a, b2);
      }
      static $() {
        return ["BackgroundComposerFollowupStream"];
      }
    };
    KnowledgeBaseParams = class _KnowledgeBaseParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.knowledgeToStore = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseParams, a, b2);
      }
      static $() {
        return ["KnowledgeBaseParams|1 knowledge_to_store 9|2 title 9|3 existing_knowledge_id 9?|4 action 9?"];
      }
    };
    KnowledgeBaseResult = class _KnowledgeBaseResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.confirmationMessage = "";
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseResult, a, b2);
      }
      static $() {
        return ["KnowledgeBaseResult|1 success 8|2 confirmation_message 9|3 id 9"];
      }
    };
    KnowledgeBaseStream = class _KnowledgeBaseStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseStream, a, b2);
      }
      static $() {
        return ["KnowledgeBaseStream"];
      }
    };
    FetchPullRequestParams = class _FetchPullRequestParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.pullNumberOrCommitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestParams, a, b2);
      }
      static $() {
        return ["FetchPullRequestParams|1 pull_number_or_commit_hash 9|2 repo 9?|3 is_github 8?"];
      }
    };
    FetchPullRequestResult = class _FetchPullRequestResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.content = "";
        this.prNumber = 0;
        this.title = "";
        this.body = "";
        this.author = "";
        this.date = "";
        this.diff = "";
        this.comments = [];
        this.labels = [];
        this.assignees = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestResult, a, b2);
      }
      static $() {
        return ["FetchPullRequestResult|1 content 9|2 pr_number 13|3 title 9|4 body 9|5 author 9|6 date 9|7 diff 9|8 sha 9?|9 external_link 9?|10 url 9?|11 comments #0*|12 labels 9*|13 assignees 9*|14 is_issue 8?|15 state 9?|16 prompt_connect_github 8?", IssueComment];
      }
    };
    IssueComment = class _IssueComment extends __protoMessage3111 {
      constructor(data) {
        super();
        this.id = 0;
        this.body = "";
        this.createdAt = "";
        this.updatedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IssueComment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IssueComment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IssueComment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IssueComment, a, b2);
      }
      static $() {
        return ["IssueComment|1 id 13|2 body 9|3 author 9?|4 created_at 9|5 updated_at 9|6 author_association 9?"];
      }
    };
    FetchPullRequestStream = class _FetchPullRequestStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestStream, a, b2);
      }
      static $() {
        return ["FetchPullRequestStream"];
      }
    };
    PullRequestReference = class _PullRequestReference extends __protoMessage3111 {
      constructor(data) {
        super();
        this.sha = "";
        this.score = 0;
        this.changedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestReference, a, b2);
      }
      static $() {
        return ["PullRequestReference|1 sha 9|2 score 2|3 title 9?|4 summary 9?|5 pr_number 13?|6 author 9?|7 date 9?|8 changed_files 9*"];
      }
    };
    DeepSearchParams = class _DeepSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchParams, a, b2);
      }
      static $() {
        return ["DeepSearchParams|1 query 9"];
      }
    };
    DeepSearchResult = class _DeepSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchResult, a, b2);
      }
      static $() {
        return ["DeepSearchResult|1 success 8|2 result 9"];
      }
    };
    DeepSearchStream = class _DeepSearchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchStream, a, b2);
      }
      static $() {
        return ["DeepSearchStream"];
      }
    };
    CreateDiagramParams = class _CreateDiagramParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramParams, a, b2);
      }
      static $() {
        return ["CreateDiagramParams|1 content 9"];
      }
    };
    CreateDiagramResult = class _CreateDiagramResult extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramResult, a, b2);
      }
      static $() {
        return ["CreateDiagramResult|1 error 9?"];
      }
    };
    CreateDiagramStream = class _CreateDiagramStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramStream, a, b2);
      }
      static $() {
        return ["CreateDiagramStream"];
      }
    };
    FixLintsParams = class _FixLintsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsParams, a, b2);
      }
      static $() {
        return ["FixLintsParams"];
      }
    };
    FixLintsResult = class _FixLintsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fileResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsResult, a, b2);
      }
      static $() {
        return ["FixLintsResult|1 file_results #0*", FixLintsResult_FileResult];
      }
    };
    FixLintsResult_FileResult = class _FixLintsResult_FileResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.filePath = "";
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsResult_FileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsResult_FileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsResult_FileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsResult_FileResult, a, b2);
      }
      static $() {
        return ["FixLintsResult.FileResult|1 file_path 9|2 diff #0|3 is_applied 8|4 apply_failed 8|5 error 9?|6 linter_errors #1*", EditFileResult_FileDiff, LinterError];
      }
    };
    FixLintsStream = class _FixLintsStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsStream, a, b2);
      }
      static $() {
        return ["FixLintsStream"];
      }
    };
    ReadLintsParams = class _ReadLintsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.path = "";
        this.paths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsParams, a, b2);
      }
      static $() {
        return ["ReadLintsParams|1 path 9|2 paths 9*"];
      }
    };
    ReadLintsResult = class _ReadLintsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.path = "";
        this.linterErrors = [];
        this.linterErrorsByFile = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsResult, a, b2);
      }
      static $() {
        return ["ReadLintsResult|1 path 9|2 linter_errors #0*|3 linter_errors_by_file #1*", LinterError, LinterErrors];
      }
    };
    ReadLintsStream = class _ReadLintsStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsStream, a, b2);
      }
      static $() {
        return ["ReadLintsStream"];
      }
    };
    GotodefStream = class _GotodefStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefStream, a, b2);
      }
      static $() {
        return ["GotodefStream"];
      }
    };
    TaskParams = class _TaskParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.taskDescription = "";
        this.taskTitle = "";
        this.allowedWriteDirectories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskParams, a, b2);
      }
      static $() {
        return ["TaskParams|1 task_description 9|4 task_title 9|2 async 8?|3 allowed_write_directories 9*|5 model_override 9?|6 max_mode_override 8?|7 default_expanded_while_running 8?"];
      }
    };
    TaskResult2 = class _TaskResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult, a, b2);
      }
      static $() {
        return ["TaskResult|1 completed_task_result #0 result|2 async_task_result #1 result", TaskResult_CompletedTaskResult, TaskResult_AsyncTaskResult];
      }
    };
    TaskResult_CompletedTaskResult = class _TaskResult_CompletedTaskResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.summary = "";
        this.fileResults = [];
        this.userAborted = false;
        this.subagentErrored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult_CompletedTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult_CompletedTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult_CompletedTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult_CompletedTaskResult, a, b2);
      }
      static $() {
        return ["TaskResult.CompletedTaskResult|1 summary 9|2 file_results #0*|3 user_aborted 8|4 subagent_errored 8", FixLintsResult_FileResult];
      }
    };
    TaskResult_AsyncTaskResult = class _TaskResult_AsyncTaskResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.taskId = "";
        this.userAborted = false;
        this.subagentErrored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult_AsyncTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult_AsyncTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult_AsyncTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult_AsyncTaskResult, a, b2);
      }
      static $() {
        return ["TaskResult.AsyncTaskResult|1 task_id 9|2 user_aborted 8|3 subagent_errored 8"];
      }
    };
    TaskStream = class _TaskStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStream, a, b2);
      }
      static $() {
        return ["TaskStream"];
      }
    };
    TaskV2Params = class _TaskV2Params extends __protoMessage3111 {
      constructor(data) {
        super();
        this.description = "";
        this.prompt = "";
        this.subagentType = "";
        this.name = "";
        this.mode = TaskMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Params, a, b2);
      }
      static $() {
        return ["TaskV2Params|1 description 9|2 prompt 9|3 subagent_type 9|4 model 9?|5 name 9|6 mode #0", TaskMode];
      }
    };
    TaskV2Result = class _TaskV2Result extends __protoMessage3111 {
      constructor(data) {
        super();
        this.isBackground = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Result, a, b2);
      }
      static $() {
        return ["TaskV2Result|1 agent_id 9?|2 is_background 8|3 cloud_agent_bc_id 9?"];
      }
    };
    TaskV2Stream = class _TaskV2Stream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Stream, a, b2);
      }
      static $() {
        return ["TaskV2Stream"];
      }
    };
    RipgrepRawSearchParams = class _RipgrepRawSearchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.pattern = "";
        this.ignoreGlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchParams, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchParams|1 pattern 9|2 path 9?|3 glob 9?|4 output_mode 9?|5 context_before 5?|6 context_after 5?|7 context 5?|8 case_insensitive 8?|9 type 9?|10 head_limit 5?|11 multiline 8?|12 sort 9?|13 sort_ascending 8?|14 ignore_globs 9*|15 offset 5?"];
      }
    };
    RipgrepRawSearchResult = class _RipgrepRawSearchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchResult, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchResult|1 success #0 result|2 error #1 result", RipgrepRawSearchSuccess, RipgrepRawSearchError];
      }
    };
    RipgrepRawSearchError = class _RipgrepRawSearchError extends __protoMessage3111 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchError, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchError|1 error 9"];
      }
    };
    RipgrepRawSearchSuccess = class _RipgrepRawSearchSuccess extends __protoMessage3111 {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.outputMode = "";
        this.workspaceResults = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchSuccess, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchSuccess|1 pattern 9|2 path 9|3 output_mode 9|4 workspace_results 9,#0|5 active_editor_result #0?", RipgrepRawSearchUnionResult];
      }
    };
    RipgrepRawSearchUnionResult = class _RipgrepRawSearchUnionResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchUnionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchUnionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchUnionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchUnionResult, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchUnionResult|1 count #0 result|2 files #1 result|3 content #2 result", RipgrepRawSearchCountResult, RipgrepRawSearchFilesResult, RipgrepRawSearchContentResult];
      }
    };
    RipgrepRawSearchCountResult = class _RipgrepRawSearchCountResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.counts = [];
        this.totalFiles = 0;
        this.totalMatches = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchCountResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchCountResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchCountResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchCountResult, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchCountResult|1 counts #0*|2 total_files 5|3 total_matches 5|4 client_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?|5 ripgrep_truncated 8", RipgrepRawSearchFileCount];
      }
    };
    RipgrepRawSearchFileCount = class _RipgrepRawSearchFileCount extends __protoMessage3111 {
      constructor(data) {
        super();
        this.file = "";
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFileCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFileCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFileCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFileCount, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchFileCount|1 file 9|2 count 5|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?"];
      }
    };
    RipgrepRawSearchFilesResult = class _RipgrepRawSearchFilesResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        this.filesWithMeta = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFilesResult, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchFilesResult|1 files 9*|2 total_files 5|3 client_truncated 8|4 ripgrep_truncated 8|5 files_with_meta #0*|6 head_limit_applied 5?|7 offset_applied 5?", RipgrepRawSearchFilesResult_FileEntry];
      }
    };
    RipgrepRawSearchFilesResult_FileEntry = class _RipgrepRawSearchFilesResult_FileEntry extends __protoMessage3111 {
      constructor(data) {
        super();
        this.file = "";
        this.isDirty = false;
        this.isOutOfWorkspace = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFilesResult_FileEntry, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchFilesResult.FileEntry|1 file 9|2 is_dirty 8|3 is_out_of_workspace 8|4 absolute_path 9?"];
      }
    };
    RipgrepRawSearchContentResult = class _RipgrepRawSearchContentResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.matches = [];
        this.totalLines = 0;
        this.totalMatchedLines = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchContentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchContentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchContentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchContentResult, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchContentResult|1 matches #0*|2 total_lines 5|3 total_matched_lines 5|4 client_truncated 8|5 ripgrep_truncated 8|6 head_limit_applied 5?|7 offset_applied 5?", RipgrepRawSearchFileMatch];
      }
    };
    RipgrepRawSearchFileMatch = class _RipgrepRawSearchFileMatch extends __protoMessage3111 {
      constructor(data) {
        super();
        this.file = "";
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFileMatch, a, b2);
      }
      static $() {
        return ["RipgrepRawSearchFileMatch|1 file 9|2 matches #0*|3 is_dirty 8?|4 is_out_of_workspace 8?|5 absolute_path 9?", RipgrepRawSearchContentMatch];
      }
    };