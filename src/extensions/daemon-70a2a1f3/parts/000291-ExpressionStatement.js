ListLocalSubscriptionToolsResponse = class _ListLocalSubscriptionToolsResponse extends __protoMessage3106 {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListLocalSubscriptionToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListLocalSubscriptionToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListLocalSubscriptionToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListLocalSubscriptionToolsResponse, a, b2);
      }
      static $() {
        return ["ListLocalSubscriptionToolsResponse|1 tools #0*", LocalSubscriptionToolDefinition];
      }
    };
    CallLocalSubscriptionToolRequest = class _CallLocalSubscriptionToolRequest extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.toolName = "";
        this.toolArgsJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallLocalSubscriptionToolRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallLocalSubscriptionToolRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallLocalSubscriptionToolRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallLocalSubscriptionToolRequest, a, b2);
      }
      static $() {
        return ["CallLocalSubscriptionToolRequest|1 conversation_id 9|2 tool_name 9|3 tool_args_json 9"];
      }
    };
    CallLocalSubscriptionToolResponse = class _CallLocalSubscriptionToolResponse extends __protoMessage3106 {
      constructor(data) {
        super();
        this.resultJson = "";
        this.isError = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallLocalSubscriptionToolResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallLocalSubscriptionToolResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallLocalSubscriptionToolResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallLocalSubscriptionToolResponse, a, b2);
      }
      static $() {
        return ["CallLocalSubscriptionToolResponse|1 result_json 9|2 is_error 8|3 watch_expires_at_unix_ms 3?"];
      }
    };
    SubscriptionDeliveryEntry = class _SubscriptionDeliveryEntry extends __protoMessage3106 {
      constructor(data) {
        super();
        this.subscriptionId = "";
        this.eventId = "";
        this.inboxRelPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubscriptionDeliveryEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubscriptionDeliveryEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubscriptionDeliveryEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubscriptionDeliveryEntry, a, b2);
      }
      static $() {
        return ["SubscriptionDeliveryEntry|1 subscription_id 9|2 event_id 9|3 inbox_rel_path 9"];
      }
    };
    SubscriptionRemovedEntry = class _SubscriptionRemovedEntry extends __protoMessage3106 {
      constructor(data) {
        super();
        this.subscriptionId = "";
        this.inboxRelPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubscriptionRemovedEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubscriptionRemovedEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubscriptionRemovedEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubscriptionRemovedEntry, a, b2);
      }
      static $() {
        return ["SubscriptionRemovedEntry|1 subscription_id 9|2 inbox_rel_path 9"];
      }
    };
    LocalAgentMailboxEntry = class _LocalAgentMailboxEntry extends __protoMessage3106 {
      constructor(data) {
        super();
        this.localAgentMailboxEntryId = "";
        this.payload = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalAgentMailboxEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalAgentMailboxEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalAgentMailboxEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalAgentMailboxEntry, a, b2);
      }
      static $() {
        return ["LocalAgentMailboxEntry|1 local_agent_mailbox_entry_id 9|2 subscription_delivery #0 payload|3 subscription_removed #1 payload", SubscriptionDeliveryEntry, SubscriptionRemovedEntry];
      }
    };
    StreamLocalAgentMailboxRequest = class _StreamLocalAgentMailboxRequest extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamLocalAgentMailboxRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamLocalAgentMailboxRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamLocalAgentMailboxRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLocalAgentMailboxRequest, a, b2);
      }
      static $() {
        return ["StreamLocalAgentMailboxRequest|1 conversations #0*", StreamLocalAgentMailboxRequest_ConversationCursor];
      }
    };
    StreamLocalAgentMailboxRequest_ConversationCursor = class _StreamLocalAgentMailboxRequest_ConversationCursor extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.afterOffset = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamLocalAgentMailboxRequest_ConversationCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamLocalAgentMailboxRequest_ConversationCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamLocalAgentMailboxRequest_ConversationCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLocalAgentMailboxRequest_ConversationCursor, a, b2);
      }
      static $() {
        return ["StreamLocalAgentMailboxRequest.ConversationCursor|1 conversation_id 9|2 after_offset 9"];
      }
    };
    LocalAgentMailboxDelivery = class _LocalAgentMailboxDelivery extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.offset = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalAgentMailboxDelivery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalAgentMailboxDelivery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalAgentMailboxDelivery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalAgentMailboxDelivery, a, b2);
      }
      static $() {
        return ["LocalAgentMailboxDelivery|1 conversation_id 9|2 offset 9|3 entry #0", LocalAgentMailboxEntry];
      }
    };
    LocalAgentMailboxGap = class _LocalAgentMailboxGap extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.afterOffset = "";
        this.resumeOffset = "";
        this.reason = LocalAgentMailboxGapReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalAgentMailboxGap().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalAgentMailboxGap().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalAgentMailboxGap().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalAgentMailboxGap, a, b2);
      }
      static $() {
        return ["LocalAgentMailboxGap|1 conversation_id 9|2 after_offset 9|3 resume_offset 9|4 reason #0", LocalAgentMailboxGapReason];
      }
    };
    LocalAgentMailboxEnded = class _LocalAgentMailboxEnded extends __protoMessage3106 {
      constructor(data) {
        super();
        this.conversationId = "";
        this.reason = LocalAgentMailboxEndedReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LocalAgentMailboxEnded().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LocalAgentMailboxEnded().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LocalAgentMailboxEnded().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalAgentMailboxEnded, a, b2);
      }
      static $() {
        return ["LocalAgentMailboxEnded|1 conversation_id 9|2 reason #0", LocalAgentMailboxEndedReason];
      }
    };
    StreamLocalAgentMailboxHeartbeat = class _StreamLocalAgentMailboxHeartbeat extends __protoMessage3106 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamLocalAgentMailboxHeartbeat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamLocalAgentMailboxHeartbeat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamLocalAgentMailboxHeartbeat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLocalAgentMailboxHeartbeat, a, b2);
      }
      static $() {
        return ["StreamLocalAgentMailboxHeartbeat"];
      }
    };
    StreamLocalAgentMailboxResponse = class _StreamLocalAgentMailboxResponse extends __protoMessage3106 {
      constructor(data) {
        super();
        this.message = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamLocalAgentMailboxResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamLocalAgentMailboxResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamLocalAgentMailboxResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLocalAgentMailboxResponse, a, b2);
      }
      static $() {
        return ["StreamLocalAgentMailboxResponse|1 delivery #0 message|2 heartbeat #1 message|3 gap #2 message|4 ended #3 message", LocalAgentMailboxDelivery, StreamLocalAgentMailboxHeartbeat, LocalAgentMailboxGap, LocalAgentMailboxEnded];
      }
    };
    GetNewChatNudgeParameterizedModelPickerRequest = class _GetNewChatNudgeParameterizedModelPickerRequest extends __protoMessage3106 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNewChatNudgeParameterizedModelPickerRequest, a, b2);
      }
      static $() {
        return ["GetNewChatNudgeParameterizedModelPickerRequest|1 current_model #0|2 model_nudges_enabled 8?", RequestedModel];
      }
    };
    GetNewChatNudgeParameterizedModelPickerResponse = class _GetNewChatNudgeParameterizedModelPickerResponse extends __protoMessage3106 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetNewChatNudgeParameterizedModelPickerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetNewChatNudgeParameterizedModelPickerResponse, a, b2);
      }
      static $() {
        return ["GetNewChatNudgeParameterizedModelPickerResponse|1 nudge #0?", NewChatNudgeV2];
      }
    };
    NewChatNudgeV2 = class _NewChatNudgeV2 extends __protoMessage3106 {
      constructor(data) {
        super();
        this.nudgeId = "";
        this.experimentName = "";
        this.variant = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewChatNudgeV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewChatNudgeV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewChatNudgeV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewChatNudgeV2, a, b2);
      }
      static $() {
        return ["NewChatNudgeV2|1 nudge_id 9|2 target_model #0|3 experiment_name 9|4 bump #1 variant|5 ask #2 variant|6 silent_switch #3 variant", RequestedModel, NudgeBumpVariant, NudgeAskVariant, NudgeSilentSwitchVariant];
      }
    };