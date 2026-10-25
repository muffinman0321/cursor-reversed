const wce = 1024,
        vce = {
          word: "native",
          inlineCode: "native",
          sentenceTerminator: "native",
          heading: "scan",
          listItem: "scan",
          markdownLink: "scan"
        },
        _ce = (0, te.v5)("agent.turn.final_assistant_message_ux_stats.pattern_duration_ms", {
          description: "Duration of one final-assistant-message UX stats pattern counter",
          labelNames: ["pattern", "impl", "size_bucket"]
        }),
        bce = (0, te.v5)("agent.turn.final_assistant_message_ux_stats.duration_ms", {
          description: "Duration of the final-assistant-message UX stats call",
          labelNames: ["size_bucket", "replace_re2js"]
        });
      function Sce(e, t) {
        return t ? vce[e] : "re2js";
      }
      function kce(e, t, r, n) {
        const s = performance.now();
        try {
          return n();
        } finally {
          e.push({
            pattern: t,
            impl: Sce(t, r),
            durationMs: performance.now() - s
          });
        }
      }
      function xce(e, t) {
        const r = t.sizeBucket;
        for (const n of t.patterns) _ce.histogram(e, n.durationMs, {
          pattern: n.pattern,
          impl: n.impl,
          size_bucket: r
        });
        bce.histogram(e, t.totalDurationMs, {
          size_bucket: r,
          replace_re2js: t.replaceRe2js ? "true" : "false"
        });
      }
      const Ece = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu,
        Ice = /`[^`\n]+`/g,
        Tce = /[.!?](?:[ \t\n\f\r]|$)/g;
      function Cce(e, t) {
        e.lastIndex = 0;
        let r = 0;
        for (; null !== e.exec(t);) r += 1;
        return r;
      }
      function Pce(e) {
        return 32 === e || 10 === e || 9 === e || 13 === e || 12 === e;
      }
      function Ace(e, t) {
        const r = e.indexOf("\n", t);
        return r < 0 ? -1 : r + 1;
      }
      function Rce(e, t, r) {
        let n = t,
          s = 0;
        for (; s < 3 && n < r && Pce(e.charCodeAt(n));) n += 1, s += 1;
        if (n >= r || 35 !== e.charCodeAt(n)) return -1;
        let o = 0;
        for (; o < 6 && n < r && 35 === e.charCodeAt(n);) n += 1, o += 1;
        if (n < r && 35 === e.charCodeAt(n)) return -1;
        if (n >= r || !Pce(e.charCodeAt(n))) return -1;
        do {
          n += 1;
        } while (n < r && Pce(e.charCodeAt(n)));
        return n >= r ? -1 : function (e, t, r) {
          const n = e.charCodeAt(t);
          if (n >= 55296 && n <= 56319 && t + 1 < r) {
            const r = e.charCodeAt(t + 1);
            if (r >= 56320 && r <= 57343) return t + 2;
          }
          return t + 1;
        }(e, n, r);
      }
      function Mce(e, t, r) {
        for (; t < r && Pce(e.charCodeAt(t));) t += 1;
        return t;
      }
      function Jce(e, t, r) {
        if (t >= r) return -1;
        const n = e.charCodeAt(t);
        if (45 === n || 42 === n || 43 === n) {
          const n = t + 1;
          return n >= r || !Pce(e.charCodeAt(n)) ? -1 : Mce(e, n + 1, r);
        }
        if (n < 48 || n > 57) return -1;
        let s = t + 1;
        for (; s < r;) {
          const t = e.charCodeAt(s);
          if (t < 48 || t > 57) break;
          s += 1;
        }
        if (s >= r) return -1;
        const o = e.charCodeAt(s);
        return 46 !== o && 41 !== o ? -1 : (s += 1, s >= r || !Pce(e.charCodeAt(s)) ? -1 : Mce(e, s + 1, r));
      }
      function Oce(e, t, r) {
        if (t >= r) return r;
        if (0 === t || 10 === e.charCodeAt(t - 1)) return t;
        const n = e.indexOf("\n", t);
        return n < 0 ? r : n + 1;
      }
      const Bce = (0, pe.h)("@anysphere/agent");
      function Dce(e) {
        const t = e.providerOptions;
        return t?.cursor;
      }
      function qce(e, t, r) {
        const n = t[t.length - 1];
        if ("user" !== n?.role) return;
        let s = 0;
        for (let e = t.length - 1; e >= 0; e -= 1) {
          const r = t[e];
          if ("user" !== r.role) break;
          JH(r) || (s += 1);
        }
        if (s <= 3) return;
        let o = -1;
        for (let e = t.length - 1; e >= 0; e -= 1) if ("assistant" === t[e].role) {
          o = t.length - 1 - e;
          break;
        }
        const i = t.slice(-12),
          a = i.map(e => e.role),
          c = [],
          l = [];
        for (const e of i) {
          const t = Dce(e);
          void 0 !== t?.messageId && c.push(t.messageId), void 0 !== t?.requestId && l.push(t.requestId);
        }
        const u = new Set(c).size,
          d = new Set(l).size;
        Bce.warn(e, "Turn contains unusually long trailing run of consecutive user messages", {
          trailingConsecutiveUserMessages: s,
          threshold: 3,
          totalMessages: t.length,
          invocationId: r,
          distanceToLastAssistant: o,
          tailInspectionWindow: 12,
          tailRoles: a,
          tailCursorMessageIdCount: c.length,
          tailDistinctCursorMessageIdCount: u,
          hasDuplicateTailCursorMessageIds: u < c.length,
          tailCursorRequestIdCount: l.length,
          tailDistinctCursorRequestIdCount: d,
          hasDuplicateTailCursorRequestIds: d < l.length
        });
      }
      var Nce = function (e, t, r) {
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
        Fce = function (e) {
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
      const Uce = (0, pe.h)("@anysphere/agent"),
        Lce = ap({
          name: "single_message_loop_retry"
        }),
        $ce = ap({
          name: "single_message_loop_keep"
        }),
        jce = 85;
      function Gce(e) {
        return Math.min(.25 * e, 5e4);
      }
      function zce({
        usedTokens: e,
        maxTokens: t
      }) {
        return t > 0 && e > t + Gce(t);
      }
      function Wce(e, t, r) {
        e.catch(e => {
          Uce.error((0, we.q6)().with(pe._O, r), "Background summarization failed", {
            error: e,
            summarizationMode: "unspecified",
            triggerReason: "unspecified",
            model: t
          });
        });
      }
      function Hce(e) {
        return "parent" === e.alternate ? "same_as_parent" : e.alternate.modelId;
      }
      function Kce(e) {
        return e.filter(e => "assistant" === e.role).length;
      }
      function Vce(e) {
        if ("assistant" === e.role) return "string" == typeof e.content ? e.content : Array.isArray(e.content) ? e.content.map(e => "object" == typeof e && null !== e && "type" in e && "text" === e.type && "text" in e && "string" == typeof e.text ? e.text : "").join("") : "";
      }
      function Yce(e) {
        return e.some(e => "tool" === e.role || "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type));
      }
      const Qce = ["character_count", "word_count", "line_count", "paragraph_count", "sentence_count", "heading_count", "list_item_count", "code_block_count", "inline_code_count", "link_count"];
      function Xce(e, t) {
        const r = t.matcher(e);
        let n = 0;
        for (; r.find();) n += 1;
        return n;
      }
      function Zce(e, t) {
        if (t.replaceRe2js) return function (e) {
          return Cce(Ece, e);
        }(e);
        const r = t.word;
        if (void 0 === r) throw new Error("word pattern was not compiled");
        return Xce(e, r);
      }
      function ele(e, t) {
        if (t.replaceRe2js) return function (e) {
          return Cce(Ice, e);
        }(e);
        const r = t.inlineCode;
        if (void 0 === r) throw new Error("inline code pattern was not compiled");
        return Xce(e, r);
      }
      function tle(e) {
        if (0 === e.length) return 0;
        let t = 1;
        for (let r = 0; r < e.length; r += 1) {
          const n = e[r];
          "\n" === n ? t += 1 : "\r" === n && (t += 1, "\n" === e[r + 1] && (r += 1));
        }
        return t;
      }
      function rle(e) {
        const t = e.trim();
        if (0 === t.length) return 0;
        let r = 1,
          n = 0,
          s = !1;
        for (let e = 0; e < t.length; e += 1) {
          const o = t[e];
          "\n" === o || "\r" === o ? (n += 1, n >= 2 && !s && (r += 1, s = !0), "\r" === o && "\n" === t[e + 1] && (e += 1)) : ile(o) || (n = 0, s = !1);
        }
        return r;
      }
      function nle(e, t, r) {
        const n = e.trim();
        if (0 === n.length) return kce(r, "sentenceTerminator", t.replaceRe2js, () => 0), 0;
        const s = kce(r, "sentenceTerminator", t.replaceRe2js, () => function (e, t) {
          if (t.replaceRe2js) return function (e) {
            const t = Tce;
            t.lastIndex = 0;
            let r,
              n = 0;
            for (; null !== (r = t.exec(e));) n += 1, 0 === r[0].length && (t.lastIndex += 1);
            return n;
          }(e);
          const r = t.sentenceTerminator;
          if (void 0 === r) throw new Error("sentence terminator pattern was not compiled");
          return Xce(e, r);
        }(n, t));
        return 0 === s ? 1 : s;
      }
      function sle(e, t) {
        if (t.replaceRe2js) return function (e) {
          const t = e.length;
          let r = 0,
            n = 0;
          for (; n < t;) {
            const s = Rce(e, n, t),
              o = Ace(e, s >= 0 ? s : n);
            if (s >= 0 && (r += 1), o < 0) break;
            n = o;
          }
          return r;
        }(e);
        const r = t.heading;
        if (void 0 === r) throw new Error("heading pattern was not compiled");
        return Xce(e, r);
      }
      function ole(e, t) {
        if (t.replaceRe2js) return function (e) {
          const t = e.length;
          let r = 0,
            n = 0;
          for (; n < t;) {
            const s = Mce(e, n, t),
              o = Jce(e, s, t);
            if (o >= 0) r += 1, n = Oce(e, o, t);else {
              const r = e.indexOf("\n", s);
              n = r < 0 ? t : r + 1;
            }
          }
          return r;
        }(e);
        const r = t.listItem;
        if (void 0 === r) throw new Error("list item pattern was not compiled");
        return Xce(e, r);
      }
      function ile(e) {
        return 0 === e.trim().length;
      }
      function ale(e) {
        const t = e.trimStart();
        return t.startsWith("```") ? "```" : t.startsWith("~~~") ? "~~~" : void 0;
      }
      function cle(e, t) {
        let r = t;
        for (; r < e.length && "\n" !== e[r] && "\r" !== e[r];) r += 1;
        let n = r;
        return n < e.length && ("\r" === e[n] && "\n" === e[n + 1] ? n += 2 : n += 1), {
          line: e.slice(t, r),
          lineWithEnding: e.slice(t, n),
          nextIndex: n
        };
      }
      function lle(e, t) {
        const r = performance.now(),
          n = [],
          s = function (e) {
            return {
              word: e ? void 0 : nX.L3.compile("[\\p{L}\\p{N}]+(?:['-][\\p{L}\\p{N}]+)*"),
              sentenceTerminator: e ? void 0 : nX.L3.compile("[.!?](?:\\s|$)"),
              heading: e ? void 0 : nX.L3.compile("^\\s{0,3}#{1,6}\\s+\\S", nX.L3.MULTILINE),
              listItem: e ? void 0 : nX.L3.compile("^\\s*(?:[-*+]\\s+|\\d+[.)]\\s+)", nX.L3.MULTILINE),
              inlineCode: e ? void 0 : nX.L3.compile("`[^`\\n]+`"),
              markdownLink: e ? void 0 : nX.L3.compile("\\[[^\\]\\n]+\\]\\([^)]+\\)"),
              replaceRe2js: e
            };
          }(t),
          {
            count: o,
            textWithoutFencedCodeBlocks: i
          } = function (e) {
            let t,
              r = 0,
              n = "",
              s = "";
            for (let o = 0; o < e.length;) {
              const {
                line: i,
                lineWithEnding: a,
                nextIndex: c
              } = cle(e, o);
              o = c;
              const l = ale(i);
              void 0 !== t ? (s += a, l === t && (r += 1, n += "\n", t = void 0, s = "")) : void 0 === l ? n += a : (t = l, s = a);
            }
            return void 0 !== t && (n += s), {
              count: r,
              textWithoutFencedCodeBlocks: n
            };
          }(e),
          a = {
            character_count: e.length,
            word_count: kce(n, "word", t, () => Zce(e, s)),
            line_count: tle(e),
            paragraph_count: rle(e),
            sentence_count: nle(e, s, n),
            heading_count: kce(n, "heading", t, () => sle(i, s)),
            list_item_count: kce(n, "listItem", t, () => ole(i, s)),
            code_block_count: o,
            inline_code_count: kce(n, "inlineCode", t, () => ele(i, s)),
            link_count: kce(n, "markdownLink", t, () => function (e, t) {
              if (t.replaceRe2js) return function (e) {
                const t = e.length;
                if (t < 6) return 0;
                let r = 0,
                  n = 0,
                  s = t + 1,
                  o = -1,
                  i = -2,
                  a = -1,
                  c = -2;
                const l = t => {
                    if (o >= 0 && t >= o && (i < 0 || t <= i)) return i;
                    const r = e.indexOf("]", t);
                    return o = t, i = r, r;
                  },
                  u = t => {
                    if (a >= 0 && t >= a && (c < 0 || t <= c)) return c;
                    const r = e.indexOf("\n", t);
                    return a = t, c = r, r;
                  };
                for (; n < t;) {
                  const o = e.indexOf("[", n);
                  if (o < 0) break;
                  const i = l(o + 1),
                    a = u(o + 1);
                  if (!(i >= 0 && (a < 0 || i < a))) {
                    n = a < 0 ? t : a + 1;
                    continue;
                  }
                  if (i === o + 1) {
                    n = i;
                    continue;
                  }
                  if (i + 1 >= t || 40 !== e.charCodeAt(i + 1)) {
                    n = i + 1;
                    continue;
                  }
                  const c = i + 2;
                  if (c >= t || c >= s) {
                    n = c > t ? t : c;
                    continue;
                  }
                  const d = e.indexOf(")", c);
                  d < 0 ? (s = c, n = c) : d !== c ? (r += 1, n = d + 1) : n = i + 1;
                }
                return r;
              }(e);
              const r = t.markdownLink;
              if (void 0 === r) throw new Error("markdown link pattern was not compiled");
              return Xce(e, r);
            }(i, s))
          };
        return {
          stats: a,
          timings: {
            sizeBucket: (c = e.length, c < wce ? "lt_1kb" : c < 10240 ? "1kb_10kb" : c < 102400 ? "10kb_100kb" : "gte_100kb"),
            replaceRe2js: t,
            totalDurationMs: performance.now() - r,
            patterns: n
          }
        };
        var c;
      }
      function ule(e, t) {
        const r = e.at(-1);
        if (void 0 === r) return;
        const n = Vce(r);
        return void 0 !== n ? lle(n, !0 === t?.replaceRe2js) : void 0;
      }
      function dle(e) {
        const t = e.at(-1);
        if (void 0 !== t) return Vce(t)?.length;
      }
      function ple(e, t) {
        for (const r of e) if (Array.isArray(r.content)) for (const e of r.content) {
          if (("tool-call" === e.type || "tool-result" === e.type) && "Reflect" === e.toolName) return !0;
          if ("tool-call" === e.type && "REFLECT_GENERAL" === t.resolveToolCallIdentity({
            toolName: e.toolName,
            args: e.args
          })?.toolIdentifier) return !0;
        }
        return !1;
      }
      async function mle(e, t, r, n) {
        switch (n.type) {
          case "setActiveBranchName":
            t.setActiveBranchName(n.branchName);
            break;
          case "persistSubagentState":
            await t.ensureSubagentStatesLoaded(e), t.persistSubagentState(e, n.subagentId, n.subagentType, n.state);
            break;
          case "setPlan":
            t.setPlan(void 0 === n.plan ? void 0 : v$(n.plan, t.getPrivacyMode()));
            break;
          case "setMode":
            t.setMode(n.mode);
            break;
          case "setTodos":
            t.setTodos(n.todos.map(e => Cv(e, t.getPrivacyMode())));
            break;
          case "upsertPlanEntry":
            t.upsertPlanEntry(n.entry);
            break;
          case "setGoalState":
            t.setGoalState(n.goalState);
            break;
          case "appendCommunicateUpdateHistoryEntry":
            t.appendCommunicateUpdateHistoryEntry(n.entry);
            break;
          case "recordToolCall":
            "askQuestionToolCall" !== n.toolCall.tool.case && "mcpAuthToolCall" !== n.toolCall.tool.case || void 0 === n.toolCallId || void 0 === r.upsertToolCall ? r.recordToolCall(ZF(n.toolCall, t.getPrivacyMode()), n.toolCallId) : await r.upsertToolCall(e, ZF(n.toolCall, t.getPrivacyMode()), n.toolCallId);
            break;
          case "recordReadPath":
            t.recordReadPath(kt(n.path));
            break;
          case "markAskQuestionCompleted":
            "function" == typeof t.markAskQuestionCompleted && t.markAskQuestionCompleted(n.originalToolCallId);
            break;
          default:
            throw new Error(`Unhandled conversation state op: ${n}`);
        }
      }
      const hle = (0, te.Pu)("agent.step.count", {
          description: "The number of steps taken by the agent"
        }),
        fle = (0, te.Pu)("agent.store.conflict_barrier", {
          description: "Local-sync conflict turn-end barrier outcomes",
          labelNames: ["outcome", "timed_out"]
        }),
        gle = (0, te.Pu)("agent.context_injection.idle_sample_preempted", {
          description: "Model samples abandoned for a pending steer before any tool call or visible text",
          labelNames: ["phase"]
        }),
        yle = (0, te.v5)("agent.context_injection.idle_sample_preempted_after_ms", {
          description: "Sample age (ms since the model request was sent) when a steer preempted it"
        }),
        wle = (0, te.v5)("agent.ttft.firstStepSetupMs", {
          description: "Time from runStep entry to executeToolStream call (tool generation, message preparation) on the first step only"
        }),
        vle = (0, te.v5)("agent.turn.duration_ms", {
          description: "Duration of agent turn execution in milliseconds"
        }),
        _le = (0, te.Pu)("agent.turn.result", {
          description: "Result status of agent turn execution",
          labelNames: ["outcome", "error_class", "newConversation", "isauto", "ispremium", "isanysphereteam", "isuserapikey", "issubagent", "autoroutingreason"]
        }),
        ble = (0, te.v5)("agent.turn.tool_calls", {
          description: "Total number of tool calls executed in a turn",
          labelNames: ["outcome", "clientversion", "clienttype", "sdkflavor", "user.is_dev"]
        }),
        Sle = (0, te.v5)("agent.turn.final_assistant_message_chars", {
          description: "Character count of the final assistant message when a turn completes"
        }),
        kle = (0, te.v5)("agent.turn.final_assistant_message_ux_stats", {
          description: "UX stats for the final assistant message when a turn completes",
          labelNames: ["stat"]
        }),
        xle = (0, te.v5)("agent.unified_handler_number_of_tool_calls", {
          description: "Number of tool calls in unified handler",
          labelNames: ["model", "hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
        }),
        Ele = (0, te.Pu)("agent.turn.unfinished_todos", {
          description: "Number of unfinished todos at the end of a turn"
        }),
        Ile = (0, te.Pu)("nal.empty_response.retry_classification", {
          description: "Retry classification for empty model responses",
          labelNames: ["retryAction", "didRetry"]
        }),
        Tle = (0, te.Pu)("nal.project_send_message_missing_after_reminder", {
          description: "A root Project coordinator stopped without SendMessage after the request's reminder to call it",
          labelNames: ["awaitingMessageSenderAnswer", "keepsResponse"]
        }),
        Cle = (0, te.Pu)("nal.loop.retry_outcome", {
          description: "Outcome of the NAL single-message loop in-step retry (observe only)",
          labelNames: ["outcome", "loop_kind", "looped_again_action"]
        }),
        Ple = (0, te.Pu)("nal.provider_decode_error.retry_outcome", {
          description: "Outcome of the one-shot step retry after a provider output-decode error",
          labelNames: ["outcome"]
        });
      function Ale(e, t) {
        Ple.increment(e, 1, {
          outcome: t
        });
      }
      function Rle(e, t) {
        return void 0 !== t && !0 !== t.didRetryAfterProviderDecodeError && (t.retryLoopIteration ?? 0) < Fle - 1 && zc(e) && function (e) {
          return e instanceof Error && Xne.has(e);
        }(e);
      }
      function Mle(e, t) {
        return !0 === t?.didRetryAfterProviderDecodeError ? e.with(pc, !0) : e;
      }
      function Jle(e, t) {
        return {
          ...e,
          responseAction: "observe",
          reporting: {
            kind: "privacy_safe",
            onDetection: r => {
              const {
                loopKind: n
              } = r;
              var s;
              "single_message_retry" === r.candidateMitigation && (s = n, Lp.has(s)) && t({
                ...r,
                loopKind: n
              }), e.reporting?.onDetection(r);
            },
            onMitigation: e.reporting?.onMitigation
          }
        };
      }
      function Ole(e, t) {
        const r = e.trim();
        return r === t.id || t.kind === L.KU$.MAIN_BOT && "mainBot" === r;
      }
      class Ble extends Error {
        constructor(e, t, r, n) {
          super(`Empty model response, retry action: ${e}`), this.name = "EmptyResponseRetryError", this.retryAction = e, this.needsContinuationMessage = t, this.continuationMessage = r, this.stoppedStep = n;
        }
      }
      class Dle extends Error {
        constructor(e, t) {
          super("Failed to run step, exceeded max retries", t), this.reason = e, this.isStepRetriesExhausted = !0, this.name = "StepRetriesExhaustedError";
        }
      }
      class qle extends Error {
        constructor(e, t) {
          super("Reached maximum number of steps before turn ended (possible looping?)", t), this.maxSteps = e, this.name = "MaxStepsReachedError";
        }
      }
      function Nle(e) {
        return e instanceof nW || e instanceof Q || RG(e) ? "tool" : e instanceof Qu.T || e instanceof Dle || e instanceof Ble || e instanceof ic || e instanceof ac ? "backend" : "loop";
      }
      const Fle = 5;
      function Ule(e) {
        for (const t of e) if ("assistant" === t.role) if ("string" == typeof t.content) {
          if (t.content.trim().length > 0) return !1;
        } else for (const e of t.content) if ("text" === e.type && (e.text?.trim().length ?? 0) > 0) return !1;
        return !0;
      }
      function Lle(e) {
        const t = e => {
          if (Array.isArray(e)) {
            let r = 0;
            for (const n of e) r += t(n);
            return r;
          }
          if ("object" != typeof e || null === e) return 0;
          let r = 0;
          return !("type" in e) || "string" != typeof e.type || "image" !== e.type && "image_url" !== e.type && "input_image" !== e.type || (r += 1), "content" in e && (r += t(e.content)), "experimental_content" in e && (r += t(e.experimental_content)), r;
        };
        let r = 0;
        for (const n of e) r += t(n.content);
        return r;
      }
      const $le = (0, te.v5)("tool_call.args.output_tokens", {
          description: "Output tokens for tool call arguments",
          labelNames: ["toolCallName"]
        }),
        jle = (0, te.v5)("tool_call.args.cache_write_tokens", {
          description: "Cache write tokens for tool call arguments",
          labelNames: ["toolCallName"]
        }),
        Gle = (0, te.v5)("tool_call.result.input_tokens", {
          description: "Input tokens for tool call result",
          labelNames: ["toolCallName"]
        }),
        zle = (0, te.v5)("tool_call.result.cached_read_tokens", {
          description: "Cached read tokens for tool call result",
          labelNames: ["toolCallName"]
        }),
        Wle = (0, te.v5)("agent.unified_handler.model_invocation.number_of_parallel_tool_calls", {
          description: "Number of parallel tool calls in a model invocation",
          labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
        }),
        Hle = (0, te.v5)("agent.unified_handler.model_invocation.number_of_parallel_tool_calls_with_at_least_one_call", {
          description: "Number of parallel tool calls in a model invocation when there is at least one call",
          labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName", "clientversion", "clienttype", "user.is_dev"]
        });