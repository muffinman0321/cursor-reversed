class N9t extends y9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N9t, t, r);
      }
      static $() {
        return ["BedrockConverseUsage|1 input_tokens 5?|2 output_tokens 5?|3 cache_read_input_tokens 5?|4 cache_write_input_tokens 5?"];
      }
    }
    const M9t = "aiserver.v1.PrivateInferenceService",
      $9t = (a.MethodKind.Unary, a.MethodKind.Unary, "aiserver.v1.");
    class D9t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return $9t;
      }
    }
    class F9t extends D9t {
      constructor(t) {
        super(), this.id = "", this.method = "", this.data = new Uint8Array(0), this.kind = L9t.UNSPECIFIED, this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F9t, t, r);
      }
      static $() {
        return ["RemoteAgentHostFrame|1 id 9|2 method 9|3 data 12|4 kind #0|5 error 9", L9t];
      }
    }
    var L9t = (0, u.QT)(a.proto3, $9t, "RemoteAgentHostFrame.Kind", [[0, "UNSPECIFIED"], [1, "REQUEST"], [2, "RESPONSE"], [3, "ERROR"]], 1);
    const G9t = "aiserver.v1.";
    class z9t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return G9t;
      }
    }
    var K9t = (0, u.QT)(a.proto3, G9t, "RemoteAgentHostControllerMethod", [[0, "UNSPECIFIED"], [1, "LIST_SESSIONS"], [2, "WATCH_SESSIONS"], [3, "ATTACH_SESSION"], [4, "GET_SESSION_BLOBS"], [5, "SEND_MESSAGE"], [6, "INTERRUPT_TURN"], [7, "CANCEL_QUEUED_TURN"], [8, "CREATE_SESSION"], [9, "RESPOND_TO_INTERACTION"], [10, "LIST_WORKSPACES"], [12, "SEND_ACTION"], [13, "READ_FILE"], [14, "LIST_SKILLS"], [15, "REORDER_QUEUED_TURNS"], [16, "EDIT_QUEUED_TURN"]], 1),
      j9t = (0, u.QT)(a.proto3, G9t, "RemoteAgentHostTargetPresence", [[0, "UNSPECIFIED"], [1, "ONLINE"], [2, "OFFLINE"]], 1),
      V9t = (0, u.QT)(a.proto3, G9t, "RemoteAgentHostControllerPairing", [[0, "UNSPECIFIED"], [1, "PAIRED"], [2, "PENDING"], [3, "UNPAIRED"], [4, "REVOKED"]], 1),
      H9t = (0, u.QT)(a.proto3, G9t, "RemoteControlV2RegistrationState", [[0, "UNSPECIFIED"], [1, "NOT_ENROLLED"], [2, "ENABLED"], [3, "DISABLED"]], 1),
      W9t = (0, u.QT)(a.proto3, G9t, "RemoteControlV2RegistrationReason", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "AUTOMATIC"]], 1),
      Q9t = (a.proto3, (0, u.QT)(a.proto3, G9t, "ControllerTrustStatus", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "TRUSTED"], [3, "REVOKED"], [4, "REJECTED"], [5, "NONE"]], 1));
    a.proto3, a.proto3;
    class Y9t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y9t, t, r);
      }
      static $() {
        return ["GetRemoteControlV2UserSettingsRequest"];
      }
    }
    class X9t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X9t, t, r);
      }
      static $() {
        return ["GetRemoteControlV2UserSettingsResponse|1 settings #0|2 policy #1", U2, C2];
      }
    }
    class Z9t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z9t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z9t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z9t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z9t, t, r);
      }
      static $() {
        return ["UpdateRemoteControlV2UserSettingsRequest|1 settings #0", U2];
      }
    }
    class t2t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t2t, t, r);
      }
      static $() {
        return ["UpdateRemoteControlV2UserSettingsResponse|1 settings #0|2 policy #1", U2, C2];
      }
    }
    class r2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", this.method = K9t.UNSPECIFIED, this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new r2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new r2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new r2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(r2t, t, r);
      }
      static $() {
        return ["CallAgentHostRequest|1 target_id 9|2 method #0|3 data 12", K9t];
      }
    }
    class e2t extends z9t {
      constructor(t) {
        super(), this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new e2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new e2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new e2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(e2t, t, r);
      }
      static $() {
        return ["CallAgentHostResponse|1 data 12"];
      }
    }
    class n2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", this.method = K9t.UNSPECIFIED, this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n2t, t, r);
      }
      static $() {
        return ["StreamAgentHostRequest|1 target_id 9|2 method #0|3 data 12", K9t];
      }
    }
    class s2t extends z9t {
      constructor(t) {
        super(), this.data = new Uint8Array(0), this.keepalive = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s2t, t, r);
      }
      static $() {
        return ["StreamAgentHostResponse|1 data 12|2 keepalive 8"];
      }
    }
    class i2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", this.displayName = "", this.agentHostVersion = "", this.presence = j9t.UNSPECIFIED, this.enrollmentGeneration = 0, this.controllerPairing = V9t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i2t, t, r);
      }
      static $() {
        return ["SharedRemoteAgentHostTarget|1 target_id 9|2 display_name 9|3 agent_host_version 9|4 presence #0|5 enrollment_generation 5|6 controller_pairing #1|7 reset_at_ms 3?", j9t, V9t];
      }
    }
    class o2t extends z9t {
      constructor(t) {
        super(), this.pageSize = 0, this.pageToken = "", this.controllerThumbprint = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o2t, t, r);
      }
      static $() {
        return ["ListSharedTargetsRequest|1 page_size 5|2 page_token 9|3 controller_thumbprint 9"];
      }
    }
    class a2t extends z9t {
      constructor(t) {
        super(), this.targets = [], this.nextPageToken = "", this.recentlyResetTargets = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a2t, t, r);
      }
      static $() {
        return ["ListSharedTargetsResponse|1 targets #0*|2 next_page_token 9|3 recently_reset_targets #0*", i2t];
      }
    }
    class u2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u2t, t, r);
      }
      static $() {
        return ["RevokeSharedTargetRequest|1 target_id 9|2 expected_enrollment_generation 5?"];
      }
    }
    class c2t extends z9t {
      constructor(t) {
        super(), this.affectedGeneration = 0, this.currentGeneration = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c2t, t, r);
      }
      static $() {
        return ["RevokeSharedTargetResponse|1 affected_generation 5|2 current_generation 5"];
      }
    }
    class l2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l2t, t, r);
      }
      static $() {
        return ["GetSharedTargetRegistrationStateRequest|1 target_id 9"];
      }
    }
    class m2t extends z9t {
      constructor(t) {
        super(), this.state = H9t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m2t, t, r);
      }
      static $() {
        return ["GetSharedTargetRegistrationStateResponse|1 state #0|2 enrollment_generation 5?|3 has_enrollment_history 8?", H9t];
      }
    }
    class d2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", this.displayName = "", this.agentHostVersion = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d2t, t, r);
      }
      static $() {
        return ["EnableSharedTargetRequest|1 target_id 9|2 display_name 9|3 agent_host_version 9|4 registration_reason #0?|5 public_key_jwk 9?", W9t];
      }
    }
    class f2t extends z9t {
      constructor(t) {
        super(), this.enrollmentGeneration = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f2t, t, r);
      }
      static $() {
        return ["EnableSharedTargetResponse|1 enrollment_generation 5|2 display_name 9?"];
      }
    }
    class p2t extends z9t {
      constructor(t) {
        super(), this.publicKeyJwk = "", this.label = "", this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p2t, t, r);
      }
      static $() {
        return ["TrustControllerRequest|1 public_key_jwk 9|2 label 9|3 target_id 9"];
      }
    }
    class h2t extends z9t {
      constructor(t) {
        super(), this.status = Q9t.UNSPECIFIED, this.thumbprint = "", this.verificationCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new h2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new h2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new h2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(h2t, t, r);
      }
      static $() {
        return ["TrustControllerResponse|1 status #0|2 thumbprint 9|3 challenge_id 9?|4 verification_code 9", Q9t];
      }
    }
    class g2t extends z9t {
      constructor(t) {
        super(), this.key = {
          case: void 0
        }, this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new g2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new g2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new g2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(g2t, t, r);
      }
      static $() {
        return ["GetControllerTrustStatusRequest|1 public_key_jwk 9 key|2 thumbprint 9 key|3 target_id 9"];
      }
    }
    class _2t extends z9t {
      constructor(t) {
        super(), this.status = Q9t.UNSPECIFIED, this.thumbprint = "", this.verificationCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_2t, t, r);
      }
      static $() {
        return ["GetControllerTrustStatusResponse|1 status #0|2 thumbprint 9|3 challenge_id 9?|4 verification_code 9", Q9t];
      }
    }
    class y2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y2t, t, r);
      }
      static $() {
        return ["ListPendingControllerApprovalsRequest|1 target_id 9"];
      }
    }
    class w2t extends z9t {
      constructor(t) {
        super(), this.challengeId = "", this.challenge = "", this.label = "", this.thumbprint = "", this.createdAtUnix = 0, this.verificationCode = "", this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w2t, t, r);
      }
      static $() {
        return ["PendingControllerApproval|1 challenge_id 9|2 challenge 9|3 label 9|4 thumbprint 9|5 created_at_unix 13|6 verification_code 9|7 target_id 9"];
      }
    }
    class J2t extends z9t {
      constructor(t) {
        super(), this.approvals = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J2t, t, r);
      }
      static $() {
        return ["ListPendingControllerApprovalsResponse|1 approvals #0*", w2t];
      }
    }
    class S2t extends z9t {
      constructor(t) {
        super(), this.challengeId = "", this.signature = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new S2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new S2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new S2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(S2t, t, r);
      }
      static $() {
        return ["ApproveControllerRequest|1 challenge_id 9|2 signature 9"];
      }
    }
    class B2t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B2t, t, r);
      }
      static $() {
        return ["ApproveControllerResponse|1 controller #0", v2t];
      }
    }
    class q2t extends z9t {
      constructor(t) {
        super(), this.challengeId = "", this.signature = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new q2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new q2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new q2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(q2t, t, r);
      }
      static $() {
        return ["RejectControllerRequest|1 challenge_id 9|2 signature 9"];
      }
    }
    class b2t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new b2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new b2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new b2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(b2t, t, r);
      }
      static $() {
        return ["RejectControllerResponse"];
      }
    }
    class v2t extends z9t {
      constructor(t) {
        super(), this.thumbprint = "", this.label = "", this.createdAtUnix = 0, this.lastUsedAtUnix = 0, this.pairedTargetIds = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new v2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new v2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new v2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(v2t, t, r);
      }
      static $() {
        return ["TrustedController|1 thumbprint 9|2 label 9|3 created_at_unix 13|4 last_used_at_unix 13|5 paired_target_ids 9*"];
      }
    }
    class k2t extends z9t {
      constructor(t) {
        super(), this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k2t, t, r);
      }
      static $() {
        return ["ListControllersRequest|1 target_id 9"];
      }
    }
    class P2t extends z9t {
      constructor(t) {
        super(), this.controllers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P2t, t, r);
      }
      static $() {
        return ["ListControllersResponse|1 controllers #0*", v2t];
      }
    }
    class I2t extends z9t {
      constructor(t) {
        super(), this.thumbprint = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I2t, t, r);
      }
      static $() {
        return ["RevokeControllerRequest|1 thumbprint 9"];
      }
    }
    class T2t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T2t, t, r);
      }
      static $() {
        return ["RevokeControllerResponse"];
      }
    }
    class x2t extends z9t {
      constructor(t) {
        super(), this.thumbprint = "", this.targetId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x2t, t, r);
      }
      static $() {
        return ["UnpairControllerRequest|1 thumbprint 9|2 target_id 9"];
      }
    }
    class E2t extends z9t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E2t, t, r);
      }
      static $() {
        return ["UnpairControllerResponse"];
      }
    }
    const R2t = "aiserver.v1.RemoteAgentHostPresenceService",
      C2t = (a.MethodKind.BiDiStreaming, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.ServerStreaming, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, "aiserver.v1.RepositoryService"),
      U2t = (a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.ServerStreaming, a.MethodKind.ServerStreaming, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.ServerStreaming, a.MethodKind.Unary, "aiserver.v1.GitIndexService");
    a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary, a.MethodKind.Unary;
    u.HL;
    const A2t = "aiserver.v1.";
    class O2t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return A2t;
      }
    }
    a.proto3;
    class N2t extends O2t {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N2t, t, r);
      }
      static $() {
        return ["BugConfigResponse|1 linter_strategy_v1 #0|2 bug_bot_v1 #1|3 linter_strategy_v2 #2", M2t, D2t, $2t];
      }
    }
    class M2t extends O2t {
      constructor(t) {
        super(), this.enabled = !1, this.tryTriggerOnSave = !1, this.waitBetweenTriggersMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M2t, t, r);
      }
      static $() {
        return ["BugConfigResponse.LinterStrategyV1|1 enabled 8|2 try_trigger_on_save 8|3 wait_between_triggers_ms 1"];
      }
    }
    class $2t extends O2t {
      constructor(t) {
        super(), this.enabled = !1, this.waitBetweenTriggersMs = 0, this.debounceTriggersMs = 0, this.keepLinesAroundChunk = 0, this.preventTriggeringForFilesWithThisManyLines = 0, this.preventTriggeringWhenLints = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($2t, t, r);
      }
      static $() {
        return ["BugConfigResponse.LinterStrategyV2|1 enabled 8|2 wait_between_triggers_ms 1|3 debounce_triggers_ms 1|4 keep_lines_around_chunk 5|5 prevent_triggering_for_files_with_this_many_lines 5|6 prevent_triggering_when_lints 8"];
      }
    }
    class D2t extends O2t {
      constructor(t) {
        super(), this.enabled = !1, this.isSubsidized = !1, this.backgroundCallFrequencyMs = 0, this.killSwitch = !1, this.showIntrusiveNotificationOnlyIfLastTimeWasMoreThanMsAgo = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D2t, t, r);
      }
      static $() {
        return ["BugConfigResponse.BugBotV1|1 enabled 8|2 is_subsidized 8|3 background_call_frequency_ms 5|4 kill_switch 8|5 show_intrusive_notification_only_if_last_time_was_more_than_ms_ago 1|6 background_diff_absolute_max_tokens 5?|7 background_diff_min_min_token_threshold 5?|8 background_diff_min_max_token_threshold 5?|9 background_diff_last_commit_less_than_this_many_ms_ago 1?|15 background_unified_context_lines 5?|16 background_diff_include_uncommitted 8?|10 default_diff_context_lines 5?|11 diff_absolute_max_tokens 5?|12 custom_instructions_max_char_length 5?|13 default_fallback_iterations 5?|14 threshold_for_expensive_run_modal_cents 5?|17 cheap_model_name 9?|18 cheap_absolute_max_tokens 5?|19 expensive_absolute_max_tokens 5?"];
      }
    }
    a.proto3;
    a.proto3;
    class F2t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class L2t extends F2t {
      constructor(t) {
        super(), this.samplingInterval = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L2t, t, r);
      }
      static $() {
        return ["HeapProfileConfig|1 sampling_interval 5|2 include_objects_collected_by_major_gc 8?|3 include_objects_collected_by_minor_gc 8?"];
      }
    }
    class G2t extends F2t {
      constructor(t) {
        super(), this.interval = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G2t, t, r);
      }
      static $() {
        return ["CpuProfileConfig|1 interval 5"];
      }
    }
    class z2t extends F2t {
      constructor(t) {
        super(), this.id = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z2t, t, r);
      }
      static $() {
        return ["ProfileConfig|1 id 9|2 heap #0?|3 cpu #1?", L2t, G2t];
      }
    }
    class K2t extends F2t {
      constructor(t) {
        super(), this.id = "", this.process = "", this.configId = "", this.activityTimeout = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K2t, t, r);
      }
      static $() {
        return ["ProfileScheduleConfig|1 id 9|2 process 9|3 config_id 9|4 schedule #0|5 activity_timeout 5", j2t];
      }
    }
    class j2t extends F2t {
      constructor(t) {
        super(), this.interval = 0, this.duration = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j2t, t, r);
      }
      static $() {
        return ["ProfileScheduleConfig.ScheduleConfig|1 interval 5|2 duration 5"];
      }
    }
    class V2t extends F2t {
      constructor(t) {
        super(), this.enabled = !1, this.configs = [], this.schedules = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V2t, t, r);
      }
      static $() {
        return ["ProfilingConfig|1 enabled 8|2 configs #0*|3 schedules #1*", z2t, K2t];
      }
    }
    const H2t = "aiserver.v1.";
    class W2t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return H2t;
      }
    }
    a.proto3;
    class Q2t extends W2t {
      constructor(t) {
        super(), this.enabled = !1, this.maxRequestsTracked = 0, this.maxRequestsTrackedMb = 0, this.maxRequestRetentionSeconds = 0, this.sendOriginalFileContentsForInitialSnapshot = !1, this.sendFullAddedLinesInDiffChanges = !1, this.numCommitsTracked = 0, this.timeIntervalsTrackedMinutes = [], this.tooBigFileSizeBytes = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q2t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q2t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q2t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q2t, t, r);
      }
      static $() {
        return ["OnlineMetricsConfig|1 enabled 8|2 max_requests_tracked 5|3 max_requests_tracked_mb 5|4 max_request_retention_seconds 1|5 send_original_file_contents_for_initial_snapshot 8|6 send_full_added_lines_in_diff_changes 8|7 num_commits_tracked 5|8 time_intervals_tracked_minutes 5*|9 too_big_file_size_bytes 5"];
      }
    }
    const Y2t = "aiserver.v1.";
    class X2t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Y2t;
      }
    }