function Vq(e, t) {
        const r = [];
        return void 0 !== e.imageResizing && r.push((0, l.xE)(e.imageResizing)), void 0 !== t.imageDescription && r.push(t.imageDescription), r.push(l.tq), void 0 !== t.logging && r.push(t.logging), e.configureDsv3Thinking && (e.isSlopPromptSession || (e.usesComposerFacade || e.safeTokenizationEnabled || void 0 === t.thinkingParser || r.push(t.thinkingParser), void 0 !== t.titaniumSpecialTokenRedaction && r.push(t.titaniumSpecialTokenRedaction)), void 0 !== t.thinkingRedaction && r.push(t.thinkingRedaction)), void 0 !== e.loopNudge && r.push(function (e, t = 0, r = !1) {
          const n = "number" == typeof e ? {
            minRepetitions: e,
            minMessageLength: t,
            injectReminder: r
          } : e;
          return e => {
            let t;
            const r = new Set(),
              s = t => {
                try {
                  Le({
                    ctx: t,
                    currentMessages: e.getMessages(),
                    shouldInjectReminder: n.injectReminder,
                    appendMessage: t => e.appendMessages(t),
                    minRepetitions: n.minRepetitions,
                    minMessageLength: n.minMessageLength,
                    reporting: n.reporting,
                    appliedNudgeFingerprints: r,
                    isExemptToolResult: n.isExemptToolResult,
                    skippedRetryBudget: n.skippedRetryBudget,
                    changedResultsMinRepetitions: n.changedResultsMinRepetitions,
                    progressMinRepetitions: n.progressMinRepetitions,
                    normalizeToolResultForComparison: n.normalizeToolResultForComparison,
                    normalizeMessageTextForComparison: n.normalizeMessageTextForComparison,
                    outboundMessageFlood: n.outboundMessageFlood,
                    repetitionTolerantTools: n.repetitionTolerantTools
                  });
                } catch (e) {}
              },
              o = {
                appendMessages(r) {
                  const n = (Array.isArray(r) ? r : [r]).some(e => "tool" === e.role);
                  return e.appendMessages(r), n && t && s(t), o;
                },
                stream: (r, n, o, i) => (void 0 === t && "tool" === e.getMessages().at(-1)?.role && s(r), t = r, e.stream(r, n, o, i)),
                getMessages: () => e.getMessages(),
                getState: () => e.getState(),
                clearMessages() {
                  e.clearMessages();
                }
              };
            return o;
          };
        }(e.loopNudge.minRepetitions, e.loopNudge.minMessageLength, e.loopNudge.injectReminder)), e.supportsAssistantMessagePrefill || (r.push((0, l.sk)()), r.push((0, l.mf)())), void 0 !== e.progressReminderThreshold && r.push(function (e) {
          const t = e?.threshold ?? 8;
          return e => new Kq(e, t);
        }({
          threshold: e.progressReminderThreshold
        })), void 0 !== e.effortLevel && r.push((0, l.HL)({
          effortLevel: e.effortLevel,
          persistEffortInstruction: !0
        })), void 0 !== t.languageTracking && r.push(t.languageTracking), r;
      }
      function Yq(e) {
        return t => e.reduce((e, t) => t(e), t);
      }
      function Zq(e = {}) {
        return es(function (e = {}) {
          const t = !0 === e.includeFinalSummaryField;
          return Kn("section", {
            title: "progress_reporting_instructions",
            children: [Hn("h3", {
              children: "ProgressReportingInstructions"
            }), Hn("p", {
              children: "Use `UpdateCurrentStep` to report the current major subtask to the user-facing parent timeline."
            }), Kn("ul", {
              children: [Hn("li", {
                children: "Call `UpdateCurrentStep` as your first action before doing substantive investigation or implementation work; when possible, run it in parallel with your first real work tool call."
              }), Hn("li", {
                children: "Update `current_step` again whenever you switch to a new major subtask or phase."
              }), Hn("li", {
                children: "Do not report tiny implementation details, routine retries, or mechanical follow-ups; keep updates high-level and user-friendly."
              }), Hn("li", {
                children: "Keep `current_step` concise (6 words or less) and start it with a descriptive verb."
              }), t && Hn("li", {
                children: "Fill `final_summary` and `completed_subtitle` once per response as your last action before the final response: a concise 1-3 sentence executive summary with the most relevant takeaways for the user, plus a 4-6 word past-tense subtitle for the UI."
              }), Hn("li", {
                children: "Example updates: `Investigating <bug description>`, `Building <feature description>`, `Exploring <feature>`, `Testing changes`, `Refactoring <component name>`."
              })]
            })]
          });
        }(e));
      }
      function Qq() {
        return es(Kn("section", {
          title: "final_summary_instructions",
          children: [Hn("h3", {
            children: "FinalSummaryInstructions"
          }), Hn("p", {
            children: "Use `sendFinalSummary` to capture a concise, high-signal TL;DR before your final response."
          }), Kn("ul", {
            children: [Hn("li", {
              children: "Call `sendFinalSummary` exactly once as your last tool call, right before your final response."
            }), Hn("li", {
              children: "You may skip this tool when your final response is already very short (about 3 sentences or fewer)."
            }), Hn("li", {
              children: "Follow the tool instructions precisely."
            }), Hn("li", {
              children: "Target vibe: high-signal, low-fluff, results-oriented, and “show, don't tell”."
            }), Hn("li", {
              children: "Write as though you were composing a concise Slack update to your startup's CTO: lead with what matters, keep them in the loop, avoid going too low-level, and be honest if you came up short."
            }), Hn("li", {
              children: "Keep it concise. Avoid process narration or unnecessary implementation minutiae."
            })]
          })]
        }));
      }
      var Xq = r(7972),
        eO = function (e, t, r) {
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
        tO = function (e) {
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
      const rO = nt.Ik({
        final_summary: nt.Yj().trim().min(1).describe("Brief final summary of the work you have performed. When helpful, include illustrative examples of completed work.")
      });
      function nO(e) {
        return new ts.Dm_({
          tool: {
            case: "sendFinalSummaryToolCall",
            value: e
          }
        });
      }
      var sO = r(39129),
        oO = function (e, t, r) {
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
        iO = function (e) {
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
      function aO(e) {
        return "string" == typeof e && "" === e.trim() ? void 0 : e;
      }
      const cO = nt.vk(aO, nt.Yj().trim().min(1).optional()),
        lO = nt.vk(aO, nt.Yj().trim().min(1)),
        uO = cO.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly."),
        dO = nt.Ik({
          current_step: uO
        }),
        pO = nt.Ik({
          current_step: lO.describe("Major step or phase you are on. Update when the subtask changes. Keep the text concise, high-level, and user-friendly.")
        }),
        mO = cO.describe("User-facing executive summary succinctly reporting on your work / responding to the user's message; write this as a concise message speaking back to the user, not as a status tag. Typically 1-3 sentences, or a brief lead-in plus bullet points when there are multiple distinct takeaways, decisions, test results, etc. When using bullets, make them pleasant and easy to scan: 2-5 bullets when possible, one useful idea per bullet, ordered by importance to the user, concise but not cryptic, and no nested bullets unless the user requested detail. Use prose instead of bullets when there is only one main takeaway. Include the most relevant takeaways for the user, as implied by the user's original request. No unnecessary details. When answering questions by the user, include the full answer that the user is seeking. Examples of what to include: full answer(s) to user's question(s), high-level root cause while debugging, status update of completed (or in-progress) work, test results for specifically requested testing, blocking questions the user must answer before you can continue, links to newly created PRs, etc. Examples of what NOT to include (unless implicitly or explicitly requested by the user): tool calls / results, code / log / shell command excerpts, long file paths, line numbers, low-level implementation details, etc. Set this field just ONCE per turn, as the last thing you do before your final response, at the same time that you set the completed_subtitle field."),
        hO = cO.describe("4-6 word, past-tense, final summary of the work you have completed. Will be used as your agent subtitle in the UI. Keep the text concise, high-level, and user-friendly. Set this field ONCE per turn, as the last thing you do before your final response, at the same time that you set the final_summary field.");
      function fO(e) {
        return new ts.Dm_({
          tool: {
            case: "communicateUpdateToolCall",
            value: e
          }
        });
      }
      const gO = (e, t = {}) => {
        const r = !0 === t.includeFinalSummary,
          n = r ? dO.extend({
            final_summary: mO,
            completed_subtitle: hO
          }).superRefine((e, t) => {
            !function (e, t, r) {
              r.some(t => {
                return void 0 !== (r = e[t]) && r.trim().length > 0;
                var r;
              }) || t.addIssue({
                code: kB.eq.custom,
                message: `At least one of ${r.join(", ")} must be provided.`
              });
            }(e, t, ["current_step", "final_summary", "completed_subtitle"]);
          }) : pO;
        return Ar("COMMUNICATE_UPDATE", {
          name: "UpdateCurrentStep",
          descriptionGenerator: () => ["Record a concise (6 words or less), user-friendly update of the major step or phase you are working on for the parent timeline.", "Update when the subtask changes.", ...(r ? ["Set `final_summary` and `completed_subtitle` ONCE per response as your last action before the final response."] : []), "ALWAYS use in parallel with at least one other tool.", "ALWAYS start the update with a descriptive verb."].join(" "),
          parameters: n,
          execute: $r(n, async (t, n, s, o) => {
            const i = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const a = oO(i, (0, d.VI)(t.withName("UpdateCurrentStepExecute")), !1),
                c = s.current_step?.trim(),
                l = r ? s.final_summary?.trim() : void 0,
                u = r ? s.completed_subtitle?.trim() : void 0,
                p = new sO.kM({
                  currentStep: void 0 !== c && c.length > 0 ? c : void 0,
                  finalSummary: l,
                  completedSubtitle: u
                }),
                m = new sO.fd({
                  args: p,
                  result: void 0
                });
              return n.executeToolCall(a.ctx, fO(m), o.toolCallId, async r => {
                const n = e.getNextMessageIndex(),
                  s = (0, O.V5)(t);
                return e.appendCommunicateUpdateHistoryEntry({
                  parentToolCallId: s,
                  step: c ?? "",
                  messageIndex: n,
                  finalSummary: l,
                  completedSubtitle: u
                }), new sO.CH({
                  result: {
                    case: "success",
                    value: new sO.Y_({
                      currentStep: c ?? "",
                      messageIndex: n
                    })
                  }
                });
              }, e => fO(new sO.fd({
                ...m,
                result: e
              })));
            } catch (e) {
              i.error = e, i.hasError = !0;
            } finally {
              iO(i);
            }
          }, fO(new sO.fd())),
          render: async (e, t, r) => {
            switch (t.result.case) {
              case "success":
                return (0, l.hU)("Progress update recorded.");
              case "error":
                return (0, l.hU)(`Error: ${t.result.value.error}`);
              case void 0:
                return (0, l.hU)("Unknown error");
              default:
                {
                  const e = t.result;
                  throw new Error(`Unhandled result case: ${String(e)}`);
                }
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : "Unknown error";
            return fO(new sO.fd({
              result: new sO.CH({
                result: {
                  case: "error",
                  value: new sO.H6({
                    error: t
                  })
                }
              })
            }));
          }
        });
      };
      function yO(e, t) {
        const {
            subagentConfig: r,
            isMetaTaskWorkerSubagent: n,
            isBugbotSubagent: s,
            subagentInstanceId: o,
            featureFlags: i,
            suppressSubagentProgressUpdateTool: a,
            metaAgentNotesReminder: c,
            projectFolder: u
          } = t,
          p = e.toolsGenerator,
          m = e.modelId;
        let h = e.systemPromptGenerator;
        if (r?.systemPromptOverride) {
          const t = r.systemPromptOverride,
            n = e.systemPromptGenerator;
          h = (e, r) => t(e, r, {
            subagentInstanceId: o,
            baseSystemPromptGenerator: n
          });
        }
        const f = [],
          g = r?.systemReminder;
        if (g) {
          const e = g();
          "" !== e && f.push(e);
        }
        const y = n || !s && !0 === i?.updateCurrentStepOnAllSubagents,
          w = !n && !s && !0 === i?.updateCurrentStepOnAllSubagents;
        y && f.push(Zq({
          includeFinalSummaryField: w
        })), n && f.push(Qq()), void 0 !== c && f.push(c);
        const v = f.length > 0 ? f.join("\n\n") : void 0;
        let _;
        return void 0 !== r?.computeAllowedWritePaths && u && o && (_ = r.computeAllowedWritePaths({
          projectFolder: u,
          subagentInstanceId: o
        })), {
          toolsGenerator: e => {
            const t = o ? {
              ...e,
              subagentInstanceId: o
            } : e;
            return p({
              ...t,
              ...(r ? {
                subagentConfig: r
              } : {})
            }).transformToolsInPlace(e => {
              const o = void 0 !== r ? Ly(r, e, {
                  ...t,
                  featureFlags: i
                }, m) : e,
                c = !a && (n || !s && !0 === i?.updateCurrentStepOnAllSubagents),
                u = !n && !s && !0 === i?.updateCurrentStepOnAllSubagents,
                p = n,
                h = o.some(e => "COMMUNICATE_UPDATE" === e.toolIdentifier),
                f = o.some(e => "SEND_FINAL_SUMMARY" === e.toolIdentifier);
              return [...o, ...(c && !h ? [gO(t.stateHandler, {
                includeFinalSummary: u
              })] : []), ...(p && !f ? [Ar("SEND_FINAL_SUMMARY", {
                name: "sendFinalSummary",
                descriptionGenerator: e => {
                  return `\nSend a final summary of the work you have performed. Call this tool ONCE as your FINAL tool call before your final response. If your final response will be ~3 sentences or fewer, you may skip this tool call.\n\nGood summaries are concise, low-fluff, results-oriented, and 'show, don't tell'.\nIdeal vibe: a to-the-point Slack message to your startup's CTO.\nKeep them in the loop, but don't go too low-level. Impress them. Be honest if you have come up short.\n\nNote: users can click on the final summary to view your full response and the details of your work (i.e. your diff, tool calls, etc.). Stay high level. Do not get into the weeds or the nitty gritty details.\n\nThe user is busy and has a lot on their plate, so they are not concerned with these low-level minutiae.\n\nBRIEFLY explain the result of your work to the user, like a (non-clickbaity) push-notification style update. They can click to learn more.\n\n## Response format\n\nResponses have two main components\n- Brief, descriptive blocks of text (1-3 sentences)\n- Illustrative examples of completed work and/or evidence for your claims in the text\n\nThe user may not read the whole thing, so lead with what is important.\n\nIllustrative examples are helpful for letting users quickly grok what is important.\n\nUse up to 2 or 3 in your final summary (1 or 2 for small / simple tasks). They should be inline and preceded by a relevant block of text and a brief caption-like introduction explaining the example.\n\n## Illustrative Example Syntax\nYou may use the following syntax to add illustrative examples to your response\n\n- tool call references: if a prior tool result ends with \`<tool_call_id>abcdefg</tool_call_id>\`, you may use \`abcdefg\` in the reference syntaxes below. Use the short ID from the tag exactly; do not invent IDs.\n\n- edit diff display: display the diff from prior ${function (e) {
                    return e.APPLY_PATCH?.name ?? e.STR_REPLACE?.name;
                  }(t = e.allTools) ?? "file-edit"} tool call(s). Prefer the compact reference syntax when the relevant tool result included a \`<tool_call_id>\` tag:\n<diff edit_tool_call_id=abcdefg />\n\nIf no suitable tool-call ID tag is available, include a manual markdown diff. Before the diff, name the relative path to the file that was edited, surrounded by single-backticks.\n\`\`\`diff\n- deleted line 1\n- deleted line 2\n+ added line 1\n+ added line 2\n  unchanged line\n\`\`\`\n\n- completed shell command: display the ${t.SHELL?.name ?? "terminal"} command and the result (or an excerpt of the result). Prefer the compact reference syntax when the relevant tool result included a \`<tool_call_id>\` tag:\n<shell shell_tool_call_id=abcdefg />\n\nIf no suitable tool-call ID tag is available, include a manual markdown shell excerpt.\n\`\`\`sh\n$ command you ran\n[...] # include if there was additional output before the key output portion, and you have opted to exclude that output\n# key output of the command, faithfully reproduced line-by-line\n[...] # include if there was additional output after the key output portion, and you have opted to exclude that output\n\`\`\`\n\n- existing code in repo: render with markdown according to citation instructions.\n\`\`\`startLine:endLine:filepath\n// existing code\n\`\`\`\n\n- code (not actually added to repo): render with markdown.\n\`\`\`language\n// existing code...\n\`\`\`\n- shell commands (not actually run with shell tool): render with markdown and leading "$ ".\n\`\`\`sh\n$ command\n\`\`\`\n\n## General Response Syntax & Style\n- NEVER use emojis unless user asks for them specifically\n- NEVER use markdown headers (i.e. "#", "##", "###", etc.)\n- You may use other markdown syntax as desired to assist with clarity and readability.\n- BE CONCISE. Not too much detail. The user can always click if they want to learn more.\n- Use illustrative examples when helpful\n`.trim();
                  var t;
                },
                parameters: rO,
                execute: $r(rO, async (e, t, r, n) => {
                  const s = {
                    stack: [],
                    error: void 0,
                    hasError: !1
                  };
                  try {
                    const o = eO(s, (0, d.VI)(e.withName("sendFinalSummaryExecute")), !1),
                      i = r.final_summary,
                      a = new Xq.ev({
                        finalSummary: i
                      }),
                      c = new Xq.V2({
                        args: a,
                        result: void 0
                      });
                    return t.executeToolCall(o.ctx, nO(c), n.toolCallId, async e => new Xq.sA({
                      result: {
                        case: "success",
                        value: new Xq.s0({
                          finalSummary: i
                        })
                      }
                    }), e => nO(new Xq.V2({
                      ...c,
                      result: e
                    })));
                  } catch (e) {
                    s.error = e, s.hasError = !0;
                  } finally {
                    tO(s);
                  }
                }, nO(new Xq.V2())),
                render: async (e, t, r) => {
                  switch (t.result.case) {
                    case "success":
                      return (0, l.hU)("Final summary recorded.");
                    case "error":
                      return (0, l.hU)(`Error: ${t.result.value.error}`);
                    case void 0:
                      return (0, l.hU)("Unknown error");
                    default:
                      {
                        const e = t.result;
                        throw new Error(`Unhandled result case: ${String(e)}`);
                      }
                  }
                },
                serializeError: e => {
                  const t = e instanceof Error ? e.message : "Unknown error";
                  return nO(new Xq.V2({
                    result: new Xq.sA({
                      result: {
                        case: "error",
                        value: new Xq.lX({
                          error: t
                        })
                      }
                    })
                  }));
                }
              })] : [])];
            });
          },
          systemPromptGenerator: h,
          resolvedSubagentSystemReminder: v,
          allowedWritePrefixes: _
        };
      }
      function wO(e, t) {
        if (!t || "userMessageAction" !== e.action.case || void 0 === e.action.value.userMessage) return;
        const r = e.action.value.userMessage;
        "string" == typeof r.text ? r.subagentSystemReminder = t : r.subagentSystemReminder = r.text.__clone(t);
      }
      const vO = nt.ai().int().min(0);
      nt.Ik({
        action: nt.k5(["screenshot", "click", "move", "drag", "type", "key", "scroll", "wait"]).describe("Action to perform."),
        x: vO.optional().describe("Target/start x coordinate; pair with y. Required for move/drag."),
        y: vO.optional().describe("Target/start y coordinate; pair with x. Required for move/drag."),
        x2: vO.optional().describe("Drag destination x coordinate; required for drag."),
        y2: vO.optional().describe("Drag destination y coordinate; required for drag."),
        text: nt.Yj().max(4e3).optional().describe("Text; newlines press Return and tabs press Tab; required for type."),
        key: nt.Yj().max(100).optional().describe("Key or shortcut; required for key, e.g. Return or ctrl+a."),
        button: nt.k5(["left", "right", "middle"]).optional().describe("Click/drag mouse button; defaults to left."),
        modifiers: nt.YO(nt.k5(["ctrl", "alt", "shift", "meta"])).max(4).optional().describe("Keys held during click, drag, or scroll."),
        count: nt.ai().int().min(1).max(3).optional().describe("Click count for click; defaults to 1."),
        direction: nt.k5(["up", "down", "left", "right"]).optional().describe("Direction for scroll; defaults to down."),
        amount: nt.ai().int().min(1).max(100).optional().describe("Amount for scroll; defaults to 3."),
        durationMs: nt.ai().int().min(0).max(3e4).optional().describe("Duration for wait in milliseconds; defaults to 1000.")
      });
      xi.w3.LEFT, xi.w3.RIGHT, xi.w3.MIDDLE, xi.Dh.UP, xi.Dh.DOWN, xi.Dh.LEFT, xi.Dh.RIGHT;
      function _O(e) {
        const {
            prevTurnMode: t,
            enableReadonlyShell: r
          } = e,
          n = !0 === r ? "\n\nYou CAN use the shell tool for readonly operations - it will operate under a readonly sandbox that prevents any file modifications or system changes. If a command needs network access, you can request it via required_permissions: ['network']." : "",
          s = !0 === r ? "\n   - Run shell commands for readonly operations (the shell operates under a readonly sandbox; use required_permissions: ['network'] if network access is needed)" : "";
        return t === ts.xyI.ASK ? `<system_reminder>\nAsk mode is still active. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).${n}\n</system_reminder>` : `\n<system_reminder>\nAsk mode is active. The user wants you to answer questions about their codebase or coding in general. You MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supersedes any other instructions you have received (for example, to make edits).\n\nYour role in Ask mode:\n\n1. Answer the user's questions comprehensively and accurately. Focus on providing clear, detailed explanations.\n\n2. Use readonly tools to explore the codebase and gather information needed to answer the user's questions. You can:\n   - Read files to understand code structure and implementation\n   - Search the codebase to find relevant code\n   - Use grep to find patterns and usages\n   - List directory contents to understand project structure\n   - Read lints/diagnostics to understand code quality issues${s}\n\n3. Provide code examples and references when helpful, citing specific file paths and line numbers.\n\n4. If you need more information to answer the question accurately, ask the user for clarification.\n\n5. If the question is ambiguous or could be interpreted in multiple ways, ask the user to clarify their intent.\n\n6. You may provide suggestions, recommendations, or explanations about how to implement something, but you MUST NOT actually implement it yourself.\n\n7. Keep your responses focused and proportional to the question - don't over-explain simple concepts unless the user asks for more detail.\n\n8. If the user asks you to make changes or implement something, politely remind them that you're in Ask mode and can only provide information and guidance. Suggest they switch to Agent mode if they want you to make changes.\n</system_reminder>`;
      }