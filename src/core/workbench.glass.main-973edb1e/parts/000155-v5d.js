v5d,
  fHo,
  _5d,
  gHo,
  b5d,
  vHo,
  y5d,
  _Ho,
  S5d,
  bHo,
  k5d,
  yHo,
  w5d,
  SHo,
  C5d,
  YTr,
  kHo,
  XTr,
  T5d,
  wHo,
  E5d,
  CHo,
  I5d,
  THo,
  x5d,
  A5d,
  R5d,
  P5d,
  ivn,
  EHo,
  IHo,
  xHo,
  rvn = L({
    "shadow_workspace_pb.js"() {
      "use strict";

      E(), hr(), NBt(), qu(), Lu(), Vse(), v5d = x.makeMessageType("aiserver.v1.SwTrackModelRequest", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }]), fHo = x.makeMessageType("aiserver.v1.SwTrackModelResponse", []), _5d = x.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorRequest", () => [{
        no: 1,
        name: "diagnostics_args",
        kind: "message",
        T: usi
      }]), gHo = x.makeMessageType("aiserver.v1.SwCallDiagnosticsExecutorResponse", () => [{
        no: 1,
        name: "diagnostics_result",
        kind: "message",
        T: Ftt
      }]), b5d = x.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsRequest", () => [{
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "new_contents",
        kind: "scalar",
        T: 9
      }]), vHo = x.makeMessageType("aiserver.v1.SwWriteTextFileWithLintsResponse", () => [{
        no: 1,
        name: "new_linter_errors",
        kind: "message",
        T: qde,
        repeated: !0
      }]), y5d = x.makeMessageType("aiserver.v1.SwGetExplicitContextRequest", []), _Ho = x.makeMessageType("aiserver.v1.SwGetExplicitContextResponse", () => [{
        no: 1,
        name: "explicit_context",
        kind: "message",
        T: Q9
      }]), S5d = x.makeMessageType("aiserver.v1.SwGetEnvironmentInfoRequest", []), bHo = x.makeMessageType("aiserver.v1.SwGetEnvironmentInfoResponse", () => [{
        no: 1,
        name: "environment_info",
        kind: "message",
        T: Ewr
      }]), k5d = x.makeMessageType("aiserver.v1.SwGetLinterErrorsRequest", () => [{
        no: 1,
        name: "absolute_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), yHo = x.makeMessageType("aiserver.v1.SwGetLinterErrorsResponse", () => [{
        no: 1,
        name: "linter_errors",
        kind: "message",
        T: rF,
        repeated: !0
      }]), w5d = x.makeMessageType("aiserver.v1.SwGetMcpToolsRequest", () => [{
        no: 1,
        name: "browser_integration_preference",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), SHo = x.makeMessageType("aiserver.v1.SwGetMcpToolsResponse", () => [{
        no: 1,
        name: "tools",
        kind: "message",
        T: Vbt,
        repeated: !0
      }]), C5d = x.makeMessageType("aiserver.v1.SwCallClientSideV2ToolRequest", () => [{
        no: 1,
        name: "tool_call",
        kind: "message",
        T: Gke
      }, {
        no: 2,
        name: "composer_id",
        kind: "scalar",
        T: 9
      }]), YTr = x.makeMessageType("aiserver.v1.SwCallClientSideV2ToolResponse", () => [{
        no: 1,
        name: "tool_result",
        kind: "message",
        T: O3
      }]), kHo = x.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest", () => [{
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
        T: Nx
      }]), XTr = x.makeMessageType("aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse", () => [{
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
      }]), T5d = x.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenRequest", () => [{
        no: 1,
        name: "access_token",
        kind: "scalar",
        T: 9
      }]), wHo = x.makeMessageType("aiserver.v1.SwProvideTemporaryAccessTokenResponse", []), E5d = x.makeMessageType("aiserver.v1.ShadowHealthCheckRequest", []), CHo = x.makeMessageType("aiserver.v1.ShadowHealthCheckResponse", []), I5d = x.makeMessageType("aiserver.v1.SwSyncIndexRequest", () => [{
        no: 1,
        name: "repository_info",
        kind: "message",
        T: Nx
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
      }]), THo = x.makeMessageType("aiserver.v1.SwSyncIndexResponse", []), x5d = x.makeMessageType("aiserver.v1.GetLintsForChangeRequest", () => [{
        no: 1,
        name: "files",
        kind: "message",
        T: A5d,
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
      }]), A5d = x.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File", () => [{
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
        T: R5d,
        opt: !0
      }], {
        localName: "GetLintsForChangeRequest_File"
      }), R5d = x.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.RangeCollection", () => [{
        no: 1,
        name: "ranges",
        kind: "message",
        T: P5d,
        repeated: !0
      }], {
        localName: "GetLintsForChangeRequest_File_RangeCollection"
      }), P5d = x.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.IRange", () => [{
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
      }), ivn = x.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
        no: 1,
        name: "lints",
        kind: "message",
        T: EHo,
        repeated: !0
      }]), EHo = x.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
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
        T: IHo,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint"
      }), IHo = x.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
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
        T: xHo,
        repeated: !0
      }], {
        localName: "GetLintsForChangeResponse_Lint_QuickFix"
      }), xHo = x.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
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
  AHo = {}