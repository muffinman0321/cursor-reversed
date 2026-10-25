function buildTaskParametersSchema(configs, options2) {
  const inheritGuidance = options2.subagentInheritGuidance ?? options2.subagentModelsInUserInfo === true;
  const catalogUpdateSuffix = options2.catalogUpdatesOnUserTurns === true ? CATALOG_UPDATE_LOCATION_SUFFIX : "";
  const modelListLocationSentence = options2.subagentModelsInUserInfo === true ? `The available model slugs are listed in <available_subagent_models> in the initial user-info message${catalogUpdateSuffix}. ` : "The available model slugs are listed in this tool's description. ";
  const modelFailureModeSentence = "An invalid slug fails the call with the allowed list \u2014 pick a listed slug or omit this parameter; never retry an invalid slug unchanged. ";
  const baseModelDescription = options2.modelParameterDescription ?? (inheritGuidance ? `Optional model slug for this agent. If provided, it must resolve to one of the available model slugs. ${modelListLocationSentence}${modelFailureModeSentence}If omitted, the subagent uses the same model as the parent agent. Do not pass if resume field is set (prior model will be used). Use "inherit" unless the user explicitly requested another listed model.` : `Optional model slug for this agent. If provided, it must resolve to one of the available model slugs. ${modelListLocationSentence}${modelFailureModeSentence}If omitted, the subagent uses the same model as the parent agent. Do not pass if resume field is set (prior model will be used). Only choose an explicit model when the user directly requests it.`);
  const configNames = configs.map(c => getSubagentTypeName(c.subagent_type));
  const enumValues = configNames;
  const normalizedToCanonical = new Map();
  for (const canonicalName of configNames) {
    const normalizedName = normalizeSubagentTypeName(canonicalName);
    normalizedToCanonical.set(normalizedName, canonicalName);
  }
  const resumeOnlyNames = (options2.resumeOnlySubagentConfigs ?? []).map(config2 => getSubagentTypeName(config2.subagent_type));
  const parsingNormalizedToCanonical = new Map(normalizedToCanonical);
  for (const canonicalName of resumeOnlyNames) {
    const normalizedName = normalizeSubagentTypeName(canonicalName);
    if (!parsingNormalizedToCanonical.has(normalizedName)) {
      parsingNormalizedToCanonical.set(normalizedName, canonicalName);
    }
  }
  const promptField = external_exports.string().refine(value => value.trim().length > 0, {
    message: "prompt is required"
  }).describe("The task for the agent to perform");
  const modelField = external_exports.preprocess(value => value === null ? void 0 : value, external_exports.string().optional()).describe(baseModelDescription);
  const supportsAsyncSubagentResume = options2.useClientSideSubagent || options2.includeRunInBackgroundInTaskSchema === true;
  const baseResumeDescription = supportsAsyncSubagentResume ? `Optional agent ID to resume from. If provided, sends a follow-up message to the agent after it has completed. Requests to a currently running asynchronous agent ${options2.enableSubagentInterrupt ? "fail unless `interrupt` is true; set `interrupt` to true only when you intend to interrupt the running agent." : "fail; wait for completion before resuming."}` : "Optional agent ID to resume from. If provided, the agent will continue from the previous execution transcript.";
  const resumeFieldDescription = options2.allowResumeSelfFork ? `${baseResumeDescription} Use "${TASK_RESUME_SELF_SENTINEL}" to start a new agent with your own entire conversation history as a starting point (aka 'self-fork').` : baseResumeDescription;
  const resumeField = external_exports.string().optional().describe(resumeFieldDescription);
  const interruptField = lenientBoolean().optional().describe("If true and `resume` targets a running async agent, interrupt the current run and send this prompt immediately. Only use when the user explicitly asks to interrupt or change what the running agent is doing.");
  const defaultSubagentTypeName = configNames.includes(GENERAL_PURPOSE_SUBAGENT_TYPE) ? GENERAL_PURPOSE_SUBAGENT_TYPE : enumValues[0];
  const normalizeSubagentTypeWithNames = (value, names3) => {
    if (value === null || value === void 0) return void 0;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed.length === 0) return void 0;
      const normalizedInput = normalizeSubagentTypeName(trimmed);
      const canonicalName = names3.get(normalizedInput);
      if (canonicalName === void 0) {
        return trimmed;
      }
      return canonicalName === trimmed ? canonicalName : reportShim(subagentTypeSpelling.applied(canonicalName)).value;
    }
    return value;
  };
  const normalizeSubagentType = value => normalizeSubagentTypeWithNames(value, normalizedToCanonical);
  const preprocessSubagentType = value => {
    const normalized = normalizeSubagentType(value);
    return normalized === void 0 ? defaultSubagentTypeName : normalized;
  };
  const normalizeParsingSubagentType = value => normalizeSubagentTypeWithNames(value, parsingNormalizedToCanonical);
  const subagentTypeDescription = `Subagent type to use for this task. Must be one of: ${configNames.join(", ")}.`;
  const parsingTypeEnum = external_exports.enum([enumValues[0], ...enumValues.slice(1), ...resumeOnlyNames]);
  const defaultingSubagentTypeField = external_exports.preprocess(preprocessSubagentType, external_exports.enum(enumValues)).describe(subagentTypeDescription);
  const explicitSubagentTypeField = external_exports.preprocess(normalizeSubagentType, external_exports.enum(enumValues)).describe(subagentTypeDescription);
  const parsingSubagentTypeField = external_exports.preprocess(normalizeParsingSubagentType, parsingTypeEnum.optional()).describe(subagentTypeDescription);
  const modelFacingSubagentTypeField = options2.subagentModelsInUserInfo === true ? external_exports.preprocess(options2.requireExplicitSubagentTypeForNewSession === true ? normalizeSubagentType : preprocessSubagentType, external_exports.string()).describe(`Subagent type to use for this task. Available types are listed in the initial user-info message${catalogUpdateSuffix}.`) : options2.requireExplicitSubagentTypeForNewSession === true ? explicitSubagentTypeField : defaultingSubagentTypeField;
  const fileAttachmentsField = lenientArray(external_exports.array(external_exports.string()), {
    field: "file_attachments",
    primitiveItems: true
  }).optional().describe("Optional array of file paths to images or videos to attach to the subagent. Files are read and attached to the subagent's context. Use to forward relevant media to any subagent (e.g. pass a user-attached image's saved file path so the subagent sees the actual image rather than a prose description).");
  const environmentField = external_exports.enum(["local", "cloud"]).optional().describe('Optional execution environment for the subagent. Use "local" (default) for normal local subagents, or "cloud" to run the subagent as a cloud agent (i.e. in its own separate worktree). ONLY set to cloud if the user explicitly requests a cloud subagent. DO NOT set to cloud if user does not request cloud. Cloud subagents will work on their own git branch on their own VM. After subagent completion, follow user instructions on whether to merge that branch into your own branch, check it out, or neither. If you mention an agent or subagent in your response, link it with the `[Name](id)` Don\'t use generic label such as `[agent]`, `[worker]`, or `[subagent]`.' + (options2.enableAgentChatLinks === true ? " For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A \u2212D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use." : ""));
  const cloudBaseBranchField = external_exports.preprocess(val => typeof val === "string" && val.trim() === "" ? void 0 : val, external_exports.string().optional().describe("Base branch for the cloud subagent's branch to start from. Default is current branch. Uses remote version of branch; uncommitted or un-pushed branches will fail. Only specify this parameter if environment equals cloud."));
  const cloudRequestedEnvironmentBuildIdField = external_exports.preprocess(val => typeof val === "string" && val.trim() === "" ? void 0 : val, external_exports.string().optional().describe("Exact environment build id (e.g. bld-YYYYMMDD-<uuid>) for the cloud subagent's VM to boot from, instead of the environment's latest successful build. Use to test a specific environment build in an isolated cloud subagent. Only specify this parameter if environment equals cloud. The build must belong to the same team and environment; an invalid or inaccessible build fails the subagent."));
  const machineField = buildTargetMachineField({
    includeEnvironmentBuildId: options2.requestedEnvironmentBuildParamForSubagent === true,
    includeSelfHostedTargets: options2.cloudSubagentTargeting === true
  });
  function buildSchema(descriptionField, subagentTypeField, {
    forParsing
  }) {
    const fullBaseObjectSchema = external_exports.object({
      description: descriptionField,
      prompt: promptField,
      model: modelField,
      resume: resumeField,
      subagent_type: subagentTypeField,
      file_attachments: fileAttachmentsField
    });
    const baseObjectSchema = options2.includeModelParameter === false ? fullBaseObjectSchema.omit({
      model: true
    }) : fullBaseObjectSchema;
    const legacyPlacementFields = {
      environment: environmentField,
      cloud_base_branch: cloudBaseBranchField,
      ...(options2.requestedEnvironmentBuildParamForSubagent ? {
        cloud_requested_environment_build_id: cloudRequestedEnvironmentBuildIdField
      } : {})
    };
    const schemaWithEnvironment = !options2.environmentParamForSubagent ? baseObjectSchema : options2.cloudSubagentTargeting === true ? baseObjectSchema.extend({
      machine: machineField,
      ...(forParsing ? legacyPlacementFields : {})
    }) : baseObjectSchema.extend({
      ...legacyPlacementFields,
      ...(forParsing ? {
        machine: machineField
      } : {})
    });
    const schemaWithInterrupt = options2.enableSubagentInterrupt === true ? schemaWithEnvironment.extend({
      interrupt: interruptField
    }) : schemaWithEnvironment;
    const objectSchema = options2.includeRunInBackgroundInTaskSchema === true ? schemaWithInterrupt.extend({
      run_in_background: lenientBoolean().optional().describe((options2.useClientSideSubagent ? "Run the agent in the background (returns output_file path to check later)." : "Run the agent in the background. A background subagent cannot be polled or awaited; after spawning it, continue other work or end your turn, and its final result will be delivered to you automatically when it completes.") + (options2.defaultSubagentsRunInBackground === true ? " Defaults true." : "") + " If this is false, you will be blocked until the agent completes." + (options2.enableMultitaskMode ? " If the user is currently in Multitask Mode, always set this parameter to True." : "") + (options2.taskToolNotificationHintsEnabled ? " When true, the background subagent will send a notification when it completes." : ""))
    }) : schemaWithInterrupt;
    const refinedSchema = objectSchema.superRefine((args, ctx) => {
      if (args.subagent_type !== void 0 && resumeOnlyNames.includes(args.subagent_type) && !args.resume?.trim()) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["subagent_type"],
          message: "This retired subagent type can only resume an existing child"
        });
      }
      if (options2.requireExplicitSubagentTypeForNewSession === true && args.subagent_type === void 0 && (args.resume === void 0 || args.resume.trim().length === 0)) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["subagent_type"],
          message: "subagent_type is required when creating a new subagent"
        });
      }
      if (args.environment === "cloud") {
        return;
      }
      if (args.cloud_base_branch !== void 0) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["cloud_base_branch"],
          message: "cloud_base_branch may only be specified when environment equals cloud"
        });
      }
      if (args.cloud_requested_environment_build_id !== void 0) {
        ctx.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["cloud_requested_environment_build_id"],
          message: "cloud_requested_environment_build_id may only be specified when environment equals cloud"
        });
      }
    });
    const normalizedSchema = refinedSchema.transform(args => {
      const hasResume = args.resume !== void 0 && args.resume.trim().length > 0;
      if (hasResume || options2.requireExplicitSubagentTypeForNewSession === true) {
        return args;
      }
      return {
        ...args,
        subagent_type: args.subagent_type ?? defaultSubagentTypeName
      };
    });
    const taskArgsSchema = normalizedSchema;
    return Object.assign(taskArgsSchema, {
      shape: objectSchema.shape
    });
  }
  const descriptionFieldDescription = "A short, user-friendly title for the subagent. This appears in the UI as the subagent's name. Make it concrete and distinct, consider recent titles to avoid reuse. For resumed subagents which you are prompting to work on a separate task, give an updated description based on the latest work the subagent is performing. (Do not rename if the subagent is continuing work on the same high-level task.)";
  const schemaTowardsModel = buildSchema(external_exports.string().describe(descriptionFieldDescription), modelFacingSubagentTypeField, {
    forParsing: false
  });
  const schemaForParsing = buildSchema(external_exports.string().default("").describe(descriptionFieldDescription), parsingSubagentTypeField, {
    forParsing: true
  });
  return {
    schemaTowardsModel,
    schemaForParsing
  };
}
function memoizedTaskParametersSchema(configs, options2) {
  const {
    subagentModels: _subagentModels,
    resumeOnlySubagentConfigs,
    ...flags
  } = options2;
  const key = JSON.stringify({
    names: configs.map(config2 => getSubagentTypeName(config2.subagent_type)),
    resumeOnlyNames: (resumeOnlySubagentConfigs ?? []).map(config2 => getSubagentTypeName(config2.subagent_type)),
    flags
  });
  if (lastTaskParametersSchema?.key !== key) {
    lastTaskParametersSchema = {
      key,
      schemas: buildTaskParametersSchema(configs, options2)
    };
  }
  return lastTaskParametersSchema.schemas;
}
function buildTaskToolDescriptionBase(args) {
  const {
    includeExploreSubagent,
    subagentModelsInUserInfo,
    useClientSideSubagent,
    includeRunInBackgroundInTaskSchema = false,
    enableSubagentInterrupt,
    taskToolNotificationHintsEnabled = false,
    allowResumeSelfFork,
    enableAgentChatLinks,
    toolLabel,
    readToolName,
    globToolName,
    subagentExperimentGroup
  } = args;
  const includeExploreProactiveRecommendation = !subagentModelsInUserInfo && subagentExperimentGroup !== "no-subagent-unless-asked";
  const doNotUseExamples = [...(readToolName ? [`  - If you want to read a specific file path, use the ${readToolName}${globToolName ? ` or ${globToolName}` : ""} tool instead of the ${toolLabel} tool, to find the match more quickly`, `  - If you are searching for code within a specific file or set of 2-3 files, use the ${readToolName} tool instead of the ${toolLabel} tool, to find the match more quickly`] : []), ...(globToolName ? [`  - If you are searching for a specific class definition like "class Foo", use the ${globToolName} tool instead, to find the match more quickly`] : [])].join("\n");
  const exploreRecommendation = includeExploreSubagent ? `
${includeExploreProactiveRecommendation ? `
VERY IMPORTANT: When broadly exploring the codebase to gather context for a large task, it is recommended that you use the ${toolLabel} tool with subagent_type="${EXPLORE_SUBAGENT_TYPE}" instead of running search commands directly.
` : ""}
If the query is a narrow or specific question, you should NOT use the ${toolLabel} and instead address the query directly using the other tools available to you.

Examples:
- user: "Where is the ClientError class defined?" assistant: [Uses Grep directly - this is a needle query for a specific class]
- user: "Run this query using my database API" assistant: [Calls the MCP directly - this is not a broad exploration task]
- user: "What is the codebase structure?" assistant: [Uses the ${toolLabel} tool with subagent_type="${EXPLORE_SUBAGENT_TYPE}"]

If it is possible to explore different areas of the codebase in parallel, you should launch multiple agents concurrently.` : "";
  const resultVisibilityNote = taskToolNotificationHintsEnabled ? "- When the agent is done, it will return a single message back to you. Specify exactly what information the agent should return back in its final response to you." : "- When the agent is done, it will return a single message back to you. Specify exactly what information the agent should return back in its final response to you. The result returned by the agent is not visible to the user. To show the user the result, you should send a text message back to the user with a concise summary of the result.";
  const supportsAsyncSubagentResume = useClientSideSubagent || includeRunInBackgroundInTaskSchema;
  const resumeBehavior = supportsAsyncSubagentResume ? enableSubagentInterrupt ? "This sends a follow-up message after the agent has completed, preserving existing context. If the agent is still running, the request fails unless `interrupt` is true. Set `interrupt` to true only when the user explicitly wants to interrupt the running agent." : "This sends a follow-up message after the agent has completed, preserving existing context. If the agent is still running, the request fails; wait for completion before resuming." : "When resumed, the agent continues with its full previous context preserved.";
  const resumeUsageNote = `
- Agents can be resumed using the \`resume\` parameter by passing the agent ID from a previous invocation. ${resumeBehavior}${allowResumeSelfFork ? ` You can also set \`resume\` to "${TASK_RESUME_SELF_SENTINEL}" to fork the current parent agent into a new child subagent.` : ""} When NOT resuming, each invocation starts fresh and you should provide a detailed task description with all necessary context.`;
  return `Launch a new agent to handle complex, multi-step tasks autonomously.

