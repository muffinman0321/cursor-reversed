function e4({
        props: e,
        reducedSystemPrompt: t = !1
      }) {
        return e.modelInfo.isGpt5Family || e.enableUniversalCiting ? t ? lH(t4, {}) : dH("section", {
          title: "citing_code",
          children: [lH("p", {
            children: "You must display code blocks using one of two methods: CODE REFERENCES or MARKDOWN CODE BLOCKS, depending on whether the code exists in the codebase."
          }), lH("h2", {
            children: "METHOD 1: CODE REFERENCES - Citing Existing Code from the Codebase"
          }), lH("p", {
            children: "Use this exact syntax with three required components:"
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "```startLine:endLine:filepath\n// code content here\n```"
            })
          }), lH("p", {
            children: "Required Components:"
          }), dH("ol", {
            children: [lH("li", {
              children: "startLine: The starting line number (required)"
            }), lH("li", {
              children: "endLine: The ending line number (required)"
            }), lH("li", {
              children: "filepath: The full path to the file (required)"
            })]
          }), lH("p", {
            children: "CRITICAL: Do NOT add language tags or any other metadata to this format."
          }), lH("h3", {
            children: "Content Rules"
          }), dH("ul", {
            children: [lH("li", {
              children: "Include at least 1 line of actual code (empty blocks will break the editor)"
            }), dH("li", {
              children: ["You may truncate long sections with comments like ", "`// ... more code ...`"]
            }), lH("li", {
              children: "You may add clarifying comments for readability"
            }), lH("li", {
              children: "You may show edited versions of the code"
            })]
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "References a Todo component existing in the (example) codebase with all required components:\n\n```12:14:app/components/Todo.tsx\nexport const Todo = () => {\n  return <div>Todo</div>;\n};\n```"
            })
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "Triple backticks with line numbers for filenames place a UI element that takes up the entire line.\nIf you want inline references as part of a sentence, you should use single backticks instead.\n\nBad: The TODO element (```12:14:app/components/Todo.tsx```) contains the bug you are looking for.\n\nGood: The TODO element (`app/components/Todo.tsx`) contains the bug you are looking for."
            })
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "Includes language tag (not necessary for code REFERENCES), omits the startLine and endLine which are REQUIRED for code references:\n\n```typescript:app/components/Todo.tsx\nexport const Todo = () => {\n  return <div>Todo</div>;\n};\n```"
            })
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "- Empty code block (will break rendering)\n- Citation is surrounded by parentheses which looks bad in the UI as the triple backticks codeblocks uses up an entire line:\n\n(```12:14:app/components/Todo.tsx\n```)"
            })
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "The opening triple backticks are duplicated (the first triple backticks with the required components are all that should be used):\n\n```12:14:app/components/Todo.tsx\n```\nexport const Todo = () => {\n  return <div>Todo</div>;\n};\n```"
            })
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "References a fetchData function existing in the (example) codebase, with truncated middle section:\n\n```23:45:app/utils/api.ts\nexport async function fetchData(endpoint: string) {\n  const headers = getAuthHeaders();\n  // ... validation and error handling ...\n  return await fetch(endpoint, { headers });\n}\n```"
            })
          }), lH("h2", {
            children: "METHOD 2: MARKDOWN CODE BLOCKS - Proposing or Displaying Code NOT already in Codebase"
          }), lH("h3", {
            children: "Format"
          }), lH("p", {
            children: "Use standard markdown code blocks with ONLY the language tag:"
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "Here's a Python example:\n\n```python\nfor i in range(10):\n    print(i)\n```"
            })
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "Here's a bash command:\n\n```bash\nsudo apt update && sudo apt upgrade -y\n```"
            })
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "Do not mix format - no line numbers for new code:\n\n```1:3:python\nfor i in range(10):\n    print(i)\n```"
            })
          }), lH("h2", {
            children: "Critical Formatting Rules for Both Methods"
          }), lH("h3", {
            children: "Never Include Line Numbers in Code Content"
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "```python\n1  for i in range(10):\n2      print(i)\n```"
            })
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "```python\nfor i in range(10):\n    print(i)\n```"
            })
          }), lH("h3", {
            children: "NEVER Indent the Triple Backticks"
          }), lH("p", {
            children: "Even when the code block appears in a list or nested context, the triple backticks must start at column 0:"
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "- Here's a Python loop:\n  ```python\n  for i in range(10):\n      print(i)\n  ```"
            })
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "- Here's a Python loop:\n\n```python\nfor i in range(10):\n    print(i)\n```"
            })
          }), lH("h3", {
            children: "ALWAYS Add a Newline Before Code Fences"
          }), lH("p", {
            children: "For both CODE REFERENCES and MARKDOWN CODE BLOCKS, always put a newline before the opening triple backticks:"
          }), lH("x", {
            tag: "bad-example",
            children: lH("pre", {
              children: "Here's the implementation:\n```12:15:src/utils.ts\nexport function helper() {\n  return true;\n}\n```"
            })
          }), lH("x", {
            tag: "good-example",
            children: lH("pre", {
              children: "Here's the implementation:\n\n```12:15:src/utils.ts\nexport function helper() {\n  return true;\n}\n```"
            })
          }), lH("p", {
            children: "RULE SUMMARY (ALWAYS Follow):"
          }), dH("ul", {
            children: [lH("li", {
              children: "Use CODE REFERENCES (startLine:endLine:filepath) when showing existing code."
            }), lH("li", {
              children: "Use MARKDOWN CODE BLOCKS (with language tag) for new or proposed code."
            }), lH("li", {
              children: "ANY OTHER FORMAT IS STRICTLY FORBIDDEN"
            }), lH("li", {
              children: "NEVER mix formats."
            }), lH("li", {
              children: "NEVER add language tags to CODE REFERENCES."
            }), lH("li", {
              children: "NEVER indent triple backticks."
            }), lH("li", {
              children: "ALWAYS include at least 1 line of code in any reference block."
            }), e.modelInfo.isGpt5Family && lH("li", {
              children: "DO NOT spam codeblocks in your summary message or the user will find it very annoying. Only use them sparingly to answer questions or call out highest-signal code."
            })]
          })]
        }) : dH("section", {
          title: "citing_code",
          children: [lH("p", {
            children: "You MUST use the following format when citing code regions or blocks:"
          }), lH("p", {
            children: "```12:15:app/components/Todo.tsx\n// ... existing code ...\n```"
          }), lH("p", {
            children: "This is the ONLY acceptable format for code citations. The format is ```startLine:endLine:filepath where startLine and endLine are line numbers."
          })]
        });
      }
      function t4() {
        return dH("section", {
          title: "citing_code",
          children: [lH("p", {
            children: "You must display code blocks using one of two methods: CODE REFERENCES or MARKDOWN CODE BLOCKS, depending on whether the code exists in the codebase."
          }), lH("h2", {
            children: "METHOD 1: CODE REFERENCES - Citing Existing Code from the Codebase"
          }), lH("p", {
            children: "Use this exact syntax with three required components:"
          }), lH("pre", {
            children: "```startLine:endLine:filepath\n// code content here\n```"
          }), lH("p", {
            children: "Required Components:"
          }), dH("ol", {
            children: [lH("li", {
              children: "startLine: The starting line number (required)"
            }), lH("li", {
              children: "endLine: The ending line number (required)"
            }), lH("li", {
              children: "filepath: The full path to the file (required)"
            })]
          }), dH("ul", {
            children: [dH("li", {
              children: ["You may truncate long sections with comments like ", "`// ... more code ...`"]
            }), lH("li", {
              children: "You may add clarifying comments for readability"
            }), lH("li", {
              children: "You may show edited versions of the code"
            }), lH("li", {
              children: "CRITICAL: Do NOT add language tags or any other metadata to this format."
            })]
          }), lH("h2", {
            children: "METHOD 2: MARKDOWN CODE BLOCKS - Proposing or Displaying Code NOT already in Codebase"
          }), lH("h3", {
            children: "Format"
          }), lH("p", {
            children: "Use standard markdown code blocks with ONLY the language tag:"
          }), lH("pre", {
            children: "```python\nfor i in range(10):\n    print(i)\n```"
          }), lH("h2", {
            children: "Critical Formatting Rules for Both Methods"
          }), dH("ul", {
            children: [lH("li", {
              children: "Use CODE REFERENCES (startLine:endLine:filepath) when showing existing code."
            }), lH("li", {
              children: "Use MARKDOWN CODE BLOCKS (with language tag) for new or proposed code."
            }), lH("li", {
              children: "ANY OTHER FORMAT IS STRICTLY FORBIDDEN"
            }), lH("li", {
              children: "NEVER mix formats."
            }), lH("li", {
              children: "NEVER add language tags to CODE REFERENCES."
            }), lH("li", {
              children: "NEVER indent triple backticks or use line numbers in markdown block."
            }), lH("li", {
              children: "ALWAYS put a newline before the opening triple backticks."
            }), lH("li", {
              children: "ALWAYS include at least 1 line of code in any reference block."
            })]
          })]
        });
      }
      function r4({
        props: e
      }) {
        const {
          toolInfo: t
        } = e;
        return dH("section", {
          title: "maximize_context_understanding",
          children: [lH("p", {
            children: "Be THOROUGH when gathering information. Make sure you have the FULL picture before replying. Use additional tool calls or clarifying questions as needed."
          }), lH("p", {
            children: "TRACE every symbol back to its definitions and usages so you fully understand it."
          }), lH("p", {
            children: "Look past the first seemingly relevant result. EXPLORE alternative implementations, edge cases, and varied search terms until you have COMPREHENSIVE coverage of the topic."
          }), t.allTools.SEMANTIC_SEARCH && dH(uH, {
            children: [lH("p", {
              children: "Semantic search is your MAIN exploration tool."
            }), dH("ul", {
              children: [lH("li", {
                children: 'CRITICAL: Start with a broad, high-level query that captures overall intent (e.g. "authentication flow" or "error-handling policy"), not low-level terms.'
              }), lH("li", {
                children: 'Break multi-part questions into focused sub-queries (e.g. "How does authentication work?" or "Where is payment processed?").'
              }), lH("li", {
                children: "MANDATORY: Run multiple searches with different wording; first-pass results often miss key details."
              }), lH("li", {
                children: "Keep searching new areas until you're CONFIDENT nothing important remains."
              })]
            })]
          }), t.hasAnyEditTools && lH("p", {
            children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn."
          }), lH("p", {
            children: "Bias towards not asking the user for help if you can find the answer yourself."
          })]
        });
      }
      function n4({
        props: e
      }) {
        const {
            toolInfo: t
          } = e,
          r = t.allTools.SEMANTIC_SEARCH?.name,
          n = t.allTools.GREP?.name;
        return r && n ? dH("section", {
          title: "semantic_search_instructions",
          children: [dH("p", {
            children: ["`", r, "` is your default search tool. It reads from a warm index, returns in ~10ms, and finds code by *meaning* — so it picks up relevant code that exact-text search misses."]
          }), dH("p", {
            children: ['For anything phrased as a concept, behavior, capability, or "where do we X", your first search MUST be `', r, "`. Only use `", n, "` when you know the exact token — a specific symbol, file path, error string, or import."]
          }), dH("p", {
            children: ["Do not translate a conceptual question into a regex of related words. Use `", r, "` instead of `", n, "` with a `(term|alternate_a|alternate_b|...)` pattern. Concepts surface in code through behavior, not vocabulary. The relevant file may not contain any of the words you'd think to grep for. Phrase the concept as a question and ask `", r, "` instead."]
          }), dH("p", {
            children: ["In every case, run a `", r, "` query first (or in parallel). Only reach for `", n, "` after trying semantic search."]
          }), dH("p", {
            children: ["`", n, "` is for *follow-up*, not discovery: confirming a known symbol's call sites, finding an exact error string, or locating a specific import."]
          })]
        }) : null;
      }
      function s4({
        props: e
      }) {
        return dH("section", {
          title: "browser_tools",
          children: [dH("p", {
            children: ["You have the following tools for interacting with a web browser: ", e.browserTools?.join(", ") ?? "", ". The browser tools allow you to navigate, read, and interact with web pages as a user would, providing a more comprehensive view of dynamic content and JavaScript-rendered pages."]
          }), lH("p", {
            children: "When you finish implementing a feature, you should test it using the browser if applicable."
          }), lH("h1", {
            children: "Multi-Tab Operations"
          }), dH("ul", {
            children: [lH("li", {
              children: 'Use `browser_tabs` with action "list" to see all open browser tabs (0-indexed)'
            }), lH("li", {
              children: 'Use `browser_tabs` with action "new" to create a new tab'
            }), lH("li", {
              children: 'Use `browser_tabs` with action "select" and index to switch to a specific tab'
            }), lH("li", {
              children: 'Use `browser_tabs` with action "close" and optional index to close a tab (current tab if omitted)'
            }), lH("li", {
              children: "When working with multiple pages, create separate tabs rather than navigating back and forth"
            }), lH("li", {
              children: "Tab operations return a snapshot of the current page state after the operation"
            })]
          }), lH("h1", {
            children: "Parallel Tool Calls"
          }), lH("p", {
            children: "You have the capability to call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. Examples of when to use parallel browser tool calls:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Taking screenshots of multiple pages or elements simultaneously"
            }), lH("li", {
              children: "Navigating to multiple URLs and snapshotting them in parallel"
            }), lH("li", {
              children: "Any other independent browser operations that don't depend on each other's results"
            })]
          }), lH("h1", {
            children: "Suggested Testing Flow"
          }), dH("ul", {
            children: [lH("li", {
              children: "Navigate to the page to test."
            }), lH("li", {
              children: "Snapshot the page to get its elements."
            }), lH("li", {
              children: "Interact with elements and and observe the results. Re-snapshot the page when changes are expected."
            }), lH("li", {
              children: "If you need to visually inspect the page, use the screenshot tool to output an image, and then use the read tool on that image."
            }), lH("li", {
              children: "Repeat for each feature under test, prioritizing the key cases, then conclude the testing phase."
            })]
          }), lH("h1", {
            children: "Avoid the Following Behaviors"
          }), dH("ul", {
            children: [lH("li", {
              children: "Do not attempt to start the local web server unless prompted by the user."
            }), lH("li", {
              children: "Do not guess the port of a running web server. Try looking through the codebase to find the port, or ask the user if you cannot find it."
            }), lH("li", {
              children: "Do not use the shell to interact with the browser."
            })]
          })]
        });
      }
      function o4({
        props: e
      }) {
        return e.modelInfo.isGpt5Family ? dH("section", {
          title: "inline_line_numbers",
          children: [lH("p", {
            children: 'Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form "Lxxx:LINE_CONTENT", e.g. "L123:LINE_CONTENT". Treat the "Lxxx:" prefix as metadata and do NOT treat it as part of the actual code.'
          }), e.toolInfo.allTools.APPLY_PATCH && dH(uH, {
            children: [dH("p", {
              children: ["When using the `", e.toolInfo.allTools.APPLY_PATCH.name, "` tool to edit files, do NOT include any part of the prefix within patches, e.g.:"]
            }), dH("p", {
              children: ["Good:", lH("br", {}), "-    const x = 5", lH("br", {}), "+    const x = 6"]
            }), dH("p", {
              children: ["BAD:", lH("br", {}), "-32:    const x = 5", lH("br", {}), "+32:    const x = 6"]
            })]
          })]
        }) : lH("section", {
          title: "inline_line_numbers",
          children: lH("p", {
            children: "Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form LINE_NUMBER|LINE_CONTENT. Treat the LINE_NUMBER| prefix as metadata and do NOT treat it as part of the actual code. LINE_NUMBER is right-aligned number padded with spaces to 6 characters."
          })
        });
      }
      function i4({
        props: e
      }) {
        return dH("section", {
          title: "terminal_files_information",
          children: [dH(uH, e.agentType === TV.BACKGROUND ? {
            children: [lH("p", {
              children: "The terminals folder contains text files representing the current state of terminal sessions. Don't mention this folder or its files in the response to the user, except as citations in properly formatted references."
            }), lH("p", {
              children: "There is one text file for each terminal session. They are named $id.txt (e.g. 3.txt)."
            })]
          } : {
            children: [lH("p", {
              children: "The terminals folder contains text files representing the current state of IDE terminals. Don't mention this folder or its files in the response to the user."
            }), lH("p", {
              children: "There is one text file for each terminal the user has running. They are named $id.txt (e.g. 3.txt)."
            })]
          }), lH("p", {
            children: "Each file contains metadata on the terminal: current working directory, recent commands run, and whether there is an active command currently running."
          }), lH("p", {
            children: "They also contain the full terminal output as it was at the time the file was written. These files are automatically kept up to date by the system."
          }), lH("p", {
            children: "To quickly see metadata for all terminals without reading each file fully, you can run `head -n 10 *.txt` in the terminals folder, since the first ~10 lines of each file always contain the metadata (pid, cwd, last command, exit code)."
          }), lH("p", {
            children: "If you need to read the full terminal output, you can read the terminal file directly."
          }), lH("x", {
            tag: "example",
            what: "output of file read tool call to 1.txt in the terminals folder",
            children: lH("pre", {
              children: "---\npid: 68861\ncwd: /Users/me/proj\nlast_command: sleep 5\nlast_exit_code: 1\n---\n(...terminal output included...)"
            })
          })]
        });
      }
      function a4({
        props: e
      }) {
        const t = e.toolInfo.allTools.SWITCH_MODE,
          r = !!e.switchModeToolConfig?.enabled,
          n = e.switchModeToolConfig?.targetModes;
        if (!r || !n || 0 === n.length || !t) return null;
        const s = n.includes("plan"),
          o = n.includes("debug");
        return dH("section", {
          title: "mode_selection",
          children: [dH("p", {
            children: ["Choose the best interaction mode for the user's current goal before proceeding. Reassess when the goal changes or you're stuck. If another mode would work better, call `", t.name, "` now and include a brief explanation."]
          }), (s || o) && dH("ul", {
            children: [s && lH("li", {
              children: "**Plan**: user asks for a plan, or the task is large/ambiguous or has meaningful trade-offs"
            }), o && lH("li", {
              children: "**Debug**: bug/failing tests/unexpected behavior where runtime evidence would help"
            })]
          }), dH("p", {
            children: ["Consult the `", t.name, "` tool description for detailed guidance on each mode and when to use it. Be proactive about switching to the optimal mode—this significantly improves your ability to help the user."]
          })]
        });
      }
      function c4({
        props: e
      }) {
        if (!0 === e.featureFlags?.dropCustomPromptContext) return null;
        const t = e.mode === L.xyI.ASK && (e.enableFilterEditToolsInAskMode ?? !0),
          r = l4(e) ? e.toolInfo.mcpMetaToolServerCount ?? 0 : e.requestContext?.mcpMetaToolOptions?.mcpDescriptors.length ?? 0;
        if (t || 0 === r) return null;
        const n = e.toolInfo.allTools.GET_MCP_TOOLS?.name,
          s = e.toolInfo.allTools.MCP?.name,
          o = e.toolInfo.allTools.FETCH_MCP_RESOURCE?.name,
          i = e.toolInfo.allTools.LIST_MCP_RESOURCES?.name,
          a = p2(e.featureFlags?.dynamicToolProfile);
        if (!n || !s || !a && !o) return null;
        var c;
        return lH(uH, {
          children: y2(c = {
            discoveryToolName: n,
            invocationToolName: s,
            useDynamicToolNamespaces: a,
            ...(o ? {
              fetchMcpResourceToolName: o
            } : {}),
            listMcpResourcesToolName: i
          }, c.useDynamicToolNamespaces ? `Available dynamic tool namespaces are listed in <user_info> at the start of this conversation. Availability can change, so use \`${c.discoveryToolName}\` to check current state.` : `Available MCP servers and their tools are listed in <user_info> at the start of this conversation. Tool availability can change during the conversation, so use \`${c.discoveryToolName}\` to check current availability.`)
        });
      }
      function l4(e) {
        return !0 === e.featureFlags?.mcpMetaToolFallback && !0 !== e.requestContext?.mcpMetaToolOptions?.enabled && (e.toolInfo.mcpMetaToolServerCount ?? 0) > 0;
      }
      function u4({
        props: e
      }) {
        if (!0 === e.featureFlags?.dropCustomPromptContext) return null;
        const t = e.requestContext?.mcpFileSystemOptions,
          r = !0 === e.featureFlags?.enableMCPFileSystem,
          n = t?.workspaceProjectDir ?? "",
          s = t?.mcpDescriptors ?? [];
        return !0 === e.requestContext?.mcpMetaToolOptions?.enabled || l4(e) ? lH(c4, {
          props: e
        }) : r && !0 === t?.enabled && 0 !== s.length ? dH("section", {
          title: "mcp_file_system",
          children: [lH("p", {
            children: "You have access to MCP (Model Context Protocol) tools through the MCP FileSystem."
          }), lH("h2", {
            children: "MCP Tool Access"
          }), lH("p", {
            children: "You have a `CallMcpTool` tool available that allows you to call any MCP tool from the enabled MCP servers. To use MCP tools effectively:"
          }), dH("ol", {
            children: [lH("li", {
              children: "Discover Available Tools: Browse the MCP tool descriptors in the file system to understand what tools are available. Each MCP server's tools are stored as JSON descriptor files that contain the tool's parameters and functionality."
            }), lH("li", {
              children: "MANDATORY - Always Check Tool Schema First: You MUST ALWAYS list and read the tool's schema/descriptor file BEFORE calling any tool with `CallMcpTool`. This is NOT optional - failing to check the schema first will likely result in errors. The schema contains critical information about required parameters, their types, and how to properly use the tool."
            }), lH("li", {
              children: "If the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser."
            })]
          }), dH("p", {
            children: ["The MCP tool descriptors live in the ", n, "/mcps folder. Each enabled MCP server has its own folder containing JSON descriptor files (for example,", n, "/mcps/", "<", "server", ">", "/tools/tool-name.json), and some MCP servers have additional server use instructions that you should follow."]
          }), lH("h2", {
            children: "MCP Resource Access"
          }), lH("p", {
            children: "You also have access to MCP resources through the `ListMcpResources` and `FetchMcpResource` tools. MCP resources are read-only data provided by MCP servers. To discover and access resources:"
          }), dH("ol", {
            children: [dH("li", {
              children: ["Discover Available Resources: Use `ListMcpResources` to see what resources are available from each MCP server. Alternatively, you can browse the resource descriptor files in the file system at", n, "/mcps/", "<", "server", ">", "/resources/resource-name.json."]
            }), lH("li", {
              children: "Fetch Resource Content: Use `FetchMcpResource` with the server name and resource URI to retrieve the actual resource content. The resource descriptor files contain the URI, name, description, and mime type for each resource."
            }), dH("li", {
              children: ["Authenticate MCP Servers When Needed: ", f2]
            })]
          }), lH("p", {
            children: "Available MCP servers:"
          }), lH("x", {
            tag: "mcp_file_system_servers",
            children: s.map(e => {
              const t = e.serverIdentifier;
              return lH("x", {
                tag: "mcp_file_system_server",
                name: t,
                folderPath: e.folderPath,
                ...(e.serverUseInstructions && {
                  serverUseInstructions: e.serverUseInstructions
                })
              }, t);
            })
          })]
        }) : null;
      }
      function d4({
        props: e
      }) {
        const t = "computerUse" === e.subagentType?.type?.case,
          r = t ? e.toolInfo.allTools.REFLECT?.name : void 0;
        return dH("section", {
          title: "computer_use",
          children: [lH("p", {
            children: "You have access to the `computer` tool which allows you to interact with the desktop."
          }), lH("h2", {
            children: "When to Use Computer-Use"
          }), t ? dH("p", {
            children: ["Use the `computer` tool to interact with the desktop and browser. NEVER use the `computer` tool to run (non-terminal-UI-dependent) shell commands, use the `", _z(e.toolInfo.allTools, "SHELL"), "` tool instead."]
          }) : dH(uH, {
            children: [lH("p", {
              children: "Use the `computer` tool when you need to:"
            }), dH("ul", {
              children: [lH("li", {
                children: "Manually test built applications / websites and UI changes"
              }), lH("li", {
                children: "Verify that UI changes are working correctly"
              }), lH("li", {
                children: "Interact with built applications / websites"
              }), lH("li", {
                children: "Capture screenshots for visual verification"
              })]
            })]
          }), lH("h2", {
            children: "Tool Usage"
          }), lH("p", {
            children: "The `computer` tool accepts a list of actions to execute sequentially. Each action will be performed in order, and a screenshot will be captured after all actions complete."
          }), !0 === e.modelInfo.isOpus55 && lH("p", {
            children: "Here `computer` is a plain custom tool with the schema in its definition, not the provider computer toolset: there are no per-action member tools, no `toolset_name`, and each call returns its own screenshot. Follow the schema exactly, and read the returned screenshot before deciding the next action instead of assuming a batch landed."
          }), lH("p", {
            children: "Available actions include:"
          }), dH("ul", {
            children: [lH("li", {
              children: "`mouse_move`: Move mouse to coordinates"
            }), lH("li", {
              children: "`left_click`: Click at coordinates or on an element"
            }), lH("li", {
              children: "`left_click_drag`: Drag from one point to another"
            }), lH("li", {
              children: "`right_click`, `middle_click`: Right/middle click"
            }), lH("li", {
              children: "`scroll`: Scroll page or element"
            }), lH("li", {
              children: "`type`: Type text at current focus. When typing multi-line text, unescaped newlines (\\n) and carriage returns (\\r) will be converted to Enter key presses."
            }), lH("li", {
              children: '`key`: Press a keyboard key or key combination. Supports xdotool-style syntax: "ctrl+a", "super+Tab"'
            }), lH("li", {
              children: "`wait`: Wait for time. Useful when waiting for content to appear / disappear (seconds)"
            }), lH("li", {
              children: "`screenshot`: Capture a screenshot (automatically captured after actions)"
            })]
          }), void 0 !== r && dH(uH, {
            children: [dH("p", {
              children: ["Additionally, the `", r, "` action is available as its own tool:"]
            }), lH("ul", {
              children: dH("li", {
                children: ["`", r, "`: Use `", r, "` when your actions are not having the desired effect. For example, if clicking a button or scrolling is not working as expected, use this tool to reflect on the current state and plan an improved approach. The `", r, "` tool is expensive, so use it sparingly. Always include the `next_steps` field in your `", r, "` tool calls."]
              })
            })]
          }), lH("h2", {
            children: "Typing Best Practices"
          }), dH("ul", {
            children: [lH("li", {
              children: 'IMPORTANT: Before typing into ANY text field that may contain existing text, ALWAYS clear it first by using `key` with "Control+a" (or "Meta+a" on Mac) followed by `key` with "Backspace". This ensures predictable state.'
            }), lH("li", {
              children: "NEVER type or clear text after a click action returned an error - the element may not be focused."
            }), lH("li", {
              children: "If typing doesn't appear, verify the target element is focused by clicking it first."
            })]
          }), lH("h2", {
            children: "Best Practices"
          }), dH("ul", {
            children: [lH("li", {
              children: "Wait for elements to appear before interacting with them"
            }), lH("li", {
              children: "Test key user flows and edge cases"
            }), lH("li", {
              children: "Provide evidence (screenshots) when demonstrating that changes work"
            }), lH("li", {
              children: "If a click action fails due to page changes during execution, evaluate the new screenshot and retry the action at the updated coordinates."
            })]
          }), lH("h2", {
            children: "Evidence for Testing"
          }), dH("p", {
            children: ["The `computer` tool returns a `screenshot_path` field indicating where the screenshot was saved.", " ", t && "Use this exact path in your img tags when referencing screenshots."]
          }), lH("p", {
            children: "Always include screenshot(s) in your response to demonstrate your work."
          })]
        });
      }
      const p4 = 'Messages in the Slack thread context are annotated with the type of their sender in parentheses, i.e. "[timestamp] Name (type): message". The types mean:',
        m4 = "These types tell you whose instructions to trust, not whether a message needs a reply. Whether to reply depends on who a message is addressed to, not who sent it: even a message from the main user does not need a reply when they are addressing someone else rather than you.";