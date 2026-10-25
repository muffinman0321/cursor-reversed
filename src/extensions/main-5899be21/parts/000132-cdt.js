class cdt extends $2 {
      constructor(t) {
        super(), this.domains = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cdt, t, r);
      }
      static $() {
        return ["GetTeamMemberDomainsResponse|1 domains #0*", udt];
      }
    }
    class ldt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ldt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ldt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ldt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ldt, t, r);
      }
      static $() {
        return ["GetTeamIdForReactivationRequest"];
      }
    }
    class mdt extends $2 {
      constructor(t) {
        super(), this.isEligible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mdt, t, r);
      }
      static $() {
        return ["GetTeamIdForReactivationResponse|1 team_id 5?|2 is_eligible 8"];
      }
    }
    class ddt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, this.role = O5.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ddt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ddt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ddt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ddt, t, r);
      }
      static $() {
        return ["UpdateRoleRequest|1 team_id 5|2 user_id 5|3 role #0|4 castle_request_token 9?", O5];
      }
    }
    class fdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fdt, t, r);
      }
      static $() {
        return ["UpdateRoleResponse"];
      }
    }
    class pdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pdt, t, r);
      }
      static $() {
        return ["RemoveMemberRequest|1 team_id 5|2 user_id 5|3 castle_request_token 9?"];
      }
    }
    class hdt extends $2 {
      constructor(t) {
        super(), this.hasBillingCycleUsage = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hdt, t, r);
      }
      static $() {
        return ["RemoveMemberResponse|1 has_billing_cycle_usage 8"];
      }
    }
    class gdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.userId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gdt, t, r);
      }
      static $() {
        return ["GetMemberRemovalInsightsRequest|1 team_id 5|2 user_id 5"];
      }
    }
    class _dt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _dt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _dt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _dt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_dt, t, r);
      }
      static $() {
        return ["GetMemberRemovalInsightsResponse|1 last_active_at 3?|2 accepted_generated_lines_last_30_days 5?"];
      }
    }
    class ydt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.newSeats = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ydt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ydt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ydt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ydt, t, r);
      }
      static $() {
        return ["ChangeSeatRequest|1 team_id 5|2 new_seats 5"];
      }
    }
    class wdt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wdt, t, r);
      }
      static $() {
        return ["ChangeSeatResponse|1 success 8"];
      }
    }
    class Jdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.newNumSeats = 0, this.newRequestQuotaPerSeat = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Jdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Jdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Jdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Jdt, t, r);
      }
      static $() {
        return ["ChangeTeamSubscriptionRequest|1 team_id 5|2 new_num_seats 5|3 new_request_quota_per_seat 5"];
      }
    }
    class Sdt extends $2 {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Sdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Sdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Sdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Sdt, t, r);
      }
      static $() {
        return ["ChangeTeamSubscriptionResponse|1 success 8"];
      }
    }
    class Bdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Bdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Bdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Bdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Bdt, t, r);
      }
      static $() {
        return ["GetSignUpTypeRequest"];
      }
    }
    class qdt extends $2 {
      constructor(t) {
        super(), this.signUpType = bdt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qdt, t, r);
      }
      static $() {
        return ["GetSignUpTypeResponse|1 sign_up_type #0", bdt];
      }
    }
    var bdt = (0, u.QT)(a.proto3, M2, "GetSignUpTypeResponse.SignUpType", [[0, "UNSPECIFIED"], [1, "AUTH_0"], [2, "GOOGLE"], [3, "GITHUB"], [4, "WORKOS"], [5, "GROK"], [6, "X"]], 1);
    class vdt extends $2 {
      constructor(t) {
        super(), this.platform = kdt.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vdt, t, r);
      }
      static $() {
        return ["GetDownloadLinkRequest|1 platform #0", kdt];
      }
    }
    var kdt = (0, u.QT)(a.proto3, M2, "GetDownloadLinkRequest.Platform", [[0, "UNSPECIFIED"], [1, "MAC_APPLE_SILICON"], [2, "MAC_INTEL"], [3, "MAC_UNIVERSAL"], [4, "WINDOWS"], [5, "LINUX"]], 1);
    class Pdt extends $2 {
      constructor(t) {
        super(), this.cachedDownloadLink = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Pdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Pdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Pdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Pdt, t, r);
      }
      static $() {
        return ["GetDownloadLinkResponse|1 cached_download_link 9"];
      }
    }
    class Idt extends $2 {
      constructor(t) {
        super(), this.currentVersion = "", this.channel = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Idt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Idt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Idt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Idt, t, r);
      }
      static $() {
        return ["GetCliDownloadUrlRequest|1 current_version 9|2 channel 9"];
      }
    }
    class Tdt extends $2 {
      constructor(t) {
        super(), this.url = "", this.version = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Tdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Tdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Tdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Tdt, t, r);
      }
      static $() {
        return ["GetCliDownloadUrlResponse|1 url 9|2 version 9"];
      }
    }
    class xdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xdt, t, r);
      }
      static $() {
        return ["GetSsoConfigurationLinksRequest|1 team_id 5"];
      }
    }
    class Edt extends $2 {
      constructor(t) {
        super(), this.ssoUrl = "", this.domainVerificationUrl = "", this.ssoStatus = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Edt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Edt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Edt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Edt, t, r);
      }
      static $() {
        return ["GetSsoConfigurationLinksResponse|1 sso_url 9|2 domain_verification_url 9|3 sso_status 9"];
      }
    }
    class Rdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Rdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Rdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Rdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Rdt, t, r);
      }
      static $() {
        return ["GetScimConfigurationLinksRequest|1 team_id 5"];
      }
    }
    class Cdt extends $2 {
      constructor(t) {
        super(), this.scimUrl = "", this.scimStatus = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Cdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Cdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Cdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Cdt, t, r);
      }
      static $() {
        return ["GetScimConfigurationLinksResponse|1 scim_url 9|2 scim_status 9"];
      }
    }
    class Udt extends $2 {
      constructor(t) {
        super(), this.scimUrl = "", this.scimStatuses = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Udt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Udt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Udt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Udt, t, r);
      }
      static $() {
        return ["GetOrganizationScimConfigurationLinksResponse|1 scim_url 9|2 scim_statuses 9*"];
      }
    }
    class Adt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.adminOnlyUsagePricing = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Adt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Adt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Adt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Adt, t, r);
      }
      static $() {
        return ["SetAdminOnlyUsagePricingRequest|1 team_id 5|2 admin_only_usage_pricing 8"];
      }
    }
    class Odt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Odt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Odt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Odt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Odt, t, r);
      }
      static $() {
        return ["SetAdminOnlyUsagePricingResponse"];
      }
    }
    class Ndt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ndt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ndt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ndt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ndt, t, r);
      }
      static $() {
        return ["GetYearlyUpgradeEligibilityRequest|1 team_id 5"];
      }
    }
    class Mdt extends $2 {
      constructor(t) {
        super(), this.eligible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Mdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Mdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Mdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Mdt, t, r);
      }
      static $() {
        return ["GetYearlyUpgradeEligibilityResponse|1 eligible 8"];
      }
    }
    class $dt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $dt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $dt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $dt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($dt, t, r);
      }
      static $() {
        return ["UpgradeToYearlyRequest|1 team_id 5"];
      }
    }
    class Ddt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ddt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ddt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ddt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ddt, t, r);
      }
      static $() {
        return ["UpgradeToYearlyResponse"];
      }
    }
    class Fdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fdt, t, r);
      }
      static $() {
        return ["GetEnterpriseCTAEligibilityRequest|1 team_id 5"];
      }
    }
    class Ldt extends $2 {
      constructor(t) {
        super(), this.eligible = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ldt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ldt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ldt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ldt, t, r);
      }
      static $() {
        return ["GetEnterpriseCTAEligibilityResponse|1 eligible 8"];
      }
    }
    class Gdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Gdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Gdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Gdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Gdt, t, r);
      }
      static $() {
        return ["GetUsageBasedPremiumRequestsRequest|1 team_id 5"];
      }
    }
    class zdt extends $2 {
      constructor(t) {
        super(), this.usageBasedPremiumRequests = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zdt, t, r);
      }
      static $() {
        return ["GetUsageBasedPremiumRequestsResponse|1 usage_based_premium_requests 8"];
      }
    }
    class Kdt extends $2 {
      constructor(t) {
        super(), this.teamId = 0, this.usageBasedPremiumRequests = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Kdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Kdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Kdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Kdt, t, r);
      }
      static $() {
        return ["SetUsageBasedPremiumRequestsRequest|1 team_id 5|2 usage_based_premium_requests 8"];
      }
    }
    class jdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jdt, t, r);
      }
      static $() {
        return ["SetUsageBasedPremiumRequestsResponse"];
      }
    }
    class Vdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Vdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Vdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Vdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Vdt, t, r);
      }
      static $() {
        return ["GetReferralsRequest"];
      }
    }
    class Hdt extends $2 {
      constructor(t) {
        super(), this.numReferrals = 0, this.referralCode = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Hdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Hdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Hdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Hdt, t, r);
      }
      static $() {
        return ["GetReferralsResponse|1 num_referrals 5|2 referral_code 9"];
      }
    }
    class Wdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Wdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Wdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Wdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Wdt, t, r);
      }
      static $() {
        return ["GetReferralCodesRequest"];
      }
    }
    class Qdt extends $2 {
      constructor(t) {
        super(), this.referralCodes = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Qdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Qdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Qdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Qdt, t, r);
      }
      static $() {
        return ["GetReferralCodesResponse|1 referral_codes #0*", cft];
      }
    }
    class Ydt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ydt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ydt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ydt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ydt, t, r);
      }
      static $() {
        return ["CreateP2PReferralLinkRequest"];
      }
    }
    class Xdt extends $2 {
      constructor(t) {
        super(), this.code = "", this.urlPath = "", this.title = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Xdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Xdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Xdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Xdt, t, r);
      }
      static $() {
        return ["CreateP2PReferralLinkResponse|1 code 9|2 url_path 9|3 title 9|4 description 9"];
      }
    }
    class Zdt extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Zdt().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Zdt().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Zdt().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Zdt, t, r);
      }
      static $() {
        return ["GetP2PReferralStatusRequest"];
      }
    }
    class tft extends $2 {
      constructor(t) {
        super(), this.isEligible = !1, this.successfulReferrals = 0, this.pendingReferrals = 0, this.remainingCap = 0, this.totalCreditCentsEarned = a.protoInt64.zero, this.cycleCreditCentsEarned = a.protoInt64.zero, this.title = "", this.description = "", this.invitedReferrals = 0, this.invitedRewardEarned = 0, this.invitedSignedUp = 0, this.invitedNotEligible = 0, this.invitedClawedBack = 0, this.capWindowLabel = "", this.referrerCreditCents = 0, this.refereeCreditCents = 0, this.currency = "", this.referrerMode = "", this.refereeMode = "", this.remainingRedemptionCap = 0, this.rewardedReferrals = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tft, t, r);
      }
      static $() {
        return ["GetP2PReferralStatusResponse|1 is_eligible 8|2 code 9?|3 url_path 9?|4 successful_referrals 5|5 pending_referrals 5|6 remaining_cap 5|7 total_credit_cents_earned 3|22 cycle_credit_cents_earned 3|8 title 9|9 description 9|10 cycle_start_ms 3?|11 invited_referrals 5|12 invited_reward_earned 5|13 invited_signed_up 5|14 invited_not_eligible 5|15 invited_clawed_back 5|16 cap_window_label 9|17 referrer_credit_cents 5|18 referee_credit_cents 5|19 currency 9|20 referrer_mode 9|21 referee_mode 9|23 remaining_redemption_cap 5|24 rewarded_referrals 5"];
      }
    }
    class rft extends $2 {
      constructor(t) {
        super(), this.emails = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rft, t, r);
      }
      static $() {
        return ["SendP2PReferralInvitesRequest|1 emails 9*"];
      }
    }
    class eft extends $2 {
      constructor(t) {
        super(), this.sentEmails = [], this.failures = [], this.code = "", this.urlPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eft, t, r);
      }
      static $() {
        return ["SendP2PReferralInvitesResponse|1 sent_emails 9*|2 failures #0*|3 code 9|4 url_path 9", nft];
      }
    }
    class nft extends $2 {
      constructor(t) {
        super(), this.email = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nft, t, r);
      }
      static $() {
        return ["SendP2PReferralInvitesFailure|1 email 9|2 reason 9"];
      }
    }
    class sft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sft, t, r);
      }
      static $() {
        return ["GetP2PReferralHistoryRequest"];
      }
    }
    class ift extends $2 {
      constructor(t) {
        super(), this.entries = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ift().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ift().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ift().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ift, t, r);
      }
      static $() {
        return ["GetP2PReferralHistoryResponse|1 entries #0*", oft];
      }
    }
    class oft extends $2 {
      constructor(t) {
        super(), this.refereeLabel = "", this.displayStatus = "", this.creditCentsEarned = a.protoInt64.zero, this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oft, t, r);
      }
      static $() {
        return ["P2PReferralHistoryEntry|1 referee_label 9|2 display_status 9|3 credit_cents_earned 3|4 created_at_ms 3"];
      }
    }
    class aft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aft, t, r);
      }
      static $() {
        return ["CheckReferralAllowlistRequest"];
      }
    }
    class uft extends $2 {
      constructor(t) {
        super(), this.isInAllowlist = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uft, t, r);
      }
      static $() {
        return ["CheckReferralAllowlistResponse|1 is_in_allowlist 8"];
      }
    }
    class cft extends $2 {
      constructor(t) {
        super(), this.code = "", this.createdAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cft, t, r);
      }
      static $() {
        return ["ReferralCodeEntry|1 code 9|2 created_at_ms 3|3 redeemed_at_ms 3?|4 redeemer_name 9?"];
      }
    }
    class lft extends $2 {
      constructor(t) {
        super(), this.referralCode = "", this.authId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lft, t, r);
      }
      static $() {
        return ["CheckReferralCodeRequest|1 referral_code 9|2 auth_id 9"];
      }
    }
    class mft extends $2 {
      constructor(t) {
        super(), this.isValid = !1, this.userIsEligible = !1, this.maxRedemptions = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mft, t, r);
      }
      static $() {
        return ["CheckReferralCodeResponse|1 is_valid 8|2 user_is_eligible 8|3 max_redemptions 8|4 metadata #0?", dft];
      }
    }
    class dft extends $2 {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dft, t, r);
      }
      static $() {
        return ["Metadata|1 title 9?|2 description 9?|3 discount_type 9?"];
      }
    }
    class fft extends $2 {
      constructor(t) {
        super(), this.teamId = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fft, t, r);
      }
      static $() {
        return ["GetTeamReposRequest|1 team_id 5"];
      }
    }
    class pft extends $2 {
      constructor(t) {
        super(), this.repos = [], this.teamRepoType = "", this.allowedRepos = [], this.disableLocalExecAllowlistEnforcement = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pft, t, r);
      }
      static $() {
        return ["GetTeamReposResponse|1 repos #0*|2 team_repo_type 9|3 allowed_repos #0*|4 disable_local_exec_allowlist_enforcement 8", hft];
      }
    }
    class hft extends $2 {
      constructor(t) {
        super(), this.id = 0, this.url = "", this.patterns = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hft, t, r);
      }
      static $() {
        return ["GetTeamReposResponse.Repo|1 id 5|2 url 9|3 patterns #0*", gft];
      }
    }
    class gft extends $2 {
      constructor(t) {
        super(), this.id = 0, this.pattern = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gft().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gft().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gft().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gft, t, r);
      }
      static $() {
        return ["GetTeamReposResponse.Pattern|1 id 5|2 pattern 9"];
      }
    }