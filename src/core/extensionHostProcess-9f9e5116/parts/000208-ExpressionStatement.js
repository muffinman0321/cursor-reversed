T();
var ZXa = t.makeEnum("origin.v1.CodeIntelligenceProvenance", [{
    no: 0,
    name: "CODE_INTELLIGENCE_PROVENANCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODE_INTELLIGENCE_PROVENANCE_EXACT_SCIP",
    localName: "EXACT_SCIP"
  }, {
    no: 2,
    name: "CODE_INTELLIGENCE_PROVENANCE_HYBRID",
    localName: "HYBRID"
  }, {
    no: 3,
    name: "CODE_INTELLIGENCE_PROVENANCE_SEARCH",
    localName: "SEARCH"
  }]),
  Mme = t.makeMessageType("origin.v1.CodeIntelligenceIndex", () => [{
    no: 1,
    name: "indexed_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "provenance",
    kind: "enum",
    T: t.getEnumType(ZXa)
  }]),
  Ome = t.makeMessageType("origin.v1.CodeIntelligencePosition", () => [{
    no: 1,
    name: "line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "utf16_column",
    kind: "scalar",
    T: 13
  }]),
  Pme = t.makeMessageType("origin.v1.CodeIntelligenceRange", () => [{
    no: 1,
    name: "start_line",
    kind: "scalar",
    T: 13
  }, {
    no: 2,
    name: "start_utf16_column",
    kind: "scalar",
    T: 13
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "end_utf16_column",
    kind: "scalar",
    T: 13
  }]),
  Q0 = t.makeMessageType("origin.v1.CodeIntelligenceLocation", () => [{
    no: 1,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "range",
    kind: "message",
    T: Pme
  }]),
  bme = t.makeMessageType("origin.v1.ResolvedCodeIntelligenceSymbol", () => [{
    no: 1,
    name: "opaque_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "occurrence_range",
    kind: "message",
    T: Pme
  }, {
    no: 3,
    name: "definition",
    kind: "message",
    T: Q0,
    opt: !0
  }, {
    no: 4,
    name: "signature",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "documentation",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "definitions",
    kind: "message",
    T: Q0,
    repeated: !0
  }, {
    no: 7,
    name: "kind",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  eJa = t.makeMessageType("origin.v1.ResolveCodeIntelligenceSymbolAtPositionRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "position",
    kind: "message",
    T: Ome
  }]),
  nJa = t.makeMessageType("origin.v1.ResolveCodeIntelligenceSymbolAtPositionResponse", () => [{
    no: 1,
    name: "index",
    kind: "message",
    T: Mme
  }, {
    no: 2,
    name: "symbol",
    kind: "message",
    T: bme,
    opt: !0
  }]),
  aJa = t.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionRequest", () => [{
    no: 1,
    name: "repo",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "position",
    kind: "message",
    T: Ome
  }]),
  tJa = t.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionHeader", () => [{
    no: 1,
    name: "index",
    kind: "message",
    T: Mme
  }, {
    no: 2,
    name: "symbol",
    kind: "message",
    T: bme,
    opt: !0
  }]),
  rJa = t.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionResult", () => [{
    no: 1,
    name: "location",
    kind: "message",
    T: Q0
  }, {
    no: 2,
    name: "is_definition",
    kind: "scalar",
    T: 8
  }]),
  sJa = t.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionTrailer", () => [{
    no: 1,
    name: "total_count",
    kind: "scalar",
    T: 13
  }]),
  oJa = t.makeMessageType("origin.v1.FindCodeIntelligenceReferencesAtPositionResponse", () => [{
    no: 1,
    name: "header",
    kind: "message",
    T: tJa,
    oneof: "chunk"
  }, {
    no: 2,
    name: "result",
    kind: "message",
    T: rJa,
    oneof: "chunk"
  }, {
    no: 3,
    name: "trailer",
    kind: "message",
    T: sJa,
    oneof: "chunk"
  }]);
