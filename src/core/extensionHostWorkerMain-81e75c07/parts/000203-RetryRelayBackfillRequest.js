RetryRelayBackfillRequest = proto3.makeMessageType("aiserver.v1.RetryRelayBackfillRequest", () => [{
    no: 1,
    name: "backfill_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "dedupe_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "existing_run_policy",
    kind: "enum",
    T: proto3.getEnumType(RelayBackfillExistingRunPolicy)
  }, {
    no: 4,
    name: "failure_policy",
    kind: "enum",
    T: proto3.getEnumType(RelayBackfillFailurePolicy)
  }, {
    no: 5,
    name: "max_concurrency",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 6,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RetryRelayBackfillResponse = proto3.makeMessageType("aiserver.v1.RetryRelayBackfillResponse", () => [{
    no: 1,
    name: "backfill_action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "backfill",
    kind: "message",
    T: RelayBackfillRecord
  }, {
    no: 3,
    name: "temporal_workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "temporal_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RetryRelayPipelineRunRequest = proto3.makeMessageType("aiserver.v1.RetryRelayPipelineRunRequest", () => [{
    no: 1,
    name: "run_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "from_stage_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "code_ref",
    kind: "message",
    T: RelayCodeRef
  }]),
  RetryRelayPipelineRunResponse = proto3.makeMessageType("aiserver.v1.RetryRelayPipelineRunResponse", () => [{
    no: 1,
    name: "run_action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "run",
    kind: "message",
    T: RelayPipelineRunRecord
  }, {
    no: 3,
    name: "temporal_workflow_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "temporal_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 5,
    name: "output_prefix",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RelayEventInput = proto3.makeMessageType("aiserver.v1.RelayEventInput", () => [{
    no: 1,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_key",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "occurred_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 4,
    name: "logical_start",
    kind: "message",
    T: Timestamp
  }, {
    no: 5,
    name: "logical_end",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "payload",
    kind: "message",
    T: Struct
  }]),
  RelayEventRecord = proto3.makeMessageType("aiserver.v1.RelayEventRecord", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_key",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "occurred_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 5,
    name: "logical_start",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "logical_end",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "payload",
    kind: "message",
    T: Struct
  }, {
    no: 8,
    name: "emitted_by",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "request_id",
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
    name: "voided_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 12,
    name: "voided_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 13,
    name: "void_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  EmitRelayEventsRequest = proto3.makeMessageType("aiserver.v1.EmitRelayEventsRequest", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: RelayEventInput,
    repeated: !0
  }]),
  EmitRelayEventResult = proto3.makeMessageType("aiserver.v1.EmitRelayEventResult", () => [{
    no: 1,
    name: "event",
    kind: "message",
    T: RelayEventRecord
  }, {
    no: 2,
    name: "action",
    kind: "scalar",
    T: 9
  }]),
  EmitRelayEventsResponse = proto3.makeMessageType("aiserver.v1.EmitRelayEventsResponse", () => [{
    no: 1,
    name: "results",
    kind: "message",
    T: EmitRelayEventResult,
    repeated: !0
  }]),
  ListRelayEventsRequest = proto3.makeMessageType("aiserver.v1.ListRelayEventsRequest", () => [{
    no: 1,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 3,
    name: "page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListRelayEventsResponse = proto3.makeMessageType("aiserver.v1.ListRelayEventsResponse", () => [{
    no: 1,
    name: "events",
    kind: "message",
    T: RelayEventRecord,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  VoidRelayEventRequest = proto3.makeMessageType("aiserver.v1.VoidRelayEventRequest", () => [{
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "voided_by",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  VoidRelayEventResponse = proto3.makeMessageType("aiserver.v1.VoidRelayEventResponse", () => [{
    no: 1,
    name: "event",
    kind: "message",
    T: RelayEventRecord
  }]),
  RelayUpstreamRequirement = proto3.makeMessageType("aiserver.v1.RelayUpstreamRequirement", () => [{
    no: 1,
    name: "pipeline_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "match",
    kind: "enum",
    T: proto3.getEnumType(RelayUpstreamMatch)
  }]),
  RelaySubscriptionRecord = proto3.makeMessageType("aiserver.v1.RelaySubscriptionRecord", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pipeline_definition_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "pipeline_name",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "pipeline_version",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 7,
    name: "temporal_schedule_id",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "poll_cron",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "timezone",
    kind: "scalar",
    T: 9
  }, {
    no: 10,
    name: "enabled",
    kind: "scalar",
    T: 8
  }, {
    no: 11,
    name: "requires_upstream",
    kind: "message",
    T: RelayUpstreamRequirement,
    repeated: !0
  }, {
    no: 12,
    name: "input_template_json",
    kind: "message",
    T: Struct
  }, {
    no: 13,
    name: "serialization_key_template",
    kind: "scalar",
    T: 9
  }, {
    no: 14,
    name: "on_failure",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionFailurePolicy)
  }, {
    no: 15,
    name: "on_new_upstream_run",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionNewUpstreamPolicy)
  }, {
    no: 16,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 17,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 18,
    name: "updated_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 19,
    name: "last_polled_at",
    kind: "message",
    T: Timestamp
  }]),
  CreateRelaySubscriptionRequest = proto3.makeMessageType("aiserver.v1.CreateRelaySubscriptionRequest", () => [{
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pipeline_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "pipeline_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "source",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "poll_cron",
    kind: "scalar",
    T: 9
  }, {
    no: 6,
    name: "timezone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 7,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 8,
    name: "requires_upstream",
    kind: "message",
    T: RelayUpstreamRequirement,
    repeated: !0
  }, {
    no: 9,
    name: "input_template_json",
    kind: "message",
    T: Struct
  }, {
    no: 10,
    name: "serialization_key_template",
    kind: "scalar",
    T: 9
  }, {
    no: 11,
    name: "on_failure",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionFailurePolicy)
  }, {
    no: 12,
    name: "on_new_upstream_run",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionNewUpstreamPolicy)
  }, {
    no: 13,
    name: "created_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  CreateRelaySubscriptionResponse = proto3.makeMessageType("aiserver.v1.CreateRelaySubscriptionResponse", () => [{
    no: 1,
    name: "subscription_action",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subscription",
    kind: "message",
    T: RelaySubscriptionRecord
  }]),
  GetRelaySubscriptionRequest = proto3.makeMessageType("aiserver.v1.GetRelaySubscriptionRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }]),
  GetRelaySubscriptionResponse = proto3.makeMessageType("aiserver.v1.GetRelaySubscriptionResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: RelaySubscriptionRecord
  }]),
  ListRelaySubscriptionsRequest = proto3.makeMessageType("aiserver.v1.ListRelaySubscriptionsRequest", () => [{
    no: 1,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "pipeline_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  ListRelaySubscriptionsResponse = proto3.makeMessageType("aiserver.v1.ListRelaySubscriptionsResponse", () => [{
    no: 1,
    name: "subscriptions",
    kind: "message",
    T: RelaySubscriptionRecord,
    repeated: !0
  }]),
  UpdateRelaySubscriptionRequest = proto3.makeMessageType("aiserver.v1.UpdateRelaySubscriptionRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "poll_cron",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "timezone",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "enabled",
    kind: "scalar",
    T: 8,
    opt: !0
  }, {
    no: 5,
    name: "input_template_json",
    kind: "message",
    T: Struct
  }, {
    no: 6,
    name: "on_failure",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionFailurePolicy),
    opt: !0
  }, {
    no: 7,
    name: "on_new_upstream_run",
    kind: "enum",
    T: proto3.getEnumType(RelaySubscriptionNewUpstreamPolicy),
    opt: !0
  }, {
    no: 8,
    name: "clear_input_template",
    kind: "scalar",
    T: 8
  }]),
  UpdateRelaySubscriptionResponse = proto3.makeMessageType("aiserver.v1.UpdateRelaySubscriptionResponse", () => [{
    no: 1,
    name: "subscription",
    kind: "message",
    T: RelaySubscriptionRecord
  }]),
  RelayEventDeliveryRecord = proto3.makeMessageType("aiserver.v1.RelayEventDeliveryRecord", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "event_key",
    kind: "scalar",
    T: 9
  }, {
    no: 5,
    name: "logical_start",
    kind: "message",
    T: Timestamp
  }, {
    no: 6,
    name: "logical_end",
    kind: "message",
    T: Timestamp
  }, {
    no: 7,
    name: "upstream_run_key",
    kind: "scalar",
    T: 9
  }, {
    no: 8,
    name: "serialization_key",
    kind: "scalar",
    T: 9
  }, {
    no: 9,
    name: "disposition",
    kind: "enum",
    T: proto3.getEnumType(RelayEventDeliveryDisposition)
  }, {
    no: 10,
    name: "run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 11,
    name: "satisfied_by_run_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 12,
    name: "resolved_at",
    kind: "message",
    T: Timestamp
  }, {
    no: 13,
    name: "resolved_by",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "resolution_reason",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 15,
    name: "created_at",
    kind: "message",
    T: Timestamp
  }]),
  ListRelayEventDeliveriesRequest = proto3.makeMessageType("aiserver.v1.ListRelayEventDeliveriesRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "serialization_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "event_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  ListRelayEventDeliveriesResponse = proto3.makeMessageType("aiserver.v1.ListRelayEventDeliveriesResponse", () => [{
    no: 1,
    name: "deliveries",
    kind: "message",
    T: RelayEventDeliveryRecord,
    repeated: !0
  }]),
  ResolveRelayEventDeliveryRequest = proto3.makeMessageType("aiserver.v1.ResolveRelayEventDeliveryRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "event_id",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "resolved_by",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9
  }]),
  ResolveRelayEventDeliveryResponse = proto3.makeMessageType("aiserver.v1.ResolveRelayEventDeliveryResponse", () => [{
    no: 1,
    name: "deliveries",
    kind: "message",
    T: RelayEventDeliveryRecord,
    repeated: !0
  }]),
  RelayInputTemplateDraftTarget = proto3.makeMessageType("aiserver.v1.RelayInputTemplateDraftTarget", () => [{
    no: 1,
    name: "pipeline_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pipeline_version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "source",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "requires_upstream",
    kind: "message",
    T: RelayUpstreamRequirement,
    repeated: !0
  }, {
    no: 5,
    name: "interval",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  GetRelayTemplateBindingsRequest = proto3.makeMessageType("aiserver.v1.GetRelayTemplateBindingsRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "schedule_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 3,
    name: "draft",
    kind: "message",
    T: RelayInputTemplateDraftTarget,
    oneof: "target"
  }]),
  RelayTemplateBinding = proto3.makeMessageType("aiserver.v1.RelayTemplateBinding", () => [{
    no: 1,
    name: "reference",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "type",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
  }]),
  GetRelayTemplateBindingsResponse = proto3.makeMessageType("aiserver.v1.GetRelayTemplateBindingsResponse", () => [{
    no: 1,
    name: "pipeline_name",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "pipeline_version",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_kind",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "inputs",
    kind: "message",
    T: RelayPipelineInput,
    repeated: !0
  }, {
    no: 5,
    name: "bindings",
    kind: "message",
    T: RelayTemplateBinding,
    repeated: !0
  }]),
  PreviewRelayInputTemplateRequest = proto3.makeMessageType("aiserver.v1.PreviewRelayInputTemplateRequest", () => [{
    no: 1,
    name: "subscription_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 2,
    name: "schedule_id",
    kind: "scalar",
    T: 9,
    oneof: "target"
  }, {
    no: 3,
    name: "draft",
    kind: "message",
    T: RelayInputTemplateDraftTarget,
    oneof: "target"
  }, {
    no: 4,
    name: "input_template_json",
    kind: "message",
    T: Struct
  }, {
    no: 5,
    name: "use_stored_template",
    kind: "scalar",
    T: 8
  }, {
    no: 6,
    name: "event_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  RelayInputFieldIssue = proto3.makeMessageType("aiserver.v1.RelayInputFieldIssue", () => [{
    no: 1,
    name: "field",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 2,
    name: "kind",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "message",
    kind: "scalar",
    T: 9
  }]),
  RelayInputTemplatePreviewStage = proto3.makeMessageType("aiserver.v1.RelayInputTemplatePreviewStage", () => [{
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "ray_submission",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 3,
    name: "job_config",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "error",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  PreviewRelayInputTemplateResponse = proto3.makeMessageType("aiserver.v1.PreviewRelayInputTemplateResponse", () => [{
    no: 1,
    name: "resolved_input",
    kind: "message",
    T: Struct
  }, {
    no: 2,
    name: "stages",
    kind: "message",
    T: RelayInputTemplatePreviewStage,
    repeated: !0
  }, {
    no: 3,
    name: "field_issues",
    kind: "message",
    T: RelayInputFieldIssue,
    repeated: !0
  }, {
    no: 4,
    name: "errors",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 5,
    name: "warnings",
    kind: "scalar",
    T: 9,
    repeated: !0
  }, {
    no: 6,
    name: "bindings",
    kind: "message",
    T: RelayTemplateBinding,
    repeated: !0
  }, {
    no: 7,
    name: "inputs",
    kind: "message",
    T: RelayPipelineInput,
    repeated: !0
  }, {
    no: 8,
    name: "event_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 9,
    name: "event_key",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 10,
    name: "logical_start",
    kind: "message",
    T: Timestamp
  }, {
    no: 11,
    name: "logical_end",
    kind: "message",
    T: Timestamp
  }, {
    no: 12,
    name: "upstream_run_ids",
    kind: "map",
    K: 9,
    V: {
      kind: "scalar",
      T: 9
    }
  }, {
    no: 13,
    name: "template_commit",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 14,
    name: "ready_to_enable",
    kind: "scalar",
    T: 8
  }]),
  RelayService = {
    typeName: "aiserver.v1.RelayService",
    methods: {
      listPipelineDefinitions: {
        name: "ListPipelineDefinitions",
        I: ListRelayPipelineDefinitionsRequest,
        O: ListRelayPipelineDefinitionsResponse,
        kind: MethodKind.Unary
      },
      getPipelineDefinition: {
        name: "GetPipelineDefinition",
        I: GetRelayPipelineDefinitionRequest,
        O: GetRelayPipelineDefinitionResponse,
        kind: MethodKind.Unary
      },
      ensurePipelineDefinition: {
        name: "EnsurePipelineDefinition",
        I: EnsureRelayPipelineDefinitionRequest,
        O: EnsureRelayPipelineDefinitionResponse,
        kind: MethodKind.Unary
      },
      createPipelineRun: {
        name: "CreatePipelineRun",
        I: CreateRelayPipelineRunRequest,
        O: CreateRelayPipelineRunResponse,
        kind: MethodKind.Unary
      },
      getPipelineRun: {
        name: "GetPipelineRun",
        I: GetRelayPipelineRunRequest,
        O: GetRelayPipelineRunResponse,
        kind: MethodKind.Unary
      },
      listPipelineRuns: {
        name: "ListPipelineRuns",
        I: ListRelayPipelineRunsRequest,
        O: ListRelayPipelineRunsResponse,
        kind: MethodKind.Unary
      },
      requestPipelineRunCancel: {
        name: "RequestPipelineRunCancel",
        I: RequestRelayPipelineRunCancelRequest,
        O: RequestRelayPipelineRunCancelResponse,
        kind: MethodKind.Unary
      },
      createSchedule: {
        name: "CreateSchedule",
        I: CreateRelayScheduleRequest,
        O: CreateRelayScheduleResponse,
        kind: MethodKind.Unary
      },
      getSchedule: {
        name: "GetSchedule",
        I: GetRelayScheduleRequest,
        O: GetRelayScheduleResponse,
        kind: MethodKind.Unary
      },
      listSchedules: {
        name: "ListSchedules",
        I: ListRelaySchedulesRequest,
        O: ListRelaySchedulesResponse,
        kind: MethodKind.Unary
      },
      updateSchedule: {
        name: "UpdateSchedule",
        I: UpdateRelayScheduleRequest,
        O: UpdateRelayScheduleResponse,
        kind: MethodKind.Unary
      },
      deleteSchedule: {
        name: "DeleteSchedule",
        I: DeleteRelayScheduleRequest,
        O: DeleteRelayScheduleResponse,
        kind: MethodKind.Unary
      },
      createBackfill: {
        name: "CreateBackfill",
        I: CreateRelayBackfillRequest,
        O: CreateRelayBackfillResponse,
        kind: MethodKind.Unary
      },
      getBackfill: {
        name: "GetBackfill",
        I: GetRelayBackfillRequest,
        O: GetRelayBackfillResponse,
        kind: MethodKind.Unary
      },
      listBackfills: {
        name: "ListBackfills",
        I: ListRelayBackfillsRequest,
        O: ListRelayBackfillsResponse,
        kind: MethodKind.Unary
      },
      requestBackfillCancel: {
        name: "RequestBackfillCancel",
        I: RequestRelayBackfillCancelRequest,
        O: RequestRelayBackfillCancelResponse,
        kind: MethodKind.Unary
      },
      retryBackfill: {
        name: "RetryBackfill",
        I: RetryRelayBackfillRequest,
        O: RetryRelayBackfillResponse,
        kind: MethodKind.Unary
      },
      retryPipelineRun: {
        name: "RetryPipelineRun",
        I: RetryRelayPipelineRunRequest,
        O: RetryRelayPipelineRunResponse,
        kind: MethodKind.Unary
      },
      emitEvents: {
        name: "EmitEvents",
        I: EmitRelayEventsRequest,
        O: EmitRelayEventsResponse,
        kind: MethodKind.Unary
      },
      listEvents: {
        name: "ListEvents",
        I: ListRelayEventsRequest,
        O: ListRelayEventsResponse,
        kind: MethodKind.Unary
      },
      voidEvent: {
        name: "VoidEvent",
        I: VoidRelayEventRequest,
        O: VoidRelayEventResponse,
        kind: MethodKind.Unary
      },
      createSubscription: {
        name: "CreateSubscription",
        I: CreateRelaySubscriptionRequest,
        O: CreateRelaySubscriptionResponse,
        kind: MethodKind.Unary
      },
      getSubscription: {
        name: "GetSubscription",
        I: GetRelaySubscriptionRequest,
        O: GetRelaySubscriptionResponse,
        kind: MethodKind.Unary
      },
      listSubscriptions: {
        name: "ListSubscriptions",
        I: ListRelaySubscriptionsRequest,
        O: ListRelaySubscriptionsResponse,
        kind: MethodKind.Unary
      },
      updateSubscription: {
        name: "UpdateSubscription",
        I: UpdateRelaySubscriptionRequest,
        O: UpdateRelaySubscriptionResponse,
        kind: MethodKind.Unary
      },
      listEventDeliveries: {
        name: "ListEventDeliveries",
        I: ListRelayEventDeliveriesRequest,
        O: ListRelayEventDeliveriesResponse,
        kind: MethodKind.Unary
      },
      resolveEventDelivery: {
        name: "ResolveEventDelivery",
        I: ResolveRelayEventDeliveryRequest,
        O: ResolveRelayEventDeliveryResponse,
        kind: MethodKind.Unary
      },
      getTemplateBindings: {
        name: "GetTemplateBindings",
        I: GetRelayTemplateBindingsRequest,
        O: GetRelayTemplateBindingsResponse,
        kind: MethodKind.Unary
      },
      previewInputTemplate: {
        name: "PreviewInputTemplate",
        I: PreviewRelayInputTemplateRequest,
        O: PreviewRelayInputTemplateResponse,
        kind: MethodKind.Unary
      }
    }
  },
  RemoteAgentHostFrame = proto3.makeMessageType("aiserver.v1.RemoteAgentHostFrame", () => [{
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 4,
    name: "kind",
    kind: "enum",
    T: proto3.getEnumType(RemoteAgentHostFrame_Kind)
  }, {
    no: 5,
    name: "error",
    kind: "scalar",
    T: 9
  }]),
  RemoteAgentHostFrame_Kind = proto3.makeEnum("aiserver.v1.RemoteAgentHostFrame.Kind", [{
    no: 0,
    name: "KIND_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "KIND_REQUEST",
    localName: "REQUEST"
  }, {
    no: 2,
    name: "KIND_RESPONSE",
    localName: "RESPONSE"
  }, {
    no: 3,
    name: "KIND_ERROR",
    localName: "ERROR"
  }]),
  RemoteAgentHostControllerMethod = proto3.makeEnum("aiserver.v1.RemoteAgentHostControllerMethod", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_SESSIONS",
    localName: "LIST_SESSIONS"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_WATCH_SESSIONS",
    localName: "WATCH_SESSIONS"
  }, {
    no: 3,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_ATTACH_SESSION",
    localName: "ATTACH_SESSION"
  }, {
    no: 4,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_GET_SESSION_BLOBS",
    localName: "GET_SESSION_BLOBS"
  }, {
    no: 5,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_SEND_MESSAGE",
    localName: "SEND_MESSAGE"
  }, {
    no: 6,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_INTERRUPT_TURN",
    localName: "INTERRUPT_TURN"
  }, {
    no: 7,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_CANCEL_QUEUED_TURN",
    localName: "CANCEL_QUEUED_TURN"
  }, {
    no: 8,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_CREATE_SESSION",
    localName: "CREATE_SESSION"
  }, {
    no: 9,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_RESPOND_TO_INTERACTION",
    localName: "RESPOND_TO_INTERACTION"
  }, {
    no: 10,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_WORKSPACES",
    localName: "LIST_WORKSPACES"
  }, {
    no: 12,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_SEND_ACTION",
    localName: "SEND_ACTION"
  }, {
    no: 13,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_READ_FILE",
    localName: "READ_FILE"
  }, {
    no: 14,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_LIST_SKILLS",
    localName: "LIST_SKILLS"
  }, {
    no: 15,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_REORDER_QUEUED_TURNS",
    localName: "REORDER_QUEUED_TURNS"
  }, {
    no: 16,
    name: "REMOTE_AGENT_HOST_CONTROLLER_METHOD_EDIT_QUEUED_TURN",
    localName: "EDIT_QUEUED_TURN"
  }]),
  RemoteAgentHostTargetPresence = proto3.makeEnum("aiserver.v1.RemoteAgentHostTargetPresence", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_ONLINE",
    localName: "ONLINE"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_TARGET_PRESENCE_OFFLINE",
    localName: "OFFLINE"
  }]),
  RemoteAgentHostControllerPairing = proto3.makeEnum("aiserver.v1.RemoteAgentHostControllerPairing", [{
    no: 0,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_PAIRED",
    localName: "PAIRED"
  }, {
    no: 2,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_PENDING",
    localName: "PENDING"
  }, {
    no: 3,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_UNPAIRED",
    localName: "UNPAIRED"
  }, {
    no: 4,
    name: "REMOTE_AGENT_HOST_CONTROLLER_PAIRING_REVOKED",
    localName: "REVOKED"
  }]),
  RemoteControlV2RegistrationState = proto3.makeEnum("aiserver.v1.RemoteControlV2RegistrationState", [{
    no: 0,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_NOT_ENROLLED",
    localName: "NOT_ENROLLED"
  }, {
    no: 2,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_ENABLED",
    localName: "ENABLED"
  }, {
    no: 3,
    name: "REMOTE_CONTROL_V2_REGISTRATION_STATE_DISABLED",
    localName: "DISABLED"
  }]),
  RemoteControlV2RegistrationReason = proto3.makeEnum("aiserver.v1.RemoteControlV2RegistrationReason", [{
    no: 0,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_MANUAL",
    localName: "MANUAL"
  }, {
    no: 2,
    name: "REMOTE_CONTROL_V2_REGISTRATION_REASON_AUTOMATIC",
    localName: "AUTOMATIC"
  }]),
  ControllerTrustStatus = proto3.makeEnum("aiserver.v1.ControllerTrustStatus", [{
    no: 0,
    name: "CONTROLLER_TRUST_STATUS_UNSPECIFIED",
    localName: "UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTROLLER_TRUST_STATUS_PENDING",
    localName: "PENDING"
  }, {
    no: 2,
    name: "CONTROLLER_TRUST_STATUS_TRUSTED",
    localName: "TRUSTED"
  }, {
    no: 3,
    name: "CONTROLLER_TRUST_STATUS_REVOKED",
    localName: "REVOKED"
  }, {
    no: 4,
    name: "CONTROLLER_TRUST_STATUS_REJECTED",
    localName: "REJECTED"
  }, {
    no: 5,
    name: "CONTROLLER_TRUST_STATUS_NONE",
    localName: "NONE"
  }]),
  GetRemoteControlV2UserSettingsRequest = proto3.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsRequest", []),
  GetRemoteControlV2UserSettingsResponse = proto3.makeMessageType("aiserver.v1.GetRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: RemoteControlV2UserSettings
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: RemoteControlV2Policy
  }]),
  UpdateRemoteControlV2UserSettingsRequest = proto3.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsRequest", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: RemoteControlV2UserSettings
  }]),
  UpdateRemoteControlV2UserSettingsResponse = proto3.makeMessageType("aiserver.v1.UpdateRemoteControlV2UserSettingsResponse", () => [{
    no: 1,
    name: "settings",
    kind: "message",
    T: RemoteControlV2UserSettings
  }, {
    no: 2,
    name: "policy",
    kind: "message",
    T: RemoteControlV2Policy
  }]),
  CallAgentHostRequest = proto3.makeMessageType("aiserver.v1.CallAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: proto3.getEnumType(RemoteAgentHostControllerMethod)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  CallAgentHostResponse = proto3.makeMessageType("aiserver.v1.CallAgentHostResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  StreamAgentHostRequest = proto3.makeMessageType("aiserver.v1.StreamAgentHostRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "method",
    kind: "enum",
    T: proto3.getEnumType(RemoteAgentHostControllerMethod)
  }, {
    no: 3,
    name: "data",
    kind: "scalar",
    T: 12
  }]),
  StreamAgentHostResponse = proto3.makeMessageType("aiserver.v1.StreamAgentHostResponse", () => [{
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
  }, {
    no: 2,
    name: "keepalive",
    kind: "scalar",
    T: 8
  }]),
  SharedRemoteAgentHostTarget = proto3.makeMessageType("aiserver.v1.SharedRemoteAgentHostTarget", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_host_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "presence",
    kind: "enum",
    T: proto3.getEnumType(RemoteAgentHostTargetPresence)
  }, {
    no: 5,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 6,
    name: "controller_pairing",
    kind: "enum",
    T: proto3.getEnumType(RemoteAgentHostControllerPairing)
  }, {
    no: 7,
    name: "reset_at_ms",
    kind: "scalar",
    T: 3,
    opt: !0
  }]),
  ListSharedTargetsRequest = proto3.makeMessageType("aiserver.v1.ListSharedTargetsRequest", () => [{
    no: 1,
    name: "page_size",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "controller_thumbprint",
    kind: "scalar",
    T: 9
  }]),
  ListSharedTargetsResponse = proto3.makeMessageType("aiserver.v1.ListSharedTargetsResponse", () => [{
    no: 1,
    name: "targets",
    kind: "message",
    T: SharedRemoteAgentHostTarget,
    repeated: !0
  }, {
    no: 2,
    name: "next_page_token",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "recently_reset_targets",
    kind: "message",
    T: SharedRemoteAgentHostTarget,
    repeated: !0
  }]),
  RevokeSharedTargetRequest = proto3.makeMessageType("aiserver.v1.RevokeSharedTargetRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "expected_enrollment_generation",
    kind: "scalar",
    T: 5,
    opt: !0
  }]),
  RevokeSharedTargetResponse = proto3.makeMessageType("aiserver.v1.RevokeSharedTargetResponse", () => [{
    no: 1,
    name: "affected_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "current_generation",
    kind: "scalar",
    T: 5
  }]),
  GetSharedTargetRegistrationStateRequest = proto3.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  GetSharedTargetRegistrationStateResponse = proto3.makeMessageType("aiserver.v1.GetSharedTargetRegistrationStateResponse", () => [{
    no: 1,
    name: "state",
    kind: "enum",
    T: proto3.getEnumType(RemoteControlV2RegistrationState)
  }, {
    no: 2,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5,
    opt: !0
  }, {
    no: 3,
    name: "has_enrollment_history",
    kind: "scalar",
    T: 8,
    opt: !0
  }]),
  EnableSharedTargetRequest = proto3.makeMessageType("aiserver.v1.EnableSharedTargetRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "agent_host_version",
    kind: "scalar",
    T: 9
  }, {
    no: 4,
    name: "registration_reason",
    kind: "enum",
    T: proto3.getEnumType(RemoteControlV2RegistrationReason),
    opt: !0
  }, {
    no: 5,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  EnableSharedTargetResponse = proto3.makeMessageType("aiserver.v1.EnableSharedTargetResponse", () => [{
    no: 1,
    name: "enrollment_generation",
    kind: "scalar",
    T: 5
  }, {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9,
    opt: !0
  }]),
  TrustControllerRequest = proto3.makeMessageType("aiserver.v1.TrustControllerRequest", () => [{
    no: 1,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9
  }, {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  TrustControllerResponse = proto3.makeMessageType("aiserver.v1.TrustControllerResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ControllerTrustStatus)
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "challenge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }]),
  GetControllerTrustStatusRequest = proto3.makeMessageType("aiserver.v1.GetControllerTrustStatusRequest", () => [{
    no: 1,
    name: "public_key_jwk",
    kind: "scalar",
    T: 9,
    oneof: "key"
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9,
    oneof: "key"
  }, {
    no: 3,
    name: "target_id",
    kind: "scalar",
    T: 9
  }]),
  GetControllerTrustStatusResponse = proto3.makeMessageType("aiserver.v1.GetControllerTrustStatusResponse", () => [{
    no: 1,
    name: "status",
    kind: "enum",
    T: proto3.getEnumType(ControllerTrustStatus)
  }, {
    no: 2,
    name: "thumbprint",
    kind: "scalar",
    T: 9
  }, {
    no: 3,
    name: "challenge_id",
    kind: "scalar",
    T: 9,
    opt: !0
  }, {
    no: 4,
    name: "verification_code",
    kind: "scalar",
    T: 9
  }]),
  ListPendingControllerApprovalsRequest = proto3.makeMessageType("aiserver.v1.ListPendingControllerApprovalsRequest", () => [{
    no: 1,
    name: "target_id",
    kind: "scalar",
    T: 9
  }])