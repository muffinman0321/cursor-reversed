function sanitizeErrorMessage(message) {
  return message.replace(/\s+/g, " ").trim().slice(0, 300);
}
function connectCodeForMessage(message) {
  if (UNAVAILABLE_RE.test(message)) {
    return Code.Unavailable;
  }
  if (ALREADY_EXISTS_RE.test(message)) {
    return Code.AlreadyExists;
  }
  if (NOT_FOUND_RE.test(message)) {
    return Code.NotFound;
  }
  if (FAILED_PRECONDITION_RE.test(message)) {
    return Code.FailedPrecondition;
  }
  if (INVALID_ARGUMENT_RE.test(message)) {
    return Code.InvalidArgument;
  }
  if (OUT_OF_RANGE_RE.test(message)) {
    return Code.OutOfRange;
  }
  return Code.Internal;
}
function isCursorTooOldError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostSessionEventCursorTooOldError") {
    return true;
  }
  return "code" in error3 && error3.code === "SESSION_EVENT_CURSOR_TOO_OLD";
}
function isInvalidInteractionResponseError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostInvalidInteractionResponseError") {
    return true;
  }
  return "code" in error3 && error3.code === "INTERACTION_RESPONSE_INVALID";
}
function kernelErrorConnectCode(error3) {
  if (!(error3 instanceof Error)) {
    return void 0;
  }
  const code = "code" in error3 ? error3.code : void 0;
  return KERNEL_ERROR_CODES.find(entry => entry.name === error3.name || entry.code === code)?.connectCode;
}
function isSessionForkHistoryUnavailableError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostSessionForkHistoryUnavailableError") {
    return true;
  }
  return "code" in error3 && error3.code === "SESSION_FORK_HISTORY_UNAVAILABLE";
}
function isWorkspaceListUnsupportedError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostWorkspaceListUnsupportedError") {
    return true;
  }
  return "code" in error3 && error3.code === "WORKSPACE_LIST_UNSUPPORTED";
}
function isSendNowRequiresUserMessageError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostSendNowRequiresUserMessageError") {
    return true;
  }
  return "code" in error3 && error3.code === "SEND_NOW_REQUIRES_USER_MESSAGE";
}
function isTurnWatchOverflowError(error3) {
  if (!(error3 instanceof Error)) {
    return false;
  }
  if (error3.name === "AgentHostTurnWatchOverflowError") {
    return true;
  }
  return "code" in error3 && error3.code === "TURN_WATCH_OVERFLOW";
}
var ALREADY_EXISTS_RE, NOT_FOUND_RE, INVALID_ARGUMENT_RE, UNAVAILABLE_RE, FAILED_PRECONDITION_RE, OUT_OF_RANGE_RE, KERNEL_ERROR_CODES;
var init_errors8 = __esm({
  "src/errors.ts"() {
    "use strict";

    init_esm3();
    ALREADY_EXISTS_RE = /already exists/i;
    NOT_FOUND_RE = /not found|unknown session/i;
    INVALID_ARGUMENT_RE = /is required|must be|invalid|cannot be empty|empty session|sessionId is required/i;
    UNAVAILABLE_RE = /disposing|disposed|shutting down/i;
    FAILED_PRECONDITION_RE = /in progress|failed precondition/i;
    OUT_OF_RANGE_RE = /cursor too old/i;
    KERNEL_ERROR_CODES = [{
      name: "AgentHostFileNotFoundError",
      code: "FILE_NOT_FOUND",
      connectCode: Code.NotFound
    }, {
      name: "AgentHostFileChangedError",
      code: "FILE_CHANGED",
      connectCode: Code.DataLoss
    }, {
      name: "AgentHostFileOutOfRangeError",
      code: "FILE_OUT_OF_RANGE",
      connectCode: Code.OutOfRange
    }, {
      name: "AgentHostInvalidWorkspaceError",
      code: "INVALID_WORKSPACE",
      connectCode: Code.InvalidArgument
    }, {
      name: "AgentHostForkNotSeededError",
      code: "FORK_NOT_SEEDED",
      connectCode: Code.FailedPrecondition
    }];
  }
});
function rpcCanceledError() {
  const error3 = new Error("rpc canceled");
  error3.name = "AbortError";
  return error3;
}
function attachHandlerContext(handlerCtx) {
  const [ctx, cancel] = createContext().withCancel();
  if (handlerCtx.signal.aborted) {
    cancel(rpcCanceledError());
    return {
      ctx,
      detach: () => void 0
    };
  }
  const onAbort = () => {
    cancel(rpcCanceledError());
  };
  handlerCtx.signal.addEventListener("abort", onAbort);
  return {
    ctx,
    detach: () => {
      handlerCtx.signal.removeEventListener("abort", onAbort);
    }
  };
}
var init_rpc_context = __esm({
  "src/rpc-context.ts"() {
    "use strict";

    init_dist();
  }
});
async function unaryRpc(handlerCtx, run) {
  throwIfHandlerCanceled(handlerCtx);
  const attached = attachHandlerContext(handlerCtx);
  try {
    throwIfHandlerCanceled(handlerCtx);
    return await run(attached.ctx);
  } catch (error3) {
    throw toLoggedConnectError(handlerCtx, error3);
  } finally {
    attached.detach();
  }
}
async function* streamRpc(handlerCtx, run, map4) {
  throwIfHandlerCanceled(handlerCtx);
  const attached = attachHandlerContext(handlerCtx);
  try {
    throwIfHandlerCanceled(handlerCtx);
    for await (const item of run(attached.ctx)) {
      yield map4(item);
    }
  } catch (error3) {
    throw toLoggedConnectError(handlerCtx, error3);
  } finally {
    attached.detach();
  }
}
function toLoggedConnectError(handlerCtx, error3) {
  const mapped = toConnectError2(error3);
  if (mapped.code === Code.Internal) {
    console.error(`[rpc] ${handlerCtx.method.name} failed:`, error3);
  }
  return mapped;
}
function throwIfHandlerCanceled(handlerCtx) {
  if (!handlerCtx.signal.aborted) {
    return;
  }
  const reason = handlerCtx.signal.reason;
  throw toConnectError2(reason instanceof Error ? reason : rpcCanceledError());
}
var init_rpc = __esm({
  "src/rpc.ts"() {
    "use strict";

    init_esm3();
    init_errors8();
    init_rpc_context();
  }
});
function withPrePushDeny(current) {
  const deny = [...current.deny];
  for (const entry of PRE_PUSH_DENY) {
    if (!deny.includes(entry)) {
      deny.push(entry);
    }
  }
  return {
    ...current,
    deny
  };
}
function withoutPrePushDeny(deny) {
  return deny.filter(entry => !PRE_PUSH_DENY.includes(entry));
}
function denyAllPermissions() {
  return {
    allow: [],
    deny: [...PRE_PUSH_DENY],
    approvalMode: "ask-every-time",
    readBoundary: "workspace",
    userConfiguredPolicy: {
      type: "workspace_readonly"
    }
  };
}
function toApprovalMode(mode) {
  switch (mode) {
    case AgentExecApprovalMode.UNRESTRICTED:
      return "unrestricted";
    case AgentExecApprovalMode.ALLOWLIST:
      return "allowlist";
    case AgentExecApprovalMode.ASK_EVERY_TIME:
      return "ask-every-time";
    case AgentExecApprovalMode.UNSPECIFIED:
      return void 0;
    default:
      return void 0;
  }
}
function toReadBoundary(boundary) {
  if (boundary === AgentReadBoundary.SYSTEM) {
    return "system";
  }
  if (boundary === AgentReadBoundary.WORKSPACE) {
    return "workspace";
  }
  return void 0;
}
function toNestedReadBoundary(mode) {
  if (mode === SandboxPolicy_ReadBoundaryMode.WORKSPACE) {
    return "workspace";
  }
  if (mode === SandboxPolicy_ReadBoundaryMode.SYSTEM) {
    return "system";
  }
  return void 0;
}
function previousNestedReadBoundary(fallback3) {
  if (fallback3.type === "workspace_readonly" || fallback3.type === "workspace_readwrite") {
    return fallback3.readBoundary;
  }
  return void 0;
}
function toNetworkPolicy(proto, fallback3) {
  if (proto.networkPolicy !== void 0) {
    const mapped = {};
    if (proto.networkPolicy.defaultAction === NetworkPolicy_DefaultAction.ALLOW) {
      mapped.default = "allow";
    } else if (proto.networkPolicy.defaultAction === NetworkPolicy_DefaultAction.DENY) {
      mapped.default = "deny";
    }
    if (proto.networkPolicy.allow.length > 0) {
      mapped.allow = [...proto.networkPolicy.allow];
    }
    if (proto.networkPolicy.deny.length > 0) {
      mapped.deny = [...proto.networkPolicy.deny];
    }
    return mapped;
  }
  if (proto.networkAccess === true) {
    return {
      default: "allow"
    };
  }
  if (proto.networkAccess === false) {
    return {
      default: "deny"
    };
  }
  if ((fallback3.type === "workspace_readonly" || fallback3.type === "workspace_readwrite") && fallback3.networkPolicy !== void 0) {
    return fallback3.networkPolicy;
  }
  return {
    default: "deny"
  };
}
function previousSandboxedBoolean(protoValue, fallback3, key) {
  if (protoValue !== void 0) {
    return protoValue;
  }
  if (fallback3.type === "workspace_readonly" || fallback3.type === "workspace_readwrite") {
    return fallback3[key];
  }
  return void 0;
}
function previousCaptureDenies(proto, fallback3) {
  return keepBoolean(proto.captureDenies, fallback3.captureDenies);
}
function withSandboxExtras(proto, fallback3, type2) {
  const nestedRead = toNestedReadBoundary(proto.readBoundary) ?? previousNestedReadBoundary(fallback3) ?? "workspace";
  const additionalReadonlyPaths = [...proto.additionalReadonlyPaths];
  const additionalReadPaths = [...proto.additionalReadPaths];
  const networkPolicy = toNetworkPolicy(proto, fallback3);
  const disableTmpWrite = previousSandboxedBoolean(proto.disableTmpWrite, fallback3, "disableTmpWrite");
  const networkPolicyStrict = previousSandboxedBoolean(proto.networkPolicyStrict, fallback3, "networkPolicyStrict");
  const skipStatsigDefaults = previousSandboxedBoolean(proto.skipStatsigDefaults, fallback3, "skipStatsigDefaults");
  const captureDenies = previousCaptureDenies(proto, fallback3);
  const extras = {
    readBoundary: nestedRead,
    additionalReadonlyPaths,
    ...(nestedRead === "workspace" && additionalReadPaths.length > 0 ? {
      additionalReadPaths
    } : {}),
    ...(disableTmpWrite === void 0 ? {} : {
      disableTmpWrite
    }),
    ...(networkPolicy === void 0 ? {} : {
      networkPolicy
    }),
    ...(networkPolicyStrict === void 0 ? {} : {
      networkPolicyStrict
    }),
    ...(skipStatsigDefaults === void 0 ? {} : {
      skipStatsigDefaults
    }),
    ...(captureDenies === void 0 ? {} : {
      captureDenies
    })
  };
  if (type2 === "workspace_readwrite") {
    return {
      type: type2,
      ...extras,
      additionalReadwritePaths: [...proto.additionalReadwritePaths]
    };
  }
  return {
    type: type2,
    ...extras
  };
}
function toUserConfiguredPolicy(proto, fallback3) {
  if (proto === void 0 || proto.type === SandboxPolicy_Type.UNSPECIFIED) {
    return fallback3;
  }
  if (proto.type === SandboxPolicy_Type.INSECURE_NONE) {
    const allowlistEscalated = keepBoolean(proto.allowlistEscalated, fallback3.type === "insecure_none" ? fallback3.allowlistEscalated : void 0);
    const captureDenies = previousCaptureDenies(proto, fallback3);
    return {
      type: "insecure_none",
      ...(allowlistEscalated === void 0 ? {} : {
        allowlistEscalated
      }),
      ...(captureDenies === void 0 ? {} : {
        captureDenies
      })
    };
  }
  if (proto.type === SandboxPolicy_Type.WORKSPACE_READWRITE) {
    return withSandboxExtras(proto, fallback3, "workspace_readwrite");
  }
  return withSandboxExtras(proto, fallback3, "workspace_readonly");
}
function keepString(next, previous) {
  return next ?? previous;
}
function keepBoolean(next, previous) {
  if (next !== void 0) {
    return next;
  }
  return previous;
}
function keptReadBoundary(proto, previous) {
  const fromProto = toReadBoundary(proto.readBoundary);
  if (fromProto !== void 0) {
    return fromProto;
  }
  if (previous.readBoundary !== void 0) {
    return previous.readBoundary;
  }
  return "workspace";
}
function permissionsFromProto(proto, previous = denyAllPermissions()) {
  if (proto === void 0) {
    return previous;
  }
  const userSandboxDataFolderName = keepString(proto.userSandboxDataFolderName, previous.userSandboxDataFolderName);
  const dashboardTerminalAllowlistOverriddenByPermissionsFile = keepBoolean(proto.dashboardTerminalAllowlistOverriddenByPermissionsFile, previous.dashboardTerminalAllowlistOverriddenByPermissionsFile);
  const smartAllowlistEnabled = keepBoolean(proto.smartAllowlistEnabled, previous.smartAllowlistEnabled);
  const promptWorkspaceWrites = keepBoolean(proto.promptWorkspaceWrites, previous.promptWorkspaceWrites);
  return {
    allow: proto.allow.length > 0 ? [...proto.allow] : [...previous.allow],
    deny: proto.deny.length > 0 ? [...proto.deny] : [...previous.deny],
    approvalMode: toApprovalMode(proto.approvalMode) ?? previous.approvalMode,
    readBoundary: keptReadBoundary(proto, previous),
    ...(userSandboxDataFolderName === void 0 ? {} : {
      userSandboxDataFolderName
    }),
    userConfiguredPolicy: toUserConfiguredPolicy(proto.userConfiguredPolicy, previous.userConfiguredPolicy),
    ...(dashboardTerminalAllowlistOverriddenByPermissionsFile === void 0 ? {} : {
      dashboardTerminalAllowlistOverriddenByPermissionsFile
    }),
    ...(smartAllowlistEnabled === void 0 ? {} : {
      smartAllowlistEnabled
    }),
    ...(promptWorkspaceWrites === void 0 ? {} : {
      promptWorkspaceWrites
    }),
    smartAllowlistDenylist: proto.smartAllowlistDenylist.length > 0 ? [...proto.smartAllowlistDenylist] : previous.smartAllowlistDenylist ?? []
  };
}
function fromApprovalMode(mode) {
  switch (mode) {
    case "unrestricted":
      return AgentExecApprovalMode.UNRESTRICTED;
    case "allowlist":
      return AgentExecApprovalMode.ALLOWLIST;
    default:
      return AgentExecApprovalMode.ASK_EVERY_TIME;
  }
}
function fromReadBoundary(boundary) {
  return boundary === "system" ? AgentReadBoundary.SYSTEM : AgentReadBoundary.WORKSPACE;
}
function fromNestedReadBoundary(boundary) {
  if (boundary === "system") {
    return SandboxPolicy_ReadBoundaryMode.SYSTEM;
  }
  if (boundary === "workspace") {
    return SandboxPolicy_ReadBoundaryMode.WORKSPACE;
  }
  return SandboxPolicy_ReadBoundaryMode.UNSPECIFIED;
}
function fromNetworkPolicy(policy) {
  if (policy === void 0) {
    return void 0;
  }
  let defaultAction;
  if (policy.default === "allow") {
    defaultAction = NetworkPolicy_DefaultAction.ALLOW;
  } else if (policy.default === "deny") {
    defaultAction = NetworkPolicy_DefaultAction.DENY;
  }
  return new NetworkPolicy({
    ...(defaultAction === void 0 ? {} : {
      defaultAction
    }),
    allow: policy.allow ?? [],
    deny: policy.deny ?? []
  });
}
function fromUserConfiguredPolicy(policy) {
  if (policy.type === "insecure_none") {
    return new SandboxPolicy({
      type: SandboxPolicy_Type.INSECURE_NONE,
      ...(policy.allowlistEscalated === void 0 ? {} : {
        allowlistEscalated: policy.allowlistEscalated
      }),
      ...(policy.captureDenies === void 0 ? {} : {
        captureDenies: policy.captureDenies
      })
    });
  }
  const networkPolicy = fromNetworkPolicy(policy.networkPolicy);
  return new SandboxPolicy({
    type: policy.type === "workspace_readwrite" ? SandboxPolicy_Type.WORKSPACE_READWRITE : SandboxPolicy_Type.WORKSPACE_READONLY,
    readBoundary: fromNestedReadBoundary(policy.readBoundary),
    additionalReadonlyPaths: policy.additionalReadonlyPaths ?? [],
    additionalReadPaths: policy.additionalReadPaths ?? [],
    additionalReadwritePaths: policy.type === "workspace_readwrite" ? policy.additionalReadwritePaths ?? [] : [],
    ...(policy.disableTmpWrite === void 0 ? {} : {
      disableTmpWrite: policy.disableTmpWrite
    }),
    ...(policy.networkPolicy?.default === "allow" ? {
      networkAccess: true
    } : {
      networkAccess: false
    }),
    ...(networkPolicy === void 0 ? {} : {
      networkPolicy
    }),
    ...(policy.networkPolicyStrict === void 0 ? {} : {
      networkPolicyStrict: policy.networkPolicyStrict
    }),
    ...(policy.captureDenies === void 0 ? {} : {
      captureDenies: policy.captureDenies
    }),
    ...(policy.skipStatsigDefaults === void 0 ? {} : {
      skipStatsigDefaults: policy.skipStatsigDefaults
    })
  });
}
function permissionsToProto(perms) {
  return new AgentExecPermissions({
    allow: [...perms.allow],
    deny: [...perms.deny],
    approvalMode: fromApprovalMode(perms.approvalMode),
    readBoundary: fromReadBoundary(perms.readBoundary),
    ...(perms.userSandboxDataFolderName === void 0 ? {} : {
      userSandboxDataFolderName: perms.userSandboxDataFolderName
    }),
    userConfiguredPolicy: fromUserConfiguredPolicy(perms.userConfiguredPolicy),
    ...(perms.dashboardTerminalAllowlistOverriddenByPermissionsFile === void 0 ? {} : {
      dashboardTerminalAllowlistOverriddenByPermissionsFile: perms.dashboardTerminalAllowlistOverriddenByPermissionsFile
    }),
    ...(perms.smartAllowlistEnabled === void 0 ? {} : {
      smartAllowlistEnabled: perms.smartAllowlistEnabled
    }),
    ...(perms.promptWorkspaceWrites === void 0 ? {} : {
      promptWorkspaceWrites: perms.promptWorkspaceWrites
    }),
    smartAllowlistDenylist: [...(perms.smartAllowlistDenylist ?? [])]
  });
}
function policyTypeIsSpecified(proto) {
  const type2 = proto?.userConfiguredPolicy?.type;
  return type2 !== void 0 && type2 !== SandboxPolicy_Type.UNSPECIFIED;
}
function canApplyPermissionsPush(proto, previous) {
  if (proto === void 0) {
    return true;
  }
  const elevatesWriteCeiling = proto.approvalMode === AgentExecApprovalMode.UNRESTRICTED || proto.approvalMode === AgentExecApprovalMode.ALLOWLIST;
  if (!elevatesWriteCeiling) {
    return true;
  }
  if (policyTypeIsSpecified(proto)) {
    return true;
  }
  return previous.userConfiguredPolicy.type !== "workspace_readonly";
}
var PRE_PUSH_DENY, SessionPermissionsStore;
var init_surface_permissions_map = __esm({
  "src/surface-permissions-map.ts"() {
    "use strict";

    init_agent_host_surface_pb();
    init_sandbox_pb();
    PRE_PUSH_DENY = ["Shell(*)", "Mcp(*:*)"];
    SessionPermissionsStore = class {
      constructor() {
        this.bySessionId = new Map();
        this.pushedSessionIds = new Set();
      }
      has(sessionId) {
        return this.pushedSessionIds.has(sessionId);
      }
      get(sessionId) {
        return this.bySessionId.get(sessionId) ?? denyAllPermissions();
      }
      delete(sessionId) {
        this.bySessionId.delete(sessionId);
        this.pushedSessionIds.delete(sessionId);
      }
      apply(sessionId, proto) {
        const previous = this.get(sessionId);
        if (!canApplyPermissionsPush(proto, previous)) {
          return false;
        }
        const inheritingPrePushSeed = !this.has(sessionId);
        const mapped = permissionsFromProto(proto, previous);
        const next = inheritingPrePushSeed && (proto === void 0 || proto.deny.length === 0) ? {
          ...mapped,
          deny: withoutPrePushDeny(mapped.deny)
        } : mapped;
        this.bySessionId.set(sessionId, next);
        this.pushedSessionIds.add(sessionId);
        return true;
      }
      providerFor(sessionId) {
        return {
          getPermissions: async () => {
            const current = this.get(sessionId);
            if (this.has(sessionId)) {
              return current;
            }
            return withPrePushDeny(current);
          },
          updatePermissions: async transformer => {
            const current = this.get(sessionId);
            const nextAllowDeny = transformer({
              allow: [...current.allow],
              deny: [...current.deny]
            });
            this.bySessionId.set(sessionId, {
              ...current,
              allow: nextAllowDeny.allow,
              deny: nextAllowDeny.deny
            });
          }
        };
      }
    };
  }
});
function isCloudSubagentRun(args) {
  return args.kind === "cloud_subagent" && args.cloudSubagent?.operation?.case === "run";
}
function orphanSettleStatus(status, kind) {
  if (status === "denied" && FAIL_CLOSED_DELIVERED_HOP_KINDS.has(kind)) {
    return "aborted";
  }
  return status;
}
function isFallbackSurfaceKind(kind) {
  return FALLBACK_SURFACE_CALLBACK_KINDS.includes(kind);
}
function invocationDeadlineMs(kind, phase, bound) {
  if (kind === "cloud_subagent") {
    return SURFACE_CLOUD_SUBAGENT_DEADLINE_MS;
  }
  if (phase === "settle" && isFallbackSurfaceKind(kind) && !bound) {
    return SURFACE_CALLBACK_PROBE_TIMEOUT_MS;
  }
  return SURFACE_CALLBACK_TIMEOUT_MS;
}
function settleDeadlineMs(args, startedBound) {
  if (isCloudSubagentRun(args)) {
    return void 0;
  }
  return invocationDeadlineMs(args.kind, "settle", startedBound);
}
function pickBoundKindResult(hub, clientInstanceId, kind, result, pick2, startedBound) {
  if (result.status !== "accepted") {
    return void 0;
  }
  if (result.result === void 0) {
    hub.latchUnboundEmptyArmIfUnproven(clientInstanceId, kind, startedBound);
    return void 0;
  }
  if (result.result.case === "error") {
    hub.markKindProven(clientInstanceId, kind);
    return void 0;
  }
  const value = pick2(result.result);
  if (value === void 0) {
    hub.latchUnboundEmptyArmIfUnproven(clientInstanceId, kind, startedBound);
    return void 0;
  }
  hub.markKindProven(clientInstanceId, kind);
  return value;
}
function systemSurfaceChannelClock() {
  return {
    now: () => Date.now(),
    setTimeout: (callback, delayMs) => {
      const timer2 = setTimeout(callback, delayMs);
      return {
        dispose: () => {
          clearTimeout(timer2);
        }
      };
    }
  };
}
function firstNonEmptyId(...values) {
  for (const value of values) {
    const trimmed = value?.trim() ?? "";
    if (trimmed.length > 0) {
      return trimmed;
    }
  }
  return "";
}
function isValidResultForKind(kind, result) {
  if (result === void 0 || result.case === void 0) {
    return false;
  }
  if (result.case === "error") {
    return true;
  }
  const expected = SURFACE_CALLBACK_RESULT_CASE[kind];
  return expected !== void 0 && result.case === expected;
}
var SURFACE_CALLBACK_TIMEOUT_MS, SURFACE_RECONNECT_GRACE_MS, SURFACE_HEARTBEAT_INTERVAL_MS, SURFACE_CLOUD_SUBAGENT_DEADLINE_MS, SURFACE_CALLBACK_PROBE_TIMEOUT_MS, SURFACE_CALLBACK_ERROR_UNIMPLEMENTED_KIND, SURFACE_CALLBACK_ERROR_TIMEOUT, IMPLEMENTED_SURFACE_CALLBACK_KINDS, CATALOG_SURFACE_CALLBACK_KINDS, FALLBACK_SURFACE_CALLBACK_KINDS, RESERVED_SURFACE_CALLBACK_KINDS, CATALOG_SURFACE_CALLBACK_KIND_SET, IMPLEMENTED_SURFACE_CALLBACK_KIND_SET, FAIL_CLOSED_DELIVERED_HOP_KINDS, SURFACE_CALLBACK_RESULT_CASE, SurfaceChannelHub;