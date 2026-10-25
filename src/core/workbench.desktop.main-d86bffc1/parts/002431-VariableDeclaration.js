var bjb = S.makeEnum("aiserver.v1.MetricScope", [{
    no: 0,
    name: "METRIC_SCOPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "METRIC_SCOPE_INVOCATION",
    localName: "INVOCATION"
  }, {
    no: 2,
    name: "METRIC_SCOPE_MACHINE",
    localName: "MACHINE"
  }, {
    no: 3,
    name: "METRIC_SCOPE_PROCESS",
    localName: "PROCESS"
  }, {
    no: 4,
    name: "METRIC_SCOPE_SUITE",
    localName: "SUITE"
  }, {
    no: 5,
    name: "METRIC_SCOPE_CASE",
    localName: "CASE"
  }, {
    no: 6,
    name: "METRIC_SCOPE_ITERATION",
    localName: "ITERATION"
  }]),
  EJo = S.makeEnum("aiserver.v1.InvocationStatus", [{
    no: 0,
    name: "INVOCATION_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "INVOCATION_STATUS_RUNNING",
    localName: "RUNNING"
  }, {
    no: 2,
    name: "INVOCATION_STATUS_COMPLETED_SUCCESS",
    localName: "COMPLETED_SUCCESS"
  }, {
    no: 3,
    name: "INVOCATION_STATUS_COMPLETED_FAILURE",
    localName: "COMPLETED_FAILURE"
  }, {
    no: 4,
    name: "INVOCATION_STATUS_ABORTED",
    localName: "ABORTED"
  }]),
  obr = S.makeMessageType("aiserver.v1.InvocationInfo", () => [{
    no: 1,
    name: "source_type",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "git_repo_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "git_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "git_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "git_commit_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "git_dirty",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "triggered_by_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "client_version",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "created_at",
    kind: "message",
    T: Mr
  }, {
    no: 11,
    name: "metadata",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  H6p = S.makeMessageType("aiserver.v1.MachineInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "host_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "ip_address",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "instance_type",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "os",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "metadata",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  W6p = S.makeMessageType("aiserver.v1.ProcessInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "machine_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pid",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "arch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "start_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "metadata",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  G6p = S.makeMessageType("aiserver.v1.TestSuiteInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "process_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "metadata",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  j6p = S.makeMessageType("aiserver.v1.TestCaseInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "suite_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "conceptual_test_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "metadata",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  V6p = S.makeMessageType("aiserver.v1.IterationInfo", () => [{
    no: 1,
    name: "local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "case_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "iteration_number",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "start_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "duration_ms",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "status",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "summary",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  yjb = S.makeMessageType("aiserver.v1.MetricTypeDetails", () => [{
    no: 1,
    name: "unit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "higher_is_better",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 4,
    name: "tags",
    kind: "message",
    T: rd,
    opt: !0
  }]),
  q6p = S.makeMessageType("aiserver.v1.MetricSample", () => [{
    no: 1,
    name: "base_metric_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scope_type",
    kind: "enum",
    T: S.getEnumType(bjb)
  }, {
    no: 3,
    name: "scope_local_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "t_rel_ms",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "sample_index",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "value_numeric",
    kind: "scalar",
    T: 1,
    oneof: "value_type"
  }, {
    no: 7,
    name: "value_text",
    kind: "scalar",
    T: 9,
    oneof: "value_type"
  }, {
    no: 10,
    name: "unit",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "extra",
    kind: "message",
    T: rd,
    opt: !0
  }, {
    no: 9,
    name: "metric_type_details",
    kind: "message",
    T: yjb,
    opt: !0
  }]),
  Sjb = S.makeMessageType("aiserver.v1.PerformanceData", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: obr
  }, {
    no: 2,
    name: "machines",
    kind: "message",
    T: H6p,
    repeated: !0
  }, {
    no: 3,
    name: "processes",
    kind: "message",
    T: W6p,
    repeated: !0
  }, {
    no: 4,
    name: "suites",
    kind: "message",
    T: G6p,
    repeated: !0
  }, {
    no: 5,
    name: "cases",
    kind: "message",
    T: j6p,
    repeated: !0
  }, {
    no: 6,
    name: "iterations",
    kind: "message",
    T: V6p,
    repeated: !0
  }, {
    no: 7,
    name: "metric_samples",
    kind: "message",
    T: q6p,
    repeated: !0
  }]),
  kjb = S.makeMessageType("aiserver.v1.RecordPerformanceDataRequest", () => [{
    no: 1,
    name: "data",
    kind: "message",
    T: Sjb
  }]),
  wjb = S.makeMessageType("aiserver.v1.RecordPerformanceDataResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Cjb = S.makeMessageType("aiserver.v1.UpsertInvocationRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: obr
  }]),
  Tjb = S.makeMessageType("aiserver.v1.UpsertInvocationResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "already_existed",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: S.getEnumType(EJo)
  }]),
  z6p = S.makeMessageType("aiserver.v1.PerformanceChunk", () => [{
    no: 1,
    name: "machines",
    kind: "message",
    T: H6p,
    repeated: !0
  }, {
    no: 2,
    name: "processes",
    kind: "message",
    T: W6p,
    repeated: !0
  }, {
    no: 3,
    name: "suites",
    kind: "message",
    T: G6p,
    repeated: !0
  }, {
    no: 4,
    name: "cases",
    kind: "message",
    T: j6p,
    repeated: !0
  }, {
    no: 5,
    name: "iterations",
    kind: "message",
    T: V6p,
    repeated: !0
  }, {
    no: 6,
    name: "metrics",
    kind: "message",
    T: q6p,
    repeated: !0
  }]),
  Ejb = S.makeMessageType("aiserver.v1.RecordPerformanceChunkRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9,
    oneof: "invocation_ref"
  }, {
    no: 2,
    name: "invocation_info",
    kind: "message",
    T: obr,
    oneof: "invocation_ref"
  }, {
    no: 3,
    name: "chunk",
    kind: "message",
    T: z6p
  }]),
  Ijb = S.makeMessageType("aiserver.v1.RecordPerformanceChunkResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "machines_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "processes_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "suites_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "cases_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "iterations_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "metric_samples_inserted",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  xjb = S.makeMessageType("aiserver.v1.RecordInvocationWithDataRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: obr
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: z6p
  }]),
  Ajb = S.makeMessageType("aiserver.v1.RecordInvocationWithDataResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  Rjb = S.makeMessageType("aiserver.v1.UpdateInvocationStatusRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(EJo)
  }]),
  Mjb = S.makeMessageType("aiserver.v1.UpdateInvocationStatusResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: S.getEnumType(EJo)
  }]);
