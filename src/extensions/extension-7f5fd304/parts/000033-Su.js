Su = pa.makeMessageType("aiserver.v1.GetLintsForChangeRequest", () => [{
      no: 1,
      name: "files",
      kind: "message",
      T: vu,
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
    }]),
    vu = pa.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File", () => [{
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
      T: Iu,
      opt: !0
    }], {
      localName: "GetLintsForChangeRequest_File"
    }),
    Iu = pa.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.RangeCollection", () => [{
      no: 1,
      name: "ranges",
      kind: "message",
      T: wu,
      repeated: !0
    }], {
      localName: "GetLintsForChangeRequest_File_RangeCollection"
    }),
    wu = pa.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.IRange", () => [{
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
    }),
    Ou = pa.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
      no: 1,
      name: "lints",
      kind: "message",
      T: bu,
      repeated: !0
    }]),
    bu = pa.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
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
      T: Ru,
      repeated: !0
    }], {
      localName: "GetLintsForChangeResponse_Lint"
    }),
    Ru = pa.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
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
      T: Pu,
      repeated: !0
    }], {
      localName: "GetLintsForChangeResponse_Lint_QuickFix"
    }),
    Pu = pa.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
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
    }),
    Du = {
      typeName: "aiserver.v1.ShadowWorkspaceService",
      methods: {
        getLintsForChange: {
          name: "GetLintsForChange",
          I: Su,
          O: Ou,
          kind: Ta.Unary
        },
        shadowHealthCheck: {
          name: "ShadowHealthCheck",
          I: hu,
          O: Eu,
          kind: Ta.Unary
        },
        swSyncIndex: {
          name: "SwSyncIndex",
          I: ku,
          O: Nu,
          kind: Ta.Unary
        },
        swProvideTemporaryAccessToken: {
          name: "SwProvideTemporaryAccessToken",
          I: _u,
          O: yu,
          kind: Ta.Unary
        },
        swCompileRepoIncludeExcludePatterns: {
          name: "SwCompileRepoIncludeExcludePatterns",
          I: Tu,
          O: gu,
          kind: Ta.Unary
        },
        swCallClientSideV2Tool: {
          name: "SwCallClientSideV2Tool",
          I: pu,
          O: fu,
          kind: Ta.Unary
        },
        swGetExplicitContext: {
          name: "SwGetExplicitContext",
          I: ou,
          O: su,
          kind: Ta.Unary
        },
        swWriteTextFileWithLints: {
          name: "SwWriteTextFileWithLints",
          I: au,
          O: ru,
          kind: Ta.Unary
        },
        swGetEnvironmentInfo: {
          name: "SwGetEnvironmentInfo",
          I: iu,
          O: lu,
          kind: Ta.Unary
        },
        swGetLinterErrors: {
          name: "SwGetLinterErrors",
          I: cu,
          O: mu,
          kind: Ta.Unary
        },
        swGetMcpTools: {
          name: "SwGetMcpTools",
          I: uu,
          O: du,
          kind: Ta.Unary
        },
        swTrackModel: {
          name: "SwTrackModel",
          I: Zm,
          O: eu,
          kind: Ta.Unary
        },
        swCallDiagnosticsExecutor: {
          name: "SwCallDiagnosticsExecutor",
          I: nu,
          O: tu,
          kind: Ta.Unary
        }
      }
    },
    Fu = require("fs"),
    Mu = require("path")