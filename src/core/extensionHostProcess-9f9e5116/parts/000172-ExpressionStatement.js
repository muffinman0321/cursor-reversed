T(), T();
var C1a = t.makeMessageType("aiserver.v1.GetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }]),
  I1a = t.makeMessageType("aiserver.v1.GetTeamTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: D,
    opt: !0
  }]),
  A1a = t.makeMessageType("aiserver.v1.SetTeamTrialEndRequest", () => [{
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: D,
    opt: !0
  }]),
  N1a = t.makeMessageType("aiserver.v1.SetTeamTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  M1a = t.makeMessageType("aiserver.v1.GetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }]),
  O1a = t.makeMessageType("aiserver.v1.GetProUserTrialEndResponse", () => [{
    no: 1,
    name: "trial_end_date",
    kind: "message",
    T: D,
    opt: !0
  }]),
  P1a = t.makeMessageType("aiserver.v1.SetProUserTrialEndRequest", () => [{
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "trial_end_date",
    kind: "message",
    T: D,
    opt: !0
  }]),
  b1a = t.makeMessageType("aiserver.v1.SetProUserTrialEndResponse", () => [{
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
  }]),
  D1a = t.makeMessageType("aiserver.v1.GetRepoNodeIdRequest", () => [{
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
  U1a = t.makeMessageType("aiserver.v1.GetRepoNodeIdResponse", () => [{
    no: 1,
    name: "node_id",
    kind: "scalar",
    T: 9
  }]),
  w1a = {
    typeName: "aiserver.v1.BugbotAdminService",
    methods: {
      getTeamTrialEnd: {
        name: "GetTeamTrialEnd",
        I: C1a,
        O: I1a,
        kind: c.Unary
      },
      setTeamTrialEnd: {
        name: "SetTeamTrialEnd",
        I: A1a,
        O: N1a,
        kind: c.Unary
      },
      getProUserTrialEnd: {
        name: "GetProUserTrialEnd",
        I: M1a,
        O: O1a,
        kind: c.Unary
      },
      setProUserTrialEnd: {
        name: "SetProUserTrialEnd",
        I: P1a,
        O: b1a,
        kind: c.Unary
      },
      getRepoNodeId: {
        name: "GetRepoNodeId",
        I: D1a,
        O: U1a,
        kind: c.Unary
      }
    }
  };
T(), T();
var L1a = t.makeEnum("aiserver.v1.MetricScope", [{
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
  WL = t.makeEnum("aiserver.v1.InvocationStatus", [{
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
  RC = t.makeMessageType("aiserver.v1.InvocationInfo", () => [{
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
    T: D
  }, {
    no: 11,
    name: "metadata",
    kind: "message",
    T: ge,
    opt: !0
  }]),
  $re = t.makeMessageType("aiserver.v1.MachineInfo", () => [{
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
    T: ge,
    opt: !0
  }]),
  zre = t.makeMessageType("aiserver.v1.ProcessInfo", () => [{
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
    T: ge,
    opt: !0
  }]),
  Yre = t.makeMessageType("aiserver.v1.TestSuiteInfo", () => [{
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
    T: ge,
    opt: !0
  }]),
  jre = t.makeMessageType("aiserver.v1.TestCaseInfo", () => [{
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
    T: ge,
    opt: !0
  }]),
  Xre = t.makeMessageType("aiserver.v1.IterationInfo", () => [{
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
    T: ge,
    opt: !0
  }]),
  G1a = t.makeMessageType("aiserver.v1.MetricTypeDetails", () => [{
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
    T: ge,
    opt: !0
  }]),
  Jre = t.makeMessageType("aiserver.v1.MetricSample", () => [{
    no: 1,
    name: "base_metric_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "scope_type",
    kind: "enum",
    T: t.getEnumType(L1a)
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
    T: ge,
    opt: !0
  }, {
    no: 9,
    name: "metric_type_details",
    kind: "message",
    T: G1a,
    opt: !0
  }]),
  x1a = t.makeMessageType("aiserver.v1.PerformanceData", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: RC
  }, {
    no: 2,
    name: "machines",
    kind: "message",
    T: $re,
    repeated: !0
  }, {
    no: 3,
    name: "processes",
    kind: "message",
    T: zre,
    repeated: !0
  }, {
    no: 4,
    name: "suites",
    kind: "message",
    T: Yre,
    repeated: !0
  }, {
    no: 5,
    name: "cases",
    kind: "message",
    T: jre,
    repeated: !0
  }, {
    no: 6,
    name: "iterations",
    kind: "message",
    T: Xre,
    repeated: !0
  }, {
    no: 7,
    name: "metric_samples",
    kind: "message",
    T: Jre,
    repeated: !0
  }]),
  B1a = t.makeMessageType("aiserver.v1.RecordPerformanceDataRequest", () => [{
    no: 1,
    name: "data",
    kind: "message",
    T: x1a
  }]),
  F1a = t.makeMessageType("aiserver.v1.RecordPerformanceDataResponse", () => [{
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
  q1a = t.makeMessageType("aiserver.v1.UpsertInvocationRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: RC
  }]),
  H1a = t.makeMessageType("aiserver.v1.UpsertInvocationResponse", () => [{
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
    T: t.getEnumType(WL)
  }]),
  Qre = t.makeMessageType("aiserver.v1.PerformanceChunk", () => [{
    no: 1,
    name: "machines",
    kind: "message",
    T: $re,
    repeated: !0
  }, {
    no: 2,
    name: "processes",
    kind: "message",
    T: zre,
    repeated: !0
  }, {
    no: 3,
    name: "suites",
    kind: "message",
    T: Yre,
    repeated: !0
  }, {
    no: 4,
    name: "cases",
    kind: "message",
    T: jre,
    repeated: !0
  }, {
    no: 5,
    name: "iterations",
    kind: "message",
    T: Xre,
    repeated: !0
  }, {
    no: 6,
    name: "metrics",
    kind: "message",
    T: Jre,
    repeated: !0
  }]),
  V1a = t.makeMessageType("aiserver.v1.RecordPerformanceChunkRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9,
    oneof: "invocation_ref"
  }, {
    no: 2,
    name: "invocation_info",
    kind: "message",
    T: RC,
    oneof: "invocation_ref"
  }, {
    no: 3,
    name: "chunk",
    kind: "message",
    T: Qre
  }]),
  W1a = t.makeMessageType("aiserver.v1.RecordPerformanceChunkResponse", () => [{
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
  K1a = t.makeMessageType("aiserver.v1.RecordInvocationWithDataRequest", () => [{
    no: 1,
    name: "invocation",
    kind: "message",
    T: RC
  }, {
    no: 2,
    name: "chunk",
    kind: "message",
    T: Qre
  }]),
  $1a = t.makeMessageType("aiserver.v1.RecordInvocationWithDataResponse", () => [{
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
  z1a = t.makeMessageType("aiserver.v1.UpdateInvocationStatusRequest", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(WL)
  }]),
  Y1a = t.makeMessageType("aiserver.v1.UpdateInvocationStatusResponse", () => [{
    no: 1,
    name: "invocation_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: t.getEnumType(WL)
  }]),
  j1a = {
    typeName: "aiserver.v1.CiMetricsService",
    methods: {
      recordPerformanceData: {
        name: "RecordPerformanceData",
        I: B1a,
        O: F1a,
        kind: c.Unary
      },
      upsertInvocation: {
        name: "UpsertInvocation",
        I: q1a,
        O: H1a,
        kind: c.Unary
      },
      recordPerformanceChunk: {
        name: "RecordPerformanceChunk",
        I: V1a,
        O: W1a,
        kind: c.Unary
      },
      recordInvocationWithData: {
        name: "RecordInvocationWithData",
        I: K1a,
        O: $1a,
        kind: c.Unary
      },
      updateInvocationStatus: {
        name: "UpdateInvocationStatus",
        I: z1a,
        O: Y1a,
        kind: c.Unary
      }
    }
  };
T(), T();
var X1a = t.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlRequest", []),
  J1a = t.makeMessageType("aiserver.v1.GetDebuggingDataUploadUrlResponse", () => [{
    no: 1,
    name: "url",
    kind: "scalar",
    T: 9
  }]),
  Q1a = t.makeMessageType("aiserver.v1.LogWhenTabTurnsOffRequest", () => [{
    no: 1,
    name: "stack_trace",
    kind: "scalar",
    T: 9
  }]),
  Z1a = t.makeMessageType("aiserver.v1.LogWhenTabTurnsOffResponse", []),
  eya = {
    typeName: "aiserver.v1.ClientLoggerService",
    methods: {
      getDebuggingDataUploadUrl: {
        name: "GetDebuggingDataUploadUrl",
        I: X1a,
        O: J1a,
        kind: c.Unary
      },
      logWhenTabTurnsOff: {
        name: "LogWhenTabTurnsOff",
        I: Q1a,
        O: Z1a,
        kind: c.Unary
      }
    }
  };
T(), T();
var Zre = t.makeMessageType("aiserver.v1.CodebaseRepositoryIdentity", () => [{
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
  nya = t.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: Zre,
    repeated: !0
  }]),
  aya = t.makeMessageType("aiserver.v1.ReportWorkspaceRepositoriesResponse", []),
  tya = t.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyRequest", () => [{
    no: 1,
    name: "identities",
    kind: "message",
    T: Zre,
    repeated: !0
  }]),
  rya = t.makeMessageType("aiserver.v1.CheckCodebaseTelemetryPolicyResponse", () => [{
    no: 1,
    name: "telemetry_allowed",
    kind: "scalar",
    T: 8
  }]),
  sya = {
    typeName: "aiserver.v1.CodebaseProtectionService",
    methods: {
      reportWorkspaceRepositories: {
        name: "ReportWorkspaceRepositories",
        I: nya,
        O: aya,
        kind: c.Unary
      },
      checkCodebaseTelemetryPolicy: {
        name: "CheckCodebaseTelemetryPolicy",
        I: tya,
        O: rya,
        kind: c.Unary
      }
    }
  };
T(), T();
var oya = t.makeEnum("aiserver.v1.CodebaseKind", [{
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
  iya = t.makeEnum("aiserver.v1.CodebaseEnvironment", [{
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
  lya = t.makeEnum("aiserver.v1.CodebaseSnapshotReason", [{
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
  mya = t.makeMessageType("aiserver.v1.RegisterCodebaseRequest", () => [{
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
    T: t.getEnumType(oya)
  }, {
    no: 4,
    name: "environment",
    kind: "enum",
    T: t.getEnumType(iya),
    opt: !0
  }]),
  cya = t.makeMessageType("aiserver.v1.RegisterCodebaseResponse", []),
  dya = t.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotRequest", () => [{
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
    T: t.getEnumType(lya)
  }]),
  uya = t.makeMessageType("aiserver.v1.RegisterCodebaseSnapshotResponse", []),
  pya = t.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusRequest", () => [{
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
  _ya = t.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse", () => [{
    no: 1,
    name: "pending",
    kind: "message",
    T: Tya,
    oneof: "status"
  }, {
    no: 2,
    name: "verified",
    kind: "message",
    T: gya,
    oneof: "status"
  }, {
    no: 3,
    name: "incomplete",
    kind: "message",
    T: kya,
    oneof: "status"
  }]),
  Tya = t.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Pending", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Pending"
  }),
  gya = t.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Verified", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Verified"
  }),
  kya = t.makeMessageType("aiserver.v1.GetCodebaseSnapshotStatusResponse.Incomplete", [], {
    localName: "GetCodebaseSnapshotStatusResponse_Incomplete"
  }),
  vya = t.makeMessageType("aiserver.v1.PackfileMetadata", () => [{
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
  hya = t.makeMessageType("aiserver.v1.PackfileUploadMethod", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: fya,
    oneof: "method"
  }]),
  fya = t.makeMessageType("aiserver.v1.PackfileUploadMethod.DirectChunkedUpload", () => [{
    no: 1,
    name: "chunk_size_bytes",
    kind: "scalar",
    T: 4
  }], {
    localName: "PackfileUploadMethod_DirectChunkedUpload"
  }),
  Eya = t.makeMessageType("aiserver.v1.CreatePackfileUploadRequest", () => [{
    no: 1,
    name: "codebase_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "packfile",
    kind: "message",
    T: vya
  }]),
  Rya = t.makeMessageType("aiserver.v1.CreatePackfileUploadResponse", () => [{
    no: 1,
    name: "upload_required",
    kind: "message",
    T: Sya,
    oneof: "result"
  }, {
    no: 2,
    name: "already_uploaded",
    kind: "message",
    T: yya,
    oneof: "result"
  }]),
  Sya = t.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.UploadRequired", () => [{
    no: 1,
    name: "upload_uuid",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "message",
    T: hya
  }], {
    localName: "CreatePackfileUploadResponse_UploadRequired"
  }),
  yya = t.makeMessageType("aiserver.v1.CreatePackfileUploadResponse.AlreadyUploaded", [], {
    localName: "CreatePackfileUploadResponse_AlreadyUploaded"
  }),
  Cya = t.makeMessageType("aiserver.v1.PackfileUploadCompletion", () => [{
    no: 1,
    name: "direct_chunked_upload",
    kind: "message",
    T: Iya,
    oneof: "completion"
  }]),
  Iya = t.makeMessageType("aiserver.v1.PackfileUploadCompletion.DirectChunkedUpload", [], {
    localName: "PackfileUploadCompletion_DirectChunkedUpload"
  }),
  Aya = t.makeMessageType("aiserver.v1.CompletePackfileUploadRequest", () => [{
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
    T: Cya
  }]),
  Nya = t.makeMessageType("aiserver.v1.CompletePackfileUploadResponse", []),
  Mya = t.makeMessageType("aiserver.v1.UploadPackfileChunkRequest", () => [{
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
  Oya = t.makeMessageType("aiserver.v1.UploadPackfileChunkResponse", []),
  Pya = {
    typeName: "aiserver.v1.CodebaseSnapshotService",
    methods: {
      registerCodebase: {
        name: "RegisterCodebase",
        I: mya,
        O: cya,
        kind: c.Unary
      },
      registerCodebaseSnapshot: {
        name: "RegisterCodebaseSnapshot",
        I: dya,
        O: uya,
        kind: c.Unary
      },
      getCodebaseSnapshotStatus: {
        name: "GetCodebaseSnapshotStatus",
        I: pya,
        O: _ya,
        kind: c.Unary
      },
      createPackfileUpload: {
        name: "CreatePackfileUpload",
        I: Eya,
        O: Rya,
        kind: c.Unary
      },
      completePackfileUpload: {
        name: "CompletePackfileUpload",
        I: Aya,
        O: Nya,
        kind: c.Unary
      },
      uploadPackfileChunk: {
        name: "UploadPackfileChunk",
        I: Mya,
        O: Oya,
        kind: c.Unary
      }
    }
  };
T(), T();
var ese = t.makeMessageType("aiserver.v1.ConversationSummarizationPromptOptions", () => [{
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
  bya = t.makeMessageType("aiserver.v1.GetCommitMetricsRequest", () => [{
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
    T: ese,
    opt: !0
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  Dya = t.makeMessageType("aiserver.v1.GetCommitMetricsByFilePathRequest", () => [{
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
    T: ese,
    opt: !0
  }, {
    no: 13,
    name: "team_id",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  nse = t.makeMessageType("aiserver.v1.CommitMetrics", () => [{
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
    T: D,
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
    T: hZ,
    repeated: !0
  }, {
    no: 20,
    name: "commit_source",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  Uya = t.makeMessageType("aiserver.v1.ConversationPlan", () => [{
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
    T: D,
    opt: !0
  }, {
    no: 5,
    name: "content",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  wya = t.makeMessageType("aiserver.v1.ConversationSkill", () => [{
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
    T: D,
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
  Lya = t.makeMessageType("aiserver.v1.ConversationMcp", () => [{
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
    T: D,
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
  ase = t.makeMessageType("aiserver.v1.ConversationReference", () => [{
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
    T: Uya,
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
    T: wya,
    repeated: !0
  }, {
    no: 10,
    name: "mcps",
    kind: "message",
    T: Lya,
    repeated: !0
  }, {
    no: 11,
    name: "initial_prompt",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  tse = t.makeMessageType("aiserver.v1.GetCommitMetricsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: nse,
    repeated: !0
  }, {
    no: 2,
    name: "conversations",
    kind: "message",
    T: ase,
    repeated: !0
  }]),
  Gya = {
    typeName: "aiserver.v1.ConversationsService",
    methods: {
      getCommitMetrics: {
        name: "GetCommitMetrics",
        I: bya,
        O: tse,
        kind: c.Unary
      },
      getCommitMetricsByFilePath: {
        name: "GetCommitMetricsByFilePath",
        I: Dya,
        O: tse,
        kind: c.Unary
      }
    }
  };
T(), T();
var xya = t.makeMessageType("aiserver.v1.CursorPredictionConfigRequest", []),
  Bya = t.makeMessageType("aiserver.v1.CursorPredictionModel", () => [{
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
  Fya = t.makeMessageType("aiserver.v1.CursorPredictionConfigResponse", () => [{
    no: 1,
    name: "models",
    kind: "message",
    T: Bya,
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
    T: t.getEnumType(qya),
    repeated: !0
  }]),
  qya = t.makeEnum("aiserver.v1.CursorPredictionConfigResponse.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_DISABLE_IN_LAST_CPP_SUGGESTION",
    localName: "DISABLE_IN_LAST_CPP_SUGGESTION"
  }]),
  Hya = {
    typeName: "aiserver.v1.CursorPredictionService",
    methods: {
      cursorPredictionConfig: {
        name: "CursorPredictionConfig",
        I: xya,
        O: Fya,
        kind: c.Unary
      }
    }
  };
T(), T();