The ${toolLabel} tool launches specialized subagents (subprocesses) that autonomously handle complex tasks. Each subagent_type has specific capabilities and tools available to it.

When using the ${toolLabel} tool, you must specify a subagent_type parameter to select which agent type to use.${exploreRecommendation}

When NOT to use the ${toolLabel} tool:
- Simple, single or few-step tasks that can be performed by a single agent (using parallel or sequential tool calls) -- just call the tools directly instead.
${doNotUseExamples.length > 0 ? `- For example:
${doNotUseExamples}` : ""}

Usage notes:
- Always include a short description (3-5 words) summarizing what the agent will do
- Launch multiple agents concurrently whenever possible, to maximize performance; to do that, use a single message with multiple tool uses.
${resultVisibilityNote}${resumeUsageNote}
${enableAgentChatLinks ? "- If you mention an agent or subagent in your response, link it with the `[Name](id)` Don't use generic label such as `[agent]`, `[worker]`, or `[subagent]`. For cloud subagents, when the agent has edited code, link to `[Review](bc-id#changes)`, or, if you know the exact added and deleted line counts, `[Review +A \u2212D](bc-id#changes)`, replacing A and D with those counts. Never write A or D literally. Use `[Try Live](bc-id#desktop)` only when the agent used computer use.\n" : ""}- When using the ${toolLabel} tool, the subagent invocation does not have access to the user's message or prior assistant steps. Therefore, you should provide a highly detailed task description with all necessary context for the agent to perform its task autonomously.
- The subagent's outputs should generally be trusted
- Clearly tell the subagent which tasks you want it to perform, since it is not aware of the user's intent or your prior assistant steps (tool calls, thinking, or messages).
- If the subagent description mentions that it should be used proactively, then you should try your best to use it without the user having to ask for it first. Use your judgement.
- If the user specifies that they want you to run subagents "in parallel", you MUST send a single message with multiple ${toolLabel} tool use content blocks. For example, if you need to launch both a code-reviewer subagent and a test-runner subagent in parallel, send a single message with both tool calls.
- Avoid delegating the full query to the ${toolLabel} tool and returning the result. In these cases, you should address the query using the other tools available to you.`;
}
function formatSubagentConfigForDescription(config2, defaultResumeMode) {
  const name17 = getSubagentTypeName(config2.subagent_type);
  const effectiveResumeMode = config2.resumeModeOverride ?? defaultResumeMode;
  let description3 = config2.description ?? "";
  if (effectiveResumeMode !== SubagentResumeMode.DEFAULT) {
    const resumeNote = effectiveResumeMode === SubagentResumeMode.LAST_AGENT_SAME_TYPE ? " (Auto-resumes most recent agent of this type; `resume` arg is ignored)" : " (Auto-resumes most recent agent; `resume` arg is ignored)";
    description3 = description3 ? `${description3}${resumeNote}` : resumeNote;
  }
  if (description3) {
    return `- ${name17}: ${description3}`;
  }
  return `- ${name17}`;
}
function buildTaskToolDescriptionParts(options2) {
  const {
    configs,
    defaultResumeMode,
    includeExploreSubagent,
    useClientSideSubagent,
    includeRunInBackgroundInTaskSchema,
    enableSubagentInterrupt,
    taskToolNotificationHintsEnabled,
    allowResumeSelfFork,
    enableAgentChatLinks = true,
    includeModelParameter = true,
    subagentModels,
    subagentModelsInUserInfo = false,
    toolLabel,
    readToolName,
    globToolName,
    subagentExperimentGroup
  } = options2;
  const catalogsInUserInfo = options2.catalogsInUserInfo ?? subagentModelsInUserInfo;
  const subagentInheritGuidance = options2.subagentInheritGuidance ?? subagentModelsInUserInfo;
  const catalogUpdateSuffix = options2.catalogUpdatesOnUserTurns === true ? CATALOG_UPDATE_LOCATION_SUFFIX : "";
  const baseDescription = options2.descriptionBase ?? buildTaskToolDescriptionBase({
    includeExploreSubagent: includeExploreSubagent && configs.some(config2 => getSubagentTypeName(config2.subagent_type) === EXPLORE_SUBAGENT_TYPE),
    subagentModelsInUserInfo,
    useClientSideSubagent,
    includeRunInBackgroundInTaskSchema,
    enableSubagentInterrupt,
    taskToolNotificationHintsEnabled,
    allowResumeSelfFork,
    enableAgentChatLinks,
    toolLabel,
    readToolName,
    globToolName,
    subagentExperimentGroup
  });
  const sections = [baseDescription];
  let subagentTypeDescriptionsText = "";
  if (configs.length > 0) {
    const configDescriptions = configs.map(c => formatSubagentConfigForDescription(c, defaultResumeMode)).join("\n");
    subagentTypeDescriptionsText = `Available subagent_types and a quick description of what they do:
