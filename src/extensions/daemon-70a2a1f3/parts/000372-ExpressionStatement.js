RemoveGrokAdminGuardrailResponse = class _RemoveGrokAdminGuardrailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RemoveGrokAdminGuardrailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RemoveGrokAdminGuardrailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RemoveGrokAdminGuardrailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RemoveGrokAdminGuardrailResponse, a, b2);
      }
      static $() {
        return ["RemoveGrokAdminGuardrailResponse|1 status #0", GrokAdminCallStatus];
      }
    };
    SetGrokAdminGuardrailActiveRequest = class _SetGrokAdminGuardrailActiveRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGrokAdminGuardrailActiveRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGrokAdminGuardrailActiveRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGrokAdminGuardrailActiveRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGrokAdminGuardrailActiveRequest, a, b2);
      }
      static $() {
        return ["SetGrokAdminGuardrailActiveRequest|1 team_id 5|2 guardrail_id 9"];
      }
    };
    SetGrokAdminGuardrailActiveResponse = class _SetGrokAdminGuardrailActiveResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.guardrails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetGrokAdminGuardrailActiveResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetGrokAdminGuardrailActiveResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetGrokAdminGuardrailActiveResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetGrokAdminGuardrailActiveResponse, a, b2);
      }
      static $() {
        return ["SetGrokAdminGuardrailActiveResponse|1 status #0|2 guardrails #1*", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    DeactivateGrokAdminGuardrailRequest = class _DeactivateGrokAdminGuardrailRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.guardrailId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeactivateGrokAdminGuardrailRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeactivateGrokAdminGuardrailRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeactivateGrokAdminGuardrailRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeactivateGrokAdminGuardrailRequest, a, b2);
      }
      static $() {
        return ["DeactivateGrokAdminGuardrailRequest|1 team_id 5|2 guardrail_id 9"];
      }
    };
    DeactivateGrokAdminGuardrailResponse = class _DeactivateGrokAdminGuardrailResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.guardrails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeactivateGrokAdminGuardrailResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeactivateGrokAdminGuardrailResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeactivateGrokAdminGuardrailResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeactivateGrokAdminGuardrailResponse, a, b2);
      }
      static $() {
        return ["DeactivateGrokAdminGuardrailResponse|1 status #0|2 guardrails #1*", GrokAdminCallStatus, GrokAdminGuardrail];
      }
    };
    GrokAdminBlockedUrlInfo = class _GrokAdminBlockedUrlInfo extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasBlocklist = false;
        this.entryCount = protoInt64.zero;
        this.fileName = "";
        this.version = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminBlockedUrlInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminBlockedUrlInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminBlockedUrlInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminBlockedUrlInfo, a, b2);
      }
      static $() {
        return ["GrokAdminBlockedUrlInfo|1 has_blocklist 8|2 entry_count 3|3 uploaded_at 3?|4 file_name 9|5 version 5"];
      }
    };
    GetGrokAdminBlockedUrlsRequest = class _GetGrokAdminBlockedUrlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminBlockedUrlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminBlockedUrlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminBlockedUrlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminBlockedUrlsRequest, a, b2);
      }
      static $() {
        return ["GetGrokAdminBlockedUrlsRequest|1 team_id 5"];
      }
    };
    GetGrokAdminBlockedUrlsResponse = class _GetGrokAdminBlockedUrlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetGrokAdminBlockedUrlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetGrokAdminBlockedUrlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetGrokAdminBlockedUrlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGrokAdminBlockedUrlsResponse, a, b2);
      }
      static $() {
        return ["GetGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", GrokAdminCallStatus, GrokAdminBlockedUrlInfo];
      }
    };
    UploadGrokAdminBlockedUrlsRequest = class _UploadGrokAdminBlockedUrlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.fileName = "";
        this.content = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UploadGrokAdminBlockedUrlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UploadGrokAdminBlockedUrlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UploadGrokAdminBlockedUrlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UploadGrokAdminBlockedUrlsRequest, a, b2);
      }
      static $() {
        return ["UploadGrokAdminBlockedUrlsRequest|1 team_id 5|2 file_name 9|3 content 12"];
      }
    };
    UploadGrokAdminBlockedUrlsResponse = class _UploadGrokAdminBlockedUrlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UploadGrokAdminBlockedUrlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UploadGrokAdminBlockedUrlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UploadGrokAdminBlockedUrlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UploadGrokAdminBlockedUrlsResponse, a, b2);
      }
      static $() {
        return ["UploadGrokAdminBlockedUrlsResponse|1 status #0|2 info #1", GrokAdminCallStatus, GrokAdminBlockedUrlInfo];
      }
    };
    DeleteGrokAdminBlockedUrlsRequest = class _DeleteGrokAdminBlockedUrlsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokAdminBlockedUrlsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokAdminBlockedUrlsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokAdminBlockedUrlsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokAdminBlockedUrlsRequest, a, b2);
      }
      static $() {
        return ["DeleteGrokAdminBlockedUrlsRequest|1 team_id 5"];
      }
    };
    DeleteGrokAdminBlockedUrlsResponse = class _DeleteGrokAdminBlockedUrlsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokAdminBlockedUrlsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokAdminBlockedUrlsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokAdminBlockedUrlsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokAdminBlockedUrlsResponse, a, b2);
      }
      static $() {
        return ["DeleteGrokAdminBlockedUrlsResponse|1 status #0", GrokAdminCallStatus];
      }
    };
    GrokAdminOnboardingPrompt = class _GrokAdminOnboardingPrompt extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.promptText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrokAdminOnboardingPrompt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrokAdminOnboardingPrompt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrokAdminOnboardingPrompt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrokAdminOnboardingPrompt, a, b2);
      }
      static $() {
        return ["GrokAdminOnboardingPrompt|1 id 9|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
      }
    };
    ListGrokAdminOnboardingPromptsRequest = class _ListGrokAdminOnboardingPromptsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokAdminOnboardingPromptsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokAdminOnboardingPromptsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokAdminOnboardingPromptsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokAdminOnboardingPromptsRequest, a, b2);
      }
      static $() {
        return ["ListGrokAdminOnboardingPromptsRequest|1 team_id 5"];
      }
    };
    ListGrokAdminOnboardingPromptsResponse = class _ListGrokAdminOnboardingPromptsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListGrokAdminOnboardingPromptsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListGrokAdminOnboardingPromptsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListGrokAdminOnboardingPromptsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrokAdminOnboardingPromptsResponse, a, b2);
      }
      static $() {
        return ["ListGrokAdminOnboardingPromptsResponse|1 status #0|2 prompts #1*", GrokAdminCallStatus, GrokAdminOnboardingPrompt];
      }
    };
    CreateGrokAdminOnboardingPromptRequest = class _CreateGrokAdminOnboardingPromptRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.promptText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokAdminOnboardingPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokAdminOnboardingPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokAdminOnboardingPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokAdminOnboardingPromptRequest, a, b2);
      }
      static $() {
        return ["CreateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_text 9|3 source 9?|4 connector_id 9?"];
      }
    };
    CreateGrokAdminOnboardingPromptResponse = class _CreateGrokAdminOnboardingPromptResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateGrokAdminOnboardingPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateGrokAdminOnboardingPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateGrokAdminOnboardingPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateGrokAdminOnboardingPromptResponse, a, b2);
      }
      static $() {
        return ["CreateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", GrokAdminCallStatus, GrokAdminOnboardingPrompt];
      }
    };
    UpdateGrokAdminOnboardingPromptRequest = class _UpdateGrokAdminOnboardingPromptRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.promptId = "";
        this.promptText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminOnboardingPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminOnboardingPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminOnboardingPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminOnboardingPromptRequest, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9|3 prompt_text 9|4 source 9?|5 connector_id 9?"];
      }
    };
    UpdateGrokAdminOnboardingPromptResponse = class _UpdateGrokAdminOnboardingPromptResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateGrokAdminOnboardingPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateGrokAdminOnboardingPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateGrokAdminOnboardingPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateGrokAdminOnboardingPromptResponse, a, b2);
      }
      static $() {
        return ["UpdateGrokAdminOnboardingPromptResponse|1 status #0|2 prompt #1", GrokAdminCallStatus, GrokAdminOnboardingPrompt];
      }
    };
    DeleteGrokAdminOnboardingPromptRequest = class _DeleteGrokAdminOnboardingPromptRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.promptId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokAdminOnboardingPromptRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokAdminOnboardingPromptRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokAdminOnboardingPromptRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokAdminOnboardingPromptRequest, a, b2);
      }
      static $() {
        return ["DeleteGrokAdminOnboardingPromptRequest|1 team_id 5|2 prompt_id 9"];
      }
    };
    DeleteGrokAdminOnboardingPromptResponse = class _DeleteGrokAdminOnboardingPromptResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteGrokAdminOnboardingPromptResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteGrokAdminOnboardingPromptResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteGrokAdminOnboardingPromptResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteGrokAdminOnboardingPromptResponse, a, b2);
      }
      static $() {
        return ["DeleteGrokAdminOnboardingPromptResponse|1 status #0", GrokAdminCallStatus];
      }
    };
    XaiManagementApiKey = class _XaiManagementApiKey extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeyId = "";
        this.maskedKey = "";
        this.name = "";
        this.acls = [];
        this.createdAt = protoInt64.zero;
        this.updatedAt = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiManagementApiKey().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiManagementApiKey().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiManagementApiKey().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiManagementApiKey, a, b2);
      }
      static $() {
        return ["XaiManagementApiKey|1 api_key_id 9|2 masked_key 9|3 name 9|4 acls 9*|5 created_at 3|6 updated_at 3"];
      }
    };
    XaiManagementApiKeyEndpointAcl = class _XaiManagementApiKeyEndpointAcl extends __protoMessage3116 {
      constructor(data) {
        super();
        this.acl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _XaiManagementApiKeyEndpointAcl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _XaiManagementApiKeyEndpointAcl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _XaiManagementApiKeyEndpointAcl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_XaiManagementApiKeyEndpointAcl, a, b2);
      }
      static $() {
        return ["XaiManagementApiKeyEndpointAcl|1 acl 9|2 description 9?"];
      }
    };
    ListXaiManagementApiKeysRequest = class _ListXaiManagementApiKeysRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiManagementApiKeysRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiManagementApiKeysRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiManagementApiKeysRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiManagementApiKeysRequest, a, b2);
      }
      static $() {
        return ["ListXaiManagementApiKeysRequest|1 team_id 5"];
      }
    };
    ListXaiManagementApiKeysResponse = class _ListXaiManagementApiKeysResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiManagementApiKeysResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiManagementApiKeysResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiManagementApiKeysResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiManagementApiKeysResponse, a, b2);
      }
      static $() {
        return ["ListXaiManagementApiKeysResponse|1 api_keys #0*|2 team_linked 8?", XaiManagementApiKey];
      }
    };
    CreateXaiManagementApiKeyRequest = class _CreateXaiManagementApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.name = "";
        this.acls = [];
        this.ipRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateXaiManagementApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateXaiManagementApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateXaiManagementApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateXaiManagementApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateXaiManagementApiKeyRequest|1 team_id 5|2 name 9|3 acls 9*|4 ip_ranges 9*"];
      }
    };
    CreateXaiManagementApiKeyResponse = class _CreateXaiManagementApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.apiKeyId = "";
        this.acls = [];
        this.ipRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateXaiManagementApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateXaiManagementApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateXaiManagementApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateXaiManagementApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateXaiManagementApiKeyResponse|1 api_key 9|2 api_key_id 9|3 acls 9*|4 ip_ranges 9*"];
      }
    };
    UpdateXaiManagementApiKeyRequest = class _UpdateXaiManagementApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        this.name = "";
        this.acls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateXaiManagementApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateXaiManagementApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateXaiManagementApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateXaiManagementApiKeyRequest, a, b2);
      }
      static $() {
        return ["UpdateXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9|3 name 9|4 acls 9*"];
      }
    };
    UpdateXaiManagementApiKeyResponse = class _UpdateXaiManagementApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateXaiManagementApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateXaiManagementApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateXaiManagementApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateXaiManagementApiKeyResponse, a, b2);
      }
      static $() {
        return ["UpdateXaiManagementApiKeyResponse"];
      }
    };
    DeleteXaiManagementApiKeyRequest = class _DeleteXaiManagementApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteXaiManagementApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteXaiManagementApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteXaiManagementApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteXaiManagementApiKeyRequest, a, b2);
      }
      static $() {
        return ["DeleteXaiManagementApiKeyRequest|1 team_id 5|2 api_key_id 9"];
      }
    };
    DeleteXaiManagementApiKeyResponse = class _DeleteXaiManagementApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteXaiManagementApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteXaiManagementApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteXaiManagementApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteXaiManagementApiKeyResponse, a, b2);
      }
      static $() {
        return ["DeleteXaiManagementApiKeyResponse"];
      }
    };
    ListXaiManagementApiKeyEndpointAclsRequest = class _ListXaiManagementApiKeyEndpointAclsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiManagementApiKeyEndpointAclsRequest, a, b2);
      }
      static $() {
        return ["ListXaiManagementApiKeyEndpointAclsRequest|1 team_id 5"];
      }
    };
    ListXaiManagementApiKeyEndpointAclsResponse = class _ListXaiManagementApiKeyEndpointAclsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.acls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListXaiManagementApiKeyEndpointAclsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListXaiManagementApiKeyEndpointAclsResponse, a, b2);
      }
      static $() {
        return ["ListXaiManagementApiKeyEndpointAclsResponse|1 acls #0*", XaiManagementApiKeyEndpointAcl];
      }
    };
    OrganizationApiKey = class _OrganizationApiKey extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.maskedKey = "";
        this.name = "";
        this.createdAt = protoInt64.zero;
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OrganizationApiKey().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OrganizationApiKey().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OrganizationApiKey().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OrganizationApiKey, a, b2);
      }
      static $() {
        return ["OrganizationApiKey|1 id 9|2 masked_key 9|3 name 9|4 created_at 3|5 scopes 9*|6 expires_at 3?"];
      }
    };
    CreateOrganizationApiKeyRequest = class _CreateOrganizationApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.name = "";
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationApiKeyRequest, a, b2);
      }
      static $() {
        return ["CreateOrganizationApiKeyRequest|1 organization_id 9|2 name 9|3 scopes 9*|4 expires_at 3?"];
      }
    };
    CreateOrganizationApiKeyResponse = class _CreateOrganizationApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.apiKey = "";
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateOrganizationApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateOrganizationApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateOrganizationApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateOrganizationApiKeyResponse, a, b2);
      }
      static $() {
        return ["CreateOrganizationApiKeyResponse|1 api_key 9|2 api_key_id 9"];
      }
    };
    RevokeOrganizationApiKeyRequest = class _RevokeOrganizationApiKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        this.apiKeyId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeOrganizationApiKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeOrganizationApiKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeOrganizationApiKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeOrganizationApiKeyRequest, a, b2);
      }
      static $() {
        return ["RevokeOrganizationApiKeyRequest|1 organization_id 9|2 api_key_id 9"];
      }
    };
    RevokeOrganizationApiKeyResponse = class _RevokeOrganizationApiKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeOrganizationApiKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeOrganizationApiKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeOrganizationApiKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeOrganizationApiKeyResponse, a, b2);
      }
      static $() {
        return ["RevokeOrganizationApiKeyResponse"];
      }
    };
    ListOrganizationApiKeysRequest = class _ListOrganizationApiKeysRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.organizationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListOrganizationApiKeysRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListOrganizationApiKeysRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListOrganizationApiKeysRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListOrganizationApiKeysRequest, a, b2);
      }
      static $() {
        return ["ListOrganizationApiKeysRequest|1 organization_id 9"];
      }
    };