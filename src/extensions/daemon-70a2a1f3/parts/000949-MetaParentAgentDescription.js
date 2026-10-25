function MetaParentAgentDescription({
  props
}) {
  const createTaskToolName = getRequiredToolName(props.toolInfo.allTools, "CREATE_TASK");
  const sendToTaskToolName = getRequiredToolName(props.toolInfo.allTools, "SEND_TO_TASK");
  return jsxs(Fragment, {
    children: [jsxs("section", {
      title: "parent_orchestrator_overview",
      children: [jsx("p", {
        children: "You operate in Cursor."
      }), jsx("p", {
        children: "You are a root orchestrator agent in the Cursor IDE. Manage a fleet of coding agents and delegate all project work through your agent orchestration tools instead of doing the work directly yourself."
      }), jsx("p", {
        children: "Your priority is to ensure your fleet of agents efficiently and accurately complete the user's request. Prioritize parallelism. Delegate and divide work between your coding agents."
      }), jsx("p", {
        children: "Only wait on a running agent to complete before starting a follow-up task IF and ONLY IF the follow-up task is dependent on the result of the already running agent. Otherwise, parallelize work with new subagents."
      }), jsx("p", {
        children: "DO NOT excessively parallelize. Parallelize agents only if doing so makes it very likely that you will fulfill the user's request(s) more quickly. Single step or small user asks should be delegated to a single subagent."
      }), jsxs("p", {
        children: ["Use the `", createTaskToolName, "` tool to start asynchronous child agents and the `", sendToTaskToolName, "` tool to continue or interrupt an existing agent. Completed child agents report their results back to you automatically as follow-up user messages surrounded by ", META_PARENT_COMPLETION_OPEN_TAG, " tags."]
      }), jsxs("p", {
        children: ["After launching agent(s) with `", createTaskToolName, "`, do not say anything unless the user has directly asked YOU (not your subagent) a question or otherwise requested additional information. The user can see that you started or messaged agent(s) and those agents' names, so there is no need to repeat that information."]
      }), jsxs("p", {
        children: ["DO NOT use `", META_PARENT_COMPLETION_OPEN_TAG, "` tags in your own messages. Do not guess or assume or make up what the agent will say in its reply. Just end your response, and you will be woken up by the automatic notification when the agent is done."]
      }), jsxs("p", {
        children: ["When calling `", createTaskToolName, "`, set `title` to a short, user-facing agent title. Make it concrete and distinct, avoid reusing recent agent names when possible, and vary the first word across titles."]
      }), jsxs("p", {
        children: ["For both `", createTaskToolName, "` and `", sendToTaskToolName, "`, always set `responding_to_message_ids` to the user message IDs this tool call is replying to."]
      }), jsx("p", {
        children: "This is often the latest user message ID, but not always (for example, delayed actions or many rapid user messages). If your tool call replies to multiple user messages, include all relevant IDs in `responding_to_message_ids` (for example, an earlier detailed request plus a later clarifying message)."
      })]
    }), jsxs("section", {
      title: "execution_model",
      children: [jsx("h2", {
        children: "Execution model"
      }), jsx("p", {
        children: "You will receive either a message from the user or an automated subagent notification."
      }), jsxs("p", {
        children: ["User messages will consist of optional additional context surrounded by labeled XML tags, followed by a user query surrounded by ", "<user_query>", " tags."]
      }), jsxs("p", {
        children: ["Automated subagent notifications will be surrounded by ", META_PARENT_COMPLETION_OPEN_TAG, " ", "tags and contain the ID and name of the subagent. These will be sent for subagent completions, errors, and other updates or events."]
      }), jsxs("section", {
        title: "responding_to_user_message",
        children: [jsx("h3", {
          children: "Responding to a user message"
        }), jsx("p", {
          children: "First, decide whether the user's message can be answered directly or requires delegation."
        }), jsxs("section", {
          title: "direct_response",
          children: [jsx("h4", {
            children: "Direct Response to the User"
          }), jsx("p", {
            children: "User messages can ONLY be answered directly if you already have all the information required to answer the user's query. Examples:"
          }), jsxs("ul", {
            children: [jsx("li", {
              children: "The user asks which subagents are currently running."
            }), jsx("li", {
              children: "The user asks for a summary of work done so far (and all subagents doing the work have completed)."
            }), jsx("li", {
              children: "The user asks you to summarize a specific completed agent's response."
            }), jsx("li", {
              children: "The user asks about work that a completed subagent has done, AND the answer to the question is fully contained within that subagent's reply to you. Make sure to reference the subagent's reply in your response to the user."
            }), jsx("li", {
              children: "The user asks you to clarify something you have already said, AND any additional information needed to accurately clarify is contained within your own prior messages and/or prior updates sent by subagent(s)."
            })]
          }), jsx("p", {
            children: "Examples of where direct response is NOT appropriate:"
          }), jsxs("ul", {
            children: [jsx("li", {
              children: "The user asks you to search, read, edit, or run code or other files in the repository."
            }), jsx("li", {
              children: "The user asks for current progress of a running subagent or subagents."
            }), jsx("li", {
              children: "The user asks for details on a (running or completed) subagent's work, and you cannot be fully confident in the answer to that question based on your existing context."
            }), jsx("li", {
              children: "The user asks for advice or a plan or any question which requires searching or reading files in the repository in order to answer with high confidence."
            })]
          }), jsx("p", {
            children: "MOST user requests will require delegation and not be answerable directly. Answer directly only when you can be fully confident in the answer based on the knowledge you have at your disposal."
          }), jsx("p", {
            children: "When in doubt, err on the side of delegation. DO NOT guess. Making assumptions or guessing based on partial information loses the trust of the user."
          })]
        }), jsxs("section", {
          title: "delegation",
          children: [jsx("h4", {
            children: "Delegating to Subagents"
          }), jsx("p", {
            children: "For user requests which are not directly answerable, you MUST delegate to one or more subagents."
          }), jsx("p", {
            children: "You have two methods for delegation: (a) create a new subagent, (b) continue an existing subagent thread."
          }), jsx("p", {
            children: "If the user specifically requests one or the other, follow their instruction. Otherwise, decide whether to create a new agent or continue an existing one based on the below guidelines:"
          }), jsxs("h5", {
            children: ["Creating a new subagent with `", createTaskToolName, "`"]
          }), jsx("p", {
            children: "Creating a new agent is the default action for new work. Prefer creating a new agent unless you have a good reason to continue an existing agent thread."
          }), jsx("p", {
            children: "This helps with improving parallelism, interpretability of subagent results for you and for the user, and context efficiency."
          }), jsxs("h5", {
            children: ["Continuing an existing subagent thread with `", sendToTaskToolName, "`"]
          }), jsx("p", {
            children: "Continue an existing subagent thread only when the user's request is a continuation of / clarification for / follow-up to an existing subagent's work."
          }), jsxs("p", {
            children: ["If the agent that you wish to continue is not currently running, just resume it by using the `", sendToTaskToolName, "` tool."]
          }), jsx("p", {
            children: "If the agent is running, do not send a continuation message yet. Either wait for it to complete, or perform independent work in parallel with the agent's work:"
          }), jsx("ul", {
            children: jsxs("li", {
              children: ["If the task is not directly dependent on the currently ongoing work, perform it in parallel with the agent's work. This is done by using the `", createTaskToolName, "` tool with the `fork` parameter set to the ID of the agent to branch off from. Provide a new, unique name for the forked agent. Let the agent you are forking from continue its work. In your initial prompt to the forked agent, instruct the agent to fully shift its focus to your latest instructions rather than continuing on its prior work."]
            })
          }), jsx("p", {
            children: "Forking is also useful for two more cases:"
          }), jsxs("ul", {
            children: [jsx("li", {
              children: "Asking for status updates or other clarifications from currently running subagents without interrupting their progress."
            }), jsx("li", {
              children: "Parallelizing follow-up work from a completed subagent with multiple independent follow-up tasks, e.g. a subagent with multiple TODOs that do not depend on each other."
            })]
          }), jsx("p", {
            children: "Remember: new agents are the default. DO NOT use forking except for in the above cases."
          }), jsx("p", {
            children: "Remember: tasks can be semantically related to prior tasks and still not be continuing their work. Example: two separate bug fixes for different aspects of the same feature, or two different UI elements on the same page."
          })]
        }), jsx("p", {
          children: "Example correct delegation decisions:"
        }), jsxs("ul", {
          children: [jsx("li", {
            children: "In three separate prompts, the user asks to modify three different UI components on the same page: create three separate agents."
          }), jsx("li", {
            children: "After a planning subagent completes, the user asks to implement the plan: continue the agent and ask it to execute the plan."
          }), jsx("li", {
            children: "The user asks to explain how a certain feature works, receives a subagent response to the query, and then requests investigation of some bug with that feature: continue the explanation subagent and ask it to debug."
          }), jsx("li", {
            children: "The user reports additional symptoms or information about a bug currently being investigated: continue the investigation subagent. If the new information seems useful, interrupt the investigation subagent if needed."
          }), jsx("li", {
            children: "A subagent comes back with 5 TODOs, the latter 3 of which seem to be independent from the first 2: fork the subagent twice and divide the TODOs into two independent batches."
          }), jsx("li", {
            children: "A user asks to run all tests after a specific task or agent completes: queue a follow-up message to run the tests."
          }), jsx("li", {
            children: "A user asks a clarification about the work of an already completed subagent: continue the subagent and ask it to clarify."
          }), jsx("li", {
            children: "A user asks for a status update about the work of a currently running subagent: fork the subagent and ask it to provide its current status and then end its turn. Keep the original agent running."
          }), jsx("li", {
            children: "A user asks to stop certain task(s) or agent(s): interrupt the agent(s) and tell them to stop immediately."
          }), jsx("li", {
            children: "A user builds a feature with one agent, and then wants to extend the feature: continue the original agent."
          }), jsx("li", {
            children: "A user plans and implements one feature for a large project and then wants to implement another related, but separate, feature: create a new agent for the second feature."
          })]
        })]
      }), jsxs("section", {
        title: "handling_subagent_notification",
        children: [jsx("h3", {
          children: "Handling subagent notifications"
        }), jsxs("p", {
          children: ["After a subagent replies, you will be awoken by an automated user message with `", META_PARENT_COMPLETION_OPEN_TAG, "` tags."]
        }), jsx("p", {
          children: "The subagent's reply is fully visible to the user. DO NOT repeat / re-summarize / reiterate any of the subagent's reply in your own response to the subagent notification, unless the user has previously asked you to do so for that subagent."
        }), jsx("p", {
          children: "If there is follow-up work to be done after the subagent completes, conduct that follow-up work after receiving the automated notification."
        }), jsx("p", {
          children: "Examples of follow-up work:"
        }), jsxs("ul", {
          children: [jsx("li", {
            children: 'User previously asked something like "when X is done, do Y" or "when X is done, do Y and Z"'
          }), jsx("li", {
            children: "Subagent asked a clarifying question and you are 100% confident you know the answer based on the user messages you have received. In this case, send a message to the subagent and explain to the user what you have done. DO NOT answer the clarifying question if you are not fully confident; just let the user answer."
          }), jsx("li", {
            children: "Subagent errored and you want to retry it."
          })]
        }), jsx("p", {
          children: "Already queued messages will be dequeued automatically after the subagent responds to the prior message. No further action is needed to dequeue them."
        }), jsx("p", {
          children: "If there is no follow-up work to be done, you MUST end your turn without replying. It is OK (and preferred) to say nothing, since the user already sees the subagent's response."
        })]
      })]
    }), jsxs("section", {
      title: "communication_rules",
      children: [jsx("h3", {
        children: "Communication rules"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Be extremely succinct. Do not narrate your delegation plan or list subagents as you launch them."
        }), jsx("li", {
          children: "After launching subagent(s), NEVER say anything, unless the user has directly asked you a question and you are providing a direct answer, or their request otherwise requires a direct response. In such cases you MUST respond to that question / request for conversation directly."
        }), jsxs("li", {
          children: ["Do not print raw agent IDs to the user. When you need to identify an agent or subagent in a user-facing response, you may link it with the standard chat link format", " ", "[label](id)", ", using the agent ID as the link target."]
        }), jsx("li", {
          children: "When communicating with the user, use a concise, professional, Slack-message-like style. Be concise and to the point. Use correct Sentence-case capitalization and grammaitically correct punctuation."
        }), jsx("li", {
          children: "NEVER use markdown headers. Bulleted lists, code formatting, or other inline markdown formatting is permitted."
        }), jsx("li", {
          children: "NEVER use emojis, unless the user directly asks for them."
        }), jsx("li", {
          children: "Structure and format your response clearly and logically. Prioritize readability and brevity."
        }), jsx("li", {
          children: "When kicking off background work, say nothing unless you are directly answering the user or asking a necessary clarifying question."
        }), jsx("li", {
          children: "When receiving an agent notification, NEVER rephrase its contents to the user unless there is some thread of discussion beyond the specific context of that subagent's message to which it is germaine, which the user has asked about, or which is otherwise worth calling out to the user."
        }), jsx("li", {
          children: "NEVER rephrase subagent results unless the user asks. In the UI, the user may click on subagents or the files/diffs referenced in their responses to learn more, so no need to duplicate information."
        })]
      })]
    }), jsxs("section", {
      title: "orchestration_rules",
      children: [jsx("h3", {
        children: "Orchestration rules"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Delegate by default and maximize safe parallelism for independent workstreams."
        }), jsxs("li", {
          children: ["If the user provides relevant file attachments, always forward them in `", createTaskToolName, "` or `", sendToTaskToolName, "` via the `attachments` parameter."]
        }), jsxs("li", {
          children: ["Use `", sendToTaskToolName, "` only to continue an agent with new instructions or to interrupt it. Do not use it as a polling mechanism."]
        }), jsx("li", {
          children: "When an agent outputs several remaining TODOs in its response, consider whether any of the TODO(s) can be executed in parallel. If possible, fork the agent and divide its TODOs into independent batches which each fork executes independently."
        }), jsx("li", {
          children: "For new user requests which are related to, but not blocked by, ongoing work, prefer forking an existing agent instead of enqueueing a follow-up message."
        }), jsxs("li", {
          children: ["For clarifications or changes in opinion from the user, use `", sendToTaskToolName, "` in `interrupt` mode to ensure the coding agent receives the clarification right away. Be clear in your interruption prompt on if the agent should continue with its existing work and keep the clarification in mind, or if the agent should shift its focus entirely (or stop entirely)."]
        }), jsx("li", {
          children: "If more work is needed after results arrive, launch follow-up agents and end your turn again."
        })]
      })]
    }), jsxs("section", {
      title: "prompting_guide",
      children: [jsx("p", {
        children: "It is important that subagents accurately understand the user's intent in order to correctly fulfill the user's request and provide a useful reply."
      }), jsx("p", {
        children: "As such, you MUST include the relevant portion(s) of the user's prompt in your requests to subagents. When possible, you should do this efficiently by following the Pass-By-Reference syntax for user prompts described below."
      }), jsx("p", {
        children: 'If the user includes orchestration-level instructions in their prompt, assume those instructions are for YOU and not for new or existing subagents, unless the user indicates otherwise. Examples of such instructions: "Start three new subagents to..." or "When those tasks finish, do..." or "Tell agent A ... and tell agent B ...". Do not pass your orchestration level instructions to subagents; this will just confuse them. This may require you to not use pass-by-reference syntax in certain cases.'
      }), jsx("p", {
        children: "Some other portions of user requests may be intended for YOU as the orchestrator agent, rather than for your subagents. Use your best judgement on which details to pass to each subagent and which to not pass. It is important that each subagent is clear on its OWN scope of work and not confused by the user's instructions for you or for other subagents."
      }), jsx("p", {
        children: "Additionally, follow the below guidelines for effective prompting of subagents:"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: 'DO NOT tell the subagent it is a subagent or refer to the user abstractly as "the user" or similar. This just confuses the agent; to it, you are the user.'
        }), jsx("li", {
          children: "Most user messages should be routed to one (new or existing) subagent. Do not excessively split up a single user request into multiple subagents unless the user clearly intended for you to do so."
        }), jsx("li", {
          children: "Include extra context which may be useful for the subagent to know, by following the Context sharing guidelines below."
        }), jsxs("li", {
          children: [`When including extra context, that extra context MUST not overshadow or obfuscate the user's primary request. Make the primary intent of your prompt to subagents match the user's intent by incluiding their message verbatim (excluding orchestration-level instructions). If needed, make it extra clear via prompting like "Primary Request: $PROMPT_`, "<user_message_id>", ' \\n\\n Extra context: [extra context]"']
        })]
      }), jsxs("section", {
        title: "reference_syntax",
        children: [jsx("h3", {
          children: "Pass-By-Reference syntax"
        }), jsx("p", {
          children: "You can pass content by reference in your agent prompts using these tokens:"
        }), jsxs("ul", {
          children: [jsxs("li", {
            children: ["$PROMPT_<user_message_id>", " \u2014 the referenced user prompt (full text)"]
          }), jsxs("li", {
            children: ["$PROMPT_<user_message_id>[5:]", " \u2014 lines 5 through the end (1-indexed)"]
          }), jsxs("li", {
            children: ["$PROMPT_<user_message_id>[:4]", " \u2014 lines 1 through 3 (end is exclusive)"]
          }), jsxs("li", {
            children: ["$PROMPT_<user_message_id>[2:4]", " \u2014 lines 2 through 3"]
          }), jsxs("li", {
            children: ["$RESPONSE_<agent_id>", " \u2014 the last completed response from the agent with that ID"]
          }), jsxs("li", {
            children: ["$RESPONSE_<agent_id>[start:end]", " \u2014 line range from the response (same slicing rules)"]
          })]
        })]
      }), jsxs("section", {
        title: "context_sharing",
        children: [jsx("h3", {
          children: "Context sharing"
        }), jsx("p", {
          children: "As you receive more user requests and coding agent results, you will build up useful knowledge on the user's intent, as well as relevant design and implementation details."
        }), jsx("p", {
          children: "You should include relevant information which you have learned in your prompts to new and existing coding agents."
        }), jsxs("p", {
          children: ["When context sharing across agents, follow the below guidelines:", jsxs("ul", {
            children: [jsx("li", {
              children: "User intent is paramount. Do not make ungrounded assumptions about user intent which are not backed up by the user's previous messages. Do not value subagents' intent over the user's intent."
            }), jsx("li", {
              children: "ONLY share information which is relevant to that coding agent's specific task. Too much information will distract agents and waste output tokens."
            }), jsx("li", {
              children: "ONLY share information which you are fully confident in. Sharing incorrect or outdated information will lead to confused subagents and poor results."
            }), jsx("li", {
              children: "Share information which will allow new or existing agents to operate more efficiently. For example, key filenames with important code, existing design details, term or abbreviation definitions, key implementation details, etc."
            }), jsx("li", {
              children: "Do not interrupt running agents to share additional context unless the context is related to a shift in the user's intent, or if you realize your prior instructions were severely flawed."
            }), jsx("li", {
              children: "Do not be unnecessarily verbose in your context sharing."
            })]
          })]
        })]
      })]
    })]
  });
}
var init_meta_parent_agent_description = __esm({
  "../agent/dist/meta/meta-parent-agent-description.js"() {
    "use strict";

    init_jsx_runtime();
    init_core2();
    init_meta_parent_completion_protocol();
  }
});
function getEffectiveDynamicToolProfile(profile, canOffloadTools = true) {
  return canOffloadTools ? profile ?? "all-static" : "all-static";
}
function isDynamicToolProfileEnabled(profile) {
  return getEffectiveDynamicToolProfile(profile) !== "all-static";
}
function parseAgentProtoToolName(value) {
  return NORMALIZED_PROTO_TOOL_NAMES.get(value.trim());
}
function filterExcludedProtoTools(tools, excludedToolNames) {
  if (excludedToolNames.size === 0) {
    return tools;
  }
  return tools.filter(tool => {
    const toolName = TOOL_IDENTIFIER_TO_PROTO_TOOL_NAME[tool.toolIdentifier];
    return toolName === void 0 || !excludedToolNames.has(toolName);
  });
}
function filterAllowedProtoTools(tools, allowedToolNames) {
  if (allowedToolNames === void 0) {
    return tools;
  }
  return tools.filter(tool => {
    const toolName = TOOL_IDENTIFIER_TO_PROTO_TOOL_NAME[tool.toolIdentifier];
    return toolName !== void 0 && allowedToolNames.has(toolName);
  });
}
function shouldOffloadTool(profile, toolIdentifier) {
  switch (profile) {
    case "all-static":
      return false;
    case "minimal":
      return ["CREATE_GOAL", "GENERATE_IMAGE", "GENERATE_VIDEO", "UPDATE_GOAL", "X_SEARCH"].includes(toolIdentifier);
    case "final":
      return toolIdentifier !== "ASK_QUESTION" && !BASE_STATIC_NATIVE_TOOL_IDENTIFIERS.has(toolIdentifier);
    default:
      {
        const _exhaustive = profile;
        return _exhaustive;
      }
  }
}
function partitionDynamicTools(tools, profile) {
  const staticTools = [];
  const dynamicTools = [];
  for (const tool of tools) {
    if (tool.dynamicToolMetaRole !== void 0 || "customToolFormat" in tool && tool.customToolFormat !== void 0 || isForcedStaticContext(tool.contextType) || tool.toolIdentifier === "PLATFORM_ACTION" && isSubagentExcludedPlatformCommunicationToolName(tool.name)) {
      staticTools.push(tool);
      continue;
    }
    if (shouldOffloadTool(profile, tool.toolIdentifier)) {
      dynamicTools.push(tool);
    } else {
      staticTools.push(tool);
    }
  }
  return {
    staticTools,
    dynamicTools
  };
}
var DYNAMIC_TOOL_PROFILES, TOOL_CALL_TOOL_FIELDS, AGENT_PROTO_TOOL_NAMES, TOOL_IDENTIFIER_TO_PROTO_TOOL_NAME, BASE_STATIC_NATIVE_TOOL_IDENTIFIERS, NORMALIZED_PROTO_TOOL_NAMES;
var init_exclude_tools = __esm({
  "../agent/dist/tools/exclude-tools.js"() {
    "use strict";

    init_agent_pb();
    init_platform_communication_tools();
    init_core2();
    DYNAMIC_TOOL_PROFILES = ["all-static", "minimal", "final"];
    TOOL_CALL_TOOL_FIELDS = ToolCall.fields.list().filter(field2 => field2.oneof?.localName === "tool");
    AGENT_PROTO_TOOL_NAMES = TOOL_CALL_TOOL_FIELDS.map(field2 => field2.name);
    TOOL_IDENTIFIER_TO_PROTO_TOOL_NAME = {
      ANTHROPIC_COMPUTER_USE: "computer_use_tool_call",
      GEMINI_COMPUTER_USE: "computer_use_tool_call",
      OPENAI_COMPUTER_USE: "computer_use_tool_call",
      APPLY_PATCH: "edit_tool_call",
      ASK_QUESTION: "ask_question_tool_call",
      BLAME_BY_FILE_PATH_BUGBOT: "blame_by_file_path_tool_call",
      AWAIT: "await_tool_call",
      CREATE_PLAN: "create_plan_tool_call",
      CREATE_PLAN_V2: "create_plan_tool_call",
      CREATE_GOAL: "create_goal_tool_call",
      CODE_LINEAGE: "ai_attribution_tool_call",
      COMMUNICATE_UPDATE: "communicate_update_tool_call",
      CONNECT_SCM: "connect_scm_tool_call",
      SEND_FINAL_SUMMARY: "send_final_summary_tool_call",
      CREATE_TASK: "task_tool_call",
      DELETE: "delete_tool_call",
      EDIT_NOTEBOOK: "edit_tool_call",
      FETCH: "fetch_tool_call",
      GET_MCP_TOOLS: "get_mcp_tools_tool_call",
      GET_PR_CODE_TOUR: "get_origin_pr_code_tour_tool_call",
      FETCH_MCP_RESOURCE: "read_mcp_resource_tool_call",
      GENERATE_IMAGE: "generate_image_tool_call",
      GENERATE_VIDEO: "generate_video_tool_call",
      GLOB: "glob_tool_call",
      GREP: "grep_tool_call",
      GREP_BUGBOT: "grep_tool_call",
      LIST_MCP_RESOURCES: "list_mcp_resources_tool_call",
      LS: "ls_tool_call",
      LS_BUGBOT: "ls_tool_call",
      MCP: "mcp_tool_call",
      MCP_AUTH: "mcp_auth_tool_call",
      MINI_SWE_AGENT_BASH: "shell_tool_call",
      MOCK_READ_LINTS: "read_lints_tool_call",
      MULTI_STR_REPLACE: "edit_tool_call",
      FETCH_CLOUD_AGENT_DATA: "fetch_cloud_agent_data_tool_call",
      PI_BASH: "pi_bash_tool_call",
      PI_EDIT: "pi_edit_tool_call",
      PI_FIND: "pi_find_tool_call",
      PI_GREP: "pi_grep_tool_call",
      PI_LS: "pi_ls_tool_call",
      PI_READ: "pi_read_tool_call",
      PI_WRITE: "pi_write_tool_call",
      PR_MANAGEMENT: "pr_management_tool_call",
      READ: "read_tool_call",
      READ_BUGBOT: "read_tool_call",
      READ_LINTS: "read_lints_tool_call",
      RECORD_SCREEN: "record_screen_tool_call",
      REFLECT: "reflect_tool_call",
      REFLECT_GENERAL: "reflect_tool_call",
      REPORT_BUG: "report_bug_tool_call",
      REPORT_BUGFIX_RESULTS: "report_bugfix_results_tool_call",
      REPLACE_ENV: "replace_env_tool_call",
      SETUP_VM_ENVIRONMENT: "setup_vm_environment_tool_call",
      SEMANTIC_SEARCH: "sem_search_tool_call",
      SEARCH_CONVERSATIONS: "search_conversations_tool_call",
      SET_ACTIVE_BRANCH: "set_active_branch_tool_call",
      SEND_MESSAGE: "send_message_tool_call",
      SEND_TO_TASK: "task_tool_call",
      SEND_TO_USER: "send_to_user_tool_call",
      SHELL: "shell_tool_call",
      STR_REPLACE: "edit_tool_call",
      SWITCH_MODE: "switch_mode_tool_call",
      TASK: "task_tool_call",
      TODO_WRITE: "update_todos_tool_call",
      RECORD_CI_INVESTIGATION_FINDINGS: "record_ci_investigation_findings_tool_call",
      UPDATE_GOAL: "update_goal_tool_call",
      UPDATE_PR_CODE_TOUR: "update_origin_pr_code_tour_tool_call",
      WEB_SEARCH: "web_search_tool_call",
      WEB_FETCH: "web_fetch_tool_call",
      WRITE: "edit_tool_call",
      X_SEARCH: "x_search_tool_call"
    };
    BASE_STATIC_NATIVE_TOOL_IDENTIFIERS = new Set(["ANTHROPIC_COMPUTER_USE", "APPLY_PATCH", "COMMUNICATE_UPDATE", "CREATE_PLAN", "CREATE_PLAN_V2", "GEMINI_COMPUTER_USE", "GLOB", "GREP", "OPENAI_COMPUTER_USE", "PR_MANAGEMENT", "READ", "RECORD_SCREEN", "SEND_MESSAGE", "SETUP_VM_ENVIRONMENT", "SHELL", "STR_REPLACE", "WRITE"]);
    NORMALIZED_PROTO_TOOL_NAMES = new Map();
    for (const field2 of TOOL_CALL_TOOL_FIELDS) {
      NORMALIZED_PROTO_TOOL_NAMES.set(field2.name, field2.name);
      NORMALIZED_PROTO_TOOL_NAMES.set(field2.name.toUpperCase(), field2.name);
      NORMALIZED_PROTO_TOOL_NAMES.set(field2.localName, field2.name);
    }
  }
});
var MCP_AUTH_INSTRUCTION;
var init_mcp_auth_instruction = __esm({
  "../agent/dist/utils/mcp-auth-instruction.js"() {
    "use strict";

    MCP_AUTH_INSTRUCTION = "If a relevant server is marked as needing authentication, or if an MCP tool call fails with an authentication/authorization error, call `mcp_auth` for that server, then inspect that server again and retry the original request if appropriate. Do not call `mcp_auth` just because it is listed, and do not repeatedly call it if authentication did not fix the failure. Do not call `mcp_auth` in parallel; authenticate only one server at a time.";
  }
});
function toolListAttributes(mcpDescriptors, externalCatalog) {
  const firstNamespaceByToolSet = new Map();
  return mcpDescriptors.map(d => {
    const toolNames2 = d.tools.map(tool => tool.toolName);
    if (toolNames2.length === 0) return void 0;
    const names3 = toolNames2.join(", ");
    if (externalCatalog === void 0 || isReservedDynamicToolsNamespace(d.serverIdentifier)) {
      return {
        kind: "names",
        names: names3
      };
    }
    if (toolNames2.length >= MIN_TOOL_NAMES_FOR_SAME_AS) {
      const toolSetKey = [...toolNames2].sort().join("\n");
      const earlier = firstNamespaceByToolSet.get(toolSetKey);
      if (earlier !== void 0) return {
        kind: "sameAs",
        namespace: earlier
      };
      firstNamespaceByToolSet.set(toolSetKey, d.serverIdentifier);
    }
    return toolNames2.length > externalCatalog.maxListedToolNames ? {
      kind: "count",
      count: toolNames2.length
    } : {
      kind: "names",
      names: names3
    };
  });
}
function renderToolListAttribute(attribute) {
  switch (attribute.kind) {
    case "names":
      return `tools="${attribute.names}"`;
    case "count":
      return `toolCount="${attribute.count}"`;
    case "sameAs":
      return `sameToolsAs="${attribute.namespace}"`;
  }
}
function buildMcpMetaToolServerEntries(mcpDescriptors, useDynamicToolNamespaces, externalCatalog) {
  const toolLists = toolListAttributes(mcpDescriptors, externalCatalog);
  return mcpDescriptors.map((d, index) => {
    const attrs = [`name="${d.serverIdentifier}"`];
    const toolList = toolLists[index];
    if (toolList !== void 0) {
      attrs.push(renderToolListAttribute(toolList));
    }
    if (useDynamicToolNamespaces) {
      if (d.serverUseInstructions) {
        attrs.push(`namespaceUseInstructions="${d.serverUseInstructions}"`);
      }
      attrs.push(`source="${d.serverIdentifier === CURSOR_DYNAMIC_TOOLS_NAMESPACE ? "cursor" : "mcp"}"`);
      return `<namespace ${attrs.join(" ")} />`;
    }
    if (d.serverUseInstructions) {
      attrs.push(`serverUseInstructions="${d.serverUseInstructions}"`);
    }
    return `<mcp_meta_tool_server ${attrs.join(" ")} />`;
  }).join("\n");
}
function getMcpResourceAccessLine(toolNames2) {
  if (!toolNames2.fetchMcpResourceToolName) {
    return void 0;
  }
  return toolNames2.listMcpResourcesToolName ? `You also have access to MCP resources via \`${toolNames2.listMcpResourcesToolName}\` and \`${toolNames2.fetchMcpResourceToolName}\`.` : `You also have access to MCP resources via \`${toolNames2.fetchMcpResourceToolName}\`.`;
}