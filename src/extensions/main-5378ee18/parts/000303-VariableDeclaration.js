var wNe = function (e, t, r) {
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
        bNe = function (e) {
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
      const _Ne = (0, dt.h)("@anysphere/agent:user-message-action");
      function SNe(e, t) {
        const r = t.simulatedMessageMetadata?.interactionResponse,
          n = r?.response?.result;
        if (!0 !== t.isSimulatedMsg || t.simulatedMsgReason !== X.c_h.INTERACTION_RESPONSE || void 0 === r || "" === r.interactionId || "askQuestionInteractionResponse" !== n?.case) return;
        const o = n.value.result;
        if ("rejected" === o?.result.case) e.set(r.interactionId, o);else if ("success" === o?.result.case) {
          const t = o.result.value.answers,
            n = o._privacyMode,
            s = new Set(t.map(e => e.questionId)),
            i = [...new Set(r.skippedQuestionIds)].filter(e => !s.has(e)).map(e => function (e, t) {
              return {
                questionId: "",
                selectedOptionIds: [],
                freeformText: br("", Vt.CODE, "freeform_text", e),
                ...t,
                _privacyMode: e
              };
            }(n, {
              questionId: e
            }));
          e.set(r.interactionId, 0 === i.length ? o : function (e, t) {
            return {
              result: {
                case: void 0,
                value: void 0
              },
              ...t,
              _privacyMode: e
            };
          }(n, {
            result: {
              case: "success",
              value: Mg(n, {
                answers: [...t, ...i]
              })
            }
          }));
        }
      }
      function xNe(e, t, r) {
        try {
          t?.(r);
        } catch (t) {
          _Ne.warn(e, "Failed to record initial checkpoint outcome", {
            error: t
          });
        }
      }
      const kNe = (0, et.v5)("agent.ttft.conversationInitMs", {
        description: "Time for initializeConversation (system prompt, rules, turn creation)"
      });
      function TNe(e, t) {
        kNe.histogram(e, t), e.get(xm)?.(t);
      }
      const ENe = (0, et.v5)("agent.ttft.getRequestContextMs", {
          description: "Time to resolve the request context (may call executor)"
        }),
        CNe = (0, et.v5)("agent.ttft.prependedMessagesMs", {
          description: "Time to process prepended user messages (sendUpdate + createAgentTurn per message)",
          labelNames: ["count"]
        }),
        INe = (0, et.v5)("agent.ttft.systemPromptGenerationMs", {
          description: "Time for system prompt generation, UserInfo, tool generation, and message assembly"
        }),
        ANe = (0, et.v5)("agent.ttft.createMainTurnMs", {
          description: "Time for the main stateHandler.createAgentTurn call (includes processSelectedContext)",
          labelNames: ["overlap_pre_turn_state_snapshot"]
        }),
        PNe = (0, et.v5)("agent.ttft.postTurnStateMs", {
          description: "Time for optional computeNewStructure + onStateUpdate after turn creation"
        });
      function MNe(e) {
        const t = e[0];
        if ("user" === t?.role) return vbe(t.providerOptions?.cursor?.userInfoSummarizationEpoch);
      }
      function RNe(e) {
        const t = e[0];
        if ("user" !== t?.role) return;
        const r = t.providerOptions?.cursor?.userInfoTeamRulesFingerprint;
        return "string" == typeof r ? r : void 0;
      }
      function ONe(e) {
        const t = e[0];
        if ("user" !== t?.role) return;
        const r = t.providerOptions?.cursor?.userInfoAgentSkillsFingerprint;
        return "string" == typeof r ? r : void 0;
      }
      function DNe(e) {
        return e?.match(/<memory_context>[\s\S]*?<\/memory_context>/u)?.[0];
      }
      function NNe(e) {
        const t = /^data:image\/[^;,]+;base64,(.*)$/iu.exec(e);
        return t?.[1];
      }
      function FNe(e) {
        const t = [];
        for (const o of e) switch (o.content.case) {
          case "text":
            t.push({
              type: "text",
              text: o.content.value.text
            });
            break;
          case "image":
            t.push({
              type: "image",
              image: (r = o.content.value.data, n = o.content.value.mimeType, void 0 !== NNe(r) || void 0 === n ? r : `data:${n};base64,${r}`),
              mimeType: o.content.value.mimeType
            });
            break;
          case void 0:
            break;
          default:
            return o.content;
        }
        var r, n;
        return t;
      }
      function LNe(e) {
        const t = [],
          r = [];
        for (const o of e) switch (o.content.case) {
          case "text":
            r.push(o.content.value.text), t.push({
              type: "text",
              text: o.content.value.text
            });
            break;
          case "image":
            t.push({
              type: "image",
              data: (n = o.content.value.data, NNe(n) ?? n),
              mimeType: o.content.value.mimeType
            });
            break;
          case void 0:
            break;
          default:
            return o.content;
        }
        var n;
        return {
          result: r.length > 0 ? r.join("\n") : void 0,
          experimentalContent: t
        };
      }
      function UNe(e) {
        const t = [];
        for (const r of e) switch (r.content.case) {
          case "text":
            t.push({
              type: "text",
              text: r.content.value.text
            });
            break;
          case "reasoning":
            t.push({
              type: "reasoning",
              text: r.content.value.text,
              signature: r.content.value.signature
            });
            break;
          case "redactedReasoning":
            t.push({
              type: "redacted-reasoning",
              data: r.content.value.data
            });
            break;
          case "toolCall":
            t.push({
              type: "tool-call",
              toolCallId: r.content.value.toolCallId,
              toolName: r.content.value.toolName,
              args: JSON.parse(r.content.value.argsJson)
            });
            break;
          case void 0:
            break;
          default:
            return r.content;
        }
        return 0 === t.length ? "" : 1 === t.length && "text" === t[0]?.type ? t[0].text : t;
      }
      function BNe(e, t, r = new Set()) {
        const n = function (e) {
          if (void 0 === e) return [];
          const t = [];
          for (const r of e.messages) switch (r.message.case) {
            case "user":
              t.push({
                role: "user",
                content: FNe(r.message.value.content)
              });
              break;
            case "assistant":
              t.push({
                role: "assistant",
                content: UNe(r.message.value.content)
              });
              break;
            case "tool":
              {
                const {
                    toolCallId: e,
                    toolName: n,
                    content: o,
                    isError: s
                  } = r.message.value,
                  {
                    result: i,
                    experimentalContent: a
                  } = LNe(o);
                t.push({
                  role: "tool",
                  content: [{
                    type: "tool-result",
                    toolCallId: e,
                    toolName: n,
                    result: i,
                    experimental_content: a,
                    ...(void 0 !== s && {
                      isError: s
                    })
                  }]
                });
                break;
              }
            case void 0:
              break;
            default:
              return r.message;
          }
          return t;
        }(void 0 === e ? void 0 : sJ(e, Zt.UNSAFE_ALWAYS_ALLOWED)).filter(e => !function (e, t) {
          return 0 !== t.size && "string" != typeof e.content && e.content.some(e => ("tool-call" === e.type || "tool-result" === e.type) && t.has(e.toolCallId));
        }(e, r));
        return Nr(n, t);
      }
      function $Ne(e) {
        const t = e.providerOptions?.cursor?.pendingToolCallStartedAtMs;
        if ("number" == typeof t && Number.isFinite(t)) return Math.max(0, Date.now() - t);
      }
      function qNe(e) {
        return void 0 !== e ? ` after ${e}ms` : "";
      }
      function jNe(e) {
        const t = (r = e.toolCallId, SOe.get(r));
        var r;
        if (TOe(e.toolCallId), void 0 === t) return "Error: Shell command was interrupted before it completed. It may still be running.";
        const n = qNe(e.elapsedMs);
        if (0 === t.length) return `Error: Shell command was interrupted by the user${n} before it completed.`;
        return `Error: Shell command was interrupted by the user${n} before it completed.\n\n${TZ(t, {
          heading: "Output collected before interruption",
          truncatedSuffix: " (truncated)"
        })}`;
      }
      function JNe(e) {
        switch (e.toolIdentifier) {
          case "AWAIT":
            return function (e) {
              return `Error: Await was interrupted by the user${qNe(e)}.`;
            }(e.elapsedMs);
          case "SHELL":
            return jNe({
              toolCallId: e.toolCallId,
              elapsedMs: e.elapsedMs
            });
          default:
            return `Error: ${e.toolName} was interrupted by the user${qNe(e.elapsedMs)} before it completed.`;
        }
      }
      function zNe(e) {
        if (void 0 === e.resolution) return;
        const t = tJ(e.resolution, Zt.UNSAFE_ALWAYS_ALLOWED).resolution;
        switch (t.case) {
          case "shellResult":
            {
              const r = t.value;
              return r.terminalsFolder ??= e.terminalsFolder, {
                result: CZ(r, {
                  autoBackgroundedForInterruption: !0
                }),
                isError: "success" !== r.result.case
              };
            }
          case "taskResult":
            return {
              result: LDe(t.value),
              isError: "error" === t.value.result.case
            };
          case void 0:
            return;
          default:
            return t;
        }
      }
      function HNe(e, t) {
        return t[e]?.toolIdentifier ?? "other";
      }