async function Al({
        toolCall: e,
        tools: t,
        repairToolCall: r,
        system: n,
        messages: o
      }) {
        if (null == t) throw new xl({
          toolName: e.toolName
        });
        try {
          return await Pl({
            toolCall: e,
            tools: t
          });
        } catch (s) {
          if (null == r || !xl.isInstance(s) && !vl.isInstance(s)) throw s;
          let i = null;
          try {
            i = await r({
              toolCall: e,
              tools: t,
              parameterSchema: ({
                toolName: e
              }) => mi(t[e].parameters).jsonSchema,
              system: n,
              messages: o,
              error: s
            });
          } catch (e) {
            throw new Il({
              cause: e,
              originalError: s
            });
          }
          if (null == i) throw s;
          return await Pl({
            toolCall: i,
            tools: t
          });
        }
      }
      async function Pl({
        toolCall: e,
        tools: t
      }) {
        const r = e.toolName,
          n = t[r];
        if (null == n) throw new xl({
          toolName: e.toolName,
          availableTools: Object.keys(t)
        });
        const o = mi(n.parameters),
          s = "" === e.args.trim() ? Qo({
            value: {},
            schema: o
          }) : ts({
            text: e.args,
            schema: o
          });
        if (!1 === s.success) throw new vl({
          toolName: r,
          toolArgs: e.args,
          cause: s.error
        });
        return {
          type: "tool-call",
          toolCallId: e.toolCallId,
          toolName: r,
          args: s.value
        };
      }
      function Ml(e) {
        const t = e.filter(e => "text" === e.type).map(e => e.text).join("");
        return t.length > 0 ? t : void 0;
      }
      function Rl({
        text: e = "",
        files: t,
        reasoning: r,
        tools: n,
        toolCalls: o,
        toolResults: s,
        messageId: i,
        generateMessageId: a
      }) {
        const l = [],
          c = [];
        return r.length > 0 && c.push(...r.map(e => "text" === e.type ? {
          ...e,
          type: "reasoning"
        } : {
          ...e,
          type: "redacted-reasoning"
        })), t.length > 0 && c.push(...t.map(e => ({
          type: "file",
          data: e.base64,
          mimeType: e.mimeType
        }))), e.length > 0 && c.push({
          type: "text",
          text: e
        }), o.length > 0 && c.push(...o), c.length > 0 && l.push({
          role: "assistant",
          content: c,
          id: i
        }), s.length > 0 && l.push({
          role: "tool",
          id: a(),
          content: s.map(e => {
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
        }), l;
      }
      kl = Cl;
      zo({
        prefix: "aitxt",
        size: 24
      }), zo({
        prefix: "msg",
        size: 24
      });
      gi({}, {
        object: () => ql,
        text: () => $l
      });
      var Ol,
        Dl = "AI_InvalidStreamPartError",
        Nl = `vercel.ai.error.${Dl}`,
        Fl = Symbol.for(Nl),
        Ll = class extends In {
          constructor({
            chunk: e,
            message: t
          }) {
            super({
              name: Dl,
              message: t
            }), this[Ol] = !0, this.chunk = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Nl);
          }
        };
      Ol = Fl;
      var Ul = "vercel.ai.error.AI_MCPClientError",
        Bl = Symbol.for(Ul);
      var $l = () => ({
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
        ql = ({
          schema: e
        }) => {
          const t = mi(e);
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
            }) => r.supportsStructuredOutputs ? e : Ga({
              prompt: e,
              schema: t.jsonSchema
            }),
            parsePartial({
              text: e
            }) {
              const t = ci(e);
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
              if (!n.success) throw new Qi({
                message: "No object generated: could not parse the response.",
                cause: n.error,
                text: e,
                response: r.response,
                usage: r.usage,
                finishReason: r.finishReason
              });
              const o = Qo({
                value: n.value,
                schema: t
              });
              if (!o.success) throw new Qi({
                message: "No object generated: response did not match schema.",
                cause: o.error,
                text: e,
                response: r.response,
                usage: r.usage,
                finishReason: r.finishReason
              });
              return o.value;
            }
          };
        };
      function jl(e) {
        return void 0 === e ? [] : Array.isArray(e) ? e : [e];
      }
      function Jl(e, t) {
        const r = e.getReader(),
          n = t.getReader();
        let o,
          s,
          i = !1,
          a = !1;
        async function l(e) {
          try {
            null == o && (o = r.read());
            const t = await o;
            o = void 0, t.done ? e.close() : e.enqueue(t.value);
          } catch (t) {
            e.error(t);
          }
        }
        async function c(e) {
          try {
            null == s && (s = n.read());
            const t = await s;
            s = void 0, t.done ? e.close() : e.enqueue(t.value);
          } catch (t) {
            e.error(t);
          }
        }
        return new ReadableStream({
          async pull(e) {
            try {
              if (i) return void (await c(e));
              if (a) return void (await l(e));
              null == o && (o = r.read()), null == s && (s = n.read());
              const {
                result: t,
                reader: u
              } = await Promise.race([o.then(e => ({
                result: e,
                reader: r
              })), s.then(e => ({
                result: e,
                reader: n
              }))]);
              t.done || e.enqueue(t.value), u === r ? (o = void 0, t.done && (await c(e), i = !0)) : (s = void 0, t.done && (a = !0, await l(e)));
            } catch (t) {
              e.error(t);
            }
          },
          cancel() {
            r.cancel(), n.cancel();
          }
        });
      }
      var zl = zo({
          prefix: "aitxt",
          size: 24
        }),
        Hl = zo({
          prefix: "msg",
          size: 24
        });
      function Wl({
        model: e,
        tools: t,
        toolChoice: r,
        system: n,
        prompt: o,
        messages: s,
        maxRetries: i,
        abortSignal: a,
        headers: l,
        maxSteps: c = 1,
        experimental_generateMessageId: u = Hl,
        experimental_output: d,
        experimental_continueSteps: p = !1,
        experimental_telemetry: h,
        experimental_providerMetadata: m,
        providerOptions: f = m,
        experimental_toolCallStreaming: g = !1,
        toolCallStreaming: y = g,
        experimental_activeTools: v,
        experimental_repairToolCall: w,
        experimental_transform: b,
        onChunk: _,
        onError: S,
        onFinish: x,
        onStepFinish: k,
        _internal: {
          now: T = el,
          generateId: E = zl,
          currentDate: C = () => new Date()
        } = {},
        ...I
      }) {
        return new Gl({
          model: e,
          telemetry: h,
          headers: l,
          settings: I,
          maxRetries: i,
          abortSignal: a,
          system: n,
          prompt: o,
          messages: s,
          tools: t,
          toolChoice: r,
          toolCallStreaming: y,
          transforms: jl(b),
          activeTools: v,
          repairToolCall: w,
          maxSteps: c,
          output: d,
          continueSteps: p,
          providerOptions: f,
          onChunk: _,
          onError: S,
          onFinish: x,
          onStepFinish: k,
          now: T,
          currentDate: C,
          generateId: E,
          generateMessageId: u
        });
      }