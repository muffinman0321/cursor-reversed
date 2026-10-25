APu = W({
    "symbolic_context_pb.js"() {
      "use strict";

      I(), yi(), Su(), ZDu = S.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
        no: 1,
        name: "files",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 2,
        name: "target_dir",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "repo",
        kind: "scalar",
        T: 9
      }]), QDu = S.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), JDu = S.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), ePu = S.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: LHs,
        repeated: !0
      }]), DHs = S.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), tPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ready",
        kind: "message",
        T: nPu,
        oneof: "item"
      }, {
        no: 3,
        name: "register",
        kind: "message",
        T: iPu,
        oneof: "item"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: rPu,
        oneof: "item"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: sPu,
        oneof: "item"
      }, {
        no: 6,
        name: "error",
        kind: "message",
        T: oPu,
        oneof: "item"
      }]), nPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: DHs
      }], {
        localName: "ListenExperimentalIndexResponse_ReadyItem"
      }), iPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: aPu
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: KUi
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_RegisterItem"
      }), rPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: mPu
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: YUi
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ChooseItem"
      }), sPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: _Pu
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: XUi
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_SummarizeItem"
      }), oPu = S.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "status_code",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "register",
        kind: "message",
        T: KUi,
        oneof: "request"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: YUi,
        oneof: "request"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: XUi,
        oneof: "request"
      }, {
        no: 6,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ErrorItem"
      }), KUi = S.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "root_context_node",
        kind: "message",
        T: OHs
      }, {
        no: 4,
        name: "content",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), aPu = S.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "root_context_node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "dependency_resolution_attempts",
        kind: "message",
        T: FHs,
        repeated: !0
      }, {
        no: 4,
        name: "file_data",
        kind: "message",
        T: LHs
      }]), cPu = S.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "dependency_resolution_results",
        kind: "message",
        T: kPu,
        repeated: !0
      }]), lPu = S.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []), uPu = S.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), dPu = S.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []), YUi = S.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: hPu,
        oneof: "request"
      }, {
        no: 3,
        name: "node",
        kind: "message",
        T: pPu,
        oneof: "request"
      }, {
        no: 4,
        name: "recompute",
        kind: "scalar",
        T: 8
      }]), hPu = S.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_FileRequest"
      }), pPu = S.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_NodeRequest"
      }), mPu = S.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: gPu,
        oneof: "response"
      }, {
        no: 2,
        name: "node",
        kind: "message",
        T: PHs,
        oneof: "response"
      }]), PHs = S.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: mDn,
        repeated: !0
      }, {
        no: 3,
        name: "skipped",
        kind: "scalar",
        T: 8
      }, {
        no: 4,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "ChooseCodeReferencesResponse_NodeResponse"
      }), gPu = S.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_responses",
        kind: "message",
        T: PHs,
        repeated: !0
      }], {
        localName: "ChooseCodeReferencesResponse_FileResponse"
      }), fPu = S.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: TPu,
        repeated: !0
      }]), vPu = S.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
        no: 1,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), XUi = S.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "recompute",
        kind: "scalar",
        T: 8
      }]), _Pu = S.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: bPu,
        oneof: "response"
      }, {
        no: 2,
        name: "dependency",
        kind: "message",
        T: yPu,
        oneof: "response"
      }, {
        no: 3,
        name: "node_id",
        kind: "scalar",
        T: 9
      }]), bPu = S.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }], {
        localName: "SummarizeWithReferencesResponse_Success"
      }), yPu = S.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
        no: 2,
        name: "nodes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "SummarizeWithReferencesResponse_Dependency"
      }), ZUi = S.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
        no: 1,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }]), SPu = S.makeMessageType("aiserver.v1.ReflectionData", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "summary",
        kind: "scalar",
        T: 9
      }]), LHs = S.makeMessageType("aiserver.v1.IndexFileData", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "stage",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "order",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "nodes",
        kind: "message",
        T: NHs,
        repeated: !0
      }]), NHs = S.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "stage",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "summary",
        kind: "scalar",
        T: 9
      }], {
        localName: "IndexFileData_NodeData"
      }), OHs = S.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
        no: 1,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "children",
        kind: "message",
        T: OHs,
        repeated: !0
      }, {
        no: 5,
        name: "node_snippets",
        kind: "message",
        T: QUi
      }]), FHs = S.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
        no: 1,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "symbol",
        kind: "message",
        T: mDn
      }]), kPu = S.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: FHs
      }, {
        no: 2,
        name: "resolved_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), wPu = S.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
        no: 1,
        name: "file_code_snippets",
        kind: "message",
        T: QUi
      }]), CPu = S.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
        no: 1,
        name: "paths",
        kind: "message",
        T: mDn,
        repeated: !0
      }]), TPu = S.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
        no: 1,
        name: "action",
        kind: "message",
        T: mDn
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: EPu,
        repeated: !0
      }]), EPu = S.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
        no: 1,
        name: "range",
        kind: "message",
        T: K3
      }, {
        no: 2,
        name: "reference",
        kind: "message",
        T: QUi
      }]), QUi = S.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "total_lines",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "snippets",
        kind: "message",
        T: IPu,
        repeated: !0
      }]), IPu = S.makeMessageType("aiserver.v1.CodeSnippet", () => [{
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), mDn = S.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
        no: 1,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "symbol_start_column",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "symbol_end_column",
        kind: "scalar",
        T: 5
      }, {
        no: 5,
        name: "action",
        kind: "enum",
        T: S.getEnumType(xPu)
      }, {
        no: 6,
        name: "symbol",
        kind: "scalar",
        T: 9
      }]), xPu = S.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
        no: 0,
        name: "CODE_SYMBOL_ACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CODE_SYMBOL_ACTION_GO_TO_DEFINITION",
        localName: "GO_TO_DEFINITION"
      }, {
        no: 2,
        name: "CODE_SYMBOL_ACTION_GO_TO_IMPLEMENTATION",
        localName: "GO_TO_IMPLEMENTATION"
      }, {
        no: 3,
        name: "CODE_SYMBOL_ACTION_REFERENCES",
        localName: "REFERENCES"
      }]);
    }
  }),
  RPu,
  BHs,
  UHs,
  MPu,
  DPu,
  PPu,
  LPu,
  NPu,
  OPu,
  FPu,
  BPu,
  J_e,
  UPu,
  $Pu,
  HPu,
  $Hs,
  WPu,
  GPu,
  jPu,
  VPu,
  qPu,
  zPu,
  KPu,
  YPu,
  XPu,
  ZPu,
  QPu,
  JPu,
  eLu,
  HHs,
  tLu,
  nLu,
  WHs,
  iLu,
  rLu,
  sLu,
  oLu,
  aLu,
  cLu,
  lLu,
  GHs,
  jHs,
  uLu,
  dLu,
  hLu,
  pLu,
  mLu,
  gLu,
  fLu,
  vLu,
  _Lu,
  bLu,
  yLu,
  SLu,
  VHs,
  kLu,
  wLu,
  qHs,
  gHt,
  _F,
  CLu,
  zHs,
  KHs,
  YHs,
  TLu,
  XHs,
  ELu,
  S1,
  ILu,
  xLu,
  ALu,
  RLu,
  MLu,
  DLu,
  PLu,
  LLu,
  NLu,
  OLu,
  FLu,
  BLu,
  ULu,
  $Lu,
  HLu,
  WLu,
  GLu,
  jLu,
  VLu,
  qLu,
  zLu,
  KLu,
  YLu,
  XLu,
  ZLu,
  QLu,
  JLu,
  eNu,
  tNu,
  nNu,
  iNu,
  rNu