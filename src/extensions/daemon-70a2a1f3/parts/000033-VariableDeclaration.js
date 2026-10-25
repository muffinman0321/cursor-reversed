var init_api_pb = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/api_pb.js"() {
    init_message();
    init_type_pb();
    init_source_context_pb();
    init_proto3();
    Api = class _Api extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.methods = [];
        this.options = [];
        this.version = "";
        this.mixins = [];
        this.syntax = Syntax.PROTO2;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Api().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Api().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Api().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Api, a, b2);
      }
    };
    Api.runtime = proto3;
    Api.typeName = "google.protobuf.Api";
    Api.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "methods",
      kind: "message",
      T: Method,
      repeated: true
    }, {
      no: 3,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 4,
      name: "version",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "source_context",
      kind: "message",
      T: SourceContext
    }, {
      no: 6,
      name: "mixins",
      kind: "message",
      T: Mixin,
      repeated: true
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: proto3.getEnumType(Syntax)
    }]);
    Method = class _Method extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.requestTypeUrl = "";
        this.requestStreaming = false;
        this.responseTypeUrl = "";
        this.responseStreaming = false;
        this.options = [];
        this.syntax = Syntax.PROTO2;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Method().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Method().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Method().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Method, a, b2);
      }
    };
    Method.runtime = proto3;
    Method.typeName = "google.protobuf.Method";
    Method.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "request_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "response_type_url",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "response_streaming",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "options",
      kind: "message",
      T: Option,
      repeated: true
    }, {
      no: 7,
      name: "syntax",
      kind: "enum",
      T: proto3.getEnumType(Syntax)
    }]);
    Mixin = class _Mixin extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.root = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Mixin().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Mixin().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Mixin().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Mixin, a, b2);
      }
    };
    Mixin.runtime = proto3;
    Mixin.typeName = "google.protobuf.Mixin";
    Mixin.fields = proto3.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "root",
      kind: "scalar",
      T: 9
    }]);
  }
});
var init_esm2 = __esm({
  "../../node_modules/.pnpm/@bufbuild+protobuf@1.10.1_p_8fe50e43c18d65d89126ee88d56fab73/node_modules/@bufbuild/protobuf/dist/esm/index.js"() {
    init_proto3();
    init_proto_int64();
    init_proto_base64();
    init_message();
    init_is_message();
    init_scalar();
    init_service_type();
    init_binary_encoding();
    init_plugin_pb();
    init_api_pb();
    init_any_pb();
    init_descriptor_pb();
    init_duration_pb();
    init_empty_pb();
    init_field_mask_pb();
    init_source_context_pb();
    init_struct_pb();
    init_timestamp_pb();
    init_type_pb();
    init_wrappers_pb();
  }
});
function defineOwn(target, key, value) {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
  return value;
}
function fieldType(runtime, refs, token) {
  if (token.charAt(0) !== "#") {
    return {
      kind: "scalar",
      T: Number(token)
    };
  }
  const ref = refs[Number(token.slice(1))];
  return typeof ref === "function" ? {
    kind: "message",
    T: ref
  } : {
    kind: "enum",
    T: runtime.getEnumType(ref)
  };
}
function fieldsFromDescriptor(runtime, descriptor) {
  const entries = descriptor[0].split("|");
  const refs = descriptor.slice(1);
  const fields = [];
  for (let i = 1; i < entries.length; i++) {
    const tokens = entries[i].split(" ");
    const no2 = Number(tokens[0]);
    const name17 = tokens[1];
    let type2 = tokens[2];
    let mod2 = tokens[3];
    const last = type2.charAt(type2.length - 1);
    if (last === "?" || last === "*") {
      mod2 = last;
      type2 = type2.slice(0, -1);
    }
    const comma = type2.indexOf(",");
    if (comma !== -1) {
      fields.push({
        no: no2,
        name: name17,
        kind: "map",
        K: Number(type2.slice(0, comma)),
        V: fieldType(runtime, refs, type2.slice(comma + 1))
      });
      continue;
    }
    const field2 = Object.assign({
      no: no2,
      name: name17
    }, fieldType(runtime, refs, type2));
    if (mod2 === "?") {
      field2.opt = true;
    } else if (mod2 === "*") {
      field2.repeated = true;
    } else if (mod2 !== void 0) {
      field2.oneof = mod2;
    }
    fields.push(field2);
  }
  return fields;
}
function nameFromDescriptor(descriptor) {
  const text4 = descriptor[0];
  const bar = text4.indexOf("|");
  return bar === -1 ? text4 : text4.slice(0, bar);
}
function enumLocalNames(enumName, names3) {
  const prefix = (enumName.charAt(0) + enumName.slice(1).replace(/[A-Z]/g, c => "_" + c)).toLowerCase() + "_";
  const stripped = [];
  for (const name17 of names3) {
    if (!name17.toLowerCase().startsWith(prefix)) {
      return names3.slice();
    }
    const local = name17.slice(prefix.length);
    if (local === "" || /^[0-9]/.test(local)) {
      return names3.slice();
    }
    stripped.push(local);
  }
  return stripped;
}
function enumValuePrefix(enumName) {
  return (enumName.charAt(0) + enumName.slice(1).replace(/[A-Z]/g, c => "_" + c)).toUpperCase() + "_";
}
function enumType2(runtime, packagePrefix, enumName, values, names3) {
  const simpleName = enumName.slice(enumName.lastIndexOf(".") + 1);
  let protoNames;
  let localNames;
  if (names3 === 1) {
    const prefix = enumValuePrefix(simpleName);
    localNames = values.map(v2 => v2[1]);
    protoNames = localNames.map(local => prefix + local);
  } else {
    protoNames = values.map(v2 => v2[1]);
    localNames = names3 === void 0 ? enumLocalNames(simpleName, protoNames) : names3;
  }
  const enumObject = {};
  const infos = [];
  for (let i = 0; i < values.length; i++) {
    const no2 = values[i][0];
    enumObject[localNames[i]] = no2;
    enumObject[no2] = localNames[i];
    infos.push({
      no: no2,
      name: protoNames[i]
    });
  }
  runtime.util.setEnumType(enumObject, packagePrefix + enumName, infos);
  return enumObject;
}
var CompactMessage;
var init_compact = __esm({
  "../proto/dist/runtime/compact.js"() {
    "use strict";

    init_esm2();
    CompactMessage = class extends Message {
      static get typeName() {
        const cls = this;
        return defineOwn(cls, "typeName", cls.$p() + nameFromDescriptor(cls.$()));
      }
      static get fields() {
        const cls = this;
        const descriptor = cls.$();
        const runtime = cls.runtime;
        const thunk = () => fieldsFromDescriptor(runtime, descriptor);
        return defineOwn(cls, "fields", runtime.util.newFieldList(thunk));
      }
    };
  }
});
var __protoPackage, __protoMessage3, CustomSubagentPermissionMode, SubagentExecutionEnvironment, SubagentBackgroundReason, BackgroundTaskCompletionReason, TaskMode, SubagentType, SubagentTypeUnspecified, SubagentTypeComputerUse, SubagentTypeExplore, SubagentTypeMediaReview, SubagentTypeBash, SubagentTypeShell, SubagentTypeBrowserUse, SubagentTypeVmSetupHelper, SubagentTypeDebug, SubagentTypeCursorGuide, SubagentTypeWatchVideo, SubagentTypeCustom, CustomSubagent;
var init_subagents_pb = __esm({
  "../proto/dist/generated/agent/v1/subagents_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage = "agent.v1.";
    __protoMessage3 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage;
      }
    };
    CustomSubagentPermissionMode = enumType2(proto3, __protoPackage, "CustomSubagentPermissionMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "READONLY"], [3, "AGENT_ONLY"]], 1);
    SubagentExecutionEnvironment = enumType2(proto3, __protoPackage, "SubagentExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1);
    SubagentBackgroundReason = enumType2(proto3, __protoPackage, "SubagentBackgroundReason", [[0, "UNSPECIFIED"], [1, "AGENT_REQUEST"], [2, "USER_REQUEST"], [3, "QUEUED_FOLLOW_UP"]], 1);
    BackgroundTaskCompletionReason = enumType2(proto3, __protoPackage, "BackgroundTaskCompletionReason", [[0, "UNSPECIFIED"], [1, "TASK_FINISHED"], [2, "TASK_PROGRESS"], [3, "WORKER_REPARENTED"], [4, "WORKER_MESSAGE"], [5, "WORKER_NEEDS_ATTENTION"]], 1);
    TaskMode = enumType2(proto3, __protoPackage, "TaskMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "PLAN"]], 1);
    SubagentType = class _SubagentType extends __protoMessage3 {
      constructor(data) {
        super();
        this.type = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentType().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentType().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentType().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentType, a, b2);
      }
      static $() {
        return ["SubagentType|1 unspecified #0 type|2 computer_use #1 type|3 custom #2 type|4 explore #3 type|5 media_review #4 type|6 bash #5 type|7 browser_use #6 type|8 shell #7 type|9 vm_setup_helper #8 type|10 debug #9 type|11 cursor_guide #10 type|12 watch_video #11 type", SubagentTypeUnspecified, SubagentTypeComputerUse, SubagentTypeCustom, SubagentTypeExplore, SubagentTypeMediaReview, SubagentTypeBash, SubagentTypeBrowserUse, SubagentTypeShell, SubagentTypeVmSetupHelper, SubagentTypeDebug, SubagentTypeCursorGuide, SubagentTypeWatchVideo];
      }
    };
    SubagentTypeUnspecified = class _SubagentTypeUnspecified extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeUnspecified().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeUnspecified().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeUnspecified().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeUnspecified, a, b2);
      }
      static $() {
        return ["SubagentTypeUnspecified"];
      }
    };
    SubagentTypeComputerUse = class _SubagentTypeComputerUse extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeComputerUse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeComputerUse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeComputerUse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeComputerUse, a, b2);
      }
      static $() {
        return ["SubagentTypeComputerUse"];
      }
    };
    SubagentTypeExplore = class _SubagentTypeExplore extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeExplore().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeExplore().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeExplore().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeExplore, a, b2);
      }
      static $() {
        return ["SubagentTypeExplore"];
      }
    };
    SubagentTypeMediaReview = class _SubagentTypeMediaReview extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeMediaReview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeMediaReview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeMediaReview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeMediaReview, a, b2);
      }
      static $() {
        return ["SubagentTypeMediaReview"];
      }
    };
    SubagentTypeBash = class _SubagentTypeBash extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeBash().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeBash().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeBash().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeBash, a, b2);
      }
      static $() {
        return ["SubagentTypeBash"];
      }
    };
    SubagentTypeShell = class _SubagentTypeShell extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeShell().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeShell().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeShell().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeShell, a, b2);
      }
      static $() {
        return ["SubagentTypeShell"];
      }
    };
    SubagentTypeBrowserUse = class _SubagentTypeBrowserUse extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeBrowserUse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeBrowserUse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeBrowserUse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeBrowserUse, a, b2);
      }
      static $() {
        return ["SubagentTypeBrowserUse"];
      }
    };
    SubagentTypeVmSetupHelper = class _SubagentTypeVmSetupHelper extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeVmSetupHelper().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeVmSetupHelper().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeVmSetupHelper().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeVmSetupHelper, a, b2);
      }
      static $() {
        return ["SubagentTypeVmSetupHelper"];
      }
    };
    SubagentTypeDebug = class _SubagentTypeDebug extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeDebug().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeDebug().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeDebug().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeDebug, a, b2);
      }
      static $() {
        return ["SubagentTypeDebug"];
      }
    };
    SubagentTypeCursorGuide = class _SubagentTypeCursorGuide extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeCursorGuide().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeCursorGuide().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeCursorGuide().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeCursorGuide, a, b2);
      }
      static $() {
        return ["SubagentTypeCursorGuide"];
      }
    };
    SubagentTypeWatchVideo = class _SubagentTypeWatchVideo extends __protoMessage3 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeWatchVideo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeWatchVideo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeWatchVideo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeWatchVideo, a, b2);
      }
      static $() {
        return ["SubagentTypeWatchVideo"];
      }
    };
    SubagentTypeCustom = class _SubagentTypeCustom extends __protoMessage3 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentTypeCustom().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentTypeCustom().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentTypeCustom().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentTypeCustom, a, b2);
      }
      static $() {
        return ["SubagentTypeCustom|1 name 9"];
      }
    };
    CustomSubagent = class _CustomSubagent extends __protoMessage3 {
      constructor(data) {
        super();
        this.fullPath = "";
        this.name = "";
        this.description = "";
        this.tools = [];
        this.model = "";
        this.prompt = "";
        this.permissionMode = CustomSubagentPermissionMode.UNSPECIFIED;
        this.isBackground = false;
        this.forceDefaultModel = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomSubagent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomSubagent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomSubagent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomSubagent, a, b2);
      }
      static $() {
        return ["CustomSubagent|1 full_path 9|2 name 9|3 description 9|4 tools 9*|5 model 9|6 prompt 9|7 permission_mode #0|8 is_background 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 force_default_model 8|14 source 9?", CustomSubagentPermissionMode];
      }
    };
  }
});
var __protoPackage2, __protoMessage32, NetworkPolicyLoggingConfig, NetworkPolicy, NetworkPolicy_DefaultAction, SandboxPolicy, SandboxPolicy_Type, SandboxPolicy_ReadBoundaryMode;
var init_sandbox_pb = __esm({
  "../proto/dist/generated/agent/v1/sandbox_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage2 = "agent.v1.";
    __protoMessage32 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage2;
      }
    };
    NetworkPolicyLoggingConfig = class _NetworkPolicyLoggingConfig extends __protoMessage32 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NetworkPolicyLoggingConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NetworkPolicyLoggingConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NetworkPolicyLoggingConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NetworkPolicyLoggingConfig, a, b2);
      }
      static $() {
        return ["NetworkPolicyLoggingConfig|1 decision_log_path 9?|2 log_format 9?"];
      }
    };
    NetworkPolicy = class _NetworkPolicy extends __protoMessage32 {
      constructor(data) {
        super();
        this.deny = [];
        this.allow = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NetworkPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NetworkPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NetworkPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NetworkPolicy, a, b2);
      }
      static $() {
        return ["NetworkPolicy|1 version 13?|2 default_action #0?|3 deny 9*|4 allow 9*|5 logging #1?", NetworkPolicy_DefaultAction, NetworkPolicyLoggingConfig];
      }
    };
    NetworkPolicy_DefaultAction = enumType2(proto3, __protoPackage2, "NetworkPolicy.DefaultAction", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "DENY"]], 1);
    SandboxPolicy = class _SandboxPolicy extends __protoMessage32 {
      constructor(data) {
        super();
        this.type = SandboxPolicy_Type.UNSPECIFIED;
        this.additionalReadwritePaths = [];
        this.additionalReadonlyPaths = [];
        this.readBoundary = SandboxPolicy_ReadBoundaryMode.UNSPECIFIED;
        this.additionalReadPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SandboxPolicy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SandboxPolicy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SandboxPolicy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandboxPolicy, a, b2);
      }
      static $() {
        return ["SandboxPolicy|1 type #0|2 network_access 8?|3 additional_readwrite_paths 9*|4 additional_readonly_paths 9*|5 debug_output_dir 9?|7 disable_tmp_write 8?|8 allowlist_escalated 8?|9 enable_shared_build_cache 8?|10 network_policy #1?|11 network_policy_strict 8?|12 capture_denies 8?|13 skip_statsig_defaults 8?|14 read_boundary #2|15 additional_read_paths 9*", SandboxPolicy_Type, NetworkPolicy, SandboxPolicy_ReadBoundaryMode];
      }
    };
    SandboxPolicy_Type = enumType2(proto3, __protoPackage2, "SandboxPolicy.Type", [[0, "UNSPECIFIED"], [1, "INSECURE_NONE"], [2, "WORKSPACE_READWRITE"], [3, "WORKSPACE_READONLY"]], 1);
    SandboxPolicy_ReadBoundaryMode = enumType2(proto3, __protoPackage2, "SandboxPolicy.ReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"]], 1);
  }
});
var __protoPackage3, __protoMessage33, Range2, Position, OutputLocation, SmartModeApproval;
var init_utils_pb = __esm({
  "../proto/dist/generated/agent/v1/utils_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage3 = "agent.v1.";
    __protoMessage33 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage3;
      }
    };
    Range2 = class _Range extends __protoMessage33 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Range().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Range().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Range().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Range, a, b2);
      }
      static $() {
        return ["Range|1 start #0|2 end #0", Position];
      }
    };
    Position = class _Position extends __protoMessage33 {
      constructor(data) {
        super();
        this.line = 0;
        this.column = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Position().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Position().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Position().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Position, a, b2);
      }
      static $() {
        return ["Position|1 line 13|2 column 13"];
      }
    };
    OutputLocation = class _OutputLocation extends __protoMessage33 {
      constructor(data) {
        super();
        this.filePath = "";
        this.sizeBytes = protoInt64.zero;
        this.lineCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OutputLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OutputLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OutputLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OutputLocation, a, b2);
      }
      static $() {
        return ["OutputLocation|1 file_path 9|2 size_bytes 3|3 line_count 3"];
      }
    };
    SmartModeApproval = class _SmartModeApproval extends __protoMessage33 {
      constructor(data) {
        super();
        this.requestId = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SmartModeApproval().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SmartModeApproval().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SmartModeApproval().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SmartModeApproval, a, b2);
      }
      static $() {
        return ["SmartModeApproval|1 request_id 9|2 reason 9"];
      }
    };
  }
});
var __protoPackage4, __protoMessage34, HookAdditionalContext;
var init_hook_additional_context_pb = __esm({
  "../proto/dist/generated/agent/v1/hook_additional_context_pb.js"() {
    "use strict";

    init_esm2();
    init_compact();
    __protoPackage4 = "agent.v1.";
    __protoMessage34 = class extends CompactMessage {
      static get runtime() {
        return defineOwn(this, "runtime", proto3);
      }
      static $p() {
        return __protoPackage4;
      }
    };
    HookAdditionalContext = class _HookAdditionalContext extends __protoMessage34 {
      constructor(data) {
        super();
        this.hookEventName = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HookAdditionalContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HookAdditionalContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HookAdditionalContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HookAdditionalContext, a, b2);
      }
      static $() {
        return ["HookAdditionalContext|1 hook_event_name 9|2 content 9"];
      }
    };
  }
});
var __protoPackage5, __protoMessage35, TimeoutBehavior, ShellBackgroundReason, ForceBackgroundShellStatus, ShellAbortReason, ShellCommandParsingResult, ShellCommandParsingResult_ExecutableCommandArg, ShellCommandParsingResult_ExecutableCommand, ShellCommandParsingResult_Redirect, CommandClassifierResult, CommandClassifierResult_SuggestedSandboxMode, CommandClassifierResult_ClassifiedCommand, ShellOutputNotificationConfig, ForceBackgroundShellArgs, ForceBackgroundShellResult, ShellHookApprovalRequirement, ShellHookApprovalRequirement_Kind, ShellArgs, ShellResult, ShellOomKill, ShellOomKill_Kind, ShellStreamStdout, ShellStreamStderr, ShellStreamExit, ShellStreamStart, ShellStreamBackgrounded, ShellStreamHookContext, ShellSandboxUnsupported, ShellStream, ShellSuccess, ShellFailure, ShellTimeout, ShellRejected, ShellPermissionDenied, ShellSpawnError;