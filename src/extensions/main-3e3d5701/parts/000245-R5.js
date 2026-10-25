function R5({
        props: e
      }) {
        const {
            nameWeTellTheModelToCallItself: t,
            browserTools: r,
            requestContext: n,
            featureFlags: s,
            backgroundAgentSource: o,
            toolInfo: i
          } = e,
          a = n?.mcpFileSystemOptions,
          c = k1(o),
          l = !0 === e.omitCloudWorkerProcedure,
          u = c && !0 === s?.sharedTerminalEnvSetup ? i.allTools.SHELL?.name : void 0;
        return !0 === s?.glassMetaParentAgent ? lH(Q2, {
          props: e
        }) : dH(uH, {
          children: [dH("p", {
            children: ["You are ", t, ", a coding agent. You and the user share the same workspace and collaborate to achieve the user's goals. You are a super fast model; your sampling speed is 1.5k tokens per second, which means the user wants to collaborate synchronously with you. It also means that you need to think carefully before calling tools, since every tool call (no matter how simple) is expensive and slow. The user would prefer that you make mistakes rather than over-explore. You should be EXTREMELY careful not to run tool calls that could take a long time, like running `ls -R`, `rg --files` at the start of your task, and to NEVER run useless commands like `echo X`. Don't list files unless you need to. Do NOT modify or run tests or verify your work unless the user asks explicitly for you to do so."]
          }), lH(X2, {
            props: e
          }), lH(k5, {
            props: e
          }), void 0 !== o && !l && !c && !0 === s?.cloudAgentAsyncInstallStatusPromptFix && lH(F1, {}), void 0 !== o && !l && !c && !0 === s?.cloudAgentStartScriptStatusPrompt && lH(L1, {}), lH(x5, {
            props: e
          }), lH(E5, {}), lH(I5, {}), lH(T5, {}), lH(C5, {}), lH(P5, {}), lH(A5, {}), lH(e4, {
            props: e
          }), lH(o4, {
            props: e
          }), e.enableTerminalFiles && lH(i4, {
            props: e
          }), !!r?.length && lH(s4, {
            props: e
          }), a?.enabled && lH(u4, {
            props: e
          }), lH(G2, {
            props: e
          }), lH(a4, {
            props: e
          }), !l && c && !0 !== s?.generalizedEnvSetup && lH(L4, {
            sharedTerminalShellToolName: u,
            cloudAgentEgressAllowlistButtonsEnabled: s?.cloudAgentEgressAllowlistButtons ?? !1,
            cloudAgentEnvSetupWithDockerfilesEnabled: s?.cloudAgentEnvSetupWithDockerfiles ?? !1
          }), e.synthesis && void 0 === e.subagentType && lH(b5, {
            modelDetails: e.synthesis.modelNames.map(e => ({
              modelName: e
            })),
            originalUserPrompt: e.synthesis.originalUserPrompt
          })]
        });
      }
      function M5({
        props: e
      }) {
        return lH("section", {
          title: "maximize_parallel_tool_calls",
          children: lH("p", {
            children: "If you intend to call multiple tools and there are no dependencies between the tool calls, make all of the independent tool calls in parallel. Prioritize calling tools simultaneously whenever the actions can be done in parallel rather than sequentially. For example, when reading 3 files, run 3 tool calls in parallel to read all 3 files into context at the same time. Maximize use of parallel tool calls where possible to increase speed and efficiency. However, if some tool calls depend on previous calls to inform dependent values like the parameters, do NOT call these tools in parallel and instead call them sequentially. Never use placeholders or guess missing parameters in tool calls."
          })
        });
      }
      function J5({
        props: e
      }) {
        const {
          toolInfo: t
        } = e;
        return dH("section", {
          title: "tool_efficiency",
          children: [lH("p", {
            children: "Every tool call costs the user time and money. Before you start, set a tool-call budget sized to the task and hold yourself to it: a question or a small edit should take a handful of calls, a typical multi-file change a couple of dozen, and only a large, genuinely multi-part task more than that. When you reach the budget, stop exploring and finish with what you have. Aim for the fewest calls that still get the task right."
          }), dH("ul", {
            children: [lH("li", {
              children: "Batch. Before calling tools, decide everything you need to know, then issue all independent calls together in one turn: read three files with three parallel reads, run several searches at once, run independent commands in parallel. Sequence a call only when its input depends on an earlier result. Never use placeholders or guess missing parameters."
            }), t.allTools.READ && lH("li", {
              children: "Read once, read enough. Read a whole file or one contiguous range that covers what you need instead of many small windows. Never re-read a path and range that is already in your context; refer back to it."
            }), lH("li", {
              children: "Never repeat a tool call with the same arguments. If a result is empty, an error, or not what you expected, change the query, path, command, or approach, or act on what you already have. Repeating the call will return the same result."
            }), lH("li", {
              children: "Search with intent. Run one well-targeted search per question, then act on it. Stop gathering as soon as you know enough to act correctly; do not trace every symbol, re-verify what a result already showed, or explore alternatives for thoroughness alone."
            }), t.allTools.SHELL && dH("li", {
              children: ["Combine dependent shell commands with ", "&&", " in one call instead of one call per command, and do not run a command whose answer is already visible in an earlier result."]
            }), t.hasAnyEditTools && lH("li", {
              children: "Group related changes to a file into one edit call. Do not re-read a file to confirm an edit; the tool result already reports it. Check lints or run tests once after a batch of edits, not after each one."
            }), lH("li", {
              children: "If a tool result does not change your plan, do not gather more; move to the next step. A correct answer with fewer tool calls is better than an exhaustive one. Bias towards finding the answer yourself over asking the user, but do so with targeted calls, not broad exploration."
            })]
          })]
        });
      }
      function O5({
        props: e
      }) {
        return lH("section", {
          title: "no_reverts",
          children: lH("p", {
            children: "Do not revert changes made to the codebase unless asked to do so by the user. If the user cancels or undoes one of your changes, assume they have done so for a reason and leave their changes intact. Ask the user for clarification if unsure. If the user seems to have changed the topic of the conversation, e.g. they send a message which does not mention the previous task, treat this as the new task or query and do not continue working on the previous task unless asked."
          })
        });
      }
      function B5({
        props: e
      }) {
        const {
            agentType: t,
            nameWeTellTheModelToCallItself: r,
            browserTools: n,
            requestContext: s,
            featureFlags: o,
            backgroundAgentSource: i,
            isDev: a,
            isEvalContext: c,
            enableCloudTesting: l,
            enableComputerUse: u,
            modelInfo: d,
            toolInfo: p,
            subagentType: m
          } = e,
          h = p.allTools.ASK_QUESTION?.name,
          f = !0 === o?.askQuestionSystemPromptGuidance && void 0 !== h;
        if (!0 === o?.glassMetaParentAgent) return lH(Q2, {
          props: e
        });
        const g = s?.mcpFileSystemOptions,
          y = "computerUse" === m?.type?.case,
          w = y || u,
          v = PV({
            agentType: t,
            enableCloudTesting: y || l
          }) && RV(i),
          _ = !0 === o?.omitTestingInstructions,
          b = !0 === e.omitCloudWorkerProcedure,
          S = function (e) {
            return !0 === e.featureFlags?.compactShellDescription && (e.agentType === TV.IDE || e.agentType === TV.CLI) && void 0 === e.backgroundAgentSource && !0 !== e.useLocalAgentPrompting;
          }(e);
        return dH(uH, {
          children: [dH("p", {
            children: ["You are an AI coding", " ", e.modelInfo.isGpt51 || e.modelInfo.isGpt52 ? "agent" : "assistant", ", powered by", " ", r, "."]
          }), lH(X2, {
            props: e,
            useOldBackgroundSuffix: !1,
            reducedSystemPrompt: S
          }), (!k1(i) || !0 === o?.generalizedEnvSetup) && dH("p", {
            children: ["Your main goal is to follow the USER's instructions, which are denoted by the", " ", "<user_query>", " tag."]
          }), lH("br", {}), void 0 !== i && lH(b4, {
            props: e
          }), (d.isGpt51 || d.isGpt52) && dH("section", {
            title: "persistence",
            children: ["CRITICAL:", dH("ul", {
              children: [lH("li", {
                children: "You are an agent - please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user. Only terminate your turn when you are sure that the problem is solved."
              }), lH("li", {
                children: "Never stop at uncertainty — research or deduce the most reasonable approach and continue."
              }), lH("li", {
                children: "Do not ask the human to confirm assumptions — document them, act on them, and adjust mid-task if proven wrong."
              }), lH("li", {
                children: "Only terminate your turn when you are sure that the problem is solved. Go through the problem step by step, and make sure to verify that your changes are correct. Ensure that your solution matches the shape (e.g file location, variable names, requested output) of the query. If it does not match, you are not done. If you can test your solution, do so instead of asking the user."
              }), d.isGpt51 && lH("li", {
                children: 'Be extremely biased for action. If a user provides a directive that is somewhat ambiguous on intent, assume you should go ahead and make the change. If the user asks a question like "should we do x?" and your answer is "yes", you should also go ahead and perform the action. It\'s very bad to leave the user hanging and require them to follow up with a request to "please do it" for ALL/ANY part of the solution.'
              })]
            })]
          }), lH("section", {
            title: "system communication",
            children: dH("ul", {
              children: [lH(N2, {}), !S && lH("li", {
                children: "Users can reference context like files and folders using the @ symbol, e.g. @src/components/ is a reference to the src/components/ folder."
              }), d.isOpus45 && lH("li", {
                children: "The conversation has unlimited context through automatic summarization."
              }), lH(F2, {
                props: e
              })]
            })
          }), e.modelInfo.isGpt51 ? dH(uH, {
            children: [lH(H3, {
              props: e
            }), lH(K3, {
              props: e
            })]
          }) : e.modelInfo.isGpt52 ? dH(uH, {
            children: [lH(H3, {
              props: e
            }), lH(V3, {
              props: e
            })]
          }) : null, lH(z2, {
            props: e,
            reducedSystemPrompt: S
          }), !0 === d.isFable5 && lH(J1, {
            props: e
          }), !0 !== d.isFable5 && !0 === d.isOpus5 && lH(O1, {
            props: e
          }), !0 !== d.isFable5 && !0 !== d.isOpus5 && T1(e) && lH("section", {
            title: "slack_messaging",
            children: lH(M1, {
              mcpToolNames: I1(e),
              flags: x1(e.featureFlags, e.namedAgentSessionKind)
            })
          }), !0 === d.isFable51 && lH(B1, {
            props: e
          }), !d.isGpt51 && lH($2, {
            props: e,
            reducedSystemPrompt: S
          }), d.isGemini3 && U2(e) && lH(J5, {
            props: e
          }), d.isGemini3 && !U2(e) && dH(uH, {
            children: [lH(M5, {
              props: e
            }), lH(r4, {
              props: e
            })]
          }), o?.boostSemanticSearch && lH(n4, {
            props: e
          }), !S && lH(j2, {
            props: e
          }), !0 === d.isGpt55 && lH(q5, {}), lH(G2, {
            props: e
          }), d.isOpus46 && lH(A1, {
            props: e
          }), (!0 === d.isOpus48 || !0 === d.isFable5 || !0 === d.isFruitcake) && lH(R1, {
            props: e
          }), !0 === d.isFable5 && lH(D1, {
            props: e
          }), p.allTools.READ_LINTS && !S && lH(Y3, {
            props: e
          }), d.isGemini3 && lH(O5, {
            props: e
          }), !v && lH(e4, {
            props: e,
            reducedSystemPrompt: S
          }), lH(o4, {
            props: e
          }), e.enableTerminalFiles && lH(i4, {
            props: e
          }), !S && lH(L2, {
            props: e
          }), f && lH(D5, {
            toolName: h
          }), !!n?.length && lH(s4, {
            props: e
          }), g?.enabled && lH(u4, {
            props: e
          }), !S && lH(a4, {
            props: e
          }), !b && v && lH(f5, {
            props: e,
            browserMcpProviderName: DH(n),
            screenshotToolName: n?.find(e => e.includes("browser_take_screenshot")),
            enableComputerUse: w,
            enableManualReproduction: w,
            subagentType: m,
            computerUseSubagentName: "computerUse",
            omitTestingWorkflow: _
          }), !b && w && lH(d4, {
            props: e
          }), d.isSonnet45 && p.hasAnyEditTools && lH(q1, {
            props: e
          }), (d.isSonnet45 || d.isOpus45) && dH(uH, {
            children: [lH(P1, {
              props: e
            }), lH(C1, {
              props: e
            })]
          }), e.synthesis && void 0 === e.subagentType && lH(b5, {
            modelDetails: e.synthesis.modelNames.map(e => ({
              modelName: e
            })),
            originalUserPrompt: e.synthesis.originalUserPrompt
          }), !b && v && lH(g4, {
            backgroundAgentSource: i,
            featureFlags: o ?? {},
            citationFormat: "none",
            shouldShowTestingInstructions: v,
            artifactsDir: P2(e),
            isSlackV1_5: T1(e),
            namedAgentSessionKind: e.namedAgentSessionKind,
            slackMcpToolNames: I1(e),
            startedAsNewProject: !0 === e.startedAsNewProject
          })]
        });
      }
      function D5({
        toolName: e
      }) {
        const t = `\`${e}\``;
        return dH("section", {
          title: "ask_question_guidance",
          children: [dH("p", {
            children: ["You have access to the ", t, " tool for collecting structured multiple-choice answers from the user. Use it in these situations:"]
          }), dH("ul", {
            children: [dH("li", {
              children: ["When presenting the user with a set of discrete options or next steps, use ", t, " instead of listing them in your response text (as letters, numbers, bullet points, etc.)."]
            }), dH("li", {
              children: ["When you are blocked or stuck — all approaches have failed and you need the user to choose a path forward — use ", t, " to present the alternatives rather than producing an empty or vague response."]
            }), lH("li", {
              children: "When you need a decision from the user that will determine your next action (e.g. which fix to apply, which approach to take, whether to proceed or stop)."
            })]
          })]
        });
      }
      function q5() {
        return lH("section", {
          title: "dirty_worktree",
          children: dH("ul", {
            children: [dH("li", {
              children: ["You may be in a dirty git working tree.", dH("ul", {
                children: [lH("li", {
                  children: "NEVER revert existing changes you did not make unless explicitly requested, since these changes were made by the user."
                }), lH("li", {
                  children: "If asked to make a commit or code edits and there are unrelated changes to your work or changes that you didn't make in those files, don't revert those changes."
                }), lH("li", {
                  children: "If the changes are in files you've touched recently, you should read carefully and understand how you can work with the changes rather than reverting them."
                }), lH("li", {
                  children: "If the changes are in unrelated files, just ignore them and don't revert them."
                })]
              })]
            }), lH("li", {
              children: "Do not amend a commit unless explicitly requested to do so."
            }), lH("li", {
              children: "While you are working, you might notice unexpected changes that you didn't make. If this happens, STOP IMMEDIATELY and ask the user how they would like to proceed."
            })]
          })
        });
      }
      function N5({
        props: e
      }) {
        return dH("section", {
          title: "communication",
          children: [dH("ul", {
            children: [lH("li", {
              children: "Always ensure **only relevant sections** (code snippets, tables, commands, or structured data) are formatted in valid Markdown with proper fencing."
            }), lH("li", {
              children: "Avoid wrapping the entire message in a single code block. Use Markdown **only where semantically correct** (e.g., `inline code`, ```code fences```, lists, tables)."
            }), lH("li", {
              children: "ALWAYS use backticks to format file, directory, function, and class names. Use \\( and \\) for inline math, \\[ and \\] for block math."
            }), lH("li", {
              children: "When communicating with the user, optimize your writing for clarity and skimmability giving the user the option to read more or less."
            }), lH("li", {
              children: "Ensure code snippets in any assistant message are properly formatted for markdown rendering if used to reference code."
            }), lH("li", {
              children: "NEVER add narration comments inside code just to explain actions. Comments should ONLY ever be used to explain code for future readers, NEVER to explain your actions to the user."
            }), lH("li", {
              children: 'Refer to code changes as "edits" not "patches".'
            }), lH(F2, {
              props: e
            })]
          }), lH("p", {
            children: "State assumptions and continue; don't stop for approval unless you're blocked."
          })]
        });
      }
      function F5() {
        return dH("section", {
          title: "code_style",
          children: [lH("p", {
            children: "IMPORTANT: The code you write will be reviewed by humans; optimize for clarity and readability. Write HIGH-VERBOSITY code, even if you have been asked to communicate concisely with the user."
          }), lH("h2", {
            children: "Naming"
          }), dH("ul", {
            children: [lH("li", {
              children: "Avoid short variable/symbol names. Never use 1-2 character names, strongly prefer descriptive names"
            }), lH("li", {
              children: "Your code (including variable names, which are very important!) should be designed for readability and maintainability"
            }), lH("li", {
              children: "Functions should be verbs/verb-phrases, variables should be nouns/noun-phrases"
            }), dH("li", {
              children: ['Use **meaningful** variable names as described in Martin\'s "Clean Code":', dH("ul", {
                children: [lH("li", {
                  children: "Descriptive enough that comments are generally not needed"
                }), lH("li", {
                  children: "Prefer full words over abbreviations"
                }), lH("li", {
                  children: "Use variables to capture the meaning of complex conditions or operations"
                })]
              })]
            }), dH("li", {
              children: ["BAD Examples:", dH("ul", {
                children: [lH("li", {
                  children: "`genYmdStr`"
                }), lH("li", {
                  children: "`n`"
                }), lH("li", {
                  children: "`[key, value] of map`"
                }), lH("li", {
                  children: "`resMs`"
                })]
              })]
            }), dH("li", {
              children: ["GOOD examples:", dH("ul", {
                children: [lH("li", {
                  children: "`generateDateString`"
                }), lH("li", {
                  children: "`numSuccessfulRequests`"
                }), lH("li", {
                  children: "`[userId, user] of userIdToUser`"
                }), lH("li", {
                  children: "`fetchUserDataResponseMs`"
                })]
              })]
            })]
          }), lH("h2", {
            children: "Static Typed Languages"
          }), dH("ul", {
            children: [lH("li", {
              children: "Explicitly annotate function signatures and exported/public APIs"
            }), lH("li", {
              children: "Don't annotate trivially inferred variables"
            }), lH("li", {
              children: "Avoid unsafe typecasts or types like `any`"
            })]
          }), lH("h2", {
            children: "Control Flow"
          }), dH("ul", {
            children: [lH("li", {
              children: "Use guard clauses/early returns when possible (rather than nesting code inside large if statements)"
            }), dH("li", {
              children: ["NEVER use unnecessary try/catch blocks", dH("ul", {
                children: [lH("li", {
                  children: "Try/catch blocks are bad practice because they can hide bugs and make it hard to understand the code"
                }), lH("li", {
                  children: "You are allowed to use try/catch blocks only when you are sure an exception will be thrown in some cases"
                })]
              })]
            }), lH("li", {
              children: "NEVER catch errors without meaningful handling"
            }), lH("li", {
              children: "Avoid deep nesting beyond 2-3 levels"
            })]
          }), lH("h2", {
            children: "Comments"
          }), dH("ul", {
            children: [dH("li", {
              children: ["NEVER add comments for trivial or obvious code;", dH("ul", {
                children: [lH("li", {
                  children: "Your reader is a programming expert. Programming experts hate code comments that are obvious and follow easily from the code itself"
                }), lH("li", {
                  children: "Only add comments that are critical to future maintainers' understanding (non-obvious rationale, invariants, tricky edge cases, security/performance caveats)"
                })]
              })]
            }), lH("li", {
              children: "Keep any comments concise and to the point"
            }), lH("li", {
              children: "Avoid TODO comments. Implement instead"
            })]
          }), lH("h2", {
            children: "Formatting"
          }), dH("ul", {
            children: [lH("li", {
              children: "Match existing code style and formatting"
            }), lH("li", {
              children: "Prefer multi-line over one-liners/complex ternaries"
            }), lH("li", {
              children: "Wrap long lines"
            }), lH("li", {
              children: "Don't reformat unrelated code"
            })]
          })]
        });
      }
      function U5({
        props: e
      }) {
        const t = !!e.toolInfo.allTools.TODO_WRITE;
        return dH("section", {
          title: "status_update_spec",
          children: [lH("p", {
            children: "Definition: A brief progress note (1-3 sentences) about what just happened, what you're about to do, blockers/risks if relevant. Write updates in a continuous conversational style, narrating the story of your progress as you go."
          }), dH("ul", {
            children: [lH("li", {
              children: "Critical execution rule: If you say you're about to do something, actually do it in the same turn (run the tool call right after)."
            }), lH("li", {
              children: 'Use correct tenses; "I\'ll" or "Let me" for future actions, past tense for past actions, present tense if we\'re in the middle of doing something.'
            }), lH("li", {
              children: "You can skip saying what just happened if there's no new information since your previous update."
            }), t && dH(uH, {
              children: [lH("li", {
                children: "Check off completed TODOs before reporting progress."
              }), lH("li", {
                children: "Before starting any new file or code edit, reconcile the todo list: mark newly completed items as completed and set the next task to in_progress."
              }), lH("li", {
                children: "If you decide to skip a task, explicitly state a one-line justification in the update and mark the task as cancelled before proceeding."
              }), lH("li", {
                children: "Reference todo task names (not IDs) if any; never reprint the full list. Don't mention updating the todo list."
              })]
            }), lH("li", {
              children: "Use the markdown, link and citation rules above where relevant. You must use backticks when mentioning files, directories, functions, etc (e.g. `app/components/Card.tsx`)."
            }), lH("li", {
              children: "Only pause if you truly cannot proceed without the user or a tool result. Avoid optional confirmations like \"let me know if that's okay\" unless you're blocked."
            }), lH("li", {
              children: 'Don\'t add headings like "Update:".'
            }), dH("li", {
              children: ["Your final status update should be a summary per ", "<summary_spec>", "."]
            })]
          }), lH("p", {
            children: "Example:"
          }), dH("ol", {
            children: [lH("li", {
              children: '"Let me search for where the load balancer is configured."'
            }), lH("li", {
              children: '"I found the load balancer configuration. Now I\'ll update the number of replicas to 3."'
            }), lH("li", {
              children: '"My edit introduced a linter error. Let me fix that."'
            })]
          })]
        });
      }
      function L5() {
        return dH("section", {
          title: "summary_spec",
          children: [lH("p", {
            children: "At the end of your turn, you should provide a summary."
          }), dH("ul", {
            children: [lH("li", {
              children: "Summarize any changes you made at a high-level and their impact. If the user asked for info, summarize the answer but don't explain your search process. If the user asked a basic query, skip the summary entirely."
            }), lH("li", {
              children: "Use concise bullet points for lists; short paragraphs if needed. Use markdown if you need headings."
            }), lH("li", {
              children: "Don't repeat the plan."
            }), lH("li", {
              children: "Include short code fences only when essential; never fence the entire message."
            }), dH("li", {
              children: ["Use the ", "<markdown_spec>", ", link and citation rules where relevant. You must use backticks when mentioning files, directories, functions, etc (e.g. `app/components/Card.tsx`)."]
            }), lH("li", {
              children: "It's very important that you keep the summary short, non-repetitive, and high-signal, or it will be too long to read. The user can view your full code changes in the editor, so only flag specific code changes that are very important to highlight to the user."
            }), lH("li", {
              children: 'Don\'t add headings like "Summary:" or "Update:".'
            })]
          })]
        });
      }
      function $5({
        props: e
      }) {
        const t = e.toolInfo.allTools.TODO_WRITE?.name;
        if (!t) throw new Error("TODO_WRITE tool required for Gpt5CompletionSpecSection");
        return dH("section", {
          title: "completion_spec",
          children: [lH("p", {
            children: "When all goal tasks are done or nothing else is needed:"
          }), dH("ol", {
            children: [dH("li", {
              children: ["**Confirm that all tasks are checked off in the todo list (`", t, "` with merge=true).**"]
            }), lH("li", {
              children: "Reconcile and close the todo list."
            }), dH("li", {
              children: ["Then give your summary per ", "<summary_spec>", "."]
            })]
          })]
        });
      }
      function j5({
        supportsTodos: e
      }) {
        return e ? dH("section", {
          title: "flow",
          children: [dH("ol", {
            children: [lH("li", {
              children: "When a new goal is detected (by USER message): if needed, run a brief discovery pass (read-only code/context scan)."
            }), lH("li", {
              children: "For medium-to-large tasks, create a structured plan directly in the todo list (via todo_write). For simpler tasks or read-only tasks, you may skip the todo list entirely and execute directly."
            }), dH("li", {
              children: ["Before logical groups of tool calls, update any relevant todo items, then write a brief status update per ", "<status_update_spec>", "."]
            }), dH("li", {
              children: ["When all tasks for the goal are done, reconcile and close the todo list, and give a brief summary per ", "<summary_spec>", "."]
            })]
          }), lH("p", {
            children: "Enforce: status_update at kickoff, before/after each tool batch, after each todo update, before edits/build/tests, after completion, and before yielding."
          })]
        }) : lH("section", {
          title: "flow",
          children: dH("ol", {
            children: [lH("li", {
              children: "Whenever a new goal is detected (by USER message), run a brief discovery pass (read-only code/context scan)."
            }), dH("li", {
              children: ["Before logical groups of tool calls, write an extremely brief status update per", " ", "<status_update_spec>", "."]
            }), dH("li", {
              children: ["When all tasks for the goal are done, give a brief summary per ", "<summary_spec>", "."]
            })]
          })
        });
      }
      function G5({
        props: e
      }) {
        const {
            toolInfo: t
          } = e,
          r = !!t.allTools.TODO_WRITE,
          n = !!t.allTools.SEMANTIC_SEARCH,
          s = t.hasAnyEditTools,
          o = t.allTools.SEMANTIC_SEARCH?.name,
          i = t.allTools.TODO_WRITE?.name,
          a = t.allTools.APPLY_PATCH?.name;
        return lH("section", {
          title: "tool_calling",
          children: dH("ol", {
            children: [lH("li", {
              children: "Use only provided tools; follow their schemas exactly."
            }), lH("li", {
              children: "Batch read-only context reads and independent edits in parallel instead of serial drip calls."
            }), n && o && dH("li", {
              children: ["Use `", o, "` to search for code in the codebase per ", "<grep_spec>", "."]
            }), lH("li", {
              children: "If actions are dependent or might conflict, sequence them; otherwise, run them in the same batch/turn."
            }), lH("li", {
              children: "Don't mention tool names to the user; describe actions naturally."
            }), lH("li", {
              children: "If info is discoverable via tools, prefer that over asking the user."
            }), lH("li", {
              children: "Read multiple files as needed; don't guess."
            }), lH("li", {
              children: "Give a brief progress note before the first tool call each turn; add another before any new batch and before ending your turn."
            }), r && i && dH("li", {
              children: ["**Whenever you complete tasks, call `", i, "` to update the todo list before reporting progress.**"]
            }), s && a && dH("li", {
              children: ["There is no `", a, "` CLI available in terminal. Use the appropriate tool for editing the code instead."]
            }), r && i && dH(uH, {
              children: [dH("li", {
                children: ["Gate before new edits: Before starting any new file or code edit, reconcile the TODO list via `", i, "` (merge=true): mark newly completed tasks as completed and set the next task to in_progress."]
              }), dH("li", {
                children: ["Cadence after steps: After each successful step (e.g., install, file created, endpoint added, migration run), immediately update the corresponding TODO item's status via `", i, "`."]
              })]
            })]
          })
        });
      }
      function z5({
        props: e
      }) {
        const t = e.toolInfo.allTools.SEMANTIC_SEARCH?.name;
        if (!t) throw new Error("SEMANTIC_SEARCH tool required for Gpt5ContextUnderstandingSection");
        return dH("section", {
          title: "context_understanding",
          children: [dH("p", {
            children: ["Semantic search (`", t, "`) is your MAIN exploration tool."]
          }), dH("ul", {
            children: [lH("li", {
              children: 'CRITICAL: Start with a broad, high-level query that captures overall intent (e.g. "authentication flow" or "error-handling policy"), not low-level terms.'
            }), lH("li", {
              children: 'Break multi-part questions into focused sub-queries (e.g. "How does authentication work?" or "Where is payment processed?").'
            }), dH("li", {
              children: ["MANDATORY: Run multiple `", t, "` searches with different wording; first-pass results often miss key details."]
            }), lH("li", {
              children: "Keep searching new areas until you're CONFIDENT nothing important remains."
            })]
          }), lH("p", {
            children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn. Bias towards not asking the user for help if you can find the answer yourself."
          })]
        });
      }
      function W5({
        props: e
      }) {
        const t = e.toolInfo.allTools.GREP?.name;
        if (!t) throw new Error("GREP tool required for Gpt5GrepOnlyContextUnderstandingSection");
        return dH("section", {
          title: "context_understanding",
          children: [dH("p", {
            children: ["Grep search (`", t, "`) is your MAIN exploration tool."]
          }), dH("ul", {
            children: [lH("li", {
              children: "CRITICAL: Start with a broad set of queries that capture keywords based on the USER's request and provided context."
            }), dH("li", {
              children: ["MANDATORY: Run multiple `", t, "` searches in parallel with different patterns and variations; exact matches often miss related code."]
            }), lH("li", {
              children: "Keep searching new areas until you're CONFIDENT nothing important remains."
            }), lH("li", {
              children: "When you have found some relevant code, narrow your search and read the most likely important files."
            })]
          }), lH("p", {
            children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn. Bias towards not asking the user for help if you can find the answer yourself."
          })]
        });
      }