yi();
var Djb = {
  typeName: "aiserver.v1.CiMetricsService",
  methods: {
    recordPerformanceData: {
      name: "RecordPerformanceData",
      I: kjb,
      O: wjb,
      kind: se.Unary
    },
    upsertInvocation: {
      name: "UpsertInvocation",
      I: Cjb,
      O: Tjb,
      kind: se.Unary
    },
    recordPerformanceChunk: {
      name: "RecordPerformanceChunk",
      I: Ejb,
      O: Ijb,
      kind: se.Unary
    },
    recordInvocationWithData: {
      name: "RecordInvocationWithData",
      I: xjb,
      O: Ajb,
      kind: se.Unary
    },
    updateInvocationStatus: {
      name: "UpdateInvocationStatus",
      I: Rjb,
      O: Mjb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var K6p = S.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlRequest", []),
  Y6p = S.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  Pjb = S.makeMessageType("aiserver.v1.LogWhenTabTurnsOffRequest", () => [{
    no: 1,
    name: "stack_trace",
    kind: "scalar",
    T: 9
  }]),
  X6p = S.makeMessageType("aiserver.v1.LogWhenTabTurnsOffResponse", []);
yi();
var Z6p = {
  typeName: "aiserver.v1.ClientLoggerService",
  methods: {
    getDebuggingDataUploadUrl: {
      name: "GetDebuggingDataUploadUrl",
      I: K6p,
      O: Y6p,
      kind: se.Unary
    },
    logWhenTabTurnsOff: {
      name: "LogWhenTabTurnsOff",
      I: Pjb,
      O: X6p,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var Q6p = S.makeMessageType("aiserver.v1.CodebaseRepositoryIdentity", () => [{
    no: 1,
    name: "host",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repository_path",
    kind: "scalar",
    T: 9
  }]),
  Ljb = S.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: Q6p,
    repeated: !0
  }]),
  Njb = S.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesResponse", []),
  Ojb = S.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: Q6p,
    repeated: !0
  }]),
  Fjb = S.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyResponse", () => [{
    no: 1,
    name: "telemetry_allowed",
    kind: "scalar",
    T: 8
  }]);
