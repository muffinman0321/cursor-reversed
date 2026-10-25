function isMcpToolServiceRefusal(error3) {
  if (error3 instanceof ConnectError) {
    return error3.code === Code.PermissionDenied;
  }
  if (!(error3 instanceof Error) || error3.name !== "ConnectError") {
    return false;
  }
  const code = error3.code;
  return code === Code.PermissionDenied || code === "PermissionDenied";
}
function notSentNetworkErrorCode(error3) {
  let current = error3;
  for (let depth = 0; depth < MAX_CAUSE_DEPTH2 && current instanceof Error; depth++) {
    const code = preConnectionFailureCode(current);
    if (code !== void 0) {
      return code;
    }
    current = current.cause;
  }
  return void 0;
}
function preConnectionFailureCode(error3) {
  const {
    code,
    syscall,
    errors
  } = error3;
  if (typeof code !== "string") {
    return void 0;
  }
  if (DNS_FAILURE_CODES.has(code)) {
    return code;
  }
  if (CONNECT_FAILURE_CODES.has(code) && syscall === "connect") {
    return code;
  }
  if (Array.isArray(errors) && errors.length > 0 && errors.every(attempt => attempt instanceof Error && preConnectionFailureCode(attempt) !== void 0)) {
    return code;
  }
  return void 0;
}
function isPlacementRoutingNeedsAuthError(error3) {
  return error3 instanceof Error && error3.name === "PlacementRoutingNeedsAuthError";
}
function describeNotReachableReason(reason) {
  switch (reason) {
    case NotReachableFromBackend_Reason.DNS:
      return "dns";
    case NotReachableFromBackend_Reason.CONNECTION_REFUSED:
      return "connection refused";
    case NotReachableFromBackend_Reason.TLS:
      return "tls";
    case NotReachableFromBackend_Reason.TIMEOUT:
      return "timeout";
    case NotReachableFromBackend_Reason.HTTP_5XX:
      return "http 5xx";
    case NotReachableFromBackend_Reason.OTHER:
    case NotReachableFromBackend_Reason.UNSPECIFIED:
      return "other";
    default:
      return "unknown";
  }
}
function isPlacementRoutingNotReachableError(error3) {
  return error3 instanceof Error && error3.name === "PlacementRoutingNotReachableError";
}
function isPlacementRoutingNotDialedError(error3) {
  return error3 instanceof Error && error3.name === "PlacementRoutingNotDialedError";
}
var DNS_FAILURE_CODES, CONNECT_FAILURE_CODES, MAX_CAUSE_DEPTH2, PlacementRoutingNeedsAuthError, PlacementRoutingNotReachableError, PlacementRoutingNotDialedError;
var init_errors9 = __esm({
  "../placement-routing-mcp/dist/errors.js"() {
    "use strict";

    init_mcp_tool_pb2();
    init_esm3();
    DNS_FAILURE_CODES = new Set(["ENOTFOUND", "EAI_AGAIN"]);
    CONNECT_FAILURE_CODES = new Set(["ECONNREFUSED", "ETIMEDOUT", "EHOSTUNREACH", "ENETUNREACH"]);
    MAX_CAUSE_DEPTH2 = 8;
    PlacementRoutingNeedsAuthError = class extends Error {
      constructor(args) {
        super(`MCP server "${args.serverIdentifier}" requires authentication. Call mcp_auth for this server to authorize it, then retry.` + (args.detail ? ` (${args.detail})` : ""));
        this.name = "PlacementRoutingNeedsAuthError";
        this.serverIdentifier = args.serverIdentifier;
        this.servedBy = args.servedBy;
        this.detail = args.detail;
      }
    };
    PlacementRoutingNotReachableError = class extends Error {
      constructor(args) {
        const label = describeNotReachableReason(args.notReachable.reason);
        super(`MCP server "${args.serverIdentifier}" is not reachable from the Cursor backend (${label})` + (args.notReachable.detail ? `: ${args.notReachable.detail}` : "") + ". It can be reclassified as client-placed in MCP settings.");
        this.name = "PlacementRoutingNotReachableError";
        this.serverIdentifier = args.serverIdentifier;
        this.reason = args.notReachable.reason;
        this.detail = args.notReachable.detail;
      }
    };
    PlacementRoutingNotDialedError = class extends Error {
      constructor(args) {
        super(`MCP server "${args.serverIdentifier}" is not dialed by the Cursor backend (placement ${McpPlacement[args.notDialed.placement] ?? "UNSPECIFIED"})` + (args.notDialed.detail ? `: ${args.notDialed.detail}` : ""));
        this.name = "PlacementRoutingNotDialedError";
        this.serverIdentifier = args.serverIdentifier;
        this.placement = args.notDialed.placement;
        this.detail = args.notDialed.detail;
      }
    };
  }
});
function serverIdentifierHashForLog(serverIdentifier) {
  return (0, import_node_crypto57.createHash)("sha256").update(serverIdentifier).digest("hex").slice(0, 16);
}
function conversationIdFromContext(ctx) {
  const conversationId = ctx.get(callingConversationKey)?.conversationId;
  return typeof conversationId === "string" ? conversationId : "";
}
function createTurnRuntimeCallerResolver(surfaceCaller = McpToolCaller.UNSPECIFIED) {
  return ctx => getAgentHostTurnRuntime(ctx) === "managed-local" ? McpToolCaller.AGENT_HOST_LOCAL_LOOP : surfaceCaller;
}
function resolveMcpToolCaller(caller, ctx) {
  if (caller === void 0) {
    return defaultCallerResolver(ctx);
  }
  return typeof caller === "function" ? caller(ctx) : caller;
}
function callerKindTag(caller) {
  switch (caller) {
    case McpToolCaller.IDE:
      return "ide";
    case McpToolCaller.GLASS:
      return "glass";
    case McpToolCaller.AGENT_HOST_LOCAL_LOOP:
      return "agent_host_local_loop";
    case McpToolCaller.UNSPECIFIED:
      return "unspecified";
    default:
      return "unknown";
  }
}
function connectErrorOutcome(error3) {
  switch (error3.code) {
    case Code.Unavailable:
      return "unavailable";
    case Code.ResourceExhausted:
      return "rate_limited";
    case Code.Unauthenticated:
      return "unauthenticated";
    case Code.PermissionDenied:
      return "forbidden";
    case Code.InvalidArgument:
      return "bad_request";
    case Code.Canceled:
    case Code.Aborted:
    case Code.DeadlineExceeded:
      return "aborted";
    default:
      return "error";
  }
}
function clientCallOutcomeForError(error3) {
  if (isPlacementRoutingNeedsAuthError(error3)) {
    return "needs_auth";
  }
  if (isPlacementRoutingNotReachableError(error3)) {
    return "not_reachable";
  }
  if (error3 instanceof McpToolNotFoundError) {
    return "tool_not_found";
  }
  if (error3 instanceof McpServerNotFoundError) {
    return "server_not_found";
  }
  if (error3 instanceof ConnectError) {
    return connectErrorOutcome(error3);
  }
  return "error";
}
function clientCallOutcomeForResult(result) {
  return result.isError === true ? "tool_error" : "success";
}
function providerHostTagForRow(row) {
  return mcpClientMetricProviderHostTag(row.url);
}
function providerHostTagForClient(client) {
  const config2 = client?.config;
  if (config2 === void 0) {
    return "unknown";
  }
  return "url" in config2 ? mcpClientMetricProviderHostTag(config2.url) : "stdio";
}
function connectCodeReason(code) {
  switch (code) {
    case Code.Canceled:
      return "connect_canceled";
    case Code.Unknown:
      return "connect_unknown";
    case Code.InvalidArgument:
      return "connect_invalid_argument";
    case Code.DeadlineExceeded:
      return "connect_deadline_exceeded";
    case Code.NotFound:
      return "connect_not_found";
    case Code.AlreadyExists:
      return "connect_already_exists";
    case Code.PermissionDenied:
      return "connect_permission_denied";
    case Code.ResourceExhausted:
      return "connect_resource_exhausted";
    case Code.FailedPrecondition:
      return "connect_failed_precondition";
    case Code.Aborted:
      return "connect_aborted";
    case Code.OutOfRange:
      return "connect_out_of_range";
    case Code.Unimplemented:
      return "connect_unimplemented";
    case Code.Internal:
      return "connect_internal";
    case Code.Unavailable:
      return "connect_unavailable";
    case Code.DataLoss:
      return "connect_data_loss";
    case Code.Unauthenticated:
      return "connect_unauthenticated";
    default:
      return "connect_other";
  }
}
function routedCallReasonForResult(result) {
  switch (result.result.case) {
    case "success":
    case "approved":
      return "none";
    case "error":
      if (result.result.value.needsAuth === true) {
        return "server_needs_auth";
      }
      return isTimeoutErrorMessage(result.result.value.error) ? "server_timeout" : "server_error";
    case "rejected":
      return "server_rejected";
    case "permissionDenied":
      return "server_permission_denied";
    case "toolNotFound":
      return "server_tool_not_found";
    case "serverNotFound":
      return "server_row_not_found";
    case void 0:
      return "server_empty_outcome";
    default:
      return "server_unknown_outcome";
  }
}
function routedCallReasonForOutcome(outcome) {
  switch (outcome.outcome.case) {
    case "result":
      return routedCallReasonForResult(outcome.outcome.value);
    case "needsAuth":
      return "server_needs_auth";
    case "notReachable":
      return "server_not_reachable";
    case "notRoutable":
      return "server_not_routable";
    case "notDialed":
      return "server_not_dialed";
    case void 0:
      return "server_empty_outcome";
    default:
      return "server_unknown_outcome";
  }
}
function clientCallReasonForError(error3) {
  if (error3 instanceof ConnectError) {
    return notSentNetworkErrorCode(error3) !== void 0 ? "not_sent" : connectCodeReason(error3.code);
  }
  if (isPlacementRoutingNeedsAuthError(error3)) {
    return "needs_auth";
  }
  if (isPlacementRoutingNotReachableError(error3)) {
    return "not_reachable";
  }
  if (error3 instanceof McpToolNotFoundError) {
    return "tool_not_found";
  }
  if (error3 instanceof McpServerNotFoundError) {
    return "server_not_found";
  }
  if (!(error3 instanceof Error)) {
    return "exception";
  }
  if (error3.name === "AbortError") {
    return "abort";
  }
  return isTimeoutErrorMessage(error3.message) ? "timeout" : "exception";
}
function recordMcpToolClientCall(args) {
  const callerKind = callerKindTag(args.caller);
  const durationMs2 = Math.round(args.durationMs);
  if (args.placement === "server") {
    logger149.info(args.ctx, ROUTED_MCP_TOOL_CALL_MESSAGE, {
      toolCallId: args.toolCallId,
      conversationId: args.conversationId,
      ...(args.requestId === void 0 ? {} : {
        requestId: args.requestId
      }),
      serverIdentifierHash: serverIdentifierHashForLog(args.serverIdentifier),
      providerHost: args.providerHost,
      callerKind,
      outcome: args.outcome,
      reason: args.reason,
      durationMs: durationMs2,
      elicitationCount: args.elicitationCount,
      notSentRetries: args.notSentRetries ?? 0
    });
  }
  if (args.metrics === void 0) {
    return;
  }
  try {
    args.metrics.distribution({
      stat: MCP_TOOL_CLIENT_CALL_DURATION_STAT,
      value: durationMs2,
      tags: {
        placement: args.placement,
        outcome: args.outcome,
        reason: args.reason,
        caller_kind: callerKind,
        provider_host: args.providerHost,
        ...(args.placement === "server" ? {
          not_sent_retries: String(args.notSentRetries ?? 0)
        } : {})
      }
    });
  } catch (error3) {
    logger149.warn(args.ctx, "MCP client call metrics sink threw", {
      error: error3
    });
  }
}
function recordMcpToolGrpcAttempt(args) {
  if (!(args.error instanceof ConnectError) || args.metrics?.increment === void 0) {
    return;
  }
  const labels = mcpToolGrpcAttemptLabels({
    transport: mcpToolDialTransport({
      url: args.serverUrl
    }),
    notSent: notSentNetworkErrorCode(args.error) !== void 0,
    code: connectCodeReason(args.error.code)
  });
  try {
    args.metrics.increment({
      stat: MCP_TOOL_ATTEMPT_METRIC,
      tags: {
        error_class: labels.error_class,
        error_code: labels.error_code,
        transport: labels.transport
      }
    });
  } catch {}
}
function recordPlacementListingWait(args) {
  if (args.metrics === void 0) {
    return;
  }
  try {
    args.metrics.distribution({
      stat: MCP_PLACEMENT_LISTING_WAIT_STAT,
      value: args.waitedMs,
      tags: {
        trigger: args.trigger,
        outcome: args.outcome
      }
    });
  } catch (error3) {
    logger149.warn(args.ctx, "MCP placement listing wait metrics sink threw", {
      error: error3
    });
  }
}
var import_node_crypto57, logger149, MCP_TOOL_CLIENT_CALL_DURATION_STAT, ROUTED_MCP_TOOL_CALL_MESSAGE, callingConversationKey, defaultCallerResolver, MCP_PLACEMENT_LISTING_WAIT_STAT;
var init_call_observability = __esm({
  "../placement-routing-mcp/dist/call-observability.js"() {
    "use strict";

    import_node_crypto57 = require("node:crypto");
    init_runtime();
    init_dist();
    init_dist29();
    init_dist25();
    init_mcp_tool_pb2();
    init_esm3();
    init_errors9();
    logger149 = createLogger("placement-routing-mcp:call");
    MCP_TOOL_CLIENT_CALL_DURATION_STAT = "mcp_tool.client_call.duration_ms";
    ROUTED_MCP_TOOL_CALL_MESSAGE = "Routed MCP tool call";
    callingConversationKey = createKey(Symbol.for("cursor.agentStreamMetadata"), void 0);
    defaultCallerResolver = createTurnRuntimeCallerResolver();
    MCP_PLACEMENT_LISTING_WAIT_STAT = "mcp_tool.placement_listing.wait_ms";
  }
});
function parseRequestedSchema(requestedSchemaJson) {
  if (requestedSchemaJson.length === 0) {
    return EMPTY_OBJECT_SCHEMA;
  }
  try {
    const parsed = JSON.parse(requestedSchemaJson);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return EMPTY_OBJECT_SCHEMA;
    }
    const record3 = parsed;
    const properties = record3.properties;
    return {
      type: "object",
      properties: properties !== null && typeof properties === "object" && !Array.isArray(properties) ? properties : {},
      ...(Array.isArray(record3.required) && record3.required.every(value => typeof value === "string") ? {
        required: record3.required
      } : {})
    };
  } catch {
    return EMPTY_OBJECT_SCHEMA;
  }
}
function toProtoElicitationAction(action) {
  switch (action) {
    case "accept":
      return McpElicitationResponse_Action2.ACCEPT;
    case "decline":
      return McpElicitationResponse_Action2.DECLINE;
    case "cancel":
      return McpElicitationResponse_Action2.CANCEL;
  }
}
async function answerElicitation(args) {
  let response;
  if (args.elicitationProvider === void 0) {
    response = new McpElicitationResponse2({
      action: McpElicitationResponse_Action2.CANCEL
    });
  } else {
    try {
      const answer = await args.elicitationProvider.elicit({
        message: args.request.message,
        requestedSchema: parseRequestedSchema(args.request.requestedSchemaJson)
      }, {
        signal: args.signal
      });
      response = new McpElicitationResponse2({
        action: toProtoElicitationAction(answer.action),
        content: answer.action === "accept" && answer.content !== void 0 ? Struct.fromJson(answer.content) : void 0
      });
    } catch (error3) {
      logger150.warn(args.ctx, "MCP elicitation provider failed; cancelling", {
        toolCallId: args.toolCallId,
        requestId: args.request.requestId,
        error: error3
      });
      response = new McpElicitationResponse2({
        action: McpElicitationResponse_Action2.CANCEL
      });
    }
  }
  if (args.signal.aborted) {
    logger150.debug(args.ctx, "Dropping elicitation answer for a closed form", {
      toolCallId: args.toolCallId,
      requestId: args.request.requestId
    });
    return;
  }
  try {
    await args.client.respondToMcpElicitation(new RespondToMcpElicitationRequest({
      toolCallId: args.toolCallId,
      requestId: args.request.requestId,
      response
    }));
  } catch (error3) {
    logger150.warn(args.ctx, "RespondToMcpElicitation failed", {
      toolCallId: args.toolCallId,
      requestId: args.request.requestId,
      error: error3
    });
  }
}
function contentFromMcpResultSuccess(success) {
  const content = [];
  for (const item of success.content) {
    switch (item.content.case) {
      case "text":
        {
          const {
            text: text4,
            outputLocation
          } = item.content.value;
          content.push({
            type: "text",
            text: outputLocation !== void 0 && text4.length === 0 ? `[output of ${outputLocation.sizeBytes} bytes exceeded the inline limit and was not returned]` : text4
          });
          break;
        }
      case "image":
        content.push({
          type: "image",
          data: Buffer.from(item.content.value.data).toString("base64"),
          mimeType: item.content.value.mimeType || void 0
        });
        break;
      case void 0:
        break;
    }
  }
  return content;
}
function mcpResultToToolResult(serverIdentifier, result) {
  switch (result.result.case) {
    case "success":
      return {
        content: contentFromMcpResultSuccess(result.result.value),
        isError: result.result.value.isError,
        structuredContent: result.result.value.structuredContent !== void 0 ? result.result.value.structuredContent.toJson() : void 0
      };
    case "approved":
      return {
        content: [],
        isError: false
      };
    case "error":
      if (result.result.value.needsAuth === true) {
        throw new PlacementRoutingNeedsAuthError({
          serverIdentifier,
          servedBy: McpServedBy.CURSOR,
          detail: result.result.value.error
        });
      }
      throw new Error(result.result.value.error);
    case "rejected":
      throw new Error(result.result.value.reason ? `Tool rejected: ${result.result.value.reason}` : "Tool rejected");
    case "permissionDenied":
      throw new Error(`Permission denied: ${result.result.value.error}`);
    case "toolNotFound":
      throw new McpToolNotFoundError(result.result.value.name, [...result.result.value.availableTools]);
    case "serverNotFound":
      throw new McpServerNotFoundError(result.result.value.name, [...result.result.value.availableServers]);
    case void 0:
      throw new Error(`CallMcpTool returned an empty result for MCP server "${serverIdentifier}"`);
  }
}
function callMcpToolOutcomeToToolResult(serverIdentifier, outcome) {
  switch (outcome.outcome.case) {
    case "result":
      return mcpResultToToolResult(serverIdentifier, outcome.outcome.value);
    case "needsAuth":
      throw new PlacementRoutingNeedsAuthError({
        serverIdentifier,
        servedBy: outcome.outcome.value.servedBy,
        detail: outcome.outcome.value.detail
      });
    case "notReachable":
      throw new PlacementRoutingNotReachableError({
        serverIdentifier,
        notReachable: outcome.outcome.value
      });
    case "notRoutable":
      throw new Error(`MCP server "${serverIdentifier}" is served by a backend this service cannot execute against` + (outcome.outcome.value.detail ? `: ${outcome.outcome.value.detail}` : ""));
    case "notDialed":
      throw new PlacementRoutingNotDialedError({
        serverIdentifier,
        notDialed: outcome.outcome.value
      });
    case void 0:
      throw new Error(`CallMcpTool returned an empty outcome for MCP server "${serverIdentifier}"`);
  }
}
function sleepWithTimer(ms2) {
  return new Promise(resolve31 => setTimeout(resolve31, ms2));
}
async function callServerPlacedTool(args) {
  const serverIdentifier = args.request.serverIdentifier;
  const streamDone = new AbortController();
  const openForms = new Map();
  let outcome;
  for (let retry2 = 0;; retry2++) {
    let eventsReceived = 0;
    try {
      const stream3 = args.requestId === void 0 ? args.client.callMcpTool(args.request) : args.client.callMcpTool(args.request, {
        headers: {
          "x-request-id": args.requestId
        }
      });
      for await (const event of stream3) {
        eventsReceived += 1;
        const response = event;
        switch (response.event.case) {
          case "progress":
            {
              const value = response.event.value;
              args.onProgress?.({
                progress: value.progress,
                total: value.total,
                message: value.message
              });
              break;
            }
          case "elicitationRequest":
            {
              args.onElicitationRequest?.();
              const requestId = response.event.value.requestId;
              const form = new AbortController();
              openForms.set(requestId, form);
              answerElicitation({
                ctx: args.ctx,
                client: args.client,
                toolCallId: args.request.toolCallId,
                request: response.event.value,
                elicitationProvider: args.elicitationProvider,
                signal: AbortSignal.any([streamDone.signal, form.signal])
              }).finally(() => {
                if (openForms.get(requestId) === form) {
                  openForms.delete(requestId);
                }
              }).catch(() => {});
              break;
            }
          case "elicitationClosed":
            openForms.get(response.event.value.requestId)?.abort();
            openForms.delete(response.event.value.requestId);
            break;
          case "outcome":
            outcome = response.event.value;
            break;
          case void 0:
            break;
        }
      }
      break;
    } catch (error3) {
      const notSentCode = eventsReceived === 0 ? notSentNetworkErrorCode(error3) : void 0;
      const delayMs = notSentCode === void 0 ? void 0 : NOT_SENT_RETRY_DELAYS_MS[retry2];
      if (notSentCode !== void 0 && delayMs !== void 0) {
        logger150.info(args.ctx, "Resending a CallMcpTool request that never left this machine", {
          serverIdentifier,
          toolCallId: args.request.toolCallId,
          ...(args.requestId === void 0 ? {} : {
            requestId: args.requestId
          }),
          attempt: retry2 + 1,
          errorCode: notSentCode,
          delayMs
        });
        args.onNotSentRetry?.({
          attempt: retry2 + 1,
          errorCode: notSentCode
        });
        await (args.sleep ?? sleepWithTimer)(delayMs);
        continue;
      }
      streamDone.abort();
      logger150.warn(args.ctx, "CallMcpTool stream failed", {
        serverIdentifier,
        toolCallId: args.request.toolCallId,
        ...(args.requestId === void 0 ? {} : {
          requestId: args.requestId
        }),
        openElicitations: openForms.size,
        notSentRetries: retry2,
        error: error3
      });
      throw error3;
    }
  }
  streamDone.abort();
  if (outcome === void 0) {
    args.onFailureReason?.("stream_no_outcome");
    throw new Error(`CallMcpTool stream for MCP server "${serverIdentifier}" ended without an outcome`);
  }
  const reason = routedCallReasonForOutcome(outcome);
  if (reason !== "none") {
    args.onFailureReason?.(reason);
  }
  return callMcpToolOutcomeToToolResult(serverIdentifier, outcome);
}
var logger150, NOT_SENT_RETRY_DELAYS_MS, EMPTY_OBJECT_SCHEMA;
var init_call_mcp_tool = __esm({
  "../placement-routing-mcp/dist/call-mcp-tool.js"() {
    "use strict";

    init_dist();
    init_dist29();
    init_dashboard_pb();
    init_mcp_tool_pb2();
    init_esm2();
    init_call_observability();
    init_errors9();
    logger150 = createLogger("placement-routing-mcp:call");
    NOT_SENT_RETRY_DELAYS_MS = [500, 2e3];
    EMPTY_OBJECT_SCHEMA = {
      type: "object",
      properties: {}
    };
  }
});
function canonicalUrl(url2) {
  return url2.trim().length === 0 ? void 0 : normalizeMcpServerUrl(url2);
}
function bindServerPlacedRows(rows, locals) {
  const bindingByRow = new Map();
  const unboundByRow = new Map();
  const localReasons = new Map();
  const claimed = new Set();
  const urlRows = [];
  const targetSlots = new Map();
  for (const row of rows) {
    const key = row.rowServerIdentifier || row.serverIdentifier;
    const current = targetSlots.get(key);
    if (current === void 0 || current.serverIdentifier !== key && row.serverIdentifier === key) {
      targetSlots.set(key, row);
    }
  }
  const targets = [];
  for (const row of rows) {
    if (targetSlots.get(row.rowServerIdentifier || row.serverIdentifier) === row) {
      targets.push(row);
    } else {
      unboundByRow.set(row, {
        row,
        reason: "duplicate_slot"
      });
    }
  }
  for (const row of targets) {
    const byIdentifier = locals.filter(local2 => !claimed.has(local2) && !localReasons.has(local2) && (local2.identifier === row.rowServerIdentifier || local2.identifier === row.serverIdentifier));
    if (byIdentifier.length === 0) {
      urlRows.push(row);
      continue;
    }
    const rowUrl = canonicalUrl(row.url);
    const agreeing = rowUrl === void 0 ? [] : byIdentifier.filter(local2 => canonicalUrl(local2.serverUrl) === rowUrl);
    if (agreeing.length === 0) {
      unboundByRow.set(row, {
        row,
        reason: "url_mismatch"
      });
      for (const local2 of byIdentifier) {
        localReasons.set(local2, "url_mismatch");
      }
      continue;
    }
    const local = agreeing[0];
    claimed.add(local);
    bindingByRow.set(row, {
      row,
      local,
      matchedBy: "identifier",
      rpcServerUrl: row.url
    });
  }
  for (const row of urlRows) {
    const rowUrl = canonicalUrl(row.url);
    if (rowUrl === void 0) {
      unboundByRow.set(row, {
        row,
        reason: "row_has_no_url"
      });
      continue;
    }
    const candidates = locals.filter(local => !claimed.has(local) && localReasons.get(local) !== "url_mismatch" && canonicalUrl(local.serverUrl) === rowUrl);
    if (candidates.length === 0) {
      unboundByRow.set(row, {
        row,
        reason: "no_local_match"
      });
      continue;
    }
    if (candidates.length > 1) {
      unboundByRow.set(row, {
        row,
        reason: "ambiguous_url",
        candidates: candidates.map(local => local.identifier)
      });
      for (const local of candidates) {
        localReasons.set(local, "ambiguous_url");
      }
      continue;
    }
    claimed.add(candidates[0]);
    bindingByRow.set(row, {
      row,
      local: candidates[0],
      matchedBy: "url",
      rpcServerUrl: row.url
    });
  }
  const bindings = [];
  const unboundRows = [];
  for (const row of rows) {
    const binding = bindingByRow.get(row);
    if (binding) {
      bindings.push(binding);
      continue;
    }
    const unbound = unboundByRow.get(row);
    if (unbound) {
      unboundRows.push(unbound);
    }
  }
  const unboundLocals = [];
  for (const local of locals) {
    if (claimed.has(local)) {
      continue;
    }
    unboundLocals.push({
      local,
      reason: localReasons.get(local) ?? "no_row"
    });
  }
  return {
    bindings,
    unboundRows,
    unboundLocals
  };
}
var init_grant_migration_binding = __esm({
  "../mcp-core/dist/oauth/grant-migration-binding.js"() {
    "use strict";

    init_mcp_url_utils();
  }
});
function keptOutcome(response) {
  const outcome = response.outcome;
  switch (outcome.case) {
    case "invalidGrant":
      return {
        kind: "kept",
        reason: "invalid_grant",
        detail: outcome.value.detail,
        retryable: false
      };
    case "reuseDetected":
      return {
        kind: "kept",
        reason: "reuse_detected",
        detail: outcome.value.detail,
        retryable: false
      };
    case "providerError":
      return {
        kind: "kept",
        reason: "provider_error",
        detail: outcome.value.detail,
        retryable: true
      };
    case "rejectedGrokRow":
      return {
        kind: "kept",
        reason: "rejected_grok_row",
        detail: "",
        retryable: false
      };
    case "notImplemented":
      return {
        kind: "kept",
        reason: "not_implemented",
        detail: outcome.value.method,
        retryable: true
      };
    case "persistFailed":
      return {
        kind: "kept",
        reason: "persist_failed",
        detail: outcome.value.detail,
        retryable: false
      };
    case "rejectedClientPlaced":
      return {
        kind: "kept",
        reason: "rejected_client_placed",
        detail: "",
        retryable: true
      };
    default:
      return {
        kind: "kept",
        reason: "unknown_outcome",
        detail: outcome.case ?? "",
        retryable: true
      };
  }
}
function bindGrants(rows, grants) {
  const locals = grants.map(ref => ({
    identifier: ref.serverIdentifier,
    serverUrl: ref.serverUrl,
    ref
  }));
  const bindingRows = rows.map(row => ({
    serverIdentifier: row.serverIdentifier,
    rowServerIdentifier: row.rowServerIdentifier,
    url: row.url ?? "",
    row
  }));
  const result = bindServerPlacedRows(bindingRows, locals);
  const bindings = new Map();
  for (const binding of result.bindings) {
    bindings.set(binding.local.ref, {
      row: binding.row.row
    });
  }
  for (const unbound of result.unboundLocals) {
    bindings.set(unbound.local.ref, {
      skipped: unbound.reason === "no_row" ? "not_server_placed" : unbound.reason
    });
  }
  return bindings;
}
async function migrateOne(options2, ref, row) {
  if (options2.exhausted?.has(ref.authStorageKey)) {
    return {
      kind: "skipped",
      reason: "already_attempted"
    };
  }
  try {
    await options2.disconnect(ref);
  } catch (error3) {
    return {
      kind: "disconnect_failed",
      error: error3
    };
  }
  if (options2.stillServerPlaced?.(row) === false) {
    return {
      kind: "skipped",
      reason: "not_server_placed"
    };
  }
  const tokens = await options2.store.loadTokens(ref.authStorageKey);
  const refreshToken = tokens?.refresh_token;
  if (refreshToken === void 0 || refreshToken.length === 0) {
    return {
      kind: "skipped",
      reason: "no_refresh_token"
    };
  }
  const clientInformation = await options2.store.loadClientInformation(ref.authStorageKey);
  if (clientInformation === void 0) {
    return {
      kind: "skipped",
      reason: "no_client_information"
    };
  }
  let response;
  try {
    response = await options2.client.migrateMcpOAuthGrant(new MigrateMcpOAuthGrantRequest({
      serverUrl: row.url,
      refreshToken,
      clientInformation: new McpOAuthStoredClientInfo({
        clientId: clientInformation.client_id,
        clientSecret: clientInformation.client_secret,
        redirectUris: [...(clientInformation.redirect_uris ?? [])]
      })
    }));
  } catch (error3) {
    return {
      kind: "rpc_failed",
      error: error3
    };
  }
  switch (response.outcome.case) {
    case "migrated":
      await options2.store.deleteCredentials(ref.authStorageKey);
      return {
        kind: "migrated"
      };
    case "serverCopyKept":
      await options2.store.deleteCredentials(ref.authStorageKey);
      return {
        kind: "server_copy_kept"
      };
    default:
      {
        const kept = keptOutcome(response);
        if (!kept.retryable) {
          options2.exhausted?.add(ref.authStorageKey);
        }
        return kept;
      }
  }
}
async function migrateGrantsForServerPlaced(ctx, options2) {
  const results = [];
  const bindings = options2.migrationEnabled ? bindGrants(options2.serverPlacedRows, options2.grants) : void 0;
  for (const ref of options2.grants) {
    if (bindings === void 0) {
      results.push({
        ref,
        outcome: {
          kind: "skipped",
          reason: "migration_disabled"
        }
      });
      continue;
    }
    const binding = bindings.get(ref) ?? {
      skipped: "not_server_placed"
    };
    if ("skipped" in binding) {
      if (binding.skipped === "url_mismatch") {
        logger151.warn(ctx, "MCP grant not migrated: local definition names a server-placed row but dials a different URL", {
          serverIdentifierHash: serverIdentifierHashForLog(ref.serverIdentifier)
        });
      }
      results.push({
        ref,
        outcome: {
          kind: "skipped",
          reason: binding.skipped
        }
      });
      continue;
    }
    const outcome = await migrateOne(options2, ref, binding.row);
    if (outcome.kind === "rpc_failed" || outcome.kind === "disconnect_failed") {
      logger151.warn(ctx, "MCP grant migration step failed; keeping the local record", {
        serverIdentifierHash: serverIdentifierHashForLog(ref.serverIdentifier),
        step: outcome.kind,
        error: outcome.error
      });
    } else {
      logger151.info(ctx, "MCP grant migration outcome", {
        serverIdentifierHash: serverIdentifierHashForLog(ref.serverIdentifier),
        outcome: outcome.kind,
        ...("reason" in outcome ? {
          reason: outcome.reason
        } : {})
      });
    }
    results.push({
      ref,
      outcome
    });
  }
  return results;
}
var logger151;
var init_grant_migration = __esm({
  "../placement-routing-mcp/dist/grant-migration.js"() {
    "use strict";

    init_dist();
    init_grant_migration_binding();
    init_mcp_pb2();
    init_mcp_tool_pb2();
    init_call_observability();
    logger151 = createLogger("placement-routing-mcp:grant-migration");
  }
});
function mcpAuthToolNameFor(serverIdentifier) {
  return `${serverIdentifier}-${MCP_AUTH_TOOL_NAME3}`;
}
function createMcpAuthToolDefinition(args) {
  return {
    clientKey: args.serverIdentifier,
    providerIdentifier: args.serverName,
    ...(args.plugin === void 0 ? {} : {
      plugin: args.plugin
    }),
    ...(args.marketplace === void 0 ? {} : {
      marketplace: args.marketplace
    }),
    ...(args.pluginId === void 0 ? {} : {
      pluginId: args.pluginId
    }),
    ...(args.marketplaceId === void 0 ? {} : {
      marketplaceId: args.marketplaceId
    }),
    toolName: MCP_AUTH_TOOL_NAME3,
    name: mcpAuthToolNameFor(args.serverIdentifier),
    description: MCP_AUTH_TOOL_DESCRIPTION,
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    }
  };
}
function isMcpAuthToolDefinition(tool) {
  return tool.toolName === MCP_AUTH_TOOL_NAME3;
}
var MCP_AUTH_TOOL_NAME3, MCP_AUTH_TOOL_DESCRIPTION;
var init_mcp_auth_tool = __esm({
  "../placement-routing-mcp/dist/mcp-auth-tool.js"() {
    "use strict";

    MCP_AUTH_TOOL_NAME3 = "mcp_auth";
    MCP_AUTH_TOOL_DESCRIPTION = "Authenticate this MCP server. Call it with empty arguments when the server reports needsAuth or a tool call fails with an authentication error, then retry the original request.";
  }
});
var McpToolService;
var init_mcp_tool_connect = __esm({
  "../proto/dist/generated/aiserver/v1/mcp_tool_connect.js"() {
    "use strict";

    init_mcp_tool_pb2();
    init_esm2();
    McpToolService = {
      typeName: "aiserver.v1.McpToolService",
      methods: {
        listMcpTools: {
          name: "ListMcpTools",
          I: ListMcpToolsRequest,
          O: ListMcpToolsResponse,
          kind: MethodKind.Unary
        },
        callMcpTool: {
          name: "CallMcpTool",
          I: CallMcpToolRequest,
          O: CallMcpToolResponse,
          kind: MethodKind.ServerStreaming
        },
        respondToMcpElicitation: {
          name: "RespondToMcpElicitation",
          I: RespondToMcpElicitationRequest,
          O: RespondToMcpElicitationResponse,
          kind: MethodKind.Unary
        },
        migrateMcpOAuthGrant: {
          name: "MigrateMcpOAuthGrant",
          I: MigrateMcpOAuthGrantRequest,
          O: MigrateMcpOAuthGrantResponse,
          kind: MethodKind.Unary
        },
        setMcpServerPlacement: {
          name: "SetMcpServerPlacement",
          I: SetMcpServerPlacementRequest,
          O: SetMcpServerPlacementResponse,
          kind: MethodKind.Unary
        },
        addMcpServer: {
          name: "AddMcpServer",
          I: AddMcpServerRequest,
          O: AddMcpServerResponse,
          kind: MethodKind.Unary
        },
        updateMcpServer: {
          name: "UpdateMcpServer",
          I: UpdateMcpServerRequest,
          O: UpdateMcpServerResponse,
          kind: MethodKind.Unary
        },
        deleteMcpServer: {
          name: "DeleteMcpServer",
          I: DeleteMcpServerRequest,
          O: DeleteMcpServerResponse,
          kind: MethodKind.Unary
        },
        setMcpServerEnabled: {
          name: "SetMcpServerEnabled",
          I: SetMcpServerEnabledRequest,
          O: SetMcpServerEnabledResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});
function canonicalMcpServerUrl(url2) {
  if (url2 === void 0 || url2.trim().length === 0) {
    return void 0;
  }
  return normalizeMcpServerUrl(url2);
}
function normalizeStatus(status) {
  switch (status) {
    case "connected":
    case "needsAuth":
    case "error":
    case "loading":
      return status;
    default:
      return "loading";
  }
}