var init_agent_host_plugins_pb = __esm({
  "../proto/dist/generated/agent/v1/agent_host_plugins_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage126 = "agent.v1.";
    __protoMessage3122 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage126;
      }
    };
    AgentHostPluginSource = enumType2(proto3, __protoPackage126, "AgentHostPluginSource", [[0, "UNSPECIFIED"], [1, "CLAUDE_PLUGIN"], [2, "CURSOR_FIRST_PARTY"], [3, "CURSOR_THIRD_PARTY"], [4, "USER_LOCAL"], [5, "EXTENSION"]], 1);
    AgentHostCCPluginSourceType = enumType2(proto3, __protoPackage126, "AgentHostCCPluginSourceType", [[0, "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_UNSPECIFIED"], [1, "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_MARKETPLACE"], [2, "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_GITHUB"], [3, "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_URL"], [4, "AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_LOCAL"]]);
    AgentHostPluginLoadFailureErrorType = enumType2(proto3, __protoPackage126, "AgentHostPluginLoadFailureErrorType", [[0, "UNSPECIFIED"], [1, "CLONE"], [2, "INSTALL"], [3, "PARSE"], [4, "MANIFEST"], [5, "TIMEOUT"], [6, "UNKNOWN"]], 1);
    AgentHostCCPluginSourceInfo = class _AgentHostCCPluginSourceInfo extends __protoMessage3122 {
      constructor(data) {
        super();
        this.name = "";
        this.sourceType = AgentHostCCPluginSourceType.AGENT_HOST_CC_PLUGIN_SOURCE_TYPE_UNSPECIFIED;
        this.raw = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostCCPluginSourceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostCCPluginSourceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostCCPluginSourceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostCCPluginSourceInfo, a, b2);
      }
      static $() {
        return ["AgentHostCCPluginSourceInfo|1 name 9|2 source_type #0|3 marketplace 9?|4 github_repo 9?|5 git_url 9?|6 local_path 9?|7 version 9?|8 raw 9", AgentHostCCPluginSourceType];
      }
    };
    AgentHostCursorPluginSourceInfo = class _AgentHostCursorPluginSourceInfo extends __protoMessage3122 {
      constructor(data) {
        super();
        this.name = "";
        this.version = "";
        this.configuredVariables = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostCursorPluginSourceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostCursorPluginSourceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostCursorPluginSourceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostCursorPluginSourceInfo, a, b2);
      }
      static $() {
        return ["AgentHostCursorPluginSourceInfo|1 name 9|2 version 9|3 plugin_db_id 9?|4 configured_variables 9,9|5 marketplace 9?|6 marketplace_db_id 9?|7 is_team_required 8?"];
      }
    };
    AgentHostUserLocalPluginSourceInfo = class _AgentHostUserLocalPluginSourceInfo extends __protoMessage3122 {
      constructor(data) {
        super();
        this.name = "";
        this.localPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostUserLocalPluginSourceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostUserLocalPluginSourceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostUserLocalPluginSourceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostUserLocalPluginSourceInfo, a, b2);
      }
      static $() {
        return ["AgentHostUserLocalPluginSourceInfo|1 name 9|2 local_path 9"];
      }
    };
    AgentHostExtensionPluginSourceInfo = class _AgentHostExtensionPluginSourceInfo extends __protoMessage3122 {
      constructor(data) {
        super();
        this.name = "";
        this.localPath = "";
        this.extensionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostExtensionPluginSourceInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostExtensionPluginSourceInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostExtensionPluginSourceInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostExtensionPluginSourceInfo, a, b2);
      }
      static $() {
        return ["AgentHostExtensionPluginSourceInfo|1 name 9|2 local_path 9|3 extension_id 9"];
      }
    };
    AgentHostPluginIdentifier = class _AgentHostPluginIdentifier extends __protoMessage3122 {
      constructor(data) {
        super();
        this.source = AgentHostPluginSource.UNSPECIFIED;
        this.sourceInfo = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginIdentifier().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginIdentifier().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginIdentifier().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginIdentifier, a, b2);
      }
      static $() {
        return ["AgentHostPluginIdentifier|1 source #0|2 claude_plugin #1 source_info|3 cursor_marketplace #2 source_info|4 user_local #3 source_info|5 extension #4 source_info", AgentHostPluginSource, AgentHostCCPluginSourceInfo, AgentHostCursorPluginSourceInfo, AgentHostUserLocalPluginSourceInfo, AgentHostExtensionPluginSourceInfo];
      }
    };
    AgentHostPluginDescriptor = class _AgentHostPluginDescriptor extends __protoMessage3122 {
      constructor(data) {
        super();
        this.installPath = "";
        this.configuredVariables = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginDescriptor, a, b2);
      }
      static $() {
        return ["AgentHostPluginDescriptor|1 identifier #0|2 install_path 9|3 load_error 9?|4 display_name 9?|5 version 9?|6 description 9?|7 author_name 9?|8 configured_variables 9,9", AgentHostPluginIdentifier];
      }
    };
    AgentHostPluginLoadFailure = class _AgentHostPluginLoadFailure extends __protoMessage3122 {
      constructor(data) {
        super();
        this.pluginName = "";
        this.errorMessage = "";
        this.errorType = AgentHostPluginLoadFailureErrorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginLoadFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginLoadFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginLoadFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginLoadFailure, a, b2);
      }
      static $() {
        return ["AgentHostPluginLoadFailure|1 plugin_name 9|2 plugin_id 9?|3 plugin_db_id 9?|4 marketplace_name 9?|5 error_message 9|6 error_type #0", AgentHostPluginLoadFailureErrorType];
      }
    };
    AgentHostPluginsSnapshotArgs = class _AgentHostPluginsSnapshotArgs extends __protoMessage3122 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginsSnapshotArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginsSnapshotArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginsSnapshotArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginsSnapshotArgs, a, b2);
      }
      static $() {
        return ["AgentHostPluginsSnapshotArgs"];
      }
    };
    AgentHostPluginsSnapshotResult = class _AgentHostPluginsSnapshotResult extends __protoMessage3122 {
      constructor(data) {
        super();
        this.plugins = [];
        this.incomplete = false;
        this.failures = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginsSnapshotResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginsSnapshotResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginsSnapshotResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginsSnapshotResult, a, b2);
      }
      static $() {
        return ["AgentHostPluginsSnapshotResult|1 plugins #0*|2 incomplete 8|3 failures #1*", AgentHostPluginDescriptor, AgentHostPluginLoadFailure];
      }
    };
    AgentHostPluginsReloadArgs = class _AgentHostPluginsReloadArgs extends __protoMessage3122 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginsReloadArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginsReloadArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginsReloadArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginsReloadArgs, a, b2);
      }
      static $() {
        return ["AgentHostPluginsReloadArgs"];
      }
    };
    AgentHostPluginsReloadResult = class _AgentHostPluginsReloadResult extends __protoMessage3122 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentHostPluginsReloadResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentHostPluginsReloadResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentHostPluginsReloadResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentHostPluginsReloadResult, a, b2);
      }
      static $() {
        return ["AgentHostPluginsReloadResult|1 snapshot #0", AgentHostPluginsSnapshotResult];
      }
    };
  }
});
var init_agent_host_plugins_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_host_plugins_redacted.js"() {
    "use strict";

    init_dist12();
  }
});
function toRedactedCanvasDiagnosticsArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    toolCallId: msg.toolCallId
  };
}
function fromRedactedCanvasDiagnosticsArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CanvasDiagnosticsArgs({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    toolCallId: msg.toolCallId
  });
}
function toRedactedCanvasDiagnosticsResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    canvasId: msg.canvasId,
    title: msg.title !== void 0 ? createRedactedString(msg.title, DataClassification.CODE, "title", privacyMode) : void 0,
    saveState: msg.saveState,
    saveDetail: msg.saveDetail !== void 0 ? createRedactedString(msg.saveDetail, DataClassification.CODE, "save_detail", privacyMode) : void 0,
    result: toRedactedCanvasDiagnosticsResult_result(msg.result, privacyMode)
  };
}
function toRedactedCanvasDiagnosticsResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: toRedactedCanvasDiagnosticsSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedCanvasDiagnosticsError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedCanvasDiagnosticsResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CanvasDiagnosticsResult({
    canvasId: msg.canvasId,
    title: msg.title?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    saveState: msg.saveState,
    saveDetail: msg.saveDetail?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    result: fromRedactedCanvasDiagnosticsResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedCanvasDiagnosticsResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: fromRedactedCanvasDiagnosticsSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedCanvasDiagnosticsError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedCanvasDiagnosticsSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    diagnostics: msg.diagnostics.map(v2 => toRedactedDiagnostic(v2, privacyMode))
  };
}
function fromRedactedCanvasDiagnosticsSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CanvasDiagnosticsSuccess({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    diagnostics: msg.diagnostics.map(v2 => fromRedactedDiagnostic(v2, purpose, opts))
  });
}
function toRedactedCanvasDiagnosticsError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    path: createRedactedString(msg.path, DataClassification.PATH, "path", privacyMode),
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedCanvasDiagnosticsError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new CanvasDiagnosticsError({
    path: msg.path.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_canvas_diagnostics_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/canvas_diagnostics_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_canvas_diagnostics_exec_pb();
    init_diagnostics_exec_redacted();
  }
});
function toRedactedAgentStoreConflictCursor(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    journalEpoch: msg.journalEpoch,
    seq: msg.seq,
    lastEventId: msg.lastEventId
  };
}
function fromRedactedAgentStoreConflictCursor(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictCursor({
    journalEpoch: msg.journalEpoch,
    seq: msg.seq,
    lastEventId: msg.lastEventId
  });
}
function toRedactedAgentStoreConflictArgs(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    cursor: msg.cursor !== void 0 ? toRedactedAgentStoreConflictCursor(msg.cursor, privacyMode) : void 0,
    advance: msg.advance,
    includeQuotaNotices: msg.includeQuotaNotices
  };
}
function fromRedactedAgentStoreConflictArgs(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictArgs({
    cursor: msg.cursor !== void 0 ? fromRedactedAgentStoreConflictCursor(msg.cursor, purpose, opts) : void 0,
    advance: msg.advance,
    includeQuotaNotices: msg.includeQuotaNotices
  });
}
function toRedactedAgentStoreConflictEvent(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    v: msg.v,
    eventId: msg.eventId,
    journalEpoch: msg.journalEpoch,
    seq: msg.seq,
    tsMs: msg.tsMs,
    kind: msg.kind,
    storeId: msg.storeId,
    originalRelPath: msg.originalRelPath !== void 0 ? createRedactedString(msg.originalRelPath, DataClassification.PATH, "original_rel_path", privacyMode) : void 0,
    conflictRelPath: msg.conflictRelPath !== void 0 ? createRedactedString(msg.conflictRelPath, DataClassification.PATH, "conflict_rel_path", privacyMode) : void 0,
    originalAbsPath: msg.originalAbsPath !== void 0 ? createRedactedString(msg.originalAbsPath, DataClassification.PATH, "original_abs_path", privacyMode) : void 0,
    conflictAbsPath: msg.conflictAbsPath !== void 0 ? createRedactedString(msg.conflictAbsPath, DataClassification.PATH, "conflict_abs_path", privacyMode) : void 0,
    preservedBytes: msg.preservedBytes,
    scopeKind: msg.scopeKind,
    limitBytes: msg.limitBytes,
    usageBytes: msg.usageBytes
  };
}
function fromRedactedAgentStoreConflictEvent(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictEvent({
    v: msg.v,
    eventId: msg.eventId,
    journalEpoch: msg.journalEpoch,
    seq: msg.seq,
    tsMs: msg.tsMs,
    kind: msg.kind,
    storeId: msg.storeId,
    originalRelPath: msg.originalRelPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    conflictRelPath: msg.conflictRelPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    originalAbsPath: msg.originalAbsPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    conflictAbsPath: msg.conflictAbsPath?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    preservedBytes: msg.preservedBytes,
    scopeKind: msg.scopeKind,
    limitBytes: msg.limitBytes,
    usageBytes: msg.usageBytes
  });
}
function toRedactedAgentStoreConflictResult(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    result: toRedactedAgentStoreConflictResult_result(msg.result, privacyMode)
  };
}
function toRedactedAgentStoreConflictResult_result(oneof, privacyMode) {
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: toRedactedAgentStoreConflictSuccess(oneof.value, privacyMode)
      };
    case "error":
      return {
        case: "error",
        value: toRedactedAgentStoreConflictError(oneof.value, privacyMode)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function fromRedactedAgentStoreConflictResult(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictResult({
    result: fromRedactedAgentStoreConflictResult_result(msg.result, purpose, opts)
  });
}
function fromRedactedAgentStoreConflictResult_result(oneof, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  if (!oneof || oneof.case === void 0) {
    return {
      case: void 0,
      value: void 0
    };
  }
  switch (oneof.case) {
    case "success":
      return {
        case: "success",
        value: fromRedactedAgentStoreConflictSuccess(oneof.value, purpose, opts)
      };
    case "error":
      return {
        case: "error",
        value: fromRedactedAgentStoreConflictError(oneof.value, purpose, opts)
      };
    default:
      return {
        case: void 0,
        value: void 0
      };
  }
}
function toRedactedAgentStoreConflictSuccess(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    events: msg.events.map(v2 => toRedactedAgentStoreConflictEvent(v2, privacyMode)),
    nextCursor: msg.nextCursor !== void 0 ? toRedactedAgentStoreConflictCursor(msg.nextCursor, privacyMode) : void 0,
    gap: msg.gap
  };
}
function fromRedactedAgentStoreConflictSuccess(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictSuccess({
    events: msg.events.map(v2 => fromRedactedAgentStoreConflictEvent(v2, purpose, opts)),
    nextCursor: msg.nextCursor !== void 0 ? fromRedactedAgentStoreConflictCursor(msg.nextCursor, purpose, opts) : void 0,
    gap: msg.gap
  });
}
function toRedactedAgentStoreConflictError(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    error: createRedactedString(msg.error, DataClassification.CODE, "error", privacyMode)
  };
}
function fromRedactedAgentStoreConflictError(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AgentStoreConflictError({
    error: msg.error.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
var init_agent_store_conflict_exec_redacted = __esm({
  "../redacted-protos/dist/generated/agent/v1/agent_store_conflict_exec_redacted.js"() {
    "use strict";

    init_dist12();
    init_agent_store_conflict_exec_pb();
  }
});
function toRedactedPreCompactRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    trigger: msg.trigger,
    contextUsagePercent: msg.contextUsagePercent,
    contextTokens: msg.contextTokens,
    contextWindowSize: msg.contextWindowSize,
    messageCount: msg.messageCount,
    messagesToCompact: msg.messagesToCompact,
    isFirstCompaction: msg.isFirstCompaction,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode))
  };
}
function fromRedactedPreCompactRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PreCompactRequestQuery({
    trigger: msg.trigger,
    contextUsagePercent: msg.contextUsagePercent,
    contextTokens: msg.contextTokens,
    contextWindowSize: msg.contextWindowSize,
    messageCount: msg.messageCount,
    messagesToCompact: msg.messagesToCompact,
    isFirstCompaction: msg.isFirstCompaction,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts))
  });
}
function toRedactedPreCompactRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    userMessage: msg.userMessage !== void 0 ? createRedactedString(msg.userMessage, DataClassification.CODE, "user_message", privacyMode) : void 0
  };
}
function fromRedactedPreCompactRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new PreCompactRequestResponse({
    userMessage: msg.userMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentStartRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    subagentId: msg.subagentId,
    subagentType: msg.subagentType,
    task: createRedactedString(msg.task, DataClassification.CODE, "task", privacyMode),
    parentConversationId: msg.parentConversationId,
    toolCallId: msg.toolCallId,
    subagentModel: msg.subagentModel,
    isParallelWorker: msg.isParallelWorker,
    gitBranch: msg.gitBranch,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode))
  };
}
function fromRedactedSubagentStartRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentStartRequestQuery({
    subagentId: msg.subagentId,
    subagentType: msg.subagentType,
    task: msg.task.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parentConversationId: msg.parentConversationId,
    toolCallId: msg.toolCallId,
    subagentModel: msg.subagentModel,
    isParallelWorker: msg.isParallelWorker,
    gitBranch: msg.gitBranch,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts))
  });
}
function toRedactedSubagentStartRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    permission: msg.permission,
    userMessage: msg.userMessage !== void 0 ? createRedactedString(msg.userMessage, DataClassification.CODE, "user_message", privacyMode) : void 0,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedSubagentStartRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentStartRequestResponse({
    permission: msg.permission,
    userMessage: msg.userMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedSubagentStopRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    subagentId: msg.subagentId,
    subagentType: msg.subagentType,
    status: msg.status,
    durationMs: msg.durationMs,
    summary: msg.summary !== void 0 ? createRedactedString(msg.summary, DataClassification.CODE, "summary", privacyMode) : void 0,
    parentConversationId: msg.parentConversationId,
    messageCount: msg.messageCount,
    toolCallCount: msg.toolCallCount,
    errorMessage: msg.errorMessage !== void 0 ? createRedactedString(msg.errorMessage, DataClassification.CODE, "error_message", privacyMode) : void 0,
    modifiedFiles: msg.modifiedFiles.map(v2 => createRedactedString(v2, DataClassification.PATH, "modified_files", privacyMode)),
    gitBranch: msg.gitBranch,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    loopCount: msg.loopCount,
    task: msg.task !== void 0 ? createRedactedString(msg.task, DataClassification.CODE, "task", privacyMode) : void 0,
    description: msg.description !== void 0 ? createRedactedString(msg.description, DataClassification.CODE, "description", privacyMode) : void 0,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    childConversationId: msg.childConversationId
  };
}
function fromRedactedSubagentStopRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentStopRequestQuery({
    subagentId: msg.subagentId,
    subagentType: msg.subagentType,
    status: msg.status,
    durationMs: msg.durationMs,
    summary: msg.summary?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    parentConversationId: msg.parentConversationId,
    messageCount: msg.messageCount,
    toolCallCount: msg.toolCallCount,
    errorMessage: msg.errorMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    modifiedFiles: msg.modifiedFiles.map(v2 => v2.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })),
    gitBranch: msg.gitBranch,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    loopCount: msg.loopCount,
    task: msg.task?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    description: msg.description?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    childConversationId: msg.childConversationId
  });
}
function toRedactedSubagentStopRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    followupMessage: msg.followupMessage !== void 0 ? createRedactedString(msg.followupMessage, DataClassification.CODE, "followup_message", privacyMode) : void 0,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedSubagentStopRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new SubagentStopRequestResponse({
    followupMessage: msg.followupMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedBeforeSubmitPromptAttachment(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    type: msg.type,
    filePath: createRedactedString(msg.filePath, DataClassification.PATH, "file_path", privacyMode)
  };
}
function fromRedactedBeforeSubmitPromptAttachment(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BeforeSubmitPromptAttachment({
    type: msg.type,
    filePath: msg.filePath.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedBeforeSubmitPromptRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    prompt: createRedactedString(msg.prompt, DataClassification.CODE, "prompt", privacyMode),
    attachments: msg.attachments.map(v2 => toRedactedBeforeSubmitPromptAttachment(v2, privacyMode)),
    composerMode: msg.composerMode,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode))
  };
}
function fromRedactedBeforeSubmitPromptRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BeforeSubmitPromptRequestQuery({
    prompt: msg.prompt.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    attachments: msg.attachments.map(v2 => fromRedactedBeforeSubmitPromptAttachment(v2, purpose, opts)),
    composerMode: msg.composerMode,
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts))
  });
}
function toRedactedBeforeSubmitPromptRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    continue: msg.continue,
    userMessage: msg.userMessage !== void 0 ? createRedactedString(msg.userMessage, DataClassification.CODE, "user_message", privacyMode) : void 0,
    additionalContext: msg.additionalContext !== void 0 ? createRedactedString(msg.additionalContext, DataClassification.CODE, "additional_context", privacyMode) : void 0
  };
}
function fromRedactedBeforeSubmitPromptRequestResponse(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new BeforeSubmitPromptRequestResponse({
    continue: msg.continue,
    userMessage: msg.userMessage?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    additionalContext: msg.additionalContext?.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    })
  });
}
function toRedactedAfterAgentResponseRequestQuery(msg, privacyMode) {
  return {
    _privacyMode: privacyMode,
    text: createRedactedString(msg.text, DataClassification.CODE, "text", privacyMode),
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => toRedactedRequestedModel_ModelParameterValue(v2, privacyMode)),
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens
  };
}
function fromRedactedAfterAgentResponseRequestQuery(msg, purpose, opts) {
  const redactUnallowedFieldsInsteadOfThrowing = opts?.redactUnallowedFieldsInsteadOfThrowing ?? false;
  const enforcing = opts?.enforcing;
  return new AfterAgentResponseRequestQuery({
    text: msg.text.unwrap(purpose, {
      redactUnallowedFieldsInsteadOfThrowing,
      enforcing
    }),
    conversationId: msg.conversationId,
    generationId: msg.generationId,
    model: msg.model,
    modelId: msg.modelId,
    modelParams: msg.modelParams.map(v2 => fromRedactedRequestedModel_ModelParameterValue(v2, purpose, opts)),
    inputTokens: msg.inputTokens,
    outputTokens: msg.outputTokens,
    cacheReadTokens: msg.cacheReadTokens,
    cacheWriteTokens: msg.cacheWriteTokens
  });
}
function toRedactedAfterAgentResponseRequestResponse(msg, privacyMode) {
  return {
    _privacyMode: privacyMode
  };
}