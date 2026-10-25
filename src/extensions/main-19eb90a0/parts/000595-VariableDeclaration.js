var cS = (0, d.QT)(n.proto3, C, "GetSandAccessStatusResponse.SandAccessState", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "UNAVAILABLE"], [3, "PAYMENT_REQUIRED"]], 1),
        lS = (0, d.QT)(n.proto3, C, "GetSandAccessStatusResponse.SandPurchaseChannel", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "MANAGE_IN_CURSOR"], [3, "MANAGE_ON_WEB"]], 1),
        uS = (0, d.QT)(n.proto3, C, "GetSandAccessStatusResponse.SandAccessBlockReason", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "TEAM_PRIVACY_MODE"], [3, "TEAM_SETUP_REQUIRED"], [4, "TEAM_ACCESS_REQUIRED"], [5, "NOT_OFFERED"], [6, "FREE_TRIAL_AVAILABLE"], [7, "PAYWALL_INDIVIDUAL"], [8, "PAYWALL_TEAM_MEMBER"], [9, "PAYWALL_TEAM_ADMIN"]], 1);
      class dS extends T {
        constructor(e) {
          super(), this.title = "", this.body = "", this.actionLabel = "", this.href = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dS, e, t);
        }
        static $() {
          return ["SandUnifiedAccessPaywall|1 title 9|2 body 9|3 action_label 9|4 href 9"];
        }
      }
      class pS extends T {
        constructor(e) {
          super(), this.title = "", this.price = "", this.features = [], this.actionLabel = "", this.href = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pS, e, t);
        }
        static $() {
          return ["SandUnifiedTrialPlansOffer|1 title 9|2 price 9|3 features 9*|4 action_label 9|5 href 9"];
        }
      }
      class mS extends T {
        constructor(e) {
          super(), this.toolId = "", this.state = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mS, e, t);
        }
        static $() {
          return ["SandMachineLocalTool|1 tool_id 9|2 state 9"];
        }
      }
      class hS extends T {
        constructor(e) {
          super(), this.label = "", this.kind = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hS, e, t);
        }
        static $() {
          return ["RegisterSandMachineRequest|1 label 9|2 local_tool_permission 9?|3 messages_enabled 8?|4 kind 9"];
        }
      }
      class fS extends T {
        constructor(e) {
          super(), this.credential = "", this.expiresAtMs = n.protoInt64.zero, this.credentialHeld = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fS, e, t);
        }
        static $() {
          return ["RegisterSandMachineResponse|1 credential 9|2 expires_at_ms 3|3 credential_held 8"];
        }
      }
      class gS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gS, e, t);
        }
        static $() {
          return ["ListSandMachinesRequest"];
        }
      }
      class yS extends T {
        constructor(e) {
          super(), this.machineId = "", this.label = "", this.messagesEnabled = !1, this.kind = "", this.connected = !1, this.lastRegisteredAtMs = n.protoInt64.zero, this.mobileLocalTools = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(yS, e, t);
        }
        static $() {
          return ["SandMachine|1 machine_id 9|2 label 9|3 local_tool_permission 9?|4 messages_enabled 8|5 kind 9|6 connected 8|7 last_heartbeat_at_ms 3?|8 last_registered_at_ms 3|9 mobile_local_tools #0*", mS];
        }
      }
      class wS extends T {
        constructor(e) {
          super(), this.machines = [], this.currentMachineRemoved = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wS, e, t);
        }
        static $() {
          return ["ListSandMachinesResponse|1 machines #0*|2 current_machine_removed 8", yS];
        }
      }
      class vS extends T {
        constructor(e) {
          super(), this.machineId = "", this.label = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(vS, e, t);
        }
        static $() {
          return ["UpdateSandMachineLabelRequest|1 machine_id 9|2 label 9"];
        }
      }
      class _S extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_S, e, t);
        }
        static $() {
          return ["UpdateSandMachineLabelResponse|1 machine #0", yS];
        }
      }
      class bS extends T {
        constructor(e) {
          super(), this.machineId = "", this.localToolPermission = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(bS, e, t);
        }
        static $() {
          return ["UpdateSandMachineLocalToolPermissionRequest|1 machine_id 9|2 local_tool_permission 9"];
        }
      }
      class SS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new SS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new SS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new SS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(SS, e, t);
        }
        static $() {
          return ["UpdateSandMachineLocalToolPermissionResponse|1 machine #0", yS];
        }
      }
      class kS extends T {
        constructor(e) {
          super(), this.machineId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new kS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new kS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new kS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(kS, e, t);
        }
        static $() {
          return ["GetSandMachineMessagesEnabledRequest|1 machine_id 9"];
        }
      }
      class IS extends T {
        constructor(e) {
          super(), this.messagesEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new IS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new IS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new IS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(IS, e, t);
        }
        static $() {
          return ["GetSandMachineMessagesEnabledResponse|1 messages_enabled 8"];
        }
      }
      class xS extends T {
        constructor(e) {
          super(), this.machineId = "", this.messagesEnabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xS, e, t);
        }
        static $() {
          return ["UpdateSandMachineMessagesEnabledRequest|1 machine_id 9|2 messages_enabled 8"];
        }
      }
      class ES extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ES().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ES().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ES().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ES, e, t);
        }
        static $() {
          return ["UpdateSandMachineMessagesEnabledResponse|1 machine #0", yS];
        }
      }
      class CS extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new CS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new CS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new CS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(CS, e, t);
        }
        static $() {
          return ["RequestSandTeamAccessRequest|1 team_id 5"];
        }
      }
      class TS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new TS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new TS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new TS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(TS, e, t);
        }
        static $() {
          return ["RequestSandTeamAccessResponse"];
        }
      }
      class PS extends T {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new PS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new PS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new PS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(PS, e, t);
        }
        static $() {
          return ["ListPendingUserAccessRequestsRequest|1 team_id 5"];
        }
      }
      class AS extends T {
        constructor(e) {
          super(), this.id = n.protoInt64.zero, this.kind = _t.UNSPECIFIED, this.requesterUserId = 0, this.requesterName = "", this.requesterEmail = "", this.summary = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new AS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new AS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new AS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(AS, e, t);
        }
        static $() {
          return ["PendingUserAccessRequest|1 id 3|2 kind #0|3 requester_user_id 5|4 requester_name 9|5 requester_email 9|6 requested_at #1|7 summary 9", _t, n.Timestamp];
        }
      }
      class JS extends T {
        constructor(e) {
          super(), this.requests = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new JS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new JS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new JS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(JS, e, t);
        }
        static $() {
          return ["ListPendingUserAccessRequestsResponse|1 requests #0*", AS];
        }
      }
      class RS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new RS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new RS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new RS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(RS, e, t);
        }
        static $() {
          return ["GetSandMarketingIdentityRequest"];
        }
      }
      class BS extends T {
        constructor(e) {
          super(), this.xaiUserId = "", this.workspace = MS.UNSPECIFIED, this.externalId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new BS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new BS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new BS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(BS, e, t);
        }
        static $() {
          return ["GetSandMarketingIdentityResponse|1 xai_user_id 9|2 workspace #0|3 external_id 9", MS];
        }
      }
      var MS = (0, d.QT)(n.proto3, C, "GetSandMarketingIdentityResponse.SandMarketingWorkspace", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "LEGACY"], [3, "UNIFIED"]], 1);
      class qS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qS, e, t);
        }
        static $() {
          return ["GetSandUsageStatusRequest"];
        }
      }
      class OS extends T {
        constructor(e) {
          super(), this.disabled = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new OS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new OS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new OS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(OS, e, t);
        }
        static $() {
          return ["SandUpgradeRecommendation|1 cta #0|2 disabled 8|3 supporting_text 9?|4 kind 9?", u.Bo];
        }
      }
      class DS extends T {
        constructor(e) {
          super(), this.includedLimitZero = !1, this.availableBankedResetCount = n.protoInt64.zero, this.usesPooledEnterpriseAllowance = !1, this.hasAvailableUsage = !1, this.hasNonZeroIncludedLimit = !1, this.sandTrialCancelable = !1, this.upgradeRecommendations = [], this.isTeamSeat = !1, this.cursorPlanName = "", this.isUnified = !1, this.billingBrand = vt.UNSPECIFIED, this.unifiedUpsellButtons = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new DS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new DS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new DS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(DS, e, t);
        }
        static $() {
          return ["GetSandUsageStatusResponse|1 current_period_start #0|2 next_reset_timestamp_utc #0|3 usage_percent 1?|4 included_limit_zero 8|5 available_banked_reset_count 3|6 uses_pooled_enterprise_allowance 8|7 has_available_usage 8|8 has_non_zero_included_limit 8|9 upgrade_recommendation #1?|10 sand_trial_expires_at #0?|11 sand_trial_cancelable 8|12 upgrade_recommendations #1*|13 on_demand_settings #2?|14 included_usage_super_grok_plan 9?|15 grok_plan_label 9?|16 is_team_seat 8|17 cursor_plan_name 9|18 is_unified 8|19 billing_brand #3|20 unified_plan_migration #4?|21 unified_billing_url 9?|22 unified_upsell_buttons #5*", n.Timestamp, OS, US, vt, NS, u.Bo];
        }
      }
      class NS extends T {
        constructor(e) {
          super(), this.href = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new NS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new NS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new NS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(NS, e, t);
        }
        static $() {
          return ["SandUnifiedPlanMigrationOffer|1 href 9"];
        }
      }
      class US extends T {
        constructor(e) {
          super(), this.visible = !1, this.eligible = !1, this.enabled = !1, this.dashboardUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new US().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new US().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new US().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(US, e, t);
        }
        static $() {
          return ["SandOnDemandSettings|1 visible 8|2 eligible 8|3 enabled 8|4 dashboard_url 9"];
        }
      }
      class FS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new FS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new FS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new FS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(FS, e, t);
        }
        static $() {
          return ["StartSandTrialRequest"];
        }
      }
      class $S extends T {
        constructor(e) {
          super(), this.challenge = "", this.attestation = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($S, e, t);
        }
        static $() {
          return ["ClaimSandTrialWithDeviceAttestationRequest|1 challenge 9|2 ios_device_check #0 attestation", LS];
        }
      }
      class LS extends T {
        constructor(e) {
          super(), this.deviceToken = "", this.bundleId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new LS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new LS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new LS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(LS, e, t);
        }
        static $() {
          return ["ClaimSandTrialIosDeviceCheck|1 device_token 9|2 bundle_id 9"];
        }
      }
      class jS extends T {
        constructor(e) {
          super(), this.outcome = GS.UNSPECIFIED, this.amountCents = 0, this.grantExpiresAtMs = n.protoInt64.zero, this.retryAfterSeconds = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jS, e, t);
        }
        static $() {
          return ["ClaimSandTrialWithDeviceAttestationResponse|1 outcome #0|2 amount_cents 5|3 grant_expires_at_ms 3|4 retry_after_seconds 5", GS];
        }
      }
      var GS = (0, d.QT)(n.proto3, C, "ClaimSandTrialWithDeviceAttestationResponse.ClaimSandTrialOutcome", [[0, "UNSPECIFIED"], [1, "GRANTED"], [2, "ALREADY_GRANTED"], [3, "REJECTED_DUPLICATE_DEVICE"], [4, "REJECTED_ATTESTATION"], [5, "INELIGIBLE"], [6, "RETRY_LATER"]], 1);
      class zS extends T {
        constructor(e) {
          super(), this.attestation = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zS, e, t);
        }
        static $() {
          return ["ResetSandTrialDeviceAttestationRequest|1 ios_device_check #0 attestation", LS];
        }
      }
      class HS extends T {
        constructor(e) {
          super(), this.result = WS.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new HS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new HS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new HS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(HS, e, t);
        }
        static $() {
          return ["ResetSandTrialDeviceAttestationResponse|1 result #0", WS];
        }
      }
      var WS = (0, d.QT)(n.proto3, C, "ResetSandTrialDeviceAttestationResponse.ResetSandTrialDeviceResult", [[0, "UNSPECIFIED"], [1, "OK"], [2, "REFUSED_BUNDLE"], [3, "REFUSED_GATE"], [4, "ERROR"]], 1);
      class KS extends T {
        constructor(e) {
          super(), this.outcome = {
            case: void 0
          }, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new KS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new KS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new KS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(KS, e, t);
        }
        static $() {
          return ["StartSandTrialResponse|1 activated #0 outcome|2 card_verification_required #1 outcome", VS, YS];
        }
      }
      class VS extends T {
        constructor(e) {
          super(), this.amountCents = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new VS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new VS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new VS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(VS, e, t);
        }
        static $() {
          return ["StartSandTrialResponse.Activated|1 amount_cents 5|2 expires_at #0", n.Timestamp];
        }
      }
      class YS extends T {
        constructor(e) {
          super(), this.checkoutUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new YS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new YS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new YS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(YS, e, t);
        }
        static $() {
          return ["StartSandTrialResponse.CardVerificationRequired|1 checkout_url 9"];
        }
      }
      class ZS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ZS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ZS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ZS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ZS, e, t);
        }
        static $() {
          return ["IsEligibleForSandTrialRequest"];
        }
      }
      class QS extends T {
        constructor(e) {
          super(), this.isEligible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new QS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new QS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new QS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(QS, e, t);
        }
        static $() {
          return ["IsEligibleForSandTrialResponse|1 is_eligible 8"];
        }
      }
      class XS extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new XS().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new XS().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new XS().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(XS, e, t);
        }
        static $() {
          return ["CancelSandTrialRequest"];
        }
      }
      class ek extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ek().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ek().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ek().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ek, e, t);
        }
        static $() {
          return ["CancelSandTrialResponse"];
        }
      }
      class tk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tk, e, t);
        }
        static $() {
          return ["GetSandTrialClaimStatusRequest"];
        }
      }
      class rk extends T {
        constructor(e) {
          super(), this.status = nk.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rk, e, t);
        }
        static $() {
          return ["GetSandTrialClaimStatusResponse|1 status #0", nk];
        }
      }
      var nk = (0, d.QT)(n.proto3, C, "GetSandTrialClaimStatusResponse.SandTrialClaimStatus", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "PENDING_CARD"], [3, "GRANTED"], [4, "REJECTED_DUPLICATE_CARD"], [5, "BLOCKED"]], 1);
      class sk extends T {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sk, e, t);
        }
        static $() {
          return ["GetPlanInfoRequest"];
        }
      }
      class ok extends T {
        constructor(e) {
          super(), this.isMerged = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ok().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ok().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ok().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ok, e, t);
        }
        static $() {
          return ["GetPlanInfoResponse|1 plan_info #0?|2 next_upgrade #1?|3 is_merged 8", ak, lk];
        }
      }
      var ik = (0, d.QT)(n.proto3, C, "GetPlanInfoResponse.IncludedUsagePeriod", [[0, "UNSPECIFIED"], [1, "MONTHLY"], [2, "WEEKLY"]], 1);
      class ak extends T {
        constructor(e) {
          super(), this.planName = "", this.includedAmountCents = 0, this.planOwner = ck.UNSPECIFIED, this.includedUsagePeriod = ik.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ak().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ak().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ak().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ak, e, t);
        }
        static $() {
          return ["GetPlanInfoResponse.PlanInfo|1 plan_name 9|2 included_amount_cents 5|3 price 9?|4 billing_cycle_end 3?|5 plan_owner #0|6 included_usage_period #1|7 included_usage_resets_at 3?|8 cancels_at 3?|9 trial_ends_at 3?|10 grok_bot_trial_ends_at 3?", ck, ik];
        }
      }
      var ck = (0, d.QT)(n.proto3, C, "GetPlanInfoResponse.PlanInfo.PlanOwner", [[0, "UNSPECIFIED"], [1, "STRIPE"], [2, "APPLE"]], 1);
      class lk extends T {
        constructor(e) {
          super(), this.tier = "", this.name = "", this.includedAmountCents = 0, this.price = "", this.description = "", this.includedUsagePeriod = ik.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(lk, e, t);
        }
        static $() {
          return ["GetPlanInfoResponse.NextUpgrade|1 tier 9|2 name 9|3 included_amount_cents 5|4 price 9|5 description 9|6 dashboard_action #0?|7 included_usage_period #1", u.bV, ik];
        }
      }
      class uk extends T {
        constructor(e) {
          super(), this.signedTransactionJws = "", this.productId = "", this.appAccountToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uk, e, t);
        }
        static $() {
          return ["VerifyAppleTransactionRequest|1 signed_transaction_jws 9|2 product_id 9|3 app_account_token 9|4 verification_provenance #0?", bt];
        }
      }
      class dk extends T {
        constructor(e) {
          super(), this.tier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dk, e, t);
        }
        static $() {
          return ["VerifyAppleTransactionResponse|1 tier 9"];
        }
      }
      class pk extends T {
        constructor(e) {
          super(), this.purchaseToken = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(pk, e, t);
        }
        static $() {
          return ["VerifyGooglePlayPurchaseRequest|1 purchase_token 9|2 product_id 9?|3 client_obfuscated_account_id 9?|4 verification_provenance #0?", bt];
        }
      }
      class mk extends T {
        constructor(e) {
          super(), this.tier = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(mk, e, t);
        }
        static $() {
          return ["VerifyGooglePlayPurchaseResponse|1 tier 9|2 pending_tier 9?|3 pending_tier_starts_at_ms 3?"];
        }
      }
      class hk extends T {
        constructor(e) {
          super(), this.purpose = fk.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hk().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hk().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hk().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hk, e, t);
        }
        static $() {
          return ["GetGooglePlayBillingAccountIdRequest|1 product_id 9?|2 purpose #0", fk];
        }
      }
      var fk = (0, d.QT)(n.proto3, C, "GetGooglePlayBillingAccountIdRequest.Purpose", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "COMMERCE"]], 1);