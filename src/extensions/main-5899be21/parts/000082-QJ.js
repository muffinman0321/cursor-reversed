class QJ extends KJ {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QJ, t, r);
      }
      static $() {
        return ["UpdatePrCodeTourError|1 error 9"];
      }
    }
    class YJ extends KJ {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YJ().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YJ().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YJ().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YJ, t, r);
      }
      static $() {
        return ["UpdatePrCodeTourToolCall|1 args #0|2 result #1", VJ, HJ];
      }
    }
    const XJ = "agent.v1.";
    u.HL;
    var ZJ = (0, u.QT)(a.proto3, XJ, "PackageType", [[0, "UNSPECIFIED"], [1, "CURSOR_PROJECT"], [2, "CURSOR_PERSONAL"], [3, "CLAUDE_SKILL"], [4, "CLAUDE_PLUGIN"]], 1);
    class tS extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class rS extends tS {
      constructor(t) {
        super(), this.relativeWorkspacePath = "", this.remoteUrls = [], this.remoteNames = [], this.repoName = "", this.repoOwner = "", this.isTracked = !1, this.isLocal = !1, this.workspaceUri = "", this.pathEncryptionKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rS, t, r);
      }
      static $() {
        return ["RepositoryIndexingInfo|1 relative_workspace_path 9|2 remote_urls 9*|3 remote_names 9*|4 repo_name 9|5 repo_owner 9|6 is_tracked 8|7 is_local 8|8 orthogonal_transform_seed 1?|9 workspace_uri 9|10 path_encryption_key 9"];
      }
    }
    class eS extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class nS extends eS {
      constructor(t) {
        super(), this.fullPath = "", this.content = "", this.description = "", this.environments = [], this.disabledEnvironments = [], this.disableModelInvocation = !1, this.globs = [], this.scopedTo = [], this.argumentHint = "", this.disableUserInvocation = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nS, t, r);
      }
      static $() {
        return ["AgentSkill|1 full_path 9|2 content 9|3 description 9|4 parse_error 9?|5 environments 9*|6 disabled_environments 9*|7 git_remote_origin 9?|8 disable_model_invocation 8|9 plugin 9?|10 marketplace 9?|11 plugin_id 9?|12 marketplace_id 9?|13 globs 9*|14 scoped_to 9*|15 argument_hint 9|16 disable_user_invocation 8"];
      }
    }
    class sS extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class iS extends sS {
      constructor(t) {
        super(), this.spec = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iS, t, r);
      }
      static $() {
        return ["SystemPromptSpec|1 replace 9 spec|2 append 9 spec"];
      }
    }
    const oS = "agent.v1.";
    class aS extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return oS;
      }
    }
    var uS = (0, u.QT)(a.proto3, oS, "MountedAgentStoreKind", [[0, "UNSPECIFIED"], [1, "SELF"], [2, "PEER"], [3, "SHARE"], [4, "PRINCIPAL"]], 1);
    class cS extends aS {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cS, t, r);
      }
      static $() {
        return ["RequestContextArgs|2 notes_session_id 9?|3 workspace_id 9?|4 read_only_pinned_tree_sha 9?|5 read_only_plugin_cache_root 9?|7 use_cached 8?|8 wait_for_workspace_cache 8?"];
      }
    }
    class lS extends aS {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lS, t, r);
      }
      static $() {
        return ["RequestContextResult|1 success #0 result|2 error #1 result|3 rejected #2 result", mS, dS, fS];
      }
    }
    class mS extends aS {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mS, t, r);
      }
      static $() {
        return ["RequestContextSuccess|1 request_context #0|2 served_from_disk_cache 8?", vS];
      }
    }
    class dS extends aS {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dS, t, r);
      }
      static $() {
        return ["RequestContextError|1 error 9"];
      }
    }
    class fS extends aS {
      constructor(t) {
        super(), this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fS, t, r);
      }
      static $() {
        return ["RequestContextRejected|1 reason 9"];
      }
    }
    class pS extends aS {
      constructor(t) {
        super(), this.path = "", this.status = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pS, t, r);
      }
      static $() {
        return ["GitRepoInfo|1 path 9|2 status 9|3 branch_name 9|4 remote_url 9?|5 previous_branch_is_ancestor 8?|6 is_origin_backed 8?"];
      }
    }
    class hS extends aS {
      constructor(t) {
        super(), this.osVersion = "", this.workspacePaths = [], this.shell = "", this.sandboxEnabled = !1, this.terminalsFolder = "", this.agentSharedNotesFolder = "", this.agentConversationNotesFolder = "", this.timeZone = "", this.projectFolder = "", this.agentTranscriptsFolder = "", this.sandboxNetworkExplicitAllowlist = [], this.mountedAgentStores = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hS, t, r);
      }
      static $() {
        return ["RequestContextEnv|1 os_version 9|2 workspace_paths 9*|3 shell 9|5 sandbox_enabled 8|7 terminals_folder 9|8 agent_shared_notes_folder 9|9 agent_conversation_notes_folder 9|10 time_zone 9|11 project_folder 9|12 agent_transcripts_folder 9|13 artifacts_folder 9?|14 sandbox_supported 8?|16 sandbox_network_has_defaults 8?|17 sandbox_network_explicit_allowlist 9*|18 secret_redaction_enabled 8?|19 computer_use_supported 8?|20 is_working_dir_home_dir 8?|21 process_working_directory 9?|22 smart_mode_classifier_auto_mode_enabled 8?|23 dev_force_next_smart_mode_classifier_block_token 9?|24 dev_delay_next_smart_mode_classifier_token 9?|25 mounted_agent_stores #0*|26 user_agent_store_web_context #1?|27 dev_mock_prompt_time #2?|28 agent_store_dynamic_mount_enabled 8?", gS, _S, a.Timestamp];
      }
    }
    class gS extends aS {
      constructor(t) {
        super(), this.path = "", this.kind = uS.UNSPECIFIED, this.readOnly = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gS, t, r);
      }
      static $() {
        return ["MountedAgentStore|1 path 9|2 kind #0|3 alias 9?|4 read_only 8|5 inherited_from_path 9?", uS];
      }
    }
    class _S extends aS {
      constructor(t) {
        super(), this.storeId = "", this.portalBaseUrl = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _S().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _S().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _S().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_S, t, r);
      }
      static $() {
        return ["UserAgentStoreWebContext|1 store_id 9|2 portal_base_url 9"];
      }
    }
    class yS extends aS {
      constructor(t) {
        super(), this.logPath = "", this.serverEndpoint = "", this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yS, t, r);
      }
      static $() {
        return ["DebugModeConfig|1 log_path 9|2 server_endpoint 9|3 session_id 9"];
      }
    }
    class wS extends aS {
      constructor(t) {
        super(), this.name = "", this.description = "", this.folderPath = "", this.enabled = !1, this.readmeFilePath = "", this.packageType = ZJ.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wS, t, r);
      }
      static $() {
        return ["SkillDescriptor|1 name 9|2 description 9|3 folder_path 9|4 enabled 8|5 parse_error 9?|6 readme_file_path 9|7 package_type #0", ZJ];
      }
    }
    class JS extends aS {
      constructor(t) {
        super(), this.skillDescriptors = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JS, t, r);
      }
      static $() {
        return ["SkillOptions|1 skill_descriptors #0*", wS];
      }
    }
    class SS extends aS {
      constructor(t) {
        super(), this.configuredSteps = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SS, t, r);
      }
      static $() {
        return ["HooksConfigInfo|1 configured_steps 9*"];
      }
    }
    class BS extends aS {
      constructor(t) {
        super(), this.allowInstructions = [], this.blockInstructions = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BS, t, r);
      }
      static $() {
        return ["PermissionsAutoRunInstructions|1 allow_instructions 9*|2 block_instructions 9*"];
      }
    }
    class qS extends aS {
      constructor(t) {
        super(), this.startLineNumber = 0, this.endLineNumberExclusive = 0, this.beforeContextLines = [], this.removedLines = [], this.addedLines = [], this.afterContextLines = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qS, t, r);
      }
      static $() {
        return ["PrecomputedHumanChangeRenderedDiff|1 start_line_number 5|2 end_line_number_exclusive 5|3 before_context_lines 9*|4 removed_lines 9*|5 added_lines 9*|6 after_context_lines 9*"];
      }
    }
    class bS extends aS {
      constructor(t) {
        super(), this.path = "", this.renderedDiffs = [], this.isNewFile = !1, this.isDeletedFile = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bS, t, r);
      }
      static $() {
        return ["PrecomputedHumanChange|1 path 9|2 rendered_diffs #0*|3 is_new_file 8|4 is_deleted_file 8", qS];
      }
    }
    class vS extends aS {
      constructor(t) {
        super(), this.rules = [], this.repositoryInfo = [], this.tools = [], this.gitRepos = [], this.projectLayouts = [], this.mcpInstructions = [], this.fileContents = {}, this.customSubagents = [], this.agentSkills = [], this.precomputedHumanChanges = [], this.nonFileRules = [], this.disabledTeamRules = [], this.adminCommandDenylist = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vS, t, r);
      }
      static $() {
        return ["RequestContext|2 rules #0*|4 env #1|6 repository_info #2*|7 tools #3*|8 conversation_notes_listing 9?|9 shared_notes_listing 9?|11 git_repos #4*|13 project_layouts #5*|14 mcp_instructions #6*|15 debug_mode_config #7?|16 cloud_rule 9?|17 web_search_enabled 8?|18 skill_options #8?|19 repository_info_should_query_prod 8?|20 file_contents 9,9|21 user_intent_summary 9?|22 custom_subagents #9*|23 mcp_file_system_options #10?|24 web_fetch_enabled 8?|25 hooks_additional_context 9?|26 commit_attribution_message 9?|27 pr_attribution_message 9?|28 hooks_config #11?|29 agent_skills #12*|30 precomputed_human_changes #13*|31 recently_added_plugin #14?|32 supports_mcp_auth 8?|33 git_repo_info_complete 8?|34 mcp_meta_tool_options #15?|35 read_lints_enabled 8?|36 mcp_info_complete 8?|37 non_file_rules #0*|38 matched_installed_plugin #16?|39 rules_info_complete 8?|40 env_info_complete 8?|41 repository_info_complete 8?|42 custom_subagents_info_complete 8?|43 agent_skills_info_complete 8?|44 mcp_file_system_info_complete 8?|45 git_status_info_complete 8?|46 user_permissions_auto_run #17?|47 project_permissions_auto_run #17?|48 admin_permissions_auto_run #17?|49 disabled_team_rules 9*|50 search_conversations_enabled 8?|51 send_message_enabled 8?|52 admin_command_denylist 9*|53 system_prompt_override #18?", hi, hS, rS, To, pS, Xi, Eo, yS, JS, kn, Uo, SS, nS, bS, PS, Ao, TS, BS, iS];
      }
    }
    class kS extends aS {
      constructor(t) {
        super(), this.rulesBlobId = new Uint8Array(0), this.rulesByteLength = 0, this.skillsBlobId = new Uint8Array(0), this.skillsByteLength = 0, this.subagentsBlobId = new Uint8Array(0), this.subagentsByteLength = 0, this.mcpsBlobId = new Uint8Array(0), this.mcpsByteLength = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kS, t, r);
      }
      static $() {
        return ["RequestContextPartReferences|1 rules_blob_id 12|2 rules_byte_length 13|3 skills_blob_id 12|4 skills_byte_length 13|5 subagents_blob_id 12|6 subagents_byte_length 13|7 mcps_blob_id 12|8 mcps_byte_length 13|9 dynamic_context #0", vS];
      }
    }
    class PS extends aS {
      constructor(t) {
        super(), this.displayName = "", this.description = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.commands = [], this.mcpServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PS, t, r);
      }
      static $() {
        return ["RecentlyAddedPlugin|1 display_name 9|2 description 9|3 skills #0*|4 subagents #0*|5 hooks #0*|6 rules #0*|7 commands #0*|8 mcp_servers 9*", IS];
      }
    }
    class IS extends aS {
      constructor(t) {
        super(), this.name = "", this.description = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IS, t, r);
      }
      static $() {
        return ["RecentlyAddedPlugin.CapabilityDescriptor|1 name 9|2 description 9"];
      }
    }
    class TS extends aS {
      constructor(t) {
        super(), this.displayName = "", this.description = "", this.matchedKeyword = "", this.skills = [], this.subagents = [], this.hooks = [], this.rules = [], this.commands = [], this.mcpServers = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TS, t, r);
      }
      static $() {
        return ["MatchedInstalledPlugin|1 display_name 9|2 description 9|3 matched_keyword 9|4 skills #0*|5 subagents #0*|6 hooks #0*|7 rules #0*|8 commands #0*|9 mcp_servers 9*", IS];
      }
    }
    const xS = "agent.v1.";
    class ES extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return xS;
      }
    }
    var RS = (0, u.QT)(a.proto3, xS, "SelectedPluginCapabilityType", [[0, "UNSPECIFIED"], [1, "COMMAND"], [2, "SKILL"], [3, "SUBAGENT"]], 1);
    class CS extends ES {
      constructor(t) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.path = "", this.mimeType = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new CS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new CS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new CS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(CS, t, r);
      }
      static $() {
        return ["SelectedImage|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 path 9|4 dimension #2|7 mime_type 9", US, OS, AS];
      }
    }
    class US extends ES {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new US().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new US().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new US().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(US, t, r);
      }
      static $() {
        return ["SelectedImage.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class AS extends ES {
      constructor(t) {
        super(), this.width = 0, this.height = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AS, t, r);
      }
      static $() {
        return ["SelectedImage.Dimension|1 width 5|2 height 5"];
      }
    }
    class OS extends ES {
      constructor(t) {
        super(), this.uploadId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OS, t, r);
      }
      static $() {
        return ["PromptUploadRef|1 upload_id 9"];
      }
    }
    class NS extends ES {
      constructor(t) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.filename = "", this.mimeType = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NS, t, r);
      }
      static $() {
        return ["SelectedDocument|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|10 prompt_upload_ref #1 data_or_blob_id|2 uuid 9|3 filename 9|4 mime_type 9|7 path 9", MS, OS];
      }
    }
    class MS extends ES {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MS, t, r);
      }
      static $() {
        return ["SelectedDocument.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class $S extends ES {
      constructor(t) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, this.uuid = "", this.path = "", this.mimeType = "", this.filename = "", this.materializeToFilesystem = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $S().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $S().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $S().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($S, t, r);
      }
      static $() {
        return ["SelectedVideo|1 blob_id 12 data_or_blob_id|8 data 12 data_or_blob_id|9 blob_id_with_data #0 data_or_blob_id|11 signed_url #1 data_or_blob_id|2 uuid 9|3 path 9|4 fps 2?|7 mime_type 9|10 filename 9|12 materialize_to_filesystem 8", DS, FS];
      }
    }
    class DS extends ES {
      constructor(t) {
        super(), this.blobId = new Uint8Array(0), this.data = new Uint8Array(0), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new DS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new DS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new DS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(DS, t, r);
      }
      static $() {
        return ["SelectedVideo.BlobIdWithData|1 blob_id 12|2 data 12"];
      }
    }
    class FS extends ES {
      constructor(t) {
        super(), this.url = "", this.key = "", this.expiresAtUnixMs = a.protoInt64.zero, this.refreshAfterUnixMs = a.protoInt64.zero, this.conversationId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new FS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new FS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new FS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(FS, t, r);
      }
      static $() {
        return ["SelectedVideo.SignedUrl|1 url 9|2 key 9|3 expires_at_unix_ms 3|4 refresh_after_unix_ms 3|5 conversation_id 9"];
      }
    }
    class LS extends ES {
      constructor(t) {
        super(), this.dataOrBlobId = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new LS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new LS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new LS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(LS, t, r);
      }
      static $() {
        return ["ExtraContextEntry|1 data 9 data_or_blob_id|2 blob_id 12 data_or_blob_id"];
      }
    }
    class GS extends ES {
      constructor(t) {
        super(), this.content = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new GS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new GS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new GS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(GS, t, r);
      }
      static $() {
        return ["SelectedFile|1 content 9|2 path 9|3 relative_path 9?"];
      }
    }
    class zS extends ES {
      constructor(t) {
        super(), this.content = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new zS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new zS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new zS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(zS, t, r);
      }
      static $() {
        return ["SelectedCodeSelection|1 content 9|2 path 9|3 relative_path 9?|4 range #0", On];
      }
    }
    class KS extends ES {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new KS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new KS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new KS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(KS, t, r);
      }
      static $() {
        return ["SelectedTerminal|1 content 9|2 title 9?|3 path 9?"];
      }
    }
    class jS extends ES {
      constructor(t) {
        super(), this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new jS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new jS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new jS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(jS, t, r);
      }
      static $() {
        return ["SelectedTerminalSelection|1 content 9|2 title 9?|3 path 9?|4 range #0", On];
      }
    }
    class VS extends ES {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new VS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new VS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new VS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(VS, t, r);
      }
      static $() {
        return ["SelectedFolder|1 path 9|2 relative_path 9?|3 directory_tree #0", Xi];
      }
    }
    class HS extends ES {
      constructor(t) {
        super(), this.url = "", this.uuid = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new HS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new HS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new HS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(HS, t, r);
      }
      static $() {
        return ["SelectedExternalLink|1 url 9|2 uuid 9|3 pdf_content 9?|4 is_pdf 8?|5 filename 9?|6 blob_id 12?"];
      }
    }
    class WS extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new WS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new WS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new WS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(WS, t, r);
      }
      static $() {
        return ["SelectedCursorRule|1 rule #0", hi];
      }
    }
    class QS extends ES {
      constructor(t) {
        super(), this.content = "", this.fullContentLengthCharCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new QS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new QS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new QS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(QS, t, r);
      }
      static $() {
        return ["SelectedGitDiff|1 content 9|2 full_content_length_char_count 5"];
      }
    }
    class YS extends ES {
      constructor(t) {
        super(), this.content = "", this.fullContentLengthCharCount = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new YS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new YS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new YS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(YS, t, r);
      }
      static $() {
        return ["SelectedGitDiffFromBranchToMain|1 content 9|2 full_content_length_char_count 5"];
      }
    }
    class XS extends ES {
      constructor(t) {
        super(), this.sha = "", this.message = "", this.diff = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XS, t, r);
      }
      static $() {
        return ["SelectedGitCommit|1 sha 9|2 message 9|3 description 9?|4 diff 9"];
      }
    }
    class ZS extends ES {
      constructor(t) {
        super(), this.number = 0, this.url = "", this.folderPath = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZS().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZS().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZS().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZS, t, r);
      }
      static $() {
        return ["SelectedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9|5 summary_json 9?|6 description 9?|7 blob_id 12?"];
      }
    }
    class tB extends ES {
      constructor(t) {
        super(), this.prUrl = "", this.filePath = "", this.startLine = 0, this.endLine = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tB, t, r);
      }
      static $() {
        return ["SelectedGitPRDiffSelection|1 pr_url 9|2 file_path 9|3 start_line 5|4 end_line 5|5 diff_content 9?|6 blob_id 12?"];
      }
    }
    class rB extends ES {
      constructor(t) {
        super(), this.pluginId = "", this.capabilityType = RS.UNSPECIFIED, this.sourcePath = "", this.snapshotToken = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rB, t, r);
      }
      static $() {
        return ["SelectedPluginCapabilityRef|1 plugin_id 9|2 capability_type #0|3 source_path 9|4 snapshot_token 9|5 resolved_commit_sha 9?", RS];
      }
    }