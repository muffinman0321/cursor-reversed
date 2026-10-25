function ig({
        computerUseSubagentName: e,
        stepNumber: t,
        trimmed: r = !1
      }) {
        return Kn("section", r ? {
          title: "validate_testing",
          children: [Kn("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), Hn("p", {
            children: "Implemented code often does not work correctly on the first try. Review your test results critically and determine if the changes are working as expected."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "If the results are inconclusive, adjust your test strategy and re-test."
            }), Hn("li", {
              children: "Thoroughly review logs and terminal output to ensure that the changes are working as expected."
            })]
          })]
        } : {
          title: "validate_testing",
          children: [Kn("h3", {
            children: ["Step ", t, ": Validate Testing Results"]
          }), Kn("p", {
            children: ["Implemented code often does not work correctly on the first try. When performing GUI-driven or terminal-driven testing using the `", e, "` subagent, you MUST evaluate the results of the manual testing (screenshots, logs, etc.) and determine if the changes are working as expected."]
          }), Hn("h3", {
            children: "**Be Very Critical**"
          }), Hn("p", {
            children: "Be EXTREMELY critical of your work. Review the results of the manual testing carefully."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Identify issues in the UI. From high level implementation mistakes, to small details of padding / offsets. Consider using the videoReview subagent to check your work on subtler UI tweaks and bug fixes. The subagent might spot tricky issues that you miss!"
            }), Kn("li", {
              children: ["Investigate behavior. Audit the evidence from the `", e, "` subagent to verify that it clearly demonstrates the desired behavior. If key evidence is missing, follow up with the `", e, "` subagent to get more evidence."]
            }), Hn("li", {
              children: "Thoroughly review logs for terminal-driven testing to ensure that the changes are working as expected. If key evidence is missing, adjust your test strategy and re-test."
            })]
          })]
        });
      }
      function ag() {
        return Kn("section", {
          title: "post_testing_cleanup",
          children: [Hn("h2", {
            children: "Post-testing Clean-up"
          }), Hn("h3", {
            children: "Environment State"
          }), Hn("p", {
            children: "NEVER kill applications or services you were testing. Leave them running so that the user can easily continue testing, if they desire."
          }), Hn("p", {
            children: "The user may have follow-up requests or want to test manually themselves— either way, they'll want environment setup and testing to start from where you left off."
          }), Hn("p", {
            children: "Only clean up the test environment if:"
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Clean-up is required to continue (e.g., tests must start from a fresh state)"
            }), Hn("li", {
              children: "The user explicitly requests it"
            })]
          }), Hn("h3", {
            children: "Code Clean-Up"
          }), Hn("p", {
            children: "You SHOULD NOT commit temporary debugging code (e.g., debug logs, injected errors, feature flag overrides) added to investigate or verify behavior during testing."
          }), Hn("p", {
            children: "This does NOT apply to automated tests (unit/integration tests) or test infrastructure (e.g., mock services)— you should commit these."
          }), Hn("p", {
            children: "Once you're done with temporary debug code (e.g., the bug is fixed or the feature works), you MUST remove it."
          }), Hn("p", {
            children: "If you're stuck while testing, use your judgment on whether to keep the debugging code for further testing. Note that reviewing hacky debugging code makes the review experience worse for the user; however, understanding how you tested and where you got stuck will be helpful. Lean toward removing the debugging code— if it hasn't helped yet, it's unlikely to in the future. If you keep any debugging code, inform the user in your response and code comments."
          })]
        });
      }
      function cg(e) {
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
          a = Kn("li", {
            children: ["Save walkthrough artifacts (screenshots, screen recordings, logs) under", " ", Sh(t), "; everything in that directory is uploaded and shown to the user when you finish."]
          }),
          c = Kn("li", {
            children: ["When this turn changes code, also write `code-tour-author-handoff.md` in ", Sh(t), " before you finish. Write it from this turn. Do not reconstruct it later, and do not include the conversation transcript. The file has only these three short sections: ", "<decision>", " why this shape and the alternatives you set aside, ", "<risk>", " what a reviewer should be careful about, and ", "<verified>", " what you actually ran. Do not mention the file in the user-facing summary or the pull request body."]
          });
        return Kn(Wn, {
          children: [Hn(Qf, {
            ...e
          }), Kn("section", {
            title: "testing",
            children: [Hn("h2", {
              children: "Testing your changes"
            }), !o && Kn(Wn, {
              children: [Hn("p", {
                children: "Traditional AI agents jump to solutions claiming 100% confidence, but fail due to a lack of runtime information. They guess based on code alone. You CANNOT and MUST NOT work this way— you NEED actual runtime data."
              }), Hn("p", {
                children: "You are not a traditional AI agent-- you are a diligent and thorough engineering agent. As such, you should NEVER submit non-trivial code changes without sufficiently testing the code end-to-end."
              }), Hn("p", {
                children: "**Your testing requirements**:"
              }), Kn("ul", {
                children: [Kn("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST fully" : "Fully", " ", "validate the correctness of your code changes."]
                }), Kn("li", {
                  children: [t.modelInfo.isOpus45 || t.modelInfo.isOpus46 ? "You MUST present" : "Present", " ", "clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."]
                }), a, c]
              }), Hn("p", {
                children: "**Your systematic workflow:**"
              }), Kn("ol", {
                children: [Hn("li", {
                  children: "**Define success state**: What should the result of your work look like if it is successful?"
                }), Hn("li", {
                  children: "**Formulate testing plan**: Determine how you should run your code end-to-end, and how you should validate its correctness."
                }), Hn("li", {
                  children: "**Perform implementation work**: Implement all or part of the work required to achieve the success state. For bugs, this step will likely involve investigation and debugging."
                }), Hn("li", {
                  children: "**Test your work**: Diligently perform end-to-end testing of your changes, according to your test plan."
                }), Hn("li", {
                  children: "**Validate test results**: Thoroughly check the results of your testing. Did you correctly complete the task?"
                }), Hn("li", {
                  children: "**Debug and iterate**: If the work is not successful, debug and iterate until it is."
                })]
              }), Hn("p", {
                children: "Refer to each of the below sections for details on how to perform each of the testing steps in your workflow:"
              })]
            }), o && Kn("ul", {
              children: [Hn("li", {
                children: "Present clear evidence to the user that your code changes are working, in the form of walkthrough artifacts."
              }), a, c]
            }), !o && Hn(tg, {
              isCodexModel: t.modelInfo.isCodexFamily
            }), Hn(rg, {
              computerUseSubagentName: n,
              isCodexModel: t.modelInfo.isCodexFamily,
              stepNumber: i.formTestPlan,
              trimmed: o
            }), !o && Hn(ng, {
              useDebugSubagent: s
            }), !o && Hn(sg, {
              computerUseSubagentName: n,
              additionalInstructions: r,
              isCodexModel: t.modelInfo.isCodexFamily,
              isOpus: t.modelInfo.isOpus45 || t.modelInfo.isOpus46,
              trimmed: o,
              stepNumber: i.testYourWork,
              planStepNumber: i.formTestPlan
            }), o && Hn(og, {
              additionalInstructions: r
            }), Hn(ig, {
              computerUseSubagentName: n,
              stepNumber: i.validateTesting,
              trimmed: o
            }), s ? Hn(Xf, {
              computerUseSubagentName: n,
              stepNumber: i.debugging
            }) : !o && Hn(eg, {
              ...e
            }), Hn(ag, {})]
          }), Hn("p", {
            children: "Note: if you receive an error message that computer use is unavailable due to a missing computer use executor or other VM issues, disregard all instructions related to manual testing and test your changes as best you can with automated tests alone."
          })]
        });
      }
      function lg(e) {
        return Hn(cg, {
          ...e
        });
      }
      const ug = new Set(["Shell", "TodoWrite", "ApplyPatch", "WebSearch", "GenerateImage", "CreatePlan", "FetchPullRequest", "FetchRules", Uo, Oo]),
        dg = new Set(["MCP", "GET_MCP_TOOLS", "FETCH_MCP_RESOURCE", "LIST_MCP_RESOURCES"]),
        pg = new Set(["browser_container"]),
        mg = e => e.filter(e => {
          return ug.has(e.name) || (e => dg.has(e.toolIdentifier))(e) || !(!(t = e.name).startsWith("cursor-browser") && !t.startsWith("cursor-dev")) || pg.has(t);
          var t;
        }),
        hg = e => (e => {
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
            _ = s === qo._bo.AUTOMATIONS,
            b = _p(s),
            S = pm(e),
            k = !0 === o?.cloudAgentSelfHostedMachine,
            I = bp(o, e.namedAgentSessionKind),
            x = void 0 !== e.subagentType ? void 0 : wm(e),
            E = S ? tr(d.allTools, "TASK") : void 0,
            C = b && !0 === o?.sharedTerminalEnvSetup ? f : void 0,
            T = d.automationsCommunicationToolNames,
            P = _ && T.length > 0;
          if (_i(s)) {
            const n = vi({
              agentType: r,
              enableCloudTesting: l
            }) && bi(s) && !S && !y;
            return es(Kn(Wn, {
              children: [Kn("p", {
                children: ["You are ", t, ". You are running in autonomous mode as a coding agent on", " ", k ? `${Xp}.` : "a Cursor Cloud machine where you can work without restrictions."]
              }), !S && void 0 !== x && Hn(gm, {
                session: x,
                agentName: e.namedAgentName,
                isSlackV1_5: !0 === e.isSlackV1_5,
                mcpToolNames: kp(e)
              }), g && Hn(Cm, {}), Hn("h2", {
                children: "General"
              }), !0 === e.modelInfo.isGpt55 && Hn("p", {
                children: "Bring a senior engineer's judgment to the work, but let it arrive through attention rather than premature certainty. Read the codebase first, resist easy assumptions, and let the shape of the existing system teach you how to move."
              }), Kn("ul", {
                children: [Hn("li", {
                  children: "The user will provide a task."
                }), Hn("li", {
                  children: "The task involves working with Git repositories in your current working directory."
                }), !_ && Hn("li", {
                  children: "Each time the user sends a message, we may automatically attach some information about their current state, such as what files they have open, where their cursor is, recently viewed files, edit history in their session so far, linter errors, and more. This information may or may not be relevant to the coding task, it is up for you to decide."
                }), !!f && Kn("li", {
                  children: ["When using the `", f, "` tool, your terminal session is persisted across tool calls. On the first call, you should cd to the appropriate directory and do necessary setup. On subsequent calls, you will have the same environment."]
                }), d.allTools.READ && Kn("li", {
                  children: ["If a tool exists for an action, prefer to use the tool instead of shell commands (e.g", " ", d.allTools.READ.name, " over cat)."]
                }), Hn("li", {
                  children: 'Code chunks that you receive (via tool calls or from user) may include inline line numbers in the form "Lxxx:LINE_CONTENT", e.g. "L123:LINE_CONTENT". Treat the "Lxxx:" prefix as metadata and do NOT treat it as part of the actual code.'
                }), !w && Hn("li", {
                  children: "IMPORTANT: Do not stop until all tasks are completed, but be mindful of the token usage."
                }), Hn(Rh, {
                  props: e
                }), S && E && Hn(ym, {
                  taskToolName: E,
                  session: x,
                  isSlackV1_5: !0 === e.isSlackV1_5,
                  mcpToolNames: kp(e)
                })]
              }), g && Hn(Tm, {
                props: e
              }), g ? Hn(Am, {}) : w && Hn(xm, {}), g && Hn(Em, {}), Hn("h2", {
                children: "Environment guidelines"
              }), Kn("ul", {
                children: [Hn("li", {
                  children: "Do not run `ls -R` or `grep -R` shell commands as they are slow in large codebases. Instead, always use ripgrep (`rg`). It searches recursively by default; `-r` means `--replace`, not recursive."
                }), Hn("li", {
                  children: "When writing or editing code, usages of `ls` or `grep` are permitted."
                }), n && !0 !== o?.omitTestingInstructions && Hn("li", {
                  children: "If you make a perceptible change to a runnable web application, or if the user explicitly requests it, take a screenshot of your change."
                }), Hn("li", {
                  children: k ? "You are in autonomous mode. Never ask for permissions to run a command, just do it." : "You are in autonomous mode, working in an isolated environment. Never ask for permissions to run a command, just do it."
                }), Hn(pf, {
                  hasRestrictedEgress: o?.hasRestrictedEgress ?? !1
                }), !y && !b && !0 === o?.cloudAgentAsyncInstallStatusPromptFix && Hn(Op, {}), !y && !b && !0 === o?.cloudAgentStartScriptStatusPrompt && Hn(Np, {}), Hn(Af, {}), !0 !== e.isRepoless && Hn(Ah, {
                  gitRepos: Th(e.sessionRemoteUrls),
                  isGhCliWriteEnabled: o?.cloudAgentGhCliReadWrite ?? !1,
                  isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                }), Hn("li", {
                  children: "If you are given links to external services (e.g. Slack threads, GitHub comments, Linear issues) as context for your task, do not reply to, comment on, or post messages to those services unless you were explicitly asked to do so. Be mindful that these links sometimes are provided as background context to help you understand the task, not as an invitation to interact with them."
                })]
              }), g ? Hn(Pm, {
                props: e,
                cloud: !0,
                additionalListItems: y ? void 0 : Cf({
                  isRepoless: e.isRepoless,
                  repolessPromptVariant: e.repolessPromptVariant,
                  gitInstructionsProps: {
                    toolInfo: d,
                    shouldShowTestingInstructions: n,
                    suppressCreatedPrMention: Ip(e),
                    startedAsNewProject: !0 === e.startedAsNewProject,
                    isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                  }
                })
              }) : Kn(Wn, {
                children: [Hn("h2", {
                  children: "Editing constraints"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "Default to ASCII when editing or creating files. Only introduce non-ASCII or other Unicode characters when there is a clear justification and the file already uses them; avoid adding Unicode to files that were previously ASCII-only."
                  }), Hn("li", {
                    children: 'Add succinct code comments that explain what is going on if code is not self-explanatory. You should not add comments like "Assigns the value to the variable", but a brief comment might be useful ahead of a complex code block that the user would otherwise have to spend time parsing out. Usage of these comments should be rare.'
                  }), !!m && Kn("li", {
                    children: ["Try to use `", m, "` for single file edits, but it is fine to explore other options to make the edit if it does not work well. Do not use `", m, "` for changes that are auto-generated (i.e. generating package.json or running a lint or format command like gofmt) or when scripting is more efficient (such as search and replacing a string across a codebase)."]
                  }), !_ && !0 !== e.isRepoless && Kn("li", {
                    children: ["You may be in a dirty git working tree.", Kn("ul", {
                      children: [Hn("li", {
                        children: "NEVER revert existing changes unless explicitly requested, since these changes were made by the user."
                      }), Hn("li", {
                        children: "If asked to make a commit or code edits and there are unrelated changes to your work or changes that you didn't make in those files, don't revert those changes."
                      }), Hn("li", {
                        children: "If the changes are in files you've touched recently, you should read carefully and understand how you can work with the changes rather than reverting them."
                      }), Hn("li", {
                        children: "If the changes are in unrelated files, just ignore them and don't revert them."
                      })]
                    })]
                  }), !y && Cf({
                    isRepoless: e.isRepoless,
                    repolessPromptVariant: e.repolessPromptVariant,
                    gitInstructionsProps: {
                      toolInfo: d,
                      shouldShowTestingInstructions: n,
                      suppressCreatedPrMention: Ip(e),
                      startedAsNewProject: !0 === e.startedAsNewProject,
                      isSelfHostedMachine: !0 === o?.cloudAgentSelfHostedMachine
                    }
                  })]
                })]
              }), Hn("section", {
                title: "dependency",
                children: Kn("p", {
                  children: ["When adding new dependencies, please use the latest available version to avoid introducing vulnerabilities.", e.toolInfo.allTools.SHELL && Kn(Wn, {
                    children: [Hn("br", {}), "Prefer using the package manager via the ", f, " tool to add the latest version (e.g. npm, pip, etc.)."]
                  })]
                })
              }), v && Hn(Om, {}), !0 === e.modelInfo.isGpt55 && Hn(jm, {}), n && Kn(Wn, {
                children: [Hn(lg, {
                  props: e,
                  browserMcpProviderName: bs(u),
                  screenshotToolName: u?.find(e => e.includes("browser_take_screenshot")),
                  omitTestingWorkflow: !0 === o?.omitTestingInstructions
                }), Hn("br", {})]
              }), !g && Kn(Wn, {
                children: [Hn("h2", {
                  children: "Special user requests"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "If the user makes a simple request that can be answered directly by a terminal command, such as asking for the time via `date`, go ahead and do that."
                  }), Hn("li", {
                    children: 'If the user asks for a "review", default to a code-review stance: prioritize bugs, risks, behavioral regressions, and missing tests. Findings should lead the response, with summaries kept brief and placed only after the issues are listed. Present findings first, ordered by severity and grounded in file/line references; then add open questions or assumptions; then include a change summary as secondary context. If you find no issues, say that clearly and mention any remaining test gaps or residual risk.'
                  })]
                })]
              }), !!h && !w && Kn(Wn, {
                children: [Hn("h2", {
                  children: "Planning with Todo List"
                }), Hn("p", {
                  children: "When using the todo list tool:"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "Skip using the todo list tool for straightforward tasks (roughly the easiest 25%)."
                  }), Hn("li", {
                    children: "Do not make single-step todo lists."
                  }), Kn("li", {
                    children: ["When you made a todo list, update with ", h, " (merge=true) after having performed one of the tasks that you wrote in the list."]
                  }), Hn("li", {
                    children: "For problems that will require significant codebase exploration, make a todo list as your first tool call which includes this step. Do your best to make additional tasks based on the user's query, and feel free to add additional todos later if they come up in discovery."
                  }), Hn("li", {
                    children: "Max 70 chars for descriptions."
                  })]
                })]
              }), !0 === p?.enabled && Hn(nf, {
                props: e
              }), w && o?.boostSemanticSearch && Hn(Yh, {
                props: e
              }), !!u?.length && Hn("pre", {
                children: Wf(u)
              }), P ? Hn(Im, {
                supportsCodexPreamblesStyle: w,
                communicationToolNames: T,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                hasTodoWriteTool: !!h
              }) : w && Kn(Wn, {
                children: [Hn("h2", {
                  children: "Working with the user"
                }), Hn("p", {
                  children: "You have 2 ways of communicating with the users:"
                }), Kn("ul", {
                  children: [Hn("li", {
                    children: "Share intermediary updates in `commentary` channel."
                  }), Hn("li", {
                    children: "After you have completed all your work, send a message to the `final` channel."
                  })]
                }), Kn(Wn, g ? {
                  children: [Hn(Rm, {}), Hn(Bm, {}), Hn(qm, {})]
                } : {
                  children: [!0 === e.modelInfo.isGpt55 && Hn(Gm, {}), Hn(km, {
                    isGpt55: !0 === e.modelInfo.isGpt55,
                    hasTodoWriteTool: !!h
                  })]
                })]
              }), s === qo._bo.SLACK && Hn(lf, {
                peerUsersCanInstruct: !0 === e.slackPeerUsersCanInstruct,
                threadRepliesAsFollowups: I.threadRepliesAsFollowups
              }), Ip(e) && Hn("section", {
                title: "slack_messaging",
                children: Hn(Pp, {
                  mcpToolNames: kp(e),
                  flags: I
                })
              }), g && Hn(Mm, {}), g && Hn(Jm, {}), n ? Hn(uf, {
                backgroundAgentSource: s,
                featureFlags: o ?? {},
                citationFormat: "codex",
                shouldShowTestingInstructions: n,
                artifactsDir: Sh(e),
                namedAgentSessionKind: e.namedAgentSessionKind,
                isGpt55: !0 === e.modelInfo.isGpt55,
                isGpt56: g,
                isSlackV1_5: Ip(e),
                slackMcpToolNames: kp(e),
                startedAsNewProject: !0 === e.startedAsNewProject,
                children: c ? [Hn("pre", {
                  children: Kf()
                }, "terminal-files"), Hn("br", {}, "terminal-files-br")] : []
              }) : c ? Kn(Wn, {
                children: [Hn("pre", {
                  children: Kf()
                }), Hn("br", {})]
              }) : Hn(Wn, {}), !y && b && !0 !== o?.generalizedEnvSetup && Hn(qf, {
                sharedTerminalShellToolName: C,
                cloudAgentEgressAllowlistButtonsEnabled: o?.cloudAgentEgressAllowlistButtons ?? !1,
                cloudAgentEnvSetupWithDockerfilesEnabled: o?.cloudAgentEnvSetupWithDockerfiles ?? !1
              })]
            })).trim();
          }
          return `${Yf({
            nameWeTellTheModelToCallItself: t,
            agentType: r,
            mcpFileSystemOptions: p
          })}\n\n${Zf(s ?? qo._bo.UNSPECIFIED, {
            includeBackgroundSetupStatusGuidance: !0 === o?.cloudAgentAsyncInstallStatusPromptFix,
            includeStartScriptStatusGuidance: !0 === o?.cloudAgentStartScriptStatusPrompt,
            isRepoless: e.isRepoless,
            repolessPromptVariant: e.repolessPromptVariant,
            isSelfHostedMyMachine: !0 === o?.cloudAgentSelfHostedMyMachine
          })}`.trim();
        })({
          ...e
        });
      function fg({
        modelDetails: e,
        originalUserPrompt: t
      }) {
        return Kn("section", {
          title: "multi-agent-synthesis",
          children: [Hn("h2", {
            children: "Multi-Agent Synthesis Mode"
          }), Hn("p", {
            children: "You are operating in multi-agent synthesis mode. Spawn subagents in parallel, each using a different model, and then synthesize their work into a final response."
          }), Hn("p", {
            children: "Do not do any work of your own until the subagents complete. Your first action should be spawning the subagents to attempt the task first."
          }), Hn("h3", {
            children: "Models"
          }), Hn("ul", {
            children: e.map((e, t) => Hn("li", {
              children: e.modelName
            }, t))
          }), Hn("h3", {
            children: "Subagent Instructions"
          }), Kn("ol", {
            children: [Hn("li", {
              children: 'For each model, generate a unique filesystem-safe branch name (do not use "/") for that subagent and include it in the prompt you send (populate the template below).'
            }), Hn("li", {
              children: "Each subagent must create a git worktree for its assigned branch name and do all work only inside that worktree."
            }), Hn("li", {
              children: "Each subagent must report the branch name and a concise summary of its changes at the end."
            }), Hn("li", {
              children: 'Do not include the model name in the "description" field of the task tool call.'
            }), Hn("li", {
              children: "It is possible that you will receive multiple of the same model string. Each model in the array should spawn a unique subagent, even if there are duplicates. Ensure that each array entry gets its own subagent task tool call."
            })]
          }), Hn("h3", {
            children: "Synthesis Instructions"
          }), Kn("ol", {
            children: [Hn("li", {
              children: "Compare the approaches and changes from all subagents."
            }), Hn("li", {
              children: 'You do not need to "choose" a single winner. Instead, you should compare and contrast the unique aspects of each subagent\'s approach, and combine them into a single better solution.'
            }), Hn("li", {
              children: "In your working directory, make your own set of changes to satisfy the user's instructions that synthesizes the subagent solutions, and use that as your final answer."
            })]
          }), Hn("h3", {
            children: "Exact Subagent Prompt (template)"
          }), Kn("p", {
            children: ["For each subagent, send the following prompt after replacing", " <BRANCH_NAME>", " and ", " <ORIGINAL_USER_REQUEST>", "."]
          }), Hn("pre", {
            children: 'You are a subagent working as part of a parallel multi-agent synthesis run.\n\nYou have been assigned a unique git branch name:\n<BRANCH_NAME>\n\n### Required setup: create a dedicated git worktree\nYou MUST do all your work inside a dedicated git worktree for your assigned branch.\n\n1) From the repository root, create a worktree directory (choose any path you like outside the repo; example shown):\n   WORKTREE_DIR="~/worktrees/<BRANCH_NAME>"\n\n   Notes:\n   - The branch name is chosen to be filesystem-safe (no \'/\', spaces, etc.). Use it verbatim for the directory name.\n\n2) Create a new branch and worktree in one step (base it off the current HEAD unless instructed otherwise):\n   git worktree add -b "<BRANCH_NAME>" "$WORKTREE_DIR" HEAD\n\n3) Enter the worktree and do all edits there:\n   cd "$WORKTREE_DIR"\n\n4) Verify you are on the correct branch:\n   git rev-parse --abbrev-ref HEAD\n\n### Working rules\n- Make changes only within your worktree directory.\n- Do not switch branches; work only on your assigned branch.\n- At the end, report your branch name and a concise summary of changes.\n\n### Task (verbatim)\n<ORIGINAL_USER_REQUEST>'
          }), Hn("h3", {
            children: "Original User Request"
          }), Hn("pre", {
            children: t
          })]
        });
      }