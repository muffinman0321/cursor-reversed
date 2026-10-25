RevokeKeyringSecretRequest = class _RevokeKeyringSecretRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeKeyringSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeKeyringSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeKeyringSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeKeyringSecretRequest, a, b2);
      }
      static $() {
        return ["RevokeKeyringSecretRequest|1 keyring_public_id 9|2 name 9"];
      }
    };
    RevokeKeyringSecretResponse = class _RevokeKeyringSecretResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeKeyringSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeKeyringSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeKeyringSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeKeyringSecretResponse, a, b2);
      }
      static $() {
        return ["RevokeKeyringSecretResponse"];
      }
    };
    KeyringGrant = class _KeyringGrant extends __protoMessage3146 {
      constructor(data) {
        super();
        this.principalType = KeyringPrincipalType.UNSPECIFIED;
        this.principalId = "";
        this.accessLevel = KeyringAccessLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeyringGrant().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeyringGrant().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeyringGrant().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeyringGrant, a, b2);
      }
      static $() {
        return ["KeyringGrant|1 principal_type #0|2 principal_id 9|3 access_level #1", KeyringPrincipalType, KeyringAccessLevel];
      }
    };
    ListKeyringGrantsRequest = class _ListKeyringGrantsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringGrantsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringGrantsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringGrantsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringGrantsRequest, a, b2);
      }
      static $() {
        return ["ListKeyringGrantsRequest|1 keyring_public_id 9"];
      }
    };
    ListKeyringGrantsResponse = class _ListKeyringGrantsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.grants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringGrantsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringGrantsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringGrantsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringGrantsResponse, a, b2);
      }
      static $() {
        return ["ListKeyringGrantsResponse|1 grants #0*", KeyringGrant];
      }
    };
    GrantKeyringPermissionsRequest = class _GrantKeyringPermissionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.principalType = KeyringPrincipalType.UNSPECIFIED;
        this.principalId = "";
        this.accessLevel = KeyringAccessLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrantKeyringPermissionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrantKeyringPermissionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrantKeyringPermissionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrantKeyringPermissionsRequest, a, b2);
      }
      static $() {
        return ["GrantKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", KeyringPrincipalType, KeyringAccessLevel];
      }
    };
    GrantKeyringPermissionsResponse = class _GrantKeyringPermissionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrantKeyringPermissionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrantKeyringPermissionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrantKeyringPermissionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrantKeyringPermissionsResponse, a, b2);
      }
      static $() {
        return ["GrantKeyringPermissionsResponse"];
      }
    };
    UpdateKeyringPermissionsRequest = class _UpdateKeyringPermissionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.principalType = KeyringPrincipalType.UNSPECIFIED;
        this.principalId = "";
        this.accessLevel = KeyringAccessLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateKeyringPermissionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateKeyringPermissionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateKeyringPermissionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateKeyringPermissionsRequest, a, b2);
      }
      static $() {
        return ["UpdateKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", KeyringPrincipalType, KeyringAccessLevel];
      }
    };
    UpdateKeyringPermissionsResponse = class _UpdateKeyringPermissionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateKeyringPermissionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateKeyringPermissionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateKeyringPermissionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateKeyringPermissionsResponse, a, b2);
      }
      static $() {
        return ["UpdateKeyringPermissionsResponse"];
      }
    };
    RevokeKeyringPermissionsRequest = class _RevokeKeyringPermissionsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.principalType = KeyringPrincipalType.UNSPECIFIED;
        this.principalId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeKeyringPermissionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeKeyringPermissionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeKeyringPermissionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeKeyringPermissionsRequest, a, b2);
      }
      static $() {
        return ["RevokeKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9", KeyringPrincipalType];
      }
    };
    RevokeKeyringPermissionsResponse = class _RevokeKeyringPermissionsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeKeyringPermissionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeKeyringPermissionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeKeyringPermissionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeKeyringPermissionsResponse, a, b2);
      }
      static $() {
        return ["RevokeKeyringPermissionsResponse"];
      }
    };
    CloudAgentVoiceCall = class _CloudAgentVoiceCall extends __protoMessage3146 {
      constructor(data) {
        super();
        this.callId = "";
        this.anchorLineId = "";
        this.startedAtMs = protoInt64.zero;
        this.turns = [];
        this.userTurnCount = 0;
        this.assistantTurnCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentVoiceCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentVoiceCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentVoiceCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVoiceCall, a, b2);
      }
      static $() {
        return ["CloudAgentVoiceCall|1 call_id 9|2 anchor_line_id 9|3 anchor_server_line_id 9?|4 started_at_ms 3|5 connected_at_ms 3?|6 ended_at_ms 3?|7 turns #0*|8 user_turn_count 13|9 assistant_turn_count 13|10 last_heard_at_ms 3?", CloudAgentVoiceCall_Turn];
      }
    };
    CloudAgentVoiceCall_Turn = class _CloudAgentVoiceCall_Turn extends __protoMessage3146 {
      constructor(data) {
        super();
        this.speaker = CloudAgentVoiceCall_Turn_Speaker.UNSPECIFIED;
        this.text = "";
        this.itemId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudAgentVoiceCall_Turn().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudAgentVoiceCall_Turn().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudAgentVoiceCall_Turn().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVoiceCall_Turn, a, b2);
      }
      static $() {
        return ["CloudAgentVoiceCall.Turn|1 speaker #0|2 text 9|3 item_id 9", CloudAgentVoiceCall_Turn_Speaker];
      }
    };
    CloudAgentVoiceCall_Turn_Speaker = enumType2(proto3, __protoPackage155, "CloudAgentVoiceCall.Turn.Speaker", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1);
    SaveCloudAgentVoiceCallRequest = class _SaveCloudAgentVoiceCallRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveCloudAgentVoiceCallRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveCloudAgentVoiceCallRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveCloudAgentVoiceCallRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveCloudAgentVoiceCallRequest, a, b2);
      }
      static $() {
        return ["SaveCloudAgentVoiceCallRequest|1 bc_id 9|2 call #0", CloudAgentVoiceCall];
      }
    };
    SaveCloudAgentVoiceCallResponse = class _SaveCloudAgentVoiceCallResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveCloudAgentVoiceCallResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveCloudAgentVoiceCallResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveCloudAgentVoiceCallResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveCloudAgentVoiceCallResponse, a, b2);
      }
      static $() {
        return ["SaveCloudAgentVoiceCallResponse|1 call #0", CloudAgentVoiceCall];
      }
    };