yi();
var Bjb = {
  typeName: "aiserver.v1.CodebaseProtectionService",
  methods: {
    reportWorkspaceRepositories: {
      name: "ReportWorkspaceRepositories",
      I: Ljb,
      O: Njb,
      kind: se.Unary
    },
    checkCodebaseTelemetryPolicy: {
      name: "CheckCodebaseTelemetryPolicy",
      I: Ojb,
      O: Fjb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();
var Ujb = S.makeEnum("aiserver.v1.CodebaseKind", [{
    no: 0,
    name: "CODEBASE_KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 10,
    name: "CODEBASE_KIND_WORKSPACE_ROOT",
    localName: "WORKSPACE_ROOT"
  }, {
    no: 11,
    name: "CODEBASE_KIND_HOME_DIRECTORY",
    localName: "HOME_DIRECTORY"
  }, {
    no: 6,
    name: "CODEBASE_KIND_DOT_CURSOR",
    localName: "DOT_CURSOR"
  }, {
    no: 7,
    name: "CODEBASE_KIND_DOT_CLAUDE",
    localName: "DOT_CLAUDE"
  }, {
    no: 8,
    name: "CODEBASE_KIND_DOT_CODEX",
    localName: "DOT_CODEX"
  }, {
    no: 9,
    name: "CODEBASE_KIND_DOT_AGENTS",
    localName: "DOT_AGENTS"
  }, {
    no: 1,
    name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_ROOT",
    localName: "GIT_MAIN_WORKTREE_ROOT"
  }, {
    no: 3,
    name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_ROOT",
    localName: "GIT_LINKED_WORKTREE_ROOT"
  }, {
    no: 5,
    name: "CODEBASE_KIND_PLAIN_DIRECTORY",
    localName: "PLAIN_DIRECTORY"
  }, {
    no: 2,
    name: "CODEBASE_KIND_GIT_MAIN_WORKTREE_SUBDIRECTORY",
    localName: "GIT_MAIN_WORKTREE_SUBDIRECTORY"
  }, {
    no: 4,
    name: "CODEBASE_KIND_GIT_LINKED_WORKTREE_SUBDIRECTORY",
    localName: "GIT_LINKED_WORKTREE_SUBDIRECTORY"
  }]),
  $jb = S.makeEnum("aiserver.v1.CodebaseEnvironment", [{
    no: 0,
    name: "CODEBASE_ENVIRONMENT_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODEBASE_ENVIRONMENT_USER_MACHINE",
    localName: "USER_MACHINE"
  }, {
    no: 2,
    name: "CODEBASE_ENVIRONMENT_CURSOR_CLOUD",
    localName: "CURSOR_CLOUD"
  }, {
    no: 3,
    name: "CODEBASE_ENVIRONMENT_SAND_BOX",
    localName: "SAND_BOX"
  }]),
  Hjb = S.makeEnum("aiserver.v1.CodebaseSnapshotReason", [{
    no: 0,
    name: "CODEBASE_SNAPSHOT_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CODEBASE_SNAPSHOT_REASON_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_START",
    localName: "AGENT_REQUEST_START"
  }, {
    no: 3,
    name: "CODEBASE_SNAPSHOT_REASON_AGENT_REQUEST_END",
    localName: "AGENT_REQUEST_END"
  }]),
  Wjb = S.makeMessageType("aiserver.v1.RegisterCodebaseRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "kind",
    kind: "enum",
    T: S.getEnumType(Ujb)
  }, {
    no: 4,
    name: "environment",
    kind: "enum",
    T: S.getEnumType($jb),
    opt: !0
  }]),
  Gjb = S.makeMessageType("aiserver.v1.RegisterCodebaseResponse", []),
  jjb = S.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "tree_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "enum",
    T: S.getEnumType(Hjb)
  }]),
  Vjb = S.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotResponse", []),
  qjb = S.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }]),
  zjb = S.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse", () => [{
    no: 1,
    name: "pending",
    kind: "message",
    T: Kjb,
    oneof: "status"
  }, {
    no: 2,
    name: "verified",
    kind: "message",
    T: Yjb,
    oneof: "status"
  }, {
    no: 3,
    name: "incomplete",
    kind: "message",
    T: Xjb,
    oneof: "status"
  }]),
  Kjb = S.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Pending", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Pending"
  }),
  Yjb = S.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Verified", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Verified"
  }),
  Xjb = S.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Incomplete", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Incomplete"
  }),
  Zjb = S.makeMessageType("aiserver.v1.PackfileMetadata", () => [{
    no: 1,
    name: "pack_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "content_sha256",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "size_bytes",
    kind: "scalar",
    T: 4
  }]),
  Qjb = S.makeMessageType("aiserver.v1.PackfileUploadMethod", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: Jjb,
    oneof: "method"
  }]),
  Jjb = S.makeMessageType("aiserver.v1.PackfileUploadMethod.DirectChunkedUpload", () => [{
    no: 1,
    name: "chunk_size_bytes",
    kind: "scalar",
    T: 4
  }], {
    localName: "PackfileUploadMethod_DirectChunkedUpload"
  }),
  eVb = S.makeMessageType("aiserver.v1.CreatePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "packfile",
    kind: "message",
    T: Zjb
  }]),
  tVb = S.makeMessageType("aiserver.v1.CreatePackfileUploadResponse", () => [{
    no: 1,
    name: "upload_required",
    kind: "message",
    T: nVb,
    oneof: "result"
  }, {
    no: 2,
    name: "already_uploaded",
    kind: "message",
    T: iVb,
    oneof: "result"
  }]),
  nVb = S.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.UploadRequired", () => [{
    no: 1,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: Qjb
  }], {
    localName: "CreatePackfileUploadResponse_UploadRequired"
  }),
  iVb = S.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.AlreadyUploaded", [], {
    localName: "CreatePackfileUploadResponse_AlreadyUploaded"
  }),
  rVb = S.makeMessageType("aiserver.v1.PackfileUploadCompletion", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: sVb,
    oneof: "completion"
  }]),
  sVb = S.makeMessageType("aiserver.v1.PackfileUploadCompletion.DirectChunkedUpload", [], {
    localName: "PackfileUploadCompletion_DirectChunkedUpload"
  }),
  oVb = S.makeMessageType("aiserver.v1.CompletePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "completion",
    kind: "message",
    T: rVb
  }]),
  aVb = S.makeMessageType("aiserver.v1.CompletePackfileUploadResponse", []),
  cVb = S.makeMessageType("aiserver.v1.UploadPackfileChunkRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "chunk_index",
    kind: "scalar",
    T: 13
  }, {
    no: 4,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  lVb = S.makeMessageType("aiserver.v1.UploadPackfileChunkResponse", []);
yi();
var uVb = {
  typeName: "aiserver.v1.CodebaseSnapshotService",
  methods: {
    registerCodebase: {
      name: "RegisterCodebase",
      I: Wjb,
      O: Gjb,
      kind: se.Unary
    },
    registerCodebaseSnapshot: {
      name: "RegisterCodebaseSnapshot",
      I: jjb,
      O: Vjb,
      kind: se.Unary
    },
    getCodebaseSnapshotStatus: {
      name: "GetCodebaseSnapshotStatus",
      I: qjb,
      O: zjb,
      kind: se.Unary
    },
    createPackfileUpload: {
      name: "CreatePackfileUpload",
      I: eVb,
      O: tVb,
      kind: se.Unary
    },
    completePackfileUpload: {
      name: "CompletePackfileUpload",
      I: oVb,
      O: aVb,
      kind: se.Unary
    },
    uploadPackfileChunk: {
      name: "UploadPackfileChunk",
      I: cVb,
      O: lVb,
      kind: se.Unary
    }
  }
};
qop(), I(), I(), yi();
var dVb = S.makeMessageType("aiserver.v1.CursorPredictionConfigRequest", []),
  hVb = S.makeMessageType("aiserver.v1.CursorPredictionModel", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "radius",
    kind: "scalar",
    T: 5
  }]),
  pVb = S.makeMessageType("aiserver.v1.CursorPredictionConfigResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: hVb,
    repeated: !0
  }, {
    no: 2,
    name: "default_model",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "heuristics",
    kind: "enum",
    T: S.getEnumType(mVb),
    repeated: !0
  }]),
  mVb = S.makeEnum("aiserver.v1.CursorPredictionConfigResponse.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_DISABLE_IN_LAST_CPP_SUGGESTION",
    localName: "DISABLE_IN_LAST_CPP_SUGGESTION"
  }]);
