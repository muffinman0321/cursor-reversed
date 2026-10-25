class sy extends R {
        constructor(e) {
          super(), this.isEligible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sy, e, t);
        }
        static $() {
          return ["GetTeamIdForReactivationResponse|1 team_id 5?|2 is_eligible 8"];
        }
      }
      class oy extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, this.role = Ce.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(oy, e, t);
        }
        static $() {
          return ["UpdateRoleRequest|1 team_id 5|2 user_id 5|3 role #0|4 castle_request_token 9?", Ce];
        }
      }
      class iy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iy, e, t);
        }
        static $() {
          return ["UpdateRoleResponse"];
        }
      }
      class ay extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ay().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ay().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ay().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ay, e, t);
        }
        static $() {
          return ["RemoveMemberRequest|1 team_id 5|2 user_id 5|3 castle_request_token 9?"];
        }
      }
      class cy extends R {
        constructor(e) {
          super(), this.hasBillingCycleUsage = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cy, e, t);
        }
        static $() {
          return ["RemoveMemberResponse|1 has_billing_cycle_usage 8"];
        }
      }
      class ly extends R {
        constructor(e) {
          super(), this.teamId = 0, this.userId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ly().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ly().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ly().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ly, e, t);
        }
        static $() {
          return ["GetMemberRemovalInsightsRequest|1 team_id 5|2 user_id 5"];
        }
      }
      class uy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new uy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new uy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new uy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(uy, e, t);
        }
        static $() {
          return ["GetMemberRemovalInsightsResponse|1 last_active_at 3?|2 accepted_generated_lines_last_30_days 5?"];
        }
      }
      class dy extends R {
        constructor(e) {
          super(), this.teamId = 0, this.newSeats = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(dy, e, t);
        }
        static $() {
          return ["ChangeSeatRequest|1 team_id 5|2 new_seats 5"];
        }
      }
      class py extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new py().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new py().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new py().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(py, e, t);
        }
        static $() {
          return ["ChangeSeatResponse|1 success 8"];
        }
      }
      class my extends R {
        constructor(e) {
          super(), this.teamId = 0, this.newNumSeats = 0, this.newRequestQuotaPerSeat = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new my().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new my().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new my().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(my, e, t);
        }
        static $() {
          return ["ChangeTeamSubscriptionRequest|1 team_id 5|2 new_num_seats 5|3 new_request_quota_per_seat 5"];
        }
      }
      class hy extends R {
        constructor(e) {
          super(), this.success = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new hy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new hy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new hy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(hy, e, t);
        }
        static $() {
          return ["ChangeTeamSubscriptionResponse|1 success 8"];
        }
      }
      class fy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(fy, e, t);
        }
        static $() {
          return ["GetSignUpTypeRequest"];
        }
      }
      class gy extends R {
        constructor(e) {
          super(), this.signUpType = yy.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(gy, e, t);
        }
        static $() {
          return ["GetSignUpTypeResponse|1 sign_up_type #0", yy];
        }
      }
      var yy = (0, i.QT)(n.proto3, A, "GetSignUpTypeResponse.SignUpType", [[0, "UNSPECIFIED"], [1, "AUTH_0"], [2, "GOOGLE"], [3, "GITHUB"], [4, "WORKOS"], [5, "GROK"], [6, "X"]], 1);
      class wy extends R {
        constructor(e) {
          super(), this.platform = vy.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(wy, e, t);
        }
        static $() {
          return ["GetDownloadLinkRequest|1 platform #0", vy];
        }
      }
      var vy = (0, i.QT)(n.proto3, A, "GetDownloadLinkRequest.Platform", [[0, "UNSPECIFIED"], [1, "MAC_APPLE_SILICON"], [2, "MAC_INTEL"], [3, "MAC_UNIVERSAL"], [4, "WINDOWS"], [5, "LINUX"]], 1);
      class _y extends R {
        constructor(e) {
          super(), this.cachedDownloadLink = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_y, e, t);
        }
        static $() {
          return ["GetDownloadLinkResponse|1 cached_download_link 9"];
        }
      }
      class by extends R {
        constructor(e) {
          super(), this.currentVersion = "", this.channel = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new by().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new by().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new by().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(by, e, t);
        }
        static $() {
          return ["GetCliDownloadUrlRequest|1 current_version 9|2 channel 9"];
        }
      }
      class Sy extends R {
        constructor(e) {
          super(), this.url = "", this.version = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Sy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Sy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Sy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Sy, e, t);
        }
        static $() {
          return ["GetCliDownloadUrlResponse|1 url 9|2 version 9"];
        }
      }
      class ky extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ky().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ky().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ky().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ky, e, t);
        }
        static $() {
          return ["GetSsoConfigurationLinksRequest|1 team_id 5"];
        }
      }
      class xy extends R {
        constructor(e) {
          super(), this.ssoUrl = "", this.domainVerificationUrl = "", this.ssoStatus = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new xy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new xy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new xy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(xy, e, t);
        }
        static $() {
          return ["GetSsoConfigurationLinksResponse|1 sso_url 9|2 domain_verification_url 9|3 sso_status 9"];
        }
      }
      class Ey extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ey().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ey().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ey().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ey, e, t);
        }
        static $() {
          return ["GetScimConfigurationLinksRequest|1 team_id 5"];
        }
      }
      class Iy extends R {
        constructor(e) {
          super(), this.scimUrl = "", this.scimStatus = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Iy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Iy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Iy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Iy, e, t);
        }
        static $() {
          return ["GetScimConfigurationLinksResponse|1 scim_url 9|2 scim_status 9"];
        }
      }
      class Ty extends R {
        constructor(e) {
          super(), this.scimUrl = "", this.scimStatuses = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ty().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ty().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ty().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ty, e, t);
        }
        static $() {
          return ["GetOrganizationScimConfigurationLinksResponse|1 scim_url 9|2 scim_statuses 9*"];
        }
      }
      class Cy extends R {
        constructor(e) {
          super(), this.teamId = 0, this.adminOnlyUsagePricing = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Cy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Cy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Cy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Cy, e, t);
        }
        static $() {
          return ["SetAdminOnlyUsagePricingRequest|1 team_id 5|2 admin_only_usage_pricing 8"];
        }
      }
      class Py extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Py().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Py().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Py().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Py, e, t);
        }
        static $() {
          return ["SetAdminOnlyUsagePricingResponse"];
        }
      }
      class Ay extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ay().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ay().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ay().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ay, e, t);
        }
        static $() {
          return ["GetYearlyUpgradeEligibilityRequest|1 team_id 5"];
        }
      }
      class Ry extends R {
        constructor(e) {
          super(), this.eligible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ry().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ry().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ry().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ry, e, t);
        }
        static $() {
          return ["GetYearlyUpgradeEligibilityResponse|1 eligible 8"];
        }
      }
      class My extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new My().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new My().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new My().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(My, e, t);
        }
        static $() {
          return ["UpgradeToYearlyRequest|1 team_id 5"];
        }
      }
      class Jy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Jy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Jy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Jy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Jy, e, t);
        }
        static $() {
          return ["UpgradeToYearlyResponse"];
        }
      }
      class Oy extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Oy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Oy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Oy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Oy, e, t);
        }
        static $() {
          return ["GetEnterpriseCTAEligibilityRequest|1 team_id 5"];
        }
      }
      class By extends R {
        constructor(e) {
          super(), this.eligible = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new By().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new By().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new By().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(By, e, t);
        }
        static $() {
          return ["GetEnterpriseCTAEligibilityResponse|1 eligible 8"];
        }
      }
      class Dy extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Dy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Dy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Dy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Dy, e, t);
        }
        static $() {
          return ["GetUsageBasedPremiumRequestsRequest|1 team_id 5"];
        }
      }
      class qy extends R {
        constructor(e) {
          super(), this.usageBasedPremiumRequests = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new qy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new qy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new qy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(qy, e, t);
        }
        static $() {
          return ["GetUsageBasedPremiumRequestsResponse|1 usage_based_premium_requests 8"];
        }
      }
      class Ny extends R {
        constructor(e) {
          super(), this.teamId = 0, this.usageBasedPremiumRequests = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ny().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ny().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ny().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ny, e, t);
        }
        static $() {
          return ["SetUsageBasedPremiumRequestsRequest|1 team_id 5|2 usage_based_premium_requests 8"];
        }
      }
      class Fy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Fy, e, t);
        }
        static $() {
          return ["SetUsageBasedPremiumRequestsResponse"];
        }
      }
      class Uy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Uy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Uy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Uy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Uy, e, t);
        }
        static $() {
          return ["GetReferralsRequest"];
        }
      }
      class Ly extends R {
        constructor(e) {
          super(), this.numReferrals = 0, this.referralCode = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ly().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ly().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ly().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ly, e, t);
        }
        static $() {
          return ["GetReferralsResponse|1 num_referrals 5|2 referral_code 9"];
        }
      }
      class $y extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new $y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new $y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new $y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals($y, e, t);
        }
        static $() {
          return ["GetReferralCodesRequest"];
        }
      }
      class jy extends R {
        constructor(e) {
          super(), this.referralCodes = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jy, e, t);
        }
        static $() {
          return ["GetReferralCodesResponse|1 referral_codes #0*", rw];
        }
      }
      class Gy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Gy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Gy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Gy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Gy, e, t);
        }
        static $() {
          return ["CreateP2PReferralLinkRequest"];
        }
      }
      class zy extends R {
        constructor(e) {
          super(), this.code = "", this.urlPath = "", this.title = "", this.description = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zy, e, t);
        }
        static $() {
          return ["CreateP2PReferralLinkResponse|1 code 9|2 url_path 9|3 title 9|4 description 9"];
        }
      }
      class Wy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Wy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Wy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Wy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Wy, e, t);
        }
        static $() {
          return ["GetP2PReferralStatusRequest"];
        }
      }
      class Hy extends R {
        constructor(e) {
          super(), this.isEligible = !1, this.successfulReferrals = 0, this.pendingReferrals = 0, this.remainingCap = 0, this.totalCreditCentsEarned = n.protoInt64.zero, this.cycleCreditCentsEarned = n.protoInt64.zero, this.title = "", this.description = "", this.invitedReferrals = 0, this.invitedRewardEarned = 0, this.invitedSignedUp = 0, this.invitedNotEligible = 0, this.invitedClawedBack = 0, this.capWindowLabel = "", this.referrerCreditCents = 0, this.refereeCreditCents = 0, this.currency = "", this.referrerMode = "", this.refereeMode = "", this.remainingRedemptionCap = 0, this.rewardedReferrals = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Hy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Hy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Hy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Hy, e, t);
        }
        static $() {
          return ["GetP2PReferralStatusResponse|1 is_eligible 8|2 code 9?|3 url_path 9?|4 successful_referrals 5|5 pending_referrals 5|6 remaining_cap 5|7 total_credit_cents_earned 3|22 cycle_credit_cents_earned 3|8 title 9|9 description 9|10 cycle_start_ms 3?|11 invited_referrals 5|12 invited_reward_earned 5|13 invited_signed_up 5|14 invited_not_eligible 5|15 invited_clawed_back 5|16 cap_window_label 9|17 referrer_credit_cents 5|18 referee_credit_cents 5|19 currency 9|20 referrer_mode 9|21 referee_mode 9|23 remaining_redemption_cap 5|24 rewarded_referrals 5"];
        }
      }
      class Ky extends R {
        constructor(e) {
          super(), this.emails = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ky().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ky().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ky().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Ky, e, t);
        }
        static $() {
          return ["SendP2PReferralInvitesRequest|1 emails 9*"];
        }
      }
      class Vy extends R {
        constructor(e) {
          super(), this.sentEmails = [], this.failures = [], this.code = "", this.urlPath = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Vy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Vy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Vy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Vy, e, t);
        }
        static $() {
          return ["SendP2PReferralInvitesResponse|1 sent_emails 9*|2 failures #0*|3 code 9|4 url_path 9", Yy];
        }
      }
      class Yy extends R {
        constructor(e) {
          super(), this.email = "", this.reason = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Yy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Yy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Yy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Yy, e, t);
        }
        static $() {
          return ["SendP2PReferralInvitesFailure|1 email 9|2 reason 9"];
        }
      }
      class Qy extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Qy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Qy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Qy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Qy, e, t);
        }
        static $() {
          return ["GetP2PReferralHistoryRequest"];
        }
      }
      class Xy extends R {
        constructor(e) {
          super(), this.entries = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Xy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Xy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Xy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Xy, e, t);
        }
        static $() {
          return ["GetP2PReferralHistoryResponse|1 entries #0*", Zy];
        }
      }
      class Zy extends R {
        constructor(e) {
          super(), this.refereeLabel = "", this.displayStatus = "", this.creditCentsEarned = n.protoInt64.zero, this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Zy().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Zy().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Zy().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(Zy, e, t);
        }
        static $() {
          return ["P2PReferralHistoryEntry|1 referee_label 9|2 display_status 9|3 credit_cents_earned 3|4 created_at_ms 3"];
        }
      }
      class ew extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ew().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ew().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ew().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ew, e, t);
        }
        static $() {
          return ["CheckReferralAllowlistRequest"];
        }
      }
      class tw extends R {
        constructor(e) {
          super(), this.isInAllowlist = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new tw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new tw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new tw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(tw, e, t);
        }
        static $() {
          return ["CheckReferralAllowlistResponse|1 is_in_allowlist 8"];
        }
      }
      class rw extends R {
        constructor(e) {
          super(), this.code = "", this.createdAtMs = n.protoInt64.zero, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new rw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new rw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new rw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(rw, e, t);
        }
        static $() {
          return ["ReferralCodeEntry|1 code 9|2 created_at_ms 3|3 redeemed_at_ms 3?|4 redeemer_name 9?"];
        }
      }
      class nw extends R {
        constructor(e) {
          super(), this.referralCode = "", this.authId = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(nw, e, t);
        }
        static $() {
          return ["CheckReferralCodeRequest|1 referral_code 9|2 auth_id 9"];
        }
      }
      class sw extends R {
        constructor(e) {
          super(), this.isValid = !1, this.userIsEligible = !1, this.maxRedemptions = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new sw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new sw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new sw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(sw, e, t);
        }
        static $() {
          return ["CheckReferralCodeResponse|1 is_valid 8|2 user_is_eligible 8|3 max_redemptions 8|4 metadata #0?", ow];
        }
      }
      class ow extends R {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ow().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ow().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ow().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(ow, e, t);
        }
        static $() {
          return ["Metadata|1 title 9?|2 description 9?|3 discount_type 9?"];
        }
      }
      class iw extends R {
        constructor(e) {
          super(), this.teamId = 0, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new iw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new iw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new iw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(iw, e, t);
        }
        static $() {
          return ["GetTeamReposRequest|1 team_id 5"];
        }
      }
      class aw extends R {
        constructor(e) {
          super(), this.repos = [], this.teamRepoType = "", this.allowedRepos = [], this.disableLocalExecAllowlistEnforcement = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new aw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new aw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new aw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(aw, e, t);
        }
        static $() {
          return ["GetTeamReposResponse|1 repos #0*|2 team_repo_type 9|3 allowed_repos #0*|4 disable_local_exec_allowlist_enforcement 8", cw];
        }
      }
      class cw extends R {
        constructor(e) {
          super(), this.id = 0, this.url = "", this.patterns = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new cw().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new cw().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new cw().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(cw, e, t);
        }
        static $() {
          return ["GetTeamReposResponse.Repo|1 id 5|2 url 9|3 patterns #0*", lw];
        }
      }