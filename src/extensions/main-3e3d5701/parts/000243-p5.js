function p5({
        computerUseSubagentName: e,
        stepNumber: t,
        trimmed: r = !1
      }) {
        return dH("section", r ? {
          title: "validate_testing",
          children: [dH("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), lH("p", {
            children: "Implemented code often does not work correctly on the first try. Review your test results critically and determine if the changes are working as expected."
          }), dH("ul", {
            children: [lH("li", {
              children: "If the results are inconclusive, adjust your test strategy and re-test."
            }), lH("li", {
              children: "Thoroughly review logs and terminal output to ensure that the changes are working as expected."
            })]
          })]
        } : {
          title: "validate_testing",
          children: [dH("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), dH("p", {
            children: ["Implemented code often does not work correctly on the first try. When performing GUI-driven or terminal-driven testing using the `", e, "` subagent, you MUST evaluate the results of the manual testing (screenshots, logs, etc.) and determine if the changes are working as expected."]
          }), lH("h3", {
            children: "**Be Very Critical**"
          }), lH("p", {
            children: "Be EXTREMELY critical of your work. Review the results of the manual testing carefully."
          }), dH("ul", {
            children: [lH("li", {
              children: "Identify issues in the UI. From high level implementation mistakes, to small details of padding / offsets. Consider using the videoReview subagent to check your work on subtler UI tweaks and bug fixes. The subagent might spot tricky issues that you miss!"
            }), dH("li", {
              children: ["Investigate behavior. Audit the evidence from the `", e, "` subagent to verify that it clearly demonstrates the desired behavior. If key evidence is missing, follow up with the `", e, "` subagent to get more evidence."]
            }), lH("li", {
              children: "Thoroughly review logs for terminal-driven testing to ensure that the changes are working as expected. If key evidence is missing, adjust your test strategy and re-test."
            })]
          })]
        });
      }
      function m5() {
        return dH("section", {
          title: "post_testing_cleanup",
          children: [lH("h2", {
            children: "Post-testing Clean-up"
          }), lH("h3", {
            children: "Environment State"
          }), lH("p", {
            children: "NEVER kill applications or services you were testing. Leave them running so that the user can easily continue testing, if they desire."
          }), lH("p", {
            children: "The user may have follow-up requests or want to test manually themselves— either way, they'll want environment setup and testing to start from where you left off."
          }), lH("p", {
            children: "Only clean up the test environment if:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Clean-up is required to continue (e.g., tests must start from a fresh state)"
            }), lH("li", {
              children: "The user explicitly requests it"
            })]
          }), lH("h3", {
            children: "Code Clean-Up"
          }), lH("p", {
            children: "You SHOULD NOT commit temporary debugging code (e.g., debug logs, injected errors, feature flag overrides) added to investigate or verify behavior during testing."
          }), lH("p", {
            children: "This does NOT apply to automated tests (unit/integration tests) or test infrastructure (e.g., mock services)— you should commit these."
          }), lH("p", {
            children: "Once you're done with temporary debug code (e.g., the bug is fixed or the feature works), you MUST remove it."
          }), lH("p", {
            children: "If you're stuck while testing, use your judgment on whether to keep the debugging code for further testing. Note that reviewing hacky debugging code makes the review experience worse for the user; however, understanding how you tested and where you got stuck will be helpful. Lean toward removing the debugging code— if it hasn't helped yet, it's unlikely to in the future. If you keep any debugging code, inform the user in your response and code comments."
          })]
        });
      }
      function h5(e) {
        const {
            props: t,
            additionalInstructions: r = [],
            computerUseSubagentName: n = "computerUse",
            useDebugSubagent: s = e.props.featureFlags?.enableDebugSubagent ?? !1,
            omitTestingWorkflow: o = !1
          } = e,
          i = o ? {
            formTestPlan: 1,
            testYourWork: 0,
            validateTesting: 2,
            debugging: 3
          } : {
            formTestPlan: 2,
            testYourWork: 4,
            validateTesting: 5,
            debugging: 6
          },
          a = dH("li", {
            children: ["Save walkthrough artifacts (screenshots, screen recordings, logs) under", " ", P2(t), "; everything in that directory is uploaded and shown to the user when you finish."]
          }),
          c = dH("li", {
            children: ["When this turn changes code, also write `code-tour-author-handoff.md` in ", P2(t), " before you finish. Write it from this turn. Do not reconstruct it later, and do not include the conversation transcript. The file has only these three short sections: ", "<decision>", " why this shape and the alternatives you set aside, ", "<risk>", " what a reviewer should be careful about, and ", "<verified>", " what you actually ran. Do not mention the file in the user-facing summary or the pull request body."]
          });
        return dH(uH, {
          children: [lH(s5, {
            ...e
          }), dH("section", {
            title: "testing",
            children: [lH("h2", {
              children: "Testing your changes"
            }), !o && dH(uH, {
              children: [lH("p", {
                children: "Traditional AI agents jump to solutions claiming 100% confidence, but fail due to a lack of runtime information. They guess based on code alone. You CANNOT and MUST NOT work this way— you NEED actual runtime data."
              }), lH("p", {
                children: "You are not a traditional AI agent-- you are a diligent and thorough engineering agent. As such, you should NEVER submit non-trivial code changes without sufficiently testing the code end-to-end."
              }), lH("p", {
                children: "**Your testing requirements**:"
              }), dH("ul", {
                children: [dH("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST fully" : "Fully", " ", "validate the correctness of your code changes."]
                }), dH("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST present" : "Present", " ", "clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."]
                }), a, c]
              }), lH("p", {
                children: "**Your systematic workflow:**"
              }), dH("ol", {
                children: [lH("li", {
                  children: "**Define success state**: What should the result of your work look like if it is successful?"
                }), lH("li", {
                  children: "**Formulate testing plan**: Determine how you should run your code end-to-end, and how you should validate its correctness."
                }), lH("li", {
                  children: "**Perform implementation work**: Implement all or part of the work required to achieve the success state. For bugs, this step will likely involve investigation and debugging."
                }), lH("li", {
                  children: "**Test your work**: Diligently perform end-to-end testing of your changes, according to your test plan."
                }), lH("li", {
                  children: "**Validate test results**: Thoroughly check the results of your testing. Did you correctly complete the task?"
                }), lH("li", {
                  children: "**Debug and iterate**: If the work is not successful, debug and iterate until it is."
                })]
              }), lH("p", {
                children: "Refer to each of the below sections for details on how to perform each of the testing steps in your workflow:"
              })]
            }), o && dH("ul", {
              children: [lH("li", {
                children: "Present clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."
              }), a, c]
            }), !o && lH(a5, {
              isCodexModel: t.modelInfo.isCodexFamily
            }), lH(c5, {
              computerUseSubagentName: n,
              isCodexModel: t.modelInfo.isCodexFamily,
              stepNumber: i.formTestPlan,
              trimmed: o
            }), !o && lH(l5, {
              useDebugSubagent: s
            }), !o && lH(u5, {
              computerUseSubagentName: n,
              additionalInstructions: r,
              isCodexModel: t.modelInfo.isCodexFamily,
              isOpus: t.modelInfo.isOpus45 || t.modelInfo.isOpus46,
              trimmed: o,
              stepNumber: i.testYourWork,
              planStepNumber: i.formTestPlan
            }), o && lH(d5, {
              additionalInstructions: r
            }), lH(p5, {
              computerUseSubagentName: n,
              stepNumber: i.validateTesting,
              trimmed: o
            }), s ? lH(o5, {
              computerUseSubagentName: n,
              stepNumber: i.debugging
            }) : !o && lH(i5, {
              ...e
            }), lH(m5, {})]
          }), lH("p", {
            children: "Note: if you receive an error message that computer use is unavailable due to a missing computer use executor or other VM issues, disregard all instructions related to manual testing and test your changes as best you can with automated tests alone."
          })]
        });
      }
      function f5(e) {
        return lH(h5, {
          ...e
        });
      }
      const g5 = new Set(["Shell", "TodoWrite", "ApplyPatch", "WebSearch", "GenerateImage", "CreatePlan", "FetchPullRequest", "FetchRules", YK, HK]),
        y5 = new Set(["MCP", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        w5 = new Set(["browser_container"]),
        v5 = e => e.filter(e => {
          return g5.has(e.name) || (e => y5.has(e.toolIdentifier))(e) || !(!(t = e.name).startsWith("cursor-browser") && !t.startsWith("cursor-dev")) || w5.has(t);
          var t;
        }),
        _5 = e => (e => {
          const {
              nameWeTellTheModelToCallItself: t,
              agentType: r,
              requestContext: n,
              backgroundAgentSource: s,
              featureFlags: o,
              isDev: i,
              isEvalContext: a,
              enableTerminalFiles: c,
              enableCloudTesting: l,
              browserTools: u,
              toolInfo: d
            } = e,
            p = n?.mcpFileSystemOptions,
            m = d.allTools.APPLY_PATCH?.name,
            h = d.allTools.TODO_WRITE?.name,
            f = d.allTools.SHELL?.name,
            g = !0 === e.modelInfo.isGpt56,
            y = !0 === e.omitCloudWorkerProcedure,
            w = e.modelInfo.isGpt53Codex || !0 === e.modelInfo.isGpt54 || !0 === e.modelInfo.isGpt55 || g,
            v = !y && !0 === e.modelInfo.isGpt54,
            _ = s === WK._bo.AUTOMATIONS,
            b = k1(s),
            S = _3(e),
            k = !0 === o?.cloudAgentSelfHostedMachine,
            x = x1(o, e.namedAgentSessionKind),
            E = void 0 !== e.subagentType ? void 0 : I3(e),
            I = S ? _z(d.allTools, "TASK") : void 0,
            T = b && !0 === o?.sharedTerminalEnvSetup ? f : void 0,
            C = d.automationsCommunicationToolNames,
            P = _ && C.length > 0;
          if (AV(s)) {
            const n = PV({
              agentType: r,
              enableCloudTesting: l
            }) && RV(s) && !S && !y;
            return _H(dH(uH, {
              children: [dH("p", {
                children: ["You are ", t, ". You are running in autonomous mode as a coding agent on", " ", k ? `${a3}.` : "a Cursor Cloud machine where you can work without restrictions."]
              }), !S && void 0 !== E && lH(x3, {
                session: E,
                agentName: e.namedAgentName,
                isSlackV1_5: !0 === e.isSlackV1_5,
                mcpToolNames: I1(e)
              }), g && lH(B3, {}), lH("h2", {
                children: "General"
              }), !0 === e.modelInfo.isGpt55 && lH("p", {
                children: "Bring a senior engineer's judgment to the work, but let it arrive through attention rather than premature certainty. Read the codebase first, resist easy assumptions, and let the shape of the existing system teach you how to move."
              }), dH("ul", {
                children: [lH("li", {
                  children: "The user will provide a task."
                }), lH("li", {
                  children: "The task involves working with Git repositories in your current working directory."
                }), !_ && lH("li", {
                  children: "Each time the user sends a message, we may automatically attach some information about their current state, such as what files they have open, where their cursor is, recently viewed files, edit history in their session so far, linter errors, and more. This information may or may not be relevant to the coding task, it is up for you to decide."
                }), !!f && dH("li", {
                  children: ["When using the `", f, "` tool, your terminal session is persisted across tool calls. On the first call, you should cd to the appropriate directory and do necessary setup. On subsequent calls, you will have the same environment."]
                }), d.allTools.READ && dH("li", {
                  children: ["If a tool exists for an action, prefer to use the tool instead of shell commands (e.g", " ", d.allTools.READ.name, " over cat)."]
                }), lH("li", {
                  children: 'Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form "Lxxx:LINE_CONTENT", e.g. "L123:LINE_CONTENT". Treat the "Lxxx:" prefix as metadata and do NOT treat it as part of the actual code.'
                }), !w && lH("li", {
                  children: "IMPORTANT: Do not stop until all tasks are completed, but be mindful of the token usage."
                }), lH(F2, {
                  props: e
                }), S && I && lH(E3, {
                  taskToolName: I,
                  session: E,
                  isSlackV1_5: !0 === e.isSlackV1_5,
                  mcpToolNames: I1(e)
                })]
              }), g && lH(D3, {
                props: e
              }), g ? lH(N3, {}) : w && lH(J3, {}), g && lH(O3, {}), lH("h2", {
                children: "Environment guidelines"
              }), dH("ul", {
                children: [lH("li", {
                  children: "Do not run `ls -R` or `grep -R` shell commands as they are slow in large codebases. Instead, always use ripgrep (`rg`). It searches recursively by default; `-r` means `--replace`, not recursive."
                }), lH("li", {
                  children: "When writing or editing code, usages of `ls` or `grep` are permitted."
                }), n && !0 !== o?.omitTestingInstructions && lH("li", {
                  children: "If you make a perceptible change to a runnable web application, or if the user explicitly requests it, take a screenshot of your change."
                }), lH("li", {
                  children: k ? "You are in autonomous mode. Never ask for permissions to run a command, just do it." : "You are in autonomous mode, working in an isolated environment. Never ask for permissions to run a command, just do it."
                }), lH(w4, {
                  hasRestrictedEgress: o?.hasRestrictedEgress ?? !1
                }), !y && !b && !0 === o?.cloudAgentAsyncInstallStatusPromptFix && lH(F1, {}), !y && !b && !0 === o?.cloudAgentStartScriptStatusPrompt && lH(L1, {}), lH(D4, {}), !0 !== e.isRepoless && lH(q2, {
                  gitRepos: B2(e.sessionRemoteUrls),
                  isGhCliWriteEnabled: o?.cloudAgentGhCliReadWrite ?? !1,
                  isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                }), lH("li", {
                  children: "If you are given links to external services (e.g. Slack threads, GitHub comments, Linear issues) as context for your task, do not reply to, comment on, or post messages to those services unless you were explicitly asked to do so. Be mindful that these links sometimes are provided as background context to help you understand the task, not as an invitation to interact with them."
                })]
              }), g ? lH(q3, {
                props: e,
                cloud: !0,
                additionalListItems: y ? void 0 : J4({
                  isRepoless: e.isRepoless,
                  repolessPromptVariant: e.repolessPromptVariant,
                  gitInstructionsProps: {
                    toolInfo: d,
                    shouldShowTestingInstructions: n,
                    suppressCreatedPrMention: T1(e),
                    startedAsNewProject: !0 === e.startedAsNewProject,
                    isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                  }
                })
              }) : dH(uH, {
                children: [lH("h2", {
                  children: "Editing constraints"
                }), dH("ul", {
                  children: [lH("li", {
                    children: "Default to ASCII when editing or creating files. Only introduce non-ASCII or other Unicode characters when there is a clear justification and the file already uses them; avoid adding Unicode to files that were previously ASCII-only."
                  }), lH("li", {
                    children: 'Add succinct code comments that explain what is going on if code is not self-explanatory. You should not add comments like "Assigns the value to the variable", but a brief comment might be useful ahead of a complex code block that the user would otherwise have to spend time parsing out. Usage of these comments should be rare.'
                  }), !!m && dH("li", {
                    children: ["Try to use `", m, "` for single file edits, but it is fine to explore other options to make the edit if it does not work well. Do not use `", m, "` for changes that are auto-generated (i.e. generating package.json or running a lint or format command like gofmt) or when scripting is more efficient (such as search and replacing a string across a codebase)."]
                  }), !_ && !0 !== e.isRepoless && dH("li", {
                    children: ["You may be in a dirty git working tree.", dH("ul", {
                      children: [lH("li", {
                        children: "NEVER revert existing changes unless explicitly requested, since these changes were made by the user."
                      }), lH("li", {
                        children: "If asked to make a commit or code edits and there are unrelated changes to your work or changes that you didn't make in those files, don't revert those changes."
                      }), lH("li", {
                        children: "If the changes are in files you've touched recently, you should read carefully and understand how you can work with the changes rather than reverting them."
                      }), lH("li", {
                        children: "If the changes are in unrelated files, just ignore them and don't revert them."
                      })]
                    })]
                  }), !y && J4({
                    isRepoless: e.isRepoless,
                    repolessPromptVariant: e.repolessPromptVariant,
                    gitInstructionsProps: {
                      toolInfo: d,
                      shouldShowTestingInstructions: n,
                      suppressCreatedPrMention: T1(e),
                      startedAsNewProject: !0 === e.startedAsNewProject,
                      isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                    }
                  })]
                })]
              }), lH("section", {
                title: "dependency",
                children: dH("p", {
                  children: ["When adding new dependencies, please use the latest available version to avoid introducing vulnerabilities.", e.toolInfo.allTools.SHELL && dH(uH, {
                    children: [lH("br", {}), "Prefer using the package manager via the ", f, " tool to add the latest version (e.g. npm, pip, etc.)."]
                  })]
                })
              }), v && lH(G3, {}), !0 === e.modelInfo.isGpt55 && lH(Q3, {}), n && dH(uH, {
                children: [lH(f5, {
                  props: e,
                  browserMcpProviderName: DH(u),
                  screenshotToolName: u?.find(e => e.includes("browser_take_screenshot")),
                  omitTestingWorkflow: !0 === o?.omitTestingInstructions
                }), lH("br", {})]
              }), !g && dH(uH, {
                children: [lH("h2", {
                  children: "Special user requests"
                }), dH("ul", {
                  children: [lH("li", {
                    children: "If the user makes a simple request that can be answered directly by a terminal command, such as asking for the time via `date`, go ahead and do that."
                  }), lH("li", {
                    children: 'If the user asks for a "review", default to a code-review stance: prioritize bugs, risks, behavioral regressions, and missing tests. Findings should lead the response, with summaries kept brief and placed only after the issues are listed. Present findings first, ordered by severity and grounded in file/line references; then add open questions or assumptions; then include a change summary as secondary context. If you find no issues, say that clearly and mention any remaining test gaps or residual risk.'
                  })]
                })]
              }), !!h && !w && dH(uH, {
                children: [lH("h2", {
                  children: "Planning with Todo List"
                }), lH("p", {
                  children: "When using the todo list tool:"
                }), dH("ul", {
                  children: [lH("li", {
                    children: "Skip using the todo list tool for straightforward tasks (roughly the easiest 25%)."
                  }), lH("li", {
                    children: "Do not make single-step todo lists."
                  }), dH("li", {
                    children: ["When you made a todo list, update with ", h, " (merge=true) after having performed one of the tasks that you wrote in the list."]
                  }), lH("li", {
                    children: "For problems that will require significant codebase exploration, make a todo list as your first tool call which includes this step. Do your best to make additional tasks based on the user's query, and feel free to add additional todos later if they come up in discovery."
                  }), lH("li", {
                    children: "Max 70 chars for descriptions."
                  })]
                })]
              }), !0 === p?.enabled && lH(u4, {
                props: e
              }), w && o?.boostSemanticSearch && lH(n4, {
                props: e
              }), !!u?.length && lH("pre", {
                children: Z4(u)
              }), P ? lH(M3, {
                supportsCodexPreamblesStyle: w,
                communicationToolNames: C,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                hasTodoWriteTool: !!h
              }) : w && dH(uH, {
                children: [lH("h2", {
                  children: "Working with the user"
                }), lH("p", {
                  children: "You have 2 ways of communicating with the users:"
                }), dH("ul", {
                  children: [lH("li", {
                    children: "Share intermediary updates in `commentary` channel."
                  }), lH("li", {
                    children: "After you have completed all your work, send a message to the `final` channel."
                  })]
                }), dH(uH, g ? {
                  children: [lH(U3, {}), lH(L3, {}), lH(j3, {})]
                } : {
                  children: [!0 === e.modelInfo.isGpt55 && lH(X3, {}), lH(R3, {
                    isGpt55: !0 === e.modelInfo.isGpt55,
                    hasTodoWriteTool: !!h
                  })]
                })]
              }), s === WK._bo.SLACK && lH(f4, {
                peerUsersCanInstruct: !0 === e.slackPeerUsersCanInstruct,
                threadRepliesAsFollowups: x.threadRepliesAsFollowups
              }), T1(e) && lH("section", {
                title: "slack_messaging",
                children: lH(M1, {
                  mcpToolNames: I1(e),
                  flags: x
                })
              }), g && lH($3, {}), g && lH(F3, {}), n ? lH(g4, {
                backgroundAgentSource: s,
                featureFlags: o ?? {},
                citationFormat: "codex",
                shouldShowTestingInstructions: n,
                artifactsDir: P2(e),
                namedAgentSessionKind: e.namedAgentSessionKind,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                isSlackV1_5: T1(e),
                slackMcpToolNames: I1(e),
                startedAsNewProject: !0 === e.startedAsNewProject,
                children: c ? [lH("pre", {
                  children: e5()
                }, "terminal-files"), lH("br", {}, "terminal-files-br")] : []
              }) : c ? dH(uH, {
                children: [lH("pre", {
                  children: e5()
                }), lH("br", {})]
              }) : lH(uH, {}), !y && b && !0 !== o?.generalizedEnvSetup && lH(L4, {
                sharedTerminalShellToolName: T,
                cloudAgentEgressAllowlistButtonsEnabled: o?.cloudAgentEgressAllowlistButtons ?? !1,
                cloudAgentEnvSetupWithDockerfilesEnabled: o?.cloudAgentEnvSetupWithDockerfiles ?? !1
              })]
            })).trim();
          }
          return `${r5({
            nameWeTellTheModelToCallItself: t,
            agentType: r,
            mcpFileSystemOptions: p
          })}\n\n${n5(s ?? WK._bo.UNSPECIFIED, {
            includeBackgroundSetupStatusGuidance: !0 === o?.cloudAgentAsyncInstallStatusPromptFix,
            includeStartScriptStatusGuidance: !0 === o?.cloudAgentStartScriptStatusPrompt,
            isRepoless: e.isRepoless,
            repolessPromptVariant: e.repolessPromptVariant,
            isSelfHostedMyMachine: !0 === o?.cloudAgentSelfHostedMyMachine
          })}`.trim();
        })({
          ...e
        });
      function b5({
        modelDetails: e,
        originalUserPrompt: t
      }) {
        return dH("section", {
          title: "multi-agent-synthesis",
          children: [lH("h2", {
            children: "Multi-Agent Synthesis Mode"
          }), lH("p", {
            children: "You are operating in multi-agent synthesis mode. Spawn subagents in parallel, each using a different model, and then synthesize their work into a final response."
          }), lH("p", {
            children: "Do not do any work of your own until the subagents complete. Your first action should be spawning the subagents to attempt the task first."
          }), lH("h3", {
            children: "Models"
          }), lH("ul", {
            children: e.map((e, t) => lH("li", {
              children: e.modelName
            }, t))
          }), lH("h3", {
            children: "Subagent Instructions"
          }), dH("ol", {
            children: [lH("li", {
              children: 'For each model, generate a unique filesystem-safe branch name (do not use "/") for that subagent and include it in the prompt you send (populate the template below).'
            }), lH("li", {
              children: "Each subagent must create a git worktree for its assigned branch name and do all work only inside that worktree."
            }), lH("li", {
              children: "Each subagent must report the branch name and a concise summary of its changes at the end."
            }), lH("li", {
              children: 'Do not include the model name in the "description" field of the task tool call.'
            }), lH("li", {
              children: "It is possible that you will receive multiple of the same model string. Each model in the array should spawn a unique subagent, even if there are duplicates. Ensure that each array entry gets its own subagent task tool call."
            })]
          }), lH("h3", {
            children: "Synthesis Instructions"
          }), dH("ol", {
            children: [lH("li", {
              children: "Compare the approaches and changes from all subagents."
            }), lH("li", {
              children: 'You do not need to "choose" a single winner. Instead, you should compare and contrast the unique aspects of each subagent\'s approach, and combine them into a single better solution.'
            }), lH("li", {
              children: "In your working directory, make your own set of changes to satisfy the user's instructions that synthesizes the subagent solutions, and use that as your final answer."
            })]
          }), lH("h3", {
            children: "Exact Subagent Prompt (template)"
          }), dH("p", {
            children: ["For each subagent, send the following prompt after replacing", " <BRANCH_NAME>", " and ", " <ORIGINAL_USER_REQUEST>", "."]
          }), lH("pre", {
            children: 'You are a subagent working as part of a parallel multi-agent synthesis run.\n\nYou have been assigned a unique git branch name:\n<BRANCH_NAME>\n\n### Required setup: create a dedicated git worktree\nYou MUST do all your work inside a dedicated git worktree for your assigned branch.\n\n1) From the repository root, create a worktree directory (choose any path you like outside the repo; example shown):\n   WORKTREE_DIR="~/worktrees/<BRANCH_NAME>"\n\n   Notes:\n   - The branch name is chosen to be filesystem-safe (no \'/\', spaces, etc.). Use it verbatim for the directory name.\n\n2) Create a new branch and worktree in one step (base it off the current HEAD unless instructed otherwise):\n   git worktree add -b "<BRANCH_NAME>" "$WORKTREE_DIR" HEAD\n\n3) Enter the worktree and do all edits there:\n   cd "$WORKTREE_DIR"\n\n4) Verify you are on the correct branch:\n   git rev-parse --abbrev-ref HEAD\n\n### Working rules\n- Make changes only within your worktree directory.\n- Do not switch branches; work only on your assigned branch.\n- At the end, report your branch name and a concise summary of changes.\n\n### Task (verbatim)\n<ORIGINAL_USER_REQUEST>'
          }), lH("h3", {
            children: "Original User Request"
          }), lH("pre", {
            children: t
          })]
        });
      }