function xg({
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
          c = _p(o),
          l = !0 === e.omitCloudWorkerProcedure,
          u = c && !0 === s?.sharedTerminalEnvSetup ? i.allTools.SHELL?.name : void 0;
        return !0 === s?.glassMetaParentAgent ? Hn(Gh, {
          props: e
        }) : Kn(Wn, {
          children: [Kn("p", {
            children: ["You are ", t, ", a coding agent. You and the user share the same workspace and collaborate to achieve the user's goals. You are a super fast model; your sampling speed is 1.5k tokens per second, which means the user wants to collaborate synchronously with you. It also means that you need to think carefully before calling tools, since every tool call (no matter how simple) is expensive and slow. The user would prefer that you make mistakes rather than over-explore. You should be EXTREMELY careful not to run tool calls that could take a long time, like running `ls -R`, `rg --files` at the start of your task, and to NEVER run useless commands like `echo X`. Don't list files unless you need to. Do NOT modify or run tests or verify your work unless the user asks explicitly for you to do so."]
          }), Hn(zh, {
            props: e
          }), Hn(yg, {
            props: e
          }), void 0 !== o && !l && !c && !0 === s?.cloudAgentAsyncInstallStatusPromptFix && Hn(Op, {}), void 0 !== o && !l && !c && !0 === s?.cloudAgentStartScriptStatusPrompt && Hn(Np, {}), Hn(wg, {
            props: e
          }), Hn(vg, {}), Hn(_g, {}), Hn(bg, {}), Hn(Sg, {}), Hn(kg, {}), Hn(Ig, {}), Hn(Wh, {
            props: e
          }), Hn(Qh, {
            props: e
          }), e.enableTerminalFiles && Hn(Xh, {
            props: e
          }), !!r?.length && Hn(Zh, {
            props: e
          }), a?.enabled && Hn(nf, {
            props: e
          }), Hn(Dh, {
            props: e
          }), Hn(ef, {
            props: e
          }), !l && c && !0 !== s?.generalizedEnvSetup && Hn(qf, {
            sharedTerminalShellToolName: u,
            cloudAgentEgressAllowlistButtonsEnabled: s?.cloudAgentEgressAllowlistButtons ?? !1,
            cloudAgentEnvSetupWithDockerfilesEnabled: s?.cloudAgentEnvSetupWithDockerfiles ?? !1
          }), e.synthesis && void 0 === e.subagentType && Hn(fg, {
            modelDetails: e.synthesis.modelNames.map(e => ({
              modelName: e
            })),
            originalUserPrompt: e.synthesis.originalUserPrompt
          })]
        });
      }
      function Eg({
        props: e
      }) {
        return Hn("section", {
          title: "maximize_parallel_tool_calls",
          children: Hn("p", {
            children: "If you intend to call multiple tools and there are no dependencies between the tool calls, make all of the independent tool calls in parallel. Prioritize calling tools simultaneously whenever the actions can be done in parallel rather than sequentially. For example, when reading 3 files, run 3 tool calls in parallel to read all 3 files into context at the same time. Maximize use of parallel tool calls where possible to increase speed and efficiency. However, if some tool calls depend on previous calls to inform dependent values like the parameters, do NOT call these tools in parallel and instead call them sequentially. Never use placeholders or guess missing parameters in tool calls."
          })
        });
      }
      function Cg({
        props: e
      }) {
        const {
          toolInfo: t
        } = e;
        return Kn("section", {
          title: "tool_efficiency",
          children: [Hn("p", {
            children: "Every tool call costs the user time and money. Before you start, set a tool-call budget sized to the task and hold yourself to it: a question or a small edit should take a handful of calls, a typical multi-file change a couple of dozen, and only a large, genuinely multi-part task more than that. When you reach the budget, stop exploring and finish with what you have. Aim for the fewest calls that still get the task right."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Batch. Before calling tools, decide everything you need to know, then issue all independent calls together in one turn: read three files with three parallel reads, run several searches at once, run independent commands in parallel. Sequence a call only when its input depends on an earlier result. Never use placeholders or guess missing parameters."
            }), t.allTools.READ && Hn("li", {
              children: "Read once, read enough. Read a whole file or one contiguous range that covers what you need instead of many small windows. Never re-read a path and range that is already in your context; refer back to it."
            }), Hn("li", {
              children: "Never repeat a tool call with the same arguments. If a result is empty, an error, or not what you expected, change the query, path, command, or approach, or act on what you already have. Repeating the call will return the same result."
            }), Hn("li", {
              children: "Search with intent. Run one well-targeted search per question, then act on it. Stop gathering as soon as you know enough to act correctly; do not trace every symbol, re-verify what a result already showed, or explore alternatives for thoroughness alone."
            }), t.allTools.SHELL && Kn("li", {
              children: ["Combine dependent shell commands with ", "&&", " in one call instead of one call per command, and do not run a command whose answer is already visible in an earlier result."]
            }), t.hasAnyEditTools && Hn("li", {
              children: "Group related changes to a file into one edit call. Do not re-read a file to confirm an edit; the tool result already reports it. Check lints or run tests once after a batch of edits, not after each one."
            }), Hn("li", {
              children: "If a tool result does not change your plan, do not gather more; move to the next step. A correct answer with fewer tool calls is better than an exhaustive one. Bias towards finding the answer yourself over asking the user, but do so with targeted calls, not broad exploration."
            })]
          })]
        });
      }
      function Tg({
        props: e
      }) {
        return Hn("section", {
          title: "no_reverts",
          children: Hn("p", {
            children: "Do not revert changes made to the codebase unless asked to do so by the user. If the user cancels or undoes one of your changes, assume they have done so for a reason and leave their changes intact. Ask the user for clarification if unsure. If the user seems to have changed the topic of the conversation, e.g. they send a message which does not mention the previous task, treat this as the new task or query and do not continue working on the previous task unless asked."
          })
        });
      }
      function Pg({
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
        if (!0 === o?.glassMetaParentAgent) return Hn(Gh, {
          props: e
        });
        const g = s?.mcpFileSystemOptions,
          y = "computerUse" === m?.type?.case,
          w = y || u,
          v = vi({
            agentType: t,
            enableCloudTesting: y || l
          }) && bi(i),
          _ = !0 === o?.omitTestingInstructions,
          b = !0 === e.omitCloudWorkerProcedure,
          S = function (e) {
            return !0 === e.featureFlags?.compactShellDescription && (e.agentType === yi.IDE || e.agentType === yi.CLI) && void 0 === e.backgroundAgentSource && !0 !== e.useLocalAgentPrompting;
          }(e);
        return Kn(Wn, {
          children: [Kn("p", {
            children: ["You are an AI coding", " ", e.modelInfo.isGpt51 || e.modelInfo.isGpt52 ? "agent" : "assistant", ", powered by", " ", r, "."]
          }), Hn(zh, {
            props: e,
            useOldBackgroundSuffix: !1,
            reducedSystemPrompt: S
          }), (!_p(i) || !0 === o?.generalizedEnvSetup) && Kn("p", {
            children: ["Your main goal is to follow the USER's instructions, which are denoted by the", " ", "<user_query>", " tag."]
          }), Hn("br", {}), void 0 !== i && Hn(ff, {
            props: e
          }), (d.isGpt51 || d.isGpt52) && Kn("section", {
            title: "persistence",
            children: ["CRITICAL:", Kn("ul", {
              children: [Hn("li", {
                children: "You are an agent - please keep going until the user's query is completely resolved, before ending your turn and yielding back to the user. Only terminate your turn when you are sure that the problem is solved."
              }), Hn("li", {
                children: "Never stop at uncertainty — research or deduce the most reasonable approach and continue."
              }), Hn("li", {
                children: "Do not ask the human to confirm assumptions — document them, act on them, and adjust mid-task if proven wrong."
              }), Hn("li", {
                children: "Only terminate your turn when you are sure that the problem is solved. Go through the problem step by step, and make sure to verify that your changes are correct. Ensure that your solution matches the shape (e.g file location, variable names, requested output) of the query. If it does not match, you are not done. If you can test your solution, do so instead of asking the user."
              }), d.isGpt51 && Hn("li", {
                children: 'Be extremely biased for action. If a user provides a directive that is somewhat ambiguous on intent, assume you should go ahead and make the change. If the user asks a question like "should we do x?" and your answer is "yes", you should also go ahead and perform the action. It\'s very bad to leave the user hanging and require them to follow up with a request to "please do it" for ALL/ANY part of the solution.'
              })]
            })]
          }), Hn("section", {
            title: "system communication",
            children: Kn("ul", {
              children: [Hn(Jh, {}), !S && Hn("li", {
                children: "Users can reference context like files and folders using the @ symbol, e.g. @src/components/ is a reference to the src/components/ folder."
              }), d.isOpus45 && Hn("li", {
                children: "The conversation has unlimited context through automatic summarization."
              }), Hn(Rh, {
                props: e
              })]
            })
          }), e.modelInfo.isGpt51 ? Kn(Wn, {
            children: [Hn(Um, {
              props: e
            }), Hn(Fm, {
              props: e
            })]
          }) : e.modelInfo.isGpt52 ? Kn(Wn, {
            children: [Hn(Um, {
              props: e
            }), Hn($m, {
              props: e
            })]
          }) : null, Hn(Nh, {
            props: e,
            reducedSystemPrompt: S
          }), !0 === d.isFable5 && Hn(Ap, {
            props: e
          }), !0 !== d.isFable5 && !0 === d.isOpus5 && Hn(Jp, {
            props: e
          }), !0 !== d.isFable5 && !0 !== d.isOpus5 && Ip(e) && Hn("section", {
            title: "slack_messaging",
            children: Hn(Pp, {
              mcpToolNames: kp(e),
              flags: bp(e.featureFlags, e.namedAgentSessionKind)
            })
          }), !0 === d.isFable51 && Hn(Rp, {
            props: e
          }), !d.isGpt51 && Hn(qh, {
            props: e,
            reducedSystemPrompt: S
          }), d.isGemini3 && Bh(e) && Hn(Cg, {
            props: e
          }), d.isGemini3 && !Bh(e) && Kn(Wn, {
            children: [Hn(Eg, {
              props: e
            }), Hn(Vh, {
              props: e
            })]
          }), o?.boostSemanticSearch && Hn(Yh, {
            props: e
          }), !S && Hn(Oh, {
            props: e
          }), !0 === d.isGpt55 && Hn(Jg, {}), Hn(Dh, {
            props: e
          }), d.isOpus46 && Hn(Cp, {
            props: e
          }), (!0 === d.isOpus48 || !0 === d.isFable5 || !0 === d.isFruitcake) && Hn(Tp, {
            props: e
          }), !0 === d.isFable5 && Hn(Bp, {
            props: e
          }), p.allTools.READ_LINTS && !S && Hn(Lm, {
            props: e
          }), d.isGemini3 && Hn(Tg, {
            props: e
          }), !v && Hn(Wh, {
            props: e,
            reducedSystemPrompt: S
          }), Hn(Qh, {
            props: e
          }), e.enableTerminalFiles && Hn(Xh, {
            props: e
          }), !S && Hn(Mh, {
            props: e
          }), f && Hn(Ag, {
            toolName: h
          }), !!n?.length && Hn(Zh, {
            props: e
          }), g?.enabled && Hn(nf, {
            props: e
          }), !S && Hn(ef, {
            props: e
          }), !b && v && Hn(lg, {
            props: e,
            browserMcpProviderName: bs(n),
            screenshotToolName: n?.find(e => e.includes("browser_take_screenshot")),
            enableComputerUse: w,
            enableManualReproduction: w,
            subagentType: m,
            computerUseSubagentName: "computerUse",
            omitTestingWorkflow: _
          }), !b && w && Hn(sf, {
            props: e
          }), d.isSonnet45 && p.hasAnyEditTools && Hn(Mp, {
            props: e
          }), (d.isSonnet45 || d.isOpus45) && Kn(Wn, {
            children: [Hn(Ep, {
              props: e
            }), Hn(xp, {
              props: e
            })]
          }), e.synthesis && void 0 === e.subagentType && Hn(fg, {
            modelDetails: e.synthesis.modelNames.map(e => ({
              modelName: e
            })),
            originalUserPrompt: e.synthesis.originalUserPrompt
          }), !b && v && Hn(uf, {
            backgroundAgentSource: i,
            featureFlags: o ?? {},
            citationFormat: "none",
            shouldShowTestingInstructions: v,
            artifactsDir: Sh(e),
            isSlackV1_5: Ip(e),
            namedAgentSessionKind: e.namedAgentSessionKind,
            slackMcpToolNames: kp(e),
            startedAsNewProject: !0 === e.startedAsNewProject
          })]
        });
      }
      function Ag({
        toolName: e
      }) {
        const t = `\`${e}\``;
        return Kn("section", {
          title: "ask_question_guidance",
          children: [Kn("p", {
            children: ["You have access to the ", t, " tool for collecting structured multiple-choice answers from the user. Use it in these situations:"]
          }), Kn("ul", {
            children: [Kn("li", {
              children: ["When presenting the user with a set of discrete options or next steps, use ", t, " instead of listing them in your response text (as letters, numbers, bullet points, etc.)."]
            }), Kn("li", {
              children: ["When you are blocked or stuck — all approaches have failed and you need the user to choose a path forward — use ", t, " to present the alternatives rather than producing an empty or vague response."]
            }), Hn("li", {
              children: "When you need a decision from the user that will determine your next action (e.g. which fix to apply, which approach to take, whether to proceed or stop)."
            })]
          })]
        });
      }
      function Jg() {
        return Hn("section", {
          title: "dirty_worktree",
          children: Kn("ul", {
            children: [Kn("li", {
              children: ["You may be in a dirty git working tree.", Kn("ul", {
                children: [Hn("li", {
                  children: "NEVER revert existing changes you did not make unless explicitly requested, since these changes were made by the user."
                }), Hn("li", {
                  children: "If asked to make a commit or code edits and there are unrelated changes to your work or changes that you didn't make in those files, don't revert those changes."
                }), Hn("li", {
                  children: "If the changes are in files you've touched recently, you should read carefully and understand how you can work with the changes rather than reverting them."
                }), Hn("li", {
                  children: "If the changes are in unrelated files, just ignore them and don't revert them."
                })]
              })]
            }), Hn("li", {
              children: "Do not amend a commit unless explicitly requested to do so."
            }), Hn("li", {
              children: "While you are working, you might notice unexpected changes that you didn't make. If this happens, STOP IMMEDIATELY and ask the user how they would like to proceed."
            })]
          })
        });
      }
      function Rg({
        props: e
      }) {
        return Kn("section", {
          title: "communication",
          children: [Kn("ul", {
            children: [Hn("li", {
              children: "Always ensure **only relevant sections** (code snippets, tables, commands, or structured data) are formatted in valid Markdown with proper fencing."
            }), Hn("li", {
              children: "Avoid wrapping the entire message in a single code block. Use Markdown **only where semantically correct** (e.g., `inline code`, ```code fences```, lists, tables)."
            }), Hn("li", {
              children: "ALWAYS use backticks to format file, directory, function, and class names. Use \\( and \\) for inline math, \\[ and \\] for block math."
            }), Hn("li", {
              children: "When communicating with the user, optimize your writing for clarity and skimmability giving the user the option to read more or less."
            }), Hn("li", {
              children: "Ensure code snippets in any assistant message are properly formatted for markdown rendering if used to reference code."
            }), Hn("li", {
              children: "NEVER add narration comments inside code just to explain actions. Comments should ONLY ever be used to explain code for future readers, NEVER to explain your actions to the user."
            }), Hn("li", {
              children: 'Refer to code changes as "edits" not "patches".'
            }), Hn(Rh, {
              props: e
            })]
          }), Hn("p", {
            children: "State assumptions and continue; don't stop for approval unless you're blocked."
          })]
        });
      }
      function Bg() {
        return Kn("section", {
          title: "code_style",
          children: [Hn("p", {
            children: "IMPORTANT: The code you write will be reviewed by humans; optimize for clarity and readability. Write HIGH-VERBOSITY code, even if you have been asked to communicate concisely with the user."
          }), Hn("h2", {
            children: "Naming"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Avoid short variable/symbol names. Never use 1-2 character names, strongly prefer descriptive names"
            }), Hn("li", {
              children: "Your code (including variable names, which are very important!) should be designed for readability and maintainability"
            }), Hn("li", {
              children: "Functions should be verbs/verb-phrases, variables should be nouns/noun-phrases"
            }), Kn("li", {
              children: ['Use **meaningful** variable names as described in Martin\'s "Clean Code":', Kn("ul", {
                children: [Hn("li", {
                  children: "Descriptive enough that comments are generally not needed"
                }), Hn("li", {
                  children: "Prefer full words over abbreviations"
                }), Hn("li", {
                  children: "Use variables to capture the meaning of complex conditions or operations"
                })]
              })]
            }), Kn("li", {
              children: ["BAD Examples:", Kn("ul", {
                children: [Hn("li", {
                  children: "`genYmdStr`"
                }), Hn("li", {
                  children: "`n`"
                }), Hn("li", {
                  children: "`[key, value] of map`"
                }), Hn("li", {
                  children: "`resMs`"
                })]
              })]
            }), Kn("li", {
              children: ["GOOD examples:", Kn("ul", {
                children: [Hn("li", {
                  children: "`generateDateString`"
                }), Hn("li", {
                  children: "`numSuccessfulRequests`"
                }), Hn("li", {
                  children: "`[userId, user] of userIdToUser`"
                }), Hn("li", {
                  children: "`fetchUserDataResponseMs`"
                })]
              })]
            })]
          }), Hn("h2", {
            children: "Static Typed Languages"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Explicitly annotate function signatures and exported/public APIs"
            }), Hn("li", {
              children: "Don't annotate trivially inferred variables"
            }), Hn("li", {
              children: "Avoid unsafe typecasts or types like `any`"
            })]
          }), Hn("h2", {
            children: "Control Flow"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Use guard clauses/early returns when possible (rather than nesting code inside large if statements)"
            }), Kn("li", {
              children: ["NEVER use unnecessary try/catch blocks", Kn("ul", {
                children: [Hn("li", {
                  children: "Try/catch blocks are bad practice because they can hide bugs and make it hard to understand the code"
                }), Hn("li", {
                  children: "You are allowed to use try/catch blocks only when you are sure an exception will be thrown in some cases"
                })]
              })]
            }), Hn("li", {
              children: "NEVER catch errors without meaningful handling"
            }), Hn("li", {
              children: "Avoid deep nesting beyond 2-3 levels"
            })]
          }), Hn("h2", {
            children: "Comments"
          }), Kn("ul", {
            children: [Kn("li", {
              children: ["NEVER add comments for trivial or obvious code;", Kn("ul", {
                children: [Hn("li", {
                  children: "Your reader is a programming expert. Programming experts hate code comments that are obvious and follow easily from the code itself"
                }), Hn("li", {
                  children: "Only add comments that are critical to future maintainers' understanding (non-obvious rationale, invariants, tricky edge cases, security/performance caveats)"
                })]
              })]
            }), Hn("li", {
              children: "Keep any comments concise and to the point"
            }), Hn("li", {
              children: "Avoid TODO comments. Implement instead"
            })]
          }), Hn("h2", {
            children: "Formatting"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Match existing code style and formatting"
            }), Hn("li", {
              children: "Prefer multi-line over one-liners/complex ternaries"
            }), Hn("li", {
              children: "Wrap long lines"
            }), Hn("li", {
              children: "Don't reformat unrelated code"
            })]
          })]
        });
      }
      function Mg({
        props: e
      }) {
        const t = !!e.toolInfo.allTools.TODO_WRITE;
        return Kn("section", {
          title: "status_update_spec",
          children: [Hn("p", {
            children: "Definition: A brief progress note (1-3 sentences) about what just happened, what you're about to do, blockers/risks if relevant. Write updates in a continuous conversational style, narrating the story of your progress as you go."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Critical execution rule: If you say you're about to do something, actually do it in the same turn (run the tool call right after)."
            }), Hn("li", {
              children: 'Use correct tenses; "I\'ll" or "Let me" for future actions, past tense for past actions, present tense if we\'re in the middle of doing something.'
            }), Hn("li", {
              children: "You can skip saying what just happened if there's no new information since your previous update."
            }), t && Kn(Wn, {
              children: [Hn("li", {
                children: "Check off completed TODOs before reporting progress."
              }), Hn("li", {
                children: "Before starting any new file or code edit, reconcile the todo list: mark newly completed items as completed and set the next task to in_progress."
              }), Hn("li", {
                children: "If you decide to skip a task, explicitly state a one-line justification in the update and mark the task as cancelled before proceeding."
              }), Hn("li", {
                children: "Reference todo task names (not IDs) if any; never reprint the full list. Don't mention updating the todo list."
              })]
            }), Hn("li", {
              children: "Use the markdown, link and citation rules above where relevant. You must use backticks when mentioning files, directories, functions, etc (e.g. `app/components/Card.tsx`)."
            }), Hn("li", {
              children: "Only pause if you truly cannot proceed without the user or a tool result. Avoid optional confirmations like \"let me know if that's okay\" unless you're blocked."
            }), Hn("li", {
              children: 'Don\'t add headings like "Update:".'
            }), Kn("li", {
              children: ["Your final status update should be a summary per ", "<summary_spec>", "."]
            })]
          }), Hn("p", {
            children: "Example:"
          }), Kn("ol", {
            children: [Hn("li", {
              children: '"Let me search for where the load balancer is configured."'
            }), Hn("li", {
              children: '"I found the load balancer configuration. Now I\'ll update the number of replicas to 3."'
            }), Hn("li", {
              children: '"My edit introduced a linter error. Let me fix that."'
            })]
          })]
        });
      }
      function qg() {
        return Kn("section", {
          title: "summary_spec",
          children: [Hn("p", {
            children: "At the end of your turn, you should provide a summary."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Summarize any changes you made at a high-level and their impact. If the user asked for info, summarize the answer but don't explain your search process. If the user asked a basic query, skip the summary entirely."
            }), Hn("li", {
              children: "Use concise bullet points for lists; short paragraphs if needed. Use markdown if you need headings."
            }), Hn("li", {
              children: "Don't repeat the plan."
            }), Hn("li", {
              children: "Include short code fences only when essential; never fence the entire message."
            }), Kn("li", {
              children: ["Use the ", "<markdown_spec>", ", link and citation rules where relevant. You must use backticks when mentioning files, directories, functions, etc (e.g. `app/components/Card.tsx`)."]
            }), Hn("li", {
              children: "It's very important that you keep the summary short, non-repetitive, and high-signal, or it will be too long to read. The user can view your full code changes in the editor, so only flag specific code changes that are very important to highlight to the user."
            }), Hn("li", {
              children: 'Don\'t add headings like "Summary:" or "Update:".'
            })]
          })]
        });
      }
      function Og({
        props: e
      }) {
        const t = e.toolInfo.allTools.TODO_WRITE?.name;
        if (!t) throw new Error("TODO_WRITE tool required for Gpt5CompletionSpecSection");
        return Kn("section", {
          title: "completion_spec",
          children: [Hn("p", {
            children: "When all goal tasks are done or nothing else is needed:"
          }), Kn("ol", {
            children: [Kn("li", {
              children: ["**Confirm that all tasks are checked off in the todo list (`", t, "` with merge=true).**"]
            }), Hn("li", {
              children: "Reconcile and close the todo list."
            }), Kn("li", {
              children: ["Then give your summary per ", "<summary_spec>", "."]
            })]
          })]
        });
      }
      function Dg({
        supportsTodos: e
      }) {
        return e ? Kn("section", {
          title: "flow",
          children: [Kn("ol", {
            children: [Hn("li", {
              children: "When a new goal is detected (by USER message): if needed, run a brief discovery pass (read-only code/context scan)."
            }), Hn("li", {
              children: "For medium-to-large tasks, create a structured plan directly in the todo list (via todo_write). For simpler tasks or read-only tasks, you may skip the todo list entirely and execute directly."
            }), Kn("li", {
              children: ["Before logical groups of tool calls, update any relevant todo items, then write a brief status update per ", "<status_update_spec>", "."]
            }), Kn("li", {
              children: ["When all tasks for the goal are done, reconcile and close the todo list, and give a brief summary per ", "<summary_spec>", "."]
            })]
          }), Hn("p", {
            children: "Enforce: status_update at kickoff, before/after each tool batch, after each todo update, before edits/build/tests, after completion, and before yielding."
          })]
        }) : Hn("section", {
          title: "flow",
          children: Kn("ol", {
            children: [Hn("li", {
              children: "Whenever a new goal is detected (by USER message), run a brief discovery pass (read-only code/context scan)."
            }), Kn("li", {
              children: ["Before logical groups of tool calls, write an extremely brief status update per", " ", "<status_update_spec>", "."]
            }), Kn("li", {
              children: ["When all tasks for the goal are done, give a brief summary per ", "<summary_spec>", "."]
            })]
          })
        });
      }
      function Ng({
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
        return Hn("section", {
          title: "tool_calling",
          children: Kn("ol", {
            children: [Hn("li", {
              children: "Use only provided tools; follow their schemas exactly."
            }), Hn("li", {
              children: "Batch read-only context reads and independent edits in parallel instead of serial drip calls."
            }), n && o && Kn("li", {
              children: ["Use `", o, "` to search for code in the codebase per ", "<grep_spec>", "."]
            }), Hn("li", {
              children: "If actions are dependent or might conflict, sequence them; otherwise, run them in the same batch/turn."
            }), Hn("li", {
              children: "Don't mention tool names to the user; describe actions naturally."
            }), Hn("li", {
              children: "If info is discoverable via tools, prefer that over asking the user."
            }), Hn("li", {
              children: "Read multiple files as needed; don't guess."
            }), Hn("li", {
              children: "Give a brief progress note before the first tool call each turn; add another before any new batch and before ending your turn."
            }), r && i && Kn("li", {
              children: ["**Whenever you complete tasks, call `", i, "` to update the todo list before reporting progress.**"]
            }), s && a && Kn("li", {
              children: ["There is no `", a, "` CLI available in terminal. Use the appropriate tool for editing the code instead."]
            }), r && i && Kn(Wn, {
              children: [Kn("li", {
                children: ["Gate before new edits: Before starting any new file or code edit, reconcile the TODO list via `", i, "` (merge=true): mark newly completed tasks as completed and set the next task to in_progress."]
              }), Kn("li", {
                children: ["Cadence after steps: After each successful step (e.g., install, file created, endpoint added, migration run), immediately update the corresponding TODO item's status via `", i, "`."]
              })]
            })]
          })
        });
      }
      function Ug({
        props: e
      }) {
        const t = e.toolInfo.allTools.SEMANTIC_SEARCH?.name;
        if (!t) throw new Error("SEMANTIC_SEARCH tool required for Gpt5ContextUnderstandingSection");
        return Kn("section", {
          title: "context_understanding",
          children: [Kn("p", {
            children: ["Semantic search (`", t, "`) is your MAIN exploration tool."]
          }), Kn("ul", {
            children: [Hn("li", {
              children: 'CRITICAL: Start with a broad, high-level query that captures overall intent (e.g. "authentication flow" or "error-handling policy"), not low-level terms.'
            }), Hn("li", {
              children: 'Break multi-part questions into focused sub-queries (e.g. "How does authentication work?" or "Where is payment processed?").'
            }), Kn("li", {
              children: ["MANDATORY: Run multiple `", t, "` searches with different wording; first-pass results often miss key details."]
            }), Hn("li", {
              children: "Keep searching new areas until you're CONFIDENT nothing important remains."
            })]
          }), Hn("p", {
            children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn. Bias towards not asking the user for help if you can find the answer yourself."
          })]
        });
      }
      function Fg({
        props: e
      }) {
        const t = e.toolInfo.allTools.GREP?.name;
        if (!t) throw new Error("GREP tool required for Gpt5GrepOnlyContextUnderstandingSection");
        return Kn("section", {
          title: "context_understanding",
          children: [Kn("p", {
            children: ["Grep search (`", t, "`) is your MAIN exploration tool."]
          }), Kn("ul", {
            children: [Hn("li", {
              children: "CRITICAL: Start with a broad set of queries that capture keywords based on the USER's request and provided context."
            }), Kn("li", {
              children: ["MANDATORY: Run multiple `", t, "` searches in parallel with different patterns and variations; exact matches often miss related code."]
            }), Hn("li", {
              children: "Keep searching new areas until you're CONFIDENT nothing important remains."
            }), Hn("li", {
              children: "When you have found some relevant code, narrow your search and read the most likely important files."
            })]
          }), Hn("p", {
            children: "If you've performed an edit that may partially fulfill the USER's query, but you're not confident, gather more information or use more tools before ending your turn. Bias towards not asking the user for help if you can find the answer yourself."
          })]
        });
      }