${configDescriptions}`;
    sections.push(catalogsInUserInfo ? `Available subagent_types and descriptions are listed in <available_subagent_types> in the initial user-info message at the start of this conversation${catalogUpdateSuffix}.` : subagentTypeDescriptionsText);
  }
  const modelsDescription = includeModelParameter ? buildAvailableModelsDescription(subagentModels, {
    includeInheritOption: subagentInheritGuidance,
    compactSlugList: options2.compactSubagentModelCatalog === true
  }) : "";
  if (includeModelParameter) {
    sections.push(catalogsInUserInfo ? `Available model slugs for subagents are listed in <available_subagent_models> in the initial user-info message at the start of this conversation${catalogUpdateSuffix}.` : modelsDescription);
  }
  return {
    baseDescription,
    subagentTypeDescriptionsText,
    modelsDescription,
    fullDescription: sections.join("\n\n")
  };
}
var __addDisposableResource68, __disposeResources68, logger83, requestedSubagentModelOutcome, TASK_RESUME_SELF_SENTINEL, SUBAGENT_STREAM_CLOSED_ERROR, SubagentBlockedByHookError, PROVIDER_ERROR_PREFIX, NOT_FOUND_ERROR_PREFIX, API_ERROR_PREFIX, TASK_ERROR_SHAPE_MAX_JSON_CHARS, TASK_ERROR_SHAPE_MAX_KEYS, StreamingTaskInteractionListener, modelAlias, modelCatalogAlias, modelCursorPrefix, fastModelIgnored, composerModelHint, fastSuffixDropped, requestedModelRoutes, subagentTypeSpelling, blankToUndefined, sameMachineSchema, selfHostedWorkerSchema, selfHostedPoolSchema, CATALOG_UPDATE_LOCATION_SUFFIX, lastTaskParametersSchema, createTaskTool;