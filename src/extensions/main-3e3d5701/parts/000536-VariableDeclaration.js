var n = r(13342),
        s = r(34175),
        o = r(5289),
        i = r(8592);
      class a extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class c extends a {
        constructor(e) {
          super(), this.clientId = "", this.redirectUris = [], n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new c().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new c().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new c().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(c, e, t);
        }
        static $() {
          return ["McpOAuthStoredData|1 refresh_token 9?|2 client_id 9|3 client_secret 9?|4 redirect_uris 9*|5 access_token 9?"];
        }
      }
      var l = r(18846),
        u = r(11197),
        d = r(5576),
        p = r(67918);
      const m = "aiserver.v1.";
      class h extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return m;
        }
      }
      var f = (0, i.QT)(n.proto3, m, "GrokBotAccessRole", [[0, "UNSPECIFIED"], [1, "USER"], [2, "MANAGER"]], 1);
      class g extends h {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new g().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new g().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new g().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(g, e, t);
        }
        static $() {
          return ["GrokBotAccessTeamPrincipal"];
        }
      }
      class y extends h {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(y, e, t);
        }
        static $() {
          return ["GrokBotAccessOrganizationPrincipal"];
        }
      }
      class w extends h {
        constructor(e) {
          super(), this.principal = {
            case: void 0
          }, this.role = f.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new w().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new w().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new w().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(w, e, t);
        }
        static $() {
          return ["GrokBotAccessPrincipal|1 team #0 principal|2 user_id 5 principal|3 group_id 3 principal|5 other_team_id 5 principal|6 organization #1 principal|4 role #2", g, y, f];
        }
      }
      class v extends h {
        constructor(e) {
          super(), this.principals = [], this.teamRowOn = !1, this.availableRoles = [], this.expectedStateToken = "", this.groupsEnabled = !1, this.teamRowOffAllowed = !1, this.crossTeamSharingEnabled = !1, this.callerMayEditCrossTeamRows = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new v().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new v().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new v().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(v, e, t);
        }
        static $() {
          return ["GrokBotAgentAccessState|1 principals #0*|2 team_row_on 8|3 available_roles #1*|4 expected_state_token 9|5 groups_enabled 8|6 team_row_off_allowed 8|7 cross_team_sharing_enabled 8|8 caller_may_edit_cross_team_rows 8", w, f];
        }
      }
      class _ extends h {
        constructor(e) {
          super(), this.principals = [], this.expectedStateToken = "", this.listsCrossTierPrincipals = !1, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(_, e, t);
        }
        static $() {
          return ["GrokBotAgentAccessUpdate|1 principals #0*|2 expected_state_token 9|3 lists_cross_tier_principals 8", w];
        }
      }
      class b extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class S extends b {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new S().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new S().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new S().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(S, e, t);
        }
        static $() {
          return ["RemoteControlV2AdminSettings|1 enabled 8?|2 automatic_registration_enabled 8?"];
        }
      }
      class k extends b {
        constructor(e) {
          super(), n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new k().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new k().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new k().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(k, e, t);
        }
        static $() {
          return ["RemoteControlV2Policy|1 enabled 8?|2 automatic_registration_enabled 8?|3 available 8?|4 automatic_registration_released 8?|5 remote_control_denying_org_name 9?|6 automatic_registration_denying_org_name 9?"];
        }
      }
      var x = r(86209);
      const E = "aiserver.v1.";
      i.HL;
      var I = (0, i.QT)(n.proto3, E, "FullSelfDrivingMode", [[0, "UNSPECIFIED"], [1, "SUGGEST"], [2, "APPLY"]], 1);
      n.proto3, n.proto3;
      var T = r(50464),
        C = r(69584);
      var P = (0, i.QT)(n.proto3, "aiserver.v1.", "UnifyWaitlistStatus", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "ON_WAITLIST"], [3, "HAS_ACCESS"]], 1);
      const A = "aiserver.v1.";
      class R extends i.HL {
        static get runtime() {
          return (0, i.kU)(this, "runtime", n.proto3);
        }
        static $p() {
          return A;
        }
      }
      var M = (0, i.QT)(n.proto3, A, "ScmConnectIntentSource", [[0, "UNSPECIFIED"], [1, "PORTAL"], [2, "GLASS_CLOUD_AGENT"], [3, "GLASS_DIFF"], [4, "GLASS_AUTOMATIONS"]], 1),
        J = (0, i.QT)(n.proto3, A, "GitlabReposSyncStatus", [[0, "UNSPECIFIED"], [1, "NOT_FOUND"], [2, "RUNNING"], [3, "COMPLETED"], [4, "FAILED"]], 1),
        O = (0, i.QT)(n.proto3, A, "AccountSectionStatus", [[0, "UNSPECIFIED"], [1, "OK"], [2, "NOT_LINKED"], [3, "UNAVAILABLE"]], 1),
        B = (0, i.QT)(n.proto3, A, "AccountHandoffTarget", [[0, "UNSPECIFIED"], [1, "EMAIL"], [2, "PASSWORD"], [3, "TWO_STEP"], [4, "SIGN_IN_METHODS"]], 1),
        D = (0, i.QT)(n.proto3, A, "CollapseCandidateMatchReason", [[0, "UNSPECIFIED"], [1, "SESSION"], [2, "PREVIOUSLY_LINKED"], [3, "MATCHING_EMAIL"], [4, "SAME_WORKOS_ID"], [5, "OWNERSHIP_PROVEN"]], 1),
        q = (0, i.QT)(n.proto3, A, "CollapseCandidateMergeability", [[0, "UNSPECIFIED"], [1, "ELIGIBLE"], [2, "BLOCKED"]], 1),
        N = (0, i.QT)(n.proto3, A, "CollapseCandidateBlockReason", [[0, "UNSPECIFIED"], [1, "ACTIVE_TEAM"], [2, "SSO_SCIM"], [3, "ENTERPRISE"], [4, "IDENTITY_JOIN_CONFLICT"], [5, "TOMBSTONED"], [6, "DOMAIN_CAPTURE"], [7, "ACTIVE_ORGANIZATION"], [8, "UNPROVEN_EMAIL_MATCH"], [9, "UNIFY_BLOCKLISTED"], [10, "REQUEST_BASED_PRICING"], [11, "ALIPAY_PAYMENT_METHOD"], [12, "OUTSTANDING_INVOICE"], [13, "STRIPE_CREDIT_BALANCE"], [14, "UNSAFE_SUBSCRIPTION_STATUS"]], 1),
        F = (0, i.QT)(n.proto3, A, "CollapseCandidateSuggestionReason", [[0, "UNSPECIFIED"], [1, "CANONICAL_ACCOUNT_HEURISTIC"]], 1),
        U = (0, i.QT)(n.proto3, A, "UnificationIntentStep", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "AWAITING_PAYMENT"], [3, "COLLAPSING"], [4, "FINALIZING"], [5, "DONE"], [6, "MERGING_IDENTITY_JOINS"], [7, "MERGING_MAPPINGS"], [8, "SETTLING_LEGACY_BILLING"]], 1),
        L = (0, i.QT)(n.proto3, A, "LegacyBillingSettlementStatus", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "PROCESSING"], [3, "PAYMENT_REQUIRED"], [4, "SETTLED"], [5, "BYPASSED"], [6, "EXEMPT"]], 1),
        $ = (0, i.QT)(n.proto3, A, "IndividualUnificationMergeStatus", [[0, "UNSPECIFIED"], [1, "NOT_READY"], [2, "READY"], [3, "MERGED"], [4, "CONFLICT"]], 1),
        j = (0, i.QT)(n.proto3, A, "IndividualUnificationEmailUpdateStatus", [[0, "UNSPECIFIED"], [1, "UPDATED"], [2, "ALREADY_CURRENT"], [3, "SKIPPED_CONFLICT"], [4, "SKIPPED_NO_GROK_EMAIL"], [5, "NOT_UPDATED"], [6, "SKIPPED_SCIM_MANAGED"]], 1),
        G = (0, i.QT)(n.proto3, A, "UnificationIntentXaiSelectionKind", [[0, "UNSPECIFIED"], [1, "CREATED_BY_CURSOR"], [2, "DESELECTABLE"], [3, "LOCKED"]], 1),
        z = (0, i.QT)(n.proto3, A, "UnificationIntentXLinkState", [[0, "UNSPECIFIED"], [1, "ALREADY_LINKED"], [2, "WILL_LINK"], [3, "NEEDS_GROK_CONFIRMATION"], [4, "LINK_PENDING"]], 1),
        W = (0, i.QT)(n.proto3, A, "UnifyAppSheetHost", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CURSOR_IOS"]], 1),
        H = (0, i.QT)(n.proto3, A, "CompleteUnifyGrokOAuthOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "ENTERPRISE_ACCOUNT"], [4, "SHADOW_REPLACEMENT_BLOCKED"]], 1),
        K = (0, i.QT)(n.proto3, A, "CompleteUnifyGrokOAuthShadowReplacementBlockReason", [[0, "UNSPECIFIED"], [1, "OPEN_USER_INTENT"], [2, "OPEN_TEAM_INTENT"], [3, "UNSETTLED_BILLING"], [4, "MANAGED_ACCOUNT"], [5, "COLLAPSE_CONFLICT"], [6, "SHADOW_CHANGED"], [7, "UNAVAILABLE"]], 1),
        V = (0, i.QT)(n.proto3, A, "CompleteUnifyGrokOAuthConflictReason", [[0, "UNSPECIFIED"], [1, "HELD_BY_ANOTHER_UNIFICATION"], [2, "LINKED_TO_ANOTHER_CURSOR_ACCOUNT"]], 1),
        Y = (0, i.QT)(n.proto3, A, "CompleteUnifyXLoginOutcome", [[0, "UNSPECIFIED"], [1, "RECORDED"], [2, "SELECTED_BY_X"], [3, "NO_GROK_ACCOUNT"], [4, "NEEDS_GROK_CONFIRMATION"], [5, "WILL_LINK"], [6, "AUTHKIT_REQUIRED"], [7, "EMAIL_VERIFICATION_REQUIRED"]], 1),
        Q = (0, i.QT)(n.proto3, A, "CollapseSourceProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "SELF"], [3, "NO_ACCOUNT"]], 1),
        X = (0, i.QT)(n.proto3, A, "ProvisionUnifyGrokAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "GROK_ACCOUNT_EXISTS"], [3, "ENTERPRISE_GROK_ACCOUNT"], [4, "EXISTING_ACCOUNT_SELECTED"]], 1),
        Z = (0, i.QT)(n.proto3, A, "UnifyCtaAudience", [[0, "UNSPECIFIED"], [1, "INDIVIDUAL"], [2, "TEAM_ADMIN"]], 1),
        ee = (0, i.QT)(n.proto3, A, "SelectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "SELECTED"], [2, "CONFLICT"], [3, "INVALID_STATE"], [4, "BLOCKED"]], 1),
        te = (0, i.QT)(n.proto3, A, "DeselectXaiUnificationCursorAccountOutcome", [[0, "UNSPECIFIED"], [1, "DESELECTED"], [2, "UNCHANGED"], [3, "LOCKED"], [4, "INVALID_STATE"]], 1),
        re = (0, i.QT)(n.proto3, A, "XaiUnificationCursorAccountProofOutcome", [[0, "UNSPECIFIED"], [1, "OWNERSHIP_PROVEN"], [2, "NO_ACCOUNT"], [3, "CANCELLED"], [4, "CALLBACK_READY"]], 1),
        ne = (0, i.QT)(n.proto3, A, "XaiCursorAccountLinkOutcome", [[0, "UNSPECIFIED"], [1, "CALLBACK_READY"], [2, "LINKED"], [3, "NO_ACCOUNT"], [4, "CANCELLED"], [5, "CONFLICT"], [6, "REFUSED"], [7, "CONSENT_REQUIRED"], [8, "INDIVIDUAL_ACCOUNT"]], 1),
        se = (0, i.QT)(n.proto3, A, "UserOrganizationRole", [[0, "UNSPECIFIED"], [1, "ADMIN"], [2, "MEMBER"], [4, "BILLING_ADMIN"]], 1),
        oe = (0, i.QT)(n.proto3, A, "OrganizationTeamSettingsCopyCategory", [[0, "UNSPECIFIED"], [1, "MODELS"], [2, "SECURITY"], [3, "RULES_AND_COMMANDS"], [4, "HOOKS"], [5, "MCP_AND_PLUGIN_POLICY"], [6, "SPENDING_LIMITS"], [7, "TEAM_ACCESS_DEFAULTS"], [8, "GROK_BOT"]], 1),
        ie = (0, i.QT)(n.proto3, A, "OrganizationTeamSettingsCopyOutcome", [[0, "UNSPECIFIED"], [1, "COPIED"], [2, "EMPTY"], [3, "SKIPPED_BY_POLICY"], [4, "BLOCKED"]], 1),
        ae = (0, i.QT)(n.proto3, A, "CreateOrganizationTeamIdentityProviderMode", [[0, "UNSPECIFIED"], [1, "USE_ORGANIZATION"], [2, "CREATE_NEW"]], 1),
        ce = (0, i.QT)(n.proto3, A, "EnterpriseGrokMigrationStatus", [[0, "UNSPECIFIED"], [1, "QUEUED"], [2, "CHECKING"], [3, "INELIGIBLE"], [4, "RUNNING"], [5, "RETRYING"], [6, "SUCCEEDED"], [7, "FAILED"]], 1),
        le = (0, i.QT)(n.proto3, A, "EnterpriseGrokMigrationEligibilityStatus", [[0, "UNSPECIFIED"], [1, "CHECKING"], [2, "ELIGIBLE"], [3, "INELIGIBLE"], [4, "UNAVAILABLE"]], 1),
        ue = (0, i.QT)(n.proto3, A, "AnthropicCyberVerificationStatus", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "PENDING"], [3, "REJECTED"]], 1),
        de = (0, i.QT)(n.proto3, A, "AnthropicEfsStatus", [[0, "UNSPECIFIED"], [1, "REQUESTED"], [2, "APPROVED"], [3, "REJECTED"]], 1),
        pe = (0, i.QT)(n.proto3, A, "GroupVisibility", [[0, "UNSPECIFIED"], [1, "TEAM_ADMIN"], [2, "TEAM"]], 1),
        me = (0, i.QT)(n.proto3, A, "McpAllowlistImportList", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DENIED"]], 1),
        he = (0, i.QT)(n.proto3, A, "McpAllowlistImportRowStatus", [[0, "UNSPECIFIED"], [1, "NEW"], [2, "UNCHANGED"], [3, "CONFLICT"]], 1),
        fe = (0, i.QT)(n.proto3, A, "AnthropicEfsReviewDecision", [[0, "UNSPECIFIED"], [1, "APPROVE"], [2, "REJECT"], [3, "REVOKE"]], 1),
        ge = (0, i.QT)(n.proto3, A, "GrokBotGroupTriState", [[0, "UNSPECIFIED"], [1, "INHERIT"], [2, "ON"], [3, "OFF"]], 1),
        ye = (0, i.QT)(n.proto3, A, "BackgroundComposerSecretLevel", [[0, "UNSPECIFIED"], [1, "ENVIRONMENT_VARIABLE"], [2, "INJECTED_SECRET"], [3, "BUILD_SECRET"]], 1),
        we = (0, i.QT)(n.proto3, A, "BackgroundComposerSecretSurface", [[0, "UNSPECIFIED"], [1, "CLOUD_AGENT"], [2, "GROK_BOT"]], 1),
        ve = (0, i.QT)(n.proto3, A, "TeamMcpPlacementDefault", [[0, "UNSPECIFIED"], [1, "UNSET"], [2, "CLIENT"]], 1),
        _e = (0, i.QT)(n.proto3, A, "McpServedBy", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
        be = (0, i.QT)(n.proto3, A, "McpOAuthRefreshLockExecutorKind", [[0, "UNSPECIFIED"], [1, "LOCAL_IDE"], [2, "REMOTE_EXTENSION_HOST"]], 1),
        Se = (0, i.QT)(n.proto3, A, "McpOAuthRefreshLockBeginOutcome", [[0, "UNSPECIFIED"], [1, "SKIPPED"], [2, "WOULD_ACQUIRE"], [3, "WOULD_WAIT"], [4, "REDIS_ERROR"]], 1),
        ke = (0, i.QT)(n.proto3, A, "McpOAuthRefreshLockReleaseReason", [[0, "UNSPECIFIED"], [1, "COMPLETE"], [2, "ERROR"], [3, "ABANDONED"]], 1),
        xe = (0, i.QT)(n.proto3, A, "McpConnectorAuthState", [[0, "UNSPECIFIED"], [1, "SIGNED_IN"], [2, "SIGNED_OUT"], [3, "UNAVAILABLE"]], 1),
        Ee = (0, i.QT)(n.proto3, A, "CycleType", [[0, "UNSPECIFIED"], [1, "MONTH"], [2, "START_TIME"]], 1),
        Ie = (0, i.QT)(n.proto3, A, "SpendLimitPolicyScope", [[0, "UNSPECIFIED"], [1, "TEAM_TOTAL"], [2, "TEAM_MEMBER_DEFAULT"], [3, "GROUP_MEMBER_DEFAULT"]], 1),
        Te = (0, i.QT)(n.proto3, A, "SpendLimitPolicyType", [[0, "UNSPECIFIED"], [1, "NONE"], [2, "HARD"], [3, "SOFT"]], 1),
        Ce = (0, i.QT)(n.proto3, A, "TeamRole", [[0, "UNSPECIFIED"], [1, "OWNER"], [2, "MEMBER"], [3, "FREE_OWNER"], [4, "REMOVED"]], 1),
        Pe = (0, i.QT)(n.proto3, A, "TeamMemberBillingTier", [[0, "UNSPECIFIED"], [1, "TIER_1000"], [2, "TIER_2000"]], 1),
        Ae = (0, i.QT)(n.proto3, A, "MergedTeamSeatTier", [[0, "UNSPECIFIED"], [1, "FREE"], [2, "PLUS"], [3, "SUPER"], [4, "ULTRA"], [5, "PREMIUM"]], 1),
        Re = (0, i.QT)(n.proto3, A, "PrivateInferenceEnablement", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
        Me = (0, i.QT)(n.proto3, A, "PrepaidBillingMode", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "PREPAID"]], 1),
        Je = (0, i.QT)(n.proto3, A, "XaiCommerceBearerPurpose", [[0, "UNSPECIFIED"], [1, "BROWSER_COMMERCE"], [2, "PREPAID_TOP_UP"]], 1),
        Oe = (0, i.QT)(n.proto3, A, "XaiCommerceBearerTokenSource", [[0, "UNSPECIFIED"], [1, "PARTNER_JWT"], [2, "DEV_OVERRIDE"]], 1),
        Be = (0, i.QT)(n.proto3, A, "XaiCommerceBearerRefusalReason", [[0, "UNSPECIFIED"], [1, "UNAVAILABLE"], [2, "INTERACTIVE_ONLY"], [3, "NOT_CONFIGURED"], [4, "NOT_LINKED"], [5, "RATE_LIMITED"]], 1),
        De = (0, i.QT)(n.proto3, A, "SlackConnectSource", [[0, "UNSPECIFIED"], [1, "LEGACY_UNKNOWN"], [2, "GLASS_CHECKLIST"], [3, "GLASS_SETTINGS"], [4, "GLASS_AUTOMATIONS"], [5, "IDE_SETTINGS"], [6, "IDE_IN_APP_AD"], [7, "DASHBOARD_INTEGRATIONS"], [8, "DASHBOARD_OVERVIEW"], [9, "DASHBOARD_SETUP_PROGRESS"], [10, "DASHBOARD_CHECKLIST"], [11, "DASHBOARD_AUTOMATIONS"], [12, "DASHBOARD_SLACK_SETTINGS"], [13, "DASHBOARD_SAND_SETUP"], [14, "CLOUD_ENVIRONMENT_ONBOARDING"], [15, "MANAGED_AGENTS"], [16, "REVIEW_SETTINGS"], [17, "SAND_LISTENER"], [18, "EMAIL"], [19, "PUBLIC_INSTALL"], [20, "PUBLIC_INSTALL_USER_SCOPES"], [21, "SLACK_AUTH_PROMPT"], [22, "SLACK_LINK_UNFURL"]], 1),
        qe = (0, i.QT)(n.proto3, A, "SlackConnectSite", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
        Ne = (0, i.QT)(n.proto3, A, "ContactImportProvider", [[0, "UNSPECIFIED"], [1, "SLACK"], [2, "GOOGLE"]], 1),
        Fe = (0, i.QT)(n.proto3, A, "ContactImportSyncRunStatus", [[0, "UNSPECIFIED"], [1, "IN_PROGRESS"], [2, "ACTIVE"], [3, "SUPERSEDED"], [4, "FAILED"]], 1),
        Ue = (0, i.QT)(n.proto3, A, "GrokAdminOutcome", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "TEAM_NOT_MERGED"], [3, "ACCOUNT_NOT_LINKED"], [4, "NOT_ADMIN"], [5, "BLOCKED_BY_SECURITY"], [6, "NOT_AVAILABLE"], [7, "UNAVAILABLE"]], 1),
        Le = (0, i.QT)(n.proto3, A, "GrokAdminFeatureControlField", [[0, "UNSPECIFIED"], [1, "ENABLE_FILE_UPLOADS"], [2, "ENABLE_IMAGE_UPLOADS"], [3, "ENABLE_WEB_SEARCH"], [4, "ENABLE_X_SEARCH"], [5, "ENABLE_VOICE_MODE"], [6, "ENABLE_IMAGINE"], [7, "ENABLE_IMAGINE_CHAT"], [8, "ENABLE_GROK_CHAT"], [9, "ENABLE_DICTATION"], [10, "ENABLE_BOTS"]], 1),
        $e = (0, i.QT)(n.proto3, A, "GrokUserDataControlsStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [3, "NOT_LINKED"], [4, "REFUSED"], [5, "NO_ACCESS"], [6, "CURSOR_ONLY_ENTERPRISE"]], 1),
        je = (0, i.QT)(n.proto3, A, "GrokAdminConversationSharingScope", [[0, "UNSPECIFIED"], [1, "PUBLIC"], [2, "ORGANIZATION"], [3, "TEAM"], [4, "PRIVATE"]], 1),
        Ge = (0, i.QT)(n.proto3, A, "GrokAdminProjectSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1),
        ze = (0, i.QT)(n.proto3, A, "GrokAdminSkillSharingScope", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"], [3, "PRIVATE"]], 1),
        We = (0, i.QT)(n.proto3, A, "GrokAdminOrganizationRetentionUpdate", [[0, "UNSPECIFIED"], [1, "SET_DAYS"], [2, "KEEP_FOREVER"], [3, "CLEAR"]], 1),
        He = (0, i.QT)(n.proto3, A, "ServiceTokenOwnerType", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM"], [3, "ORGANIZATION"]], 1),
        Ke = (0, i.QT)(n.proto3, A, "ProtectedGitProvider", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GITLAB"], [3, "GITHUB_ENTERPRISE"], [4, "GITLAB_SELF_HOSTED"], [5, "ORIGIN"], [6, "BITBUCKET"]], 1),
        Ve = (0, i.QT)(n.proto3, A, "FirstPartyPluginMode", [[0, "UNSPECIFIED"], [1, "ENABLE_ALL"], [2, "ALLOWLIST"]], 1),
        Ye = (0, i.QT)(n.proto3, A, "AutoCreatePrMode", [[0, "UNSPECIFIED"], [1, "ALWAYS"], [2, "SINGLE"], [3, "NEVER"]], 1),
        Qe = (0, i.QT)(n.proto3, A, "PrReviewOpenDestinationMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "GRAPHITE"], [3, "REVIEW_CURSOR"]], 1),
        Xe = (0, i.QT)(n.proto3, A, "PrReviewOpenSurfaceMode", [[0, "UNSPECIFIED"], [1, "IN_APP"], [2, "EXTERNAL_BROWSER"]], 1),
        Ze = (0, i.QT)(n.proto3, A, "GithubArtifactPostingMode", [[0, "UNSPECIFIED"], [1, "POST_ARTIFACT"], [2, "LINK_ONLY"]], 1),
        et = (0, i.QT)(n.proto3, A, "PublicArtifactSharingMode", [[0, "UNSPECIFIED"], [1, "ALLOWED"], [2, "DISABLED"]], 1),
        tt = (0, i.QT)(n.proto3, A, "CloudAgentEgressProtectionMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"], [4, "PARENT_PLUS_NETWORK_SETTINGS"]], 1),
        rt = (0, i.QT)(n.proto3, A, "TeamFollowupEnabledMode", [[0, "UNSPECIFIED"], [1, "DISABLED"], [2, "SERVICE_ACCOUNTS_ONLY"], [3, "ALL"]], 1),
        nt = (0, i.QT)(n.proto3, A, "PreferredRepoSourceMode", [[0, "UNSPECIFIED"], [1, "GITHUB"], [2, "ORIGIN"]], 1),
        st = (0, i.QT)(n.proto3, A, "AutomationDefaultVisibility", [[0, "UNSPECIFIED"], [1, "VISIBLE"], [2, "EDITABLE"], [3, "PRIVATE"]], 1),
        ot = (0, i.QT)(n.proto3, A, "SandboxingMode", [[0, "UNSPECIFIED"], [1, "ENABLED"], [2, "DISABLED"]], 1),
        it = (0, i.QT)(n.proto3, A, "NetworkingMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1),
        at = (0, i.QT)(n.proto3, A, "GitMode", [[0, "UNSPECIFIED"], [1, "USER_CONTROLLED"], [2, "ALWAYS_DISABLED"]], 1),
        ct = (0, i.QT)(n.proto3, A, "SandboxReadBoundaryMode", [[0, "UNSPECIFIED"], [1, "SYSTEM"], [2, "WORKSPACE"], [4, "NONE"]], 1),
        lt = (0, i.QT)(n.proto3, A, "LocalToolPermissionCeiling", [[0, "UNSPECIFIED"], [1, "NEVER"], [2, "ASK"], [3, "ALWAYS"]], 1),
        ut = (0, i.QT)(n.proto3, A, "SandEgressMode", [[0, "UNSPECIFIED"], [1, "ALLOW_ALL"], [2, "DEFAULT_WITH_NETWORK_SETTINGS"], [3, "NETWORK_SETTINGS_ONLY"]], 1),
        dt = (0, i.QT)(n.proto3, A, "LlmGatewayAuthMode", [[0, "UNSPECIFIED"], [1, "JWT_ACCESS"], [2, "CUSTOMER_MANAGED"]], 1),
        pt = (0, i.QT)(n.proto3, A, "LlmGatewayRoutingMode", [[0, "UNSPECIFIED"], [1, "LEGACY"], [2, "MODEL_LIST"], [3, "CUSTOM"]], 1),
        mt = (0, i.QT)(n.proto3, A, "LlmGatewayCredentialSourceStrategy", [[0, "UNSPECIFIED"], [1, "TEAM_CREDENTIAL_ALL_SURFACES"], [2, "CLIENT_LOCAL_TEAM_CLOUD"]], 1),
        ht = (0, i.QT)(n.proto3, A, "LlmGatewayDiscoveryScope", [[0, "UNSPECIFIED"], [1, "ALL_MODELS"], [2, "CATALOG_PLUS_UNPUBLISHED"]], 1),
        ft = (0, i.QT)(n.proto3, A, "SandGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1),
        gt = (0, i.QT)(n.proto3, A, "CloudAgentGroupAccessMode", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "LIMITED"]], 1),
        yt = (0, i.QT)(n.proto3, A, "SandSetupChecklistItemState", [[0, "UNSPECIFIED"], [1, "CHECKED"], [2, "SKIPPED"], [3, "CLEARED"]], 1),
        wt = (0, i.QT)(n.proto3, A, "SandOnboardingCompletionSource", [[0, "UNSPECIFIED"], [1, "DASHBOARD_SETTINGS"], [2, "PORTAL_ONBOARDING"]], 1),
        vt = (0, i.QT)(n.proto3, A, "TrialType", [[0, "UNSPECIFIED"], [1, "REQUEST"], [2, "TOKEN"]], 1),
        _t = (0, i.QT)(n.proto3, A, "FreeTrialCodePurpose", [[0, "UNSPECIFIED"], [1, "FREE_TRIAL"], [2, "ORG_INVITE"]], 1),
        bt = (0, i.QT)(n.proto3, A, "CreditGrantOwnership", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "ORGANIZATION"]], 1),
        St = (0, i.QT)(n.proto3, A, "SandBillingBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
        kt = (0, i.QT)(n.proto3, A, "UserAccessRequestKind", [[0, "UNSPECIFIED"], [1, "SAND_TEAM_ACCESS"]], 1),
        xt = (0, i.QT)(n.proto3, A, "IapVerificationProvenance", [[0, "UNSPECIFIED"], [1, "PURCHASE_RETURN"], [2, "PURCHASE_LISTENER"], [3, "COLD_START"], [4, "FOREGROUND"], [5, "MANUAL_RESTORE"], [6, "AUTH_CHANGE"]], 1),
        Et = (0, i.QT)(n.proto3, A, "RestoreCommerceStorePurchaseOutcome", [[0, "UNSPECIFIED"], [1, "BOUND"], [2, "REFUSED"], [3, "UNAVAILABLE"]], 1),
        It = (0, i.QT)(n.proto3, A, "GooglePlayInventoryClientState", [[0, "UNSPECIFIED"], [1, "ACTIVE"], [2, "SUSPENDED"], [3, "PENDING"]], 1),
        Tt = (0, i.QT)(n.proto3, A, "GooglePlayInventoryTrigger", [[0, "UNSPECIFIED"], [1, "COLD_START"], [2, "FOREGROUND"], [3, "MANUAL_RESTORE"]], 1),
        Ct = (0, i.QT)(n.proto3, A, "LimitHitStage", [[0, "UNSPECIFIED"], [1, "AUTO_SWITCH"], [2, "SLOW_POOL"], [3, "HARD_BLOCK"], [4, "WEEKLY_LIMIT"]], 1),
        Pt = (0, i.QT)(n.proto3, A, "SeatUpgradePoolDriver", [[0, "UNSPECIFIED"], [1, "FIRST_PARTY"], [2, "THIRD_PARTY"], [3, "BOTH"]], 1),
        At = (0, i.QT)(n.proto3, A, "MergedTeamSeatChangeRefusalReason", [[0, "UNSPECIFIED"], [1, "NOT_MERGED_RAIL"], [2, "MEMBER_NOT_FOUND"], [3, "MEMBER_NOT_MERGED"], [4, "UNCHANGED"], [5, "NOT_CONFIGURED"], [6, "FREE_NOT_OFFERED"]], 1),
        Rt = (0, i.QT)(n.proto3, A, "MergedTeamSeatChangeOutcome", [[0, "UNSPECIFIED"], [1, "CHANGED"], [2, "SCHEDULED"], [3, "DOWNGRADE_WITHDRAWN"], [4, "MANAGE_ON_GROK"], [5, "TRY_AGAIN"], [6, "PAYMENT_FAILED"], [7, "PLAN_CANCELLING"], [8, "CHARGE_IN_FLIGHT"], [9, "REQUIRES_ACTION"], [10, "ADD_PAYMENT_METHOD"]], 1),
        Mt = (0, i.QT)(n.proto3, A, "XaiTeamPlanChangeOutcome", [[0, "UNSPECIFIED"], [1, "DONE"], [2, "PLAN_CANCELLING"], [3, "MANAGE_ON_GROK"], [4, "TRY_AGAIN"], [5, "REQUIRES_ACTION"], [6, "PAYMENT_FAILED"], [7, "CHARGE_IN_FLIGHT"], [8, "CHECK_GONE"], [9, "ADD_PAYMENT_METHOD"]], 1),
        Jt = (0, i.QT)(n.proto3, A, "AllowlistConfig", [[0, "UNSPECIFIED"], [1, "ALLOWLIST"], [2, "BLOCKLIST"]], 1),
        Ot = (0, i.QT)(n.proto3, A, "BugbotAutofixMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "MANUAL"], [3, "AUTO_PR"], [4, "AUTO_MERGE"]], 1),
        Bt = (0, i.QT)(n.proto3, A, "BugbotBackfillStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "COMPLETED"], [3, "FAILED"]], 1),
        Dt = (0, i.QT)(n.proto3, A, "BugbotUsageTier", [[0, "UNSPECIFIED"], [1, "FREE_TIER"], [2, "TRIAL"], [3, "PAID"]], 1),
        qt = (0, i.QT)(n.proto3, A, "BugbotBillingMode", [[0, "UNSPECIFIED"], [1, "SEAT"], [2, "TOKEN"]], 1),
        Nt = (0, i.QT)(n.proto3, A, "TeamPendingInvitePurchaseState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "RETRY_NEEDED"], [3, "WAITING_ON_GROK"]], 1),
        Ft = (0, i.QT)(n.proto3, A, "UnifiedInvoiceKind", [[0, "UNSPECIFIED"], [1, "SUBSCRIPTION"], [2, "TOP_UP"]], 1),
        Ut = (0, i.QT)(n.proto3, A, "UnifiedInvoiceStatus", [[0, "UNSPECIFIED"], [1, "PAID"], [2, "PENDING"], [3, "FAILED"]], 1),
        Lt = (0, i.QT)(n.proto3, A, "UnifiedInvoiceSource", [[0, "UNSPECIFIED"], [1, "COMMERCE_PLATFORM"], [2, "MC_BILLING"], [3, "STRIPE"]], 1),
        $t = (0, i.QT)(n.proto3, A, "LinearActor", [[0, "UNSPECIFIED"], [1, "APP"], [2, "USER"]], 1),
        jt = (0, i.QT)(n.proto3, A, "XaiCursorTeamMergeCheckoutState", [[0, "UNSPECIFIED"], [1, "NOT_STARTED"], [2, "AWAITING_PAYMENT"], [3, "PAID"], [4, "MERGED"]], 1),
        Gt = (0, i.QT)(n.proto3, A, "XaiCursorTeamMemberRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"]], 1),
        zt = (0, i.QT)(n.proto3, A, "XaiCursorTeamMergeGrokTeamsState", [[0, "UNSPECIFIED"], [1, "NOT_SIGNED_IN"], [2, "AVAILABLE"], [3, "MISSING_SCOPE"], [4, "UNAVAILABLE"]], 1),
        Wt = (0, i.QT)(n.proto3, A, "EnsureXaiCursorTeamForMergeOutcome", [[0, "UNSPECIFIED"], [1, "ENSURED"], [2, "GROK_ACCOUNT_EXISTS"]], 1),
        Ht = (0, i.QT)(n.proto3, A, "XaiCreditTransferOutcome", [[0, "UNSPECIFIED"], [1, "SUCCEEDED"], [2, "NOT_CONFIGURED"], [3, "FAILED"], [4, "NEEDS_RECONCILIATION"], [5, "PENDING"]], 1),
        Kt = (0, i.QT)(n.proto3, A, "LinearRunOption", [[0, "UNSPECIFIED"], [1, "AUTOMATICALLY"], [2, "BASED_ON_CONDITIONS"], [3, "MANUALLY"]], 1),
        Vt = (0, i.QT)(n.proto3, A, "LabelFilterMode", [[0, "UNSPECIFIED"], [1, "AND"], [2, "OR"]], 1),
        Yt = (0, i.QT)(n.proto3, A, "LinearIssuesOrderBy", [[0, "UNSPECIFIED"], [1, "UPDATED_AT"], [2, "CREATED_AT"]], 1),
        Qt = (0, i.QT)(n.proto3, A, "LinearIssueSummariesUnavailableReason", [[0, "UNSPECIFIED"], [1, "NOT_CONNECTED"], [2, "WORKSPACE_MISMATCH"], [3, "BUDGET_RESERVED"], [4, "RATE_LIMITED"]], 1),
        Xt = (0, i.QT)(n.proto3, A, "SlackRoutingRuleTargetType", [[0, "UNSPECIFIED"], [1, "REPOSITORY"], [2, "ENVIRONMENT"]], 1),
        Zt = (0, i.QT)(n.proto3, A, "GroupType", [[0, "UNSPECIFIED"], [1, "BILLING"], [2, "PRODUCT"]], 1),
        er = (0, i.QT)(n.proto3, A, "SpendGroupByCategory", [[0, "UNSPECIFIED"], [1, "MODEL"], [2, "USAGE_TYPE"], [3, "ORIGINATING_FLOW"], [4, "GROK_BOT"], [5, "PRODUCT"]], 1),
        tr = (0, i.QT)(n.proto3, A, "SpendType", [[0, "UNSPECIFIED"], [1, "ON_DEMAND"], [2, "INCLUDED"], [3, "ALL"]], 1),
        rr = (0, i.QT)(n.proto3, A, "GroupMemberChangeType", [[0, "UNSPECIFIED"], [1, "ADD"], [2, "REMOVE"]], 1),
        nr = (0, i.QT)(n.proto3, A, "ScimDirectoryOwnerType", [[0, "UNSPECIFIED"], [1, "ORGANIZATION"], [2, "TEAM"]], 1),
        sr = (0, i.QT)(n.proto3, A, "ScimDirectoryProvider", [[0, "UNSPECIFIED"], [1, "WORKOS"]], 1),
        or = (0, i.QT)(n.proto3, A, "ScimTargetMappingTargetType", [[0, "UNSPECIFIED"], [1, "GROUP"], [2, "TEAM"]], 1),
        ir = (0, i.QT)(n.proto3, A, "ScimTargetMappingSyncState", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "SYNCED"], [3, "ERRORED"]], 1),
        ar = (0, i.QT)(n.proto3, A, "ScimTargetMappingSourceType", [[0, "UNSPECIFIED"], [1, "SCIM_DIRECTORY_GROUP"], [2, "CURSOR_GROUP"]], 1),
        cr = (0, i.QT)(n.proto3, A, "ScimTargetMappingRole", [[0, "UNSPECIFIED"], [1, "MEMBER"], [2, "ADMIN"], [3, "UNPAID_ADMIN"]], 1),
        lr = (0, i.QT)(n.proto3, A, "AdminNotificationRequestType", [[0, "UNSPECIFIED"], [1, "PRIVACY_MODE"], [2, "BUGBOT"], [3, "BUGBOT_ENABLE_REPOS"], [4, "ORIGIN"]], 1),
        ur = (0, i.QT)(n.proto3, A, "TeamCustomerTelemetryDestinationKind", [[0, "UNSPECIFIED"], [1, "OTLP_HTTP"]], 1),
        dr = (0, i.QT)(n.proto3, A, "TeamCustomerTelemetryDestinationTestSignal", [[0, "UNSPECIFIED"], [1, "LOGS"], [2, "METRICS"]], 1),
        pr = (0, i.QT)(n.proto3, A, "TeamCustomerTelemetryDestinationTestOutcome", [[0, "UNSPECIFIED"], [1, "OK"], [2, "VALIDATION_ERROR"], [3, "HTTP_ERROR"], [4, "REDIRECT"], [5, "TIMED_OUT"], [6, "TLS_ERROR"], [7, "NETWORK_ERROR"]], 1),
        mr = (0, i.QT)(n.proto3, A, "TeamCustomerTelemetryDestinationHealthStatus", [[0, "UNSPECIFIED"], [1, "HEALTHY"], [2, "DEGRADED"], [3, "FAILING"], [4, "IDLE"]], 1),
        hr = (0, i.QT)(n.proto3, A, "InferenceHookMode", [[0, "UNSPECIFIED"], [1, "ALLOW"], [2, "BLOCK"], [3, "SHADOW"]], 1),
        fr = (0, i.QT)(n.proto3, A, "InferenceHookSurface", [[0, "UNSPECIFIED"], [1, "GROK_BOT"], [2, "CLOUD_AGENT"], [3, "EDITOR"], [4, "CLI"], [5, "SDK"]], 1),
        gr = (0, i.QT)(n.proto3, A, "InferenceHookEndpointStatus", [[0, "UNSPECIFIED"], [1, "NOT_CONFIGURED"], [2, "NOT_ENFORCING"], [3, "HEALTHY"], [4, "TRIPPED"]], 1),
        yr = (0, i.QT)(n.proto3, A, "BugbotMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "HIGH"], [3, "AUTO"], [5, "LOW"]], 1),
        wr = (0, i.QT)(n.proto3, A, "EventCodeClaimState", [[0, "UNSPECIFIED"], [1, "UPCOMING"], [2, "OPEN"], [3, "FULL"], [4, "CLOSED"], [5, "DISABLED"]], 1),
        vr = (0, i.QT)(n.proto3, A, "EventCodeCreditDestination", [[0, "UNSPECIFIED"], [1, "USAGE_GRANT"], [2, "STRIPE_CUSTOMER_BALANCE"]], 1),
        _r = (0, i.QT)(n.proto3, A, "TeamRuleAgentType", [[0, "UNSPECIFIED"], [1, "ALL"], [2, "SAND"], [3, "CURSOR"]], 1),
        br = (0, i.QT)(n.proto3, A, "GlobalCommandAvailability", [[0, "UNSPECIFIED"], [1, "ALL_AGENTS"], [2, "CLOUD_ONLY"], [3, "LOCAL_ONLY"]], 1),
        Sr = (0, i.QT)(n.proto3, A, "GlobalCommandSurface", [[0, "UNSPECIFIED"], [1, "CLASSIC"], [2, "GLASS"], [3, "CLI"]], 1),
        kr = (0, i.QT)(n.proto3, A, "DiamondToBugbotMigrationMode", [[0, "UNSPECIFIED"], [1, "DRY_RUN"], [2, "APPLY"]], 1),
        xr = (0, i.QT)(n.proto3, A, "SharedConversationVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1),
        Er = (0, i.QT)(n.proto3, A, "SharedCanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM"], [3, "PUBLIC"]], 1),
        Ir = (0, i.QT)(n.proto3, A, "CanvasBrand", [[0, "UNSPECIFIED"], [1, "CURSOR"], [2, "GROK"]], 1),
        Tr = (0, i.QT)(n.proto3, A, "CanvasVisibility", [[0, "UNSPECIFIED"], [1, "PRIVATE"], [2, "TEAM_VIEW"], [3, "PUBLIC"]], 1),
        Cr = (0, i.QT)(n.proto3, A, "ImposedModel", [[0, "UNSPECIFIED"], [1, "LATEST_CURSOR_MODEL"]], 1),
        Pr = (0, i.QT)(n.proto3, A, "ImposedModelMode", [[0, "UNSPECIFIED"], [1, "OFF"], [2, "SOFT"], [3, "HARD"]], 1),
        Ar = (0, i.QT)(n.proto3, A, "SmartAutoModelSeverity", [[0, "UNSPECIFIED"], [1, "REQUIRED"], [2, "RECOMMENDED"]], 1),
        Rr = (0, i.QT)(n.proto3, A, "ClaudeCacheTtlPolicy", [[0, "UNSPECIFIED"], [1, "STANDARD_5M"], [2, "EXTENDED_1H"]], 1),
        Mr = (0, i.QT)(n.proto3, A, "IndividualLimitsOptOutOutcome", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ALREADY_ALLOWED"], [3, "ENTERPRISE"], [4, "NOT_ADMIN"], [5, "CREATED_AFTER_CUTOFF"]], 1),
        Jr = (0, i.QT)(n.proto3, A, "SlackConversationType", [[0, "UNSPECIFIED"], [1, "CHANNEL"], [2, "DM"], [3, "GROUP_DM"]], 1),
        Or = (0, i.QT)(n.proto3, A, "PluginStatus", [[0, "UNSPECIFIED"], [1, "DRAFT"], [2, "PENDING_APPROVAL"], [3, "APPROVED"], [4, "REJECTED"], [5, "UNLISTED"]], 1),
        Br = (0, i.QT)(n.proto3, A, "PluginLifecycleState", [[0, "UNSPECIFIED"], [1, "PUBLIC_LISTED"], [2, "PUBLIC_UNLISTED"], [3, "PUBLIC_DRAFT"], [4, "PUBLIC_PENDING"], [5, "PUBLIC_REJECTED"], [6, "PUBLISHER_SUBMISSION"], [7, "PRIVATE_ACTIVE"], [10, "PUBLIC_DEPRECATED"], [11, "PRIVATE_DEPRECATED"], [12, "PUBLIC_INVALID"], [13, "PRIVATE_INVALID"], [14, "PRIVATE_PUBLISHED"]], 1),
        Dr = (0, i.QT)(n.proto3, A, "XaiEmailEligibilityResultKind", [[0, "UNSPECIFIED"], [1, "OK"], [2, "MISSING_EMAIL"], [3, "NOT_CONFIGURED"], [4, "UNAVAILABLE"], [5, "REFUSED"]], 1),
        qr = (0, i.QT)(n.proto3, A, "XaiEmailUnificationStatus", [[0, "UNSPECIFIED"], [1, "AVAILABLE"], [2, "ALREADY_UNIFIED_WITH_CALLER"], [3, "UNIFIED_WITH_OTHER_CURSOR_USER"]], 1),
        Nr = (0, i.QT)(n.proto3, A, "PluginPrimitiveType", [[0, "UNSPECIFIED"], [1, "SKILL"], [2, "MCP"], [3, "SUBAGENT"], [4, "COMMAND"]], 1),
        Fr = (0, i.QT)(n.proto3, A, "PluginPrimitiveUsageInterval", [[0, "UNSPECIFIED"], [1, "LAST_1W"], [2, "ALL_TIME"], [3, "LAST_1D"], [4, "LAST_14D"], [5, "LAST_90D"], [6, "LAST_30D"]], 1),
        Ur = (0, i.QT)(n.proto3, A, "EffectivePluginInstallMode", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_DEFAULT"], [3, "TEAM_REQUIRED"]], 1),
        Lr = (0, i.QT)(n.proto3, A, "MarketplaceAccessPrincipalKind", [[0, "UNSPECIFIED"], [1, "USER"], [2, "TEAM_MEMBER_GROUP"], [3, "TEAM_ADMIN_GROUP"], [4, "GROUP"]], 1),
        $r = (0, i.QT)(n.proto3, A, "TeamMarketplacePluginInstallMode", [[0, "OPTIONAL"], [1, "DEFAULT"], [2, "REQUIRED"]], 1);
      class jr extends R {
        constructor(e) {
          super(), this.code = "", this.installationId = "", this.setupAction = "", this.cursorCode = "", this.source = Gr.UNSPECIFIED, n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new jr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new jr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new jr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(jr, e, t);
        }
        static $() {
          return ["ConnectGithubCallbackRequest|1 code 9|2 installation_id 9|3 setup_action 9|4 cursor_code 9|5 source #0|7 ghe_application 9?", Gr];
        }
      }
      var Gr = (0, i.QT)(n.proto3, A, "ConnectGithubCallbackRequest.Source", [[0, "UNSPECIFIED"], [1, "APP"], [2, "SLACK"]], 1);
      class zr extends R {
        constructor(e) {
          super(), this.needConfirmation = !1, this.installationId = "", this.confirmationCode = "", this.githubLogin = "", this.pendingApproval = !1, this.githubUserNodeId = "", this.githubUserDatabaseId = "", this.githubName = "", this.githubAvatarUrl = "", n.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new zr().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new zr().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new zr().fromJsonString(e, t);
        }
        static equals(e, t) {
          return n.proto3.util.equals(zr, e, t);
        }
        static $() {
          return ["ConnectGithubCallbackResponse|1 need_confirmation 8|2 installation_id 9|3 confirmation_code 9|4 github_login 9|5 pending_approval 8|6 github_user_node_id 9|7 github_user_database_id 9|8 github_name 9|9 github_avatar_url 9"];
        }
      }