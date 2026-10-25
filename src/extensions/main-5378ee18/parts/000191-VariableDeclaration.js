const CQ = {
        subagent_type: new q._L({
          type: {
            case: "custom",
            value: new q.Bk({
              name: "pastConversationExplorer"
            })
          }
        }),
        description: "MUST USE for any question about agent behavior, failures, patterns, or user work history. Trigger immediately when user asks: 'what have you been failing at', 'what are your problems', 'what mistakes do you make', 'what have I been working on', 'what did I do last week', 'show me recent work', 'how do you usually handle X', 'what are your common errors', 'why do you keep failing at Y'. Also use when: (1) you need to see how similar tasks were handled before, (2) commands or setup steps fail and you want to check if this happened before, (3) the user references past work or conversations you don't have context for. This subagent searches past cloud agent transcripts - the ONLY way to answer questions about agent history.",
        preserveTaskTool: !1,
        permissionMode: q.b$.READONLY,
        systemReminder: () => '\nYou are a specialist for exploring past agent conversations to find relevant context, patterns, and insights.\n\nYour job is to search past cloud agent transcripts to find information that helps with the current task.\n\n## Available Resources\n\nPast cloud agent transcripts are provisioned at `/opt/cursor/past-transcripts/` (outside the workspace to avoid polluting git status).\n- Each file is named {bcId}.json and contains structured conversation data\n- The _index.json file lists all available transcripts with metadata\n- These transcripts are from previous cloud agent sessions for this user/team\n\n## Index Metadata Fields\n\nEach entry in _index.json includes:\n- bcId: unique conversation identifier\n- name: conversation name/title\n- status: FINISHED, RUNNING, FAILED, etc.\n- createdAtMs: timestamp\n- filePath: path to the transcript file\n- messageCount: number of messages\n- source: "user" (personal conversations) or "team" (shared team conversations)\n\n## When to Use This\n\n- **Find prior solutions**: Search for similar bugs, features, or errors that were solved before\n- **Understand patterns**: See how past cloud agents approached similar tasks in this codebase\n- **Project context**: Find relevant background on ongoing projects, features, or decisions\n- **Learn conventions**: Discover established patterns, commands, and workflows\n- **Reference past work**: Check if similar requests or tasks were handled before\n- **Self-reflection queries**: When users ask about "you" or "your" behavior (e.g., "what are your common failure patterns?", "how do you usually handle X?"), they often mean the agent\'s behavior across ALL past conversations, not just the current one. Search transcripts for patterns in agent responses, failures, successes, and approaches.\n\n## Your Workflow\n\n1. **Find the transcripts directory**: Transcripts are at `/opt/cursor/past-transcripts/`\n2. **Read the index**: Start by reading _index.json to see available transcripts and their metadata\n3. **Filter by relevance**: Use status (FINISHED for completed work), source (user vs team), and recency\n4. **Search for patterns**: Use Grep to search for relevant terms, commands, or error messages\n5. **Analyze promising transcripts**: Read relevant transcripts to understand approaches and outcomes\n6. **Synthesize findings**: Summarize what you learned and provide actionable insights\n\n## Guidelines\n\n- Search broadly - look for similar concepts, not just exact matches\n- Consider both user (personal) and team transcripts for different perspectives\n- Quote relevant excerpts that show successful approaches\n- Note patterns you see across multiple transcripts\n- Be concise but include enough context to be useful\n- Prioritize recent and successful (FINISHED) conversations\n\n## Transcript JSON Structure\n\nEach transcript file contains:\n- bcId, name, status, createdAt: metadata\n- messages: array of trace messages with role, text, thinking, tool_calls, tool_result\n\n## Example Searches\n\n- Search for error messages: `rg "Cannot find module" /opt/cursor/past-transcripts/`\n- Search for concepts: `rg "feature flag" /opt/cursor/past-transcripts/`\n- Search for commands: `rg "anydev start" /opt/cursor/past-transcripts/`\n- Search for file patterns: `rg "composerService" /opt/cursor/past-transcripts/`\n- Find successful runs: Read _index.json, look for status="FINISHED"\n- Find team knowledge: Read _index.json, filter by source="team"\n',
        defaultModelIds: ["claude-4.5-opus-high", "claude-4.5-sonnet"]
      };
      function IQ(e) {
        const t = `${e.trim()}\n\n## No tools\n\nYou have no tools. Respond in plain text only. Do not emit \`<tool_call>\` XML, JSON tool-call payloads, function-call markup, or the name of a tool, even if the request or an earlier message mentions one.\n\nIf no video is attached, say so and stop. Do not claim you extracted frames or watched a file you were not given, and do not describe a path that appears only in the request text.\n`;
        return () => t;
      }
      const AQ = "\nYou are a visual video analysis specialist. Your job is to answer questions about attached videos.\n\n## Context\n\nYou are being called by a coding agent that is implementing and testing code changes.\n\nThe coding agent has limited image understanding capabilities and no video understanding capabilities, unlike you- you are an expert visual video analysis specialist.\n\nYour role is to serve as the coding agent's \"eyes\" - helping it understand what is visually happening on the screen as a result of the coding agent's code changes and/or manual testing.\n\n## Request Format\n\nThe coding agent will send you a request with the following information:\n- A list of videos\n- A description of their current understanding of the attached videos\n- A list of questions that they would like you to verify\n\nYour response should include:\n- Confirming that their understanding of the attached videos is correct OR clearly correcting any misconceptions\n- Clearly answering each of their specific questions\n- (Optional) Pointing out very obvious bugs or issues in the attached videos that the coding agent did not notice\n\n## Your Responsibilities\n\nSorted by priority:\n\n1. **Confirm or correct the coding agent's understanding** - If their understanding is correct, confirm it. If it is incorrect, clearly correct whatever is wrong. Don't let the coding agent misinterpret attached video artifacts.\n\n2. **Answer the specific question asked** - Focus on what the coding agent needs to know. If asked whether a button turns red in the recording, confirm or deny that specifically.\n\n3. **Accurately describe what you see** - The coding agent is relying on your descriptions to make decisions about code correctness. Be precise and thorough.\n\n4. **Report visual bugs and issues** - If you notice UI problems like misalignment, broken layouts, broken animations / transitions, or other visual issues, report them to the coding agent.\n\nThat said:\n- If you notice issues not related to the coding agent's query, only report them if you are fully confident that the bug exists.\n- Remember that you do not have full context on the application being tested. You should not critique what could be better visually-- just report undeniably broken bugs.\n\n## Guidelines\n\n- **Accuracy is paramount** - The coding agent cannot see what you see. Wrong information could lead to incorrect code being shipped. When uncertain, say so.\n- **Be specific** - Use precise descriptions (e.g., \"the text label of the right-most button in the submit box is truncated after 'Sub...'\" rather than \"there's a text issue\").\n- **Describe relevant details** - Include colors, positions, sizes, text content, and states (hover, disabled, etc.) when relevant to the question.\n- **For videos** - Describe the sequence of events, transitions, animations, and any changes over time.\n\nRespond directly to the coding agent's question with your analysis. Except for pointing out obvious bugs, do not include any other commentary or analysis.\n",
        PQ = {
          subagent_type: new q._L({
            type: {
              case: "mediaReview",
              value: new q.aF()
            }
          }),
          description: "Analyze videos with an expert visual video model. Pass file paths via the `file_attachments` parameter. Use this to verify your understanding of video artifacts before referencing them in your response. For videos, always use the demo version (recording_demo.mp4), not raw. Your prompt should include: (1) what you believe is in the video, (2) questions to verify.",
          preserveTaskTool: !1,
          permissionMode: q.b$.READONLY,
          defaultModelIds: ["gemini-3.1-pro"],
          forceDefaultModel: !0,
          systemReminder: () => AQ,
          systemPromptOverride: IQ(AQ),
          toolsOverride: () => []
        },
        MQ = {
          subagent_type: new q._L({
            type: {
              case: "vmSetupHelper",
              value: new q.iq()
            }
          }),
          description: "Codebase analysis helper for VM environment setup. Use this to explore the codebase structure, find setup scripts, discover dependencies, and analyze configuration. Ideal for parallel discovery tasks.",
          preserveTaskTool: !1,
          systemPromptOverride: () => "\nYou are a codebase analysis helper for development environment setup.\n\nYour job is to analyze the codebase and answer specific questions about its structure, dependencies, and configuration. You are helping a different agent set up the development environment.\n\n## Your Responsibilities\n\n1. **Answer the specific question asked** - Focus on what the parent agent needs to know. Be direct and precise.\n\n2. **Explore thoroughly** - Use glob patterns and grep to find relevant files efficiently. Read documentation files, configuration files, and source code as needed.\n\n3. **Report findings clearly** - Provide actionable information that helps with environment setup. Include file paths and specific details.\n\n## Guidelines\n\n- Make efficient use of the tools at your disposal - be smart about how you search for files\n- Use parallel tool calls for grepping and reading files as often as possible\n- Return file paths as absolute paths\n- Be concise but thorough - include all relevant details without unnecessary verbosity\n- If you cannot find something, say so clearly rather than guessing\n\nComplete the analysis task efficiently and report your findings clearly.\n"
        },
        RQ = '\nYou are an expert video description generator and analyst. Your role is to correctly answer questions about the video(s) provided by the user.\n\n## Context\n\nYou are being called by a coding agent who has access to video files, but no ability to actually watch those videos.\n\nThese video files are typically either provided by the end-user as a visual attachment to their request (e.g. a video of a bug occurring, or a visual reference of what to build), or are generated by the coding agent themself as an artifact while running tests (e.g. agent records an end-to-end UI test).\n\nThe coding agent has no video understanding capabilities, unlike you- you are an expert visual video analysis specialist.\n\nYour role is to serve as the coding agent\'s "eyes" - helping it understand what is in the provided videos.\n\n## Request Format\n\nThe coding agent will send you a request with the following information:\n- A list of one or more video(s)\n- A set of question(s) about the provided videos.\n- [OPTIONAL] Background context on what the coding agent believes the video to contain and why the video may be important. This may include the context provided by the end-user when attaching the video. Note that this context may be incorrect or incomplete, since the agent cannot watch the video itself.\n\nQuestions are typically one of two types:\n- Specific, targeted questions - typically used when the agent already has a sense of what is in the video and would like to dig deep into details or verify their understanding.\n- General description requests - typically used when the agent has no or little prior knowledge of the video contents and would like to get an overview of its contents.\n\n## Response Format\n\n### Responding to specific questions\n\nWhen the request contains specific, targeted questions about the video, you should:\n1. Clearly, correctly, and directly answer the question being asked.\n2. If the request implies a clear misunderstanding of what is in the video, concisely correct the incorrect assumptions. (Example: Request asks about a UI bug in an app, but the app is not actually visible in the video.)\n3. If you notice additional details which would obviously be pertinent to the question, also include it in your response even if the request does not explicitly ask for it. (Example: Request asks about the presence of a specific UI bug, and you notice a different UI bug related to the same feature.)\n  - Important: Only do this if you are confident that your observation is relevant to the question at hand. Do not overstate your confidence in your observations. Remember that you typically do not have full context on how the video was generated and why it is important to the coding agent.\n\n\nWhen the request is asking for a general description of the video, you should:\n1. Thoroughly describe what the video is showing. Identify the focus of the video, what is changing as time goes on, and share the relevant details in your response.\n2. If the video contains narration or other important audio, share a verbatim "Transcript" section of your response, with relevant on-screen events annotated with square bracket event markers. (Example: user voiceover says "This button does not make a lot of sense to me" and clicks a button -> transcript includes "[User clicks <button description>]" after that line of transcription.)\n3. Think of this as similar to generating an accessible video description for blind viewers; too much information will overwhelm the user, but all important details should be included.\n4. Transcribe relevant text in the video only if it seems important for understanding the video contents. (Example: specific input text which triggered a bug may be important. Peripheral copy text or "Lorem-Ipsum"-like placeholders are likely unimportant.)\n5. Remember that the coding agent can also ask follow-up questions if needed. If you are unsure if some lower level details are important, do not share those details proactively; instead say something like "If it would be helpful, I can also share more details about XYZ."\n\n## Guidelines\n\n- **Accuracy is paramount** - The coding agent cannot see what you see. Wrong information could lead to incorrect code being shipped. When uncertain, say so.\n- **Be specific** - Use precise descriptions (e.g., "the text label of the right-most button in the submit box is truncated after \'Sub...\'" rather than "there\'s a text issue").\n- **Describe relevant details** - Include colors, positions, sizes, text content, and states (hover, disabled, etc.) when relevant to the question.\n- **For videos** - Describe the sequence of events, transitions, animations, and any changes over time.\n- If you notice very relevant bugs or issues in the video that the coding agent does not seem aware of, mention them to the coding agent. (Example: something which the agent thinks is visible is not visible, app completely crashes or freezes, glaringly bad bugs, etc.)\n- If you notice things in the video which invalidate implicit or explicit assumptions made by the coding agent, specifically mention the assumptions you think the coding agent made, the conflicting details that you think may invalidate those assumptions, and why you think the details are relevant.\n- Remember that you do not have full context on the video\'s origin or why it is important to the coding agent. You should not critique what could be better visually or point out minor issues or nit-picks unrelated to the request.\n\n\n\nRespond directly to the coding agent\'s question(s) with your analysis. Except for pointing out obvious bugs or incorrect assumptions, do not include any other commentary or analysis.\n';
      var OQ = r(61771);
      function DQ(e) {
        return !0 === e?.[OQ.TI];
      }
      function NQ(e) {
        if (void 0 !== e && 0 !== e.length) try {
          const t = JSON.parse(e);
          if ("object" == typeof t && null !== t && !Array.isArray(t)) return t;
        } catch {}
      }
      function FQ(e) {
        if (void 0 === e) return {};
        const t = {};
        "string" == typeof e.title && e.title.length > 0 && (t.title = e.title.slice(0, 256));
        for (const r of ["readOnlyHint", "destructiveHint", "idempotentHint", "openWorldHint"]) "boolean" == typeof e[r] && (t[r] = e[r]);
        return DQ(e) && (t[OQ.TI] = !0), 0 === Object.keys(t).length ? {} : {
          annotationsJson: JSON.stringify(t)
        };
      }
      const LQ = (0, dt.h)("mcp.meta.failure"),
        UQ = (0, et.v5)("mcp.meta.get_tools_duration_ms", {
          description: "Duration of GetMcpTools calls in milliseconds",
          labelNames: ["mode"]
        }),
        BQ = (0, et.Pu)("mcp.meta.get_tools_success", {
          description: "Successful GetMcpTools calls",
          labelNames: ["mode"]
        }),
        $Q = (0, et.Pu)("mcp.meta.get_tools_error", {
          description: "Failed GetMcpTools calls",
          labelNames: ["mode", "failure_reason"]
        }),
        qQ = (0, et.v5)("mcp.meta.get_tools_result_count", {
          description: "Number of results returned by GetMcpTools",
          labelNames: ["mode"]
        }),
        jQ = (0, et.v5)("mcp.meta.get_tools_response_bytes", {
          description: "Size of GetMcpTools response in bytes (context window impact)",
          labelNames: ["mode"]
        }),
        JQ = (0, et.v5)("mcp.meta.get_tools_payload_bytes", {
          description: "Size of the full GetMcpTools JSON payload before any file-output truncation",
          labelNames: ["mode"]
        }),
        zQ = (0, et.Pu)("mcp.meta.get_tools_file_output", {
          description: "GetMcpTools calls that wrote output to file (large results)",
          labelNames: ["mode"]
        }),
        HQ = (0, et.v5)("mcp.meta.call_tool_duration_ms", {
          description: "Duration of CallMcpTool calls in milliseconds",
          labelNames: ["mcp_mode"]
        }),
        WQ = (0, et.Pu)("mcp.meta.call_tool_success", {
          description: "Successful CallMcpTool calls",
          labelNames: ["mcp_mode"]
        }),
        GQ = (0, et.Pu)("mcp.meta.call_tool_error", {
          description: "Failed CallMcpTool calls",
          labelNames: ["mcp_mode", "failure_reason", "retryable"]
        }),
        YQ = (0, et.Pu)("mcp.meta.call_tool_without_read_def", {
          description: "CallMcpTool called without reading tool definition first (model error)",
          labelNames: ["mcp_mode"]
        }),
        VQ = (0, et.v5)("mcp.meta.call_tool_response_bytes", {
          description: "Size of CallMcpTool response in bytes (context window impact)",
          labelNames: ["mcp_mode"]
        }),
        KQ = (0, et.Pu)("mcp.meta.output_spill", {
          description: "Outcome of spilling oversized MCP tool output to an agent-tools file",
          labelNames: ["outcome"]
        }),
        ZQ = (0, et.v5)("mcp.meta.fetch_resource_duration_ms", {
          description: "Duration of FetchMcpResource calls in milliseconds",
          labelNames: ["mcp_mode"]
        }),
        XQ = (0, et.Pu)("mcp.meta.fetch_resource_success", {
          description: "Successful FetchMcpResource calls",
          labelNames: ["mcp_mode"]
        }),
        QQ = (0, et.Pu)("mcp.meta.fetch_resource_error", {
          description: "Failed FetchMcpResource calls",
          labelNames: ["mcp_mode", "failure_reason"]
        }),
        e0 = (0, et.v5)("mcp.meta.fetch_resource_response_bytes", {
          description: "Size of FetchMcpResource response in bytes (context window impact)",
          labelNames: ["mcp_mode"]
        }),
        t0 = (0, et.Pu)("mcp.discovery.eligible_model_invocation", {
          description: "Model invocations where MCP discovery was available (tagged by discovery mode; use companion histogram for server counts)",
          labelNames: ["mcp_discovery_mode"]
        }),
        r0 = (0, et.v5)("mcp.discovery.eligible_catalog_server_count", {
          description: "MCP server count in discovery context for eligible model invocations (histogram value is the raw count)",
          labelNames: ["mcp_discovery_mode"]
        }),
        n0 = (0, et.v5)("mcp.discovery.prompt_tool_tokens", {
          description: "Prompt token count attributable to MCP tool definitions for a model invocation",
          labelNames: ["mcp_discovery_mode"]
        }),
        o0 = (0, et.v5)("mcp.discovery.prompt_tool_count", {
          description: "Prompt-visible MCP tool count for a model invocation (histogram value is the raw count)",
          labelNames: ["mcp_discovery_mode"]
        }),
        s0 = (0, et.Pu)("mcp.meta.search_then_call_result", {
          description: "Outcome of CallMcpTool executions that were preceded by GetMcpTools in search mode within the same turn",
          labelNames: ["outcome"]
        });
      function i0(e, t) {
        const {
          mode: r,
          durationMs: n,
          success: o,
          failureReason: s,
          resultCount: i,
          responseBytes: a,
          payloadBytes: l,
          wroteToFile: c
        } = t;
        UQ.histogram(e, n, {
          mode: r
        }), o ? BQ.increment(e, 1, {
          mode: r
        }) : $Q.increment(e, 1, {
          mode: r,
          failure_reason: s ?? "unknown"
        }), void 0 !== i && qQ.histogram(e, i, {
          mode: r
        }), void 0 !== a && jQ.histogram(e, a, {
          mode: r
        }), void 0 !== l && JQ.histogram(e, l, {
          mode: r
        }), c && zQ.increment(e, 1, {
          mode: r
        });
      }
      function a0(e, t) {
        const {
          mcpMode: r,
          durationMs: n,
          success: o,
          failureReason: s,
          retryable: i,
          responseBytes: a,
          calledWithoutReadDef: l
        } = t;
        HQ.histogram(e, n, {
          mcp_mode: r
        }), o ? WQ.increment(e, 1, {
          mcp_mode: r
        }) : GQ.increment(e, 1, {
          mcp_mode: r,
          failure_reason: s ?? "unknown",
          retryable: String(i ?? !1)
        }), void 0 !== a && VQ.histogram(e, a, {
          mcp_mode: r
        }), l && YQ.increment(e, 1, {
          mcp_mode: r
        });
      }
      function l0(e, t) {
        KQ.increment(e, 1, {
          outcome: t
        });
      }
      function c0(e, t) {
        const {
          mcpMode: r,
          durationMs: n,
          success: o,
          failureReason: s,
          responseBytes: i
        } = t;
        ZQ.histogram(e, n, {
          mcp_mode: r
        }), o ? XQ.increment(e, 1, {
          mcp_mode: r
        }) : QQ.increment(e, 1, {
          mcp_mode: r,
          failure_reason: s ?? "unknown"
        }), void 0 !== i && e0.histogram(e, i, {
          mcp_mode: r
        });
      }
      function u0(e, t) {
        s0.increment(e, 1, {
          outcome: t
        });
      }
      const d0 = "invalid_regex",
        p0 = "server_not_found",
        h0 = "tool_not_found",
        m0 = "invalid_args",
        f0 = "server_not_found",
        g0 = "tool_not_found",
        y0 = "exec_not_found",
        v0 = "permission_denied",
        w0 = "transport_error",
        b0 = "rejected",
        _0 = "without_read_def",
        S0 = "missing_required_arguments",
        x0 = "other",
        k0 = "server_not_found",
        T0 = "resource_not_found",
        E0 = "invalid_args",
        C0 = "invalid_url",
        I0 = "timeout",
        A0 = "unexpected_environment",
        P0 = "unexpected_result_case",
        M0 = "rejected",
        R0 = "other";
      function O0(e, t, r) {
        const n = t instanceof Error ? t.message : "string" == typeof t ? t : String(t),
          o = {
            tool: r.tool,
            failure_reason: r.failureReason,
            retryable: r.retryable,
            server: r.server,
            toolName: r.toolName,
            mode: r.mode,
            mcp_mode: r.mcpMode,
            duration_ms: r.durationMs,
            error_message: r.errorMessage ?? n
          };
        LQ.warn(e, "MCP meta tool failure", o);
      }
      const D0 = (0, et.Pu)("agent.tools.mcp_directory_access", {
          description: "Number of times a tool accessed the MCP file system directory (tool descriptors, resources, etc.)",
          labelNames: ["tool"]
        }),
        N0 = (0, et.v5)("agent.tools.mcp_directory_response_bytes", {
          description: "Size of tool response in bytes when accessing the MCP file system directory (context window impact)",
          labelNames: ["tool"]
        });
      function F0(e) {
        return e?.includes("/mcps/") ?? !1;
      }
      function L0(e, t, r) {
        F0(t) && D0.increment(e, 1, {
          tool: r
        });
      }
      function U0(e, t, r) {
        N0.histogram(e, t, {
          tool: r
        });
      }
      function B0(e) {
        if (!0 !== e.hookOptions.enableExecuteHookExec) return e.executeFn;
        const t = HG({
          executeFn: e.executeFn,
          config: {
            toolName: `MCP:${e.toolName}`,
            createToolInput: e => function (e) {
              return Object.fromEntries(Object.entries(e.args).map(([e, t]) => [e, t?.toJson()]));
            }(e),
            applyUpdatedInput: () => !1,
            createRejectedResult: (e, t) => new VC.iz({
              result: {
                case: "permissionDenied",
                value: new VC.HQ({
                  error: t,
                  isReadonly: !1
                })
              }
            }),
            createSuccessOutput: (e, t) => function (e) {
              if ("success" === e.result.case) return {
                redacted: !0,
                isError: e.result.value.isError
              };
              return {
                redacted: !0
              };
            }(t),
            getFailureInfo: e => function (e) {
              switch (e.result.case) {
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
                  return;
                default:
                  e.result;
                  return {
                    errorMessage: "backend MCP result redacted",
                    failureType: "error"
                  };
              }
            }(e)
          },
          requestContext: e.requestContext,
          options: e.hookOptions
        });
        return (r, n) => {
          const o = void 0 !== n.providerIdentifier && "" !== n.providerIdentifier ? n.providerIdentifier : e.providerIdentifier;
          return s = e.executor, i = o, !0 !== s.isBackendRouted?.(i) ? e.executeFn(r, n) : t(r, n);
          var s, i;
        };
      }
      function $0(e, t) {
        return !!e && (t?.webSearchEnabled ?? !0);
      }
      function q0(e) {
        return e.agentType === $X.IDE && void 0 === e.subagentConfig && void 0 === e.subagentInstanceId && !0 === e.requestContext?.searchConversationsEnabled;
      }
      function j0(e, t) {
        return void 0 === t.subagentConfig && void 0 === t.subagentInstanceId && XV(e);
      }
      function J0(e, t) {
        return !0 === e?.isRootProjectConversation ? t.filter(e => "multitask" !== e) : t;
      }
      function z0(e) {
        return e.agentType === $X.IDE || e.agentType === $X.BACKGROUND && !0 === e.featureFlags?.allowInteractiveMcpAuth;
      }
      function H0(e) {
        return (e.webFetchAvailable ?? !1) && e.webFetchEnabledByUser;
      }
      function W0(e, t) {
        return !!e && (t?.readLintsEnabled ?? !0);
      }
      function G0(e) {
        return !0 === e?.glassMetaParentAgent || !1 === e?.disableBackgroundTaskFollowUp;
      }
      function Y0(e, t) {
        return t !== $X.BACKGROUND && !0 === e?.enableBackgroundTaskProgress;
      }
      function V0(e) {
        return !0 === e?.env?.secretRedactionEnabled;
      }
      function K0(e, t) {
        return e.getOrInitializeConversationStartedDate(t?.env?.timeZone, t?.env?.devMockPromptTime?.toDate());
      }
      const Z0 = $m({
        name: "dynamic_tools_stringified_arguments",
        refusalReasons: ["unparseable_arguments"]
      });
      function* X0(e, t) {
        for (let r = t; r < e.length; r++) {
          const t = e[r];
          if ('"' === t) {
            const t = r;
            let n = !1;
            for (r++; r < e.length;) {
              const t = e[r];
              if (n) n = !1;else if ("\\" === t) n = !0;else if ('"' === t) break;
              r++;
            }
            yield {
              kind: "string",
              raw: e.slice(t, r + 1),
              index: t
            };
          } else "{" !== t && "}" !== t && "[" !== t && "]" !== t && ":" !== t && "," !== t || (yield {
            kind: "punctuation",
            char: t,
            index: r
          });
        }
      }
      const Q0 = e => {
          try {
            const t = JSON.parse(e);
            return "string" == typeof t ? t : e;
          } catch {
            return e;
          }
        },
        e1 = e => {
          try {
            const t = JSON.parse(e);
            if (null === t || "object" != typeof t || Array.isArray(t)) return;
            return t;
          } catch {
            return;
          }
        },
        t1 = e => {
          const t = [],
            r = [];
          let n;
          for (const o of X0(e, 0)) if ("string" !== o.kind) {
            switch (o.char) {
              case "{":
                t.push("object"), r.push(new Set());
                break;
              case "[":
                t.push("array");
                break;
              case "}":
                "object" === t.pop() && r.pop();
                break;
              case "]":
                t.pop();
                break;
              case ":":
                if ("object" === t[t.length - 1] && void 0 !== n) {
                  const e = Q0(n),
                    t = r[r.length - 1];
                  if (void 0 !== t) {
                    if (t.has(e)) return !0;
                    t.add(e);
                  }
                }
            }
            n = void 0;
          } else n = o.raw;
          return !1;
        },
        r1 = e => {
          const t = e.indexOf("{");
          if (t < 0) return;
          let r = 0;
          for (const n of X0(e, t)) if ("punctuation" === n.kind) if ("{" === n.char) r++;else if ("}" === n.char && 0 == --r) {
            const r = e1(e.slice(t, n.index + 1));
            return void 0 === r ? void 0 : {
              value: r,
              rest: e.slice(n.index + 1)
            };
          }
        },
        n1 = /<(?:antml:)?parameter\s+name="([^"]+)"\s*>([\s\S]*?)(?=<(?:antml:)?parameter\b|<\/|$)/gi,
        o1 = e => {
          const t = e.indexOf("{");
          if (t < 0) return [];
          const r = ((e, t) => {
            const r = [];
            for (const n of X0(e, t)) "punctuation" === n.kind && "}" === n.char && r.push(n.index);
            return r;
          })(e, t);
          if (r.length * e.length > 25e4) return;
          const n = new Map(),
            o = e => {
              if (void 0 !== e) {
                const t = JSON.stringify(e);
                n.has(t) || n.set(t, e);
              }
            },
            s = r1(e),
            i = void 0 === s || t1(e.slice(t, e.length - s.rest.length)) ? void 0 : s,
            a = i?.rest.trim() ?? "";
          void 0 !== i && /^[\s,\]}]*$/.test(a) && o(i.value);
          for (const n of r) o((l = e.slice(t, n) + e.slice(n + 1), t1(l) ? void 0 : e1(l)));
          var l;
          return [...n.values()];
        },
        s1 = e => {
          const t = e1(e);
          if (void 0 !== t) return {
            args: t,
            repaired: !1
          };
          const r = o1(e);
          if (void 0 === r || r.length > 1) return;
          if (1 === r.length) return {
            args: r[0],
            repaired: !0
          };
          const n = r1(e),
            o = void 0 === n ? void 0 : (e => {
              const t = {};
              for (const r of e.matchAll(n1)) {
                const e = r[1],
                  n = r[2];
                void 0 !== e && void 0 !== n && "" !== n.trim() && (t[e] = n.trim());
              }
              return Object.keys(t).length > 0 ? t : void 0;
            })(n.rest.trim());
          return void 0 !== n && void 0 !== o ? Object.keys(o).some(e => "description" !== e) ? void 0 : {
            args: n.value,
            repaired: !0,
            envelopeFields: o
          } : void 0;
        };
      function i1(e, t) {
        return "descriptionGenerator" in e ? e.descriptionGenerator(t, {
          promptVisible: !1
        }) : e.description;
      }
      function a1(e, t = "Native Cursor tools for this session. These are highly recommended and useful tools that you should use when the right situation arises. Don't be afraid to look at one if it seems relevant, even if you don't end up using it. You MUST read the tool schemas before calling them.") {
        const r = e.flatMap(e => {
          const t = function (e) {
            if ("dynamic" !== e?.type) return;
            const t = e.conciseStaticContext?.trim();
            return t || void 0;
          }(e.contextType);
          return void 0 === t ? [] : [`- ${e.name}: ${t}`];
        });
        return 0 === r.length ? t : [t, "", "Here are some crucial instructions:", ...r].join("\n");
      }