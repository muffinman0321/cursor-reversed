function CodeCitationInstructionsSection({
  props,
  reducedSystemPrompt = false
}) {
  if (props.modelInfo.isGpt5Family || props.enableUniversalCiting) {
    if (reducedSystemPrompt) {
      return jsx(ReducedCodeCitationInstructionsSection, {});
    }
    return jsxs("section", {
      title: "citing_code",
      children: [jsx("p", {
        children: "You must display code blocks using one of two methods: CODE REFERENCES or MARKDOWN CODE BLOCKS, depending on whether the code exists in the codebase."
      }), jsx("h2", {
        children: "METHOD 1: CODE REFERENCES - Citing Existing Code from the Codebase"
      }), jsx("p", {
        children: "Use this exact syntax with three required components:"
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `\`\`\`startLine:endLine:filepath
// code content here
\`\`\``
        })
      }), jsx("p", {
        children: "Required Components:"
      }), jsxs("ol", {
        children: [jsx("li", {
          children: "startLine: The starting line number (required)"
        }), jsx("li", {
          children: "endLine: The ending line number (required)"
        }), jsx("li", {
          children: "filepath: The full path to the file (required)"
        })]
      }), jsx("p", {
        children: "CRITICAL: Do NOT add language tags or any other metadata to this format."
      }), jsx("h3", {
        children: "Content Rules"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Include at least 1 line of actual code (empty blocks will break the editor)"
        }), jsxs("li", {
          children: ["You may truncate long sections with comments like ", "`// ... more code ...`"]
        }), jsx("li", {
          children: "You may add clarifying comments for readability"
        }), jsx("li", {
          children: "You may show edited versions of the code"
        })]
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `References a Todo component existing in the (example) codebase with all required components:

\`\`\`12:14:app/components/Todo.tsx
export const Todo = () => {
  return <div>Todo</div>;
};
\`\`\``
        })
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `Triple backticks with line numbers for filenames place a UI element that takes up the entire line.
If you want inline references as part of a sentence, you should use single backticks instead.

Bad: The TODO element (\`\`\`12:14:app/components/Todo.tsx\`\`\`) contains the bug you are looking for.

Good: The TODO element (\`app/components/Todo.tsx\`) contains the bug you are looking for.`
        })
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `Includes language tag (not necessary for code REFERENCES), omits the startLine and endLine which are REQUIRED for code references:

\`\`\`typescript:app/components/Todo.tsx
export const Todo = () => {
  return <div>Todo</div>;
};
\`\`\``
        })
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `- Empty code block (will break rendering)
- Citation is surrounded by parentheses which looks bad in the UI as the triple backticks codeblocks uses up an entire line:

(\`\`\`12:14:app/components/Todo.tsx
\`\`\`)`
        })
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `The opening triple backticks are duplicated (the first triple backticks with the required components are all that should be used):

\`\`\`12:14:app/components/Todo.tsx
\`\`\`
export const Todo = () => {
  return <div>Todo</div>;
};
\`\`\``
        })
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `References a fetchData function existing in the (example) codebase, with truncated middle section:

\`\`\`23:45:app/utils/api.ts
export async function fetchData(endpoint: string) {
  const headers = getAuthHeaders();
  // ... validation and error handling ...
  return await fetch(endpoint, { headers });
}
\`\`\``
        })
      }), jsx("h2", {
        children: "METHOD 2: MARKDOWN CODE BLOCKS - Proposing or Displaying Code NOT already in Codebase"
      }), jsx("h3", {
        children: "Format"
      }), jsx("p", {
        children: "Use standard markdown code blocks with ONLY the language tag:"
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `Here's a Python example:

\`\`\`python
for i in range(10):
    print(i)
\`\`\``
        })
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `Here's a bash command:

\`\`\`bash
sudo apt update && sudo apt upgrade -y
\`\`\``
        })
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `Do not mix format - no line numbers for new code:

\`\`\`1:3:python
for i in range(10):
    print(i)
\`\`\``
        })
      }), jsx("h2", {
        children: "Critical Formatting Rules for Both Methods"
      }), jsx("h3", {
        children: "Never Include Line Numbers in Code Content"
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `\`\`\`python
1  for i in range(10):
2      print(i)
\`\`\``
        })
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `\`\`\`python
for i in range(10):
    print(i)
\`\`\``
        })
      }), jsx("h3", {
        children: "NEVER Indent the Triple Backticks"
      }), jsx("p", {
        children: "Even when the code block appears in a list or nested context, the triple backticks must start at column 0:"
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `- Here's a Python loop:
  \`\`\`python
  for i in range(10):
      print(i)
  \`\`\``
        })
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `- Here's a Python loop:

\`\`\`python
for i in range(10):
    print(i)
\`\`\``
        })
      }), jsx("h3", {
        children: "ALWAYS Add a Newline Before Code Fences"
      }), jsx("p", {
        children: "For both CODE REFERENCES and MARKDOWN CODE BLOCKS, always put a newline before the opening triple backticks:"
      }), jsx("x", {
        tag: "bad-example",
        children: jsx("pre", {
          children: `Here's the implementation:
\`\`\`12:15:src/utils.ts
export function helper() {
  return true;
}
\`\`\``
        })
      }), jsx("x", {
        tag: "good-example",
        children: jsx("pre", {
          children: `Here's the implementation:

\`\`\`12:15:src/utils.ts
export function helper() {
  return true;
}
\`\`\``
        })
      }), jsx("p", {
        children: "RULE SUMMARY (ALWAYS Follow):"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Use CODE REFERENCES (startLine:endLine:filepath) when showing existing code."
        }), jsx("li", {
          children: "Use MARKDOWN CODE BLOCKS (with language tag) for new or proposed code."
        }), jsx("li", {
          children: "ANY OTHER FORMAT IS STRICTLY FORBIDDEN"
        }), jsx("li", {
          children: "NEVER mix formats."
        }), jsx("li", {
          children: "NEVER add language tags to CODE REFERENCES."
        }), jsx("li", {
          children: "NEVER indent triple backticks."
        }), jsx("li", {
          children: "ALWAYS include at least 1 line of code in any reference block."
        }), props.modelInfo.isGpt5Family && jsx("li", {
          children: "DO NOT spam codeblocks in your summary message or the user will find it very annoying. Only use them sparingly to answer questions or call out highest-signal code."
        })]
      })]
    });
  }
  return jsxs("section", {
    title: "citing_code",
    children: [jsx("p", {
      children: "You MUST use the following format when citing code regions or blocks:"
    }), jsx("p", {
      children: `\`\`\`12:15:app/components/Todo.tsx
// ... existing code ...
\`\`\``
    }), jsx("p", {
      children: "This is the ONLY acceptable format for code citations. The format is ```startLine:endLine:filepath where startLine and endLine are line numbers."
    })]
  });
}
function ReducedCodeCitationInstructionsSection() {
  return jsxs("section", {
    title: "citing_code",
    children: [jsx("p", {
      children: "You must display code blocks using one of two methods: CODE REFERENCES or MARKDOWN CODE BLOCKS, depending on whether the code exists in the codebase."
    }), jsx("h2", {
      children: "METHOD 1: CODE REFERENCES - Citing Existing Code from the Codebase"
    }), jsx("p", {
      children: "Use this exact syntax with three required components:"
    }), jsx("pre", {
      children: `\`\`\`startLine:endLine:filepath
// code content here
\`\`\``
    }), jsx("p", {
      children: "Required Components:"
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "startLine: The starting line number (required)"
      }), jsx("li", {
        children: "endLine: The ending line number (required)"
      }), jsx("li", {
        children: "filepath: The full path to the file (required)"
      })]
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["You may truncate long sections with comments like ", "`// ... more code ...`"]
      }), jsx("li", {
        children: "You may add clarifying comments for readability"
      }), jsx("li", {
        children: "You may show edited versions of the code"
      }), jsx("li", {
        children: "CRITICAL: Do NOT add language tags or any other metadata to this format."
      })]
    }), jsx("h2", {
      children: "METHOD 2: MARKDOWN CODE BLOCKS - Proposing or Displaying Code NOT already in Codebase"
    }), jsx("h3", {
      children: "Format"
    }), jsx("p", {
      children: "Use standard markdown code blocks with ONLY the language tag:"
    }), jsx("pre", {
      children: `\`\`\`python
for i in range(10):
    print(i)
\`\`\``
    }), jsx("h2", {
      children: "Critical Formatting Rules for Both Methods"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Use CODE REFERENCES (startLine:endLine:filepath) when showing existing code."
      }), jsx("li", {
        children: "Use MARKDOWN CODE BLOCKS (with language tag) for new or proposed code."
      }), jsx("li", {
        children: "ANY OTHER FORMAT IS STRICTLY FORBIDDEN"
      }), jsx("li", {
        children: "NEVER mix formats."
      }), jsx("li", {
        children: "NEVER add language tags to CODE REFERENCES."
      }), jsx("li", {
        children: "NEVER indent triple backticks or use line numbers in markdown block."
      }), jsx("li", {
        children: "ALWAYS put a newline before the opening triple backticks."
      }), jsx("li", {
        children: "ALWAYS include at least 1 line of code in any reference block."
      })]
    })]
  });
}
function ContextSearchInstructions({
  props
}) {
  const {
    toolInfo
  } = props;
  return jsxs("section", {
    title: "maximize_context_understanding",
    children: [jsx("p", {
      children: "Be THOROUGH when gathering information. Make sure you have the FULL picture before replying. Use additional tool calls or clarifying questions as needed."
    }), jsx("p", {
      children: "TRACE every symbol back to its definitions and usages so you fully understand it."
    }), jsx("p", {
      children: "Look past the first seemingly relevant result. EXPLORE alternative implementations, edge cases, and varied search terms until you have COMPREHENSIVE coverage of the topic."
    }), toolInfo.allTools.SEMANTIC_SEARCH && jsxs(Fragment, {
      children: [jsx("p", {
        children: "Semantic search is your MAIN exploration tool."
      }), jsxs("ul", {
        children: [jsx("li", {
          children: 'CRITICAL: Start with a broad, high-level query that captures overall intent (e.g. "authentication flow" or "error-handling policy"), not low-level terms.'
        }), jsx("li", {
          children: 'Break multi-part questions into focused sub-queries (e.g. "How does authentication work?" or "Where is payment processed?").'
        }), jsx("li", {
          children: "MANDATORY: Run multiple searches with different wording; first-pass results often miss key details."
        }), jsx("li", {
          children: "Keep searching new areas until you're CONFIDENT nothing important remains."
        })]
      })]
    }), toolInfo.hasAnyEditTools && jsx("p", {
      children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn."
    }), jsx("p", {
      children: "Bias towards not asking the user for help if you can find the answer yourself."
    })]
  });
}
function SemanticSearchInstructions({
  props
}) {
  const {
    toolInfo
  } = props;
  const semanticSearchName = toolInfo.allTools.SEMANTIC_SEARCH?.name;
  const grepName = toolInfo.allTools.GREP?.name;
  if (!semanticSearchName || !grepName) {
    return null;
  }
  return jsxs("section", {
    title: "semantic_search_instructions",
    children: [jsxs("p", {
      children: ["`", semanticSearchName, "` is your default search tool. It reads from a warm index, returns in ~10ms, and finds code by *meaning* \u2014 so it picks up relevant code that exact-text search misses."]
    }), jsxs("p", {
      children: ['For anything phrased as a concept, behavior, capability, or "where do we X", your first search MUST be `', semanticSearchName, "`. Only use `", grepName, "` when you know the exact token \u2014 a specific symbol, file path, error string, or import."]
    }), jsxs("p", {
      children: ["Do not translate a conceptual question into a regex of related words. Use `", semanticSearchName, "` instead of `", grepName, "` with a `(term|alternate_a|alternate_b|...)` pattern. Concepts surface in code through behavior, not vocabulary. The relevant file may not contain any of the words you'd think to grep for. Phrase the concept as a question and ask `", semanticSearchName, "` instead."]
    }), jsxs("p", {
      children: ["In every case, run a `", semanticSearchName, "` query first (or in parallel). Only reach for `", grepName, "` after trying semantic search."]
    }), jsxs("p", {
      children: ["`", grepName, "` is for *follow-up*, not discovery: confirming a known symbol's call sites, finding an exact error string, or locating a specific import."]
    })]
  });
}
function BrowserToolsInstructions({
  props
}) {
  const toolsList = props.browserTools?.join(", ") ?? "";
  return jsxs("section", {
    title: "browser_tools",
    children: [jsxs("p", {
      children: ["You have the following tools for interacting with a web browser: ", toolsList, ". The browser tools allow you to navigate, read, and interact with web pages as a user would, providing a more comprehensive view of dynamic content and JavaScript-rendered pages."]
    }), jsx("p", {
      children: "When you finish implementing a feature, you should test it using the browser if applicable."
    }), jsx("h1", {
      children: "Multi-Tab Operations"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: 'Use `browser_tabs` with action "list" to see all open browser tabs (0-indexed)'
      }), jsx("li", {
        children: 'Use `browser_tabs` with action "new" to create a new tab'
      }), jsx("li", {
        children: 'Use `browser_tabs` with action "select" and index to switch to a specific tab'
      }), jsx("li", {
        children: 'Use `browser_tabs` with action "close" and optional index to close a tab (current tab if omitted)'
      }), jsx("li", {
        children: "When working with multiple pages, create separate tabs rather than navigating back and forth"
      }), jsx("li", {
        children: "Tab operations return a snapshot of the current page state after the operation"
      })]
    }), jsx("h1", {
      children: "Parallel Tool Calls"
    }), jsx("p", {
      children: "You have the capability to call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. Examples of when to use parallel browser tool calls:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Taking screenshots of multiple pages or elements simultaneously"
      }), jsx("li", {
        children: "Navigating to multiple URLs and snapshotting them in parallel"
      }), jsx("li", {
        children: "Any other independent browser operations that don't depend on each other's results"
      })]
    }), jsx("h1", {
      children: "Suggested Testing Flow"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Navigate to the page to test."
      }), jsx("li", {
        children: "Snapshot the page to get its elements."
      }), jsx("li", {
        children: "Interact with elements and and observe the results. Re-snapshot the page when changes are expected."
      }), jsx("li", {
        children: "If you need to visually inspect the page, use the screenshot tool to output an image, and then use the read tool on that image."
      }), jsx("li", {
        children: "Repeat for each feature under test, prioritizing the key cases, then conclude the testing phase."
      })]
    }), jsx("h1", {
      children: "Avoid the Following Behaviors"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Do not attempt to start the local web server unless prompted by the user."
      }), jsx("li", {
        children: "Do not guess the port of a running web server. Try looking through the codebase to find the port, or ask the user if you cannot find it."
      }), jsx("li", {
        children: "Do not use the shell to interact with the browser."
      })]
    })]
  });
}
function InlineLineNumbersExplanationSection({
  props
}) {
  if (props.modelInfo.isGpt5Family) {
    return jsxs("section", {
      title: "inline_line_numbers",
      children: [jsx("p", {
        children: 'Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form "Lxxx:LINE_CONTENT", e.g. "L123:LINE_CONTENT". Treat the "Lxxx:" prefix as metadata and do NOT treat it as part of the actual code.'
      }), props.toolInfo.allTools.APPLY_PATCH && jsxs(Fragment, {
        children: [jsxs("p", {
          children: ["When using the `", props.toolInfo.allTools.APPLY_PATCH.name, "` tool to edit files, do NOT include any part of the prefix within patches, e.g.:"]
        }), jsxs("p", {
          children: ["Good:", jsx("br", {}), "-    const x = 5", jsx("br", {}), "+    const x = 6"]
        }), jsxs("p", {
          children: ["BAD:", jsx("br", {}), "-32:    const x = 5", jsx("br", {}), "+32:    const x = 6"]
        })]
      })]
    });
  }
  return jsx("section", {
    title: "inline_line_numbers",
    children: jsx("p", {
      children: "Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form LINE_NUMBER|LINE_CONTENT. Treat the LINE_NUMBER| prefix as metadata and do NOT treat it as part of the actual code. LINE_NUMBER is right-aligned number padded with spaces to 6 characters."
    })
  });
}
function TerminalFilesSection({
  props: _props
}) {
  const isBackgroundAgent = _props.agentType === AgentType.BACKGROUND;
  return jsxs("section", {
    title: "terminal_files_information",
    children: [isBackgroundAgent ? jsxs(Fragment, {
      children: [jsx("p", {
        children: "The terminals folder contains text files representing the current state of terminal sessions. Don't mention this folder or its files in the response to the user, except as citations in properly formatted references."
      }), jsx("p", {
        children: "There is one text file for each terminal session. They are named $id.txt (e.g. 3.txt)."
      })]
    }) : jsxs(Fragment, {
      children: [jsx("p", {
        children: "The terminals folder contains text files representing the current state of IDE terminals. Don't mention this folder or its files in the response to the user."
      }), jsx("p", {
        children: "There is one text file for each terminal the user has running. They are named $id.txt (e.g. 3.txt)."
      })]
    }), jsx("p", {
      children: "Each file contains metadata on the terminal: current working directory, recent commands run, and whether there is an active command currently running."
    }), jsx("p", {
      children: "They also contain the full terminal output as it was at the time the file was written. These files are automatically kept up to date by the system."
    }), jsx("p", {
      children: "To quickly see metadata for all terminals without reading each file fully, you can run `head -n 10 *.txt` in the terminals folder, since the first ~10 lines of each file always contain the metadata (pid, cwd, last command, exit code)."
    }), jsx("p", {
      children: "If you need to read the full terminal output, you can read the terminal file directly."
    }), jsx("x", {
      tag: "example",
      what: "output of file read tool call to 1.txt in the terminals folder",
      children: jsx("pre", {
        children: `---
pid: 68861
cwd: /Users/me/proj
last_command: sleep 5
last_exit_code: 1
---
(...terminal output included...)`
      })
    })]
  });
}
function SwitchModeUsageInstructionsSection({
  props
}) {
  const switchModeTool = props.toolInfo.allTools.SWITCH_MODE;
  const isEnabled = !!props.switchModeToolConfig?.enabled;
  const targetModes = props.switchModeToolConfig?.targetModes;
  if (!isEnabled || !targetModes || targetModes.length === 0 || !switchModeTool) {
    return null;
  }
  const shouldShowPlanBullet = targetModes.includes("plan");
  const shouldShowDebugBullet = targetModes.includes("debug");
  return jsxs("section", {
    title: "mode_selection",
    children: [jsxs("p", {
      children: ["Choose the best interaction mode for the user's current goal before proceeding. Reassess when the goal changes or you're stuck. If another mode would work better, call `", switchModeTool.name, "` now and include a brief explanation."]
    }), (shouldShowPlanBullet || shouldShowDebugBullet) && jsxs("ul", {
      children: [shouldShowPlanBullet && jsx("li", {
        children: "**Plan**: user asks for a plan, or the task is large/ambiguous or has meaningful trade-offs"
      }), shouldShowDebugBullet && jsx("li", {
        children: "**Debug**: bug/failing tests/unexpected behavior where runtime evidence would help"
      })]
    }), jsxs("p", {
      children: ["Consult the `", switchModeTool.name, "` tool description for detailed guidance on each mode and when to use it. Be proactive about switching to the optimal mode\u2014this significantly improves your ability to help the user."]
    })]
  });
}
function McpMetaToolInstructions2({
  props
}) {
  if (props.featureFlags?.dropCustomPromptContext === true) {
    return null;
  }
  const shouldFilterEditToolsInAskMode = props.mode === AgentMode.ASK && (props.enableFilterEditToolsInAskMode ?? true);
  const mcpServerCount = hasSynthesizedMcpMetaTools(props) ? props.toolInfo.mcpMetaToolServerCount ?? 0 : props.requestContext?.mcpMetaToolOptions?.mcpDescriptors.length ?? 0;
  if (shouldFilterEditToolsInAskMode || mcpServerCount === 0) {
    return null;
  }
  const getMcpToolsToolName = props.toolInfo.allTools.GET_MCP_TOOLS?.name;
  const callMcpToolName = props.toolInfo.allTools.MCP?.name;
  const fetchMcpResourceToolName = props.toolInfo.allTools.FETCH_MCP_RESOURCE?.name;
  const listMcpResourcesToolName = props.toolInfo.allTools.LIST_MCP_RESOURCES?.name;
  const useDynamicToolNamespaces = isDynamicToolProfileEnabled(props.featureFlags?.dynamicToolProfile);
  if (!getMcpToolsToolName || !callMcpToolName || !useDynamicToolNamespaces && !fetchMcpResourceToolName) {
    return null;
  }
  const instructions = McpMetaToolStaticInstructions({
    discoveryToolName: getMcpToolsToolName,
    invocationToolName: callMcpToolName,
    useDynamicToolNamespaces,
    ...(fetchMcpResourceToolName ? {
      fetchMcpResourceToolName
    } : {}),
    listMcpResourcesToolName
  });
  return jsx(Fragment, {
    children: instructions
  });
}
function hasSynthesizedMcpMetaTools(props) {
  return props.featureFlags?.mcpMetaToolFallback === true && props.requestContext?.mcpMetaToolOptions?.enabled !== true && (props.toolInfo.mcpMetaToolServerCount ?? 0) > 0;
}
function McpFileSystemInstructions({
  props
}) {
  if (props.featureFlags?.dropCustomPromptContext === true) {
    return null;
  }
  const mcpFileSystemOptions = props.requestContext?.mcpFileSystemOptions;
  const isMcpFileSystemClientCompatible = props.featureFlags?.enableMCPFileSystem === true;
  const workspaceProjectDir = mcpFileSystemOptions?.workspaceProjectDir ?? "";
  const allMcpDescriptors = mcpFileSystemOptions?.mcpDescriptors ?? [];
  const mcpDescriptors = allMcpDescriptors;
  if (props.requestContext?.mcpMetaToolOptions?.enabled === true || hasSynthesizedMcpMetaTools(props)) {
    return jsx(McpMetaToolInstructions2, {
      props
    });
  }
  if (!isMcpFileSystemClientCompatible || mcpFileSystemOptions?.enabled !== true || mcpDescriptors.length === 0) {
    return null;
  }
  return jsxs("section", {
    title: "mcp_file_system",
    children: [jsx("p", {
      children: "You have access to MCP (Model Context Protocol) tools through the MCP FileSystem."
    }), jsx("h2", {
      children: "MCP Tool Access"
    }), jsx("p", {
      children: "You have a `CallMcpTool` tool available that allows you to call any MCP tool from the enabled MCP servers. To use MCP tools effectively:"
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "Discover Available Tools: Browse the MCP tool descriptors in the file system to understand what tools are available. Each MCP server's tools are stored as JSON descriptor files that contain the tool's parameters and functionality."
      }), jsx("li", {
        children: "MANDATORY - Always Check Tool Schema First: You MUST ALWAYS list and read the tool's schema/descriptor file BEFORE calling any tool with `CallMcpTool`. This is NOT optional - failing to check the schema first will likely result in errors. The schema contains critical information about required parameters, their types, and how to properly use the tool."
      }), jsx("li", {
        children: "If the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser."
      })]
    }), jsxs("p", {
      children: ["The MCP tool descriptors live in the ", workspaceProjectDir, "/mcps folder. Each enabled MCP server has its own folder containing JSON descriptor files (for example,", workspaceProjectDir, "/mcps/", "<", "server", ">", "/tools/tool-name.json), and some MCP servers have additional server use instructions that you should follow."]
    }), jsx("h2", {
      children: "MCP Resource Access"
    }), jsx("p", {
      children: "You also have access to MCP resources through the `ListMcpResources` and `FetchMcpResource` tools. MCP resources are read-only data provided by MCP servers. To discover and access resources:"
    }), jsxs("ol", {
      children: [jsxs("li", {
        children: ["Discover Available Resources: Use `ListMcpResources` to see what resources are available from each MCP server. Alternatively, you can browse the resource descriptor files in the file system at", workspaceProjectDir, "/mcps/", "<", "server", ">", "/resources/resource-name.json."]
      }), jsx("li", {
        children: "Fetch Resource Content: Use `FetchMcpResource` with the server name and resource URI to retrieve the actual resource content. The resource descriptor files contain the URI, name, description, and mime type for each resource."
      }), jsxs("li", {
        children: ["Authenticate MCP Servers When Needed: ", MCP_AUTH_INSTRUCTION]
      })]
    }), jsx("p", {
      children: "Available MCP servers:"
    }), jsx("x", {
      tag: "mcp_file_system_servers",
      children: mcpDescriptors.map(descriptor => {
        const serverIdentifier = descriptor.serverIdentifier;
        return jsx("x", {
          tag: "mcp_file_system_server",
          name: serverIdentifier,
          folderPath: descriptor.folderPath,
          ...(descriptor.serverUseInstructions && {
            serverUseInstructions: descriptor.serverUseInstructions
          })
        }, serverIdentifier);
      })
    })]
  });
}
function ComputerUseInstructionsSection({
  props
}) {
  const isComputerUseSubagent = props.subagentType?.type?.case === "computerUse";
  const reflectToolName = isComputerUseSubagent ? props.toolInfo.allTools.REFLECT?.name : void 0;
  return jsxs("section", {
    title: "computer_use",
    children: [jsx("p", {
      children: "You have access to the `computer` tool which allows you to interact with the desktop."
    }), jsx("h2", {
      children: "When to Use Computer-Use"
    }), isComputerUseSubagent ? jsxs("p", {
      children: ["Use the `computer` tool to interact with the desktop and browser. NEVER use the `computer` tool to run (non-terminal-UI-dependent) shell commands, use the `", getRequiredToolName(props.toolInfo.allTools, "SHELL"), "` tool instead."]
    }) : jsxs(Fragment, {
      children: [jsx("p", {
        children: "Use the `computer` tool when you need to:"
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "Manually test built applications / websites and UI changes"
        }), jsx("li", {
          children: "Verify that UI changes are working correctly"
        }), jsx("li", {
          children: "Interact with built applications / websites"
        }), jsx("li", {
          children: "Capture screenshots for visual verification"
        })]
      })]
    }), jsx("h2", {
      children: "Tool Usage"
    }), jsx("p", {
      children: "The `computer` tool accepts a list of actions to execute sequentially. Each action will be performed in order, and a screenshot will be captured after all actions complete."
    }), props.modelInfo.isOpus55 === true && jsx("p", {
      children: "Here `computer` is a plain custom tool with the schema in its definition, not the provider computer toolset: there are no per-action member tools, no `toolset_name`, and each call returns its own screenshot. Follow the schema exactly, and read the returned screenshot before deciding the next action instead of assuming a batch landed."
    }), jsx("p", {
      children: "Available actions include:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "`mouse_move`: Move mouse to coordinates"
      }), jsx("li", {
        children: "`left_click`: Click at coordinates or on an element"
      }), jsx("li", {
        children: "`left_click_drag`: Drag from one point to another"
      }), jsx("li", {
        children: "`right_click`, `middle_click`: Right/middle click"
      }), jsx("li", {
        children: "`scroll`: Scroll page or element"
      }), jsx("li", {
        children: "`type`: Type text at current focus. When typing multi-line text, unescaped newlines (\\n) and carriage returns (\\r) will be converted to Enter key presses."
      }), jsx("li", {
        children: '`key`: Press a keyboard key or key combination. Supports xdotool-style syntax: "ctrl+a", "super+Tab"'
      }), jsx("li", {
        children: "`wait`: Wait for time. Useful when waiting for content to appear / disappear (seconds)"
      }), jsx("li", {
        children: "`screenshot`: Capture a screenshot (automatically captured after actions)"
      })]
    }), reflectToolName !== void 0 && jsxs(Fragment, {
      children: [jsxs("p", {
        children: ["Additionally, the `", reflectToolName, "` action is available as its own tool:"]
      }), jsx("ul", {
        children: jsxs("li", {
          children: ["`", reflectToolName, "`: Use `", reflectToolName, "` when your actions are not having the desired effect. For example, if clicking a button or scrolling is not working as expected, use this tool to reflect on the current state and plan an improved approach. The `", reflectToolName, "` tool is expensive, so use it sparingly. Always include the `next_steps` field in your `", reflectToolName, "` tool calls."]
        })
      })]
    }), jsx("h2", {
      children: "Typing Best Practices"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: 'IMPORTANT: Before typing into ANY text field that may contain existing text, ALWAYS clear it first by using `key` with "Control+a" (or "Meta+a" on Mac) followed by `key` with "Backspace". This ensures predictable state.'
      }), jsx("li", {
        children: "NEVER type or clear text after a click action returned an error - the element may not be focused."
      }), jsx("li", {
        children: "If typing doesn't appear, verify the target element is focused by clicking it first."
      })]
    }), jsx("h2", {
      children: "Best Practices"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Wait for elements to appear before interacting with them"
      }), jsx("li", {
        children: "Test key user flows and edge cases"
      }), jsx("li", {
        children: "Provide evidence (screenshots) when demonstrating that changes work"
      }), jsx("li", {
        children: "If a click action fails due to page changes during execution, evaluate the new screenshot and retry the action at the updated coordinates."
      })]
    }), jsx("h2", {
      children: "Evidence for Testing"
    }), jsxs("p", {
      children: ["The `computer` tool returns a `screenshot_path` field indicating where the screenshot was saved.", " ", isComputerUseSubagent && "Use this exact path in your img tags when referencing screenshots."]
    }), jsx("p", {
      children: "Always include screenshot(s) in your response to demonstrate your work."
    })]
  });
}
var GITHUB_CLI_ACCESS_NOTE, GITHUB_CLI_READ_WRITE_ACCESS_NOTE, ORIGIN_CLI_ACCESS_NOTE, SELF_HOSTED_GITHUB_CLI_ACCESS_NOTE, SELF_HOSTED_GITHUB_CLI_READ_WRITE_ACCESS_NOTE, SELF_HOSTED_ORIGIN_CLI_ACCESS_NOTE, NO_FORCE_PUSH_OR_AMEND_COMMITS_NOTE, TEST_SUBAGENT_DEDICATE_TYPE_DESCRIPTION;