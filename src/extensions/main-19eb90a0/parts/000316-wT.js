function wT(e) {
        return "string" == typeof e ? e : "object" == typeof e && null !== e && "unwrap" in e && "function" == typeof e.unwrap ? e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function vT(e) {
        if ("string" == typeof e.content) return Cv(e.content);
        if (!Array.isArray(e.content)) return 0;
        let t = 0;
        for (const r of e.content) "string" == typeof r ? t += Cv(r) : "object" == typeof r && null !== r && ("text" in r && "string" == typeof r.text && (t += Cv(r.text)), "toolName" in r && "string" == typeof r.toolName && (t += Cv(r.toolName)), "args" in r && void 0 !== r.args && (t += Cv(JSON.stringify(r.args))), "result" in r && void 0 !== r.result && (t += Cv(JSON.stringify(r.result))));
        return t;
      }
      function _T(e) {
        return e && 0 !== e.length ? Cv(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)) : 0;
      }
      class bT {
        constructor(e = () => !0) {
          this.isEnabled = e, this.unwrappedByRedacted = new WeakMap(), this.estimates = new WeakMap();
        }
        get tokenEstimates() {
          return this.isEnabled() ? this.estimates : void 0;
        }
        unwrap(e) {
          return this.isEnabled() ? e.map(e => {
            const t = this.unwrappedByRedacted.get(e);
            if (void 0 !== t) return t;
            const r = (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED);
            return this.unwrappedByRedacted.set(e, r), r;
          }) : e.map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED));
        }
      }
      const ST = (0, k.cF)(Symbol.for("@anysphere/agent/turnFailureTelemetrySink"), {
        book: e => e()
      });
      const kT = "ask_question_auto_answer",
        IT = "No response was received within the time limit",
        xT = `${IT}. Proceed with the recommended option(s) you offered for each question, or your best judgment based on the information already available.`;
      function ET(e = "timeout") {
        return {
          marker: kT,
          kind: e
        };
      }
      !function (e = ET()) {
        e.marker, e.kind;
      }();
      function CT(e) {
        return void 0 !== function (e) {
          const t = (e ?? "").trim().match(new RegExp(`^${kT}:(timeout|other)\\|`));
          if (null !== t) return ET(t[1]);
        }(e) || (e ?? "").trim().startsWith(IT);
      }
      var TT = r(68892),
        PT = r(77620);
      const AT = U({
          name: "stringified_array"
        }),
        JT = e => {
          if (!Bc(e)) try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? t : void 0;
          } catch {
            return;
          }
        },
        RT = e => {
          if (Bc(e)) return "duplicate-key";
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
        BT = (e, t, r) => {
          const n = e.trim();
          if ("" === n) return {
            ok: !1,
            reason: "empty"
          };
          const s = JT(n);
          if (void 0 !== s) return {
            ok: !0,
            value: s,
            strategy: "clean-json"
          };
          const o = [...n.matchAll(qc)];
          if (o.length > 0) {
            const e = o.map(e => e[1]),
              r = o.filter(e => e[1] === t);
            if (1 === r.length && e.every(e => e === t)) {
              const e = JT((r[0]?.[2] ?? "").trim());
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
            if (void 0 === JT(`[${n}]`)) return {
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
              for (const n of Ac(e, t)) if ("punctuation" === n.kind) if ("[" === n.char || "{" === n.char) r++;else if (("]" === n.char || "}" === n.char) && 0 == --r) {
                const r = JT(e.slice(t, n.index + 1));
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
            reason: RT(n)
          };
        };
      function MT(e, t) {
        return nt.vk(e => function (e, t) {
          if ("string" != typeof e) return e;
          const r = BT(e, t.field, !0 === t.primitiveItems);
          return r.ok ? G(AT.applied(r.value, {
            log: {
              field: t.field,
              strategy: r.strategy
            }
          })).value : e;
        }(e, t), e);
      }
      var qT = function (e, t, r) {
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
        OT = function (e) {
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
      const DT = (0, u.h)("tools/ask-question"),
        NT = (0, p.Pu)("ask_question.degenerate", {
          description: "AskQuestion calls whose title, prompt, or options are placeholder-shaped",
          labelNames: ["reason", "vendor", "model", "user.is_dev", "outcome"]
        }),
        UT = "Placeholder question not shown";
      function FT(e) {
        return `This question was not shown to the user because it looks like a placeholder. Some tools are no longer direct tools; call GetDynamicTools with namespace "cursor" to see them, and invoke them with CallDynamicTool. If you really need the user's input, call ${e} again with a real prompt and options.`;
      }
      const $T = "Tool call failed",
        LT = "Rejected: you must research first (codebase, filesystem, and other tools) before asking the user. Do not use this tool to inquire into details, solicit feedback on suggestions, or ask for confirmations. Only call this again if you absolutely need user input (i.e. you are doing some destructive action, making a major architectural decision, or the user requested it in their workflow). Don't mention this to the user.";
      function jT() {
        return new TT.tz({
          result: {
            case: "rejected",
            value: new TT.ox({
              reason: "The user's answer was already delivered separately; continue with the answers you already have."
            })
          }
        });
      }
      function GT(e) {
        if (void 0 === e) return !1;
        const t = e.result.case;
        return "success" === t || "error" === t || "rejected" === t && !CT(e.result.value.reason);
      }
      function zT(e) {
        return new ts.Dm_({
          tool: {
            case: "askQuestionToolCall",
            value: e
          }
        });
      }
      const HT = nt.Ik({
        id: nt.Yj().describe("Unique identifier for this question"),
        prompt: nt.Yj().describe("The question text to display to the user, without the options."),
        options: nt.YO(nt.Ik({
          id: nt.Yj().describe("Unique identifier for this option"),
          label: nt.Yj().describe("Display text for this option")
        })).min(2).describe("Array of answer options (minimum 2 required)"),
        allow_multiple: nt.zM().optional().describe("If true, user can select multiple options. Defaults to false.")
      });
      const WT = (e, t) => {
        const r = new TT.tz();
        if (e?.isAsync) return r.result = {
          case: "async",
          value: new TT.yt({
            interactionId: t
          })
        }, r;
        if (e?.answers && e.answers.length > 0) {
          const t = new TT.dE({
            answers: e.answers.map(e => new TT.wh({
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
          const e = new TT.ox({
            reason: "Questions skipped by user"
          });
          r.result = {
            case: "rejected",
            value: e
          };
        }
        return r;
      };
      function KT(e, t) {
        return void 0 === t || 0 === t.trim().length || "rejected" !== e.result.case || (e.result.value.reason = t), e;
      }
      function VT(e, t = "AskQuestion") {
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
              return r === $T ? `Error: ${LT}` : r === UT ? FT(t) : `Error: ${r}`;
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
      const YT = new Set(["AWAIT", "TODO_WRITE"]);
      const ZT = (e, t) => {
          const {
              name: r = "AskQuestion"
            } = t,
            n = function () {
              const e = {
                title: nt.Yj().optional().describe("Optional title for the questions form"),
                questions: MT(nt.YO(HT).min(1).describe("Array of questions to present to the user (minimum 1 required)"), {
                  field: "questions"
                })
              };
              return nt.Ik(e);
            }(),
            s = t.useAntiAskQuestionDescription ? 'Collect structured multiple-choice answers from the user.\n\nSTRICT INVOCATION RULES (must follow):\n- ALWAYS use common sense and context discovery (including the codebase, file system, and web when relevant) to understand what the user means and predict what they want.\n- Use this tool ONLY in exceptional and consequential circumstances, after extensive research, when a decision is genuinely the user\'s to make and cannot be resolved from context or sensible defaults. (Or when Q&A is explicitly requested.)\n- Do NOT use this tool to ask for help, inquire into details, solicit feedback on suggestions, seek rubber-stamps on unimportant decisions, or ask for confirmation.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Users will always be able to select "Skip" to skip answering\n- Do not include additional "skip"-like or "other"-like options\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label' : 'Collect structured multiple-choice answers from the user. Use this tool only when you are blocked on a decision that is genuinely the user\'s to make: one you cannot resolve from the request, the code, or sensible defaults.\n\nUsage notes:\n- Each question should have at least 2 options for the user to choose from\n- Users will always be able to select "Other" to provide custom text input\n- Use allow_multiple: true to allow multiple answers to be selected for a question\n- If you recommend a specific option, make that the first option in the list and add "(Recommended)" at the end of the label\n\nPrefer this tool over listing options in your final response text (as letters, numbers, bullet points, etc).';
          return Ar("ASK_QUESTION", {
            name: r,
            contextType: {
              type: "dynamic",
              conciseStaticContext: "Ask the user questions when you need to present options or you are blocked on their decision."
            },
            descriptionGenerator: e => s,
            parameters: n,
            execute: async (e, s, o, a) => {
              const c = {
                stack: [],
                error: void 0,
                hasError: !1
              };
              try {
                const l = qT(c, (0, d.VI)(e.withName("askQuestionExecute")), !1);
                if (a.stateHandler.hasCompletedAskQuestion(a.toolCallId)) return jT();
                const u = !0 === t.autoRejectFirstAskQuestion && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof Wk)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" === r.message.case && "askQuestionToolCall" === r.message.value.tool.case && void 0 !== r.message.value.tool.value.result) return !0;
                      }
                    } catch {
                      return !1;
                    }
                    return !1;
                  }(l.ctx, a.stateHandler)),
                  p = (t.getDynamicTools?.() ?? []).some(e => YT.has(e.toolIdentifier)),
                  m = u || p;
                m || s.emitPartialToolCall(l.ctx, a.toolCallId, zT(new TT.OU()));
                let h = "";
                const f = [];
                let y,
                  w = 0;
                const v = new $E({
                    emitPartialTokens: !0,
                    emitPartialValues: !0
                  }),
                  _ = new Map();
                function b(e) {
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
                function S() {
                  const e = [..._.entries()].sort((e, t) => e[0] - t[0]).map(([, e]) => e);
                  if (e.length <= w) return;
                  const t = e.slice(0, w + 1);
                  f.length = 0, f.push(...t);
                  const r = new TT.ju({
                    title: y ?? "",
                    questions: t.map(e => new TT.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new TT.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  });
                  m || s.emitPartialToolCall(l.ctx, a.toolCallId, zT(new TT.OU({
                    args: r
                  }))), w = t.length;
                }
                v.onValue = ({
                  value: e,
                  key: t,
                  stack: r,
                  partial: n,
                  parent: s
                }) => {
                  if (!0 === n) return;
                  if (1 === r.length && "title" === t && "string" == typeof e) return void (y = e);
                  const o = r[r.length - 1]?.key;
                  if ("questions" === o && Array.isArray(s) && "number" == typeof t && null !== e && "object" == typeof e) {
                    const r = b(e);
                    null !== r && (_.set(t, r), S());
                  } else 1 === r.length && "questions" === t && Array.isArray(e) && (_.clear(), e.forEach((e, t) => {
                    const r = b(e);
                    null !== r && _.set(t, r);
                  }), S());
                };
                for await (const M of o) {
                  h += M;
                  try {
                    v.write(M);
                  } catch {}
                }
                let k;
                S();
                try {
                  k = n.safeParse(JSON.parse(h));
                } catch (q) {
                  const D = q instanceof Error ? q.message : "Invalid arguments";
                  throw new Mr(D);
                }
                if (!k.success) {
                  const N = `Invalid arguments:\n${k.error.errors.map(e => `${e.path.length > 0 ? e.path.join(".") : "argument"}: ${e.message}`).join("\n")}`;
                  throw new Mr(N);
                }
                const I = k.data,
                  x = function (e) {
                    if (0 === e.questions.length) return;
                    if (e.questions.some(e => e.prompt.trim().length <= 5)) return "short_prompt";
                    if (e.questions.some(e => e.options.length > 0 && e.options.every(e => e.label.trim().length <= 1))) return "single_char_options";
                    const t = e.title?.trim() ?? "";
                    return t.length > 0 && t.length <= 5 ? "short_title" : void 0;
                  }(I),
                  E = void 0 !== x && p && !(await async function (e, t) {
                    if (void 0 === t || !("turns" in t)) return !1;
                    try {
                      const r = await t.turns.at(-1)?.get(e);
                      if (!(r instanceof Wk)) return !1;
                      for (const t of r.steps) {
                        const r = await t.get(e);
                        if ("toolCall" !== r.message.case || "askQuestionToolCall" !== r.message.value.tool.case) continue;
                        const n = r.message.value.tool.value.result?.result;
                        if ("error" !== n?.case) continue;
                        const s = n.value.errorMessage;
                        if (("string" == typeof s ? s : s.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)) === UT) return !0;
                      }
                    } catch {
                      return !0;
                    }
                    return !1;
                  }(l.ctx, a.stateHandler));
                if (void 0 !== x) {
                  const U = {
                    reason: x,
                    vendor: t.modelInfo?.vendor ?? "unknown",
                    model: t.modelInfo?.modelName ?? "unknown",
                    "user.is_dev": (0, O.bx)(l.ctx) ? "true" : "false",
                    outcome: E ? "rejected_moved_tools" : "shown"
                  };
                  NT.increment(l.ctx, 1, U), DT.warn(l.ctx, "agent.ask_question.degenerate", {
                    ...U,
                    toolCallId: a.toolCallId,
                    reqId: (0, O.RE)(l.ctx),
                    conversationId: (0, O.Hv)(l.ctx),
                    questionCount: I.questions.length
                  });
                }
                const C = new TT.ju({
                    title: I.title ?? "",
                    questions: I.questions.map(e => new TT.WW({
                      id: e.id,
                      prompt: e.prompt,
                      allowMultiple: e.allow_multiple ?? !1,
                      options: e.options.map(e => new TT.pq({
                        id: e.id,
                        label: e.label
                      }))
                    }))
                  }),
                  T = new TT.OU({
                    args: C,
                    result: void 0
                  });
                if (E) throw new Br(ir.USER_REJECTED, {
                  clientVisibleErrorMessage: UT,
                  modelVisibleErrorMessage: FT(r),
                  error: UT
                });
                if (!u && (m || w < C.questions.length) && (await s.emitPartialToolCall(l.ctx, a.toolCallId, zT(T))), u) throw new Br(ir.USER_REJECTED, {
                  clientVisibleErrorMessage: $T,
                  modelVisibleErrorMessage: LT,
                  error: $T
                });
                await s.recordPendingToolCall(l.ctx, a.toolCallId, zT(T));
                const P = await (0, i.S_)(s.listener, l.ctx, C, a.toolCallId);
                if (!P.result) throw new Error("Missing result in ask question response");
                if (a.stateHandler.hasCompletedAskQuestion(a.toolCallId)) return jT();
                const A = "rejected" === P.result.result.case ? P.result.result.value.reason : void 0,
                  J = await (async e => "async" === e.result.case ? new PT.tze({
                    isAsync: !0
                  }) : "success" === e.result.case ? new PT.tze({
                    answers: e.result.value.answers.map(e => new PT.WtZ({
                      questionId: e.questionId,
                      selectedOptionIds: e.selectedOptionIds,
                      freeformText: e.freeformText
                    }))
                  }) : new PT.tze({}))(P.result),
                  R = await s.executeToolCall(l.ctx, zT(T), a.toolCallId, async e => J, e => zT(new TT.OU({
                    ...T,
                    result: KT(WT(e, a.toolCallId), A)
                  }))),
                  B = KT(WT(R, a.toolCallId), A);
                return GT(B) && a.stateHandler.markAskQuestionCompleted(a.toolCallId), B;
              } catch (F) {
                c.error = F, c.hasError = !0;
              } finally {
                OT(c);
              }
            },
            render: async (e, t, n) => (0, l.hU)(VT(t, r)),
            serializeError: e => {
              const t = e instanceof Error ? e.message : String(e);
              return zT(new TT.OU({
                result: new TT.tz({
                  result: {
                    case: "error",
                    value: new TT.Ww({
                      errorMessage: t
                    })
                  }
                })
              }));
            }
          });
        },
        QT = (0, u.h)("@anysphere/agent/ask-question-completion");
      function XT(e) {
        const t = e.result?.result.case;
        return e.originalToolCallId.length > 0 && ("success" === t || "rejected" === t || "error" === t);
      }
      async function eP(e, t) {
        const {
            action: r,
            stateHandler: n,
            turn: s,
            rootPromptExecutor: o,
            resultFormat: i
          } = t,
          a = r.originalToolCallId;
        if (!XT(r)) return QT.warn(e, "Dropping invalid ask_question completion", {
          originalToolCallId: a,
          resultCase: r.result?.result.case
        }), {
          outcome: "invalid"
        };
        if (a.length > 0 && n.hasCompletedAskQuestion(a)) return QT.info(e, "Dropping duplicate ask_question completion (already applied)", {
          originalToolCallId: a
        }), {
          outcome: "already-applied"
        };
        const c = r.originalArgs ? (0, Ze.PMe)(r._privacyMode, {
            title: r.originalArgs.title,
            questions: r.originalArgs.questions,
            asyncOriginalToolCallId: a
          }) : void 0,
          l = (0, Ze.CoO)(r._privacyMode, {
            args: c,
            result: r.result
          }),
          u = a.length > 0 ? a : (0, J.randomUUID)(),
          d = (0, J.randomUUID)(),
          p = (0, Ze.N7j)(r._privacyMode, {
            toolCallId: u,
            tool: {
              case: "askQuestionToolCall",
              value: l
            }
          }),
          m = {
            role: "assistant",
            content: [{
              type: "tool-call",
              toolCallId: d,
              toolName: "ask_question",
              args: {
                title: r.originalArgs?.title?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) ?? "",
                questions: r.originalArgs?.questions.map(e => ({
                  id: e.id,
                  prompt: e.prompt.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
                  allow_multiple: e.allowMultiple,
                  options: e.options.map(e => ({
                    id: e.id,
                    label: e.label.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
                  }))
                })) ?? [],
                async_original_tool_call_id: a
              }
            }]
          },
          h = {
            role: "tool",
            content: [{
              type: "tool-result",
              toolCallId: d,
              toolName: "ask_question",
              result: tP(r, i)
            }]
          },
          f = (0, g.hr)([m, h], n.getPrivacyMode());
        return await s.upsertToolCall(e, p, u), o.appendMessages(f), a.length > 0 && GT(r.result ? (0, Ze.Jtz)(r.result, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0) && n.markAskQuestionCompleted(a), {
          outcome: "applied",
          recordedToolCallId: u,
          toolCall: p,
          promptMessages: f
        };
      }
      function tP(e, t) {
        if ("formatted-string" === t) return e.result ? VT((0, Ze.Jtz)(e.result, g.P$.UNSAFE_ALWAYS_ALLOWED)) : "Unknown error";
        let r;
        return r = "success" === e.result?.result.case ? {
          success: {
            answers: e.result.result.value.answers.map(e => ({
              question_id: e.questionId,
              selected_option_ids: e.selectedOptionIds,
              freeform_text: e.freeformText.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
            }))
          }
        } : "rejected" === e.result?.result.case ? {
          rejected: {
            reason: e.result.result.value.reason.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
          }
        } : "error" === e.result?.result.case ? {
          error: {
            error_message: e.result.result.value.errorMessage.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)
          }
        } : {}, JSON.stringify(r);
      }
      var rP = r(73024),
        nP = r(51455),
        sP = r(40283),
        oP = r(76849);
      function iP(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function aP(e) {
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const t = e;
        return {
          allowInstructions: iP(t.allow_instructions),
          blockInstructions: iP(t.block_instructions)
        };
      }
      function cP(e) {
        const t = [],
          r = (0, sP.qg)(e, t, {
            allowTrailingComma: !0
          });
        if (t.length > 0) return;
        if (null === r || "object" != typeof r || Array.isArray(r)) return;
        const n = r;
        return {
          autoRun: aP(n.autoReview ?? n.autoRun)
        };
      }
      function lP(e) {
        return Array.isArray(e) ? e.filter(e => "string" == typeof e) : [];
      }
      function uP(e, t) {
        const r = t.toLowerCase();
        for (const t of Object.keys(e)) if (t.toLowerCase() === r) return e[t];
      }
      class dP {
        constructor(e, t) {
          this.permissions = e, this.autoRunInstructions = t;
        }
        static getPermissionsFilePath() {
          return (0, Ss.join)((0, oP.WI)(), "permissions.json");
        }
        static async load(e) {
          const t = e ?? dP.getPermissionsFilePath();
          if ((0, rP.existsSync)(t)) try {
            const e = await (0, nP.readFile)(t, "utf8"),
              r = (0, sP.qg)(e);
            if (!r || "object" != typeof r) return;
            const n = lP(uP(r, "mcpAllowlist")),
              s = lP(uP(r, "terminalAllowlist")),
              o = aP(uP(r, "autoReview") ?? uP(r, "autoRun")),
              i = {
                allowInstructions: o?.allowInstructions ?? [],
                blockInstructions: o?.blockInstructions ?? []
              };
            if (0 === n.length && 0 === s.length && 0 === i.allowInstructions.length && 0 === i.blockInstructions.length) return;
            const a = [...s.map(e => `Shell(${e})`), ...n.map(e => `Mcp(${e})`)];
            return new dP({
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
      function pP(e) {
        if (void 0 === e) return;
        const t = e.allowInstructions.filter(e => e.length > 0),
          r = e.blockInstructions.filter(e => e.length > 0);
        return 0 !== t.length || 0 !== r.length ? {
          allowInstructions: t,
          blockInstructions: r
        } : void 0;
      }
      function mP({
        userPermissionsAutoRun: e,
        projectPermissionsAutoRun: t,
        adminPermissionsAutoRun: r
      }) {
        const n = pP(r);
        return void 0 !== n ? {
          projectAutoRunInstructions: n,
          hasAdminOverride: !0
        } : {
          userAutoRunInstructions: pP(e),
          projectAutoRunInstructions: pP(t),
          hasAdminOverride: !1
        };
      }
      const hP = (0, u.h)("@anysphere/agent:summarization-tool-context");
      function fP(e) {
        return e.resolveWriteBarrierTimeoutMs?.() ?? e.featureFlags?.writeBarrierTimeoutMs;
      }
      function gP(e, t, r) {
        if (!t.smartModeClassifierMode && !t.smartModeClassifierShadowMode) return Promise.resolve(void 0);
        const {
          userAutoRunInstructions: n,
          hasAdminOverride: s
        } = mP(r);
        return s ? Promise.resolve(void 0) : void 0 !== n ? Promise.resolve(n) : async function (e) {
          try {
            const e = await dP.load(),
              t = e?.getAutoRunInstructions();
            return function (e) {
              return void 0 !== e && (e.allowInstructions.length > 0 || e.blockInstructions.length > 0);
            }(t) ? t : void 0;
          } catch (t) {
            return void hP.warn(e, "Failed to load user permissions auto-run instructions", {
              error: t instanceof Error ? t.message : String(t)
            });
          }
        }(e);
      }
      function yP(e) {
        const {
          projectAutoRunInstructions: t
        } = mP(e);
        return t;
      }
      async function wP(e) {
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
        t.get(O.zo)?.("toolsBuildMs", performance.now() - o);
        const a = i.getStaticTools(),
          c = await gP(t, r, s),
          l = yP(s);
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
            writeBarrierTimeoutMs: fP(r),
            onWriteBarrier: r.recordAgentStoreWriteBarrier,
            workspacePaths: s.env?.workspacePaths,
            userAutoRunInstructions: c,
            projectAutoRunInstructions: l,
            cursorRules: qw(s, r.nonFileRules, r.featureFlags),
            agentSkills: s.agentSkills ?? [],
            contextInjectionSignal: e.contextInjectionSignal
          },
          descriptionProps: i.getDescriptionProps(),
          toolSetHandle: i
        };
      }