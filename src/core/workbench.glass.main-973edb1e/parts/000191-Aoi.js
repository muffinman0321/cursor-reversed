Aoi = L({
    "cmdk_pb.js"() {
      "use strict";

      E(), hr(), _W(), qu(), _z(), ju(), FEr = x.makeMessageType("aiserver.v1.RerankCmdKContextRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 3,
        name: "legacy_context",
        kind: "message",
        T: X$e
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Eoi
      }]), x7d = x.makeMessageType("aiserver.v1.RerankCmdKContextResponse", () => [{
        no: 1,
        name: "context_status_update",
        kind: "message",
        T: woi,
        oneof: "response"
      }, {
        no: 2,
        name: "missing_context_items",
        kind: "message",
        T: Coi,
        oneof: "response"
      }, {
        no: 3,
        name: "did_call",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), A7d = x.makeMessageType("aiserver.v1.RerankTerminalCmdKContextRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: iqo
      }]), R7d = x.makeMessageType("aiserver.v1.RerankTerminalCmdKContextResponse", () => [{
        no: 1,
        name: "context_status_update",
        kind: "message",
        T: woi,
        oneof: "response"
      }, {
        no: 2,
        name: "missing_context_items",
        kind: "message",
        T: Coi,
        oneof: "response"
      }]), iqo = x.makeMessageType("aiserver.v1.TerminalCmdKOptions", () => [{
        no: 3,
        name: "model_details",
        kind: "message",
        T: Ff
      }, {
        no: 1,
        name: "chat_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "ada_cmd_k_context",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "use_web",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), Eoi = x.makeMessageType("aiserver.v1.CmdKOptions", () => [{
        no: 3,
        name: "model_details",
        kind: "message",
        T: Ff
      }, {
        no: 1,
        name: "chat_mode",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "ada_cmd_k_context",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "use_reranker",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 5,
        name: "use_web",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 6,
        name: "request_is_for_caching",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), rqo = x.makeMessageType("aiserver.v1.CmdKUpcomingEdit", () => [{
        no: 1,
        name: "original_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "extra_context_above",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "extra_context_below",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Ioi = x.makeMessageType("aiserver.v1.CmdKPreviousEdit", () => [{
        no: 1,
        name: "original_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "new_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "extra_context_above",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 5,
        name: "extra_context_below",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), P7d = x.makeMessageType("aiserver.v1.StreamHypermodeRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Eoi
      }, {
        no: 4,
        name: "cmd_k_debug_info",
        kind: "message",
        T: NAe
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: X$e
      }, {
        no: 7,
        name: "previous_edit",
        kind: "message",
        T: Ioi,
        opt: !0
      }, {
        no: 8,
        name: "previous_edits",
        kind: "message",
        T: Ioi,
        repeated: !0
      }, {
        no: 12,
        name: "upcoming_edits",
        kind: "message",
        T: rqo,
        repeated: !0
      }, {
        no: 9,
        name: "use_big_cmdk_for_multi_file_edit",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "images",
        kind: "message",
        T: Hke,
        repeated: !0
      }, {
        no: 11,
        name: "links",
        kind: "message",
        T: Dwr,
        repeated: !0
      }, {
        no: 13,
        name: "diff_history",
        kind: "message",
        T: Bte,
        repeated: !0
      }, {
        no: 14,
        name: "hyper_model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 15,
        name: "timing_info",
        kind: "message",
        T: oqo,
        opt: !0
      }]), sqo = x.makeMessageType("aiserver.v1.StreamCmdKRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Eoi
      }, {
        no: 4,
        name: "cmd_k_debug_info",
        kind: "message",
        T: NAe
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: X$e
      }, {
        no: 7,
        name: "previous_edit",
        kind: "message",
        T: Ioi,
        opt: !0
      }, {
        no: 8,
        name: "previous_edits",
        kind: "message",
        T: Ioi,
        repeated: !0
      }, {
        no: 12,
        name: "upcoming_edits",
        kind: "message",
        T: rqo,
        repeated: !0
      }, {
        no: 9,
        name: "use_big_cmdk_for_multi_file_edit",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 10,
        name: "images",
        kind: "message",
        T: Hke,
        repeated: !0
      }, {
        no: 11,
        name: "links",
        kind: "message",
        T: Dwr,
        repeated: !0
      }, {
        no: 13,
        name: "diff_history",
        kind: "message",
        T: Bte,
        repeated: !0
      }, {
        no: 14,
        name: "diff_to_base_branch",
        kind: "message",
        T: M7d,
        opt: !0
      }, {
        no: 15,
        name: "timing_info",
        kind: "message",
        T: oqo,
        opt: !0
      }, {
        no: 16,
        name: "rules",
        kind: "message",
        T: L$e,
        repeated: !0
      }]), M7d = x.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff", () => [{
        no: 1,
        name: "file_diffs",
        kind: "message",
        T: D7d,
        repeated: !0
      }, {
        no: 2,
        name: "commits",
        kind: "message",
        T: Y$e,
        repeated: !0
      }], {
        localName: "StreamCmdKRequest_BranchDiff"
      }), D7d = x.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff", () => [{
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "too_big",
        kind: "scalar",
        T: 8
      }], {
        localName: "StreamCmdKRequest_BranchDiff_FileDiff"
      }), oqo = x.makeMessageType("aiserver.v1.TimingInfo", () => [{
        no: 1,
        name: "user_input_time",
        kind: "scalar",
        T: 1
      }, {
        no: 2,
        name: "stream_cmdk_time",
        kind: "scalar",
        T: 1
      }]), aqo = x.makeMessageType("aiserver.v1.StreamTerminalCmdKRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: iqo
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: X$e
      }]), X$e = x.makeMessageType("aiserver.v1.CmdKLegacyContext", () => [{
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: Q9
      }, {
        no: 12,
        name: "prompt_code_blocks",
        kind: "message",
        T: VN,
        repeated: !0
      }, {
        no: 10,
        name: "documentation_identifiers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), lqo = x.makeMessageType("aiserver.v1.StreamCmdKResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: xoi,
        oneof: "response"
      }, {
        no: 2,
        name: "context_status_update",
        kind: "message",
        T: woi,
        oneof: "response"
      }, {
        no: 3,
        name: "missing_context_items",
        kind: "message",
        T: Coi,
        oneof: "response"
      }]), N7d = x.makeMessageType("aiserver.v1.StreamTerminalCmdKResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: L7d,
        oneof: "response"
      }, {
        no: 2,
        name: "context_status_update",
        kind: "message",
        T: woi,
        oneof: "response"
      }, {
        no: 3,
        name: "missing_context_items",
        kind: "message",
        T: Coi,
        oneof: "response"
      }]), L7d = x.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse", () => [{
        no: 1,
        name: "terminal_command",
        kind: "message",
        T: O7d,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: F7d,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: B7d,
        oneof: "response"
      }]), O7d = x.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand", () => [{
        no: 1,
        name: "partial_command",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamTerminalCmdKResponse_TerminalCommand"
      }), F7d = x.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamTerminalCmdKResponse_Chat"
      }), B7d = x.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamTerminalCmdKResponse_StatusUpdate"
      }), xoi = x.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
        no: 1,
        name: "edit_start",
        kind: "message",
        T: U7d,
        oneof: "response"
      }, {
        no: 2,
        name: "edit_stream",
        kind: "message",
        T: j7d,
        oneof: "response"
      }, {
        no: 3,
        name: "edit_end",
        kind: "message",
        T: $7d,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: H7d,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: W7d,
        oneof: "response"
      }]), U7d = x.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "max_end_line_number_exclusive",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "file_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "StreamCmdKResponse_EditStart"
      }), j7d = x.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "file_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "StreamCmdKResponse_EditStream"
      }), $7d = x.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
        no: 1,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "file_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "StreamCmdKResponse_EditEnd"
      }), H7d = x.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamCmdKResponse_Chat"
      }), W7d = x.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamCmdKResponse_StatusUpdate"
      }), G7d = x.makeMessageType("aiserver.v1.GetRelevantChunksRequest", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: VN,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Eoi
      }, {
        no: 3,
        name: "context_items",
        kind: "message",
        T: yyt,
        repeated: !0
      }, {
        no: 4,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: X$e
      }]), q7d = x.makeMessageType("aiserver.v1.StreamGetRelevantChunksResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: z7d,
        oneof: "response"
      }]), z7d = x.makeMessageType("aiserver.v1.GetRelevantChunksResponse", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: K7d,
        oneof: "response"
      }, {
        no: 2,
        name: "chain_of_thought_stream",
        kind: "message",
        T: V7d,
        oneof: "response"
      }]), V7d = x.makeMessageType("aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "GetRelevantChunksResponse_ChainOfThoughtStream"
      }), K7d = x.makeMessageType("aiserver.v1.GetRelevantChunksResponse.CodeBlocks", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: VN,
        repeated: !0
      }], {
        localName: "GetRelevantChunksResponse_CodeBlocks"
      });
    }
  }),
  T8,
  Y7d,
  cqo = L({
    "cloud_agent_scope_pb.js"() {
      "use strict";

      E(), hr(), T8 = x.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
        no: 1,
        name: "personal",
        kind: "message",
        T: Y7d,
        oneof: "scope"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "scope"
      }]), Y7d = x.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
    }
  }),
  X7d,
  uqo,
  Q7d,
  Z7d,
  J7d,
  e8d,
  t8d = L({
    "fastapply_pb.js"() {
      "use strict";

      E(), hr(), qu(), ju(), X7d = x.makeEnum("aiserver.v1.EditFate", [{
        no: 0,
        name: "EDIT_FATE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "EDIT_FATE_ACCEPTED",
        localName: "ACCEPTED"
      }, {
        no: 2,
        name: "EDIT_FATE_REJECTED",
        localName: "REJECTED"
      }, {
        no: 3,
        name: "EDIT_FATE_PARTIALLY_ACCEPTED",
        localName: "PARTIALLY_ACCEPTED"
      }]), uqo = x.makeEnum("aiserver.v1.FastApplySource", [{
        no: 0,
        name: "FAST_APPLY_SOURCE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "FAST_APPLY_SOURCE_COMPOSER",
        localName: "COMPOSER"
      }, {
        no: 2,
        name: "FAST_APPLY_SOURCE_CLICKED_APPLY",
        localName: "CLICKED_APPLY"
      }, {
        no: 3,
        name: "FAST_APPLY_SOURCE_CACHED_APPLY",
        localName: "CACHED_APPLY"
      }, {
        no: 4,
        name: "FAST_APPLY_SOURCE_COMPOSER_AGENT",
        localName: "COMPOSER_AGENT"
      }]), Q7d = x.makeMessageType("aiserver.v1.ReportEditFateRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fate",
        kind: "enum",
        T: x.getEnumType(X7d),
        opt: !0
      }, {
        no: 3,
        name: "num_accepted_partial_diffs",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "num_rejected_partial_diffs",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), Z7d = x.makeMessageType("aiserver.v1.ReportEditFateResponse", []), J7d = x.makeMessageType("aiserver.v1.WarmApplyRequest", () => [{
        no: 2,
        name: "current_file",
        kind: "message",
        T: nI
      }, {
        no: 3,
        name: "conversation",
        kind: "message",
        T: ky,
        repeated: !0
      }, {
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: Q9
      }, {
        no: 5,
        name: "source",
        kind: "enum",
        T: x.getEnumType(uqo)
      }, {
        no: 6,
        name: "willing_to_pay_extra_for_speed",
        kind: "scalar",
        T: 8
      }]), e8d = x.makeMessageType("aiserver.v1.WarmApplyResponse", []);
    }
  }),
  BEr,
  UEr,
  dqo,
  n8d,
  i8d,
  _vn,
  r8d,
  s8d,
  o8d,
  a8d,
  l8d,
  c8d,
  jEr,
  u8d,
  d8d,
  Roi,
  h8d,
  p8d,
  m8d = L({
    "lint_pb.js"() {
      "use strict";

      E(), hr(), qu(), BEr = x.makeEnum("aiserver.v1.LintDiscriminator", [{
        no: 0,
        name: "LINT_DISCRIMINATOR_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "LINT_DISCRIMINATOR_SPECIFIC_RULES",
        localName: "SPECIFIC_RULES"
      }, {
        no: 2,
        name: "LINT_DISCRIMINATOR_COMPILE_ERRORS",
        localName: "COMPILE_ERRORS"
      }, {
        no: 3,
        name: "LINT_DISCRIMINATOR_CHANGE_BEHAVIOR",
        localName: "CHANGE_BEHAVIOR"
      }, {
        no: 5,
        name: "LINT_DISCRIMINATOR_RELEVANCE",
        localName: "RELEVANCE"
      }, {
        no: 6,
        name: "LINT_DISCRIMINATOR_USER_AWARENESS",
        localName: "USER_AWARENESS"
      }, {
        no: 7,
        name: "LINT_DISCRIMINATOR_CORRECTNESS",
        localName: "CORRECTNESS"
      }, {
        no: 8,
        name: "LINT_DISCRIMINATOR_CHUNKING",
        localName: "CHUNKING"
      }, {
        no: 9,
        name: "LINT_DISCRIMINATOR_TYPO",
        localName: "TYPO"
      }, {
        no: 10,
        name: "LINT_DISCRIMINATOR_CONFIDENCE",
        localName: "CONFIDENCE"
      }, {
        no: 11,
        name: "LINT_DISCRIMINATOR_DISMISSED_BUGS",
        localName: "DISMISSED_BUGS"
      }]), UEr = x.makeEnum("aiserver.v1.LintGenerator", [{
        no: 0,
        name: "LINT_GENERATOR_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "LINT_GENERATOR_NAIVE",
        localName: "NAIVE"
      }, {
        no: 2,
        name: "LINT_GENERATOR_COMMENT_PIPELINE",
        localName: "COMMENT_PIPELINE"
      }, {
        no: 3,
        name: "LINT_GENERATOR_SIMPLE_BUG",
        localName: "SIMPLE_BUG"
      }, {
        no: 4,
        name: "LINT_GENERATOR_SIMPLE_LINT_RULES",
        localName: "SIMPLE_LINT_RULES"
      }]), dqo = x.makeMessageType("aiserver.v1.LintExplanationRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunk",
        kind: "message",
        T: _vn
      }, {
        no: 3,
        name: "line_selection",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "token_start_index",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "token_end_index",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "likely_alternate_token",
        kind: "scalar",
        T: 9
      }, {
        no: 7,
        name: "line_chunk_index_zero_based",
        kind: "scalar",
        T: 5
      }]), n8d = x.makeMessageType("aiserver.v1.LintExplanationResponse", () => [{
        no: 1,
        name: "explanation",
        kind: "scalar",
        T: 9
      }]), i8d = x.makeMessageType("aiserver.v1.LintExplanationResponse2", () => [{
        no: 1,
        name: "orig_line",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_line",
        kind: "scalar",
        T: 9
      }]), _vn = x.makeMessageType("aiserver.v1.LintChunk", () => [{
        no: 2,
        name: "chunk_contents",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "num_remaining_lines",
        kind: "scalar",
        T: 5
      }]), r8d = x.makeMessageType("aiserver.v1.LintChunkRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunk",
        kind: "message",
        T: _vn
      }, {
        no: 3,
        name: "use_speculative_linter",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), s8d = x.makeMessageType("aiserver.v1.LintChunkResponse", () => [{
        no: 1,
        name: "chunk_tokens",
        kind: "message",
        T: jEr,
        repeated: !0
      }]), o8d = x.makeMessageType("aiserver.v1.LintFimChunkRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "prefix",
        kind: "message",
        T: _vn
      }, {
        no: 3,
        name: "suffix",
        kind: "message",
        T: _vn
      }, {
        no: 4,
        name: "middle",
        kind: "message",
        T: _vn
      }]), a8d = x.makeMessageType("aiserver.v1.LintFimChunkResponse", () => [{
        no: 1,
        name: "middle_chunk_tokens",
        kind: "message",
        T: jEr,
        repeated: !0
      }]), l8d = x.makeMessageType("aiserver.v1.LintFileRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_contents",
        kind: "scalar",
        T: 9
      }]), c8d = x.makeMessageType("aiserver.v1.TokensWithLogprobs", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "log_probability",
        kind: "scalar",
        T: 2
      }]), jEr = x.makeMessageType("aiserver.v1.TokenIndex", () => [{
        no: 1,
        name: "tokens_with_logprobs",
        kind: "message",
        T: c8d,
        repeated: !0
      }, {
        no: 2,
        name: "actual_token",
        kind: "scalar",
        T: 9
      }]), u8d = x.makeMessageType("aiserver.v1.LintFileResponse", () => [{
        no: 1,
        name: "tokens",
        kind: "message",
        T: jEr,
        repeated: !0
      }]), d8d = x.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
        no: 1,
        name: "discriminator",
        kind: "enum",
        T: x.getEnumType(BEr)
      }, {
        no: 2,
        name: "allow",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "reasoning",
        kind: "scalar",
        T: 9
      }]), Roi = x.makeMessageType("aiserver.v1.AiLintBug", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 8,
        name: "uuid",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "replace_range",
        kind: "message",
        T: C8
      }, {
        no: 4,
        name: "replace_text",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "replace_initial_text",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "reevaluate_range",
        kind: "message",
        T: C8
      }, {
        no: 7,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "generator",
        kind: "enum",
        T: x.getEnumType(UEr)
      }, {
        no: 10,
        name: "discriminator_results",
        kind: "message",
        T: d8d,
        repeated: !0
      }, {
        no: 11,
        name: "logprobs_payload",
        kind: "message",
        T: h8d
      }]), h8d = x.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
        no: 1,
        name: "chunk",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "problematic_line",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_col",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "end_col",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "most_likely_replace",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "line_chunk_index_zero_based",
        kind: "scalar",
        T: 5
      }]), p8d = x.makeMessageType("aiserver.v1.AiLintRule", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  hqo,
  f8d,
  pqo,
  g8d,
  v8d,
  _8d,
  mqo,
  b8d = L({
    "context_ast_pb.js"() {
      "use strict";

      E(), hr(), hqo = x.makeMessageType("aiserver.v1.ContextAST", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: f8d,
        repeated: !0
      }]), f8d = x.makeMessageType("aiserver.v1.ContainerTree", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "nodes",
        kind: "message",
        T: pqo,
        repeated: !0
      }]), pqo = x.makeMessageType("aiserver.v1.ContainerTreeNode", () => [{
        no: 1,
        name: "container",
        kind: "message",
        T: v8d,
        oneof: "node"
      }, {
        no: 2,
        name: "blob",
        kind: "message",
        T: _8d,
        oneof: "node"
      }, {
        no: 3,
        name: "symbol",
        kind: "message",
        T: g8d,
        oneof: "node"
      }]), g8d = x.makeMessageType("aiserver.v1.ContainerTreeNode.Symbol", () => [{
        no: 1,
        name: "doc_string",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
      }, {
        no: 6,
        name: "references",
        kind: "message",
        T: mqo,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Symbol"
      }), v8d = x.makeMessageType("aiserver.v1.ContainerTreeNode.Container", () => [{
        no: 1,
        name: "doc_string",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "header",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "trailer",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "children",
        kind: "message",
        T: pqo,
        repeated: !0
      }, {
        no: 6,
        name: "references",
        kind: "message",
        T: mqo,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Container"
      }), _8d = x.makeMessageType("aiserver.v1.ContainerTreeNode.Blob", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ContainerTreeNode_Blob"
      }), mqo = x.makeMessageType("aiserver.v1.ContainerTreeNode.Reference", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }], {
        localName: "ContainerTreeNode_Reference"
      });
    }
  }),
  y8d,
  fqo,
  S8d,
  $Er,
  k8d,
  w8d,
  C8d,
  T8d,
  E8d,
  I8d,
  x8d,
  A8d,
  R8d,
  P8d,
  M8d,
  D8d,
  N8d,
  L8d,
  O8d,
  gqo,
  F8d,
  f6e