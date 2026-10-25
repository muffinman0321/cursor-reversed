async function applyAskQuestionCompletion(ctx, args) {
  const {
    action,
    stateHandler,
    turn,
    rootPromptExecutor,
    resultFormat
  } = args;
  const originalToolCallId = action.originalToolCallId;
  if (!isValidAskQuestionCompletion(action)) {
    logger70.warn(ctx, "Dropping invalid ask_question completion", {
      originalToolCallId,
      resultCase: action.result?.result.case
    });
    return {
      outcome: "invalid"
    };
  }
  if (originalToolCallId.length > 0 && stateHandler.hasCompletedAskQuestion(originalToolCallId)) {
    logger70.info(ctx, "Dropping duplicate ask_question completion (already applied)", {
      originalToolCallId
    });
    return {
      outcome: "already-applied"
    };
  }
  const syntheticArgs = action.originalArgs ? createRedactedAskQuestionArgs(action._privacyMode, {
    title: action.originalArgs.title,
    questions: action.originalArgs.questions,
    asyncOriginalToolCallId: originalToolCallId
  }) : void 0;
  const syntheticToolCall = createRedactedAskQuestionToolCall(action._privacyMode, {
    args: syntheticArgs,
    result: action.result
  });
  const recordedToolCallId = originalToolCallId.length > 0 ? originalToolCallId : (0, import_node_crypto29.randomUUID)();
  const promptToolCallId = (0, import_node_crypto29.randomUUID)();
  const toolCall = createRedactedToolCall(action._privacyMode, {
    toolCallId: recordedToolCallId,
    tool: {
      case: "askQuestionToolCall",
      value: syntheticToolCall
    }
  });
  const argsPlainObject = {
    title: action.originalArgs?.title?.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) ?? "",
    questions: action.originalArgs?.questions.map(q2 => ({
      id: q2.id,
      prompt: q2.prompt.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED),
      allow_multiple: q2.allowMultiple,
      options: q2.options.map(opt => ({
        id: opt.id,
        label: opt.label.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
      }))
    })) ?? [],
    async_original_tool_call_id: originalToolCallId
  };
  const assistantMessage = {
    role: "assistant",
    content: [{
      type: "tool-call",
      toolCallId: promptToolCallId,
      toolName: "ask_question",
      args: argsPlainObject
    }]
  };
  const toolMessage = {
    role: "tool",
    content: [{
      type: "tool-result",
      toolCallId: promptToolCallId,
      toolName: "ask_question",
      result: formatCompletionResult(action, resultFormat)
    }]
  };
  const promptMessages = toRedactedCoreMessages([assistantMessage, toolMessage], stateHandler.getPrivacyMode());
  await turn.upsertToolCall(ctx, toolCall, recordedToolCallId);
  rootPromptExecutor.appendMessages(promptMessages);
  if (originalToolCallId.length > 0 && shouldReceiptAskQuestionResult(action.result ? fromRedactedAskQuestionResult(action.result, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0)) {
    stateHandler.markAskQuestionCompleted(originalToolCallId);
  }
  return {
    outcome: "applied",
    recordedToolCallId,
    toolCall,
    promptMessages
  };
}
function formatCompletionResult(action, resultFormat) {
  if (resultFormat === "formatted-string") {
    return action.result ? formatAskQuestionResultAsString(fromRedactedAskQuestionResult(action.result, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)) : "Unknown error";
  }
  let resultPlainObject;
  if (action.result?.result.case === "success") {
    resultPlainObject = {
      success: {
        answers: action.result.result.value.answers.map(a => ({
          question_id: a.questionId,
          selected_option_ids: a.selectedOptionIds,
          freeform_text: a.freeformText.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
        }))
      }
    };
  } else if (action.result?.result.case === "rejected") {
    resultPlainObject = {
      rejected: {
        reason: action.result.result.value.reason.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
      }
    };
  } else if (action.result?.result.case === "error") {
    resultPlainObject = {
      error: {
        error_message: action.result.result.value.errorMessage.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)
      }
    };
  } else {
    resultPlainObject = {};
  }
  return JSON.stringify(resultPlainObject);
}
var import_node_crypto29, logger70;
var init_ask_question_completion = __esm({
  "../agent/dist/actions/ask-question-completion.js"() {
    "use strict";

    import_node_crypto29 = require("node:crypto");
    init_dist();
    init_agent_v1();
    init_dist12();
    init_ask_question2();
    logger70 = createLogger("@anysphere/agent/ask-question-completion");
  }
});
function isLocalCliMode() {
  return typeof process !== "undefined" && process.env?.[LOCAL_CLI_MODE_ENV] === "true";
}
function applyLocalCliModeHeader(headers) {
  if (isLocalCliMode()) {
    headers.set(LOCAL_CLI_MODE_HEADER, "true");
  }
}
function createLocalCliModeHeaders(headers) {
  if (!isLocalCliMode()) {
    return headers;
  }
  return {
    ...headers,
    [LOCAL_CLI_MODE_HEADER]: "true"
  };
}
function parseActiveTeamId(raw) {
  return typeof raw === "number" && Number.isInteger(raw) && raw > 0 ? raw : void 0;
}
function applyActiveTeamIdHeader(headers, activeTeamId) {
  const teamId = parseActiveTeamId(activeTeamId);
  if (teamId !== void 0 && !headers.get(TEAM_ID_HEADER_NAME)) {
    headers.set(TEAM_ID_HEADER_NAME, String(teamId));
  }
}
function noopRequestMiddleware(req, next) {
  return next(req);
}
var LOCAL_CLI_MODE_ENV, LOCAL_CLI_MODE_HEADER, TEAM_ID_HEADER_NAME;
var init_request = __esm({
  "../cursor-config/dist/request.js"() {
    "use strict";

    LOCAL_CLI_MODE_ENV = "CURSOR_AGENT_CLI_LOCAL_MODE";
    LOCAL_CLI_MODE_HEADER = "local-cli-mode";
    TEAM_ID_HEADER_NAME = "x-cursor-team-id";
  }
});
function parseCsvStrings(raw) {
  return (raw ?? "").split(",").map(entry => entry.trim()).filter(entry => entry.length > 0);
}
function parseNumericIds(raw) {
  return [...new Set(parseCsvStrings(raw).map(Number).filter(id => Number.isSafeInteger(id) && id > 0))];
}
function parseOrganizationIds(raw) {
  return [...new Set(parseCsvStrings(raw).filter(entry => /^\d+$/.test(entry)).map(entry => BigInt(entry).toString()).filter(entry => entry !== "0"))];
}
function normalizeAllowedLoginDomain(raw) {
  let domain = raw.trim().toLowerCase();
  if (domain.startsWith("@")) {
    domain = domain.slice(1);
  }
  if (domain.length === 0 || domain.includes("@") || /\s/.test(domain)) {
    return void 0;
  }
  return domain;
}
function parseEnforced(raw) {
  if (typeof raw === "boolean") return raw;
  if (typeof raw === "number") return raw === 1;
  if (typeof raw === "string") {
    return ["1", "true", "yes", "on"].includes(raw.trim().toLowerCase());
  }
  return false;
}
function rawPolicyIsEffective(raw) {
  return buildMdmSignInPolicyHeaderValue(raw) !== void 0;
}
function buildMdmSignInPolicyHeaderValue(raw) {
  const enforced = parseEnforced(raw.SignInEnforcement);
  const allowedOrganizationIds = parseOrganizationIds(raw.AllowedOrganizationIds);
  const allowedTeamIds = [...new Set([...parseNumericIds(raw.AllowedTeamIds), ...parseNumericIds(raw.AllowedTeamId)])];
  const allowedLoginEmails = [...new Set(parseCsvStrings(raw.AllowedLoginEmails).map(email2 => email2.toLowerCase()).filter(email2 => email2.includes("@")))];
  const allowedLoginDomains = [...new Set(parseCsvStrings(raw.AllowedLoginDomains).map(normalizeAllowedLoginDomain).filter(domain => domain !== void 0))];
  if (!enforced && allowedOrganizationIds.length === 0 && allowedTeamIds.length === 0 && allowedLoginEmails.length === 0 && allowedLoginDomains.length === 0) {
    return void 0;
  }
  const json2 = JSON.stringify({
    enforced,
    allowedOrganizationIds,
    allowedTeamIds: allowedTeamIds.map(String),
    allowedLoginEmails,
    allowedLoginDomains
  });
  return `v1.${Buffer.from(json2, "utf-8").toString("base64url")}`;
}
function pickPolicyValues(source) {
  const keys = ["SignInEnforcement", "AllowedOrganizationIds", "AllowedTeamIds", "AllowedTeamId", "AllowedLoginEmails", "AllowedLoginDomains"];
  const picked = {};
  let any2 = false;
  for (const key of keys) {
    if (source[key] !== void 0) {
      picked[key] = source[key];
      any2 = true;
    }
  }
  return any2 ? picked : void 0;
}
async function readMacosManagedPreferences() {
  const candidatePaths = [];
  for (const domain of MACOS_POLICY_DOMAINS) {
    candidatePaths.push(import_node_path78.default.join("/Library/Managed Preferences", import_node_os24.default.userInfo().username, `${domain}.plist`), import_node_path78.default.join("/Library/Managed Preferences", `${domain}.plist`));
  }
  let fallback3;
  for (const plistPath of candidatePaths) {
    try {
      await import_node_fs34.promises.access(plistPath);
    } catch {
      continue;
    }
    try {
      const {
        stdout
      } = await execFileAsync4("plutil", ["-convert", "json", "-o", "-", plistPath]);
      const parsed = JSON.parse(stdout);
      const values = pickPolicyValues(parsed);
      if (values !== void 0) {
        if (rawPolicyIsEffective(values)) {
          return values;
        }
        fallback3 ??= values;
      }
    } catch {}
  }
  return fallback3;
}
async function readWindowsPolicyRegistry() {
  let fallback3;
  for (const registryKey of WINDOWS_POLICY_REGISTRY_KEYS) {
    let stdout;
    try {
      ({
        stdout
      } = await execFileAsync4("reg.exe", ["query", registryKey]));
    } catch {
      continue;
    }
    const values = {};
    for (const line of stdout.split(/\r?\n/)) {
      const match2 = /^\s{4}(\S+)\s+(REG_\w+)\s+(.*)$/.exec(line);
      if (match2 === null) continue;
      const [, name17, type2, rawValue] = match2;
      if (type2 === "REG_DWORD") {
        values[name17] = Number.parseInt(rawValue.trim(), 16);
      } else {
        values[name17] = rawValue.trim();
      }
    }
    const picked = pickPolicyValues(values);
    if (picked !== void 0) {
      if (rawPolicyIsEffective(picked)) {
        return picked;
      }
      fallback3 ??= picked;
    }
  }
  return fallback3;
}
async function readLinuxPolicyFile() {
  const policyPath = import_node_path78.default.join(import_node_os24.default.homedir(), ".cursor", "policy.json");
  try {
    const contents = await import_node_fs34.promises.readFile(policyPath, "utf-8");
    return pickPolicyValues(JSON.parse(contents));
  } catch {
    return void 0;
  }
}
async function readRawPolicyValues() {
  const envOverride = process.env.CURSOR_MDM_SIGN_IN_POLICY_JSON;
  if (envOverride !== void 0 && envOverride.length > 0) {
    try {
      return pickPolicyValues(JSON.parse(envOverride));
    } catch {
      return void 0;
    }
  }
  switch (process.platform) {
    case "darwin":
      return await readMacosManagedPreferences();
    case "win32":
      return await readWindowsPolicyRegistry();
    case "linux":
      return await readLinuxPolicyFile();
    default:
      return void 0;
  }
}
async function readMdmSignInPolicyHeaderValue() {
  const now2 = Date.now();
  if (now2 - cachedAtMs < POLICY_CACHE_TTL_MS) {
    return cachedHeaderValue;
  }
  try {
    const raw = await readRawPolicyValues();
    cachedHeaderValue = raw === void 0 ? void 0 : buildMdmSignInPolicyHeaderValue(raw);
  } catch {
    cachedHeaderValue = void 0;
  }
  cachedAtMs = now2;
  return cachedHeaderValue;
}
async function mdmSignInPolicyHeaders() {
  const value = await readMdmSignInPolicyHeaderValue();
  return value === void 0 ? {} : {
    [MDM_SIGN_IN_POLICY_HEADER_NAME]: value
  };
}
var import_node_child_process16, import_node_fs34, import_node_os24, import_node_path78, import_node_util11, execFileAsync4, MDM_SIGN_IN_POLICY_HEADER_NAME, SIGN_IN_POLICY_VIOLATION_ERROR, SIGN_IN_POLICY_VIOLATION_MESSAGE, SignInPolicyViolationError, MACOS_POLICY_DOMAINS, WINDOWS_POLICY_REGISTRY_KEYS, POLICY_CACHE_TTL_MS, cachedHeaderValue, cachedAtMs;
var init_mdm_sign_in_policy = __esm({
  "../cursor-config/dist/auth/mdm-sign-in-policy.js"() {
    "use strict";

    import_node_child_process16 = require("node:child_process");
    import_node_fs34 = require("node:fs");
    import_node_os24 = __toESM(require("node:os"), 1);
    import_node_path78 = __toESM(require("node:path"), 1);
    import_node_util11 = require("node:util");
    execFileAsync4 = (0, import_node_util11.promisify)(import_node_child_process16.execFile);
    MDM_SIGN_IN_POLICY_HEADER_NAME = "x-cursor-mdm-signin-policy";
    SIGN_IN_POLICY_VIOLATION_ERROR = "sign_in_policy_violation";
    SIGN_IN_POLICY_VIOLATION_MESSAGE = "Sign-in on this device is restricted by your organization's device policy. Sign in with an allowed account to continue.";
    SignInPolicyViolationError = class extends Error {
      constructor() {
        super(SIGN_IN_POLICY_VIOLATION_MESSAGE);
        this.name = "SignInPolicyViolationError";
      }
    };
    MACOS_POLICY_DOMAINS = ["com.todesktop.230313mzl4w4u92", "co.anysphere.cursor.dev"];
    WINDOWS_POLICY_REGISTRY_KEYS = ["HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor", "HKLM\\SOFTWARE\\Policies\\Microsoft\\Cursor", "HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor Dev"];
    POLICY_CACHE_TTL_MS = 3e4;
    cachedAtMs = 0;
  }
});
var require_symbols = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/core/symbols.js"(exports2, module2) {
    module2.exports = {
      kClose: Symbol("close"),
      kDestroy: Symbol("destroy"),
      kDispatch: Symbol("dispatch"),
      kUrl: Symbol("url"),
      kWriting: Symbol("writing"),
      kResuming: Symbol("resuming"),
      kQueue: Symbol("queue"),
      kConnect: Symbol("connect"),
      kConnecting: Symbol("connecting"),
      kKeepAliveDefaultTimeout: Symbol("default keep alive timeout"),
      kKeepAliveMaxTimeout: Symbol("max keep alive timeout"),
      kKeepAliveTimeoutThreshold: Symbol("keep alive timeout threshold"),
      kKeepAliveTimeoutValue: Symbol("keep alive timeout"),
      kKeepAlive: Symbol("keep alive"),
      kHeadersTimeout: Symbol("headers timeout"),
      kBodyTimeout: Symbol("body timeout"),
      kServerName: Symbol("server name"),
      kLocalAddress: Symbol("local address"),
      kHost: Symbol("host"),
      kNoRef: Symbol("no ref"),
      kBodyUsed: Symbol("used"),
      kBody: Symbol("abstracted request body"),
      kRunning: Symbol("running"),
      kBlocking: Symbol("blocking"),
      kPending: Symbol("pending"),
      kSize: Symbol("size"),
      kBusy: Symbol("busy"),
      kQueued: Symbol("queued"),
      kFree: Symbol("free"),
      kConnected: Symbol("connected"),
      kClosed: Symbol("closed"),
      kNeedDrain: Symbol("need drain"),
      kReset: Symbol("reset"),
      kDestroyed: Symbol.for("nodejs.stream.destroyed"),
      kResume: Symbol("resume"),
      kOnError: Symbol("on error"),
      kMaxHeadersSize: Symbol("max headers size"),
      kRunningIdx: Symbol("running index"),
      kPendingIdx: Symbol("pending index"),
      kError: Symbol("error"),
      kClients: Symbol("clients"),
      kClient: Symbol("client"),
      kParser: Symbol("parser"),
      kOnDestroyed: Symbol("destroy callbacks"),
      kPipelining: Symbol("pipelining"),
      kSocket: Symbol("socket"),
      kHostHeader: Symbol("host header"),
      kConnector: Symbol("connector"),
      kStrictContentLength: Symbol("strict content length"),
      kMaxRedirections: Symbol("maxRedirections"),
      kMaxRequests: Symbol("maxRequestsPerClient"),
      kProxy: Symbol("proxy agent options"),
      kCounter: Symbol("socket request counter"),
      kInterceptors: Symbol("dispatch interceptors"),
      kMaxResponseSize: Symbol("max response size"),
      kHTTP2Session: Symbol("http2Session"),
      kHTTP2SessionState: Symbol("http2Session state"),
      kRetryHandlerDefaultRetry: Symbol("retry agent default retry"),
      kConstruct: Symbol("constructable"),
      kListeners: Symbol("listeners"),
      kHTTPContext: Symbol("http context"),
      kMaxConcurrentStreams: Symbol("max concurrent streams"),
      kNoProxyAgent: Symbol("no proxy agent"),
      kHttpProxyAgent: Symbol("http proxy agent"),
      kHttpsProxyAgent: Symbol("https proxy agent")
    };
  }
});
var require_errors2 = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/core/errors.js"(exports2, module2) {
    "use strict";

    var kUndiciError = Symbol.for("undici.error.UND_ERR");
    var UndiciError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "UndiciError";
        this.code = "UND_ERR";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kUndiciError] === true;
      }
      [kUndiciError] = true;
    };
    var kConnectTimeoutError = Symbol.for("undici.error.UND_ERR_CONNECT_TIMEOUT");
    var ConnectTimeoutError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "ConnectTimeoutError";
        this.message = message || "Connect Timeout Error";
        this.code = "UND_ERR_CONNECT_TIMEOUT";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kConnectTimeoutError] === true;
      }
      [kConnectTimeoutError] = true;
    };
    var kHeadersTimeoutError = Symbol.for("undici.error.UND_ERR_HEADERS_TIMEOUT");
    var HeadersTimeoutError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "HeadersTimeoutError";
        this.message = message || "Headers Timeout Error";
        this.code = "UND_ERR_HEADERS_TIMEOUT";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kHeadersTimeoutError] === true;
      }
      [kHeadersTimeoutError] = true;
    };
    var kHeadersOverflowError = Symbol.for("undici.error.UND_ERR_HEADERS_OVERFLOW");
    var HeadersOverflowError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "HeadersOverflowError";
        this.message = message || "Headers Overflow Error";
        this.code = "UND_ERR_HEADERS_OVERFLOW";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kHeadersOverflowError] === true;
      }
      [kHeadersOverflowError] = true;
    };
    var kBodyTimeoutError = Symbol.for("undici.error.UND_ERR_BODY_TIMEOUT");
    var BodyTimeoutError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "BodyTimeoutError";
        this.message = message || "Body Timeout Error";
        this.code = "UND_ERR_BODY_TIMEOUT";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kBodyTimeoutError] === true;
      }
      [kBodyTimeoutError] = true;
    };
    var kResponseStatusCodeError = Symbol.for("undici.error.UND_ERR_RESPONSE_STATUS_CODE");
    var ResponseStatusCodeError = class extends UndiciError {
      constructor(message, statusCode, headers, body) {
        super(message);
        this.name = "ResponseStatusCodeError";
        this.message = message || "Response Status Code Error";
        this.code = "UND_ERR_RESPONSE_STATUS_CODE";
        this.body = body;
        this.status = statusCode;
        this.statusCode = statusCode;
        this.headers = headers;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kResponseStatusCodeError] === true;
      }
      [kResponseStatusCodeError] = true;
    };
    var kInvalidArgumentError = Symbol.for("undici.error.UND_ERR_INVALID_ARG");
    var InvalidArgumentError3 = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "InvalidArgumentError";
        this.message = message || "Invalid Argument Error";
        this.code = "UND_ERR_INVALID_ARG";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kInvalidArgumentError] === true;
      }
      [kInvalidArgumentError] = true;
    };
    var kInvalidReturnValueError = Symbol.for("undici.error.UND_ERR_INVALID_RETURN_VALUE");
    var InvalidReturnValueError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "InvalidReturnValueError";
        this.message = message || "Invalid Return Value Error";
        this.code = "UND_ERR_INVALID_RETURN_VALUE";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kInvalidReturnValueError] === true;
      }
      [kInvalidReturnValueError] = true;
    };
    var kAbortError = Symbol.for("undici.error.UND_ERR_ABORT");
    var AbortError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "AbortError";
        this.message = message || "The operation was aborted";
        this.code = "UND_ERR_ABORT";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kAbortError] === true;
      }
      [kAbortError] = true;
    };
    var kRequestAbortedError = Symbol.for("undici.error.UND_ERR_ABORTED");
    var RequestAbortedError = class extends AbortError {
      constructor(message) {
        super(message);
        this.name = "AbortError";
        this.message = message || "Request aborted";
        this.code = "UND_ERR_ABORTED";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kRequestAbortedError] === true;
      }
      [kRequestAbortedError] = true;
    };
    var kInformationalError = Symbol.for("undici.error.UND_ERR_INFO");
    var InformationalError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "InformationalError";
        this.message = message || "Request information";
        this.code = "UND_ERR_INFO";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kInformationalError] === true;
      }
      [kInformationalError] = true;
    };
    var kRequestContentLengthMismatchError = Symbol.for("undici.error.UND_ERR_REQ_CONTENT_LENGTH_MISMATCH");
    var RequestContentLengthMismatchError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "RequestContentLengthMismatchError";
        this.message = message || "Request body length does not match content-length header";
        this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kRequestContentLengthMismatchError] === true;
      }
      [kRequestContentLengthMismatchError] = true;
    };
    var kResponseContentLengthMismatchError = Symbol.for("undici.error.UND_ERR_RES_CONTENT_LENGTH_MISMATCH");
    var ResponseContentLengthMismatchError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "ResponseContentLengthMismatchError";
        this.message = message || "Response body length does not match content-length header";
        this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kResponseContentLengthMismatchError] === true;
      }
      [kResponseContentLengthMismatchError] = true;
    };
    var kClientDestroyedError = Symbol.for("undici.error.UND_ERR_DESTROYED");
    var ClientDestroyedError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "ClientDestroyedError";
        this.message = message || "The client is destroyed";
        this.code = "UND_ERR_DESTROYED";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kClientDestroyedError] === true;
      }
      [kClientDestroyedError] = true;
    };
    var kClientClosedError = Symbol.for("undici.error.UND_ERR_CLOSED");
    var ClientClosedError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "ClientClosedError";
        this.message = message || "The client is closed";
        this.code = "UND_ERR_CLOSED";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kClientClosedError] === true;
      }
      [kClientClosedError] = true;
    };
    var kSocketError = Symbol.for("undici.error.UND_ERR_SOCKET");
    var SocketError = class extends UndiciError {
      constructor(message, socket) {
        super(message);
        this.name = "SocketError";
        this.message = message || "Socket error";
        this.code = "UND_ERR_SOCKET";
        this.socket = socket;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kSocketError] === true;
      }
      [kSocketError] = true;
    };
    var kNotSupportedError = Symbol.for("undici.error.UND_ERR_NOT_SUPPORTED");
    var NotSupportedError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "NotSupportedError";
        this.message = message || "Not supported error";
        this.code = "UND_ERR_NOT_SUPPORTED";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kNotSupportedError] === true;
      }
      [kNotSupportedError] = true;
    };
    var kBalancedPoolMissingUpstreamError = Symbol.for("undici.error.UND_ERR_BPL_MISSING_UPSTREAM");
    var BalancedPoolMissingUpstreamError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "MissingUpstreamError";
        this.message = message || "No upstream has been added to the BalancedPool";
        this.code = "UND_ERR_BPL_MISSING_UPSTREAM";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kBalancedPoolMissingUpstreamError] === true;
      }
      [kBalancedPoolMissingUpstreamError] = true;
    };
    var kHTTPParserError = Symbol.for("undici.error.UND_ERR_HTTP_PARSER");
    var HTTPParserError = class extends Error {
      constructor(message, code, data) {
        super(message);
        this.name = "HTTPParserError";
        this.code = code ? `HPE_${code}` : void 0;
        this.data = data ? data.toString() : void 0;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kHTTPParserError] === true;
      }
      [kHTTPParserError] = true;
    };
    var kResponseExceededMaxSizeError = Symbol.for("undici.error.UND_ERR_RES_EXCEEDED_MAX_SIZE");
    var ResponseExceededMaxSizeError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "ResponseExceededMaxSizeError";
        this.message = message || "Response content exceeded max size";
        this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kResponseExceededMaxSizeError] === true;
      }
      [kResponseExceededMaxSizeError] = true;
    };
    var kRequestRetryError = Symbol.for("undici.error.UND_ERR_REQ_RETRY");
    var RequestRetryError = class extends UndiciError {
      constructor(message, code, {
        headers,
        data
      }) {
        super(message);
        this.name = "RequestRetryError";
        this.message = message || "Request retry error";
        this.code = "UND_ERR_REQ_RETRY";
        this.statusCode = code;
        this.data = data;
        this.headers = headers;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kRequestRetryError] === true;
      }
      [kRequestRetryError] = true;
    };
    var kResponseError = Symbol.for("undici.error.UND_ERR_RESPONSE");
    var ResponseError = class extends UndiciError {
      constructor(message, code, {
        headers,
        data
      }) {
        super(message);
        this.name = "ResponseError";
        this.message = message || "Response error";
        this.code = "UND_ERR_RESPONSE";
        this.statusCode = code;
        this.data = data;
        this.headers = headers;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kResponseError] === true;
      }
      [kResponseError] = true;
    };
    var kSecureProxyConnectionError = Symbol.for("undici.error.UND_ERR_PRX_TLS");
    var SecureProxyConnectionError = class extends UndiciError {
      constructor(cause, message, options2) {
        super(message, {
          cause,
          ...(options2 ?? {})
        });
        this.name = "SecureProxyConnectionError";
        this.message = message || "Secure Proxy Connection failed";
        this.code = "UND_ERR_PRX_TLS";
        this.cause = cause;
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kSecureProxyConnectionError] === true;
      }
      [kSecureProxyConnectionError] = true;
    };
    var kMessageSizeExceededError = Symbol.for("undici.error.UND_ERR_WS_MESSAGE_SIZE_EXCEEDED");
    var MessageSizeExceededError = class extends UndiciError {
      constructor(message) {
        super(message);
        this.name = "MessageSizeExceededError";
        this.message = message || "Max decompressed message size exceeded";
        this.code = "UND_ERR_WS_MESSAGE_SIZE_EXCEEDED";
      }
      static [Symbol.hasInstance](instance) {
        return instance && instance[kMessageSizeExceededError] === true;
      }
      get [kMessageSizeExceededError]() {
        return true;
      }
    };
    module2.exports = {
      AbortError,
      HTTPParserError,
      UndiciError,
      HeadersTimeoutError,
      HeadersOverflowError,
      BodyTimeoutError,
      RequestContentLengthMismatchError,
      ConnectTimeoutError,
      ResponseStatusCodeError,
      InvalidArgumentError: InvalidArgumentError3,
      InvalidReturnValueError,
      RequestAbortedError,
      ClientDestroyedError,
      ClientClosedError,
      InformationalError,
      SocketError,
      NotSupportedError,
      ResponseContentLengthMismatchError,
      BalancedPoolMissingUpstreamError,
      ResponseExceededMaxSizeError,
      RequestRetryError,
      ResponseError,
      SecureProxyConnectionError,
      MessageSizeExceededError
    };
  }
});
var require_constants5 = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/core/constants.js"(exports2, module2) {
    "use strict";

    var headerNameLowerCasedRecord = {};
    var wellknownHeaderNames = ["Accept", "Accept-Encoding", "Accept-Language", "Accept-Ranges", "Access-Control-Allow-Credentials", "Access-Control-Allow-Headers", "Access-Control-Allow-Methods", "Access-Control-Allow-Origin", "Access-Control-Expose-Headers", "Access-Control-Max-Age", "Access-Control-Request-Headers", "Access-Control-Request-Method", "Age", "Allow", "Alt-Svc", "Alt-Used", "Authorization", "Cache-Control", "Clear-Site-Data", "Connection", "Content-Disposition", "Content-Encoding", "Content-Language", "Content-Length", "Content-Location", "Content-Range", "Content-Security-Policy", "Content-Security-Policy-Report-Only", "Content-Type", "Cookie", "Cross-Origin-Embedder-Policy", "Cross-Origin-Opener-Policy", "Cross-Origin-Resource-Policy", "Date", "Device-Memory", "Downlink", "ECT", "ETag", "Expect", "Expect-CT", "Expires", "Forwarded", "From", "Host", "If-Match", "If-Modified-Since", "If-None-Match", "If-Range", "If-Unmodified-Since", "Keep-Alive", "Last-Modified", "Link", "Location", "Max-Forwards", "Origin", "Permissions-Policy", "Pragma", "Proxy-Authenticate", "Proxy-Authorization", "RTT", "Range", "Referer", "Referrer-Policy", "Refresh", "Retry-After", "Sec-WebSocket-Accept", "Sec-WebSocket-Extensions", "Sec-WebSocket-Key", "Sec-WebSocket-Protocol", "Sec-WebSocket-Version", "Server", "Server-Timing", "Service-Worker-Allowed", "Service-Worker-Navigation-Preload", "Set-Cookie", "SourceMap", "Strict-Transport-Security", "Supports-Loading-Mode", "TE", "Timing-Allow-Origin", "Trailer", "Transfer-Encoding", "Upgrade", "Upgrade-Insecure-Requests", "User-Agent", "Vary", "Via", "WWW-Authenticate", "X-Content-Type-Options", "X-DNS-Prefetch-Control", "X-Frame-Options", "X-Permitted-Cross-Domain-Policies", "X-Powered-By", "X-Requested-With", "X-XSS-Protection"];
    for (let i = 0; i < wellknownHeaderNames.length; ++i) {
      const key = wellknownHeaderNames[i];
      const lowerCasedKey = key.toLowerCase();
      headerNameLowerCasedRecord[key] = headerNameLowerCasedRecord[lowerCasedKey] = lowerCasedKey;
    }
    Object.setPrototypeOf(headerNameLowerCasedRecord, null);
    module2.exports = {
      wellknownHeaderNames,
      headerNameLowerCasedRecord
    };
  }
});
var require_tree = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/core/tree.js"(exports2, module2) {
    "use strict";

    var {
      wellknownHeaderNames,
      headerNameLowerCasedRecord
    } = require_constants5();
    var TstNode = class _TstNode {
      value = null;
      left = null;
      middle = null;
      right = null;
      code;
      constructor(key, value, index) {
        if (index === void 0 || index >= key.length) {
          throw new TypeError("Unreachable");
        }
        const code = this.code = key.charCodeAt(index);
        if (code > 127) {
          throw new TypeError("key must be ascii string");
        }
        if (key.length !== ++index) {
          this.middle = new _TstNode(key, value, index);
        } else {
          this.value = value;
        }
      }
      add(key, value) {
        const length = key.length;
        if (length === 0) {
          throw new TypeError("Unreachable");
        }
        let index = 0;
        let node = this;
        while (true) {
          const code = key.charCodeAt(index);
          if (code > 127) {
            throw new TypeError("key must be ascii string");
          }
          if (node.code === code) {
            if (length === ++index) {
              node.value = value;
              break;
            } else if (node.middle !== null) {
              node = node.middle;
            } else {
              node.middle = new _TstNode(key, value, index);
              break;
            }
          } else if (node.code < code) {
            if (node.left !== null) {
              node = node.left;
            } else {
              node.left = new _TstNode(key, value, index);
              break;
            }
          } else if (node.right !== null) {
            node = node.right;
          } else {
            node.right = new _TstNode(key, value, index);
            break;
          }
        }
      }
      search(key) {
        const keylength = key.length;
        let index = 0;
        let node = this;
        while (node !== null && index < keylength) {
          let code = key[index];
          if (code <= 90 && code >= 65) {
            code |= 32;
          }
          while (node !== null) {
            if (code === node.code) {
              if (keylength === ++index) {
                return node;
              }
              node = node.middle;
              break;
            }
            node = node.code < code ? node.left : node.right;
          }
        }
        return null;
      }
    };
    var TernarySearchTree = class {
      node = null;
      insert(key, value) {
        if (this.node === null) {
          this.node = new TstNode(key, value, 0);
        } else {
          this.node.add(key, value);
        }
      }
      lookup(key) {
        return this.node?.search(key)?.value ?? null;
      }
    };
    var tree = new TernarySearchTree();
    for (let i = 0; i < wellknownHeaderNames.length; ++i) {
      const key = headerNameLowerCasedRecord[wellknownHeaderNames[i]];
      tree.insert(key, key);
    }
    module2.exports = {
      TernarySearchTree,
      tree
    };
  }
});