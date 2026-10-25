class If extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.principalType = Sr.UNSPECIFIED, this.principalId = "", this.accessLevel = kr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new If().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new If().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new If().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(If, e, t);
        }
        static $() {
          return ["UpdateKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", Sr, kr];
        }
      }
      class Tf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Tf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Tf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Tf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Tf, e, t);
        }
        static $() {
          return ["UpdateKeyringPermissionsResponse"];
        }
      }
      class Cf extends ct {
        constructor(e) {
          super(), this.keyringPublicId = "", this.principalType = Sr.UNSPECIFIED, this.principalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cf, e, t);
        }
        static $() {
          return ["RevokeKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9", Sr];
        }
      }
      class Pf extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Pf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Pf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Pf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Pf, e, t);
        }
        static $() {
          return ["RevokeKeyringPermissionsResponse"];
        }
      }
      class Af extends ct {
        constructor(e) {
          super(), this.callId = "", this.anchorLineId = "", this.startedAtMs = n.protoInt64.zero, this.turns = [], this.userTurnCount = 0, this.assistantTurnCount = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Af().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Af().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Af().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Af, e, t);
        }
        static $() {
          return ["CloudAgentVoiceCall|1 call_id 9|2 anchor_line_id 9|3 anchor_server_line_id 9?|4 started_at_ms 3|5 connected_at_ms 3?|6 ended_at_ms 3?|7 turns #0*|8 user_turn_count 13|9 assistant_turn_count 13|10 last_heard_at_ms 3?", Rf];
        }
      }
      class Rf extends ct {
        constructor(e) {
          super(), this.speaker = Mf.UNSPECIFIED, this.text = "", this.itemId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Rf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Rf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Rf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Rf, e, t);
        }
        static $() {
          return ["CloudAgentVoiceCall.Turn|1 speaker #0|2 text 9|3 item_id 9", Mf];
        }
      }
      var Mf = (0, i.QT)(n.proto3, at, "CloudAgentVoiceCall.Turn.Speaker", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1);
      class Jf extends ct {
        constructor(e) {
          super(), this.bcId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jf().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jf().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jf().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jf, e, t);
        }
        static $() {
          return ["SaveCloudAgentVoiceCallRequest|1 bc_id 9|2 call #0", Af];
        }
      }
      class Of extends ct {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Of().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Of().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Of().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Of, e, t);
        }
        static $() {
          return ["SaveCloudAgentVoiceCallResponse|1 call #0", Af];
        }
      }