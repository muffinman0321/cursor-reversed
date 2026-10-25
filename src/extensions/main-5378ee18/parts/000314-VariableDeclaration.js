const aqe = ys.Yj().describe("A detailed, concrete plan for accomplishing the user's request"),
        lqe = ys.Yj().describe("A short 3-4 word name for the plan. IMPORTANT: This should only be provided on the FIRST CreatePlan call. On subsequent updates, this field will be ignored to keep the plan file name stable."),
        cqe = ys.Yj().describe("A 1-2 sentence high-level description of the plan that summarizes what will be accomplished"),
        uqe = ys.Ik({
          id: ys.Yj().describe("Unique identifier for the todo"),
          content: ys.Yj().describe("Description of the todo task")
        }),
        dqe = ys.YO(uqe).describe("Array of implementation todos"),
        pqe = (e, t, r, n, o) => {
          const s = o?.planModePromptCitation,
            i = o?.modelInfo,
            a = o?.enableCodeLineage,
            l = !1 === n ? void 0 : o?.askQuestionToolName ?? "AskQuestion",
            c = !0 === o?.useNewPlanModePrompts,
            u = o?.requestContext,
            d = u?.env?.artifactsFolder,
            p = void 0 !== u && "string" == typeof d && d.length > 0,
            h = async (r, n, o) => {
              const s = new X.ThX({
                plan: o.plan
              });
              let i;
              if (t.setPlan(qz(s, t.getPrivacyMode())), o.todos && o.todos.length > 0 && t.setTodos(o.todos.map(e => aS(e, t.getPrivacyMode()))), p && void 0 !== u) {
                const s = await async function (e) {
                  const {
                      ctx: t,
                      resourceAccessor: r,
                      args: n,
                      toolCallId: o,
                      requestContext: s
                    } = e,
                    i = s.env?.artifactsFolder;
                  if ("string" != typeof i || 0 === i.length) throw new Error("Backend plan write requires requestContext.env.artifactsFolder");
                  const a = Rwe(s),
                    l = a.join(i, "plans"),
                    c = n.name;
                  if (0 === c.length) throw new Error("CreatePlan name is required and must be non-empty when writing a backend plan file");
                  const u = (0, Ah.randomUUID)().slice(0, 8),
                    d = function (e) {
                      const t = e.toLowerCase().trim().replace(/[<>:"/\\|?*]/g, "_").replace(/\s+/g, "_").replace(/[^a-z0-9_]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");
                      return t.length > 0 ? t : "plan";
                    }(c),
                    p = `${d}_${u}`,
                    h = a.join(l, `${p}.plan.md`),
                    m = eqe(n),
                    f = r.get(GW.Lnu),
                    g = _Y(`${o}-backend-plan-write`),
                    y = await f.execute(t, new tG.hY({
                      path: h,
                      fileText: m,
                      toolCallId: o
                    }), {
                      execId: g
                    });
                  switch (y.result.case) {
                    case "success":
                      {
                        const e = y.result.value.path;
                        return {
                          planRegistryEntry: new X.Tm3({
                            id: p,
                            path: e
                          }),
                          planUri: tqe(e)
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
                  args: o,
                  toolCallId: n,
                  requestContext: u
                });
                t.upsertPlanEntry(s.planRegistryEntry), i = s.planUri;
              }
              return new He.bK({
                result: {
                  case: "success",
                  value: new He.Jo()
                },
                planUri: i
              });
            },
            m = ys.Ik({
              name: lqe.optional(),
              overview: cqe.optional(),
              plan: aqe,
              todos: dqe.optional()
            }),
            f = "UPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan",
            g = i?.isComposer15 ?? !1,
            y = "UPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan",
            v = e => {
              const t = e.ASK_QUESTION?.name ?? l;
              return void 0 === t ? "Ask the user these questions and wait for the user's response prior to creating your plan." : `Present these to the user using the ${t} tool.`;
            },
            w = e => c ? (e => `Use this tool to create the approval plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.${!g && s ? " When mentioning files, use markdown links with the full file path (for example, `[backend/src/foo.ts](backend/src/foo.ts)`)." : ""}\n\nPLAN QUALITY REQUIREMENTS:\n- Make the plan concise, specific, and executable without re-deciding the approach.\n- Commit to one recommended implementation path; do not include unresolved questions, options, or TBDs.\n- Name primary files, functions, components, configs, tests, schemas, and existing utilities or patterns to reuse when knowable.\n- Include concrete implementation steps. Brief context is fine only when it supports those steps.\n- Specify important defaults, boundaries, and validation criteria.\n- Include verification: tests, commands, manual checks, or exact conditions that would trigger follow-up work.\n- Keep the plan proportional to the request.\n\nTASK ORGANIZATION:\n\nUse 'todos' for organizing implementation tasks:\n- Each todo should be a clear, specific, and actionable task.\n- Each todo needs a unique ID (e.g., "setup-auth") and descriptive content.\n- For implementation plans, provide todos unless the change is truly trivial. If the plan is simple, provide just a few high-level todos.\n\n${g ? y : f}\n\nAdditional guidelines:\n- Do not put unresolved questions, options, or choices in the plan. Resolve them before calling this tool. ${v(e)}\n- Include low-level details only when they remove ambiguity, such as exact file placement, API names, config keys, schema fields, or validation commands.\n- If the user's request is primarily explanatory or investigative and no code changes are planned, make that explicit. Do not invent implementation todos.\n- Do not use emojis in the plan.${!0 === a ? "\n- If your research uncovered deliberate design decisions, past reversions, or intentional tradeoffs (from CodeLineage or git history), surface these as constraints in your plan. Explain what the proposed changes preserve, what they deliberately change, and how they relate to those prior decisions." : ""}${g ? "\n- The plan will FAIL if arguments aren't given in order of name, overview, plan, todos. Follow the argument ordering." : ""}`)(e) : (e => `Use this tool to create a concise plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The plan should be very concise and actionable, providing the minimum amount of detail for the user to understand and action the plan. It may be helpful to identify the most important couple files you will change, and existing code you will leverage. Cite specific file paths and essential snippets of code.${!g && s ? " When mentioning files, use markdown links with the full file path (for example, `[backend/src/foo.ts](backend/src/foo.ts)`)." : ""} IMPORTANT: Do NOT use markdown tables in plan content (they cannot be rendered for the user); use bullet lists instead. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.\n\n${g ? 'When creating your plan, provide, optionally, a structured list of implementation todos:\n- Each todo should be a clear, specific, and actionable task that can be tracked and completed\n- If the plan is simple, you should provide just a few high-level todos or none at all\n- Each todo needs:\n  - A clear, unique ID (e.g., "setup-auth", "implement-ui", "add-tests")\n  - A descriptive content explaining what needs to be done' : "TASK ORGANIZATION:\n\nUse 'todos' for organizing implementation tasks:\n- Each todo should be a clear, specific, and actionable task\n- Each todo needs a unique ID (e.g., \"setup-auth\") and descriptive content\n- If the plan is simple, provide just a few high-level todos or none at all"}\n\n${g ? y : f}\n\nAdditional guidelines:\n- Avoid asking clarifying questions in the plan itself. Ask them before calling this tool. ${v(e)}\n- Todos help break down complex plans into manageable, trackable tasks\n- Focus on high-level meaningful decisions rather than low-level implementation details\n- A good plan is glanceable, not a wall of text.${!0 === a ? "\n- If your research uncovered deliberate design decisions, past reversions, or intentional tradeoffs (from CodeLineage or git history), surface these as constraints in your plan. Explain what the proposed changes preserve, what they deliberately change, and how they relate to those prior decisions." : ""}${g ? "\n- The plan will FAIL if arguments aren't given in order of name, overview, plan, todos. Follow the argument ordering." : ""}`)(e);
          return OY("CREATE_PLAN_V2", {
            name: tFe({
              isDsv3Family: "dsv3-1018" === r,
              usePascalCaseToolNames: "dsv3-1018" !== r
            }),
            descriptionGenerator: e => "cursor-0226" !== r || c ? w(e.allTools) : `Use this tool to create a concise plan for accomplishing the user's request. This tool should be called at the end of the planning phase to finalize and store the plan.\n\nThe plan you create should be properly formatted in markdown, using appropriate sections and headers. The plan should be very concise and actionable, providing the minimum amount of detail for the user to understand and action the plan. It may be helpful to identify the most important couple files you will change, and existing code you will leverage. Cite specific file paths and essential snippets of code. IMPORTANT: Do NOT use markdown tables in plan content (they cannot be rendered for the user); use bullet lists instead. The first line MUST BE A TITLE for the plan formatted as a level 1 markdown heading.\n\nWhen creating your plan, provide, optionally, a structured list of implementation todos:\n- Each todo should be a clear, specific, and actionable task that can be tracked and completed\n- Each todo needs:\n  - A clear, unique ID (e.g., "setup-auth", "implement-ui", "add-tests")\n  - A descriptive content explaining what needs to be done\n\nUPDATING THE PLAN:\n- This tool creates a NEW plan file each time it is called\n- The plan file URI will be returned in the tool result\n- To update an existing plan, read and edit the plan file directly using your file editing tools\n- Do NOT call this tool again to update an existing plan\n\nAdditional guidelines:\n- Avoid asking clarifying questions in the plan itself. Ask them before calling this tool. ${v(e.allTools)}\n- Focus on high-level meaningful decisions rather than low-level implementation details`,
            parameters: m,
            execute: async (e, t, r, n) => {
              const o = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const s = sqe(o, (0, ph.VI)(e.withName("createPlanExecute")), !1);
                t.emitPartialToolCall(s.ctx, n.toolCallId, oqe(new He.Ih()));
                const {
                  parser: i,
                  flushPartialToolCall: a
                } = function (e, t, r, n) {
                  const o = n?.emitPartialToolCalls ?? !0,
                    s = new QEe({
                      emitPartialTokens: !0
                    });
                  let i = "",
                    a = "",
                    l = "",
                    c = !1;
                  const u = [],
                    d = [];
                  let p = null,
                    h = !1;
                  const m = [];
                  let f = !1,
                    g = !1,
                    y = !1,
                    v = !1,
                    w = !1,
                    b = !1,
                    _ = 0,
                    S = 0;
                  const x = tCe(() => {
                    o && t.emitPartialToolCall(e, r.toolCallId, oqe(new He.Ih({
                      args: new He.zC({
                        plan: i,
                        overview: a,
                        name: l,
                        isProject: c,
                        todos: u,
                        phases: d
                      })
                    })));
                  });
                  return s.onToken = ({
                    token: e,
                    value: t,
                    partial: r
                  }) => {
                    if (e === qEe.LEFT_BRACE) return m.push("object"), void (h = !0);
                    if (e === qEe.RIGHT_BRACE) return m.pop(), void (h = !1);
                    if (e === qEe.COMMA) return void (h = "object" === m[m.length - 1]);
                    if (e === qEe.STRING && !0 !== r && h) return void (p = t);
                    e === qEe.COLON && (h = !1);
                    const n = 1 === m.length && "object" === m[0];
                    if (e === qEe.COLON && "plan" === p && n) f = !0;else if (e === qEe.COLON && "name" === p && n) g = !0;else if (e === qEe.COLON && "overview" === p && n) y = !0;else if (e === qEe.COLON && "isProject" === p && n) v = !0;else {
                      if (e === qEe.LEFT_BRACKET) {
                        if (m.push("array"), h = !1, b) S++;else if ("phases" === p) return b = !0, S = 1, void (g = !1);
                        if (w) _++;else if ("todos" === p) return w = !0, _ = 1, void (g = !1);
                      }
                      if (e === qEe.RIGHT_BRACKET && (m.pop(), h = !1, w && (_ = Math.max(0, _ - 1), 0 === _ && (w = !1)), b && (S = Math.max(0, S - 1), 0 === S && (b = !1))), v && (e === qEe.TRUE || e === qEe.FALSE)) return c = e === qEe.TRUE, v = !1, void x.emitNow();
                      e === qEe.STRING && f && !0 === r && (i = t, x.emit()), e === qEe.STRING && g && !0 === r && (l = t, x.emit()), e === qEe.STRING && y && !0 === r && (a = t, x.emit());
                    }
                  }, s.onValue = ({
                    value: e,
                    key: t,
                    stack: r
                  }) => {
                    1 === r.length && "plan" === t && "string" == typeof e && (i = e, f = !1, x.emit()), 1 === r.length && "overview" === t && "string" == typeof e && (a = e, y = !1, x.emit()), 1 === r.length && "name" === t && "string" == typeof e && (l = e, g = !1, x.emit()), 1 === r.length && "isProject" === t && "boolean" == typeof e && (c = e, v = !1, x.emitNow());
                  }, {
                    parser: s,
                    flushPartialToolCall: x.flush
                  };
                }(s.ctx, t, n, {
                  emitPartialToolCalls: !p
                });
                let l,
                  c = "";
                for await (const e of r) {
                  c += e;
                  try {
                    i.write(e);
                  } catch (e) {
                    if (e instanceof LY) throw e;
                    const t = e instanceof Error ? e.message : "Invalid JSON";
                    throw new LY(t);
                  }
                }
                a();
                try {
                  l = JSON.parse(c);
                } catch (e) {
                  const t = e instanceof Error ? e.message : "Invalid JSON";
                  throw new LY(t);
                }
                const u = m.safeParse(l);
                if (!u.success) throw new LY(`Invalid arguments: ${u.error.message}`);
                const d = u.data,
                  f = await (async (e, t, r) => {
                    if (void 0 === r.plan || "" === r.plan) throw new LY("Must provide a non-empty 'plan' for plan creation");
                    const n = new He.zC({
                      plan: r.plan,
                      overview: r.overview,
                      name: r.name,
                      todos: r.todos?.map(e => new Qe.kW({
                        id: e.id,
                        content: e.content,
                        status: Qe.Vj.PENDING,
                        createdAt: BigInt(Date.now()),
                        updatedAt: BigInt(Date.now())
                      }))
                    });
                    return new He.Ih({
                      args: n,
                      result: new He.bK({
                        result: {
                          case: "success",
                          value: new He.Jo()
                        }
                      })
                    });
                  })(0, 0, d),
                  g = new He.Ih({
                    args: f.args,
                    result: void 0
                  });
                if (f.args && !p) {
                  const e = await t.executeToolCall(s.ctx, oqe(g), n.toolCallId, async e => {
                    const r = await async function (e, t, r, n) {
                      const o = await e.query(t, new X.Pd7({
                        query: {
                          case: "createPlanRequestQuery",
                          value: new He.vR({
                            args: r,
                            toolCallId: n
                          })
                        }
                      }));
                      if ("createPlanRequestResponse" !== o.result.case || !o.result.value) throw new Error(`Unexpected response for create plan query: ${o.result.case}`);
                      return o.result.value;
                    }(t.listener, e, f.args, n.toolCallId);
                    if (await h(e, n.toolCallId, f.args), !r.result) throw new Error("Missing result in create plan response");
                    return r.result;
                  }, e => oqe(new He.Ih({
                    ...g,
                    result: e
                  })));
                  return e;
                }
                return await t.executeToolCall(s.ctx, oqe(g), n.toolCallId, async e => "success" === f.result?.result?.case ? h(e, n.toolCallId, f.args) : f.result, e => oqe(new He.Ih({
                  ...g,
                  result: e
                })));
              } catch (e) {
                o.error = e, o.hasError = !0;
              } finally {
                iqe(o);
              }
            },
            render: async (e, t, r) => {
              const {
                result: n,
                planUri: o
              } = t;
              if (o) {
                return $c(oK(VV(YV, {
                  children: [VV("p", {
                    children: ["Plan file created at: ", eme.isFileUrl(o) ? eme.urlToPath(o) : o]
                  }), GV("p", {
                    children: "You can read the plan contents from this file. If at any point you can no longer find it there, the user may have moved it to the workspace .cursor/plans/ directory."
                  }), GV("p", {
                    children: "To update this plan, use your file editing tools directly on this file. The provided to-dos have been added to the file as well in the frontmatter, and should be edited there. Do NOT call create_plan again to update the plan."
                  })]
                })));
              }
              switch (n?.case) {
                case "success":
                  return $c("Plan created successfully");
                case "error":
                  return $c(`Error: ${n.value.error}`);
                case void 0:
                  return $c("Unknown error");
                default:
                  throw new Error(`Unhandled result case: ${String(n)}`);
              }
            },
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return oqe(new He.Ih({
                result: new He.bK({
                  result: {
                    case: "error",
                    value: new He.iY({
                      error: t
                    })
                  }
                })
              }));
            }
          });
        };
      var hqe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        mqe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class fqe extends FY {
        constructor(e, t) {
          super(cY.UNEXPECTED_ENVIRONMENT, {
            error: `Permission denied: ${e}`,
            clientVisibleErrorMessage: t ? SY : `Permission denied: ${e}`,
            modelVisibleErrorMessage: t ? SY : `Permission denied: ${e}`
          }), this.path = e, this.isReadonly = t;
        }
      }
      function gqe(e) {
        return new X.Dm_({
          tool: {
            case: "deleteToolCall",
            value: e
          }
        });
      }
      fqe.telemetryName = "DeletePermissionDeniedError";
      const yqe = ys.Ik({
          path: ys.Yj().describe("The absolute path of the file to delete")
        }),
        vqe = ys.Ik({
          target_file: ys.Yj().describe("The path of the file to delete, relative to the workspace root."),
          explanation: ys.Yj().optional().describe("One sentence explanation as to why this tool is being used, and how it contributes to the goal.")
        });
      const wqe = (e, t, r, n) => {
        const o = e.get(GW.RpG),
          s = function (e) {
            switch (e) {
              case "dsv3-1018":
                return vqe;
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return yqe;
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
        return OY("DELETE", {
          name: i,
          descriptionGenerator: e => a,
          parameters: s,
          execute: zY(s, async (e, n, s, i) => {
            const a = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const l = hqe(a, (0, ph.VI)(e.withName("deleteExecute")), !1),
                c = "path" in s ? s.path : s.target_file,
                u = (hqe(a, await t.waitForLock(l.ctx, c), !1), new VS.dn({
                  path: c,
                  toolCallId: i.toolCallId
                })),
                d = new gx.Y({
                  args: u,
                  result: void 0
                }),
                p = await n.executeToolCall(l.ctx, gqe(d), i.toolCallId, async e => {
                  const t = _Y(i.toolCallId),
                    r = await o.execute(e, u, {
                      execId: t,
                      hookContextCollector: i.hookContextCollector
                    });
                  switch (r.result.case) {
                    case "success":
                      return r;
                    case "fileNotFound":
                      throw new BY(`File not found: ${r.result.value.path}`);
                    case "notFile":
                      throw new BY(`Path is not a file (${r.result.value.actualType}): ${r.result.value.path}`);
                    case "permissionDenied":
                      throw new fqe(r.result.value.path, r.result.value.isReadonly);
                    case "fileBusy":
                      throw new BY(`File is busy: ${r.result.value.path}`);
                    case "rejected":
                      throw new UY(r.result.value.reason || "File deletion rejected");
                    case "error":
                      throw new Error(`Error deleting file ${r.result.value.path}: ${r.result.value.error}`);
                    default:
                      throw new Error(`Unexpected result case: ${r.result.case}`);
                  }
                }, e => gqe(new gx.Y({
                  ...d,
                  result: e
                })), i.hookContextCollector);
              if ("success" === p.result.case) {
                const e = p.result.value.prevContent;
                r.recordFileState(p.result.value.path, void 0, e);
              }
              return p;
            } catch (e) {
              a.error = e, a.hasError = !0;
            } finally {
              mqe(a);
            }
          }, gqe(new gx.Y())),
          render: async (e, {
            result: t
          }, r) => {
            switch (t.case) {
              case "success":
                return $c(`Successfully deleted file: ${t.value.path} (${Number(t.value.fileSize)} bytes)`);
              case "fileNotFound":
                return $c(`File not found: ${t.value.path}`);
              case "notFile":
                return $c(`Path is not a file (${t.value.actualType}): ${t.value.path}`);
              case "permissionDenied":
                return t.value.isReadonly ? $c(SY) : $c(`Permission denied: ${t.value.path}`);
              case "fileBusy":
                return $c(`File is busy: ${t.value.path}`);
              case "error":
                return $c(`Error deleting file ${t.value.path}: ${t.value.error}`);
              case "rejected":
                return $c(t.value.reason ? `File deletion rejected: ${t.value.reason}` : `File deletion rejected: ${t.value.path}`);
              case void 0:
                return $c("Unknown error");
              default:
                throw new Error(`Unhandled result case: ${t}`);
            }
          },
          serializeError: e => {
            if (e instanceof fqe) return gqe(new gx.Y({
              result: new VS.Pi({
                result: {
                  case: "permissionDenied",
                  value: new VS.QG({
                    path: e.path,
                    isReadonly: e.isReadonly
                  })
                }
              })
            }));
            if (e instanceof UY) return gqe(new gx.Y({
              result: new VS.Pi({
                result: {
                  case: "rejected",
                  value: new VS.iq({
                    reason: e.message
                  })
                }
              })
            }));
            const t = e instanceof Error ? e.message : String(e);
            return gqe(new gx.Y({
              result: new VS.Pi({
                result: {
                  case: "error",
                  value: new VS.GU({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      class bqe extends Error {
        constructor(e) {
          super(e), this.name = "CodexError", Object.setPrototypeOf(this, bqe.prototype);
        }
      }
      var _qe;
      !function (e) {
        e.ADD = "add", e.DELETE = "delete", e.UPDATE = "update";
      }(_qe || (_qe = {}));
      const Sqe = "*** Begin Patch",
        xqe = "*** End Patch",
        kqe = "*** End of File",
        Tqe = {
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
        Eqe = /[\u2010\u2011\u2012\u2013\u2014\u2212\u201C\u201D\u201E\u00AB\u00BB\u2018\u2019\u201B\u00A0\u202F]/g;
      function Cqe(e) {
        const t = e.normalize("NFC");
        return -1 === t.search(Eqe) ? t : t.replace(Eqe, e => Tqe[e] ?? e);
      }
      class Iqe {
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
          if (this.index >= this.lines.length) throw new bqe(`Index: ${this.index} >= ${this.lines.length}`);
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
              type: _qe.UPDATE,
              chunks: []
            },
            r = e.split("\n");
          let n = 0;
          for (; !this.is_done([xqe, kqe]);) {
            const e = this.read_str("@@ ");
            let o = "";
            if (e || "@@" !== this.lines[this.index] || (o = this.lines[this.index], this.index += 1), !e && !o && 0 !== n) throw new bqe(`Expected update hunk to start with a @@ context marker, got: '${this.lines[this.index]}'`);
            if (e.trim()) {
              let t = !1;
              const o = e => Cqe(e);
              if (!r.slice(0, n).some(t => o(t) === o(e))) for (let s = n; s < r.length; s++) if (o(r[s]) === o(e)) {
                n = s + 1, t = !0;
                break;
              }
              if (!t && !r.slice(0, n).some(t => o(t.trim()) === o(e.trim()))) for (let s = n; s < r.length; s++) if (o(r[s].trim()) === o(e.trim())) {
                n = s + 1, this.fuzz += 1, t = !0;
                break;
              }
            }
            const [s, i, a, l] = Aqe(this.lines, this.index),
              [c, u] = Mqe(r, s, n, l);
            if (-1 === c) {
              const e = s.join("\n");
              throw new bqe(`Failed to find context:\n${e}`);
            }
            this.fuzz += u;
            for (const e of i) e.orig_index += c, t.chunks.push(e);
            n = c + s.length, this.index = a;
          }
          return t;
        }
        apply_patch(e, t) {
          const r = t.chunks.sort((e, t) => e.orig_index - t.orig_index),
            n = e.split("\n"),
            o = [],
            s = [];
          let i = 0,
            a = 0,
            l = null;
          for (const e of r) {
            const t = e.orig_index - i;
            if (a += t, t <= 10 && null !== l) {
              e.ins_lines.length;
              l.lines.push(...n.slice(i, i + t)), l.end_line_number = a + e.ins_lines.length + 5 + 1;
            } else null !== l && (l.lines.push(...n.slice(i, i + 5)), s.push(l)), l = {
              start_line_number: a - 5 + 1,
              end_line_number: a + e.ins_lines.length + 5 + 1,
              lines: n.slice(e.orig_index - 5, e.orig_index)
            };
            l.lines.push(...e.ins_lines), a += e.ins_lines.length, o.push(...n.slice(i, e.orig_index)), o.push(...e.ins_lines), i = e.orig_index + e.del_lines.length;
          }
          return null !== l && (l.lines.push(...n.slice(i, i + 5)), s.push(l)), o.push(...n.slice(i)), {
            newLines: o,
            citations: s
          };
        }
      }