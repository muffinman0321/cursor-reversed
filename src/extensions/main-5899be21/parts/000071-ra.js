class ra extends No {
      constructor(t) {
        super(), this.serverIdentifiers = [], this.kickOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ra().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ra().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ra().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ra, t, r);
      }
      static $() {
        return ["McpStateExecArgs|1 server_identifiers 9*|2 kick_only 8|3 refresh_policy #0?", Mo];
      }
    }
    class ea extends No {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ea().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ea().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ea().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ea, t, r);
      }
      static $() {
        return ["McpStateExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", sa, ia, oa];
      }
    }
    class na extends No {
      constructor(t) {
        super(), this.serverName = "", this.serverIdentifier = "", this.tools = [], this.instructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new na().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new na().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new na().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(na, t, r);
      }
      static $() {
        return ["McpStateServer|1 server_name 9|2 server_identifier 9|3 plugin 9?|4 marketplace 9?|5 tools #0*|6 instructions #1*|7 status 9?|8 error_message 9?|9 pending_sign_in 8?", To, Eo];
      }
    }
    class sa extends No {
      constructor(t) {
        super(), this.servers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sa, t, r);
      }
      static $() {
        return ["McpStateSuccess|1 servers #0*", na];
      }
    }
    class ia extends No {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ia().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ia().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ia().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ia, t, r);
      }
      static $() {
        return ["McpStateError|1 error 9"];
      }
    }
    class oa extends No {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oa, t, r);
      }
      static $() {
        return ["McpStateRejected|1 reason 9"];
      }
    }
    class aa extends No {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aa, t, r);
      }
      static $() {
        return ["ListMcpResourcesExecArgs|1 server 9?"];
      }
    }
    class ua extends No {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ua().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ua().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ua().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ua, t, r);
      }
      static $() {
        return ["ListMcpResourcesExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result", la, ma, da];
      }
    }
    class ca extends No {
      constructor(t) {
        super(), this.uri = "", this.server = "", this.annotations = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ca().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ca().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ca().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ca, t, r);
      }
      static $() {
        return ["ListMcpResourcesExecResult.McpResource|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 server 9|6 annotations 9,9"];
      }
    }
    class la extends No {
      constructor(t) {
        super(), this.resources = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new la().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new la().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new la().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(la, t, r);
      }
      static $() {
        return ["ListMcpResourcesSuccess|1 resources #0*", ca];
      }
    }
    class ma extends No {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ma().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ma().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ma().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ma, t, r);
      }
      static $() {
        return ["ListMcpResourcesError|1 error 9"];
      }
    }
    class da extends No {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new da().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new da().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new da().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(da, t, r);
      }
      static $() {
        return ["ListMcpResourcesRejected|1 reason 9"];
      }
    }
    class fa extends No {
      constructor(t) {
        super(), this.server = "", this.uri = "", this.toolCallId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fa, t, r);
      }
      static $() {
        return ["ReadMcpResourceExecArgs|1 server 9|2 uri 9|3 download_path 9?|4 tool_call_id 9|5 smart_mode_approval #0?", $n];
      }
    }
    class pa extends No {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pa, t, r);
      }
      static $() {
        return ["ReadMcpResourceExecResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 not_found #3 result", ha, ga, _a, ya];
      }
    }
    class ha extends No {
      constructor(t) {
        super(), this.uri = "", this.content = {
          case: void 0
        }, this.annotations = {}, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ha().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ha().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ha().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ha, t, r);
      }
      static $() {
        return ["ReadMcpResourceSuccess|1 uri 9|2 name 9?|3 description 9?|4 mime_type 9?|5 text 9 content|6 blob 12 content|7 annotations 9,9|8 download_path 9?|9 output_location #0?|10 meta_json 9?", Mn];
      }
    }
    class ga extends No {
      constructor(t) {
        super(), this.uri = "", this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ga().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ga().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ga().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ga, t, r);
      }
      static $() {
        return ["ReadMcpResourceError|1 uri 9|2 error 9"];
      }
    }
    class _a extends No {
      constructor(t) {
        super(), this.uri = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _a().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _a().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _a().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_a, t, r);
      }
      static $() {
        return ["ReadMcpResourceRejected|1 uri 9|2 reason 9"];
      }
    }
    class ya extends No {
      constructor(t) {
        super(), this.uri = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ya().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ya().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ya().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ya, t, r);
      }
      static $() {
        return ["ReadMcpResourceNotFound|1 uri 9"];
      }
    }
    class wa extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Ja extends wa {
      constructor(t) {
        super(), this.error = "", this.readToolDefReminder = "", this.systemReminders = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ja().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ja().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ja().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ja, t, r);
      }
      static $() {
        return ["McpToolError|1 error 9|2 read_tool_def_reminder 9|3 system_reminders #0*", Ho];
      }
    }
    class Sa extends wa {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sa, t, r);
      }
      static $() {
        return ["McpToolResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result", Wo, Ja, Zo, ta];
      }
    }
    class Ba extends wa {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ba().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ba().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ba().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ba, t, r);
      }
      static $() {
        return ["McpToolCall|1 args #0|2 result #1|3 description 9?", $o, Sa];
      }
    }
    const qa = "aiserver.v1.";
    class ba extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return qa;
      }
    }
    var va = (0, u.QT)(a.proto3, qa, "LintSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFO"], [4, "HINT"], [5, "AI"]], 1),
      ka = (0, u.QT)(a.proto3, qa, "FeatureType", [[0, "UNSPECIFIED"], [1, "EDIT"], [2, "GENERATE"], [3, "INLINE_LONG_COMPLETION"]], 1),
      Pa = (0, u.QT)(a.proto3, qa, "EmbeddingModel", [[0, "UNSPECIFIED"], [1, "VOYAGE_CODE_2"], [2, "TEXT_EMBEDDINGS_LARGE_3"], [3, "QWEN_1_5B_CUSTOM"], [4, "MOCK_CHUNKER_ERROR"], [5, "QWEN_1_5B_0618_CUSTOM"], [6, "QWEN_1_5B_0618_FP8_MM_CUSTOM"]], 1);
    class Ia extends ba {
      constructor(t) {
        super(), this.line = 0, this.column = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ia().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ia().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ia().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ia, t, r);
      }
      static $() {
        return ["CursorPosition|1 line 5|2 column 5"];
      }
    }
    class Ta extends ba {
      constructor(t) {
        super(), this.workspaceUris = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ta().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ta().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ta().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ta, t, r);
      }
      static $() {
        return ["EnvironmentInfo|1 exthost_platform 9?|2 exthost_arch 9?|3 exthost_release 9?|4 exthost_shell 9?|5 local_timestamp 9?|6 workspace_uris 9*|7 cursor_version 9?|8 is_remote 8?|9 local_os_type 9?|10 home_directory 9?|11 local_timezone 9?"];
      }
    }
    class xa extends ba {
      constructor(t) {
        super(), this.selectionStartLineNumber = 0, this.selectionStartColumn = 0, this.positionLineNumber = 0, this.positionColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xa, t, r);
      }
      static $() {
        return ["SelectionWithOrientation|1 selection_start_line_number 5|2 selection_start_column 5|3 position_line_number 5|4 position_column 5"];
      }
    }
    class Ea extends ba {
      constructor(t) {
        super(), this.cwd = "", this.ref = "", this.baseRef = "", this.mergeBase = !1, this.targetPaths = [], this.maxUntrackedFiles = 0, this.submoduleRecurseDepth = 0, this.includeSpaceChanges = !1, this.committedOnly = !1, this.computePatchId = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ea().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ea().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ea().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ea, t, r);
      }
      static $() {
        return ["GetDiffRequest|1 cwd 9|2 ref 9|3 base_ref 9|4 merge_base 8|5 target_paths 9*|6 unified_context_lines 5?|7 max_untracked_files 5|9 submodule_recurse_depth 5|10 include_space_changes 8|11 committed_only 8|12 compute_patch_id 8|13 return_head_sha 8?|14 max_response_bytes 5?|15 max_files_with_contents 13?|16 max_content_bytes 13?|8 output_format #0?", Ra];
      }
    }
    var Ra = (0, u.QT)(a.proto3, qa, "GetDiffRequest.OutputFormat", [[0, "UNSPECIFIED"], [1, "NAME_STATUS"], [2, "NAME_STATUS_AND_NUMSTAT"], [3, "FILE_DIFFS"], [4, "DIFFS_WITH_BEFORE_AND_AFTER"]], 1);
    class Ca extends ba {
      constructor(t) {
        super(), this.submoduleDiffs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ca().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ca().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ca().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ca, t, r);
      }
      static $() {
        return ["GetDiffResponse|1 diff #0|2 submodule_diffs #1*|3 patch_id 9?|4 head_sha 9?|5 has_uncommitted_changes 8?", Oa, Ua];
      }
    }
    class Ua extends ba {
      constructor(t) {
        super(), this.relativePath = "", this.errored = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ua().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ua().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ua().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ua, t, r);
      }
      static $() {
        return ["GetDiffResponse.SubmoduleDiff|1 relative_path 9|2 diff #0|3 errored 8", Oa];
      }
    }
    class Aa extends ba {
      constructor(t) {
        super(), this.startLine = 0, this.endLineInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Aa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Aa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Aa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Aa, t, r);
      }
      static $() {
        return ["SimplestRange|1 start_line 5|2 end_line_inclusive 5"];
      }
    }
    class Oa extends ba {
      constructor(t) {
        super(), this.diffs = [], this.diffType = Na.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oa, t, r);
      }
      static $() {
        return ["GitDiff|1 diffs #0*|2 diff_type #1|3 file_contents_omitted 8?", Ma, Na];
      }
    }
    var Na = (0, u.QT)(a.proto3, qa, "GitDiff.DiffType", [[0, "UNSPECIFIED"], [1, "DIFF_TO_HEAD"], [2, "DIFF_FROM_BRANCH_TO_MAIN"]], 1);
    class Ma extends ba {
      constructor(t) {
        super(), this.added = 0, this.removed = 0, this.from = "", this.to = "", this.chunks = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ma().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ma().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ma().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ma, t, r);
      }
      static $() {
        return ["FileDiff|4 added 5|5 removed 5|1 from 9|2 to 9|3 chunks #0*|6 before_file_contents 9?|7 after_file_contents 9?|8 is_generated 8?|9 old_mode 9?|10 new_mode 9?", $a];
      }
    }
    class $a extends ba {
      constructor(t) {
        super(), this.content = "", this.lines = [], this.oldStart = 0, this.oldLines = 0, this.newStart = 0, this.newLines = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $a().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $a().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $a().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($a, t, r);
      }
      static $() {
        return ["FileDiff.Chunk|1 content 9|2 lines 9*|3 old_start 5|4 old_lines 5|5 new_start 5|6 new_lines 5"];
      }
    }
    class Da extends ba {
      constructor(t) {
        super(), this.startLineNumber = 0, this.startColumn = 0, this.endLineNumberInclusive = 0, this.endColumn = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Da().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Da().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Da().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Da, t, r);
      }
      static $() {
        return ["SimpleRange|1 start_line_number 5|2 start_column 5|3 end_line_number_inclusive 5|4 end_column 5"];
      }
    }
    class Fa extends ba {
      constructor(t) {
        super(), this.remoteUrl = "", this.commitId = "", this.gitPatch = "", this.unsavedFiles = [], this.unixTimestampMs = 0, this.openEditors = [], this.fileDiffHistories = [], this.branchName = "", this.branchNotes = "", this.branchNotesRich = "", this.globalNotes = "", this.pastThoughts = [], this.baseBranchName = "", this.baseBranchCommitId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fa, t, r);
      }
      static $() {
        return ["CmdKDebugInfo|1 remote_url 9|2 commit_id 9|3 git_patch 9|4 unsaved_files #0*|5 unix_timestamp_ms 1|6 open_editors #1*|7 file_diff_histories #2*|8 branch_name 9|9 branch_notes 9|12 branch_notes_rich 9|10 global_notes 9|11 past_thoughts #3*|13 base_branch_name 9|14 base_branch_commit_id 9", La, Ga, za, Ka];
      }
    }
    class La extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new La().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new La().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new La().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(La, t, r);
      }
      static $() {
        return ["CmdKDebugInfo.UnsavedFiles|1 relative_workspace_path 9|2 contents 9"];
      }
    }
    class Ga extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.editorGroupIndex = 0, this.editorGroupId = 0, this.isActive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ga().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ga().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ga().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ga, t, r);
      }
      static $() {
        return ["CmdKDebugInfo.OpenEditor|1 relative_workspace_path 9|2 editor_group_index 5|3 editor_group_id 5|4 is_active 8"];
      }
    }
    class za extends ba {
      constructor(t) {
        super(), this.fileName = "", this.diffHistory = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new za().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new za().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new za().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(za, t, r);
      }
      static $() {
        return ["CmdKDebugInfo.CppFileDiffHistory|1 file_name 9|2 diff_history 9*"];
      }
    }
    class Ka extends ba {
      constructor(t) {
        super(), this.text = "", this.timeInUnixSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ka().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ka().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ka().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ka, t, r);
      }
      static $() {
        return ["CmdKDebugInfo.PastThought|1 text 9|2 time_in_unix_seconds 1"];
      }
    }
    class ja extends ba {
      constructor(t) {
        super(), this.startLineNumber = 0, this.endLineNumberInclusive = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ja().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ja().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ja().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ja, t, r);
      }
      static $() {
        return ["LineRange|1 start_line_number 5|2 end_line_number_inclusive 5"];
      }
    }
    class Va extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Va().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Va().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Va().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Va, t, r);
      }
      static $() {
        return ["CursorRange|1 start_position #0|2 end_position #0", Ia];
      }
    }
    class Ha extends ba {
      constructor(t) {
        super(), this.text = "", this.lineNumber = 0, this.isSignature = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ha().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ha().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ha().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ha, t, r);
      }
      static $() {
        return ["DetailedLine|1 text 9|2 line_number 2|3 is_signature 8"];
      }
    }
    class Wa extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.detailedLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wa, t, r);
      }
      static $() {
        return ["CodeBlock|1 relative_workspace_path 9|2 file_contents 9?|9 file_contents_length 5?|3 range #0|4 contents 9|5 signatures #1|6 override_contents 9?|7 original_contents 9?|8 detailed_lines #2*|10 file_git_context #3", Va, Qa, Ha, Xa];
      }
    }
    class Qa extends ba {
      constructor(t) {
        super(), this.ranges = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qa, t, r);
      }
      static $() {
        return ["CodeBlock.Signatures|1 ranges #0*", Va];
      }
    }
    class Ya extends ba {
      constructor(t) {
        super(), this.commit = "", this.author = "", this.date = "", this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ya().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ya().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ya().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ya, t, r);
      }
      static $() {
        return ["GitCommit|1 commit 9|2 author 9|3 date 9|4 message 9"];
      }
    }
    class Xa extends ba {
      constructor(t) {
        super(), this.commits = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xa().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xa().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xa().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xa, t, r);
      }
      static $() {
        return ["FileGit|1 commits #0*", Ya];
      }
    }
    class Za extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Za().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Za().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Za().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Za, t, r);
      }
      static $() {
        return ["File|1 relative_workspace_path 9|2 contents 9|3 file_git_context #0", Xa];
      }
    }
    class tu extends ba {
      constructor(t) {
        super(), this.message = "", this.severity = ru.UNSPECIFIED, this.relatedInformation = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tu, t, r);
      }
      static $() {
        return ["Diagnostic|1 message 9|2 range #0|3 severity #1|4 related_information #2*", Va, ru, eu];
      }
    }
    var ru = (0, u.QT)(a.proto3, qa, "Diagnostic.DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
    class eu extends ba {
      constructor(t) {
        super(), this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eu, t, r);
      }
      static $() {
        return ["Diagnostic.RelatedInformation|1 message 9|2 range #0", Va];
      }
    }
    class nu extends ba {
      constructor(t) {
        super(), this.message = "", this.severity = va.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nu, t, r);
      }
      static $() {
        return ["Lint|1 message 9|2 range #0|3 severity #1", Da, va];
      }
    }
    class su extends ba {
      constructor(t) {
        super(), this.content = "", this.score = 0, this.relativePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new su().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new su().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new su().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(su, t, r);
      }
      static $() {
        return ["BM25Chunk|1 content 9|2 range #0|3 score 5|4 relative_path 9", Aa];
      }
    }
    class iu extends ba {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.contents = "", this.relyOnFilesync = !1, this.cells = [], this.topChunks = [], this.contentsStartAtLine = 0, this.dataframes = [], this.totalNumberOfLines = 0, this.languageId = "", this.diagnostics = [], this.cellStartLines = [], this.workspaceRootPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iu, t, r);
      }
      static $() {
        return ["CurrentFileInfo|1 relative_workspace_path 9|2 contents 9|18 rely_on_filesync 8|17 sha_256_hash 9?|16 cells #0*|10 top_chunks #1*|9 contents_start_at_line 5|3 cursor_position #2|4 dataframes #3*|8 total_number_of_lines 5|5 language_id 9|6 selection #4|11 alternative_version_id 5?|7 diagnostics #5*|14 file_version 5?|15 cell_start_lines 5*|19 workspace_root_path 9|20 line_ending 9?", ou, su, Ia, fu, Va, tu];
      }
    }
    class ou extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ou().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ou().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ou().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ou, t, r);
      }
      static $() {
        return ["CurrentFileInfo.NotebookCell"];
      }
    }
    class au extends ba {
      constructor(t) {
        super(), this.apiKey = "", this.baseUrl = "", this.deployment = "", this.useAzure = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new au().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new au().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new au().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(au, t, r);
      }
      static $() {
        return ["AzureState|1 api_key 9|2 base_url 9|3 deployment 9|4 use_azure 8"];
      }
    }
    class uu extends ba {
      constructor(t) {
        super(), this.accessKey = "", this.secretKey = "", this.region = "", this.useBedrock = !1, this.sessionToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uu, t, r);
      }
      static $() {
        return ["BedrockState|1 access_key 9|2 secret_key 9|3 region 9|4 use_bedrock 8|5 session_token 9"];
      }
    }
    class cu extends ba {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cu().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cu().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cu().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cu, t, r);
      }
      static $() {
        return ["ModelDetails|1 model_name 9?|2 api_key 9?|3 enable_ghost_mode 8?|4 azure_state #0?|5 enable_slow_pool 8?|6 openai_api_base_url 9?|7 bedrock_state #1?|8 max_mode 8?", au, uu];
      }
    }