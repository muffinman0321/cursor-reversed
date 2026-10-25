const tx = Da.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 6,
      name: "repositories",
      kind: "message",
      T: Fm,
      repeated: !0
    }, {
      no: 7,
      name: "context_blocks",
      kind: "message",
      T: rx,
      repeated: !0
    }, {
      no: 13,
      name: "explicit_context",
      kind: "message",
      T: Wt
    }, {
      no: 14,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 15,
      name: "linter_errors",
      kind: "message",
      T: Kt
    }]),
    rx = Da.makeMessageType("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock", () => [{
      no: 1,
      name: "context_type",
      kind: "enum",
      T: Da.getEnumType(ix)
    }, {
      no: 2,
      name: "blocks",
      kind: "message",
      T: Rt,
      repeated: !0
    }], {
      localName: "StreamInlineLongCompletionRequest_ContextBlock"
    }),
    ix = Da.makeEnum("aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
      no: 0,
      name: "CONTEXT_TYPE_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "CONTEXT_TYPE_RECENT_LOCATIONS",
      localName: "RECENT_LOCATIONS"
    }]),
    mx = Da.makeMessageType("aiserver.v1.StreamAiPreviewsIntent", () => [{
      no: 1,
      name: "main_symbols_to_analyze_from_go_to_def",
      kind: "message",
      T: nr,
      repeated: !0
    }, {
      no: 4,
      name: "main_symbol_hover_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "related_symbols",
      kind: "message",
      T: nr,
      repeated: !0
    }, {
      no: 6,
      name: "main_symbols_to_analyze_from_implementations",
      kind: "message",
      T: nr,
      repeated: !0
    }]),
    lx = Da.makeMessageType("aiserver.v1.StreamAiPreviewsRequest", () => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: Lt
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: mx
    }, {
      no: 14,
      name: "model_details",
      kind: "message",
      T: Gt
    }, {
      no: 15,
      name: "is_detailed",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    dx = Da.makeMessageType("aiserver.v1.StreamAiPreviewsResponse", () => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
  const cx = Da.makeMessageType("aiserver.v1.ReportInlineActionRequest", () => [{
      no: 1,
      name: "action",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }]),
    Tx = Da.makeMessageType("aiserver.v1.ReportInlineActionResponse", []);
  const px = Da.makeMessageType("aiserver.v1.BidiRequestId", () => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }]),
    ux = Da.makeMessageType("aiserver.v1.BidiPollRequest", () => [{
      no: 1,
      name: "request_id",
      kind: "message",
      T: px
    }, {
      no: 2,
      name: "start_request",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    _x = Da.makeMessageType("aiserver.v1.BidiPollResponse", () => [{
      no: 1,
      name: "seqno",
      kind: "scalar",
      T: 3
    }, {
      no: 2,
      name: "data",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "eof",
      kind: "scalar",
      T: 8,
      opt: !0
    }]);