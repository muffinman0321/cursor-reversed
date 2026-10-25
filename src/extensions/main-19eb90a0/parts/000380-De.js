function De({
        prompt: e,
        tools: t
      }) {
        if (null == e.prompt && null == e.messages) throw new n.M3({
          prompt: e,
          message: "prompt or messages must be defined"
        });
        if (null != e.prompt && null != e.messages) throw new n.M3({
          prompt: e,
          message: "prompt and messages cannot be defined at the same time"
        });
        if (null != e.system && "string" != typeof e.system) throw new n.M3({
          prompt: e,
          message: "system must be a string"
        });
        if (null != e.prompt) {
          if ("string" != typeof e.prompt) throw new n.M3({
            prompt: e,
            message: "prompt must be a string"
          });
          return {
            type: "prompt",
            system: e.system,
            messages: [{
              role: "user",
              content: e.prompt
            }]
          };
        }
        if (null != e.messages) {
          const r = function (e) {
              if (!Array.isArray(e)) throw new n.M3({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received non-array value: ${JSON.stringify(e)}`].join("\n"),
                cause: e
              });
              if (0 === e.length) return "messages";
              const t = e.map(Ne);
              if (t.some(e => "has-ui-specific-parts" === e)) return "ui-messages";
              const r = t.findIndex(e => "has-core-specific-parts" !== e && "message" !== e);
              if (-1 === r) return "messages";
              throw new n.M3({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received message of type: "${t[r]}" at index ${r}`, `messages[${r}]: ${JSON.stringify(e[r])}`].join("\n"),
                cause: e
              });
            }(e.messages),
            o = "ui-messages" === r ? function (e, t) {
              var r, n;
              const s = null != (r = null == t ? void 0 : t.tools) ? r : {},
                o = [];
              for (let t = 0; t < e.length; t++) {
                const r = e[t],
                  i = t === e.length - 1,
                  {
                    role: a,
                    content: c,
                    experimental_attachments: l
                  } = r;
                switch (a) {
                  case "system":
                    o.push({
                      role: "system",
                      content: c
                    });
                    break;
                  case "user":
                    if (null == r.parts) o.push({
                      role: "user",
                      content: l ? [{
                        type: "text",
                        text: c
                      }, ...ge(l)] : c
                    });else {
                      const e = r.parts.filter(e => "text" === e.type).map(e => ({
                        type: "text",
                        text: e.text
                      }));
                      o.push({
                        role: "user",
                        content: l ? [...e, ...ge(l)] : e
                      });
                    }
                    break;
                  case "assistant":
                    {
                      if (null != r.parts) {
                        let e = function () {
                            const e = [];
                            for (const t of a) switch (t.type) {
                              case "file":
                              case "text":
                                e.push(t);
                                break;
                              case "reasoning":
                                for (const r of t.details) switch (r.type) {
                                  case "text":
                                    e.push({
                                      type: "reasoning",
                                      text: r.text,
                                      signature: r.signature
                                    });
                                    break;
                                  case "redacted":
                                    e.push({
                                      type: "redacted-reasoning",
                                      data: r.data
                                    });
                                }
                                break;
                              case "tool-invocation":
                                e.push({
                                  type: "tool-call",
                                  toolCallId: t.toolInvocation.toolCallId,
                                  toolName: t.toolInvocation.toolName,
                                  args: t.toolInvocation.args
                                });
                                break;
                              default:
                                throw new Error(`Unsupported part: ${t}`);
                            }
                            o.push({
                              role: "assistant",
                              content: e
                            });
                            const n = a.filter(e => "tool-invocation" === e.type).map(e => e.toolInvocation);
                            n.length > 0 && o.push({
                              role: "tool",
                              content: n.map(e => {
                                if (!("result" in e)) throw new be({
                                  originalMessage: r,
                                  message: "ToolInvocation must have a result: " + JSON.stringify(e)
                                });
                                const {
                                    toolCallId: t,
                                    toolName: n,
                                    result: o
                                  } = e,
                                  i = s[n];
                                return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: i.experimental_toToolResultContent(o),
                                  experimental_content: i.experimental_toToolResultContent(o)
                                } : {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: o
                                };
                              })
                            }), a = [], i = !1, t++;
                          },
                          t = 0,
                          i = !1,
                          a = [];
                        for (const s of r.parts) switch (s.type) {
                          case "text":
                            i && e(), a.push(s);
                            break;
                          case "file":
                          case "reasoning":
                            a.push(s);
                            break;
                          case "tool-invocation":
                            (null != (n = s.toolInvocation.step) ? n : 0) !== t && e(), a.push(s), i = !0;
                        }
                        e();
                        break;
                      }
                      const e = r.toolInvocations;
                      if (null == e || 0 === e.length) {
                        o.push({
                          role: "assistant",
                          content: c
                        });
                        break;
                      }
                      const t = e.reduce((e, t) => {
                        var r;
                        return Math.max(e, null != (r = t.step) ? r : 0);
                      }, 0);
                      for (let n = 0; n <= t; n++) {
                        const t = e.filter(e => {
                          var t;
                          return (null != (t = e.step) ? t : 0) === n;
                        });
                        0 !== t.length && (o.push({
                          role: "assistant",
                          content: [...(i && c && 0 === n ? [{
                            type: "text",
                            text: c
                          }] : []), ...t.map(({
                            toolCallId: e,
                            toolName: t,
                            args: r
                          }) => ({
                            type: "tool-call",
                            toolCallId: e,
                            toolName: t,
                            args: r
                          }))]
                        }), o.push({
                          role: "tool",
                          content: t.map(e => {
                            if (!("result" in e)) throw new be({
                              originalMessage: r,
                              message: "ToolInvocation must have a result: " + JSON.stringify(e)
                            });
                            const {
                                toolCallId: t,
                                toolName: n,
                                result: o
                              } = e,
                              i = s[n];
                            return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: i.experimental_toToolResultContent(o),
                              experimental_content: i.experimental_toToolResultContent(o)
                            } : {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: o
                            };
                          })
                        }));
                      }
                      c && !i && o.push({
                        role: "assistant",
                        content: c
                      });
                      break;
                    }
                  case "data":
                    break;
                  default:
                    throw new be({
                      originalMessage: r,
                      message: `Unsupported role: ${a}`
                    });
                }
              }
              return o;
            }(e.messages, {
              tools: t
            }) : e.messages;
          if (0 === o.length) throw new n.M3({
            prompt: e,
            message: "messages must not be empty"
          });
          const a = (0, s.ZZ)({
            value: o,
            schema: i.YO(Oe)
          });
          if (!a.success) throw new n.M3({
            prompt: e,
            message: ["message must be a CoreMessage or a UI message", `Validation error: ${a.error.message}`].join("\n"),
            cause: a.error
          });
          return {
            type: "messages",
            messages: o,
            system: e.system
          };
        }
        throw new Error("unreachable");
      }
      function Ne(e) {
        return "object" == typeof e && null !== e && ("function" === e.role || "data" === e.role || "toolInvocations" in e || "parts" in e || "experimental_attachments" in e) ? "has-ui-specific-parts" : "object" == typeof e && null !== e && "content" in e && (Array.isArray(e.content) || "experimental_providerMetadata" in e || "providerOptions" in e) ? "has-core-specific-parts" : "object" == typeof e && null !== e && "role" in e && "content" in e && "string" == typeof e.content && ["system", "user", "assistant", "tool"].includes(e.role) ? "message" : "other";
      }
      function Ue({
        promptTokens: e,
        completionTokens: t
      }) {
        return {
          promptTokens: e,
          completionTokens: t,
          totalTokens: e + t
        };
      }
      function Fe(e, t) {
        return {
          promptTokens: e.promptTokens + t.promptTokens,
          completionTokens: e.completionTokens + t.completionTokens,
          totalTokens: e.totalTokens + t.totalTokens
        };
      }
      function $e({
        prompt: e,
        schema: t,
        schemaPrefix: r = null != t ? "JSON schema:" : void 0,
        schemaSuffix: n = null != t ? "You MUST answer with a JSON object that matches the JSON schema above." : "You MUST answer with JSON."
      }) {
        return [null != e && e.length > 0 ? e : void 0, null != e && e.length > 0 ? "" : void 0, r, null != t ? JSON.stringify(t) : void 0, n].filter(e => null != e).join("\n");
      }
      function Le(e) {
        const t = e.pipeThrough(new TransformStream());
        return t[Symbol.asyncIterator] = () => {
          const e = t.getReader();
          return {
            async next() {
              const {
                done: t,
                value: r
              } = await e.read();
              return t ? {
                done: !0,
                value: void 0
              } : {
                done: !1,
                value: r
              };
            }
          };
        }, t;
      }
      function je(e) {
        const t = e.map(e => ({
          ...e,
          content: "string" == typeof e.content ? e.content : e.content.map(Ge)
        }));
        return JSON.stringify(t);
      }
      function Ge(e) {
        return "image" === e.type ? {
          ...e,
          image: e.image instanceof Uint8Array ? ie(e.image) : e.image
        } : e;
      }
      (0, s.hK)({
        prefix: "aiobj",
        size: 24
      });
      var ze = class {
        constructor() {
          this.status = {
            type: "pending"
          }, this._resolve = void 0, this._reject = void 0;
        }
        get value() {
          return this.promise || (this.promise = new Promise((e, t) => {
            "resolved" === this.status.type ? e(this.status.value) : "rejected" === this.status.type && t(this.status.error), this._resolve = e, this._reject = t;
          })), this.promise;
        }
        resolve(e) {
          var t;
          this.status = {
            type: "resolved",
            value: e
          }, this.promise && (null == (t = this._resolve) || t.call(this, e));
        }
        reject(e) {
          var t;
          this.status = {
            type: "rejected",
            error: e
          }, this.promise && (null == (t = this._reject) || t.call(this, e));
        }
      };
      function He() {
        let e, t;
        return {
          promise: new Promise((r, n) => {
            e = r, t = n;
          }),
          resolve: e,
          reject: t
        };
      }
      function We() {
        let e = [],
          t = null,
          r = !1,
          n = He();
        const s = async () => {
          if (r && 0 === e.length) null == t || t.close();else {
            if (0 === e.length) return n = He(), await n.promise, s();
            try {
              const {
                value: n,
                done: o
              } = await e[0].read();
              o ? (e.shift(), e.length > 0 ? await s() : r && (null == t || t.close())) : null == t || t.enqueue(n);
            } catch (n) {
              null == t || t.error(n), e.shift(), r && 0 === e.length && (null == t || t.close());
            }
          }
        };
        return {
          stream: new ReadableStream({
            start(e) {
              t = e;
            },
            pull: s,
            async cancel() {
              for (const t of e) await t.cancel();
              e = [], r = !0;
            }
          }),
          addStream: t => {
            if (r) throw new Error("Cannot add inner stream: outer stream is closed");
            e.push(t.getReader()), n.resolve();
          },
          close: () => {
            r = !0, n.resolve(), 0 === e.length && (null == t || t.close());
          },
          terminate: () => {
            r = !0, n.resolve(), e.forEach(e => e.cancel()), e = [], null == t || t.close();
          }
        };
      }
      function Ke() {
        var e, t;
        return null != (t = null == (e = null == globalThis ? void 0 : globalThis.performance) ? void 0 : e.now()) ? t : Date.now();
      }
      (0, s.hK)({
        prefix: "aiobj",
        size: 24
      });
      var Ve,
        Ye = "AI_NoOutputSpecifiedError",
        Ze = `vercel.ai.error.${Ye}`,
        Qe = Symbol.for(Ze),
        Xe = class extends n.bD {
          constructor({
            message: e = "No output specified."
          } = {}) {
            super({
              name: Ye,
              message: e
            }), this[Ve] = !0;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, Ze);
          }
        };
      Ve = Qe;
      var et,
        tt = "AI_ToolExecutionError",
        rt = `vercel.ai.error.${tt}`,
        nt = Symbol.for(rt),
        st = class extends n.bD {
          constructor({
            toolArgs: e,
            toolName: t,
            toolCallId: r,
            cause: s,
            message: o = `Error executing tool ${t}: ${(0, n.u1)(s)}`
          }) {
            super({
              name: tt,
              message: o,
              cause: s
            }), this[et] = !0, this.toolArgs = e, this.toolName = t, this.toolCallId = r;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, rt);
          }
        };
      function ot({
        tools: e,
        toolChoice: t,
        activeTools: r
      }) {
        if (!(null != (n = e) && Object.keys(n).length > 0)) return {
          tools: void 0,
          toolChoice: void 0
        };
        var n;
        return {
          tools: (null != r ? Object.entries(e).filter(([e]) => r.includes(e)) : Object.entries(e)).map(([e, t]) => {
            const r = t.type;
            switch (r) {
              case void 0:
              case "function":
                return {
                  type: "function",
                  name: e,
                  description: t.description,
                  parameters: (0, a.mD)(t.parameters).jsonSchema
                };
              case "provider-defined":
                return {
                  type: "provider-defined",
                  name: e,
                  id: t.id,
                  args: t.args
                };
              default:
                throw new Error(`Unsupported tool type: ${r}`);
            }
          }),
          toolChoice: null == t ? {
            type: "auto"
          } : "string" == typeof t ? {
            type: t
          } : {
            type: "tool",
            toolName: t.toolName
          }
        };
      }
      et = nt;
      var it = /^([\s\S]*?)(\s+)(\S*)$/;
      function at(e) {
        const t = e.match(it);
        return t ? {
          prefix: t[1],
          whitespace: t[2],
          suffix: t[3]
        } : void 0;
      }
      var ct,
        lt = "AI_InvalidToolArgumentsError",
        ut = `vercel.ai.error.${lt}`,
        dt = Symbol.for(ut),
        pt = class extends n.bD {
          constructor({
            toolArgs: e,
            toolName: t,
            cause: r,
            message: s = `Invalid arguments for tool ${t}: ${(0, n.u1)(r)}`
          }) {
            super({
              name: lt,
              message: s,
              cause: r
            }), this[ct] = !0, this.toolArgs = e, this.toolName = t;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, ut);
          }
        };
      ct = dt;
      var mt,
        ht = "AI_NoSuchToolError",
        ft = `vercel.ai.error.${ht}`,
        gt = Symbol.for(ft),
        yt = class extends n.bD {
          constructor({
            toolName: e,
            availableTools: t,
            message: r = `Model tried to call unavailable tool '${e}'. ${void 0 === t ? "No tools are available." : `Available tools: ${t.join(", ")}.`}`
          }) {
            super({
              name: ht,
              message: r
            }), this[mt] = !0, this.toolName = e, this.availableTools = t;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, ft);
          }
        };
      mt = gt;
      var wt,
        vt = "AI_ToolCallRepairError",
        _t = `vercel.ai.error.${vt}`,
        bt = Symbol.for(_t),
        St = class extends n.bD {
          constructor({
            cause: e,
            originalError: t,
            message: r = `Error repairing tool call: ${(0, n.u1)(e)}`
          }) {
            super({
              name: vt,
              message: r,
              cause: e
            }), this[wt] = !0, this.originalError = t;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, _t);
          }
        };
      async function kt({
        toolCall: e,
        tools: t,
        repairToolCall: r,
        system: n,
        messages: s
      }) {
        if (null == t) throw new yt({
          toolName: e.toolName
        });
        try {
          return await It({
            toolCall: e,
            tools: t
          });
        } catch (o) {
          if (null == r || !yt.isInstance(o) && !pt.isInstance(o)) throw o;
          let i = null;
          try {
            i = await r({
              toolCall: e,
              tools: t,
              parameterSchema: ({
                toolName: e
              }) => (0, a.mD)(t[e].parameters).jsonSchema,
              system: n,
              messages: s,
              error: o
            });
          } catch (e) {
            throw new St({
              cause: e,
              originalError: o
            });
          }
          if (null == i) throw o;
          return await It({
            toolCall: i,
            tools: t
          });
        }
      }
      async function It({
        toolCall: e,
        tools: t
      }) {
        const r = e.toolName,
          n = t[r];
        if (null == n) throw new yt({
          toolName: e.toolName,
          availableTools: Object.keys(t)
        });
        const o = (0, a.mD)(n.parameters),
          i = "" === e.args.trim() ? (0, s.ZZ)({
            value: {},
            schema: o
          }) : (0, s.N8)({
            text: e.args,
            schema: o
          });
        if (!1 === i.success) throw new pt({
          toolName: r,
          toolArgs: e.args,
          cause: i.error
        });
        return {
          type: "tool-call",
          toolCallId: e.toolCallId,
          toolName: r,
          args: i.value
        };
      }
      function xt(e) {
        const t = e.filter(e => "text" === e.type).map(e => e.text).join("");
        return t.length > 0 ? t : void 0;
      }
      function Et({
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
      wt = bt;
      (0, s.hK)({
        prefix: "aitxt",
        size: 24
      }), (0, s.hK)({
        prefix: "msg",
        size: 24
      });
      l({}, {
        object: () => Ot,
        text: () => qt
      });
      var Ct,
        Tt = "AI_InvalidStreamPartError",
        Pt = `vercel.ai.error.${Tt}`,
        At = Symbol.for(Pt),
        Jt = class extends n.bD {
          constructor({
            chunk: e,
            message: t
          }) {
            super({
              name: Tt,
              message: t
            }), this[Ct] = !0, this.chunk = e;
          }
          static isInstance(e) {
            return n.bD.hasMarker(e, Pt);
          }
        };
      Ct = At;
      var Rt,
        Bt = "vercel.ai.error.AI_MCPClientError",
        Mt = Symbol.for(Bt);
      n.bD;
      Rt = Mt;
      var qt = () => ({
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
        Ot = ({
          schema: e
        }) => {
          const t = (0, a.mD)(e);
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
            }) => r.supportsStructuredOutputs ? e : $e({
              prompt: e,
              schema: t.jsonSchema
            }),
            parsePartial({
              text: e
            }) {
              const t = (0, a.d1)(e);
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
              const n = (0, s.N8)({
                text: e
              });
              if (!n.success) throw new W({
                message: "No object generated: could not parse the response.",
                cause: n.error,
                text: e,
                response: r.response,
                usage: r.usage,
                finishReason: r.finishReason
              });
              const o = (0, s.ZZ)({
                value: n.value,
                schema: t
              });
              if (!o.success) throw new W({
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
      function Dt(e) {
        return void 0 === e ? [] : Array.isArray(e) ? e : [e];
      }
      function Nt(e, t) {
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
      var Ut = (0, s.hK)({
          prefix: "aitxt",
          size: 24
        }),
        Ft = (0, s.hK)({
          prefix: "msg",
          size: 24
        });
      function $t({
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
        experimental_generateMessageId: u = Ft,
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
        onStepFinish: I,
        _internal: {
          now: x = Ke,
          generateId: E = Ut,
          currentDate: C = () => new Date()
        } = {},
        ...T
      }) {
        return new Lt({
          model: e,
          telemetry: m,
          headers: c,
          settings: T,
          maxRetries: i,
          abortSignal: a,
          system: n,
          prompt: s,
          messages: o,
          tools: t,
          toolChoice: r,
          toolCallStreaming: y,
          transforms: Dt(_),
          activeTools: w,
          repairToolCall: v,
          maxSteps: l,
          output: d,
          continueSteps: p,
          providerOptions: f,
          onChunk: b,
          onError: S,
          onFinish: k,
          onStepFinish: I,
          now: x,
          currentDate: C,
          generateId: E,
          generateMessageId: u
        });
      }