T();
var iJa = t.makeEnum("origin.v1.DiffRelayOwnerPrivacyClass", [{
    no: 0,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_NO_DURABLE",
    localName: "NO_DURABLE"
  }, {
    no: 2,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_NO_TRAINING",
    localName: "NO_TRAINING"
  }, {
    no: 3,
    name: "DIFF_RELAY_OWNER_PRIVACY_CLASS_TRAINING_ALLOWED",
    localName: "TRAINING_ALLOWED"
  }]),
  lJa = t.makeEnum("origin.v1.DiffRelayContentEncoding", [{
    no: 0,
    name: "DIFF_RELAY_CONTENT_ENCODING_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_CONTENT_ENCODING_IDENTITY",
    localName: "IDENTITY"
  }]),
  mJa = t.makeEnum("origin.v1.DiffRelayNotServedReason", [{
    no: 0,
    name: "DIFF_RELAY_NOT_SERVED_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DIFF_RELAY_NOT_SERVED_REASON_RELAY_DISABLED",
    localName: "RELAY_DISABLED"
  }, {
    no: 2,
    name: "DIFF_RELAY_NOT_SERVED_REASON_VIEWER_GATE_OFF",
    localName: "VIEWER_GATE_OFF"
  }, {
    no: 3,
    name: "DIFF_RELAY_NOT_SERVED_REASON_REPO_KILL_SWITCH",
    localName: "REPO_KILL_SWITCH"
  }, {
    no: 4,
    name: "DIFF_RELAY_NOT_SERVED_REASON_GITHUB_FACT_MISSING",
    localName: "GITHUB_FACT_MISSING"
  }, {
    no: 5,
    name: "DIFF_RELAY_NOT_SERVED_REASON_GITHUB_FACT_STALE",
    localName: "GITHUB_FACT_STALE"
  }, {
    no: 6,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_INCOMPLETE",
    localName: "MIRROR_INCOMPLETE"
  }, {
    no: 7,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_STATE_CHANGED",
    localName: "MIRROR_STATE_CHANGED"
  }, {
    no: 8,
    name: "DIFF_RELAY_NOT_SERVED_REASON_MIRROR_UNVERIFIED",
    localName: "MIRROR_UNVERIFIED"
  }]),
  qg = t.makeMessageType("origin.v1.DiffRelayTarget", () => [{
    no: 1,
    name: "identifier",
    kind: "message",
    T: ne
  }, {
    no: 2,
    name: "change_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 3,
    name: "version_number",
    kind: "scalar",
    T: 4,
    opt: !0
  }, {
    no: 4,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "base_is_merge_base",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "from",
    kind: "message",
    T: cJa,
    opt: !0
  }]),
  cJa = t.makeMessageType("origin.v1.DiffRelayCommitPair", () => [{
    no: 1,
    name: "head_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "base_commit_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "base_is_merge_base",
    kind: "scalar",
    T: 8
  }]),
  dJa = t.makeMessageType("origin.v1.GetDiffListingClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: qg
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "shadow",
    kind: "scalar",
    T: 8
  }]),
  uJa = t.makeMessageType("origin.v1.StreamDiffFilesClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: qg
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "thread_anchors",
    kind: "message",
    T: pJa,
    opt: !0
  }]),
  pJa = t.makeMessageType("origin.v1.DiffRelayStreamThreadAnchorSource", () => [{
    no: 1,
    name: "change_number",
    kind: "scalar",
    T: 4
  }]),
  _Ja = t.makeMessageType("origin.v1.GetDiffFileClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: qg
  }, {
    no: 2,
    name: "service_request",
    kind: "scalar",
    T: 12
  }, {
    no: 3,
    name: "shadow",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "thread_anchors",
    kind: "message",
    T: TJa,
    opt: !0
  }]),
  TJa = t.makeMessageType("origin.v1.DiffRelayThreadAnchorSource", () => [{
    no: 1,
    name: "change_number",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "from_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "to_path",
    kind: "scalar",
    T: 9
  }]),
  gJa = t.makeMessageType("origin.v1.GetDiffEngineInfoClientRequest", () => [{
    no: 1,
    name: "service_request",
    kind: "scalar",
    T: 12
  }]),
  kJa = t.makeMessageType("origin.v1.PortAnchorsClientRequest", () => [{
    no: 1,
    name: "target",
    kind: "message",
    T: qg
  }, {
    no: 2,
    name: "source",
    kind: "message",
    T: qg
  }, {
    no: 3,
    name: "service_request",
    kind: "scalar",
    T: 12
  }]),
  Hg = t.makeMessageType("origin.v1.OriginDiffEnvelope", () => [{
    no: 1,
    name: "payload",
    kind: "scalar",
    T: 12,
    oneof: "body"
  }, {
    no: 2,
    name: "oversized",
    kind: "message",
    T: vJa,
    oneof: "body"
  }, {
    no: 3,
    name: "not_served",
    kind: "message",
    T: hJa,
    oneof: "body"
  }, {
    no: 4,
    name: "content_encoding",
    kind: "enum",
    T: t.getEnumType(lJa)
  }, {
    no: 5,
    name: "chunk_index",
    kind: "scalar",
    T: 13
  }, {
    no: 6,
    name: "done",
    kind: "scalar",
    T: 8
  }, {
    no: 7,
    name: "owner_privacy_class",
    kind: "enum",
    T: t.getEnumType(iJa)
  }]),
  vJa = t.makeMessageType("origin.v1.DiffRelayOversized", () => [{
    no: 1,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }, {
    no: 2,
    name: "max_bytes",
    kind: "scalar",
    T: 4
  }]),
  hJa = t.makeMessageType("origin.v1.DiffRelayNotServed", () => [{
    no: 1,
    name: "reason",
    kind: "enum",
    T: t.getEnumType(mJa)
  }]);
T(), T();