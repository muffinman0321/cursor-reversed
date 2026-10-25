SVu,
  kVu,
  gji = W({
    "composerConversationMetrics.js"() {
      "use strict";

      I(), ro(), SVu = 24, kVu = 22;
    }
  }),
  bl,
  $I = W({
    "privacy_mode_pb.js"() {
      "use strict";

      I(), yi(), bl = S.makeEnum("aiserver.v1.PrivacyMode", [{
        no: 0,
        name: "PRIVACY_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "PRIVACY_MODE_NO_STORAGE",
        localName: "NO_STORAGE"
      }, {
        no: 2,
        name: "PRIVACY_MODE_NO_TRAINING",
        localName: "NO_TRAINING"
      }, {
        no: 3,
        name: "PRIVACY_MODE_USAGE_DATA_TRAINING_ALLOWED",
        localName: "USAGE_DATA_TRAINING_ALLOWED"
      }, {
        no: 4,
        name: "PRIVACY_MODE_USAGE_CODEBASE_TRAINING_ALLOWED",
        localName: "USAGE_CODEBASE_TRAINING_ALLOWED"
      }]);
    }
  }),
  wVu,
  CVu = W({
    "pod_daemon_pb.js"() {
      "use strict";

      I(), yi(), wVu = S.makeEnum("anyrun.v1.RestartReason", [{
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
  N8e,
  _2n,
  TVu,
  fji,
  EVu,
  IVu,
  xVu,
  AVu,
  RVu,
  MVu,
  DVu,
  b2n,
  Gno,
  PVu,
  LVu,
  NVu,
  OVu,
  FVu,
  jno,
  BVu,
  UVu,
  $Vu,
  HVu,
  WVu,
  vji = W({
    "pod_event_pb.js"() {
      "use strict";

      I(), yi(), CVu(), N8e = S.makeEnum("anyrun.v1.PrivateWorkerWaitReason", [{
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
      }]), _2n = S.makeEnum("anyrun.v1.ClonePurpose", [{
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
      }]), TVu = S.makeMessageType("anyrun.v1.PodIdentity", () => [{
        no: 1,
        name: "tenant_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pod_id",
        kind: "scalar",
        T: 9
      }]), fji = S.makeMessageType("anyrun.v1.PodEvent", () => [{
        no: 49,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
      }, {
        no: 26,
        name: "error",
        kind: "message",
        T: DVu,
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
        T: JP,
        oneof: "payload"
      }, {
        no: 44,
        name: "hydration_progress",
        kind: "message",
        T: MVu,
        oneof: "payload"
      }, {
        no: 45,
        name: "hydration_completed",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 51,
        name: "clone_started_v2",
        kind: "message",
        T: HVu,
        oneof: "payload"
      }, {
        no: 52,
        name: "clone_completed_v2",
        kind: "message",
        T: WVu,
        oneof: "payload"
      }, {
        no: 33,
        name: "checkout_started",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 34,
        name: "checkout_completed",
        kind: "message",
        T: JP,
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
        T: PVu,
        oneof: "payload"
      }, {
        no: 28,
        name: "build_status_line",
        kind: "message",
        T: LVu,
        oneof: "payload"
      }, {
        no: 29,
        name: "internal_build_message",
        kind: "message",
        T: NVu,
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
        T: $Vu,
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
        T: b2n,
        oneof: "payload"
      }, {
        no: 21,
        name: "extension_install_stderr",
        kind: "message",
        T: b2n,
        oneof: "payload"
      }, {
        no: 22,
        name: "extension_install_exit_code",
        kind: "message",
        T: Gno,
        oneof: "payload"
      }, {
        no: 35,
        name: "snapshot_started",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 36,
        name: "snapshot_completed",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 9,
        name: "creation_completed",
        kind: "message",
        T: JP,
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
        T: b2n,
        oneof: "payload"
      }, {
        no: 24,
        name: "extension_start_stderr",
        kind: "message",
        T: b2n,
        oneof: "payload"
      }, {
        no: 25,
        name: "extension_start_exit_code",
        kind: "message",
        T: Gno,
        oneof: "payload"
      }, {
        no: 13,
        name: "startup_completed",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 37,
        name: "image_pull_started",
        kind: "message",
        T: OVu,
        oneof: "payload"
      }, {
        no: 38,
        name: "image_pull_layer_update",
        kind: "message",
        T: FVu,
        oneof: "payload"
      }, {
        no: 39,
        name: "image_pull_status_update",
        kind: "message",
        T: BVu,
        oneof: "payload"
      }, {
        no: 40,
        name: "image_pull_completed",
        kind: "message",
        T: UVu,
        oneof: "payload"
      }, {
        no: 41,
        name: "blocked_repo_state",
        kind: "message",
        T: TVu,
        oneof: "payload"
      }, {
        no: 42,
        name: "acquired_repo_state",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 53,
        name: "private_worker_ready",
        kind: "message",
        T: JP,
        oneof: "payload"
      }, {
        no: 54,
        name: "waiting_for_worker",
        kind: "message",
        T: RVu,
        oneof: "payload"
      }, {
        no: 55,
        name: "span_started",
        kind: "message",
        T: xVu,
        oneof: "payload"
      }, {
        no: 56,
        name: "span_ended",
        kind: "message",
        T: AVu,
        oneof: "payload"
      }, {
        no: 57,
        name: "lifecycle_process_restarted",
        kind: "message",
        T: EVu,
        oneof: "payload"
      }, {
        no: 58,
        name: "lifecycle_process_exited",
        kind: "message",
        T: IVu,
        oneof: "payload"
      }]), EVu = S.makeMessageType("anyrun.v1.LifecycleProcessRestarted", () => [{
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
        T: S.getEnumType(wVu)
      }, {
        no: 4,
        name: "command_name",
        kind: "scalar",
        T: 9
      }]), IVu = S.makeMessageType("anyrun.v1.LifecycleProcessExited", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "command_name",
        kind: "scalar",
        T: 9
      }]), xVu = S.makeMessageType("anyrun.v1.SpanStarted", () => [{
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
      }]), AVu = S.makeMessageType("anyrun.v1.SpanEnded", () => [{
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
      }]), RVu = S.makeMessageType("anyrun.v1.WaitingForWorkerStatus", () => [{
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
        T: S.getEnumType(N8e)
      }]), MVu = S.makeMessageType("anyrun.v1.HydrationProgress", () => [{
        no: 1,
        name: "transferred",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
      }]), DVu = S.makeMessageType("anyrun.v1.PodErrorEvent", () => [{
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
      }]), b2n = S.makeMessageType("anyrun.v1.FeatureOutput", () => [{
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output",
        kind: "scalar",
        T: 9
      }]), Gno = S.makeMessageType("anyrun.v1.FeatureExitCode", () => [{
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }]), PVu = S.makeMessageType("anyrun.v1.BuildStepStarted", () => [{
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
      }]), LVu = S.makeMessageType("anyrun.v1.BuildStatusLine", () => [{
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
      }]), NVu = S.makeMessageType("anyrun.v1.InternalBuildMessage", () => [{
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
      }]), OVu = S.makeMessageType("anyrun.v1.ImagePullStarted", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }]), FVu = S.makeMessageType("anyrun.v1.ImagePullLayerUpdate", () => [{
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
        T: jno,
        oneof: "status"
      }, {
        no: 10,
        name: "extracting",
        kind: "message",
        T: jno,
        oneof: "status"
      }, {
        no: 11,
        name: "other",
        kind: "scalar",
        T: 9,
        oneof: "status"
      }]), jno = S.makeMessageType("anyrun.v1.ProgressDetail", () => [{
        no: 1,
        name: "current",
        kind: "scalar",
        T: 4
      }, {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
      }]), BVu = S.makeMessageType("anyrun.v1.ImagePullStatusUpdate", () => [{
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
      }]), UVu = S.makeMessageType("anyrun.v1.ImagePullCompleted", () => [{
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
      }]), $Vu = S.makeMessageType("anyrun.v1.InstallCommand", () => [{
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
      }]), HVu = S.makeMessageType("anyrun.v1.CloneStarted", () => [{
        no: 1,
        name: "purpose",
        kind: "enum",
        T: S.getEnumType(_2n)
      }]), WVu = S.makeMessageType("anyrun.v1.CloneCompleted", () => [{
        no: 1,
        name: "purpose",
        kind: "enum",
        T: S.getEnumType(_2n)
      }]);
    }
  }),
  GVu,
  jVu,
  qGt,
  Vno,
  zGt = W({
    "common_pb.js"() {
      "use strict";

      I(), yi(), CVu(), vji(), GVu = S.makeEnum("anyrun.v1.WorkspaceGitSetupMode", [{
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
      }]), jVu = S.makeEnum("anyrun.v1.WarmForkMode", [{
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
      }]), qGt = S.makeEnum("anyrun.v1.EnvironmentBuildResolution", [{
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
      }]), Vno = S.makeMessageType("anyrun.v1.EnvironmentBuildBootInfo", () => [{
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
        T: S.getEnumType(GVu)
      }, {
        no: 4,
        name: "warm_fork_mode",
        kind: "enum",
        T: S.getEnumType(jVu)
      }, {
        no: 5,
        name: "fast_forward_default_branch",
        kind: "scalar",
        T: 8
      }, {
        no: 6,
        name: "resolution",
        kind: "enum",
        T: S.getEnumType(qGt)
      }, {
        no: 7,
        name: "default_image_fallback",
        kind: "scalar",
        T: 8
      }]);
    }
  }),
  VVu = W({
    "persisted_dev_container_pb.js"() {
      "use strict";

      I(), yi(), zGt();
    }
  }),
  fWv = W({
    "node_health_pb.js"() {
      "use strict";

      I(), yi();
    }
  }),
  vWv = W({
    "node_pb.js"() {
      "use strict";

      I(), yi(), fWv(), zGt();
    }
  }),
  qVu,
  zVu,
  qno,
  KVu,
  YVu,
  XVu,
  ZVu,
  QVu,
  JVu,
  equ,
  tqu,
  nqu,
  _Wv = W({
    "pod_pb.js"() {
      "use strict";

      I(), yi(), zGt(), VVu(), vWv(), qVu = S.makeEnum("anyrun.v1.PodCreatingPhase", [{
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
      }]), zVu = S.makeEnum("anyrun.v1.ImagePullFailureCategory", [{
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
      }]), qno = S.makeMessageType("anyrun.v1.PodStatus", () => [{
        no: 1,
        name: "creating",
        kind: "message",
        T: KVu,
        oneof: "status"
      }, {
        no: 2,
        name: "running",
        kind: "message",
        T: YVu,
        oneof: "status"
      }, {
        no: 3,
        name: "failed",
        kind: "message",
        T: XVu,
        oneof: "status"
      }, {
        no: 4,
        name: "terminated",
        kind: "message",
        T: ZVu,
        oneof: "status"
      }]), KVu = S.makeMessageType("anyrun.v1.PodCreatingStatus", () => [{
        no: 1,
        name: "phase",
        kind: "enum",
        T: S.getEnumType(qVu)
      }]), YVu = S.makeMessageType("anyrun.v1.PodRunningStatus", () => [{
        no: 1,
        name: "missed_heartbeat_deadline",
        kind: "scalar",
        T: 4,
        opt: !0
      }]), XVu = S.makeMessageType("anyrun.v1.PodFailedStatus", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "failure_details",
        kind: "message",
        T: QVu,
        opt: !0
      }]), ZVu = S.makeMessageType("anyrun.v1.PodTerminatedStatus", () => [{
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
      }]), QVu = S.makeMessageType("anyrun.v1.PodFailureDetails", () => [{
        no: 1,
        name: "install_command_failure",
        kind: "message",
        T: equ,
        oneof: "details"
      }, {
        no: 2,
        name: "docker_build_failure",
        kind: "message",
        T: tqu,
        oneof: "details"
      }, {
        no: 5,
        name: "container_wait_failure",
        kind: "message",
        T: JVu,
        oneof: "details"
      }, {
        no: 6,
        name: "image_pull_failure",
        kind: "message",
        T: nqu,
        oneof: "details"
      }]), JVu = S.makeMessageType("anyrun.v1.ContainerWaitFailure", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }]), equ = S.makeMessageType("anyrun.v1.InstallCommandFailure", () => [{
        no: 1,
        name: "is_system",
        kind: "scalar",
        T: 8
      }]), tqu = S.makeMessageType("anyrun.v1.DockerBuildFailure", () => [{
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
      }]), nqu = S.makeMessageType("anyrun.v1.ImagePullFailure", () => [{
        no: 1,
        name: "category",
        kind: "enum",
        T: S.getEnumType(zVu)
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
  zno,
  bWv = W({
    "snapshot_pb.js"() {
      "use strict";

      I(), yi(), VVu(), zGt(), zno = S.makeEnum("anyrun.v1.SnapshotState", [{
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
  aB,
  iqu,
  Kno = W({
    "cloud_agent_scope_pb.js"() {
      "use strict";

      I(), yi(), aB = S.makeMessageType("aiserver.v1.CloudAgentRequestScope", () => [{
        no: 1,
        name: "personal",
        kind: "message",
        T: iqu,
        oneof: "scope"
      }, {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5,
        oneof: "scope"
      }]), iqu = S.makeMessageType("aiserver.v1.CloudAgentPersonalScope", []);
    }
  }),
  Q$,
  Yno = W({
    "cloud_agent_source_pb.js"() {
      "use strict";

      I(), yi(), Q$ = S.makeEnum("aiserver.v1.CloudAgentSourceCategory", [{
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
  rqu,
  squ,
  oqu,
  Xno,
  jwt,
  Zno,
  _ji,
  aqu,
  cqu,
  lqu,
  uqu,
  dqu,
  hqu,
  pqu,
  mqu,
  gqu,
  fqu,
  vqu,
  KGt = W({
    "bugbot_pb.js"() {
      "use strict";

      I(), yi(), Su(), rqu = S.makeEnum("aiserver.v1.BugbotDeeplinkEventKind", [{
        no: 0,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_CLICKED",
        localName: "CLICKED"
      }, {
        no: 2,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_DIALOG_SHOWN",
        localName: "HANDLED_DIALOG_SHOWN"
      }, {
        no: 3,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_CHAT_CREATED",
        localName: "HANDLED_CHAT_CREATED"
      }, {
        no: 4,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_ERROR",
        localName: "ERROR"
      }, {
        no: 5,
        name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_FIX_IN_WEB",
        localName: "HANDLED_FIX_IN_WEB"
      }]), squ = S.makeEnum("aiserver.v1.BugbotFeedbackReaction", [{
        no: 0,
        name: "BUGBOT_FEEDBACK_REACTION_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_UP",
        localName: "THUMBS_UP"
      }, {
        no: 2,
        name: "BUGBOT_FEEDBACK_REACTION_THUMBS_DOWN",
        localName: "THUMBS_DOWN"
      }]), oqu = S.makeEnum("aiserver.v1.BugBotRunStatus", [{
        no: 0,
        name: "BUG_BOT_RUN_STATUS_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "BUG_BOT_RUN_STATUS_NO_RUN",
        localName: "NO_RUN"
      }, {
        no: 2,
        name: "BUG_BOT_RUN_STATUS_IN_PROGRESS",
        localName: "IN_PROGRESS"
      }, {
        no: 3,
        name: "BUG_BOT_RUN_STATUS_COMPLETED",
        localName: "COMPLETED"
      }]), Xno = S.makeMessageType("aiserver.v1.BugLocation", () => [{
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
      }, {
        no: 4,
        name: "code_lines",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), jwt = S.makeMessageType("aiserver.v1.BugReport", () => [{
        no: 1,
        name: "locations",
        kind: "message",
        T: Xno,
        repeated: !0
      }, {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }, {
        no: 5,
        name: "category",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "rationale",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "triggered_by_rule_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "model_confidence",
        kind: "scalar",
        T: 2,
        opt: !0
      }]), Zno = S.makeMessageType("aiserver.v1.BugReports", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: jwt,
        repeated: !0
      }]), _ji = S.makeMessageType("aiserver.v1.StreamBugBotRequest", () => [{
        no: 1,
        name: "git_diff",
        kind: "message",
        T: B5
      }, {
        no: 13,
        name: "context_files",
        kind: "message",
        T: EM,
        repeated: !0
      }, {
        no: 2,
        name: "model_details",
        kind: "message",
        T: Cf
      }, {
        no: 3,
        name: "user_instructions",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "bug_detection_guidelines",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "iterations",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 12,
        name: "unified_context_lines",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 6,
        name: "in_background_subsidized",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "session_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "price_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "has_telemetry",
        kind: "scalar",
        T: 8
      }, {
        no: 10,
        name: "constrain_to_file",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "constrain_to_range",
        kind: "message",
        T: aqu,
        opt: !0
      }, {
        no: 14,
        name: "deep_review",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), aqu = S.makeMessageType("aiserver.v1.StreamBugBotRequest.Range", () => [{
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "end_line_inclusive",
        kind: "scalar",
        T: 5
      }], {
        localName: "StreamBugBotRequest_Range"
      }), cqu = S.makeMessageType("aiserver.v1.LogDeeplinkEventRequest", () => [{
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
      }, {
        no: 2,
        name: "bug_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "comment_id",
        kind: "scalar",
        T: 3,
        opt: !0
      }, {
        no: 4,
        name: "event",
        kind: "enum",
        T: S.getEnumType(rqu)
      }]), lqu = S.makeMessageType("aiserver.v1.LogDeeplinkEventResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }]), uqu = S.makeMessageType("aiserver.v1.GetEncryptedBugDataRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]), dqu = S.makeMessageType("aiserver.v1.GetEncryptedBugDataResponse", () => [{
        no: 1,
        name: "bug_report",
        kind: "message",
        T: jwt
      }]), hqu = S.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleRequest", () => [{
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
      }]), pqu = S.makeMessageType("aiserver.v1.GetEncryptedBugDataMultipleResponse", () => [{
        no: 1,
        name: "bug_reports",
        kind: "message",
        T: jwt,
        repeated: !0
      }]), mqu = S.makeMessageType("aiserver.v1.AddBugbotFeedbackRequest", () => [{
        no: 1,
        name: "comment_id",
        kind: "scalar",
        T: 3
      }, {
        no: 2,
        name: "reaction",
        kind: "enum",
        T: S.getEnumType(squ)
      }, {
        no: 3,
        name: "feedback",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), gqu = S.makeMessageType("aiserver.v1.AddBugbotFeedbackResponse", () => [{
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
      }]), fqu = S.makeMessageType("aiserver.v1.GetBugBotRunEtaRequest", () => [{
        no: 1,
        name: "repository_owner",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "repository_name",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "pr_number",
        kind: "scalar",
        T: 5
      }]), vqu = S.makeMessageType("aiserver.v1.GetBugBotRunEtaResponse", () => [{
        no: 1,
        name: "status",
        kind: "enum",
        T: S.getEnumType(oqu)
      }, {
        no: 2,
        name: "estimated_completion_time_ms",
        kind: "scalar",
        T: 3,
        opt: !0
      }]);
    }
  }),
  Qno,
  _qu,
  bqu,
  yqu,
  Squ,
  kqu,
  wqu