function rp(e, t) {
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
        if (e instanceof jc || Kd(e, "OutputTokensLimitExceededError")) {
          const e = t.enableRetryOutputTokenLimit ?? !0;
          return {
            errorType: "OutputTokensLimitExceededError",
            shouldRetry: e,
            retryDelayMs: e ? t.transientRetryDelayMs : 0,
            requestShorterOutput: e,
            reduceInputs: e && (t.enableReduceInputsRetry ?? !1)
          };
        }
        if (e instanceof Jc || Kd(e, "InputTokenLimitError")) {
          const e = t.enableReduceInputsRetry ?? !1;
          return {
            errorType: "InputTokenLimitError",
            shouldRetry: e,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: e
          };
        }
        if (Xd(e, Hd) || Kd(e, "ResourceExhausted")) {
          if (function (e) {
            return Zd(e, "request contains text fields that are too large");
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
            return Zd(e, "not valid json") || Zd(e, "invalid json");
          }(e) ? {
            errorType: "InvalidJson",
            shouldRetry: !1,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: !1
          } : function (e) {
            return Zd(e, "invalid argument");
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
        return Xd(e, Gd) || Kd(e, "Unavailable") ? {
          errorType: "Unavailable",
          shouldRetry: !0,
          retryDelayMs: t.transientRetryDelayMs,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : Xd(e, Wd) || Kd(e, "UserAbortedError") || Kd(e, "AbortError") ? {
          errorType: "AbortError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : Kd(e, "InteractionListenerStreamClosedError") ? {
          errorType: "InteractionListenerStreamClosedError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : Xd(e, Yd) || Kd(e, "Unauthenticated") ? {
          errorType: "Unauthenticated",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : Xd(e, Jd) || Kd(e, "InvalidArgument") ? function (e) {
          return Zd(e, "User API Key Rate limit exceeded");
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
        } : Xd(e, zd) || Kd(e, "NotFound") || Kd(e, "StringNotFoundError") ? {
          errorType: "NotFound",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof qd || Kd(e, "NoSummaryResponseError") ? {
          errorType: "NoSummaryResponseError",
          shouldRetry: t.enableRetryNoSummaryResponse ?? !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof tp || Kd(e, "CannotTruncatePromptError") ? {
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
      const np = /^(data:|https?:|blob:)/i;
      function op(e) {
        if ("string" != typeof e.image) return {
          type: "image",
          image: e.image,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
        return {
          type: "image",
          image: np.test(e.image) ? e.image : `data:${function (e) {
            const t = e?.trim();
            return void 0 !== t && "" !== t ? t : "image/png";
          }(e.mimeType)};base64,${e.image}`,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
      }
      function sp(e) {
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
      const ip = (0, dt.h)("summarization-pipeline");
      async function ap(e, t, r, n) {
        const o = e.partitionMessages(r, n);
        !function (e, t, r) {
          const n = t.preservedTailMessages;
          if (0 === n.length) return;
          const o = "user" === n[0].role,
            s = n.findIndex((e, t) => t > 0 && "user" === e.role);
          o && -1 === s || ip.warn(e, "[summarization-pipeline] preservedTailMessages shape invariant violated", {
            summarization: {
              preservedTailLength: n.length,
              preservedTailRoles: n.map(e => e.role),
              headRole: n[0].role,
              headIsUser: o,
              laterUserIndex: s,
              messagesToSummarizeLength: t.messagesToSummarize.length,
              fullSummarization: !0 === r.fullSummarization,
              backgroundSummarizationMode: r.backgroundSummarizationMode,
              triggerReason: r.triggerReason
            }
          });
        }(t, o, n);
        const s = {
            skillBlocks: o.skillBlocks,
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
          i = await e.generateSummary(t, o, n),
          a = e.buildSummaryMessage(i, o, s, n),
          l = o.trailingMessages ?? [],
          c = [...e.assembleFinalMessages(o, a.message), ...l];
        return {
          messagesActuallySummarized: o.messagesToSummarize,
          newSummaryMessage: a.message,
          preservedOriginalTailMessages: [...o.preservedTailMessages, ...l],
          fullReplacementMessages: c,
          rawSummary: i,
          summaryTextLength: a.summaryTextLength
        };
      }
      const lp = /<user_info>[\s\S]*<\/user_info>/;
      const cp = /^\s*(?:<system_reminder>(?:(?!<\/system_reminder>)[\s\S])*<\/system_reminder>\s*)+$/;
      function up(e) {
        return "string" == typeof e ? e : wr(e) ? e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function dp(e) {
        if ("user" !== e.role) return !1;
        const t = function (e) {
          const t = up(e);
          if (void 0 !== t || !Array.isArray(e)) return t;
          let r = "";
          for (const t of e) {
            if ("text" !== t.type) return;
            const e = up(t.text);
            if (void 0 === e) return;
            r += e;
          }
          return r;
        }(e.content);
        return void 0 !== t && t.trimStart().startsWith("<system_reminder>") && cp.test(t);
      }
      const pp = "syntheticUserTurn";
      function hp(e) {
        return "user" === e.role && (!0 === e.providerOptions?.cursor?.[pp] || dp(e));
      }
      const mp = "agentMessageTurn";
      function fp(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.[mp];
      }
      function gp(e) {
        const t = e.find(e => "system" === e.role);
        let r,
          n = e.filter(e => "system" !== e.role && !function (e) {
            if ("assistant" !== e.role) return !1;
            const t = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED).content;
            return ("string" == typeof t || !!Array.isArray(t)) && 0 === t.length;
          }(e));
        return n.length >= 2 && "user" === n[0].role && "user" === n[1].role && function (e) {
          const t = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED).content,
            r = Array.isArray(t) ? t.filter(e => "text" === e.type).map(e => e.text).join("\n") : t;
          return lp.test(r);
        }(n[0]) && (r = n[0], n = n.slice(1)), {
          systemMessage: t,
          userInfoMessage: r,
          messagesForSummarization: n
        };
      }
      const yp = /<manually_attached_skills>[\s\S]*?<\/manually_attached_skills>/g;
      function vp(e) {
        const t = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED);
        if ("user" !== t.role) return [];
        const r = t.content,
          n = "string" == typeof r ? [r] : r.filter(e => "text" === e.type).map(e => e.text),
          o = [];
        for (const e of n) {
          const t = e.match(yp) ?? [];
          for (const e of t) {
            const t = e.trim();
            t.length > 0 && o.push(t);
          }
        }
        return o;
      }
      function wp(e) {
        for (let t = e.length - 1; t >= 0; t--) if ("user" === e[t].role && !0 !== e[t].providerOptions?.cursor?.isSummary) return vp(e[t]);
        return [];
      }
      function bp(e) {
        if ("string" == typeof e) return e.length;
        if ("object" == typeof e && null !== e && "length" in e) try {
          const t = e.length;
          return "number" == typeof t ? t : 0;
        } catch {
          return 0;
        }
        return 0;
      }
      function _p(e) {
        switch (e.type) {
          case "text":
            return bp(e.text);
          case "tool-call":
            return bp(e.args) + 50;
          case "tool-result":
            return bp(e.result) + 50;
          case "unknown":
            return bp(e.data);
          default:
            return 0;
        }
      }
      function Sp(e) {
        const t = e.content;
        if (wr(t) || "string" == typeof t) return bp(t);
        if (Array.isArray(t)) {
          let e = 0;
          for (const r of t) "text" === r.type && (e += bp(r.text));
          return e;
        }
        return 0;
      }
      function xp(e, t) {
        const r = t?.includeNonTextContent ?? !1,
          n = t?.textContentLengthFn ?? Sp;
        let o = 0;
        for (const t of e) {
          const e = t.content;
          if (wr(e) || "string" == typeof e) o += n(t);else if (Array.isArray(e)) if (r) for (const t of e) o += _p(t);else o += n(t);
          o += 25;
        }
        return Math.ceil(o / 2.5);
      }
      const kp = (0, dt.h)("summarization-handler"),
        Tp = 1e5,
        Ep = 9437184,
        Cp = "\n\nAdditional instruction: Write a shorter summary that focuses on the highest-signal context. Avoid long code snippets and avoid unnecessarily exhaustive detail. Prioritize the most recent user intent, recent implementation work, and unresolved blockers.\nIMPORTANT: When listing user messages, you do not need to repeat each message verbatim. Concisely capture user intent.",
        Ip = {
          cursor: {
            inferenceReason: "agent-summarization",
            featureType: "agenticComposerSummary"
          }
        };
      async function Ap(e, t, r, n) {
        const o = void 0 !== n ? {
            maxTokens: n
          } : {},
          s = t.getExecutor([{
            role: "system",
            content: nh
          }, {
            role: "user",
            content: r,
            providerOptions: Ip
          }]).stream(e, void 0, void 0, o),
          i = {
            promptLength: r.length,
            maxOutputTokens: n
          };
        s.extendedUsage.catch(t => {
          kp.error(e, "[summarization-handler] Error getting extended usage", t, {
            summarization: i
          });
        }), s.usage.catch(t => {
          kp.error(e, "[summarization-handler] Error getting usage", t, {
            summarization: i
          });
        }), s.providerMetadata.catch(t => {
          kp.error(e, "[summarization-handler] Error getting provider metadata", t, {
            summarization: i
          });
        }), s.invocationId.catch(t => {
          kp.error(e, "[summarization-handler] Error getting invocation id", t, {
            summarization: i
          });
        }), s.response.catch(t => {
          kp.error(e, "[summarization-handler] Error getting response", t, {
            summarization: i
          });
        });
        for await (const e of s.fullStream);
        const a = (await s.response).messages.filter(e => "assistant" === e.role);
        a.length > 1 && kp.warn(e, "[summarization-handler] Summarization response contained more than one assistant message; using only the last to avoid duplicated summaries", {
          summarization: {
            ...i,
            assistantMessageCount: a.length
          }
        });
        const l = a.at(-1),
          c = void 0 === l ? "" : Array.isArray(l.content) ? l.content.map(e => "text" === e.type ? e.text : "").join("") : l.content;
        let u, d;
        try {
          const e = await s.extendedUsage;
          u = e.inputTokens, d = e.outputTokens;
        } catch {}
        if (0 === c.trim().length) throw new Error("Summarization returned empty text");
        return {
          text: c,
          inputTokens: u,
          outputTokens: d
        };
      }
      function Pp(e, t) {
        if (t.length > Tp) {
          return `${e} ${t.slice(0, Tp)}\n[... truncated, ${t.length} total chars]`;
        }
        return `${e} ${t}`;
      }
      function Mp(e, t) {
        const r = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED).content;
        return Array.isArray(r) ? r.map(e => {
          if ("text" === e.type) return e.text;
          if ("image" === e.type) return "[Image]";
          if ("file" === e.type) return "[File]";
          if ("reasoning" === e.type) return `[Thinking] ${e.text}`;
          if ("redacted-reasoning" === e.type) return "[Thinking]";
          if ("tool-call" === e.type) {
            const r = JSON.stringify(e.args) ?? "null";
            return t ? Pp(`[Tool call] ${e.toolName}`, r) : `[Tool call] ${e.toolName} ${r}`;
          }
          if ("tool-result" === e.type) {
            const r = JSON.stringify(e.result) ?? "null";
            return t ? Pp(`[Tool result] ${e.toolName}`, r) : `[Tool result] ${e.toolName} ${r}`;
          }
          return "";
        }).join("\n\n") : r;
      }
      function Rp(e, t, r) {
        const n = `\n<summarization_request>${sh}${r?.requestShorterOutput ? Cp : ""}</summarization_request>`,
          o = t.map(e => `${e.role}: ${Mp(e, !0)}`),
          s = o.join("\n\n") + n;
        let i = r?.maxPromptChars ?? mn;
        const a = Buffer.byteLength(s, "utf-8");
        let l = !1,
          c = -1;
        if (a > Ep) {
          const t = a / s.length,
            r = Ep / i;
          if (t > .95 * r) {
            const n = Math.floor(Ep / t * .8);
            kp.info(e, "[summarization-handler] Reducing prompt budget due to byte limit", {
              summarization: {
                byteAdjustment: {
                  anticipatedBytesPerChar: t,
                  currentBytesPerChar: r,
                  oldPromptBudget: i,
                  newPromptBudget: n
                }
              }
            }), c = i, i = n, l = !0;
          }
        }
        s.length > i && kp.info(e, "[summarization-handler] Would truncate summarization prompt", {
          summarization: {
            promptTruncation: {
              totalMessages: t.length,
              fullPromptLength: s.length,
              lastSerializedMessageLength: o.at(-1)?.length ?? 0,
              didByteAdjust: l,
              promptBudget: i
            }
          }
        });
        if (!(void 0 !== r?.maxPromptChars) || s.length <= i) return {
          prompt: s,
          didTruncate: !1
        };
        const u = t.map(e => e.role),
          d = wn({
            ctx: e,
            serialized: o,
            roles: u,
            suffix: n,
            charBudget: i
          });
        if (null === d) throw kp.warn(e, "[summarization-handler] failed to build summarization prompt", {
          summarization: {
            totalMessages: t.length,
            originalChars: s.length,
            promptBudget: i
          }
        }), new tp("Cannot fit any summarization message within prompt char budget", {
          totalMessages: t.length,
          originalChars: s.length,
          budgetChars: i
        });
        const {
            resultParts: p,
            droppedCount: h,
            truncatedCount: m,
            fullCount: f
          } = d,
          g = h > 0 ? yn(h) : "",
          y = p.join("\n\n"),
          v = g + y + n;
        y.length < 500 && kp.warn(e, "[summarization-handler] Suspiciously short joined result length for summarization", {
          summarization: {
            joinedResultLength: y.length
          }
        });
        const w = Buffer.byteLength(v, "utf-8");
        return w > Ep && kp.warn(e, "[summarization-handler] Final prompt exceeded byte budget", {
          summarization: {
            adjustmentInfo: {
              promptBudget: i,
              originalPromptBytes: a,
              originalPromptLength: s.length,
              finalPromptLength: v.length,
              finalPromptBytes: w,
              maxPromptBytes: Ep,
              didByteAdjust: l,
              oldPromptBudget: c
            }
          }
        }), kp.info(e, "[summarization-handler] Summarization prompt exceeded char budget; truncated", {
          summarization: {
            promptTruncation: {
              totalMessages: t.length,
              fullyDroppedMessages: h,
              truncatedMessages: m,
              originalMessagesCount: f,
              originalPromptLength: s.length,
              originalPromptBytes: a,
              originalLastMessageLength: o.at(-1)?.length ?? 0,
              finalPromptBytes: w,
              finalPromptLength: v.length,
              promptBudget: i,
              didByteAdjust: l
            }
          }
        }), {
          prompt: v,
          didTruncate: !0
        };
      }
      function Op(e) {
        const t = e.attempt >= 2 ? 3 : 2;
        let r = Math.floor(e.current / t);
        return void 0 !== e.originalPromptLength && (r = Math.min(r, Math.floor(.75 * e.originalPromptLength))), Math.max(5e4, r);
      }
      function Dp(e) {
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
      const Np = (0, et.Pu)("agent.summarization.success", {
          description: "Successful summarizations",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        Fp = (0, et.Pu)("agent.summarization.attempts", {
          description: "Total summarization attempts",
          labelNames: ["invocation", "triggerReason", "model", "provider"]
        }),
        Lp = (0, et.Pu)("agent.summarization.failures", {
          description: "Failed summarizations",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        Up = (0, et.Pu)("agent.summarization.try.attempts", {
          description: "Per-try summarization attempts within the retry loop",
          labelNames: ["model", "provider"]
        }),
        Bp = (0, et.Pu)("agent.summarization.try.success", {
          description: "Per-try successful summarization attempts",
          labelNames: ["model", "provider"]
        }),
        $p = (0, et.Pu)("agent.summarization.try.failures", {
          description: "Per-try failed summarization attempts",
          labelNames: ["errorKind", "invocation", "triggerReason", "model", "provider"]
        }),
        qp = (0, et.Pu)("agent.summarization.retries", {
          description: "Total retries (attempts beyond the first) that actually executed",
          labelNames: ["errorKind"]
        }),
        jp = (0, et.v5)("agent.summarization.summary_length_chars", {
          description: "Summary length in characters"
        }),
        Jp = (0, et.v5)("agent.summarization.summary_blocking_duration_ms", {
          description: "Blocking duration of summarization"
        }),
        zp = (0, et.v5)("agent.summarization.input_tokens", {
          description: "Input tokens consumed during summarization",
          labelNames: ["model", "provider"]
        }),
        Hp = (0, et.v5)("agent.summarization.output_tokens", {
          description: "Output tokens generated during summarization",
          labelNames: ["model", "provider"]
        }),
        Wp = (0, et.v5)("agent.summarization.compression_percent", {
          description: "Percentage of tokens removed by summarization: (input - output) / input * 100",
          labelNames: ["model", "provider"]
        }),
        Gp = (0, et.v5)("agent.summarization.original_length_chars", {
          description: "Total character length of all messages before summarization",
          labelNames: ["model", "provider"]
        }),
        Yp = (0, et.v5)("agent.summarization.persisted_length_chars", {
          description: "Total character length of all messages persisted after summarization (system + userInfo + summary + preserved tail)",
          labelNames: ["model", "provider"]
        }),
        Vp = (0, et.v5)("agent.summarization.total_compression_percent", {
          description: "End-to-end compression percentage including preserved tail messages: (1 - persisted/original) * 100",
          labelNames: ["model", "provider"]
        }),
        Kp = (0, et.Pu)("agent.summarization.deterministic_fallback.used", {
          description: "WaitForCompletion summarizations that fell back to deterministic compaction after LLM retries exhausted",
          labelNames: ["errorKind", "triggerReason", "model", "provider"]
        }),
        Zp = (0, et.Pu)("agent.summarization.fallback_attempts", {
          description: "Summarization attempts where all summarization models are blocked and the main model is used as fallback"
        }),
        Xp = (0, et.Pu)("agent.summarization.fallback_failures", {
          description: "Failed summarizations where all summarization models are blocked and the main model is used as fallback",
          labelNames: ["errorKind", "invocation", "triggerReason"]
        }),
        Qp = (0, et.v5)("agent.summarization.time_between_last_two_messages_ms", {
          description: "Time between last two messages in conversation"
        }),
        eh = xn.join(Sn.homedir(), "debug-summarization-strategy.txt");
      function th(e) {
        const t = e.content;
        return !!Array.isArray(t) && t.some(e => "tool-call" === e.type);
      }
      function rh(e, t) {
        if ("true" !== process.env.IS_EVALS_SERVICE) return;
        if (0 === e.length) return;
        const r = e[e.length - 1],
          n = "user" === r.role,
          o = function (e) {
            if ("tool" !== e.role) return !1;
            const t = e.content;
            return !!Array.isArray(t) && t.some(e => "tool-result" === e.type);
          }(r),
          s = e.filter(th).length;
        if ("next-human" === t) return n ? Ut.WaitForCompletion : void 0;
        if ("in-flight" === t) return Ut.WaitForCompletionIfStarted;
        if ("1" === process.env.CURSOR_DEBUG_SUMMARIZATION) try {
          const t = _n.readFileSync(eh, "utf8").trim();
          if (t.startsWith("every-human")) {
            const r = e.filter(e => "user" === e.role).length,
              o = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(o) && o > 0 && n && r % o == 0 ? Ut.WaitForCompletion : void 0;
          }
          if ("next-human" === t) return n && _n.rmSync(eh), n ? Ut.WaitForCompletion : void 0;
          if ("next-tool" === t) return o && _n.rmSync(eh), o ? Ut.WaitForCompletion : void 0;
          if (t.startsWith("every-tool")) {
            const e = Number.parseInt(t.includes(":") ? t.split(":")[1] ?? "1" : "1", 10);
            return Number.isFinite(e) && e > 0 && o && s % e == 0 ? Ut.WaitForCompletion : void 0;
          }
        } catch (e) {}
      }
      const nh = "You are an intelligent assistant, tasked with summarizing the following conversation. You MUST follow the instructions given in the <summarization_request> tags and summarize the conversation. This summary will be provided to another AI assistant to continue the task at hand, so you should align the summary with the task in the conversation.",
        oh = "[Previous conversation summary]:",
        sh = "What you see above is the conversation so far, rendered as a transcript. Previous user messages, previous assistant messages, and tool calls are shown in tags, while the original system prompt has been removed. The content in the tags has been rendered exactly as it was in the original conversation.\n\nYour task is to create a detailed summary of the conversation so far, paying close attention to the user's explicit requests and your previous actions. This summary will be provided to another AI assistant to continue the task at hand, so you should align the summary with the task in the conversation above. So you should NEVER refer to summarization in your summary, just an output that could be used to continue the task.\n\nThis summary should be thorough in capturing technical details, code patterns, and architectural decisions\nthat would be essential for continuing development work without losing context.\n\n1. Chronologically analyze each message and section of the conversation. For each section thoroughly identify:\n   - The user's explicit requests and intents\n   - Your approach to addressing the user's requests\n   - Key decisions, technical concepts and code patterns\n   - Specific details like:\n   - file names\n   - full code snippets\n   - function signatures\n   - file edits\n- Errors that you ran into and how you fixed them\n- Pay special attention to specific user feedback that you received, especially if the user told you to do\nsomething differently.\n2. Double-check for technical accuracy and completeness, addressing each required element thoroughly.\n\nYour summary should include the following sections:\n\n1. Primary Request and Intent: Capture all of the user's explicit requests and intents in detail\n2. Key Technical Concepts: List all important technical concepts, technologies, and frameworks discussed.\n3. Files and Code Sections: Enumerate specific files and code sections examined, modified, or created. Pay special attention to the most recent messages and include full code snippets where applicable and include a summary of why this file read or edit is important.\n4. Errors and fixes: List all errors that you ran into, and how you fixed them. Pay special attention to specific user feedback that you received, especially if the user told you to do something differently.\n5. Problem Solving: Document problems solved and any ongoing troubleshooting efforts.\n6. All user messages: List ALL user messages that are not tool results or subagent prompts/results. These are critical for understanding the users' feedback and changing intent.\n7. Pending Tasks: Outline any pending tasks that you have explicitly been asked to work on.\n8. Current Work: Describe in detail precisely what was being worked on immediately before this summary request, paying special attention to the most recent messages from both user and assistant. Include file names and code snippets where applicable.\n9. Optional Next Step: List the next step that you will take that is related to the most recent work you were doing. IMPORTANT: ensure that this step is DIRECTLY in line with the user's explicit requests, and the task you were working on immediately before this summary request. If your last task was concluded, then only list next steps if they are explicitly in line with the users request. Do not start on tangential requests or really old requests that were already completed.\n10. Active Subscriptions and Waiting On: List every event subscription created in the conversation that has not been unsubscribed or reported closed (subscribe_* tool results, list_subscriptions output), with its subscription id, type, and target (PR URL or number, repo and branch, channel, issue, timer) verbatim, plus what you are waiting for from each (a CI result, a review, a reply). Subscribed events arrive as notifications when the turn ends, so also note anything else the conversation is waiting on externally. Write \"None\" if there are no active subscriptions; never invent ids.\n\nIf there is a next step, include direct quotes from the most recent conversation\nshowing exactly what task you were working on and where you left off. This should be verbatim to ensure\nthere's no drift in task interpretation.\n\nHere's an example of how your output should be structured:\n\n<example>\nSummary:\n1. Primary Request and Intent:\n   [Detailed description]\n\n2. Key Technical Concepts:\n   - [Concept 1]\n   - [Concept 2]\n   - [...]\n\n3. Files and Code Sections:\n   - [File Name 1]\n      - [Summary of why this file is important]\n      - [Summary of the changes made to this file, if any]\n      - [Important Code Snippet]\n   - [File Name 2]\n      - [Important Code Snippet]\n   - [...]\n\n4. Errors and fixes:\n   - [Detailed description of error 1]:\n      - [How you fixed the error]\n      - [User feedback on the error if any]\n   - [...]\n\n5. Problem Solving:\n   [Description of solved problems and ongoing troubleshooting]\n\n6. All user messages:\n   - [Detailed non tool use, non subagent user message]\n   - [...]\n\n7. Pending Tasks:\n   - [Task 1]\n   - [Task 2]\n   - [...]\n\n8. Current Work:\n   [Precise description of current work]\n\n9. Optional Next Step:\n   [Optional Next step to take]\n\n10. Active Subscriptions and Waiting On:\n   - [subscription id] ([type], [target]): [what you are waiting for]\n   - [...]\n</example>\n\nPlease provide your summary based on the conversation so far, following this structure and ensuring precision and thoroughness in your response.";