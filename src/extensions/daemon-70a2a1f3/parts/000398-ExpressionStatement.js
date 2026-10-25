GetTeamCustomerTelemetryContentExportOptInRequest = class _GetTeamCustomerTelemetryContentExportOptInRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryContentExportOptInRequest, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5"];
      }
    };
    GetTeamCustomerTelemetryContentExportOptInResponse = class _GetTeamCustomerTelemetryContentExportOptInResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        this.available = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamCustomerTelemetryContentExportOptInResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamCustomerTelemetryContentExportOptInResponse, a, b2);
      }
      static $() {
        return ["GetTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8|2 available 8"];
      }
    };
    UpdateTeamCustomerTelemetryContentExportOptInRequest = class _UpdateTeamCustomerTelemetryContentExportOptInRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCustomerTelemetryContentExportOptInRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryContentExportOptInRequest|1 team_id 5|2 enabled 8"];
      }
    };
    UpdateTeamCustomerTelemetryContentExportOptInResponse = class _UpdateTeamCustomerTelemetryContentExportOptInResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamCustomerTelemetryContentExportOptInResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamCustomerTelemetryContentExportOptInResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamCustomerTelemetryContentExportOptInResponse|1 enabled 8"];
      }
    };
    InferenceHookHeaders = class _InferenceHookHeaders extends __protoMessage3116 {
      constructor(data) {
        super();
        this.values = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceHookHeaders().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceHookHeaders().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceHookHeaders().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceHookHeaders, a, b2);
      }
      static $() {
        return ["InferenceHookHeaders|1 values 9,9"];
      }
    };
    InferenceHookSurfaceList = class _InferenceHookSurfaceList extends __protoMessage3116 {
      constructor(data) {
        super();
        this.surfaces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceHookSurfaceList().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceHookSurfaceList().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceHookSurfaceList().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceHookSurfaceList, a, b2);
      }
      static $() {
        return ["InferenceHookSurfaceList|1 surfaces #0*", InferenceHookSurface];
      }
    };
    TeamInferenceHookConfig = class _TeamInferenceHookConfig extends __protoMessage3116 {
      constructor(data) {
        super();
        this.enforceVerdicts = false;
        this.mode = InferenceHookMode.UNSPECIFIED;
        this.endpointUrl = "";
        this.headerNames = [];
        this.hasHeaderValues = false;
        this.hasSigningSecret = false;
        this.verdictTimeoutMs = 0;
        this.rolloutPercent = 0;
        this.enabledSurfaces = [];
        this.blockedMessageEnabled = false;
        this.configVersion = protoInt64.zero;
        this.createdAtEpochMillis = protoInt64.zero;
        this.updatedAtEpochMillis = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TeamInferenceHookConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TeamInferenceHookConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TeamInferenceHookConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamInferenceHookConfig, a, b2);
      }
      static $() {
        return ["TeamInferenceHookConfig|1 enforce_verdicts 8|2 mode #0|3 endpoint_url 9|4 header_names 9*|5 has_header_values 8|6 has_signing_secret 8|7 signing_secret_created_at_epoch_millis 3?|8 verdict_timeout_ms 5|9 rollout_percent 5|10 enabled_surfaces #1*|11 blocked_message_enabled 8|12 blocked_message 9?|13 config_version 3|14 breaker_tripped_at_epoch_millis 3?|15 created_at_epoch_millis 3|16 updated_at_epoch_millis 3", InferenceHookMode, InferenceHookSurface];
      }
    };
    GetTeamInferenceHookConfigRequest = class _GetTeamInferenceHookConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInferenceHookConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInferenceHookConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInferenceHookConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInferenceHookConfigRequest, a, b2);
      }
      static $() {
        return ["GetTeamInferenceHookConfigRequest|1 team_id 5"];
      }
    };
    GetTeamInferenceHookConfigResponse = class _GetTeamInferenceHookConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.availableSurfaces = [];
        this.effectiveMode = InferenceHookMode.UNSPECIFIED;
        this.sourceIpRanges = [];
        this.defaultBlockedMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInferenceHookConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInferenceHookConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInferenceHookConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInferenceHookConfigResponse, a, b2);
      }
      static $() {
        return ["GetTeamInferenceHookConfigResponse|1 config #0|2 available_surfaces #1*|3 effective_mode #2|4 source_ip_ranges 9*|5 default_blocked_message 9|6 available 8?", TeamInferenceHookConfig, InferenceHookSurface, InferenceHookMode];
      }
    };
    UpdateTeamInferenceHookConfigRequest = class _UpdateTeamInferenceHookConfigRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamInferenceHookConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamInferenceHookConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamInferenceHookConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamInferenceHookConfigRequest, a, b2);
      }
      static $() {
        return ["UpdateTeamInferenceHookConfigRequest|1 team_id 5|2 enforce_verdicts 8?|3 mode #0?|4 endpoint_url 9?|5 headers #1|6 verdict_timeout_ms 5?|7 rollout_percent 5?|8 enabled_surfaces #2|9 blocked_message_enabled 8?|10 blocked_message 9?|11 expected_config_version 3?", InferenceHookMode, InferenceHookHeaders, InferenceHookSurfaceList];
      }
    };
    UpdateTeamInferenceHookConfigResponse = class _UpdateTeamInferenceHookConfigResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.effectiveMode = InferenceHookMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateTeamInferenceHookConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateTeamInferenceHookConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateTeamInferenceHookConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateTeamInferenceHookConfigResponse, a, b2);
      }
      static $() {
        return ["UpdateTeamInferenceHookConfigResponse|1 config #0|2 effective_mode #1|3 signing_secret 9?", TeamInferenceHookConfig, InferenceHookMode];
      }
    };
    RotateTeamInferenceHookSigningSecretRequest = class _RotateTeamInferenceHookSigningSecretRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateTeamInferenceHookSigningSecretRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateTeamInferenceHookSigningSecretRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateTeamInferenceHookSigningSecretRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateTeamInferenceHookSigningSecretRequest, a, b2);
      }
      static $() {
        return ["RotateTeamInferenceHookSigningSecretRequest|1 team_id 5"];
      }
    };
    RotateTeamInferenceHookSigningSecretResponse = class _RotateTeamInferenceHookSigningSecretResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.signingSecret = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RotateTeamInferenceHookSigningSecretResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RotateTeamInferenceHookSigningSecretResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RotateTeamInferenceHookSigningSecretResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RotateTeamInferenceHookSigningSecretResponse, a, b2);
      }
      static $() {
        return ["RotateTeamInferenceHookSigningSecretResponse|1 config #0|2 signing_secret 9", TeamInferenceHookConfig];
      }
    };
    InferenceHookRecentError = class _InferenceHookRecentError extends __protoMessage3116 {
      constructor(data) {
        super();
        this.atEpochMillis = protoInt64.zero;
        this.kind = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceHookRecentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceHookRecentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceHookRecentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceHookRecentError, a, b2);
      }
      static $() {
        return ["InferenceHookRecentError|1 at_epoch_millis 3|2 kind 9|3 message 9|4 status_code 5?"];
      }
    };
    GetTeamInferenceHookHealthRequest = class _GetTeamInferenceHookHealthRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInferenceHookHealthRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInferenceHookHealthRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInferenceHookHealthRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInferenceHookHealthRequest, a, b2);
      }
      static $() {
        return ["GetTeamInferenceHookHealthRequest|1 team_id 5"];
      }
    };
    GetTeamInferenceHookHealthResponse = class _GetTeamInferenceHookHealthResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.status = InferenceHookEndpointStatus.UNSPECIFIED;
        this.failuresPerMinute = 0;
        this.recentErrors = [];
        this.verdictsLast24h = protoInt64.zero;
        this.allowedUninspectedLast24h = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTeamInferenceHookHealthResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTeamInferenceHookHealthResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTeamInferenceHookHealthResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTeamInferenceHookHealthResponse, a, b2);
      }
      static $() {
        return ["GetTeamInferenceHookHealthResponse|1 status #0|2 failures_per_minute 1|3 block_rate 1?|4 breaker_tripped_at_epoch_millis 3?|5 recent_errors #1*|6 verdict_latency_p50_ms 3?|7 verdict_latency_p95_ms 3?|8 verdicts_last_24h 3|9 allowed_uninspected_last_24h 3", InferenceHookEndpointStatus, InferenceHookRecentError];
      }
    };
    ResetTeamInferenceHookBreakerRequest = class _ResetTeamInferenceHookBreakerRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamInferenceHookBreakerRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamInferenceHookBreakerRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamInferenceHookBreakerRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamInferenceHookBreakerRequest, a, b2);
      }
      static $() {
        return ["ResetTeamInferenceHookBreakerRequest|1 team_id 5"];
      }
    };
    ResetTeamInferenceHookBreakerResponse = class _ResetTeamInferenceHookBreakerResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResetTeamInferenceHookBreakerResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResetTeamInferenceHookBreakerResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResetTeamInferenceHookBreakerResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResetTeamInferenceHookBreakerResponse, a, b2);
      }
      static $() {
        return ["ResetTeamInferenceHookBreakerResponse|1 config #0", TeamInferenceHookConfig];
      }
    };
    GetBugbotMergedPrScanSummaryRequest = class _GetBugbotMergedPrScanSummaryRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotMergedPrScanSummaryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotMergedPrScanSummaryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotMergedPrScanSummaryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotMergedPrScanSummaryRequest, a, b2);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryRequest|1 team_id 5"];
      }
    };
    GetBugbotMergedPrScanSummaryResponse = class _GetBugbotMergedPrScanSummaryResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.hasScan = false;
        this.scannedAtEpochMillis = protoInt64.zero;
        this.windowDays = 0;
        this.prsSampled = 0;
        this.prsWithFindings = 0;
        this.bugsFound = 0;
        this.findings = [];
        this.totalMergedPrs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotMergedPrScanSummaryResponse, a, b2);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryResponse|1 has_scan 8|2 scanned_at_epoch_millis 3|3 window_days 5|4 prs_sampled 5|5 prs_with_findings 5|6 bugs_found 5|7 findings #0*|8 total_merged_prs 5", GetBugbotMergedPrScanSummaryResponse_Finding];
      }
    };
    GetBugbotMergedPrScanSummaryResponse_Finding = class _GetBugbotMergedPrScanSummaryResponse_Finding extends __protoMessage3116 {
      constructor(data) {
        super();
        this.description = "";
        this.severity = "";
        this.category = "";
        this.repoOwner = "";
        this.repoName = "";
        this.prNumber = 0;
        this.prUrl = "";
        this.file = "";
        this.startLine = 0;
        this.endLine = 0;
        this.codeLines = [];
        this.installationId = "";
        this.repoNodeId = "";
        this.prMergedAtEpochMillis = protoInt64.zero;
        this.prTitle = "";
        this.diffHunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse_Finding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse_Finding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotMergedPrScanSummaryResponse_Finding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotMergedPrScanSummaryResponse_Finding, a, b2);
      }
      static $() {
        return ["GetBugbotMergedPrScanSummaryResponse.Finding|1 description 9|2 severity 9|3 category 9|4 repo_owner 9|5 repo_name 9|6 pr_number 5|7 pr_url 9|8 file 9|9 start_line 5|10 end_line 5|11 code_lines 9*|12 installation_id 9|13 repo_node_id 9|14 pr_merged_at_epoch_millis 3|15 pr_title 9|16 diff_hunk 9"];
      }
    };
    BugbotModePrompt = class _BugbotModePrompt extends __protoMessage3116 {
      constructor(data) {
        super();
        this.content = "";
        this.sortOrder = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugbotModePrompt().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugbotModePrompt().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugbotModePrompt().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotModePrompt, a, b2);
      }
      static $() {
        return ["BugbotModePrompt|1 content 9|2 sort_order 5"];
      }
    };
    GetBugbotModeRequest = class _GetBugbotModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotModeRequest, a, b2);
      }
      static $() {
        return ["GetBugbotModeRequest"];
      }
    };
    GetBugbotModeResponse = class _GetBugbotModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugbotModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugbotModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugbotModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugbotModeResponse, a, b2);
      }
      static $() {
        return ["GetBugbotModeResponse|1 mode #0|2 prompts #1*", BugbotMode, BugbotModePrompt];
      }
    };
    UpdateBugbotModeRequest = class _UpdateBugbotModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotModeRequest, a, b2);
      }
      static $() {
        return ["UpdateBugbotModeRequest|1 mode #0|2 prompts #1*|4 team_id 5?", BugbotMode, BugbotModePrompt];
      }
    };
    UpdateBugbotModeResponse = class _UpdateBugbotModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugbotModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugbotModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugbotModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugbotModeResponse, a, b2);
      }
      static $() {
        return ["UpdateBugbotModeResponse|1 mode #0|2 prompts #1*", BugbotMode, BugbotModePrompt];
      }
    };
    GetBugBotProUserModeRequest = class _GetBugBotProUserModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotProUserModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotProUserModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotProUserModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotProUserModeRequest, a, b2);
      }
      static $() {
        return ["GetBugBotProUserModeRequest"];
      }
    };
    GetBugBotProUserModeResponse = class _GetBugBotProUserModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetBugBotProUserModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetBugBotProUserModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetBugBotProUserModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotProUserModeResponse, a, b2);
      }
      static $() {
        return ["GetBugBotProUserModeResponse|1 mode #0|2 prompts #1*", BugbotMode, BugbotModePrompt];
      }
    };
    UpdateBugBotProUserModeRequest = class _UpdateBugBotProUserModeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugBotProUserModeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugBotProUserModeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugBotProUserModeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugBotProUserModeRequest, a, b2);
      }
      static $() {
        return ["UpdateBugBotProUserModeRequest|1 mode #0|2 prompts #1*", BugbotMode, BugbotModePrompt];
      }
    };
    UpdateBugBotProUserModeResponse = class _UpdateBugBotProUserModeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.mode = BugbotMode.UNSPECIFIED;
        this.prompts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateBugBotProUserModeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateBugBotProUserModeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateBugBotProUserModeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBugBotProUserModeResponse, a, b2);
      }
      static $() {
        return ["UpdateBugBotProUserModeResponse|1 mode #0|2 prompts #1*", BugbotMode, BugbotModePrompt];
      }
    };
    RevokeBugBotLicensesRequest = class _RevokeBugBotLicensesRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.newNumLicenses = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeBugBotLicensesRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeBugBotLicensesRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeBugBotLicensesRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeBugBotLicensesRequest, a, b2);
      }
      static $() {
        return ["RevokeBugBotLicensesRequest|1 team_id 5|2 new_num_licenses 5"];
      }
    };
    RevokeBugBotLicensesResponse = class _RevokeBugBotLicensesResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeBugBotLicensesResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeBugBotLicensesResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeBugBotLicensesResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeBugBotLicensesResponse, a, b2);
      }
      static $() {
        return ["RevokeBugBotLicensesResponse"];
      }
    };
    RevokeUserBugbotLicenseRequest = class _RevokeUserBugbotLicenseRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.teamId = 0;
        this.githubUserNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeUserBugbotLicenseRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeUserBugbotLicenseRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeUserBugbotLicenseRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeUserBugbotLicenseRequest, a, b2);
      }
      static $() {
        return ["RevokeUserBugbotLicenseRequest|1 team_id 5|2 github_user_node_id 9"];
      }
    };
    RevokeUserBugbotLicenseResponse = class _RevokeUserBugbotLicenseResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RevokeUserBugbotLicenseResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RevokeUserBugbotLicenseResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RevokeUserBugbotLicenseResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RevokeUserBugbotLicenseResponse, a, b2);
      }
      static $() {
        return ["RevokeUserBugbotLicenseResponse"];
      }
    };
    RedeemGiftCodeRequest = class _RedeemGiftCodeRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedeemGiftCodeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedeemGiftCodeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedeemGiftCodeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedeemGiftCodeRequest, a, b2);
      }
      static $() {
        return ["RedeemGiftCodeRequest|1 code 9"];
      }
    };
    RedeemGiftCodeResponse = class _RedeemGiftCodeResponse extends __protoMessage3116 {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedeemGiftCodeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedeemGiftCodeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedeemGiftCodeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedeemGiftCodeResponse, a, b2);
      }
      static $() {
        return ["RedeemGiftCodeResponse|1 success 8|2 error_message 9?|3 credit_cents 5?|4 currency 9?"];
      }
    };
    GetEventCodeInfoRequest = class _GetEventCodeInfoRequest extends __protoMessage3116 {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetEventCodeInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetEventCodeInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetEventCodeInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEventCodeInfoRequest, a, b2);
      }
      static $() {
        return ["GetEventCodeInfoRequest|1 code 9"];
      }
    };