const DIe = "ask_question_auto_answer",
        NIe = "No response was received within the time limit",
        FIe = `${NIe}. Proceed with the recommended option(s) you offered for each question, or your best judgment based on the information already available.`;
      function LIe(e = "timeout") {
        return {
          marker: DIe,
          kind: e
        };
      }
      !function (e = LIe()) {
        e.marker, e.kind;
      }();
      function UIe(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim().match(new RegExp(`^${DIe}:(timeout|other)\\|`));
          if (null !== t) return LIe(t[1]);
        }(e) || (e ?? "").trim().startsWith(NIe);
      }
      const BIe = $m({
          name: "stringified_array"
        }),
        $Ie = e => {
          if (!t1(e)) try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? t : void 0;
          } catch {
            return;
          }
        },
        qIe = e => {
          if (t1(e)) return "duplicate-key";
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
        jIe = (e, t, r) => {
          const n = e.trim();
          if ("" === n) return {
            ok: !1,
            reason: "empty"
          };
          const o = $Ie(n);
          if (void 0 !== o) return {
            ok: !0,
            value: o,
            strategy: "clean-json"
          };
          const s = [...n.matchAll(n1)];
          if (s.length > 0) {
            const e = s.map(e => e[1]),
              r = s.filter(e => e[1] === t);
            if (1 === r.length && e.every(e => e === t)) {
              const e = $Ie((r[0]?.[2] ?? "").trim());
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
            if (void 0 === $Ie(`[${n}]`)) return {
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
              for (const n of X0(e, t)) if ("punctuation" === n.kind) if ("[" === n.char || "{" === n.char) r++;else if (("]" === n.char || "}" === n.char) && 0 == --r) {
                const r = $Ie(e.slice(t, n.index + 1));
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
            reason: qIe(n)
          };
        };
      function JIe(e, t) {
        return ys.vk(e => function (e, t) {
          if ("string" != typeof e) return e;
          const r = jIe(e, t.field, !0 === t.primitiveItems);
          return r.ok ? Hm(BIe.applied(r.value, {
            log: {
              field: t.field,
              strategy: r.strategy
            }
          })).value : e;
        }(e, t), e);
      }
      var zIe = function (e, t, r) {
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
        HIe = function (e) {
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
      const WIe = (0, dt.h)("tools/ask-question"),
        GIe = (0, et.Pu)("ask_question.degenerate", {
          description: "AskQuestion calls whose title, prompt, or options are placeholder-shaped",
          labelNames: ["reason", "vendor", "model", "user.is_dev", "outcome"]
        }),
        YIe = "Placeholder question not shown";
      function VIe(e) {
        return `This question was not shown to the user because it looks like a placeholder. Some tools are no longer direct tools; call GetDynamicTools with namespace "cursor" to see them, and invoke them with CallDynamicTool. If you really need the user's input, call ${e} again with a real prompt and options.`;
      }
      const KIe = "Tool call failed",
        ZIe = "Rejected: you must research first (codebase, filesystem, and other tools) before asking the user. Do not use this tool to inquire into details, solicit feedback on suggestions, or ask for confirmations. Only call this again if you absolutely need user input (i.e. you are doing some destructive action, making a major architectural decision, or the user requested it in their workflow). Don't mention this to the user.";
      function XIe() {
        return new wg.tz({
          result: {
            case: "rejected",
            value: new wg.ox({
              reason: "The user's answer was already delivered separately; continue with the answers you already have."
            })
          }
        });
      }
      function QIe(e) {
        if (void 0 === e) return !1;
        const t = e.result.case;
        return "success" === t || "error" === t || "rejected" === t && !UIe(e.result.value.reason);
      }
      function eAe(e) {
        return new X.Dm_({
          tool: {
            case: "askQuestionToolCall",
            value: e
          }
        });
      }
      const tAe = ys.Ik({
        id: ys.Yj().describe("Unique identifier for this question"),
        prompt: ys.Yj().describe("The question text to display to the user, without the options."),
        options: ys.YO(ys.Ik({
          id: ys.Yj().describe("Unique identifier for this option"),
          label: ys.Yj().describe("Display text for this option")
        })).min(2).describe("Array of answer options (minimum 2 required)"),
        allow_multiple: ys.zM().optional().describe("If true, user can select multiple options. Defaults to false.")
      });
      const rAe = (e, t) => {
        const r = new wg.tz();
        if (e?.isAsync) return r.result = {
          case: "async",
          value: new wg.yt({
            interactionId: t
          })
        }, r;
        if (e?.answers && e.answers.length > 0) {
          const t = new wg.dE({
            answers: e.answers.map(e => new wg.wh({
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
          const e = new wg.ox({
            reason: "Questions skipped by user"
          });
          r.result = {
            case: "rejected",
            value: e
          };
        }
        return r;
      };
      function nAe(e, t) {
        return void 0 === t || 0 === t.trim().length || "rejected" !== e.result.case || (e.result.value.reason = t), e;
      }
      function oAe(e, t = "AskQuestion") {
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
              return r === KIe ? `Error: ${ZIe}` : r === YIe ? VIe(t) : `Error: ${r}`;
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
      const sAe = new Set(["AWAIT", "TODO_WRITE"]);
      const iAe = (e, t) => {
          const {
              name: r = "AskQuestion"
            } = t,
            n = function () {
              const e = {
                title: ys.Yj().optional().describe("Optional title for the questions form"),
                questions: JIe(ys.YO(tAe).min(1).describe("Array of questions to present to the user (minimum 1 required)"), {
                  field: "questions"
                })
              };
              return ys.Ik(e);
            }(),
            o = t.useAntiAskQuestionDescription ? 'Collect structured multiple-choice answers from the user.\n\nSTRICT INVOCATION RULES (must follow):\n- ALWAYS use common sense and context discovery (including the codebase, file system, and web when relevant) to understand what the user means and predict what they want.\n- Use this tool ONLY in exceptional and consequential circumstances, after extensive research, when a decision is genuinely the user\'s to make and cannot be resolved from context or sensible defaults. (Or when Q&A is explicitly requested.)\n- Do NOT use this tool to ask for help, inquire into details, solicit feedback on suggestions, seek rubber-stamps on unimportant decisions, or ask for confirmation.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Users will always be able to select "Skip" to skip answering\n- Do not include additional "skip"-like or "other"-like options\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label' : 'Collect structured multiple-choice answers from the user. Use this tool only when you are blocked on a decision that is genuinely the user\'s to make: one you cannot resolve from the request, the code, or sensible defaults.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label\n\nPrefer this tool over listing options in your final response text (as letters, numbers, bullet points, etc).';
          return OY("ASK_QUESTION", {
            name: r,
            contextType: {
              type: "dynamic",
              conciseStaticContext: "Ask the user questions when you need to present options or you are blocked on their decision."
            },
            descriptionGenerator: e => o,
            parameters: n,
            execute: async (e, o, s, i) => {
              const a = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const l = zIe(a, (0, ph.VI)(e.withName("askQuestionExecute")), !1);
                if (i.stateHandler.hasCompletedAskQuestion(i.toolCallId)) return XIe();
                const c = !0 === t.autoRejectFirstAskQuestion && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof lke)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" === r.message.case && "askQuestionToolCall" === r.message.value.tool.case && void 0 !== r.message.value.tool.value.result) return !0;
                      }
                    } catch {
                      return !1;
                    }
                    return !1;
                  }(l.ctx, i.stateHandler)),
                  u = (t.getDynamicTools?.() ?? []).some(e => sAe.has(e.toolIdentifier)),
                  d = c || u;
                d || o.emitPartialToolCall(l.ctx, i.toolCallId, eAe(new wg.OU()));
                let p = "";
                const h = [];
                let m,
                  f = 0;
                const g = new QEe({
                    emitPartialTokens: !0,
                    emitPartialValues: !0
                  }),
                  y = new Map();
                function v(e) {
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
                function w() {
                  const e = [...y.entries()].sort((e, t) => e[0] - t[0]).map(([, e]) => e);
                  if (e.length <= f) return;
                  const t = e.slice(0, f + 1);
                  h.length = 0, h.push(...t);
                  const r = new wg.ju({
                    title: m ?? "",
                    questions: t.map(e => new wg.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new wg.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  });
                  d || o.emitPartialToolCall(l.ctx, i.toolCallId, eAe(new wg.OU({
                    args: r
                  }))), f = t.length;
                }
                g.onValue = ({
                  value: e,
                  key: t,
                  stack: r,
                  partial: n,
                  parent: o
                }) => {
                  if (!0 === n) return;
                  if (1 === r.length && "title" === t && "string" == typeof e) return void (m = e);
                  const s = r[r.length - 1]?.key;
                  if ("questions" === s && Array.isArray(o) && "number" == typeof t && null !== e && "object" == typeof e) {
                    const r = v(e);
                    null !== r && (y.set(t, r), w());
                  } else 1 === r.length && "questions" === t && Array.isArray(e) && (y.clear(), e.forEach((e, t) => {
                    const r = v(e);
                    null !== r && y.set(t, r);
                  }), w());
                };
                for await (const M of s) {
                  p += M;
                  try {
                    g.write(M);
                  } catch {}
                }
                let b;
                w();
                try {
                  b = n.safeParse(JSON.parse(p));
                } catch (R) {
                  const O = R instanceof Error ? R.message : "Invalid arguments";
                  throw new LY(O);
                }
                if (!b.success) {
                  const D = `Invalid arguments:\n${b.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                  throw new LY(D);
                }
                const _ = b.data,
                  S = function (e) {
                    if (0 === e.questions.length) return;
                    if (e.questions.some(e => e.prompt.trim().length <= 5)) return "short_prompt";
                    if (e.questions.some(e => e.options.length > 0 && e.options.every(e => e.label.trim().length <= 1))) return "single_char_options";
                    const t = e.title?.trim() ?? "";
                    return t.length > 0 && t.length <= 5 ? "short_title" : void 0;
                  }(_),
                  x = void 0 !== S && u && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof lke)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" !== r.message.case || "askQuestionToolCall" !== r.message.value.tool.case) continue;
                        const n = r.message.value.tool.value.result?.result;
                        if ("error" !== n?.case) continue;
                        const o = n.value.errorMessage;
                        if (("string" == typeof o ? o : o.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)) === YIe) return !0;
                      }
                    } catch {
                      return !0;
                    }
                    return !1;
                  }(l.ctx, i.stateHandler));
                if (void 0 !== S) {
                  const N = {
                    reason: S,
                    vendor: t.modelInfo?.vendor ?? "unknown",
                    model: t.modelInfo?.modelName ?? "unknown",
                    "user.is_dev": Dm(l.ctx) ? "true" : "false",
                    outcome: x ? "rejected_moved_tools" : "shown"
                  };
                  GIe.increment(l.ctx, 1, N), WIe.warn(l.ctx, "agent.ask_question.degenerate", {
                    ...N,
                    toolCallId: i.toolCallId,
                    reqId: Kh(l.ctx),
                    conversationId: em(l.ctx),
                    questionCount: _.questions.length
                  });
                }
                const k = new wg.ju({
                    title: _.title ?? "",
                    questions: _.questions.map(e => new wg.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new wg.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  }),
                  T = new wg.OU({
                    args: k,
                    result: void 0
                  });
                if (x) throw new FY(cY.USER_REJECTED, {
                  clientVisibleErrorMessage: YIe,
                  modelVisibleErrorMessage: VIe(r),
                  error: YIe
                });
                if (!c && (d || f < k.questions.length) && (await o.emitPartialToolCall(l.ctx, i.toolCallId, eAe(T))), c) throw new FY(cY.USER_REJECTED, {
                  clientVisibleErrorMessage: KIe,
                  modelVisibleErrorMessage: ZIe,
                  error: KIe
                });
                await o.recordPendingToolCall(l.ctx, i.toolCallId, eAe(T));
                const E = await async function (e, t, r, n) {
                  const o = await e.query(t, new X.Pd7({
                    query: {
                      case: "askQuestionInteractionQuery",
                      value: new X.qZY({
                        args: r,
                        toolCallId: n
                      })
                    }
                  }));
                  if ("askQuestionInteractionResponse" !== o.result.case || !o.result.value) throw new Error(`Unexpected response for ask question query: ${o.result.case}`);
                  return o.result.value;
                }(o.listener, l.ctx, k, i.toolCallId);
                if (!E.result) throw new Error("Missing result in ask question response");
                if (i.stateHandler.hasCompletedAskQuestion(i.toolCallId)) return XIe();
                const C = "rejected" === E.result.result.case ? E.result.result.value.reason : void 0,
                  I = await (async e => "async" === e.result.case ? new Y({
                    isAsync: !0
                  }) : "success" === e.result.case ? new Y({
                    answers: e.result.value.answers.map(e => new V({
                      questionId: e.questionId,
                      selectedOptionIds: e.selectedOptionIds,
                      freeformText: e.freeformText
                    }))
                  }) : new Y({}))(E.result),
                  A = await o.executeToolCall(l.ctx, eAe(T), i.toolCallId, async e => I, e => eAe(new wg.OU({
                    ...T,
                    result: nAe(rAe(e, i.toolCallId), C)
                  }))),
                  P = nAe(rAe(A, i.toolCallId), C);
                return QIe(P) && i.stateHandler.markAskQuestionCompleted(i.toolCallId), P;
              } catch (F) {
                a.error = F, a.hasError = !0;
              } finally {
                HIe(a);
              }
            },
            render: async (e, t, n) => $c(oAe(t, r)),
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return eAe(new wg.OU({
                result: new wg.tz({
                  result: {
                    case: "error",
                    value: new wg.Ww({
                      errorMessage: t
                    })
                  }
                })
              }));
            }
          });
        },
        aAe = (0, dt.h)("@anysphere/agent/ask-question-completion");
      function lAe(e) {
        const t = e.result?.result.case;
        return e.originalToolCallId.length > 0 && ("success" === t || "rejected" === t || "error" === t);
      }
      async function cAe(e, t) {
        const {
            action: r,
            stateHandler: n,
            turn: o,
            rootPromptExecutor: s,
            resultFormat: i
          } = t,
          a = r.originalToolCallId;
        if (!lAe(r)) return aAe.warn(e, "Dropping invalid ask_question completion", {
          originalToolCallId: a,
          resultCase: r.result?.result.case
        }), {
          outcome: "invalid"
        };
        if (a.length > 0 && n.hasCompletedAskQuestion(a)) return aAe.info(e, "Dropping duplicate ask_question completion (already applied)", {
          originalToolCallId: a
        }), {
          outcome: "already-applied"
        };
        const l = r.originalArgs ? function (e, t) {
            return {
              title: br("", Vt.CODE, "title", e),
              questions: [],
              runAsync: !1,
              asyncOriginalToolCallId: "",
              ...t,
              _privacyMode: e
            };
          }(r._privacyMode, {
            title: r.originalArgs.title,
            questions: r.originalArgs.questions,
            asyncOriginalToolCallId: a
          }) : void 0,
          c = function (e, t) {
            return {
              args: void 0,
              result: void 0,
              ...t,
              _privacyMode: e
            };
          }(r._privacyMode, {
            args: l,
            result: r.result
          }),
          u = a.length > 0 ? a : (0, Ah.randomUUID)(),
          d = (0, Ah.randomUUID)(),
          p = function (e, t) {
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
            toolCallId: u,
            tool: {
              case: "askQuestionToolCall",
              value: c
            }
          }),
          h = {
            title: r.originalArgs?.title?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) ?? "",
            questions: r.originalArgs?.questions.map(e => ({
              id: e.id,
              prompt: e.prompt.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
              allow_multiple: e.allowMultiple,
              options: e.options.map(e => ({
                id: e.id,
                label: e.label.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
              }))
            })) ?? [],
            async_original_tool_call_id: a
          },
          m = Nr([{
            role: "assistant",
            content: [{
              type: "tool-call",
              toolCallId: d,
              toolName: "ask_question",
              args: h
            }]
          }, {
            role: "tool",
            content: [{
              type: "tool-result",
              toolCallId: d,
              toolName: "ask_question",
              result: uAe(r, i)
            }]
          }], n.getPrivacyMode());
        return await o.upsertToolCall(e, p, u), s.appendMessages(m), a.length > 0 && QIe(r.result ? Cg(r.result, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0) && n.markAskQuestionCompleted(a), {
          outcome: "applied",
          recordedToolCallId: u,
          toolCall: p,
          promptMessages: m
        };
      }
      function uAe(e, t) {
        if ("formatted-string" === t) return e.result ? oAe(Cg(e.result, Zt.UNSAFE_ALWAYS_ALLOWED)) : "Unknown error";
        let r;
        return r = "success" === e.result?.result.case ? {
          success: {
            answers: e.result.result.value.answers.map(e => ({
              question_id: e.questionId,
              selected_option_ids: e.selectedOptionIds,
              freeform_text: e.freeformText.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
            }))
          }
        } : "rejected" === e.result?.result.case ? {
          rejected: {
            reason: e.result.result.value.reason.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
          }
        } : "error" === e.result?.result.case ? {
          error: {
            error_message: e.result.result.value.errorMessage.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)
          }
        } : {}, JSON.stringify(r);
      }
      function dAe() {
        const e = process.env.CURSOR_CONFIG_DIR;
        if (e?.trim()) return e;
        const t = process.env.XDG_CONFIG_HOME;
        return t?.trim() ? (0, xn.join)(t, "cursor") : (0, xn.join)((0, Sn.homedir)(), ".cursor");
      }
      function pAe(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function hAe(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        return {
          allowInstructions: pAe(t.allow_instructions),
          blockInstructions: pAe(t.block_instructions)
        };
      }
      function mAe(e) {
        const t = [],
          r = fte(e, t, {
            allowTrailingComma: !0
          });
        if (t.length > 0) return;
        if (null === r || "object" != typeof r || Array.isArray(r)) return;
        const n = r;
        return {
          autoRun: hAe(n.autoReview ?? n.autoRun)
        };
      }
      function fAe(e) {
        return Array.isArray(e) ? e.filter(e => "string" == typeof e) : [];
      }
      function gAe(e, t) {
        const r = t.toLowerCase();
        for (const t of Object.keys(e)) if (t.toLowerCase() === r) return e[t];
      }
      class yAe {
        constructor(e, t) {
          this.permissions = e, this.autoRunInstructions = t;
        }
        static getPermissionsFilePath() {
          return (0, xn.join)(dAe(), "permissions.json");
        }
        static async load(e) {
          const t = e ?? yAe.getPermissionsFilePath();
          if ((0, _n.existsSync)(t)) try {
            const e = await (0, ZW.readFile)(t, "utf8"),
              r = fte(e);
            if (!r || "object" != typeof r) return;
            const n = fAe(gAe(r, "mcpAllowlist")),
              o = fAe(gAe(r, "terminalAllowlist")),
              s = hAe(gAe(r, "autoReview") ?? gAe(r, "autoRun")),
              i = {
                allowInstructions: s?.allowInstructions ?? [],
                blockInstructions: s?.blockInstructions ?? []
              };
            if (0 === n.length && 0 === o.length && 0 === i.allowInstructions.length && 0 === i.blockInstructions.length) return;
            const a = [...o.map(e => `Shell(${e})`), ...n.map(e => `Mcp(${e})`)];
            return new yAe({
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
      function vAe(e) {
        if (void 0 === e) return;
        const t = e.allowInstructions.filter(e => e.length > 0),
          r = e.blockInstructions.filter(e => e.length > 0);
        return 0 !== t.length || 0 !== r.length ? {
          allowInstructions: t,
          blockInstructions: r
        } : void 0;
      }
      function wAe({
        userPermissionsAutoRun: e,
        projectPermissionsAutoRun: t,
        adminPermissionsAutoRun: r
      }) {
        const n = vAe(r);
        return void 0 !== n ? {
          projectAutoRunInstructions: n,
          hasAdminOverride: !0
        } : {
          userAutoRunInstructions: vAe(e),
          projectAutoRunInstructions: vAe(t),
          hasAdminOverride: !1
        };
      }
      const bAe = (0, dt.h)("@anysphere/agent:summarization-tool-context");
      function _Ae(e) {
        return e.resolveWriteBarrierTimeoutMs?.() ?? e.featureFlags?.writeBarrierTimeoutMs;
      }
      function SAe(e, t, r) {
        if (!t.smartModeClassifierMode && !t.smartModeClassifierShadowMode) return Promise.resolve(void 0);
        const {
          userAutoRunInstructions: n,
          hasAdminOverride: o
        } = wAe(r);
        return o ? Promise.resolve(void 0) : void 0 !== n ? Promise.resolve(n) : async function (e) {
          try {
            const e = await yAe.load(),
              t = e?.getAutoRunInstructions();
            return function (e) {
              return void 0 !== e && (e.allowInstructions.length > 0 || e.blockInstructions.length > 0);
            }(t) ? t : void 0;
          } catch (t) {
            return void bAe.warn(e, "Failed to load user permissions auto-run instructions", {
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }(e);
      }
      function xAe(e) {
        const {
          projectAutoRunInstructions: t
        } = wAe(e);
        return t;
      }
      async function kAe(e) {
        const {
            ctx: t,
            config: r,
            stateHandler: n,
            requestContext: o
          } = e,
          s = performance.now(),
          i = e.toolsGenerator({
            resourceAccessor: e.resourceAccessor,
            stateHandler: n,
            agentSessionId: r.agentSessionId,
            mcpTools: e.mcpTools,
            repositoryInfos: e.repositoryInfos,
            blobStore: n.getBlobStore(),
            mode: e.mode,
            loggingContext: t,
            requestContext: o,
            fileOperationLockManager: e.fileOperationLockManager,
            smartModeClassifierMode: r.smartModeClassifierMode,
            smartModeClassifierShadowMode: r.smartModeClassifierShadowMode,
            autoRejectFirstAskQuestion: r.autoRejectFirstAskQuestion
          });
        t.get(Cm)?.("toolsBuildMs", performance.now() - s);
        const a = i.getStaticTools(),
          l = await SAe(t, r, o),
          c = xAe(o);
        return {
          tools: a,
          extraT: {
            repositoryInfos: e.repositoryInfos,
            shouldQueryProd: o.repositoryInfoShouldQueryProd,
            stateHandler: n,
            modelVendor: r.modelInfo?.vendor,
            enableToolArgPreservation: !0 === r.enableToolArgPreservation,
            enableHookAdditionalContext: !0 === r.featureFlags?.enableHookAdditionalContext,
            enableAgentStoreConflictNoticeCollector: !0 === r.featureFlags?.enableAgentStoreConflictNotices,
            enableAgentStoreConflictNotices: !0 === r.featureFlags?.enableAgentStoreConflictNotices,
            writeBarrierTimeoutMs: _Ae(r),
            onWriteBarrier: r.recordAgentStoreWriteBarrier,
            workspacePaths: o.env?.workspacePaths,
            userAutoRunInstructions: l,
            projectAutoRunInstructions: c,
            cursorRules: Xve(o, r.nonFileRules, r.featureFlags),
            agentSkills: o.agentSkills ?? [],
            contextInjectionSignal: e.contextInjectionSignal
          },
          descriptionProps: i.getDescriptionProps(),
          toolSetHandle: i
        };
      }