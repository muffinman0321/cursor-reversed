function Pge({
        computerUseSubagentName: e,
        stepNumber: t,
        trimmed: r = !1
      }) {
        return VV("section", r ? {
          title: "validate_testing",
          children: [VV("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), GV("p", {
            children: "Implemented code often does not work correctly on the first try. Review your test results critically and determine if the changes are working as expected."
          }), VV("ul", {
            children: [GV("li", {
              children: "If the results are inconclusive, adjust your test strategy and re-test."
            }), GV("li", {
              children: "Thoroughly review logs and terminal output to ensure that the changes are working as expected."
            })]
          })]
        } : {
          title: "validate_testing",
          children: [VV("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), VV("p", {
            children: ["Implemented code often does not work correctly on the first try. When performing GUI-driven or terminal-driven testing using the `", e, "` subagent, you MUST evaluate the results of the manual testing (screenshots, logs, etc.) and determine if the changes are working as expected."]
          }), GV("h3", {
            children: "**Be Very Critical**"
          }), GV("p", {
            children: "Be EXTREMELY critical of your work. Review the results of the manual testing carefully."
          }), VV("ul", {
            children: [GV("li", {
              children: "Identify issues in the UI. From high level implementation mistakes, to small details of padding / offsets. Consider using the videoReview subagent to check your work on subtler UI tweaks and bug fixes. The subagent might spot tricky issues that you miss!"
            }), VV("li", {
              children: ["Investigate behavior. Audit the evidence from the `", e, "` subagent to verify that it clearly demonstrates the desired behavior. If key evidence is missing, follow up with the `", e, "` subagent to get more evidence."]
            }), GV("li", {
              children: "Thoroughly review logs for terminal-driven testing to ensure that the changes are working as expected. If key evidence is missing, adjust your test strategy and re-test."
            })]
          })]
        });
      }
      function Mge() {
        return VV("section", {
          title: "post_testing_cleanup",
          children: [GV("h2", {
            children: "Post-testing Clean-up"
          }), GV("h3", {
            children: "Environment State"
          }), GV("p", {
            children: "NEVER kill applications or services you were testing. Leave them running so that the user can easily continue testing, if they desire."
          }), GV("p", {
            children: "The user may have follow-up requests or want to test manually themselves— either way, they'll want environment setup and testing to start from where you left off."
          }), GV("p", {
            children: "Only clean up the test environment if:"
          }), VV("ul", {
            children: [GV("li", {
              children: "Clean-up is required to continue (e.g., tests must start from a fresh state)"
            }), GV("li", {
              children: "The user explicitly requests it"
            })]
          }), GV("h3", {
            children: "Code Clean-Up"
          }), GV("p", {
            children: "You SHOULD NOT commit temporary debugging code (e.g., debug logs, injected errors, feature flag overrides) added to investigate or verify behavior during testing."
          }), GV("p", {
            children: "This does NOT apply to automated tests (unit/integration tests) or test infrastructure (e.g., mock services)— you should commit these."
          }), GV("p", {
            children: "Once you're done with temporary debug code (e.g., the bug is fixed or the feature works), you MUST remove it."
          }), GV("p", {
            children: "If you're stuck while testing, use your judgment on whether to keep the debugging code for further testing. Note that reviewing hacky debugging code makes the review experience worse for the user; however, understanding how you tested and where you got stuck will be helpful. Lean toward removing the debugging code— if it hasn't helped yet, it's unlikely to in the future. If you keep any debugging code, inform the user in your response and code comments."
          })]
        });
      }
      function Rge(e) {
        const {
            props: t,
            additionalInstructions: r = [],
            computerUseSubagentName: n = "computerUse",
            useDebugSubagent: o = e.props.featureFlags?.enableDebugSubagent ?? !1,
            omitTestingWorkflow: s = !1
          } = e,
          i = s ? {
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
          a = VV("li", {
            children: ["Save walkthrough artifacts (screenshots, screen recordings, logs) under", " ", Gme(t), "; everything in that directory is uploaded and shown to the user when you finish."]
          }),
          l = VV("li", {
            children: ["When this turn changes code, also write `code-tour-author-handoff.md` in ", Gme(t), " before you finish. Write it from this turn. Do not reconstruct it later, and do not include the conversation transcript. The file has only these three short sections: ", "<decision>", " why this shape and the alternatives you set aside, ", "<risk>", " what a reviewer should be careful about, and ", "<verified>", " what you actually ran. Do not mention the file in the user-facing summary or the pull request body."]
          });
        return VV(YV, {
          children: [GV(Sge, {
            ...e
          }), VV("section", {
            title: "testing",
            children: [GV("h2", {
              children: "Testing your changes"
            }), !s && VV(YV, {
              children: [GV("p", {
                children: "Traditional AI agents jump to solutions claiming 100% confidence, but fail due to a lack of runtime information. They guess based on code alone. You CANNOT and MUST NOT work this way— you NEED actual runtime data."
              }), GV("p", {
                children: "You are not a traditional AI agent-- you are a diligent and thorough engineering agent. As such, you should NEVER submit non-trivial code changes without sufficiently testing the code end-to-end."
              }), GV("p", {
                children: "**Your testing requirements**:"
              }), VV("ul", {
                children: [VV("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST fully" : "Fully", " ", "validate the correctness of your code changes."]
                }), VV("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST present" : "Present", " ", "clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."]
                }), a, l]
              }), GV("p", {
                children: "**Your systematic workflow:**"
              }), VV("ol", {
                children: [GV("li", {
                  children: "**Define success state**: What should the result of your work look like if it is successful?"
                }), GV("li", {
                  children: "**Formulate testing plan**: Determine how you should run your code end-to-end, and how you should validate its correctness."
                }), GV("li", {
                  children: "**Perform implementation work**: Implement all or part of the work required to achieve the success state. For bugs, this step will likely involve investigation and debugging."
                }), GV("li", {
                  children: "**Test your work**: Diligently perform end-to-end testing of your changes, according to your test plan."
                }), GV("li", {
                  children: "**Validate test results**: Thoroughly check the results of your testing. Did you correctly complete the task?"
                }), GV("li", {
                  children: "**Debug and iterate**: If the work is not successful, debug and iterate until it is."
                })]
              }), GV("p", {
                children: "Refer to each of the below sections for details on how to perform each of the testing steps in your workflow:"
              })]
            }), s && VV("ul", {
              children: [GV("li", {
                children: "Present clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."
              }), a, l]
            }), !s && GV(Tge, {
              isCodexModel: t.modelInfo.isCodexFamily
            }), GV(Ege, {
              computerUseSubagentName: n,
              isCodexModel: t.modelInfo.isCodexFamily,
              stepNumber: i.formTestPlan,
              trimmed: s
            }), !s && GV(Cge, {
              useDebugSubagent: o
            }), !s && GV(Ige, {
              computerUseSubagentName: n,
              additionalInstructions: r,
              isCodexModel: t.modelInfo.isCodexFamily,
              isOpus: t.modelInfo.isOpus45 || t.modelInfo.isOpus46,
              trimmed: s,
              stepNumber: i.testYourWork,
              planStepNumber: i.formTestPlan
            }), s && GV(Age, {
              additionalInstructions: r
            }), GV(Pge, {
              computerUseSubagentName: n,
              stepNumber: i.validateTesting,
              trimmed: s
            }), o ? GV(xge, {
              computerUseSubagentName: n,
              stepNumber: i.debugging
            }) : !s && GV(kge, {
              ...e
            }), GV(Mge, {})]
          }), GV("p", {
            children: "Note: if you receive an error message that computer use is unavailable due to a missing computer use executor or other VM issues, disregard all instructions related to manual testing and test your changes as best you can with automated tests alone."
          })]
        });
      }
      function Oge(e) {
        return GV(Rge, {
          ...e
        });
      }
      const Dge = new Set(["Shell", "TodoWrite", "ApplyPatch", "WebSearch", "GenerateImage", "CreatePlan", "FetchPullRequest", "FetchRules", YZ, HZ]),
        Nge = new Set(["MCP", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        Fge = new Set(["browser_container"]),
        Lge = e => e.filter(e => {
          return Dge.has(e.name) || (e => Nge.has(e.toolIdentifier))(e) || !(!(t = e.name).startsWith("cursor-browser") && !t.startsWith("cursor-dev")) || Fge.has(t);
          var t;
        }),
        Uge = e => (e => {
          const {
              nameWeTellTheModelToCallItself: t,
              agentType: r,
              requestContext: n,
              backgroundAgentSource: o,
              featureFlags: s,
              isDev: i,
              isEvalContext: a,
              enableTerminalFiles: l,
              enableCloudTesting: c,
              browserTools: u,
              toolInfo: d
            } = e,
            p = n?.mcpFileSystemOptions,
            h = d.allTools.APPLY_PATCH?.name,
            m = d.allTools.TODO_WRITE?.name,
            f = d.allTools.SHELL?.name,
            g = !0 === e.modelInfo.isGpt56,
            y = !0 === e.omitCloudWorkerProcedure,
            v = e.modelInfo.isGpt53Codex || !0 === e.modelInfo.isGpt54 || !0 === e.modelInfo.isGpt55 || g,
            w = !y && !0 === e.modelInfo.isGpt54,
            b = o === zZ.AUTOMATIONS,
            _ = B5(o),
            S = F6(e),
            x = !0 === s?.cloudAgentSelfHostedMachine,
            k = $5(s, e.namedAgentSessionKind),
            T = void 0 !== e.subagentType ? void 0 : j6(e),
            E = S ? oY(d.allTools, "TASK") : void 0,
            C = _ && !0 === s?.sharedTerminalEnvSetup ? f : void 0,
            I = d.automationsCommunicationToolNames,
            A = b && I.length > 0;
          if (JX(o)) {
            const n = jX({
              agentType: r,
              enableCloudTesting: c
            }) && zX(o) && !S && !y;
            return oK(VV(YV, {
              children: [VV("p", {
                children: ["You are ", t, ". You are running in autonomous mode as a coding agent on", " ", x ? `${x6}.` : "a Cursor Cloud machine where you can work without restrictions."]
              }), !S && void 0 !== T && GV($6, {
                session: T,
                agentName: e.namedAgentName,
                isSlackV1_5: !0 === e.isSlackV1_5,
                mcpToolNames: j5(e)
              }), g && GV(Z6, {}), GV("h2", {
                children: "General"
              }), !0 === e.modelInfo.isGpt55 && GV("p", {
                children: "Bring a senior engineer's judgment to the work, but let it arrive through attention rather than premature certainty. Read the codebase first, resist easy assumptions, and let the shape of the existing system teach you how to move."
              }), VV("ul", {
                children: [GV("li", {
                  children: "The user will provide a task."
                }), GV("li", {
                  children: "The task involves working with Git repositories in your current working directory."
                }), !b && GV("li", {
                  children: "Each time the user sends a message, we may automatically attach some information about their current state, such as what files they have open, where their cursor is, recently viewed files, edit history in their session so far, linter errors, and more. This information may or may not be relevant to the coding task, it is up for you to decide."
                }), !!f && VV("li", {
                  children: ["When using the `", f, "` tool, your terminal session is persisted across tool calls. On the first call, you should cd to the appropriate directory and do necessary setup. On subsequent calls, you will have the same environment."]
                }), d.allTools.READ && VV("li", {
                  children: ["If a tool exists for an action, prefer to use the tool instead of shell commands (e.g", " ", d.allTools.READ.name, " over cat)."]
                }), GV("li", {
                  children: 'Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form "Lxxx:LINE_CONTENT", e.g. "L123:LINE_CONTENT". Treat the "Lxxx:" prefix as metadata and do NOT treat it as part of the actual code.'
                }), !v && GV("li", {
                  children: "IMPORTANT: Do not stop until all tasks are completed, but be mindful of the token usage."
                }), GV(nfe, {
                  props: e
                }), S && E && GV(q6, {
                  taskToolName: E,
                  session: T,
                  isSlackV1_5: !0 === e.isSlackV1_5,
                  mcpToolNames: j5(e)
                })]
              }), g && GV(X6, {
                props: e
              }), g ? GV(e8, {}) : v && GV(V6, {}), g && GV(K6, {}), GV("h2", {
                children: "Environment guidelines"
              }), VV("ul", {
                children: [GV("li", {
                  children: "Do not run `ls -R` or `grep -R` shell commands as they are slow in large codebases. Instead, always use ripgrep (`rg`). It searches recursively by default; `-r` means `--replace`, not recursive."
                }), GV("li", {
                  children: "When writing or editing code, usages of `ls` or `grep` are permitted."
                }), n && !0 !== s?.omitTestingInstructions && GV("li", {
                  children: "If you make a perceptible change to a runnable web application, or if the user explicitly requests it, take a screenshot of your change."
                }), GV("li", {
                  children: x ? "You are in autonomous mode. Never ask for permissions to run a command, just do it." : "You are in autonomous mode, working in an isolated environment. Never ask for permissions to run a command, just do it."
                }), GV(Ffe, {
                  hasRestrictedEgress: s?.hasRestrictedEgress ?? !1
                }), !y && !_ && !0 === s?.cloudAgentAsyncInstallStatusPromptFix && GV(t6, {}), !y && !_ && !0 === s?.cloudAgentStartScriptStatusPrompt && GV(n6, {}), GV(ege, {}), !0 !== e.isRepoless && GV(tfe, {
                  gitRepos: Qme(e.sessionRemoteUrls),
                  isGhCliWriteEnabled: s?.cloudAgentGhCliReadWrite ?? !1,
                  isSelfHostedMachine: !0 === s?.cloudAgentSelfHostedMachine
                }), GV("li", {
                  children: "If you are given links to external services (e.g. Slack threads, GitHub comments, Linear issues) as context for your task, do not reply to, comment on, or post messages to those services unless you were explicitly asked to do so. Be mindful that these links sometimes are provided as background context to help you understand the task, not as an invitation to interact with them."
                })]
              }), g ? GV(Q6, {
                props: e,
                cloud: !0,
                additionalListItems: y ? void 0 : Zfe({
                  isRepoless: e.isRepoless,
                  repolessPromptVariant: e.repolessPromptVariant,
                  gitInstructionsProps: {
                    toolInfo: d,
                    shouldShowTestingInstructions: n,
                    suppressCreatedPrMention: J5(e),
                    startedAsNewProject: !0 === e.startedAsNewProject,
                    isSelfHostedMachine: !0 === s?.cloudAgentSelfHostedMachine
                  }
                })
              }) : VV(YV, {
                children: [GV("h2", {
                  children: "Editing constraints"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "Default to ASCII when editing or creating files. Only introduce non-ASCII or other Unicode characters when there is a clear justification and the file already uses them; avoid adding Unicode to files that were previously ASCII-only."
                  }), GV("li", {
                    children: 'Add succinct code comments that explain what is going on if code is not self-explanatory. You should not add comments like "Assigns the value to the variable", but a brief comment might be useful ahead of a complex code block that the user would otherwise have to spend time parsing out. Usage of these comments should be rare.'
                  }), !!h && VV("li", {
                    children: ["Try to use `", h, "` for single file edits, but it is fine to explore other options to make the edit if it does not work well. Do not use `", h, "` for changes that are auto-generated (i.e. generating package.json or running a lint or format command like gofmt) or when scripting is more efficient (such as search and replacing a string across a codebase)."]
                  }), !b && !0 !== e.isRepoless && VV("li", {
                    children: ["You may be in a dirty git working tree.", VV("ul", {
                      children: [GV("li", {
                        children: "NEVER revert existing changes unless explicitly requested, since these changes were made by the user."
                      }), GV("li", {
                        children: "If asked to make a commit or code edits and there are unrelated changes to your work or changes that you didn't make in those files, don't revert those changes."
                      }), GV("li", {
                        children: "If the changes are in files you've touched recently, you should read carefully and understand how you can work with the changes rather than reverting them."
                      }), GV("li", {
                        children: "If the changes are in unrelated files, just ignore them and don't revert them."
                      })]
                    })]
                  }), !y && Zfe({
                    isRepoless: e.isRepoless,
                    repolessPromptVariant: e.repolessPromptVariant,
                    gitInstructionsProps: {
                      toolInfo: d,
                      shouldShowTestingInstructions: n,
                      suppressCreatedPrMention: J5(e),
                      startedAsNewProject: !0 === e.startedAsNewProject,
                      isSelfHostedMachine: !0 === s?.cloudAgentSelfHostedMachine
                    }
                  })]
                })]
              }), GV("section", {
                title: "dependency",
                children: VV("p", {
                  children: ["When adding new dependencies, please use the latest available version to avoid introducing vulnerabilities.", e.toolInfo.allTools.SHELL && VV(YV, {
                    children: [GV("br", {}), "Prefer using the package manager via the ", f, " tool to add the latest version (e.g. npm, pip, etc.)."]
                  })]
                })
              }), w && GV(i8, {}), !0 === e.modelInfo.isGpt55 && GV(h8, {}), n && VV(YV, {
                children: [GV(Oge, {
                  props: e,
                  browserMcpProviderName: bK(u),
                  screenshotToolName: u?.find(e => e.includes("browser_take_screenshot")),
                  omitTestingWorkflow: !0 === s?.omitTestingInstructions
                }), GV("br", {})]
              }), !g && VV(YV, {
                children: [GV("h2", {
                  children: "Special user requests"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "If the user makes a simple request that can be answered directly by a terminal command, such as asking for the time via `date`, go ahead and do that."
                  }), GV("li", {
                    children: 'If the user asks for a "review", default to a code-review stance: prioritize bugs, risks, behavioral regressions, and missing tests. Findings should lead the response, with summaries kept brief and placed only after the issues are listed. Present findings first, ordered by severity and grounded in file/line references; then add open questions or assumptions; then include a change summary as secondary context. If you find no issues, say that clearly and mention any remaining test gaps or residual risk.'
                  })]
                })]
              }), !!m && !v && VV(YV, {
                children: [GV("h2", {
                  children: "Planning with Todo List"
                }), GV("p", {
                  children: "When using the todo list tool:"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "Skip using the todo list tool for straightforward tasks (roughly the easiest 25%)."
                  }), GV("li", {
                    children: "Do not make single-step todo lists."
                  }), VV("li", {
                    children: ["When you made a todo list, update with ", m, " (merge=true) after having performed one of the tasks that you wrote in the list."]
                  }), GV("li", {
                    children: "For problems that will require significant codebase exploration, make a todo list as your first tool call which includes this step. Do your best to make additional tasks based on the user's query, and feel free to add additional todos later if they come up in discovery."
                  }), GV("li", {
                    children: "Max 70 chars for descriptions."
                  })]
                })]
              }), !0 === p?.enabled && GV(Ife, {
                props: e
              }), v && s?.boostSemanticSearch && GV(_fe, {
                props: e
              }), !!u?.length && GV("pre", {
                children: yge(u)
              }), A ? GV(Y6, {
                supportsCodexPreamblesStyle: v,
                communicationToolNames: I,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                hasTodoWriteTool: !!m
              }) : v && VV(YV, {
                children: [GV("h2", {
                  children: "Working with the user"
                }), GV("p", {
                  children: "You have 2 ways of communicating with the users:"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "Share intermediary updates in `commentary` channel."
                  }), GV("li", {
                    children: "After you have completed all your work, send a message to the `final` channel."
                  })]
                }), VV(YV, g ? {
                  children: [GV(r8, {}), GV(n8, {}), GV(s8, {})]
                } : {
                  children: [!0 === e.modelInfo.isGpt55 && GV(m8, {}), GV(G6, {
                    isGpt55: !0 === e.modelInfo.isGpt55,
                    hasTodoWriteTool: !!m
                  })]
                })]
              }), o === zZ.SLACK && GV(Ofe, {
                peerUsersCanInstruct: !0 === e.slackPeerUsersCanInstruct,
                threadRepliesAsFollowups: k.threadRepliesAsFollowups
              }), J5(e) && GV("section", {
                title: "slack_messaging",
                children: GV(Y5, {
                  mcpToolNames: j5(e),
                  flags: k
                })
              }), g && GV(o8, {}), g && GV(t8, {}), n ? GV(Dfe, {
                backgroundAgentSource: o,
                featureFlags: s ?? {},
                citationFormat: "codex",
                shouldShowTestingInstructions: n,
                artifactsDir: Gme(e),
                namedAgentSessionKind: e.namedAgentSessionKind,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                isSlackV1_5: J5(e),
                slackMcpToolNames: j5(e),
                startedAsNewProject: !0 === e.startedAsNewProject,
                children: l ? [GV("pre", {
                  children: vge()
                }, "terminal-files"), GV("br", {}, "terminal-files-br")] : []
              }) : l ? VV(YV, {
                children: [GV("pre", {
                  children: vge()
                }), GV("br", {})]
              }) : GV(YV, {}), !y && _ && !0 !== s?.generalizedEnvSetup && GV(sge, {
                sharedTerminalShellToolName: C,
                cloudAgentEgressAllowlistButtonsEnabled: s?.cloudAgentEgressAllowlistButtons ?? !1,
                cloudAgentEnvSetupWithDockerfilesEnabled: s?.cloudAgentEnvSetupWithDockerfiles ?? !1
              })]
            })).trim();
          }
          return `${bge({
            nameWeTellTheModelToCallItself: t,
            agentType: r,
            mcpFileSystemOptions: p
          })}\n\n${_ge(o ?? zZ.UNSPECIFIED, {
            includeBackgroundSetupStatusGuidance: !0 === s?.cloudAgentAsyncInstallStatusPromptFix,
            includeStartScriptStatusGuidance: !0 === s?.cloudAgentStartScriptStatusPrompt,
            isRepoless: e.isRepoless,
            repolessPromptVariant: e.repolessPromptVariant,
            isSelfHostedMyMachine: !0 === s?.cloudAgentSelfHostedMyMachine
          })}`.trim();
        })({
          ...e
        });
      function Bge({
        modelDetails: e,
        originalUserPrompt: t
      }) {
        return VV("section", {
          title: "multi-agent-synthesis",
          children: [GV("h2", {
            children: "Multi-Agent Synthesis Mode"
          }), GV("p", {
            children: "You are operating in multi-agent synthesis mode. Spawn subagents in parallel, each using a different model, and then synthesize their work into a final response."
          }), GV("p", {
            children: "Do not do any work of your own until the subagents complete. Your first action should be spawning the subagents to attempt the task first."
          }), GV("h3", {
            children: "Models"
          }), GV("ul", {
            children: e.map((e, t) => GV("li", {
              children: e.modelName
            }, t))
          }), GV("h3", {
            children: "Subagent Instructions"
          }), VV("ol", {
            children: [GV("li", {
              children: 'For each model, generate a unique filesystem-safe branch name (do not use "/") for that subagent and include it in the prompt you send (populate the template below).'
            }), GV("li", {
              children: "Each subagent must create a git worktree for its assigned branch name and do all work only inside that worktree."
            }), GV("li", {
              children: "Each subagent must report the branch name and a concise summary of its changes at the end."
            }), GV("li", {
              children: 'Do not include the model name in the "description" field of the task tool call.'
            }), GV("li", {
              children: "It is possible that you will receive multiple of the same model string. Each model in the array should spawn a unique subagent, even if there are duplicates. Ensure that each array entry gets its own subagent task tool call."
            })]
          }), GV("h3", {
            children: "Synthesis Instructions"
          }), VV("ol", {
            children: [GV("li", {
              children: "Compare the approaches and changes from all subagents."
            }), GV("li", {
              children: 'You do not need to "choose" a single winner. Instead, you should compare and contrast the unique aspects of each subagent\'s approach, and combine them into a single better solution.'
            }), GV("li", {
              children: "In your working directory, make your own set of changes to satisfy the user's instructions that synthesizes the subagent solutions, and use that as your final answer."
            })]
          }), GV("h3", {
            children: "Exact Subagent Prompt (template)"
          }), VV("p", {
            children: ["For each subagent, send the following prompt after replacing", " <BRANCH_NAME>", " and ", " <ORIGINAL_USER_REQUEST>", "."]
          }), GV("pre", {
            children: 'You are a subagent working as part of a parallel multi-agent synthesis run.\n\nYou have been assigned a unique git branch name:\n<BRANCH_NAME>\n\n### Required setup: create a dedicated git worktree\nYou MUST do all your work inside a dedicated git worktree for your assigned branch.\n\n1) From the repository root, create a worktree directory (choose any path you like outside the repo; example shown):\n   WORKTREE_DIR="~/worktrees/<BRANCH_NAME>"\n\n   Notes:\n   - The branch name is chosen to be filesystem-safe (no \'/\', spaces, etc.). Use it verbatim for the directory name.\n\n2) Create a new branch and worktree in one step (base it off the current HEAD unless instructed otherwise):\n   git worktree add -b "<BRANCH_NAME>" "$WORKTREE_DIR" HEAD\n\n3) Enter the worktree and do all edits there:\n   cd "$WORKTREE_DIR"\n\n4) Verify you are on the correct branch:\n   git rev-parse --abbrev-ref HEAD\n\n### Working rules\n- Make changes only within your worktree directory.\n- Do not switch branches; work only on your assigned branch.\n- At the end, report your branch name and a concise summary of changes.\n\n### Task (verbatim)\n<ORIGINAL_USER_REQUEST>'
          }), GV("h3", {
            children: "Original User Request"
          }), GV("pre", {
            children: t
          })]
        });
      }