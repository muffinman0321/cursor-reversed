const TAe = 1024,
        EAe = {
          word: "native",
          inlineCode: "native",
          sentenceTerminator: "native",
          heading: "scan",
          listItem: "scan",
          markdownLink: "scan"
        },
        CAe = (0, et.v5)("agent.turn.final_assistant_message_ux_stats.pattern_duration_ms", {
          description: "Duration of one final-assistant-message UX stats pattern counter",
          labelNames: ["pattern", "impl", "size_bucket"]
        }),
        IAe = (0, et.v5)("agent.turn.final_assistant_message_ux_stats.duration_ms", {
          description: "Duration of the final-assistant-message UX stats call",
          labelNames: ["size_bucket", "replace_re2js"]
        });
      function AAe(e, t) {
        return t ? EAe[e] : "re2js";
      }
      function PAe(e, t, r, n) {
        const o = performance.now();
        try {
          return n();
        } finally {
          e.push({
            pattern: t,
            impl: AAe(t, r),
            durationMs: performance.now() - o
          });
        }
      }
      function MAe(e, t) {
        const r = t.sizeBucket;
        for (const n of t.patterns) CAe.histogram(e, n.durationMs, {
          pattern: n.pattern,
          impl: n.impl,
          size_bucket: r
        });
        IAe.histogram(e, t.totalDurationMs, {
          size_bucket: r,
          replace_re2js: t.replaceRe2js ? "true" : "false"
        });
      }
      const RAe = /[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu,
        OAe = /`[^`\n]+`/g,
        DAe = /[.!?](?:[ \t\n\f\r]|$)/g;
      function NAe(e, t) {
        e.lastIndex = 0;
        let r = 0;
        for (; null !== e.exec(t);) r += 1;
        return r;
      }
      function FAe(e) {
        return 32 === e || 10 === e || 9 === e || 13 === e || 12 === e;
      }
      function LAe(e, t) {
        const r = e.indexOf("\n", t);
        return r < 0 ? -1 : r + 1;
      }
      function UAe(e, t, r) {
        let n = t,
          o = 0;
        for (; o < 3 && n < r && FAe(e.charCodeAt(n));) n += 1, o += 1;
        if (n >= r || 35 !== e.charCodeAt(n)) return -1;
        let s = 0;
        for (; s < 6 && n < r && 35 === e.charCodeAt(n);) n += 1, s += 1;
        if (n < r && 35 === e.charCodeAt(n)) return -1;
        if (n >= r || !FAe(e.charCodeAt(n))) return -1;
        do {
          n += 1;
        } while (n < r && FAe(e.charCodeAt(n)));
        return n >= r ? -1 : function (e, t, r) {
          const n = e.charCodeAt(t);
          if (n >= 55296 && n <= 56319 && t + 1 < r) {
            const r = e.charCodeAt(t + 1);
            if (r >= 56320 && r <= 57343) return t + 2;
          }
          return t + 1;
        }(e, n, r);
      }
      function BAe(e, t, r) {
        for (; t < r && FAe(e.charCodeAt(t));) t += 1;
        return t;
      }
      function $Ae(e, t, r) {
        if (t >= r) return -1;
        const n = e.charCodeAt(t);
        if (45 === n || 42 === n || 43 === n) {
          const n = t + 1;
          return n >= r || !FAe(e.charCodeAt(n)) ? -1 : BAe(e, n + 1, r);
        }
        if (n < 48 || n > 57) return -1;
        let o = t + 1;
        for (; o < r;) {
          const t = e.charCodeAt(o);
          if (t < 48 || t > 57) break;
          o += 1;
        }
        if (o >= r) return -1;
        const s = e.charCodeAt(o);
        return 46 !== s && 41 !== s ? -1 : (o += 1, o >= r || !FAe(e.charCodeAt(o)) ? -1 : BAe(e, o + 1, r));
      }
      function qAe(e, t, r) {
        if (t >= r) return r;
        if (0 === t || 10 === e.charCodeAt(t - 1)) return t;
        const n = e.indexOf("\n", t);
        return n < 0 ? r : n + 1;
      }
      const jAe = (0, dt.h)("@anysphere/agent");
      function JAe(e) {
        const t = e.providerOptions;
        return t?.cursor;
      }
      function zAe(e, t, r) {
        const n = t[t.length - 1];
        if ("user" !== n?.role) return;
        let o = 0;
        for (let e = t.length - 1; e >= 0; e -= 1) {
          const r = t[e];
          if ("user" !== r.role) break;
          yK(r) || (o += 1);
        }
        if (o <= 3) return;
        let s = -1;
        for (let e = t.length - 1; e >= 0; e -= 1) if ("assistant" === t[e].role) {
          s = t.length - 1 - e;
          break;
        }
        const i = t.slice(-12),
          a = i.map(e => e.role),
          l = [],
          c = [];
        for (const e of i) {
          const t = JAe(e);
          void 0 !== t?.messageId && l.push(t.messageId), void 0 !== t?.requestId && c.push(t.requestId);
        }
        const u = new Set(l).size,
          d = new Set(c).size;
        jAe.warn(e, "Turn contains unusually long trailing run of consecutive user messages", {
          trailingConsecutiveUserMessages: o,
          threshold: 3,
          totalMessages: t.length,
          invocationId: r,
          distanceToLastAssistant: s,
          tailInspectionWindow: 12,
          tailRoles: a,
          tailCursorMessageIdCount: l.length,
          tailDistinctCursorMessageIdCount: u,
          hasDuplicateTailCursorMessageIds: u < l.length,
          tailCursorRequestIdCount: c.length,
          tailDistinctCursorRequestIdCount: d,
          hasDuplicateTailCursorRequestIds: d < c.length
        });
      }
      var HAe = function (e, t, r) {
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
        WAe = function (e) {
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
      const GAe = (0, dt.h)("@anysphere/agent"),
        YAe = $m({
          name: "single_message_loop_retry"
        }),
        VAe = $m({
          name: "single_message_loop_keep"
        }),
        KAe = 85;
      function ZAe(e) {
        return Math.min(.25 * e, 5e4);
      }
      function XAe({
        usedTokens: e,
        maxTokens: t
      }) {
        return t > 0 && e > t + ZAe(t);
      }
      function QAe(e, t, r) {
        e.catch(e => {
          GAe.error((0, yt.q6)().with(dt._O, r), "Background summarization failed", {
            error: e,
            summarizationMode: "unspecified",
            triggerReason: "unspecified",
            model: t
          });
        });
      }
      function ePe(e) {
        return "parent" === e.alternate ? "same_as_parent" : e.alternate.modelId;
      }
      function tPe(e) {
        return e.filter(e => "assistant" === e.role).length;
      }
      function rPe(e) {
        if ("assistant" === e.role) return "string" == typeof e.content ? e.content : Array.isArray(e.content) ? e.content.map(e => "object" == typeof e && null !== e && "type" in e && "text" === e.type && "text" in e && "string" == typeof e.text ? e.text : "").join("") : "";
      }
      function nPe(e) {
        return e.some(e => "tool" === e.role || "assistant" === e.role && Array.isArray(e.content) && e.content.some(e => "tool-call" === e.type));
      }
      const oPe = ["character_count", "word_count", "line_count", "paragraph_count", "sentence_count", "heading_count", "list_item_count", "code_block_count", "inline_code_count", "link_count"];
      function sPe(e, t) {
        const r = t.matcher(e);
        let n = 0;
        for (; r.find();) n += 1;
        return n;
      }
      function iPe(e, t) {
        if (t.replaceRe2js) return function (e) {
          return NAe(RAe, e);
        }(e);
        const r = t.word;
        if (void 0 === r) throw new Error("word pattern was not compiled");
        return sPe(e, r);
      }
      function aPe(e, t) {
        if (t.replaceRe2js) return function (e) {
          return NAe(OAe, e);
        }(e);
        const r = t.inlineCode;
        if (void 0 === r) throw new Error("inline code pattern was not compiled");
        return sPe(e, r);
      }
      function lPe(e) {
        if (0 === e.length) return 0;
        let t = 1;
        for (let r = 0; r < e.length; r += 1) {
          const n = e[r];
          "\n" === n ? t += 1 : "\r" === n && (t += 1, "\n" === e[r + 1] && (r += 1));
        }
        return t;
      }
      function cPe(e) {
        const t = e.trim();
        if (0 === t.length) return 0;
        let r = 1,
          n = 0,
          o = !1;
        for (let e = 0; e < t.length; e += 1) {
          const s = t[e];
          "\n" === s || "\r" === s ? (n += 1, n >= 2 && !o && (r += 1, o = !0), "\r" === s && "\n" === t[e + 1] && (e += 1)) : hPe(s) || (n = 0, o = !1);
        }
        return r;
      }
      function uPe(e, t, r) {
        const n = e.trim();
        if (0 === n.length) return PAe(r, "sentenceTerminator", t.replaceRe2js, () => 0), 0;
        const o = PAe(r, "sentenceTerminator", t.replaceRe2js, () => function (e, t) {
          if (t.replaceRe2js) return function (e) {
            const t = DAe;
            t.lastIndex = 0;
            let r,
              n = 0;
            for (; null !== (r = t.exec(e));) n += 1, 0 === r[0].length && (t.lastIndex += 1);
            return n;
          }(e);
          const r = t.sentenceTerminator;
          if (void 0 === r) throw new Error("sentence terminator pattern was not compiled");
          return sPe(e, r);
        }(n, t));
        return 0 === o ? 1 : o;
      }
      function dPe(e, t) {
        if (t.replaceRe2js) return function (e) {
          const t = e.length;
          let r = 0,
            n = 0;
          for (; n < t;) {
            const o = UAe(e, n, t),
              s = LAe(e, o >= 0 ? o : n);
            if (o >= 0 && (r += 1), s < 0) break;
            n = s;
          }
          return r;
        }(e);
        const r = t.heading;
        if (void 0 === r) throw new Error("heading pattern was not compiled");
        return sPe(e, r);
      }
      function pPe(e, t) {
        if (t.replaceRe2js) return function (e) {
          const t = e.length;
          let r = 0,
            n = 0;
          for (; n < t;) {
            const o = BAe(e, n, t),
              s = $Ae(e, o, t);
            if (s >= 0) r += 1, n = qAe(e, s, t);else {
              const r = e.indexOf("\n", o);
              n = r < 0 ? t : r + 1;
            }
          }
          return r;
        }(e);
        const r = t.listItem;
        if (void 0 === r) throw new Error("list item pattern was not compiled");
        return sPe(e, r);
      }
      function hPe(e) {
        return 0 === e.trim().length;
      }
      function mPe(e) {
        const t = e.trimStart();
        return t.startsWith("```") ? "```" : t.startsWith("~~~") ? "~~~" : void 0;
      }
      function fPe(e, t) {
        let r = t;
        for (; r < e.length && "\n" !== e[r] && "\r" !== e[r];) r += 1;
        let n = r;
        return n < e.length && ("\r" === e[n] && "\n" === e[n + 1] ? n += 2 : n += 1), {
          line: e.slice(t, r),
          lineWithEnding: e.slice(t, n),
          nextIndex: n
        };
      }
      function gPe(e, t) {
        const r = performance.now(),
          n = [],
          o = function (e) {
            return {
              word: e ? void 0 : b2.compile("[\\p{L}\\p{N}]+(?:['-][\\p{L}\\p{N}]+)*"),
              sentenceTerminator: e ? void 0 : b2.compile("[.!?](?:\\s|$)"),
              heading: e ? void 0 : b2.compile("^\\s{0,3}#{1,6}\\s+\\S", b2.MULTILINE),
              listItem: e ? void 0 : b2.compile("^\\s*(?:[-*+]\\s+|\\d+[.)]\\s+)", b2.MULTILINE),
              inlineCode: e ? void 0 : b2.compile("`[^`\\n]+`"),
              markdownLink: e ? void 0 : b2.compile("\\[[^\\]\\n]+\\]\\([^)]+\\)"),
              replaceRe2js: e
            };
          }(t),
          {
            count: s,
            textWithoutFencedCodeBlocks: i
          } = function (e) {
            let t,
              r = 0,
              n = "",
              o = "";
            for (let s = 0; s < e.length;) {
              const {
                line: i,
                lineWithEnding: a,
                nextIndex: l
              } = fPe(e, s);
              s = l;
              const c = mPe(i);
              void 0 !== t ? (o += a, c === t && (r += 1, n += "\n", t = void 0, o = "")) : void 0 === c ? n += a : (t = c, o = a);
            }
            return void 0 !== t && (n += o), {
              count: r,
              textWithoutFencedCodeBlocks: n
            };
          }(e),
          a = {
            character_count: e.length,
            word_count: PAe(n, "word", t, () => iPe(e, o)),
            line_count: lPe(e),
            paragraph_count: cPe(e),
            sentence_count: uPe(e, o, n),
            heading_count: PAe(n, "heading", t, () => dPe(i, o)),
            list_item_count: PAe(n, "listItem", t, () => pPe(i, o)),
            code_block_count: s,
            inline_code_count: PAe(n, "inlineCode", t, () => aPe(i, o)),
            link_count: PAe(n, "markdownLink", t, () => function (e, t) {
              if (t.replaceRe2js) return function (e) {
                const t = e.length;
                if (t < 6) return 0;
                let r = 0,
                  n = 0,
                  o = t + 1,
                  s = -1,
                  i = -2,
                  a = -1,
                  l = -2;
                const c = t => {
                    if (s >= 0 && t >= s && (i < 0 || t <= i)) return i;
                    const r = e.indexOf("]", t);
                    return s = t, i = r, r;
                  },
                  u = t => {
                    if (a >= 0 && t >= a && (l < 0 || t <= l)) return l;
                    const r = e.indexOf("\n", t);
                    return a = t, l = r, r;
                  };
                for (; n < t;) {
                  const s = e.indexOf("[", n);
                  if (s < 0) break;
                  const i = c(s + 1),
                    a = u(s + 1);
                  if (!(i >= 0 && (a < 0 || i < a))) {
                    n = a < 0 ? t : a + 1;
                    continue;
                  }
                  if (i === s + 1) {
                    n = i;
                    continue;
                  }
                  if (i + 1 >= t || 40 !== e.charCodeAt(i + 1)) {
                    n = i + 1;
                    continue;
                  }
                  const l = i + 2;
                  if (l >= t || l >= o) {
                    n = l > t ? t : l;
                    continue;
                  }
                  const d = e.indexOf(")", l);
                  d < 0 ? (o = l, n = l) : d !== l ? (r += 1, n = d + 1) : n = i + 1;
                }
                return r;
              }(e);
              const r = t.markdownLink;
              if (void 0 === r) throw new Error("markdown link pattern was not compiled");
              return sPe(e, r);
            }(i, o))
          };
        return {
          stats: a,
          timings: {
            sizeBucket: (l = e.length, l < TAe ? "lt_1kb" : l < 10240 ? "1kb_10kb" : l < 102400 ? "10kb_100kb" : "gte_100kb"),
            replaceRe2js: t,
            totalDurationMs: performance.now() - r,
            patterns: n
          }
        };
        var l;
      }
      function yPe(e, t) {
        const r = e.at(-1);
        if (void 0 === r) return;
        const n = rPe(r);
        return void 0 !== n ? gPe(n, !0 === t?.replaceRe2js) : void 0;
      }
      function vPe(e) {
        const t = e.at(-1);
        if (void 0 !== t) return rPe(t)?.length;
      }
      function wPe(e, t) {
        for (const r of e) if (Array.isArray(r.content)) for (const e of r.content) {
          if (("tool-call" === e.type || "tool-result" === e.type) && "Reflect" === e.toolName) return !0;
          if ("tool-call" === e.type && "REFLECT_GENERAL" === t.resolveToolCallIdentity({
            toolName: e.toolName,
            args: e.args
          })?.toolIdentifier) return !0;
        }
        return !1;
      }
      async function bPe(e, t, r, n) {
        switch (n.type) {
          case "setActiveBranchName":
            t.setActiveBranchName(n.branchName);
            break;
          case "persistSubagentState":
            await t.ensureSubagentStatesLoaded(e), t.persistSubagentState(e, n.subagentId, n.subagentType, n.state);
            break;
          case "setPlan":
            t.setPlan(void 0 === n.plan ? void 0 : qz(n.plan, t.getPrivacyMode()));
            break;
          case "setMode":
            t.setMode(n.mode);
            break;
          case "setTodos":
            t.setTodos(n.todos.map(e => aS(e, t.getPrivacyMode())));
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
            "askQuestionToolCall" !== n.toolCall.tool.case && "mcpAuthToolCall" !== n.toolCall.tool.case || void 0 === n.toolCallId || void 0 === r.upsertToolCall ? r.recordToolCall(_j(n.toolCall, t.getPrivacyMode()), n.toolCallId) : await r.upsertToolCall(e, _j(n.toolCall, t.getPrivacyMode()), n.toolCallId);
            break;
          case "recordReadPath":
            t.recordReadPath(Sr(n.path));
            break;
          case "markAskQuestionCompleted":
            "function" == typeof t.markAskQuestionCompleted && t.markAskQuestionCompleted(n.originalToolCallId);
            break;
          default:
            throw new Error(`Unhandled conversation state op: ${n}`);
        }
      }
      const _Pe = (0, et.Pu)("agent.step.count", {
          description: "The number of steps taken by the agent"
        }),
        SPe = (0, et.Pu)("agent.store.conflict_barrier", {
          description: "Local-sync conflict turn-end barrier outcomes",
          labelNames: ["outcome", "timed_out"]
        }),
        xPe = (0, et.Pu)("agent.context_injection.idle_sample_preempted", {
          description: "Model samples abandoned for a pending steer before any tool call or visible text",
          labelNames: ["phase"]
        }),
        kPe = (0, et.v5)("agent.context_injection.idle_sample_preempted_after_ms", {
          description: "Sample age (ms since the model request was sent) when a steer preempted it"
        }),
        TPe = (0, et.v5)("agent.ttft.firstStepSetupMs", {
          description: "Time from runStep entry to executeToolStream call (tool generation, message preparation) on the first step only"
        }),
        EPe = (0, et.v5)("agent.turn.duration_ms", {
          description: "Duration of agent turn execution in milliseconds"
        }),
        CPe = (0, et.Pu)("agent.turn.result", {
          description: "Result status of agent turn execution",
          labelNames: ["outcome", "error_class", "newConversation", "isauto", "ispremium", "isanysphereteam", "isuserapikey", "issubagent", "autoroutingreason"]
        }),
        IPe = (0, et.v5)("agent.turn.tool_calls", {
          description: "Total number of tool calls executed in a turn",
          labelNames: ["outcome", "clientversion", "clienttype", "sdkflavor", "user.is_dev"]
        }),
        APe = (0, et.v5)("agent.turn.final_assistant_message_chars", {
          description: "Character count of the final assistant message when a turn completes"
        }),
        PPe = (0, et.v5)("agent.turn.final_assistant_message_ux_stats", {
          description: "UX stats for the final assistant message when a turn completes",
          labelNames: ["stat"]
        }),
        MPe = (0, et.v5)("agent.unified_handler_number_of_tool_calls", {
          description: "Number of tool calls in unified handler",
          labelNames: ["model", "hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
        }),
        RPe = (0, et.Pu)("agent.turn.unfinished_todos", {
          description: "Number of unfinished todos at the end of a turn"
        }),
        OPe = (0, et.Pu)("nal.empty_response.retry_classification", {
          description: "Retry classification for empty model responses",
          labelNames: ["retryAction", "didRetry"]
        }),
        DPe = (0, et.Pu)("nal.project_send_message_missing_after_reminder", {
          description: "A root Project coordinator stopped without SendMessage after the request's reminder to call it",
          labelNames: ["awaitingMessageSenderAnswer", "keepsResponse"]
        }),
        NPe = (0, et.Pu)("nal.loop.retry_outcome", {
          description: "Outcome of the NAL single-message loop in-step retry (observe only)",
          labelNames: ["outcome", "loop_kind", "looped_again_action"]
        }),
        FPe = (0, et.Pu)("nal.provider_decode_error.retry_outcome", {
          description: "Outcome of the one-shot step retry after a provider output-decode error",
          labelNames: ["outcome"]
        });
      function LPe(e, t) {
        FPe.increment(e, 1, {
          outcome: t
        });
      }
      function UPe(e, t) {
        return void 0 !== t && !0 !== t.didRetryAfterProviderDecodeError && (t.retryLoopIteration ?? 0) < WPe - 1 && gd(e) && function (e) {
          return e instanceof Error && dTe.has(e);
        }(e);
      }
      function BPe(e, t) {
        return !0 === t?.didRetryAfterProviderDecodeError ? e.with(Yc, !0) : e;
      }
      function $Pe(e, t) {
        return {
          ...e,
          responseAction: "observe",
          reporting: {
            kind: "privacy_safe",
            onDetection: r => {
              const {
                loopKind: n
              } = r;
              var o;
              "single_message_retry" === r.candidateMitigation && (o = n, kf.has(o)) && t({
                ...r,
                loopKind: n
              }), e.reporting?.onDetection(r);
            },
            onMitigation: e.reporting?.onMitigation
          }
        };
      }
      function qPe(e, t) {
        const r = e.trim();
        return r === t.id || t.kind === X.KU$.MAIN_BOT && "mainBot" === r;
      }
      class jPe extends Error {
        constructor(e, t, r, n) {
          super(`Empty model response, retry action: ${e}`), this.name = "EmptyResponseRetryError", this.retryAction = e, this.needsContinuationMessage = t, this.continuationMessage = r, this.stoppedStep = n;
        }
      }
      class JPe extends Error {
        constructor(e, t) {
          super("Failed to run step, exceeded max retries", t), this.reason = e, this.isStepRetriesExhausted = !0, this.name = "StepRetriesExhaustedError";
        }
      }
      class zPe extends Error {
        constructor(e, t) {
          super("Reached maximum number of steps before turn ended (possible looping?)", t), this.maxSteps = e, this.name = "MaxStepsReachedError";
        }
      }
      function HPe(e) {
        return e instanceof qY || e instanceof Ke || bG(e) ? "tool" : e instanceof Mh || e instanceof JPe || e instanceof jPe || e instanceof jc || e instanceof Jc ? "backend" : "loop";
      }
      const WPe = 5;
      function GPe(e) {
        for (const t of e) if ("assistant" === t.role) if ("string" == typeof t.content) {
          if (t.content.trim().length > 0) return !1;
        } else for (const e of t.content) if ("text" === e.type && (e.text?.trim().length ?? 0) > 0) return !1;
        return !0;
      }
      function YPe(e) {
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
      const VPe = (0, et.v5)("tool_call.args.output_tokens", {
          description: "Output tokens for tool call arguments",
          labelNames: ["toolCallName"]
        }),
        KPe = (0, et.v5)("tool_call.args.cache_write_tokens", {
          description: "Cache write tokens for tool call arguments",
          labelNames: ["toolCallName"]
        }),
        ZPe = (0, et.v5)("tool_call.result.input_tokens", {
          description: "Input tokens for tool call result",
          labelNames: ["toolCallName"]
        }),
        XPe = (0, et.v5)("tool_call.result.cached_read_tokens", {
          description: "Cached read tokens for tool call result",
          labelNames: ["toolCallName"]
        }),
        QPe = (0, et.v5)("agent.unified_handler.model_invocation.number_of_parallel_tool_calls", {
          description: "Number of parallel tool calls in a model invocation",
          labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName"]
        }),
        eMe = (0, et.v5)("agent.unified_handler.model_invocation.number_of_parallel_tool_calls_with_at_least_one_call", {
          description: "Number of parallel tool calls in a model invocation when there is at least one call",
          labelNames: ["hasFailedToolCalls", "hasUnexpectedToolCallErrors", "success", "errorName", "clientversion", "clienttype", "user.is_dev"]
        });