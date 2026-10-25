async function Hi({
        toolCall: e,
        tools: t,
        repairToolCall: r,
        system: n,
        messages: s
      }) {
        if (null == t) throw new Li({
          toolName: e.toolName
        });
        try {
          return await Ki({
            toolCall: e,
            tools: t
          });
        } catch (o) {
          if (null == r || !Li.isInstance(o) && !Di.isInstance(o)) throw o;
          let i = null;
          try {
            i = await r({
              toolCall: e,
              tools: t,
              parameterSchema: ({
                toolName: e
              }) => Rs(t[e].parameters).jsonSchema,
              system: n,
              messages: s,
              error: o
            });
          } catch (e) {
            throw new Wi({
              cause: e,
              originalError: o
            });
          }
          if (null == i) throw o;
          return await Ki({
            toolCall: i,
            tools: t
          });
        }
      }
      async function Ki({
        toolCall: e,
        tools: t
      }) {
        const r = e.toolName,
          n = t[r];
        if (null == n) throw new Li({
          toolName: e.toolName,
          availableTools: Object.keys(t)
        });
        const s = Rs(n.parameters),
          o = "" === e.args.trim() ? Zn({
            value: {},
            schema: s
          }) : ts({
            text: e.args,
            schema: s
          });
        if (!1 === o.success) throw new Di({
          toolName: r,
          toolArgs: e.args,
          cause: o.error
        });
        return {
          type: "tool-call",
          toolCallId: e.toolCallId,
          toolName: r,
          args: o.value
        };
      }
      function Vi(e) {
        const t = e.filter(e => "text" === e.type).map(e => e.text).join("");
        return t.length > 0 ? t : void 0;
      }
      function Yi({
        text: e = "",
        files: t,
        reasoning: r,
        tools: n,
        toolCalls: s,
        toolResults: o,
        messageId: i,
        generateMessageId: a
      }) {
        const c = [],
          l = [];
        return r.length > 0 && l.push(...r.map(e => "text" === e.type ? {
          ...e,
          type: "reasoning"
        } : {
          ...e,
          type: "redacted-reasoning"
        })), t.length > 0 && l.push(...t.map(e => ({
          type: "file",
          data: e.base64,
          mimeType: e.mimeType
        }))), e.length > 0 && l.push({
          type: "text",
          text: e
        }), s.length > 0 && l.push(...s), l.length > 0 && c.push({
          role: "assistant",
          content: l,
          id: i
        }), o.length > 0 && c.push({
          role: "tool",
          id: a(),
          content: o.map(e => {
            const t = n[e.toolName];
            return null != (null == t ? void 0 : t.experimental_toToolResultContent) ? {
              type: "tool-result",
              toolCallId: e.toolCallId,
              toolName: e.toolName,
              result: t.experimental_toToolResultContent(e.result),
              experimental_content: t.experimental_toToolResultContent(e.result)
            } : {
              type: "tool-result",
              toolCallId: e.toolCallId,
              toolName: e.toolName,
              result: e.result
            };
          })
        }), c;
      }
      $i = zi;
      Gn({
        prefix: "aitxt",
        size: 24
      }), Gn({
        prefix: "msg",
        size: 24
      });
      Js({}, {
        object: () => oa,
        text: () => sa
      });
      var Qi,
        Xi = "AI_InvalidStreamPartError",
        Zi = `vercel.ai.error.${Xi}`,
        ea = Symbol.for(Zi),
        ta = class extends Cr {
          constructor({
            chunk: e,
            message: t
          }) {
            super({
              name: Xi,
              message: t
            }), this[Qi] = !0, this.chunk = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Zi);
          }
        };
      Qi = ea;
      var ra = "vercel.ai.error.AI_MCPClientError",
        na = Symbol.for(ra);
      var sa = () => ({
          type: "text",
          responseFormat: () => ({
            type: "text"
          }),
          injectIntoSystemPrompt: ({
            system: e
          }) => e,
          parsePartial: ({
            text: e
          }) => ({
            partial: e
          }),
          parseOutput: ({
            text: e
          }) => e
        }),
        oa = ({
          schema: e
        }) => {
          const t = Rs(e);
          return {
            type: "object",
            responseFormat: ({
              model: e
            }) => ({
              type: "json",
              schema: e.supportsStructuredOutputs ? t.jsonSchema : void 0
            }),
            injectIntoSystemPrompt: ({
              system: e,
              model: r
            }) => r.supportsStructuredOutputs ? e : di({
              prompt: e,
              schema: t.jsonSchema
            }),
            parsePartial({
              text: e
            }) {
              const t = Is(e);
              switch (t.state) {
                case "failed-parse":
                case "undefined-input":
                  return;
                case "repaired-parse":
                case "successful-parse":
                  return {
                    partial: t.value
                  };
                default:
                  {
                    const e = t.state;
                    throw new Error(`Unsupported parse state: ${e}`);
                  }
              }
            },
            parseOutput({
              text: e
            }, r) {
              const n = ts({
                text: e
              });
              if (!n.success) throw new yo({
                message: "No object generated: could not parse the response.",
                cause: n.error,
                text: e,
                response: r.response,
                usage: r.usage,
                finishReason: r.finishReason
              });
              const s = Zn({
                value: n.value,
                schema: t
              });
              if (!s.success) throw new yo({
                message: "No object generated: response did not match schema.",
                cause: s.error,
                text: e,
                response: r.response,
                usage: r.usage,
                finishReason: r.finishReason
              });
              return s.value;
            }
          };
        };
      function ia(e) {
        return void 0 === e ? [] : Array.isArray(e) ? e : [e];
      }
      function aa(e, t) {
        const r = e.getReader(),
          n = t.getReader();
        let s,
          o,
          i = !1,
          a = !1;
        async function c(e) {
          try {
            null == s && (s = r.read());
            const t = await s;
            s = void 0, t.done ? e.close() : e.enqueue(t.value);
          } catch (t) {
            e.error(t);
          }
        }
        async function l(e) {
          try {
            null == o && (o = n.read());
            const t = await o;
            o = void 0, t.done ? e.close() : e.enqueue(t.value);
          } catch (t) {
            e.error(t);
          }
        }
        return new ReadableStream({
          async pull(e) {
            try {
              if (i) return void (await l(e));
              if (a) return void (await c(e));
              null == s && (s = r.read()), null == o && (o = n.read());
              const {
                result: t,
                reader: u
              } = await Promise.race([s.then(e => ({
                result: e,
                reader: r
              })), o.then(e => ({
                result: e,
                reader: n
              }))]);
              t.done || e.enqueue(t.value), u === r ? (s = void 0, t.done && (await l(e), i = !0)) : (o = void 0, t.done && (a = !0, await c(e)));
            } catch (t) {
              e.error(t);
            }
          },
          cancel() {
            r.cancel(), n.cancel();
          }
        });
      }
      var ca = Gn({
          prefix: "aitxt",
          size: 24
        }),
        la = Gn({
          prefix: "msg",
          size: 24
        });
      function ua({
        model: e,
        tools: t,
        toolChoice: r,
        system: n,
        prompt: s,
        messages: o,
        maxRetries: i,
        abortSignal: a,
        headers: c,
        maxSteps: l = 1,
        experimental_generateMessageId: u = la,
        experimental_output: d,
        experimental_continueSteps: p = !1,
        experimental_telemetry: m,
        experimental_providerMetadata: h,
        providerOptions: f = h,
        experimental_toolCallStreaming: g = !1,
        toolCallStreaming: y = g,
        experimental_activeTools: w,
        experimental_repairToolCall: v,
        experimental_transform: _,
        onChunk: b,
        onError: S,
        onFinish: k,
        onStepFinish: x,
        _internal: {
          now: E = wi,
          generateId: I = ca,
          currentDate: T = () => new Date()
        } = {},
        ...C
      }) {
        return new da({
          model: e,
          telemetry: m,
          headers: c,
          settings: C,
          maxRetries: i,
          abortSignal: a,
          system: n,
          prompt: s,
          messages: o,
          tools: t,
          toolChoice: r,
          toolCallStreaming: y,
          transforms: ia(_),
          activeTools: w,
          repairToolCall: v,
          maxSteps: l,
          output: d,
          continueSteps: p,
          providerOptions: f,
          onChunk: b,
          onError: S,
          onFinish: k,
          onStepFinish: x,
          now: E,
          currentDate: T,
          generateId: I,
          generateMessageId: u
        });
      }