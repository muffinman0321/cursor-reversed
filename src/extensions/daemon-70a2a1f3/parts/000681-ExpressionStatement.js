SttControl_Type = enumType2(proto3, __protoPackage149, "SttControl.Type", [[0, "UNSPECIFIED"], [1, "STOP"], [2, "CANCEL"]], 1);
    SttClientMessage = class _SttClientMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.payload = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SttClientMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SttClientMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SttClientMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttClientMessage, a, b2);
      }
      static $() {
        return ["SttClientMessage|1 config #0 payload|2 audio #1 payload|3 control #2 payload", SttConfig, SttAudioChunk, SttControl];
      }
    };
    SttServerMessage = class _SttServerMessage extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        this.kind = SttServerMessage_Kind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SttServerMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SttServerMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SttServerMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttServerMessage, a, b2);
      }
      static $() {
        return ["SttServerMessage|1 text 9|2 is_final 8|3 kind #0", SttServerMessage_Kind];
      }
    };
    SttServerMessage_Kind = enumType2(proto3, __protoPackage149, "SttServerMessage.Kind", [[0, "UNSPECIFIED"], [1, "PARTIAL"], [2, "SEGMENT"], [3, "FINAL"]], 1);
    TranscribeAudioRequest = class _TranscribeAudioRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.audio = new Uint8Array(0);
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TranscribeAudioRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TranscribeAudioRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TranscribeAudioRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TranscribeAudioRequest, a, b2);
      }
      static $() {
        return ["TranscribeAudioRequest|1 audio 12|2 mime_type 9|3 language 9?"];
      }
    };
    TranscribeAudioResponse = class _TranscribeAudioResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        this.transcriptionTimeMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TranscribeAudioResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TranscribeAudioResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TranscribeAudioResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TranscribeAudioResponse, a, b2);
      }
      static $() {
        return ["TranscribeAudioResponse|1 text 9|2 transcription_time_ms 3"];
      }
    };
    TextToSpeechRequest = class _TextToSpeechRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TextToSpeechRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TextToSpeechRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TextToSpeechRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TextToSpeechRequest, a, b2);
      }
      static $() {
        return ["TextToSpeechRequest|1 text 9|2 voice_id 9?|3 language 9?|4 speed 2?|5 with_timestamps 8?"];
      }
    };
    TextToSpeechResponse = class _TextToSpeechResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.audio = new Uint8Array(0);
        this.mimeType = "";
        this.synthesisTimeMs = protoInt64.zero;
        this.charStartMs = [];
        this.charEndMs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TextToSpeechResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TextToSpeechResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TextToSpeechResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TextToSpeechResponse, a, b2);
      }
      static $() {
        return ["TextToSpeechResponse|1 audio 12|2 mime_type 9|3 synthesis_time_ms 3|4 char_start_ms 5*|5 char_end_ms 5*"];
      }
    };
    MintRealtimeVoiceSecretRequest = class _MintRealtimeVoiceSecretRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintRealtimeVoiceSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintRealtimeVoiceSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintRealtimeVoiceSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintRealtimeVoiceSecretRequest, a, b2);
      }
      static $() {
        return ["MintRealtimeVoiceSecretRequest|1 language 9?|2 agent_id 9?"];
      }
    };
    MintRealtimeVoiceSecretResponse = class _MintRealtimeVoiceSecretResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.clientSecret = "";
        this.model = "";
        this.websocketUrl = "";
        this.voiceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MintRealtimeVoiceSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MintRealtimeVoiceSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MintRealtimeVoiceSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintRealtimeVoiceSecretResponse, a, b2);
      }
      static $() {
        return ["MintRealtimeVoiceSecretResponse|1 client_secret 9|2 model 9|3 websocket_url 9|4 session_plan #0|5 voice_id 9|6 idle_seconds 5?", RealtimeVoiceSessionPlan];
      }
    };
    SetRealtimeVoiceRequest = class _SetRealtimeVoiceRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        this.voiceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetRealtimeVoiceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetRealtimeVoiceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetRealtimeVoiceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetRealtimeVoiceRequest, a, b2);
      }
      static $() {
        return ["SetRealtimeVoiceRequest|1 agent_id 9?|2 voice_id 9"];
      }
    };
    SetRealtimeVoiceResponse = class _SetRealtimeVoiceResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetRealtimeVoiceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetRealtimeVoiceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetRealtimeVoiceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetRealtimeVoiceResponse, a, b2);
      }
      static $() {
        return ["SetRealtimeVoiceResponse"];
      }
    };
    GetRealtimeVoiceRequest = class _GetRealtimeVoiceRequest extends __protoMessage3140 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRealtimeVoiceRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRealtimeVoiceRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRealtimeVoiceRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRealtimeVoiceRequest, a, b2);
      }
      static $() {
        return ["GetRealtimeVoiceRequest"];
      }
    };
    GetRealtimeVoiceResponse = class _GetRealtimeVoiceResponse extends __protoMessage3140 {
      constructor(data) {
        super();
        this.voiceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetRealtimeVoiceResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetRealtimeVoiceResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetRealtimeVoiceResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRealtimeVoiceResponse, a, b2);
      }
      static $() {
        return ["GetRealtimeVoiceResponse|1 voice_id 9"];
      }
    };
    RealtimeVoiceSessionPlan = class _RealtimeVoiceSessionPlan extends __protoMessage3140 {
      constructor(data) {
        super();
        this.instructions = "";
        this.toolsJson = "";
        this.greetingInstructions = "";
        this.speeds = [];
        this.languages = [];
        this.defaultSpeed = 0;
        this.defaultLanguage = "";
        this.voiceOptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan|1 instructions 9|2 tools_json 9|3 greeting_instructions 9|4 under_way_receipt #0|5 queued_receipt #0|6 stay_silent_refusals #1|7 reply_lines #2|9 speeds #3*|10 languages #4*|12 default_speed 1|13 default_language 9|14 voice_options #4*", RealtimeVoiceSessionPlan_Receipt, RealtimeVoiceSessionPlan_StaySilentRefusals, RealtimeVoiceSessionPlan_ReplyLines, RealtimeVoiceSessionPlan_SpeedOption, RealtimeVoiceSessionPlan_Option];
      }
    };
    RealtimeVoiceSessionPlan_Receipt = class _RealtimeVoiceSessionPlan_Receipt extends __protoMessage3140 {
      constructor(data) {
        super();
        this.outputJson = "";
        this.instructions = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan_Receipt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan_Receipt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan_Receipt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan_Receipt, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.Receipt|1 output_json 9|2 instructions 9"];
      }
    };
    RealtimeVoiceSessionPlan_StaySilentRefusals = class _RealtimeVoiceSessionPlan_StaySilentRefusals extends __protoMessage3140 {
      constructor(data) {
        super();
        this.theyJustSpoke = "";
        this.receiptOwed = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan_StaySilentRefusals().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan_StaySilentRefusals().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan_StaySilentRefusals().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan_StaySilentRefusals, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.StaySilentRefusals|1 they_just_spoke 9|2 receipt_owed 9"];
      }
    };
    RealtimeVoiceSessionPlan_ReplyLines = class _RealtimeVoiceSessionPlan_ReplyLines extends __protoMessage3140 {
      constructor(data) {
        super();
        this.unknownToolErrorTemplate = "";
        this.agentUnreachableAnswer = "";
        this.pauseLine = "";
        this.parkedRefusal = "";
        this.stoppedLine = "";
        this.errorLine = "";
        this.noReplyLine = "";
        this.unreadableLine = "";
        this.newsOwed = "";
        this.toolFailedError = "";
        this.sendTaskMissingRequestError = "";
        this.sendTaskRequestTooLongError = "";
        this.earlierUpdatesAreInTheChat = "";
        this.typedRequestFrameTemplate = "";
        this.ranAfterAnEarlierJobFrameTemplate = "";
        this.answersRequestFrameTemplate = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan_ReplyLines().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan_ReplyLines().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan_ReplyLines().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan_ReplyLines, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.ReplyLines|1 unknown_tool_error_template 9|2 agent_unreachable_answer 9|3 pause_line 9|4 parked_refusal 9|5 stopped_line 9|6 error_line 9|7 no_reply_line 9|8 unreadable_line 9|9 news_owed 9|10 tool_failed_error 9|11 send_task_missing_request_error 9|12 send_task_request_too_long_error 9|13 earlier_updates_are_in_the_chat 9|14 typed_request_frame_template 9|15 ran_after_an_earlier_job_frame_template 9|16 answers_request_frame_template 9"];
      }
    };
    RealtimeVoiceSessionPlan_Option = class _RealtimeVoiceSessionPlan_Option extends __protoMessage3140 {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan_Option().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan_Option().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan_Option().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan_Option, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.Option|1 id 9|2 label 9"];
      }
    };
    RealtimeVoiceSessionPlan_SpeedOption = class _RealtimeVoiceSessionPlan_SpeedOption extends __protoMessage3140 {
      constructor(data) {
        super();
        this.value = 0;
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RealtimeVoiceSessionPlan_SpeedOption().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RealtimeVoiceSessionPlan_SpeedOption().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RealtimeVoiceSessionPlan_SpeedOption().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RealtimeVoiceSessionPlan_SpeedOption, a, b2);
      }
      static $() {
        return ["RealtimeVoiceSessionPlan.SpeedOption|1 value 1|2 label 9"];
      }
    };