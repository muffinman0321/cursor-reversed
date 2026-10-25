RunDiamondToBugbotMigrationResponse = class _RunDiamondToBugbotMigrationResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = "";
        this.previewHash = "";
        this.previewJson = "";
        this.repositoryRulesJson = "";
        this.applyPlanJson = "";
        this.auditJson = "";
        this.warnings = [];
        this.blockers = [];
        this.appliedOperationIds = [];
        this.skippedOperationIds = [];
        this.resolvedTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunDiamondToBugbotMigrationResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunDiamondToBugbotMigrationResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunDiamondToBugbotMigrationResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunDiamondToBugbotMigrationResponse, a, b2);
      }
      static $() {
        return ["RunDiamondToBugbotMigrationResponse|1 status 9|2 preview_hash 9|3 preview_json 9|4 repository_rules_json 9|5 apply_plan_json 9|6 audit_json 9|7 warnings 9*|8 blockers 9*|9 applied_operation_ids 9*|10 skipped_operation_ids 9*|11 resolved_team_id 5"];
      }
    };
    GetBugbotRuleAnalyticsRequest = class _GetBugbotRuleAnalyticsRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotRuleAnalyticsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotRuleAnalyticsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotRuleAnalyticsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotRuleAnalyticsRequest, a, b2);
      }
      static $() {
        return ["GetBugbotRuleAnalyticsRequest|1 date_range_start 9?|2 date_range_end 9?|3 team_id 5?"];
      }
    };
    GetBugbotRuleAnalyticsResponse = class _GetBugbotRuleAnalyticsResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotRuleAnalyticsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotRuleAnalyticsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotRuleAnalyticsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotRuleAnalyticsResponse, a, b2);
      }
      static $() {
        return ["GetBugbotRuleAnalyticsResponse|1 rules #0*", BugbotRuleAnalytics];
      }
    };
    BugbotRuleAnalytics = class _BugbotRuleAnalytics extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        this.ruleType = "";
        this.name = "";
        this.content = "";
        this.repositories = [];
        this.issuesFound = 0;
        this.prsReviewed = 0;
        this.acceptedIssues = 0;
        this.acceptanceRate = 0;
        this.upvoteRate = 0;
        this.downvoteRate = 0;
        this.status = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotRuleAnalytics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotRuleAnalytics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotRuleAnalytics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotRuleAnalytics, a, b2);
      }
      static $() {
        return ["BugbotRuleAnalytics|1 rule_id 9|2 rule_type 9|3 name 9|4 content 9|5 repositories 9*|6 issues_found 5|7 prs_reviewed 5|8 accepted_issues 5|9 acceptance_rate 1|10 upvote_rate 1|11 downvote_rate 1|12 status 9|13 created_at 9"];
      }
    };
    GetBugbotRuleByIdRequest = class _GetBugbotRuleByIdRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.ruleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotRuleByIdRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotRuleByIdRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotRuleByIdRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotRuleByIdRequest, a, b2);
      }
      static $() {
        return ["GetBugbotRuleByIdRequest|1 rule_id 9|2 team_id 5?"];
      }
    };
    GetBugbotRuleByIdResponse = class _GetBugbotRuleByIdResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotRuleByIdResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotRuleByIdResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotRuleByIdResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotRuleByIdResponse, a, b2);
      }
      static $() {
        return ["GetBugbotRuleByIdResponse|1 team_rule #0?|2 learned_rule #1?|3 analytics #2|4 manual_rule #3?", BugbotRule, BugbotLearnedRule, BugbotRuleAnalytics, BugbotManualRepositoryRule];
      }
    };
    SharedConversationCreator = class _SharedConversationCreator extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedConversationCreator().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedConversationCreator().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedConversationCreator().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedConversationCreator, a, b2);
      }
      static $() {
        return ["SharedConversationCreator|1 user_id 5?|2 first_name 9?"];
      }
    };
    SharedConversationMetadata = class _SharedConversationMetadata extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.visibility = SharedConversationVisibility.UNSPECIFIED;
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedConversationMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedConversationMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedConversationMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedConversationMetadata, a, b2);
      }
      static $() {
        return ["SharedConversationMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|6 conversation_id 9?", SharedConversationVisibility, SharedConversationCreator];
      }
    };
    SharedConversationLatestPlan = class _SharedConversationLatestPlan extends __protoMessage3116 {
      constructor(data) {
        super();
        this.planId = "";
        this.title = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedConversationLatestPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedConversationLatestPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedConversationLatestPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedConversationLatestPlan, a, b2);
      }
      static $() {
        return ["SharedConversationLatestPlan|1 plan_id 9|2 title 9|3 content 9"];
      }
    };
    SharedCanvasCreator = class _SharedCanvasCreator extends __protoMessage3116 {
      constructor(data) {
        super();
        this.userId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedCanvasCreator().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedCanvasCreator().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedCanvasCreator().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedCanvasCreator, a, b2);
      }
      static $() {
        return ["SharedCanvasCreator|1 user_id 9|2 first_name 9?"];
      }
    };
    SharedCanvasMetadata = class _SharedCanvasMetadata extends __protoMessage3116 {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.visibility = SharedCanvasVisibility.UNSPECIFIED;
        this.createdAt = "";
        this.updatedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SharedCanvasMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SharedCanvasMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SharedCanvasMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedCanvasMetadata, a, b2);
      }
      static $() {
        return ["SharedCanvasMetadata|1 id 9|2 title 9|3 visibility #0|4 created_at 9|5 creator #1|7 updated_at 9", SharedCanvasVisibility, SharedCanvasCreator];
      }
    };
    ShareCanvasRequest = class _ShareCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        this.visibility = SharedCanvasVisibility.UNSPECIFIED;
        this.appJs = new Uint8Array(0);
        this.dataJson = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareCanvasRequest, a, b2);
      }
      static $() {
        return ["ShareCanvasRequest|1 title 9|2 visibility #0|3 app_js 12|4 data_json 12|6 canvas_key 9?", SharedCanvasVisibility];
      }
    };
    ShareCanvasResponse = class _ShareCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShareCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShareCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShareCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareCanvasResponse, a, b2);
      }
      static $() {
        return ["ShareCanvasResponse|1 share_id 9|2 share_url 9"];
      }
    };
    GetSharedCanvasRequest = class _GetSharedCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        this.metadataOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSharedCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSharedCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSharedCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSharedCanvasRequest, a, b2);
      }
      static $() {
        return ["GetSharedCanvasRequest|1 share_id 9|2 metadata_only 8"];
      }
    };
    GetSharedCanvasResponse = class _GetSharedCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.appJs = new Uint8Array(0);
        this.dataJson = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSharedCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSharedCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSharedCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSharedCanvasResponse, a, b2);
      }
      static $() {
        return ["GetSharedCanvasResponse|1 metadata #0|2 app_js 12|3 data_json 12", SharedCanvasMetadata];
      }
    };
    GetPublicSharedCanvasRequest = class _GetPublicSharedCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSharedCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSharedCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSharedCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSharedCanvasRequest, a, b2);
      }
      static $() {
        return ["GetPublicSharedCanvasRequest|1 share_id 9"];
      }
    };
    PublicSharedCanvasPreview = class _PublicSharedCanvasPreview extends __protoMessage3116 {
      constructor(data) {
        super();
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PublicSharedCanvasPreview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PublicSharedCanvasPreview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PublicSharedCanvasPreview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublicSharedCanvasPreview, a, b2);
      }
      static $() {
        return ["PublicSharedCanvasPreview|1 title 9"];
      }
    };
    GetPublicSharedCanvasResponse = class _GetPublicSharedCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPublicSharedCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPublicSharedCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPublicSharedCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicSharedCanvasResponse, a, b2);
      }
      static $() {
        return ["GetPublicSharedCanvasResponse|1 preview #0", PublicSharedCanvasPreview];
      }
    };
    ListSharedCanvasesRequest = class _ListSharedCanvasesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedCanvasesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedCanvasesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedCanvasesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedCanvasesRequest, a, b2);
      }
      static $() {
        return ["ListSharedCanvasesRequest|1 limit 13?|2 created_before 9?|3 creator_id 9?|4 team_id 9?"];
      }
    };
    ListSharedCanvasesResponse = class _ListSharedCanvasesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canvases = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListSharedCanvasesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListSharedCanvasesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListSharedCanvasesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedCanvasesResponse, a, b2);
      }
      static $() {
        return ["ListSharedCanvasesResponse|1 canvases #0*|2 has_more 8", SharedCanvasMetadata];
      }
    };
    DeleteSharedCanvasRequest = class _DeleteSharedCanvasRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSharedCanvasRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSharedCanvasRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSharedCanvasRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSharedCanvasRequest, a, b2);
      }
      static $() {
        return ["DeleteSharedCanvasRequest|1 share_id 9"];
      }
    };
    DeleteSharedCanvasResponse = class _DeleteSharedCanvasResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteSharedCanvasResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteSharedCanvasResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteSharedCanvasResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteSharedCanvasResponse, a, b2);
      }
      static $() {
        return ["DeleteSharedCanvasResponse"];
      }
    };
    LookupSharedCanvasByKeyRequest = class _LookupSharedCanvasByKeyRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canvasKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LookupSharedCanvasByKeyRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LookupSharedCanvasByKeyRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LookupSharedCanvasByKeyRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LookupSharedCanvasByKeyRequest, a, b2);
      }
      static $() {
        return ["LookupSharedCanvasByKeyRequest|1 canvas_key 9"];
      }
    };
    LookupSharedCanvasByKeyResponse = class _LookupSharedCanvasByKeyResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LookupSharedCanvasByKeyResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LookupSharedCanvasByKeyResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LookupSharedCanvasByKeyResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LookupSharedCanvasByKeyResponse, a, b2);
      }
      static $() {
        return ["LookupSharedCanvasByKeyResponse|1 share_id 9?|2 visibility #0?|3 share_url 9?|4 updated_at 9?", SharedCanvasVisibility];
      }
    };
    CloudCanvasMetadata = class _CloudCanvasMetadata extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        this.createdAt = "";
        this.updatedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CloudCanvasMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CloudCanvasMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CloudCanvasMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudCanvasMetadata, a, b2);
      }
      static $() {
        return ["CloudCanvasMetadata|1 store_id 9|2 canvas_id 9|3 title 9?|4 created_at 9|5 updated_at 9|6 visibility #0?|7 can_share_to_team 8?|8 page_url 9?|9 page_slug 9?|10 can_share_public 8?|11 brand #1?", CanvasVisibility, CanvasBrand];
      }
    };
    ListUserCanvasesRequest = class _ListUserCanvasesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.pageSize = 0;
        this.pageToken = "";
        this.sharedOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserCanvasesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserCanvasesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserCanvasesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserCanvasesRequest, a, b2);
      }
      static $() {
        return ["ListUserCanvasesRequest|1 page_size 5|2 page_token 9|3 shared_only 8"];
      }
    };
    ListUserCanvasesResponse = class _ListUserCanvasesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.canvases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListUserCanvasesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListUserCanvasesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListUserCanvasesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListUserCanvasesResponse, a, b2);
      }
      static $() {
        return ["ListUserCanvasesResponse|1 store_id 9?|2 canvases #0*|3 next_page_token 9?", CloudCanvasMetadata];
      }
    };
    GetCanvasMetadataRequest = class _GetCanvasMetadataRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasMetadataRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasMetadataRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasMetadataRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasMetadataRequest, a, b2);
      }
      static $() {
        return ["GetCanvasMetadataRequest|1 store_id 9|2 canvas_id 9"];
      }
    };
    GetCanvasMetadataResponse = class _GetCanvasMetadataResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasMetadataResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasMetadataResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasMetadataResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasMetadataResponse, a, b2);
      }
      static $() {
        return ["GetCanvasMetadataResponse|1 metadata #0", CloudCanvasMetadata];
      }
    };
    GetCanvasPayloadRequest = class _GetCanvasPayloadRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasPayloadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasPayloadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasPayloadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasPayloadRequest, a, b2);
      }
      static $() {
        return ["GetCanvasPayloadRequest|1 store_id 9|2 canvas_id 9"];
      }
    };
    GetCanvasPayloadResponse = class _GetCanvasPayloadResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.renderBundleGzip = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasPayloadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasPayloadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasPayloadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasPayloadResponse, a, b2);
      }
      static $() {
        return ["GetCanvasPayloadResponse|1 metadata #0|2 render_bundle_gzip 12|3 data_json 12?", CloudCanvasMetadata];
      }
    };
    GetDocumentPayloadRequest = class _GetDocumentPayloadRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.documentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDocumentPayloadRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDocumentPayloadRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDocumentPayloadRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDocumentPayloadRequest, a, b2);
      }
      static $() {
        return ["GetDocumentPayloadRequest|1 store_id 9|2 document_id 9"];
      }
    };
    DocumentPayloadAssetUrl = class _DocumentPayloadAssetUrl extends __protoMessage3116 {
      constructor(data) {
        super();
        this.name = "";
        this.url = "";
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentPayloadAssetUrl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentPayloadAssetUrl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentPayloadAssetUrl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentPayloadAssetUrl, a, b2);
      }
      static $() {
        return ["DocumentPayloadAssetUrl|1 name 9|2 url 9|3 expires_at_ms 3"];
      }
    };
    GetDocumentPayloadResponse = class _GetDocumentPayloadResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.content = "";
        this.assets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetDocumentPayloadResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetDocumentPayloadResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetDocumentPayloadResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDocumentPayloadResponse, a, b2);
      }
      static $() {
        return ["GetDocumentPayloadResponse|1 content 9|2 assets #0*", DocumentPayloadAssetUrl];
      }
    };
    SetCanvasVisibilityRequest = class _SetCanvasVisibilityRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        this.visibility = CanvasVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetCanvasVisibilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetCanvasVisibilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetCanvasVisibilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetCanvasVisibilityRequest, a, b2);
      }
      static $() {
        return ["SetCanvasVisibilityRequest|1 store_id 9|2 canvas_id 9|3 visibility #0", CanvasVisibility];
      }
    };
    SetCanvasVisibilityResponse = class _SetCanvasVisibilityResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.visibility = CanvasVisibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetCanvasVisibilityResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetCanvasVisibilityResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetCanvasVisibilityResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetCanvasVisibilityResponse, a, b2);
      }
      static $() {
        return ["SetCanvasVisibilityResponse|1 visibility #0|2 page_url 9?|3 page_slug 9?", CanvasVisibility];
      }
    };
    CanvasAccessPrincipal = class _CanvasAccessPrincipal extends __protoMessage3116 {
      constructor(data) {
        super();
        this.principal = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasAccessPrincipal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasAccessPrincipal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasAccessPrincipal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasAccessPrincipal, a, b2);
      }
      static $() {
        return ["CanvasAccessPrincipal|1 user_id 5 principal|2 group_id 3 principal"];
      }
    };
    CanvasShareAccessState = class _CanvasShareAccessState extends __protoMessage3116 {
      constructor(data) {
        super();
        this.principals = [];
        this.openToTeam = false;
        this.expectedStateToken = "";
        this.owningTeamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CanvasShareAccessState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CanvasShareAccessState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CanvasShareAccessState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CanvasShareAccessState, a, b2);
      }
      static $() {
        return ["CanvasShareAccessState|1 principals #0*|2 open_to_team 8|3 expected_state_token 9|4 owning_team_id 5", CanvasAccessPrincipal];
      }
    };
    GetCanvasShareAccessRequest = class _GetCanvasShareAccessRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.storeId = "";
        this.canvasId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasShareAccessRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasShareAccessRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasShareAccessRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasShareAccessRequest, a, b2);
      }
      static $() {
        return ["GetCanvasShareAccessRequest|1 store_id 9|2 canvas_id 9"];
      }
    };
    GetCanvasShareAccessResponse = class _GetCanvasShareAccessResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCanvasShareAccessResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCanvasShareAccessResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCanvasShareAccessResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCanvasShareAccessResponse, a, b2);
      }
      static $() {
        return ["GetCanvasShareAccessResponse|1 state #0", CanvasShareAccessState];
      }
    };