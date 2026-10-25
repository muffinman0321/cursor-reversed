async function Me(e, t, r, n) {
        const s = e.partitionMessages(r, n);
        !function (e, t, r) {
          const n = t.preservedTailMessages;
          if (0 === n.length) return;
          const s = "user" === n[0].role,
            o = n.findIndex((e, t) => t > 0 && "user" === e.role);
          s && -1 === o || Be.warn(e, "[summarization-pipeline] preservedTailMessages shape invariant violated", {
            summarization: {
              preservedTailLength: n.length,
              preservedTailRoles: n.map(e => e.role),
              headRole: n[0].role,
              headIsUser: s,
              laterUserIndex: o,
              messagesToSummarizeLength: t.messagesToSummarize.length,
              fullSummarization: !0 === r.fullSummarization,
              backgroundSummarizationMode: r.backgroundSummarizationMode,
              triggerReason: r.triggerReason
            }
          });
        }(t, s, n);
        const o = {
            skillBlocks: s.skillBlocks,
            todoContent: n.todoContent,
            currentPlan: n.currentPlan,
            modePrompt: n.modePrompt,
            customModeSkillBlock: n.customModeSkillBlock,
            projectRootPrompt: n.projectRootPrompt,
            automationTriggerContext: n.automationTriggerContext,
            activeSubscriptionsContext: n.activeSubscriptionsContext,
            agentTranscriptsFolder: n.agentTranscriptsFolder,
            conversationId: n.conversationId,
            subagentId: n.subagentId
          },
          i = await e.generateSummary(t, s, n),
          a = e.buildSummaryMessage(i, s, o, n),
          c = s.trailingMessages ?? [],
          l = [...e.assembleFinalMessages(s, a.message), ...c];
        return {
          messagesActuallySummarized: s.messagesToSummarize,
          newSummaryMessage: a.message,
          preservedOriginalTailMessages: [...s.preservedTailMessages, ...c],
          fullReplacementMessages: l,
          rawSummary: i,
          summaryTextLength: a.summaryTextLength
        };
      }
      const qe = /<user_info>[\s\S]*<\/user_info>/;
      const Oe = /^\s*(?:<system_reminder>(?:(?!<\/system_reminder>)[\s\S])*<\/system_reminder>\s*)+$/;
      function De(e) {
        return "string" == typeof e ? e : (0, l.C4)(e) ? e.unwrap(l.P$.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function Ne(e) {
        if ("user" !== e.role) return !1;
        const t = function (e) {
          const t = De(e);
          if (void 0 !== t || !Array.isArray(e)) return t;
          let r = "";
          for (const t of e) {
            if ("text" !== t.type) return;
            const e = De(t.text);
            if (void 0 === e) return;
            r += e;
          }
          return r;
        }(e.content);
        return void 0 !== t && t.trimStart().startsWith("<system_reminder>") && Oe.test(t);
      }
      const Ue = "syntheticUserTurn";
      function Fe(e) {
        return "user" === e.role && (!0 === e.providerOptions?.cursor?.[Ue] || Ne(e));
      }
      const $e = "agentMessageTurn";
      function Le(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.[$e];
      }
      function je(e) {
        const t = e.find(e => "system" === e.role);
        let r,
          n = e.filter(e => "system" !== e.role && !function (e) {
            if ("assistant" !== e.role) return !1;
            const t = (0, l.$P)(e, l.P$.UNSAFE_ALWAYS_ALLOWED).content;
            return ("string" == typeof t || !!Array.isArray(t)) && 0 === t.length;
          }(e));
        return n.length >= 2 && "user" === n[0].role && "user" === n[1].role && function (e) {
          const t = (0, l.$P)(e, l.P$.UNSAFE_ALWAYS_ALLOWED).content,
            r = Array.isArray(t) ? t.filter(e => "text" === e.type).map(e => e.text).join("\n") : t;
          return qe.test(r);
        }(n[0]) && (r = n[0], n = n.slice(1)), {
          systemMessage: t,
          userInfoMessage: r,
          messagesForSummarization: n
        };
      }
      const Ge = /<manually_attached_skills>[\s\S]*?<\/manually_attached_skills>/g;
      function ze(e) {
        const t = (0, l.$P)(e, l.P$.UNSAFE_ALWAYS_ALLOWED);
        if ("user" !== t.role) return [];
        const r = t.content,
          n = "string" == typeof r ? [r] : r.filter(e => "text" === e.type).map(e => e.text),
          s = [];
        for (const e of n) {
          const t = e.match(Ge) ?? [];
          for (const e of t) {
            const t = e.trim();
            t.length > 0 && s.push(t);
          }
        }
        return s;
      }
      function He(e) {
        for (let t = e.length - 1; t >= 0; t--) if ("user" === e[t].role && !0 !== e[t].providerOptions?.cursor?.isSummary) return ze(e[t]);
        return [];
      }
      function We(e) {
        if ("string" == typeof e) return e.length;
        if ("object" == typeof e && null !== e && "length" in e) try {
          const t = e.length;
          return "number" == typeof t ? t : 0;
        } catch {
          return 0;
        }
        return 0;
      }
      function Ke(e) {
        switch (e.type) {
          case "text":
            return We(e.text);
          case "tool-call":
            return We(e.args) + 50;
          case "tool-result":
            return We(e.result) + 50;
          case "unknown":
            return We(e.data);
          default:
            return 0;
        }
      }
      function Ve(e) {
        const t = e.content;
        if ((0, l.C4)(t) || "string" == typeof t) return We(t);
        if (Array.isArray(t)) {
          let e = 0;
          for (const r of t) "text" === r.type && (e += We(r.text));
          return e;
        }
        return 0;
      }
      function Ye(e, t) {
        const r = t?.includeNonTextContent ?? !1,
          n = t?.textContentLengthFn ?? Ve;
        let s = 0;
        for (const t of e) {
          const e = t.content;
          if ((0, l.C4)(e) || "string" == typeof e) s += n(t);else if (Array.isArray(e)) if (r) for (const t of e) s += Ke(t);else s += n(t);
          s += 25;
        }
        return Math.ceil(s / 2.5);
      }
      const Ze = (0, ee.h)("summarization-handler"),
        Qe = 1e5,
        Xe = 9437184,
        et = "\n\nAdditional instruction: Write a shorter summary that focuses on the highest-signal context. Avoid long code snippets and avoid unnecessarily exhaustive detail. Prioritize the most recent user intent, recent implementation work, and unresolved blockers.\nIMPORTANT: When listing user messages, you do not need to repeat each message verbatim. Concisely capture user intent.",
        tt = {
          cursor: {
            inferenceReason: "agent-summarization",
            featureType: "agenticComposerSummary"
          }
        };
      async function rt(e, t, r, n) {
        const s = void 0 !== n ? {
            maxTokens: n
          } : {},
          o = t.getExecutor([{
            role: "system",
            content: At
          }, {
            role: "user",
            content: r,
            providerOptions: tt
          }]).stream(e, void 0, void 0, s),
          i = {
            promptLength: r.length,
            maxOutputTokens: n
          };
        o.extendedUsage.catch(t => {
          Ze.error(e, "[summarization-handler] Error getting extended usage", t, {
            summarization: i
          });
        }), o.usage.catch(t => {
          Ze.error(e, "[summarization-handler] Error getting usage", t, {
            summarization: i
          });
        }), o.providerMetadata.catch(t => {
          Ze.error(e, "[summarization-handler] Error getting provider metadata", t, {
            summarization: i
          });
        }), o.invocationId.catch(t => {
          Ze.error(e, "[summarization-handler] Error getting invocation id", t, {
            summarization: i
          });
        }), o.response.catch(t => {
          Ze.error(e, "[summarization-handler] Error getting response", t, {
            summarization: i
          });
        });
        for await (const e of o.fullStream);
        const a = (await o.response).messages.filter(e => "assistant" === e.role);
        a.length > 1 && Ze.warn(e, "[summarization-handler] Summarization response contained more than one assistant message; using only the last to avoid duplicated summaries", {
          summarization: {
            ...i,
            assistantMessageCount: a.length
          }
        });
        const c = a.at(-1),
          l = void 0 === c ? "" : Array.isArray(c.content) ? c.content.map(e => "text" === e.type ? e.text : "").join("") : c.content;
        let u, d;
        try {
          const e = await o.extendedUsage;
          u = e.inputTokens, d = e.outputTokens;
        } catch {}
        if (0 === l.trim().length) throw new Error("Summarization returned empty text");
        return {
          text: l,
          inputTokens: u,
          outputTokens: d
        };
      }
      function nt(e, t) {
        if (t.length > Qe) {
          return `${e} ${t.slice(0, Qe)}\n[... truncated, ${t.length} total chars]`;
        }
        return `${e} ${t}`;
      }
      function st(e, t) {
        const r = (0, l.$P)(e, l.P$.UNSAFE_ALWAYS_ALLOWED).content;
        return Array.isArray(r) ? r.map(e => {
          if ("text" === e.type) return e.text;
          if ("image" === e.type) return "[Image]";
          if ("file" === e.type) return "[File]";
          if ("reasoning" === e.type) return `[Thinking] ${e.text}`;
          if ("redacted-reasoning" === e.type) return "[Thinking]";
          if ("tool-call" === e.type) {
            const r = JSON.stringify(e.args) ?? "null";
            return t ? nt(`[Tool call] ${e.toolName}`, r) : `[Tool call] ${e.toolName} ${r}`;
          }
          if ("tool-result" === e.type) {
            const r = JSON.stringify(e.result) ?? "null";
            return t ? nt(`[Tool result] ${e.toolName}`, r) : `[Tool result] ${e.toolName} ${r}`;
          }
          return "";
        }).join("\n\n") : r;
      }
      function ot(e, t, r) {
        const n = `\n<summarization_request>${Rt}${r?.requestShorterOutput ? et : ""}</summarization_request>`,
          s = t.map(e => `${e.role}: ${st(e, !0)}`),
          o = s.join("\n\n") + n;
        let i = r?.maxPromptChars ?? G;
        const a = Buffer.byteLength(o, "utf-8");
        let c = !1,
          l = -1;
        if (a > Xe) {
          const t = a / o.length,
            r = Xe / i;
          if (t > .95 * r) {
            const n = Math.floor(Xe / t * .8);
            Ze.info(e, "[summarization-handler] Reducing prompt budget due to byte limit", {
              summarization: {
                byteAdjustment: {
                  anticipatedBytesPerChar: t,
                  currentBytesPerChar: r,
                  oldPromptBudget: i,
                  newPromptBudget: n
                }
              }
            }), l = i, i = n, c = !0;
          }
        }
        o.length > i && Ze.info(e, "[summarization-handler] Would truncate summarization prompt", {
          summarization: {
            promptTruncation: {
              totalMessages: t.length,
              fullPromptLength: o.length,
              lastSerializedMessageLength: s.at(-1)?.length ?? 0,
              didByteAdjust: c,
              promptBudget: i
            }
          }
        });
        if (!(void 0 !== r?.maxPromptChars) || o.length <= i) return {
          prompt: o,
          didTruncate: !1
        };
        const u = V({
          ctx: e,
          serialized: s,
          roles: t.map(e => e.role),
          suffix: n,
          charBudget: i
        });
        if (null === u) throw Ze.warn(e, "[summarization-handler] failed to build summarization prompt", {
          summarization: {
            totalMessages: t.length,
            originalChars: o.length,
            promptBudget: i
          }
        }), new Te("Cannot fit any summarization message within prompt char budget", {
          totalMessages: t.length,
          originalChars: o.length,
          budgetChars: i
        });
        const {
            resultParts: d,
            droppedCount: p,
            truncatedCount: m,
            fullCount: h
          } = u,
          f = p > 0 ? W(p) : "",
          g = d.join("\n\n"),
          y = f + g + n;
        g.length < 500 && Ze.warn(e, "[summarization-handler] Suspiciously short joined result length for summarization", {
          summarization: {
            joinedResultLength: g.length
          }
        });
        const w = Buffer.byteLength(y, "utf-8");
        return w > Xe && Ze.warn(e, "[summarization-handler] Final prompt exceeded byte budget", {
          summarization: {
            adjustmentInfo: {
              promptBudget: i,
              originalPromptBytes: a,
              originalPromptLength: o.length,
              finalPromptLength: y.length,
              finalPromptBytes: w,
              maxPromptBytes: Xe,
              didByteAdjust: c,
              oldPromptBudget: l
            }
          }
        }), Ze.info(e, "[summarization-handler] Summarization prompt exceeded char budget; truncated", {
          summarization: {
            promptTruncation: {
              totalMessages: t.length,
              fullyDroppedMessages: p,
              truncatedMessages: m,
              originalMessagesCount: h,
              originalPromptLength: o.length,
              originalPromptBytes: a,
              originalLastMessageLength: s.at(-1)?.length ?? 0,
              finalPromptBytes: w,
              finalPromptLength: y.length,
              promptBudget: i,
              didByteAdjust: c
            }
          }
        }), {
          prompt: y,
          didTruncate: !0
        };
      }
      function it(e) {
        const t = e.attempt >= 2 ? 3 : 2;
        let r = Math.floor(e.current / t);
        return void 0 !== e.originalPromptLength && (r = Math.min(r, Math.floor(.75 * e.originalPromptLength))), Math.max(5e4, r);
      }
      function at(e) {
        const t = e.match(/^((?:us|eu|global)\.anthropic)\.(.+)$/);
        if (t) return {
          model: t[2],
          provider: t[1]
        };
        const r = e.match(/^accounts\/([^/]+)\/models\/(.+)$/);
        return r ? {
          model: r[2],
          provider: r[1]
        } : {
          model: e,
          provider: "default"
        };
      }
      const ct = (0, j.Pu)("agent.summarization.success", {
          description: "Successful summarizations",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        lt = (0, j.Pu)("agent.summarization.attempts", {
          description: "Total summarization attempts",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        ut = (0, j.Pu)("agent.summarization.failures", {
          description: "Failed summarizations",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        dt = (0, j.Pu)("agent.summarization.try.attempts", {
          description: "Per-try summarization attempts within the retry loop",
          labelNames: ["model", "provider"]
        }),
        pt = (0, j.Pu)("agent.summarization.try.success", {
          description: "Per-try successful summarization attempts",
          labelNames: ["model", "provider"]
        }),
        mt = (0, j.Pu)("agent.summarization.try.failures", {
          description: "Per-try failed summarization attempts",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        ht = (0, j.Pu)("agent.summarization.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind"]
        }),
        ft = (0, j.v5)("agent.summarization.summary_length_chars", {
          description: "Summary length in characters"
        }),
        gt = (0, j.v5)("agent.summarization.summary_blocking_duration_ms", {
          description: "Blocking duration of summarization"
        }),
        yt = (0, j.v5)("agent.summarization.input_tokens", {
          description: "Input tokens consumed during summarization",
          labelNames: ["model", "provider"]
        }),
        wt = (0, j.v5)("agent.summarization.output_tokens", {
          description: "Output tokens generated during summarization",
          labelNames: ["model", "provider"]
        }),
        vt = (0, j.v5)("agent.summarization.compression_percent", {
          description: "Percentage of tokens removed by summarization: (input - output) / input * 100",
          labelNames: ["model", "provider"]
        }),
        _t = (0, j.v5)("agent.summarization.original_length_chars", {
          description: "Total character length of all messages before summarization",
          labelNames: ["model", "provider"]
        }),
        bt = (0, j.v5)("agent.summarization.persisted_length_chars", {
          description: "Total character length of all messages persisted after summarization (system + userInfo + summary + preserved tail)",
          labelNames: ["model", "provider"]
        }),
        St = (0, j.v5)("agent.summarization.total_compression_percent", {
          description: "End-to-end compression percentage including preserved tail messages: (1 - persisted/original) * 100",
          labelNames: ["model", "provider"]
        }),
        kt = (0, j.Pu)("agent.summarization.deterministic_fallback.used", {
          description: "WaitForCompletion summarizations that fell back to deterministic compaction after LLM retries exhausted",
          labelNames: ["errorKind", "triggerReason", "model", "provider"]
        }),
        It = (0, j.Pu)("agent.summarization.fallback_attempts", {
          description: "Summarization attempts where all summarization models are blocked and the main model is used as fallback"
        }),
        xt = (0, j.Pu)("agent.summarization.fallback_failures", {
          description: "Failed summarizations where all summarization models are blocked and the main model is used as fallback",
          labelNames: ["errorKind", "invocation", "triggerReason"]
        }),
        Et = (0, j.v5)("agent.summarization.time_between_last_two_messages_ms", {
          description: "Time between last two messages in conversation"
        }),
        Ct = Q.join(Z.homedir(), "debug-summarization-strategy.txt");
      function Tt(e) {
        const t = e.content;
        return !!Array.isArray(t) && t.some(e => "tool-call" === e.type);
      }
      function Pt(e, t) {
        if ("true" !== process.env.IS_EVALS_SERVICE) return;
        if (0 === e.length) return;
        const r = e[e.length - 1],
          s = "user" === r.role,
          o = function (e) {
            if ("tool" !== e.role) return !1;
            const t = e.content;
            return !!Array.isArray(t) && t.some(e => "tool-result" === e.type);
          }(r),
          i = e.filter(Tt).length;
        if ("next-human" === t) return s ? n.WaitForCompletion : void 0;
        if ("in-flight" === t) return n.WaitForCompletionIfStarted;
        if ("1" === process.env.CURSOR_DEBUG_SUMMARIZATION) try {
          const t = Y.readFileSync(Ct, "utf8").trim();
          if (t.startsWith("every-human")) {
            const r = e.filter(e => "user" === e.role).length,
              o = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(o) && o > 0 && s && r % o == 0 ? n.WaitForCompletion : void 0;
          }
          if ("next-human" === t) return s && Y.rmSync(Ct), s ? n.WaitForCompletion : void 0;
          if ("next-tool" === t) return o && Y.rmSync(Ct), o ? n.WaitForCompletion : void 0;
          if (t.startsWith("every-tool")) {
            const e = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(e) && e > 0 && o && i % e == 0 ? n.WaitForCompletion : void 0;
          }
        } catch (e) {}
      }
      const At = "You are an intelligent assistant, tasked with summarizing the following conversation. You MUST follow the instructions given in the <summarization_request> tags and summarize the conversation. This summary will be provided to another AI assistant to continue the task at hand, so you should align the summary with the task in the conversation.",
        Jt = "[Previous conversation summary]:",
        Rt = "What you see above is the conversation so far, rendered as a transcript. Previous user messages, previous assistant messages, and tool calls are shown in tags, while the original system prompt has been removed. The content in the tags has been rendered exactly as it was in the original conversation.\n\nYour task is to create a detailed summary of the conversation so far, paying close attention to the user's explicit requests and your previous actions. This summary will be provided to another AI assistant to continue the task at hand, so you should align the summary with the task in the conversation above. So you should NEVER refer to summarization in your summary, just an output that could be used to continue the task.\n\nThis summary should be thorough in capturing technical details, code patterns, and architectural decisions\nthat would be essential for continuing development work without losing context.\n\n1. Chronologically analyze each message and section of the conversation. For each section thoroughly identify:\n   - The user's explicit requests and intents\n   - Your approach to addressing the user's requests\n   - Key decisions, technical concepts and code patterns\n   - Specific details like:\n   - file names\n   - full code snippets\n   - function signatures\n   - file edits\n- Errors that you ran into and how you fixed them\n- Pay special attention to specific user feedback that you received, especially if the user told you to do\nsomething differently.\n2. Double-check for technical accuracy and completeness, addressing each required element thoroughly.\n\nYour summary should include the following sections:\n\n1. Primary Request and Intent: Capture all of the user's explicit requests and intents in detail\n2. Key Technical Concepts: List all important technical concepts, technologies, and frameworks discussed.\n3. Files and Code Sections: Enumerate specific files and code sections examined, modified, or created. Pay special attention to the most recent messages and include full code snippets where applicable and include a summary of why this file read or edit is important.\n4. Errors and fixes: List all errors that you ran into, and how you fixed them. Pay special attention to specific user feedback that you received, especially if the user told you to do something differently.\n5. Problem Solving: Document problems solved and any ongoing troubleshooting efforts.\n6. All user messages: List ALL user messages that are not tool results or subagent prompts/results. These are critical for understanding the users' feedback and changing intent.\n7. Pending Tasks: Outline any pending tasks that you have explicitly been asked to work on.\n8. Current Work: Describe in detail precisely what was being worked on immediately before this summary request, paying special attention to the most recent messages from both user and assistant. Include file names and code snippets where applicable.\n9. Optional Next Step: List the next step that you will take that is related to the most recent work you were doing. IMPORTANT: ensure that this step is DIRECTLY in line with the user's explicit requests, and the task you were working on immediately before this summary request. If your last task was concluded, then only list next steps if they are explicitly in line with the users request. Do not start on tangential requests or really old requests that were already completed.\n10. Active Subscriptions and Waiting On: List every event subscription created in the conversation that has not been unsubscribed or reported closed (subscribe_* tool results, list_subscriptions output), with its subscription id, type, and target (PR URL or number, repo and branch, channel, issue, timer) verbatim, plus what you are waiting for from each (a CI result, a review, a reply). Subscribed events arrive as notifications when the turn ends, so also note anything else the conversation is waiting on externally. Write \"None\" if there are no active subscriptions; never invent ids.\n\nIf there is a next step, include direct quotes from the most recent conversation\nshowing exactly what task you were working on and where you left off. This should be verbatim to ensure\nthere's no drift in task interpretation.\n\nHere's an example of how your output should be structured:\n\n<example>\nSummary:\n1. Primary Request and Intent:\n   [Detailed description]\n\n2. Key Technical Concepts:\n   - [Concept 1]\n   - [Concept 2]\n   - [...]\n\n3. Files and Code Sections:\n   - [File Name 1]\n      - [Summary of why this file is important]\n      - [Summary of the changes made to this file, if any]\n      - [Important Code Snippet]\n   - [File Name 2]\n      - [Important Code Snippet]\n   - [...]\n\n4. Errors and fixes:\n   - [Detailed description of error 1]:\n      - [How you fixed the error]\n      - [User feedback on the error if any]\n   - [...]\n\n5. Problem Solving:\n   [Description of solved problems and ongoing troubleshooting]\n\n6. All user messages:\n   - [Detailed non tool use, non subagent user message]\n   - [...]\n\n7. Pending Tasks:\n   - [Task 1]\n   - [Task 2]\n   - [...]\n\n8. Current Work:\n   [Precise description of current work]\n\n9. Optional Next Step:\n   [Optional Next step to take]\n\n10. Active Subscriptions and Waiting On:\n   - [subscription id] ([type], [target]): [what you are waiting for]\n   - [...]\n</example>\n\nPlease provide your summary based on the conversation so far, following this structure and ensuring precision and thoroughness in your response.";