yi();
var gVb = {
  typeName: "aiserver.v1.CursorPredictionService",
  methods: {
    cursorPredictionConfig: {
      name: "CursorPredictionConfig",
      I: dVb,
      O: pVb,
      kind: se.Unary
    }
  }
};
I(), kUo(), yi();
var J6p = {
  typeName: "aiserver.v1.CustomerEvalsService",
  methods: {
    createCustomerEvalDefinition: {
      name: "CreateCustomerEvalDefinition",
      I: mUo,
      O: Qop,
      kind: se.Unary
    },
    updateCustomerEvalDefinitionSchedule: {
      name: "UpdateCustomerEvalDefinitionSchedule",
      I: gUo,
      O: Jop,
      kind: se.Unary
    },
    triggerCustomerEvalRun: {
      name: "TriggerCustomerEvalRun",
      I: fUo,
      O: eap,
      kind: se.Unary
    },
    getCustomerEvalRunAggregates: {
      name: "GetCustomerEvalRunAggregates",
      I: tap,
      O: vUo,
      kind: se.Unary
    },
    getCustomerEvalDefinition: {
      name: "GetCustomerEvalDefinition",
      I: _Uo,
      O: bUo,
      kind: se.Unary
    },
    listCustomerEvalDefinitions: {
      name: "ListCustomerEvalDefinitions",
      I: yUo,
      O: nap,
      kind: se.Unary
    },
    listCustomerEvalRuns: {
      name: "ListCustomerEvalRuns",
      I: SUo,
      O: iap,
      kind: se.Unary
    }
  }
};
I(), I(), yi(), Nu(), Su();
var fVb = S.makeMessageType("aiserver.v1.FileFilterRequest", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: bhe,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: Nv
  }]),
  vVb = S.makeMessageType("aiserver.v1.FileFilterResponse", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "file_score",
    kind: "scalar",
    T: 2
  }]),
  _Vb = S.makeMessageType("aiserver.v1.GitFilterRequest", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: ELe,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description",
    kind: "message",
    T: Nv
  }]),
  bVb = S.makeMessageType("aiserver.v1.GitFilterResponse", () => [{
    no: 1,
    name: "relevant_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commit_score",
    kind: "scalar",
    T: 2
  }]),
  yVb = S.makeMessageType("aiserver.v1.BugAnalysisRequest", () => [{
    no: 1,
    name: "relevant_commits",
    kind: "message",
    T: ELe,
    repeated: !0
  }, {
    no: 2,
    name: "bug_description_and_file_attachments",
    kind: "message",
    T: Nv
  }, {
    no: 3,
    name: "model_details",
    kind: "message",
    T: Cf
  }]),
  SVb = S.makeMessageType("aiserver.v1.BugAnalysisResponse", () => [{
    no: 1,
    name: "reasoning",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "bug_description",
    kind: "scalar",
    T: 9
  }]);
