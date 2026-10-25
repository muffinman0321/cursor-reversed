function normalizeMcpArgumentsToInputSchema(args, inputSchema, options2 = {}) {
  if (!isObject3(inputSchema)) {
    return {
      arguments: args,
      renamedKeys: 0,
      enumValues: 0,
      stringifiedObjects: 0,
      envelope: void 0,
      missingRequired: [],
      undeclaredKeys: Object.keys(args ?? {}),
      unmatchedRenames: [],
      scalarArrayWraps: [],
      automaticFixes: []
    };
  }
  const counts = {
    renamedKeys: 0,
    enumValues: 0
  };
  let shaped = args === void 0 ? void 0 : normalizeObject(args, inputSchema, counts);
  let stringifiedObjects = 0;
  let envelope;
  if (shaped !== void 0) {
    const reshaped = reshapeToSchema(shaped, inputSchema);
    stringifiedObjects = reshaped.stringifiedObjects;
    envelope = reshaped.envelope;
    shaped = envelope === "unwrapped" ? normalizeObject(reshaped.value, inputSchema, counts) : reshaped.value;
  }
  const renamed = withUnmatchedRenames({
    value: shaped,
    schema: inputSchema,
    options: options2
  });
  const {
    renames
  } = renamed;
  const {
    value,
    wrapped
  } = withScalarArrayWraps({
    value: renamed.value,
    schema: inputSchema,
    options: options2
  });
  const sent = value ?? {};
  const properties = isObject3(inputSchema.properties) ? inputSchema.properties : {};
  return {
    arguments: value,
    ...counts,
    stringifiedObjects,
    envelope,
    missingRequired: missingRequiredKeys(sent, inputSchema),
    undeclaredKeys: Object.keys(sent).filter(key => !Object.hasOwn(properties, key)),
    unmatchedRenames: renames.map(rename5 => `${rename5.from}->${rename5.to}`),
    scalarArrayWraps: wrapped,
    automaticFixes: [...renames.map(rename5 => rename5.kind), ...wrapped.map(() => "scalar_array_wrap")]
  };
}
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseJsonOrUndefined(text4) {
  let value;
  try {
    value = JSON.parse(text4);
  } catch {
    value = void 0;
  }
  return value;
}
function argKindOf(typeName) {
  return KINDS.find(kind => kind === typeName) ?? "other";
}
function finiteNumberFrom(value, spelling) {
  if (!spelling.test(value)) return void 0;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : void 0;
}
function integerFrom(value) {
  const parsed = finiteNumberFrom(value, INTEGER_SPELLING);
  return parsed !== void 0 && Number.isSafeInteger(parsed) ? parsed : void 0;
}
function reEscapeControlCharacters(text4) {
  let out = "";
  let inString = false;
  let escaped = false;
  for (const char of text4) {
    const code = char.charCodeAt(0);
    if (!inString) {
      inString = char === '"';
      out += char;
    } else if (escaped) {
      escaped = false;
      out += char;
    } else if (char === "\\") {
      escaped = true;
      out += char;
    } else if (char === '"') {
      inString = false;
      out += char;
    } else if (code < 32) {
      out += CONTROL_CHARACTER_ESCAPES.get(char) ?? `\\u${code.toString(16).padStart(4, "0")}`;
    } else {
      out += char;
    }
  }
  return out;
}
function parseJsonContainer(value) {
  const strict = parseJsonOrUndefined(value);
  if (strict !== void 0) return strict;
  const trimmed = value.trim();
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) return void 0;
  return parseJsonOrUndefined(reEscapeControlCharacters(trimmed));
}
function coerceStringArg(kinds, value, coerceParsed) {
  if (kinds.has("string")) return value;
  if (kinds.has("null") && NULL_SPELLINGS.has(value)) return null;
  const asBoolean = kinds.has("boolean") ? BOOLEAN_SPELLINGS.get(value) : void 0;
  if (asBoolean !== void 0) return asBoolean;
  const asInteger = kinds.has("integer") ? integerFrom(value) : void 0;
  if (asInteger !== void 0) return asInteger;
  const asNumber = kinds.has("number") ? finiteNumberFrom(value, NUMBER_SPELLING) : void 0;
  if (asNumber !== void 0) return asNumber;
  if (!kinds.has("object") && !kinds.has("array")) return value;
  const parsed = parseJsonContainer(value);
  if (Array.isArray(parsed) ? kinds.has("array") : isRecord3(parsed) && kinds.has("object")) {
    return coerceParsed(parsed);
  }
  return value;
}
function coerceEntries(value, schemaFor, coerce2) {
  const entries = Object.entries(value);
  const next = entries.map(([key, entry]) => {
    const entrySchema = schemaFor(key);
    return [key, entrySchema === void 0 ? entry : coerce2(entrySchema, entry)];
  });
  return next.some(([, coerced], index) => coerced !== entries[index]?.[1]) ? Object.fromEntries(next) : value;
}
function kindsOf(property) {
  const type2 = isRecord3(property) ? property.type : void 0;
  const names3 = Array.isArray(type2) ? type2 : [type2];
  return new Set(names3.map(argKindOf));
}
function coerceArgsToJsonSchema(schema2, args) {
  const properties = isRecord3(schema2) ? schema2.properties : void 0;
  if (!isRecord3(properties)) return args;
  return coerceEntries(args, key => Object.hasOwn(properties, key) ? properties[key] : void 0, (property, value) => typeof value === "string" ? coerceStringArg(kindsOf(property), value, parsed => parsed) : value);
}
function normalizeAndCoerceMcpArguments({
  args,
  inputSchema,
  options: options2 = {}
}) {
  const normalization = normalizeMcpArgumentsToInputSchema(args, inputSchema, options2);
  const normalized = normalization.arguments;
  return {
    arguments: normalized === void 0 ? void 0 : coerceArgsToJsonSchema(inputSchema, normalized),
    normalization
  };
}
var TYPE_CHECKS, RENAMEABLE_KEY, KINDS, BOOLEAN_SPELLINGS, NULL_SPELLINGS, INTEGER_SPELLING, NUMBER_SPELLING, CONTROL_CHARACTER_ESCAPES;
var init_mcp_argument_schema_normalization = __esm({
  "../agent/dist/tools/mcp/mcp-argument-schema-normalization.js"() {
    "use strict";

    TYPE_CHECKS = new Map([["string", value => typeof value === "string"], ["integer", value => typeof value === "number" && Number.isInteger(value)], ["number", value => typeof value === "number"], ["boolean", value => typeof value === "boolean"], ["array", value => Array.isArray(value)], ["object", value => isObject3(value)]]);
    RENAMEABLE_KEY = /^[A-Za-z_@][A-Za-z0-9_.-]{0,63}$/;
    KINDS = ["string", "boolean", "integer", "number", "object", "array", "null"];
    BOOLEAN_SPELLINGS = new Map([["true", true], ["false", false], ["True", true], ["False", false]]);
    NULL_SPELLINGS = new Set(["null", "None"]);
    INTEGER_SPELLING = /^[+-]?\d+$/;
    NUMBER_SPELLING = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;
    CONTROL_CHARACTER_ESCAPES = new Map([["\n", "\\n"], ["\r", "\\r"], ["	", "\\t"]]);
  }
});
function normalizeToolName(toolName) {
  return toolName.trim().toLowerCase().replaceAll("_", "");
}
function isMcpInvocationToolName(toolName) {
  return MCP_INVOCATION_TOOL_NAMES.has(normalizeToolName(toolName));
}
var MCP_AUTH_VIRTUAL_TOOL_NAME, MCP_INVOCATION_TOOL_NAMES;
var init_mcp_auth_invocation = __esm({
  "../agent/dist/tools/mcp/mcp-auth-invocation.js"() {
    "use strict";

    MCP_AUTH_VIRTUAL_TOOL_NAME = "mcp_auth";
    MCP_INVOCATION_TOOL_NAMES = new Set(["callmcptool", "mcp", "calldynamictool"]);
  }
});
function boundedTextStatus(digits) {
  if (digits === void 0) return void 0;
  const status = Number(digits);
  return status >= 400 && status <= 599 ? status : void 0;
}
function firstCapturedStatus(pattern, text4) {
  const match2 = pattern.exec(text4);
  if (match2 == null) return void 0;
  return boundedTextStatus(match2.slice(1).find(digits => digits !== void 0));
}
function statusFromText(text4) {
  return firstCapturedStatus(TEXT_STATUS_PATTERN, text4) ?? firstCapturedStatus(REASON_PHRASE_STATUS_PATTERN, text4);
}
function reasonForStatus(status) {
  const reason = STATUS_REASONS.get(status);
  if (reason !== void 0) return reason;
  if (status >= 500) return "server_error";
  if (status >= 400) return "client_error";
  return void 0;
}
function reasonForCode(text4, pattern, reasons) {
  const code = pattern.exec(text4)?.[1];
  return code === void 0 ? void 0 : reasons.get(code);
}
function reasonForText(text4) {
  if (NO_DETAIL_TEXT.test(text4)) return "no_detail";
  if (OUTPUT_SCHEMA_MISMATCH.test(text4)) return "server_error";
  const structured = reasonForCode(text4, SCM_CODE_PATTERN, SCM_CODE_REASONS);
  if (structured !== void 0) return structured;
  for (const [pattern, reason] of TEXT_REASONS) {
    if (pattern.test(text4)) return reason;
  }
  return reasonForCode(text4, PLAYWRIGHT_RUN_CODE_PATTERN, PLAYWRIGHT_RUN_CODE_REASONS) ?? reasonForCode(text4, GATEWAY_CODE_PATTERN, GATEWAY_CODE_REASONS) ?? "other";
}
var TEXT_STATUS_PATTERN, REASON_PHRASE_STATUS_PATTERN, STATUS_REASONS, SCM_CODE_PATTERN, SCM_CODE_REASONS, TEXT_REASONS, PLAYWRIGHT_RUN_CODE_PATTERN, PLAYWRIGHT_RUN_CODE_REASONS, GATEWAY_CODE_PATTERN, GATEWAY_CODE_REASONS, NO_DETAIL_TEXT, OUTPUT_SCHEMA_MISMATCH;
var init_mcp_tool_error_text_reason = __esm({
  "../agent/dist/tools/mcp/mcp-tool-error-text-reason.js"() {
    "use strict";

    init_dist2();
    TEXT_STATUS_PATTERN = /\(HTTP (\d{3})\)|\bHTTP\s+(\d{3})\b|\bstatus(?:_?code|\s+code)?"?\s*[:=\s]\s*"?(\d{3})\b|"code"\s*:\s*(\d{3})\b|\bAPI(?: error)?:?\s+(\d{3})\b|:\s(\d{3}):\s|:\s(\d{3})\s[{[]|\breturned (\d{3})\b|\bfailed \((\d{3})\)|\((\d{3})\):|https?:\/\/\S+:\s(\d{3})\s/i;
    REASON_PHRASE_STATUS_PATTERN = /\((\d{3})(?: [A-Z][a-z]+)+\)/;
    STATUS_REASONS = new Map([[400, "invalid_argument"], [422, "invalid_argument"], [401, "unauthorized"], [402, "plan_limit"], [403, "forbidden"], [404, "not_found"], [410, "not_found"], [408, "timeout"], [504, "timeout"], [409, "conflict"], [413, "too_large"], [429, "rate_limited"]]);
    SCM_CODE_PATTERN = /"error"\s*:\s*"(scm_[a-z_]+)"/;
    SCM_CODE_REASONS = new Map([[REST_MCP_SCM_ERROR_CODES.notConnected, "not_connected"], [REST_MCP_SCM_ERROR_CODES.tokenUnavailable, "server_error"], [REST_MCP_SCM_ERROR_CODES.tokenRejected, "unauthorized"], [REST_MCP_SCM_ERROR_CODES.repoNotAccessible, "forbidden"], [REST_MCP_SCM_ERROR_CODES.orgBlocked, "forbidden"]]);
    TEXT_REASONS = [[/timed out|timeout|deadline exceeded|DEADLINE_EXCEEDED/i, "timeout"], [/rate.?limit|too many requests|\bquotas?\b|RESOURCE_EXHAUSTED/i, "rate_limited"], [/requires authentication|unauthenticated|unauthorized|invalid_grant|invalid (?:credentials|token)|token (?:has )?expired/i, "unauthorized"], [/permission denied|PERMISSION_DENIED|forbidden|insufficient (?:permission|scope)|access denied/i, "forbidden"], [/not found|NOT_FOUND|does not exist|no such/i, "not_found"], [/invalid argument|INVALID_ARGUMENT|invalid param|invalid value|bad request|failed precondition|FAILED_PRECONDITION|validation|MCP error -32602/i, "invalid_argument"], [/already exists|ALREADY_EXISTS|conflict/i, "conflict"], [/ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up|fetch failed|network error/i, "network"], [/internal (?:server )?error|service unavailable|bad gateway|backend error|MCP error -32603/i, "server_error"], [/\bINTERNAL\b|\bUNAVAILABLE\b/, "server_error"], [/interactive form has been shown|wait (?:silently )?for the user/i, "awaiting_user"], [/deadline ?exceeded/i, "timeout"], [/usage (?:hard )?limit|task limit|billing period|\bpaid\b|your (?:current )?plan|daily \w+ limit|insufficient plan|requires an? \w+ (?:subscription|plan)|upgrade (?:your plan|to continue)|\bcredits\b|\bupgrade\b|\bfree plan\b|record limits|NO_SUBSCRIPTION|plan does not include|subscription (?:is )?(?:not active|has expired|required)|free[ _]team/i, "plan_limit"], [/too many (?:concurrent )?(?:\w+ )?requests|REQUEST_LIMIT_EXCEEDED|\bcalls? limit/i, "rate_limited"], [/\bnot connected\b|not authenticated|\bRun `[^`]{1,80}login|log ?in first|please (?:re-?)?log ?in|not[ _]linked|no \w+ account linked|connect your \w+|not configured|\bto configure\b|no valid \w+ session/i, "not_connected"], [/not authori[sz]ed|authentication error|(?:authentication|auth|login|log-in|sign[- ]?in) (?:is )?required|requires (?:a )?(?:login|sign[- ]?in)|invalid \w+ credentials|token\b.{0,20}expired|refresh race|INVALID_AUTH|re-login|needs reconnecting|re-?authenticate|authentication is stale/i, "unauthorized"], [/(?:does not|do not|don't|doesn't) have (?:permission|access)|not accessible|\bsso_required\b|\b(?:needs|need access to additional|granted it|enable the|lacks?|lacking|without (?:a|the)|approve its|additional|admin|team) permissions?\b|\bthe permission '|permissions? "[^"]{1,80}" is needed|insufficient rights|no_permission|not allowed|(?<![a-z])restricted(?![a-z])|excluded_channel|grant \w+ access|PermissionDenied|not a member|not_in_channel|not included in the authorization|disallowed|disapproved|prohibited|privacy reasons|not permitted|must join|no access|allowlist|\bblock(?:ed|s)\b|(?:not|isn't) (?:explicitly )?granted/i, "forbidden"], [/multiple (?:\w+ ){0,2}(?:accounts|workspaces|organizations|stores|projects)|no workspace selected|specify which/i, "needs_selection"], [/too[ _]large|size limit|-byte \w+ limit|exceeded maximum size|page_limit_exceeded/i, "too_large"], [/is not available here|no callable tools|failed during live tool discovery|\bspawn \S+ ENOENT|superseded by|MCP server connection failed|Transport channel closed|client initialization error/i, "server_unavailable"], [/service (?:is )?(?:currently )?unavailable|temporarily unavailable|an error occurred\. please try again later|did not return structured content|non-JSON response|server error|try again later|right now\. please try again|unknown error|not accepting connections|unavailable|cannot read propert|bad response|crashed|is not defined|could not be satisfied|provider_failure/i, "server_error"], [/not[ _](?:yet )?supported|unsupported|(?:can't|cannot) extract|no stored bytes|(?:does not|doesn't|do not|don't) support|no rendered export|not implemented|not enabled|\bis not available\b|cannot be read as text|\bis binary\b|can't combine|cannot combine|only supports|are supported for/i, "unsupported"], [/still processing|not ready|isn't ready|try again (?:shortly|in)|being processed|\bpreparing\b/i, "not_ready"], [/GraphQL errors|MALFORMED_QUERY|SYNTAX_ERROR|ZodError|invalid_type|invalid_union|unrecognized_keys/i, "invalid_argument"], [/doesn't exist|could not find|(?:could|cannot|can't) (?:not )?be found|found no \w+|\bno (?:\S+ ){0,4}(?:was )?found|\bno matching\b|\bno \w+ (?:or \w+ )?exists|has been deleted|no longer (?:active|exists|available)/i, "not_found"], [/\binvalid(?:\b|_)|\brequired\b|\brequires\b|\bmissing(?:\b|_)|\b(?:not|isn't) (?:a )?valid\b|doesn't have any|too (?:high|low|long|short|few)\b|filter_error|cannot index|\bunknown\b|\bcannot be \w+|does not refer to|\bmaximum\b|\bmust (?:be|not|have)\b|\bexpected\b|\bunexpected\b|unrecognized|malformed|\bsyntax\b|\bparsing\b|(?:failed|unable|could not) to parse|could not be parsed|parse error|precondition|maximum allowed|\bminimum\b|too many \w+|too deeply nested|cannot (?:contain|be matched|be used)|\bparse \w+(?: \w+)? arguments|cannot be empty|non-empty|not one of|does not match|not between|did not validate|did not match|validating|bad_request|\bno_text\b|not a draft|wrong format|\bat (?:most|least)\b|\bprovide\b|don't set|cannot insert|aggregate function|\bERROR:\s+\d{5}\b/i, "invalid_argument"], [/waiting for Auto-review approval/i, "awaiting_user"], [/error occur?red while classifying this action|Auto-review (?:could not|rejected)/i, "rejected"], [/client-not-enrolled/i, "unauthorized"], [/new user turn before this tool result/i, "cancelled"], [/query handler is not initialized|\bsession (?:closed|was reset)\b|session reinitialization|Execution context was destroyed|Execution lost/i, "server_unavailable"], [/first-token stall/i, "timeout"], [/no saved credential is being filled|box browser is locked/i, "not_ready"], [/only available in the Cursor desktop IDE/i, "unsupported"], [/Error POSTing to endpoint:\s*$|^\W*Native tool execution failed\W*$/i, "no_detail"], [/\bcancell?ed\b|\bterminated\b/i, "cancelled"], [/name_taken|already running|\bis in use\b|\bABORTED\b|fast forward/i, "conflict"], [/bad handshake|connection closed|socket disconnected|\bTLS\b/i, "network"], [/(?:failed to|couldn't|could not) (?:get|retrieve|fetch|load|resolve|locate|execute)\b|request failed/i, "server_error"], [/no further details|\bgeneral error\b|"error":\s*""/i, "no_detail"], [/page changed after review|Browser is already in use|Frame has been detached/i, "conflict"], [/could not attach to Chrome|\battach_blocked\b|Protocol session closed|(?:page, context or browser|Browser) has been closed/i, "server_unavailable"], [/strict mode violation|No file chooser is open|related modal state|does not handle the modal state|Element is (?:not visible|outside of the viewport)|did not change its state/i, "invalid_argument"], [/\bnet::ERR_[A-Z_]+/, "network"], [/turn budget exceeded/i, "timeout"], [/\bProtocol error \(/, "server_error"], [/has unresolved variables/i, "not_connected"], [/\bis not of type\b/i, "invalid_argument"], [/\bis deleted\b|ENTITY_IS_DELETED/i, "not_found"]];
    PLAYWRIGHT_RUN_CODE_PATTERN = /^\s*\{\s*"error"\s*:\s*\{\s*"code"\s*:\s*"([a-z_]+)"/;
    PLAYWRIGHT_RUN_CODE_REASONS = new Map([["invalid_input", "invalid_argument"], ["job_failed", "invalid_argument"], ["policy_denied", "forbidden"], ["page_changed", "conflict"], ["limit_exceeded", "too_large"], ["timed_out", "timeout"], ["cancelled", "cancelled"], ["disconnected", "network"], ["protocol_violation", "server_error"], ["worker_failed", "server_error"], ["runtime_unavailable", "server_unavailable"], ["launch_failed", "server_unavailable"], ["tool_unavailable", "server_unavailable"]]);
    GATEWAY_CODE_PATTERN = /\b(?:failed|rejected the tool call) \(([A-Za-z]+)\)/;
    GATEWAY_CODE_REASONS = new Map([["Canceled", "cancelled"], ["InvalidArgument", "invalid_argument"], ["DeadlineExceeded", "timeout"], ["NotFound", "not_found"], ["AlreadyExists", "conflict"], ["PermissionDenied", "forbidden"], ["ResourceExhausted", "rate_limited"], ["FailedPrecondition", "invalid_argument"], ["Aborted", "conflict"], ["OutOfRange", "invalid_argument"], ["Unimplemented", "unsupported"], ["Internal", "server_error"], ["Unavailable", "server_unavailable"], ["DataLoss", "server_error"], ["Unauthenticated", "unauthorized"]]);
    NO_DETAIL_TEXT = /^\W*(?:HTTP MCP tool execution failed|(?:tool )?(?:execution )?error|failed|an (?:unknown )?error (?:has )?occurred(?: invoking \S+)?|error executing tool \S+)?\W*$/i;
    OUTPUT_SCHEMA_MISMATCH = /Structured content does not match the tool's output schema/;
  }
});
function boundedStatus(status) {
  if (status === void 0 || !Number.isInteger(status)) return void 0;
  return status >= 100 && status <= 599 ? status : void 0;
}
function boundedMessage(text4) {
  const scrubbed = text4.replace(EMAIL_OR_LOCAL_PART_RUN, (run, domain) => domain === void 0 ? run : "<email>").replace(/\bBearer\s+\S+|\b(?:access_token|refresh_token|api[_-]?key|token|key)=\S+/gi, "<secret>").replace(/\s+/g, " ").trim();
  if (scrubbed.length === 0) return void 0;
  return scrubbed.length > MCP_TOOL_ERROR_MESSAGE_MAX_CHARS ? `${scrubbed.slice(0, MCP_TOOL_ERROR_MESSAGE_MAX_CHARS)}\u2026` : scrubbed;
}
function mcpToolErrorDetail(args) {
  const status = boundedStatus(args.httpStatus) ?? statusFromText(args.text);
  const reason = (status === void 0 ? void 0 : reasonForStatus(status)) ?? reasonForText(args.text);
  const message = boundedMessage(args.text);
  return {
    ...(status === void 0 ? {} : {
      status
    }),
    reason,
    ...(message === void 0 ? {} : {
      privacyGatedMessage: message
    })
  };
}
function isNamedReason(reason) {
  return reason !== "other" && reason !== "no_detail";
}
function mcpFailureLogFields({
  loggedToolName,
  error: error3,
  errorChainMessages,
  renderedMessage
}) {
  if (loggedToolName !== "mcp") return {};
  if (isDecidedRejection(error3)) return {
    mcpErrorReason: "rejected"
  };
  const texts = errorChainMessages.length > 0 ? errorChainMessages : [typeof renderedMessage === "string" ? renderedMessage : ""];
  const details = texts.map(text4 => mcpToolErrorDetail({
    text: text4
  }));
  const detail = details.find(candidate => isNamedReason(candidate.reason)) ?? details[0];
  if (detail === void 0) return {};
  return {
    mcpErrorReason: detail.reason,
    ...(detail.status === void 0 ? {} : {
      mcpErrorStatus: detail.status
    })
  };
}
function mcpToolErrorTrackingFields(detail) {
  if (detail === void 0) return {};
  return {
    errorReason: detail.reason,
    ...(detail.status === void 0 ? {} : {
      errorStatus: detail.status
    }),
    ...(detail.providerErrorCode === void 0 ? {} : {
      providerErrorCode: detail.providerErrorCode
    })
  };
}
function jsonRecord(value) {
  let parsed = value;
  if (typeof value === "string") {
    try {
      parsed = JSON.parse(value);
    } catch {
      return void 0;
    }
  }
  return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? parsed : void 0;
}
function relayedProviderErrorCode(content) {
  for (const item of content) {
    if (item.content.case !== "text") continue;
    const payload = jsonRecord(item.content.value.text);
    if (payload?.error !== "provider_http_error") continue;
    const code = jsonRecord(jsonRecord(payload.body)?.error)?.code;
    return typeof code === "string" && code.length > 0 ? code.slice(0, MAX_PROVIDER_ERROR_CODE_CHARS) : void 0;
  }
  return void 0;
}
function errorResultText(content) {
  return content.flatMap(item => item.content.case === "text" ? [item.content.value.text] : []).filter(text4 => !CONNECTOR_INSTRUCTIONS_NOTE.test(text4)).join("\n");
}
function isDecidedRejection(error3) {
  return error3 instanceof ToolCallRejectedError && (error3.classification === void 0 || error3.classification === ToolErrorClassification.USER_REJECTED);
}
function mcpThrownErrorDetail(error3) {
  const text4 = error3 instanceof Error ? error3.message : String(error3);
  if (isDecidedRejection(error3)) {
    const message = boundedMessage(text4);
    return {
      reason: "rejected",
      ...(message === void 0 ? {} : {
        privacyGatedMessage: message
      })
    };
  }
  const code = typeof error3 === "object" && error3 !== null && "code" in error3 ? error3.code : void 0;
  return mcpToolErrorDetail({
    text: text4,
    ...(typeof code === "number" ? {
      httpStatus: code
    } : {})
  });
}
function mcpResultErrorDetail(result) {
  switch (result.result.case) {
    case "error":
      {
        const {
          error: error3,
          httpStatus,
          needsAuth
        } = result.result.value;
        const detail = mcpToolErrorDetail({
          text: error3,
          ...(httpStatus === void 0 ? {} : {
            httpStatus
          })
        });
        return needsAuth === true ? {
          ...detail,
          reason: "unauthorized"
        } : detail;
      }
    case "success":
      {
        if (!result.result.value.isError) return void 0;
        const text4 = errorResultText(result.result.value.content);
        const detail = mcpToolErrorDetail({
          text: text4
        });
        const providerErrorCode = relayedProviderErrorCode(result.result.value.content);
        return providerErrorCode === void 0 ? detail : {
          ...detail,
          providerErrorCode
        };
      }
    case "rejected":
      return {
        reason: "rejected"
      };
    case "permissionDenied":
      return {
        reason: "forbidden"
      };
    case "toolNotFound":
    case "serverNotFound":
      return {
        reason: "not_found"
      };
    case "approved":
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = result.result;
        return _exhaustive;
      }
  }
}
var MCP_TOOL_ERROR_REASONS, MCP_TOOL_ERROR_MESSAGE_MAX_CHARS, EMAIL_OR_LOCAL_PART_RUN, MAX_PROVIDER_ERROR_CODE_CHARS, CONNECTOR_INSTRUCTIONS_NOTE;
var init_mcp_tool_error_detail = __esm({
  "../agent/dist/tools/mcp/mcp-tool-error-detail.js"() {
    "use strict";

    init_common4();
    init_core2();
    init_mcp_tool_error_text_reason();
    MCP_TOOL_ERROR_REASONS = ["unauthorized", "forbidden", "not_found", "invalid_argument", "conflict", "rate_limited", "timeout", "server_error", "network", "client_error", "not_connected", "plan_limit", "needs_selection", "too_large", "server_unavailable", "unsupported", "not_ready", "awaiting_user", "no_detail", "cancelled", "rejected", "other"];
    MCP_TOOL_ERROR_MESSAGE_MAX_CHARS = 512;
    EMAIL_OR_LOCAL_PART_RUN = /[\w.+-]+(@[\w-]+(?:\.[\w-]+)+)?/g;
    MAX_PROVIDER_ERROR_CODE_CHARS = 64;
    CONNECTOR_INSTRUCTIONS_NOTE = /^Custom instructions for the ".*" connector \(always follow them when using this tool\):/;
  }
});
function isMcpAuthErrorMessage(errorMessage4) {
  const message = errorMessage4.toLowerCase();
  return MCP_AUTH_ERROR_FRAGMENTS.some(fragment => message.includes(fragment)) || /\b401\b/.test(message);
}
function parseMcpJsonRpcErrorCode(errorMessage4) {
  const match2 = errorMessage4.match(MCP_JSON_RPC_ERROR_CODE_REGEX);
  if (!match2) {
    return void 0;
  }
  const code = Number.parseInt(match2[1], 10);
  if (Number.isNaN(code)) {
    return void 0;
  }
  return code;
}
function isMcpServerNotFoundError(errorMessage4) {
  return MCP_SERVER_NOT_FOUND_REGEX.test(errorMessage4);
}
function isMcpEnvironmentErrorMessage(errorMessage4) {
  const message = errorMessage4.toLowerCase();
  return MCP_ENVIRONMENT_ERROR_FRAGMENTS.some(fragment => message.includes(fragment));
}
function isMcpTimeoutErrorMessage(errorMessage4) {
  const message = errorMessage4.toLowerCase();
  return MCP_TIMEOUT_ERROR_FRAGMENTS.some(fragment => message.includes(fragment));
}
function isMcpUnknownToolErrorMessage(errorMessage4) {
  return MCP_UNKNOWN_TOOL_ERROR_PATTERNS.some(pattern => pattern.test(errorMessage4));
}
function classifyMcpErrorMessage(errorMessage4) {
  if (isMcpAuthErrorMessage(errorMessage4)) {
    return ToolErrorClassification.MCP_AUTH_ERROR;
  }
  const code = parseMcpJsonRpcErrorCode(errorMessage4);
  switch (code) {
    case -32700:
    case -32600:
      return ToolErrorClassification.INVALID_ARGS;
    case -32602:
      return isMcpUnknownToolErrorMessage(errorMessage4) ? ToolErrorClassification.UNEXPECTED_ENVIRONMENT : ToolErrorClassification.INVALID_ARGS;
    case -32601:
      return ToolErrorClassification.UNEXPECTED_ENVIRONMENT;
    case -32001:
      return ToolErrorClassification.TIMEOUT;
  }
  if (isMcpTimeoutErrorMessage(errorMessage4)) {
    return ToolErrorClassification.TIMEOUT;
  }
  if (isMcpEnvironmentErrorMessage(errorMessage4)) {
    return ToolErrorClassification.UNEXPECTED_ENVIRONMENT;
  }
  if (code === void 0) {
    return void 0;
  }
  return ToolErrorClassification.OTHER_ERROR;
}
var MCP_JSON_RPC_ERROR_CODE_REGEX, MCP_SERVER_NOT_FOUND_REGEX, MCP_AUTH_ERROR_FRAGMENTS, MCP_ENVIRONMENT_ERROR_FRAGMENTS, MCP_TIMEOUT_ERROR_FRAGMENTS, MCP_UNKNOWN_TOOL_NAME, MCP_UNKNOWN_TOOL_ERROR_PATTERNS;
var init_mcp_error_classification = __esm({
  "../agent/dist/tools/mcp/mcp-error-classification.js"() {
    "use strict";

    init_core2();
    MCP_JSON_RPC_ERROR_CODE_REGEX = /MCP error\s*(-\d+):/i;
    MCP_SERVER_NOT_FOUND_REGEX = /Server ".*" not found/i;
    MCP_AUTH_ERROR_FRAGMENTS = ["requires authentication", "invalid refresh token", "invalid_grant", "unauthorized", "authentication failed", "oauth token exchange failed", "oauth token refresh failed", "authentication timed out", "authentication required", "not authenticated", "bad credentials", "credential error", "invalid_token", "invalid token", "token is expired", "token was revoked"];
    MCP_ENVIRONMENT_ERROR_FRAGMENTS = ["connection closed", "econnrefused", "econnreset", "enotfound", "ehostunreach", "enetunreach", "epipe", "enoent", "no local mcp resource executor is configured", "unsupported operation:", "unsupported exec:", "unsupported cursor exec request", "did not advertise", "failed to reinitialize mcp session", "not available through this gateway"];
    MCP_TIMEOUT_ERROR_FRAGMENTS = ["connection timed out after", "etimedout"];
    MCP_UNKNOWN_TOOL_NAME = "(?:\"[^\"]+\"|'[^']+'|`[^`]+`|(?!(?:arguments?|parameters?|params?|fields?|inputs?|schema|propert(?:y|ies)|names?|values?|options?)(?![a-z0-9_.:/-]))[a-z0-9_.:/-]+)";
    MCP_UNKNOWN_TOOL_ERROR_PATTERNS = [new RegExp(`(?:^|:\\s*)tool\\s+${MCP_UNKNOWN_TOOL_NAME}\\s+(?:was\\s+)?not found\\b`, "i"), new RegExp(`(?:^|:\\s*)unknown tool(?:\\s*:\\s*|\\s+)${MCP_UNKNOWN_TOOL_NAME}`, "i"), new RegExp(`(?:^|:\\s*)tool\\s+${MCP_UNKNOWN_TOOL_NAME}\\s+(?:does not|doesn't) exist\\b`, "i"), /(?:^|:\s*)no such tool\b/i, /method not found:\s*tools\/call/i];
  }
});
async function writeToolResultToFile({
  ctx,
  toolCallId,
  write: write2
}, result) {
  const text4 = result.content.flatMap(part => part.type === "text" ? [part.text] : []).join("\n\n");
  if (result.isError === true || text4.trim().length === 0) {
    return result;
  }
  let location;
  try {
    location = await write2(ctx, text4, toolCallId);
  } catch (error3) {
    logger38.warn(ctx, "write_to_file could not write the tool result", {
      toolCallId,
      error: error3 instanceof Error ? error3.message : String(error3)
    });
  }
  emitMcpOutputSpillOutcome(ctx, location !== void 0 ? "forced" : "forced_write_failed");
  const replacement = location !== void 0 ? describeOutputLocation(location, {
    leadText: "Result"
  }) : `${Buffer.byteLength(text4, "utf8") > MCP_TEXT_FILE_THRESHOLD_BYTES ? buildTruncatedTextWithNotice(text4) : text4}

${WRITE_TO_FILE_FAILED_NOTICE}`;
  const firstText = result.content.findIndex(part => part.type === "text");
  return {
    ...result,
    content: result.content.flatMap((part, index) => part.type !== "text" ? [part] : index === firstText ? [{
      type: "text",
      text: replacement
    }] : [])
  };
}
function normalizeProjectDir(projectDir) {
  return projectDir === void 0 || projectDir.length === 0 ? void 0 : projectDir;
}
async function spillLargeMcpTextOutput({
  ctx,
  result,
  resourceAccessor,
  projectDir: projectDirArg,
  osPlatform,
  toolCallId
}) {
  if (result.result.case !== "success") {
    return result;
  }
  const projectDir = normalizeProjectDir(projectDirArg);
  let spillAttempted = false;
  let failureReason = "write_failed";
  const content = await materializeMcpTextOutput({
    contentItems: result.result.value.content,
    thresholdBytes: MCP_TEXT_FILE_THRESHOLD_BYTES,
    write: async aggregateText => {
      spillAttempted = true;
      if (projectDir === void 0) {
        failureReason = "no_project_dir";
        return void 0;
      }
      try {
        return await writeToAgentToolsFile(ctx, resourceAccessor.get(writeExecutorResource), {
          content: aggregateText,
          projectDir,
          osPlatform,
          toolCallId
        });
      } catch {
        return void 0;
      }
    }
  });
  if (!spillAttempted) {
    return result;
  }
  if (content !== void 0) {
    emitMcpOutputSpillOutcome(ctx, "spilled");
    const spilledResult = result.clone();
    if (spilledResult.result.case === "success") {
      spilledResult.result.value.content = content;
    }
    return spilledResult;
  }
  emitMcpOutputSpillOutcome(ctx, failureReason);
  const truncatedResult = result.clone();
  if (truncatedResult.result.case === "success") {
    truncatedResult.result.value.content = buildTruncatedInlineContent(truncatedResult.result.value.content);
  }
  return truncatedResult;
}
function buildTruncatedInlineContent(contentItems) {
  const aggregateText = contentItems.filter(item => item.content.case === "text" && item.content.value.outputLocation === void 0).map(item => item.content.case === "text" ? item.content.value.text : "").join("\n\n");
  const materializedItems = [];
  let emittedTruncatedItem = false;
  for (const item of contentItems) {
    const isInlineText = item.content.case === "text" && item.content.value.outputLocation === void 0;
    if (!isInlineText) {
      materializedItems.push(item);
      continue;
    }
    if (!emittedTruncatedItem) {
      materializedItems.push(new McpToolResultContentItem({
        content: {
          case: "text",
          value: new McpTextContent({
            text: buildTruncatedTextWithNotice(aggregateText)
          })
        }
      }));
      emittedTruncatedItem = true;
    }
  }
  return materializedItems;
}
function buildTruncatedTextWithNotice(text4) {
  const totalBytes = Buffer.byteLength(text4, "utf8");
  const notice = `

[Output truncated: the full MCP tool output was ${totalBytes} bytes, which exceeds the inline limit of ${MCP_TEXT_FILE_THRESHOLD_BYTES} bytes, and could not be written to a file. The remainder was discarded; do not retry the same call expecting the full output.]`;
  const truncatedText = truncateUtf82(text4, MCP_TEXT_FILE_THRESHOLD_BYTES - Buffer.byteLength(notice, "utf8"));
  return truncatedText + notice;
}
function truncateUtf82(text4, maxBytes) {
  const buffer = Buffer.from(text4, "utf8");
  if (buffer.byteLength <= maxBytes) {
    return text4;
  }
  const decoded = new TextDecoder("utf-8", {
    fatal: false
  }).decode(buffer.subarray(0, maxBytes));
  return decoded.endsWith("\uFFFD") ? decoded.slice(0, -1) : decoded;
}
async function spillLargeMcpResourceText({
  ctx,
  result,
  resourceAccessor,
  projectDir: projectDirArg,
  osPlatform,
  toolCallId
}) {
  if (result.result.case !== "success") {
    return result;
  }
  const projectDir = normalizeProjectDir(projectDirArg);
  const success = result.result.value;
  if (success.content.case !== "text" || success.outputLocation !== void 0) {
    return result;
  }
  const text4 = success.content.value;
  if (Buffer.byteLength(text4, "utf8") <= MCP_TEXT_FILE_THRESHOLD_BYTES) {
    return result;
  }
  const outputLocation = await (async () => {
    if (projectDir === void 0) {
      return void 0;
    }
    try {
      return await writeToAgentToolsFile(ctx, resourceAccessor.get(writeExecutorResource), {
        content: text4,
        projectDir,
        osPlatform,
        toolCallId
      });
    } catch {
      return void 0;
    }
  })();
  if (outputLocation === void 0) {
    emitMcpOutputSpillOutcome(ctx, projectDir === void 0 ? "no_project_dir" : "write_failed");
    const truncatedResult = result.clone();
    if (truncatedResult.result.case === "success" && truncatedResult.result.value.content.case === "text") {
      truncatedResult.result.value.content = {
        case: "text",
        value: buildTruncatedTextWithNotice(text4)
      };
    }
    return truncatedResult;
  }
  emitMcpOutputSpillOutcome(ctx, "spilled");
  const spilledResult = result.clone();
  if (spilledResult.result.case === "success") {
    spilledResult.result.value.content = {
      case: void 0
    };
    spilledResult.result.value.outputLocation = outputLocation;
  }
  return spilledResult;
}
var logger38, WRITE_TO_FILE_FAILED_NOTICE;
var init_mcp_output_spill = __esm({
  "../agent/dist/tools/mcp/mcp-output-spill.js"() {
    "use strict";

    init_dist8();
    init_node2();
    init_dist();
    init_mcp_exec_pb();
    init_mcp_metrics();
    logger38 = createLogger("@anysphere/agent:mcp-output-spill");
    WRITE_TO_FILE_FAILED_NOTICE = "[write_to_file was requested but the result could not be written to a file; it is returned inline instead.]";
  }
});
function invalidSymbolicArguments(message) {
  return new CustomToolCallError(ToolErrorClassification.INVALID_ARGS, {
    error: message,
    clientVisibleErrorMessage: message,
    modelVisibleErrorMessage: message
  });
}
function symbolicPathArgumentsUnsupportedError(toolName, paths) {
  return invalidSymbolicArguments(`"${SYMBOLIC_PATH_ARGUMENT_PREFIX}" arguments are only supported for external MCP tools, and ${toolName} is a first-party tool (got ${paths.map(path57 => `"${SYMBOLIC_PATH_ARGUMENT_PREFIX}${path57}"`).join(", ")}). Pass the file path if the tool accepts one, or read the file and pass its contents.`);
}
async function describeSymbolicToolArguments(ctx, {
  args,
  getReadExecutor,
  toolCallId,
  routeUnavailableReason
}) {
  const paths = collectSymbolicPathArguments(args);
  if (paths.length === 0) {
    return [];
  }
  const unavailableReason = routeUnavailableReason === void 0 ? "this environment's tool executor does not support them" : await routeUnavailableReason();
  if (unavailableReason !== void 0) {
    throw invalidSymbolicArguments(`"${SYMBOLIC_PATH_ARGUMENT_PREFIX}" arguments can't be used here: ${unavailableReason}. Read the file and pass its contents instead.`);
  }
  const outcome = await describeSymbolicPathArguments(ctx, {
    paths,
    getReadExecutor,
    toolCallId
  });
  if (outcome.kind === "failed") {
    throw invalidSymbolicArguments(outcome.failure.message);
  }
  return outcome.descriptors;
}