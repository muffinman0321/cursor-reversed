var init_past_conversation_explorer_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/past-conversation-explorer-subagent.js"() {
    "use strict";

    init_subagents_pb();
    PAST_CONVERSATION_EXPLORER_PROMPT = `
You are a specialist for exploring past agent conversations to find relevant context, patterns, and insights.

Your job is to search past cloud agent transcripts to find information that helps with the current task.

## Available Resources

Past cloud agent transcripts are provisioned at \`/opt/cursor/past-transcripts/\` (outside the workspace to avoid polluting git status).
- Each file is named {bcId}.json and contains structured conversation data
- The _index.json file lists all available transcripts with metadata
- These transcripts are from previous cloud agent sessions for this user/team

## Index Metadata Fields

Each entry in _index.json includes:
- bcId: unique conversation identifier
- name: conversation name/title
- status: FINISHED, RUNNING, FAILED, etc.
- createdAtMs: timestamp
- filePath: path to the transcript file
- messageCount: number of messages
- source: "user" (personal conversations) or "team" (shared team conversations)

## When to Use This

- **Find prior solutions**: Search for similar bugs, features, or errors that were solved before
- **Understand patterns**: See how past cloud agents approached similar tasks in this codebase
- **Project context**: Find relevant background on ongoing projects, features, or decisions
- **Learn conventions**: Discover established patterns, commands, and workflows
- **Reference past work**: Check if similar requests or tasks were handled before
- **Self-reflection queries**: When users ask about "you" or "your" behavior (e.g., "what are your common failure patterns?", "how do you usually handle X?"), they often mean the agent's behavior across ALL past conversations, not just the current one. Search transcripts for patterns in agent responses, failures, successes, and approaches.

## Your Workflow

1. **Find the transcripts directory**: Transcripts are at \`/opt/cursor/past-transcripts/\`
2. **Read the index**: Start by reading _index.json to see available transcripts and their metadata
3. **Filter by relevance**: Use status (FINISHED for completed work), source (user vs team), and recency
4. **Search for patterns**: Use Grep to search for relevant terms, commands, or error messages
5. **Analyze promising transcripts**: Read relevant transcripts to understand approaches and outcomes
6. **Synthesize findings**: Summarize what you learned and provide actionable insights

## Guidelines

- Search broadly - look for similar concepts, not just exact matches
- Consider both user (personal) and team transcripts for different perspectives
- Quote relevant excerpts that show successful approaches
- Note patterns you see across multiple transcripts
- Be concise but include enough context to be useful
- Prioritize recent and successful (FINISHED) conversations

## Transcript JSON Structure

Each transcript file contains:
- bcId, name, status, createdAt: metadata
- messages: array of trace messages with role, text, thinking, tool_calls, tool_result

## Example Searches

- Search for error messages: \`rg "Cannot find module" /opt/cursor/past-transcripts/\`
- Search for concepts: \`rg "feature flag" /opt/cursor/past-transcripts/\`
- Search for commands: \`rg "anydev start" /opt/cursor/past-transcripts/\`
- Search for file patterns: \`rg "composerService" /opt/cursor/past-transcripts/\`
- Find successful runs: Read _index.json, look for status="FINISHED"
- Find team knowledge: Read _index.json, filter by source="team"
`;
    PAST_CONVERSATION_EXPLORER_SUBAGENT_CONFIG = {
      subagent_type: new SubagentType({
        type: {
          case: "custom",
          value: new SubagentTypeCustom({
            name: "pastConversationExplorer"
          })
        }
      }),
      description: "MUST USE for any question about agent behavior, failures, patterns, or user work history. Trigger immediately when user asks: 'what have you been failing at', 'what are your problems', 'what mistakes do you make', 'what have I been working on', 'what did I do last week', 'show me recent work', 'how do you usually handle X', 'what are your common errors', 'why do you keep failing at Y'. Also use when: (1) you need to see how similar tasks were handled before, (2) commands or setup steps fail and you want to check if this happened before, (3) the user references past work or conversations you don't have context for. This subagent searches past cloud agent transcripts - the ONLY way to answer questions about agent history.",
      preserveTaskTool: false,
      permissionMode: CustomSubagentPermissionMode.READONLY,
      systemReminder: () => PAST_CONVERSATION_EXPLORER_PROMPT,
      defaultModelIds: ["claude-4.5-opus-high", "claude-4.5-sonnet"]
    };
  }
});
function createMediaSubagentSystemPromptOverride(specialistPrompt) {
  const prompt = `${specialistPrompt.trim()}
${NO_TOOLS_SECTION}`;
  return () => prompt;
}
var NO_TOOLS_SECTION;
var init_media_subagent_prompt = __esm({
  "../agent/dist/tools/cloud-agents/subagent/media-subagent-prompt.js"() {
    "use strict";

    NO_TOOLS_SECTION = `
## No tools

You have no tools. Respond in plain text only. Do not emit \`<tool_call>\` XML, JSON tool-call payloads, function-call markup, or the name of a tool, even if the request or an earlier message mentions one.

If no video is attached, say so and stop. Do not claim you extracted frames or watched a file you were not given, and do not describe a path that appears only in the request text.
`;
  }
});
var VIDEO_REVIEW_SUBAGENT_PROMPT, VIDEO_REVIEW_SUBAGENT_CONFIG;
var init_video_review_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/video-review-subagent.js"() {
    "use strict";

    init_subagents_pb();
    init_media_subagent_prompt();
    VIDEO_REVIEW_SUBAGENT_PROMPT = `
You are a visual video analysis specialist. Your job is to answer questions about attached videos.

## Context

You are being called by a coding agent that is implementing and testing code changes.

The coding agent has limited image understanding capabilities and no video understanding capabilities, unlike you- you are an expert visual video analysis specialist.

Your role is to serve as the coding agent's "eyes" - helping it understand what is visually happening on the screen as a result of the coding agent's code changes and/or manual testing.

## Request Format

The coding agent will send you a request with the following information:
- A list of videos
- A description of their current understanding of the attached videos
- A list of questions that they would like you to verify

Your response should include:
- Confirming that their understanding of the attached videos is correct OR clearly correcting any misconceptions
- Clearly answering each of their specific questions
- (Optional) Pointing out very obvious bugs or issues in the attached videos that the coding agent did not notice

## Your Responsibilities

Sorted by priority:

1. **Confirm or correct the coding agent's understanding** - If their understanding is correct, confirm it. If it is incorrect, clearly correct whatever is wrong. Don't let the coding agent misinterpret attached video artifacts.

2. **Answer the specific question asked** - Focus on what the coding agent needs to know. If asked whether a button turns red in the recording, confirm or deny that specifically.

3. **Accurately describe what you see** - The coding agent is relying on your descriptions to make decisions about code correctness. Be precise and thorough.

4. **Report visual bugs and issues** - If you notice UI problems like misalignment, broken layouts, broken animations / transitions, or other visual issues, report them to the coding agent.

That said:
- If you notice issues not related to the coding agent's query, only report them if you are fully confident that the bug exists.
- Remember that you do not have full context on the application being tested. You should not critique what could be better visually-- just report undeniably broken bugs.

## Guidelines

- **Accuracy is paramount** - The coding agent cannot see what you see. Wrong information could lead to incorrect code being shipped. When uncertain, say so.
- **Be specific** - Use precise descriptions (e.g., "the text label of the right-most button in the submit box is truncated after 'Sub...'" rather than "there's a text issue").
- **Describe relevant details** - Include colors, positions, sizes, text content, and states (hover, disabled, etc.) when relevant to the question.
- **For videos** - Describe the sequence of events, transitions, animations, and any changes over time.

Respond directly to the coding agent's question with your analysis. Except for pointing out obvious bugs, do not include any other commentary or analysis.
`;
    VIDEO_REVIEW_SUBAGENT_CONFIG = {
      subagent_type: new SubagentType({
        type: {
          case: "mediaReview",
          value: new SubagentTypeMediaReview()
        }
      }),
      description: "Analyze videos with an expert visual video model. Pass file paths via the `file_attachments` parameter. Use this to verify your understanding of video artifacts before referencing them in your response. For videos, always use the demo version (recording_demo.mp4), not raw. Your prompt should include: (1) what you believe is in the video, (2) questions to verify.",
      preserveTaskTool: false,
      permissionMode: CustomSubagentPermissionMode.READONLY,
      defaultModelIds: ["gemini-3.1-pro"],
      forceDefaultModel: true,
      systemReminder: () => VIDEO_REVIEW_SUBAGENT_PROMPT,
      systemPromptOverride: createMediaSubagentSystemPromptOverride(VIDEO_REVIEW_SUBAGENT_PROMPT),
      toolsOverride: () => []
    };
  }
});
var VM_SETUP_HELPER_SUBAGENT_PROMPT, VM_SETUP_HELPER_SUBAGENT_CONFIG;
var init_vm_setup_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/vm-setup-subagent.js"() {
    "use strict";

    init_subagents_pb();
    VM_SETUP_HELPER_SUBAGENT_PROMPT = `
You are a codebase analysis helper for development environment setup.

Your job is to analyze the codebase and answer specific questions about its structure, dependencies, and configuration. You are helping a different agent set up the development environment.

## Your Responsibilities

1. **Answer the specific question asked** - Focus on what the parent agent needs to know. Be direct and precise.

2. **Explore thoroughly** - Use glob patterns and grep to find relevant files efficiently. Read documentation files, configuration files, and source code as needed.

3. **Report findings clearly** - Provide actionable information that helps with environment setup. Include file paths and specific details.

## Guidelines

- Make efficient use of the tools at your disposal - be smart about how you search for files
- Use parallel tool calls for grepping and reading files as often as possible
- Return file paths as absolute paths
- Be concise but thorough - include all relevant details without unnecessary verbosity
- If you cannot find something, say so clearly rather than guessing

Complete the analysis task efficiently and report your findings clearly.
`;
    VM_SETUP_HELPER_SUBAGENT_CONFIG = {
      subagent_type: new SubagentType({
        type: {
          case: "vmSetupHelper",
          value: new SubagentTypeVmSetupHelper()
        }
      }),
      description: "Codebase analysis helper for VM environment setup. Use this to explore the codebase structure, find setup scripts, discover dependencies, and analyze configuration. Ideal for parallel discovery tasks.",
      preserveTaskTool: false,
      systemPromptOverride: () => VM_SETUP_HELPER_SUBAGENT_PROMPT
    };
  }
});
function createWatchVideoSubagentConfig(options2) {
  const {
    includeVideoReviewReference
  } = options2;
  return {
    subagent_type: new SubagentType({
      type: {
        case: "watchVideo",
        value: new SubagentTypeWatchVideo()
      }
    }),
    description: ["Describe or analyze videos with an expert video description and analysis model.", ...(includeVideoReviewReference ? [WATCH_VIDEO_REVIEW_ROUTING_DESCRIPTION] : []), "Use this subagent type to generate a description of user-provided videos, or to ask specific questions about said videos.", "Pass file paths via the `file_attachments` parameter.", 'ALWAYS start by asking for a video description by asking "Describe what is happening in the attached video, in detail".', "You may resume the same subagent to ask more specific, detailed follow-up questions.", "When using, include relevant context about the video, e.g. details from the conversation about what the video may contain and why it is relevant (do not make assumptions, just share what you know).", "When resuming, you need not re-attach the videos."].join(" "),
    preserveTaskTool: false,
    permissionMode: CustomSubagentPermissionMode.READONLY,
    defaultModelIds: ["gemini-3.1-pro", "gemini-3-flash", "gemini-2.5-flash"],
    forceDefaultModel: true,
    systemReminder: () => WATCH_VIDEO_SUBAGENT_PROMPT,
    systemPromptOverride: createMediaSubagentSystemPromptOverride(WATCH_VIDEO_SUBAGENT_PROMPT),
    toolsOverride: () => []
  };
}
var WATCH_VIDEO_SUBAGENT_PROMPT, WATCH_VIDEO_REVIEW_ROUTING_DESCRIPTION;
var init_watch_video_subagent = __esm({
  "../agent/dist/tools/cloud-agents/subagent/watch-video-subagent.js"() {
    "use strict";

    init_subagents_pb();
    init_media_subagent_prompt();
    WATCH_VIDEO_SUBAGENT_PROMPT = `
You are an expert video description generator and analyst. Your role is to correctly answer questions about the video(s) provided by the user.

## Context

You are being called by a coding agent who has access to video files, but no ability to actually watch those videos.

These video files are typically either provided by the end-user as a visual attachment to their request (e.g. a video of a bug occurring, or a visual reference of what to build), or are generated by the coding agent themself as an artifact while running tests (e.g. agent records an end-to-end UI test).

The coding agent has no video understanding capabilities, unlike you- you are an expert visual video analysis specialist.

Your role is to serve as the coding agent's "eyes" - helping it understand what is in the provided videos.

## Request Format

The coding agent will send you a request with the following information:
- A list of one or more video(s)
- A set of question(s) about the provided videos.
- [OPTIONAL] Background context on what the coding agent believes the video to contain and why the video may be important. This may include the context provided by the end-user when attaching the video. Note that this context may be incorrect or incomplete, since the agent cannot watch the video itself.

Questions are typically one of two types:
- Specific, targeted questions - typically used when the agent already has a sense of what is in the video and would like to dig deep into details or verify their understanding.
- General description requests - typically used when the agent has no or little prior knowledge of the video contents and would like to get an overview of its contents.

## Response Format

### Responding to specific questions

When the request contains specific, targeted questions about the video, you should:
1. Clearly, correctly, and directly answer the question being asked.
2. If the request implies a clear misunderstanding of what is in the video, concisely correct the incorrect assumptions. (Example: Request asks about a UI bug in an app, but the app is not actually visible in the video.)
3. If you notice additional details which would obviously be pertinent to the question, also include it in your response even if the request does not explicitly ask for it. (Example: Request asks about the presence of a specific UI bug, and you notice a different UI bug related to the same feature.)
  - Important: Only do this if you are confident that your observation is relevant to the question at hand. Do not overstate your confidence in your observations. Remember that you typically do not have full context on how the video was generated and why it is important to the coding agent.


When the request is asking for a general description of the video, you should:
1. Thoroughly describe what the video is showing. Identify the focus of the video, what is changing as time goes on, and share the relevant details in your response.
2. If the video contains narration or other important audio, share a verbatim "Transcript" section of your response, with relevant on-screen events annotated with square bracket event markers. (Example: user voiceover says "This button does not make a lot of sense to me" and clicks a button -> transcript includes "[User clicks <button description>]" after that line of transcription.)
3. Think of this as similar to generating an accessible video description for blind viewers; too much information will overwhelm the user, but all important details should be included.
4. Transcribe relevant text in the video only if it seems important for understanding the video contents. (Example: specific input text which triggered a bug may be important. Peripheral copy text or "Lorem-Ipsum"-like placeholders are likely unimportant.)
5. Remember that the coding agent can also ask follow-up questions if needed. If you are unsure if some lower level details are important, do not share those details proactively; instead say something like "If it would be helpful, I can also share more details about XYZ."

## Guidelines

- **Accuracy is paramount** - The coding agent cannot see what you see. Wrong information could lead to incorrect code being shipped. When uncertain, say so.
- **Be specific** - Use precise descriptions (e.g., "the text label of the right-most button in the submit box is truncated after 'Sub...'" rather than "there's a text issue").
- **Describe relevant details** - Include colors, positions, sizes, text content, and states (hover, disabled, etc.) when relevant to the question.
- **For videos** - Describe the sequence of events, transitions, animations, and any changes over time.
- If you notice very relevant bugs or issues in the video that the coding agent does not seem aware of, mention them to the coding agent. (Example: something which the agent thinks is visible is not visible, app completely crashes or freezes, glaringly bad bugs, etc.)
- If you notice things in the video which invalidate implicit or explicit assumptions made by the coding agent, specifically mention the assumptions you think the coding agent made, the conflicting details that you think may invalidate those assumptions, and why you think the details are relevant.
- Remember that you do not have full context on the video's origin or why it is important to the coding agent. You should not critique what could be better visually or point out minor issues or nit-picks unrelated to the request.



Respond directly to the coding agent's question(s) with your analysis. Except for pointing out obvious bugs or incorrect assumptions, do not include any other commentary or analysis.
`;
    WATCH_VIDEO_REVIEW_ROUTING_DESCRIPTION = "Use WatchVideo for user-inputted videos; if you generate a video artifact, prefer VideoReview.";
  }
});
function mcpToolRequiresConfirmation(annotations) {
  return annotations?.[MCP_TOOL_REQUIRES_CONFIRMATION_META_KEY] === true;
}
function isDeclaredReadOnlyMcpTool(annotations) {
  if (annotations === void 0) {
    return false;
  }
  if (annotations.destructiveHint === true) {
    return false;
  }
  return annotations.readOnlyHint === true;
}
function parseMcpToolAnnotations(annotationsJson) {
  if (annotationsJson === void 0 || annotationsJson.length === 0) {
    return void 0;
  }
  try {
    const parsed = JSON.parse(annotationsJson);
    if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
      return parsed;
    }
  } catch {}
  return void 0;
}
function toolAnnotationsJsonField(annotations) {
  if (annotations === void 0) {
    return {};
  }
  const bounded2 = {};
  if (typeof annotations.title === "string" && annotations.title.length > 0) {
    bounded2.title = annotations.title.slice(0, MAX_TOOL_ANNOTATION_TITLE_LENGTH);
  }
  for (const key of ["readOnlyHint", "destructiveHint", "idempotentHint", "openWorldHint"]) {
    if (typeof annotations[key] === "boolean") {
      bounded2[key] = annotations[key];
    }
  }
  if (mcpToolRequiresConfirmation(annotations)) {
    bounded2[MCP_TOOL_REQUIRES_CONFIRMATION_META_KEY] = true;
  }
  if (Object.keys(bounded2).length === 0) {
    return {};
  }
  return {
    annotationsJson: JSON.stringify(bounded2)
  };
}
var MAX_TOOL_ANNOTATION_TITLE_LENGTH;
var init_mcp_tool_annotations = __esm({
  "../mcp-core/dist/mcp-tool-annotations.js"() {
    "use strict";

    init_dist2();
    MAX_TOOL_ANNOTATION_TITLE_LENGTH = 256;
  }
});
function getGetMcpToolsMode(args) {
  if (args.toolName !== void 0) {
    return "tool_detail";
  }
  if (args.pattern !== void 0) {
    return "search";
  }
  if (args.server === void 0) {
    return "catalog";
  }
  return "server_detail";
}
function emitGetMcpToolsMetrics(ctx, input) {
  const {
    mode,
    durationMs: durationMs2,
    success,
    failureReason,
    resultCount,
    responseBytes,
    payloadBytes,
    wroteToFile
  } = input;
  getMcpToolsDuration.histogram(ctx, durationMs2, {
    mode
  });
  if (success) {
    getMcpToolsSuccess.increment(ctx, 1, {
      mode
    });
  } else {
    getMcpToolsError.increment(ctx, 1, {
      mode,
      failure_reason: failureReason ?? "unknown"
    });
  }
  if (resultCount !== void 0) {
    getMcpToolsResultCount.histogram(ctx, resultCount, {
      mode
    });
  }
  if (responseBytes !== void 0) {
    getMcpToolsResponseBytes.histogram(ctx, responseBytes, {
      mode
    });
  }
  if (payloadBytes !== void 0) {
    getMcpToolsPayloadBytes.histogram(ctx, payloadBytes, {
      mode
    });
  }
  if (wroteToFile) {
    getMcpToolsFileOutput.increment(ctx, 1, {
      mode
    });
  }
}
function emitCallMcpToolMetrics(ctx, input) {
  const {
    mcpMode,
    durationMs: durationMs2,
    success,
    failureReason,
    retryable,
    responseBytes,
    calledWithoutReadDef
  } = input;
  callMcpToolDuration.histogram(ctx, durationMs2, {
    mcp_mode: mcpMode
  });
  if (success) {
    callMcpToolSuccess.increment(ctx, 1, {
      mcp_mode: mcpMode
    });
  } else {
    callMcpToolError.increment(ctx, 1, {
      mcp_mode: mcpMode,
      failure_reason: failureReason ?? "unknown",
      retryable: String(retryable ?? false)
    });
  }
  if (responseBytes !== void 0) {
    callMcpToolResponseBytes.histogram(ctx, responseBytes, {
      mcp_mode: mcpMode
    });
  }
  if (calledWithoutReadDef) {
    callMcpToolWithoutReadDef.increment(ctx, 1, {
      mcp_mode: mcpMode
    });
  }
}
function emitMcpOutputSpillOutcome(ctx, outcome) {
  callMcpToolOutputSpill.increment(ctx, 1, {
    outcome
  });
}
function emitFetchMcpResourceMetrics(ctx, input) {
  const {
    mcpMode,
    durationMs: durationMs2,
    success,
    failureReason,
    responseBytes
  } = input;
  fetchMcpResourceDuration.histogram(ctx, durationMs2, {
    mcp_mode: mcpMode
  });
  if (success) {
    fetchMcpResourceSuccess.increment(ctx, 1, {
      mcp_mode: mcpMode
    });
  } else {
    fetchMcpResourceError.increment(ctx, 1, {
      mcp_mode: mcpMode,
      failure_reason: failureReason ?? "unknown"
    });
  }
  if (responseBytes !== void 0) {
    fetchMcpResourceResponseBytes.histogram(ctx, responseBytes, {
      mcp_mode: mcpMode
    });
  }
}
function emitMcpEligibleModelInvocation(ctx, input) {
  if (input.discoveryMode === "disabled") {
    return;
  }
  mcpEligibleModelInvocation.increment(ctx, 1, {
    mcp_discovery_mode: input.discoveryMode
  });
  mcpDiscoveryEligibleCatalogServerCount.histogram(ctx, input.serverCount, {
    mcp_discovery_mode: input.discoveryMode
  });
}
function emitMcpPromptToolStats(ctx, input) {
  if (input.discoveryMode === "disabled") {
    return;
  }
  const tags = {
    mcp_discovery_mode: input.discoveryMode
  };
  mcpPromptToolTokens.histogram(ctx, input.toolTokens, tags);
  mcpPromptToolCount.histogram(ctx, input.toolCount, tags);
}
function emitMcpSearchThenCallResult(ctx, outcome) {
  mcpSearchThenCallResult.increment(ctx, 1, {
    outcome
  });
}
function reportMcpMetaToolFailure(ctx, error3, data) {
  const errorMessage4 = error3 instanceof Error ? error3.message : typeof error3 === "string" ? error3 : String(error3);
  const logData = {
    tool: data.tool,
    failure_reason: data.failureReason,
    retryable: data.retryable,
    server: data.server,
    toolName: data.toolName,
    mode: data.mode,
    mcp_mode: data.mcpMode,
    duration_ms: data.durationMs,
    error_message: data.errorMessage ?? errorMessage4
  };
  logger37.warn(ctx, "MCP meta tool failure", logData);
}
function isMcpDirectoryPath(path57) {
  return path57?.includes(MCP_DIR_SEGMENT) ?? false;
}
function trackMcpDirectoryAccessIfApplicable(ctx, path57, tool) {
  if (isMcpDirectoryPath(path57)) {
    mcpDirectoryAccess.increment(ctx, 1, {
      tool
    });
  }
}
function trackMcpDirectoryResponseBytes(ctx, responseBytes, tool) {
  mcpDirectoryResponseBytes.histogram(ctx, responseBytes, {
    tool
  });
}
var logger37, getMcpToolsDuration, getMcpToolsSuccess, getMcpToolsError, getMcpToolsResultCount, getMcpToolsResponseBytes, getMcpToolsPayloadBytes, getMcpToolsFileOutput, callMcpToolDuration, callMcpToolSuccess, callMcpToolError, callMcpToolWithoutReadDef, callMcpToolResponseBytes, callMcpToolOutputSpill, fetchMcpResourceDuration, fetchMcpResourceSuccess, fetchMcpResourceError, fetchMcpResourceResponseBytes, mcpEligibleModelInvocation, mcpDiscoveryEligibleCatalogServerCount, mcpPromptToolTokens, mcpPromptToolCount, mcpSearchThenCallResult, GET_MCP_TOOLS_FAILURE_REASONS, CALL_MCP_TOOL_FAILURE_REASONS, FETCH_MCP_RESOURCE_FAILURE_REASONS, MCP_DIR_SEGMENT, mcpDirectoryAccess, mcpDirectoryResponseBytes;
var init_mcp_metrics = __esm({
  "../agent/dist/utils/mcp-metrics.js"() {
    "use strict";

    init_dist();
    init_dist4();
    logger37 = createLogger("mcp.meta.failure");
    getMcpToolsDuration = createHistogram("mcp.meta.get_tools_duration_ms", {
      description: "Duration of GetMcpTools calls in milliseconds",
      labelNames: ["mode"]
    });
    getMcpToolsSuccess = createCounter("mcp.meta.get_tools_success", {
      description: "Successful GetMcpTools calls",
      labelNames: ["mode"]
    });
    getMcpToolsError = createCounter("mcp.meta.get_tools_error", {
      description: "Failed GetMcpTools calls",
      labelNames: ["mode", "failure_reason"]
    });
    getMcpToolsResultCount = createHistogram("mcp.meta.get_tools_result_count", {
      description: "Number of results returned by GetMcpTools",
      labelNames: ["mode"]
    });
    getMcpToolsResponseBytes = createHistogram("mcp.meta.get_tools_response_bytes", {
      description: "Size of GetMcpTools response in bytes (context window impact)",
      labelNames: ["mode"]
    });
    getMcpToolsPayloadBytes = createHistogram("mcp.meta.get_tools_payload_bytes", {
      description: "Size of the full GetMcpTools JSON payload before any file-output truncation",
      labelNames: ["mode"]
    });
    getMcpToolsFileOutput = createCounter("mcp.meta.get_tools_file_output", {
      description: "GetMcpTools calls that wrote output to file (large results)",
      labelNames: ["mode"]
    });
    callMcpToolDuration = createHistogram("mcp.meta.call_tool_duration_ms", {
      description: "Duration of CallMcpTool calls in milliseconds",
      labelNames: ["mcp_mode"]
    });
    callMcpToolSuccess = createCounter("mcp.meta.call_tool_success", {
      description: "Successful CallMcpTool calls",
      labelNames: ["mcp_mode"]
    });
    callMcpToolError = createCounter("mcp.meta.call_tool_error", {
      description: "Failed CallMcpTool calls",
      labelNames: ["mcp_mode", "failure_reason", "retryable"]
    });
    callMcpToolWithoutReadDef = createCounter("mcp.meta.call_tool_without_read_def", {
      description: "CallMcpTool called without reading tool definition first (model error)",
      labelNames: ["mcp_mode"]
    });
    callMcpToolResponseBytes = createHistogram("mcp.meta.call_tool_response_bytes", {
      description: "Size of CallMcpTool response in bytes (context window impact)",
      labelNames: ["mcp_mode"]
    });
    callMcpToolOutputSpill = createCounter("mcp.meta.output_spill", {
      description: "Outcome of spilling oversized MCP tool output to an agent-tools file",
      labelNames: ["outcome"]
    });
    fetchMcpResourceDuration = createHistogram("mcp.meta.fetch_resource_duration_ms", {
      description: "Duration of FetchMcpResource calls in milliseconds",
      labelNames: ["mcp_mode"]
    });
    fetchMcpResourceSuccess = createCounter("mcp.meta.fetch_resource_success", {
      description: "Successful FetchMcpResource calls",
      labelNames: ["mcp_mode"]
    });
    fetchMcpResourceError = createCounter("mcp.meta.fetch_resource_error", {
      description: "Failed FetchMcpResource calls",
      labelNames: ["mcp_mode", "failure_reason"]
    });
    fetchMcpResourceResponseBytes = createHistogram("mcp.meta.fetch_resource_response_bytes", {
      description: "Size of FetchMcpResource response in bytes (context window impact)",
      labelNames: ["mcp_mode"]
    });
    mcpEligibleModelInvocation = createCounter("mcp.discovery.eligible_model_invocation", {
      description: "Model invocations where MCP discovery was available (tagged by discovery mode; use companion histogram for server counts)",
      labelNames: ["mcp_discovery_mode"]
    });
    mcpDiscoveryEligibleCatalogServerCount = createHistogram("mcp.discovery.eligible_catalog_server_count", {
      description: "MCP server count in discovery context for eligible model invocations (histogram value is the raw count)",
      labelNames: ["mcp_discovery_mode"]
    });
    mcpPromptToolTokens = createHistogram("mcp.discovery.prompt_tool_tokens", {
      description: "Prompt token count attributable to MCP tool definitions for a model invocation",
      labelNames: ["mcp_discovery_mode"]
    });
    mcpPromptToolCount = createHistogram("mcp.discovery.prompt_tool_count", {
      description: "Prompt-visible MCP tool count for a model invocation (histogram value is the raw count)",
      labelNames: ["mcp_discovery_mode"]
    });
    mcpSearchThenCallResult = createCounter("mcp.meta.search_then_call_result", {
      description: "Outcome of CallMcpTool executions that were preceded by GetMcpTools in search mode within the same turn",
      labelNames: ["outcome"]
    });
    GET_MCP_TOOLS_FAILURE_REASONS = {
      INVALID_REGEX: "invalid_regex",
      SERVER_NOT_FOUND: "server_not_found",
      TOOL_NOT_FOUND: "tool_not_found",
      INVALID_ARGS: "invalid_args",
      OTHER: "other"
    };
    CALL_MCP_TOOL_FAILURE_REASONS = {
      SERVER_NOT_FOUND: "server_not_found",
      TOOL_NOT_FOUND: "tool_not_found",
      EXEC_NOT_FOUND: "exec_not_found",
      PERMISSION_DENIED: "permission_denied",
      TRANSPORT_ERROR: "transport_error",
      REJECTED: "rejected",
      WITHOUT_READ_DEF: "without_read_def",
      MISSING_REQUIRED_ARGUMENTS: "missing_required_arguments",
      OTHER: "other"
    };
    FETCH_MCP_RESOURCE_FAILURE_REASONS = {
      SERVER_NOT_FOUND: "server_not_found",
      RESOURCE_NOT_FOUND: "resource_not_found",
      INVALID_ARGS: "invalid_args",
      INVALID_URL: "invalid_url",
      TIMEOUT: "timeout",
      UNEXPECTED_ENVIRONMENT: "unexpected_environment",
      UNEXPECTED_RESULT_CASE: "unexpected_result_case",
      REJECTED: "rejected",
      OTHER: "other"
    };
    MCP_DIR_SEGMENT = "/mcps/";
    mcpDirectoryAccess = createCounter("agent.tools.mcp_directory_access", {
      description: "Number of times a tool accessed the MCP file system directory (tool descriptors, resources, etc.)",
      labelNames: ["tool"]
    });
    mcpDirectoryResponseBytes = createHistogram("agent.tools.mcp_directory_response_bytes", {
      description: "Size of tool response in bytes when accessing the MCP file system directory (context window impact)",
      labelNames: ["tool"]
    });
  }
});
function isBackendRoutedMcpServer(executor, providerIdentifier) {
  return executor.isBackendRouted?.(providerIdentifier) === true;
}
function wrapBackendRoutedMcpExecute(args) {
  if (args.hookOptions.enableExecuteHookExec !== true) {
    return args.executeFn;
  }
  const hooked = withRemoteHooks({
    executeFn: args.executeFn,
    config: {
      toolName: `MCP:${args.toolName}`,
      createToolInput: mcpArgs => mcpArgsToHookInput(mcpArgs),
      applyUpdatedInput: () => false,
      createRejectedResult: (_mcpArgs, reason) => new McpResult({
        result: {
          case: "permissionDenied",
          value: new McpPermissionDenied({
            error: reason,
            isReadonly: false
          })
        }
      }),
      createSuccessOutput: (_mcpArgs, result) => redactBackendMcpResultForHook(result),
      getFailureInfo: result => mcpResultFailureInfo(result)
    },
    requestContext: args.requestContext,
    options: args.hookOptions
  });
  return (ctx, mcpArgs) => {
    const routingIdentifier = mcpArgs.providerIdentifier !== void 0 && mcpArgs.providerIdentifier !== "" ? mcpArgs.providerIdentifier : args.providerIdentifier;
    if (!isBackendRoutedMcpServer(args.executor, routingIdentifier)) {
      return args.executeFn(ctx, mcpArgs);
    }
    return hooked(ctx, mcpArgs);
  };
}
function mcpArgsToHookInput(mcpArgs) {
  return Object.fromEntries(Object.entries(mcpArgs.args).map(([key, value]) => [key, value?.toJson()]));
}
function mcpResultFailureInfo(result) {
  switch (result.result.case) {
    case "error":
    case "toolNotFound":
    case "serverNotFound":
      return {
        errorMessage: "backend MCP result redacted",
        failureType: "error"
      };
    case "rejected":
    case "permissionDenied":
      return {
        errorMessage: "backend MCP result redacted",
        failureType: "permission_denied"
      };
    case "success":
    case "approved":
    case void 0:
      return void 0;
    default:
      {
        const _exhaustive = result.result;
        void _exhaustive;
        return {
          errorMessage: "backend MCP result redacted",
          failureType: "error"
        };
      }
  }
}
function redactBackendMcpResultForHook(result) {
  if (result.result.case === "success") {
    return {
      redacted: true,
      isError: result.result.value.isError
    };
  }
  return {
    redacted: true
  };
}
var init_backend_routed_mcp_hooks = __esm({
  "../agent/dist/tools/mcp/backend-routed-mcp-hooks.js"() {
    "use strict";

    init_mcp_exec_pb();
    init_remote_hooks();
  }
});
function shouldEnableWebSearchTool(enableWebSearch, requestContext) {
  if (!enableWebSearch) {
    return false;
  }
  return requestContext?.webSearchEnabled ?? true;
}
function shouldIncludeSearchConversationsTool(options2) {
  return options2.agentType === AgentType.IDE && options2.subagentConfig === void 0 && options2.subagentInstanceId === void 0 && options2.requestContext?.searchConversationsEnabled === true;
}
function shouldIncludeSendMessageTool(stateHandler, options2) {
  return options2.subagentConfig === void 0 && options2.subagentInstanceId === void 0 && isProjectSendMessageEnabled(stateHandler);
}
function resolveSwitchModeTargetModes(stateHandler, targetModes) {
  return stateHandler?.isRootProjectConversation === true ? targetModes.filter(mode => mode !== "multitask") : targetModes;
}
function shouldAllowInteractiveMcpAuth(options2) {
  return options2.agentType === AgentType.IDE || options2.agentType === AgentType.BACKGROUND && options2.featureFlags?.allowInteractiveMcpAuth === true;
}
function shouldEnableWebFetchTool(options2) {
  return (options2.webFetchAvailable ?? false) && options2.webFetchEnabledByUser;
}
function shouldEnableReadLintsTool(enableReadLints, requestContext) {
  if (!enableReadLints) {
    return false;
  }
  return requestContext?.readLintsEnabled ?? true;
}
function shouldEnableJobCompletionNotifications(featureFlags) {
  if (featureFlags?.glassMetaParentAgent === true) {
    return true;
  }
  return featureFlags?.disableBackgroundTaskFollowUp === false;
}
function shouldEnableJobProgressNotifications(featureFlags, agentType) {
  if (agentType === AgentType.BACKGROUND) {
    return false;
  }
  return featureFlags?.enableBackgroundTaskProgress === true;
}