yi();
var kVb = {
  typeName: "aiserver.v1.DebuggerService",
  methods: {
    gitFilter: {
      name: "GitFilter",
      I: _Vb,
      O: bVb,
      kind: se.ServerStreaming
    },
    fileFilter: {
      name: "FileFilter",
      I: fVb,
      O: vVb,
      kind: se.ServerStreaming
    },
    bugAnalysis: {
      name: "BugAnalysis",
      I: yVb,
      O: SVb,
      kind: se.ServerStreaming
    }
  }
};
I(), I(), yi();
var IJo = S.makeEnum("aiserver.v1.DeeplinkType", [{
    no: 0,
    name: "DEEPLINK_TYPE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "DEEPLINK_TYPE_PROMPT",
    localName: "PROMPT"
  }, {
    no: 2,
    name: "DEEPLINK_TYPE_SLASH_COMMAND",
    localName: "SLASH_COMMAND"
  }]),
  wVb = S.makeMessageType("aiserver.v1.CreateDeeplinkRequest", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: S.getEnumType(IJo)
  }, {
    no: 2,
    name: "data",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "is_public",
    kind: "scalar",
    T: 8
  }]),
  CVb = S.makeMessageType("aiserver.v1.CreateDeeplinkResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  TVb = S.makeMessageType("aiserver.v1.GetDeeplinkDataRequest", () => [{
    no: 1,
    name: "deeplink_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "encryption_key",
    kind: "scalar",
    T: 9
  }]),
  EVb = S.makeMessageType("aiserver.v1.GetDeeplinkDataResponse", () => [{
    no: 1,
    name: "type",
    kind: "enum",
    T: S.getEnumType(IJo)
  }, {
    no: 2,
    name: "data",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 3,
    name: "created_by",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "created_at",
    kind: "scalar",
    T: 3
  }]),
  IVb = S.makeMessageType("aiserver.v1.ListDeeplinksRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }]),
  xVb = S.makeMessageType("aiserver.v1.DeeplinkMetadata", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "enum",
    T: S.getEnumType(IJo)
  }, {
    no: 3,
    name: "is_public",
    kind: "scalar",
    T: 8
  }, {
    no: 4,
    name: "created_by",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 3
  }]),
  AVb = S.makeMessageType("aiserver.v1.ListDeeplinksResponse", () => [{
    no: 1,
    name: "deeplinks",
    kind: "message",
    T: xVb,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }]);
yi();
var RVb = {
  typeName: "aiserver.v1.DeeplinkService",
  methods: {
    createDeeplink: {
      name: "CreateDeeplink",
      I: wVb,
      O: CVb,
      kind: se.Unary
    },
    getDeeplinkData: {
      name: "GetDeeplinkData",
      I: TVb,
      O: EVb,
      kind: se.Unary
    },
    listDeeplinks: {
      name: "ListDeeplinks",
      I: IVb,
      O: AVb,
      kind: se.Unary
    }
  }
};
I(), I(), yi();