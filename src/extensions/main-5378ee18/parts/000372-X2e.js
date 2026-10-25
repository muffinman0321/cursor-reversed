function X2e({
        prompt: e,
        sendReasoning: t,
        warnings: r
      }) {
        var n, o, s, i;
        const a = new Set(),
          l = function (e) {
            const t = [];
            let r;
            for (const n of e) {
              const {
                role: e
              } = n;
              switch (e) {
                case "system":
                  "system" !== (null == r ? void 0 : r.type) && (r = {
                    type: "system",
                    messages: []
                  }, t.push(r)), r.messages.push(n);
                  break;
                case "assistant":
                  "assistant" !== (null == r ? void 0 : r.type) && (r = {
                    type: "assistant",
                    messages: []
                  }, t.push(r)), r.messages.push(n);
                  break;
                case "user":
                case "tool":
                  "user" !== (null == r ? void 0 : r.type) && (r = {
                    type: "user",
                    messages: []
                  }, t.push(r)), r.messages.push(n);
                  break;
                default:
                  throw new Error(`Unsupported role: ${e}`);
              }
            }
            return t;
          }(e);
        let c;
        const u = [];
        function d(e) {
          var t;
          const r = null == e ? void 0 : e.anthropic;
          return null != (t = null == r ? void 0 : r.cacheControl) ? t : null == r ? void 0 : r.cache_control;
        }
        for (let e = 0; e < l.length; e++) {
          const p = l[e],
            h = e === l.length - 1,
            m = p.type;
          switch (m) {
            case "system":
              if (null != c) throw new Uo({
                functionality: "Multiple system messages that are separated by user/assistant messages"
              });
              c = p.messages.map(({
                content: e,
                providerMetadata: t
              }) => ({
                type: "text",
                text: e,
                cache_control: d(t)
              }));
              break;
            case "user":
              {
                const e = [];
                for (const t of p.messages) {
                  const {
                    role: r,
                    content: i
                  } = t;
                  switch (r) {
                    case "user":
                      for (let r = 0; r < i.length; r++) {
                        const s = i[r],
                          l = r === i.length - 1,
                          c = null != (n = d(s.providerMetadata)) ? n : l ? d(t.providerMetadata) : void 0;
                        switch (s.type) {
                          case "text":
                            e.push({
                              type: "text",
                              text: s.text,
                              cache_control: c
                            });
                            break;
                          case "image":
                            e.push({
                              type: "image",
                              source: s.image instanceof URL ? {
                                type: "url",
                                url: s.image.toString()
                              } : {
                                type: "base64",
                                media_type: null != (o = s.mimeType) ? o : "image/jpeg",
                                data: ms(s.image)
                              },
                              cache_control: c
                            });
                            break;
                          case "file":
                            if ("application/pdf" !== s.mimeType) throw new Uo({
                              functionality: "Non-PDF files in user messages"
                            });
                            a.add("pdfs-2024-09-25"), e.push({
                              type: "document",
                              source: s.data instanceof URL ? {
                                type: "url",
                                url: s.data.toString()
                              } : {
                                type: "base64",
                                media_type: "application/pdf",
                                data: s.data
                              },
                              cache_control: c
                            });
                        }
                      }
                      break;
                    case "tool":
                      for (let r = 0; r < i.length; r++) {
                        const n = i[r],
                          o = r === i.length - 1,
                          a = null != (s = d(n.providerMetadata)) ? s : o ? d(t.providerMetadata) : void 0,
                          l = null != n.content ? n.content.map(e => {
                            var t;
                            switch (e.type) {
                              case "text":
                                return {
                                  type: "text",
                                  text: e.text,
                                  cache_control: void 0
                                };
                              case "image":
                                return {
                                  type: "image",
                                  source: {
                                    type: "base64",
                                    media_type: null != (t = e.mimeType) ? t : "image/jpeg",
                                    data: e.data
                                  },
                                  cache_control: void 0
                                };
                            }
                          }) : JSON.stringify(n.result);
                        e.push({
                          type: "tool_result",
                          tool_use_id: n.toolCallId,
                          content: l,
                          is_error: n.isError,
                          cache_control: a
                        });
                      }
                      break;
                    default:
                      throw new Error(`Unsupported role: ${r}`);
                  }
                }
                u.push({
                  role: "user",
                  content: e
                });
                break;
              }
            case "assistant":
              {
                const e = [];
                for (let n = 0; n < p.messages.length; n++) {
                  const o = p.messages[n],
                    s = n === p.messages.length - 1,
                    {
                      content: a
                    } = o;
                  for (let n = 0; n < a.length; n++) {
                    const l = a[n],
                      c = n === a.length - 1,
                      u = null != (i = d(l.providerMetadata)) ? i : c ? d(o.providerMetadata) : void 0;
                    switch (l.type) {
                      case "text":
                        e.push({
                          type: "text",
                          text: h && s && c ? l.text.trim() : l.text,
                          cache_control: u
                        });
                        break;
                      case "reasoning":
                        t ? e.push({
                          type: "thinking",
                          thinking: l.text,
                          signature: l.signature,
                          cache_control: u
                        }) : r.push({
                          type: "other",
                          message: "sending reasoning content is disabled for this model"
                        });
                        break;
                      case "redacted-reasoning":
                        e.push({
                          type: "redacted_thinking",
                          data: l.data,
                          cache_control: u
                        });
                        break;
                      case "tool-call":
                        e.push({
                          type: "tool_use",
                          id: l.toolCallId,
                          name: l.toolName,
                          input: l.args,
                          cache_control: u
                        });
                    }
                  }
                }
                u.push({
                  role: "assistant",
                  content: e
                });
                break;
              }
            default:
              throw new Error(`Unsupported type: ${m}`);
          }
        }
        return {
          prompt: {
            system: c,
            messages: u
          },
          betas: a
        };
      }
      function Q2e(e) {
        switch (e) {
          case "end_turn":
          case "stop_sequence":
            return "stop";
          case "tool_use":
            return "tool-calls";
          case "max_tokens":
            return "length";
          default:
            return "unknown";
        }
      }
      var e3e = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.defaultObjectGenerationMode = "tool", this.modelId = e, this.settings = t, this.config = r;
          }
          supportsUrl(e) {
            return "https:" === e.protocol;
          }
          get provider() {
            return this.config.provider;
          }
          get supportsImageUrls() {
            return this.config.supportsImageUrls;
          }
          async getArgs({
            mode: e,
            prompt: t,
            maxTokens: r = 4096,
            temperature: n,
            topP: o,
            topK: s,
            frequencyPenalty: i,
            presencePenalty: a,
            stopSequences: l,
            responseFormat: c,
            seed: u,
            providerMetadata: d
          }) {
            var p, h, m;
            const f = e.type,
              g = [];
            null != i && g.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty"
            }), null != a && g.push({
              type: "unsupported-setting",
              setting: "presencePenalty"
            }), null != u && g.push({
              type: "unsupported-setting",
              setting: "seed"
            }), null != c && "text" !== c.type && g.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                prompt: y,
                betas: v
              } = X2e({
                prompt: t,
                sendReasoning: null == (p = this.settings.sendReasoning) || p,
                warnings: g
              }),
              w = ns({
                provider: "anthropic",
                providerOptions: d,
                schema: n3e
              }),
              b = "enabled" === (null == (h = null == w ? void 0 : w.thinking) ? void 0 : h.type),
              _ = null == (m = null == w ? void 0 : w.thinking) ? void 0 : m.budgetTokens,
              S = {
                model: this.modelId,
                max_tokens: r,
                temperature: n,
                top_k: s,
                top_p: o,
                stop_sequences: l,
                ...(b && {
                  thinking: {
                    type: "enabled",
                    budget_tokens: _
                  }
                }),
                system: y.system,
                messages: y.messages
              };
            if (b) {
              if (null == _) throw new Uo({
                functionality: "thinking requires a budget"
              });
              null != S.temperature && (S.temperature = void 0, g.push({
                type: "unsupported-setting",
                setting: "temperature",
                details: "temperature is not supported when thinking is enabled"
              })), null != s && (S.top_k = void 0, g.push({
                type: "unsupported-setting",
                setting: "topK",
                details: "topK is not supported when thinking is enabled"
              })), null != o && (S.top_p = void 0, g.push({
                type: "unsupported-setting",
                setting: "topP",
                details: "topP is not supported when thinking is enabled"
              })), S.max_tokens = r + _;
            }
            switch (f) {
              case "regular":
                {
                  const {
                    tools: t,
                    tool_choice: r,
                    toolWarnings: n,
                    betas: o
                  } = function (e) {
                    var t;
                    const r = (null == (t = e.tools) ? void 0 : t.length) ? e.tools : void 0,
                      n = [],
                      o = new Set();
                    if (null == r) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: n,
                      betas: o
                    };
                    const s = [];
                    for (const e of r) switch (e.type) {
                      case "function":
                        s.push({
                          name: e.name,
                          description: e.description,
                          input_schema: e.parameters
                        });
                        break;
                      case "provider-defined":
                        switch (e.id) {
                          case "anthropic.computer_20250124":
                            o.add("computer-use-2025-01-24"), s.push({
                              name: e.name,
                              type: "computer_20250124",
                              display_width_px: e.args.displayWidthPx,
                              display_height_px: e.args.displayHeightPx,
                              display_number: e.args.displayNumber
                            });
                            break;
                          case "anthropic.computer_20241022":
                            o.add("computer-use-2024-10-22"), s.push({
                              name: e.name,
                              type: "computer_20241022",
                              display_width_px: e.args.displayWidthPx,
                              display_height_px: e.args.displayHeightPx,
                              display_number: e.args.displayNumber
                            });
                            break;
                          case "anthropic.text_editor_20250124":
                            o.add("computer-use-2025-01-24"), s.push({
                              name: e.name,
                              type: "text_editor_20250124"
                            });
                            break;
                          case "anthropic.text_editor_20241022":
                            o.add("computer-use-2024-10-22"), s.push({
                              name: e.name,
                              type: "text_editor_20241022"
                            });
                            break;
                          case "anthropic.bash_20250124":
                            o.add("computer-use-2025-01-24"), s.push({
                              name: e.name,
                              type: "bash_20250124"
                            });
                            break;
                          case "anthropic.bash_20241022":
                            o.add("computer-use-2024-10-22"), s.push({
                              name: e.name,
                              type: "bash_20241022"
                            });
                            break;
                          case "anthropic.web_search_20250305":
                            s.push({
                              name: e.name,
                              type: "web_search_20250305"
                            });
                            break;
                          default:
                            n.push({
                              type: "unsupported-tool",
                              tool: e
                            });
                        }
                        break;
                      default:
                        n.push({
                          type: "unsupported-tool",
                          tool: e
                        });
                    }
                    const i = e.toolChoice;
                    if (null == i) return {
                      tools: s,
                      tool_choice: void 0,
                      toolWarnings: n,
                      betas: o
                    };
                    const a = i.type;
                    switch (a) {
                      case "auto":
                        return {
                          tools: s,
                          tool_choice: {
                            type: "auto"
                          },
                          toolWarnings: n,
                          betas: o
                        };
                      case "required":
                        return {
                          tools: s,
                          tool_choice: {
                            type: "any"
                          },
                          toolWarnings: n,
                          betas: o
                        };
                      case "none":
                        return {
                          tools: void 0,
                          tool_choice: void 0,
                          toolWarnings: n,
                          betas: o
                        };
                      case "tool":
                        return {
                          tools: s,
                          tool_choice: {
                            type: "tool",
                            name: i.toolName
                          },
                          toolWarnings: n,
                          betas: o
                        };
                      default:
                        throw new Uo({
                          functionality: `Unsupported tool choice type: ${a}`
                        });
                    }
                  }(e);
                  return {
                    args: {
                      ...S,
                      tools: t,
                      tool_choice: r
                    },
                    warnings: [...g, ...n],
                    betas: new Set([...v, ...o])
                  };
                }
              case "object-json":
                throw new Uo({
                  functionality: "json-mode object generation"
                });
              case "object-tool":
                {
                  const {
                    name: t,
                    description: r,
                    parameters: n
                  } = e.tool;
                  return {
                    args: {
                      ...S,
                      tools: [{
                        name: t,
                        description: r,
                        input_schema: n
                      }],
                      tool_choice: {
                        type: "tool",
                        name: t
                      }
                    },
                    warnings: g,
                    betas: v
                  };
                }
              default:
                throw new Error(`Unsupported type: ${f}`);
            }
          }
          async getHeaders({
            betas: e,
            headers: t
          }) {
            return qo(await as(this.config.headers), e.size > 0 ? {
              "anthropic-beta": Array.from(e).join(",")
            } : {}, t);
          }
          buildRequestUrl(e) {
            var t, r, n;
            return null != (n = null == (r = (t = this.config).buildRequestUrl) ? void 0 : r.call(t, this.config.baseURL, e)) ? n : `${this.config.baseURL}/messages`;
          }
          transformRequestBody(e) {
            var t, r, n;
            return null != (n = null == (r = (t = this.config).transformRequestBody) ? void 0 : r.call(t, e)) ? n : e;
          }
          async doGenerate(e) {
            var t, r, n, o;
            const {
                args: s,
                warnings: i,
                betas: a
              } = await this.getArgs(e),
              {
                responseHeaders: l,
                value: c,
                rawValue: u
              } = await ss({
                url: this.buildRequestUrl(!1),
                headers: await this.getHeaders({
                  betas: a,
                  headers: e.headers
                }),
                body: this.transformRequestBody(s),
                failedResponseHandler: Z2e,
                successfulResponseHandler: us(t3e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: d,
                ...p
              } = s;
            let h,
              m = "";
            for (const e of c.content) "text" === e.type && (m += e.text);
            if (c.content.some(e => "tool_use" === e.type)) {
              h = [];
              for (const e of c.content) "tool_use" === e.type && h.push({
                toolCallType: "function",
                toolCallId: e.id,
                toolName: e.name,
                args: JSON.stringify(e.input)
              });
            }
            const f = c.content.filter(e => "redacted_thinking" === e.type || "thinking" === e.type).map(e => "thinking" === e.type ? {
              type: "text",
              text: e.thinking,
              signature: e.signature
            } : {
              type: "redacted",
              data: e.data
            });
            return {
              text: m,
              reasoning: f.length > 0 ? f : void 0,
              toolCalls: h,
              finishReason: Q2e(c.stop_reason),
              usage: {
                promptTokens: c.usage.input_tokens,
                completionTokens: c.usage.output_tokens
              },
              rawCall: {
                rawPrompt: d,
                rawSettings: p
              },
              rawResponse: {
                headers: l,
                body: u
              },
              response: {
                id: null != (t = c.id) ? t : void 0,
                modelId: null != (r = c.model) ? r : void 0
              },
              warnings: i,
              providerMetadata: {
                anthropic: {
                  cacheCreationInputTokens: null != (n = c.usage.cache_creation_input_tokens) ? n : null,
                  cacheReadInputTokens: null != (o = c.usage.cache_read_input_tokens) ? o : null
                }
              },
              request: {}
            };
          }
          async doStream(e) {
            const {
                args: t,
                warnings: r,
                betas: n
              } = await this.getArgs(e),
              o = {
                ...t,
                stream: !0
              },
              {
                responseHeaders: s,
                value: i
              } = await ss({
                url: this.buildRequestUrl(!0),
                headers: await this.getHeaders({
                  betas: n,
                  headers: e.headers
                }),
                body: this.transformRequestBody(o),
                failedResponseHandler: Z2e,
                successfulResponseHandler: cs(r3e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: a,
                ...l
              } = t;
            let c = "unknown";
            const u = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              },
              d = {};
            let p, h;
            return {
              stream: i.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, o, s;
                  if (!e.success) return void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const i = e.value;
                  switch (i.type) {
                    case "ping":
                      return;
                    case "content_block_start":
                      {
                        const e = i.content_block.type;
                        switch (h = e, e) {
                          case "text":
                          case "thinking":
                          case "server_tool_use":
                          case "web_search_tool_result":
                            return;
                          case "redacted_thinking":
                            return void t.enqueue({
                              type: "redacted-reasoning",
                              data: i.content_block.data
                            });
                          case "tool_use":
                            return void (d[i.index] = {
                              toolCallId: i.content_block.id,
                              toolName: i.content_block.name,
                              jsonText: ""
                            });
                          default:
                            throw new Error(`Unsupported content block type: ${e}`);
                        }
                      }
                    case "content_block_stop":
                      if (null != d[i.index]) {
                        const e = d[i.index];
                        t.enqueue({
                          type: "tool-call",
                          toolCallType: "function",
                          toolCallId: e.toolCallId,
                          toolName: e.toolName,
                          args: e.jsonText
                        }), delete d[i.index];
                      }
                      return void (h = void 0);
                    case "content_block_delta":
                      {
                        const e = i.delta.type;
                        switch (e) {
                          case "text_delta":
                            return void t.enqueue({
                              type: "text-delta",
                              textDelta: i.delta.text
                            });
                          case "thinking_delta":
                            return void t.enqueue({
                              type: "reasoning",
                              textDelta: i.delta.thinking
                            });
                          case "signature_delta":
                            return void ("thinking" === h && t.enqueue({
                              type: "reasoning-signature",
                              signature: i.delta.signature
                            }));
                          case "input_json_delta":
                            {
                              const e = d[i.index];
                              if (!e) return;
                              return t.enqueue({
                                type: "tool-call-delta",
                                toolCallType: "function",
                                toolCallId: e.toolCallId,
                                toolName: e.toolName,
                                argsTextDelta: i.delta.partial_json
                              }), void (e.jsonText += i.delta.partial_json);
                            }
                          default:
                            throw new Error(`Unsupported delta type: ${e}`);
                        }
                      }
                    case "message_start":
                      return u.promptTokens = i.message.usage.input_tokens, u.completionTokens = i.message.usage.output_tokens, p = {
                        anthropic: {
                          cacheCreationInputTokens: null != (r = i.message.usage.cache_creation_input_tokens) ? r : null,
                          cacheReadInputTokens: null != (n = i.message.usage.cache_read_input_tokens) ? n : null
                        }
                      }, void t.enqueue({
                        type: "response-metadata",
                        id: null != (o = i.message.id) ? o : void 0,
                        modelId: null != (s = i.message.model) ? s : void 0
                      });
                    case "message_delta":
                      return u.completionTokens = i.usage.output_tokens, void (c = Q2e(i.delta.stop_reason));
                    case "message_stop":
                      return void t.enqueue({
                        type: "finish",
                        finishReason: c,
                        usage: u,
                        providerMetadata: p
                      });
                    case "error":
                      return void t.enqueue({
                        type: "error",
                        error: i.error
                      });
                    default:
                      throw new Error(`Unsupported chunk type: ${i}`);
                  }
                }
              })),
              rawCall: {
                rawPrompt: a,
                rawSettings: l
              },
              rawResponse: {
                headers: s
              },
              warnings: r,
              request: {}
            };
          }
        },
        t3e = ys.Ik({
          type: ys.eu("message"),
          id: ys.Yj().nullish(),
          model: ys.Yj().nullish(),
          content: ys.YO(ys.gM("type", [ys.Ik({
            type: ys.eu("text"),
            text: ys.Yj()
          }), ys.Ik({
            type: ys.eu("thinking"),
            thinking: ys.Yj(),
            signature: ys.Yj()
          }), ys.Ik({
            type: ys.eu("redacted_thinking"),
            data: ys.Yj()
          }), ys.Ik({
            type: ys.eu("tool_use"),
            id: ys.Yj(),
            name: ys.Yj(),
            input: ys.L5()
          }), ys.Ik({
            type: ys.eu("server_tool_use"),
            id: ys.Yj(),
            name: ys.Yj(),
            input: ys.L5()
          }), ys.Ik({
            type: ys.eu("web_search_tool_result"),
            tool_use_id: ys.Yj(),
            content: ys.L5()
          })])),
          stop_reason: ys.Yj().nullish(),
          usage: ys.Ik({
            input_tokens: ys.ai(),
            output_tokens: ys.ai(),
            cache_creation_input_tokens: ys.ai().nullish(),
            cache_read_input_tokens: ys.ai().nullish()
          })
        }),
        r3e = ys.gM("type", [ys.Ik({
          type: ys.eu("message_start"),
          message: ys.Ik({
            id: ys.Yj().nullish(),
            model: ys.Yj().nullish(),
            usage: ys.Ik({
              input_tokens: ys.ai(),
              output_tokens: ys.ai(),
              cache_creation_input_tokens: ys.ai().nullish(),
              cache_read_input_tokens: ys.ai().nullish()
            })
          })
        }), ys.Ik({
          type: ys.eu("content_block_start"),
          index: ys.ai(),
          content_block: ys.gM("type", [ys.Ik({
            type: ys.eu("text"),
            text: ys.Yj()
          }), ys.Ik({
            type: ys.eu("thinking"),
            thinking: ys.Yj()
          }), ys.Ik({
            type: ys.eu("tool_use"),
            id: ys.Yj(),
            name: ys.Yj()
          }), ys.Ik({
            type: ys.eu("redacted_thinking"),
            data: ys.Yj()
          }), ys.Ik({
            type: ys.eu("server_tool_use"),
            id: ys.Yj(),
            name: ys.Yj()
          }), ys.Ik({
            type: ys.eu("web_search_tool_result"),
            tool_use_id: ys.Yj(),
            content: ys.L5()
          })])
        }), ys.Ik({
          type: ys.eu("content_block_delta"),
          index: ys.ai(),
          delta: ys.gM("type", [ys.Ik({
            type: ys.eu("input_json_delta"),
            partial_json: ys.Yj()
          }), ys.Ik({
            type: ys.eu("text_delta"),
            text: ys.Yj()
          }), ys.Ik({
            type: ys.eu("thinking_delta"),
            thinking: ys.Yj()
          }), ys.Ik({
            type: ys.eu("signature_delta"),
            signature: ys.Yj()
          })])
        }), ys.Ik({
          type: ys.eu("content_block_stop"),
          index: ys.ai()
        }), ys.Ik({
          type: ys.eu("error"),
          error: ys.Ik({
            type: ys.Yj(),
            message: ys.Yj()
          })
        }), ys.Ik({
          type: ys.eu("message_delta"),
          delta: ys.Ik({
            stop_reason: ys.Yj().nullish()
          }),
          usage: ys.Ik({
            output_tokens: ys.ai()
          })
        }), ys.Ik({
          type: ys.eu("message_stop")
        }), ys.Ik({
          type: ys.eu("ping")
        })]),
        n3e = ys.Ik({
          thinking: ys.Ik({
            type: ys.KC([ys.eu("enabled"), ys.eu("disabled")]),
            budgetTokens: ys.ai().optional()
          }).optional()
        }),
        o3e = ys.Ik({
          command: ys.Yj(),
          restart: ys.zM().optional()
        });
      var s3e = ys.Ik({
        command: ys.Yj(),
        restart: ys.zM().optional()
      });
      var i3e = ys.Ik({
        command: ys.k5(["view", "create", "str_replace", "insert", "undo_edit"]),
        path: ys.Yj(),
        file_text: ys.Yj().optional(),
        insert_line: ys.ai().int().optional(),
        new_str: ys.Yj().optional(),
        old_str: ys.Yj().optional(),
        view_range: ys.YO(ys.ai().int()).optional()
      });
      var a3e = ys.Ik({
        command: ys.k5(["view", "create", "str_replace", "insert", "undo_edit"]),
        path: ys.Yj(),
        file_text: ys.Yj().optional(),
        insert_line: ys.ai().int().optional(),
        new_str: ys.Yj().optional(),
        old_str: ys.Yj().optional(),
        view_range: ys.YO(ys.ai().int()).optional()
      });
      var l3e = ys.Ik({
        action: ys.k5(["key", "type", "mouse_move", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "screenshot", "cursor_position"]),
        coordinate: ys.YO(ys.ai().int()).optional(),
        text: ys.Yj().optional()
      });
      var c3e = ys.Ik({
        action: ys.k5(["key", "hold_key", "type", "cursor_position", "mouse_move", "left_mouse_down", "left_mouse_up", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "triple_click", "scroll", "wait", "screenshot"]),
        coordinate: ys.PV([ys.ai().int(), ys.ai().int()]).optional(),
        duration: ys.ai().optional(),
        scroll_amount: ys.ai().optional(),
        scroll_direction: ys.k5(["up", "down", "left", "right"]).optional(),
        start_coordinate: ys.PV([ys.ai().int(), ys.ai().int()]).optional(),
        text: ys.Yj().optional()
      });