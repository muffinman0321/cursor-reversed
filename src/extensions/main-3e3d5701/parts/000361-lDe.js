function lDe({
        prompt: e,
        sendReasoning: t,
        warnings: r
      }) {
        var n, s, o, i;
        const a = new Set(),
          c = function (e) {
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
        let l;
        const u = [];
        function d(e) {
          var t;
          const r = null == e ? void 0 : e.anthropic;
          return null != (t = null == r ? void 0 : r.cacheControl) ? t : null == r ? void 0 : r.cache_control;
        }
        for (let e = 0; e < c.length; e++) {
          const p = c[e],
            m = e === c.length - 1,
            h = p.type;
          switch (h) {
            case "system":
              if (null != l) throw new Nn({
                functionality: "Multiple system messages that are separated by user/assistant messages"
              });
              l = p.messages.map(({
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
                        const o = i[r],
                          c = r === i.length - 1,
                          l = null != (n = d(o.providerMetadata)) ? n : c ? d(t.providerMetadata) : void 0;
                        switch (o.type) {
                          case "text":
                            e.push({
                              type: "text",
                              text: o.text,
                              cache_control: l
                            });
                            break;
                          case "image":
                            e.push({
                              type: "image",
                              source: o.image instanceof URL ? {
                                type: "url",
                                url: o.image.toString()
                              } : {
                                type: "base64",
                                media_type: null != (s = o.mimeType) ? s : "image/jpeg",
                                data: hs(o.image)
                              },
                              cache_control: l
                            });
                            break;
                          case "file":
                            if ("application/pdf" !== o.mimeType) throw new Nn({
                              functionality: "Non-PDF files in user messages"
                            });
                            a.add("pdfs-2024-09-25"), e.push({
                              type: "document",
                              source: o.data instanceof URL ? {
                                type: "url",
                                url: o.data.toString()
                              } : {
                                type: "base64",
                                media_type: "application/pdf",
                                data: o.data
                              },
                              cache_control: l
                            });
                        }
                      }
                      break;
                    case "tool":
                      for (let r = 0; r < i.length; r++) {
                        const n = i[r],
                          s = r === i.length - 1,
                          a = null != (o = d(n.providerMetadata)) ? o : s ? d(t.providerMetadata) : void 0,
                          c = null != n.content ? n.content.map(e => {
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
                          content: c,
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
                  const s = p.messages[n],
                    o = n === p.messages.length - 1,
                    {
                      content: a
                    } = s;
                  for (let n = 0; n < a.length; n++) {
                    const c = a[n],
                      l = n === a.length - 1,
                      u = null != (i = d(c.providerMetadata)) ? i : l ? d(s.providerMetadata) : void 0;
                    switch (c.type) {
                      case "text":
                        e.push({
                          type: "text",
                          text: m && o && l ? c.text.trim() : c.text,
                          cache_control: u
                        });
                        break;
                      case "reasoning":
                        t ? e.push({
                          type: "thinking",
                          thinking: c.text,
                          signature: c.signature,
                          cache_control: u
                        }) : r.push({
                          type: "other",
                          message: "sending reasoning content is disabled for this model"
                        });
                        break;
                      case "redacted-reasoning":
                        e.push({
                          type: "redacted_thinking",
                          data: c.data,
                          cache_control: u
                        });
                        break;
                      case "tool-call":
                        e.push({
                          type: "tool_use",
                          id: c.toolCallId,
                          name: c.toolName,
                          input: c.args,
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
              throw new Error(`Unsupported type: ${h}`);
          }
        }
        return {
          prompt: {
            system: l,
            messages: u
          },
          betas: a
        };
      }
      function uDe(e) {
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
      var dDe = class {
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
            topP: s,
            topK: o,
            frequencyPenalty: i,
            presencePenalty: a,
            stopSequences: c,
            responseFormat: l,
            seed: u,
            providerMetadata: d
          }) {
            var p, m, h;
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
            }), null != l && "text" !== l.type && g.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                prompt: y,
                betas: w
              } = lDe({
                prompt: t,
                sendReasoning: null == (p = this.settings.sendReasoning) || p,
                warnings: g
              }),
              v = ns({
                provider: "anthropic",
                providerOptions: d,
                schema: hDe
              }),
              _ = "enabled" === (null == (m = null == v ? void 0 : v.thinking) ? void 0 : m.type),
              b = null == (h = null == v ? void 0 : v.thinking) ? void 0 : h.budgetTokens,
              S = {
                model: this.modelId,
                max_tokens: r,
                temperature: n,
                top_k: o,
                top_p: s,
                stop_sequences: c,
                ...(_ && {
                  thinking: {
                    type: "enabled",
                    budget_tokens: b
                  }
                }),
                system: y.system,
                messages: y.messages
              };
            if (_) {
              if (null == b) throw new Nn({
                functionality: "thinking requires a budget"
              });
              null != S.temperature && (S.temperature = void 0, g.push({
                type: "unsupported-setting",
                setting: "temperature",
                details: "temperature is not supported when thinking is enabled"
              })), null != o && (S.top_k = void 0, g.push({
                type: "unsupported-setting",
                setting: "topK",
                details: "topK is not supported when thinking is enabled"
              })), null != s && (S.top_p = void 0, g.push({
                type: "unsupported-setting",
                setting: "topP",
                details: "topP is not supported when thinking is enabled"
              })), S.max_tokens = r + b;
            }
            switch (f) {
              case "regular":
                {
                  const {
                    tools: t,
                    tool_choice: r,
                    toolWarnings: n,
                    betas: s
                  } = function (e) {
                    var t;
                    const r = (null == (t = e.tools) ? void 0 : t.length) ? e.tools : void 0,
                      n = [],
                      s = new Set();
                    if (null == r) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: n,
                      betas: s
                    };
                    const o = [];
                    for (const e of r) switch (e.type) {
                      case "function":
                        o.push({
                          name: e.name,
                          description: e.description,
                          input_schema: e.parameters
                        });
                        break;
                      case "provider-defined":
                        switch (e.id) {
                          case "anthropic.computer_20250124":
                            s.add("computer-use-2025-01-24"), o.push({
                              name: e.name,
                              type: "computer_20250124",
                              display_width_px: e.args.displayWidthPx,
                              display_height_px: e.args.displayHeightPx,
                              display_number: e.args.displayNumber
                            });
                            break;
                          case "anthropic.computer_20241022":
                            s.add("computer-use-2024-10-22"), o.push({
                              name: e.name,
                              type: "computer_20241022",
                              display_width_px: e.args.displayWidthPx,
                              display_height_px: e.args.displayHeightPx,
                              display_number: e.args.displayNumber
                            });
                            break;
                          case "anthropic.text_editor_20250124":
                            s.add("computer-use-2025-01-24"), o.push({
                              name: e.name,
                              type: "text_editor_20250124"
                            });
                            break;
                          case "anthropic.text_editor_20241022":
                            s.add("computer-use-2024-10-22"), o.push({
                              name: e.name,
                              type: "text_editor_20241022"
                            });
                            break;
                          case "anthropic.bash_20250124":
                            s.add("computer-use-2025-01-24"), o.push({
                              name: e.name,
                              type: "bash_20250124"
                            });
                            break;
                          case "anthropic.bash_20241022":
                            s.add("computer-use-2024-10-22"), o.push({
                              name: e.name,
                              type: "bash_20241022"
                            });
                            break;
                          case "anthropic.web_search_20250305":
                            o.push({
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
                      tools: o,
                      tool_choice: void 0,
                      toolWarnings: n,
                      betas: s
                    };
                    const a = i.type;
                    switch (a) {
                      case "auto":
                        return {
                          tools: o,
                          tool_choice: {
                            type: "auto"
                          },
                          toolWarnings: n,
                          betas: s
                        };
                      case "required":
                        return {
                          tools: o,
                          tool_choice: {
                            type: "any"
                          },
                          toolWarnings: n,
                          betas: s
                        };
                      case "none":
                        return {
                          tools: void 0,
                          tool_choice: void 0,
                          toolWarnings: n,
                          betas: s
                        };
                      case "tool":
                        return {
                          tools: o,
                          tool_choice: {
                            type: "tool",
                            name: i.toolName
                          },
                          toolWarnings: n,
                          betas: s
                        };
                      default:
                        throw new Nn({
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
                    betas: new Set([...w, ...s])
                  };
                }
              case "object-json":
                throw new Nn({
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
                    betas: w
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
            return Ln(await as(this.config.headers), e.size > 0 ? {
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
            var t, r, n, s;
            const {
                args: o,
                warnings: i,
                betas: a
              } = await this.getArgs(e),
              {
                responseHeaders: c,
                value: l,
                rawValue: u
              } = await os({
                url: this.buildRequestUrl(!1),
                headers: await this.getHeaders({
                  betas: a,
                  headers: e.headers
                }),
                body: this.transformRequestBody(o),
                failedResponseHandler: cDe,
                successfulResponseHandler: us(pDe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: d,
                ...p
              } = o;
            let m,
              h = "";
            for (const e of l.content) "text" === e.type && (h += e.text);
            if (l.content.some(e => "tool_use" === e.type)) {
              m = [];
              for (const e of l.content) "tool_use" === e.type && m.push({
                toolCallType: "function",
                toolCallId: e.id,
                toolName: e.name,
                args: JSON.stringify(e.input)
              });
            }
            const f = l.content.filter(e => "redacted_thinking" === e.type || "thinking" === e.type).map(e => "thinking" === e.type ? {
              type: "text",
              text: e.thinking,
              signature: e.signature
            } : {
              type: "redacted",
              data: e.data
            });
            return {
              text: h,
              reasoning: f.length > 0 ? f : void 0,
              toolCalls: m,
              finishReason: uDe(l.stop_reason),
              usage: {
                promptTokens: l.usage.input_tokens,
                completionTokens: l.usage.output_tokens
              },
              rawCall: {
                rawPrompt: d,
                rawSettings: p
              },
              rawResponse: {
                headers: c,
                body: u
              },
              response: {
                id: null != (t = l.id) ? t : void 0,
                modelId: null != (r = l.model) ? r : void 0
              },
              warnings: i,
              providerMetadata: {
                anthropic: {
                  cacheCreationInputTokens: null != (n = l.usage.cache_creation_input_tokens) ? n : null,
                  cacheReadInputTokens: null != (s = l.usage.cache_read_input_tokens) ? s : null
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
              s = {
                ...t,
                stream: !0
              },
              {
                responseHeaders: o,
                value: i
              } = await os({
                url: this.buildRequestUrl(!0),
                headers: await this.getHeaders({
                  betas: n,
                  headers: e.headers
                }),
                body: this.transformRequestBody(s),
                failedResponseHandler: cDe,
                successfulResponseHandler: ls(mDe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: a,
                ...c
              } = t;
            let l = "unknown";
            const u = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              },
              d = {};
            let p, m;
            return {
              stream: i.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, s, o;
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
                        switch (m = e, e) {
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
                      return void (m = void 0);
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
                            return void ("thinking" === m && t.enqueue({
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
                        id: null != (s = i.message.id) ? s : void 0,
                        modelId: null != (o = i.message.model) ? o : void 0
                      });
                    case "message_delta":
                      return u.completionTokens = i.usage.output_tokens, void (l = uDe(i.delta.stop_reason));
                    case "message_stop":
                      return void t.enqueue({
                        type: "finish",
                        finishReason: l,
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
                rawSettings: c
              },
              rawResponse: {
                headers: o
              },
              warnings: r,
              request: {}
            };
          }
        },
        pDe = ys.Ik({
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
        mDe = ys.gM("type", [ys.Ik({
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
        hDe = ys.Ik({
          thinking: ys.Ik({
            type: ys.KC([ys.eu("enabled"), ys.eu("disabled")]),
            budgetTokens: ys.ai().optional()
          }).optional()
        }),
        fDe = ys.Ik({
          command: ys.Yj(),
          restart: ys.zM().optional()
        });
      var gDe = ys.Ik({
        command: ys.Yj(),
        restart: ys.zM().optional()
      });
      var yDe = ys.Ik({
        command: ys.k5(["view", "create", "str_replace", "insert", "undo_edit"]),
        path: ys.Yj(),
        file_text: ys.Yj().optional(),
        insert_line: ys.ai().int().optional(),
        new_str: ys.Yj().optional(),
        old_str: ys.Yj().optional(),
        view_range: ys.YO(ys.ai().int()).optional()
      });
      var wDe = ys.Ik({
        command: ys.k5(["view", "create", "str_replace", "insert", "undo_edit"]),
        path: ys.Yj(),
        file_text: ys.Yj().optional(),
        insert_line: ys.ai().int().optional(),
        new_str: ys.Yj().optional(),
        old_str: ys.Yj().optional(),
        view_range: ys.YO(ys.ai().int()).optional()
      });
      var vDe = ys.Ik({
        action: ys.k5(["key", "type", "mouse_move", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "screenshot", "cursor_position"]),
        coordinate: ys.YO(ys.ai().int()).optional(),
        text: ys.Yj().optional()
      });
      var _De = ys.Ik({
        action: ys.k5(["key", "hold_key", "type", "cursor_position", "mouse_move", "left_mouse_down", "left_mouse_up", "left_click", "left_click_drag", "right_click", "middle_click", "double_click", "triple_click", "scroll", "wait", "screenshot"]),
        coordinate: ys.PV([ys.ai().int(), ys.ai().int()]).optional(),
        duration: ys.ai().optional(),
        scroll_amount: ys.ai().optional(),
        scroll_direction: ys.k5(["up", "down", "left", "right"]).optional(),
        start_coordinate: ys.PV([ys.ai().int(), ys.ai().int()]).optional(),
        text: ys.Yj().optional()
      });