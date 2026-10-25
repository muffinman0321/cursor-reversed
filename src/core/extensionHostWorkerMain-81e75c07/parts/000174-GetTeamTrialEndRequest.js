GetTeamTrialEndRequest = proto3.makeMessageType("aiserver.v1.GetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  GetTeamTrialEndResponse = proto3.makeMessageType("aiserver.v1.GetTeamTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  SetTeamTrialEndRequest = proto3.makeMessageType("aiserver.v1.SetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  SetTeamTrialEndResponse = proto3.makeMessageType("aiserver.v1.SetTeamTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetProUserTrialEndRequest = proto3.makeMessageType("aiserver.v1.GetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  GetProUserTrialEndResponse = proto3.makeMessageType("aiserver.v1.GetProUserTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  SetProUserTrialEndRequest = proto3.makeMessageType("aiserver.v1.SetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  SetProUserTrialEndResponse = proto3.makeMessageType("aiserver.v1.SetProUserTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  GetRepoNodeIdRequest = proto3.makeMessageType("aiserver.v1.GetRepoNodeIdRequest", () => [{
    no: 1,
    name: "owner",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }]),
  GetRepoNodeIdResponse = proto3.makeMessageType("aiserver.v1.GetRepoNodeIdResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }]),
  BugbotAdminService = {
    typeName: "aiserver.v1.BugbotAdminService",
    methods: {
      getTeamTrialEnd: {
        name: "GetTeamTrialEnd",
        I: GetTeamTrialEndRequest,
        O: GetTeamTrialEndResponse,
        kind: MethodKind.Unary
      },
      setTeamTrialEnd: {
        name: "SetTeamTrialEnd",
        I: SetTeamTrialEndRequest,
        O: SetTeamTrialEndResponse,
        kind: MethodKind.Unary
      },
      getProUserTrialEnd: {
        name: "GetProUserTrialEnd",
        I: GetProUserTrialEndRequest,
        O: GetProUserTrialEndResponse,
        kind: MethodKind.Unary
      },
      setProUserTrialEnd: {
        name: "SetProUserTrialEnd",
        I: SetProUserTrialEndRequest,
        O: SetProUserTrialEndResponse,
        kind: MethodKind.Unary
      },
      getRepoNodeId: {
        name: "GetRepoNodeId",
        I: GetRepoNodeIdRequest,
        O: GetRepoNodeIdResponse,
        kind: MethodKind.Unary
      }
    }
  },
  MetricScope = proto3.makeEnum("aiserver.v1.MetricScope", [{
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
  InvocationStatus = proto3.makeEnum("aiserver.v1.InvocationStatus", [{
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
  InvocationInfo = proto3.makeMessageType("aiserver.v1.InvocationInfo", () => [{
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
    T: Timestamp
  }, {
    no: 11,
    name: "metadata",
    kind: "message",
    T: Struct,
    opt: !0
  }]),
  MachineInfo = proto3.makeMessageType("aiserver.v1.MachineInfo", () => [{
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
    T: Struct,
    opt: !0
  }]),
  ProcessInfo = proto3.makeMessageType("aiserver.v1.ProcessInfo", () => [{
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
    T: Struct,
    opt: !0
  }]),
  TestSuiteInfo = proto3.makeMessageType("aiserver.v1.TestSuiteInfo", () => [{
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
    T: Struct,
    opt: !0
  }]),
  TestCaseInfo = proto3.makeMessageType("aiserver.v1.TestCaseInfo", () => [{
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
    T: Struct,
    opt: !0
  }]),
  IterationInfo = proto3.makeMessageType("aiserver.v1.IterationInfo", () => [{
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
    T: Struct,
    opt: !0
  }]),
  MetricTypeDetails = proto3.makeMessageType("aiserver.v1.MetricTypeDetails", () => [{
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
    T: Struct,
    opt: !0
  }]),
  MetricSample = proto3.makeMessageType("aiserver.v1.MetricSample", () => [{
    no: 1,
    name: "base_metric_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scope_type",
    kind: "enum",
    T: proto3.getEnumType(MetricScope)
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
    T: Struct,
    opt: !0
  }, {
    no: 9,
    name: "metric_type_details",
    kind: "message",
    T: MetricTypeDetails,
    opt: !0
  }]),
  PerformanceData = proto3.makeMessageType("aiserver.v1.PerformanceData", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: InvocationInfo
  }, {
    no: 2,
    name: "machines",
    kind: "message",
    T: MachineInfo,
    repeated: !0
  }, {
    no: 3,
    name: "processes",
    kind: "message",
    T: ProcessInfo,
    repeated: !0
  }, {
    no: 4,
    name: "suites",
    kind: "message",
    T: TestSuiteInfo,
    repeated: !0
  }, {
    no: 5,
    name: "cases",
    kind: "message",
    T: TestCaseInfo,
    repeated: !0
  }, {
    no: 6,
    name: "iterations",
    kind: "message",
    T: IterationInfo,
    repeated: !0
  }, {
    no: 7,
    name: "metric_samples",
    kind: "message",
    T: MetricSample,
    repeated: !0
  }]),
  RecordPerformanceDataRequest = proto3.makeMessageType("aiserver.v1.RecordPerformanceDataRequest", () => [{
    no: 1,
    name: "data",
    kind: "message",
    T: PerformanceData
  }]),
  RecordPerformanceDataResponse = proto3.makeMessageType("aiserver.v1.RecordPerformanceDataResponse", () => [{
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
  UpsertInvocationRequest = proto3.makeMessageType("aiserver.v1.UpsertInvocationRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: InvocationInfo
  }]),
  UpsertInvocationResponse = proto3.makeMessageType("aiserver.v1.UpsertInvocationResponse", () => [{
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
    T: proto3.getEnumType(InvocationStatus)
  }]),
  PerformanceChunk = proto3.makeMessageType("aiserver.v1.PerformanceChunk", () => [{
    no: 1,
    name: "machines",
    kind: "message",
    T: MachineInfo,
    repeated: !0
  }, {
    no: 2,
    name: "processes",
    kind: "message",
    T: ProcessInfo,
    repeated: !0
  }, {
    no: 3,
    name: "suites",
    kind: "message",
    T: TestSuiteInfo,
    repeated: !0
  }, {
    no: 4,
    name: "cases",
    kind: "message",
    T: TestCaseInfo,
    repeated: !0
  }, {
    no: 5,
    name: "iterations",
    kind: "message",
    T: IterationInfo,
    repeated: !0
  }, {
    no: 6,
    name: "metrics",
    kind: "message",
    T: MetricSample,
    repeated: !0
  }]),
  RecordPerformanceChunkRequest = proto3.makeMessageType("aiserver.v1.RecordPerformanceChunkRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9,
    oneof: "invocation_ref"
  }, {
    no: 2,
    name: "invocation_info",
    kind: "message",
    T: InvocationInfo,
    oneof: "invocation_ref"
  }, {
    no: 3,
    name: "chunk",
    kind: "message",
    T: PerformanceChunk
  }]),
  RecordPerformanceChunkResponse = proto3.makeMessageType("aiserver.v1.RecordPerformanceChunkResponse", () => [{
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
  RecordInvocationWithDataRequest = proto3.makeMessageType("aiserver.v1.RecordInvocationWithDataRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: InvocationInfo
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: PerformanceChunk
  }]),
  RecordInvocationWithDataResponse = proto3.makeMessageType("aiserver.v1.RecordInvocationWithDataResponse", () => [{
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
  UpdateInvocationStatusRequest = proto3.makeMessageType("aiserver.v1.UpdateInvocationStatusRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(InvocationStatus)
  }]),
  UpdateInvocationStatusResponse = proto3.makeMessageType("aiserver.v1.UpdateInvocationStatusResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(InvocationStatus)
  }]),
  CiMetricsService = {
    typeName: "aiserver.v1.CiMetricsService",
    methods: {
      recordPerformanceData: {
        name: "RecordPerformanceData",
        I: RecordPerformanceDataRequest,
        O: RecordPerformanceDataResponse,
        kind: MethodKind.Unary
      },
      upsertInvocation: {
        name: "UpsertInvocation",
        I: UpsertInvocationRequest,
        O: UpsertInvocationResponse,
        kind: MethodKind.Unary
      },
      recordPerformanceChunk: {
        name: "RecordPerformanceChunk",
        I: RecordPerformanceChunkRequest,
        O: RecordPerformanceChunkResponse,
        kind: MethodKind.Unary
      },
      recordInvocationWithData: {
        name: "RecordInvocationWithData",
        I: RecordInvocationWithDataRequest,
        O: RecordInvocationWithDataResponse,
        kind: MethodKind.Unary
      },
      updateInvocationStatus: {
        name: "UpdateInvocationStatus",
        I: UpdateInvocationStatusRequest,
        O: UpdateInvocationStatusResponse,
        kind: MethodKind.Unary
      }
    }
  },
  GetDebuggingDataUploadUrlRequest = proto3.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlRequest", []),
  GetDebuggingDataUploadUrlResponse = proto3.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  LogWhenTabTurnsOffRequest = proto3.makeMessageType("aiserver.v1.LogWhenTabTurnsOffRequest", () => [{
    no: 1,
    name: "stack_trace",
    kind: "scalar",
    T: 9
  }]),
  LogWhenTabTurnsOffResponse = proto3.makeMessageType("aiserver.v1.LogWhenTabTurnsOffResponse", []),
  ClientLoggerService = {
    typeName: "aiserver.v1.ClientLoggerService",
    methods: {
      getDebuggingDataUploadUrl: {
        name: "GetDebuggingDataUploadUrl",
        I: GetDebuggingDataUploadUrlRequest,
        O: GetDebuggingDataUploadUrlResponse,
        kind: MethodKind.Unary
      },
      logWhenTabTurnsOff: {
        name: "LogWhenTabTurnsOff",
        I: LogWhenTabTurnsOffRequest,
        O: LogWhenTabTurnsOffResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CodebaseRepositoryIdentity = proto3.makeMessageType("aiserver.v1.CodebaseRepositoryIdentity", () => [{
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
  ReportWorkspaceRepositoriesRequest = proto3.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: CodebaseRepositoryIdentity,
    repeated: !0
  }]),
  ReportWorkspaceRepositoriesResponse = proto3.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesResponse", []),
  CheckCodebaseTelemetryPolicyRequest = proto3.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: CodebaseRepositoryIdentity,
    repeated: !0
  }]),
  CheckCodebaseTelemetryPolicyResponse = proto3.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyResponse", () => [{
    no: 1,
    name: "telemetry_allowed",
    kind: "scalar",
    T: 8
  }]),
  CodebaseProtectionService = {
    typeName: "aiserver.v1.CodebaseProtectionService",
    methods: {
      reportWorkspaceRepositories: {
        name: "ReportWorkspaceRepositories",
        I: ReportWorkspaceRepositoriesRequest,
        O: ReportWorkspaceRepositoriesResponse,
        kind: MethodKind.Unary
      },
      checkCodebaseTelemetryPolicy: {
        name: "CheckCodebaseTelemetryPolicy",
        I: CheckCodebaseTelemetryPolicyRequest,
        O: CheckCodebaseTelemetryPolicyResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CodebaseKind = proto3.makeEnum("aiserver.v1.CodebaseKind", [{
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
  CodebaseEnvironment = proto3.makeEnum("aiserver.v1.CodebaseEnvironment", [{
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
  CodebaseSnapshotReason = proto3.makeEnum("aiserver.v1.CodebaseSnapshotReason", [{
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
  RegisterCodebaseRequest = proto3.makeMessageType("aiserver.v1.RegisterCodebaseRequest", () => [{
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
    T: proto3.getEnumType(CodebaseKind)
  }, {
    no: 4,
    name: "environment",
    kind: "enum",
    T: proto3.getEnumType(CodebaseEnvironment),
    opt: !0
  }]),
  RegisterCodebaseResponse = proto3.makeMessageType("aiserver.v1.RegisterCodebaseResponse", []),
  RegisterCodebaseSnapshotRequest = proto3.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotRequest", () => [{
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
    T: proto3.getEnumType(CodebaseSnapshotReason)
  }]),
  RegisterCodebaseSnapshotResponse = proto3.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotResponse", []),
  GetCodebaseSnapshotStatusRequest = proto3.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusRequest", () => [{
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
  GetCodebaseSnapshotStatusResponse = proto3.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse", () => [{
    no: 1,
    name: "pending",
    kind: "message",
    T: GetCodebaseSnapshotStatusResponse_Pending,
    oneof: "status"
  }, {
    no: 2,
    name: "verified",
    kind: "message",
    T: GetCodebaseSnapshotStatusResponse_Verified,
    oneof: "status"
  }, {
    no: 3,
    name: "incomplete",
    kind: "message",
    T: GetCodebaseSnapshotStatusResponse_Incomplete,
    oneof: "status"
  }]),
  GetCodebaseSnapshotStatusResponse_Pending = proto3.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Pending", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Pending"
  }),
  GetCodebaseSnapshotStatusResponse_Verified = proto3.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Verified", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Verified"
  }),
  GetCodebaseSnapshotStatusResponse_Incomplete = proto3.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Incomplete", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Incomplete"
  }),
  PackfileMetadata = proto3.makeMessageType("aiserver.v1.PackfileMetadata", () => [{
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
  PackfileUploadMethod = proto3.makeMessageType("aiserver.v1.PackfileUploadMethod", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: PackfileUploadMethod_DirectChunkedUpload,
    oneof: "method"
  }]),
  PackfileUploadMethod_DirectChunkedUpload = proto3.makeMessageType("aiserver.v1.PackfileUploadMethod.DirectChunkedUpload", () => [{
    no: 1,
    name: "chunk_size_bytes",
    kind: "scalar",
    T: 4
  }], {
    localName: "PackfileUploadMethod_DirectChunkedUpload"
  }),
  CreatePackfileUploadRequest = proto3.makeMessageType("aiserver.v1.CreatePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "packfile",
    kind: "message",
    T: PackfileMetadata
  }]),
  CreatePackfileUploadResponse = proto3.makeMessageType("aiserver.v1.CreatePackfileUploadResponse", () => [{
    no: 1,
    name: "upload_required",
    kind: "message",
    T: CreatePackfileUploadResponse_UploadRequired,
    oneof: "result"
  }, {
    no: 2,
    name: "already_uploaded",
    kind: "message",
    T: CreatePackfileUploadResponse_AlreadyUploaded,
    oneof: "result"
  }]),
  CreatePackfileUploadResponse_UploadRequired = proto3.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.UploadRequired", () => [{
    no: 1,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: PackfileUploadMethod
  }], {
    localName: "CreatePackfileUploadResponse_UploadRequired"
  }),
  CreatePackfileUploadResponse_AlreadyUploaded = proto3.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.AlreadyUploaded", [], {
    localName: "CreatePackfileUploadResponse_AlreadyUploaded"
  }),
  PackfileUploadCompletion = proto3.makeMessageType("aiserver.v1.PackfileUploadCompletion", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: PackfileUploadCompletion_DirectChunkedUpload,
    oneof: "completion"
  }]),
  PackfileUploadCompletion_DirectChunkedUpload = proto3.makeMessageType("aiserver.v1.PackfileUploadCompletion.DirectChunkedUpload", [], {
    localName: "PackfileUploadCompletion_DirectChunkedUpload"
  }),
  CompletePackfileUploadRequest = proto3.makeMessageType("aiserver.v1.CompletePackfileUploadRequest", () => [{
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
    T: PackfileUploadCompletion
  }]),
  CompletePackfileUploadResponse = proto3.makeMessageType("aiserver.v1.CompletePackfileUploadResponse", []),
  UploadPackfileChunkRequest = proto3.makeMessageType("aiserver.v1.UploadPackfileChunkRequest", () => [{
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
  UploadPackfileChunkResponse = proto3.makeMessageType("aiserver.v1.UploadPackfileChunkResponse", []),
  CodebaseSnapshotService = {
    typeName: "aiserver.v1.CodebaseSnapshotService",
    methods: {
      registerCodebase: {
        name: "RegisterCodebase",
        I: RegisterCodebaseRequest,
        O: RegisterCodebaseResponse,
        kind: MethodKind.Unary
      },
      registerCodebaseSnapshot: {
        name: "RegisterCodebaseSnapshot",
        I: RegisterCodebaseSnapshotRequest,
        O: RegisterCodebaseSnapshotResponse,
        kind: MethodKind.Unary
      },
      getCodebaseSnapshotStatus: {
        name: "GetCodebaseSnapshotStatus",
        I: GetCodebaseSnapshotStatusRequest,
        O: GetCodebaseSnapshotStatusResponse,
        kind: MethodKind.Unary
      },
      createPackfileUpload: {
        name: "CreatePackfileUpload",
        I: CreatePackfileUploadRequest,
        O: CreatePackfileUploadResponse,
        kind: MethodKind.Unary
      },
      completePackfileUpload: {
        name: "CompletePackfileUpload",
        I: CompletePackfileUploadRequest,
        O: CompletePackfileUploadResponse,
        kind: MethodKind.Unary
      },
      uploadPackfileChunk: {
        name: "UploadPackfileChunk",
        I: UploadPackfileChunkRequest,
        O: UploadPackfileChunkResponse,
        kind: MethodKind.Unary
      }
    }
  },
  ConversationSummarizationPromptOptions = proto3.makeMessageType("aiserver.v1.ConversationSummarizationPromptOptions", () => [{
    no: 1,
    name: "inline_system_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "summarization_model",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "prompt_config_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCommitMetricsRequest = proto3.makeMessageType("aiserver.v1.GetCommitMetricsRequest", () => [{
    no: 1,
    name: "commit_hashes",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "on_demand_summaries",
    kind: "scalar",
    T: 8
  }, {
    no: 5,
    name: "include_plans",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 6,
    name: "include_skills",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 7,
    name: "include_mcps",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "summarization_prompt_options",
    kind: "message",
    T: ConversationSummarizationPromptOptions,
    opt: !0
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  GetCommitMetricsByFilePathRequest = proto3.makeMessageType("aiserver.v1.GetCommitMetricsByFilePathRequest", () => [{
    no: 1,
    name: "file_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "start_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "end_line",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "commit_hash",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "user_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "include_plans",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 10,
    name: "include_skills",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 11,
    name: "include_mcps",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "summarization_prompt_options",
    kind: "message",
    T: ConversationSummarizationPromptOptions,
    opt: !0
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  CommitMetrics = proto3.makeMessageType("aiserver.v1.CommitMetrics", () => [{
    no: 1,
    name: "commit_hash",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "total_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "total_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 4,
    name: "tab_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 5,
    name: "tab_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "agent_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 7,
    name: "agent_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 8,
    name: "non_ai_lines_added",
    kind: "scalar",
    T: 5
  }, {
    no: 9,
    name: "non_ai_lines_deleted",
    kind: "scalar",
    T: 5
  }, {
    no: 10,
    name: "branch_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "is_primary_branch",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 12,
    name: "repo_name",
    kind: "scalar",
    T: 9
  }, {
    no: 13,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "commit_timestamp",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 16,
    name: "user_email",
    kind: "scalar",
    T: 9
  }, {
    no: 19,
    name: "range_annotations",
    kind: "message",
    T: FileRangeAnnotations,
    repeated: !0
  }, {
    no: 20,
    name: "commit_source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConversationPlan2 = proto3.makeMessageType("aiserver.v1.ConversationPlan", () => [{
    no: 1,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "todo_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "plan_file_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "updated_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConversationSkill = proto3.makeMessageType("aiserver.v1.ConversationSkill", () => [{
    no: 1,
    name: "skill_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "platform",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "skill_source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "entrypoint",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "model_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "usage_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "last_applied_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 8,
    name: "plugin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConversationMcp = proto3.makeMessageType("aiserver.v1.ConversationMcp", () => [{
    no: 1,
    name: "tool_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "mcp_server_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "call_count",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "last_called_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "plugin",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "marketplace",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ConversationReference = proto3.makeMessageType("aiserver.v1.ConversationReference", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "title",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "tldr",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "overview",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "summary_bullets",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "models",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 7,
    name: "plans",
    kind: "message",
    T: ConversationPlan2,
    repeated: !0
  }, {
    no: 8,
    name: "author_email",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "skills",
    kind: "message",
    T: ConversationSkill,
    repeated: !0
  }, {
    no: 10,
    name: "mcps",
    kind: "message",
    T: ConversationMcp,
    repeated: !0
  }, {
    no: 11,
    name: "initial_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetCommitMetricsResponse = proto3.makeMessageType("aiserver.v1.GetCommitMetricsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: CommitMetrics,
    repeated: !0
  }, {
    no: 2,
    name: "conversations",
    kind: "message",
    T: ConversationReference,
    repeated: !0
  }]),
  ConversationsService = {
    typeName: "aiserver.v1.ConversationsService",
    methods: {
      getCommitMetrics: {
        name: "GetCommitMetrics",
        I: GetCommitMetricsRequest,
        O: GetCommitMetricsResponse,
        kind: MethodKind.Unary
      },
      getCommitMetricsByFilePath: {
        name: "GetCommitMetricsByFilePath",
        I: GetCommitMetricsByFilePathRequest,
        O: GetCommitMetricsResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CursorPredictionConfigRequest = proto3.makeMessageType("aiserver.v1.CursorPredictionConfigRequest", []),
  CursorPredictionModel = proto3.makeMessageType("aiserver.v1.CursorPredictionModel", () => [{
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
  CursorPredictionConfigResponse = proto3.makeMessageType("aiserver.v1.CursorPredictionConfigResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: CursorPredictionModel,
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
    T: proto3.getEnumType(CursorPredictionConfigResponse_Heuristic),
    repeated: !0
  }]),
  CursorPredictionConfigResponse_Heuristic = proto3.makeEnum("aiserver.v1.CursorPredictionConfigResponse.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_DISABLE_IN_LAST_CPP_SUGGESTION",
    localName: "DISABLE_IN_LAST_CPP_SUGGESTION"
  }]),
  CursorPredictionService = {
    typeName: "aiserver.v1.CursorPredictionService",
    methods: {
      cursorPredictionConfig: {
        name: "CursorPredictionConfig",
        I: CursorPredictionConfigRequest,
        O: CursorPredictionConfigResponse,
        kind: MethodKind.Unary
      }
    }
  },
  CustomerEvalStaticMetricKey = proto3.makeEnum("aiserver.v1.CustomerEvalStaticMetricKey", [{
    no: 0,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CUSTOMER_EVAL_STATIC_METRIC_KEY_TOOL_CALL_COUNT",
    localName: "TOOL_CALL_COUNT"
  }]),
  CustomerEvalOwner = proto3.makeMessageType("aiserver.v1.CustomerEvalOwner", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5,
    oneof: "owner"
  }, {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 5,
    oneof: "owner"
  }])