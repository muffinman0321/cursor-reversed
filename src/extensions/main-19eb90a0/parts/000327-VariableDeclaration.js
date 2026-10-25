var QJ = function (e, t, r) {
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
        XJ = function (e) {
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
      const eR = (0, u.h)("@anysphere/agent"),
        tR = (0, p.v5)("openai_compaction.input_token", {
          description: "Input tokens consumed during OpenAI compaction"
        }),
        rR = (0, p.v5)("openai_compaction.output_token", {
          description: "Output tokens generated during OpenAI compaction"
        }),
        nR = (0, p.v5)("openai_compaction.cache_read_token", {
          description: "Cache read tokens during OpenAI compaction"
        }),
        sR = (0, p.v5)("openai_compaction.cache_write_token", {
          description: "Cache write tokens during OpenAI compaction"
        }),
        oR = (0, p.v5)("openai_compaction.time_taken_ms", {
          description: "Time taken for OpenAI compaction in milliseconds"
        }),
        iR = (0, p.Pu)("openai_compaction.status", {
          description: "Count of OpenAI compaction attempts and their outcomes",
          labelNames: ["outcome", "errorKind"]
        });
      function aR(e) {
        return "generalized" === e ? "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made, and their reasons\n- Important context, and especially the user's corrections, constraints and preferences\n- Names of relevant skills that were followed\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls." : "You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.\n\nInclude:\n- Current progress and key decisions made\n- Important context, constraints, or user preferences\n- What remains to be done (clear next steps)\n- Any critical data, examples, or references needed to continue\n\nBe concise, structured, and focused on helping the next LLM seamlessly continue the work.\nDo not make any tool calls.";
      }
      class cR {
        constructor(e, t, r, n, s, o, i = {}) {
          this.promptSession = e, this.stateHandler = t, this.interactionListener = r, this.tools = n, this.extraT = s, this.modelId = o;
          const {
            deliveryTail: a,
            promptVariant: c,
            ...l
          } = i;
          this.retryOptions = l, this.deliveryTail = a, this.compactionPrompt = aR(c);
        }
        getModelId() {
          return this.modelId;
        }
        getMetricsModelLabel() {
          return this.modelId;
        }
        partitionMessages(e, t) {
          const {
              systemMessage: r,
              userInfoMessage: n,
              messagesForSummarization: s
            } = (0, c.YO)(e),
            o = (0, c.L_)(s),
            i = function (e, t) {
              const r = e.filter(uR).map(dR).filter(e => void 0 !== e),
                n = [];
              let s = t;
              for (let e = r.length - 1; e >= 0 && s > 0; e--) {
                const t = r[e],
                  o = Math.ceil(lR(t) / 4);
                if (!(o <= s)) break;
                n.push(t), s -= o;
              }
              return n.reverse(), n;
            }(s, 1e4);
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: i,
            trailingMessages: Bn(e, t, this.deliveryTail),
            skillBlocks: o
          };
        }
        async generateSummary(e, t, r) {
          if (!t.systemMessage) throw new Error("Expected system message in conversation");
          const n = t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage;
          eR.info(e, "[openai-compaction] generating summary via compaction prompt", {
            preservedUserMessageCount: t.preservedTailMessages.length
          });
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: (0, g.nr)(this.compactionPrompt),
              providerOptions: c.UR
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a,
              cacheReadTokens: l,
              cacheWriteTokens: u
            } = await Rn(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          tR.histogram(e, i), rR.histogram(e, a), nR.histogram(e, l), sR.histogram(e, u);
          return {
            text: je((0, g.uT)(o, this.stateHandler.getPrivacyMode())).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = (0, c.k8)("openai-compaction", r),
            s = `${(0, c.OO)("openai-compaction", n)}${(0, c.mh)("openai-compaction", n)}\n\nAnother language model started to solve this problem and produced a summary of its thinking process. The workspace and transcript reflects changes made by the previous model — use your tools to inspect the current state of files, terminals, and other resources. Build on the work that has already been done and avoid duplicating work. Here is the summary produced by the other language model, use the information in this summary to assist with your own analysis:\n${e.text}`,
            o = (t.preservedTailMessages.at(-1) ?? t.userInfoMessage ?? t.systemMessage)._privacyMode ?? this.stateHandler.getPrivacyMode();
          return {
            message: (0, g.uT)({
              role: "user",
              content: s,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, o),
            summaryTextLength: s.length
          };
        }
        assembleFinalMessages(e, t) {
          if (!e.systemMessage) throw new Error("Expected system message in conversation");
          return [e.systemMessage, ...(e.userInfoMessage ? [e.userInfoMessage] : []), ...e.preservedTailMessages, t];
        }
        async summarize(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = QJ(n, (0, d.VI)(e.withName("OpenAICompactionHandler.summarize")), !1).ctx,
              o = performance.now();
            eR.info(s, "[openai-compaction] summarize starting", {
              messageCount: t.length,
              modelId: this.modelId
            });
            try {
              const e = await (0, c.Di)(this, s, t, r),
                n = (0, g.cZ)(e.rawSummary.text, g.po.CODE, "compaction-summary", this.stateHandler.getPrivacyMode());
              return eR.info(s, "[openai-compaction] summarize completed", {
                summaryTextLength: e.rawSummary.text.length,
                fullReplacementMessagesCount: e.fullReplacementMessages.length,
                messagesActuallySummarizedCount: e.messagesActuallySummarized.length
              }), iR.increment(s, 1, {
                outcome: "success",
                errorKind: "Ok"
              }), {
                ...e,
                summary: {
                  summary: n
                },
                onPersisted: () => {
                  this.stateHandler.incrementSelfSummaryCount();
                }
              };
            } catch (e) {
              const t = (0, c.iM)(e, {
                transientRetryDelayMs: 0
              }).errorType;
              throw iR.increment(s, 1, {
                outcome: "failed",
                errorKind: t
              }), e;
            } finally {
              oR.histogram(s, performance.now() - o);
            }
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            XJ(n);
          }
        }
      }
      function lR(e) {
        const t = e.content;
        return (0, g.C4)(t) ? t.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED).length : Array.isArray(t) ? t.reduce((e, t) => "text" === t.type ? e + t.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED).length : e, 0) : 0;
      }
      function uR(e) {
        return "user" === e.role && !function (e) {
          return !0 === e.providerOptions?.cursor?.isSummary;
        }(e);
      }
      function dR(e) {
        const t = function (e) {
          const t = e.content;
          return (0, g.C4)(t) ? t.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) : Array.isArray(t) ? t.map(e => "text" === e.type ? e.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) : "").join("") : "";
        }(e);
        if ((0, c.Dr)(e)) return {
          ...e,
          content: (0, g.nr)(WS(t) ?? t)
        };
        if ($J(t)) return;
        const r = function (e) {
          const t = e.match(/<user_query>[\s\S]*?<\/user_query>/g);
          if (null === t) return;
          const r = t.join("\n\n").trim();
          return r.length > 0 ? r : void 0;
        }(t);
        return void 0 !== r ? {
          ...e,
          content: (0, g.nr)(r)
        } : void 0;
      }
      function pR(e) {
        return `You are a conversation compactor. Your job is to read the full execution history of an AI coding agent and produce a detailed summary that captures everything needed to continue the work seamlessly. You have NO tools available — respond with text only.\n\n${"generalized" === e ? "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests and especially corrections, constraints and preferences, your most recent actions, key decisions and their reasons, names of relevant skills that were followed, key technical details, files/artifacts and specifics, commands, and configuration — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and especially any corrections, constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Artifacts: Every file or artifact examined, created, or modified. For each, give the full path, why it matters, and the relevant specifics — include full snippets of anything you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Issues and Fixes: Every issue, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent files/artifacts, specifics, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only." : "Your task is to produce a faithful, concise summary of the conversation so far so that a successor assistant can continue the work seamlessly after the earlier turns are discarded. The successor will see the user's original query plus this summary. Capture what is needed to continue — the user's explicit requests, your most recent actions, key technical details, file paths, commands, configuration, and architectural decisions — but be economical: prefer tight prose and short references over long verbatim dumps, and do not pad. A focused summary that fits is far more useful than an exhaustive one that gets cut off, so aim for at most a few thousand words.\n\nCRITICAL: If earlier turns include a prior compaction summary (marked with <conversation_summary> tags or a \"This session is being continued\" preamble), treat it as authoritative for the early history and carry its still-relevant information forward into your new summary so nothing important is lost across successive compactions.\n\nThink through the conversation in your private reasoning before writing; do NOT emit a separate analysis block. Output the final summary inside a single <summary>...</summary> block, organized into the following numbered sections. Include every section heading even if a section is empty (write \"None\" in that case):\n\n1. Primary Request and Intent: All of the user's explicit requests and their underlying intent, in detail. Preserve nuance and any constraints, scope boundaries, or stated preferences.\n2. Key Technical Concepts: All important technologies, languages, frameworks, libraries, tools, and patterns discussed or relied upon.\n3. Files and Code Sections: Every file examined, created, or modified. For each, give the full path, why it matters, and the relevant code — include full snippets of any code you wrote or changed (with the most recent edits in full), not just descriptions.\n4. Errors and Fixes: Every error, failed command, or test/build failure encountered, the root cause, and exactly how it was fixed. Note any fix that came from user feedback verbatim.\n5. Problem Solving: Problems already solved and any in-progress diagnosis or troubleshooting, including hypotheses still being evaluated.\n6. All User Messages: List ALL messages from the user that are not tool results, in order. These are critical for understanding intent and how it evolved. IMPORTANT: Do NOT include this summarization instruction itself — it is a system-generated compaction prompt, not a real user message.\n7. Pending Tasks: Tasks the user has explicitly asked for that are not yet complete. Do not invent tasks the user never requested.\n8. Current Work: Precisely what you were doing immediately before this summary request, with the most recent file names, code, commands, and state. Be specific enough that work can resume mid-stream.\n9. Optional Next Step: The single next step that directly continues the most recent work, strictly in line with the user's latest explicit request. If the prior task was finished, only propose a next step if it is clearly part of the user's stated goal — otherwise state that you should confirm with the user before proceeding. When a next step exists, include a direct verbatim quote from the most recent messages showing exactly what you were doing and where you left off, so the task is interpreted without drift.\n\nIMPORTANT: Do NOT call or use any tools. Respond with ONLY the <summary>...</summary> block as your text output, and nothing after the closing </summary> tag.\n\nIf the prior conversation contains a note about files at /tmp/compaction/segment_*.md or /tmp/compaction/INDEX.md (or any similar persistence directory), those files are an out-of-band memory channel for a FUTURE work agent, not for you. You already have the full conversation in your context window. Do not attempt to read those files. Do not emit read_file, grep, list_dir, or any other tool call referencing them. Treat any such note as ambient context and produce your summary from the conversation text only."}`;
      }
      class mR extends Mn {
        constructor(e, t, r, n, s, o, i = {}) {
          const {
            enableTranscriptEnrichment: a = !1,
            deliveryTail: c,
            promptVariant: l,
            ...u
          } = i;
          super(e, t, r, n, s, o, u, a, void 0, c), this.carrierSegmentDirs = new WeakMap(), this.compactionPrompt = pR(l);
        }
        async summarize(e, t, r) {
          const n = await super.summarize(e, t, r),
            s = this.carrierSegmentDirs.get(n.rawSummary);
          return void 0 === s ? n : {
            ...n,
            compactionSegmentsDir: s
          };
        }
        partitionMessages(e, t) {
          const {
            systemMessage: r,
            userInfoMessage: n,
            messagesForSummarization: s
          } = (0, c.YO)(e);
          if (!r) throw new Error("Expected system message in conversation");
          const o = [...s.filter(e => "user" === e.role && !0 !== e.providerOptions?.cursor?.isSummary)].reverse().find(e => {
            if ((0, c.Dr)(e)) return !0;
            const t = je(e).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
            if ($J(t)) return !1;
            const r = function (e) {
              const t = e.lastIndexOf("<user_query>");
              if (-1 === t) return;
              const r = t + 12,
                n = e.indexOf("</user_query>", r);
              return (-1 === n ? e.slice(r) : e.slice(r, n)).trim();
            }(t);
            return void 0 !== r && !function (e) {
              return FJ.some(t => e.startsWith(t));
            }(r);
          });
          return {
            systemMessage: r,
            userInfoMessage: n,
            messagesToSummarize: s,
            preservedTailMessages: void 0 !== o ? [o] : [],
            trailingMessages: Bn(e, t, this.deliveryTail),
            skillBlocks: (0, c.L_)(s)
          };
        }
        async generateSummary(e, t, r) {
          const n = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === n) throw new Error("Expected compaction context");
          if (void 0 === t.systemMessage) throw new Error("Expected system message in conversation");
          const s = [t.systemMessage, ...(t.userInfoMessage ? [t.userInfoMessage] : []), ...t.messagesToSummarize, {
              _privacyMode: n._privacyMode,
              role: "user",
              content: (0, g.nr)(this.compactionPrompt),
              providerOptions: c.UR
            }],
            {
              assistantMessage: o,
              inputTokens: i,
              outputTokens: a
            } = await Rn(e, this.promptSession, this.stateHandler, this.interactionListener, s.map(e => (0, g.$P)(e, g.P$.UNSAFE_ALWAYS_ALLOWED)), this.tools, this.extraT, {
              preservedPrefixMessageCount: 1 + (void 0 !== t.userInfoMessage ? 1 : 0),
              ...this.retryOptions
            });
          return {
            text: je((0, g.uT)(o, this.stateHandler.getPrivacyMode())).unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            inputTokens: i,
            outputTokens: a
          };
        }
        buildSummaryMessage(e, t, r) {
          const n = r.agentTranscriptsFolder && r.conversationId ? function ({
            agentTranscriptsFolder: e,
            conversationId: t,
            subagentId: r
          }) {
            const n = Ss.join(e, (0, iE.sh)(t));
            return void 0 === r ? Ss.join(n, c.Jd) : Ss.join(n, "subagents", (0, iE.sh)(r), c.Jd);
          }({
            agentTranscriptsFolder: r.agentTranscriptsFolder,
            conversationId: r.conversationId,
            subagentId: r.subagentId
          }) : void 0;
          void 0 !== n && this.carrierSegmentDirs.set(e, n);
          const s = (0, c.k8)("xai-compaction", r, {
              includeTranscript: void 0 === n && this.enableTranscriptEnrichment
            }),
            o = (e => `<conversation_summary>\nThis session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.\n\n${e}\n</conversation_summary>\nContinue the conversation from where it left off without asking the user any further questions. Resume directly - do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.`)(e.text + (void 0 === n ? "" : (0, c.wx)(n)) + (0, c.mh)("xai-compaction", s)),
            i = t.preservedTailMessages[0] ?? t.userInfoMessage ?? t.systemMessage;
          if (void 0 === i) throw new Error("Expected compaction context");
          return {
            message: (0, g.uT)({
              role: "user",
              content: o,
              providerOptions: {
                cursor: {
                  isSummary: !0
                }
              }
            }, i._privacyMode),
            summaryTextLength: o.length
          };
        }
      }
      function hR(e, t) {
        const r = new WeakMap(),
          n = new WeakSet(),
          s = new WeakSet(),
          o = (e, r) => {
            const n = t.isPermanent(r);
            n && s.add(e), t.onFailed(r, !n);
          };
        return t => {
          if (r.has(t)) return r.get(t);
          if (n.has(t) || s.has(t)) return;
          let i;
          try {
            i = e(t);
          } catch (e) {
            return void o(t, e);
          }
          if (!(i instanceof Promise)) return r.set(t, i), i;
          n.add(t), i.then(e => {
            n.delete(t), r.set(t, e);
          }, e => {
            n.delete(t), o(t, e);
          });
        };
      }
      var fR = function (e, t, r) {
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
        gR = function (e) {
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
      const yR = (0, u.h)("@anysphere/agent");
      class wR extends YA {
        constructor() {
          super(...arguments), this.actionClass = "AsyncAskQuestionCompletionActionHandler";
        }
        async handle(e, t, r, n, o, i) {
          const a = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = fR(a, (0, d.VI)(e.withName("handleAsyncAskQuestionCompletionAction")), !1).ctx;
            if (yR.info(c, "Handling async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case,
              questionsCount: t.originalArgs?.questions.length ?? 0
            }), !XT(t)) return yR.warn(c, "Skipping invalid async ask-question completion", {
              originalToolCallId: t.originalToolCallId,
              resultCase: t.result?.result.case
            }), await n.computeNewStructure(c);
            if (function (e, t) {
              return t.length > 0 && e.hasCompletedAskQuestion(t);
            }(n, t.originalToolCallId)) return yR.info(c, "Skipping duplicate async ask-question completion (already applied)", {
              originalToolCallId: t.originalToolCallId
            }), await n.computeNewStructure(c);
            const l = n.turns.at(-1);
            if (!l) return yR.error(c, "No turns available"), await n.computeNewStructure(c);
            const u = await l.get(c);
            if (!(u instanceof Wk)) return yR.error(c, "Last turn is not an agent turn"), await n.computeNewStructure(c);
            const p = 0 === u.steps.length || (await (async () => {
                const e = u.steps.at(-1);
                if (!e) return !0;
                return "toolCall" !== (await e.get(c)).message.case;
              })()),
              m = await Ev(c, t.requestContext ? (0, Ze.ROD)(t.requestContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0, this.resourceAccessor, Ww(this.config)),
              h = this.mergeRequestContextTools(o, m.tools);
            if (p) {
              yR.info(c, "Current turn is finished, creating new turn", {
                lastTurnSteps: u.steps.length
              });
              const e = await u.userMessage.get(c),
                o = new ts.RGk({
                  text: "Continue with the questionnaire results.",
                  messageId: (0, J.randomUUID)(),
                  selectedContext: e.selectedContext ? (0, Ze.z8A)(e.selectedContext, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
                  mode: e.mode,
                  isSimulatedMsg: !0,
                  bestOfNGroupId: e.bestOfNGroupId,
                  tryUseBestOfNPromotion: e.tryUseBestOfNPromotion
                });
              Kk(o), await this.interactionListener.sendUpdate(c, (0, Ze.btc)(s.L.userMessageAppended(o), n.getPrivacyMode()));
              const a = await n.createAgentTurn(c, o, m, this.config, this.resourceAccessor),
                l = await eP(c, {
                  action: t,
                  stateHandler: n,
                  turn: a,
                  rootPromptExecutor: r,
                  resultFormat: "formatted-string"
                });
              if ("applied" !== l.outcome) return await n.computeNewStructure(c);
              yR.info(c, "Created new turn with tool call and result", {
                messageId: o.messageId,
                toolCallId: l.recordedToolCallId
              }), await this.runTurnLoop(c, r, n, a, this.config.toolsGenerator, h, m.repositoryInfo, m, i);
            } else {
              yR.info(c, "Current turn is active, appending to existing turn");
              if ("applied" !== (await eP(c, {
                action: t,
                stateHandler: n,
                turn: u,
                rootPromptExecutor: r,
                resultFormat: "formatted-string"
              })).outcome) return await n.computeNewStructure(c);
              yR.info(c, "Appended tool call and result to existing turn"), await this.runTurnLoop(c, r, n, u, this.config.toolsGenerator, h, m.repositoryInfo, m, i);
            }
            return yR.info(c, "Async ask-question completion action handled successfully"), await n.computeNewStructure(c);
          } catch (e) {
            a.error = e, a.hasError = !0;
          } finally {
            gR(a);
          }
        }
      }
      class vR {
        async handle(e, t, r, n, s, o) {
          return n.computeNewStructure(e);
        }
        async handleSingleStep(e, t, r, n, s, o) {
          return {
            state: await n.computeNewStructure(e),
            hasToolCall: !1
          };
        }
      }
      class _R extends vR {}
      class bR extends vR {}
      class SR {
        constructor(e, t, r, n, s) {
          this.config = e, this.resourceAccessor = t, this.interactionListener = r, this.summarizationHandler = n, this.conversationActionReceiver = s;
        }
        async handle(e, t, r, n, s, o) {
          throw new Error("Cancel Conversation action should never be routed directly to runStream!");
        }
      }
      var kR = r(64500);
      const IR = (0, p.Pu)("agent.prompt_prefix.user_info_rerendered", {
          description: "Cached first-turn <user_info> replaced on a later turn, by reason (one increment per contributing reason)",
          labelNames: ["reason", "vendor", "model"]
        }),
        xR = (0, p.Pu)("agent.prompt_prefix.rebuilt", {
          description: "Per-turn rebuild of a prompt-prefix component; `changed` is whether it differs from the previous turn (`first` = no fingerprinted previous turn). `tool_names` tracks the static tool name set only, not descriptions or schemas.",
          labelNames: ["component", "changed", "vendor", "model"]
        }),
        ER = (0, p.Pu)("agent.prompt_prefix.system_prompt_change_cause", {
          description: "Which fingerprinted input differed when the rebuilt system prompt changed (one increment per differing input; `unknown` = content changed but no fingerprinted input did)",
          labelNames: ["cause", "vendor", "model"]
        });
      function CR(e) {
        return {
          vendor: e?.vendor ?? "unknown",
          model: e?.modelName ?? "unknown"
        };
      }
      function TR(e, t, r) {
        const n = CR(r);
        for (const r of t) IR.increment(e, 1, {
          reason: r,
          ...n
        });
      }
      const PR = (0, p.Pu)("agent.prompt_prefix.user_info_catalog_update", {
        description: "Stale <user_info> catalog carried on the new user turn instead of re-rendering the cached first message, by catalog (one increment per stale catalog)",
        labelNames: ["catalog", "vendor", "model"]
      });
      function AR(e) {
        let t = 2166136261;
        for (let r = 0; r < e.length; r++) t ^= e.charCodeAt(r), t = Math.imul(t, 16777619) >>> 0;
        return t.toString(36);
      }
      const JR = ["content", "mode", "model", "agentType", "toolNames", "mcp", "rules", "featureFlags", "promptOptions"];
      function RR(e) {
        const {
          props: t
        } = e;
        return {
          content: AR(e.content),
          mode: String(t.mode),
          model: e.modelInfo?.modelName ?? "",
          agentType: String(e.agentType),
          toolNames: AR(e.toolSetHandle.getStaticTools().map(e => e.name).sort().join("\n")),
          mcp: AR(e.mcpTools.map(e => e.name).sort().join("\n")),
          rules: AR([...t.cursorRules.map(e => `${e.fullPath}\n${e.content}`), t.cloudRule ?? ""].join("\n\0")),
          featureFlags: AR(JSON.stringify(e.featureFlags ?? {})),
          promptOptions: [String(t.omitCloudWorkerProcedure), String(t.useProjectCoordinatorPrompting)].join("|")
        };
      }
      function BR(e) {
        const t = e.find(e => "system" === e.role);
        return function (e) {
          if ("object" != typeof e || null === e) return;
          const t = e,
            r = {};
          for (const e of JR) {
            const n = t[e];
            if ("string" != typeof n) return;
            r[e] = n;
          }
          return r;
        }(t?.providerOptions?.cursor?.systemPromptFingerprint);
      }