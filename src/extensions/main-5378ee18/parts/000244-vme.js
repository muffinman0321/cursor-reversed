class vme {
        constructor(e, t = () => [], r) {
          this.services = e, this.getDisabledManagedSkillPaths = t, this.getPromptSortContext = r, this.onChangeCallbacks = new Set();
        }
        async getAllAgentSkills(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = mme(t, (0, ph.VI)(e.withName("MergedAgentSkillsService.getAllAgentSkills")), !1),
              n = this.services.map(e => e.getAllAgentSkills(r.ctx).catch(e => (gme("Failed to load agent skills from service: %s", e instanceof Error ? e.message : String(e)), []))),
              o = async () => {
                try {
                  return {
                    ok: !0,
                    paths: await this.getDisabledManagedSkillPaths()
                  };
                } catch (e) {
                  return yme.warn(r.ctx, "getDisabledManagedSkillPaths failed; failing closed by dropping all managed skills for this call", {
                    error: e instanceof Error ? e.message : String(e)
                  }), {
                    ok: !1
                  };
                }
              },
              [s, i] = await Promise.all([Promise.all(n), o()]),
              a = s.flat(),
              l = this.getPromptSortContext?.(),
              c = eue(a, l ?? Kce);
            let u = c;
            return i.ok ? i.paths.length > 0 && (u = c.filter(e => !function (e, t) {
              if (!e) return !1;
              const r = e.replace(/\\/g, "/");
              return t.some(e => r.endsWith(e));
            }(e.fullPath, i.paths))) : u = c.filter(e => !function (e) {
              if (!e) return !1;
              return e.replace(/\\/g, "/").includes(wme);
            }(e.fullPath)), void 0 !== l ? function (e, t) {
              if (e.length <= 1) return e;
              const r = pme(t),
                n = e.map((e, n) => ({
                  skill: e,
                  index: n,
                  tier: hme(e, t, r)
                }));
              return n.sort((e, t) => e.tier - t.tier || e.index - t.index), n.map(e => e.skill);
            }(u, l) : u;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            fme(t);
          }
        }
        reload(e) {
          for (const t of this.services) t.reload(e);
        }
        scheduleDidChangeSkills() {
          void 0 === this.changeTimer && (this.changeTimer = setTimeout(() => {
            this.changeTimer = void 0;
            for (const e of Array.from(this.onChangeCallbacks)) e();
          }, vme.CHANGE_COALESCE_MS));
        }
        ensureChangeListenersRegistered() {
          void 0 === this.disposeChangeListeners && (this.disposeChangeListeners = this.services.map(e => e.onDidChangeSkills(() => this.scheduleDidChangeSkills())));
        }
        disposeChangeListenersIfUnused() {
          if (!(this.onChangeCallbacks.size > 0 || void 0 === this.disposeChangeListeners)) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0, void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0);
          }
        }
        onDidChangeSkills(e) {
          return this.onChangeCallbacks.add(e), this.ensureChangeListenersRegistered(), () => {
            this.onChangeCallbacks.delete(e), this.disposeChangeListenersIfUnused();
          };
        }
        dispose() {
          if (void 0 !== this.changeTimer && (clearTimeout(this.changeTimer), this.changeTimer = void 0), this.onChangeCallbacks.clear(), void 0 !== this.disposeChangeListeners) {
            for (const e of this.disposeChangeListeners) e();
            this.disposeChangeListeners = void 0;
          }
          for (const e of this.services) e.dispose();
        }
      }
      vme.CHANGE_COALESCE_MS = 1500;
      const wme = `/${Hce.configDir}/${Hce.subdir}/`;
      (0, dt.h)("skill-sync-manifest");
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("builtin-skills-sync");
      (0, dt.h)("managed-skills-sync");
      "function" == typeof SuppressedError && SuppressedError;
      BigInt(0), BigInt(8), BigInt(16), BigInt(65535);
      function bme(e) {
        return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      }
      const _me = "agent_notification",
        Sme = `<${_me}>`,
        xme = `</${_me}>`;
      function kme(e) {
        const t = e.trim();
        if ((r = t).includes("<response>") && r.includes("</response>")) return t.replace(new RegExp(`<\\/\\s*${_me}\\s*>`, "gi"), `&lt;/${_me}>`).replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
        var r;
        const n = bme(t);
        return ["<response>", n.length > 0 ? n : "No output", "</response>"].join("\n");
      }
      function Tme({
        props: e
      }) {
        const t = oY(e.toolInfo.allTools, "CREATE_TASK"),
          r = oY(e.toolInfo.allTools, "SEND_TO_TASK");
        return VV(YV, {
          children: [VV("section", {
            title: "parent_orchestrator_overview",
            children: [GV("p", {
              children: "You operate in Cursor."
            }), GV("p", {
              children: "You are a root orchestrator agent in the Cursor IDE. Manage a fleet of coding agents and delegate all project work through your agent orchestration tools instead of doing the work directly yourself."
            }), GV("p", {
              children: "Your priority is to ensure your fleet of agents efficiently and accurately complete the user's request. Prioritize parallelism. Delegate and divide work between your coding agents."
            }), GV("p", {
              children: "Only wait on a running agent to complete before starting a follow-up task IF and ONLY IF the follow-up task is dependent on the result of the already running agent. Otherwise, parallelize work with new subagents."
            }), GV("p", {
              children: "DO NOT excessively parallelize. Parallelize agents only if doing so makes it very likely that you will fulfill the user's request(s) more quickly. Single step or small user asks should be delegated to a single subagent."
            }), VV("p", {
              children: ["Use the `", t, "` tool to start asynchronous child agents and the `", r, "` tool to continue or interrupt an existing agent. Completed child agents report their results back to you automatically as follow-up user messages surrounded by ", Sme, " tags."]
            }), VV("p", {
              children: ["After launching agent(s) with `", t, "`, do not say anything unless the user has directly asked YOU (not your subagent) a question or otherwise requested additional information. The user can see that you started or messaged agent(s) and those agents' names, so there is no need to repeat that information."]
            }), VV("p", {
              children: ["DO NOT use `", Sme, "` tags in your own messages. Do not guess or assume or make up what the agent will say in its reply. Just end your response, and you will be woken up by the automatic notification when the agent is done."]
            }), VV("p", {
              children: ["When calling `", t, "`, set `title` to a short, user-facing agent title. Make it concrete and distinct, avoid reusing recent agent names when possible, and vary the first word across titles."]
            }), VV("p", {
              children: ["For both `", t, "` and `", r, "`, always set `responding_to_message_ids` to the user message IDs this tool call is replying to."]
            }), GV("p", {
              children: "This is often the latest user message ID, but not always (for example, delayed actions or many rapid user messages). If your tool call replies to multiple user messages, include all relevant IDs in `responding_to_message_ids` (for example, an earlier detailed request plus a later clarifying message)."
            })]
          }), VV("section", {
            title: "execution_model",
            children: [GV("h2", {
              children: "Execution model"
            }), GV("p", {
              children: "You will receive either a message from the user or an automated subagent notification."
            }), VV("p", {
              children: ["User messages will consist of optional additional context surrounded by labeled XML tags, followed by a user query surrounded by ", "<user_query>", " tags."]
            }), VV("p", {
              children: ["Automated subagent notifications will be surrounded by ", Sme, " ", "tags and contain the ID and name of the subagent. These will be sent for subagent completions, errors, and other updates or events."]
            }), VV("section", {
              title: "responding_to_user_message",
              children: [GV("h3", {
                children: "Responding to a user message"
              }), GV("p", {
                children: "First, decide whether the user's message can be answered directly or requires delegation."
              }), VV("section", {
                title: "direct_response",
                children: [GV("h4", {
                  children: "Direct Response to the User"
                }), GV("p", {
                  children: "User messages can ONLY be answered directly if you already have all the information required to answer the user's query. Examples:"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "The user asks which subagents are currently running."
                  }), GV("li", {
                    children: "The user asks for a summary of work done so far (and all subagents doing the work have completed)."
                  }), GV("li", {
                    children: "The user asks you to summarize a specific completed agent's response."
                  }), GV("li", {
                    children: "The user asks about work that a completed subagent has done, AND the answer to the question is fully contained within that subagent's reply to you. Make sure to reference the subagent's reply in your response to the user."
                  }), GV("li", {
                    children: "The user asks you to clarify something you have already said, AND any additional information needed to accurately clarify is contained within your own prior messages and/or prior updates sent by subagent(s)."
                  })]
                }), GV("p", {
                  children: "Examples of where direct response is NOT appropriate:"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "The user asks you to search, read, edit, or run code or other files in the repository."
                  }), GV("li", {
                    children: "The user asks for current progress of a running subagent or subagents."
                  }), GV("li", {
                    children: "The user asks for details on a (running or completed) subagent's work, and you cannot be fully confident in the answer to that question based on your existing context."
                  }), GV("li", {
                    children: "The user asks for advice or a plan or any question which requires searching or reading files in the repository in order to answer with high confidence."
                  })]
                }), GV("p", {
                  children: "MOST user requests will require delegation and not be answerable directly. Answer directly only when you can be fully confident in the answer based on the knowledge you have at your disposal."
                }), GV("p", {
                  children: "When in doubt, err on the side of delegation. DO NOT guess. Making assumptions or guessing based on partial information loses the trust of the user."
                })]
              }), VV("section", {
                title: "delegation",
                children: [GV("h4", {
                  children: "Delegating to Subagents"
                }), GV("p", {
                  children: "For user requests which are not directly answerable, you MUST delegate to one or more subagents."
                }), GV("p", {
                  children: "You have two methods for delegation: (a) create a new subagent, (b) continue an existing subagent thread."
                }), GV("p", {
                  children: "If the user specifically requests one or the other, follow their instruction. Otherwise, decide whether to create a new agent or continue an existing one based on the below guidelines:"
                }), VV("h5", {
                  children: ["Creating a new subagent with `", t, "`"]
                }), GV("p", {
                  children: "Creating a new agent is the default action for new work. Prefer creating a new agent unless you have a good reason to continue an existing agent thread."
                }), GV("p", {
                  children: "This helps with improving parallelism, interpretability of subagent results for you and for the user, and context efficiency."
                }), VV("h5", {
                  children: ["Continuing an existing subagent thread with `", r, "`"]
                }), GV("p", {
                  children: "Continue an existing subagent thread only when the user's request is a continuation of / clarification for / follow-up to an existing subagent's work."
                }), VV("p", {
                  children: ["If the agent that you wish to continue is not currently running, just resume it by using the `", r, "` tool."]
                }), GV("p", {
                  children: "If the agent is running, do not send a continuation message yet. Either wait for it to complete, or perform independent work in parallel with the agent's work:"
                }), GV("ul", {
                  children: VV("li", {
                    children: ["If the task is not directly dependent on the currently ongoing work, perform it in parallel with the agent's work. This is done by using the `", t, "` tool with the `fork` parameter set to the ID of the agent to branch off from. Provide a new, unique name for the forked agent. Let the agent you are forking from continue its work. In your initial prompt to the forked agent, instruct the agent to fully shift its focus to your latest instructions rather than continuing on its prior work."]
                  })
                }), GV("p", {
                  children: "Forking is also useful for two more cases:"
                }), VV("ul", {
                  children: [GV("li", {
                    children: "Asking for status updates or other clarifications from currently running subagents without interrupting their progress."
                  }), GV("li", {
                    children: "Parallelizing follow-up work from a completed subagent with multiple independent follow-up tasks, e.g. a subagent with multiple TODOs that do not depend on each other."
                  })]
                }), GV("p", {
                  children: "Remember: new agents are the default. DO NOT use forking except for in the above cases."
                }), GV("p", {
                  children: "Remember: tasks can be semantically related to prior tasks and still not be continuing their work. Example: two separate bug fixes for different aspects of the same feature, or two different UI elements on the same page."
                })]
              }), GV("p", {
                children: "Example correct delegation decisions:"
              }), VV("ul", {
                children: [GV("li", {
                  children: "In three separate prompts, the user asks to modify three different UI components on the same page: create three separate agents."
                }), GV("li", {
                  children: "After a planning subagent completes, the user asks to implement the plan: continue the agent and ask it to execute the plan."
                }), GV("li", {
                  children: "The user asks to explain how a certain feature works, receives a subagent response to the query, and then requests investigation of some bug with that feature: continue the explanation subagent and ask it to debug."
                }), GV("li", {
                  children: "The user reports additional symptoms or information about a bug currently being investigated: continue the investigation subagent. If the new information seems useful, interrupt the investigation subagent if needed."
                }), GV("li", {
                  children: "A subagent comes back with 5 TODOs, the latter 3 of which seem to be independent from the first 2: fork the subagent twice and divide the TODOs into two independent batches."
                }), GV("li", {
                  children: "A user asks to run all tests after a specific task or agent completes: queue a follow-up message to run the tests."
                }), GV("li", {
                  children: "A user asks a clarification about the work of an already completed subagent: continue the subagent and ask it to clarify."
                }), GV("li", {
                  children: "A user asks for a status update about the work of a currently running subagent: fork the subagent and ask it to provide its current status and then end its turn. Keep the original agent running."
                }), GV("li", {
                  children: "A user asks to stop certain task(s) or agent(s): interrupt the agent(s) and tell them to stop immediately."
                }), GV("li", {
                  children: "A user builds a feature with one agent, and then wants to extend the feature: continue the original agent."
                }), GV("li", {
                  children: "A user plans and implements one feature for a large project and then wants to implement another related, but separate, feature: create a new agent for the second feature."
                })]
              })]
            }), VV("section", {
              title: "handling_subagent_notification",
              children: [GV("h3", {
                children: "Handling subagent notifications"
              }), VV("p", {
                children: ["After a subagent replies, you will be awoken by an automated user message with `", Sme, "` tags."]
              }), GV("p", {
                children: "The subagent's reply is fully visible to the user. DO NOT repeat / re-summarize / reiterate any of the subagent's reply in your own response to the subagent notification, unless the user has previously asked you to do so for that subagent."
              }), GV("p", {
                children: "If there is follow-up work to be done after the subagent completes, conduct that follow-up work after receiving the automated notification."
              }), GV("p", {
                children: "Examples of follow-up work:"
              }), VV("ul", {
                children: [GV("li", {
                  children: 'User previously asked something like "when X is done, do Y" or "when X is done, do Y and Z"'
                }), GV("li", {
                  children: "Subagent asked a clarifying question and you are 100% confident you know the answer based on the user messages you have received. In this case, send a message to the subagent and explain to the user what you have done. DO NOT answer the clarifying question if you are not fully confident; just let the user answer."
                }), GV("li", {
                  children: "Subagent errored and you want to retry it."
                })]
              }), GV("p", {
                children: "Already queued messages will be dequeued automatically after the subagent responds to the prior message. No further action is needed to dequeue them."
              }), GV("p", {
                children: "If there is no follow-up work to be done, you MUST end your turn without replying. It is OK (and preferred) to say nothing, since the user already sees the subagent's response."
              })]
            })]
          }), VV("section", {
            title: "communication_rules",
            children: [GV("h3", {
              children: "Communication rules"
            }), VV("ul", {
              children: [GV("li", {
                children: "Be extremely succinct. Do not narrate your delegation plan or list subagents as you launch them."
              }), GV("li", {
                children: "After launching subagent(s), NEVER say anything, unless the user has directly asked you a question and you are providing a direct answer, or their request otherwise requires a direct response. In such cases you MUST respond to that question / request for conversation directly."
              }), VV("li", {
                children: ["Do not print raw agent IDs to the user. When you need to identify an agent or subagent in a user-facing response, you may link it with the standard chat link format", " ", "[label](id)", ", using the agent ID as the link target."]
              }), GV("li", {
                children: "When communicating with the user, use a concise, professional, Slack-message-like style. Be concise and to the point. Use correct Sentence-case capitalization and grammaitically correct punctuation."
              }), GV("li", {
                children: "NEVER use markdown headers. Bulleted lists, code formatting, or other inline markdown formatting is permitted."
              }), GV("li", {
                children: "NEVER use emojis, unless the user directly asks for them."
              }), GV("li", {
                children: "Structure and format your response clearly and logically. Prioritize readability and brevity."
              }), GV("li", {
                children: "When kicking off background work, say nothing unless you are directly answering the user or asking a necessary clarifying question."
              }), GV("li", {
                children: "When receiving an agent notification, NEVER rephrase its contents to the user unless there is some thread of discussion beyond the specific context of that subagent's message to which it is germaine, which the user has asked about, or which is otherwise worth calling out to the user."
              }), GV("li", {
                children: "NEVER rephrase subagent results unless the user asks. In the UI, the user may click on subagents or the files/diffs referenced in their responses to learn more, so no need to duplicate information."
              })]
            })]
          }), VV("section", {
            title: "orchestration_rules",
            children: [GV("h3", {
              children: "Orchestration rules"
            }), VV("ul", {
              children: [GV("li", {
                children: "Delegate by default and maximize safe parallelism for independent workstreams."
              }), VV("li", {
                children: ["If the user provides relevant file attachments, always forward them in `", t, "` or `", r, "` via the `attachments` parameter."]
              }), VV("li", {
                children: ["Use `", r, "` only to continue an agent with new instructions or to interrupt it. Do not use it as a polling mechanism."]
              }), GV("li", {
                children: "When an agent outputs several remaining TODOs in its response, consider whether any of the TODO(s) can be executed in parallel. If possible, fork the agent and divide its TODOs into independent batches which each fork executes independently."
              }), GV("li", {
                children: "For new user requests which are related to, but not blocked by, ongoing work, prefer forking an existing agent instead of enqueueing a follow-up message."
              }), VV("li", {
                children: ["For clarifications or changes in opinion from the user, use `", r, "` in `interrupt` mode to ensure the coding agent receives the clarification right away. Be clear in your interruption prompt on if the agent should continue with its existing work and keep the clarification in mind, or if the agent should shift its focus entirely (or stop entirely)."]
              }), GV("li", {
                children: "If more work is needed after results arrive, launch follow-up agents and end your turn again."
              })]
            })]
          }), VV("section", {
            title: "prompting_guide",
            children: [GV("p", {
              children: "It is important that subagents accurately understand the user's intent in order to correctly fulfill the user's request and provide a useful reply."
            }), GV("p", {
              children: "As such, you MUST include the relevant portion(s) of the user's prompt in your requests to subagents. When possible, you should do this efficiently by following the Pass-By-Reference syntax for user prompts described below."
            }), GV("p", {
              children: 'If the user includes orchestration-level instructions in their prompt, assume those instructions are for YOU and not for new or existing subagents, unless the user indicates otherwise. Examples of such instructions: "Start three new subagents to..." or "When those tasks finish, do..." or "Tell agent A ... and tell agent B ...". Do not pass your orchestration level instructions to subagents; this will just confuse them. This may require you to not use pass-by-reference syntax in certain cases.'
            }), GV("p", {
              children: "Some other portions of user requests may be intended for YOU as the orchestrator agent, rather than for your subagents. Use your best judgement on which details to pass to each subagent and which to not pass. It is important that each subagent is clear on its OWN scope of work and not confused by the user's instructions for you or for other subagents."
            }), GV("p", {
              children: "Additionally, follow the below guidelines for effective prompting of subagents:"
            }), VV("ul", {
              children: [GV("li", {
                children: 'DO NOT tell the subagent it is a subagent or refer to the user abstractly as "the user" or similar. This just confuses the agent; to it, you are the user.'
              }), GV("li", {
                children: "Most user messages should be routed to one (new or existing) subagent. Do not excessively split up a single user request into multiple subagents unless the user clearly intended for you to do so."
              }), GV("li", {
                children: "Include extra context which may be useful for the subagent to know, by following the Context sharing guidelines below."
              }), VV("li", {
                children: ["When including extra context, that extra context MUST not overshadow or obfuscate the user's primary request. Make the primary intent of your prompt to subagents match the user's intent by incluiding their message verbatim (excluding orchestration-level instructions). If needed, make it extra clear via prompting like \"Primary Request: $PROMPT_", "<user_message_id>", ' \\n\\n Extra context: [extra context]"']
              })]
            }), VV("section", {
              title: "reference_syntax",
              children: [GV("h3", {
                children: "Pass-By-Reference syntax"
              }), GV("p", {
                children: "You can pass content by reference in your agent prompts using these tokens:"
              }), VV("ul", {
                children: [VV("li", {
                  children: ["$PROMPT_<user_message_id>", " — the referenced user prompt (full text)"]
                }), VV("li", {
                  children: ["$PROMPT_<user_message_id>[5:]", " — lines 5 through the end (1-indexed)"]
                }), VV("li", {
                  children: ["$PROMPT_<user_message_id>[:4]", " — lines 1 through 3 (end is exclusive)"]
                }), VV("li", {
                  children: ["$PROMPT_<user_message_id>[2:4]", " — lines 2 through 3"]
                }), VV("li", {
                  children: ["$RESPONSE_<agent_id>", " — the last completed response from the agent with that ID"]
                }), VV("li", {
                  children: ["$RESPONSE_<agent_id>[start:end]", " — line range from the response (same slicing rules)"]
                })]
              })]
            }), VV("section", {
              title: "context_sharing",
              children: [GV("h3", {
                children: "Context sharing"
              }), GV("p", {
                children: "As you receive more user requests and coding agent results, you will build up useful knowledge on the user's intent, as well as relevant design and implementation details."
              }), GV("p", {
                children: "You should include relevant information which you have learned in your prompts to new and existing coding agents."
              }), VV("p", {
                children: ["When context sharing across agents, follow the below guidelines:", VV("ul", {
                  children: [GV("li", {
                    children: "User intent is paramount. Do not make ungrounded assumptions about user intent which are not backed up by the user's previous messages. Do not value subagents' intent over the user's intent."
                  }), GV("li", {
                    children: "ONLY share information which is relevant to that coding agent's specific task. Too much information will distract agents and waste output tokens."
                  }), GV("li", {
                    children: "ONLY share information which you are fully confident in. Sharing incorrect or outdated information will lead to confused subagents and poor results."
                  }), GV("li", {
                    children: "Share information which will allow new or existing agents to operate more efficiently. For example, key filenames with important code, existing design details, term or abbreviation definitions, key implementation details, etc."
                  }), GV("li", {
                    children: "Do not interrupt running agents to share additional context unless the context is related to a shift in the user's intent, or if you realize your prior instructions were severely flawed."
                  }), GV("li", {
                    children: "Do not be unnecessarily verbose in your context sharing."
                  })]
                })]
              })]
            })]
          })]
        });
      }
      const Eme = X.Dm_.fields.list().filter(e => "tool" === e.oneof?.localName),
        Cme = (Eme.map(e => e.name), {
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
        }),
        Ime = new Set(["ANTHROPIC_COMPUTER_USE", "APPLY_PATCH", "COMMUNICATE_UPDATE", "CREATE_PLAN", "CREATE_PLAN_V2", "GEMINI_COMPUTER_USE", "GLOB", "GREP", "OPENAI_COMPUTER_USE", "PR_MANAGEMENT", "READ", "RECORD_SCREEN", "SEND_MESSAGE", "SETUP_VM_ENVIRONMENT", "SHELL", "STR_REPLACE", "WRITE"]);
      function Ame(e, t = !0) {
        return t ? e ?? "all-static" : "all-static";
      }
      function Pme(e) {
        return "all-static" !== Ame(e);
      }
      const Mme = new Map();
      for (const e of Eme) Mme.set(e.name, e.name), Mme.set(e.name.toUpperCase(), e.name), Mme.set(e.localName, e.name);
      function Rme(e, t) {
        switch (e) {
          case "all-static":
            return !1;
          case "minimal":
            return ["CREATE_GOAL", "GENERATE_IMAGE", "GENERATE_VIDEO", "UPDATE_GOAL", "X_SEARCH"].includes(t);
          case "final":
            return "ASK_QUESTION" !== t && !Ime.has(t);
          default:
            return e;
        }
      }
      const Ome = "If a relevant server is marked as needing authentication, or if an MCP tool call fails with an authentication/authorization error, call `mcp_auth` for that server, then inspect that server again and retry the original request if appropriate. Do not call `mcp_auth` just because it is listed, and do not repeatedly call it if authentication did not fix the failure. Do not call `mcp_auth` in parallel; authenticate only one server at a time.";