CreateTrackedTasksArgs = class _CreateTrackedTasksArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.tasks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTrackedTasksArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTrackedTasksArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTrackedTasksArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTrackedTasksArgs, a, b2);
      }
      static $() {
        return ["CreateTrackedTasksArgs|1 tool_call_id 9|2 tasks #0*", NewTrackedTask];
      }
    };
    TrackedTaskCreated = class _TrackedTaskCreated extends __protoMessage374 {
      constructor(data) {
        super();
        this.clientRef = "";
        this.key = "";
        this.version = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskCreated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskCreated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskCreated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskCreated, a, b2);
      }
      static $() {
        return ["TrackedTaskCreated|1 client_ref 9|2 key 9|3 version 4"];
      }
    };
    CreateTrackedTasksSuccess = class _CreateTrackedTasksSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.created = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTrackedTasksSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTrackedTasksSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTrackedTasksSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTrackedTasksSuccess, a, b2);
      }
      static $() {
        return ["CreateTrackedTasksSuccess|1 created #0*|2 message 9", TrackedTaskCreated];
      }
    };
    CreateTrackedTasksError = class _CreateTrackedTasksError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTrackedTasksError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTrackedTasksError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTrackedTasksError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTrackedTasksError, a, b2);
      }
      static $() {
        return ["CreateTrackedTasksError|1 error 9"];
      }
    };
    CreateTrackedTasksResult = class _CreateTrackedTasksResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTrackedTasksResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTrackedTasksResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTrackedTasksResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTrackedTasksResult, a, b2);
      }
      static $() {
        return ["CreateTrackedTasksResult|1 success #0 result|2 error #1 result", CreateTrackedTasksSuccess, CreateTrackedTasksError];
      }
    };
    CreateTrackedTasksToolCall = class _CreateTrackedTasksToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateTrackedTasksToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateTrackedTasksToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateTrackedTasksToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateTrackedTasksToolCall, a, b2);
      }
      static $() {
        return ["CreateTrackedTasksToolCall|1 args #0|2 result #1", CreateTrackedTasksArgs, CreateTrackedTasksResult];
      }
    };
    TrackedTaskPosition = class _TrackedTaskPosition extends __protoMessage374 {
      constructor(data) {
        super();
        this.anchor = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskPosition, a, b2);
      }
      static $() {
        return ["TrackedTaskPosition|1 before_key 9 anchor|2 after_key 9 anchor"];
      }
    };
    TrackedTaskUpdate = class _TrackedTaskUpdate extends __protoMessage374 {
      constructor(data) {
        super();
        this.key = "";
        this.addLinks = [];
        this.removeLinks = [];
        this.version = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskUpdate, a, b2);
      }
      static $() {
        return ["TrackedTaskUpdate|1 key 9|2 title 9?|3 status 9?|4 owner 9?|5 parent 9?|6 position #0?|7 add_links #1*|8 remove_links #1*|9 version 4", TrackedTaskPosition, TrackedTaskLinkInput];
      }
    };
    UpdateTrackedTasksArgs = class _UpdateTrackedTasksArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.updates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTasksArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTasksArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTasksArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTasksArgs, a, b2);
      }
      static $() {
        return ["UpdateTrackedTasksArgs|1 tool_call_id 9|2 updates #0*", TrackedTaskUpdate];
      }
    };
    TrackedTaskConflict = class _TrackedTaskConflict extends __protoMessage374 {
      constructor(data) {
        super();
        this.key = "";
        this.field = "";
        this.currentValue = "";
        this.changedBy = "";
        this.changedAtMs = protoInt64.zero;
        this.currentVersion = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskConflict().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskConflict().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskConflict().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskConflict, a, b2);
      }
      static $() {
        return ["TrackedTaskConflict|1 key 9|2 field 9|3 current_value 9|4 changed_by 9|5 changed_at_ms 4|6 current_version 4"];
      }
    };
    TrackedTaskUpdated = class _TrackedTaskUpdated extends __protoMessage374 {
      constructor(data) {
        super();
        this.key = "";
        this.version = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskUpdated().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskUpdated().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskUpdated().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskUpdated, a, b2);
      }
      static $() {
        return ["TrackedTaskUpdated|1 key 9|2 version 4"];
      }
    };
    UpdateTrackedTasksSuccess = class _UpdateTrackedTasksSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.updated = [];
        this.conflicts = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTasksSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTasksSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTasksSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTasksSuccess, a, b2);
      }
      static $() {
        return ["UpdateTrackedTasksSuccess|1 updated #0*|2 conflicts #1*|3 message 9", TrackedTaskUpdated, TrackedTaskConflict];
      }
    };
    UpdateTrackedTasksError = class _UpdateTrackedTasksError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTasksError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTasksError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTasksError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTasksError, a, b2);
      }
      static $() {
        return ["UpdateTrackedTasksError|1 error 9"];
      }
    };
    UpdateTrackedTasksResult = class _UpdateTrackedTasksResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTasksResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTasksResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTasksResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTasksResult, a, b2);
      }
      static $() {
        return ["UpdateTrackedTasksResult|1 success #0 result|2 error #1 result", UpdateTrackedTasksSuccess, UpdateTrackedTasksError];
      }
    };
    UpdateTrackedTasksToolCall = class _UpdateTrackedTasksToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTasksToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTasksToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTasksToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTasksToolCall, a, b2);
      }
      static $() {
        return ["UpdateTrackedTasksToolCall|1 args #0|2 result #1", UpdateTrackedTasksArgs, UpdateTrackedTasksResult];
      }
    };
    DeleteTrackedTasksArgs = class _DeleteTrackedTasksArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.keys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTrackedTasksArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTrackedTasksArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTrackedTasksArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTrackedTasksArgs, a, b2);
      }
      static $() {
        return ["DeleteTrackedTasksArgs|1 tool_call_id 9|2 keys 9*"];
      }
    };
    DeleteTrackedTasksSuccess = class _DeleteTrackedTasksSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.deletedKeys = [];
        this.unparentedKeys = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTrackedTasksSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTrackedTasksSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTrackedTasksSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTrackedTasksSuccess, a, b2);
      }
      static $() {
        return ["DeleteTrackedTasksSuccess|1 deleted_keys 9*|2 unparented_keys 9*|3 message 9"];
      }
    };
    DeleteTrackedTasksError = class _DeleteTrackedTasksError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTrackedTasksError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTrackedTasksError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTrackedTasksError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTrackedTasksError, a, b2);
      }
      static $() {
        return ["DeleteTrackedTasksError|1 error 9"];
      }
    };
    DeleteTrackedTasksResult = class _DeleteTrackedTasksResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTrackedTasksResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTrackedTasksResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTrackedTasksResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTrackedTasksResult, a, b2);
      }
      static $() {
        return ["DeleteTrackedTasksResult|1 success #0 result|2 error #1 result", DeleteTrackedTasksSuccess, DeleteTrackedTasksError];
      }
    };
    DeleteTrackedTasksToolCall = class _DeleteTrackedTasksToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTrackedTasksToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTrackedTasksToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTrackedTasksToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTrackedTasksToolCall, a, b2);
      }
      static $() {
        return ["DeleteTrackedTasksToolCall|1 args #0|2 result #1", DeleteTrackedTasksArgs, DeleteTrackedTasksResult];
      }
    };
    TrackedTaskStatusInput = class _TrackedTaskStatusInput extends __protoMessage374 {
      constructor(data) {
        super();
        this.label = "";
        this.category = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TrackedTaskStatusInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TrackedTaskStatusInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TrackedTaskStatusInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TrackedTaskStatusInput, a, b2);
      }
      static $() {
        return ["TrackedTaskStatusInput|1 id 9?|2 label 9|3 icon 9?|4 category 9"];
      }
    };
    UpdateTrackedTaskStatusesArgs = class _UpdateTrackedTaskStatusesArgs extends __protoMessage374 {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.statuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTaskStatusesArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTaskStatusesArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTaskStatusesArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTaskStatusesArgs, a, b2);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesArgs|1 tool_call_id 9|2 statuses #0*", TrackedTaskStatusInput];
      }
    };
    UpdateTrackedTaskStatusesSuccess = class _UpdateTrackedTaskStatusesSuccess extends __protoMessage374 {
      constructor(data) {
        super();
        this.statuses = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTaskStatusesSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTaskStatusesSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTaskStatusesSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTaskStatusesSuccess, a, b2);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesSuccess|1 statuses #0*|2 message 9", TrackedTaskStatusView];
      }
    };
    UpdateTrackedTaskStatusesError = class _UpdateTrackedTaskStatusesError extends __protoMessage374 {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTaskStatusesError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTaskStatusesError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTaskStatusesError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTaskStatusesError, a, b2);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesError|1 error 9"];
      }
    };
    UpdateTrackedTaskStatusesResult = class _UpdateTrackedTaskStatusesResult extends __protoMessage374 {
      constructor(data) {
        super();
        this.result = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTaskStatusesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTaskStatusesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTaskStatusesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTaskStatusesResult, a, b2);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesResult|1 success #0 result|2 error #1 result", UpdateTrackedTaskStatusesSuccess, UpdateTrackedTaskStatusesError];
      }
    };
    UpdateTrackedTaskStatusesToolCall = class _UpdateTrackedTaskStatusesToolCall extends __protoMessage374 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTrackedTaskStatusesToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTrackedTaskStatusesToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTrackedTaskStatusesToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTrackedTaskStatusesToolCall, a, b2);
      }
      static $() {
        return ["UpdateTrackedTaskStatusesToolCall|1 args #0|2 result #1", UpdateTrackedTaskStatusesArgs, UpdateTrackedTaskStatusesResult];
      }
    };