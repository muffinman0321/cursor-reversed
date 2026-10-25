T1e = g({
    "dockAgentRows.js"() {
      "use strict";

      p();
    }
  }),
  k1e,
  S1e = g({
    "pod_daemon_pb.js"() {
      "use strict";

      p(), U(), k1e = c.makeEnum("anyrun.v1.RestartReason", [{
        no: 0,
        name: "RESTART_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RESTART_REASON_PROCESS_EXITED",
        localName: "PROCESS_EXITED"
      }, {
        no: 2,
        name: "RESTART_REASON_HEALTH_CHECK_FAILED",
        localName: "HEALTH_CHECK_FAILED"
      }]);
    }
  }),
  y1e,
  YL,
  w1e,
  KE,
  E1e,
  b1e,
  R1e,
  C1e,
  I1e,
  A1e,
  M1e,
  t_,
  JL,
  P1e,
  N1e,
  D1e,
  O1e,
  L1e,
  XL,
  U1e,
  x1e,
  F1e,
  W1e,
  B1e,
  G1e = g({
    "pod_event_pb.js"() {
      "use strict";

      p(), U(), S1e(), y1e = c.makeEnum("anyrun.v1.PrivateWorkerWaitReason", [{
        no: 0,
        name: "PRIVATE_WORKER_WAIT_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PRIVATE_WORKER_WAIT_REASON_NO_CONNECTED_WORKERS",
        localName: "NO_CONNECTED_WORKERS"
      }, {
        no: 2,
        name: "PRIVATE_WORKER_WAIT_REASON_LABEL_MISMATCH",
        localName: "LABEL_MISMATCH"
      }, {
        no: 3,
        name: "PRIVATE_WORKER_WAIT_REASON_OWNER_FILTERED",
        localName: "OWNER_FILTERED"
      }, {
        no: 4,
        name: "PRIVATE_WORKER_WAIT_REASON_SHARED_ASSIGNMENT_FILTERED",
        localName: "SHARED_ASSIGNMENT_FILTERED"
      }, {
        no: 5,
        name: "PRIVATE_WORKER_WAIT_REASON_ALL_BUSY",
        localName: "ALL_BUSY"
      }]), YL = c.makeEnum("anyrun.v1.ClonePurpose", [{
        no: 0,
        name: "CLONE_PURPOSE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLONE_PURPOSE_DOCKER_BUILD",
        localName: "DOCKER_BUILD"
      }, {
        no: 2,
        name: "CLONE_PURPOSE_WORKSPACE_SETUP",
        localName: "WORKSPACE_SETUP"
      }]), w1e = c.makeMessageType("anyrun.v1.PodIdentity", () => [{
        no: 1,
        name: "tenant_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pod_id",
        kind: "scalar",
        T: 9
      }]), KE = c.makeMessageType("anyrun.v1.PodEvent", () => [{
        no: 49,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
      }, {
        no: 26,
        name: "error",
        kind: "message",
        T: M1e,
        oneof: "payload"
      }, {
        no: 1,
        name: "debug_event",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 43,
        name: "hydration_started",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 44,
        name: "hydration_progress",
        kind: "message",
        T: A1e,
        oneof: "payload"
      }, {
        no: 45,
        name: "hydration_completed",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 51,
        name: "clone_started_v2",
        kind: "message",
        T: W1e,
        oneof: "payload"
      }, {
        no: 52,
        name: "clone_completed_v2",
        kind: "message",
        T: B1e,
        oneof: "payload"
      }, {
        no: 33,
        name: "checkout_started",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 34,
        name: "checkout_completed",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 2,
        name: "build_started",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 3,
        name: "build_status_message",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 27,
        name: "build_step_started",
        kind: "message",
        T: P1e,
        oneof: "payload"
      }, {
        no: 28,
        name: "build_status_line",
        kind: "message",
        T: N1e,
        oneof: "payload"
      }, {
        no: 29,
        name: "internal_build_message",
        kind: "message",
        T: D1e,
        oneof: "payload"
      }, {
        no: 30,
        name: "build_exit_code",
        kind: "scalar",
        T: 5,
        oneof: "payload"
      }, {
        no: 14,
        name: "prepare_stdout",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 15,
        name: "prepare_stderr",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 16,
        name: "prepare_exit_code",
        kind: "scalar",
        T: 3,
        oneof: "payload"
      }, {
        no: 50,
        name: "install_command",
        kind: "message",
        T: F1e,
        oneof: "payload"
      }, {
        no: 17,
        name: "install_stdout",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 18,
        name: "install_stderr",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 19,
        name: "install_exit_code",
        kind: "scalar",
        T: 3,
        oneof: "payload"
      }, {
        no: 46,
        name: "verify_stdout",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 47,
        name: "verify_stderr",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 48,
        name: "verify_exit_code",
        kind: "scalar",
        T: 3,
        oneof: "payload"
      }, {
        no: 6,
        name: "start_stdout",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 7,
        name: "start_stderr",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 8,
        name: "start_exit_code",
        kind: "scalar",
        T: 3,
        oneof: "payload"
      }, {
        no: 20,
        name: "extension_install_stdout",
        kind: "message",
        T: t_,
        oneof: "payload"
      }, {
        no: 21,
        name: "extension_install_stderr",
        kind: "message",
        T: t_,
        oneof: "payload"
      }, {
        no: 22,
        name: "extension_install_exit_code",
        kind: "message",
        T: JL,
        oneof: "payload"
      }, {
        no: 35,
        name: "snapshot_started",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 36,
        name: "snapshot_completed",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 9,
        name: "creation_completed",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 10,
        name: "post_start_stdout",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 11,
        name: "post_start_stderr",
        kind: "scalar",
        T: 9,
        oneof: "payload"
      }, {
        no: 12,
        name: "post_start_exit_code",
        kind: "scalar",
        T: 3,
        oneof: "payload"
      }, {
        no: 23,
        name: "extension_start_stdout",
        kind: "message",
        T: t_,
        oneof: "payload"
      }, {
        no: 24,
        name: "extension_start_stderr",
        kind: "message",
        T: t_,
        oneof: "payload"
      }, {
        no: 25,
        name: "extension_start_exit_code",
        kind: "message",
        T: JL,
        oneof: "payload"
      }, {
        no: 13,
        name: "startup_completed",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 37,
        name: "image_pull_started",
        kind: "message",
        T: O1e,
        oneof: "payload"
      }, {
        no: 38,
        name: "image_pull_layer_update",
        kind: "message",
        T: L1e,
        oneof: "payload"
      }, {
        no: 39,
        name: "image_pull_status_update",
        kind: "message",
        T: U1e,
        oneof: "payload"
      }, {
        no: 40,
        name: "image_pull_completed",
        kind: "message",
        T: x1e,
        oneof: "payload"
      }, {
        no: 41,
        name: "blocked_repo_state",
        kind: "message",
        T: w1e,
        oneof: "payload"
      }, {
        no: 42,
        name: "acquired_repo_state",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 53,
        name: "private_worker_ready",
        kind: "message",
        T: zr,
        oneof: "payload"
      }, {
        no: 54,
        name: "waiting_for_worker",
        kind: "message",
        T: I1e,
        oneof: "payload"
      }, {
        no: 55,
        name: "span_started",
        kind: "message",
        T: R1e,
        oneof: "payload"
      }, {
        no: 56,
        name: "span_ended",
        kind: "message",
        T: C1e,
        oneof: "payload"
      }, {
        no: 57,
        name: "lifecycle_process_restarted",
        kind: "message",
        T: E1e,
        oneof: "payload"
      }, {
        no: 58,
        name: "lifecycle_process_exited",
        kind: "message",
        T: b1e,
        oneof: "payload"
      }]), E1e = c.makeMessageType("anyrun.v1.LifecycleProcessRestarted", () => [{
        no: 1,
        name: "attempt",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "previous_exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "reason",
        kind: "enum",
        T: c.getEnumType(k1e)
      }, {
        no: 4,
        name: "command_name",
        kind: "scalar",
        T: 9
      }]), b1e = c.makeMessageType("anyrun.v1.LifecycleProcessExited", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "command_name",
        kind: "scalar",
        T: 9
      }]), R1e = c.makeMessageType("anyrun.v1.SpanStarted", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "parent_span_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "href",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), C1e = c.makeMessageType("anyrun.v1.SpanEnded", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }]), I1e = c.makeMessageType("anyrun.v1.WaitingForWorkerStatus", () => [{
        no: 1,
        name: "retry_count",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "max_retries",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "wait_reason",
        kind: "enum",
        T: c.getEnumType(y1e)
      }]), A1e = c.makeMessageType("anyrun.v1.HydrationProgress", () => [{
        no: 1,
        name: "transferred",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
      }]), M1e = c.makeMessageType("anyrun.v1.PodErrorEvent", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), t_ = c.makeMessageType("anyrun.v1.FeatureOutput", () => [{
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output",
        kind: "scalar",
        T: 9
      }]), JL = c.makeMessageType("anyrun.v1.FeatureExitCode", () => [{
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }]), P1e = c.makeMessageType("anyrun.v1.BuildStepStarted", () => [{
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "step",
        kind: "scalar",
        T: 13
      }, {
        no: 3,
        name: "total_steps",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "command",
        kind: "scalar",
        T: 9
      }]), N1e = c.makeMessageType("anyrun.v1.BuildStatusLine", () => [{
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
      }]), D1e = c.makeMessageType("anyrun.v1.InternalBuildMessage", () => [{
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), O1e = c.makeMessageType("anyrun.v1.ImagePullStarted", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }]), L1e = c.makeMessageType("anyrun.v1.ImagePullLayerUpdate", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "layer_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "pulling_fs_layer",
        kind: "scalar",
        T: 8,
        oneof: "status"
      }, {
        no: 5,
        name: "waiting",
        kind: "scalar",
        T: 8,
        oneof: "status"
      }, {
        no: 6,
        name: "verifying_checksum",
        kind: "scalar",
        T: 8,
        oneof: "status"
      }, {
        no: 7,
        name: "download_complete",
        kind: "scalar",
        T: 8,
        oneof: "status"
      }, {
        no: 8,
        name: "pull_complete",
        kind: "scalar",
        T: 8,
        oneof: "status"
      }, {
        no: 9,
        name: "downloading",
        kind: "message",
        T: XL,
        oneof: "status"
      }, {
        no: 10,
        name: "extracting",
        kind: "message",
        T: XL,
        oneof: "status"
      }, {
        no: 11,
        name: "other",
        kind: "scalar",
        T: 9,
        oneof: "status"
      }]), XL = c.makeMessageType("anyrun.v1.ProgressDetail", () => [{
        no: 1,
        name: "current",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
      }]), U1e = c.makeMessageType("anyrun.v1.ImagePullStatusUpdate", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
      }]), x1e = c.makeMessageType("anyrun.v1.ImagePullCompleted", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }]), F1e = c.makeMessageType("anyrun.v1.InstallCommand", () => [{
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "user",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "is_system",
        kind: "scalar",
        T: 8
      }, {
        no: 5,
        name: "failure_tolerant",
        kind: "scalar",
        T: 8
      }]), W1e = c.makeMessageType("anyrun.v1.CloneStarted", () => [{
        no: 1,
        name: "purpose",
        kind: "enum",
        T: c.getEnumType(YL)
      }]), B1e = c.makeMessageType("anyrun.v1.CloneCompleted", () => [{
        no: 1,
        name: "purpose",
        kind: "enum",
        T: c.getEnumType(YL)
      }]);
    }
  }),
  V1e,
  $1e,
  j1e,
  QL,
  n_ = g({
    "common_pb.js"() {
      "use strict";

      p(), U(), S1e(), G1e(), V1e = c.makeEnum("anyrun.v1.WorkspaceGitSetupMode", [{
        no: 0,
        name: "WORKSPACE_GIT_SETUP_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WORKSPACE_GIT_SETUP_MODE_REUSE",
        localName: "REUSE"
      }, {
        no: 2,
        name: "WORKSPACE_GIT_SETUP_MODE_REUSE_THEN_CHECKOUT",
        localName: "REUSE_THEN_CHECKOUT"
      }, {
        no: 3,
        name: "WORKSPACE_GIT_SETUP_MODE_NO_REPO",
        localName: "NO_REPO"
      }]), $1e = c.makeEnum("anyrun.v1.WarmForkMode", [{
        no: 0,
        name: "WARM_FORK_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "WARM_FORK_MODE_NONE",
        localName: "NONE"
      }, {
        no: 2,
        name: "WARM_FORK_MODE_FORKED",
        localName: "FORKED"
      }, {
        no: 3,
        name: "WARM_FORK_MODE_COLD_FALLBACK",
        localName: "COLD_FALLBACK"
      }, {
        no: 4,
        name: "WARM_FORK_MODE_LAZY_LOAD",
        localName: "LAZY_LOAD"
      }, {
        no: 5,
        name: "WARM_FORK_MODE_COLD_FALLBACK_LAZY_LOAD",
        localName: "COLD_FALLBACK_LAZY_LOAD"
      }]), j1e = c.makeEnum("anyrun.v1.EnvironmentBuildResolution", [{
        no: 0,
        name: "ENVIRONMENT_BUILD_RESOLUTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "ENVIRONMENT_BUILD_RESOLUTION_RESOLVED",
        localName: "RESOLVED"
      }, {
        no: 2,
        name: "ENVIRONMENT_BUILD_RESOLUTION_NO_FINISHED_BUILDS",
        localName: "NO_FINISHED_BUILDS"
      }, {
        no: 3,
        name: "ENVIRONMENT_BUILD_RESOLUTION_NO_HEALTHY_BUILDS",
        localName: "NO_HEALTHY_BUILDS"
      }]), QL = c.makeMessageType("anyrun.v1.EnvironmentBuildBootInfo", () => [{
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "workspace_git_setup_mode",
        kind: "enum",
        T: c.getEnumType(V1e)
      }, {
        no: 4,
        name: "warm_fork_mode",
        kind: "enum",
        T: c.getEnumType($1e)
      }, {
        no: 5,
        name: "fast_forward_default_branch",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "resolution",
        kind: "enum",
        T: c.getEnumType(j1e)
      }, {
        no: 7,
        name: "default_image_fallback",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  H1e = g({
    "persisted_dev_container_pb.js"() {
      "use strict";

      p(), U(), n_();
    }
  }),
  Emt = g({
    "node_health_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  bmt = g({
    "node_pb.js"() {
      "use strict";

      p(), U(), Emt(), n_();
    }
  }),
  q1e,
  K1e,
  ZL,
  z1e,
  Y1e,
  J1e,
  X1e,
  Q1e,
  Z1e,
  eEe,
  tEe,
  nEe,
  Rmt = g({
    "pod_pb.js"() {
      "use strict";

      p(), U(), n_(), H1e(), bmt(), q1e = c.makeEnum("anyrun.v1.PodCreatingPhase", [{
        no: 0,
        name: "POD_CREATING_PHASE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "POD_CREATING_PHASE_CLONE",
        localName: "CLONE"
      }, {
        no: 2,
        name: "POD_CREATING_PHASE_BUILD",
        localName: "BUILD"
      }, {
        no: 3,
        name: "POD_CREATING_PHASE_POST_CREATE",
        localName: "POST_CREATE"
      }, {
        no: 4,
        name: "POD_CREATING_PHASE_UPDATE_CONTENT",
        localName: "UPDATE_CONTENT"
      }, {
        no: 5,
        name: "POD_CREATING_PHASE_POST_START",
        localName: "POST_START"
      }, {
        no: 6,
        name: "POD_CREATING_PHASE_QUEUED",
        localName: "QUEUED"
      }]), K1e = c.makeEnum("anyrun.v1.ImagePullFailureCategory", [{
        no: 0,
        name: "IMAGE_PULL_FAILURE_CATEGORY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "IMAGE_PULL_FAILURE_CATEGORY_DENIED",
        localName: "DENIED"
      }, {
        no: 2,
        name: "IMAGE_PULL_FAILURE_CATEGORY_UNAUTHORIZED",
        localName: "UNAUTHORIZED"
      }, {
        no: 3,
        name: "IMAGE_PULL_FAILURE_CATEGORY_NOT_FOUND",
        localName: "NOT_FOUND"
      }, {
        no: 4,
        name: "IMAGE_PULL_FAILURE_CATEGORY_RATE_LIMITED",
        localName: "RATE_LIMITED"
      }, {
        no: 5,
        name: "IMAGE_PULL_FAILURE_CATEGORY_UPSTREAM",
        localName: "UPSTREAM"
      }]), ZL = c.makeMessageType("anyrun.v1.PodStatus", () => [{
        no: 1,
        name: "creating",
        kind: "message",
        T: z1e,
        oneof: "status"
      }, {
        no: 2,
        name: "running",
        kind: "message",
        T: Y1e,
        oneof: "status"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: J1e,
        oneof: "status"
      }, {
        no: 4,
        name: "terminated",
        kind: "message",
        T: X1e,
        oneof: "status"
      }]), z1e = c.makeMessageType("anyrun.v1.PodCreatingStatus", () => [{
        no: 1,
        name: "phase",
        kind: "enum",
        T: c.getEnumType(q1e)
      }]), Y1e = c.makeMessageType("anyrun.v1.PodRunningStatus", () => [{
        no: 1,
        name: "missed_heartbeat_deadline",
        kind: "scalar",
        T: 4,
        opt: !0
      }]), J1e = c.makeMessageType("anyrun.v1.PodFailedStatus", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "failure_details",
        kind: "message",
        T: Q1e,
        opt: !0
      }]), X1e = c.makeMessageType("anyrun.v1.PodTerminatedStatus", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), Q1e = c.makeMessageType("anyrun.v1.PodFailureDetails", () => [{
        no: 1,
        name: "install_command_failure",
        kind: "message",
        T: eEe,
        oneof: "details"
      }, {
        no: 2,
        name: "docker_build_failure",
        kind: "message",
        T: tEe,
        oneof: "details"
      }, {
        no: 5,
        name: "container_wait_failure",
        kind: "message",
        T: Z1e,
        oneof: "details"
      }, {
        no: 6,
        name: "image_pull_failure",
        kind: "message",
        T: nEe,
        oneof: "details"
      }]), Z1e = c.makeMessageType("anyrun.v1.ContainerWaitFailure", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]), eEe = c.makeMessageType("anyrun.v1.InstallCommandFailure", () => [{
        no: 1,
        name: "is_system",
        kind: "scalar",
        T: 8
      }]), tEe = c.makeMessageType("anyrun.v1.DockerBuildFailure", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }]), nEe = c.makeMessageType("anyrun.v1.ImagePullFailure", () => [{
        no: 1,
        name: "category",
        kind: "enum",
        T: c.getEnumType(K1e)
      }, {
        no: 2,
        name: "retryable",
        kind: "scalar",
        T: 8
      }, {
        no: 3,
        name: "http_status",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 4,
        name: "repository",
        kind: "scalar",
        T: 9,
        opt: !0
      }]);
    }
  }),
  eU,
  Cmt = g({
    "snapshot_pb.js"() {
      "use strict";

      p(), U(), H1e(), n_(), eU = c.makeEnum("anyrun.v1.SnapshotState", [{
        no: 0,
        name: "SNAPSHOT_STATE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "SNAPSHOT_STATE_CREATING",
        localName: "CREATING"
      }, {
        no: 2,
        name: "SNAPSHOT_STATE_READY",
        localName: "READY"
      }, {
        no: 3,
        name: "SNAPSHOT_STATE_FAILED",
        localName: "FAILED"
      }, {
        no: 4,
        name: "SNAPSHOT_STATE_FINALIZING",
        localName: "FINALIZING"
      }]);
    }
  }),
  Mn,
  rEe,
  tU = g({
    "cloud_agent_scope_pb.js"() {
      "use strict";

      p(), U(), Mn = c.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
        no: 1,
        name: "personal",
        kind: "message",
        T: rEe,
        oneof: "scope"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "scope"
      }]), rEe = c.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
    }
  }),
  Jn,
  nU = g({
    "cloud_agent_source_pb.js"() {
      "use strict";

      p(), U(), Jn = c.makeEnum("aiserver.v1.CloudAgentSourceCategory", [{
        no: 0,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_DESKTOP",
        localName: "DESKTOP"
      }, {
        no: 2,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_WEB",
        localName: "WEB"
      }, {
        no: 3,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_MOBILE",
        localName: "MOBILE"
      }, {
        no: 4,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_SLACK",
        localName: "SLACK"
      }, {
        no: 5,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_LINEAR",
        localName: "LINEAR"
      }, {
        no: 6,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_SCM",
        localName: "SCM"
      }, {
        no: 7,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_CLI",
        localName: "CLI"
      }, {
        no: 8,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_SETUP",
        localName: "SETUP"
      }, {
        no: 9,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_SDK",
        localName: "SDK"
      }, {
        no: 10,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_AUTOMATIONS",
        localName: "AUTOMATIONS"
      }, {
        no: 11,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_API",
        localName: "API"
      }, {
        no: 12,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_BUGBOT_AUTOFIX",
        localName: "BUGBOT_AUTOFIX"
      }, {
        no: 13,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_QABOT_FRONTEND",
        localName: "QABOT_FRONTEND"
      }, {
        no: 14,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_LOCAL",
        localName: "LOCAL"
      }, {
        no: 15,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_INTERNAL",
        localName: "INTERNAL"
      }, {
        no: 16,
        name: "CLOUD_AGENT_SOURCE_CATEGORY_SAND",
        localName: "SAND"
      }]);
    }
  }),
  sEe = g({
    "bugbot_pb.js"() {
      "use strict";

      p(), U(), lr();
    }
  }),
  Imt = g({
    "write_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Amt = g({
    "read_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Mmt = g({
    "subagent_exec_pb.js"() {
      "use strict";

      p(), U(), Eu(), Qg(), Uw();
    }
  }),
  Pmt = g({
    "canvas_diagnostics_exec_pb.js"() {
      "use strict";

      p(), U(), Cw();
    }
  }),
  Nmt = g({
    "shell_allowlist_precheck_exec_pb.js"() {
      "use strict";

      p(), U(), bu();
    }
  }),
  Dmt = g({
    "mcp_allowlist_precheck_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Omt = g({
    "web_fetch_allowlist_precheck_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Lmt = g({
    "pi_read_exec_pb.js"() {
      "use strict";

      p(), U(), ea();
    }
  }),
  Umt = g({
    "pi_bash_exec_pb.js"() {
      "use strict";

      p(), U(), ea();
    }
  }),
  xmt = g({
    "pi_edit_exec_pb.js"() {
      "use strict";

      p(), U(), fae();
    }
  }),
  Fmt = g({
    "pi_write_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Wmt = g({
    "pi_grep_exec_pb.js"() {
      "use strict";

      p(), U(), ea();
    }
  }),
  Bmt = g({
    "pi_find_exec_pb.js"() {
      "use strict";

      p(), U(), ea();
    }
  }),
  Gmt = g({
    "pi_ls_exec_pb.js"() {
      "use strict";

      p(), U(), ea();
    }
  }),
  Vmt = g({
    "agent_store_conflict_exec_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  $mt = g({
    "hooks_pb.js"() {
      "use strict";

      p(), U(), Eu();
    }
  }),
  jmt = g({
    "exec_pb.js"() {
      "use strict";

      p(), U(), bu(), Imt(), xte(), ene(), Amt(), Zg(), Cw(), UD(), Hg(), _N(), Mre(), kN(), xN(), Mmt(), XP(), Pmt(), Nmt(), Dmt(), Omt(), lr(), Lmt(), Umt(), xmt(), Fmt(), Wmt(), Bmt(), Gmt(), ioe(), Vmt(), uN(), $mt();
    }
  }),
  rU = g({
    "lsp_subgraph_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  iEe = g({
    "filesyncserver_pb.js"() {
      "use strict";

      p(), U(), lr();
    }
  }),
  sU = g({
    "cpp_pb.js"() {
      "use strict";

      p(), U(), lr(), rU(), iEe(), nl(), sEe();
    }
  }),
  aEe = g({
    "context_pb.js"() {
      "use strict";

      p(), U(), lr(), sU(), rU();
    }
  }),
  Hmt = g({
    "cmdk_pb.js"() {
      "use strict";

      p(), U(), aEe(), lr(), sU(), of();
    }
  }),
  qmt = g({
    "fastapply_pb.js"() {
      "use strict";

      p(), U(), lr(), of();
    }
  }),
  Kmt = g({
    "lint_pb.js"() {
      "use strict";

      p(), U(), lr();
    }
  }),
  zmt = g({
    "context_ast_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  Ymt = g({
    "interface_agent_pb.js"() {
      "use strict";

      p(), U();
    }
  }),
  oEe,
  Jmt = g({
    "aiserver_pb.js"() {
      "use strict";

      p(), U(), of(), Rw(), lr(), sEe(), jmt(), sU(), Eu(), rU(), iEe(), Hmt(), nl(), Yee(), XP(), tU(), Gw(), qmt(), Kmt(), zmt(), bz(), Ymt(), aEe(), oEe = c.makeEnum("aiserver.v1.CloudAgentEffortMode", [{
        no: 0,
        name: "CLOUD_AGENT_EFFORT_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLOUD_AGENT_EFFORT_MODE_STANDARD",
        localName: "STANDARD"
      }, {
        no: 2,
        name: "CLOUD_AGENT_EFFORT_MODE_GRIND",
        localName: "GRIND"
      }]);
    }
  }),
  iU,
  cEe,
  lEe,
  zE,
  aU,
  dEe,
  uEe,
  mEe,
  pEe,
  oU,
  hEe,
  gEe,
  am,
  cU,
  fEe,
  _Ee,
  vEe,
  TEe,
  kEe,
  SEe,
  yEe,
  wEe,
  EEe,
  bEe,
  REe,
  CEe,
  IEe,
  AEe,
  lU,
  MEe,
  PEe,
  YE,
  NEe,
  DEe,
  OEe,
  LEe,
  UEe,
  xEe,
  FEe,
  WEe,
  BEe,
  GEe,
  VEe,
  $Ee,
  jEe,
  HEe,
  qEe,
  dU,
  KEe,
  JE,
  zEe,
  YEe,
  JEe,
  XEe,
  QEe,
  ZEe,
  uU,
  ebe,
  tbe,
  nbe,
  rbe,
  sbe,
  ibe,
  abe,
  r_,
  obe,
  cbe,
  lbe,
  dbe,
  ube,
  mbe,
  pbe,
  hbe,
  gbe,
  fbe,
  _be,
  vbe,
  Tbe,
  kbe,
  Sbe,
  ybe,
  wbe,
  Ebe,
  bbe,
  Rbe,
  Cbe,
  Ibe,
  Abe,
  Mbe,
  Pbe,
  Nbe,
  Dbe,
  Obe