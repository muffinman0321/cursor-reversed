name16 = "AI_NoSuchProviderError";
    marker16 = `vercel.ai.error.${name16}`;
    symbol16 = Symbol.for(marker16);
    _a16 = symbol16;
    ClientOrServerImplementationSchema = external_exports.object({
      name: external_exports.string(),
      version: external_exports.string()
    }).passthrough();
    BaseParamsSchema = external_exports.object({
      _meta: external_exports.optional(external_exports.object({}).passthrough())
    }).passthrough();
    ResultSchema = BaseParamsSchema;
    RequestSchema = external_exports.object({
      method: external_exports.string(),
      params: external_exports.optional(BaseParamsSchema)
    });
    ServerCapabilitiesSchema = external_exports.object({
      experimental: external_exports.optional(external_exports.object({}).passthrough()),
      logging: external_exports.optional(external_exports.object({}).passthrough()),
      prompts: external_exports.optional(external_exports.object({
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough()),
      resources: external_exports.optional(external_exports.object({
        subscribe: external_exports.optional(external_exports.boolean()),
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough()),
      tools: external_exports.optional(external_exports.object({
        listChanged: external_exports.optional(external_exports.boolean())
      }).passthrough())
    }).passthrough();
    InitializeResultSchema = ResultSchema.extend({
      protocolVersion: external_exports.string(),
      capabilities: ServerCapabilitiesSchema,
      serverInfo: ClientOrServerImplementationSchema,
      instructions: external_exports.optional(external_exports.string())
    });
    PaginatedResultSchema = ResultSchema.extend({
      nextCursor: external_exports.optional(external_exports.string())
    });
    ToolSchema = external_exports.object({
      name: external_exports.string(),
      description: external_exports.optional(external_exports.string()),
      inputSchema: external_exports.object({
        type: external_exports.literal("object"),
        properties: external_exports.optional(external_exports.object({}).passthrough())
      }).passthrough()
    }).passthrough();
    ListToolsResultSchema = PaginatedResultSchema.extend({
      tools: external_exports.array(ToolSchema)
    });
    TextContentSchema = external_exports.object({
      type: external_exports.literal("text"),
      text: external_exports.string()
    }).passthrough();
    ImageContentSchema = external_exports.object({
      type: external_exports.literal("image"),
      data: external_exports.string().base64(),
      mimeType: external_exports.string()
    }).passthrough();
    ResourceContentsSchema = external_exports.object({
      uri: external_exports.string(),
      mimeType: external_exports.optional(external_exports.string())
    }).passthrough();
    TextResourceContentsSchema = ResourceContentsSchema.extend({
      text: external_exports.string()
    });
    BlobResourceContentsSchema = ResourceContentsSchema.extend({
      blob: external_exports.string().base64()
    });
    EmbeddedResourceSchema = external_exports.object({
      type: external_exports.literal("resource"),
      resource: external_exports.union([TextResourceContentsSchema, BlobResourceContentsSchema])
    }).passthrough();
    CallToolResultSchema = ResultSchema.extend({
      content: external_exports.array(external_exports.union([TextContentSchema, ImageContentSchema, EmbeddedResourceSchema])),
      isError: external_exports.boolean().default(false).optional()
    }).or(ResultSchema.extend({
      toolResult: external_exports.unknown()
    }));
    JSONRPC_VERSION = "2.0";
    JSONRPCRequestSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()])
    }).merge(RequestSchema).strict();
    JSONRPCResponseSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()]),
      result: ResultSchema
    }).strict();
    JSONRPCErrorSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()]),
      error: external_exports.object({
        code: external_exports.number().int(),
        message: external_exports.string(),
        data: external_exports.optional(external_exports.unknown())
      })
    }).strict();
    JSONRPCNotificationSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION)
    }).merge(external_exports.object({
      method: external_exports.string(),
      params: external_exports.optional(BaseParamsSchema)
    })).strict();
    JSONRPCMessageSchema = external_exports.union([JSONRPCRequestSchema, JSONRPCNotificationSchema, JSONRPCResponseSchema, JSONRPCErrorSchema]);
    langchain_adapter_exports = {};
    __export2(langchain_adapter_exports, {
      mergeIntoDataStream: () => mergeIntoDataStream,
      toDataStream: () => toDataStream,
      toDataStreamResponse: () => toDataStreamResponse
    });
    llamaindex_adapter_exports = {};
    __export2(llamaindex_adapter_exports, {
      mergeIntoDataStream: () => mergeIntoDataStream2,
      toDataStream: () => toDataStream2,
      toDataStreamResponse: () => toDataStreamResponse2
    });
    HANGING_STREAM_WARNING_TIME_MS = 15 * 1e3;