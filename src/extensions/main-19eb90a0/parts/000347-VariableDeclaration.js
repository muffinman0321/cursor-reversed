const K$ = nt.Yj().describe("A detailed, concrete plan for accomplishing the user's request"),
        V$ = nt.Yj().describe("A short 3-4 word name for the plan. IMPORTANT: This should only be provided on the FIRST CreatePlan call. On subsequent updates, this field will be ignored to keep the plan file name stable."),
        Y$ = nt.Yj().describe("A 1-2 sentence high-level description of the plan that summarizes what will be accomplished"),
        Z$ = nt.Ik({
          id: nt.Yj().describe("Unique identifier for the todo"),
          content: nt.Yj().describe("Description of the todo task")
        }),
        Q$ = nt.YO(Z$).describe("Array of implementation todos"),
        X$ = (e, t, r, n, s) => {
          const o = s?.planModePromptCitation,
            a = s?.modelInfo,
            c = s?.enableCodeLineage,
            u = !1 === n ? void 0 : s?.askQuestionToolName ?? "AskQuestion",
            p = !0 === s?.useNewPlanModePrompts,
            m = s?.requestContext,
            h = m?.env?.artifactsFolder,
            f = void 0 !== m && "string" == typeof h && h.length > 0,
            g = async (r, n, s) => {
              const o = new ts.ThX({
                plan: s.plan
              });
              let i;
              if (t.setPlan((0, Ze.qek)(o, t.getPrivacyMode())), s.todos && s.todos.length > 0 && t.setTodos(s.todos.map(e => (0, Ze.dFU)(e, t.getPrivacyMode()))), f && void 0 !== m) {
                const o = await async function (e) {
                  const {
                      ctx: t,
                      resourceAccessor: r,
                      args: n,
                      toolCallId: s,
                      requestContext: o
                    } = e,
                    i = o.env?.artifactsFolder;
                  if ("string" != typeof i || 0 === i.length) throw new Error("Backend plan write requires requestContext.env.artifactsFolder");
                  const a = gv(o),
                    c = a.join(i, "plans"),
                    l = n.name;
                  if (0 === l.length) throw new Error("CreatePlan name is required and must be non-empty when writing a backend plan file");
                  const u = (0, J.randomUUID)().slice(0, 8),
                    d = function (e) {
                      const t = e.toLowerCase().trim().replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").replace(/[^a-z0-9_]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
                      return t.length > 0 ? t : "plan";
                    }(l),
                    p = `${d}_${u}`,
                    m = a.join(c, `${p}.plan.md`),
                    h = $$(n),
                    f = r.get(gt.Lnu),
                    g = wr(`${s}-backend-plan-write`),
                    y = await f.execute(t, new ks.hY({
                      path: m,
                      fileText: h,
                      toolCallId: s
                    }), {
                      execId: g
                    });
                  switch (y.result.case) {
                    case "success":
                      {
                        const e = y.result.value.path;
                        return {
                          planRegistryEntry: new ts.Tm3({
                            id: p,
                            path: e
                          }),
                          planUri: L$(e)
                        };
                      }
                    case "permissionDenied":
                      {
                        const e = y.result.value;
                        throw new Error(`Backend plan write permission denied: ${e.error ?? e.path}`);
                      }
                    case "noSpace":
                      throw new Error("Backend plan write failed: no space");
                    case "error":
                      throw new Error(`Backend plan write failed: ${y.result.value.error}`);
                    case "rejected":
                      throw new Error(`Backend plan write rejected: ${y.result.value.reason}`);
                    case void 0:
                      throw new Error("Backend plan write failed: unknown result");
                    default:
                      {
                        const e = y.result;
                        throw new Error(`Unhandled write result: ${String(e)}`);
                      }
                  }
                }({
                  ctx: r,
                  resourceAccessor: e,
                  args: s,
                  toolCallId: n,
                  requestContext: m
                });
                t.upsertPlanEntry(o.planRegistryEntry), i = o.planUri;
              }
              return new pF.bK({
                result: {
                  case: "success",
                  value: new pF.Jo()
                },
                planUri: i
              });
            },
            y = nt.Ik({
              name: V$.optional(),
              overview: Y$.optional(),
              plan: K$,
              todos: Q$.optional()
            }),
            w = "UPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan",
            v = a?.isComposer15 ?? !1,
            _ = "UPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan",
            b = e => {
              const t = e.ASK_QUESTION?.name ?? u;
              return void 0 === t ? "Ask the user these questions and wait for the user's response prior to creating your plan." : `Present these to the user using the ${t} tool.`;
            },
            S = e => p ? (e => `Use this tool to create the approval plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.${!v && o ? " When mentioning files, use markdown links with the full file path (for example, `[backend/src/foo.ts](backend/src/foo.ts)`)." : ""}\n\nPLAN QUALITY REQUIREMENTS:\n- Make the plan concise, specific, and executable without re-deciding the approach.\n- Commit to one recommended implementation path; do not include unresolved questions, options, or TBDs.\n- Name primary files, functions, components, configs, tests, schemas, and existing utilities or patterns to reuse when knowable.\n- Include concrete implementation steps. Brief context is fine only when it supports those steps.\n- Specify important defaults, boundaries, and validation criteria.\n- Include verification: tests, commands, manual checks, or exact conditions that would trigger follow-up work.\n- Keep the plan proportional to the request.\n\nTASK ORGANIZATION:\n\nUse 'todos' for organizing implementation tasks:\n- Each todo should be a clear, specific, and actionable task.\n- Each todo needs a unique ID (e.g., "setup-auth") and descriptive content.\n- For implementation plans, provide todos unless the change is truly trivial. If the plan is simple, provide just a few high-level todos.\n\n${v ? _ : w}\n\nAdditional guidelines:\n- Do not put unresolved questions, options, or choices in the plan. Resolve them before calling this tool. ${b(e)}\n- Include low-level details only when they remove ambiguity, such as exact file placement, API names, config keys, schema fields, or validation commands.\n- If the user's request is primarily explanatory or investigative and no code changes are planned, make that explicit. Do not invent implementation todos.\n- Do not use emojis in the plan.${!0 === c ? "\n- If your research uncovered deliberate design decisions, past reversions, or intentional tradeoffs (from CodeLineage or git history), surface these as constraints in your plan. Explain what the proposed changes preserve, what they deliberately change, and how they relate to those prior decisions." : ""}${v ? "\n- The plan will FAIL if arguments aren't given in order of name, overview, plan, todos. Follow the argument ordering." : ""}`)(e) : (e => `Use this tool to create a concise plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The plan should be very concise and actionable, providing the minimum amount of detail for the user to understand and action the plan. It may be helpful to identify the most important couple files you will change, and existing code you will leverage. Cite specific file paths and essential snippets of code.${!v && o ? " When mentioning files, use markdown links with the full file path (for example, `[backend/src/foo.ts](backend/src/foo.ts)`)." : ""} IMPORTANT: Do NOT use markdown tables in plan content (they cannot be rendered for the user); use bullet lists instead. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.\n\n${v ? 'When creating your plan, provide, optionally, a structured list of implementation todos:\n- Each todo should be a clear, specific, and actionable task that can be tracked and completed\n- If the plan is simple, you should provide just a few high-level todos or none at all\n- Each todo needs:\n  - A clear, unique ID (e.g., "setup-auth", "implement-ui", "add-tests")\n  - A descriptive content explaining what needs to be done' : "TASK ORGANIZATION:\n\nUse 'todos' for organizing implementation tasks:\n- Each todo should be a clear, specific, and actionable task\n- Each todo needs a unique ID (e.g., \"setup-auth\") and descriptive content\n- If the plan is simple, provide just a few high-level todos or none at all"}\n\n${v ? _ : w}\n\nAdditional guidelines:\n- Avoid asking clarifying questions in the plan itself. Ask them before calling this tool. ${b(e)}\n- Todos help break down complex plans into manageable, trackable tasks\n- Focus on high-level meaningful decisions rather than low-level implementation details\n- A good plan is glanceable, not a wall of text.${!0 === c ? "\n- If your research uncovered deliberate design decisions, past reversions, or intentional tradeoffs (from CodeLineage or git history), surface these as constraints in your plan. Explain what the proposed changes preserve, what they deliberately change, and how they relate to those prior decisions." : ""}${v ? "\n- The plan will FAIL if arguments aren't given in order of name, overview, plan, todos. Follow the argument ordering." : ""}`)(e);
          return Ar("CREATE_PLAN_V2", {
            name: kO({
              isDsv3Family: "dsv3-1018" === r,
              usePascalCaseToolNames: "dsv3-1018" !== r
            }),
            descriptionGenerator: e => "cursor-0226" !== r || p ? S(e.allTools) : `Use this tool to create a concise plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The plan should be very concise and actionable, providing the minimum amount of detail for the user to understand and action the plan. It may be helpful to identify the most important couple files you will change, and existing code you will leverage. Cite specific file paths and essential snippets of code. IMPORTANT: Do NOT use markdown tables in plan content (they cannot be rendered for the user); use bullet lists instead. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.\n\nWhen creating your plan, provide, optionally, a structured list of implementation todos:\n- Each todo should be a clear, specific, and actionable task that can be tracked and completed\n- Each todo needs:\n  - A clear, unique ID (e.g., "setup-auth", "implement-ui", "add-tests")\n  - A descriptive content explaining what needs to be done\n\nUPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan\n\nAdditional guidelines:\n- Avoid asking clarifying questions in the plan itself. Ask them before calling this tool. ${b(e.allTools)}\n- Focus on high-level meaningful decisions rather than low-level implementation details`,
            parameters: y,
            execute: async (e, t, r, n) => {
              const s = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const o = H$(s, (0, d.VI)(e.withName("createPlanExecute")), !1);
                t.emitPartialToolCall(o.ctx, n.toolCallId, z$(new pF.Ih()));
                const {
                  parser: a,
                  flushPartialToolCall: c
                } = function (e, t, r, n) {
                  const s = n?.emitPartialToolCalls ?? !0,
                    o = new $E({
                      emitPartialTokens: !0
                    });
                  let i = "",
                    a = "",
                    c = "",
                    l = !1;
                  const u = [],
                    d = [];
                  let p = null,
                    m = !1;
                  const h = [];
                  let f = !1,
                    g = !1,
                    y = !1,
                    w = !1,
                    v = !1,
                    _ = !1,
                    b = 0,
                    S = 0;
                  const k = jE(() => {
                    s && t.emitPartialToolCall(e, r.toolCallId, z$(new pF.Ih({
                      args: new pF.zC({
                        plan: i,
                        overview: a,
                        name: c,
                        isProject: l,
                        todos: u,
                        phases: d
                      })
                    })));
                  });
                  return o.onToken = ({
                    token: e,
                    value: t,
                    partial: r
                  }) => {
                    if (e === PE.LEFT_BRACE) return h.push("object"), void (m = !0);
                    if (e === PE.RIGHT_BRACE) return h.pop(), void (m = !1);
                    if (e === PE.COMMA) return void (m = "object" === h[h.length - 1]);
                    if (e === PE.STRING && !0 !== r && m) return void (p = t);
                    e === PE.COLON && (m = !1);
                    const n = 1 === h.length && "object" === h[0];
                    if (e === PE.COLON && "plan" === p && n) f = !0;else if (e === PE.COLON && "name" === p && n) g = !0;else if (e === PE.COLON && "overview" === p && n) y = !0;else if (e === PE.COLON && "isProject" === p && n) w = !0;else {
                      if (e === PE.LEFT_BRACKET) {
                        if (h.push("array"), m = !1, _) S++;else if ("phases" === p) return _ = !0, S = 1, void (g = !1);
                        if (v) b++;else if ("todos" === p) return v = !0, b = 1, void (g = !1);
                      }
                      if (e === PE.RIGHT_BRACKET && (h.pop(), m = !1, v && (b = Math.max(0, b - 1), 0 === b && (v = !1)), _ && (S = Math.max(0, S - 1), 0 === S && (_ = !1))), w && (e === PE.TRUE || e === PE.FALSE)) return l = e === PE.TRUE, w = !1, void k.emitNow();
                      e === PE.STRING && f && !0 === r && (i = t, k.emit()), e === PE.STRING && g && !0 === r && (c = t, k.emit()), e === PE.STRING && y && !0 === r && (a = t, k.emit());
                    }
                  }, o.onValue = ({
                    value: e,
                    key: t,
                    stack: r
                  }) => {
                    1 === r.length && "plan" === t && "string" == typeof e && (i = e, f = !1, k.emit()), 1 === r.length && "overview" === t && "string" == typeof e && (a = e, y = !1, k.emit()), 1 === r.length && "name" === t && "string" == typeof e && (c = e, g = !1, k.emit()), 1 === r.length && "isProject" === t && "boolean" == typeof e && (l = e, w = !1, k.emitNow());
                  }, {
                    parser: o,
                    flushPartialToolCall: k.flush
                  };
                }(o.ctx, t, n, {
                  emitPartialToolCalls: !f
                });
                let l,
                  u = "";
                for await (const e of r) {
                  u += e;
                  try {
                    a.write(e);
                  } catch (e) {
                    if (e instanceof Mr) throw e;
                    const t = e instanceof Error ? e.message : "Invalid JSON";
                    throw new Mr(t);
                  }
                }
                c();
                try {
                  l = JSON.parse(u);
                } catch (e) {
                  const t = e instanceof Error ? e.message : "Invalid JSON";
                  throw new Mr(t);
                }
                const p = y.safeParse(l);
                if (!p.success) throw new Mr(`Invalid arguments: ${p.error.message}`);
                const m = p.data,
                  h = await (async (e, t, r) => {
                    if (void 0 === r.plan || "" === r.plan) throw new Mr("Must provide a non-empty 'plan' for plan creation");
                    const n = new pF.zC({
                      plan: r.plan,
                      overview: r.overview,
                      name: r.name,
                      todos: r.todos?.map(e => new is.kW({
                        id: e.id,
                        content: e.content,
                        status: is.Vj.PENDING,
                        createdAt: BigInt(Date.now()),
                        updatedAt: BigInt(Date.now())
                      }))
                    });
                    return new pF.Ih({
                      args: n,
                      result: new pF.bK({
                        result: {
                          case: "success",
                          value: new pF.Jo()
                        }
                      })
                    });
                  })(0, 0, m),
                  w = new pF.Ih({
                    args: h.args,
                    result: void 0
                  });
                if (h.args && !f) {
                  return await t.executeToolCall(o.ctx, z$(w), n.toolCallId, async e => {
                    const r = await (0, i.ic)(t.listener, e, h.args, n.toolCallId);
                    if (await g(e, n.toolCallId, h.args), !r.result) throw new Error("Missing result in create plan response");
                    return r.result;
                  }, e => z$(new pF.Ih({
                    ...w,
                    result: e
                  })));
                }
                return await t.executeToolCall(o.ctx, z$(w), n.toolCallId, async e => "success" === h.result?.result?.case ? g(e, n.toolCallId, h.args) : h.result, e => z$(new pF.Ih({
                  ...w,
                  result: e
                })));
              } catch (e) {
                s.error = e, s.hasError = !0;
              } finally {
                W$(s);
              }
            },
            render: async (e, t, r) => {
              const {
                result: n,
                planUri: s
              } = t;
              if (s) {
                const e = mF.P.isFileUrl(s) ? mF.P.urlToPath(s) : s;
                return (0, l.hU)(es(Kn(Wn, {
                  children: [Kn("p", {
                    children: ["Plan file created at: ", e]
                  }), Hn("p", {
                    children: "You can read the plan contents from this file. If at any point you can no longer find it there, the user may have moved it to the workspace .cursor/plans/ directory."
                  }), Hn("p", {
                    children: "To update this plan, use your file editing tools directly on this file. The provided to-dos have been added to the file as well in the frontmatter, and should be edited there. Do NOT call create_plan again to update the plan."
                  })]
                })));
              }
              switch (n?.case) {
                case "success":
                  return (0, l.hU)("Plan created successfully");
                case "error":
                  return (0, l.hU)(`Error: ${n.value.error}`);
                case void 0:
                  return (0, l.hU)("Unknown error");
                default:
                  throw new Error(`Unhandled result case: ${String(n)}`);
              }
            },
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return z$(new pF.Ih({
                result: new pF.bK({
                  result: {
                    case: "error",
                    value: new pF.iY({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        };
      var eL = r(19260),
        tL = r(50565),
        rL = function (e, t, r) {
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
        nL = function (e) {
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
      class sL extends Br {
        constructor(e, t) {
          super(ir.UNEXPECTED_ENVIRONMENT, {
            error: `Permission denied: ${e}`,
            clientVisibleErrorMessage: t ? vr : `Permission denied: ${e}`,
            modelVisibleErrorMessage: t ? vr : `Permission denied: ${e}`
          }), this.path = e, this.isReadonly = t;
        }
      }
      function oL(e) {
        return new ts.Dm_({
          tool: {
            case: "deleteToolCall",
            value: e
          }
        });
      }
      sL.telemetryName = "DeletePermissionDeniedError";
      const iL = nt.Ik({
          path: nt.Yj().describe("The absolute path of the file to delete")
        }),
        aL = nt.Ik({
          target_file: nt.Yj().describe("The path of the file to delete, relative to the workspace root."),
          explanation: nt.Yj().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
        });
      const cL = (e, t, r, n) => {
        const s = e.get(gt.RpG),
          o = function (e) {
            switch (e) {
              case "dsv3-1018":
                return aL;
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return iL;
            }
          }(n = n ?? "latest");
        const i = function (e) {
            switch (e) {
              case "dsv3-1018":
                return "delete_file";
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return "Delete";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(n),
          a = function (e) {
            switch (e) {
              case "dsv3-1018":
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "haiku":
                return "Deletes a file at the specified path. The operation will fail gracefully if:\n    - The file doesn't exist\n    - The operation is rejected for security reasons\n    - The file cannot be deleted";
              case "gpt5-codex":
              case "codex-cloud":
                return "Delete file at specified path relative to workspace root; fails gracefully if file doesn't exist, security rejection, or undeletable.";
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(n);
        return Ar("DELETE", {
          name: i,
          descriptionGenerator: e => a,
          parameters: o,
          execute: $r(o, async (e, n, o, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const c = rL(a, (0, d.VI)(e.withName("deleteExecute")), !1),
                l = "path" in o ? o.path : o.target_file,
                u = (rL(a, await t.waitForLock(c.ctx, l), !1), new eL.dn({
                  path: l,
                  toolCallId: i.toolCallId
                })),
                p = new tL.Y({
                  args: u,
                  result: void 0
                }),
                m = await n.executeToolCall(c.ctx, oL(p), i.toolCallId, async e => {
                  const t = wr(i.toolCallId),
                    r = await s.execute(e, u, {
                      execId: t,
                      hookContextCollector: i.hookContextCollector
                    });
                  switch (r.result.case) {
                    case "success":
                      return r;
                    case "fileNotFound":
                      throw new Or(`File not found: ${r.result.value.path}`);
                    case "notFile":
                      throw new Or(`Path is not a file (${r.result.value.actualType}): ${r.result.value.path}`);
                    case "permissionDenied":
                      throw new sL(r.result.value.path, r.result.value.isReadonly);
                    case "fileBusy":
                      throw new Or(`File is busy: ${r.result.value.path}`);
                    case "rejected":
                      throw new qr(r.result.value.reason || "File deletion rejected");
                    case "error":
                      throw new Error(`Error deleting file ${r.result.value.path}: ${r.result.value.error}`);
                    default:
                      throw new Error(`Unexpected result case: ${r.result.case}`);
                  }
                }, e => oL(new tL.Y({
                  ...p,
                  result: e
                })), i.hookContextCollector);
              if ("success" === m.result.case) {
                const e = m.result.value.prevContent;
                r.recordFileState(m.result.value.path, void 0, e);
              }
              return m;
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              nL(a);
            }
          }, oL(new tL.Y())),
          render: async (e, {
            result: t
          }, r) => {
            switch (t.case) {
              case "success":
                return (0, l.hU)(`Successfully deleted file: ${t.value.path} (${Number(t.value.fileSize)} bytes)`);
              case "fileNotFound":
                return (0, l.hU)(`File not found: ${t.value.path}`);
              case "notFile":
                return (0, l.hU)(`Path is not a file (${t.value.actualType}): ${t.value.path}`);
              case "permissionDenied":
                return t.value.isReadonly ? (0, l.hU)(vr) : (0, l.hU)(`Permission denied: ${t.value.path}`);
              case "fileBusy":
                return (0, l.hU)(`File is busy: ${t.value.path}`);
              case "error":
                return (0, l.hU)(`Error deleting file ${t.value.path}: ${t.value.error}`);
              case "rejected":
                return (0, l.hU)(t.value.reason ? `File deletion rejected: ${t.value.reason}` : `File deletion rejected: ${t.value.path}`);
              case void 0:
                return (0, l.hU)("Unknown error");
              default:
                throw new Error(`Unhandled result case: ${t}`);
            }
          },
          serializeError: e => {
            if (e instanceof sL) return oL(new tL.Y({
              result: new eL.Pi({
                result: {
                  case: "permissionDenied",
                  value: new eL.QG({
                    path: e.path,
                    isReadonly: e.isReadonly
                  })
                }
              })
            }));
            if (e instanceof qr) return oL(new tL.Y({
              result: new eL.Pi({
                result: {
                  case: "rejected",
                  value: new eL.iq({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return oL(new tL.Y({
              result: new eL.Pi({
                result: {
                  case: "error",
                  value: new eL.GU({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      class lL extends Error {
        constructor(e) {
          super(e), this.name = "CodexError", Object.setPrototypeOf(this, lL.prototype);
        }
      }
      var uL;
      !function (e) {
        e.ADD = "add", e.DELETE = "delete", e.UPDATE = "update";
      }(uL || (uL = {}));
      const dL = "*** Begin Patch",
        pL = "*** End Patch",
        mL = "*** End of File",
        hL = {
          "‐": "-",
          "‑": "-",
          "‒": "-",
          "–": "-",
          "—": "-",
          "−": "-",
          "“": '"',
          "”": '"',
          "„": '"',
          "«": '"',
          "»": '"',
          "‘": "'",
          "’": "'",
          "‛": "'",
          " ": " ",
          " ": " "
        },
        fL = /[\u2010\u2011\u2012\u2013\u2014\u2212\u201C\u201D\u201E\u00AB\u00BB\u2018\u2019\u201B\u00A0\u202F]/g;
      function gL(e) {
        const t = e.normalize("NFC");
        return -1 === t.search(fL) ? t : t.replace(fL, e => hL[e] ?? e);
      }
      class yL {
        constructor(e) {
          this.index = 0, this.fuzz = 0, this.lines = e;
        }
        is_done(e) {
          return this.index >= this.lines.length || !!e?.some(e => this.lines[this.index].startsWith(e.trim()));
        }
        startswith(e) {
          return (Array.isArray(e) ? e : [e]).some(e => this.lines[this.index].startsWith(e));
        }
        read_str(e = "", t = !1) {
          if (this.index >= this.lines.length) throw new lL(`Index: ${this.index} >= ${this.lines.length}`);
          if (this.lines[this.index].startsWith(e)) {
            const r = t ? this.lines[this.index] : this.lines[this.index].slice(e.length);
            return this.index += 1, r ?? "";
          }
          return "";
        }
        parse(e) {
          return this.parse_update_file(e);
        }
        parse_update_file(e) {
          const t = {
              type: uL.UPDATE,
              chunks: []
            },
            r = e.split("\n");
          let n = 0;
          for (; !this.is_done([pL, mL]);) {
            const e = this.read_str("@@ ");
            let s = "";
            if (e || "@@" !== this.lines[this.index] || (s = this.lines[this.index], this.index += 1), !e && !s && 0 !== n) throw new lL(`Expected update hunk to start with a @@ context marker, got: '${this.lines[this.index]}'`);
            if (e.trim()) {
              let t = !1;
              const s = e => gL(e);
              if (!r.slice(0, n).some(t => s(t) === s(e))) for (let o = n; o < r.length; o++) if (s(r[o]) === s(e)) {
                n = o + 1, t = !0;
                break;
              }
              if (!t && !r.slice(0, n).some(t => s(t.trim()) === s(e.trim()))) for (let o = n; o < r.length; o++) if (s(r[o].trim()) === s(e.trim())) {
                n = o + 1, this.fuzz += 1, t = !0;
                break;
              }
            }
            const [o, i, a, c] = wL(this.lines, this.index),
              [l, u] = _L(r, o, n, c);
            if (-1 === l) {
              const e = o.join("\n");
              throw new lL(`Failed to find context:\n${e}`);
            }
            this.fuzz += u;
            for (const e of i) e.orig_index += l, t.chunks.push(e);
            n = l + o.length, this.index = a;
          }
          return t;
        }
        apply_patch(e, t) {
          const r = t.chunks.sort((e, t) => e.orig_index - t.orig_index),
            n = e.split("\n"),
            s = [],
            o = [];
          let i = 0,
            a = 0,
            c = null;
          for (const e of r) {
            const t = e.orig_index - i;
            if (a += t, t <= 10 && null !== c) {
              e.ins_lines.length;
              c.lines.push(...n.slice(i, i + t)), c.end_line_number = a + e.ins_lines.length + 5 + 1;
            } else null !== c && (c.lines.push(...n.slice(i, i + 5)), o.push(c)), c = {
              start_line_number: a - 5 + 1,
              end_line_number: a + e.ins_lines.length + 5 + 1,
              lines: n.slice(e.orig_index - 5, e.orig_index)
            };
            c.lines.push(...e.ins_lines), a += e.ins_lines.length, s.push(...n.slice(i, e.orig_index)), s.push(...e.ins_lines), i = e.orig_index + e.del_lines.length;
          }
          return null !== c && (c.lines.push(...n.slice(i, i + 5)), o.push(c)), s.push(...n.slice(i)), {
            newLines: s,
            citations: o
          };
        }
      }