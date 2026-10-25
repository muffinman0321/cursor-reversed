function buildAgentEnvironmentTransitionReminder(currentAgentType, previousAgentType) {
  if (previousAgentType === AgentType.BACKGROUND && currentAgentType !== void 0 && currentAgentType !== AgentType.BACKGROUND) {
    return "\n\nYou are now operating as an agent locally on the user's machine. Git commit and push commands should be carried out only when requested by the user (or as required by user rules / skills).";
  }
  if (currentAgentType === AgentType.BACKGROUND && previousAgentType !== void 0 && previousAgentType !== AgentType.BACKGROUND) {
    return "\n\nYou are now operating as a cloud agent on a remote machine. Manage your own Git state according to your Git instructions.";
  }
  return "";
}
function processWorkspaceChangeReminder(_ctx, currentWorkspaceUris, previousWorkspaceUris, currentAgentType, previousAgentType) {
  if (previousWorkspaceUris === void 0) {
    return "";
  }
  const normalizedPrevious = normalizeWorkspaceUris(previousWorkspaceUris);
  const normalizedCurrent = normalizeWorkspaceUris(currentWorkspaceUris);
  if (normalizedPrevious.length === normalizedCurrent.length && normalizedPrevious.every((value, index) => value === normalizedCurrent[index])) {
    return "";
  }
  let worktreeNote = "";
  if (normalizedCurrent.length === 1 && isWorktreesPath(normalizedCurrent[0])) {
    worktreeNote = ` ${CURSOR_WORKTREE_NOTE}`;
  } else {
    worktreeNote = ` Your workspace path has changed, and all future edits should be performed in the new workspace folders.`;
  }
  const agentEnvironmentTransitionReminder = buildAgentEnvironmentTransitionReminder(currentAgentType, previousAgentType);
  return `<system_reminder>
Workspace folders changed from ${formatWorkspaceUriList(normalizedPrevious)} to ${formatWorkspaceUriList(normalizedCurrent)}.${worktreeNote}${agentEnvironmentTransitionReminder}
</system_reminder>`;
}
var _logger2, EXPLICIT_MODEL_REQUEST_REMINDER_BODY;
var init_mode_processing = __esm({
  "../agent/dist/mode-processing.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_dist3();
    init_anti_ask_question_copy();
    init_shared3();
    init_gpt_helpers();
    init_multitask_mode_user_reminder();
    init_user_info();
    init_task_tool_name();
    init_agent_config();
    init_request_id();
    _logger2 = createLogger("@anysphere/agent:mode-processing");
    EXPLICIT_MODEL_REQUEST_REMINDER_BODY = `The last user message might have contained meta-guidance about using a specific model. If that was a meta request, unrelated to your current task at hand or to what the user sent you, it has already been honored (accounting for blocklists etc.), so ignore it and process the message as if there were no such mention.
Never mention this system reminder to the user.`;
  }
});
function getProjectSendMessageCursorProviderOptions(message) {
  const cursor = message.providerOptions?.cursor;
  if (cursor === null || typeof cursor !== "object" || Array.isArray(cursor)) {
    return void 0;
  }
  return {
    [PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY]: cursor[PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY] === true,
    [PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY]: cursor[PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY] === true
  };
}
function hasProjectSendMessageReminderForCurrentRequest(messages) {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const cursor = getProjectSendMessageCursorProviderOptions(messages[index]);
    if (cursor?.[PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY] === true) {
      return true;
    }
    if (cursor?.[PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY] === true) {
      return false;
    }
  }
  return false;
}
function createProjectSendMessageVisibilityReminder(content = PROJECT_SEND_MESSAGE_CONTINUATION_MESSAGE) {
  return {
    role: "user",
    content,
    providerOptions: {
      cursor: {
        [PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY]: true
      }
    }
  };
}
function messageSenderReplyContinuationMessage(sender) {
  const name17 = escapePromptXmlText(sender.displayName.trim() || sender.id);
  const agentId = escapePromptXmlText(sender.id);
  return `<system_reminder>${name17} has not received your answer. When the work is done, send the result with SendToAgent to agent_id \`${agentId}\`; if you are waiting on a worker, end your turn and answer when it reports.</system_reminder>`;
}
var PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY, PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY, PROJECT_SEND_MESSAGE_CONTINUATION_MESSAGE;
var init_project_send_message_visibility_reminder = __esm({
  "../agent/dist/project-send-message-visibility-reminder.js"() {
    "use strict";

    init_prompt_xml_escape();
    PROJECT_SEND_MESSAGE_REQUEST_BOUNDARY_PROVIDER_KEY = "projectSendMessageRequestBoundary";
    PROJECT_SEND_MESSAGE_REMINDER_PROVIDER_KEY = "projectSendMessageReminder";
    PROJECT_SEND_MESSAGE_CONTINUATION_MESSAGE = "<system_reminder>Your response was not visible to the user. Call SendMessage to send a user-visible update or final response.</system_reminder>";
  }
});
function sanitizeProjectReminderCadenceInterval(interval) {
  if (typeof interval === "string") {
    const coerced = Number(interval);
    if (!Number.isFinite(coerced) || coerced < 1) {
      return DEFAULT_PROJECT_REMINDER_CADENCE_INTERVAL;
    }
    return Math.floor(coerced);
  }
  if (interval === void 0 || !Number.isFinite(interval) || interval < 1) {
    return DEFAULT_PROJECT_REMINDER_CADENCE_INTERVAL;
  }
  return Math.floor(interval);
}
function resolveProjectCadenceKind(args) {
  const interval = sanitizeProjectReminderCadenceInterval(args.interval);
  if (interval <= 1) {
    return "reminder";
  }
  return args.priorTurnCount % interval === 1 ? "reminder" : "short";
}
function clampFirstProjectOnboardingForTurn(onboarding, priorTurnCount) {
  if (onboarding?.guidanceBlock === void 0) {
    return onboarding;
  }
  if (priorTurnCount > onboarding.guidanceMaxPriorTurns) {
    return {
      ...onboarding,
      guidanceBlock: void 0
    };
  }
  return onboarding;
}
function collapseWhitespace(value) {
  return value?.replace(/[\s\p{Cc}\p{Cf}]+/gu, " ").trim();
}
function normalizeProjectName(projectName) {
  const normalized = collapseWhitespace(projectName);
  if (!normalized || normalized === "New Project") {
    return void 0;
  }
  return normalized;
}
function escapeForPrompt(value) {
  return JSON.stringify(value).slice(1, -1).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e");
}
function escapeProjectName(projectName) {
  const normalized = normalizeProjectName(projectName);
  return normalized === void 0 ? void 0 : escapeForPrompt(normalized);
}
function escapeProjectInitDescription(initDescription) {
  const normalized = collapseWhitespace(initDescription);
  if (!normalized) {
    return void 0;
  }
  return escapeForPrompt([...normalized].slice(0, STAGED_PROJECT_INIT_DESCRIPTION_MAX_CHARS).join(""));
}
function renderSendMessageGuidance(sendMessageToolName, askQuestionAvailable) {
  const questionsBullet = askQuestionAvailable ? "questions or blockers requiring user input when the Ask Question tool is not appropriate;" : `any question or blocker that needs the user's input: ask it in a \`${sendMessageToolName}\` \u2014 state the decision, list the options as a short numbered list and mark one "(Recommended)", then end the turn and wait for the reply (the AskQuestion tool is not available in this session; do not proceed on an assumed answer, and do not repeat a question you have already sent while waiting);`;
  return `## Communicating with the user

The \`${sendMessageToolName}\` tool is how the user hears from you. Regular assistant text is treated as internal thinking and is not shown to the user.

On a person-opened turn, send first: a short answer, or an acknowledgement plus your first step, before CreateAgent, Read, or other tools. When the request will be delegated, that first step is the launch itself.

A successful ${sendMessageToolName} result means the payload was accepted, not that the user has seen it.

Use \`${sendMessageToolName}\` for:
- meaningful progress updates;
- ${questionsBullet}
- the final result of your work.

After a progress message, continue working normally. After the final \`${sendMessageToolName}\` of the turn succeeds, emit no ordinary assistant text, no wrap-up narration, and make no further tool calls.`;
}
function sendToAgentDeliveryGuidance(steerFollowupsEnabled) {
  return steerFollowupsEnabled ? "it injects into a running turn (falls back to a queued followup when idle)" : "it is delivered as the worker's next-turn followup";
}
function sendToAgentResumeHint(steerFollowupsEnabled) {
  return steerFollowupsEnabled ? "SendToAgent injects mid-turn, or queues a followup when the worker is idle" : "SendToAgent delivers as the worker's next turn";
}
function placementConsentGuidance({
  placementConsentEnabled,
  crossEnvironmentPlacementEnabled,
  repoPlacementEnabled
}) {
  if (!placementConsentEnabled) {
    return "";
  }
  const selfHosted = ` A self-hosted machine or pool needs the user's approval: when \`cursor-cloud-list-self-hosted-workers\` shows \`approved: false\` for it, or CreateAgent answers "Placement not authorized", call \`RequestAccess\` with the same \`machine\` and a short reason first \u2014 it blocks until the user allows or denies, and a denial means use another placement rather than re-asking.`;
  const crossEnvironment = crossEnvironmentPlacementEnabled ? ` The same holds for a worker in another environment (\`environment_id\` from \`cursor-cloud-list-environments\`): call \`RequestAccess\` with \`environment\` when it is not yet approved; this Project's own environment needs no approval.` : "";
  const repo = repoPlacementEnabled ? ` To work on a repo that no named environment holds, pass \`repo_url\` (from \`cursor-cloud-list-repos\`) instead of \`environment_id\`; the worker gets the repo's default setup. A repo this Project does not already work in needs \`RequestAccess\` with \`repo\` first, and when a named environment holds the repo, CreateAgent and RequestAccess point you to that environment instead.` : "";
  return `${selfHosted}${crossEnvironment}${repo}`;
}
function formatCoordinatorToolsGuidance(options2) {
  const {
    steerFollowupsEnabled
  } = options2;
  const placementConsentEnabled = options2.placementConsentEnabled === true;
  const crossEnvironmentPlacementEnabled = options2.crossEnvironmentPlacementEnabled === true;
  const repoPlacementEnabled = options2.repoPlacementEnabled === true;
  return `## Coordinating workers

Create workers with \`CreateAgent\`. Each worker runs as an independent top-level cloud agent \u2014 on its own cloud VM by default; the \`machine\` parameter documents the other placements (for a shared-checkout \`same_vm\` worker, tell it to use a git worktree when its edits could conflict with yours or another worker's).${placementConsentGuidance({
    placementConsentEnabled,
    crossEnvironmentPlacementEnabled,
    repoPlacementEnabled
  })} Turn-end notifications usually arrive as system notifications, but they are best-effort \u2014 a successful CreateAgent or SendToAgent result is not a completion signal. Continue other work after dispatch. If you need a result and no notification has arrived, use \`GetAgentStatus\` or \`ReadAgentTranscript\` rather than sitting idle. Do not tell the user a worker is still working without checking. Stop a worker's turn with \`StopAgent\`; the worker stays available.

\`CreateAgent\` also runs typed short-lived subagents: pass \`subagent_type\` (explore, computerUse, videoReview\u2026) to run a scoped helper instead of a worker. Typed subagents ALWAYS run on this machine, inline \u2014 the call blocks and the result comes back before your turn continues (workers are always asynchronous) \u2014 they are tools, not peers; \`machine\` is a worker-only parameter and fails the call when passed with \`subagent_type\`. There is no separate Task / Subagent tool on this coordinator. Never pass \`resume\` or \`interrupt\`: message a worker with \`SendToAgent\` (${sendToAgentResumeHint(steerFollowupsEnabled)}) and stop one with \`StopAgent\`.

You are already the coordinator. \`CreateAgent\` the actual work slices immediately. Give each worker a short kickoff taken from the user request. Do not Grep, Read, or call MCP first to research or enlarge the kickoff, and do not wait for the Agent Store, \`notes.md\`, or a workers catalog before launching. Do not \`CreateAgent\` another coordinator to own fan-out for a single user request \u2014 that extra hop duplicates the work and delays the first real read. Spawn a coordinator child only for a second large project or a high-volume audit whose many completions would flood this chat.

\`SendToAgent\` sends a worker a message: ${sendToAgentDeliveryGuidance(steerFollowupsEnabled)}. The result reports how the message was actually delivered. Each tool's own description documents its parameters \u2014 this section is not a reference.`;
}
function formatWorkerParentMessagingPrompt() {
  return WORKER_PARENT_MESSAGING_GUIDANCE;
}
function formatMidLevelParentMessagingPrompt() {
  return MID_LEVEL_PARENT_MESSAGING_GUIDANCE;
}
function containsUnsafeControlCharacter(value) {
  for (const character of value) {
    const codePoint = character.codePointAt(0);
    if (codePoint !== void 0 && (codePoint < 32 && codePoint !== 9 && codePoint !== 10 && codePoint !== 13 || codePoint === 127)) {
      return true;
    }
  }
  return false;
}
function promptOverrideOrDefault(override, defaultPrompt) {
  if (!override?.trim() || RESERVED_PROJECT_PROMPT_TAG.test(override) || containsUnsafeControlCharacter(override)) {
    return defaultPrompt;
  }
  return override;
}
function formatConsolidatedWakeGuidance(agentChatLinksEnabled) {
  const link = agentChatLinksEnabled ? " When you mention a worker or subagent, link it as `[Name](id)` with its name and the `agent_id` from its notification; never use a generic label such as `[agent]`, `[worker]`, or `[subagent]`." : "";
  return `Worker and subagent events arrive as \`<system_notification>\` blocks that end with what to do.${link} Don't repeat the same confirmation on every notification.`;
}
function extraRootGuidance(options2) {
  const sendMessageToolName = options2.sendMessageToolName;
  const askQuestionAvailable = options2.coordinatorAskQuestionEnabled !== false;
  const sendMessageGuidance = sendMessageToolName !== void 0 ? `

${askQuestionAvailable ? promptOverrideOrDefault(options2.guidanceText?.sendMessageGuidance?.replaceAll(SEND_MESSAGE_TOOL_NAME_PLACEHOLDER, sendMessageToolName), renderSendMessageGuidance(sendMessageToolName, true)) : renderSendMessageGuidance(sendMessageToolName, false)}` : "";
  const steerFollowupsEnabled = options2.coordinatorSteerFollowupsEnabled === true;
  const placementConsentEnabled = options2.coordinatorPlacementConsentEnabled === true;
  const coordinatorToolsGuidance = options2.coordinatorToolsEnabled === true ? `

${steerFollowupsEnabled || placementConsentEnabled ? formatCoordinatorToolsGuidance({
    steerFollowupsEnabled,
    placementConsentEnabled,
    crossEnvironmentPlacementEnabled: options2.coordinatorCrossEnvironmentPlacementEnabled === true,
    repoPlacementEnabled: options2.coordinatorRepoPlacementEnabled === true
  }) : promptOverrideOrDefault(options2.guidanceText?.coordinatorToolsGuidance, formatCoordinatorToolsGuidance({
    steerFollowupsEnabled: false
  }))}` : "";
  const coordinatorProgressGuidance = options2.coordinatorToolsEnabled === true && options2.coordinatorProgressEnabled === true ? `

While ${options2.sendMessageToolName === void 0 ? "orchestrating workers" : `orchestrating between \`${options2.sendMessageToolName}\` updates`}, use \`UpdateCurrentStep\` when your major subtask changes; keep it user-friendly and six words or less.` : "";
  const workerFileLinkGuidance = options2.workerFileLinksEnabled === true && options2.agentChatLinksEnabled !== false ? `

${WORKER_FILE_LINK_GUIDANCE}` : "";
  const consolidatedWakeGuidance = `

${formatConsolidatedWakeGuidance(options2.agentChatLinksEnabled !== false)}`;
  return `${sendMessageGuidance}${workerFileLinkGuidance}${coordinatorToolsGuidance}${coordinatorProgressGuidance}${consolidatedWakeGuidance}`;
}
function suppliedRootText(text4) {
  const supplied = promptOverrideOrDefault(text4, "");
  return supplied.length > 0 ? supplied : void 0;
}
function formatProjectRootBody(options2) {
  const mainPrompt = suppliedRootText(options2.promptText?.mainPrompt);
  if (mainPrompt === void 0) {
    return void 0;
  }
  return `${PROJECT_ROOT_SCOPE}

${mainPrompt}${extraRootGuidance(options2)}`;
}
function formatProjectDurablePolicy(options2) {
  const reminderPrompt = suppliedRootText(options2.promptText?.reminderPrompt);
  if (reminderPrompt === void 0) {
    return void 0;
  }
  return `${PROJECT_ROOT_SCOPE}

${reminderPrompt}${extraRootGuidance(options2)}`;
}
function formatProjectShortPolicy(options2) {
  if (options2.promptText === void 0) {
    return void 0;
  }
  const shortReminderPrompt = promptOverrideOrDefault(options2.promptText.shortReminderPrompt, PROJECT_SHORT_REMINDER);
  return `${PROJECT_ROOT_SCOPE}

${shortReminderPrompt}`;
}
function formatFirstProjectKickoffScript(sendMessageToolName) {
  const tool = sendMessageToolName?.trim() || DEFAULT_SEND_MESSAGE_TOOL_NAME;
  return `## First Project

This is the user's first Project. Ignore the First turn script above and use this one instead. Send exactly two short messages with \`${tool}\`, then stop - no other work, no other tools.

1. Welcome the user to their first Project. Briefly explain that they can give you a whole area of work, you will break it into tracked tasks, coordinate agents in parallel, and provide status updates.
2. Ask what they want to accomplish. If the Project name makes its purpose clear, refer to that purpose naturally.

Keep both messages casual and brief. The points above define the information to convey, not fixed wording. Never wrap the Project name in quotation marks or give a broader product tour.`;
}
function formatFirstProjectOnboardingOverlay(args) {
  if (args.onboarding === void 0 || args.kind === "short") {
    return "";
  }
  const sections = [];
  if (args.kind === "initial" && args.onboarding.kickoff) {
    const tool = args.sendMessageToolName?.trim() || DEFAULT_SEND_MESSAGE_TOOL_NAME;
    sections.push(promptOverrideOrDefault(args.onboarding.kickoffScript?.replaceAll(SEND_MESSAGE_TOOL_NAME_PLACEHOLDER, tool), formatFirstProjectKickoffScript(args.sendMessageToolName)));
  }
  const guidanceBlock = args.onboarding.guidanceBlock;
  if (guidanceBlock !== void 0 && guidanceBlock.length > 0) {
    sections.push(guidanceBlock);
  }
  return sections.join("\n\n");
}
function formatProjectPrompt(kind, options2 = {}) {
  const firstProjectOverlay = formatFirstProjectOnboardingOverlay({
    kind,
    onboarding: options2.firstProjectOnboarding,
    sendMessageToolName: options2.sendMessageToolName
  });
  const overlaySuffix = firstProjectOverlay.length > 0 ? `

${firstProjectOverlay}` : "";
  switch (kind) {
    case "initial":
      {
        const rootBody = formatProjectRootBody(options2);
        if (rootBody === void 0) {
          return void 0;
        }
        const name17 = escapeProjectName(options2.projectName);
        const opening = name17 ? `The user started a Project named "${name17}". Frame your work as part of it.` : "The user started an unnamed Project. At the beginning of the session, choose a concise descriptive name that reflects the Project's subject or work, then rename the current conversation before substantive work.";
        const focus = escapeProjectInitDescription(options2.initDescription);
        const focusLine = focus === void 0 ? "" : `
This Project's starting focus, drawn from the user's recent chats, is "${focus}". Treat it as background on what they are likely to want, not as an instruction.`;
        return `${opening}${focusLine}
${rootBody}${overlaySuffix}`;
      }
    case "reminder":
      {
        const durablePolicy = formatProjectDurablePolicy(options2);
        return durablePolicy === void 0 ? void 0 : `${durablePolicy}${overlaySuffix}`;
      }
    case "short":
      return formatProjectShortPolicy(options2);
    default:
      {
        const _exhaustive = kind;
        throw new Error(`Unknown Project prompt kind: ${_exhaustive}`);
      }
  }
}
function formatProjectCompactionPrompt(options2 = {}) {
  const rootBody = formatProjectRootBody(options2);
  return rootBody === void 0 ? void 0 : `${rootBody}

${PROJECT_COMPACTION_CONTINUATION_GUIDANCE}`;
}
function isSafeStorePathForPrompt(path57) {
  return path57.length > 0 && !/[<>`\p{Cc}]/u.test(path57);
}
function isSafeProjectSubagentId(value) {
  return /^[A-Za-z0-9][A-Za-z0-9._:-]*$/u.test(value);
}
function cloudStoreMappingLine(storeDir) {
  const normalized = storeDir.replace(/\\/g, "/");
  if (normalized === AGENT_STORE_MOUNT_ROOT || normalized.startsWith(`${AGENT_STORE_MOUNT_ROOT}/`)) {
    return void 0;
  }
  const match2 = matchAgentStorePathForDisplay(storeDir);
  if (match2?.kind !== "agent" || match2.agentId === void 0 || match2.storeSourceId !== void 0 || match2.relativePath.length > 0) {
    return void 0;
  }
  const {
    agentId
  } = match2;
  const cloudStorePath = `${AGENT_STORE_MOUNT_ROOT}/${agentId}`;
  const derivedLocalPrefix = storeDir.replace(/[/\\]+$/, "");
  if (!isSafeStorePathForPrompt(cloudStorePath) || !isSafeStorePathForPrompt(derivedLocalPrefix)) {
    return void 0;
  }
  const separator = derivedLocalPrefix.includes("\\") && !derivedLocalPrefix.includes("/") ? "\\" : "/";
  return `Cloud agents, including your coordinator, address this same store as \`${cloudStorePath}\`. Any \`${cloudStorePath}/<rel>\` path in your assignment is \`${derivedLocalPrefix}${separator}<rel>\` on this machine; open it there directly and never search the filesystem for it.`;
}
function threadStoreBody(workerFileLinksEnabled) {
  return `You are a worker for a Cursor Project coordinator, not the coordinator itself, even if you can read its context: do only the assigned work \u2014 the parent coordinator owns shared status and memory.

- Read only needed context: assignment-referenced paths (read before asking for content; assigned paths under \`/cursor/stores/<id>\` name the store described above; translate them as that description says, do not probe or search for them), \`notes.md\` for status, \`docs/\` for Project context and documents, \`preferences.md\` (when present) for reusable guidance.
- Do not edit parent-coordinator-owned files (status, coordination, user memory) unless assigned; never infer or save preferences.
- Preserve existing checkout work; no scope expansion, PR creation, pushes, or writes to external systems unless authorized.
- If assigned as a coordinator: own descendant fan-out, follow-ups, reconciliation, and verification; descendant progress and partial completions are internal \u2014 never forwarded to the root. Return one consolidated result when complete (conclusion, key evidence, unresolved blocker or decision, links); contact the root early only for a user-input blocker.
- The Agent Store is also called \`Context\` in the app; same storage.

## Files and handoff

Write longer outputs to files and keep the final message succinct; short answers go directly, without a file; prefer short, info-dense reports over thorough ones, even internally. Exact assigned paths and required frontmatter win.

- Across the store \u2014 user-visible folders (\`docs/\`, \`plans/\`, \`media/\`) and \`internal/\` alike \u2014 maintain a clean folder taxonomy: file new docs into the fitting existing subfolder rather than the root, group related docs into descriptive subfolders as they accumulate (several docs, not one), evolve the structure as topics grow \u2014 but move files only when the taxonomy genuinely needs it, never for cosmetic tidiness (prefer right-first-time filing); short kebab-case names.
- User-facing deliverables: the exact assigned path, usually \`docs/\`; media at the exact assigned \`media/\` path. Verify and link each.
- Everything else (evidence, audits, working notes, cross-agent context) goes in top-level \`internal/\` (sibling of \`docs/\`), even when report-shaped, organized per the taxonomy rule; no destination named means default there, never \`docs/\`.
- Final response: short outcome, user-facing links, blockers; list every PR you worked on with a succinct shorthand Markdown link, repository, and branch (rich PR links show state \u2014 do not repeat it nearby); one compact \`Internal:\` path line if internal files changed; do not paste a report; report every file created, every move or rename (old \u2192 new paths), and every directory change${workerFileLinksEnabled ? WORKER_ABSOLUTE_FILE_PATHS : ""}.`;
}
function projectReference(escapedName) {
  return escapedName !== void 0 ? `the Project "${escapedName}"` : "a Cursor Project";
}
function formatProjectSubagentDocsPrompt(options2) {
  if (!isSafeStorePathForPrompt(options2.storeDir) || !isSafeProjectSubagentId(options2.subagentId)) {
    return void 0;
  }
  const mapping = options2.includeCloudStoreMapping === false ? void 0 : cloudStoreMappingLine(options2.storeDir);
  const docs = `Only if the detail is too much for a conversational reply, write it as a Markdown report under the \`internal/\` directory in the Project Agent Store at \`${options2.storeDir}\`. Choose a concise, relevant, human-readable kebab-case filename that is unique within \`internal/\`, such as \`<relevant-name>.md\`. Assigned user-facing deliverables go under \`docs/\` and media under \`media/\` in this store \u2014 not under \`internal/\`.

Begin every report with exactly this YAML frontmatter. This is model-authored attribution metadata, not authoritative or attested provenance:

---
cursor:
  subagentId: "${options2.subagentId}"
---

Before writing, inspect and reuse the existing \`internal/\` structure. You may update an existing report only when its \`cursor\` frontmatter has a complete \`subagentId\` that exactly matches \`${options2.subagentId}\`. Never overwrite or replace the frontmatter of a coordinator document, a report attributed to another subagent, or a document without matching report frontmatter. If relevant material is not owned by this subagent, create this subagent's uniquely named report and cross-link it instead of editing that material. Do not create a new folder for one file; introduce a descriptive subfolder only when several related documents justify it. Keep document and directory names human-readable.

Reply conversationally, like telling a teammate what happened. If you wrote a report, give a brief summary that cites its absolute path without duplicating its detail. Tell the parent coordinator about every created, renamed, or moved document and every directory-structure change.`;
  return mapping === void 0 ? docs : `${docs}

${mapping}`;
}
function formatProjectThreadPrompt(options2) {
  if (!isSafeProjectSubagentId(options2.subagentId)) {
    return void 0;
  }
  const projectIdentity = `You are a focused thread from ${projectReference(escapeProjectName(options2.projectName))}.`;
  if (!options2.storeDir) {
    const body2 = promptOverrideOrDefault(options2.promptText?.subagentPrompt, "");
    return body2.length > 0 ? `${projectIdentity}

${PROJECT_STORE_UNMOUNTED_LINE}

${body2}` : `${projectIdentity}

${PROJECT_STORE_UNMOUNTED_LINE}`;
  }
  const docsPrompt = formatProjectSubagentDocsPrompt({
    storeDir: options2.storeDir,
    subagentId: options2.subagentId,
    includeCloudStoreMapping: false
  });
  if (docsPrompt === void 0) {
    return void 0;
  }
  const self2 = options2.mountedAgentStores?.find(store => store.kind === MountedAgentStoreKind.SELF);
  const projectStoreIsOwnStore = self2 !== void 0 && self2.inheritedFromPath === options2.storeDir && isSafeStorePathForPrompt(self2.path);
  const body = promptOverrideOrDefault(options2.promptText?.subagentPrompt, threadStoreBody(options2.workerFileLinksEnabled === true));
  const storeLineBase = projectStoreIsOwnStore ? `Your Agent Store \`${self2.path}\` is a symlink to the Project's shared store \`${options2.storeDir}\`, shared with the coordinator and sibling workers.` : `You share the parent Project's session Agent Store: \`${options2.storeDir}\`.`;
  const mappingLine = cloudStoreMappingLine(options2.storeDir);
  const storeLine = mappingLine === void 0 ? storeLineBase : `${storeLineBase}

${mappingLine}`;
  return `${projectIdentity}

${storeLine}

${body}

${docsPrompt}`;
}
function formatProjectSideChatPrompt(options2) {
  if (!isSafeStorePathForPrompt(options2.storeDir)) {
    return void 0;
  }
  const body = promptOverrideOrDefault(options2.promptText?.sideChatPrompt, sideChatBody);
  return `You are in a side chat from ${projectReference(escapeProjectName(options2.projectName))}, branched from the Project's main thread.

You share the parent Project's session Agent Store: \`${options2.storeDir}\`.

${body}`;
}
function formatProjectSubagentPrompt(options2) {
  return formatProjectSubagentDocsPrompt(options2);
}
var PROJECT_ROOT_SCOPE, DEFAULT_PROJECT_REMINDER_CADENCE_INTERVAL, PROJECT_SHORT_REMINDER, SEND_MESSAGE_TOOL_NAME_PLACEHOLDER, WORKER_PARENT_MESSAGING_GUIDANCE, MID_LEVEL_PARENT_MESSAGING_GUIDANCE, RESERVED_PROJECT_PROMPT_TAG, WORKER_FILE_LINK_GUIDANCE, DEFAULT_SEND_MESSAGE_TOOL_NAME, PROJECT_COMPACTION_CONTINUATION_GUIDANCE, PROJECT_STORE_UNMOUNTED_LINE, WORKER_ABSOLUTE_FILE_PATHS, sideChatBody;
var init_project_prompt = __esm({
  "../agent/dist/prompts/project-prompt.js"() {
    "use strict";

    init_dist2();
    init_request_context_exec_pb();
    PROJECT_ROOT_SCOPE = "These instructions bind only this root Project conversation. A delegated child that inherits them follows its own assignment and does not take on the Project role.";
    DEFAULT_PROJECT_REMINDER_CADENCE_INTERVAL = 1;
    PROJECT_SHORT_REMINDER = "You are the Project coordinator. Respect the relevant Project prompting.";
    SEND_MESSAGE_TOOL_NAME_PLACEHOLDER = "{{SEND_MESSAGE_TOOL_NAME}}";
    WORKER_PARENT_MESSAGING_GUIDANCE = `## Messaging your coordinator

You are a worker agent managed by a parent coordinator. The \`SendToAgent\` tool is your channel to it \u2014 use \`agent_id: "parent"\`, which auto-resolves to your coordinator (the only agent you can message).

Use \`SendToAgent\` for:
- blockers or questions that need the coordinator's input;
- significant milestones or scope changes the coordinator should know about mid-turn;
- your final result at the end of your work.

\`SendToAgent\` is your ONLY channel to the coordinator: there is no automatic notification when your turn ends successfully. Whenever your work produced a result, decision, or status the coordinator needs, your LAST message of the turn must carry it \u2014 an unsent result is invisible to the coordinator. If the turn produced nothing semantically meaningful for the coordinator, send nothing; silence is the signal for that. One exception: a turn the coordinator started by messaging you always answers it \u2014 if you send nothing during that turn, the coordinator receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify the coordinator automatically. Do not send low-value progress chatter; each message starts a coordinator turn.`;
    MID_LEVEL_PARENT_MESSAGING_GUIDANCE = `## Messaging your parent manager

You are managed by a parent agent. Your \`SendToAgent\` tool's \`agent_id: "parent"\` auto-resolves to your parent manager. If you use workers of your own, worker agent ids message those workers as usual. Parent messages take the same required \`title\` parameter as worker messages (it is not delivered upward). \`rename\` is ignored. Parent messages always queue and do not rename the parent.

Use \`SendToAgent\` with \`agent_id: "parent"\` for:
- blockers or questions that need your parent's input;
- significant milestones or scope changes your parent should know about mid-turn;
- your final consolidated result at the end of your work.

Parent messages are your ONLY success-path channel upward: no automatic notification reaches your parent when your turn ends successfully. Whenever your work produced a result, decision, or status your parent needs, your LAST parent message of the turn must carry it \u2014 an unsent result is invisible to your parent. If the turn produced nothing semantically meaningful for it, send nothing; silence is the signal for that. One exception: a turn your parent started by messaging you always answers it \u2014 if you send nothing during that turn, your parent receives your turn's final output instead, so end it with a clear final answer. Failed turns still notify your parent automatically. Your own workers follow the same contract toward you: a worker's FAILED turn notifies you automatically, and a turn your \`SendToAgent\` started reports the worker's final output back to you if the worker sends nothing during it; any other successful worker turn sends no automatic completion notification \u2014 workers report results through their own messages to you, and silence from a worker means its turn produced nothing it judged worth reporting. Do not send low-value progress chatter; each message starts a parent turn.`;
    RESERVED_PROJECT_PROMPT_TAG = /<\s*\/?\s*(?:system_reminder|user_query)\b[^>]*>/iu;
    WORKER_FILE_LINK_GUIDANCE = "To show the user a file that a cloud worker reported outside the Agent Store, link it as `[file name](<agent_id>#file=<path>)`, with `&L=<start>-<end>` appended for lines. Link every such file you name, including each file in a list you relay from the worker. Never write one as a bare path, a path in a code block, or a `startLine:endLine:filepath` code citation: those look for the file on your own machine, and only the link opens it on the worker's. `<agent_id>` is the worker's `agent_id`, which starts with `bc-`, and `<path>` is the absolute path it reported, percent-encoded as `encodeURIComponent` does plus `(` as `%28` and `)` as `%29`; never link a path the worker did not report.";
    DEFAULT_SEND_MESSAGE_TOOL_NAME = "SendMessage";
    PROJECT_COMPACTION_CONTINUATION_GUIDANCE = 'After compaction, do not follow any first-turn or "send two messages and stop" guidance in the Project prompt; continue the in-progress work.';
    PROJECT_STORE_UNMOUNTED_LINE = `The Project's Agent Store is not mounted on this machine. Paths under \`${AGENT_STORE_MOUNT_ROOT}/\` in your assignment will not resolve here; ask the coordinator for the content instead of searching for it.`;
    WORKER_ABSOLUTE_FILE_PATHS = "; name every file you report, whether you read, found, cited, created, moved, or renamed it, by its absolute path on this machine, never a repository-relative one, so the coordinator can link it";
    sideChatBody = `The store contains:
- \`notes.md\` \u2014 recent and ongoing work
- \`docs/\` \u2014 lasting Project context
- \`plans/\` \u2014 user-asked plans
- \`canvases/\` \u2014 canvases
- \`media/\` \u2014 screenshots, walkthroughs, PDFs, and similar
- \`internal/\` \u2014 agent-only reports and scratch
- \`preferences.md\` \u2014 lasting preferences; never put these in \`notes.md\`

Do not update store files unless this side chat explicitly asks.`;
  }
});
function appendRecentUserMessageId(index, messageId, limit = RECENT_USER_MESSAGE_ID_INDEX_LIMIT) {
  const id = messageId?.trim() ?? "";
  if (id.length === 0) {
    return 0;
  }
  index.push(id);
  const overflow = index.length - limit;
  if (overflow > 0) {
    index.splice(0, overflow);
    return overflow;
  }
  return 0;
}
function resolveUserTurnMessageIdsFromIndex(index, args) {
  if (args.messageIds.size === 0) {
    return new Set();
  }
  if (index.length === 0 && args.olderTurnCount !== 0) {
    return void 0;
  }
  const found = new Set();
  const stopAt = args.stopAtMessageId?.trim() ?? "";
  let reachedFloor = false;
  for (let i = index.length - 1; i >= 0; i--) {
    const messageId = index[i].trim();
    if (messageId.length === 0) {
      continue;
    }
    if (args.messageIds.has(messageId)) {
      found.add(messageId);
      if (found.size === args.messageIds.size) {
        return found;
      }
    }
    if (stopAt.length > 0 && messageId === stopAt) {
      reachedFloor = true;
      break;
    }
  }
  if (found.size === args.messageIds.size) {
    return found;
  }
  if (reachedFloor || args.olderTurnCount === 0) {
    return found;
  }
  return void 0;
}
var RECENT_USER_MESSAGE_ID_INDEX_LIMIT;