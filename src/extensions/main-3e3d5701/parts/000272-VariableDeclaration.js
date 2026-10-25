const xae = "ask_question_auto_answer",
        Eae = "No response was received within the time limit",
        Iae = `${Eae}. Proceed with the recommended option(s) you offered for each question, or your best judgment based on the information already available.`;
      function Tae(e = "timeout") {
        return {
          marker: xae,
          kind: e
        };
      }
      !function (e = Tae()) {
        e.marker, e.kind;
      }();
      function Cae(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim().match(new RegExp(`^${xae}:(timeout|other)\\|`));
          if (null !== t) return Tae(t[1]);
        }(e) || (e ?? "").trim().startsWith(Eae);
      }
      var Pae = r(77620);
      const Aae = ap({
          name: "stringified_array"
        }),
        Rae = e => {
          if (!UQ(e)) try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? t : void 0;
          } catch {
            return;
          }
        },
        Mae = e => {
          if (UQ(e)) return "duplicate-key";
          try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? "unreachable" : "parsed-as-" + typeof t;
          } catch (t) {
            const r = t instanceof Error ? t.message : "";
            if (/Unexpected end of (JSON input|data)/.test(r)) return "truncated";
            try {
              const t = JSON.parse(e.replace(/'/g, '"'));
              if (Array.isArray(t)) return "python-repr";
            } catch {}
            return "corrupt-json";
          }
        },
        Jae = (e, t, r) => {
          const n = e.trim();
          if ("" === n) return {
            ok: !1,
            reason: "empty"
          };
          const s = Rae(n);
          if (void 0 !== s) return {
            ok: !0,
            value: s,
            strategy: "clean-json"
          };
          const o = [...n.matchAll($Q)];
          if (o.length > 0) {
            const e = o.map(e => e[1]),
              r = o.filter(e => e[1] === t);
            if (1 === r.length && e.every(e => e === t)) {
              const e = Rae((r[0]?.[2] ?? "").trim());
              if (void 0 !== e) return {
                ok: !0,
                value: e,
                strategy: "strip-leaked-markup"
              };
            }
            return {
              ok: !1,
              reason: `leaked-markup-unrecoverable(${[...new Set(e)].join("|")})`
            };
          }
          if (r && !/^[[{]/.test(n)) {
            if (/,\s*\S/.test(i = n) || /\n\s*\S/.test(i)) return {
              ok: !1,
              reason: "scalar-looks-multi-item"
            };
            if (void 0 === Rae(`[${n}]`)) return {
              ok: !0,
              value: [e],
              strategy: "wrap-scalar"
            };
          }
          var i;
          if (n.startsWith("[")) {
            const e = (e => {
              const t = e.indexOf("[");
              if (t < 0) return;
              let r = 0;
              for (const n of qQ(e, t)) if ("punctuation" === n.kind) if ("[" === n.char || "{" === n.char) r++;else if (("]" === n.char || "}" === n.char) && 0 == --r) {
                const r = Rae(e.slice(t, n.index + 1));
                return void 0 === r ? void 0 : {
                  value: r,
                  rest: e.slice(n.index + 1)
                };
              }
            })(n);
            if (void 0 !== e && /^[\s,\]}]*$/.test(e.rest)) return {
              ok: !0,
              value: e.value,
              strategy: "drop-contentless-tail"
            };
          }
          return {
            ok: !1,
            reason: Mae(n)
          };
        };
      function Oae(e, t) {
        return ys.vk(e => function (e, t) {
          if ("string" != typeof e) return e;
          const r = Jae(e, t.field, !0 === t.primitiveItems);
          return r.ok ? pp(Aae.applied(r.value, {
            log: {
              field: t.field,
              strategy: r.strategy
            }
          })).value : e;
        }(e, t), e);
      }
      var Bae = function (e, t, r) {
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
        Dae = function (e) {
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
      const qae = (0, pe.h)("tools/ask-question"),
        Nae = (0, te.Pu)("ask_question.degenerate", {
          description: "AskQuestion calls whose title, prompt, or options are placeholder-shaped",
          labelNames: ["reason", "vendor", "model", "user.is_dev", "outcome"]
        }),
        Fae = "Placeholder question not shown";
      function Uae(e) {
        return `This question was not shown to the user because it looks like a placeholder. Some tools are no longer direct tools; call GetDynamicTools with namespace "cursor" to see them, and invoke them with CallDynamicTool. If you really need the user's input, call ${e} again with a real prompt and options.`;
      }
      const Lae = "Tool call failed",
        $ae = "Rejected: you must research first (codebase, filesystem, and other tools) before asking the user. Do not use this tool to inquire into details, solicit feedback on suggestions, or ask for confirmations. Only call this again if you absolutely need user input (i.e. you are doing some destructive action, making a major architectural decision, or the user requested it in their workflow). Don't mention this to the user.";
      function jae() {
        return new Nm.tz({
          result: {
            case: "rejected",
            value: new Nm.ox({
              reason: "The user's answer was already delivered separately; continue with the answers you already have."
            })
          }
        });
      }
      function Gae(e) {
        if (void 0 === e) return !1;
        const t = e.result.case;
        return "success" === t || "error" === t || "rejected" === t && !Cae(e.result.value.reason);
      }
      function zae(e) {
        return new L.Dm_({
          tool: {
            case: "askQuestionToolCall",
            value: e
          }
        });
      }
      const Wae = ys.Ik({
        id: ys.Yj().describe("Unique identifier for this question"),
        prompt: ys.Yj().describe("The question text to display to the user, without the options."),
        options: ys.YO(ys.Ik({
          id: ys.Yj().describe("Unique identifier for this option"),
          label: ys.Yj().describe("Display text for this option")
        })).min(2).describe("Array of answer options (minimum 2 required)"),
        allow_multiple: ys.zM().optional().describe("If true, user can select multiple options. Defaults to false.")
      });
      const Hae = (e, t) => {
        const r = new Nm.tz();
        if (e?.isAsync) return r.result = {
          case: "async",
          value: new Nm.yt({
            interactionId: t
          })
        }, r;
        if (e?.answers && e.answers.length > 0) {
          const t = new Nm.dE({
            answers: e.answers.map(e => new Nm.wh({
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: e.freeformText
            }))
          });
          r.result = {
            case: "success",
            value: t
          };
        } else {
          const e = new Nm.ox({
            reason: "Questions skipped by user"
          });
          r.result = {
            case: "rejected",
            value: e
          };
        }
        return r;
      };
      function Kae(e, t) {
        return void 0 === t || 0 === t.trim().length || "rejected" !== e.result.case || (e.result.value.reason = t), e;
      }
      function Vae(e, t = "AskQuestion") {
        switch (e.result.case) {
          case "success":
            {
              const t = e.result.value.answers.map(e => {
                const t = e.selectedOptionIds.length > 0,
                  r = e.freeformText?.trim(),
                  n = r && r.length > 0;
                return t && n ? `Question ${e.questionId}: Selected option(s) ${e.selectedOptionIds.join(", ")}, freeform: ${r}` : n ? `Question ${e.questionId}: ${r}` : t ? `Question ${e.questionId}: Selected option(s) ${e.selectedOptionIds.join(", ")}` : `Question ${e.questionId}: No answer provided`;
              });
              return `User questions responses:\n${t?.join("\n") ?? ""}`;
            }
          case "async":
            return "Questions have been sent to the user. Their answers will arrive as a later user message.";
          case "rejected":
            return e.result.value.reason?.trim() || "Questions skipped by the user, continue with the information you already have";
          case "error":
            {
              const r = e.result.value.errorMessage;
              return r === Lae ? `Error: ${$ae}` : r === Fae ? Uae(t) : `Error: ${r}`;
            }
          case void 0:
            return "Unknown error";
          default:
            {
              const t = e.result;
              throw new Error(`Unhandled result case: ${String(t)}`);
            }
        }
      }
      const Yae = new Set(["AWAIT", "TODO_WRITE"]);
      const Qae = (e, t) => {
          const {
              name: r = "AskQuestion"
            } = t,
            n = function () {
              const e = {
                title: ys.Yj().optional().describe("Optional title for the questions form"),
                questions: Oae(ys.YO(Wae).min(1).describe("Array of questions to present to the user (minimum 1 required)"), {
                  field: "questions"
                })
              };
              return ys.Ik(e);
            }(),
            s = t.useAntiAskQuestionDescription ? 'Collect structured multiple-choice answers from the user.\n\nSTRICT INVOCATION RULES (must follow):\n- ALWAYS use common sense and context discovery (including the codebase, file system, and web when relevant) to understand what the user means and predict what they want.\n- Use this tool ONLY in exceptional and consequential circumstances, after extensive research, when a decision is genuinely the user\'s to make and cannot be resolved from context or sensible defaults. (Or when Q&A is explicitly requested.)\n- Do NOT use this tool to ask for help, inquire into details, solicit feedback on suggestions, seek rubber-stamps on unimportant decisions, or ask for confirmation.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Users will always be able to select "Skip" to skip answering\n- Do not include additional "skip"-like or "other"-like options\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label' : 'Collect structured multiple-choice answers from the user. Use this tool only when you are blocked on a decision that is genuinely the user\'s to make: one you cannot resolve from the request, the code, or sensible defaults.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label\n\nPrefer this tool over listing options in your final response text (as letters, numbers, bullet points, etc).';
          return Vz("ASK_QUESTION", {
            name: r,
            contextType: {
              type: "dynamic",
              conciseStaticContext: "Ask the user questions when you need to present options or you are blocked on their decision."
            },
            descriptionGenerator: e => s,
            parameters: n,
            execute: async (e, s, o, i) => {
              const a = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const c = Bae(a, (0, Ju.VI)(e.withName("askQuestionExecute")), !1);
                if (i.stateHandler.hasCompletedAskQuestion(i.toolCallId)) return jae();
                const l = !0 === t.autoRejectFirstAskQuestion && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof Hre)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" === r.message.case && "askQuestionToolCall" === r.message.value.tool.case && void 0 !== r.message.value.tool.value.result) return !0;
                      }
                    } catch {
                      return !1;
                    }
                    return !1;
                  }(c.ctx, i.stateHandler)),
                  u = (t.getDynamicTools?.() ?? []).some(e => Yae.has(e.toolIdentifier)),
                  d = l || u;
                d || s.emitPartialToolCall(c.ctx, i.toolCallId, zae(new Nm.OU()));
                let p = "";
                const m = [];
                let h,
                  f = 0;
                const g = new $oe({
                    emitPartialTokens: !0,
                    emitPartialValues: !0
                  }),
                  y = new Map();
                function w(e) {
                  if (null == e || "object" != typeof e) return null;
                  const t = e;
                  if ("string" != typeof t.id || "string" != typeof t.prompt || !Array.isArray(t.options)) return null;
                  const r = [];
                  for (const e of t.options) if (null !== e && "object" == typeof e) {
                    const t = e;
                    "string" == typeof t.id && "string" == typeof t.label && r.push({
                      id: t.id,
                      label: t.label
                    });
                  }
                  return r.length < 2 ? null : {
                    id: t.id,
                    prompt: t.prompt,
                    options: r,
                    allow_multiple: "boolean" == typeof t.allow_multiple ? t.allow_multiple : void 0
                  };
                }
                function v() {
                  const e = [...y.entries()].sort((e, t) => e[0] - t[0]).map(([, e]) => e);
                  if (e.length <= f) return;
                  const t = e.slice(0, f + 1);
                  m.length = 0, m.push(...t);
                  const r = new Nm.ju({
                    title: h ?? "",
                    questions: t.map(e => new Nm.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new Nm.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  });
                  d || s.emitPartialToolCall(c.ctx, i.toolCallId, zae(new Nm.OU({
                    args: r
                  }))), f = t.length;
                }
                g.onValue = ({
                  value: e,
                  key: t,
                  stack: r,
                  partial: n,
                  parent: s
                }) => {
                  if (!0 === n) return;
                  if (1 === r.length && "title" === t && "string" == typeof e) return void (h = e);
                  const o = r[r.length - 1]?.key;
                  if ("questions" === o && Array.isArray(s) && "number" == typeof t && null !== e && "object" == typeof e) {
                    const r = w(e);
                    null !== r && (y.set(t, r), v());
                  } else 1 === r.length && "questions" === t && Array.isArray(e) && (y.clear(), e.forEach((e, t) => {
                    const r = w(e);
                    null !== r && y.set(t, r);
                  }), v());
                };
                for await (const R of o) {
                  p += R;
                  try {
                    g.write(R);
                  } catch {}
                }
                let _;
                v();
                try {
                  _ = n.safeParse(JSON.parse(p));
                } catch (M) {
                  const J = M instanceof Error ? M.message : "Invalid arguments";
                  throw new Zz(J);
                }
                if (!_.success) {
                  const O = `Invalid arguments:\n${_.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                  throw new Zz(O);
                }
                const b = _.data,
                  S = function (e) {
                    if (0 === e.questions.length) return;
                    if (e.questions.some(e => e.prompt.trim().length <= 5)) return "short_prompt";
                    if (e.questions.some(e => e.options.length > 0 && e.options.every(e => e.label.trim().length <= 1))) return "single_char_options";
                    const t = e.title?.trim() ?? "";
                    return t.length > 0 && t.length <= 5 ? "short_title" : void 0;
                  }(b),
                  k = void 0 !== S && u && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof Hre)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" !== r.message.case || "askQuestionToolCall" !== r.message.value.tool.case) continue;
                        const n = r.message.value.tool.value.result?.result;
                        if ("error" !== n?.case) continue;
                        const s = n.value.errorMessage;
                        if (("string" == typeof s ? s : s.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)) === Fae) return !0;
                      }
                    } catch {
                      return !0;
                    }
                    return !1;
                  }(c.ctx, i.stateHandler));
                if (void 0 !== S) {
                  const B = {
                    reason: S,
                    vendor: t.modelInfo?.vendor ?? "unknown",
                    model: t.modelInfo?.modelName ?? "unknown",
                    "user.is_dev": tp(c.ctx) ? "true" : "false",
                    outcome: k ? "rejected_moved_tools" : "shown"
                  };
                  Nae.increment(c.ctx, 1, B), qae.warn(c.ctx, "agent.ask_question.degenerate", {
                    ...B,
                    toolCallId: i.toolCallId,
                    reqId: yd(c.ctx),
                    conversationId: bd(c.ctx),
                    questionCount: b.questions.length
                  });
                }
                const x = new Nm.ju({
                    title: b.title ?? "",
                    questions: b.questions.map(e => new Nm.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new Nm.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  }),
                  E = new Nm.OU({
                    args: x,
                    result: void 0
                  });
                if (k) throw new Xz(Ez.USER_REJECTED, {
                  clientVisibleErrorMessage: Fae,
                  modelVisibleErrorMessage: Uae(r),
                  error: Fae
                });
                if (!l && (d || f < x.questions.length) && (await s.emitPartialToolCall(c.ctx, i.toolCallId, zae(E))), l) throw new Xz(Ez.USER_REJECTED, {
                  clientVisibleErrorMessage: Lae,
                  modelVisibleErrorMessage: $ae,
                  error: Lae
                });
                await s.recordPendingToolCall(c.ctx, i.toolCallId, zae(E));
                const I = await async function (e, t, r, n) {
                  const s = await e.query(t, new L.Pd7({
                    query: {
                      case: "askQuestionInteractionQuery",
                      value: new L.qZY({
                        args: r,
                        toolCallId: n
                      })
                    }
                  }));
                  if ("askQuestionInteractionResponse" !== s.result.case || !s.result.value) throw new Error(`Unexpected response for ask question query: ${s.result.case}`);
                  return s.result.value;
                }(s.listener, c.ctx, x, i.toolCallId);
                if (!I.result) throw new Error("Missing result in ask question response");
                if (i.stateHandler.hasCompletedAskQuestion(i.toolCallId)) return jae();
                const T = "rejected" === I.result.result.case ? I.result.result.value.reason : void 0,
                  C = await (async e => "async" === e.result.case ? new Pae.tze({
                    isAsync: !0
                  }) : "success" === e.result.case ? new Pae.tze({
                    answers: e.result.value.answers.map(e => new Pae.WtZ({
                      questionId: e.questionId,
                      selectedOptionIds: e.selectedOptionIds,
                      freeformText: e.freeformText
                    }))
                  }) : new Pae.tze({}))(I.result),
                  P = await s.executeToolCall(c.ctx, zae(E), i.toolCallId, async e => C, e => zae(new Nm.OU({
                    ...E,
                    result: Kae(Hae(e, i.toolCallId), T)
                  }))),
                  A = Kae(Hae(P, i.toolCallId), T);
                return Gae(A) && i.stateHandler.markAskQuestionCompleted(i.toolCallId), A;
              } catch (D) {
                a.error = D, a.hasError = !0;
              } finally {
                Dae(a);
              }
            },
            render: async (e, t, n) => sc(Vae(t, r)),
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return zae(new Nm.OU({
                result: new Nm.tz({
                  result: {
                    case: "error",
                    value: new Nm.Ww({
                      errorMessage: t
                    })
                  }
                })
              }));
            }
          });
        },
        Xae = (0, pe.h)("@anysphere/agent/ask-question-completion");
      function Zae(e) {
        const t = e.result?.result.case;
        return e.originalToolCallId.length > 0 && ("success" === t || "rejected" === t || "error" === t);
      }
      async function ece(e, t) {
        const {
            action: r,
            stateHandler: n,
            turn: s,
            rootPromptExecutor: o,
            resultFormat: i
          } = t,
          a = r.originalToolCallId;
        if (!Zae(r)) return Xae.warn(e, "Dropping invalid ask_question completion", {
          originalToolCallId: a,
          resultCase: r.result?.result.case
        }), {
          outcome: "invalid"
        };
        if (a.length > 0 && n.hasCompletedAskQuestion(a)) return Xae.info(e, "Dropping duplicate ask_question completion (already applied)", {
          originalToolCallId: a
        }), {
          outcome: "already-applied"
        };
        const c = r.originalArgs ? (l = r._privacyMode, u = {
          title: r.originalArgs.title,
          questions: r.originalArgs.questions,
          asyncOriginalToolCallId: a
        }, {
          title: bt("", Ye.CODE, "title", l),
          questions: [],
          runAsync: !1,
          asyncOriginalToolCallId: "",
          ...u,
          _privacyMode: l
        }) : void 0;
        var l, u;
        const d = function (e, t) {
            return {
              args: void 0,
              result: void 0,
              ...t,
              _privacyMode: e
            };
          }(r._privacyMode, {
            args: c,
            result: r.result
          }),
          p = a.length > 0 ? a : (0, Vu.randomUUID)(),
          m = (0, Vu.randomUUID)(),
          h = function (e, t) {
            return {
              hookAdditionalContexts: [],
              toolCallId: void 0,
              startedAtMs: void 0,
              completedAtMs: void 0,
              tool: {
                case: void 0,
                value: void 0
              },
              ...t,
              _privacyMode: e
            };
          }(r._privacyMode, {
            toolCallId: p,
            tool: {
              case: "askQuestionToolCall",
              value: d
            }
          }),
          f = Dt([{
            role: "assistant",
            content: [{
              type: "tool-call",
              toolCallId: m,
              toolName: "ask_question",
              args: {
                title: r.originalArgs?.title?.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) ?? "",
                questions: r.originalArgs?.questions.map(e => ({
                  id: e.id,
                  prompt: e.prompt.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED),
                  allow_multiple: e.allowMultiple,
                  options: e.options.map(e => ({
                    id: e.id,
                    label: e.label.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
                  }))
                })) ?? [],
                async_original_tool_call_id: a
              }
            }]
          }, {
            role: "tool",
            content: [{
              type: "tool-result",
              toolCallId: m,
              toolName: "ask_question",
              result: tce(r, i)
            }]
          }], n.getPrivacyMode());
        return await s.upsertToolCall(e, h, p), o.appendMessages(f), a.length > 0 && Gae(r.result ? Wm(r.result, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0) && n.markAskQuestionCompleted(a), {
          outcome: "applied",
          recordedToolCallId: p,
          toolCall: h,
          promptMessages: f
        };
      }
      function tce(e, t) {
        if ("formatted-string" === t) return e.result ? Vae(Wm(e.result, Xe.UNSAFE_ALWAYS_ALLOWED)) : "Unknown error";
        let r;
        return r = "success" === e.result?.result.case ? {
          success: {
            answers: e.result.result.value.answers.map(e => ({
              question_id: e.questionId,
              selected_option_ids: e.selectedOptionIds,
              freeform_text: e.freeformText.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
            }))
          }
        } : "rejected" === e.result?.result.case ? {
          rejected: {
            reason: e.result.result.value.reason.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
          }
        } : "error" === e.result?.result.case ? {
          error: {
            error_message: e.result.result.value.errorMessage.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)
          }
        } : {}, JSON.stringify(r);
      }
      var rce = r(51455),
        nce = r(40283),
        sce = r(76849);
      function oce(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function ice(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        return {
          allowInstructions: oce(t.allow_instructions),
          blockInstructions: oce(t.block_instructions)
        };
      }
      function ace(e) {
        const t = [],
          r = (0, nce.qg)(e, t, {
            allowTrailingComma: !0
          });
        if (t.length > 0) return;
        if (null === r || "object" != typeof r || Array.isArray(r)) return;
        const n = r;
        return {
          autoRun: ice(n.autoReview ?? n.autoRun)
        };
      }
      function cce(e) {
        return Array.isArray(e) ? e.filter(e => "string" == typeof e) : [];
      }
      function lce(e, t) {
        const r = t.toLowerCase();
        for (const t of Object.keys(e)) if (t.toLowerCase() === r) return e[t];
      }
      class uce {
        constructor(e, t) {
          this.permissions = e, this.autoRunInstructions = t;
        }
        static getPermissionsFilePath() {
          return (0, kr.join)((0, sce.WI)(), "permissions.json");
        }
        static async load(e) {
          const t = e ?? uce.getPermissionsFilePath();
          if ((0, br.existsSync)(t)) try {
            const e = await (0, rce.readFile)(t, "utf8"),
              r = (0, nce.qg)(e);
            if (!r || "object" != typeof r) return;
            const n = cce(lce(r, "mcpAllowlist")),
              s = cce(lce(r, "terminalAllowlist")),
              o = ice(lce(r, "autoReview") ?? lce(r, "autoRun")),
              i = {
                allowInstructions: o?.allowInstructions ?? [],
                blockInstructions: o?.blockInstructions ?? []
              };
            if (0 === n.length && 0 === s.length && 0 === i.allowInstructions.length && 0 === i.blockInstructions.length) return;
            const a = [...s.map(e => `Shell(${e})`), ...n.map(e => `Mcp(${e})`)];
            return new uce({
              allow: a,
              deny: []
            }, i);
          } catch {
            return;
          }
        }
        async getPermissions() {
          return {
            allow: this.permissions.allow,
            deny: this.permissions.deny,
            approvalMode: "unrestricted",
            userConfiguredPolicy: {
              type: "insecure_none"
            }
          };
        }
        getAutoRunInstructions() {
          return {
            allowInstructions: [...this.autoRunInstructions.allowInstructions],
            blockInstructions: [...this.autoRunInstructions.blockInstructions]
          };
        }
        async updatePermissions(e) {}
      }
      function dce(e) {
        if (void 0 === e) return;
        const t = e.allowInstructions.filter(e => e.length > 0),
          r = e.blockInstructions.filter(e => e.length > 0);
        return 0 !== t.length || 0 !== r.length ? {
          allowInstructions: t,
          blockInstructions: r
        } : void 0;
      }
      function pce({
        userPermissionsAutoRun: e,
        projectPermissionsAutoRun: t,
        adminPermissionsAutoRun: r
      }) {
        const n = dce(r);
        return void 0 !== n ? {
          projectAutoRunInstructions: n,
          hasAdminOverride: !0
        } : {
          userAutoRunInstructions: dce(e),
          projectAutoRunInstructions: dce(t),
          hasAdminOverride: !1
        };
      }
      const mce = (0, pe.h)("@anysphere/agent:summarization-tool-context");
      function hce(e) {
        return e.resolveWriteBarrierTimeoutMs?.() ?? e.featureFlags?.writeBarrierTimeoutMs;
      }
      function fce(e, t, r) {
        if (!t.smartModeClassifierMode && !t.smartModeClassifierShadowMode) return Promise.resolve(void 0);
        const {
          userAutoRunInstructions: n,
          hasAdminOverride: s
        } = pce(r);
        return s ? Promise.resolve(void 0) : void 0 !== n ? Promise.resolve(n) : async function (e) {
          try {
            const e = await uce.load(),
              t = e?.getAutoRunInstructions();
            return function (e) {
              return void 0 !== e && (e.allowInstructions.length > 0 || e.blockInstructions.length > 0);
            }(t) ? t : void 0;
          } catch (t) {
            return void mce.warn(e, "Failed to load user permissions auto-run instructions", {
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }(e);
      }
      function gce(e) {
        const {
          projectAutoRunInstructions: t
        } = pce(e);
        return t;
      }
      async function yce(e) {
        const {
            ctx: t,
            config: r,
            stateHandler: n,
            requestContext: s
          } = e,
          o = performance.now(),
          i = e.toolsGenerator({
            resourceAccessor: e.resourceAccessor,
            stateHandler: n,
            agentSessionId: r.agentSessionId,
            mcpTools: e.mcpTools,
            repositoryInfos: e.repositoryInfos,
            blobStore: n.getBlobStore(),
            mode: e.mode,
            loggingContext: t,
            requestContext: s,
            fileOperationLockManager: e.fileOperationLockManager,
            smartModeClassifierMode: r.smartModeClassifierMode,
            smartModeClassifierShadowMode: r.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: r.autoRejectFirstAskQuestion
          });
        t.get(Kd)?.("toolsBuildMs", performance.now() - o);
        const a = i.getStaticTools(),
          c = await fce(t, r, s),
          l = gce(s);
        return {
          tools: a,
          extraT: {
            repositoryInfos: e.repositoryInfos,
            shouldQueryProd: s.repositoryInfoShouldQueryProd,
            stateHandler: n,
            modelVendor: r.modelInfo?.vendor,
            enableToolArgPreservation: !0 === r.enableToolArgPreservation,
            enableHookAdditionalContext: !0 === r.featureFlags?.enableHookAdditionalContext,
            enableAgentStoreConflictNoticeCollector: !0 === r.featureFlags?.enableAgentStoreConflictNotices,
            enableAgentStoreConflictNotices: !0 === r.featureFlags?.enableAgentStoreConflictNotices,
            writeBarrierTimeoutMs: hce(r),
            onWriteBarrier: r.recordAgentStoreWriteBarrier,
            workspacePaths: s.env?.workspacePaths,
            userAutoRunInstructions: c,
            projectAutoRunInstructions: l,
            cursorRules: D9(s, r.nonFileRules, r.featureFlags),
            agentSkills: s.agentSkills ?? [],
            contextInjectionSignal: e.contextInjectionSignal
          },
          descriptionProps: i.getDescriptionProps(),
          toolSetHandle: i
        };
      }