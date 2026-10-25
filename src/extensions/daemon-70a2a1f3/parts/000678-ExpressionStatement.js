BugReportAgentHostModuleServe = class _BugReportAgentHostModuleServe extends __protoMessage3140 {
      constructor(data) {
        super();
        this.generation = "";
        this.source = "";
        this.channel = "";
        this.cause = "";
        this.sinceUnixMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugReportAgentHostModuleServe().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugReportAgentHostModuleServe().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugReportAgentHostModuleServe().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReportAgentHostModuleServe, a, b2);
      }
      static $() {
        return ["BugReportAgentHostModuleServe|1 generation 9|2 source 9|3 channel 9|4 commit 9?|5 built 9?|6 cause 9|7 since_unix_ms 1"];
      }
    };
    ReportBugRequest = class _ReportBugRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.bug = "";
        this.bugType = ReportBugRequest_BugType.UNSPECIFIED;
        this.contactEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugRequest, a, b2);
      }
      static $() {
        return ["ReportBugRequest|1 bug 9|2 bug_type #0|3 context #1|4 contact_email 9", ReportBugRequest_BugType, BugContext];
      }
    };
    ReportBugRequest_BugType = enumType2(proto3, __protoPackage149, "ReportBugRequest.BugType", [[0, "UNSPECIFIED"], [1, "LOW"], [2, "MEDIUM"], [3, "URGENT"], [4, "CRASH"], [5, "CONNECTION_ERROR"], [6, "IDEA"], [7, "MISC_AUTOMATIC_ERROR"]], 1);
    ReportBugResponse = class _ReportBugResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugResponse, a, b2);
      }
      static $() {
        return ["ReportBugResponse"];
      }
    };
    FixMarkersRequest = class _FixMarkersRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.markers = [];
        this.iterationNumber = 0;
        this.sequenceId = "";
        this.userInstruction = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest, a, b2);
      }
      static $() {
        return ["FixMarkersRequest|1 markers #0*|2 model_details #1|3 iteration_number 5|4 sequence_id 9|5 user_instruction 9", FixMarkersRequest_Marker, ModelDetails];
      }
    };
    FixMarkersRequest_Marker = class _FixMarkersRequest_Marker extends __protoMessage3140 {
      constructor(data) {
        super();
        this.lines = [];
        this.startLine = 0;
        this.endLineInclusive = 0;
        this.message = "";
        this.relativeWorkspacePath = "";
        this.relatedInformation = [];
        this.contextRanges = [];
        this.ancestorTypeDefinitions = [];
        this.insertedSymbolTypes = [];
        this.quickFixes = [];
        this.startColumn = 0;
        this.endColumnInclusive = 0;
        this.classInformation = [];
        this.functionSignatures = [];
        this.snapshot = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker|1 lines 9*|2 start_line 5|3 end_line_inclusive 5|4 message 9|5 relative_workspace_path 9|6 related_information #0*|7 context_ranges #1*|8 ancestor_type_definitions #2*|9 inserted_symbol_types #3*|10 quick_fixes #4*|11 start_column 5|12 end_column_inclusive 5|13 class_information #5*|14 function_signatures #6*|15 snapshot 5", FixMarkersRequest_Marker_RelatedInformation, FixMarkersRequest_Marker_ContextRange, FixMarkersRequest_Marker_AncestorTypeDefinition, FixMarkersRequest_Marker_InsertedSymbolType, FixMarkersRequest_Marker_QuickFix, FixMarkersRequest_Marker_ClassInformation, FixMarkersRequest_Marker_FunctionSignature];
      }
    };
    FixMarkersRequest_Marker_RelatedInformation = class _FixMarkersRequest_Marker_RelatedInformation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.relativeWorkspacePath = "";
        this.relevantLines = [];
        this.startLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_RelatedInformation, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.RelatedInformation|1 message 9|2 relative_workspace_path 9|3 relevant_lines 9*|4 start_line 5"];
      }
    };
    FixMarkersRequest_Marker_ContextRange = class _FixMarkersRequest_Marker_ContextRange extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_ContextRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_ContextRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_ContextRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ContextRange, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ContextRange|1 start_line 5|2 end_line_inclusive 5"];
      }
    };
    FixMarkersRequest_Marker_AncestorTypeDefinition = class _FixMarkersRequest_Marker_AncestorTypeDefinition extends __protoMessage3140 {
      constructor(data) {
        super();
        this.name = "";
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_AncestorTypeDefinition, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.AncestorTypeDefinition|1 name 9|2 relative_workspace_path 9|3 start_line 5|4 lines 9*"];
      }
    };
    FixMarkersRequest_Marker_InsertedSymbolType = class _FixMarkersRequest_Marker_InsertedSymbolType extends __protoMessage3140 {
      constructor(data) {
        super();
        this.symbolName = "";
        this.symbolType = "";
        this.relativeWorkspacePath = "";
        this.symbolLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_InsertedSymbolType, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.InsertedSymbolType|1 symbol_name 9|2 symbol_type 9|3 relative_workspace_path 9|4 symbol_line 5"];
      }
    };
    FixMarkersRequest_Marker_QuickFix = class _FixMarkersRequest_Marker_QuickFix extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_QuickFix().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_QuickFix().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_QuickFix().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_QuickFix, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.QuickFix|1 message 9|2 kind 9|3 is_preferred 8|4 edits #0*", FixMarkersRequest_Marker_QuickFix_Edit];
      }
    };
    FixMarkersRequest_Marker_QuickFix_Edit = class _FixMarkersRequest_Marker_QuickFix_Edit extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.endLineInclusive = 0;
        this.deletedLines = [];
        this.addLines = [];
        this.snapshot = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_QuickFix_Edit, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.QuickFix.Edit|1 relative_workspace_path 9|2 start_line 5|3 end_line_inclusive 5|4 deleted_lines 9*|5 add_lines 9*|6 snapshot 5"];
      }
    };
    FixMarkersRequest_Marker_ClassInformation = class _FixMarkersRequest_Marker_ClassInformation extends __protoMessage3140 {
      constructor(data) {
        super();
        this.className = "";
        this.startLine = 0;
        this.topLevelLines = [];
        this.lines = [];
        this.constructors = [];
        this.detail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ClassInformation, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ClassInformation|1 class_name 9|2 start_line 5|3 top_level_lines 5*|4 lines 9*|5 constructors #0*|6 detail 9", FixMarkersRequest_Marker_ClassInformation_Constructor];
      }
    };
    FixMarkersRequest_Marker_ClassInformation_Constructor = class _FixMarkersRequest_Marker_ClassInformation_Constructor extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ClassInformation_Constructor, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.ClassInformation.Constructor|1 start_line 5|2 end_line_inclusive 5"];
      }
    };
    FixMarkersRequest_Marker_FunctionSignature = class _FixMarkersRequest_Marker_FunctionSignature extends __protoMessage3140 {
      constructor(data) {
        super();
        this.label = "";
        this.documentation = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_FunctionSignature, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.FunctionSignature|1 label 9|2 documentation 9|3 parameters #0*", FixMarkersRequest_Marker_FunctionSignature_FunctionParameter];
      }
    };
    FixMarkersRequest_Marker_FunctionSignature_FunctionParameter = class _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter extends __protoMessage3140 {
      constructor(data) {
        super();
        this.label = "";
        this.documentation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_FunctionSignature_FunctionParameter, a, b2);
      }
      static $() {
        return ["FixMarkersRequest.Marker.FunctionSignature.FunctionParameter|1 label 9|2 documentation 9"];
      }
    };
    FixMarkersResponse = class _FixMarkersResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.changes = [];
        this.success = false;
        this.iterationNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersResponse, a, b2);
      }
      static $() {
        return ["FixMarkersResponse|1 relative_workspace_path 9|2 changes #0*|3 success 8|4 iteration_number 5", FixMarkersResponse_Change];
      }
    };
    FixMarkersResponse_Change = class _FixMarkersResponse_Change extends __protoMessage3140 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineExclusive = 0;
        this.deletedLines = [];
        this.addLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixMarkersResponse_Change().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixMarkersResponse_Change().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixMarkersResponse_Change().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersResponse_Change, a, b2);
      }
      static $() {
        return ["FixMarkersResponse.Change|1 start_line 5|2 end_line_exclusive 5|3 deleted_lines 9*|4 add_lines 9*"];
      }
    };
    StreamLintRequest = class _StreamLintRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.badNotifications = [];
        this.lintRules = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamLintRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamLintRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamLintRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLintRequest, a, b2);
      }
      static $() {
        return ["StreamLintRequest|1 current_file #0|2 conversation #1*|3 repositories #2*|4 explicit_context #3|5 workspace_root_path 9?|6 query 9|7 code_blocks #4*|9 model_details #5|10 documentation_identifiers 9*|11 bad_notifications 9*|12 lint_rules 9", CurrentFileInfo, ConversationMessage, RepositoryInfo, ExplicitContext, CodeBlock, ModelDetails];
      }
    };
    ReportGroundTruthCandidateRequest = class _ReportGroundTruthCandidateRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.timeSinceCompletedActionMs = 0;
        this.featureType = FeatureType.UNSPECIFIED;
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.linesAboveAndBelow = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportGroundTruthCandidateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportGroundTruthCandidateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportGroundTruthCandidateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGroundTruthCandidateRequest, a, b2);
      }
      static $() {
        return ["ReportGroundTruthCandidateRequest|1 request_id 9|2 time_since_completed_action_ms 5|3 feature_type #0|4 relative_workspace_path 9|5 contents 9|6 selection_in_question #1|7 lines_above_and_below 5", FeatureType, LineRange];
      }
    };
    ReportGroundTruthCandidateResponse = class _ReportGroundTruthCandidateResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportGroundTruthCandidateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportGroundTruthCandidateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportGroundTruthCandidateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGroundTruthCandidateResponse, a, b2);
      }
      static $() {
        return ["ReportGroundTruthCandidateResponse"];
      }
    };
    ReportCmdKFateRequest = class _ReportCmdKFateRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.requestId = "";
        this.fate = ReportCmdKFateRequest_Fate.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportCmdKFateRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportCmdKFateRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportCmdKFateRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCmdKFateRequest, a, b2);
      }
      static $() {
        return ["ReportCmdKFateRequest|1 request_id 9|2 fate #0", ReportCmdKFateRequest_Fate];
      }
    };
    ReportCmdKFateRequest_Fate = enumType2(proto3, __protoPackage149, "ReportCmdKFateRequest.Fate", [[0, "UNSPECIFIED"], [1, "CANCELLED"], [2, "ACCEPTED"], [3, "REJECTED"], [4, "FOLLOWED_UP"], [5, "REPROMPTED"]], 1);
    ReportCmdKFateResponse = class _ReportCmdKFateResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportCmdKFateResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportCmdKFateResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportCmdKFateResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCmdKFateResponse, a, b2);
      }
      static $() {
        return ["ReportCmdKFateResponse"];
      }
    };
    GetFilesForComposerRequest = class _GetFilesForComposerRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.conversation = [];
        this.files = [];
        this.contextResults = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFilesForComposerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFilesForComposerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFilesForComposerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilesForComposerRequest, a, b2);
      }
      static $() {
        return ["GetFilesForComposerRequest|1 conversation #0*|2 files #1*|3 rerank_results 8?|4 file_search_results #2 context_results|5 code_search_results #3 context_results|6 rerank_results_v2 8?|7 long_context_mode 8?|8 is_eval 8?|9 request_id 9?|10 model_details #4", ConversationMessage, CurrentFileInfo, FullFileSearchResult, CodeSearchResult, ModelDetails];
      }
    };
    GetFilesForComposerResponse = class _GetFilesForComposerResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.relativeWorkspacePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFilesForComposerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFilesForComposerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFilesForComposerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilesForComposerResponse, a, b2);
      }
      static $() {
        return ["GetFilesForComposerResponse|1 relative_workspace_paths 9*"];
      }
    };
    ComposerEnhancerClientMessage = class _ComposerEnhancerClientMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerClientMessage, a, b2);
      }
      static $() {
        return ["ComposerEnhancerClientMessage|1 request #0 message|2 tool_result #1 message", ComposerEnhancerRequest, ComposerEnhancerToolResult];
      }
    };
    ComposerEnhancerServerMessage = class _ComposerEnhancerServerMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerServerMessage, a, b2);
      }
      static $() {
        return ["ComposerEnhancerServerMessage|1 response #0 message|2 tool_call #1 message", ComposerEnhancerResponse, ComposerEnhancerToolCall];
      }
    };
    ComposerEnhancerRequest = class _ComposerEnhancerRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.inputText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerRequest, a, b2);
      }
      static $() {
        return ["ComposerEnhancerRequest|1 input_text 9|2 composer_id 9?"];
      }
    };
    ComposerEnhancerResponse = class _ComposerEnhancerResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.improvedText = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerResponse, a, b2);
      }
      static $() {
        return ["ComposerEnhancerResponse|1 improved_text 9|2 is_final 8"];
      }
    };
    ComposerEnhancerToolCall = class _ComposerEnhancerToolCall extends __protoMessage3140 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.toolArgs = "";
        this.toolIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerToolCall, a, b2);
      }
      static $() {
        return ["ComposerEnhancerToolCall|1 tool_call_id 9|2 tool_name 9|3 tool_args 9|4 tool_index 5"];
      }
    };
    ComposerEnhancerToolResult = class _ComposerEnhancerToolResult extends __protoMessage3140 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.result = "";
        this.isError = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerEnhancerToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerEnhancerToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerEnhancerToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerToolResult, a, b2);
      }
      static $() {
        return ["ComposerEnhancerToolResult|1 tool_call_id 9|2 result 9|3 is_error 8"];
      }
    };
    FindBugsRequest = class _FindBugsRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FindBugsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FindBugsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FindBugsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsRequest, a, b2);
      }
      static $() {
        return ["FindBugsRequest|1 current_file #0|2 model_details #1", CurrentFileInfo, ModelDetails];
      }
    };
    FindBugsResponse = class _FindBugsResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FindBugsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FindBugsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FindBugsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsResponse, a, b2);
      }
      static $() {
        return ["FindBugsResponse|1 bug #0?", FindBugsResponse_Bug];
      }
    };
    FindBugsResponse_Bug = class _FindBugsResponse_Bug extends __protoMessage3140 {
      constructor(data) {
        super();
        this.description = "";
        this.lineNumber = 0;
        this.confidence = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FindBugsResponse_Bug().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FindBugsResponse_Bug().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FindBugsResponse_Bug().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsResponse_Bug, a, b2);
      }
      static $() {
        return ["FindBugsResponse.Bug|1 description 9|2 line_number 5|3 confidence 2"];
      }
    };
    WriteGitCommitMessageRequest = class _WriteGitCommitMessageRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.diffs = [];
        this.previousCommitMessages = [];
        this.credentials = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteGitCommitMessageRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteGitCommitMessageRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteGitCommitMessageRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitCommitMessageRequest, a, b2);
      }
      static $() {
        return ["WriteGitCommitMessageRequest|1 diffs 9*|2 previous_commit_messages 9*|3 explicit_context #0|4 api_key_credentials #1 credentials|5 azure_credentials #2 credentials|6 bedrock_credentials #3 credentials", ExplicitContext, ApiKeyCredentials, AzureCredentials, BedrockCredentials];
      }
    };
    WriteGitCommitMessageResponse = class _WriteGitCommitMessageResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.commitMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteGitCommitMessageResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteGitCommitMessageResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteGitCommitMessageResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitCommitMessageResponse, a, b2);
      }
      static $() {
        return ["WriteGitCommitMessageResponse|1 commit_message 9"];
      }
    };