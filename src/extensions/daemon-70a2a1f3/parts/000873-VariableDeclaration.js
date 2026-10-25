var init_types13 = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/types.js"() {
    init_v4();
    LATEST_PROTOCOL_VERSION = "2025-11-25";
    SUPPORTED_PROTOCOL_VERSIONS = [LATEST_PROTOCOL_VERSION, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"];
    RELATED_TASK_META_KEY = "io.modelcontextprotocol/related-task";
    JSONRPC_VERSION2 = "2.0";
    AssertObjectSchema = custom2(v2 => v2 !== null && (typeof v2 === "object" || typeof v2 === "function"));
    ProgressTokenSchema = union([string2(), number2().int()]);
    CursorSchema = string2();
    TaskCreationParamsSchema = looseObject({
      ttl: union([number2(), _null4()]).optional(),
      pollInterval: number2().optional()
    });
    TaskMetadataSchema = object2({
      ttl: number2().optional()
    });
    RelatedTaskMetadataSchema = object2({
      taskId: string2()
    });
    RequestMetaSchema = looseObject({
      progressToken: ProgressTokenSchema.optional(),
      [RELATED_TASK_META_KEY]: RelatedTaskMetadataSchema.optional()
    });
    BaseRequestParamsSchema = object2({
      _meta: RequestMetaSchema.optional()
    });
    TaskAugmentedRequestParamsSchema = BaseRequestParamsSchema.extend({
      task: TaskMetadataSchema.optional()
    });
    isTaskAugmentedRequestParams = value => TaskAugmentedRequestParamsSchema.safeParse(value).success;
    RequestSchema2 = object2({
      method: string2(),
      params: BaseRequestParamsSchema.loose().optional()
    });
    NotificationsParamsSchema = object2({
      _meta: RequestMetaSchema.optional()
    });
    NotificationSchema = object2({
      method: string2(),
      params: NotificationsParamsSchema.loose().optional()
    });
    ResultSchema2 = looseObject({
      _meta: RequestMetaSchema.optional()
    });
    RequestIdSchema = union([string2(), number2().int()]);
    JSONRPCRequestSchema2 = object2({
      jsonrpc: literal(JSONRPC_VERSION2),
      id: RequestIdSchema,
      ...RequestSchema2.shape
    }).strict();
    isJSONRPCRequest = value => JSONRPCRequestSchema2.safeParse(value).success;
    JSONRPCNotificationSchema2 = object2({
      jsonrpc: literal(JSONRPC_VERSION2),
      ...NotificationSchema.shape
    }).strict();
    isJSONRPCNotification = value => JSONRPCNotificationSchema2.safeParse(value).success;
    JSONRPCResultResponseSchema = object2({
      jsonrpc: literal(JSONRPC_VERSION2),
      id: RequestIdSchema,
      result: ResultSchema2
    }).strict();
    isJSONRPCResultResponse = value => JSONRPCResultResponseSchema.safeParse(value).success;
    (function (ErrorCode2) {
      ErrorCode2[ErrorCode2["ConnectionClosed"] = -32e3] = "ConnectionClosed";
      ErrorCode2[ErrorCode2["RequestTimeout"] = -32001] = "RequestTimeout";
      ErrorCode2[ErrorCode2["ParseError"] = -32700] = "ParseError";
      ErrorCode2[ErrorCode2["InvalidRequest"] = -32600] = "InvalidRequest";
      ErrorCode2[ErrorCode2["MethodNotFound"] = -32601] = "MethodNotFound";
      ErrorCode2[ErrorCode2["InvalidParams"] = -32602] = "InvalidParams";
      ErrorCode2[ErrorCode2["InternalError"] = -32603] = "InternalError";
      ErrorCode2[ErrorCode2["UrlElicitationRequired"] = -32042] = "UrlElicitationRequired";
    })(ErrorCode || (ErrorCode = {}));
    JSONRPCErrorResponseSchema = object2({
      jsonrpc: literal(JSONRPC_VERSION2),
      id: RequestIdSchema.optional(),
      error: object2({
        code: number2().int(),
        message: string2(),
        data: unknown().optional()
      })
    }).strict();
    isJSONRPCErrorResponse = value => JSONRPCErrorResponseSchema.safeParse(value).success;
    JSONRPCMessageSchema2 = union([JSONRPCRequestSchema2, JSONRPCNotificationSchema2, JSONRPCResultResponseSchema, JSONRPCErrorResponseSchema]);
    JSONRPCResponseSchema2 = union([JSONRPCResultResponseSchema, JSONRPCErrorResponseSchema]);
    EmptyResultSchema = ResultSchema2.strict();
    CancelledNotificationParamsSchema = NotificationsParamsSchema.extend({
      requestId: RequestIdSchema.optional(),
      reason: string2().optional()
    });
    CancelledNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/cancelled"),
      params: CancelledNotificationParamsSchema
    });
    IconSchema = object2({
      src: string2(),
      mimeType: string2().optional(),
      sizes: array(string2()).optional(),
      theme: _enum(["light", "dark"]).optional()
    });
    IconsSchema = object2({
      icons: array(IconSchema).optional()
    });
    BaseMetadataSchema = object2({
      name: string2(),
      title: string2().optional()
    });
    ImplementationSchema = BaseMetadataSchema.extend({
      ...BaseMetadataSchema.shape,
      ...IconsSchema.shape,
      version: string2(),
      websiteUrl: string2().optional(),
      description: string2().optional()
    });
    FormElicitationCapabilitySchema = intersection(object2({
      applyDefaults: boolean2().optional()
    }), record(string2(), unknown()));
    ElicitationCapabilitySchema = preprocess(value => {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        if (Object.keys(value).length === 0) {
          return {
            form: {}
          };
        }
      }
      return value;
    }, intersection(object2({
      form: FormElicitationCapabilitySchema.optional(),
      url: AssertObjectSchema.optional()
    }), record(string2(), unknown()).optional()));
    ClientTasksCapabilitySchema = looseObject({
      list: AssertObjectSchema.optional(),
      cancel: AssertObjectSchema.optional(),
      requests: looseObject({
        sampling: looseObject({
          createMessage: AssertObjectSchema.optional()
        }).optional(),
        elicitation: looseObject({
          create: AssertObjectSchema.optional()
        }).optional()
      }).optional()
    });
    ServerTasksCapabilitySchema = looseObject({
      list: AssertObjectSchema.optional(),
      cancel: AssertObjectSchema.optional(),
      requests: looseObject({
        tools: looseObject({
          call: AssertObjectSchema.optional()
        }).optional()
      }).optional()
    });
    ClientCapabilitiesSchema = object2({
      experimental: record(string2(), AssertObjectSchema).optional(),
      sampling: object2({
        context: AssertObjectSchema.optional(),
        tools: AssertObjectSchema.optional()
      }).optional(),
      elicitation: ElicitationCapabilitySchema.optional(),
      roots: object2({
        listChanged: boolean2().optional()
      }).optional(),
      tasks: ClientTasksCapabilitySchema.optional()
    });
    InitializeRequestParamsSchema = BaseRequestParamsSchema.extend({
      protocolVersion: string2(),
      capabilities: ClientCapabilitiesSchema,
      clientInfo: ImplementationSchema
    });
    InitializeRequestSchema = RequestSchema2.extend({
      method: literal("initialize"),
      params: InitializeRequestParamsSchema
    });
    isInitializeRequest = value => InitializeRequestSchema.safeParse(value).success;
    ServerCapabilitiesSchema2 = object2({
      experimental: record(string2(), AssertObjectSchema).optional(),
      logging: AssertObjectSchema.optional(),
      completions: AssertObjectSchema.optional(),
      prompts: object2({
        listChanged: boolean2().optional()
      }).optional(),
      resources: object2({
        subscribe: boolean2().optional(),
        listChanged: boolean2().optional()
      }).optional(),
      tools: object2({
        listChanged: boolean2().optional()
      }).optional(),
      tasks: ServerTasksCapabilitySchema.optional()
    });
    InitializeResultSchema2 = ResultSchema2.extend({
      protocolVersion: string2(),
      capabilities: ServerCapabilitiesSchema2,
      serverInfo: ImplementationSchema,
      instructions: string2().optional()
    });
    InitializedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/initialized"),
      params: NotificationsParamsSchema.optional()
    });
    isInitializedNotification = value => InitializedNotificationSchema.safeParse(value).success;
    PingRequestSchema = RequestSchema2.extend({
      method: literal("ping"),
      params: BaseRequestParamsSchema.optional()
    });
    ProgressSchema = object2({
      progress: number2(),
      total: optional(number2()),
      message: optional(string2())
    });
    ProgressNotificationParamsSchema = object2({
      ...NotificationsParamsSchema.shape,
      ...ProgressSchema.shape,
      progressToken: ProgressTokenSchema
    });
    ProgressNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/progress"),
      params: ProgressNotificationParamsSchema
    });
    PaginatedRequestParamsSchema = BaseRequestParamsSchema.extend({
      cursor: CursorSchema.optional()
    });
    PaginatedRequestSchema = RequestSchema2.extend({
      params: PaginatedRequestParamsSchema.optional()
    });
    PaginatedResultSchema2 = ResultSchema2.extend({
      nextCursor: CursorSchema.optional()
    });
    TaskStatusSchema = _enum(["working", "input_required", "completed", "failed", "cancelled"]);
    TaskSchema = object2({
      taskId: string2(),
      status: TaskStatusSchema,
      ttl: union([number2(), _null4()]),
      createdAt: string2(),
      lastUpdatedAt: string2(),
      pollInterval: optional(number2()),
      statusMessage: optional(string2())
    });
    CreateTaskResultSchema = ResultSchema2.extend({
      task: TaskSchema
    });
    TaskStatusNotificationParamsSchema = NotificationsParamsSchema.merge(TaskSchema);
    TaskStatusNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/tasks/status"),
      params: TaskStatusNotificationParamsSchema
    });
    GetTaskRequestSchema = RequestSchema2.extend({
      method: literal("tasks/get"),
      params: BaseRequestParamsSchema.extend({
        taskId: string2()
      })
    });
    GetTaskResultSchema = ResultSchema2.merge(TaskSchema);
    GetTaskPayloadRequestSchema = RequestSchema2.extend({
      method: literal("tasks/result"),
      params: BaseRequestParamsSchema.extend({
        taskId: string2()
      })
    });
    GetTaskPayloadResultSchema = ResultSchema2.loose();
    ListTasksRequestSchema = PaginatedRequestSchema.extend({
      method: literal("tasks/list")
    });
    ListTasksResultSchema = PaginatedResultSchema2.extend({
      tasks: array(TaskSchema)
    });
    CancelTaskRequestSchema = RequestSchema2.extend({
      method: literal("tasks/cancel"),
      params: BaseRequestParamsSchema.extend({
        taskId: string2()
      })
    });
    CancelTaskResultSchema = ResultSchema2.merge(TaskSchema);
    ResourceContentsSchema2 = object2({
      uri: string2(),
      mimeType: optional(string2()),
      _meta: record(string2(), unknown()).optional()
    });
    TextResourceContentsSchema2 = ResourceContentsSchema2.extend({
      text: string2()
    });
    Base64Schema = string2().refine(val => {
      try {
        atob(val);
        return true;
      } catch {
        return false;
      }
    }, {
      message: "Invalid Base64 string"
    });
    BlobResourceContentsSchema2 = ResourceContentsSchema2.extend({
      blob: Base64Schema
    });
    RoleSchema = _enum(["user", "assistant"]);
    AnnotationsSchema = object2({
      audience: array(RoleSchema).optional(),
      priority: number2().min(0).max(1).optional(),
      lastModified: iso_exports.datetime({
        offset: true
      }).optional()
    });
    ResourceSchema = object2({
      ...BaseMetadataSchema.shape,
      ...IconsSchema.shape,
      uri: string2(),
      description: optional(string2()),
      mimeType: optional(string2()),
      annotations: AnnotationsSchema.optional(),
      _meta: optional(looseObject({}))
    });
    ResourceTemplateSchema = object2({
      ...BaseMetadataSchema.shape,
      ...IconsSchema.shape,
      uriTemplate: string2(),
      description: optional(string2()),
      mimeType: optional(string2()),
      annotations: AnnotationsSchema.optional(),
      _meta: optional(looseObject({}))
    });
    ListResourcesRequestSchema = PaginatedRequestSchema.extend({
      method: literal("resources/list")
    });
    ListResourcesResultSchema = PaginatedResultSchema2.extend({
      resources: array(ResourceSchema)
    });
    ListResourceTemplatesRequestSchema = PaginatedRequestSchema.extend({
      method: literal("resources/templates/list")
    });
    ListResourceTemplatesResultSchema = PaginatedResultSchema2.extend({
      resourceTemplates: array(ResourceTemplateSchema)
    });
    ResourceRequestParamsSchema = BaseRequestParamsSchema.extend({
      uri: string2()
    });
    ReadResourceRequestParamsSchema = ResourceRequestParamsSchema;
    ReadResourceRequestSchema = RequestSchema2.extend({
      method: literal("resources/read"),
      params: ReadResourceRequestParamsSchema
    });
    ReadResourceResultSchema = ResultSchema2.extend({
      contents: array(union([TextResourceContentsSchema2, BlobResourceContentsSchema2]))
    });
    ResourceListChangedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/resources/list_changed"),
      params: NotificationsParamsSchema.optional()
    });
    SubscribeRequestParamsSchema = ResourceRequestParamsSchema;
    SubscribeRequestSchema = RequestSchema2.extend({
      method: literal("resources/subscribe"),
      params: SubscribeRequestParamsSchema
    });
    UnsubscribeRequestParamsSchema = ResourceRequestParamsSchema;
    UnsubscribeRequestSchema = RequestSchema2.extend({
      method: literal("resources/unsubscribe"),
      params: UnsubscribeRequestParamsSchema
    });
    ResourceUpdatedNotificationParamsSchema = NotificationsParamsSchema.extend({
      uri: string2()
    });
    ResourceUpdatedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/resources/updated"),
      params: ResourceUpdatedNotificationParamsSchema
    });
    PromptArgumentSchema = object2({
      name: string2(),
      description: optional(string2()),
      required: optional(boolean2())
    });
    PromptSchema = object2({
      ...BaseMetadataSchema.shape,
      ...IconsSchema.shape,
      description: optional(string2()),
      arguments: optional(array(PromptArgumentSchema)),
      _meta: optional(looseObject({}))
    });
    ListPromptsRequestSchema = PaginatedRequestSchema.extend({
      method: literal("prompts/list")
    });
    ListPromptsResultSchema = PaginatedResultSchema2.extend({
      prompts: array(PromptSchema)
    });
    GetPromptRequestParamsSchema = BaseRequestParamsSchema.extend({
      name: string2(),
      arguments: record(string2(), string2()).optional()
    });
    GetPromptRequestSchema = RequestSchema2.extend({
      method: literal("prompts/get"),
      params: GetPromptRequestParamsSchema
    });
    TextContentSchema2 = object2({
      type: literal("text"),
      text: string2(),
      annotations: AnnotationsSchema.optional(),
      _meta: record(string2(), unknown()).optional()
    });
    ImageContentSchema2 = object2({
      type: literal("image"),
      data: Base64Schema,
      mimeType: string2(),
      annotations: AnnotationsSchema.optional(),
      _meta: record(string2(), unknown()).optional()
    });
    AudioContentSchema = object2({
      type: literal("audio"),
      data: Base64Schema,
      mimeType: string2(),
      annotations: AnnotationsSchema.optional(),
      _meta: record(string2(), unknown()).optional()
    });
    ToolUseContentSchema = object2({
      type: literal("tool_use"),
      name: string2(),
      id: string2(),
      input: record(string2(), unknown()),
      _meta: record(string2(), unknown()).optional()
    });
    EmbeddedResourceSchema2 = object2({
      type: literal("resource"),
      resource: union([TextResourceContentsSchema2, BlobResourceContentsSchema2]),
      annotations: AnnotationsSchema.optional(),
      _meta: record(string2(), unknown()).optional()
    });
    ResourceLinkSchema = ResourceSchema.extend({
      type: literal("resource_link")
    });
    ContentBlockSchema = union([TextContentSchema2, ImageContentSchema2, AudioContentSchema, ResourceLinkSchema, EmbeddedResourceSchema2]);
    PromptMessageSchema = object2({
      role: RoleSchema,
      content: ContentBlockSchema
    });
    GetPromptResultSchema = ResultSchema2.extend({
      description: string2().optional(),
      messages: array(PromptMessageSchema)
    });
    PromptListChangedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/prompts/list_changed"),
      params: NotificationsParamsSchema.optional()
    });
    ToolAnnotationsSchema = object2({
      title: string2().optional(),
      readOnlyHint: boolean2().optional(),
      destructiveHint: boolean2().optional(),
      idempotentHint: boolean2().optional(),
      openWorldHint: boolean2().optional()
    });
    ToolExecutionSchema = object2({
      taskSupport: _enum(["required", "optional", "forbidden"]).optional()
    });
    ToolSchema2 = object2({
      ...BaseMetadataSchema.shape,
      ...IconsSchema.shape,
      description: string2().optional(),
      inputSchema: object2({
        type: literal("object"),
        properties: record(string2(), AssertObjectSchema).optional(),
        required: array(string2()).optional()
      }).catchall(unknown()),
      outputSchema: object2({
        type: literal("object"),
        properties: record(string2(), AssertObjectSchema).optional(),
        required: array(string2()).optional()
      }).catchall(unknown()).optional(),
      annotations: ToolAnnotationsSchema.optional(),
      execution: ToolExecutionSchema.optional(),
      _meta: record(string2(), unknown()).optional()
    });
    ListToolsRequestSchema = PaginatedRequestSchema.extend({
      method: literal("tools/list")
    });
    ListToolsResultSchema2 = PaginatedResultSchema2.extend({
      tools: array(ToolSchema2)
    });
    CallToolResultSchema2 = ResultSchema2.extend({
      content: array(ContentBlockSchema).default([]),
      structuredContent: record(string2(), unknown()).optional(),
      isError: boolean2().optional()
    });
    CompatibilityCallToolResultSchema = CallToolResultSchema2.or(ResultSchema2.extend({
      toolResult: unknown()
    }));
    CallToolRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
      name: string2(),
      arguments: record(string2(), unknown()).optional()
    });
    CallToolRequestSchema = RequestSchema2.extend({
      method: literal("tools/call"),
      params: CallToolRequestParamsSchema
    });
    ToolListChangedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/tools/list_changed"),
      params: NotificationsParamsSchema.optional()
    });
    ListChangedOptionsBaseSchema = object2({
      autoRefresh: boolean2().default(true),
      debounceMs: number2().int().nonnegative().default(300)
    });
    LoggingLevelSchema = _enum(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]);
    SetLevelRequestParamsSchema = BaseRequestParamsSchema.extend({
      level: LoggingLevelSchema
    });
    SetLevelRequestSchema = RequestSchema2.extend({
      method: literal("logging/setLevel"),
      params: SetLevelRequestParamsSchema
    });
    LoggingMessageNotificationParamsSchema = NotificationsParamsSchema.extend({
      level: LoggingLevelSchema,
      logger: string2().optional(),
      data: unknown()
    });
    LoggingMessageNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/message"),
      params: LoggingMessageNotificationParamsSchema
    });
    ModelHintSchema = object2({
      name: string2().optional()
    });
    ModelPreferencesSchema = object2({
      hints: array(ModelHintSchema).optional(),
      costPriority: number2().min(0).max(1).optional(),
      speedPriority: number2().min(0).max(1).optional(),
      intelligencePriority: number2().min(0).max(1).optional()
    });
    ToolChoiceSchema = object2({
      mode: _enum(["auto", "required", "none"]).optional()
    });
    ToolResultContentSchema = object2({
      type: literal("tool_result"),
      toolUseId: string2().describe("The unique identifier for the corresponding tool call."),
      content: array(ContentBlockSchema).default([]),
      structuredContent: object2({}).loose().optional(),
      isError: boolean2().optional(),
      _meta: record(string2(), unknown()).optional()
    });
    SamplingContentSchema = discriminatedUnion("type", [TextContentSchema2, ImageContentSchema2, AudioContentSchema]);
    SamplingMessageContentBlockSchema = discriminatedUnion("type", [TextContentSchema2, ImageContentSchema2, AudioContentSchema, ToolUseContentSchema, ToolResultContentSchema]);
    SamplingMessageSchema = object2({
      role: RoleSchema,
      content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)]),
      _meta: record(string2(), unknown()).optional()
    });
    CreateMessageRequestParamsSchema = TaskAugmentedRequestParamsSchema.extend({
      messages: array(SamplingMessageSchema),
      modelPreferences: ModelPreferencesSchema.optional(),
      systemPrompt: string2().optional(),
      includeContext: _enum(["none", "thisServer", "allServers"]).optional(),
      temperature: number2().optional(),
      maxTokens: number2().int(),
      stopSequences: array(string2()).optional(),
      metadata: AssertObjectSchema.optional(),
      tools: array(ToolSchema2).optional(),
      toolChoice: ToolChoiceSchema.optional()
    });
    CreateMessageRequestSchema = RequestSchema2.extend({
      method: literal("sampling/createMessage"),
      params: CreateMessageRequestParamsSchema
    });
    CreateMessageResultSchema = ResultSchema2.extend({
      model: string2(),
      stopReason: optional(_enum(["endTurn", "stopSequence", "maxTokens"]).or(string2())),
      role: RoleSchema,
      content: SamplingContentSchema
    });
    CreateMessageResultWithToolsSchema = ResultSchema2.extend({
      model: string2(),
      stopReason: optional(_enum(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(string2())),
      role: RoleSchema,
      content: union([SamplingMessageContentBlockSchema, array(SamplingMessageContentBlockSchema)])
    });
    BooleanSchemaSchema = object2({
      type: literal("boolean"),
      title: string2().optional(),
      description: string2().optional(),
      default: boolean2().optional()
    });
    StringSchemaSchema = object2({
      type: literal("string"),
      title: string2().optional(),
      description: string2().optional(),
      minLength: number2().optional(),
      maxLength: number2().optional(),
      format: _enum(["email", "uri", "date", "date-time"]).optional(),
      default: string2().optional()
    });
    NumberSchemaSchema = object2({
      type: _enum(["number", "integer"]),
      title: string2().optional(),
      description: string2().optional(),
      minimum: number2().optional(),
      maximum: number2().optional(),
      default: number2().optional()
    });
    UntitledSingleSelectEnumSchemaSchema = object2({
      type: literal("string"),
      title: string2().optional(),
      description: string2().optional(),
      enum: array(string2()),
      default: string2().optional()
    });
    TitledSingleSelectEnumSchemaSchema = object2({
      type: literal("string"),
      title: string2().optional(),
      description: string2().optional(),
      oneOf: array(object2({
        const: string2(),
        title: string2()
      })),
      default: string2().optional()
    });
    LegacyTitledEnumSchemaSchema = object2({
      type: literal("string"),
      title: string2().optional(),
      description: string2().optional(),
      enum: array(string2()),
      enumNames: array(string2()).optional(),
      default: string2().optional()
    });
    SingleSelectEnumSchemaSchema = union([UntitledSingleSelectEnumSchemaSchema, TitledSingleSelectEnumSchemaSchema]);
    UntitledMultiSelectEnumSchemaSchema = object2({
      type: literal("array"),
      title: string2().optional(),
      description: string2().optional(),
      minItems: number2().optional(),
      maxItems: number2().optional(),
      items: object2({
        type: literal("string"),
        enum: array(string2())
      }),
      default: array(string2()).optional()
    });
    TitledMultiSelectEnumSchemaSchema = object2({
      type: literal("array"),
      title: string2().optional(),
      description: string2().optional(),
      minItems: number2().optional(),
      maxItems: number2().optional(),
      items: object2({
        anyOf: array(object2({
          const: string2(),
          title: string2()
        }))
      }),
      default: array(string2()).optional()
    });
    MultiSelectEnumSchemaSchema = union([UntitledMultiSelectEnumSchemaSchema, TitledMultiSelectEnumSchemaSchema]);
    EnumSchemaSchema = union([LegacyTitledEnumSchemaSchema, SingleSelectEnumSchemaSchema, MultiSelectEnumSchemaSchema]);
    PrimitiveSchemaDefinitionSchema = union([EnumSchemaSchema, BooleanSchemaSchema, StringSchemaSchema, NumberSchemaSchema]);
    ElicitRequestFormParamsSchema = TaskAugmentedRequestParamsSchema.extend({
      mode: literal("form").optional(),
      message: string2(),
      requestedSchema: object2({
        type: literal("object"),
        properties: record(string2(), PrimitiveSchemaDefinitionSchema),
        required: array(string2()).optional()
      })
    });
    ElicitRequestURLParamsSchema = TaskAugmentedRequestParamsSchema.extend({
      mode: literal("url"),
      message: string2(),
      elicitationId: string2(),
      url: string2().url()
    });
    ElicitRequestParamsSchema = union([ElicitRequestFormParamsSchema, ElicitRequestURLParamsSchema]);
    ElicitRequestSchema = RequestSchema2.extend({
      method: literal("elicitation/create"),
      params: ElicitRequestParamsSchema
    });
    ElicitationCompleteNotificationParamsSchema = NotificationsParamsSchema.extend({
      elicitationId: string2()
    });
    ElicitationCompleteNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/elicitation/complete"),
      params: ElicitationCompleteNotificationParamsSchema
    });
    ElicitResultSchema = ResultSchema2.extend({
      action: _enum(["accept", "decline", "cancel"]),
      content: preprocess(val => val === null ? void 0 : val, record(string2(), union([string2(), number2(), boolean2(), array(string2())])).optional())
    });
    ResourceTemplateReferenceSchema = object2({
      type: literal("ref/resource"),
      uri: string2()
    });
    PromptReferenceSchema = object2({
      type: literal("ref/prompt"),
      name: string2()
    });
    CompleteRequestParamsSchema = BaseRequestParamsSchema.extend({
      ref: union([PromptReferenceSchema, ResourceTemplateReferenceSchema]),
      argument: object2({
        name: string2(),
        value: string2()
      }),
      context: object2({
        arguments: record(string2(), string2()).optional()
      }).optional()
    });
    CompleteRequestSchema = RequestSchema2.extend({
      method: literal("completion/complete"),
      params: CompleteRequestParamsSchema
    });
    CompleteResultSchema = ResultSchema2.extend({
      completion: looseObject({
        values: array(string2()).max(100),
        total: optional(number2().int()),
        hasMore: optional(boolean2())
      })
    });
    RootSchema = object2({
      uri: string2().startsWith("file://"),
      name: string2().optional(),
      _meta: record(string2(), unknown()).optional()
    });
    ListRootsRequestSchema = RequestSchema2.extend({
      method: literal("roots/list"),
      params: BaseRequestParamsSchema.optional()
    });
    ListRootsResultSchema = ResultSchema2.extend({
      roots: array(RootSchema)
    });
    RootsListChangedNotificationSchema = NotificationSchema.extend({
      method: literal("notifications/roots/list_changed"),
      params: NotificationsParamsSchema.optional()
    });
    ClientRequestSchema = union([PingRequestSchema, InitializeRequestSchema, CompleteRequestSchema, SetLevelRequestSchema, GetPromptRequestSchema, ListPromptsRequestSchema, ListResourcesRequestSchema, ListResourceTemplatesRequestSchema, ReadResourceRequestSchema, SubscribeRequestSchema, UnsubscribeRequestSchema, CallToolRequestSchema, ListToolsRequestSchema, GetTaskRequestSchema, GetTaskPayloadRequestSchema, ListTasksRequestSchema, CancelTaskRequestSchema]);
    ClientNotificationSchema = union([CancelledNotificationSchema, ProgressNotificationSchema, InitializedNotificationSchema, RootsListChangedNotificationSchema, TaskStatusNotificationSchema]);
    ClientResultSchema = union([EmptyResultSchema, CreateMessageResultSchema, CreateMessageResultWithToolsSchema, ElicitResultSchema, ListRootsResultSchema, GetTaskResultSchema, ListTasksResultSchema, CreateTaskResultSchema]);
    ServerRequestSchema = union([PingRequestSchema, CreateMessageRequestSchema, ElicitRequestSchema, ListRootsRequestSchema, GetTaskRequestSchema, GetTaskPayloadRequestSchema, ListTasksRequestSchema, CancelTaskRequestSchema]);
    ServerNotificationSchema = union([CancelledNotificationSchema, ProgressNotificationSchema, LoggingMessageNotificationSchema, ResourceUpdatedNotificationSchema, ResourceListChangedNotificationSchema, ToolListChangedNotificationSchema, PromptListChangedNotificationSchema, TaskStatusNotificationSchema, ElicitationCompleteNotificationSchema]);
    ServerResultSchema = union([EmptyResultSchema, InitializeResultSchema2, CompleteResultSchema, GetPromptResultSchema, ListPromptsResultSchema, ListResourcesResultSchema, ListResourceTemplatesResultSchema, ReadResourceResultSchema, CallToolResultSchema2, ListToolsResultSchema2, GetTaskResultSchema, ListTasksResultSchema, CreateTaskResultSchema]);
    McpError2 = class _McpError extends Error {
      constructor(code, message, data) {
        super(`MCP error ${code}: ${message}`);
        this.code = code;
        this.data = data;
        this.name = "McpError";
      }
      static fromError(code, message, data) {
        if (code === ErrorCode.UrlElicitationRequired && data) {
          const errorData = data;
          if (errorData.elicitations) {
            return new UrlElicitationRequiredError(errorData.elicitations, message);
          }
        }
        return new _McpError(code, message, data);
      }
    };
    UrlElicitationRequiredError = class extends McpError2 {
      constructor(elicitations, message = `URL elicitation${elicitations.length > 1 ? "s" : ""} required`) {
        super(ErrorCode.UrlElicitationRequired, message, {
          elicitations
        });
      }
      get elicitations() {
        return this.data?.elicitations ?? [];
      }
    };
  }
});
var SafeUrlSchema, OAuthProtectedResourceMetadataSchema, OAuthMetadataSchema, OpenIdProviderMetadataSchema, OpenIdProviderDiscoveryMetadataSchema, OAuthTokensSchema, OAuthErrorResponseSchema, OptionalSafeUrlSchema, OAuthClientMetadataSchema, OAuthClientInformationSchema, OAuthClientInformationFullSchema, OAuthClientRegistrationErrorSchema, OAuthTokenRevocationRequestSchema;