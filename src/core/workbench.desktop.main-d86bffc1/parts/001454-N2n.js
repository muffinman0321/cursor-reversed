N2n = W({
    "cmdk_pb.js"() {
      "use strict";

      I(), yi(), i4(), Su(), J$(), Nu(), Hji = S.makeMessageType("aiserver.v1.RerankCmdKContextRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: ktt,
        repeated: !0
      }, {
        no: 3,
        name: "legacy_context",
        kind: "message",
        T: ILe
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: D2n
      }]), dZu = S.makeMessageType("aiserver.v1.RerankCmdKContextResponse", () => [{
        no: 1,
        name: "context_status_update",
        kind: "message",
        T: A2n,
        oneof: "response"
      }, {
        no: 2,
        name: "missing_context_items",
        kind: "message",
        T: R2n,
        oneof: "response"
      }, {
        no: 3,
        name: "did_call",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), hZu = S.makeMessageType("aiserver.v1.RerankTerminalCmdKContextRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: ktt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Vio
      }]), pZu = S.makeMessageType("aiserver.v1.RerankTerminalCmdKContextResponse", () => [{
        no: 1,
        name: "context_status_update",
        kind: "message",
        T: A2n,
        oneof: "response"
      }, {
        no: 2,
        name: "missing_context_items",
        kind: "message",
        T: R2n,
        oneof: "response"
      }]), Vio = S.makeMessageType("aiserver.v1.TerminalCmdKOptions", () => [{
        no: 3,
        name: "model_details",
        kind: "message",
        T: Cf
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
      }]), D2n = S.makeMessageType("aiserver.v1.CmdKOptions", () => [{
        no: 3,
        name: "model_details",
        kind: "message",
        T: Cf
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
      }]), qio = S.makeMessageType("aiserver.v1.CmdKUpcomingEdit", () => [{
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
      }]), P2n = S.makeMessageType("aiserver.v1.CmdKPreviousEdit", () => [{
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
      }]), mZu = S.makeMessageType("aiserver.v1.StreamHypermodeRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: ktt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: D2n
      }, {
        no: 4,
        name: "cmd_k_debug_info",
        kind: "message",
        T: Bve
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: ILe
      }, {
        no: 7,
        name: "previous_edit",
        kind: "message",
        T: P2n,
        opt: !0
      }, {
        no: 8,
        name: "previous_edits",
        kind: "message",
        T: P2n,
        repeated: !0
      }, {
        no: 12,
        name: "upcoming_edits",
        kind: "message",
        T: qio,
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
        T: Gue,
        repeated: !0
      }, {
        no: 11,
        name: "links",
        kind: "message",
        T: oEi,
        repeated: !0
      }, {
        no: 13,
        name: "diff_history",
        kind: "message",
        T: Lq,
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
        T: Kio,
        opt: !0
      }]), zio = S.makeMessageType("aiserver.v1.StreamCmdKRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: ktt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: D2n
      }, {
        no: 4,
        name: "cmd_k_debug_info",
        kind: "message",
        T: Bve
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: ILe
      }, {
        no: 7,
        name: "previous_edit",
        kind: "message",
        T: P2n,
        opt: !0
      }, {
        no: 8,
        name: "previous_edits",
        kind: "message",
        T: P2n,
        repeated: !0
      }, {
        no: 12,
        name: "upcoming_edits",
        kind: "message",
        T: qio,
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
        T: Gue,
        repeated: !0
      }, {
        no: 11,
        name: "links",
        kind: "message",
        T: oEi,
        repeated: !0
      }, {
        no: 13,
        name: "diff_history",
        kind: "message",
        T: Lq,
        repeated: !0
      }, {
        no: 14,
        name: "diff_to_base_branch",
        kind: "message",
        T: gZu,
        opt: !0
      }, {
        no: 15,
        name: "timing_info",
        kind: "message",
        T: Kio,
        opt: !0
      }, {
        no: 16,
        name: "rules",
        kind: "message",
        T: sDe,
        repeated: !0
      }]), gZu = S.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff", () => [{
        no: 1,
        name: "file_diffs",
        kind: "message",
        T: fZu,
        repeated: !0
      }, {
        no: 2,
        name: "commits",
        kind: "message",
        T: ELe,
        repeated: !0
      }], {
        localName: "StreamCmdKRequest_BranchDiff"
      }), fZu = S.makeMessageType("aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff", () => [{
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
      }), Kio = S.makeMessageType("aiserver.v1.TimingInfo", () => [{
        no: 1,
        name: "user_input_time",
        kind: "scalar",
        T: 1
      }, {
        no: 2,
        name: "stream_cmdk_time",
        kind: "scalar",
        T: 1
      }]), Yio = S.makeMessageType("aiserver.v1.StreamTerminalCmdKRequest", () => [{
        no: 1,
        name: "context_items",
        kind: "message",
        T: ktt,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: Vio
      }, {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "legacy_context",
        kind: "message",
        T: ILe
      }]), ILe = S.makeMessageType("aiserver.v1.CmdKLegacyContext", () => [{
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: sF
      }, {
        no: 12,
        name: "prompt_code_blocks",
        kind: "message",
        T: EM,
        repeated: !0
      }, {
        no: 10,
        name: "documentation_identifiers",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Xio = S.makeMessageType("aiserver.v1.StreamCmdKResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: L2n,
        oneof: "response"
      }, {
        no: 2,
        name: "context_status_update",
        kind: "message",
        T: A2n,
        oneof: "response"
      }, {
        no: 3,
        name: "missing_context_items",
        kind: "message",
        T: R2n,
        oneof: "response"
      }]), vZu = S.makeMessageType("aiserver.v1.StreamTerminalCmdKResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: _Zu,
        oneof: "response"
      }, {
        no: 2,
        name: "context_status_update",
        kind: "message",
        T: A2n,
        oneof: "response"
      }, {
        no: 3,
        name: "missing_context_items",
        kind: "message",
        T: R2n,
        oneof: "response"
      }]), _Zu = S.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse", () => [{
        no: 1,
        name: "terminal_command",
        kind: "message",
        T: bZu,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: yZu,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: SZu,
        oneof: "response"
      }]), bZu = S.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand", () => [{
        no: 1,
        name: "partial_command",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamTerminalCmdKResponse_TerminalCommand"
      }), yZu = S.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamTerminalCmdKResponse_Chat"
      }), SZu = S.makeMessageType("aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamTerminalCmdKResponse_StatusUpdate"
      }), L2n = S.makeMessageType("aiserver.v1.StreamCmdKResponse", () => [{
        no: 1,
        name: "edit_start",
        kind: "message",
        T: kZu,
        oneof: "response"
      }, {
        no: 2,
        name: "edit_stream",
        kind: "message",
        T: wZu,
        oneof: "response"
      }, {
        no: 3,
        name: "edit_end",
        kind: "message",
        T: CZu,
        oneof: "response"
      }, {
        no: 4,
        name: "chat",
        kind: "message",
        T: TZu,
        oneof: "response"
      }, {
        no: 5,
        name: "status_update",
        kind: "message",
        T: EZu,
        oneof: "response"
      }]), kZu = S.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStart", () => [{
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
      }), wZu = S.makeMessageType("aiserver.v1.StreamCmdKResponse.EditStream", () => [{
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
      }), CZu = S.makeMessageType("aiserver.v1.StreamCmdKResponse.EditEnd", () => [{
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
      }), TZu = S.makeMessageType("aiserver.v1.StreamCmdKResponse.Chat", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "StreamCmdKResponse_Chat"
      }), EZu = S.makeMessageType("aiserver.v1.StreamCmdKResponse.StatusUpdate", () => [{
        no: 1,
        name: "messages",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "StreamCmdKResponse_StatusUpdate"
      }), IZu = S.makeMessageType("aiserver.v1.GetRelevantChunksRequest", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: EM,
        repeated: !0
      }, {
        no: 2,
        name: "cmd_k_options",
        kind: "message",
        T: D2n
      }, {
        no: 3,
        name: "context_items",
        kind: "message",
        T: ktt,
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
        T: ILe
      }]), xZu = S.makeMessageType("aiserver.v1.StreamGetRelevantChunksResponseContextWrapped", () => [{
        no: 1,
        name: "real_response",
        kind: "message",
        T: AZu,
        oneof: "response"
      }]), AZu = S.makeMessageType("aiserver.v1.GetRelevantChunksResponse", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: MZu,
        oneof: "response"
      }, {
        no: 2,
        name: "chain_of_thought_stream",
        kind: "message",
        T: RZu,
        oneof: "response"
      }]), RZu = S.makeMessageType("aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }], {
        localName: "GetRelevantChunksResponse_ChainOfThoughtStream"
      }), MZu = S.makeMessageType("aiserver.v1.GetRelevantChunksResponse.CodeBlocks", () => [{
        no: 1,
        name: "code_blocks",
        kind: "message",
        T: EM,
        repeated: !0
      }], {
        localName: "GetRelevantChunksResponse_CodeBlocks"
      });
    }
  }),
  DZu,
  Zio,
  PZu,
  LZu,
  NZu,
  OZu,
  FZu = W({
    "fastapply_pb.js"() {
      "use strict";

      I(), yi(), Su(), Nu(), DZu = S.makeEnum("aiserver.v1.EditFate", [{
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
      }]), Zio = S.makeEnum("aiserver.v1.FastApplySource", [{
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
      }]), PZu = S.makeMessageType("aiserver.v1.ReportEditFateRequest", () => [{
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "fate",
        kind: "enum",
        T: S.getEnumType(DZu),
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
      }]), LZu = S.makeMessageType("aiserver.v1.ReportEditFateResponse", []), NZu = S.makeMessageType("aiserver.v1.WarmApplyRequest", () => [{
        no: 2,
        name: "current_file",
        kind: "message",
        T: JC
      }, {
        no: 3,
        name: "conversation",
        kind: "message",
        T: Nv,
        repeated: !0
      }, {
        no: 4,
        name: "explicit_context",
        kind: "message",
        T: sF
      }, {
        no: 5,
        name: "source",
        kind: "enum",
        T: S.getEnumType(Zio)
      }, {
        no: 6,
        name: "willing_to_pay_extra_for_speed",
        kind: "scalar",
        T: 8
      }]), OZu = S.makeMessageType("aiserver.v1.WarmApplyResponse", []);
    }
  }),
  Wji,
  Gji,
  Qio,
  BZu,
  UZu,
  ijt,
  $Zu,
  HZu,
  WZu,
  GZu,
  jZu,
  VZu,
  jji,
  qZu,
  zZu,
  O2n,
  KZu,
  YZu,
  XZu = W({
    "lint_pb.js"() {
      "use strict";

      I(), yi(), Su(), Wji = S.makeEnum("aiserver.v1.LintDiscriminator", [{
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
      }]), Gji = S.makeEnum("aiserver.v1.LintGenerator", [{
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
      }]), Qio = S.makeMessageType("aiserver.v1.LintExplanationRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunk",
        kind: "message",
        T: ijt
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
      }]), BZu = S.makeMessageType("aiserver.v1.LintExplanationResponse", () => [{
        no: 1,
        name: "explanation",
        kind: "scalar",
        T: 9
      }]), UZu = S.makeMessageType("aiserver.v1.LintExplanationResponse2", () => [{
        no: 1,
        name: "orig_line",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_line",
        kind: "scalar",
        T: 9
      }]), ijt = S.makeMessageType("aiserver.v1.LintChunk", () => [{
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
      }]), $Zu = S.makeMessageType("aiserver.v1.LintChunkRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "chunk",
        kind: "message",
        T: ijt
      }, {
        no: 3,
        name: "use_speculative_linter",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), HZu = S.makeMessageType("aiserver.v1.LintChunkResponse", () => [{
        no: 1,
        name: "chunk_tokens",
        kind: "message",
        T: jji,
        repeated: !0
      }]), WZu = S.makeMessageType("aiserver.v1.LintFimChunkRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "prefix",
        kind: "message",
        T: ijt
      }, {
        no: 3,
        name: "suffix",
        kind: "message",
        T: ijt
      }, {
        no: 4,
        name: "middle",
        kind: "message",
        T: ijt
      }]), GZu = S.makeMessageType("aiserver.v1.LintFimChunkResponse", () => [{
        no: 1,
        name: "middle_chunk_tokens",
        kind: "message",
        T: jji,
        repeated: !0
      }]), jZu = S.makeMessageType("aiserver.v1.LintFileRequest", () => [{
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_contents",
        kind: "scalar",
        T: 9
      }]), VZu = S.makeMessageType("aiserver.v1.TokensWithLogprobs", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "log_probability",
        kind: "scalar",
        T: 2
      }]), jji = S.makeMessageType("aiserver.v1.TokenIndex", () => [{
        no: 1,
        name: "tokens_with_logprobs",
        kind: "message",
        T: VZu,
        repeated: !0
      }, {
        no: 2,
        name: "actual_token",
        kind: "scalar",
        T: 9
      }]), qZu = S.makeMessageType("aiserver.v1.LintFileResponse", () => [{
        no: 1,
        name: "tokens",
        kind: "message",
        T: jji,
        repeated: !0
      }]), zZu = S.makeMessageType("aiserver.v1.LintDiscriminatorResult", () => [{
        no: 1,
        name: "discriminator",
        kind: "enum",
        T: S.getEnumType(Wji)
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
      }]), O2n = S.makeMessageType("aiserver.v1.AiLintBug", () => [{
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
        T: K3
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
        T: K3
      }, {
        no: 7,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
      }, {
        no: 9,
        name: "generator",
        kind: "enum",
        T: S.getEnumType(Gji)
      }, {
        no: 10,
        name: "discriminator_results",
        kind: "message",
        T: zZu,
        repeated: !0
      }, {
        no: 11,
        name: "logprobs_payload",
        kind: "message",
        T: KZu
      }]), KZu = S.makeMessageType("aiserver.v1.LogprobsLintPayload", () => [{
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
      }]), YZu = S.makeMessageType("aiserver.v1.AiLintRule", () => [{
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  Jio,
  ZZu,
  ero,
  QZu,
  JZu,
  eQu,
  tro,
  tQu = W({
    "context_ast_pb.js"() {
      "use strict";

      I(), yi(), Jio = S.makeMessageType("aiserver.v1.ContextAST", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: ZZu,
        repeated: !0
      }]), ZZu = S.makeMessageType("aiserver.v1.ContainerTree", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "nodes",
        kind: "message",
        T: ero,
        repeated: !0
      }]), ero = S.makeMessageType("aiserver.v1.ContainerTreeNode", () => [{
        no: 1,
        name: "container",
        kind: "message",
        T: JZu,
        oneof: "node"
      }, {
        no: 2,
        name: "blob",
        kind: "message",
        T: eQu,
        oneof: "node"
      }, {
        no: 3,
        name: "symbol",
        kind: "message",
        T: QZu,
        oneof: "node"
      }]), QZu = S.makeMessageType("aiserver.v1.ContainerTreeNode.Symbol", () => [{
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
        T: tro,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Symbol"
      }), JZu = S.makeMessageType("aiserver.v1.ContainerTreeNode.Container", () => [{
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
        T: ero,
        repeated: !0
      }, {
        no: 6,
        name: "references",
        kind: "message",
        T: tro,
        repeated: !0
      }, {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
      }], {
        localName: "ContainerTreeNode_Container"
      }), eQu = S.makeMessageType("aiserver.v1.ContainerTreeNode.Blob", () => [{
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9,
        opt: !0
      }], {
        localName: "ContainerTreeNode_Blob"
      }), tro = S.makeMessageType("aiserver.v1.ContainerTreeNode.Reference", () => [{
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
  nQu,
  nro,
  iQu,
  Vji,
  rQu,
  sQu,
  oQu,
  aQu,
  cQu,
  lQu,
  uQu,
  dQu,
  hQu,
  pQu,
  mQu,
  gQu,
  fQu,
  vQu,
  _Qu,
  iro,
  bQu,
  lTe