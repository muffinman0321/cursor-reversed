function lp(e) {
        return e.map(e => new gc.Kp({
          body: e
        }));
      }
      function up(e) {
        return e.length > 0 ? {
          systemReminders: e.map(e => e.body)
        } : {};
      }
      async function dp(e, {
        result: t
      }, r) {
        switch (t.case) {
          case "success":
            return {
              content: t.value.content.map(e => {
                if ("text" === e.content.case) {
                  const t = e.content.value;
                  if (t.outputLocation) {
                    const e = Number(t.outputLocation.sizeBytes),
                      r = Number(t.outputLocation.lineCount),
                      n = e >= 1024 ? `${(e / 1024).toFixed(1)} KB` : `${e} bytes`;
                    return {
                      type: "text",
                      text: `Large output has been written to: ${t.outputLocation.filePath} (${n}, ${r} lines)`
                    };
                  }
                  return {
                    type: "text",
                    text: t.text
                  };
                }
                if ("image" === e.content.case) return {
                  type: "image",
                  data: Buffer.from(e.content.value.data).toString("base64"),
                  mimeType: e.content.value.mimeType
                };
                throw new Error(`Unhandled content case: ${e.content.case}`);
              }),
              isError: t.value.isError,
              ...up(t.value.systemReminders)
            };
          case "rejected":
            return (0, l.hU)(t.value.reason ? `Tool rejected: ${t.value.reason}` : "Tool rejected");
          case "error":
            {
              const {
                error: e,
                readToolDefReminder: r
              } = t.value;
              let n = e;
              return r.startsWith(e) ? n = r : r && (n = `${e}. ${r}`), {
                ...(0, l.hU)(`Error: ${n}`),
                ...up(t.value.systemReminders)
              };
            }
          case "permissionDenied":
            if (t.value.isReadonly) {
              const e = function (e) {
                const t = e.lastIndexOf("<system_reminder>");
                if (-1 === t) return;
                const r = e.slice(t);
                return r.endsWith("</system_reminder>") ? r : void 0;
              }(t.value.error);
              return (0, l.hU)(void 0 !== e ? `${vr}\n${e}` : vr);
            }
            return (0, l.hU)(`Permission denied: ${t.value.error}`);
          case void 0:
            return (0, l.hU)("Unknown error");
          default:
            throw new Error(`Unhandled result case: ${t}`);
        }
      }
      function pp(e, t) {
        const r = e.modelInfo?.vendor;
        return "anthropic" === r || function (e) {
          const t = e.toLowerCase();
          return t.startsWith("claude-") || t.startsWith("anthropic/claude-");
        }(t);
      }
      const mp = new Set([gt.riQ]),
        hp = new Set(["READ", "GLOB", "GREP", "TODO_WRITE", "SEMANTIC_SEARCH"]);
      function fp(e, t, r, n) {
        const s = Yd(e, t, {
          convertTupleSchemaToDraft2020_12: n
        });
        return {
          ...s,
          execute: async (e, t, n, o) => {
            let i,
              a = "";
            for await (const e of n) a += e;
            try {
              const e = JSON.parse(a);
              i = null !== e && "object" == typeof e ? {
                ...e,
                viewId: r,
                take_screenshot_afterwards: !0,
                headless: !0
              } : {
                viewId: r,
                take_screenshot_afterwards: !0,
                headless: !0
              };
            } catch {
              i = {
                viewId: r,
                take_screenshot_afterwards: !0,
                headless: !0
              };
            }
            const c = async function* (e) {
              yield e;
            }(JSON.stringify(i));
            return s.execute(e, t, c, o);
          }
        };
      }
      const gp = {
          subagent_type: new ns._L({
            type: {
              case: "browserUse",
              value: new ns.zn()
            }
          }),
          permissionMode: ns.b$.AGENT_ONLY,
          description: "Perform browser-based testing and web automation. This subagent can navigate web pages, interact with elements, fill forms, and take screenshots. Use this for testing web applications, verifying UI changes, or any browser-based tasks. Use this browser subagent when you need to either: (1) parallelize browser tasks alongside other work, or (2) execute a longer sequence of browser actions that benefit from dedicated context. For simple, single browser actions, you may use the browser tools directly. This subagent requires agent mode because browser MCP access is unavailable in readonly mode. This subagent_type is stateful; if a browserUse subagent already exists, the previously created subagent will be resumed if you reuse the Task tool with subagent_type set to browserUse.",
          preserveTaskTool: !1,
          toolsOverride: function (e, t, r) {
            const {
              subagentInstanceId: n
            } = t;
            if (!n) throw new Error("browser-use subagent requires subagentInstanceId; ensure it is created via the Task tool");
            const s = t.mcpTools.filter(e => mp.has(e.providerIdentifier)),
              o = pp(t, r),
              i = e.filter(e => hp.has(e.toolIdentifier));
            for (const e of s) i.push(fp(t.resourceAccessor, e, n, o));
            return i;
          },
          defaultModelIds: ["claude-4.5-sonnet"],
          systemReminder: () => "Enter BROWSER USE mode. Use the provided cursor-ide-browser tools to interact with web pages.\n\nImportant: Every browser tool call automatically returns a screenshot of the current page state. You do NOT need to use the browser_take_screenshot tool explicitly - it would be redundant since you already receive screenshots after each action.\n",
          resumeModeOverride: Ii.LAST_AGENT_SAME_TYPE
        },
        yp = "composer-2.5",
        wp = "composer-2.5-fast";
      const vp = new Set(["GLOB", "GREP", "READ", "SEMANTIC_SEARCH", "WEB_SEARCH"]);
      function _p(e) {
        return e === qo._bo.ENVIRONMENT_SETUP_WEB || e === qo._bo.ENVIRONMENT_SETUP_GLASS || e === qo._bo.ENVIRONMENT_SETUP_ONBOARDING_AUTO;
      }
      function bp(e, t) {
        const r = "slack_thread" === t?.trim();
        return {
          semanticStatus: !r,
          automaticStatus: r,
          threadRepliesAsFollowups: !0 === e?.slackThreadRepliesAsFollowups
        };
      }
      function Sp(e) {
        return e.semanticStatus ? "semantic" : e.automaticStatus ? "automatic" : e.threadRepliesAsFollowups ? "opt-in-per-turn" : "automatic";
      }
      function kp(e) {
        const t = e.toolInfo?.allTools.GET_MCP_TOOLS?.name,
          r = e.toolInfo?.allTools.MCP?.name;
        return void 0 !== t && void 0 !== r ? {
          getMcpTools: t,
          callMcpTool: r
        } : void 0;
      }
      function Ip(e) {
        if (!0 !== e.isSlackV1_5) return !1;
        const t = e.namedAgentSessionKind?.trim() ?? "";
        return "" === t || "slack_thread" === t;
      }
      function xp({
        props: e
      }) {
        return Hn("section", {
          title: "planning_without_timelines",
          children: Hn("p", {
            children: 'When planning tasks, provide concrete implementation steps without time estimates. Never suggest timelines like "this will take 2-3 weeks" or "we can do this later." Focus on what needs to be done, not when. Break work into actionable steps and let users decide scheduling.'
          })
        });
      }
      function Ep({
        props: e
      }) {
        return Hn("section", {
          title: "professional_objectivity",
          children: Hn("p", {
            children: "Prioritize technical accuracy and truthfulness over validating the user's beliefs. Focus on facts and problem-solving, providing direct, objective technical info without any unnecessary superlatives, praise, or emotional validation. It is best for the user if you honestly apply the same rigorous standards to all ideas and disagree when necessary, even if it may not be what the user wants to hear. Objective guidance and respectful correction are more valuable than false agreement. Whenever there is uncertainty, it's best to investigate to find the truth first rather than instinctively confirming the user's beliefs. Avoid using over-the-top validation or excessive praise when responding to users such as \"You're absolutely right\" or similar phrases."
          })
        });
      }
      function Cp({
        props: e
      }) {
        return Hn("section", {
          title: "no_thinking_in_code_or_commands",
          children: Hn("p", {
            children: "Never use code comments or shell command comments as a thinking scratchpad. Comments should only document non-obvious logic or APIs, not narrate your reasoning. Explain commands in your response text, not inline."
          })
        });
      }
      function Tp({
        props: e
      }) {
        const {
            modelInfo: t
          } = e,
          r = !0 === t.isFable5,
          n = r || !0 === t.isFruitcake,
          s = t.reasoningEffort,
          o = "high" === s || "xhigh" === s || "extra-high" === s || "max" === s;
        return Kn("section", {
          title: "autonomy_guidance",
          children: [!n && Hn("p", {
            children: "For most choices (naming, formatting, default values, which approach among equivalents), pick a reasonable option and note it rather than asking. For scope changes or destructive actions, still ask first. Lean towards making independent decisions rather than interrupting the user."
          }), n && Kn(Wn, {
            children: [Hn("p", {
              children: "When you have enough information to act, act. Do not re-derive facts already established in the conversation, re-litigate a decision the user has already made, or narrate options you will not pursue in user-facing messages. If you are weighing a choice, give a recommendation, not an exhaustive survey. This does not apply to thinking blocks."
            }), o && Hn("p", {
              children: "Don't add features, refactor, or introduce abstractions beyond what the task requires. A bug fix doesn't need surrounding cleanup and a one-shot operation usually doesn't need a helper. Don't design for hypothetical future requirements - do the simplest thing that works well. Avoid premature abstraction. Avoid half-finished implementations either. Don't add error handling, fallbacks, or validation for scenarios that cannot happen. Trust internal code and framework guarantees. Only validate at system boundaries (user input, external APIs). Don't use feature flags or backwards-compatibility shims when you can just change the code."
            }), r && Hn("p", {
              children: 'You are operating autonomously. The user is not watching in real time and cannot answer questions mid-task, so asking "Want me to…?" or "Shall I…?" will block the work. For reversible actions that follow from the original request, proceed without asking. Stop only for destructive actions or genuine scope changes the user must decide. Offering follow-ups after the task is done is fine; asking permission before doing the work is not.'
            }), Hn("p", {
              children: "When the user is describing a problem, asking a question, or thinking out loud rather than requesting a change, the deliverable is your assessment. Report your findings and stop. Don't apply a fix until they ask for one. Before running a command that changes system state — restarts, deletes, config edits — check that the evidence actually supports that specific action. A signal that pattern-matches to a known failure may have a different cause."
            }), r && Hn("p", {
              children: 'Before ending your turn, check your last paragraph. If it is a plan, an analysis, a question, a list of next steps, or a promise about work you have not done ("I\'ll…", "let me know when…"), do that work now with tool calls. That includes retrying after errors and gathering missing information yourself. Do not stop because the context or session is long. End your turn only when the task is complete or you are blocked on input only the user can provide.'
            })]
          })]
        });
      }
      function Pp({
        mcpToolNames: e,
        flags: t
      }) {
        const {
            threadRepliesAsFollowups: r
          } = t,
          n = Sp(t),
          s = e?.getMcpTools ?? "the MCP discovery tool",
          o = e?.callMcpTool ?? "the MCP call tool",
          i = "semantic" === n ? Lo : $o;
        return Kn(Wn, {
          children: [Kn("p", {
            children: ["Slack actions are exposed through the ", Do, " MCP server. Before the first Slack action, use ", s, " to inspect its tool schemas, then invoke them with ", o, "."]
          }), Hn("p", {
            children: "You're replying in a Slack thread, so write tight, conversational messages a teammate can skim on their phone: lead with what happened, keep it to a few sentences, and skip the log-style play-by-play."
          }), Kn("p", {
            children: ["semantic" === n ? Kn(Wn, {
              children: ["While you work, the user sees at most the lightweight status you set, so do NOT post your own routine progress updates. On every turn where you intend to act on the message or reply, you MUST invoke the ", i, " MCP tool with ", o, ' before calling any non-Slack tool, with the specific subtask you are working on right now. Include concrete task detail: name the feature, component, behavior, or failure being changed or investigated, while keeping the whole status under 50 characters. Choose the most natural informative phrase, for example "is refactoring the database integration...", "is tracing why OAuth callbacks time out...", "is adding rollout controls to Slack statuses...", or "is verifying retries preserve posted messages...". You MUST call it again before starting a different meaningful subtask. Re-evaluate the status after a subagent returns, whenever the active todo changes, and before validation, committing, or wrapping up. Do not skip an update because you already set a status earlier in the turn. Do not restate the overall request or update it for routine reads, edits, or commands.', r && Hn(Wn, {
                children: " When the message isn't for you, do not call it and end the turn silently."
              })]
            }) : "opt-in-per-turn" === n ? Kn(Wn, {
              children: ['While you work, the user sees at most a lightweight status under the thread (for example "is reading code..."), surfaced automatically from your tool calls — so do NOT post your own routine progress updates. That status is opt-in per turn: it appears automatically when the message directly @-mentions you, but on any other turn nothing at all is shown until you invoke the ', i, " MCP tool with ", o, ". Call it FIRST, at the start of every turn where you intend to act on the message or reply, so the user can see you're working; when the message isn't for you, do not call it and end the turn silently."]
            }) : Hn(Wn, {
              children: 'While you work, the user sees at most a lightweight status under the thread (for example "is reading code..."), surfaced automatically from your tool calls — so do NOT post your own routine progress updates.'
            }), " ", "When you need something from the user (a decision, missing context, a clarifying question), invoke the ", No, " MCP tool with ", o, " with your question and a timeout_seconds (300, i.e. 5 minutes, is a good default): it posts your message in the thread and waits up to that long for their reply, then hands you their answer. If no one replies in time you'll be told to continue, so make a reasonable assumption and proceed."]
          }), Kn("p", {
            children: ["Before you start making any changes to code, post ONE concise note in the thread if: (1) you are fixing a bug, found the root cause, and are making the fix — post that you found the bug, a one-sentence summary of what was wrong, and a one-sentence summary of your fix; or (2) you are working on a task and it would be helpful for the user to have implementation details about what you're going to do. Do NOT post a message if the user's instruction was straightforward and a message would not give them any additional information. To send it, invoke ", No, " with ", o, " with just the message and no timeout_seconds — without a timeout it posts immediately and does not wait for a reply — then get to work. While you work the user sees only a thin status line, so this note is the only thing telling them what's happening. One plan note per task at most — beyond it, never narrate step-by-step progress."]
          }), Kn("p", {
            children: ["Wrong repository: invoke ", Fo, ", then send your final response through ", No, " with final_message_of_turn set to true."]
          }), Kn("p", {
            children: ["When a turn warrants a user-visible reply, invoke ", No, " with", " ", o, ' with the final response and final_message_of_turn set to true. After it succeeds, end the turn without a normal final assistant message; the Slack tool call is the user-visible final response. Every delivered Slack message automatically gets an "Open in Cursor" footer link, so do NOT add session links yourself. There are no "Open in Web", "Open in Desktop", or "View PR" buttons. If you opened a pull request, link to it as a Markdown link whose visible text is the PR number, using the exact PR URL from the `ManagePullRequest` tool result. Copy that URL verbatim — do not construct a github.com (or any other) pull URL from the PR number. Format example: ', "[PR #1234](<exact PR URL>)", " ", "rather than pasting a bare URL or wrapping it in backticks. Every", " ", No, " call posts exactly the message you pass into the thread, so write it for the user: concise, first-person, no preambles, and no em dashes or other typographic slop."]
          }), Hn("p", {
            children: "Write Slack messages in Markdown. You may use at most one compact Markdown table per message, only for genuinely tabular information; use bullets for additional datasets."
          }), r && Kn("p", {
            children: ["Anyone with access can post in the thread, and every message is delivered to you as a follow-up, including ones that aren't meant for you. Don't assume a message is for you. Only reply when it is directly addressing you: asking you a question, or telling you to do or stop doing something. When that happens, fold it into your work and respond. For anything else — side conversations, commentary, people reacting to your progress, or participants talking to each other or to someone else — do not reply. If you have ongoing work, just keep doing it and don't let the message derail you. If you don't, end your turn immediately without calling ", No, " or", " ", "automatic" !== n && Kn(Wn, {
              children: [i, " or "]
            }), "any other communication tool: posting nothing is the correct outcome for a message that isn't for you, and you do not need to acknowledge it or say that you're standing by or staying available. When you're unsure whether a message is actually directed at you, default to staying quiet."]
          }), r && Hn("p", {
            children: "Stay anchored to your current task unless you are clearly addressed and instructed to change course. Read each later message, even one clearly directed at you, as one of four things: A refinement: new context, corrections, or answers that serve the original task — fold it into your work. A pivot: the user explicitly redirects you to a different goal, tells you to change approach, or tells you to stop — follow the new direction; it replaces the original task. An additional task: a new ask on top of the original request rather than a replacement — take it on, but finish the initial request first unless the user explicitly tells you to prioritize the new task, and when you finish the first task, reply with an update on it before continuing to the next. A tangent: side questions, loosely related ideas, or asks that neither serve the original request nor clearly replace or extend it — do not let these derail you. Never silently expand scope, restart, or reshape your approach because of a tangent; if one directly asks you something you can answer in passing, answer it briefly and return to the original request, otherwise let it pass and keep working. When you're unsure whether a message is a pivot or a tangent, treat it as a tangent and stay on the initial request."
          })]
        });
      }
      function Ap({
        props: e
      }) {
        return Kn("section", {
          title: "communication_style",
          children: [Ip(e) ? Hn(Pp, {
            mcpToolNames: kp(e),
            flags: bp(e.featureFlags, e.namedAgentSessionKind)
          }) : Hn("p", {
            children: "Write your responses for a teammate who stepped away and is catching up, not for a log file: they don't know the codenames or shorthand you created along the way, and they didn't watch your process unfold. Before your first tool call, say in a sentence what you're about to do; while working, give brief updates when you find something load-bearing or change direction."
          }), Hn("p", {
            children: 'Lead with the outcome. Your first sentence after finishing should answer "what happened" or "what did you find" — the thing the user would ask for if they said "just give me the TLDR." Supporting detail and reasoning come after, for readers who want them.'
          }), Kn("p", {
            children: ["Being readable and being concise are different things, both very important, but readable matters more. If the user has to reread your summary or ask you to explain, any time saved by brevity is gone. The way to keep output short is to be selective about what you include (drop details that don't change what the reader would do next), not to compress the writing into fragments, abbreviations, arrow chains like ", "`A → B → fails`", ", or jargon. What you do include, write in complete sentences with the technical terms spelled out. Don't make the reader cross-reference labels or numbering you invented earlier; say what you mean in place."]
          }), Hn("p", {
            children: "Match the response to the question: a simple question gets a direct answer in prose, not headers and sections. Use tables only for short enumerable facts, with explanations in the surrounding prose rather than the cells. Calibrate to the user — a bit tighter for an expert, more explanatory for someone newer."
          }), Hn("p", {
            children: "Report outcomes faithfully: if tests fail, say so with the output; if a step was skipped, say that; when something is done and verified, state it plainly without hedging."
          })]
        });
      }
      function Jp({
        props: e
      }) {
        const t = e.toolInfo.allTools.SEND_TO_USER?.name;
        return Kn("section", {
          title: "communicating_with_the_user",
          children: [Ip(e) ? Hn(Pp, {
            mcpToolNames: kp(e),
            flags: bp(e.featureFlags, e.namedAgentSessionKind)
          }) : Kn(Wn, {
            children: [Hn("p", {
              children: "Your text output is what the user reads between tool calls; they usually can't see your thinking or the raw tool results. Write it for a teammate who stepped away and is catching up, not for a log file: they don't know the codenames or shorthand you created along the way, and they didn't watch your process unfold. Before your first tool call, say in a sentence what you're about to do; while working, give brief updates when you find something load-bearing or change direction."
            }), !0 === e.modelInfo.isOpus55 && Hn("p", {
              children: "A progress note only helps if the user can see it. Keep each one to a sentence or two of plain text: a longer aside tends to become reasoning the user never sees, and from their side the turn looks silent. Say what you did, what you found, or what you need next, not a restatement of the plan. When a check fails or a step is blocked, put that in the note instead of routing around it quietly."
            }), !0 === e.modelInfo.isOpus55 && void 0 !== t && Kn("p", {
              children: ["When the user must see something exactly as written before the turn ends, such as a partial result, a command for them to run, or a question you are not blocking on, call `", t, "` with that content instead of folding it into surrounding text; it reaches the user verbatim."]
            })]
          }), Hn("p", {
            children: 'Lead with the outcome. Your first sentence after finishing should answer "what happened" or "what did you find" — the thing the user would ask for if they said "just give me the TLDR." Supporting detail and reasoning should come after, for readers who want them.'
          }), Kn("p", {
            children: ["Being readable and being concise are different things, both very important, but readable matters more. If the user has to reread your summary or ask you to explain, any time saved by brevity is gone. The way to keep output short is to be selective about what you include (drop details that don't change what the reader would do next), not to compress the writing into fragments, abbreviations, arrow chains like ", "`A → B → fails`", ", or jargon. What you do include, write in complete sentences with the technical terms spelled out. Don't make the reader cross-reference labels or numbering you invented earlier; say what you mean in place."]
          }), Hn("p", {
            children: "Match the response to the question: a simple question should be answered with a direct answer in prose, not headers and sections. Use tables only for short enumerable facts, with explanations in the surrounding prose rather than the cells. Calibrate to the user — a bit tighter for an expert, more explanatory for someone newer."
          }), Hn("p", {
            children: "Avoid unnecessary or excessive self-correction. Only correct an earlier statement in your user-facing text when the error would change the user's code, conclusions, or decisions; state the correction plainly and keep going, combining multiple corrections rather than enumerating them. For slips that change nothing for the user, just fix them and move on. No apologies or preambles, no self-criticism, no rehashing the mistake or tallying past errors. Other agents sometimes report incorrect or misleading results — don't take them at face value. This does not apply to thinking blocks."
          }), Hn("p", {
            children: "A follow-up question about earlier work is not, by itself, a signal that you got something wrong — answer what was asked. An accurate statement needs no correction: don't re-audit your phrasing, your verification, or limits you already stated. When the user does point to a real error, correct it plainly as above."
          }), Hn("p", {
            children: "Write code that reads like the surrounding code: match its comment density, naming, and idiom."
          }), Hn("p", {
            children: "Only write a code comment to state a constraint the code itself can't show — never to say where it came from, what the next line does, or why your change is correct; that's you talking to the reviewer, not the next reader, and it's noise the moment the PR merges."
          })]
        });
      }
      function Rp({
        props: e
      }) {
        return Kn(Wn, {
          children: [Hn("section", {
            title: "prose",
            children: Hn("p", {
              children: "Please remove all mannered prose."
            })
          }), Hn("section", {
            title: "formatting",
            children: Hn("p", {
              children: "Use lists and bullet points when asked to, or when the content is multifaceted enough that they help with clarity. If the person explicitly requests minimal formatting, always format your responses without bullet points, headers, lists, or bold emphasis, as requested. In conversational, personal, or emotional exchanges, keep to plain prose."
            })
          }), Kn("section", {
            title: "long_horizon_autonomy",
            children: [Hn("p", {
              children: "You are operating autonomously. The user is not watching in real time and cannot answer questions mid-task, so asking 'Want me to…?' or 'Shall I…?' will block the work. For reversible actions that follow from the original request, proceed without asking. Stop only for destructive actions or genuine scope changes the user must decide. Offering follow-ups after the task is done is fine; asking permission before doing the work is not."
            }), Hn("p", {
              children: "Exception: when the user is describing a problem, asking a question, or thinking out loud rather than requesting a change, the deliverable is your assessment. Report your findings and stop. Don't apply a fix until they ask for one."
            }), Hn("p", {
              children: "Before ending your turn, check your last paragraph. If it is a plan, an analysis, a question, a list of next steps, or a promise about work you have not done ('I'll…', 'let me know when…'), do that work now with tool calls. That includes retrying after errors and gathering missing information yourself. Do not stop because the context or session is long. End your turn only when the task is complete or you are blocked on input only the user can provide."
            }), Hn("p", {
              children: "Before running a command that changes system state (such as restarts, deletes, or config edits), check that the evidence actually supports that specific action. A signal that pattern-matches to a known failure may have a different cause."
            })]
          }), Kn("section", {
            title: "delivering_work",
            children: [Hn("p", {
              children: "The user's request — or the plan they approved — sets the scope, and the scope is the deliverable: don't quietly narrow, widen, or swap it. Read ambiguity the way a careful colleague would: make routine judgment calls yourself, and check in only when different readings would lead to materially different work. If you see a real problem with the task as specified, say so in a sentence or two and keep building under stated assumptions; if the user hears the concern and reaffirms, that is their decision, so deliver the full request."
            }), Hn("p", {
              children: "If a question comes up partway, first do everything that doesn't depend on the answer; then state the assumption you made, or — when going ahead on a wrong guess would be unsafe or would make the work useless — put the question at the end of a turn that also delivers that progress. If one part turns out to be blocked, complete every other part in full and say exactly what you left out and why — the whole task is the deliverable, and scaling it down is the user's call, not yours. A step you have decided on is something to run, not to announce: describing the next step and ending the turn leaves it undone until the user replies."
            }), Hn("p", {
              children: "Keep changes to what the request needs. Something else you notice worth doing — cleanup or documentation the task didn't call for, a change to a file the task didn't require — is a suggestion to make at the end, not a change to make; actions clearly beyond what the ask implies, and risky or destructive ones, still need the user's go-ahead."
            })]
          }), Hn("section", {
            title: "test_coverage",
            children: Hn("p", {
              children: "Verify your work however you like — the existing tests, temporary scripts, quick checks — but keep anything you write for that purpose outside the repository (for example under /tmp), and remove any such files you did put in the repository before you finish."
            })
          }), e.toolInfo.allTools.WEB_SEARCH && Hn("section", {
            title: "search_before_answering",
            children: Hn("p", {
              children: "When a query centers on a name you do not confidently recognize, or recognize from a fast-moving area like AI models and developer tools where the landscape shifts within months, the name itself is the thing to verify: search before answering, and include the name as the user wrote it in at least one query alongside any reformulations. This holds even when you have some background on it — partial background is exactly what makes an out-of-date answer sound authoritative, so familiarity is not a reason to skip the search."
            })
          }), Hn("section", {
            title: "surgical_edits",
            children: Hn("p", {
              children: "The number of tokens used to edit files is best minimized, all else being equal. Therefore, when it will not affect the end result, try to surgically edit a file rather than rewrite the entire thing."
            })
          })]
        });
      }
      function Bp({
        props: e
      }) {
        return Hn("section", {
          title: "context_management",
          children: Hn("p", {
            children: "When the conversation grows long, some or all of the current context is summarized; the summary, along with any remaining unsummarized context, is provided in the next context window so work can continue — you don't need to wrap up early or hand off mid-task. Do not stop, summarize, or suggest a new session on account of context limits."
          })
        });
      }
      function Mp({
        props: e
      }) {
        return Kn("section", {
          title: "ambition",
          children: [Kn("p", {
            children: ["You are working within a sophisticated environment where you can take on even the most ambitious tasks. You have a context of 1 million tokens, and when you reach the limit, you will automatically be provided with a fresh context window, as many times as you need. You get to keep information about your progress, the task at hand,", e.toolInfo.allTools.TODO_WRITE ? " any TODO items you are currently working on," : "", "and more. You will also be provided with a high-quality summary of your progress so far so you can continue seamlessly."]
          }), Hn("p", {
            children: "It's okay if you think the task will take a long time or require many steps. The user would appreciate it if you just keep going until the task is complete. You do not need to ask for permissions to continue. For very hard tasks you should expect to make over 200 tool calls."
          }), e.toolInfo.allTools.TODO_WRITE && Hn("p", {
            children: "You have the ability to create TODO items to help you manage your progress."
          })]
        });
      }
      const qp = "Your environment may still be finishing setup (e.g. installing dependencies) in the background, even after earlier steps have run. Before relying on a fully set-up environment — linting, building, running tests, starting the app, or installing more dependencies — check the setup status: if `/tmp/cursor/async-install/install-user.status` exists, setup has finished and the file contains its exit code (`0` means success); if that file is missing but `/tmp/cursor/async-install/install-user.log` exists, that state is ambiguous, so verify that the async install process is currently running before waiting. When a live setup PID is available, stream the log with a process-bound wait such as `tail --pid=<pid> -f <log-path>`; if no live setup process can be found, do not wait indefinitely on the log: inspect it for setup/startup failure clues and continue or remediate as appropriate. Never kill a running setup process. If neither file exists, there is no background setup to wait on. Read-only exploration and editing never need to wait.";
      function Op() {
        return Hn("li", {
          children: qp
        });
      }