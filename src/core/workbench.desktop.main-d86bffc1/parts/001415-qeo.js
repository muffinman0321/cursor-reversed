qeo,
  zeo,
  eVu,
  tVu,
  nVu,
  qGi = W({
    "docs_pb.js"() {
      "use strict";

      I(), yi(), qeo = S.makeMessageType("aiserver.v1.DocumentationMetadata", () => [{
        no: 1,
        name: "prefix_url",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_different_prefix_origin",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "true_prefix_url",
        kind: "scalar",
        T: 9
      }, {
        no: 5,
        name: "public",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "team_id",
        kind: "scalar",
        T: 5,
        opt: !0
      }]), zeo = S.makeMessageType("aiserver.v1.DocumentationChunk", () => [{
        no: 1,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "page_url",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "documentation_chunk",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
      }, {
        no: 5,
        name: "page_title",
        kind: "scalar",
        T: 9
      }]), eVu = S.makeMessageType("aiserver.v1.DocumentationQueryRequest", () => [{
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "top_k",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "rerank_results",
        kind: "scalar",
        T: 8
      }]), tVu = S.makeMessageType("aiserver.v1.DocumentationQueryResponse", () => [{
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "doc_chunks",
        kind: "message",
        T: zeo,
        repeated: !0
      }, {
        no: 4,
        name: "status",
        kind: "enum",
        T: S.getEnumType(nVu)
      }]), nVu = S.makeEnum("aiserver.v1.DocumentationQueryResponse.Status", [{
        no: 0,
        name: "STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "STATUS_NOT_FOUND",
        localName: "NOT_FOUND"
      }, {
        no: 2,
        name: "STATUS_SUCCESS",
        localName: "SUCCESS"
      }, {
        no: 3,
        name: "STATUS_FAILURE",
        localName: "FAILURE"
      }]);
    }
  }),
  iVu,
  Keo,
  rVu,
  Yeo,
  sVu,
  Xeo,
  oVu,
  Zeo,
  aVu,
  Qeo,
  cVu,
  Jeo,
  lVu,
  eto,
  uVu,
  zGi,
  tto,
  KGi,
  dVu,
  nto,
  hVu,
  ito,
  pVu,
  rto,
  mVu,
  gVu,
  fVu,
  vVu,
  BGt,
  sto,
  oto,
  ato,
  UGt = W({
    "shadow_workspace_pb.js"() {
      "use strict";

      I(), yi(), Iwt(), Su(), uu(), QX(), iVu = S.makeMessageType("aiserver.v1.SwTrackModelRequest", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }]), Keo = S.makeMessageType("aiserver.v1.SwTrackModelResponse", []), rVu = S.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorRequest", () => [{
        no: 1,
        name: "diagnostics_args",
        kind: "message",
        T: vNn
      }]), Yeo = S.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorResponse", () => [{
        no: 1,
        name: "diagnostics_result",
        kind: "message",
        T: E8e
      }]), sVu = S.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsRequest", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_contents",
        kind: "scalar",
        T: 9
      }]), Xeo = S.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsResponse", () => [{
        no: 1,
        name: "new_linter_errors",
        kind: "message",
        T: xee,
        repeated: !0
      }]), oVu = S.makeMessageType("aiserver.v1.SwGetExplicitContextRequest", []), Zeo = S.makeMessageType("aiserver.v1.SwGetExplicitContextResponse", () => [{
        no: 1,
        name: "explicit_context",
        kind: "message",
        T: sF
      }]), aVu = S.makeMessageType("aiserver.v1.SwGetEnvironmentInfoRequest", []), Qeo = S.makeMessageType("aiserver.v1.SwGetEnvironmentInfoResponse", () => [{
        no: 1,
        name: "environment_info",
        kind: "message",
        T: JTi
      }]), cVu = S.makeMessageType("aiserver.v1.SwGetLinterErrorsRequest", () => [{
        no: 1,
        name: "absolute_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Jeo = S.makeMessageType("aiserver.v1.SwGetLinterErrorsResponse", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: mN,
        repeated: !0
      }]), lVu = S.makeMessageType("aiserver.v1.SwGetMcpToolsRequest", () => [{
        no: 1,
        name: "browser_integration_preference",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), eto = S.makeMessageType("aiserver.v1.SwGetMcpToolsResponse", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: fet,
        repeated: !0
      }]), uVu = S.makeMessageType("aiserver.v1.SwCallClientSideV2ToolRequest", () => [{
        no: 1,
        name: "tool_call",
        kind: "message",
        T: ohe
      }, {
        no: 2,
        name: "composer_id",
        kind: "scalar",
        T: 9
      }]), zGi = S.makeMessageType("aiserver.v1.SwCallClientSideV2ToolResponse", () => [{
        no: 1,
        name: "tool_result",
        kind: "message",
        T: PR
      }]), tto = S.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest", () => [{
        no: 1,
        name: "include_pattern",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "exclude_pattern",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "repository_info",
        kind: "message",
        T: S1
      }]), KGi = S.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse", () => [{
        no: 1,
        name: "glob_filter",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "not_glob_filter",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), dVu = S.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenRequest", () => [{
        no: 1,
        name: "access_token",
        kind: "scalar",
        T: 9
      }]), nto = S.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenResponse", []), hVu = S.makeMessageType("aiserver.v1.ShadowHealthCheckRequest", []), ito = S.makeMessageType("aiserver.v1.ShadowHealthCheckResponse", []), pVu = S.makeMessageType("aiserver.v1.SwSyncIndexRequest", () => [{
        no: 1,
        name: "repository_info",
        kind: "message",
        T: S1
      }, {
        no: 2,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "indexing_progress_threshold",
        kind: "scalar",
        T: 1,
        opt: !0
      }]), rto = S.makeMessageType("aiserver.v1.SwSyncIndexResponse", []), mVu = S.makeMessageType("aiserver.v1.GetLintsForChangeRequest", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: gVu,
        repeated: !0
      }, {
        no: 2,
        name: "include_quick_fixes",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "do_not_use_in_prod_new_files_should_be_temporarily_created_for_increased_accuracy",
        kind: "scalar",
        T: 8
      }]), gVu = S.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "initial_content",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "final_content",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "get_all_lints_not_just_delta_lints_for_ranges_in_final_model",
        kind: "message",
        T: fVu,
        opt: !0
      }], {
        localName: "GetLintsForChangeRequest_File"
      }), fVu = S.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.RangeCollection", () => [{
        no: 1,
        name: "ranges",
        kind: "message",
        T: vVu,
        repeated: !0
      }], {
        localName: "GetLintsForChangeRequest_File_RangeCollection"
      }), vVu = S.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.IRange", () => [{
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "start_column",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "end_column",
        kind: "scalar",
        T: 5
      }], {
        localName: "GetLintsForChangeRequest_File_IRange"
      }), BGt = S.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
        no: 1,
        name: "lints",
        kind: "message",
        T: sto,
        repeated: !0
      }]), sto = S.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 9,
        name: "quick_fixes",
        kind: "message",
        T: oto,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint"
      }), oto = S.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "is_preferred",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "edits",
        kind: "message",
        T: ato,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint_QuickFix"
      }), ato = S.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
      }, {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
      }], {
        localName: "GetLintsForChangeResponse_Lint_QuickFix_Edit"
      });
    }
  }),
  cto = {}