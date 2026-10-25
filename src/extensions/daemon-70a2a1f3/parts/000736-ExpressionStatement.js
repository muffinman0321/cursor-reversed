AttachAgentStartupTraceResponse = class _AttachAgentStartupTraceResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AttachAgentStartupTraceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AttachAgentStartupTraceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AttachAgentStartupTraceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachAgentStartupTraceResponse, a, b2);
      }
      static $() {
        return ["AttachAgentStartupTraceResponse|1 event_id 9|3 trace_event #0", AgentStartupTraceEvent];
      }
    };
    CloudCanvasDiagnostic = class _CloudCanvasDiagnostic extends __protoMessage3146 {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasDiagnostic().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasDiagnostic().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasDiagnostic().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasDiagnostic, a, b2);
      }
      static $() {
        return ["CloudCanvasDiagnostic|1 message 9|2 code 9?|3 severity 5?|4 range #0?", CloudCanvasDiagnosticRange];
      }
    };
    CloudCanvasDiagnosticRange = class _CloudCanvasDiagnosticRange extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasDiagnosticRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasDiagnosticRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasDiagnosticRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasDiagnosticRange, a, b2);
      }
      static $() {
        return ["CloudCanvasDiagnosticRange|1 start #0|2 end #0", CloudCanvasDiagnosticPosition];
      }
    };
    CloudCanvasDiagnosticPosition = class _CloudCanvasDiagnosticPosition extends __protoMessage3146 {
      constructor(data) {
        super();
        this.line = 0;
        this.character = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasDiagnosticPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasDiagnosticPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasDiagnosticPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasDiagnosticPosition, a, b2);
      }
      static $() {
        return ["CloudCanvasDiagnosticPosition|1 line 5|2 character 5"];
      }
    };
    WriteCanvasRequest = class _WriteCanvasRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasRequest, a, b2);
      }
      static $() {
        return ["WriteCanvasRequest|1 source 9|2 canvas_id 9?|3 title 9?|4 if_match 9?"];
      }
    };
    WriteCanvasOk = class _WriteCanvasOk extends __protoMessage3146 {
      constructor(data) {
        super();
        this.canvasId = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasOk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasOk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasOk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasOk, a, b2);
      }
      static $() {
        return ["WriteCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 etag 9?"];
      }
    };
    WriteCanvasFailure2 = class _WriteCanvasFailure extends __protoMessage3146 {
      constructor(data) {
        super();
        this.reason = WriteCanvasFailReason2.UNSPECIFIED;
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasFailure, a, b2);
      }
      static $() {
        return ["WriteCanvasFailure|1 reason #0|2 diagnostics #1*|3 detail 9?", WriteCanvasFailReason2, CloudCanvasDiagnostic];
      }
    };
    WriteCanvasResponse = class _WriteCanvasResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteCanvasResponse, a, b2);
      }
      static $() {
        return ["WriteCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", WriteCanvasOk, WriteCanvasFailure2];
      }
    };
    ReadCanvasRequest = class _ReadCanvasRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.canvasId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasRequest, a, b2);
      }
      static $() {
        return ["ReadCanvasRequest|1 canvas_id 9|2 store_id 9?"];
      }
    };
    ReadCanvasOk = class _ReadCanvasOk extends __protoMessage3146 {
      constructor(data) {
        super();
        this.canvasId = "";
        this.url = "";
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasOk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasOk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasOk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasOk, a, b2);
      }
      static $() {
        return ["ReadCanvasOk|1 canvas_id 9|2 title 9?|3 url 9|4 source 9|5 etag 9?"];
      }
    };
    ReadCanvasFailure2 = class _ReadCanvasFailure extends __protoMessage3146 {
      constructor(data) {
        super();
        this.reason = ReadCanvasFailReason2.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasFailure().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasFailure().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasFailure().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasFailure, a, b2);
      }
      static $() {
        return ["ReadCanvasFailure|1 reason #0|2 detail 9?", ReadCanvasFailReason2];
      }
    };
    ReadCanvasResponse = class _ReadCanvasResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.outcome = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadCanvasResponse, a, b2);
      }
      static $() {
        return ["ReadCanvasResponse|1 ok #0 outcome|2 failure #1 outcome", ReadCanvasOk, ReadCanvasFailure2];
      }
    };
    PromptUploadPart = class _PromptUploadPart extends __protoMessage3146 {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.url = "";
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PromptUploadPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PromptUploadPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PromptUploadPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptUploadPart, a, b2);
      }
      static $() {
        return ["PromptUploadPart|1 part_number 5|2 url 9|3 offset_bytes 3|4 size_bytes 3"];
      }
    };
    PresignPromptUploadRequest = class _PresignPromptUploadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.filename = "";
        this.mimeType = "";
        this.contentLengthBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignPromptUploadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignPromptUploadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignPromptUploadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadRequest, a, b2);
      }
      static $() {
        return ["PresignPromptUploadRequest|1 filename 9|2 mime_type 9|3 content_length_bytes 3|4 team_id 5?"];
      }
    };
    PresignPromptUploadResponse = class _PresignPromptUploadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.uploadId = "";
        this.urlsExpireAtMs = protoInt64.zero;
        this.upload = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignPromptUploadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignPromptUploadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignPromptUploadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadResponse, a, b2);
      }
      static $() {
        return ["PresignPromptUploadResponse|1 upload_id 9|3 urls_expire_at_ms 3|5 multipart #0 upload", PresignPromptUploadResponse_Multipart];
      }
    };
    PresignPromptUploadResponse_Multipart = class _PresignPromptUploadResponse_Multipart extends __protoMessage3146 {
      constructor(data) {
        super();
        this.s3UploadId = "";
        this.parts = [];
        this.partSizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PresignPromptUploadResponse_Multipart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PresignPromptUploadResponse_Multipart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PresignPromptUploadResponse_Multipart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadResponse_Multipart, a, b2);
      }
      static $() {
        return ["PresignPromptUploadResponse.Multipart|1 s3_upload_id 9|2 parts #0*|3 part_size_bytes 3", PromptUploadPart];
      }
    };
    CompletePromptUploadRequest = class _CompletePromptUploadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.uploadId = "";
        this.s3UploadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompletePromptUploadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompletePromptUploadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompletePromptUploadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletePromptUploadRequest, a, b2);
      }
      static $() {
        return ["CompletePromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
      }
    };
    CompletePromptUploadResponse = class _CompletePromptUploadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.status = PromptUploadCompletionStatus.UNSPECIFIED;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CompletePromptUploadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CompletePromptUploadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CompletePromptUploadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletePromptUploadResponse, a, b2);
      }
      static $() {
        return ["CompletePromptUploadResponse|1 status #0|2 size_bytes 3", PromptUploadCompletionStatus];
      }
    };
    AbortPromptUploadRequest = class _AbortPromptUploadRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.uploadId = "";
        this.s3UploadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortPromptUploadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortPromptUploadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortPromptUploadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortPromptUploadRequest, a, b2);
      }
      static $() {
        return ["AbortPromptUploadRequest|1 upload_id 9|2 s3_upload_id 9"];
      }
    };
    AbortPromptUploadResponse = class _AbortPromptUploadResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AbortPromptUploadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AbortPromptUploadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AbortPromptUploadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortPromptUploadResponse, a, b2);
      }
      static $() {
        return ["AbortPromptUploadResponse"];
      }
    };
    Keyring = class _Keyring extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        this.name = "";
        this.scope = KeyringScope.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.secretCount = 0;
        this.canManage = false;
        this.canAttach = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Keyring().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Keyring().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Keyring().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Keyring, a, b2);
      }
      static $() {
        return ["Keyring|1 public_id 9|2 name 9|3 scope #0|4 owning_team 5?|5 owning_user 5?|6 created_at_ms 3|7 updated_at_ms 3|8 secret_count 5|9 created_by_user_id 5?|10 can_manage 8|11 can_attach 8", KeyringScope];
      }
    };
    ListKeyringsRequest = class _ListKeyringsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.mode = KeyringListMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringsRequest, a, b2);
      }
      static $() {
        return ["ListKeyringsRequest|1 mode #0", KeyringListMode];
      }
    };
    ListKeyringsResponse = class _ListKeyringsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyrings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringsResponse, a, b2);
      }
      static $() {
        return ["ListKeyringsResponse|1 keyrings #0*", Keyring];
      }
    };
    GetKeyringRequest = class _GetKeyringRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetKeyringRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetKeyringRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetKeyringRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetKeyringRequest, a, b2);
      }
      static $() {
        return ["GetKeyringRequest|1 public_id 9"];
      }
    };
    GetKeyringResponse = class _GetKeyringResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetKeyringResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetKeyringResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetKeyringResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetKeyringResponse, a, b2);
      }
      static $() {
        return ["GetKeyringResponse|1 keyring #0?", Keyring];
      }
    };
    CreateKeyringRequest = class _CreateKeyringRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringRequest, a, b2);
      }
      static $() {
        return ["CreateKeyringRequest|1 name 9"];
      }
    };
    CreateKeyringResponse = class _CreateKeyringResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringResponse, a, b2);
      }
      static $() {
        return ["CreateKeyringResponse|1 keyring #0", Keyring];
      }
    };
    CreateKeyringFromTeamSecretsRequest = class _CreateKeyringFromTeamSecretsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.secretNames = [];
        this.initialGrants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringFromTeamSecretsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringFromTeamSecretsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringFromTeamSecretsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringFromTeamSecretsRequest, a, b2);
      }
      static $() {
        return ["CreateKeyringFromTeamSecretsRequest|1 name 9|2 secret_names 9*|3 initial_grants #0*", KeyringGrant];
      }
    };
    CreateKeyringFromTeamSecretsResponse = class _CreateKeyringFromTeamSecretsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.copiedSecretCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringFromTeamSecretsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringFromTeamSecretsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringFromTeamSecretsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringFromTeamSecretsResponse, a, b2);
      }
      static $() {
        return ["CreateKeyringFromTeamSecretsResponse|1 keyring #0|2 copied_secret_count 5", Keyring];
      }
    };
    CopyTeamSecretsToKeyringRequest = class _CopyTeamSecretsToKeyringRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.secretNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CopyTeamSecretsToKeyringRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CopyTeamSecretsToKeyringRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CopyTeamSecretsToKeyringRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CopyTeamSecretsToKeyringRequest, a, b2);
      }
      static $() {
        return ["CopyTeamSecretsToKeyringRequest|1 keyring_public_id 9|2 secret_names 9*"];
      }
    };
    CopyTeamSecretsToKeyringResponse = class _CopyTeamSecretsToKeyringResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.copiedSecretCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CopyTeamSecretsToKeyringResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CopyTeamSecretsToKeyringResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CopyTeamSecretsToKeyringResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CopyTeamSecretsToKeyringResponse, a, b2);
      }
      static $() {
        return ["CopyTeamSecretsToKeyringResponse|1 copied_secret_count 5"];
      }
    };
    RenameKeyringRequest = class _RenameKeyringRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameKeyringRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameKeyringRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameKeyringRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameKeyringRequest, a, b2);
      }
      static $() {
        return ["RenameKeyringRequest|1 public_id 9|2 name 9"];
      }
    };
    RenameKeyringResponse = class _RenameKeyringResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RenameKeyringResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RenameKeyringResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RenameKeyringResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameKeyringResponse, a, b2);
      }
      static $() {
        return ["RenameKeyringResponse|1 keyring #0", Keyring];
      }
    };
    DeleteKeyringRequest = class _DeleteKeyringRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteKeyringRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteKeyringRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteKeyringRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteKeyringRequest, a, b2);
      }
      static $() {
        return ["DeleteKeyringRequest|1 public_id 9"];
      }
    };
    DeleteKeyringResponse = class _DeleteKeyringResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteKeyringResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteKeyringResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteKeyringResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteKeyringResponse, a, b2);
      }
      static $() {
        return ["DeleteKeyringResponse"];
      }
    };
    KeyringSecret = class _KeyringSecret extends __protoMessage3146 {
      constructor(data) {
        super();
        this.name = "";
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeyringSecret().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeyringSecret().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeyringSecret().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeyringSecret, a, b2);
      }
      static $() {
        return ["KeyringSecret|1 name 9|2 level #0|3 created_at_ms 3|4 updated_at_ms 3", BackgroundComposerSecretLevel];
      }
    };
    ListKeyringSecretsRequest = class _ListKeyringSecretsRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringSecretsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringSecretsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringSecretsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringSecretsRequest, a, b2);
      }
      static $() {
        return ["ListKeyringSecretsRequest|1 keyring_public_id 9"];
      }
    };
    ListKeyringSecretsResponse = class _ListKeyringSecretsResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        this.secrets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListKeyringSecretsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListKeyringSecretsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListKeyringSecretsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListKeyringSecretsResponse, a, b2);
      }
      static $() {
        return ["ListKeyringSecretsResponse|1 secrets #0*", KeyringSecret];
      }
    };
    CreateKeyringSecretRequest = class _CreateKeyringSecretRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.name = "";
        this.value = "";
        this.level = BackgroundComposerSecretLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringSecretRequest, a, b2);
      }
      static $() {
        return ["CreateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9|4 level #0", BackgroundComposerSecretLevel];
      }
    };
    CreateKeyringSecretResponse = class _CreateKeyringSecretResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateKeyringSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateKeyringSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateKeyringSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateKeyringSecretResponse, a, b2);
      }
      static $() {
        return ["CreateKeyringSecretResponse"];
      }
    };
    UpdateKeyringSecretRequest = class _UpdateKeyringSecretRequest extends __protoMessage3146 {
      constructor(data) {
        super();
        this.keyringPublicId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateKeyringSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateKeyringSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateKeyringSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateKeyringSecretRequest, a, b2);
      }
      static $() {
        return ["UpdateKeyringSecretRequest|1 keyring_public_id 9|2 name 9|3 value 9?|4 level #0?", BackgroundComposerSecretLevel];
      }
    };
    UpdateKeyringSecretResponse = class _UpdateKeyringSecretResponse extends __protoMessage3146 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateKeyringSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateKeyringSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateKeyringSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateKeyringSecretResponse, a, b2);
      }
      static $() {
        return ["UpdateKeyringSecretResponse"];
      }
    };