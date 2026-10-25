"use strict";

    init_esm2();
    init_compact();
    __protoPackage23 = "aiserver.v1.";
    __protoMessage323 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage23;
      }
    };
    LintSeverity = enumType2(proto3, __protoPackage23, "LintSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFO"], [4, "HINT"], [5, "AI"]], 1);
    FeatureType = enumType2(proto3, __protoPackage23, "FeatureType", [[0, "UNSPECIFIED"], [1, "EDIT"], [2, "GENERATE"], [3, "INLINE_LONG_COMPLETION"]], 1);
    EmbeddingModel = enumType2(proto3, __protoPackage23, "EmbeddingModel", [[0, "UNSPECIFIED"], [1, "VOYAGE_CODE_2"], [2, "TEXT_EMBEDDINGS_LARGE_3"], [3, "QWEN_1_5B_CUSTOM"], [4, "MOCK_CHUNKER_ERROR"], [5, "QWEN_1_5B_0618_CUSTOM"], [6, "QWEN_1_5B_0618_FP8_MM_CUSTOM"]], 1);
    CursorPosition = class _CursorPosition extends __protoMessage323 {
      constructor(data) {
        super();
        this.line = 0;
        this.column = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPosition, a, b2);
      }
      static $() {
        return ["CursorPosition|1 line 5|2 column 5"];
      }
    };
    EnvironmentInfo = class _EnvironmentInfo extends __protoMessage323 {
      constructor(data) {
        super();
        this.workspaceUris = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnvironmentInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnvironmentInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnvironmentInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentInfo, a, b2);
      }
      static $() {
        return ["EnvironmentInfo|1 exthost_platform 9?|2 exthost_arch 9?|3 exthost_release 9?|4 exthost_shell 9?|5 local_timestamp 9?|6 workspace_uris 9*|7 cursor_version 9?|8 is_remote 8?|9 local_os_type 9?|10 home_directory 9?|11 local_timezone 9?"];
      }
    };
    SelectionWithOrientation = class _SelectionWithOrientation extends __protoMessage323 {
      constructor(data) {
        super();
        this.selectionStartLineNumber = 0;
        this.selectionStartColumn = 0;
        this.positionLineNumber = 0;
        this.positionColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectionWithOrientation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectionWithOrientation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectionWithOrientation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectionWithOrientation, a, b2);
      }
      static $() {
        return ["SelectionWithOrientation|1 selection_start_line_number 5|2 selection_start_column 5|3 position_line_number 5|4 position_column 5"];
      }
    };
    GetDiffRequest = class _GetDiffRequest extends __protoMessage323 {
      constructor(data) {
        super();
        this.cwd = "";
        this.ref = "";
        this.baseRef = "";
        this.mergeBase = false;
        this.targetPaths = [];
        this.maxUntrackedFiles = 0;
        this.submoduleRecurseDepth = 0;
        this.includeSpaceChanges = false;
        this.committedOnly = false;
        this.computePatchId = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffRequest, a, b2);
      }
      static $() {
        return ["GetDiffRequest|1 cwd 9|2 ref 9|3 base_ref 9|4 merge_base 8|5 target_paths 9*|6 unified_context_lines 5?|7 max_untracked_files 5|9 submodule_recurse_depth 5|10 include_space_changes 8|11 committed_only 8|12 compute_patch_id 8|13 return_head_sha 8?|14 max_response_bytes 5?|15 max_files_with_contents 13?|16 max_content_bytes 13?|8 output_format #0?", GetDiffRequest_OutputFormat];
      }
    };
    GetDiffRequest_OutputFormat = enumType2(proto3, __protoPackage23, "GetDiffRequest.OutputFormat", [[0, "UNSPECIFIED"], [1, "NAME_STATUS"], [2, "NAME_STATUS_AND_NUMSTAT"], [3, "FILE_DIFFS"], [4, "DIFFS_WITH_BEFORE_AND_AFTER"]], 1);
    GetDiffResponse = class _GetDiffResponse extends __protoMessage323 {
      constructor(data) {
        super();
        this.submoduleDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffResponse, a, b2);
      }
      static $() {
        return ["GetDiffResponse|1 diff #0|2 submodule_diffs #1*|3 patch_id 9?|4 head_sha 9?|5 has_uncommitted_changes 8?", GitDiff, GetDiffResponse_SubmoduleDiff];
      }
    };
    GetDiffResponse_SubmoduleDiff = class _GetDiffResponse_SubmoduleDiff extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativePath = "";
        this.errored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDiffResponse_SubmoduleDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDiffResponse_SubmoduleDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDiffResponse_SubmoduleDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffResponse_SubmoduleDiff, a, b2);
      }
      static $() {
        return ["GetDiffResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", GitDiff];
      }
    };
    SimplestRange = class _SimplestRange extends __protoMessage323 {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimplestRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimplestRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimplestRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimplestRange, a, b2);
      }
      static $() {
        return ["SimplestRange|1 start_line 5|2 end_line_inclusive 5"];
      }
    };
    GitDiff = class _GitDiff extends __protoMessage323 {
      constructor(data) {
        super();
        this.diffs = [];
        this.diffType = GitDiff_DiffType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitDiff, a, b2);
      }
      static $() {
        return ["GitDiff|1 diffs #0*|2 diff_type #1|3 file_contents_omitted 8?", FileDiff, GitDiff_DiffType];
      }
    };
    GitDiff_DiffType = enumType2(proto3, __protoPackage23, "GitDiff.DiffType", [[0, "UNSPECIFIED"], [1, "DIFF_TO_HEAD"], [2, "DIFF_FROM_BRANCH_TO_MAIN"]], 1);
    FileDiff = class _FileDiff extends __protoMessage323 {
      constructor(data) {
        super();
        this.added = 0;
        this.removed = 0;
        this.from = "";
        this.to = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileDiff, a, b2);
      }
      static $() {
        return ["FileDiff|4 added 5|5 removed 5|1 from 9|2 to 9|3 chunks #0*|6 before_file_contents 9?|7 after_file_contents 9?|8 is_generated 8?|9 old_mode 9?|10 new_mode 9?", FileDiff_Chunk];
      }
    };
    FileDiff_Chunk = class _FileDiff_Chunk extends __protoMessage323 {
      constructor(data) {
        super();
        this.content = "";
        this.lines = [];
        this.oldStart = 0;
        this.oldLines = 0;
        this.newStart = 0;
        this.newLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileDiff_Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileDiff_Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileDiff_Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileDiff_Chunk, a, b2);
      }
      static $() {
        return ["FileDiff.Chunk|1 content 9|2 lines 9*|3 old_start 5|4 old_lines 5|5 new_start 5|6 new_lines 5"];
      }
    };
    SimpleRange = class _SimpleRange extends __protoMessage323 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumberInclusive = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimpleRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimpleRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimpleRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleRange, a, b2);
      }
      static $() {
        return ["SimpleRange|1 start_line_number 5|2 start_column 5|3 end_line_number_inclusive 5|4 end_column 5"];
      }
    };
    CmdKDebugInfo = class _CmdKDebugInfo extends __protoMessage323 {
      constructor(data) {
        super();
        this.remoteUrl = "";
        this.commitId = "";
        this.gitPatch = "";
        this.unsavedFiles = [];
        this.unixTimestampMs = 0;
        this.openEditors = [];
        this.fileDiffHistories = [];
        this.branchName = "";
        this.branchNotes = "";
        this.branchNotesRich = "";
        this.globalNotes = "";
        this.pastThoughts = [];
        this.baseBranchName = "";
        this.baseBranchCommitId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKDebugInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKDebugInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKDebugInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKDebugInfo, a, b2);
      }
      static $() {
        return ["CmdKDebugInfo|1 remote_url 9|2 commit_id 9|3 git_patch 9|4 unsaved_files #0*|5 unix_timestamp_ms 1|6 open_editors #1*|7 file_diff_histories #2*|8 branch_name 9|9 branch_notes 9|12 branch_notes_rich 9|10 global_notes 9|11 past_thoughts #3*|13 base_branch_name 9|14 base_branch_commit_id 9", CmdKDebugInfo_UnsavedFiles, CmdKDebugInfo_OpenEditor, CmdKDebugInfo_CppFileDiffHistory, CmdKDebugInfo_PastThought];
      }
    };
    CmdKDebugInfo_UnsavedFiles = class _CmdKDebugInfo_UnsavedFiles extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKDebugInfo_UnsavedFiles().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKDebugInfo_UnsavedFiles().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKDebugInfo_UnsavedFiles().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKDebugInfo_UnsavedFiles, a, b2);
      }
      static $() {
        return ["CmdKDebugInfo.UnsavedFiles|1 relative_workspace_path 9|2 contents 9"];
      }
    };
    CmdKDebugInfo_OpenEditor = class _CmdKDebugInfo_OpenEditor extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.editorGroupIndex = 0;
        this.editorGroupId = 0;
        this.isActive = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKDebugInfo_OpenEditor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKDebugInfo_OpenEditor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKDebugInfo_OpenEditor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKDebugInfo_OpenEditor, a, b2);
      }
      static $() {
        return ["CmdKDebugInfo.OpenEditor|1 relative_workspace_path 9|2 editor_group_index 5|3 editor_group_id 5|4 is_active 8"];
      }
    };
    CmdKDebugInfo_CppFileDiffHistory = class _CmdKDebugInfo_CppFileDiffHistory extends __protoMessage323 {
      constructor(data) {
        super();
        this.fileName = "";
        this.diffHistory = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKDebugInfo_CppFileDiffHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKDebugInfo_CppFileDiffHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKDebugInfo_CppFileDiffHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKDebugInfo_CppFileDiffHistory, a, b2);
      }
      static $() {
        return ["CmdKDebugInfo.CppFileDiffHistory|1 file_name 9|2 diff_history 9*"];
      }
    };
    CmdKDebugInfo_PastThought = class _CmdKDebugInfo_PastThought extends __protoMessage323 {
      constructor(data) {
        super();
        this.text = "";
        this.timeInUnixSeconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CmdKDebugInfo_PastThought().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CmdKDebugInfo_PastThought().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CmdKDebugInfo_PastThought().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKDebugInfo_PastThought, a, b2);
      }
      static $() {
        return ["CmdKDebugInfo.PastThought|1 text 9|2 time_in_unix_seconds 1"];
      }
    };
    LineRange = class _LineRange extends __protoMessage323 {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LineRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LineRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LineRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LineRange, a, b2);
      }
      static $() {
        return ["LineRange|1 start_line_number 5|2 end_line_number_inclusive 5"];
      }
    };
    CursorRange = class _CursorRange extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorRange, a, b2);
      }
      static $() {
        return ["CursorRange|1 start_position #0|2 end_position #0", CursorPosition];
      }
    };
    DetailedLine = class _DetailedLine extends __protoMessage323 {
      constructor(data) {
        super();
        this.text = "";
        this.lineNumber = 0;
        this.isSignature = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DetailedLine().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DetailedLine().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DetailedLine().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetailedLine, a, b2);
      }
      static $() {
        return ["DetailedLine|1 text 9|2 line_number 2|3 is_signature 8"];
      }
    };
    CodeBlock = class _CodeBlock extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.detailedLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeBlock, a, b2);
      }
      static $() {
        return ["CodeBlock|1 relative_workspace_path 9|2 file_contents 9?|9 file_contents_length 5?|3 range #0|4 contents 9|5 signatures #1|6 override_contents 9?|7 original_contents 9?|8 detailed_lines #2*|10 file_git_context #3", CursorRange, CodeBlock_Signatures, DetailedLine, FileGit];
      }
    };
    CodeBlock_Signatures = class _CodeBlock_Signatures extends __protoMessage323 {
      constructor(data) {
        super();
        this.ranges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeBlock_Signatures().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeBlock_Signatures().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeBlock_Signatures().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeBlock_Signatures, a, b2);
      }
      static $() {
        return ["CodeBlock.Signatures|1 ranges #0*", CursorRange];
      }
    };
    GitCommit = class _GitCommit extends __protoMessage323 {
      constructor(data) {
        super();
        this.commit = "";
        this.author = "";
        this.date = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GitCommit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GitCommit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GitCommit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitCommit, a, b2);
      }
      static $() {
        return ["GitCommit|1 commit 9|2 author 9|3 date 9|4 message 9"];
      }
    };
    FileGit = class _FileGit extends __protoMessage323 {
      constructor(data) {
        super();
        this.commits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileGit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileGit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileGit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileGit, a, b2);
      }
      static $() {
        return ["FileGit|1 commits #0*", GitCommit];
      }
    };
    File2 = class _File extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_File, a, b2);
      }
      static $() {
        return ["File|1 relative_workspace_path 9|2 contents 9|3 file_git_context #0", FileGit];
      }
    };
    Diagnostic2 = class _Diagnostic extends __protoMessage323 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = Diagnostic_DiagnosticSeverity.UNSPECIFIED;
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Diagnostic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Diagnostic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Diagnostic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Diagnostic, a, b2);
      }
      static $() {
        return ["Diagnostic|1 message 9|2 range #0|3 severity #1|4 related_information #2*", CursorRange, Diagnostic_DiagnosticSeverity, Diagnostic_RelatedInformation];
      }
    };
    Diagnostic_DiagnosticSeverity = enumType2(proto3, __protoPackage23, "Diagnostic.DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
    Diagnostic_RelatedInformation = class _Diagnostic_RelatedInformation extends __protoMessage323 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Diagnostic_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Diagnostic_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Diagnostic_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Diagnostic_RelatedInformation, a, b2);
      }
      static $() {
        return ["Diagnostic.RelatedInformation|1 message 9|2 range #0", CursorRange];
      }
    };
    Lint = class _Lint extends __protoMessage323 {
      constructor(data) {
        super();
        this.message = "";
        this.severity = LintSeverity.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Lint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Lint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Lint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Lint, a, b2);
      }
      static $() {
        return ["Lint|1 message 9|2 range #0|3 severity #1", SimpleRange, LintSeverity];
      }
    };
    BM25Chunk = class _BM25Chunk extends __protoMessage323 {
      constructor(data) {
        super();
        this.content = "";
        this.score = 0;
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BM25Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BM25Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BM25Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BM25Chunk, a, b2);
      }
      static $() {
        return ["BM25Chunk|1 content 9|2 range #0|3 score 5|4 relative_path 9", SimplestRange];
      }
    };
    CurrentFileInfo = class _CurrentFileInfo extends __protoMessage323 {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.relyOnFilesync = false;
        this.cells = [];
        this.topChunks = [];
        this.contentsStartAtLine = 0;
        this.dataframes = [];
        this.totalNumberOfLines = 0;
        this.languageId = "";
        this.diagnostics = [];
        this.cellStartLines = [];
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileInfo, a, b2);
      }
      static $() {
        return ["CurrentFileInfo|1 relative_workspace_path 9|2 contents 9|18 rely_on_filesync 8|17 sha_256_hash 9?|16 cells #0*|10 top_chunks #1*|9 contents_start_at_line 5|3 cursor_position #2|4 dataframes #3*|8 total_number_of_lines 5|5 language_id 9|6 selection #4|11 alternative_version_id 5?|7 diagnostics #5*|14 file_version 5?|15 cell_start_lines 5*|19 workspace_root_path 9|20 line_ending 9?", CurrentFileInfo_NotebookCell, BM25Chunk, CursorPosition, DataframeInfo, CursorRange, Diagnostic2];
      }
    };
    CurrentFileInfo_NotebookCell = class _CurrentFileInfo_NotebookCell extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFileInfo_NotebookCell().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFileInfo_NotebookCell().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFileInfo_NotebookCell().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileInfo_NotebookCell, a, b2);
      }
      static $() {
        return ["CurrentFileInfo.NotebookCell"];
      }
    };
    AzureState = class _AzureState extends __protoMessage323 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.baseUrl = "";
        this.deployment = "";
        this.useAzure = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AzureState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AzureState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AzureState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AzureState, a, b2);
      }
      static $() {
        return ["AzureState|1 api_key 9|2 base_url 9|3 deployment 9|4 use_azure 8"];
      }
    };
    BedrockState = class _BedrockState extends __protoMessage323 {
      constructor(data) {
        super();
        this.accessKey = "";
        this.secretKey = "";
        this.region = "";
        this.useBedrock = false;
        this.sessionToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BedrockState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BedrockState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BedrockState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BedrockState, a, b2);
      }
      static $() {
        return ["BedrockState|1 access_key 9|2 secret_key 9|3 region 9|4 use_bedrock 8|5 session_token 9"];
      }
    };
    ModelDetails = class _ModelDetails extends __protoMessage323 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelDetails, a, b2);
      }
      static $() {
        return ["ModelDetails|1 model_name 9?|2 api_key 9?|3 enable_ghost_mode 8?|4 azure_state #0?|5 enable_slow_pool 8?|6 openai_api_base_url 9?|7 bedrock_state #1?|8 max_mode 8?", AzureState, BedrockState];
      }
    };
    CloudAgentModelSelection = class _CloudAgentModelSelection extends __protoMessage323 {
      constructor(data) {
        super();
        this.modelId = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentModelSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentModelSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentModelSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentModelSelection, a, b2);
      }
      static $() {
        return ["CloudAgentModelSelection|1 model_id 9|2 parameters #0*|3 max_mode 8?", CloudAgentModelSelection_ParameterValue];
      }
    };
    CloudAgentModelSelection_ParameterValue = class _CloudAgentModelSelection_ParameterValue extends __protoMessage323 {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentModelSelection_ParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentModelSelection_ParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentModelSelection_ParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentModelSelection_ParameterValue, a, b2);
      }
      static $() {
        return ["CloudAgentModelSelection.ParameterValue|1 id 9|2 value 9"];
      }
    };
    ModelInfo = class _ModelInfo extends __protoMessage323 {
      constructor(data) {
        super();
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelInfo, a, b2);
      }
      static $() {
        return ["ModelInfo|1 model_name 9"];
      }
    };
    DataframeInfo = class _DataframeInfo extends __protoMessage323 {
      constructor(data) {
        super();
        this.name = "";
        this.shape = "";
        this.dataDimensionality = 0;
        this.columns = [];
        this.rowCount = 0;
        this.indexColumn = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DataframeInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DataframeInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DataframeInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DataframeInfo, a, b2);
      }
      static $() {
        return ["DataframeInfo|1 name 9|2 shape 9|3 data_dimensionality 5|6 columns #0*|7 row_count 5|8 index_column 9", DataframeInfo_Column];
      }
    };
    DataframeInfo_Column = class _DataframeInfo_Column extends __protoMessage323 {
      constructor(data) {
        super();
        this.key = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DataframeInfo_Column().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DataframeInfo_Column().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DataframeInfo_Column().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DataframeInfo_Column, a, b2);
      }
      static $() {
        return ["DataframeInfo.Column|1 key 9|2 type 9"];
      }
    };