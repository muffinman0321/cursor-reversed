function AgentSkillsSectionLayout({
  skillItems,
  omittedNotice,
  hasOmittedSkills,
  hasListedSkills = skillItems.length > 0,
  raw,
  readToolName,
  isGpt56,
  pathRoots = []
}) {
  const skillsDescription = (readToolName ? `Skills the agent can use. Use the ${readToolName} tool with the provided absolute path to fetch full contents.` : "Skills the agent can use. Fetch full contents from the provided absolute path.") + (pathRoots.length > 0 ? ` ${SKILL_CATALOG_PATH_ALIAS_NOTE}` : "");
  const pathRootList = pathRoots.length > 0 ? jsx("p", {
    children: pathRoots.map((root, index) => `$${index} = ${root}`).join("\n")
  }) : void 0;
  if (raw) {
    return jsxs("section", {
      title: "agent_skills",
      description: skillsDescription,
      children: [pathRootList, skillItems, omittedNotice]
    });
  }
  return jsxs("section", {
    title: "agent_skills",
    children: [isGpt56 ? jsxs(Fragment, {
      children: [jsxs("p", {
        children: ["When the user names a skill, use it faithfully as part of the current task.", readToolName ? ` Read the skill file using the ${readToolName} tool before following its instructions.` : " Read the skill file before following its instructions.", " ", "The user's instructions take precedence over skill guidance, and an invoked skill takes precedence over autonomous judgment where they do not conflict."]
      }), jsxs("p", {
        children: ["Tell the user in `commentary` when a skill causes a material action or pause. Before using a skill the user did not name, briefly explain why it is relevant and keep its use within the task's scope. Mention material effects in the final response, but do not cite skills you merely inspected.", " ", !hasListedSkills && hasOmittedSkills ? "No skills are listed below, but additional skills may exist in the directories shown in the skills section if a later task specifically requires discovering more skills." : hasOmittedSkills ? "Use the skills listed below. If a later task specifically requires discovering more skills, additional skills may exist in the directories shown in the skills section." : "Only use skills listed below."]
      })]
    }) : jsxs("p", {
      children: ["When users ask you to perform tasks, check if any of the available skills below can help complete the task more effectively. Skills provide specialized capabilities and domain knowledge.", readToolName ? ` To use a skill, read the skill file at the provided absolute path using the ${readToolName} tool, then follow the instructions within.` : " To use a skill, read the skill file at the provided absolute path, then follow the instructions within.", " ", "When a skill is relevant, read and follow it IMMEDIATELY as your first action. NEVER just announce or mention a skill without actually reading and following it.", " ", !hasListedSkills && hasOmittedSkills ? "No skills are listed below, but additional skills may exist in the directories shown in the skills section if a later task specifically requires discovering more skills." : hasOmittedSkills ? "Use the skills listed below. If a later task specifically requires discovering more skills, additional skills may exist in the directories shown in the skills section." : "Only use skills listed below."]
    }), jsx("br", {}), jsxs("section", {
      title: "available_skills",
      description: skillsDescription,
      children: [pathRootList, skillItems, omittedNotice]
    }), jsx("br", {})]
  });
}
function renderAgentSkillItems(skills) {
  return skills.map(skill => jsx("x", {
    tag: "agent_skill",
    fullPath: skill.fullPath,
    children: skill.description || void 0
  }));
}
function OmittedSkillsNotice({
  directories,
  omittedCount
}) {
  return jsx("p", {
    children: `Additional skills omitted from this initial list (${omittedCount}). Directories containing omitted skills: ${directories.join(", ")}.`
  });
}
function BudgetedAgentSkillsSection({
  skillItems,
  agentTokenLimit,
  raw,
  readToolName,
  isGpt56,
  protectLoopSkill,
  aliasPathPrefixes
}) {
  const budgetResult = applySkillCatalogBudget({
    skills: skillItems,
    agentTokenLimit,
    protectLoopSkill,
    renderSection: (skills, omittedNotice) => {
      const aliased = aliasPathPrefixes ? aliasSkillCatalogPathRoots(skills) : void 0;
      return jsx(AgentSkillsSectionLayout, {
        skillItems: renderAgentSkillItems(aliased?.skills ?? skills),
        omittedNotice,
        hasOmittedSkills: omittedNotice !== void 0,
        raw,
        readToolName,
        isGpt56,
        pathRoots: aliased?.roots
      });
    },
    renderOmittedNotice: (directories, omittedCount) => jsx(OmittedSkillsNotice, {
      directories,
      omittedCount
    })
  });
  return {
    section: budgetResult.section,
    skillCount: budgetResult.retainedCount,
    renderedEstimatedTokens: budgetResult.renderedEstimatedTokens,
    uncappedEstimatedTokens: budgetResult.uncappedEstimatedTokens,
    omittedSkillCount: budgetResult.omittedCount,
    strategy: budgetResult.strategy
  };
}
function toLegacySkillCatalogItems(skills) {
  return skills.map(rule => {
    const ruleDir = getRuleDir2(rule.fullPath);
    return {
      fullPath: rule.fullPath,
      description: getAgentRequestableRuleDescription(rule, ruleDir)
    };
  });
}
function buildAvailableSkillsPromptSection(props, overrides) {
  const workspacePaths = props.env?.workspacePaths ?? [];
  const skills = overrides?.skills ?? categorizeCursorRulesForDisplay(props.cursorRules, workspacePaths, props.displayOptions).skills;
  const computerUseSubagentSurface = props.displayOptions?.computerUseSubagentSurface === true;
  const agentSkillsFromProto = filterByAgentEnvironment(props.agentSkills ?? [], props.displayOptions?.agentType).filter(s3 => !s3.disableModelInvocation && !isFileScopedSkill(s3, workspacePaths));
  const useAgentSkillsProto = (props.agentSkills?.length ?? 0) > 0;
  const filteredAgentSkillsFromProto = computerUseSubagentSurface ? agentSkillsFromProto.filter(skill => isComputerUseGuidedSkill(skill)) : agentSkillsFromProto;
  const filteredLegacySkills = computerUseSubagentSurface ? skills.filter(skill => isComputerUseGuidedSkill({
    fullPath: skill.fullPath,
    description: getAgentRequestableRuleDescription(skill, getRuleDir2(skill.fullPath))
  })) : skills;
  const availableSkillCount = useAgentSkillsProto ? filteredAgentSkillsFromProto.length : filteredLegacySkills.length;
  const shouldRenderSection = availableSkillCount > 0 && (computerUseSubagentSurface || props.displayOptions?.displaySkills === true && props.displayOptions.skillCatalogToolName === void 0 && props.displayOptions.displayCursorRules !== false);
  if (!shouldRenderSection) {
    return {
      skillCount: 0
    };
  }
  const protectLoopSkill = props.featureFlags?.protectLoopSkillDescription === true;
  const aliasPathPrefixes = props.featureFlags?.aliasSkillCatalogPathPrefixes === true;
  const budgetedSection = useAgentSkillsProto ? BudgetedAgentSkillsSection({
    skillItems: filteredAgentSkillsFromProto.map(skill => ({
      fullPath: skill.fullPath,
      description: skill.description || void 0
    })),
    agentTokenLimit: props.agentTokenLimit,
    readToolName: overrides?.readToolName,
    isGpt56: props.modelInfo?.isGpt56 === true,
    protectLoopSkill,
    aliasPathPrefixes
  }) : BudgetedAgentSkillsSection({
    skillItems: toLegacySkillCatalogItems(filteredLegacySkills),
    agentTokenLimit: props.agentTokenLimit,
    readToolName: overrides?.readToolName,
    isGpt56: props.modelInfo?.isGpt56 === true,
    protectLoopSkill,
    aliasPathPrefixes
  });
  return {
    section: budgetedSection.section,
    skillCount: budgetedSection.skillCount,
    renderedEstimatedTokens: budgetedSection.renderedEstimatedTokens,
    uncappedEstimatedTokens: budgetedSection.uncappedEstimatedTokens,
    omittedSkillCount: budgetedSection.omittedSkillCount,
    strategy: budgetedSection.strategy
  };
}
function buildComposer2CustomUserRuleRealEnvironment({
  includeCommandExecutionEnforcement,
  includeDateAuthority
}) {
  return ["IMPORTANT: This is a real environment with full shell access and network, not a simulated one.", "- You MUST run commands and use tools to investigate and solve problems yourself.", ...(includeCommandExecutionEnforcement ? ["- You MUST NOT simply tell the user what to run \u2014 execute it yourself."] : []), "- You MUST NOT give up after a single failure \u2014 try alternative approaches, or diagnose and retry.", ...(includeDateAuthority ? ["- The `Today's date:` field in the user info section is authoritative: when giving the current date, or picking a date for search or knowledge retrieval, default to that year (2026); the year is **NOT** 2025."] : []), ...(includeCommandExecutionEnforcement ? ["- If you are about to write instructions for the user instead of executing them, execute or implement them yourself."] : [])].join("\n");
}
function buildMatterhornShellToolUserRule(shellToolName) {
  return `When using ${shellToolName}:
- To run a command in the background, set \`block_until_ms: 0\` to immediately background (use for dev servers, watchers, or any long-running process).
- Never use '&' at the end of commands to background them.
- Do not kill a process unless explicitly requested by the user.
`;
}
function buildMatterhornAwaitToolUserRule(awaitToolName) {
  return `When using ${awaitToolName} on a background shell:
- Configure block_until_ms duration based on the expected time until the pattern appears, plus a small margin. Do not use a large default.
- Be defensive when considering duration. The command may unexpectedly hang or not match the pattern, so a high block_until_ms will block the user. Prefer checking in sooner rather than later.
- block_until_ms should be shorter than the time it would take the command to exit.
`;
}
function buildMatterhornGrepRule(grepToolName) {
  return `When using ${grepToolName}:
- NEVER glob every single file with "**/*", "**/**", or similar pattern.
`;
}
function getComposer2CustomUserRulesForModel(modelInfo, featureFlags, options2) {
  const uiBrowserVerificationRule = shouldInjectUiBrowserVerificationPrompt(modelInfo) ? [UI_BROWSER_VERIFICATION_USER_RULE] : [];
  if (modelInfo?.isComposerMatterhorn === true && modelInfo?.isRawTrainingSlug === true) {
    return [...uiBrowserVerificationRule];
  }
  const tahomaInterventionRule = featureFlags?.enableTahomaUserRuleIntervention === true ? [TAHOMA_USER_RULE_INTERVENTION] : [];
  const contrastiveNegationInterventionRule = featureFlags?.enableDsv30226CommunicationV2 === true && featureFlags?.useGrok46CommunicationV2 !== true ? [CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION] : [];
  const vegaFrontendInterventionRule = featureFlags?.enableVegaFrontendUserRuleIntervention === true ? [VEGA_FRONTEND_USER_RULE_INTERVENTION] : [];
  const composer2CustomUserRules = featureFlags?.enableComposer2CustomUserRules === true ? COMPOSER2_CUSTOM_USER_RULES : [];
  if (modelInfo?.isComposerMatterhorn !== true) {
    return [...composer2CustomUserRules, ...uiBrowserVerificationRule, ...vegaFrontendInterventionRule, ...tahomaInterventionRule, ...contrastiveNegationInterventionRule];
  }
  if (featureFlags?.enableComposer2CustomUserRules !== true) {
    return [...uiBrowserVerificationRule, ...vegaFrontendInterventionRule, ...tahomaInterventionRule, ...contrastiveNegationInterventionRule];
  }
  const enableMatterhornPromptTweaks = featureFlags?.enableMatterhornPromptTweaks === true;
  const userCommunicationRule = enableMatterhornPromptTweaks ? MATTERHORN_TRAINING_CUSTOM_USER_RULE_USER_COMMUNICATION : COMPOSER2_CUSTOM_USER_RULE_USER_COMMUNICATION;
  const skillAndMcpReminderRule = enableMatterhornPromptTweaks ? [MATTERHORN_TRAINING_CUSTOM_USER_RULE_SKILL_AND_MCP_REMINDER] : [];
  const awaitToolName = options2?.awaitToolName;
  const awaitToolRule = enableMatterhornPromptTweaks && awaitToolName !== void 0 ? [buildMatterhornAwaitToolUserRule(awaitToolName)] : [];
  const shellToolName = options2?.shellToolName;
  const shellToolRule = enableMatterhornPromptTweaks && shellToolName !== void 0 ? [buildMatterhornShellToolUserRule(shellToolName)] : [];
  const grepToolName = options2?.grepToolName;
  const grepRule = enableMatterhornPromptTweaks && featureFlags?.enableGrepBroadGlobGuard === true && grepToolName !== void 0 ? [buildMatterhornGrepRule(grepToolName)] : [];
  return [COMPOSER2_CUSTOM_USER_RULE_INSTRUCTION_FOLLOWING, ...skillAndMcpReminderRule, MATTERHORN_TRAINING_CUSTOM_USER_RULE_REAL_ENVIRONMENT, userCommunicationRule, COMPOSER2_CUSTOM_USER_RULE_CONVERSATION_INTENT, COMPOSER2_CUSTOM_USER_RULE_CODE_PRINCIPLES, ...shellToolRule, ...grepRule, ...awaitToolRule, ...uiBrowserVerificationRule, ...vegaFrontendInterventionRule, ...tahomaInterventionRule, ...contrastiveNegationInterventionRule];
}
function stripWhitespace(s3) {
  return s3.replace(/\s+/g, "");
}
function userInfoHasAnyGeneratedCustomUserRules(content) {
  const stripped = stripWhitespace(content);
  return stripped.includes(COMPOSER2_RULES_PRESENCE_SENTINEL) || stripped.includes(TAHOMA_USER_RULE_INTERVENTION_SENTINEL) || stripped.includes(CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION_SENTINEL) || stripped.includes(VEGA_FRONTEND_USER_RULE_INTERVENTION_SENTINEL) || stripped.includes(UI_BROWSER_VERIFICATION_USER_RULE_SENTINEL);
}
function userInfoHasExpectedCustomUserRules(content, modelInfo, featureFlags, options2) {
  const stripped = stripWhitespace(content);
  const resolvedFeatureFlags = {
    enableComposer2CustomUserRules: true,
    ...featureFlags
  };
  const rules = getComposer2CustomUserRulesForModel(modelInfo, resolvedFeatureFlags, options2);
  const strippedRules = rules.map(stripWhitespace);
  const expectsTahomaIntervention = featureFlags?.enableTahomaUserRuleIntervention === true;
  const hasTahomaIntervention = stripped.includes(TAHOMA_USER_RULE_INTERVENTION_SENTINEL);
  const expectsContrastiveNegationIntervention = featureFlags?.enableDsv30226CommunicationV2 === true && featureFlags?.useGrok46CommunicationV2 !== true;
  const hasContrastiveNegationIntervention = stripped.includes(CONTRASTIVE_NEGATION_USER_RULE_INTERVENTION_SENTINEL);
  const expectsVegaFrontendIntervention = featureFlags?.enableVegaFrontendUserRuleIntervention === true;
  const hasVegaFrontendIntervention = stripped.includes(VEGA_FRONTEND_USER_RULE_INTERVENTION_SENTINEL);
  const expectsUiBrowserVerification = shouldInjectUiBrowserVerificationPrompt(modelInfo);
  const hasUiBrowserVerification = stripped.includes(UI_BROWSER_VERIFICATION_USER_RULE_SENTINEL);
  const expectsComposer2CustomRules = strippedRules.some(rule => rule === COMPOSER2_RULES_PRESENCE_SENTINEL);
  const hasComposer2CustomRules = stripped.includes(COMPOSER2_RULES_PRESENCE_SENTINEL);
  if (hasTahomaIntervention !== expectsTahomaIntervention || hasContrastiveNegationIntervention !== expectsContrastiveNegationIntervention || hasVegaFrontendIntervention !== expectsVegaFrontendIntervention || hasUiBrowserVerification !== expectsUiBrowserVerification || hasComposer2CustomRules !== expectsComposer2CustomRules) {
    return false;
  }
  return rules.length > 0 && strippedRules.every(rule => stripped.includes(rule));
}
function userInfoHasMultitaskModeEnterReminder(content) {
  return stripWhitespace(content).includes(MULTITASK_MODE_ENTER_REMINDER_SENTINEL);
}
function UserRulesSection({
  userRules,
  composer2CustomUserRules = []
}) {
  return jsxs("section", {
    title: "user_rules",
    description: "These are rules set by the user that you should follow if appropriate.",
    children: [composer2CustomUserRules.map((rule, index) => jsx("x", {
      tag: "user_rule",
      children: rule
    }, index)), userRules.map(rule => jsx("x", {
      tag: "user_rule",
      children: rule.content
    }))]
  });
}
function RulesSection({
  globalRules,
  agentRequestableRules,
  userRules,
  readToolName,
  composer2CustomUserRules,
  alwaysAppliedRulesDescription
}) {
  const hasUserRules = userRules.length > 0 || composer2CustomUserRules.length > 0;
  return jsxs("section", {
    title: "rules",
    children: [jsx("p", {
      children: "The rules section has a number of possible rules/memories/context that you should consider. In each subsection, we provide instructions about what information the subsection contains and how you should consider/follow the contents of the subsection."
    }), jsx("br", {}), globalRules.length > 0 && jsx(AlwaysAppliedWorkspaceRulesSection, {
      globalRules,
      description: alwaysAppliedRulesDescription
    }), agentRequestableRules.length > 0 && jsx(AgentRequestableWorkspaceRulesSection, {
      agentRequestableRules,
      readToolName
    }), hasUserRules && jsx(UserRulesSection, {
      userRules,
      composer2CustomUserRules
    }), jsx("br", {})]
  });
}
function buildRulesPromptSection(props, options2) {
  if (props.displayOptions?.displayCursorRules === false) {
    return {
      ruleCount: 0
    };
  }
  const workspacePaths = props.env?.workspacePaths ?? [];
  const {
    globalRules,
    agentRequestableRules,
    userRules
  } = options2?.categorizedRules ?? categorizeCursorRulesForDisplay(props.cursorRules, workspacePaths, props.displayOptions);
  const filteredAgentRequestableRules = agentRequestableRules.filter(rule => !isFileScopedCursorRule(rule, workspacePaths));
  const isCloudAgentPrompt = props.backgroundAgentSource !== void 0;
  const resolvedAgentType = props.displayOptions?.agentType ?? props.agentType;
  const composerGitUserRules = !isCloudAgentPrompt && shouldInjectComposerGitUserRules(props.modelInfo, resolvedAgentType) && props.toolInfo?.allTools !== void 0 ? getComposerGitUserRules(props.toolInfo, props.featureFlags?.prCreationForgeGuidance === true) : [];
  const composer2CustomUserRules = getComposer2CustomUserRulesForModel(props.modelInfo, props.featureFlags, {
    awaitToolName: options2?.awaitToolName,
    shellToolName: options2?.shellToolName,
    grepToolName: options2?.grepToolName
  });
  const askQuestionToolName = props.toolInfo?.allTools?.ASK_QUESTION?.name ?? "AskQuestion";
  const antiAskQuestionUserRules = props.featureFlags?.enableAntiAskQuestionUserRule === true ? [buildAntiAskQuestionUserRule(askQuestionToolName)] : [];
  const customUserRules = [...antiAskQuestionUserRules, ...composerGitUserRules, ...composer2CustomUserRules];
  const hasRules = globalRules.length > 0 || filteredAgentRequestableRules.length > 0 || userRules.length > 0 || customUserRules.length > 0;
  if (!hasRules) {
    return {
      ruleCount: 0
    };
  }
  return {
    section: jsx(RulesSection, {
      globalRules,
      agentRequestableRules: filteredAgentRequestableRules,
      userRules,
      readToolName: options2?.readToolName,
      composer2CustomUserRules: customUserRules,
      alwaysAppliedRulesDescription: props.displayOptions?.alwaysAppliedRulesDescription
    }),
    ruleCount: globalRules.length + filteredAgentRequestableRules.length + userRules.length + customUserRules.length
  };
}
function CloudInstructionsSection({
  cloudRuleContent
}) {
  return jsxs("section", {
    title: "cloud_instructions",
    description: "Instructions pulled from AGENTS.md",
    children: [jsx("p", {
      children: "AGENTS.md contents:"
    }), jsx("br", {}), cloudRuleContent]
  });
}
function McpInstructionsSection({
  mcpEntries
}) {
  return jsx("section", {
    title: "mcp_instructions",
    description: "Instructions provided by MCP servers to help use them properly",
    children: mcpEntries.map(entry => `Server: ${entry.serverName ?? "unknown"}
${entry.instructions}`).join("\n\n")
  });
}
function UserIntentSection({
  content
}) {
  return jsx("section", {
    title: "user_profile",
    description: "Summary of the user's work style and preferences. DO NOT mention this information in your responses, but use it to guide your responses and behavior when interacting with the user, and suggest next steps to the user if there is a matching workflow in the profile.",
    children: content
  });
}
function HooksAdditionalContextSection({
  content
}) {
  return jsx("section", {
    title: "hooks_context",
    description: "Additional context provided by session hooks. This may include project-specific information, configuration, or instructions from the user's hooks setup.",
    children: content
  });
}
function AutomationInstructionsSection({
  content
}) {
  return jsx("section", {
    title: "automation_instructions",
    children: content
  });
}
function McpMetaToolServersSection({
  mcpMetaToolOptions,
  mcpInfoComplete
}) {
  const useDynamicToolNamespaces = mcpMetaToolOptions.snapshotToolNames?.useDynamicToolNamespaces ?? false;
  const serverList = McpMetaToolServerList(mcpMetaToolOptions.mcpDescriptors, useDynamicToolNamespaces, mcpMetaToolOptions.externalCatalog);
  if (serverList.length === 0 && mcpInfoComplete !== false) {
    return null;
  }
  return jsxs("section", {
    title: useDynamicToolNamespaces ? "dynamic_tool_catalog" : "mcp_server_catalog",
    children: [mcpInfoComplete === false && jsx("p", {
      children: useDynamicToolNamespaces ? "Dynamic namespace discovery is still warming. The namespace and tool list may be incomplete." : "MCP server discovery is still warming. The server and tool list below may be incomplete; additional servers may become available shortly."
    }), jsxs("p", {
      children: [useDynamicToolNamespaces ? "These dynamic tool namespaces were available when this conversation started. Availability may have changed, so " : "These were the available MCP servers and tools when this conversation started. Tool availability may have changed since then, so ", mcpMetaToolOptions.snapshotToolNames ? jsxs(Fragment, {
        children: ["use `", mcpMetaToolOptions.snapshotToolNames.discoveryToolName, "` to check current state before calling `", mcpMetaToolOptions.snapshotToolNames.invocationToolName, "`."]
      }) : jsx(Fragment, {
        children: "use the MCP tool-discovery meta tool to check current state before calling the MCP tool-invocation meta tool."
      })]
    }), serverList]
  });
}
function AvailableSubagentModelsSection({
  description: description3
}) {
  return jsx("section", {
    title: "available_subagent_models",
    children: jsx("p", {
      children: description3
    })
  });
}
function AvailableSubagentTypesSection({
  description: description3
}) {
  return jsx("section", {
    title: "available_subagent_types",
    children: jsx("p", {
      children: description3
    })
  });
}
function AvailableSecretsSection({
  description: description3
}) {
  return jsx("section", {
    title: "available_secrets",
    children: jsx("p", {
      children: description3
    })
  });
}
function renderAvailableSecretsSection(description3) {
  return renderContent(jsx(AvailableSecretsSection, {
    description: description3
  }));
}
function userInfoMatchesAvailableSecrets(content, description3) {
  if (description3 === void 0) {
    return !content.includes("<available_secrets>");
  }
  return content.includes(renderAvailableSecretsSection(description3));
}
function renderAvailableSubagentModelsSection(description3) {
  return renderContent(jsx(AvailableSubagentModelsSection, {
    description: description3
  }));
}
function renderAvailableSubagentTypesSection(description3) {
  return renderContent(jsx(AvailableSubagentTypesSection, {
    description: description3
  }));
}
function userInfoMatchesAvailableSubagentModels(content, description3) {
  if (description3 === void 0) {
    return !content.includes("<available_subagent_models>");
  }
  return content.includes(renderAvailableSubagentModelsSection(description3));
}
function userInfoMatchesAvailableSubagentTypes(content, description3) {
  if (description3 === void 0) {
    return !content.includes("<available_subagent_types>");
  }
  return content.includes(renderAvailableSubagentTypesSection(description3));
}