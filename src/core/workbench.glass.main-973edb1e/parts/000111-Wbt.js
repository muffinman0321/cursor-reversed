Wbt = L({
    "background_shell_exec_pb.js"() {
      "use strict";

      E(), hr(), Mte(), Ctt(), r6e(), bAd = x.makeMessageType("agent.v1.BackgroundShellSpawnArgs", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "parsing_result",
        kind: "message",
        T: uBt
      }, {
        no: 5,
        name: "sandbox_policy",
        kind: "message",
        T: Wke,
        opt: !0
      }, {
        no: 6,
        name: "enable_write_shell_stdin_tool",
        kind: "scalar",
        T: 8
      }, {
        no: 7,
        name: "description",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "classifier_result",
        kind: "message",
        T: sri,
        opt: !0
      }, {
        no: 9,
        name: "output_notification",
        kind: "message",
        T: D9o,
        opt: !0
      }, {
        no: 10,
        name: "smart_mode_approval",
        kind: "message",
        T: Zfn,
        opt: !0
      }, {
        no: 11,
        name: "hook_approval_requirement",
        kind: "message",
        T: L9o,
        opt: !0
      }, {
        no: 12,
        name: "skip_approval",
        kind: "scalar",
        T: 8
      }, {
        no: 13,
        name: "conversation_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 14,
        name: "admin_command_denylist",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 15,
        name: "request_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 16,
        name: "suppress_stdin_logging",
        kind: "scalar",
        T: 8
      }, {
        no: 17,
        name: "secret_scope_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), j9o = x.makeMessageType("agent.v1.BackgroundShellSpawnResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: yAd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: SAd,
        oneof: "result"
      }, {
        no: 3,
        name: "rejected",
        kind: "message",
        T: dBt,
        oneof: "result"
      }, {
        no: 4,
        name: "permission_denied",
        kind: "message",
        T: Uwr,
        oneof: "result"
      }, {
        no: 5,
        name: "sandbox_unsupported",
        kind: "message",
        T: B9o,
        oneof: "result"
      }]), yAd = x.makeMessageType("agent.v1.BackgroundShellSpawnSuccess", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 4,
        name: "pid",
        kind: "scalar",
        T: 13,
        opt: !0
      }]), SAd = x.makeMessageType("agent.v1.BackgroundShellSpawnError", () => [{
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9
      }]), Ett = x.makeMessageType("agent.v1.WriteShellStdinArgs", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "chars",
        kind: "scalar",
        T: 9
      }]), hBt = x.makeMessageType("agent.v1.WriteShellStdinResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: kAd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: wAd,
        oneof: "result"
      }]), kAd = x.makeMessageType("agent.v1.WriteShellStdinSuccess", () => [{
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
      }, {
        no: 2,
        name: "terminal_file_length_before_input_written",
        kind: "scalar",
        T: 13
      }]), wAd = x.makeMessageType("agent.v1.WriteShellStdinError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  ari,
  CAd,
  Gbt,
  egn,
  TAd,
  EAd,
  IAd,
  xAd,
  pBt = L({
    "record_screen_exec_pb.js"() {
      "use strict";

      E(), hr(), ari = x.makeEnum("agent.v1.RecordingMode", [{
        no: 0,
        name: "RECORDING_MODE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "RECORDING_MODE_START_RECORDING",
        localName: "START_RECORDING"
      }, {
        no: 2,
        name: "RECORDING_MODE_SAVE_RECORDING",
        localName: "SAVE_RECORDING"
      }, {
        no: 3,
        name: "RECORDING_MODE_DISCARD_RECORDING",
        localName: "DISCARD_RECORDING"
      }]), CAd = x.makeEnum("agent.v1.RequestedFilePathRejectedReason", [{
        no: 0,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "REQUESTED_FILE_PATH_REJECTED_REASON_SLASHES_NOT_ALLOWED",
        localName: "SLASHES_NOT_ALLOWED"
      }]), Gbt = x.makeMessageType("agent.v1.RecordScreenArgs", () => [{
        no: 1,
        name: "mode",
        kind: "enum",
        T: x.getEnumType(ari)
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "save_as_filename",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), egn = x.makeMessageType("agent.v1.RecordScreenResult", () => [{
        no: 1,
        name: "start_success",
        kind: "message",
        T: TAd,
        oneof: "result"
      }, {
        no: 2,
        name: "save_success",
        kind: "message",
        T: EAd,
        oneof: "result"
      }, {
        no: 3,
        name: "discard_success",
        kind: "message",
        T: IAd,
        oneof: "result"
      }, {
        no: 4,
        name: "failure",
        kind: "message",
        T: xAd,
        oneof: "result"
      }]), TAd = x.makeMessageType("agent.v1.RecordScreenStartSuccess", () => [{
        no: 1,
        name: "was_prior_recording_cancelled",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "was_save_as_filename_ignored",
        kind: "scalar",
        T: 8
      }]), EAd = x.makeMessageType("agent.v1.RecordScreenSaveSuccess", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "recording_duration_ms",
        kind: "scalar",
        T: 3
      }, {
        no: 3,
        name: "requested_file_path_rejected_reason",
        kind: "enum",
        T: x.getEnumType(CAd),
        opt: !0
      }]), IAd = x.makeMessageType("agent.v1.RecordScreenDiscardSuccess", []), xAd = x.makeMessageType("agent.v1.RecordScreenFailure", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]);
    }
  }),
  $9o,
  H9o,
  lri,
  AAd,
  W9o,
  RAd,
  PAd,
  cri = L({
    "apply_agent_diff_tool_pb.js"() {
      "use strict";

      E(), hr(), $9o = x.makeMessageType("agent.v1.ApplyAgentDiffToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: H9o
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: lri
      }]), H9o = x.makeMessageType("agent.v1.ApplyAgentDiffArgs", () => [{
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
      }]), lri = x.makeMessageType("agent.v1.ApplyAgentDiffResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: AAd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: PAd,
        oneof: "result"
      }]), AAd = x.makeMessageType("agent.v1.ApplyAgentDiffSuccess", () => [{
        no: 1,
        name: "applied_changes",
        kind: "message",
        T: W9o,
        repeated: !0
      }]), W9o = x.makeMessageType("agent.v1.AppliedAgentChange", () => [{
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "change_type",
        kind: "enum",
        T: x.getEnumType(RAd)
      }, {
        no: 3,
        name: "before_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "after_content",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "error",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "message_for_model",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), RAd = x.makeEnum("agent.v1.AppliedAgentChange.ChangeType", [{
        no: 0,
        name: "CHANGE_TYPE_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CHANGE_TYPE_CREATED",
        localName: "CREATED"
      }, {
        no: 2,
        name: "CHANGE_TYPE_MODIFIED",
        localName: "MODIFIED"
      }, {
        no: 3,
        name: "CHANGE_TYPE_DELETED",
        localName: "DELETED"
      }]), PAd = x.makeMessageType("agent.v1.ApplyAgentDiffError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "applied_changes",
        kind: "message",
        T: W9o,
        repeated: !0
      }]);
    }
  }),
  tgn,
  Itt,
  G9o,
  MAd,
  q9o,
  DAd,
  jwr,
  z9o,
  V9o,
  qbt = L({
    "generate_image_tool_pb.js"() {
      "use strict";

      E(), hr(), tgn = x.makeMessageType("agent.v1.GenerateImageArgs", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file_path",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "reference_image_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 6,
        name: "aspect_ratio",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), Itt = x.makeMessageType("agent.v1.GenerateImageResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: G9o,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: MAd,
        oneof: "result"
      }]), G9o = x.makeMessageType("agent.v1.GenerateImageSuccess", () => [{
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "image_data",
        kind: "scalar",
        T: 9
      }]), MAd = x.makeMessageType("agent.v1.GenerateImageError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), q9o = x.makeMessageType("agent.v1.GenerateImageToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: tgn
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: Itt
      }]), DAd = x.makeMessageType("agent.v1.GenerateImageRequestQuery", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: tgn
      }, {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
      }]), jwr = x.makeMessageType("agent.v1.GenerateImageRequestResponse", () => [{
        no: 1,
        name: "approved",
        kind: "message",
        T: z9o,
        oneof: "result"
      }, {
        no: 2,
        name: "rejected",
        kind: "message",
        T: V9o,
        oneof: "result"
      }]), z9o = x.makeMessageType("agent.v1.GenerateImageRequestResponse.Approved", () => [{
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Approved"
      }), V9o = x.makeMessageType("agent.v1.GenerateImageRequestResponse.Rejected", () => [{
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
      }], {
        localName: "GenerateImageRequestResponse_Rejected"
      });
    }
  }),
  K9o,
  $wr,
  NAd,
  LAd,
  OAd,
  Y9o = L({
    "ai_attribution_tool_pb.js"() {
      "use strict";

      E(), hr(), r6e(), K9o = x.makeMessageType("agent.v1.AiAttributionArgs", () => [{
        no: 5,
        name: "file_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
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
        no: 6,
        name: "commit_hashes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }, {
        no: 7,
        name: "output_mode",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "max_commits",
        kind: "scalar",
        T: 5,
        opt: !0
      }, {
        no: 10,
        name: "include_line_ranges",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), $wr = x.makeMessageType("agent.v1.AiAttributionResult", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: NAd,
        oneof: "result"
      }, {
        no: 2,
        name: "error",
        kind: "message",
        T: LAd,
        oneof: "result"
      }]), NAd = x.makeMessageType("agent.v1.AiAttributionSuccess", () => [{
        no: 1,
        name: "attribution_text",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "output_location",
        kind: "message",
        T: Hbt,
        opt: !0
      }]), LAd = x.makeMessageType("agent.v1.AiAttributionError", () => [{
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
      }]), OAd = x.makeMessageType("agent.v1.AiAttributionToolCall", () => [{
        no: 1,
        name: "args",
        kind: "message",
        T: K9o
      }, {
        no: 2,
        name: "result",
        kind: "message",
        T: $wr
      }]);
    }
  }),
  FAd,
  BAd,
  UAd,
  jAd,
  X9o,
  $Ad,
  HAd,
  WAd,
  GAd,
  qAd,
  zAd,
  Hwr,
  VAd,
  KAd,
  YAd,
  XAd,
  QAd,
  Wwr,
  ZAd,
  JAd,
  eRd,
  Q9o,
  tRd,
  nRd,
  iRd,
  Gwr,
  rRd,
  sRd,
  oRd,
  qwr,
  aRd,
  Z9o,
  J9o,
  eBo,
  tBo,
  lRd,
  cRd,
  uRd,
  dRd,
  hRd,
  zwr,
  pRd,
  uri,
  mRd,
  fRd = L({
    "symbolic_context_pb.js"() {
      "use strict";

      E(), hr(), qu(), FAd = x.makeMessageType("aiserver.v1.CreateExperimentalIndexRequest", () => [{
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
      }]), BAd = x.makeMessageType("aiserver.v1.CreateExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), UAd = x.makeMessageType("aiserver.v1.ListExperimentalIndexFilesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), jAd = x.makeMessageType("aiserver.v1.ListExperimentalIndexFilesResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "files",
        kind: "message",
        T: Z9o,
        repeated: !0
      }]), X9o = x.makeMessageType("aiserver.v1.ListenExperimentalIndexRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), $Ad = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "ready",
        kind: "message",
        T: HAd,
        oneof: "item"
      }, {
        no: 3,
        name: "register",
        kind: "message",
        T: WAd,
        oneof: "item"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: GAd,
        oneof: "item"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: qAd,
        oneof: "item"
      }, {
        no: 6,
        name: "error",
        kind: "message",
        T: zAd,
        oneof: "item"
      }]), HAd = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ReadyItem", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: X9o
      }], {
        localName: "ListenExperimentalIndexResponse_ReadyItem"
      }), WAd = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.RegisterItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: VAd
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Hwr
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_RegisterItem"
      }), GAd = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ChooseItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: eRd
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Wwr
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ChooseItem"
      }), qAd = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.SummarizeItem", () => [{
        no: 1,
        name: "response",
        kind: "message",
        T: rRd
      }, {
        no: 2,
        name: "request",
        kind: "message",
        T: Gwr
      }, {
        no: 3,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_SummarizeItem"
      }), zAd = x.makeMessageType("aiserver.v1.ListenExperimentalIndexResponse.ErrorItem", () => [{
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
        T: Hwr,
        oneof: "request"
      }, {
        no: 4,
        name: "choose",
        kind: "message",
        T: Wwr,
        oneof: "request"
      }, {
        no: 5,
        name: "summarize",
        kind: "message",
        T: Gwr,
        oneof: "request"
      }, {
        no: 6,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }], {
        localName: "ListenExperimentalIndexResponse_ErrorItem"
      }), Hwr = x.makeMessageType("aiserver.v1.RegisterFileToIndexRequest", () => [{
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
        T: eBo
      }, {
        no: 4,
        name: "content",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), VAd = x.makeMessageType("aiserver.v1.RegisterFileToIndexResponse", () => [{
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
        T: tBo,
        repeated: !0
      }, {
        no: 4,
        name: "file_data",
        kind: "message",
        T: Z9o
      }]), KAd = x.makeMessageType("aiserver.v1.SetupIndexDependenciesRequest", () => [{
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
        T: lRd,
        repeated: !0
      }]), YAd = x.makeMessageType("aiserver.v1.SetupIndexDependenciesResponse", []), XAd = x.makeMessageType("aiserver.v1.ComputeIndexTopoSortRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }]), QAd = x.makeMessageType("aiserver.v1.ComputeIndexTopoSortResponse", []), Wwr = x.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest", () => [{
        no: 1,
        name: "index_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "file",
        kind: "message",
        T: ZAd,
        oneof: "request"
      }, {
        no: 3,
        name: "node",
        kind: "message",
        T: JAd,
        oneof: "request"
      }, {
        no: 4,
        name: "recompute",
        kind: "scalar",
        T: 8
      }]), ZAd = x.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.FileRequest", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_FileRequest"
      }), JAd = x.makeMessageType("aiserver.v1.ChooseCodeReferencesRequest.NodeRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }], {
        localName: "ChooseCodeReferencesRequest_NodeRequest"
      }), eRd = x.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse", () => [{
        no: 1,
        name: "file",
        kind: "message",
        T: tRd,
        oneof: "response"
      }, {
        no: 2,
        name: "node",
        kind: "message",
        T: Q9o,
        oneof: "response"
      }]), Q9o = x.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.NodeResponse", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "actions",
        kind: "message",
        T: uri,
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
      }), tRd = x.makeMessageType("aiserver.v1.ChooseCodeReferencesResponse.FileResponse", () => [{
        no: 1,
        name: "file_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "node_responses",
        kind: "message",
        T: Q9o,
        repeated: !0
      }], {
        localName: "ChooseCodeReferencesResponse_FileResponse"
      }), nRd = x.makeMessageType("aiserver.v1.RegisterCodeReferencesRequest", () => [{
        no: 1,
        name: "node_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: dRd,
        repeated: !0
      }]), iRd = x.makeMessageType("aiserver.v1.RegisterCodeReferencesResponse", () => [{
        no: 1,
        name: "dependencies",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), Gwr = x.makeMessageType("aiserver.v1.SummarizeWithReferencesRequest", () => [{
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
      }]), rRd = x.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse", () => [{
        no: 1,
        name: "success",
        kind: "message",
        T: sRd,
        oneof: "response"
      }, {
        no: 2,
        name: "dependency",
        kind: "message",
        T: oRd,
        oneof: "response"
      }, {
        no: 3,
        name: "node_id",
        kind: "scalar",
        T: 9
      }]), sRd = x.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Success", () => [{
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
      }], {
        localName: "SummarizeWithReferencesResponse_Success"
      }), oRd = x.makeMessageType("aiserver.v1.SummarizeWithReferencesResponse.Dependency", () => [{
        no: 2,
        name: "nodes",
        kind: "scalar",
        T: 9,
        repeated: !0
      }], {
        localName: "SummarizeWithReferencesResponse_Dependency"
      }), qwr = x.makeMessageType("aiserver.v1.RequestReceivedResponse", () => [{
        no: 1,
        name: "req_uuid",
        kind: "scalar",
        T: 9
      }]), aRd = x.makeMessageType("aiserver.v1.ReflectionData", () => [{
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
      }]), Z9o = x.makeMessageType("aiserver.v1.IndexFileData", () => [{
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
        T: J9o,
        repeated: !0
      }]), J9o = x.makeMessageType("aiserver.v1.IndexFileData.NodeData", () => [{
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
      }), eBo = x.makeMessageType("aiserver.v1.SerializedContextNode", () => [{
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
        T: eBo,
        repeated: !0
      }, {
        no: 5,
        name: "node_snippets",
        kind: "message",
        T: zwr
      }]), tBo = x.makeMessageType("aiserver.v1.URIResolutionAttempt", () => [{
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
        T: uri
      }]), lRd = x.makeMessageType("aiserver.v1.URIResolutionResult", () => [{
        no: 1,
        name: "request",
        kind: "message",
        T: tBo
      }, {
        no: 2,
        name: "resolved_paths",
        kind: "scalar",
        T: 9,
        repeated: !0
      }]), cRd = x.makeMessageType("aiserver.v1.ExtractPathsRequest", () => [{
        no: 1,
        name: "file_code_snippets",
        kind: "message",
        T: zwr
      }]), uRd = x.makeMessageType("aiserver.v1.ExtractPathsResponse", () => [{
        no: 1,
        name: "paths",
        kind: "message",
        T: uri,
        repeated: !0
      }]), dRd = x.makeMessageType("aiserver.v1.SymbolActionResults", () => [{
        no: 1,
        name: "action",
        kind: "message",
        T: uri
      }, {
        no: 2,
        name: "references",
        kind: "message",
        T: hRd,
        repeated: !0
      }]), hRd = x.makeMessageType("aiserver.v1.SymbolActionResultReference", () => [{
        no: 1,
        name: "range",
        kind: "message",
        T: C8
      }, {
        no: 2,
        name: "reference",
        kind: "message",
        T: zwr
      }]), zwr = x.makeMessageType("aiserver.v1.FileCodeSnippets", () => [{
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
        T: pRd,
        repeated: !0
      }]), pRd = x.makeMessageType("aiserver.v1.CodeSnippet", () => [{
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
      }]), uri = x.makeMessageType("aiserver.v1.CodeSymbolWithAction", () => [{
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
        T: x.getEnumType(mRd)
      }, {
        no: 6,
        name: "symbol",
        kind: "scalar",
        T: 9
      }]), mRd = x.makeEnum("aiserver.v1.CodeSymbolWithAction.CodeSymbolAction", [{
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
  gRd,
  nBo,
  iBo,
  vRd,
  _Rd,
  bRd,
  yRd,
  SRd,
  kRd,
  wRd,
  CRd,
  OAe,
  TRd,
  ERd,
  IRd,
  rBo,
  xRd,
  ARd,
  RRd,
  PRd,
  MRd,
  DRd,
  NRd,
  LRd,
  ORd,
  FRd,
  BRd,
  URd,
  jRd,
  sBo,
  $Rd,
  HRd,
  oBo,
  WRd,
  GRd,
  qRd,
  zRd,
  VRd,
  KRd,
  YRd,
  aBo,
  lBo,
  XRd,
  QRd,
  ZRd,
  JRd,
  e2d,
  t2d,
  n2d,
  i2d,
  r2d,
  s2d,
  o2d,
  a2d,
  cBo,
  l2d,
  c2d,
  uBo,
  ngn,
  Z9,
  u2d,
  dBo,
  hBo,
  pBo,
  d2d,
  mBo,
  h2d,
  Nx,
  p2d,
  m2d,
  f2d,
  g2d,
  v2d,
  _2d,
  b2d,
  y2d,
  S2d,
  k2d,
  w2d,
  C2d,
  T2d,
  E2d,
  I2d,
  x2d,
  A2d,
  R2d,
  P2d,
  M2d,
  D2d,
  N2d,
  L2d,
  O2d,
  F2d,
  B2d,
  U2d,
  j2d,
  $2d,
  H2d,
  W2d,
  G2d