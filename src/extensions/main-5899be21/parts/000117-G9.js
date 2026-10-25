class G9 extends m0 {
      constructor(t) {
        super(), this.shareId = "", this.pathPrefix = "", this.visibility = S0.UNSPECIFIED, this.createdAtMs = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G9, t, r);
      }
      static $() {
        return ["SharedAgentStoreInfo|1 share_id 9|2 path_prefix 9|3 visibility #0|4 created_at_ms 1|5 revoked_at_ms 1?", S0];
      }
    }
    class z9 extends m0 {
      constructor(t) {
        super(), this.agentId = "", this.pathPrefix = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new z9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new z9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new z9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(z9, t, r);
      }
      static $() {
        return ["ShareAgentStoreRequest|1 agent_id 9|2 path_prefix 9|4 store_id 9?|5 source #0", b0];
      }
    }
    class K9 extends m0 {
      constructor(t) {
        super(), this.shareId = "", this.shareUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K9, t, r);
      }
      static $() {
        return ["ShareAgentStoreResponse|1 share_id 9|2 share_url 9"];
      }
    }
    class j9 extends m0 {
      constructor(t) {
        super(), this.shareId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j9, t, r);
      }
      static $() {
        return ["UnshareAgentStoreRequest|1 share_id 9"];
      }
    }
    class V9 extends m0 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V9, t, r);
      }
      static $() {
        return ["UnshareAgentStoreResponse"];
      }
    }
    class H9 extends m0 {
      constructor(t) {
        super(), this.limit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H9, t, r);
      }
      static $() {
        return ["ListSharedAgentStoresRequest|1 limit 5|2 created_before_ms 1?|3 owning_user_id 5?|4 search_query 9?|5 scope #0?|6 created_before_share_id 9?", B0];
      }
    }
    class W9 extends m0 {
      constructor(t) {
        super(), this.shareId = "", this.agentId = "", this.storeId = "", this.pathPrefix = "", this.visibility = S0.UNSPECIFIED, this.createdAtMs = 0, this.ownerDisplayName = "", this.storeKind = "", this.kind = d0.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W9, t, r);
      }
      static $() {
        return ["SharedAgentStoreListing|1 share_id 9|2 agent_id 9|3 store_id 9|4 path_prefix 9|5 visibility #0|6 created_at_ms 1|7 revoked_at_ms 1?|8 owning_user_id 5?|9 owning_team_id 5?|10 owner_display_name 9|11 store_kind 9|12 kind #1|13 source #2", S0, d0, b0];
      }
    }
    class Q9 extends m0 {
      constructor(t) {
        super(), this.listings = [], this.hasMore = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q9().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q9().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q9().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q9, t, r);
      }
      static $() {
        return ["ListSharedAgentStoresResponse|1 listings #0*|2 has_more 8|3 next_created_before_ms 1?|4 next_created_before_share_id 9?", W9];
      }
    }
    const Y9 = "aiserver.v1.";
    class X9 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return Y9;
      }
    }
    var Z9 = (0, u.QT)(a.proto3, Y9, "WaterfallLogLevel", [[0, "UNSPECIFIED"], [1, "DEBUG"], [2, "INFO"], [3, "WARN"], [4, "ERROR"]], 1),
      t2 = (0, u.QT)(a.proto3, Y9, "WaterfallSpanStatusType", [[0, "UNSPECIFIED"], [1, "MESSAGE"], [2, "WARN"], [3, "ERROR"]], 1),
      r2 = (0, u.QT)(a.proto3, Y9, "WaterfallSpanEndStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "FAILURE"], [3, "SKIPPED"]], 1),
      e2 = (0, u.QT)(a.proto3, Y9, "WaterfallPhaseType", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT"], [2, "CREATE_CLOUD_WORKSPACE"], [3, "PROVISION_SANDBOX"], [4, "RESTORE_WORKSPACE_FILES"], [5, "DOCKER_BUILD"], [6, "SETUP_REPOSITORY"], [7, "INSTALL_DEPENDENCIES"], [8, "RUN_WORKSPACE_SETUP"], [9, "START_AGENT_SERVICES"], [10, "INSTALL_EXTENSIONS"], [11, "COMPLETE"], [12, "ACQUIRE_POD"], [13, "HYDRATE"]], 1);
    class n2 extends X9 {
      constructor(t) {
        super(), this.update = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new n2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new n2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new n2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(n2, t, r);
      }
      static $() {
        return ["WaterfallUpdate|1 timestamp #0|2 span_start #1 update|3 span_end #2 update|4 span_log #3 update|5 span_status_update #4 update|6 span_update #5 update|8 sentinel #6 update", a.Timestamp, i2, a2, u2, c2, o2, s2];
      }
    }
    class s2 extends X9 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new s2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new s2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new s2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(s2, t, r);
      }
      static $() {
        return ["SetupWaterfallSentinel"];
      }
    }
    class i2 extends X9 {
      constructor(t) {
        super(), this.spanId = "", this.phaseType = e2.UNSPECIFIED, this.spanDetails = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new i2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new i2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new i2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(i2, t, r);
      }
      static $() {
        return ["SpanStart|1 span_id 9|2 parent_span_id 9?|5 phase_type #0|6 fallback_phase_label 9?|3 git_repos_setup #1 span_details|4 git_repo_setup #2 span_details", e2, d2, f2];
      }
    }
    class o2 extends X9 {
      constructor(t) {
        super(), this.spanId = "", this.spanUpdate = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new o2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new o2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new o2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(o2, t, r);
      }
      static $() {
        return ["SpanUpdate|1 span_id 9|2 generic_log #0 span_update", p2];
      }
    }
    class a2 extends X9 {
      constructor(t) {
        super(), this.spanId = "", this.endStatus = r2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new a2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new a2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new a2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(a2, t, r);
      }
      static $() {
        return ["SpanEnd|1 span_id 9|2 end_status #0", r2];
      }
    }
    class u2 extends X9 {
      constructor(t) {
        super(), this.spanId = "", this.message = "", this.level = Z9.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new u2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new u2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new u2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(u2, t, r);
      }
      static $() {
        return ["SpanLog|1 span_id 9|2 timestamp #0|3 message 9|4 level #1", a.Timestamp, Z9];
      }
    }
    class c2 extends X9 {
      constructor(t) {
        super(), this.spanId = "", this.statusType = t2.UNSPECIFIED, this.message = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new c2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new c2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new c2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(c2, t, r);
      }
      static $() {
        return ["SpanStatusUpdate|1 span_id 9|2 timestamp #0|3 status_type #1|4 message 9|5 call_to_action #2?", a.Timestamp, t2, l2];
      }
    }
    class l2 extends X9 {
      constructor(t) {
        super(), this.callToAction = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new l2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new l2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new l2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(l2, t, r);
      }
      static $() {
        return ["CallToAction|1 open_url #0 call_to_action", m2];
      }
    }
    class m2 extends X9 {
      constructor(t) {
        super(), this.url = "", this.buttonText = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new m2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new m2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new m2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(m2, t, r);
      }
      static $() {
        return ["OpenUrlCallToAction|1 url 9|2 button_text 9"];
      }
    }
    class d2 extends X9 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new d2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new d2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new d2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(d2, t, r);
      }
      static $() {
        return ["GitReposSetupSpanDetails"];
      }
    }
    class f2 extends X9 {
      constructor(t) {
        super(), this.repoDisplayName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new f2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new f2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new f2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(f2, t, r);
      }
      static $() {
        return ["GitRepoSetupSpanDetails|1 repo_display_name 9"];
      }
    }
    class p2 extends X9 {
      constructor(t) {
        super(), this.message = "", this.level = Z9.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new p2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new p2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new p2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(p2, t, r);
      }
      static $() {
        return ["GenericLogSpanUpdate|1 timestamp #0|2 message 9|3 level #1", a.Timestamp, Z9];
      }
    }
    const h2 = "internapi.v1.";
    class g2 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return h2;
      }
    }
    var _2 = (0, u.QT)(a.proto3, h2, "BlobType", [[0, "UNSPECIFIED"], [1, "IMAGE"], [2, "INVOCATION_CONTEXT"], [3, "EXTRA_CONTEXT"], [4, "GIT_PR_DIFF_SELECTION"], [5, "SELECTED_PULL_REQUEST"], [6, "TEXT"], [7, "RICH_TEXT"], [8, "EXTERNAL_LINK_PDF"], [9, "DOCUMENT"], [10, "VIDEO"]], 1);
    class y2 extends g2 {
      constructor(t) {
        super(), this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new y2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new y2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new y2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(y2, t, r);
      }
      static $() {
        return ["ImageBlobData|1 mime_type 9"];
      }
    }
    class w2 extends g2 {
      constructor(t) {
        super(), this.blobType = _2.UNSPECIFIED, this.blobId = new Uint8Array(0), this.index = 0, this.typeSpecificData = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new w2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new w2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new w2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(w2, t, r);
      }
      static $() {
        return ["BlobData|1 blob_type #0|2 blob_id 12|3 index 5|4 image_data #1 type_specific_data", _2, y2];
      }
    }
    class J2 extends g2 {
      constructor(t) {
        super(), this.blobData = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new J2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new J2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new J2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(J2, t, r);
      }
      static $() {
        return ["BlobDataPerMessage|1 blob_data #0*", w2];
      }
    }
    class S2 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class B2 extends S2 {
      constructor(t) {
        super(), this.clientId = "", this.redirectUris = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new B2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new B2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new B2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(B2, t, r);
      }
      static $() {
        return ["McpOAuthStoredData|1 refresh_token 9?|2 client_id 9|3 client_secret 9?|4 redirect_uris 9*|5 access_token 9?"];
      }
    }
    const q2 = "aiserver.v1.";
    class b2 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return q2;
      }
    }
    var v2 = (0, u.QT)(a.proto3, q2, "GrokBotAccessRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "MANAGER"]], 1);
    class k2 extends b2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new k2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new k2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new k2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(k2, t, r);
      }
      static $() {
        return ["GrokBotAccessTeamPrincipal"];
      }
    }
    class P2 extends b2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P2, t, r);
      }
      static $() {
        return ["GrokBotAccessOrganizationPrincipal"];
      }
    }
    class I2 extends b2 {
      constructor(t) {
        super(), this.principal = {
          case: void 0
        }, this.role = v2.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I2, t, r);
      }
      static $() {
        return ["GrokBotAccessPrincipal|1 team #0 principal|2 user_id 5 principal|3 group_id 3 principal|5 other_team_id 5 principal|6 organization #1 principal|4 role #2", k2, P2, v2];
      }
    }
    class T2 extends b2 {
      constructor(t) {
        super(), this.principals = [], this.teamRowOn = !1, this.availableRoles = [], this.expectedStateToken = "", this.groupsEnabled = !1, this.teamRowOffAllowed = !1, this.crossTeamSharingEnabled = !1, this.callerMayEditCrossTeamRows = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T2, t, r);
      }
      static $() {
        return ["GrokBotAgentAccessState|1 principals #0*|2 team_row_on 8|3 available_roles #1*|4 expected_state_token 9|5 groups_enabled 8|6 team_row_off_allowed 8|7 cross_team_sharing_enabled 8|8 caller_may_edit_cross_team_rows 8", I2, v2];
      }
    }
    class x2 extends b2 {
      constructor(t) {
        super(), this.principals = [], this.expectedStateToken = "", this.listsCrossTierPrincipals = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x2, t, r);
      }
      static $() {
        return ["GrokBotAgentAccessUpdate|1 principals #0*|2 expected_state_token 9|3 lists_cross_tier_principals 8", I2];
      }
    }
    class E2 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "aiserver.v1.";
      }
    }
    class R2 extends E2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R2, t, r);
      }
      static $() {
        return ["RemoteControlV2AdminSettings|1 enabled 8?|2 automatic_registration_enabled 8?"];
      }
    }
    class C2 extends E2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C2, t, r);
      }
      static $() {
        return ["RemoteControlV2Policy|1 enabled 8?|2 automatic_registration_enabled 8?|3 available 8?|4 automatic_registration_released 8?|5 remote_control_denying_org_name 9?|6 automatic_registration_denying_org_name 9?"];
      }
    }
    class U2 extends E2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U2().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U2().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U2().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U2, t, r);
      }
      static $() {
        return ["RemoteControlV2UserSettings|2 automatic_registration_enabled 8?"];
      }
    }
    const A2 = "aiserver.v1.";
    u.HL;
    var O2 = (0, u.QT)(a.proto3, A2, "FullSelfDrivingMode", [[0, "UNSPECIFIED"], [1, "SUGGEST"], [2, "APPLY"]], 1);
    a.proto3, a.proto3;
    var N2 = (0, u.QT)(a.proto3, "aiserver.v1.", "UnifyWaitlistStatus", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "ON_WAITLIST"], [3, "HAS_ACCESS"]], 1);
    const M2 = "aiserver.v1.";
    class $2 extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return M2;
      }
    }