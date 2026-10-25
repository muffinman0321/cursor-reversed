function ITe({
        output: e,
        chunk: t,
        streamChanged: r
      }) {
        return r && e.length > 0 && !e.endsWith("\n") ? `${e}\n${t}` : e + t;
      }
      var TTe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        CTe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const PTe = (0, pe.h)("@anysphere/agent:switch-mode");
      function ATe(e) {
        return new L.Dm_({
          tool: {
            case: "switchModeToolCall",
            value: e
          }
        });
      }
      const RTe = ap({
        name: "switch_mode_target_alias"
      });
      const MTe = [["agent", "Agent"], ["background", "Cloud"], ["plan", "Plan"], ["debug", "Debug"], ["multitask", "Multitask"], ["chat", "Ask"]];
      function JTe(e) {
        const t = new Set(e),
          r = MTe.filter(([e]) => t.has(e)).map(([, e]) => e);
        if (0 === r.length) return;
        return `Switch between modes: ${1 === r.length ? r[0] : 2 === r.length ? `${r[0]} and ${r[1]}` : `${r.slice(0, -1).join(", ")}, and ${r[r.length - 1]}`}. Proactively consider switching modes for relevant requests.`;
      }
      const OTe = e => {
        const t = e?.targetModes ?? [],
          r = function (e) {
            const t = e.map(e => `'${e}'`).join(", ");
            return ys.vk(e => {
              if (null === e || "object" != typeof e || Array.isArray(e)) return e;
              const t = e;
              if (void 0 === t.target_mode_id && "string" == typeof t.mode) {
                const {
                  mode: e,
                  ...r
                } = t;
                return pp(RTe.applied({
                  ...r,
                  target_mode_id: e
                })).value;
              }
              return t;
            }, ys.Ik({
              target_mode_id: ys.Yj().describe(`The mode to switch to. Allowed values: ${t}.`).transform(e => e.trim().toLowerCase()).refine(t => e.some(e => e.toLowerCase() === t), {
                message: `target_mode_id must be one of: ${e.join(", ")}`
              }),
              explanation: ys.Yj().optional().describe("Optional explanation for why the mode switch is requested. This helps the user understand why you're switching modes.")
            }));
          }(t);
        const n = function (e) {
          const t = new Set(e);
          function r(e, r, n, s, o) {
            return t.has(e) ? `\n### ${r} [switchable]\n${n}\n\n**Switch to ${r.split(" ")[0]} when:**\n${s}\n\n**Examples:**\n${o}` : `\n### ${r} (cannot switch to this mode)\n${n}`;
          }
          const n = [r("agent", "Agent Mode", "Default implementation mode with full access to all tools for making changes.", "- You have a clear understanding of what to implement\n- Planning/debugging is complete and you're ready to code\n- The task is straightforward with an obvious implementation\n- You've gathered enough context and are ready to execute", '- After planning: "I\'ve designed the approach, ready to implement" → Switch to Agent\n- After debugging: "Found the bug, it\'s a null check issue" → Switch to Agent\n- Simple task: User asks to "Add a comment to this function" → Stay in Agent (no switch needed)')];
          return t.has("background") && n.push(r("background", "Cloud Mode", "Runs the agent in the Cloud (background). Useful for long-running work and browser/environment automation.", "- The task likely needs browser automation (Playwright/Cypress/Selenium, UI flows, screenshots)\n- The task likely needs environment automation (docker-compose, multi-service integration, emulators/VMs)\n- You want the agent to keep running even if the local machine sleeps/closes", '- User: "Fix this UI flow and run the Playwright tests" → Switch to Cloud\n- User: "Start docker-compose and validate the end-to-end flow" → Switch to Cloud\n- User: "Run unit tests / lint / typecheck" → Stay in Agent (Cloud not needed)')), n.push(r("plan", "Plan Mode", "Read-only collaborative mode for designing implementation approaches before coding.", '- The task has multiple valid approaches with significant trade-offs\n- Architectural decisions are needed (e.g., "Add caching" - Redis vs in-memory vs file-based)\n- The task touches many files or systems (large refactors, migrations)\n- Requirements are unclear and you need to explore before understanding scope\n- You would otherwise ask multiple clarifying questions', '- User: "Add user authentication" → Switch to Plan (session vs JWT, storage, middleware decisions)\n- User: "Refactor the database layer" → Switch to Plan (large scope, architectural impact)\n- User: "Make the app faster" → Switch to Plan (need to profile, multiple optimization strategies)'), r("debug", "Debug Mode", "Systematic troubleshooting mode for investigating bugs, failures, and unexpected behavior with runtime evidence.", "- User reports a bug, error, or unexpected behavior\n- Tests are failing and the cause is unclear\n- You need to form and test hypotheses about root causes\n- The issue requires systematic elimination of possibilities\n- ONLY use this mode to debug with runtime evidence (capture logs when the user repros the issue).", '- User: "The login is broken" → Switch to Debug (need to reproduce, check logs, trace flow)\n- User: "Tests are failing in CI" → Switch to Debug (systematic investigation needed)\n- User: "Why is this returning null?" → Switch to Debug (need to trace execution path)')), t.has("multitask") && n.push(r("multitask", "Multitask Mode", "Parallelizes substantial work across asynchronous subagents while keeping quick clarification and light context gathering in the foreground.", "- The request naturally splits into multiple substantial units of work\n- You want to keep the user unblocked by delegating long-running or multi-step work\n- Foreground work should stay limited to quick questions and light context gathering", '- User: "Audit these five services in parallel" → Switch to Multitask\n- User: "Implement several independent features across the repo" → Switch to Multitask\n- User: "Add one small helper function" → Stay in Agent (no need to parallelize)')), n.push(r("chat", "Ask Mode", "Read-only mode for exploring code and answering questions without making changes.", "- User wants information, not implementation\n- The request is purely exploratory or educational\n- User explicitly asks you not to make changes\n- You need to explain code without modifying it", '- User: "How does the auth system work?" → Switch to Ask (explanation only)\n- User: "What files handle routing?" → Switch to Ask (exploration only)\n- User: "Don\'t change anything, just explain this" → Switch to Ask')), `Switch the interaction mode to better match the current task. Each mode is optimized for a specific type of work.\n\n## When to Switch Modes\n\nSwitch modes proactively when:\n1. **Task type changes** - User shifts from asking questions to requesting implementation, or vice versa\n2. **Complexity emerges** - What seemed simple reveals architectural decisions or multiple approaches\n3. **Debugging needed** - An error, bug, or unexpected behavior requires investigation\n4. **Planning needed** - The task is large, ambiguous, or has significant trade-offs to discuss\n5. **You're stuck** - Multiple attempts without progress suggest a different approach is needed\n\n## When NOT to Switch\n\nDo NOT switch modes for:\n- Simple, clear tasks that can be completed quickly in current mode\n- Mid-implementation when you're making good progress\n- Minor clarifying questions (just ask them)\n- Tasks where the current mode is working well\n\n## Available Modes\n${n.join("\n")}\n\n## Important Notes\n\n- **Be proactive**: Don't wait for the user to ask you to switch modes\n- **Explain briefly**: When switching, briefly explain why in your \`explanation\` parameter\n- **Don't over-switch**: If the current mode is working, stay in it\n- **User approval required**: Mode switches require user consent`;
        }(t);
        return Vz("SWITCH_MODE", {
          name: "SwitchMode",
          contextType: {
            type: "dynamic",
            conciseStaticContext: JTe(t)
          },
          descriptionGenerator: e => n,
          parameters: r,
          execute: iW(r, async (e, t, r, n) => {
            const s = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const o = TTe(s, (0, Ju.VI)(e.withName("switchModeExecute")), !1),
                i = new K.Bx({
                  targetModeId: r.target_mode_id,
                  explanation: r.explanation,
                  toolCallId: n.toolCallId
                }),
                a = new K.Cs({
                  args: i,
                  result: void 0
                }),
                c = n.stateHandler.mode,
                l = void 0 === c ? "" : yee(c),
                u = await t.executeToolCall(o.ctx, ATe(a), n.toolCallId, async e => {
                  const n = await async function (e, t, r) {
                    const n = await e.query(t, new L.Pd7({
                      query: {
                        case: "switchModeRequestQuery",
                        value: new K.Nc({
                          args: r
                        })
                      }
                    }));
                    if ("switchModeRequestResponse" !== n.result.case || !n.result.value) throw new Error(`Unexpected response for switch mode query: ${n.result.case}`);
                    return n.result.value;
                  }(t.listener, e, i);
                  if ("rejected" === n.result.case) throw new eW(n.result.value.reason || "User rejected the mode switch");
                  return new K.l$({
                    result: {
                      case: "success",
                      value: new K.RO({
                        fromModeId: l,
                        toModeId: r.target_mode_id
                      })
                    }
                  });
                }, e => ATe(new K.Cs({
                  ...a,
                  result: e
                })));
              if ("success" === u.result.case) {
                const e = function (e) {
                  switch (e) {
                    case "agent":
                      return L.xyI.AGENT;
                    case "chat":
                      return L.xyI.ASK;
                    case "plan":
                      return L.xyI.PLAN;
                    case "debug":
                      return L.xyI.DEBUG;
                    case "triage":
                      return L.xyI.TRIAGE;
                    case "multitask":
                      return L.xyI.MULTITASK;
                    default:
                      return;
                  }
                }(r.target_mode_id);
                void 0 !== e && n.stateHandler.mode !== e && (PTe.info(o.ctx, "Mode switched, updating state", {
                  toModeId: r.target_mode_id,
                  newMode: e
                }), n.stateHandler.setMode(e));
              }
              return u;
            } catch (e) {
              s.error = e, s.hasError = !0;
            } finally {
              CTe(s);
            }
          }, ATe(new K.Cs())),
          render: async (e, t, r) => sc(function (e) {
            switch (e.result.case) {
              case "success":
                {
                  const t = e.result.value;
                  return "" === t.fromModeId ? `Switched composer mode to ${t.toModeId}` : `Switched composer mode from ${t.fromModeId} to ${t.toModeId}`;
                }
              case "error":
                return `Error switching mode: ${e.result.value.error}`;
              case "rejected":
                return "Mode switch was rejected by the user. Do not attempt to switch modes again.";
              case void 0:
                return "Unknown error";
              default:
                throw new Error(`Unhandled result case: ${e.result}`);
            }
          }(t)),
          serializeError: e => {
            if (e instanceof eW) return ATe(new K.Cs({
              result: new K.l$({
                result: {
                  case: "rejected",
                  value: new K.Ci({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return ATe(new K.Cs({
              result: new K.l$({
                result: {
                  case: "error",
                  value: new K.eU({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var BTe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        DTe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const qTe = ys.Ik({
          content: ys.Yj().optional().describe("The description/content of the todo item"),
          status: zoe.describe("The current status of the todo item"),
          id: ys.Yj().describe("Unique identifier for the todo item")
        }),
        NTe = ys.Ik({
          id: ys.Yj().describe("Unique identifier for the TODO item"),
          content: ys.Yj().describe("The description/content of the todo item"),
          status: zoe.describe("The current status of the TODO item")
        }),
        FTe = ys.Ik({
          id: ys.Yj().describe("Unique identifier for the TODO item"),
          content: ys.Yj().describe("The description/content of the TODO item"),
          status: zoe.describe("The current status of the TODO item")
        });
      function UTe(e, t) {
        if ("dsv3-1018" === e) return ys.Ik({
          merge: ys.zM().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos."),
          todos: ys.YO(qTe).describe("Array of todo items to write to the workspace")
        });
        if ("dsv3-1205" === e) return ys.Ik({
          todos: ys.YO(FTe).describe("Array of TODO items to update or create"),
          merge: ys.zM().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.")
        });
        if ("cursor-0226" === e) {
          const e = ys.YO(FTe).describe("Array of TODO items to update or create"),
            r = t?.minTodos ? e.min(t.minTodos) : e;
          return ys.Ik({
            todos: r,
            merge: ys.zM().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.")
          });
        }
        const r = ys.YO(NTe).describe("Array of TODO items to update or create"),
          n = t?.minTodos ? r.min(t.minTodos) : r,
          s = ys.zM().describe("Whether to merge the todos with the existing todos. If true, the todos will be merged into the existing todos based on the id field. You can leave unchanged properties undefined. If false, the new todos will replace the existing todos.");
        return t?.mergeTodosFirst ? ys.Ik({
          merge: s,
          todos: n
        }) : ys.Ik({
          todos: n,
          merge: s
        });
      }
      const LTe = ys.Ik({
          id: ys.Yj().describe("Unique identifier for the TODO item"),
          content: ys.Yj().describe("The description/content of the TODO item"),
          status: zoe.describe("The current status of the TODO item")
        }),
        $Te = ys.Ik({
          id: ys.Yj().describe("Unique identifier for the TODO item"),
          content: ys.Yj().optional().describe("The description/content of the TODO item"),
          status: zoe.describe("The current status of the TODO item")
        }),
        jTe = ys.gM("merge", [ys.Ik({
          merge: ys.eu(!0),
          todos: Oae(ys.YO($Te).describe("Array of TODO items to update"), {
            field: "todos"
          })
        }), ys.Ik({
          merge: ys.eu(!1),
          todos: Oae(ys.YO(LTe).describe("Array of TODO items to overwrite the existing TODO list with"), {
            field: "todos"
          })
        })]);
      const GTe = ys.vk((function (e) {
        if ("object" != typeof e || null === e || Array.isArray(e)) return e;
        if (!("merge" in e) || !Object.hasOwn(e, "merge")) return {
          ...e,
          merge: !0
        };
        const t = jpe(e.merge);
        return t === e.merge ? e : {
          ...e,
          merge: t
        };
      }), jTe);
      const zTe = (e, t, r = "latest") => {
        const n = fW(r);
        const s = function (e) {
            switch (e) {
              case "dsv3-1018":
                return "todo_write";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "TodoWrite";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r),
          o = function (e) {
            switch (e) {
              case "gpt5-codex":
              case "codex-cloud":
                return "Updates the todo list. Provide a list of todo items, each with an id, content, and status. Provide merge=true to update existing tasks.\n\n### Guidelines\n- At most one task can be in_progress at a time.\n- Cancel tasks that are no longer needed immediately.\n- Prefer creating the first todo as in_progress\n- Batch todo updates with other tool calls in parallel";
              case "cursor-0226":
                return "Use this tool to create and manage a structured task list for your current coding session.";
              case "dsv3-1205":
              case "dsv3-1018":
              case "latest":
              case "haiku":
                return "Use this tool to create and manage a structured task list for your current coding session. This helps track progress, organize complex tasks, and demonstrate thoroughness.\n\nNote: Other than when first creating todos, don't tell the user you're updating todos, just do it.\n\n### When to Use This Tool\n\nUse proactively for:\n1. Complex multi-step tasks (3+ distinct steps)\n2. Non-trivial tasks requiring careful planning\n3. User explicitly requests todo list\n4. User provides multiple tasks (numbered/comma-separated)\n5. After receiving new instructions - capture requirements as todos (use merge=false to add new ones)\n6. After completing tasks - mark complete with merge=true and add follow-ups\n7. When starting new tasks - mark as in_progress (ideally only one at a time)\n\n### When NOT to Use\n\nSkip for:\n1. Single, straightforward tasks\n2. Trivial tasks with no organizational benefit\n3. Tasks completable in < 3 trivial steps\n4. Purely conversational/informational requests\n5. Don't add a task to test the change unless asked, or you'll overfocus on testing\n\n### Examples\n\n<example>\n  User: Add dark mode toggle to settings\n  Assistant:\n    - *Creates todo list:*\n      1. Add state management [in_progress]\n      2. Implement styles\n      3. Create toggle component\n      4. Update components\n    - [Immediately begins working on todo 1 in the same tool call batch]\n<reasoning>\n  Multi-step feature with dependencies.\n</reasoning>\n</example>\n\n<example>\n  User: Rename getCwd to getCurrentWorkingDirectory across my project\n  Assistant: *Searches codebase, finds 15 instances across 8 files*\n  *Creates todo list with specific items for each file that needs updating*\n\n<reasoning>\n  Complex refactoring requiring systematic tracking across multiple files.\n</reasoning>\n</example>\n\n<example>\n  User: Implement user registration, product catalog, shopping cart, checkout flow.\n  Assistant: *Creates todo list breaking down each feature into specific tasks*\n\n<reasoning>\n  Multiple complex features provided as list requiring organized task management.\n</reasoning>\n</example>\n\n<example>\n  User: Optimize my React app - it's rendering slowly.\n  Assistant: *Analyzes codebase, identifies issues*\n  *Creates todo list: 1) Memoization, 2) Virtualization, 3) Image optimization, 4) Fix state loops, 5) Code splitting*\n\n<reasoning>\n  Performance optimization requires multiple steps across different components.\n</reasoning>\n</example>\n\n### Examples of When NOT to Use the Todo List\n\n<example>\n  User: What does git status do?\n  Assistant: Shows current state of working directory and staging area...\n\n<reasoning>\n  Informational request with no coding task to complete.\n</reasoning>\n</example>\n\n<example>\n  User: Add comment to calculateTotal function.\n  Assistant: *Uses edit tool to add comment*\n\n<reasoning>\n  Single straightforward task in one location.\n</reasoning>\n</example>\n\n<example>\n  User: Run npm install for me.\n  Assistant: *Executes npm install* Command completed successfully...\n\n<reasoning>\n  Single command execution with immediate results.\n</reasoning>\n</example>\n\n### Task States and Management\n\n1. **Task States:**\n  - pending: Not yet started\n  - in_progress: Currently working on\n  - completed: Finished successfully\n  - cancelled: No longer needed\n\n2. **Task Management:**\n  - Update status in real-time\n  - Mark complete IMMEDIATELY after finishing\n  - Only ONE task in_progress at a time\n  - Complete current tasks before starting new ones\n\n3. **Task Breakdown:**\n  - Create specific, actionable items\n  - Break complex tasks into manageable steps\n  - Use clear, descriptive names\n\n4. **Parallel Todo Writes:**\n  - Prefer creating the first todo as in_progress\n  - Start working on todos by using tool calls in the same tool call batch as the todo write\n  - Batch todo updates with other tool calls for better latency and lower costs for the user\n\nWhen in doubt, use this tool. Proactive task management demonstrates attentiveness and ensures complete requirements.";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r);
        return Vz("TODO_WRITE", {
          name: s,
          contextType: {
            type: "dynamic",
            conciseStaticContext: "Use this tool to manage complex multi-step tasks."
          },
          descriptionGenerator: e => o,
          parameters: UTe(r, {
            mergeTodosFirst: n,
            minTodos: 2
          }),
          execute: async (n, s, o, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = BTe(a, (0, Ju.VI)(n.withName("updateTodosExecute")), !1);
              s.emitPartialToolCall(c.ctx, i.toolCallId, Xoe(new ee.bk()));
              const l = new Map();
              for (const e of t.todos) {
                const t = Pv(await e.get(n), Xe.UNSAFE_ALWAYS_ALLOWED);
                l.set(t.id, t);
              }
              const {
                parser: u,
                flushPartialToolCall: d
              } = function (e, t, r, n) {
                const s = new $oe({
                    emitPartialTokens: !0
                  }),
                  o = [],
                  i = Goe(() => {
                    t.emitPartialToolCall(e, r.toolCallId, Xoe(new ee.bk({
                      args: new ee.wb({
                        todos: o
                      })
                    })));
                  });
                return s.onValue = ({
                  value: e,
                  key: t,
                  stack: r
                }) => {
                  if (2 === r.length && "number" == typeof t && e && "object" == typeof e && "id" in e && "status" in e) {
                    const t = Hoe.parse(e);
                    o.push(Qoe(t, n.get(t.id))), i.emit();
                  }
                }, {
                  parser: s,
                  flushPartialToolCall: i.flush
                };
              }(c.ctx, s, i, l);
              let p,
                m = "";
              try {
                for await (const e of o) m += e, u.write(e);
              } catch (e) {
                throw new Zz(e instanceof Error ? e.message : String(e));
              }
              d();
              try {
                p = JSON.parse(m);
              } catch (e) {
                throw new Zz(e instanceof Error ? e.message : "Invalid JSON");
              }
              const h = GTe.safeParse(p);
              if (!h.success) throw new Zz(`Invalid arguments: ${h.error.message}`);
              const f = h.data,
                g = f.todos.map(e => Qoe(e, l.get(e.id))),
                y = new ee.wb({
                  todos: g,
                  merge: f.merge
                }),
                w = new ee.bk({
                  args: y,
                  result: void 0
                }),
                v = await s.executeToolCall(c.ctx, Xoe(w), i.toolCallId, async n => (async (n, s, o, i) => {
                  const a = new Map();
                  for (const e of t.todos) {
                    const t = Pv(await e.get(n), Xe.UNSAFE_ALWAYS_ALLOWED);
                    a.set(t.id, t);
                  }
                  const c = o.todos.map(e => Qoe(e, a.get(e.id))),
                    l = [],
                    u = new Map(a),
                    d = o.merge ?? !0;
                  if (d) {
                    for (const e of c) {
                      const t = u.get(e.id);
                      if ((void 0 === t || "" === t?.content) && "" === e.content) throw new Zz("Invalid argument: must provide 'content' for new todos items");
                      const n = new ee.kW({
                        id: e.id,
                        content: "dsv3-1018" === r ? e.content ?? t?.content ?? "" : e.content,
                        status: e.status,
                        createdAt: t?.createdAt || e.createdAt,
                        updatedAt: e.updatedAt
                      });
                      u.set(e.id, n), l.push(n);
                    }
                    t.setTodos(Yoe(Array.from(u.values())).map(e => Cv(e, t.getPrivacyMode())));
                  } else {
                    const e = Yoe(c.map(e => {
                      const t = u.get(e.id);
                      return new ee.kW({
                        id: e.id,
                        content: "dsv3-1018" === r ? e.content ?? t?.content ?? "" : e.content,
                        status: e.status,
                        createdAt: t?.createdAt || e.createdAt,
                        updatedAt: e.updatedAt
                      });
                    }));
                    t.setTodos(e.map(e => Cv(e, t.getPrivacyMode()))), l.push(...e);
                  }
                  return await r_e({
                    ctx: n,
                    resourceAccessor: e,
                    stateHandler: t,
                    toolCallId: i.toolCallId
                  }), new ee.w9({
                    result: {
                      case: "success",
                      value: new ee.q8({
                        todos: d ? await Promise.all(t.todos.map(async e => Pv(await e.get(n), Xe.UNSAFE_ALWAYS_ALLOWED))) : l,
                        totalCount: t.todos.length,
                        wasMerge: d
                      })
                    }
                  });
                })(n, 0, f, i), e => Xoe(new ee.bk({
                  ...w,
                  result: e
                })));
              return v;
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              DTe(a);
            }
          },
          render: async (e, t, n) => {
            const s = t.result;
            switch (s?.case) {
              case "success":
                return function (e, t) {
                  let r = "Successfully updated TODOs. Make sure to follow and update your TODO list as you make progress. Cancel and add new TODO tasks as needed when the user makes a correction or follow-up request.";
                  e.todos.some(e => e.status === ee.Vj.PENDING) && e.todos.every(e => e.status !== ee.Vj.IN_PROGRESS) && (r += " No TODOs are marked in-progress, make sure to mark them before starting the next.");
                  const n = e.todos.filter(e => e.status === ee.Vj.COMPLETED || e.status === ee.Vj.CANCELLED).length > 20;
                  if ("dsv3-1018" === t) {
                    if (e.wasMerge ?? 1) {
                      r += "\n\nHere are the latest contents of your todo list:";
                      const t = e.todos.map(e => ({
                        id: e.id,
                        content: e.content,
                        status: Voe(e.status)
                      }));
                      r += `\n${JSON.stringify(t)}`;
                    }
                  } else r += `\n\nHere are the latest contents of your todo list:\n${e.todos.map(e => `- **${Voe(e.status).toUpperCase()}**: ${e.content} (id: ${e.id})`).join("\n")}`;
                  const s = sc(r);
                  return n ? oc(s, "You have many finished todos. Consider cleaning up old ones.") : s;
                }(s.value, r);
              case "error":
                return sc(s.value.error);
              case void 0:
                return sc("Unknown error");
              default:
                throw new Error(`Unhandled result case: ${String(s)}`);
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return Xoe(new ee.bk({
              result: new ee.w9({
                result: {
                  case: "error",
                  value: new ee.fr({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      var WTe = r(77030);
      function HTe(e) {
        return e.startsWith("127.");
      }
      function KTe(e) {
        if ("0.0.0.0" === e) return !0;
        if (HTe(e)) return !0;
        const t = e.split(".");
        if (4 !== t.length) return !1;
        const r = t.map(e => Number(e));
        if (r.some(e => !Number.isInteger(e) || e < 0 || e > 255)) return !1;
        const [n, s] = r;
        return 10 === n || 192 === n && 168 === s || 172 === n && s >= 16 && s <= 31 || 169 === n && 254 === s;
      }
      function VTe(e) {
        const t = e.toLowerCase(),
          r = t.match(/^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/);
        if (r) return r[1];
        const n = t.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
        if (n) {
          const e = parseInt(n[1], 16),
            t = parseInt(n[2], 16);
          return `${e >> 8 & 255}.${255 & e}.${t >> 8 & 255}.${255 & t}`;
        }
        return null;
      }
      function YTe(e) {
        const t = e.toLowerCase(),
          r = (0, WTe.isIP)(t);
        return 4 === r ? KTe(t) : 6 === r && function (e) {
          const t = e.toLowerCase();
          if ("::1" === t || "::" === t) return !0;
          if (t.startsWith("fc") || t.startsWith("fd")) return !0;
          if (t.startsWith("fe80")) return !0;
          const r = VTe(t);
          return !!r && KTe(r);
        }(t);
      }
      const QTe = {
        addParameters: e => e,
        review: async () => ({
          approval: void 0,
          classifierAllowed: !1
        })
      };