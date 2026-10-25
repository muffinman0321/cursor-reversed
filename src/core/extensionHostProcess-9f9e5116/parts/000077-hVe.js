hVe = t.makeMessageType("aiserver.v1.GetLintsForChangeRequest.File.IRange", () => [{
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
  ty = t.makeMessageType("aiserver.v1.GetLintsForChangeResponse", () => [{
    no: 1,
    name: "lints",
    kind: "message",
    T: fVe,
    repeated: !0
  }]),
  fVe = t.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint", () => [{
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
    T: EVe,
    repeated: !0
  }], {
    localName: "GetLintsForChangeResponse_Lint"
  }),
  EVe = t.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix", () => [{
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
    T: RVe,
    repeated: !0
  }], {
    localName: "GetLintsForChangeResponse_Lint_QuickFix"
  }),
  RVe = t.makeMessageType("aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit", () => [{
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
  vU = {
    typeName: "aiserver.v1.ShadowWorkspaceService",
    methods: {
      getLintsForChange: {
        name: "GetLintsForChange",
        I: gVe,
        O: ty,
        kind: c.Unary
      },
      shadowHealthCheck: {
        name: "ShadowHealthCheck",
        I: uVe,
        O: pVe,
        kind: c.Unary
      },
      swSyncIndex: {
        name: "SwSyncIndex",
        I: _Ve,
        O: TVe,
        kind: c.Unary
      },
      swProvideTemporaryAccessToken: {
        name: "SwProvideTemporaryAccessToken",
        I: cVe,
        O: dVe,
        kind: c.Unary
      },
      swCompileRepoIncludeExcludePatterns: {
        name: "SwCompileRepoIncludeExcludePatterns",
        I: gY,
        O: kY,
        kind: c.Unary
      },
      swCallClientSideV2Tool: {
        name: "SwCallClientSideV2Tool",
        I: lVe,
        O: mVe,
        kind: c.Unary
      },
      swGetExplicitContext: {
        name: "SwGetExplicitContext",
        I: eVe,
        O: nVe,
        kind: c.Unary
      },
      swWriteTextFileWithLints: {
        name: "SwWriteTextFileWithLints",
        I: QHe,
        O: ZHe,
        kind: c.Unary
      },
      swGetEnvironmentInfo: {
        name: "SwGetEnvironmentInfo",
        I: aVe,
        O: tVe,
        kind: c.Unary
      },
      swGetLinterErrors: {
        name: "SwGetLinterErrors",
        I: rVe,
        O: sVe,
        kind: c.Unary
      },
      swGetMcpTools: {
        name: "SwGetMcpTools",
        I: oVe,
        O: iVe,
        kind: c.Unary
      },
      swTrackModel: {
        name: "SwTrackModel",
        I: YHe,
        O: jHe,
        kind: c.Unary
      },
      swCallDiagnosticsExecutor: {
        name: "SwCallDiagnosticsExecutor",
        I: XHe,
        O: JHe,
        kind: c.Unary
      }
    }
  }