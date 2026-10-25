class P_t extends $2 {
      constructor(t) {
        super(), this.machineId = "", this.label = "", this.messagesEnabled = !1, this.kind = "", this.connected = !1, this.lastRegisteredAtMs = a.protoInt64.zero, this.mobileLocalTools = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new P_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new P_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new P_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(P_t, t, r);
      }
      static $() {
        return ["SandMachine|1 machine_id 9|2 label 9|3 local_tool_permission 9?|4 messages_enabled 8|5 kind 9|6 connected 8|7 last_heartbeat_at_ms 3?|8 last_registered_at_ms 3|9 mobile_local_tools #0*", q_t];
      }
    }
    class I_t extends $2 {
      constructor(t) {
        super(), this.machines = [], this.currentMachineRemoved = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new I_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new I_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new I_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(I_t, t, r);
      }
      static $() {
        return ["ListSandMachinesResponse|1 machines #0*|2 current_machine_removed 8", P_t];
      }
    }
    class T_t extends $2 {
      constructor(t) {
        super(), this.machineId = "", this.label = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new T_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new T_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new T_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(T_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineLabelRequest|1 machine_id 9|2 label 9"];
      }
    }
    class x_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new x_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new x_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new x_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(x_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineLabelResponse|1 machine #0", P_t];
      }
    }
    class E_t extends $2 {
      constructor(t) {
        super(), this.machineId = "", this.localToolPermission = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new E_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new E_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new E_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(E_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineLocalToolPermissionRequest|1 machine_id 9|2 local_tool_permission 9"];
      }
    }
    class R_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new R_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new R_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new R_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(R_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineLocalToolPermissionResponse|1 machine #0", P_t];
      }
    }
    class C_t extends $2 {
      constructor(t) {
        super(), this.machineId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new C_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new C_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new C_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(C_t, t, r);
      }
      static $() {
        return ["GetSandMachineMessagesEnabledRequest|1 machine_id 9"];
      }
    }
    class U_t extends $2 {
      constructor(t) {
        super(), this.messagesEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new U_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new U_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new U_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(U_t, t, r);
      }
      static $() {
        return ["GetSandMachineMessagesEnabledResponse|1 messages_enabled 8"];
      }
    }
    class A_t extends $2 {
      constructor(t) {
        super(), this.machineId = "", this.messagesEnabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new A_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new A_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new A_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(A_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineMessagesEnabledRequest|1 machine_id 9|2 messages_enabled 8"];
      }
    }
    class O_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new O_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new O_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new O_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(O_t, t, r);
      }
      static $() {
        return ["UpdateSandMachineMessagesEnabledResponse|1 machine #0", P_t];
      }
    }
    class N_t extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new N_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new N_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new N_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(N_t, t, r);
      }
      static $() {
        return ["RequestSandTeamAccessRequest|1 team_id 5"];
      }
    }
    class M_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new M_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new M_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new M_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(M_t, t, r);
      }
      static $() {
        return ["RequestSandTeamAccessResponse"];
      }
    }
    class $_t extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($_t, t, r);
      }
      static $() {
        return ["ListPendingUserAccessRequestsRequest|1 team_id 5"];
      }
    }
    class D_t extends $2 {
      constructor(t) {
        super(), this.id = a.protoInt64.zero, this.kind = E4.UNSPECIFIED, this.requesterUserId = 0, this.requesterName = "", this.requesterEmail = "", this.summary = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new D_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new D_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new D_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(D_t, t, r);
      }
      static $() {
        return ["PendingUserAccessRequest|1 id 3|2 kind #0|3 requester_user_id 5|4 requester_name 9|5 requester_email 9|6 requested_at #1|7 summary 9", E4, a.Timestamp];
      }
    }
    class F_t extends $2 {
      constructor(t) {
        super(), this.requests = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new F_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new F_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new F_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(F_t, t, r);
      }
      static $() {
        return ["ListPendingUserAccessRequestsResponse|1 requests #0*", D_t];
      }
    }
    class L_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new L_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new L_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new L_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(L_t, t, r);
      }
      static $() {
        return ["GetSandMarketingIdentityRequest"];
      }
    }
    class G_t extends $2 {
      constructor(t) {
        super(), this.xaiUserId = "", this.workspace = z_t.UNSPECIFIED, this.externalId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new G_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new G_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new G_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(G_t, t, r);
      }
      static $() {
        return ["GetSandMarketingIdentityResponse|1 xai_user_id 9|2 workspace #0|3 external_id 9", z_t];
      }
    }
    var z_t = (0, u.QT)(a.proto3, M2, "GetSandMarketingIdentityResponse.SandMarketingWorkspace", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "LEGACY"], [3, "UNIFIED"]], 1);
    class K_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new K_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new K_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new K_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(K_t, t, r);
      }
      static $() {
        return ["GetSandUsageStatusRequest"];
      }
    }
    class j_t extends $2 {
      constructor(t) {
        super(), this.disabled = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new j_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new j_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new j_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(j_t, t, r);
      }
      static $() {
        return ["SandUpgradeRecommendation|1 cta #0|2 disabled 8|3 supporting_text 9?|4 kind 9?", Ru];
      }
    }
    class V_t extends $2 {
      constructor(t) {
        super(), this.includedLimitZero = !1, this.availableBankedResetCount = a.protoInt64.zero, this.usesPooledEnterpriseAllowance = !1, this.hasAvailableUsage = !1, this.hasNonZeroIncludedLimit = !1, this.sandTrialCancelable = !1, this.upgradeRecommendations = [], this.isTeamSeat = !1, this.cursorPlanName = "", this.isUnified = !1, this.billingBrand = x4.UNSPECIFIED, this.unifiedUpsellButtons = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new V_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new V_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new V_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(V_t, t, r);
      }
      static $() {
        return ["GetSandUsageStatusResponse|1 current_period_start #0|2 next_reset_timestamp_utc #0|3 usage_percent 1?|4 included_limit_zero 8|5 available_banked_reset_count 3|6 uses_pooled_enterprise_allowance 8|7 has_available_usage 8|8 has_non_zero_included_limit 8|9 upgrade_recommendation #1?|10 sand_trial_expires_at #0?|11 sand_trial_cancelable 8|12 upgrade_recommendations #1*|13 on_demand_settings #2?|14 included_usage_super_grok_plan 9?|15 grok_plan_label 9?|16 is_team_seat 8|17 cursor_plan_name 9|18 is_unified 8|19 billing_brand #3|20 unified_plan_migration #4?|21 unified_billing_url 9?|22 unified_upsell_buttons #5*", a.Timestamp, j_t, W_t, x4, H_t, Ru];
      }
    }
    class H_t extends $2 {
      constructor(t) {
        super(), this.href = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new H_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new H_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new H_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(H_t, t, r);
      }
      static $() {
        return ["SandUnifiedPlanMigrationOffer|1 href 9"];
      }
    }
    class W_t extends $2 {
      constructor(t) {
        super(), this.visible = !1, this.eligible = !1, this.enabled = !1, this.dashboardUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new W_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new W_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new W_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(W_t, t, r);
      }
      static $() {
        return ["SandOnDemandSettings|1 visible 8|2 eligible 8|3 enabled 8|4 dashboard_url 9"];
      }
    }
    class Q_t extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Q_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Q_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Q_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Q_t, t, r);
      }
      static $() {
        return ["StartSandTrialRequest"];
      }
    }
    class Y_t extends $2 {
      constructor(t) {
        super(), this.challenge = "", this.attestation = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Y_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Y_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Y_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Y_t, t, r);
      }
      static $() {
        return ["ClaimSandTrialWithDeviceAttestationRequest|1 challenge 9|2 ios_device_check #0 attestation", X_t];
      }
    }
    class X_t extends $2 {
      constructor(t) {
        super(), this.deviceToken = "", this.bundleId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new X_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new X_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new X_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(X_t, t, r);
      }
      static $() {
        return ["ClaimSandTrialIosDeviceCheck|1 device_token 9|2 bundle_id 9"];
      }
    }
    class Z_t extends $2 {
      constructor(t) {
        super(), this.outcome = tyt.UNSPECIFIED, this.amountCents = 0, this.grantExpiresAtMs = a.protoInt64.zero, this.retryAfterSeconds = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Z_t().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Z_t().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Z_t().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Z_t, t, r);
      }
      static $() {
        return ["ClaimSandTrialWithDeviceAttestationResponse|1 outcome #0|2 amount_cents 5|3 grant_expires_at_ms 3|4 retry_after_seconds 5", tyt];
      }
    }
    var tyt = (0, u.QT)(a.proto3, M2, "ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "ALREADY_GRANTED"], [3, "REJECTED_DUPLICATE_DEVICE"], [4, "REJECTED_ATTESTATION"], [5, "INELIGIBLE"], [6, "RETRY_LATER"]], 1);
    class ryt extends $2 {
      constructor(t) {
        super(), this.attestation = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ryt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ryt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ryt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ryt, t, r);
      }
      static $() {
        return ["ResetSandTrialDeviceAttestationRequest|1 ios_device_check #0 attestation", X_t];
      }
    }
    class eyt extends $2 {
      constructor(t) {
        super(), this.result = nyt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eyt, t, r);
      }
      static $() {
        return ["ResetSandTrialDeviceAttestationResponse|1 result #0", nyt];
      }
    }
    var nyt = (0, u.QT)(a.proto3, M2, "ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REFUSED_BUNDLE"], [3, "REFUSED_GATE"], [4, "ERROR"]], 1);
    class syt extends $2 {
      constructor(t) {
        super(), this.outcome = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new syt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new syt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new syt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(syt, t, r);
      }
      static $() {
        return ["StartSandTrialResponse|1 activated #0 outcome|2 card_verification_required #1 outcome", iyt, oyt];
      }
    }
    class iyt extends $2 {
      constructor(t) {
        super(), this.amountCents = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iyt, t, r);
      }
      static $() {
        return ["StartSandTrialResponse.Activated|1 amount_cents 5|2 expires_at #0", a.Timestamp];
      }
    }
    class oyt extends $2 {
      constructor(t) {
        super(), this.checkoutUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oyt, t, r);
      }
      static $() {
        return ["StartSandTrialResponse.CardVerificationRequired|1 checkout_url 9"];
      }
    }
    class ayt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ayt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ayt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ayt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ayt, t, r);
      }
      static $() {
        return ["IsEligibleForSandTrialRequest"];
      }
    }
    class uyt extends $2 {
      constructor(t) {
        super(), this.isEligible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uyt, t, r);
      }
      static $() {
        return ["IsEligibleForSandTrialResponse|1 is_eligible 8"];
      }
    }
    class cyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cyt, t, r);
      }
      static $() {
        return ["CancelSandTrialRequest"];
      }
    }
    class lyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lyt, t, r);
      }
      static $() {
        return ["CancelSandTrialResponse"];
      }
    }
    class myt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new myt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new myt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new myt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(myt, t, r);
      }
      static $() {
        return ["GetSandTrialClaimStatusRequest"];
      }
    }
    class dyt extends $2 {
      constructor(t) {
        super(), this.status = fyt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dyt, t, r);
      }
      static $() {
        return ["GetSandTrialClaimStatusResponse|1 status #0", fyt];
      }
    }
    var fyt = (0, u.QT)(a.proto3, M2, "GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "PENDING_CARD"], [3, "GRANTED"], [4, "REJECTED_DUPLICATE_CARD"], [5, "BLOCKED"]], 1);
    class pyt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pyt, t, r);
      }
      static $() {
        return ["GetPlanInfoRequest"];
      }
    }
    class hyt extends $2 {
      constructor(t) {
        super(), this.isMerged = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hyt, t, r);
      }
      static $() {
        return ["GetPlanInfoResponse|1 plan_info #0?|2 next_upgrade #1?|3 is_merged 8", _yt, wyt];
      }
    }
    var gyt = (0, u.QT)(a.proto3, M2, "GetPlanInfoResponse.IncludedUsagePeriod", [[0, "UNSPECIFIED"], [1, "MONTHLY"], [2, "WEEKLY"]], 1);
    class _yt extends $2 {
      constructor(t) {
        super(), this.planName = "", this.includedAmountCents = 0, this.planOwner = yyt.UNSPECIFIED, this.includedUsagePeriod = gyt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _yt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _yt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _yt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_yt, t, r);
      }
      static $() {
        return ["GetPlanInfoResponse.PlanInfo|1 plan_name 9|2 included_amount_cents 5|3 price 9?|4 billing_cycle_end 3?|5 plan_owner #0|6 included_usage_period #1|7 included_usage_resets_at 3?|8 cancels_at 3?|9 trial_ends_at 3?|10 grok_bot_trial_ends_at 3?", yyt, gyt];
      }
    }
    var yyt = (0, u.QT)(a.proto3, M2, "GetPlanInfoResponse.PlanInfo.PlanOwner", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "APPLE"]], 1);
    class wyt extends $2 {
      constructor(t) {
        super(), this.tier = "", this.name = "", this.includedAmountCents = 0, this.price = "", this.description = "", this.includedUsagePeriod = gyt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wyt, t, r);
      }
      static $() {
        return ["GetPlanInfoResponse.NextUpgrade|1 tier 9|2 name 9|3 included_amount_cents 5|4 price 9|5 description 9|6 dashboard_action #0?|7 included_usage_period #1", Au, gyt];
      }
    }
    class Jyt extends $2 {
      constructor(t) {
        super(), this.signedTransactionJws = "", this.productId = "", this.appAccountToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jyt, t, r);
      }
      static $() {
        return ["VerifyAppleTransactionRequest|1 signed_transaction_jws 9|2 product_id 9|3 app_account_token 9|4 verification_provenance #0?", R4];
      }
    }
    class Syt extends $2 {
      constructor(t) {
        super(), this.tier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Syt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Syt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Syt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Syt, t, r);
      }
      static $() {
        return ["VerifyAppleTransactionResponse|1 tier 9"];
      }
    }
    class Byt extends $2 {
      constructor(t) {
        super(), this.purchaseToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Byt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Byt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Byt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Byt, t, r);
      }
      static $() {
        return ["VerifyGooglePlayPurchaseRequest|1 purchase_token 9|2 product_id 9?|3 client_obfuscated_account_id 9?|4 verification_provenance #0?", R4];
      }
    }
    class qyt extends $2 {
      constructor(t) {
        super(), this.tier = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qyt, t, r);
      }
      static $() {
        return ["VerifyGooglePlayPurchaseResponse|1 tier 9|2 pending_tier 9?|3 pending_tier_starts_at_ms 3?"];
      }
    }
    class byt extends $2 {
      constructor(t) {
        super(), this.purpose = vyt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new byt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new byt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new byt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(byt, t, r);
      }
      static $() {
        return ["GetGooglePlayBillingAccountIdRequest|1 product_id 9?|2 purpose #0", vyt];
      }
    }
    var vyt = (0, u.QT)(a.proto3, M2, "GetGooglePlayBillingAccountIdRequest.Purpose", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "COMMERCE"]], 1);
    class kyt extends $2 {
      constructor(t) {
        super(), this.obfuscatedAccountId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kyt, t, r);
      }
      static $() {
        return ["GetGooglePlayBillingAccountIdResponse|1 obfuscated_account_id 9"];
      }
    }
    class Pyt extends $2 {
      constructor(t) {
        super(), this.googlePurchaseTokens = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pyt, t, r);
      }
      static $() {
        return ["RestoreCommerceStorePurchasesRequest|1 google_purchase_tokens 9*"];
      }
    }
    class Iyt extends $2 {
      constructor(t) {
        super(), this.googlePurchaseToken = "", this.outcome = C4.UNSPECIFIED, this.errorCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Iyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Iyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Iyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Iyt, t, r);
      }
      static $() {
        return ["RestoredCommerceStorePurchase|1 google_purchase_token 9|2 outcome #0|3 error_code 9", C4];
      }
    }
    class Tyt extends $2 {
      constructor(t) {
        super(), this.purchases = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tyt, t, r);
      }
      static $() {
        return ["RestoreCommerceStorePurchasesResponse|1 purchases #0*", Iyt];
      }
    }
    class xyt extends $2 {
      constructor(t) {
        super(), this.purchaseToken = "", this.clientState = U4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xyt, t, r);
      }
      static $() {
        return ["GooglePlayPurchaseTokenInventoryItem|1 purchase_token 9|2 product_id 9?|3 client_state #0", U4];
      }
    }
    class Eyt extends $2 {
      constructor(t) {
        super(), this.packageName = "", this.items = [], this.trigger = A4.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Eyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Eyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Eyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Eyt, t, r);
      }
      static $() {
        return ["InventoryGooglePlayPurchaseTokensRequest|1 package_name 9|2 items #0*|3 trigger #1", xyt, A4];
      }
    }
    class Ryt extends $2 {
      constructor(t) {
        super(), this.submittedCount = 0, this.retainedCount = 0, this.rejectedCount = 0, this.unavailableCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ryt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ryt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ryt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ryt, t, r);
      }
      static $() {
        return ["InventoryGooglePlayPurchaseTokensResponse|1 submitted_count 13|2 retained_count 13|3 rejected_count 13|4 unavailable_count 13"];
      }
    }
    class Cyt extends $2 {
      constructor(t) {
        super(), this.packageName = "", this.purchaseToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cyt, t, r);
      }
      static $() {
        return ["InspectGooglePlaySubscriptionInternalRequest|1 package_name 9|2 purchase_token 9"];
      }
    }
    class Uyt extends $2 {
      constructor(t) {
        super(), this.subscriptionJson = "", this.ownerMismatch = !1, this.orderLookupStatus = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Uyt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Uyt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Uyt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Uyt, t, r);
      }
      static $() {
        return ["InspectGooglePlaySubscriptionInternalResponse|1 subscription_json 9|2 token_owner #0?|3 binding_owner #0?|4 ledger_subscription #1?|5 owner_mismatch 8|6 order_json 9?|7 order_lookup_status 9", Nyt, Myt];
      }
    }