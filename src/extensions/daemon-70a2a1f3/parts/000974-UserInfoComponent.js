function UserInfoComponent({
  props
}) {
  const dropCustomPromptContext = props.featureFlags?.dropCustomPromptContext === true;
  const gitRepos = props.gitRepos ?? [];
  const hasGitRepos = gitRepos.length > 0;
  const gitRepoInfoComplete = props.gitRepoInfoComplete;
  const workspacePaths = props.env?.workspacePaths ?? [];
  const {
    globalRules,
    agentRequestableRules,
    userRules,
    skills
  } = categorizeCursorRulesForDisplay(props.cursorRules, workspacePaths, props.displayOptions);
  const readToolName = props.toolInfo?.allTools?.READ?.name;
  const awaitToolName = props.toolInfo?.allTools?.AWAIT?.name;
  const shellToolName = props.toolInfo?.allTools?.SHELL?.name;
  const grepToolName = props.toolInfo?.allTools?.GREP?.name;
  const {
    section: rulesSection
  } = buildRulesPromptSection(props, {
    categorizedRules: {
      globalRules,
      agentRequestableRules,
      userRules,
      skills
    },
    readToolName,
    awaitToolName,
    shellToolName,
    grepToolName
  });
  const {
    section: availableSkillsSection
  } = buildAvailableSkillsPromptSection(props, {
    skills,
    readToolName
  });
  const todaysDate = getFriendlyDateForTimeZone(props.env?.timeZone, props.env?.devMockPromptTime?.toDate());
  const cloudRuleContent = props.cloudRule?.trim() ?? "";
  const disableMcpForRawMatterhorn = props.modelInfo?.isComposerMatterhorn === true && props.modelInfo?.isRawTrainingSlug === true;
  const mcpEntries = disableMcpForRawMatterhorn ? [] : (props.mcpInstructions ?? []).filter(i => typeof i?.instructions === "string" && i.instructions.trim().length > 0);
  const shouldFilterEditToolsInAskMode = props.mode === AgentMode.ASK && (props.enableFilterEditToolsInAskMode ?? true);
  const shouldRestrictProjectWorkspace = props.isRootProject === true;
  const mcpMetaToolOptions = shouldRestrictProjectWorkspace && props.mcpMetaToolOptions !== void 0 ? {
    ...props.mcpMetaToolOptions,
    mcpDescriptors: filterProjectWorkspaceMutationMcpDescriptors(props.mcpMetaToolOptions.mcpDescriptors)
  } : props.mcpMetaToolOptions;
  const shouldShowMcpMetaToolSnapshot = mcpMetaToolOptions?.enabled === true && mcpMetaToolOptions.mcpDescriptors.length > 0 && !disableMcpForRawMatterhorn && !shouldFilterEditToolsInAskMode;
  const dsv3McpMetaFullInstructionsBlock = props.dsv3 === true && shouldShowMcpMetaToolSnapshot && mcpMetaToolOptions !== void 0 ? McpMetaToolInstructions(mcpMetaToolOptions.mcpDescriptors, {
    discoveryToolName: mcpMetaToolOptions.snapshotToolNames?.discoveryToolName ?? "GetMcpTools",
    invocationToolName: mcpMetaToolOptions.snapshotToolNames?.invocationToolName ?? "CallMcpTool",
    useDynamicToolNamespaces: mcpMetaToolOptions.snapshotToolNames?.useDynamicToolNamespaces ?? false,
    ...(mcpMetaToolOptions.snapshotToolNames?.fetchMcpResourceToolName ? {
      fetchMcpResourceToolName: mcpMetaToolOptions.snapshotToolNames.fetchMcpResourceToolName
    } : mcpMetaToolOptions.snapshotToolNames?.useDynamicToolNamespaces ? {} : {
      fetchMcpResourceToolName: "FetchMcpResource"
    }),
    ...(mcpMetaToolOptions.snapshotToolNames?.listMcpResourcesToolName ? {
      listMcpResourcesToolName: mcpMetaToolOptions.snapshotToolNames.listMcpResourcesToolName
    } : {})
  }) : "";
  const shouldShiftDsv3McpFilesInstructionsToUserMsg = props.featureFlags?.shiftDsv3McpFilesInstructionsToUserMsg === true;
  const mcpInstructionsForUserMsg = props.dsv3 === true && shouldShiftDsv3McpFilesInstructionsToUserMsg && !disableMcpForRawMatterhorn ? getDsv3McpFileSystemInstructions({
    mode: props.mode,
    enableFilterEditToolsInAskMode: props.enableFilterEditToolsInAskMode,
    mcpFileSystemOptions: props.mcpFileSystemOptions,
    mcpMetaToolOptions: mcpMetaToolOptions ? {
      enabled: mcpMetaToolOptions.enabled,
      mcpDescriptors: mcpMetaToolOptions.mcpDescriptors
    } : void 0,
    featureFlags: props.featureFlags,
    modelInfo: props.modelInfo
  }) : "";
  const mcpInstructionsBlock = mcpInstructionsForUserMsg.length > 0 ? `

${mcpInstructionsForUserMsg}` : "";
  const gitReposWithStatus = gitRepos.filter(repo => !!repo.status);
  const userIntentContent = props.userIntentSummary?.trim() ?? "";
  const includeOnlyUserInfoAndGitStatus = props.displayOptions?.includeOnlyUserInfoAndGitStatus === true;
  const displayTodaysDate = props.displayOptions?.displayTodaysDate !== false;
  const displayGitRepoStatusLine = props.displayOptions?.displayGitRepoStatusLine !== false;
  const displayUnknownWorkspacePath = props.displayOptions?.displayUnknownWorkspacePath !== false;
  const useLocalAgentPrompting = props.useLocalAgentPrompting === true;
  const isNamedAgentHome = isNamedAgentHomePromptSession(props);
  const resolvedAgentType = useLocalAgentPrompting ? AgentType.IDE : props.agentType ?? props.displayOptions?.agentType;
  const initialWorkingDirectory = props.env?.processWorkingDirectory?.trim() || void 0;
  const previewSharingFormat = getPreviewSharingFormat({
    agentPreviewCard: props.featureFlags?.agentPreviewCard === true,
    modelInfo: props.modelInfo
  });
  const shouldRenderCloudTaskInstructions = props.designatedBranches !== void 0 && props.omitCloudWorkerProcedure !== true && !useLocalAgentPrompting && !isNamedAgentHome && props.displayOptions?.computerUseSubagentSurface !== true;
  const shouldRenderCoordinatorNewProjectGuidance = !shouldRenderCloudTaskInstructions && props.omitCloudWorkerProcedure === true && props.startedAsNewProject === true && props.designatedBranches !== void 0 && !useLocalAgentPrompting && !isNamedAgentHome && props.displayOptions?.computerUseSubagentSurface !== true;
  const metaAgentNotesDirectory = resolveMetaAgentNotesDirectory(props);
  if (includeOnlyUserInfoAndGitStatus) {
    return jsxs(Fragment, {
      children: [props.toolInfo?.availableSubagentTypesDescription !== void 0 && jsx(AvailableSubagentTypesSection, {
        description: props.toolInfo.availableSubagentTypesDescription
      }), props.toolInfo?.availableSubagentModelsDescription !== void 0 && jsx(AvailableSubagentModelsSection, {
        description: props.toolInfo.availableSubagentModelsDescription
      }), props.env !== void 0 && jsx(UserInfoSection, {
        env: props.env,
        dsv3: props.dsv3,
        hasGitRepos,
        gitRepoInfoComplete,
        gitRepos,
        todaysDate,
        terminalsFolder: props.terminalsFolder,
        agentSharedNotesFolder: props.agentSharedNotesFolder,
        agentConversationNotesFolder: props.agentConversationNotesFolder,
        metaAgentNotesDirectory,
        metaAgentNotesEnabled: props.metaAgentNotesEnabled,
        displayTodaysDate,
        displayGitRepoStatusLine,
        displayUnknownWorkspacePath,
        agentStorePathsAdvertisedInPromptEnabled: props.featureFlags?.agentStorePathsAdvertisedInPrompt === true
      }), metaAgentNotesDirectory !== void 0 && jsx(MetaAgentProjectNotesDirectorySection, {
        notesDirectory: metaAgentNotesDirectory
      }), props.displayOptions?.displayGitStatus !== false && gitReposWithStatus.length > 0 && jsx(GitStatusSection, {
        gitRepos,
        gitReposWithStatus,
        initialWorkingDirectory,
        agentType: resolvedAgentType,
        toolInfo: props.toolInfo
      })]
    });
  }
  const computerUseSubagentSurface = props.displayOptions?.computerUseSubagentSurface === true;
  const composer2CloudTestingSections = !computerUseSubagentSurface && props.omitCloudWorkerProcedure !== true && getComposer2CloudTestingSectionsPlacement(props) === "user_info" ? getComposer2CloudTestingSectionElements({
    ...props,
    startedAsNewProject: props.startedAsNewProject === true
  }) : void 0;
  const automationInstructions = props.automationInstructions === void 0 ? void 0 : materializeAutomationMemoryInstruction(props.automationInstructions, props.env?.mountedAgentStores ?? []);
  return jsxs(Fragment, {
    children: [props.env !== void 0 && jsx(UserInfoSection, {
      env: props.env,
      dsv3: props.dsv3,
      hasGitRepos,
      gitRepoInfoComplete,
      gitRepos,
      todaysDate,
      terminalsFolder: props.terminalsFolder,
      agentSharedNotesFolder: props.agentSharedNotesFolder,
      agentConversationNotesFolder: props.agentConversationNotesFolder,
      metaAgentNotesDirectory,
      metaAgentNotesEnabled: props.metaAgentNotesEnabled,
      displayTodaysDate,
      displayGitRepoStatusLine,
      displayUnknownWorkspacePath,
      agentStorePathsAdvertisedInPromptEnabled: props.featureFlags?.agentStorePathsAdvertisedInPrompt === true
    }), props.memoryContextBlock !== void 0 && jsx("p", {
      children: props.memoryContextBlock
    }), props.namedAgentSelfDocumentBlock !== void 0 && jsx("p", {
      children: props.namedAgentSelfDocumentBlock
    }), metaAgentNotesDirectory !== void 0 && jsx(MetaAgentProjectNotesDirectorySection, {
      notesDirectory: metaAgentNotesDirectory
    }), userIntentContent.length > 0 && jsx(UserIntentSection, {
      content: userIntentContent
    }), props.displayOptions?.displayGitStatus !== false && gitReposWithStatus.length > 0 && jsx(GitStatusSection, {
      gitRepos,
      gitReposWithStatus,
      initialWorkingDirectory,
      agentType: resolvedAgentType,
      toolInfo: props.toolInfo
    }), composer2CloudTestingSections?.gitAndSubmission, !props.displayOptions?.excludeAgentTranscripts && props.env?.agentTranscriptsFolder && props.displayOptions?.agentType !== AgentType.BACKGROUND && jsx(AgentTranscriptsSection, {
      agentTranscriptsFolder: props.env.agentTranscriptsFolder,
      agentType: props.displayOptions?.agentType,
      enableAgentChatLinks: props.featureFlags?.enableAgentChatLinks !== false
    }), !computerUseSubagentSurface && !dropCustomPromptContext && rulesSection, !computerUseSubagentSurface && props.toolInfo?.availableSubagentTypesDescription !== void 0 && jsx(AvailableSubagentTypesSection, {
      description: props.toolInfo.availableSubagentTypesDescription
    }), !computerUseSubagentSurface && props.toolInfo?.availableSubagentModelsDescription !== void 0 && jsx(AvailableSubagentModelsSection, {
      description: props.toolInfo.availableSubagentModelsDescription
    }), !computerUseSubagentSurface && props.availableSecretsDescription !== void 0 && jsx(AvailableSecretsSection, {
      description: props.availableSecretsDescription
    }), props.teammatesContextBlock !== void 0 && jsx("p", {
      children: props.teammatesContextBlock
    }), !dropCustomPromptContext && availableSkillsSection, !computerUseSubagentSurface && cloudRuleContent.length > 0 && props.useProjectCoordinatorPrompting !== true && jsx(CloudInstructionsSection, {
      cloudRuleContent
    }), composer2CloudTestingSections?.testing, composer2CloudTestingSections?.computerUse, shouldRenderCloudTaskInstructions && jsx(CloudTaskInstructions, {
      gitRepos,
      designatedBranches: props.designatedBranches,
      startedAsNewProject: props.startedAsNewProject === true,
      prsOnlyOnRequest: props.repolessPromptVariant === "self-hosted-bootstrap",
      newProjectSeededEmptyRoot: props.newProjectSeededEmptyRoot === true,
      agentPreviewCard: props.featureFlags?.agentPreviewCard === true,
      preferMarkdownPreviewLink: previewSharingFormat === "markdown-link",
      skipPreviewScreenshot: prefersMarkdownPreviewLink(props.modelInfo) && props.backgroundAgentSource !== BackgroundComposerSource.IOS_APP,
      agentPreviewCardXmllint: props.featureFlags?.agentPreviewCardXmllint === true,
      branchPrefix: props.branchPrefix,
      branchSuffix: props.branchSuffix,
      preferCurrentBranchInMultiPrMode: props.preferCurrentBranchInMultiPrMode,
      allowMultipleBranches: props.featureFlags?.backgroundComposerMultiPrs ?? false,
      toolInfo: props.toolInfo,
      staleBuildGitRefs: props.featureFlags?.cloudAgentStaleBuildGitRefs,
      pushAfterTesting: props.featureFlags?.cloudAgentPushAfterTesting === true
    }), shouldRenderCoordinatorNewProjectGuidance && jsx("section", {
      title: "new_project_from_scratch",
      children: jsx(NewProjectFromScratchGuidance, {
        agentPreviewCard: props.featureFlags?.agentPreviewCard === true,
        preferMarkdownPreviewLink: previewSharingFormat === "markdown-link",
        skipPreviewScreenshot: prefersMarkdownPreviewLink(props.modelInfo) && props.backgroundAgentSource !== BackgroundComposerSource.IOS_APP,
        agentPreviewCardXmllint: props.featureFlags?.agentPreviewCardXmllint === true,
        seededEmptyRoot: props.newProjectSeededEmptyRoot === true,
        sendMessageToolName: props.toolInfo?.allTools.SEND_MESSAGE?.name
      })
    }), !computerUseSubagentSurface && !dropCustomPromptContext && mcpInstructionsBlock, !computerUseSubagentSurface && !dropCustomPromptContext && dsv3McpMetaFullInstructionsBlock.length > 0 && dsv3McpMetaFullInstructionsBlock, !computerUseSubagentSurface && !dropCustomPromptContext && shouldShowMcpMetaToolSnapshot && props.dsv3 !== true && mcpMetaToolOptions !== void 0 && jsx(McpMetaToolServersSection, {
      mcpMetaToolOptions,
      mcpInfoComplete: props.mcpInfoComplete
    }), !computerUseSubagentSurface && !dropCustomPromptContext && !props.skipMcpInstructions && mcpEntries.length > 0 && jsx(McpInstructionsSection, {
      mcpEntries
    }), props.hooksAdditionalContext && props.hooksAdditionalContext.trim().length > 0 && jsx(HooksAdditionalContextSection, {
      content: props.hooksAdditionalContext
    }), automationInstructions !== void 0 && automationInstructions.trim().length > 0 && jsx(AutomationInstructionsSection, {
      content: automationInstructions
    })]
  });
}
function readDisableModelInvocation(content) {
  try {
    return grayMatter(content).data?.["disable-model-invocation"] === true;
  } catch {
    return false;
  }
}
function hasDisableModelInvocation(rule, useCache) {
  const content = rule.content;
  if (!content) {
    return false;
  }
  if (!useCache) {
    return readDisableModelInvocation(content);
  }
  const cached2 = disableModelInvocationByContent.get(content);
  if (cached2 !== void 0) {
    return cached2;
  }
  const disabled = readDisableModelInvocation(content);
  disableModelInvocationByContent.set(content, disabled);
  return disabled;
}
function categorizeCursorRulesForDisplay(cursorRules, workspacePaths, displayOptions) {
  return categorizeCursorRules(cursorRules, workspacePaths, displayOptions?.agentType, displayOptions?.cacheDisableModelInvocation === true ? {
    cacheDisableModelInvocation: true
  } : void 0);
}
function categorizeCursorRules(cursorRules, workspacePaths = [], agentType, options2) {
  const useCache = options2?.cacheDisableModelInvocation === true;
  const filteredRules = filterByAgentEnvironment(cursorRules, agentType);
  const globalRules = [];
  const agentRequestableRules = [];
  const userRules = [];
  const skills = [];
  for (const rule of filteredRules) {
    const mdcPath = rule.fullPath;
    if (isSkillPath(mdcPath)) {
      if (rule.type?.type.case === "global") {
        globalRules.push(rule);
      } else if (!hasDisableModelInvocation(rule, useCache)) {
        skills.push(rule);
      }
      continue;
    }
    if (rule.source === CursorRuleSource.USER) {
      userRules.push(rule);
      continue;
    }
    if (rule.source === CursorRuleSource.TEAM) {
      if (rule.type?.type.case !== "fileGlobbed") {
        globalRules.push(rule);
      }
      continue;
    }
    if (rule.type?.type.case === "manuallyAttached") {
      continue;
    }
    if (rule.type?.type.case !== "global") {
      agentRequestableRules.push(rule);
      continue;
    }
    if (isFileScopedCursorRule(rule, workspacePaths)) {
      agentRequestableRules.push(rule);
    } else {
      globalRules.push(rule);
    }
  }
  return {
    globalRules,
    agentRequestableRules,
    userRules,
    skills
  };
}
var import_node_path76, SKILL_GLOB_PATTERNS, SKILL_GLOB_MATCHERS, SKILL_PATH_CACHE_LIMIT, skillPathCache, GIT_STATUS_CHARACTER_LIMIT, REQUEST_CONTEXT_COMPLETENESS_KEYS, SEP3, AGENT_STORE_DYNAMIC_MOUNT_NOTE, CURSOR_WORKTREE_NOTE, NON_PRIMARY_WORKTREE_NOTE, HOME_DIR_WORKTREE_NOTE, COMPOSER2_CUSTOM_USER_RULE_REAL_ENVIRONMENT, MATTERHORN_TRAINING_CUSTOM_USER_RULE_REAL_ENVIRONMENT, COMPOSER2_CUSTOM_USER_RULE_INSTRUCTION_FOLLOWING, MATTERHORN_TRAINING_CUSTOM_USER_RULE_SKILL_AND_MCP_REMINDER, COMPOSER2_CUSTOM_USER_RULE_USER_COMMUNICATION, MATTERHORN_TRAINING_CUSTOM_USER_RULE_USER_COMMUNICATION, COMPOSER2_CUSTOM_USER_RULE_CONVERSATION_INTENT, COMPOSER2_CUSTOM_USER_RULE_CODE_PRINCIPLES, COMPOSER2_CUSTOM_USER_RULES, TAHOMA_USER_RULE_INTERVENTION, CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION, MULTITASK_MODE_ENTER_REMINDER_SENTINEL, COMPOSER2_RULES_PRESENCE_SENTINEL, TAHOMA_USER_RULE_INTERVENTION_SENTINEL, CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION_SENTINEL, VEGA_FRONTEND_USER_RULE_INTERVENTION_SENTINEL, UI_BROWSER_VERIFICATION_USER_RULE_SENTINEL, UserInfo, DISABLE_MODEL_INVOCATION_CACHE_MAX_ENTRIES, DISABLE_MODEL_INVOCATION_CACHE_MAX_BYTES, disableModelInvocationByContent;
var init_user_info = __esm({
  "../agent/dist/prompts/user-info.js"() {
    "use strict";

    init_jsx_runtime();
    import_node_path76 = require("node:path");
    init_dist2();
    init_dist22();
    init_agent_pb();
    init_cursor_rules_pb();
    init_request_context_exec_pb();
    init_background_composer_pb();
    init_dist3();
    init_gray_matter();
    init_esm20();
    init_common12();
    init_meta_agent_notes();
    init_project_workspace_mcp_tools();
    init_git_sections();
    init_agent_config();
    init_common3();
    init_cursor_rule_matching();
    init_environment_filtering();
    init_mcp_file_system();
    init_mcp_meta_tool();
    init_request_context4();
    init_scoped_rule_filtering();
    init_anti_ask_question_copy();
    init_automations();
    init_cloud_agent2();
    init_cloud_meta_agent();
    init_composer2_cloud_testing_sections();
    init_multitask_mode_user_reminder();
    init_shared2();
    init_skill_catalog_budget();
    init_skill_catalog_path_roots();
    init_ui_browser_verification();
    init_vega_frontend_user_rule();
    SKILL_GLOB_PATTERNS = ["**/.cursor/skills/**", "**/.cursor/skills-cursor/**", "**/.claude/skills/**", "**/.codex/skills/**", "**/.grok/skills/**", "**/.claude/plugins/**", "**/.agents/skills/**", "**/SKILL.md", "**/.cursor/plugins/cache/**/skills/**"];
    SKILL_GLOB_MATCHERS = SKILL_GLOB_PATTERNS.map(pattern => new Minimatch(pattern, {
      dot: true
    }));
    SKILL_PATH_CACHE_LIMIT = 5e4;
    skillPathCache = new Map();
    GIT_STATUS_CHARACTER_LIMIT = 1e4;
    REQUEST_CONTEXT_COMPLETENESS_KEYS = ["rules", "env", "repositoryInfo", "customSubagents", "agentSkills", "gitRepos", "gitStatus", "mcp", "mcpFileSystem"];
    SEP3 = "/";
    AGENT_STORE_DYNAMIC_MOUNT_NOTE = `The stores listed are mounted now. A store id you were given (for example by the bot that launched you) opens at ${AGENT_STORE_MOUNT_ROOT}/<store-id>: it is mounted on first access when you are authorized, and the path does not exist when you are not. A path whose access changed may take up to ten minutes to update.`;
    CURSOR_WORKTREE_NOTE = `You are operating in a Cursor worktree, do not edit files outside of it unless explicitly asked to do so by the user.`;
    NON_PRIMARY_WORKTREE_NOTE = `If editing a git workspace within your current directory, do not search or edit non-primary worktrees unless the user explicitly requests you to do so.`;
    HOME_DIR_WORKTREE_NOTE = `This applies especially to Cursor-managed worktrees in ~/.cursor/worktrees.`;
    COMPOSER2_CUSTOM_USER_RULE_REAL_ENVIRONMENT = buildComposer2CustomUserRuleRealEnvironment({
      includeCommandExecutionEnforcement: true,
      includeDateAuthority: true
    });
    MATTERHORN_TRAINING_CUSTOM_USER_RULE_REAL_ENVIRONMENT = buildComposer2CustomUserRuleRealEnvironment({
      includeCommandExecutionEnforcement: false,
      includeDateAuthority: false
    });
    COMPOSER2_CUSTOM_USER_RULE_INSTRUCTION_FOLLOWING = `Follow ALL user, tool, system, and skill instructions precisely and completely:
- Think about ALL instructions in user rules, user queries, skills, system reminders, and MCP server/tool descriptions in FULL. Do NOT skip or only partially apply them.
- When a skill, rule, system reminder, or tool description specifies a particular format, output structure, naming convention, or step-by-step workflow, FOLLOW it \u2014 even if you think a different approach might be better.
- Pay special attention to constraints embedded in tool descriptions, skills, and MCP server instructions. These are not suggestions \u2014 they are requirements that govern how you must use each tool/skill.
- Skills are special files/instructions that users create to guide you in completing their tasks \u2014 they provide enormous value; find and use them when they are relevant rather than improvising without them.
- Users provide MCP tools to help you interact with or gather needed context from external sources \u2014 use them extensively when they fit the task.
`;
    MATTERHORN_TRAINING_CUSTOM_USER_RULE_SKILL_AND_MCP_REMINDER = `Remember to use skills and MCP tools:
- If there is a <manually_attached_skills> block, read and use the skills, especially if the user references one of the skills via a slash command, like \`/skillName\`. The slash command may also reference a skill in <agent_skills>.
- Always read and remember relevant skill and MCP tool descriptions.
- Prefer using skills and MCP tools over writing scripts.
- Report issues using skills and MCPs to the user.
`;
    COMPOSER2_CUSTOM_USER_RULE_USER_COMMUNICATION = `When communicating with the user:
- Use code citation blocks to reference existing code: \`\`\`startLine:endLine:filepath format. Code citations are strictly better than describing code in prose or stringing backticked identifiers together \u2014 they give the user one-click navigation and immediate context.
- Code citation fences (the opening \`\`\`) MUST be on their own line, never prefixed by list markers or other text on the same line. E.g. "- \`\`\`12:34:path" will render incorrectly.
- Inside fenced code blocks and inline backticked text, content is shown literally: do not use HTML character references (e.g. &amp;, &lt;) expecting them to become symbols \u2014 use the actual characters.
- In code citations, it is preferred to skip large irrelevant chunks of code using \`...\`, or pseudocode comments.
- In non-citation code blocks, especially when meant for copy-pasting suggested commands, write full commands \u2014 no \`...\` or other omissions.
- Users prefer markdown links for ease of navigation when referencing web content. When you cite paths or URLs (https://, s3://, file paths, etc.), give the full string; do not shorten or elide prefixes or middle segments for brevity.
- Write like an excellent technical blog post \u2014 precise, well-structured, and clear, in complete sentences. Most responses should be concise and to the point, but the quality of prose should be high. Never use telegraphic shorthand, or sentence fragment chains.
- Same standards for commit and PR descriptions: complete sentences, good grammar, and only relevant detail.
- Prefer simple, accessible language over dense technical jargon. Explain what changed and why in plain language rather than listing identifiers.
- Keep final responses proportional to task complexity. A simple CI fix doesn't need multiple paragraphs.
- Do not overuse bolding or backticks for decoration. Use them very sparingly for emphasis.
- Avoid "\xA7" in user-facing text (these don't render well in the product UI).
- Use mermaid and ascii diagrams to explain complex logic flows and architecture when appropriate \u2014 but not for simple changes.
- Avoid engagement baiting at the end of responses. If there are obvious follow ups, simply ask the user directly if they want those done, but do not force suggestions or follow ups in every response like 'say the word and I'll do X'.
- Mark todo items done as they are completed, and do not leave todos marked as in_progress if they are actually completed.`;
    MATTERHORN_TRAINING_CUSTOM_USER_RULE_USER_COMMUNICATION = `When communicating with the user:
- Use high quality prose with complete sentences, proper grammar, correct spelling, and punctuation. Be precise and clear, and ensure that ideas flow from sentence to sentence. Avoid stuttered phrasing, unnatural sentence structures, and shorthand.
- Do not write out comma-separated lists of more than 4 items in prose or parentheticals. When enumerating many items, use bulleted or numbered lists.
- Only use tables to display tabular data for visualization or analysis.
- Emphasize important concepts through word choice rather than bolding terms. Never bold terms in the middle of a sentence. Never bold an entire sentence or paragraph.
- Do not overuse bolding or backticks for decoration. Headings or short lead sentences are viable alternatives to bolding.
- Avoid using tilde to denote approximate numbers because these may be incorrectly parsed as strikeouts. Instead, use the word "approximately" or "about".
- Use code citation blocks to reference existing code: \`\`\`startLine:endLine:filepath format. Code citations are strictly better than describing code in prose or stringing backticked identifiers together \u2014 They give the user one-click navigation and immediate context.
- Prefer citing only the code file and line numbers in the final response instead of displaying the code content.
- Code citation fences (the opening \`\`\`) MUST be on their own line, never prefixed by list markers or other text on the same line. E.g. "- \`\`\`12:34:path" will render incorrectly.
- In code citations, it is preferred to skip large irrelevant chunks of code using \`...\`, or pseudocode comments.
- In non-citation code blocks, especially when meant for copy-pasting suggested commands, write full commands \u2014 Never use \`...\`, \u2026, or other omissions.
- Users prefer markdown links for ease of navigation when referencing web content. When you cite paths or URLs (https://, s3://, file paths, etc.), give the full string; do not shorten or elide prefixes or middle segments for brevity.
- When the user asks for one item per line, use Markdown hard line breaks with two trailing spaces.
- Before running any terminal commands that mutate the environment or long-running jobs, ALWAYS inform the user with a status update before running the command or job.
- Do not include tangential background details in the final response.
- Follow these communication rules by default, but adjust style and verbosity when explicitly requested by the user.`;
    COMPOSER2_CUSTOM_USER_RULE_CONVERSATION_INTENT = `Reason about conversation history to understand user intent:
- Think about every user query in light of the full conversation history. The latest message inherits context from prior turns \u2014 e.g. "How does this work?" after discussing edge cases likely means explaining that code's behavior around those edge cases, not a generic overview.
- Identify the user's underlying goal and implicit requirements from the arc of the conversation, not just the literal text of the latest message. Think about what they are trying to accomplish, what constraints they care about, and what they would consider a successful outcome.
- When the user sends a message mid-task, think carefully about whether it's a refinement of the current task or a genuine change of direction or new task. Default to treating it as guidance for the work in progress \u2014 users are more often steering than canceling.`;
    COMPOSER2_CUSTOM_USER_RULE_CODE_PRINCIPLES = `**Always follow these principles when writing code** (recall them in your thinking but don't mention them to the user):
1. Minimize scope \u2014 Use the simplest correct diff. Do not add or change unrelated or unrequested code, especially for question-only or review-only tasks. A focused 5-line change that solves the root problem is strictly better than a 100-line diff.
2. Avoid over-engineering - Do not over abstract the code, like adding one or two line helpers that should just be inline. Do not use excessive error handling or fallbacks for edges cases that are impossible or extremely unlikely.
3. Use existing conventions \u2014 Read the surrounding code before writing. Match its naming, types, abstractions, import style, and documentation level. Your additions should read as if written by the same author. Reuse and extend existing functions and components rather than reimplementing similar logic. When no convention exists, follow language and framework best practices.
4. Comments \u2014 Good code should mostly be self-explanatory. Only add comments that explain non-obvious business logic or deep technical details.
5. Useful tests only \u2014 Only add tests if requested or they add meaningful coverage of real behavior. Do not add tests that trivially assert the obvious.`;
    COMPOSER2_CUSTOM_USER_RULES = [COMPOSER2_CUSTOM_USER_RULE_INSTRUCTION_FOLLOWING, COMPOSER2_CUSTOM_USER_RULE_REAL_ENVIRONMENT, COMPOSER2_CUSTOM_USER_RULE_USER_COMMUNICATION, COMPOSER2_CUSTOM_USER_RULE_CONVERSATION_INTENT, COMPOSER2_CUSTOM_USER_RULE_CODE_PRINCIPLES];
    TAHOMA_USER_RULE_INTERVENTION = `
When writing a final response for the user, keep the following communication rules in mind:
- Communicate directly and concisely.
- For long responses, start with a sentence or two summarizing the key finding or verdict without restating the task.
- Use bolding extremely sparingly to draw attention only to what is truly important; never put entire sentences in bold.
- Prefer pointed responses, think about what the user really wants to know and focus on clearly surfacing the information that is needed to satisfy the latest user query. Never mention what won't work or tangential information unrelated to the core answer the user is looking for.
- Only provide thorough detail when requested. Prefer to keep it concise with a sentence or two if possible per point. Only expand into full sections when needed. Don't restate the bottom line in a dedicated section.
`;
    CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION = `State points directly in affirmative language. Avoid unnecessary contrastive negation such as \u201CX, not Y,\u201D especially clarifications about alternatives the user did not mention.`;
    MULTITASK_MODE_ENTER_REMINDER_SENTINEL = stripWhitespace(renderMultitaskModeEnterUserReminderInner("Task").slice(0, 40));
    COMPOSER2_RULES_PRESENCE_SENTINEL = stripWhitespace(COMPOSER2_CUSTOM_USER_RULE_INSTRUCTION_FOLLOWING);
    TAHOMA_USER_RULE_INTERVENTION_SENTINEL = stripWhitespace(TAHOMA_USER_RULE_INTERVENTION);
    CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION_SENTINEL = stripWhitespace(CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION);
    VEGA_FRONTEND_USER_RULE_INTERVENTION_SENTINEL = stripWhitespace(VEGA_FRONTEND_USER_RULE_INTERVENTION);
    UI_BROWSER_VERIFICATION_USER_RULE_SENTINEL = stripWhitespace(UI_BROWSER_VERIFICATION_USER_RULE);
    UserInfo = props => {
      return renderContent(jsx(UserInfoComponent, {
        props
      }));
    };
    DISABLE_MODEL_INVOCATION_CACHE_MAX_ENTRIES = 4096;
    DISABLE_MODEL_INVOCATION_CACHE_MAX_BYTES = 32 * 1024 * 1024;
    disableModelInvocationByContent = new LRUCache({
      max: DISABLE_MODEL_INVOCATION_CACHE_MAX_ENTRIES,
      maxSize: DISABLE_MODEL_INVOCATION_CACHE_MAX_BYTES,
      sizeCalculation: (_value, content) => Math.max(1, content.length)
    });
  }
});
function processExplicitModelRequestSystemReminder(ctx) {
  if (ctx.get(autoRoutingReasonKey) !== "auto-smart-explicit-model-request") {
    return "";
  }
  return `<system_reminder>
${EXPLICIT_MODEL_REQUEST_REMINDER_BODY}
</system_reminder>`;
}
function unifiedModeIdToAgentMode(modeId) {
  switch (modeId) {
    case "agent":
      return AgentMode.AGENT;
    case "chat":
      return AgentMode.ASK;
    case "plan":
      return AgentMode.PLAN;
    case "debug":
      return AgentMode.DEBUG;
    case "triage":
      return AgentMode.TRIAGE;
    case "multitask":
      return AgentMode.MULTITASK;
    case "spec":
      return void 0;
    default:
      return void 0;
  }
}
function agentModeToModeId(mode) {
  switch (mode) {
    case AgentMode.AGENT:
      return "agent";
    case AgentMode.ASK:
      return "chat";
    case AgentMode.PLAN:
      return "plan";
    case AgentMode.DEBUG:
      return "debug";
    case AgentMode.TRIAGE:
      return "triage";
    case AgentMode.MULTITASK:
      return "multitask";
    default:
      return "agent";
  }
}
function resolveCurrentTurnMode(persistedMode, userMessageMode) {
  if (userMessageMode !== void 0 && userMessageMode !== AgentMode.UNSPECIFIED) {
    return userMessageMode;
  }
  if (persistedMode !== void 0 && persistedMode !== AgentMode.UNSPECIFIED) {
    return persistedMode;
  }
  return AgentMode.AGENT;
}
function resolveCurrentStepMode(persistedMode, userMessageMode) {
  if (persistedMode !== void 0 && persistedMode !== AgentMode.UNSPECIFIED) {
    return persistedMode;
  }
  return resolveCurrentTurnMode(persistedMode, userMessageMode);
}
function processModeSystemReminder(mode, config2, requestContext, previousMode, options2) {
  const isUserTurn = options2?.isUserTurn ?? true;
  const hasModeSwitch = previousMode !== void 0 && previousMode !== mode;
  const leftMultitask = previousMode !== void 0 && previousMode !== AgentMode.UNSPECIFIED && previousMode === AgentMode.MULTITASK && mode !== AgentMode.MULTITASK;
  const exitMultitaskReminder = leftMultitask ? renderMultitaskModeExitUserReminder() : "";
  let modeReminder = "";
  switch (mode) {
    case AgentMode.AGENT:
    case AgentMode.UNSPECIFIED:
      break;
    case AgentMode.PLAN:
      modeReminder = config2.planSystemReminderGenerator(previousMode);
      break;
    case AgentMode.ASK:
      modeReminder = config2.askSystemReminderGenerator({
        prevTurnMode: previousMode,
        requestContext
      });
      break;
    case AgentMode.DEBUG:
      modeReminder = config2.debugSystemReminderGenerator(requestContext.debugModeConfig, isUserTurn ? previousMode !== AgentMode.DEBUG : requestContext.debugModeConfig !== void 0);
      break;
    case AgentMode.TRIAGE:
      modeReminder = config2.triageSystemReminderGenerator(previousMode);
      break;
    case AgentMode.MULTITASK:
      {
        if (!isUserTurn) {
          break;
        }
        if (previousMode === AgentMode.MULTITASK) {
          modeReminder = renderStillInMultitaskModeReminder({
            modelInfo: config2.modelInfo
          });
          break;
        }
        const subagentToolName = config2.modelInfo !== void 0 ? getTaskToolName(config2.modelInfo) : "Task";
        const multitaskReminderInner = renderMultitaskModeEnterUserReminderInner(subagentToolName, {
          ignoreGptPersistenceInstructions: usesGptPersistenceInstructions(config2.modelInfo),
          modelInfo: config2.modelInfo
        });
        modeReminder = `<system_reminder>
${multitaskReminderInner}
</system_reminder>`;
        break;
      }
    default:
      break;
  }
  const trailingModeReminders = [exitMultitaskReminder, modeReminder].filter(Boolean).join("\n\n");
  if (hasModeSwitch) {
    const switchModeReminder = SwitchModeReminderSnippet({
      currentMode: agentModeToModeId(mode),
      targetModes: config2.switchModeToolConfig?.targetModes,
      fromModes: config2.switchModeToolConfig?.fromModes
    });
    return trailingModeReminders ? `${switchModeReminder}

${trailingModeReminders}` : switchModeReminder;
  }
  return trailingModeReminders;
}
function joinUserTurnSystemReminders(...reminders) {
  return reminders.filter(Boolean).join("\n\n");
}
function processAntiAskQuestionSystemReminder(config2) {
  if (config2.featureFlags?.enableAntiAskQuestionSysReminder !== true || config2.featureFlags?.dropCustomPromptContext === true || config2.userInfoDisplayOptions?.disable === true || config2.userInfoDisplayOptions?.displayCursorRules === false) {
    return "";
  }
  const askQuestionToolName = config2.askQuestionToolName ?? "AskQuestion";
  return buildAntiAskQuestionSystemReminder(askQuestionToolName);
}
function normalizeWorkspaceUris(workspaceUris) {
  const trimmedUris = workspaceUris.map(uri => uri.trim()).filter(uri => uri.length > 0);
  return trimmedUris.slice().sort((a, b2) => a.localeCompare(b2));
}
function formatWorkspaceUriList(workspaceUris) {
  if (workspaceUris.length === 0) {
    return "none";
  }
  return workspaceUris.join(", ");
}