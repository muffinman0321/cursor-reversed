UpdateProjectStream = class _UpdateProjectStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectStream, a, b2);
      }
      static $() {
        return ["UpdateProjectStream"];
      }
    };
    AskQuestionParams = class _AskQuestionParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.title = "";
        this.questions = [];
        this.runAsync = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams, a, b2);
      }
      static $() {
        return ["AskQuestionParams|1 title 9|2 questions #0*|3 run_async 8", AskQuestionParams_Question];
      }
    };
    AskQuestionParams_Question = class _AskQuestionParams_Question extends __protoMessage3111 {
      constructor(data) {
        super();
        this.id = "";
        this.prompt = "";
        this.options = [];
        this.allowMultiple = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams_Question().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams_Question().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams_Question().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams_Question, a, b2);
      }
      static $() {
        return ["AskQuestionParams.Question|1 id 9|2 prompt 9|3 options #0*|4 allow_multiple 8", AskQuestionParams_Option];
      }
    };
    AskQuestionParams_Option = class _AskQuestionParams_Option extends __protoMessage3111 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams_Option().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams_Option().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams_Option().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams_Option, a, b2);
      }
      static $() {
        return ["AskQuestionParams.Option|1 id 9|2 label 9"];
      }
    };
    AskQuestionResult2 = class _AskQuestionResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.answers = [];
        this.isAsync = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionResult, a, b2);
      }
      static $() {
        return ["AskQuestionResult|1 answers #0*|2 is_async 8", AskQuestionResult_Answer];
      }
    };
    AskQuestionResult_Answer = class _AskQuestionResult_Answer extends __protoMessage3111 {
      constructor(data) {
        super();
        this.questionId = "";
        this.selectedOptionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionResult_Answer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionResult_Answer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionResult_Answer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionResult_Answer, a, b2);
      }
      static $() {
        return ["AskQuestionResult.Answer|1 question_id 9|2 selected_option_ids 9*|3 freeform_text 9?"];
      }
    };
    AskQuestionStream = class _AskQuestionStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionStream, a, b2);
      }
      static $() {
        return ["AskQuestionStream|1 params #0", AskQuestionParams];
      }
    };
    SwitchModeParams = class _SwitchModeParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeParams, a, b2);
      }
      static $() {
        return ["SwitchModeParams|1 from_mode_id 9|2 to_mode_id 9|3 explanation 9?"];
      }
    };
    SwitchModeResult2 = class _SwitchModeResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        this.autoApproved = false;
        this.userApproved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeResult, a, b2);
      }
      static $() {
        return ["SwitchModeResult|1 from_mode_id 9|2 to_mode_id 9|3 auto_approved 8|4 user_approved 8"];
      }
    };
    SwitchModeStream = class _SwitchModeStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeStream, a, b2);
      }
      static $() {
        return ["SwitchModeStream|1 params #0", SwitchModeParams];
      }
    };
    ComputerUseParams = class _ComputerUseParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseParams, a, b2);
      }
      static $() {
        return ["ComputerUseParams|1 actions #0*", ComputerUseAction];
      }
    };
    ComputerUseResult2 = class _ComputerUseResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseResult, a, b2);
      }
      static $() {
        return ["ComputerUseResult|1 success #0 result|2 error #1 result", ComputerUseSuccess, ComputerUseError];
      }
    };
    ComputerUseStream = class _ComputerUseStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseStream, a, b2);
      }
      static $() {
        return ["ComputerUseStream|1 params #0", ComputerUseParams];
      }
    };
    WriteShellStdinStream = class _WriteShellStdinStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinStream, a, b2);
      }
      static $() {
        return ["WriteShellStdinStream|1 params #0", WriteShellStdinArgs];
      }
    };
    WebFetchParams = class _WebFetchParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchParams, a, b2);
      }
      static $() {
        return ["WebFetchParams|1 url 9"];
      }
    };
    WebFetchResult2 = class _WebFetchResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchResult, a, b2);
      }
      static $() {
        return ["WebFetchResult|1 url 9|2 markdown 9?|3 error 9?"];
      }
    };
    WebFetchStream = class _WebFetchStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchStream, a, b2);
      }
      static $() {
        return ["WebFetchStream|1 params #0", WebFetchParams];
      }
    };
    ReportBugfixResultsParams = class _ReportBugfixResultsParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.summary = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsParams, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsParams|1 summary 9|2 results #0*", BugfixResultItem];
      }
    };
    ReportBugfixResultsResult2 = class _ReportBugfixResultsResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsResult, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsResult|1 success #0 result|2 error #1 result", ReportBugfixResultsSuccess, ReportBugfixResultsError];
      }
    };
    ReportBugfixResultsStream = class _ReportBugfixResultsStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsStream, a, b2);
      }
      static $() {
        return ["ReportBugfixResultsStream|1 params #0", ReportBugfixResultsParams];
      }
    };
    McpAuthParams = class _McpAuthParams extends __protoMessage3111 {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthParams, a, b2);
      }
      static $() {
        return ["McpAuthParams|1 server_identifier 9"];
      }
    };
    McpAuthResult2 = class _McpAuthResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthResult, a, b2);
      }
      static $() {
        return ["McpAuthResult|1 success 8|2 message 9"];
      }
    };
    McpAuthStream = class _McpAuthStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthStream, a, b2);
      }
      static $() {
        return ["McpAuthStream"];
      }
    };
    ConnectScmParams = class _ConnectScmParams extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmParams, a, b2);
      }
      static $() {
        return ["ConnectScmParams|1 github #0|2 provider 9?|3 provider_instance 9?|4 reconnect 8?|5 instance_host 9?", ConnectScmGithub2];
      }
    };
    ConnectScmGithub2 = class _ConnectScmGithub extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithub().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithub().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithub().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithub, a, b2);
      }
      static $() {
        return ["ConnectScmGithub|1 repository #0|2 ghe_application 9?", ConnectScmGithubRepository2];
      }
    };
    ConnectScmGithubRepository2 = class _ConnectScmGithubRepository extends __protoMessage3111 {
      constructor(data) {
        super();
        this.owner = "";
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithubRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithubRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithubRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithubRepository, a, b2);
      }
      static $() {
        return ["ConnectScmGithubRepository|1 owner 9|2 repo 9"];
      }
    };
    ConnectScmResult2 = class _ConnectScmResult extends __protoMessage3111 {
      constructor(data) {
        super();
        this.success = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmResult, a, b2);
      }
      static $() {
        return ["ConnectScmResult|1 success 8|2 message 9"];
      }
    };
    ConnectScmStream = class _ConnectScmStream extends __protoMessage3111 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmStream, a, b2);
      }
      static $() {
        return ["ConnectScmStream"];
      }
    };