class LI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LI, t, r);
      }
      static $() {
        return ["GetDefaultModelForCliRequest"];
      }
    }
    class GI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GI, t, r);
      }
      static $() {
        return ["GetDefaultModelForCliResponse|1 model #0", Yb];
      }
    }
    class zI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zI, t, r);
      }
      static $() {
        return ["GetAllowedModelIntentsRequest"];
      }
    }
    class KI extends qI {
      constructor(t) {
        super(), this.modelIntents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KI, t, r);
      }
      static $() {
        return ["GetAllowedModelIntentsResponse|1 model_intents 9*"];
      }
    }
    class jI extends qI {
      constructor(t) {
        super(), this.id = new Uint8Array(0), this.value = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jI, t, r);
      }
      static $() {
        return ["BlobEntry|1 id 12|2 value 12"];
      }
    }
    class VI extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.blobs = [], this.chunkIndex = 0, this.totalChunks = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VI, t, r);
      }
      static $() {
        return ["UploadConversationBlobsRequest|1 conversation_id 9|2 blobs #0*|3 chunk_index 5|4 total_chunks 5", jI];
      }
    }
    class HI extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HI, t, r);
      }
      static $() {
        return ["UploadConversationBlobsResponse"];
      }
    }
    class WI extends qI {
      constructor(t) {
        super(), this.invocationId = "", this.attemptRequestId = "", this.attempt = 0, this.startedAt = "", this.completedAt = "", this.modelId = "", this.providerName = "", this.status = bI.UNSPECIFIED, this.messages = [], this.responseMessages = [], this.toolsJson = "", this.promptTokens = a.protoInt64.zero, this.completionTokens = a.protoInt64.zero, this.totalTokens = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WI, t, r);
      }
      static $() {
        return ["LocalPromptQualityInvocation|1 invocation_id 9|2 attempt_request_id 9|3 attempt 5|4 started_at 9|5 completed_at 9|6 model_id 9|7 provider_name 9|8 status #0|9 messages 12*|10 response_messages 12*|11 tools_json 9|12 prompt_tokens 3|13 completion_tokens 3|14 total_tokens 3|15 token_limit 3?|16 error_message 9?|17 prompt_tag 9?|18 feature_type 9?", bI];
      }
    }
    class QI extends qI {
      constructor(t) {
        super(), this.schemaVersion = 0, this.generationUuid = "", this.conversationId = "", this.payloadDigest = "", this.invocations = [], this.terminalStatus = bI.UNSPECIFIED, this.createdAt = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QI, t, r);
      }
      static $() {
        return ["UploadLocalAgentRunToPromptQualityRequest|1 schema_version 5|2 generation_uuid 9|3 conversation_id 9|4 payload_digest 9|5 invocations #0*|6 terminal_status #1|7 created_at 9", WI, bI];
      }
    }
    class YI extends qI {
      constructor(t) {
        super(), this.requestId = "", this.primaryInvocationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YI, t, r);
      }
      static $() {
        return ["UploadLocalAgentRunToPromptQualityResponse|1 request_id 9|2 primary_invocation_id 9"];
      }
    }
    class XI extends qI {
      constructor(t) {
        super(), this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XI, t, r);
      }
      static $() {
        return ["GetSignedUrlForAttachedMediaRequest|3 conversation_id 9|1 key 9?|2 mime_type 9?|4 content_length_bytes 3?"];
      }
    }
    class ZI extends qI {
      constructor(t) {
        super(), this.key = "", this.postUrl = "", this.getUrl = "", this.expiresAtUnixMs = a.protoInt64.zero, this.refreshAfterUnixMs = a.protoInt64.zero, this.postFields = {}, this.putUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZI().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZI().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZI().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZI, t, r);
      }
      static $() {
        return ["GetSignedUrlForAttachedMediaResponse|1 key 9|2 post_url 9|3 get_url 9|4 expires_at_unix_ms 3|5 refresh_after_unix_ms 3|6 post_fields 9,9|7 put_url 9"];
      }
    }
    class tT extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.sourceConversationId = "", this.sourceRequestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tT, t, r);
      }
      static $() {
        return ["NotifyConversationCloneRequest|1 conversation_id 9|2 source_conversation_id 9|3 source_request_id 9"];
      }
    }
    class rT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rT, t, r);
      }
      static $() {
        return ["NotifyConversationCloneResponse"];
      }
    }
    class eT extends qI {
      constructor(t) {
        super(), this.currentModel = "", this.maxMode = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eT, t, r);
      }
      static $() {
        return ["GetNewChatNudgeLegacyModelPickerRequest|1 current_model 9|2 max_mode 8"];
      }
    }
    class nT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nT, t, r);
      }
      static $() {
        return ["GetNewChatNudgeLegacyModelPickerResponse|1 nudge #0?", aT];
      }
    }
    class sT extends qI {
      constructor(t) {
        super(), this.bannerMessage = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sT, t, r);
      }
      static $() {
        return ["NudgeBumpVariant|1 banner_message 9|2 banner_description 9?"];
      }
    }
    class iT extends qI {
      constructor(t) {
        super(), this.popupMessage = "", this.acceptLabel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iT, t, r);
      }
      static $() {
        return ["NudgeAskVariant|1 popup_message 9|2 accept_label 9"];
      }
    }
    class oT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oT, t, r);
      }
      static $() {
        return ["NudgeSilentSwitchVariant"];
      }
    }
    class aT extends qI {
      constructor(t) {
        super(), this.nudgeId = "", this.targetModel = "", this.experimentName = "", this.variant = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aT, t, r);
      }
      static $() {
        return ["NewChatNudge|1 nudge_id 9|2 target_model 9|3 experiment_name 9|4 bump #0 variant|5 ask #1 variant|6 silent_switch #2 variant", sT, iT, oT];
      }
    }
    class uT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uT, t, r);
      }
      static $() {
        return ["ListLocalSubscriptionToolsRequest"];
      }
    }
    class cT extends qI {
      constructor(t) {
        super(), this.toolName = "", this.description = "", this.inputSchemaJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cT, t, r);
      }
      static $() {
        return ["LocalSubscriptionToolDefinition|1 tool_name 9|2 description 9|3 input_schema_json 9"];
      }
    }
    class lT extends qI {
      constructor(t) {
        super(), this.tools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lT, t, r);
      }
      static $() {
        return ["ListLocalSubscriptionToolsResponse|1 tools #0*", cT];
      }
    }
    class mT extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.toolName = "", this.toolArgsJson = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mT, t, r);
      }
      static $() {
        return ["CallLocalSubscriptionToolRequest|1 conversation_id 9|2 tool_name 9|3 tool_args_json 9"];
      }
    }
    class dT extends qI {
      constructor(t) {
        super(), this.resultJson = "", this.isError = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dT, t, r);
      }
      static $() {
        return ["CallLocalSubscriptionToolResponse|1 result_json 9|2 is_error 8|3 watch_expires_at_unix_ms 3?"];
      }
    }
    class fT extends qI {
      constructor(t) {
        super(), this.subscriptionId = "", this.eventId = "", this.inboxRelPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fT, t, r);
      }
      static $() {
        return ["SubscriptionDeliveryEntry|1 subscription_id 9|2 event_id 9|3 inbox_rel_path 9"];
      }
    }
    class pT extends qI {
      constructor(t) {
        super(), this.subscriptionId = "", this.inboxRelPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pT, t, r);
      }
      static $() {
        return ["SubscriptionRemovedEntry|1 subscription_id 9|2 inbox_rel_path 9"];
      }
    }
    class hT extends qI {
      constructor(t) {
        super(), this.localAgentMailboxEntryId = "", this.payload = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hT, t, r);
      }
      static $() {
        return ["LocalAgentMailboxEntry|1 local_agent_mailbox_entry_id 9|2 subscription_delivery #0 payload|3 subscription_removed #1 payload", fT, pT];
      }
    }
    class gT extends qI {
      constructor(t) {
        super(), this.conversations = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gT, t, r);
      }
      static $() {
        return ["StreamLocalAgentMailboxRequest|1 conversations #0*", _T];
      }
    }
    class _T extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.afterOffset = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _T().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _T().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _T().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_T, t, r);
      }
      static $() {
        return ["StreamLocalAgentMailboxRequest.ConversationCursor|1 conversation_id 9|2 after_offset 9"];
      }
    }
    class yT extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.offset = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yT, t, r);
      }
      static $() {
        return ["LocalAgentMailboxDelivery|1 conversation_id 9|2 offset 9|3 entry #0", hT];
      }
    }
    class wT extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.afterOffset = "", this.resumeOffset = "", this.reason = vI.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wT, t, r);
      }
      static $() {
        return ["LocalAgentMailboxGap|1 conversation_id 9|2 after_offset 9|3 resume_offset 9|4 reason #0", vI];
      }
    }
    class JT extends qI {
      constructor(t) {
        super(), this.conversationId = "", this.reason = kI.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JT, t, r);
      }
      static $() {
        return ["LocalAgentMailboxEnded|1 conversation_id 9|2 reason #0", kI];
      }
    }
    class ST extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ST().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ST().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ST().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ST, t, r);
      }
      static $() {
        return ["StreamLocalAgentMailboxHeartbeat"];
      }
    }
    class BT extends qI {
      constructor(t) {
        super(), this.message = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BT, t, r);
      }
      static $() {
        return ["StreamLocalAgentMailboxResponse|1 delivery #0 message|2 heartbeat #1 message|3 gap #2 message|4 ended #3 message", yT, ST, wT, JT];
      }
    }
    class qT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qT, t, r);
      }
      static $() {
        return ["GetNewChatNudgeParameterizedModelPickerRequest|1 current_model #0|2 model_nudges_enabled 8?", NB];
      }
    }
    class bT extends qI {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bT, t, r);
      }
      static $() {
        return ["GetNewChatNudgeParameterizedModelPickerResponse|1 nudge #0?", vT];
      }
    }
    class vT extends qI {
      constructor(t) {
        super(), this.nudgeId = "", this.experimentName = "", this.variant = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vT, t, r);
      }
      static $() {
        return ["NewChatNudgeV2|1 nudge_id 9|2 target_model #0|3 experiment_name 9|4 bump #1 variant|5 ask #2 variant|6 silent_switch #3 variant", NB, sT, iT, oT];
      }
    }
    class kT extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class PT extends kT {
      constructor(t) {
        super(), this.requestId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PT, t, r);
      }
      static $() {
        return ["BidiRequestId|1 request_id 9"];
      }
    }
    class IT extends kT {
      constructor(t) {
        super(), this.data = "", this.appendSeqno = a.protoInt64.zero, this.dataBinary = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IT, t, r);
      }
      static $() {
        return ["BidiAppendRequest|1 data 9|2 request_id #0|3 append_seqno 3|4 data_binary 12", PT];
      }
    }
    class TT extends kT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TT, t, r);
      }
      static $() {
        return ["BidiAppendResponse"];
      }
    }
    class xT extends kT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xT, t, r);
      }
      static $() {
        return ["BidiPollRequest|1 request_id #0|2 start_request 8?", PT];
      }
    }
    class ET extends kT {
      constructor(t) {
        super(), this.seqno = a.protoInt64.zero, this.data = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ET().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ET().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ET().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ET, t, r);
      }
      static $() {
        return ["BidiPollResponse|1 seqno 3|2 data 9|3 eof 8?"];
      }
    }
    const RT = {
      typeName: "agent.v1.AgentService",
      methods: {
        run: {
          name: "Run",
          I: TI,
          O: EI,
          kind: a.MethodKind.BiDiStreaming
        },
        runSSE: {
          name: "RunSSE",
          I: PT,
          O: EI,
          kind: a.MethodKind.ServerStreaming
        },
        runPoll: {
          name: "RunPoll",
          I: xT,
          O: ET,
          kind: a.MethodKind.ServerStreaming
        },
        nameAgent: {
          name: "NameAgent",
          I: RI,
          O: CI,
          kind: a.MethodKind.Unary
        },
        updateConversationMetadata: {
          name: "UpdateConversationMetadata",
          I: UI,
          O: AI,
          kind: a.MethodKind.Unary
        },
        createTranscriptOverview: {
          name: "CreateTranscriptOverview",
          I: MI,
          O: $I,
          kind: a.MethodKind.Unary
        },
        getUsableModels: {
          name: "GetUsableModels",
          I: DI,
          O: FI,
          kind: a.MethodKind.Unary
        },
        getDefaultModelForCli: {
          name: "GetDefaultModelForCli",
          I: LI,
          O: GI,
          kind: a.MethodKind.Unary
        },
        getAllowedModelIntents: {
          name: "GetAllowedModelIntents",
          I: zI,
          O: KI,
          kind: a.MethodKind.Unary
        },
        uploadConversationBlobs: {
          name: "UploadConversationBlobs",
          I: VI,
          O: HI,
          kind: a.MethodKind.Unary
        },
        uploadLocalAgentRunToPromptQuality: {
          name: "UploadLocalAgentRunToPromptQuality",
          I: QI,
          O: YI,
          kind: a.MethodKind.Unary
        },
        getSignedUrlForAttachedMedia: {
          name: "GetSignedUrlForAttachedMedia",
          I: XI,
          O: ZI,
          kind: a.MethodKind.Unary
        },
        notifyConversationClone: {
          name: "NotifyConversationClone",
          I: tT,
          O: rT,
          kind: a.MethodKind.Unary
        },
        getNewChatNudgeLegacyModelPicker: {
          name: "GetNewChatNudgeLegacyModelPicker",
          I: eT,
          O: nT,
          kind: a.MethodKind.Unary
        },
        getNewChatNudgeParameterizedModelPicker: {
          name: "GetNewChatNudgeParameterizedModelPicker",
          I: qT,
          O: bT,
          kind: a.MethodKind.Unary
        },
        getPromptContextUsage: {
          name: "GetPromptContextUsage",
          I: OI,
          O: NI,
          kind: a.MethodKind.Unary
        },
        listLocalSubscriptionTools: {
          name: "ListLocalSubscriptionTools",
          I: uT,
          O: lT,
          kind: a.MethodKind.Unary
        },
        callLocalSubscriptionTool: {
          name: "CallLocalSubscriptionTool",
          I: mT,
          O: dT,
          kind: a.MethodKind.Unary
        },
        streamLocalAgentMailbox: {
          name: "StreamLocalAgentMailbox",
          I: gT,
          O: BT,
          kind: a.MethodKind.ServerStreaming
        }
      }
    };
    const CT = "aiserver.v1.";
    class UT extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return CT;
      }
    }
    var AT = (0, u.QT)(a.proto3, CT, "ClientSideToolV2", [[0, "UNSPECIFIED"], [1, "READ_SEMSEARCH_FILES"], [3, "RIPGREP_SEARCH"], [5, "READ_FILE"], [6, "LIST_DIR"], [7, "EDIT_FILE"], [8, "FILE_SEARCH"], [9, "SEMANTIC_SEARCH_FULL"], [11, "DELETE_FILE"], [12, "REAPPLY"], [15, "RUN_TERMINAL_COMMAND_V2"], [16, "FETCH_RULES"], [18, "WEB_SEARCH"], [19, "MCP"], [23, "SEARCH_SYMBOLS"], [24, "BACKGROUND_COMPOSER_FOLLOWUP"], [25, "KNOWLEDGE_BASE"], [26, "FETCH_PULL_REQUEST"], [27, "DEEP_SEARCH"], [28, "CREATE_DIAGRAM"], [29, "FIX_LINTS"], [30, "READ_LINTS"], [31, "GO_TO_DEFINITION"], [32, "TASK"], [33, "AWAIT_TASK"], [34, "TODO_READ"], [35, "TODO_WRITE"], [38, "EDIT_FILE_V2"], [39, "LIST_DIR_V2"], [40, "READ_FILE_V2"], [41, "RIPGREP_RAW_SEARCH"], [42, "GLOB_FILE_SEARCH"], [43, "CREATE_PLAN"], [44, "LIST_MCP_RESOURCES"], [45, "READ_MCP_RESOURCE"], [46, "READ_PROJECT"], [47, "UPDATE_PROJECT"], [48, "TASK_V2"], [49, "CALL_MCP_TOOL"], [50, "APPLY_AGENT_DIFF"], [51, "ASK_QUESTION"], [52, "SWITCH_MODE"], [53, "GENERATE_IMAGE"], [54, "COMPUTER_USE"], [55, "WRITE_SHELL_STDIN"], [56, "RECORD_SCREEN"], [57, "WEB_FETCH"], [58, "REPORT_BUGFIX_RESULTS"], [59, "AI_ATTRIBUTION"], [60, "MCP_AUTH"], [61, "REFLECT"], [62, "AWAIT"], [63, "GET_MCP_TOOLS"], [65, "SEND_TO_USER"], [66, "CONNECT_SCM"]], 1),
      OT = (0, u.QT)(a.proto3, CT, "BuiltinTool", [[0, "UNSPECIFIED"], [1, "SEARCH"], [2, "READ_CHUNK"], [3, "GOTODEF"], [4, "EDIT"], [5, "UNDO_EDIT"], [6, "END"], [7, "NEW_FILE"], [8, "ADD_TEST"], [9, "RUN_TEST"], [10, "DELETE_TEST"], [11, "SAVE_FILE"], [12, "GET_TESTS"], [13, "GET_SYMBOLS"], [14, "SEMANTIC_SEARCH"], [15, "GET_PROJECT_STRUCTURE"], [16, "CREATE_RM_FILES"], [17, "RUN_TERMINAL_COMMANDS"], [18, "NEW_EDIT"], [19, "READ_WITH_LINTER"]], 1),
      NT = (0, u.QT)(a.proto3, CT, "RunTerminalCommandEndedReason", [[0, "UNSPECIFIED"], [1, "EXECUTION_COMPLETED"], [2, "EXECUTION_ABORTED"], [3, "EXECUTION_FAILED"], [4, "ERROR_OCCURRED_CHECKING_REASON"], [5, "IDLE_TIMEOUT"]], 1);
    class MT extends UT {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MT, t, r);
      }
      static $() {
        return ["ReapplyParams|1 relative_workspace_path 9"];
      }
    }
    class $T extends UT {
      constructor(t) {
        super(), this.agentId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $T().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $T().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $T().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($T, t, r);
      }
      static $() {
        return ["ApplyAgentDiffParams|1 agent_id 9"];
      }
    }
    class DT extends UT {
      constructor(t) {
        super(), this.isApplied = !1, this.applyFailed = !1, this.linterErrors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DT, t, r);
      }
      static $() {
        return ["ReapplyResult|1 diff #0|2 is_applied 8|3 apply_failed 8|4 linter_errors #1*|5 rejected 8?", cx, hu];
      }
    }
    class FT extends UT {
      constructor(t) {
        super(), this.ruleNames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FT, t, r);
      }
      static $() {
        return ["FetchRulesParams|1 rule_names 9*"];
      }
    }
    class LT extends UT {
      constructor(t) {
        super(), this.rules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LT, t, r);
      }
      static $() {
        return ["FetchRulesResult|1 rules #0*", yu];
      }
    }
    class GT extends UT {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GT, t, r);
      }
      static $() {
        return ["ReapplyStream"];
      }
    }
    class zT extends UT {
      constructor(t) {
        super(), this.clientVisibleErrorMessage = "", this.modelVisibleErrorMessage = "", this.errorDetails = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zT().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zT().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zT().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zT, t, r);
      }
      static $() {
        return ["ToolResultError|1 client_visible_error_message 9|2 model_visible_error_message 9|3 actual_error_message_only_send_from_client_to_server_never_the_other_way_around_because_that_may_be_a_security_risk 9?|5 edit_file_error_details #0 error_details|6 search_replace_error_details #1 error_details", KT, jT];
      }
    }