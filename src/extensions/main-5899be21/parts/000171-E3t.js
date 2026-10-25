class E3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E3t, t, r);
      }
      static $() {
        return ["UpdateKeyringSecretResponse"];
      }
    }
    class R3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R3t, t, r);
      }
      static $() {
        return ["RevokeKeyringSecretRequest|1 keyring_public_id 9|2 name 9"];
      }
    }
    class C3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C3t, t, r);
      }
      static $() {
        return ["RevokeKeyringSecretResponse"];
      }
    }
    class U3t extends bDt {
      constructor(t) {
        super(), this.principalType = MFt.UNSPECIFIED, this.principalId = "", this.accessLevel = $Ft.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U3t, t, r);
      }
      static $() {
        return ["KeyringGrant|1 principal_type #0|2 principal_id 9|3 access_level #1", MFt, $Ft];
      }
    }
    class A3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A3t, t, r);
      }
      static $() {
        return ["ListKeyringGrantsRequest|1 keyring_public_id 9"];
      }
    }
    class O3t extends bDt {
      constructor(t) {
        super(), this.grants = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O3t, t, r);
      }
      static $() {
        return ["ListKeyringGrantsResponse|1 grants #0*", U3t];
      }
    }
    class N3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.principalType = MFt.UNSPECIFIED, this.principalId = "", this.accessLevel = $Ft.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N3t, t, r);
      }
      static $() {
        return ["GrantKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", MFt, $Ft];
      }
    }
    class M3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M3t, t, r);
      }
      static $() {
        return ["GrantKeyringPermissionsResponse"];
      }
    }
    class $3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.principalType = MFt.UNSPECIFIED, this.principalId = "", this.accessLevel = $Ft.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($3t, t, r);
      }
      static $() {
        return ["UpdateKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9|4 access_level #1", MFt, $Ft];
      }
    }
    class D3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D3t, t, r);
      }
      static $() {
        return ["UpdateKeyringPermissionsResponse"];
      }
    }
    class F3t extends bDt {
      constructor(t) {
        super(), this.keyringPublicId = "", this.principalType = MFt.UNSPECIFIED, this.principalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F3t, t, r);
      }
      static $() {
        return ["RevokeKeyringPermissionsRequest|1 keyring_public_id 9|2 principal_type #0|3 principal_id 9", MFt];
      }
    }
    class L3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L3t, t, r);
      }
      static $() {
        return ["RevokeKeyringPermissionsResponse"];
      }
    }
    class G3t extends bDt {
      constructor(t) {
        super(), this.callId = "", this.anchorLineId = "", this.startedAtMs = a.protoInt64.zero, this.turns = [], this.userTurnCount = 0, this.assistantTurnCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G3t, t, r);
      }
      static $() {
        return ["CloudAgentVoiceCall|1 call_id 9|2 anchor_line_id 9|3 anchor_server_line_id 9?|4 started_at_ms 3|5 connected_at_ms 3?|6 ended_at_ms 3?|7 turns #0*|8 user_turn_count 13|9 assistant_turn_count 13|10 last_heard_at_ms 3?", z3t];
      }
    }
    class z3t extends bDt {
      constructor(t) {
        super(), this.speaker = K3t.UNSPECIFIED, this.text = "", this.itemId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z3t, t, r);
      }
      static $() {
        return ["CloudAgentVoiceCall.Turn|1 speaker #0|2 text 9|3 item_id 9", K3t];
      }
    }
    var K3t = (0, u.QT)(a.proto3, qDt, "CloudAgentVoiceCall.Turn.Speaker", [[0, "UNSPECIFIED"], [1, "USER"], [2, "ASSISTANT"]], 1);
    class j3t extends bDt {
      constructor(t) {
        super(), this.bcId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j3t, t, r);
      }
      static $() {
        return ["SaveCloudAgentVoiceCallRequest|1 bc_id 9|2 call #0", G3t];
      }
    }
    class V3t extends bDt {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V3t, t, r);
      }
      static $() {
        return ["SaveCloudAgentVoiceCallResponse|1 call #0", G3t];
      }
    }
    const H3t = "agent.v1.";
    class W3t extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return H3t;
      }
    }
    a.proto3, a.proto3, a.proto3, a.proto3, a.proto3, a.proto3, a.proto3, a.proto3, a.proto3, a.proto3;
    var Q3t = (0, u.QT)(a.proto3, H3t, "ResourceScope", [[0, "UNSPECIFIED"], [1, "POD_VM"], [2, "CONTAINER"], [3, "HOST"]], 1),
      Y3t = (0, u.QT)(a.proto3, H3t, "ResourcePressure", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HIGH"]], 1);
    class X3t extends W3t {
      constructor(t) {
        super(), this.scope = Q3t.UNSPECIFIED, this.memoryLimitBytes = a.protoInt64.zero, this.cpuLimitMcores = 0, this.diskLimitBytes = a.protoInt64.zero, this.workspacePath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X3t, t, r);
      }
      static $() {
        return ["ResourceLimits|1 scope #0|2 memory_limit_bytes 4|3 cpu_limit_mcores 13|4 disk_limit_bytes 4|5 workspace_path 9|6 display_label 9?", Q3t];
      }
    }
    class Z3t extends W3t {
      constructor(t) {
        super(), this.sampledAtMs = a.protoInt64.zero, this.memoryUsedBytes = a.protoInt64.zero, this.memoryAvailableBytes = a.protoInt64.zero, this.cpuUsedMcores = 0, this.diskUsedBytes = a.protoInt64.zero, this.pressure = Y3t.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z3t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z3t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z3t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z3t, t, r);
      }
      static $() {
        return ["ResourceSample|1 sampled_at_ms 3|2 memory_used_bytes 4|3 memory_available_bytes 4|4 cpu_used_mcores 13|5 disk_used_bytes 4|6 pressure #0", Y3t];
      }
    }
    class t1t extends W3t {
      constructor(t) {
        super(), this.history = [], this.nextCursor = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new t1t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new t1t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new t1t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(t1t, t, r);
      }
      static $() {
        return ["GetResourceUsageResponse|1 limits #0|2 current #1|3 history #1*|4 next_cursor 9", X3t, Z3t];
      }
    }