function Qc(e, t) {
        const r = t?.conversationId,
          n = !0 === t?.useXml,
          s = function (e, t) {
            if (t) {
              const r = (0, Yc.sk)({
                conversationId: t,
                ext: "jsonl",
                kind: "primary"
              });
              return `\n\n### Transcript location:\n  This is the full JSONL transcript of your past conversation with the user (pre- and post-summary): ${(0, kr.join)(e, function (e) {
                const t = `${Yc.O2}/`;
                return e.startsWith(t) ? e.slice(t.length) : e;
              }(r))}\n\n  If anything about the task or current state is unclear (missing context, ambiguous requirements, uncertain decisions, exact wording, IDs/paths, errors/logs), you should consult this transcript.\n\n  How to use it:\n  - Search first for relevant keywords (task name, filenames, IDs, errors, tool names).\n  - Then read a small window around the matching lines to reconstruct intent and state.\n  - Avoid reading linearly end-to-end; the file can be very large and some single lines can be huge.\n  - Files contain one structured json event per line including user/assistant messages. Currently tool calls and results are excluded.\n  `;
            }
            return `\n\n### Transcript location:\n  - This folder contains full transcripts of past conversations with the user (pre- and post-summary): ${e}\n  - Each conversation is stored as a <convoId>/<convoId>.jsonl.`;
          }(e, r);
        if (!n) return s;
        return `\n\n<transcript_location>\n${s.replace("\n\n### Transcript location:\n", "").replace(/^ {2}/gm, "").trimEnd()}\n</transcript_location>`;
      }
      const Xc = {
          external: {
            leading: [],
            trailing: ["plan", "transcript", "mode-prompt", "custom-mode", "project-root", "automation-trigger", "todos", "active-subscriptions", "skills"]
          },
          "self-summary": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "openai-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          },
          "anthropic-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "xai-compaction": {
            leading: [],
            trailing: ["plan", "mode-prompt", "custom-mode", "project-root", "todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          }
        },
        Zc = "\n\n";
      function el(e) {
        return `<todo_update>\n${e}\n</todo_update>`;
      }
      function tl(e) {
        const t = e.content.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED);
        return t && t.trim().length > 0 ? t : void 0;
      }
      function rl(e, t, r) {
        const n = Qc(e, {
          conversationId: t,
          useXml: r
        });
        return n.startsWith(Zc) ? n.slice(2) : n;
      }
      const nl = {
        "mode-prompt": {
          render: e => e.modePrompt
        },
        "custom-mode": {
          render: e => e.customModeSkillBlock
        },
        "project-root": {
          render: e => e.projectRootPrompt
        },
        plan: {
          render: e => {
            if (!e.currentPlan) return;
            const t = tl(e.currentPlan);
            if (void 0 === t) return;
            return `10. Current plan mode progress:\n   The below plan was previously created in this session. If you are still in plan mode, continue to iterate on the plan with the user given the rest of your context on the current conversation. Otherwise, if there are remaining relevant todos, you should continue to implement them according to the plan.\n\n<file_contents path="${function (e) {
              const t = e.name || "plan",
                r = t.endsWith(".plan.md") ? t : `${t}.plan.md`;
              return e.composerId ? `cursor-plan://${e.composerId}/${r}` : `cursor-plan:///${r}`;
            }(e.currentPlan)}" isFullFile="true">\n${t}\n</file_contents>`;
          },
          overrides: {
            "xai-compaction": e => {
              if (!e.currentPlan) return;
              const t = tl(e.currentPlan);
              return void 0 === t ? void 0 : `<current_plan>\n${t}\n</current_plan>`;
            }
          }
        },
        transcript: {
          render: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? rl(e.agentTranscriptsFolder, e.conversationId, !0) : void 0,
          overrides: {
            external: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? rl(e.agentTranscriptsFolder, e.conversationId, !1) : void 0
          }
        },
        "automation-trigger": {
          render: e => e.automationTriggerContext ? `NOTE: This is an automation run. The original trigger info that started this session:\n${e.automationTriggerContext}` : void 0,
          overrides: {
            external: e => e.automationTriggerContext ? `12. Automation trigger info (this is the original trigger that started this agent):\n\n${e.automationTriggerContext}` : void 0,
            "xai-compaction": e => e.automationTriggerContext
          }
        },
        todos: {
          render: e => e.todoContent ? `NOTE: There was an active todo list in the conversation. Here is the latest update before summarization:\n${el(e.todoContent)}` : void 0,
          overrides: {
            "xai-compaction": e => e.todoContent ? el(e.todoContent) : void 0
          }
        },
        "active-subscriptions": {
          render: e => e.activeSubscriptionsContext
        },
        skills: {
          render: e => e.skillBlocks.length > 0 ? e.skillBlocks.join(Zc) : void 0
        }
      };
      function sl(e, t, r = {}) {
        const n = new Map();
        for (const s of function (e) {
          const {
            leading: t,
            trailing: r
          } = Xc[e];
          return [...new Set([...t, ...r])];
        }(e)) {
          const o = nl[s],
            i = (o.overrides?.[e] ?? o.render)(t, r);
          void 0 !== i && i.length > 0 && n.set(s, i);
        }
        return n;
      }
      function ol(e, t) {
        const r = new Set(),
          n = [];
        for (const s of t) {
          if (r.has(s)) continue;
          r.add(s);
          const t = e.get(s);
          void 0 !== t && n.push(t);
        }
        return n;
      }
      function il(e, t) {
        return ol(t, Xc[e].trailing).map(e => `${Zc}${e}`).join("");
      }
      function al(e, t) {
        return ol(t, Xc[e].leading).map(e => `${e}${Zc}`).join("");
      }
      class cl extends Error {
        constructor() {
          super("No assistant response received"), this.name = "NoSummaryResponseError", Object.setPrototypeOf(this, cl.prototype);
        }
      }
      class ll extends Error {
        constructor(e) {
          super(`Context summarization on ${e.summarizerModelId} failed (${e.errorKind}); the previous context was kept`, void 0 === e.cause ? void 0 : {
            cause: e.cause
          }), this.name = "SummaryPlaceholderRejectedError", Object.setPrototypeOf(this, new.target.prototype), this.errorKind = e.errorKind, this.summarizerModelId = e.summarizerModelId;
        }
      }
      const ul = 3,
        dl = 5,
        pl = 8,
        ml = 10,
        hl = 14,
        fl = 16;
      function* gl(e) {
        let t = e;
        const r = new Set();
        for (; null != t && !r.has(t) && (r.add(t), yield t, t instanceof Error);) t = t.cause;
      }
      function yl(e, t) {
        for (const r of gl(e)) if (r instanceof Error && r.name === t) return !0;
        return !1;
      }
      function wl(e, t) {
        const r = t.toLowerCase();
        for (const t of gl(e)) if (t instanceof Error && t.message.toLowerCase().includes(r)) return !0;
        return !1;
      }
      function vl(e, t) {
        for (const r of gl(e)) if ("object" == typeof r && null !== r && "code" in r && r.code === t) return !0;
        return !1;
      }
      const _l = ["request contained too many images or documents", "too many images or documents error", "too many images and documents", "too much media"];
      function bl(e) {
        return _l.some(t => wl(e, t));
      }
      class Sl extends Error {
        constructor(e, t) {
          super(e), this.name = "CannotTruncatePromptError", Object.setPrototypeOf(this, new.target.prototype), this.totalMessages = t.totalMessages, this.originalChars = t.originalChars, this.budgetChars = t.budgetChars;
        }
      }
      function kl(e, t) {
        if (!1 === t.enableRetryRateLimited && function (e) {
          const t = new Set(),
            r = [e];
          for (; r.length > 0;) {
            const e = r.shift();
            if (null === e || "object" != typeof e || t.has(e)) continue;
            t.add(e);
            const n = e;
            if (429 === n.statusCode) return !0;
            r.push(n.cause, n.lastError);
          }
          return !1;
        }(e)) return {
          errorType: "RateLimited",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        };
        if (e instanceof ic || yl(e, "OutputTokensLimitExceededError")) {
          const e = t.enableRetryOutputTokenLimit ?? !0;
          return {
            errorType: "OutputTokensLimitExceededError",
            shouldRetry: e,
            retryDelayMs: e ? t.transientRetryDelayMs : 0,
            requestShorterOutput: e,
            reduceInputs: e && (t.enableReduceInputsRetry ?? !1)
          };
        }
        if (e instanceof ac || yl(e, "InputTokenLimitError")) {
          const e = t.enableReduceInputsRetry ?? !1;
          return {
            errorType: "InputTokenLimitError",
            shouldRetry: e,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: e
          };
        }
        if (vl(e, pl) || yl(e, "ResourceExhausted")) {
          if (function (e) {
            return wl(e, "request contains text fields that are too large");
          }(e)) {
            const e = t.enableReduceInputsRetry ?? !1;
            return {
              errorType: "InputTooLargeError",
              shouldRetry: e,
              retryDelayMs: 0,
              requestShorterOutput: !1,
              reduceInputs: e
            };
          }
          return function (e) {
            return wl(e, "not valid json") || wl(e, "invalid json");
          }(e) ? {
            errorType: "InvalidJson",
            shouldRetry: !1,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: !1
          } : function (e) {
            return wl(e, "invalid argument");
          }(e) ? {
            errorType: "InvalidArgument",
            shouldRetry: !1,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: !1
          } : {
            errorType: "ResourceExhausted",
            shouldRetry: !0,
            retryDelayMs: t.transientRetryDelayMs,
            requestShorterOutput: !1,
            reduceInputs: !1
          };
        }
        return vl(e, hl) || yl(e, "Unavailable") ? {
          errorType: "Unavailable",
          shouldRetry: !0,
          retryDelayMs: t.transientRetryDelayMs,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : vl(e, ml) || yl(e, "UserAbortedError") || yl(e, "AbortError") ? {
          errorType: "AbortError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : yl(e, "InteractionListenerStreamClosedError") ? {
          errorType: "InteractionListenerStreamClosedError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : vl(e, fl) || yl(e, "Unauthenticated") ? {
          errorType: "Unauthenticated",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : vl(e, ul) || yl(e, "InvalidArgument") ? function (e) {
          return wl(e, "User API Key Rate limit exceeded");
        }(e) ? {
          errorType: "InvalidArgument",
          shouldRetry: !0,
          retryDelayMs: t.transientRetryDelayMs,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : {
          errorType: "InvalidArgument",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : vl(e, dl) || yl(e, "NotFound") || yl(e, "StringNotFoundError") ? {
          errorType: "NotFound",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof cl || yl(e, "NoSummaryResponseError") ? {
          errorType: "NoSummaryResponseError",
          shouldRetry: t.enableRetryNoSummaryResponse ?? !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof Sl || yl(e, "CannotTruncatePromptError") ? {
          errorType: "CannotTruncatePromptError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof Error ? {
          errorType: e.name || "UncategorizedError",
          shouldRetry: t.enableRetryUncategorizedErrors ?? !0,
          retryDelayMs: t.enableRetryUncategorizedErrors ?? 1 ? t.transientRetryDelayMs : 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : {
          errorType: "UnknownError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        };
      }
      const xl = /^(data:|https?:|blob:)/i;
      function El(e) {
        if ("string" != typeof e.image) return {
          type: "image",
          image: e.image,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
        return {
          type: "image",
          image: xl.test(e.image) ? e.image : `data:${function (e) {
            const t = e?.trim();
            return void 0 !== t && "" !== t ? t : "image/png";
          }(e.mimeType)};base64,${e.image}`,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
      }
      function Il(e) {
        for (let t = e.length - 1; t >= 0; t--) {
          const r = e[t];
          if ("tool" !== r.role) {
            if ("user" === r.role && Array.isArray(r.content)) for (let e = r.content.length - 1; e >= 0; e--) {
              const t = r.content[e];
              if ("image" === t.type) return {
                image: t.image,
                ...(void 0 !== t.mimeType ? {
                  mimeType: t.mimeType
                } : {})
              };
            }
          } else for (let e = r.content.length - 1; e >= 0; e--) {
            const t = r.content[e].experimental_content;
            if (void 0 !== t) for (let e = t.length - 1; e >= 0; e--) {
              const r = t[e];
              if ("image" === r.type && "string" == typeof r.data) return {
                image: r.data,
                ...("string" == typeof r.mimeType ? {
                  mimeType: r.mimeType
                } : {})
              };
            }
          }
        }
        return null;
      }
      const Tl = (0, pe.h)("summarization-pipeline");
      async function Cl(e, t, r, n) {
        const s = e.partitionMessages(r, n);
        !function (e, t, r) {
          const n = t.preservedTailMessages;
          if (0 === n.length) return;
          const s = "user" === n[0].role,
            o = n.findIndex((e, t) => t > 0 && "user" === e.role);
          s && -1 === o || Tl.warn(e, "[summarization-pipeline] preservedTailMessages shape invariant violated", {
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
      const Pl = /<user_info>[\s\S]*<\/user_info>/;
      const Al = /^\s*(?:<system_reminder>(?:(?!<\/system_reminder>)[\s\S])*<\/system_reminder>\s*)+$/;
      function Rl(e) {
        return "string" == typeof e ? e : _t(e) ? e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function Ml(e) {
        if ("user" !== e.role) return !1;
        const t = function (e) {
          const t = Rl(e);
          if (void 0 !== t || !Array.isArray(e)) return t;
          let r = "";
          for (const t of e) {
            if ("text" !== t.type) return;
            const e = Rl(t.text);
            if (void 0 === e) return;
            r += e;
          }
          return r;
        }(e.content);
        return void 0 !== t && t.trimStart().startsWith("<system_reminder>") && Al.test(t);
      }
      const Jl = "syntheticUserTurn";
      function Ol(e) {
        return "user" === e.role && (!0 === e.providerOptions?.cursor?.[Jl] || Ml(e));
      }
      const Bl = "agentMessageTurn";
      function Dl(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.[Bl];
      }
      function ql(e) {
        const t = e.find(e => "system" === e.role);
        let r,
          n = e.filter(e => "system" !== e.role && !function (e) {
            if ("assistant" !== e.role) return !1;
            const t = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED).content;
            return ("string" == typeof t || !!Array.isArray(t)) && 0 === t.length;
          }(e));
        return n.length >= 2 && "user" === n[0].role && "user" === n[1].role && function (e) {
          const t = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED).content,
            r = Array.isArray(t) ? t.filter(e => "text" === e.type).map(e => e.text).join("\n") : t;
          return Pl.test(r);
        }(n[0]) && (r = n[0], n = n.slice(1)), {
          systemMessage: t,
          userInfoMessage: r,
          messagesForSummarization: n
        };
      }
      const Nl = /<manually_attached_skills>[\s\S]*?<\/manually_attached_skills>/g;
      function Fl(e) {
        const t = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED);
        if ("user" !== t.role) return [];
        const r = t.content,
          n = "string" == typeof r ? [r] : r.filter(e => "text" === e.type).map(e => e.text),
          s = [];
        for (const e of n) {
          const t = e.match(Nl) ?? [];
          for (const e of t) {
            const t = e.trim();
            t.length > 0 && s.push(t);
          }
        }
        return s;
      }
      function Ul(e) {
        for (let t = e.length - 1; t >= 0; t--) if ("user" === e[t].role && !0 !== e[t].providerOptions?.cursor?.isSummary) return Fl(e[t]);
        return [];
      }
      function Ll(e) {
        if ("string" == typeof e) return e.length;
        if ("object" == typeof e && null !== e && "length" in e) try {
          const t = e.length;
          return "number" == typeof t ? t : 0;
        } catch {
          return 0;
        }
        return 0;
      }
      function $l(e) {
        switch (e.type) {
          case "text":
            return Ll(e.text);
          case "tool-call":
            return Ll(e.args) + 50;
          case "tool-result":
            return Ll(e.result) + 50;
          case "unknown":
            return Ll(e.data);
          default:
            return 0;
        }
      }
      function jl(e) {
        const t = e.content;
        if (_t(t) || "string" == typeof t) return Ll(t);
        if (Array.isArray(t)) {
          let e = 0;
          for (const r of t) "text" === r.type && (e += Ll(r.text));
          return e;
        }
        return 0;
      }
      function Gl(e, t) {
        const r = t?.includeNonTextContent ?? !1,
          n = t?.textContentLengthFn ?? jl;
        let s = 0;
        for (const t of e) {
          const e = t.content;
          if (_t(e) || "string" == typeof e) s += n(t);else if (Array.isArray(e)) if (r) for (const t of e) s += $l(t);else s += n(t);
          s += 25;
        }
        return Math.ceil(s / 2.5);
      }
      const zl = (0, pe.h)("summarization-handler"),
        Wl = 1e5,
        Hl = 9437184,
        Kl = "\n\nAdditional instruction: Write a shorter summary that focuses on the highest-signal context. Avoid long code snippets and avoid unnecessarily exhaustive detail. Prioritize the most recent user intent, recent implementation work, and unresolved blockers.\nIMPORTANT: When listing user messages, you do not need to repeat each message verbatim. Concisely capture user intent.",
        Vl = {
          cursor: {
            inferenceReason: "agent-summarization",
            featureType: "agenticComposerSummary"
          }
        };
      async function Yl(e, t, r, n) {
        const s = void 0 !== n ? {
            maxTokens: n
          } : {},
          o = t.getExecutor([{
            role: "system",
            content: xu
          }, {
            role: "user",
            content: r,
            providerOptions: Vl
          }]).stream(e, void 0, void 0, s),
          i = {
            promptLength: r.length,
            maxOutputTokens: n
          };
        o.extendedUsage.catch(t => {
          zl.error(e, "[summarization-handler] Error getting extended usage", t, {
            summarization: i
          });
        }), o.usage.catch(t => {
          zl.error(e, "[summarization-handler] Error getting usage", t, {
            summarization: i
          });
        }), o.providerMetadata.catch(t => {
          zl.error(e, "[summarization-handler] Error getting provider metadata", t, {
            summarization: i
          });
        }), o.invocationId.catch(t => {
          zl.error(e, "[summarization-handler] Error getting invocation id", t, {
            summarization: i
          });
        }), o.response.catch(t => {
          zl.error(e, "[summarization-handler] Error getting response", t, {
            summarization: i
          });
        });
        for await (const e of o.fullStream);
        const a = (await o.response).messages.filter(e => "assistant" === e.role);
        a.length > 1 && zl.warn(e, "[summarization-handler] Summarization response contained more than one assistant message; using only the last to avoid duplicated summaries", {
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
      function Ql(e, t) {
        if (t.length > Wl) {
          return `${e} ${t.slice(0, Wl)}\n[... truncated, ${t.length} total chars]`;
        }
        return `${e} ${t}`;
      }
      function Xl(e, t) {
        const r = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED).content;
        return Array.isArray(r) ? r.map(e => {
          if ("text" === e.type) return e.text;
          if ("image" === e.type) return "[Image]";
          if ("file" === e.type) return "[File]";
          if ("reasoning" === e.type) return `[Thinking] ${e.text}`;
          if ("redacted-reasoning" === e.type) return "[Thinking]";
          if ("tool-call" === e.type) {
            const r = JSON.stringify(e.args) ?? "null";
            return t ? Ql(`[Tool call] ${e.toolName}`, r) : `[Tool call] ${e.toolName} ${r}`;
          }
          if ("tool-result" === e.type) {
            const r = JSON.stringify(e.result) ?? "null";
            return t ? Ql(`[Tool result] ${e.toolName}`, r) : `[Tool result] ${e.toolName} ${r}`;
          }
          return "";
        }).join("\n\n") : r;
      }
      function Zl(e, t, r) {
        const n = `\n<summarization_request>${Iu}${r?.requestShorterOutput ? Kl : ""}</summarization_request>`,
          s = t.map(e => `${e.role}: ${Xl(e, !0)}`),
          o = s.join("\n\n") + n;
        let i = r?.maxPromptChars ?? hr;
        const a = Buffer.byteLength(o, "utf-8");
        let c = !1,
          l = -1;
        if (a > Hl) {
          const t = a / o.length,
            r = Hl / i;
          if (t > .95 * r) {
            const n = Math.floor(Hl / t * .8);
            zl.info(e, "[summarization-handler] Reducing prompt budget due to byte limit", {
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
        o.length > i && zl.info(e, "[summarization-handler] Would truncate summarization prompt", {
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
        const u = vr({
          ctx: e,
          serialized: s,
          roles: t.map(e => e.role),
          suffix: n,
          charBudget: i
        });
        if (null === u) throw zl.warn(e, "[summarization-handler] failed to build summarization prompt", {
          summarization: {
            totalMessages: t.length,
            originalChars: o.length,
            promptBudget: i
          }
        }), new Sl("Cannot fit any summarization message within prompt char budget", {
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
          f = p > 0 ? yr(p) : "",
          g = d.join("\n\n"),
          y = f + g + n;
        g.length < 500 && zl.warn(e, "[summarization-handler] Suspiciously short joined result length for summarization", {
          summarization: {
            joinedResultLength: g.length
          }
        });
        const w = Buffer.byteLength(y, "utf-8");
        return w > Hl && zl.warn(e, "[summarization-handler] Final prompt exceeded byte budget", {
          summarization: {
            adjustmentInfo: {
              promptBudget: i,
              originalPromptBytes: a,
              originalPromptLength: o.length,
              finalPromptLength: y.length,
              finalPromptBytes: w,
              maxPromptBytes: Hl,
              didByteAdjust: c,
              oldPromptBudget: l
            }
          }
        }), zl.info(e, "[summarization-handler] Summarization prompt exceeded char budget; truncated", {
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
      function eu(e) {
        const t = e.attempt >= 2 ? 3 : 2;
        let r = Math.floor(e.current / t);
        return void 0 !== e.originalPromptLength && (r = Math.min(r, Math.floor(.75 * e.originalPromptLength))), Math.max(5e4, r);
      }
      function tu(e) {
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
      const ru = (0, te.Pu)("agent.summarization.success", {
          description: "Successful summarizations",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        nu = (0, te.Pu)("agent.summarization.attempts", {
          description: "Total summarization attempts",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        su = (0, te.Pu)("agent.summarization.failures", {
          description: "Failed summarizations",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        ou = (0, te.Pu)("agent.summarization.try.attempts", {
          description: "Per-try summarization attempts within the retry loop",
          labelNames: ["model", "provider"]
        }),
        iu = (0, te.Pu)("agent.summarization.try.success", {
          description: "Per-try successful summarization attempts",
          labelNames: ["model", "provider"]
        }),
        au = (0, te.Pu)("agent.summarization.try.failures", {
          description: "Per-try failed summarization attempts",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        cu = (0, te.Pu)("agent.summarization.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind"]
        }),
        lu = (0, te.v5)("agent.summarization.summary_length_chars", {
          description: "Summary length in characters"
        }),
        uu = (0, te.v5)("agent.summarization.summary_blocking_duration_ms", {
          description: "Blocking duration of summarization"
        }),
        du = (0, te.v5)("agent.summarization.input_tokens", {
          description: "Input tokens consumed during summarization",
          labelNames: ["model", "provider"]
        }),
        pu = (0, te.v5)("agent.summarization.output_tokens", {
          description: "Output tokens generated during summarization",
          labelNames: ["model", "provider"]
        }),
        mu = (0, te.v5)("agent.summarization.compression_percent", {
          description: "Percentage of tokens removed by summarization: (input - output) / input * 100",
          labelNames: ["model", "provider"]
        }),
        hu = (0, te.v5)("agent.summarization.original_length_chars", {
          description: "Total character length of all messages before summarization",
          labelNames: ["model", "provider"]
        }),
        fu = (0, te.v5)("agent.summarization.persisted_length_chars", {
          description: "Total character length of all messages persisted after summarization (system + userInfo + summary + preserved tail)",
          labelNames: ["model", "provider"]
        }),
        gu = (0, te.v5)("agent.summarization.total_compression_percent", {
          description: "End-to-end compression percentage including preserved tail messages: (1 - persisted/original) * 100",
          labelNames: ["model", "provider"]
        }),
        yu = (0, te.Pu)("agent.summarization.deterministic_fallback.used", {
          description: "WaitForCompletion summarizations that fell back to deterministic compaction after LLM retries exhausted",
          labelNames: ["errorKind", "triggerReason", "model", "provider"]
        }),
        wu = (0, te.Pu)("agent.summarization.fallback_attempts", {
          description: "Summarization attempts where all summarization models are blocked and the main model is used as fallback"
        }),
        vu = (0, te.Pu)("agent.summarization.fallback_failures", {
          description: "Failed summarizations where all summarization models are blocked and the main model is used as fallback",
          labelNames: ["errorKind", "invocation", "triggerReason"]
        }),
        _u = (0, te.v5)("agent.summarization.time_between_last_two_messages_ms", {
          description: "Time between last two messages in conversation"
        }),
        bu = kr.join(Sr.homedir(), "debug-summarization-strategy.txt");
      function Su(e) {
        const t = e.content;
        return !!Array.isArray(t) && t.some(e => "tool-call" === e.type);
      }
      function ku(e, t) {
        if ("true" !== process.env.IS_EVALS_SERVICE) return;
        if (0 === e.length) return;
        const r = e[e.length - 1],
          n = "user" === r.role,
          s = function (e) {
            if ("tool" !== e.role) return !1;
            const t = e.content;
            return !!Array.isArray(t) && t.some(e => "tool-result" === e.type);
          }(r),
          o = e.filter(Su).length;
        if ("next-human" === t) return n ? Fe.WaitForCompletion : void 0;
        if ("in-flight" === t) return Fe.WaitForCompletionIfStarted;
        if ("1" === process.env.CURSOR_DEBUG_SUMMARIZATION) try {
          const t = br.readFileSync(bu, "utf8").trim();
          if (t.startsWith("every-human")) {
            const r = e.filter(e => "user" === e.role).length,
              s = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(s) && s > 0 && n && r % s == 0 ? Fe.WaitForCompletion : void 0;
          }
          if ("next-human" === t) return n && br.rmSync(bu), n ? Fe.WaitForCompletion : void 0;
          if ("next-tool" === t) return s && br.rmSync(bu), s ? Fe.WaitForCompletion : void 0;
          if (t.startsWith("every-tool")) {
            const e = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(e) && e > 0 && s && o % e == 0 ? Fe.WaitForCompletion : void 0;
          }
        } catch (e) {}
      }