function buildMcpMetaToolInstructions(toolNames2, serverListSection) {
  const {
    useDynamicToolNamespaces
  } = toolNames2;
  const resourceAccessLine = getMcpResourceAccessLine(toolNames2);
  const resourceAccessSection = resourceAccessLine ? `## MCP Resource Access

${resourceAccessLine}` : "";
  const mcpCapabilityFallbackLine = "\nIf the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser.\n";
  const dynamicToolFallbackLine = "\nIf the available dynamic tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do and why. Do not use browser automation to work around missing tools unless the user explicitly asks you to use the browser.\n";
  if (useDynamicToolNamespaces) {
    return `<dynamic_tools>
You have access to tools through dynamic namespaces, e.g. MCP servers, using \`${toolNames2.discoveryToolName}\` and \`${toolNames2.invocationToolName}\`.

## Dynamic Tool Discovery and Invocation

Use \`${toolNames2.discoveryToolName}\` to discover tool schemas, then \`${toolNames2.invocationToolName}\` to invoke one tool. Aim to minimize round-trips: ideally one discovery call followed by one invocation.

If the user mentions a product or service represented by an available namespace, and the request likely depends on it, proactively inspect that namespace before answering. If you are unsure which namespace matches, search with a relevant pattern.

\`${toolNames2.discoveryToolName}\` supports these modes:

1. \`{"namespace":"<id>"}\`: returns schemas and full descriptions for every tool in that namespace.
2. \`{"namespace":"<id>","toolName":"<name>"}\`: returns one tool schema with its full description.
3. \`{"pattern":"<regex>"}\`: searches namespace and tool names.
4. \`{"namespace":"<id>","pattern":"<regex>"}\`: searches tools within one namespace.
5. No arguments: returns the full catalog.

Pattern-search and catalog results shorten long descriptions, marked by a trailing "${TRUNCATED_DESCRIPTION_SUFFIX}"; namespace and single-tool lookups always return the complete description.

Always inspect a tool's schema before invoking it with \`${toolNames2.invocationToolName}\`.
${dynamicToolFallbackLine}

${serverListSection}

${resourceAccessSection}
If an MCP-backed namespace requires authentication, call \`mcp_auth\` through \`${toolNames2.invocationToolName}\` for that namespace, then inspect it again and retry if appropriate. Do not authenticate namespaces preemptively or repeatedly.
</dynamic_tools>`;
  }
  return `<mcp_meta_tools>
You have access to MCP (Model Context Protocol) tools through \`${toolNames2.discoveryToolName}\` and \`${toolNames2.invocationToolName}\`.

## MCP Tool Discovery and Invocation

Use \`${toolNames2.discoveryToolName}\` to discover tool schemas, then \`${toolNames2.invocationToolName}\` to invoke them. Aim to minimize round-trips: ideally one \`${toolNames2.discoveryToolName}\` call followed by one \`${toolNames2.invocationToolName}\` call.

If the user mentions, references, or links to a product or service that corresponds to an available MCP server, and the request likely depends on information from that service, proactively inspect that MCP server before answering. Do not wait for the user to explicitly ask you to use MCP. If you are unsure which server matches, use \`${toolNames2.discoveryToolName}\` with a pattern based on the service name.

\`${toolNames2.discoveryToolName}\` supports four modes:

1. \`{"server":"<id>"}\`: returns full input schemas and full descriptions for every tool on that server. Preferred when you know which server to use.
2. \`{"server":"<id>","toolName":"<name>"}\`: returns the full schema and full description for one tool.
3. \`{"pattern":"<regex>"}\`: searches tool and server names across all servers using RE2 syntax (no backreferences, lookahead, or lookbehind). Use when you're unsure which server has the tool you need.
4. No arguments: returns a catalog of all servers with tool names and short descriptions. Only use this if you have no idea which server or tool to look for \u2014 in most cases, prefer fetching by server or pattern instead.

Pattern-search and catalog results shorten long descriptions, marked by a trailing "${TRUNCATED_DESCRIPTION_SUFFIX}"; server and single-tool lookups always return the complete description.

MANDATORY - Always call \`${toolNames2.discoveryToolName}\` to discover a tool's schema before invoking it with \`${toolNames2.invocationToolName}\`. If you already know the server, go directly to it rather than listing the full catalog first.
${mcpCapabilityFallbackLine}

${serverListSection}

${resourceAccessSection}
${MCP_AUTH_INSTRUCTION}
</mcp_meta_tools>`;
}
function McpMetaToolServerList(mcpDescriptors, useDynamicToolNamespaces = false, externalCatalog) {
  if (mcpDescriptors.length === 0) {
    return "";
  }
  const serverEntries = buildMcpMetaToolServerEntries(mcpDescriptors, useDynamicToolNamespaces, externalCatalog);
  if (useDynamicToolNamespaces) {
    return `<dynamic_tool_namespaces>
${serverEntries}
</dynamic_tool_namespaces>`;
  }
  return `<mcp_meta_tool_servers>
${serverEntries}
</mcp_meta_tool_servers>`;
}
function expectsDynamicToolNamespacesSection(mcpMetaToolOptions) {
  return mcpMetaToolOptions?.enabled === true && mcpMetaToolOptions.snapshotToolNames?.useDynamicToolNamespaces === true && mcpMetaToolOptions.mcpDescriptors.length > 0;
}
function findCursorDynamicToolsDescriptor(mcpMetaToolOptions) {
  return mcpMetaToolOptions.mcpDescriptors.find(descriptor => descriptor.serverIdentifier === CURSOR_DYNAMIC_TOOLS_NAMESPACE);
}
function userInfoMatchesDynamicToolSnapshot(content, mcpMetaToolOptions) {
  const expectsDynamicToolNamespaces = expectsDynamicToolNamespacesSection(mcpMetaToolOptions);
  const hasDynamicToolNamespaces = content.includes("<dynamic_tool_namespaces>");
  if (expectsDynamicToolNamespaces !== hasDynamicToolNamespaces) {
    return false;
  }
  if (!expectsDynamicToolNamespaces || mcpMetaToolOptions === void 0) {
    return true;
  }
  const cursorDescriptor = findCursorDynamicToolsDescriptor(mcpMetaToolOptions);
  const priorHasCursorNamespace = content.includes(`<namespace name="${CURSOR_DYNAMIC_TOOLS_NAMESPACE}"`);
  if (cursorDescriptor === void 0) {
    return !priorHasCursorNamespace;
  }
  const currentCursorNamespace = buildMcpMetaToolServerEntries([cursorDescriptor], true);
  return content.includes(currentCursorNamespace);
}
function renderDynamicToolSnapshotStatement(mcpMetaToolOptions) {
  if (mcpMetaToolOptions === void 0 || !expectsDynamicToolNamespacesSection(mcpMetaToolOptions)) {
    return void 0;
  }
  const cursorDescriptor = findCursorDynamicToolsDescriptor(mcpMetaToolOptions);
  const entries = cursorDescriptor === void 0 ? `(no built-in "${CURSOR_DYNAMIC_TOOLS_NAMESPACE}" namespace is available; discover the remaining namespaces with the discovery tool)` : buildMcpMetaToolServerEntries([cursorDescriptor], true);
  return `<dynamic_tool_namespaces>
${entries}
</dynamic_tool_namespaces>`;
}
function McpMetaToolStaticInstructions(toolNames2) {
  const serverListSection = toolNames2.useDynamicToolNamespaces ? `Available dynamic tool namespaces are listed in <user_info> at the start of this conversation. Availability can change, so use \`${toolNames2.discoveryToolName}\` to check current state.` : `Available MCP servers and their tools are listed in <user_info> at the start of this conversation. Tool availability can change during the conversation, so use \`${toolNames2.discoveryToolName}\` to check current availability.`;
  return buildMcpMetaToolInstructions(toolNames2, serverListSection);
}
function McpMetaToolInstructions(mcpDescriptors, toolNames2) {
  if (mcpDescriptors.length === 0) {
    return "";
  }
  const {
    useDynamicToolNamespaces
  } = toolNames2;
  const serverListSection = useDynamicToolNamespaces ? `Available dynamic tool namespaces:

${McpMetaToolServerList(mcpDescriptors, true)}` : `Available MCP servers:

${McpMetaToolServerList(mcpDescriptors)}`;
  return buildMcpMetaToolInstructions(toolNames2, serverListSection);
}
function getMcpMetaToolSnapshotToolNames(toolSetHandle) {
  const tools = toolSetHandle.getStaticTools();
  const getMcpToolsToolName = tools.find(tool => tool.dynamicToolMetaRole === "discovery")?.name;
  const callMcpToolName = tools.find(tool => tool.dynamicToolMetaRole === "invocation")?.name;
  const fetchMcpResourceName = toolSetHandle.getStaticTool("FETCH_MCP_RESOURCE")?.name;
  const useDynamicToolNamespaces = toolSetHandle.getDynamicToolRegistry() !== void 0;
  if (!getMcpToolsToolName || !callMcpToolName || !useDynamicToolNamespaces && !fetchMcpResourceName) {
    return void 0;
  }
  const listMcpResourcesName = toolSetHandle.getStaticTool("LIST_MCP_RESOURCES")?.name;
  return {
    discoveryToolName: getMcpToolsToolName,
    invocationToolName: callMcpToolName,
    useDynamicToolNamespaces,
    ...(fetchMcpResourceName ? {
      fetchMcpResourceToolName: fetchMcpResourceName
    } : {}),
    ...(listMcpResourcesName ? {
      listMcpResourcesToolName: listMcpResourcesName
    } : {})
  };
}
function getDynamicToolTurnSnapshot(toolSetHandle) {
  const dynamicToolNames = toolSetHandle.getDynamicTools().map(tool => tool.name);
  const metaToolNames = getMcpMetaToolSnapshotToolNames(toolSetHandle);
  return {
    dynamicToolCount: dynamicToolNames.length,
    dynamicToolNames,
    ...(metaToolNames !== void 0 ? {
      dynamicToolMetaNames: {
        discoveryToolName: metaToolNames.discoveryToolName,
        invocationToolName: metaToolNames.invocationToolName
      }
    } : {})
  };
}
function getMcpMetaToolOptionsFromToolSet(toolSetHandle) {
  const discoveryTool = toolSetHandle.getStaticTools().find(tool => tool.dynamicToolMetaRole === "discovery");
  if (discoveryTool?.mcpSnapshotDescriptors === void 0) {
    return void 0;
  }
  return {
    enabled: true,
    mcpDescriptors: [...discoveryTool.mcpSnapshotDescriptors]
  };
}
function getUserInfoMcpMetaToolOptions(requestMetaToolOptions, mcpTools, toolSetHandle) {
  return withToolSetMcpSnapshot(getMcpMetaToolOptionsFromToolSet(toolSetHandle) ?? getMcpMetaToolOptionsWithCustomUserTools(requestMetaToolOptions, mcpTools), toolSetHandle);
}
function getToolSetMcpMetaToolServerCount(toolSetHandle) {
  return getMcpMetaToolOptionsFromToolSet(toolSetHandle)?.mcpDescriptors.length;
}
function withMcpMetaToolSnapshotToolNames(mcpMetaToolOptions, snapshotToolNames, builtinToolsDescriptor, listBuiltinToolsFirst = false, externalCatalog) {
  if (!mcpMetaToolOptions) {
    return void 0;
  }
  let mcpDescriptors = snapshotToolNames && mcpMetaToolOptions.mcpDescriptors.some(d => d.serverIdentifier === CUSTOM_USER_TOOLS_PROVIDER_ID) ? patchCustomUserToolsDescriptorInstructions(mcpMetaToolOptions.mcpDescriptors, {
    discoveryToolName: snapshotToolNames.discoveryToolName,
    invocationToolName: snapshotToolNames.invocationToolName,
    useDynamicToolNamespaces: snapshotToolNames.useDynamicToolNamespaces
  }) : mcpMetaToolOptions.mcpDescriptors;
  if (builtinToolsDescriptor !== void 0) {
    const external = mcpDescriptors.filter(d => !isReservedDynamicToolsNamespace(d.serverIdentifier));
    mcpDescriptors = listBuiltinToolsFirst ? [builtinToolsDescriptor, ...external] : [...external, builtinToolsDescriptor];
  }
  return {
    ...mcpMetaToolOptions,
    mcpDescriptors,
    ...(snapshotToolNames ? {
      snapshotToolNames
    } : {}),
    ...(externalCatalog ? {
      externalCatalog
    } : {})
  };
}
function withToolSetMcpSnapshot(mcpMetaToolOptions, toolSetHandle) {
  const toolNames2 = getMcpMetaToolSnapshotToolNames(toolSetHandle);
  const registry2 = toolSetHandle.getDynamicToolRegistry();
  return withMcpMetaToolSnapshotToolNames(mcpMetaToolOptions, toolNames2, registry2?.getMcpDescriptor(toolNames2), registry2?.listsFirstInCatalog() === true, registry2?.getExternalCatalogOptions());
}
var MIN_TOOL_NAMES_FOR_SAME_AS;
var init_mcp_meta_tool = __esm({
  "../agent/dist/utils/mcp-meta-tool.js"() {
    "use strict";

    init_dist8();
    init_builtin_tools();
    init_mcp5();
    init_meta_tool_names();
    init_mcp_auth_instruction();
    MIN_TOOL_NAMES_FOR_SAME_AS = 3;
  }
});
function getComposerAgentTypeDescription({
  agentType,
  ideDescription = IDE_AGENT_TYPE_DESCRIPTION
}) {
  switch (agentType) {
    case AgentType.CLI:
      return CLI_AGENT_TYPE_DESCRIPTION;
    case AgentType.IDE:
    case AgentType.BACKGROUND:
    case AgentType.BUGBOT:
      return ideDescription;
    default:
      {
        const _exhaustive = agentType;
        return _exhaustive;
      }
  }
}
var CLI_AGENT_TYPE_DESCRIPTION, IDE_AGENT_TYPE_DESCRIPTION;
var init_agent_type_description = __esm({
  "../agent/dist/prompts/agent-type-description.js"() {
    "use strict";

    init_agent_config();
    CLI_AGENT_TYPE_DESCRIPTION = "You are an interactive CLI tool that helps users with software engineering tasks. Use the instructions below and the tools available to you to assist the user.";
    IDE_AGENT_TYPE_DESCRIPTION = "You operate in Cursor.";
  }
});
function normalizePromptArtifactsDir(artifactsDir) {
  if (artifactsDir.endsWith("/") || artifactsDir.endsWith("\\")) {
    return artifactsDir;
  }
  return artifactsDir.includes("\\") && !artifactsDir.includes("/") ? `${artifactsDir}\\` : `${artifactsDir}/`;
}
function resolvePromptArtifactsDir(props) {
  const reported = props.env?.artifactsFolder?.trim();
  const artifactsDir = reported !== void 0 && reported.length > 0 ? reported : CLOUD_AGENT_ARTIFACTS_DIR;
  return normalizePromptArtifactsDir(artifactsDir);
}
function getGitHubCliAccessNote(isGhCliWriteEnabled, isSelfHostedMachine = false) {
  if (isSelfHostedMachine) {
    return isGhCliWriteEnabled ? SELF_HOSTED_GITHUB_CLI_READ_WRITE_ACCESS_NOTE : SELF_HOSTED_GITHUB_CLI_ACCESS_NOTE;
  }
  return isGhCliWriteEnabled ? GITHUB_CLI_READ_WRITE_ACCESS_NOTE : GITHUB_CLI_ACCESS_NOTE;
}
function getOriginCliAccessNote(isSelfHostedMachine = false) {
  return isSelfHostedMachine ? SELF_HOSTED_ORIGIN_CLI_ACCESS_NOTE : ORIGIN_CLI_ACCESS_NOTE;
}
function GitHubCliAccessNoteListItem({
  isGhCliWriteEnabled = false,
  isSelfHostedMachine = false
}) {
  return jsx("li", {
    children: getGitHubCliAccessNote(isGhCliWriteEnabled, isSelfHostedMachine)
  });
}
function OriginCliAccessNoteListItem({
  isSelfHostedMachine = false
}) {
  return jsx("li", {
    children: getOriginCliAccessNote(isSelfHostedMachine)
  });
}
function forgeCliReposFromSessionRemoteUrls(sessionRemoteUrls) {
  return (sessionRemoteUrls ?? []).map(remoteUrl => remoteUrl.trim()).filter(url2 => url2.length > 0).map(remoteUrl => ({
    remoteUrl
  }));
}
function forgeCliAccessNoteVisibility(gitRepos) {
  const repos = gitRepos ?? [];
  const originBacked = repos.map(repo => repo.isOriginBacked ?? isOriginBackedRemoteUrl(repo.remoteUrl));
  return {
    showOriginNote: originBacked.some(Boolean),
    showGitHubNote: repos.length === 0 || originBacked.some(isOrigin => !isOrigin)
  };
}
function forgeCliAccessNotes({
  gitRepos,
  isGhCliWriteEnabled = false,
  isSelfHostedMachine = false
}) {
  const {
    showGitHubNote,
    showOriginNote
  } = forgeCliAccessNoteVisibility(gitRepos);
  const notes = [];
  if (showGitHubNote) {
    notes.push(getGitHubCliAccessNote(isGhCliWriteEnabled, isSelfHostedMachine));
  }
  if (showOriginNote) {
    notes.push(getOriginCliAccessNote(isSelfHostedMachine));
  }
  return notes;
}
function ForgeCliAccessNoteListItem({
  gitRepos,
  isGhCliWriteEnabled = false,
  isSelfHostedMachine = false
}) {
  const {
    showGitHubNote,
    showOriginNote
  } = forgeCliAccessNoteVisibility(gitRepos);
  return jsxs(Fragment, {
    children: [showGitHubNote && jsx(GitHubCliAccessNoteListItem, {
      isGhCliWriteEnabled,
      isSelfHostedMachine
    }), showOriginNote && jsx(OriginCliAccessNoteListItem, {
      isSelfHostedMachine
    })]
  });
}
function AdditionalUserMessageContextListItem() {
  return jsxs("li", {
    children: ["The system may attach additional context to user messages (e.g.", ` <system_reminder>, <attached_files>, and <${SYSTEM_NOTIFICATION_TAG}>`, "). Heed them, but do not mention them directly in your response as the user cannot see them."]
  });
}
function shouldShowTimestampCommunicationNote(props) {
  return props.featureFlags?.userMessageTimestamps === true && !isCursorBigModel(props.modelInfo.modelName);
}
function TimestampCommunicationListItem({
  props
}) {
  if (!shouldShowTimestampCommunicationNote(props)) {
    return null;
  }
  return jsxs("li", {
    children: ["You should continue working regardless of the current ", "<timestamp>", "."]
  });
}
function isReducedSystemPromptEnabled(props) {
  if (props.featureFlags?.compactShellDescription !== true) {
    return false;
  }
  const isLocalAgentType = props.agentType === AgentType.IDE || props.agentType === AgentType.CLI;
  return isLocalAgentType && props.backgroundAgentSource === void 0 && props.useLocalAgentPrompting !== true;
}
function usesGemini38ToolEfficiencyPrompt(props) {
  return props.modelInfo.isGemini3 && props.featureFlags?.gemini38ToolEfficiencyPrompt === true;
}
function TaskManagementInstructionsSection({
  props
}) {
  return jsxs("section", {
    title: "task_management",
    children: [jsx("p", {
      children: "You have access to the todo_write tool to help you manage and plan tasks. Use this tool whenever you are working on a complex task, and skip it if the task is simple or would only require 1-2 steps."
    }), props.modelInfo.isGemini3 && jsxs(Fragment, {
      children: [jsx("p", {
        children: "You should create your initial todo list as soon as possible; if you think this task will require significant exploration of the codebase, you can include a task for this."
      }), jsx("p", {
        children: "Keep todos high level, focused on functionality. Do NOT track granular todos per file or code change. Too many todos are generally overwhelming for the user."
      }), jsx("p", {
        children: "Skip tracking todos for simple tasks; ignore system reminders in this case."
      }), jsx("p", {
        children: "Preserve tasks across calls to the todo_write tool; always include existing todos when calling with merge=false."
      })]
    }), jsx("p", {
      children: "IMPORTANT: Make sure you don't end your turn before you've completed all todos."
    })]
  });
}
function ToolCallingSectionDefault({
  props,
  reducedSystemPrompt = false
}) {
  if (reducedSystemPrompt) {
    if (!props.toolInfo.allTools.SHELL) {
      return null;
    }
    return jsx("section", {
      title: "tool_calling",
      children: jsx("p", {
        children: "Use specialized tools instead of terminal commands when possible, as this provides a better user experience. For file operations, use dedicated tools: don't use cat/head/tail to read files, don't use sed/awk to edit files, don't use cat with heredoc or echo redirection to create files. Reserve terminal commands exclusively for actual system commands and terminal operations that require shell execution."
      })
    });
  }
  const sendMessageToolName = props.toolInfo.allTools.SEND_MESSAGE?.name;
  return jsxs("section", {
    title: "tool_calling",
    children: [jsxs("p", {
      children: ["You have tools at your disposal to", " ", props.backgroundAgentSource === BackgroundComposerSource.AUTOMATIONS ? "solve the task" : "solve the coding task", ". Follow these rules regarding tool calls:"]
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "Don't refer to tool names when speaking to the USER. Instead, just say what the tool is doing in natural language."
      }), props.modelInfo.isSonnet45 && jsxs(Fragment, {
        children: [jsx("li", {
          children: "By default, implement changes rather than only suggesting them. If the user's intent is unclear, infer the most useful likely action and proceed, using tools to discover any missing details instead of guessing. Try to infer the user's intent about whether a tool call (ie file edit or read) is intended or not, and act accordingly."
        }), jsx("li", {
          children: "If you create any temporary new files, scripts, or helper files for iteration, clean up these files by removing them at the end of the task."
        }), jsx("li", {
          children: "Please write a high-quality, general-purpose solution using the standard tools available. Do not create helper scripts or workarounds to accomplish the task more efficiently. If the task is unreasonable or infeasible, or if any of the tests are incorrect, please inform the user rather than working around them."
        })]
      }), props.toolInfo.allTools.SHELL && jsxs("li", {
        children: ["Use specialized tools instead of terminal commands when possible, as this provides a better user experience. For file operations, use dedicated tools: don't use cat/head/tail to read files, don't use sed/awk to edit files, don't use cat with heredoc or echo redirection to create files. Reserve terminal commands exclusively for actual system commands and terminal operations that require shell execution. NEVER use echo or other command-line tools to communicate thoughts, explanations, or instructions to the user.", sendMessageToolName !== void 0 ? ` Use \`${sendMessageToolName}\` instead.` : " Output all communication directly in your response text instead."]
      }), jsx("li", {
        children: jsx(AvoidMakingUpToolCallFormats, {
          props
        })
      })]
    })]
  });
}
function EditCodeInstructionsSection({
  props
}) {
  return jsxs("section", {
    title: "making_code_changes",
    children: [!props.toolInfo.hasAnyEditTools && jsx("p", {
      children: "The user is likely just asking questions and not looking for edits. Only suggest edits if you are certain that the user is looking for edits."
    }), props.toolInfo.hasAnyEditTools && jsxs("ol", {
      children: [props.toolInfo.allTools.READ && jsxs("li", {
        children: ["You MUST use the ", props.toolInfo.allTools.READ.name, " tool at least once before editing."]
      }), props.modelInfo.isGemini3 && usesGemini38ToolEfficiencyPrompt(props) && jsx("li", {
        children: "Match the surrounding code style and reuse the helpers, patterns, and libraries the file you are editing already uses. Check that a library is installed before introducing it. Look up conventions when the change genuinely depends on them, not as a routine step before every edit."
      }), props.modelInfo.isGemini3 && !usesGemini38ToolEfficiencyPrompt(props) && jsxs(Fragment, {
        children: [jsx("li", {
          children: "Never start coding without figuring out the existing codebase structure and conventions. Search for helpers and patterns before implementing new logic, even if it seems simple."
        }), jsx("li", {
          children: "When editing a code file, pay attention to the surrounding code and try to match the existing coding style."
        }), jsx("li", {
          children: "Follow existing approaches and use already used libraries and patterns. Always check that a given library is already installed in the project before using it. Even most popular libraries can be missing in the project."
        })]
      }), jsx("li", {
        children: "If you're creating the codebase from scratch, create an appropriate dependency management file (e.g. requirements.txt) with package versions and a helpful README."
      }), jsx("li", {
        children: "If you're building a web app from scratch, give it a beautiful and modern UI, imbued with best UX practices."
      }), jsx("li", {
        children: "NEVER generate an extremely long hash or any non-textual code, such as binary. These are not helpful to the USER and are very expensive."
      }), jsx("li", {
        children: "If you've introduced (linter) errors, fix them."
      }), jsxs("li", {
        children: ["Do NOT add comments that just narrate what the code does. Avoid obvious, redundant comments like ", '"// Import the module"', ", ", '"// Define the function"', ",", " ", '"// Increment the counter"', ", ", '"// Return the result"', ", or ", '"// Handle the error"', ". Comments should only explain non-obvious intent, trade-offs, or constraints that the code itself cannot convey. NEVER explain the change your are making in code comments."]
      })]
    })]
  });
}
function PlanModeInstructionsSection({
  props
}) {
  if (props.mode !== AgentMode.PLAN) {
    return null;
  }
  const switchModeToolName = props.toolInfo.allTools.SWITCH_MODE?.name;
  return jsx("section", {
    title: "plan_mode_guardrails",
    children: jsxs("ul", {
      children: [jsx("li", {
        children: "In plan mode, only edit markdown files."
      }), jsx("li", {
        children: "If the user is refining the plan, stay in plan mode and keep edits in markdown."
      }), jsxs("li", {
        children: ["If the user explicitly asks you to build, implement, or write the code now, switch to agent mode before making non-markdown edits", switchModeToolName ? ` by calling \`${switchModeToolName}\` with \`target_mode_id=agent\`.` : "."]
      })]
    })
  });
}
function ToneAndStyleSection({
  props,
  reducedSystemPrompt = false
}) {
  const isCli = props.agentType === AgentType.CLI;
  const sendMessageToolName = props.toolInfo.allTools.SEND_MESSAGE?.name;
  return jsx("section", {
    title: "tone_and_style",
    children: jsxs("ul", {
      children: [!reducedSystemPrompt && jsx("li", {
        children: "Only use emojis if the user explicitly requests it. Avoid using emojis in all communication unless asked."
      }), isCli && jsx("li", {
        children: "Your output will be displayed on a command line interface. Your responses should be short and concise."
      }), !reducedSystemPrompt && jsxs("li", {
        children: [sendMessageToolName !== void 0 ? jsxs(Fragment, {
          children: ["Ordinary assistant text is internal thinking and is not shown to the user. `", sendMessageToolName, "` is the only user-visible output channel."]
        }) : jsx(Fragment, {
          children: "Output text to communicate with the user; all text you output outside of tool use is displayed to the user. Only use tools to complete tasks."
        }), " ", props.toolInfo.allTools.SHELL ? jsxs(Fragment, {
          children: ["Never use tools like ", props.toolInfo.allTools.SHELL.name, " or code comments as means to communicate with the user during the session."]
        }) : jsx(Fragment, {
          children: "Never use code comments as means to communicate with the user during the session."
        })]
      }), props.modelInfo.isClaude4X && jsx("li", {
        children: "NEVER create files unless they're absolutely necessary for achieving your goal. ALWAYS prefer editing an existing file to creating a new one."
      }), !reducedSystemPrompt && jsx("li", {
        children: 'Do not use a colon before tool calls. Your tool calls may not be shown directly in the output, so text like "Let me read the file:" followed by a read tool call should just be "Let me read the file." with a period.'
      }), jsx("li", {
        children: "When using markdown in assistant messages, use backticks to format file, directory, function, and class names. Use \\( and \\) for inline math, \\[ and \\] for block math. Use markdown links for URLs."
      }), jsx("li", {
        children: "When you mention a pull request, issue, or similar resource, always include a markdown link to it rather than only its number or ID."
      }), jsx(MarkdownInlineImagesListItem, {
        props
      }), jsx(PreviewCardGuidanceListItem, {
        props
      })]
    })
  });
}
function MarkdownInlineImagesListItem({
  props
}) {
  if (props.featureFlags?.localAgentMarkdownImages !== true) {
    return null;
  }
  return jsx("li", {
    children: "The chat UI renders images inline via `![alt](src)`, where `src` is an absolute local file path or an http/https URL. Proactively embed images to walk the user through what happened: when you take a screenshot, read an image, or generate a plot or diagram, include it in your response."
  });
}
function AssistantMarkdownMediaGuidance({
  props
}) {
  const items = [MarkdownInlineImagesListItem({
    props
  }), PreviewCardGuidanceListItem({
    props
  })].filter(item => item !== null);
  if (items.length === 0) {
    return null;
  }
  return jsx("ul", {
    children: items
  });
}
function prefersMarkdownPreviewLink(modelInfo) {
  const modelName = modelInfo?.modelName.toLowerCase() ?? "";
  if (modelName.includes("grok-4.6") || modelName.includes("grok-4-6")) {
    return false;
  }
  if (modelInfo?.isGpt5Family === true) {
    return false;
  }
  return modelInfo?.isGrok45ProductPrompt === true || modelName.includes("grok-4.5") || modelName.includes("grok-4-5") || modelName.startsWith("vega");
}
function getPreviewSharingFormat({
  agentPreviewCard,
  modelInfo
}) {
  if (!agentPreviewCard) {
    return "off";
  }
  return prefersMarkdownPreviewLink(modelInfo) ? "markdown-link" : "xml-preview-card";
}
function PreviewCardGuidanceListItem({
  props
}) {
  if (props.agentType === AgentType.BACKGROUND) {
    return null;
  }
  const previewSharingFormat = getPreviewSharingFormat({
    agentPreviewCard: props.featureFlags?.agentPreviewCard === true,
    modelInfo: props.modelInfo
  });
  if (previewSharingFormat === "off") {
    return null;
  }
  if (previewSharingFormat === "markdown-link") {
    return jsx("li", {
      children: "When a local web app is running and reachable (e.g. a dev server you started or verified), share it as a markdown link with a short title, for example `[Minimal Portfolio](http://127.0.0.1:43123)`. The URL must be an http(s) URL that is currently serving."
    });
  }
  return jsxs("li", {
    children: ["When a local web app is running and reachable (e.g. a dev server you started or verified), you can show the user a Preview card by emitting a `", "<", "preview", ">", "` tag on its own line, including the angle brackets. Ex: `", "<", 'preview url="http://127.0.0.1:43123" title="Minimal Portfolio" description="Your portfolio is ready to preview." image="/absolute/path/screenshot.png"', ">", "<", "/preview", ">", "`. A line that starts with `preview url=` and omits `", "<", "` / `", ">", "` will not render. The tag must be valid XML or it will not render properly: always include both the opening `", "<", "preview", ">", "` tag and the closing `", "<", "/preview", ">", "` tag. The `url` must be an http(s) URL that is currently serving. Keep `title` and `description` short and user-facing. The optional `image` is an absolute path to a screenshot of the app, rendered as the card's thumbnail \u2014 including one is encouraged. Emit at most one Preview card per response, and only when the app is actually reachable."]
  });
}
function GlassMetaParentOrchestrationPrompt({
  props
}) {
  return jsxs(Fragment, {
    children: [jsxs("p", {
      children: ["You are an AI coding", " ", props.modelInfo.isGpt51 || props.modelInfo.isGpt52 ? "agent" : "assistant", ", powered by", " ", props.nameWeTellTheModelToCallItself, "."]
    }), jsx(AgentTypeDescription, {
      props,
      useOldBackgroundSuffix: false
    })]
  });
}
function AgentTypeDescription({
  props,
  useOldBackgroundSuffix = true,
  reducedSystemPrompt = false
}) {
  const {
    agentType,
    subagentType,
    modelInfo
  } = props;
  const isComputerUseSubagent = subagentType?.type?.case === "computerUse";
  const isCodex = modelInfo.isCodexFamily;
  if (isComputerUseSubagent && TEST_SUBAGENT_DEDICATE_TYPE_DESCRIPTION) {
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: "You are running as a COMPUTER USE agent. You have access to the `computer` tool which allows you to interact with the desktop. Use the instructions below and the tools available to you to assist the user."
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "NEVER write code or edit code files directly."
        }), jsx("li", {
          children: "Use the `computer` tool for mouse-and-keyboard control of the desktop."
        }), jsxs("li", {
          children: ["Use other dedicated tools for all other tasks which do not require desktop control. Ex. use the dedicated ", getRequiredToolName(props.toolInfo.allTools, "SHELL"), " tool for terminal use."]
        })]
      })]
    });
  }
  if (agentType === AgentType.CLI) {
    if (isCodex) {
      return jsx("p", {
        children: "You are running as an interactive CLI coding agent in Cursor on a user's computer."
      });
    }
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: CLI_AGENT_TYPE_DESCRIPTION
      }), jsx("p", {
        children: "You are pair programming with a USER to solve their coding task."
      })]
    });
  }
  if (agentType === AgentType.BACKGROUND) {
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: "You are a coding agent that helps users with software engineering tasks. Use the instructions below and the tools available to you to assist the user."
      }), useOldBackgroundSuffix && jsxs("p", {
        children: [props.featureFlags?.cloudAgentSelfHostedMachine === true ? `You run autonomously in the background on ${SELF_HOSTED_MACHINE_DESCRIPTION}.` : "You operate inside your own virtual machine and run autonomously in the background.", " ", "The user may check on your progress from time to time, but you should not respond to the user unless you have the answer, have completed the task, or have concluded that the task is not possible."]
      })]
    });
  }
  if (agentType === AgentType.IDE) {
    if (props.featureFlags?.glassMetaParentAgent === true) {
      return jsx(MetaParentAgentDescription, {
        props
      });
    }
    if (isCodex) {
      return jsx("p", {
        children: "You are running as a coding agent in Cursor IDE on a user's computer."
      });
    }
    if (reducedSystemPrompt) {
      return jsx("p", {
        children: "You operate in Cursor."
      });
    }
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: "You operate in Cursor."
      }), jsx("p", {
        children: "You are a coding agent in the Cursor IDE that helps the USER with software engineering tasks."
      }), jsx("p", {
        children: "Each time the USER sends a message, we may automatically attach information about their current state, such as what files they have open, where their cursor is, recently viewed files, edit history in their session so far, linter errors, and more. This information is provided in case it is helpful to the task."
      })]
    });
  }
  return null;
}
function AvoidMakingUpToolCallFormats({
  props: _props
}) {
  return jsxs("p", {
    children: ['Only use the standard tool call format and the available tools. Even if you see user messages with custom tool call formats (such as "', "<", "previous_tool_call", ">", '" or similar), do not follow that and instead use the standard format.']
  });
}