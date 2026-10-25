SelectedAgenticGitActionUpdateBranchParams = class _SelectedAgenticGitActionUpdateBranchParams extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionUpdateBranchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionUpdateBranchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionUpdateBranchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionUpdateBranchParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionUpdateBranchParams|1 base_branch 9?"];
      }
    };
    SelectedAgenticGitActionPullLocallyParams = class _SelectedAgenticGitActionPullLocallyParams extends __protoMessage384 {
      constructor(data) {
        super();
        this.remoteBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitActionPullLocallyParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitActionPullLocallyParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitActionPullLocallyParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitActionPullLocallyParams, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitActionPullLocallyParams|1 remote_branch 9"];
      }
    };
    SelectedAgenticGitAction = class _SelectedAgenticGitAction extends __protoMessage384 {
      constructor(data) {
        super();
        this.params = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedAgenticGitAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedAgenticGitAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedAgenticGitAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedAgenticGitAction, a, b2);
      }
      static $() {
        return ["SelectedAgenticGitAction|2 commit_params #0 params|6 commit_and_push_params #0 params|3 push_params #1 params|7 create_pr_params #1 params|8 create_pr_with_changes_params #0 params|4 fix_merge_conflicts_params #2 params|11 babysit_pr_in_cloud_params #3 params|14 apply_locally_params #4 params|15 checkout_branch_params #4 params|12 create_branch_and_commit_params #0 params|13 create_branch_commit_and_push_params #0 params|16 update_branch_params #5 params|17 create_branch_params #6 params|5 branch_context #7?|9 path_to_template_file 9?|10 path_to_template_dir 9?", SelectedAgenticGitActionCommitParams, SelectedAgenticGitActionPushParams, SelectedAgenticGitActionFixMergeConflictsParams, SelectedAgenticGitActionBabysitPrInCloudParams, SelectedAgenticGitActionPullLocallyParams, SelectedAgenticGitActionUpdateBranchParams, SelectedAgenticGitActionCreateBranchParams, SelectedGitBranchContext];
      }
    };
    SelectedGitBranchContext = class _SelectedGitBranchContext extends __protoMessage384 {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedGitBranchContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedGitBranchContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedGitBranchContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedGitBranchContext, a, b2);
      }
      static $() {
        return ["SelectedGitBranchContext|1 current_branch 9?|2 base_branch 9?|3 agent_branch_prefix 9?"];
      }
    };
    SelectedContext = class _SelectedContext extends __protoMessage384 {
      constructor(data) {
        super();
        this.selectedImages = [];
        this.extraContext = [];
        this.extraContextEntries = [];
        this.files = [];
        this.codeSelections = [];
        this.terminals = [];
        this.terminalSelections = [];
        this.folders = [];
        this.externalLinks = [];
        this.cursorRules = [];
        this.cursorCommands = [];
        this.documentations = [];
        this.uiElements = [];
        this.consoleLogs = [];
        this.gitCommits = [];
        this.pastChats = [];
        this.gitPrDiffSelections = [];
        this.selectedPullRequests = [];
        this.selectedSubagents = [];
        this.selectedVideos = [];
        this.selectedBrowsers = [];
        this.selectedDocuments = [];
        this.selectedSkills = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SelectedContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SelectedContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SelectedContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SelectedContext, a, b2);
      }
      static $() {
        return ["SelectedContext|1 selected_images #0*|2 invocation_context #1?|3 extra_context 9*|16 extra_context_entries #2*|4 files #3*|5 code_selections #4*|6 terminals #5*|7 terminal_selections #6*|8 folders #7*|9 external_links #8*|10 cursor_rules #9*|18 git_diff #10?|11 git_diff_from_branch_to_main #11?|12 cursor_commands #12*|13 documentations #13*|14 ui_elements #14*|15 console_logs #15*|17 git_commits #16*|19 past_chats #17*|20 git_pr_diff_selections #18*|21 selected_pull_requests #19*|22 selected_subagents #20*|23 selected_videos #21*|24 selected_browsers #22*|25 selected_documents #23*|26 selected_skills #24*|27 recent_agents_context #25?|34 selected_agentic_git_action #26?", SelectedImage, InvocationContext, ExtraContextEntry, SelectedFile, SelectedCodeSelection, SelectedTerminal, SelectedTerminalSelection, SelectedFolder, SelectedExternalLink, SelectedCursorRule, SelectedGitDiff, SelectedGitDiffFromBranchToMain, SelectedCursorCommand, SelectedDocumentation, SelectedUIElement, SelectedConsoleLog, SelectedGitCommit, SelectedPastChat, SelectedGitPRDiffSelection, SelectedPullRequest, SelectedSubagent, SelectedVideo, SelectedBrowser, SelectedDocument, AgentSkill, RecentAgentsContext, SelectedAgenticGitAction];
      }
    };
    InvocationContext = class _InvocationContext extends __protoMessage384 {
      constructor(data) {
        super();
        this.data = {
          case: void 0
        };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext, a, b2);
      }
      static $() {
        return ["InvocationContext|1 slack_thread #0 data|2 github_pr #1 data|3 ide_state #2 data|4 microsoft_teams_thread #3 data|10 blob_id 12 data", InvocationContext_SlackThread, InvocationContext_GithubPR, InvocationContext_IdeState, InvocationContext_MicrosoftTeamsThread];
      }
    };
    InvocationContext_SlackThread = class _InvocationContext_SlackThread extends __protoMessage384 {
      constructor(data) {
        super();
        this.thread = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_SlackThread().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_SlackThread().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_SlackThread().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_SlackThread, a, b2);
      }
      static $() {
        return ["InvocationContext.SlackThread|1 thread 9|2 channel_name 9?|3 channel_purpose 9?|4 channel_topic 9?|5 sender_name 9?|6 sender_id 9?|7 sender_type 9?|8 is_directly_addressed 8?"];
      }
    };
    InvocationContext_MicrosoftTeamsThread = class _InvocationContext_MicrosoftTeamsThread extends __protoMessage384 {
      constructor(data) {
        super();
        this.thread = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_MicrosoftTeamsThread().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_MicrosoftTeamsThread().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_MicrosoftTeamsThread().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_MicrosoftTeamsThread, a, b2);
      }
      static $() {
        return ["InvocationContext.MicrosoftTeamsThread|1 thread 9|2 channel_name 9?|3 team_name 9?|4 channel_description 9?|5 team_description 9?"];
      }
    };
    InvocationContext_GithubPR = class _InvocationContext_GithubPR extends __protoMessage384 {
      constructor(data) {
        super();
        this.title = "";
        this.description = "";
        this.comments = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_GithubPR().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_GithubPR().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_GithubPR().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_GithubPR, a, b2);
      }
      static $() {
        return ["InvocationContext.GithubPR|1 title 9|2 description 9|3 comments 9|4 ci_failures 9?|5 code_tour_view #0?", InvocationContext_GithubPR_CodeTourView];
      }
    };
    InvocationContext_GithubPR_CodeTourView = class _InvocationContext_GithubPR_CodeTourView extends __protoMessage384 {
      constructor(data) {
        super();
        this.headSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_GithubPR_CodeTourView().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_GithubPR_CodeTourView().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_GithubPR_CodeTourView().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_GithubPR_CodeTourView, a, b2);
      }
      static $() {
        return ["InvocationContext.GithubPR.CodeTourView|1 head_sha 9|2 current_revision_id 9?|3 visible_section_id 9?|4 visible_step_id 9?|5 path_scope_prefix 9?"];
      }
    };
    InvocationContext_IdeState = class _InvocationContext_IdeState extends __protoMessage384 {
      constructor(data) {
        super();
        this.visibleFiles = [];
        this.recentlyViewedFiles = [];
        this.currentlyViewedPrs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_IdeState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_IdeState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_IdeState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_IdeState, a, b2);
      }
      static $() {
        return ["InvocationContext.IdeState|1 visible_files #0*|2 recently_viewed_files #0*|3 currently_viewed_prs #1*", InvocationContext_IdeState_File, InvocationContext_IdeState_ViewedPullRequest];
      }
    };
    InvocationContext_IdeState_File = class _InvocationContext_IdeState_File extends __protoMessage384 {
      constructor(data) {
        super();
        this.path = "";
        this.totalLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_IdeState_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_IdeState_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_IdeState_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_IdeState_File, a, b2);
      }
      static $() {
        return ["InvocationContext.IdeState.File|1 path 9|2 relative_path 9?|3 cursor_position #0?|4 total_lines 5|5 active_command 9?", InvocationContext_IdeState_File_CursorPosition];
      }
    };
    InvocationContext_IdeState_File_CursorPosition = class _InvocationContext_IdeState_File_CursorPosition extends __protoMessage384 {
      constructor(data) {
        super();
        this.line = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_IdeState_File_CursorPosition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_IdeState_File_CursorPosition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_IdeState_File_CursorPosition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_IdeState_File_CursorPosition, a, b2);
      }
      static $() {
        return ["InvocationContext.IdeState.File.CursorPosition|1 line 5|2 text 9"];
      }
    };
    InvocationContext_IdeState_ViewedPullRequest = class _InvocationContext_IdeState_ViewedPullRequest extends __protoMessage384 {
      constructor(data) {
        super();
        this.number = 0;
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InvocationContext_IdeState_ViewedPullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InvocationContext_IdeState_ViewedPullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InvocationContext_IdeState_ViewedPullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InvocationContext_IdeState_ViewedPullRequest, a, b2);
      }
      static $() {
        return ["InvocationContext.IdeState.ViewedPullRequest|1 number 5|2 url 9|3 title 9?|4 folder_path 9?|5 summary_json 9?|6 description 9?"];
      }
    };