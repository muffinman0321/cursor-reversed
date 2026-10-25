ttt,
  lZ,
  Yo,
  D2,
  ntt,
  itt,
  UWi,
  yUu,
  Soe,
  $Wi,
  HWi,
  vLe,
  WWi,
  ea = W({
    "aiMiscServices.js"() {
      "use strict";

      I(), nt(), sd(), ttt = (e => (e.GhostText = "ghostText", e.PreviewBox = "previewBox", e))(ttt || {}), lZ = vn("telemService"), Yo = vn("analyticsService"), D2 = vn("cppService"), ntt = vn("cursorPredictionService"), itt = vn("importPredictionService"), UWi = vn("reactiveContextKeyService"), yUu = vn("cppSuggestionService"), Soe = vn("aiCodeTrackingService"), $Wi = vn("aiCodeTrackingServiceWorkbenchBackend"), HWi = vn("humanEditTrackerService"), vLe = Zu("voiceInputService"), WWi = Zu("voiceOutputService");
    }
  }),
  koe,
  sQs,
  SUu,
  oQs,
  lNn = W({
    "shell_tool_pb.js"() {
      "use strict";

      I(), yi(), lte(), koe = S.makeMessageType("agent.v1.ShellToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: qUe
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: z$
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), sQs = S.makeMessageType("agent.v1.ShellToolCallStdoutDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), SUu = S.makeMessageType("agent.v1.ShellToolCallStderrDelta", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
      }]), oQs = S.makeMessageType("agent.v1.ShellToolCallDelta", () => [{
        no: 1,
        name: "stdout",
        kind: "message",
        T: sQs,
        oneof: "delta"
      }, {
        no: 2,
        name: "stderr",
        kind: "message",
        T: SUu,
        oneof: "delta"
      }]);
    }
  }),
  lGt,
  k8e,
  aQs,
  cQs,
  kUu,
  wUu,
  CUu,
  lQs,
  uNn,
  uGt = W({
    "delete_exec_pb.js"() {
      "use strict";

      I(), yi(), lGt = S.makeMessageType("agent.v1.DeleteArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), k8e = S.makeMessageType("agent.v1.DeleteResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: aQs,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: cQs,
        oneof: "result"
      }, {
        no: 3,
        name: "not_file",
        kind: "message",
        T: kUu,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: wUu,
        oneof: "result"
      }, {
        no: 5,
        name: "file_busy",
        kind: "message",
        T: CUu,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: lQs,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: uNn,
        oneof: "result"
      }]), aQs = S.makeMessageType("agent.v1.DeleteSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "deleted_file",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "file_size",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "prev_content",
        kind: "scalar",
        T: 9
      }]), cQs = S.makeMessageType("agent.v1.DeleteFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), kUu = S.makeMessageType("agent.v1.DeleteNotFile", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actual_type",
        kind: "scalar",
        T: 9
      }]), wUu = S.makeMessageType("agent.v1.DeletePermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "client_visible_error",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), CUu = S.makeMessageType("agent.v1.DeleteFileBusy", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), lQs = S.makeMessageType("agent.v1.DeleteRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), uNn = S.makeMessageType("agent.v1.DeleteError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  kwt,
  GWi = W({
    "delete_tool_pb.js"() {
      "use strict";

      I(), yi(), uGt(), kwt = S.makeMessageType("agent.v1.DeleteToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: lGt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: k8e
      }]);
    }
  }),
  jWi,
  VWi,
  TUu,
  uQs,
  dNn,
  dQs = W({
    "glob_tool_pb.js"() {
      "use strict";

      I(), yi(), jWi = S.makeMessageType("agent.v1.GlobToolArgs", () => [{
        no: 1,
        name: "target_directory",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "glob_pattern",
        kind: "scalar",
        T: 9
      }]), VWi = S.makeMessageType("agent.v1.GlobToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: uQs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: TUu,
        oneof: "result"
      }]), TUu = S.makeMessageType("agent.v1.GlobToolError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), uQs = S.makeMessageType("agent.v1.GlobToolSuccess", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 4,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }]), dNn = S.makeMessageType("agent.v1.GlobToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: jWi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: VWi
      }]);
    }
  }),
  wwt,
  Cwt,
  qWi,
  hQs,
  hNn,
  EUu,
  IUu,
  pQs,
  mQs,
  gQs,
  fQs,
  dGt = W({
    "grep_exec_pb.js"() {
      "use strict";

      I(), yi(), VUe(), wwt = S.makeMessageType("agent.v1.GrepArgs", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "glob",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "output_mode",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "context_before",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "context_after",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "context",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 8,
        name: "case_insensitive",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 9,
        name: "type",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "head_limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 11,
        name: "multiline",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "sort",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "sort_ascending",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 14,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "sandbox_policy",
        kind: "message",
        T: she,
        opt: !0
      }, {
        no: 16,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Cwt = S.makeMessageType("agent.v1.GrepResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: hQs,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qWi,
        oneof: "result"
      }]), qWi = S.makeMessageType("agent.v1.GrepError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), hQs = S.makeMessageType("agent.v1.GrepSuccess", () => [{
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "output_mode",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "workspace_results",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: hNn
        }
      }, {
        no: 5,
        name: "active_editor_result",
        kind: "message",
        T: hNn,
        opt: !0
      }]), hNn = S.makeMessageType("agent.v1.GrepUnionResult", () => [{
        no: 1,
        name: "count",
        kind: "message",
        T: EUu,
        oneof: "result"
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: pQs,
        oneof: "result"
      }, {
        no: 3,
        name: "content",
        kind: "message",
        T: mQs,
        oneof: "result"
      }]), EUu = S.makeMessageType("agent.v1.GrepCountResult", () => [{
        no: 1,
        name: "counts",
        kind: "message",
        T: IUu,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_matches",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), IUu = S.makeMessageType("agent.v1.GrepFileCount", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
      }]), pQs = S.makeMessageType("agent.v1.GrepFilesResult", () => [{
        no: 1,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), mQs = S.makeMessageType("agent.v1.GrepContentResult", () => [{
        no: 1,
        name: "matches",
        kind: "message",
        T: gQs,
        repeated: !0
      }, {
        no: 2,
        name: "total_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_matched_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "head_limit_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 7,
        name: "offset_applied",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), gQs = S.makeMessageType("agent.v1.GrepFileMatch", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "matches",
        kind: "message",
        T: fQs,
        repeated: !0
      }]), fQs = S.makeMessageType("agent.v1.GrepContentMatch", () => [{
        no: 1,
        name: "line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "content_truncated",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "is_context_line",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  w8e,
  pNn = W({
    "grep_tool_pb.js"() {
      "use strict";

      I(), yi(), dGt(), w8e = S.makeMessageType("agent.v1.GrepToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: wwt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Cwt
      }]);
    }
  }),
  hGt,
  pGt,
  vQs,
  xUu,
  _Qs,
  rtt,
  yte,
  C8e = W({
    "cursor_rules_pb.js"() {
      "use strict";

      I(), yi(), hGt = S.makeEnum("agent.v1.CursorRuleSource", [{
        no: 0,
        name: "CURSOR_RULE_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CURSOR_RULE_SOURCE_TEAM",
        localName: "TEAM"
      }, {
        no: 2,
        name: "CURSOR_RULE_SOURCE_USER",
        localName: "USER"
      }]), pGt = S.makeMessageType("agent.v1.CursorRuleTypeGlobal", []), vQs = S.makeMessageType("agent.v1.CursorRuleTypeFileGlobs", () => [{
        no: 1,
        name: "globs",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), xUu = S.makeMessageType("agent.v1.CursorRuleTypeAgentFetched", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }]), _Qs = S.makeMessageType("agent.v1.CursorRuleTypeManuallyAttached", []), rtt = S.makeMessageType("agent.v1.CursorRuleType", () => [{
        no: 1,
        name: "global",
        kind: "message",
        T: pGt,
        oneof: "type"
      }, {
        no: 2,
        name: "file_globbed",
        kind: "message",
        T: vQs,
        oneof: "type"
      }, {
        no: 3,
        name: "agent_fetched",
        kind: "message",
        T: xUu,
        oneof: "type"
      }, {
        no: 4,
        name: "manually_attached",
        kind: "message",
        T: _Qs,
        oneof: "type"
      }]), yte = S.makeMessageType("agent.v1.CursorRule", () => [{
        no: 1,
        name: "full_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "type",
        kind: "message",
        T: rtt
      }, {
        no: 4,
        name: "source",
        kind: "enum",
        T: S.getEnumType(hGt)
      }, {
        no: 5,
        name: "git_remote_origin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "parse_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 8,
        name: "disabled_environments",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 9,
        name: "plugin",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "marketplace",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "plugin_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "marketplace_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "scoped_to",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 14,
        name: "frontmatter",
        kind: "scalar",
        T: 9
      }, {
        no: 15,
        name: "is_required",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 16,
        name: "warnings",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]);
    }
  }),
  _Le,
  mNn,
  eTe,
  AUu,
  zWi,
  mGt,
  gGt = W({
    "read_tool_pb.js"() {
      "use strict";

      I(), yi(), C8e(), _Le = S.makeMessageType("agent.v1.ReadToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: mNn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: eTe
      }]), mNn = S.makeMessageType("agent.v1.ReadToolArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "offset",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 3,
        name: "limit",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "include_line_numbers",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), eTe = S.makeMessageType("agent.v1.ReadToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: zWi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: mGt,
        oneof: "result"
      }]), AUu = S.makeMessageType("agent.v1.ReadRange", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 13
      }]), zWi = S.makeMessageType("agent.v1.ReadToolSuccess", () => [{
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9,
        oneof: "output"
      }, {
        no: 6,
        name: "data",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 9,
        name: "data_blob_id",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 10,
        name: "content_blob_id",
        kind: "scalar",
        T: 12,
        oneof: "output"
      }, {
        no: 2,
        name: "is_empty",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "exceeded_limit",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "total_lines",
        kind: "scalar",
        T: 13
      }, {
        no: 5,
        name: "file_size",
        kind: "scalar",
        T: 13
      }, {
        no: 7,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "read_range",
        kind: "message",
        T: AUu,
        opt: !0
      }, {
        no: 11,
        name: "include_line_numbers",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 12,
        name: "related_cursor_rule_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 13,
        name: "related_cursor_rules",
        kind: "message",
        T: yte,
        repeated: !0
      }]), mGt = S.makeMessageType("agent.v1.ReadToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  IN,
  mbe,
  gNn,
  KWi,
  YWi,
  XWi,
  RUu,
  MUu,
  DUu,
  PUu,
  LUu,
  NUu,
  T8e = W({
    "todo_tool_pb.js"() {
      "use strict";

      I(), yi(), IN = S.makeEnum("agent.v1.TodoStatus", [{
        no: 0,
        name: "TODO_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "TODO_STATUS_PENDING",
        localName: "PENDING"
      }, {
        no: 2,
        name: "TODO_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "TODO_STATUS_COMPLETED",
        localName: "COMPLETED"
      }, {
        no: 4,
        name: "TODO_STATUS_CANCELLED",
        localName: "CANCELLED"
      }]), mbe = S.makeMessageType("agent.v1.TodoItem", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "enum",
        T: S.getEnumType(IN)
      }, {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "updated_at",
        kind: "scalar",
        T: 3
      }, {
        no: 6,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), gNn = S.makeMessageType("agent.v1.UpdateTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: KWi
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: YWi
      }]), KWi = S.makeMessageType("agent.v1.UpdateTodosArgs", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: mbe,
        repeated: !0
      }, {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
      }]), YWi = S.makeMessageType("agent.v1.UpdateTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: XWi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: RUu,
        oneof: "result"
      }]), XWi = S.makeMessageType("agent.v1.UpdateTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: mbe,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "was_merge",
        kind: "scalar",
        T: 8
      }]), RUu = S.makeMessageType("agent.v1.UpdateTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), MUu = S.makeMessageType("agent.v1.ReadTodosToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: DUu
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: PUu
      }]), DUu = S.makeMessageType("agent.v1.ReadTodosArgs", () => [{
        no: 1,
        name: "status_filter",
        kind: "enum",
        T: S.getEnumType(IN),
        repeated: !0
      }, {
        no: 2,
        name: "id_filter",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), PUu = S.makeMessageType("agent.v1.ReadTodosResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: LUu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: NUu,
        oneof: "result"
      }]), LUu = S.makeMessageType("agent.v1.ReadTodosSuccess", () => [{
        no: 1,
        name: "todos",
        kind: "message",
        T: mbe,
        repeated: !0
      }, {
        no: 2,
        name: "total_count",
        kind: "scalar",
        T: 5
      }]), NUu = S.makeMessageType("agent.v1.ReadTodosError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Twt,
  mhe,
  fGt,
  OUu,
  FUu,
  BUu,
  UUu,
  stt,
  woe,
  bQs,
  fNn = W({
    "edit_tool_pb.js"() {
      "use strict";

      I(), yi(), Twt = S.makeMessageType("agent.v1.EditArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "stream_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), mhe = S.makeMessageType("agent.v1.EditResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: fGt,
        oneof: "result"
      }, {
        no: 2,
        name: "file_not_found",
        kind: "message",
        T: OUu,
        oneof: "result"
      }, {
        no: 3,
        name: "read_permission_denied",
        kind: "message",
        T: FUu,
        oneof: "result"
      }, {
        no: 4,
        name: "write_permission_denied",
        kind: "message",
        T: BUu,
        oneof: "result"
      }, {
        no: 6,
        name: "rejected",
        kind: "message",
        T: UUu,
        oneof: "result"
      }, {
        no: 7,
        name: "error",
        kind: "message",
        T: stt,
        oneof: "result"
      }]), fGt = S.makeMessageType("agent.v1.EditSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "lines_added",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "lines_removed",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 5,
        name: "diff_string",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "before_full_file_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "after_full_file_content",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), OUu = S.makeMessageType("agent.v1.EditFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), FUu = S.makeMessageType("agent.v1.EditReadPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), BUu = S.makeMessageType("agent.v1.EditWritePermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_readonly",
        kind: "scalar",
        T: 8
      }]), UUu = S.makeMessageType("agent.v1.EditRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), stt = S.makeMessageType("agent.v1.EditError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "model_visible_error",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), woe = S.makeMessageType("agent.v1.EditToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: Twt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: mhe
      }]), bQs = S.makeMessageType("agent.v1.EditToolCallDelta", () => [{
        no: 1,
        name: "stream_content_delta",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Ewt,
  ZWi = W({
    "ls_tool_pb.js"() {
      "use strict";

      I(), yi(), YUe(), Ewt = S.makeMessageType("agent.v1.LsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: vHt
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: kkt
      }]);
    }
  }),
  ott,
  vNn,
  E8e,
  QWi,
  JWi,
  yQs,
  $Uu,
  eGi,
  HUu,
  Iwt = W({
    "diagnostics_exec_pb.js"() {
      "use strict";

      I(), yi(), j1e(), ott = S.makeEnum("agent.v1.DiagnosticSeverity", [{
        no: 0,
        name: "DIAGNOSTIC_SEVERITY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "DIAGNOSTIC_SEVERITY_ERROR",
        localName: "ERROR"
      }, {
        no: 2,
        name: "DIAGNOSTIC_SEVERITY_WARNING",
        localName: "WARNING"
      }, {
        no: 3,
        name: "DIAGNOSTIC_SEVERITY_INFORMATION",
        localName: "INFORMATION"
      }, {
        no: 4,
        name: "DIAGNOSTIC_SEVERITY_HINT",
        localName: "HINT"
      }]), vNn = S.makeMessageType("agent.v1.DiagnosticsArgs", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), E8e = S.makeMessageType("agent.v1.DiagnosticsResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: QWi,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: yQs,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: $Uu,
        oneof: "result"
      }, {
        no: 4,
        name: "file_not_found",
        kind: "message",
        T: eGi,
        oneof: "result"
      }, {
        no: 5,
        name: "permission_denied",
        kind: "message",
        T: HUu,
        oneof: "result"
      }]), QWi = S.makeMessageType("agent.v1.DiagnosticsSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: JWi,
        repeated: !0
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]), JWi = S.makeMessageType("agent.v1.Diagnostic", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: S.getEnumType(ott)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: G1e
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "code",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_stale",
        kind: "scalar",
        T: 8
      }]), yQs = S.makeMessageType("agent.v1.DiagnosticsError", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
      }]), $Uu = S.makeMessageType("agent.v1.DiagnosticsRejected", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), eGi = S.makeMessageType("agent.v1.DiagnosticsFileNotFound", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]), HUu = S.makeMessageType("agent.v1.DiagnosticsPermissionDenied", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  SQs,
  kQs,
  wQs,
  WUu,
  GUu,
  jUu,
  VUu,
  qUu,
  zUu = W({
    "read_lints_tool_pb.js"() {
      "use strict";

      I(), yi(), Iwt(), j1e(), SQs = S.makeMessageType("agent.v1.ReadLintsToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: kQs
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: wQs
      }]), kQs = S.makeMessageType("agent.v1.ReadLintsToolArgs", () => [{
        no: 1,
        name: "paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), wQs = S.makeMessageType("agent.v1.ReadLintsToolResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: WUu,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: qUu,
        oneof: "result"
      }]), WUu = S.makeMessageType("agent.v1.ReadLintsToolSuccess", () => [{
        no: 1,
        name: "file_diagnostics",
        kind: "message",
        T: GUu,
        repeated: !0
      }, {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
      }]), GUu = S.makeMessageType("agent.v1.FileDiagnostics", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diagnostics",
        kind: "message",
        T: jUu,
        repeated: !0
      }, {
        no: 3,
        name: "diagnostics_count",
        kind: "scalar",
        T: 5
      }]), jUu = S.makeMessageType("agent.v1.DiagnosticItem", () => [{
        no: 1,
        name: "severity",
        kind: "enum",
        T: S.getEnumType(ott)
      }, {
        no: 2,
        name: "range",
        kind: "message",
        T: VUu
      }, {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "source",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "code",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "is_stale",
        kind: "scalar",
        T: 8
      }]), VUu = S.makeMessageType("agent.v1.DiagnosticRange", () => [{
        no: 1,
        name: "start",
        kind: "message",
        T: q$
      }, {
        no: 2,
        name: "end",
        kind: "message",
        T: q$
      }]), qUu = S.makeMessageType("agent.v1.ReadLintsToolError", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  bLe,
  tGi,
  _Nn,
  bNn,
  nGi,
  vGt,
  iGi