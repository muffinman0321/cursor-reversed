function buildSubagentConfigs(options2) {
  const {
    customSubagents,
    includeComputerUseSubagent,
    includeWatchVideoSubagent = false,
    includeVideoReviewSubagent: includeVideoReviewSubagentOption = false,
    includeExploreSubagent,
    includeShellSubagent,
    includeDebugSubagent,
    includeBrowserUseSubagent,
    includeVmSetupHelperSubagent,
    includePastConversationExplorerSubagent,
    includeCursorBlameLearningSubagent,
    computerUseSubagentOverrides,
    includeGrindSwarmSubagent,
    enableNestedSubagents,
    includeCursorGuideSubagent,
    includeCiInvestigatorSubagent,
    includeBugbotSubagent,
    bugbotSupportsNaturalLanguage,
    bugbotEnableProactiveReview,
    bugbotModelOverride,
    includeSecurityReviewSubagent,
    includeFsdSubagent,
    includeBestOfNRunnerSubagent = true,
    restrictToCoordinatorKeepList = false,
    subagentModelOverrides
  } = options2;
  const includeVideoReviewSubagent = (includeComputerUseSubagent || includeVideoReviewSubagentOption) && applySubagentModelOverride(VIDEO_REVIEW_SUBAGENT_CONFIG, subagentModelOverrides) !== void 0;
  const configs = [getDefaultSubagentConfig(enableNestedSubagents ?? false)];
  if (includeExploreSubagent) {
    configs.push(createExploreSubagentConfig());
  }
  if (includeShellSubagent) {
    configs.push(createShellSubagentConfig());
  }
  if (includeDebugSubagent) {
    configs.push(createDebugSubagentConfig());
  }
  if (includeComputerUseSubagent) {
    configs.push(createComputerUseSubagentConfig(computerUseSubagentOverrides));
  }
  if (includeVideoReviewSubagent) {
    configs.push(VIDEO_REVIEW_SUBAGENT_CONFIG);
  }
  if (includeWatchVideoSubagent) {
    configs.push(createWatchVideoSubagentConfig({
      includeVideoReviewReference: includeVideoReviewSubagent
    }));
  }
  if (includeBrowserUseSubagent) {
    configs.push(BROWSER_USE_SUBAGENT_CONFIG);
  }
  if (includeVmSetupHelperSubagent) {
    configs.push(VM_SETUP_HELPER_SUBAGENT_CONFIG);
  }
  if (includePastConversationExplorerSubagent) {
    configs.push(PAST_CONVERSATION_EXPLORER_SUBAGENT_CONFIG);
  }
  if (includeCursorBlameLearningSubagent) {
    configs.push(CURSOR_BLAME_LEARNING_SUBAGENT_CONFIG);
  }
  if (includeGrindSwarmSubagent) {
    configs.push(createCoordinatorAgentConfig());
    configs.push(createWorkerAgentConfig());
  }
  if (includeCursorGuideSubagent) {
    configs.push(createCursorGuideSubagentConfig());
  }
  if (includeCiInvestigatorSubagent) {
    configs.push(createCiInvestigatorSubagentConfig());
  }
  if (includeBugbotSubagent) {
    configs.push(createBugbotSubagentConfig({
      supportNaturalLanguage: bugbotSupportsNaturalLanguage ?? false,
      enableProactiveReview: bugbotEnableProactiveReview ?? false,
      modelOverride: bugbotModelOverride
    }));
  }
  if (includeSecurityReviewSubagent) {
    configs.push(createSecurityReviewSubagentConfig());
  }
  if (includeFsdSubagent) {
    configs.push(createFsdSubagentConfig());
  }
  if (includeBestOfNRunnerSubagent) {
    configs.push(createBestOfNRunnerConfig());
  }
  const keptConfigs = restrictToCoordinatorKeepList ? configs.filter(config2 => isCoordinatorKeepListSubagentType(getSubagentTypeName(config2.subagent_type))) : configs;
  if (!restrictToCoordinatorKeepList) {
    for (const customSubagent of customSubagents) {
      keptConfigs.push(customSubagentToConfig(customSubagent, enableNestedSubagents ?? false));
    }
  }
  const resolvedConfigs = keptConfigs.map(config2 => applySubagentModelOverride(config2, subagentModelOverrides)).filter(config2 => config2 !== void 0).map(applyDefaultSubagentSource).map(applyDefaultSystemReminder);
  if (resolvedConfigs.length === 0) {
    return [applyDefaultSystemReminder(applyDefaultSubagentSource(getDefaultSubagentConfig(enableNestedSubagents ?? false)))];
  }
  return resolvedConfigs;
}
function findSubagentModelOverride(overrides, subagentType) {
  const normalizedSubagentType = normalizeSubagentTypeName(subagentType);
  return overrides?.[subagentType] ?? Object.entries(overrides ?? {}).find(([overrideSubagentType]) => normalizeSubagentTypeName(overrideSubagentType) === normalizedSubagentType)?.[1];
}
function applyDefaultSubagentSource(config2) {
  if (config2.subagentSource !== void 0 && config2.subagentSource !== "") {
    return config2;
  }
  if (config2.pluginId !== void 0 || config2.plugin !== void 0) {
    return {
      ...config2,
      subagentSource: "plugin"
    };
  }
  if (config2.subagent_type.type.case === "custom") {
    return {
      ...config2,
      subagentSource: "unknown"
    };
  }
  return {
    ...config2,
    subagentSource: "builtin"
  };
}
function applySubagentModelOverride(config2, overrides) {
  if (config2.subagent_type.type.case === "custom") {
    return config2;
  }
  const override = findSubagentModelOverride(overrides, getSubagentTypeName(config2.subagent_type));
  if (!override) {
    return config2;
  }
  switch (override.type) {
    case "disabled":
      return void 0;
    case "inherit":
      return {
        ...config2,
        defaultModelIds: void 0,
        inheritParentModel: true,
        userRequestedModelId: void 0
      };
    case "model":
      return {
        ...config2,
        defaultModelIds: void 0,
        inheritParentModel: void 0,
        userRequestedModelId: override.modelId
      };
  }
  const _exhaustive = override;
  return _exhaustive;
}
function createBestOfNRunnerConfig() {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "custom",
        value: new SubagentTypeCustom({
          name: BEST_OF_N_RUNNER_SUBAGENT_TYPE
        })
      }
    }),
    description: "Run a task in an isolated git worktree. Each best-of-n-runner gets its own branch and working directory. Use for best-of-N parallel attempts or isolated experiments.",
    preserveTaskTool: false,
    subagentSource: "builtin"
  };
}
function applyDefaultSystemReminder(config2) {
  const existingReminder = config2.systemReminder;
  if (existingReminder === void 0) {
    return {
      ...config2,
      systemReminder: () => DEFAULT_SUBAGENT_SYSTEM_REMINDER
    };
  }
  return {
    ...config2,
    systemReminder: toolSetHandle => {
      const trimmedReminder = existingReminder(toolSetHandle).trim();
      return trimmedReminder.length > 0 ? `${DEFAULT_SUBAGENT_SYSTEM_REMINDER}

${trimmedReminder}` : DEFAULT_SUBAGENT_SYSTEM_REMINDER;
    }
  };
}
function findSubagentConfigByName(configs, name17) {
  const normalizedInput = normalizeSubagentTypeName(name17);
  return configs.find(config2 => {
    const configName = getSubagentTypeName(config2.subagent_type);
    const normalizedConfigName = normalizeSubagentTypeName(configName);
    return normalizedConfigName === normalizedInput;
  });
}
function getDefaultSubagentConfig(preserveTaskTool) {
  return {
    subagent_type: new SubagentType({
      type: {
        case: "unspecified",
        value: new SubagentTypeUnspecified()
      }
    }),
    description: "General-purpose agent for researching complex questions, searching for code, and executing multi-step tasks. Use when searching for a keyword or file and not confident you'll find the match quickly.",
    preserveTaskTool
  };
}
function applyToolsOverride(config2, callerTools, props, modelId) {
  const filteredCallerTools = config2.preserveTaskTool ? callerTools : callerTools.filter(tool => tool.toolIdentifier !== "TASK");
  const overriddenTools = config2.toolsOverride ? config2.toolsOverride(filteredCallerTools, props, modelId) : filteredCallerTools;
  return overriddenTools.filter(tool => tool.toolIdentifier !== "ASK_QUESTION" && !(tool.toolIdentifier === "PLATFORM_ACTION" && isSubagentExcludedPlatformCommunicationToolName(tool.name)));
}
function applyConversationStateMapping(config2, callerState) {
  if (config2.conversationStateMapper) {
    return config2.conversationStateMapper(callerState);
  }
  return new ConversationStateStructure();
}
var GENERAL_PURPOSE_SUBAGENT_TYPE, EXPLORE_SUBAGENT_TYPE, BEST_OF_N_RUNNER_SUBAGENT_TYPE, DEFAULT_SUBAGENT_SYSTEM_REMINDER, CONFIGURABLE_BUILTIN_SUBAGENT_MODEL_TYPES, COORDINATOR_SUBAGENT_KEEP_LIST, COORDINATOR_KEEP_LIST_NORMALIZED;
var init_subagent_config = __esm({
  "../agent/dist/tools/core/subagent/subagent-config.js"() {
    "use strict";

    init_agent_pb();
    init_subagents_pb();
    init_background_composer_pb();
    init_platform_communication_tools();
    init_agent_config();
    init_computer_use_subagent();
    init_debug_subagent();
    init_past_conversation_explorer_subagent();
    init_video_review_subagent();
    init_vm_setup_subagent();
    init_watch_video_subagent();
    init_browser_use_subagent();
    init_bugbot_subagent();
    init_ci_investigator_subagent();
    init_cursor_blame_learning_subagent();
    init_cursor_guide_subagent();
    init_explore_subagent();
    init_fsd_subagent();
    init_grind_swarm_subagent();
    init_security_review_subagent();
    init_shell_subagent();
    GENERAL_PURPOSE_SUBAGENT_TYPE = "generalPurpose";
    EXPLORE_SUBAGENT_TYPE = "explore";
    BEST_OF_N_RUNNER_SUBAGENT_TYPE = "best-of-n-runner";
    DEFAULT_SUBAGENT_SYSTEM_REMINDER = "You are running as a subagent under a parent agent. Do not spawn additional subagents unless requested by the user or by your instructions. Do not create Cursor Canvas files unless requested by the user or by your instructions.";
    CONFIGURABLE_BUILTIN_SUBAGENT_MODEL_TYPES = [EXPLORE_SUBAGENT_TYPE];
    COORDINATOR_SUBAGENT_KEEP_LIST = [GENERAL_PURPOSE_SUBAGENT_TYPE, EXPLORE_SUBAGENT_TYPE, "computerUse", "videoReview", "bugbot", "security-review"];
    COORDINATOR_KEEP_LIST_NORMALIZED = new Set(COORDINATOR_SUBAGENT_KEEP_LIST.map(name17 => normalizeSubagentTypeName(name17)));
  }
});
function formatSlackSenderLine(senderName, senderId, senderType) {
  const name17 = senderName?.trim();
  const id = senderId?.trim();
  if ((name17 === void 0 || name17.length === 0) && (id === void 0 || id.length === 0)) {
    return void 0;
  }
  const type2 = senderType?.trim();
  const typeSuffix = type2 !== void 0 && type2.length > 0 ? ` (${type2})` : "";
  if (name17 !== void 0 && name17.length > 0 && id !== void 0 && id.length > 0) {
    return `The current message is being sent by ${name17} (${id})${typeSuffix}`;
  }
  const present = name17 !== void 0 && name17.length > 0 ? name17 : id;
  return `The current message is being sent by ${present}${typeSuffix}`;
}
var init_slack_sender_line = __esm({
  "../agent/dist/utils/slack-sender-line.js"() {
    "use strict";
  }
});
function getSafeErrorType(error3) {
  return error3 instanceof Error ? error3.name || "Error" : typeof error3;
}
function canUseWatchVideoSubagent(config2) {
  return shouldIncludeWatchVideoSubagent({
    agentType: config2.agentType,
    backgroundAgentSource: config2.backgroundAgentSource,
    featureFlags: config2.featureFlags
  });
}
function isPathWithinPrefix({
  targetPath,
  prefix
}) {
  const resolvedTarget = import_node_path73.default.resolve(targetPath);
  const resolvedPrefix = import_node_path73.default.resolve(prefix);
  return resolvedTarget === resolvedPrefix || resolvedTarget.startsWith(resolvedPrefix + import_node_path73.default.sep);
}
function isPathWithinAnyPrefix(targetPath, prefixes) {
  return prefixes.some(prefix => isPathWithinPrefix({
    targetPath,
    prefix
  }));
}
function isAttachmentStoragePath(targetPath, projectFolder) {
  if (projectFolder === void 0) {
    return false;
  }
  if (!isPathWithinPrefix({
    targetPath,
    prefix: projectFolder
  })) {
    return false;
  }
  const relativePath2 = import_node_path73.default.relative(import_node_path73.default.resolve(projectFolder), import_node_path73.default.resolve(targetPath));
  const segments = relativePath2.split(import_node_path73.default.sep).filter(Boolean);
  return segments.length >= 3 && segments[0] === "attachments" && segments[1] !== void 0 && segments[2] !== void 0;
}
function getTrustedSelectedDocumentPath(documentPath, requestContext) {
  const canonicalPath = import_node_path73.default.resolve(documentPath);
  const env = requestContext?.env;
  const allowedPrefixes = [env?.projectFolder ? import_node_path73.default.join(env.projectFolder, "uploads") : void 0, ...(env?.workspacePaths.map(workspacePath => import_node_path73.default.join(workspacePath, "uploads")) ?? []), env?.artifactsFolder].filter(prefix => prefix !== void 0);
  const isTrusted = isPathWithinAnyPrefix(canonicalPath, allowedPrefixes) || isAttachmentStoragePath(canonicalPath, env?.projectFolder);
  return isTrusted ? canonicalPath : void 0;
}
function assertAttachmentWithinMaxBytes(args) {
  const {
    data,
    maxBytes,
    label
  } = args;
  if (maxBytes !== void 0 && data.length > maxBytes) {
    throw new Error(`${label} exceeds maximum size of ${maxBytes} bytes (${Math.round(maxBytes / 1024 / 1024)}MB)`);
  }
}
async function hydrateSelectedAttachmentData(args) {
  const {
    ctx,
    blobStore,
    attachment,
    dataOrBlobId,
    missingBlobError,
    maxBytes,
    sizeErrorLabel,
    withBlobId
  } = args;
  if (dataOrBlobId?.case === "data") {
    const data = dataOrBlobId.value;
    assertAttachmentWithinMaxBytes({
      data,
      maxBytes,
      label: sizeErrorLabel
    });
    const blobId = await getBlobId(data);
    await blobStore.setBlob(ctx, blobId, data);
    return {
      data,
      processedAttachment: withBlobId(new Uint8Array(blobId))
    };
  }
  if (dataOrBlobId?.case === "blobId") {
    const data = await blobStore.getBlob(ctx, dataOrBlobId.value);
    if (!data) {
      throw new Error(missingBlobError);
    }
    assertAttachmentWithinMaxBytes({
      data,
      maxBytes,
      label: sizeErrorLabel
    });
    return {
      data,
      processedAttachment: attachment
    };
  }
  if (dataOrBlobId?.case === "blobIdWithData") {
    const {
      blobId,
      data
    } = dataOrBlobId.value;
    assertAttachmentWithinMaxBytes({
      data,
      maxBytes,
      label: sizeErrorLabel
    });
    await blobStore.setBlobLocallyOnly(ctx, blobId, data);
    return {
      data,
      processedAttachment: withBlobId(new Uint8Array(blobId))
    };
  }
  if (dataOrBlobId?.case === "promptUploadRef") {
    throw new Error(`${sizeErrorLabel} still references an unresolved prompt upload.`);
  }
  return {
    data: void 0,
    processedAttachment: void 0
  };
}
async function resolveTrustedPathOnlyAttachmentPath(args) {
  const {
    ctx,
    readablePath,
    requestContext,
    attachmentKind,
    treatNonAbsoluteAsPathOnly
  } = args;
  const hasPathOnlyPayload = readablePath.length > 0 && (treatNonAbsoluteAsPathOnly || import_node_path73.default.isAbsolute(readablePath));
  if (!hasPathOnlyPayload) {
    return {
      hasPathOnlyPayload: false,
      trustedPath: void 0
    };
  }
  const trustedPath = await resolveTrustedPathOnlyAttachmentCandidate({
    readablePath,
    requestContext,
    attachmentKind
  });
  if (trustedPath === void 0) {
    logger62.warn(ctx, `Ignoring untrusted path-only ${attachmentKind} attachment`);
  }
  return {
    hasPathOnlyPayload: true,
    trustedPath
  };
}
async function resolveTrustedPathOnlyAttachmentCandidate(args) {
  if (!import_node_path73.default.isAbsolute(args.readablePath)) {
    return void 0;
  }
  if (args.attachmentKind === "video") {
    return import_node_path73.default.resolve(args.readablePath);
  }
  return getTrustedSelectedDocumentPath(args.readablePath, args.requestContext);
}
function getSkillIdFromPath(fullPath) {
  const normalizedPath = fullPath.replace(/\\/g, "/").replace(/\/+$/, "");
  const withoutSkillSuffix = normalizedPath.replace(/\/SKILL\.md$/i, "");
  const pathParts = withoutSkillSuffix.split("/").filter(Boolean);
  return pathParts[pathParts.length - 1] ?? "Skill";
}
function findCatalogSkillPathForPathlessCommand(cmd, requestContext) {
  const name17 = cmd.name.trim().toLowerCase();
  const body = cmd.content.trim();
  if (name17.length === 0 || body.length === 0) {
    return void 0;
  }
  for (const skill of requestContext.agentSkills ?? []) {
    const skillPath = skill.fullPath?.trim();
    if (skillPath && isSelectedContextSkillFile(skillPath) && getSkillIdFromPath(skillPath).toLowerCase() === name17 && (skill.content ?? "").trim().startsWith(body)) {
      return skillPath;
    }
  }
  return void 0;
}
function findCatalogSkill(fullPath, requestContext) {
  const normalize6 = value => value.trim().replace(/\\/g, "/").replace(/\/+$/, "");
  const target = normalize6(fullPath);
  return (requestContext.agentSkills ?? []).find(skill => skill.fullPath !== void 0 && normalize6(skill.fullPath) === target);
}
function findCatalogSkillContent(fullPath, requestContext) {
  const content = findCatalogSkill(fullPath, requestContext)?.content;
  return content !== void 0 && content.length > 0 ? content : void 0;
}
function appendRandomUploadSuffix(filename, fallbackFilename) {
  const sanitizedFilename = sanitizeFilename(filename) || fallbackFilename;
  const suffix = (0, import_node_crypto27.randomUUID)().replace(/[^a-zA-Z0-9]/g, "").slice(0, 4) || "file";
  const extension4 = import_node_path73.default.extname(sanitizedFilename);
  if (extension4.length === 0) {
    return `${sanitizedFilename}_${suffix}`;
  }
  const stem = sanitizedFilename.slice(0, -extension4.length);
  if (stem.length === 0) {
    return `${sanitizedFilename}_${suffix}`;
  }
  return `${stem}_${suffix}${extension4}`;
}
function isSelectedContextSkillFile(fullPath) {
  if (!fullPath) return false;
  const normalizedPath = fullPath.replace(/\\/g, "/");
  return normalizedPath.endsWith("/SKILL.md") || normalizedPath === "SKILL.md";
}
function resolveSelectedContextSkillSections(selectedContext) {
  const validRules = (selectedContext.cursorRules ?? []).map(cursorRule => cursorRule.rule).filter(rule => rule !== void 0 && rule.content !== void 0 && rule.content.trim().length > 0);
  const hasNewSkillsField = (selectedContext.selectedSkills?.length ?? 0) > 0;
  const selectedSkills = hasNewSkillsField ? (selectedContext.selectedSkills ?? []).filter(skill => skill.content !== void 0 && skill.content.trim().length > 0).map(skill => ({
    fullPath: skill.fullPath ?? "",
    content: skill.content,
    isFullFileContent: true,
    plugin: skill.plugin,
    marketplace: skill.marketplace,
    pluginId: skill.pluginId,
    marketplaceId: skill.marketplaceId
  })) : validRules.filter(rule => isSelectedContextSkillFile(rule.fullPath)).map(rule => ({
    fullPath: rule.fullPath ?? "",
    content: rule.content ?? "",
    plugin: rule.plugin,
    marketplace: rule.marketplace,
    pluginId: rule.pluginId,
    marketplaceId: rule.marketplaceId
  }));
  const regularRules = hasNewSkillsField ? validRules : validRules.filter(rule => !isSelectedContextSkillFile(rule.fullPath));
  return {
    selectedSkills,
    regularRules
  };
}
function normalizeCustomModeSkillPath(skillPath) {
  const trimmed = skillPath.trim();
  let comparable = trimmed;
  if (trimmed.startsWith("file:")) {
    try {
      comparable = (0, import_node_url6.fileURLToPath)(trimmed);
    } catch {
      comparable = trimmed;
    }
  }
  return comparable.replaceAll("\\", "/").replace(/\/+$/, "");
}
function customModeSkillFolderName(skillPath) {
  const parts = normalizeCustomModeSkillPath(skillPath).split("/").filter(part => part.length > 0);
  const skillMdIndex = parts.lastIndexOf("SKILL.md");
  if (skillMdIndex > 0) {
    return parts[skillMdIndex - 1];
  }
  return parts.at(-1);
}
function customModeSkillPathLooksLike(fullPath, identity) {
  const path57 = normalizeCustomModeSkillPath(fullPath);
  const needle = normalizeCustomModeSkillPath(identity);
  if (path57.length === 0 || needle.length === 0) {
    return false;
  }
  if (path57 === needle) {
    return true;
  }
  if (needle.includes("/")) {
    const suffix = needle.startsWith("/") ? needle : `/${needle}`;
    return path57.endsWith(suffix);
  }
  return customModeSkillFolderName(path57) === needle;
}
function findSelectedSkillForSubmittedCustomMode(skills, mode) {
  const unhydratedName = mode.sourcePath?.startsWith(UNHYDRATED_CUSTOM_MODE_SOURCE_PATH_PREFIX) ? mode.sourcePath.slice(UNHYDRATED_CUSTOM_MODE_SOURCE_PATH_PREFIX.length).trim() : void 0;
  const idRest = mode.id.startsWith(CUSTOM_MODE_ID_PREFIX) ? mode.id.slice(CUSTOM_MODE_ID_PREFIX.length) : mode.id;
  const identities = [unhydratedName === void 0 ? mode.sourcePath : void 0, unhydratedName, idRest, mode.managedSkillId].filter(value => typeof value === "string" && value.trim().length > 0);
  const exactIdMatch = skills.find(skill => {
    const fullPath = skill.fullPath;
    return typeof fullPath === "string" && fullPath.length > 0 && `${CUSTOM_MODE_ID_PREFIX}${fullPath}` === mode.id;
  });
  if (exactIdMatch !== void 0) {
    return exactIdMatch;
  }
  return skills.find(skill => identities.some(identity => customModeSkillPathLooksLike(skill.fullPath ?? "", identity)));
}
function renderDurableCustomModeSkillBlock(selectedSkills, mode) {
  const matched = findSelectedSkillForSubmittedCustomMode(selectedSkills, mode);
  const content = matched?.content;
  if (matched === void 0 || content === void 0 || content.trim().length === 0) {
    return void 0;
  }
  return renderManuallyAttachedSkillsSection([{
    fullPath: matched.fullPath ?? "",
    content
  }])?.trimEnd();
}
function stripSkillFrontmatterForPrompt(raw) {
  try {
    const parsed = grayMatter(raw);
    return parsed.content;
  } catch {
    const frontmatterBlock = /^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.exec(raw);
    return frontmatterBlock === null ? raw : raw.slice(frontmatterBlock[0].length);
  }
}
function renderManuallyAttachedSkillEntry(skill) {
  const fullPath = skill.fullPath;
  const normalizedPath = fullPath.replace(/\\/g, "/");
  const pathParts = normalizedPath.split("/");
  const skillMdIndex = pathParts.indexOf("SKILL.md");
  const skillName = skillMdIndex > 0 ? pathParts[skillMdIndex - 1] : "Skill";
  const content = stripSkillFrontmatterForPrompt(skill.content).trim().slice(0, MAX_RULE_LENGTH);
  return `Skill Name: ${skillName}
Path: ${fullPath}
SKILL.md content:
${content}`;
}
function renderManuallyAttachedSkillsSection(selectedSkills) {
  if (selectedSkills.length === 0) {
    return void 0;
  }
  const prefix = `<manually_attached_skills>
The user has manually attached the following skills to their message.
These skills contain specific instructions or workflows that the user wants you to follow for this request.
Only read the files if needed, the full skill content is inlined here.
`;
  const suffix = `</manually_attached_skills>`;
  const skillsText = selectedSkills.map(skill => renderManuallyAttachedSkillEntry(skill)).join("\n\n---\n\n");
  return `${prefix}
${skillsText}
${suffix}

`;
}