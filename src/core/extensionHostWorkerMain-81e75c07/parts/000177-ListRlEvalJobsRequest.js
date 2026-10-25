ListRlEvalJobsRequest = proto3.makeMessageType("aiserver.v1.ListRlEvalJobsRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RlEvalJobDbStatus),
    opt: !0
  }, {
    no: 4,
    name: "experiment_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "config_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListRlEvalJobsResponse = proto3.makeMessageType("aiserver.v1.ListRlEvalJobsResponse", () => [{
    no: 1,
    name: "jobs",
    kind: "message",
    T: RlEvalJobRecord,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateRlEvalJobRequest = proto3.makeMessageType("aiserver.v1.UpdateRlEvalJobRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RlEvalJobDbStatus),
    opt: !0
  }, {
    no: 3,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "experiment_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 8,
    name: "buildkite_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "buildkite_build_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 10,
    name: "buildkite_build_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateRlEvalJobResponse = proto3.makeMessageType("aiserver.v1.UpdateRlEvalJobResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  UpsertRlEvalJobStepRequest = proto3.makeMessageType("aiserver.v1.UpsertRlEvalJobStepRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "step",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RlEvalStepDbStatus),
    opt: !0
  }, {
    no: 9,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 10,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 11,
    name: "status_started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UpsertRlEvalJobStepResponse = proto3.makeMessageType("aiserver.v1.UpsertRlEvalJobStepResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "step_id",
    kind: "scalar",
    T: 9
  }]),
  SetEvalRunRlEvalJobStepRequest = proto3.makeMessageType("aiserver.v1.SetEvalRunRlEvalJobStepRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "rl_eval_job_step_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "request_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "job_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "step",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  SetEvalRunRlEvalJobStepResponse = proto3.makeMessageType("aiserver.v1.SetEvalRunRlEvalJobStepResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  UpdateRlEvalStepDatasetEvalRequest = proto3.makeMessageType("aiserver.v1.UpdateRlEvalStepDatasetEvalRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "step",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(RlEvalStepDbStatus),
    opt: !0
  }, {
    no: 4,
    name: "progress_completed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 5,
    name: "progress_failed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "progress_total",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "metrics",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 8,
    name: "completed_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UpdateRlEvalStepDatasetEvalResponse = proto3.makeMessageType("aiserver.v1.UpdateRlEvalStepDatasetEvalResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  RequestRlEvalStepKillRequest = proto3.makeMessageType("aiserver.v1.RequestRlEvalStepKillRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "step",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "requested_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RequestRlEvalStepKillResponse = proto3.makeMessageType("aiserver.v1.RequestRlEvalStepKillResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  GetRlEvalStepKillSignalsRequest = proto3.makeMessageType("aiserver.v1.GetRlEvalStepKillSignalsRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }]),
  GetRlEvalStepKillSignalsResponse = proto3.makeMessageType("aiserver.v1.GetRlEvalStepKillSignalsResponse", () => [{
    no: 1,
    name: "steps",
    kind: "scalar",
    T: 5,
    repeated: !0
  }]),
  DataOpsJobStepRecord = proto3.makeMessageType("aiserver.v1.DataOpsJobStepRecord", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "phase",
    kind: "enum",
    T: proto3.getEnumType(DataOpsPhase)
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DataOpsStepDbStatus)
  }, {
    no: 4,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  DataOpsJobRecord = proto3.makeMessageType("aiserver.v1.DataOpsJobRecord", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DataOpsJobDbStatus)
  }, {
    no: 3,
    name: "training_set",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "dataset_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "input_s3_uri",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "params_snapshot",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 7,
    name: "everysphere_branch",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "everysphere_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "buildkite_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "buildkite_build_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 11,
    name: "buildkite_build_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "finalized_train_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "finalized_eval_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "manifest_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "stats_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "config_block_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 18,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 20,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 21,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 22,
    name: "tags",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 23,
    name: "folder",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 24,
    name: "steps",
    kind: "message",
    T: DataOpsJobStepRecord,
    repeated: !0
  }]),
  UpdateDataOpsJobRequest = proto3.makeMessageType("aiserver.v1.UpdateDataOpsJobRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DataOpsJobDbStatus),
    opt: !0
  }, {
    no: 3,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 4,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "buildkite_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "buildkite_build_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "buildkite_build_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "finalized_train_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "finalized_eval_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "manifest_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "stats_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "config_block_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "rollouts_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "rewards_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "datacheck_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateDataOpsJobResponse = proto3.makeMessageType("aiserver.v1.UpdateDataOpsJobResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  GetDataOpsJobRequest = proto3.makeMessageType("aiserver.v1.GetDataOpsJobRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }]),
  GetDataOpsJobResponse = proto3.makeMessageType("aiserver.v1.GetDataOpsJobResponse", () => [{
    no: 1,
    name: "job",
    kind: "message",
    T: DataOpsJobRecord
  }]),
  ListDataOpsJobsRequest = proto3.makeMessageType("aiserver.v1.ListDataOpsJobsRequest", () => [{
    no: 1,
    name: "limit",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DataOpsJobDbStatus),
    opt: !0
  }, {
    no: 4,
    name: "training_set",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "include_hidden",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ListDataOpsJobsResponse = proto3.makeMessageType("aiserver.v1.ListDataOpsJobsResponse", () => [{
    no: 1,
    name: "jobs",
    kind: "message",
    T: DataOpsJobRecord,
    repeated: !0
  }, {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpsertDataOpsJobStepRequest = proto3.makeMessageType("aiserver.v1.UpsertDataOpsJobStepRequest", () => [{
    no: 1,
    name: "job_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "phase",
    kind: "enum",
    T: proto3.getEnumType(DataOpsPhase)
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DataOpsStepDbStatus),
    opt: !0
  }, {
    no: 4,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 7,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UpsertDataOpsJobStepResponse = proto3.makeMessageType("aiserver.v1.UpsertDataOpsJobStepResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "step_id",
    kind: "scalar",
    T: 9
  }]),
  CreateDatagenRLPipelineRunRequest = proto3.makeMessageType("aiserver.v1.CreateDatagenRLPipelineRunRequest", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DatagenRLPipelineRunDbStatus),
    opt: !0
  }, {
    no: 2,
    name: "config_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "config_path",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "mode",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "description",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 6,
    name: "output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "config_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "stats_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "artifacts",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 10,
    name: "params_snapshot",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 11,
    name: "everysphere_branch",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "everysphere_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "git_dirty",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 14,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "buildkite_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "buildkite_build_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 18,
    name: "buildkite_build_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 19,
    name: "parent_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 20,
    name: "fork_from_stage",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 21,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 22,
    name: "status_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 23,
    name: "params",
    kind: "message",
    T: RunParamKV,
    repeated: !0
  }, {
    no: 24,
    name: "tags",
    kind: "message",
    T: RunTagKV,
    repeated: !0
  }]),
  CreateDatagenRLPipelineRunResponse = proto3.makeMessageType("aiserver.v1.CreateDatagenRLPipelineRunResponse", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }]),
  UpdateDatagenRLPipelineRunRequest = proto3.makeMessageType("aiserver.v1.UpdateDatagenRLPipelineRunRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DatagenRLPipelineRunDbStatus),
    opt: !0
  }, {
    no: 3,
    name: "status_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 5,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 6,
    name: "output_path",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "config_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 8,
    name: "stats_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "artifacts",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 10,
    name: "params_snapshot",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 11,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "buildkite_build_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "buildkite_build_number",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 15,
    name: "buildkite_build_url",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 16,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  UpdateDatagenRLPipelineRunResponse = proto3.makeMessageType("aiserver.v1.UpdateDatagenRLPipelineRunResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }]),
  DatagenRLPipelineRunHeartbeatRequest = proto3.makeMessageType("aiserver.v1.DatagenRLPipelineRunHeartbeatRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }]),
  DatagenRLPipelineRunHeartbeatResponse = proto3.makeMessageType("aiserver.v1.DatagenRLPipelineRunHeartbeatResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "kill_requested",
    kind: "scalar",
    T: 8
  }]),
  UpsertDatagenRLPipelineRunStageRequest = proto3.makeMessageType("aiserver.v1.UpsertDatagenRLPipelineRunStageRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "stage",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "stage_index",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 4,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(DatagenRLPipelineStageDbStatus),
    opt: !0
  }, {
    no: 5,
    name: "progress_completed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "progress_failed",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 7,
    name: "progress_total",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 8,
    name: "artifact_s3_uri",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "artifacts",
    kind: "message",
    T: Struct,
    opt: !0
  }, {
    no: 10,
    name: "message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "error_message",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "started_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }, {
    no: 13,
    name: "finished_at",
    kind: "message",
    T: Timestamp,
    opt: !0
  }]),
  UpsertDatagenRLPipelineRunStageResponse = proto3.makeMessageType("aiserver.v1.UpsertDatagenRLPipelineRunStageResponse", () => [{
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "stage_id",
    kind: "scalar",
    T: 9
  }]),
  ClaimDatagenRLPipelineRunRequest = proto3.makeMessageType("aiserver.v1.ClaimDatagenRLPipelineRunRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ray_job_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "ray_job_namespace",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ClaimDatagenRLPipelineRunResponse = proto3.makeMessageType("aiserver.v1.ClaimDatagenRLPipelineRunResponse", () => [{
    no: 1,
    name: "claimed",
    kind: "scalar",
    T: 8
  }, {
    no: 2,
    name: "reject_reason",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reject_message",
    kind: "scalar",
    T: 9
  }]),
  EvalTrackingService = {
    typeName: "aiserver.v1.EvalTrackingService",
    methods: {
      createEval: {
        name: "CreateEval",
        I: CreateEvalRequest,
        O: CreateEvalResponse,
        kind: MethodKind.Unary
      },
      getEvalByName: {
        name: "GetEvalByName",
        I: GetEvalByNameRequest,
        O: GetEvalByNameResponse,
        kind: MethodKind.Unary
      },
      getRun: {
        name: "GetRun",
        I: GetRunRequest,
        O: GetRunResponse,
        kind: MethodKind.Unary
      },
      createRun: {
        name: "CreateRun",
        I: CreateRunRequest,
        O: CreateRunResponse,
        kind: MethodKind.Unary
      },
      updateRunStatus: {
        name: "UpdateRunStatus",
        I: UpdateRunStatusRequest,
        O: UpdateRunStatusResponse,
        kind: MethodKind.Unary
      },
      setRunSummary: {
        name: "SetRunSummary",
        I: SetRunSummaryRequest,
        O: SetRunSummaryResponse,
        kind: MethodKind.Unary
      },
      logRunMetrics: {
        name: "LogRunMetrics",
        I: LogRunMetricsRequest,
        O: LogRunMetricsResponse,
        kind: MethodKind.Unary
      },
      setRunParams: {
        name: "SetRunParams",
        I: SetRunParamsRequest,
        O: SetRunParamsResponse,
        kind: MethodKind.Unary
      },
      setRunTags: {
        name: "SetRunTags",
        I: SetRunTagsRequest,
        O: SetRunTagsResponse,
        kind: MethodKind.Unary
      },
      upsertRunRolloutStatus: {
        name: "UpsertRunRolloutStatus",
        I: UpsertRunRolloutStatusRequest,
        O: UpsertRunRolloutStatusResponse,
        kind: MethodKind.Unary
      },
      touchRolloutThrottle: {
        name: "TouchRolloutThrottle",
        I: TouchRolloutThrottleRequest,
        O: TouchRolloutThrottleResponse,
        kind: MethodKind.Unary
      },
      getLastRolloutRequestId: {
        name: "GetLastRolloutRequestId",
        I: GetLastRolloutRequestIdRequest,
        O: GetLastRolloutRequestIdResponse,
        kind: MethodKind.Unary
      },
      heartbeat: {
        name: "Heartbeat",
        I: HeartbeatRequest,
        O: HeartbeatResponse,
        kind: MethodKind.Unary
      },
      requestKill: {
        name: "RequestKill",
        I: RequestKillRequest,
        O: RequestKillResponse,
        kind: MethodKind.Unary
      },
      setRayJobName: {
        name: "SetRayJobName",
        I: SetRayJobNameRequest,
        O: SetRayJobNameResponse,
        kind: MethodKind.Unary
      },
      getRunKillStatus: {
        name: "GetRunKillStatus",
        I: GetRunKillStatusRequest,
        O: GetRunKillStatusResponse,
        kind: MethodKind.Unary
      },
      createEvalCronJob: {
        name: "CreateEvalCronJob",
        I: CreateEvalCronJobRequest,
        O: CreateEvalCronJobResponse,
        kind: MethodKind.Unary
      },
      getEvalCronJobByName: {
        name: "GetEvalCronJobByName",
        I: GetEvalCronJobByNameRequest,
        O: GetEvalCronJobByNameResponse,
        kind: MethodKind.Unary
      },
      listEvalCronJobs: {
        name: "ListEvalCronJobs",
        I: ListEvalCronJobsRequest,
        O: ListEvalCronJobsResponse,
        kind: MethodKind.Unary
      },
      deleteEvalCronJobByName: {
        name: "DeleteEvalCronJobByName",
        I: DeleteEvalCronJobByNameRequest,
        O: DeleteEvalCronJobByNameResponse,
        kind: MethodKind.Unary
      },
      createRlEvalJob: {
        name: "CreateRlEvalJob",
        I: CreateRlEvalJobRequest,
        O: CreateRlEvalJobResponse,
        kind: MethodKind.Unary
      },
      getRlEvalJob: {
        name: "GetRlEvalJob",
        I: GetRlEvalJobRequest,
        O: GetRlEvalJobResponse,
        kind: MethodKind.Unary
      },
      listRlEvalJobs: {
        name: "ListRlEvalJobs",
        I: ListRlEvalJobsRequest,
        O: ListRlEvalJobsResponse,
        kind: MethodKind.Unary
      },
      updateRlEvalJob: {
        name: "UpdateRlEvalJob",
        I: UpdateRlEvalJobRequest,
        O: UpdateRlEvalJobResponse,
        kind: MethodKind.Unary
      },
      upsertRlEvalJobStep: {
        name: "UpsertRlEvalJobStep",
        I: UpsertRlEvalJobStepRequest,
        O: UpsertRlEvalJobStepResponse,
        kind: MethodKind.Unary
      },
      setEvalRunRlEvalJobStep: {
        name: "SetEvalRunRlEvalJobStep",
        I: SetEvalRunRlEvalJobStepRequest,
        O: SetEvalRunRlEvalJobStepResponse,
        kind: MethodKind.Unary
      },
      updateRlEvalStepDatasetEval: {
        name: "UpdateRlEvalStepDatasetEval",
        I: UpdateRlEvalStepDatasetEvalRequest,
        O: UpdateRlEvalStepDatasetEvalResponse,
        kind: MethodKind.Unary
      },
      requestRlEvalStepKill: {
        name: "RequestRlEvalStepKill",
        I: RequestRlEvalStepKillRequest,
        O: RequestRlEvalStepKillResponse,
        kind: MethodKind.Unary
      },
      getRlEvalStepKillSignals: {
        name: "GetRlEvalStepKillSignals",
        I: GetRlEvalStepKillSignalsRequest,
        O: GetRlEvalStepKillSignalsResponse,
        kind: MethodKind.Unary
      },
      updateDataOpsJob: {
        name: "UpdateDataOpsJob",
        I: UpdateDataOpsJobRequest,
        O: UpdateDataOpsJobResponse,
        kind: MethodKind.Unary
      },
      getDataOpsJob: {
        name: "GetDataOpsJob",
        I: GetDataOpsJobRequest,
        O: GetDataOpsJobResponse,
        kind: MethodKind.Unary
      },
      listDataOpsJobs: {
        name: "ListDataOpsJobs",
        I: ListDataOpsJobsRequest,
        O: ListDataOpsJobsResponse,
        kind: MethodKind.Unary
      },
      upsertDataOpsJobStep: {
        name: "UpsertDataOpsJobStep",
        I: UpsertDataOpsJobStepRequest,
        O: UpsertDataOpsJobStepResponse,
        kind: MethodKind.Unary
      },
      createDatagenRLPipelineRun: {
        name: "CreateDatagenRLPipelineRun",
        I: CreateDatagenRLPipelineRunRequest,
        O: CreateDatagenRLPipelineRunResponse,
        kind: MethodKind.Unary
      },
      updateDatagenRLPipelineRun: {
        name: "UpdateDatagenRLPipelineRun",
        I: UpdateDatagenRLPipelineRunRequest,
        O: UpdateDatagenRLPipelineRunResponse,
        kind: MethodKind.Unary
      },
      datagenRLPipelineRunHeartbeat: {
        name: "DatagenRLPipelineRunHeartbeat",
        I: DatagenRLPipelineRunHeartbeatRequest,
        O: DatagenRLPipelineRunHeartbeatResponse,
        kind: MethodKind.Unary
      },
      upsertDatagenRLPipelineRunStage: {
        name: "UpsertDatagenRLPipelineRunStage",
        I: UpsertDatagenRLPipelineRunStageRequest,
        O: UpsertDatagenRLPipelineRunStageResponse,
        kind: MethodKind.Unary
      },
      claimDatagenRLPipelineRun: {
        name: "ClaimDatagenRLPipelineRun",
        I: ClaimDatagenRLPipelineRunRequest,
        O: ClaimDatagenRLPipelineRunResponse,
        kind: MethodKind.Unary
      }
    }
  },
  InitGitGraphRequest = proto3.makeMessageType("aiserver.v1.InitGitGraphRequest", () => [{
    no: 1,
    name: "root_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "search_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "verify_value",
    kind: "scalar",
    T: 9
  }]),
  InitGitGraphResponse = proto3.makeMessageType("aiserver.v1.InitGitGraphResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: GitGraphCreated,
    oneof: "response"
  }, {
    no: 2,
    name: "challenge",
    kind: "message",
    T: InitGitGraphResponse_Challenge,
    oneof: "response"
  }]),
  InitGitGraphResponse_Challenge = proto3.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge", () => [{
    no: 1,
    name: "verify_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 2,
    name: "root_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "visited_commits",
    kind: "message",
    T: InitGitGraphResponse_Challenge_VisitedCommits,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge"
  }),
  InitGitGraphResponse_Challenge_VisitedCommits = proto3.makeMessageType("aiserver.v1.InitGitGraphResponse.Challenge.VisitedCommits", () => [{
    no: 1,
    name: "visited_commits",
    kind: "scalar",
    T: 9,
    repeated: !0
  }], {
    localName: "InitGitGraphResponse_Challenge_VisitedCommits"
  }),
  GitGraphCreated = proto3.makeMessageType("aiserver.v1.GitGraphCreated", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }]),
  InitGitGraphChallengeRequest = proto3.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest", () => [{
    no: 1,
    name: "root_sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "search_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "responses",
    kind: "message",
    T: InitGitGraphChallengeRequest_Response,
    repeated: !0
  }]),
  InitGitGraphChallengeRequest_Response = proto3.makeMessageType("aiserver.v1.InitGitGraphChallengeRequest.Response", () => [{
    no: 1,
    name: "verify_commit",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "verify_value",
    kind: "scalar",
    T: 9
  }], {
    localName: "InitGitGraphChallengeRequest_Response"
  }),
  InitGitGraphChallengeResponse = proto3.makeMessageType("aiserver.v1.InitGitGraphChallengeResponse", () => [{
    no: 1,
    name: "created",
    kind: "message",
    T: GitGraphCreated
  }]),
  GitGraphCommit = proto3.makeMessageType("aiserver.v1.GitGraphCommit", () => [{
    no: 1,
    name: "files",
    kind: "message",
    T: GitGraphCommitFile,
    repeated: !0
  }, {
    no: 2,
    name: "timestamp_ms",
    kind: "scalar",
    T: 1
  }, {
    no: 3,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "parent_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GitGraphCommitFile = proto3.makeMessageType("aiserver.v1.GitGraphCommitFile", () => [{
    no: 1,
    name: "deletions",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "additions",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(GitGraphCommitFile_Status)
  }, {
    no: 5,
    name: "encrypted_from_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "encrypted_to_relative_path",
    kind: "scalar",
    T: 9
  }]),
  GitGraphCommitFile_Status = proto3.makeEnum("aiserver.v1.GitGraphCommitFile.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_ADDED",
    localName: "ADDED"
  }, {
    no: 2,
    name: "STATUS_DELETED",
    localName: "DELETED"
  }, {
    no: 3,
    name: "STATUS_MODIFIED",
    localName: "MODIFIED"
  }, {
    no: 4,
    name: "STATUS_RENAMED",
    localName: "RENAMED"
  }]),
  BatchedUploadCommitsIntoGitGraphRequest = proto3.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: GitGraphCommit,
    repeated: !0
  }]),
  BatchedUploadCommitsIntoGitGraphResponse = proto3.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: BatchedUploadCommitsIntoGitGraphResponse_Result,
    repeated: !0
  }]),
  BatchedUploadCommitsIntoGitGraphResponse_Result = proto3.makeMessageType("aiserver.v1.BatchedUploadCommitsIntoGitGraphResponse.Result", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "success",
    kind: "scalar",
    T: 8
  }, {
    no: 3,
    name: "already_visited",
    kind: "scalar",
    T: 8
  }], {
    localName: "BatchedUploadCommitsIntoGitGraphResponse_Result"
  }),
  GetGitGraphRelatedFilesRequest = proto3.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "encrypted_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "max_num_files",
    kind: "scalar",
    T: 5
  }]),
  GetGitGraphRelatedFilesResponse = proto3.makeMessageType("aiserver.v1.GetGitGraphRelatedFilesResponse", () => [{
    no: 1,
    name: "related_files",
    kind: "message",
    T: GitGraphRelatedFile,
    repeated: !0
  }, {
    no: 2,
    name: "time_taken_ms",
    kind: "scalar",
    T: 2
  }]),
  GitGraphRelatedFile = proto3.makeMessageType("aiserver.v1.GitGraphRelatedFile", () => [{
    no: 1,
    name: "encrypted_relative_path",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "weight",
    kind: "scalar",
    T: 1
  }]),
  MarkPendingCommitsRequest = proto3.makeMessageType("aiserver.v1.MarkPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "commits",
    kind: "message",
    T: MarkPendingCommitsRequest_Commit,
    repeated: !0
  }]),
  MarkPendingCommitsRequest_Commit = proto3.makeMessageType("aiserver.v1.MarkPendingCommitsRequest.Commit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "parent_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 3,
    name: "timestamp_ms",
    kind: "scalar",
    T: 1
  }], {
    localName: "MarkPendingCommitsRequest_Commit"
  }),
  MarkPendingCommitsResponse = proto3.makeMessageType("aiserver.v1.MarkPendingCommitsResponse", () => [{
    no: 1,
    name: "already_visited_shas",
    kind: "scalar",
    T: 9,
    repeated: !0
  }]),
  GetPendingCommitsRequest = proto3.makeMessageType("aiserver.v1.GetPendingCommitsRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "max_num_commits",
    kind: "scalar",
    T: 5
  }]),
  GetPendingCommitsResponse = proto3.makeMessageType("aiserver.v1.GetPendingCommitsResponse", () => [{
    no: 1,
    name: "commits",
    kind: "message",
    T: GetPendingCommitsResponse_Commit,
    repeated: !0
  }, {
    no: 2,
    name: "wait_before_uploading_ms",
    kind: "scalar",
    T: 2
  }]),
  GetPendingCommitsResponse_Commit = proto3.makeMessageType("aiserver.v1.GetPendingCommitsResponse.Commit", () => [{
    no: 1,
    name: "sha",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "visited_neighbor_sha",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "parent_walk_depth",
    kind: "scalar",
    T: 5
  }], {
    localName: "GetPendingCommitsResponse_Commit"
  }),
  DeleteGitGraphRequest = proto3.makeMessageType("aiserver.v1.DeleteGitGraphRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  DeleteGitGraphResponse = proto3.makeMessageType("aiserver.v1.DeleteGitGraphResponse", []),
  GetGitGraphStatusRequest = proto3.makeMessageType("aiserver.v1.GetGitGraphStatusRequest", () => [{
    no: 1,
    name: "workspace_id",
    kind: "scalar",
    T: 9
  }]),
  GetGitGraphStatusResponse = proto3.makeMessageType("aiserver.v1.GetGitGraphStatusResponse", () => [{
    no: 1,
    name: "num_successful_commits",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "num_failed_commits",
    kind: "scalar",
    T: 5
  }]),
  IsGitGraphEnabledRequest = proto3.makeMessageType("aiserver.v1.IsGitGraphEnabledRequest", []),
  IsGitGraphEnabledResponse = proto3.makeMessageType("aiserver.v1.IsGitGraphEnabledResponse", () => [{
    no: 1,
    name: "is_enabled",
    kind: "scalar",
    T: 8
  }]),
  GitGraphService = {
    typeName: "aiserver.v1.GitGraphService",
    methods: {
      initGitGraph: {
        name: "InitGitGraph",
        I: InitGitGraphRequest,
        O: InitGitGraphResponse,
        kind: MethodKind.Unary
      },
      initGitGraphChallenge: {
        name: "InitGitGraphChallenge",
        I: InitGitGraphChallengeRequest,
        O: InitGitGraphChallengeResponse,
        kind: MethodKind.Unary
      },
      batchedUploadCommitsIntoGitGraph: {
        name: "BatchedUploadCommitsIntoGitGraph",
        I: BatchedUploadCommitsIntoGitGraphRequest,
        O: BatchedUploadCommitsIntoGitGraphResponse,
        kind: MethodKind.Unary
      },
      getPendingCommits: {
        name: "GetPendingCommits",
        I: GetPendingCommitsRequest,
        O: GetPendingCommitsResponse,
        kind: MethodKind.Unary
      },
      markPendingCommits: {
        name: "MarkPendingCommits",
        I: MarkPendingCommitsRequest,
        O: MarkPendingCommitsResponse,
        kind: MethodKind.Unary
      },
      getGitGraphRelatedFiles: {
        name: "GetGitGraphRelatedFiles",
        I: GetGitGraphRelatedFilesRequest,
        O: GetGitGraphRelatedFilesResponse,
        kind: MethodKind.Unary
      },
      getGitGraphStatus: {
        name: "GetGitGraphStatus",
        I: GetGitGraphStatusRequest,
        O: GetGitGraphStatusResponse,
        kind: MethodKind.Unary
      },
      deleteGitGraph: {
        name: "DeleteGitGraph",
        I: DeleteGitGraphRequest,
        O: DeleteGitGraphResponse,
        kind: MethodKind.Unary
      },
      isGitGraphEnabled: {
        name: "IsGitGraphEnabled",
        I: IsGitGraphEnabledRequest,
        O: IsGitGraphEnabledResponse,
        kind: MethodKind.Unary
      }
    }
  }