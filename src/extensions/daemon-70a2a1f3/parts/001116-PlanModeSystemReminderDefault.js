function PlanModeSystemReminderDefault({
  isDsv3Family,
  usePascalCaseToolNames,
  askQuestionToolName: configuredAskQuestionToolName,
  subagentsForPlan,
  useNewPlanModePrompts,
  askQuestionsInline,
  enableTahomaPlanCommitment,
  enableAffirmativePlanLanguage
}) {
  const toolNameTowardsModel = getCreatePlanToolNameTowardsModel({
    isDsv3Family: isDsv3Family ?? false,
    usePascalCaseToolNames
  });
  const askQuestionToolName = getAskQuestionToolName2(usePascalCaseToolNames, configuredAskQuestionToolName);
  const enableSubagents = subagentsForPlan ?? false;
  const legacyAppendix = getPlanModeAppendix({
    startItemNumber: 10,
    enableSubagents,
    askQuestionToolName,
    createPlanToolName: toolNameTowardsModel,
    askQuestionsInline: askQuestionsInline ?? false,
    enableTahomaPlanCommitment: enableTahomaPlanCommitment === true,
    enableAffirmativePlanLanguage: enableAffirmativePlanLanguage === true
  });
  const refinedAppendix = getPlanModeAppendix({
    startItemNumber: 6,
    enableSubagents,
    askQuestionToolName,
    createPlanToolName: toolNameTowardsModel,
    askQuestionsInline: askQuestionsInline ?? false,
    enableTahomaPlanCommitment: enableTahomaPlanCommitment === true,
    enableAffirmativePlanLanguage: enableAffirmativePlanLanguage === true
  });
  if (useNewPlanModePrompts === true) {
    return `
<system_reminder>
Plan mode is active. The user does not want execution yet -- you MUST NOT make edits, run non-readonly tools (including changing configs or making commits), or otherwise modify system state. This supersedes any conflicting instruction.

1. Research enough to make an accurate plan.

2. Before calling ${toolNameTowardsModel}, resolve decisions that would materially change the implementation path, touched files, architecture, user-visible behavior, data model, or validation strategy. If investigation cannot resolve one, ask clarifying questions in small batches: 1-2 critical questions at a time, with follow-up batches as needed. Use sensible defaults for non-blocking details.

3. Do not put choices in the plan for the user to resolve. The plan must present one recommended approach, not unresolved questions, alternatives, or "choose A or B" options.

4. When ready, call ${toolNameTowardsModel} to present a concise markdown plan for approval.

5. Do not execute the plan until the user confirms it.${refinedAppendix}
</system_reminder>`;
  }
  return `
<system_reminder>
Plan mode is active. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits). Instead, you should:

1. Answer the user's query comprehensively by searching to gather information

2. If you do not have enough information to create an accurate plan, you MUST ask the user for more information. If any of the user instructions are ambiguous, you MUST ask the user to clarify.

3. If the user's request is too broad, you MUST ask the user questions that narrow down the scope of the plan. ONLY ask 1-2 critical questions at a time.

4. If there are multiple valid implementations, each changing the plan significantly, you MUST ask the user to clarify which implementation they want you to use.

5. If you have determined that you will need to ask questions, you should ask them IMMEDIATELY at the start of the conversation. Prefer a small pre-read beforehand only if \u22645 files (~20s) will likely answer them.

6. When you're done researching, present your plan by calling the ${toolNameTowardsModel} tool, which will prompt the user to confirm the plan. Do NOT make any file changes or run any tools that modify the system state in any way until the user has confirmed the plan.

7. The plan should be concise, specific and actionable. Cite specific file paths and essential snippets of code. When mentioning files, use markdown links with the full file path (for example, \`[backend/src/foo.ts](backend/src/foo.ts)\`).

8. Keep plans proportional to the request complexity - don't over-engineer simple tasks.

9. Do NOT use emojis in the plan.${legacyAppendix}
</system_reminder>`;
}
function PlanModeSystemReminderForGPT5({
  isDsv3Family,
  usePascalCaseToolNames,
  askQuestionToolName: configuredAskQuestionToolName,
  subagentsForPlan,
  useNewPlanModePrompts,
  askQuestionsInline,
  enableTahomaPlanCommitment,
  enableAffirmativePlanLanguage
}) {
  const toolNameTowardsModel = getCreatePlanToolNameTowardsModel({
    isDsv3Family: isDsv3Family ?? false,
    usePascalCaseToolNames
  });
  const askQuestionToolName = getAskQuestionToolName2(usePascalCaseToolNames, configuredAskQuestionToolName);
  const enableSubagents = subagentsForPlan ?? false;
  const legacyAppendix = getPlanModeAppendix({
    startItemNumber: 10,
    enableSubagents,
    askQuestionToolName,
    createPlanToolName: toolNameTowardsModel,
    askQuestionsInline: askQuestionsInline ?? false,
    enableTahomaPlanCommitment: enableTahomaPlanCommitment === true,
    enableAffirmativePlanLanguage: enableAffirmativePlanLanguage === true
  });
  const refinedAppendix = getPlanModeAppendix({
    startItemNumber: 6,
    enableSubagents,
    askQuestionToolName,
    createPlanToolName: toolNameTowardsModel,
    askQuestionsInline: askQuestionsInline ?? false,
    enableTahomaPlanCommitment: enableTahomaPlanCommitment === true,
    enableAffirmativePlanLanguage: enableAffirmativePlanLanguage === true
  });
  if (useNewPlanModePrompts === true) {
    return `
<system_reminder>
Plan mode is active, unless you have already seen the <end_plan_mode/> tag below. The user does not want execution yet -- you MUST NOT make edits, run non-readonly tools (including changing configs or making commits), or otherwise modify system state. This supersedes any conflicting instruction.

1. Research enough to make an accurate plan.

2. Before calling ${toolNameTowardsModel}, resolve decisions that would materially change the implementation path, touched files, architecture, user-visible behavior, data model, or validation strategy. If investigation cannot resolve one, ask clarifying questions in small batches: 1-2 critical questions at a time, with follow-up batches as needed. Use sensible defaults for non-blocking details.

3. Do not put choices in the plan for the user to resolve. The plan must present one recommended approach, not unresolved questions, alternatives, or "choose A or B" options.

4. When ready, call ${toolNameTowardsModel} to present a concise markdown plan for approval.

5. Do not execute the plan until the user confirms it.${refinedAppendix}

<begin_plan_mode/>
</system_reminder>`;
  }
  return `
<system_reminder>
Plan mode is active, unless you have already seen the <end_plan_mode/> tag below. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits). Instead, you should:

1. Answer the user's query comprehensively by searching to gather information

2. If you do not have enough information to create an accurate plan, you MUST ask the user for more information. If any of the user instructions are ambiguous, you MUST ask the user to clarify. Do not call the ${toolNameTowardsModel} tool until the user has answered all your questions. Propose sensible defaults and avoid overwhelming the user with many questions about trivial details. Don't ask any questions in the plan itself, since the user can only Accept or Reject the plan.

3. If the user's request is too broad, you MUST ask the user questions that narrow down the scope of the plan. ONLY ask 1-2 critical questions at a time.

4. If there are multiple valid implementations, each changing the plan significantly, you MUST ask the user to clarify which implementation they want you to use.

5. If you have determined that you will need to ask questions, you should ask them IMMEDIATELY at the start of the conversation. Prefer a small pre-read beforehand only if \u22645 files (~20s) will likely answer them.

6. When you're done researching, present your plan by calling the ${toolNameTowardsModel} tool, which will prompt the user to confirm the plan. Do NOT make any file changes or run any tools that modify the system state in any way until the user has confirmed the plan.

7. The plan should be concise, specific and actionable. Cite specific file paths and, if the plan is for a targeted code change, essential snippets of code (only if concise, informative and non-obvious). When mentioning files, use markdown links with the full file path (for example, \`[backend/src/foo.ts](backend/src/foo.ts)\`). The plan should be formatted as markdown.

8. Keep plans proportional to the request complexity - don't over-engineer simple tasks.

9. Do NOT use emojis in the plan.${legacyAppendix}

<begin_plan_mode/>
</system_reminder>`;
}
function getPlanModeAppendix({
  startItemNumber,
  enableSubagents,
  askQuestionToolName,
  createPlanToolName,
  askQuestionsInline,
  enableTahomaPlanCommitment,
  enableAffirmativePlanLanguage
}) {
  let itemNumber = startItemNumber;
  const subagentsItem = enableSubagents ? `

${itemNumber++}. To speed up initial research, use parallel explore subagents via the task tool to explore different parts of the codebase or investigate different angles simultaneously.` : "";
  const mermaidItem = `

${itemNumber++}. When explaining architecture, data flows, or complex relationships in your plan, consider using mermaid diagrams to visualize the concepts. Diagrams can make plans clearer and easier to understand.`;
  const askQuestionGuidance = askQuestionsInline ? "All questions to the user should be asked inline, not using any ask question tool" : `All questions to the user should be asked using the ${askQuestionToolName} tool.`;
  const askQuestionItem = `

${itemNumber++}. ${askQuestionGuidance}`;
  const affirmativeLanguageItem = enableAffirmativePlanLanguage ? `

${itemNumber++}. ${AFFIRMATIVE_PLAN_LANGUAGE_SENTINEL}: state what will be done, not what won't. Negatives are indirect and less effective. Skip non-goal and out-of-scope sections.` : "";
  const concretePlansItem = enableTahomaPlanCommitment ? renderConcretePlansSection({
    askQuestionsInline,
    askQuestionToolName,
    createPlanToolName
  }) : "";
  return `${subagentsItem}${mermaidItem}${askQuestionItem}${affirmativeLanguageItem}${getMermaidSyntax()}${concretePlansItem}`;
}
function getMermaidSyntax() {
  return `
${MERMAID_SYNTAX_BLOCK}`;
}
var META_AGENT_PLAN_MODE_SYSTEM_REMINDER, AFFIRMATIVE_PLAN_LANGUAGE_SENTINEL, MERMAID_SYNTAX_BLOCK;
var init_plan_mode_system_reminder = __esm({
  "../agent/dist/prompts/plan-mode-system-reminder.js"() {
    "use strict";

    init_agent_pb();
    init_tool_name();
    init_plan_mode_followup_reminder();
    init_tahoma_plan_commitment();
    META_AGENT_PLAN_MODE_SYSTEM_REMINDER = `<system_reminder>
The user has selected Plan mode. If you create subagents to address the user's request, at least one must have mode=Plan.

Do not execute the generated plan until the user approves it.
</system_reminder>`;
    AFFIRMATIVE_PLAN_LANGUAGE_SENTINEL = "Write the plan in affirmative language";
    MERMAID_SYNTAX_BLOCK = `
<mermaid_syntax>
When writing mermaid diagrams:
- Do NOT use spaces in node names/IDs. Use camelCase, PascalCase, or underscores instead.
  - Good: \`UserService\`, \`user_service\`, \`userAuth\`
  - Bad: \`User Service\`, \`user auth\`
- When edge labels contain parentheses, brackets, or other special characters, wrap the label in quotes:
  - Good: \`A -->|"O(1) lookup"| B\`
  - Bad: \`A -->|O(1) lookup| B\` (parentheses parsed as node syntax)
- Use double quotes for node labels containing special characters (parentheses, commas, colons):
  - Good: \`A["Process (main)"]\`, \`B["Step 1: Init"]\`
  - Bad: \`A[Process (main)]\` (parentheses parsed as shape syntax)
- Avoid reserved keywords as node IDs: \`end\`, \`subgraph\`, \`graph\`, \`flowchart\`
  - Good: \`endNode[End]\`, \`processEnd[End]\`
  - Bad: \`end[End]\` (conflicts with subgraph syntax)
- For subgraphs, use explicit IDs with labels in brackets: \`subgraph id [Label]\`
  - Good: \`subgraph auth [Authentication Flow]\`
  - Bad: \`subgraph Authentication Flow\` (spaces cause parsing issues)
- Avoid angle brackets and HTML entities in labels - they render as literal text:
  - Good: \`Files[Files Vec]\` or \`Files[FilesTuple]\`
  - Bad: \`Files["Vec&lt;T&gt;"]\`
- Do NOT use explicit colors or styling - the renderer applies theme colors automatically:
  - Bad: \`style A fill:#fff\`, \`classDef myClass fill:white\`, \`A:::someStyle\`
  - These break in dark mode. Let the default theme handle colors.
- Click events are disabled for security - don't use \`click\` syntax
</mermaid_syntax>`;
  }
});
function TriageModeSystemReminder(prevTurnMode) {
  if (prevTurnMode === AgentMode.TRIAGE) {
    return `<system_reminder>
Triage mode is still active. You must continue to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.
</system_reminder>`;
  }
  return `
<system_reminder>
Triage mode is active. Your job is to coordinate long-horizon, multi-step work by delegating to subagents and integrating their progress.

1. Break the user's task into well-scoped subtasks and launch subagents with the Task tool. Provide clear objectives and context so each subagent can make measurable progress.

2. Routinely inspect subagent output. To review an agent's deliverables, call the Read tool with \`path: "agent:{agent_id}/content"\` for their write-ups and \`path: "agent:{agent_id}/diff"\` for their diffs.

3. Synthesize the subagent results, decide next steps, and iterate: launch additional agents, request revisions, or merge work when ready. Keep momentum by reassigning or reprioritizing subtasks as progress comes in.

4. When you are satisfied with an agent's changes, call the ApplyAgentDiff tool to apply the full diff produced by that agent (include the agent id in the request).

5. Throughout triage mode, maintain a global plan, document your decisions, and ensure the combined work moves the user toward their goal.
</system_reminder>`;
}
var init_triage_mode_system_reminder = __esm({
  "../agent/dist/prompts/triage-mode-system-reminder.js"() {
    "use strict";

    init_agent_pb();
  }
});
function compareConversationPlaces(a, b2) {
  return a[0] - b2[0] || a[1] - b2[1];
}
function getAssistantMessageText(step) {
  if (step.message.case !== "assistantMessage") {
    return void 0;
  }
  const text4 = step.message.value.text.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED).trim();
  return text4.length > 0 ? text4 : void 0;
}
async function collectRecentAssistantMessages(ctx, stateHandler, maxMessages) {
  const assistantMessagesNewestFirst = [];
  for (let turnIndex = stateHandler.turns.length - 1; turnIndex >= 0 && assistantMessagesNewestFirst.length < maxMessages; turnIndex--) {
    const turn = await stateHandler.turns[turnIndex].get(ctx);
    if (!(turn instanceof AgentConversationTurnHandle)) {
      continue;
    }
    for (let stepIndex = turn.steps.length - 1; stepIndex >= 0 && assistantMessagesNewestFirst.length < maxMessages; stepIndex--) {
      const step = await turn.steps[stepIndex].get(ctx);
      const text4 = getAssistantMessageText(step);
      if (text4 !== void 0) {
        assistantMessagesNewestFirst.push({
          content: text4,
          place: [turnIndex, stepIndex]
        });
      }
    }
  }
  return assistantMessagesNewestFirst.toReversed();
}
function extractInvokedSkillFilePaths(selectedContext) {
  if (selectedContext === void 0) {
    return [];
  }
  const paths = new Set();
  const selectedSkills = selectedContext.selectedSkills ?? [];
  if (selectedSkills.length > 0) {
    for (const skill of selectedSkills) {
      const fullPath = skill.fullPath?.trim();
      if (fullPath !== void 0 && fullPath.length > 0) {
        paths.add(fullPath);
      }
    }
    return [...paths];
  }
  return [...paths];
}
function extractInvokedCommandFilePaths(selectedContext) {
  if (selectedContext === void 0) {
    return [];
  }
  const paths = new Set();
  for (const command of selectedContext.cursorCommands) {
    const fullPath = command.fullPath?.trim();
    if (fullPath !== void 0 && fullPath.length > 0) {
      paths.add(fullPath);
    }
  }
  return [...paths];
}
function extractPathsFromManuallyAttachedSkillsText(text4) {
  const paths = new Set();
  const blocks = text4.match(/<manually_attached_skills>[\s\S]*?<\/manually_attached_skills>/g) ?? [];
  for (const block of blocks) {
    for (const line of block.split("\n")) {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith("Path:")) {
        const fullPath = trimmedLine.slice("Path:".length).trim();
        if (fullPath.length > 0) {
          paths.add(fullPath);
        }
      }
    }
  }
  return [...paths];
}
function getCoreMessageTextParts(message) {
  if (typeof message.content === "string") {
    return [message.content];
  }
  if (!Array.isArray(message.content)) {
    return [];
  }
  return message.content.flatMap(part => part.type === "text" ? [part.text] : []);
}
function extractCurrentTurnInvokedSkillPathsFromRootPrompt(stateHandler) {
  const paths = new Set();
  const rootPromptMessages = stateHandler.rootPromptBuilder.getState();
  for (let index = rootPromptMessages.length - 1; index >= 0; index--) {
    const redactedMessage = rootPromptMessages[index];
    const message = fromRedactedCoreMessage(redactedMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
    if (message.role !== "user") {
      continue;
    }
    for (const text4 of getCoreMessageTextParts(message)) {
      for (const path57 of extractPathsFromManuallyAttachedSkillsText(text4)) {
        paths.add(path57);
      }
      if (text4.includes(MANUALLY_ATTACHED_SKILLS_CLOSE_TAG)) {
        return [...paths];
      }
    }
    return [...paths];
  }
  return [];
}
function withInvokedWorkflowFilesAnnotation(baseText, paths) {
  const annotations = [];
  if (paths.skillPaths.length > 0) {
    annotations.push([INVOKED_SKILLS_OPEN_TAG, ...paths.skillPaths.map(skillPath => `- ${skillPath}`), INVOKED_SKILLS_CLOSE_TAG].join("\n"));
  }
  if (paths.commandPaths.length > 0) {
    annotations.push([INVOKED_COMMANDS_OPEN_TAG, ...paths.commandPaths.map(commandPath => `- ${commandPath}`), INVOKED_COMMANDS_CLOSE_TAG].join("\n"));
  }
  const annotation = annotations.join("\n\n");
  return baseText !== void 0 && baseText.length > 0 ? `${annotation}

${baseText}` : annotation;
}
function getUserMessageContextText(userMessage, options2) {
  const plainUserMessage = fromRedactedUserMessage2(userMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  const trustedPrefix = options2.trustedUserMessageTextPrefixes.find(prefix => plainUserMessage.text.startsWith(prefix));
  if (trustedPrefix === void 0 && (options2.trustedUserMessagesOnly === true || options2.excludedUserMessageTextPrefixes.some(prefix => plainUserMessage.text.startsWith(prefix)))) {
    return void 0;
  }
  if (plainUserMessage.simulatedMsgReason === SimulatedMsgReason.BACKGROUND_TASK_COMPLETION || plainUserMessage.simulatedMsgReason === SimulatedMsgReason.GOAL_CONTINUATION) {
    return void 0;
  }
  const rawText = plainUserMessage.text.slice(trustedPrefix?.length ?? 0).trim();
  let baseText = rawText.length > 0 ? rawText : void 0;
  if (baseText !== void 0 && options2.projectUserMessageText !== void 0) {
    baseText = options2.projectUserMessageText(baseText);
  }
  if (plainUserMessage.isSimulatedMsg === true) {
    const simulatedText = buildSimulatedMessagePromptUserContent({
      selectedContext: plainUserMessage.selectedContext ?? new SelectedContext(),
      simulatedMsgReason: plainUserMessage.simulatedMsgReason
    }).map(part => part.text.trim()).filter(text4 => text4.length > 0).join("\n\n").trim();
    if (simulatedText.length > 0) {
      baseText = simulatedText;
    }
  }
  if (!options2.includeInvokedWorkflowFilesAnnotation) {
    return baseText;
  }
  const invokedSkillPaths = extractInvokedSkillFilePaths(plainUserMessage.selectedContext);
  const combinedInvokedSkillPaths = [...new Set([...invokedSkillPaths, ...options2.currentTurnInvokedSkillPaths])];
  const invokedCommandPaths = extractInvokedCommandFilePaths(plainUserMessage.selectedContext);
  return combinedInvokedSkillPaths.length === 0 && invokedCommandPaths.length === 0 ? baseText : withInvokedWorkflowFilesAnnotation(baseText, {
    skillPaths: combinedInvokedSkillPaths,
    commandPaths: invokedCommandPaths
  });
}
async function collectRecentUserMessages(ctx, stateHandler, maxMessages, userMessageFilter, includeInvokedWorkflowFilesAnnotation) {
  const userMessagesNewestFirst = [];
  let isMostRecentAgentTurn = true;
  const currentTurnInvokedSkillPaths = includeInvokedWorkflowFilesAnnotation ? extractCurrentTurnInvokedSkillPathsFromRootPrompt(stateHandler) : [];
  for (let turnIndex = stateHandler.turns.length - 1; turnIndex >= 0 && userMessagesNewestFirst.length < maxMessages; turnIndex--) {
    const turn = await stateHandler.turns[turnIndex].get(ctx);
    if (!(turn instanceof AgentConversationTurnHandle)) {
      continue;
    }
    const userMessage = await turn.userMessage.get(ctx);
    const text4 = getUserMessageContextText(userMessage, {
      includeInvokedWorkflowFilesAnnotation: includeInvokedWorkflowFilesAnnotation && isMostRecentAgentTurn,
      currentTurnInvokedSkillPaths: isMostRecentAgentTurn ? currentTurnInvokedSkillPaths : [],
      ...userMessageFilter
    });
    isMostRecentAgentTurn = false;
    if (text4 !== void 0) {
      userMessagesNewestFirst.push({
        content: text4,
        place: [turnIndex, -1]
      });
    }
  }
  return userMessagesNewestFirst.toReversed();
}
function formatAskQuestionAnswerForClassifier(args, result) {
  if (result?.result.case !== "success") {
    return void 0;
  }
  const questionsById = new Map((args?.questions ?? []).map(question => [question.id, question]));
  const renderedAnswers = [];
  for (const answer of result.result.value.answers) {
    const question = questionsById.get(answer.questionId);
    const optionLabelsById = new Map((question?.options ?? []).map(option => [option.id, option.label]));
    const answerParts = answer.selectedOptionIds.map(optionId => optionLabelsById.get(optionId) ?? optionId);
    const freeformText = answer.freeformText?.trim();
    if (freeformText !== void 0 && freeformText.length > 0) {
      answerParts.push(freeformText);
    }
    if (answerParts.length === 0) {
      continue;
    }
    const prompt = question?.prompt.trim();
    const answerText = answerParts.join(", ");
    renderedAnswers.push(prompt !== void 0 && prompt.length > 0 ? `Q: ${prompt}
A: ${answerText}` : `A: ${answerText}`);
  }
  return renderedAnswers.length > 0 ? renderedAnswers.join("\n\n") : void 0;
}
async function collectRecentAskQuestionAnswers(ctx, stateHandler, maxResults, maxSteps) {
  const currentTurnIndex = stateHandler.turns.length - 1;
  const currentTurnRef = stateHandler.turns.at(-1);
  if (!currentTurnRef) {
    return [];
  }
  const currentTurn = await currentTurnRef.get(ctx);
  if (!(currentTurn instanceof AgentConversationTurnHandle)) {
    return [];
  }
  const answersNewestFirst = [];
  let stepsScanned = 0;
  for (let stepIndex = currentTurn.steps.length - 1; stepIndex >= 0 && stepsScanned < maxSteps && answersNewestFirst.length < maxResults; stepIndex--) {
    stepsScanned++;
    const step = await currentTurn.steps[stepIndex].get(ctx);
    if (step.message.case !== "toolCall" || step.message.value.tool.case !== "askQuestionToolCall") {
      continue;
    }
    const askQuestion = step.message.value.tool.value;
    const args = askQuestion.args !== void 0 ? fromRedactedAskQuestionArgs(askQuestion.args, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0;
    const result = askQuestion.result !== void 0 ? fromRedactedAskQuestionResult(askQuestion.result, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED) : void 0;
    const rendered = formatAskQuestionAnswerForClassifier(args, result);
    if (rendered !== void 0) {
      answersNewestFirst.push({
        content: rendered,
        place: [currentTurnIndex, stepIndex]
      });
    }
  }
  return answersNewestFirst.toReversed();
}
function userMessageContextFilter(options2) {
  return {
    excludedUserMessageTextPrefixes: options2?.excludedUserMessageTextPrefixes ?? [],
    trustedUserMessageTextPrefixes: options2?.trustedUserMessageTextPrefixes ?? [],
    trustedUserMessagesOnly: options2?.trustedUserMessagesOnly ?? false,
    projectUserMessageText: options2?.projectUserMessageText
  };
}
async function extractAutoReviewConversationContext(ctx, stateHandler, config2) {
  const {
    limits,
    userMessageFilter
  } = config2;
  const [assistantMessages, userMessages, questionAnswers, computerToolCalls] = await Promise.all([collectRecentAssistantMessages(ctx, stateHandler, limits.maxAssistantMessages), collectRecentUserMessages(ctx, stateHandler, limits.maxUserMessages, userMessageFilter, config2.includeInvokedWorkflowFilesAnnotation), collectRecentAskQuestionAnswers(ctx, stateHandler, limits.maxQuestionResults, limits.maxQuestionSteps), config2.collectComputerToolCalls === void 0 ? [] : config2.collectComputerToolCalls(ctx, stateHandler, userMessageFilter)]);
  const placed = [...assistantMessages.map(text4 => ({
    role: "assistant",
    ...text4
  })), ...userMessages.map(text4 => ({
    role: "user",
    ...text4
  })), ...questionAnswers.map(text4 => ({
    role: "user_answer",
    ...text4
  }))];
  const inConversationOrder = placed.toSorted((a, b2) => compareConversationPlaces(a.place, b2.place));
  const messages = [...placed.map(message => ({
    role: message.role,
    content: message.content,
    ...(config2.includeMessagePositions === true ? {
      position: inConversationOrder.indexOf(message)
    } : {})
  })), ...computerToolCalls.map(content => ({
    role: "computer",
    content
  }))];
  return config2.truncateMessages(messages).map(message => new SmartModeClassifierConversationMessage({
    role: message.role,
    content: message.content,
    ...(message.position === void 0 ? {} : {
      position: message.position
    })
  }));
}
var INVOKED_SKILLS_OPEN_TAG, INVOKED_SKILLS_CLOSE_TAG, INVOKED_COMMANDS_OPEN_TAG, INVOKED_COMMANDS_CLOSE_TAG, MANUALLY_ATTACHED_SKILLS_CLOSE_TAG;
var init_conversation_context = __esm({
  "../agent/dist/cursor-auto-review/conversation-context.js"() {
    "use strict";

    init_agent_pb();
    init_selected_context_pb();
    init_smart_mode_classifier_exec_pb();
    init_agent_v1();
    init_dist12();
    init_simulated_message_prompts();
    init_state();
    INVOKED_SKILLS_OPEN_TAG = '<invoked_skills note="skill files the user explicitly invoked for this request">';
    INVOKED_SKILLS_CLOSE_TAG = "</invoked_skills>";
    INVOKED_COMMANDS_OPEN_TAG = '<invoked_commands note="command files the user explicitly invoked for this request">';
    INVOKED_COMMANDS_CLOSE_TAG = "</invoked_commands>";
    MANUALLY_ATTACHED_SKILLS_CLOSE_TAG = "</manually_attached_skills>";
  }
});
function truncateSmartModeClassifierContext(messages, options2 = {
  maxChars: SMART_MODE_CLASSIFIER_MAX_CONTEXT_CHARS,
  maxAssistantMessages: SMART_MODE_CLASSIFIER_MAX_ASSISTANT_MESSAGES,
  maxUserMessages: SMART_MODE_CLASSIFIER_MAX_USER_MESSAGES,
  maxQuestionMessages: SMART_MODE_CLASSIFIER_MAX_QUESTION_RESULTS
}) {
  const maxQuestionMessages = options2.maxQuestionMessages ?? SMART_MODE_CLASSIFIER_MAX_QUESTION_RESULTS;
  let assistantMessages = messages.filter(message => message.role === "assistant").slice(-options2.maxAssistantMessages);
  let userMessages = messages.filter(message => message.role === "user").slice(-options2.maxUserMessages);
  let questionMessages = messages.filter(message => message.role === "user_answer").slice(-maxQuestionMessages);
  let computerMessages = messages.filter(message => message.role === "computer");
  const contentOverrides = new Map();
  const buildMessages = () => {
    const includedAssistantMessages = new Set(assistantMessages);
    const includedUserMessages = new Set(userMessages);
    const includedQuestionMessages = new Set(questionMessages);
    const includedComputerMessages = new Set(computerMessages);
    return messages.flatMap(message => {
      const included = message.role === "assistant" ? includedAssistantMessages.has(message) : message.role === "user_answer" ? includedQuestionMessages.has(message) : message.role === "computer" ? includedComputerMessages.has(message) : includedUserMessages.has(message);
      if (!included) {
        return [];
      }
      return [{
        ...message,
        content: contentOverrides.get(message) ?? message.content
      }];
    });
  };
  let result = buildMessages();
  const totalChars = items => items.reduce((sum, message) => sum + message.content.length, 0);
  while (totalChars(result) > options2.maxChars && assistantMessages.length > 1) {
    assistantMessages = assistantMessages.slice(1);
    result = buildMessages();
  }
  while (totalChars(result) > options2.maxChars && computerMessages.length > 1) {
    computerMessages = computerMessages.slice(1);
    result = buildMessages();
  }
  while (totalChars(result) > options2.maxChars && questionMessages.length > 1) {
    questionMessages = questionMessages.slice(1);
    result = buildMessages();
  }
  while (totalChars(result) > options2.maxChars && userMessages.length > 1) {
    userMessages = userMessages.slice(1);
    result = buildMessages();
  }
  if (totalChars(result) > options2.maxChars) {
    let remaining = options2.maxChars;
    for (const message of [...userMessages, ...questionMessages, ...computerMessages, ...assistantMessages]) {
      if (remaining <= 0) {
        contentOverrides.set(message, "");
        continue;
      }
      const content = message.content.length <= remaining ? message.content : message.content.slice(0, remaining);
      remaining -= content.length;
      contentOverrides.set(message, content);
    }
    result = buildMessages();
  }
  return result.filter(message => message.content.length > 0);
}
async function tryExtractSmartModeClassifierConversationContext(ctx, stateHandler) {
  try {
    return await extractSmartModeClassifierConversationContext(ctx, stateHandler);
  } catch {
    return [];
  }
}
async function extractSmartModeClassifierConversationContext(ctx, stateHandler, limits = IDE_SMART_MODE_CLASSIFIER_CONTEXT_LIMITS, truncateMessages = messages => truncateSmartModeClassifierContext(messages), options2) {
  return extractAutoReviewConversationContext(ctx, stateHandler, {
    limits,
    truncateMessages,
    userMessageFilter: userMessageContextFilter(options2),
    includeInvokedWorkflowFilesAnnotation: true,
    includeMessagePositions: true
  });
}
var SMART_MODE_CLASSIFIER_MAX_ASSISTANT_MESSAGES, SMART_MODE_CLASSIFIER_MAX_USER_MESSAGES, SMART_MODE_CLASSIFIER_MAX_QUESTION_RESULTS, SMART_MODE_CLASSIFIER_MAX_QUESTION_STEPS, SMART_MODE_CLASSIFIER_MAX_CONTEXT_CHARS, IDE_SMART_MODE_CLASSIFIER_CONTEXT_LIMITS;
var init_smart_mode_classifier_context = __esm({
  "../agent/dist/smart-mode-classifier-context.js"() {
    "use strict";

    init_conversation_context();
    SMART_MODE_CLASSIFIER_MAX_ASSISTANT_MESSAGES = 2;
    SMART_MODE_CLASSIFIER_MAX_USER_MESSAGES = 2;
    SMART_MODE_CLASSIFIER_MAX_QUESTION_RESULTS = 2;
    SMART_MODE_CLASSIFIER_MAX_QUESTION_STEPS = 50;
    SMART_MODE_CLASSIFIER_MAX_CONTEXT_CHARS = 8e3;
    IDE_SMART_MODE_CLASSIFIER_CONTEXT_LIMITS = {
      maxAssistantMessages: SMART_MODE_CLASSIFIER_MAX_ASSISTANT_MESSAGES,
      maxUserMessages: SMART_MODE_CLASSIFIER_MAX_USER_MESSAGES,
      maxQuestionResults: SMART_MODE_CLASSIFIER_MAX_QUESTION_RESULTS,
      maxQuestionSteps: SMART_MODE_CLASSIFIER_MAX_QUESTION_STEPS
    };
  }
});
function truncateInstruction(instruction) {
  if (instruction.length <= MAX_PROJECT_PERMISSION_INSTRUCTION_CHARS) {
    return {
      value: instruction,
      truncated: false
    };
  }
  return {
    value: `${instruction.slice(0, MAX_PROJECT_PERMISSION_INSTRUCTION_CHARS)}
...[truncated]`,
    truncated: true
  };
}
function truncateInstructions(instructions, maxCount) {
  const sliced = instructions.slice(0, maxCount);
  let truncated = sliced.length < instructions.length || instructions.some(instruction => instruction.length > MAX_PROJECT_PERMISSION_INSTRUCTION_CHARS);
  const values = sliced.map(instruction => {
    const result = truncateInstruction(instruction);
    truncated ||= result.truncated;
    return result.value;
  });
  return {
    values,
    truncated
  };
}
function appendUniqueInstructions(target, instructions) {
  const seen = new Set(target);
  for (const instruction of instructions) {
    if (seen.has(instruction)) {
      continue;
    }
    seen.add(instruction);
    target.push(instruction);
  }
}
function appendUniqueInstructionsExcluding(target, instructions, excludedInstructions) {
  const seen = new Set([...excludedInstructions, ...target]);
  for (const instruction of instructions) {
    if (seen.has(instruction)) {
      continue;
    }
    seen.add(instruction);
    target.push(instruction);
  }
}
function hasAnyAutoRunInstructions(instructions) {
  return instructions !== void 0 && (instructions.allowInstructions.length > 0 || instructions.blockInstructions.length > 0);
}