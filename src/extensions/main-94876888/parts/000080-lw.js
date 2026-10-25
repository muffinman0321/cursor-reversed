class lw extends ew {
      constructor(e) {
        super(), this.command = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lw, e, t);
      }
      static $() {
        return ["TerminalMetadata.Command|1 command 9|2 exit_code 5?|3 timestamp_ms 3?|4 duration_ms 3?"];
      }
    }
    const dw = "agent.v1.";
    class pw extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return dw;
      }
    }
    var fw = zr(Fr.proto3, dw, "DiagnosticSeverity", [[0, "UNSPECIFIED"], [1, "ERROR"], [2, "WARNING"], [3, "INFORMATION"], [4, "HINT"]], 1);
    class hw extends pw {
      constructor(e) {
        super(), this.path = "", this.toolCallId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hw, e, t);
      }
      static $() {
        return ["DiagnosticsArgs|1 path 9|2 tool_call_id 9"];
      }
    }
    class mw extends pw {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new mw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new mw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new mw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(mw, e, t);
      }
      static $() {
        return ["DiagnosticsResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 file_not_found #3 result|5 permission_denied #4 result", gw, _w, vw, ww, bw];
      }
    }
    class gw extends pw {
      constructor(e) {
        super(), this.path = "", this.diagnostics = [], this.totalDiagnostics = 0, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new gw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new gw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new gw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(gw, e, t);
      }
      static $() {
        return ["DiagnosticsSuccess|1 path 9|2 diagnostics #0*|3 total_diagnostics 5", yw];
      }
    }
    class yw extends pw {
      constructor(e) {
        super(), this.severity = fw.UNSPECIFIED, this.message = "", this.source = "", this.code = "", this.isStale = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new yw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new yw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new yw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(yw, e, t);
      }
      static $() {
        return ["Diagnostic|1 severity #0|2 range #1|3 message 9|4 source 9|5 code 9|6 is_stale 8", fw, I_];
      }
    }
    class _w extends pw {
      constructor(e) {
        super(), this.path = "", this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new _w().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new _w().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new _w().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(_w, e, t);
      }
      static $() {
        return ["DiagnosticsError|1 path 9|2 error 9"];
      }
    }
    class vw extends pw {
      constructor(e) {
        super(), this.path = "", this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vw, e, t);
      }
      static $() {
        return ["DiagnosticsRejected|1 path 9|2 reason 9"];
      }
    }
    class ww extends pw {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ww().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ww().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ww().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ww, e, t);
      }
      static $() {
        return ["DiagnosticsFileNotFound|1 path 9"];
      }
    }
    class bw extends pw {
      constructor(e) {
        super(), this.path = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bw, e, t);
      }
      static $() {
        return ["DiagnosticsPermissionDenied|1 path 9"];
      }
    }
    const Sw = "agent.v1.";
    var kw = zr(Fr.proto3, Sw, "PackageType", [[0, "UNSPECIFIED"], [1, "CURSOR_PROJECT"], [2, "CURSOR_PERSONAL"], [3, "CLAUDE_SKILL"], [4, "CLAUDE_PLUGIN"]], 1);
    const Ew = "agent.v1.";
    class xw extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return Ew;
      }
    }
    var Tw = zr(Fr.proto3, Ew, "CursorRuleSource", [[0, "UNSPECIFIED"], [1, "TEAM"], [2, "USER"]], 1);
    class Iw extends xw {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Iw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Iw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Iw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Iw, e, t);
      }
      static $() {
        return ["CursorRuleTypeGlobal"];
      }
    }
    class Pw extends xw {
      constructor(e) {
        super(), this.globs = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Pw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Pw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Pw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Pw, e, t);
      }
      static $() {
        return ["CursorRuleTypeFileGlobs|1 globs 9*"];
      }
    }
    class Ow extends xw {
      constructor(e) {
        super(), this.description = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Ow().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Ow().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Ow().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Ow, e, t);
      }
      static $() {
        return ["CursorRuleTypeAgentFetched|1 description 9"];
      }
    }
    class Cw extends xw {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Cw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Cw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Cw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Cw, e, t);
      }
      static $() {
        return ["CursorRuleTypeManuallyAttached"];
      }
    }
    class Aw extends xw {
      constructor(e) {
        super(), this.type = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Aw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Aw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Aw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Aw, e, t);
      }
      static $() {
        return ["CursorRuleType|1 global #0 type|2 file_globbed #1 type|3 agent_fetched #2 type|4 manually_attached #3 type", Iw, Pw, Ow, Cw];
      }
    }
    class Rw extends xw {
      constructor(e) {
        super(), this.fullPath = "", this.content = "", this.source = Tw.UNSPECIFIED, this.environments = [], this.disabledEnvironments = [], this.scopedTo = [], this.frontmatter = "", this.warnings = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Rw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Rw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Rw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Rw, e, t);
      }
      static $() {
        return ["CursorRule|1 full_path 9|2 content 9|3 type #0|4 source #1|5 git_remote_origin 9?|6 parse_error 9?|7 environments 9*|8 disabled_environments 9*|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 scoped_to 9*|14 frontmatter 9|15 is_required 8?|16 warnings 9*", Aw, Tw];
      }
    }
    class $w extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Nw extends $w {
      constructor(e) {
        super(), this.relativeWorkspacePath = "", this.remoteUrls = [], this.remoteNames = [], this.repoName = "", this.repoOwner = "", this.isTracked = !1, this.isLocal = !1, this.workspaceUri = "", this.pathEncryptionKey = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Nw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Nw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Nw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Nw, e, t);
      }
      static $() {
        return ["RepositoryIndexingInfo|1 relative_workspace_path 9|2 remote_urls 9*|3 remote_names 9*|4 repo_name 9|5 repo_owner 9|6 is_tracked 8|7 is_local 8|8 orthogonal_transform_seed 1?|9 workspace_uri 9|10 path_encryption_key 9"];
      }
    }
    const Mw = "agent.v1.";
    class Jw extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return Mw;
      }
    }
    var jw = zr(Fr.proto3, Mw, "CustomSubagentPermissionMode", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "READONLY"], [3, "AGENT_ONLY"]], 1),
      Dw = zr(Fr.proto3, Mw, "SubagentExecutionEnvironment", [[0, "UNSPECIFIED"], [1, "LOCAL"], [2, "CLOUD"]], 1),
      Fw = zr(Fr.proto3, Mw, "SubagentBackgroundReason", [[0, "UNSPECIFIED"], [1, "AGENT_REQUEST"], [2, "USER_REQUEST"], [3, "QUEUED_FOLLOW_UP"]], 1),
      qw = zr(Fr.proto3, Mw, "TaskMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "PLAN"]], 1);
    class Uw extends Jw {
      constructor(e) {
        super(), this.fullPath = "", this.name = "", this.description = "", this.tools = [], this.model = "", this.prompt = "", this.permissionMode = jw.UNSPECIFIED, this.isBackground = !1, this.forceDefaultModel = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Uw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Uw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Uw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Uw, e, t);
      }
      static $() {
        return ["CustomSubagent|1 full_path 9|2 name 9|3 description 9|4 tools 9*|5 model 9|6 prompt 9|7 permission_mode #0|8 is_background 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 force_default_model 8|14 source 9?", jw];
      }
    }
    class Bw extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class zw extends Bw {
      constructor(e) {
        super(), this.fullPath = "", this.content = "", this.description = "", this.environments = [], this.disabledEnvironments = [], this.disableModelInvocation = !1, this.globs = [], this.scopedTo = [], this.argumentHint = "", this.disableUserInvocation = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new zw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new zw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new zw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(zw, e, t);
      }
      static $() {
        return ["AgentSkill|1 full_path 9|2 content 9|3 description 9|4 parse_error 9?|5 environments 9*|6 disabled_environments 9*|7 git_remote_origin 9?|8 disable_model_invocation 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 globs 9*|14 scoped_to 9*|15 argument_hint 9|16 disable_user_invocation 8"];
      }
    }
    class Lw extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class Vw extends Lw {
      constructor(e) {
        super(), this.spec = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Vw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Vw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Vw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Vw, e, t);
      }
      static $() {
        return ["SystemPromptSpec|1 replace 9 spec|2 append 9 spec"];
      }
    }
    const Kw = "agent.v1.";
    class Ww extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return Kw;
      }
    }
    var Hw = zr(Fr.proto3, Kw, "MountedAgentStoreKind", [[0, "UNSPECIFIED"], [1, "SELF"], [2, "PEER"], [3, "SHARE"], [4, "PRINCIPAL"]], 1);
    class Yw extends Ww {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Yw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Yw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Yw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Yw, e, t);
      }
      static $() {
        return ["RequestContextArgs|2 notes_session_id 9?|3 workspace_id 9?|4 read_only_pinned_tree_sha 9?|5 read_only_plugin_cache_root 9?|7 use_cached 8?|8 wait_for_workspace_cache 8?"];
      }
    }
    class Zw extends Ww {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Zw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Zw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Zw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Zw, e, t);
      }
      static $() {
        return ["RequestContextResult|1 success #0 result|2 error #1 result|3 rejected #2 result", Gw, Xw, Qw];
      }
    }
    class Gw extends Ww {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Gw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Gw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Gw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Gw, e, t);
      }
      static $() {
        return ["RequestContextSuccess|1 request_context #0|2 served_from_disk_cache 8?", db];
      }
    }
    class Xw extends Ww {
      constructor(e) {
        super(), this.error = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Xw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Xw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Xw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Xw, e, t);
      }
      static $() {
        return ["RequestContextError|1 error 9"];
      }
    }
    class Qw extends Ww {
      constructor(e) {
        super(), this.reason = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Qw().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Qw().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Qw().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Qw, e, t);
      }
      static $() {
        return ["RequestContextRejected|1 reason 9"];
      }
    }
    class eb extends Ww {
      constructor(e) {
        super(), this.path = "", this.status = "", this.branchName = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new eb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new eb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new eb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(eb, e, t);
      }
      static $() {
        return ["GitRepoInfo|1 path 9|2 status 9|3 branch_name 9|4 remote_url 9?|5 previous_branch_is_ancestor 8?|6 is_origin_backed 8?"];
      }
    }
    class tb extends Ww {
      constructor(e) {
        super(), this.osVersion = "", this.workspacePaths = [], this.shell = "", this.sandboxEnabled = !1, this.terminalsFolder = "", this.agentSharedNotesFolder = "", this.agentConversationNotesFolder = "", this.timeZone = "", this.projectFolder = "", this.agentTranscriptsFolder = "", this.sandboxNetworkExplicitAllowlist = [], this.mountedAgentStores = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new tb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new tb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new tb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(tb, e, t);
      }
      static $() {
        return ["RequestContextEnv|1 os_version 9|2 workspace_paths 9*|3 shell 9|5 sandbox_enabled 8|7 terminals_folder 9|8 agent_shared_notes_folder 9|9 agent_conversation_notes_folder 9|10 time_zone 9|11 project_folder 9|12 agent_transcripts_folder 9|13 artifacts_folder 9?|14 sandbox_supported 8?|16 sandbox_network_has_defaults 8?|17 sandbox_network_explicit_allowlist 9*|18 secret_redaction_enabled 8?|19 computer_use_supported 8?|20 is_working_dir_home_dir 8?|21 process_working_directory 9?|22 smart_mode_classifier_auto_mode_enabled 8?|23 dev_force_next_smart_mode_classifier_block_token 9?|24 dev_delay_next_smart_mode_classifier_token 9?|25 mounted_agent_stores #0*|26 user_agent_store_web_context #1?|27 dev_mock_prompt_time #2?|28 agent_store_dynamic_mount_enabled 8?", rb, nb, Fr.Timestamp];
      }
    }
    class rb extends Ww {
      constructor(e) {
        super(), this.path = "", this.kind = Hw.UNSPECIFIED, this.readOnly = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new rb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new rb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new rb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(rb, e, t);
      }
      static $() {
        return ["MountedAgentStore|1 path 9|2 kind #0|3 alias 9?|4 read_only 8|5 inherited_from_path 9?", Hw];
      }
    }
    class nb extends Ww {
      constructor(e) {
        super(), this.storeId = "", this.portalBaseUrl = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new nb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new nb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new nb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(nb, e, t);
      }
      static $() {
        return ["UserAgentStoreWebContext|1 store_id 9|2 portal_base_url 9"];
      }
    }
    class sb extends Ww {
      constructor(e) {
        super(), this.logPath = "", this.serverEndpoint = "", this.sessionId = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new sb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new sb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new sb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(sb, e, t);
      }
      static $() {
        return ["DebugModeConfig|1 log_path 9|2 server_endpoint 9|3 session_id 9"];
      }
    }
    class ob extends Ww {
      constructor(e) {
        super(), this.name = "", this.description = "", this.folderPath = "", this.enabled = !1, this.readmeFilePath = "", this.packageType = kw.UNSPECIFIED, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ob().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ob().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ob().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ob, e, t);
      }
      static $() {
        return ["SkillDescriptor|1 name 9|2 description 9|3 folder_path 9|4 enabled 8|5 parse_error 9?|6 readme_file_path 9|7 package_type #0", kw];
      }
    }
    class ib extends Ww {
      constructor(e) {
        super(), this.skillDescriptors = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ib().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ib().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ib().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ib, e, t);
      }
      static $() {
        return ["SkillOptions|1 skill_descriptors #0*", ob];
      }
    }
    class ab extends Ww {
      constructor(e) {
        super(), this.configuredSteps = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ab().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ab().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ab().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ab, e, t);
      }
      static $() {
        return ["HooksConfigInfo|1 configured_steps 9*"];
      }
    }
    class cb extends Ww {
      constructor(e) {
        super(), this.allowInstructions = [], this.blockInstructions = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new cb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new cb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new cb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(cb, e, t);
      }
      static $() {
        return ["PermissionsAutoRunInstructions|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    }
    class ub extends Ww {
      constructor(e) {
        super(), this.startLineNumber = 0, this.endLineNumberExclusive = 0, this.beforeContextLines = [], this.removedLines = [], this.addedLines = [], this.afterContextLines = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new ub().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new ub().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new ub().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(ub, e, t);
      }
      static $() {
        return ["PrecomputedHumanChangeRenderedDiff|1 start_line_number 5|2 end_line_number_exclusive 5|3 before_context_lines 9*|4 removed_lines 9*|5 added_lines 9*|6 after_context_lines 9*"];
      }
    }
    class lb extends Ww {
      constructor(e) {
        super(), this.path = "", this.renderedDiffs = [], this.isNewFile = !1, this.isDeletedFile = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new lb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new lb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new lb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(lb, e, t);
      }
      static $() {
        return ["PrecomputedHumanChange|1 path 9|2 rendered_diffs #0*|3 is_new_file 8|4 is_deleted_file 8", ub];
      }
    }
    class db extends Ww {
      constructor(e) {
        super(), this.rules = [], this.repositoryInfo = [], this.tools = [], this.gitRepos = [], this.projectLayouts = [], this.mcpInstructions = [], this.fileContents = {}, this.customSubagents = [], this.agentSkills = [], this.precomputedHumanChanges = [], this.nonFileRules = [], this.disabledTeamRules = [], this.adminCommandDenylist = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new db().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new db().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new db().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(db, e, t);
      }
      static $() {
        return ["RequestContext|2 rules #0*|4 env #1|6 repository_info #2*|7 tools #3*|8 conversation_notes_listing 9?|9 shared_notes_listing 9?|11 git_repos #4*|13 project_layouts #5*|14 mcp_instructions #6*|15 debug_mode_config #7?|16 cloud_rule 9?|17 web_search_enabled 8?|18 skill_options #8?|19 repository_info_should_query_prod 8?|20 file_contents 9,9|21 user_intent_summary 9?|22 custom_subagents #9*|23 mcp_file_system_options #10?|24 web_fetch_enabled 8?|25 hooks_additional_context 9?|26 commit_attribution_message 9?|27 pr_attribution_message 9?|28 hooks_config #11?|29 agent_skills #12*|30 precomputed_human_changes #13*|31 recently_added_plugin #14?|32 supports_mcp_auth 8?|33 git_repo_info_complete 8?|34 mcp_meta_tool_options #15?|35 read_lints_enabled 8?|36 mcp_info_complete 8?|37 non_file_rules #0*|38 matched_installed_plugin #16?|39 rules_info_complete 8?|40 env_info_complete 8?|41 repository_info_complete 8?|42 custom_subagents_info_complete 8?|43 agent_skills_info_complete 8?|44 mcp_file_system_info_complete 8?|45 git_status_info_complete 8?|46 user_permissions_auto_run #17?|47 project_permissions_auto_run #17?|48 admin_permissions_auto_run #17?|49 disabled_team_rules 9*|50 search_conversations_enabled 8?|51 send_message_enabled 8?|52 admin_command_denylist 9*|53 system_prompt_override #18?", Rw, tb, Nw, Vr, eb, sw, Kr, sb, ib, Uw, Yr, ab, zw, lb, pb, Zr, hb, cb, Vw];
      }
    }
    class pb extends Ww {
      constructor(e) {
        super(), this.displayName = "", this.description = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.commands = [], this.mcpServers = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new pb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new pb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new pb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(pb, e, t);
      }
      static $() {
        return ["RecentlyAddedPlugin|1 display_name 9|2 description 9|3 skills #0*|4 subagents #0*|5 hooks #0*|6 rules #0*|7 commands #0*|8 mcp_servers 9*", fb];
      }
    }
    class fb extends Ww {
      constructor(e) {
        super(), this.name = "", this.description = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new fb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new fb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new fb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(fb, e, t);
      }
      static $() {
        return ["RecentlyAddedPlugin.CapabilityDescriptor|1 name 9|2 description 9"];
      }
    }
    class hb extends Ww {
      constructor(e) {
        super(), this.displayName = "", this.description = "", this.matchedKeyword = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.commands = [], this.mcpServers = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new hb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new hb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new hb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(hb, e, t);
      }
      static $() {
        return ["MatchedInstalledPlugin|1 display_name 9|2 description 9|3 matched_keyword 9|4 skills #0*|5 subagents #0*|6 hooks #0*|7 rules #0*|8 commands #0*|9 mcp_servers 9*", fb];
      }
    }
    const mb = "agent.v1.";
    class gb extends Br {
      static get runtime() {
        return qr(this, "runtime", Fr.proto3);
      }
      static $p() {
        return mb;
      }
    }
    var yb = zr(Fr.proto3, mb, "McpRefreshPolicy", [[0, "UNSPECIFIED"], [1, "FORCE_IF_MISSING"], [2, "FORCE"]], 1);
    class _b extends gb {
      constructor(e) {
        super(), this.name = "", this.args = {}, this.toolCallId = "", this.providerIdentifier = "", this.toolName = "", this.smartModeApprovalOnly = !1, this.skipApproval = !1, this.serverIdentifier = "", this.symbolicPathArguments = [], this.argumentsRepaired = !1, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new _b().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new _b().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new _b().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(_b, e, t);
      }
      static $() {
        return ["McpArgs|1 name 9|2 args 9,#0|3 tool_call_id 9|4 provider_identifier 9|5 tool_name 9|6 smart_mode_approval #1?|7 smart_mode_approval_only 8|8 skip_approval 8|9 server_identifier 9|10 symbolic_path_arguments #2*|11 arguments_repaired 8", Fr.Value, C_, vb];
      }
    }
    class vb extends gb {
      constructor(e) {
        super(), this.path = "", this.sha256 = "", this.sizeBytes = Fr.protoInt64.zero, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new vb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new vb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new vb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(vb, e, t);
      }
      static $() {
        return ["McpSymbolicPathArgument|1 path 9|2 sha256 9|3 size_bytes 3"];
      }
    }
    class wb extends gb {
      constructor(e) {
        super(), this.result = {
          case: void 0
        }, Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new wb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new wb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new wb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(wb, e, t);
      }
      static $() {
        return ["McpResult|1 success #0 result|2 error #1 result|3 rejected #2 result|4 permission_denied #3 result|5 tool_not_found #4 result|6 server_not_found #5 result|7 approved #6 result", Pb, Ob, Rb, $b, Sb, kb, bb];
      }
    }
    class bb extends gb {
      constructor(e) {
        super(), Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new bb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new bb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new bb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(bb, e, t);
      }
      static $() {
        return ["McpApproved"];
      }
    }
    class Sb extends gb {
      constructor(e) {
        super(), this.name = "", this.availableTools = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Sb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Sb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Sb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Sb, e, t);
      }
      static $() {
        return ["McpToolNotFound|1 name 9|2 available_tools 9*|3 recovery #0?", Cb];
      }
    }
    class kb extends gb {
      constructor(e) {
        super(), this.name = "", this.availableServers = [], Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new kb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new kb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new kb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(kb, e, t);
      }
      static $() {
        return ["McpServerNotFound|1 name 9|2 available_servers 9*"];
      }
    }
    class Eb extends gb {
      constructor(e) {
        super(), this.text = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new Eb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new Eb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new Eb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(Eb, e, t);
      }
      static $() {
        return ["McpTextContent|1 text 9|2 output_location #0?", O_];
      }
    }
    class xb extends gb {
      constructor(e) {
        super(), this.data = new Uint8Array(0), this.mimeType = "", Fr.proto3.util.initPartial(e, this);
      }
      static fromBinary(e, t) {
        return new xb().fromBinary(e, t);
      }
      static fromJson(e, t) {
        return new xb().fromJson(e, t);
      }
      static fromJsonString(e, t) {
        return new xb().fromJsonString(e, t);
      }
      static equals(e, t) {
        return Fr.proto3.util.equals(xb, e, t);
      }
      static $() {
        return ["McpImageContent|1 data 12|2 mime_type 9"];
      }
    }