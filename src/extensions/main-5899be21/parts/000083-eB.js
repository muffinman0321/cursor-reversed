class eB extends ES {
      constructor(t) {
        super(), this.name = "", this.content = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eB, t, r);
      }
      static $() {
        return ["SelectedCursorCommand|1 name 9|2 content 9|3 plugin_capability #0?|4 full_path 9?|5 display_name 9?", rB];
      }
    }
    class nB extends ES {
      constructor(t) {
        super(), this.docId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nB, t, r);
      }
      static $() {
        return ["SelectedDocumentation|1 doc_id 9|2 name 9"];
      }
    }
    class sB extends ES {
      constructor(t) {
        super(), this.agentId = "", this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sB, t, r);
      }
      static $() {
        return ["SelectedPastChat|1 agent_id 9|2 name 9"];
      }
    }
    class iB extends ES {
      constructor(t) {
        super(), this.name = "", this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iB, t, r);
      }
      static $() {
        return ["RecentAgent|1 name 9|2 path 9|3 overview 9?"];
      }
    }
    class oB extends ES {
      constructor(t) {
        super(), this.recentAgents = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oB, t, r);
      }
      static $() {
        return ["RecentAgentsContext|1 recent_agents #0*", iB];
      }
    }
    class aB extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aB, t, r);
      }
      static $() {
        return ["CallFrame|1 function_name 9?|2 url 9?|3 line_number 5?|4 column_number 5?"];
      }
    }
    class uB extends ES {
      constructor(t) {
        super(), this.callFrames = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uB, t, r);
      }
      static $() {
        return ["StackTrace|1 call_frames #0*|2 raw_stack_trace 9?", aB];
      }
    }
    class cB extends ES {
      constructor(t) {
        super(), this.message = "", this.timestamp = 0, this.level = "", this.clientName = "", this.sessionId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cB, t, r);
      }
      static $() {
        return ["SelectedConsoleLog|1 message 9|2 timestamp 1|3 level 9|4 client_name 9|5 session_id 9|6 stack_trace #0?|7 object_data_json 9?", uB];
      }
    }
    class lB extends ES {
      constructor(t) {
        super(), this.element = "", this.xpath = "", this.textContent = "", this.extra = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lB, t, r);
      }
      static $() {
        return ["SelectedUIElement|1 element 9|2 xpath 9|3 text_content 9|4 extra 9|5 component 9?|6 component_props_json 9?"];
      }
    }
    class mB extends ES {
      constructor(t) {
        super(), this.name = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mB, t, r);
      }
      static $() {
        return ["SelectedSubagent|1 name 9"];
      }
    }
    class dB extends ES {
      constructor(t) {
        super(), this.browserId = "", this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dB, t, r);
      }
      static $() {
        return ["SelectedBrowser|1 browser_id 9|2 url 9|3 page_title 9?"];
      }
    }
    class fB extends ES {
      constructor(t) {
        super(), this.filesToCommit = [], this.filesToExcludeFromCommit = [], this.shouldStageAllChanges = !1, this.filesToCommitWithStatus = [], this.filesToExcludeFromCommitWithStatus = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionCommitParams|1 files_to_commit 9*|2 files_to_exclude_from_commit 9*|3 should_stage_all_changes 8|4 create_pr_draft 8?|5 files_to_commit_with_status #0*|6 files_to_exclude_from_commit_with_status #0*", hB];
      }
    }
    class pB extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new pB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new pB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new pB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(pB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionCreateBranchParams"];
      }
    }
    class hB extends ES {
      constructor(t) {
        super(), this.path = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new hB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new hB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new hB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(hB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitFileWithStatus|1 path 9|2 status 9?"];
      }
    }
    class gB extends ES {
      constructor(t) {
        super(), this.filesToPush = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new gB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new gB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new gB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(gB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionPushParams|1 files_to_push 9*|2 create_pr_draft 8?"];
      }
    }
    class _B extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new _B().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new _B().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new _B().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(_B, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionFixMergeConflictsParams|1 base_branch 9?|2 pr_url 9?"];
      }
    }
    class yB extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new yB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new yB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new yB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(yB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionBabysitPrInCloudParams|1 base_branch 9?"];
      }
    }
    class wB extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new wB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new wB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new wB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(wB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionUpdateBranchParams|1 base_branch 9?"];
      }
    }
    class JB extends ES {
      constructor(t) {
        super(), this.remoteBranch = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new JB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new JB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new JB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(JB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitActionPullLocallyParams|1 remote_branch 9"];
      }
    }
    class SB extends ES {
      constructor(t) {
        super(), this.params = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new SB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new SB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new SB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(SB, t, r);
      }
      static $() {
        return ["SelectedAgenticGitAction|2 commit_params #0 params|6 commit_and_push_params #0 params|3 push_params #1 params|7 create_pr_params #1 params|8 create_pr_with_changes_params #0 params|4 fix_merge_conflicts_params #2 params|11 babysit_pr_in_cloud_params #3 params|14 apply_locally_params #4 params|15 checkout_branch_params #4 params|12 create_branch_and_commit_params #0 params|13 create_branch_commit_and_push_params #0 params|16 update_branch_params #5 params|17 create_branch_params #6 params|5 branch_context #7?|9 path_to_template_file 9?|10 path_to_template_dir 9?", fB, gB, _B, yB, JB, wB, pB, BB];
      }
    }
    class BB extends ES {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new BB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new BB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new BB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(BB, t, r);
      }
      static $() {
        return ["SelectedGitBranchContext|1 current_branch 9?|2 base_branch 9?|3 agent_branch_prefix 9?"];
      }
    }
    class qB extends ES {
      constructor(t) {
        super(), this.selectedImages = [], this.extraContext = [], this.extraContextEntries = [], this.files = [], this.codeSelections = [], this.terminals = [], this.terminalSelections = [], this.folders = [], this.externalLinks = [], this.cursorRules = [], this.cursorCommands = [], this.documentations = [], this.uiElements = [], this.consoleLogs = [], this.gitCommits = [], this.pastChats = [], this.gitPrDiffSelections = [], this.selectedPullRequests = [], this.selectedSubagents = [], this.selectedVideos = [], this.selectedBrowsers = [], this.selectedDocuments = [], this.selectedSkills = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new qB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new qB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new qB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(qB, t, r);
      }
      static $() {
        return ["SelectedContext|1 selected_images #0*|2 invocation_context #1?|3 extra_context 9*|16 extra_context_entries #2*|4 files #3*|5 code_selections #4*|6 terminals #5*|7 terminal_selections #6*|8 folders #7*|9 external_links #8*|10 cursor_rules #9*|18 git_diff #10?|11 git_diff_from_branch_to_main #11?|12 cursor_commands #12*|13 documentations #13*|14 ui_elements #14*|15 console_logs #15*|17 git_commits #16*|19 past_chats #17*|20 git_pr_diff_selections #18*|21 selected_pull_requests #19*|22 selected_subagents #20*|23 selected_videos #21*|24 selected_browsers #22*|25 selected_documents #23*|26 selected_skills #24*|27 recent_agents_context #25?|34 selected_agentic_git_action #26?", CS, bB, LS, GS, zS, KS, jS, VS, HS, WS, QS, YS, eB, nB, lB, cB, XS, sB, tB, ZS, mB, $S, dB, NS, nS, oB, SB];
      }
    }
    class bB extends ES {
      constructor(t) {
        super(), this.data = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new bB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new bB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new bB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(bB, t, r);
      }
      static $() {
        return ["InvocationContext|1 slack_thread #0 data|2 github_pr #1 data|3 ide_state #2 data|4 microsoft_teams_thread #3 data|10 blob_id 12 data", vB, PB, TB, kB];
      }
    }
    class vB extends ES {
      constructor(t) {
        super(), this.thread = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new vB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new vB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new vB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(vB, t, r);
      }
      static $() {
        return ["InvocationContext.SlackThread|1 thread 9|2 channel_name 9?|3 channel_purpose 9?|4 channel_topic 9?|5 sender_name 9?|6 sender_id 9?|7 sender_type 9?|8 is_directly_addressed 8?"];
      }
    }
    class kB extends ES {
      constructor(t) {
        super(), this.thread = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new kB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new kB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new kB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(kB, t, r);
      }
      static $() {
        return ["InvocationContext.MicrosoftTeamsThread|1 thread 9|2 channel_name 9?|3 team_name 9?|4 channel_description 9?|5 team_description 9?"];
      }
    }
    class PB extends ES {
      constructor(t) {
        super(), this.title = "", this.description = "", this.comments = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new PB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new PB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new PB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(PB, t, r);
      }
      static $() {
        return ["InvocationContext.GithubPR|1 title 9|2 description 9|3 comments 9|4 ci_failures 9?|5 code_tour_view #0?", IB];
      }
    }
    class IB extends ES {
      constructor(t) {
        super(), this.headSha = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new IB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new IB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new IB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(IB, t, r);
      }
      static $() {
        return ["InvocationContext.GithubPR.CodeTourView|1 head_sha 9|2 current_revision_id 9?|3 visible_section_id 9?|4 visible_step_id 9?|5 path_scope_prefix 9?"];
      }
    }
    class TB extends ES {
      constructor(t) {
        super(), this.visibleFiles = [], this.recentlyViewedFiles = [], this.currentlyViewedPrs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new TB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new TB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new TB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(TB, t, r);
      }
      static $() {
        return ["InvocationContext.IdeState|1 visible_files #0*|2 recently_viewed_files #0*|3 currently_viewed_prs #1*", xB, RB];
      }
    }
    class xB extends ES {
      constructor(t) {
        super(), this.path = "", this.totalLines = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xB, t, r);
      }
      static $() {
        return ["InvocationContext.IdeState.File|1 path 9|2 relative_path 9?|3 cursor_position #0?|4 total_lines 5|5 active_command 9?", EB];
      }
    }
    class EB extends ES {
      constructor(t) {
        super(), this.line = 0, this.text = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new EB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new EB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new EB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(EB, t, r);
      }
      static $() {
        return ["InvocationContext.IdeState.File.CursorPosition|1 line 5|2 text 9"];
      }
    }
    class RB extends ES {
      constructor(t) {
        super(), this.number = 0, this.url = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new RB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new RB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new RB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(RB, t, r);
      }
      static $() {
        return ["InvocationContext.IdeState.ViewedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9?|5 summary_json 9?|6 description 9?"];
      }
    }
    class CB extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return "agent.v1.";
      }
    }
    class UB extends CB {
      constructor(t) {
        super(), this.apiKey = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new UB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new UB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new UB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(UB, t, r);
      }
      static $() {
        return ["ApiKeyCredentials|1 api_key 9|2 base_url 9?"];
      }
    }
    class AB extends CB {
      constructor(t) {
        super(), this.apiKey = "", this.baseUrl = "", this.deployment = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new AB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new AB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new AB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(AB, t, r);
      }
      static $() {
        return ["AzureCredentials|1 api_key 9|2 base_url 9|3 deployment 9"];
      }
    }
    class OB extends CB {
      constructor(t) {
        super(), this.accessKey = "", this.secretKey = "", this.region = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new OB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new OB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new OB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(OB, t, r);
      }
      static $() {
        return ["BedrockCredentials|1 access_key 9|2 secret_key 9|3 region 9|4 session_token 9?"];
      }
    }
    class NB extends CB {
      constructor(t) {
        super(), this.modelId = "", this.maxMode = !1, this.parameters = [], this.credentials = {
          case: void 0
        }, this.builtInModel = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new NB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new NB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new NB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(NB, t, r);
      }
      static $() {
        return ["RequestedModel|1 model_id 9|2 max_mode 8|3 parameters #0*|4 api_key_credentials #1 credentials|5 azure_credentials #2 credentials|6 bedrock_credentials #3 credentials|7 built_in_model 8", MB, UB, AB, OB];
      }
    }
    class MB extends CB {
      constructor(t) {
        super(), this.id = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new MB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new MB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new MB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(MB, t, r);
      }
      static $() {
        return ["RequestedModel.ModelParameterValue|1 id 9|2 value 9"];
      }
    }
    const $B = "agent.v1.";
    class DB extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return $B;
      }
    }
    var FB = (0, u.QT)(a.proto3, $B, "AgentMode", [[0, "UNSPECIFIED"], [1, "AGENT"], [2, "ASK"], [3, "PLAN"], [4, "DEBUG"], [5, "TRIAGE"], [7, "MULTITASK"], [8, "CUSTOM"]], 1),
      LB = (0, u.QT)(a.proto3, $B, "BackgroundTaskKind", [[0, "UNSPECIFIED"], [1, "SHELL"], [2, "SUBAGENT"]], 1),
      GB = (0, u.QT)(a.proto3, $B, "BackgroundTaskStatus", [[0, "UNSPECIFIED"], [1, "SUCCESS"], [2, "ERROR"], [3, "ABORTED"]], 1),
      zB = (0, u.QT)(a.proto3, $B, "BackgroundTaskNotificationContext", [[0, "UNSPECIFIED"], [1, "USER_DRIVEN_INTERACTIVE_CHILD"]], 1),
      KB = (0, u.QT)(a.proto3, $B, "SubagentRunStatus", [[0, "UNSPECIFIED"], [1, "RUNNING"], [2, "BACKGROUNDED"], [3, "SUCCESS"], [4, "ERROR"], [5, "ABORTED"]], 1),
      jB = (a.proto3, (0, u.QT)(a.proto3, $B, "CustomModeSource", [[0, "UNSPECIFIED"], [1, "AGENT_SKILL"], [2, "PLUGIN_SKILL"], [3, "REPO_SKILL"], [4, "MANAGED_SKILL"]], 1)),
      VB = (0, u.QT)(a.proto3, $B, "SimulatedMsgReason", [[0, "UNSPECIFIED"], [1, "PLAN_EXECUTION"], [2, "COMMIT_REMINDER"], [3, "BACKGROUND_TASK_COMPLETION"], [4, "DIFF_TAB_COMMIT"], [5, "DIFF_TAB_COMMIT_AND_PUSH"], [6, "DIFF_TAB_PUSH"], [7, "DIFF_TAB_CREATE_PR"], [8, "DIFF_TAB_FIX_MERGE_CONFLICTS"], [9, "USER_SENT_TO_SUBAGENT"], [10, "USER_INTERRUPTED_SUBAGENT"], [11, "USER_QUEUED_TO_SUBAGENT"], [12, "BABYSIT_PR_IN_CLOUD"], [13, "CI_PANEL_INVESTIGATE_FAILURE"], [14, "MULTITASK"], [15, "BUILD_IN_PARALLEL"], [16, "MULTITASK_SPLIT_PRS"], [17, "APPLY_LOCALLY"], [18, "CHECKOUT_BRANCH"], [19, "DIFF_TAB_UPDATE_BRANCH"], [20, "PR_TAB_BUGBOT_FIX"], [22, "RUN_BUGBOT_REVIEW"], [23, "RUN_SECURITY_REVIEW"], [24, "FSD_APPLY_FINDING"], [25, "FSD_UNDO_FINDING"], [26, "FSD_START"], [27, "FSD_PR_INTERRUPT"], [28, "SUBSCRIPTION"], [29, "DIFF_TAB_CREATE_BRANCH"], [30, "AGENT_STORE_CONFLICT"], [31, "GOAL_CONTINUATION"], [32, "PROJECT_KICKOFF"], [33, "MARKDOWN_PROMPT_BUTTON"], [34, "USER_QUICK_ACTION"], [35, "INTERACTION_RESPONSE"]], 1),
      HB = (0, u.QT)(a.proto3, $B, "SubscriptionSource", [[0, "UNSPECIFIED"], [1, "SLACK"], [2, "GITHUB"], [3, "LINEAR"], [4, "ORIGIN"], [5, "FACTORY"]], 1),
      WB = (0, u.QT)(a.proto3, $B, "ThinkingStyle", [[0, "UNSPECIFIED"], [1, "DEFAULT"], [2, "CODEX"], [3, "GPT5"]], 1),
      QB = (0, u.QT)(a.proto3, $B, "ResponseComparisonDisplayOrder", [[0, "UNSPECIFIED"], [1, "PARENT_FIRST"], [2, "ALTERNATE_FIRST"]], 1),
      YB = (0, u.QT)(a.proto3, $B, "ResponseComparisonSkipReason", [[0, "UNSPECIFIED"], [1, "ALTERNATE_TOOL_CALL"], [2, "INFERENCE_ERROR"], [3, "TIMEOUT"], [4, "CANCELLED"]], 1);
    class XB extends DB {
      constructor(t) {
        super(), this.description = "", this.prompt = "", this.attachments = [], this.mode = dn.UNSPECIFIED, this.respondingToMessageIds = [], this.environment = cn.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new XB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new XB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new XB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(XB, t, r);
      }
      static $() {
        return ["TaskArgs|1 description 9|2 prompt 9|3 subagent_type #0|4 model 9?|5 resume 9?|6 agent_id 9?|7 attachments 9*|8 mode #1|9 responding_to_message_ids 9*|10 environment #2|11 machine #3?", fn, dn, cn, ZB];
      }
    }
    class ZB extends DB {
      constructor(t) {
        super(), this.machine = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ZB().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ZB().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ZB().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ZB, t, r);
      }
      static $() {
        return ["TargetMachine|1 same_machine #0 machine|2 new_cloud_vm #1 machine|3 self_hosted_worker #2 machine|4 self_hosted_pool #3 machine", tq, rq, eq, nq];
      }
    }
    class tq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new tq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new tq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new tq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(tq, t, r);
      }
      static $() {
        return ["SameMachineTarget"];
      }
    }
    class rq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new rq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new rq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new rq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(rq, t, r);
      }
      static $() {
        return ["NewCloudVmTarget|1 environment_build_id 9?|2 base_branch 9?"];
      }
    }
    class eq extends DB {
      constructor(t) {
        super(), this.workerId = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new eq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new eq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new eq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(eq, t, r);
      }
      static $() {
        return ["SelfHostedWorkerTarget|1 worker_id 9"];
      }
    }
    class nq extends DB {
      constructor(t) {
        super(), this.labels = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new nq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new nq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new nq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(nq, t, r);
      }
      static $() {
        return ["SelfHostedPoolTarget|1 pool 9?|2 labels #0*", sq];
      }
    }
    class sq extends DB {
      constructor(t) {
        super(), this.key = "", this.value = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new sq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new sq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new sq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(sq, t, r);
      }
      static $() {
        return ["SelfHostedWorkerLabel|1 key 9|2 value 9"];
      }
    }
    class iq extends DB {
      constructor(t) {
        super(), this.conversationSteps = [], this.isBackground = !1, this.backgroundReason = ln.UNSPECIFIED, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new iq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new iq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new iq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(iq, t, r);
      }
      static $() {
        return ["TaskSuccess|1 conversation_steps #0*|2 agent_id 9?|3 is_background 8|4 duration_ms 4?|5 result_suffix 9?|6 background_reason #1|7 transcript_path 9?", Bq, ln];
      }
    }
    class oq extends DB {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new oq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new oq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new oq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(oq, t, r);
      }
      static $() {
        return ["TaskError|1 error 9"];
      }
    }
    class aq extends DB {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new aq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new aq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new aq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(aq, t, r);
      }
      static $() {
        return ["TaskResult|1 success #0 result|2 error #1 result", iq, oq];
      }
    }
    class uq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new uq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new uq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new uq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(uq, t, r);
      }
      static $() {
        return ["TaskToolCall|1 args #0|2 result #1|3 cloud_agent_bc_id 9?", XB, aq];
      }
    }
    class cq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new cq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new cq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new cq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(cq, t, r);
      }
      static $() {
        return ["TaskToolCallDelta|1 interaction_update #0", Tv];
      }
    }
    class lq extends DB {
      constructor(t) {
        super(), this.path = "", this.branchName = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new lq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new lq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new lq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(lq, t, r);
      }
      static $() {
        return ["SetActiveBranchArgs|1 path 9|2 branch_name 9"];
      }
    }
    class mq extends DB {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new mq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new mq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new mq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(mq, t, r);
      }
      static $() {
        return ["SetActiveBranchSuccess"];
      }
    }
    class dq extends DB {
      constructor(t) {
        super(), this.error = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new dq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new dq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new dq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(dq, t, r);
      }
      static $() {
        return ["SetActiveBranchError|1 error 9"];
      }
    }
    class fq extends DB {
      constructor(t) {
        super(), this.result = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new fq().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new fq().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new fq().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(fq, t, r);
      }
      static $() {
        return ["SetActiveBranchResult|1 success #0 result|2 error #1 result", mq, dq];
      }
    }